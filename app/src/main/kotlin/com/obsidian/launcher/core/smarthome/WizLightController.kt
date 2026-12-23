package com.obsidian.launcher.core.smarthome

import android.content.Context
import android.content.Intent
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.net.wifi.WifiManager
import com.obsidian.launcher.core.model.WizHubState
import com.obsidian.launcher.core.model.WizRoomState
import com.obsidian.launcher.core.model.WizScenePreset
import com.obsidian.launcher.core.model.WizZoneOption
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.delay
import kotlinx.coroutines.isActive
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import org.json.JSONObject
import java.net.DatagramPacket
import java.net.DatagramSocket
import java.net.Inet4Address
import java.net.InetAddress
import java.net.SocketTimeoutException
import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.atomic.AtomicBoolean

/**
 * Zero-idle-cost local LAN UDP controller for WiZ smart lights (port 38899).
 * Runs discovery strictly on demand when the user opens the Left Widget Hub or taps refresh;
 * caches discovered bulb IPs & room names for instant ON/OFF, brightness, and scene updates,
 * with a clean one-tap fallback to WiZ V2 when away from home Wi-Fi.
 */
class WizLightController(context: Context) {
    private val appContext = context.applicationContext
    private val prefs = appContext.getSharedPreferences("obsidian_wiz_cache", Context.MODE_PRIVATE)
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    private val scanningFlag = AtomicBoolean(false)
    private val roomCommandJobs = ConcurrentHashMap<Int, Job>()

    private val _state = MutableStateFlow(WizHubState())
    val state: StateFlow<WizHubState> = _state.asStateFlow()

    @Volatile
    private var lastScanMs = 0L

    init {
        reloadFromCache()
    }

    fun reloadFromCache() {
        val loaded = loadCachedRooms()
        val cached = if (!prefs.getBoolean("wiz_room_names_v2", false)) {
            val remapped = loaded.sortedBy { it.roomId }.mapIndexed { idx, room ->
                room.copy(name = defaultRoomName(room.roomId, idx))
            }
            if (remapped.isNotEmpty()) {
                saveCachedRooms(remapped)
            }
            prefs.edit().putBoolean("wiz_room_names_v2", true).apply()
            remapped
        } else {
            loaded
        }
        lastScanMs = 0L
        _state.value = if (cached.isNotEmpty()) {
            WizHubState(
                isOnHomeWifi = isWifiConnected(),
                isScanning = false,
                hasSyncedLive = false,
                hasAttemptedSync = false,
                rooms = cached
            )
        } else {
            WizHubState(isOnHomeWifi = isWifiConnected())
        }
    }

    fun refresh(force: Boolean = false) {
        val now = System.currentTimeMillis()
        if (!force && _state.value.hasSyncedLive && (now - lastScanMs) < 12_000L && _state.value.rooms.isNotEmpty()) {
            _state.update { it.copy(isOnHomeWifi = isWifiConnected()) }
            return
        }
        val wifiUp = isWifiConnected()
        if (!wifiUp) {
            _state.update { it.copy(isOnHomeWifi = false, isScanning = false, hasAttemptedSync = true) }
            return
        }
        if (!scanningFlag.compareAndSet(false, true)) return

        // Enter syncing/skeleton state synchronously on Frame 1 before UDP I/O begins
        _state.update { it.copy(isOnHomeWifi = true, isScanning = true) }

        scope.launch {
            try {
                val discovered = discoverRoomsViaUdp()
                lastScanMs = System.currentTimeMillis()
                if (discovered.isNotEmpty()) {
                    saveCachedRooms(discovered)
                    _state.value = WizHubState(
                        isOnHomeWifi = true,
                        isScanning = false,
                        hasSyncedLive = true,
                        hasAttemptedSync = true,
                        rooms = discovered
                    )
                } else {
                    _state.update { it.copy(isOnHomeWifi = true, isScanning = false, hasAttemptedSync = true) }
                }
            } finally {
                scanningFlag.set(false)
            }
        }
    }

    fun setRoomPower(roomId: Int, on: Boolean) {
        val targetIps = _state.value.rooms.firstOrNull { it.roomId == roomId }?.bulbIps ?: return
        _state.update { cur ->
            cur.copy(
                rooms = cur.rooms.map { r ->
                    if (r.roomId == roomId) {
                        r.copy(
                            isOn = on,
                            onBulbIps = if (on) r.bulbIps.toSet() else emptySet(),
                            activeZoneId = null
                        )
                    } else r
                }
            )
        }
        val payload = JSONObject()
            .put("id", 1)
            .put("method", "setState")
            .put("params", JSONObject().put("state", on))
            .toString()
        dispatchRoomCommands(roomId, targetIps.associateWith { payload })
    }

