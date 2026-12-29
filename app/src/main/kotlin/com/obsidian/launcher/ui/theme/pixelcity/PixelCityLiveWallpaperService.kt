package com.obsidian.launcher.ui.theme.pixelcity

import android.app.WallpaperManager
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.SharedPreferences
import android.graphics.Bitmap
import android.graphics.Paint
import android.graphics.Rect
import android.os.Handler
import android.os.Looper
import android.service.wallpaper.WallpaperService
import android.view.SurfaceHolder
import java.util.Calendar
import kotlin.math.max
import kotlin.math.roundToInt

/**
 * Built-in **Nocturne 8-Bit · Distant City** Live Wallpaper Service (Option B).
 *
 * - Renders the edge-to-edge distant pixel metropolis with pure starry upper sky behind ColorOS's
 *   Lock Screen clock & notifications, multi-height clouds, cloud-anchored rain/snow, and lightning.
 * - Live-syncs with Launcher Settings (`obsidian_settings`) and `PixelCityAtmosphereStore`.
 * - Runs at 10 FPS **strictly while `visible == true`** (0% battery when screen is off or in apps).
 */
class PixelCityLiveWallpaperService : WallpaperService() {

    override fun onCreateEngine(): Engine = DistantCityEngine()

    private inner class DistantCityEngine : Engine() {
        private val handler = Handler(Looper.getMainLooper())
        private val engine = PixelCityDistantEngine()
        private val pixels = IntArray(PixelCityDistantEngine.W * PixelCityDistantEngine.H)
        private val bitmap = Bitmap.createBitmap(
            PixelCityDistantEngine.W,
            PixelCityDistantEngine.H,
            Bitmap.Config.ARGB_8888
        )
        private val paint = Paint().apply {
            isFilterBitmap = false
            isAntiAlias = false
            isDither = false
        }
        private val srcRect = Rect(0, 0, PixelCityDistantEngine.W, PixelCityDistantEngine.H)
        private val dstRect = Rect()

        private var visible = false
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

        private val frameRunnable = object : Runnable {
            override fun run() {
                if (!visible) return
                engine.advanceTick()
                drawFrame()
                handler.postDelayed(this, FRAME_INTERVAL_MS)
            }
        }

        override fun onCreate(surfaceHolder: SurfaceHolder?) {
            super.onCreate(surfaceHolder)
            PixelCityAtmosphereStore.ensureLoaded(applicationContext)
            prefs = applicationContext.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE).also {
                it.registerOnSharedPreferenceChangeListener(prefListener)
            }
            loadPrefs()
        }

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
                handler.postDelayed(frameRunnable, FRAME_INTERVAL_MS)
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
            prefs?.unregisterOnSharedPreferenceChangeListener(prefListener)
            bitmap.recycle()
            super.onDestroy()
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

                val cal = Calendar.getInstance()
                val minuteOfDay = cal.get(Calendar.HOUR_OF_DAY) * 60 + cal.get(Calendar.MINUTE)
                val month1Based = cal.get(Calendar.MONTH) + 1
                val dayOfMonth = cal.get(Calendar.DAY_OF_MONTH)
                val atmosphere = PixelCityAtmosphereStore.state.value

                val effectiveTime = timeSetting.resolveEffective(
                    minuteOfDay = minuteOfDay,
                    sunriseMin = atmosphere?.sunriseMin,
                    sunsetMin = atmosphere?.sunsetMin
                )
                val effectiveWeather = weatherSetting.resolveEffective(atmosphere?.weather)
                val effectiveHoliday = holidaySetting.resolveEffective(month1Based, dayOfMonth)
                val moonPhase = PixelCityEngine.computeMoonPhase(System.currentTimeMillis())
                val southernHemisphere = (atmosphere?.latitude ?: 0.0) < 0.0
                val celestialProgress = timeSetting.computeCelestialProgress(
                    minuteOfDay = minuteOfDay,
                    sunriseMin = atmosphere?.sunriseMin,
                    sunsetMin = atmosphere?.sunsetMin
                )

                engine.renderFrame(
                    out = pixels,
                    time = effectiveTime,
                    weather = effectiveWeather,
                    holiday = effectiveHoliday,
                    moonPhase = moonPhase,
                    southernHemisphere = southernHemisphere,
                    celestialProgress = celestialProgress
                )
                bitmap.setPixels(
                    pixels,
                    0,
                    PixelCityDistantEngine.W,
                    0,
                    0,
                    PixelCityDistantEngine.W,
                    PixelCityDistantEngine.H
                )

                val scale = max(cw / PixelCityDistantEngine.W, ch / PixelCityDistantEngine.H)
                val dstW = (PixelCityDistantEngine.W * scale).roundToInt()
                val dstH = (PixelCityDistantEngine.H * scale).roundToInt()
                val dstX = ((cw - dstW) * 0.5f).roundToInt()
                val dstY = (ch - dstH).roundToInt()
                dstRect.set(dstX, dstY, dstX + dstW, dstY + dstH)
                canvas.drawBitmap(bitmap, srcRect, dstRect, paint)
            } finally {
                runCatching { holder.unlockCanvasAndPost(canvas) }
            }
        }
    }

    companion object {
        private const val FRAME_INTERVAL_MS = 100L // 10 FPS strictly while visible
        private const val PREFS_NAME = "obsidian_settings"
        private const val KEY_TIME = "theme_pixel_time"
        private const val KEY_WEATHER = "theme_pixel_weather"
        private const val KEY_HOLIDAY = "theme_pixel_holiday"

        fun isActiveLiveWallpaper(context: Context): Boolean {
            return runCatching {
                val info = WallpaperManager.getInstance(context).wallpaperInfo ?: return@runCatching false
                info.component == ComponentName(context, PixelCityLiveWallpaperService::class.java)
            }.getOrDefault(false)
        }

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
