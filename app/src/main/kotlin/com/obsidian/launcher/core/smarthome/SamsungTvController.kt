package com.obsidian.launcher.core.smarthome

import android.content.Context
import android.content.Intent
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.net.wifi.WifiManager
import android.util.Base64
import android.util.Log
import androidx.compose.runtime.Immutable
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.async
import kotlinx.coroutines.awaitAll
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch
import kotlinx.coroutines.sync.Semaphore
import kotlinx.coroutines.sync.withPermit
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.io.EOFException
import java.io.InputStream
import java.io.OutputStream
import java.net.DatagramPacket
import java.net.DatagramSocket
import java.net.Inet4Address
import java.net.InetAddress
import java.net.InetSocketAddress
import java.net.Socket
import java.net.SocketTimeoutException
import java.net.URLEncoder
import java.security.SecureRandom
import java.security.cert.X509Certificate
import java.util.concurrent.atomic.AtomicBoolean
import javax.net.ssl.SSLContext
import javax.net.ssl.SSLSocket
import javax.net.ssl.TrustManager
import javax.net.ssl.X509TrustManager

@Immutable
data class SamsungTvState(
    val name: String = "65\" OLED",
    val ip: String? = null,
    val mac: String? = null,
    val isOnHomeWifi: Boolean = false,
    val isDiscovering: Boolean = false,
    val isOnline: Boolean = false,
    val powerState: String = "unknown",
    val pairingRequired: Boolean = false,
    val hasToken: Boolean = false,
    val lastFeedback: String? = null
)

enum class SamsungTvKey(val samsungCode: String, val feedbackLabel: String) {
    POWER("KEY_POWER", "POWER"),
    VOL_UP("KEY_VOLUP", "VOL +"),
    VOL_DOWN("KEY_VOLDOWN", "VOL −"),
    MUTE("KEY_MUTE", "MUTE"),
    CH_UP("KEY_CHUP", "CH +"),
    CH_DOWN("KEY_CHDOWN", "CH −"),
    UP("KEY_UP", "UP"),
    DOWN("KEY_DOWN", "DOWN"),
    LEFT("KEY_LEFT", "LEFT"),
    RIGHT("KEY_RIGHT", "RIGHT"),
    ENTER("KEY_ENTER", "OK"),
    RETURN("KEY_RETURN", "BACK"),
    HOME("KEY_HOME", "HOME"),
    SOURCE("KEY_SOURCE", "SRC"),
    PLAY_PAUSE("KEY_PAUSE", "PLAY/PAUSE"),
    MENU("KEY_MENU", "MENU")
}

internal fun isSamsungTvDescriptor(
    name: String,
    description: String,
    model: String
): Boolean {
    val n = name.lowercase()
    val d = description.lowercase()
    val m = model.lowercase()
    if (n.contains("soundbar") || d.contains("soundbar") || m.contains("aispk") || m.startsWith("hw-")) {
        return false
    }
    return d.contains("dtv") || d.contains("rcr") || n.contains("oled") || n.contains("qled") || n.contains("tv") || n.contains("frame")
}

internal fun decodeHtmlEntities(raw: String): String {
    if (!raw.contains('&')) return raw
    val named = raw
        .replace("&quot;", "\"")
        .replace("&apos;", "'")
        .replace("&#39;", "'")
        .replace("&lt;", "<")
        .replace("&gt;", ">")
        .replace("&amp;", "&")
    return NUMERIC_ENTITY_REGEX.replace(named) { match ->
        val code = match.groupValues[1].toIntOrNull()
        if (code != null && code in 32..0x10FFFF) {
            String(Character.toChars(code))
        } else {
            match.value
        }
    }
}

private val NUMERIC_ENTITY_REGEX = Regex("&#(\\d+);")

private data class TvProbeResult(
    val ip: String,
    val name: String,
    val mac: String?,
    val powerState: String
)

/**
 * Zero-idle-cost pure-Kotlin local LAN controller for Samsung Tizen Smart TVs.
 * Uses HTTP `:8001/api/v2/` for status/discovery, SSDP `M-SEARCH` fallback, Wake-on-LAN UDP
 * magic packets for cold standby wake, and a self-contained RFC 6455 `wss://:8002` client for
 * remote keys with persisted auth token. Disconnects cleanly whenever the Widget Hub closes.
 */
