package com.obsidian.launcher.core.todo

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.database.ContentObserver
import android.database.Cursor
import android.net.Uri
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.util.Log
import androidx.compose.runtime.Immutable
import androidx.core.content.ContextCompat
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.json.JSONArray

@Immutable
data class TodoSubtaskItem(
    val id: String,
    val title: String,
    val isDone: Boolean
)

@Immutable
data class TodoHomeTask(
    val id: String,
    val title: String,
    val notes: String,
    val dueEpochDay: Long?,
    val isOverdue: Boolean,
    val overdueDays: Int,
    val isRecurring: Boolean,
    val reminderAtMs: Long?,
    val priority: String,
    val subtaskTotal: Int,
    val subtaskDone: Int,
    val subtasks: List<TodoSubtaskItem>,
    val sortOrder: Int
)

@Immutable
data class TodoRoutineSlot(
    val slotLabel: String?,
    val lines: List<String>
)

@Immutable
data class TodoRoutineGroup(
    val routineId: String,
    val routineName: String,
    val categoryTag: String?,
    val slots: List<TodoRoutineSlot>
)

@Immutable
data class TodoSummary(
    val todayActiveCount: Int = 0,
    val overdueCount: Int = 0,
    val todayRoutineCount: Int = 0,
    val nextReminderAtMs: Long? = null
)

@Immutable
data class ObsidianTodoUiState(
    val isInstalled: Boolean = false,
    val hasPermissionError: Boolean = false,
    val tasks: List<TodoHomeTask> = emptyList(),
    val routines: List<TodoRoutineGroup> = emptyList(),
    val routinesByDay: Map<Int, List<TodoRoutineGroup>> = emptyMap(),
    val summary: TodoSummary = TodoSummary()
)

internal fun parseTodoSubtasksJson(raw: String?): List<TodoSubtaskItem> {
    if (raw.isNullOrBlank()) return emptyList()
    return runCatching {
        val arr = JSONArray(raw)
        buildList(arr.length()) {
            for (i in 0 until arr.length()) {
                val obj = arr.optJSONObject(i) ?: continue
                val id = obj.optString("id").takeIf { it.isNotBlank() } ?: continue
                val title = obj.optString("title")
                val isDone = obj.optBoolean("is_done", false)
                add(TodoSubtaskItem(id = id, title = title, isDone = isDone))
            }
        }
    }.getOrDefault(emptyList())
}

/**
 * Reactive signature-protected IPC client for sibling companion app `com.obsidian.todo`.
 * Subscribes via [ContentObserver] + midnight/timezone rollover broadcasts only while active.
 */
class ObsidianTodoBridge(context: Context) {

    private val appContext = context.applicationContext
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    private val mainHandler = Handler(Looper.getMainLooper())

    private val _state = MutableStateFlow(ObsidianTodoUiState())
    val state: StateFlow<ObsidianTodoUiState> = _state.asStateFlow()

    @Volatile
    private var observing = false

    private val observer = object : ContentObserver(mainHandler) {
        override fun onChange(selfChange: Boolean) {
            refresh()
        }

        override fun onChange(selfChange: Boolean, uri: Uri?) {
            refresh()
        }
    }

