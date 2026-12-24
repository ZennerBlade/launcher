package com.obsidian.launcher.ui.theme.thickglass

import android.graphics.Bitmap
import android.graphics.BlurMaskFilter
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.LinearGradient
import android.graphics.Paint
import android.graphics.Path
import android.graphics.PorterDuff
import android.graphics.PorterDuffColorFilter
import android.graphics.RadialGradient
import android.graphics.RectF
import android.graphics.Shader
import kotlin.math.PI
import kotlin.math.atan2
import kotlin.math.cos
import kotlin.math.hypot
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin

/**
 * Wraps any unmapped app icon inside the uniform 104×104 (`rx = 26` in 120×120 space)
 * Encased Thick Glass crystal squircle so fallback apps match the 128 pre-rasterized
 * WebP icons 1:1 in optical size, double-bevel rim geometry, and specular lighting.
 */
object ThickGlassProceduralIcon {

    private class TintProfile(
        val isCrystal: Boolean,
        val primary: Int,
        val light: Int,
        val deep: Int,
        val caustic: Int
    )

    private val crystalProfile = TintProfile(
        isCrystal = true,
        primary = 0xFFFFFFFF.toInt(),
        light = 0xFFFFFFFF.toInt(),
        deep = 0xFFCBD5E1.toInt(),
        caustic = 0xFF60A5FA.toInt()
    )

