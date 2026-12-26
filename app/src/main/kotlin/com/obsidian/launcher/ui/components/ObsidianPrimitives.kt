package com.obsidian.launcher.ui.components

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.MutableFloatState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawWithCache
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.BlendMode
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.CompositingStrategy
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.layer.GraphicsLayer
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.LayoutCoordinates
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.obsidian.launcher.ui.components.thickMoldedGlass
import com.obsidian.launcher.ui.glass.GlassColors
import com.obsidian.launcher.ui.glass.LauncherIcons
import com.obsidian.launcher.ui.glass.LiquidGlassSurface
import com.obsidian.launcher.ui.theme.LocalLauncherTheme
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityFontFamily

/**
 * Non-snapshot bounds holder updated during positioning without triggering recomposition.
 */
class RectHolder(var rect: Rect = Rect.Zero)

/**
 * Smoothly settles an external overlay blur/scrim progress state back to `0f` when dismissed.
 */
@Composable
fun rememberOverlayProgressDecay(
    isClosed: Boolean,
    progress: MutableFloatState,
    durationMs: Int = 140
) {
    LaunchedEffect(isClosed) {
        if (isClosed && progress.floatValue > 0.005f) {
            Animatable(progress.floatValue).animateTo(
                targetValue = 0f,
                animationSpec = tween(durationMillis = durationMs, easing = FastOutSlowInEasing)
            ) {
                progress.floatValue = value
            }
            progress.floatValue = 0f
        }
    }
}

/**
 * Optical vertical top/bottom dissolve for scrollable lists, caching the gradient shader
 * inside [drawWithCache] to avoid per-frame allocations at 120Hz.
 */
fun Modifier.opticalEdgeFade(
    topZeroDp: Dp,
    topFullDp: Dp,
    bottomFullInsetDp: Dp = 34.dp,
    bottomZeroInsetDp: Dp = 6.dp,
    enabled: Boolean = true
): Modifier = if (!enabled) {
    this
} else {
    this
        .graphicsLayer { compositingStrategy = CompositingStrategy.Offscreen }
        .drawWithCache {
            val h = size.height.coerceAtLeast(1f)
            val topZeroPx = topZeroDp.toPx()
            val topFullPx = topFullDp.toPx()
            val botZeroPx = (h - bottomZeroInsetDp.toPx()).coerceAtLeast(topFullPx + 2f)
            val botFullPx = (botZeroPx - (bottomFullInsetDp - bottomZeroInsetDp).toPx().coerceAtLeast(1f))
                .coerceAtLeast(topFullPx + 1f)

            val brush = Brush.verticalGradient(
                0.0f to Color.Transparent,
                (topZeroPx / h).coerceIn(0.001f, 0.45f) to Color.Transparent,
                (topFullPx / h).coerceIn(0.002f, 0.48f) to Color.Black,
                (botFullPx / h).coerceIn(0.50f, 0.997f) to Color.Black,
                (botZeroPx / h).coerceIn(0.51f, 0.999f) to Color.Transparent,
                1.0f to Color.Transparent
            )
            onDrawWithContent {
                drawContent()
                drawRect(brush = brush, blendMode = BlendMode.DstIn)
            }
        }
}

/**
 * Unified frosted obsidian surface with diagonal Fresnel rim and subtle translucent body.
 */
@Composable
fun ObsidianGlassCard(
    shape: Shape = RoundedCornerShape(LocalLauncherTheme.current.surfaces.glassCornerRadius),
    modifier: Modifier = Modifier,
    topColor: Color = LocalLauncherTheme.current.surfaces.glassTopColor,
    bottomColor: Color = LocalLauncherTheme.current.surfaces.glassBottomColor,
    rimTop: Color = LocalLauncherTheme.current.surfaces.glassRimTop,
    rimMid: Color = LocalLauncherTheme.current.surfaces.glassRimMid,
    rimBottom: Color = LocalLauncherTheme.current.surfaces.glassRimBottom,
    borderWidth: Dp = LocalLauncherTheme.current.surfaces.glassBorderWidth,
    contentAlignment: Alignment = Alignment.TopStart,
    content: @Composable BoxScope.() -> Unit
) {
    val fillBrush = remember(topColor, bottomColor) {
        Brush.verticalGradient(listOf(topColor, bottomColor))
    }
    val rimBrush = remember(rimTop, rimMid, rimBottom) {
        Brush.linearGradient(
            0.00f to rimTop,
            0.45f to rimMid,
            1.00f to rimBottom
        )
    }
    Box(
        modifier = modifier
            .clip(shape)
            .background(fillBrush)
            .border(
                width = borderWidth,
                brush = rimBrush,
                shape = shape
            ),
        contentAlignment = contentAlignment,
        content = content
    )
}

