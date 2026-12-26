package com.obsidian.launcher.ui.components

import android.graphics.Bitmap
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.BlendMode
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.FilterQuality
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.Paint
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.Shadow
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.asAndroidBitmap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.clipPath
import androidx.compose.ui.graphics.drawscope.drawIntoCanvas
import androidx.compose.ui.graphics.drawscope.withTransform
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.graphics.vector.PathParser
import androidx.compose.ui.layout.layout
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Constraints
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.dp
import com.obsidian.launcher.ui.theme.LocalLauncherTheme
import com.obsidian.launcher.ui.theme.thickglass.ThickGlassIconCatalog
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.max
import kotlin.math.roundToInt
import kotlin.math.sin

enum class BadgeStyle(val id: String, val label: String) {
    COUNT("count", "Count"),
    DOT("dot", "Dewdrop"),
    OFF("off", "Off");

    companion object {
        fun fromId(id: String?): BadgeStyle =
            entries.firstOrNull { it.id == id } ?: COUNT
    }
}

@Immutable
data class BadgeTint(
    val tint: Color,
    val light: Color,
    val deep: Color,
    val bodyAlpha: Float = 1f,
    val bulbAlpha: Float = bodyAlpha,
    val isTranslucentGlass: Boolean = false
)

private val DefaultBadgeTint = BadgeTint(
    tint = Color(0xFFEF4444),
    light = Color(0xFFFCA5A5),
    deep = Color(0xFFB91C1C)
)

fun badgeTintForPackage(pkg: String): BadgeTint {
    val entry = ThickGlassIconCatalog.byPackage[pkg] ?: return DefaultBadgeTint
    if (entry.isCrystal && entry.tintArgb == 0xFFE2E8F0L) {
        return BadgeTint(
            tint = Color(0xFFE6EEF8),
            light = Color.White,
            deep = Color(0xFF94A3B8),
            bodyAlpha = 0.18f,
            bulbAlpha = 0.16f,
            isTranslucentGlass = true
        )
    }
    return BadgeTint(
        tint = Color(entry.tintArgb),
        light = Color(entry.lightArgb),
        deep = Color(entry.deepArgb)
    )
}

/**
 * Samples 25 interior pixels (including alpha) strictly inside the icon's top-right glass body
 * right behind the pulled throat doorway (`viewBox="5 5 110 110"`, corner center `(86, 34)`).
 * Clear crystal corners stay transparent crystal glass; pale/white frosted corners taper from
 * frosted neck into translucent glass bulb; colored corners match their sampled interior tint.
 */
private fun sampleCornerBadgeTint(bitmap: ImageBitmap?, fallbackPkg: String): BadgeTint {
    if (bitmap == null) return badgeTintForPackage(fallbackPkg)
    val bmp = runCatching { bitmap.asAndroidBitmap() }.getOrNull()
        ?: return badgeTintForPackage(fallbackPkg)
    if (bmp.config == Bitmap.Config.HARDWARE || bmp.width < 16 || bmp.height < 16) {
        return badgeTintForPackage(fallbackPkg)
    }

    val radii = floatArrayOf(14.0f, 15.2f, 16.4f, 17.6f, 18.6f)
    val anglesDeg = floatArrayOf(-60f, -52.5f, -45f, -37.5f, -30f)
    val samples = ArrayList<Pair<Float, Int>>(25)
    val maxX = bmp.width - 1
    val maxY = bmp.height - 1
    var sumAlpha = 0f
    var totalSamples = 0

    for (r in radii) {
        for (deg in anglesDeg) {
            val rad = deg * (PI / 180.0)
            val svgX = 86f + (r * cos(rad)).toFloat()
            val svgY = 34f + (r * sin(rad)).toFloat()
            val px = (((svgX - 5f) / 110f) * maxX).roundToInt().coerceIn(0, maxX)
            val py = (((svgY - 5f) / 110f) * maxY).roundToInt().coerceIn(0, maxY)
            val argb = bmp.getPixel(px, py)
            val a = (argb ushr 24) and 0xFF
            sumAlpha += a / 255f
            totalSamples++
            if (a >= 90) {
                val rf = ((argb ushr 16) and 0xFF) / 255f
                val gf = ((argb ushr 8) and 0xFF) / 255f
                val bf = (argb and 0xFF) / 255f
                val luma = 0.299f * rf + 0.587f * gf + 0.114f * bf
                samples.add(luma to argb)
            }
        }
    }

    val avgAlpha = if (totalSamples > 0) (sumAlpha / totalSamples).coerceIn(0f, 1f) else 1f
    if (avgAlpha < 0.45f) {
        return BadgeTint(
            tint = Color(0xFFE6EEF8),
            light = Color.White,
            deep = Color(0xFF94A3B8),
            bodyAlpha = avgAlpha.coerceIn(0.14f, 0.22f),
            bulbAlpha = avgAlpha.coerceIn(0.14f, 0.20f),
            isTranslucentGlass = true
        )
    }

    if (samples.size < 5) return badgeTintForPackage(fallbackPkg)
    samples.sortBy { it.first }
    val drop = (samples.size * 0.2f).roundToInt()
    val start = drop.coerceIn(0, samples.lastIndex)
    val end = (samples.size - drop).coerceIn(start + 1, samples.size)

    var sumR = 0f
    var sumG = 0f
    var sumB = 0f
    val count = (end - start).coerceAtLeast(1)
    for (i in start until end) {
        val argb = samples[i].second
        sumR += ((argb ushr 16) and 0xFF) / 255f
        sumG += ((argb ushr 8) and 0xFF) / 255f
        sumB += (argb and 0xFF) / 255f
    }

    val cornerColor = Color(
        red = (sumR / count).coerceIn(0f, 1f),
        green = (sumG / count).coerceIn(0f, 1f),
        blue = (sumB / count).coerceIn(0f, 1f),
        alpha = 1f
    )
    val luma = 0.299f * cornerColor.red + 0.587f * cornerColor.green + 0.114f * cornerColor.blue
    val light = when {
        luma < 0.22f -> lerp(cornerColor, Color(0xFF94A3B8), 0.34f)
        luma > 0.72f -> lerp(cornerColor, Color.White, 0.55f)
        else -> lerp(cornerColor, Color.White, 0.36f)
    }
    val derivedDeep = if (luma > 0.65f) {
        lerp(cornerColor, Color(0xFF94A3B8), 0.26f)
    } else {
        lerp(cornerColor, Color(0xFF06080D), 0.24f)
    }

    // Sample 9 pixels along the outer glass rim at the corner (r = 24.5..25.5) so colored rims
    // (e.g. MyGate's aqua-teal, Belong's champagne-gold, WhatsApp's emerald) continue into the droplet.
    val rimRadii = floatArrayOf(24.5f, 25.0f, 25.5f)
    val rimAngles = floatArrayOf(-52.5f, -45f, -37.5f)
    var rimR = 0f
    var rimG = 0f
    var rimB = 0f
    var rimCount = 0
    for (r in rimRadii) {
        for (deg in rimAngles) {
            val rad = deg * (PI / 180.0)
            val svgX = 86f + (r * cos(rad)).toFloat()
            val svgY = 34f + (r * sin(rad)).toFloat()
            val px = (((svgX - 5f) / 110f) * maxX).roundToInt().coerceIn(0, maxX)
            val py = (((svgY - 5f) / 110f) * maxY).roundToInt().coerceIn(0, maxY)
            val argb = bmp.getPixel(px, py)
            val a = (argb ushr 24) and 0xFF
            if (a >= 180) {
                rimR += ((argb ushr 16) and 0xFF) / 255f
                rimG += ((argb ushr 8) and 0xFF) / 255f
                rimB += (argb and 0xFF) / 255f
                rimCount++
            }
        }
    }
    val deep = if (rimCount >= 3) {
        val sampledRimColor = Color(
            red = (rimR / rimCount).coerceIn(0f, 1f),
            green = (rimG / rimCount).coerceIn(0f, 1f),
            blue = (rimB / rimCount).coerceIn(0f, 1f),
            alpha = 1f
        )
        lerp(derivedDeep, sampledRimColor, 0.65f)
    } else {
        derivedDeep
    }

    val alpha = avgAlpha.coerceIn(0.55f, 0.96f)
    return BadgeTint(
        tint = cornerColor,
        light = light,
        deep = deep,
        bodyAlpha = alpha,
        bulbAlpha = alpha,
        isTranslucentGlass = false
    )
}

