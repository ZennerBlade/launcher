package com.obsidian.launcher.ui.theme.pixelcity

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.runtime.withFrameMillis
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.Shadow
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.clipPath
import androidx.compose.ui.graphics.drawscope.rotate
import androidx.compose.ui.graphics.drawscope.scale
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.TextLayoutResult
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.drawText
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.rememberTextMeasurer
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Constraints
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.obsidian.launcher.core.todo.ObsidianTodoUiState
import com.obsidian.launcher.core.todo.TodoHomeTask
import com.obsidian.launcher.ui.components.ObsidianSpatialCard
import com.obsidian.launcher.ui.theme.LocalLauncherTheme
import com.obsidian.launcher.ui.theme.easeOutCubic
import kotlinx.coroutines.delay
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.max
import kotlin.math.roundToInt
import kotlin.math.sin

private val PixelInk = Color(0xFF070A14)
private val PixelGold = Color(0xFFF2BA5A)
private val PixelGoldHi = Color(0xFFFFE293)
private val PixelCream = Color(0xFFF4ECD8)
private val PixelMuted = Color(0xFF9AA8CC)
private val PixelCrimson = Color(0xFFE84B59)
private val PixelCrimsonSoft = Color(0xFFFF9EA6)
private val PixelEmerald = Color(0xFF5FD196)
private val PixelEmeraldSoft = Color(0xFFA8F0C4)
private val PixelCyan = Color(0xFF8CE2FF)
private val PixelCyanSoft = Color(0xFFC7F2FF)

enum class PixelCityTodoMode(
    val id: String,
    val label: String,
    val showQuestLog: Boolean,
    val showBlimps: Boolean
) {
    BOTH("both", "Both", true, true),
    QUEST_LOG("quest_log", "Quest", true, false),
    BLIMPS("blimps", "Blimps", false, true),
    OFF("off", "Off", false, false);

    companion object {
        fun fromId(raw: String?): PixelCityTodoMode = entries.firstOrNull { it.id == raw } ?: BOTH
    }
}

private data class DeflatingBlimp(
    val id: String,
    val startXPx: Float,
    val startYPx: Float,
    val px: Float,
    val depth: Float,
    val facingRight: Boolean,
    val stripeColor: Color,
    val startMs: Long,
    val exitDirX: Float,
    val exitDirY: Float,
    val seed: Float
)

private data class AirPuff(
    val xPx: Float,
    val yPx: Float,
    val vxPx: Float,
    val vyPx: Float,
    val birthMs: Long,
    val lifeMs: Long,
    val sizePx: Float,
    val color: Color
)

private data class BlimpLane(
    val worldY: Float,
    val depth: Float, // 0.56f = FAR, 0.78f..0.82f = MID, 0.90f = NEAR
    val periodMs: Long,
    val phase: Float,
    val travelHalfWidthWorld: Float,
    val fontSp: Float
)

private val BlimpLanes = listOf(
    BlimpLane(worldY = 122f, depth = 0.78f, periodMs = 26_000L, phase = 0.14f, travelHalfWidthWorld = 62f, fontSp = 6.6f),
    BlimpLane(worldY = 96f,  depth = 0.56f, periodMs = 35_000L, phase = 0.62f, travelHalfWidthWorld = 68f, fontSp = 5.8f),
    BlimpLane(worldY = 138f, depth = 0.90f, periodMs = 21_500L, phase = 0.38f, travelHalfWidthWorld = 58f, fontSp = 7.2f),
    BlimpLane(worldY = 108f, depth = 0.62f, periodMs = 31_000L, phase = 0.84f, travelHalfWidthWorld = 66f, fontSp = 6.0f),
    BlimpLane(worldY = 129f, depth = 0.82f, periodMs = 28_000L, phase = 0.03f, travelHalfWidthWorld = 60f, fontSp = 6.8f)
)

private fun skyHazeColorFor(time: PixelCityTimeOfDay): Color = when (time) {
    PixelCityTimeOfDay.MIDNIGHT -> Color(0xFF172144)
    PixelCityTimeOfDay.DAWN -> Color(0xFF9E6E78)
    PixelCityTimeOfDay.DAY -> Color(0xFF90C6F0)
    PixelCityTimeOfDay.SUNSET -> Color(0xFFAD5A5B)
    else -> Color(0xFF293469)
}

private fun pixelCliffY(x: Int): Int {
    var y = when {
        x < 34 -> 224 + (x / 10)
        x < 64 -> 228 + (if (x > 48) 2 else 0)
        x < 130 -> 232 + (if (x in 81..114) 2 else 0)
        x < 162 -> 229 - ((x - 130) / 14)
        else -> 224 - ((x - 162) / 18)
    }
    if ((x % 11 == 4) && x in 33..161) y -= 1
    return y
}

private fun buildBayClipPath(dstX: Float, dstY: Float, engineScale: Float): Path {
    val path = Path()
    val xStart = 28
    val xEnd = 166
    path.moveTo(dstX + xStart * engineScale, dstY + 207f * engineScale)
    path.lineTo(dstX + xEnd * engineScale, dstY + 207f * engineScale)
    for (x in xEnd downTo xStart step 3) {
        val bottomY = (pixelCliffY(x) - 2).coerceAtLeast(212)
        path.lineTo(dstX + x * engineScale, dstY + bottomY * engineScale)
    }
    path.close()
    return path
}

private fun accentForTask(task: TodoHomeTask): Color = when {
    task.isOverdue -> PixelCrimson
    task.isRecurring -> PixelCyan
    else -> PixelGold
}

