package com.obsidian.launcher.ui.todo.components

import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.animateContentSize
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.expandVertically
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.scaleIn
import androidx.compose.animation.scaleOut
import androidx.compose.animation.shrinkVertically
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutVertically
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathMeasure
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.obsidian.launcher.core.todo.domain.TaskVisibilityEngine
import com.obsidian.launcher.core.todo.model.DayMasks
import com.obsidian.launcher.core.todo.model.MainTab
import com.obsidian.launcher.core.todo.model.RepeatType
import com.obsidian.launcher.core.todo.model.RoutineGroup
import com.obsidian.launcher.core.todo.model.SubtaskItem
import com.obsidian.launcher.core.todo.model.TaskItem
import com.obsidian.launcher.ui.todo.icons.TodoIcons
import com.obsidian.launcher.ui.todo.theme.FigtreeFontFamily
import com.obsidian.launcher.ui.todo.theme.LocalTodoPalette
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import java.time.format.DateTimeFormatter
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

private val LedgerEaseOut = CubicBezierEasing(0.22f, 1f, 0.36f, 1f)
private val ReminderTimeFormatter = DateTimeFormatter.ofPattern("h:mm a")

@Composable
fun MetaChip(
    label: String,
    icon: ImageVector? = null,
    tint: Color? = null,
    background: Color? = null,
    modifier: Modifier = Modifier
) {
    val palette = LocalTodoPalette.current
    val fg = tint ?: palette.inkSecondary
    val bg = background ?: palette.bgRecessed
    Row(
        modifier = modifier
            .clip(RoundedCornerShape(7.dp))
            .background(bg)
            .padding(horizontal = 8.dp, vertical = 3.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(4.dp)
    ) {
        if (icon != null) {
            Icon(
                imageVector = icon,
                contentDescription = null,
                tint = fg,
                modifier = Modifier.size(12.5.dp)
            )
        }
        Text(
            text = label,
            color = fg,
            style = TextStyle(
                fontFamily = FigtreeFontFamily,
                fontWeight = FontWeight.Medium,
                fontSize = 12.sp,
                lineHeight = 16.sp,
                fontFeatureSettings = "tnum"
            ),
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
    }
}

/**
 * Actionable task ledger row with Disney-principled staged check-off:
 * Press squash (0.86f) -> Spring overshoot (1.13f -> 1.0f) + radial hairline ink pulse
 * -> Animated checkmark stroke draw + strikethrough -> Collapse exit.
 */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun TodoCheckRow(
    task: TaskItem,
    isOverdue: Boolean,
    overdueDays: Int,
    expanded: Boolean,
    onToggleComplete: () -> Unit,
    onToggleExpand: () -> Unit,
    onOpenDetail: () -> Unit,
    onToggleSubtask: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    val palette = LocalTodoPalette.current
    val haptic = LocalHapticFeedback.current
    val scope = rememberCoroutineScope()

    var isCompleting by remember(task.id) { mutableStateOf(false) }
    val pulseProgress = remember(task.id) { Animatable(0f) }
    val checkDrawProgress = remember(task.id) { Animatable(0f) }

    val checkInteraction = remember { MutableInteractionSource() }
    val checkPressed by checkInteraction.collectIsPressedAsState()
    val ringScale by animateFloatAsState(
        targetValue = when {
            isCompleting -> 1.12f
            checkPressed -> 0.86f
            else -> 1f
        },
        animationSpec = spring(dampingRatio = 0.56f, stiffness = 640f),
        label = "ring_scale"
    )
    val ringFill by animateColorAsState(
        targetValue = if (isCompleting) palette.successInk else Color.Transparent,
        animationSpec = tween(160, easing = LedgerEaseOut),
        label = "ring_fill"
    )
    val ringBorder by animateColorAsState(
        targetValue = when {
            isCompleting -> palette.successInk
            isOverdue -> palette.overdueInk
            checkPressed -> palette.accentInk
            else -> palette.borderStrong
        },
        animationSpec = tween(140),
        label = "ring_border"
    )
    val chevronRot by animateFloatAsState(
        targetValue = if (expanded) 180f else 0f,
        animationSpec = spring(dampingRatio = 0.72f, stiffness = 500f),
        label = "chevron_rot"
    )
    val collapseOffset by animateDpAsState(
        targetValue = if (isCompleting) 14.dp else 0.dp,
        animationSpec = tween(220, delayMillis = 90, easing = LedgerEaseOut),
        label = "row_slide"
    )
    val rowAlpha by animateFloatAsState(
        targetValue = if (isCompleting) 0f else 1f,
        animationSpec = tween(200, delayMillis = 90, easing = LedgerEaseOut),
        label = "row_alpha"
    )

    val triggerComplete: () -> Unit = {
        if (!isCompleting) {
            isCompleting = true
            haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove)
            scope.launch {
                launch { pulseProgress.animateTo(1f, tween(300, easing = LedgerEaseOut)) }
                launch { checkDrawProgress.animateTo(1f, tween(170, easing = LedgerEaseOut)) }
                delay(250)
                onToggleComplete()
            }
        }
    }

    val reminderLabel = remember(task.effectiveReminderMs, task.timerDurationMs, task.snoozedUntilMs) {
        val ms = task.effectiveReminderMs ?: return@remember null
        val t = Instant.ofEpochMilli(ms).atZone(ZoneId.systemDefault()).toLocalTime()
        t.format(ReminderTimeFormatter)
    }

    val hasSubtasks = task.subtaskTotal > 0

    Column(
        modifier = modifier
            .fillMaxWidth()
            .graphicsLayer {
                translationX = collapseOffset.toPx()
                alpha = rowAlpha
            }
            .animateContentSize(spring(dampingRatio = 0.85f, stiffness = 460f))
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .heightIn(min = 54.dp)
                .padding(vertical = 5.dp),
            verticalAlignment = Alignment.Top
        ) {
            // Tactile 44x44 check hit target with radial pulse + stroke draw
            Box(
                modifier = Modifier
                    .offset(x = (-10).dp)
                    .size(44.dp)
                    .clickable(
                        interactionSource = checkInteraction,
                        indication = null,
                        onClick = triggerComplete
                    ),
                contentAlignment = Alignment.Center
            ) {
                Canvas(
                    modifier = Modifier
                        .size(22.dp)
                        .graphicsLayer {
                            scaleX = ringScale
                            scaleY = ringScale
                        }
                ) {
                    val radius = size.minDimension / 2f
                    val center = Offset(size.width / 2f, size.height / 2f)
                    if (pulseProgress.value > 0f && pulseProgress.value < 1f) {
                        val p = pulseProgress.value
                        drawCircle(
                            color = palette.successInk.copy(alpha = (1f - p) * 0.45f),
                            radius = radius * (1f + 0.68f * p),
                            center = center,
                            style = Stroke(width = 1.6.dp.toPx())
                        )
                    }
                    drawCircle(color = ringFill, radius = radius, center = center)
                    drawCircle(
                        color = ringBorder,
                        radius = radius,
                        center = center,
                        style = Stroke(width = 1.75.dp.toPx())
                    )
                    if (checkDrawProgress.value > 0f) {
                        val full = Path().apply {
                            moveTo(size.width * 0.27f, size.height * 0.52f)
                            lineTo(size.width * 0.44f, size.height * 0.69f)
                            lineTo(size.width * 0.74f, size.height * 0.35f)
                        }
                        val segment = Path()
                        PathMeasure().apply {
                            setPath(full, false)
                            getSegment(0f, length * checkDrawProgress.value, segment, true)
                        }
                        drawPath(
                            path = segment,
                            color = palette.onSuccess,
                            style = Stroke(
                                width = 2.2.dp.toPx(),
                                cap = StrokeCap.Round,
                                join = StrokeJoin.Round
                            )
                        )
                    }
                }
            }

            // Title & Meta
            Column(
                modifier = Modifier
                    .weight(1f)
                    .heightIn(min = 44.dp)
                    .clickable(
                        interactionSource = remember { MutableInteractionSource() },
                        indication = null,
                        onClick = onOpenDetail
                    )
                    .padding(top = 9.dp, bottom = 8.dp),
                verticalArrangement = Arrangement.Center
            ) {
                Text(
                    text = task.title,
                    color = if (isCompleting) palette.inkMuted else palette.inkPrimary,
                    textDecoration = if (isCompleting) TextDecoration.LineThrough else TextDecoration.None,
                    style = TextStyle(
                        fontFamily = FigtreeFontFamily,
                        fontWeight = FontWeight.Medium,
                        fontSize = 15.5.sp,
                        lineHeight = 22.sp,
                        letterSpacing = (-0.1).sp
                    ),
                    maxLines = 2,
                    overflow = TextOverflow.Ellipsis
                )

                val hasAnyMeta = isOverdue || task.isRecurring || reminderLabel != null || task.timerDurationMs != null || hasSubtasks
                if (hasAnyMeta) {
                    Spacer(Modifier.height(6.dp))
                    FlowRow(
                        horizontalArrangement = Arrangement.spacedBy(6.dp),
                        verticalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        if (isOverdue) {
                            MetaChip(
                                label = TaskVisibilityEngine.formatOverdueLabel(overdueDays),
                                icon = TodoIcons.Clock,
                                tint = palette.overdueInk,
                                background = palette.overdueSoft
                            )
                        }
                        if (task.isRecurring) {
                            val label = when (task.repeatType) {
                                RepeatType.DAILY -> "Daily"
                                RepeatType.WEEKDAYS -> "Weekdays"
                                RepeatType.WEEKLY -> "Weekly · ${DayMasks.formatMask(task.repeatDaysMask)}"
                                RepeatType.NONE -> ""
                            }
                            MetaChip(
                                label = label,
                                icon = TodoIcons.Repeat,
                                tint = palette.accentInk,
                                background = palette.accentSoft
                            )
                        }
                        if (task.timerDurationMs != null && task.snoozedUntilMs == null) {
                            val mins = (task.timerDurationMs / 60_000L).toInt().coerceAtLeast(1)
                            val remStr = reminderLabel?.let { " · $it" }.orEmpty()
                            MetaChip(
                                label = "${formatDurationShort(mins)}$remStr",
                                icon = TodoIcons.Timer
                            )
                        } else if (reminderLabel != null) {
                            MetaChip(label = reminderLabel, icon = TodoIcons.Bell)
                        }
                        if (hasSubtasks) {
                            val allSubDone = task.subtaskDone == task.subtaskTotal
                            AnimatedContent(
                                targetState = "${task.subtaskDone}/${task.subtaskTotal}",
                                transitionSpec = {
                                    (slideInVertically { -it / 2 } + fadeIn(tween(150)))
                                        .togetherWith(slideOutVertically { it / 2 } + fadeOut(tween(120)))
                                },
                                label = "sub_ratio"
                            ) { ratio ->
                                MetaChip(
                                    label = ratio,
                                    icon = TodoIcons.Subtask,
                                    tint = if (allSubDone) palette.successInk else palette.inkSecondary,
                                    background = if (allSubDone) palette.successSoft else palette.bgRecessed
                                )
                            }
                        }
                    }
                }
            }

            if (hasSubtasks) {
                Box(
                    modifier = Modifier
                        .offset(x = 10.dp)
                        .size(44.dp)
                        .clickable(
                            interactionSource = remember { MutableInteractionSource() },
                            indication = null,
                            onClick = onToggleExpand
                        ),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(
                        imageVector = TodoIcons.ChevronDown,
                        contentDescription = if (expanded) "Collapse subtasks" else "Expand subtasks",
                        tint = if (expanded) palette.inkPrimary else palette.inkMuted,
                        modifier = Modifier
                            .size(18.dp)
                            .graphicsLayer { rotationZ = chevronRot }
                    )
                }
            }
        }

        // Inline collapsible subtask tree
        AnimatedVisibility(
            visible = hasSubtasks && expanded,
            enter = expandVertically(tween(200, easing = LedgerEaseOut)) + fadeIn(tween(160)),
            exit = shrinkVertically(tween(170, easing = LedgerEaseOut)) + fadeOut(tween(130))
        ) {
            SubtaskInlineTree(
                subtasks = task.subtasks,
                allDone = task.subtaskTotal > 0 && task.subtaskDone == task.subtaskTotal,
                onToggleSubtask = onToggleSubtask,
                onCompleteParent = triggerComplete
            )
        }

        HorizontalDivider(thickness = 1.dp, color = palette.borderHairline)
    }
}

