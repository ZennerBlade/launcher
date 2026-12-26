package com.obsidian.launcher.ui.todo.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.ExperimentalTextApi
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontVariation
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp
import com.obsidian.launcher.R
import com.obsidian.launcher.core.todo.model.AppThemeMode

@Immutable
data class TodoPalette(
    val isDark: Boolean,
    val bgGround: Color,
    val bgSurface: Color,
    val bgRecessed: Color,
    val bgScrim: Color,
    val borderHairline: Color,
    val borderStrong: Color,
    val inkPrimary: Color,
    val inkSecondary: Color,
    val inkMuted: Color,
    val accentInk: Color,
    val accentSoft: Color,
    val onAccent: Color,
    val overdueInk: Color,
    val overdueSoft: Color,
    val successInk: Color,
    val successSoft: Color,
    val onSuccess: Color,
    val dangerInk: Color,
    val dangerSoft: Color
)

val GraphiteStudioPalette = TodoPalette(
    isDark = true,
    bgGround = Color(0xFF12151B),
    bgSurface = Color(0xFF1A1E26),
    bgRecessed = Color(0xFF0E1116),
    bgScrim = Color(0x9E06080C),
    borderHairline = Color(0xFF272D39),
    borderStrong = Color(0xFF374051),
    inkPrimary = Color(0xFFEEF1F6),
    inkSecondary = Color(0xFF8E99AB),
    inkMuted = Color(0xFF687387),
    accentInk = Color(0xFF5B9BFF),
    accentSoft = Color(0x245B9BFF),
    onAccent = Color(0xFF0A1220),
    overdueInk = Color(0xFFF59E0B),
    overdueSoft = Color(0x24F59E0B),
    successInk = Color(0xFF2DD4BF),
    successSoft = Color(0x242DD4BF),
    onSuccess = Color(0xFF07201C),
    dangerInk = Color(0xFFF87171),
    dangerSoft = Color(0x24F87171)
)

val MineralDaylightPalette = TodoPalette(
    isDark = false,
    bgGround = Color(0xFFF5F6F8),
    bgSurface = Color(0xFFFFFFFF),
    bgRecessed = Color(0xFFECEFF4),
    bgScrim = Color(0x5C14181F),
    borderHairline = Color(0xFFE2E6EC),
    borderStrong = Color(0xFFC9D1DD),
    inkPrimary = Color(0xFF14181F),
    inkSecondary = Color(0xFF5A6475),
    inkMuted = Color(0xFF768092),
    accentInk = Color(0xFF1D4ED8),
    accentSoft = Color(0x1A1D4ED8),
    onAccent = Color(0xFFFFFFFF),
    overdueInk = Color(0xFFB45309),
    overdueSoft = Color(0x1AB45309),
    successInk = Color(0xFF0F766E),
    successSoft = Color(0x1A0F766E),
    onSuccess = Color(0xFFFFFFFF),
    dangerInk = Color(0xFFDC2626),
    dangerSoft = Color(0x1ADC2626)
)

val LocalTodoPalette = staticCompositionLocalOf { GraphiteStudioPalette }

@OptIn(ExperimentalTextApi::class)
val FigtreeFontFamily: FontFamily = FontFamily(
    Font(
        resId = R.font.figtree_variable,
        weight = FontWeight.Normal,
        variationSettings = FontVariation.Settings(FontVariation.weight(400))
    ),
    Font(
        resId = R.font.figtree_variable,
        weight = FontWeight.Medium,
        variationSettings = FontVariation.Settings(FontVariation.weight(500))
    ),
    Font(
        resId = R.font.figtree_variable,
        weight = FontWeight.SemiBold,
        variationSettings = FontVariation.Settings(FontVariation.weight(600))
    ),
    Font(
        resId = R.font.figtree_variable,
        weight = FontWeight.Bold,
        variationSettings = FontVariation.Settings(FontVariation.weight(700))
    )
)

private val TodoTypography = Typography(
    headlineMedium = TextStyle(
        fontFamily = FigtreeFontFamily,
        fontWeight = FontWeight.Bold,
        fontSize = 26.sp,
        lineHeight = 32.sp,
        letterSpacing = (-0.65).sp
    ),
    titleLarge = TextStyle(
        fontFamily = FigtreeFontFamily,
        fontWeight = FontWeight.Bold,
        fontSize = 19.sp,
        lineHeight = 25.sp,
        letterSpacing = (-0.35).sp
    ),
    titleMedium = TextStyle(
        fontFamily = FigtreeFontFamily,
        fontWeight = FontWeight.SemiBold,
        fontSize = 16.sp,
        lineHeight = 22.sp,
        letterSpacing = (-0.15).sp
    ),
    titleSmall = TextStyle(
        fontFamily = FigtreeFontFamily,
        fontWeight = FontWeight.SemiBold,
        fontSize = 13.5.sp,
        lineHeight = 18.sp
    ),
    bodyLarge = TextStyle(
        fontFamily = FigtreeFontFamily,
        fontWeight = FontWeight.Medium,
        fontSize = 15.5.sp,
        lineHeight = 22.sp,
        letterSpacing = (-0.1).sp
    ),
    bodyMedium = TextStyle(
        fontFamily = FigtreeFontFamily,
        fontWeight = FontWeight.Normal,
        fontSize = 14.5.sp,
        lineHeight = 21.sp
    ),
    bodySmall = TextStyle(
        fontFamily = FigtreeFontFamily,
        fontWeight = FontWeight.Normal,
        fontSize = 13.sp,
        lineHeight = 18.sp
    ),
    labelMedium = TextStyle(
        fontFamily = FigtreeFontFamily,
        fontWeight = FontWeight.Medium,
        fontSize = 12.sp,
        lineHeight = 16.sp,
        letterSpacing = 0.1.sp
    ),
    labelSmall = TextStyle(
        fontFamily = FigtreeFontFamily,
        fontWeight = FontWeight.Medium,
        fontSize = 11.5.sp,
        lineHeight = 15.sp
    )
)

@Composable
fun ObsidianTodoTheme(
    themeMode: AppThemeMode = AppThemeMode.DARK,
    content: @Composable () -> Unit
) {
    val useDark = when (themeMode) {
        AppThemeMode.SYSTEM -> isSystemInDarkTheme()
        AppThemeMode.DARK -> true
        AppThemeMode.LIGHT -> false
    }
    val palette = if (useDark) GraphiteStudioPalette else MineralDaylightPalette
    val colorScheme = if (useDark) {
        darkColorScheme(
            primary = palette.accentInk,
            onPrimary = palette.onAccent,
            background = palette.bgGround,
            onBackground = palette.inkPrimary,
            surface = palette.bgSurface,
            onSurface = palette.inkPrimary,
            surfaceVariant = palette.bgRecessed,
            onSurfaceVariant = palette.inkSecondary,
            outline = palette.borderHairline,
            error = palette.dangerInk
        )
    } else {
        lightColorScheme(
            primary = palette.accentInk,
            onPrimary = palette.onAccent,
            background = palette.bgGround,
            onBackground = palette.inkPrimary,
            surface = palette.bgSurface,
            onSurface = palette.inkPrimary,
            surfaceVariant = palette.bgRecessed,
            onSurfaceVariant = palette.inkSecondary,
            outline = palette.borderHairline,
            error = palette.dangerInk
        )
    }

    CompositionLocalProvider(LocalTodoPalette provides palette) {
        MaterialTheme(
            colorScheme = colorScheme,
            typography = TodoTypography,
            content = content
        )
    }
}
