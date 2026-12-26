package com.obsidian.launcher.core.todo.data

import android.content.ContentValues
import android.content.Context
import android.database.sqlite.SQLiteDatabase
import com.obsidian.launcher.core.todo.alarms.ReminderScheduler
import com.obsidian.launcher.core.todo.domain.TaskVisibilityEngine
import com.obsidian.launcher.core.todo.model.HomeTaskView
import com.obsidian.launcher.core.todo.model.RepeatType
import com.obsidian.launcher.core.todo.model.RoutineEntry
import com.obsidian.launcher.core.todo.model.RoutineGroup
import com.obsidian.launcher.core.todo.model.SubtaskItem
import com.obsidian.launcher.core.todo.model.TaskItem
import com.obsidian.launcher.core.todo.model.TaskPriority
import com.obsidian.launcher.core.todo.model.TodayRoutineEntryView
import com.obsidian.launcher.core.todo.model.TodoSummary
import java.time.LocalDate
import java.time.LocalTime
import java.time.ZoneId
import java.util.UUID
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

/**
 * Single source of truth for Obsidian ToDo. Every mutation commits transactionally to SQLite WAL,
 * refreshes in-memory StateFlows, syncs opt-in exact alarms, and notifies Obsidian Launcher
 * ContentObservers on /tasks/home, /routines/today, and /summary.
 */
