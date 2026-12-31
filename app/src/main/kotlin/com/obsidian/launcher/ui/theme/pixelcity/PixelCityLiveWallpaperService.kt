package com.obsidian.launcher.ui.theme.pixelcity

import android.app.KeyguardManager
import android.app.WallpaperColors
import android.app.WallpaperManager
import android.content.BroadcastReceiver
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.SharedPreferences
import android.graphics.Bitmap
import android.graphics.Color
import android.graphics.Paint
import android.graphics.Rect
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.service.wallpaper.WallpaperService
import android.view.SurfaceHolder
import androidx.core.content.ContextCompat
import java.util.Calendar
import kotlin.math.max
import kotlin.math.pow
import kotlin.math.roundToInt

internal enum class PixelCityWallpaperMode {
    HOME,
    DISTANT
}

/**
 * Pure routing rule for which skyline engine renders on the system wallpaper surface:
 * - Preview picker always showcases the vibrant full close-up city ([HOME]).
 * - Lock-only binding renders the calm starry distant vista ([DISTANT]).
 * - Home-only binding renders the close-up city for Home & Recents ([HOME]).
 * - Combined Home + Lock (or legacy `0` flags) switches dynamically with keyguard state.
 */
internal fun resolveWallpaperRenderMode(
    isPreview: Boolean,
    wallpaperFlags: Int,
    isKeyguardLocked: Boolean
): PixelCityWallpaperMode = when {
    isPreview -> PixelCityWallpaperMode.HOME
    wallpaperFlags == WallpaperManager.FLAG_LOCK -> PixelCityWallpaperMode.DISTANT
    wallpaperFlags == WallpaperManager.FLAG_SYSTEM -> PixelCityWallpaperMode.HOME
    isKeyguardLocked -> PixelCityWallpaperMode.DISTANT
    else -> PixelCityWallpaperMode.HOME
}

/**
 * Unified lock-aware **Nocturne 8-Bit · Live City** System Wallpaper Service.
 *
 * - **Locked (`KeyguardManager.isKeyguardLocked`):** renders the quiet edge-to-edge distant pixel
 *   metropolis (`PixelCityDistantEngine`) so ColorOS Lock Screen clock & notifications stay clean.
 * - **Unlocked (Home, Recents & App Transitions):** switches seamlessly to the full close-up
 *   `PixelCityEngine` skyline with an ease-out `0.86f -> 1.0f` zoom-in on unlock.
 * - Shares ONE `195×422` pixel buffer & bitmap, live-syncs with `obsidian_settings` and
 *   `PixelCityAtmosphereStore`, and runs **strictly while `visible == true`** (0% idle battery).
 */
class PixelCityLiveWallpaperService : WallpaperService() {

    override fun onCreateEngine(): Engine = PixelCityEngineWrapper()