@Composable
private fun SubtaskInlineTree(
    subtasks: List<SubtaskItem>,
    allDone: Boolean,
    onToggleSubtask: (String) -> Unit,
    onCompleteParent: () -> Unit
) {
    val palette = LocalTodoPalette.current
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(start = 24.dp, bottom = 12.dp),
        verticalArrangement = Arrangement.spacedBy(2.dp)
    ) {
        subtasks.forEach { st ->
            val bg by animateColorAsState(
                targetValue = if (st.isDone) palette.successInk else Color.Transparent,
                animationSpec = tween(150),
                label = "sub_bg"
            )
            val border by animateColorAsState(
                targetValue = if (st.isDone) palette.successInk else palette.borderStrong,
                animationSpec = tween(150),
                label = "sub_border"
            )
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .heightIn(min = 44.dp)
                    .clip(RoundedCornerShape(8.dp))
                    .clickable { onToggleSubtask(st.id) }
                    .padding(end = 8.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Box(modifier = Modifier.size(40.dp), contentAlignment = Alignment.Center) {
                    Box(
                        modifier = Modifier
                            .size(18.dp)
                            .clip(CircleShape)
                            .background(bg)
                            .border(1.5.dp, border, CircleShape),
                        contentAlignment = Alignment.Center
                    ) {
                        if (st.isDone) {
                            Icon(
                                imageVector = TodoIcons.Check,
                                contentDescription = null,
                                tint = palette.onSuccess,
                                modifier = Modifier.size(11.dp)
                            )
                        }
                    }
                }
                Text(
                    text = st.title,
                    color = if (st.isDone) palette.inkMuted else palette.inkPrimary,
                    textDecoration = if (st.isDone) TextDecoration.LineThrough else TextDecoration.None,
                    fontSize = 14.sp,
                    lineHeight = 20.sp
                )
            }
        }

        AnimatedVisibility(
            visible = allDone,
            enter = scaleIn(initialScale = 0.88f, animationSpec = spring(0.70f, 520f)) + fadeIn(tween(150)),
            exit = scaleOut(targetScale = 0.90f) + fadeOut(tween(120))
        ) {
            Row(
                modifier = Modifier
                    .padding(start = 8.dp, top = 6.dp)
                    .heightIn(min = 38.dp)
                    .clip(CircleShape)
                    .background(palette.successSoft)
                    .clickable(onClick = onCompleteParent)
                    .padding(horizontal = 14.dp, vertical = 8.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                Icon(
                    imageVector = TodoIcons.Check,
                    contentDescription = null,
                    tint = palette.successInk,
                    modifier = Modifier.size(14.dp)
                )
                Text(
                    text = "All done — complete task",
                    color = palette.successInk,
                    fontSize = 12.5.sp,
                    fontWeight = FontWeight.SemiBold
                )
            }
        }
    }
}

