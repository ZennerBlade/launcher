package com.obsidian.launcher.core.shortcuts

import android.content.Context
import android.content.pm.LauncherApps
import android.content.pm.ShortcutInfo
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.Rect
import android.graphics.drawable.Drawable
import android.os.UserHandle
import android.os.UserManager
import android.util.LruCache
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import com.obsidian.launcher.ui.theme.ThemeRegistry
import com.obsidian.launcher.ui.theme.pixelcity.PIXEL_CITY_THEME_ID
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityIconCatalog
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityProceduralIcon
import com.obsidian.launcher.ui.theme.thickglass.ThickGlassIconCatalog
import com.obsidian.launcher.ui.theme.thickglass.ThickGlassProceduralIcon
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

data class AppShortcutInfo(
    val id: String,
    val packageName: String,
    val shortLabel: String,
    val longLabel: String?,
    val userSerial: Long,
    val userHandle: UserHandle,
    val iconBitmap: ImageBitmap?
)

class AppShortcutRepository(context: Context) {
    private val appContext = context.applicationContext
    private val launcherApps: LauncherApps? = appContext.getSystemService(LauncherApps::class.java)
    private val userManager: UserManager? = appContext.getSystemService(UserManager::class.java)

    // Bounded at 64 entries to keep pinned shortcut icon decoding off the main path.
    private val pinnedIconCache = LruCache<String, ImageBitmap>(64)

    fun peekCachedPinnedShortcutIcon(
        packageName: String,
        shortcutId: String,
        activeThemeId: String,
        sizePx: Int = PINNED_ICON_SIZE_PX
    ): ImageBitmap? = pinnedIconCache.get(
        "$activeThemeId|$packageName|$shortcutId|${sizePx.coerceIn(24, 512)}"
    )

    fun hasShortcutHostPermission(): Boolean =
        runCatching { launcherApps?.hasShortcutHostPermission() == true }.getOrDefault(false)

    suspend fun queryShortcutsForPackage(
        packageName: String,
        userHandle: UserHandle,
        limit: Int = 4,
        activeThemeId: String = ThemeRegistry.DEFAULT_THEME_ID
    ): List<AppShortcutInfo> = withContext(Dispatchers.IO) {
        val apps = launcherApps ?: return@withContext emptyList()
        if (limit <= 0 || packageName.isBlank()) return@withContext emptyList()

        try {
            val query = LauncherApps.ShortcutQuery()
                .setPackage(packageName)
                .setQueryFlags(
                    LauncherApps.ShortcutQuery.FLAG_MATCH_MANIFEST or
                        LauncherApps.ShortcutQuery.FLAG_MATCH_DYNAMIC or
                        LauncherApps.ShortcutQuery.FLAG_MATCH_PINNED
                )

            val raw = apps.getShortcuts(query, userHandle).orEmpty()
            if (raw.isEmpty()) return@withContext emptyList()

            val densityDpi = appContext.resources.displayMetrics.densityDpi
            raw.asSequence()
                .filter { it.isEnabled }
                .filterNot {
                    it.id.equals("removeIcon", ignoreCase = true) ||
                        it.shortLabel?.toString()?.equals("Remove Icon", ignoreCase = true) == true
                }
                .distinctBy { it.id }
                .sortedWith(
                    compareBy<ShortcutInfo>(
                        {
                            when {
                                it.isPinned -> 0
                                it.isDeclaredInManifest -> 1
                                else -> 2
                            }
                        },
                        { it.rank }
                    )
                )
                .take(limit)
                .map { info ->
                    val short = info.shortLabel?.toString()?.takeIf { it.isNotBlank() }
                        ?: info.longLabel?.toString()?.takeIf { it.isNotBlank() }
                        ?: info.id
                    val long = info.longLabel?.toString()?.takeIf { it.isNotBlank() }
                    val handle = info.userHandle ?: userHandle
                    val serial = runCatching { userManager?.getSerialNumberForUser(handle) ?: 0L }
                        .getOrDefault(0L)
                    val icon = resolveShortcutIconInternal(
                        apps = apps,
                        info = info,
                        packageName = packageName,
                        shortcutId = info.id,
                        label = short,
                        activeThemeId = activeThemeId,
                        densityDpi = densityDpi,
                        sizePx = QUERY_ICON_SIZE_PX
                    )
                    AppShortcutInfo(
                        id = info.id,
                        packageName = packageName,
                        shortLabel = short,
                        longLabel = long,
                        userSerial = serial,
                        userHandle = handle,
                        iconBitmap = icon
                    )
                }
                .toList()
        } catch (_: SecurityException) {
            emptyList()
        } catch (_: IllegalStateException) {
            emptyList()
        } catch (_: Exception) {
            emptyList()
        }
    }

