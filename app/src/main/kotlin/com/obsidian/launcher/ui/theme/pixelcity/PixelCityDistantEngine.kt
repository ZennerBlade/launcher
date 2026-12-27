package com.obsidian.launcher.ui.theme.pixelcity

import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.floor
import kotlin.math.sin
import kotlin.math.sqrt

/**
 * Software pixel-art renderer (`195 × 422`) for the **Nocturne 8-Bit Distant Metropolis**
 * Lock Screen Live Wallpaper.
 *
 * Composition (strictly matches approved browser prototype `?v=6`):
 * - Upper sky (`y = 0..222`): pure calm Bayer-dithered sky + quiet stars (zero clutter behind
 *   ColorOS Lock Screen clock & notifications).
 * - Distant coastal mountains + continuous hazy background skyline (`0..195`).
 * - Edge-to-edge flanking districts + exact 8 centered `HERO_TOWERS` (Water Tower → Setback →
 *   Spire w/ blinking beacon → Marquee → Clock Tower → Terrace → Citadel → Harbor) + full bridge.
 * - Multi-height staggered cloud deck (`cloudyDeck` / seamless gap-free `overcastDeck`) with
 *   exact `cloudBottom[x]` anchoring full-width depth-separated rain, storm, and snow.
 *
 * Zero per-frame heap allocations — safe for 10 FPS live wallpaper rendering (0% idle when hidden).
 */
class PixelCityDistantEngine {

    private class Mulberry32(seed: Int) {
        private var a = seed
        fun next(): Double {
            a += 0x6D2B79F5
            var t = a xor (a ushr 15)
            t *= (1 or a)
            t = (t + ((t xor (t ushr 7)) * (61 or t))) xor t
            val u = (t xor (t ushr 14)).toLong() and 0xFFFFFFFFL
            return u.toDouble() / 4294967296.0
        }
    }

    private data class DistantPalette(
        val sky: IntArray,
        val mist: Int,
        val sil: Int,
        val silEdge: Int,
        val water: Int,
        val win: Int,
        val beacon: Int,
        val moon: Int,
        val rainRear: Int,
        val rainFrontHead: Int,
        val rainFrontTail: Int,
        val snow: Int,
        val stars: Int,
        val cloudBody: Int,
        val cloudHi: Int,
        val cloudSh: Int,
        val isDay: Boolean
    )

    private data class Star(val x: Int, val y: Int, val phase: Float, val hi: Boolean)
    private data class CloudSpec(val x: Int, val y: Int, val w: Int, val h: Int, val spd: Float)
    private data class BgBuilding(val x: Int, val w: Int, val h: Int, val ant: Boolean, val antH: Int)
    private data class BgWin(val x: Int, val y: Int)
    private data class Building(val x: Int, val w: Int, val h: Int, val kind: String)
    private data class DistantWin(val x: Int, val y: Int, val ph: Float)
    private data class RainParticle(val x: Float, val y: Float, val s: Float, val len: Int, val back: Boolean)
    private data class SnowParticle(val x: Float, val y: Float, val s: Float, val p: Float, val back: Boolean)

    private val stars: Array<Star>
    private val bgSkyline: Array<BgBuilding>
    private val bgWins: Array<BgWin>
    private val distantBuildings: Array<Building>
    private val distantWins: Array<DistantWin>
    private val rainParticles: Array<RainParticle>
    private val snowParticles: Array<SnowParticle>
    private val cloudBottom = IntArray(W)
    private val mountainTopY = IntArray(W)

    private var tick = 0

    private val cloudyDeck = arrayOf(
        CloudSpec(-12, 244, 46, 8, 0.14f),
        CloudSpec(42, 237, 50, 9, 0.18f),
        CloudSpec(100, 246, 46, 8, 0.12f),
        CloudSpec(152, 239, 52, 9, 0.16f),
        CloudSpec(74, 256, 48, 7, 0.15f),
        CloudSpec(14, 259, 42, 7, 0.11f)
    )

    private val overcastDeck = arrayOf(
        CloudSpec(-16, 230, 58, 16, 0.12f),
        CloudSpec(34, 224, 62, 18, 0.14f),
        CloudSpec(86, 232, 58, 16, 0.11f),
        CloudSpec(136, 226, 68, 18, 0.15f),
        CloudSpec(-10, 242, 60, 14, 0.16f),
        CloudSpec(42, 246, 64, 13, 0.19f),
        CloudSpec(96, 241, 62, 15, 0.15f),
        CloudSpec(146, 245, 64, 14, 0.18f)
    )

