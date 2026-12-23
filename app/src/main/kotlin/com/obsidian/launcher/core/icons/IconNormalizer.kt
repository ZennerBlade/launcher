package com.obsidian.launcher.core.icons

import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.Path
import android.graphics.Rect
import android.graphics.RectF
import kotlin.math.max
import kotlin.math.min

/**
 * Optically normalizes launcher icon bitmaps so frameless icon-pack glyphs, circular icons,
 * and full-bleed unthemed squares share a balanced perceived visual footprint.
 */
object IconNormalizer {

    fun normalize(source: Bitmap, targetSizePx: Int): Bitmap {
        val targetSize = targetSizePx.coerceAtLeast(16)
        val working = if (source.config == Bitmap.Config.ARGB_8888) {
            source
        } else {
            source.copy(Bitmap.Config.ARGB_8888, false) ?: source
        }

        val w = working.width
        val h = working.height
        if (w <= 0 || h <= 0) return source

        val rowBuf = IntArray(w)

        var minX = w
        var maxX = -1
        var minY = h
        var maxY = -1
        var solidCount = 0
        var lumSum = 0.0
        var lumSamples = 0

        for (y in 0 until h) {
            working.getPixels(rowBuf, 0, w, 0, y, w, 1)
            for (x in 0 until w) {
                val px = rowBuf[x]
                val alpha = Color.alpha(px)
                // Ignore faint outer drop-shadow / glow fringes (< 110) so they don't leave a grey halo
                if (alpha >= 110) {
                    if (x < minX) minX = x
                    if (x > maxX) maxX = x
                    if (y < minY) minY = y
                    if (y > maxY) maxY = y
                    if (alpha >= 160) {
                        solidCount++
                        if ((x + y) and 3 == 0) {
                            lumSum += 0.299 * Color.red(px) + 0.587 * Color.green(px) + 0.114 * Color.blue(px)
                            lumSamples++
                        }
                    }
                }
            }
        }

        if (maxX < minX || maxY < minY || solidCount == 0) {
            if (working !== source) {
                working.recycle()
            }
            return source
        }

        val bw = maxX - minX + 1
        val bh = maxY - minY + 1
        val maxDim = max(bw, bh)

        val fillRatio = (solidCount.toFloat() / (bw * bh).toFloat()).coerceIn(0.15f, 1.0f)
        val aspectRatio = (min(bw, bh).toFloat() / maxDim.toFloat()).coerceIn(0.25f, 1.0f)
        val isDenseSquare = fillRatio >= 0.86f && aspectRatio >= 0.86f
        val isCircleOrBadge = !isDenseSquare && fillRatio >= 0.65f
        val targetExtent = when {
            isDenseSquare -> 0.86f
            isCircleOrBadge -> (0.87f + (0.88f - fillRatio) * 0.08f).coerceIn(0.86f, 0.90f)
            else -> (0.81f + aspectRatio * 0.05f).coerceIn(0.82f, 0.86f)
        }

        val scale = (targetSize.toFloat() * targetExtent) / maxDim.toFloat()
        val drawnW = bw * scale
        val drawnH = bh * scale
        val left = (targetSize.toFloat() - drawnW) / 2f
        val top = (targetSize.toFloat() - drawnH) / 2f

        val cx0 = if (bw > 4) minX + 1 else minX
        val cx1 = if (bw > 4) maxX - 1 else maxX
        val cy0 = if (bh > 4) minY + 1 else minY
        val cy1 = if (bh > 4) maxY - 1 else maxY
        val midX = (minX + maxX) / 2
        val midY = (minY + maxY) / 2
        val cornersOpaque =
            Color.alpha(working.getPixel(cx0, cy0)) >= 200 &&
                Color.alpha(working.getPixel(cx1, cy0)) >= 200 &&
                Color.alpha(working.getPixel(cx0, cy1)) >= 200 &&
                Color.alpha(working.getPixel(cx1, cy1)) >= 200
        val clipHarshSquare = cornersOpaque && fillRatio >= 0.95f

        val edgeMidpointsOpaque =
            Color.alpha(working.getPixel(midX, cy0)) >= 200 &&
                Color.alpha(working.getPixel(midX, cy1)) >= 200 &&
                Color.alpha(working.getPixel(cx0, midY)) >= 200 &&
                Color.alpha(working.getPixel(cx1, midY)) >= 200
        val avgLum = if (lumSamples > 0) lumSum / lumSamples else 128.0
        val isDarkCard = edgeMidpointsOpaque && isDenseSquare && avgLum < 52.0

        val output = Bitmap.createBitmap(targetSize, targetSize, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(output)
        val paint = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
        val srcRect = Rect(minX, minY, maxX + 1, maxY + 1)
        val dstRect = RectF(left, top, left + drawnW, top + drawnH)
        val cornerR = min(drawnW, drawnH) * 0.24f

        if (clipHarshSquare) {
            val clipPath = Path().apply {
                addRoundRect(dstRect, cornerR, cornerR, Path.Direction.CW)
            }
            canvas.save()
            canvas.clipPath(clipPath)
            canvas.drawBitmap(working, srcRect, dstRect, paint)
            canvas.restore()
        } else {
            canvas.drawBitmap(working, srcRect, dstRect, paint)
        }

        if (isDarkCard) {
            val strokeW = max(1.2f, targetSize * 0.01f)
            val half = strokeW * 0.5f
            val borderRect = RectF(
                dstRect.left + half,
                dstRect.top + half,
                dstRect.right - half,
                dstRect.bottom - half
            )
            val borderPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
                style = Paint.Style.STROKE
                strokeWidth = strokeW
                color = Color.argb(56, 255, 255, 255)
            }
            canvas.drawRoundRect(borderRect, cornerR, cornerR, borderPaint)
        }

        if (working !== source) {
            working.recycle()
        }
        return output
    }
}
