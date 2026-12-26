package com.obsidian.launcher.feature.todo.routines

import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Icon
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.obsidian.launcher.core.todo.model.RoutineGroup
import com.obsidian.launcher.ui.todo.components.RoutineFolioBlock
import com.obsidian.launcher.ui.todo.components.WeekdayPillStrip
import com.obsidian.launcher.ui.todo.icons.TodoIcons
import com.obsidian.launcher.ui.todo.theme.LocalTodoPalette
import java.time.DayOfWeek
import java.time.LocalDate
import java.time.temporal.TemporalAdjusters

private val FolioEaseOut = CubicBezierEasing(0.22f, 1f, 0.36f, 1f)

@Composable
fun RoutinesScreen(
    routines: List<RoutineGroup>,
    selectedDayOfWeek: Int,
    onSelectDay: (Int) -> Unit,
    editingRoutineId: String?,
    onStartEdit: (String) -> Unit,
    onCancelEdit: () -> Unit,
    onSaveDay: (routineId: String, dayOfWeek: Int, slots: List<Pair<String, String>>) -> Unit,
    onDeleteRoutine: (String) -> Unit,
    onSeedSkincareTemplate: () -> Unit,
    onOpenAddRoutine: () -> Unit,
    modifier: Modifier = Modifier
) {
    val palette = LocalTodoPalette.current
    val today = remember { LocalDate.now() }
    val weekDates = remember(today) {
        val monday = today.with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY))
        (0..6).map { monday.plusDays(it.toLong()) }
    }

    Column(modifier = modifier.fillMaxSize()) {
        Box(modifier = Modifier.padding(horizontal = 20.dp, vertical = 6.dp)) {
            WeekdayPillStrip(
                selectedDayOfWeek = selectedDayOfWeek,
                todayDayOfWeek = today.dayOfWeek.value,
                weekDates = weekDates,
                onSelectDay = onSelectDay
            )
        }
        Spacer(Modifier.height(14.dp))

        if (routines.isEmpty()) {
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(horizontal = 32.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.Center
            ) {
                Box(
                    modifier = Modifier
                        .size(52.dp)
                        .clip(RoundedCornerShape(14.dp))
                        .background(palette.bgSurface)
                        .border(1.dp, palette.borderHairline, RoundedCornerShape(14.dp)),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(TodoIcons.Routines, contentDescription = null, tint = palette.accentInk, modifier = Modifier.size(22.dp))
                }
                Spacer(Modifier.height(14.dp))
                Text("No reference routines yet", color = palette.inkPrimary, fontSize = 18.sp, fontWeight = FontWeight.SemiBold)
                Spacer(Modifier.height(6.dp))
                Text(
                    "Store read-only weekly plans like Skincare or Workout Split — no checkboxes needed. Only today's plan shows in Obsidian Launcher's Left Hub.",
                    color = palette.inkSecondary,
                    fontSize = 14.sp,
                    lineHeight = 20.sp,
                    textAlign = TextAlign.Center
                )
                Spacer(Modifier.height(20.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(12.dp))
                            .background(palette.bgSurface)
                            .border(1.dp, palette.borderHairline, RoundedCornerShape(12.dp))
                            .clickable(onClick = onSeedSkincareTemplate)
                            .padding(horizontal = 14.dp, vertical = 12.dp)
                    ) {
                        Text("Skincare template", color = palette.inkPrimary, fontSize = 13.5.sp, fontWeight = FontWeight.Medium)
                    }
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(12.dp))
                            .background(palette.accentInk)
                            .clickable(onClick = onOpenAddRoutine)
                            .padding(horizontal = 16.dp, vertical = 12.dp)
                    ) {
                        Text("+ Routine", color = palette.onAccent, fontSize = 13.5.sp, fontWeight = FontWeight.SemiBold)
                    }
                }
            }
            return
        }

        AnimatedContent(
            targetState = selectedDayOfWeek,
            transitionSpec = {
                val forward = targetState >= initialState
                val inOffset = { width: Int -> if (forward) width / 8 else -width / 8 }
                val outOffset = { width: Int -> if (forward) -width / 10 else width / 10 }
                (slideInHorizontally(tween(190, easing = FolioEaseOut), inOffset) + fadeIn(tween(170)))
                    .togetherWith(slideOutHorizontally(tween(150, easing = FolioEaseOut), outOffset) + fadeOut(tween(120)))
            },
            label = "routine_day_slide",
            modifier = Modifier.weight(1f)
        ) { dow ->
            LazyColumn(
                modifier = Modifier.fillMaxSize(),
                contentPadding = PaddingValues(start = 20.dp, end = 20.dp, top = 4.dp, bottom = 36.dp),
                verticalArrangement = Arrangement.spacedBy(24.dp)
            ) {
                routines.forEach { routine ->
                    item(key = "${routine.id}_$dow") {
                        RoutineFolioBlock(
                            routine = routine,
                            dayOfWeek = dow,
                            isEditing = editingRoutineId == routine.id,
                            onStartEdit = { onStartEdit(routine.id) },
                            onCancelEdit = onCancelEdit,
                            onSaveDay = { slots -> onSaveDay(routine.id, dow, slots) },
                            onDeleteRoutine = { onDeleteRoutine(routine.id) }
                        )
                    }
                }
            }
        }
    }
}

