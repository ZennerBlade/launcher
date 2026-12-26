package com.obsidian.launcher.feature.todo.today

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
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
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.obsidian.launcher.core.todo.domain.TaskVisibilityEngine
import com.obsidian.launcher.core.todo.model.TaskItem
import com.obsidian.launcher.ui.todo.components.TodoCheckRow
import com.obsidian.launcher.ui.todo.icons.TodoIcons
import com.obsidian.launcher.ui.todo.theme.FigtreeFontFamily
import com.obsidian.launcher.ui.todo.theme.LocalTodoPalette
import java.time.LocalDate

@Composable
fun TodayScreen(
    tasks: List<TaskItem>,
    expandedIds: Set<String>,
    today: LocalDate = LocalDate.now(),
    onToggleComplete: (String) -> Unit,
    onToggleExpand: (String) -> Unit,
    onOpenDetail: (String) -> Unit,
    onToggleSubtask: (String) -> Unit,
    onQuickAdd: () -> Unit,
    modifier: Modifier = Modifier
) {
    val palette = LocalTodoPalette.current
    val homeTasks = remember(tasks, today) {
        TaskVisibilityEngine.resolveHomeTasks(tasks, today)
    }
    val overdue = remember(homeTasks) { homeTasks.filter { it.isOverdue } }
    val active = remember(homeTasks) { homeTasks.filterNot { it.isOverdue } }

    if (homeTasks.isEmpty()) {
        AnimatedVisibility(
            visible = true,
            enter = fadeIn(tween(220)),
            modifier = modifier.fillMaxSize()
        ) {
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
                    Icon(
                        imageVector = TodoIcons.Today,
                        contentDescription = null,
                        tint = palette.successInk,
                        modifier = Modifier.size(24.dp)
                    )
                }
                Spacer(Modifier.height(14.dp))
                Text(
                    text = "All clear for today",
                    color = palette.inkPrimary,
                    fontSize = 18.sp,
                    fontWeight = FontWeight.SemiBold
                )
                Spacer(Modifier.height(6.dp))
                Text(
                    text = "Nothing overdue or due right now. Future tasks stay hidden until their day.",
                    color = palette.inkSecondary,
                    fontSize = 14.sp,
                    lineHeight = 20.sp,
                    textAlign = TextAlign.Center
                )
                Spacer(Modifier.height(18.dp))
                Row(
                    modifier = Modifier
                        .clip(RoundedCornerShape(12.dp))
                        .background(palette.accentInk)
                        .clickable(onClick = onQuickAdd)
                        .padding(horizontal = 18.dp, vertical = 12.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Icon(TodoIcons.Plus, contentDescription = null, tint = palette.onAccent, modifier = Modifier.size(16.dp))
                    Text("Add a task", color = palette.onAccent, fontSize = 14.sp, fontWeight = FontWeight.SemiBold)
                }
            }
        }
        return
    }

    LazyColumn(
        modifier = modifier.fillMaxSize(),
        contentPadding = PaddingValues(start = 20.dp, end = 20.dp, top = 6.dp, bottom = 104.dp)
    ) {
        if (overdue.isNotEmpty()) {
            item(key = "hdr_overdue") {
                SectionHeader(title = "Overdue", count = overdue.size, isOverdue = true)
            }
            items(overdue, key = { it.task.id }) { view ->
                TodoCheckRow(
                    task = view.task,
                    isOverdue = true,
                    overdueDays = view.overdueDays,
                    expanded = view.task.id in expandedIds,
                    onToggleComplete = { onToggleComplete(view.task.id) },
                    onToggleExpand = { onToggleExpand(view.task.id) },
                    onOpenDetail = { onOpenDetail(view.task.id) },
                    onToggleSubtask = onToggleSubtask,
                    modifier = Modifier.animateItem()
                )
            }
            if (active.isNotEmpty()) {
                item(key = "gap_overdue_active") { Spacer(Modifier.height(24.dp)) }
            }
        }

        if (active.isNotEmpty()) {
            item(key = "hdr_active") {
                SectionHeader(title = "Active", count = active.size, isOverdue = false)
            }
            items(active, key = { it.task.id }) { view ->
                TodoCheckRow(
                    task = view.task,
                    isOverdue = false,
                    overdueDays = 0,
                    expanded = view.task.id in expandedIds,
                    onToggleComplete = { onToggleComplete(view.task.id) },
                    onToggleExpand = { onToggleExpand(view.task.id) },
                    onOpenDetail = { onOpenDetail(view.task.id) },
                    onToggleSubtask = onToggleSubtask,
                    modifier = Modifier.animateItem()
                )
            }
        }
    }
}

@Composable
private fun SectionHeader(title: String, count: Int, isOverdue: Boolean) {
    val palette = LocalTodoPalette.current
    Column(modifier = Modifier.fillMaxWidth()) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(bottom = 10.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = title,
                color = if (isOverdue) palette.overdueInk else palette.inkSecondary,
                fontSize = 13.5.sp,
                fontWeight = FontWeight.SemiBold
            )
            Text(
                text = count.toString(),
                color = palette.inkMuted,
                style = TextStyle(
                    fontFamily = FigtreeFontFamily,
                    fontWeight = FontWeight.Medium,
                    fontSize = 12.sp,
                    fontFeatureSettings = "tnum"
                )
            )
        }
        HorizontalDivider(thickness = 1.dp, color = palette.borderHairline)
    }
}