    init {
        val r = Mulberry32(20261227)
        stars = Array(64) {
            Star(
                x = (r.next() * W).toInt(),
                y = (12 + r.next() * 208).toInt(),
                phase = (r.next() * 6.28).toFloat(),
                hi = r.next() > 0.72
            )
        }
        rainParticles = Array(130) { i ->
            RainParticle(
                x = (r.next() * W).toFloat(),
                y = (r.next() * 90).toFloat(),
                s = (2.6 + r.next() * 2.2).toFloat(),
                len = 2 + (r.next() * 3).toInt(),
                back = i % 2 == 0
            )
        }
        snowParticles = Array(96) { i ->
            SnowParticle(
                x = (r.next() * W).toFloat(),
                y = (r.next() * 90).toFloat(),
                s = (0.45 + r.next() * 0.55).toFloat(),
                p = (r.next() * 6.28).toFloat(),
                back = i % 2 == 0
            )
        }

        // Precompute continuous coastal mountain profile across 0..194
        val ridgePts = arrayOf(
            0 to 298, 24 to 284, 52 to 292, 80 to 278,
            110 to 287, 142 to 276, 168 to 288, 194 to 282
        )
        for (i in 0 until ridgePts.lastIndex) {
            val (x0, y0) = ridgePts[i]
            val (x1, y1) = ridgePts[i + 1]
            val span = (x1 - x0).coerceAtLeast(1)
            for (x in x0..x1) {
                val t = (x - x0).toFloat() / span
                mountainTopY[x.coerceIn(0, W - 1)] = (y0 + (y1 - y0) * t).toInt()
            }
        }

        // Layer B: Continuous distant background skyline across 100% width
        val bgList = ArrayList<BgBuilding>()
        var bx = 0
        while (bx < W) {
            val bw = 6 + (r.next() * 9).toInt()
            val bh = 12 + (r.next() * 34).toInt()
            bgList.add(BgBuilding(bx, bw, bh, r.next() > 0.72, 3 + (r.next() * 7).toInt()))
            bx += bw - 1
        }
        bgSkyline = bgList.toTypedArray()

        val bgWinList = ArrayList<BgWin>()
        for (b in bgSkyline) {
            var wx = b.x + 2
            while (wx < b.x + b.w - 1) {
                var wy = HORIZON - b.h + 4
                while (wy < HORIZON - 8) {
                    if (r.next() > 0.80) bgWinList.add(BgWin(wx, wy))
                    wy += 5
                }
                wx += 3
            }
        }
        bgWins = bgWinList.toTypedArray()

        // Layer C: Flanking districts + exact 8 centered HERO_TOWERS (0..196 -> 45..151)
        val scaleX = 0.54f
        val offsetX = 45f
        val scaleY = 0.40f
        val srcHorizon = 204f
        val leftFlank = listOf(
            Building(0, 11, 12, "flat"),
            Building(10, 10, 20, "step"),
            Building(19, 9, 15, "flat"),
            Building(27, 10, 24, "ant"),
            Building(36, 10, 14, "flat")
        )
        val heroCenter = listOf(
            Building((offsetX + 0 * scaleX).toInt(), (22 * scaleX).toInt().coerceAtLeast(5), ((srcHorizon - 136) * scaleY).toInt(), "watertower"),
            Building((offsetX + 23 * scaleX).toInt(), (20 * scaleX).toInt().coerceAtLeast(5), ((srcHorizon - 114) * scaleY).toInt(), "setback"),
            Building((offsetX + 45 * scaleX).toInt(), (24 * scaleX).toInt().coerceAtLeast(5), ((srcHorizon - 100) * scaleY).toInt(), "spire"),
            Building((offsetX + 71 * scaleX).toInt(), (30 * scaleX).toInt().coerceAtLeast(5), ((srcHorizon - 146) * scaleY).toInt(), "marquee"),
            Building((offsetX + 103 * scaleX).toInt(), (24 * scaleX).toInt().coerceAtLeast(5), ((srcHorizon - 108) * scaleY).toInt(), "clock"),
            Building((offsetX + 129 * scaleX).toInt(), (26 * scaleX).toInt().coerceAtLeast(5), ((srcHorizon - 128) * scaleY).toInt(), "terrace"),
            Building((offsetX + 157 * scaleX).toInt(), (24 * scaleX).toInt().coerceAtLeast(5), ((srcHorizon - 112) * scaleY).toInt(), "citadel"),
            Building((offsetX + 182 * scaleX).toInt(), (14 * scaleX).toInt().coerceAtLeast(5), ((srcHorizon - 150) * scaleY).toInt(), "harbor")
        )
        val rightFlank = listOf(
            Building(151, 10, 18, "flat"),
            Building(160, 11, 26, "step"),
            Building(170, 9, 16, "ant"),
            Building(178, 10, 21, "flat"),
            Building(187, 9, 13, "flat")
        )
        distantBuildings = (leftFlank + heroCenter + rightFlank).toTypedArray()

        val winList = ArrayList<DistantWin>()
        for (b in distantBuildings) {
            var wx = b.x + 2
            while (wx < b.x + b.w - 2) {
                var wy = HORIZON - b.h + 4
                while (wy < HORIZON - 3) {
                    if (r.next() > 0.72) winList.add(DistantWin(wx, wy, r.next().toFloat()))
                    wy += 4
                }
                wx += 3
            }
        }
        distantWins = winList.toTypedArray()
    }