    private inner class PixelCityEngineWrapper : Engine() {
        private val handler = Handler(Looper.getMainLooper())
        private val homeEngine by lazy { PixelCityEngine() }
        private val distantEngine by lazy { PixelCityDistantEngine() }
        private val pixels = IntArray(PixelCityEngine.W * PixelCityEngine.H)
        private val bitmap = Bitmap.createBitmap(
            PixelCityEngine.W,
            PixelCityEngine.H,
            Bitmap.Config.ARGB_8888
        )
        private val paint = Paint().apply {
            isFilterBitmap = false
            isAntiAlias = false
            isDither = false
        }
        private val srcRect = Rect(0, 0, PixelCityEngine.W, PixelCityEngine.H)
        private val dstRect = Rect()

        private var visible = false
        private var currentWallpaperFlags = 0
        private var lastRenderedMode: PixelCityWallpaperMode? = null
        private var wasLocked = false
        private var unlockZoomStartMs = 0L

        private var prefs: SharedPreferences? = null
        private var timeSetting = PixelCityTimeOfDay.AUTO
        private var weatherSetting = PixelCityWeather.AUTO
        private var holidaySetting = PixelCityHoliday.AUTO

        private val prefListener = SharedPreferences.OnSharedPreferenceChangeListener { _, key ->
            if (key == KEY_TIME || key == KEY_WEATHER || key == KEY_HOLIDAY) {
                loadPrefs()
                if (visible) drawFrame()
            }
        }

        private val screenReceiver = object : BroadcastReceiver() {
            override fun onReceive(context: Context?, intent: Intent?) {
                when (intent?.action) {
                    Intent.ACTION_SCREEN_OFF -> {
                        wasLocked = true
                        unlockZoomStartMs = 0L
                        handler.removeCallbacks(frameRunnable)
                    }
                    Intent.ACTION_SCREEN_ON -> {
                        val locked = isKeyguardLocked()
                        if (locked) {
                            wasLocked = true
                            unlockZoomStartMs = 0L
                        }
                        if (visible) {
                            drawFrame()
                            scheduleNextFrame()
                        }
                    }
                    Intent.ACTION_USER_PRESENT -> {
                        if (wasLocked) {
                            wasLocked = false
                            unlockZoomStartMs = SystemClock.uptimeMillis()
                        }
                        if (visible) {
                            drawFrame()
                            scheduleNextFrame()
                        }
                    }
                }
            }
        }

        private val frameRunnable = object : Runnable {
            override fun run() {
                if (!visible) return
                when (activeMode()) {
                    PixelCityWallpaperMode.HOME -> homeEngine.advanceTick()
                    PixelCityWallpaperMode.DISTANT -> distantEngine.advanceTick()
                }
                drawFrame()
                scheduleNextFrame()
            }
        }

        override fun onCreate(surfaceHolder: SurfaceHolder?) {
            super.onCreate(surfaceHolder)
            currentWallpaperFlags = wallpaperFlags
            wasLocked = isKeyguardLocked()
            PixelCityAtmosphereStore.ensureLoaded(applicationContext)
            prefs = applicationContext.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE).also {
                it.registerOnSharedPreferenceChangeListener(prefListener)
            }
            loadPrefs()
            ContextCompat.registerReceiver(
                applicationContext,
                screenReceiver,
                IntentFilter().apply {
                    addAction(Intent.ACTION_SCREEN_OFF)
                    addAction(Intent.ACTION_SCREEN_ON)
                    addAction(Intent.ACTION_USER_PRESENT)
                },
                ContextCompat.RECEIVER_NOT_EXPORTED
            )
        }

        override fun onWallpaperFlagsChanged(which: Int) {
            super.onWallpaperFlagsChanged(which)
            currentWallpaperFlags = which
            if (visible) {
                drawFrame()
                scheduleNextFrame()
            }
        }

        override fun onComputeColors(): WallpaperColors = WallpaperColors(
            Color.valueOf(0xFF0B1226.toInt()),
            Color.valueOf(0xFFF2BA5A.toInt()),
            Color.valueOf(0xFF182442.toInt())
        )

        override fun onSurfaceChanged(holder: SurfaceHolder?, format: Int, width: Int, height: Int) {
            super.onSurfaceChanged(holder, format, width, height)
            drawFrame()
        }

        override fun onVisibilityChanged(visible: Boolean) {
            this.visible = visible
            handler.removeCallbacks(frameRunnable)
            if (visible) {
                loadPrefs()
                drawFrame()
                scheduleNextFrame()
            }
        }

        override fun onSurfaceDestroyed(holder: SurfaceHolder?) {
            visible = false
            handler.removeCallbacks(frameRunnable)
            super.onSurfaceDestroyed(holder)
        }

        override fun onDestroy() {
            visible = false
            handler.removeCallbacks(frameRunnable)
            runCatching { applicationContext.unregisterReceiver(screenReceiver) }
            prefs?.unregisterOnSharedPreferenceChangeListener(prefListener)
            bitmap.recycle()
            super.onDestroy()
        }

        private fun isKeyguardLocked(): Boolean =
            applicationContext.getSystemService(KeyguardManager::class.java)?.isKeyguardLocked == true

        private fun activeMode(locked: Boolean = isKeyguardLocked()): PixelCityWallpaperMode =
            resolveWallpaperRenderMode(
                isPreview = isPreview,
                wallpaperFlags = currentWallpaperFlags,
                isKeyguardLocked = locked
            )