private fun badgeInkColor(badgeTint: BadgeTint, isLightGlass: Boolean): Color {
    if (badgeTint.isTranslucentGlass) {
        return if (isLightGlass) Color(0xFF111318) else Color.White
    }
    val tint = badgeTint.tint
    val lum = 0.299f * tint.red + 0.587f * tint.green + 0.114f * tint.blue
    return if (lum > 0.60f) Color(0xFF111318) else Color.White
}

private fun parseSvgPath(pathData: String): Path =
    PathParser().parsePathString(pathData).toPath()

private class MeltedBadgeGeom(
    bodyPathData: String,
    rimOuterPathData: String,
    rimBevelPathData: String,
    specPathData: String,
    bouncePathData: String?,
    doorwayWedgePathData: String? = null,
    val cx: Float,
    val cy: Float,
    val bulbRadius: Float,
    val outerW: Float,
    val bevelW: Float,
    val specW: Float,
    val bounceW: Float,
    val fs: Float,
    val maskCenter: Offset,
    val maskRadius: Float,
    val bevelStart: Offset,
    val bevelEnd: Offset,
    val outerStart: Offset,
    val outerEnd: Offset,
    val bevelStops: FloatArray,
    val outerStops: FloatArray,
    val layerBounds: Rect
) {
    val body: Path = parseSvgPath(bodyPathData)
    val rimOuter: Path = parseSvgPath(rimOuterPathData)
    val rimBevel: Path = parseSvgPath(rimBevelPathData)
    val spec: Path = parseSvgPath(specPathData)
    val bounce: Path? = bouncePathData?.takeIf { it.isNotEmpty() }?.let(::parseSvgPath)
    val doorwayWedge: Path? = doorwayWedgePathData?.takeIf { it.isNotEmpty() }?.let(::parseSvgPath)
    private val bodyBounds: Rect = body.getBounds()
    val bodyGradCenter: Offset = Offset(
        bodyBounds.left + bodyBounds.width * 0.30f,
        bodyBounds.top + bodyBounds.height * 0.44f
    )
    val bodyGradRadius: Float = max(bodyBounds.width, bodyBounds.height) * 0.86f
}

/**
 * Exact Pass 6 pulled water-droplet unified-mold geometry in `120 x 120` coordinate space.
 * Icon badges (`single`, `multi`, `dot`, `mini`) extend inward to `r = 18.8` and pair with a
 * tight `doorwayWedge` erased via `BlendMode.DstOut` so the icon's white rim opens cleanly into
 * the molten throat with zero scar or color jump.
 */
private object Pass6BadgeGeometries {
    private val iconBevelStart = Offset(92f, 28f)
    private val iconBevelEnd = Offset(128f, -10f)
    private val iconOuterStart = Offset(92f, 26f)
    private val iconOuterEnd = Offset(132f, -10f)
    private val iconMaskCenter = Offset(86f, 34f)
    private const val ICON_MASK_RADIUS = 26.2f
    private val iconBevelStops = floatArrayOf(0.58f, 0.90f, 0.56f)
    private val iconOuterStops = floatArrayOf(0.54f, 0.62f, 0.66f, 0.56f, 0.54f)
    private val iconLayerBounds = Rect(left = 74f, top = -30f, right = 152f, bottom = 44f)

    val single: MeltedBadgeGeom by lazy {
        MeltedBadgeGeom(
            bodyPathData = "M 93.79 16.89 L 96.78 10.34 A 5.40 5.40 0 0 0 104.35 4.60 A 13.20 13.20 0 1 1 115.40 15.65 A 5.40 5.40 0 0 0 109.66 23.22 L 103.11 26.21 A 18.80 18.80 0 0 0 93.79 16.89 Z",
            rimOuterPathData = "M 96.45 11.07 A 6.20 6.20 0 0 0 105.14 4.48 A 12.40 12.40 0 1 1 115.52 14.86 A 6.20 6.20 0 0 0 108.93 23.55",
            rimBevelPathData = "M 95.70 12.70 A 8.00 8.00 0 0 0 106.92 4.21 A 10.60 10.60 0 1 1 115.79 13.08 A 8.00 8.00 0 0 0 107.30 24.30",
            specPathData = "M 108.86 -0.17 A 8.98 8.98 0 0 1 116.15 -6.29",
            bouncePathData = "M 120.96 11.41 A 9.50 9.50 0 0 0 126.54 5.22",
            doorwayWedgePathData = "M 86.00 34.00 L 100.77 7.89 L 116.00 4.00 L 112.11 19.23 Z",
            cx = 117.4f,
            cy = 2.6f,
            bulbRadius = 13.2f,
            outerW = 1.25f,
            bevelW = 1.35f,
            specW = 1.7f,
            bounceW = 0.95f,
            fs = 15.8f,
            maskCenter = iconMaskCenter,
            maskRadius = ICON_MASK_RADIUS,
            bevelStart = iconBevelStart,
            bevelEnd = iconBevelEnd,
            outerStart = iconOuterStart,
            outerEnd = iconOuterEnd,
            bevelStops = iconBevelStops,
            outerStops = iconOuterStops,
            layerBounds = iconLayerBounds
        )
    }

