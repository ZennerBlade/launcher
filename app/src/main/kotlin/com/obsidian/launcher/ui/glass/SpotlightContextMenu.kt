package com.obsidian.launcher.ui.glass

import androidx.activity.compose.BackHandler
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.asPaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBars
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.MutableFloatState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shadow
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.layer.GraphicsLayer
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.boundsInRoot
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp
import androidx.compose.ui.util.lerp
import kotlinx.coroutines.launch
import kotlin.math.roundToInt

private val DestructiveCrimson = GlassColors.Danger
private val NeutralActionText = GlassColors.TextPrimary
private val NeutralActionIcon = GlassColors.TextPrimary.copy(alpha = 0.88f)
private val MenuShape = RoundedCornerShape(22.dp)
private val RowShape = RoundedCornerShape(14.dp)
private val MenuTintBrush = Brush.verticalGradient(listOf(Color(0xA417171D), Color(0xB60F0F14)))
private val MenuSheenBrush = Brush.linearGradient(
    0.00f to Color(0x22FFFFFF),
    0.30f to Color(0x08FFFFFF),
    0.56f to Color(0x00FFFFFF),
    1.00f to Color(0x0EFFFFFF)
)
private val MenuLabelShadow = Shadow(color = Color(0x70000000), offset = Offset(0f, 1.5f), blurRadius = 4f)
private val MenuLabelStyle = TextStyle(shadow = MenuLabelShadow)
private val MenuRimStops = arrayOf(
    0.00f to Color(0xB0FFFFFF),
    0.36f to Color(0x24FFFFFF),
    0.68f to Color(0x18FFFFFF),
    1.00f to Color(0x72FFFFFF)
)

@Immutable
data class SpotlightMenuAction(
    val id: String,
    val label: String,
    val icon: ImageVector,
    val isDestructive: Boolean = false
)

/**
 * Shared Spotlight Context Menu across Home, Dock, Folders, Widgets, and App Drawer.
 * Defers spring progress into draw/graphicsLayer phases for crisp 120Hz settle with zero row recomposition.
 */
