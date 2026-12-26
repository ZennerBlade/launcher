package com.obsidian.launcher.core.todo.data

import android.content.Context
import android.net.Uri
import com.obsidian.launcher.core.todo.model.AppThemeMode
import com.obsidian.launcher.core.todo.model.RepeatType
import com.obsidian.launcher.core.todo.model.RoutineEntry
import com.obsidian.launcher.core.todo.model.RoutineGroup
import com.obsidian.launcher.core.todo.model.SubtaskItem
import com.obsidian.launcher.core.todo.model.TaskItem
import com.obsidian.launcher.core.todo.model.TaskPriority
import org.json.JSONArray
import org.json.JSONObject

data class TodoBackupPayload(
    val version: Int,
    val exportedAtMs: Long,
    val themeMode: AppThemeMode,
    val tasks: List<TaskItem>,
    val routines: List<RoutineGroup>
)

object TodoBackupSerializer {
    const val BACKUP_VERSION = 1

    fun serialize(payload: TodoBackupPayload): String = toJsonObject(payload).toString(2)

    fun toJsonObject(payload: TodoBackupPayload): JSONObject = JSONObject().apply {
        put("version", BACKUP_VERSION)
        put("exportedAtMs", payload.exportedAtMs)
        put("themeMode", payload.themeMode.name)

        val tasksArr = JSONArray()
        for (t in payload.tasks) {
            tasksArr.put(JSONObject().apply {
                put("id", t.id)
                put("title", t.title)
                put("notes", t.notes)
                if (t.dueDateEpochDay != null) put("dueDateEpochDay", t.dueDateEpochDay)
                put("repeatType", t.repeatType.name)
                put("repeatDaysMask", t.repeatDaysMask)
                if (t.repeatAnchorEpochDay != null) put("repeatAnchorEpochDay", t.repeatAnchorEpochDay)
                if (t.lastCompletedCycleDay != null) put("lastCompletedCycleDay", t.lastCompletedCycleDay)
                if (t.completedAtMs != null) put("completedAtMs", t.completedAtMs)
                if (t.reminderAtMs != null) put("reminderAtMs", t.reminderAtMs)
                if (t.snoozedUntilMs != null) put("snoozedUntilMs", t.snoozedUntilMs)
                if (t.timerDurationMs != null) put("timerDurationMs", t.timerDurationMs)
                put("priority", t.priority.name)
                put("sortOrder", t.sortOrder)
                put("createdAtMs", t.createdAtMs)
                put("updatedAtMs", t.updatedAtMs)
                val subArr = JSONArray()
                for (s in t.subtasks) {
                    subArr.put(JSONObject().apply {
                        put("id", s.id)
                        put("title", s.title)
                        put("isDone", s.isDone)
                        put("sortOrder", s.sortOrder)
                    })
                }
                put("subtasks", subArr)
            })
        }
        put("tasks", tasksArr)

        val routinesArr = JSONArray()
        for (r in payload.routines) {
            routinesArr.put(JSONObject().apply {
                put("id", r.id)
                put("name", r.name)
                if (r.categoryTag != null) put("categoryTag", r.categoryTag)
                put("sortOrder", r.sortOrder)
                put("createdAtMs", r.createdAtMs)
                put("updatedAtMs", r.updatedAtMs)
                val entArr = JSONArray()
                for (e in r.entries) {
                    entArr.put(JSONObject().apply {
                        put("id", e.id)
                        put("dayOfWeek", e.dayOfWeek)
                        if (e.slotLabel != null) put("slotLabel", e.slotLabel)
                        put("contentText", e.contentText)
                        put("sortOrder", e.sortOrder)
                    })
                }
                put("entries", entArr)
            })
        }
        put("routines", routinesArr)
    }

    fun deserialize(rawJson: String): TodoBackupPayload = fromJsonObject(JSONObject(rawJson))

