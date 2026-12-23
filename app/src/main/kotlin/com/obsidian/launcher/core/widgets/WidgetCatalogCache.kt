package com.obsidian.launcher.core.widgets

import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProviderInfo
import android.content.ComponentCallbacks2
import android.content.Context
import android.content.pm.PackageManager
import android.os.SystemClock
import android.util.LruCache
import androidx.compose.runtime.Immutable
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import androidx.core.graphics.drawable.toBitmap
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.withContext
import kotlin.math.ceil
import kotlin.math.roundToInt

@Immutable
data class WidgetProviderItem(
    val providerInfo: AppWidgetProviderInfo,
    val providerKey: String,
    val appName: String,
    val widgetLabel: String,
    val packageName: String,
    val cols: Int,
    val rows: Int,
    val spanText: String
)

@Immutable
data class WidgetAppGroup(
    val packageName: String,
    val appName: String,
    val widgets: List<WidgetProviderItem>
)

/**
 * Process-scoped async widget catalog & bounded preview cache so [WidgetPickerSheet] opens
 * instantaneously without PackageManager or bitmap decoding work on the main thread.
 */
object WidgetCatalogCache {
    private const val CACHE_TTL_MS = 60_000L
    private const val MAX_PREVIEW_WIDTH = 320
    private const val MAX_PREVIEW_HEIGHT = 220

    private val loadMutex = Mutex()

    @Volatile
    private var cachedGroups: List<WidgetAppGroup>? = null

    @Volatile
    private var lastLoadedAtMs: Long = 0L

    private val appIconCache = object : LruCache<String, ImageBitmap>(4 * 1024) {
        override fun sizeOf(key: String, value: ImageBitmap): Int =
            ((value.width * value.height * 4) / 1024).coerceAtLeast(1)
    }

    private val previewCache = object : LruCache<String, ImageBitmap>(10 * 1024) {
        override fun sizeOf(key: String, value: ImageBitmap): Int =
            ((value.width * value.height * 4) / 1024).coerceAtLeast(1)
    }

    fun peekCachedGroups(): List<WidgetAppGroup>? = cachedGroups

    suspend fun getOrLoadGroups(
        context: Context,
        forceRefresh: Boolean = false
    ): List<WidgetAppGroup> {
        val current = cachedGroups
        val now = SystemClock.elapsedRealtime()
        if (!forceRefresh && current != null && (now - lastLoadedAtMs) < CACHE_TTL_MS) {
            return current
        }

        return loadMutex.withLock {
            val rechecked = cachedGroups
            val recheckedNow = SystemClock.elapsedRealtime()
            if (!forceRefresh && rechecked != null && (recheckedNow - lastLoadedAtMs) < CACHE_TTL_MS) {
                return@withLock rechecked
            }

            val appContext = context.applicationContext
            val loaded = withContext(Dispatchers.IO) {
                val pm = appContext.packageManager
                val manager = AppWidgetManager.getInstance(appContext)
                val densityVal = appContext.resources.displayMetrics.density.coerceAtLeast(1f)
                val appNameByPkg = HashMap<String, String>()

                val items = manager.installedProviders.orEmpty().map { info ->
                    val pkg = info.provider.packageName
                    val appLabel = appNameByPkg.getOrPut(pkg) {
                        runCatching {
                            val appInfo = pm.getApplicationInfo(pkg, PackageManager.ApplicationInfoFlags.of(0))
                            pm.getApplicationLabel(appInfo).toString()
                        }.getOrElse { pkg }
                    }
                    val widgetLabel = runCatching { info.loadLabel(pm) }
                        .getOrNull()
                        .orEmpty()
                        .ifBlank { appLabel }
                    val cols = if (info.targetCellWidth > 0) {
                        info.targetCellWidth
                    } else {
                        ceil((info.minWidth / densityVal) / 74f).toInt().coerceIn(1, 4)
                    }
                    val rows = if (info.targetCellHeight > 0) {
                        info.targetCellHeight
                    } else {
                        ceil((info.minHeight / densityVal) / 74f).toInt().coerceIn(1, 4)
                    }
                    WidgetProviderItem(
                        providerInfo = info,
                        providerKey = "${info.provider.flattenToString()}_$widgetLabel",
                        appName = appLabel,
                        widgetLabel = widgetLabel,
                        packageName = pkg,
                        cols = cols,
                        rows = rows,
                        spanText = "${cols}\u00D7${rows}"
                    )
                }

                items.groupBy { it.packageName }
                    .values
                    .map { pkgWidgets ->
                        WidgetAppGroup(
                            packageName = pkgWidgets.first().packageName,
                            appName = pkgWidgets.first().appName,
                            widgets = pkgWidgets.sortedBy { it.widgetLabel.lowercase() }
                        )
                    }
                    .sortedBy { it.appName.lowercase() }
            }

            cachedGroups = loaded
            lastLoadedAtMs = SystemClock.elapsedRealtime()
            loaded
        }
    }

