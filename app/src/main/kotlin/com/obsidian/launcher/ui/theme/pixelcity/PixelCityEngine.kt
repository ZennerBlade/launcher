package com.obsidian.launcher.ui.theme.pixelcity

import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.floor
import kotlin.math.max
import kotlin.math.min
import kotlin.math.pow
import kotlin.math.roundToInt
import kotlin.math.sin
import kotlin.math.sqrt

enum class PixelCityTimeOfDay(val id: String, val label: String) {
    AUTO("auto", "Auto"),
    NIGHT("night", "Night"),
    MIDNIGHT("midnight", "Midnight"),
    DAWN("dawn", "Dawn"),
    DAY("day", "Day"),
    SUNSET("sunset", "Sunset");

    fun resolveEffective(hourOfDay: Int): PixelCityTimeOfDay = when (this) {
        AUTO -> when (hourOfDay.coerceIn(0, 23)) {
            in 0..4 -> MIDNIGHT
            in 5..7 -> DAWN
            in 8..16 -> DAY
            in 17..19 -> SUNSET
            else -> NIGHT
        }
        else -> this
    }

    fun resolveEffective(minuteOfDay: Int, sunriseMin: Int?, sunsetMin: Int?): PixelCityTimeOfDay {
        if (this != AUTO) return this
        if (sunriseMin == null || sunsetMin == null || sunriseMin >= sunsetMin) {
            return resolveEffective((minuteOfDay / 60).coerceIn(0, 23))
        }
        val m = minuteOfDay.coerceIn(0, 1439)
        val dawnStart = (sunriseMin - 45).coerceAtLeast(0)
        val dawnEnd = sunriseMin + 55
        val sunsetStart = (sunsetMin - 50).coerceAtLeast(dawnEnd + 1)
        val sunsetEnd = (sunsetMin + 40).coerceAtMost(1439)
        return when {
            m in dawnStart..dawnEnd -> DAWN
            m in (dawnEnd + 1) until sunsetStart -> DAY
            m in sunsetStart..sunsetEnd -> SUNSET
            m < min(270, dawnStart) -> MIDNIGHT
            else -> NIGHT
        }
    }

    /**
     * Normalized 0f..1f arc progress across the sky (left -> right):
     * - Daytime (`dawnStart..sunsetEnd`): sun rises left at 0f, peaks center at 0.5f, sets right at 1f.
     * - Nighttime (after `sunsetEnd` wrapping past midnight to `dawnStart`): moon crosses left -> right.
     * Manual preset modes return scenic resting positions along the arc.
     */
    fun computeCelestialProgress(minuteOfDay: Int, sunriseMin: Int?, sunsetMin: Int?): Float = when (this) {
        DAWN -> 0.10f
        DAY -> 0.45f
        SUNSET -> 0.90f
        NIGHT -> 0.24f
        MIDNIGHT -> 0.62f
        AUTO -> {
            val sr = if (sunriseMin != null && sunsetMin != null && sunriseMin < sunsetMin) sunriseMin else 390
            val ss = if (sunriseMin != null && sunsetMin != null && sunriseMin < sunsetMin) sunsetMin else 1095
            val m = minuteOfDay.coerceIn(0, 1439)
            val dawnStart = (sr - 45).coerceAtLeast(0)
            val sunsetEnd = (ss + 40).coerceAtMost(1439)
            if (m in dawnStart..sunsetEnd) {
                ((m - dawnStart).toFloat() / (sunsetEnd - dawnStart).coerceAtLeast(1)).coerceIn(0f, 1f)
            } else {
                val nightSpan = ((1440 - sunsetEnd) + dawnStart).coerceAtLeast(1)
                val elapsed = if (m > sunsetEnd) (m - sunsetEnd) else (1440 - sunsetEnd) + m
                (elapsed.toFloat() / nightSpan).coerceIn(0f, 1f)
            }
        }
    }

    companion object {
        fun fromId(id: String?): PixelCityTimeOfDay =
            entries.firstOrNull { it.id == id } ?: AUTO
    }
}

enum class PixelCityWeather(val id: String, val label: String) {
    AUTO("auto", "Auto"),
    CLEAR("clear", "Clear"),
    CLOUDY("cloudy", "Cloudy"),
    RAIN("rain", "Rain"),
    STORM("storm", "Storm"),
    SNOW("snow", "Snow");

    fun resolveEffective(synced: PixelCityWeather?): PixelCityWeather = when (this) {
        AUTO -> synced?.takeUnless { it == AUTO } ?: CLEAR
        else -> this
    }

    companion object {
        fun fromId(id: String?): PixelCityWeather =
            entries.firstOrNull { it.id == id } ?: AUTO
    }
}

enum class PixelCityHoliday(val id: String, val label: String) {
    AUTO("auto", "Auto"),
    NONE("none", "Off"),
    CHRISTMAS("christmas", "Christmas"),
    NEW_YEAR("new_year", "New Year"),
    SANKRANTI("sankranti", "Sankranti"),
    REPUBLIC_DAY("republic_day", "Republic"),
    LUNAR_NEW_YEAR("lunar_new_year", "Lunar NY"),
    VALENTINE("valentine", "Valentine"),
    SHIVRATRI("shivratri", "Shivratri");

    fun resolveEffective(month1Based: Int, dayOfMonth: Int, year: Int = 2027): PixelCityHoliday = when (this) {
        AUTO -> when {
            month1Based == 12 && dayOfMonth in 20..30 -> CHRISTMAS
            (month1Based == 12 && dayOfMonth == 31) || (month1Based == 1 && dayOfMonth == 1) -> NEW_YEAR
            month1Based == 1 && dayOfMonth in 14..15 -> SANKRANTI
            month1Based == 1 && dayOfMonth == 26 -> REPUBLIC_DAY
            isLunarNewYear(year, month1Based, dayOfMonth) -> LUNAR_NEW_YEAR
            month1Based == 2 && dayOfMonth == 14 -> VALENTINE
            isMahaShivratri(year, month1Based, dayOfMonth) -> SHIVRATRI
            else -> NONE
        }
        else -> this
    }

    fun hudLabel(month1Based: Int, dayOfMonth: Int, year: Int = 2027): String? {
        val effective = resolveEffective(month1Based, dayOfMonth, year)
        return when (effective) {
            CHRISTMAS -> if (shouldShowSanta(month1Based, dayOfMonth)) "MERRY CHRISTMAS" else "HAPPY HOLIDAYS"
            NEW_YEAR -> if (this == AUTO && month1Based == 12 && dayOfMonth == 31) "NEW YEAR'S EVE" else "HAPPY NEW YEAR"
            SANKRANTI -> if (this == AUTO && month1Based == 1 && dayOfMonth == 14) "LOHRI" else "MAKAR SANKRANTI"
            REPUBLIC_DAY -> "HAPPY REPUBLIC DAY"
            LUNAR_NEW_YEAR -> "LUNAR NEW YEAR"
            VALENTINE -> "VALENTINE'S DAY"
            SHIVRATRI -> "MAHA SHIVRATRI"
            else -> null
        }
    }

    fun shouldShowSanta(month1Based: Int, dayOfMonth: Int): Boolean = when (this) {
        CHRISTMAS -> true
        AUTO -> month1Based == 12 && dayOfMonth in 24..25
        else -> false
    }

    companion object {
        fun fromId(id: String?): PixelCityHoliday =
            entries.firstOrNull { it.id == id } ?: AUTO

        private fun isLunarNewYear(year: Int, month1Based: Int, dayOfMonth: Int): Boolean = when (year) {
            2026 -> month1Based == 2 && dayOfMonth in 17..18
            2027 -> month1Based == 2 && dayOfMonth in 6..7
            2028 -> month1Based == 1 && dayOfMonth in 26..27
            else -> false
        }

        private fun isMahaShivratri(year: Int, month1Based: Int, dayOfMonth: Int): Boolean = when (year) {
            2026 -> month1Based == 2 && dayOfMonth == 15
            2027 -> month1Based == 3 && dayOfMonth == 6
            2028 -> month1Based == 2 && dayOfMonth == 23
            else -> false
        }
    }
}

enum class PixelCityChrome(val id: String, val label: String) {
    CLEAN("clean", "Clean"),
    RPG("rpg", "RPG"),
    MINIMAL("minimal", "Minimal");

    companion object {
        fun fromId(id: String?): PixelCityChrome =
            entries.firstOrNull { it.id == id } ?: CLEAN
    }
}

/**
 * Pure Kotlin 195×422 indexed 96-color CLUT palette-cycling pixel city engine.
 * Single cohesive Nocturne twilight palette across all 5 times of day (no Mood selector).
 * Zero per-frame heap allocations: writes directly into caller-provided `IntArray(W * H)`.
 */
class PixelCityEngine {

    private class Mulberry32(seed: Int) {
        private var a: Int = seed
        fun next(): Double {
            a += 0x6D2B79F5
            var t = (a xor (a ushr 15)) * (1 or a)
            t = (t + (t xor (t ushr 7)) * (61 or t)) xor t
            return ((t xor (t ushr 14)).toLong() and 0xFFFFFFFFL) / 4294967296.0
        }
    }

    private data class PaletteSpec(
        val sky: IntArray,
        val stars: IntArray,
        val mtn: IntArray,
        val dist: IntArray,
        val mid: IntArray,
        val fg: IntArray,
        val winA: IntArray,
        val winB: IntArray,
        val winOff: IntArray,
        val beacon: IntArray,
        val waterBase: IntArray,
        val waterShim: IntArray,
        val celestial: IntArray,
        val cloud: IntArray,
        val cloudFar: IntArray,
        val cloudNear: IntArray,
        val cliff: IntArray,
        val foliage: IntArray,
        val basalt: IntArray,
        val bridge: IntArray,
        val lamp: IntArray,
        val mono: IntArray,
        val weather: IntArray,
        val accent: IntArray,
        val isDay: Boolean,
        val moonPhase: MoonPhase,
        val winLitProb: Double
    )

    private enum class MoonPhase { MOON, SUN }

    private data class Cloud(val x: Float, val y: Int, val w: Int, val h: Int, val speed: Float, val depth: Int)
    private data class RainDrop(val x: Int, val y: Int, val spd: Int, val len: Int, val depth: Int)
    private data class SnowFlake(
        val x: Float,
        val y: Float,
        val spd: Float,
        val phase: Float,
        val depth: Int,
        val big: Boolean
    )
    private data class Bird(val x: Float, val y: Int, val spd: Float)
    private data class Tower(val x: Int, val w: Int, val top: Int, val kind: String, val isFg: Boolean)

    private val cliffProfile = IntArray(W) { x ->
        var y = 230
        y = when {
            x < 34 -> 224 + (x / 10)
            x < 64 -> 228 + (if (x > 48) 2 else 0)
            x < 130 -> 232 + (if (x in 81..114) 2 else 0)
            x < 162 -> 229 - ((x - 130) / 14)
            else -> 224 - ((x - 162) / 18)
        }
        if ((x % 11 == 4) && x in 33..161) y -= 1
        y
    }

    private val towers = listOf(
        Tower(0, 22, 136, "watertower", false),
        Tower(23, 20, 114, "setback", true),
        Tower(45, 24, 100, "spire", false),
        Tower(71, 30, 146, "marquee", true),
        Tower(103, 24, 108, "clock", false),
        Tower(129, 26, 128, "terrace", true),
        Tower(157, 24, 112, "citadel", false),
        Tower(182, 14, 150, "harbor", true)
    )

    private val roofMap = IntArray(W) { -1 }
    private val clouds = listOf(
        // Clear/Rain/Snow balanced subset (indices 0..3): 1 far, 2 mid, 1 near
        Cloud(18f, 56, 32, 7, 0.11f, depth = 0),
        Cloud(78f, 74, 42, 9, 0.20f, depth = 1),
        Cloud(146f, 84, 38, 8, 0.23f, depth = 1),
        Cloud(32f, 91, 38, 8, 0.31f, depth = 2),
        // Additional overcast clouds for Cloudy / Storm (indices 4..7)
        Cloud(114f, 52, 34, 7, 0.09f, depth = 0),
        Cloud(-18f, 64, 30, 7, 0.13f, depth = 0),
        Cloud(-10f, 78, 44, 9, 0.18f, depth = 1),
        Cloud(122f, 89, 40, 8, 0.34f, depth = 2)
    )
    private val birds = listOf(
        Bird(30f, 78, 0.55f),
        Bird(40f, 72, 0.55f),
        Bird(49f, 82, 0.55f)
    )
    private val rainDrops: List<RainDrop>
    private val snowFlakes: List<SnowFlake>

    private var activeTime: PixelCityTimeOfDay = PixelCityTimeOfDay.NIGHT
    private var baseSpec: PaletteSpec = paletteFor(activeTime)
    private val staticBuf = ByteArray(W * H)
    private val depthBuf = ByteArray(W * H)
    private val baseClut = IntArray(PALETTE_SIZE)
    private val frameClut = IntArray(PALETTE_SIZE)
    private val rotateTmp = IntArray(4)
    private var tick = 0

    init {
        val prng = Mulberry32(99173)
        rainDrops = List(112) { i ->
            val depth = when {
                i < 40 -> 0 // far behind hero towers
                i < 84 -> 1 // mid across towers/bridge/bay, behind foreground cliff/trees
                else -> 2   // sparse near foreground streaks continuing full height
            }
            RainDrop(
                x = (prng.next() * W).toInt(),
                y = (prng.next() * if (depth == 2) H else 234).toInt(),
                spd = when (depth) {
                    0 -> 3 + (prng.next() * 2).toInt()
                    1 -> 5 + (prng.next() * 3).toInt()
                    else -> 8 + (prng.next() * 4).toInt()
                },
                len = when (depth) {
                    0 -> 3 + (prng.next() * 2).toInt()
                    1 -> 5 + (prng.next() * 2).toInt()
                    else -> 7 + (prng.next() * 3).toInt()
                },
                depth = depth
            )
        }
        snowFlakes = List(96) { i ->
            val depth = when {
                i < 34 -> 0 // far atmospheric mist snow behind hero towers
                i < 72 -> 1 // mid-city snow across towers/bridge/bay, behind cliff/trees
                else -> 2   // sparse near foreground flakes
            }
            SnowFlake(
                x = (prng.next() * W).toFloat(),
                y = (prng.next() * when (depth) {
                    0 -> HORIZON_Y
                    1 -> BAY_BOTTOM_Y
                    else -> H
                }).toFloat(),
                spd = when (depth) {
                    0 -> (0.38 + prng.next() * 0.26).toFloat()
                    1 -> (0.78 + prng.next() * 0.42).toFloat()
                    else -> (1.32 + prng.next() * 0.56).toFloat()
                },
                phase = (prng.next() * Math.PI * 2.0).toFloat(),
                depth = depth,
                big = when (depth) {
                    0 -> false
                    1 -> prng.next() < 0.18
                    else -> prng.next() < 0.45
                }
            )
        }
        populateClut(baseSpec, baseClut)
        buildStaticScene(baseSpec.winLitProb)
    }