    fun setRoomBrightness(roomId: Int, dimming: Int) {
        val clamped = dimming.coerceIn(10, 100)
        val room = _state.value.rooms.firstOrNull { it.roomId == roomId } ?: return
        val targetIps = if (room.isOn && room.onBulbIps.isNotEmpty()) {
            room.onBulbIps.toList()
        } else {
            room.bulbIps
        }
        val nextOnIps = targetIps.toSet()
        _state.update { cur ->
            cur.copy(
                rooms = cur.rooms.map { r ->
                    if (r.roomId == roomId) {
                        r.copy(
                            dimming = clamped,
                            isOn = true,
                            onBulbIps = nextOnIps,
                            activeZoneId = computeActiveZoneId(r.roomId, r.bulbMacByIp, nextOnIps)
                        )
                    } else r
                }
            )
        }
        val payload = JSONObject()
            .put("id", 1)
            .put("method", "setPilot")
            .put("params", JSONObject().put("state", true).put("dimming", clamped))
            .toString()
        dispatchRoomCommands(roomId, targetIps.associateWith { payload })
    }

    fun setRoomScene(roomId: Int, preset: WizScenePreset) {
        val room = _state.value.rooms.firstOrNull { it.roomId == roomId } ?: return
        prefs.edit().putInt("room_scene_$roomId", preset.sceneId).apply()
        val targetIps = if (room.isOn && room.onBulbIps.isNotEmpty()) {
            room.onBulbIps.toList()
        } else {
            room.bulbIps
        }
        val nextOnIps = targetIps.toSet()
        val targetDim = room.dimming.coerceIn(10, 100)
        _state.update { cur ->
            cur.copy(
                rooms = cur.rooms.map { r ->
                    if (r.roomId == roomId) {
                        r.copy(
                            isOn = true,
                            dimming = targetDim,
                            activeSceneId = preset.sceneId,
                            onBulbIps = nextOnIps,
                            activeZoneId = computeActiveZoneId(r.roomId, r.bulbMacByIp, nextOnIps)
                        )
                    } else r
                }
            )
        }
        val payload = JSONObject()
            .put("id", 1)
            .put("method", "setPilot")
            .put(
                "params",
                JSONObject()
                    .put("state", true)
                    .put("sceneId", preset.sceneId)
                    .put("dimming", targetDim)
            )
            .toString()
        dispatchRoomCommands(roomId, targetIps.associateWith { payload })
    }

    fun setRoomZone(roomId: Int, zoneId: String) {
        val room = _state.value.rooms.firstOrNull { it.roomId == roomId } ?: return
        val match = defaultZonesForRoom(room.roomId, room.bulbMacByIp.values)
            .firstOrNull { it.first.id == zoneId } ?: return
        val targetMacs = resolveZoneMacs(room.roomId, zoneId, match.second)
        val targetIps = room.bulbIps.filter { ip -> room.bulbMacByIp[ip] in targetMacs }
        if (targetIps.isEmpty()) {
            refresh(force = true)
            return
        }

        // Preserve room's active Cozy/Daylight vibe across zone changes
        val vibeSceneId = room.activeSceneId
            ?.takeIf { sid -> WizScenePreset.entries.any { it.sceneId == sid } }
            ?: prefs.getInt("room_scene_$roomId", 0)
                .takeIf { sid -> WizScenePreset.entries.any { it.sceneId == sid } }
        val targetDim = room.dimming.coerceIn(10, 100)

        val onPayload = when {
            vibeSceneId != null -> JSONObject()
                .put("id", 1)
                .put("method", "setPilot")
                .put(
                    "params",
                    JSONObject()
                        .put("state", true)
                        .put("sceneId", vibeSceneId)
                        .put("dimming", targetDim)
                )
                .toString()
            room.isOn -> JSONObject()
                .put("id", 1)
                .put("method", "setPilot")
                .put("params", JSONObject().put("state", true).put("dimming", targetDim))
                .toString()
            else -> JSONObject()
                .put("id", 1)
                .put("method", "setState")
                .put("params", JSONObject().put("state", true))
                .toString()
        }

        if (room.activeZoneId == zoneId) {
            _state.update { cur ->
                cur.copy(
                    rooms = cur.rooms.map { r ->
                        if (r.roomId == roomId) {
                            r.copy(
                                isOn = true,
                                onBulbIps = r.bulbIps.toSet(),
                                activeZoneId = null,
                                activeSceneId = vibeSceneId ?: r.activeSceneId
                            )
                        } else r
                    }
                )
            }
            dispatchRoomCommands(roomId, room.bulbIps.associateWith { onPayload })
            return
        }

        val offIps = room.bulbIps.filter { it !in targetIps }
        val offPayload = JSONObject()
            .put("id", 1)
            .put("method", "setState")
            .put("params", JSONObject().put("state", false))
            .toString()

        _state.update { cur ->
            cur.copy(
                rooms = cur.rooms.map { r ->
                    if (r.roomId == roomId) {
                        r.copy(
                            isOn = true,
                            onBulbIps = targetIps.toSet(),
                            activeZoneId = zoneId,
                            activeSceneId = vibeSceneId ?: r.activeSceneId
                        )
                    } else r
                }
            )
        }
        val batch = LinkedHashMap<String, String>(targetIps.size + offIps.size)
        targetIps.forEach { batch[it] = onPayload }
        offIps.forEach { batch[it] = offPayload }
        dispatchRoomCommands(roomId, batch)
    }

