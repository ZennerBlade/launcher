package com.obsidian.launcher.feature.todo.widgets

import android.view.HapticFeedbackConstants
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.obsidian.launcher.core.todo.ObsidianTodoUiState
import com.obsidian.launcher.core.todo.TodoHomeTask
import com.obsidian.launcher.ui.components.ObsidianSpatialCard
import com.obsidian.launcher.ui.glass.LauncherIcons
import com.obsidian.launcher.ui.theme.LocalLauncherTheme

private val DayLetters = listOf("M", "T", "W", "T", "F", "S", "S")
private val DayShortLabels = listOf("MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN")

/**
 * Actionable Home Page 0 Tasks card for **Obsidian Default** (smoked glass) and
 * **Encased Thick Glass** (refractive molded crystal via [ObsidianSpatialCard]).
 * Zero infinite idle animations — 1 Hz LTPO safe.
 */
@Composable
fun ThemedHomeTasksCard(
    todoState: ObsidianTodoUiState,
    onToggleTask: (TodoHomeTask) -> Unit,
    onToggleSubtask: (String) -> Unit = {},
    onOpenTaskDetail: (String) -> Unit,
    onOpenQuickAdd: () -> Unit,
    onOpenTodoApp: () -> Unit,
    modifier: Modifier = Modifier
) {
    val surfaces = LocalLauncherTheme.current.surfaces
    val isLight = surfaces.isLightGlass
    val isThickGlass = surfaces.useThickMoldedGlass
    val view = LocalView.current
    var expandedTaskIds by remember { mutableStateOf(setOf<String>()) }

    val primaryInk = if (isLight) Color(0xFF14181F) else Color(0xFFF4F4F6)
    val secondaryInk = if (isLight) Color(0xFF475061) else Color(0x99FFFFFF)
    val mutedInk = if (isLight) Color(0xFF6B7485) else Color(0x6EFFFFFF)
    val hairlineColor = if (isLight) Color(0x1C0E1116) else Color(0x1AFFFFFF)
    val pillBg = if (isLight) Color(0x1814181F) else Color(0x1FFFFFFF)
    val pillBorder = if (isLight) Color(0x2614181F) else Color(0x2EFFFFFF)
    val checkBorder = if (isLight) Color(0x6614181F) else Color(0x80FFFFFF)
    val checkFill = if (isLight) Color(0x1014181F) else Color(0x14FFFFFF)
    val overdueInk = if (isLight) Color(0xFFB45309) else Color(0xFFFBBF24)
    val overdueBg = if (isLight) Color(0x1FB45309) else Color(0x24F59E0B)
    val recurringInk = if (isLight) Color(0xFF0F766E) else Color(0xFF5EEAD4)
    val recurringBg = if (isLight) Color(0x1A0F766E) else Color(0x1F2DD4BF)
    val allClearDot = if (isLight) Color(0xFF0F766E) else Color(0xFF34D399)

    val corner = if (isThickGlass) 26.dp else 22.dp
    val tasks = todoState.tasks
    val visibleTasks = remember(tasks) { tasks.take(3) }
    val remainingCount = (tasks.size - visibleTasks.size).coerceAtLeast(0)

    ObsidianSpatialCard(
        cornerRadius = corner,
        stackedOnGlass = false,
        modifier = modifier.fillMaxWidth()
    ) {
        if (tasks.isEmpty()) {
            // Serene compact empty bar
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .heightIn(min = 46.dp)
                    .clickable(
                        interactionSource = remember { MutableInteractionSource() },
                        indication = null,
                        role = Role.Button,
                        onClick = onOpenQuickAdd
                    )
                    .padding(horizontal = 16.dp, vertical = 10.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Box(
                    modifier = Modifier
                        .size(7.dp)
                        .clip(CircleShape)
                        .background(allClearDot)
                )
                Spacer(modifier = Modifier.width(10.dp))
                Text(
                    text = "All clear for today",
                    color = secondaryInk,
                    fontSize = 13.sp,
                    fontWeight = FontWeight.Medium,
                    modifier = Modifier
                        .weight(1f)
                        .clickable(
                            interactionSource = remember { MutableInteractionSource() },
                            indication = null,
                            onClick = onOpenTodoApp
                        )
                )
                Row(
                    modifier = Modifier
                        .clip(CircleShape)
                        .background(pillBg)
                        .border(0.75.dp, pillBorder, CircleShape)
                        .clickable(onClick = onOpenQuickAdd)
                        .padding(horizontal = 10.dp, vertical = 4.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(3.dp)
                ) {
                    Icon(
                        imageVector = LauncherIcons.Add,
                        contentDescription = "Add task",
                        tint = primaryInk,
                        modifier = Modifier.size(12.dp)
                    )
                    Text(
                        text = "Add",
                        color = primaryInk,
                        fontSize = 11.5.sp,
                        fontWeight = FontWeight.SemiBold
                    )
                }
            }
        } else {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 14.dp, vertical = 11.dp)
            ) {
                // Header row
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(start = 2.dp, bottom = 4.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(
                        modifier = Modifier
                            .weight(1f)
                            .clickable(
                                interactionSource = remember { MutableInteractionSource() },
                                indication = null,
                                onClick = onOpenTodoApp
                            ),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(7.dp)
                    ) {
                        Text(
                            text = "Today",
                            color = primaryInk,
                            fontSize = 13.5.sp,
                            fontWeight = FontWeight.SemiBold,
                            letterSpacing = (-0.15).sp
                        )
                        Box(
                            modifier = Modifier
                                .clip(CircleShape)
                                .background(pillBg)
                                .padding(horizontal = 7.dp, vertical = 1.5.dp),
                            contentAlignment = Alignment.Center
                        ) {
                            Text(
                                text = tasks.size.toString(),
                                color = secondaryInk,
                                fontSize = 10.5.sp,
                                fontWeight = FontWeight.SemiBold,
                                style = TextStyle(fontFeatureSettings = "tnum")
                            )
                        }
                    }
                    Text(
                        text = "All ›",
                        color = secondaryInk,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Medium,
                        modifier = Modifier
                            .clip(RoundedCornerShape(8.dp))
                            .clickable(onClick = onOpenTodoApp)
                            .padding(horizontal = 8.dp, vertical = 4.dp)
                    )
                    Spacer(modifier = Modifier.width(4.dp))
                    Box(
                        modifier = Modifier
                            .size(28.dp)
                            .clip(CircleShape)
                            .background(pillBg)
                            .border(0.75.dp, pillBorder, CircleShape)
                            .clickable(role = Role.Button, onClick = onOpenQuickAdd),
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(
                            imageVector = LauncherIcons.Add,
                            contentDescription = "Add task",
                            tint = primaryInk,
                            modifier = Modifier.size(14.dp)
                        )
                    }
                }

                // Actionable rows (up to 3)
                visibleTasks.forEachIndexed { idx, task ->
                    if (idx > 0) {
                        HorizontalDivider(
                            thickness = 0.65.dp,
                            color = hairlineColor,
                            modifier = Modifier.padding(start = 34.dp)
                        )
                    }
                    val hasSubtasks = task.subtaskTotal > 0 && task.subtasks.isNotEmpty()
                    val isExpanded = hasSubtasks && task.id in expandedTaskIds
                    Column(modifier = Modifier.fillMaxWidth()) {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .heightIn(min = 38.dp)
                                .clip(RoundedCornerShape(10.dp))
                                .clickable { onOpenTaskDetail(task.id) }
                                .padding(vertical = 3.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            // Tactile circular check well (generous hit target)
                            Box(
                                modifier = Modifier
                                    .size(34.dp)
                                    .clip(CircleShape)
                                    .clickable(
                                        interactionSource = remember { MutableInteractionSource() },
                                        indication = null,
                                        role = Role.Checkbox,
                                        onClick = {
                                            view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
                                            onToggleTask(task)
                                        }
                                    ),
                                contentAlignment = Alignment.Center
                            ) {
                                Box(
                                    modifier = Modifier
                                        .size(18.dp)
                                        .clip(CircleShape)
                                        .background(checkFill)
                                        .border(
                                            width = 1.4.dp,
                                            color = if (task.isOverdue) overdueInk else checkBorder,
                                            shape = CircleShape
                                        )
                                )
                            }

                            Text(
                                text = task.title,
                                color = primaryInk,
                                fontSize = 13.5.sp,
                                fontWeight = FontWeight.Medium,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis,
                                modifier = Modifier
                                    .weight(1f)
                                    .padding(end = 8.dp)
                            )

                            // Compact optional right metadata badge
                            when {
                                task.isOverdue -> {
                                    val label = if (task.overdueDays <= 1) "Yest." else "${task.overdueDays}d"
                                    Text(
                                        text = label,
                                        color = overdueInk,
                                        fontSize = 10.5.sp,
                                        fontWeight = FontWeight.SemiBold,
                                        style = TextStyle(fontFeatureSettings = "tnum"),
                                        modifier = Modifier
                                            .clip(RoundedCornerShape(6.dp))
                                            .background(overdueBg)
                                            .padding(horizontal = 6.dp, vertical = 2.dp)
                                    )
                                }
                                task.isRecurring -> {
                                    Text(
                                        text = "Repeat",
                                        color = recurringInk,
                                        fontSize = 10.5.sp,
                                        fontWeight = FontWeight.SemiBold,
                                        modifier = Modifier
                                            .clip(RoundedCornerShape(6.dp))
                                            .background(recurringBg)
                                            .padding(horizontal = 6.dp, vertical = 2.dp)
                                    )
                                }
                            }

                            if (hasSubtasks) {
                                val arrow = if (isExpanded) "▴" else "▾"
                                Spacer(modifier = Modifier.width(6.dp))
                                Text(
                                    text = "${task.subtaskDone}/${task.subtaskTotal} $arrow",
                                    color = if (task.subtaskDone >= task.subtaskTotal) allClearDot else secondaryInk,
                                    fontSize = 10.5.sp,
                                    fontWeight = FontWeight.SemiBold,
                                    style = TextStyle(fontFeatureSettings = "tnum"),
                                    modifier = Modifier
                                        .clip(CircleShape)
                                        .background(pillBg)
                                        .border(0.7.dp, pillBorder, CircleShape)
                                        .clickable(
                                            interactionSource = remember { MutableInteractionSource() },
                                            indication = null,
                                            role = Role.Button
                                        ) {
                                            view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
                                            expandedTaskIds = if (isExpanded) {
                                                expandedTaskIds - task.id
                                            } else {
                                                expandedTaskIds + task.id
                                            }
                                        }
                                        .padding(horizontal = 7.dp, vertical = 2.5.dp)
                                )
                            }
                        }

                        if (isExpanded) {
                            Column(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(start = 34.dp, end = 6.dp, bottom = 4.dp),
                                verticalArrangement = Arrangement.spacedBy(2.dp)
                            ) {
                                task.subtasks.forEach { sub ->
                                    Row(
                                        modifier = Modifier
                                            .fillMaxWidth()
                                            .heightIn(min = 26.dp)
                                            .clip(RoundedCornerShape(7.dp))
                                            .clickable(
                                                interactionSource = remember { MutableInteractionSource() },
                                                indication = null,
                                                role = Role.Checkbox
                                            ) {
                                                view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
                                                onToggleSubtask(sub.id)
                                            }
                                            .padding(horizontal = 4.dp, vertical = 2.dp),
                                        verticalAlignment = Alignment.CenterVertically,
                                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                                    ) {
                                        Box(
                                            modifier = Modifier
                                                .size(13.dp)
                                                .clip(CircleShape)
                                                .background(
                                                    if (sub.isDone) allClearDot.copy(alpha = 0.22f)
                                                    else checkFill
                                                )
                                                .border(
                                                    width = 1.2.dp,
                                                    color = if (sub.isDone) allClearDot else checkBorder,
                                                    shape = CircleShape
                                                ),
                                            contentAlignment = Alignment.Center
                                        ) {
                                            if (sub.isDone) {
                                                Box(
                                                    modifier = Modifier
                                                        .size(5.dp)
                                                        .clip(CircleShape)
                                                        .background(allClearDot)
                                                )
                                            }
                                        }
                                        Text(
                                            text = sub.title,
                                            color = if (sub.isDone) mutedInk else primaryInk.copy(alpha = 0.88f),
                                            fontSize = 12.sp,
                                            fontWeight = FontWeight.Medium,
                                            maxLines = 1,
                                            overflow = TextOverflow.Ellipsis,
                                            style = TextStyle(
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

                if (remainingCount > 0) {
                    Text(
                        text = "+$remainingCount more",
                        color = mutedInk,
                        fontSize = 11.5.sp,
                        fontWeight = FontWeight.Medium,
                        style = TextStyle(fontFeatureSettings = "tnum"),
                        modifier = Modifier
                            .padding(start = 34.dp, top = 2.dp)
                            .clip(RoundedCornerShape(6.dp))
                            .clickable(onClick = onOpenTodoApp)
                            .padding(vertical = 2.dp, horizontal = 2.dp)
                    )
                }
            }
        }
    }
}

/**
 * Read-Only Mon–Sun Reference Routines card for Left Widget Hub on **Obsidian Default**
 * (smoked glass) and **Encased Thick Glass** (3-tier stacked glass via `stackedOnGlass = true`).
 *
 * STRICTLY ZERO CHECKBOXES and ZERO completion tracking.
 */
@Composable
fun ThemedHubRoutinesCard(
    todoState: ObsidianTodoUiState,
    todayDow: Int,
    onOpenSchedule: (routineId: String?, dayOfWeek: Int) -> Unit,
    headerModifier: Modifier = Modifier,
    modifier: Modifier = Modifier
) {
    val surfaces = LocalLauncherTheme.current.surfaces
    val isLight = surfaces.isLightGlass
    val isThickGlass = surfaces.useThickMoldedGlass
    val view = LocalView.current

    var selectedDow by remember(todayDow) { mutableIntStateOf(todayDow.coerceIn(1, 7)) }
    val isViewingToday = selectedDow == todayDow.coerceIn(1, 7)
    val dayRoutines = remember(todoState.routinesByDay, todoState.routines, selectedDow, todayDow) {
        todoState.routinesByDay[selectedDow]
            ?: if (selectedDow == todayDow) todoState.routines else emptyList()
    }

    val primaryInk = if (isLight) Color(0xFF14181F) else Color(0xFFF4F4F6)
    val secondaryInk = if (isLight) Color(0xFF475061) else Color(0xA6FFFFFF)
    val mutedInk = if (isLight) Color(0xFF6B7485) else Color(0x6EFFFFFF)
    val iconBadgeBg = if (isLight) Color(0x1614181F) else Color(0x14FFFFFF)
    val iconBadgeBorder = if (isLight) Color(0x2214181F) else Color(0x28FFFFFF)

    // Z2 recessed bay matching WizRoomTile across Default & Thick Glass
    val recessedBayBg = when {
        isThickGlass && isLight -> Color(0x94FFFFFF)
        isThickGlass -> Color(0xCF12141B)
        else -> Color(0xB80E0E13)
    }
    val recessedBayBorder = when {
        isLight -> Color(0x2414181F)
        else -> Color(0x1FFFFFFF)
    }
    val dayTrackBg = when {
        isThickGlass && isLight -> Color(0x2414181F)
        isThickGlass -> Color(0xA80A0C12)
        else -> Color(0xB808080C)
    }
    val activeDayFill = when {
        isLight -> Color(0xFF14181F)
        else -> Color(0xFFF2F2F5)
    }
    val activeDayInk = when {
        isLight -> Color(0xFFFFFFFF)
        else -> Color(0xFF0E0E10)
    }
    val todayDotColor = if (isLight) Color(0xFF0F766E) else Color(0xFF34D399)
    val chipBg = if (isLight) Color(0x140F766E) else Color(0x1C34D399)
    val chipInk = if (isLight) Color(0xFF0F766E) else Color(0xFF6EE7B7)
    val jumpChipBg = if (isLight) Color(0x1614181F) else Color(0x1EFFFFFF)

    ObsidianSpatialCard(
        cornerRadius = 24.dp,
        stackedOnGlass = true,
        modifier = modifier.fillMaxWidth()
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(14.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            // Reorderable Header
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .then(headerModifier),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Box(
                    modifier = Modifier
                        .size(28.dp)
                        .clip(RoundedCornerShape(9.dp))
                        .background(iconBadgeBg)
                        .border(0.75.dp, iconBadgeBorder, RoundedCornerShape(9.dp)),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(
                        imageVector = LauncherIcons.LayersStack,
                        contentDescription = null,
                        tint = primaryInk,
                        modifier = Modifier.size(14.dp)
                    )
                }
                Spacer(modifier = Modifier.width(9.dp))
                Text(
                    text = "Routines",
                    color = primaryInk,
                    fontSize = 14.5.sp,
                    fontWeight = FontWeight.SemiBold,
                    letterSpacing = (-0.2).sp,
                    modifier = Modifier.weight(1f)
                )
                val dayChipText = if (isViewingToday) {
                    "${DayShortLabels[selectedDow - 1]} · TODAY"
                } else {
                    "${DayShortLabels[selectedDow - 1]} ↩"
                }
                Box(
                    modifier = Modifier
                        .clip(CircleShape)
                        .background(if (isViewingToday) chipBg else jumpChipBg)
                        .clickable {
                            view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
                            if (isViewingToday) {
                                onOpenSchedule(null, selectedDow)
                            } else {
                                selectedDow = todayDow.coerceIn(1, 7)
                            }
                        }
                        .padding(horizontal = 9.dp, vertical = 4.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = dayChipText,
                        color = if (isViewingToday) chipInk else primaryInk,
                        fontSize = 10.sp,
                        fontWeight = FontWeight.SemiBold,
                        letterSpacing = 0.35.sp,
                        style = TextStyle(fontFeatureSettings = "tnum")
                    )
                }
            }

            // Equal-width 7-day pill strip (M T W T F S S)
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(12.dp))
                    .background(dayTrackBg)
                    .padding(3.dp),
                horizontalArrangement = Arrangement.spacedBy(2.dp)
            ) {
                for (dow in 1..7) {
                    val isSelected = dow == selectedDow
                    val isToday = dow == todayDow
                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .height(32.dp)
                            .clip(RoundedCornerShape(9.dp))
                            .background(if (isSelected) activeDayFill else Color.Transparent)
                            .clickable(
                                interactionSource = remember { MutableInteractionSource() },
                                indication = null,
                                onClick = {
                                    view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
                                    selectedDow = dow
                                }
                            ),
                        contentAlignment = Alignment.Center
                    ) {
                        Column(
                            horizontalAlignment = Alignment.CenterHorizontally,
                            verticalArrangement = Arrangement.Center
                        ) {
                            Text(
                                text = DayLetters[dow - 1],
                                color = if (isSelected) activeDayInk else secondaryInk,
                                fontSize = 11.5.sp,
                                fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Medium
                            )
                            if (isToday) {
                                Spacer(modifier = Modifier.height(1.dp))
                                Box(
                                    modifier = Modifier
                                        .size(3.5.dp)
                                        .clip(CircleShape)
                                        .background(if (isSelected) activeDayInk.copy(alpha = 0.72f) else todayDotColor)
                                )
                            }
                        }
                    }
                }
            }

            // Read-Only Reference Content (ZERO checkboxes)
            if (dayRoutines.isEmpty()) {
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(14.dp))
                        .background(recessedBayBg)
                        .border(0.75.dp, recessedBayBorder, RoundedCornerShape(14.dp))
                        .clickable { onOpenSchedule(null, selectedDow) }
                        .padding(horizontal = 14.dp, vertical = 14.dp),
                    contentAlignment = Alignment.CenterStart
                ) {
                    Text(
                        text = "No routine set for ${DayShortLabels[selectedDow - 1].lowercase().replaceFirstChar { it.uppercase() }}. Tap to edit.",
                        color = mutedInk,
                        fontSize = 12.5.sp,
                        fontWeight = FontWeight.Medium
                    )
                }
            } else {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    dayRoutines.forEach { group ->
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(14.dp))
                                .background(recessedBayBg)
                                .border(0.75.dp, recessedBayBorder, RoundedCornerShape(14.dp))
                                .clickable { onOpenSchedule(group.routineId, selectedDow) }
                                .padding(horizontal = 13.dp, vertical = 11.dp),
                            verticalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text(
                                    text = group.routineName,
                                    color = primaryInk,
                                    fontSize = 13.sp,
                                    fontWeight = FontWeight.SemiBold,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis,
                                    modifier = Modifier.weight(1f)
                                )
                                group.categoryTag?.let { tag ->
                                    Text(
                                        text = tag,
                                        color = mutedInk,
                                        fontSize = 10.5.sp,
                                        fontWeight = FontWeight.Medium
                                    )
                                }
                            }
                            group.slots.forEach { slot ->
                                Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
                                    slot.slotLabel?.let { label ->
                                        Text(
                                            text = label,
                                            color = secondaryInk,
                                            fontSize = 11.sp,
                                            fontWeight = FontWeight.SemiBold
                                        )
                                    }
                                    slot.lines.forEach { line ->
                                        Text(
                                            text = line,
                                            color = primaryInk.copy(alpha = if (isLight) 0.88f else 0.86f),
                                            fontSize = 12.5.sp,
                                            lineHeight = 17.sp,
                                            fontWeight = FontWeight.Normal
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
