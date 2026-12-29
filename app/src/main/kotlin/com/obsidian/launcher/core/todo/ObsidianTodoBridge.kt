package com.obsidian.launcher.core.todo

import android.app.Activity
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.util.Log
import androidx.compose.runtime.Immutable
import androidx.core.content.ContextCompat
import com.obsidian.launcher.core.todo.data.TodoRepository
import com.obsidian.launcher.core.todo.domain.TaskVisibilityEngine
import com.obsidian.launcher.core.todo.model.RoutineGroup
import com.obsidian.launcher.core.todo.model.TaskItem
import com.obsidian.launcher.feature.todo.MainTodoActivity
import com.obsidian.launcher.feature.todo.RoutineScheduleActivity
import com.obsidian.launcher.feature.todo.detail.TaskDetailActivity
import com.obsidian.launcher.feature.todo.quickadd.QuickAddTaskActivity
import java.time.LocalDate
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.flowOn
import kotlinx.coroutines.flow.launchIn
import kotlinx.coroutines.flow.onEach
import kotlinx.coroutines.launch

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
    val isOverdue: Boolean,
    val overdueDays: Int,
    val isRecurring: Boolean,
    val subtaskTotal: Int,
    val subtaskDone: Int,
    val subtasks: List<TodoSubtaskItem> = emptyList()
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
data class ObsidianTodoUiState(
    val tasks: List<TodoHomeTask> = emptyList(),
    val routines: List<TodoRoutineGroup> = emptyList(),
    val routinesByDay: Map<Int, List<TodoRoutineGroup>> = emptyMap()
)

/**
 * In-process 0 ms reactive facade over [TodoRepository] for all launcher Home & Hub surfaces.
 * Automatically recomputes on every task/routine mutation and on midnight/timezone rollover.
 */
class ObsidianTodoBridge(
    context: Context,
    private val repository: TodoRepository
) {
    private val appContext = context.applicationContext
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    private val dayTick = MutableStateFlow(System.currentTimeMillis())

    private val _state = MutableStateFlow(
        buildUiState(
            tasks = repository.tasks.value,
            routines = repository.routines.value,
            today = LocalDate.now()
        )
    )
    val state: StateFlow<ObsidianTodoUiState> = _state.asStateFlow()

    @Volatile
    private var observing = false

    private val dateRolloverReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            when (intent?.action) {
                Intent.ACTION_DATE_CHANGED, Intent.ACTION_TIMEZONE_CHANGED -> refresh()
            }
        }
    }

    init {
        combine(repository.tasks, repository.routines, dayTick) { tasks, routines, _ ->
            buildUiState(
                tasks = tasks,
                routines = routines,
                today = LocalDate.now()
            )
        }
            .flowOn(Dispatchers.Default)
            .onEach { next -> _state.value = next }
            .launchIn(scope)
    }

    fun startObserving() {
        if (observing) return
        observing = true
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
        runCatching { appContext.unregisterReceiver(dateRolloverReceiver) }
    }

    fun refresh() {
        dayTick.value = System.currentTimeMillis()
    }

    fun toggleTask(taskId: String) {
        if (taskId.isBlank()) return
        scope.launch {
            runCatching { repository.toggleTask(taskId, LocalDate.now()) }
                .onFailure { err -> Log.w(TAG, "toggleTask failed for $taskId", err) }
        }
    }

    fun toggleSubtask(subtaskId: String) {
        if (subtaskId.isBlank()) return
        scope.launch {
            runCatching { repository.toggleSubtask(subtaskId) }
                .onFailure { err -> Log.w(TAG, "toggleSubtask failed for $subtaskId", err) }
        }
    }

    private fun buildUiState(
        tasks: List<TaskItem>,
        routines: List<RoutineGroup>,
        today: LocalDate
    ): ObsidianTodoUiState {
        val homeViews = TaskVisibilityEngine.resolveHomeTasks(tasks, today)
        val mappedTasks = homeViews.map { view ->
            val t = view.task
            TodoHomeTask(
                id = t.id,
                title = t.title,
                isOverdue = view.isOverdue,
                overdueDays = view.overdueDays,
                isRecurring = t.isRecurring,
                subtaskTotal = t.subtaskTotal,
                subtaskDone = t.subtaskDone,
                subtasks = t.subtasks.map { s ->
                    TodoSubtaskItem(id = s.id, title = s.title, isDone = s.isDone)
                }
            )
        }

        val byDay = LinkedHashMap<Int, List<TodoRoutineGroup>>()
        val sortedRoutines = routines.sortedBy { it.sortOrder }
        for (dow in 1..7) {
            val dayGroups = ArrayList<TodoRoutineGroup>()
            for (routine in sortedRoutines) {
                val slots = routine.entries
                    .filter { it.dayOfWeek == dow && it.contentText.isNotBlank() }
                    .sortedBy { it.sortOrder }
                    .mapNotNull { entry ->
                        val lines = entry.contentText
                            .lines()
                            .map { it.trim() }
                            .filter { it.isNotBlank() }
                        if (lines.isEmpty()) null
                        else TodoRoutineSlot(
                            slotLabel = entry.slotLabel?.takeIf { it.isNotBlank() },
                            lines = lines
                        )
                    }
                if (slots.isNotEmpty()) {
                    dayGroups += TodoRoutineGroup(
                        routineId = routine.id,
                        routineName = routine.name,
                        categoryTag = routine.categoryTag?.takeIf { it.isNotBlank() },
                        slots = slots
                    )
                }
            }
            if (dayGroups.isNotEmpty()) {
                byDay[dow] = dayGroups
            }
        }

        val todayDow = today.dayOfWeek.value
        val todayGroups = byDay[todayDow].orEmpty()
        return ObsidianTodoUiState(
            tasks = mappedTasks,
            routines = todayGroups,
            routinesByDay = byDay
        )
    }

    companion object {
        private const val TAG = "ObsidianTodoBridge"

        const val EXTRA_TASK_ID = "extra_task_id"
        const val EXTRA_ROUTINE_ID = "extra_routine_id"
        const val EXTRA_DAY_OF_WEEK = "extra_day_of_week"
        const val EXTRA_INITIAL_TAB = "extra_initial_tab"

        fun openQuickAdd(context: Context) {
            launchActivity(context, QuickAddTaskActivity::class.java)
        }

        fun openTaskDetail(context: Context, taskId: String) {
            launchActivity(context, TaskDetailActivity::class.java) {
                putExtra(EXTRA_TASK_ID, taskId)
            }
        }

        fun openRoutineSchedule(context: Context, routineId: String? = null, dayOfWeek: Int? = null) {
            launchActivity(context, RoutineScheduleActivity::class.java) {
                if (!routineId.isNullOrBlank()) {
                    putExtra(EXTRA_ROUTINE_ID, routineId)
                }
                if (dayOfWeek != null && dayOfWeek in 1..7) {
                    putExtra(EXTRA_DAY_OF_WEEK, dayOfWeek)
                }
            }
        }

        fun openMainTodo(context: Context, tab: String = "today") {
            launchActivity(context, MainTodoActivity::class.java) {
                putExtra(EXTRA_INITIAL_TAB, tab)
            }
        }

        private fun launchActivity(
            context: Context,
            target: Class<*>,
            configure: Intent.() -> Unit = {}
        ) {
            val intent = Intent(context, target).apply {
                if (context !is Activity) {
                    addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                }
                configure()
            }
            runCatching {
                context.startActivity(intent)
            }.onFailure { err ->
                Log.w(TAG, "Failed launching ${target.simpleName}", err)
            }
        }
    }
}
