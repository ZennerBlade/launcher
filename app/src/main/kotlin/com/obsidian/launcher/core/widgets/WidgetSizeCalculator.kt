package com.obsidian.launcher.core.widgets

import android.appwidget.AppWidgetHostView
import android.appwidget.AppWidgetManager
import android.os.Bundle
import android.util.SizeF
import kotlin.math.roundToInt

/**
 * Updates widget host size metadata using Android 12+ [SizeF] size options and legacy
 * min/max dp bounds, plus proportional content scale factors aligned with ColorOS widget density.
 */
object WidgetSizeCalculator {
    fun contentScaleForSpan(colSpan: Int, rowSpan: Int): Float = when {
        rowSpan >= 4 -> 0.74f
        rowSpan == 3 -> 0.80f
        else -> 1.0f
    }

    fun updateSize(view: AppWidgetHostView, widthDp: Float, heightDp: Float) {
        val safeWidth = widthDp.coerceAtLeast(1f)
        val safeHeight = heightDp.coerceAtLeast(1f)
        val widthInt = safeWidth.roundToInt().coerceAtLeast(1)
        val heightInt = safeHeight.roundToInt().coerceAtLeast(1)
        val options = Bundle().apply {
            putInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, widthInt)
            putInt(AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH, widthInt)
            putInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, heightInt)
            putInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, heightInt)
        }
        view.updateAppWidgetSize(options, listOf(SizeF(safeWidth, safeHeight)))
    }
}
