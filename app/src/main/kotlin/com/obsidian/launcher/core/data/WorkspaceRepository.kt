package com.obsidian.launcher.core.data

import android.content.ContentValues
import android.content.Context
import android.database.sqlite.SQLiteDatabase
import com.obsidian.launcher.core.model.AppEntry
import com.obsidian.launcher.core.model.ComponentKey
import com.obsidian.launcher.core.model.DockEntry
import com.obsidian.launcher.core.model.GridItem
import com.obsidian.launcher.core.model.GridItem.FolderEntry
import com.obsidian.launcher.core.model.ShelfGroup
import com.obsidian.launcher.core.model.WorkspacePage
import com.obsidian.launcher.core.widgets.LauncherWidgetHost
import com.obsidian.launcher.feature.shelves.MAX_SHELF_VISUAL_ROWS_PER_PAGE
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.withContext

enum class HomePlacementResult {
    PLACED,
    ALREADY_PLACED,
    PAGE_FULL,
    PAGE_MISSING
}

class WorkspaceRepository(
    context: Context,
    private val appsRepository: InstalledAppsRepository,
    private val settingsRepository: SettingsRepository,
    private val widgetHost: LauncherWidgetHost? = null
) {
    private val appContext = context.applicationContext
    private val dbHelper = LauncherDatabase(appContext)
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    private val writeMutex = Mutex()

    private val _pages = MutableStateFlow<List<WorkspacePage>>(emptyList())
    val pages: StateFlow<List<WorkspacePage>> = _pages.asStateFlow()

    private val _items = MutableStateFlow<List<GridItem>>(emptyList())
    val items: StateFlow<List<GridItem>> = _items.asStateFlow()

    private val _dock = MutableStateFlow<List<DockEntry>>(emptyList())
    val dock: StateFlow<List<DockEntry>> = _dock.asStateFlow()

    private val _placedKeys = MutableStateFlow<Set<ComponentKey>>(emptySet())
    val placedKeys: StateFlow<Set<ComponentKey>> = _placedKeys.asStateFlow()

    private val _shelves = MutableStateFlow<List<ShelfGroup>>(emptyList())
    val shelves: StateFlow<List<ShelfGroup>> = _shelves.asStateFlow()

    private var seeded = false
    private var widgetsReconciled = false

    init {
        scope.launch {
            reloadFromDb()
            appsRepository.allApps.collect { installed ->
                if (installed.isEmpty()) return@collect
                if (!seeded) {
                    seeded = true
                    seedIfEmpty(installed)
                    if (!settingsRepository.isOccludedFreeItemsRepairedV1()) {
                        repairOccludedFreeItemsOnce()
                        settingsRepository.markOccludedFreeItemsRepairedV1()
                    }
                    if (!widgetsReconciled) {
                        widgetsReconciled = true
                        reconcileWidgets()
                    }
                    reconcileStaleLauncherAliases(installed)
                    pruneEmptyPages()
                } else {
                    reconcileStaleLauncherAliases(installed)
                    reloadFromDb()
                }
            }
        }
        scope.launch {
            appsRepository.packageRemovedEvents.collect { (pkg, serial) ->
                pruneRemovedPackage(pkg, serial)
            }
        }
        scope.launch {
            appsRepository.packageAddedEvents.collect { (pkg, serial) ->
                autoPlaceNewlyInstalledPackage(pkg, serial)
            }
        }
    }

    /**
     * Automatically heals persisted APP entries whose launcher activity alias changed
     * (e.g., Domino's toggling `LauncherDefaultAlias` <-> `LauncherChristmasAlias`),
     * strictly when the package exposes exactly ONE active launchable activity in that profile.
     */
    private suspend fun reconcileStaleLauncherAliases(installed: List<AppEntry>) = writeMutex.withLock {
        val installedKeys = installed.map { it.key }.toSet()
        val uniqueByPkgUser: Map<Pair<String, Long>, String> = installed
            .groupBy { it.key.packageName to it.key.userSerial }
            .mapNotNull { (pkgUser, entries) ->
                if (entries.size == 1) pkgUser to entries[0].key.className else null
            }
            .toMap()
        if (uniqueByPkgUser.isEmpty()) return@withLock

        val db = dbHelper.writableDatabase
        var updatedCount = 0
        db.beginTransaction()
        try {
            // 1. grid_items (APP shortcuts without pinned shortcut_id)
            val staleGrid = mutableListOf<Pair<Long, String>>()
            db.rawQuery(
                "SELECT id, pkg, cls, user_serial FROM grid_items WHERE item_type = 'APP' AND shortcut_id IS NULL AND pkg IS NOT NULL AND cls IS NOT NULL",
                null
            ).use { c ->
                while (c.moveToNext()) {
                    val id = c.getLong(0)
                    val pkg = c.getString(1)
                    val cls = c.getString(2)
                    val serial = c.getLong(3)
                    if (ComponentKey(pkg, cls, serial) !in installedKeys) {
                        val newCls = uniqueByPkgUser[pkg to serial]
                        if (newCls != null && newCls != cls) {
                            staleGrid.add(id to newCls)
                        }
                    }
                }
            }
            staleGrid.forEach { (id, newCls) ->
                updatedCount += db.update(
                    "grid_items",
                    ContentValues().apply { put("cls", newCls) },
                    "id = ?",
                    arrayOf(id.toString())
                )
            }

            // 2. folder_apps (non-shortcut entries)
            data class StaleFolderRow(val folderId: Long, val pkg: String, val oldCls: String, val serial: Long, val newCls: String)
            val staleFolder = mutableListOf<StaleFolderRow>()
            db.rawQuery(
                "SELECT folder_id, pkg, cls, user_serial FROM folder_apps WHERE shortcut_id = ''",
                null
            ).use { c ->
                while (c.moveToNext()) {
                    val fid = c.getLong(0)
                    val pkg = c.getString(1)
                    val cls = c.getString(2)
                    val serial = c.getLong(3)
                    if (ComponentKey(pkg, cls, serial) !in installedKeys) {
                        val newCls = uniqueByPkgUser[pkg to serial]
                        if (newCls != null && newCls != cls) {
                            staleFolder.add(StaleFolderRow(fid, pkg, cls, serial, newCls))
                        }
                    }
                }
            }
            staleFolder.forEach { row ->
                val existsTarget = db.rawQuery(
                    "SELECT 1 FROM folder_apps WHERE folder_id = ? AND pkg = ? AND cls = ? AND user_serial = ? AND shortcut_id = '' LIMIT 1",
                    arrayOf(row.folderId.toString(), row.pkg, row.newCls, row.serial.toString())
                ).use { it.moveToFirst() }
                if (existsTarget) {
                    updatedCount += db.delete(
                        "folder_apps",
                        "folder_id = ? AND pkg = ? AND cls = ? AND user_serial = ? AND shortcut_id = ''",
                        arrayOf(row.folderId.toString(), row.pkg, row.oldCls, row.serial.toString())
                    )
                } else {
                    updatedCount += db.update(
                        "folder_apps",
                        ContentValues().apply { put("cls", row.newCls) },
                        "folder_id = ? AND pkg = ? AND cls = ? AND user_serial = ? AND shortcut_id = ''",
                        arrayOf(row.folderId.toString(), row.pkg, row.oldCls, row.serial.toString())
                    )
                }
            }

            // 3. dock_items (non-shortcut entries)
            val staleDock = mutableListOf<Pair<Int, String>>()
            db.rawQuery(
                "SELECT slot_index, pkg, cls, user_serial FROM dock_items WHERE shortcut_id IS NULL",
                null
            ).use { c ->
                while (c.moveToNext()) {
                    val slot = c.getInt(0)
                    val pkg = c.getString(1)
                    val cls = c.getString(2)
                    val serial = c.getLong(3)
                    if (ComponentKey(pkg, cls, serial) !in installedKeys) {
                        val newCls = uniqueByPkgUser[pkg to serial]
                        if (newCls != null && newCls != cls) {
                            staleDock.add(slot to newCls)
                        }
                    }
                }
            }
            staleDock.forEach { (slot, newCls) ->
                updatedCount += db.update(
                    "dock_items",
                    ContentValues().apply { put("cls", newCls) },
                    "slot_index = ?",
                    arrayOf(slot.toString())
                )
            }

            db.setTransactionSuccessful()
        } finally {
            db.endTransaction()
        }
        if (updatedCount > 0) {
            reloadInternal(db)
        }
    }

    private suspend fun seedIfEmpty(installed: List<AppEntry>) = writeMutex.withLock {
        val db = dbHelper.writableDatabase
        val pageCount = db.rawQuery("SELECT COUNT(*) FROM pages", null).use { c ->
            if (c.moveToFirst()) c.getInt(0) else 0
        }
        if (pageCount > 0) {
            reloadInternal(db)
            return@withLock
        }

        db.beginTransaction()
        try {
            listOf(-1, 0, 1).forEach { pid ->
                db.insert("pages", null, ContentValues().apply { put("page_id", pid) })
            }

            val used = mutableSetOf<ComponentKey>()
            fun pickApp(vararg hints: String): AppEntry? {
                for (hint in hints) {
                    val match = installed.firstOrNull {
                        it.key !in used && (it.label.contains(hint, true) || it.key.packageName.contains(hint, true))
                    }
                    if (match != null) {
                        used.add(match.key)
                        return match
                    }
                }
                return installed.firstOrNull { it.key !in used }?.also { used.add(it.key) }
            }

            // Dock (4 slots)
            val dockApps = listOfNotNull(
                pickApp("dialer", "phone"),
                pickApp("messaging", "messages", "sms"),
                pickApp("chrome", "browser"),
                pickApp("camera", "settings")
            )
            dockApps.forEachIndexed { idx, app ->
                db.insert("dock_items", null, ContentValues().apply {
                    put("slot_index", idx)
                    put("pkg", app.key.packageName)
                    put("cls", app.key.className)
                    put("user_serial", app.key.userSerial)
                })
            }

            // Page 0: Stacked Folder 1 (System & Tools) + Stacked Folder 2 (Media & Web) + 2 Apps
            val folder1Apps = listOfNotNull(
                pickApp("settings"),
                pickApp("clock"),
                pickApp("calculator"),
                pickApp("files", "documents")
            )
            if (folder1Apps.isNotEmpty()) {
                val f1Id = db.insert("grid_items", null, ContentValues().apply {
                    put("page_id", 0); put("item_type", "FOLDER"); put("col", 0); put("row", 4); put("title", "System & Tools")
                })
                folder1Apps.forEachIndexed { order, app ->
                    db.insert("folder_apps", null, ContentValues().apply {
                        put("folder_id", f1Id); put("sort_order", order)
                        put("pkg", app.key.packageName); put("cls", app.key.className); put("user_serial", app.key.userSerial)
                    })
                }
            }

            val folder2Apps = listOfNotNull(
                pickApp("photos", "gallery"),
                pickApp("youtube", "music"),
                pickApp("maps", "calendar")
            )
            if (folder2Apps.isNotEmpty()) {
                val f2Id = db.insert("grid_items", null, ContentValues().apply {
                    put("page_id", 0); put("item_type", "FOLDER"); put("col", 1); put("row", 4); put("title", "Media & Trips")
                })
                folder2Apps.forEachIndexed { order, app ->
                    db.insert("folder_apps", null, ContentValues().apply {
                        put("folder_id", f2Id); put("sort_order", order)
                        put("pkg", app.key.packageName); put("cls", app.key.className); put("user_serial", app.key.userSerial)
                    })
                }
            }

            pickApp("play", "store", "vending")?.let { app ->
                db.insert("grid_items", null, ContentValues().apply {
                    put("page_id", 0); put("item_type", "APP"); put("col", 2); put("row", 5)
                    put("pkg", app.key.packageName); put("cls", app.key.className); put("user_serial", app.key.userSerial)
                })
            }
            pickApp("contacts")?.let { app ->
                db.insert("grid_items", null, ContentValues().apply {
                    put("page_id", 0); put("item_type", "APP"); put("col", 3); put("row", 5)
                    put("pkg", app.key.packageName); put("cls", app.key.className); put("user_serial", app.key.userSerial)
                })
            }

            // Left Page (-1) & Right Page (+1)
            pickApp("gmail", "mail")?.let { app ->
                db.insert("grid_items", null, ContentValues().apply {
                    put("page_id", -1); put("item_type", "APP"); put("col", 0); put("row", 2)
                    put("pkg", app.key.packageName); put("cls", app.key.className); put("user_serial", app.key.userSerial)
                })
            }
            pickApp("calendar")?.let { app ->
                db.insert("grid_items", null, ContentValues().apply {
                    put("page_id", 1); put("item_type", "APP"); put("col", 0); put("row", 2)
                    put("pkg", app.key.packageName); put("cls", app.key.className); put("user_serial", app.key.userSerial)
                })
            }

            db.setTransactionSuccessful()
        } finally {
            db.endTransaction()
        }
        reloadInternal(db)
    }

    private suspend fun reloadFromDb() = writeMutex.withLock {
        reloadInternal(dbHelper.readableDatabase)
    }

    suspend fun exportDatabaseSnapshot(): DatabaseSnapshot = writeMutex.withLock {
        val db = dbHelper.readableDatabase
        val pages = mutableListOf<Int>()
        db.rawQuery("SELECT page_id FROM pages ORDER BY page_id ASC", null).use { c ->
            while (c.moveToNext()) pages.add(c.getInt(0))
        }
        val gridItems = mutableListOf<GridItemSnapshot>()
        db.rawQuery(
            "SELECT id, page_id, item_type, col, row, col_span, row_span, title, pkg, cls, user_serial, custom_icon_uri, shortcut_id FROM grid_items ORDER BY id ASC",
            null
        ).use { c ->
            while (c.moveToNext()) {
                gridItems.add(
                    GridItemSnapshot(
                        oldId = c.getLong(0),
                        pageId = c.getInt(1),
                        itemType = c.getString(2),
                        col = c.getInt(3),
                        row = c.getInt(4),
                        colSpan = c.getInt(5),
                        rowSpan = c.getInt(6),
                        title = if (c.isNull(7)) null else c.getString(7),
                        pkg = if (c.isNull(8)) null else c.getString(8),
                        cls = if (c.isNull(9)) null else c.getString(9),
                        userSerial = c.getLong(10),
                        customIconUri = if (c.isNull(11)) null else c.getString(11),
                        shortcutId = if (c.isNull(12)) null else c.getString(12)
                    )
                )
            }
        }
        val folderApps = mutableListOf<FolderAppSnapshot>()
        db.rawQuery(
            "SELECT folder_id, sort_order, pkg, cls, user_serial, shortcut_id, shortcut_label FROM folder_apps ORDER BY folder_id ASC, sort_order ASC",
            null
        ).use { c ->
            while (c.moveToNext()) {
                folderApps.add(
                    FolderAppSnapshot(
                        oldFolderId = c.getLong(0),
                        sortOrder = c.getInt(1),
                        pkg = c.getString(2),
                        cls = c.getString(3),
                        userSerial = c.getLong(4),
                        shortcutId = c.getString(5)?.takeIf { it.isNotBlank() },
                        shortcutLabel = c.getString(6)?.takeIf { it.isNotBlank() }
                    )
                )
            }
        }
        val dockItems = mutableListOf<DockItemSnapshot>()
        db.rawQuery(
            "SELECT slot_index, pkg, cls, user_serial, shortcut_id, shortcut_label FROM dock_items ORDER BY slot_index ASC",
            null
        ).use { c ->
            while (c.moveToNext()) {
                dockItems.add(
                    DockItemSnapshot(
                        slotIndex = c.getInt(0),
                        pkg = c.getString(1),
                        cls = c.getString(2),
                        userSerial = c.getLong(3),
                        shortcutId = if (c.isNull(4)) null else c.getString(4),
                        shortcutLabel = if (c.isNull(5)) null else c.getString(5)
                    )
                )
            }
        }
        val shelves = mutableListOf<ShelfSnapshot>()
        db.rawQuery(
            "SELECT id, title, sort_order, page_id FROM shelves ORDER BY page_id ASC, sort_order ASC, id ASC",
            null
        ).use { c ->
            while (c.moveToNext()) {
                shelves.add(ShelfSnapshot(c.getLong(0), c.getString(1), c.getInt(2), c.getInt(3)))
            }
        }
        val shelfItems = mutableListOf<ShelfItemSnapshot>()
        db.rawQuery(
            "SELECT shelf_id, grid_item_id, sort_order FROM shelf_items ORDER BY shelf_id ASC, sort_order ASC",
            null
        ).use { c ->
            while (c.moveToNext()) {
                shelfItems.add(ShelfItemSnapshot(c.getLong(0), c.getLong(1), c.getInt(2)))
            }
        }
        DatabaseSnapshot(pages, gridItems, folderApps, dockItems, shelves, shelfItems)
    }

    suspend fun restoreDatabaseSnapshot(snapshot: DatabaseSnapshot) = writeMutex.withLock {
        val db = dbHelper.writableDatabase
        val oldWidgetIds = mutableListOf<Int>()
        db.rawQuery(
            "SELECT app_widget_id FROM grid_items WHERE item_type = 'WIDGET' AND app_widget_id > 0",
            null
        ).use { c ->
            while (c.moveToNext()) oldWidgetIds.add(c.getInt(0))
        }
        db.beginTransaction()
        try {
            db.delete("shelf_items", null, null)
            db.delete("shelves", null, null)
            db.delete("folder_apps", null, null)
            db.delete("dock_items", null, null)
            db.delete("grid_items", null, null)
            db.delete("pages", null, null)

            val knownPages = snapshot.pages.toMutableSet()
            knownPages.add(0)
            knownPages.add(1)
            knownPages.forEach { pid ->
                db.insertWithOnConflict(
                    "pages",
                    null,
                    ContentValues().apply { put("page_id", pid) },
                    SQLiteDatabase.CONFLICT_IGNORE
                )
            }

            val idMap = HashMap<Long, Long>(snapshot.gridItems.size)
            snapshot.gridItems.forEach { g ->
                if (g.pageId !in knownPages) {
                    db.insertWithOnConflict(
                        "pages",
                        null,
                        ContentValues().apply { put("page_id", g.pageId) },
                        SQLiteDatabase.CONFLICT_IGNORE
                    )
                    knownPages.add(g.pageId)
                }
                val newId = db.insert("grid_items", null, ContentValues().apply {
                    if (g.oldId > 0L) put("id", g.oldId)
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
                    put("app_widget_id", -1)
                })
                if (newId > 0L) idMap[g.oldId] = newId
            }

            snapshot.folderApps.forEach { fa ->
                val newFolderId = idMap[fa.oldFolderId] ?: return@forEach
                db.insertWithOnConflict(
                    "folder_apps",
                    null,
                    ContentValues().apply {
                        put("folder_id", newFolderId)
                        put("sort_order", fa.sortOrder)
                        put("pkg", fa.pkg)
                        put("cls", fa.cls)
                        put("user_serial", fa.userSerial)
                        put("shortcut_id", fa.shortcutId.orEmpty())
                        if (!fa.shortcutLabel.isNullOrBlank()) put("shortcut_label", fa.shortcutLabel)
                    },
                    SQLiteDatabase.CONFLICT_IGNORE
                )
            }

            snapshot.dockItems.forEach { d ->
                db.insertWithOnConflict(
                    "dock_items",
                    null,
                    ContentValues().apply {
                        put("slot_index", d.slotIndex)
                        put("pkg", d.pkg)
                        put("cls", d.cls)
                        put("user_serial", d.userSerial)
                        if (d.shortcutId != null) put("shortcut_id", d.shortcutId)
                        if (d.shortcutLabel != null) put("shortcut_label", d.shortcutLabel)
                    },
                    SQLiteDatabase.CONFLICT_REPLACE
                )
            }

            val shelfIdMap = HashMap<Long, Long>(snapshot.shelves.size)
            snapshot.shelves.forEach { s ->
                val newShelfId = db.insert("shelves", null, ContentValues().apply {
                    put("title", s.title)
                    put("sort_order", s.sortOrder)
                    put("page_id", s.pageId)
                })
                if (newShelfId > 0L) shelfIdMap[s.oldShelfId] = newShelfId
            }

            snapshot.shelfItems.forEach { si ->
                val newShelfId = shelfIdMap[si.oldShelfId] ?: return@forEach
                val newGridId = idMap[si.oldGridItemId] ?: return@forEach
                db.insert("shelf_items", null, ContentValues().apply {
                    put("shelf_id", newShelfId)
                    put("grid_item_id", newGridId)
                    put("sort_order", si.sortOrder)
                })
            }

            ensureShelfPagesInternal(db)
            db.setTransactionSuccessful()
        } finally {
            db.endTransaction()
        }
        oldWidgetIds.forEach { id -> widgetHost?.deleteId(id) }
        reloadInternal(db)
    }

    private fun reloadInternal(db: SQLiteDatabase) {
        val labelMap = appsRepository.allApps.value.associateBy { it.key }
        val pagesList = mutableListOf<WorkspacePage>()
        db.rawQuery("SELECT page_id FROM pages ORDER BY page_id ASC", null).use { c ->
            while (c.moveToNext()) pagesList.add(WorkspacePage(c.getInt(0)))
        }
        if (pagesList.isEmpty()) {
            pagesList.add(WorkspacePage(0))
        }

        val folderAppsMap = mutableMapOf<Long, MutableList<FolderEntry>>()
        db.rawQuery(
            "SELECT folder_id, pkg, cls, user_serial, shortcut_id, shortcut_label FROM folder_apps ORDER BY sort_order ASC",
            null
        ).use { c ->
            while (c.moveToNext()) {
                val fid = c.getLong(0)
                val key = ComponentKey(c.getString(1), c.getString(2), c.getLong(3))
                val shortcutId = c.getString(4)?.takeIf { it.isNotBlank() }
                val shortcutLabel = c.getString(5)?.takeIf { it.isNotBlank() }
                folderAppsMap.getOrPut(fid) { mutableListOf() }.add(
                    FolderEntry(
                        appKey = key,
                        shortcutId = shortcutId,
                        shortcutLabel = shortcutLabel
                    )
                )
            }
        }

        val itemsList = mutableListOf<GridItem>()
        val placed = mutableSetOf<ComponentKey>()
        db.rawQuery(
            "SELECT id, page_id, item_type, col, row, col_span, row_span, title, pkg, cls, user_serial, custom_icon_uri, app_widget_id, shortcut_id FROM grid_items",
            null
        ).use { c ->
            while (c.moveToNext()) {
                val id = c.getLong(0)
                val pageId = c.getInt(1)
                val type = c.getString(2)
                val col = c.getInt(3)
                val row = c.getInt(4)
                val colSpan = c.getInt(5)
                val rowSpan = c.getInt(6)
                val title = c.getString(7) ?: ""
                val pkg = c.getString(8) ?: ""
                val cls = c.getString(9) ?: ""
                val serial = c.getLong(10)
                val customUri = c.getString(11)
                val widgetId = c.getInt(12)
                val shortcutId = c.getString(13)?.takeIf { it.isNotBlank() }

                when (type) {
                    "APP" -> {
                        val key = ComponentKey(pkg, cls, serial)
                        // Pinned shortcuts must never hide their parent app from the App Drawer Remaining tab.
                        if (shortcutId == null) {
                            placed.add(key)
                        }
                        val resolvedLabel = if (shortcutId != null) {
                            title.ifBlank { labelMap[key]?.label ?: cls.substringAfterLast('.') }
                        } else {
                            labelMap[key]?.label ?: title.ifBlank { cls.substringAfterLast('.') }
                        }
                        itemsList.add(
                            GridItem.AppShortcut(
                                id = id,
                                pageId = pageId,
                                col = col,
                                row = row,
                                appKey = key,
                                label = resolvedLabel,
                                customIconUri = customUri,
                                shortcutId = shortcutId
                            )
                        )
                    }
                    "FOLDER" -> {
                        val entries = folderAppsMap[id].orEmpty()
                        // Pinned shortcuts inside folders must never hide their parent app from App Drawer Remaining.
                        entries.forEach { entry ->
                            if (entry.shortcutId == null) placed.add(entry.appKey)
                        }
                        itemsList.add(
                            GridItem.FolderItem(
                                id = id,
                                pageId = pageId,
                                col = col,
                                row = row,
                                title = title.ifBlank { "Folder" },
                                entries = entries
                            )
                        )
                    }
                    "WIDGET" -> {
                        itemsList.add(
                            GridItem.WidgetItem(
                                id = id,
                                pageId = pageId,
                                col = col,
                                row = row,
                                colSpan = colSpan,
                                rowSpan = rowSpan,
                                appWidgetId = widgetId,
                                providerPackage = pkg,
                                providerClass = cls,
                                label = title.ifBlank { "Widget" }
                            )
                        )
                    }
                }
            }
        }

        val dockList = mutableListOf<DockEntry>()
        db.rawQuery(
            "SELECT slot_index, pkg, cls, user_serial, shortcut_id, shortcut_label FROM dock_items ORDER BY slot_index ASC",
            null
        ).use { c ->
            while (c.moveToNext()) {
                val key = ComponentKey(c.getString(1), c.getString(2), c.getLong(3))
                val shortcutId = c.getString(4)?.takeIf { it.isNotBlank() }
                val shortcutLabel = c.getString(5)?.takeIf { it.isNotBlank() }
                // Pinned shortcuts in the dock must never hide their parent app from the App Drawer Remaining tab.
                if (shortcutId == null) {
                    placed.add(key)
                }
                val resolvedLabel = if (shortcutId != null) {
                    shortcutLabel ?: labelMap[key]?.label ?: key.className.substringAfterLast('.')
                } else {
                    labelMap[key]?.label ?: key.className.substringAfterLast('.')
                }
                dockList.add(DockEntry(c.getInt(0), key, resolvedLabel, shortcutId = shortcutId))
            }
        }

        val shelfRows = mutableListOf<List<Any>>()
        db.rawQuery("SELECT id, title, sort_order, page_id FROM shelves ORDER BY page_id ASC, sort_order ASC, id ASC", null).use { c ->
            while (c.moveToNext()) {
                shelfRows.add(listOf(c.getLong(0), c.getString(1) ?: "", c.getInt(2), c.getInt(3)))
            }
        }
        val shelfItemsMap = mutableMapOf<Long, MutableList<Long>>()
        val validItemIds = itemsList.mapTo(HashSet()) { it.id }
        db.rawQuery("SELECT shelf_id, grid_item_id FROM shelf_items ORDER BY sort_order ASC, id ASC", null).use { c ->
            while (c.moveToNext()) {
                val sid = c.getLong(0)
                val gid = c.getLong(1)
                if (gid in validItemIds) {
                    shelfItemsMap.getOrPut(sid) { mutableListOf() }.add(gid)
                }
            }
        }
        val shelvesList = shelfRows.map { row ->
            val sid = row[0] as Long
            val title = row[1] as String
            val order = row[2] as Int
            val pageId = row[3] as Int
            ShelfGroup(id = sid, title = title, sortOrder = order, itemIds = shelfItemsMap[sid].orEmpty(), pageId = pageId)
        }

        _pages.value = pagesList
        _items.value = itemsList
        _dock.value = dockList
        _placedKeys.value = placed
        _shelves.value = shelvesList
    }

    fun moveShelfItem(itemId: Long, targetShelfId: Long, targetIndex: Int) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            db.beginTransaction()
            try {
                val sourceShelfId = db.rawQuery(
                    "SELECT shelf_id FROM shelf_items WHERE grid_item_id = ? LIMIT 1",
                    arrayOf(itemId.toString())
                ).use { c -> if (c.moveToFirst()) c.getLong(0) else null }

                db.delete("shelf_items", "grid_item_id = ?", arrayOf(itemId.toString()))

                val targetList = mutableListOf<Long>()
                db.rawQuery(
                    "SELECT grid_item_id FROM shelf_items WHERE shelf_id = ? ORDER BY sort_order ASC",
                    arrayOf(targetShelfId.toString())
                ).use { c ->
                    while (c.moveToNext()) targetList.add(c.getLong(0))
                }
                val safeIdx = targetIndex.coerceIn(0, targetList.size)
                if (itemId !in targetList) {
                    targetList.add(safeIdx, itemId)
                }

                db.delete("shelf_items", "shelf_id = ?", arrayOf(targetShelfId.toString()))
                targetList.forEachIndexed { idx, gid ->
                    db.insert("shelf_items", null, ContentValues().apply {
                        put("shelf_id", targetShelfId)
                        put("grid_item_id", gid)
                        put("sort_order", idx)
                    })
                }

                if (sourceShelfId != null && sourceShelfId != targetShelfId) {
                    val srcList = mutableListOf<Long>()
                    db.rawQuery(
                        "SELECT grid_item_id FROM shelf_items WHERE shelf_id = ? ORDER BY sort_order ASC",
                        arrayOf(sourceShelfId.toString())
                    ).use { c ->
                        while (c.moveToNext()) srcList.add(c.getLong(0))
                    }
                    db.delete("shelf_items", "shelf_id = ?", arrayOf(sourceShelfId.toString()))
                    srcList.forEachIndexed { idx, gid ->
                        db.insert("shelf_items", null, ContentValues().apply {
                            put("shelf_id", sourceShelfId)
                            put("grid_item_id", gid)
                            put("sort_order", idx)
                        })
                    }
                }

                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            pruneEmptyPagesLocked(db)
            reloadInternal(db)
        }
    }

    fun ejectShelfItemToGrid(itemId: Long, pageId: Int, col: Int, row: Int) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            val curSettings = settingsRepository.settings.value
            val cols = curSettings.cols.coerceIn(4, 6)
            val rows = curSettings.rows.coerceIn(5, 7)
            db.beginTransaction()
            try {
                val exists = db.rawQuery(
                    "SELECT 1 FROM grid_items WHERE id = ? AND item_type IN ('APP', 'FOLDER') LIMIT 1",
                    arrayOf(itemId.toString())
                ).use { it.moveToFirst() }
                if (!exists) return@withLock
                if (!pageExists(db, pageId)) return@withLock

                db.delete("shelf_items", "grid_item_id = ?", arrayOf(itemId.toString()))

                val safeCol = col.coerceIn(0, cols - 1)
                val safeRow = row.coerceIn(0, rows - 1)
                val target = if (isAreaFreeLocked(db, pageId, safeCol, safeRow, 1, 1, cols, rows, ignoreItemId = itemId)) {
                    safeCol to safeRow
                } else {
                    findFirstFreeCellLocked(db, pageId, 1, 1, cols, rows) ?: return@withLock
                }

                db.update(
                    "grid_items",
                    ContentValues().apply {
                        put("page_id", pageId)
                        put("col", target.first)
                        put("row", target.second)
                    },
                    "id = ?",
                    arrayOf(itemId.toString())
                )
                ensureShelfPagesInternal(db)
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    fun addGridItemToShelf(itemId: Long, targetShelfId: Long, targetIndex: Int) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            db.beginTransaction()
            try {
                val itemExists = db.rawQuery(
                    "SELECT 1 FROM grid_items WHERE id = ? AND item_type IN ('APP', 'FOLDER') LIMIT 1",
                    arrayOf(itemId.toString())
                ).use { it.moveToFirst() }
                val shelfExists = db.rawQuery(
                    "SELECT 1 FROM shelves WHERE id = ? LIMIT 1",
                    arrayOf(targetShelfId.toString())
                ).use { it.moveToFirst() }
                if (!itemExists || !shelfExists) return@withLock

                db.delete("shelf_items", "grid_item_id = ?", arrayOf(itemId.toString()))

                val targetList = mutableListOf<Long>()
                db.rawQuery(
                    "SELECT grid_item_id FROM shelf_items WHERE shelf_id = ? ORDER BY sort_order ASC, id ASC",
                    arrayOf(targetShelfId.toString())
                ).use { c ->
                    while (c.moveToNext()) targetList.add(c.getLong(0))
                }
                val safeIdx = targetIndex.coerceIn(0, targetList.size)
                if (itemId !in targetList) {
                    targetList.add(safeIdx, itemId)
                }

                db.delete("shelf_items", "shelf_id = ?", arrayOf(targetShelfId.toString()))
                targetList.forEachIndexed { idx, gid ->
                    db.insert("shelf_items", null, ContentValues().apply {
                        put("shelf_id", targetShelfId)
                        put("grid_item_id", gid)
                        put("sort_order", idx)
                    })
                }
                ensureShelfPagesInternal(db)
                pruneEmptyPagesLocked(db)
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    private fun computeShelfPagesCountLocked(
        db: SQLiteDatabase,
        maxRowsPerPage: Int = MAX_SHELF_VISUAL_ROWS_PER_PAGE
    ): Int {
        val counts = mutableListOf<Int>()
        db.rawQuery(
            """
            SELECT COUNT(si.grid_item_id)
            FROM shelves s
            LEFT JOIN shelf_items si ON si.shelf_id = s.id
            WHERE s.page_id != 0
            GROUP BY s.id
            ORDER BY s.sort_order ASC, s.id ASC
            """.trimIndent(),
            null
        ).use { c ->
            while (c.moveToNext()) counts.add(c.getInt(0))
        }
        if (counts.isEmpty()) return 0
        val rowHeights = mutableListOf<Int>()
        var i = 0
        while (i < counts.size) {
            val cur = counts[i]
            val next = counts.getOrNull(i + 1)
            if (cur in 1..3 && next != null && next in 1..3 && cur + next <= 5) {
                rowHeights.add(1)
                i += 2
            } else {
                val cols = if (cur <= 5) cur.coerceAtLeast(1) else 5
                rowHeights.add(((cur + cols - 1) / cols).coerceAtLeast(1))
                i += 1
            }
        }
        var pagesNeeded = 1
        var usedRows = 0
        for (rh in rowHeights) {
            if (usedRows > 0 && usedRows + rh > maxRowsPerPage) {
                pagesNeeded++
                usedRows = rh
            } else {
                usedRows += rh
            }
        }
        return pagesNeeded
    }

    private fun ensureShelfPagesInternal(
        db: SQLiteDatabase,
        maxRowsPerPage: Int = MAX_SHELF_VISUAL_ROWS_PER_PAGE
    ) {
        val pagesNeeded = computeShelfPagesCountLocked(db, maxRowsPerPage)
        if (pagesNeeded <= 0) return
        for (pid in 1..pagesNeeded) {
            db.insertWithOnConflict(
                "pages",
                null,
                ContentValues().apply { put("page_id", pid) },
                SQLiteDatabase.CONFLICT_IGNORE
            )
        }
    }

    /**
     * Safely removes empty pages while guaranteeing `ON DELETE CASCADE` on `grid_items.page_id`
     * can NEVER delete any shelf-owned item or active dynamic shelf page.
     */
    private fun pruneEmptyPagesLocked(db: SQLiteDatabase) {
        // 1. Normalize non-home shelves & all shelf-owned items onto safe anchor pages (0 or 1)
        db.execSQL("UPDATE shelves SET page_id = 1 WHERE page_id != 0 AND page_id != 1")
        ensureShelfPagesInternal(db, MAX_SHELF_VISUAL_ROWS_PER_PAGE)
        db.execSQL(
            """
            UPDATE grid_items SET page_id = 0
            WHERE page_id != 0
              AND id IN (
                SELECT si.grid_item_id FROM shelf_items si
                INNER JOIN shelves s ON s.id = si.shelf_id
                WHERE s.page_id = 0
              )
            """.trimIndent()
        )
        db.execSQL(
            """
            UPDATE grid_items SET page_id = 1
            WHERE page_id != 1
              AND id IN (
                SELECT si.grid_item_id FROM shelf_items si
                INNER JOIN shelves s ON s.id = si.shelf_id
                WHERE s.page_id != 0
              )
            """.trimIndent()
        )

        // 2. Collect protected pages (sidebar, default/home, active shelf pages, and pages with items)
        val protectedPages = HashSet<Int>()
        protectedPages.add(-1)
        protectedPages.add(0)
        protectedPages.add(settingsRepository.settings.value.defaultHomePageId)
        val shelfPages = computeShelfPagesCountLocked(db, MAX_SHELF_VISUAL_ROWS_PER_PAGE)
        for (pid in 1..shelfPages) protectedPages.add(pid)

        db.rawQuery("SELECT DISTINCT page_id FROM grid_items", null).use { c ->
            while (c.moveToNext()) protectedPages.add(c.getInt(0))
        }

        val allPages = mutableListOf<Int>()
        db.rawQuery("SELECT page_id FROM pages ORDER BY page_id ASC", null).use { c ->
            while (c.moveToNext()) allPages.add(c.getInt(0))
        }
        val remaining = allPages.filter { it in protectedPages }
        if (remaining.isEmpty()) return
        for (pid in allPages) {
            if (pid !in protectedPages) {
                db.delete("pages", "page_id = ?", arrayOf(pid.toString()))
            }
        }
    }

    private suspend fun pruneEmptyPages() = writeMutex.withLock {
        val db = dbHelper.writableDatabase
        db.beginTransaction()
        try {
            pruneEmptyPagesLocked(db)
            db.setTransactionSuccessful()
        } finally {
            db.endTransaction()
        }
        reloadInternal(db)
    }

    private suspend fun autoPlaceNewlyInstalledPackage(packageName: String, userSerial: Long) {
        val entries = appsRepository.queryLaunchableEntriesForPackage(packageName, userSerial)
        if (entries.isEmpty()) return
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            val curSettings = settingsRepository.settings.value
            val cols = curSettings.cols.coerceIn(4, 6)
            val rows = curSettings.rows.coerceIn(5, 7)
            val startPageId = if (hasPage0ShelvesLocked(db)) 1 else 0
            val shelfPages = computeShelfPagesCountLocked(db, MAX_SHELF_VISUAL_ROWS_PER_PAGE)
            val candidatePages = mutableListOf<Int>()
            db.rawQuery(
                "SELECT page_id FROM pages WHERE page_id >= ? ORDER BY page_id ASC",
                arrayOf(startPageId.toString())
            ).use { c ->
                while (c.moveToNext()) candidatePages.add(c.getInt(0))
            }
            if (candidatePages.isEmpty()) {
                candidatePages.add(startPageId)
            }

            var insertedAny = false
            db.beginTransaction()
            try {
                for (app in entries) {
                    if (_placedKeys.value.contains(app.key)) continue
                    var placedPageId = -1
                    var free: Pair<Int, Int>? = null
                    for (pid in candidatePages) {
                        val slot = findFirstFreeCellLocked(db, pid, 1, 1, cols, rows)
                        if (slot != null) {
                            placedPageId = pid
                            free = slot
                            break
                        }
                    }
                    if (free == null) {
                        val nextPageId = (candidatePages.maxOrNull() ?: shelfPages).coerceAtLeast(shelfPages) + 1
                        db.insertWithOnConflict(
                            "pages",
                            null,
                            ContentValues().apply { put("page_id", nextPageId) },
                            SQLiteDatabase.CONFLICT_IGNORE
                        )
                        candidatePages.add(nextPageId)
                        placedPageId = nextPageId
                        free = 0 to 0
                    } else {
                        db.insertWithOnConflict(
                            "pages",
                            null,
                            ContentValues().apply { put("page_id", placedPageId) },
                            SQLiteDatabase.CONFLICT_IGNORE
                        )
                    }
                    val rowId = db.insert("grid_items", null, ContentValues().apply {
                        put("page_id", placedPageId)
                        put("item_type", "APP")
                        put("col", free.first)
                        put("row", free.second)
                        put("title", app.label)
                        put("pkg", app.key.packageName)
                        put("cls", app.key.className)
                        put("user_serial", app.key.userSerial)
                    })
                    if (rowId > 0L) insertedAny = true
                }
                if (insertedAny) db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            if (insertedAny) reloadInternal(db)
        }
    }

    fun createShelf(
        title: String,
        pageId: Int,
        apps: List<AppEntry>,
        onComplete: ((Long?) -> Unit)? = null
    ) = scope.launch {
        val cleanTitle = title.trim().ifEmpty { "Shelf" }
        val targetPage = if (pageId == 0) 0 else 1
        var createdId: Long? = null
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            db.beginTransaction()
            try {
                val maxOrder = db.rawQuery(
                    "SELECT MAX(sort_order) FROM shelves WHERE page_id = ?",
                    arrayOf(targetPage.toString())
                ).use { c -> if (c.moveToFirst() && !c.isNull(0)) c.getInt(0) else -1 }
                val shelfId = db.insert("shelves", null, ContentValues().apply {
                    put("title", cleanTitle)
                    put("sort_order", maxOrder + 1)
                    put("page_id", targetPage)
                })
                if (shelfId > 0L) {
                    createdId = shelfId
                    db.insertWithOnConflict(
                        "pages",
                        null,
                        ContentValues().apply { put("page_id", 1) },
                        SQLiteDatabase.CONFLICT_IGNORE
                    )
                    if (targetPage == 0) {
                        db.insertWithOnConflict(
                            "pages",
                            null,
                            ContentValues().apply { put("page_id", 0) },
                            SQLiteDatabase.CONFLICT_IGNORE
                        )
                    }
                    apps.distinctBy { it.key }.forEachIndexed { idx, app ->
                        val gridItemId = db.insert("grid_items", null, ContentValues().apply {
                            put("page_id", 1)
                            put("item_type", "APP")
                            put("col", idx % 5)
                            put("row", 99)
                            put("col_span", 1)
                            put("row_span", 1)
                            put("title", app.label)
                            put("pkg", app.key.packageName)
                            put("cls", app.key.className)
                            put("user_serial", app.key.userSerial)
                        })
                        if (gridItemId > 0L) {
                            db.insert("shelf_items", null, ContentValues().apply {
                                put("shelf_id", shelfId)
                                put("grid_item_id", gridItemId)
                                put("sort_order", idx)
                            })
                        }
                    }
                    ensureShelfPagesInternal(db)
                }
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
        onComplete?.let { cb -> withContext(Dispatchers.Main) { cb(createdId) } }
    }

    fun renameShelf(shelfId: Long, newTitle: String) = scope.launch {
        val clean = newTitle.trim()
        if (clean.isEmpty()) return@launch
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            db.update(
                "shelves",
                ContentValues().apply { put("title", clean) },
                "id = ?",
                arrayOf(shelfId.toString())
            )
            reloadInternal(db)
        }
    }

    fun addAppsToShelf(
        shelfId: Long,
        apps: List<AppEntry>,
        onComplete: ((Int) -> Unit)? = null
    ) = scope.launch {
        if (apps.isEmpty()) {
            onComplete?.let { cb -> withContext(Dispatchers.Main) { cb(0) } }
            return@launch
        }
        var addedCount = 0
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            db.beginTransaction()
            try {
                val existingKeys = mutableSetOf<String>()
                var maxOrder = -1
                db.rawQuery(
                    """
                    SELECT si.sort_order, gi.pkg, gi.cls, gi.user_serial, gi.shortcut_id
                    FROM shelf_items si
                    INNER JOIN grid_items gi ON gi.id = si.grid_item_id
                    WHERE si.shelf_id = ?
                    """.trimIndent(),
                    arrayOf(shelfId.toString())
                ).use { c ->
                    while (c.moveToNext()) {
                        maxOrder = maxOf(maxOrder, c.getInt(0))
                        existingKeys.add("${c.getString(1)}/${c.getString(2)}/${c.getLong(3)}/${c.getString(4).orEmpty()}")
                    }
                }
                db.insertWithOnConflict(
                    "pages",
                    null,
                    ContentValues().apply { put("page_id", 1) },
                    SQLiteDatabase.CONFLICT_IGNORE
                )
                var nextOrder = maxOrder + 1
                apps.distinctBy { it.key }.forEach { app ->
                    val storageKey = "${app.key.packageName}/${app.key.className}/${app.key.userSerial}/"
                    if (storageKey !in existingKeys) {
                        val gridItemId = db.insert("grid_items", null, ContentValues().apply {
                            put("page_id", 1)
                            put("item_type", "APP")
                            put("col", nextOrder % 5)
                            put("row", 99)
                            put("col_span", 1)
                            put("row_span", 1)
                            put("title", app.label)
                            put("pkg", app.key.packageName)
                            put("cls", app.key.className)
                            put("user_serial", app.key.userSerial)
                        })
                        if (gridItemId > 0L) {
                            db.insert("shelf_items", null, ContentValues().apply {
                                put("shelf_id", shelfId)
                                put("grid_item_id", gridItemId)
                                put("sort_order", nextOrder++)
                            })
                            existingKeys.add(storageKey)
                            addedCount++
                        }
                    }
                }
                ensureShelfPagesInternal(db)
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
        onComplete?.let { cb -> withContext(Dispatchers.Main) { cb(addedCount) } }
    }

    fun reorderShelf(shelfId: Long, delta: Int) = scope.launch {
        if (delta == 0) return@launch
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            db.beginTransaction()
            try {
                val pageId = db.rawQuery(
                    "SELECT page_id FROM shelves WHERE id = ? LIMIT 1",
                    arrayOf(shelfId.toString())
                ).use { c -> if (c.moveToFirst()) c.getInt(0) else null } ?: return@withLock
                val isHome = pageId == 0
                val groupPage = if (isHome) 0 else 1
                val orderedIds = mutableListOf<Long>()
                db.rawQuery(
                    if (isHome) {
                        "SELECT id FROM shelves WHERE page_id = 0 ORDER BY sort_order ASC, id ASC"
                    } else {
                        "SELECT id FROM shelves WHERE page_id != 0 ORDER BY sort_order ASC, id ASC"
                    },
                    null
                ).use { c ->
                    while (c.moveToNext()) orderedIds.add(c.getLong(0))
                }
                val idx = orderedIds.indexOf(shelfId)
                val targetIdx = (idx + delta).coerceIn(0, (orderedIds.size - 1).coerceAtLeast(0))
                if (idx >= 0 && idx != targetIdx) {
                    val moved = orderedIds.removeAt(idx)
                    orderedIds.add(targetIdx, moved)
                    orderedIds.forEachIndexed { order, sid ->
                        db.update(
                            "shelves",
                            ContentValues().apply {
                                put("page_id", groupPage)
                                put("sort_order", order)
                            },
                            "id = ?",
                            arrayOf(sid.toString())
                        )
                    }
                    ensureShelfPagesInternal(db)
                    pruneEmptyPagesLocked(db)
                }
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    fun moveShelfToPage(shelfId: Long, targetPageId: Int) = scope.launch {
        val safePage = if (targetPageId == 0) 0 else 1
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            db.beginTransaction()
            try {
                val maxOrder = db.rawQuery(
                    if (safePage == 0) "SELECT MAX(sort_order) FROM shelves WHERE page_id = 0"
                    else "SELECT MAX(sort_order) FROM shelves WHERE page_id != 0",
                    null
                ).use { c -> if (c.moveToFirst() && !c.isNull(0)) c.getInt(0) else -1 }
                db.update(
                    "shelves",
                    ContentValues().apply {
                        put("page_id", safePage)
                        put("sort_order", maxOrder + 1)
                    },
                    "id = ?",
                    arrayOf(shelfId.toString())
                )
                ensureShelfPagesInternal(db)
                pruneEmptyPagesLocked(db)
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    fun deleteShelf(shelfId: Long) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            db.beginTransaction()
            try {
                val childItemIds = mutableListOf<Long>()
                db.rawQuery(
                    "SELECT grid_item_id FROM shelf_items WHERE shelf_id = ?",
                    arrayOf(shelfId.toString())
                ).use { c ->
                    while (c.moveToNext()) childItemIds.add(c.getLong(0))
                }
                db.delete("shelves", "id = ?", arrayOf(shelfId.toString()))
                childItemIds.forEach { gid ->
                    db.delete("grid_items", "id = ?", arrayOf(gid.toString()))
                }
                pruneEmptyPagesLocked(db)
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    fun addPageLeft() = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            val minId = db.rawQuery("SELECT MIN(page_id) FROM pages", null).use { c ->
                if (c.moveToFirst() && !c.isNull(0)) c.getInt(0) else 0
            }
            db.insert("pages", null, ContentValues().apply { put("page_id", minId - 1) })
            reloadInternal(db)
        }
    }

    fun addPageRight() = scope.launch {
        addPageRightAndAwait()
    }

    suspend fun addPageRightAndAwait(): Int = writeMutex.withLock {
        val db = dbHelper.writableDatabase
        val maxId = db.rawQuery("SELECT MAX(page_id) FROM pages", null).use { c ->
            if (c.moveToFirst() && !c.isNull(0)) c.getInt(0) else 0
        }
        val newPageId = maxId + 1
        db.insert("pages", null, ContentValues().apply { put("page_id", newPageId) })
        reloadInternal(db)
        newPageId
    }

    fun deletePage(pageId: Int) = scope.launch {
        val deletedWidgetIds = mutableListOf<Int>()
        var nextDefaultHomeId: Int? = null
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            val remainingPages = mutableListOf<Int>()
            db.rawQuery("SELECT page_id FROM pages ORDER BY page_id ASC", null).use { c ->
                while (c.moveToNext()) remainingPages.add(c.getInt(0))
            }
            if (remainingPages.size <= 1 || pageId !in remainingPages) return@withLock

            db.rawQuery(
                "SELECT app_widget_id FROM grid_items WHERE page_id = ? AND item_type = 'WIDGET' AND app_widget_id > 0",
                arrayOf(pageId.toString())
            ).use { c ->
                while (c.moveToNext()) deletedWidgetIds.add(c.getInt(0))
            }

            db.delete("pages", "page_id = ?", arrayOf(pageId.toString()))

            if (pageId == settingsRepository.settings.value.defaultHomePageId) {
                val after = remainingPages.filter { it != pageId }
                nextDefaultHomeId = if (0 in after) 0 else after.minByOrNull { kotlin.math.abs(it - pageId) }
            }
            reloadInternal(db)
        }
        nextDefaultHomeId?.let { fallbackId ->
            settingsRepository.update { it.copy(defaultHomePageId = fallbackId) }
        }
        deletedWidgetIds.forEach { widgetHost?.deleteId(it) }
    }

    suspend fun pinShortcutToHome(
        pageId: Int,
        pkg: String,
        cls: String,
        shortcutId: String,
        label: String,
        userSerial: Long = 0L
    ): HomePlacementResult = writeMutex.withLock {
        val db = dbHelper.writableDatabase
        val alreadyOnHome = db.rawQuery(
            """
            SELECT 1 FROM grid_items
            WHERE item_type = 'APP'
              AND pkg = ?
              AND shortcut_id = ?
              AND user_serial = ?
              AND id NOT IN (SELECT grid_item_id FROM shelf_items)
            LIMIT 1
            """.trimIndent(),
            arrayOf(pkg, shortcutId, userSerial.toString())
        ).use { it.moveToFirst() }
        if (alreadyOnHome) {
            return@withLock HomePlacementResult.ALREADY_PLACED
        }
        val curSettings = settingsRepository.settings.value
        val cols = curSettings.cols.coerceIn(4, 6)
        val rows = curSettings.rows.coerceIn(5, 7)
        if (!pageExists(db, pageId)) {
            return@withLock HomePlacementResult.PAGE_MISSING
        }
        val free = findFirstFreeCellLocked(db, pageId, 1, 1, cols, rows)
            ?: return@withLock HomePlacementResult.PAGE_FULL
        db.insert("grid_items", null, ContentValues().apply {
            put("page_id", pageId)
            put("item_type", "APP")
            put("col", free.first)
            put("row", free.second)
            put("title", label)
            put("pkg", pkg)
            put("cls", cls)
            put("user_serial", userSerial)
            put("shortcut_id", shortcutId)
        })
        reloadInternal(db)
        HomePlacementResult.PLACED
    }

    suspend fun pinShortcutToHomeAt(
        pageId: Int,
        col: Int,
        row: Int,
        pkg: String,
        cls: String,
        shortcutId: String,
        label: String,
        userSerial: Long = 0L
    ): HomePlacementResult = writeMutex.withLock {
        val db = dbHelper.writableDatabase
        val alreadyOnHome = db.rawQuery(
            """
            SELECT 1 FROM grid_items
            WHERE item_type = 'APP'
              AND pkg = ?
              AND shortcut_id = ?
              AND user_serial = ?
              AND id NOT IN (SELECT grid_item_id FROM shelf_items)
            LIMIT 1
            """.trimIndent(),
            arrayOf(pkg, shortcutId, userSerial.toString())
        ).use { it.moveToFirst() }
        if (alreadyOnHome) {
            return@withLock HomePlacementResult.ALREADY_PLACED
        }
        val curSettings = settingsRepository.settings.value
        val cols = curSettings.cols.coerceIn(4, 6)
        val rows = curSettings.rows.coerceIn(5, 7)
        if (!pageExists(db, pageId)) {
            return@withLock HomePlacementResult.PAGE_MISSING
        }
        val safeCol = col.coerceIn(0, cols - 1)
        val safeRow = row.coerceIn(0, rows - 1)
        val target = if (isAreaFreeLocked(db, pageId, safeCol, safeRow, 1, 1, cols, rows)) {
            safeCol to safeRow
        } else {
            findFirstFreeCellLocked(db, pageId, 1, 1, cols, rows)
                ?: return@withLock HomePlacementResult.PAGE_FULL
        }
        db.insert("grid_items", null, ContentValues().apply {
            put("page_id", pageId)
            put("item_type", "APP")
            put("col", target.first)
            put("row", target.second)
            put("col_span", 1)
            put("row_span", 1)
            put("title", label)
            put("pkg", pkg)
            put("cls", cls)
            put("user_serial", userSerial)
            put("shortcut_id", shortcutId)
        })
        reloadInternal(db)
        HomePlacementResult.PLACED
    }

    suspend fun pinShortcutToDock(
        slotIndex: Int,
        pkg: String,
        cls: String,
        shortcutId: String,
        label: String,
        userSerial: Long = 0L
    ): Boolean = writeMutex.withLock {
        val db = dbHelper.writableDatabase
        val maxDockCount = settingsRepository.settings.value.dockCount.coerceIn(3, 5)
        val newRow = DockRow(ComponentKey(pkg, cls, userSerial), shortcutId, label)
        var placed = false
        db.beginTransaction()
        try {
            val list = readDockRows(db)
                .filterNot {
                    it.key.packageName == pkg &&
                        it.key.userSerial == userSerial &&
                        it.shortcutId == shortcutId
                }
                .toMutableList()
            when {
                list.size < maxDockCount -> {
                    val insertIdx = if (slotIndex >= 0) slotIndex.coerceIn(0, list.size) else list.size
                    list.add(insertIdx, newRow)
                    placed = true
                }
                slotIndex >= 0 && list.isNotEmpty() -> {
                    list[slotIndex.coerceIn(0, list.lastIndex)] = newRow
                    placed = true
                }
            }
            if (placed) {
                writeDockRows(db, list)
                db.setTransactionSuccessful()
            }
        } finally {
            db.endTransaction()
        }
        if (placed) {
            reloadInternal(db)
        }
        placed
    }

    suspend fun addPinnedShortcutToShelf(
        shelfId: Long,
        pkg: String,
        cls: String,
        shortcutId: String,
        label: String,
        userSerial: Long = 0L,
        targetIndex: Int = -1
    ): Boolean = writeMutex.withLock {
        val db = dbHelper.writableDatabase
        var added = false
        db.beginTransaction()
        try {
            val shelfExists = db.rawQuery(
                "SELECT 1 FROM shelves WHERE id = ? LIMIT 1",
                arrayOf(shelfId.toString())
            ).use { it.moveToFirst() }
            if (!shelfExists) return@withLock false

            val existingIds = mutableListOf<Long>()
            var alreadyPresent = false
            db.rawQuery(
                """
                SELECT si.grid_item_id, gi.pkg, gi.user_serial, gi.shortcut_id
                FROM shelf_items si
                INNER JOIN grid_items gi ON gi.id = si.grid_item_id
                WHERE si.shelf_id = ?
                ORDER BY si.sort_order ASC, si.id ASC
                """.trimIndent(),
                arrayOf(shelfId.toString())
            ).use { c ->
                while (c.moveToNext()) {
                    existingIds.add(c.getLong(0))
                    if (c.getString(1) == pkg &&
                        c.getLong(2) == userSerial &&
                        c.getString(3) == shortcutId
                    ) {
                        alreadyPresent = true
                    }
                }
            }
            if (alreadyPresent) return@withLock false

            db.insertWithOnConflict(
                "pages",
                null,
                ContentValues().apply { put("page_id", 1) },
                SQLiteDatabase.CONFLICT_IGNORE
            )
            val insertPos = if (targetIndex >= 0) targetIndex.coerceIn(0, existingIds.size) else existingIds.size
            val gridItemId = db.insert("grid_items", null, ContentValues().apply {
                put("page_id", 1)
                put("item_type", "APP")
                put("col", insertPos % 5)
                put("row", 99)
                put("col_span", 1)
                put("row_span", 1)
                put("title", label)
                put("pkg", pkg)
                put("cls", cls)
                put("user_serial", userSerial)
                put("shortcut_id", shortcutId)
            })
            if (gridItemId > 0L) {
                existingIds.add(insertPos, gridItemId)
                db.delete("shelf_items", "shelf_id = ?", arrayOf(shelfId.toString()))
                existingIds.forEachIndexed { idx, gid ->
                    db.insert("shelf_items", null, ContentValues().apply {
                        put("shelf_id", shelfId)
                        put("grid_item_id", gid)
                        put("sort_order", idx)
                    })
                }
                ensureShelfPagesInternal(db)
                added = true
            }
            if (added) {
                db.setTransactionSuccessful()
            }
        } finally {
            db.endTransaction()
        }
        if (added) {
            reloadInternal(db)
        }
        added
    }

    fun placeAppOnFirstFreeCell(
        pageId: Int,
        app: AppEntry,
        onResult: (HomePlacementResult) -> Unit = {}
    ) = scope.launch {
        val result = writeMutex.withLock {
            val db = dbHelper.writableDatabase
            if (_placedKeys.value.contains(app.key)) {
                return@withLock HomePlacementResult.ALREADY_PLACED
            }
            val curSettings = settingsRepository.settings.value
            val cols = curSettings.cols.coerceIn(4, 6)
            val rows = curSettings.rows.coerceIn(5, 7)
            if (!pageExists(db, pageId)) {
                return@withLock HomePlacementResult.PAGE_MISSING
            }
            val free = findFirstFreeCellLocked(db, pageId, 1, 1, cols, rows)
                ?: return@withLock HomePlacementResult.PAGE_FULL
            db.insert("grid_items", null, ContentValues().apply {
                put("page_id", pageId); put("item_type", "APP"); put("col", free.first); put("row", free.second)
                put("title", app.label); put("pkg", app.key.packageName); put("cls", app.key.className)
                put("user_serial", app.key.userSerial)
            })
            reloadInternal(db)
            HomePlacementResult.PLACED
        }
        withContext(Dispatchers.Main) {
            onResult(result)
        }
    }

    fun moveItem(itemId: Long, targetPageId: Int, col: Int, row: Int) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            if (!pageExists(db, targetPageId)) return@withLock
            var colSpan = 1
            var rowSpan = 1
            db.rawQuery(
                "SELECT col_span, row_span FROM grid_items WHERE id = ?",
                arrayOf(itemId.toString())
            ).use { c ->
                if (!c.moveToFirst()) return@withLock
                colSpan = c.getInt(0).coerceAtLeast(1)
                rowSpan = c.getInt(1).coerceAtLeast(1)
            }
            val curSettings = settingsRepository.settings.value
            val cols = curSettings.cols.coerceIn(4, 6)
            val rows = curSettings.rows.coerceIn(5, 7)
            val safeCol = col.coerceIn(0, (cols - colSpan).coerceAtLeast(0))
            val safeRow = row.coerceIn(0, (rows - rowSpan).coerceAtLeast(0))
            if (!isAreaFreeLocked(db, targetPageId, safeCol, safeRow, colSpan, rowSpan, cols, rows, ignoreItemId = itemId)) {
                return@withLock
            }
            db.update("grid_items", ContentValues().apply {
                put("page_id", targetPageId); put("col", safeCol); put("row", safeRow)
            }, "id = ?", arrayOf(itemId.toString()))
            pruneEmptyPagesLocked(db)
            reloadInternal(db)
        }
    }

    fun createFolderFromShortcuts(sourceId: Long, targetId: Long, title: String = "Folder") = scope.launch {
        if (sourceId == targetId) return@launch
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            var srcEntry: FolderEntry? = null
            var dstPage = 0
            var dstCol = 0
            var dstRow = 0
            var dstEntry: FolderEntry? = null
            var targetShelfId: Long? = null
            var targetSortOrder = 0

            db.rawQuery(
                "SELECT pkg, cls, user_serial, shortcut_id, title FROM grid_items WHERE id = ? AND item_type = 'APP'",
                arrayOf(sourceId.toString())
            ).use { c ->
                if (c.moveToFirst()) {
                    val scId = c.getString(3)?.takeIf { it.isNotBlank() }
                    val label = c.getString(4)?.takeIf { it.isNotBlank() }
                    srcEntry = FolderEntry(
                        appKey = ComponentKey(c.getString(0), c.getString(1), c.getLong(2)),
                        shortcutId = scId,
                        shortcutLabel = if (scId != null) label else null
                    )
                }
            }
            db.rawQuery(
                "SELECT page_id, col, row, pkg, cls, user_serial, shortcut_id, title FROM grid_items WHERE id = ? AND item_type = 'APP'",
                arrayOf(targetId.toString())
            ).use { c ->
                if (c.moveToFirst()) {
                    dstPage = c.getInt(0); dstCol = c.getInt(1); dstRow = c.getInt(2)
                    val scId = c.getString(6)?.takeIf { it.isNotBlank() }
                    val label = c.getString(7)?.takeIf { it.isNotBlank() }
                    dstEntry = FolderEntry(
                        appKey = ComponentKey(c.getString(3), c.getString(4), c.getLong(5)),
                        shortcutId = scId,
                        shortcutLabel = if (scId != null) label else null
                    )
                }
            }
            db.rawQuery(
                "SELECT shelf_id, sort_order FROM shelf_items WHERE grid_item_id = ? LIMIT 1",
                arrayOf(targetId.toString())
            ).use { c ->
                if (c.moveToFirst()) {
                    targetShelfId = c.getLong(0)
                    targetSortOrder = c.getInt(1)
                }
            }
            val sEntry = srcEntry ?: return@withLock
            val dEntry = dstEntry ?: return@withLock

            db.beginTransaction()
            try {
                val fid = db.insert("grid_items", null, ContentValues().apply {
                    put("page_id", dstPage); put("item_type", "FOLDER")
                    put("col", dstCol); put("row", dstRow); put("title", title)
                })
                listOf(dEntry, sEntry).distinctBy { it.storageKey() }.forEachIndexed { idx, entry ->
                    db.insertWithOnConflict("folder_apps", null, ContentValues().apply {
                        put("folder_id", fid); put("sort_order", idx)
                        put("pkg", entry.appKey.packageName); put("cls", entry.appKey.className)
                        put("user_serial", entry.appKey.userSerial)
                        put("shortcut_id", entry.shortcutId.orEmpty())
                        if (entry.shortcutLabel != null) put("shortcut_label", entry.shortcutLabel)
                    }, SQLiteDatabase.CONFLICT_IGNORE)
                }
                db.delete("grid_items", "id IN (?, ?)", arrayOf(sourceId.toString(), targetId.toString()))
                if (targetShelfId != null) {
                    db.insert("shelf_items", null, ContentValues().apply {
                        put("shelf_id", targetShelfId)
                        put("grid_item_id", fid)
                        put("sort_order", targetSortOrder)
                    })
                }
                ensureShelfPagesInternal(db)
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    fun addAppToFolder(
        folderId: Long,
        appKey: ComponentKey,
        removeSourceItemId: Long? = null,
        shortcutId: String? = null,
        shortcutLabel: String? = null
    ) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            val folderExists = db.rawQuery(
                "SELECT 1 FROM grid_items WHERE id = ? AND item_type = 'FOLDER'",
                arrayOf(folderId.toString())
            ).use { it.moveToFirst() }
            if (!folderExists) return@withLock

            db.beginTransaction()
            try {
                val nextOrder = db.rawQuery(
                    "SELECT COALESCE(MAX(sort_order), -1) + 1 FROM folder_apps WHERE folder_id = ?",
                    arrayOf(folderId.toString())
                ).use { if (it.moveToFirst()) it.getInt(0) else 0 }
                db.insertWithOnConflict("folder_apps", null, ContentValues().apply {
                    put("folder_id", folderId); put("sort_order", nextOrder)
                    put("pkg", appKey.packageName); put("cls", appKey.className)
                    put("user_serial", appKey.userSerial)
                    put("shortcut_id", shortcutId.orEmpty())
                    if (shortcutLabel != null) put("shortcut_label", shortcutLabel)
                }, SQLiteDatabase.CONFLICT_IGNORE)
                if (removeSourceItemId != null) {
                    db.delete("grid_items", "id = ?", arrayOf(removeSourceItemId.toString()))
                }
                ensureShelfPagesInternal(db)
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    suspend fun addPinnedShortcutToFolder(
        folderId: Long,
        pkg: String,
        cls: String,
        shortcutId: String,
        label: String,
        userSerial: Long
    ): Boolean = writeMutex.withLock {
        val db = dbHelper.writableDatabase
        val folderExists = db.rawQuery(
            "SELECT 1 FROM grid_items WHERE id = ? AND item_type = 'FOLDER'",
            arrayOf(folderId.toString())
        ).use { it.moveToFirst() }
        if (!folderExists) return@withLock false

        var inserted = false
        db.beginTransaction()
        try {
            val dup = db.rawQuery(
                "SELECT 1 FROM folder_apps WHERE folder_id = ? AND pkg = ? AND cls = ? AND user_serial = ? AND shortcut_id = ? LIMIT 1",
                arrayOf(folderId.toString(), pkg, cls, userSerial.toString(), shortcutId)
            ).use { it.moveToFirst() }
            if (!dup) {
                val nextOrder = db.rawQuery(
                    "SELECT COALESCE(MAX(sort_order), -1) + 1 FROM folder_apps WHERE folder_id = ?",
                    arrayOf(folderId.toString())
                ).use { if (it.moveToFirst()) it.getInt(0) else 0 }
                val rowId = db.insertWithOnConflict("folder_apps", null, ContentValues().apply {
                    put("folder_id", folderId); put("sort_order", nextOrder)
                    put("pkg", pkg); put("cls", cls); put("user_serial", userSerial)
                    put("shortcut_id", shortcutId); put("shortcut_label", label)
                }, SQLiteDatabase.CONFLICT_IGNORE)
                inserted = rowId != -1L
            }
            if (inserted) db.setTransactionSuccessful()
        } finally {
            db.endTransaction()
        }
        if (inserted) reloadInternal(db)
        inserted
    }

    suspend fun createFolderFromPinnedShortcutAndHomeItem(
        targetItemId: Long,
        pkg: String,
        cls: String,
        shortcutId: String,
        label: String,
        userSerial: Long,
        title: String = "Folder"
    ): Boolean = writeMutex.withLock {
        val db = dbHelper.writableDatabase
        var dstPage = 0
        var dstCol = 0
        var dstRow = 0
        var dstEntry: FolderEntry? = null
        var targetShelfId: Long? = null
        var targetSortOrder = 0

        db.rawQuery(
            "SELECT page_id, col, row, pkg, cls, user_serial, shortcut_id, title FROM grid_items WHERE id = ? AND item_type = 'APP'",
            arrayOf(targetItemId.toString())
        ).use { c ->
            if (c.moveToFirst()) {
                dstPage = c.getInt(0); dstCol = c.getInt(1); dstRow = c.getInt(2)
                val scId = c.getString(6)?.takeIf { it.isNotBlank() }
                val tLabel = c.getString(7)?.takeIf { it.isNotBlank() }
                dstEntry = FolderEntry(
                    appKey = ComponentKey(c.getString(3), c.getString(4), c.getLong(5)),
                    shortcutId = scId,
                    shortcutLabel = if (scId != null) tLabel else null
                )
            }
        }
        val dEntry = dstEntry ?: return@withLock false
        db.rawQuery(
            "SELECT shelf_id, sort_order FROM shelf_items WHERE grid_item_id = ? LIMIT 1",
            arrayOf(targetItemId.toString())
        ).use { c ->
            if (c.moveToFirst()) {
                targetShelfId = c.getLong(0)
                targetSortOrder = c.getInt(1)
            }
        }
        val scEntry = FolderEntry(ComponentKey(pkg, cls, userSerial), shortcutId, label)
        db.beginTransaction()
        try {
            val fid = db.insert("grid_items", null, ContentValues().apply {
                put("page_id", dstPage); put("item_type", "FOLDER")
                put("col", dstCol); put("row", dstRow); put("title", title)
            })
            listOf(dEntry, scEntry).distinctBy { it.storageKey() }.forEachIndexed { idx, entry ->
                db.insertWithOnConflict("folder_apps", null, ContentValues().apply {
                    put("folder_id", fid); put("sort_order", idx)
                    put("pkg", entry.appKey.packageName); put("cls", entry.appKey.className)
                    put("user_serial", entry.appKey.userSerial)
                    put("shortcut_id", entry.shortcutId.orEmpty())
                    if (entry.shortcutLabel != null) put("shortcut_label", entry.shortcutLabel)
                }, SQLiteDatabase.CONFLICT_IGNORE)
            }
            db.delete("grid_items", "id = ?", arrayOf(targetItemId.toString()))
            if (targetShelfId != null) {
                db.insert("shelf_items", null, ContentValues().apply {
                    put("shelf_id", targetShelfId)
                    put("grid_item_id", fid)
                    put("sort_order", targetSortOrder)
                })
            }
            ensureShelfPagesInternal(db)
            db.setTransactionSuccessful()
        } finally {
            db.endTransaction()
        }
        reloadInternal(db)
        true
    }

    suspend fun addDrawerAppToFolder(
        folderId: Long,
        app: AppEntry
    ): Boolean = writeMutex.withLock {
        val db = dbHelper.writableDatabase
        val folderExists = db.rawQuery(
            "SELECT 1 FROM grid_items WHERE id = ? AND item_type = 'FOLDER'",
            arrayOf(folderId.toString())
        ).use { it.moveToFirst() }
        if (!folderExists) return@withLock false

        var inserted = false
        db.beginTransaction()
        try {
            val dup = db.rawQuery(
                "SELECT 1 FROM folder_apps WHERE folder_id = ? AND pkg = ? AND cls = ? AND user_serial = ? AND shortcut_id = '' LIMIT 1",
                arrayOf(folderId.toString(), app.key.packageName, app.key.className, app.key.userSerial.toString())
            ).use { it.moveToFirst() }
            if (!dup) {
                val nextOrder = db.rawQuery(
                    "SELECT COALESCE(MAX(sort_order), -1) + 1 FROM folder_apps WHERE folder_id = ?",
                    arrayOf(folderId.toString())
                ).use { if (it.moveToFirst()) it.getInt(0) else 0 }
                val rowId = db.insertWithOnConflict("folder_apps", null, ContentValues().apply {
                    put("folder_id", folderId); put("sort_order", nextOrder)
                    put("pkg", app.key.packageName); put("cls", app.key.className)
                    put("user_serial", app.key.userSerial)
                    put("shortcut_id", "")
                }, SQLiteDatabase.CONFLICT_IGNORE)
                inserted = rowId != -1L
            }
            if (inserted) {
                ensureShelfPagesInternal(db)
                db.setTransactionSuccessful()
            }
        } finally {
            db.endTransaction()
        }
        if (inserted) reloadInternal(db)
        inserted
    }

    suspend fun createFolderFromDrawerAppAndHomeItem(
        targetItemId: Long,
        app: AppEntry,
        title: String = "Folder"
    ): Boolean = writeMutex.withLock {
        val db = dbHelper.writableDatabase
        var dstPage = 0
        var dstCol = 0
        var dstRow = 0
        var dstEntry: FolderEntry? = null
        var targetShelfId: Long? = null
        var targetSortOrder = 0

        db.rawQuery(
            "SELECT page_id, col, row, pkg, cls, user_serial, shortcut_id, title FROM grid_items WHERE id = ? AND item_type = 'APP'",
            arrayOf(targetItemId.toString())
        ).use { c ->
            if (c.moveToFirst()) {
                dstPage = c.getInt(0); dstCol = c.getInt(1); dstRow = c.getInt(2)
                val scId = c.getString(6)?.takeIf { it.isNotBlank() }
                val tLabel = c.getString(7)?.takeIf { it.isNotBlank() }
                dstEntry = FolderEntry(
                    appKey = ComponentKey(c.getString(3), c.getString(4), c.getLong(5)),
                    shortcutId = scId,
                    shortcutLabel = if (scId != null) tLabel else null
                )
            }
        }
        val dEntry = dstEntry ?: return@withLock false
        db.rawQuery(
            "SELECT shelf_id, sort_order FROM shelf_items WHERE grid_item_id = ? LIMIT 1",
            arrayOf(targetItemId.toString())
        ).use { c ->
            if (c.moveToFirst()) {
                targetShelfId = c.getLong(0)
                targetSortOrder = c.getInt(1)
            }
        }
        val newEntry = FolderEntry(appKey = app.key, shortcutId = null, shortcutLabel = null)
        db.beginTransaction()
        try {
            val fid = db.insert("grid_items", null, ContentValues().apply {
                put("page_id", dstPage); put("item_type", "FOLDER")
                put("col", dstCol); put("row", dstRow); put("title", title)
            })
            listOf(dEntry, newEntry).distinctBy { it.storageKey() }.forEachIndexed { idx, entry ->
                db.insertWithOnConflict("folder_apps", null, ContentValues().apply {
                    put("folder_id", fid); put("sort_order", idx)
                    put("pkg", entry.appKey.packageName); put("cls", entry.appKey.className)
                    put("user_serial", entry.appKey.userSerial)
                    put("shortcut_id", entry.shortcutId.orEmpty())
                    if (entry.shortcutLabel != null) put("shortcut_label", entry.shortcutLabel)
                }, SQLiteDatabase.CONFLICT_IGNORE)
            }
            db.delete("grid_items", "id = ?", arrayOf(targetItemId.toString()))
            if (targetShelfId != null) {
                db.insert("shelf_items", null, ContentValues().apply {
                    put("shelf_id", targetShelfId)
                    put("grid_item_id", fid)
                    put("sort_order", targetSortOrder)
                })
            }
            ensureShelfPagesInternal(db)
            db.setTransactionSuccessful()
        } finally {
            db.endTransaction()
        }
        reloadInternal(db)
        true
    }

    suspend fun addDrawerAppToShelf(
        shelfId: Long,
        app: AppEntry,
        targetIndex: Int
    ): Boolean = writeMutex.withLock {
        val db = dbHelper.writableDatabase
        val shelfExists = db.rawQuery(
            "SELECT 1 FROM shelves WHERE id = ?",
            arrayOf(shelfId.toString())
        ).use { it.moveToFirst() }
        if (!shelfExists) return@withLock false

        var inserted = false
        db.beginTransaction()
        try {
            val dup = db.rawQuery(
                """
                SELECT 1
                FROM shelf_items si
                INNER JOIN grid_items gi ON gi.id = si.grid_item_id
                WHERE si.shelf_id = ? AND gi.pkg = ? AND gi.cls = ? AND gi.user_serial = ? AND (gi.shortcut_id IS NULL OR gi.shortcut_id = '')
                LIMIT 1
                """.trimIndent(),
                arrayOf(shelfId.toString(), app.key.packageName, app.key.className, app.key.userSerial.toString())
            ).use { it.moveToFirst() }
            if (!dup) {
                val orderedIds = mutableListOf<Long>()
                db.rawQuery(
                    "SELECT grid_item_id FROM shelf_items WHERE shelf_id = ? ORDER BY sort_order ASC",
                    arrayOf(shelfId.toString())
                ).use { c ->
                    while (c.moveToNext()) orderedIds.add(c.getLong(0))
                }
                val safeIdx = targetIndex.coerceIn(0, orderedIds.size)
                val gridItemId = db.insert("grid_items", null, ContentValues().apply {
                    put("page_id", 1)
                    put("item_type", "APP")
                    put("col", safeIdx % 5)
                    put("row", 99)
                    put("col_span", 1)
                    put("row_span", 1)
                    put("title", app.label)
                    put("pkg", app.key.packageName)
                    put("cls", app.key.className)
                    put("user_serial", app.key.userSerial)
                })
                if (gridItemId > 0L) {
                    orderedIds.add(safeIdx, gridItemId)
                    db.delete("shelf_items", "shelf_id = ?", arrayOf(shelfId.toString()))
                    orderedIds.forEachIndexed { idx, gid ->
                        db.insert("shelf_items", null, ContentValues().apply {
                            put("shelf_id", shelfId)
                            put("grid_item_id", gid)
                            put("sort_order", idx)
                        })
                    }
                    inserted = true
                }
            }
            if (inserted) {
                ensureShelfPagesInternal(db)
                db.setTransactionSuccessful()
            }
        } finally {
            db.endTransaction()
        }
        if (inserted) reloadInternal(db)
        inserted
    }

    suspend fun placeAppAtCell(
        pageId: Int,
        col: Int,
        row: Int,
        app: AppEntry
    ): Boolean = writeMutex.withLock {
        val db = dbHelper.writableDatabase
        if (!pageExists(db, pageId)) return@withLock false
        val curSettings = settingsRepository.settings.value
        val cols = curSettings.cols.coerceIn(4, 6)
        val rows = curSettings.rows.coerceIn(5, 7)
        val safeCol = col.coerceIn(0, cols - 1)
        val safeRow = row.coerceIn(0, rows - 1)
        if (!isAreaFreeLocked(db, pageId, safeCol, safeRow, 1, 1, cols, rows)) {
            return@withLock false
        }
        val rowId = db.insert("grid_items", null, ContentValues().apply {
            put("page_id", pageId); put("item_type", "APP"); put("col", safeCol); put("row", safeRow)
            put("title", app.label); put("pkg", app.key.packageName); put("cls", app.key.className)
            put("user_serial", app.key.userSerial)
        })
        if (rowId > 0L) {
            reloadInternal(db)
            true
        } else {
            false
        }
    }

    suspend fun addDrawerAppToDock(
        app: AppEntry,
        targetSlot: Int,
        maxDockCount: Int
    ): Boolean = writeMutex.withLock {
        val db = dbHelper.writableDatabase
        var updated = false
        db.beginTransaction()
        try {
            val list = readDockRows(db).toMutableList()
            val dup = list.any { it.key == app.key && it.shortcutId.isNullOrBlank() }
            if (!dup) {
                val safeMax = maxDockCount.coerceAtLeast(1)
                val row = DockRow(key = app.key, shortcutId = null, shortcutLabel = null)
                if (list.size < safeMax) {
                    list.add(targetSlot.coerceIn(0, list.size), row)
                } else {
                    val idx = targetSlot.coerceIn(0, list.lastIndex)
                    list[idx] = row
                }
                writeDockRows(db, list)
                updated = true
            }
            if (updated) db.setTransactionSuccessful()
        } finally {
            db.endTransaction()
        }
        if (updated) reloadInternal(db)
        updated
    }

    private fun deleteFolderEntryAndPruneIfEmpty(db: SQLiteDatabase, folderId: Long, entry: FolderEntry) {
        db.delete(
            "folder_apps",
            "folder_id = ? AND pkg = ? AND cls = ? AND user_serial = ? AND shortcut_id = ?",
            arrayOf(
                folderId.toString(),
                entry.appKey.packageName,
                entry.appKey.className,
                entry.appKey.userSerial.toString(),
                entry.shortcutId.orEmpty()
            )
        )
        val remaining = db.rawQuery("SELECT COUNT(*) FROM folder_apps WHERE folder_id = ?", arrayOf(folderId.toString())).use {
            if (it.moveToFirst()) it.getInt(0) else 0
        }
        if (remaining == 0) {
            db.delete("grid_items", "id = ?", arrayOf(folderId.toString()))
        }
    }

    fun removeAppFromFolder(folderId: Long, entry: FolderEntry) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            db.beginTransaction()
            try {
                deleteFolderEntryAndPruneIfEmpty(db, folderId, entry)
                ensureShelfPagesInternal(db)
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    fun ejectFolderEntryToHome(
        folderId: Long,
        entry: FolderEntry,
        label: String,
        pageId: Int,
        col: Int,
        row: Int
    ) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            val curSettings = settingsRepository.settings.value
            val cols = curSettings.cols.coerceIn(4, 6)
            val rows = curSettings.rows.coerceIn(5, 7)
            if (!pageExists(db, pageId)) return@withLock
            val safeCol = col.coerceIn(0, cols - 1)
            val safeRow = row.coerceIn(0, rows - 1)
            if (!isAreaFreeLocked(db, pageId, safeCol, safeRow, 1, 1, cols, rows)) return@withLock

            db.beginTransaction()
            try {
                deleteFolderEntryAndPruneIfEmpty(db, folderId, entry)
                db.insert("grid_items", null, ContentValues().apply {
                    put("page_id", pageId); put("item_type", "APP"); put("col", safeCol); put("row", safeRow)
                    put("title", entry.shortcutLabel ?: label)
                    put("pkg", entry.appKey.packageName); put("cls", entry.appKey.className)
                    put("user_serial", entry.appKey.userSerial)
                    if (entry.shortcutId != null) put("shortcut_id", entry.shortcutId)
                })
                ensureShelfPagesInternal(db)
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    fun ejectFolderEntryToShelf(
        folderId: Long,
        entry: FolderEntry,
        label: String,
        targetShelfId: Long,
        targetIndex: Int
    ) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            val shelfExists = db.rawQuery(
                "SELECT 1 FROM shelves WHERE id = ? LIMIT 1",
                arrayOf(targetShelfId.toString())
            ).use { it.moveToFirst() }
            if (!shelfExists) return@withLock

            db.beginTransaction()
            try {
                deleteFolderEntryAndPruneIfEmpty(db, folderId, entry)
                db.insertWithOnConflict(
                    "pages", null, ContentValues().apply { put("page_id", 1) }, SQLiteDatabase.CONFLICT_IGNORE
                )
                val targetList = mutableListOf<Long>()
                db.rawQuery(
                    "SELECT grid_item_id FROM shelf_items WHERE shelf_id = ? ORDER BY sort_order ASC, id ASC",
                    arrayOf(targetShelfId.toString())
                ).use { c ->
                    while (c.moveToNext()) targetList.add(c.getLong(0))
                }
                val safeIdx = targetIndex.coerceIn(0, targetList.size)
                val newItemId = db.insert("grid_items", null, ContentValues().apply {
                    put("page_id", 1); put("item_type", "APP")
                    put("col", safeIdx % 5); put("row", 99)
                    put("col_span", 1); put("row_span", 1)
                    put("title", entry.shortcutLabel ?: label)
                    put("pkg", entry.appKey.packageName); put("cls", entry.appKey.className)
                    put("user_serial", entry.appKey.userSerial)
                    if (entry.shortcutId != null) put("shortcut_id", entry.shortcutId)
                })
                if (newItemId > 0L) {
                    targetList.add(safeIdx, newItemId)
                    db.delete("shelf_items", "shelf_id = ?", arrayOf(targetShelfId.toString()))
                    targetList.forEachIndexed { idx, gid ->
                        db.insert("shelf_items", null, ContentValues().apply {
                            put("shelf_id", targetShelfId)
                            put("grid_item_id", gid)
                            put("sort_order", idx)
                        })
                    }
                }
                ensureShelfPagesInternal(db)
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    fun ejectFolderEntryToDock(
        folderId: Long,
        entry: FolderEntry,
        label: String,
        targetSlot: Int,
        maxDockCount: Int
    ) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            val cap = maxDockCount.coerceIn(1, 5)
            db.beginTransaction()
            try {
                val list = readDockRows(db).toMutableList()
                val newRow = DockRow(
                    key = entry.appKey,
                    shortcutId = entry.shortcutId,
                    shortcutLabel = entry.shortcutLabel ?: if (entry.shortcutId != null) label else null
                )
                deleteFolderEntryAndPruneIfEmpty(db, folderId, entry)
                if (list.size >= cap) {
                    val replaceIdx = targetSlot.coerceIn(0, list.lastIndex)
                    val displaced = list.set(replaceIdx, newRow)
                    // Put displaced dock item back into source folder if it still exists
                    val folderStillExists = db.rawQuery(
                        "SELECT 1 FROM grid_items WHERE id = ? AND item_type = 'FOLDER'",
                        arrayOf(folderId.toString())
                    ).use { it.moveToFirst() }
                    if (folderStillExists) {
                        val nextOrder = db.rawQuery(
                            "SELECT COALESCE(MAX(sort_order), -1) + 1 FROM folder_apps WHERE folder_id = ?",
                            arrayOf(folderId.toString())
                        ).use { if (it.moveToFirst()) it.getInt(0) else 0 }
                        db.insertWithOnConflict("folder_apps", null, ContentValues().apply {
                            put("folder_id", folderId); put("sort_order", nextOrder)
                            put("pkg", displaced.key.packageName); put("cls", displaced.key.className)
                            put("user_serial", displaced.key.userSerial)
                            put("shortcut_id", displaced.shortcutId.orEmpty())
                            if (displaced.shortcutLabel != null) put("shortcut_label", displaced.shortcutLabel)
                        }, SQLiteDatabase.CONFLICT_IGNORE)
                    } else {
                        // Folder became empty — recreate single item? Instead place displaced on page 0 first free cell
                        val curSettings = settingsRepository.settings.value
                        val free = findFirstFreeCellLocked(db, 0, 1, 1, curSettings.cols.coerceIn(4, 6), curSettings.rows.coerceIn(5, 7))
                        if (free != null) {
                            db.insert("grid_items", null, ContentValues().apply {
                                put("page_id", 0); put("item_type", "APP"); put("col", free.first); put("row", free.second)
                                put("title", displaced.shortcutLabel ?: displaced.key.className.substringAfterLast('.'))
                                put("pkg", displaced.key.packageName); put("cls", displaced.key.className)
                                put("user_serial", displaced.key.userSerial)
                                if (displaced.shortcutId != null) put("shortcut_id", displaced.shortcutId)
                            })
                        }
                    }
                } else {
                    val insertIdx = targetSlot.coerceIn(0, list.size)
                    list.add(insertIdx, newRow)
                }
                writeDockRows(db, list)
                ensureShelfPagesInternal(db)
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    fun moveFolderEntryToFolder(
        sourceFolderId: Long,
        targetFolderId: Long,
        entry: FolderEntry,
        label: String
    ) = scope.launch {
        if (sourceFolderId == targetFolderId) return@launch
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            val targetExists = db.rawQuery(
                "SELECT 1 FROM grid_items WHERE id = ? AND item_type = 'FOLDER'",
                arrayOf(targetFolderId.toString())
            ).use { it.moveToFirst() }
            if (!targetExists) return@withLock

            db.beginTransaction()
            try {
                deleteFolderEntryAndPruneIfEmpty(db, sourceFolderId, entry)
                val nextOrder = db.rawQuery(
                    "SELECT COALESCE(MAX(sort_order), -1) + 1 FROM folder_apps WHERE folder_id = ?",
                    arrayOf(targetFolderId.toString())
                ).use { if (it.moveToFirst()) it.getInt(0) else 0 }
                db.insertWithOnConflict("folder_apps", null, ContentValues().apply {
                    put("folder_id", targetFolderId); put("sort_order", nextOrder)
                    put("pkg", entry.appKey.packageName); put("cls", entry.appKey.className)
                    put("user_serial", entry.appKey.userSerial)
                    put("shortcut_id", entry.shortcutId.orEmpty())
                    val scLabel = entry.shortcutLabel ?: if (entry.shortcutId != null) label else null
                    if (scLabel != null) put("shortcut_label", scLabel)
                }, SQLiteDatabase.CONFLICT_IGNORE)
                ensureShelfPagesInternal(db)
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    fun createFolderFromEjectedEntryAndHomeItem(
        sourceFolderId: Long,
        targetItemId: Long,
        entry: FolderEntry,
        label: String,
        title: String = "Folder"
    ) = scope.launch {
        if (sourceFolderId == targetItemId) return@launch
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            var dstPage = 0
            var dstCol = 0
            var dstRow = 0
            var dstEntry: FolderEntry? = null
            var targetShelfId: Long? = null
            var targetSortOrder = 0
            db.rawQuery(
                "SELECT page_id, col, row, pkg, cls, user_serial, shortcut_id, title FROM grid_items WHERE id = ? AND item_type = 'APP'",
                arrayOf(targetItemId.toString())
            ).use { c ->
                if (c.moveToFirst()) {
                    dstPage = c.getInt(0); dstCol = c.getInt(1); dstRow = c.getInt(2)
                    val scId = c.getString(6)?.takeIf { it.isNotBlank() }
                    val tLabel = c.getString(7)?.takeIf { it.isNotBlank() }
                    dstEntry = FolderEntry(
                        appKey = ComponentKey(c.getString(3), c.getString(4), c.getLong(5)),
                        shortcutId = scId,
                        shortcutLabel = if (scId != null) tLabel else null
                    )
                }
            }
            val dEntry = dstEntry ?: return@withLock
            db.rawQuery(
                "SELECT shelf_id, sort_order FROM shelf_items WHERE grid_item_id = ? LIMIT 1",
                arrayOf(targetItemId.toString())
            ).use { c ->
                if (c.moveToFirst()) {
                    targetShelfId = c.getLong(0)
                    targetSortOrder = c.getInt(1)
                }
            }
            val sEntry = if (entry.shortcutId != null && entry.shortcutLabel == null) {
                entry.copy(shortcutLabel = label)
            } else entry

            db.beginTransaction()
            try {
                deleteFolderEntryAndPruneIfEmpty(db, sourceFolderId, entry)
                val fid = db.insert("grid_items", null, ContentValues().apply {
                    put("page_id", dstPage); put("item_type", "FOLDER")
                    put("col", dstCol); put("row", dstRow); put("title", title)
                })
                listOf(dEntry, sEntry).distinctBy { it.storageKey() }.forEachIndexed { idx, fe ->
                    db.insertWithOnConflict("folder_apps", null, ContentValues().apply {
                        put("folder_id", fid); put("sort_order", idx)
                        put("pkg", fe.appKey.packageName); put("cls", fe.appKey.className)
                        put("user_serial", fe.appKey.userSerial)
                        put("shortcut_id", fe.shortcutId.orEmpty())
                        if (fe.shortcutLabel != null) put("shortcut_label", fe.shortcutLabel)
                    }, SQLiteDatabase.CONFLICT_IGNORE)
                }
                db.delete("grid_items", "id = ?", arrayOf(targetItemId.toString()))
                if (targetShelfId != null) {
                    db.insert("shelf_items", null, ContentValues().apply {
                        put("shelf_id", targetShelfId)
                        put("grid_item_id", fid)
                        put("sort_order", targetSortOrder)
                    })
                }
                ensureShelfPagesInternal(db)
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    fun renameFolder(folderId: Long, newTitle: String) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            db.update("grid_items", ContentValues().apply { put("title", newTitle) }, "id = ?", arrayOf(folderId.toString()))
            reloadInternal(db)
        }
    }

    fun reorderFolderApps(folderId: Long, orderedEntries: List<FolderEntry>) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            db.beginTransaction()
            try {
                orderedEntries.forEachIndexed { index, entry ->
                    db.update(
                        "folder_apps",
                        ContentValues().apply { put("sort_order", index) },
                        "folder_id = ? AND pkg = ? AND cls = ? AND user_serial = ? AND shortcut_id = ?",
                        arrayOf(
                            folderId.toString(),
                            entry.appKey.packageName,
                            entry.appKey.className,
                            entry.appKey.userSerial.toString(),
                            entry.shortcutId.orEmpty()
                        )
                    )
                }
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    fun removeItemFromHome(itemId: Long) = scope.launch {
        var deletedWidgetId = -1
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            db.rawQuery(
                "SELECT app_widget_id FROM grid_items WHERE id = ? AND item_type = 'WIDGET'",
                arrayOf(itemId.toString())
            ).use { c ->
                if (c.moveToFirst()) deletedWidgetId = c.getInt(0)
            }
            db.delete("grid_items", "id = ?", arrayOf(itemId.toString()))
            pruneEmptyPagesLocked(db)
            reloadInternal(db)
        }
        if (deletedWidgetId > 0) {
            widgetHost?.deleteId(deletedWidgetId)
        }
    }

    fun addWidgetItem(
        pageId: Int,
        col: Int,
        row: Int,
        colSpan: Int,
        rowSpan: Int,
        appWidgetId: Int,
        providerPackage: String,
        providerClass: String,
        label: String
    ) = scope.launch {
        var rejected = false
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            val curSettings = settingsRepository.settings.value
            val cols = curSettings.cols.coerceIn(4, 6)
            val rows = curSettings.rows.coerceIn(5, 7)
            val safeColSpan = colSpan.coerceIn(1, cols)
            val safeRowSpan = rowSpan.coerceIn(1, rows)

            if (!pageExists(db, pageId)) {
                rejected = true
                return@withLock
            }

            val reqCol = col.coerceIn(0, (cols - safeColSpan).coerceAtLeast(0))
            val reqRow = row.coerceIn(0, (rows - safeRowSpan).coerceAtLeast(0))
            val resolvedSlot = if (pageId == -1) {
                val maxRow = db.rawQuery(
                    "SELECT COALESCE(MAX(row), -1) FROM grid_items WHERE page_id = -1 AND item_type = 'WIDGET'",
                    null
                ).use { c -> if (c.moveToFirst()) c.getInt(0) else -1 }
                0 to (maxRow + 1)
            } else if (isAreaFreeLocked(db, pageId, reqCol, reqRow, safeColSpan, safeRowSpan, cols, rows)) {
                reqCol to reqRow
            } else {
                findFirstFreeCellLocked(db, pageId, safeColSpan, safeRowSpan, cols, rows)
            }

            if (resolvedSlot == null) {
                rejected = true
                return@withLock
            }

            db.insert("grid_items", null, ContentValues().apply {
                put("page_id", pageId); put("item_type", "WIDGET")
                put("col", resolvedSlot.first); put("row", resolvedSlot.second)
                put("col_span", safeColSpan); put("row_span", safeRowSpan)
                put("title", label); put("pkg", providerPackage); put("cls", providerClass)
                put("app_widget_id", appWidgetId)
            })
            reloadInternal(db)
        }
        if (rejected && appWidgetId > 0) {
            widgetHost?.deleteId(appWidgetId)
        }
    }

    fun bindPlaceholderWidget(itemId: Long, newAppWidgetId: Int) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            db.update(
                "grid_items",
                ContentValues().apply { put("app_widget_id", newAppWidgetId) },
                "id = ?",
                arrayOf(itemId.toString())
            )
            reloadInternal(db)
        }
    }

    fun reorderSidebarWidgets(orderedIds: List<Long>) = scope.launch {
        if (orderedIds.isEmpty()) return@launch
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            db.beginTransaction()
            try {
                orderedIds.forEachIndexed { idx, id ->
                    db.update(
                        "grid_items",
                        ContentValues().apply { put("row", idx) },
                        "id = ? AND page_id = -1 AND item_type = 'WIDGET'",
                        arrayOf(id.toString())
                    )
                }
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    fun updateWidgetBounds(itemId: Long, col: Int, row: Int, colSpan: Int, rowSpan: Int) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            var pageId = 0
            db.rawQuery("SELECT page_id FROM grid_items WHERE id = ?", arrayOf(itemId.toString())).use { c ->
                if (!c.moveToFirst()) return@withLock
                pageId = c.getInt(0)
            }
            val curSettings = settingsRepository.settings.value
            val cols = curSettings.cols.coerceIn(4, 6)
            val rows = curSettings.rows.coerceIn(5, 7)
            val safeColSpan = colSpan.coerceIn(1, cols)
            val safeRowSpan = rowSpan.coerceIn(1, rows)
            val safeCol = col.coerceIn(0, (cols - safeColSpan).coerceAtLeast(0))
            val safeRow = row.coerceIn(0, (rows - safeRowSpan).coerceAtLeast(0))
            if (!isAreaFreeLocked(db, pageId, safeCol, safeRow, safeColSpan, safeRowSpan, cols, rows, ignoreItemId = itemId)) {
                return@withLock
            }
            db.update("grid_items", ContentValues().apply {
                put("col", safeCol); put("row", safeRow); put("col_span", safeColSpan); put("row_span", safeRowSpan)
            }, "id = ?", arrayOf(itemId.toString()))
            reloadInternal(db)
        }
    }

    fun removeDockSlot(slotIndex: Int) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            db.beginTransaction()
            try {
                db.delete("dock_items", "slot_index = ?", arrayOf(slotIndex.toString()))
                val remaining = readDockRows(db)
                writeDockRows(db, remaining)
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    fun reorderDock(fromSlot: Int, toSlot: Int) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            db.beginTransaction()
            try {
                val list = readDockRows(db).toMutableList()
                val fromIdx = fromSlot.coerceIn(0, (list.size - 1).coerceAtLeast(0))
                val toIdx = toSlot.coerceIn(0, (list.size - 1).coerceAtLeast(0))
                if (list.isNotEmpty() && fromIdx != toIdx) {
                    val item = list.removeAt(fromIdx)
                    list.add(toIdx, item)
                    writeDockRows(db, list)
                }
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    fun moveShortcutToDock(shortcutId: Long, targetSlot: Int, maxDockCount: Int) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            db.beginTransaction()
            try {
                var srcPageId = 0
                var srcCol = 0
                var srcRow = 0
                var srcTitle = ""
                var srcKey: ComponentKey? = null
                var srcShortcutId: String? = null
                db.rawQuery(
                    "SELECT page_id, col, row, title, pkg, cls, user_serial, shortcut_id FROM grid_items WHERE id = ? AND item_type = 'APP'",
                    arrayOf(shortcutId.toString())
                ).use { c ->
                    if (c.moveToFirst()) {
                        srcPageId = c.getInt(0)
                        srcCol = c.getInt(1)
                        srcRow = c.getInt(2)
                        srcTitle = c.getString(3) ?: ""
                        srcKey = ComponentKey(c.getString(4), c.getString(5), c.getLong(6))
                        srcShortcutId = c.getString(7)?.takeIf { it.isNotBlank() }
                    }
                }
                val newKey = srcKey ?: return@withLock

                var sourceShelfId: Long? = null
                var sourceShelfSortOrder = 0
                db.rawQuery(
                    "SELECT shelf_id, sort_order FROM shelf_items WHERE grid_item_id = ? LIMIT 1",
                    arrayOf(shortcutId.toString())
                ).use { c ->
                    if (c.moveToFirst()) {
                        sourceShelfId = c.getLong(0)
                        sourceShelfSortOrder = c.getInt(1)
                    }
                }

                val newRow = DockRow(
                    key = newKey,
                    shortcutId = srcShortcutId,
                    shortcutLabel = if (srcShortcutId != null) srcTitle.ifBlank { null } else null
                )
                db.delete("shelf_items", "grid_item_id = ?", arrayOf(shortcutId.toString()))
                db.delete("grid_items", "id = ?", arrayOf(shortcutId.toString()))

                val list = readDockRows(db)
                    .filterNot { it.key == newRow.key && it.shortcutId == newRow.shortcutId }
                    .take(maxDockCount)
                    .toMutableList()
                if (list.size >= maxDockCount && list.isNotEmpty()) {
                    val replaceIdx = targetSlot.coerceIn(0, list.lastIndex)
                    val displaced = list.set(replaceIdx, newRow)
                    val displacedLabel = displaced.shortcutLabel
                        ?: appsRepository.allAppsByKey.value[displaced.key]?.label
                        ?: displaced.key.className.substringAfterLast('.')
                    val displacedGridId = db.insert("grid_items", null, ContentValues().apply {
                        put("page_id", srcPageId); put("item_type", "APP")
                        put("col", srcCol); put("row", srcRow); put("title", displacedLabel)
                        put("pkg", displaced.key.packageName); put("cls", displaced.key.className)
                        put("user_serial", displaced.key.userSerial)
                        if (displaced.shortcutId != null) put("shortcut_id", displaced.shortcutId)
                    })
                    val sId = sourceShelfId
                    if (sId != null && displacedGridId > 0L) {
                        val existingShelfItems = mutableListOf<Long>()
                        db.rawQuery(
                            "SELECT grid_item_id FROM shelf_items WHERE shelf_id = ? ORDER BY sort_order ASC, id ASC",
                            arrayOf(sId.toString())
                        ).use { c ->
                            while (c.moveToNext()) existingShelfItems.add(c.getLong(0))
                        }
                        val insertPos = sourceShelfSortOrder.coerceIn(0, existingShelfItems.size)
                        existingShelfItems.add(insertPos, displacedGridId)
                        db.delete("shelf_items", "shelf_id = ?", arrayOf(sId.toString()))
                        existingShelfItems.forEachIndexed { idx, gid ->
                            db.insert("shelf_items", null, ContentValues().apply {
                                put("shelf_id", sId)
                                put("grid_item_id", gid)
                                put("sort_order", idx)
                            })
                        }
                    }
                } else {
                    val insertIdx = targetSlot.coerceIn(0, list.size)
                    list.add(insertIdx, newRow)
                }
                writeDockRows(db, list)
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    fun moveDockItemToHome(slotIndex: Int, pageId: Int, col: Int, row: Int, label: String) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            val curSettings = settingsRepository.settings.value
            val cols = curSettings.cols.coerceIn(4, 6)
            val rows = curSettings.rows.coerceIn(5, 7)
            if (!pageExists(db, pageId)) return@withLock
            val safeCol = col.coerceIn(0, cols - 1)
            val safeRow = row.coerceIn(0, rows - 1)
            if (!isAreaFreeLocked(db, pageId, safeCol, safeRow, 1, 1, cols, rows)) return@withLock

            db.beginTransaction()
            try {
                val list = readDockRows(db).toMutableList()
                if (slotIndex !in list.indices) return@withLock
                val dockRow = list.removeAt(slotIndex)
                writeDockRows(db, list)
                db.insert("grid_items", null, ContentValues().apply {
                    put("page_id", pageId); put("item_type", "APP")
                    put("col", safeCol); put("row", safeRow)
                    put("title", dockRow.shortcutLabel ?: label)
                    put("pkg", dockRow.key.packageName); put("cls", dockRow.key.className)
                    put("user_serial", dockRow.key.userSerial)
                    if (dockRow.shortcutId != null) put("shortcut_id", dockRow.shortcutId)
                })
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    fun mergeDockItemIntoHomeShortcut(slotIndex: Int, targetShortcutId: Long, title: String = "Folder") = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            db.beginTransaction()
            try {
                val list = readDockRows(db).toMutableList()
                if (slotIndex !in list.indices) return@withLock
                val dockRow = list.removeAt(slotIndex)
                val dockEntry = FolderEntry(dockRow.key, dockRow.shortcutId, dockRow.shortcutLabel)
                var targetPage = 0
                var targetCol = 0
                var targetRow = 0
                var targetEntry: FolderEntry? = null
                var targetShelfId: Long? = null
                var targetSortOrder = 0
                db.rawQuery(
                    "SELECT page_id, col, row, pkg, cls, user_serial, shortcut_id, title FROM grid_items WHERE id = ? AND item_type = 'APP'",
                    arrayOf(targetShortcutId.toString())
                ).use { c ->
                    if (c.moveToFirst()) {
                        targetPage = c.getInt(0); targetCol = c.getInt(1); targetRow = c.getInt(2)
                        val scId = c.getString(6)?.takeIf { it.isNotBlank() }
                        val tLabel = c.getString(7)?.takeIf { it.isNotBlank() }
                        targetEntry = FolderEntry(
                            appKey = ComponentKey(c.getString(3), c.getString(4), c.getLong(5)),
                            shortcutId = scId,
                            shortcutLabel = if (scId != null) tLabel else null
                        )
                    }
                }
                val tEntry = targetEntry ?: return@withLock
                db.rawQuery(
                    "SELECT shelf_id, sort_order FROM shelf_items WHERE grid_item_id = ? LIMIT 1",
                    arrayOf(targetShortcutId.toString())
                ).use { c ->
                    if (c.moveToFirst()) {
                        targetShelfId = c.getLong(0)
                        targetSortOrder = c.getInt(1)
                    }
                }
                writeDockRows(db, list)
                db.delete("grid_items", "id = ?", arrayOf(targetShortcutId.toString()))
                val folderId = db.insert("grid_items", null, ContentValues().apply {
                    put("page_id", targetPage); put("item_type", "FOLDER")
                    put("col", targetCol); put("row", targetRow); put("title", title)
                })
                listOf(tEntry, dockEntry).distinctBy { it.storageKey() }.forEachIndexed { idx, fe ->
                    db.insertWithOnConflict("folder_apps", null, ContentValues().apply {
                        put("folder_id", folderId); put("sort_order", idx)
                        put("pkg", fe.appKey.packageName); put("cls", fe.appKey.className)
                        put("user_serial", fe.appKey.userSerial)
                        put("shortcut_id", fe.shortcutId.orEmpty())
                        if (fe.shortcutLabel != null) put("shortcut_label", fe.shortcutLabel)
                    }, SQLiteDatabase.CONFLICT_IGNORE)
                }
                if (targetShelfId != null) {
                    db.insert("shelf_items", null, ContentValues().apply {
                        put("shelf_id", targetShelfId)
                        put("grid_item_id", folderId)
                        put("sort_order", targetSortOrder)
                    })
                }
                ensureShelfPagesInternal(db)
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    fun addDockItemToFolder(slotIndex: Int, folderId: Long) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            val folderExists = db.rawQuery(
                "SELECT 1 FROM grid_items WHERE id = ? AND item_type = 'FOLDER'",
                arrayOf(folderId.toString())
            ).use { it.moveToFirst() }
            if (!folderExists) return@withLock

            db.beginTransaction()
            try {
                val list = readDockRows(db).toMutableList()
                if (slotIndex !in list.indices) return@withLock
                val dockRow = list.removeAt(slotIndex)
                writeDockRows(db, list)
                val nextOrder = db.rawQuery(
                    "SELECT COALESCE(MAX(sort_order), -1) + 1 FROM folder_apps WHERE folder_id = ?",
                    arrayOf(folderId.toString())
                ).use { if (it.moveToFirst()) it.getInt(0) else 0 }
                db.insertWithOnConflict("folder_apps", null, ContentValues().apply {
                    put("folder_id", folderId); put("sort_order", nextOrder)
                    put("pkg", dockRow.key.packageName); put("cls", dockRow.key.className)
                    put("user_serial", dockRow.key.userSerial)
                    put("shortcut_id", dockRow.shortcutId.orEmpty())
                    if (dockRow.shortcutLabel != null) put("shortcut_label", dockRow.shortcutLabel)
                }, SQLiteDatabase.CONFLICT_IGNORE)
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    private suspend fun pruneRemovedPackage(packageName: String, userSerial: Long) = writeMutex.withLock {
        val db = dbHelper.writableDatabase
        var changed = false
        db.beginTransaction()
        try {
            val appDeletes = db.delete(
                "grid_items",
                "item_type = 'APP' AND pkg = ? AND user_serial = ?",
                arrayOf(packageName, userSerial.toString())
            )
            val folderAppDeletes = db.delete(
                "folder_apps",
                "pkg = ? AND user_serial = ?",
                arrayOf(packageName, userSerial.toString())
            )
            val dockDeletes = db.delete(
                "dock_items",
                "pkg = ? AND user_serial = ?",
                arrayOf(packageName, userSerial.toString())
            )
            if (folderAppDeletes > 0) {
                db.execSQL(
                    "DELETE FROM grid_items WHERE item_type = 'FOLDER' AND id NOT IN (SELECT DISTINCT folder_id FROM folder_apps)"
                )
            }
            if (dockDeletes > 0) {
                writeDockRows(db, readDockRows(db))
            }
            changed = (appDeletes + folderAppDeletes + dockDeletes) > 0
            db.setTransactionSuccessful()
        } finally {
            db.endTransaction()
        }
        if (changed) {
            db.beginTransaction()
            try {
                pruneEmptyPagesLocked(db)
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    private suspend fun reconcileWidgets() {
        val host = widgetHost ?: return
        val boundIds = host.getBoundAppWidgetIdsSafe()
        val staleDbIds = mutableListOf<Long>()
        val dbBoundIds = HashSet<Int>()

        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            db.rawQuery(
                "SELECT id, pkg, cls, app_widget_id FROM grid_items WHERE item_type = 'WIDGET' AND app_widget_id > 0",
                null
            ).use { c ->
                while (c.moveToNext()) {
                    val rowId = c.getLong(0)
                    val pkg = c.getString(1) ?: ""
                    val cls = c.getString(2) ?: ""
                    val widgetId = c.getInt(3)
                    val info = host.getProviderInfo(widgetId)
                    val matchesProvider = info != null &&
                        info.provider.packageName == pkg &&
                        info.provider.className == cls
                    if (matchesProvider) {
                        dbBoundIds.add(widgetId)
                    } else {
                        staleDbIds.add(rowId)
                    }
                }
            }
            if (staleDbIds.isNotEmpty()) {
                db.beginTransaction()
                try {
                    for (rowId in staleDbIds) {
                        db.update(
                            "grid_items",
                            ContentValues().apply { put("app_widget_id", -1) },
                            "id = ?",
                            arrayOf(rowId.toString())
                        )
                    }
                    db.setTransactionSuccessful()
                } finally {
                    db.endTransaction()
                }
                reloadInternal(db)
            }
        }

        for (id in boundIds) {
            if (id !in dbBoundIds) {
                host.deleteId(id)
            }
        }
    }

    private fun pageExists(db: SQLiteDatabase, pageId: Int): Boolean {
        return db.rawQuery("SELECT 1 FROM pages WHERE page_id = ?", arrayOf(pageId.toString())).use {
            it.moveToFirst()
        }
    }

    private fun buildPageOccupancyLocked(
        db: SQLiteDatabase,
        pageId: Int,
        cols: Int,
        rows: Int,
        ignoreItemId: Long? = null
    ): Array<BooleanArray> {
        val occupied = Array(rows) { BooleanArray(cols) }
        db.rawQuery(
            "SELECT id, col, row, col_span, row_span FROM grid_items WHERE page_id = ? AND id NOT IN (SELECT grid_item_id FROM shelf_items)",
            arrayOf(pageId.toString())
        ).use { c ->
            while (c.moveToNext()) {
                val id = c.getLong(0)
                if (ignoreItemId != null && id == ignoreItemId) continue
                val col = c.getInt(1)
                val row = c.getInt(2)
                val colSpan = c.getInt(3).coerceAtLeast(1)
                val rowSpan = c.getInt(4).coerceAtLeast(1)
                for (r in row until (row + rowSpan)) {
                    for (colIdx in col until (col + colSpan)) {
                        if (r in 0 until rows && colIdx in 0 until cols) {
                            occupied[r][colIdx] = true
                        }
                    }
                }
            }
        }
        return occupied
    }

    private fun isAreaFreeLocked(
        db: SQLiteDatabase,
        pageId: Int,
        col: Int,
        row: Int,
        colSpan: Int,
        rowSpan: Int,
        cols: Int,
        rows: Int,
        ignoreItemId: Long? = null
    ): Boolean {
        if (col < 0 || row < 0 || col + colSpan > cols || row + rowSpan > rows) return false
        val occupied = buildPageOccupancyLocked(db, pageId, cols, rows, ignoreItemId)
        for (r in row until row + rowSpan) {
            for (c in col until col + colSpan) {
                if (occupied[r][c]) return false
            }
        }
        return true
    }

    private fun shelfVisualRowsByPageLocked(
        db: SQLiteDatabase,
        maxRowsPerPage: Int = MAX_SHELF_VISUAL_ROWS_PER_PAGE
    ): Map<Int, Int> {
        val counts = mutableListOf<Int>()
        db.rawQuery(
            """
            SELECT COUNT(si.grid_item_id)
            FROM shelves s
            LEFT JOIN shelf_items si ON si.shelf_id = s.id
            WHERE s.page_id != 0
            GROUP BY s.id
            ORDER BY s.sort_order ASC, s.id ASC
            """.trimIndent(),
            null
        ).use { c ->
            while (c.moveToNext()) {
                val cnt = c.getInt(0)
                if (cnt > 0) counts.add(cnt)
            }
        }
        val rowHeights = mutableListOf<Int>()
        var i = 0
        while (i < counts.size) {
            val cur = counts[i]
            val next = counts.getOrNull(i + 1)
            if (cur in 1..3 && next != null && next in 1..3 && cur + next <= 5) {
                rowHeights.add(1)
                i += 2
            } else {
                val cols = if (cur <= 5) cur.coerceAtLeast(1) else 5
                rowHeights.add(((cur + cols - 1) / cols).coerceAtLeast(1))
                i += 1
            }
        }
        val map = mutableMapOf<Int, Int>()
        var page = 1
        var usedRows = 0
        for (rh in rowHeights) {
            if (usedRows > 0 && usedRows + rh > maxRowsPerPage) {
                page++
                usedRows = rh
            } else {
                usedRows += rh
            }
            map[page] = usedRows
        }
        return map
    }

    private fun hasPage0ShelvesLocked(db: SQLiteDatabase): Boolean =
        db.rawQuery(
            """
            SELECT 1 FROM shelves s
            INNER JOIN shelf_items si ON si.shelf_id = s.id
            WHERE s.page_id = 0 LIMIT 1
            """.trimIndent(),
            null
        ).use { it.moveToFirst() }

    private fun findFirstFreeCellLocked(
        db: SQLiteDatabase,
        pageId: Int,
        colSpan: Int,
        rowSpan: Int,
        cols: Int,
        rows: Int
    ): Pair<Int, Int>? {
        val occupied = buildPageOccupancyLocked(db, pageId, cols, rows)
        if (pageId == 0 && hasPage0ShelvesLocked(db)) {
            val reserveStart = (rows - 2).coerceAtLeast(0)
            for (r in reserveStart until rows) {
                for (c in 0 until cols) occupied[r][c] = true
            }
        } else if (pageId >= 1) {
            val visualRows = shelfVisualRowsByPageLocked(db)[pageId] ?: 0
            if (visualRows > 0) {
                val coveredRows = kotlin.math.ceil(
                    visualRows * (rows.toFloat() / MAX_SHELF_VISUAL_ROWS_PER_PAGE.toFloat())
                ).toInt().coerceIn(1, rows)
                for (r in 0 until coveredRows) {
                    for (c in 0 until cols) occupied[r][c] = true
                }
            }
        }
        for (r in 0..(rows - rowSpan)) {
            for (c in 0..(cols - colSpan)) {
                var free = true
                for (dr in 0 until rowSpan) {
                    for (dc in 0 until colSpan) {
                        if (occupied[r + dr][c + dc]) {
                            free = false
                            break
                        }
                    }
                    if (!free) break
                }
                if (free) return c to r
            }
        }
        return null
    }

    private suspend fun repairOccludedFreeItemsOnce() = writeMutex.withLock {
        val db = dbHelper.writableDatabase
        val curSettings = settingsRepository.settings.value
        val cols = curSettings.cols.coerceIn(4, 6)
        val rows = curSettings.rows.coerceIn(5, 7)
        val hasP0Shelves = hasPage0ShelvesLocked(db)
        val shelfRowsByPage = shelfVisualRowsByPageLocked(db)

        val occludedIds = mutableListOf<Long>()
        db.rawQuery(
            """
            SELECT id, page_id, row FROM grid_items
            WHERE item_type IN ('APP', 'FOLDER')
              AND id NOT IN (SELECT grid_item_id FROM shelf_items)
            """.trimIndent(),
            null
        ).use { c ->
            while (c.moveToNext()) {
                val id = c.getLong(0)
                val pid = c.getInt(1)
                val row = c.getInt(2)
                val isOccluded = when {
                    pid == 0 && hasP0Shelves && row >= rows - 2 -> true
                    pid >= 1 -> {
                        val visualRows = shelfRowsByPage[pid] ?: 0
                        val covered = if (visualRows > 0) {
                            kotlin.math.ceil(
                                visualRows * (rows.toFloat() / MAX_SHELF_VISUAL_ROWS_PER_PAGE.toFloat())
                            ).toInt().coerceIn(1, rows)
                        } else {
                            0
                        }
                        row < covered
                    }
                    else -> false
                }
                if (isOccluded) occludedIds.add(id)
            }
        }
        if (occludedIds.isEmpty()) return@withLock

        val knownPages = mutableListOf<Int>()
        db.rawQuery("SELECT page_id FROM pages ORDER BY page_id ASC", null).use { c ->
            while (c.moveToNext()) knownPages.add(c.getInt(0))
        }
        val pageOrder = buildList {
            if (0 in knownPages) add(0)
            addAll(knownPages.filter { it != 0 })
        }

        db.beginTransaction()
        try {
            for (gid in occludedIds) {
                var placed = false
                for (pid in pageOrder) {
                    val free = findFirstFreeCellLocked(db, pid, 1, 1, cols, rows)
                    if (free != null) {
                        db.update("grid_items", ContentValues().apply {
                            put("page_id", pid)
                            put("col", free.first)
                            put("row", free.second)
                        }, "id = ?", arrayOf(gid.toString()))
                        placed = true
                        break
                    }
                }
                if (!placed) {
                    val newPageId = (knownPages.maxOrNull() ?: 0) + 1
                    db.insertWithOnConflict("pages", null, ContentValues().apply { put("page_id", newPageId) }, SQLiteDatabase.CONFLICT_IGNORE)
                    knownPages.add(newPageId)
                    db.update("grid_items", ContentValues().apply {
                        put("page_id", newPageId)
                        put("col", 0)
                        put("row", 0)
                    }, "id = ?", arrayOf(gid.toString()))
                }
            }
            db.setTransactionSuccessful()
        } finally {
            db.endTransaction()
        }
        reloadInternal(db)
    }

    private data class DockRow(
        val key: ComponentKey,
        val shortcutId: String? = null,
        val shortcutLabel: String? = null
    )

    private fun readDockRows(db: SQLiteDatabase): List<DockRow> {
        val list = mutableListOf<DockRow>()
        db.rawQuery(
            "SELECT pkg, cls, user_serial, shortcut_id, shortcut_label FROM dock_items ORDER BY slot_index ASC",
            null
        ).use { c ->
            while (c.moveToNext()) {
                list.add(
                    DockRow(
                        key = ComponentKey(c.getString(0), c.getString(1), c.getLong(2)),
                        shortcutId = c.getString(3)?.takeIf { it.isNotBlank() },
                        shortcutLabel = c.getString(4)?.takeIf { it.isNotBlank() }
                    )
                )
            }
        }
        return list
    }

    private fun writeDockRows(db: SQLiteDatabase, rows: List<DockRow>) {
        db.delete("dock_items", null, null)
        rows.forEachIndexed { idx, row ->
            db.insert("dock_items", null, ContentValues().apply {
                put("slot_index", idx)
                put("pkg", row.key.packageName)
                put("cls", row.key.className)
                put("user_serial", row.key.userSerial)
                if (row.shortcutId != null) put("shortcut_id", row.shortcutId)
                if (row.shortcutLabel != null) put("shortcut_label", row.shortcutLabel)
            })
        }
    }
}