    val multi: MeltedBadgeGeom by lazy {
        MeltedBadgeGeom(
            bodyPathData = "M 93.76 16.87 L 96.73 10.32 A 5.60 5.60 0 0 0 104.52 4.06 A 14.80 14.80 0 1 1 115.94 15.48 A 5.60 5.60 0 0 0 109.68 23.27 L 103.13 26.24 A 18.80 18.80 0 0 0 93.76 16.87 Z",
            rimOuterPathData = "M 96.40 11.05 A 6.40 6.40 0 0 0 105.30 3.89 A 14.00 14.00 0 1 1 116.11 14.70 A 6.40 6.40 0 0 0 108.95 23.60",
            rimBevelPathData = "M 95.66 12.69 A 8.20 8.20 0 0 0 107.06 3.52 A 12.20 12.20 0 1 1 116.48 12.94 A 8.20 8.20 0 0 0 107.31 24.34",
            specPathData = "M 109.43 -2.11 A 10.06 10.06 0 0 1 117.60 -8.97",
            bouncePathData = "M 122.99 10.88 A 10.66 10.66 0 0 0 129.24 3.94",
            doorwayWedgePathData = "M 86.00 34.00 L 100.77 7.89 L 116.00 4.00 L 112.11 19.23 Z",
            cx = 119.0f,
            cy = 1.0f,
            bulbRadius = 14.8f,
            outerW = 1.25f,
            bevelW = 1.35f,
            specW = 1.75f,
            bounceW = 0.95f,
            fs = 14.8f,
            maskCenter = iconMaskCenter,
            maskRadius = ICON_MASK_RADIUS,
            bevelStart = iconBevelStart,
            bevelEnd = iconBevelEnd,
            outerStart = iconOuterStart,
            outerEnd = iconOuterEnd,
            bevelStops = iconBevelStops,
            outerStops = iconOuterStops,
            layerBounds = iconLayerBounds
        )
    }

    val dot: MeltedBadgeGeom by lazy {
        MeltedBadgeGeom(
            bodyPathData = "M 94.70 17.34 L 98.04 10.95 A 4.80 4.80 0 0 0 105.04 6.27 A 9.60 9.60 0 1 1 113.73 14.96 A 4.80 4.80 0 0 0 109.05 21.96 L 102.66 25.30 A 18.80 18.80 0 0 0 94.70 17.34 Z",
            rimOuterPathData = "M 97.67 11.66 A 5.60 5.60 0 0 0 105.84 6.19 A 8.80 8.80 0 1 1 113.81 14.16 A 5.60 5.60 0 0 0 108.34 22.33",
            rimBevelPathData = "M 96.93 13.08 A 7.20 7.20 0 0 0 107.43 6.05 A 7.20 7.20 0 1 1 113.95 12.57 A 7.20 7.20 0 0 0 106.92 23.07",
            specPathData = "M 108.39 3.38 A 6.53 6.53 0 0 1 113.69 -1.06",
            bouncePathData = "M 117.19 11.81 A 6.91 6.91 0 0 0 121.24 7.31",
            doorwayWedgePathData = "M 86.00 34.00 L 102.34 8.84 L 115.00 5.00 L 111.16 17.66 Z",
            cx = 114.6f,
            cy = 5.4f,
            bulbRadius = 9.6f,
            outerW = 1.15f,
            bevelW = 1.20f,
            specW = 1.45f,
            bounceW = 0.85f,
            fs = 0f,
            maskCenter = iconMaskCenter,
            maskRadius = ICON_MASK_RADIUS,
            bevelStart = iconBevelStart,
            bevelEnd = iconBevelEnd,
            outerStart = iconOuterStart,
            outerEnd = iconOuterEnd,
            bevelStops = iconBevelStops,
            outerStops = iconOuterStops,
            layerBounds = iconLayerBounds
        )
    }

    val mini: MeltedBadgeGeom by lazy {
        MeltedBadgeGeom(
            bodyPathData = "M 93.29 16.67 L 96.09 10.04 A 5.20 5.20 0 0 0 103.21 4.23 A 16.00 16.00 0 1 1 115.77 16.79 A 5.20 5.20 0 0 0 109.96 23.91 L 103.33 26.71 A 18.80 18.80 0 0 0 93.29 16.67 Z",
            rimOuterPathData = "M 95.78 10.78 A 6.00 6.00 0 0 0 103.99 4.07 A 15.20 15.20 0 1 1 115.93 16.01 A 6.00 6.00 0 0 0 109.22 24.22",
            rimBevelPathData = "M 95.08 12.43 A 7.80 7.80 0 0 0 105.76 3.72 A 13.40 13.40 0 1 1 116.28 14.24 A 7.80 7.80 0 0 0 107.57 24.92",
            specPathData = "M 108.55 -2.26 A 10.88 10.88 0 0 1 117.39 -9.67",
            bouncePathData = null,
            doorwayWedgePathData = "M 86.00 34.00 L 100.77 7.89 L 116.00 4.00 L 112.11 19.23 Z",
            cx = 118.9f,
            cy = 1.1f,
            bulbRadius = 16.0f,
            outerW = 1.45f,
            bevelW = 1.65f,
            specW = 2.2f,
            bounceW = 0f,
            fs = 0f,
            maskCenter = iconMaskCenter,
            maskRadius = ICON_MASK_RADIUS,
            bevelStart = iconBevelStart,
            bevelEnd = iconBevelEnd,
            outerStart = iconOuterStart,
            outerEnd = iconOuterEnd,
            bevelStops = iconBevelStops,
            outerStops = iconOuterStops,
            layerBounds = iconLayerBounds
        )
    }

    val folderOverflow: MeltedBadgeGeom by lazy {
        MeltedBadgeGeom(
            bodyPathData = "M 103.23 5.21 L 103.73 4.34 A 4.80 4.80 0 0 0 110.92 -0.11 A 9.80 9.80 0 1 1 120.11 9.08 A 4.80 4.80 0 0 0 115.66 16.27 L 114.79 16.77 A 31.50 31.50 0 0 0 103.23 5.21 Z",
            rimOuterPathData = "M 103.33 5.04 A 5.60 5.60 0 0 0 111.72 -0.16 A 9.00 9.00 0 1 1 120.16 8.28 A 5.60 5.60 0 0 0 114.96 16.67",
            rimBevelPathData = "M 102.63 6.25 A 7.00 7.00 0 0 0 113.11 -0.24 A 7.60 7.60 0 1 1 120.24 6.89 A 7.00 7.00 0 0 0 113.75 17.37",
            specPathData = "M 114.36 -2.76 A 6.66 6.66 0 0 1 119.77 -7.30",
            bouncePathData = "M 123.34 5.84 A 7.06 7.06 0 0 0 127.48 1.24",
            cx = 122.4f,
            cy = -2.4f,
            bulbRadius = 9.8f,
            outerW = 1.35f,
            bevelW = 1.8f,
            specW = 1.45f,
            bounceW = 0.9f,
            fs = 0f,
            maskCenter = Offset(87.5f, 32.5f),
            maskRadius = 32.7f,
            bevelStart = Offset(99f, 22f),
            bevelEnd = Offset(128f, -8f),
            outerStart = Offset(99f, 20f),
            outerEnd = Offset(130f, -10f),
            bevelStops = floatArrayOf(0.34f, 0.44f, 0.32f),
            outerStops = floatArrayOf(0.50f, 0.58f, 0.62f, 0.50f),
            layerBounds = Rect(left = 90f, top = -28f, right = 148f, bottom = 32f)
        )
    }
}

