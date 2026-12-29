package com.obsidian.launcher.ui.theme.thickglass

import android.Manifest
import android.app.WallpaperManager
import android.content.Context
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Matrix
import android.graphics.drawable.BitmapDrawable
import android.media.ExifInterface
import android.net.Uri
import android.os.Environment
import android.util.Log
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.core.content.ContextCompat
import com.obsidian.launcher.ui.theme.LauncherThemeSpec
import com.obsidian.launcher.ui.theme.PageTransitionStyle
import com.obsidian.launcher.ui.theme.ThemeGlassOptics
import com.obsidian.launcher.ui.theme.ThemeIconSpec
import com.obsidian.launcher.ui.theme.ThemeMotionSpec
import com.obsidian.launcher.ui.theme.ThemePalette
import com.obsidian.launcher.ui.theme.ThemeSurfaces
import com.obsidian.launcher.ui.theme.ThemeWallpaperSpec
import com.obsidian.launcher.ui.theme.UnlockRevealStyle
import java.io.File
import java.io.FileDescriptor
import java.io.FileOutputStream
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.withContext
import kotlin.math.max
import kotlin.math.roundToInt

const val THICK_GLASS_THEME_ID = "encased_thick_glass"
private const val WP_LOG_TAG = "ThickGlassWP"

enum class ThickGlassPolarity(
    val id: String,
    val label: String
) {
    AUTO("auto", "Auto"),
    DARK("dark", "Dark"),
    LIGHT("light", "Light");

    companion object {
        fun fromId(id: String?): ThickGlassPolarity =
            entries.firstOrNull { it.id == id } ?: AUTO
    }
}

/**
 * Screen-aligned 3-mip optical wallpaper sampling state for [MOLDED_GLASS_AGSL].
 * The native Android/ColorOS System Wallpaper renders directly behind the transparent window
 * (`overlayBackdrop = null`); these bitmaps are sampled strictly INSIDE glass shelves, Dock,
 * page pill, and cards for continuous clear -> soft -> frosted optical refraction.
 */
@Immutable
data class ThickGlassBackdropState(
    val clearBitmap: Bitmap?,
    val softBitmap: Bitmap?,
    val frostedBitmap: Bitmap?,
    val screenWidthPx: Float,
    val screenHeightPx: Float,
    val isLight: Boolean,
    val ambientTint: Color = Color(0xFF38BDF8),
    val wallpaperId: Int = -1
)

val LocalThickGlassBackdrop = staticCompositionLocalOf<ThickGlassBackdropState?> { null }

/**
 * Draw-phase-only motion state driving AGSL catchlight tilt during page swipes
 * and unified screen-space specular glint sweep on device unlock.
 * Both values remain inactive at rest (`pageScrollTilt = 0f`, `unlockShimmerProgress = 1f`;
 * universal reveal contract: `1f` = IDLE, `0f` = ARMED, `0f->1f` = PLAYING).
 */
class ThickGlassMotionState {
    val pageScrollTilt = mutableFloatStateOf(0f)
    val unlockShimmerProgress = mutableFloatStateOf(1f)
}

val LocalThickGlassMotion = staticCompositionLocalOf<ThickGlassMotionState?> { null }

data class CachedOpticalPair(
    val wallpaperId: Int,
    val clearBitmap: Bitmap,
    val softBitmap: Bitmap,
    val frostedBitmap: Bitmap
)

/**
 * Syncs the active Android/ColorOS System Wallpaper into a 1:1 screen-aligned optical pair
 * (`clearBitmap` for curved-bevel refraction + `frostedBitmap` with silky ~55px blur):
 *  1. Direct OS read (`WallpaperManager.getWallpaperFile(FLAG_SYSTEM)` -> `getDrawable(FLAG_SYSTEM)`)
 *     whenever `MANAGE_EXTERNAL_STORAGE` + `READ_MEDIA_IMAGES` are granted.
 *  2. Local `wallpaperId`-matched cache populated when setting a wallpaper via the in-app
 *     `WallpaperManager.setBitmap(..., FLAG_SYSTEM)` setter (zero runtime permissions required).
 * Never serves a stale mismatched bitmap when the OS wallpaper changes.
 */
object SystemWallpaperOpticalStore {
    private const val SYNC_IMG_FILE = "thick_glass_synced_wp.jpg"
    private const val SYNC_ID_FILE = "thick_glass_synced_wp_id.txt"
    private const val MAX_SAMPLE_W = 1440
    private const val MAX_SAMPLE_H = 3120
    private const val MAX_SET_W = 1600
    private const val MAX_SET_H = 3400
    private const val SOFT_TARGET_W = 360
    private const val SOFT_MIN_H = 360
    private const val SOFT_MAX_H = 840
    private const val SOFT_RADIUS = 5
    private const val FROST_TARGET_W = 256
    private const val FROST_MIN_H = 256
    private const val FROST_MAX_H = 640
    private const val FROST_RADIUS = 11

