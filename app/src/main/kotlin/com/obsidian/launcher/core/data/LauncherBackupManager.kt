package com.obsidian.launcher.core.data

import android.content.Context
import android.content.SharedPreferences
import com.obsidian.launcher.core.smarthome.WizLightController
import com.obsidian.launcher.core.todo.data.TodoBackupPayload
import com.obsidian.launcher.core.todo.data.TodoBackupSerializer
import com.obsidian.launcher.core.todo.data.TodoRepository
import com.obsidian.launcher.core.todo.data.TodoSettingsRepository
import org.json.JSONArray
import org.json.JSONObject

data class BackupRestoreSummary(
    val pages: Int,
    val shelves: Int,
    val items: Int,
    val widgets: Int,
    val dockItems: Int,
    val todoTasks: Int = 0,
    val todoRoutines: Int = 0,
    val todoOnly: Boolean = false
)

data class DatabaseSnapshot(
    val pages: List<Int>,
    val gridItems: List<GridItemSnapshot>,
    val folderApps: List<FolderAppSnapshot>,
    val dockItems: List<DockItemSnapshot>,
    val shelves: List<ShelfSnapshot>,
    val shelfItems: List<ShelfItemSnapshot>
)

data class GridItemSnapshot(
    val oldId: Long,
    val pageId: Int,
    val itemType: String,
    val col: Int,
    val row: Int,
    val colSpan: Int,
    val rowSpan: Int,
    val title: String?,
    val pkg: String?,
    val cls: String?,
    val userSerial: Long,
    val customIconUri: String?,
    val shortcutId: String? = null
)

data class FolderAppSnapshot(
    val oldFolderId: Long,
    val sortOrder: Int,
    val pkg: String,
    val cls: String,
    val userSerial: Long,
    val shortcutId: String? = null,
    val shortcutLabel: String? = null
)

data class DockItemSnapshot(
    val slotIndex: Int,
    val pkg: String,
    val cls: String,
    val userSerial: Long,
    val shortcutId: String? = null,
    val shortcutLabel: String? = null
)

data class ShelfSnapshot(
    val oldShelfId: Long,
    val title: String,
    val sortOrder: Int,
    val pageId: Int
)

data class ShelfItemSnapshot(
    val oldShelfId: Long,
    val oldGridItemId: Long,
    val sortOrder: Int
)

/**
 * Portable JSON backup/restore covering SQLite workspace (pages, shelves, folders, dock, widget slots),
 * launcher settings (`obsidian_settings`), and WiZ room/MAC/zone cache (`obsidian_wiz_cache`).
 * Uses pure `org.json` — zero extra dependencies and 100% R8-safe.
 */
object LauncherBackupManager {
    private const val BACKUP_VERSION = 1
    private const val PREFS_SETTINGS = "obsidian_settings"
    private const val PREFS_WIZ = "obsidian_wiz_cache"