private val SharedLayerPaint = Paint()

private fun formatBadgeCount(count: Int): String =
    if (count > 99) "99+" else count.toString()

/**
 * Renders an app icon with an optional unified-mold pulled water-droplet badge (Thick Glass theme)
 * or a crisp smoked-obsidian platinum-bordered badge (Obsidian Default theme).
 *
 * When [badgeCount] <= 0 or [badgeStyle] == [BadgeStyle.OFF], renders [AppIconImage] directly
 * with zero overlay composition or Canvas cost.
 */
@Composable
fun BadgedAppIcon(
    bitmap: ImageBitmap?,
    label: String,
    packageName: String,
    size: Dp,
    badgeCount: Int,
    badgeStyle: BadgeStyle,
    cornerRadius: Dp = LocalLauncherTheme.current.icons.defaultCornerRadius,
    isMini: Boolean = false,
    isThickGlass: Boolean = LocalLauncherTheme.current.id == "encased_thick_glass",
    modifier: Modifier = Modifier
) {
    if (badgeCount <= 0 || badgeStyle == BadgeStyle.OFF) {
        AppIconImage(
            bitmap = bitmap,
            label = label,
            size = size,
            cornerRadius = cornerRadius,
            modifier = modifier
        )
        return
    }

    val badgeText = formatBadgeCount(badgeCount)

    if (LocalLauncherTheme.current.surfaces.usePixelChrome) {
        PixelCityBadgedAppIcon(
            bitmap = bitmap,
            label = label,
            size = size,
            cornerRadius = cornerRadius,
            badgeText = badgeText,
            badgeStyle = badgeStyle,
            isMini = isMini,
            modifier = modifier
        )
        return
    }

    if (isThickGlass) {
        val isLightGlass = LocalLauncherTheme.current.surfaces.isLightGlass
        val badgeTint = remember(bitmap, packageName) { sampleCornerBadgeTint(bitmap, packageName) }
        val geom = when {
            isMini -> Pass6BadgeGeometries.mini
            badgeStyle == BadgeStyle.DOT -> Pass6BadgeGeometries.dot
            badgeText.length >= 2 -> Pass6BadgeGeometries.multi
            else -> Pass6BadgeGeometries.single
        }
        val showText = !isMini && badgeStyle == BadgeStyle.COUNT && geom.fs > 0f
        val density = LocalDensity.current
        val sizePx = with(density) { size.toPx() }
        val scalePx = sizePx / 110f

        Box(modifier = modifier.size(size)) {
            if (bitmap != null) {
                UnifiedBadgedGlassCanvas(
                    bitmap = bitmap,
                    geom = geom,
                    badgeTint = badgeTint,
                    isLightGlass = isLightGlass,
                    modifier = Modifier.matchParentSize()
                )
            } else {
                AppIconImage(
                    bitmap = null,
                    label = label,
                    size = size,
                    cornerRadius = cornerRadius
                )
                MeltedGlassDropletCanvas(
                    geom = geom,
                    badgeTint = badgeTint,
                    isFolderOverflow = false,
                    isLightGlass = isLightGlass,
                    modifier = Modifier.matchParentSize()
                )
            }
            if (showText) {
                val fontSizeSp = with(density) {
                    val baseFs = if (badgeText.length >= 3) 11.6f else geom.fs
                    (baseFs * scalePx).toSp()
                }
                val letterSpacingSp = with(density) {
                    val tracking = if (geom === Pass6BadgeGeometries.multi) -0.45f else 0f
                    (tracking * scalePx).toSp()
                }
                val inkColor = badgeInkColor(badgeTint, isLightGlass)
                val inkShadow = if (badgeTint.isTranslucentGlass && !isLightGlass) {
                    Shadow(color = Color(0x88000000), offset = Offset(0f, 1f), blurRadius = 3f)
                } else {
                    null
                }
                Text(
                    text = badgeText,
                    color = inkColor,
                    maxLines = 1,
                    softWrap = false,
                    style = TextStyle(
                        fontSize = fontSizeSp,
                        fontWeight = FontWeight.ExtraBold,
                        letterSpacing = letterSpacingSp,
                        fontFeatureSettings = "tnum",
                        shadow = inkShadow
                    ),
                    modifier = Modifier.layout { measurable, _ ->
                        val placeable = measurable.measure(Constraints())
                        layout(0, 0) {
                            val x = ((geom.cx - 5f) * scalePx - placeable.width / 2f).roundToInt()
                            val y = ((geom.cy - 5f + 0.35f) * scalePx - placeable.height / 2f).roundToInt()
                            placeable.place(x, y)
                        }
                    }
                )
            }
        }
    } else {
        ObsidianBadgedAppIcon(
            bitmap = bitmap,
            label = label,
            size = size,
            cornerRadius = cornerRadius,
            badgeText = badgeText,
            badgeStyle = badgeStyle,
            isMini = isMini,
            modifier = modifier
        )
    }
}

/**
 * Renders the exact Pass 6 circular dewdrop overlay (`R_f = 31.5`, droplet `r = 9.8`)
 * at the top-right corner of closed `>9`-app folders when hidden Page-2 apps have unread items.
 */
@Composable
fun FolderOverflowDropletOverlay(
    badgeTint: BadgeTint,
    size: Dp,
    modifier: Modifier = Modifier
) {
    val isLightGlass = LocalLauncherTheme.current.surfaces.isLightGlass
    MeltedGlassDropletCanvas(
        geom = Pass6BadgeGeometries.folderOverflow,
        badgeTint = badgeTint,
        isFolderOverflow = true,
        isLightGlass = isLightGlass,
        modifier = modifier.size(size)
    )
}

/**
 * True unified-mold composite for Thick Glass icons (`viewBox="5 5 110 110"`):
 * 1) Draws the icon and erases ONLY its top-right white rim strokes strictly inside the narrow
 *    throat wedge (`BlendMode.DstOut`).
 * 2) Fills the molten throat & circular bulb with the exact pixel-sampled corner color/alpha + bulb
 *    dome lighting, feathering cleanly into the icon interior (`BlendMode.DstIn`).
 * 3) Strokes continuous unified specular bevel & outer rims across the pulled water-droplet.
 */
