package com.obsidian.launcher.core.widgets

import android.appwidget.AppWidgetHostView
import android.content.Context
import android.graphics.Rect
import android.view.HapticFeedbackConstants
import android.view.MotionEvent
import android.view.View
import android.view.ViewConfiguration
import android.view.ViewGroup
import android.widget.AbsListView
import android.widget.FrameLayout
import android.widget.RemoteViews
import android.widget.ScrollView
import kotlin.math.abs
import kotlin.math.roundToInt

/**
 * Custom [AppWidgetHostView] supporting clean long-press callbacks without disrupting
 * widget [android.app.PendingIntent] clicks, while yielding vertical scroll gestures to
 * scrollable widget children.
 */
class LauncherWidgetHostView(context: Context) : AppWidgetHostView(context) {

    var onLongPressWidget: (() -> Unit)? = null
    var onWidgetDragStart: ((winX: Float, winY: Float) -> Unit)? = null
    var onWidgetDragMove: ((winX: Float, winY: Float) -> Unit)? = null
    var onWidgetDragEnd: ((cancelled: Boolean) -> Unit)? = null
    var isPagerScrollingProvider: (() -> Boolean)? = null
    var thickGlassAtAGlanceEnabled: Boolean = false
        set(value) {
            if (field != value) {
                field = value
                post { applyAtAGlanceGlassStyle() }
            }
        }
    var thickGlassIsLight: Boolean = false
        set(value) {
            if (field != value) {
                field = value
                if (thickGlassAtAGlanceEnabled) {
                    post { applyAtAGlanceGlassStyle() }
                }
            }
        }

    private var lastStyledWidth = 0
    private var lastStyledHeight = 0

    override fun updateAppWidget(remoteViews: RemoteViews?) {
        super.updateAppWidget(remoteViews)
        lastStyledWidth = 0
        lastStyledHeight = 0
        post { applyAtAGlanceGlassStyle() }
    }

    override fun onLayout(changed: Boolean, left: Int, top: Int, right: Int, bottom: Int) {
        super.onLayout(changed, left, top, right, bottom)
        val w = right - left
        val h = bottom - top
        if (thickGlassAtAGlanceEnabled && (changed || w != lastStyledWidth || h != lastStyledHeight)) {
            post { applyAtAGlanceGlassStyle() }
        }
    }

    private fun applyAtAGlanceGlassStyle() {
        if (!isAttachedToWindow && !thickGlassAtAGlanceEnabled) return
        if (thickGlassAtAGlanceEnabled && (width <= 0 || height <= 0)) return
        lastStyledWidth = width
        lastStyledHeight = height
        ThickGlassWidgetStyler.styleAtAGlanceViews(
            hostView = this,
            enabled = thickGlassAtAGlanceEnabled,
            isLight = thickGlassIsLight
        )
    }

    private val touchSlop = ViewConfiguration.get(context).scaledTouchSlop
    private val cancelSlop = touchSlop * 0.60f
    private val dragStartSlop = touchSlop * 0.75f
    private val hitRect = Rect()
    private val rootLoc = IntArray(2)
    private var downRawX = 0f
    private var downRawY = 0f
    private var longPressTriggered = false
    private var widgetDragging = false

    private val longPressRunnable = Runnable {
        if (isPagerScrollingProvider?.invoke() == true) {
            longPressTriggered = false
            return@Runnable
        }
        longPressTriggered = true
        parent?.requestDisallowInterceptTouchEvent(true)
        performHapticFeedback(HapticFeedbackConstants.LONG_PRESS)
        if (onWidgetDragStart == null) {
            onLongPressWidget?.invoke()
        }
    }

    private fun toRootOffset(ev: MotionEvent): Pair<Float, Float> {
        rootView?.getLocationOnScreen(rootLoc)
        return (ev.rawX - rootLoc[0]) to (ev.rawY - rootLoc[1])
    }

    override fun dispatchTouchEvent(ev: MotionEvent): Boolean {
        when (ev.actionMasked) {
            MotionEvent.ACTION_DOWN -> {
                removeCallbacks(longPressRunnable)
                longPressTriggered = false
                widgetDragging = false
                downRawX = ev.rawX
                downRawY = ev.rawY
                if (onLongPressWidget != null || onWidgetDragStart != null) {
                    postDelayed(longPressRunnable, ViewConfiguration.getLongPressTimeout().toLong())
                }
                return super.dispatchTouchEvent(ev)
            }

            MotionEvent.ACTION_POINTER_DOWN -> {
                if (!widgetDragging) {
                    removeCallbacks(longPressRunnable)
                }
                return super.dispatchTouchEvent(ev)
            }

            MotionEvent.ACTION_MOVE -> {
                if (longPressTriggered) {
                    val dragStartCb = onWidgetDragStart
                    if (dragStartCb != null) {
                        val dx = abs(ev.rawX - downRawX)
                        val dy = abs(ev.rawY - downRawY)
                        if (!widgetDragging && (dx > dragStartSlop || dy > dragStartSlop)) {
                            widgetDragging = true
                            val cancelEvent = MotionEvent.obtain(ev).apply {
                                action = MotionEvent.ACTION_CANCEL
                            }
                            super.dispatchTouchEvent(cancelEvent)
                            cancelEvent.recycle()
                            val (wx, wy) = toRootOffset(ev)
                            dragStartCb.invoke(wx, wy)
                        } else if (widgetDragging) {
                            val (wx, wy) = toRootOffset(ev)
                            onWidgetDragMove?.invoke(wx, wy)
                        }
                    }
                    return true
                }
                val dx = abs(ev.rawX - downRawX)
                val dy = abs(ev.rawY - downRawY)
                if (dx > cancelSlop || dy > cancelSlop) {
                    removeCallbacks(longPressRunnable)
                    if (dy > dx && dy > touchSlop && hasScrollableChildAt(this, ev.rawX, ev.rawY)) {
                        parent?.requestDisallowInterceptTouchEvent(true)
                    }
                }
                return super.dispatchTouchEvent(ev)
            }

            MotionEvent.ACTION_UP -> {
                removeCallbacks(longPressRunnable)
                if (widgetDragging) {
                    widgetDragging = false
                    longPressTriggered = false
                    onWidgetDragEnd?.invoke(false)
                    return true
                }
                if (longPressTriggered) {
                    longPressTriggered = false
                    val cancelEvent = MotionEvent.obtain(ev).apply {
                        action = MotionEvent.ACTION_CANCEL
                    }
                    super.dispatchTouchEvent(cancelEvent)
                    cancelEvent.recycle()
                    if (onWidgetDragStart != null) {
                        onLongPressWidget?.invoke()
                    }
                    return true
                }
                return super.dispatchTouchEvent(ev)
            }

            MotionEvent.ACTION_CANCEL -> {
                removeCallbacks(longPressRunnable)
                if (widgetDragging) {
                    widgetDragging = false
                    longPressTriggered = false
                    onWidgetDragEnd?.invoke(true)
                    return true
                }
                longPressTriggered = false
                return super.dispatchTouchEvent(ev)
            }
        }
        return super.dispatchTouchEvent(ev)
    }