    fun startShortcut(
        packageName: String,
        shortcutId: String,
        userHandle: UserHandle,
        sourceBounds: Rect?
    ): Boolean {
        val apps = launcherApps ?: return false
        return runCatching {
            apps.startShortcut(packageName, shortcutId, sourceBounds, null, userHandle)
            true
        }.getOrDefault(false)
    }

    suspend fun resolvePinnedShortcutIcon(
        packageName: String,
        shortcutId: String,
        label: String,
        userHandle: UserHandle,
        activeThemeId: String,
        sizePx: Int = PINNED_ICON_SIZE_PX
    ): ImageBitmap? = withContext(Dispatchers.IO) {
        val safeSize = sizePx.coerceIn(24, 512)
        val cacheKey = "$activeThemeId|$packageName|$shortcutId|$safeSize"
        pinnedIconCache.get(cacheKey)?.let { return@withContext it }

        val resolved = try {
            when (activeThemeId) {
                PIXEL_CITY_THEME_ID -> {
                    val assetId = PixelCityIconCatalog.assetForShortcut(packageName, shortcutId, label)
                    if (assetId != null) loadPixelCityAsset(assetId, safeSize) else null
                }
                THICK_GLASS_THEME_ID -> {
                    val entry = ThickGlassIconCatalog.entryForShortcut(packageName, shortcutId, label)
                    if (entry != null) loadThickGlassAsset(entry.assetId, safeSize) else null
                }
                else -> null
            } ?: decodeShortcutDrawableById(
                packageName = packageName,
                shortcutId = shortcutId,
                userHandle = userHandle,
                activeThemeId = activeThemeId,
                sizePx = safeSize
            )
        } catch (_: SecurityException) {
            null
        } catch (_: IllegalStateException) {
            null
        } catch (_: Exception) {
            null
        }

        if (resolved != null) {
            pinnedIconCache.put(cacheKey, resolved)
        }
        resolved
    }

    fun invalidateCache() {
        pinnedIconCache.evictAll()
    }

    private fun resolveShortcutIconInternal(
        apps: LauncherApps,
        info: ShortcutInfo,
        packageName: String,
        shortcutId: String,
        label: String,
        activeThemeId: String,
        densityDpi: Int,
        sizePx: Int
    ): ImageBitmap? {
        if (activeThemeId == PIXEL_CITY_THEME_ID) {
            val pixelAsset = PixelCityIconCatalog.assetForShortcut(packageName, shortcutId, label)
            if (pixelAsset != null) {
                loadPixelCityAsset(pixelAsset, sizePx)?.let { return it }
            }
        }
        if (activeThemeId == THICK_GLASS_THEME_ID) {
            val entry = ThickGlassIconCatalog.entryForShortcut(packageName, shortcutId, label)
            if (entry != null) {
                loadThickGlassAsset(entry.assetId, sizePx)?.let { return it }
            }
        }
        val drawable = runCatching { apps.getShortcutIconDrawable(info, densityDpi) }.getOrNull()
        return drawable?.let { wrapShortcutDrawable(it, activeThemeId, sizePx) }
    }