    suspend fun exportBackupJson(
        context: Context,
        workspaceRepository: WorkspaceRepository,
        todoRepository: TodoRepository? = null,
        todoSettingsRepository: TodoSettingsRepository? = null
    ): String {
        val appContext = context.applicationContext
        val db = workspaceRepository.exportDatabaseSnapshot()

        val root = JSONObject()
        root.put("version", BACKUP_VERSION)
        root.put("exportedAt", System.currentTimeMillis())

        val pagesArr = JSONArray()
        db.pages.forEach { pagesArr.put(it) }
        root.put("pages", pagesArr)

        val gridArr = JSONArray()
        db.gridItems.forEach { g ->
            gridArr.put(
                JSONObject().apply {
                    put("id", g.oldId)
                    put("page_id", g.pageId)
                    put("item_type", g.itemType)
                    put("col", g.col)
                    put("row", g.row)
                    put("col_span", g.colSpan)
                    put("row_span", g.rowSpan)
                    if (g.title != null) put("title", g.title)
                    if (g.pkg != null) put("pkg", g.pkg)
                    if (g.cls != null) put("cls", g.cls)
                    put("user_serial", g.userSerial)
                    if (g.customIconUri != null) put("custom_icon_uri", g.customIconUri)
                    if (g.shortcutId != null) put("shortcut_id", g.shortcutId)
                }
            )
        }
        root.put("grid_items", gridArr)

        val folderAppsArr = JSONArray()
        db.folderApps.forEach { fa ->
            folderAppsArr.put(
                JSONObject().apply {
                    put("folder_id", fa.oldFolderId)
                    put("sort_order", fa.sortOrder)
                    put("pkg", fa.pkg)
                    put("cls", fa.cls)
                    put("user_serial", fa.userSerial)
                    if (!fa.shortcutId.isNullOrBlank()) put("shortcut_id", fa.shortcutId)
                    if (!fa.shortcutLabel.isNullOrBlank()) put("shortcut_label", fa.shortcutLabel)
                }
            )
        }
        root.put("folder_apps", folderAppsArr)

        val dockArr = JSONArray()
        db.dockItems.forEach { d ->
            dockArr.put(
                JSONObject().apply {
                    put("slot_index", d.slotIndex)
                    put("pkg", d.pkg)
                    put("cls", d.cls)
                    put("user_serial", d.userSerial)
                    if (d.shortcutId != null) put("shortcut_id", d.shortcutId)
                    if (d.shortcutLabel != null) put("shortcut_label", d.shortcutLabel)
                }
            )
        }
        root.put("dock_items", dockArr)

        val shelvesArr = JSONArray()
        db.shelves.forEach { s ->
            shelvesArr.put(
                JSONObject().apply {
                    put("id", s.oldShelfId)
                    put("title", s.title)
                    put("sort_order", s.sortOrder)
                    put("page_id", s.pageId)
                }
            )
        }
        root.put("shelves", shelvesArr)

        val shelfItemsArr = JSONArray()
        db.shelfItems.forEach { si ->
            shelfItemsArr.put(
                JSONObject().apply {
                    put("shelf_id", si.oldShelfId)
                    put("grid_item_id", si.oldGridItemId)
                    put("sort_order", si.sortOrder)
                }
            )
        }
        root.put("shelf_items", shelfItemsArr)

        root.put("settings_prefs", exportPrefs(appContext.getSharedPreferences(PREFS_SETTINGS, Context.MODE_PRIVATE)))
        root.put("wiz_prefs", exportPrefs(appContext.getSharedPreferences(PREFS_WIZ, Context.MODE_PRIVATE)))
        if (todoRepository != null && todoSettingsRepository != null) {
            val todoPayload = TodoBackupPayload(
                version = TodoBackupSerializer.BACKUP_VERSION,
                exportedAtMs = System.currentTimeMillis(),
                themeMode = todoSettingsRepository.themeMode.value,
                tasks = todoRepository.tasks.value,
                routines = todoRepository.routines.value
            )
            root.put("todo", TodoBackupSerializer.toJsonObject(todoPayload))
        }

        return root.toString(2)
    }

