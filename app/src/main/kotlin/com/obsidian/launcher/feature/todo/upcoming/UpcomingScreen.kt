package com.obsidian.launcher.feature.todo.upcoming

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.obsidian.launcher.core.todo.domain.TaskVisibilityEngine
import com.obsidian.launcher.core.todo.model.DayMasks
import com.obsidian.launcher.core.todo.model.RepeatType
import com.obsidian.launcher.core.todo.model.TaskItem
import com.obsidian.launcher.ui.todo.components.MetaChip
import com.obsidian.launcher.ui.todo.components.TodoCheckRow
import com.obsidian.launcher.ui.todo.icons.TodoIcons
import com.obsidian.launcher.ui.todo.theme.FigtreeFontFamily
import com.obsidian.launcher.ui.todo.theme.LocalTodoPalette
import java.time.LocalDate
import java.time.format.DateTimeFormatter

private val FutureDateFmt = DateTimeFormatter.ofPattern("EEE, MMM d")

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun UpcomingScreen(
    tasks: List<TaskItem>,
    expandedIds: Set<String>,
    today: LocalDate = LocalDate.now(),
    onToggleComplete: (String) -> Unit,
    onToggleExpand: (String) -> Unit,
    onOpenDetail: (String) -> Unit,
    onToggleSubtask: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    val palette = LocalTodoPalette.current
    val grouped = remember(tasks, today) { TaskVisibilityEngine.resolveUpcomingOneOffTasks(tasks, today) }
    val recurring = remember(tasks, today) { TaskVisibilityEngine.resolveRecurringRules(tasks, today) }

    LazyColumn(
        modifier = modifier.fillMaxSize(),
        contentPadding = PaddingValues(start = 20.dp, end = 20.dp, top = 6.dp, bottom = 104.dp)
    ) {
        item(key = "hide_notice") {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(12.dp))
                    .background(palette.bgSurface)
                    .border(1.dp, palette.borderHairline, RoundedCornerShape(12.dp))
                    .padding(horizontal = 14.dp, vertical = 11.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Icon(
                    imageVector = TodoIcons.EyeOff,
                    contentDescription = null,
                    tint = palette.overdueInk,
                    modifier = Modifier.size(16.dp)
                )
                Text(
                    text = "Scheduled ahead — stays hidden from Today until its day arrives.",
                    color = palette.inkSecondary,
                    fontSize = 13.sp,
                    lineHeight = 19.sp
                )
            }
            Spacer(Modifier.height(24.dp))
        }

        if (grouped.isEmpty() && recurring.isEmpty()) {
            item(key = "empty_upcoming") {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(vertical = 44.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    Text(
                        text = "Nothing scheduled ahead",
                        color = palette.inkPrimary,
                        fontSize = 16.sp,
                        fontWeight = FontWeight.SemiBold
                    )
                    Spacer(Modifier.height(6.dp))
                    Text(
                        text = "Add a task with a future date or repeat rule and it will wait quietly here.",
                        color = palette.inkSecondary,
                        fontSize = 13.5.sp
                    )
                }
            }
        }

        grouped.entries.forEachIndexed { idx, (date, dayTasks) ->
            item(key = "hdr_${date}") {
                if (idx > 0) Spacer(Modifier.height(24.dp))
                Column {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(bottom = 10.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = date.format(FutureDateFmt),
                            color = palette.inkSecondary,
                            style = TextStyle(
                                fontFamily = FigtreeFontFamily,
                                fontWeight = FontWeight.SemiBold,
                                fontSize = 13.5.sp,
                                fontFeatureSettings = "tnum"
                            )
                        )
                        Text(
                            text = dayTasks.size.toString(),
                            color = palette.inkMuted,
                            fontSize = 12.sp
                        )
                    }
                    HorizontalDivider(thickness = 1.dp, color = palette.borderHairline)
                }
            }
            items(dayTasks, key = { it.id }) { task ->
                TodoCheckRow(
                    task = task,
                    isOverdue = false,
                    overdueDays = 0,
                    expanded = task.id in expandedIds,
                    onToggleComplete = { onToggleComplete(task.id) },
                    onToggleExpand = { onToggleExpand(task.id) },
                    onOpenDetail = { onOpenDetail(task.id) },
                    onToggleSubtask = onToggleSubtask,
                    modifier = Modifier.animateItem()
                )
            }
        }

        if (recurring.isNotEmpty()) {
            item(key = "hdr_recurring") {
                if (grouped.isNotEmpty()) Spacer(Modifier.height(24.dp))
                Column {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(bottom = 10.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = "Recurring rules",
                            color = palette.inkSecondary,
                            fontSize = 13.5.sp,
                            fontWeight = FontWeight.SemiBold
                        )
                        Text(text = recurring.size.toString(), color = palette.inkMuted, fontSize = 12.sp)
                    }
                    HorizontalDivider(thickness = 1.dp, color = palette.borderHairline)
                }
            }
            items(recurring, key = { "rec_${it.task.id}" }) { rule ->
                val t = rule.task
                val cadence = when (t.repeatType) {
                    RepeatType.DAILY -> "Every day"
                    RepeatType.WEEKDAYS -> "Weekdays"
                    RepeatType.WEEKLY -> "Every ${DayMasks.formatMask(t.repeatDaysMask)}"
                    RepeatType.NONE -> ""
                }
                val statusLabel = when {
                    rule.isDoneThisCycle -> "Done · next ${rule.nextDueDate.format(FutureDateFmt)}"
                    rule.isDueToday -> "Due today"
                    else -> "Next: ${rule.nextDueDate.format(FutureDateFmt)}"
                }
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable { onOpenDetail(t.id) }
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .heightIn(min = 56.dp)
                            .padding(vertical = 8.dp),
                        verticalAlignment = Alignment.Top
                    ) {
                        Box(
                            modifier = Modifier
                                .offset(x = (-10).dp)
                                .size(44.dp),
                            contentAlignment = Alignment.Center
                        ) {
                            Icon(
                                imageVector = TodoIcons.Repeat,
                                contentDescription = null,
                                tint = palette.accentInk,
                                modifier = Modifier.size(18.dp)
                            )
                        }
                        Column(
                            modifier = Modifier
                                .weight(1f)
                                .padding(top = 6.dp)
                        ) {
                            Text(
                                text = t.title,
                                color = palette.inkPrimary,
                                fontSize = 15.5.sp,
                                fontWeight = FontWeight.Medium
                            )
                            Spacer(Modifier.height(6.dp))
                            FlowRow(
                                horizontalArrangement = Arrangement.spacedBy(6.dp),
                                verticalArrangement = Arrangement.spacedBy(6.dp)
                            ) {
                                MetaChip(
                                    label = cadence,
                                    tint = palette.accentInk,
                                    background = palette.accentSoft
                                )
                                MetaChip(label = statusLabel)
                            }
                        }
                    }
                    HorizontalDivider(thickness = 1.dp, color = palette.borderHairline)
                }
            }
        }
    }
}