    fun advanceTick() {
        tick++
    }

    fun renderFrame(
        out: IntArray,
        time: PixelCityTimeOfDay,
        weather: PixelCityWeather,
        holiday: PixelCityHoliday = PixelCityHoliday.NONE,
        moonPhase: Float = 0.5f,
        southernHemisphere: Boolean = false
    ) {
        val effWeather = if (weather == PixelCityWeather.AUTO) PixelCityWeather.CLEAR else weather
        val pal = paletteFor(time)
        val isStorm = effWeather == PixelCityWeather.STORM
        val isOvercast = effWeather == PixelCityWeather.RAIN || isStorm || effWeather == PixelCityWeather.SNOW
        val lCycle = tick % 30
        val flash = isStorm && (lCycle == 18 || lCycle == 20)

        // 1. Calm Bayer-dithered sky down to horizon + deep bay water fading straight to pure obsidian
        val bandCount = (pal.sky.size - 1).toFloat()
        for (y in 0 until HORIZON + 4) {
            val t = (y.toFloat() / (HORIZON + 3f)).coerceIn(0f, 1f) * bandCount
            val bi = t.toInt().coerceIn(0, pal.sky.size - 2)
            val frac = t - bi
            val rowOff = y * W
            val bayerRow = (y and 3) shl 2
            for (x in 0 until W) {
                val thresh = BAYER4[bayerRow or (x and 3)] / 16f
                var col = if (frac > thresh) pal.sky[bi + 1] else pal.sky[bi]
                if (flash && y > 180) {
                    col = lerpArgb(col, 0xFF3B4F82.toInt(), 0.78f)
                }
                out[rowOff + x] = col
            }
        }

        // Deep bay water fading cleanly behind the fingerprint scanner
        val brY = HORIZON + 3
        val waterTop = if (flash) 0xFF1A2848.toInt() else pal.water
        for (y in (HORIZON + 4) until H) {
            val p = ((y - (HORIZON + 4)).toFloat() / (H - (HORIZON + 4))).coerceIn(0f, 1f)
            val col = when {
                p < 0.42f -> lerpArgb(waterTop, 0xFF04060D.toInt(), p / 0.42f)
                else -> lerpArgb(0xFF04060D.toInt(), 0xFF020307.toInt(), (p - 0.42f) / 0.58f)
            }
            val rowOff = y * W
            for (x in 0 until W) out[rowOff + x] = col
        }

        // 2. Pure starry upper sky behind ColorOS clock & notifications (zero clutter!)
        if (time == PixelCityTimeOfDay.NIGHT || time == PixelCityTimeOfDay.MIDNIGHT || time == PixelCityTimeOfDay.DAWN) {
            val weatherScale = if (isStorm) 0.32f else if (isOvercast) 0.44f else 1.0f
            for (s in stars) {
                val tw = sin(tick * 0.22f + s.phase)
                if (tw < -0.35f) continue
                val a = weatherScale * if (s.hi) 0.62f else 0.34f
                blendPx(out, s.x, s.y, pal.stars, a)
            }
        }

        // 3. Distant celestial moon/sun (visible in Clear & Cloudy, hidden behind overcast deck)
        if (!isOvercast) {
            val cx = if (pal.isDay) 148 else 150
            val cy = if (time == PixelCityTimeOfDay.DAWN || time == PixelCityTimeOfDay.SUNSET) 236 else 206
            val haloAlpha = if (effWeather == PixelCityWeather.CLOUDY) 0.18f else 0.28f
            val discAlpha = if (effWeather == PixelCityWeather.CLOUDY) 0.38f else 0.60f
            drawCelestialDisc(out, cx, cy, pal.moon, pal.isDay, moonPhase, southernHemisphere, haloAlpha, discAlpha)
        }

        // 4. Soft distant coastal mountains stretching full width (0..195)
        val mtnCol = if (flash) 0xFF9AB8EB.toInt() else pal.mist
        val mtnAlpha = if (flash) 0.45f else if (isStorm) 0.18f else 0.26f
        for (x in 0 until W) {
            val ty = mountainTopY[x]
            for (y in ty..(HORIZON + 1)) {
                blendPx(out, x, y, mtnCol, mtnAlpha)
            }
        }

        // 5. Continuous hazy background skyline across 0..195
        val bgCol = if (flash) 0xFF2D3E69.toInt() else 0xFF121A34.toInt()
        val bgEdge = if (flash) 0xFF9AB8EB.toInt() else 0xFF26345E.toInt()
        val bgA = if (isOvercast) 0.72f else 0.65f
        val bgEdgeA = if (isOvercast) 0.46f else 0.38f
        for (b in bgSkyline) {
            val top = HORIZON - b.h
            for (y in top..(HORIZON + 1)) {
                for (x in b.x until (b.x + b.w)) {
                    if (x in 0 until W) {
                        blendPx(out, x, y, if (y == top) bgEdge else bgCol, if (y == top) bgEdgeA else bgA)
                    }
                }
            }
            if (b.ant) {
                val ax = b.x + b.w / 2
                for (y in (top - b.antH) until top) {
                    blendPx(out, ax, y, bgEdge, bgEdgeA)
                }
            }
        }
        for (w in bgWins) {
            blendPx(out, w.x, w.y, pal.win, 0.20f)
        }

        // Compute exact cloudBottom[x] so every raindrop/snowflake spawns strictly from a cloud underside
        cloudBottom.fill(254)
        val activeDeck = when {
            isOvercast -> overcastDeck
            effWeather == PixelCityWeather.CLOUDY -> cloudyDeck
            else -> null
        }
        if (activeDeck != null) {
            for (c in activeDeck) {
                val bot = c.y + c.h
                val drift = (c.x + (tick * c.spd).toInt()) % W
                for (x in 0 until W) {
                    val dx = ((x - drift) % W + W) % W
                    if (dx < c.w) {
                        if (bot - 2 < cloudBottom[x]) cloudBottom[x] = bot - 2
                    }
                }
            }
        }

        // 6. Forked thunderstorm lightning descending BEHIND the distant skyline
        if (flash) {
            var lx = 72 + ((tick / 30) * 41) % 74
            var ly = 248
            while (ly < HORIZON - 2) {
                drawRect(out, lx, ly, 2, 2, 0xFFE8F3FF.toInt())
                if (ly % 10 == 0) {
                    drawRect(out, lx + 2, ly + 2, 2, 1, 0xFFA8CCFF.toInt())
                    drawRect(out, lx + 4, ly + 4, 1, 2, 0xFFA8CCFF.toInt())
                }
                lx += if (ly % 8 == 0) 2 else -1
                ly += 2
            }
        }

        // 7. Full-width REAR rain (muted horizon-slate behind hero towers)
        if (effWeather == PixelCityWeather.RAIN || isStorm) {
            val rearCol = when {
                flash -> 0xFF9AB8EB.toInt()
                isStorm -> 0xFF445785.toInt()
                else -> 0xFF566A9E.toInt()
            }
            val wind = if (isStorm) 1.5f else 0.9f
            for (d in rainParticles) {
                if (!d.back) continue
                val rx = ((d.x - tick * wind + W * 6).toInt() % W)
                val startY = cloudBottom[rx.coerceIn(0, W - 1)]
                val span = (HORIZON + 4 - startY).coerceAtLeast(8)
                val ry = (startY + ((d.y + tick * (d.s * 0.72f)).toInt() % span))
                for (s in 0 until 2) {
                    val py = ry - s
                    if (py >= startY) {
                        blendPx(out, rx + s, py, rearCol, (if (isStorm) 0.22f else 0.16f) * (if (s == 0) 1f else 0.55f))
                    }
                }
            }
        }

        // 8. Soft misty horizon band hugging the skyline base
        val hazeCol = if (flash) 0xFF7A9ED6.toInt() else pal.mist
        for (y in (HORIZON - 26) until (HORIZON + 2)) {
            val p = (y - (HORIZON - 26)).toFloat() / 28f
            val a = p * 0.29f
            for (x in 0 until W) blendPx(out, x, y, hazeCol, a)
        }

        // 9. Edge-to-edge skyline (flanks + exact 8 centered HERO_TOWERS)
        val silCol = if (flash) 0xFF141B33.toInt() else pal.sil
        val edgeCol = if (flash) 0xFFCFE2FF.toInt() else pal.silEdge
        for (b in distantBuildings) {
            val top = HORIZON - b.h
            drawRect(out, b.x, top, b.w, b.h + 2, silCol)
            drawRect(out, b.x, top, b.w, 1, edgeCol)
            when (b.kind) {
                "watertower" -> {
                    drawRect(out, b.x + 2, top - 5, 5, 3, edgeCol)
                    drawRect(out, b.x + 2, top - 2, 1, 2, edgeCol)
                    drawRect(out, b.x + 6, top - 2, 1, 2, edgeCol)
                }
                "setback", "step" -> {
                    val sw = (b.w - 4).coerceAtLeast(3)
                    drawRect(out, b.x + 2, top - 4, sw, 4, silCol)
                    drawRect(out, b.x + 2, top - 4, sw, 1, edgeCol)
                }
                "ant" -> drawRect(out, b.x + b.w / 2, top - 6, 1, 6, edgeCol)
                "spire" -> {
                    val cxS = b.x + b.w / 2
                    drawRect(out, cxS - 2, top - 5, 5, 5, silCol)
                    drawRect(out, cxS, top - 16, 1, 16, if (flash) 0xFFFFFFFF.toInt() else edgeCol)
                    if (((tick / 6) % 2) == 0) {
                        drawPx(out, cxS, top - 17, pal.beacon)
                        blendPx(out, cxS - 1, top - 17, pal.beacon, 0.28f)
                        blendPx(out, cxS + 1, top - 17, pal.beacon, 0.28f)
                        blendPx(out, cxS, top - 18, pal.beacon, 0.28f)
                    }
                }
                "marquee" -> {
                    for (x in (b.x + 3) until (b.x + b.w - 3)) {
                        blendPx(out, x, top + 6, pal.win, 0.36f)
                    }
                }
                "clock" -> {
                    val cxC = b.x + b.w / 2 - 1
                    for (dy in 0..2) {
                        for (dx in 0..2) blendPx(out, cxC + dx, top + 3 + dy, pal.win, 0.50f)
                    }
                }
                "terrace" -> {
                    val tw = (b.w - 5).coerceAtLeast(3)
                    drawRect(out, b.x + 3, top - 3, tw, 3, silCol)
                    drawRect(out, b.x + 3, top - 3, tw, 1, edgeCol)
                }
                "citadel" -> {
                    drawRect(out, b.x + 1, top - 4, 2, 4, edgeCol)
                    drawRect(out, b.x + b.w - 3, top - 4, 2, 4, edgeCol)
                }
            }
        }

        // Faint distant amber window pinpricks
        for (w in distantWins) {
            if (pal.isDay && w.ph < 0.7f) continue
            blendPx(out, w.x, w.y, pal.win, if (pal.isDay) 0.14f else (0.28f + 0.18f * w.ph))
        }

        // Subtle New Year distant fireworks over the city
        if (holiday == PixelCityHoliday.NEW_YEAR) {
            val fx = 52 + (((tick / 18) * 37) % 90)
            val fy = 264 + (((tick / 18) * 13) % 14)
            val pts = arrayOf(0 to -3, 3 to 0, 0 to 3, -3 to 0, 2 to -2, -2 to 2, 2 to 2, -2 to -2)
            for ((dx, dy) in pts) blendPx(out, fx + dx, fy + dy, 0xFFFFE293.toInt(), 0.52f)
        }

        // 10. Full-width arched harbor bridge + water shimmer
        drawRect(out, 0, brY, W, 2, silCol)
        var pxB = 8
        while (pxB < W) {
            drawRect(out, pxB, brY + 2, 1, 7, silCol)
            blendPx(out, pxB + 9, brY - 1, pal.win, 0.34f)
            pxB += 18
        }

        val shimCount = distantWins.size.coerceAtMost(38)
        for (i in 0 until shimCount) {
            val w = distantWins[i]
            val shim = sin(tick * 0.35f + i * 1.4f)
            val ry = brY + 5 + (i % 13) * 3
            val col = if (i % 3 == 0) pal.silEdge else pal.win
            val a = 0.08f + 0.06f * shim.coerceAtLeast(0f)
            val rx = w.x + shim.toInt()
            blendPx(out, rx, ry, col, a)
            blendPx(out, rx + 1, ry, col, a)
        }

        // 11. Sparse FRONT ice-silver rain streaks / snow flurries anchored strictly to cloudBottom[x]
        if (effWeather == PixelCityWeather.RAIN || isStorm) {
            val headCol = if (flash) 0xFFF0F7FF.toInt() else 0xFFB8CEF2.toInt()
            val tailCol = if (flash) 0xFF9BC0F5.toInt() else 0xFF738EC2.toInt()
            val wind = if (isStorm) 3.1f else 2.1f
            for (i in rainParticles.indices) {
                val d = rainParticles[i]
                if (d.back) continue
                if (!isStorm && (i % 3 != 1)) continue
                if (isStorm && (i % 2 != 1)) continue
                val rx = ((d.x - tick * wind + W * 6).toInt() % W)
                val startY = cloudBottom[rx.coerceIn(0, W - 1)]
                val span = (HORIZON + 26 - startY).coerceAtLeast(12)
                val ry = startY + ((d.y + tick * d.s).toInt() % span)
                val fade = if (ry > HORIZON + 6) (1f - (ry - (HORIZON + 6)) / 22f).coerceAtLeast(0.18f) else 1f
                for (s in 0 until d.len) {
                    val py = ry - s
                    if (py >= startY - 2) {
                        val tailA = if (s == 0) (if (isStorm) 0.48f else 0.42f) else (0.24f * (1f - s.toFloat() / d.len)).coerceAtLeast(0.12f)
                        blendPx(out, rx + s, py, if (s == 0) headCol else tailCol, tailA * fade)
                    }
                }
                if (ry in (brY + 3)..(brY + 14) && (d.x.toInt() % 2 == 0)) {
                    blendPx(out, rx - 1, ry, tailCol, 0.28f * fade)
                    blendPx(out, rx + 2, ry, tailCol, 0.28f * fade)
                }
            }
        } else if (effWeather == PixelCityWeather.SNOW) {
            for (s in snowParticles) {
                val sx = ((s.x + sin(tick * 0.1f + s.p) * 3.5f + W * 4).toInt() % W)
                val startY = cloudBottom[sx.coerceIn(0, W - 1)]
                val span = (HORIZON + 28 - startY).coerceAtLeast(12)
                val sy = startY + ((s.y + tick * s.s).toInt() % span)
                val fade = if (sy > HORIZON + 10) (1f - (sy - (HORIZON + 10)) / 22f).coerceAtLeast(0.20f) else 1f
                blendPx(out, sx, sy, pal.snow, (if (s.back) 0.34f else 0.50f) * fade)
            }
        }

        // 12. Draw staggered edge-to-edge cloud deck LAST over rain origins so every drop exits a cloud!
        if (activeDeck != null) {
            val alpha = if (isOvercast) 0.94f else 0.62f
            for (c in activeDeck) {
                val driftX = (c.x + (tick * c.spd).toInt())
                drawPixelCloud(out, driftX, c.y, c.w, c.h, pal, alpha, isStorm, flash)
            }
        }
    }

