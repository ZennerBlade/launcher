package com.obsidian.launcher.ui.todo.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.DatePicker
import androidx.compose.material3.DatePickerDialog
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.TimeInput
import androidx.compose.material3.TimePicker
import androidx.compose.material3.TimePickerDefaults
import androidx.compose.material3.rememberDatePickerState
import androidx.compose.material3.rememberTimePickerState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.obsidian.launcher.core.todo.model.DayMasks
import com.obsidian.launcher.ui.todo.theme.LocalTodoPalette
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneOffset

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun CustomTimePickerDialog(
    initialHour: Int,
    initialMinute: Int,
    onDismiss: () -> Unit,
    onConfirm: (hour: Int, minute: Int) -> Unit
) {
    val palette = LocalTodoPalette.current
    val state = rememberTimePickerState(
        initialHour = initialHour.coerceIn(0, 23),
        initialMinute = initialMinute.coerceIn(0, 59),
        is24Hour = false
    )
    var useKeyboard by remember { mutableStateOf(false) }

    AlertDialog(
        onDismissRequest = onDismiss,
        containerColor = palette.bgSurface,
        title = {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text("Custom time", color = palette.inkPrimary, fontSize = 18.sp, fontWeight = FontWeight.Bold)
                TextButton(onClick = { useKeyboard = !useKeyboard }) {
                    Text(if (useKeyboard) "Dial" else "Type", color = palette.accentInk, fontSize = 13.sp)
                }
            }
        },
        text = {
            val colors = TimePickerDefaults.colors(
                clockDialColor = palette.bgRecessed,
                selectorColor = palette.accentInk,
                containerColor = palette.bgSurface,
                periodSelectorBorderColor = palette.borderHairline,
                periodSelectorSelectedContainerColor = palette.accentSoft,
                periodSelectorSelectedContentColor = palette.accentInk,
                periodSelectorUnselectedContentColor = palette.inkSecondary,
                timeSelectorSelectedContainerColor = palette.accentSoft,
                timeSelectorSelectedContentColor = palette.accentInk,
                timeSelectorUnselectedContainerColor = palette.bgRecessed,
                timeSelectorUnselectedContentColor = palette.inkPrimary,
                clockDialSelectedContentColor = palette.onAccent,
                clockDialUnselectedContentColor = palette.inkPrimary
            )
            Box(modifier = Modifier.fillMaxWidth(), contentAlignment = Alignment.Center) {
                if (useKeyboard) {
                    TimeInput(state = state, colors = colors)
                } else {
                    TimePicker(state = state, colors = colors)
                }
            }
        },
        dismissButton = {
            TextButton(onClick = onDismiss) {
                Text("Cancel", color = palette.inkSecondary)
            }
        },
        confirmButton = {
            TextButton(onClick = { onConfirm(state.hour, state.minute) }) {
                Text("Set time", color = palette.accentInk, fontWeight = FontWeight.SemiBold)
            }
        }
    )
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun CustomDatePickerDialog(
    initialDate: LocalDate?,
    onDismiss: () -> Unit,
    onConfirm: (LocalDate) -> Unit
) {
    val palette = LocalTodoPalette.current
    val initialMillis = (initialDate ?: LocalDate.now())
        .atStartOfDay(ZoneOffset.UTC)
        .toInstant()
        .toEpochMilli()
    val state = rememberDatePickerState(initialSelectedDateMillis = initialMillis)

    DatePickerDialog(
        onDismissRequest = onDismiss,
        confirmButton = {
            TextButton(
                onClick = {
                    val millis = state.selectedDateMillis
                    if (millis != null) {
                        val date = Instant.ofEpochMilli(millis).atZone(ZoneOffset.UTC).toLocalDate()
                        onConfirm(date)
                    } else {
                        onDismiss()
                    }
                }
            ) {
                Text("Set date", color = palette.accentInk, fontWeight = FontWeight.SemiBold)
            }
        },
        dismissButton = {
            TextButton(onClick = onDismiss) {
                Text("Cancel", color = palette.inkSecondary)
            }
        }
    ) {
        DatePicker(state = state)
    }
}

