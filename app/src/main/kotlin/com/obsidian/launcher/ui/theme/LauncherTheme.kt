package com.obsidian.launcher.ui.theme

import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

enum class ThemeWidgetMode {
    NATIVE,
    FRAMED,
    SHADER_RESKIN
}

enum class PageTransitionStyle {
    NONE,
    CRYSTAL_PRISM,
    PIXEL_SLIDE
}

enum class UnlockRevealStyle {
    NONE,
    CRYSTAL_BLOOM,
    CITY_LIGHTS_WAKE
}

@Immutable
data class ThemePalette(
    val accent: Color = Color(0xFFF2F2F5),
    val accentDeep: Color = Color(0xFFDCDCE2),
    val accentSoft: Color = Color(0x26F2F2F5),
    val accentBorder: Color = Color(0x52FFFFFF),
    val onAccent: Color = Color(0xFF0E0E10),
    val textPrimary: Color = Color(0xFFF4F4F5),
    val textSecondary: Color = Color(0xFF98989F),
    val wallpaperLabel: Color = Color(0xFFF8FAFC),
    val wallpaperLabelShadow: Color = Color(0xA6000000),
    val danger: Color = Color(0xFFFF5C5C),
    val statusSuccess: Color = Color(0xFF34D399),
    val statusSuccessSoft: Color = Color(0x2034D399),
    val statusSuccessText: Color = Color(0xFF6EE7B7),
    val scrimBackdrop: Color = Color(0x8F050505),
    val specularTop: Color = Color(0x52FFFFFF),
    val specularSide: Color = Color(0x18FFFFFF),
    val windowBg: Color = Color(0xFF0A0A0D),
    val surfaceBg: Color = Color(0xFF141418)
)

