package com.obsidian.launcher.ui.theme.pixelcity

import android.Manifest
import android.content.Intent
import android.net.Uri
import android.widget.Toast
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shadow
import androidx.compose.ui.layout.boundsInRoot
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalViewConfiguration
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.compose.LocalLifecycleOwner
import com.obsidian.launcher.R
import com.obsidian.launcher.feature.home.homeTilePointerGesture
import com.obsidian.launcher.ui.components.RectHolder
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Locale
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

val PixelCityFontFamily = FontFamily(
    Font(R.font.silkscreen_regular, FontWeight.Normal),
    Font(R.font.silkscreen_bold, FontWeight.Bold)
)

/**
 * Crisp 16×16 pixel-art weather sprite with a hard pixel drop shadow so it floats cleanly
 * directly over any sky time of day (8-ray sunlit disc on clear days, classic crescent moon
 * on clear nights — real astronomical lunar phases render on the live skyline Moon backdrop).
 */
@Composable
fun PixelWeatherSpriteCanvas(
    time: PixelCityTimeOfDay,
    weather: PixelCityWeather,
    modifier: Modifier = Modifier
) {
    val shadowCol = if (time == PixelCityTimeOfDay.DAY) Color(0xAA122A4A) else Color(0xB8060812)
    Canvas(modifier = modifier) {
        val px = size.width / 16f
        val py = size.height / 16f
        val sy = px * 0.7f

        fun r(x: Int, y: Int, w: Int, h: Int, col: Color) {
            drawRect(
                color = shadowCol,
                topLeft = Offset(x * px, y * py + sy),
                size = Size(w * px, h * py)
            )
            drawRect(
                color = col,
                topLeft = Offset(x * px, y * py),
                size = Size(w * px, h * py)
            )
        }

        when (weather) {
            PixelCityWeather.STORM -> {
                r(5, 2, 6, 1, Color(0xFFE2E8F0))
                r(3, 3, 10, 2, Color(0xFFCBD5E1))
                r(2, 5, 12, 3, Color(0xFF94A3B8))
                r(7, 8, 3, 2, Color(0xFFFACC15))
                r(6, 10, 4, 1, Color(0xFFFEF08A))
                r(7, 11, 2, 2, Color(0xFFFACC15))
                r(6, 13, 2, 1, Color(0xFFFEF08A))
            }
            PixelCityWeather.RAIN -> {
                r(5, 2, 6, 1, Color(0xFFF1F5F9))
                r(3, 3, 10, 2, Color(0xFFE2E8F0))
                r(2, 5, 12, 3, Color(0xFF94A3B8))
                r(4, 10, 1, 2, Color(0xFF38BDF8))
                r(7, 11, 1, 2, Color(0xFF7DD3FC))
                r(10, 10, 1, 2, Color(0xFF38BDF8))
                r(5, 13, 1, 2, Color(0xFF7DD3FC))
                r(11, 13, 1, 1, Color(0xFF38BDF8))
            }
            PixelCityWeather.SNOW -> {
                r(5, 2, 6, 1, Color.White)
                r(3, 3, 10, 2, Color(0xFFF1F5F9))
                r(2, 5, 12, 3, Color(0xFFCBD5E1))
                r(4, 10, 1, 1, Color.White)
                r(7, 11, 1, 1, Color(0xFFBFDBFE))
                r(11, 10, 1, 1, Color.White)
                r(5, 13, 1, 1, Color(0xFFBFDBFE))
                r(9, 13, 1, 1, Color.White)
            }
            PixelCityWeather.CLOUDY -> {
                r(6, 4, 5, 1, Color.White)
                r(4, 5, 8, 2, Color(0xFFF8FAFC))
                r(2, 7, 12, 3, Color(0xFFE2E8F0))
                r(3, 10, 10, 1, Color(0xFFCBD5E1))
            }
            PixelCityWeather.AUTO, PixelCityWeather.CLEAR -> {
                if (time == PixelCityTimeOfDay.DAY || time == PixelCityTimeOfDay.SUNSET) {
                    val core = if (time == PixelCityTimeOfDay.SUNSET) Color(0xFFFB923C) else Color(0xFFFACC15)
                    val rim = if (time == PixelCityTimeOfDay.SUNSET) Color(0xFFFDBA74) else Color(0xFFFDE047)
                    val shine = Color(0xFFFFFBEB)
                    // 8-way sun rays (4 cardinal N/S/E/W + 4 diagonal NE/NW/SE/SW)
                    r(7, 1, 2, 2, rim)   // N
                    r(7, 13, 2, 2, rim)  // S
                    r(1, 7, 2, 2, rim)   // W
                    r(13, 7, 2, 2, rim)  // E
                    r(2, 2, 2, 2, rim)   // NW
                    r(12, 2, 2, 2, rim)  // NE
                    r(2, 12, 2, 2, rim)  // SW
                    r(12, 12, 2, 2, rim) // SE
                    // Full rounded sun disc (6x6 + 8x4 + 4x8) with warm inner highlight
                    r(5, 5, 6, 6, core)
                    r(4, 6, 8, 4, core)
                    r(6, 4, 4, 8, core)
                    r(6, 6, 4, 4, rim)
                    r(6, 5, 3, 2, shine)
                } else {
                    // Classic 16x16 crescent moon + 4-point golden sparkle star + accent star dot
                    // (Real astronomical lunar phases live exclusively on the live skyline Moon backdrop.)
                    val lit = Color(0xFFEBF0FF)
                    val rim = Color(0xFFC2CEE8)
                    val hi = Color(0xFFFFFFFF)
                    r(7, 2, 4, 1, hi)
                    r(5, 3, 5, 1, lit)
                    r(4, 4, 4, 1, lit)
                    r(3, 5, 3, 5, lit)
                    r(4, 10, 4, 1, lit)
                    r(5, 11, 5, 1, rim)
                    r(7, 12, 4, 1, rim)
                    r(10, 11, 2, 1, rim)
                    r(10, 3, 2, 1, hi)
                    // 4-point golden sparkle star at top-right + tiny secondary star dot
                    r(13, 3, 1, 3, Color(0xFFFFE293))
                    r(12, 4, 3, 1, Color(0xFFFFE293))
                    r(13, 4, 1, 1, Color.White)
                    r(11, 8, 1, 1, Color(0xFFFFE293))
                }
            }
        }
    }
}

