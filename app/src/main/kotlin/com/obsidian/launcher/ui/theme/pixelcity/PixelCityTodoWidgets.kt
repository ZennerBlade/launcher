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
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableStateListOf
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
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.Shadow
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.rotate
import androidx.compose.ui.graphics.drawscope.scale
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.obsidian.launcher.core.todo.ObsidianTodoUiState
import com.obsidian.launcher.core.todo.TodoHomeTask
import com.obsidian.launcher.ui.components.ObsidianSpatialCard
import kotlinx.coroutines.delay
import kotlin.math.PI
import kotlin.math.cos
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

private val BlimpLaneYFracs = floatArrayOf(0.18f, 0.42f, 0.66f, 0.86f, 0.30f)
private val BlimpLanePeriodsMs = longArrayOf(18_500L, 22_000L, 16_500L, 24_000L, 20_000L)
private val BlimpLanePhases = floatArrayOf(0.18f, 0.62f, 0.37f, 0.81f, 0.05f)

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
    blinkOn: Boolean,
    deflateRatio: Float = 0f
) {
    val dir = if (facingRight) 1f else -1f
    val squeezeY = (1f - deflateRatio * 0.42f).coerceAtLeast(0.45f)
    val stretchX = 1f + deflateRatio * 0.16f

    scale(scaleX = dir * stretchX, scaleY = squeezeY, pivot = Offset(cx, cy)) {
        // Outer dark pixel outline (22x9 pixel grid centered at cx, cy)
        val ox = cx - 11f * px
        val oy = cy - 4.5f * px
        drawRect(PixelInk, Offset(ox + 3f * px, oy), Size(16f * px, 9f * px))
        drawRect(PixelInk, Offset(ox + 1f * px, oy + 1.5f * px), Size(20f * px, 6f * px))

        // Main steel-indigo airship hull
        drawRect(Color(0xFF2D3F6B), Offset(ox + 4f * px, oy + 1f * px), Size(14f * px, 7f * px))
        drawRect(Color(0xFF4A6299), Offset(ox + 2f * px, oy + 2.2f * px), Size(18f * px, 4.6f * px))
        // Crisp sky-blue top highlight sheen
        drawRect(Color(0xFF9EB4E0), Offset(ox + 4f * px, oy + 1.4f * px), Size(13f * px, 1.8f * px))
        // Lower keel shading
        drawRect(Color(0xFF1D2A4A), Offset(ox + 4f * px, oy + 6.2f * px), Size(14f * px, 1.5f * px))

        // Status accent stripe across center of envelope
        drawRect(stripeColor, Offset(ox + 2f * px, oy + 4.0f * px), Size(18f * px, 1.2f * px))

        // Rear crimson stabilizers / fins
        drawRect(PixelInk, Offset(ox - 1f * px, oy - 0.5f * px), Size(4.2f * px, 3.2f * px))
        drawRect(PixelInk, Offset(ox - 1f * px, oy + 6.3f * px), Size(4.2f * px, 3.2f * px))
        drawRect(PixelCrimson, Offset(ox, oy + 0.3f * px), Size(2.8f * px, 2f * px))
        drawRect(PixelCrimson, Offset(ox, oy + 6.7f * px), Size(2.8f * px, 2f * px))

        // Hanging passenger gondola with warm glowing window
        drawRect(PixelInk, Offset(ox + 8.5f * px, oy + 8.6f * px), Size(6.5f * px, 2.8f * px))
        drawRect(PixelGoldHi, Offset(ox + 9.5f * px, oy + 9.3f * px), Size(4.5f * px, 1.3f * px))

        // Blinking nose beacon
        if (blinkOn && deflateRatio < 0.1f) {
            drawRect(PixelGoldHi, Offset(ox + 20.6f * px, oy + 3.8f * px), Size(1.8f * px, 1.4f * px))
        }
    }
}

/**
 * Home Page 0 patrolling sky blimp fleet — one cozy 8-bit airship per active task (up to 5).
 * Patrols gently back-and-forth inside the visible sky band so reminders never drift off-screen.
 * Tapping a blimp (or completing its task in the Quest Log) pops & deflates it like an untied
 * balloon losing air: fizzing pixel puffs, wild squash/spin wobble, and spiraling off-screen!
 */
