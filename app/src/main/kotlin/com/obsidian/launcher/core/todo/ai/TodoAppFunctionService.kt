package com.obsidian.launcher.core.todo.ai

import android.app.appfunctions.AppFunctionException
import android.app.appfunctions.AppFunctionService
import android.app.appfunctions.ExecuteAppFunctionRequest
import android.app.appfunctions.ExecuteAppFunctionResponse
import android.app.appsearch.GenericDocument
import android.content.pm.SigningInfo
import android.os.CancellationSignal
import android.os.OutcomeReceiver
import androidx.annotation.RequiresApi
import com.obsidian.launcher.LauncherApplication
import com.obsidian.launcher.core.todo.domain.NaturalTaskParser
import java.time.LocalDate
import java.time.ZoneId
import org.json.JSONArray
import org.json.JSONObject

/**
 * Platform Android 16 (API 36) AppFunctionService exposing zero-cost local tools for
 * compatible on-device AI agents (e.g., Gemini):
 * - `create_task`
 * - `list_today_tasks`
 * - `complete_task`
 * - `get_today_routines`
 */
@RequiresApi(36)
class TodoAppFunctionService : AppFunctionService() {

    override fun onExecuteFunction(
        request: ExecuteAppFunctionRequest,
        callingPackage: String,
        callingPackageSigningInfo: SigningInfo,
        cancellationSignal: CancellationSignal,
        callback: OutcomeReceiver<ExecuteAppFunctionResponse, AppFunctionException>
    ) {
        val app = applicationContext as? LauncherApplication
        if (app == null) {
            callback.onError(AppFunctionException(AppFunctionException.ERROR_SYSTEM_ERROR, "App unavailable"))
            return
        }
        val repo = app.container.todoRepository
        val params = request.parameters

        try {
            val payloadJson = when (request.functionIdentifier) {
                FN_CREATE_TASK -> {
                    val rawTitle = params.getPropertyString("title")?.trim().orEmpty()
                    if (rawTitle.isEmpty()) {
                        callback.onError(AppFunctionException(AppFunctionException.ERROR_INVALID_ARGUMENT, "title is required"))
                        return
                    }
                    val parsed = NaturalTaskParser.parse(rawTitle, LocalDate.now())
                    val dueDateIso = params.getPropertyString("dueDateIso")
                    val dueEpochDay = runCatching {
                        if (!dueDateIso.isNullOrBlank()) LocalDate.parse(dueDateIso).toEpochDay()
                        else parsed.dueDate?.toEpochDay()
                    }.getOrNull()
                    val reminderMs = if (parsed.hasReminderTime) {
                        val date = dueEpochDay?.let { LocalDate.ofEpochDay(it) } ?: LocalDate.now()
                        date.atTime(parsed.reminderHour!!, parsed.reminderMinute!!)
                            .atZone(ZoneId.systemDefault())
                            .toInstant()
                            .toEpochMilli()
                    } else null
                    val created = repo.createTask(
                        title = parsed.title,
                        dueDateEpochDay = dueEpochDay,
                        repeatType = parsed.repeatType,
                        repeatDaysMask = parsed.repeatDaysMask,
                        reminderAtMs = reminderMs,
                        timerDurationMs = parsed.timerMinutes?.let { it * 60_000L },
                        subtasks = parsed.subtasks
                    )
                    JSONObject().apply {
                        put("status", "created")
                        put("id", created.id)
                        put("title", created.title)
                    }.toString()
                }
                FN_LIST_TODAY_TASKS -> {
                    val arr = JSONArray()
                    repo.queryHomeTasksSync().forEach { view ->
                        arr.put(JSONObject().apply {
                            put("id", view.task.id)
                            put("title", view.task.title)
                            put("isOverdue", view.isOverdue)
                            put("subtaskDone", view.task.subtaskDone)
                            put("subtaskTotal", view.task.subtaskTotal)
                        })
                    }
                    arr.toString()
                }
                FN_COMPLETE_TASK -> {
                    val query = params.getPropertyString("taskIdOrTitle").orEmpty()
                    val completed = repo.completeByTitleMatch(query)
                    if (completed == null) {
                        callback.onError(AppFunctionException(AppFunctionException.ERROR_INVALID_ARGUMENT, "Task not found"))
                        return
                    }
                    JSONObject().apply {
                        put("status", "completed")
                        put("id", completed.id)
                        put("title", completed.title)
                    }.toString()
                }
                FN_GET_TODAY_ROUTINES -> {
                    val arr = JSONArray()
                    repo.queryTodayRoutinesSync().forEach { r ->
                        arr.put(JSONObject().apply {
                            put("routine", r.routineName)
                            put("slot", r.slotLabel ?: "")
                            put("text", r.contentText)
                        })
                    }
                    arr.toString()
                }
                else -> {
                    callback.onError(
                        AppFunctionException(
                            AppFunctionException.ERROR_FUNCTION_NOT_FOUND,
                            "Unknown function: ${request.functionIdentifier}"
                        )
                    )
                    return
                }
            }

            val resultDoc = GenericDocument.Builder<GenericDocument.Builder<*>>(
                "obsidian_todo",
                request.functionIdentifier,
                "FunctionResult"
            ).setPropertyString(ExecuteAppFunctionResponse.PROPERTY_RETURN_VALUE, payloadJson)
                .build()

            callback.onResult(ExecuteAppFunctionResponse(resultDoc))
        } catch (t: Throwable) {
            callback.onError(AppFunctionException(AppFunctionException.ERROR_APP_UNKNOWN_ERROR, t.message ?: "Error"))
        }
    }

    companion object {
        const val FN_CREATE_TASK = "create_task"
        const val FN_LIST_TODAY_TASKS = "list_today_tasks"
        const val FN_COMPLETE_TASK = "complete_task"
        const val FN_GET_TODAY_ROUTINES = "get_today_routines"
    }
}
