package com.obsidian.launcher.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import com.obsidian.launcher.ui.glass.GlassColors

private val ObsidianColorScheme = darkColorScheme(
    primary = GlassColors.Accent,
    onPrimary = Color(0xFF0E0E10),
    background = Color(0xFF0A0A0D),
    onBackground = GlassColors.TextPrimary,
    surface = Color(0xFF141418),
    onSurface = GlassColors.TextPrimary,
    onSurfaceVariant = GlassColors.TextSecondary,
    error = GlassColors.Danger
)

@Composable
fun ObsidianTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = ObsidianColorScheme,
        content = content
    )
}
