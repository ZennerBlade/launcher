package com.obsidian.launcher.core.data

import android.content.Context
import android.content.Intent
import android.content.pm.ApplicationInfo
import android.content.pm.LauncherApps
import android.content.pm.PackageManager
import android.graphics.Rect
import android.net.Uri
import android.os.Handler
import android.os.Looper
import android.os.UserHandle
import android.os.UserManager
import com.obsidian.launcher.core.model.AppEntry
import com.obsidian.launcher.core.model.ComponentKey
import com.obsidian.launcher.core.widgets.WidgetCatalogCache
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.FlowPreview
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.flow.MutableSharedFlow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharedFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asSharedFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.flow.debounce
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.util.concurrent.ConcurrentHashMap

/**
 * Queries launchable apps across all user profiles (including ColorOS Dual Apps / Work Profile)
 * and keeps [allApps] reactive via debounced LauncherApps.Callback updates with zero polling.
 */
@OptIn(FlowPreview::class)
class InstalledAppsRepository(context: Context) {
    private val appContext = context.applicationContext
    private val launcherApps = appContext.getSystemService(LauncherApps::class.java)
    private val userManager = appContext.getSystemService(UserManager::class.java)
    private val packageManager = appContext.packageManager
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)

    private val _allApps = MutableStateFlow<List<AppEntry>>(emptyList())
    val allApps: StateFlow<List<AppEntry>> = _allApps.asStateFlow()

    private val _allAppsByKey = MutableStateFlow<Map<ComponentKey, AppEntry>>(emptyMap())
    val allAppsByKey: StateFlow<Map<ComponentKey, AppEntry>> = _allAppsByKey.asStateFlow()

    private val _packageRemovedEvents = MutableSharedFlow<Pair<String, Long>>(extraBufferCapacity = 16)
    val packageRemovedEvents: SharedFlow<Pair<String, Long>> = _packageRemovedEvents.asSharedFlow()

    private val _packageAddedEvents = MutableSharedFlow<Pair<String, Long>>(extraBufferCapacity = 16)
    val packageAddedEvents: SharedFlow<Pair<String, Long>> = _packageAddedEvents.asSharedFlow()

    private val userHandlesBySerial = ConcurrentHashMap<Long, UserHandle>()
    private val refreshRequests = MutableSharedFlow<Unit>(extraBufferCapacity = 1)

    private val callback = object : LauncherApps.Callback() {
        override fun onPackageRemoved(packageName: String, user: UserHandle) {
            WidgetCatalogCache.invalidate()
            val serial = userManager?.getSerialNumberForUser(user) ?: 0L
            _packageRemovedEvents.tryEmit(packageName to serial)
            refreshApps()
        }

        override fun onPackageAdded(packageName: String, user: UserHandle) {
            WidgetCatalogCache.invalidate()
            val serial = userManager?.getSerialNumberForUser(user) ?: 0L
            _packageAddedEvents.tryEmit(packageName to serial)
            refreshApps()
        }

        override fun onPackageChanged(packageName: String, user: UserHandle) {
            WidgetCatalogCache.invalidate()
            refreshApps()
        }

        override fun onPackagesAvailable(packageNames: Array<out String>, user: UserHandle, replacing: Boolean) {
            WidgetCatalogCache.invalidate()
            if (!replacing) {
                val serial = userManager?.getSerialNumberForUser(user) ?: 0L
                packageNames.forEach { _packageAddedEvents.tryEmit(it to serial) }
            }
            refreshApps()
        }

        override fun onPackagesUnavailable(packageNames: Array<out String>, user: UserHandle, replacing: Boolean) {
            WidgetCatalogCache.invalidate()
            if (!replacing) {
                val serial = userManager?.getSerialNumberForUser(user) ?: 0L
                packageNames.forEach { _packageRemovedEvents.tryEmit(it to serial) }
            }
            refreshApps()
        }
    }

    init {
        launcherApps?.registerCallback(callback, Handler(Looper.getMainLooper()))
        scope.launch {
            refreshRequests
                .debounce(150L)
                .collectLatest {
                    loadInstalledApps()
                }
        }
        scope.launch {
            loadInstalledApps()
        }
    }

    fun refreshApps() {
        refreshRequests.tryEmit(Unit)
    }

    private suspend fun loadInstalledApps() = withContext(Dispatchers.IO) {
        val profiles = userManager?.userProfiles ?: listOf(android.os.Process.myUserHandle())
        val result = mutableListOf<AppEntry>()
        val ownPkg = appContext.packageName
        val versionByPkg = HashMap<String, Long>()

        for (profile in profiles) {
            val serial = userManager?.getSerialNumberForUser(profile) ?: 0L
            userHandlesBySerial[serial] = profile
            val activities = runCatching { launcherApps?.getActivityList(null, profile) }.getOrNull().orEmpty()
            for (info in activities) {
                val comp = info.componentName
                if (comp.packageName == ownPkg) continue
                val label = info.label?.toString()?.trim().takeUnless { it.isNullOrEmpty() } ?: comp.packageName
                val first = label.firstOrNull()?.uppercaseChar() ?: '#'
                val sortLetter = if (first in 'A'..'Z') first else '#'
                val versionCode = versionByPkg.getOrPut(comp.packageName) {
                    runCatching {
                        packageManager.getPackageInfo(
                            comp.packageName,
                            PackageManager.PackageInfoFlags.of(0)
                        ).longVersionCode
                    }.getOrDefault(0L)
                }

                result.add(
                    AppEntry(
                        key = ComponentKey(comp.packageName, comp.className, serial),
                        label = label,
                        sortLetter = sortLetter,
                        versionCode = versionCode,
                        userHandle = profile
                    )
                )
            }
        }

        result.sortWith(compareBy<AppEntry>({ it.sortLetter == '#' }, { it.label.lowercase() }))
        _allAppsByKey.value = result.associateBy { it.key }
        _allApps.value = result
    }

    fun queryLaunchableEntriesForPackage(packageName: String, userSerial: Long): List<AppEntry> {
        val ownPkg = appContext.packageName
        if (packageName == ownPkg) return emptyList()
        val profile = userForSerial(userSerial)
        val activities = runCatching { launcherApps?.getActivityList(packageName, profile) }.getOrNull().orEmpty()
        if (activities.isEmpty()) return emptyList()
        val versionCode = runCatching {
            packageManager.getPackageInfo(
                packageName,
                PackageManager.PackageInfoFlags.of(0)
            ).longVersionCode
        }.getOrDefault(0L)
        return activities.map { info ->
            val comp = info.componentName
            val label = info.label?.toString()?.trim().takeUnless { it.isNullOrEmpty() } ?: comp.packageName
            val first = label.firstOrNull()?.uppercaseChar() ?: '#'
            val sortLetter = if (first in 'A'..'Z') first else '#'
            AppEntry(
                key = ComponentKey(comp.packageName, comp.className, userSerial),
                label = label,
                sortLetter = sortLetter,
                versionCode = versionCode,
                userHandle = profile
            )
        }
    }

    fun userForSerial(serial: Long): UserHandle =
        userHandlesBySerial[serial] ?: android.os.Process.myUserHandle()

    fun launchApp(key: ComponentKey, sourceBounds: Rect? = null): Boolean {
        val user = userForSerial(key.userSerial)
        val directOk = runCatching {
            launcherApps?.startMainActivity(key.toComponentName(), user, sourceBounds, null)
            true
        }.getOrDefault(false)
        if (directOk) return true

        // Fallback for dynamic launcher aliases (e.g., Domino's swapping Default <-> Christmas alias)
        val activeComp = _allApps.value
            .firstOrNull { it.key.packageName == key.packageName && it.key.userSerial == key.userSerial }
            ?.key?.toComponentName()
            ?: runCatching {
                launcherApps?.getActivityList(key.packageName, user)?.firstOrNull()?.componentName
            }.getOrNull()
        if (activeComp != null && activeComp != key.toComponentName()) {
            val aliasOk = runCatching {
                launcherApps?.startMainActivity(activeComp, user, sourceBounds, null)
                true
            }.getOrDefault(false)
            if (aliasOk) return true
        }

        return runCatching {
            val intent = appContext.packageManager.getLaunchIntentForPackage(key.packageName) ?: return false
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            appContext.startActivity(intent)
            true
        }.getOrDefault(false)
    }

    fun openAppInfo(key: ComponentKey) {
        val user = userForSerial(key.userSerial)
        val ok = runCatching {
            launcherApps?.startAppDetailsActivity(key.toComponentName(), user, null, null)
            true
        }.getOrDefault(false)
        if (!ok) {
            val activeComp = _allApps.value
                .firstOrNull { it.key.packageName == key.packageName && it.key.userSerial == key.userSerial }
                ?.key?.toComponentName()
                ?: runCatching {
                    launcherApps?.getActivityList(key.packageName, user)?.firstOrNull()?.componentName
                }.getOrNull()
            if (activeComp != null) {
                runCatching {
                    launcherApps?.startAppDetailsActivity(activeComp, user, null, null)
                }
            }
        }
    }

    fun canUninstallApp(key: ComponentKey): Boolean = runCatching {
        val user = userForSerial(key.userSerial)
        val appInfo = launcherApps?.getApplicationInfo(key.packageName, 0, user)
            ?: packageManager.getApplicationInfo(
                key.packageName,
                PackageManager.ApplicationInfoFlags.of(0)
            )
        (appInfo.flags and ApplicationInfo.FLAG_SYSTEM) == 0
    }.getOrDefault(false)

    fun uninstallApp(key: ComponentKey) {
        val user = userForSerial(key.userSerial)
        runCatching {
            val intent = Intent(
                Intent.ACTION_DELETE,
                Uri.fromParts("package", key.packageName, null)
            ).apply {
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                putExtra(Intent.EXTRA_USER, user)
            }
            appContext.startActivity(intent)
        }
    }

    fun close() {
        runCatching { launcherApps?.unregisterCallback(callback) }
        scope.cancel()
    }
}
