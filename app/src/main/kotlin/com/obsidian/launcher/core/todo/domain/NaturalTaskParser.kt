package com.obsidian.launcher.core.todo.domain

import com.obsidian.launcher.core.todo.model.DayMasks
import com.obsidian.launcher.core.todo.model.ParsedQuickTask
import com.obsidian.launcher.core.todo.model.RepeatType
import java.time.DayOfWeek
import java.time.LocalDate
import java.time.Month

/**
 * Deterministic zero-cost offline NLP parser powering Quick Add, Share Sheet (`ACTION_SEND`),
 * and highlighted-text capture (`ACTION_PROCESS_TEXT`).
 */
object NaturalTaskParser {

    private val WEEKDAY_MAP = mapOf(
        "monday" to DayOfWeek.MONDAY, "mon" to DayOfWeek.MONDAY,
        "tuesday" to DayOfWeek.TUESDAY, "tue" to DayOfWeek.TUESDAY, "tues" to DayOfWeek.TUESDAY,
        "wednesday" to DayOfWeek.WEDNESDAY, "wed" to DayOfWeek.WEDNESDAY,
        "thursday" to DayOfWeek.THURSDAY, "thu" to DayOfWeek.THURSDAY, "thur" to DayOfWeek.THURSDAY, "thurs" to DayOfWeek.THURSDAY,
        "friday" to DayOfWeek.FRIDAY, "fri" to DayOfWeek.FRIDAY,
        "saturday" to DayOfWeek.SATURDAY, "sat" to DayOfWeek.SATURDAY,
        "sunday" to DayOfWeek.SUNDAY, "sun" to DayOfWeek.SUNDAY
    )

    private val MONTH_MAP = mapOf(
        "jan" to Month.JANUARY, "january" to Month.JANUARY,
        "feb" to Month.FEBRUARY, "february" to Month.FEBRUARY,
        "mar" to Month.MARCH, "march" to Month.MARCH,
        "apr" to Month.APRIL, "april" to Month.APRIL,
        "may" to Month.MAY,
        "jun" to Month.JUNE, "june" to Month.JUNE,
        "jul" to Month.JULY, "july" to Month.JULY,
        "aug" to Month.AUGUST, "august" to Month.AUGUST,
        "sep" to Month.SEPTEMBER, "sept" to Month.SEPTEMBER, "september" to Month.SEPTEMBER,
        "oct" to Month.OCTOBER, "october" to Month.OCTOBER,
        "nov" to Month.NOVEMBER, "november" to Month.NOVEMBER,
        "dec" to Month.DECEMBER, "december" to Month.DECEMBER
    )

    private val BULLET_REGEX = Regex("""^\s*(?:[-*•]|\d+[.)]|\[[ xX]?])\s+(.+)$""")
    private val EVERY_DAY_REGEX = Regex("""\b(?:every\s+day|daily)\b""", RegexOption.IGNORE_CASE)
    private val EVERY_WEEKDAYS_REGEX = Regex("""\b(?:every\s+weekday|weekdays)\b""", RegexOption.IGNORE_CASE)
    private val EVERY_WEEKDAY_NAME_REGEX = Regex(
        """\bevery\s+(monday|mon|tuesday|tues|tue|wednesday|wed|thursday|thurs|thur|thu|friday|fri|saturday|sat|sunday|sun)\b""",
        RegexOption.IGNORE_CASE
    )
    private val WEEKLY_REGEX = Regex("""\bweekly\b""", RegexOption.IGNORE_CASE)
    private val TODAY_REGEX = Regex("""\btoday\b""", RegexOption.IGNORE_CASE)
    private val TOMORROW_REGEX = Regex("""\btomorrow\b""", RegexOption.IGNORE_CASE)
    private val WEEKDAY_REGEX = Regex(
        """\b(?:on\s+)?(monday|mon|tuesday|tues|tue|wednesday|wed|thursday|thurs|thur|thu|friday|fri|saturday|sat|sunday|sun)\b""",
        RegexOption.IGNORE_CASE
    )
    private val MONTH_DAY_REGEX = Regex(
        """\b(?:on\s+)?(january|jan|february|feb|march|mar|april|apr|may|june|jun|july|jul|august|aug|september|sept|sep|october|oct|november|nov|december|dec)\s+(\d{1,2})\b""",
        RegexOption.IGNORE_CASE
    )
    private val TIME_12H_REGEX = Regex("""\b(?:at\s+)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b""", RegexOption.IGNORE_CASE)
    private val TIME_24H_REGEX = Regex("""\b(?:at\s+)?([01]?\d|2[0-3]):([0-5]\d)\b""", RegexOption.IGNORE_CASE)
    private val TIMER_COMBO_REGEX = Regex(
        """\bin\s+(?:(\d+)\s*(?:h|hr|hrs|hour|hours)\s*)?(?:(\d+)\s*(?:m|min|mins|minute|minutes))?\b""",
        RegexOption.IGNORE_CASE
    )

