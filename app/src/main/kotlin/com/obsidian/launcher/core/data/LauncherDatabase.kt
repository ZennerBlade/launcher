package com.obsidian.launcher.core.data

import android.content.Context
import android.database.sqlite.SQLiteDatabase
import android.database.sqlite.SQLiteOpenHelper

class LauncherDatabase(context: Context) : SQLiteOpenHelper(
    context.applicationContext,
    "obsidian_launcher.db",
    null,
    4
) {
    override fun onConfigure(db: SQLiteDatabase) {
        super.onConfigure(db)
        db.setForeignKeyConstraintsEnabled(true)
        db.enableWriteAheadLogging()
    }

    override fun onCreate(db: SQLiteDatabase) {
        db.execSQL(
            """
            CREATE TABLE pages (
                page_id INTEGER PRIMARY KEY
            )
            """.trimIndent()
        )
        db.execSQL(
            """
            CREATE TABLE grid_items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                page_id INTEGER NOT NULL,
                item_type TEXT NOT NULL,
                col INTEGER NOT NULL,
                row INTEGER NOT NULL,
                col_span INTEGER NOT NULL DEFAULT 1,
                row_span INTEGER NOT NULL DEFAULT 1,
                title TEXT,
                pkg TEXT,
                cls TEXT,
                user_serial INTEGER NOT NULL DEFAULT 0,
                custom_icon_uri TEXT,
                app_widget_id INTEGER NOT NULL DEFAULT -1,
                FOREIGN KEY(page_id) REFERENCES pages(page_id) ON DELETE CASCADE
            )
            """.trimIndent()
        )
        db.execSQL("CREATE INDEX IF NOT EXISTS idx_grid_items_page_id ON grid_items(page_id)")
        db.execSQL(
            """
            CREATE TABLE folder_apps (
                folder_id INTEGER NOT NULL,
                sort_order INTEGER NOT NULL,
                pkg TEXT NOT NULL,
                cls TEXT NOT NULL,
                user_serial INTEGER NOT NULL DEFAULT 0,
                PRIMARY KEY(folder_id, pkg, cls, user_serial),
                FOREIGN KEY(folder_id) REFERENCES grid_items(id) ON DELETE CASCADE
            )
            """.trimIndent()
        )
        db.execSQL(
            """
            CREATE TABLE dock_items (
                slot_index INTEGER PRIMARY KEY,
                pkg TEXT NOT NULL,
                cls TEXT NOT NULL,
                user_serial INTEGER NOT NULL DEFAULT 0
            )
            """.trimIndent()
        )
        createSpatialTables(db)
    }

    private fun createSpatialTables(db: SQLiteDatabase) {
        db.execSQL(
            """
            CREATE TABLE IF NOT EXISTS tasks (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                bucket TEXT NOT NULL,
                repeat_rule TEXT NOT NULL,
                completed_date TEXT,
                created_at INTEGER NOT NULL,
                sort_order INTEGER NOT NULL DEFAULT 0
            )
            """.trimIndent()
        )
        db.execSQL(
            """
            CREATE TABLE IF NOT EXISTS shelves (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                sort_order INTEGER NOT NULL,
                page_id INTEGER NOT NULL DEFAULT 1
            )
            """.trimIndent()
        )
        db.execSQL(
            """
            CREATE TABLE IF NOT EXISTS shelf_items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                shelf_id INTEGER NOT NULL,
                grid_item_id INTEGER NOT NULL,
                sort_order INTEGER NOT NULL,
                FOREIGN KEY(shelf_id) REFERENCES shelves(id) ON DELETE CASCADE,
                FOREIGN KEY(grid_item_id) REFERENCES grid_items(id) ON DELETE CASCADE
            )
            """.trimIndent()
        )
        db.execSQL("CREATE INDEX IF NOT EXISTS idx_shelf_items_shelf_id ON shelf_items(shelf_id)")
    }

    override fun onUpgrade(db: SQLiteDatabase, oldVersion: Int, newVersion: Int) {
        if (oldVersion < 2) {
            db.execSQL("CREATE INDEX IF NOT EXISTS idx_grid_items_page_id ON grid_items(page_id)")
        }
        if (oldVersion < 3) {
            createSpatialTables(db)
        }
        if (oldVersion < 4) {
            var hasPageId = false
            db.rawQuery("PRAGMA table_info(shelves)", null).use { c ->
                val nameIdx = c.getColumnIndex("name")
                while (c.moveToNext()) {
                    if (nameIdx >= 0 && c.getString(nameIdx) == "page_id") {
                        hasPageId = true
                        break
                    }
                }
            }
            if (!hasPageId) {
                db.execSQL("ALTER TABLE shelves ADD COLUMN page_id INTEGER NOT NULL DEFAULT 1")
                db.execSQL(
                    "UPDATE shelves SET page_id = 0 WHERE id IN (" +
                        "SELECT id FROM shelves ORDER BY sort_order ASC, id ASC LIMIT 3" +
                        ")"
                )
            }
        }
    }
}
