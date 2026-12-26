package com.obsidian.launcher.ui.theme.pixelcity

import android.Manifest
import android.annotation.SuppressLint
import android.content.Context
import android.content.pm.PackageManager
import android.location.Location
import android.location.LocationManager
import android.os.CancellationSignal
import android.util.Log
import androidx.compose.runtime.Immutable
import androidx.core.content.ContextCompat
import java.net.HttpURLConnection
import java.net.URL
import java.util.Locale
import java.util.concurrent.atomic.AtomicBoolean
import kotlin.coroutines.resume
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.suspendCancellableCoroutine
import kotlinx.coroutines.withContext
import kotlinx.coroutines.withTimeoutOrNull
import org.json.JSONObject

@Immutable
data class PixelCityLiveAtmosphere(
    val weather: PixelCityWeather,
    val temperatureC: Int?,
    val sunriseMin: Int,
    val sunsetMin: Int,
    val fetchedAtMs: Long,
    val latitude: Double? = null
)

/**
 * Lightweight, zero-key location-synced sunrise/sunset & Open-Meteo weather store for
 * Nocturne 8-Bit. Hydrates instantly from SharedPreferences and refreshes at most every
 * 30 minutes on Dispatchers.IO when approximate location permission is granted.
 */
object PixelCityAtmosphereStore {
    private const val TAG = "PixelCityAtmosphere"
    private const val PREFS_NAME = "pixel_city_atmosphere"
    private const val TTL_MS = 30L * 60L * 1000L
    private const val DEFAULT_SUNRISE_MIN = 6 * 60 + 30
    private const val DEFAULT_SUNSET_MIN = 18 * 60 + 15

    private val _state = MutableStateFlow<PixelCityLiveAtmosphere?>(null)
    val state: StateFlow<PixelCityLiveAtmosphere?> = _state.asStateFlow()

    private val loaded = AtomicBoolean(false)
    private val inFlight = AtomicBoolean(false)

    fun ensureLoaded(context: Context) {
        if (!loaded.compareAndSet(false, true)) return
        val prefs = context.applicationContext.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val fetchedAt = prefs.getLong("fetched_at_ms", 0L)
        if (fetchedAt <= 0L) return
        val weatherId = prefs.getString("weather_id", null)
        val hasTemp = prefs.getBoolean("has_temp", false)
        val tempC = if (hasTemp) prefs.getInt("temp_c", 0) else null
        val sunrise = prefs.getInt("sunrise_min", DEFAULT_SUNRISE_MIN).coerceIn(0, 1439)
        val sunset = prefs.getInt("sunset_min", DEFAULT_SUNSET_MIN).coerceIn(0, 1439)
        val lat = if (prefs.getBoolean("has_lat", false)) prefs.getFloat("lat_deg", 0f).toDouble() else null
        _state.value = PixelCityLiveAtmosphere(
            weather = PixelCityWeather.fromId(weatherId).takeUnless { it == PixelCityWeather.AUTO }
                ?: PixelCityWeather.CLEAR,
            temperatureC = tempC,
            sunriseMin = sunrise,
            sunsetMin = sunset,
            fetchedAtMs = fetchedAt,
            latitude = lat
        )
    }

    fun hasLocationPermission(context: Context): Boolean {
        val coarse = ContextCompat.checkSelfPermission(
            context,
            Manifest.permission.ACCESS_COARSE_LOCATION
        ) == PackageManager.PERMISSION_GRANTED
        val fine = ContextCompat.checkSelfPermission(
            context,
            Manifest.permission.ACCESS_FINE_LOCATION
        ) == PackageManager.PERMISSION_GRANTED
        return coarse || fine
    }

    fun mapWmoWeatherCode(code: Int): PixelCityWeather = when (code) {
        0, 1 -> PixelCityWeather.CLEAR
        2, 3, 45, 48 -> PixelCityWeather.CLOUDY
        in 51..67, in 80..82 -> PixelCityWeather.RAIN
        in 71..77, 85, 86 -> PixelCityWeather.SNOW
        95, 96, 99 -> PixelCityWeather.STORM
        else -> PixelCityWeather.CLEAR
    }

    fun parseIsoMinutesOfDay(iso: String?): Int? {
        if (iso.isNullOrBlank()) return null
        val tIdx = iso.indexOf('T')
        val timePart = if (tIdx >= 0) iso.substring(tIdx + 1) else iso
        val parts = timePart.split(':')
        if (parts.size < 2) return null
        val hh = parts[0].toIntOrNull() ?: return null
        val mm = parts[1].take(2).toIntOrNull() ?: return null
        if (hh !in 0..23 || mm !in 0..59) return null
        return hh * 60 + mm
    }

    fun formatMinutes12h(minOfDay: Int): String {
        val m = ((minOfDay % 1440) + 1440) % 1440
        val h24 = m / 60
        val mm = m % 60
        val amPm = if (h24 < 12) "AM" else "PM"
        val h12 = when {
            h24 == 0 -> 12
            h24 > 12 -> h24 - 12
            else -> h24
        }
        return String.format(Locale.US, "%d:%02d %s", h12, mm, amPm)
    }