/**
 * Strictly READ-ONLY weekly reference folio block (ZERO checkboxes, ZERO completion tracking).
 */
@Composable
fun RoutineFolioBlock(
    routine: RoutineGroup,
    dayOfWeek: Int,
    isEditing: Boolean,
    onStartEdit: () -> Unit,
    onCancelEdit: () -> Unit,
    onSaveDay: (List<Pair<String, String>>) -> Unit,
    onDeleteRoutine: () -> Unit,
    modifier: Modifier = Modifier
) {
    val palette = LocalTodoPalette.current
    val dayEntries = remember(routine.entries, dayOfWeek) {
        routine.entries.filter { it.dayOfWeek == dayOfWeek }.sortedBy { it.sortOrder }
    }
    val editTexts = remember(routine.id, dayOfWeek, isEditing) {
        mutableStateListOf<String>().apply {
            if (dayEntries.isEmpty()) add("")
            else dayEntries.forEach { add(it.contentText) }
        }
    }
    val editLabels = remember(routine.id, dayOfWeek, isEditing) {
        mutableStateListOf<String>().apply {
            if (dayEntries.isEmpty()) add("Reference")
            else dayEntries.forEach { add(it.slotLabel ?: "Reference") }
        }
    }

    Column(
        modifier = modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(14.dp))
            .background(palette.bgSurface)
            .border(1.dp, palette.borderHairline, RoundedCornerShape(14.dp))
            .animateContentSize(spring(dampingRatio = 0.85f, stiffness = 460f))
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .heightIn(min = 52.dp)
                .padding(start = 16.dp, end = 6.dp, top = 6.dp, bottom = 6.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Text(
                    text = routine.name,
                    color = palette.inkPrimary,
                    fontSize = 16.sp,
                    fontWeight = FontWeight.SemiBold,
                    letterSpacing = (-0.15).sp
                )
                if (!routine.categoryTag.isNullOrBlank()) {
                    Text(
                        text = routine.categoryTag,
                        color = palette.inkSecondary,
                        fontSize = 11.5.sp,
                        fontWeight = FontWeight.Medium,
                        modifier = Modifier
                            .clip(CircleShape)
                            .background(palette.bgRecessed)
                            .padding(horizontal = 8.dp, vertical = 2.dp)
                    )
                }
            }
            if (!isEditing) {
                Box(
                    modifier = Modifier
                        .size(44.dp)
                        .clip(RoundedCornerShape(10.dp))
                        .clickable(onClick = onStartEdit),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(
                        imageVector = TodoIcons.Edit,
                        contentDescription = "Edit ${routine.name}",
                        tint = palette.inkSecondary,
                        modifier = Modifier.size(18.dp)
                    )
                }
            }
        }

        HorizontalDivider(thickness = 1.dp, color = palette.borderHairline)

        if (isEditing) {
            editLabels.forEachIndexed { idx, slotName ->
                if (idx > 0) HorizontalDivider(thickness = 1.dp, color = palette.borderHairline)
                Column(modifier = Modifier.padding(16.dp)) {
                    SlotLabelRow(slotName)
                    Spacer(Modifier.height(8.dp))
                    OutlinedTextField(
                        value = editTexts[idx],
                        onValueChange = { editTexts[idx] = it },
                        placeholder = { Text("One line per item...", fontSize = 14.sp, color = palette.inkMuted) },
                        modifier = Modifier
                            .fillMaxWidth()
                            .heightIn(min = 84.dp),
                        shape = RoundedCornerShape(10.dp),
                        colors = OutlinedTextFieldDefaults.colors(
                            focusedBorderColor = palette.accentInk,
                            unfocusedBorderColor = palette.borderStrong,
                            focusedContainerColor = palette.bgRecessed,
                            unfocusedContainerColor = palette.bgRecessed,
                            focusedTextColor = palette.inkPrimary,
                            unfocusedTextColor = palette.inkPrimary,
                            cursorColor = palette.accentInk
                        )
                    )
                }
            }
            HorizontalDivider(thickness = 1.dp, color = palette.borderHairline)
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 14.dp, vertical = 10.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Box(
                    modifier = Modifier
                        .heightIn(min = 42.dp)
                        .clip(RoundedCornerShape(10.dp))
                        .background(palette.dangerSoft)
                        .clickable(onClick = onDeleteRoutine)
                        .padding(horizontal = 14.dp, vertical = 10.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Text("Delete", color = palette.dangerInk, fontSize = 13.sp, fontWeight = FontWeight.SemiBold)
                }
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    Box(
                        modifier = Modifier
                            .heightIn(min = 42.dp)
                            .clip(RoundedCornerShape(10.dp))
                            .background(palette.bgRecessed)
                            .border(1.dp, palette.borderHairline, RoundedCornerShape(10.dp))
                            .clickable(onClick = onCancelEdit)
                            .padding(horizontal = 14.dp, vertical = 10.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        Text("Cancel", color = palette.inkPrimary, fontSize = 13.sp, fontWeight = FontWeight.Medium)
                    }
                    Box(
                        modifier = Modifier
                            .heightIn(min = 42.dp)
                            .clip(RoundedCornerShape(10.dp))
                            .background(palette.accentInk)
                            .clickable {
                                onSaveDay(editLabels.indices.map { editLabels[it] to editTexts[it] })
                            }
                            .padding(horizontal = 16.dp, vertical = 10.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        Text("Save", color = palette.onAccent, fontSize = 13.sp, fontWeight = FontWeight.SemiBold)
                    }
                }
            }
        } else {
            val nonEmpty = dayEntries.filter { it.contentText.isNotBlank() }
            if (nonEmpty.isEmpty()) {
                Text(
                    text = "Nothing set for ${DayMasks.shortLabel(dayOfWeek)}. Tap edit to add your reference plan.",
                    color = palette.inkMuted,
                    fontSize = 13.5.sp,
                    lineHeight = 20.sp,
                    modifier = Modifier.padding(16.dp)
                )
            } else {
                nonEmpty.forEachIndexed { idx, entry ->
                    if (idx > 0) HorizontalDivider(thickness = 1.dp, color = palette.borderHairline)
                    Column(modifier = Modifier.padding(horizontal = 16.dp, vertical = 14.dp)) {
                        if (!entry.slotLabel.isNullOrBlank()) {
                            SlotLabelRow(entry.slotLabel)
                            Spacer(Modifier.height(6.dp))
                        }
                        entry.contentText.lines()
                            .map { it.trim() }
                            .filter { it.isNotEmpty() }
                            .forEach { line ->
                                Row(
                                    modifier = Modifier.padding(vertical = 2.dp),
                                    verticalAlignment = Alignment.Top
                                ) {
                                    Box(
                                        modifier = Modifier
                                            .padding(top = 8.5.dp, end = 9.dp)
                                            .size(4.dp)
                                            .clip(CircleShape)
                                            .background(palette.inkMuted)
                                    )
                                    Text(
                                        text = line,
                                        color = palette.inkPrimary,
                                        fontSize = 14.5.sp,
                                        lineHeight = 21.sp
                                    )
                                }
                            }
                    }
                }
            }
        }
    }
}