private fun DrawScope.drawPixelBlimpHull(
    cx: Float,
    cy: Float,
    px: Float,
    facingRight: Boolean,
    stripeColor: Color,
    hazeColor: Color,
    hazeAmount: Float,
    blinkOn: Boolean,
    deflateRatio: Float = 0f,
    alphaMul: Float = 1f
) {
    fun haze(col: Color): Color = lerp(col, hazeColor, hazeAmount).copy(alpha = col.alpha * alphaMul)

    val dir = if (facingRight) 1f else -1f
    val squeezeY = (1f - deflateRatio * 0.42f).coerceAtLeast(0.45f)
    val stretchX = 1f + deflateRatio * 0.16f

    scale(scaleX = dir * stretchX, scaleY = squeezeY, pivot = Offset(cx, cy)) {
        // Outer dark pixel outline (22x9 pixel grid centered at cx, cy)
        val ox = cx - 11f * px
        val oy = cy - 4.5f * px
        drawRect(haze(PixelInk), Offset(ox + 3f * px, oy), Size(16f * px, 9f * px))
        drawRect(haze(PixelInk), Offset(ox + 1f * px, oy + 1.5f * px), Size(20f * px, 6f * px))

        // Main steel-indigo airship hull
        drawRect(haze(Color(0xFF2D3F6B)), Offset(ox + 4f * px, oy + 1f * px), Size(14f * px, 7f * px))
        drawRect(haze(Color(0xFF4A6299)), Offset(ox + 2f * px, oy + 2.2f * px), Size(18f * px, 4.6f * px))
        // Crisp sky-blue top highlight sheen
        drawRect(haze(Color(0xFF9EB4E0)), Offset(ox + 4f * px, oy + 1.4f * px), Size(13f * px, 1.8f * px))
        // Lower keel shading
        drawRect(haze(Color(0xFF1D2A4A)), Offset(ox + 4f * px, oy + 6.2f * px), Size(14f * px, 1.5f * px))

        // Status accent stripe across center of envelope
        drawRect(haze(stripeColor), Offset(ox + 2f * px, oy + 4.0f * px), Size(18f * px, 1.2f * px))

        // Rear crimson stabilizers / fins
        drawRect(haze(PixelInk), Offset(ox - 1f * px, oy - 0.5f * px), Size(4.2f * px, 3.2f * px))
        drawRect(haze(PixelInk), Offset(ox - 1f * px, oy + 6.3f * px), Size(4.2f * px, 3.2f * px))
        drawRect(haze(PixelCrimson), Offset(ox, oy + 0.3f * px), Size(2.8f * px, 2f * px))
        drawRect(haze(PixelCrimson), Offset(ox, oy + 6.7f * px), Size(2.8f * px, 2f * px))

        // Hanging passenger gondola with warm glowing window
        drawRect(haze(PixelInk), Offset(ox + 8.5f * px, oy + 8.6f * px), Size(6.5f * px, 2.8f * px))
        drawRect(haze(PixelGoldHi), Offset(ox + 9.5f * px, oy + 9.3f * px), Size(4.5f * px, 1.3f * px))

        // Blinking nose beacon
        if (blinkOn && deflateRatio < 0.1f) {
            drawRect(PixelGoldHi.copy(alpha = alphaMul), Offset(ox + 20.6f * px, oy + 3.8f * px), Size(1.8f * px, 1.4f * px))
        }
    }
}

private fun DrawScope.drawTrailingBanner(
    cx: Float,
    cy: Float,
    px: Float,
    facingRight: Boolean,
    bannerLayout: TextLayoutResult,
    stripeColor: Color,
    hazeColor: Color,
    hazeAmount: Float,
    textColor: Color,
    padHPx: Float,
    padVPx: Float,
    notchPx: Float,
    waveOffsetPx: Float,
    bannerPath: Path
): Rect {
    fun haze(col: Color): Color = lerp(col, hazeColor, hazeAmount)

    val dir = if (facingRight) 1f else -1f
    val tailX = cx - dir * 11f * px
    val cableLen = 6.0f * px
    val bannerW = bannerLayout.size.width + padHPx * 2f + notchPx
    val bannerH = bannerLayout.size.height + padVPx * 2f
    val leadX = tailX - dir * cableLen
    val trailX = leadX - dir * bannerW
    val topY = cy - bannerH * 0.5f + waveOffsetPx
    val botY = topY + bannerH
    val midY = (topY + botY) * 0.5f

    // Twin diagonal pixel tow cables attached behind the tail fins
    val ropeCol = haze(Color(0xFFB8C6E4)).copy(alpha = 0.72f)
    val ropeW = (px * 0.55f).coerceAtLeast(1.1f)
    drawLine(ropeCol, Offset(tailX, cy - 2.2f * px), Offset(leadX, topY + 1.5f), strokeWidth = ropeW)
    drawLine(ropeCol, Offset(tailX, cy + 2.2f * px), Offset(leadX, botY - 1.5f), strokeWidth = ropeW)

    // Swallowtail pennant flag trailing strictly behind the blimp
    val notchTipX = trailX + dir * notchPx
    bannerPath.reset()
    bannerPath.moveTo(leadX, topY)
    bannerPath.lineTo(trailX, topY)
    bannerPath.lineTo(notchTipX, midY)
    bannerPath.lineTo(trailX, botY)
    bannerPath.lineTo(leadX, botY)
    bannerPath.close()

    val clothFill = haze(PixelInk).copy(alpha = 0.88f)
    val rimCol = haze(stripeColor).copy(alpha = 0.90f)
    drawPath(bannerPath, color = clothFill)
    drawPath(bannerPath, color = rimCol, style = Stroke(width = (px * 0.55f).coerceAtLeast(1.1f)))

    // Accent vertical mast strip at the leading edge where tow ropes attach
    val mastLeft = if (facingRight) leadX - 2f else leadX
    drawRect(rimCol, Offset(mastLeft, topY), Size(2.2f, bannerH))

    // Draw FULL message text (zero truncation!) centered inside pennant body
    val textLeft = if (facingRight) {
        leadX - bannerLayout.size.width - padHPx
    } else {
        leadX + padHPx
    }
    val textTop = topY + padVPx
    drawText(
        textLayoutResult = bannerLayout,
        color = haze(textColor),
        topLeft = Offset(textLeft, textTop)
    )

    val minX = minOf(leadX, trailX)
    val maxX = maxOf(leadX, trailX)
    return Rect(minX, topY, maxX, botY)
}

private fun DrawScope.drawBlimpWaterReflection(
    cx: Float,
    worldY: Float,
    px: Float,
    bannerMinX: Float,
    bannerMaxX: Float,
    dstY: Float,
    engineScale: Float,
    depth: Float,
    stripeColor: Color,
    nowMs: Long,
    weatherFactor: Float
) {
    // Map sky worldY (90..146) into bay water reflection band (211..231): lower blimps reflect closer to bridge/horizon
    val altNorm = ((146f - worldY) / 56f).coerceIn(0f, 1f)
    val refWorldY = 212f + altNorm * 16f
    val refCenterY = dstY + refWorldY * engineScale
    val baseAlpha = (0.16f + depth * 0.22f) * weatherFactor
    val halfHullW = 10.5f * px
    val stripH = (engineScale * 0.95f).coerceAtLeast(1.5f)
    val bannerW = (bannerMaxX - bannerMinX).coerceAtLeast(0f)
    val bannerCx = (bannerMinX + bannerMaxX) * 0.5f

    for (strip in 0 until 5) {
        val t = strip / 4f
        val y = refCenterY + (strip - 2) * stripH * 1.65f
        val wave = sin(strip * 0.95f + nowMs * 0.0032f + cx * 0.015f) * engineScale * (1.1f + t * 0.45f)
        val widthFactor = 1f - kotlin.math.abs(strip - 2) * 0.16f
        val segW = halfHullW * 2f * widthFactor
        val segColor = when (strip) {
            2 -> stripeColor.copy(alpha = baseAlpha * 1.05f)
            3 -> PixelGoldHi.copy(alpha = baseAlpha * 0.75f)
            else -> Color(0xFF7B98CF).copy(alpha = baseAlpha * 0.65f)
        }
        drawRect(
            color = segColor,
            topLeft = Offset(cx + wave - segW * 0.5f, y),
            size = Size(segW, stripH)
        )
        if (bannerW > 6f && (strip == 1 || strip == 2)) {
            val bSegW = bannerW * (if (strip == 2) 0.72f else 0.55f)
            drawRect(
                color = stripeColor.copy(alpha = baseAlpha * 0.30f),
                topLeft = Offset(bannerCx - wave * 0.7f - bSegW * 0.5f, y + stripH * 0.2f),
                size = Size(bSegW, stripH * 0.85f)
            )
        }
    }
}