    private val _syncRevision = MutableStateFlow(0)
    val syncRevision: StateFlow<Int> = _syncRevision.asStateFlow()

    fun bumpSyncRevision() {
        _syncRevision.update { it + 1 }
    }

    fun clearCache() {
        cachedPair = null
    }

    @Volatile
    private var cachedPair: CachedOpticalPair? = null

    fun hasDirectReadPermission(context: Context): Boolean {
        val hasAllFiles = Environment.isExternalStorageManager()
        val hasMediaImages = ContextCompat.checkSelfPermission(
            context,
            Manifest.permission.READ_MEDIA_IMAGES
        ) == PackageManager.PERMISSION_GRANTED
        return hasAllFiles && hasMediaImages
    }

    fun currentSystemWallpaperId(context: Context): Int =
        runCatching {
            context.getSystemService(WallpaperManager::class.java)
                ?.getWallpaperId(WallpaperManager.FLAG_SYSTEM) ?: -1
        }.getOrDefault(-1)

    private fun syncedImageFile(context: Context): File =
        File(context.applicationContext.filesDir, SYNC_IMG_FILE)

    private fun syncedIdFile(context: Context): File =
        File(context.applicationContext.filesDir, SYNC_ID_FILE)

    /**
     * Decodes a user-selected image, applies EXIF orientation, sets it as the real ColorOS
     * System Wallpaper (`FLAG_SYSTEM`), and saves a `wpId`-tagged optical copy so Thick Glass
     * refracts & blurs it immediately without needing All Files Access.
     */
    fun applySystemWallpaperFromUri(
        context: Context,
        uri: Uri,
        screenW: Int,
        screenH: Int
    ): Boolean {
        val appContext = context.applicationContext
        val resolver = appContext.contentResolver
        val wm = appContext.getSystemService(WallpaperManager::class.java) ?: return false
        return runCatching {
            val boundsOpts = BitmapFactory.Options().apply { inJustDecodeBounds = true }
            resolver.openInputStream(uri)?.use { stream ->
                BitmapFactory.decodeStream(stream, null, boundsOpts)
            } ?: return false
            val rawW = boundsOpts.outWidth
            val rawH = boundsOpts.outHeight
            if (rawW <= 0 || rawH <= 0) return false

            var inSample = 1
            while (rawW / (inSample * 2) >= MAX_SET_W && rawH / (inSample * 2) >= MAX_SET_H) {
                inSample *= 2
            }
            val decodeOpts = BitmapFactory.Options().apply {
                inSampleSize = inSample
                inPreferredConfig = Bitmap.Config.ARGB_8888
            }
            val decoded = resolver.openInputStream(uri)?.use { stream ->
                BitmapFactory.decodeStream(stream, null, decodeOpts)
            } ?: return false

            val orientation = runCatching {
                resolver.openInputStream(uri)?.use { stream ->
                    ExifInterface(stream).getAttributeInt(
                        ExifInterface.TAG_ORIENTATION,
                        ExifInterface.ORIENTATION_NORMAL
                    )
                } ?: ExifInterface.ORIENTATION_NORMAL
            }.getOrDefault(ExifInterface.ORIENTATION_NORMAL)

            val oriented = applyExifOrientation(decoded, orientation)
            if (oriented !== decoded) decoded.recycle()

            val targetW = screenW.coerceIn(720, MAX_SET_W)
            val targetH = screenH.coerceIn(1280, MAX_SET_H)
            val scaleCover = max(
                targetW.toFloat() / oriented.width.toFloat(),
                targetH.toFloat() / oriented.height.toFloat()
            )
            val maxBoundScale = minOf(
                MAX_SET_W.toFloat() / oriented.width.toFloat(),
                MAX_SET_H.toFloat() / oriented.height.toFloat(),
                1f
            )
            val finalBmp = if (oriented.width > MAX_SET_W || oriented.height > MAX_SET_H || scaleCover < 1f) {
                val chosenScale = if (scaleCover < 1f) max(scaleCover, maxBoundScale) else maxBoundScale
                val tw = (oriented.width * chosenScale).roundToInt().coerceAtLeast(1)
                val th = (oriented.height * chosenScale).roundToInt().coerceAtLeast(1)
                Bitmap.createScaledBitmap(oriented, tw, th, true).also {
                    if (it !== oriented) oriented.recycle()
                }
            } else {
                oriented
            }

            val newWpId = wm.setBitmap(finalBmp, null, true, WallpaperManager.FLAG_SYSTEM)
            val effectiveWpId = if (newWpId > 0) newWpId else currentSystemWallpaperId(appContext)
            Log.d(WP_LOG_TAG, "setBitmap FLAG_SYSTEM success newWpId=$newWpId effective=$effectiveWpId (${finalBmp.width}x${finalBmp.height})")

            // Save optical copy matched strictly to this OS wallpaperId
            val target = syncedImageFile(appContext)
            val tmp = File(target.parentFile, "$SYNC_IMG_FILE.tmp")
            FileOutputStream(tmp).use { out ->
                finalBmp.compress(Bitmap.CompressFormat.JPEG, 92, out)
                out.flush()
            }
            if (target.exists()) target.delete()
            if (!tmp.renameTo(target)) {
                tmp.copyTo(target, overwrite = true)
                tmp.delete()
            }
            syncedIdFile(appContext).writeText(effectiveWpId.toString())

            val clearSoftware = ensureSoftwareArgb8888(finalBmp)
            val soft = createFrostedBackdropBitmap(clearSoftware, SOFT_TARGET_W, SOFT_MIN_H, SOFT_MAX_H, SOFT_RADIUS)
            val frosted = createFrostedBackdropBitmap(clearSoftware, FROST_TARGET_W, FROST_MIN_H, FROST_MAX_H, FROST_RADIUS)
            cachedPair = CachedOpticalPair(
                wallpaperId = effectiveWpId,
                clearBitmap = clearSoftware,
                softBitmap = soft,
                frostedBitmap = frosted
            )
            _syncRevision.update { it + 1 }
            true
        }.onFailure { err ->
            Log.w(WP_LOG_TAG, "applySystemWallpaperFromUri failed: ${err.javaClass.simpleName}: ${err.message}")
        }.getOrDefault(false)
    }