class SamsungTvController(context: Context) {
    private val appContext = context.applicationContext
    private val prefs = appContext.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    private val discovering = AtomicBoolean(false)
    private val wsConnectLock = Any()
    private val wsWriteLock = Any()
    private val random = SecureRandom()

    private val _state = MutableStateFlow(loadInitialState())
    val state: StateFlow<SamsungTvState> = _state.asStateFlow()

    @Volatile
    private var lastRefreshMs = 0L

    @Volatile
    private var activeSocket: SSLSocket? = null

    @Volatile
    private var activeOut: OutputStream? = null

    @Volatile
    private var channelAuthorized = false

    @Volatile
    private var wsReaderJob: Job? = null

    @Volatile
    private var feedbackClearJob: Job? = null

    @Volatile
    private var nextPlaySendsPause = true

    private fun loadInitialState(): SamsungTvState {
        val cachedIp = prefs.getString(KEY_IP, null)?.takeIf { it.isNotBlank() }
        val cachedName = prefs.getString(KEY_NAME, null)?.takeIf { it.isNotBlank() } ?: DEFAULT_TV_NAME
        val cachedMac = prefs.getString(KEY_MAC, null)?.takeIf { it.isNotBlank() }
        val cachedToken = prefs.getString(KEY_TOKEN, null)?.takeIf { it.isNotBlank() }
        return SamsungTvState(
            name = cachedName,
            ip = cachedIp,
            mac = cachedMac,
            isOnHomeWifi = isWifiConnected(),
            hasToken = cachedToken != null
        )
    }

    fun refresh(force: Boolean = false) {
        val now = System.currentTimeMillis()
        val cur = _state.value
        if (!force && cur.isOnline && (now - lastRefreshMs) < 10_000L) {
            _state.update { it.copy(isOnHomeWifi = isWifiConnected()) }
            return
        }
        val wifiUp = isWifiConnected()
        if (!wifiUp) {
            disconnect()
            _state.update {
                it.copy(
                    isOnHomeWifi = false,
                    isDiscovering = false,
                    isOnline = false,
                    powerState = "offline"
                )
            }
            return
        }
        if (!discovering.compareAndSet(false, true)) return
        _state.update { it.copy(isOnHomeWifi = true, isDiscovering = true) }

        scope.launch {
            try {
                val cachedIp = prefs.getString(KEY_IP, null)?.takeIf { it.isNotBlank() }
                var probe = cachedIp?.let { probeTvInfo(it, timeoutMs = 900) }
                if (probe == null) {
                    val discoveredIps = discoverSamsungIpsViaSsdp()
                    for (candidateIp in discoveredIps) {
                        if (candidateIp == cachedIp) continue
                        val candidate = probeTvInfo(candidateIp, timeoutMs = 900)
                        if (candidate != null) {
                            probe = candidate
                            break
                        }
                    }
                }
                if (probe == null) {
                    // Wired Samsung TVs often drop SSDP multicast across Wi-Fi/Ethernet bridges.
                    probe = scanSubnetForSamsungTv(excludeIp = cachedIp)
                }
                lastRefreshMs = System.currentTimeMillis()
                if (probe != null) {
                    Log.w(TAG, "Discovered Samsung TV: ${probe.name} at ${probe.ip} (${probe.powerState})")
                    saveTvCache(probe.ip, probe.name, probe.mac)
                    val tokenPresent = !prefs.getString(KEY_TOKEN, null).isNullOrBlank()
                    _state.update {
                        it.copy(
                            name = probe.name,
                            ip = probe.ip,
                            mac = probe.mac ?: it.mac,
                            isOnHomeWifi = true,
                            isDiscovering = false,
                            isOnline = true,
                            powerState = probe.powerState,
                            hasToken = tokenPresent
                        )
                    }
                } else {
                    Log.w(TAG, "Samsung TV not reachable (cachedIp=$cachedIp)")
                    _state.update {
                        it.copy(
                            isOnHomeWifi = true,
                            isDiscovering = false,
                            isOnline = false,
                            powerState = if (it.ip != null || it.mac != null) "standby" else "offline"
                        )
                    }
                }
            } finally {
                discovering.set(false)
            }
        }
    }

