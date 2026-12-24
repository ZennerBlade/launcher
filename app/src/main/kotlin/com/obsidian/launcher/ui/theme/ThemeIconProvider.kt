package com.obsidian.launcher.ui.theme

import android.content.Context
import android.graphics.Bitmap
import com.obsidian.launcher.core.model.ComponentKey

/**
 * Optional built-in icon provider attached to a [LauncherThemeSpec].
 * Implementations supply curated bespoke icons for key apps plus a per-theme
 * procedural decorator fallback for unmapped apps.
 */
interface ThemeIconProvider {
    val providerId: String
    suspend fun resolveIcon(
        context: Context,
        key: ComponentKey,
        fallbackBitmap: suspend () -> Bitmap?,
        sizePx: Int
    ): Bitmap?
}
