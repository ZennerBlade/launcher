package com.obsidian.launcher.feature.drawer

import android.view.HapticFeedbackConstants
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.spring
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.systemGestureExclusion
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.withTransform
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.input.pointer.PointerEventType
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.input.pointer.positionChange
import androidx.compose.ui.input.pointer.util.VelocityTracker
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.drawText
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.rememberTextMeasurer
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.util.lerp
import com.obsidian.launcher.ui.glass.GlassColors
import com.obsidian.launcher.ui.theme.LocalLauncherTheme
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlin.math.exp

private val RailTouchWidth = 36.dp
private val RestGutterWidth = 22.dp
private val MaxBulgeWidth = 68.dp
private val TopBottomInset = 42.dp
private val MaxExclusionWindow = 200.dp

/**
 * Full-height right-edge unified single-path morphing A-Z wave scroller.
 * The scrollbar gutter itself bows smoothly leftward as one continuous frosted-glass curve
 * when touched/dragged—zero detached bubble, zero straight vertical line cutting behind it,
 * and zero duplicate teleporting apex letters. Protected by a dynamic 200dp ColorOS edge-back
 * exclusion window centered on the active thumb zone.
 */
@Composable
fun AlphabetFastScroller(
    sections: List<Char>,
    activeLetter: Char?,
    onScrubLetter: (Char?) -> Unit,
    modifier: Modifier = Modifier
) {
    if (sections.isEmpty()) return

    val view = LocalView.current
    val density = LocalDensity.current
    val scope = rememberCoroutineScope()
    val textMeasurer = rememberTextMeasurer()

    val currentSections by rememberUpdatedState(sections)
    val currentActiveLetter by rememberUpdatedState(activeLetter)
    val currentOnScrubLetter by rememberUpdatedState(onScrubLetter)

    // Measure every letter once at 26.sp Bold so upscaling along the wave stays razor-sharp.
    val letterLayouts = remember(sections, textMeasurer) {
        val style = TextStyle(
            color = Color.White,
            fontSize = 26.sp,
            fontWeight = FontWeight.Bold
        )
        sections.map { ch ->
            textMeasurer.measure(text = ch.toString(), style = style)
        }
    }

    val scrubProgress = remember { Animatable(0f) }
    var dragLagPx by remember { mutableFloatStateOf(0f) }
    val releaseLagAnim = remember { Animatable(0f) }

    var pointerY by remember { mutableFloatStateOf(0f) }
    var lastSnappedIdx by remember { mutableIntStateOf(0) }
    var pulseRetractJob by remember { mutableStateOf<Job?>(null) }

    val edgePath = remember { Path() }
    val fillPath = remember { Path() }
    val springSpec = remember { spring<Float>(dampingRatio = 0.85f, stiffness = 500f) }
    val hairlineStroke = remember(density) {
        Stroke(
            width = with(density) { 1.15.dp.toPx() },
            cap = StrokeCap.Round,
            join = StrokeJoin.Round
        )
    }
    val theme = LocalLauncherTheme.current
    val surfaces = theme.surfaces
    val palette = theme.palette
    val useThickGlass = surfaces.useThickMoldedGlass
    val isLightGlass = surfaces.isLightGlass

    val cavityGlowColors = remember(useThickGlass, isLightGlass) {
        when {
            useThickGlass && isLightGlass -> listOf(Color(0x280284C7), Color.Transparent)
            useThickGlass -> listOf(Color(0x3038BDF8), Color.Transparent)
            else -> listOf(Color(0x24F2F2F5), Color.Transparent)
        }
    }

    DisposableEffect(Unit) {
        onDispose {
            pulseRetractJob?.cancel()
            currentOnScrubLetter(null)
        }
    }

    val maxLagPx = with(density) { 6.dp.toPx() }
    val insetPx = with(density) { TopBottomInset.toPx() }
    val exclusionWindowPx = with(density) { MaxExclusionWindow.toPx() }

    Box(
        modifier = modifier
            .width(RailTouchWidth)
            .fillMaxHeight()
            .systemGestureExclusion { layoutCoords ->
                val h = layoutCoords.size.height.toFloat().coerceAtLeast(1f)
                val w = layoutCoords.size.width.toFloat().coerceAtLeast(1f)
                val winH = exclusionWindowPx.coerceAtMost(h)
                val isScrubbing = currentActiveLetter != null || scrubProgress.value > 0.01f
                val bucketStepPx = 48f * density.density
                val centerY = if (isScrubbing) {
                    (kotlin.math.round(pointerY / bucketStepPx) * bucketStepPx).coerceIn(0f, h)
                } else {
                    h * 0.60f
                }
                val top = (centerY - winH * 0.5f).coerceIn(0f, (h - winH).coerceAtLeast(0f))
                Rect(left = 0f, top = top, right = w, bottom = (top + winH).coerceAtMost(h))
            }
            .pointerInput(Unit) {
                fun indexForY(y: Float, railHeightPx: Float): Int {
                    val list = currentSections
                    if (list.isEmpty()) return -1
                    val usableHeight = (railHeightPx - insetPx * 2f).coerceAtLeast(1f)
                    val fraction = ((y - insetPx) / usableHeight).coerceIn(0f, 0.9999f)
                    return (fraction * list.size).toInt().coerceIn(0, list.lastIndex)
                }

                awaitEachGesture {
                    val down = awaitFirstDown(requireUnconsumed = false)
                    down.consume()

                    pulseRetractJob?.cancel()
                    pulseRetractJob = null
                    scope.launch { releaseLagAnim.stop() }
                    dragLagPx = 0f

                    val velocityTracker = VelocityTracker()
                    velocityTracker.addPosition(down.uptimeMillis, down.position)

                    val railHeightPx = size.height.toFloat().coerceAtLeast(1f)
                    val downY = down.position.y.coerceIn(0f, railHeightPx)
                    pointerY = downY
                    var totalDragDistance = 0f
                    val downTime = down.uptimeMillis
                    var lastEventTime = downTime

                    val initialIdx = indexForY(downY, railHeightPx)
                    val initialLetter = currentSections.getOrNull(initialIdx) ?: return@awaitEachGesture
                    lastSnappedIdx = initialIdx
                    view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
                    if (currentActiveLetter != initialLetter) {
                        currentOnScrubLetter(initialLetter)
                    }

                    scope.launch {
                        scrubProgress.animateTo(1f, springSpec)
                    }

                    var isFinished = false
                    var wasCancelled = false

                    while (!isFinished) {
                        val event = awaitPointerEvent()
                        val change = event.changes.firstOrNull { it.id == down.id }
                            ?: event.changes.firstOrNull()
                        if (change == null) {
                            isFinished = true
                            break
                        }

                        if (!change.pressed) {
                            isFinished = true
                            lastEventTime = change.uptimeMillis
                            wasCancelled = event.type != PointerEventType.Release
                            change.consume()
                            break
                        }

                        lastEventTime = change.uptimeMillis
                        val delta = change.positionChange()
                        totalDragDistance += kotlin.math.abs(delta.y)
                        change.consume()
                        velocityTracker.addPosition(change.uptimeMillis, change.position)

                        val curHeightPx = size.height.toFloat().coerceAtLeast(1f)
                        val clampedY = change.position.y.coerceIn(0f, curHeightPx)
                        pointerY = clampedY

                        val vy = velocityTracker.calculateVelocity().y
                        val targetLag = (-vy * 0.0045f).coerceIn(-maxLagPx, maxLagPx)
                        dragLagPx = lerp(dragLagPx, targetLag, 0.35f)

                        val hoveredIdx = indexForY(clampedY, curHeightPx)
                        val hoveredLetter = currentSections.getOrNull(hoveredIdx) ?: continue
                        lastSnappedIdx = hoveredIdx
                        if (hoveredLetter != currentActiveLetter) {
                            view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
                            currentOnScrubLetter(hoveredLetter)
                        }
                    }

                    val elapsedMs = lastEventTime - downTime
                    val isQuickTap = !wasCancelled &&
                        totalDragDistance < viewConfiguration.touchSlop &&
                        elapsedMs < 260L

                    val retractStartLag = dragLagPx
                    dragLagPx = 0f
                    if (isQuickTap) {
                        pulseRetractJob = scope.launch {
                            launch {
                                releaseLagAnim.snapTo(retractStartLag)
                                releaseLagAnim.animateTo(0f, springSpec)
                            }
                            delay(340L)
                            currentOnScrubLetter(null)
                            scrubProgress.animateTo(0f, springSpec)
                        }
                    } else {
                        scope.launch {
                            launch {
                                releaseLagAnim.snapTo(retractStartLag)
                                releaseLagAnim.animateTo(0f, springSpec)
                            }
                            currentOnScrubLetter(null)
                            scrubProgress.animateTo(0f, springSpec)
                        }
                    }
                }
            }
    ) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val p = scrubProgress.value.coerceIn(0f, 1f)
            val h = size.height.coerceAtLeast(1f)
            val railRightX = size.width
            val restGutterPx = RestGutterWidth.toPx()
            val railLeftX = (railRightX - restGutterPx).coerceAtLeast(0f)
            val usableH = (h - insetPx * 2f).coerceAtLeast(1f)
            val stepPx = usableH / sections.size.coerceAtLeast(1)

            val contourSigma = (stepPx * 2.25f).coerceIn(48.dp.toPx(), 68.dp.toPx())
            val totalLensWidthPx = (RestGutterWidth + MaxBulgeWidth).toPx()
            val activeLag = if (releaseLagAnim.isRunning) releaseLagAnim.value else dragLagPx
            val focusY = (pointerY + activeLag).coerceIn(insetPx, h - insetPx)
            val pointerIdx = (((pointerY - insetPx) / usableH).coerceIn(0f, 0.9999f) * sections.size)
                .toInt().coerceIn(0, sections.lastIndex)
            val activeIdx = currentActiveLetter?.let { ch ->
                sections.indexOf(ch).takeIf { it >= 0 }
            } ?: lastSnappedIdx.coerceIn(0, sections.lastIndex).takeIf { p > 0.002f } ?: pointerIdx

            val taperPx = 40.dp.toPx()
            fun smoothEdge(d: Float): Float {
                val t = (d / taperPx).coerceIn(0f, 1f)
                return t * t * (3f - 2f * t)
            }
            fun xLeft(y: Float): Float {
                val dy = y - focusY
                val g = exp(-0.5f * (dy / contourSigma) * (dy / contourSigma))
                val envelope = smoothEdge(y) * smoothEdge(h - y)
                return railRightX - totalLensWidthPx * p * g * envelope
            }

            // Grow frosted-glass lens cleanly out of the right edge while scrubbing; draw nothing at rest.
            if (p > 0.002f) {
                val waveTop = (focusY - 3.6f * contourSigma).coerceAtLeast(0f)
                val waveBottom = (focusY + 3.6f * contourSigma).coerceAtMost(h)
                val sampleStep = 2.dp.toPx().coerceAtLeast(2f)

                edgePath.reset()
                edgePath.moveTo(xLeft(waveTop), waveTop)
                var sy = waveTop + sampleStep
                while (sy < waveBottom) {
                    edgePath.lineTo(xLeft(sy), sy)
                    sy += sampleStep
                }
                edgePath.lineTo(xLeft(waveBottom), waveBottom)

                fillPath.reset()
                fillPath.addPath(edgePath)
                fillPath.lineTo(railRightX, waveBottom)
                fillPath.lineTo(railRightX, waveTop)
                fillPath.close()

                val fillTop = (focusY - contourSigma * 3.1f).coerceAtLeast(0f)
                val fillBottom = (focusY + contourSigma * 3.1f).coerceAtMost(h)
                val fillSpan = (fillBottom - fillTop).coerceAtLeast(1f)
                val fillApex = ((focusY - fillTop) / fillSpan).coerceIn(0.15f, 0.85f)
                val shoulderColor = when {
                    useThickGlass && isLightGlass -> Color(0xFFF6F3EB).copy(alpha = 0.76f * p)
                    useThickGlass -> Color(0xFF121620).copy(alpha = 0.58f * p)
                    else -> Color(0xFF131315).copy(alpha = 0.76f * p)
                }
                val apexFillColor = when {
                    useThickGlass && isLightGlass -> Color(0xFFFFFFFF).copy(alpha = 0.88f * p)
                    useThickGlass -> Color(0xFF1A202E).copy(alpha = 0.74f * p)
                    else -> Color(0xFF18181B).copy(alpha = 0.92f * p)
                }
                drawPath(
                    path = fillPath,
                    brush = Brush.verticalGradient(
                        0.00f to Color.Transparent,
                        (fillApex * 0.45f) to shoulderColor,
                        fillApex to apexFillColor,
                        (fillApex + (1f - fillApex) * 0.55f) to shoulderColor,
                        1.00f to Color.Transparent,
                        startY = fillTop,
                        endY = fillBottom
                    )
                )

                val glowCenterX = xLeft(focusY) + 20.dp.toPx()
                drawPath(
                    path = fillPath,
                    brush = Brush.radialGradient(
                        colors = cavityGlowColors,
                        center = Offset(glowCenterX, focusY),
                        radius = contourSigma * 1.15f
                    ),
                    alpha = p
                )

                // Focal-centered vertical fade along the outline so both tails dissolve to 0f alpha smoothly
                val strokeHalfSpan = contourSigma * 2.35f
                val strokeTop = (focusY - strokeHalfSpan).coerceAtLeast(4.dp.toPx())
                val strokeBottom = (focusY + strokeHalfSpan).coerceAtMost(h - 4.dp.toPx())
                val strokeSpan = (strokeBottom - strokeTop).coerceAtLeast(1f)
                val apexFrac = ((focusY - strokeTop) / strokeSpan).coerceIn(0.18f, 0.82f)
                val edgeBaseColor = when {
                    useThickGlass && isLightGlass -> Color(0xFF18181B)
                    useThickGlass -> Color.White
                    else -> Color.White
                }
                val edgeApexColor = when {
                    useThickGlass && isLightGlass -> Color(0xFF18181B)
                    useThickGlass -> Color.White
                    else -> Color(0xFFF2F2F5)
                }
                val edgeLowA = when {
                    useThickGlass && isLightGlass -> 0.10f
                    useThickGlass -> 0.16f
                    else -> 0.08f
                }
                val edgeMidA = when {
                    useThickGlass && isLightGlass -> 0.34f
                    useThickGlass -> 0.48f
                    else -> 0.28f
                }
                val edgePeakA = when {
                    useThickGlass && isLightGlass -> 0.56f
                    useThickGlass -> 0.76f
                    else -> 0.52f
                }
                drawPath(
                    path = edgePath,
                    brush = Brush.verticalGradient(
                        0.00f to Color.Transparent,
                        (apexFrac * 0.40f) to edgeBaseColor.copy(alpha = edgeLowA * p),
                        (apexFrac * 0.78f) to edgeBaseColor.copy(alpha = edgeMidA * p),
                        apexFrac to edgeApexColor.copy(alpha = edgePeakA * p),
                        (apexFrac + (1f - apexFrac) * 0.22f) to edgeBaseColor.copy(alpha = edgeMidA * p),
                        (apexFrac + (1f - apexFrac) * 0.60f) to edgeBaseColor.copy(alpha = edgeLowA * p),
                        1.00f to Color.Transparent,
                        startY = strokeTop,
                        endY = strokeBottom
                    ),
                    style = hairlineStroke
                )
            }

            // Single-pass letters: follow the wide Gaussian wave; active selection signaled purely by brightness
            val restCenterX = railRightX - restGutterPx * 0.5f
            for (i in sections.indices) {
                val layout = letterLayouts[i]
                val letterY = insetPx + (i + 0.5f) * stepPx
                val dy = letterY - focusY
                val waveWeight = if (p > 0.005f) {
                    (exp(-0.5f * (dy / contourSigma) * (dy / contourSigma)) * p).coerceIn(0f, 1f)
                } else {
                    0f
                }

                val letterX = restCenterX - (totalLensWidthPx * 0.68f) * waveWeight
                val visualScale = lerp(1.0f, 2.35f, waveWeight)
                val drawScale = visualScale * (11f / 26f) // measured at 26.sp -> 11.sp rest, 25.85.sp apex

                val isSelected = i == activeIdx
                val letterColor = when {
                    useThickGlass && isLightGlass -> if (isSelected) {
                        lerp(Color(0xFF52525B), palette.accent, p).copy(alpha = lerp(0.65f, 1.0f, p))
                    } else {
                        Color(0xFF52525B).copy(alpha = lerp(0.65f, 0.42f, p))
                    }
                    useThickGlass -> if (isSelected) {
                        Color.White.copy(alpha = lerp(0.58f, 1.0f, p))
                    } else {
                        Color(0xFFF6F4EF).copy(alpha = lerp(0.58f, 0.38f, p))
                    }
                    isSelected -> lerp(GlassColors.TextSecondary, Color.White, p).copy(alpha = lerp(0.46f, 1.0f, p))
                    else -> GlassColors.TextSecondary.copy(alpha = lerp(0.48f, 0.34f, p))
                }

                val topLeftX = letterX - layout.size.width * 0.5f
                val topLeftY = letterY - layout.size.height * 0.5f

                withTransform({
                    scale(
                        scaleX = drawScale,
                        scaleY = drawScale,
                        pivot = Offset(letterX, letterY)
                    )
                }) {
                    drawText(
                        textLayoutResult = layout,
                        color = letterColor,
                        topLeft = Offset(topLeftX, topLeftY)
                    )
                }
            }
        }
    }
}