/**
 * Shared accessible `48.dp` touch-target circular icon button with a frosted glass body
 * and spring press feedback.
 */
@Composable
fun ObsidianCircleIconButton(
    contentDescription: String,
    icon: ImageVector,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    visualSize: Dp = 40.dp,
    iconSize: Dp = 18.dp,
    tint: Color = Color(0xE6F4F4F5),
    topColor: Color = Color(0x28FFFFFF),
    bottomColor: Color = Color(0x18FFFFFF),
    rimTop: Color = Color(0x47FFFFFF),
    rimMid: Color = Color(0x14FFFFFF),
    rimBottom: Color = Color(0x28FFFFFF),
    backdropLayer: GraphicsLayer? = null,
    backdropCoordsProvider: () -> LayoutCoordinates? = { null },
    backdropTrigger: () -> Int = { 0 }
) {
    val surfaces = LocalLauncherTheme.current.surfaces
    val interactionSource = remember { MutableInteractionSource() }
    val isPressed by interactionSource.collectIsPressedAsState()
    val scale by animateFloatAsState(
        targetValue = if (isPressed) 0.90f else 1f,
        animationSpec = spring(dampingRatio = 0.78f, stiffness = 620f),
        label = "obsidianCircleBtnScale"
    )

    Box(
        modifier = modifier
            .size(48.dp)
            .clip(if (surfaces.usePixelChrome) RoundedCornerShape(8.dp) else CircleShape)
            .clickable(
                interactionSource = interactionSource,
                indication = null,
                role = Role.Button,
                onClickLabel = contentDescription,
                onClick = onClick
            ),
        contentAlignment = Alignment.Center
    ) {
        if (surfaces.usePixelChrome) {
            val keycapShape = remember { RoundedCornerShape(8.dp) }
            val keycapFill = remember {
                Brush.verticalGradient(listOf(Color(0xFF111932), Color(0xFF0B1022)))
            }
            val innerBorder = if (isPressed) Color(0xFFF2BA5A) else Color(0x4EA8BEF5)
            val iconTint = if (isPressed) Color(0xFFF2BA5A) else tint
            Box(
                modifier = Modifier
                    .size(visualSize)
                    .graphicsLayer {
                        scaleX = scale
                        scaleY = scale
                    }
                    .clip(keycapShape)
                    .background(keycapFill)
                    .border(1.5.dp, Color(0xFF070A14), keycapShape)
                    .padding(1.dp)
                    .border(1.dp, innerBorder, keycapShape),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = icon,
                    contentDescription = null,
                    tint = iconTint,
                    modifier = Modifier.size(iconSize)
                )
            }
        } else if (backdropLayer != null && surfaces.useThickMoldedGlass) {
            Box(
                modifier = Modifier
                    .size(visualSize)
                    .graphicsLayer {
                        scaleX = scale
                        scaleY = scale
                    }
                    .thickMoldedGlass(
                        cornerRadius = 999.dp,
                        frostLevel = 1f,
                        isLight = surfaces.isLightGlass,
                        subtle = true,
                        useBackdropRefraction = true
                    )
                    .clip(CircleShape),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = icon,
                    contentDescription = null,
                    tint = tint,
                    modifier = Modifier.size(iconSize)
                )
            }
        } else if (backdropLayer != null) {
            LiquidGlassSurface(
                backdropLayer = backdropLayer,
                backdropCoordsProvider = backdropCoordsProvider,
                shape = CircleShape,
                blurRadius = 16.dp,
                refractionScale = 1.04f,
                backdropTrigger = backdropTrigger,
                tintColor = Color(0x32121216),
                rimTopLeft = Color(0x62FFFFFF),
                rimMid = Color(0x16FFFFFF),
                rimBottomRight = Color(0x3EFFFFFF),
                modifier = Modifier
                    .size(visualSize)
                    .graphicsLayer {
                        scaleX = scale
                        scaleY = scale
                    }
            ) {
                Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                    Icon(
                        imageVector = icon,
                        contentDescription = null,
                        tint = tint,
                        modifier = Modifier.size(iconSize)
                    )
                }
            }
        } else {
            ObsidianGlassCard(
                shape = CircleShape,
                topColor = topColor,
                bottomColor = bottomColor,
                rimTop = rimTop,
                rimMid = rimMid,
                rimBottom = rimBottom,
                modifier = Modifier
                    .size(visualSize)
                    .graphicsLayer {
                        scaleX = scale
                        scaleY = scale
                    },
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = icon,
                    contentDescription = null,
                    tint = tint,
                    modifier = Modifier.size(iconSize)
                )
            }
        }
    }
}