@Composable
private fun UnifiedBadgedGlassCanvas(
    bitmap: ImageBitmap,
    geom: MeltedBadgeGeom,
    badgeTint: BadgeTint,
    isLightGlass: Boolean,
    modifier: Modifier = Modifier
) {
    val doorwayEraseBrush = remember(geom, badgeTint.isTranslucentGlass) {
        if (badgeTint.isTranslucentGlass) {
            // Clear-crystal icons have a thin inner bevel outline around r = 19.5..20.5;
            // open the doorway slightly deeper (0.68 -> 0.73) so it disappears cleanly in the throat.
            Brush.radialGradient(
                colorStops = arrayOf(
                    0.00f to Color.Transparent,
                    0.68f to Color.Transparent,
                    0.73f to Color.White,
                    1.00f to Color.White
                ),
                center = geom.maskCenter,
                radius = geom.maskRadius
            )
        } else {
            Brush.radialGradient(
                colorStops = arrayOf(
                    0.00f to Color.Transparent,
                    0.75f to Color.Transparent,
                    0.81f to Color.White,
                    1.00f to Color.White
                ),
                center = geom.maskCenter,
                radius = geom.maskRadius
            )
        }
    }
    val throatMaskBrush = remember(geom, badgeTint.isTranslucentGlass) {
        if (badgeTint.isTranslucentGlass) {
            Brush.radialGradient(
                colorStops = arrayOf(
                    0.00f to Color.Transparent,
                    0.67f to Color.Transparent,
                    0.73f to Color.White,
                    1.00f to Color.White
                ),
                center = geom.maskCenter,
                radius = geom.maskRadius
            )
        } else {
            Brush.radialGradient(
                colorStops = arrayOf(
                    0.00f to Color.Transparent,
                    0.72f to Color.Transparent,
                    0.81f to Color.White,
                    1.00f to Color.White
                ),
                center = geom.maskCenter,
                radius = geom.maskRadius
            )
        }
    }
    val bodyBrush = remember(geom, badgeTint) {
        Brush.radialGradient(
            colorStops = arrayOf(
                0.00f to badgeTint.tint.copy(alpha = badgeTint.bodyAlpha),
                0.78f to badgeTint.tint.copy(alpha = badgeTint.bodyAlpha),
                1.00f to badgeTint.tint.copy(alpha = badgeTint.bulbAlpha)
            ),
            center = geom.maskCenter,
            radius = geom.maskRadius * 1.45f
        )
    }
    val tintLuma = remember(badgeTint) {
        0.299f * badgeTint.tint.red + 0.587f * badgeTint.tint.green + 0.114f * badgeTint.tint.blue
    }
    val isDarkCorner = !badgeTint.isTranslucentGlass && tintLuma < 0.22f
    val isLightOpaqueCorner = !badgeTint.isTranslucentGlass && tintLuma > 0.72f
    val bulbDomeBrush = remember(geom, badgeTint, isLightGlass) {
        val peakColor = if (badgeTint.isTranslucentGlass) {
            Color.White.copy(alpha = if (isLightGlass) 0.30f else 0.20f)
        } else {
            badgeTint.light.copy(alpha = 0.38f)
        }
        Brush.radialGradient(
            colorStops = arrayOf(
                0.00f to peakColor,
                0.65f to Color.Transparent,
                1.00f to Color.Transparent
            ),
            center = Offset(geom.cx - geom.bulbRadius * 0.28f, geom.cy - geom.bulbRadius * 0.28f),
            radius = geom.bulbRadius * 1.15f
        )
    }
    val bulbShadeBrush = remember(geom, badgeTint, isLightGlass) {
        val edgeColor = if (badgeTint.isTranslucentGlass) {
            Color(0xFF64748B).copy(alpha = if (isLightGlass) 0.16f else 0.14f)
        } else {
            badgeTint.deep.copy(alpha = 0.34f)
        }
        Brush.radialGradient(
            colorStops = arrayOf(
                0.00f to Color.Transparent,
                0.55f to Color.Transparent,
                1.00f to edgeColor
            ),
            center = Offset(geom.cx - geom.bulbRadius * 0.15f, geom.cy - geom.bulbRadius * 0.15f),
            radius = geom.bulbRadius * 1.15f
        )
    }
    val bevelBrush = remember(geom, badgeTint, isDarkCorner, isLightGlass) {
        val stops = if (badgeTint.isTranslucentGlass) {
            if (isLightGlass) {
                arrayOf(
                    0.00f to Color.White.copy(alpha = 0.24f),
                    0.48f to Color.White.copy(alpha = 0.44f),
                    1.00f to Color.White.copy(alpha = 0.22f)
                )
            } else {
                arrayOf(
                    0.00f to Color.White.copy(alpha = 0.28f),
                    0.48f to Color.White.copy(alpha = 0.54f),
                    1.00f to Color.White.copy(alpha = 0.26f)
                )
            }
        } else {
            arrayOf(
                0.00f to badgeTint.light.copy(alpha = if (isDarkCorner) 0.18f else 0.24f),
                0.48f to badgeTint.light.copy(alpha = if (isDarkCorner) 0.32f else 0.42f),
                1.00f to badgeTint.light.copy(alpha = if (isDarkCorner) 0.16f else 0.22f)
            )
        }
        Brush.linearGradient(
            colorStops = stops,
            start = geom.bevelStart,
            end = geom.bevelEnd
        )
    }
    val outerRimBrush = remember(geom, badgeTint, isDarkCorner, isLightOpaqueCorner, isLightGlass) {
        val stops = if (badgeTint.isTranslucentGlass) {
            if (isLightGlass) {
                arrayOf(
                    0.00f to Color(0xFF94A3B8).copy(alpha = 0.28f),
                    0.48f to Color(0xFFCBD5E1).copy(alpha = 0.40f),
                    1.00f to Color.White.copy(alpha = 0.46f)
                )
            } else {
                arrayOf(
                    0.00f to Color(0xFFCBD5E1).copy(alpha = 0.26f),
                    0.48f to Color(0xFFE2E8F0).copy(alpha = 0.46f),
                    1.00f to Color.White.copy(alpha = 0.56f)
                )
            }
        } else if (isLightOpaqueCorner) {
            arrayOf(
                0.00f to badgeTint.deep.copy(alpha = 0.68f),
                0.38f to lerp(badgeTint.tint, badgeTint.deep, 0.45f).copy(alpha = 0.56f),
                0.72f to badgeTint.light.copy(alpha = 0.42f),
                1.00f to badgeTint.light.copy(alpha = 0.50f)
            )
        } else {
            arrayOf(
                0.00f to badgeTint.deep.copy(alpha = 0.52f),
                0.38f to badgeTint.tint.copy(alpha = 0.38f),
                0.72f to badgeTint.light.copy(alpha = if (isDarkCorner) 0.28f else 0.38f),
                1.00f to badgeTint.light.copy(alpha = if (isDarkCorner) 0.34f else 0.46f)
            )
        }
        Brush.linearGradient(
            colorStops = stops,
            start = geom.outerStart,
            end = geom.outerEnd
        )
    }
    val rimShoulderFadeBrush = remember(geom) {
        Brush.radialGradient(
            colorStops = arrayOf(
                0.00f to Color.Transparent,
                0.82f to Color.Transparent,
                0.96f to Color.White,
                1.00f to Color.White
            ),
            center = geom.maskCenter,
            radius = 28.5f
        )
    }

    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height
        val s = w / 110f
        if (s <= 0f) return@Canvas

        // Pass 1: Icon with opened top-right rim doorway (DstOut strictly inside throat wedge)
        drawIntoCanvas { canvas ->
            canvas.saveLayer(Rect(0f, 0f, w, h), SharedLayerPaint)
            drawImage(
                image = bitmap,
                dstSize = IntSize(w.roundToInt().coerceAtLeast(1), h.roundToInt().coerceAtLeast(1)),
                filterQuality = FilterQuality.High
            )
            geom.doorwayWedge?.let { wedge ->
                withTransform({
                    scale(scaleX = s, scaleY = s, pivot = Offset.Zero)
                    translate(left = -5f, top = -5f)
                }) {
                    drawPath(
                        path = wedge,
                        brush = doorwayEraseBrush,
                        blendMode = BlendMode.DstOut
                    )
                }
            }
            canvas.restore()
        }

        // Pass 2 & Pass 3 in icon viewBox="5 5 110 110" coordinates
        withTransform({
            scale(scaleX = s, scaleY = s, pivot = Offset.Zero)
            translate(left = -5f, top = -5f)
        }) {
            drawIntoCanvas { canvas ->
                canvas.saveLayer(geom.layerBounds, SharedLayerPaint)
                drawPath(path = geom.body, brush = bodyBrush)
                clipPath(geom.body) {
                    drawCircle(
                        brush = bulbDomeBrush,
                        radius = geom.bulbRadius * 1.15f,
                        center = Offset(geom.cx, geom.cy)
                    )
                    drawCircle(
                        brush = bulbShadeBrush,
                        radius = geom.bulbRadius * 1.15f,
                        center = Offset(geom.cx, geom.cy)
                    )
                }
                drawRect(
                    brush = throatMaskBrush,
                    topLeft = geom.layerBounds.topLeft,
                    size = geom.layerBounds.size,
                    blendMode = BlendMode.DstIn
                )
                canvas.restore()
            }

            // Pass 3: Soft app-tinted or crystal glass rims feathered smoothly to 0% at neck entry tips
            drawIntoCanvas { canvas ->
                canvas.saveLayer(geom.layerBounds, SharedLayerPaint)
                drawPath(
                    path = geom.rimBevel,
                    brush = bevelBrush,
                    style = Stroke(
                        width = geom.bevelW,
                        cap = StrokeCap.Butt,
                        join = StrokeJoin.Round
                    )
                )
                drawPath(
                    path = geom.rimOuter,
                    brush = outerRimBrush,
                    style = Stroke(
                        width = geom.outerW,
                        cap = StrokeCap.Butt,
                        join = StrokeJoin.Round
                    )
                )
                drawRect(
                    brush = rimShoulderFadeBrush,
                    topLeft = geom.layerBounds.topLeft,
                    size = geom.layerBounds.size,
                    blendMode = BlendMode.DstIn
                )
                canvas.restore()
            }
            geom.bounce?.let { bouncePath ->
                drawPath(
                    path = bouncePath,
                    color = (if (badgeTint.isTranslucentGlass) Color.White else badgeTint.light)
                        .copy(alpha = if (badgeTint.isTranslucentGlass) 0.30f else 0.28f),
                    style = Stroke(
                        width = geom.bounceW,
                        cap = StrokeCap.Round
                    )
                )
            }
            drawPath(
                path = geom.spec,
                color = Color.White.copy(alpha = if (badgeTint.isTranslucentGlass) 0.60f else 0.44f),
                style = Stroke(
                    width = geom.specW,
                    cap = StrokeCap.Round
                )
            )
        }
    }
}