    suspend fun refreshIfStale(context: Context, force: Boolean = false): Boolean {
        val appContext = context.applicationContext
        ensureLoaded(appContext)
        if (!hasLocationPermission(appContext)) return false

        val now = System.currentTimeMillis()
        val current = _state.value
        if (!force && current != null && (now - current.fetchedAtMs) in 0 until TTL_MS) {
            return true
        }
        if (!inFlight.compareAndSet(false, true)) return false

        return try {
            withContext(Dispatchers.IO) {
                val loc = resolveBestLocation(appContext) ?: return@withContext false
                val fresh = fetchOpenMeteo(loc.latitude, loc.longitude, System.currentTimeMillis())
                    ?: return@withContext false
                save(appContext, fresh)
                _state.value = fresh
                true
            }
        } catch (t: Throwable) {
            Log.w(TAG, "Atmosphere refresh failed", t)
            false
        } finally {
            inFlight.set(false)
        }
    }

    private fun save(context: Context, data: PixelCityLiveAtmosphere) {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        prefs.edit()
            .putString("weather_id", data.weather.id)
            .putBoolean("has_temp", data.temperatureC != null)
            .putInt("temp_c", data.temperatureC ?: 0)
            .putInt("sunrise_min", data.sunriseMin)
            .putInt("sunset_min", data.sunsetMin)
            .putLong("fetched_at_ms", data.fetchedAtMs)
            .putBoolean("has_lat", data.latitude != null)
            .putFloat("lat_deg", data.latitude?.toFloat() ?: 0f)
            .apply()
    }

    @SuppressLint("MissingPermission")
    private suspend fun resolveBestLocation(context: Context): Location? {
        val lm = context.getSystemService(LocationManager::class.java) ?: return null
        val providers = buildList {
            if (lm.allProviders.contains(LocationManager.FUSED_PROVIDER)) {
                add(LocationManager.FUSED_PROVIDER)
            }
            add(LocationManager.NETWORK_PROVIDER)
            add(LocationManager.GPS_PROVIDER)
            add(LocationManager.PASSIVE_PROVIDER)
        }
        var best: Location? = null
        for (provider in providers) {
            val loc = runCatching { lm.getLastKnownLocation(provider) }.getOrNull() ?: continue
            if (best == null || loc.time > best.time) {
                best = loc
            }
        }
        if (best != null) return best

        val fallbackProvider = if (lm.allProviders.contains(LocationManager.FUSED_PROVIDER)) {
            LocationManager.FUSED_PROVIDER
        } else {
            LocationManager.NETWORK_PROVIDER
        }
        return withTimeoutOrNull(6_000L) {
            suspendCancellableCoroutine { cont ->
                val signal = CancellationSignal()
                cont.invokeOnCancellation { signal.cancel() }
                runCatching {
                    lm.getCurrentLocation(
                        fallbackProvider,
                        signal,
                        ContextCompat.getMainExecutor(context)
                    ) { location ->
                        if (cont.isActive) cont.resume(location)
                    }
                }.onFailure {
                    if (cont.isActive) cont.resume(null)
                }
            }
        }
    }

    private fun fetchOpenMeteo(lat: Double, lon: Double, nowMs: Long): PixelCityLiveAtmosphere? {
        val urlStr = String.format(
            Locale.US,
            "https://api.open-meteo.com/v1/forecast?latitude=%.4f&longitude=%.4f&current=weather_code,temperature_2m&daily=sunrise,sunset&timezone=auto&forecast_days=1",
            lat,
            lon
        )
        var conn: HttpURLConnection? = null
        return try {
            conn = (URL(urlStr).openConnection() as HttpURLConnection).apply {
                connectTimeout = 6_000
                readTimeout = 6_000
                requestMethod = "GET"
            }
            if (conn.responseCode !in 200..299) {
                Log.w(TAG, "Open-Meteo HTTP ${conn.responseCode}")
                return null
            }
            val body = conn.inputStream.bufferedReader(Charsets.UTF_8).use { it.readText() }
            val json = JSONObject(body)
            val current = json.optJSONObject("current") ?: return null
            val wmo = current.optInt("weather_code", 0)
            val tempC = if (current.has("temperature_2m") && !current.isNull("temperature_2m")) {
                Math.round(current.optDouble("temperature_2m")).toInt()
            } else {
                null
            }
            val daily = json.optJSONObject("daily")
            val sunriseIso = daily?.optJSONArray("sunrise")?.optString(0)
            val sunsetIso = daily?.optJSONArray("sunset")?.optString(0)
            val sunriseMin = parseIsoMinutesOfDay(sunriseIso) ?: DEFAULT_SUNRISE_MIN
            val sunsetMin = parseIsoMinutesOfDay(sunsetIso) ?: DEFAULT_SUNSET_MIN
            PixelCityLiveAtmosphere(
                weather = mapWmoWeatherCode(wmo),
                temperatureC = tempC,
                sunriseMin = sunriseMin,
                sunsetMin = sunsetMin,
                fetchedAtMs = nowMs,
                latitude = lat
            )
        } finally {
            conn?.disconnect()
        }
    }
}
