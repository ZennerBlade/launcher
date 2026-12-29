package com.obsidian.launcher.feature.todo.quickadd

import android.content.Intent
import android.os.Bundle
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import com.obsidian.launcher.LauncherApplication
import com.obsidian.launcher.ui.todo.theme.ObsidianTodoTheme
import java.time.LocalDate
import java.time.format.DateTimeFormatter

/**
 * Translucent floating Activity launched from Obsidian Launcher quick-add button,
 * Android Share Sheet (`ACTION_SEND`), or highlighted text (`ACTION_PROCESS_TEXT`).
 */
class QuickAddTaskActivity : ComponentActivity() {
    private var sharedTextState by mutableStateOf("")

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        val app = application as LauncherApplication
        val repo = app.container.todoRepository
        val settings = app.container.todoSettingsRepository

        sharedTextState = extractSharedText(intent)

        setContent {
            val themeMode by settings.themeMode.collectAsState()
            ObsidianTodoTheme(themeMode = themeMode) {
                QuickAddSheet(
                    initialText = sharedTextState,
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

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        sharedTextState = extractSharedText(intent)
    }

    private fun extractSharedText(incoming: Intent?): String = when (incoming?.action) {
        Intent.ACTION_SEND -> incoming.getStringExtra(Intent.EXTRA_TEXT).orEmpty()
        Intent.ACTION_PROCESS_TEXT -> incoming.getCharSequenceExtra(Intent.EXTRA_PROCESS_TEXT)?.toString().orEmpty()
        else -> ""
    }
}
