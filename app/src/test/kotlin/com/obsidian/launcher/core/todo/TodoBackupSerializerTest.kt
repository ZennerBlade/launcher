package com.obsidian.launcher.core.todo

import com.obsidian.launcher.core.todo.data.TodoBackupPayload
import com.obsidian.launcher.core.todo.data.TodoBackupSerializer
import com.obsidian.launcher.core.todo.model.AppThemeMode
import com.obsidian.launcher.core.todo.model.DayMasks
import com.obsidian.launcher.core.todo.model.RepeatType
import com.obsidian.launcher.core.todo.model.RoutineEntry
import com.obsidian.launcher.core.todo.model.RoutineGroup
import com.obsidian.launcher.core.todo.model.SubtaskItem
import com.obsidian.launcher.core.todo.model.TaskItem
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class TodoBackupSerializerTest {

    @Test
    fun jsonRoundTripPreservesTasksSubtasksRoutinesAndTheme() {
        val payload = TodoBackupPayload(
            version = 1,
            exportedAtMs = 1766640000000L,
            themeMode = AppThemeMode.LIGHT,
            tasks = listOf(
                TaskItem(
                    id = "t1",
                    title = "Take Vitamin D",
                    notes = "60k IU",
                    repeatType = RepeatType.WEEKLY,
                    repeatDaysMask = DayMasks.FRI,
                    subtasks = listOf(
                        SubtaskItem("s1", "t1", "Drink water", true, 0)
                    )
                )
            ),
            routines = listOf(
                RoutineGroup(
                    id = "r1",
                    name = "Skincare",
                    categoryTag = "Daily plan",
                    entries = listOf(
                        RoutineEntry("e1", "r1", 5, "Evening", "Cleanser\nBHA", 0)
                    )
                )
            )
        )

        val json = TodoBackupSerializer.serialize(payload)
        val restored = TodoBackupSerializer.deserialize(json)

        assertEquals(payload.version, restored.version)
        assertEquals(payload.themeMode, restored.themeMode)
        assertEquals(1, restored.tasks.size)
        assertEquals("Take Vitamin D", restored.tasks[0].title)
        assertEquals(RepeatType.WEEKLY, restored.tasks[0].repeatType)
        assertEquals(true, restored.tasks[0].subtasks[0].isDone)
        assertEquals(1, restored.routines.size)
        assertEquals("Cleanser\nBHA", restored.routines[0].entries[0].contentText)
    }

    @Test
    fun unifiedAndLegacyBackupEnvelopeCompatibility() {
        val payload = TodoBackupPayload(
            version = 1,
            exportedAtMs = 1766640000000L,
            themeMode = AppThemeMode.DARK,
            tasks = listOf(TaskItem(id = "t2", title = "Order filters")),
            routines = listOf(
                RoutineGroup(
                    id = "r2",
                    name = "Workout Split",
                    entries = listOf(RoutineEntry("e2", "r2", 1, "Session", "Upper Body", 0))
                )
            )
        )

        // Unified backup embedding "todo" inside launcher JSON
        val unified = JSONObject().apply {
            put("version", 1)
            put("pages", org.json.JSONArray().put(0))
            put("todo", TodoBackupSerializer.toJsonObject(payload))
        }
        val embedded = unified.optJSONObject("todo")
        assertTrue(embedded != null)
        val restored = TodoBackupSerializer.fromJsonObject(embedded!!)
        assertEquals("Order filters", restored.tasks.single().title)
        assertEquals("Upper Body", restored.routines.single().entries.single().contentText)

        // Legacy launcher backup without "todo"
        val legacy = JSONObject().apply {
            put("version", 1)
            put("pages", org.json.JSONArray().put(0))
        }
        assertNull(legacy.optJSONObject("todo"))

        // Standalone Obsidian ToDo backup JSON
        val standalone = JSONObject(TodoBackupSerializer.serialize(payload))
        assertTrue(!standalone.has("pages") && standalone.has("tasks") && standalone.has("routines"))
        assertEquals("Order filters", TodoBackupSerializer.fromJsonObject(standalone).tasks.single().title)
    }
}