@Composable
private fun SlotLabelRow(slotLabel: String) {
    val palette = LocalTodoPalette.current
    val icon = when {
        slotLabel.contains("night", ignoreCase = true) -> TodoIcons.Moon
        slotLabel.contains("evening", ignoreCase = true) || slotLabel.contains("morning", ignoreCase = true) -> TodoIcons.Sun
        else -> TodoIcons.Activity
    }
    Row(
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(6.dp)
    ) {
        Icon(imageVector = icon, contentDescription = null, tint = palette.accentInk, modifier = Modifier.size(13.5.dp))
        Text(
            text = slotLabel,
            color = palette.accentInk,
            fontSize = 12.5.sp,
            fontWeight = FontWeight.SemiBold
        )
    }
}

@Composable
fun WeekdayPillStrip(
    selectedDayOfWeek: Int,
    todayDayOfWeek: Int,
    weekDates: List<LocalDate>,
    onSelectDay: (Int) -> Unit,
    modifier: Modifier = Modifier
) {
    val palette = LocalTodoPalette.current
    Row(
        modifier = modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.spacedBy(4.dp)
    ) {
        weekDates.forEachIndexed { idx, date ->
            val dow = idx + 1
            val selected = dow == selectedDayOfWeek
            val isToday = dow == todayDayOfWeek
            val bg by animateColorAsState(
                targetValue = if (selected) palette.bgSurface else Color.Transparent,
                animationSpec = tween(160),
                label = "day_bg"
            )
            val borderColor by animateColorAsState(
                targetValue = if (selected) palette.borderStrong else Color.Transparent,
                animationSpec = tween(160),
                label = "day_border"
            )
            Box(
                modifier = Modifier
                    .weight(1f)
                    .height(58.dp)
                    .clip(RoundedCornerShape(12.dp))
                    .background(bg)
                    .border(1.dp, borderColor, RoundedCornerShape(12.dp))
                    .clickable { onSelectDay(dow) },
                contentAlignment = Alignment.Center
            ) {
                Column(
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(2.dp),
                    modifier = Modifier.padding(bottom = 5.dp)
                ) {
                    Text(
                        text = DayMasks.shortLabel(dow),
                        color = if (selected) palette.accentInk else palette.inkSecondary,
                        fontSize = 11.5.sp,
                        fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Medium
                    )
                    Text(
                        text = date.dayOfMonth.toString(),
                        color = if (selected) palette.inkPrimary else palette.inkSecondary,
                        style = TextStyle(
                            fontFamily = FigtreeFontFamily,
                            fontWeight = FontWeight.SemiBold,
                            fontSize = 14.sp,
                            fontFeatureSettings = "tnum"
                        )
                    )
                }
                if (isToday) {
                    Box(
                        modifier = Modifier
                            .align(Alignment.BottomCenter)
                            .padding(bottom = 5.dp)
                            .size(4.dp)
                            .clip(CircleShape)
                            .background(palette.accentInk)
                    )
                }
            }
        }
    }
}