        private fun isZoomAnimating(): Boolean {
            if (unlockZoomStartMs <= 0L) return false
            val elapsed = SystemClock.uptimeMillis() - unlockZoomStartMs
            return if (elapsed in 0L until UNLOCK_ZOOM_DURATION_MS) {
                true
            } else {
                unlockZoomStartMs = 0L
                false
            }
        }

        private fun scheduleNextFrame() {
            handler.removeCallbacks(frameRunnable)
            if (!visible) return
            val delayMs = when {
                isZoomAnimating() -> UNLOCK_ZOOM_FRAME_MS
                lastRenderedMode == PixelCityWallpaperMode.DISTANT -> DISTANT_FRAME_INTERVAL_MS
                else -> HOME_FRAME_INTERVAL_MS
            }
            handler.postDelayed(frameRunnable, delayMs)
        }

        private fun loadPrefs() {
            val sp = prefs ?: return
            timeSetting = PixelCityTimeOfDay.fromId(sp.getString(KEY_TIME, PixelCityTimeOfDay.AUTO.id))
            weatherSetting = PixelCityWeather.fromId(sp.getString(KEY_WEATHER, PixelCityWeather.AUTO.id))
            holidaySetting = PixelCityHoliday.fromId(sp.getString(KEY_HOLIDAY, PixelCityHoliday.AUTO.id))
        }