    fun captureCurrentOnAsZone(roomId: Int, zoneId: String) {
        val room = _state.value.rooms.firstOrNull { it.roomId == roomId } ?: return
        scope.launch {
            val livePilotStateByIp = LinkedHashMap<String, Boolean>()
            val liveMacByIp = LinkedHashMap<String, String>(room.bulbMacByIp)
            runCatching {
                DatagramSocket().use { socket ->
                    socket.soTimeout = 450
                    val pilotBytes = """{"method":"getPilot","params":{}}""".toByteArray(Charsets.UTF_8)
                    room.bulbIps.forEach { ip ->
                        val addr = runCatching { InetAddress.getByName(ip) }.getOrNull() ?: return@forEach
                        runCatching { socket.send(DatagramPacket(pilotBytes, pilotBytes.size, addr, WIZ_UDP_PORT)) }
                    }
                    val deadline = System.currentTimeMillis() + 550L
                    val buf = ByteArray(2048)
                    while (System.currentTimeMillis() < deadline && livePilotStateByIp.size < room.bulbIps.size) {
                        val pkt = DatagramPacket(buf, buf.size)
                        try {
                            socket.receive(pkt)
                        } catch (_: SocketTimeoutException) {
                            break
                        } catch (_: Throwable) {
                            break
                        }
                        val ip = pkt.address?.hostAddress ?: continue
                        val raw = String(pkt.data, pkt.offset, pkt.length, Charsets.UTF_8)
                        val result = runCatching { JSONObject(raw).optJSONObject("result") }.getOrNull() ?: continue
                        val mac = result.optString("mac", "").trim().lowercase()
                        if (mac.isNotEmpty()) {
                            liveMacByIp[ip] = mac
                        }
                        if (result.has("state")) {
                            livePilotStateByIp[ip] = result.optBoolean("state", false)
                        }
                    }
                }
            }

            val liveOnIps = if (livePilotStateByIp.isNotEmpty()) {
                room.bulbIps.filter { livePilotStateByIp[it] == true }.toSet()
            } else {
                room.onBulbIps
            }
            val allMacs = room.bulbIps.mapNotNull { liveMacByIp[it] }.toSet()
            val onMacs = liveOnIps.mapNotNull { liveMacByIp[it] }.toSet()

            // Save only this zone's MAC set so overlapping presets (e.g. Night subset of Movies) stay intact
            if (onMacs.isNotEmpty() && onMacs.size < allMacs.size) {
                prefs.edit()
                    .putString("zone_${roomId}_${zoneId}", onMacs.joinToString(","))
                    .apply()

                var snapshotToSave: List<WizRoomState>? = null
                _state.update { cur ->
                    val updated = cur.rooms.map { r ->
                        if (r.roomId == roomId) {
                            r.copy(
                                bulbMacByIp = liveMacByIp,
                                onBulbIps = liveOnIps,
                                isOn = liveOnIps.isNotEmpty(),
                                zones = zonesForRoom(r.roomId, liveMacByIp.values),
                                activeZoneId = zoneId
                            )
                        } else r
                    }
                    snapshotToSave = updated
                    cur.copy(hasSyncedLive = true, rooms = updated)
                }
                snapshotToSave?.let(::saveCachedRooms)
            }
        }
    }