    fun loadOpticalPair(context: Context): CachedOpticalPair? {
        val appContext = context.applicationContext
        val wm = appContext.getSystemService(WallpaperManager::class.java) ?: return null
        val wpId = currentSystemWallpaperId(appContext)
        cachedPair?.let { existing ->
            if (wpId >= 0 && existing.wallpaperId == wpId) {
                return existing
            }
        }

        // Source 1: Direct OS System Wallpaper read
        val directBmp: Bitmap? = runCatching {
            wm.getWallpaperFile(WallpaperManager.FLAG_SYSTEM)?.use { pfd ->
                decodeDownsampledFd(pfd.fileDescriptor, MAX_SAMPLE_W, MAX_SAMPLE_H)
            }
        }.onSuccess { bmp ->
            if (bmp != null) {
                Log.d(WP_LOG_TAG, "getWallpaperFile(FLAG_SYSTEM) OK wpId=$wpId (${bmp.width}x${bmp.height})")
            } else {
                Log.d(WP_LOG_TAG, "getWallpaperFile(FLAG_SYSTEM) returned null wpId=$wpId")
            }
        }.onFailure { err ->
            Log.d(WP_LOG_TAG, "getWallpaperFile(FLAG_SYSTEM) denied wpId=$wpId: ${err.javaClass.simpleName}: ${err.message}")
        }.getOrNull() ?: runCatching {
            val drawable = wm.getDrawable(WallpaperManager.FLAG_SYSTEM)
            val bmp = (drawable as? BitmapDrawable)?.bitmap
            if (bmp != null) {
                val downscaled = downscaleToFit(bmp, MAX_SAMPLE_W, MAX_SAMPLE_H)
                ensureSoftwareArgb8888(downscaled)
            } else {
                null
            }
        }.onSuccess { bmp ->
            if (bmp != null) {
                Log.d(WP_LOG_TAG, "getDrawable(FLAG_SYSTEM) OK wpId=$wpId (${bmp.width}x${bmp.height})")
            } else {
                Log.d(WP_LOG_TAG, "getDrawable(FLAG_SYSTEM) returned null/non-bitmap wpId=$wpId")
            }
        }.onFailure { err ->
            Log.d(WP_LOG_TAG, "getDrawable(FLAG_SYSTEM) denied wpId=$wpId: ${err.javaClass.simpleName}: ${err.message}")
        }.getOrNull()

        // Source 2: Local wallpaperId-matched synced cache (from in-app Set Image)
        val chosenBmp: Bitmap? = directBmp ?: runCatching {
            val idFile = syncedIdFile(appContext)
            val imgFile = syncedImageFile(appContext)
            if (!idFile.exists() || !imgFile.exists()) return@runCatching null
            val savedId = idFile.readText().trim().toIntOrNull() ?: return@runCatching null
            if (savedId != wpId || wpId < 0) {
                Log.d(WP_LOG_TAG, "local cache wpId mismatch saved=$savedId current=$wpId — skipping stale bitmap")
                return@runCatching null
            }
            val opts = BitmapFactory.Options().apply { inPreferredConfig = Bitmap.Config.ARGB_8888 }
            BitmapFactory.decodeFile(imgFile.absolutePath, opts)?.also {
                Log.d(WP_LOG_TAG, "loaded local synced cache wpId=$wpId (${it.width}x${it.height})")
            }
        }.getOrNull()

        if (chosenBmp == null) {
            cachedPair = null
            Log.d(WP_LOG_TAG, "no optical bitmap available for wpId=$wpId — using translucent fallback")
            return null
        }

        val clearSoftware = ensureSoftwareArgb8888(chosenBmp)
        val soft = createFrostedBackdropBitmap(clearSoftware, SOFT_TARGET_W, SOFT_MIN_H, SOFT_MAX_H, SOFT_RADIUS)
        val frosted = createFrostedBackdropBitmap(clearSoftware, FROST_TARGET_W, FROST_MIN_H, FROST_MAX_H, FROST_RADIUS)
        return CachedOpticalPair(
            wallpaperId = wpId,
            clearBitmap = clearSoftware,
            softBitmap = soft,
            frostedBitmap = frosted
        ).also {
            cachedPair = it
        }
    }