    suspend fun importBackupJson(
        context: Context,
        jsonText: String,
        workspaceRepository: WorkspaceRepository,
        settingsRepository: SettingsRepository,
        wizLightController: WizLightController,
        todoRepository: TodoRepository? = null,
        todoSettingsRepository: TodoSettingsRepository? = null
    ): BackupRestoreSummary {
        val root = JSONObject(jsonText)
        val isStandaloneTodoBackup = (!root.has("pages") || !root.has("grid_items")) &&
            (root.has("tasks") || root.has("routines"))
        if (isStandaloneTodoBackup) {
            require(todoRepository != null) { "ToDo backup cannot be restored without TodoRepository" }
            val payload = TodoBackupSerializer.fromJsonObject(root)
            todoRepository.replaceAllFromBackup(payload.tasks, payload.routines)
            todoSettingsRepository?.setThemeMode(payload.themeMode)
            return BackupRestoreSummary(
                pages = 0,
                shelves = 0,
                items = 0,
                widgets = 0,
                dockItems = 0,
                todoTasks = payload.tasks.size,
                todoRoutines = payload.routines.size,
                todoOnly = true
            )
        }
        val version = root.optInt("version", -1)
        require(version == BACKUP_VERSION) { "Unsupported backup version: $version" }
        require(root.has("pages") && root.has("grid_items") && root.has("shelves")) {
            "Invalid Obsidian backup file"
        }

        val pages = mutableListOf<Int>()
        val pagesArr = root.getJSONArray("pages")
        for (i in 0 until pagesArr.length()) {
            pages.add(pagesArr.getInt(i))
        }

        val gridItems = mutableListOf<GridItemSnapshot>()
        val gridArr = root.getJSONArray("grid_items")
        for (i in 0 until gridArr.length()) {
            val o = gridArr.getJSONObject(i)
            gridItems.add(
                GridItemSnapshot(
                    oldId = o.getLong("id"),
                    pageId = o.getInt("page_id"),
                    itemType = o.getString("item_type"),
                    col = o.getInt("col"),
                    row = o.getInt("row"),
                    colSpan = o.optInt("col_span", 1),
                    rowSpan = o.optInt("row_span", 1),
                    title = if (o.has("title") && !o.isNull("title")) o.getString("title") else null,
                    pkg = if (o.has("pkg") && !o.isNull("pkg")) o.getString("pkg") else null,
                    cls = if (o.has("cls") && !o.isNull("cls")) o.getString("cls") else null,
                    userSerial = o.optLong("user_serial", 0L),
                    customIconUri = if (o.has("custom_icon_uri") && !o.isNull("custom_icon_uri")) {
                        o.getString("custom_icon_uri")
                    } else null,
                    shortcutId = if (o.isNull("shortcut_id")) null else {
                        o.optString("shortcut_id").takeIf { it.isNotBlank() }
                    }
                )
            )
        }

        val folderApps = mutableListOf<FolderAppSnapshot>()
        val folderArr = root.optJSONArray("folder_apps") ?: JSONArray()
        for (i in 0 until folderArr.length()) {
            val o = folderArr.getJSONObject(i)
            folderApps.add(
                FolderAppSnapshot(
                    oldFolderId = o.getLong("folder_id"),
                    sortOrder = o.getInt("sort_order"),
                    pkg = o.getString("pkg"),
                    cls = o.getString("cls"),
                    userSerial = o.optLong("user_serial", 0L),
                    shortcutId = if (o.isNull("shortcut_id")) null else {
                        o.optString("shortcut_id").takeIf { it.isNotBlank() }
                    },
                    shortcutLabel = if (o.isNull("shortcut_label")) null else {
                        o.optString("shortcut_label").takeIf { it.isNotBlank() }
                    }
                )
            )
        }

        val dockItems = mutableListOf<DockItemSnapshot>()
        val dockArr = root.optJSONArray("dock_items") ?: JSONArray()
        for (i in 0 until dockArr.length()) {
            val o = dockArr.getJSONObject(i)
            dockItems.add(
                DockItemSnapshot(
                    slotIndex = o.getInt("slot_index"),
                    pkg = o.getString("pkg"),
                    cls = o.getString("cls"),
                    userSerial = o.optLong("user_serial", 0L),
                    shortcutId = if (o.isNull("shortcut_id")) null else {
                        o.optString("shortcut_id").takeIf { it.isNotBlank() }
                    },
                    shortcutLabel = if (o.isNull("shortcut_label")) null else {
                        o.optString("shortcut_label").takeIf { it.isNotBlank() }
                    }
                )
            )
        }

        val shelves = mutableListOf<ShelfSnapshot>()
        val shelvesArr = root.getJSONArray("shelves")
        for (i in 0 until shelvesArr.length()) {
            val o = shelvesArr.getJSONObject(i)
            shelves.add(
                ShelfSnapshot(
                    oldShelfId = o.getLong("id"),
                    title = o.getString("title"),
                    sortOrder = o.getInt("sort_order"),
                    pageId = o.optInt("page_id", 1)
                )
            )
        }

        val shelfItems = mutableListOf<ShelfItemSnapshot>()
        val shelfItemsArr = root.optJSONArray("shelf_items") ?: JSONArray()
        for (i in 0 until shelfItemsArr.length()) {
            val o = shelfItemsArr.getJSONObject(i)
            shelfItems.add(
                ShelfItemSnapshot(
                    oldShelfId = o.getLong("shelf_id"),
                    oldGridItemId = o.getLong("grid_item_id"),
                    sortOrder = o.getInt("sort_order")
                )
            )
        }

        val appContext = context.applicationContext
        root.optJSONObject("settings_prefs")?.let { prefsObj ->
            val sp = appContext.getSharedPreferences(PREFS_SETTINGS, Context.MODE_PRIVATE)
            importPrefs(sp, prefsObj, forceFlags = mapOf("spatial_home_v8" to true))
        }
        settingsRepository.reloadFromPrefs()

        root.optJSONObject("wiz_prefs")?.let { wizObj ->
            val sp = appContext.getSharedPreferences(PREFS_WIZ, Context.MODE_PRIVATE)
            importPrefs(sp, wizObj, forceFlags = mapOf("wiz_room_names_v2" to true))
        }
        wizLightController.reloadFromCache()

        val snapshot = DatabaseSnapshot(
            pages = pages,
            gridItems = gridItems,
            folderApps = folderApps,
            dockItems = dockItems,
            shelves = shelves,
            shelfItems = shelfItems
        )
        workspaceRepository.restoreDatabaseSnapshot(snapshot)

        var restoredTodoTasks = 0
        var restoredTodoRoutines = 0
        val todoObj = root.optJSONObject("todo")
        if (todoObj != null && todoRepository != null) {
            val payload = TodoBackupSerializer.fromJsonObject(todoObj)
            todoRepository.replaceAllFromBackup(payload.tasks, payload.routines)
            todoSettingsRepository?.setThemeMode(payload.themeMode)
            restoredTodoTasks = payload.tasks.size
            restoredTodoRoutines = payload.routines.size
        }

        val widgetCount = gridItems.count { it.itemType == "WIDGET" }
        return BackupRestoreSummary(
            pages = pages.count { it >= 0 },
            shelves = shelves.size,
            items = gridItems.size,
            widgets = widgetCount,
            dockItems = dockItems.size,
            todoTasks = restoredTodoTasks,
            todoRoutines = restoredTodoRoutines
        )
    }

