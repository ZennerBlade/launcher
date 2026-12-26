package com.obsidian.launcher.feature.todo.detail

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.obsidian.launcher.core.todo.model.DayMasks
import com.obsidian.launcher.core.todo.model.RepeatType
import com.obsidian.launcher.core.todo.model.TaskItem
import com.obsidian.launcher.core.todo.model.TaskPriority
import com.obsidian.launcher.ui.todo.components.CustomDatePickerDialog
import com.obsidian.launcher.ui.todo.components.CustomTimePickerDialog
import com.obsidian.launcher.ui.todo.components.CustomTimerDialog
import com.obsidian.launcher.ui.todo.components.WeekdayRepeatSelector
import com.obsidian.launcher.ui.todo.components.formatDurationShort
import com.obsidian.launcher.ui.todo.icons.TodoIcons
import com.obsidian.launcher.ui.todo.theme.LocalTodoPalette
import java.time.Instant
import java.time.LocalDate
import java.time.LocalTime
import java.time.ZoneId
import java.time.format.DateTimeFormatter

private val DetailDateFmt = DateTimeFormatter.ofPattern("EEE, MMM d")
private val DetailTimeFmt = DateTimeFormatter.ofPattern("h:mm a")

@OptIn(ExperimentalMaterial3Api::class, ExperimentalLayoutApi::class)
@Composable
fun TaskDetailSheet(
    task: TaskItem,
    onDismiss: () -> Unit,
    onSave: (
        title: String,
        notes: String,
        dueDateEpochDay: Long?,
        repeatType: RepeatType,
        repeatDaysMask: Int,
        reminderAtMs: Long?,
        timerDurationMs: Long?,
        priority: TaskPriority
    ) -> Unit,
    onDelete: () -> Unit,
    onAddSubtask: (String) -> Unit,
    onToggleSubtask: (String) -> Unit,
    onDeleteSubtask: (String) -> Unit
) {
    val palette = LocalTodoPalette.current
    val sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true)
    val today = remember { LocalDate.now() }

    var title by remember(task.id) { mutableStateOf(task.title) }
    var notes by remember(task.id) { mutableStateOf(task.notes) }
    var dueDate by remember(task.id) { mutableStateOf(task.dueDateEpochDay?.let { LocalDate.ofEpochDay(it) }) }
    var repeatType by remember(task.id) { mutableStateOf(task.repeatType) }
    var repeatMask by remember(task.id) { mutableIntStateOf(task.repeatDaysMask) }
    var reminderTime by remember(task.id) {
        mutableStateOf(
            if (task.timerDurationMs == null && task.effectiveReminderMs != null) {
                Instant.ofEpochMilli(task.effectiveReminderMs!!).atZone(ZoneId.systemDefault()).toLocalTime()
            } else null
        )
    }
    var timerMins by remember(task.id) {
        mutableStateOf(task.timerDurationMs?.let { (it / 60_000L).toInt().coerceAtLeast(1) })
    }
    var newSubtask by remember { mutableStateOf("") }

    var showDatePicker by remember { mutableStateOf(false) }
    var showTimePicker by remember { mutableStateOf(false) }
    var showTimerDialog by remember { mutableStateOf(false) }

    val fieldColors = OutlinedTextFieldDefaults.colors(
        focusedBorderColor = palette.accentInk,
        unfocusedBorderColor = palette.borderHairline,
        focusedContainerColor = palette.bgRecessed,
        unfocusedContainerColor = palette.bgRecessed,
        focusedTextColor = palette.inkPrimary,
        unfocusedTextColor = palette.inkPrimary,
        cursorColor = palette.accentInk
    )

    ModalBottomSheet(
        onDismissRequest = onDismiss,
        sheetState = sheetState,
        containerColor = palette.bgSurface,
        shape = RoundedCornerShape(topStart = 20.dp, topEnd = 20.dp)
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .verticalScroll(rememberScrollState())
                .navigationBarsPadding()
                .padding(start = 20.dp, end = 20.dp, bottom = 24.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text("Task details", color = palette.inkPrimary, fontSize = 19.sp, fontWeight = FontWeight.Bold)
                Box(
                    modifier = Modifier
                        .size(44.dp)
                        .clip(RoundedCornerShape(10.dp))
                        .clickable(onClick = onDismiss),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(TodoIcons.Close, contentDescription = "Close", tint = palette.inkSecondary, modifier = Modifier.size(20.dp))
                }
            }

            Spacer(Modifier.height(10.dp))
            Text("Title", color = palette.inkSecondary, fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold)
            Spacer(Modifier.height(6.dp))
            OutlinedTextField(
                value = title,
                onValueChange = { title = it },
                singleLine = true,
                shape = RoundedCornerShape(12.dp),
                colors = fieldColors,
                modifier = Modifier.fillMaxWidth()
            )

            Spacer(Modifier.height(14.dp))
            Text("Notes", color = palette.inkSecondary, fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold)
            Spacer(Modifier.height(6.dp))
            OutlinedTextField(
                value = notes,
                onValueChange = { notes = it },
                placeholder = { Text("Add context or links...", color = palette.inkMuted) },
                minLines = 2,
                maxLines = 5,
                shape = RoundedCornerShape(12.dp),
                colors = fieldColors,
                modifier = Modifier.fillMaxWidth()
            )

            // Subtasks
            Spacer(Modifier.height(18.dp))
            Text(
                "Subtasks (${task.subtaskDone}/${task.subtaskTotal})",
                color = palette.inkSecondary,
                fontSize = 12.5.sp,
                fontWeight = FontWeight.SemiBold
            )
            Spacer(Modifier.height(8.dp))
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(12.dp))
                    .background(palette.bgGround)
                    .border(1.dp, palette.borderHairline, RoundedCornerShape(12.dp))
            ) {
                if (task.subtasks.isEmpty()) {
                    Text(
                        "No subtasks yet",
                        color = palette.inkMuted,
                        fontSize = 13.sp,
                        modifier = Modifier.padding(14.dp)
                    )
                } else {
                    task.subtasks.forEachIndexed { idx, s ->
                        if (idx > 0) HorizontalDivider(thickness = 1.dp, color = palette.borderHairline)
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .heightIn(min = 48.dp)
                                .clickable { onToggleSubtask(s.id) }
                                .padding(start = 12.dp, end = 6.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Box(
                                modifier = Modifier
                                    .size(18.dp)
                                    .clip(CircleShape)
                                    .background(if (s.isDone) palette.successInk else palette.bgGround)
                                    .border(1.5.dp, if (s.isDone) palette.successInk else palette.borderStrong, CircleShape),
                                contentAlignment = Alignment.Center
                            ) {
                                if (s.isDone) {
                                    Icon(TodoIcons.Check, contentDescription = null, tint = palette.onSuccess, modifier = Modifier.size(11.dp))
                                }
                            }
                            Text(
                                text = s.title,
                                color = if (s.isDone) palette.inkMuted else palette.inkPrimary,
                                textDecoration = if (s.isDone) TextDecoration.LineThrough else TextDecoration.None,
                                fontSize = 14.sp,
                                modifier = Modifier
                                    .weight(1f)
                                    .padding(horizontal = 10.dp)
                            )
                            Box(
                                modifier = Modifier
                                    .size(38.dp)
                                    .clickable { onDeleteSubtask(s.id) },
                                contentAlignment = Alignment.Center
                            ) {
                                Icon(TodoIcons.Close, contentDescription = "Remove subtask", tint = palette.inkMuted, modifier = Modifier.size(16.dp))
                            }
                        }
                    }
                }
            }
            Spacer(Modifier.height(8.dp))
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                OutlinedTextField(
                    value = newSubtask,
                    onValueChange = { newSubtask = it },
                    placeholder = { Text("Add a subtask...", fontSize = 14.sp, color = palette.inkMuted) },
                    singleLine = true,
                    shape = RoundedCornerShape(12.dp),
                    colors = fieldColors,
                    modifier = Modifier.weight(1f)
                )
                Box(
                    modifier = Modifier
                        .heightIn(min = 50.dp)
                        .clip(RoundedCornerShape(12.dp))
                        .background(palette.bgRecessed)
                        .border(1.dp, palette.borderHairline, RoundedCornerShape(12.dp))
                        .clickable {
                            val v = newSubtask.trim()
                            if (v.isNotEmpty()) {
                                onAddSubtask(v)
                                newSubtask = ""
                            }
                        }
                        .padding(horizontal = 16.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Text("Add", color = palette.inkPrimary, fontSize = 13.5.sp, fontWeight = FontWeight.Medium)
                }
            }

            // Due Date & Repeat
            Spacer(Modifier.height(18.dp))
            Text("Schedule & repeat", color = palette.inkSecondary, fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold)
            Spacer(Modifier.height(8.dp))
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                SelectablePill("Today", dueDate == null && repeatType == RepeatType.NONE) {
                    dueDate = null
                    repeatType = RepeatType.NONE
                }
                SelectablePill(
                    dueDate?.format(DetailDateFmt) ?: "Custom date",
                    dueDate != null && repeatType == RepeatType.NONE
                ) { showDatePicker = true }
                SelectablePill("Daily", repeatType == RepeatType.DAILY) {
                    repeatType = RepeatType.DAILY
                    repeatMask = DayMasks.ALL_DAYS
                    dueDate = null
                }
                SelectablePill("Weekdays", repeatType == RepeatType.WEEKDAYS) {
                    repeatType = RepeatType.WEEKDAYS
                    repeatMask = DayMasks.WEEKDAYS
                    dueDate = null
                }
                SelectablePill("Weekly", repeatType == RepeatType.WEEKLY) {
                    repeatType = RepeatType.WEEKLY
                    if (repeatMask == 0) repeatMask = DayMasks.bitForIsoDay(today.dayOfWeek.value)
                    dueDate = null
                }
            }
            AnimatedVisibility(visible = repeatType == RepeatType.WEEKLY) {
                WeekdayRepeatSelector(
                    selectedMask = repeatMask,
                    onMaskChange = { repeatMask = it },
                    modifier = Modifier.padding(top = 10.dp)
                )
            }

            // Opt-in Reminder / Custom Time / Custom Timer
            Spacer(Modifier.height(18.dp))
            Text("Reminder or timer (opt-in)", color = palette.inkSecondary, fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold)
            Spacer(Modifier.height(8.dp))
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                SelectablePill("None", reminderTime == null && timerMins == null) {
                    reminderTime = null
                    timerMins = null
                }
                SelectablePill("6:00 PM", reminderTime == LocalTime.of(18, 0) && timerMins == null) {
                    reminderTime = LocalTime.of(18, 0)
                    timerMins = null
                }
                SelectablePill("9:00 PM", reminderTime == LocalTime.of(21, 0) && timerMins == null) {
                    reminderTime = LocalTime.of(21, 0)
                    timerMins = null
                }
                SelectablePill(
                    if (reminderTime != null && timerMins == null) reminderTime!!.format(DetailTimeFmt) else "Custom time",
                    reminderTime != null && timerMins == null &&
                        reminderTime != LocalTime.of(18, 0) && reminderTime != LocalTime.of(21, 0)
                ) { showTimePicker = true }
                SelectablePill(
                    if (timerMins != null) "Timer ${formatDurationShort(timerMins!!)}" else "Custom timer",
                    timerMins != null
                ) { showTimerDialog = true }
            }

            Spacer(Modifier.height(22.dp))
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(
                    modifier = Modifier
                        .heightIn(min = 44.dp)
                        .clip(RoundedCornerShape(10.dp))
                        .background(palette.dangerSoft)
                        .clickable(onClick = onDelete)
                        .padding(horizontal = 16.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Icon(TodoIcons.Trash, contentDescription = null, tint = palette.dangerInk, modifier = Modifier.size(16.dp))
                    Text("Delete", color = palette.dangerInk, fontSize = 13.5.sp, fontWeight = FontWeight.SemiBold)
                }

                Box(
                    modifier = Modifier
                        .heightIn(min = 44.dp)
                        .clip(RoundedCornerShape(10.dp))
                        .background(palette.accentInk)
                        .clickable {
                            val reminderAtMs = if (reminderTime != null && timerMins == null) {
                                val baseDate = dueDate ?: today
                                var candidate = baseDate.atTime(reminderTime!!).atZone(ZoneId.systemDefault()).toInstant().toEpochMilli()
                                if (dueDate == null && candidate <= System.currentTimeMillis()) {
                                    candidate = today.plusDays(1).atTime(reminderTime!!).atZone(ZoneId.systemDefault()).toInstant().toEpochMilli()
                                }
                                candidate
                            } else null
                            onSave(
                                title,
                                notes,
                                dueDate?.toEpochDay(),
                                repeatType,
                                repeatMask,
                                reminderAtMs,
                                timerMins?.let { it * 60_000L },
                                task.priority
                            )
                        }
                        .padding(horizontal = 22.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Text("Save", color = palette.onAccent, fontSize = 13.5.sp, fontWeight = FontWeight.SemiBold)
                }
            }
        }
    }

    if (showDatePicker) {
        CustomDatePickerDialog(
            initialDate = dueDate,
            onDismiss = { showDatePicker = false },
            onConfirm = { picked ->
                dueDate = picked
                repeatType = RepeatType.NONE
                showDatePicker = false
            }
        )
    }

    if (showTimePicker) {
        val init = reminderTime ?: LocalTime.now().plusHours(1).withMinute(0)
        CustomTimePickerDialog(
            initialHour = init.hour,
            initialMinute = init.minute,
            onDismiss = { showTimePicker = false },
            onConfirm = { h, m ->
                reminderTime = LocalTime.of(h, m)
                timerMins = null
                showTimePicker = false
            }
        )
    }

    if (showTimerDialog) {
        CustomTimerDialog(
            initialMinutes = timerMins,
            onDismiss = { showTimerDialog = false },
            onConfirm = { mins ->
                timerMins = mins
                reminderTime = null
                showTimerDialog = false
            }
        )
    }
}

@Composable
private fun SelectablePill(label: String, selected: Boolean, onClick: () -> Unit) {
    val palette = LocalTodoPalette.current
    Box(
        modifier = Modifier
            .heightIn(min = 38.dp)
            .clip(CircleShape)
            .background(if (selected) palette.accentSoft else palette.bgRecessed)
            .border(
                width = 1.dp,
                color = if (selected) palette.accentInk.copy(alpha = 0.45f) else palette.borderHairline,
                shape = CircleShape
            )
            .clickable(onClick = onClick)
            .padding(horizontal = 13.dp, vertical = 7.dp),
        contentAlignment = Alignment.Center
    ) {
        Text(
            label,
            color = if (selected) palette.accentInk else palette.inkSecondary,
            fontSize = 12.5.sp,
            fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Medium,
            maxLines = 1
        )
    }
}
