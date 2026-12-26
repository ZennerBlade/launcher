package com.obsidian.launcher.feature.home

import android.os.SystemClock
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.PointerEventType
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.input.pointer.util.VelocityTracker
import androidx.compose.ui.layout.LayoutCoordinates
import androidx.compose.ui.layout.onPlaced
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import kotlin.math.ceil

class DrawerDragBridge {
    var onStart: ((com.obsidian.launcher.core.model.AppEntry, Offset) -> Unit)? = null
    var onMove: ((Offset, Float) -> Unit)? = null
    var onEnd: (() -> Unit)? = null
    var onCancel: (() -> Unit)? = null
}

private class LayoutCoordsHolder {
    var coords: LayoutCoordinates? = null
}

/**
 * Shared tile gesture recognizer supporting tap, 320ms long-press context menu, and
 * seamless drag-after-long-press with consistent root-coordinate velocity tracking.
 */
@Composable
internal fun Modifier.homeTilePointerGesture(
    enabled: Boolean,
    touchSlop: Float,
    getBounds: () -> Rect,
    onPressChanged: (Boolean) -> Unit = {},
    onTap: () -> Unit,
    onLongPressHold: () -> Unit,
    onStartDrag: (Offset) -> Unit,
    onDragMove: (Offset, Float) -> Unit,
    onDragEnd: () -> Unit,
    onDragCancel: () -> Unit = onDragEnd
): Modifier {
    val currentEnabled by rememberUpdatedState(enabled)
    val currentTouchSlop by rememberUpdatedState(touchSlop)
    val currentGetBounds by rememberUpdatedState(getBounds)
    val currentOnPressChanged by rememberUpdatedState(onPressChanged)
    val currentOnTap by rememberUpdatedState(onTap)
    val currentOnLongPressHold by rememberUpdatedState(onLongPressHold)
    val currentOnStartDrag by rememberUpdatedState(onStartDrag)
    val currentOnDragMove by rememberUpdatedState(onDragMove)
    val currentOnDragEnd by rememberUpdatedState(onDragEnd)
    val currentOnDragCancel by rememberUpdatedState(onDragCancel)
    val coordsHolder = remember { LayoutCoordsHolder() }

    return this
        .onPlaced { coordsHolder.coords = it }
        .pointerInput(Unit) {
        fun toRoot(local: Offset): Offset {
            val c = coordsHolder.coords
            return if (c != null && c.isAttached) {
                c.localToRoot(local)
            } else {
                currentGetBounds().topLeft + local
            }
        }
        awaitEachGesture {
            val down = awaitFirstDown(requireUnconsumed = false)
            if (!currentEnabled) return@awaitEachGesture
            val startPos = down.position
            val startRootPos = toRoot(startPos)
            var longPressed = false
            var dragging = false
            val tracker = VelocityTracker()
            tracker.addPosition(down.uptimeMillis, startRootPos)
            currentOnPressChanged(true)

            try {
                while (true) {
                    val elapsed = SystemClock.uptimeMillis() - down.uptimeMillis
                    val remaining = (320L - elapsed).coerceAtLeast(1L)
                    val event = withTimeoutOrNull(remaining) { awaitPointerEvent() }
                    if (event == null) {
                        longPressed = true
                        currentOnPressChanged(false)
                        currentOnLongPressHold()
                        break
                    }
                    val ch = event.changes.firstOrNull { it.id == down.id } ?: break
                    if (!ch.pressed) {
                        currentOnPressChanged(false)
                        val dist = (ch.position - startPos).getDistance()
                        if (event.type == PointerEventType.Release &&
                            dist <= currentTouchSlop &&
                            !ch.isConsumed
                        ) {
                            ch.consume()
                            currentOnTap()
                        }
                        return@awaitEachGesture
                    }
                    if ((ch.position - startPos).getDistance() > currentTouchSlop) {
                        currentOnPressChanged(false)
                        return@awaitEachGesture
                    }
                }

                while (longPressed) {
                    val event = awaitPointerEvent()
                    val ch = event.changes.firstOrNull { it.id == down.id }
                        ?: event.changes.firstOrNull()
                    if (ch == null || !ch.pressed) {
                        if (dragging) {
                            dragging = false
                            if (event.type == PointerEventType.Release) {
                                currentOnDragEnd()
                            } else {
                                currentOnDragCancel()
                            }
                        }
                        return@awaitEachGesture
                    }
                    val rootPos = toRoot(ch.position)
                    tracker.addPosition(ch.uptimeMillis, rootPos)
                    ch.consume()
                    if (!dragging) {
                        if ((ch.position - startPos).getDistance() > currentTouchSlop) {
                            dragging = true
                            currentOnStartDrag(rootPos)
                        }
                    } else {
                        val vx = tracker.calculateVelocity().x
                        currentOnDragMove(rootPos, vx)
                    }
                }
            } finally {
                currentOnPressChanged(false)
                if (dragging) {
                    dragging = false
                    currentOnDragCancel()
                }
            }
        }
    }
}

/**
 * Shared floating drag proxy positioned purely in the graphicsLayer transform phase at 120Hz.
 */
@Composable
internal fun FloatingDragProxy(
    pointerProvider: () -> Offset,
    modifier: Modifier = Modifier,
    scale: Float = 1.15f,
    alpha: Float = 0.92f,
    content: @Composable BoxScope.() -> Unit
) {
    Box(
        modifier = modifier.graphicsLayer {
            val p = pointerProvider()
            translationX = p.x - size.width * 0.5f
            translationY = p.y - size.height * 0.5f
            scaleX = scale
            scaleY = scale
            this.alpha = alpha
        },
        contentAlignment = Alignment.Center,
        content = content
    )
}

/**
 * Transient frosted halo rendered behind drop targets only during an active merge hover.
 */
@Composable
internal fun PlatinumMergeHalo(baseSize: Dp) {
    val enterScale = remember { Animatable(0.72f) }
    LaunchedEffect(Unit) {
        enterScale.animateTo(
            targetValue = 1.18f,
            animationSpec = spring(dampingRatio = 0.72f, stiffness = 520f)
        )
    }
    val breathTransition = rememberInfiniteTransition(label = "mergeHaloBreath")
    val breath by breathTransition.animateFloat(
        initialValue = 1.0f,
        targetValue = 1.034f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 650, easing = FastOutSlowInEasing),
            repeatMode = RepeatMode.Reverse
        ),
        label = "mergeHaloPulse"
    )
    val shape = RoundedCornerShape(22.dp)
    Box(
        modifier = Modifier
            .size(baseSize)
            .graphicsLayer {
                val s = enterScale.value * breath
                scaleX = s
                scaleY = s
            }
            .clip(shape)
            .background(
                Brush.verticalGradient(
                    listOf(Color(0x47FFFFFF), Color(0x26E6E6EA))
                )
            )
            .border(
                width = 1.5.dp,
                brush = Brush.verticalGradient(
                    listOf(Color(0xA6F2F2F5), Color(0x47FFFFFF))
                ),
                shape = shape
            )
    )
}