    fun sendKey(key: SamsungTvKey) {
        if (!isWifiConnected()) {
            _state.update { it.copy(isOnHomeWifi = false, isOnline = false) }
            showFeedback("NO WI-FI")
            return
        }
        showFeedback(key.feedbackLabel)

        scope.launch {
            var targetIp = _state.value.ip ?: prefs.getString(KEY_IP, null)?.takeIf { it.isNotBlank() }
            val targetMac = _state.value.mac ?: prefs.getString(KEY_MAC, null)?.takeIf { it.isNotBlank() }

            if (key == SamsungTvKey.POWER) {
                val likelyOff = !_state.value.isOnline || _state.value.powerState.equals("standby", ignoreCase = true)
                if (likelyOff && targetMac != null) {
                    sendWakeOnLan(targetMac)
                    delay(1_800L)
                    refresh(force = true)
                    return@launch
                }
            }

            if (targetIp == null) {
                val found = discoverSamsungIpsViaSsdp().firstNotNullOfOrNull { probeTvInfo(it, 900) }
                    ?: scanSubnetForSamsungTv(excludeIp = null)
                if (found != null) {
                    saveTvCache(found.ip, found.name, found.mac)
                    targetIp = found.ip
                    _state.update {
                        it.copy(
                            name = found.name,
                            ip = found.ip,
                            mac = found.mac ?: it.mac,
                            isOnline = true,
                            powerState = found.powerState
                        )
                    }
                }
            }

            if (targetIp == null) {
                if (key == SamsungTvKey.POWER && targetMac != null) {
                    sendWakeOnLan(targetMac)
                }
                showFeedback("OFFLINE")
                return@launch
            }

            val codeToSend = if (key == SamsungTvKey.PLAY_PAUSE) {
                val code = if (nextPlaySendsPause) "KEY_PAUSE" else "KEY_PLAY"
                nextPlaySendsPause = !nextPlaySendsPause
                code
            } else {
                key.samsungCode
            }

            var sent = sendCommandOverSocket(targetIp, codeToSend)
            if (!sent) {
                // Retry once after clean reconnect
                disconnectSocketOnly()
                if (ensureConnected(targetIp)) {
                    sent = sendCommandOverSocket(targetIp, codeToSend)
                }
            }
            if (!sent && key == SamsungTvKey.POWER && targetMac != null) {
                sendWakeOnLan(targetMac)
            }
            if (key == SamsungTvKey.POWER) {
                delay(1_800L)
                refresh(force = true)
            }
        }
    }

    fun disconnect() {
        disconnectSocketOnly()
    }

    fun openSmartThings(context: Context) {
        val intent = context.packageManager.getLaunchIntentForPackage(SMARTTHINGS_PACKAGE)
            ?.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        if (intent != null) {
            runCatching { context.startActivity(intent) }
        }
    }

    private fun showFeedback(label: String) {
        _state.update { it.copy(lastFeedback = label) }
        feedbackClearJob?.cancel()
        feedbackClearJob = scope.launch {
            delay(850L)
            _state.update { cur -> if (cur.lastFeedback == label) cur.copy(lastFeedback = null) else cur }
        }
    }

    private fun sendCommandOverSocket(ip: String, keyCode: String): Boolean {
        if (activeSocket?.isClosed != false || !channelAuthorized) {
            if (!ensureConnected(ip)) return false
        }
        val payload = JSONObject()
            .put("method", "ms.remote.control")
            .put(
                "params",
                JSONObject()
                    .put("Cmd", "Click")
                    .put("DataOfCmd", keyCode)
                    .put("Option", "false")
                    .put("TypeOfRemote", "SendRemoteKey")
            )
            .toString()
        return writeMaskedTextFrame(payload)
    }