    private fun drawPixelCloud(
        out: IntArray,
        x0: Int,
        y0: Int,
        w: Int,
        h: Int,
        pal: DistantPalette,
        alpha: Float,
        isStorm: Boolean,
        flash: Boolean
    ) {
        val shCol = if (isStorm) (if (flash) 0xFF5D709C.toInt() else 0xFF0B0F1E.toInt()) else pal.cloudSh
        val bodyCol = if (isStorm) (if (flash) 0xFF3E4D73.toInt() else 0xFF161D33.toInt()) else pal.cloudBody
        val hiCol = if (isStorm) (if (flash) 0xFFB7CBEF.toInt() else 0xFF2E3B61.toInt()) else pal.cloudHi

        fun band(ox: Int, oy: Int, bw: Int, bh: Int, col: Int) {
            for (dy in 0 until bh) {
                val py = oy + dy
                if (py !in 0 until H) continue
                for (dx in 0 until bw) {
                    val wx = ((ox + dx) % W + W) % W
                    blendPx(out, wx, py, col, alpha)
                }
            }
        }

        band(x0, y0 + h - 3, w, 3, shCol)
        band(x0 + 2, y0 + 4, (w - 4).coerceAtLeast(2), (h - 6).coerceAtLeast(2), bodyCol)
        band(x0 + (w * 0.10f).toInt(), y0 + 2, (w * 0.28f).toInt(), 4, bodyCol)
        band(x0 + (w * 0.34f).toInt(), y0, (w * 0.34f).toInt(), 6, bodyCol)
        band(x0 + (w * 0.64f).toInt(), y0 + 2, (w * 0.26f).toInt(), 4, bodyCol)
        band(x0 + (w * 0.12f).toInt(), y0 + 2, (w * 0.24f).toInt(), 1, hiCol)
        band(x0 + (w * 0.36f).toInt(), y0, (w * 0.30f).toInt(), 1, hiCol)
        band(x0 + (w * 0.66f).toInt(), y0 + 2, (w * 0.22f).toInt(), 1, hiCol)
        if (isStorm && flash) {
            band(x0 + 4, y0 + h - 1, (w - 8).coerceAtLeast(2), 1, 0xFFCFE2FF.toInt())
        }
    }

