package com.obsidian.launcher.core.todo.domain

import com.obsidian.launcher.core.todo.model.DayMasks
import com.obsidian.launcher.core.todo.model.HomeTaskView
import com.obsidian.launcher.core.todo.model.RecurringRuleView
import com.obsidian.launcher.core.todo.model.RepeatType
import com.obsidian.launcher.core.todo.model.RoutineGroup
import com.obsidian.launcher.core.todo.model.TaskItem
import com.obsidian.launcher.core.todo.model.TodayRoutineEntryView
import com.obsidian.launcher.core.todo.model.TodoSummary
import java.time.LocalDate

/**
 * Pure deterministic visibility engine implementing Obsidian ToDo's core rules:
 * 1. Strict Hide-Until-Due: future one-off tasks never appear on Home/Today.
 * 2. Recurring accountability tasks (e.g. Weekly Vitamin D) appear only on due days,
 *    vanish immediately once completed for the current cycle, and reset cleanly if missed.
 * 3. Unfinished one-off scheduled tasks carry over to Today with overdue metadata.
 * 4. Read-only weekly routines surface ONLY today's day-of-week entries.
 */
object TaskVisibilityEngine {

    fun isRecurringDueOn(task: TaskItem, date: LocalDate): Boolean {
        val dayOfWeek = date.dayOfWeek.value
        val epochDay = date.toEpochDay()
        return when (task.repeatType) {
            RepeatType.NONE -> false
            RepeatType.DAILY -> true
            RepeatType.WEEKDAYS -> {
                val mask = if (task.repeatDaysMask != 0) task.repeatDaysMask else DayMasks.WEEKDAYS
                DayMasks.matches(mask, dayOfWeek)
            }
            RepeatType.WEEKLY -> {
                when {
                    task.repeatDaysMask != 0 -> DayMasks.matches(task.repeatDaysMask, dayOfWeek)
                    task.repeatAnchorEpochDay != null -> {
                        val anchorDow = LocalDate.ofEpochDay(task.repeatAnchorEpochDay).dayOfWeek.value
                        dayOfWeek == anchorDow && epochDay >= task.repeatAnchorEpochDay
                    }
                    task.dueDateEpochDay != null -> {
                        val anchorDow = LocalDate.ofEpochDay(task.dueDateEpochDay).dayOfWeek.value
                        dayOfWeek == anchorDow
                    }
                    else -> false
                }
            }
        }
    }

    fun nextDueDate(task: TaskItem, fromDate: LocalDate): LocalDate {
        val todayEpoch = fromDate.toEpochDay()
        val doneToday = task.lastCompletedCycleDay == todayEpoch
        val startOffset = if (doneToday) 1L else 0L
        for (offset in startOffset..7L) {
            val candidate = fromDate.plusDays(offset)
            if (isRecurringDueOn(task, candidate)) return candidate
        }
        return fromDate.plusDays(7)
    }

    fun resolveHomeTasks(tasks: List<TaskItem>, today: LocalDate): List<HomeTaskView> {
        val todayEpoch = today.toEpochDay()
        val result = ArrayList<HomeTaskView>(tasks.size)

        for (task in tasks) {
            if (task.completedAtMs != null) continue
            if (task.isRecurring) {
                if (!isRecurringDueOn(task, today)) continue
                if (task.lastCompletedCycleDay == todayEpoch) continue
                result += HomeTaskView(task = task, isOverdue = false, overdueDays = 0)
            } else {
                val due = task.dueDateEpochDay
                when {
                    due == null -> result += HomeTaskView(task = task, isOverdue = false, overdueDays = 0)
                    due < todayEpoch -> result += HomeTaskView(
                        task = task,
                        isOverdue = true,
                        overdueDays = (todayEpoch - due).toInt()
                    )
                    due == todayEpoch -> result += HomeTaskView(task = task, isOverdue = false, overdueDays = 0)
                    // due > todayEpoch -> STRICTLY HIDDEN from Home/Today
                }
            }
        }

        return result.sortedWith(
            compareByDescending<HomeTaskView> { it.isOverdue }
                .thenByDescending { it.overdueDays }
                .thenByDescending { it.task.priority.ordinal }
                .thenBy { it.task.effectiveReminderMs ?: Long.MAX_VALUE }
                .thenBy { it.task.sortOrder }
                .thenBy { it.task.createdAtMs }
        )
    }