@Composable
fun PixelCitySkyBlimpFleet(
    tasks: List<TodoHomeTask>,
    externalDeflateTaskId: String?,
    onExternalDeflateConsumed: () -> Unit,
    isPaused: Boolean,
    onPopTask: (TodoHomeTask) -> Unit,
    modifier: Modifier = Modifier
) {
    val visibleTasks = remember(tasks) { tasks.take(5) }
    val deflating = remember { mutableStateListOf<DeflatingBlimp>() }
    val puffs = remember { mutableStateListOf<AirPuff>() }
    val lastKnownPositions = remember { HashMap<String, Triple<Float, Float, Boolean>>() }
    val haptic = LocalHapticFeedback.current
    val density = LocalDensity.current
    val pixelMotion = LocalPixelCityMotion.current
    var clockMs by remember { mutableLongStateOf(0L) }
    val startEpochMs = remember { System.currentTimeMillis() }

    val activeIds = remember(deflating.size) { deflating.map { it.id }.toSet() }
    val currentExternalConsume by rememberUpdatedState(onExternalDeflateConsumed)

    fun triggerDeflation(task: TodoHomeTask, xPx: Float, yPx: Float, facingRight: Boolean) {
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
                facingRight = facingRight,
                stripeColor = stripe,
                startMs = now,
                exitDirX = dirX,
                exitDirY = dirY,
                seed = (hash % 17) * 0.7f
            )
        )
        // Initial crisp pop starburst particles
        val burstColors = listOf(PixelGoldHi, PixelCream, PixelCyanSoft, stripe)
        for (i in 0 until 12) {
            val angle = (2.0 * PI * i / 12.0).toFloat()
            val spd = with(density) { (26.dp + ((i % 3) * 14).dp).toPx() } / 1000f
            puffs.add(
                AirPuff(
                    xPx = xPx,
                    yPx = yPx,
                    vxPx = cos(angle) * spd,
                    vyPx = sin(angle) * spd,
                    birthMs = now,
                    lifeMs = 420L + (i % 3) * 110L,
                    sizePx = with(density) { (if (i % 2 == 0) 4.dp else 3.dp).toPx() },
                    color = burstColors[i % burstColors.size]
                )
            )
        }
    }

    // Consume external deflation requests triggered by Quest Log checkboxes
    LaunchedEffect(externalDeflateTaskId) {
        val tid = externalDeflateTaskId ?: return@LaunchedEffect
        val task = visibleTasks.firstOrNull { it.id == tid }
        val pos = lastKnownPositions[tid]
        if (task != null && pos != null) {
            triggerDeflation(task, pos.first, pos.second, pos.third)
        }
        currentExternalConsume()
    }

    // Run lightweight animation loop ONLY when visible and non-empty (0 idle battery drain)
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
            // Spawn continuous fizzing air puffs behind deflating blimps & prune finished items
            val now = clockMs
            val pxUnit = with(density) { 2.4.dp.toPx() }
            for (i in deflating.lastIndex downTo 0) {
                val d = deflating[i]
                val elapsed = now - d.startMs
                if (elapsed >= 980L) {
                    deflating.removeAt(i)
                } else if (elapsed > 60L && puffs.size < 96 && (elapsed / 24L) != ((elapsed - 16L) / 24L)) {
                    val p = (elapsed / 980f).coerceIn(0f, 1f)
                    val accel = p * p
                    val bx = d.startXPx + d.exitDirX * accel * with(density) { 360.dp.toPx() } +
                        sin(p * 20f + d.seed) * with(density) { 30.dp.toPx() }
                    val by = d.startYPx + d.exitDirY * accel * with(density) { 260.dp.toPx() } +
                        cos(p * 17f + d.seed) * with(density) { 26.dp.toPx() }
                    puffs.add(
                        AirPuff(
                            xPx = bx,
                            yPx = by,
                            vxPx = -d.exitDirX * 0.045f * pxUnit,
                            vyPx = 0.02f * pxUnit + sin(now * 0.03f) * 0.02f * pxUnit,
                            birthMs = now,
                            lifeMs = 360L,
                            sizePx = with(density) { 3.5.dp.toPx() },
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

    BoxWithConstraints(
        modifier = modifier
            .fillMaxWidth()
            .graphicsLayer {
                val w = pixelMotion?.unlockWakeProgress?.floatValue ?: 1f
                if (w < 0.999f) {
                    val s = samplePixelCityWake(w, 0.28f)
                    alpha = s.eased
                    translationY = (1f - s.eased) * 6.dp.toPx()
                }
            }
    ) {
        val widthPx = with(density) { maxWidth.toPx() }
        val heightPx = with(density) { maxHeight.toPx() }
        val hullPx = with(density) { 2.4.dp.toPx() }
        val now = clockMs
        val blinkOn = ((now / 420L) % 2L) == 0L

        // Compute patrol coordinates for every active cruising blimp
        data class CruisingBlimp(
            val task: TodoHomeTask,
            val cx: Float,
            val cy: Float,
            val facingRight: Boolean
        )
        val cruising = visibleTasks.mapIndexedNotNull { idx, task ->
            if (task.id in activeIds) return@mapIndexedNotNull null
            val period = BlimpLanePeriodsMs[idx % BlimpLanePeriodsMs.size].toFloat()
            val phase = BlimpLanePhases[idx % BlimpLanePhases.size]
            val t = ((now / period) + phase) % 1f
            // Smooth triangle-sine back-and-forth patrol strictly inside 16%..84% of visible sky!
            val angle = t * 2f * PI.toFloat()
            val normX = 0.5f + 0.34f * sin(angle)
            val facingRight = cos(angle) >= 0f
            val bobY = sin(now * 0.0022f + idx * 1.9f) * with(density) { 3.5.dp.toPx() }
            val cx = normX * widthPx
            val cy = (BlimpLaneYFracs[idx % BlimpLaneYFracs.size] * heightPx) + bobY
            lastKnownPositions[task.id] = Triple(cx, cy, facingRight)
            CruisingBlimp(task = task, cx = cx, cy = cy, facingRight = facingRight)
        }

        // Draw-phase Canvas for cruising hulls + deflating blimps + fizzing air puffs
        Canvas(modifier = Modifier.fillMaxSize()) {
            cruising.forEach { b ->
                drawPixelBlimpHull(
                    cx = b.cx,
                    cy = b.cy,
                    px = hullPx,
                    facingRight = b.facingRight,
                    stripeColor = accentForTask(b.task),
                    blinkOn = blinkOn
                )
            }

            // Deflating untied-balloon blimps spiraling crazily off-screen
            deflating.forEach { d ->
                val p = ((now - d.startMs) / 980f).coerceIn(0f, 1f)
                val accel = p * p
                val bx = d.startXPx + d.exitDirX * accel * with(density) { 360.dp.toPx() } +
                    sin(p * 20f + d.seed) * with(density) { 30.dp.toPx() }
                val by = d.startYPx + d.exitDirY * accel * with(density) { 260.dp.toPx() } +
                    cos(p * 17f + d.seed) * with(density) { 26.dp.toPx() }
                val rotDeg = sin(p * 34f + d.seed) * 48f * (0.4f + p * 0.8f)
                val sc = (1f - p * 0.62f).coerceAtLeast(0.35f)
                rotate(degrees = rotDeg, pivot = Offset(bx, by)) {
                    scale(scaleX = sc, scaleY = sc, pivot = Offset(bx, by)) {
                        drawPixelBlimpHull(
                            cx = bx,
                            cy = by,
                            px = hullPx,
                            facingRight = d.facingRight,
                            stripeColor = d.stripeColor,
                            blinkOn = false,
                            deflateRatio = p
                        )
                    }
                }
            }

            // Fizzing pixel air puffs & pop starburst particles
            puffs.forEach { pf ->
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

        // Individual crisp banner + tap hitbox strictly over each cruising blimp (empty sky passes through!)
        cruising.forEach { b ->
            val accent = accentForTask(b.task)
            val label = remember(b.task.title) {
                b.task.title.trim().take(16).uppercase()
            }
            val hitW = 104.dp
            val hitH = 44.dp
            val hitWPx = with(density) { hitW.toPx() }
            val hitHPx = with(density) { hitH.toPx() }
            Box(
                modifier = Modifier
                    .offset {
                        IntOffset(
                            x = (b.cx - hitWPx * 0.5f).roundToInt(),
                            y = (b.cy - hitHPx * 0.42f).roundToInt()
                        )
                    }
                    .size(hitW, hitH)
                    .clickable(
                        interactionSource = remember { MutableInteractionSource() },
                        indication = null,
                        role = Role.Button,
                        onClickLabel = "Complete task ${b.task.title}"
                    ) {
                        haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                        triggerDeflation(b.task, b.cx, b.cy, b.facingRight)
                        onPopTask(b.task)
                    },
                contentAlignment = Alignment.BottomCenter
            ) {
                // Compact hanging pixel reminder tag beneath gondola
                Box(
                    modifier = Modifier
                        .padding(bottom = 1.dp)
                        .clip(RoundedCornerShape(3.dp))
                        .background(PixelInk.copy(alpha = 0.86f))
                        .border(1.dp, accent.copy(alpha = 0.85f), RoundedCornerShape(3.dp))
                        .padding(horizontal = 4.dp, vertical = 1.5.dp)
                ) {
                    Text(
                        text = label,
                        color = if (b.task.isOverdue) PixelCrimsonSoft else PixelCream,
                        fontSize = 6.5.sp,
                        fontFamily = PixelCityFontFamily,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                        letterSpacing = 0.2.sp
                    )
                }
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
    onOpenTaskDetail: (String) -> Unit,
    onOpenQuickAdd: () -> Unit,
    onOpenTodoApp: () -> Unit,
    modifier: Modifier = Modifier
) {
    val clampedOpacity = opacity.coerceIn(0f, 1f)
    val haptic = LocalHapticFeedback.current
    val pixelMotion = LocalPixelCityMotion.current
    val shape = RoundedCornerShape(8.dp)
    val rimAlpha = if (clampedOpacity <= 0.04f) 0.18f else (0.24f + 0.76f * clampedOpacity)
    val bgTop = Color(0xFF0D1224).copy(alpha = 0.94f * clampedOpacity)
    val bgBottom = Color(0xFF090C18).copy(alpha = 0.96f * clampedOpacity)
    val textShadow = Shadow(color = PixelInk, offset = Offset(1.2f, 1.5f), blurRadius = 2.5f)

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
                // Twin iron harbor mounting pegs below plaque when visible
                if (clampedOpacity >= 0.20f) {
                    val pegW = 5.dp.toPx()
                    val pegH = 8.dp.toPx()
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
                            color = Color(0xFF4A5B82).copy(alpha = pegAlpha),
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
            .border(1.dp, Color(0xFF6B81B3).copy(alpha = rimAlpha * 0.65f), shape)
            .padding(horizontal = 10.dp, vertical = 7.dp)
    ) {
        when {
            !todoState.isInstalled -> {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Text(
                        text = "QUEST LOG · INSTALL OBSIDIAN TODO",
                        color = PixelMuted,
                        fontSize = 8.5.sp,
                        fontFamily = PixelCityFontFamily,
                        style = TextStyle(shadow = textShadow)
                    )
                }
            }

            todoState.hasPermissionError -> {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Text(
                        text = "QUEST LOG · SIGNING MISMATCH",
                        color = PixelCrimsonSoft,
                        fontSize = 8.5.sp,
                        fontFamily = PixelCityFontFamily,
                        style = TextStyle(shadow = textShadow)
                    )
                }
            }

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

                    // Up to 3 actionable 1-tap rows
                    visible.forEach { task ->
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(30.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            // Crisp pixel checkbox with generous touch target
                            Box(
                                modifier = Modifier
                                    .size(30.dp)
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
                                        .size(16.dp)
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
                                fontSize = 12.5.sp,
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
                            val badgeText: String?
                            val badgeColor: Color
                            val badgeBg: Color
                            when {
                                task.isOverdue -> {
                                    badgeText = "! ${task.overdueDays.coerceAtLeast(1)}D"
                                    badgeColor = PixelCrimsonSoft
                                    badgeBg = PixelCrimson.copy(alpha = 0.24f)
                                }
                                task.isRecurring -> {
                                    badgeText = "WK"
                                    badgeColor = PixelCyanSoft
                                    badgeBg = PixelCyan.copy(alpha = 0.16f)
                                }
                                task.subtaskTotal > 0 -> {
                                    badgeText = "${task.subtaskDone}/${task.subtaskTotal}"
                                    badgeColor = PixelGoldHi
                                    badgeBg = PixelGold.copy(alpha = 0.18f)
                                }
                                else -> {
                                    badgeText = null
                                    badgeColor = Color.Transparent
                                    badgeBg = Color.Transparent
                                }
                            }
                            if (badgeText != null) {
                                Spacer(modifier = Modifier.width(6.dp))
                                Box(
                                    modifier = Modifier
                                        .clip(RoundedCornerShape(3.dp))
                                        .background(badgeBg)
                                        .border(0.8.dp, badgeColor.copy(alpha = 0.65f), RoundedCornerShape(3.dp))
                                        .padding(horizontal = 4.dp, vertical = 1.5.dp)
                                ) {
                                    Text(
                                        text = badgeText,
                                        color = badgeColor,
                                        fontSize = 7.sp,
                                        fontFamily = PixelCityFontFamily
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
                !todoState.isInstalled -> {
                    Text(
                        text = "Install Obsidian ToDo to show your Skincare & Workout routines here.",
                        color = PixelMuted,
                        fontSize = 12.sp
                    )
                }
                todoState.hasPermissionError -> {
                    Text(
                        text = "Signing key mismatch with Obsidian ToDo. Install matching release builds.",
                        color = PixelCrimsonSoft,
                        fontSize = 12.sp
                    )
                }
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
