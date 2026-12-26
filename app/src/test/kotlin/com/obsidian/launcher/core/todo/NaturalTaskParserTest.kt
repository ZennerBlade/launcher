package com.obsidian.launcher.core.todo

import com.obsidian.launcher.core.todo.domain.NaturalTaskParser
import com.obsidian.launcher.core.todo.model.DayMasks
import com.obsidian.launcher.core.todo.model.RepeatType
import java.time.LocalDate
import org.junit.Assert.assertEquals
import org.junit.Test

class NaturalTaskParserTest {

    private val monday = LocalDate.of(2026, 12, 21)

    @Test
    fun parsesFutureWeekdayAndCustom12hTime() {
        val parsed = NaturalTaskParser.parse("Buy eye cream Wednesday 7:45 pm", monday)
        assertEquals("Buy eye cream", parsed.title)
        assertEquals(LocalDate.of(2026, 12, 23), parsed.dueDate)
        assertEquals(19, parsed.reminderHour)
        assertEquals(45, parsed.reminderMinute)
    }

    @Test
    fun parsesTomorrowAnd24hTime() {
        val parsed = NaturalTaskParser.parse("Pay broadband bill tomorrow at 18:30", monday)
        assertEquals("Pay broadband bill", parsed.title)
        assertEquals(LocalDate.of(2026, 12, 22), parsed.dueDate)
        assertEquals(18, parsed.reminderHour)
        assertEquals(30, parsed.reminderMinute)
    }

    @Test
    fun parsesTimerCombo() {
        val parsed = NaturalTaskParser.parse("Turn off oven in 1h 15m", monday)
        assertEquals("Turn off oven", parsed.title)
        assertEquals(75, parsed.timerMinutes)
    }

    @Test
    fun parsesWeeklyRecurrenceAndSubtasks() {
        val raw = """
            Weekly Vitamin D every Friday 9pm
            - Check bottle count
            - Take after dinner
        """.trimIndent()
        val parsed = NaturalTaskParser.parse(raw, monday)
        assertEquals("Weekly Vitamin D", parsed.title)
        assertEquals(RepeatType.WEEKLY, parsed.repeatType)
        assertEquals(DayMasks.FRI, parsed.repeatDaysMask)
        assertEquals(21, parsed.reminderHour)
        assertEquals(listOf("Check bottle count", "Take after dinner"), parsed.subtasks)
    }
}
