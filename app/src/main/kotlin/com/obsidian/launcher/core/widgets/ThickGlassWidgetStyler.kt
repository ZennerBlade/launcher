package com.obsidian.launcher.core.widgets

import android.graphics.Color
import android.graphics.ColorFilter
import android.graphics.PorterDuff
import android.graphics.PorterDuffColorFilter
import android.graphics.drawable.Drawable
import android.graphics.drawable.GradientDrawable
import android.util.Log
import android.util.TypedValue
import android.view.View
import android.view.ViewGroup
import android.widget.ImageButton
import android.widget.ImageView
import android.widget.TextView
import java.util.WeakHashMap
import kotlin.math.abs

/**
 * Restyles Google `At a Glance` (`com.google.android.googlequicksearchbox`) RemoteViews into
 * a transparent overlay sitting directly inside Obsidian's refractive `thickMoldedGlass` pill,
 * without touching `PendingIntent` click targets or corrupting non-At-a-Glance widgets.
 *
 * Original view attributes are cached in a [WeakHashMap] so switching back to
 * `Obsidian Default` restores Google's native styling cleanly.
 */
object ThickGlassWidgetStyler {
    private const val TAG = "AtAGlanceGlass"
    private const val GOOGLE_SEARCH_PKG = "com.google.android.googlequicksearchbox"

    private data class SavedViewState(
        val background: Drawable?,
        val foreground: Drawable?,
        val alpha: Float,
        val textColor: android.content.res.ColorStateList? = null,
        val shadowRadius: Float = 0f,
        val shadowDx: Float = 0f,
        val shadowDy: Float = 0f,
        val shadowColor: Int = Color.TRANSPARENT,
        val colorFilter: ColorFilter? = null
    )

    private val savedStates = WeakHashMap<View, SavedViewState>()

    fun isAtAGlanceWidget(
        providerPackage: String,
        providerClass: String,
        rowSpan: Int
    ): Boolean {
        if (providerPackage != GOOGLE_SEARCH_PKG) return false
        val cls = providerClass.lowercase()
        return cls.contains("smartspace") ||
            cls.contains("glance") ||
            cls.contains("weather") ||
            cls.contains("assistant") ||
            rowSpan <= 2
    }

