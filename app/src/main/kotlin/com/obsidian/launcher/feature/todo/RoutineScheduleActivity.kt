package com.obsidian.launcher.feature.todo

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.obsidian.launcher.LauncherApplication
import com.obsidian.launcher.core.todo.ObsidianTodoBridge
import com.obsidian.launcher.feature.todo.routines.AddRoutineDialog
import com.obsidian.launcher.feature.todo.routines.RoutinesScreen
import com.obsidian.launcher.ui.todo.icons.TodoIcons
import com.obsidian.launcher.ui.todo.theme.LocalTodoPalette
import com.obsidian.launcher.ui.todo.theme.ObsidianTodoTheme
import java.time.LocalDate

class RoutineScheduleActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        val initialDay = intent?.getIntExtra(
            ObsidianTodoBridge.EXTRA_DAY_OF_WEEK,
            LocalDate.now().dayOfWeek.value
        )?.coerceIn(1, 7) ?: LocalDate.now().dayOfWeek.value

        val app = application as LauncherApplication
        val repo = app.container.todoRepository
        val settings = app.container.todoSettingsRepository

        setContent {
            val themeMode by settings.themeMode.collectAsState()
            val routines by repo.routines.collectAsState()
            var selectedDay by remember { mutableIntStateOf(initialDay) }
            var editingRoutineId by remember { mutableStateOf<String?>(null) }
            var showAddDialog by remember { mutableStateOf(false) }

            ObsidianTodoTheme(themeMode = themeMode) {
                val palette = LocalTodoPalette.current
                Column(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(palette.bgGround)
                        .statusBarsPadding()
                        .navigationBarsPadding()
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 8.dp, vertical = 6.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Box(
                                modifier = Modifier
                                    .size(44.dp)
                                    .clip(RoundedCornerShape(10.dp))
                                    .clickable { finish() },
                                contentAlignment = Alignment.Center
                            ) {
                                Icon(TodoIcons.ArrowLeft, contentDescription = "Back", tint = palette.inkPrimary, modifier = Modifier.size(22.dp))
                            }
                            Text(
                                "Routines",
                                color = palette.inkPrimary,
                                fontSize = 22.sp,
                                fontWeight = FontWeight.Bold
                            )
                        }
                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(10.dp))
                                .clickable { showAddDialog = true }
                                .padding(horizontal = 12.dp, vertical = 10.dp)
                        ) {
                            Text("+ Routine", color = palette.accentInk, fontSize = 13.5.sp, fontWeight = FontWeight.SemiBold)
                        }
                    }

                    RoutinesScreen(
                        routines = routines,
                        selectedDayOfWeek = selectedDay,
                        onSelectDay = {
                            selectedDay = it
                            editingRoutineId = null
                        },
                        editingRoutineId = editingRoutineId,
                        onStartEdit = { editingRoutineId = it },
                        onCancelEdit = { editingRoutineId = null },
                        onSaveDay = { rid, dow, slots ->
                            repo.saveRoutineDayEntries(rid, dow, slots)
                            editingRoutineId = null
                        },
                        onDeleteRoutine = { rid ->
                            repo.deleteRoutine(rid)
                            editingRoutineId = null
                        },
                        onSeedSkincareTemplate = { repo.seedStarterSkincareTemplate() },
                        onOpenAddRoutine = { showAddDialog = true },
                        modifier = Modifier.weight(1f)
                    )
                }

                if (showAddDialog) {
                    AddRoutineDialog(
                        onDismiss = { showAddDialog = false },
                        onCreate = { name, tag, slots ->
                            val created = repo.createRoutine(name, tag, slots)
                            editingRoutineId = created.id
                            showAddDialog = false
                        }
                    )
                }
            }
        }
    }
}