    fun resolveUpcomingOneOffTasks(tasks: List<TaskItem>, today: LocalDate): Map<LocalDate, List<TaskItem>> {
        val todayEpoch = today.toEpochDay()
        return tasks
            .asSequence()
            .filter { !it.isRecurring && it.completedAtMs == null && it.dueDateEpochDay != null && it.dueDateEpochDay > todayEpoch }
            .sortedWith(compareBy<TaskItem>({ it.dueDateEpochDay }, { it.effectiveReminderMs ?: Long.MAX_VALUE }, { it.sortOrder }))
            .groupBy { LocalDate.ofEpochDay(it.dueDateEpochDay!!) }
    }

    fun resolveRecurringRules(tasks: List<TaskItem>, today: LocalDate): List<RecurringRuleView> {
        val todayEpoch = today.toEpochDay()
        return tasks
            .asSequence()
            .filter { it.isRecurring && it.completedAtMs == null }
            .map { task ->
                val isDueToday = isRecurringDueOn(task, today)
                val isDoneThisCycle = task.lastCompletedCycleDay == todayEpoch
                RecurringRuleView(
                    task = task,
                    isDueToday = isDueToday,
                    isDoneThisCycle = isDoneThisCycle,
                    nextDueDate = nextDueDate(task, today)
                )
            }
            .sortedWith(compareBy<RecurringRuleView>({ it.nextDueDate }, { it.task.title.lowercase() }))
            .toList()
    }

    fun resolveCompletedTasks(tasks: List<TaskItem>): List<TaskItem> =
        tasks
            .filter { it.completedAtMs != null }
            .sortedByDescending { it.completedAtMs }

    fun resolveTodayRoutines(routines: List<RoutineGroup>, today: LocalDate): List<TodayRoutineEntryView> {
        val dow = today.dayOfWeek.value
        val out = ArrayList<TodayRoutineEntryView>()
        for (routine in routines.sortedBy { it.sortOrder }) {
            routine.entries
                .filter { it.dayOfWeek == dow && it.contentText.isNotBlank() }
                .sortedBy { it.sortOrder }
                .forEach { entry ->
                    out += TodayRoutineEntryView(
                        routineId = routine.id,
                        routineName = routine.name,
                        categoryTag = routine.categoryTag,
                        dayOfWeek = dow,
                        slotLabel = entry.slotLabel,
                        contentText = entry.contentText,
                        routineSortOrder = routine.sortOrder,
                        entrySortOrder = entry.sortOrder
                    )
                }
        }
        return out
    }

    fun resolveSummary(
        tasks: List<TaskItem>,
        routines: List<RoutineGroup>,
        today: LocalDate,
        nowMs: Long
    ): TodoSummary {
        val home = resolveHomeTasks(tasks, today)
        val dow = today.dayOfWeek.value
        val routineCount = routines.count { r ->
            r.entries.any { it.dayOfWeek == dow && it.contentText.isNotBlank() }
        }
        val nextReminder = tasks
            .asSequence()
            .filter { it.completedAtMs == null }
            .mapNotNull { it.effectiveReminderMs }
            .filter { it > nowMs }
            .minOrNull()

        return TodoSummary(
            todayActiveCount = home.size,
            overdueCount = home.count { it.isOverdue },
            todayRoutineCount = routineCount,
            nextReminderAtMs = nextReminder
        )
    }

    fun formatOverdueLabel(overdueDays: Int): String = when {
        overdueDays <= 0 -> "Today"
        overdueDays == 1 -> "Yesterday"
        else -> "${overdueDays}d ago"
    }
}
