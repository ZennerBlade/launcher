package com.obsidian.launcher.core.icons

import android.content.ComponentCallbacks2
import android.content.Context
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.net.Uri
import android.util.LruCache
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import com.obsidian.launcher.core.data.InstalledAppsRepository
import com.obsidian.launcher.core.model.ComponentKey
import com.obsidian.launcher.core.model.IconPackInfo
import com.obsidian.launcher.core.model.IconSurface
import com.obsidian.launcher.ui.theme.ThemeIconProvider
import com.obsidian.launcher.ui.theme.ThemeRegistry
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Deferred
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.async
import kotlinx.coroutines.launch
import java.io.File
import java.io.FileOutputStream
import java.util.Calendar
import java.util.concurrent.ConcurrentHashMap

/**
 * Resolves app icons for Home and Drawer surfaces with a byte-bounded [LruCache],
 * in-flight request deduplication, dynamic calendar cache keys, and a bounded PNG disk cache.
 */
class IconResolver(
    context: Context,
    private val appsRepository: InstalledAppsRepository
) {
    private val appContext = context.applicationContext
    private val packageManager = appContext.packageManager
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)

    // 16 MB KB-sized LruCache (sizeOf in KB)
    private val memoryCache = object : LruCache<String, ImageBitmap>(16 * 1024) {
        override fun sizeOf(key: String, value: ImageBitmap): Int =
            ((value.width * value.height * 4) / 1024).coerceAtLeast(1)
    }

    private val versionCodes = ConcurrentHashMap<ComponentKey, Long>()
    private val inFlight = ConcurrentHashMap<String, Deferred<ImageBitmap?>>()
    private val diskCacheDir = File(appContext.cacheDir, "icons").apply { mkdirs() }

    private val defaultSource = DefaultIconSource(appContext, appsRepository, materialYouMonochrome = false)
    private val monochromeSource = DefaultIconSource(appContext, appsRepository, materialYouMonochrome = true)
    private val packSources = ConcurrentHashMap<String, IconPackThemeSource>()

    init {
        scope.launch {
            runCatching {
                val files = diskCacheDir.listFiles().orEmpty()
                var totalBytes = 0L
                val validFiles = ArrayList<File>(files.size)
                for (file in files) {
                    if (!file.isFile) continue
                    if (!file.name.contains("_n3")) {
                        file.delete()
                    } else {
                        totalBytes += file.length()
                        validFiles.add(file)
                    }
                }
                if (totalBytes > MAX_DISK_CACHE_BYTES) {
                    validFiles.sortBy { it.lastModified() }
                    for (file in validFiles) {
                        if (totalBytes <= MAX_DISK_CACHE_BYTES * 8 / 10) break
                        val len = file.length()
                        if (file.delete()) totalBytes -= len
                    }
                }
            }
        }
        scope.launch {
            val previousPkgVersions = HashMap<String, Long>()
            appsRepository.allApps.collect { apps ->
                val changedPackages = HashSet<String>()
                for (entry in apps) {
                    val prevKeyVer = versionCodes.put(entry.key, entry.versionCode)
                    if (prevKeyVer != null && prevKeyVer != entry.versionCode) {
                        changedPackages.add(entry.key.packageName)
                    }
                    val prevPkgVer = previousPkgVersions.put(entry.key.packageName, entry.versionCode)
                    if (prevPkgVer != null && prevPkgVer != entry.versionCode) {
                        packSources.remove(entry.key.packageName)
                    }
                }
                if (changedPackages.isNotEmpty()) {
                    memoryCache.snapshot().keys.forEach { cacheKey ->
                        if (changedPackages.any { pkg -> cacheKey.startsWith("${sanitize(pkg)}_") }) {
                            memoryCache.remove(cacheKey)
                        }
                    }
                }
            }
        }
    }

    /**
     * Synchronous RAM-cache lookup used by Compose [produceState] initialValue so spotlighted
     * icons never flash a placeholder frame during fast A-Z scrubbing.
     */
    fun getCachedIcon(
        key: ComponentKey,
        surface: IconSurface,
        activeIconPack: String?,
        applyPackToDrawer: Boolean,
        materialYouMonochrome: Boolean,
        customIconUri: String? = null,
        sizePx: Int = 192,
        activeThemeId: String = ThemeRegistry.DEFAULT_THEME_ID
    ): ImageBitmap? {
        val targetSize = sizePx.coerceAtLeast(16)
        val allowTheme = surface == IconSurface.HOME || applyPackToDrawer
        val effectivePack = if (allowTheme) activeIconPack?.takeIf { it.isNotBlank() } else null
        val effectiveMono = allowTheme && materialYouMonochrome
        val effectiveCustomUri = if (surface == IconSurface.HOME) {
            customIconUri?.takeIf { it.isNotBlank() }
        } else {
            null
        }
        val themeSpec = if (allowTheme) ThemeRegistry.resolve(activeThemeId) else null
        val builtInProvider = if (allowTheme && themeSpec != null) {
            ThemeRegistry.iconProviderFor(themeSpec.id)
        } else {
            null
        }
        val useBuiltIn = builtInProvider != null &&
            themeSpec != null &&
            (themeSpec.icons.overridesUserIconPack || effectivePack == null)
        val themeId = when {
            effectiveCustomUri != null -> "custom_${effectiveCustomUri.hashCode()}"
            useBuiltIn -> "btheme_${builtInProvider.providerId}"
            effectivePack != null -> "pack_$effectivePack"
            effectiveMono -> monochromeSource.themeId
            else -> defaultSource.themeId
        }
        val versionCode = versionCodes[key]
            ?: appsRepository.allAppsByKey.value[key]?.versionCode?.also { versionCodes[key] = it }
            ?: return null
        val calDay = if (effectiveCustomUri == null && !useBuiltIn && effectivePack != null && packSources[effectivePack]?.isCalendarComponent(key) == true) {
            Calendar.getInstance().get(Calendar.DAY_OF_MONTH)
        } else {
            null
        }
        val cacheKey = buildCacheKey(key, versionCode, themeId, targetSize, calDay)
        return memoryCache.get(cacheKey)
    }

    suspend fun resolveIcon(
        key: ComponentKey,
        surface: IconSurface,
        activeIconPack: String?,
        applyPackToDrawer: Boolean,
        materialYouMonochrome: Boolean,
        customIconUri: String? = null,
        sizePx: Int = 192,
        activeThemeId: String = ThemeRegistry.DEFAULT_THEME_ID
    ): ImageBitmap? {
        val targetSize = sizePx.coerceAtLeast(16)
        val allowTheme = surface == IconSurface.HOME || applyPackToDrawer
        val effectivePack = if (allowTheme) activeIconPack?.takeIf { it.isNotBlank() } else null
        val effectiveMono = allowTheme && materialYouMonochrome
        val effectiveCustomUri = if (surface == IconSurface.HOME) {
            customIconUri?.takeIf { it.isNotBlank() }
        } else {
            null
        }

        val themeSpec = if (allowTheme) ThemeRegistry.resolve(activeThemeId) else null
        val builtInProvider = if (allowTheme && themeSpec != null) {
            ThemeRegistry.iconProviderFor(themeSpec.id)
        } else {
            null
        }
        val useBuiltIn = builtInProvider != null &&
            themeSpec != null &&
            (themeSpec.icons.overridesUserIconPack || effectivePack == null)

        val themeId = when {
            effectiveCustomUri != null -> "custom_${effectiveCustomUri.hashCode()}"
            useBuiltIn -> "btheme_${builtInProvider.providerId}"
            effectivePack != null -> "pack_$effectivePack"
            effectiveMono -> monochromeSource.themeId
            else -> defaultSource.themeId
        }

        val packSource = if (effectiveCustomUri == null && !useBuiltIn && effectivePack != null) {
            val ps = packSources.getOrPut(effectivePack) {
                IconPackThemeSource(appContext, effectivePack, appsRepository, defaultSource)
            }
            ps
        } else {
            null
        }

        val versionCode = resolveVersionCode(key)
        val calDay = if (packSource?.isCalendarComponent(key) == true) {
            Calendar.getInstance().get(Calendar.DAY_OF_MONTH)
        } else {
            null
        }
        val cacheKey = buildCacheKey(key, versionCode, themeId, targetSize, calDay)
        memoryCache.get(cacheKey)?.let { return it }

        val deferred = inFlight.computeIfAbsent(cacheKey) {
            scope.async(Dispatchers.IO) {
                try {
                    packSource?.ensureLoaded()
                    memoryCache.get(cacheKey)?.let { return@async it }
                    val diskFile = File(diskCacheDir, "$cacheKey.png")
                    if (diskFile.isFile) {
                        val decoded = runCatching { BitmapFactory.decodeFile(diskFile.absolutePath) }.getOrNull()
                        if (decoded != null) {
                            val imageBitmap = decoded.asImageBitmap()
                            memoryCache.put(cacheKey, imageBitmap)
                            return@async imageBitmap
                        }
                    }

                    val bitmap = resolveBitmap(
                        key = key,
                        customUri = effectiveCustomUri,
                        builtInProvider = if (useBuiltIn) builtInProvider else null,
                        packSource = packSource,
                        monochrome = effectiveMono,
                        sizePx = targetSize
                    ) ?: return@async null

                    writeDiskCache(diskFile, bitmap)
                    val imageBitmap = bitmap.asImageBitmap()
                    memoryCache.put(cacheKey, imageBitmap)
                    imageBitmap
                } finally {
                    inFlight.remove(cacheKey)
                }
            }
        }
        return deferred.await()
    }

    fun scanIconPacks(): List<IconPackInfo> = IconPackScanner.scanIconPacks(packageManager)

    fun invalidateMemoryCache() {
        memoryCache.evictAll()
        packSources.clear()
    }

    @Suppress("DEPRECATION")
    fun trimMemory(level: Int) {
        when {
            level >= ComponentCallbacks2.TRIM_MEMORY_COMPLETE -> {
                memoryCache.evictAll()
                packSources.clear()
            }
            level >= ComponentCallbacks2.TRIM_MEMORY_BACKGROUND -> {
                memoryCache.trimToSize(memoryCache.maxSize() / 3)
            }
            level >= ComponentCallbacks2.TRIM_MEMORY_UI_HIDDEN -> {
                memoryCache.trimToSize((memoryCache.maxSize() * 2) / 3)
            }
        }
    }

    private suspend fun resolveBitmap(
        key: ComponentKey,
        customUri: String?,
        builtInProvider: ThemeIconProvider?,
        packSource: IconPackThemeSource?,
        monochrome: Boolean,
        sizePx: Int
    ): Bitmap? {
        if (customUri != null) {
            decodeCustomUri(customUri, sizePx)?.let { return IconNormalizer.normalize(it, sizePx) }
        }

        if (builtInProvider != null) {
            val fallbackSource = if (monochrome) monochromeSource else defaultSource
            builtInProvider.resolveIcon(
                context = appContext,
                key = key,
                fallbackBitmap = { fallbackSource.resolveIcon(key, sizePx) },
                sizePx = sizePx
            )?.let { return it }
        }

        if (packSource != null) {
            packSource.resolveIcon(key, sizePx)?.let { return IconNormalizer.normalize(it, sizePx) }
        }

        val source = if (monochrome) monochromeSource else defaultSource
        return source.resolveIcon(key, sizePx)?.let { IconNormalizer.normalize(it, sizePx) }
    }

    private fun decodeCustomUri(rawUri: String, sizePx: Int): Bitmap? {
        return runCatching {
            val uri = Uri.parse(rawUri)
            val bounds = BitmapFactory.Options().apply { inJustDecodeBounds = true }
            appContext.contentResolver.openInputStream(uri)?.use { stream ->
                BitmapFactory.decodeStream(stream, null, bounds)
            }
            val sampleSize = calculateInSampleSize(bounds.outWidth, bounds.outHeight, sizePx)
            val decodeOpts = BitmapFactory.Options().apply { inSampleSize = sampleSize }
            val raw = appContext.contentResolver.openInputStream(uri)?.use { stream ->
                BitmapFactory.decodeStream(stream, null, decodeOpts)
            } ?: return null
            if (raw.width == sizePx && raw.height == sizePx) {
                raw
            } else {
                Bitmap.createScaledBitmap(raw, sizePx, sizePx, true).also {
                    if (it !== raw) raw.recycle()
                }
            }
        }.getOrNull()
    }

    private fun calculateInSampleSize(width: Int, height: Int, reqSize: Int): Int {
        var inSampleSize = 1
        if (height > reqSize || width > reqSize) {
            var halfH = height / 2
            var halfW = width / 2
            while (halfH / inSampleSize >= reqSize && halfW / inSampleSize >= reqSize) {
                inSampleSize *= 2
            }
        }
        return inSampleSize.coerceAtLeast(1)
    }

    private fun resolveVersionCode(key: ComponentKey): Long {
        versionCodes[key]?.let { return it }
        appsRepository.allAppsByKey.value[key]?.let {
            versionCodes[key] = it.versionCode
            return it.versionCode
        }
        return runCatching {
            packageManager.getPackageInfo(key.packageName, PackageManager.PackageInfoFlags.of(0L)).longVersionCode
        }.getOrDefault(0L).also { versionCodes[key] = it }
    }

    private fun buildCacheKey(
        key: ComponentKey,
        versionCode: Long,
        themeId: String,
        sizePx: Int,
        calendarDay: Int?
    ): String {
        val base = "${sanitize(key.packageName)}_${sanitize(key.className)}_${key.userSerial}_${versionCode}_${sanitize(themeId)}_n3"
        val sized = if (sizePx == 192) base else "${base}_$sizePx"
        return if (calendarDay != null) "${sized}_d$calendarDay" else sized
    }

    private fun sanitize(value: String): String =
        SANITIZE_REGEX.replace(value, "_")

    private fun writeDiskCache(target: File, bitmap: Bitmap) {
        runCatching {
            @Suppress("DEPRECATION")
            val tmp = File(diskCacheDir, "${target.name}.${Thread.currentThread().id}.tmp")
            FileOutputStream(tmp).use { out ->
                bitmap.compress(Bitmap.CompressFormat.PNG, 100, out)
            }
            if (!tmp.renameTo(target)) {
                tmp.delete()
            }
        }
    }

    companion object {
        private val SANITIZE_REGEX = Regex("[^A-Za-z0-9._-]")
        private const val MAX_DISK_CACHE_BYTES = 25L * 1024L * 1024L
    }
}
