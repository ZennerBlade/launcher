package com.obsidian.launcher.feature.todo.quickadd

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.spring
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.scaleIn
import androidx.compose.animation.scaleOut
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
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.obsidian.launcher.core.todo.domain.NaturalTaskParser
import com.obsidian.launcher.core.todo.model.DayMasks
import com.obsidian.launcher.core.todo.model.RepeatType
import com.obsidian.launcher.ui.todo.components.CustomDatePickerDialog
import com.obsidian.launcher.ui.todo.components.CustomTimePickerDialog
import com.obsidian.launcher.ui.todo.components.CustomTimerDialog
import com.obsidian.launcher.ui.todo.components.MetaChip
import com.obsidian.launcher.ui.todo.components.WeekdayRepeatSelector
import com.obsidian.launcher.ui.todo.components.formatDurationShort
import com.obsidian.launcher.ui.todo.icons.TodoIcons
import com.obsidian.launcher.ui.todo.theme.LocalTodoPalette
import java.time.LocalDate
import java.time.LocalTime
import java.time.ZoneId
import java.time.format.DateTimeFormatter

private val ShortDateFmt = DateTimeFormatter.ofPattern("EEE, MMM d")
private val Time12Fmt = DateTimeFormatter.ofPattern("h:mm a")

@OptIn(ExperimentalMaterial3Api::class, ExperimentalLayoutApi::class)
@Composable
fun QuickAddSheet(
    initialText: String = "",
    onDismiss: () -> Unit,
    onCreate: (
        title: String,
        dueDateEpochDay: Long?,
        repeatType: RepeatType,
        repeatDaysMask: Int,
        reminderAtMs: Long?,
        timerDurationMs: Long?,
        subtasks: List<String>
    ) -> Unit
) {
    val palette = LocalTodoPalette.current
    val sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true)
    val today = remember { LocalDate.now() }
    val focusRequester = remember { FocusRequester() }

    var input by remember { mutableStateOf(initialText) }
    val parsed = remember(input, today) { NaturalTaskParser.parse(input, today) }

    var manualDate by remember { mutableStateOf<LocalDate?>(null) }
    var manualRepeat by remember { mutableStateOf<RepeatType?>(null) }
    var manualMask by remember { mutableIntStateOf(0) }
    var manualTime by remember { mutableStateOf<LocalTime?>(null) }
    var manualTimerMins by remember { mutableStateOf<Int?>(null) }
    var newSubtask by remember { mutableStateOf("") }
    val inlineSubtasks = remember { mutableStateListOf<String>() }

    var showDatePicker by remember { mutableStateOf(false) }
    var showTimePicker by remember { mutableStateOf(false) }
    var showTimerDialog by remember { mutableStateOf(false) }

    val effectiveRepeat = manualRepeat ?: parsed.repeatType
    val effectiveMask = if (manualRepeat != null) manualMask else parsed.repeatDaysMask
    val effectiveDate = if (effectiveRepeat != RepeatType.NONE) null else (manualDate ?: parsed.dueDate)
    val effectiveTime = manualTime ?: if (parsed.hasReminderTime) LocalTime.of(parsed.reminderHour!!, parsed.reminderMinute!!) else null
    val effectiveTimerMins = manualTimerMins ?: parsed.timerMinutes

    LaunchedEffect(Unit) {
        runCatching { focusRequester.requestFocus() }
    }

    val submit: () -> Unit = {
        val title = parsed.title.trim()
        if (title.isNotEmpty()) {
            val allSubs = (parsed.subtasks + inlineSubtasks).distinct()
            val reminderAtMs = if (effectiveTime != null && effectiveTimerMins == null) {
                val baseDate = effectiveDate ?: today
                var candidate = baseDate.atTime(effectiveTime).atZone(ZoneId.systemDefault()).toInstant().toEpochMilli()
                if (effectiveDate == null && candidate <= System.currentTimeMillis()) {
                    candidate = today.plusDays(1).atTime(effectiveTime).atZone(ZoneId.systemDefault()).toInstant().toEpochMilli()
                }
                candidate
            } else null
            onCreate(
                title,
                effectiveDate?.toEpochDay(),
                effectiveRepeat,
                effectiveMask,
                reminderAtMs,
                effectiveTimerMins?.let { it * 60_000L },
                allSubs
            )
        }
    }

    ModalBottomSheet(
        onDismissRequest = onDismiss,
        sheetState = sheetState,
        containerColor = palette.bgSurface,
        shape = RoundedCornerShape(topStart = 20.dp, topEnd = 20.dp)
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .navigationBarsPadding()
                .padding(start = 20.dp, end = 20.dp, bottom = 24.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text("New task", color = palette.inkPrimary, fontSize = 19.sp, fontWeight = FontWeight.Bold)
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

            Spacer(Modifier.height(6.dp))

            OutlinedTextField(
                value = input,
                onValueChange = { input = it },
                placeholder = { Text("e.g. Pay rent Monday 9am or in 30m", color = palette.inkMuted, fontSize = 15.sp) },
                singleLine = false,
                maxLines = 4,
                keyboardOptions = KeyboardOptions(imeAction = ImeAction.Done),
                keyboardActions = KeyboardActions(onDone = { submit() }),
                shape = RoundedCornerShape(12.dp),
                colors = OutlinedTextFieldDefaults.colors(
                    focusedBorderColor = palette.accentInk,
                    unfocusedBorderColor = palette.borderHairline,
                    focusedContainerColor = palette.bgRecessed,
                    unfocusedContainerColor = palette.bgRecessed,
                    focusedTextColor = palette.inkPrimary,
                    unfocusedTextColor = palette.inkPrimary,
                    cursorColor = palette.accentInk
                ),
                modifier = Modifier
                    .fillMaxWidth()
                    .focusRequester(focusRequester)
            )

            // Animated live NLP chips
            val hasAnyChip = effectiveDate != null || effectiveRepeat != RepeatType.NONE ||
                effectiveTime != null || effectiveTimerMins != null || parsed.subtasks.isNotEmpty()
            AnimatedVisibility(
                visible = hasAnyChip,
                enter = scaleIn(initialScale = 0.88f, animationSpec = spring(0.72f, 520f)) + fadeIn(),
                exit = scaleOut(targetScale = 0.90f) + fadeOut()
            ) {
                FlowRow(
                    modifier = Modifier.padding(top = 10.dp),
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    if (effectiveDate != null) {
                        val isFuture = effectiveDate.isAfter(today)
                        MetaChip(
                            label = if (isFuture) "Hidden until ${effectiveDate.format(ShortDateFmt)}" else "Today",
                            icon = if (isFuture) TodoIcons.EyeOff else TodoIcons.Today,
                            tint = if (isFuture) palette.overdueInk else palette.accentInk,
                            background = if (isFuture) palette.overdueSoft else palette.accentSoft
                        )
                    }
                    if (effectiveRepeat != RepeatType.NONE) {
                        val repLabel = when (effectiveRepeat) {
                            RepeatType.DAILY -> "Daily"
                            RepeatType.WEEKDAYS -> "Weekdays"
                            RepeatType.WEEKLY -> "Weekly · ${DayMasks.formatMask(effectiveMask)}"
                            RepeatType.NONE -> ""
                        }
                        MetaChip(
                            label = repLabel,
                            icon = TodoIcons.Repeat,
                            tint = palette.accentInk,
                            background = palette.accentSoft
                        )
                    }
                    if (effectiveTime != null && effectiveTimerMins == null) {
                        MetaChip(
                            label = "Reminder ${effectiveTime.format(Time12Fmt)}",
                            icon = TodoIcons.Bell,
                            tint = palette.accentInk,
                            background = palette.accentSoft
                        )
                    }
                    if (effectiveTimerMins != null) {
                        MetaChip(
                            label = "Timer ${formatDurationShort(effectiveTimerMins)}",
                            icon = TodoIcons.Timer,
                            tint = palette.accentInk,
                            background = palette.accentSoft
                        )
                    }
                    if (parsed.subtasks.isNotEmpty()) {
                        MetaChip(
                            label = "${parsed.subtasks.size} subtasks detected",
                            icon = TodoIcons.Subtask,
                            tint = palette.successInk,
                            background = palette.successSoft
                        )
                    }
                }
            }

            Spacer(Modifier.height(10.dp))
            Text(
                "Auto-detects days, custom times, \"daily\", \"in 30m\", and bullet subtasks offline.",
                color = palette.inkMuted,
                fontSize = 12.sp
            )

            Spacer(Modifier.height(16.dp))

            // Quick + Custom Schedule Controls
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                QuickOptionChip(
                    label = if (effectiveDate != null) effectiveDate.format(ShortDateFmt) else "Date",
                    icon = TodoIcons.Upcoming,
                    selected = effectiveDate != null,
                    onClick = { showDatePicker = true }
                )
                QuickOptionChip(
                    label = if (effectiveTime != null) effectiveTime.format(Time12Fmt) else "Custom time",
                    icon = TodoIcons.Bell,
                    selected = effectiveTime != null,
                    onClick = { showTimePicker = true }
                )
                QuickOptionChip(
                    label = if (effectiveTimerMins != null) formatDurationShort(effectiveTimerMins) else "Custom timer",
                    icon = TodoIcons.Timer,
                    selected = effectiveTimerMins != null,
                    onClick = { showTimerDialog = true }
                )
                QuickOptionChip(
                    label = when (effectiveRepeat) {
                        RepeatType.NONE -> "Repeat"
                        RepeatType.DAILY -> "Daily"
                        RepeatType.WEEKDAYS -> "Weekdays"
                        RepeatType.WEEKLY -> "Weekly"
                    },
                    icon = TodoIcons.Repeat,
                    selected = effectiveRepeat != RepeatType.NONE,
                    onClick = {
                        when (effectiveRepeat) {
                            RepeatType.NONE -> {
                                manualRepeat = RepeatType.WEEKLY
                                manualMask = DayMasks.bitForIsoDay(today.dayOfWeek.value)
                            }
                            RepeatType.WEEKLY -> {
                                manualRepeat = RepeatType.DAILY
                                manualMask = DayMasks.ALL_DAYS
                            }
                            RepeatType.DAILY -> {
                                manualRepeat = RepeatType.WEEKDAYS
                                manualMask = DayMasks.WEEKDAYS
                            }
                            RepeatType.WEEKDAYS -> {
                                manualRepeat = RepeatType.NONE
                                manualMask = 0
                            }
                        }
                    }
                )
            }

            AnimatedVisibility(visible = effectiveRepeat == RepeatType.WEEKLY) {
                Column(modifier = Modifier.padding(top = 12.dp)) {
                    WeekdayRepeatSelector(
                        selectedMask = effectiveMask,
                        onMaskChange = {
                            manualRepeat = RepeatType.WEEKLY
                            manualMask = it
                        }
                    )
                }
            }

            // Optional inline subtasks
            Spacer(Modifier.height(14.dp))
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                OutlinedTextField(
                    value = newSubtask,
                    onValueChange = { newSubtask = it },
                    placeholder = { Text("Add subtask (optional)", fontSize = 13.5.sp, color = palette.inkMuted) },
                    singleLine = true,
                    shape = RoundedCornerShape(10.dp),
                    colors = OutlinedTextFieldDefaults.colors(
                        focusedBorderColor = palette.accentInk,
                        unfocusedBorderColor = palette.borderHairline,
                        focusedContainerColor = palette.bgRecessed,
                        unfocusedContainerColor = palette.bgRecessed,
                        focusedTextColor = palette.inkPrimary,
                        unfocusedTextColor = palette.inkPrimary
                    ),
                    modifier = Modifier.weight(1f)
                )
                Box(
                    modifier = Modifier
                        .heightIn(min = 48.dp)
                        .clip(RoundedCornerShape(10.dp))
                        .background(palette.bgRecessed)
                        .border(1.dp, palette.borderHairline, RoundedCornerShape(10.dp))
                        .clickable {
                            val t = newSubtask.trim()
                            if (t.isNotEmpty()) {
                                inlineSubtasks.add(t)
                                newSubtask = ""
                            }
                        }
                        .padding(horizontal = 14.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Text("Add", color = palette.inkPrimary, fontSize = 13.sp, fontWeight = FontWeight.Medium)
                }
            }
            if (inlineSubtasks.isNotEmpty()) {
                Spacer(Modifier.height(8.dp))
                FlowRow(
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    inlineSubtasks.forEachIndexed { idx, sub ->
                        Row(
                            modifier = Modifier
                                .clip(CircleShape)
                                .background(palette.bgRecessed)
                                .border(1.dp, palette.borderHairline, CircleShape)
                                .clickable { inlineSubtasks.removeAt(idx) }
                                .padding(horizontal = 10.dp, vertical = 5.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(4.dp)
                        ) {
                            Text(sub, color = palette.inkPrimary, fontSize = 12.sp)
                            Icon(TodoIcons.Close, contentDescription = "Remove", tint = palette.inkMuted, modifier = Modifier.size(12.dp))
                        }
                    }
                }
            }

            Spacer(Modifier.height(20.dp))

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.End,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Box(
                    modifier = Modifier
                        .heightIn(min = 44.dp)
                        .clip(RoundedCornerShape(10.dp))
                        .background(palette.bgRecessed)
                        .border(1.dp, palette.borderHairline, RoundedCornerShape(10.dp))
                        .clickable(onClick = onDismiss)
                        .padding(horizontal = 16.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Text("Cancel", color = palette.inkPrimary, fontSize = 13.5.sp, fontWeight = FontWeight.Medium)
                }
                Spacer(Modifier.size(10.dp))
                val canSubmit = parsed.title.isNotBlank()
                Row(
                    modifier = Modifier
                        .heightIn(min = 44.dp)
                        .clip(RoundedCornerShape(10.dp))
                        .background(if (canSubmit) palette.accentInk else palette.bgRecessed)
                        .clickable(enabled = canSubmit, onClick = submit)
                        .padding(horizontal = 18.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Icon(
                        TodoIcons.Plus,
                        contentDescription = null,
                        tint = if (canSubmit) palette.onAccent else palette.inkMuted,
                        modifier = Modifier.size(16.dp)
                    )
                    Text(
                        "Add task",
                        color = if (canSubmit) palette.onAccent else palette.inkMuted,
                        fontSize = 13.5.sp,
                        fontWeight = FontWeight.SemiBold,
                        maxLines = 1
                    )
                }
            }
        }
    }

    if (showDatePicker) {
        CustomDatePickerDialog(
            initialDate = effectiveDate,
            onDismiss = { showDatePicker = false },
            onConfirm = { picked ->
                manualDate = picked
                manualRepeat = RepeatType.NONE
                showDatePicker = false
            }
        )
    }

    if (showTimePicker) {
        val initTime = effectiveTime ?: LocalTime.now().plusHours(1).withMinute(0)
        CustomTimePickerDialog(
            initialHour = initTime.hour,
            initialMinute = initTime.minute,
            onDismiss = { showTimePicker = false },
            onConfirm = { h, m ->
                manualTime = LocalTime.of(h, m)
                manualTimerMins = null
                showTimePicker = false
            }
        )
    }

    if (showTimerDialog) {
        CustomTimerDialog(
            initialMinutes = effectiveTimerMins,
            onDismiss = { showTimerDialog = false },
            onConfirm = { mins ->
                manualTimerMins = mins
                manualTime = null
                showTimerDialog = false
            }
        )
    }
}

@Composable
private fun QuickOptionChip(
    label: String,
    icon: ImageVector,
    selected: Boolean,
    onClick: () -> Unit
) {
    val palette = LocalTodoPalette.current
    Row(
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
            .padding(horizontal = 12.dp, vertical = 7.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(5.dp)
    ) {
        Icon(
            imageVector = icon,
            contentDescription = null,
            tint = if (selected) palette.accentInk else palette.inkSecondary,
            modifier = Modifier.size(14.dp)
        )
        Text(
            text = label,
            color = if (selected) palette.accentInk else palette.inkSecondary,
            fontSize = 12.5.sp,
            fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Medium,
            maxLines = 1
        )
    }
}