/**
 * Persistent background patrolling sky blimp fleet rendered inside [PixelCityBackdrop] so airships
 * remain visible across ALL Home pages strictly behind icons/shelves/widgets.
 * Features 3-tier depth layering (FAR/MID/NEAR), atmospheric haze, trailing swallowtail banners
 * displaying the FULL task message behind each blimp, and shimmering bay water reflections.
 * Zero idle CPU/GPU cost when paused, screen off, or empty.
 */
@Composable
fun PixelCitySkyBlimpFleet(
    tasks: List<TodoHomeTask>,
    deflateRequest: Pair<String, Long>?,
    onDeflateConsumed: (Long) -> Unit,
    isPaused: Boolean,
    effectiveTime: PixelCityTimeOfDay,
    effectiveWeather: PixelCityWeather,
    onRegisterHitTester: ((Offset) -> TodoHomeTask?) -> Unit,
    modifier: Modifier = Modifier
) {
    val visibleTasks = remember(tasks) { tasks.take(5) }
    val deflating = remember { mutableStateListOf<DeflatingBlimp>() }
    val puffs = remember { mutableStateListOf<AirPuff>() }
    val lastKnownPositions = remember { HashMap<String, Triple<Float, Float, Boolean>>() }
    val lastKnownMeta = remember { HashMap<String, Pair<Float, Float>>() } // px to depth
    val hitTargets = remember { HashMap<String, Pair<TodoHomeTask, Rect>>() }
    val rootOffsetHolder = remember { floatArrayOf(0f, 0f) }
    val bannerPath = remember { Path() }
    val density = LocalDensity.current
    val pixelMotion = LocalPixelCityMotion.current
    val textMeasurer = rememberTextMeasurer()
    var clockMs by remember { mutableLongStateOf(0L) }
    val startEpochMs = remember { System.currentTimeMillis() }

    val activeIds = remember(deflating.size) { deflating.map { it.id }.toSet() }
    val currentDeflateConsumed by rememberUpdatedState(onDeflateConsumed)
    val currentVisibleTasks by rememberUpdatedState(visibleTasks)

    // Prune stale cached positions & hitboxes whenever task list changes
    LaunchedEffect(visibleTasks) {
        val keep = visibleTasks.map { it.id }.toHashSet()
        lastKnownPositions.keys.retainAll(keep)
        lastKnownMeta.keys.retainAll(keep)
        hitTargets.keys.retainAll(keep)
    }

    fun triggerDeflation(task: TodoHomeTask, xPx: Float, yPx: Float, px: Float, depth: Float, facingRight: Boolean) {
        if (deflating.any { it.id == task.id }) return
        val now = clockMs
        val hash = (task.id.hashCode() and 0x7FFF)
        val dirX = if (hash % 2 == 0) 1f else -1f
        val dirY = -0.35f - ((hash % 5) * 0.14f)
        val stripe = accentForTask(task)
        deflating.add(
            DeflatingBlimp(
                id = task.id,
                startXPx = xPx,
                startYPx = yPx,
                px = px,
                depth = depth,
                facingRight = facingRight,
                stripeColor = stripe,
                startMs = now,
                exitDirX = dirX,
                exitDirY = dirY,
                seed = (hash % 17) * 0.7f
            )
        )
        val burstColors = listOf(PixelGoldHi, PixelCream, PixelCyanSoft, stripe)
        for (i in 0 until 12) {
            val angle = (2.0 * PI * i / 12.0).toFloat()
            val spd = with(density) { (22.dp + ((i % 3) * 12).dp).toPx() } / 1000f
            puffs.add(
                AirPuff(
                    xPx = xPx,
                    yPx = yPx,
                    vxPx = cos(angle) * spd,
                    vyPx = sin(angle) * spd,
                    birthMs = now,
                    lifeMs = 420L + (i % 3) * 110L,
                    sizePx = with(density) { (if (i % 2 == 0) 3.5.dp else 2.5.dp).toPx() },
                    color = burstColors[i % burstColors.size]
                )
            )
        }
    }

    // Register root-space hit tester for WorkspaceGridPage empty-sky single taps
    DisposableEffect(Unit) {
        onRegisterHitTester { rootPos ->
            val localX = rootPos.x - rootOffsetHolder[0]
            val localY = rootPos.y - rootOffsetHolder[1]
            var bestTask: TodoHomeTask? = null
            var bestDepth = -1f
            for (task in currentVisibleTasks) {
                val rect = hitTargets[task.id]?.second ?: continue
                if (rect.contains(Offset(localX, localY))) {
                    val d = lastKnownMeta[task.id]?.second ?: 0f
                    if (d >= bestDepth) {
                        bestDepth = d
                        bestTask = task
                    }
                }
            }
            bestTask
        }
        onDispose {
            onRegisterHitTester { null }
        }
    }

    // Consume external deflation requests triggered by Quest Log checkboxes OR empty-sky tap
    LaunchedEffect(deflateRequest?.second) {
        val req = deflateRequest ?: return@LaunchedEffect
        val (tid, nonce) = req
        val task = visibleTasks.firstOrNull { it.id == tid }
        val pos = lastKnownPositions[tid]
        val meta = lastKnownMeta[tid]
        if (task != null && pos != null && meta != null) {
            triggerDeflation(task, pos.first, pos.second, meta.first, meta.second, pos.third)
        }
        currentDeflateConsumed(nonce)
    }

    // Run animation loop ONLY when visible/resumed and non-empty (0 idle battery drain)
    val shouldTick = !isPaused && (visibleTasks.isNotEmpty() || deflating.isNotEmpty() || puffs.isNotEmpty())
    LaunchedEffect(shouldTick) {
        if (!shouldTick) return@LaunchedEffect
        while (true) {
            val fast = deflating.isNotEmpty() || puffs.isNotEmpty()
            if (fast) {
                withFrameMillis {
                    clockMs = System.currentTimeMillis() - startEpochMs
                }
            } else {
                clockMs = System.currentTimeMillis() - startEpochMs
                delay(55L)
            }
            val now = clockMs
            val pxUnit = with(density) { 2.0.dp.toPx() }
            for (i in deflating.lastIndex downTo 0) {
                val d = deflating[i]
                val elapsed = now - d.startMs
                if (elapsed >= 980L) {
                    deflating.removeAt(i)
                } else if (elapsed > 60L && puffs.size < 96 && (elapsed / 24L) != ((elapsed - 16L) / 24L)) {
                    val p = (elapsed / 980f).coerceIn(0f, 1f)
                    val accel = p * p
                    val bx = d.startXPx + d.exitDirX * accel * with(density) { 320.dp.toPx() } +
                        sin(p * 20f + d.seed) * with(density) { 26.dp.toPx() }
                    val by = d.startYPx + d.exitDirY * accel * with(density) { 240.dp.toPx() } +
                        cos(p * 17f + d.seed) * with(density) { 22.dp.toPx() }
                    puffs.add(
                        AirPuff(
                            xPx = bx,
                            yPx = by,
                            vxPx = -d.exitDirX * 0.045f * pxUnit,
                            vyPx = 0.02f * pxUnit + sin(now * 0.03f) * 0.02f * pxUnit,
                            birthMs = now,
                            lifeMs = 360L,
                            sizePx = with(density) { 3.dp.toPx() },
                            color = if (p < 0.5f) PixelCream else PixelCyanSoft
                        )
                    )
                }
            }
            for (i in puffs.lastIndex downTo 0) {
                if (now - puffs[i].birthMs >= puffs[i].lifeMs) puffs.removeAt(i)
            }
        }
    }

    if (visibleTasks.isEmpty() && deflating.isEmpty() && puffs.isEmpty()) return

    val hazeColor = remember(effectiveTime) { skyHazeColorFor(effectiveTime) }
    val weatherHazeBoost = when (effectiveWeather) {
        PixelCityWeather.STORM -> 0.16f
        PixelCityWeather.CLOUDY, PixelCityWeather.RAIN -> 0.09f
        else -> 0f
    }
    val weatherReflectionFactor = when (effectiveWeather) {
        PixelCityWeather.STORM -> 0.35f
        PixelCityWeather.CLOUDY, PixelCityWeather.RAIN -> 0.55f
        else -> 1.0f
    }

    BoxWithConstraints(
        modifier = modifier
            .fillMaxSize()
            .onGloballyPositioned { coords ->
                val p = coords.positionInRoot()
                rootOffsetHolder[0] = p.x
                rootOffsetHolder[1] = p.y
            }
    ) {
        val widthPx = with(density) { maxWidth.toPx() }
        val heightPx = with(density) { maxHeight.toPx() }
        val engineScale = max(widthPx / PixelCityEngine.W, heightPx / PixelCityEngine.H)
        val dstX = (widthPx - PixelCityEngine.W * engineScale) * 0.5f
        val dstY = heightPx - PixelCityEngine.H * engineScale
        val bayClipPath = remember(widthPx, heightPx) {
            buildBayClipPath(dstX, dstY, engineScale)
        }
        val maxBannerTextWidthPx = remember(widthPx) {
            (widthPx * 0.52f).roundToInt().coerceAtLeast(80)
        }
        // Cache TextLayoutResult per task title & depth tier so zero text layout happens per frame!
        val bannerLayouts = remember(visibleTasks, maxBannerTextWidthPx) {
            visibleTasks.mapIndexed { idx, task ->
                val lane = BlimpLanes[idx % BlimpLanes.size]
                val style = TextStyle(
                    fontFamily = PixelCityFontFamily,
                    fontSize = lane.fontSp.sp,
                    lineHeight = (lane.fontSp + 1.4f).sp,
                    letterSpacing = 0.25.sp
                )
                task.id to textMeasurer.measure(
                    text = task.title.trim().uppercase(),
                    style = style,
                    maxLines = 3,
                    softWrap = true,
                    overflow = TextOverflow.Clip,
                    constraints = Constraints(maxWidth = maxBannerTextWidthPx)
                )
            }.toMap()
        }
        val padHPx = with(density) { 4.5.dp.toPx() }
        val padVPx = with(density) { 2.5.dp.toPx() }
        val notchPx = with(density) { 5.dp.toPx() }
        val basePx = engineScale * 0.64f

        // Single draw-phase Canvas reading `clockMs` strictly inside DrawScope (0 recompositions per frame!)
        Canvas(modifier = Modifier.fillMaxSize()) {
            val now = clockMs
            val blinkOn = ((now / 420L) % 2L) == 0L
            val wakeRaw = pixelMotion?.unlockWakeProgress?.floatValue ?: 1f

            fun drawScene() {
                // Sort active cruising blimps back-to-front by depth tier (`FAR` -> `MID` -> `NEAR`)
                val cruising = ArrayList<Triple<Int, TodoHomeTask, BlimpLane>>(visibleTasks.size)
                visibleTasks.forEachIndexed { idx, task ->
                    if (task.id !in activeIds) {
                        cruising.add(Triple(idx, task, BlimpLanes[idx % BlimpLanes.size]))
                    }
                }
                cruising.sortBy { it.third.depth }

                data class DrawItem(
                    val idx: Int,
                    val task: TodoHomeTask,
                    val lane: BlimpLane,
                    val cx: Float,
                    val cy: Float,
                    val px: Float,
                    val facingRight: Boolean,
                    val bannerLayout: TextLayoutResult,
                    val bannerHalfW: Float,
                    val bannerMinX: Float,
                    val bannerMaxX: Float
                )

                val drawItems = ArrayList<DrawItem>(cruising.size)
                for ((idx, task, lane) in cruising) {
                    val layout = bannerLayouts[task.id] ?: continue
                    val px = basePx * lane.depth
                    val t = ((now / lane.periodMs.toFloat()) + lane.phase) % 1f
                    val angle = t * 2f * PI.toFloat()
                    val normSin = sin(angle)
                    val facingRight = cos(angle) >= 0f
                    val worldX = (PixelCityEngine.W * 0.5f) + normSin * lane.travelHalfWidthWorld
                    val bobY = sin(now * 0.0020f + idx * 1.9f) * engineScale * (1.25f * lane.depth)
                    val cx = dstX + worldX * engineScale
                    val cy = dstY + lane.worldY * engineScale + bobY
                    val bannerW = layout.size.width + padHPx * 2f + notchPx
                    val tailGap = 11f * px + 6f * px
                    val dir = if (facingRight) 1f else -1f
                    val leadX = cx - dir * tailGap
                    val trailX = leadX - dir * bannerW
                    val bMin = minOf(leadX, trailX)
                    val bMax = maxOf(leadX, trailX)

                    lastKnownPositions[task.id] = Triple(cx, cy, facingRight)
                    lastKnownMeta[task.id] = px to lane.depth
                    drawItems.add(
                        DrawItem(idx, task, lane, cx, cy, px, facingRight, layout, bannerW * 0.5f, bMin, bMax)
                    )
                }

                // 1. Bay water reflections clipped strictly inside open water band
                clipPath(bayClipPath) {
                    for (item in drawItems) {
                        drawBlimpWaterReflection(
                            cx = item.cx,
                            worldY = item.lane.worldY,
                            px = item.px,
                            bannerMinX = item.bannerMinX,
                            bannerMaxX = item.bannerMaxX,
                            dstY = dstY,
                            engineScale = engineScale,
                            depth = item.lane.depth,
                            stripeColor = accentForTask(item.task),
                            nowMs = now,
                            weatherFactor = weatherReflectionFactor
                        )
                    }
                    for (d in deflating) {
                        val p = ((now - d.startMs) / 980f).coerceIn(0f, 1f)
                        val bx = d.startXPx + d.exitDirX * p * p * 320f * density.density
                        drawBlimpWaterReflection(
                            cx = bx,
                            worldY = 126f,
                            px = d.px * (1f - p * 0.5f),
                            bannerMinX = bx,
                            bannerMaxX = bx,
                            dstY = dstY,
                            engineScale = engineScale,
                            depth = d.depth * (1f - p),
                            stripeColor = d.stripeColor,
                            nowMs = now,
                            weatherFactor = weatherReflectionFactor
                        )
                    }
                }

                // 2. Cruising blimps back-to-front: trailing banner drawn strictly BEHIND hull!
                for (item in drawItems) {
                    val stripe = accentForTask(item.task)
                    val hazeAmt = (((1f - item.lane.depth) * 0.58f) + weatherHazeBoost).coerceIn(0.06f, 0.42f)
                    val waveY = sin(now * 0.0052f + item.idx * 1.7f) * item.px * 0.48f
                    val textCol = if (item.task.isOverdue) PixelCrimsonSoft else PixelCream

                    val bannerRect = drawTrailingBanner(
                        cx = item.cx,
                        cy = item.cy,
                        px = item.px,
                        facingRight = item.facingRight,
                        bannerLayout = item.bannerLayout,
                        stripeColor = stripe,
                        hazeColor = hazeColor,
                        hazeAmount = hazeAmt * 0.65f,
                        textColor = textCol,
                        padHPx = padHPx,
                        padVPx = padVPx,
                        notchPx = notchPx,
                        waveOffsetPx = waveY,
                        bannerPath = bannerPath
                    )
                    drawPixelBlimpHull(
                        cx = item.cx,
                        cy = item.cy,
                        px = item.px,
                        facingRight = item.facingRight,
                        stripeColor = stripe,
                        hazeColor = hazeColor,
                        hazeAmount = hazeAmt,
                        blinkOn = blinkOn
                    )

                    val hullRect = Rect(
                        left = item.cx - 14f * item.px,
                        top = item.cy - 9f * item.px,
                        right = item.cx + 14f * item.px,
                        bottom = item.cy + 14f * item.px
                    )
                    val unionRect = Rect(
                        left = minOf(hullRect.left, bannerRect.left) - 8f,
                        top = minOf(hullRect.top, bannerRect.top) - 8f,
                        right = maxOf(hullRect.right, bannerRect.right) + 8f,
                        bottom = maxOf(hullRect.bottom, bannerRect.bottom) + 8f
                    )
                    hitTargets[item.task.id] = item.task to unionRect
                }

                // 3. Deflating untied-balloon blimps spiraling off-screen
                for (d in deflating) {
                    val p = ((now - d.startMs) / 980f).coerceIn(0f, 1f)
                    val accel = p * p
                    val bx = d.startXPx + d.exitDirX * accel * 320f * density.density +
                        sin(p * 20f + d.seed) * 26f * density.density
                    val by = d.startYPx + d.exitDirY * accel * 240f * density.density +
                        cos(p * 17f + d.seed) * 22f * density.density
                    val rotDeg = sin(p * 34f + d.seed) * 48f * (0.4f + p * 0.8f)
                    val sc = (1f - p * 0.62f).coerceAtLeast(0.35f)
                    rotate(degrees = rotDeg, pivot = Offset(bx, by)) {
                        scale(scaleX = sc, scaleY = sc, pivot = Offset(bx, by)) {
                            drawPixelBlimpHull(
                                cx = bx,
                                cy = by,
                                px = d.px,
                                facingRight = d.facingRight,
                                stripeColor = d.stripeColor,
                                hazeColor = hazeColor,
                                hazeAmount = 0.14f,
                                blinkOn = false,
                                deflateRatio = p,
                                alphaMul = (1f - p * 0.45f).coerceAtLeast(0f)
                            )
                        }
                    }
                }

                // 4. Fizzing pixel air puffs & pop starburst particles
                for (pf in puffs) {
                    val age = (now - pf.birthMs).coerceAtLeast(0L).toFloat()
                    val lifeFrac = (age / pf.lifeMs.toFloat()).coerceIn(0f, 1f)
                    val pxX = pf.xPx + pf.vxPx * age
                    val pxY = pf.yPx + pf.vyPx * age
                    val sz = pf.sizePx * (1f - lifeFrac * 0.45f)
                    drawRect(
                        color = pf.color.copy(alpha = (1f - lifeFrac) * 0.92f),
                        topLeft = Offset(pxX - sz * 0.5f, pxY - sz * 0.5f),
                        size = Size(sz, sz)
                    )
                }
            }

            if (wakeRaw < 0.999f) {
                val zoomP = easeOutCubic((wakeRaw / 0.62f).coerceIn(0f, 1f))
                val zoomScale = 0.86f + 0.14f * zoomP
                scale(
                    scaleX = zoomScale,
                    scaleY = zoomScale,
                    pivot = Offset(size.width * 0.5f, size.height * 0.48f)
                ) {
                    drawScene()
                }
            } else {
                drawScene()
            }
        }
    }
}

