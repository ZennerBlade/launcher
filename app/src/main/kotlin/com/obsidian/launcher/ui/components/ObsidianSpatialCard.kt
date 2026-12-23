package com.obsidian.launcher.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.graphics.Color

private val SpatialFillBrush = Brush.verticalGradient(
    listOf(Color(0xAD18181D), Color(0xBD101014))
)
private val SpatialRimBrush = Brush.linearGradient(
    0.00f to Color(0x68FFFFFF),
    0.40f to Color(0x1AFFFFFF),
    0.72f to Color(0x12FFFFFF),
    1.00f to Color(0x3DFFFFFF)
)
private val SpatialSheenBrush = Brush.linearGradient(
    0.00f to Color(0x14FFFFFF),
    0.35f to Color(0x00FFFFFF),
    1.00f to Color(0x07FFFFFF)
)

/**
 * Shared smoked-obsidian spatial card used across Today's Tasks, Widget Hub modules,
 * and Category Shelves. Zero idle GPU blur cost (pure draw-phase gradient + Fresnel rim).
 */
@Composable
fun ObsidianSpatialCard(
    modifier: Modifier = Modifier,
    cornerRadius: Dp = 26.dp,
    contentAlignment: Alignment = Alignment.TopStart,
    content: @Composable BoxScope.() -> Unit
) {
    val shape = RoundedCornerShape(cornerRadius)
    Box(
        modifier = modifier
            .clip(shape)
            .background(SpatialFillBrush)
            .background(SpatialSheenBrush)
            .border(width = 0.9.dp, brush = SpatialRimBrush, shape = shape),
        contentAlignment = contentAlignment,
        content = content
    )
}