    fun setEffectiveTime(time: PixelCityTimeOfDay) {
        val resolved = if (time == PixelCityTimeOfDay.AUTO) PixelCityTimeOfDay.NIGHT else time
        if (resolved == activeTime) return
        activeTime = resolved
        baseSpec = paletteFor(resolved)
        populateClut(baseSpec, baseClut)
        buildStaticScene(baseSpec.winLitProb)
    }

    fun advanceTick() {
        tick++
    }

    fun renderFrame(
        outPixels: IntArray,
        weather: PixelCityWeather,
        holiday: PixelCityHoliday = PixelCityHoliday.NONE,
        showSanta: Boolean = true,
        celestialProgress: Float = 0.78f,
        minuteOfDay: Int = 180,
        moonPhase: Float = 0.5f,
        southernHemisphere: Boolean = false,
        enableShadows: Boolean = true
    ) {
        val effWeather = if (weather == PixelCityWeather.AUTO) PixelCityWeather.CLEAR else weather
        val lCycle = tick % 32
        val lightningFlash = effWeather == PixelCityWeather.STORM && (lCycle == 20 || lCycle == 22)

        System.arraycopy(baseClut, 0, frameClut, 0, PALETTE_SIZE)

        if (effWeather == PixelCityWeather.STORM && !lightningFlash) {
            val stormTint = 0xFF0A0E18.toInt()
            for (i in 0 until 58) {
                if (i in 24..37) continue
                frameClut[i] = lerpArgb(frameClut[i], stormTint, 0.34f)
            }
            for (i in 74..79) {
                frameClut[i] = lerpArgb(frameClut[i], stormTint, 0.34f)
            }
        } else if (effWeather == PixelCityWeather.CLOUDY) {
            val cloudTint = if (baseSpec.isDay) 0xFF96A8BA.toInt() else 0xFF121624.toInt()
            val amt = if (baseSpec.isDay) 0.34f else 0.24f
            for (i in 0 until 8) {
                frameClut[i] = lerpArgb(frameClut[i], cloudTint, amt)
            }
        }

        // Indexed CLUT palette cycling banks
        rotateSlice(frameClut, 8, 4, (tick / 3) % 4)
        rotateSlice(frameClut, 24, 4, (tick / 9) % 4)
        rotateSlice(frameClut, 28, 4, ((tick + 4) / 11) % 4)
        rotateSlice(frameClut, 34, 4, (tick / 4) % 4)
        rotateSlice(frameClut, 38, 4, (tick / 2) % 4)

        if (lightningFlash) {
            val flashColor = 0xFFE1EEFF.toInt()
            for (i in 0 until 8) frameClut[i] = lerpArgb(frameClut[i], flashColor, 0.72f)
            frameClut[12] = lerpArgb(frameClut[12], flashColor, 0.45f)
            frameClut[14] = lerpArgb(frameClut[14], flashColor, 0.60f)
            frameClut[51] = 0xFFD7E8FF.toInt()
            frameClut[74] = lerpArgb(frameClut[74], flashColor, 0.35f)
            frameClut[75] = lerpArgb(frameClut[75], flashColor, 0.45f)
            frameClut[48] = 0xFFC4D4F0.toInt()
            frameClut[49] = 0xFFFFFFFF.toInt()
            frameClut[77] = 0xFFE3EEFF.toInt()
            frameClut[78] = 0xFFFFFFFF.toInt()
        }

        // Layer 1–6: Fast indexed CLUT blit (sky, mountains, skyline, bridge, bay, opaque cliff & foliage)
        for (i in 0 until W * H) {
            outPixels[i] = frameClut[staticBuf[i].toInt() and 0xFF]
        }

        // Celestial disc arcing left -> right tucked behind foreground towers & clouds
        val celP = celestialProgress.coerceIn(0f, 1f)
        val celX = (26f + celP * 143f).roundToInt().coerceIn(22, 173)
        val celY = (104.0 - sin(celP * Math.PI) * 32.0).roundToInt()
        val moonIllum = drawCelestial(outPixels, celX, celY, moonPhase, southernHemisphere)
        val restoreY0 = (celY - 20).coerceAtLeast(0)
        val restoreY1 = (celY + 21).coerceAtMost(HORIZON_Y)
        val restoreX0 = (celX - 20).coerceAtLeast(0)
        val restoreX1 = (celX + 21).coerceAtMost(W)
        for (y in restoreY0 until restoreY1) {
            val rowOff = y * W
            for (x in restoreX0 until restoreX1) {
                val idx = staticBuf[rowOff + x].toInt() and 0xFF
                if (idx in 12..37) outPixels[rowOff + x] = frameClut[idx]
            }
        }

        applyBackgroundDepthHaze(outPixels, effWeather, lightningFlash)
        val isSun = baseSpec.moonPhase == MoonPhase.SUN
        val celestialBase = if (isSun) {
            1.0f
        } else {
            0.04f + 0.66f * moonIllum.toDouble().pow(0.85).toFloat()
        }
        val weatherFactor = when {
            lightningFlash -> 0.85f
            effWeather == PixelCityWeather.CLOUDY -> 0.42f
            effWeather == PixelCityWeather.SNOW -> 0.36f
            effWeather == PixelCityWeather.RAIN -> 0.28f
            effWeather == PixelCityWeather.STORM -> 0.18f
            else -> 1.0f
        }
        val directShadowIntensity = (if (lightningFlash) 0.85f else celestialBase * weatherFactor).coerceIn(0f, 1f)
        val ambientShadowIntensity = (0.28f + 0.72f * directShadowIntensity).coerceIn(0f, 1f)
        val effLightX = if (lightningFlash) 86 else celX
        val lightXNorm = ((effLightX - W * 0.5f) / (W * 0.40f)).coerceIn(-1f, 1f)
        val elevation = if (lightningFlash) 0.75f else sin(celP * Math.PI).toFloat().coerceIn(0.18f, 1f)

        if (enableShadows) {
            applyBuildingCastShadows(
                outPixels,
                lightXNorm,
                elevation,
                directShadowIntensity,
                ambientShadowIntensity
            )
        }
        drawClouds(
            outPixels,
            effWeather,
            lightXNorm,
            elevation,
            directShadowIntensity,
            ambientShadowIntensity,
            enableShadows
        )
        val festiveSnow = holiday == PixelCityHoliday.CHRISTMAS &&
            (effWeather == PixelCityWeather.CLEAR || effWeather == PixelCityWeather.CLOUDY)
        if (effWeather == PixelCityWeather.RAIN || effWeather == PixelCityWeather.STORM) {
            drawRainTier(outPixels, tier = 0, isStorm = effWeather == PixelCityWeather.STORM)
        } else if (effWeather == PixelCityWeather.SNOW || festiveSnow) {
            drawSnowTier(outPixels, tier = 0, festive = festiveSnow)
        }
        drawMonorail(outPixels)
        drawClockTowerHands(outPixels, minuteOfDay)
        drawHolidayMidground(outPixels, holiday, showSanta)
        drawBayReflections(outPixels, effWeather, celX, moonIllum)
        if (enableShadows) {
            applyWaterAndCliffShadows(outPixels, directShadowIntensity, ambientShadowIntensity)
        }

        // Subtle streetlamp breathing halo (strictly on top of foliage)
        val lx = 176
        val ly = cliffProfile[lx]
        drawPx(outPixels, lx - 4, ly - 19, frameClut[66])
        if ((tick / 5) % 2 == 0) {
            drawPx(outPixels, lx - 4, ly - 16, frameClut[67])
        }

        drawHolidayForeground(outPixels, holiday)

        // Layer 8: Weather strictly ON TOP of all buildings, bridge, bay, and trees
        drawForegroundWeather(outPixels, effWeather, lightningFlash, holiday)
    }

    private fun rotateSlice(arr: IntArray, start: Int, len: Int, shift: Int) {
        for (i in 0 until len) rotateTmp[i] = arr[start + ((i + shift) % len)]
        for (i in 0 until len) arr[start + i] = rotateTmp[i]
    }

    private fun drawPx(out: IntArray, x: Int, y: Int, color: Int) {
        if (x in 0 until W && y in 0 until H) {
            out[y * W + x] = color
        }
    }

    private fun blendPx(out: IntArray, x: Int, y: Int, color: Int, alpha: Float) {
        if (x !in 0 until W || y !in 0 until H) return
        val idx = y * W + x
        val dst = out[idx]
        val inv = 1f - alpha
        val r = (((color ushr 16) and 0xFF) * alpha + ((dst ushr 16) and 0xFF) * inv).toInt()
        val g = (((color ushr 8) and 0xFF) * alpha + ((dst ushr 8) and 0xFF) * inv).toInt()
        val b = ((color and 0xFF) * alpha + (dst and 0xFF) * inv).toInt()
        out[idx] = (0xFF shl 24) or (r shl 16) or (g shl 8) or b
    }

    private fun drawRainTier(out: IntArray, tier: Int, isStorm: Boolean) {
        val bright = frameClut[70]
        val dim = frameClut[71]
        val farCol = lerpArgb(frameClut[6], dim, 0.35f)        // muted horizon-slate mist
        val midCol = lerpArgb(frameClut[14], dim, 0.65f)       // cool steel-silver
        val midLitCol = lerpArgb(dim, frameClut[27], 0.48f)    // warm golden catch across lit windows
        val wind = when (tier) {
            0 -> 0.8f
            1 -> 1.7f
            else -> 3.1f
        }
        val maxY = when (tier) {
            0 -> HORIZON_Y + 2
            1 -> BAY_BOTTOM_Y
            else -> H
        }
        for (i in rainDrops.indices) {
            val d = rainDrops[i]
            if (d.depth != tier) continue
            // Distinct sparsity: soft far mist, medium mid plane, very sparse crisp near streaks
            if (tier == 0 && !isStorm && (i % 3 == 2)) continue
            if (tier == 1 && !isStorm && (i % 3 == 2)) continue
            if (tier == 2 && (i % (if (isStorm) 2 else 3) != 0)) continue

            val rx = (d.x - (tick * wind).toInt() + W * 8) % W
            val ry = (d.y + tick * d.spd) % maxY
            if (ry < 16) continue

            val effLen = when (tier) {
                0 -> d.len.coerceAtMost(3)
                1 -> d.len.coerceAtMost(5)
                else -> d.len
            }
            for (s in 0 until effLen) {
                val px = rx + s
                val py = ry - s
                if (px !in 0 until W || py !in 0 until H) continue
                val tTail = if (effLen <= 1) 0f else s.toFloat() / (effLen - 1)
                val pIdx = py * W + px
                val bufIdx = staticBuf[pIdx].toInt() and 0xFF
                val depth = depthBuf[pIdx]
                when (tier) {
                    0 -> {
                        // Far plane: muted slate haze occluded behind hero skyline
                        if (depth >= DEPTH_REAR_TOWER) continue
                        blendPx(out, px, py, farCol, 0.22f - tTail * 0.12f)
                    }
                    1 -> {
                        // Mid plane: cool steel-silver (warm catch over lit windows), behind cliff/trees
                        if (depth >= DEPTH_FOREGROUND) continue
                        val col = if (bufIdx in 24..31) midLitCol else midCol
                        blendPx(out, px, py, col, 0.42f - tTail * 0.24f)
                    }
                    else -> {
                        // Near plane: crisp luminous silver-white head tapering into faint misty tail
                        val lowerFade = if (py <= 240) 1f else (1f - (py - 240f) / 182f).coerceAtLeast(0.24f)
                        val alpha = when (s) {
                            0 -> 0.60f
                            1 -> 0.36f
                            else -> (0.30f * (1f - tTail)).coerceAtLeast(0.10f)
                        } * lowerFade
                        blendPx(out, px, py, if (s == 0) bright else dim, alpha)
                    }
                }
            }

            val rxClamped = rx.coerceIn(0, W - 1)
            if (tier == 1) {
                val roofY = roofMap[rxClamped]
                if (roofY > 0 && ry in (roofY - 2)..(roofY + 2) && (isStorm || i % 2 == 0)) {
                    blendPx(out, rxClamped - 1, roofY - 1, midCol, 0.50f)
                    blendPx(out, rxClamped + 1, roofY - 1, midCol, 0.36f)
                }
                if (ry in (BRIDGE_Y - 2)..(BRIDGE_Y + 1) && (i % 2 == 0)) {
                    blendPx(out, rxClamped - 1, BRIDGE_Y - 1, midCol, 0.46f)
                    blendPx(out, rxClamped + 1, BRIDGE_Y - 1, midCol, 0.34f)
                }
                val bufAtDrop = staticBuf[ry.coerceIn(0, H - 1) * W + rxClamped].toInt() and 0xFF
                if (ry in (HORIZON_Y + 4)..228 && bufAtDrop in 38..44 && (i % 2 == 0)) {
                    blendPx(out, rxClamped - 2, ry, midCol, 0.42f)
                    blendPx(out, rxClamped + 2, ry, midCol, 0.42f)
                    blendPx(out, rxClamped, ry - 1, farCol, 0.30f)
                }
            } else if (tier == 2) {
                val cy = cliffProfile[rxClamped]
                if (ry in (cy - 3)..(cy + 2) && (i % 2 == 0)) {
                    blendPx(out, rxClamped - 2, cy - 1, bright, 0.58f)
                    blendPx(out, rxClamped + 2, cy - 1, bright, 0.58f)
                    blendPx(out, rxClamped, cy - 2, dim, 0.36f)
                }
            }
        }
    }