    private fun decodeDownsampledFd(fd: FileDescriptor, maxW: Int, maxH: Int): Bitmap? {
        val boundsOpts = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        BitmapFactory.decodeFileDescriptor(fd, null, boundsOpts)
        val rawW = boundsOpts.outWidth
        val rawH = boundsOpts.outHeight
        if (rawW <= 0 || rawH <= 0) return null
        var inSample = 1
        while (rawW / (inSample * 2) >= maxW && rawH / (inSample * 2) >= maxH) {
            inSample *= 2
        }
        val opts = BitmapFactory.Options().apply {
            inSampleSize = inSample
            inPreferredConfig = Bitmap.Config.ARGB_8888
        }
        return BitmapFactory.decodeFileDescriptor(fd, null, opts)
    }

    private fun downscaleToFit(src: Bitmap, maxW: Int, maxH: Int): Bitmap {
        if (src.width <= maxW && src.height <= maxH) return src
        val ratio = minOf(maxW.toFloat() / src.width.toFloat(), maxH.toFloat() / src.height.toFloat())
        val tw = (src.width * ratio).roundToInt().coerceAtLeast(1)
        val th = (src.height * ratio).roundToInt().coerceAtLeast(1)
        return Bitmap.createScaledBitmap(src, tw, th, true)
    }

    private fun ensureSoftwareArgb8888(src: Bitmap): Bitmap {
        if (src.config == Bitmap.Config.ARGB_8888) return src
        return src.copy(Bitmap.Config.ARGB_8888, false)
    }

    private fun applyExifOrientation(src: Bitmap, orientation: Int): Bitmap {
        val m = Matrix()
        when (orientation) {
            ExifInterface.ORIENTATION_ROTATE_90 -> m.postRotate(90f)
            ExifInterface.ORIENTATION_ROTATE_180 -> m.postRotate(180f)
            ExifInterface.ORIENTATION_ROTATE_270 -> m.postRotate(270f)
            ExifInterface.ORIENTATION_FLIP_HORIZONTAL -> m.preScale(-1f, 1f)
            ExifInterface.ORIENTATION_FLIP_VERTICAL -> m.preScale(1f, -1f)
            ExifInterface.ORIENTATION_TRANSPOSE -> {
                m.postRotate(90f); m.preScale(-1f, 1f)
            }
            ExifInterface.ORIENTATION_TRANSVERSE -> {
                m.postRotate(270f); m.preScale(-1f, 1f)
            }
            else -> return src
        }
        return runCatching {
            Bitmap.createBitmap(src, 0, 0, src.width, src.height, m, true)
        }.getOrDefault(src)
    }

    /**
     * Aspect-preserving 3-pass separable box blur used to build both the soft (~18px)
     * and deep frosted (~55px) optical mips for continuous frost-slider blending.
     */
    private fun createFrostedBackdropBitmap(
        src: Bitmap,
        targetW: Int,
        minH: Int,
        maxH: Int,
        radius: Int
    ): Bitmap {
        val targetH = (targetW.toFloat() * src.height.toFloat() / src.width.toFloat().coerceAtLeast(1f))
            .roundToInt()
            .coerceIn(minH, maxH)
        val scaled = Bitmap.createScaledBitmap(src, targetW, targetH, true)
        val working = if (scaled.config == Bitmap.Config.ARGB_8888) {
            scaled
        } else {
            scaled.copy(Bitmap.Config.ARGB_8888, true).also {
                if (scaled !== src) scaled.recycle()
            }
        }
        val pixels = IntArray(targetW * targetH)
        val temp = IntArray(targetW * targetH)
        working.getPixels(pixels, 0, targetW, 0, 0, targetW, targetH)
        repeat(3) {
            boxBlurHorizontal(pixels, temp, targetW, targetH, radius)
            boxBlurVertical(temp, pixels, targetW, targetH, radius)
        }
        val out = Bitmap.createBitmap(targetW, targetH, Bitmap.Config.ARGB_8888)
        out.setPixels(pixels, 0, targetW, 0, 0, targetW, targetH)
        if (working !== src && working !== out) {
            working.recycle()
        }
        return out
    }