@Composable
fun AddRoutineDialog(
    onDismiss: () -> Unit,
    onCreate: (name: String, tag: String?, slots: List<String>) -> Unit
) {
    val palette = LocalTodoPalette.current
    var name by remember { mutableStateOf("") }
    var tag by remember { mutableStateOf("Daily plan") }
    var slotsText by remember { mutableStateOf("Evening, Night") }

    AlertDialog(
        onDismissRequest = onDismiss,
        containerColor = palette.bgSurface,
        title = {
            Text("New reference routine", color = palette.inkPrimary, fontSize = 18.sp, fontWeight = FontWeight.Bold)
        },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                val colors = OutlinedTextFieldDefaults.colors(
                    focusedBorderColor = palette.accentInk,
                    unfocusedBorderColor = palette.borderHairline,
                    focusedContainerColor = palette.bgRecessed,
                    unfocusedContainerColor = palette.bgRecessed,
                    focusedTextColor = palette.inkPrimary,
                    unfocusedTextColor = palette.inkPrimary,
                    cursorColor = palette.accentInk
                )
                OutlinedTextField(
                    value = name,
                    onValueChange = { name = it },
                    label = { Text("Routine name", fontSize = 12.sp) },
                    placeholder = { Text("e.g. Skincare or Workout Split") },
                    singleLine = true,
                    shape = RoundedCornerShape(12.dp),
                    colors = colors,
                    modifier = Modifier.fillMaxWidth()
                )
                OutlinedTextField(
                    value = tag,
                    onValueChange = { tag = it },
                    label = { Text("Label (optional)", fontSize = 12.sp) },
                    singleLine = true,
                    shape = RoundedCornerShape(12.dp),
                    colors = colors,
                    modifier = Modifier.fillMaxWidth()
                )
                OutlinedTextField(
                    value = slotsText,
                    onValueChange = { slotsText = it },
                    label = { Text("Slots (comma-separated)", fontSize = 12.sp) },
                    placeholder = { Text("Evening, Night or Session") },
                    singleLine = true,
                    shape = RoundedCornerShape(12.dp),
                    colors = colors,
                    modifier = Modifier.fillMaxWidth()
                )
            }
        },
        dismissButton = {
            TextButton(onClick = onDismiss) { Text("Cancel", color = palette.inkSecondary) }
        },
        confirmButton = {
            val valid = name.trim().isNotEmpty()
            TextButton(
                enabled = valid,
                onClick = {
                    val slots = slotsText.split(",")
                        .map { it.trim() }
                        .filter { it.isNotEmpty() }
                        .ifEmpty { listOf("Reference") }
                    onCreate(name.trim(), tag.trim().ifEmpty { null }, slots)
                }
            ) {
                Text("Create", color = if (valid) palette.accentInk else palette.inkMuted, fontWeight = FontWeight.SemiBold)
            }
        }
    )
}