        private fun drawFrame() {
            val holder = surfaceHolder ?: return
            val canvas = runCatching { holder.lockCanvas() }.getOrNull() ?: return
            try {
                val cw = canvas.width.toFloat()
                val ch = canvas.height.toFloat()
                if (cw <= 1f || ch <= 1f) return

                val locked = isKeyguardLocked()
                if (locked) {
                    wasLocked = true
                    unlockZoomStartMs = 0L
                } else if (wasLocked) {
                    // Catch unlock transitions even when onVisibilityChanged arrives ahead of ACTION_USER_PRESENT.
                    wasLocked = false
                    unlockZoomStartMs = SystemClock.uptimeMillis()
                }

                val mode = activeMode(locked)
                lastRenderedMode = mode

                val cal = Calendar.getInstance()
                val minuteOfDay = cal.get(Calendar.HOUR_OF_DAY) * 60 + cal.get(Calendar.MINUTE)
                val year = cal.get(Calendar.YEAR)
                val month1Based = cal.get(Calendar.MONTH) + 1
                val dayOfMonth = cal.get(Calendar.DAY_OF_MONTH)
                val atmosphere = PixelCityAtmosphereStore.state.value

                val effectiveTime = timeSetting.resolveEffective(
                    minuteOfDay = minuteOfDay,
                    sunriseMin = atmosphere?.sunriseMin,
                    sunsetMin = atmosphere?.sunsetMin
                )
                val effectiveWeather = weatherSetting.resolveEffective(atmosphere?.weather)
                val effectiveHoliday = holidaySetting.resolveEffective(month1Based, dayOfMonth, year)
                val moonPhase = PixelCityEngine.computeMoonPhase(System.currentTimeMillis())
                val southernHemisphere = (atmosphere?.latitude ?: 0.0) < 0.0
                val celestialProgress = timeSetting.computeCelestialProgress(
                    minuteOfDay = minuteOfDay,
                    sunriseMin = atmosphere?.sunriseMin,
                    sunsetMin = atmosphere?.sunsetMin
                )

                when (mode) {
                    PixelCityWallpaperMode.HOME -> {
                        val showSanta = holidaySetting.shouldShowSanta(month1Based, dayOfMonth)
                        homeEngine.setEffectiveTime(effectiveTime)
                        homeEngine.renderFrame(
                            outPixels = pixels,
                            weather = effectiveWeather,
                            holiday = effectiveHoliday,
                            showSanta = showSanta,
                            celestialProgress = celestialProgress,
                            minuteOfDay = minuteOfDay,
                            moonPhase = moonPhase,
                            southernHemisphere = southernHemisphere
                        )
                    }
                    PixelCityWallpaperMode.DISTANT -> {
                        distantEngine.renderFrame(
                            out = pixels,
                            time = effectiveTime,
                            weather = effectiveWeather,
                            holiday = effectiveHoliday,
                            moonPhase = moonPhase,
                            southernHemisphere = southernHemisphere,
                            celestialProgress = celestialProgress
                        )
                    }
                }

                bitmap.setPixels(pixels, 0, PixelCityEngine.W, 0, 0, PixelCityEngine.W, PixelCityEngine.H)

                val scale = max(cw / PixelCityEngine.W, ch / PixelCityEngine.H)
                val dstW = (PixelCityEngine.W * scale).roundToInt()
                val dstH = (PixelCityEngine.H * scale).roundToInt()
                val dstX = ((cw - dstW) * 0.5f).roundToInt()
                val dstY = (ch - dstH).roundToInt()
                dstRect.set(dstX, dstY, dstX + dstW, dstY + dstH)

                val zoomRaw = if (mode == PixelCityWallpaperMode.HOME && unlockZoomStartMs > 0L) {
                    val elapsed = (SystemClock.uptimeMillis() - unlockZoomStartMs).coerceAtLeast(0L)
                    if (elapsed < UNLOCK_ZOOM_DURATION_MS) {
                        val t = elapsed.toFloat() / UNLOCK_ZOOM_DURATION_MS.toFloat()
                        val eased = 1f - (1f - t).pow(3)
                        0.86f + 0.14f * eased
                    } else {
                        unlockZoomStartMs = 0L
                        1f
                    }
                } else {
                    1f
                }

                if (zoomRaw < 0.999f) {
                    canvas.drawColor(0xFF050814.toInt())
                    canvas.save()
                    canvas.scale(zoomRaw, zoomRaw, cw * 0.5f, ch * 0.48f)
                    canvas.drawBitmap(bitmap, srcRect, dstRect, paint)
                    canvas.restore()
                } else {
                    canvas.drawBitmap(bitmap, srcRect, dstRect, paint)
                }
            } finally {
                runCatching { holder.unlockCanvasAndPost(canvas) }
            }
        }
    }

    companion object {
        private const val HOME_FRAME_INTERVAL_MS = 125L // 8 FPS strictly while visible
        private const val DISTANT_FRAME_INTERVAL_MS = 100L // 10 FPS strictly while visible
        private const val UNLOCK_ZOOM_DURATION_MS = 520L
        private const val UNLOCK_ZOOM_FRAME_MS = 16L
        private const val PREFS_NAME = "obsidian_settings"
        private const val KEY_TIME = "theme_pixel_time"
        private const val KEY_WEATHER = "theme_pixel_weather"
        private const val KEY_HOLIDAY = "theme_pixel_holiday"

        fun isActiveHomeLiveWallpaper(context: Context): Boolean {
            return runCatching {
                val wm = WallpaperManager.getInstance(context)
                val info = wm.getWallpaperInfo(WallpaperManager.FLAG_SYSTEM) ?: wm.wallpaperInfo ?: return@runCatching false
                info.component == ComponentName(context, PixelCityLiveWallpaperService::class.java)
            }.getOrDefault(false)
        }

        fun isActiveLockLiveWallpaper(context: Context): Boolean {
            return runCatching {
                val wm = WallpaperManager.getInstance(context)
                val lockInfo = wm.getWallpaperInfo(WallpaperManager.FLAG_LOCK)
                val target = ComponentName(context, PixelCityLiveWallpaperService::class.java)
                if (lockInfo != null) {
                    lockInfo.component == target
                } else {
                    // Android mirrors the system/home live wallpaper onto Lock when applied to both.
                    isActiveHomeLiveWallpaper(context)
                }
            }.getOrDefault(false)
        }

        fun isActiveLiveWallpaper(context: Context): Boolean =
            isActiveHomeLiveWallpaper(context) || isActiveLockLiveWallpaper(context)

        fun openLiveWallpaperPicker(context: Context): Boolean {
            val component = ComponentName(context, PixelCityLiveWallpaperService::class.java)
            val direct = Intent(WallpaperManager.ACTION_CHANGE_LIVE_WALLPAPER).apply {
                putExtra(WallpaperManager.EXTRA_LIVE_WALLPAPER_COMPONENT, component)
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            if (runCatching { context.startActivity(direct) }.isSuccess) return true
            val chooser = Intent(WallpaperManager.ACTION_LIVE_WALLPAPER_CHOOSER).apply {
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            return runCatching { context.startActivity(chooser) }.isSuccess
        }
    }
}