/**
 * Home Page 0 Cliffside Harbor Quest Log Plaque with adjustable background opacity (`0%..100%`).
 * Directly checks off tasks via `ObsidianTodoBridge.toggleTask` and triggers the matching sky blimp
 * deflation animation. Zero idle animations; cascades cleanly with `CITY_LIGHTS_WAKE`.
 */
@Composable
fun PixelCityQuestLogPlaque(
    todoState: ObsidianTodoUiState,
    opacity: Float,
    onToggleTask: (TodoHomeTask) -> Unit,
    onToggleSubtask: (String) -> Unit = {},
    onOpenTaskDetail: (String) -> Unit,
    onOpenQuickAdd: () -> Unit,
    onOpenTodoApp: () -> Unit,
    modifier: Modifier = Modifier
) {
    val clampedOpacity = opacity.coerceIn(0f, 1f)
    val haptic = LocalHapticFeedback.current
    val pixelMotion = LocalPixelCityMotion.current
    val surfaces = LocalLauncherTheme.current.surfaces
    var expandedTaskIds by remember { mutableStateOf(setOf<String>()) }
    val shape = RoundedCornerShape(8.dp)
    val rimAlpha = if (clampedOpacity <= 0.04f) 0.18f else (0.24f + 0.76f * clampedOpacity)
    val bgTop = Color(0xFF0A0D18).copy(alpha = 0.78f * clampedOpacity)
    val bgBottom = Color(0xFF080A14).copy(alpha = 0.84f * clampedOpacity)
    val textShadow = Shadow(color = PixelInk, offset = Offset(1.2f, 1.5f), blurRadius = 2.5f)
    val isRpg = surfaces.pixelChromeStyle == "rpg"
    val plaqueBorderWidth = if (isRpg) 1.6.dp else 1.dp
    val plaqueBorderColor = when {
        isRpg -> Color(0xFFDCE4FA).copy(alpha = rimAlpha)
        surfaces.pixelChromeStyle == "minimal" -> Color(0x28B0C0EB).copy(alpha = rimAlpha)
        else -> Color(0x36B0C0EB).copy(alpha = rimAlpha)
    }

    Box(
        modifier = modifier
            .fillMaxWidth()
            .graphicsLayer {
                val w = pixelMotion?.unlockWakeProgress?.floatValue ?: 1f
                if (w < 0.999f) {
                    val s = samplePixelCityWake(w, 0.30f)
                    alpha = s.eased
                    translationY = (1f - s.eased) * 7.dp.toPx()
                }
            }
            .drawWithContent {
                // Quiet dark-slate twin harbor mounting pegs connecting down to the top shelf
                if (clampedOpacity >= 0.20f) {
                    val pegW = 5.dp.toPx()
                    val pegH = 11.dp.toPx()
                    val leftX = 20.dp.toPx()
                    val rightX = size.width - 20.dp.toPx() - pegW
                    val pegAlpha = ((clampedOpacity - 0.15f) / 0.85f).coerceIn(0f, 1f)
                    listOf(leftX, rightX).forEach { px ->
                        drawRect(
                            color = PixelInk.copy(alpha = pegAlpha),
                            topLeft = Offset(px - 1f, size.height - 1f),
                            size = Size(pegW + 2f, pegH)
                        )
                        drawRect(
                            color = Color(0xFF3A496B).copy(alpha = pegAlpha * 0.75f),
                            topLeft = Offset(px, size.height - 1f),
                            size = Size(pegW, pegH - 1f)
                        )
                    }
                }
                drawContent()
                val w = pixelMotion?.unlockWakeProgress?.floatValue ?: 1f
                if (w < 0.999f) {
                    val s = samplePixelCityWake(w, 0.30f)
                    if (s.rawLocal > 0.05f && s.rawLocal < 0.99f) {
                        val glow = sin(s.rawLocal * PI.toFloat())
                        val cr = CornerRadius(8.dp.toPx(), 8.dp.toPx())
                        drawRoundRect(
                            color = PixelGold.copy(alpha = 0.28f + 0.72f * glow),
                            cornerRadius = cr,
                            style = Stroke(width = 1.6.dp.toPx())
                        )
                    }
                }
            }
            .clip(shape)
            .background(Brush.verticalGradient(listOf(bgTop, bgBottom)))
            .border(1.5.dp, PixelInk.copy(alpha = clampedOpacity), shape)
            .border(plaqueBorderWidth, plaqueBorderColor, shape)
            .padding(horizontal = 10.dp, vertical = 6.dp)
    ) {
        when {
            todoState.tasks.isEmpty() -> {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable(
                            interactionSource = remember { MutableInteractionSource() },
                            indication = null,
                            onClick = onOpenTodoApp
                        ),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Text(
                        text = "✦ HARBOR CLEAR",
                        color = PixelEmeraldSoft,
                        fontSize = 9.5.sp,
                        fontFamily = PixelCityFontFamily,
                        style = TextStyle(shadow = textShadow)
                    )
                    PixelMiniKeycap(label = "+ ADD", onClick = onOpenQuickAdd)
                }
            }

            else -> {
                val overdueCount = todoState.tasks.count { it.isOverdue }
                val visible = todoState.tasks.take(3)
                val extraCount = todoState.tasks.size - visible.size

                Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
                    // Header row
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(bottom = 3.dp)
                            .drawBehind {
                                drawLine(
                                    color = PixelMuted.copy(alpha = 0.28f),
                                    start = Offset(0f, size.height),
                                    end = Offset(size.width, size.height),
                                    strokeWidth = 1.dp.toPx(),
                                    pathEffect = PathEffect.dashPathEffect(floatArrayOf(8f, 6f), 0f)
                                )
                            }
                            .padding(bottom = 4.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Box(
                            modifier = Modifier
                                .size(6.dp)
                                .background(if (overdueCount > 0) PixelCrimson else PixelEmerald)
                                .border(0.8.dp, PixelInk)
                        )
                        Spacer(modifier = Modifier.width(6.dp))
                        Text(
                            text = "QUEST LOG · ${todoState.tasks.size}",
                            color = PixelGold,
                            fontSize = 9.sp,
                            fontFamily = PixelCityFontFamily,
                            style = TextStyle(shadow = textShadow),
                            modifier = Modifier
                                .weight(1f)
                                .clickable(
                                    interactionSource = remember { MutableInteractionSource() },
                                    indication = null,
                                    onClick = onOpenTodoApp
                                )
                        )
                        if (extraCount > 0) {
                            Text(
                                text = "+$extraCount",
                                color = PixelMuted,
                                fontSize = 8.sp,
                                fontFamily = PixelCityFontFamily,
                                style = TextStyle(shadow = textShadow),
                                modifier = Modifier.padding(end = 6.dp)
                            )
                        }
                        PixelMiniKeycap(label = "+", onClick = onOpenQuickAdd)
                    }

                    // Up to 3 actionable 1-tap rows with expandable pixel subtask trees
                    visible.forEach { task ->
                        val hasSubtasks = task.subtaskTotal > 0 && task.subtasks.isNotEmpty()
                        val isExpanded = hasSubtasks && task.id in expandedTaskIds

                        Column(modifier = Modifier.fillMaxWidth()) {
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .height(28.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                // Crisp pixel checkbox with generous touch target
                                Box(
                                    modifier = Modifier
                                        .size(28.dp)
                                        .clickable(
                                            interactionSource = remember { MutableInteractionSource() },
                                            indication = null,
                                            role = Role.Checkbox,
                                            onClickLabel = "Complete ${task.title}"
                                        ) {
                                            haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                                            onToggleTask(task)
                                        },
                                    contentAlignment = Alignment.CenterStart
                                ) {
                                    Box(
                                        modifier = Modifier
                                            .size(15.dp)
                                            .clip(RoundedCornerShape(3.dp))
                                            .background(Color(0xFF080C18).copy(alpha = 0.65f + 0.35f * clampedOpacity))
                                            .border(
                                                1.5.dp,
                                                if (task.isOverdue) PixelCrimson else Color(0xFF9EB0D8),
                                                RoundedCornerShape(3.dp)
                                            )
                                    )
                                }
                                Text(
                                    text = task.title,
                                    color = PixelCream,
                                    fontSize = 12.sp,
                                    fontWeight = FontWeight.Medium,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis,
                                    style = TextStyle(shadow = textShadow),
                                    modifier = Modifier
                                        .weight(1f)
                                        .clickable(
                                            interactionSource = remember { MutableInteractionSource() },
                                            indication = null,
                                            onClick = { onOpenTaskDetail(task.id) }
                                        )
                                )

                                // Show overdue/recurring status tag alongside subtask pill if both apply
                                if (task.isOverdue) {
                                    Spacer(modifier = Modifier.width(5.dp))
                                    Box(
                                        modifier = Modifier
                                            .clip(RoundedCornerShape(3.dp))
                                            .background(PixelCrimson.copy(alpha = 0.24f))
                                            .border(0.8.dp, PixelCrimsonSoft.copy(alpha = 0.65f), RoundedCornerShape(3.dp))
                                            .padding(horizontal = 4.dp, vertical = 1.5.dp)
                                    ) {
                                        Text(
                                            text = "! ${task.overdueDays.coerceAtLeast(1)}D",
                                            color = PixelCrimsonSoft,
                                            fontSize = 7.sp,
                                            fontFamily = PixelCityFontFamily
                                        )
                                    }
                                } else if (task.isRecurring) {
                                    Spacer(modifier = Modifier.width(5.dp))
                                    Box(
                                        modifier = Modifier
                                            .clip(RoundedCornerShape(3.dp))
                                            .background(PixelCyan.copy(alpha = 0.16f))
                                            .border(0.8.dp, PixelCyanSoft.copy(alpha = 0.65f), RoundedCornerShape(3.dp))
                                            .padding(horizontal = 4.dp, vertical = 1.5.dp)
                                    ) {
                                        Text(
                                            text = "WK",
                                            color = PixelCyanSoft,
                                            fontSize = 7.sp,
                                            fontFamily = PixelCityFontFamily
                                        )
                                    }
                                }

                                if (hasSubtasks) {
                                    val allDone = task.subtaskDone >= task.subtaskTotal
                                    val pipCount = task.subtaskTotal.coerceAtMost(5)
                                    val filledPips = ((task.subtaskDone.toFloat() / task.subtaskTotal.toFloat()) * pipCount)
                                        .roundToInt()
                                        .coerceIn(0, pipCount)
                                    val pillAccent = if (allDone) PixelEmerald else PixelGold
                                    val pillTextCol = if (allDone) PixelEmeraldSoft else PixelGoldHi
                                    val arrow = if (isExpanded) "▴" else "▾"
                                    Spacer(modifier = Modifier.width(5.dp))
                                    Row(
                                        modifier = Modifier
                                            .clip(RoundedCornerShape(3.dp))
                                            .background(pillAccent.copy(alpha = if (isExpanded) 0.24f else 0.14f))
                                            .border(
                                                0.8.dp,
                                                if (isExpanded) pillTextCol.copy(alpha = 0.85f) else pillAccent.copy(alpha = 0.58f),
                                                RoundedCornerShape(3.dp)
                                            )
                                            .clickable(
                                                interactionSource = remember { MutableInteractionSource() },
                                                indication = null,
                                                role = Role.Button,
                                                onClickLabel = if (isExpanded) "Collapse subtasks" else "Expand subtasks"
                                            ) {
                                                haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                                                expandedTaskIds = if (isExpanded) {
                                                    expandedTaskIds - task.id
                                                } else {
                                                    expandedTaskIds + task.id
                                                }
                                            }
                                            .padding(horizontal = 5.dp, vertical = 2.5.dp),
                                        verticalAlignment = Alignment.CenterVertically,
                                        horizontalArrangement = Arrangement.spacedBy(3.dp)
                                    ) {
                                        Row(horizontalArrangement = Arrangement.spacedBy(1.5.dp)) {
                                            for (pi in 0 until pipCount) {
                                                Box(
                                                    modifier = Modifier
                                                        .size(width = 3.dp, height = 4.dp)
                                                        .background(
                                                            if (pi < filledPips) pillTextCol else PixelMuted.copy(alpha = 0.30f)
                                                        )
                                                )
                                            }
                                        }
                                        Text(
                                            text = "${task.subtaskDone}/${task.subtaskTotal} $arrow",
                                            color = pillTextCol,
                                            fontSize = 6.8.sp,
                                            fontFamily = PixelCityFontFamily
                                        )
                                    }
                                }
                            }

                            if (isExpanded) {
                                Column(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .padding(start = 7.dp, bottom = 3.dp)
                                ) {
                                    task.subtasks.forEachIndexed { sIdx, sub ->
                                        val isLast = sIdx == task.subtasks.lastIndex
                                        Row(
                                            modifier = Modifier
                                                .fillMaxWidth()
                                                .height(24.dp)
                                                .drawBehind {
                                                    val strokePx = 1.dp.toPx()
                                                    val lineCol = PixelMuted.copy(alpha = 0.34f)
                                                    val trunkX = strokePx * 0.5f
                                                    val midY = size.height * 0.5f
                                                    drawLine(
                                                        color = lineCol,
                                                        start = Offset(trunkX, 0f),
                                                        end = Offset(trunkX, if (isLast) midY else size.height),
                                                        strokeWidth = strokePx
                                                    )
                                                    drawLine(
                                                        color = lineCol,
                                                        start = Offset(trunkX, midY),
                                                        end = Offset(10.dp.toPx(), midY),
                                                        strokeWidth = strokePx
                                                    )
                                                }
                                                .clip(RoundedCornerShape(3.dp))
                                                .clickable(
                                                    interactionSource = remember { MutableInteractionSource() },
                                                    indication = null,
                                                    role = Role.Checkbox,
                                                    onClickLabel = "Toggle subtask ${sub.title}"
                                                ) {
                                                    haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                                                    onToggleSubtask(sub.id)
                                                }
                                                .padding(start = 14.dp, end = 4.dp),
                                            verticalAlignment = Alignment.CenterVertically,
                                            horizontalArrangement = Arrangement.spacedBy(7.dp)
                                        ) {
                                            Box(
                                                modifier = Modifier
                                                    .size(11.dp)
                                                    .clip(RoundedCornerShape(2.dp))
                                                    .background(
                                                        if (sub.isDone) PixelEmerald.copy(alpha = 0.22f)
                                                        else Color(0xFF070A14).copy(alpha = 0.65f)
                                                    )
                                                    .border(
                                                        1.2.dp,
                                                        if (sub.isDone) PixelEmerald else Color(0xFF9EB0D8).copy(alpha = 0.72f),
                                                        RoundedCornerShape(2.dp)
                                                    ),
                                                contentAlignment = Alignment.Center
                                            ) {
                                                if (sub.isDone) {
                                                    Box(
                                                        modifier = Modifier
                                                            .size(5.dp)
                                                            .background(PixelEmerald)
                                                    )
                                                }
                                            }
                                            Text(
                                                text = sub.title,
                                                color = if (sub.isDone) PixelMuted.copy(alpha = 0.56f) else PixelCream.copy(alpha = 0.90f),
                                                fontSize = 11.sp,
                                                fontWeight = FontWeight.Medium,
                                                maxLines = 1,
                                                overflow = TextOverflow.Ellipsis,
                                                style = TextStyle(
                                                    shadow = textShadow,
                                                    textDecoration = if (sub.isDone) TextDecoration.LineThrough else TextDecoration.None
                                                ),
                                                modifier = Modifier.weight(1f)
                                            )
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun PixelMiniKeycap(
    label: String,
    onClick: () -> Unit
) {
    val shape = RoundedCornerShape(4.dp)
    Box(
        modifier = Modifier
            .widthIn(min = 24.dp)
            .height(21.dp)
            .clip(shape)
            .background(PixelGold.copy(alpha = 0.18f))
            .border(1.dp, PixelGold.copy(alpha = 0.78f), shape)
            .clickable(
                interactionSource = remember { MutableInteractionSource() },
                indication = null,
                role = Role.Button,
                onClick = onClick
            )
            .padding(horizontal = 6.dp),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = label,
            color = PixelGoldHi,
            fontSize = 8.5.sp,
            fontFamily = PixelCityFontFamily
        )
    }
}

private val RoutineDayInitials = arrayOf("M", "T", "W", "T", "F", "S", "S")
private val RoutineDayShorts = arrayOf("MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN")
private val RoutineDayNames = arrayOf("Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday")

/**
 * Left Widget Hub Routines card for Nocturne 8-Bit (`/routines/week`).
 * Features a 7-keycap Mon–Sun day picker so past-midnight users can browse yesterday or
 * tomorrow without opening the app, while marking real `todayDow` with a tiny dot and
 * tapping the active day chip to snap straight back. Zero checkboxes — clean reference bullets.
 */
@Composable
fun PixelCityHubRoutinesCard(
    todoState: ObsidianTodoUiState,
    todayDow: Int = java.time.LocalDate.now().dayOfWeek.value,
    headerModifier: Modifier = Modifier,
    onOpenSchedule: (routineId: String?, dayOfWeek: Int) -> Unit,
    modifier: Modifier = Modifier
) {
    val haptic = LocalHapticFeedback.current
    val safeTodayDow = todayDow.coerceIn(1, 7)
    var selectedDay by remember(safeTodayDow) { mutableIntStateOf(safeTodayDow) }
    val dayRoutines = remember(todoState.routinesByDay, todoState.routines, selectedDay, safeTodayDow) {
        todoState.routinesByDay[selectedDay]
            ?: if (selectedDay == safeTodayDow) todoState.routines else emptyList()
    }
    val isViewingToday = selectedDay == safeTodayDow
    val headerChipLabel = if (isViewingToday) {
        "${RoutineDayShorts[selectedDay - 1]} · TODAY"
    } else {
        "${RoutineDayShorts[selectedDay - 1]} ↩"
    }

    ObsidianSpatialCard(
        modifier = modifier.fillMaxWidth(),
        cornerRadius = 8.dp,
        stackedOnGlass = true
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 14.dp, vertical = 12.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            // Card Header (drag-reorder handle)
            Row(
                modifier = headerModifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "ROUTINES",
                    color = PixelGold,
                    fontSize = 11.sp,
                    fontFamily = PixelCityFontFamily,
                    modifier = Modifier.weight(1f)
                )
                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(4.dp))
                        .background(
                            if (isViewingToday) Color(0xFF0D211D)
                            else Color(0xFF292114)
                        )
                        .border(
                            0.8.dp,
                            if (isViewingToday) PixelEmerald.copy(alpha = 0.55f)
                            else PixelGold.copy(alpha = 0.65f),
                            RoundedCornerShape(4.dp)
                        )
                        .clickable(
                            enabled = !isViewingToday,
                            interactionSource = remember { MutableInteractionSource() },
                            indication = null,
                            role = Role.Button,
                            onClickLabel = "Jump to today"
                        ) {
                            haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                            selectedDay = safeTodayDow
                        }
                        .padding(horizontal = 6.dp, vertical = 2.5.dp)
                ) {
                    Text(
                        text = headerChipLabel,
                        color = if (isViewingToday) PixelEmeraldSoft else PixelGoldHi,
                        fontSize = 7.5.sp,
                        fontFamily = PixelCityFontFamily
                    )
                }
            }

            // Crisp Mon–Sun 7-keycap pixel day picker
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                for (dow in 1..7) {
                    val isSelected = selectedDay == dow
                    val isRealToday = safeTodayDow == dow
                    val hasEntries = (todoState.routinesByDay[dow]?.isNotEmpty() == true) ||
                        (dow == safeTodayDow && todoState.routines.isNotEmpty())
                    val capShape = RoundedCornerShape(5.dp)
                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .height(34.dp)
                            .clip(capShape)
                            .background(
                                when {
                                    isSelected -> Color(0xFF2B2316)
                                    else -> Color(0xF20C1224)
                                }
                            )
                            .border(
                                width = if (isSelected) 1.2.dp else 0.85.dp,
                                color = when {
                                    isSelected -> PixelGold
                                    isRealToday -> PixelEmerald.copy(alpha = 0.55f)
                                    else -> Color(0xFF475A8A).copy(alpha = 0.45f)
                                },
                                shape = capShape
                            )
                            .clickable(
                                interactionSource = remember { MutableInteractionSource() },
                                indication = null,
                                role = Role.Tab,
                                onClickLabel = "Show ${RoutineDayNames[dow - 1]} routines"
                            ) {
                                if (selectedDay != dow) {
                                    haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                                    selectedDay = dow
                                }
                            },
                        contentAlignment = Alignment.Center
                    ) {
                        Column(
                            horizontalAlignment = Alignment.CenterHorizontally,
                            verticalArrangement = Arrangement.spacedBy(2.dp)
                        ) {
                            Text(
                                text = RoutineDayInitials[dow - 1],
                                color = when {
                                    isSelected -> PixelGoldHi
                                    hasEntries -> PixelCream
                                    else -> PixelMuted.copy(alpha = 0.65f)
                                },
                                fontSize = 9.sp,
                                fontFamily = PixelCityFontFamily
                            )
                            Box(
                                modifier = Modifier
                                    .size(3.dp)
                                    .background(
                                        when {
                                            isRealToday -> PixelEmerald
                                            else -> Color.Transparent
                                        }
                                    )
                            )
                        }
                    }
                }
            }

            when {
                dayRoutines.isEmpty() -> {
                    Text(
                        text = "No routines scheduled for ${RoutineDayNames[selectedDay - 1]}. Tap to edit.",
                        color = PixelMuted,
                        fontSize = 12.sp,
                        modifier = Modifier
                            .fillMaxWidth()
                            .clickable(
                                interactionSource = remember { MutableInteractionSource() },
                                indication = null,
                                role = Role.Button,
                                onClick = { onOpenSchedule(null, selectedDay) }
                            )
                            .padding(vertical = 4.dp)
                    )
                }
                else -> {
                    dayRoutines.forEach { group ->
                        val groupShape = RoundedCornerShape(6.dp)
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(groupShape)
                                .background(Color(0xEB060914))
                                .border(0.9.dp, Color(0x36B0C0EB), groupShape)
                                .clickable(
                                    interactionSource = remember { MutableInteractionSource() },
                                    indication = null,
                                    onClick = { onOpenSchedule(group.routineId, selectedDay) }
                                )
                                .padding(horizontal = 10.dp, vertical = 8.dp),
                            verticalArrangement = Arrangement.spacedBy(5.dp)
                        ) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text(
                                    text = group.routineName,
                                    color = PixelCream,
                                    fontSize = 13.sp,
                                    fontWeight = FontWeight.SemiBold,
                                    modifier = Modifier.weight(1f)
                                )
                                group.categoryTag?.let { tag ->
                                    Text(
                                        text = tag.uppercase(),
                                        color = PixelMuted,
                                        fontSize = 7.5.sp,
                                        fontFamily = PixelCityFontFamily
                                    )
                                }
                            }
                            group.slots.forEachIndexed { sIdx, slot ->
                                if (sIdx > 0) {
                                    Box(
                                        modifier = Modifier
                                            .fillMaxWidth()
                                            .height(1.dp)
                                            .background(PixelMuted.copy(alpha = 0.16f))
                                    )
                                }
                                Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
                                    slot.slotLabel?.let { lbl ->
                                        Text(
                                            text = lbl.uppercase(),
                                            color = PixelGold,
                                            fontSize = 8.sp,
                                            fontFamily = PixelCityFontFamily,
                                            letterSpacing = 0.4.sp
                                        )
                                    }
                                    slot.lines.forEach { line ->
                                        Row(
                                            verticalAlignment = Alignment.CenterVertically,
                                            horizontalArrangement = Arrangement.spacedBy(7.dp)
                                        ) {
                                            Box(
                                                modifier = Modifier
                                                    .size(4.dp)
                                                    .background(PixelCyan)
                                            )
                                            Text(
                                                text = line,
                                                color = Color(0xFFDFE7FA),
                                                fontSize = 12.sp,
                                                lineHeight = 16.sp
                                            )
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