    private fun drawCelestial(
        out: IntArray,
        cx: Int,
        cy: Int,
        moonPhase: Float,
        southernHemisphere: Boolean
    ): Float {
        val core = frameClut[45]
        val body = frameClut[46]
        val halo = frameClut[47]
        if (baseSpec.moonPhase == MoonPhase.SUN) {
            for (dy in -18..18) {
                for (dx in -18..18) {
                    val d2 = dx * dx + dy * dy
                    when {
                        d2 <= 84 -> drawPx(out, cx + dx, cy + dy, core)
                        d2 <= 144 -> drawPx(out, cx + dx, cy + dy, body)
                        d2 <= 290 && ((dx + dy) and 1) == 0 -> drawPx(out, cx + dx, cy + dy, halo)
                    }
                }
            }
            return 1f
        }

        // Real-world astronomical lunar phase (0 = New, 0.25 = 1st Qtr, 0.5 = Full, 0.75 = Last Qtr)
        val phase = ((moonPhase % 1f) + 1f) % 1f
        val phaseAngle = phase * 2.0 * Math.PI
        val cosA = cos(phaseAngle)
        val illum = ((1.0 - cosA) * 0.5).toFloat().coerceIn(0f, 1f)
        val haloMaxD2 = if (illum < 0.45f) 155 else 190
        for (dy in -14..14) {
            for (dx in -14..14) {
                val d2 = dx * dx + dy * dy
                val px = cx + dx
                val py = cy + dy
                if (px !in 0 until W || py !in 0 until H) continue
                if (d2 <= 121) {
                    val halfW = sqrt((121 - dy * dy).toDouble())
                    val sx = if (southernHemisphere) -dx.toDouble() else dx.toDouble()
                    val boundary = if (phase < 0.5f) cosA * halfW else -cosA * halfW
                    val distLit = if (phase < 0.5f) (sx - boundary) else (boundary - sx)
                    val lit = distLit >= 0.6 || (distLit > -0.6 && ((dx + dy) and 1) == 0)
                    if (lit) {
                        val crater = ((dx + 3) * (dx + 3) + (dy + 2) * (dy + 2) <= 4) ||
                            ((dx - 3) * (dx - 3) + (dy - 4) * (dy - 4) <= 3) ||
                            ((dx - 1) * (dx - 1) + (dy + 5) * (dy + 5) <= 2)
                        out[py * W + px] = if (crater) body else core
                    } else {
                        val skyBehind = frameClut[staticBuf[py * W + px].toInt().coerceIn(0, 7)]
                        if (d2 >= 100 && illum < 0.08f && ((dx + dy) and 1) == 0) {
                            out[py * W + px] = lerpArgb(skyBehind, body, 0.22f)
                        } else {
                            out[py * W + px] = lerpArgb(skyBehind, body, 0.14f)
                        }
                    }
                } else if (illum > 0.12f && d2 <= haloMaxD2 && ((dx + dy) and 1) == 0) {
                    out[py * W + px] = halo
                }
            }
        }
        return illum
    }

    private fun drawClockTowerHands(out: IntArray, minuteOfDay: Int) {
        val cx = 115
        val cy = 115
        val handCol = frameClut[21]
        val m = ((minuteOfDay % 1440) + 1440) % 1440
        val minAngle = (m % 60) * (Math.PI / 30.0) - Math.PI / 2.0
        val hrAngle = ((m % 720) / 60.0) * (Math.PI / 6.0) - Math.PI / 2.0

        drawPx(out, cx, cy, handCol)
        for (r in doubleArrayOf(1.0, 2.0, 3.0, 3.6)) {
            val dx = (cos(minAngle) * r).roundToInt()
            val dy = (sin(minAngle) * r).roundToInt()
            if (dx * dx + dy * dy <= 16) drawPx(out, cx + dx, cy + dy, handCol)
        }
        for (r in doubleArrayOf(1.0, 2.2)) {
            val dx = (cos(hrAngle) * r).roundToInt()
            val dy = (sin(hrAngle) * r).roundToInt()
            if (dx * dx + dy * dy <= 16) drawPx(out, cx + dx, cy + dy, handCol)
        }
    }

    private fun applyBackgroundDepthHaze(
        out: IntArray,
        weather: PixelCityWeather,
        lightningFlash: Boolean
    ) {
        var horizonHaze = lerpArgb(frameClut[5], frameClut[7], 0.58f)
        if (lightningFlash) {
            horizonHaze = lerpArgb(horizonHaze, 0xFF8FB4E8.toInt(), 0.40f)
        }
        val weatherBoost = when (weather) {
            PixelCityWeather.CLOUDY,
            PixelCityWeather.RAIN,
            PixelCityWeather.SNOW,
            PixelCityWeather.STORM -> 0.15f
            else -> 0f
        }
        for (y in 108 until HORIZON_Y) {
            val vertT = ((y - 108f) / (HORIZON_Y - 108f)).coerceIn(0f, 1f)
            val rowOff = y * W
            for (x in 0 until W) {
                val idx = rowOff + x
                when (depthBuf[idx]) {
                    DEPTH_MOUNTAIN -> {
                        val a = (0.34f + vertT * 0.28f + weatherBoost).coerceAtMost(0.76f)
                        blendPx(out, x, y, horizonHaze, a)
                    }
                    DEPTH_DISTANT_CITY -> {
                        val bufIdx = staticBuf[idx].toInt() and 0xFF
                        val a = if (bufIdx in 24..31) {
                            (0.42f + vertT * 0.14f + weatherBoost * 0.6f).coerceAtMost(0.72f)
                        } else {
                            (0.28f + vertT * 0.26f + weatherBoost).coerceAtMost(0.72f)
                        }
                        blendPx(out, x, y, horizonHaze, a)
                    }
                    DEPTH_REAR_TOWER -> {
                        if (y >= 158) {
                            val bufIdx = staticBuf[idx].toInt() and 0xFF
                            if (bufIdx !in 24..37) {
                                val baseT = (y - 158f) / (HORIZON_Y - 158f)
                                blendPx(out, x, y, horizonHaze, baseT * 0.11f)
                            }
                        }
                    }
                }
            }
        }
    }

    private fun applyBuildingCastShadows(
        out: IntArray,
        lightXNorm: Float,
        elevation: Float,
        directIntensity: Float,
        ambientIntensity: Float
    ) {
        val shadowCol = if (baseSpec.isDay) 0xFF0E1D33.toInt() else 0xFF040712.toInt()
        val rayX = lightXNorm
        val rayY = -(0.35f + elevation * 0.75f)
        val maxFgSteps = (2f + (1f - elevation * 0.65f) * 7f).roundToInt().coerceIn(2, 9)
        val maxDistSteps = (2f + (1f - elevation * 0.65f) * 5f).roundToInt().coerceIn(2, 7)
        val fgStrength = (if (baseSpec.isDay) 0.46f
            else if (activeTime == PixelCityTimeOfDay.SUNSET || activeTime == PixelCityTimeOfDay.DAWN) 0.42f
            else 0.44f) * directIntensity
        val distStrength = (if (baseSpec.isDay) 0.30f else 0.28f) * directIntensity
        val doDirectional = directIntensity >= 0.05f
        val eaveRearAlpha = 0.20f * ambientIntensity
        val eaveFgAlpha = 0.22f * ambientIntensity

        for (y in 68 until BRIDGE_Y) {
            val rowOff = y * W
            for (x in 0 until W) {
                val idx = rowOff + x
                val bufIdx = staticBuf[idx].toInt() and 0xFF
                if (bufIdx in 24..31 || bufIdx in 34..37) continue
                val depth = depthBuf[idx]
                if (depth == DEPTH_REAR_TOWER) {
                    if (doDirectional) {
                        for (step in 1..maxFgSteps) {
                            val sx = (x + rayX * step).roundToInt()
                            val sy = (y + rayY * step).roundToInt()
                            if (sx in 0 until W && sy in 0 until BRIDGE_Y && depthBuf[sy * W + sx] == DEPTH_FG_TOWER) {
                                blendPx(out, x, y, shadowCol, fgStrength * (1f - (step - 1f) / (maxFgSteps + 0.5f)))
                                break
                            }
                        }
                    }
                    if (bufIdx == 19 && y >= 2 &&
                        (staticBuf[(y - 1) * W + x] == 20.toByte() || staticBuf[(y - 2) * W + x] == 20.toByte())
                    ) {
                        blendPx(out, x, y, shadowCol, eaveRearAlpha)
                    }
                } else if (depth == DEPTH_FG_TOWER) {
                    if (bufIdx == 22 && y >= 2 &&
                        (staticBuf[(y - 1) * W + x] == 23.toByte() || staticBuf[(y - 2) * W + x] == 23.toByte())
                    ) {
                        blendPx(out, x, y, shadowCol, eaveFgAlpha)
                    }
                } else if (depth == DEPTH_DISTANT_CITY && doDirectional) {
                    for (step in 1..maxDistSteps) {
                        val sx = (x + rayX * step).roundToInt()
                        val sy = (y + rayY * step).roundToInt()
                        if (sx in 0 until W && sy in 0 until BRIDGE_Y && depthBuf[sy * W + sx] >= DEPTH_REAR_TOWER) {
                            blendPx(out, x, y, shadowCol, distStrength * (1f - (step - 1f) / (maxDistSteps + 0.5f)))
                            break
                        }
                    }
                }
            }
        }
    }

    private fun applyWaterAndCliffShadows(
        out: IntArray,
        directIntensity: Float,
        ambientIntensity: Float
    ) {
        val bridgeShadowCol = 0xFF040814.toInt()
        val rows = (3 + (directIntensity * 3f).roundToInt()).coerceIn(3, 6)
        val bridgeBaseAlpha = (if (baseSpec.isDay) 0.44f else 0.38f) * ambientIntensity
        val denom = rows.toFloat()
        for (y in HORIZON_Y until (HORIZON_Y + rows)) {
            val rowOff = y * W
            val decay = 1f - (y - HORIZON_Y) / denom
            val a = bridgeBaseAlpha * decay
            for (x in 0 until W) {
                if (depthBuf[rowOff + x] == DEPTH_BRIDGE_BAY) {
                    blendPx(out, x, y, bridgeShadowCol, a)
                }
            }
        }
        val cliffShadowCol = 0xFF03050C.toInt()
        val a1 = 0.22f * ambientIntensity
        val a2 = 0.14f * ambientIntensity
        for (x in 0 until W) {
            val rimY = cliffProfile[x]
            val y1 = rimY + 1
            val y2 = rimY + 2
            if (y1 in 218..239) blendPx(out, x, y1, cliffShadowCol, a1)
            if (y2 in 218..239) blendPx(out, x, y2, cliffShadowCol, a2)
        }
    }

    private fun drawClouds(
        out: IntArray,
        weather: PixelCityWeather,
        lightXNorm: Float,
        elevation: Float,
        directIntensity: Float,
        ambientIntensity: Float,
        enableShadows: Boolean
    ) {
        val count = if (weather == PixelCityWeather.CLOUDY || weather == PixelCityWeather.STORM) clouds.size else 4
        val sdx = (-lightXNorm * 4.5f).roundToInt()
        val castRows = (3 + ((1f - elevation) * 2.5f).roundToInt()).coerceIn(3, 5)
        val castShadowTint = if (baseSpec.isDay) 0xFF102038.toInt() else 0xFF050814.toInt()
        val castBaseStr = (if (baseSpec.isDay) 0.42f else 0.38f) * directIntensity
        val castCloudShadows = enableShadows && directIntensity >= 0.06f

        for (tier in 0..2) {
            val maxDepth = when (tier) {
                0 -> DEPTH_MOUNTAIN
                1 -> DEPTH_REAR_TOWER
                else -> DEPTH_FOREGROUND
            }
            val body = when (tier) { 0 -> frameClut[74]; 1 -> frameClut[48]; else -> frameClut[77] }
            val hi = when (tier) { 0 -> frameClut[75]; 1 -> frameClut[49]; else -> frameClut[78] }
            val sh = when (tier) { 0 -> frameClut[76]; 1 -> frameClut[50]; else -> frameClut[79] }
            val deepSh = if (enableShadows && tier >= 1) {
                val depthAmt = (if (tier == 2) 0.30f else 0.20f) * ambientIntensity
                lerpArgb(sh, 0xFF0A1024.toInt(), depthAmt)
            } else {
                sh
            }
            val coreAlpha = when (tier) { 0 -> 0.68f; 1 -> 0.96f; else -> 1.0f }
            val edgeAlpha = when (tier) { 0 -> 0.38f; 1 -> 0.68f; else -> 0.74f }

            for (i in 0 until count) {
                val c = clouds[i]
                if (c.depth != tier) continue
                val bx = floor(((c.x + tick * c.speed) % (W + 56f))).toInt() - 28

                // Dynamic moving cast shadow projected from Near clouds onto upper building crowns
                if (castCloudShadows && tier == 2) {
                    val botInset = 4
                    for (syOff in 1..castRows) {
                        val py = c.y + c.h - 1 + syOff
                        if (py !in 0 until BRIDGE_Y) continue
                        val falloff = 1f - (syOff - 1f) / (castRows + 0.5f)
                        val rowOff = py * W
                        for (xx in botInset until c.w - botInset) {
                            val px = bx + xx + sdx
                            if (px !in 0 until W) continue
                            val pIdx = rowOff + px
                            val d = depthBuf[pIdx]
                            if (d != DEPTH_REAR_TOWER && d != DEPTH_FG_TOWER) continue
                            val bufIdx = staticBuf[pIdx].toInt() and 0xFF
                            if (bufIdx in 34..37) continue
                            val edgeTaper = if (xx == botInset || xx == c.w - botInset - 1) 0.55f else 1f
                            val winScale = if (bufIdx in 24..31) 0.15f else 1f
                            blendPx(out, px, py, castShadowTint, castBaseStr * falloff * edgeTaper * winScale)
                        }
                    }
                }

                for (yy in 0 until c.h) {
                    val inset = when (yy) {
                        0 -> if (tier == 2) 6 else 7
                        1 -> 3
                        c.h - 1 -> if (tier == 2) 4 else 2
                        else -> 0
                    }
                    val isEdgeRow = yy == 0 || yy == c.h - 1
                    for (xx in inset until c.w - inset) {
                        val px = bx + xx
                        val py = c.y + yy
                        if (py !in 48..104 || px !in 0 until W) continue
                        if (depthBuf[py * W + px] >= maxDepth) continue
                        val row1Lit = yy == 1 && when {
                            lightXNorm < -0.18f -> xx < c.w * 0.68f
                            lightXNorm > 0.18f -> xx > c.w * 0.32f
                            else -> xx > c.w * 0.16f && xx < c.w * 0.84f
                        }
                        val pCol = when {
                            yy == 0 || row1Lit -> hi
                            yy == c.h - 1 -> deepSh
                            enableShadows && tier >= 1 && yy == c.h - 2 && xx > inset + 1 && xx < c.w - inset - 2 -> sh
                            else -> body
                        }
                        val isEdgeCol = xx == inset || xx == c.w - inset - 1
                        val a = if (isEdgeRow || isEdgeCol) edgeAlpha else coreAlpha
                        blendPx(out, px, py, pCol, a)
                    }
                }
            }
        }
    }