class TodoRepository(
    context: Context,
    private val dbHelper: TodoDatabase,
    private val reminderScheduler: ReminderScheduler
) {
    private val appContext = context.applicationContext
    private val writeLock = Any()

    private val _tasks = MutableStateFlow<List<TaskItem>>(emptyList())
    val tasks: StateFlow<List<TaskItem>> = _tasks.asStateFlow()

    private val _routines = MutableStateFlow<List<RoutineGroup>>(emptyList())
    val routines: StateFlow<List<RoutineGroup>> = _routines.asStateFlow()

    init {
        reloadAll()
        ensurePersonalSkincareSeededOnce()
    }

    private fun ensurePersonalSkincareSeededOnce() {
        val prefs = appContext.getSharedPreferences(TodoSettingsRepository.PREFS_NAME, Context.MODE_PRIVATE)
        if (prefs.getBoolean(KEY_PERSONAL_SKINCARE_SEEDED_V1, false)) return
        val hasSkincare = synchronized(writeLock) {
            _routines.value.any { it.name.equals("Skincare", ignoreCase = true) }
        }
        if (!hasSkincare) {
            seedStarterSkincareTemplate()
        }
        prefs.edit().putBoolean(KEY_PERSONAL_SKINCARE_SEEDED_V1, true).apply()
    }

    fun reloadAll() {
        synchronized(writeLock) {
            val db = dbHelper.readableDatabase
            _tasks.value = loadAllTasksLocked(db)
            _routines.value = loadAllRoutinesLocked(db)
        }
    }

    fun getTaskByIdSync(taskId: String): TaskItem? = synchronized(writeLock) {
        _tasks.value.firstOrNull { it.id == taskId }
            ?: loadAllTasksLocked(dbHelper.readableDatabase).firstOrNull { it.id == taskId }
    }

    fun queryHomeTasksSync(today: LocalDate = LocalDate.now()): List<HomeTaskView> = synchronized(writeLock) {
        TaskVisibilityEngine.resolveHomeTasks(loadAllTasksLocked(dbHelper.readableDatabase), today)
    }

    fun queryTodayRoutinesSync(today: LocalDate = LocalDate.now()): List<TodayRoutineEntryView> = synchronized(writeLock) {
        TaskVisibilityEngine.resolveTodayRoutines(loadAllRoutinesLocked(dbHelper.readableDatabase), today)
    }

    fun queryWeekRoutinesSync(): List<TodayRoutineEntryView> = synchronized(writeLock) {
        val routines = loadAllRoutinesLocked(dbHelper.readableDatabase)
        val out = ArrayList<TodayRoutineEntryView>()
        for (routine in routines.sortedBy { it.sortOrder }) {
            routine.entries
                .filter { it.dayOfWeek in 1..7 && it.contentText.isNotBlank() }
                .sortedWith(compareBy({ it.dayOfWeek }, { it.sortOrder }))
                .forEach { entry ->
                    out += TodayRoutineEntryView(
                        routineId = routine.id,
                        routineName = routine.name,
                        categoryTag = routine.categoryTag,
                        dayOfWeek = entry.dayOfWeek,
                        slotLabel = entry.slotLabel,
                        contentText = entry.contentText,
                        routineSortOrder = routine.sortOrder,
                        entrySortOrder = entry.sortOrder
                    )
                }
        }
        out.sortedWith(compareBy({ it.dayOfWeek }, { it.routineSortOrder }, { it.entrySortOrder }))
    }

    fun querySummarySync(today: LocalDate = LocalDate.now(), nowMs: Long = System.currentTimeMillis()): TodoSummary =
        synchronized(writeLock) {
            val db = dbHelper.readableDatabase
            TaskVisibilityEngine.resolveSummary(
                tasks = loadAllTasksLocked(db),
                routines = loadAllRoutinesLocked(db),
                today = today,
                nowMs = nowMs
            )
        }

    fun createTask(
        title: String,
        notes: String = "",
        dueDateEpochDay: Long? = null,
        repeatType: RepeatType = RepeatType.NONE,
        repeatDaysMask: Int = 0,
        reminderAtMs: Long? = null,
        timerDurationMs: Long? = null,
        priority: TaskPriority = TaskPriority.NORMAL,
        subtasks: List<String> = emptyList()
    ): TaskItem {
        val cleanTitle = title.trim()
        require(cleanTitle.isNotEmpty()) { "Task title cannot be empty" }
        val now = System.currentTimeMillis()
        val id = UUID.randomUUID().toString()
        val effectiveDue = if (repeatType != RepeatType.NONE) null else dueDateEpochDay
        val anchor = if (repeatType != RepeatType.NONE) LocalDate.now().toEpochDay() else null
        val effectiveReminder = if (timerDurationMs != null && timerDurationMs > 0L) {
            now + timerDurationMs
        } else {
            reminderAtMs
        }

        val item = synchronized(writeLock) {
            val db = dbHelper.writableDatabase
            db.beginTransaction()
            try {
                val values = ContentValues().apply {
                    put("id", id)
                    put("title", cleanTitle)
                    put("notes", notes.trim())
                    if (effectiveDue != null) put("due_date_epoch_day", effectiveDue) else putNull("due_date_epoch_day")
                    put("repeat_type", repeatType.name)
                    put("repeat_days_mask", repeatDaysMask)
                    if (anchor != null) put("repeat_anchor_epoch_day", anchor) else putNull("repeat_anchor_epoch_day")
                    putNull("last_completed_cycle_day")
                    putNull("completed_at_ms")
                    if (effectiveReminder != null) put("reminder_at_ms", effectiveReminder) else putNull("reminder_at_ms")
                    putNull("snoozed_until_ms")
                    if (timerDurationMs != null && timerDurationMs > 0L) put("timer_duration_ms", timerDurationMs) else putNull("timer_duration_ms")
                    put("priority", priority.name)
                    put("sort_order", 0)
                    put("created_at_ms", now)
                    put("updated_at_ms", now)
                }
                db.insertOrThrow("tasks", null, values)

                subtasks.map { it.trim() }.filter { it.isNotEmpty() }.forEachIndexed { idx, subTitle ->
                    db.insertOrThrow("subtasks", null, ContentValues().apply {
                        put("id", UUID.randomUUID().toString())
                        put("task_id", id)
                        put("title", subTitle)
                        put("is_done", 0)
                        put("sort_order", idx)
                    })
                }
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            val loaded = loadAllTasksLocked(db)
            _tasks.value = loaded
            loaded.first { it.id == id }
        }
        reminderScheduler.scheduleForTask(item, now)
        notifyBridgeObservers(tasksChanged = true, routinesChanged = false)
        return item
    }

    fun updateTask(
        taskId: String,
        title: String,
        notes: String,
        dueDateEpochDay: Long?,
        repeatType: RepeatType,
        repeatDaysMask: Int,
        reminderAtMs: Long?,
        timerDurationMs: Long?,
        priority: TaskPriority
    ): TaskItem? {
        val cleanTitle = title.trim()
        if (cleanTitle.isEmpty()) return null
        val now = System.currentTimeMillis()
        val effectiveDue = if (repeatType != RepeatType.NONE) null else dueDateEpochDay
        val anchor = if (repeatType != RepeatType.NONE) LocalDate.now().toEpochDay() else null
        val effectiveReminder = if (timerDurationMs != null && timerDurationMs > 0L) {
            now + timerDurationMs
        } else {
            reminderAtMs
        }

        val updated = synchronized(writeLock) {
            val db = dbHelper.writableDatabase
            val values = ContentValues().apply {
                put("title", cleanTitle)
                put("notes", notes.trim())
                if (effectiveDue != null) put("due_date_epoch_day", effectiveDue) else putNull("due_date_epoch_day")
                put("repeat_type", repeatType.name)
                put("repeat_days_mask", repeatDaysMask)
                if (anchor != null) put("repeat_anchor_epoch_day", anchor) else putNull("repeat_anchor_epoch_day")
                if (effectiveReminder != null) put("reminder_at_ms", effectiveReminder) else putNull("reminder_at_ms")
                putNull("snoozed_until_ms")
                if (timerDurationMs != null && timerDurationMs > 0L) put("timer_duration_ms", timerDurationMs) else putNull("timer_duration_ms")
                put("priority", priority.name)
                put("updated_at_ms", now)
            }
            db.update("tasks", values, "id = ?", arrayOf(taskId))
            val loaded = loadAllTasksLocked(db)
            _tasks.value = loaded
            loaded.firstOrNull { it.id == taskId }
        }
        if (updated != null) {
            reminderScheduler.scheduleForTask(updated, now)
        }
        notifyBridgeObservers(tasksChanged = true, routinesChanged = false)
        return updated
    }

    /** Returns previous snapshot for Undo support. */
    fun toggleTask(taskId: String, today: LocalDate = LocalDate.now()): TaskItem? {
        val now = System.currentTimeMillis()
        val todayEpoch = today.toEpochDay()
        var previous: TaskItem? = null
        var after: TaskItem? = null

        synchronized(writeLock) {
            val db = dbHelper.writableDatabase
            val currentList = loadAllTasksLocked(db)
            val existing = currentList.firstOrNull { it.id == taskId } ?: return null
            previous = existing

            val values = ContentValues().apply {
                put("updated_at_ms", now)
                if (existing.isRecurring) {
                    val markDone = existing.lastCompletedCycleDay != todayEpoch
                    if (markDone) {
                        put("last_completed_cycle_day", todayEpoch)
                        putNull("snoozed_until_ms")
                    } else {
                        putNull("last_completed_cycle_day")
                    }
                } else {
                    val markDone = existing.completedAtMs == null
                    if (markDone) {
                        put("completed_at_ms", now)
                        putNull("snoozed_until_ms")
                    } else {
                        putNull("completed_at_ms")
                    }
                }
            }
            db.update("tasks", values, "id = ?", arrayOf(taskId))
            val reloaded = loadAllTasksLocked(db)
            _tasks.value = reloaded
            after = reloaded.firstOrNull { it.id == taskId }
        }

        val updated = after
        if (updated != null) {
            val isNowDone = if (updated.isRecurring) updated.lastCompletedCycleDay == todayEpoch else updated.completedAtMs != null
            if (isNowDone) {
                reminderScheduler.cancelForTask(taskId)
            } else {
                reminderScheduler.scheduleForTask(updated, now)
            }
        }
        notifyBridgeObservers(tasksChanged = true, routinesChanged = false)
        return previous
    }

    fun restoreTaskSnapshot(snapshot: TaskItem) {
        val now = System.currentTimeMillis()
        synchronized(writeLock) {
            val db = dbHelper.writableDatabase
            val values = ContentValues().apply {
                if (snapshot.completedAtMs != null) put("completed_at_ms", snapshot.completedAtMs) else putNull("completed_at_ms")
                if (snapshot.lastCompletedCycleDay != null) put("last_completed_cycle_day", snapshot.lastCompletedCycleDay) else putNull("last_completed_cycle_day")
                if (snapshot.snoozedUntilMs != null) put("snoozed_until_ms", snapshot.snoozedUntilMs) else putNull("snoozed_until_ms")
                put("updated_at_ms", now)
            }
            db.update("tasks", values, "id = ?", arrayOf(snapshot.id))
            _tasks.value = loadAllTasksLocked(db)
        }
        reminderScheduler.scheduleForTask(snapshot, now)
        notifyBridgeObservers(tasksChanged = true, routinesChanged = false)
    }

    fun completeTaskFromNotification(taskId: String) {
        val existing = getTaskByIdSync(taskId) ?: return
        val today = LocalDate.now()
        val alreadyDone = if (existing.isRecurring) existing.lastCompletedCycleDay == today.toEpochDay() else existing.completedAtMs != null
        if (!alreadyDone) toggleTask(taskId, today)
    }

    fun completeByTitleMatch(query: String): TaskItem? {
        val needle = query.trim().lowercase()
        if (needle.isEmpty()) return null
        val match = queryHomeTasksSync().firstOrNull {
            it.task.id == query || it.task.title.lowercase().contains(needle)
        }?.task ?: return null
        toggleTask(match.id)
        return match
    }

    fun restoreCompletedTask(taskId: String) {
        val now = System.currentTimeMillis()
        val updated = synchronized(writeLock) {
            val db = dbHelper.writableDatabase
            db.update(
                "tasks",
                ContentValues().apply {
                    putNull("completed_at_ms")
                    put("updated_at_ms", now)
                },
                "id = ?",
                arrayOf(taskId)
            )
            val list = loadAllTasksLocked(db)
            _tasks.value = list
            list.firstOrNull { it.id == taskId }
        }
        if (updated != null) reminderScheduler.scheduleForTask(updated, now)
        notifyBridgeObservers(tasksChanged = true, routinesChanged = false)
    }

    fun clearCompleted() {
        synchronized(writeLock) {
            val db = dbHelper.writableDatabase
            db.delete("tasks", "completed_at_ms IS NOT NULL", null)
            _tasks.value = loadAllTasksLocked(db)
        }
        notifyBridgeObservers(tasksChanged = true, routinesChanged = false)
    }

    fun deleteTask(taskId: String) {
        reminderScheduler.cancelForTask(taskId)
        synchronized(writeLock) {
            val db = dbHelper.writableDatabase
            db.delete("tasks", "id = ?", arrayOf(taskId))
            _tasks.value = loadAllTasksLocked(db)
        }
        notifyBridgeObservers(tasksChanged = true, routinesChanged = false)
    }

    fun snoozeTask(taskId: String, snoozeMinutes: Int) {
        val clamped = snoozeMinutes.coerceIn(1, 24 * 60)
        val now = System.currentTimeMillis()
        val targetMs = now + clamped * 60_000L
        val updated = synchronized(writeLock) {
            val db = dbHelper.writableDatabase
            db.update(
                "tasks",
                ContentValues().apply {
                    put("snoozed_until_ms", targetMs)
                    put("updated_at_ms", now)
                },
                "id = ?",
                arrayOf(taskId)
            )
            val list = loadAllTasksLocked(db)
            _tasks.value = list
            list.firstOrNull { it.id == taskId }
        }
        if (updated != null) reminderScheduler.scheduleForTask(updated, now)
        notifyBridgeObservers(tasksChanged = true, routinesChanged = false)
    }

    fun snoozeTaskToTomorrowMorning(taskId: String) {
        val tomorrow9 = LocalDate.now().plusDays(1)
            .atTime(LocalTime.of(9, 0))
            .atZone(ZoneId.systemDefault())
            .toInstant()
            .toEpochMilli()
        val now = System.currentTimeMillis()
        val updated = synchronized(writeLock) {
            val db = dbHelper.writableDatabase
            db.update(
                "tasks",
                ContentValues().apply {
                    put("snoozed_until_ms", tomorrow9)
                    put("updated_at_ms", now)
                },
                "id = ?",
                arrayOf(taskId)
            )
            val list = loadAllTasksLocked(db)
            _tasks.value = list
            list.firstOrNull { it.id == taskId }
        }
        if (updated != null) reminderScheduler.scheduleForTask(updated, now)
        notifyBridgeObservers(tasksChanged = true, routinesChanged = false)
    }

    fun addSubtask(taskId: String, title: String) {
        val clean = title.trim()
        if (clean.isEmpty()) return
        val now = System.currentTimeMillis()
        synchronized(writeLock) {
            val db = dbHelper.writableDatabase
            val nextOrder = db.rawQuery(
                "SELECT COALESCE(MAX(sort_order), -1) + 1 FROM subtasks WHERE task_id = ?",
                arrayOf(taskId)
            ).use { if (it.moveToFirst()) it.getInt(0) else 0 }

            db.insertOrThrow("subtasks", null, ContentValues().apply {
                put("id", UUID.randomUUID().toString())
                put("task_id", taskId)
                put("title", clean)
                put("is_done", 0)
                put("sort_order", nextOrder)
            })
            db.update("tasks", ContentValues().apply { put("updated_at_ms", now) }, "id = ?", arrayOf(taskId))
            _tasks.value = loadAllTasksLocked(db)
        }
        notifyBridgeObservers(tasksChanged = true, routinesChanged = false)
    }

    fun toggleSubtask(subtaskId: String): Boolean {
        val now = System.currentTimeMillis()
        val toggled = synchronized(writeLock) {
            val db = dbHelper.writableDatabase
            val row = db.rawQuery(
                "SELECT task_id, is_done FROM subtasks WHERE id = ?",
                arrayOf(subtaskId)
            ).use {
                if (it.moveToFirst()) it.getString(0) to (it.getInt(1) != 0) else null
            } ?: return false

            db.update(
                "subtasks",
                ContentValues().apply { put("is_done", if (row.second) 0 else 1) },
                "id = ?",
                arrayOf(subtaskId)
            )
            db.update("tasks", ContentValues().apply { put("updated_at_ms", now) }, "id = ?", arrayOf(row.first))
            _tasks.value = loadAllTasksLocked(db)
            true
        }
        if (toggled) notifyBridgeObservers(tasksChanged = true, routinesChanged = false)
        return toggled
    }

    fun deleteSubtask(subtaskId: String) {
        synchronized(writeLock) {
            val db = dbHelper.writableDatabase
            db.delete("subtasks", "id = ?", arrayOf(subtaskId))
            _tasks.value = loadAllTasksLocked(db)
        }
        notifyBridgeObservers(tasksChanged = true, routinesChanged = false)
    }

    // ── Read-Only Weekly Reference Routines (ZERO Checkboxes) ──

    fun createRoutine(name: String, categoryTag: String? = null, initialSlots: List<String> = listOf("Reference")): RoutineGroup {
        val cleanName = name.trim()
        require(cleanName.isNotEmpty())
        val now = System.currentTimeMillis()
        val routineId = UUID.randomUUID().toString()
        val group = synchronized(writeLock) {
            val db = dbHelper.writableDatabase
            db.beginTransaction()
            try {
                val nextOrder = db.rawQuery("SELECT COALESCE(MAX(sort_order), -1) + 1 FROM routines", null)
                    .use { if (it.moveToFirst()) it.getInt(0) else 0 }
                db.insertOrThrow("routines", null, ContentValues().apply {
                    put("id", routineId)
                    put("name", cleanName)
                    if (!categoryTag.isNullOrBlank()) put("category_tag", categoryTag.trim()) else putNull("category_tag")
                    put("sort_order", nextOrder)
                    put("created_at_ms", now)
                    put("updated_at_ms", now)
                })
                for (dow in 1..7) {
                    initialSlots.forEachIndexed { si, slot ->
                        db.insertOrThrow("routine_entries", null, ContentValues().apply {
                            put("id", UUID.randomUUID().toString())
                            put("routine_id", routineId)
                            put("day_of_week", dow)
                            put("slot_label", slot)
                            put("content_text", "")
                            put("sort_order", si)
                        })
                    }
                }
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            val all = loadAllRoutinesLocked(db)
            _routines.value = all
            all.first { it.id == routineId }
        }
        notifyBridgeObservers(tasksChanged = false, routinesChanged = true)
        return group
    }

    fun saveRoutineDayEntries(routineId: String, dayOfWeek: Int, slots: List<Pair<String, String>>) {
        val now = System.currentTimeMillis()
        synchronized(writeLock) {
            val db = dbHelper.writableDatabase
            db.beginTransaction()
            try {
                db.delete(
                    "routine_entries",
                    "routine_id = ? AND day_of_week = ?",
                    arrayOf(routineId, dayOfWeek.toString())
                )
                slots.forEachIndexed { idx, (slotLabel, content) ->
                    db.insertOrThrow("routine_entries", null, ContentValues().apply {
                        put("id", UUID.randomUUID().toString())
                        put("routine_id", routineId)
                        put("day_of_week", dayOfWeek)
                        put("slot_label", slotLabel.trim().ifEmpty { null })
                        put("content_text", content.trim())
                        put("sort_order", idx)
                    })
                }
                db.update("routines", ContentValues().apply { put("updated_at_ms", now) }, "id = ?", arrayOf(routineId))
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            _routines.value = loadAllRoutinesLocked(db)
        }
        notifyBridgeObservers(tasksChanged = false, routinesChanged = true)
    }

    fun deleteRoutine(routineId: String) {
        synchronized(writeLock) {
            val db = dbHelper.writableDatabase
            db.delete("routines", "id = ?", arrayOf(routineId))
            _routines.value = loadAllRoutinesLocked(db)
        }
        notifyBridgeObservers(tasksChanged = false, routinesChanged = true)
    }

    fun seedStarterSkincareTemplate() {
        val now = System.currentTimeMillis()
        val id = UUID.randomUUID().toString()
        val week = mapOf(
            1 to listOf(
                "Evening" to "Salicylic Acid",
                "Night" to "Niacinamide\nRetinol\nCeramide Moisturizer"
            ),
            2 to listOf(
                "Evening" to "Azelaic Acid",
                "Night" to "Peptides\nCeramide Moisturizer"
            ),
            3 to listOf(
                "Evening" to "Salicylic Acid",
                "Night" to "Niacinamide\nRetinol\nCeramide Moisturizer"
            ),
            4 to listOf(
                "Evening" to "Glycolic Acid",
                "Night" to "Ceramide Moisturizer"
            ),
            5 to listOf(
                "Evening" to "Azelaic Acid",
                "Night" to "Niacinamide\nRetinol\nCeramide Moisturizer"
            ),
            6 to listOf(
                "Evening" to "Azelaic Acid",
                "Night" to "Peptides\nCeramide Moisturizer"
            ),
            7 to listOf(
                "Evening" to "Recovery",
                "Night" to "Peptides\nCeramide Moisturizer"
            )
        )
        synchronized(writeLock) {
            val db = dbHelper.writableDatabase
            db.beginTransaction()
            try {
                val nextOrder = db.rawQuery("SELECT COALESCE(MAX(sort_order), -1) + 1 FROM routines", null)
                    .use { if (it.moveToFirst()) it.getInt(0) else 0 }
                db.insertOrThrow("routines", null, ContentValues().apply {
                    put("id", id)
                    put("name", "Skincare")
                    put("category_tag", "Daily plan")
                    put("sort_order", nextOrder)
                    put("created_at_ms", now)
                    put("updated_at_ms", now)
                })
                week.forEach { (dow, slots) ->
                    slots.forEachIndexed { idx, (label, text) ->
                        db.insertOrThrow("routine_entries", null, ContentValues().apply {
                            put("id", UUID.randomUUID().toString())
                            put("routine_id", id)
                            put("day_of_week", dow)
                            put("slot_label", label)
                            put("content_text", text)
                            put("sort_order", idx)
                        })
                    }
                }
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            _routines.value = loadAllRoutinesLocked(db)
        }
        notifyBridgeObservers(tasksChanged = false, routinesChanged = true)
    }

    fun replaceAllFromBackup(tasks: List<TaskItem>, routines: List<RoutineGroup>) {
        synchronized(writeLock) {
            val db = dbHelper.writableDatabase
            db.beginTransaction()
            try {
                db.delete("subtasks", null, null)
                db.delete("tasks", null, null)
                db.delete("routine_entries", null, null)
                db.delete("routines", null, null)

                for (t in tasks) {
                    db.insertOrThrow("tasks", null, ContentValues().apply {
                        put("id", t.id)
                        put("title", t.title)
                        put("notes", t.notes)
                        if (t.dueDateEpochDay != null) put("due_date_epoch_day", t.dueDateEpochDay) else putNull("due_date_epoch_day")
                        put("repeat_type", t.repeatType.name)
                        put("repeat_days_mask", t.repeatDaysMask)
                        if (t.repeatAnchorEpochDay != null) put("repeat_anchor_epoch_day", t.repeatAnchorEpochDay) else putNull("repeat_anchor_epoch_day")
                        if (t.lastCompletedCycleDay != null) put("last_completed_cycle_day", t.lastCompletedCycleDay) else putNull("last_completed_cycle_day")
                        if (t.completedAtMs != null) put("completed_at_ms", t.completedAtMs) else putNull("completed_at_ms")
                        if (t.reminderAtMs != null) put("reminder_at_ms", t.reminderAtMs) else putNull("reminder_at_ms")
                        if (t.snoozedUntilMs != null) put("snoozed_until_ms", t.snoozedUntilMs) else putNull("snoozed_until_ms")
                        if (t.timerDurationMs != null) put("timer_duration_ms", t.timerDurationMs) else putNull("timer_duration_ms")
                        put("priority", t.priority.name)
                        put("sort_order", t.sortOrder)
                        put("created_at_ms", t.createdAtMs)
                        put("updated_at_ms", t.updatedAtMs)
                    })
                    for (s in t.subtasks) {
                        db.insertOrThrow("subtasks", null, ContentValues().apply {
                            put("id", s.id)
                            put("task_id", t.id)
                            put("title", s.title)
                            put("is_done", if (s.isDone) 1 else 0)
                            put("sort_order", s.sortOrder)
                        })
                    }
                }

                for (r in routines) {
                    db.insertOrThrow("routines", null, ContentValues().apply {
                        put("id", r.id)
                        put("name", r.name)
                        if (r.categoryTag != null) put("category_tag", r.categoryTag) else putNull("category_tag")
                        put("sort_order", r.sortOrder)
                        put("created_at_ms", r.createdAtMs)
                        put("updated_at_ms", r.updatedAtMs)
                    })
                    for (e in r.entries) {
                        db.insertOrThrow("routine_entries", null, ContentValues().apply {
                            put("id", e.id)
                            put("routine_id", r.id)
                            put("day_of_week", e.dayOfWeek)
                            if (e.slotLabel != null) put("slot_label", e.slotLabel) else putNull("slot_label")
                            put("content_text", e.contentText)
                            put("sort_order", e.sortOrder)
                        })
                    }
                }
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            _tasks.value = loadAllTasksLocked(db)
            _routines.value = loadAllRoutinesLocked(db)
        }
        rescheduleAllPendingReminders()
        notifyBridgeObservers(tasksChanged = true, routinesChanged = true)
    }

    fun rescheduleAllPendingReminders() {
        val now = System.currentTimeMillis()
        val snapshot = synchronized(writeLock) {
            loadAllTasksLocked(dbHelper.readableDatabase)
        }
        for (t in snapshot) {
            if (t.completedAtMs == null && (t.effectiveReminderMs ?: 0L) > now) {
                reminderScheduler.scheduleForTask(t, now)
            }
        }
    }

    @Suppress("UNUSED_PARAMETER")
    private fun notifyBridgeObservers(tasksChanged: Boolean, routinesChanged: Boolean) {
        // In-process StateFlow updates propagate directly to Obsidian Launcher UI in 0 ms.
    }

    private fun loadAllTasksLocked(db: SQLiteDatabase): List<TaskItem> {
        val subtasksByTask = HashMap<String, MutableList<SubtaskItem>>()
        db.rawQuery(
            "SELECT id, task_id, title, is_done, sort_order FROM subtasks ORDER BY sort_order ASC",
            null
        ).use { c ->
            while (c.moveToNext()) {
                val tid = c.getString(1)
                subtasksByTask.getOrPut(tid) { ArrayList() }.add(
                    SubtaskItem(
                        id = c.getString(0),
                        taskId = tid,
                        title = c.getString(2),
                        isDone = c.getInt(3) != 0,
                        sortOrder = c.getInt(4)
                    )
                )
            }
        }

        val out = ArrayList<TaskItem>()
        db.rawQuery(
            """
            SELECT id, title, notes, due_date_epoch_day, repeat_type, repeat_days_mask,
                   repeat_anchor_epoch_day, last_completed_cycle_day, completed_at_ms,
                   reminder_at_ms, snoozed_until_ms, timer_duration_ms, priority,
                   sort_order, created_at_ms, updated_at_ms
            FROM tasks
            ORDER BY sort_order ASC, created_at_ms DESC
            """.trimIndent(),
            null
        ).use { c ->
            while (c.moveToNext()) {
                val id = c.getString(0)
                out += TaskItem(
                    id = id,
                    title = c.getString(1),
                    notes = c.getString(2) ?: "",
                    dueDateEpochDay = if (c.isNull(3)) null else c.getLong(3),
                    repeatType = RepeatType.fromDb(c.getString(4)),
                    repeatDaysMask = c.getInt(5),
                    repeatAnchorEpochDay = if (c.isNull(6)) null else c.getLong(6),
                    lastCompletedCycleDay = if (c.isNull(7)) null else c.getLong(7),
                    completedAtMs = if (c.isNull(8)) null else c.getLong(8),
                    reminderAtMs = if (c.isNull(9)) null else c.getLong(9),
                    snoozedUntilMs = if (c.isNull(10)) null else c.getLong(10),
                    timerDurationMs = if (c.isNull(11)) null else c.getLong(11),
                    priority = TaskPriority.fromDb(c.getString(12)),
                    sortOrder = c.getInt(13),
                    createdAtMs = c.getLong(14),
                    updatedAtMs = c.getLong(15),
                    subtasks = subtasksByTask[id] ?: emptyList()
                )
            }
        }
        return out
    }

    private fun loadAllRoutinesLocked(db: SQLiteDatabase): List<RoutineGroup> {
        val entriesByRoutine = HashMap<String, MutableList<RoutineEntry>>()
        db.rawQuery(
            "SELECT id, routine_id, day_of_week, slot_label, content_text, sort_order FROM routine_entries ORDER BY day_of_week ASC, sort_order ASC",
            null
        ).use { c ->
            while (c.moveToNext()) {
                val rid = c.getString(1)
                entriesByRoutine.getOrPut(rid) { ArrayList() }.add(
                    RoutineEntry(
                        id = c.getString(0),
                        routineId = rid,
                        dayOfWeek = c.getInt(2),
                        slotLabel = if (c.isNull(3)) null else c.getString(3),
                        contentText = c.getString(4) ?: "",
                        sortOrder = c.getInt(5)
                    )
                )
            }
        }

        val out = ArrayList<RoutineGroup>()
        db.rawQuery(
            "SELECT id, name, category_tag, sort_order, created_at_ms, updated_at_ms FROM routines ORDER BY sort_order ASC, created_at_ms ASC",
            null
        ).use { c ->
            while (c.moveToNext()) {
                val id = c.getString(0)
                out += RoutineGroup(
                    id = id,
                    name = c.getString(1),
                    categoryTag = if (c.isNull(2)) null else c.getString(2),
                    sortOrder = c.getInt(3),
                    createdAtMs = c.getLong(4),
                    updatedAtMs = c.getLong(5),
                    entries = entriesByRoutine[id] ?: emptyList()
                )
            }
        }
        return out
    }

    private companion object {
        const val KEY_PERSONAL_SKINCARE_SEEDED_V1 = "personal_skincare_seeded_v1"
    }
}