    private fun ensureConnected(ip: String): Boolean = synchronized(wsConnectLock) {
        if (activeSocket?.isClosed == false && channelAuthorized) return true
        disconnectSocketOnly()

        var pendingSocket: SSLSocket? = null
        return try {
            val remoteName = Base64.encodeToString(
                "Obsidian Launcher".toByteArray(Charsets.UTF_8),
                Base64.NO_WRAP
            )
            val savedToken = prefs.getString(KEY_TOKEN, null)?.takeIf { it.isNotBlank() }
            val encodedName = URLEncoder.encode(remoteName, "UTF-8")
            val tokenParam = if (savedToken != null) "&token=${URLEncoder.encode(savedToken, "UTF-8")}" else ""
            val path = "/api/v2/channels/samsung.remote.control?name=$encodedName$tokenParam"

            val sslFactory = createLocalLanSslContext().socketFactory
            val socket = (sslFactory.createSocket() as SSLSocket).also { pendingSocket = it }
            socket.connect(InetSocketAddress(ip, SAMSUNG_WSS_PORT), 2_200)
            socket.soTimeout = 7_500
            socket.startHandshake()

            val out = socket.outputStream
            val input = socket.inputStream
            val keyBytes = ByteArray(16).also { random.nextBytes(it) }
            val wsKey = Base64.encodeToString(keyBytes, Base64.NO_WRAP)

            val handshake = buildString {
                append("GET $path HTTP/1.1\r\n")
                append("Host: $ip:$SAMSUNG_WSS_PORT\r\n")
                append("Upgrade: websocket\r\n")
                append("Connection: Upgrade\r\n")
                append("Sec-WebSocket-Key: $wsKey\r\n")
                append("Sec-WebSocket-Version: 13\r\n\r\n")
            }
            out.write(handshake.toByteArray(Charsets.US_ASCII))
            out.flush()

            val statusHeader = readHttpHeaders(input)
            if (!statusHeader.contains("101")) {
                runCatching { socket.close() }
                pendingSocket = null
                return false
            }

            // Wait synchronously for ms.channel.connect (or unauthorized/timeout)
            val firstMsg = readNextTextFrame(input, out)
            if (firstMsg == null) {
                runCatching { socket.close() }
                pendingSocket = null
                _state.update { it.copy(pairingRequired = true) }
                return false
            }
            val eventObj = runCatching { JSONObject(firstMsg) }.getOrNull()
            val event = eventObj?.optString("event").orEmpty()
            if (event == "ms.channel.unauthorized" || event == "ms.channel.timeOut") {
                runCatching { socket.close() }
                pendingSocket = null
                _state.update { it.copy(pairingRequired = true) }
                return false
            }
            if (event == "ms.channel.connect") {
                val newToken = eventObj?.optJSONObject("data")?.optString("token")?.takeIf { it.isNotBlank() }
                if (newToken != null) {
                    prefs.edit().putString(KEY_TOKEN, newToken).apply()
                    _state.update { it.copy(hasToken = true, pairingRequired = false, isOnline = true) }
                } else {
                    _state.update { it.copy(pairingRequired = false, isOnline = true) }
                }
            }

            socket.soTimeout = 0 // Reader loop blocks cleanly until disconnect()
            activeSocket = socket
            activeOut = out
            channelAuthorized = true
            pendingSocket = null

            wsReaderJob = scope.launch {
                runReaderLoop(socket, input, out)
            }
            true
        } catch (t: Throwable) {
            Log.w(TAG, "Samsung TV WSS connect failed for $ip", t)
            pendingSocket?.let { sock -> runCatching { sock.close() } }
            disconnectSocketOnly()
            false
        }
    }

    private fun runReaderLoop(socket: SSLSocket, input: InputStream, out: OutputStream) {
        try {
            while (scope.isActive && !socket.isClosed) {
                val msg = readNextTextFrame(input, out) ?: break
                val obj = runCatching { JSONObject(msg) }.getOrNull() ?: continue
                when (obj.optString("event")) {
                    "ms.channel.connect" -> {
                        val tok = obj.optJSONObject("data")?.optString("token")?.takeIf { it.isNotBlank() }
                        if (tok != null) {
                            prefs.edit().putString(KEY_TOKEN, tok).apply()
                            _state.update { it.copy(hasToken = true, pairingRequired = false, isOnline = true) }
                        }
                    }
                    "ms.channel.unauthorized" -> {
                        _state.update { it.copy(pairingRequired = true) }
                    }
                }
            }
        } catch (_: Throwable) {
            // Clean close or standby
        } finally {
            if (activeSocket === socket) {
                disconnectSocketOnly()
            }
        }
    }

    private fun disconnectSocketOnly() = synchronized(wsConnectLock) {
        channelAuthorized = false
        val job = wsReaderJob
        wsReaderJob = null
        job?.cancel()
        val sock = activeSocket
        activeSocket = null
        activeOut = null
        if (sock != null) {
            runCatching { sock.close() }
        }
    }

