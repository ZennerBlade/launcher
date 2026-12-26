package com.obsidian.launcher.feature.todo.done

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
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.obsidian.launcher.core.todo.domain.TaskVisibilityEngine
import com.obsidian.launcher.core.todo.model.TaskItem
import com.obsidian.launcher.ui.todo.components.MetaChip
import com.obsidian.launcher.ui.todo.icons.TodoIcons
import com.obsidian.launcher.ui.todo.theme.LocalTodoPalette
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import java.time.format.DateTimeFormatter

private val DoneFmt = DateTimeFormatter.ofPattern("MMM d · h:mm a")
private val DoneTimeOnlyFmt = DateTimeFormatter.ofPattern("h:mm a")

@Composable
fun DoneScreen(
    tasks: List<TaskItem>,
    onRestore: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    val palette = LocalTodoPalette.current
    val completed = remember(tasks) { TaskVisibilityEngine.resolveCompletedTasks(tasks) }
    val today = remember { LocalDate.now() }

    if (completed.isEmpty()) {
        Column(
            modifier = modifier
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
                Icon(TodoIcons.Done, contentDescription = null, tint = palette.successInk, modifier = Modifier.size(22.dp))
            }
            Spacer(Modifier.height(14.dp))
            Text("No completed tasks yet", color = palette.inkPrimary, fontSize = 18.sp, fontWeight = FontWeight.SemiBold)
            Spacer(Modifier.height(6.dp))
            Text(
                "Checked items move here cleanly so Today stays focused.",
                color = palette.inkSecondary,
                fontSize = 14.sp,
                lineHeight = 20.sp,
                textAlign = TextAlign.Center
            )
        }
        return
    }

    LazyColumn(
        modifier = modifier.fillMaxSize(),
        contentPadding = PaddingValues(start = 20.dp, end = 20.dp, top = 6.dp, bottom = 36.dp)
    ) {
        item(key = "hdr_done") {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(bottom = 10.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text("Completed", color = palette.inkSecondary, fontSize = 13.5.sp, fontWeight = FontWeight.SemiBold)
                Text(completed.size.toString(), color = palette.inkMuted, fontSize = 12.sp)
            }
            HorizontalDivider(thickness = 1.dp, color = palette.borderHairline)
        }
        items(completed, key = { it.id }) { task ->
            val zdt = Instant.ofEpochMilli(task.completedAtMs ?: 0L).atZone(ZoneId.systemDefault())
            val stamp = when (zdt.toLocalDate()) {
                today -> "Today · ${zdt.format(DoneTimeOnlyFmt)}"
                today.minusDays(1) -> "Yesterday · ${zdt.format(DoneTimeOnlyFmt)}"
                else -> zdt.format(DoneFmt)
            }
            Column(modifier = Modifier.fillMaxWidth().animateItem()) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .heightIn(min = 56.dp)
                        .padding(vertical = 6.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Box(
                        modifier = Modifier
                            .offset(x = (-10).dp)
                            .size(44.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        Box(
                            modifier = Modifier
                                .size(22.dp)
                                .clip(CircleShape)
                                .background(palette.successInk),
                            contentAlignment = Alignment.Center
                        ) {
                            Icon(TodoIcons.Check, contentDescription = null, tint = palette.onSuccess, modifier = Modifier.size(13.dp))
                        }
                    }
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = task.title,
                            color = palette.inkMuted,
                            textDecoration = TextDecoration.LineThrough,
                            fontSize = 15.sp,
                            fontWeight = FontWeight.Medium
                        )
                        Spacer(Modifier.height(5.dp))
                        MetaChip(label = stamp)
                    }
                    Box(
                        modifier = Modifier
                            .heightIn(min = 44.dp)
                            .clip(RoundedCornerShape(10.dp))
                            .clickable { onRestore(task.id) }
                            .padding(horizontal = 10.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        Text("Restore", color = palette.accentInk, fontSize = 13.sp, fontWeight = FontWeight.SemiBold)
                    }
                }
                HorizontalDivider(thickness = 1.dp, color = palette.borderHairline)
            }
        }
    }
}
