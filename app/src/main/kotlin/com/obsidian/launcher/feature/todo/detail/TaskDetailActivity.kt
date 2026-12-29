package com.obsidian.launcher.feature.todo.detail

import android.os.Bundle
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import com.obsidian.launcher.LauncherApplication
import com.obsidian.launcher.core.todo.ObsidianTodoBridge
import com.obsidian.launcher.ui.todo.theme.ObsidianTodoTheme

class TaskDetailActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        val taskId = intent?.getStringExtra(ObsidianTodoBridge.EXTRA_TASK_ID)
        if (taskId.isNullOrBlank()) {
            finish()
            return
        }

        val app = application as LauncherApplication
        val repo = app.container.todoRepository
        val settings = app.container.todoSettingsRepository

        setContent {
            val themeMode by settings.themeMode.collectAsState()
            val allTasks by repo.tasks.collectAsState()
            val task = allTasks.firstOrNull { it.id == taskId }

            ObsidianTodoTheme(themeMode = themeMode) {
                if (task != null) {
                    TaskDetailSheet(
                        task = task,
                        onDismiss = { finish() },
                        onSave = { title, notes, due, rep, mask, rem, tim, prio ->
                            repo.updateTask(task.id, title, notes, due, rep, mask, rem, tim, prio)
                            Toast.makeText(this, "Task saved", Toast.LENGTH_SHORT).show()
                            finish()
                        },
                        onDelete = {
                            repo.deleteTask(task.id)
                            Toast.makeText(this, "Task deleted", Toast.LENGTH_SHORT).show()
                            finish()
                        },
                        onAddSubtask = { repo.addSubtask(task.id, it) },
                        onToggleSubtask = { repo.toggleSubtask(it) },
                        onDeleteSubtask = { repo.deleteSubtask(it) }
                    )
                } else {
                    LaunchedEffect(Unit) { finish() }
                }
            }
        }
    }
}