    private fun drawCelestialDisc(
        out: IntArray,
        cx: Int,
        cy: Int,
        color: Int,
        isDay: Boolean,
        moonPhase: Float,
        southernHemisphere: Boolean,
        haloAlpha: Float,
        discAlpha: Float
    ) {
        val phase = ((moonPhase % 1f) + 1f) % 1f
        val cosA = cos(phase * 2.0 * Math.PI)
        for (dy in -10..10) {
            for (dx in -10..10) {
                val d2 = dx * dx + dy * dy
                if (d2 <= 100) {
                    if (d2 <= 30) {
                        if (isDay) {
                            blendPx(out, cx + dx, cy + dy, color, discAlpha)
                        } else {
                            val halfW = sqrt((30 - dy * dy).toDouble().coerceAtLeast(0.0))
                            val sx = if (southernHemisphere) -dx.toDouble() else dx.toDouble()
                            val boundary = if (phase < 0.5f) cosA * halfW else -cosA * halfW
                            val lit = if (phase < 0.5f) sx >= boundary - 0.5 else sx <= boundary + 0.5
                            blendPx(out, cx + dx, cy + dy, color, if (lit) discAlpha else discAlpha * 0.22f)
                        }
                    } else {
                        blendPx(out, cx + dx, cy + dy, color, haloAlpha * (1f - (abs(d2 - 30) / 70f)))
                    }
                }
            }
        }
    }

