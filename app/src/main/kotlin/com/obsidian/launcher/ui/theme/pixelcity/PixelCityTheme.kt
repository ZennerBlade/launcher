package com.obsidian.launcher.ui.theme.pixelcity

import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import com.obsidian.launcher.ui.theme.LauncherThemeSpec
import com.obsidian.launcher.ui.theme.PageTransitionStyle
import com.obsidian.launcher.ui.theme.ThemeIconSpec
import com.obsidian.launcher.ui.theme.ThemeMotionSpec
import com.obsidian.launcher.ui.theme.ThemePalette
import com.obsidian.launcher.ui.theme.ThemeSurfaces
import com.obsidian.launcher.ui.theme.ThemeWallpaperSpec
import com.obsidian.launcher.ui.theme.ThemeWidgetMode
import com.obsidian.launcher.ui.theme.ThemeWidgetPolicy
import com.obsidian.launcher.ui.theme.UnlockRevealStyle

const val PIXEL_CITY_THEME_ID = "nocturne_8bit"

val Nocturne8BitTheme: LauncherThemeSpec = buildPixelCityThemeSpec(PixelCityChrome.CLEAN.id)

fun buildPixelCityThemeSpec(chromeStyle: String? = PixelCityChrome.CLEAN.id): LauncherThemeSpec {
    val chrome = PixelCityChrome.fromId(chromeStyle)
    val isRpg = chrome == PixelCityChrome.RPG
    val isMinimal = chrome == PixelCityChrome.MINIMAL

    val shelfFillTop = when (chrome) {
        PixelCityChrome.RPG -> Color(0xEB0C1024)
        PixelCityChrome.MINIMAL -> Color.Transparent
        PixelCityChrome.CLEAN -> Color(0xA60A0D18)
    }
    val shelfFillBottom = when (chrome) {
        PixelCityChrome.RPG -> Color(0xF0090C1C)
        PixelCityChrome.MINIMAL -> Color.Transparent
        PixelCityChrome.CLEAN -> Color(0xB8080A14)
    }
    val shelfBorder = when (chrome) {
        PixelCityChrome.RPG -> Color(0xFFDCE4FA)
        PixelCityChrome.MINIMAL -> Color.Transparent
        PixelCityChrome.CLEAN -> Color(0x36B0C0EB)
    }
    val dockTop = when (chrome) {
        PixelCityChrome.RPG -> Color(0xF20C1024)
        PixelCityChrome.MINIMAL -> Color(0x8F080B14)
        PixelCityChrome.CLEAN -> Color(0xCC0B0F1C)
    }
    val dockBottom = when (chrome) {
        PixelCityChrome.RPG -> Color(0xF5080B18)
        PixelCityChrome.MINIMAL -> Color(0x9E060810)
        PixelCityChrome.CLEAN -> Color(0xD8080B14)
    }
    val dockBorder = when (chrome) {
        PixelCityChrome.RPG -> Color(0xFFDCE4FA)
        PixelCityChrome.MINIMAL -> Color(0x387A8AB8)
        PixelCityChrome.CLEAN -> Color(0x47A8BEF5)
    }

    return LauncherThemeSpec(
        id = PIXEL_CITY_THEME_ID,
        name = "Nocturne 8-Bit",
        tagline = "Live palette-cycling pixel skyline & 96×96 diegetic objects",
        previewSwatches = listOf(
            Color(0xFF090D20),
            Color(0xFF1E2957),
            Color(0xFFE8AE4C),
            Color(0xFFF0E4C8)
        ),
        palette = ThemePalette(
            accent = Color(0xFFF2BA5A),
            accentDeep = Color(0xFFD99A3B),
            accentSoft = Color(0x28F2BA5A),
            accentBorder = Color(0x66F2BA5A),
            onAccent = Color(0xFF0A0D18),
            textPrimary = Color(0xFFF4ECD8),
            textSecondary = Color(0xFF9AA8CC),
            wallpaperLabel = Color(0xFFEDE6D6),
            wallpaperLabelShadow = Color(0xE604060E),
            danger = Color(0xFFD94352),
            statusSuccess = Color(0xFF5FD196),
            statusSuccessSoft = Color(0x245FD196),
            statusSuccessText = Color(0xFFA8F0C4),
            scrimBackdrop = Color(0xA605070E),
            specularTop = Color(0x40F4ECD8),
            specularSide = Color(0x1CF4ECD8),
            windowBg = Color(0xFF060810),
            surfaceBg = Color(0xFF0E1324)
        ),
        surfaces = ThemeSurfaces(
            spatialCornerRadius = 8.dp,
            shelfCornerRadius = 8.dp,
            spatialFillTop = shelfFillTop,
            spatialFillBottom = shelfFillBottom,
            stackedSpatialFillTop = if (isRpg) Color(0xF20C1024) else Color(0xD90A0E1D),
            stackedSpatialFillBottom = if (isRpg) Color(0xF7080B18) else Color(0xE3070A16),
            spatialRimStops = listOf(
                0.00f to shelfBorder,
                1.00f to shelfBorder
            ),
            spatialSheenStops = listOf(
                0.00f to Color.Transparent,
                1.00f to Color.Transparent
            ),
            spatialBorderWidth = if (isRpg) 1.6.dp else if (isMinimal) 0.dp else 1.dp,
            shelfHeaderText = if (isRpg) Color(0xFFFFD98A) else Color(0xCC9EB0D8),
            shelfHoverBorder = Color(0xCCF2BA5A),

            glassCornerRadius = 10.dp,
            glassTopColor = Color(0xE00C1022),
            glassBottomColor = Color(0xE8080B16),
            glassRimTop = Color(0x4FB0C0EB),
            glassRimMid = Color(0x286E82B8),
            glassRimBottom = Color(0x36B0C0EB),
            glassBorderWidth = 1.dp,

            dockCornerRadius = 10.dp,
            dockTopColor = dockTop,
            dockBottomColor = dockBottom,
            dockRimTop = dockBorder,
            dockRimMid = dockBorder,
            dockRimBottom = dockBorder,
            dockBorderWidth = if (isRpg) 1.6.dp else 1.dp,
            dockDrawerBtnBg = Color(0x24F2BA5A),

            indicatorBg = if (isRpg) Color(0xF00C1024) else Color(0xCC0A0E1E),
            indicatorBorder = if (isRpg) Color(0xFFDCE4FA) else Color(0x45A8BEF5),
            indicatorInactiveDot = Color(0x668E9DC7),
            indicatorSidebarTint = Color(0xCCE0D6C0),

            folderCardCornerRadius = 10.dp,
            folderOcclusionColor = Color(0xA605070E),
            folderTintTop = Color(0xE60D1226),
            folderTintBottom = Color(0xF0080B18),
            folderRimStops = listOf(
                0.00f to Color(0x66B0C0EB),
                1.00f to Color(0x406E82B8)
            ),
            folderClosedTopColor = Color(0xD911172E),
            folderClosedBottomColor = Color(0xE60A0E1E),
            folderClosedRimTop = Color(0x66B0C0EB),
            folderClosedRimMid = Color(0x387A8AB8),
            folderClosedRimBottom = Color(0x406E82B8),

            menuCornerRadius = 10.dp,
            menuRowCornerRadius = 6.dp,
            menuTintTop = Color(0xEB0E1328),
            menuTintBottom = Color(0xF2090C1A),
            menuRimStops = listOf(
                0.00f to Color(0x66B0C0EB),
                1.00f to Color(0x406E82B8)
            ),

            drawerBgTop = Color(0xEB080B16),
            drawerBgMid = Color(0xE60B1022),
            drawerBgBottom = Color(0xF2060810),
            drawerTextPrimary = Color(0xFFF4ECD8),
            drawerTextSecondary = Color(0xFF9AA8CC),
            drawerSectionHeader = Color(0x70F2BA5A),

            sidebarCornerRadius = 10.dp,
            sidebarBgTop = Color(0xC4080B19),
            sidebarBgMid = Color(0xBD0A0F20),
            sidebarBgBottom = Color(0xD1060812),
            sidebarSheenStops = listOf(
                0.00f to Color.Transparent,
                1.00f to Color.Transparent
            ),

            settingsBgTop = Color(0xF5080B16),
            settingsBgMid = Color(0xF20B1020),
            settingsBgBottom = Color(0xF8060810),
            settingsCardTop = Color(0xCC11162B),
            settingsCardBottom = Color(0xD40C1020),
            settingsHeaderTop = Color(0xE6080B16),
            settingsTextPrimary = Color(0xFFF4ECD8),
            settingsTextSecondary = Color(0xFF9AA8CC),
            settingsControlTrackBg = Color(0x1EA8BEF5),
            settingsControlTrackBorder = Color(0x2EA8BEF5),
            settingsRowBg = Color(0x14B0C0EB),
            settingsRowSelectedBg = Color(0x1AF2BA5A),
            settingsInactiveInk = Color(0xCCD4DDF0),
            settingsOutlineSubtle = Color(0x40B0C0EB),

            useThickMoldedGlass = false,
            glassFrostLevel = 0f,
            isLightGlass = false,
            usePixelChrome = true,
            pixelChromeStyle = chrome.id
        ),
        icons = ThemeIconSpec(
            defaultCornerRadius = 0.dp,
            overridesUserIconPack = true,
            useNearestFilter = true
        ),
        wallpaper = ThemeWallpaperSpec(
            overlayBackdrop = { PixelCityBackdrop() }
        ),
        widgets = ThemeWidgetPolicy(
            mode = ThemeWidgetMode.NATIVE
        ),
        motion = ThemeMotionSpec(
            pageTransitionStyle = PageTransitionStyle.PIXEL_SLIDE,
            unlockRevealStyle = UnlockRevealStyle.CITY_LIGHTS_WAKE
        )
    )
}
