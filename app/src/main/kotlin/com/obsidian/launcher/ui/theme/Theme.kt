package com.obsidian.launcher.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.remember

@Composable
fun ObsidianTheme(
    theme: LauncherThemeSpec = ObsidianDefaultTheme,
    content: @Composable () -> Unit
) {
    val colorScheme = remember(theme.palette) {
        darkColorScheme(
            primary = theme.palette.accent,
            onPrimary = theme.palette.onAccent,
            background = theme.palette.windowBg,
            onBackground = theme.palette.textPrimary,
            surface = theme.palette.surfaceBg,
            onSurface = theme.palette.textPrimary,
            onSurfaceVariant = theme.palette.textSecondary,
            error = theme.palette.danger
        )
    }
    CompositionLocalProvider(LocalLauncherTheme provides theme) {
        MaterialTheme(
            colorScheme = colorScheme,
            content = content
        )
    }
}