    private fun decodeShortcutDrawableById(
        packageName: String,
        shortcutId: String,
        userHandle: UserHandle,
        activeThemeId: String,
        sizePx: Int
    ): ImageBitmap? {
        val apps = launcherApps ?: return null
        val query = LauncherApps.ShortcutQuery()
            .setPackage(packageName)
            .setShortcutIds(listOf(shortcutId))
            .setQueryFlags(
                LauncherApps.ShortcutQuery.FLAG_MATCH_MANIFEST or
                    LauncherApps.ShortcutQuery.FLAG_MATCH_DYNAMIC or
                    LauncherApps.ShortcutQuery.FLAG_MATCH_PINNED
            )
        val info = apps.getShortcuts(query, userHandle)?.firstOrNull() ?: return null
        val densityDpi = appContext.resources.displayMetrics.densityDpi
        val drawable = runCatching { apps.getShortcutIconDrawable(info, densityDpi) }.getOrNull()
            ?: return null
        return wrapShortcutDrawable(drawable, activeThemeId, sizePx)
    }

    private fun wrapShortcutDrawable(
        drawable: Drawable,
        activeThemeId: String,
        sizePx: Int
    ): ImageBitmap? {
        val raw = drawableToBitmap(drawable, sizePx) ?: return null
        return when (activeThemeId) {
            THICK_GLASS_THEME_ID -> {
                val wrapped = runCatching {
                    ThickGlassProceduralIcon.wrap(raw, sizePx)
                }.getOrNull()
                if (wrapped != null) {
                    if (wrapped !== raw) raw.recycle()
                    wrapped.asImageBitmap()
                } else {
                    raw.asImageBitmap()
                }
            }
            PIXEL_CITY_THEME_ID -> {
                val wrapped = runCatching {
                    PixelCityProceduralIcon.wrap(raw, sizePx)
                }.getOrNull()
                if (wrapped != null) {
                    if (wrapped !== raw) raw.recycle()
                    wrapped.asImageBitmap()
                } else {
                    raw.asImageBitmap()
                }
            }
            else -> raw.asImageBitmap()
        }
    }

    private fun loadPixelCityAsset(assetId: String, sizePx: Int): ImageBitmap? {
        val path = "themes/pixel_city/icons/$assetId.png"
        return runCatching {
            appContext.assets.open(path).use { input ->
                val opts = BitmapFactory.Options().apply {
                    inPreferredConfig = Bitmap.Config.ARGB_8888
                    inScaled = false
                }
                val decoded = BitmapFactory.decodeStream(input, null, opts) ?: return@use null
                if (decoded.width == sizePx && decoded.height == sizePx) {
                    decoded.asImageBitmap()
                } else {
                    val scaled = Bitmap.createScaledBitmap(decoded, sizePx, sizePx, false)
                    if (scaled !== decoded) decoded.recycle()
                    scaled.asImageBitmap()
                }
            }
        }.getOrNull()
    }

    private fun loadThickGlassAsset(assetId: String, sizePx: Int): ImageBitmap? {
        val path = "themes/thick_glass/icons/$assetId.webp"
        return runCatching {
            appContext.assets.open(path).use { input ->
                val decoded = BitmapFactory.decodeStream(input) ?: return@use null
                if (decoded.width == sizePx && decoded.height == sizePx) {
                    decoded.asImageBitmap()
                } else {
                    val scaled = Bitmap.createScaledBitmap(decoded, sizePx, sizePx, true)
                    if (scaled !== decoded) {
                        decoded.recycle()
                    }
                    scaled.asImageBitmap()
                }
            }
        }.getOrNull()
    }

    private fun drawableToBitmap(drawable: Drawable, sizePx: Int): Bitmap? {
        return runCatching {
            val bitmap = Bitmap.createBitmap(sizePx, sizePx, Bitmap.Config.ARGB_8888)
            val canvas = Canvas(bitmap)
            val prevBounds = Rect(drawable.bounds)
            drawable.setBounds(0, 0, sizePx, sizePx)
            drawable.draw(canvas)
            drawable.bounds = prevBounds
            bitmap
        }.getOrNull()
    }

    private companion object {
        const val THICK_GLASS_THEME_ID = "encased_thick_glass"
        const val QUERY_ICON_SIZE_PX = 96
        const val PINNED_ICON_SIZE_PX = 192
    }
}