@Composable
private fun MeltedGlassDropletCanvas(
    geom: MeltedBadgeGeom,
    badgeTint: BadgeTint,
    isFolderOverflow: Boolean,
    isLightGlass: Boolean = false,
    modifier: Modifier = Modifier
) {
    val bodyBrush = remember(geom, badgeTint, isFolderOverflow) {
        val alphaScale = if (badgeTint.isTranslucentGlass) badgeTint.bulbAlpha else 1f
        if (isFolderOverflow) {
            Brush.radialGradient(
                colorStops = arrayOf(
                    0.00f to badgeTint.light.copy(alpha = 0.86f * alphaScale),
                    0.48f to badgeTint.tint.copy(alpha = 0.85f * alphaScale),
                    1.00f to badgeTint.deep.copy(alpha = 0.91f * alphaScale)
                ),
                center = geom.bodyGradCenter,
                radius = geom.bodyGradRadius
            )
        } else {
            Brush.radialGradient(
                colorStops = arrayOf(
                    0.00f to badgeTint.light.copy(alpha = 0.93f * alphaScale),
                    0.48f to badgeTint.tint.copy(alpha = 0.94f * alphaScale),
                    1.00f to badgeTint.deep.copy(alpha = 0.97f * alphaScale)
                ),
                center = geom.bodyGradCenter,
                radius = geom.bodyGradRadius
            )
        }
    }
    val bevelBrush = remember(geom, badgeTint, isFolderOverflow, isLightGlass) {
        val midStop = if (isFolderOverflow) 0.48f else 0.46f
        val stops = if (badgeTint.isTranslucentGlass) {
            if (isLightGlass) {
                arrayOf(
                    0.00f to Color.White.copy(alpha = 0.24f),
                    midStop to Color.White.copy(alpha = 0.44f),
                    1.00f to Color.White.copy(alpha = 0.22f)
                )
            } else {
                arrayOf(
                    0.00f to Color.White.copy(alpha = 0.28f),
                    midStop to Color.White.copy(alpha = 0.54f),
                    1.00f to Color.White.copy(alpha = 0.26f)
                )
            }
        } else {
            arrayOf(
                0.00f to badgeTint.light.copy(alpha = geom.bevelStops[0]),
                midStop to Color.White.copy(alpha = geom.bevelStops[1]),
                1.00f to badgeTint.light.copy(alpha = geom.bevelStops[2])
            )
        }
        Brush.linearGradient(
            colorStops = stops,
            start = geom.bevelStart,
            end = geom.bevelEnd
        )
    }
    val outerRimBrush = remember(geom, badgeTint, isFolderOverflow, isLightGlass) {
        val stops = if (badgeTint.isTranslucentGlass) {
            if (isLightGlass) {
                arrayOf(
                    0.00f to Color(0xFF94A3B8).copy(alpha = 0.28f),
                    0.50f to Color(0xFFCBD5E1).copy(alpha = 0.40f),
                    1.00f to Color.White.copy(alpha = 0.46f)
                )
            } else {
                arrayOf(
                    0.00f to Color(0xFFCBD5E1).copy(alpha = 0.26f),
                    0.50f to Color(0xFFE2E8F0).copy(alpha = 0.46f),
                    1.00f to Color.White.copy(alpha = 0.56f)
                )
            }
        } else if (isFolderOverflow) {
            arrayOf(
                0.00f to badgeTint.tint.copy(alpha = geom.outerStops[0]),
                0.30f to badgeTint.light.copy(alpha = geom.outerStops[1]),
                0.58f to Color.White.copy(alpha = geom.outerStops[2]),
                1.00f to badgeTint.tint.copy(alpha = geom.outerStops[3])
            )
        } else {
            arrayOf(
                0.00f to badgeTint.tint.copy(alpha = geom.outerStops[0]),
                0.28f to badgeTint.light.copy(alpha = geom.outerStops[1]),
                0.56f to Color.White.copy(alpha = geom.outerStops[2]),
                0.82f to badgeTint.light.copy(alpha = geom.outerStops[3]),
                1.00f to badgeTint.tint.copy(alpha = geom.outerStops[4])
            )
        }
        Brush.linearGradient(
            colorStops = stops,
            start = geom.outerStart,
            end = geom.outerEnd
        )
    }
    val neckMaskBrush = remember(geom, isFolderOverflow) {
        if (isFolderOverflow) {
            Brush.radialGradient(
                colorStops = arrayOf(
                    0.000f to Color.Transparent,
                    0.975f to Color.Transparent,
                    0.995f to Color.White,
                    1.000f to Color.White
                ),
                center = geom.maskCenter,
                radius = geom.maskRadius
            )
        } else {
            Brush.radialGradient(
                colorStops = arrayOf(
                    0.000f to Color.Transparent,
                    0.720f to Color.Transparent,
                    0.810f to Color.White,
                    1.000f to Color.White
                ),
                center = geom.maskCenter,
                radius = geom.maskRadius
            )
        }
    }

    Canvas(modifier = modifier) {
        val s = if (isFolderOverflow) size.width / 120f else size.width / 110f
        if (s <= 0f) return@Canvas

        withTransform({
            scale(scaleX = s, scaleY = s, pivot = Offset.Zero)
            if (!isFolderOverflow) {
                translate(left = -5f, top = -5f)
            }
        }) {
            drawIntoCanvas { canvas ->
                canvas.saveLayer(geom.layerBounds, SharedLayerPaint)
                drawPath(path = geom.body, brush = bodyBrush)
                drawRect(
                    brush = neckMaskBrush,
                    topLeft = geom.layerBounds.topLeft,
                    size = geom.layerBounds.size,
                    blendMode = BlendMode.DstIn
                )
                canvas.restore()
            }

            drawPath(
                path = geom.rimBevel,
                brush = bevelBrush,
                style = Stroke(
                    width = geom.bevelW,
                    cap = StrokeCap.Butt,
                    join = StrokeJoin.Round
                )
            )
            drawPath(
                path = geom.rimOuter,
                brush = outerRimBrush,
                style = Stroke(
                    width = geom.outerW,
                    cap = StrokeCap.Butt,
                    join = StrokeJoin.Round
                )
            )
            geom.bounce?.let { bouncePath ->
                drawPath(
                    path = bouncePath,
                    color = badgeTint.light.copy(alpha = 0.34f),
                    style = Stroke(
                        width = geom.bounceW,
                        cap = StrokeCap.Round
                    )
                )
            }
            drawPath(
                path = geom.spec,
                color = Color.White.copy(alpha = 0.50f),
                style = Stroke(
                    width = geom.specW,
                    cap = StrokeCap.Round
                )
            )
        }
    }
}

