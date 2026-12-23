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
import com.obsidian.launcher.ui.glass.GlassColors
import com.obsidian.launcher.ui.glass.LauncherIcons
import com.obsidian.launcher.ui.glass.LiquidGlassSurface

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

private val DefaultGlassTopBg = Color(0x9E1E1E22)
private val DefaultGlassBottomBg = Color(0x8C121215)
private val DefaultGlassRimTop = Color(0x52FFFFFF)
private val DefaultGlassRimMid = Color(0x14FFFFFF)
private val DefaultGlassRimBottom = Color(0x2EFFFFFF)

/**
 * Unified frosted obsidian surface with diagonal Fresnel rim and subtle translucent body.
 */
@Composable
fun ObsidianGlassCard(
    shape: Shape = RoundedCornerShape(22.dp),
    modifier: Modifier = Modifier,
    topColor: Color = DefaultGlassTopBg,
    bottomColor: Color = DefaultGlassBottomBg,
    rimTop: Color = DefaultGlassRimTop,
    rimMid: Color = DefaultGlassRimMid,
    rimBottom: Color = DefaultGlassRimBottom,
    borderWidth: Dp = 0.85.dp,
    contentAlignment: Alignment = Alignment.TopStart,
    content: @Composable BoxScope.() -> Unit
) {
    Box(
        modifier = modifier
            .clip(shape)
            .background(Brush.verticalGradient(listOf(topColor, bottomColor)))
            .border(
                width = borderWidth,
                brush = Brush.linearGradient(
                    0.00f to rimTop,
                    0.45f to rimMid,
                    1.00f to rimBottom
                ),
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
    backdropLayer: GraphicsLayer? = null,
    backdropCoordsProvider: () -> LayoutCoordinates? = { null },
    backdropTrigger: () -> Int = { 0 }
) {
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
            .clip(CircleShape)
            .clickable(
                interactionSource = interactionSource,
                indication = null,
                role = Role.Button,
                onClickLabel = contentDescription,
                onClick = onClick
            ),
        contentAlignment = Alignment.Center
    ) {
        if (backdropLayer != null) {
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
                topColor = Color(0x28FFFFFF),
                bottomColor = Color(0x18FFFFFF),
                rimTop = Color(0x47FFFFFF),
                rimMid = Color(0x14FFFFFF),
                rimBottom = Color(0x28FFFFFF),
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
    onClick: (() -> Unit)? = null
) {
    val bg = when {
        danger -> GlassColors.Danger.copy(alpha = 0.22f)
        accent -> GlassColors.AccentInteractiveSoft
        else -> Color(0x1CFFFFFF)
    }
    val border = when {
        danger -> GlassColors.Danger
        accent -> GlassColors.AccentInteractiveBorder
        else -> GlassColors.SpecularSide
    }
    val fg = when {
        !enabled -> GlassColors.TextSecondary.copy(alpha = 0.45f)
        danger -> GlassColors.Danger
        accent -> GlassColors.AccentInteractiveText
        else -> GlassColors.TextPrimary
    }
    val pillShape = RoundedCornerShape(999.dp)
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
    val pillShape = RoundedCornerShape(999.dp)
    var isFocused by remember { mutableStateOf(false) }

    val innerContent: @Composable BoxScope.() -> Unit = {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(horizontal = 18.dp),
            contentAlignment = Alignment.CenterStart
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Icon(
                    imageVector = LauncherIcons.Search,
                    contentDescription = null,
                    tint = if (isFocused) Color(0xFFF2F2F5) else Color(0x99FFFFFF),
                    modifier = Modifier.size(18.dp)
                )
                Spacer(modifier = Modifier.width(10.dp))
                Box(modifier = Modifier.weight(1f)) {
                    if (query.isEmpty()) {
                        Text(
                            text = placeholder,
                            color = Color(0x78FFFFFF),
                            fontSize = 15.sp,
                            maxLines = 1
                        )
                    }
                    BasicTextField(
                        value = query,
                        onValueChange = onQueryChange,
                        singleLine = true,
                        textStyle = TextStyle(
                            color = GlassColors.TextPrimary,
                            fontSize = 15.sp,
                            fontWeight = FontWeight.Normal
                        ),
                        cursorBrush = SolidColor(GlassColors.Accent),
                        keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
                        keyboardActions = KeyboardActions(onSearch = { onSubmit() }),
                        modifier = Modifier
                            .fillMaxWidth()
                            .onFocusChanged { isFocused = it.isFocused }
                    )
                }
                if (query.isNotEmpty()) {
                    Box(
                        modifier = Modifier
                            .size(36.dp)
                            .clip(CircleShape)
                            .clickable(role = Role.Button, onClickLabel = "Clear search") {
                                onQueryChange("")
                            },
                        contentAlignment = Alignment.Center
                    ) {
                        Box(
                            modifier = Modifier
                                .size(22.dp)
                                .clip(CircleShape)
                                .background(Color(0x2EFFFFFF)),
                            contentAlignment = Alignment.Center
                        ) {
                            Icon(
                                imageVector = LauncherIcons.Close,
                                contentDescription = null,
                                tint = Color(0xE6FFFFFF),
                                modifier = Modifier.size(12.dp)
                            )
                        }
                    }
                }
            }
        }
    }

    if (backdropLayer != null) {
        LiquidGlassSurface(
            backdropLayer = backdropLayer,
            backdropCoordsProvider = backdropCoordsProvider,
            shape = pillShape,
            blurRadius = 18.dp,
            refractionScale = 1.04f,
            backdropTrigger = backdropTrigger,
            tintColor = if (isFocused) Color(0x4616161A) else Color(0x2E121216),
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