@Composable
fun TodoBottomNavBar(
    currentTab: MainTab,
    onSelectTab: (MainTab) -> Unit,
    modifier: Modifier = Modifier
) {
    val palette = LocalTodoPalette.current
    Column(
        modifier = modifier
            .fillMaxWidth()
            .background(palette.bgSurface)
    ) {
        HorizontalDivider(thickness = 1.dp, color = palette.borderHairline)
        BoxWithConstraints(
            modifier = Modifier
                .fillMaxWidth()
                .navigationBarsPadding()
                .height(64.dp)
        ) {
            val tabWidth = maxWidth / MainTab.entries.size
            val indicatorOffset by animateDpAsState(
                targetValue = tabWidth * currentTab.ordinal,
                animationSpec = spring(dampingRatio = 0.80f, stiffness = 520f),
                label = "nav_indicator"
            )
            // Subtle sliding top hairline indicator
            Box(
                modifier = Modifier
                    .offset(x = indicatorOffset + (tabWidth - 28.dp) / 2f)
                    .width(28.dp)
                    .height(2.5.dp)
                    .clip(CircleShape)
                    .background(palette.accentInk)
            )
            Row(modifier = Modifier.fillMaxWidth()) {
                MainTab.entries.forEach { tab ->
                    val selected = tab == currentTab
                    val tint by animateColorAsState(
                        targetValue = if (selected) palette.accentInk else palette.inkSecondary,
                        animationSpec = tween(150),
                        label = "nav_tint"
                    )
                    val icon = when (tab) {
                        MainTab.TODAY -> TodoIcons.Today
                        MainTab.UPCOMING -> TodoIcons.Upcoming
                        MainTab.ROUTINES -> TodoIcons.Routines
                        MainTab.DONE -> TodoIcons.Done
                    }
                    Column(
                        modifier = Modifier
                            .weight(1f)
                            .height(64.dp)
                            .clickable(
                                interactionSource = remember { MutableInteractionSource() },
                                indication = null,
                                onClick = { onSelectTab(tab) }
                            ),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.Center
                    ) {
                        Icon(
                            imageVector = icon,
                            contentDescription = tab.label,
                            tint = tint,
                            modifier = Modifier.size(20.dp)
                        )
                        Spacer(Modifier.height(4.dp))
                        Text(
                            text = tab.label,
                            color = tint,
                            fontSize = 11.5.sp,
                            fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Medium
                        )
                    }
                }
            }
        }
    }
}

