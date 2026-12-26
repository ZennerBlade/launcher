package com.obsidian.launcher.core.todo

import com.obsidian.launcher.core.todo.domain.TaskVisibilityEngine
import com.obsidian.launcher.core.todo.model.DayMasks
import com.obsidian.launcher.core.todo.model.RepeatType
import com.obsidian.launcher.core.todo.model.RoutineEntry
import com.obsidian.launcher.core.todo.model.RoutineGroup
import com.obsidian.launcher.core.todo.model.TaskItem
import java.time.LocalDate
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class TaskVisibilityEngineTest {

    private val monday = LocalDate.of(2026, 12, 21)
    private val tuesday = LocalDate.of(2026, 12, 22)
    private val wednesday = LocalDate.of(2026, 12, 23)
    private val friday = LocalDate.of(2026, 12, 25)

    @Test
    fun futureTaskHiddenUntilDueDay() {
        val wedTask = TaskItem(
            id = "w1",
            title = "Dentist follow-up",
            dueDateEpochDay = wednesday.toEpochDay()
        )
        assertTrue(TaskVisibilityEngine.resolveHomeTasks(listOf(wedTask), monday).isEmpty())
        assertTrue(TaskVisibilityEngine.resolveHomeTasks(listOf(wedTask), tuesday).isEmpty())
        val onWed = TaskVisibilityEngine.resolveHomeTasks(listOf(wedTask), wednesday)
        assertEquals(1, onWed.size)
        assertFalse(onWed.first().isOverdue)
        assertEquals(1, TaskVisibilityEngine.resolveUpcomingOneOffTasks(listOf(wedTask), monday).size)
    }

    @Test
    fun overdueOneOffCarriesOverUntilCompletedOrRescheduled() {
        val task = TaskItem(
            id = "o1",
            title = "Submit receipts",
            dueDateEpochDay = monday.toEpochDay()
        )
        val onWed = TaskVisibilityEngine.resolveHomeTasks(listOf(task), wednesday)
        assertEquals(1, onWed.size)
        assertTrue(onWed.first().isOverdue)
        assertEquals(2, onWed.first().overdueDays)
        assertEquals("2d ago", TaskVisibilityEngine.formatOverdueLabel(2))

        val rescheduled = task.copy(dueDateEpochDay = friday.toEpochDay())
        assertTrue(TaskVisibilityEngine.resolveHomeTasks(listOf(rescheduled), wednesday).isEmpty())
    }

    @Test
    fun weeklyVitaminDHidesAfterCompletionAndResetsCleanlyIfMissed() {
        val vitD = TaskItem(
            id = "vit",
            title = "Take Vitamin D",
            repeatType = RepeatType.WEEKLY,
            repeatDaysMask = DayMasks.FRI
        )
        // Hidden on Monday
        assertTrue(TaskVisibilityEngine.resolveHomeTasks(listOf(vitD), monday).isEmpty())
        // Visible on Friday
        assertEquals(1, TaskVisibilityEngine.resolveHomeTasks(listOf(vitD), friday).size)
        // Hidden immediately after completed on Friday
        val doneFri = vitD.copy(lastCompletedCycleDay = friday.toEpochDay())
        assertTrue(TaskVisibilityEngine.resolveHomeTasks(listOf(doneFri), friday).isEmpty())
        // Next Friday visible again
        val nextFri = friday.plusDays(7)
        assertEquals(1, TaskVisibilityEngine.resolveHomeTasks(listOf(doneFri), nextFri).size)
        // Missed Friday does NOT pile up as overdue on Saturday
        assertTrue(TaskVisibilityEngine.resolveHomeTasks(listOf(vitD), friday.plusDays(1)).isEmpty())
    }

    @Test
    fun dailyTaskHidesForTodayWhenCompletedAndReturnsTomorrow() {
        val daily = TaskItem(id = "d1", title = "Drink electrolytes", repeatType = RepeatType.DAILY)
        assertEquals(1, TaskVisibilityEngine.resolveHomeTasks(listOf(daily), monday).size)
        val doneMon = daily.copy(lastCompletedCycleDay = monday.toEpochDay())
        assertTrue(TaskVisibilityEngine.resolveHomeTasks(listOf(doneMon), monday).isEmpty())
        assertEquals(1, TaskVisibilityEngine.resolveHomeTasks(listOf(doneMon), tuesday).size)
    }

    @Test
    fun todayRoutinesOnlyExposeCurrentWeekday() {
        val skincare = RoutineGroup(
            id = "r1",
            name = "Skincare",
            entries = listOf(
                RoutineEntry("e1", "r1", 1, "Evening", "Mon BHA", 0),
                RoutineEntry("e2", "r1", 5, "Evening", "Fri Retinol", 0),
                RoutineEntry("e3", "r1", 5, "Night", "Barrier cream", 1)
            )
        )
        val friOut = TaskVisibilityEngine.resolveTodayRoutines(listOf(skincare), friday)
        assertEquals(2, friOut.size)
        assertEquals("Fri Retinol", friOut[0].contentText)
        assertEquals("Barrier cream", friOut[1].contentText)
    }
}
