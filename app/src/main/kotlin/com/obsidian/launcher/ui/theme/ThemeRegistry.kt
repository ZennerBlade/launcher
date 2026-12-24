package com.obsidian.launcher.ui.theme

import com.obsidian.launcher.ui.theme.thickglass.EncasedThickGlassTheme
import com.obsidian.launcher.ui.theme.thickglass.THICK_GLASS_THEME_ID
import com.obsidian.launcher.ui.theme.thickglass.ThickGlassIconProvider
import com.obsidian.launcher.ui.theme.thickglass.buildThickGlassThemeSpec

/**
 * Single registry of all built-in Obsidian Launcher themes packed inside `:app`.
 * Adding a new theme registers its [LauncherThemeSpec] in [allThemes] and optional
 * [ThemeIconProvider] in [iconProviders].
 */
object ThemeRegistry {
    const val DEFAULT_THEME_ID = "obsidian_default"

    val allThemes: List<LauncherThemeSpec> = listOf(
        ObsidianDefaultTheme,
        EncasedThickGlassTheme
    )

    private val iconProviders: Map<String, ThemeIconProvider> = mapOf(
        THICK_GLASS_THEME_ID to ThickGlassIconProvider()
    )

    fun resolve(themeId: String?): LauncherThemeSpec =
        allThemes.firstOrNull { it.id == themeId } ?: ObsidianDefaultTheme

    fun resolve(
        themeId: String?,
        shelfSurface: String?,
        glassPolarity: String? = null,
        systemWallpaperIsLight: Boolean = false
    ): LauncherThemeSpec =
        if (themeId == THICK_GLASS_THEME_ID) {
            buildThickGlassThemeSpec(
                shelfSurface = shelfSurface,
                glassPolarity = glassPolarity,
                systemWallpaperIsLight = systemWallpaperIsLight
            )
        } else {
            resolve(themeId)
        }

    fun iconProviderFor(themeId: String?): ThemeIconProvider? =
        if (themeId == null) null else iconProviders[themeId]
}