    private fun writeMaskedTextFrame(text: String): Boolean = synchronized(wsWriteLock) {
        val out = activeOut ?: return false
        return writeMaskedFrameInternal(out, opcode = 0x1, payload = text.toByteArray(Charsets.UTF_8))
    }

    private fun writeMaskedFrameInternal(out: OutputStream, opcode: Int, payload: ByteArray): Boolean {
        return try {
            val frame = ByteArrayOutputStream(payload.size + 14)
            frame.write(0x80 or (opcode and 0x0F))
            val len = payload.size
            when {
                len <= 125 -> frame.write(0x80 or len)
                len <= 65535 -> {
                    frame.write(0x80 or 126)
                    frame.write((len ushr 8) and 0xFF)
                    frame.write(len and 0xFF)
                }
                else -> {
                    frame.write(0x80 or 127)
                    val l = len.toLong()
                    for (shift in 56 downTo 0 step 8) {
                        frame.write(((l ushr shift) and 0xFFL).toInt())
                    }
                }
            }
            val mask = ByteArray(4).also { random.nextBytes(it) }
            frame.write(mask)
            val masked = ByteArray(len)
            for (i in 0 until len) {
                masked[i] = (payload[i].toInt() xor mask[i % 4].toInt()).toByte()
            }
            frame.write(masked)
            out.write(frame.toByteArray())
            out.flush()
            true
        } catch (_: Throwable) {
            false
        }
    }

    private fun readHttpHeaders(input: InputStream): String {
        val buf = ByteArrayOutputStream()
        var state = 0
        while (buf.size() < 8192) {
            val b = input.read()
            if (b < 0) break
            buf.write(b)
            state = when {
                state == 0 && b == '\r'.code -> 1
                state == 1 && b == '\n'.code -> 2
                state == 2 && b == '\r'.code -> 3
                state == 3 && b == '\n'.code -> return buf.toString("ISO_8859_1")
                b == '\r'.code -> 1
                else -> 0
            }
        }
        return buf.toString("ISO_8859_1")
    }

    private fun readNextTextFrame(input: InputStream, out: OutputStream): String? {
        while (true) {
            val b0 = input.read()
            if (b0 < 0) return null
            val opcode = b0 and 0x0F
            val b1 = input.read()
            if (b1 < 0) return null
            val masked = (b1 and 0x80) != 0
            var length = (b1 and 0x7F).toLong()
            when (length) {
                126L -> {
                    val hi = readExactByte(input)
                    val lo = readExactByte(input)
                    length = ((hi shl 8) or lo).toLong()
                }
                127L -> {
                    length = 0L
                    repeat(8) {
                        length = (length shl 8) or readExactByte(input).toLong()
                    }
                }
            }
            if (length < 0L || length > 262_144L) return null
            val maskKey = if (masked) readExactBytes(input, 4) else null
            val payload = readExactBytes(input, length.toInt())
            if (maskKey != null) {
                for (i in payload.indices) {
                    payload[i] = (payload[i].toInt() xor maskKey[i % 4].toInt()).toByte()
                }
            }
            when (opcode) {
                0x1 -> return String(payload, Charsets.UTF_8)
                0x8 -> return null // Close
                0x9 -> synchronized(wsWriteLock) {
                    writeMaskedFrameInternal(out, opcode = 0xA, payload = payload) // Pong
                }
                // Ignore binary/pong/continuation frames
            }
        }
    }

    private fun readExactByte(input: InputStream): Int {
        val b = input.read()
        if (b < 0) throw EOFException("Unexpected EOF in WebSocket frame")
        return b
    }

    private fun readExactBytes(input: InputStream, count: Int): ByteArray {
        val out = ByteArray(count)
        var offset = 0
        while (offset < count) {
            val n = input.read(out, offset, count - offset)
            if (n < 0) throw EOFException("Unexpected EOF reading WebSocket payload")
            offset += n
        }
        return out
    }

