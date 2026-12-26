package com.obsidian.launcher.core.todo.data

import android.content.Context
import android.database.sqlite.SQLiteDatabase
import android.database.sqlite.SQLiteOpenHelper

class TodoDatabase(context: Context) : SQLiteOpenHelper(
    context.applicationContext,
    DB_NAME,
    null,
    DB_VERSION
) {
    override fun onConfigure(db: SQLiteDatabase) {
        super.onConfigure(db)
        db.setForeignKeyConstraintsEnabled(true)
        db.enableWriteAheadLogging()
    }

    override fun onCreate(db: SQLiteDatabase) {
        db.execSQL(
            """
            CREATE TABLE tasks (
                id TEXT PRIMARY KEY,
                title TEXT NOT NULL,
                notes TEXT NOT NULL DEFAULT '',
                due_date_epoch_day INTEGER,
                repeat_type TEXT NOT NULL DEFAULT 'NONE',
                repeat_days_mask INTEGER NOT NULL DEFAULT 0,
                repeat_anchor_epoch_day INTEGER,
                last_completed_cycle_day INTEGER,
                completed_at_ms INTEGER,
                reminder_at_ms INTEGER,
                snoozed_until_ms INTEGER,
                timer_duration_ms INTEGER,
                priority TEXT NOT NULL DEFAULT 'NORMAL',
                sort_order INTEGER NOT NULL DEFAULT 0,
                created_at_ms INTEGER NOT NULL,
                updated_at_ms INTEGER NOT NULL
            )
            """.trimIndent()
        )
        db.execSQL(
            """
            CREATE TABLE subtasks (
                id TEXT PRIMARY KEY,
                task_id TEXT NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
                title TEXT NOT NULL,
                is_done INTEGER NOT NULL DEFAULT 0,
                sort_order INTEGER NOT NULL DEFAULT 0
            )
            """.trimIndent()
        )
        db.execSQL(
            """
            CREATE TABLE routines (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                category_tag TEXT,
                sort_order INTEGER NOT NULL DEFAULT 0,
                created_at_ms INTEGER NOT NULL,
                updated_at_ms INTEGER NOT NULL
            )
            """.trimIndent()
        )
        db.execSQL(
            """
            CREATE TABLE routine_entries (
                id TEXT PRIMARY KEY,
                routine_id TEXT NOT NULL REFERENCES routines(id) ON DELETE CASCADE,
                day_of_week INTEGER NOT NULL,
                slot_label TEXT,
                content_text TEXT NOT NULL,
                sort_order INTEGER NOT NULL DEFAULT 0
            )
            """.trimIndent()
        )

        db.execSQL("CREATE INDEX idx_tasks_active ON tasks(completed_at_ms, due_date_epoch_day)")
        db.execSQL("CREATE INDEX idx_tasks_reminder ON tasks(reminder_at_ms)")
        db.execSQL("CREATE INDEX idx_subtasks_task ON subtasks(task_id, sort_order)")
        db.execSQL("CREATE INDEX idx_routine_entries_day ON routine_entries(day_of_week, routine_id, sort_order)")
    }

    override fun onUpgrade(db: SQLiteDatabase, oldVersion: Int, newVersion: Int) {
        // v1 initial schema
    }

    companion object {
        const val DB_NAME = "obsidian_todo.db"
        const val DB_VERSION = 1
    }
}