    private fun drawBayReflections(
        out: IntArray,
        weather: PixelCityWeather,
        celestialX: Int,
        moonIllum: Float
    ) {
        val c45 = frameClut[45]
        val c46 = frameClut[46]
        val c45r = (c45 ushr 16) and 0xFF
        val c45g = (c45 ushr 8) and 0xFF
        val c45b = c45 and 0xFF
        val c46r = (c46 ushr 16) and 0xFF
        val c46g = (c46 ushr 8) and 0xFF
        val c46b = c46 and 0xFF
        val phaseScale = if (baseSpec.moonPhase == MoonPhase.MOON) (0.30 + 0.70 * moonIllum) else 1.0
        val celScale = (if (weather == PixelCityWeather.CLOUDY || weather == PixelCityWeather.RAIN) 0.5 else 1.0) * phaseScale
        val isStorm = weather == PixelCityWeather.STORM

        for (y in HORIZON_Y until BAY_BOTTOM_Y) {
            val dy = y - HORIZON_Y
            val depth = dy / 34.0
            val srcDy = (dy * 1.65 + dy * dy * 0.065).roundToInt()
            val srcY = (HORIZON_Y - 1 - srcDy).coerceIn(0, HORIZON_Y - 1)
            val amp = 0.55 + depth * 2.1
            val glitW = 4.2 + depth * 5.0
            val bridgeRamp = ((dy - 8) / 3.0).coerceIn(0.0, 1.0)
            val rowOff = y * W
            val srcRowOff = srcY * W

            for (x in 0 until W) {
                val bufIdx = staticBuf[rowOff + x].toInt() and 0xFF
                if (bufIdx < 42 || bufIdx > 44) continue

                val baseWater = frameClut[bufIdx]
                var wr = (baseWater ushr 16) and 0xFF
                var wg = (baseWater ushr 8) and 0xFF
                var wb = baseWater and 0xFF
                if (dy == 0) {
                    wr = (wr * 3) ushr 2
                    wg = (wg * 3) ushr 2
                    wb = (wb * 3) ushr 2
                }

                val wave = sin(dy * 0.72 + tick * 0.38 + x * 0.05) + 0.45 * sin(dy * 1.35 - tick * 0.24)
                val sx = (x + (wave * amp).roundToInt()).coerceIn(0, W - 1)
                val refCol = out[srcRowOff + sx]
                val rr = (refCol ushr 16) and 0xFF
                val rg = (refCol ushr 8) and 0xFF
                val rb = refCol and 0xFF

                val lum = (rr * 3 + rg * 6 + rb) / 10.0
                val crest = sin(dy * 1.05 + tick * 0.35 + sin(x * 0.09) * 1.4) * 0.5 + 0.5
                val mix = if (lum > 140.0) {
                    (0.54 + crest * 0.30) * (1.0 - depth * 0.20)
                } else {
                    (0.46 - depth * 0.14) * (0.85 + crest * 0.25)
                }

                var fr = (wr + (rr - wr) * mix).roundToInt()
                var fg = (wg + (rg - wg) * mix).roundToInt()
                var fb = (wb + (rb - wb) * mix).roundToInt()

                val distCel = abs(x - celestialX)
                if (distCel < glitW && dy >= 9 && !isStorm) {
                    val cliffY = cliffProfile[x]
                    val cliffGap = cliffY - y
                    val shoreFade = when {
                        x >= 161 && y >= cliffY - 6 -> 0.0
                        cliffGap <= 2 -> 0.0
                        cliffGap == 3 -> 0.40
                        cliffGap == 4 -> 0.75
                        else -> 1.0
                    }
                    if (shoreFade > 0.0) {
                        val glitWave = sin(dy * 1.25 - tick * 0.42 + (x - celestialX) * 0.14) + 0.5 * sin(dy * 2.1 + tick * 0.28)
                        val thr = 0.25 + (distCel / glitW) * 0.85
                        if (glitWave > thr) {
                            val useCore = distCel < glitW * 0.45
                            val cr = if (useCore) c45r else c46r
                            val cg = if (useCore) c45g else c46g
                            val cb = if (useCore) c45b else c46b
                            val celMix = (0.40 + (1.0 - distCel / glitW) * 0.36) * bridgeRamp * shoreFade * celScale
                            fr = (fr + (cr - fr) * celMix).roundToInt()
                            fg = (fg + (cg - fg) * celMix).roundToInt()
                            fb = (fb + (cb - fb) * celMix).roundToInt()
                        }
                    }
                }

                out[rowOff + x] = (0xFF shl 24) or (fr.coerceIn(0, 255) shl 16) or (fg.coerceIn(0, 255) shl 8) or fb.coerceIn(0, 255)
            }
        }
    }

    private fun drawMonorail(out: IntArray) {
        val totalSpan = W + 64f
        val mx = floor(((tick * 1.6f + 86f) % totalSpan) - 32f).toInt()
        val my = BRIDGE_Y - 5
        val body = frameClut[68]
        val hi = frameClut[51]
        val win = frameClut[69]
        val dark = frameClut[21]
        for (car in 0..1) {
            val cx = mx + car * 16
            for (x in 0 until 14) {
                drawPx(out, cx + x, my, if (x == 0 || x == 13) body else hi)
                drawPx(out, cx + x, my + 1, body)
                val isWin = x in 1..12 && (x % 3 != 0)
                drawPx(out, cx + x, my + 2, if (isWin) win else body)
                drawPx(out, cx + x, my + 3, if (isWin) win else body)
                drawPx(out, cx + x, my + 4, dark)
            }
        }
        drawPx(out, mx + 30, my + 2, win)
        drawPx(out, mx + 31, my + 2, frameClut[27])
        drawPx(out, mx + 32, my + 2, frameClut[25])
        drawPx(out, mx + 33, my + 3, frameClut[24])
    }

    private fun drawSkyPx(out: IntArray, x: Int, y: Int, color: Int) {
        if (x in 0 until W && y in 0 until H && (staticBuf[y * W + x].toInt() and 0xFF) < 12) {
            out[y * W + x] = color
        }
    }