    private val dateRolloverReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            when (intent?.action) {
                Intent.ACTION_DATE_CHANGED, Intent.ACTION_TIMEZONE_CHANGED -> refresh()
            }
        }
    }

    fun startObserving() {
        if (observing) return
        observing = true
        runCatching {
            appContext.contentResolver.registerContentObserver(BASE_URI, true, observer)
        }.onFailure { err ->
            Log.w(TAG, "Failed to register ContentObserver", err)
        }
        runCatching {
            val filter = IntentFilter().apply {
                addAction(Intent.ACTION_DATE_CHANGED)
                addAction(Intent.ACTION_TIMEZONE_CHANGED)
            }
            ContextCompat.registerReceiver(
                appContext,
                dateRolloverReceiver,
                filter,
                ContextCompat.RECEIVER_NOT_EXPORTED
            )
        }
        refresh()
    }

    fun stopObserving() {
        if (!observing) return
        observing = false
        runCatching { appContext.contentResolver.unregisterContentObserver(observer) }
        runCatching { appContext.unregisterReceiver(dateRolloverReceiver) }
    }

    fun refresh() {
        scope.launch {
            val next = loadSnapshot()
            _state.value = next
        }
    }

    fun toggleTask(taskId: String) {
        if (taskId.isBlank()) return
        scope.launch {
            val ok = runCatching {
                val extras = Bundle().apply { putString("task_id", taskId) }
                val res = appContext.contentResolver.call(BASE_URI, METHOD_TOGGLE_TASK, taskId, extras)
                res?.getBoolean("ok", false) == true
            }.onFailure { err ->
                Log.w(TAG, "toggle_task failed for $taskId", err)
                if (err is SecurityException) {
                    _state.value = _state.value.copy(hasPermissionError = true)
                }
            }.getOrDefault(false)
            if (ok) {
                _state.value = loadSnapshot()
            }
        }
    }

    fun toggleSubtask(subtaskId: String) {
        if (subtaskId.isBlank()) return
        scope.launch {
            val ok = runCatching {
                val extras = Bundle().apply { putString("subtask_id", subtaskId) }
                val res = appContext.contentResolver.call(BASE_URI, METHOD_TOGGLE_SUBTASK, subtaskId, extras)
                res?.getBoolean("ok", false) == true
            }.onFailure { err ->
                Log.w(TAG, "toggle_subtask failed for $subtaskId", err)
                if (err is SecurityException) {
                    _state.value = _state.value.copy(hasPermissionError = true)
                }
            }.getOrDefault(false)
            if (ok) {
                _state.value = loadSnapshot()
            }
        }
    }

    private suspend fun loadSnapshot(): ObsidianTodoUiState = withContext(Dispatchers.IO) {
        val installed = runCatching {
            appContext.packageManager.getPackageInfo(TODO_PACKAGE, 0)
            true
        }.getOrDefault(false)
        if (!installed) {
            return@withContext ObsidianTodoUiState(isInstalled = false)
        }

        try {
            val todayDow = java.time.LocalDate.now().dayOfWeek.value
            val tasks = queryTasks()
            val routinesByDay = queryWeekRoutines()
            val routines = routinesByDay[todayDow] ?: queryRoutines()
            val effectiveByDay = if (routinesByDay.isNotEmpty()) {
                routinesByDay
            } else if (routines.isNotEmpty()) {
                mapOf(todayDow to routines)
            } else {
                emptyMap()
            }
            val summary = querySummary(tasks, routines)
            ObsidianTodoUiState(
                isInstalled = true,
                hasPermissionError = false,
                tasks = tasks,
                routines = routines,
                routinesByDay = effectiveByDay,
                summary = summary
            )
        } catch (se: SecurityException) {
            Log.w(TAG, "Signature permission rejected by com.obsidian.todo", se)
            ObsidianTodoUiState(isInstalled = true, hasPermissionError = true)
        } catch (t: Throwable) {
            Log.w(TAG, "Failed querying com.obsidian.todo.provider", t)
            ObsidianTodoUiState(isInstalled = true, hasPermissionError = false)
        }
    }

    private fun queryTasks(): List<TodoHomeTask> {
        val cursor = appContext.contentResolver.query(TASKS_URI, null, null, null, null)
            ?: return emptyList()
        return cursor.use { c ->
            val out = mutableListOf<TodoHomeTask>()
            val idxId = c.getColumnIndex("id")
            val idxTitle = c.getColumnIndex("title")
            val idxNotes = c.getColumnIndex("notes")
            val idxDue = c.getColumnIndex("due_epoch_day")
            val idxOverdue = c.getColumnIndex("is_overdue")
            val idxOverdueDays = c.getColumnIndex("overdue_days")
            val idxRecurring = c.getColumnIndex("is_recurring")
            val idxReminder = c.getColumnIndex("reminder_at_ms")
            val idxPriority = c.getColumnIndex("priority")
            val idxSubTotal = c.getColumnIndex("subtask_total")
            val idxSubDone = c.getColumnIndex("subtask_done")
            val idxSubJson = c.getColumnIndex("subtasks_json")
            val idxSort = c.getColumnIndex("sort_order")

            while (c.moveToNext()) {
                val id = c.safeString(idxId) ?: continue
                out.add(
                    TodoHomeTask(
                        id = id,
                        title = c.safeString(idxTitle).orEmpty(),
                        notes = c.safeString(idxNotes).orEmpty(),
                        dueEpochDay = c.safeLongOrNull(idxDue),
                        isOverdue = c.safeInt(idxOverdue) == 1,
                        overdueDays = c.safeInt(idxOverdueDays),
                        isRecurring = c.safeInt(idxRecurring) == 1,
                        reminderAtMs = c.safeLongOrNull(idxReminder),
                        priority = c.safeString(idxPriority) ?: "NORMAL",
                        subtaskTotal = c.safeInt(idxSubTotal),
                        subtaskDone = c.safeInt(idxSubDone),
                        subtasks = parseTodoSubtasksJson(c.safeString(idxSubJson)),
                        sortOrder = c.safeInt(idxSort)
                    )
                )
            }
            out
        }
    }

    private fun queryRoutines(): List<TodoRoutineGroup> {
        val cursor = appContext.contentResolver.query(ROUTINES_URI, null, null, null, null)
            ?: return emptyList()
        return cursor.use { c ->
            data class MutableGroup(
                val id: String,
                val name: String,
                val categoryTag: String?,
                val slots: MutableList<TodoRoutineSlot>
            )
            val groups = LinkedHashMap<String, MutableGroup>()
            val idxId = c.getColumnIndex("routine_id")
            val idxName = c.getColumnIndex("routine_name")
            val idxTag = c.getColumnIndex("category_tag")
            val idxSlot = c.getColumnIndex("slot_label")
            val idxContent = c.getColumnIndex("content_text")

            while (c.moveToNext()) {
                val rid = c.safeString(idxId) ?: continue
                val rName = c.safeString(idxName).orEmpty()
                val tag = c.safeString(idxTag)?.takeIf { it.isNotBlank() }
                val slotLabel = c.safeString(idxSlot)?.takeIf { it.isNotBlank() }
                val lines = c.safeString(idxContent)
                    .orEmpty()
                    .lines()
                    .map { it.trim() }
                    .filter { it.isNotBlank() }
                if (lines.isEmpty()) continue
                val group = groups.getOrPut(rid) { MutableGroup(rid, rName, tag, mutableListOf()) }
                group.slots.add(TodoRoutineSlot(slotLabel = slotLabel, lines = lines))
            }
            groups.values.map { TodoRoutineGroup(it.id, it.name, it.categoryTag, it.slots) }
        }
    }

    private fun queryWeekRoutines(): Map<Int, List<TodoRoutineGroup>> {
        val cursor = runCatching {
            appContext.contentResolver.query(ROUTINES_WEEK_URI, null, null, null, null)
        }.getOrNull() ?: return emptyMap()
        return cursor.use { c ->
            data class MutableGroup(
                val id: String,
                val name: String,
                val categoryTag: String?,
                val slots: MutableList<TodoRoutineSlot>
            )
            val byDay = LinkedHashMap<Int, LinkedHashMap<String, MutableGroup>>()
            val idxId = c.getColumnIndex("routine_id")
            val idxName = c.getColumnIndex("routine_name")
            val idxTag = c.getColumnIndex("category_tag")
            val idxDow = c.getColumnIndex("day_of_week")
            val idxSlot = c.getColumnIndex("slot_label")
            val idxContent = c.getColumnIndex("content_text")

            while (c.moveToNext()) {
                val dow = c.safeInt(idxDow)
                if (dow !in 1..7) continue
                val rid = c.safeString(idxId) ?: continue
                val rName = c.safeString(idxName).orEmpty()
                val tag = c.safeString(idxTag)?.takeIf { it.isNotBlank() }
                val slotLabel = c.safeString(idxSlot)?.takeIf { it.isNotBlank() }
                val lines = c.safeString(idxContent)
                    .orEmpty()
                    .lines()
                    .map { it.trim() }
                    .filter { it.isNotBlank() }
                if (lines.isEmpty()) continue
                val dayMap = byDay.getOrPut(dow) { LinkedHashMap() }
                val group = dayMap.getOrPut(rid) { MutableGroup(rid, rName, tag, mutableListOf()) }
                group.slots.add(TodoRoutineSlot(slotLabel = slotLabel, lines = lines))
            }
            byDay.mapValues { (_, dayMap) ->
                dayMap.values.map { TodoRoutineGroup(it.id, it.name, it.categoryTag, it.slots) }
            }
        }
    }

    private fun querySummary(tasks: List<TodoHomeTask>, routines: List<TodoRoutineGroup>): TodoSummary {
        val cursor = appContext.contentResolver.query(SUMMARY_URI, null, null, null, null)
            ?: return TodoSummary(
                todayActiveCount = tasks.size,
                overdueCount = tasks.count { it.isOverdue },
                todayRoutineCount = routines.size
            )
        return cursor.use { c ->
            if (!c.moveToFirst()) {
                TodoSummary(
                    todayActiveCount = tasks.size,
                    overdueCount = tasks.count { it.isOverdue },
                    todayRoutineCount = routines.size
                )
            } else {
                TodoSummary(
                    todayActiveCount = c.safeInt(c.getColumnIndex("today_active_count")),
                    overdueCount = c.safeInt(c.getColumnIndex("overdue_count")),
                    todayRoutineCount = c.safeInt(c.getColumnIndex("today_routine_count")),
                    nextReminderAtMs = c.safeLongOrNull(c.getColumnIndex("next_reminder_at_ms"))
                )
            }
        }
    }

    private fun Cursor.safeString(idx: Int): String? =
        if (idx >= 0 && !isNull(idx)) getString(idx) else null

    private fun Cursor.safeInt(idx: Int): Int =
        if (idx >= 0 && !isNull(idx)) getInt(idx) else 0

    private fun Cursor.safeLongOrNull(idx: Int): Long? =
        if (idx >= 0 && !isNull(idx)) getLong(idx) else null

    companion object {
        private const val TAG = "ObsidianTodoBridge"
        const val TODO_PACKAGE = "com.obsidian.todo"
        val BASE_URI: Uri = Uri.parse("content://com.obsidian.todo.provider")
        val TASKS_URI: Uri = Uri.withAppendedPath(BASE_URI, "tasks/home")
        val ROUTINES_URI: Uri = Uri.withAppendedPath(BASE_URI, "routines/today")
        val ROUTINES_WEEK_URI: Uri = Uri.withAppendedPath(BASE_URI, "routines/week")
        val SUMMARY_URI: Uri = Uri.withAppendedPath(BASE_URI, "summary")

        private const val METHOD_TOGGLE_TASK = "toggle_task"
        private const val METHOD_TOGGLE_SUBTASK = "toggle_subtask"

        fun openQuickAdd(context: Context) {
            launchTodoAction(context, "com.obsidian.todo.action.QUICK_ADD")
        }

        fun openTaskDetail(context: Context, taskId: String) {
            launchTodoAction(context, "com.obsidian.todo.action.TASK_DETAIL") {
                putExtra("extra_task_id", taskId)
            }
        }

        fun openRoutineSchedule(context: Context, routineId: String? = null, dayOfWeek: Int? = null) {
            launchTodoAction(context, "com.obsidian.todo.action.ROUTINE_SCHEDULE") {
                if (!routineId.isNullOrBlank()) {
                    putExtra("extra_routine_id", routineId)
                }
                if (dayOfWeek != null && dayOfWeek in 1..7) {
                    putExtra("extra_day_of_week", dayOfWeek)
                }
            }
        }

        fun openMainTodo(context: Context, tab: String = "today") {
            launchTodoAction(context, "com.obsidian.todo.action.OPEN_MAIN") {
                putExtra("extra_initial_tab", tab)
            }
        }

        private fun launchTodoAction(
            context: Context,
            action: String,
            configure: Intent.() -> Unit = {}
        ) {
            val intent = Intent(action)
                .setPackage(TODO_PACKAGE)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                .apply(configure)
            runCatching {
                context.startActivity(intent)
            }.onFailure { err ->
                Log.w(TAG, "Failed launching $action", err)
            }
        }
    }
}
