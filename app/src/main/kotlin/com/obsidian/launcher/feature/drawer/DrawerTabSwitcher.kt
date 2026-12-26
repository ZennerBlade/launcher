package com.obsidian.launcher.feature.drawer

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.layer.GraphicsLayer
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.layout.LayoutCoordinates
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.obsidian.launcher.ui.components.thickMoldedGlass
import com.obsidian.launcher.ui.glass.LiquidGlassSurface
import com.obsidian.launcher.ui.theme.LocalLauncherTheme
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityFontFamily
import kotlin.math.PI
import kotlin.math.sin

private val PillShape = RoundedCornerShape(999.dp)
private val PixelDeckShape = RoundedCornerShape(8.dp)
private val PixelKeycapShape = RoundedCornerShape(6.dp)
private val PixelCountShape = RoundedCornerShape(4.dp)

/**
 * Water-drop Liquid Glass capsule switcher between Remaining (index 0) and All Apps (index 1).
 * Defers [pagerProgressProvider] reads to `.graphicsLayer {}` so swiping between tabs runs
 * cleanly in the draw/transform phase without full switcher recomposition.
 */
@Composable
fun DrawerTabSwitcher(
    pagerProgressProvider: () -> Float,
    remainingCount: Int,
    allCount: Int,
    onSelectTab: (Int) -> Unit,
    backdropLayer: GraphicsLayer? = null,
    backdropCoordsProvider: () -> LayoutCoordinates? = { null },
    backdropTrigger: () -> Int = { 0 },
    modifier: Modifier = Modifier
) {
    val density = LocalDensity.current
    val surfaces = LocalLauncherTheme.current.surfaces
    val usePixelChrome = surfaces.usePixelChrome
    val lensBrush = remember(surfaces.drawerTabLensTop, surfaces.drawerTabLensBottom, usePixelChrome) {
        if (usePixelChrome) {
            Brush.verticalGradient(listOf(Color(0xFF1F2D54), Color(0xFF131C36)))
        } else {
            Brush.verticalGradient(listOf(surfaces.drawerTabLensTop, surfaces.drawerTabLensBottom))
        }
    }
    val selectedIndex by remember {
        derivedStateOf { if (pagerProgressProvider() >= 0.5f) 1 else 0 }
    }

    val innerSwitcherContent: @Composable () -> Unit = {
        BoxWithConstraints(
            modifier = Modifier
                .fillMaxSize()
                .padding(3.5.dp)
        ) {
            val trackWidthPx = with(density) { maxWidth.toPx() }
            val pillWidthDp = maxWidth / 2f
            val pillWidthPx = trackWidthPx / 2f

            // Sliding translucent frosted selection lens (or beveled twilight-indigo pixel keycap)
            val selectorShape = if (usePixelChrome) PixelKeycapShape else PillShape
            Box(
                modifier = Modifier
                    .width(pillWidthDp)
                    .fillMaxHeight()
                    .graphicsLayer {
                        val f = pagerProgressProvider().coerceIn(0f, 1f)
                        translationX = f * pillWidthPx
                        scaleX = 1.0f + 0.08f * sin(PI.toFloat() * f)
                        scaleY = 1.0f - 0.03f * sin(PI.toFloat() * f)
                        transformOrigin = TransformOrigin(0.5f, 0.5f)
                    }
                    .clip(selectorShape)
                    .background(lensBrush)
                    .then(
                        when {
                            usePixelChrome -> {
                                Modifier
                                    .border(1.25.dp, Color(0xFFF2BA5A), selectorShape)
                                    .drawWithContent {
                                        drawContent()
                                        drawRect(
                                            color = Color(0x55FFF4DC),
                                            topLeft = Offset(3.dp.toPx(), 1.5.dp.toPx()),
                                            size = Size((size.width - 6.dp.toPx()).coerceAtLeast(0f), 1.dp.toPx())
                                        )
                                    }
                            }
                            surfaces.useThickMoldedGlass -> {
                                Modifier.border(
                                    width = 0.75.dp,
                                    color = if (surfaces.isLightGlass) Color(0xCCFFFFFF) else Color(0x52FFFFFF),
                                    shape = PillShape
                                )
                            }
                            else -> Modifier
                        }
                    )
            )

            Row(modifier = Modifier.fillMaxSize()) {
                TabOption(
                    label = if (usePixelChrome) "REMAINING" else "Remaining",
                    count = remainingCount,
                    isSelected = selectedIndex == 0,
                    onClick = { onSelectTab(0) },
                    modifier = Modifier
                        .weight(1f)
                        .fillMaxHeight()
                )
                TabOption(
                    label = if (usePixelChrome) "ALL APPS" else "All Apps",
                    count = allCount,
                    isSelected = selectedIndex == 1,
                    onClick = { onSelectTab(1) },
                    modifier = Modifier
                        .weight(1f)
                        .fillMaxHeight()
                )
            }
        }
    }

    Box(
        modifier = modifier.height(48.dp),
        contentAlignment = Alignment.Center
    ) {
        if (usePixelChrome) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(vertical = 2.dp)
                    .clip(PixelDeckShape)
                    .background(Color(0xFF090E1D))
                    .border(1.5.dp, Color(0xFF070A14), PixelDeckShape)
                    .padding(1.dp)
                    .border(1.dp, Color(0x42A8BEF5), PixelDeckShape)
            ) {
                innerSwitcherContent()
            }
        } else if (surfaces.useThickMoldedGlass) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(vertical = 2.dp)
                    .thickMoldedGlass(
                        cornerRadius = 999.dp,
                        frostLevel = 1f,
                        isLight = surfaces.isLightGlass,
                        subtle = true,
                        useBackdropRefraction = true
                    )
                    .clip(PillShape)
            ) {
                innerSwitcherContent()
            }
        } else {
            LiquidGlassSurface(
                backdropLayer = backdropLayer,
                backdropCoordsProvider = backdropCoordsProvider,
                shape = PillShape,
                blurRadius = 18.dp,
                refractionScale = 1.04f,
                backdropTrigger = backdropTrigger,
                tintColor = surfaces.drawerTabTint,
                rimTopLeft = Color(0x52FFFFFF),
                rimMid = Color(0x14FFFFFF),
                rimBottomRight = Color(0x32FFFFFF),
                showInnerMeniscus = false,
                modifier = Modifier
                    .fillMaxSize()
                    .padding(vertical = 2.dp)
            ) {
                innerSwitcherContent()
            }
        }
    }
}

