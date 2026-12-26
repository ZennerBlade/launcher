package com.obsidian.launcher.core.data

import android.content.Context
import android.content.SharedPreferences
import com.obsidian.launcher.core.model.LauncherSettings
import com.obsidian.launcher.ui.theme.ThemeRegistry
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityTodoMode
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

class SettingsRepository(context: Context) {
    private val prefs: SharedPreferences =
        context.applicationContext.getSharedPreferences("obsidian_settings", Context.MODE_PRIVATE)

    private val _settings = MutableStateFlow(read())
    val settings: StateFlow<LauncherSettings> = _settings.asStateFlow()

    private fun read(): LauncherSettings = LauncherSettings(
        cols = prefs.getInt("cols", 4).coerceIn(4, 6),
        rows = prefs.getInt("rows", 6).coerceIn(5, 7),
        dockCount = prefs.getInt("dock_count", 4).coerceIn(3, 5),
        showDock = prefs.getBoolean("show_dock", true),
        showDockDrawerBtn = prefs.getBoolean("show_dock_drawer_btn", true),
        iconScale = prefs.getFloat("icon_scale", 1.0f).coerceIn(0.75f, 1.25f),
        showHomeLabels = prefs.getBoolean("show_home_labels", true),
        showDrawerLabels = prefs.getBoolean("show_drawer_labels", true),
        searchAtBottom = prefs.getBoolean("search_at_bottom", true),
        activeIconPack = prefs.getString("active_icon_pack", null),
        applyPackToDrawer = prefs.getBoolean("apply_pack_to_drawer", false),
        materialYouMonochrome = prefs.getBoolean("material_you_mono", false),
        doubleTapLock = prefs.getBoolean("double_tap_lock", true),
        defaultHomePageId = prefs.getInt("default_home_page_id", 0),
        activeThemeId = ThemeRegistry.resolve(prefs.getString("active_theme_id", null)).id,
        themeGlassFrost = if (prefs.contains("theme_glass_frost")) {
            prefs.getFloat("theme_glass_frost", 0.0f).coerceIn(0f, 1f)
        } else {
            if (prefs.getString("theme_shelf_surface", "clear") == "frosted") 1.0f else 0.0f
        },
        themeGlassPolarity = prefs.getString("theme_glass_polarity", null)?.takeIf { it.isNotBlank() }
            ?: "auto",
        themePixelTime = prefs.getString("theme_pixel_time", null)?.takeIf { it.isNotBlank() }
            ?: "auto",
        themePixelWeather = run {
            val raw = prefs.getString("theme_pixel_weather", null)?.takeIf { it.isNotBlank() }
            if (!prefs.getBoolean("pixel_weather_auto_v1", false)) {
                prefs.edit().putBoolean("pixel_weather_auto_v1", true).apply()
                if (raw == null || raw == "clear") {
                    prefs.edit().putString("theme_pixel_weather", "auto").apply()
                    "auto"
                } else {
                    raw
                }
            } else {
                raw ?: "auto"
            }
        },
        themePixelChrome = prefs.getString("theme_pixel_chrome", null)?.takeIf { it.isNotBlank() }
            ?: "clean",
        themePixelHoliday = prefs.getString("theme_pixel_holiday", null)?.takeIf { it.isNotBlank() }
            ?: "auto",
        themePixelTodoMode = PixelCityTodoMode.fromId(prefs.getString("theme_pixel_todo_mode", null)).id,
        themePixelQuestOpacity = prefs.getFloat("theme_pixel_quest_opacity", 0.85f).coerceIn(0f, 1f),
        badgeStyle = prefs.getString("badge_style", null)?.takeIf { it.isNotBlank() }
            ?: "count"
    )

    fun update(transform: (LauncherSettings) -> LauncherSettings) {
        val clamped = synchronized(this) {
            val raw = transform(_settings.value)
            val normalized = raw.copy(
                cols = raw.cols.coerceIn(4, 6),
                rows = raw.rows.coerceIn(5, 7),
                dockCount = raw.dockCount.coerceIn(3, 5),
                iconScale = raw.iconScale.coerceIn(0.75f, 1.25f),
                activeThemeId = ThemeRegistry.resolve(raw.activeThemeId).id,
                themeGlassFrost = raw.themeGlassFrost.coerceIn(0f, 1f),
                themePixelTodoMode = PixelCityTodoMode.fromId(raw.themePixelTodoMode).id,
                themePixelQuestOpacity = raw.themePixelQuestOpacity.coerceIn(0f, 1f)
            )
            _settings.value = normalized
            normalized
        }
        prefs.edit()
            .putInt("cols", clamped.cols)
            .putInt("rows", clamped.rows)
            .putInt("dock_count", clamped.dockCount)
            .putBoolean("show_dock", clamped.showDock)
            .putBoolean("show_dock_drawer_btn", clamped.showDockDrawerBtn)
            .putFloat("icon_scale", clamped.iconScale)
            .putBoolean("show_home_labels", clamped.showHomeLabels)
            .putBoolean("show_drawer_labels", clamped.showDrawerLabels)
            .putBoolean("search_at_bottom", clamped.searchAtBottom)
            .putString("active_icon_pack", clamped.activeIconPack)
            .putBoolean("apply_pack_to_drawer", clamped.applyPackToDrawer)
            .putBoolean("material_you_mono", clamped.materialYouMonochrome)
            .putBoolean("double_tap_lock", clamped.doubleTapLock)
            .putInt("default_home_page_id", clamped.defaultHomePageId)
            .putString("active_theme_id", clamped.activeThemeId)
            .putFloat("theme_glass_frost", clamped.themeGlassFrost)
            .putString("theme_glass_polarity", clamped.themeGlassPolarity)
            .putString("theme_pixel_time", clamped.themePixelTime)
            .putString("theme_pixel_weather", clamped.themePixelWeather)
            .putString("theme_pixel_chrome", clamped.themePixelChrome)
            .putString("theme_pixel_holiday", clamped.themePixelHoliday)
            .putString("theme_pixel_todo_mode", clamped.themePixelTodoMode)
            .putFloat("theme_pixel_quest_opacity", clamped.themePixelQuestOpacity)
            .putString("badge_style", clamped.badgeStyle)
            .apply()
    }

    fun reloadFromPrefs() {
        synchronized(this) {
            _settings.value = read()
        }
    }

    fun isSpatialHomeV8Migrated(): Boolean = prefs.getBoolean("spatial_home_v8", false)

    fun markSpatialHomeV8Migrated() {
        prefs.edit().putBoolean("spatial_home_v8", true).apply()
    }

    fun isOccludedFreeItemsRepairedV1(): Boolean = prefs.getBoolean("occluded_items_repaired_v1", false)

    fun markOccludedFreeItemsRepairedV1() {
        prefs.edit().putBoolean("occluded_items_repaired_v1", true).apply()
    }

    fun getSidebarModuleOrder(): List<String> =
        prefs.getString("sidebar_module_order", null)
            .orEmpty()
            .split(",")
            .map { it.trim() }
            .filter { it.isNotEmpty() }

    fun saveSidebarModuleOrder(order: List<String>) {
        prefs.edit().putString("sidebar_module_order", order.joinToString(",")).apply()
    }
}