@Composable
fun CustomTimerDialog(
    initialMinutes: Int?,
    onDismiss: () -> Unit,
    onConfirm: (totalMinutes: Int) -> Unit
) {
    val palette = LocalTodoPalette.current
    val startH = ((initialMinutes ?: 25) / 60).takeIf { it > 0 }?.toString().orEmpty()
    val startM = ((initialMinutes ?: 25) % 60).toString()
    var hoursText by remember { mutableStateOf(startH) }
    var minsText by remember { mutableStateOf(startM) }

    val parsedTotal = ((hoursText.toIntOrNull() ?: 0) * 60 + (minsText.toIntOrNull() ?: 0)).coerceIn(0, 24 * 60)

    AlertDialog(
        onDismissRequest = onDismiss,
        containerColor = palette.bgSurface,
        title = {
            Text("Custom timer", color = palette.inkPrimary, fontSize = 18.sp, fontWeight = FontWeight.Bold)
        },
        text = {
            Column {
                Text(
                    "Set any countdown duration (up to 24 hours).",
                    color = palette.inkSecondary,
                    fontSize = 13.sp
                )
                Spacer(Modifier.height(14.dp))
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    val fieldColors = OutlinedTextFieldDefaults.colors(
                        focusedBorderColor = palette.accentInk,
                        unfocusedBorderColor = palette.borderHairline,
                        focusedContainerColor = palette.bgRecessed,
                        unfocusedContainerColor = palette.bgRecessed,
                        focusedTextColor = palette.inkPrimary,
                        unfocusedTextColor = palette.inkPrimary,
                        cursorColor = palette.accentInk
                    )
                    OutlinedTextField(
                        value = hoursText,
                        onValueChange = { if (it.length <= 2 && it.all(Char::isDigit)) hoursText = it },
                        label = { Text("Hours", fontSize = 12.sp) },
                        placeholder = { Text("0") },
                        singleLine = true,
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                        shape = RoundedCornerShape(12.dp),
                        colors = fieldColors,
                        modifier = Modifier.weight(1f)
                    )
                    OutlinedTextField(
                        value = minsText,
                        onValueChange = { if (it.length <= 3 && it.all(Char::isDigit)) minsText = it },
                        label = { Text("Minutes", fontSize = 12.sp) },
                        placeholder = { Text("25") },
                        singleLine = true,
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                        shape = RoundedCornerShape(12.dp),
                        colors = fieldColors,
                        modifier = Modifier.weight(1f)
                    )
                }
            }
        },
        dismissButton = {
            TextButton(onClick = onDismiss) {
                Text("Cancel", color = palette.inkSecondary)
            }
        },
        confirmButton = {
            TextButton(
                enabled = parsedTotal > 0,
                onClick = { onConfirm(parsedTotal) }
            ) {
                Text(
                    if (parsedTotal > 0) "Set ${formatDurationShort(parsedTotal)}" else "Set timer",
                    color = if (parsedTotal > 0) palette.accentInk else palette.inkMuted,
                    fontWeight = FontWeight.SemiBold
                )
            }
        }
    )
}

@Composable
fun WeekdayRepeatSelector(
    selectedMask: Int,
    onMaskChange: (Int) -> Unit,
    modifier: Modifier = Modifier
) {
    val palette = LocalTodoPalette.current
    val labels = listOf("M", "T", "W", "T", "F", "S", "S")
    Row(
        modifier = modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.spacedBy(6.dp)
    ) {
        (1..7).forEach { dow ->
            val selected = DayMasks.matches(selectedMask, dow)
            Box(
                modifier = Modifier
                    .weight(1f)
                    .height(40.dp)
                    .clip(RoundedCornerShape(10.dp))
                    .background(if (selected) palette.accentSoft else palette.bgRecessed)
                    .border(
                        width = 1.dp,
                        color = if (selected) palette.accentInk.copy(alpha = 0.5f) else palette.borderHairline,
                        shape = RoundedCornerShape(10.dp)
                    )
                    .clickable {
                        val bit = DayMasks.bitForIsoDay(dow)
                        val next = selectedMask xor bit
                        onMaskChange(next)
                    },
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = labels[dow - 1],
                    color = if (selected) palette.accentInk else palette.inkSecondary,
                    fontSize = 12.5.sp,
                    fontWeight = if (selected) FontWeight.Bold else FontWeight.Medium
                )
            }
        }
    }
}

fun formatDurationShort(totalMinutes: Int): String {
    val h = totalMinutes / 60
    val m = totalMinutes % 60
    return when {
        h > 0 && m > 0 -> "${h}h ${m}m"
        h > 0 -> "${h}h"
        else -> "${m}m"
    }
}