    private fun drawHolidayMidground(out: IntArray, holiday: PixelCityHoliday, showSanta: Boolean) {
        when (holiday) {
            PixelCityHoliday.CHRISTMAS -> {
                if (showSanta) {
                    // 1. Santa's sleigh & 3 galloping reindeer across the open sky / moon
                    val span = W + 90f
                val sx = floor(((tick * 1.5f + 95f) % span) - 45f).toInt()
                val sy = 70 + sin(tick * 0.25).roundToInt()
                val red = 0xFFD93646.toInt()
                val redBright = 0xFFFF2E44.toInt()
                val redGlow = 0xFFFF8A96.toInt()
                val gold = 0xFFFFD866.toInt()
                val sack = 0xFFE8B84B.toInt()
                val white = 0xFFFFF4E0.toInt()
                val dustHi = 0xFFFFE896.toInt()
                val dustDim = 0xFFB8984C.toInt()
                val deer = 0xFF141020.toInt()
                val deerRim = 0xFFD8CBB8.toInt()

                // Trailing golden stardust
                for (i in 1..4) {
                    val tx = sx - i * 3 - ((tick + i) and 1)
                    val ty = sy + 2 + (if (((tick / 2) + i) % 2 == 0) -1 else 1)
                    drawSkyPx(out, tx, ty, if (i <= 2 && (tick + i) % 2 == 0) dustHi else dustDim)
                }

                // Gift sack & sleigh body
                drawSkyPx(out, sx, sy + 1, sack)
                drawSkyPx(out, sx + 1, sy, sack)
                drawSkyPx(out, sx + 1, sy + 1, sack)
                drawSkyPx(out, sx, sy + 2, red)
                drawSkyPx(out, sx + 1, sy + 2, red)
                drawSkyPx(out, sx + 2, sy + 2, red)
                drawSkyPx(out, sx + 3, sy + 2, red)
                drawSkyPx(out, sx + 4, sy + 2, red)
                drawSkyPx(out, sx + 5, sy + 2, gold)
                drawSkyPx(out, sx + 1, sy + 3, red)
                drawSkyPx(out, sx + 2, sy + 3, red)
                drawSkyPx(out, sx + 3, sy + 3, red)
                drawSkyPx(out, sx + 4, sy + 3, red)
                drawSkyPx(out, sx + 5, sy + 1, gold)
                // Tiny Santa + white hat pom
                drawSkyPx(out, sx + 3, sy, red)
                drawSkyPx(out, sx + 3, sy + 1, red)
                drawSkyPx(out, sx + 3, sy - 1, white)
                drawSkyPx(out, sx + 2, sy - 1, red)
                // Gold sleigh runner
                for (rx in 0..5) drawSkyPx(out, sx + rx, sy + 4, gold)
                drawSkyPx(out, sx + 6, sy + 3, gold)

                // Reins
                for (rx in 6..26 step 2) drawSkyPx(out, sx + rx, sy + 2, dustDim)

                // 3 leaping reindeer silhouettes (dx = +11, +19, +27)
                val gallop = (tick / 2) % 2 == 0
                for (i in 0..2) {
                    val rx = sx + 11 + i * 8
                    val ry = sy + (if ((i == 1) xor gallop) -1 else 0)
                    // Body + moonlit back rim
                    drawSkyPx(out, rx, ry + 1, deerRim)
                    drawSkyPx(out, rx + 1, ry + 1, deerRim)
                    drawSkyPx(out, rx + 2, ry + 1, deerRim)
                    drawSkyPx(out, rx, ry + 2, deer)
                    drawSkyPx(out, rx + 1, ry + 2, deer)
                    drawSkyPx(out, rx + 2, ry + 2, deer)
                    drawSkyPx(out, rx + 3, ry + 2, deer)
                    // Neck, head & tiny antler
                    drawSkyPx(out, rx + 3, ry + 1, deer)
                    drawSkyPx(out, rx + 4, ry, deer)
                    drawSkyPx(out, rx + 5, ry, deer)
                    drawSkyPx(out, rx + 3, ry - 1, deerRim)
                    // Animated legs
                    if (gallop xor (i == 1)) {
                        drawSkyPx(out, rx - 1, ry + 3, deer)
                        drawSkyPx(out, rx + 4, ry + 3, deer)
                    } else {
                        drawSkyPx(out, rx + 1, ry + 3, deer)
                        drawSkyPx(out, rx + 2, ry + 3, deer)
                    }
                    // Rudolph's blinking bright crimson nose!
                    if (i == 2) {
                        val glow = (tick / 3) % 2 == 0
                        drawSkyPx(out, rx + 6, ry, if (glow) redGlow else redBright)
                        if (glow) drawSkyPx(out, rx + 6, ry + 1, redBright)
                    }
                }
                }

                // 2. Festive twinkling bridge garland lights (reflect naturally in bay!)
                val phase = tick / 4
                for (x in 0 until W step 4) {
                    val spanPos = (x % 34) / 34.0
                    val drop = (sin(Math.PI * spanPos) * 3.0).roundToInt()
                    val by = BRIDGE_Y + 2 + drop
                    val slot = (x / 4) and 3
                    val bright = ((phase + slot) and 3) != 0
                    val c = when (slot) {
                        0 -> if (bright) 0xFFFF4555.toInt() else 0xFF9E2634.toInt()
                        1 -> if (bright) 0xFFFFE066.toInt() else 0xFF9C8436.toInt()
                        2 -> if (bright) 0xFF3CE88A.toInt() else 0xFF1E7E4B.toInt()
                        else -> if (bright) 0xFFFFF4D2.toInt() else 0xFF9A8F73.toInt()
                    }
                    drawPx(out, x, by, c)
                }

                // 3. Christmas candy-cane rooftop marquee (reflects in bay!)
                for (mx in 76 until 95) {
                    val step = (mx - 76 + (tick / 3)) % 3
                    val c = when (step) {
                        0 -> 0xFFFF3B4E.toInt()
                        1 -> 0xFF38E080.toInt()
                        else -> 0xFFFFE27A.toInt()
                    }
                    drawPx(out, mx, 139, c)
                    drawPx(out, mx, 140, c)
                    if (mx % 3 != 0) drawPx(out, mx, 142, if ((mx + tick / 4) % 2 == 0) 0xFFFFE27A.toInt() else 0xFFFF4555.toInt())
                }
            }
            PixelCityHoliday.NEW_YEAR -> {
                // Champagne gold bridge garland lights
                val phase = tick / 3
                for (x in 0 until W step 4) {
                    val spanPos = (x % 34) / 34.0
                    val drop = (sin(Math.PI * spanPos) * 3.0).roundToInt()
                    val by = BRIDGE_Y + 2 + drop
                    val bright = ((phase + (x / 4)) and 1) == 0
                    drawPx(out, x, by, if (bright) 0xFFFFF8D6.toInt() else 0xFFFFE680.toInt())
                }
                // 3 staggered 8-bit firework bursts across the sky
                val bursts = listOf(
                    Triple(56, 68, 0),
                    Triple(114, 62, 8),
                    Triple(164, 72, 16)
                )
                val colors = intArrayOf(0xFFFFE680.toInt(), 0xFFFF7A9E.toInt(), 0xFF7CEEFF.toInt())
                val dims = intArrayOf(0xFF9C8436.toInt(), 0xFF99425B.toInt(), 0xFF3F7D8A.toInt())
                bursts.forEachIndexed { idx, (bx, by, offset) ->
                    val ph = (tick + offset) % 24
                    if (ph in 1..14) {
                        val col = if (ph <= 9) colors[idx] else dims[idx]
                        val r = (ph * 1.15).roundToInt()
                        if (ph <= 3) {
                            drawSkyPx(out, bx, by, 0xFFFFF8D6.toInt())
                        }
                        val diag = (r * 0.72).roundToInt()
                        drawSkyPx(out, bx + r, by, col)
                        drawSkyPx(out, bx - r, by, col)
                        drawSkyPx(out, bx, by + r, col)
                        drawSkyPx(out, bx, by - r, col)
                        drawSkyPx(out, bx + diag, by + diag, col)
                        drawSkyPx(out, bx - diag, by + diag, col)
                        drawSkyPx(out, bx + diag, by - diag, col)
                        drawSkyPx(out, bx - diag, by - diag, col)
                        if (ph in 4..10) {
                            val r2 = max(1, r - 3)
                            val d2 = (r2 * 0.72).roundToInt()
                            drawSkyPx(out, bx + r2, by, dims[idx])
                            drawSkyPx(out, bx - r2, by, dims[idx])
                            drawSkyPx(out, bx, by + r2, dims[idx])
                            drawSkyPx(out, bx, by - r2, dims[idx])
                            drawSkyPx(out, bx + d2, by + d2, dims[idx])
                            drawSkyPx(out, bx - d2, by + d2, dims[idx])
                            drawSkyPx(out, bx + d2, by - d2, dims[idx])
                            drawSkyPx(out, bx - d2, by - d2, dims[idx])
                        }
                    }
                }
            }
            PixelCityHoliday.SANKRANTI -> {
                // Warm marigold & tangerine bridge garland lights (reflect in bay!)
                val phase = tick / 4
                for (x in 0 until W step 4) {
                    val spanPos = (x % 34) / 34.0
                    val drop = (sin(Math.PI * spanPos) * 3.0).roundToInt()
                    val by = BRIDGE_Y + 2 + drop
                    val slot = (x / 4) and 1
                    val bright = ((phase + slot) and 3) != 0
                    val col = if (slot == 0) {
                        if (bright) 0xFFFFD447.toInt() else 0xFFA67C24.toInt()
                    } else {
                        if (bright) 0xFFFF8A33.toInt() else 0xFFA64F1F.toInt()
                    }
                    drawPx(out, x, by, col)
                }
                // 4 swaying 8-bit diamond kites (occluded cleanly behind towers via drawSkyPx)
                val kiteCount = 4
                for (i in 0 until kiteCount) {
                    val baseX = when (i) {
                        0 -> 38
                        1 -> 84
                        2 -> 134
                        else -> 168
                    }
                    val baseY = when (i) {
                        0 -> 74
                        1 -> 66
                        2 -> 78
                        else -> 88
                    }
                    val mainCol = when (i) {
                        0 -> 0xFFFF8A33.toInt() // saffron
                        1 -> 0xFFFF5286.toInt() // magenta
                        2 -> 0xFF38D9C0.toInt() // turquoise
                        else -> 0xFFFFD447.toInt() // marigold
                    }
                    val spar = 0xFF28202B.toInt()
                    val kx = baseX + (sin(tick * 0.14 + i * 1.9) * 4.0).roundToInt()
                    val ky = baseY + (sin(tick * 0.20 + i * 1.3) * 2.0).roundToInt()
                    // Diamond body (radius 2)
                    drawSkyPx(out, kx, ky - 2, mainCol)
                    drawSkyPx(out, kx - 1, ky - 1, mainCol)
                    drawSkyPx(out, kx, ky - 1, mainCol)
                    drawSkyPx(out, kx + 1, ky - 1, mainCol)
                    drawSkyPx(out, kx - 2, ky, mainCol)
                    drawSkyPx(out, kx - 1, ky, mainCol)
                    drawSkyPx(out, kx, ky, spar)
                    drawSkyPx(out, kx + 1, ky, mainCol)
                    drawSkyPx(out, kx + 2, ky, mainCol)
                    drawSkyPx(out, kx - 1, ky + 1, mainCol)
                    drawSkyPx(out, kx, ky + 1, mainCol)
                    drawSkyPx(out, kx + 1, ky + 1, mainCol)
                    drawSkyPx(out, kx, ky + 2, mainCol)
                    // Subtle highlight + tail
                    drawSkyPx(out, kx - 1, ky - 1, 0xFFFFF4D6.toInt())
                    val tailFlip = if (((tick / 3) + i) % 2 == 0) 1 else -1
                    drawSkyPx(out, kx, ky + 3, spar)
                    drawSkyPx(out, kx + tailFlip, ky + 4, mainCol)
                    drawSkyPx(out, kx - tailFlip, ky + 5, 0xFFFFF4D6.toInt())
                }
            }
            PixelCityHoliday.REPUBLIC_DAY -> {
                val saffron = 0xFFFF8A33.toInt()
                val saffronDim = 0xFFB0581E.toInt()
                val ivory = 0xFFFFF6E5.toInt()
                val ivoryDim = 0xFFB3AA9B.toInt()
                val emerald = 0xFF28B86A.toInt()
                val emeraldDim = 0xFF196E41.toInt()
                val navy = 0xFF3560CC.toInt()

                // Tricolour bridge illumination in clean repeating bands
                val phase = tick / 5
                for (x in 0 until W step 3) {
                    val spanPos = (x % 34) / 34.0
                    val drop = (sin(Math.PI * spanPos) * 3.0).roundToInt()
                    val by = BRIDGE_Y + 2 + drop
                    val band = (x / 12) % 3
                    val pulse = ((phase + x / 6) and 3) != 0
                    val col = when (band) {
                        0 -> if (pulse) saffron else saffronDim
                        1 -> if (pulse) ivory else ivoryDim
                        else -> if (pulse) emerald else emeraldDim
                    }
                    drawPx(out, x, by, col)
                }

                // Rooftop marquee (x in 76 until 95) — Saffron / Ivory / Emerald with Ashoka navy center pulse
                for (mx in 76 until 95) {
                    val col = when {
                        mx in 85..86 -> if ((tick / 4) % 2 == 0) navy else ivory
                        mx < 82 -> saffron
                        mx < 89 -> ivory
                        else -> emerald
                    }
                    drawPx(out, mx, 139, col)
                    drawPx(out, mx, 140, col)
                }

                // Dignified high-altitude tricolour contrail streaks gliding slowly across upper sky
                val headX = ((tick * 2) % (W + 120)) - 40
                for (dx in 0 until 44) {
                    val cx = headX - dx
                    if (dx < 3) {
                        drawSkyPx(out, cx, 58, ivory)
                        drawSkyPx(out, cx, 60, ivory)
                        drawSkyPx(out, cx, 62, ivory)
                    } else if (dx < 30 || ((dx + tick) and 1) == 0) {
                        drawSkyPx(out, cx, 58, if (dx < 26) saffron else saffronDim)
                        drawSkyPx(out, cx, 60, if (dx < 26) ivory else ivoryDim)
                        drawSkyPx(out, cx, 62, if (dx < 26) emerald else emeraldDim)
                    }
                }
            }
            PixelCityHoliday.LUNAR_NEW_YEAR -> {
                val crimson = 0xFFFF4248.toInt()
                val crimsonDim = 0xFF9E2228.toInt()
                val gold = 0xFFFFE27A.toInt()
                val goldDim = 0xFFA6862C.toInt()

                // Vermilion crimson & imperial gold bridge garland lights
                val phase = tick / 4
                for (x in 0 until W step 4) {
                    val spanPos = (x % 34) / 34.0
                    val drop = (sin(Math.PI * spanPos) * 3.0).roundToInt()
                    val by = BRIDGE_Y + 2 + drop
                    val isGold = ((x / 4) and 1) == 0
                    val lit = ((phase + (x / 4)) and 3) != 0
                    drawPx(out, x, by, if (isGold) (if (lit) gold else goldDim) else (if (lit) crimson else crimsonDim))
                }

                // Rooftop marquee alternating crimson / imperial gold lantern glow
                for (mx in 76 until 95) {
                    val litGold = ((mx - 76 + tick / 4) and 1) == 0
                    val col = if (litGold) gold else crimson
                    drawPx(out, mx, 139, col)
                    drawPx(out, mx, 140, if (litGold) 0xFFFFC947.toInt() else crimsonDim)
                }

                // 5 rising Kongming floating sky lanterns
                for (i in 0 until 5) {
                    val baseX = when (i) {
                        0 -> 34
                        1 -> 72
                        2 -> 108
                        3 -> 146
                        else -> 174
                    }
                    val lx = baseX + (sin(tick * 0.11 + i * 2.1) * 3.0).roundToInt()
                    val ly = 112 - ((tick / 2 + i * 11) % 56)
                    drawSkyPx(out, lx - 1, ly, crimson)
                    drawSkyPx(out, lx, ly, crimson)
                    drawSkyPx(out, lx + 1, ly, crimson)
                    drawSkyPx(out, lx - 1, ly + 1, crimson)
                    drawSkyPx(out, lx, ly + 1, gold)
                    drawSkyPx(out, lx + 1, ly + 1, crimson)
                    drawSkyPx(out, lx, ly + 2, if (((tick / 2) + i) % 2 == 0) gold else 0xFFFFB84D.toInt())
                }
            }
            PixelCityHoliday.VALENTINE -> {
                val rose = 0xFFFF78A8.toInt()
                val roseDim = 0xFF9C4264.toInt()
                val peach = 0xFFFFC4B0.toInt()
                val ivory = 0xFFFFF0E8.toInt()

                // Soft rose-gold, blush-peach & ivory bridge garland lights
                val phase = tick / 5
                for (x in 0 until W step 4) {
                    val spanPos = (x % 34) / 34.0
                    val drop = (sin(Math.PI * spanPos) * 3.0).roundToInt()
                    val by = BRIDGE_Y + 2 + drop
                    val slot = (x / 4) % 3
                    val lit = ((phase + slot) and 3) != 0
                    val col = when (slot) {
                        0 -> if (lit) rose else roseDim
                        1 -> if (lit) peach else roseDim
                        else -> if (lit) ivory else peach
                    }
                    drawPx(out, x, by, col)
                }

                // Subtle pulsing rose-pink pixel heart motif on rooftop marquee (centered at x = 85)
                val pulse = (tick / 6) % 2 == 0
                val heartCol = if (pulse) 0xFFFF78A8.toInt() else 0xFFE65C8E.toInt()
                for (mx in 76 until 95) {
                    drawPx(out, mx, 139, 0xFF2E1A2A.toInt())
                    drawPx(out, mx, 140, 0xFF2E1A2A.toInt())
                }
                drawSkyPx(out, 83, 136, heartCol)
                drawSkyPx(out, 84, 136, heartCol)
                drawSkyPx(out, 86, 136, heartCol)
                drawSkyPx(out, 87, 136, heartCol)
                drawPx(out, 83, 137, heartCol)
                drawPx(out, 84, 137, ivory)
                drawPx(out, 85, 137, heartCol)
                drawPx(out, 86, 137, heartCol)
                drawPx(out, 87, 137, heartCol)
                drawPx(out, 84, 138, heartCol)
                drawPx(out, 85, 138, heartCol)
                drawPx(out, 86, 138, heartCol)
                drawPx(out, 85, 139, heartCol)

                // Sparse, calm rising rose-gold firefly sparks above the harbor
                for (i in 0 until 6) {
                    val fx = 28 + i * 28 + (sin(tick * 0.12 + i * 1.7) * 5.0).roundToInt()
                    val fy = 124 - ((tick + i * 9) % 58)
                    val bright = ((tick / 3 + i) % 3) != 0
                    drawSkyPx(out, fx, fy, if (bright) rose else peach)
                }
            }
            PixelCityHoliday.SHIVRATRI -> {
                val diyaBase = 0xFFFF9F3A.toInt()
                val flameCore = 0xFFFFF2B2.toInt()
                val flameTip = 0xFFFFC95C.toInt()
                val mystic = 0xFFC8D6FF.toInt()
                val mysticDim = 0xFF7B8BB8.toInt()

                // Sacred golden oil-lamp diyas spaced cleanly along bridge parapet (reflect in bay!)
                for (x in 6 until W step 12) {
                    val flick = ((tick / 3) + (x / 12)) % 3
                    drawPx(out, x - 1, BRIDGE_Y + 2, diyaBase)
                    drawPx(out, x, BRIDGE_Y + 2, diyaBase)
                    drawPx(out, x + 1, BRIDGE_Y + 2, diyaBase)
                    drawPx(out, x, BRIDGE_Y + 1, if (flick == 0) flameTip else flameCore)
                }

                // Serene drifting indigo-silver starlight motes across the upper sky
                for (i in 0 until 6) {
                    val mx = 24 + i * 29 + (sin(tick * 0.08 + i * 2.3) * 4.0).roundToInt()
                    val my = 118 - ((tick / 2 + i * 10) % 56)
                    val bright = ((tick / 4 + i) and 1) == 0
                    drawSkyPx(out, mx, my, if (bright) mystic else mysticDim)
                }
            }
            else -> Unit
        }
    }