    private fun drawPx(out: IntArray, x: Int, y: Int, color: Int) {
        if (x in 0 until W && y in 0 until H) out[y * W + x] = color
    }

    private fun drawRect(out: IntArray, x: Int, y: Int, w: Int, h: Int, color: Int) {
        for (dy in 0 until h) {
            val py = y + dy
            if (py !in 0 until H) continue
            val rowOff = py * W
            for (dx in 0 until w) {
                val px = x + dx
                if (px in 0 until W) out[rowOff + px] = color
            }
        }
    }

    private fun blendPx(out: IntArray, x: Int, y: Int, color: Int, alpha: Float) {
        if (x !in 0 until W || y !in 0 until H || alpha <= 0.004f) return
        val a = alpha.coerceIn(0f, 1f)
        val idx = y * W + x
        val dst = out[idx]
        val inv = 1f - a
        val r = (((color ushr 16) and 0xFF) * a + ((dst ushr 16) and 0xFF) * inv).toInt()
        val g = (((color ushr 8) and 0xFF) * a + ((dst ushr 8) and 0xFF) * inv).toInt()
        val b = ((color and 0xFF) * a + (dst and 0xFF) * inv).toInt()
        out[idx] = (0xFF shl 24) or (r shl 16) or (g shl 8) or b
    }

