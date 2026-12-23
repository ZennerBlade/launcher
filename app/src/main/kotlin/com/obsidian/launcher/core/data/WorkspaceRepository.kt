package com.obsidian.launcher.core.data

import android.content.ContentValues
import android.content.Context
import android.database.sqlite.SQLiteDatabase
import com.obsidian.launcher.core.model.AppEntry
import com.obsidian.launcher.core.model.ComponentKey
import com.obsidian.launcher.core.model.DockEntry
import com.obsidian.launcher.core.model.GridItem
import com.obsidian.launcher.core.model.ShelfGroup
import com.obsidian.launcher.core.model.WorkspacePage
import com.obsidian.launcher.core.widgets.LauncherWidgetHost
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
                    settingsRepository.markSpatialHomeV8Migrated()
                    if (!widgetsReconciled) {
                        widgetsReconciled = true
                        reconcileWidgets()
                    }
                } else {
                    reloadFromDb()
                }
            }
        }
        scope.launch {
            appsRepository.packageRemovedEvents.collect { (pkg, serial) ->
                pruneRemovedPackage(pkg, serial)
            }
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
            "SELECT id, page_id, item_type, col, row, col_span, row_span, title, pkg, cls, user_serial, custom_icon_uri FROM grid_items ORDER BY id ASC",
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
                        customIconUri = if (c.isNull(11)) null else c.getString(11)
                    )
                )
            }
        }
        val folderApps = mutableListOf<FolderAppSnapshot>()
        db.rawQuery(
            "SELECT folder_id, sort_order, pkg, cls, user_serial FROM folder_apps ORDER BY folder_id ASC, sort_order ASC",
            null
        ).use { c ->
            while (c.moveToNext()) {
                folderApps.add(
                    FolderAppSnapshot(c.getLong(0), c.getInt(1), c.getString(2), c.getString(3), c.getLong(4))
                )
            }
        }
        val dockItems = mutableListOf<DockItemSnapshot>()
        db.rawQuery(
            "SELECT slot_index, pkg, cls, user_serial FROM dock_items ORDER BY slot_index ASC",
            null
        ).use { c ->
            while (c.moveToNext()) {
                dockItems.add(
                    DockItemSnapshot(c.getInt(0), c.getString(1), c.getString(2), c.getLong(3))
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

        val folderAppsMap = mutableMapOf<Long, MutableList<ComponentKey>>()
        db.rawQuery("SELECT folder_id, pkg, cls, user_serial FROM folder_apps ORDER BY sort_order ASC", null).use { c ->
            while (c.moveToNext()) {
                val fid = c.getLong(0)
                val key = ComponentKey(c.getString(1), c.getString(2), c.getLong(3))
                folderAppsMap.getOrPut(fid) { mutableListOf() }.add(key)
            }
        }

        val itemsList = mutableListOf<GridItem>()
        val placed = mutableSetOf<ComponentKey>()
        db.rawQuery(
            "SELECT id, page_id, item_type, col, row, col_span, row_span, title, pkg, cls, user_serial, custom_icon_uri, app_widget_id FROM grid_items",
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

                when (type) {
                    "APP" -> {
                        val key = ComponentKey(pkg, cls, serial)
                        placed.add(key)
                        itemsList.add(
                            GridItem.AppShortcut(
                                id = id,
                                pageId = pageId,
                                col = col,
                                row = row,
                                appKey = key,
                                label = labelMap[key]?.label ?: title.ifBlank { cls.substringAfterLast('.') },
                                customIconUri = customUri
                            )
                        )
                    }
                    "FOLDER" -> {
                        val keys = folderAppsMap[id].orEmpty()
                        placed.addAll(keys)
                        itemsList.add(
                            GridItem.FolderItem(
                                id = id,
                                pageId = pageId,
                                col = col,
                                row = row,
                                title = title.ifBlank { "Folder" },
                                appKeys = keys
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
        db.rawQuery("SELECT slot_index, pkg, cls, user_serial FROM dock_items ORDER BY slot_index ASC", null).use { c ->
            while (c.moveToNext()) {
                val key = ComponentKey(c.getString(1), c.getString(2), c.getLong(3))
                placed.add(key)
                dockList.add(DockEntry(c.getInt(0), key, labelMap[key]?.label ?: key.className.substringAfterLast('.')))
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
            reloadInternal(db)
        }
    }

    private fun ensureShelfPagesInternal(db: SQLiteDatabase, maxRowsPerPage: Int = 6) {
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
        if (counts.isEmpty()) return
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
        for (pid in 1..pagesNeeded) {
            db.insertWithOnConflict(
                "pages",
                null,
                ContentValues().apply { put("page_id", pid) },
                SQLiteDatabase.CONFLICT_IGNORE
            )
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
                    SELECT si.sort_order, gi.pkg, gi.cls, gi.user_serial
                    FROM shelf_items si
                    INNER JOIN grid_items gi ON gi.id = si.grid_item_id
                    WHERE si.shelf_id = ?
                    """.trimIndent(),
                    arrayOf(shelfId.toString())
                ).use { c ->
                    while (c.moveToNext()) {
                        maxOrder = maxOf(maxOrder, c.getInt(0))
                        existingKeys.add("${c.getString(1)}/${c.getString(2)}/${c.getLong(3)}")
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
                    val storageKey = "${app.key.packageName}/${app.key.className}/${app.key.userSerial}"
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
                val orderedIds = mutableListOf<Long>()
                db.rawQuery(
                    "SELECT id FROM shelves WHERE page_id = ? ORDER BY sort_order ASC, id ASC",
                    arrayOf(pageId.toString())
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
                            ContentValues().apply { put("sort_order", order) },
                            "id = ?",
                            arrayOf(sid.toString())
                        )
                    }
                    ensureShelfPagesInternal(db)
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
                    "SELECT MAX(sort_order) FROM shelves WHERE page_id = ?",
                    arrayOf(safePage.toString())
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
            reloadInternal(db)
        }
    }

    fun createFolderFromShortcuts(sourceId: Long, targetId: Long, title: String = "Folder") = scope.launch {
        if (sourceId == targetId) return@launch
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            var srcKey: ComponentKey? = null
            var dstPage = 0
            var dstCol = 0
            var dstRow = 0
            var dstKey: ComponentKey? = null

            db.rawQuery(
                "SELECT pkg, cls, user_serial FROM grid_items WHERE id = ? AND item_type = 'APP'",
                arrayOf(sourceId.toString())
            ).use { c ->
                if (c.moveToFirst()) srcKey = ComponentKey(c.getString(0), c.getString(1), c.getLong(2))
            }
            db.rawQuery(
                "SELECT page_id, col, row, pkg, cls, user_serial FROM grid_items WHERE id = ? AND item_type = 'APP'",
                arrayOf(targetId.toString())
            ).use { c ->
                if (c.moveToFirst()) {
                    dstPage = c.getInt(0); dstCol = c.getInt(1); dstRow = c.getInt(2)
                    dstKey = ComponentKey(c.getString(3), c.getString(4), c.getLong(5))
                }
            }
            val sKey = srcKey ?: return@withLock
            val dKey = dstKey ?: return@withLock

            db.beginTransaction()
            try {
                val fid = db.insert("grid_items", null, ContentValues().apply {
                    put("page_id", dstPage); put("item_type", "FOLDER")
                    put("col", dstCol); put("row", dstRow); put("title", title)
                })
                listOf(dKey, sKey).distinct().forEachIndexed { idx, key ->
                    db.insertWithOnConflict("folder_apps", null, ContentValues().apply {
                        put("folder_id", fid); put("sort_order", idx)
                        put("pkg", key.packageName); put("cls", key.className); put("user_serial", key.userSerial)
                    }, SQLiteDatabase.CONFLICT_IGNORE)
                }
                db.delete("grid_items", "id IN (?, ?)", arrayOf(sourceId.toString(), targetId.toString()))
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    fun addAppToFolder(folderId: Long, appKey: ComponentKey, removeSourceItemId: Long? = null) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            val folderExists = db.rawQuery(
                "SELECT 1 FROM grid_items WHERE id = ? AND item_type = 'FOLDER'",
                arrayOf(folderId.toString())
            ).use { it.moveToFirst() }
            if (!folderExists) return@withLock

            db.beginTransaction()
            try {
                val nextOrder = db.rawQuery("SELECT COALESCE(MAX(sort_order), -1) + 1 FROM folder_apps WHERE folder_id = ?", arrayOf(folderId.toString())).use {
                    if (it.moveToFirst()) it.getInt(0) else 0
                }
                db.insertWithOnConflict("folder_apps", null, ContentValues().apply {
                    put("folder_id", folderId); put("sort_order", nextOrder)
                    put("pkg", appKey.packageName); put("cls", appKey.className); put("user_serial", appKey.userSerial)
                }, SQLiteDatabase.CONFLICT_IGNORE)
                if (removeSourceItemId != null) {
                    db.delete("grid_items", "id = ?", arrayOf(removeSourceItemId.toString()))
                }
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    fun removeAppFromFolder(folderId: Long, appKey: ComponentKey) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            db.beginTransaction()
            try {
                db.delete(
                    "folder_apps",
                    "folder_id = ? AND pkg = ? AND cls = ? AND user_serial = ?",
                    arrayOf(folderId.toString(), appKey.packageName, appKey.className, appKey.userSerial.toString())
                )
                val remaining = db.rawQuery("SELECT COUNT(*) FROM folder_apps WHERE folder_id = ?", arrayOf(folderId.toString())).use {
                    if (it.moveToFirst()) it.getInt(0) else 0
                }
                if (remaining == 0) {
                    db.delete("grid_items", "id = ?", arrayOf(folderId.toString()))
                }
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
            reloadInternal(db)
        }
    }

    fun ejectAppFromFolderToHome(folderId: Long, app: AppEntry, pageId: Int, col: Int, row: Int) = scope.launch {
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
                db.delete(
                    "folder_apps",
                    "folder_id = ? AND pkg = ? AND cls = ? AND user_serial = ?",
                    arrayOf(folderId.toString(), app.key.packageName, app.key.className, app.key.userSerial.toString())
                )
                db.insert("grid_items", null, ContentValues().apply {
                    put("page_id", pageId); put("item_type", "APP"); put("col", safeCol); put("row", safeRow)
                    put("title", app.label); put("pkg", app.key.packageName); put("cls", app.key.className)
                    put("user_serial", app.key.userSerial)
                })
                val remaining = db.rawQuery("SELECT COUNT(*) FROM folder_apps WHERE folder_id = ?", arrayOf(folderId.toString())).use {
                    if (it.moveToFirst()) it.getInt(0) else 0
                }
                if (remaining == 0) db.delete("grid_items", "id = ?", arrayOf(folderId.toString()))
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

    fun reorderFolderApps(folderId: Long, orderedKeys: List<ComponentKey>) = scope.launch {
        writeMutex.withLock {
            val db = dbHelper.writableDatabase
            db.beginTransaction()
            try {
                orderedKeys.forEachIndexed { index, key ->
                    db.update(
                        "folder_apps",
                        ContentValues().apply { put("sort_order", index) },
                        "folder_id = ? AND pkg = ? AND cls = ? AND user_serial = ?",
                        arrayOf(folderId.toString(), key.packageName, key.className, key.userSerial.toString())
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
                var srcKey: ComponentKey? = null
                db.rawQuery(
                    "SELECT page_id, col, row, pkg, cls, user_serial FROM grid_items WHERE id = ? AND item_type = 'APP'",
                    arrayOf(shortcutId.toString())
                ).use { c ->
                    if (c.moveToFirst()) {
                        srcPageId = c.getInt(0)
                        srcCol = c.getInt(1)
                        srcRow = c.getInt(2)
                        srcKey = ComponentKey(c.getString(3), c.getString(4), c.getLong(5))
                    }
                }
                val newKey = srcKey ?: return@withLock
                db.delete("grid_items", "id = ?", arrayOf(shortcutId.toString()))

                val list = readDockRows(db).filterNot { it == newKey }.take(maxDockCount).toMutableList()
                if (list.size >= maxDockCount && list.isNotEmpty()) {
                    val replaceIdx = targetSlot.coerceIn(0, list.lastIndex)
                    val displaced = list.set(replaceIdx, newKey)
                    val displacedLabel = appsRepository.allAppsByKey.value[displaced]?.label
                        ?: displaced.className.substringAfterLast('.')
                    db.insert("grid_items", null, ContentValues().apply {
                        put("page_id", srcPageId); put("item_type", "APP")
                        put("col", srcCol); put("row", srcRow); put("title", displacedLabel)
                        put("pkg", displaced.packageName); put("cls", displaced.className)
                        put("user_serial", displaced.userSerial)
                    })
                } else {
                    val insertIdx = targetSlot.coerceIn(0, list.size)
                    list.add(insertIdx, newKey)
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
                val key = list.removeAt(slotIndex)
                writeDockRows(db, list)
                db.insert("grid_items", null, ContentValues().apply {
                    put("page_id", pageId); put("item_type", "APP")
                    put("col", safeCol); put("row", safeRow); put("title", label)
                    put("pkg", key.packageName); put("cls", key.className)
                    put("user_serial", key.userSerial)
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
                val dockKey = list.removeAt(slotIndex)
                var targetPage = 0
                var targetCol = 0
                var targetRow = 0
                var targetKey: ComponentKey? = null
                db.rawQuery(
                    "SELECT page_id, col, row, pkg, cls, user_serial FROM grid_items WHERE id = ? AND item_type = 'APP'",
                    arrayOf(targetShortcutId.toString())
                ).use { c ->
                    if (c.moveToFirst()) {
                        targetPage = c.getInt(0); targetCol = c.getInt(1); targetRow = c.getInt(2)
                        targetKey = ComponentKey(c.getString(3), c.getString(4), c.getLong(5))
                    }
                }
                val tKey = targetKey ?: return@withLock
                writeDockRows(db, list)
                db.delete("grid_items", "id = ?", arrayOf(targetShortcutId.toString()))
                val folderId = db.insert("grid_items", null, ContentValues().apply {
                    put("page_id", targetPage); put("item_type", "FOLDER")
                    put("col", targetCol); put("row", targetRow); put("title", title)
                })
                listOf(tKey, dockKey).distinct().forEachIndexed { idx, k ->
                    db.insertWithOnConflict("folder_apps", null, ContentValues().apply {
                        put("folder_id", folderId); put("sort_order", idx)
                        put("pkg", k.packageName); put("cls", k.className); put("user_serial", k.userSerial)
                    }, SQLiteDatabase.CONFLICT_IGNORE)
                }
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
                val dockKey = list.removeAt(slotIndex)
                writeDockRows(db, list)
                val nextOrder = db.rawQuery(
                    "SELECT COALESCE(MAX(sort_order), -1) + 1 FROM folder_apps WHERE folder_id = ?",
                    arrayOf(folderId.toString())
                ).use { if (it.moveToFirst()) it.getInt(0) else 0 }
                db.insertWithOnConflict("folder_apps", null, ContentValues().apply {
                    put("folder_id", folderId); put("sort_order", nextOrder)
                    put("pkg", dockKey.packageName); put("cls", dockKey.className); put("user_serial", dockKey.userSerial)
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
            "SELECT id, col, row, col_span, row_span FROM grid_items WHERE page_id = ?",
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

    private fun findFirstFreeCellLocked(
        db: SQLiteDatabase,
        pageId: Int,
        colSpan: Int,
        rowSpan: Int,
        cols: Int,
        rows: Int
    ): Pair<Int, Int>? {
        val occupied = buildPageOccupancyLocked(db, pageId, cols, rows)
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

    private fun readDockRows(db: SQLiteDatabase): List<ComponentKey> {
        val list = mutableListOf<ComponentKey>()
        db.rawQuery("SELECT pkg, cls, user_serial FROM dock_items ORDER BY slot_index ASC", null).use { c ->
            while (c.moveToNext()) {
                list.add(ComponentKey(c.getString(0), c.getString(1), c.getLong(2)))
            }
        }
        return list
    }

    private fun writeDockRows(db: SQLiteDatabase, keys: List<ComponentKey>) {
        db.delete("dock_items", null, null)
        keys.forEachIndexed { idx, key ->
            db.insert("dock_items", null, ContentValues().apply {
                put("slot_index", idx)
                put("pkg", key.packageName)
                put("cls", key.className)
                put("user_serial", key.userSerial)
            })
        }
    }
}