@Immutable
data class ThemeSurfaces(
    // Spatial cards (Shelves & Widget Hub)
    val spatialCornerRadius: Dp = 26.dp,
    val shelfCornerRadius: Dp = 24.dp,
    val spatialFillTop: Color = Color(0xAD18181D),
    val spatialFillBottom: Color = Color(0xBD101014),
    val stackedSpatialFillTop: Color = Color(0xC7141419),
    val stackedSpatialFillBottom: Color = Color(0xD40E0E12),
    val spatialRimStops: List<Pair<Float, Color>> = listOf(
        0.00f to Color(0x68FFFFFF),
        0.40f to Color(0x1AFFFFFF),
        0.72f to Color(0x12FFFFFF),
        1.00f to Color(0x3DFFFFFF)
    ),
    val spatialSheenStops: List<Pair<Float, Color>> = listOf(
        0.00f to Color(0x14FFFFFF),
        0.35f to Color(0x00FFFFFF),
        1.00f to Color(0x07FFFFFF)
    ),
    val spatialBorderWidth: Dp = 0.9.dp,
    val shelfHeaderText: Color = Color(0x88FFFFFF),
    val shelfHoverBorder: Color = Color(0x70FFFFFF),

    // Glass primitives (ObsidianGlassCard)
    val glassCornerRadius: Dp = 22.dp,
    val glassTopColor: Color = Color(0x9E1E1E22),
    val glassBottomColor: Color = Color(0x8C121215),
    val glassRimTop: Color = Color(0x52FFFFFF),
    val glassRimMid: Color = Color(0x14FFFFFF),
    val glassRimBottom: Color = Color(0x2EFFFFFF),
    val glassBorderWidth: Dp = 0.85.dp,

    // Persistent Dock
    val dockCornerRadius: Dp = 28.dp,
    val dockTopColor: Color = Color(0xA61E1E22),
    val dockBottomColor: Color = Color(0x8C121215),
    val dockRimTop: Color = Color(0x4DFFFFFF),
    val dockRimMid: Color = Color(0x14FFFFFF),
    val dockRimBottom: Color = Color(0x2BFFFFFF),
    val dockBorderWidth: Dp = 0.85.dp,
    val dockDrawerBtnBg: Color = Color(0x22FFFFFF),

    // Page Indicator Pill
    val indicatorBg: Color = Color(0x88121216),
    val indicatorBorder: Color = Color(0x28FFFFFF),
    val indicatorInactiveDot: Color = Color(0x52FFFFFF),
    val indicatorSidebarTint: Color = Color(0x6EFFFFFF),

    // Folders (Open & Closed)
    val folderCardCornerRadius: Dp = 30.dp,
    val folderOcclusionColor: Color = Color(0x7A09090D),
    val folderTintTop: Color = Color(0xA615151A),
    val folderTintBottom: Color = Color(0xB80E0E12),
    val folderSheenStops: List<Pair<Float, Color>> = listOf(
        0.00f to Color(0x20FFFFFF),
        0.28f to Color(0x08FFFFFF),
        0.55f to Color(0x00FFFFFF),
        1.00f to Color(0x0CFFFFFF)
    ),
    val folderRimStops: List<Pair<Float, Color>> = listOf(
        0.00f to Color(0xA8FFFFFF),
        0.36f to Color(0x22FFFFFF),
        0.68f to Color(0x16FFFFFF),
        1.00f to Color(0x6CFFFFFF)
    ),
    val folderClosedTopColor: Color = Color(0xB8202026),
    val folderClosedBottomColor: Color = Color(0xA8111115),
    val folderClosedRimTop: Color = Color(0x70FFFFFF),
    val folderClosedRimMid: Color = Color(0x1CFFFFFF),
    val folderClosedRimBottom: Color = Color(0x42FFFFFF),
    val folderClosedSheenStops: List<Pair<Float, Color>> = listOf(
        0.00f to Color(0x18FFFFFF),
        0.50f to Color(0x00FFFFFF),
        1.00f to Color(0x08FFFFFF)
    ),

    // Spotlight Context Menu
    val menuCornerRadius: Dp = 22.dp,
    val menuRowCornerRadius: Dp = 14.dp,
    val menuTintTop: Color = Color(0xA417171D),
    val menuTintBottom: Color = Color(0xB60F0F14),
    val menuSheenStops: List<Pair<Float, Color>> = listOf(
        0.00f to Color(0x22FFFFFF),
        0.30f to Color(0x08FFFFFF),
        0.56f to Color(0x00FFFFFF),
        1.00f to Color(0x0EFFFFFF)
    ),
    val menuRimStops: List<Pair<Float, Color>> = listOf(
        0.00f to Color(0xB0FFFFFF),
        0.36f to Color(0x24FFFFFF),
        0.68f to Color(0x18FFFFFF),
        1.00f to Color(0x72FFFFFF)
    ),
    val menuOcclusionColor: Color = Color(0x8209090D),
    val menuScrimAlpha: Float = 0.46f,

    // App Drawer
    val drawerBgTop: Color = Color(0xD90A0A0B),
    val drawerBgMid: Color = Color(0xCC0D0D0E),
    val drawerBgBottom: Color = Color(0xE0080809),
    val drawerTabTint: Color = Color(0x42101013),
    val drawerTabLensTop: Color = Color(0x36FFFFFF),
    val drawerTabLensBottom: Color = Color(0x22FFFFFF),
    val drawerSearchTint: Color = Color(0x2E121216),
    val drawerSearchFocusedTint: Color = Color(0x4616161A),
    val drawerStatusMask: Color = Color(0xD909090A),
    val drawerBottomCap: Color = Color(0xF0080809),
    val drawerTextPrimary: Color = Color(0xFFF4F4F5),
    val drawerTextSecondary: Color = Color(0xFFA1A1AA),
    val drawerSectionHeader: Color = Color(0x47FFFFFF),

    // Left Widget Sidebar
    val sidebarCornerRadius: Dp = 30.dp,
    val sidebarBgTop: Color = Color(0x780B0B10),
    val sidebarBgMid: Color = Color(0x620E0E14),
    val sidebarBgBottom: Color = Color(0x8008080C),
    val sidebarSheenStops: List<Pair<Float, Color>> = listOf(
        0.00f to Color(0x16FFFFFF),
        0.38f to Color(0x00FFFFFF),
        1.00f to Color(0x09FFFFFF)
    ),
    val sidebarRimStops: List<Pair<Float, Color>> = listOf(
        0.00f to Color(0x5CFFFFFF),
        0.42f to Color(0x1EFFFFFF),
        0.75f to Color(0x16FFFFFF),
        1.00f to Color(0x3EFFFFFF)
    ),
    val sidebarBlurRadius: Dp = 24.dp,

    // Settings Sheet
    val settingsBgTop: Color = Color(0xEB0A0A0D),
    val settingsBgMid: Color = Color(0xDE0D0D11),
    val settingsBgBottom: Color = Color(0xF008080A),
    val settingsCardTop: Color = Color(0xA619191E),
    val settingsCardBottom: Color = Color(0x8C111115),
    val settingsHeaderTop: Color = Color(0xD60A0A0D),
    val settingsTextPrimary: Color = Color(0xFFF4F4F5),
    val settingsTextSecondary: Color = Color(0xFF98989F),
    val settingsControlTrackBg: Color = Color(0x1CFFFFFF),
    val settingsControlTrackBorder: Color = Color(0x1EFFFFFF),
    val settingsRowBg: Color = Color(0x10FFFFFF),
    val settingsRowSelectedBg: Color = Color(0x1EFFFFFF),
    val settingsInactiveInk: Color = Color(0xA6FFFFFF),
    val settingsOutlineSubtle: Color = Color(0x33FFFFFF),

    // Thick Molded 3D Glass flags (Encased Thick Glass theme)
    val useThickMoldedGlass: Boolean = false,
    val glassFrostLevel: Float = 0f,
    val isLightGlass: Boolean = false,

    // Pixel City chrome flags (Nocturne 8-Bit theme)
    val usePixelChrome: Boolean = false,
    val pixelChromeStyle: String = "clean"
)