/**
 * Shared monochrome frosted pill chip for toolbars, resize actions, badges, and empty-state CTAs.
 */
@Composable
fun ObsidianPillChip(
    label: String,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    accent: Boolean = false,
    danger: Boolean = false,
    neutralBg: Color = Color(0x1CFFFFFF),
    neutralBorder: Color? = null,
    neutralFg: Color? = null,
    onClick: (() -> Unit)? = null
) {
    val theme = LocalLauncherTheme.current
    val palette = theme.palette
    val usePixelChrome = theme.surfaces.usePixelChrome
    val bg = when {
        danger -> palette.danger.copy(alpha = 0.22f)
        accent -> palette.accentSoft
        else -> neutralBg
    }
    val border = when {
        danger -> palette.danger
        accent -> palette.accentBorder
        else -> neutralBorder ?: palette.specularSide
    }
    val fg = when {
        !enabled -> (neutralFg ?: palette.textSecondary).copy(alpha = 0.45f)
        danger -> palette.danger
        accent -> neutralFg ?: palette.textPrimary
        else -> neutralFg ?: palette.textPrimary
    }
    val pillShape = remember(usePixelChrome) { RoundedCornerShape(if (usePixelChrome) 6.dp else 999.dp) }
    Box(
        modifier = modifier
            .clip(pillShape)
            .background(bg)
            .border(1.dp, border, pillShape)
            .then(
                if (onClick != null) {
                    Modifier.clickable(enabled = enabled, role = Role.Button, onClick = onClick)
                } else {
                    Modifier
                }
            )
            .padding(horizontal = 11.dp, vertical = 6.dp),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = label,
            color = fg,
            fontSize = 12.sp,
            fontWeight = FontWeight.SemiBold,
            style = TextStyle(fontFeatureSettings = "tnum")
        )
    }
}

/**
 * Shared search input pill supporting either live refracted [LiquidGlassSurface] (Drawer)
 * or standalone frosted glass card (Widget Picker).
 */
