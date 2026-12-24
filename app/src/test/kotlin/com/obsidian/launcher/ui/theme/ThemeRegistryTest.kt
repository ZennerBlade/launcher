package com.obsidian.launcher.ui.theme

import androidx.compose.ui.graphics.Color
import com.obsidian.launcher.ui.theme.thickglass.EncasedThickGlassTheme
import com.obsidian.launcher.ui.theme.thickglass.THICK_GLASS_THEME_ID
import com.obsidian.launcher.ui.theme.thickglass.ThickGlassPolarity
import com.obsidian.launcher.ui.theme.thickglass.ThickGlassShelfSurface
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotEquals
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
    fun thickGlassPolarityAndSurfaceVariants() {
        val autoDark = ThemeRegistry.resolve(
            themeId = THICK_GLASS_THEME_ID,
            shelfSurface = "clear",
            glassPolarity = "auto",
            systemWallpaperIsLight = false
        )
        val autoLight = ThemeRegistry.resolve(
            themeId = THICK_GLASS_THEME_ID,
            shelfSurface = "frosted",
            glassPolarity = "auto",
            systemWallpaperIsLight = true
        )
        assertFalse(autoDark.surfaces.isLightGlass)
        assertEquals(Color(0xFFF6F4EF), autoDark.palette.wallpaperLabel)
        assertEquals(Color(0x16FFFFFF), autoDark.surfaces.spatialFillTop)
        assertEquals(Color(0x06FFFFFF), autoDark.surfaces.spatialFillBottom)

        assertTrue(autoLight.surfaces.isLightGlass)
        assertEquals(Color(0xFF18181B), autoLight.palette.wallpaperLabel)
        assertEquals(Color(0x94FFFFFF), autoLight.surfaces.spatialFillTop)
        assertEquals(Color(0x6BFFFFFF), autoLight.surfaces.spatialFillBottom)

        val lightClear = ThemeRegistry.resolve(
            themeId = THICK_GLASS_THEME_ID,
            shelfSurface = "clear",
            glassPolarity = "light",
            systemWallpaperIsLight = false
        )
        val darkFrosted = ThemeRegistry.resolve(
            themeId = THICK_GLASS_THEME_ID,
            shelfSurface = "frosted",
            glassPolarity = "dark",
            systemWallpaperIsLight = true
        )
        assertTrue(lightClear.surfaces.isLightGlass)
        assertEquals(Color(0xFF18181B), lightClear.palette.wallpaperLabel)
        assertEquals(Color(0x57FFFFFF), lightClear.surfaces.spatialFillTop)
        assertNotEquals(lightClear.surfaces.spatialFillTop.alpha, autoLight.surfaces.spatialFillTop.alpha)

        assertFalse(darkFrosted.surfaces.isLightGlass)
        assertEquals(Color(0xFFF6F4EF), darkFrosted.palette.wallpaperLabel)
        assertEquals(Color(0x32FFFFFF), darkFrosted.surfaces.spatialFillTop)
        assertEquals(Color(0x1EFFFFFF), darkFrosted.surfaces.spatialFillBottom)
    }

    @Test
    fun unknownPolarityAndShelfFallBackToDefaults() {
        assertEquals(3, ThickGlassPolarity.entries.size)
        assertEquals(ThickGlassPolarity.AUTO, ThickGlassPolarity.fromId(null))
        assertEquals(ThickGlassPolarity.AUTO, ThickGlassPolarity.fromId("unknown_polarity"))
        assertEquals(ThickGlassPolarity.DARK, ThickGlassPolarity.fromId("dark"))
        assertEquals(ThickGlassPolarity.LIGHT, ThickGlassPolarity.fromId("light"))
        assertEquals(ThickGlassShelfSurface.CLEAR, ThickGlassShelfSurface.fromId(null))
        assertEquals(ThickGlassShelfSurface.CLEAR, ThickGlassShelfSurface.fromId("unknown_surface"))

        val fallback = ThemeRegistry.resolve(
            themeId = THICK_GLASS_THEME_ID,
            shelfSurface = "unknown_surface",
            glassPolarity = "unknown_polarity",
            systemWallpaperIsLight = false
        )
        val explicitDefault = ThemeRegistry.resolve(
            themeId = THICK_GLASS_THEME_ID,
            shelfSurface = ThickGlassShelfSurface.CLEAR.id,
            glassPolarity = ThickGlassPolarity.AUTO.id,
            systemWallpaperIsLight = false
        )
        assertEquals(explicitDefault.palette, fallback.palette)
        assertEquals(explicitDefault.surfaces, fallback.surfaces)
        assertEquals(explicitDefault.previewSwatches, fallback.previewSwatches)
    }
}