    fun openWizApp(context: Context) {
        val intent = context.packageManager.getLaunchIntentForPackage(WIZ_PACKAGE)
            ?.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        if (intent != null) {
            runCatching { context.startActivity(intent) }
        }
    }

    private fun dispatchRoomCommands(roomId: Int, commandsByIp: Map<String, String>) {
        if (commandsByIp.isEmpty()) return
        roomCommandJobs.remove(roomId)?.cancel()
        val job = scope.launch {
            val roomSnapshot = _state.value.rooms.firstOrNull { it.roomId == roomId }
            val macByIp = roomSnapshot?.bulbMacByIp.orEmpty()
            val pendingMacToOldIp = HashMap<String, String>()
            commandsByIp.keys.forEach { ip ->
                val mac = macByIp[ip]?.lowercase()
                if (!mac.isNullOrBlank()) pendingMacToOldIp[mac] = ip
            }

            val pending = LinkedHashMap<String, String>(commandsByIp)
            val roundWindows = longArrayOf(120L, 150L, 190L, 220L)
            val buf = ByteArray(2048)

            runCatching {
                DatagramSocket().use { socket ->
                    socket.broadcast = true
                    socket.soTimeout = 45

                    for (round in roundWindows.indices) {
                        if (!isActive || pending.isEmpty()) break

                        val entries = pending.entries.toList()
                        val staggerMs = if (entries.size > 2) 4L else 0L
                        entries.forEachIndexed { idx, (ip, jsonPayload) ->
                            if (!isActive) return@launch
                            val addr = runCatching { InetAddress.getByName(ip) }.getOrNull() ?: return@forEachIndexed
                            val bytes = jsonPayload.toByteArray(Charsets.UTF_8)
                            runCatching { socket.send(DatagramPacket(bytes, bytes.size, addr, WIZ_UDP_PORT)) }
                            if (staggerMs > 0L && idx < entries.lastIndex) {
                                delay(staggerMs)
                            }
                        }

                        // After round 2, probe via broadcast getPilot if any bulb is still silent (catches DHCP IP changes)
                        if (round == 1 && pending.isNotEmpty() && pendingMacToOldIp.isNotEmpty()) {
                            val probeBytes = """{"method":"getPilot","params":{}}""".toByteArray(Charsets.UTF_8)
                            computeBroadcastAddresses().forEach { bcast ->
                                runCatching { socket.send(DatagramPacket(probeBytes, probeBytes.size, bcast, WIZ_UDP_PORT)) }
                            }
                        }

                        val deadline = System.currentTimeMillis() + roundWindows[round]
                        while (isActive && pending.isNotEmpty() && System.currentTimeMillis() < deadline) {
                            val pkt = DatagramPacket(buf, buf.size)
                            try {
                                socket.receive(pkt)
                            } catch (_: SocketTimeoutException) {
                                continue
                            } catch (_: Throwable) {
                                break
                            }
                            val replyIp = pkt.address?.hostAddress ?: continue
                            val raw = String(pkt.data, pkt.offset, pkt.length, Charsets.UTF_8)
                            val obj = runCatching { JSONObject(raw) }.getOrNull() ?: continue
                            val result = obj.optJSONObject("result") ?: continue
                            val replyMac = result.optString("mac", "").trim().lowercase()

                            if (replyIp in pending && result.optBoolean("success", true)) {
                                if (!result.has("state")) {
                                    // Direct command ACK from target bulb
                                    pending.remove(replyIp)
                                    if (replyMac.isNotEmpty()) pendingMacToOldIp.remove(replyMac)
                                }
                            } else if (replyMac.isNotEmpty()) {
                                val oldIp = pendingMacToOldIp[replyMac]
                                if (oldIp != null && oldIp != replyIp) {
                                    val payload = pending.remove(oldIp)
                                    if (payload != null) {
                                        pending[replyIp] = payload
                                        pendingMacToOldIp[replyMac] = replyIp
                                        remapBulbIp(roomId, oldIp, replyIp, replyMac)
                                        val addr = runCatching { InetAddress.getByName(replyIp) }.getOrNull()
                                        if (addr != null) {
                                            val bytes = payload.toByteArray(Charsets.UTF_8)
                                            runCatching { socket.send(DatagramPacket(bytes, bytes.size, addr, WIZ_UDP_PORT)) }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        roomCommandJobs[roomId] = job
        job.invokeOnCompletion { roomCommandJobs.remove(roomId, job) }
    }

    private fun remapBulbIp(roomId: Int, oldIp: String, newIp: String, mac: String) {
        var snapshotToSave: List<WizRoomState>? = null
        _state.update { cur ->
            val updated = cur.rooms.map { r ->
                if (r.roomId == roomId) {
                    val nextIps = r.bulbIps.map { if (it == oldIp) newIp else it }.distinct()
                    val nextMacByIp = LinkedHashMap(r.bulbMacByIp).apply {
                        remove(oldIp)
                        put(newIp, mac)
                    }
                    val nextOnIps = r.onBulbIps.map { if (it == oldIp) newIp else it }.toSet()
                    r.copy(
                        bulbIps = nextIps,
                        bulbMacByIp = nextMacByIp,
                        onBulbIps = nextOnIps,
                        activeZoneId = computeActiveZoneId(r.roomId, nextMacByIp, nextOnIps)
                    )
                } else r
            }
            snapshotToSave = updated
            cur.copy(rooms = updated)
        }
        snapshotToSave?.let(::saveCachedRooms)
    }

    private suspend fun discoverRoomsViaUdp(): List<WizRoomState> {
        val fallbackRoomByIp = LinkedHashMap<String, Int>()
        val fallbackMacByIp = LinkedHashMap<String, String>()
        _state.value.rooms.forEach { room ->
            room.bulbIps.forEach { ip ->
                fallbackRoomByIp[ip] = room.roomId
                room.bulbMacByIp[ip]?.let { mac ->
                    if (mac.isNotBlank()) fallbackMacByIp[ip] = mac
                }
            }
        }

        val bulbRoomByIp = LinkedHashMap<String, Int>()
        val bulbMacByIp = LinkedHashMap<String, String>()
        val bulbPilotByIp = LinkedHashMap<String, Triple<Boolean, Int, Int?>>()
        val multicastLock = runCatching {
            val wm = appContext.getSystemService(Context.WIFI_SERVICE) as? WifiManager
            wm?.createMulticastLock("obsidian_wiz_lock")?.apply {
                setReferenceCounted(false)
                acquire()
            }
        }.getOrNull()

        try {
            val targets = computeBroadcastAddresses()
            val cachedIps = _state.value.rooms.flatMap { it.bulbIps }.distinct()
            DatagramSocket().use { socket ->
                socket.broadcast = true
                socket.soTimeout = 130

                val cfgBytes = """{"method":"getSystemConfig","params":{}}""".toByteArray(Charsets.UTF_8)
                val pilotBytes = """{"method":"getPilot","params":{}}""".toByteArray(Charsets.UTF_8)

                // Send getSystemConfig first, stagger briefly so bulbs do not drop simultaneous packets
                targets.forEach { addr ->
                    runCatching { socket.send(DatagramPacket(cfgBytes, cfgBytes.size, addr, WIZ_UDP_PORT)) }
                }
                cachedIps.forEach { ip ->
                    val addr = runCatching { InetAddress.getByName(ip) }.getOrNull() ?: return@forEach
                    runCatching { socket.send(DatagramPacket(cfgBytes, cfgBytes.size, addr, WIZ_UDP_PORT)) }
                }

                delay(25L)

                targets.forEach { addr ->
                    runCatching { socket.send(DatagramPacket(pilotBytes, pilotBytes.size, addr, WIZ_UDP_PORT)) }
                }
                cachedIps.forEach { ip ->
                    val addr = runCatching { InetAddress.getByName(ip) }.getOrNull() ?: return@forEach
                    runCatching { socket.send(DatagramPacket(pilotBytes, pilotBytes.size, addr, WIZ_UDP_PORT)) }
                }

                val pilotSentAt = System.currentTimeMillis()
                val expectedIps = cachedIps.toSet()
                val deadline = pilotSentAt + 650L
                var retriedMissing = false
                val buf = ByteArray(2048)
                while (System.currentTimeMillis() < deadline) {
                    val pkt = DatagramPacket(buf, buf.size)
                    try {
                        socket.receive(pkt)
                    } catch (_: SocketTimeoutException) {
                        val elapsed = System.currentTimeMillis() - pilotSentAt
                        val missingIps = expectedIps - bulbPilotByIp.keys
                        if (!retriedMissing && missingIps.isNotEmpty() && elapsed >= 170L) {
                            retriedMissing = true
                            missingIps.forEach { ip ->
                                val addr = runCatching { InetAddress.getByName(ip) }.getOrNull() ?: return@forEach
                                runCatching { socket.send(DatagramPacket(cfgBytes, cfgBytes.size, addr, WIZ_UDP_PORT)) }
                                runCatching { socket.send(DatagramPacket(pilotBytes, pilotBytes.size, addr, WIZ_UDP_PORT)) }
                            }
                            continue
                        }
                        if (bulbPilotByIp.isNotEmpty() && (expectedIps.isEmpty() || missingIps.isEmpty())) {
                            break
                        }
                        continue
                    } catch (_: Throwable) {
                        break
                    }
                    val ip = pkt.address?.hostAddress ?: continue
                    val raw = String(pkt.data, pkt.offset, pkt.length, Charsets.UTF_8)
                    val obj = runCatching { JSONObject(raw) }.getOrNull() ?: continue
                    val result = obj.optJSONObject("result") ?: continue
                    val mac = result.optString("mac", "").trim().lowercase()
                    if (mac.isNotEmpty()) {
                        bulbMacByIp[ip] = mac
                    }
                    if (result.has("roomId")) {
                        bulbRoomByIp[ip] = result.optInt("roomId", 0)
                    }
                    if (result.has("state")) {
                        val isOn = result.optBoolean("state", false)
                        val dim = result.optInt("dimming", 80).coerceIn(10, 100)
                        val sceneId = if (result.has("sceneId")) {
                            result.optInt("sceneId", 0).takeIf { it > 0 }
                        } else null
                        bulbPilotByIp[ip] = Triple(isOn, dim, sceneId)
                    }
                    if (expectedIps.isNotEmpty() &&
                        bulbPilotByIp.keys.containsAll(expectedIps) &&
                        (System.currentTimeMillis() - pilotSentAt) >= 120L
                    ) {
                        break
                    }
                }
            }
        } catch (_: Throwable) {
            return emptyList()
        } finally {
            runCatching { if (multicastLock?.isHeld == true) multicastLock.release() }
        }

        val allIps = (bulbRoomByIp.keys + bulbPilotByIp.keys).distinct()
        if (allIps.isEmpty()) return emptyList()

        val grouped = LinkedHashMap<Int, MutableList<String>>()
        allIps.forEach { ip ->
            val rId = bulbRoomByIp[ip] ?: fallbackRoomByIp[ip] ?: 0
            grouped.getOrPut(rId) { mutableListOf() }.add(ip)
        }

        // Deduplicate by MAC and retain cached silent bulbs so slow replies never evict bulbs from a room
        val discoveredMacs = bulbMacByIp.values.toSet()
        val cachedRoomsById = _state.value.rooms.associateBy { it.roomId }
        val sortedRoomIds = grouped.keys.sorted()
        return sortedRoomIds.mapIndexed { idx, rId ->
            val dedupIps = LinkedHashMap<String, String>() // mac or ip key -> ip
            grouped[rId].orEmpty().forEach { ip ->
                val mac = bulbMacByIp[ip] ?: fallbackMacByIp[ip]
                val dedupKey = if (!mac.isNullOrBlank()) mac else "ip:$ip"
                dedupIps[dedupKey] = ip
            }
            val ips = dedupIps.values.toMutableList()
            val roomMacs = LinkedHashMap<String, String>()
            ips.forEach { ip ->
                val mac = bulbMacByIp[ip] ?: fallbackMacByIp[ip]
                if (!mac.isNullOrBlank()) {
                    roomMacs[ip] = mac
                }
            }
            cachedRoomsById[rId]?.let { cachedRoom ->
                cachedRoom.bulbIps.forEach { cachedIp ->
                    val cachedMac = cachedRoom.bulbMacByIp[cachedIp]?.lowercase()
                    val alreadyPresent = if (!cachedMac.isNullOrBlank()) {
                        cachedMac in discoveredMacs || cachedMac in roomMacs.values
                    } else {
                        cachedIp in ips
                    }
                    if (!alreadyPresent) {
                        ips.add(cachedIp)
                        if (!cachedMac.isNullOrBlank()) {
                            roomMacs[cachedIp] = cachedMac
                        }
                    }
                }
            }
            val onIps = ips.filter { bulbPilotByIp[it]?.first == true }.toSet()
            val allPilots = ips.mapNotNull { bulbPilotByIp[it] }
            val activePilots = onIps.mapNotNull { bulbPilotByIp[it] }.ifEmpty { allPilots }
            val anyOn = onIps.isNotEmpty()
            val avgDim = if (activePilots.isNotEmpty()) {
                (activePilots.map { it.second }.average()).toInt().coerceIn(10, 100)
            } else 80
            val activeScene = activePilots
                .firstOrNull { pilot ->
                    pilot.third != null && WizScenePreset.entries.any { it.sceneId == pilot.third }
                }?.third
                ?: activePilots.firstOrNull { it.third != null }?.third
            WizRoomState(
                roomId = rId,
                name = defaultRoomName(rId, idx),
                bulbIps = ips,
                isOn = anyOn,
                dimming = avgDim,
                activeSceneId = activeScene,
                bulbMacByIp = roomMacs,
                onBulbIps = onIps,
                zones = zonesForRoom(rId, roomMacs.values),
                activeZoneId = computeActiveZoneId(rId, roomMacs, onIps)
            )
        }
    }

    private fun defaultZonesForRoom(
        roomId: Int,
        bulbMacs: Collection<String>
    ): List<Pair<WizZoneOption, Set<String>>> {
        val lowerMacs = bulbMacs.map { it.lowercase() }
        return when {
            roomId == LIVING_ROOM_ID || lowerMacs.any { it in DEFAULT_LIVING_FRONT_MACS } -> listOf(
                WizZoneOption("front", "Front") to DEFAULT_LIVING_FRONT_MACS,
                WizZoneOption("back", "Back") to DEFAULT_LIVING_BACK_MACS
            )
            roomId == GAME_ROOM_ID || lowerMacs.any { it in DEFAULT_GAME_NIGHT_MACS } -> listOf(
                WizZoneOption("night", "Night") to DEFAULT_GAME_NIGHT_MACS,
                WizZoneOption("movies", "Movies") to DEFAULT_GAME_MOVIES_MACS
            )
            else -> emptyList()
        }
    }

    private fun resolveZoneMacs(
        roomId: Int,
        zoneId: String,
        defaultMacs: Set<String>
    ): Set<String> {
        val saved = prefs.getString("zone_${roomId}_${zoneId}", null)
            ?: when (zoneId) {
                "front" -> prefs.getString("zone_front_$roomId", null)
                "back" -> prefs.getString("zone_back_$roomId", null)
                else -> null
            }
        val parsed = saved.orEmpty()
            .split(",")
            .map { it.trim().lowercase() }
            .filter { it.isNotEmpty() }
            .toSet()
        return if (parsed.isNotEmpty()) parsed else defaultMacs
    }

    private fun zonesForRoom(roomId: Int, bulbMacs: Collection<String>): List<WizZoneOption> =
        defaultZonesForRoom(roomId, bulbMacs).map { it.first }

    private fun computeActiveZoneId(
        roomId: Int,
        bulbMacByIp: Map<String, String>,
        onBulbIps: Set<String>
    ): String? {
        if (onBulbIps.isEmpty() || bulbMacByIp.isEmpty()) return null
        val allMacs = bulbMacByIp.values.toSet()
        val onMacs = onBulbIps.mapNotNull { bulbMacByIp[it] }.toSet()
        if (onMacs.isEmpty() || onMacs.size >= allMacs.size) return null
        for ((option, defaultMacs) in defaultZonesForRoom(roomId, allMacs)) {
            val targetMacs = resolveZoneMacs(roomId, option.id, defaultMacs).intersect(allMacs)
            if (targetMacs.isNotEmpty() && onMacs == targetMacs) {
                return option.id
            }
        }
        return null
    }

    private fun defaultRoomName(roomId: Int, ordinal: Int): String {
        val saved = prefs.getString("room_name_$roomId", null)
        if (!saved.isNullOrBlank()) return saved
        return when (ordinal) {
            0 -> "Living room"
            1 -> "Game Room"
            else -> "Room ${ordinal + 1}"
        }
    }

    private fun isWifiConnected(): Boolean {
        val cm = appContext.getSystemService(Context.CONNECTIVITY_SERVICE) as? ConnectivityManager ?: return false
        val net = cm.activeNetwork ?: return false
        val caps = cm.getNetworkCapabilities(net) ?: return false
        return caps.hasTransport(NetworkCapabilities.TRANSPORT_WIFI)
    }

    private fun computeBroadcastAddresses(): List<InetAddress> {
        val results = LinkedHashSet<InetAddress>()
        runCatching {
            val cm = appContext.getSystemService(Context.CONNECTIVITY_SERVICE) as? ConnectivityManager
            val link = cm?.getLinkProperties(cm.activeNetwork)
            link?.linkAddresses?.forEach { la ->
                val addr = la.address
                if (addr is Inet4Address && !addr.isLoopbackAddress) {
                    val prefix = la.prefixLength.coerceIn(0, 32)
                    val ipBytes = addr.address
                    val mask = if (prefix == 0) 0 else (-1 shl (32 - prefix))
                    val ipInt = ((ipBytes[0].toInt() and 0xFF) shl 24) or
                        ((ipBytes[1].toInt() and 0xFF) shl 16) or
                        ((ipBytes[2].toInt() and 0xFF) shl 8) or
                        (ipBytes[3].toInt() and 0xFF)
                    val bcast = ipInt or mask.inv()
                    val bcastBytes = byteArrayOf(
                        ((bcast ushr 24) and 0xFF).toByte(),
                        ((bcast ushr 16) and 0xFF).toByte(),
                        ((bcast ushr 8) and 0xFF).toByte(),
                        (bcast and 0xFF).toByte()
                    )
                    results.add(InetAddress.getByAddress(bcastBytes))
                }
            }
        }
        runCatching { results.add(InetAddress.getByName("255.255.255.255")) }
        return results.toList()
    }

    private fun saveCachedRooms(rooms: List<WizRoomState>) {
        val serialized = rooms.joinToString("||") { r ->
            val bulbs = r.bulbIps.joinToString(",") { ip ->
                val mac = r.bulbMacByIp[ip]
                if (!mac.isNullOrBlank()) "$ip=$mac" else ip
            }
            "${r.roomId}::${r.name.replace("::", " ")}::$bulbs"
        }
        prefs.edit().putString("cached_rooms", serialized).apply()
    }

    private fun loadCachedRooms(): List<WizRoomState> {
        val raw = prefs.getString("cached_rooms", null).orEmpty()
        if (raw.isBlank()) return emptyList()
        return raw.split("||").mapNotNull { entry ->
            val parts = entry.split("::")
            if (parts.size < 3) return@mapNotNull null
            val rId = parts[0].toIntOrNull() ?: return@mapNotNull null
            val name = parts[1].ifBlank { "Room" }
            val ips = mutableListOf<String>()
            val macByIp = LinkedHashMap<String, String>()
            parts[2].split(",").forEach { token ->
                val clean = token.trim()
                if (clean.isEmpty()) return@forEach
                val eq = clean.indexOf('=')
                if (eq > 0) {
                    val ip = clean.substring(0, eq).trim()
                    val mac = clean.substring(eq + 1).trim().lowercase()
                    if (ip.isNotEmpty()) {
                        ips.add(ip)
                        if (mac.isNotEmpty()) macByIp[ip] = mac
                    }
                } else {
                    ips.add(clean)
                }
            }
            if (ips.isEmpty()) return@mapNotNull null
            WizRoomState(
                roomId = rId,
                name = name,
                bulbIps = ips,
                isOn = false,
                dimming = 80,
                activeSceneId = null,
                bulbMacByIp = macByIp,
                zones = zonesForRoom(rId, macByIp.values)
            )
        }
    }

    companion object {
        private const val WIZ_UDP_PORT = 38899
        const val WIZ_PACKAGE = "com.wizconnected.wiz2"
        private const val LIVING_ROOM_ID = 29093072
        private const val GAME_ROOM_ID = 29093116
        private val DEFAULT_LIVING_FRONT_MACS = setOf(
            "cc4085b978be",
            "cc4085b97564",
            "cc4085b972b0",
            "cc4085b9751c"
        )
        private val DEFAULT_LIVING_BACK_MACS = setOf(
            "cc4085b974fe",
            "cc4085af41c2",
            "cc4085b970f8"
        )
        private val DEFAULT_GAME_NIGHT_MACS = setOf(
            "cc40858598ae",
            "cc4085721abc"
        )
        private val DEFAULT_GAME_MOVIES_MACS = setOf(
            "cc40858598ae",
            "cc4085721abc",
            "cc4085858baa",
            "cc4085721ab8"
        )
    }
}