    private fun boxBlurHorizontal(src: IntArray, dst: IntArray, w: Int, h: Int, r: Int) {
        val div = r * 2 + 1
        for (y in 0 until h) {
            val row = y * w
            var rSum = 0
            var gSum = 0
            var bSum = 0
            for (i in -r..r) {
                val px = src[row + i.coerceIn(0, w - 1)]
                rSum += (px shr 16) and 0xFF
                gSum += (px shr 8) and 0xFF
                bSum += px and 0xFF
            }
            for (x in 0 until w) {
                dst[row + x] = (0xFF shl 24) or
                    ((rSum / div) shl 16) or
                    ((gSum / div) shl 8) or
                    (bSum / div)
                val addPx = src[row + (x + r + 1).coerceAtMost(w - 1)]
                val subPx = src[row + (x - r).coerceAtLeast(0)]
                rSum += ((addPx shr 16) and 0xFF) - ((subPx shr 16) and 0xFF)
                gSum += ((addPx shr 8) and 0xFF) - ((subPx shr 8) and 0xFF)
                bSum += (addPx and 0xFF) - (subPx and 0xFF)
            }
        }
    }

    private fun boxBlurVertical(src: IntArray, dst: IntArray, w: Int, h: Int, r: Int) {
        val div = r * 2 + 1
        for (x in 0 until w) {
            var rSum = 0
            var gSum = 0
            var bSum = 0
            for (i in -r..r) {
                val px = src[i.coerceIn(0, h - 1) * w + x]
                rSum += (px shr 16) and 0xFF
                gSum += (px shr 8) and 0xFF
                bSum += px and 0xFF
            }
            for (y in 0 until h) {
                dst[y * w + x] = (0xFF shl 24) or
                    ((rSum / div) shl 16) or
                    ((gSum / div) shl 8) or
                    (bSum / div)
                val addPx = src[(y + r + 1).coerceAtMost(h - 1) * w + x]
                val subPx = src[(y - r).coerceAtLeast(0) * w + x]
                rSum += ((addPx shr 16) and 0xFF) - ((subPx shr 16) and 0xFF)
                gSum += ((addPx shr 8) and 0xFF) - ((subPx shr 8) and 0xFF)
                bSum += (addPx and 0xFF) - (subPx and 0xFF)
            }
        }
    }
}

@Composable
fun rememberSystemWallpaperBackdropState(
    screenWidthPx: Float,
    screenHeightPx: Float,
    isLight: Boolean,
    ambientTint: Color,
    refreshTrigger: Int
): ThickGlassBackdropState {
    val context = LocalContext.current
    val syncRev by SystemWallpaperOpticalStore.syncRevision.collectAsState()
    var pair by remember { mutableStateOf<CachedOpticalPair?>(null) }

    LaunchedEffect(refreshTrigger, syncRev) {
        pair = withContext(Dispatchers.IO) {
            SystemWallpaperOpticalStore.loadOpticalPair(context)
        }
    }

    return ThickGlassBackdropState(
        clearBitmap = pair?.clearBitmap,
        softBitmap = pair?.softBitmap,
        frostedBitmap = pair?.frostedBitmap,
        screenWidthPx = screenWidthPx,
        screenHeightPx = screenHeightPx,
        isLight = isLight,
        ambientTint = ambientTint,
        wallpaperId = pair?.wallpaperId ?: -1
    )
}

