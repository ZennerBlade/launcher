package com.obsidian.launcher.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.obsidian.launcher.ui.theme.LocalLauncherTheme
import com.obsidian.launcher.ui.theme.pixelcity.LocalPixelCityMotion
import com.obsidian.launcher.ui.theme.pixelcity.samplePixelCityWake
import kotlin.math.sin

/**
 * Shared smoked-obsidian spatial card used across Today's Tasks, Widget Hub modules,
 * and Category Shelves. Zero idle GPU blur cost (pure draw-phase gradient + Fresnel rim).
 */
@Composable
fun ObsidianSpatialCard(
    modifier: Modifier = Modifier,
    cornerRadius: Dp = LocalLauncherTheme.current.surfaces.spatialCornerRadius,
    stackedOnGlass: Boolean = false,
    wakeStartFraction: Float = 0.34f,
    contentAlignment: Alignment = Alignment.TopStart,
    content: @Composable BoxScope.() -> Unit
) {
    val surfaces = LocalLauncherTheme.current.surfaces
    val pixelMotion = if (surfaces.usePixelChrome) LocalPixelCityMotion.current else null
    val effectiveFillTop = if (stackedOnGlass) surfaces.stackedSpatialFillTop else surfaces.spatialFillTop
    val effectiveFillBottom = if (stackedOnGlass) surfaces.stackedSpatialFillBottom else surfaces.spatialFillBottom
    val fillBrush = remember(effectiveFillTop, effectiveFillBottom) {
        Brush.verticalGradient(listOf(effectiveFillTop, effectiveFillBottom))
    }
    val rimBrush = remember(surfaces.spatialRimStops) {
        Brush.linearGradient(*surfaces.spatialRimStops.toTypedArray())
    }
    val sheenBrush = remember(surfaces.spatialSheenStops) {
        Brush.linearGradient(*surfaces.spatialSheenStops.toTypedArray())
    }
    val shape = RoundedCornerShape(cornerRadius)
    val pixelWakeModifier = if (pixelMotion != null) {
        Modifier
            .graphicsLayer {
                val w = pixelMotion.unlockWakeProgress.floatValue
                if (w < 0.999f) {
                    val s = samplePixelCityWake(w, wakeStartFraction)
                    alpha = s.eased
                    translationY = (1f - s.eased) * 7.dp.toPx()
                }
            }
            .drawWithContent {
                drawContent()
                if (surfaces.pixelChromeStyle != "minimal") {
                    val w = pixelMotion.unlockWakeProgress.floatValue
                    if (w < 0.999f) {
                        val s = samplePixelCityWake(w, wakeStartFraction)
                        if (s.rawLocal > 0.05f && s.rawLocal < 0.99f) {
                            val glow = sin(s.rawLocal * Math.PI.toFloat())
                            val crPx = cornerRadius.toPx()
                            val cr = CornerRadius(crPx, crPx)
                            val insetPx = 1.dp.toPx()
                            drawRoundRect(
                                color = Color(0xFFF2BA5A).copy(alpha = 0.30f * glow),
                                cornerRadius = cr,
                                style = Stroke(width = 3.5.dp.toPx())
                            )
                            drawRoundRect(
                                color = Color(0xFFF2BA5A).copy(alpha = 0.28f + 0.72f * glow),
                                cornerRadius = cr,
                                style = Stroke(width = 1.6.dp.toPx())
                            )
                            drawRoundRect(
                                color = Color(0xFFFFF4D2).copy(alpha = 0.42f * glow),
                                topLeft = Offset(insetPx, insetPx),
                                size = Size(
                                    (size.width - insetPx * 2f).coerceAtLeast(0f),
                                    (size.height - insetPx * 2f).coerceAtLeast(0f)
                                ),
                                cornerRadius = CornerRadius((cornerRadius - 1.dp).coerceAtLeast(0.dp).toPx()),
                                style = Stroke(width = 1.dp.toPx())
                            )
                        }
                    }
                }
            }
    } else {
        Modifier
    }
    if (surfaces.useThickMoldedGlass) {
        Box(
            modifier = modifier
                .thickMoldedGlass(
                    cornerRadius = cornerRadius,
                    frostLevel = if (stackedOnGlass) 1f else surfaces.glassFrostLevel,
                    isLight = surfaces.isLightGlass,
                    subtle = false,
                    useBackdropRefraction = true,
                    stackedOnGlass = stackedOnGlass
                )
                .clip(shape),
            contentAlignment = contentAlignment,
            content = content
        )
    } else if (surfaces.usePixelChrome && surfaces.pixelChromeStyle == "rpg") {
        Box(
            modifier = modifier
                .then(pixelWakeModifier)
                .clip(shape)
                .background(fillBrush)
                .border(width = 1.6.dp, color = Color(0xFFDCE4FA), shape = shape)
                .border(width = 3.2.dp, color = Color(0xFF090C18), shape = shape)
                .border(width = 4.2.dp, color = Color(0xFF566494), shape = shape),
            contentAlignment = contentAlignment,
            content = content
        )
    } else if (surfaces.usePixelChrome && surfaces.pixelChromeStyle == "minimal" && !stackedOnGlass) {
        Box(
            modifier = modifier.then(pixelWakeModifier),
            contentAlignment = contentAlignment,
            content = content
        )
    } else {
        val borderModifier = if (stackedOnGlass && surfaces.usePixelChrome && surfaces.pixelChromeStyle == "minimal") {
            Modifier.border(width = 1.dp, color = Color(0x42B0C0EB), shape = shape)
        } else {
            Modifier.border(width = surfaces.spatialBorderWidth, brush = rimBrush, shape = shape)
        }
        Box(
            modifier = modifier
                .then(pixelWakeModifier)
                .clip(shape)
                .background(fillBrush)
                .background(sheenBrush)
                .then(borderModifier),
            contentAlignment = contentAlignment,
            content = content
        )
    }
}