    private class Scratch {
        val bodyRect = RectF()
        val floorRect = RectF()
        val outerRimRect = RectF()
        val bevel1Rect = RectF()
        val bevel2Rect = RectF()
        val iconRect = RectF()
        val shadowRect = RectF()
        val clipPath = Path()
        val sheenPath = Path()
        val fillPaint = Paint(Paint.ANTI_ALIAS_FLAG)
        val strokePaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            style = Paint.Style.STROKE
        }
        val bitmapPaint = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
        val shadowPaint = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
        val hsv = FloatArray(3)
    }

    private val threadScratch = ThreadLocal.withInitial { Scratch() }

    fun wrap(source: Bitmap, sizePx: Int): Bitmap {
        val targetSize = max(1, sizePx)
        val output = Bitmap.createBitmap(targetSize, targetSize, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(output)
        val s = threadScratch.get()!!
        val size = targetSize.toFloat()
        val u = size / 120f

        val tint = sampleDominantTint(source, s.hsv)

        // Exact 104×104 (rx=26) squircle inside 120×120 space (8/120 margin on all sides).
        val inset = 8f * u
        val rx = 26f * u
        s.bodyRect.set(inset, inset, size - inset, size - inset)
        s.clipPath.reset()
        s.clipPath.addRoundRect(s.bodyRect, rx, rx, Path.Direction.CW)

        // L0 — Unclipped floor caustic & grounding contact shadow.
        drawFloorShadow(canvas, u, tint, s.fillPaint)

        // L1–L4 — Clipped crystal body, recessed floor, suspended glyph, specular sheen.
        canvas.save()
        canvas.clipPath(s.clipPath)

        // L1: Glass body fill.
        val bodyShader = if (tint.isCrystal) {
            LinearGradient(
                s.bodyRect.left, s.bodyRect.top,
                s.bodyRect.right, s.bodyRect.bottom,
                intArrayOf(0x26FFFFFF, 0x1AFFFFFF, 0x12FFFFFF),
                floatArrayOf(0f, 0.52f, 1f),
                Shader.TileMode.CLAMP
            )
        } else {
            LinearGradient(
                s.bodyRect.left, s.bodyRect.top,
                s.bodyRect.right, s.bodyRect.bottom,
                intArrayOf(
                    withAlpha(tint.light, 0x99),
                    withAlpha(tint.primary, 0xAD),
                    withAlpha(tint.deep, 0xC4)
                ),
                floatArrayOf(0f, 0.48f, 1f),
                Shader.TileMode.CLAMP
            )
        }
        s.fillPaint.shader = bodyShader
        s.fillPaint.color = Color.WHITE
        canvas.drawRoundRect(s.bodyRect, rx, rx, s.fillPaint)

        // Subtle lower-right internal transmission bloom for colored molded glass.
        if (!tint.isCrystal) {
            s.fillPaint.shader = RadialGradient(
                92f * u, 96f * u, 56f * u,
                intArrayOf(withAlpha(tint.light, 0x47), Color.TRANSPARENT),
                floatArrayOf(0f, 1f),
                Shader.TileMode.CLAMP
            )
            canvas.drawRect(s.bodyRect, s.fillPaint)
        }

        // Recessed rear frosted floor for front-to-back glass thickness.
        s.floorRect.set(15f * u, 15f * u, 105f * u, 105f * u)
        s.fillPaint.shader = null
        s.fillPaint.color = if (tint.isCrystal) 0x14FFFFFF else 0x1AFFFFFF
        canvas.drawRoundRect(s.floorRect, 20f * u, 20f * u, s.fillPaint)

        // L2 & L3: Suspended source icon (0.62x of 104×104 body) with gentle drop shadow.
        val maxGlyph = 104f * u * 0.62f
        val srcW = source.width.coerceAtLeast(1).toFloat()
        val srcH = source.height.coerceAtLeast(1).toFloat()
        val fit = min(maxGlyph / srcW, maxGlyph / srcH)
        val drawW = srcW * fit
        val drawH = srcH * fit
        val cx = size * 0.5f
        val cy = size * 0.5f
        s.iconRect.set(cx - drawW * 0.5f, cy - drawH * 0.5f, cx + drawW * 0.5f, cy + drawH * 0.5f)

        val shadowDx = 2.0f * u
        val shadowDy = 3.6f * u
        s.shadowRect.set(
            s.iconRect.left + shadowDx,
            s.iconRect.top + shadowDy,
            s.iconRect.right + shadowDx,
            s.iconRect.bottom + shadowDy
        )
        val shadowColor = if (tint.isCrystal) 0x400F172A else withAlpha(darken(tint.deep, 0.42f), 0x6B)
        val alphaMask = runCatching { source.extractAlpha() }.getOrNull()
        if (alphaMask != null) {
            s.shadowPaint.colorFilter = null
            s.shadowPaint.color = shadowColor
            s.shadowPaint.maskFilter = BlurMaskFilter(max(0.8f, 2.2f * u), BlurMaskFilter.Blur.NORMAL)
            canvas.drawBitmap(alphaMask, null, s.shadowRect, s.shadowPaint)
            s.shadowPaint.maskFilter = null
            alphaMask.recycle()
        } else {
            s.shadowPaint.colorFilter = PorterDuffColorFilter(shadowColor, PorterDuff.Mode.SRC_IN)
            canvas.drawBitmap(source, null, s.shadowRect, s.shadowPaint)
            s.shadowPaint.colorFilter = null
        }

        s.bitmapPaint.alpha = 255
        canvas.drawBitmap(source, null, s.iconRect, s.bitmapPaint)

        // L4: Specular dome crescent + feathered bevel corner blooms.
        s.fillPaint.color = Color.WHITE
        s.sheenPath.reset()
        s.sheenPath.moveTo(8f * u, 52f * u)
        s.sheenPath.cubicTo(8f * u, 20f * u, 20f * u, 8f * u, 56f * u, 8f * u)
        s.sheenPath.lineTo(88f * u, 8f * u)
        s.sheenPath.cubicTo(60f * u, 15f * u, 31f * u, 29f * u, 13f * u, 62f * u)
        s.sheenPath.close()

        s.fillPaint.shader = LinearGradient(
            8f * u, 8f * u, 56f * u, 58f * u,
            intArrayOf(
                if (tint.isCrystal) 0x57FFFFFF else 0x6EFFFFFF,
                if (tint.isCrystal) 0x1AFFFFFF else 0x24FFFFFF,
                Color.TRANSPARENT
            ),
            floatArrayOf(0f, 0.55f, 1f),
            Shader.TileMode.CLAMP
        )
        canvas.drawPath(s.sheenPath, s.fillPaint)

        // Soft feathered top-left bevel highlight.
        s.fillPaint.shader = RadialGradient(
            20f * u, 20f * u, 26f * u,
            intArrayOf(if (tint.isCrystal) 0x3DFFFFFF else 0x4DFFFFFF, Color.TRANSPARENT),
            floatArrayOf(0f, 1f),
            Shader.TileMode.CLAMP
        )
        canvas.drawRect(s.bodyRect, s.fillPaint)

        // Soft feathered bottom-right bounce bloom.
        s.fillPaint.shader = RadialGradient(
            100f * u, 100f * u, 24f * u,
            intArrayOf(if (tint.isCrystal) 0x29FFFFFF else 0x38FFFFFF, Color.TRANSPARENT),
            floatArrayOf(0f, 1f),
            Shader.TileMode.CLAMP
        )
        canvas.drawRect(s.bodyRect, s.fillPaint)
        s.fillPaint.shader = null

        canvas.restore()

        // L5 — Unclipped 3-stroke double-bevel rims (bevel1, bevel2, outerRim).
        s.strokePaint.color = Color.WHITE
        // Bevel 1: luminous inner glass wall (x=11.2, rx=22.8, sw=3.0).
        s.bevel1Rect.set(11.2f * u, 11.2f * u, 108.8f * u, 108.8f * u)
        s.strokePaint.strokeWidth = 3.0f * u
        s.strokePaint.shader = LinearGradient(
            s.bevel1Rect.left, s.bevel1Rect.top,
            s.bevel1Rect.right, s.bevel1Rect.bottom,
            intArrayOf(
                if (tint.isCrystal) 0x99FFFFFF.toInt() else 0xA8FFFFFF.toInt(),
                0x20FFFFFF,
                0x73FFFFFF
            ),
            floatArrayOf(0f, 0.50f, 1f),
            Shader.TileMode.CLAMP
        )
        canvas.drawRoundRect(s.bevel1Rect, 22.8f * u, 22.8f * u, s.strokePaint)

        // Bevel 2: recessed inner trough (x=14.2, rx=19.8, sw=1.05).
        s.bevel2Rect.set(14.2f * u, 14.2f * u, 105.8f * u, 105.8f * u)
        s.strokePaint.strokeWidth = 1.05f * u
        s.strokePaint.shader = LinearGradient(
            s.bevel2Rect.left, s.bevel2Rect.top,
            s.bevel2Rect.right, s.bevel2Rect.bottom,
            intArrayOf(0x4DFFFFFF, 0x12000000, 0x3DFFFFFF),
            floatArrayOf(0f, 0.52f, 1f),
            Shader.TileMode.CLAMP
        )
        canvas.drawRoundRect(s.bevel2Rect, 19.8f * u, 19.8f * u, s.strokePaint)

        // Outer Rim: dark refraction hairline top-left -> icy white bottom-right (x=8.8, rx=25.2, sw=1.7).
        s.outerRimRect.set(8.8f * u, 8.8f * u, 111.2f * u, 111.2f * u)
        s.strokePaint.strokeWidth = 1.7f * u
        val outerTopLeft = if (tint.isCrystal) {
            0x66283244
        } else {
            withAlpha(darken(tint.deep, 0.45f), 0xB8)
        }
        val outerMid = if (tint.isCrystal) 0x28475569 else withAlpha(tint.deep, 0x4D)
        s.strokePaint.shader = LinearGradient(
            s.outerRimRect.left, s.outerRimRect.top,
            s.outerRimRect.right, s.outerRimRect.bottom,
            intArrayOf(outerTopLeft, outerMid, 0xCCFFFFFF.toInt()),
            floatArrayOf(0f, 0.50f, 1f),
            Shader.TileMode.CLAMP
        )
        canvas.drawRoundRect(s.outerRimRect, 25.2f * u, 25.2f * u, s.strokePaint)
        s.strokePaint.shader = null

        return output
    }

    private fun drawFloorShadow(canvas: Canvas, u: Float, tint: TintProfile, paint: Paint) {
        paint.color = Color.WHITE
        // Soft ambient contact shadow directly beneath the cube.
        canvas.save()
        canvas.translate(60f * u, 112.5f * u)
        canvas.scale(1f, 4.5f / 36f)
        paint.shader = RadialGradient(
            0f, 0f, 36f * u,
            intArrayOf(0x38000000, Color.TRANSPARENT),
            floatArrayOf(0f, 1f),
            Shader.TileMode.CLAMP
        )
        canvas.drawCircle(0f, 0f, 36f * u, paint)
        canvas.restore()

        // Refracted floor caustic for strongly colored crystal blocks.
        if (!tint.isCrystal) {
            canvas.save()
            canvas.translate(62f * u, 110f * u)
            canvas.scale(1f, 9f / 44f)
            paint.shader = RadialGradient(
                0f, 0f, 44f * u,
                intArrayOf(withAlpha(tint.caustic, 0x3D), Color.TRANSPARENT),
                floatArrayOf(0f, 1f),
                Shader.TileMode.CLAMP
            )
            canvas.drawCircle(0f, 0f, 44f * u, paint)
            canvas.restore()
        }
        paint.shader = null
    }

    private fun sampleDominantTint(source: Bitmap, hsv: FloatArray): TintProfile {
        val w = source.width
        val h = source.height
        if (w < 2 || h < 2) return crystalProfile

        val startX = (w * 0.14f).toInt().coerceIn(0, w - 1)
        val endX = (w * 0.86f).toInt().coerceIn(startX + 1, w)
        val startY = (h * 0.14f).toInt().coerceIn(0, h - 1)
        val endY = (h * 0.86f).toInt().coerceIn(startY + 1, h)
        val stepX = max(1, (endX - startX) / 12)
        val stepY = max(1, (endY - startY) / 12)

        var opaqueCount = 0
        var vividCount = 0
        var sumSin = 0.0
        var sumCos = 0.0
        var sumSat = 0.0
        var sumVal = 0.0

        var y = startY
        while (y < endY) {
            var x = startX
            while (x < endX) {
                val px = source.getPixel(x, y)
                val a = Color.alpha(px)
                if (a >= 110) {
                    opaqueCount++
                    Color.colorToHSV(px, hsv)
                    val sat = hsv[1]
                    val value = hsv[2]
                    if (sat >= 0.28f && value in 0.20f..0.98f) {
                        vividCount++
                        val rad = hsv[0] * (PI / 180.0)
                        sumSin += sin(rad)
                        sumCos += cos(rad)
                        sumSat += sat
                        sumVal += value
                    }
                }
                x += stepX
            }
            y += stepY
        }

        // White, monochrome, transparent, or multi-color icons get crystal-clear glass.
        val minVivid = max(6, opaqueCount / 4)
        if (opaqueCount == 0 || vividCount < minVivid) {
            return crystalProfile
        }

        val resultant = hypot(sumSin, sumCos) / vividCount.toDouble()
        if (resultant < 0.60) {
            return crystalProfile
        }

        var meanHue = (atan2(sumSin, sumCos) * (180.0 / PI)).toFloat()
        if (meanHue < 0f) meanHue += 360f
        val meanSat = (sumSat / vividCount).toFloat().coerceIn(0.45f, 0.88f)
        val meanVal = (sumVal / vividCount).toFloat().coerceIn(0.55f, 0.94f)

        hsv[0] = meanHue
        hsv[1] = meanSat
        hsv[2] = meanVal
        val primary = Color.HSVToColor(hsv)

        hsv[1] = (meanSat * 0.62f).coerceIn(0.22f, 0.65f)
        hsv[2] = min(1f, meanVal + 0.18f)
        val light = Color.HSVToColor(hsv)

        hsv[1] = min(1f, meanSat * 1.08f)
        hsv[2] = (meanVal * 0.72f).coerceIn(0.24f, 0.76f)
        val deep = Color.HSVToColor(hsv)

        return TintProfile(
            isCrystal = false,
            primary = primary,
            light = light,
            deep = deep,
            caustic = primary
        )
    }

    private fun withAlpha(color: Int, alpha: Int): Int =
        (color and 0x00FFFFFF) or ((alpha.coerceIn(0, 255)) shl 24)

    private fun darken(color: Int, factor: Float): Int {
        val r = (Color.red(color) * factor).toInt().coerceIn(0, 255)
        val g = (Color.green(color) * factor).toInt().coerceIn(0, 255)
        val b = (Color.blue(color) * factor).toInt().coerceIn(0, 255)
        return Color.rgb(r, g, b)
    }
}