    fun styleAtAGlanceViews(
        hostView: ViewGroup,
        enabled: Boolean,
        isLight: Boolean
    ) {
        if (!enabled) {
            restoreTree(hostView)
            return
        }
        val hostW = hostView.width
        val hostH = hostView.height
        if (hostW <= 0 || hostH <= 0) return

        val density = hostView.resources.displayMetrics.density
        val primaryInk = if (isLight) Color.parseColor("#18181B") else Color.parseColor("#F6F4EF")
        val secondaryInk = if (isLight) Color.parseColor("#52525B") else Color.parseColor("#D4D4D8")
        val shadowColor = if (isLight) Color.argb(145, 255, 255, 255) else Color.argb(140, 0, 0, 0)
        val menuTintFilter = PorterDuffColorFilter(primaryInk, PorterDuff.Mode.SRC_IN)

        var bgCleared = 0
        var imgHidden = 0
        var texts = 0
        var weatherPills = 0
        var menuIcons = 0

        val rootLoc = IntArray(2)
        hostView.getLocationInWindow(rootLoc)
        val treeSummary = StringBuilder()

        fun saveIfNeeded(view: View) {
            if (!savedStates.containsKey(view)) {
                val tv = view as? TextView
                val iv = view as? ImageView
                savedStates[view] = SavedViewState(
                    background = view.background,
                    foreground = view.foreground,
                    alpha = view.alpha,
                    textColor = tv?.textColors,
                    shadowRadius = tv?.shadowRadius ?: 0f,
                    shadowDx = tv?.shadowDx ?: 0f,
                    shadowDy = tv?.shadowDy ?: 0f,
                    shadowColor = tv?.shadowColor ?: Color.TRANSPARENT,
                    colorFilter = iv?.colorFilter
                )
            }
        }

        fun looksLikeWeatherPill(view: View): Boolean {
            val w = view.width
            val h = view.height
            if (w <= 0 || h <= 0) return false
            val minSide = (26f * density).toInt()
            if (w < minSide || h < minSide) return false
            if (w > (hostW * 0.44f).toInt()) return false

            val loc = IntArray(2)
            view.getLocationInWindow(loc)
            val centerX = (loc[0] - rootLoc[0]) + w * 0.5f
            if (centerX < hostW * 0.48f) return false

            val aspect = w.toFloat() / h.toFloat()
            val isCompactPillOrCircle = aspect in 0.65f..2.6f
            if (!isCompactPillOrCircle) return false

            if (view is ViewGroup) {
                val hasTempOrWeatherText = containsWeatherText(view)
                val hasDrawableChild = containsImageChild(view)
                val hasBg = view.background != null
                if ((hasTempOrWeatherText || hasDrawableChild) && hasBg) {
                    return true
                }
                if (hasTempOrWeatherText && abs(w - h) <= (40f * density).toInt()) {
                    return true
                }
            }
            return false
        }

        fun makeWeatherGlassPill(): Drawable = GradientDrawable().apply {
            shape = GradientDrawable.RECTANGLE
            cornerRadius = 999f * density
            setColor(
                if (isLight) Color.argb(46, 56, 189, 248)
                else Color.argb(44, 56, 189, 248)
            )
            setStroke(
                (1.0f * density).toInt().coerceAtLeast(1),
                if (isLight) Color.argb(153, 255, 255, 255)
                else Color.argb(118, 255, 255, 255)
            )
        }

        fun walk(view: View, depth: Int, insideWeatherPill: Boolean) {
            if (depth <= 4) {
                val resName = runCatching {
                    if (view.id != View.NO_ID) view.resources.getResourceEntryName(view.id) else "-"
                }.getOrDefault("-")
                val bgCls = view.background?.javaClass?.simpleName ?: "none"
                val desc = view.contentDescription?.toString()?.take(24) ?: ""
                val extra = if (view is TextView) " txt='${view.text?.toString()?.take(20)}'" else ""
                treeSummary.append("\n  d=$depth ${view.javaClass.simpleName}(id=$resName ${view.width}x${view.height} bg=$bgCls desc='$desc'$extra)")
            }

            // Skip clearing the host container itself; Compose owns its thickMoldedGlass backing.
            if (view !== hostView) {
                val isWeatherPill = !insideWeatherPill && looksLikeWeatherPill(view)
                if (isWeatherPill) {
                    saveIfNeeded(view)
                    view.background = makeWeatherGlassPill()
                    view.foreground = null
                    weatherPills++
                    if (view is ViewGroup) {
                        for (i in 0 until view.childCount) {
                            walk(view.getChildAt(i), depth + 1, insideWeatherPill = true)
                        }
                    }
                    return
                }

                when (view) {
                    is TextView -> {
                        saveIfNeeded(view)
                        val isSecondary = !insideWeatherPill &&
                            view.textSize < TypedValue.applyDimension(
                                TypedValue.COMPLEX_UNIT_SP,
                                14f,
                                view.resources.displayMetrics
                            )
                        view.setTextColor(if (isSecondary) secondaryInk else primaryInk)
                        view.setShadowLayer(
                            if (isLight) 1.5f * density else 2.2f * density,
                            0f,
                            if (isLight) 0.5f * density else 1.0f * density,
                            shadowColor
                        )
                        if (view.background != null && view.width >= (hostW * 0.50f).toInt()) {
                            view.background = null
                            bgCleared++
                        }
                        texts++
                    }

                    is ImageView -> {
                        val desc = view.contentDescription?.toString()?.lowercase().orEmpty()
                        val isLargeBgImage = !insideWeatherPill &&
                            desc.isBlank() &&
                            view.width >= (hostW * 0.45f).toInt() &&
                            view.height >= (hostH * 0.40f).toInt()
                        val isWideStripBg = !insideWeatherPill &&
                            desc.isBlank() &&
                            view.width >= (hostW * 0.65f).toInt() &&
                            view.height >= (24f * density).toInt()
                        val isMenuIcon = view.width <= (44f * density).toInt() &&
                            view.height <= (44f * density).toInt() &&
                            (
                                view is ImageButton ||
                                    desc.contains("more") ||
                                    desc.contains("menu") ||
                                    desc.contains("option") ||
                                    desc.contains("setting") ||
                                    desc.contains("customize")
                                )

                        when {
                            isLargeBgImage || isWideStripBg -> {
                                saveIfNeeded(view)
                                // Keep view laid out so RemoteViews click bounds never collapse
                                view.alpha = 0f
                                view.background = null
                                imgHidden++
                            }

                            isMenuIcon -> {
                                saveIfNeeded(view)
                                view.colorFilter = menuTintFilter
                                view.background = null
                                menuIcons++
                            }

                            !insideWeatherPill && view.background != null && view.width >= (hostW * 0.45f).toInt() -> {
                                saveIfNeeded(view)
                                view.background = null
                                bgCleared++
                            }
                        }
                    }

                    is ViewGroup -> {
                        val isWideOrRootContainer = !insideWeatherPill && (
                            depth <= 2 ||
                                view.width >= (hostW * 0.50f).toInt() ||
                                view.javaClass.simpleName.lowercase().contains("frame") ||
                                view.javaClass.simpleName.lowercase().contains("linear") ||
                                view.javaClass.simpleName.lowercase().contains("relative")
                            )
                        if (isWideOrRootContainer && (view.background != null || view.foreground != null)) {
                            saveIfNeeded(view)
                            if (view.background != null) {
                                view.background = null
                                bgCleared++
                            }
                            if (view.foreground != null) {
                                view.foreground = null
                            }
                        }
                    }

                    else -> {
                        val isWideShape = !insideWeatherPill && view.width >= (hostW * 0.45f).toInt()
                        if (isWideShape && view.background != null) {
                            saveIfNeeded(view)
                            view.background = null
                            bgCleared++
                        }
                    }
                }
            }

            if (view is ViewGroup) {
                for (i in 0 until view.childCount) {
                    walk(view.getChildAt(i), depth + 1, insideWeatherPill)
                }
            }
        }

        walk(hostView, depth = 0, insideWeatherPill = false)
        Log.d(
            TAG,
            "styled=$enabled isLight=$isLight size=${hostW}x${hostH} bgCleared=$bgCleared imgHidden=$imgHidden texts=$texts weatherPills=$weatherPills menuIcons=$menuIcons$treeSummary"
        )
    }

