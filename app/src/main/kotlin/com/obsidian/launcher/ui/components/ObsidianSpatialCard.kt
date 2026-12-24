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
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.obsidian.launcher.ui.theme.LocalLauncherTheme

/**
 * Shared smoked-obsidian spatial card used across Today's Tasks, Widget Hub modules,
 * and Category Shelves. Zero idle GPU blur cost (pure draw-phase gradient + Fresnel rim).
 */
@Composable
fun ObsidianSpatialCard(
    modifier: Modifier = Modifier,
    cornerRadius: Dp = LocalLauncherTheme.current.surfaces.spatialCornerRadius,
    stackedOnGlass: Boolean = false,
    contentAlignment: Alignment = Alignment.TopStart,
    content: @Composable BoxScope.() -> Unit
) {
    val surfaces = LocalLauncherTheme.current.surfaces
    val fillBrush = remember(surfaces.spatialFillTop, surfaces.spatialFillBottom) {
        Brush.verticalGradient(listOf(surfaces.spatialFillTop, surfaces.spatialFillBottom))
    }
    val rimBrush = remember(surfaces.spatialRimStops) {
        Brush.linearGradient(*surfaces.spatialRimStops.toTypedArray())
    }
    val sheenBrush = remember(surfaces.spatialSheenStops) {
        Brush.linearGradient(*surfaces.spatialSheenStops.toTypedArray())
    }
    val shape = RoundedCornerShape(cornerRadius)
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
    } else {
        Box(
            modifier = modifier
                .clip(shape)
                .background(fillBrush)
                .background(sheenBrush)
                .border(width = surfaces.spatialBorderWidth, brush = rimBrush, shape = shape),
            contentAlignment = contentAlignment,
            content = content
        )
    }
}
