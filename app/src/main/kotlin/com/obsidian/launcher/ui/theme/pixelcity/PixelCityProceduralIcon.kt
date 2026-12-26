package com.obsidian.launcher.ui.theme.pixelcity

import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.Rect
import kotlin.math.max

/**
 * Cohesive Nocturne 8-Bit procedural pixelizer for Page 1, Page 2, and any unmapped app/shortcut:
 * - Downsamples cleanly to a crisp `48×48` pixel grid (`42×42` inner safe area)
 * - Grades into the Nocturne twilight gamut (warm moonlit cream highlights, deep indigo shadows,
 *   slightly toned primaries, 4×4 Bayer ordered quantization)
 * - Traces a crisp `1px` `#070A14` ink contour around the alpha silhouette + subtle ground shadow
 * - Scales back to `sizePx` strictly via nearest-neighbor (`filter = false`)
 */
object PixelCityProceduralIcon {

    private const val GRID = 48
    private const val INNER = 42
    private const val PAD = (GRID - INNER) / 2
    private const val INK_OUTLINE = 0xFF070A14.toInt()
    private const val SHADOW_PX = 0xFF0C1020.toInt()

    private val BAYER4 = intArrayOf(
        0, 8, 2, 10,
        12, 4, 14, 6,
        3, 11, 1, 9,
        15, 7, 13, 5
    )

    fun wrap(source: Bitmap, sizePx: Int): Bitmap {
        val targetSize = max(16, sizePx)
        val small = Bitmap.createBitmap(GRID, GRID, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(small)
        val drawPaint = Paint(Paint.FILTER_BITMAP_FLAG)
        canvas.drawBitmap(
            source,
            Rect(0, 0, source.width, source.height),
            Rect(PAD, PAD, PAD + INNER, PAD + INNER),
            drawPaint
        )

        val srcPx = IntArray(GRID * GRID)
        small.getPixels(srcPx, 0, GRID, 0, 0, GRID, GRID)
        val outPx = IntArray(GRID * GRID)
        val hsv = FloatArray(3)

        // Pass 1: Quantize & grade opaque/translucent pixels into Nocturne twilight gamut
        for (y in 0 until GRID) {
            val rowOff = y * GRID
            val bayerRow = (y and 3) * 4
            for (x in 0 until GRID) {
                val c = srcPx[rowOff + x]
                val a = (c ushr 24) and 0xFF
                if (a < 108) {
                    outPx[rowOff + x] = Color.TRANSPARENT
                    continue
                }
                var r = (c shr 16) and 0xFF
                var g = (c shr 8) and 0xFF
                var b = c and 0xFF

                Color.RGBToHSV(r, g, b, hsv)
                // Gently harmonize hyper-saturated Material colors into Nocturne twilight gamut
                hsv[1] = (hsv[1] * 0.84f).coerceIn(0f, 0.90f)
                hsv[2] = (hsv[2] * 0.92f).coerceIn(0.08f, 0.96f)
                val graded = Color.HSVToColor(hsv)
                r = (graded shr 16) and 0xFF
                g = (graded shr 8) and 0xFF
                b = graded and 0xFF

                // Blend highlights slightly toward warm moonlit cream (#F0E4C8), shadows toward indigo (#12172E)
                val luma = (0.299f * r + 0.587f * g + 0.114f * b) / 255f
                if (luma > 0.72f) {
                    val t = ((luma - 0.72f) / 0.28f) * 0.34f
                    r = (r * (1f - t) + 240f * t).toInt()
                    g = (g * (1f - t) + 228f * t).toInt()
                    b = (b * (1f - t) + 200f * t).toInt()
                } else if (luma < 0.28f) {
                    val t = ((0.28f - luma) / 0.28f) * 0.36f
                    r = (r * (1f - t) + 18f * t).toInt()
                    g = (g * (1f - t) + 23f * t).toInt()
                    b = (b * (1f - t) + 46f * t).toInt()
                }

                // Subtle 4×4 ordered Bayer quantization (step=24 -> crisp painterly pixel bands)
                val d = ((BAYER4[bayerRow + (x and 3)] / 16f) - 0.5f) * 18f
                val qr = quantize(r + d, 24)
                val qg = quantize(g + d, 24)
                val qb = quantize(b + d, 24)
                outPx[rowOff + x] = (0xFF shl 24) or (qr shl 16) or (qg shl 8) or qb
            }
        }

        // Pass 2: Crisp 1px #070A14 morphological ink contour
        val outlined = outPx.clone()
        for (y in 0 until GRID) {
            for (x in 0 until GRID) {
                val idx = y * GRID + x
                if (outPx[idx] != Color.TRANSPARENT) continue
                val n = (y > 0 && outPx[idx - GRID] != Color.TRANSPARENT) ||
                    (y < GRID - 1 && outPx[idx + GRID] != Color.TRANSPARENT) ||
                    (x > 0 && outPx[idx - 1] != Color.TRANSPARENT) ||
                    (x < GRID - 1 && outPx[idx + 1] != Color.TRANSPARENT)
                if (n) outlined[idx] = INK_OUTLINE
            }
        }

        // Pass 3: Subtle dithered contact shadow on bottom 2 rows
        for (y in (GRID - 3) until GRID) {
            for (x in 10 until (GRID - 10)) {
                val idx = y * GRID + x
                if (outlined[idx] == Color.TRANSPARENT && ((x + y) and 1) == 0 && outPx[(y - 2).coerceAtLeast(0) * GRID + x] != Color.TRANSPARENT) {
                    outlined[idx] = SHADOW_PX
                }
            }
        }

        small.setPixels(outlined, 0, GRID, 0, 0, GRID, GRID)
        val scaled = Bitmap.createScaledBitmap(small, targetSize, targetSize, false)
        if (scaled !== small) small.recycle()
        return scaled
    }

    private fun quantize(v: Float, step: Int): Int =
        (((v / step).toInt()) * step).coerceIn(0, 255)
}