@Immutable
data class ThemeGlassOptics(
    val enableAgslBevel: Boolean = true,
    val folderBlurRadius: Dp = 16.dp,
    val folderBevelWidth: Dp = 26.dp,
    val folderBevelRefractionStrength: Dp = 22.dp,
    val folderSaturationBoost: Float = 1.24f,
    val folderRimLightStrength: Float = 1.05f,
    val menuBlurRadius: Dp = 16.dp,
    val bevelWidth: Dp = 20.dp,
    val bevelRefractionStrength: Dp = 18.dp,
    val saturationBoost: Float = 1.22f,
    val rimLightStrength: Float = 1.05f
)

@Immutable
data class ThemeIconSpec(
    val defaultCornerRadius: Dp = 14.dp,
    val overridesUserIconPack: Boolean = false,
    val useNearestFilter: Boolean = false
)

@Immutable
data class ThemeWallpaperSpec(
    val wallpaperResId: Int? = null,
    val overlayBackdrop: (@Composable () -> Unit)? = null
)

@Immutable
data class ThemeWidgetPolicy(
    val mode: ThemeWidgetMode = ThemeWidgetMode.NATIVE
)

@Immutable
data class ThemeMotionSpec(
    val drawerOpenDamping: Float = 0.88f,
    val drawerOpenStiffness: Float = 480f,
    val drawerCloseDamping: Float = 0.94f,
    val drawerCloseStiffness: Float = 620f,
    val sidebarOpenDamping: Float = 0.90f,
    val sidebarOpenStiffness: Float = 460f,
    val sidebarCloseDamping: Float = 0.92f,
    val sidebarCloseStiffness: Float = 520f,
    val shelfShiftDamping: Float = 0.72f,
    val shelfShiftStiffness: Float = 420f,
    val pageTransitionStyle: PageTransitionStyle = PageTransitionStyle.NONE,
    val unlockRevealStyle: UnlockRevealStyle = UnlockRevealStyle.NONE
)

@Immutable
data class LauncherThemeSpec(
    val id: String,
    val name: String,
    val tagline: String,
    val previewSwatches: List<Color>,
    val palette: ThemePalette = ThemePalette(),
    val surfaces: ThemeSurfaces = ThemeSurfaces(),
    val optics: ThemeGlassOptics = ThemeGlassOptics(),
    val icons: ThemeIconSpec = ThemeIconSpec(),
    val wallpaper: ThemeWallpaperSpec = ThemeWallpaperSpec(),
    val widgets: ThemeWidgetPolicy = ThemeWidgetPolicy(),
    val motion: ThemeMotionSpec = ThemeMotionSpec()
)

val ObsidianDefaultTheme = LauncherThemeSpec(
    id = ThemeRegistry.DEFAULT_THEME_ID,
    name = "Obsidian Default",
    tagline = "Smoked obsidian glass & platinum monochrome",
    previewSwatches = listOf(
        Color(0xFF0A0A0D),
        Color(0xFF1A1A20),
        Color(0xFF3A3A44),
        Color(0xFFF2F2F5)
    )
)

val LocalLauncherTheme = staticCompositionLocalOf { ObsidianDefaultTheme }