    fun invalidate() {
        cachedGroups = null
        lastLoadedAtMs = 0L
    }

    fun evictPreviews() {
        previewCache.evictAll()
    }

    @Suppress("DEPRECATION")
    fun trimMemory(level: Int) {
        if (level >= ComponentCallbacks2.TRIM_MEMORY_UI_HIDDEN) {
            previewCache.evictAll()
        }
        if (level >= ComponentCallbacks2.TRIM_MEMORY_BACKGROUND) {
            appIconCache.trimToSize(appIconCache.maxSize() / 2)
            cachedGroups = null
        }
        if (level >= ComponentCallbacks2.TRIM_MEMORY_COMPLETE) {
            appIconCache.evictAll()
        }
    }

    fun peekAppIcon(packageName: String): ImageBitmap? = appIconCache.get(packageName)

    fun peekWidgetPreview(providerKey: String): ImageBitmap? = previewCache.get(providerKey)

    suspend fun loadAppIcon(context: Context, packageName: String): ImageBitmap? {
        appIconCache.get(packageName)?.let { return it }
        val appContext = context.applicationContext
        val decoded = withContext(Dispatchers.IO) {
            runCatching {
                appContext.packageManager
                    .getApplicationIcon(packageName)
                    .toBitmap(72, 72)
                    .asImageBitmap()
            }.getOrNull()
        }
        if (decoded != null) {
            appIconCache.put(packageName, decoded)
        }
        return decoded
    }

    suspend fun loadWidgetPreview(
        context: Context,
        info: AppWidgetProviderInfo,
        providerKey: String
    ): ImageBitmap? {
        previewCache.get(providerKey)?.let { return it }
        val appContext = context.applicationContext
        val decoded = withContext(Dispatchers.IO) {
            runCatching {
                val previewDrawable = info.loadPreviewImage(appContext, 0)
                val drawable = previewDrawable ?: info.loadIcon(appContext, 0) ?: return@runCatching null
                val rawW = drawable.intrinsicWidth
                val rawH = drawable.intrinsicHeight
                val (baseW, baseH) = if (rawW > 0 && rawH > 0) {
                    rawW to rawH
                } else if (previewDrawable != null) {
                    240 to 140
                } else {
                    96 to 96
                }
                val scale = minOf(
                    MAX_PREVIEW_WIDTH.toFloat() / baseW.toFloat(),
                    MAX_PREVIEW_HEIGHT.toFloat() / baseH.toFloat(),
                    1f
                )
                val targetW = (baseW * scale).roundToInt().coerceIn(64, MAX_PREVIEW_WIDTH)
                val targetH = (baseH * scale).roundToInt().coerceIn(64, MAX_PREVIEW_HEIGHT)
                drawable.toBitmap(targetW, targetH).asImageBitmap()
            }.getOrNull()
        }
        if (decoded != null) {
            previewCache.put(providerKey, decoded)
        }
        return decoded
    }
}