    private fun probeTvInfo(ip: String, timeoutMs: Int): TvProbeResult? {
        return try {
            val addr = InetAddress.getByName(ip)
            // Strictly scope local plain-HTTP discovery socket to RFC 1918 private LAN addresses.
            if (!addr.isSiteLocalAddress) return null
            val rawResponse = Socket().use { sock ->
                sock.connect(InetSocketAddress(addr, SAMSUNG_REST_PORT), timeoutMs)
                sock.soTimeout = timeoutMs
                val req = "GET /api/v2/ HTTP/1.1\r\nHost: $ip:$SAMSUNG_REST_PORT\r\nConnection: close\r\n\r\n"
                val out = sock.getOutputStream()
                out.write(req.toByteArray(Charsets.US_ASCII))
                out.flush()
                val inp = sock.getInputStream()
                val bytes = ByteArrayOutputStream(4096)
                val buf = ByteArray(1024)
                while (bytes.size() < 32_768) {
                    val n = inp.read(buf)
                    if (n < 0) break
                    bytes.write(buf, 0, n)
                }
                bytes.toString("UTF-8")
            }
            val headerEnd = rawResponse.indexOf("\r\n\r\n")
            if (headerEnd < 0) return null
            val headers = rawResponse.substring(0, headerEnd)
            val statusLine = headers.lineSequence().firstOrNull().orEmpty()
            if (!statusLine.contains(" 200") && !statusLine.contains(" 201") && !statusLine.contains(" 204")) {
                return null
            }
            val bodyRaw = rawResponse.substring(headerEnd + 4)
            val jsonStart = bodyRaw.indexOf('{')
            val jsonEnd = bodyRaw.lastIndexOf('}')
            if (jsonStart < 0 || jsonEnd <= jsonStart) return null
            val body = bodyRaw.substring(jsonStart, jsonEnd + 1)
            val root = JSONObject(body)
            val device = root.optJSONObject("device") ?: root
            val rawName = device.optString("name", root.optString("name", DEFAULT_TV_NAME))
            val decodedName = decodeHtmlEntities(rawName).trim().ifBlank { DEFAULT_TV_NAME }
            val description = device.optString("description", "")
            val model = device.optString("model", device.optString("modelName", ""))
            if (!isSamsungTvDescriptor(decodedName, description, model)) {
                return null
            }
            val mac = device.optString("wifiMac", "").trim().takeIf { it.contains(":") }
            val power = device.optString("PowerState", "on").lowercase().ifBlank { "on" }
            TvProbeResult(ip = ip, name = decodedName, mac = mac, powerState = power)
        } catch (_: Throwable) {
            null
        }
    }

    private suspend fun scanSubnetForSamsungTv(excludeIp: String?): TvProbeResult? {
        val prefix = getLocalIpv4SubnetPrefix() ?: return null
        val selfIp = getLocalIpv4Address()
        val candidates = (1..254).map { "$prefix.$it" }.filter { it != excludeIp && it != selfIp }
        val sem = Semaphore(32)
        val openHosts = coroutineScope {
            candidates.map { host ->
                async(Dispatchers.IO) {
                    sem.withPermit {
                        val open = runCatching {
                            Socket().use { s ->
                                s.connect(InetSocketAddress(host, SAMSUNG_REST_PORT), 180)
                                true
                            }
                        }.getOrDefault(false)
                        if (open) host else null
                    }
                }
            }.awaitAll().filterNotNull()
        }
        for (host in openHosts) {
            val result = probeTvInfo(host, timeoutMs = 800)
            if (result != null) return result
        }
        return null
    }

    private fun getLocalIpv4Address(): String? = runCatching {
        val cm = appContext.getSystemService(Context.CONNECTIVITY_SERVICE) as? ConnectivityManager ?: return null
        val link = cm.getLinkProperties(cm.activeNetwork) ?: return null
        link.linkAddresses
            .map { it.address }
            .firstOrNull { it is Inet4Address && !it.isLoopbackAddress && it.isSiteLocalAddress }
            ?.hostAddress
    }.getOrNull()

    private fun getLocalIpv4SubnetPrefix(): String? {
        val ip = getLocalIpv4Address() ?: return null
        val lastDot = ip.lastIndexOf('.')
        return if (lastDot > 0) ip.substring(0, lastDot) else null
    }