/**
 * Native frameless Pixel HUD replacement for Google `At a Glance` rendered ONLY while
 * Nocturne 8-Bit is active. Leaves Google's bound `appWidgetId` intact in SQLite so
 * switching back to Obsidian Default or Encased Thick Glass restores it instantaneously.
 */
@Composable
fun PixelCityAtAGlanceHud(
    boundsHolder: RectHolder,
    isPagerScrollingProvider: () -> Boolean,
    onLongPress: () -> Unit,
    onDragStart: (Offset) -> Unit,
    onDragMove: (Offset, Float) -> Unit,
    onDragEnd: () -> Unit,
    onDragCancel: () -> Unit,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val viewConfig = LocalViewConfiguration.current
    val lifecycleOwner = LocalLifecycleOwner.current
    val runtime = LocalPixelCityRuntimeState.current

    LaunchedEffect(Unit) {
        PixelCityAtmosphereStore.ensureLoaded(context)
    }
    val atmosphere by PixelCityAtmosphereStore.state.collectAsState()

    var hasLocationPermission by remember {
        mutableStateOf(PixelCityAtmosphereStore.hasLocationPermission(context))
    }
    val locationPermissionLauncher = rememberLauncherForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { granted ->
        hasLocationPermission = granted || PixelCityAtmosphereStore.hasLocationPermission(context)
        if (hasLocationPermission) {
            scope.launch {
                val ok = PixelCityAtmosphereStore.refreshIfStale(context, force = true)
                val atm = PixelCityAtmosphereStore.state.value
                val msg = if (ok && atm?.temperatureC != null) {
                    "${atm.temperatureC}\u00B0C \u00B7 ${atm.weather.label}"
                } else if (ok) {
                    "Weather synced"
                } else {
                    "Location granted \u2014 waiting for fix"
                }
                Toast.makeText(context, msg, Toast.LENGTH_SHORT).show()
            }
        }
    }

    var isResumed by remember {
        mutableStateOf(lifecycleOwner.lifecycle.currentState.isAtLeast(Lifecycle.State.RESUMED))
    }
    var clockTick by remember { mutableIntStateOf(0) }
    DisposableEffect(lifecycleOwner) {
        val observer = LifecycleEventObserver { _, event ->
            if (event == Lifecycle.Event.ON_RESUME) {
                isResumed = true
                clockTick++
                hasLocationPermission = PixelCityAtmosphereStore.hasLocationPermission(context)
            } else if (event == Lifecycle.Event.ON_PAUSE || event == Lifecycle.Event.ON_STOP) {
                isResumed = false
            }
        }
        lifecycleOwner.lifecycle.addObserver(observer)
        onDispose { lifecycleOwner.lifecycle.removeObserver(observer) }
    }
    LaunchedEffect(isResumed) {
        if (!isResumed) return@LaunchedEffect
        while (true) {
            delay(60_000L)
            clockTick++
        }
    }

    val cal = remember(clockTick) { Calendar.getInstance() }
    val dateLabel = remember(cal.get(Calendar.DAY_OF_YEAR), cal.get(Calendar.YEAR)) {
        SimpleDateFormat("EEE, d MMM", Locale.ENGLISH).format(cal.time)
    }

    val minuteOfDay = cal.get(Calendar.HOUR_OF_DAY) * 60 + cal.get(Calendar.MINUTE)
    val month1Based = cal.get(Calendar.MONTH) + 1
    val dayOfMonth = cal.get(Calendar.DAY_OF_MONTH)

    val effectiveTime = runtime.timeMode.resolveEffective(
        minuteOfDay = minuteOfDay,
        sunriseMin = atmosphere?.sunriseMin,
        sunsetMin = atmosphere?.sunsetMin
    )
    val effectiveWeather = runtime.weather.resolveEffective(atmosphere?.weather)
    val effectiveHoliday = runtime.holidayMode.resolveEffective(month1Based, dayOfMonth)

    val tempPrefix = atmosphere?.temperatureC?.let { "${it}\u00B0C \u00B7 " }
        ?: if (!hasLocationPermission) "--\u00B0C \u00B7 " else ""
    val statusPart = when {
        effectiveHoliday == PixelCityHoliday.CHRISTMAS &&
            runtime.holidayMode.shouldShowSanta(month1Based, dayOfMonth) -> "MERRY CHRISTMAS"
        effectiveHoliday == PixelCityHoliday.CHRISTMAS -> "HAPPY HOLIDAYS"
        effectiveHoliday == PixelCityHoliday.NEW_YEAR -> "HAPPY NEW YEAR"
        else -> "${effectiveWeather.label.uppercase(Locale.ENGLISH)} ${effectiveTime.label.uppercase(Locale.ENGLISH)}"
    }
    val subtitle = "$tempPrefix$statusPart"

    val isDay = effectiveTime == PixelCityTimeOfDay.DAY
    val dateColor = if (isDay) Color.White else Color(0xFFF8FAFF)
    val subColor = if (isDay) Color(0xFFFFF4BA) else Color(0xFFFFE094)
    val shadowCol = if (isDay) Color(0xC8122A4A) else Color(0xDC060812)

    Box(
        modifier = modifier
            .fillMaxSize()
            .onGloballyPositioned { boundsHolder.rect = it.boundsInRoot() }
            .homeTilePointerGesture(
                enabled = !isPagerScrollingProvider(),
                touchSlop = viewConfig.touchSlop,
                getBounds = { boundsHolder.rect },
                onTap = {
                    scope.launch { PixelCityAtmosphereStore.refreshIfStale(context) }
                    val nowMs = System.currentTimeMillis()
                    val calIntent = Intent(Intent.ACTION_VIEW, Uri.parse("content://com.android.calendar/time/$nowMs")).apply {
                        addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                    }
                    runCatching { context.startActivity(calIntent) }.onFailure {
                        runCatching {
                            val fallback = Intent.makeMainSelectorActivity(
                                Intent.ACTION_MAIN,
                                Intent.CATEGORY_APP_CALENDAR
                            ).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                            context.startActivity(fallback)
                        }
                    }
                },
                onLongPressHold = onLongPress,
                onStartDrag = onDragStart,
                onDragMove = onDragMove,
                onDragEnd = onDragEnd,
                onDragCancel = onDragCancel
            )
            .padding(horizontal = 4.dp),
        contentAlignment = Alignment.CenterStart
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            PixelWeatherSpriteCanvas(
                time = effectiveTime,
                weather = effectiveWeather,
                modifier = Modifier
                    .size(38.dp)
                    .clickable(
                        interactionSource = remember { MutableInteractionSource() },
                        indication = null,
                        onClickLabel = if (hasLocationPermission) "Refresh weather" else "Enable live weather"
                    ) {
                        if (!hasLocationPermission) {
                            locationPermissionLauncher.launch(Manifest.permission.ACCESS_COARSE_LOCATION)
                        } else {
                            scope.launch {
                                Toast.makeText(context, "Syncing weather\u2026", Toast.LENGTH_SHORT).show()
                                val ok = PixelCityAtmosphereStore.refreshIfStale(context, force = true)
                                val atm = PixelCityAtmosphereStore.state.value
                                val msg = if (ok && atm?.temperatureC != null) {
                                    "${atm.temperatureC}\u00B0C \u00B7 ${atm.weather.label}"
                                } else if (ok) {
                                    "Weather synced"
                                } else {
                                    "Could not refresh right now"
                                }
                                Toast.makeText(context, msg, Toast.LENGTH_SHORT).show()
                            }
                        }
                    }
            )
            Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                Text(
                    text = dateLabel,
                    color = dateColor,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                    style = TextStyle(
                        fontFamily = PixelCityFontFamily,
                        fontWeight = FontWeight.Normal,
                        fontSize = 16.5.sp,
                        letterSpacing = 0.3.sp,
                        shadow = Shadow(color = shadowCol, offset = Offset(1.5f, 2.5f), blurRadius = 0f)
                    )
                )
                Text(
                    text = subtitle,
                    color = subColor,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                    style = TextStyle(
                        fontFamily = PixelCityFontFamily,
                        fontWeight = FontWeight.Normal,
                        fontSize = 12.5.sp,
                        letterSpacing = 0.35.sp,
                        shadow = Shadow(color = shadowCol, offset = Offset(1.2f, 1.8f), blurRadius = 0f)
                    )
                )
            }
        }
    }
}