@Composable
fun SpotlightContextMenuOverlay(
    anchorBounds: Rect,
    actions: List<SpotlightMenuAction>,
    externalProgress: MutableFloatState? = null,
    anchorIsRootCoords: Boolean = true,
    scrimAlpha: Float = 0.46f,
    backdropLayer: GraphicsLayer? = null,
    backdropTrigger: () -> Int = { 0 },
    backdropBlurRadius: Dp = 16.dp,
    backdropOcclusionColor: Color = Color(0x8209090D),
    tintBrush: Brush = MenuTintBrush,
    onActionClick: (SpotlightMenuAction) -> Unit,
    onDismiss: () -> Unit,
    modifier: Modifier = Modifier,
    spotlightContent: @Composable BoxScope.() -> Unit
) {
    val density = LocalDensity.current
    val scope = rememberCoroutineScope()
    val statusBarTopPx = with(density) { WindowInsets.statusBars.asPaddingValues().calculateTopPadding().toPx() }
    val navBarBottomPx = with(density) { WindowInsets.navigationBars.asPaddingValues().calculateBottomPadding().toPx() }

    val anim = remember { Animatable(0f) }
    var isClosing by remember { mutableStateOf(false) }
    var overlayBounds by remember { mutableStateOf(Rect.Zero) }
    var popupSize by remember { mutableStateOf(IntSize.Zero) }

    fun dismissAnimated(afterDismiss: () -> Unit = onDismiss) {
        if (isClosing) return
        isClosing = true
        scope.launch {
            anim.animateTo(
                targetValue = 0f,
                animationSpec = tween(
                    durationMillis = 155,
                    easing = CubicBezierEasing(0.32f, 0f, 0.2f, 1f)
                )
            ) {
                externalProgress?.floatValue = value.coerceIn(0f, 1f)
            }
            externalProgress?.floatValue = 0f
            afterDismiss()
        }
    }

    LaunchedEffect(Unit) {
        isClosing = false
        anim.snapTo(0f)
        externalProgress?.floatValue = 0f
        anim.animateTo(1f, spring(dampingRatio = 0.80f, stiffness = 560f)) {
            externalProgress?.floatValue = value.coerceIn(0f, 1f)
        }
    }

    BackHandler(enabled = !isClosing) {
        dismissAnimated()
    }

    val localAnchor = if (anchorIsRootCoords && overlayBounds != Rect.Zero) {
        anchorBounds.translate(-overlayBounds.topLeft.x, -overlayBounds.topLeft.y)
    } else {
        anchorBounds
    }

    val firstDestructiveIndex = remember(actions) { actions.indexOfFirst { it.isDestructive } }
    val hasDestructiveDivider = firstDestructiveIndex > 0

    BoxWithConstraints(
        modifier = modifier
            .fillMaxSize()
            .onGloballyPositioned { coords ->
                val r = coords.boundsInRoot()
                if (overlayBounds != r) overlayBounds = r
            }
    ) {
        val hostW = with(density) { maxWidth.toPx() }
        val hostH = with(density) { maxHeight.toPx() }
        val menuWidthDp = 188.dp
        val menuWidthPx = with(density) { menuWidthDp.toPx() }
        val edgeMarginPx = with(density) { 16.dp.toPx() }
        val verticalSafeMarginPx = with(density) { 12.dp.toPx() }
        val gapPx = with(density) { 15.dp.toPx() }
        val estHeightDp = 12.dp + (44.dp * actions.size) + if (hasDestructiveDivider) 9.dp else 0.dp
        val menuHeightPx = if (popupSize.height > 0) {
            popupSize.height.toFloat()
        } else {
            with(density) { estHeightDp.toPx() }
        }

        val desiredX = when {
            localAnchor.center.x < hostW * 0.35f -> localAnchor.left
            localAnchor.center.x > hostW * 0.65f -> localAnchor.right - menuWidthPx
            else -> localAnchor.center.x - menuWidthPx * 0.5f
        }.coerceIn(edgeMarginPx, (hostW - menuWidthPx - edgeMarginPx).coerceAtLeast(edgeMarginPx))

        val minTopPx = statusBarTopPx + verticalSafeMarginPx
        val maxBottomPx = (hostH - navBarBottomPx - verticalSafeMarginPx).coerceAtLeast(minTopPx + 1f)
        val showAbove = (localAnchor.top - gapPx - menuHeightPx) >= minTopPx
        val desiredY = if (showAbove) {
            (localAnchor.top - gapPx - menuHeightPx).coerceAtLeast(minTopPx)
        } else {
            (localAnchor.bottom + gapPx).coerceAtMost((maxBottomPx - menuHeightPx).coerceAtLeast(minTopPx))
        }

        val pivotX = ((localAnchor.center.x - desiredX) / menuWidthPx.coerceAtLeast(1f))
            .coerceIn(0.15f, 0.85f)
        val pivotY = if (showAbove) 1f else 0f

        // 1. Dim scrim above blurred background (draw-phase alpha)
        val scrimInteraction = remember { MutableInteractionSource() }
        Box(
            modifier = Modifier
                .fillMaxSize()
                .drawBehind {
                    val fadeP = (anim.value / 0.68f).coerceIn(0f, 1f)
                    if (fadeP > 0.005f) {
                        drawRect(Color(0xFF050507).copy(alpha = scrimAlpha * fadeP))
                    }
                }
                .clickable(
                    interactionSource = scrimInteraction,
                    indication = null,
                    enabled = !isClosing,
                    onClick = { dismissAnimated() }
                )
        )

        // 2. Elevated, unblurred spotlight target at its exact resting bounds
        val targetLiftY = with(density) { (-2.dp).toPx() }
        val anchorWidthDp = with(density) { localAnchor.width.coerceAtLeast(1f).toDp() }
        val anchorHeightDp = with(density) { localAnchor.height.coerceAtLeast(1f).toDp() }
        Box(
            modifier = Modifier
                .offset { IntOffset(localAnchor.left.roundToInt(), localAnchor.top.roundToInt()) }
                .width(anchorWidthDp)
                .heightIn(min = anchorHeightDp)
                .graphicsLayer {
                    val p = anim.value
                    val s = lerp(1f, 1.07f, p)
                    scaleX = s
                    scaleY = s
                    translationY = targetLiftY * p
                },
            contentAlignment = Alignment.Center,
            content = spotlightContent
        )

        // 3. Compact headerless Liquid Glass action card with AGSL curved bevel refraction
        val cardInteraction = remember { MutableInteractionSource() }
        LiquidGlassSurface(
            backdropLayer = backdropLayer,
            shape = MenuShape,
            blurRadius = backdropBlurRadius,
            refractionScale = 1.05f,
            backdropTrigger = backdropTrigger,
            backdropSampleOffsetProvider = { Offset(desiredX, desiredY) },
            backdropOcclusionColor = backdropOcclusionColor,
            tintBrush = tintBrush,
            rimStops = MenuRimStops,
            rimWidth = 1.0.dp,
            innerSheenBrush = MenuSheenBrush,
            showInnerMeniscus = true,
            innerMeniscusColor = Color(0x42000000),
            innerMeniscusWidth = 1.1.dp,
            cornerRadius = 22.dp,
            bevelWidth = 20.dp,
            bevelRefractionStrength = 18.dp,
            saturationBoost = 1.22f,
            rimLightStrength = 1.05f,
            modifier = Modifier
                .offset { IntOffset(desiredX.roundToInt(), desiredY.roundToInt()) }
                .width(menuWidthDp)
                .onSizeChanged { popupSize = it }
                .graphicsLayer {
                    val p = anim.value
                    val fadeP = (p / 0.68f).coerceIn(0f, 1f)
                    transformOrigin = TransformOrigin(pivotX, pivotY)
                    val s = lerp(0.84f, 1f, p)
                    scaleX = s
                    scaleY = s
                    alpha = fadeP
                }
                .shadow(
                    elevation = 12.dp,
                    shape = MenuShape,
                    ambientColor = Color(0x88000000),
                    spotColor = Color(0x88000000)
                )
                .clickable(
                    interactionSource = cardInteraction,
                    indication = null,
                    onClick = {}
                )
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(6.dp)
            ) {
                actions.forEachIndexed { idx, action ->
                    if (idx == firstDestructiveIndex && idx > 0) {
                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(horizontal = 10.dp, vertical = 4.dp)
                                .height(1.dp)
                                .background(Color(0x1AFFFFFF))
                        )
                    }
                    val iconTint = if (action.isDestructive) DestructiveCrimson else NeutralActionIcon
                    val textColor = if (action.isDestructive) DestructiveCrimson else NeutralActionText
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .heightIn(min = 44.dp)
                            .clip(RowShape)
                            .clickable(
                                enabled = !isClosing,
                                role = Role.Button,
                                onClick = {
                                    isClosing = true
                                    onActionClick(action)
                                }
                            )
                            .padding(horizontal = 12.dp, vertical = 10.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Icon(
                            imageVector = action.icon,
                            contentDescription = null,
                            tint = iconTint,
                            modifier = Modifier.size(18.dp)
                        )
                        Spacer(modifier = Modifier.width(12.dp))
                        Text(
                            text = action.label,
                            color = textColor,
                            fontSize = 14.sp,
                            fontWeight = FontWeight.Medium,
                            letterSpacing = (-0.01).em,
                            style = MenuLabelStyle,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                    }
                }
            }
        }
    }
}
