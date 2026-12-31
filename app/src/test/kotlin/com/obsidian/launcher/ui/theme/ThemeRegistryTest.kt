package com.obsidian.launcher.ui.theme

import androidx.compose.ui.graphics.Color
import com.obsidian.launcher.core.model.LauncherSettings
import com.obsidian.launcher.core.smarthome.decodeHtmlEntities
import com.obsidian.launcher.core.smarthome.isSamsungTvDescriptor
import com.obsidian.launcher.ui.theme.pixelcity.Nocturne8BitTheme
import com.obsidian.launcher.ui.theme.pixelcity.PIXEL_CITY_THEME_ID
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityAtmosphereStore
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityChrome
import android.app.WallpaperManager
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityDistantEngine
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityWallpaperMode
import com.obsidian.launcher.ui.theme.pixelcity.resolveWallpaperRenderMode
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityEngine
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityHoliday
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityIconCatalog
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityTimeOfDay
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityTodoMode
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityWeather
import com.obsidian.launcher.ui.theme.thickglass.EncasedThickGlassTheme
import com.obsidian.launcher.ui.theme.thickglass.THICK_GLASS_THEME_ID
import com.obsidian.launcher.ui.theme.thickglass.ThickGlassIconCatalog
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
        assertNull(resolved.wallpaper.overlayBackdrop)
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

    @Test
    fun nocturne8BitRegistersOverlayIconsAndPixelChrome() {
        assertTrue(ThemeRegistry.allThemes.contains(Nocturne8BitTheme))
        val resolved = ThemeRegistry.resolve(PIXEL_CITY_THEME_ID, pixelChromeStyle = PixelCityChrome.RPG.id)
        assertEquals(PIXEL_CITY_THEME_ID, resolved.id)
        assertTrue(resolved.surfaces.usePixelChrome)
        assertEquals(PixelCityChrome.RPG.id, resolved.surfaces.pixelChromeStyle)
        assertTrue(resolved.icons.overridesUserIconPack)
        assertTrue(resolved.icons.useNearestFilter)
        assertNotNull(resolved.wallpaper.overlayBackdrop)
        assertNotNull(ThemeRegistry.iconProviderFor(PIXEL_CITY_THEME_ID))

        val minimal = ThemeRegistry.resolve(PIXEL_CITY_THEME_ID, pixelChromeStyle = PixelCityChrome.MINIMAL.id)
        assertEquals(Color.Transparent, minimal.surfaces.spatialFillTop)
        assertEquals(Color.Transparent, minimal.surfaces.spatialFillBottom)

        assertEquals(PixelCityChrome.CLEAN, PixelCityChrome.fromId("unknown"))
        assertEquals(PixelCityWeather.AUTO, PixelCityWeather.fromId("unknown"))
        assertEquals(PixelCityWeather.RAIN, PixelCityWeather.AUTO.resolveEffective(PixelCityWeather.RAIN))
        assertEquals(PixelCityWeather.CLEAR, PixelCityWeather.AUTO.resolveEffective(null))
        assertEquals(PixelCityWeather.CLEAR, PixelCityWeather.AUTO.resolveEffective(PixelCityWeather.AUTO))
        assertEquals(PixelCityWeather.SNOW, PixelCityWeather.SNOW.resolveEffective(PixelCityWeather.RAIN))

        assertEquals(PixelCityTimeOfDay.AUTO, PixelCityTimeOfDay.fromId("unknown"))
        assertEquals(PixelCityTimeOfDay.MIDNIGHT, PixelCityTimeOfDay.AUTO.resolveEffective(2))
        assertEquals(PixelCityTimeOfDay.DAWN, PixelCityTimeOfDay.AUTO.resolveEffective(6))
        assertEquals(PixelCityTimeOfDay.DAY, PixelCityTimeOfDay.AUTO.resolveEffective(13))
        assertEquals(PixelCityTimeOfDay.SUNSET, PixelCityTimeOfDay.AUTO.resolveEffective(18))
        assertEquals(PixelCityTimeOfDay.NIGHT, PixelCityTimeOfDay.AUTO.resolveEffective(22))

        // Sunrise 6:40 AM (400), Sunset 6:00 PM (1080)
        // Midnight window boundary checks (00:00, 02:00, 04:29 -> MIDNIGHT; 04:30, 23:59 -> NIGHT)
        assertEquals(PixelCityTimeOfDay.MIDNIGHT, PixelCityTimeOfDay.AUTO.resolveEffective(0, 400, 1080))
        assertEquals(PixelCityTimeOfDay.MIDNIGHT, PixelCityTimeOfDay.AUTO.resolveEffective(120, 400, 1080))
        assertEquals(PixelCityTimeOfDay.MIDNIGHT, PixelCityTimeOfDay.AUTO.resolveEffective(269, 400, 1080))
        assertEquals(PixelCityTimeOfDay.NIGHT, PixelCityTimeOfDay.AUTO.resolveEffective(270, 400, 1080))
        assertEquals(PixelCityTimeOfDay.NIGHT, PixelCityTimeOfDay.AUTO.resolveEffective(1439, 400, 1080))
        assertEquals(PixelCityTimeOfDay.DAWN, PixelCityTimeOfDay.AUTO.resolveEffective(400, 400, 1080))
        assertEquals(PixelCityTimeOfDay.DAY, PixelCityTimeOfDay.AUTO.resolveEffective(780, 400, 1080))
        assertEquals(PixelCityTimeOfDay.SUNSET, PixelCityTimeOfDay.AUTO.resolveEffective(1060, 400, 1080))
        assertEquals(PixelCityTimeOfDay.NIGHT, PixelCityTimeOfDay.AUTO.resolveEffective(1260, 400, 1080))
        assertEquals(PixelCityTimeOfDay.MIDNIGHT, PixelCityTimeOfDay.AUTO.resolveEffective(120, null, null))

        // Celestial left-to-right arc progress (sunrise 400 -> dawnStart 355, sunset 1080 -> sunsetEnd 1120)
        assertEquals(0.0f, PixelCityTimeOfDay.AUTO.computeCelestialProgress(355, 400, 1080), 0.01f)
        assertEquals(0.5f, PixelCityTimeOfDay.AUTO.computeCelestialProgress(738, 400, 1080), 0.02f)
        assertEquals(1.0f, PixelCityTimeOfDay.AUTO.computeCelestialProgress(1120, 400, 1080), 0.01f)
        assertTrue(PixelCityTimeOfDay.AUTO.computeCelestialProgress(1121, 400, 1080) < 0.02f)
        assertEquals(0.5f, PixelCityTimeOfDay.AUTO.computeCelestialProgress(18, 400, 1080), 0.03f)
        assertTrue(PixelCityTimeOfDay.AUTO.computeCelestialProgress(354, 400, 1080) > 0.98f)
        assertEquals(0.5f, PixelCityTimeOfDay.AUTO.computeCelestialProgress(740, null, null), 0.05f)
        assertEquals(0.10f, PixelCityTimeOfDay.DAWN.computeCelestialProgress(740, 400, 1080), 1e-4f)
        assertEquals(0.45f, PixelCityTimeOfDay.DAY.computeCelestialProgress(740, 400, 1080), 1e-4f)
        assertEquals(0.90f, PixelCityTimeOfDay.SUNSET.computeCelestialProgress(740, 400, 1080), 1e-4f)
        assertEquals(PixelCityTimeOfDay.NIGHT.computeCelestialProgress(740, 400, 1080), 0.24f, 1e-4f)
        assertEquals(PixelCityTimeOfDay.MIDNIGHT.computeCelestialProgress(740, 400, 1080), 0.62f, 1e-4f)

        // Astronomical lunar phase (epoch 2000-01-06T18:14Z = New Moon)
        val epoch = 947182440000L
        val synodic = 2_551_442_877.0
        assertEquals(0.0f, PixelCityEngine.computeMoonPhase(epoch), 0.005f)
        assertEquals(0.25f, PixelCityEngine.computeMoonPhase(epoch + (synodic * 0.25).toLong()), 0.005f)
        assertEquals(0.50f, PixelCityEngine.computeMoonPhase(epoch + (synodic * 0.50).toLong()), 0.005f)
        assertEquals(0.75f, PixelCityEngine.computeMoonPhase(epoch + (synodic * 0.75).toLong()), 0.005f)
        val dec25_2026 = 1798176000000L // 2026-12-25T05:20Z (~10:50 AM IST)
        val todayPhase = PixelCityEngine.computeMoonPhase(dec25_2026)
        assertTrue("Expected Dec 25, 2026 moon near full (~0.53), got $todayPhase", todayPhase in 0.50f..0.58f)

        assertEquals(PixelCityWeather.CLEAR, PixelCityAtmosphereStore.mapWmoWeatherCode(0))
        assertEquals(PixelCityWeather.CLOUDY, PixelCityAtmosphereStore.mapWmoWeatherCode(3))
        assertEquals(PixelCityWeather.RAIN, PixelCityAtmosphereStore.mapWmoWeatherCode(61))
        assertEquals(PixelCityWeather.SNOW, PixelCityAtmosphereStore.mapWmoWeatherCode(73))
        assertEquals(PixelCityWeather.STORM, PixelCityAtmosphereStore.mapWmoWeatherCode(95))
        assertEquals(400, PixelCityAtmosphereStore.parseIsoMinutesOfDay("2026-12-25T06:40"))
        assertNull(PixelCityAtmosphereStore.parseIsoMinutesOfDay("invalid"))

        assertEquals(PixelCityHoliday.AUTO, PixelCityHoliday.fromId("unknown"))
        assertEquals(PixelCityHoliday.CHRISTMAS, PixelCityHoliday.AUTO.resolveEffective(12, 20, 2026))
        assertEquals(PixelCityHoliday.CHRISTMAS, PixelCityHoliday.AUTO.resolveEffective(12, 24, 2026))
        assertEquals(PixelCityHoliday.CHRISTMAS, PixelCityHoliday.AUTO.resolveEffective(12, 25, 2026))
        assertEquals(PixelCityHoliday.CHRISTMAS, PixelCityHoliday.AUTO.resolveEffective(12, 26, 2026))
        assertEquals(PixelCityHoliday.CHRISTMAS, PixelCityHoliday.AUTO.resolveEffective(12, 28, 2026))
        assertEquals(PixelCityHoliday.CHRISTMAS, PixelCityHoliday.AUTO.resolveEffective(12, 30, 2026))
        assertEquals(PixelCityHoliday.NEW_YEAR, PixelCityHoliday.AUTO.resolveEffective(12, 31, 2026))
        assertEquals(PixelCityHoliday.NEW_YEAR, PixelCityHoliday.AUTO.resolveEffective(1, 1, 2027))
        assertEquals(PixelCityHoliday.NONE, PixelCityHoliday.AUTO.resolveEffective(1, 2, 2027))
        assertEquals(PixelCityHoliday.SANKRANTI, PixelCityHoliday.AUTO.resolveEffective(1, 14, 2027))
        assertEquals(PixelCityHoliday.SANKRANTI, PixelCityHoliday.AUTO.resolveEffective(1, 15, 2027))
        assertEquals(PixelCityHoliday.REPUBLIC_DAY, PixelCityHoliday.AUTO.resolveEffective(1, 26, 2027))
        assertEquals(PixelCityHoliday.LUNAR_NEW_YEAR, PixelCityHoliday.AUTO.resolveEffective(2, 6, 2027))
        assertEquals(PixelCityHoliday.LUNAR_NEW_YEAR, PixelCityHoliday.AUTO.resolveEffective(2, 7, 2027))
        assertEquals(PixelCityHoliday.LUNAR_NEW_YEAR, PixelCityHoliday.AUTO.resolveEffective(2, 17, 2026))
        // 2028-01-26 overlaps Republic Day (takes priority); Lunar New Year shows on 2028-01-27
        assertEquals(PixelCityHoliday.REPUBLIC_DAY, PixelCityHoliday.AUTO.resolveEffective(1, 26, 2028))
        assertEquals(PixelCityHoliday.LUNAR_NEW_YEAR, PixelCityHoliday.AUTO.resolveEffective(1, 27, 2028))
        assertEquals(PixelCityHoliday.VALENTINE, PixelCityHoliday.AUTO.resolveEffective(2, 14, 2027))
        assertEquals(PixelCityHoliday.SHIVRATRI, PixelCityHoliday.AUTO.resolveEffective(3, 6, 2027))
        assertEquals(PixelCityHoliday.SHIVRATRI, PixelCityHoliday.AUTO.resolveEffective(2, 15, 2026))
        assertEquals(PixelCityHoliday.SHIVRATRI, PixelCityHoliday.AUTO.resolveEffective(2, 23, 2028))
        assertEquals(PixelCityHoliday.NONE, PixelCityHoliday.AUTO.resolveEffective(6, 15, 2027))
        assertEquals(PixelCityHoliday.NONE, PixelCityHoliday.NONE.resolveEffective(12, 25, 2026))
        assertEquals(PixelCityHoliday.CHRISTMAS, PixelCityHoliday.CHRISTMAS.resolveEffective(6, 15, 2027))
        assertEquals(PixelCityHoliday.NEW_YEAR, PixelCityHoliday.NEW_YEAR.resolveEffective(6, 15, 2027))

        // HUD labels (including Dec 31 "NEW YEAR'S EVE" split & Jan 14 "LOHRI" split)
        assertEquals("HAPPY HOLIDAYS", PixelCityHoliday.AUTO.hudLabel(12, 23, 2026))
        assertEquals("MERRY CHRISTMAS", PixelCityHoliday.AUTO.hudLabel(12, 25, 2026))
        assertEquals("NEW YEAR'S EVE", PixelCityHoliday.AUTO.hudLabel(12, 31, 2026))
        assertEquals("HAPPY NEW YEAR", PixelCityHoliday.AUTO.hudLabel(1, 1, 2027))
        assertEquals("HAPPY NEW YEAR", PixelCityHoliday.NEW_YEAR.hudLabel(12, 31, 2026))
        assertEquals("LOHRI", PixelCityHoliday.AUTO.hudLabel(1, 14, 2027))
        assertEquals("MAKAR SANKRANTI", PixelCityHoliday.AUTO.hudLabel(1, 15, 2027))
        assertEquals("HAPPY REPUBLIC DAY", PixelCityHoliday.AUTO.hudLabel(1, 26, 2027))
        assertEquals("LUNAR NEW YEAR", PixelCityHoliday.AUTO.hudLabel(2, 6, 2027))
        assertEquals("VALENTINE'S DAY", PixelCityHoliday.AUTO.hudLabel(2, 14, 2027))
        assertEquals("MAHA SHIVRATRI", PixelCityHoliday.AUTO.hudLabel(3, 6, 2027))
        assertNull(PixelCityHoliday.AUTO.hudLabel(6, 15, 2027))
        assertNull(PixelCityHoliday.NONE.hudLabel(12, 31, 2026))

        assertFalse(PixelCityHoliday.AUTO.shouldShowSanta(12, 23))
        assertTrue(PixelCityHoliday.AUTO.shouldShowSanta(12, 24))
        assertTrue(PixelCityHoliday.AUTO.shouldShowSanta(12, 25))
        assertFalse(PixelCityHoliday.AUTO.shouldShowSanta(12, 26))
        assertFalse(PixelCityHoliday.AUTO.shouldShowSanta(12, 30))
        assertTrue(PixelCityHoliday.CHRISTMAS.shouldShowSanta(6, 15))
        assertFalse(PixelCityHoliday.NONE.shouldShowSanta(12, 25))
        assertFalse(PixelCityHoliday.NEW_YEAR.shouldShowSanta(12, 31))

        assertTrue(PixelCityIconCatalog.byPackage.size >= 195)
        assertEquals("discord", PixelCityIconCatalog.byPackage["com.discord"])
        assertEquals("notion", PixelCityIconCatalog.byPackage["notion.id"])
        assertEquals("google_keep", PixelCityIconCatalog.byPackage["com.google.android.keep"])
        assertEquals("calculator", PixelCityIconCatalog.byPackage["com.coloros.calculator"])
        assertEquals("google_messages", PixelCityIconCatalog.byPackage["com.google.android.apps.messaging"])
        assertEquals("messages_coloros", PixelCityIconCatalog.byPackage["com.android.mms"])
        assertEquals("xcom_2", PixelCityIconCatalog.byPackage["com.feralinteractive.xcom2_android"])
        assertEquals("contacts_coloros", PixelCityIconCatalog.byComponent["com.android.contacts/com.android.contacts.PeopleActivityAlias"])
        assertEquals("google_contacts", PixelCityIconCatalog.byPackage["com.google.android.contacts"])
        assertEquals("iconpack_pixelcity", PixelCityIconCatalog.byPackage["com.obsidian.iconpack.pixelcity"])
        assertEquals("iconpack_thickglass", PixelCityIconCatalog.byPackage["com.obsidian.iconpack.thickglass"])
        assertEquals("iconpack_thickglass", ThickGlassIconCatalog.byPackage["com.obsidian.iconpack.thickglass"]?.assetId)
        assertEquals("iconpack_pixelcity", ThickGlassIconCatalog.byPackage["com.obsidian.iconpack.pixelcity"]?.assetId)
        assertEquals("truecaller_messages", PixelCityIconCatalog.assetForShortcut("com.truecaller", "messages_shortcut", "Messages"))
        assertEquals("phone", PixelCityIconCatalog.assetForShortcut("com.truecaller", "dial_shortcut", "Call"))
    }

    @Test
    fun cityLightsWakeAndSystemShareIconsAreConfigured() {
        val resolvedPixel = ThemeRegistry.resolve(PIXEL_CITY_THEME_ID)
        assertEquals(UnlockRevealStyle.CITY_LIGHTS_WAKE, resolvedPixel.motion.unlockRevealStyle)
        assertEquals(PageTransitionStyle.PIXEL_SLIDE, resolvedPixel.motion.pageTransitionStyle)
        assertEquals(UnlockRevealStyle.CRYSTAL_BLOOM, ThemeRegistry.resolve(THICK_GLASS_THEME_ID).motion.unlockRevealStyle)

        // Never map bare GMS package to avoid overriding unrelated Google Play Services icons
        assertFalse(PixelCityIconCatalog.byPackage.containsKey("com.google.android.gms"))
        assertFalse(ThickGlassIconCatalog.byPackage.containsKey("com.google.android.gms"))

        // Nocturne 8-Bit system/share/wallet mappings
        assertEquals("quick_share", PixelCityIconCatalog.byComponent["com.google.android.gms/com.google.android.gms.nearby.sharing.ShareSheetActivity"])
        assertEquals("google_wallet", PixelCityIconCatalog.byComponent["com.google.android.gms/com.google.android.gms.pay.main.PayActivity"])
        assertEquals("bluetooth", PixelCityIconCatalog.byPackage["com.android.bluetooth"])
        assertEquals("print_service", PixelCityIconCatalog.byPackage["com.android.bips"])
        assertEquals("print_service", PixelCityIconCatalog.byPackage["com.android.printspooler"])
        assertEquals("oppo_share", PixelCityIconCatalog.byPackage["com.coloros.oshare"])
        assertEquals("oppo_share", PixelCityIconCatalog.byPackage["com.oplus.oshare"])
        assertEquals("link_to_windows", PixelCityIconCatalog.byPackage["com.microsoft.appmanager"])
        assertEquals("link_to_windows", PixelCityIconCatalog.byPackage["com.oplus.synergy"])

        // Encased Thick Glass system/share/wallet mappings
        assertEquals("quick_share", ThickGlassIconCatalog.byComponent["com.google.android.gms/com.google.android.gms.nearby.sharing.ShareSheetActivity"]?.assetId)
        assertEquals("google_wallet", ThickGlassIconCatalog.byComponent["com.google.android.gms/com.google.android.gms.pay.main.PayActivity"]?.assetId)
        assertEquals("bluetooth", ThickGlassIconCatalog.byPackage["com.android.bluetooth"]?.assetId)
        assertEquals("print_service", ThickGlassIconCatalog.byPackage["com.android.bips"]?.assetId)
        assertEquals("oppo_share", ThickGlassIconCatalog.byPackage["com.coloros.oshare"]?.assetId)
        assertEquals("link_to_windows", ThickGlassIconCatalog.byPackage["com.microsoft.appmanager"]?.assetId)
        assertEquals("instamart", PixelCityIconCatalog.assetForShortcut("in.swiggy.android", "shortcut_instamart", "Instamart by Swiggy"))
        assertEquals("instamart", ThickGlassIconCatalog.entryForShortcut("in.swiggy.android", "shortcut_instamart", "Instamart by Swiggy")?.assetId)
        assertEquals("package_installer", PixelCityIconCatalog.byPackage["com.oplus.stdsp"])
        assertEquals("package_installer", PixelCityIconCatalog.byPackage["com.google.android.packageinstaller"])
        assertEquals("package_installer", ThickGlassIconCatalog.byPackage["com.oplus.stdsp"]?.assetId)
        assertEquals("package_installer", ThickGlassIconCatalog.byPackage["com.google.android.packageinstaller"]?.assetId)
    }

    @Test
    fun unlockRevealStateMachinePreventsPreRevealFlicker() {
        val sm = UnlockRevealStateMachine()
        // Rest convention: IDLE == 1f
        assertEquals(UnlockRevealPhase.IDLE, sm.phase)
        assertEquals(1f, sm.restingProgress, 1e-4f)

        // App-switching without arm() must NEVER trigger an unlock reveal
        assertFalse(sm.tryStartPlay(UnlockRevealStyle.CITY_LIGHTS_WAKE, isKeyguardLocked = false))
        assertEquals(UnlockRevealPhase.IDLE, sm.phase)

        // Themes with NONE must never arm
        assertFalse(sm.arm(UnlockRevealStyle.NONE))
        assertEquals(UnlockRevealPhase.IDLE, sm.phase)
        assertEquals(1f, sm.restingProgress, 1e-4f)

        // Pre-reveal arming stages Frame 0 (0f) immediately while screen off/locked
        assertTrue(sm.arm(UnlockRevealStyle.CITY_LIGHTS_WAKE))
        assertEquals(UnlockRevealPhase.ARMED, sm.phase)
        assertEquals(0f, sm.restingProgress, 1e-4f)
        // Idempotent arm()
        assertFalse(sm.arm(UnlockRevealStyle.CITY_LIGHTS_WAKE))

        // Must NOT play while keyguard is still locked
        assertFalse(sm.tryStartPlay(UnlockRevealStyle.CITY_LIGHTS_WAKE, isKeyguardLocked = true))
        assertEquals(UnlockRevealPhase.ARMED, sm.phase)

        // Transitions cleanly to PLAYING on unlock
        assertTrue(sm.tryStartPlay(UnlockRevealStyle.CITY_LIGHTS_WAKE, isKeyguardLocked = false))
        assertEquals(UnlockRevealPhase.PLAYING, sm.phase)
        val gen1 = sm.playGeneration
        assertEquals(1, gen1)

        // Stale generation completion must NOT clobber active play
        assertFalse(sm.completePlay(0))
        assertEquals(UnlockRevealPhase.PLAYING, sm.phase)

        // Matching completion settles directly to IDLE (1f) with zero snap-back
        assertTrue(sm.completePlay(gen1))
        assertEquals(UnlockRevealPhase.IDLE, sm.phase)
        assertEquals(1f, sm.restingProgress, 1e-4f)

        // Thick Glass CRYSTAL_BLOOM follows the exact same contract
        assertTrue(sm.arm(UnlockRevealStyle.CRYSTAL_BLOOM))
        assertEquals(0f, sm.restingProgress, 1e-4f)
        assertTrue(sm.tryStartPlay(UnlockRevealStyle.CRYSTAL_BLOOM, isKeyguardLocked = false))
        assertTrue(sm.completePlay(sm.playGeneration))
        assertEquals(1f, sm.restingProgress, 1e-4f)
    }

    @Test
    fun obsidianTodoBridgeDefaultsAndTodoModes() {
        assertEquals(0.85f, LauncherSettings().themePixelQuestOpacity, 1e-4f)
        assertEquals("both", LauncherSettings().themePixelTodoMode)
        assertEquals(PixelCityTodoMode.BOTH, PixelCityTodoMode.fromId(null))
        assertEquals(PixelCityTodoMode.BOTH, PixelCityTodoMode.fromId("unknown"))
        assertEquals(PixelCityTodoMode.BOTH, PixelCityTodoMode.fromId("both"))
        assertEquals(PixelCityTodoMode.QUEST_LOG, PixelCityTodoMode.fromId("quest_log"))
        assertEquals(PixelCityTodoMode.BLIMPS, PixelCityTodoMode.fromId("blimps"))
        assertEquals(PixelCityTodoMode.OFF, PixelCityTodoMode.fromId("off"))
    }

    @Test
    fun samsungTvDescriptorFilterAndEntityDecoding() {
        assertTrue(isSamsungTvDescriptor("65\" OLED", "Samsung DTV RCR", "25_RSM_QD_NEW_T10"))
        assertTrue(isSamsungTvDescriptor("Living Room TV", "", "QA65S95FAULXL"))
        assertFalse(isSamsungTvDescriptor("Q-Series Soundbar", "", "25_MT8532_AISPK"))
        assertFalse(isSamsungTvDescriptor("Living Audio", "Samsung Speaker", "HW-Q990F"))
        assertEquals("65\" OLED", decodeHtmlEntities("65&quot; OLED"))
        assertEquals("A & B <C> 'D'", decodeHtmlEntities("A &amp; B &lt;C&gt; &#39;D&#39;"))
        assertEquals("Room \"1\"", decodeHtmlEntities("Room &#34;1&#34;"))
    }

    @Test
    fun pixelCityDistantEngineRendersAllTimesAndWeathersSafely() {
        val engine = PixelCityDistantEngine()
        val pixels = IntArray(PixelCityDistantEngine.W * PixelCityDistantEngine.H)
        val times = listOf(
            PixelCityTimeOfDay.NIGHT,
            PixelCityTimeOfDay.MIDNIGHT,
            PixelCityTimeOfDay.DAWN,
            PixelCityTimeOfDay.DAY,
            PixelCityTimeOfDay.SUNSET
        )
        val weathers = listOf(
            PixelCityWeather.CLEAR,
            PixelCityWeather.CLOUDY,
            PixelCityWeather.RAIN,
            PixelCityWeather.STORM,
            PixelCityWeather.SNOW
        )
        for (time in times) {
            for (weather in weathers) {
                engine.renderFrame(
                    out = pixels,
                    time = time,
                    weather = weather,
                    holiday = PixelCityHoliday.NEW_YEAR,
                    moonPhase = 0.5f,
                    southernHemisphere = false
                )
                engine.advanceTick()
                // Upper sky pixel vs bottom obsidian pixel should remain distinct across all states
                val topPixel = pixels[10 * PixelCityDistantEngine.W + 90]
                val bottomPixel = pixels[(PixelCityDistantEngine.H - 10) * PixelCityDistantEngine.W + 90]
                assertTrue((topPixel ushr 24) == 0xFF)
                assertTrue((bottomPixel ushr 24) == 0xFF)
                assertTrue(topPixel != bottomPixel)
            }
        }
    }

    @Test
    fun allHolidayScenesRenderSafelyOnHomeAndLockScreen() {
        val homeEngine = PixelCityEngine()
        val homePixels = IntArray(PixelCityEngine.W * PixelCityEngine.H)
        val distantEngine = PixelCityDistantEngine()
        val distantPixels = IntArray(PixelCityDistantEngine.W * PixelCityDistantEngine.H)

        val holidays = PixelCityHoliday.entries.filter { it != PixelCityHoliday.AUTO }
        for (holiday in holidays) {
            homeEngine.setEffectiveTime(PixelCityTimeOfDay.NIGHT)
            homeEngine.renderFrame(
                outPixels = homePixels,
                weather = PixelCityWeather.CLEAR,
                holiday = holiday,
                showSanta = holiday == PixelCityHoliday.CHRISTMAS,
                celestialProgress = 0.5f,
                minuteOfDay = 21 * 60,
                moonPhase = 0.5f,
                southernHemisphere = false
            )
            homeEngine.advanceTick()
            assertTrue((homePixels[0] ushr 24) == 0xFF)
            assertTrue((homePixels[homePixels.size - 1] ushr 24) == 0xFF)

            distantEngine.renderFrame(
                out = distantPixels,
                time = PixelCityTimeOfDay.NIGHT,
                weather = PixelCityWeather.CLEAR,
                holiday = holiday,
                moonPhase = 0.5f,
                southernHemisphere = false
            )
            distantEngine.advanceTick()
            assertTrue((distantPixels[0] ushr 24) == 0xFF)
            assertTrue((distantPixels[distantPixels.size - 1] ushr 24) == 0xFF)
        }
    }

    @Test
    fun pixelCityLiveWallpaperRenderModeRouting() {
        val bothFlags = WallpaperManager.FLAG_SYSTEM or WallpaperManager.FLAG_LOCK

        // Preview always showcases the vibrant full close-up city
        assertEquals(PixelCityWallpaperMode.HOME, resolveWallpaperRenderMode(true, WallpaperManager.FLAG_LOCK, true))
        assertEquals(PixelCityWallpaperMode.HOME, resolveWallpaperRenderMode(true, WallpaperManager.FLAG_SYSTEM, false))

        // Lock-only binding renders calm distant skyline
        assertEquals(PixelCityWallpaperMode.DISTANT, resolveWallpaperRenderMode(false, WallpaperManager.FLAG_LOCK, false))
        assertEquals(PixelCityWallpaperMode.DISTANT, resolveWallpaperRenderMode(false, WallpaperManager.FLAG_LOCK, true))

        // Home-only binding always renders close-up city for Home & Recents
        assertEquals(PixelCityWallpaperMode.HOME, resolveWallpaperRenderMode(false, WallpaperManager.FLAG_SYSTEM, false))
        assertEquals(PixelCityWallpaperMode.HOME, resolveWallpaperRenderMode(false, WallpaperManager.FLAG_SYSTEM, true))

        // Combined Home + Lock (or legacy 0 flags) switches dynamically with keyguard state
        assertEquals(PixelCityWallpaperMode.DISTANT, resolveWallpaperRenderMode(false, bothFlags, true))
        assertEquals(PixelCityWallpaperMode.HOME, resolveWallpaperRenderMode(false, bothFlags, false))
        assertEquals(PixelCityWallpaperMode.DISTANT, resolveWallpaperRenderMode(false, 0, true))
        assertEquals(PixelCityWallpaperMode.HOME, resolveWallpaperRenderMode(false, 0, false))
    }
}
