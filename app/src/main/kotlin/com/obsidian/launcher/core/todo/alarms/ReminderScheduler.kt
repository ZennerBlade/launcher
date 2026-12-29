package com.obsidian.launcher.core.todo.alarms

import android.app.AlarmManager
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.provider.Settings
import androidx.core.app.NotificationCompat
import com.obsidian.launcher.R
import com.obsidian.launcher.core.todo.ObsidianTodoBridge
import com.obsidian.launcher.core.todo.model.TaskItem
import com.obsidian.launcher.feature.todo.detail.TaskDetailActivity

class ReminderScheduler(context: Context) {
    private val appContext = context.applicationContext
    private val alarmManager = appContext.getSystemService(Context.ALARM_SERVICE) as AlarmManager
    private val notificationManager = appContext.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager

    fun ensureChannels() {
        val reminders = NotificationChannel(
            CHANNEL_REMINDERS,
            "Task Reminders",
            NotificationManager.IMPORTANCE_HIGH
        ).apply {
            description = "Opt-in reminders attached to specific tasks"
            enableVibration(true)
        }
        val timers = NotificationChannel(
            CHANNEL_TIMERS,
            "Task Timers",
            NotificationManager.IMPORTANCE_HIGH
        ).apply {
            description = "Countdown timer alerts started on tasks"
            enableVibration(true)
        }
        notificationManager.createNotificationChannel(reminders)
        notificationManager.createNotificationChannel(timers)
    }

    fun canScheduleExactAlarms(): Boolean = alarmManager.canScheduleExactAlarms()

    fun openExactAlarmSettings() {
        val intent = Intent(
            Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM,
            Uri.parse("package:${appContext.packageName}")
        ).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        appContext.startActivity(intent)
    }

    fun scheduleForTask(task: TaskItem, nowMs: Long = System.currentTimeMillis()) {
        if (task.completedAtMs != null) {
            cancelForTask(task.id)
            return
        }
        val triggerMs = task.effectiveReminderMs
        if (triggerMs == null || triggerMs <= nowMs) {
            cancelForTask(task.id)
            return
        }
        val isTimer = task.timerDurationMs != null && task.snoozedUntilMs == null
        val pending = buildAlarmPendingIntent(task.id, task.title, isTimer)
        if (alarmManager.canScheduleExactAlarms()) {
            alarmManager.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerMs, pending)
        } else {
            alarmManager.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerMs, pending)
        }
    }

    fun cancelForTask(taskId: String) {
        val intent = Intent(appContext, ReminderAlarmReceiver::class.java).apply {
            action = ACTION_ALARM_FIRE
            data = Uri.parse("obsidian-todo://alarm/$taskId")
        }
        val pending = PendingIntent.getBroadcast(
            appContext,
            taskId.hashCode(),
            intent,
            PendingIntent.FLAG_NO_CREATE or PendingIntent.FLAG_IMMUTABLE
        )
        if (pending != null) {
            alarmManager.cancel(pending)
            pending.cancel()
        }
        notificationManager.cancel(taskId, 0)
    }

    fun dismissNotification(taskId: String) {
        notificationManager.cancel(taskId, 0)
    }

    fun postTaskNotification(taskId: String, title: String, isTimer: Boolean) {
        ensureChannels()
        val channel = if (isTimer) CHANNEL_TIMERS else CHANNEL_REMINDERS
        val reqCode = taskId.hashCode()

        val openIntent = Intent(appContext, TaskDetailActivity::class.java).apply {
            data = Uri.parse("obsidian-todo://task/$taskId")
            putExtra(ObsidianTodoBridge.EXTRA_TASK_ID, taskId)
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
        }
        val openPending = PendingIntent.getActivity(
            appContext,
            reqCode,
            openIntent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )

        val donePending = actionPendingIntent(taskId, ACTION_MARK_DONE, reqCode + 1)
        val snooze15Pending = actionPendingIntent(taskId, ACTION_SNOOZE_15M, reqCode + 2)
        val snooze1hPending = actionPendingIntent(taskId, ACTION_SNOOZE_1H, reqCode + 3)

        val notification = NotificationCompat.Builder(appContext, channel)
            .setSmallIcon(R.drawable.ic_todo_notification)
            .setContentTitle(if (isTimer) "Timer finished" else "Reminder")
            .setContentText(title)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setCategory(if (isTimer) NotificationCompat.CATEGORY_ALARM else NotificationCompat.CATEGORY_REMINDER)
            .setAutoCancel(true)
            .setContentIntent(openPending)
            .addAction(0, "Mark done", donePending)
            .addAction(0, "+15m", snooze15Pending)
            .addAction(0, "+1h", snooze1hPending)
            .build()

        runCatching {
            notificationManager.notify(taskId, 0, notification)
        }
    }

    fun hasNotificationPermission(): Boolean {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            notificationManager.areNotificationsEnabled()
        } else {
            true
        }
    }

    private fun buildAlarmPendingIntent(taskId: String, title: String, isTimer: Boolean): PendingIntent {
        val intent = Intent(appContext, ReminderAlarmReceiver::class.java).apply {
            action = ACTION_ALARM_FIRE
            data = Uri.parse("obsidian-todo://alarm/$taskId")
            putExtra(EXTRA_TASK_ID, taskId)
            putExtra(EXTRA_TASK_TITLE, title)
            putExtra(EXTRA_IS_TIMER, isTimer)
        }
        return PendingIntent.getBroadcast(
            appContext,
            taskId.hashCode(),
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
    }

    private fun actionPendingIntent(taskId: String, action: String, reqCode: Int): PendingIntent {
        val intent = Intent(appContext, NotificationActionReceiver::class.java).apply {
            this.action = action
            data = Uri.parse("obsidian-todo://action/$action/$taskId")
            putExtra(EXTRA_TASK_ID, taskId)
        }
        return PendingIntent.getBroadcast(
            appContext,
            reqCode,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
    }

    companion object {
        const val CHANNEL_REMINDERS = "todo_reminders"
        const val CHANNEL_TIMERS = "todo_timers"

        const val ACTION_ALARM_FIRE = "com.obsidian.launcher.todo.ACTION_ALARM_FIRE"
        const val ACTION_MARK_DONE = "com.obsidian.launcher.todo.ACTION_MARK_DONE"
        const val ACTION_SNOOZE_15M = "com.obsidian.launcher.todo.ACTION_SNOOZE_15M"
        const val ACTION_SNOOZE_1H = "com.obsidian.launcher.todo.ACTION_SNOOZE_1H"
        const val ACTION_SNOOZE_TOMORROW = "com.obsidian.launcher.todo.ACTION_SNOOZE_TOMORROW"

        const val EXTRA_TASK_ID = "extra_alarm_task_id"
        const val EXTRA_TASK_TITLE = "extra_alarm_task_title"
        const val EXTRA_IS_TIMER = "extra_alarm_is_timer"
    }
}