    private fun drawHolidayForeground(out: IntArray, holiday: PixelCityHoliday) {
        when (holiday) {
            PixelCityHoliday.CHRISTMAS -> {
                val tw = tick / 4
                // 1. Soft snow-frosted bough highlights on both left pine canopies
                val frost = 0xFFD8EAFF.toInt()
                for (y in 188..226) {
                    val rowOff = y * W
                    val upOff = (y - 1) * W
                    for (x in 2..32) {
                        val idx = staticBuf[rowOff + x].toInt() and 0xFF
                        val upIdx = staticBuf[upOff + x].toInt() and 0xFF
                        if ((idx == 56 || idx == 57) && upIdx < 54 && ((x + y) % 2 == 0)) {
                            drawPx(out, x, y, frost)
                        }
                    }
                }

                // 2. Glowing 3×3 golden star topper atop tall left pine (cx = 11)
                val starX = 11
                val starY = cliffProfile[11] - 37
                val starCore = 0xFFFFF6BF.toInt()
                val starArm = if ((tick / 4) % 2 == 0) 0xFFFFCB47.toInt() else 0xFFD99E2B.toInt()
                drawPx(out, starX, starY, starCore)
                drawPx(out, starX - 1, starY, starArm)
                drawPx(out, starX + 1, starY, starArm)
                drawPx(out, starX, starY - 1, starArm)
                drawPx(out, starX, starY + 1, starArm)

                // 3. Hand-placed twinkling ornaments strictly inside both pine silhouettes
                val ornamentCols = intArrayOf(
                    0xFFFF4555.toInt(),
                    0xFFFFE066.toInt(),
                    0xFF3CE88A.toInt(),
                    0xFF72E4FF.toInt()
                )
                val ornaments = arrayOf(
                    // Tall pine (cx = 11)
                    intArrayOf(11, 196, 1), intArrayOf(8, 200, 0), intArrayOf(14, 201, 3),
                    intArrayOf(10, 206, 2), intArrayOf(15, 207, 1), intArrayOf(7, 211, 3),
                    intArrayOf(12, 213, 0), intArrayOf(16, 215, 2), intArrayOf(9, 217, 1),
                    intArrayOf(14, 218, 0), intArrayOf(6, 218, 2),
                    // Secondary pine (cx = 24)
                    intArrayOf(24, 204, 1), intArrayOf(21, 209, 0), intArrayOf(27, 210, 3),
                    intArrayOf(23, 214, 2), intArrayOf(26, 216, 0), intArrayOf(20, 218, 1),
                    intArrayOf(28, 219, 2)
                )
                for (i in ornaments.indices) {
                    val ox = ornaments[i][0]
                    val oy = ornaments[i][1]
                    if (ox in 0 until W && oy in 0 until H) {
                        val b = staticBuf[oy * W + ox].toInt() and 0xFF
                        if (b in 54..57) {
                            val col = ornamentCols[ornaments[i][2]]
                            val lit = ((tw + i) % 4) != 0
                            drawPx(out, ox, oy, if (lit) col else lerpArgb(col, 0xFF0A0D19.toInt(), 0.45f))
                        }
                    }
                }

                // 4. Right streetlamp Christmas wreath with crimson bow
                val lx = 176
                val ly = cliffProfile[lx]
                val wreath = 0xFF2ECC71.toInt()
                val bow = 0xFFFF3B4E.toInt()
                drawPx(out, lx - 1, ly - 14, wreath)
                drawPx(out, lx, ly - 14, wreath)
                drawPx(out, lx + 1, ly - 14, wreath)
                drawPx(out, lx - 1, ly - 13, wreath)
                drawPx(out, lx + 1, ly - 13, wreath)
                drawPx(out, lx - 1, ly - 12, wreath)
                drawPx(out, lx, ly - 12, bow)
                drawPx(out, lx + 1, ly - 12, wreath)

                // 5. Right wrought-iron railing fairy lights
                for (rx in 164..192 step 5) {
                    val ry = cliffProfile[rx] - 5
                    val isGold = ((rx / 5) and 1) == 0
                    val lit = ((tw + rx) % 3) != 0
                    val col = if (isGold) {
                        if (lit) 0xFFFFE066.toInt() else 0xFFA68934.toInt()
                    } else {
                        if (lit) 0xFFFF4555.toInt() else 0xFFA32635.toInt()
                    }
                    drawPx(out, rx, ry, col)
                }
            }
            PixelCityHoliday.NEW_YEAR -> {
                val tw = tick / 3
                for (rx in 164..192 step 5) {
                    val ry = cliffProfile[rx] - 5
                    val lit = ((tw + rx) and 1) == 0
                    drawPx(out, rx, ry, if (lit) 0xFFFFF8D6.toInt() else 0xFFFFE680.toInt())
                }
            }
            PixelCityHoliday.SANKRANTI -> {
                val tw = tick / 4
                // Warm bonfire amber railing lights on right cliff
                for (rx in 164..192 step 5) {
                    val ry = cliffProfile[rx] - 5
                    val lit = ((tw + rx) and 1) == 0
                    drawPx(out, rx, ry, if (lit) 0xFFFFD447.toInt() else 0xFFFF8A33.toInt())
                }
                // Subtle golden sparks rising near left cliffside pines
                for (i in 0 until 4) {
                    val sx = 6 + i * 7 + (((tick / 2) + i) % 3) - 1
                    val sy = cliffProfile[sx] - 8 - ((tick + i * 5) % 18)
                    drawPx(out, sx, sy, if (((tick + i) and 1) == 0) 0xFFFFD447.toInt() else 0xFFFF8A33.toInt())
                }
            }
            PixelCityHoliday.REPUBLIC_DAY -> {
                val tw = tick / 4
                for (rx in 164..192 step 4) {
                    val ry = cliffProfile[rx] - 5
                    val band = ((rx - 164) / 4) % 3
                    val col = when (band) {
                        0 -> if (((tw + rx) and 3) != 0) 0xFFFF8A33.toInt() else 0xFFB0581E.toInt()
                        1 -> if (((tw + rx) and 3) != 0) 0xFFFFF6E5.toInt() else 0xFFB3AA9B.toInt()
                        else -> if (((tw + rx) and 3) != 0) 0xFF28B86A.toInt() else 0xFF196E41.toInt()
                    }
                    drawPx(out, rx, ry, col)
                }
            }
            PixelCityHoliday.LUNAR_NEW_YEAR -> {
                val tw = tick / 3
                for (rx in 164..192 step 5) {
                    val ry = cliffProfile[rx] - 5
                    val isGold = ((rx / 5 + tw) and 1) == 0
                    drawPx(out, rx, ry, if (isGold) 0xFFFFE27A.toInt() else 0xFFFF4248.toInt())
                }
            }
            PixelCityHoliday.VALENTINE -> {
                val tw = tick / 5
                for (rx in 164..192 step 5) {
                    val ry = cliffProfile[rx] - 5
                    val col = when (((rx / 5) + tw) % 3) {
                        0 -> 0xFFFF78A8.toInt()
                        1 -> 0xFFFFC4B0.toInt()
                        else -> 0xFFFFF0E8.toInt()
                    }
                    drawPx(out, rx, ry, col)
                }
                // Gentle rising blush-gold firefly near right railing
                val fy = cliffProfile[176] - 10 - (tick % 16)
                drawPx(out, 176 + ((tick / 3) % 3) - 1, fy, 0xFFFFC4B0.toInt())
            }
            PixelCityHoliday.SHIVRATRI -> {
                val tw = tick / 3
                for (rx in 164..192 step 7) {
                    val ry = cliffProfile[rx] - 5
                    drawPx(out, rx - 1, ry, 0xFFFF9F3A.toInt())
                    drawPx(out, rx, ry, 0xFFFF9F3A.toInt())
                    drawPx(out, rx + 1, ry, 0xFFFF9F3A.toInt())
                    drawPx(out, rx, ry - 1, if (((tw + rx) and 1) == 0) 0xFFFFF2B2.toInt() else 0xFFFFC95C.toInt())
                }
            }
            else -> Unit
        }
    }

    private fun drawForegroundWeather(
        out: IntArray,
        weather: PixelCityWeather,
        lightningFlash: Boolean,
        holiday: PixelCityHoliday = PixelCityHoliday.NONE
    ) {
        val festiveSnow = holiday == PixelCityHoliday.CHRISTMAS &&
            (weather == PixelCityWeather.CLEAR || weather == PixelCityWeather.CLOUDY)
        if (festiveSnow) {
            drawSnowCaps(out)
            drawSnowTier(out, tier = 1, festive = true)
            drawSnowTier(out, tier = 2, festive = true)
            return
        }
        when (weather) {
            PixelCityWeather.AUTO, PixelCityWeather.CLEAR -> {
                if (!baseSpec.isDay && (activeTime == PixelCityTimeOfDay.NIGHT || activeTime == PixelCityTimeOfDay.MIDNIGHT)) {
                    val ph = tick % 56
                    if (ph < 10) {
                        val sx = 28 + ph * 8
                        val sy = 26 + ph * 3
                        drawPx(out, sx, sy, frameClut[72])
                        drawPx(out, sx - 1, sy, frameClut[10])
                        drawPx(out, sx - 3, sy - 1, frameClut[9])
                        drawPx(out, sx - 5, sy - 2, frameClut[8])
                    }
                } else if (baseSpec.isDay || activeTime == PixelCityTimeOfDay.DAWN || activeTime == PixelCityTimeOfDay.SUNSET) {
                    val flap = ((tick / 4) % 2) == 0
                    val birdCol = frameClut[73]
                    val d = if (flap) -1 else 1
                    birds.forEach { b ->
                        val bx = floor(((b.x + tick * b.spd) % (W + 24f))).toInt() - 12
                        val by = b.y
                        drawPx(out, bx, by, birdCol)
                        drawPx(out, bx - 1, by + d, birdCol)
                        drawPx(out, bx - 2, by + d * 2, birdCol)
                        drawPx(out, bx + 1, by + d, birdCol)
                        drawPx(out, bx + 2, by + d * 2, birdCol)
                    }
                }
            }
            PixelCityWeather.CLOUDY -> Unit
            PixelCityWeather.RAIN, PixelCityWeather.STORM -> {
                val isStorm = weather == PixelCityWeather.STORM
                val bright = frameClut[70]
                val dim = frameClut[71]
                drawRainTier(out, tier = 1, isStorm = isStorm)
                drawRainTier(out, tier = 2, isStorm = isStorm)
                if (lightningFlash) {
                    var lx = 86
                    var ly = 18
                    while (ly < 156) {
                        drawPx(out, lx, ly, frameClut[72])
                        drawPx(out, lx + 1, ly, frameClut[72])
                        drawPx(out, lx, ly + 1, bright)
                        lx += when {
                            ly % 12 == 4 -> -3
                            ly % 8 == 0 -> 4
                            else -> -1
                        }
                        if (ly == 64) {
                            drawPx(out, lx + 3, ly + 2, bright)
                            drawPx(out, lx + 6, ly + 4, bright)
                            drawPx(out, lx + 8, ly + 7, dim)
                        }
                        ly += 2
                    }
                }
            }
            PixelCityWeather.SNOW -> {
                drawSnowCaps(out)
                drawSnowTier(out, tier = 1, festive = false)
                drawSnowTier(out, tier = 2, festive = false)
            }
        }
    }

    private fun drawSnowCaps(out: IntArray) {
        val bright = frameClut[70]
        for (x in 0 until W) {
            val cy = cliffProfile[x]
            if (((x + 2) / 5) % 6 != 4) drawPx(out, x, cy, bright)
            val rTop = roofMap[x]
            if (rTop > 0) {
                drawPx(out, x, rTop, bright)
                if (x % 2 == 0) drawPx(out, x, rTop - 1, bright)
            }
        }
    }

    private fun drawSnowTier(out: IntArray, tier: Int, festive: Boolean) {
        val bright = frameClut[70]
        val dim = frameClut[71]
        val farCol = lerpArgb(frameClut[5], dim, 0.42f)
        val midCol = lerpArgb(frameClut[14], bright, 0.58f)
        val midLitCol = lerpArgb(bright, frameClut[27], 0.45f)
        val swayFreq = when (tier) { 0 -> 0.08f; 1 -> 0.11f; else -> 0.13f }
        val swayAmp = when (tier) { 0 -> 2.2f; 1 -> 4.0f; else -> 6.2f }
        val maxY = when (tier) { 0 -> HORIZON_Y + 2; 1 -> BAY_BOTTOM_Y; else -> H }

        for (i in snowFlakes.indices) {
            val f = snowFlakes[i]
            if (f.depth != tier) continue
            if (festive && (i % 2 == 1)) continue
            val sx = floor((f.x + sin(tick * swayFreq + f.phase) * swayAmp + W * 4f) % W).toInt()
            val sy = floor((f.y + tick * f.spd) % maxY.toFloat()).toInt()
            if (sy < 18 || sx !in 0 until W || sy !in 0 until H) continue
            val pIdx = sy * W + sx
            val depth = depthBuf[pIdx]
            when (tier) {
                0 -> {
                    if (depth >= DEPTH_REAR_TOWER) continue
                    blendPx(out, sx, sy, farCol, 0.36f)
                }
                1 -> {
                    if (depth >= DEPTH_FOREGROUND) continue
                    val bufIdx = staticBuf[pIdx].toInt() and 0xFF
                    if (bufIdx in 24..31) {
                        blendPx(out, sx, sy, midLitCol, 0.78f)
                    } else {
                        blendPx(out, sx, sy, midCol, 0.62f)
                    }
                    if (f.big && sx + 1 < W && depthBuf[sy * W + sx + 1] < DEPTH_FOREGROUND) {
                        blendPx(out, sx + 1, sy, midCol, 0.30f)
                    }
                }
                else -> {
                    val lowerFade = if (sy <= 246) 1f else (1f - (sy - 246f) / 176f).coerceAtLeast(0.20f)
                    blendPx(out, sx, sy, bright, 0.88f * lowerFade)
                    if (f.big) {
                        if (sx + 1 < W) blendPx(out, sx + 1, sy, bright, 0.58f * lowerFade)
                        if (sy + 1 < H) blendPx(out, sx, sy + 1, bright, 0.48f * lowerFade)
                        if (sx + 1 < W && sy + 1 < H) blendPx(out, sx + 1, sy + 1, dim, 0.26f * lowerFade)
                    }
                }
            }
        }
    }

