package com.obsidian.launcher.core.todo.alarms

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import com.obsidian.launcher.LauncherApplication

class ReminderAlarmReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        val taskId = intent.getStringExtra(ReminderScheduler.EXTRA_TASK_ID) ?: return
        val app = context.applicationContext as? LauncherApplication ?: return
        val task = app.container.todoRepository.getTaskByIdSync(taskId)
        if (task == null || task.completedAtMs != null) return
        val title = task.title
        val isTimer = intent.getBooleanExtra(ReminderScheduler.EXTRA_IS_TIMER, false)
        app.container.todoReminderScheduler.postTaskNotification(taskId, title, isTimer)
    }
}

class NotificationActionReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        val taskId = intent.getStringExtra(ReminderScheduler.EXTRA_TASK_ID) ?: return
        val app = context.applicationContext as? LauncherApplication ?: return
        val repo = app.container.todoRepository
        val scheduler = app.container.todoReminderScheduler

        when (intent.action) {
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
    }
}

class BootRescheduleReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        when (intent.action) {
            Intent.ACTION_BOOT_COMPLETED,
            Intent.ACTION_TIME_CHANGED,
            Intent.ACTION_TIMEZONE_CHANGED -> {
                val app = context.applicationContext as? LauncherApplication ?: return
                app.container.todoRepository.rescheduleAllPendingReminders()
            }
        }
    }
}