    fun parse(rawInput: String, today: LocalDate): ParsedQuickTask {
        val trimmed = rawInput.trim()
        if (trimmed.isEmpty()) return ParsedQuickTask(rawText = rawInput, title = "")

        val lines = trimmed.lines().map { it.trim() }.filter { it.isNotEmpty() }
        val mainLine = lines.first()
        val subtasks = if (lines.size > 1) {
            lines.drop(1).mapNotNull { line ->
                val bullet = BULLET_REGEX.matchEntire(line)
                (bullet?.groupValues?.get(1) ?: line).trim().takeIf { it.isNotEmpty() }
            }
        } else {
            emptyList()
        }

        var working = mainLine
        var repeatType = RepeatType.NONE
        var repeatDaysMask = 0
        var dueDate: LocalDate? = null
        var reminderHour: Int? = null
        var reminderMinute: Int? = null
        var timerMinutes: Int? = null

        // 1. Recurrence rules
        val everyWdMatches = EVERY_WEEKDAY_NAME_REGEX.findAll(working).toList()
        if (everyWdMatches.isNotEmpty()) {
            repeatType = RepeatType.WEEKLY
            everyWdMatches.forEach { m ->
                WEEKDAY_MAP[m.groupValues[1].lowercase()]?.let { dow ->
                    repeatDaysMask = repeatDaysMask or DayMasks.bitForIsoDay(dow.value)
                }
            }
            working = EVERY_WEEKDAY_NAME_REGEX.replace(working, " ")
        } else if (EVERY_WEEKDAYS_REGEX.containsMatchIn(working)) {
            repeatType = RepeatType.WEEKDAYS
            repeatDaysMask = DayMasks.WEEKDAYS
            working = EVERY_WEEKDAYS_REGEX.replace(working, " ")
        } else if (EVERY_DAY_REGEX.containsMatchIn(working)) {
            repeatType = RepeatType.DAILY
            repeatDaysMask = DayMasks.ALL_DAYS
            working = EVERY_DAY_REGEX.replace(working, " ")
        } else if (WEEKLY_REGEX.containsMatchIn(working)) {
            repeatType = RepeatType.WEEKLY
            repeatDaysMask = DayMasks.bitForIsoDay(today.dayOfWeek.value)
            working = WEEKLY_REGEX.replace(working, " ")
        }

        // 2. Relative/calendar dates (when not already overridden by multi-day repeat)
        if (repeatType == RepeatType.NONE) {
            val mdMatch = MONTH_DAY_REGEX.find(working)
            when {
                TOMORROW_REGEX.containsMatchIn(working) -> {
                    dueDate = today.plusDays(1)
                    working = TOMORROW_REGEX.replace(working, " ")
                }
                TODAY_REGEX.containsMatchIn(working) -> {
                    dueDate = today
                    working = TODAY_REGEX.replace(working, " ")
                }
                mdMatch != null -> {
                    val month = MONTH_MAP[mdMatch.groupValues[1].lowercase()]
                    val day = mdMatch.groupValues[2].toIntOrNull()
                    if (month != null && day != null && day in 1..31) {
                        var candidate = runCatching { LocalDate.of(today.year, month, day) }.getOrNull()
                        if (candidate != null && candidate.isBefore(today)) {
                            candidate = runCatching { LocalDate.of(today.year + 1, month, day) }.getOrNull()
                        }
                        if (candidate != null) {
                            dueDate = candidate
                            working = working.removeRange(mdMatch.range)
                        }
                    }
                }
                else -> {
                    val wdMatch = WEEKDAY_REGEX.find(working)
                    if (wdMatch != null) {
                        val target = WEEKDAY_MAP[wdMatch.groupValues[1].lowercase()]
                        if (target != null) {
                            val delta = (target.value - today.dayOfWeek.value + 7) % 7
                            dueDate = today.plusDays(delta.toLong())
                            working = working.removeRange(wdMatch.range)
                        }
                    }
                }
            }
        }

        // 3. Countdown timer ("in 30m", "in 1h 15m", "in 2h")
        val timerMatch = TIMER_COMBO_REGEX.find(working)
        if (timerMatch != null) {
            val hrs = timerMatch.groupValues[1].toIntOrNull() ?: 0
            val mins = timerMatch.groupValues[2].toIntOrNull() ?: 0
            val total = hrs * 60 + mins
            if (total > 0) {
                timerMinutes = total.coerceAtMost(24 * 60)
                working = working.removeRange(timerMatch.range)
            }
        }

        // 4. Clock reminder time ("7pm", "7:45 pm", "19:30")
        val t12 = TIME_12H_REGEX.find(working)
        if (t12 != null) {
            val rawHour = t12.groupValues[1].toIntOrNull()
            val rawMin = t12.groupValues[2].toIntOrNull() ?: 0
            val ampm = t12.groupValues[3].lowercase()
            if (rawHour != null && rawHour in 1..12 && rawMin in 0..59) {
                reminderHour = when {
                    ampm == "am" && rawHour == 12 -> 0
                    ampm == "pm" && rawHour != 12 -> rawHour + 12
                    else -> rawHour
                }
                reminderMinute = rawMin
                working = working.removeRange(t12.range)
            }
        } else {
            val t24 = TIME_24H_REGEX.find(working)
            if (t24 != null) {
                val h = t24.groupValues[1].toIntOrNull()
                val m = t24.groupValues[2].toIntOrNull()
                if (h != null && m != null && h in 0..23 && m in 0..59) {
                    reminderHour = h
                    reminderMinute = m
                    working = working.removeRange(t24.range)
                }
            }
        }

        val cleanTitle = working
            .replace(Regex("""\s{2,}"""), " ")
            .trim()
            .trim(',', '-', '·')
            .trim()
            .ifEmpty { mainLine }

        return ParsedQuickTask(
            rawText = rawInput,
            title = cleanTitle,
            dueDate = dueDate,
            repeatType = repeatType,
            repeatDaysMask = repeatDaysMask,
            reminderHour = reminderHour,
            reminderMinute = reminderMinute,
            timerMinutes = timerMinutes,
            subtasks = subtasks
        )
    }
}
