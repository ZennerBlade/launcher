package com.obsidian.launcher.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.shape.GenericShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.obsidian.launcher.ui.theme.LocalLauncherTheme
import com.obsidian.launcher.ui.theme.pixelcity.LocalPixelCityMotion
import com.obsidian.launcher.ui.theme.pixelcity.samplePixelCityWake
import kotlin.math.sin

/**
 * Defines a raised folder-tab silhouette seamlessly joined to the top edge of an
 * [ObsidianSpatialCard] so fill, sheen, and outline share one watertight polygon.
 */
@Immutable
data class IntegratedTabSpec(
    val leftPx: Float,
    val rightPx: Float,
    val risePx: Float,
    val tabCornerRadiusPx: Float
)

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
    topTabSpec: IntegratedTabSpec? = null,
    borderOverrideColor: Color? = null,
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
    val density = androidx.compose.ui.platform.LocalDensity.current
    val cornerRadiusPx = with(density) { cornerRadius.toPx() }
    val rimPath = remember { Path() }
    val activeTab = topTabSpec?.takeIf { !stackedOnGlass && it.risePx > 0.5f && it.rightPx > it.leftPx + 8f }
    val finalShape: Shape = remember(cornerRadiusPx, activeTab) {
        if (activeTab == null) {
            RoundedCornerShape(cornerRadius)
        } else {
            GenericShape { size, _ ->
                buildIntegratedTabCardPath(
                    path = this,
                    width = size.width,
                    height = size.height,
                    bodyRadiusPx = cornerRadiusPx,
                    tab = activeTab,
                    inset = 0f
                )
            }
        }
    }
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
                            if (activeTab != null) {
                                buildIntegratedTabCardPath(
                                    path = rimPath,
                                    width = size.width,
                                    height = size.height,
                                    bodyRadiusPx = cornerRadius.toPx(),
                                    tab = activeTab,
                                    inset = 0.8.dp.toPx()
                                )
                                drawPath(
                                    path = rimPath,
                                    color = Color(0xFFF2BA5A).copy(alpha = 0.30f * glow),
                                    style = Stroke(width = 3.5.dp.toPx(), join = StrokeJoin.Round)
                                )
                                drawPath(
                                    path = rimPath,
                                    color = Color(0xFFF2BA5A).copy(alpha = 0.28f + 0.72f * glow),
                                    style = Stroke(width = 1.6.dp.toPx(), join = StrokeJoin.Round)
                                )
                            } else {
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
            }
    } else {
        Modifier
    }

    if (surfaces.useThickMoldedGlass) {
        val tabBorderMod = if (activeTab != null) {
            Modifier.drawWithContent {
                drawContent()
                val strokePx = 1.dp.toPx()
                buildIntegratedTabCardPath(
                    path = rimPath,
                    width = size.width,
                    height = size.height,
                    bodyRadiusPx = cornerRadiusPx,
                    tab = activeTab,
                    inset = strokePx * 0.5f
                )
                drawPath(
                    path = rimPath,
                    color = borderOverrideColor
                        ?: if (surfaces.isLightGlass) Color(0x3818181B) else Color(0x52FFFFFF),
                    style = Stroke(width = strokePx, cap = StrokeCap.Round, join = StrokeJoin.Round)
                )
            }
        } else if (borderOverrideColor != null) {
            Modifier.border(1.25.dp, borderOverrideColor, finalShape)
        } else {
            Modifier
        }
        Box(
            modifier = modifier
                .then(
                    if (activeTab == null) {
                        Modifier.thickMoldedGlass(
                            cornerRadius = cornerRadius,
                            frostLevel = if (stackedOnGlass) 1f else surfaces.glassFrostLevel,
                            isLight = surfaces.isLightGlass,
                            subtle = false,
                            useBackdropRefraction = true,
                            stackedOnGlass = stackedOnGlass
                        )
                    } else {
                        Modifier
                            .clip(finalShape)
                            .background(fillBrush)
                            .background(sheenBrush)
                    }
                )
                .clip(finalShape)
                .then(tabBorderMod),
            contentAlignment = contentAlignment,
            content = content
        )
    } else if (surfaces.usePixelChrome && surfaces.pixelChromeStyle == "rpg") {
        val rpgBorderModifier = if (activeTab != null) {
            Modifier.drawWithContent {
                drawContent()
                val strokePx = 1.6.dp.toPx()
                buildIntegratedTabCardPath(
                    path = rimPath,
                    width = size.width,
                    height = size.height,
                    bodyRadiusPx = cornerRadiusPx,
                    tab = activeTab,
                    inset = strokePx * 0.5f
                )
                drawPath(
                    path = rimPath,
                    color = borderOverrideColor ?: Color(0xFFDCE4FA),
                    style = Stroke(width = strokePx, cap = StrokeCap.Round, join = StrokeJoin.Round)
                )
            }
        } else {
            Modifier
                .border(width = 1.6.dp, color = borderOverrideColor ?: Color(0xFFDCE4FA), shape = finalShape)
                .border(width = 3.2.dp, color = Color(0xFF090C18), shape = finalShape)
                .border(width = 4.2.dp, color = Color(0xFF566494), shape = finalShape)
        }
        Box(
            modifier = modifier
                .then(pixelWakeModifier)
                .clip(finalShape)
                .background(fillBrush)
                .then(rpgBorderModifier),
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
        val borderModifier = when {
            activeTab != null && surfaces.spatialBorderWidth > 0.dp -> {
                Modifier.drawWithContent {
                    drawContent()
                    val strokePx = (if (borderOverrideColor != null) 1.25.dp else surfaces.spatialBorderWidth).toPx()
                    buildIntegratedTabCardPath(
                        path = rimPath,
                        width = size.width,
                        height = size.height,
                        bodyRadiusPx = cornerRadiusPx,
                        tab = activeTab,
                        inset = strokePx * 0.5f
                    )
                    if (borderOverrideColor != null) {
                        drawPath(
                            path = rimPath,
                            color = borderOverrideColor,
                            style = Stroke(width = strokePx, cap = StrokeCap.Round, join = StrokeJoin.Round)
                        )
                    } else {
                        drawPath(
                            path = rimPath,
                            brush = rimBrush,
                            style = Stroke(width = strokePx, cap = StrokeCap.Round, join = StrokeJoin.Round)
                        )
                    }
                }
            }
            borderOverrideColor != null -> {
                Modifier.border(width = 1.25.dp, color = borderOverrideColor, shape = finalShape)
            }
            stackedOnGlass && surfaces.usePixelChrome && surfaces.pixelChromeStyle == "minimal" -> {
                Modifier.border(width = 1.dp, color = Color(0x42B0C0EB), shape = finalShape)
            }
            else -> {
                Modifier.border(width = surfaces.spatialBorderWidth, brush = rimBrush, shape = finalShape)
            }
        }
        Box(
            modifier = modifier
                .then(pixelWakeModifier)
                .clip(finalShape)
                .background(fillBrush)
                .background(sheenBrush)
                .then(borderModifier),
            contentAlignment = contentAlignment,
            content = content
        )
    }
}