@Composable
private fun TabOption(
    label: String,
    count: Int,
    isSelected: Boolean,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val surfaces = LocalLauncherTheme.current.surfaces
    val usePixelChrome = surfaces.usePixelChrome
    val weight = if (isSelected) 1f else 0f
    val inkColor = when {
        usePixelChrome -> if (isSelected) Color(0xFFFFD98A) else Color(0xFF8E9DC7)
        surfaces.useThickMoldedGlass -> lerp(surfaces.drawerTextSecondary, surfaces.drawerTextPrimary, weight)
        else -> lerp(Color(0x80FFFFFF), Color(0xFFF5F5F7), weight)
    }
    val countColor = when {
        usePixelChrome -> if (isSelected) Color(0xFFFFF4DC) else Color(0xFF9AA8CC)
        surfaces.useThickMoldedGlass -> lerp(
            surfaces.drawerTextSecondary.copy(alpha = 0.72f),
            surfaces.drawerTextPrimary.copy(alpha = 0.78f),
            weight
        )
        else -> lerp(Color(0x47FFFFFF), Color(0xB3F2F2F5), weight)
    }
    val interactionSource = remember { MutableInteractionSource() }

    Row(
        modifier = modifier
            .clip(if (usePixelChrome) PixelKeycapShape else PillShape)
            .semantics { selected = isSelected }
            .clickable(
                interactionSource = interactionSource,
                indication = null,
                role = Role.Tab,
                onClick = onClick
            )
            .padding(horizontal = if (usePixelChrome) 6.dp else 10.dp),
        horizontalArrangement = Arrangement.spacedBy(if (usePixelChrome) 5.dp else 6.dp, Alignment.CenterHorizontally),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Text(
            text = label,
            color = inkColor,
            fontFamily = if (usePixelChrome) PixelCityFontFamily else null,
            fontSize = if (usePixelChrome) 10.5.sp else 13.5.sp,
            fontWeight = if (usePixelChrome) FontWeight.Normal else FontWeight.SemiBold,
            letterSpacing = if (usePixelChrome) 0.sp else (-0.15).sp,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
        if (usePixelChrome) {
            Box(
                modifier = Modifier
                    .clip(PixelCountShape)
                    .background(Color(0xFF0B1124))
                    .border(
                        width = 1.dp,
                        color = if (isSelected) Color(0xFFF2BA5A) else Color(0x38A8BEF5),
                        shape = PixelCountShape
                    )
                    .padding(horizontal = 4.dp, vertical = 1.dp),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = count.toString(),
                    color = countColor,
                    style = TextStyle(
                        fontFamily = PixelCityFontFamily,
                        fontSize = 9.5.sp,
                        fontWeight = FontWeight.Normal,
                        fontFeatureSettings = "tnum"
                    ),
                    maxLines = 1
                )
            }
        } else {
            Text(
                text = count.toString(),
                color = countColor,
                style = TextStyle(
                    fontSize = 11.sp,
                    fontWeight = FontWeight.Medium,
                    fontFeatureSettings = "tnum"
                ),
                maxLines = 1
            )
        }
    }
}