    private fun buildStaticScene(winLitProb: Double) {
        staticBuf.fill(0)
        depthBuf.fill(DEPTH_SKY)
        roofMap.fill(-1)
        val rng = Mulberry32(20261224)
        var currentDepth = DEPTH_SKY

        fun setPx(x: Int, y: Int, c: Int) {
            if (x in 0 until W && y in 0 until H) {
                val i = y * W + x
                staticBuf[i] = c.toByte()
                depthBuf[i] = currentDepth
            }
        }
        fun fillRect(x: Int, y: Int, w: Int, h: Int, c: Int) {
            for (yy in y until y + h) {
                for (xx in x until x + w) setPx(xx, yy, c)
            }
        }

        // 1. Ordered 4×4 Bayer-dithered sky canopy
        for (y in 0 until HORIZON_Y) {
            val t = (y.toFloat() / (HORIZON_Y - 1)) * 7f
            val i0 = floor(t).toInt()
            val i1 = min(7, i0 + 1)
            val frac = t - i0
            val rowOff = (y and 3) * 4
            for (x in 0 until W) {
                val thr = (BAYER4[rowOff + (x and 3)] + 0.5f) / 16f
                setPx(x, y, if (frac > thr) i1 else i0)
            }
        }

        // 2. Twinkling starfield (calm behind top-left At a Glance)
        for (i in 0 until 120) {
            val sx = (rng.next() * (W - 6)).toInt() + 3
            val sy = (rng.next() * 142).toInt() + 6
            if (sy < 22) continue
            if (sy < 54 && sx < 130 && rng.next() < 0.78) continue
            val g = 8 + (rng.next() * 4).toInt()
            setPx(sx, sy, g)
            if (i % 14 == 0 && sy in 29..123) {
                val arm = 8 + ((g + 2) and 3)
                setPx(sx - 1, sy, arm); setPx(sx + 1, sy, arm)
                setPx(sx, sy - 1, arm); setPx(sx, sy + 1, arm)
            }
        }

        // 3. Far misty mountains
        currentDepth = DEPTH_MOUNTAIN
        for (x in 0 until W) {
            val ridge = sin(x * 0.036 + 0.5) * 14 + sin(x * 0.085 + 2.0) * 6 + cos(x * 0.021) * 8
            val topY = (166 - abs(ridge)).roundToInt()
            for (y in topY until HORIZON_Y) {
                setPx(x, y, when {
                    y == topY -> 14
                    y - topY < 5 -> 13
                    else -> 12
                })
            }
        }

        // 4. Distant background skyline
        currentDepth = DEPTH_DISTANT_CITY
        var dx = 0
        while (dx < W) {
            val bw = 9 + (rng.next() * 13).toInt()
            val bh = 28 + (rng.next() * 52).toInt()
            val topY = HORIZON_Y - bh
            for (y in topY until HORIZON_Y) {
                for (x in dx until min(W, dx + bw)) {
                    setPx(x, y, if (y == topY || x == dx + bw - 1) 17 else if (y - topY < 3) 16 else 15)
                }
            }
            var wy = topY + 5
            while (wy < HORIZON_Y - 14) {
                var wx = dx + 2
                while (wx < min(W - 2, dx + bw - 2)) {
                    if (rng.next() < winLitProb * 0.28) setPx(wx, wy, if (rng.next() < 0.72) 24 else 28)
                    wx += 3
                }
                wy += 6
            }
            dx += bw + (if (rng.next() < 0.35) 3 else 0)
        }

        // 5. Hero midground skyline
        towers.forEachIndexed { idx, b ->
            currentDepth = if (b.isFg) DEPTH_FG_TOWER else DEPTH_REAR_TOWER
            val dark = if (b.isFg) 21 else 18
            val body = if (b.isFg) 22 else 19
            val edge = if (b.isFg) 23 else 20

            for (rx in b.x until min(W, b.x + b.w)) roofMap[rx] = b.top

            fillRect(b.x, b.top, b.w, HORIZON_Y - b.top, body)
            fillRect(b.x, b.top, 3, HORIZON_Y - b.top, dark)
            fillRect(b.x + b.w - 2, b.top, 2, HORIZON_Y - b.top, edge)
            fillRect(b.x, b.top, b.w, 2, edge)
            fillRect(b.x, b.top + 2, b.w, 1, dark)

            when (b.kind) {
                "watertower" -> {
                    fillRect(b.x + 6, b.top - 4, 2, 4, dark)
                    fillRect(b.x + 13, b.top - 4, 2, 4, dark)
                    fillRect(b.x + 4, b.top - 13, 12, 9, body)
                    fillRect(b.x + 4, b.top - 13, 2, 9, dark)
                    fillRect(b.x + 14, b.top - 13, 2, 9, edge)
                    fillRect(b.x + 5, b.top - 15, 10, 2, edge)
                    fillRect(b.x + 8, b.top - 17, 4, 2, edge)
                    for (rx in (b.x + 4)..(b.x + 15)) roofMap[rx] = b.top - 15
                }
                "setback" -> {
                    fillRect(b.x + 3, b.top - 9, b.w - 6, 9, body)
                    fillRect(b.x + 3, b.top - 9, b.w - 6, 2, edge)
                    fillRect(b.x + 7, b.top - 18, 2, 9, edge)
                    setPx(b.x + 7, b.top - 19, 36); setPx(b.x + 8, b.top - 19, 36)
                    for (rx in (b.x + 3) until (b.x + b.w - 3)) roofMap[rx] = b.top - 9
                }
                "spire" -> {
                    fillRect(b.x + 3, b.top - 8, b.w - 6, 8, body)
                    fillRect(b.x + 3, b.top - 8, b.w - 6, 2, edge)
                    fillRect(b.x + 7, b.top - 16, b.w - 14, 8, body)
                    fillRect(b.x + 7, b.top - 16, b.w - 14, 2, edge)
                    fillRect(b.x + 11, b.top - 30, 2, 14, dark)
                    setPx(b.x + 12, b.top - 30, edge)
                    fillRect(b.x + 11, b.top - 32, 2, 2, 34)
                    for (rx in (b.x + 3) until (b.x + b.w - 3)) roofMap[rx] = b.top - 8
                    for (rx in (b.x + 7) until (b.x + b.w - 7)) roofMap[rx] = b.top - 16
                }
                "marquee" -> {
                    fillRect(b.x + 5, b.top - 3, 2, 3, dark)
                    fillRect(b.x + b.w - 7, b.top - 3, 2, 3, dark)
                    fillRect(b.x + 3, b.top - 10, b.w - 6, 8, 21)
                    fillRect(b.x + 3, b.top - 10, b.w - 6, 1, edge)
                    for (mx in (b.x + 5) until (b.x + b.w - 5)) {
                        val c = 34 + ((mx - b.x) and 3)
                        setPx(mx, b.top - 7, c)
                        setPx(mx, b.top - 6, c)
                        if (mx % 3 != 0) setPx(mx, b.top - 4, 24 + ((mx + 1) and 3))
                    }
                    for (rx in (b.x + 3) until (b.x + b.w - 3)) roofMap[rx] = b.top - 10
                }
                "clock" -> {
                    fillRect(b.x + 2, b.top - 8, b.w - 4, 8, body)
                    fillRect(b.x + 2, b.top - 8, b.w - 4, 2, edge)
                    fillRect(b.x + 5, b.top - 13, b.w - 10, 5, dark)
                    fillRect(b.x + 5, b.top - 13, b.w - 10, 1, edge)
                    // Symmetrical 9×9 pixel circular dial (hands drawn live in renderFrame)
                    val clkX = b.x + 12
                    val clkY = b.top + 7
                    for (cdy in -4..4) {
                        for (cdx in -4..4) {
                            val cd2 = cdx * cdx + cdy * cdy
                            when {
                                cd2 <= 18 -> setPx(clkX + cdx, clkY + cdy, 27)
                                cd2 <= 22 -> setPx(clkX + cdx, clkY + cdy, 21)
                            }
                        }
                    }
                    fillRect(b.x + 11, b.top - 22, 2, 9, edge)
                    fillRect(b.x + 11, b.top - 24, 2, 2, 36)
                    for (rx in (b.x + 2) until (b.x + b.w - 2)) roofMap[rx] = b.top - 8
                }
                "terrace" -> {
                    fillRect(b.x + 3, b.top - 5, 8, 5, dark)
                    fillRect(b.x + 14, b.top - 7, 8, 7, body)
                    fillRect(b.x + 14, b.top - 7, 8, 2, edge)
                    fillRect(b.x + 20, b.top - 16, 1, 9, edge)
                    fillRect(b.x + 20, b.top - 18, 2, 2, 35)
                }
                "citadel" -> {
                    for (step in 0 until 12) {
                        val yy = b.top - step
                        val sw = max(5, (b.w - step * 1.4).roundToInt())
                        fillRect(b.x, yy, sw, 1, if (step == 11) edge else body)
                        setPx(b.x + sw - 1, yy, edge)
                    }
                    fillRect(b.x + 4, b.top - 20, 2, 8, edge)
                    fillRect(b.x + 4, b.top - 22, 2, 2, 34)
                    roofMap[b.x + 3] = b.top - 11
                }
            }

            val startX = b.x + 4
            val endX = b.x + b.w - 3
            val fStep = if (idx % 2 == 0) 6 else 5
            var wy = b.top + (if (b.kind == "clock") 14 else 6)
            while (wy < BRIDGE_Y - 5) {
                val floorActive = rng.next() < (winLitProb * 1.05 + 0.12)
                var wx = startX
                while (wx < endX) {
                    if (wx + 2 < endX) {
                        val r = rng.next()
                        if (floorActive && r < winLitProb) {
                            val warm = r < winLitProb * 0.78
                            val grp = if (warm) (24 + (rng.next() * 4).toInt()) else (28 + (rng.next() * 4).toInt())
                            fillRect(wx, wy, 2, 2, grp)
                            if (fStep == 6) setPx(wx + 1, wy + 2, if (warm) 24 + ((grp + 1) and 3) else grp)
                        } else {
                            fillRect(wx, wy, 2, 2, if ((wx + wy) % 3 == 0) 33 else 32)
                        }
                    }
                    wx += 4
                }
                wy += fStep
            }
        }

        // 6. Arched harbor bridge
        currentDepth = DEPTH_BRIDGE_BAY
        fillRect(0, BRIDGE_Y, W, 2, 64)
        fillRect(0, BRIDGE_Y + 2, W, 3, 63)
        fillRect(0, BRIDGE_Y + 5, W, 2, 62)
        val archSpan = 34
        var ax = 0
        while (ax < W + archSpan) {
            fillRect(ax - 3, BRIDGE_Y + 5, 6, HORIZON_Y - BRIDGE_Y - 5, 62)
            fillRect(ax + 1, BRIDGE_Y + 5, 2, HORIZON_Y - BRIDGE_Y - 5, 63)
            if (ax in 9 until W - 8) {
                fillRect(ax - 1, BRIDGE_Y - 3, 2, 3, 63)
                fillRect(ax - 1, BRIDGE_Y - 4, 2, 2, 65)
            }
            for (ox in 3 until archSpan - 3) {
                val nx = (ox - archSpan / 2f) / (archSpan / 2f - 2f)
                if (abs(nx) <= 1f) {
                    val drop = ((1f - sqrt(1f - nx * nx)) * 8f).roundToInt()
                    fillRect(ax + ox, BRIDGE_Y + 5, 1, drop + 1, 63)
                    setPx(ax + ox, BRIDGE_Y + 5 + drop + 1, 62)
                }
            }
            ax += archSpan
        }

        // 7. Clean bay water base (dynamic reflections composited in renderFrame)
        for (y in HORIZON_Y until BAY_BOTTOM_Y) {
            val depth = (y - HORIZON_Y).toFloat() / (BAY_BOTTOM_Y - HORIZON_Y)
            val baseIdx = when {
                depth < 0.28f -> 44
                depth < 0.62f -> 43
                else -> 42
            }
            val rowOff = (y and 3) * 4
            for (x in 0 until W) {
                val bayer = BAYER4[rowOff + (x and 3)] / 16f
                val col = if (depth < 0.35f && bayer > 0.64f) 43 else baseIdx
                setPx(x, y, col)
            }
        }

        // 8. Opaque foreground cliff overlook & locked ultra-dark basalt dock ground
        currentDepth = DEPTH_FOREGROUND
        for (x in 0 until W) {
            val cy = cliffProfile[x]
            setPx(x, cy, 51)
            for (dy in 1..5) {
                val py = cy + dy
                val thr = (BAYER4[(py and 3) * 4 + (x and 3)] + 0.5f) / 16f
                val strata = when (dy) {
                    1 -> if (thr > 0.30f) 52 else 53
                    2 -> if (thr > 0.58f) 52 else 53
                    3 -> 53
                    4 -> if (thr > 0.72f) 61 else 53
                    else -> if (thr > 0.45f) 61 else 53
                }
                setPx(x, py, strata)
            }
            for (y in (cy + 6) until H) {
                val d = (y - (cy + 6)) / 52f
                val thr = (BAYER4[(y and 3) * 4 + (x and 3)] + 0.5f) / 16f
                val idx = when {
                    d < 0.25f -> if (thr > 0.45f) 61 else 60
                    d < 0.58f -> if (thr > 0.52f) 60 else 59
                    d < 1.1f -> if (thr > 0.62f) 59 else 58
                    else -> 58
                }
                setPx(x, y, idx)
            }
        }

        // 9. Opaque lush 4-tone foliage clusters strictly AFTER bay water
        fun stampLeafCluster(cx: Float, cy: Float, rx: Float, ry: Float, baseIdx: Int) {
            for (y in floor(cy - ry).toInt()..kotlin.math.ceil(cy + ry).toInt()) {
                for (x in floor(cx - rx).toInt()..kotlin.math.ceil(cx + rx).toInt()) {
                    val nx = (x - cx) / rx
                    val ny = (y - cy) / ry
                    if (nx * nx + ny * ny > 1.0 + (rng.next() * 0.24 - 0.12)) continue
                    val light = (-ny * 0.72 + nx * 0.35) + (rng.next() * 0.35 - 0.17)
                    val c = when {
                        light > 0.56 -> baseIdx + 3
                        light > 0.14 -> baseIdx + 2
                        light < -0.35 -> baseIdx
                        else -> baseIdx + 1
                    }
                    setPx(x, y, c)
                }
            }
        }

        listOf(11 to 28, 24 to 20).forEach { (cx, h) ->
            val base = cliffProfile[cx]
            fillRect(cx - 1, base - 6, 3, 7, 54)
            for (i in 0 until 6) {
                val ry = base - 7f - i * (h / 6f)
                val rx = max(3f, 10f - i * 1.4f)
                stampLeafCluster(cx.toFloat(), ry, rx, 4.4f, 54)
            }
        }
        stampLeafCluster(6f, 228f, 12f, 8f, 54)
        stampLeafCluster(18f, 232f, 10f, 7f, 54)
        stampLeafCluster(30f, 231f, 8f, 6f, 54)
        stampLeafCluster(4f, 218f, 8f, 7f, 54)

        for (rx in 162 until W) {
            val cy = cliffProfile[rx]
            setPx(rx, cy - 5, 52)
            setPx(rx, cy - 2, 53)
        }
        var rx = 164
        while (rx < W) {
            fillRect(rx, cliffProfile[rx] - 5, 1, 6, 54)
            rx += 7
        }
        val lx = 176
        val ly = cliffProfile[lx]
        fillRect(lx, ly - 22, 2, 22, 54)
        fillRect(lx - 4, ly - 22, 5, 1, 52)
        fillRect(lx - 5, ly - 20, 4, 3, 66)
        setPx(lx - 6, ly - 19, 67); setPx(lx - 1, ly - 19, 67)
        setPx(lx - 4, ly - 17, 67); setPx(lx - 3, ly - 17, 67)

        stampLeafCluster(190f, 224f, 10f, 8f, 54)
        stampLeafCluster(185f, 212f, 9f, 7f, 54)
        stampLeafCluster(179f, 230f, 9f, 6f, 54)
    }

    private fun populateClut(spec: PaletteSpec, out: IntArray) {
        spec.sky.copyInto(out, 0)
        spec.stars.copyInto(out, 8)
        spec.mtn.copyInto(out, 12)
        spec.dist.copyInto(out, 15)
        spec.mid.copyInto(out, 18)
        spec.fg.copyInto(out, 21)
        spec.winA.copyInto(out, 24)
        spec.winB.copyInto(out, 28)
        spec.winOff.copyInto(out, 32)
        spec.beacon.copyInto(out, 34)
        spec.waterShim.copyInto(out, 38)
        spec.waterBase.copyInto(out, 42)
        spec.celestial.copyInto(out, 45)
        spec.cloud.copyInto(out, 48)
        spec.cliff.copyInto(out, 51)
        spec.foliage.copyInto(out, 54)
        spec.basalt.copyInto(out, 58)
        spec.bridge.copyInto(out, 62)
        spec.lamp.copyInto(out, 66)
        spec.mono.copyInto(out, 68)
        spec.weather.copyInto(out, 70)
        spec.accent.copyInto(out, 72)
        spec.cloudFar.copyInto(out, 74)
        spec.cloudNear.copyInto(out, 77)
    }

    private fun lerpArgb(c1: Int, c2: Int, t: Float): Int {
        val inv = 1f - t
        val r = (((c1 shr 16) and 0xFF) * inv + ((c2 shr 16) and 0xFF) * t).toInt().coerceIn(0, 255)
        val g = (((c1 shr 8) and 0xFF) * inv + ((c2 shr 8) and 0xFF) * t).toInt().coerceIn(0, 255)
        val b = ((c1 and 0xFF) * inv + (c2 and 0xFF) * t).toInt().coerceIn(0, 255)
        return (0xFF shl 24) or (r shl 16) or (g shl 8) or b
    }