@Composable
fun TactileFab(
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val palette = LocalTodoPalette.current
    val haptic = LocalHapticFeedback.current
    val interaction = remember { MutableInteractionSource() }
    val pressed by interaction.collectIsPressedAsState()
    val scale by animateFloatAsState(
        targetValue = if (pressed) 0.91f else 1f,
        animationSpec = spring(dampingRatio = 0.62f, stiffness = 620f),
        label = "fab_scale"
    )
    Box(
        modifier = modifier
            .size(54.dp)
            .graphicsLayer {
                scaleX = scale
                scaleY = scale
            }
            .clip(RoundedCornerShape(16.dp))
            .background(palette.accentInk)
            .clickable(
                interactionSource = interaction,
                indication = null,
                onClick = {
                    haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                    onClick()
                }
            ),
        contentAlignment = Alignment.Center
    ) {
        Icon(
            imageVector = TodoIcons.Plus,
            contentDescription = "Add task",
            tint = palette.onAccent,
            modifier = Modifier.size(24.dp)
        )
    }
}

@Composable
fun UndoSnackbar(
    visible: Boolean,
    message: String,
    actionLabel: String?,
    onAction: (() -> Unit)?,
    modifier: Modifier = Modifier
) {
    val palette = LocalTodoPalette.current
    AnimatedVisibility(
        visible = visible,
        enter = slideInVertically(
            initialOffsetY = { it / 2 },
            animationSpec = spring(dampingRatio = 0.80f, stiffness = 480f)
        ) + fadeIn(tween(150)),
        exit = slideOutVertically(
            targetOffsetY = { it / 2 },
            animationSpec = tween(160, easing = LedgerEaseOut)
        ) + fadeOut(tween(140)),
        modifier = modifier
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .heightIn(min = 50.dp)
                .clip(RoundedCornerShape(12.dp))
                .background(palette.bgSurface)
                .border(1.dp, palette.borderStrong, RoundedCornerShape(12.dp))
                .padding(start = 16.dp, end = 8.dp, top = 4.dp, bottom = 4.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Text(
                text = message,
                color = palette.inkPrimary,
                fontSize = 13.5.sp,
                fontWeight = FontWeight.Medium,
                modifier = Modifier.weight(1f)
            )
            if (actionLabel != null && onAction != null) {
                Box(
                    modifier = Modifier
                        .heightIn(min = 44.dp)
                        .clip(RoundedCornerShape(8.dp))
                        .clickable(onClick = onAction)
                        .padding(horizontal = 12.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = actionLabel,
                        color = palette.accentInk,
                        fontSize = 13.5.sp,
                        fontWeight = FontWeight.Bold
                    )
                }
            }
        }
    }
}