@Composable
private fun ObsidianBadgedAppIcon(
    bitmap: ImageBitmap?,
    label: String,
    size: Dp,
    cornerRadius: Dp,
    badgeText: String,
    badgeStyle: BadgeStyle,
    isMini: Boolean,
    modifier: Modifier = Modifier
) {
    val density = LocalDensity.current
    val sizePx = with(density) { size.toPx() }
    val showDot = isMini || badgeStyle == BadgeStyle.DOT

    Box(modifier = modifier.size(size)) {
        AppIconImage(
            bitmap = bitmap,
            label = label,
            size = size,
            cornerRadius = cornerRadius
        )

        if (showDot) {
            val dotSize = if (isMini) (size * 0.32f).coerceIn(4.5.dp, 8.dp) else (size * 0.17f).coerceIn(7.dp, 10.dp)
            Box(
                modifier = Modifier
                    .layout { measurable, _ ->
                        val placeable = measurable.measure(Constraints())
                        layout(0, 0) {
                            val x = (sizePx * 0.94f - placeable.width / 2f).roundToInt()
                            val y = (sizePx * 0.06f - placeable.height / 2f).roundToInt()
                            placeable.place(x, y)
                        }
                    }
                    .size(dotSize)
                    .clip(CircleShape)
                    .background(Color(0xFFEF4444))
                    .border(width = 1.dp, color = Color(0x99FFFFFF), shape = CircleShape)
            )
        } else {
            val pillShape = RoundedCornerShape(50)
            val fontSizeSp = with(density) {
                (sizePx * (if (badgeText.length >= 3) 0.16f else 0.185f)).toSp()
            }
            Box(
                contentAlignment = Alignment.Center,
                modifier = Modifier
                    .layout { measurable, _ ->
                        val placeable = measurable.measure(Constraints())
                        layout(0, 0) {
                            val x = (sizePx * 0.93f - placeable.width / 2f).roundToInt()
                            val y = (sizePx * 0.07f - placeable.height / 2f).roundToInt()
                            placeable.place(x, y)
                        }
                    }
                    .clip(pillShape)
                    .background(
                        Brush.verticalGradient(
                            colors = listOf(
                                Color(0xF024242B),
                                Color(0xF0111115)
                            )
                        )
                    )
                    .border(
                        width = 0.9.dp,
                        brush = Brush.verticalGradient(
                            colors = listOf(
                                Color(0xAAFFFFFF),
                                Color(0x40FFFFFF)
                            )
                        ),
                        shape = pillShape
                    )
                    .padding(horizontal = if (badgeText.length == 1) 4.5.dp else 5.dp, vertical = 1.5.dp)
            ) {
                Text(
                    text = badgeText,
                    color = Color(0xFFF5F5F7),
                    maxLines = 1,
                    softWrap = false,
                    style = TextStyle(
                        fontSize = fontSizeSp,
                        fontWeight = FontWeight.Bold,
                        fontFeatureSettings = "tnum"
                    )
                )
            }
        }
    }
}