    private fun discoverSamsungIpsViaSsdp(): List<String> {
        val found = LinkedHashSet<String>()
        val multicastLock = runCatching {
            val wm = appContext.getSystemService(Context.WIFI_SERVICE) as? WifiManager
            wm?.createMulticastLock("obsidian_samsung_ssdp")?.apply {
                setReferenceCounted(false)
                acquire()
            }
        }.getOrNull()

        try {
            val group = InetAddress.getByName("239.255.255.250")
            val targets = listOf(
                "urn:samsung.com:device:RemoteControlReceiver:1",
                "urn:dial-multiscreen-org:service:dial:1"
            )
            DatagramSocket().use { socket ->
                socket.soTimeout = 300
                targets.forEach { st ->
                    val req = buildString {
                        append("M-SEARCH * HTTP/1.1\r\n")
                        append("HOST: 239.255.255.250:1900\r\n")
                        append("MAN: \"ssdp:discover\"\r\n")
                        append("MX: 1\r\n")
                        append("ST: $st\r\n\r\n")
                    }.toByteArray(Charsets.US_ASCII)
                    runCatching { socket.send(DatagramPacket(req, req.size, group, 1900)) }
                }
                val buf = ByteArray(2048)
                val deadline = System.currentTimeMillis() + 1_400L
                while (System.currentTimeMillis() < deadline) {
                    val pkt = DatagramPacket(buf, buf.size)
                    try {
                        socket.receive(pkt)
                        val host = pkt.address?.hostAddress
                        if (!host.isNullOrBlank()) {
                            found.add(host)
                        }
                    } catch (_: SocketTimeoutException) {
                        continue
                    } catch (_: Throwable) {
                        break
                    }
                }
            }
        } catch (_: Throwable) {
            // Return whatever was gathered
        } finally {
            runCatching { if (multicastLock?.isHeld == true) multicastLock.release() }
        }
        return found.toList()
    }

    private fun sendWakeOnLan(mac: String) {
        val clean = mac.replace(":", "").replace("-", "").trim()
        if (clean.length != 12) return
        val macBytes = ByteArray(6) { idx ->
            clean.substring(idx * 2, idx * 2 + 2).toInt(16).toByte()
        }
        val packetBytes = ByteArray(6 + 16 * 6)
        for (i in 0 until 6) packetBytes[i] = 0xFF.toByte()
        for (i in 0 until 16) {
            System.arraycopy(macBytes, 0, packetBytes, 6 + i * 6, 6)
        }
        val targets = computeBroadcastAddresses()
        runCatching {
            DatagramSocket().use { socket ->
                socket.broadcast = true
                repeat(3) {
                    targets.forEach { addr ->
                        runCatching { socket.send(DatagramPacket(packetBytes, packetBytes.size, addr, 9)) }
                    }
                    Thread.sleep(55L)
                }
            }
        }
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

    private fun createLocalLanSslContext(): SSLContext {
        // Scoped exclusively to local LAN Samsung Tizen self-signed WSS sockets (:8002).
        val localTrustManager = object : X509TrustManager {
            override fun checkClientTrusted(chain: Array<out X509Certificate>?, authType: String?) = Unit
            override fun checkServerTrusted(chain: Array<out X509Certificate>?, authType: String?) = Unit
            override fun getAcceptedIssuers(): Array<X509Certificate> = emptyArray()
        }
        return SSLContext.getInstance("TLS").apply {
            init(null, arrayOf<TrustManager>(localTrustManager), random)
        }
    }

    private fun saveTvCache(ip: String, name: String, mac: String?) {
        prefs.edit()
            .putString(KEY_IP, ip)
            .putString(KEY_NAME, name)
            .apply {
                if (!mac.isNullOrBlank()) putString(KEY_MAC, mac)
            }
            .apply()
    }

    private fun isWifiConnected(): Boolean {
        val cm = appContext.getSystemService(Context.CONNECTIVITY_SERVICE) as? ConnectivityManager ?: return false
        val net = cm.activeNetwork ?: return false
        val caps = cm.getNetworkCapabilities(net) ?: return false
        return caps.hasTransport(NetworkCapabilities.TRANSPORT_WIFI)
    }

    companion object {
        private const val TAG = "SamsungTvController"
        private const val PREFS_NAME = "obsidian_samsung_tv_cache"
        private const val KEY_IP = "tv_ip"
        private const val KEY_NAME = "tv_name"
        private const val KEY_MAC = "tv_mac"
        private const val KEY_TOKEN = "tv_token"
        private const val DEFAULT_TV_NAME = "65\" OLED"
        private const val SAMSUNG_REST_PORT = 8001
        private const val SAMSUNG_WSS_PORT = 8002
        const val SMARTTHINGS_PACKAGE = "com.samsung.android.oneconnect"
    }
}
