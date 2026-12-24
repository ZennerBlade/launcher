package com.obsidian.launcher.ui.theme

import androidx.compose.ui.graphics.Color
import com.obsidian.launcher.ui.theme.thickglass.EncasedThickGlassTheme
import com.obsidian.launcher.ui.theme.thickglass.THICK_GLASS_THEME_ID
import com.obsidian.launcher.ui.theme.thickglass.ThickGlassPolarity
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class ThemeRegistryTest {

    @Test
    fun resolveNullAndUnknownFallBackToDefault() {
        assertEquals(ObsidianDefaultTheme, ThemeRegistry.resolve(null))
        assertEquals(ObsidianDefaultTheme, ThemeRegistry.resolve(""))
        assertEquals(ObsidianDefaultTheme, ThemeRegistry.resolve("non_existent_theme"))
    }

    @Test
    fun defaultThemeMatchesV1Contracts() {
        val def = ThemeRegistry.resolve(ThemeRegistry.DEFAULT_THEME_ID)
        assertEquals("obsidian_default", def.id)
        assertEquals(ThemeWidgetMode.NATIVE, def.widgets.mode)
        assertNull(def.wallpaper.wallpaperResId)
        assertNull(def.wallpaper.overlayBackdrop)
        assertFalse(def.icons.overridesUserIconPack)
        assertTrue(def.optics.enableAgslBevel)
        assertEquals(4, def.previewSwatches.size)
        assertEquals(PageTransitionStyle.NONE, def.motion.pageTransitionStyle)
        assertEquals(UnlockRevealStyle.NONE, def.motion.unlockRevealStyle)
        assertNull(ThemeRegistry.iconProviderFor(def.id))
        assertNull(ThemeRegistry.iconProviderFor(null))
    }

    @Test
    fun allThemesContainsDefaultAndHasUniqueIds() {
        assertTrue(ThemeRegistry.allThemes.contains(ObsidianDefaultTheme))
        val ids = ThemeRegistry.allThemes.map { it.id }
        assertEquals(ids.size, ids.toSet().size)
    }

    @Test
    fun encasedThickGlassUsesNativeSystemWallpaperAndIconProvider() {
        assertTrue(ThemeRegistry.allThemes.contains(EncasedThickGlassTheme))
        val resolved = ThemeRegistry.resolve(THICK_GLASS_THEME_ID)
        assertEquals(THICK_GLASS_THEME_ID, resolved.id)
        assertTrue(resolved.icons.overridesUserIconPack)
        assertNull(resolved.wallpaper.wallpaperResId)
        assertNull(resolved.wallpaper.overlayBackdrop)
        assertEquals(ThemeWidgetMode.NATIVE, resolved.widgets.mode)
        assertEquals(PageTransitionStyle.CRYSTAL_PRISM, resolved.motion.pageTransitionStyle)
        assertEquals(UnlockRevealStyle.CRYSTAL_BLOOM, resolved.motion.unlockRevealStyle)
        assertNotNull(ThemeRegistry.iconProviderFor(THICK_GLASS_THEME_ID))
    }

    @Test
    fun thickGlassPolarityAndContinuousFrostInterpolation() {
        val darkClear = ThemeRegistry.resolve(
            themeId = THICK_GLASS_THEME_ID,
            glassFrost = 0f,
            glassPolarity = "auto",
            systemWallpaperIsLight = false
        )
        val darkMid = ThemeRegistry.resolve(
            themeId = THICK_GLASS_THEME_ID,
            glassFrost = 0.5f,
            glassPolarity = "auto",
            systemWallpaperIsLight = false
        )
        val darkFrosted = ThemeRegistry.resolve(
            themeId = THICK_GLASS_THEME_ID,
            glassFrost = 1f,
            glassPolarity = "dark",
            systemWallpaperIsLight = true
        )
        assertFalse(darkClear.surfaces.isLightGlass)
        assertEquals(0f, darkClear.surfaces.glassFrostLevel, 1e-4f)
        assertEquals(Color(0xFFF6F4EF), darkClear.palette.wallpaperLabel)
        assertEquals(Color(0x16FFFFFF), darkClear.surfaces.spatialFillTop)
        assertEquals(Color(0x06FFFFFF), darkClear.surfaces.spatialFillBottom)

        assertEquals(0.5f, darkMid.surfaces.glassFrostLevel, 1e-4f)
        assertTrue(darkMid.surfaces.spatialFillTop.alpha > darkClear.surfaces.spatialFillTop.alpha)
        assertTrue(darkMid.surfaces.spatialFillTop.alpha < darkFrosted.surfaces.spatialFillTop.alpha)

        assertFalse(darkFrosted.surfaces.isLightGlass)
        assertEquals(1f, darkFrosted.surfaces.glassFrostLevel, 1e-4f)
        assertEquals(Color(0x32FFFFFF), darkFrosted.surfaces.spatialFillTop)
        assertEquals(Color(0x1EFFFFFF), darkFrosted.surfaces.spatialFillBottom)

        val lightClear = ThemeRegistry.resolve(
            themeId = THICK_GLASS_THEME_ID,
            glassFrost = 0f,
            glassPolarity = "light",
            systemWallpaperIsLight = false
        )
        val lightFrosted = ThemeRegistry.resolve(
            themeId = THICK_GLASS_THEME_ID,
            glassFrost = 1f,
            glassPolarity = "auto",
            systemWallpaperIsLight = true
        )
        assertTrue(lightClear.surfaces.isLightGlass)
        assertEquals(Color(0xFF18181B), lightClear.palette.wallpaperLabel)
        assertEquals(Color(0x57FFFFFF), lightClear.surfaces.spatialFillTop)
        assertTrue(lightFrosted.surfaces.isLightGlass)
        assertEquals(Color(0x94FFFFFF), lightFrosted.surfaces.spatialFillTop)
        assertEquals(Color(0x6BFFFFFF), lightFrosted.surfaces.spatialFillBottom)
    }

    @Test
    fun frostClampingAndUnknownPolarityFallBackCleanly() {
        assertEquals(3, ThickGlassPolarity.entries.size)
        assertEquals(ThickGlassPolarity.AUTO, ThickGlassPolarity.fromId(null))
        assertEquals(ThickGlassPolarity.AUTO, ThickGlassPolarity.fromId("unknown_polarity"))
        assertEquals(ThickGlassPolarity.DARK, ThickGlassPolarity.fromId("dark"))
        assertEquals(ThickGlassPolarity.LIGHT, ThickGlassPolarity.fromId("light"))

        val lowClamp = ThemeRegistry.resolve(
            themeId = THICK_GLASS_THEME_ID,
            glassFrost = -0.5f,
            glassPolarity = "unknown_polarity",
            systemWallpaperIsLight = false
        )
        val highClamp = ThemeRegistry.resolve(
            themeId = THICK_GLASS_THEME_ID,
            glassFrost = 2.0f,
            glassPolarity = "auto",
            systemWallpaperIsLight = false
        )
        assertEquals(0f, lowClamp.surfaces.glassFrostLevel, 1e-4f)
        assertEquals(1f, highClamp.surfaces.glassFrostLevel, 1e-4f)

        val explicitDefault = ThemeRegistry.resolve(
            themeId = THICK_GLASS_THEME_ID,
            glassFrost = 0f,
            glassPolarity = ThickGlassPolarity.AUTO.id,
            systemWallpaperIsLight = false
        )
        assertEquals(explicitDefault.palette, lowClamp.palette)
        assertEquals(explicitDefault.surfaces, lowClamp.surfaces)
        assertEquals(explicitDefault.previewSwatches, lowClamp.previewSwatches)
    }
}