@Composable
private fun PixelCityBadgedAppIcon(
    bitmap: ImageBitmap?,
    label: String,
    size: Dp,
    cornerRadius: Dp,
    badgeText: String,
    badgeStyle: BadgeStyle,
    isMini: Boolean,
    modifier: Modifier = Modifier
) {
    val density = LocalDensity.current
    val sizePx = with(density) { size.toPx() }
    val showDot = isMini || badgeStyle == BadgeStyle.DOT

    Box(modifier = modifier.size(size)) {
        AppIconImage(
            bitmap = bitmap,
            label = label,
            size = size,
            cornerRadius = cornerRadius
        )

        if (showDot) {
            val dotSize = if (isMini) (size * 0.30f).coerceIn(5.5.dp, 8.dp) else 9.5.dp
            val cutPx = with(density) { 1.dp.toPx() }
            val inkPx = with(density) { 1.25.dp.toPx() }
            val shadowX = with(density) { 1.2.dp.toPx() }
            val shadowY = with(density) { 1.6.dp.toPx() }
            val bevelPx = with(density) { 1.dp.toPx() }
            Box(
                modifier = Modifier
                    .layout { measurable, _ ->
                        val placeable = measurable.measure(Constraints())
                        layout(0, 0) {
                            val x = (sizePx * 0.88f - placeable.width / 2f).roundToInt()
                            val y = (sizePx * 0.12f - placeable.height / 2f).roundToInt()
                            placeable.place(x, y)
                        }
                    }
                    .size(dotSize)
                    .drawBehind {
                        val w = this.size.width
                        val h = this.size.height
                        // Ambient + crisp offset cast shadow
                        drawChamferedRect(
                            left = shadowX - 0.5f,
                            top = shadowY - 0.5f,
                            w = w + 1f,
                            h = h + 1f,
                            cut = cutPx,
                            color = Color(0x5204060E)
                        )
                        drawChamferedRect(
                            left = shadowX,
                            top = shadowY,
                            w = w,
                            h = h,
                            cut = cutPx,
                            color = Color(0xD804060E)
                        )
                        // Outer pixel ink contour
                        drawChamferedRect(
                            left = 0f,
                            top = 0f,
                            w = w,
                            h = h,
                            cut = cutPx,
                            color = Color(0xFF070A14)
                        )
                        // 3D gold enamel fill
                        val inW = (w - inkPx * 2f).coerceAtLeast(1f)
                        val inH = (h - inkPx * 2f).coerceAtLeast(1f)
                        drawRect(
                            brush = Brush.verticalGradient(
                                colors = listOf(Color(0xFFFFD466), Color(0xFFE6A335)),
                                startY = inkPx,
                                endY = inkPx + inH
                            ),
                            topLeft = Offset(inkPx, inkPx),
                            size = Size(inW, inH)
                        )
                        // Highlight & shade bevel edges
                        drawRect(Color(0xFFFFF6C2), Offset(inkPx, inkPx), Size(inW, bevelPx))
                        drawRect(Color(0xFFFFF6C2), Offset(inkPx, inkPx), Size(bevelPx, inH))
                        drawRect(Color(0xFF9E6618), Offset(inkPx, inkPx + inH - bevelPx), Size(inW, bevelPx))
                        drawRect(Color(0xFF9E6618), Offset(inkPx + inW - bevelPx, inkPx), Size(bevelPx, inH))
                    }
            )
        } else {
            val fontSizeSp = with(density) {
                (sizePx * (if (badgeText.length >= 3) 0.165f else 0.195f)).toSp()
            }
            val cutPx = with(density) { 1.5.dp.toPx() }
            val inkPx = with(density) { 1.5.dp.toPx() }
            val bevelPx = with(density) { 1.2.dp.toPx() }
            val shadowX = with(density) { 1.5.dp.toPx() }
            val shadowY = with(density) { 2.dp.toPx() }
            Box(
                contentAlignment = Alignment.Center,
                modifier = Modifier
                    .layout { measurable, _ ->
                        val placeable = measurable.measure(Constraints())
                        layout(0, 0) {
                            val x = (sizePx * 0.88f - placeable.width / 2f).roundToInt()
                            val y = (sizePx * 0.11f - placeable.height / 2f).roundToInt()
                            placeable.place(x, y)
                        }
                    }
                    .drawBehind {
                        val w = this.size.width
                        val h = this.size.height
                        // Subtle wider ambient shadow + hard crisp pixel drop shadow
                        drawChamferedRect(
                            left = shadowX - 1f,
                            top = shadowY - 0.5f,
                            w = w + 2f,
                            h = h + 1.5f,
                            cut = cutPx,
                            color = Color(0x5204060E)
                        )
                        drawChamferedRect(
                            left = shadowX,
                            top = shadowY,
                            w = w,
                            h = h,
                            cut = cutPx,
                            color = Color(0xD804060E)
                        )
                        // Chamfered outer ink contour (#070A14)
                        drawChamferedRect(
                            left = 0f,
                            top = 0f,
                            w = w,
                            h = h,
                            cut = cutPx,
                            color = Color(0xFF070A14)
                        )
                        // Rich crimson enamel interior gradient
                        val inW = (w - inkPx * 2f).coerceAtLeast(1f)
                        val inH = (h - inkPx * 2f).coerceAtLeast(1f)
                        drawRect(
                            brush = Brush.verticalGradient(
                                colors = listOf(Color(0xFFE84B59), Color(0xFFC72E40)),
                                startY = inkPx,
                                endY = inkPx + inH
                            ),
                            topLeft = Offset(inkPx, inkPx),
                            size = Size(inW, inH)
                        )
                        // 16-bit specular top/left + deep bottom/right bevel
                        drawRect(Color(0xFFFF8590), Offset(inkPx, inkPx), Size(inW, bevelPx))
                        drawRect(Color(0xFFFF8590), Offset(inkPx, inkPx), Size(bevelPx, inH))
                        drawRect(Color(0xFF871B2A), Offset(inkPx, inkPx + inH - bevelPx), Size(inW, bevelPx))
                        drawRect(Color(0xFF871B2A), Offset(inkPx + inW - bevelPx, inkPx), Size(bevelPx, inH))
                    }
                    .padding(horizontal = if (badgeText.length == 1) 6.dp else 6.5.dp, vertical = 3.dp)
            ) {
                Text(
                    text = badgeText,
                    color = Color(0xFFFFF8EB),
                    maxLines = 1,
                    softWrap = false,
                    style = TextStyle(
                        fontSize = fontSizeSp,
                        fontWeight = FontWeight.Bold,
                        fontFeatureSettings = "tnum",
                        shadow = Shadow(
                            color = Color(0xC0070A14),
                            offset = Offset(0f, 1.5f),
                            blurRadius = 0f
                        )
                    )
                )
            }
        }
    }
}

private fun androidx.compose.ui.graphics.drawscope.DrawScope.drawChamferedRect(
    left: Float,
    top: Float,
    w: Float,
    h: Float,
    cut: Float,
    color: Color
) {
    val c = cut.coerceAtMost(minOf(w, h) * 0.4f)
    val path = Path().apply {
        moveTo(left + c, top)
        lineTo(left + w - c, top)
        lineTo(left + w, top + c)
        lineTo(left + w, top + h - c)
        lineTo(left + w - c, top + h)
        lineTo(left + c, top + h)
        lineTo(left, top + h - c)
        lineTo(left, top + c)
        close()
    }
    drawPath(path = path, color = color)
}