    companion object {
        const val W = 195
        const val H = 422
        const val PALETTE_SIZE = 96
        private const val HORIZON_Y = 204
        private const val BRIDGE_Y = 190
        private const val BAY_BOTTOM_Y = 238
        private const val DEPTH_SKY: Byte = 0
        private const val DEPTH_MOUNTAIN: Byte = 1
        private const val DEPTH_DISTANT_CITY: Byte = 2
        private const val DEPTH_REAR_TOWER: Byte = 3
        private const val DEPTH_FG_TOWER: Byte = 4
        private const val DEPTH_BRIDGE_BAY: Byte = 5
        private const val DEPTH_FOREGROUND: Byte = 6
        private const val NEW_MOON_EPOCH_MS = 947182440000L
        private const val SYNODIC_MONTH_MS = 2_551_442_877.0

        /**
         * Returns normalized lunar phase in [0f, 1f):
         * 0.00 = New, 0.25 = First Quarter, 0.50 = Full, 0.75 = Last Quarter.
         */
        fun computeMoonPhase(utcMillis: Long): Float {
            val raw = (utcMillis - NEW_MOON_EPOCH_MS).toDouble()
            val mod = ((raw % SYNODIC_MONTH_MS) + SYNODIC_MONTH_MS) % SYNODIC_MONTH_MS
            return (mod / SYNODIC_MONTH_MS).toFloat().coerceIn(0f, 0.9999f)
        }

        private val BAYER4 = intArrayOf(
            0, 8, 2, 10,
            12, 4, 14, 6,
            3, 11, 1, 9,
            15, 7, 13, 5
        )

        private fun c(vararg hex: Long): IntArray = IntArray(hex.size) { hex[it].toInt() }

        private fun paletteFor(time: PixelCityTimeOfDay): PaletteSpec = when (time) {
            PixelCityTimeOfDay.MIDNIGHT -> PaletteSpec(
                sky = c(0xFF020308, 0xFF040610, 0xFF070B1C, 0xFF0C1129, 0xFF111836, 0xFF172144, 0xFF1F2B52, 0xFF283660),
                stars = c(0xFF111836, 0xFF4F6194, 0xFFA8BBE6, 0xFFFFFFFF),
                mtn = c(0xFF0F152E, 0xFF172042, 0xFF202C56),
                dist = c(0xFF0A0E20, 0xFF121933, 0xFF1A2444),
                mid = c(0xFF060916, 0xFF0B1024, 0xFF192244),
                fg = c(0xFF040610, 0xFF080C1B, 0xFF1F2849),
                winA = c(0xFF4A3114, 0xFF855822, 0xFFC78E38, 0xFFF2C977),
                winB = c(0xFF2A3B5E, 0xFF4C6490, 0xFF966538, 0xFFD1A064),
                winOff = c(0xFF050712, 0xFF0F152B),
                beacon = c(0xFF3D121A, 0xFF871E2E, 0xFFD63240, 0xFFFF857A),
                waterBase = c(0xFF03050D, 0xFF070B1A, 0xFF0E152E),
                waterShim = c(0xFF1B264B, 0xFF354575, 0xFF70593B, 0xFFB89150),
                celestial = c(0xFFDCE4F7, 0xFFF4F7FF, 0xFF28355E),
                cloudFar = c(0xFF0E1530, 0xFF18224A, 0xFF080C1E),
                cloud = c(0xFF1D2852, 0xFF314275, 0xFF111836),
                cloudNear = c(0xFF364980, 0xFF637BB5, 0xFF1B254B),
                cliff = c(0xFF283358, 0xFF11172E, 0xFF080C1A),
                foliage = c(0xFF04070E, 0xFF09101A, 0xFF111D26, 0xFF1D333B),
                basalt = c(0xFF04050B, 0xFF060810, 0xFF080A14, 0xFF0A0D19),
                bridge = c(0xFF10162B, 0xFF1C2544, 0xFF2F3D66, 0xFFE8C26E),
                lamp = c(0xFFFFDE8A, 0xFFCC8A2C),
                mono = c(0xFF33416B, 0xFFF0C460),
                weather = c(0xFFCCE0FF, 0xFF627AAA),
                accent = c(0xFFEEF6FF, 0xFFF2DF94),
                isDay = false, moonPhase = MoonPhase.MOON, winLitProb = 0.36
            )
            PixelCityTimeOfDay.DAWN -> PaletteSpec(
                sky = c(0xFF161B38, 0xFF22274D, 0xFF38325E, 0xFF5E416B, 0xFF8E566E, 0xFFC4776B, 0xFFE8A579, 0xFFFAD49B),
                stars = c(0xFF38325E, 0xFF625680, 0xFF9989AC, 0xFFE8D8D8),
                mtn = c(0xFF4A3B5E, 0xFF75536C, 0xFF9E6E78),
                dist = c(0xFF2C2847, 0xFF4B3C5E, 0xFF6D5270),
                mid = c(0xFF181930, 0xFF272644, 0xFF584461),
                fg = c(0xFF101222, 0xFF1D1D33, 0xFF52405C),
                winA = c(0xFF6E4A24, 0xFFA86E32, 0xFFE0A148, 0xFFFFD88A),
                winB = c(0xFF64739E, 0xFF9098BD, 0xFFDB9B6C, 0xFFF7C99E),
                winOff = c(0xFF24223B, 0xFF484163),
                beacon = c(0xFF4A1922, 0xFF942838, 0xFFDF4249, 0xFFFFA094),
                waterBase = c(0xFF181A33, 0xFF2E2A4A, 0xFF5E4460),
                waterShim = c(0xFF6E516A, 0xFFAE736C, 0xFFE8A579, 0xFFFCE0AA),
                celestial = c(0xFFFFF3CF, 0xFFFFC782, 0xFFE8926E),
                cloudFar = c(0xFF5A426B, 0xFF7D587B, 0xFF3A2C52),
                cloud = c(0xFFA86C78, 0xFFD9968B, 0xFF6B4360),
                cloudNear = c(0xFFE8AB91, 0xFFFFE2BD, 0xFF965B6B),
                cliff = c(0xFF705268, 0xFF241F36, 0xFF111021),
                foliage = c(0xFF0B1018, 0xFF152224, 0xFF263B33, 0xFF49614C),
                basalt = c(0xFF060810, 0xFF080A14, 0xFF0B0D18, 0xFF0F1120),
                bridge = c(0xFF242238, 0xFF3F3452, 0xFF705268, 0xFFFFE099),
                lamp = c(0xFFFFD987, 0xFFCF8F34),
                mono = c(0xFF6B5B82, 0xFFFFE099),
                weather = c(0xFFF2E8FA, 0xFFA894BA),
                accent = c(0xFFFFF6F2, 0xFF1B1A2C),
                isDay = false, moonPhase = MoonPhase.SUN, winLitProb = 0.44
            )
            PixelCityTimeOfDay.DAY -> PaletteSpec(
                sky = c(0xFF2A66AD, 0xFF3678C4, 0xFF468BD4, 0xFF5B9FE0, 0xFF74B2E8, 0xFF90C6F0, 0xFFB0D9F5, 0xFFD6ECFA),
                stars = c(0xFF2A66AD, 0xFF3678C4, 0xFF468BD4, 0xFF5B9FE0),
                mtn = c(0xFF6B93BA, 0xFF8FB2D1, 0xFFB2CFE6),
                dist = c(0xFF4B7096, 0xFF6D91B3, 0xFF8EAFCC),
                mid = c(0xFF2C4563, 0xFF3E5E82, 0xFF6F93B5),
                fg = c(0xFF1D2E45, 0xFF2B425E, 0xFF587899),
                winA = c(0xFF7098BA, 0xFF90B5D4, 0xFFB5D3EB, 0xFFE0F0FA),
                winB = c(0xFF547C9E, 0xFF7AA2C2, 0xFFA6CBE3, 0xFFCBE5F5),
                winOff = c(0xFF273F5C, 0xFF4D7296),
                beacon = c(0xFF6E2930, 0xFFA83842, 0xFFD94854, 0xFFFF999E),
                waterBase = c(0xFF1E4A7D, 0xFF2D629C, 0xFF4782B8),
                waterShim = c(0xFF5690C4, 0xFF7EB2DE, 0xFFB0D9F5, 0xFFECF6FC),
                celestial = c(0xFFFFFFFF, 0xFFFFF3B0, 0xFFFCD977),
                cloudFar = c(0xFF7CB0DE, 0xFF9EC7EB, 0xFF5D92C4),
                cloud = c(0xFFB5CDE3, 0xFFD4E4F2, 0xFF81A4C7),
                cloudNear = c(0xFFF7FBFF, 0xFFFFFFFF, 0xFFBDD1E6),
                cliff = c(0xFF567796, 0xFF1A2638, 0xFF0D1422),
                foliage = c(0xFF0A1712, 0xFF153322, 0xFF265734, 0xFF4E8A4F),
                basalt = c(0xFF060810, 0xFF080B14, 0xFF0A0E19, 0xFF0D1220),
                bridge = c(0xFF2C3E57, 0xFF445C7A, 0xFF6D88A8, 0xFFD6ECFA),
                lamp = c(0xFFEBF2F7, 0xFFB2C4D4),
                mono = c(0xFFDCEBFF, 0xFF243C5C),
                weather = c(0xFFFFFFFF, 0xFFB2CFE6),
                accent = c(0xFFFFFFFF, 0xFF182436),
                isDay = true, moonPhase = MoonPhase.SUN, winLitProb = 0.22
            )
            PixelCityTimeOfDay.SUNSET -> PaletteSpec(
                sky = c(0xFF1B1638, 0xFF331F4E, 0xFF5E2B5C, 0xFF913E5E, 0xFFC45B56, 0xFFE58352, 0xFFF5B062, 0xFFFCE090),
                stars = c(0xFF331F4E, 0xFF57366B, 0xFF8F5B84, 0xFFE0BAC0),
                mtn = c(0xFF522A4E, 0xFF823D52, 0xFFAD5A5B),
                dist = c(0xFF321E3D, 0xFF572E47, 0xFF7A4252),
                mid = c(0xFF1B1329, 0xFF2B1B38, 0xFF6B394F),
                fg = c(0xFF120D1F, 0xFF1F142B, 0xFF6E3B4A),
                winA = c(0xFF7D411A, 0xFFC46C2B, 0xFFF09D3E, 0xFFFFE28A),
                winB = c(0xFF573C63, 0xFF8A5670, 0xFFE07F4C, 0xFFFFC27D),
                winOff = c(0xFF1C142B, 0xFF3E2747),
                beacon = c(0xFF4F151D, 0xFFA62332, 0xFFEB3E4A, 0xFFFFA18F),
                waterBase = c(0xFF1E1433, 0xFF3D2247, 0xFF733850),
                waterShim = c(0xFF823D52, 0xFFC7654E, 0xFFF09D54, 0xFFFCE090),
                celestial = c(0xFFFFF8D6, 0xFFFFC864, 0xFFF07D4F),
                cloudFar = c(0xFF6A3159, 0xFF964766, 0xFF421E45),
                cloud = c(0xFFC25C59, 0xFFEC956C, 0xFF73304B),
                cloudNear = c(0xFFF5A16E, 0xFFFFE099, 0xFF9C4256),
                cliff = c(0xFF8A4754, 0xFF24162E, 0xFF110C1D),
                foliage = c(0xFF0B0D14, 0xFF1A1C21, 0xFF332F2B, 0xFF6B4E3C),
                basalt = c(0xFF060810, 0xFF080A14, 0xFF0B0D18, 0xFF0F1120),
                bridge = c(0xFF241730, 0xFF4A2B45, 0xFF824652, 0xFFFFE08A),
                lamp = c(0xFFFFE89E, 0xFFF09D3E),
                mono = c(0xFF6E4161, 0xFFFFE08A),
                weather = c(0xFFFFF0E0, 0xFFC4948B),
                accent = c(0xFFFFF8E8, 0xFF1A1124),
                isDay = false, moonPhase = MoonPhase.SUN, winLitProb = 0.80
            )
            else -> PaletteSpec(
                sky = c(0xFF050712, 0xFF090D20, 0xFF0F1532, 0xFF161F45, 0xFF1E2957, 0xFF293469, 0xFF384176, 0xFF4E4F80),
                stars = c(0xFF1E2957, 0xFF6070A0, 0xFFBAC8EC, 0xFFFFFFFF),
                mtn = c(0xFF1B2246, 0xFF26305E, 0xFF333C6B),
                dist = c(0xFF131936, 0xFF1D254B, 0xFF28325E),
                mid = c(0xFF0D1229, 0xFF151D3B, 0xFF25305C),
                fg = c(0xFF090D1E, 0xFF11182E, 0xFF2A355C),
                winA = c(0xFF704B20, 0xFFB37A30, 0xFFE8AE4C, 0xFFFFE499),
                winB = c(0xFF455A82, 0xFF6C84AB, 0xFFD18E52, 0xFFF7C27C),
                winOff = c(0xFF0A0F22, 0xFF17203F),
                beacon = c(0xFF4A1922, 0xFF942838, 0xFFE0414B, 0xFFFF998C),
                waterBase = c(0xFF070B1C, 0xFF0D142E, 0xFF172246),
                waterShim = c(0xFF273562, 0xFF4D5D8E, 0xFF9E7E54, 0xFFE8BC6B),
                celestial = c(0xFFCED8F2, 0xFFF2F6FF, 0xFF444F80),
                cloudFar = c(0xFF19234A, 0xFF263466, 0xFF101736),
                cloud = c(0xFF2D3C70, 0xFF475B94, 0xFF1B254A),
                cloudNear = c(0xFF5367A0, 0xFF8AA1D6, 0xFF2B3863),
                cliff = c(0xFF384370, 0xFF181F3B, 0xFF0E1326),
                foliage = c(0xFF060A14, 0xFF0C1720, 0xFF162930, 0xFF274447),
                basalt = c(0xFF05070E, 0xFF070A13, 0xFF090D18, 0xFF0C111E),
                bridge = c(0xFF181F38, 0xFF263052, 0xFF3B4770, 0xFFFFD88A),
                lamp = c(0xFFFFEAA8, 0xFFE8A53D),
                mono = c(0xFF495885, 0xFFFFE08A),
                weather = c(0xFFDCEBFF, 0xFF7E98C9),
                accent = c(0xFFF6FBFF, 0xFFFFE699),
                isDay = false, moonPhase = MoonPhase.MOON, winLitProb = 0.72
            )
        }
    }
}