    private fun lerpArgb(c1: Int, c2: Int, t: Float): Int {
        val f = t.coerceIn(0f, 1f)
        val inv = 1f - f
        val r = (((c1 ushr 16) and 0xFF) * inv + ((c2 ushr 16) and 0xFF) * f).toInt()
        val g = (((c1 ushr 8) and 0xFF) * inv + ((c2 ushr 8) and 0xFF) * f).toInt()
        val b = ((c1 and 0xFF) * inv + (c2 and 0xFF) * f).toInt()
        return (0xFF shl 24) or (r shl 16) or (g shl 8) or b
    }

    private fun paletteFor(time: PixelCityTimeOfDay): DistantPalette = when (time) {
        PixelCityTimeOfDay.MIDNIGHT -> DistantPalette(
            sky = intArrayOf(0xFF020308.toInt(), 0xFF040610.toInt(), 0xFF060A18.toInt(), 0xFF0A0F24.toInt(), 0xFF0E1530.toInt(), 0xFF141E40.toInt()),
            mist = 0xFF1B264C.toInt(), sil = 0xFF050711.toInt(), silEdge = 0xFF131A33.toInt(), water = 0xFF03050C.toInt(),
            win = 0xFFC99848.toInt(), beacon = 0xFFE04854.toInt(), moon = 0xFFBFD0F2.toInt(),
            rainRear = 0xFF445785.toInt(), rainFrontHead = 0xFFC9DAFF.toInt(), rainFrontTail = 0xFF6D85B5.toInt(),
            snow = 0xFFC9DAFF.toInt(), stars = 0xFF6073A3.toInt(),
            cloudBody = 0xFF162040.toInt(), cloudHi = 0xFF2C3C6B.toInt(), cloudSh = 0xFF0B1126.toInt(), isDay = false
        )
        PixelCityTimeOfDay.DAWN -> DistantPalette(
            sky = intArrayOf(0xFF12162E.toInt(), 0xFF1F2142.toInt(), 0xFF352C52.toInt(), 0xFF5B3D5E.toInt(), 0xFF8A5262.toInt(), 0xFFC27A6E.toInt()),
            mist = 0xFFD69B84.toInt(), sil = 0xFF1A182D.toInt(), silEdge = 0xFF4D3B56.toInt(), water = 0xFF101222.toInt(),
            win = 0xFFFFE09E.toInt(), beacon = 0xFFFF706B.toInt(), moon = 0xFFFFD8A8.toInt(),
            rainRear = 0xFF9C849A.toInt(), rainFrontHead = 0xFFF2E2EC.toInt(), rainFrontTail = 0xFFBFA8BA.toInt(),
            snow = 0xFFFFF2F0.toInt(), stars = 0xFF9E8DA8.toInt(),
            cloudBody = 0xFF5E425D.toInt(), cloudHi = 0xFFC88982.toInt(), cloudSh = 0xFF31233B.toInt(), isDay = false
        )
        PixelCityTimeOfDay.DAY -> DistantPalette(
            sky = intArrayOf(0xFF1A3B66.toInt(), 0xFF234C80.toInt(), 0xFF2E6099.toInt(), 0xFF3E75B2.toInt(), 0xFF558EC9.toInt(), 0xFF75AADE.toInt()),
            mist = 0xFF9BC0E3.toInt(), sil = 0xFF243C59.toInt(), silEdge = 0xFF537396.toInt(), water = 0xFF16283D.toInt(),
            win = 0xFFD6ECFA.toInt(), beacon = 0xFFFF706B.toInt(), moon = 0xFFFFF8DF.toInt(),
            rainRear = 0xFF7DA2C7.toInt(), rainFrontHead = 0xFFF0F8FF.toInt(), rainFrontTail = 0xFFAECBE8.toInt(),
            snow = 0xFFFFFFFF.toInt(), stars = 0xFF558EC9.toInt(),
            cloudBody = 0xFFBDD6ED.toInt(), cloudHi = 0xFFEEF6FF.toInt(), cloudSh = 0xFF739AC2.toInt(), isDay = true
        )
        PixelCityTimeOfDay.SUNSET -> DistantPalette(
            sky = intArrayOf(0xFF14102B.toInt(), 0xFF28183F.toInt(), 0xFF4A244E.toInt(), 0xFF7A3555.toInt(), 0xFFA95054.toInt(), 0xFFD97E58.toInt()),
            mist = 0xFFE89B6B.toInt(), sil = 0xFF181128.toInt(), silEdge = 0xFF592E4C.toInt(), water = 0xFF110C1E.toInt(),
            win = 0xFFFFD57E.toInt(), beacon = 0xFFFF6B66.toInt(), moon = 0xFFFFE099.toInt(),
            rainRear = 0xFF9E6E78.toInt(), rainFrontHead = 0xFFFFE8DC.toInt(), rainFrontTail = 0xFFD1A49E.toInt(),
            snow = 0xFFFFF0E4.toInt(), stars = 0xFF8B5D7E.toInt(),
            cloudBody = 0xFF6E3552.toInt(), cloudHi = 0xFFEB9D70.toInt(), cloudSh = 0xFF381B38.toInt(), isDay = false
        )
        else -> DistantPalette(
            sky = intArrayOf(0xFF04060F.toInt(), 0xFF070B19.toInt(), 0xFF0B1126.toInt(), 0xFF111A36.toInt(), 0xFF18244A.toInt(), 0xFF222F58.toInt()),
            mist = 0xFF2A3866.toInt(), sil = 0xFF090D1C.toInt(), silEdge = 0xFF1B2547.toInt(), water = 0xFF060914.toInt(),
            win = 0xFFE8B152.toInt(), beacon = 0xFFFF5E6A.toInt(), moon = 0xFFD8E3FA.toInt(),
            rainRear = 0xFF566A9E.toInt(), rainFrontHead = 0xFFB8CEF2.toInt(), rainFrontTail = 0xFF738EC2.toInt(),
            snow = 0xFFDCE8FF.toInt(), stars = 0xFF7E92C4.toInt(),
            cloudBody = 0xFF202B4D.toInt(), cloudHi = 0xFF3E4E80.toInt(), cloudSh = 0xFF121933.toInt(), isDay = false
        )
    }

    companion object {
        const val W = 195
        const val H = 422
        private const val HORIZON = 314
        private val BAYER4 = intArrayOf(
            0, 8, 2, 10,
            12, 4, 14, 6,
            3, 11, 1, 9,
            15, 7, 13, 5
        )
    }
}