/**
 * Watertight clockwise rounded-rectangle polygon with an integrated raised folder tab along
 * its top edge so fill gradient and continuous 1dp border stay sealed with zero leaking seams.
 */
private fun buildIntegratedTabCardPath(
    path: Path,
    width: Float,
    height: Float,
    bodyRadiusPx: Float,
    tab: IntegratedTabSpec,
    inset: Float
) {
    path.reset()
    if (width <= 4f || height <= 4f) return

    val left = inset
    val right = (width - inset).coerceAtLeast(left + 1f)
    val bottom = (height - inset).coerceAtLeast(inset + 1f)
    val bodyTop = (tab.risePx + inset).coerceIn(inset, bottom - 2f)
    val bodyH = (bottom - bodyTop).coerceAtLeast(2f)
    val bodyR = (bodyRadiusPx - inset).coerceIn(0f, minOf(width - inset * 2f, bodyH) * 0.5f)
    val bodyD = bodyR * 2f

    val tabTop = inset
    val availRise = (bodyTop - tabTop).coerceAtLeast(0f)
    val tabR = (tab.tabCornerRadiusPx - inset).coerceIn(1f, (availRise * 0.85f).coerceAtLeast(1f))
    val shoulderR = minOf(tabR * 0.85f, availRise * 0.55f).coerceAtLeast(0f)
    val minTabLeft = (left + bodyR + shoulderR + 1f).coerceAtMost(right - 2f)
    val maxTabRight = (right - bodyR - shoulderR - 1f).coerceAtLeast(minTabLeft)
    val tLeft = (tab.leftPx + inset).coerceIn(minTabLeft, maxTabRight)
    val tRight = (tab.rightPx - inset).coerceIn(tLeft, maxTabRight)

    // Fallback to clean rounded rect if card is too narrow for the tab geometry
    if (availRise < 1.5f || (tRight - tLeft) < tabR * 2f + 4f) {
        path.moveTo(left + bodyR, bodyTop)
        path.lineTo(right - bodyR, bodyTop)
        if (bodyR > 0f) {
            path.arcTo(Rect(right - bodyD, bodyTop, right, bodyTop + bodyD), -90f, 90f, false)
        }
        path.lineTo(right, bottom - bodyR)
        if (bodyR > 0f) {
            path.arcTo(Rect(right - bodyD, bottom - bodyD, right, bottom), 0f, 90f, false)
        }
        path.lineTo(left + bodyR, bottom)
        if (bodyR > 0f) {
            path.arcTo(Rect(left, bottom - bodyD, left + bodyD, bottom), 90f, 90f, false)
        }
        path.lineTo(left, bodyTop + bodyR)
        if (bodyR > 0f) {
            path.arcTo(Rect(left, bodyTop, left + bodyD, bodyTop + bodyD), 180f, 90f, false)
        }
        path.close()
        return
    }

    // Start at top-left body shoulder, rise smoothly around tab, then trace clockwise around card
    path.moveTo(left + bodyR, bodyTop)
    path.lineTo(tLeft - shoulderR, bodyTop)
    if (shoulderR > 0.2f) {
        path.quadraticTo(tLeft, bodyTop, tLeft, bodyTop - shoulderR)
    } else {
        path.lineTo(tLeft, bodyTop)
    }
    path.lineTo(tLeft, tabTop + tabR)
    path.arcTo(Rect(tLeft, tabTop, tLeft + tabR * 2f, tabTop + tabR * 2f), 180f, 90f, false)
    path.lineTo(tRight - tabR, tabTop)
    path.arcTo(Rect(tRight - tabR * 2f, tabTop, tRight, tabTop + tabR * 2f), -90f, 90f, false)
    path.lineTo(tRight, bodyTop - shoulderR)
    if (shoulderR > 0.2f) {
        path.quadraticTo(tRight, bodyTop, tRight + shoulderR, bodyTop)
    } else {
        path.lineTo(tRight, bodyTop)
    }
    path.lineTo(right - bodyR, bodyTop)
    if (bodyR > 0f) {
        path.arcTo(Rect(right - bodyD, bodyTop, right, bodyTop + bodyD), -90f, 90f, false)
    }
    path.lineTo(right, bottom - bodyR)
    if (bodyR > 0f) {
        path.arcTo(Rect(right - bodyD, bottom - bodyD, right, bottom), 0f, 90f, false)
    }
    path.lineTo(left + bodyR, bottom)
    if (bodyR > 0f) {
        path.arcTo(Rect(left, bottom - bodyD, left + bodyD, bottom), 90f, 90f, false)
    }
    path.lineTo(left, bodyTop + bodyR)
    if (bodyR > 0f) {
        path.arcTo(Rect(left, bodyTop, left + bodyD, bodyTop + bodyD), 180f, 90f, false)
    }
    path.close()
}