    private fun restoreTree(view: View) {
        savedStates.remove(view)?.let { saved ->
            view.background = saved.background
            view.foreground = saved.foreground
            view.alpha = saved.alpha
            if (view is TextView && saved.textColor != null) {
                view.setTextColor(saved.textColor)
                view.setShadowLayer(
                    saved.shadowRadius,
                    saved.shadowDx,
                    saved.shadowDy,
                    saved.shadowColor
                )
            }
            if (view is ImageView) {
                view.colorFilter = saved.colorFilter
            }
        }
        if (view is ViewGroup) {
            for (i in 0 until view.childCount) {
                restoreTree(view.getChildAt(i))
            }
        }
    }

    private fun containsWeatherText(group: ViewGroup): Boolean {
        for (i in 0 until group.childCount) {
            val child = group.getChildAt(i)
            if (child is TextView) {
                val txt = child.text?.toString().orEmpty()
                if (txt.contains("°") || txt.any { it.isDigit() }) {
                    return true
                }
            } else if (child is ViewGroup && containsWeatherText(child)) {
                return true
            }
        }
        return false
    }

    private fun containsImageChild(group: ViewGroup): Boolean {
        for (i in 0 until group.childCount) {
            val child = group.getChildAt(i)
            if (child is ImageView && child.drawable != null) {
                return true
            } else if (child is ViewGroup && containsImageChild(child)) {
                return true
            }
        }
        return false
    }
}