    fun fromJsonObject(root: JSONObject): TodoBackupPayload {
        val version = root.optInt("version", 1)
        val exportedAtMs = root.optLong("exportedAtMs", 0L)
        val themeMode = AppThemeMode.fromPref(root.optString("themeMode", AppThemeMode.DARK.name))

        val tasks = ArrayList<TaskItem>()
        val tasksArr = root.optJSONArray("tasks") ?: JSONArray()
        for (i in 0 until tasksArr.length()) {
            val obj = tasksArr.getJSONObject(i)
            val id = obj.getString("id")
            val subtasks = ArrayList<SubtaskItem>()
            val subArr = obj.optJSONArray("subtasks") ?: JSONArray()
            for (j in 0 until subArr.length()) {
                val s = subArr.getJSONObject(j)
                subtasks += SubtaskItem(
                    id = s.getString("id"),
                    taskId = id,
                    title = s.getString("title"),
                    isDone = s.optBoolean("isDone", false),
                    sortOrder = s.optInt("sortOrder", j)
                )
            }
            tasks += TaskItem(
                id = id,
                title = obj.getString("title"),
                notes = obj.optString("notes", ""),
                dueDateEpochDay = if (obj.has("dueDateEpochDay")) obj.getLong("dueDateEpochDay") else null,
                repeatType = RepeatType.fromDb(obj.optString("repeatType", RepeatType.NONE.name)),
                repeatDaysMask = obj.optInt("repeatDaysMask", 0),
                repeatAnchorEpochDay = if (obj.has("repeatAnchorEpochDay")) obj.getLong("repeatAnchorEpochDay") else null,
                lastCompletedCycleDay = if (obj.has("lastCompletedCycleDay")) obj.getLong("lastCompletedCycleDay") else null,
                completedAtMs = if (obj.has("completedAtMs")) obj.getLong("completedAtMs") else null,
                reminderAtMs = if (obj.has("reminderAtMs")) obj.getLong("reminderAtMs") else null,
                snoozedUntilMs = if (obj.has("snoozedUntilMs")) obj.getLong("snoozedUntilMs") else null,
                timerDurationMs = if (obj.has("timerDurationMs")) obj.getLong("timerDurationMs") else null,
                priority = TaskPriority.fromDb(obj.optString("priority", TaskPriority.NORMAL.name)),
                sortOrder = obj.optInt("sortOrder", 0),
                createdAtMs = obj.optLong("createdAtMs", 0L),
                updatedAtMs = obj.optLong("updatedAtMs", 0L),
                subtasks = subtasks
            )
        }

        val routines = ArrayList<RoutineGroup>()
        val routinesArr = root.optJSONArray("routines") ?: JSONArray()
        for (i in 0 until routinesArr.length()) {
            val obj = routinesArr.getJSONObject(i)
            val id = obj.getString("id")
            val entries = ArrayList<RoutineEntry>()
            val entArr = obj.optJSONArray("entries") ?: JSONArray()
            for (j in 0 until entArr.length()) {
                val e = entArr.getJSONObject(j)
                entries += RoutineEntry(
                    id = e.getString("id"),
                    routineId = id,
                    dayOfWeek = e.getInt("dayOfWeek"),
                    slotLabel = if (e.has("slotLabel")) e.getString("slotLabel") else null,
                    contentText = e.optString("contentText", ""),
                    sortOrder = e.optInt("sortOrder", j)
                )
            }
            routines += RoutineGroup(
                id = id,
                name = obj.getString("name"),
                categoryTag = if (obj.has("categoryTag")) obj.getString("categoryTag") else null,
                sortOrder = obj.optInt("sortOrder", i),
                createdAtMs = obj.optLong("createdAtMs", 0L),
                updatedAtMs = obj.optLong("updatedAtMs", 0L),
                entries = entries
            )
        }

        return TodoBackupPayload(
            version = version,
            exportedAtMs = exportedAtMs,
            themeMode = themeMode,
            tasks = tasks,
            routines = routines
        )
    }
}

class TodoBackupManager(
    private val context: Context,
    private val repository: TodoRepository,
    private val settingsRepository: TodoSettingsRepository
) {
    fun exportToUri(uri: Uri): Result<Unit> = runCatching {
        val payload = TodoBackupPayload(
            version = TodoBackupSerializer.BACKUP_VERSION,
            exportedAtMs = System.currentTimeMillis(),
            themeMode = settingsRepository.themeMode.value,
            tasks = repository.tasks.value,
            routines = repository.routines.value
        )
        val json = TodoBackupSerializer.serialize(payload)
        context.contentResolver.openOutputStream(uri)?.use { out ->
            out.write(json.toByteArray(Charsets.UTF_8))
        } ?: error("Could not open backup destination")
    }

    fun importFromUri(uri: Uri): Result<TodoBackupPayload> = runCatching {
        val raw = context.contentResolver.openInputStream(uri)?.use { inp ->
            inp.bufferedReader(Charsets.UTF_8).readText()
        } ?: error("Could not open backup file")
        val root = JSONObject(raw)
        val todoObj = root.optJSONObject("todo") ?: root
        require(todoObj.has("tasks") || todoObj.has("routines")) {
            "File does not contain Obsidian ToDo tasks or routines"
        }
        val payload = TodoBackupSerializer.fromJsonObject(todoObj)
        repository.replaceAllFromBackup(payload.tasks, payload.routines)
        settingsRepository.setThemeMode(payload.themeMode)
        payload
    }
}