    override fun cancelLongPress() {
        super.cancelLongPress()
        removeCallbacks(longPressRunnable)
    }

    override fun onWindowFocusChanged(hasWindowFocus: Boolean) {
        super.onWindowFocusChanged(hasWindowFocus)
        if (!hasWindowFocus) {
            removeCallbacks(longPressRunnable)
            if (widgetDragging) {
                widgetDragging = false
                longPressTriggered = false
                onWidgetDragEnd?.invoke(true)
            }
        }
    }

    override fun onDetachedFromWindow() {
        removeCallbacks(longPressRunnable)
        super.onDetachedFromWindow()
    }

    private fun hasScrollableChildAt(view: View, rawX: Float, rawY: Float): Boolean {
        if (!view.isShown) return false
        if (!view.getGlobalVisibleRect(hitRect)) return false
        val rx = rawX.roundToInt()
        val ry = rawY.roundToInt()
        if (!hitRect.contains(rx, ry)) {
            return false
        }

        if (view !== this && isVerticallyScrollable(view)) {
            return true
        }

        if (view is ViewGroup) {
            for (i in view.childCount - 1 downTo 0) {
                if (hasScrollableChildAt(view.getChildAt(i), rawX, rawY)) {
                    return true
                }
            }
        }
        return false
    }

    private fun isVerticallyScrollable(view: View): Boolean {
        if (view.canScrollVertically(1) || view.canScrollVertically(-1)) {
            return true
        }
        return view is AbsListView ||
            view is ScrollView ||
            view.javaClass.name.contains("RecyclerView")
    }
}

/**
 * Container that measures a child [AppWidgetHostView] at expanded virtual bounds and scales
 * it smoothly around its center to fit the physical slot without clipping rounded corners or
 * breaking Android's inverse-transformed touch dispatch.
 */
class ScaledWidgetContainer(context: Context) : FrameLayout(context) {
    var contentScale: Float = 1f
        set(value) {
            val coerced = value.coerceIn(0.4f, 1.0f)
            if (field != coerced) {
                field = coerced
                requestLayout()
            }
        }

    init {
        clipChildren = true
        clipToPadding = false
    }

    override fun onMeasure(widthMeasureSpec: Int, heightMeasureSpec: Int) {
        val slotW = MeasureSpec.getSize(widthMeasureSpec).coerceAtLeast(1)
        val slotH = MeasureSpec.getSize(heightMeasureSpec).coerceAtLeast(1)
        setMeasuredDimension(slotW, slotH)

        val safeScale = contentScale.coerceIn(0.4f, 1.0f)
        val virtualW = (slotW / safeScale).roundToInt().coerceAtLeast(1)
        val virtualH = (slotH / safeScale).roundToInt().coerceAtLeast(1)
        val childWSpec = MeasureSpec.makeMeasureSpec(virtualW, MeasureSpec.EXACTLY)
        val childHSpec = MeasureSpec.makeMeasureSpec(virtualH, MeasureSpec.EXACTLY)

        for (i in 0 until childCount) {
            val child = getChildAt(i)
            if (child.visibility != View.GONE) {
                child.measure(childWSpec, childHSpec)
            }
        }
    }

    override fun onLayout(changed: Boolean, left: Int, top: Int, right: Int, bottom: Int) {
        val slotW = right - left
        val slotH = bottom - top
        val safeScale = contentScale.coerceIn(0.4f, 1.0f)

        for (i in 0 until childCount) {
            val child = getChildAt(i)
            if (child.visibility != View.GONE) {
                val cw = child.measuredWidth
                val ch = child.measuredHeight
                val childLeft = (slotW - cw) / 2
                val childTop = (slotH - ch) / 2
                child.layout(childLeft, childTop, childLeft + cw, childTop + ch)
                child.pivotX = cw / 2f
                child.pivotY = ch / 2f
                child.scaleX = safeScale
                child.scaleY = safeScale
            }
        }
    }
}