@Composable
fun ObsidianSearchPill(
    query: String,
    placeholder: String,
    onQueryChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    onSubmit: () -> Unit = {},
    height: Dp = 50.dp,
    backdropLayer: GraphicsLayer? = null,
    backdropCoordsProvider: () -> LayoutCoordinates? = { null },
    backdropTrigger: () -> Int = { 0 }
) {
    val theme = LocalLauncherTheme.current
    val surfaces = theme.surfaces
    val palette = theme.palette
    val pillShape = RoundedCornerShape(999.dp)
    var isFocused by remember { mutableStateOf(false) }

    val useThickGlass = surfaces.useThickMoldedGlass
    val usePixelChrome = surfaces.usePixelChrome
    val searchIconTint = when {
        isFocused -> palette.accent
        useThickGlass -> surfaces.drawerTextSecondary
        else -> Color(0x99FFFFFF)
    }
    val placeholderTint = when {
        usePixelChrome -> Color(0xFF7E8FB8)
        useThickGlass -> surfaces.drawerTextSecondary.copy(alpha = 0.78f)
        else -> Color(0x78FFFFFF)
    }
    val inputTextColor = when {
        usePixelChrome -> Color(0xFFF4ECD8)
        useThickGlass -> surfaces.drawerTextPrimary
        else -> palette.textPrimary
    }
    val clearChipBg = if (useThickGlass && surfaces.isLightGlass) Color(0x1E18181B) else Color(0x2EFFFFFF)
    val clearIconTint = if (useThickGlass) surfaces.drawerTextPrimary else Color(0xE6FFFFFF)

    val innerContent: @Composable BoxScope.() -> Unit = {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(horizontal = if (usePixelChrome) 14.dp else 18.dp),
            contentAlignment = Alignment.CenterStart
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically
            ) {
                if (usePixelChrome) {
                    Text(
                        text = ">",
                        color = Color(0xFFF2BA5A),
                        fontFamily = PixelCityFontFamily,
                        fontSize = 14.sp,
                        fontWeight = FontWeight.Bold
                    )
                } else {
                    Icon(
                        imageVector = LauncherIcons.Search,
                        contentDescription = null,
                        tint = searchIconTint,
                        modifier = Modifier.size(18.dp)
                    )
                }
                Spacer(modifier = Modifier.width(10.dp))
                Box(modifier = Modifier.weight(1f)) {
                    if (query.isEmpty()) {
                        Text(
                            text = if (usePixelChrome) placeholder.uppercase() else placeholder,
                            color = placeholderTint,
                            fontFamily = if (usePixelChrome) PixelCityFontFamily else null,
                            fontSize = if (usePixelChrome) 11.sp else 15.sp,
                            maxLines = 1
                        )
                    }
                    BasicTextField(
                        value = query,
                        onValueChange = onQueryChange,
                        singleLine = true,
                        textStyle = TextStyle(
                            color = inputTextColor,
                            fontSize = if (usePixelChrome) 14.sp else 15.sp,
                            fontWeight = FontWeight.Normal
                        ),
                        cursorBrush = SolidColor(palette.accent),
                        keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
                        keyboardActions = KeyboardActions(onSearch = { onSubmit() }),
                        modifier = Modifier
                            .fillMaxWidth()
                            .onFocusChanged { isFocused = it.isFocused }
                    )
                }
                if (query.isNotEmpty()) {
                    val clearShape = remember(usePixelChrome) {
                        if (usePixelChrome) RoundedCornerShape(4.dp) else CircleShape
                    }
                    Box(
                        modifier = Modifier
                            .size(36.dp)
                            .clip(clearShape)
                            .clickable(role = Role.Button, onClickLabel = "Clear search") {
                                onQueryChange("")
                            },
                        contentAlignment = Alignment.Center
                    ) {
                        Box(
                            modifier = Modifier
                                .size(22.dp)
                                .clip(clearShape)
                                .background(if (usePixelChrome) Color(0xFF1D294D) else clearChipBg)
                                .then(
                                    if (usePixelChrome) Modifier.border(1.dp, Color(0xFFF2BA5A), clearShape) else Modifier
                                ),
                            contentAlignment = Alignment.Center
                        ) {
                            Icon(
                                imageVector = LauncherIcons.Close,
                                contentDescription = null,
                                tint = if (usePixelChrome) Color(0xFFFFD98A) else clearIconTint,
                                modifier = Modifier.size(12.dp)
                            )
                        }
                    }
                }
            }
        }
    }

    if (usePixelChrome) {
        val barShape = remember { RoundedCornerShape(8.dp) }
        val innerBorderColor = if (isFocused) Color(0xFFF2BA5A) else Color(0x48A8BEF5)
        Box(
            modifier = modifier
                .height(height)
                .clip(barShape)
                .background(Color(0xFF090E1E))
                .border(1.5.dp, Color(0xFF070A14), barShape)
                .padding(1.dp)
                .border(1.2.dp, innerBorderColor, barShape),
            content = innerContent
        )
    } else if (backdropLayer != null && useThickGlass) {
        Box(
            modifier = modifier
                .height(height)
                .thickMoldedGlass(
                    cornerRadius = 999.dp,
                    frostLevel = 1f,
                    isLight = surfaces.isLightGlass,
                    subtle = true,
                    useBackdropRefraction = true
                )
                .then(
                    if (isFocused) Modifier.border(1.dp, palette.accentBorder, pillShape) else Modifier
                )
                .clip(pillShape),
            content = innerContent
        )
    } else if (backdropLayer != null) {
        LiquidGlassSurface(
            backdropLayer = backdropLayer,
            backdropCoordsProvider = backdropCoordsProvider,
            shape = pillShape,
            blurRadius = 18.dp,
            refractionScale = 1.04f,
            backdropTrigger = backdropTrigger,
            tintColor = if (isFocused) surfaces.drawerSearchFocusedTint else surfaces.drawerSearchTint,
            rimTopLeft = if (isFocused) Color(0x8CFFFFFF) else Color(0x64FFFFFF),
            rimMid = if (isFocused) Color(0x2AFFFFFF) else Color(0x18FFFFFF),
            rimBottomRight = if (isFocused) Color(0x52FFFFFF) else Color(0x42FFFFFF),
            showInnerMeniscus = false,
            modifier = modifier.height(height),
            content = innerContent
        )
    } else {
        ObsidianGlassCard(
            shape = pillShape,
            topColor = Color(0x22FFFFFF),
            bottomColor = Color(0x18FFFFFF),
            rimTop = if (isFocused) Color(0x70FFFFFF) else Color(0x3DFFFFFF),
            rimMid = Color(0x14FFFFFF),
            rimBottom = if (isFocused) Color(0x44FFFFFF) else Color(0x24FFFFFF),
            modifier = modifier.height(height),
            content = innerContent
        )
    }
}