fun buildThickGlassThemeSpec(
    glassFrost: Float = 0f,
    glassPolarity: String? = null,
    systemWallpaperIsLight: Boolean = false
): LauncherThemeSpec {
    val polarity = ThickGlassPolarity.fromId(glassPolarity)
    val effectiveIsLight = when (polarity) {
        ThickGlassPolarity.AUTO -> systemWallpaperIsLight
        ThickGlassPolarity.DARK -> false
        ThickGlassPolarity.LIGHT -> true
    }
    val frost = glassFrost.coerceIn(0f, 1f)

    val palette = if (effectiveIsLight) {
        ThemePalette(
            accent = Color(0xFF0284C7),
            accentDeep = Color(0xFF0369A1),
            accentSoft = Color(0x280284C7),
            accentBorder = Color(0x660284C7),
            onAccent = Color(0xFFFFFFFF),
            textPrimary = Color(0xFFF4F4F5),
            textSecondary = Color(0xFFA1A1AA),
            wallpaperLabel = Color(0xFF18181B),
            wallpaperLabelShadow = Color(0xCCFFFFFF),
            statusSuccess = Color(0xFF059669),
            statusSuccessSoft = Color(0x24059669),
            statusSuccessText = Color(0xFF047857),
            specularSide = Color(0x52FFFFFF),
            windowBg = Color(0xFFF6F3EB),
            surfaceBg = Color(0xFFFFFFFF)
        )
    } else {
        ThemePalette(
            accent = Color(0xFF38BDF8),
            accentDeep = Color(0xFF0284C7),
            accentSoft = Color(0x2838BDF8),
            accentBorder = Color(0x6638BDF8),
            onAccent = Color(0xFF06131E),
            textPrimary = Color(0xFFF4F4F5),
            textSecondary = Color(0xFFA1A1AA),
            wallpaperLabel = Color(0xFFF6F4EF),
            wallpaperLabelShadow = Color(0xB8000000),
            specularSide = Color(0x22FFFFFF),
            windowBg = Color(0xFF0A0A0D),
            surfaceBg = Color(0xFF141418)
        )
    }

    val surfaces = if (effectiveIsLight) {
        val fillTop = lerp(Color(0x57FFFFFF), Color(0x94FFFFFF), frost)
        val fillBottom = lerp(Color(0x1AFFFFFF), Color(0x6BFFFFFF), frost)
        val rimStops = listOf(
            0.00f to Color(0xE6FFFFFF),
            0.34f to Color(0x30282C36),
            0.70f to Color(0x24282C36),
            1.00f to Color(0xB8FFFFFF)
        )
        val sheenStops = listOf(
            0.00f to Color(0x47FFFFFF),
            0.34f to Color(0x00FFFFFF),
            1.00f to Color(0x1EFFFFFF)
        )
        ThemeSurfaces(
            spatialCornerRadius = 28.dp,
            shelfCornerRadius = 26.dp,
            spatialFillTop = fillTop,
            spatialFillBottom = fillBottom,
            spatialRimStops = rimStops,
            spatialSheenStops = sheenStops,
            spatialBorderWidth = 1.0.dp,
            shelfHeaderText = Color(0x9E18181B),
            shelfHoverBorder = Color(0x7018181B),

            glassCornerRadius = 24.dp,
            glassTopColor = fillTop,
            glassBottomColor = fillBottom,
            glassRimTop = Color(0xE6FFFFFF),
            glassRimMid = Color(0x2E282C36),
            glassRimBottom = Color(0xB8FFFFFF),
            glassBorderWidth = 0.95.dp,

            dockCornerRadius = 30.dp,
            dockTopColor = lerp(Color(0x61FFFFFF), Color(0x99FFFFFF), frost),
            dockBottomColor = lerp(Color(0x24FFFFFF), Color(0x70FFFFFF), frost),
            dockRimTop = Color(0xE6FFFFFF),
            dockRimMid = Color(0x30282C36),
            dockRimBottom = Color(0xB8FFFFFF),
            dockBorderWidth = 1.0.dp,
            dockDrawerBtnBg = Color(0x1E18181B),

            indicatorBg = lerp(Color(0x70FFFFFF), Color(0xADFFFFFF), frost),
            indicatorBorder = Color(0x2E282C36),
            indicatorInactiveDot = Color(0x5218181B),
            indicatorSidebarTint = Color(0x8818181B),

            folderCardCornerRadius = 30.dp,
            folderOcclusionColor = Color(0x5209090D),
            folderTintTop = Color(0x24FFFFFF),
            folderTintBottom = Color(0x10FFFFFF),
            folderSheenStops = sheenStops,
            folderRimStops = listOf(
                0.00f to Color(0xE0FFFFFF),
                0.36f to Color(0x36FFFFFF),
                0.68f to Color(0x22FFFFFF),
                1.00f to Color(0x8AFFFFFF)
            ),
            folderClosedTopColor = lerp(Color(0x66FFFFFF), Color(0x9EFFFFFF), frost),
            folderClosedBottomColor = lerp(Color(0x2EFFFFFF), Color(0x75FFFFFF), frost),
            folderClosedRimTop = Color(0xF0FFFFFF),
            folderClosedRimMid = Color(0x30282C36),
            folderClosedRimBottom = Color(0xB8FFFFFF),
            folderClosedSheenStops = listOf(
                0.00f to Color(0x42FFFFFF),
                0.45f to Color(0x00FFFFFF),
                1.00f to Color(0x1CFFFFFF)
            ),

            menuCornerRadius = 24.dp,
            menuRowCornerRadius = 14.dp,
            menuTintTop = Color(0xA616161B),
            menuTintBottom = Color(0xB8101014),
            menuSheenStops = listOf(
                0.00f to Color(0x24FFFFFF),
                0.30f to Color(0x08FFFFFF),
                0.56f to Color(0x00FFFFFF),
                1.00f to Color(0x0EFFFFFF)
            ),
            menuRimStops = listOf(
                0.00f to Color(0xB0FFFFFF),
                0.36f to Color(0x26FFFFFF),
                0.68f to Color(0x1AFFFFFF),
                1.00f to Color(0x72FFFFFF)
            ),
            menuOcclusionColor = Color(0x7A09090D),
            menuScrimAlpha = 0.42f,

            drawerBgTop = Color(0x9EF6F3EB),
            drawerBgMid = Color(0x8AF3EEE2),
            drawerBgBottom = Color(0xA8F5F1E8),
            drawerTabTint = Color(0x42FFFFFF),
            drawerTabLensTop = Color(0xD6FFFFFF),
            drawerTabLensBottom = Color(0xA3FFFFFF),
            drawerSearchTint = Color(0x52FFFFFF),
            drawerSearchFocusedTint = Color(0x78FFFFFF),
            drawerStatusMask = Color(0xB8F6F3EB),
            drawerBottomCap = Color(0xDCF6F3EB),
            drawerTextPrimary = Color(0xFF18181B),
            drawerTextSecondary = Color(0xFF52525B),
            drawerSectionHeader = Color(0x6618181B),

            sidebarBgTop = Color(0x780B0B10),
            sidebarBgMid = Color(0x620E0E14),
            sidebarBgBottom = Color(0x8008080C),
            sidebarSheenStops = listOf(
                0.00f to Color(0x1CFFFFFF),
                0.38f to Color(0x00FFFFFF),
                1.00f to Color(0x0AFFFFFF)
            ),
            sidebarRimStops = listOf(
                0.00f to Color(0x5CFFFFFF),
                0.42f to Color(0x22FFFFFF),
                0.75f to Color(0x18FFFFFF),
                1.00f to Color(0x34FFFFFF)
            ),
            sidebarBlurRadius = 24.dp,
            settingsBgTop = Color(0xC2F6F3EB),
            settingsBgMid = Color(0xB0F3EEE2),
            settingsBgBottom = Color(0xC8F5F1E8),
            settingsCardTop = Color(0xA8FFFFFF),
            settingsCardBottom = Color(0x7AFFFFFF),
            settingsHeaderTop = Color(0xE8F6F3EB),
            settingsTextPrimary = Color(0xFF18181B),
            settingsTextSecondary = Color(0xFF52525B),
            settingsControlTrackBg = Color(0x1A18181B),
            settingsControlTrackBorder = Color(0x2818181B),
            settingsRowBg = Color(0x1018181B),
            settingsRowSelectedBg = Color(0x180284C7),
            settingsInactiveInk = Color(0xC427272A),
            settingsOutlineSubtle = Color(0x2E18181B),
            useThickMoldedGlass = true,
            glassFrostLevel = frost,
            isLightGlass = true
        )
    } else {
        val fillTop = lerp(Color(0x16FFFFFF), Color(0x32FFFFFF), frost)
        val fillBottom = lerp(Color(0x06FFFFFF), Color(0x1EFFFFFF), frost)
        val rimStops = listOf(
            0.00f to Color(0x5CFFFFFF),
            0.38f to Color(0x22FFFFFF),
            0.72f to Color(0x18FFFFFF),
            1.00f to Color(0x34FFFFFF)
        )
        val sheenStops = listOf(
            0.00f to Color(0x1AFFFFFF),
            0.32f to Color(0x00FFFFFF),
            1.00f to Color(0x0AFFFFFF)
        )
        ThemeSurfaces(
            spatialCornerRadius = 28.dp,
            shelfCornerRadius = 26.dp,
            spatialFillTop = fillTop,
            spatialFillBottom = fillBottom,
            spatialRimStops = rimStops,
            spatialSheenStops = sheenStops,
            spatialBorderWidth = 1.0.dp,
            shelfHeaderText = Color(0xA8F6F4EF),
            shelfHoverBorder = Color(0x88FFFFFF),

            glassCornerRadius = 24.dp,
            glassTopColor = lerp(Color(0x1AFFFFFF), Color(0x34FFFFFF), frost),
            glassBottomColor = lerp(Color(0x08FFFFFF), Color(0x1EFFFFFF), frost),
            glassRimTop = Color(0x5CFFFFFF),
            glassRimMid = Color(0x22FFFFFF),
            glassRimBottom = Color(0x34FFFFFF),
            glassBorderWidth = 0.95.dp,

            dockCornerRadius = 30.dp,
            dockTopColor = lerp(Color(0x1CFFFFFF), Color(0x36FFFFFF), frost),
            dockBottomColor = lerp(Color(0x08FFFFFF), Color(0x20FFFFFF), frost),
            dockRimTop = Color(0x5CFFFFFF),
            dockRimMid = Color(0x22FFFFFF),
            dockRimBottom = Color(0x34FFFFFF),
            dockBorderWidth = 1.0.dp,
            dockDrawerBtnBg = Color(0x24FFFFFF),

            indicatorBg = lerp(Color(0x1EFFFFFF), Color(0x3AFFFFFF), frost),
            indicatorBorder = Color(0x46FFFFFF),
            indicatorInactiveDot = Color(0x66FFFFFF),
            indicatorSidebarTint = Color(0x88FFFFFF),

            folderCardCornerRadius = 30.dp,
            folderOcclusionColor = Color(0x5209090D),
            folderTintTop = Color(0x22FFFFFF),
            folderTintBottom = Color(0x0DFFFFFF),
            folderSheenStops = sheenStops,
            folderRimStops = listOf(
                0.00f to Color(0x94FFFFFF),
                0.36f to Color(0x24FFFFFF),
                0.68f to Color(0x18FFFFFF),
                1.00f to Color(0x5CFFFFFF)
            ),
            folderClosedTopColor = lerp(Color(0x20FFFFFF), Color(0x38FFFFFF), frost),
            folderClosedBottomColor = lerp(Color(0x0AFFFFFF), Color(0x22FFFFFF), frost),
            folderClosedRimTop = Color(0x70FFFFFF),
            folderClosedRimMid = Color(0x26FFFFFF),
            folderClosedRimBottom = Color(0x42FFFFFF),
            folderClosedSheenStops = listOf(
                0.00f to Color(0x22FFFFFF),
                0.48f to Color(0x00FFFFFF),
                1.00f to Color(0x0CFFFFFF)
            ),

            menuCornerRadius = 24.dp,
            menuRowCornerRadius = 14.dp,
            menuTintTop = Color(0x9C16161B),
            menuTintBottom = Color(0xB0101014),
            menuSheenStops = listOf(
                0.00f to Color(0x24FFFFFF),
                0.30f to Color(0x08FFFFFF),
                0.56f to Color(0x00FFFFFF),
                1.00f to Color(0x0EFFFFFF)
            ),
            menuRimStops = listOf(
                0.00f to Color(0xB0FFFFFF),
                0.36f to Color(0x26FFFFFF),
                0.68f to Color(0x1AFFFFFF),
                1.00f to Color(0x72FFFFFF)
            ),
            menuOcclusionColor = Color(0x7A09090D),
            menuScrimAlpha = 0.44f,

            drawerBgTop = Color(0x6808090C),
            drawerBgMid = Color(0x540B0D14),
            drawerBgBottom = Color(0x7406070A),
            drawerTabTint = Color(0x28FFFFFF),
            drawerTabLensTop = Color(0x3EFFFFFF),
            drawerTabLensBottom = Color(0x20FFFFFF),
            drawerSearchTint = Color(0x24FFFFFF),
            drawerSearchFocusedTint = Color(0x38FFFFFF),
            drawerStatusMask = Color(0x7A08090C),
            drawerBottomCap = Color(0xB808090C),
            drawerTextPrimary = Color(0xFFF6F4EF),
            drawerTextSecondary = Color(0xB8E4E4E7),
            drawerSectionHeader = Color(0x66F6F4EF),

            sidebarBgTop = Color(0x780B0B10),
            sidebarBgMid = Color(0x620E0E14),
            sidebarBgBottom = Color(0x8008080C),
            sidebarSheenStops = listOf(
                0.00f to Color(0x1AFFFFFF),
                0.38f to Color(0x00FFFFFF),
                1.00f to Color(0x0AFFFFFF)
            ),
            sidebarRimStops = listOf(
                0.00f to Color(0x5CFFFFFF),
                0.42f to Color(0x22FFFFFF),
                0.75f to Color(0x18FFFFFF),
                1.00f to Color(0x34FFFFFF)
            ),
            sidebarBlurRadius = 24.dp,
            settingsBgTop = Color(0xBA08090C),
            settingsBgMid = Color(0xA80A0C12),
            settingsBgBottom = Color(0xC606070A),
            settingsCardTop = Color(0x42181B24),
            settingsCardBottom = Color(0x2810121A),
            settingsHeaderTop = Color(0xDE08090C),
            settingsTextPrimary = Color(0xFFF6F4EF),
            settingsTextSecondary = Color(0xFFA1A1AA),
            settingsControlTrackBg = Color(0x22FFFFFF),
            settingsControlTrackBorder = Color(0x2CFFFFFF),
            settingsRowBg = Color(0x14FFFFFF),
            settingsRowSelectedBg = Color(0x2438BDF8),
            settingsInactiveInk = Color(0xCCFFFFFF),
            settingsOutlineSubtle = Color(0x38FFFFFF),
            useThickMoldedGlass = true,
            glassFrostLevel = frost,
            isLightGlass = false
        )
    }

    return LauncherThemeSpec(
        id = THICK_GLASS_THEME_ID,
        name = "Encased Thick Glass",
        previewSwatches = listOf(
            Color(0xFF38BDF8),
            Color(0xFF0E131A),
            Color(0xFFE2E8F0),
            Color(0xFF94A3B8)
        ),
        palette = palette,
        surfaces = surfaces,
        optics = ThemeGlassOptics(
            enableAgslBevel = true,
            folderBlurRadius = (18f + 6f * frost).dp,
            folderBevelWidth = 26.dp,
            folderBevelRefractionStrength = 22.dp,
            folderSaturationBoost = 1.32f,
            folderRimLightStrength = 1.12f,
            menuBlurRadius = 18.dp,
            bevelWidth = 22.dp,
            bevelRefractionStrength = 20.dp,
            saturationBoost = 1.28f,
            rimLightStrength = 1.10f
        ),
        icons = ThemeIconSpec(
            defaultCornerRadius = 0.dp,
            overridesUserIconPack = true
        ),
        wallpaper = ThemeWallpaperSpec(
            overlayBackdrop = null
        ),
        motion = ThemeMotionSpec(
            pageTransitionStyle = PageTransitionStyle.CRYSTAL_PRISM,
            unlockRevealStyle = UnlockRevealStyle.CRYSTAL_BLOOM
        )
    )
}

val EncasedThickGlassTheme: LauncherThemeSpec = buildThickGlassThemeSpec()
