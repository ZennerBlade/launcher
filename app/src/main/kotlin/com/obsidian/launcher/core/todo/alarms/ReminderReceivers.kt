package com.obsidian.launcher.core.todo.alarms

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import com.obsidian.launcher.LauncherApplication

import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.launch

class ReminderAlarmReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        val taskId = intent.getStringExtra(ReminderScheduler.EXTRA_TASK_ID) ?: return
        val app = context.applicationContext as? LauncherApplication ?: return
        val isTimer = intent.getBooleanExtra(ReminderScheduler.EXTRA_IS_TIMER, false)
        val pending = goAsync()
        receiverScope.launch {
            try {
                val task = app.container.todoRepository.getTaskByIdSync(taskId) ?: return@launch
                if (task.completedAtMs != null) return@launch
                val todayEpochDay = java.time.LocalDate.now().toEpochDay()
                if (task.isRecurring && task.lastCompletedCycleDay == todayEpochDay) return@launch
                app.container.todoReminderScheduler.postTaskNotification(taskId, task.title, isTimer)
            } finally {
                pending.finish()
            }
        }
    }
}

class NotificationActionReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        val taskId = intent.getStringExtra(ReminderScheduler.EXTRA_TASK_ID) ?: return
        val app = context.applicationContext as? LauncherApplication ?: return
        val action = intent.action ?: return
        val repo = app.container.todoRepository
        val scheduler = app.container.todoReminderScheduler
        val pending = goAsync()
        receiverScope.launch {
            try {
                when (action) {
                    ReminderScheduler.ACTION_MARK_DONE -> {
                        repo.completeTaskFromNotification(taskId)
                        scheduler.cancelForTask(taskId)
                    }
                    ReminderScheduler.ACTION_SNOOZE_15M -> {
                        repo.snoozeTask(taskId, 15)
                        scheduler.dismissNotification(taskId)
                    }
                    ReminderScheduler.ACTION_SNOOZE_1H -> {
                        repo.snoozeTask(taskId, 60)
                        scheduler.dismissNotification(taskId)
                    }
                    ReminderScheduler.ACTION_SNOOZE_TOMORROW -> {
                        repo.snoozeTaskToTomorrowMorning(taskId)
                        scheduler.dismissNotification(taskId)
                    }
                }
            } finally {
                pending.finish()
            }
        }
    }
}

class BootRescheduleReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        when (intent.action) {
            Intent.ACTION_BOOT_COMPLETED,
            Intent.ACTION_TIME_CHANGED,
            Intent.ACTION_TIMEZONE_CHANGED -> {
                val app = context.applicationContext as? LauncherApplication ?: return
                val pending = goAsync()
                receiverScope.launch {
                    try {
                        app.container.todoRepository.rescheduleAllPendingReminders()
                    } finally {
                        pending.finish()
                    }
                }
            }
        }
    }
}

private val receiverScope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
