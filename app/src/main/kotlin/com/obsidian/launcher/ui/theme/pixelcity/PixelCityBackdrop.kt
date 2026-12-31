package com.obsidian.launcher.ui.theme.pixelcity

import android.graphics.Bitmap
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.scale
import androidx.compose.ui.graphics.FilterQuality
import com.obsidian.launcher.core.todo.TodoHomeTask
import com.obsidian.launcher.ui.theme.easeOutCubic
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.IntSize
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.compose.LocalLifecycleOwner
import java.util.Calendar
import kotlinx.coroutines.delay
import kotlin.math.max
import kotlin.math.roundToInt
import kotlin.math.sin

class PixelCityMotionState {
    /** Universal convention: `1f` = IDLE (rest, 0 GPU cost), `0f` = ARMED (Frame 0), `0f->1f` = PLAYING. */
    val unlockWakeProgress = mutableFloatStateOf(1f)
    /** Draw-phase veil opacity applied over skyline + blimps on shelf-heavy Pages 1 & 2. */
    val upperSkyDimAlpha = mutableFloatStateOf(0f)
    /** Shared blimp fleet inputs synced from HomeWorkspaceScreen / ObsidianTodoBridge. */
    val blimpTasks = mutableStateOf<List<TodoHomeTask>>(emptyList())
    val showBlimps = mutableStateOf(true)
    val blimpDeflateRequest = mutableStateOf<Pair<String, Long>?>(null)
    @Volatile
    var hitTestBlimp: ((rootPos: Offset) -> TodoHomeTask?)? = null

    private var deflateNonce = 0L

    fun requestBlimpDeflate(taskId: String) {
        deflateNonce++
        blimpDeflateRequest.value = taskId to deflateNonce
    }

    fun clearBlimpDeflateRequest(nonce: Long) {
        if (blimpDeflateRequest.value?.second == nonce) {
            blimpDeflateRequest.value = null
        }
    }
}

val LocalPixelCityMotion = staticCompositionLocalOf<PixelCityMotionState?> { null }

internal data class PixelCityWakeSample(
    val eased: Float,
    val rawLocal: Float
)

internal fun samplePixelCityWake(raw: Float, start: Float, span: Float = 0.26f): PixelCityWakeSample {
    val p = ((raw - start) / span).coerceIn(0f, 1f)
    return PixelCityWakeSample(eased = easeOutCubic(p), rawLocal = p)
}

private val BAYER4 = intArrayOf(
    0, 8, 2, 10,
    12, 4, 14, 6,
    3, 11, 1, 9,
    15, 7, 13, 5
)

@Immutable
data class PixelCityRuntimeState(
    val timeMode: PixelCityTimeOfDay = PixelCityTimeOfDay.AUTO,
    val weather: PixelCityWeather = PixelCityWeather.AUTO,
    val holidayMode: PixelCityHoliday = PixelCityHoliday.AUTO,
    val isPaused: Boolean = false,
    val isHomeLiveWallpaperActive: Boolean = false
)

val LocalPixelCityRuntimeState = staticCompositionLocalOf { PixelCityRuntimeState() }

/**
 * Full-bleed live 8 FPS indexed palette-cycling pixel skyline backdrop rendered strictly
 * via [FilterQuality.None]. Pauses immediately when lifecycle != RESUMED or covered by
 * Drawer/Sidebar/Settings so 1 Hz LTPO idle power stays untouched.
 */
