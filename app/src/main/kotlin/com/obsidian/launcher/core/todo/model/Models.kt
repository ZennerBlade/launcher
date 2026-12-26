package com.obsidian.launcher.core.todo.model

import androidx.compose.runtime.Immutable
import java.time.LocalDate

enum class RepeatType {
    NONE,
    DAILY,
    WEEKDAYS,
    WEEKLY;

    companion object {
        fun fromDb(raw: String?): RepeatType =
            entries.firstOrNull { it.name == raw } ?: NONE
    }
}

enum class TaskPriority {
    NORMAL,
    HIGH;

    companion object {
        fun fromDb(raw: String?): TaskPriority =
            entries.firstOrNull { it.name == raw } ?: NORMAL
    }
}

enum class AppThemeMode {
    SYSTEM,
    DARK,
    LIGHT;

    companion object {
        fun fromPref(raw: String?): AppThemeMode =
            entries.firstOrNull { it.name == raw } ?: DARK
    }
}

enum class MainTab(val route: String, val label: String) {
    TODAY("today", "Today"),
    UPCOMING("upcoming", "Upcoming"),
    ROUTINES("routines", "Routines"),
    DONE("done", "Done");

    companion object {
        fun fromRoute(raw: String?): MainTab =
            entries.firstOrNull { it.route.equals(raw, ignoreCase = true) } ?: TODAY
    }
}

@Immutable
data class SubtaskItem(
    val id: String,
    val taskId: String,
    val title: String,
    val isDone: Boolean,
    val sortOrder: Int
)

@Immutable
data class TaskItem(
    val id: String,
    val title: String,
    val notes: String = "",
    val dueDateEpochDay: Long? = null,
    val repeatType: RepeatType = RepeatType.NONE,
    /** Bitmask: Mon=1, Tue=2, Wed=4, Thu=8, Fri=16, Sat=32, Sun=64 */
    val repeatDaysMask: Int = 0,
    val repeatAnchorEpochDay: Long? = null,
    val lastCompletedCycleDay: Long? = null,
    val completedAtMs: Long? = null,
    val reminderAtMs: Long? = null,
    val snoozedUntilMs: Long? = null,
    val timerDurationMs: Long? = null,
    val priority: TaskPriority = TaskPriority.NORMAL,
    val sortOrder: Int = 0,
    val createdAtMs: Long = 0L,
    val updatedAtMs: Long = 0L,
    val subtasks: List<SubtaskItem> = emptyList()
) {
    val effectiveReminderMs: Long?
        get() = snoozedUntilMs ?: reminderAtMs

    val isRecurring: Boolean
        get() = repeatType != RepeatType.NONE

    val subtaskTotal: Int get() = subtasks.size
    val subtaskDone: Int get() = subtasks.count { it.isDone }
}

@Immutable
data class HomeTaskView(
    val task: TaskItem,
    val isOverdue: Boolean,
    val overdueDays: Int
)

@Immutable
data class RecurringRuleView(
    val task: TaskItem,
    val isDueToday: Boolean,
    val isDoneThisCycle: Boolean,
    val nextDueDate: LocalDate
)

@Immutable
data class RoutineEntry(
    val id: String,
    val routineId: String,
    /** ISO day of week: 1 = Mon .. 7 = Sun */
    val dayOfWeek: Int,
    val slotLabel: String? = null,
    val contentText: String,
    val sortOrder: Int = 0
)

@Immutable
data class RoutineGroup(
    val id: String,
    val name: String,
    val categoryTag: String? = null,
    val sortOrder: Int = 0,
    val createdAtMs: Long = 0L,
    val updatedAtMs: Long = 0L,
    val entries: List<RoutineEntry> = emptyList()
)

@Immutable
data class TodayRoutineEntryView(
    val routineId: String,
    val routineName: String,
    val categoryTag: String?,
    val dayOfWeek: Int,
    val slotLabel: String?,
    val contentText: String,
    val routineSortOrder: Int,
    val entrySortOrder: Int
)

@Immutable
data class TodoSummary(
    val todayActiveCount: Int,
    val overdueCount: Int,
    val todayRoutineCount: Int,
    val nextReminderAtMs: Long?
)

@Immutable
data class ParsedQuickTask(
    val rawText: String,
    val title: String,
    val dueDate: LocalDate? = null,
    val repeatType: RepeatType = RepeatType.NONE,
    val repeatDaysMask: Int = 0,
    val reminderHour: Int? = null,
    val reminderMinute: Int? = null,
    val timerMinutes: Int? = null,
    val subtasks: List<String> = emptyList()
) {
    val hasReminderTime: Boolean get() = reminderHour != null && reminderMinute != null
}

object DayMasks {
    const val MON = 1 shl 0
    const val TUE = 1 shl 1
    const val WED = 1 shl 2
    const val THU = 1 shl 3
    const val FRI = 1 shl 4
    const val SAT = 1 shl 5
    const val SUN = 1 shl 6
    const val WEEKDAYS = MON or TUE or WED or THU or FRI
    const val ALL_DAYS = WEEKDAYS or SAT or SUN

    fun bitForIsoDay(dayOfWeek: Int): Int = 1 shl ((dayOfWeek - 1).coerceIn(0, 6))

    fun matches(mask: Int, dayOfWeek: Int): Boolean = (mask and bitForIsoDay(dayOfWeek)) != 0

    fun shortLabel(dayOfWeek: Int): String = when (dayOfWeek) {
        1 -> "Mon"
        2 -> "Tue"
        3 -> "Wed"
        4 -> "Thu"
        5 -> "Fri"
        6 -> "Sat"
        7 -> "Sun"
        else -> ""
    }

    fun formatMask(mask: Int): String {
        if (mask == 0 || mask == ALL_DAYS) return "Every day"
        if (mask == WEEKDAYS) return "Weekdays"
        val names = (1..7).filter { matches(mask, it) }.map { shortLabel(it) }
        return names.joinToString(", ")
    }
}
