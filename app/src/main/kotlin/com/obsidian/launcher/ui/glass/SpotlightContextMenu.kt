package com.obsidian.launcher.ui.glass

import android.os.SystemClock
import android.view.HapticFeedbackConstants
import androidx.activity.compose.BackHandler
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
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
import androidx.compose.runtime.rememberUpdatedState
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
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.Shadow
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.input.pointer.util.VelocityTracker
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.layer.GraphicsLayer
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.LayoutCoordinates
import androidx.compose.ui.layout.boundsInRoot
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.platform.LocalViewConfiguration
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
import com.obsidian.launcher.ui.theme.LocalLauncherTheme
import kotlinx.coroutines.launch
import kotlin.math.abs
import kotlin.math.roundToInt

private val MenuLabelShadow = Shadow(color = Color(0x70000000), offset = Offset(0f, 1.5f), blurRadius = 4f)
private val MenuLabelStyle = TextStyle(shadow = MenuLabelShadow)

private class CoordsRef(var value: LayoutCoordinates? = null)

@Immutable
data class SpotlightMenuAction(
    val id: String,
    val label: String,
    val icon: ImageVector,
    val isDestructive: Boolean = false
)

@Immutable
data class SpotlightShortcutItem(
    val id: String,
    val label: String,
    val packageName: String,
    val className: String,
    val userSerial: Long,
    val iconBitmap: ImageBitmap?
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
    scrimAlpha: Float = LocalLauncherTheme.current.surfaces.menuScrimAlpha,
    backdropLayer: GraphicsLayer? = null,
    backdropTrigger: () -> Int = { 0 },
    backdropBlurRadius: Dp = LocalLauncherTheme.current.optics.menuBlurRadius,
    backdropOcclusionColor: Color = LocalLauncherTheme.current.surfaces.menuOcclusionColor,
    tintBrush: Brush? = null,
    shortcuts: List<SpotlightShortcutItem> = emptyList(),
    shortcutPermissionPrompt: (() -> Unit)? = null,
    onShortcutClick: (SpotlightShortcutItem) -> Unit = {},
    onPinShortcutClick: (SpotlightShortcutItem) -> Unit = {},
    onStartShortcutDrag: ((SpotlightShortcutItem, Offset) -> Unit)? = null,
    onShortcutDragMove: ((Offset, Float) -> Unit)? = null,
    onShortcutDragEnd: (() -> Unit)? = null,
    onShortcutDragCancel: (() -> Unit)? = null,
    onActionClick: (SpotlightMenuAction) -> Unit,
    onDismiss: () -> Unit,
    modifier: Modifier = Modifier,
    spotlightContent: @Composable BoxScope.() -> Unit
) {
    val theme = LocalLauncherTheme.current
    val palette = theme.palette
    val surfaces = theme.surfaces
    val optics = theme.optics
    val destructiveCrimson = palette.danger
    val neutralActionText = palette.textPrimary
    val neutralActionIcon = palette.textPrimary.copy(alpha = 0.88f)
    val menuShape = remember(surfaces.menuCornerRadius) { RoundedCornerShape(surfaces.menuCornerRadius) }
    val rowShape = remember(surfaces.menuRowCornerRadius) { RoundedCornerShape(surfaces.menuRowCornerRadius) }
    val resolvedTintBrush = tintBrush ?: remember(surfaces.menuTintTop, surfaces.menuTintBottom) {
        Brush.verticalGradient(listOf(surfaces.menuTintTop, surfaces.menuTintBottom))
    }
    val menuSheenBrush = remember(surfaces.menuSheenStops) {
        Brush.linearGradient(*surfaces.menuSheenStops.toTypedArray())
    }
    val menuRimStops = remember(surfaces.menuRimStops) { surfaces.menuRimStops.toTypedArray() }
    val density = LocalDensity.current
    val view = LocalView.current
    val viewConfig = LocalViewConfiguration.current
    val scope = rememberCoroutineScope()
    val statusBarTopPx = with(density) { WindowInsets.statusBars.asPaddingValues().calculateTopPadding().toPx() }
    val navBarBottomPx = with(density) { WindowInsets.navigationBars.asPaddingValues().calculateBottomPadding().toPx() }

    val anim = remember { Animatable(0f) }
    var isClosing by remember { mutableStateOf(false) }
    var draggingShortcut by remember { mutableStateOf(false) }
    var overlayBounds by remember { mutableStateOf(Rect.Zero) }
    var popupSize by remember { mutableStateOf(IntSize.Zero) }
    val curStartShortcutDrag by rememberUpdatedState(onStartShortcutDrag)
    val curShortcutDragMove by rememberUpdatedState(onShortcutDragMove)
    val curShortcutDragEnd by rememberUpdatedState(onShortcutDragEnd)
    val curShortcutDragCancel by rememberUpdatedState(onShortcutDragCancel)
    val curShortcutClick by rememberUpdatedState(onShortcutClick)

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
        val menuWidthDp = if (shortcuts.isNotEmpty() || shortcutPermissionPrompt != null) 224.dp else 188.dp
        val menuWidthPx = with(density) { menuWidthDp.toPx() }
        val edgeMarginPx = with(density) { 16.dp.toPx() }
        val verticalSafeMarginPx = with(density) { 12.dp.toPx() }
        val gapPx = with(density) { 15.dp.toPx() }
        val shortcutsHeightDp = when {
            shortcuts.isNotEmpty() -> (42.dp * shortcuts.size) + 9.dp
            shortcutPermissionPrompt != null -> 58.dp
            else -> 0.dp
        }
        val estHeightDp = 12.dp + shortcutsHeightDp + (44.dp * actions.size) + if (hasDestructiveDivider) 9.dp else 0.dp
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

        // 1. Dim scrim above blurred background (draw-phase alpha; NEVER toggle clickable structurally)
        val scrimInteraction = remember { MutableInteractionSource() }
        Box(
            modifier = Modifier
                .fillMaxSize()
                .drawBehind {
                    if (draggingShortcut) return@drawBehind
                    val fadeP = (anim.value / 0.68f).coerceIn(0f, 1f)
                    if (fadeP > 0.005f) {
                        drawRect(Color(0xFF050507).copy(alpha = scrimAlpha * fadeP))
                    }
                }
                .clickable(
                    interactionSource = scrimInteraction,
                    indication = null,
                    enabled = !isClosing && !draggingShortcut,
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
                    alpha = if (draggingShortcut) 0f else 1f
                },
            contentAlignment = Alignment.Center,
            content = spotlightContent
        )

        // 3. Compact headerless Liquid Glass action card with AGSL curved bevel refraction
        val cardInteraction = remember { MutableInteractionSource() }
        LiquidGlassSurface(
            backdropLayer = backdropLayer,
            shape = menuShape,
            blurRadius = backdropBlurRadius,
            refractionScale = 1.05f,
            backdropTrigger = backdropTrigger,
            backdropSampleOffsetProvider = { Offset(desiredX, desiredY) },
            backdropOcclusionColor = backdropOcclusionColor,
            tintBrush = resolvedTintBrush,
            rimStops = menuRimStops,
            rimWidth = 1.0.dp,
            innerSheenBrush = menuSheenBrush,
            showInnerMeniscus = true,
            innerMeniscusColor = Color(0x42000000),
            innerMeniscusWidth = 1.1.dp,
            cornerRadius = surfaces.menuCornerRadius,
            bevelWidth = optics.bevelWidth,
            bevelRefractionStrength = optics.bevelRefractionStrength,
            saturationBoost = optics.saturationBoost,
            rimLightStrength = optics.rimLightStrength,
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
                    alpha = if (draggingShortcut) 0f else fadeP
                }
                .shadow(
                    elevation = if (draggingShortcut) 0.dp else 12.dp,
                    shape = menuShape,
                    ambientColor = Color(0x88000000),
                    spotColor = Color(0x88000000)
                )
                .clickable(
                    interactionSource = cardInteraction,
                    indication = null,
                    enabled = !draggingShortcut,
                    onClick = {}
                )
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(6.dp)
            ) {
                if (shortcuts.isNotEmpty()) {
                    shortcuts.forEach { sc ->
                        val rowCoordsRef = remember(sc.id) { CoordsRef() }
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .heightIn(min = 42.dp)
                                .clip(rowShape)
                                .padding(horizontal = 10.dp, vertical = 6.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            // Drag-or-tap zone covering shortcut icon + label (supports 260ms long-press or drag pickup)
                            Row(
                                modifier = Modifier
                                    .weight(1f)
                                    .onGloballyPositioned { rowCoordsRef.value = it }
                                    .then(
                                        if (onStartShortcutDrag != null) {
                                            Modifier.pointerInput(sc.id) {
                                                val slop = viewConfig.touchSlop
                                                awaitEachGesture {
                                                    val down = awaitFirstDown(requireUnconsumed = true)
                                                    if (isClosing) return@awaitEachGesture
                                                    val tracker = VelocityTracker()
                                                    tracker.addPosition(down.uptimeMillis, down.position)
                                                    var startedDrag = false
                                                    var liftedCleanly = false
                                                    var lastPos = down.position
                                                    while (true) {
                                                        val event = if (!startedDrag) {
                                                            val elapsed = SystemClock.uptimeMillis() - down.uptimeMillis
                                                            val remaining = (260L - elapsed).coerceAtLeast(1L)
                                                            withTimeoutOrNull(remaining) { awaitPointerEvent() }
                                                        } else {
                                                            awaitPointerEvent()
                                                        }
                                                        if (event == null) {
                                                            startedDrag = true
                                                            draggingShortcut = true
                                                            externalProgress?.floatValue = 0f
                                                            view.performHapticFeedback(HapticFeedbackConstants.LONG_PRESS)
                                                            val rootPt = rowCoordsRef.value?.localToRoot(lastPos) ?: lastPos
                                                            curStartShortcutDrag?.invoke(sc, rootPt)
                                                            continue
                                                        }
                                                        val change = event.changes.firstOrNull { it.id == down.id }
                                                            ?: event.changes.firstOrNull()
                                                            ?: break
                                                        if (!change.pressed) {
                                                            liftedCleanly = true
                                                            if (startedDrag) {
                                                                draggingShortcut = false
                                                                curShortcutDragEnd?.invoke()
                                                            } else if (!isClosing) {
                                                                isClosing = true
                                                                curShortcutClick(sc)
                                                            }
                                                            break
                                                        }
                                                        lastPos = change.position
                                                        tracker.addPosition(change.uptimeMillis, lastPos)
                                                        val dx = abs(lastPos.x - down.position.x)
                                                        val dy = abs(lastPos.y - down.position.y)
                                                        if (!startedDrag) {
                                                            if (dx > slop || dy > slop) {
                                                                startedDrag = true
                                                                draggingShortcut = true
                                                                externalProgress?.floatValue = 0f
                                                                view.performHapticFeedback(HapticFeedbackConstants.LONG_PRESS)
                                                                val rootPt = rowCoordsRef.value?.localToRoot(lastPos) ?: lastPos
                                                                change.consume()
                                                                curStartShortcutDrag?.invoke(sc, rootPt)
                                                            }
                                                        } else {
                                                            change.consume()
                                                            val rootPt = rowCoordsRef.value?.localToRoot(lastPos) ?: lastPos
                                                            val vx = tracker.calculateVelocity().x
                                                            curShortcutDragMove?.invoke(rootPt, vx)
                                                        }
                                                    }
                                                    if (startedDrag && !liftedCleanly) {
                                                        draggingShortcut = false
                                                        curShortcutDragCancel?.invoke()
                                                    }
                                                }
                                            }
                                        } else {
                                            Modifier.clickable(
                                                enabled = !isClosing,
                                                role = Role.Button,
                                                onClick = {
                                                    isClosing = true
                                                    onShortcutClick(sc)
                                                }
                                            )
                                        }
                                    ),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                if (sc.iconBitmap != null) {
                                    Image(
                                        bitmap = sc.iconBitmap,
                                        contentDescription = null,
                                        contentScale = ContentScale.Fit,
                                        modifier = Modifier
                                            .size(22.dp)
                                            .clip(RoundedCornerShape(6.dp))
                                    )
                                } else {
                                    Box(
                                        modifier = Modifier
                                            .size(22.dp)
                                            .clip(RoundedCornerShape(6.dp))
                                            .background(Color(0x28FFFFFF)),
                                        contentAlignment = Alignment.Center
                                    ) {
                                        Text(
                                            text = sc.label.firstOrNull()?.uppercaseChar()?.toString() ?: "•",
                                            color = neutralActionText,
                                            fontSize = 11.sp,
                                            fontWeight = FontWeight.SemiBold
                                        )
                                    }
                                }
                                Spacer(modifier = Modifier.width(10.dp))
                                Text(
                                    text = sc.label,
                                    color = neutralActionText,
                                    fontSize = 13.5.sp,
                                    fontWeight = FontWeight.Medium,
                                    letterSpacing = (-0.01).em,
                                    style = MenuLabelStyle,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis,
                                    modifier = Modifier.weight(1f)
                                )
                            }
                        }
                    }
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 10.dp, vertical = 4.dp)
                            .height(1.dp)
                            .background(Color(0x1AFFFFFF))
                    )
                } else if (shortcutPermissionPrompt != null) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .heightIn(min = 48.dp)
                            .clip(rowShape)
                            .background(palette.accentSoft)
                            .clickable(
                                enabled = !isClosing,
                                role = Role.Button,
                                onClick = {
                                    isClosing = true
                                    shortcutPermissionPrompt()
                                }
                            )
                            .padding(horizontal = 10.dp, vertical = 7.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Icon(
                            imageVector = LauncherIcons.HomeGlyph,
                            contentDescription = null,
                            tint = palette.accent,
                            modifier = Modifier.size(17.dp)
                        )
                        Spacer(modifier = Modifier.width(10.dp))
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = "Enable App Shortcuts",
                                color = palette.textPrimary,
                                fontSize = 13.sp,
                                fontWeight = FontWeight.SemiBold,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                            Text(
                                text = "Set Obsidian as Default Home",
                                color = palette.textSecondary,
                                fontSize = 11.sp,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                    }
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 10.dp, vertical = 4.dp)
                            .height(1.dp)
                            .background(Color(0x1AFFFFFF))
                    )
                }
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
                    val iconTint = if (action.isDestructive) destructiveCrimson else neutralActionIcon
                    val textColor = if (action.isDestructive) destructiveCrimson else neutralActionText
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .heightIn(min = 44.dp)
                            .clip(rowShape)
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