@Composable
fun PixelCityBackdrop(modifier: Modifier = Modifier) {
    val runtime = LocalPixelCityRuntimeState.current
    val context = LocalContext.current
    val lifecycleOwner = LocalLifecycleOwner.current
    var isResumed by remember { mutableStateOf(lifecycleOwner.lifecycle.currentState.isAtLeast(Lifecycle.State.RESUMED)) }

    LaunchedEffect(Unit) {
        PixelCityAtmosphereStore.ensureLoaded(context)
    }
    val atmosphere by PixelCityAtmosphereStore.state.collectAsState()

    LaunchedEffect(isResumed, runtime.timeMode, runtime.weather) {
        if (isResumed && (runtime.timeMode == PixelCityTimeOfDay.AUTO || runtime.weather == PixelCityWeather.AUTO)) {
            PixelCityAtmosphereStore.refreshIfStale(context)
        }
    }

    DisposableEffect(lifecycleOwner) {
        val observer = LifecycleEventObserver { _, event ->
            when (event) {
                Lifecycle.Event.ON_RESUME -> isResumed = true
                Lifecycle.Event.ON_PAUSE, Lifecycle.Event.ON_STOP -> isResumed = false
                else -> Unit
            }
        }
        lifecycleOwner.lifecycle.addObserver(observer)
        onDispose { lifecycleOwner.lifecycle.removeObserver(observer) }
    }

    val engine = remember { PixelCityEngine() }
    val pixels = remember { IntArray(PixelCityEngine.W * PixelCityEngine.H) }
    val bitmap = remember {
        Bitmap.createBitmap(PixelCityEngine.W, PixelCityEngine.H, Bitmap.Config.ARGB_8888)
    }
    var frameSeq by remember { mutableIntStateOf(0) }
    var effectiveTimeState by remember { mutableStateOf(PixelCityTimeOfDay.NIGHT) }
    var effectiveWeatherState by remember { mutableStateOf(PixelCityWeather.CLEAR) }

    fun syncAndBlit() {
        val cal = Calendar.getInstance()
        val minuteOfDay = cal.get(Calendar.HOUR_OF_DAY) * 60 + cal.get(Calendar.MINUTE)
        val year = cal.get(Calendar.YEAR)
        val month1Based = cal.get(Calendar.MONTH) + 1
        val dayOfMonth = cal.get(Calendar.DAY_OF_MONTH)
        val effectiveTime = runtime.timeMode.resolveEffective(
            minuteOfDay = minuteOfDay,
            sunriseMin = atmosphere?.sunriseMin,
            sunsetMin = atmosphere?.sunsetMin
        )
        val effectiveWeather = runtime.weather.resolveEffective(atmosphere?.weather)
        if (effectiveTimeState != effectiveTime) effectiveTimeState = effectiveTime
        if (effectiveWeatherState != effectiveWeather) effectiveWeatherState = effectiveWeather
        engine.setEffectiveTime(effectiveTime)
        val effectiveHoliday = runtime.holidayMode.resolveEffective(month1Based, dayOfMonth, year)
        val showSanta = runtime.holidayMode.shouldShowSanta(month1Based, dayOfMonth)
        val celestialProgress = runtime.timeMode.computeCelestialProgress(
            minuteOfDay = minuteOfDay,
            sunriseMin = atmosphere?.sunriseMin,
            sunsetMin = atmosphere?.sunsetMin
        )
        val moonPhase = PixelCityEngine.computeMoonPhase(System.currentTimeMillis())
        val southernHemisphere = (atmosphere?.latitude ?: 0.0) < 0.0
        engine.renderFrame(
            outPixels = pixels,
            weather = effectiveWeather,
            holiday = effectiveHoliday,
            showSanta = showSanta,
            celestialProgress = celestialProgress,
            minuteOfDay = minuteOfDay,
            moonPhase = moonPhase,
            southernHemisphere = southernHemisphere
        )
        bitmap.setPixels(pixels, 0, PixelCityEngine.W, 0, 0, PixelCityEngine.W, PixelCityEngine.H)
        frameSeq++
    }

    // Immediate crisp frame on state changes even when paused (or lightweight time/weather sync when live wallpaper owns skyline)
    LaunchedEffect(runtime.isHomeLiveWallpaperActive, runtime.timeMode, runtime.weather, runtime.holidayMode, atmosphere) {
        if (runtime.isHomeLiveWallpaperActive) {
            val cal = Calendar.getInstance()
            val minuteOfDay = cal.get(Calendar.HOUR_OF_DAY) * 60 + cal.get(Calendar.MINUTE)
            effectiveTimeState = runtime.timeMode.resolveEffective(
                minuteOfDay = minuteOfDay,
                sunriseMin = atmosphere?.sunriseMin,
                sunsetMin = atmosphere?.sunsetMin
            )
            effectiveWeatherState = runtime.weather.resolveEffective(atmosphere?.weather)
        } else {
            syncAndBlit()
        }
    }

    // Discrete 8 FPS CLUT cycling only while resumed, visible & NOT delegated to the system Live Wallpaper
    LaunchedEffect(
        isResumed,
        runtime.isPaused,
        runtime.isHomeLiveWallpaperActive,
        runtime.timeMode,
        runtime.weather,
        runtime.holidayMode,
        atmosphere
    ) {
        if (!isResumed || runtime.isPaused) return@LaunchedEffect
        if (runtime.isHomeLiveWallpaperActive) {
            while (true) {
                delay(60_000L)
                val cal = Calendar.getInstance()
                val minuteOfDay = cal.get(Calendar.HOUR_OF_DAY) * 60 + cal.get(Calendar.MINUTE)
                effectiveTimeState = runtime.timeMode.resolveEffective(
                    minuteOfDay = minuteOfDay,
                    sunriseMin = atmosphere?.sunriseMin,
                    sunsetMin = atmosphere?.sunsetMin
                )
                effectiveWeatherState = runtime.weather.resolveEffective(atmosphere?.weather)
            }
        } else {
            while (true) {
                delay(125L)
                engine.advanceTick()
                syncAndBlit()
            }
        }
    }

    val imageBitmap = remember(bitmap) { bitmap.asImageBitmap() }
    val pageVeilBrush = remember {
        Brush.verticalGradient(
            0.00f to Color(0xFF060810),
            0.52f to Color(0xFF060810),
            0.66f to Color.Transparent
        )
    }

    val pixelMotion = LocalPixelCityMotion.current

    Box(modifier = modifier.fillMaxSize()) {
        // 1. Live indexed palette-cycling pixel skyline (skipped when system Live Wallpaper renders Home)
        if (!runtime.isHomeLiveWallpaperActive) {
            Canvas(modifier = Modifier.fillMaxSize()) {
                // Read frameSeq strictly in draw phase so ticks never trigger recomposition.
                @Suppress("UNUSED_VARIABLE")
                val seq = frameSeq

                val scale = max(size.width / PixelCityEngine.W, size.height / PixelCityEngine.H)
                val dstW = (PixelCityEngine.W * scale).roundToInt()
                val dstH = (PixelCityEngine.H * scale).roundToInt()
                val dstX = ((size.width - dstW) * 0.5f).roundToInt()
                // Anchor bottom flush so cliff rim + basalt dock zone stay aligned across aspect ratios.
                val dstY = (size.height - dstH).roundToInt()

                val wakeRaw = pixelMotion?.unlockWakeProgress?.floatValue ?: 1f
                if (wakeRaw < 0.999f) {
                    val zoomP = easeOutCubic((wakeRaw / 0.62f).coerceIn(0f, 1f))
                    val zoomScale = 0.86f + 0.14f * zoomP
                    scale(
                        scaleX = zoomScale,
                        scaleY = zoomScale,
                        pivot = Offset(size.width * 0.5f, size.height * 0.48f)
                    ) {
                        drawImage(
                            image = imageBitmap,
                            srcOffset = IntOffset.Zero,
                            srcSize = IntSize(PixelCityEngine.W, PixelCityEngine.H),
                            dstOffset = IntOffset(dstX, dstY),
                            dstSize = IntSize(dstW, dstH),
                            filterQuality = FilterQuality.None
                        )
                    }
                } else {
                    drawImage(
                        image = imageBitmap,
                        srcOffset = IntOffset.Zero,
                        srcSize = IntSize(PixelCityEngine.W, PixelCityEngine.H),
                        dstOffset = IntOffset(dstX, dstY),
                        dstSize = IntSize(dstW, dstH),
                        filterQuality = FilterQuality.None
                    )
                }
            }
        }

        // 2. Persistent multi-depth patrolling sky blimp fleet + trailing full-message banners + bay reflections
        if (pixelMotion != null && pixelMotion.showBlimps.value) {
            PixelCitySkyBlimpFleet(
                tasks = pixelMotion.blimpTasks.value,
                deflateRequest = pixelMotion.blimpDeflateRequest.value,
                onDeflateConsumed = { nonce -> pixelMotion.clearBlimpDeflateRequest(nonce) },
                isPaused = !isResumed || runtime.isPaused,
                effectiveTime = effectiveTimeState,
                effectiveWeather = effectiveWeatherState,
                onRegisterHitTester = { tester -> pixelMotion.hitTestBlimp = tester },
                modifier = Modifier.fillMaxSize()
            )
        }

        // 3. Draw-phase foreground veil (Pages 1 & 2 dim + CITY_LIGHTS_WAKE Bayer dither & golden surge)
        Canvas(modifier = Modifier.fillMaxSize()) {
            val dim = (pixelMotion?.upperSkyDimAlpha?.floatValue ?: 0f).coerceIn(0f, 1f)
            if (dim > 0.005f) {
                drawRect(
                    brush = pageVeilBrush,
                    topLeft = Offset.Zero,
                    size = Size(size.width, size.height * 0.72f),
                    alpha = dim
                )
            }

            val wakeRaw = pixelMotion?.unlockWakeProgress?.floatValue ?: 1f
            if (wakeRaw < 0.999f) {
                if (wakeRaw < 0.48f) {
                    val dp = (wakeRaw / 0.48f).coerceIn(0f, 1f)
                    val ditherColor = Color(0xFF050814)
                    if (dp <= 0.001f) {
                        drawRect(
                            color = ditherColor,
                            topLeft = Offset.Zero,
                            size = size
                        )
                    } else {
                        val cell = (size.width / 48f).coerceAtLeast(12f)
                        val cols = (size.width / cell).toInt() + 1
                        val rows = (size.height / cell).toInt() + 1
                        val cellSize = Size(cell + 0.5f, cell + 0.5f)
                        for (row in 0 until rows) {
                            val bayerRow = (row and 3) shl 2
                            val top = row * cell
                            for (col in 0 until cols) {
                                val thr = (BAYER4[bayerRow or (col and 3)] + 0.5f) / 16f
                                if (dp < thr) {
                                    drawRect(
                                        color = ditherColor,
                                        topLeft = Offset(col * cell, top),
                                        size = cellSize
                                    )
                                }
                            }
                        }
                    }
                }
                if (wakeRaw in 0.22f..0.72f) {
                    val hp = (wakeRaw - 0.22f) / 0.50f
                    val surge = sin(hp * Math.PI.toFloat())
                    val surgeBrush = Brush.radialGradient(
                        colorStops = arrayOf(
                            0.00f to Color(0xFFFFE293).copy(alpha = surge * 0.26f),
                            0.55f to Color(0xFFF2BA5A).copy(alpha = surge * 0.12f),
                            1.00f to Color.Transparent
                        ),
                        center = Offset(size.width * 0.5f, size.height * 0.45f),
                        radius = size.width * 0.65f
                    )
                    drawRect(
                        brush = surgeBrush,
                        topLeft = Offset.Zero,
                        size = size
                    )
                }
            }
        }
    }
}