    private fun exportPrefs(prefs: SharedPreferences): JSONObject {
        val out = JSONObject()
        prefs.all.forEach { (key, value) ->
            when (value) {
                is Boolean -> out.put(key, JSONObject().put("t", "b").put("v", value))
                is Int -> out.put(key, JSONObject().put("t", "i").put("v", value))
                is Long -> out.put(key, JSONObject().put("t", "l").put("v", value))
                is Float -> out.put(key, JSONObject().put("t", "f").put("v", value.toDouble()))
                is String -> out.put(key, JSONObject().put("t", "s").put("v", value))
                is Set<*> -> {
                    val arr = JSONArray()
                    value.filterIsInstance<String>().forEach { arr.put(it) }
                    out.put(key, JSONObject().put("t", "ss").put("v", arr))
                }
            }
        }
        return out
    }

    private fun importPrefs(
        prefs: SharedPreferences,
        json: JSONObject,
        forceFlags: Map<String, Boolean> = emptyMap()
    ) {
        val editor = prefs.edit().clear()
        val keys = json.keys()
        while (keys.hasNext()) {
            val k = keys.next()
            val entry = json.optJSONObject(k) ?: continue
            when (entry.optString("t")) {
                "b" -> editor.putBoolean(k, entry.optBoolean("v"))
                "i" -> editor.putInt(k, entry.optInt("v"))
                "l" -> editor.putLong(k, entry.optLong("v"))
                "f" -> editor.putFloat(k, entry.optDouble("v").toFloat())
                "s" -> editor.putString(k, entry.optString("v"))
                "ss" -> {
                    val arr = entry.optJSONArray("v") ?: JSONArray()
                    val set = LinkedHashSet<String>()
                    for (i in 0 until arr.length()) set.add(arr.getString(i))
                    editor.putStringSet(k, set)
                }
            }
        }
        forceFlags.forEach { (k, v) -> editor.putBoolean(k, v) }
        editor.commit()
    }
}
