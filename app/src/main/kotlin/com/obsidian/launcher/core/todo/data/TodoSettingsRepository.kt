package com.obsidian.launcher.core.todo.data

import android.content.Context
import com.obsidian.launcher.core.todo.model.AppThemeMode
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

class TodoSettingsRepository(context: Context) {
    private val prefs = context.applicationContext.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)

    private val _themeMode = MutableStateFlow(
        AppThemeMode.fromPref(prefs.getString(KEY_THEME_MODE, AppThemeMode.DARK.name))
    )
    val themeMode: StateFlow<AppThemeMode> = _themeMode.asStateFlow()

    fun setThemeMode(mode: AppThemeMode) {
        prefs.edit().putString(KEY_THEME_MODE, mode.name).apply()
        _themeMode.value = mode
    }

    fun reloadFromPrefs() {
        _themeMode.value = AppThemeMode.fromPref(prefs.getString(KEY_THEME_MODE, AppThemeMode.DARK.name))
    }

    companion object {
        const val PREFS_NAME = "obsidian_todo_prefs"
        private const val KEY_THEME_MODE = "theme_mode"
    }
}
