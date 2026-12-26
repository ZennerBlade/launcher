package com.obsidian.launcher.feature.todo.quickadd

import android.content.Intent
import android.os.Bundle
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import com.obsidian.launcher.LauncherApplication
import com.obsidian.launcher.ui.todo.theme.ObsidianTodoTheme
import java.time.LocalDate
import java.time.format.DateTimeFormatter

/**
 * Translucent floating Activity launched from Obsidian Launcher quick-add button,
 * Android Share Sheet (`ACTION_SEND`), or highlighted text (`ACTION_PROCESS_TEXT`).
 */
class QuickAddTaskActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        val app = application as LauncherApplication
        val repo = app.container.todoRepository
        val settings = app.container.todoSettingsRepository

        val sharedText = when (intent?.action) {
            Intent.ACTION_SEND -> intent.getStringExtra(Intent.EXTRA_TEXT).orEmpty()
            Intent.ACTION_PROCESS_TEXT -> intent.getCharSequenceExtra(Intent.EXTRA_PROCESS_TEXT)?.toString().orEmpty()
            else -> ""
        }

        setContent {
            val themeMode by settings.themeMode.collectAsState()
            ObsidianTodoTheme(themeMode = themeMode) {
                QuickAddSheet(
                    initialText = sharedText,
                    onDismiss = { finish() },
                    onCreate = { title, dueDay, repeat, mask, remMs, timerMs, subtasks ->
                        repo.createTask(
                            title = title,
                            dueDateEpochDay = dueDay,
                            repeatType = repeat,
                            repeatDaysMask = mask,
                            reminderAtMs = remMs,
                            timerDurationMs = timerMs,
                            subtasks = subtasks
                        )
                        val msg = if (dueDay != null && dueDay > LocalDate.now().toEpochDay()) {
                            val d = LocalDate.ofEpochDay(dueDay).format(DateTimeFormatter.ofPattern("EEE, MMM d"))
                            "Scheduled · hidden until $d"
                        } else {
                            "Task added"
                        }
                        Toast.makeText(this, msg, Toast.LENGTH_SHORT).show()
                        finish()
                    }
                )
            }
        }
    }
}
