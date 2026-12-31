package com.obsidian.launcher

import android.app.KeyguardManager
import android.app.WallpaperColors
import android.app.WallpaperManager
import android.appwidget.AppWidgetProviderInfo
import android.content.BroadcastReceiver
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.os.PowerManager
import android.provider.Settings
import android.util.Log
import android.view.WindowManager
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutVertically
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.asPaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.statusBars
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.SideEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.ClipOp
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.drawscope.clipPath
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.layer.drawLayer
import androidx.compose.ui.graphics.rememberGraphicsLayer
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.unit.dp
import androidx.compose.ui.util.lerp as lerpFloat
import androidx.core.view.WindowCompat
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.compose.LocalLifecycleOwner
import com.obsidian.launcher.core.data.HomePlacementResult
import com.obsidian.launcher.core.model.AppEntry
import com.obsidian.launcher.core.model.GridItem
import com.obsidian.launcher.core.notifications.NotificationBadgeStore
import com.obsidian.launcher.core.system.BiometricSleepLockController
import com.obsidian.launcher.core.system.SystemActions
import com.obsidian.launcher.ui.theme.pixelcity.LocalPixelCityMotion
import com.obsidian.launcher.ui.theme.pixelcity.LocalPixelCityRuntimeState
import com.obsidian.launcher.ui.theme.pixelcity.PIXEL_CITY_THEME_ID
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityHoliday
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityLiveWallpaperService
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityMotionState
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityRuntimeState
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityTimeOfDay
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityTodoMode
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityWeather
import com.obsidian.launcher.ui.theme.thickglass.LocalThickGlassBackdrop
import com.obsidian.launcher.ui.theme.thickglass.LocalThickGlassMotion
import com.obsidian.launcher.ui.theme.thickglass.SystemWallpaperOpticalStore
import com.obsidian.launcher.ui.theme.thickglass.THICK_GLASS_THEME_ID
import com.obsidian.launcher.ui.theme.thickglass.ThickGlassMotionState
import com.obsidian.launcher.ui.theme.thickglass.rememberSystemWallpaperBackdropState
import com.obsidian.launcher.feature.drawer.DrawerSheetHost
import com.obsidian.launcher.feature.home.DrawerDragBridge
import com.obsidian.launcher.feature.home.HomeWorkspaceScreen
import com.obsidian.launcher.feature.hub.WidgetSidebarHost
import com.obsidian.launcher.feature.settings.SettingsSheet
import com.obsidian.launcher.feature.shelves.PickShelfSheet
import com.obsidian.launcher.feature.shelves.ShelfEditorMode
import com.obsidian.launcher.feature.shelves.ShelfEditorSheet
import com.obsidian.launcher.ui.theme.ObsidianTheme
import com.obsidian.launcher.ui.theme.ThemeRegistry
import com.obsidian.launcher.ui.theme.UnlockRevealPhase
import com.obsidian.launcher.ui.theme.UnlockRevealStateMachine
import com.obsidian.launcher.ui.theme.UnlockRevealStyle
import com.obsidian.launcher.ui.theme.easeOutCubic
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlin.math.abs
import kotlin.math.ceil
import kotlin.math.sin

class MainLauncherActivity : ComponentActivity() {

    private val container: AppContainer
        get() = (application as LauncherApplication).container

    private data class PendingWidgetPlacement(
        val appWidgetId: Int,
        val providerInfo: AppWidgetProviderInfo,
        val pageId: Int,
        val col: Int,
        val row: Int,
        val colSpan: Int,
        val rowSpan: Int,
        val isReconfigure: Boolean = false,
        val replaceItemId: Long? = null
    )

    private var pendingWidget: PendingWidgetPlacement? = null
    private var jumpToHomeTrigger by mutableIntStateOf(0)
    private var externalCollapseRequest by mutableIntStateOf(0)
    private var unlockRevealTrigger by mutableIntStateOf(0)
    private val unlockStateMachine = UnlockRevealStateMachine()
    private val unlockPhaseState = mutableStateOf(UnlockRevealPhase.IDLE)
    private val unlockProgressState = mutableFloatStateOf(1f)
    private val thickGlassMotion = ThickGlassMotionState()
    private val pixelCityMotion = PixelCityMotionState()
    private val isPixelHomeLiveWallpaperState = mutableStateOf(false)
    private var activeUnlockRevealStyle: UnlockRevealStyle = UnlockRevealStyle.NONE

    private fun refreshPixelHomeLiveWallpaperState() {
        isPixelHomeLiveWallpaperState.value =
            PixelCityLiveWallpaperService.isActiveHomeLiveWallpaper(this)
    }

    private fun syncUnlockMotionProgress(value: Float) {
        unlockProgressState.floatValue = value
        thickGlassMotion.unlockShimmerProgress.floatValue =
            if (activeUnlockRevealStyle == UnlockRevealStyle.CRYSTAL_BLOOM) value else 1f
        pixelCityMotion.unlockWakeProgress.floatValue =
            if (activeUnlockRevealStyle == UnlockRevealStyle.CITY_LIGHTS_WAKE) value else 1f
    }

    private fun markLockedForReveal(source: String) {
        if (unlockStateMachine.arm(activeUnlockRevealStyle)) {
            unlockPhaseState.value = UnlockRevealPhase.ARMED
            syncUnlockMotionProgress(0f)
            window?.decorView?.postInvalidateOnAnimation()
            Log.w("UnlockMotion", "ARMED (0f) from $source")
        }
    }

    private fun tryTriggerUnlockReveal(source: String) {
        val km = getSystemService(KeyguardManager::class.java)
        val locked = km?.isKeyguardLocked == true
        if (unlockStateMachine.tryStartPlay(activeUnlockRevealStyle, isKeyguardLocked = locked)) {
            syncUnlockMotionProgress(0f)
            unlockPhaseState.value = UnlockRevealPhase.PLAYING
            unlockRevealTrigger = unlockStateMachine.playGeneration
            Log.w("UnlockMotion", "PLAYING from $source -> #$unlockRevealTrigger")
        }
    }

    private val screenStateReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            when (intent?.action) {
                Intent.ACTION_SCREEN_OFF -> {
                    BiometricSleepLockController.restoreIfNeeded(this@MainLauncherActivity, this@MainLauncherActivity)
                    markLockedForReveal("ACTION_SCREEN_OFF")
                }
                Intent.ACTION_SCREEN_ON -> {
                    val km = getSystemService(KeyguardManager::class.java)
                    if (km?.isKeyguardLocked == true) {
                        markLockedForReveal("ACTION_SCREEN_ON_LOCKED")
                    } else if (lifecycle.currentState.isAtLeast(Lifecycle.State.STARTED)) {
                        tryTriggerUnlockReveal("ACTION_SCREEN_ON_UNLOCKED")
                    }
                }
                Intent.ACTION_USER_PRESENT -> tryTriggerUnlockReveal("ACTION_USER_PRESENT")
            }
        }
    }

    private val bindWidgetLauncher = registerForActivityResult(
        ActivityResultContracts.StartActivityForResult()
    ) { result ->
        val pending = pendingWidget ?: return@registerForActivityResult
        if (result.resultCode == RESULT_OK) {
            configureOrCommitWidget(pending)
        } else {
            pendingWidget = null
            container.widgetHost.deleteId(pending.appWidgetId)
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        // Prevent TaskSnapshotController from caching a resting-homepage PNG that ColorOS
        // otherwise flashes as SnapshotStartingWindow over our pre-armed Frame 0 on unlock.
        setRecentsScreenshotEnabled(false)
        enableEdgeToEdge()
        refreshPixelHomeLiveWallpaperState()
        WindowCompat.setDecorFitsSystemWindows(window, false)
        window.addFlags(WindowManager.LayoutParams.FLAG_SHOW_WALLPAPER)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.VANILLA_ICE_CREAM) {
            window.isFrameRatePowerSavingsBalanced = true
        }
        registerReceiver(
            screenStateReceiver,
            IntentFilter().apply {
                addAction(Intent.ACTION_SCREEN_OFF)
                addAction(Intent.ACTION_SCREEN_ON)
                addAction(Intent.ACTION_USER_PRESENT)
            },
            Context.RECEIVER_NOT_EXPORTED
        )
        restorePendingWidget(savedInstanceState)

        setContent {
            val rootSettings by container.settingsRepository.settings.collectAsState()
            val unreadCounts by NotificationBadgeStore.unreadCounts.collectAsState()
            var systemWallpaperIsLight by remember { mutableStateOf(false) }
            var systemWallpaperTint by remember { mutableStateOf(Color(0xFF38BDF8)) }
            var wallpaperRefreshTrigger by remember { mutableIntStateOf(0) }
            val lifecycleOwner = LocalLifecycleOwner.current
            DisposableEffect(lifecycleOwner) {
                val observer = LifecycleEventObserver { _, event ->
                    if (event == Lifecycle.Event.ON_RESUME) {
                        wallpaperRefreshTrigger++
                    }
                }
                lifecycleOwner.lifecycle.addObserver(observer)
                onDispose { lifecycleOwner.lifecycle.removeObserver(observer) }
            }
            DisposableEffect(Unit) {
                val wm = getSystemService(WallpaperManager::class.java)
                fun applyColors(colors: WallpaperColors?) {
                    if (colors != null) {
                        systemWallpaperIsLight =
                            (colors.colorHints and WallpaperColors.HINT_SUPPORTS_DARK_TEXT) != 0
                        systemWallpaperTint = Color(colors.primaryColor.toArgb())
                    }
                }
                applyColors(runCatching { wm?.getWallpaperColors(WallpaperManager.FLAG_SYSTEM) }.getOrNull())
                val listener = WallpaperManager.OnColorsChangedListener { colors, which ->
                    if ((which and WallpaperManager.FLAG_SYSTEM) != 0) {
                        applyColors(colors)
                        refreshPixelHomeLiveWallpaperState()
                        wallpaperRefreshTrigger++
                    }
                }
                runCatching {
                    wm?.addOnColorsChangedListener(listener, Handler(Looper.getMainLooper()))
                }
                onDispose {
                    runCatching { wm?.removeOnColorsChangedListener(listener) }
                }
            }
            val activeTheme = remember(
                rootSettings.activeThemeId,
                rootSettings.themeGlassFrost,
                rootSettings.themeGlassPolarity,
                rootSettings.themePixelChrome,
                systemWallpaperIsLight
            ) {
                ThemeRegistry.resolve(
                    themeId = rootSettings.activeThemeId,
                    glassFrost = rootSettings.themeGlassFrost,
                    glassPolarity = rootSettings.themeGlassPolarity,
                    systemWallpaperIsLight = systemWallpaperIsLight,
                    pixelChromeStyle = rootSettings.themePixelChrome
                )
            }
            val isLightBackdrop = activeTheme.surfaces.isLightGlass
            LaunchedEffect(isLightBackdrop) {
                val controller = WindowCompat.getInsetsController(window, window.decorView)
                controller.isAppearanceLightStatusBars = isLightBackdrop
                controller.isAppearanceLightNavigationBars = isLightBackdrop
            }
            ObsidianTheme(theme = activeTheme) {
            val scope = rememberCoroutineScope()
            val density = LocalDensity.current
            val drawerAnim = remember { Animatable(0f) }
            val sidebarAnim = remember { Animatable(0f) }

            val allApps by container.appsRepository.allApps.collectAsState()
            val placedKeys by container.workspaceRepository.placedKeys.collectAsState()
            val settings = rootSettings
            val items by container.workspaceRepository.items.collectAsState()
            val shelves by container.workspaceRepository.shelves.collectAsState()

            var currentHomePageId by remember { mutableIntStateOf(settings.defaultHomePageId) }
            var showSettings by remember { mutableStateOf(false) }
            var activeShelfEditor by remember { mutableStateOf<ShelfEditorMode?>(null) }
            var pickShelfTargetApp by remember { mutableStateOf<AppEntry?>(null) }
            var sidebarWidgetPickerTrigger by remember { mutableIntStateOf(0) }
            var isHomeDraggingDrawer by remember { mutableStateOf(false) }

            val openSpringSpec = remember(activeTheme.motion) {
                spring<Float>(
                    dampingRatio = activeTheme.motion.drawerOpenDamping,
                    stiffness = activeTheme.motion.drawerOpenStiffness
                )
            }
            val sidebarOpenSpringSpec = remember(activeTheme.motion) {
                spring<Float>(
                    dampingRatio = activeTheme.motion.sidebarOpenDamping,
                    stiffness = activeTheme.motion.sidebarOpenStiffness
                )
            }
            val sidebarCloseSpringSpec = remember(activeTheme.motion) {
                spring<Float>(
                    dampingRatio = activeTheme.motion.sidebarCloseDamping,
                    stiffness = activeTheme.motion.sidebarCloseStiffness
                )
            }
            val closeSpringSpec = remember(activeTheme.motion) {
                spring<Float>(
                    dampingRatio = activeTheme.motion.drawerCloseDamping,
                    stiffness = activeTheme.motion.drawerCloseStiffness
                )
            }

            BoxWithConstraints(modifier = Modifier.fillMaxSize()) {
                val thickGlassBackdrop = if (activeTheme.id == THICK_GLASS_THEME_ID) {
                    rememberSystemWallpaperBackdropState(
                        screenWidthPx = constraints.maxWidth.toFloat(),
                        screenHeightPx = constraints.maxHeight.toFloat(),
                        isLight = activeTheme.surfaces.isLightGlass,
                        ambientTint = systemWallpaperTint,
                        refreshTrigger = wallpaperRefreshTrigger
                    )
                } else {
                    null
                }
                SideEffect {
                    val style = activeTheme.motion.unlockRevealStyle
                    activeUnlockRevealStyle = style
                    if (style == UnlockRevealStyle.NONE && unlockPhaseState.value != UnlockRevealPhase.IDLE) {
                        unlockStateMachine.resetToIdle()
                        unlockPhaseState.value = UnlockRevealPhase.IDLE
                        syncUnlockMotionProgress(1f)
                    }
                }
                val unlockWaveProgress = remember { Animatable(1f) }
                LaunchedEffect(unlockRevealTrigger, activeTheme.motion.unlockRevealStyle) {
                    val style = activeTheme.motion.unlockRevealStyle
                    if (style == UnlockRevealStyle.NONE) {
                        unlockStateMachine.resetToIdle()
                        unlockPhaseState.value = UnlockRevealPhase.IDLE
                        unlockWaveProgress.snapTo(1f)
                        syncUnlockMotionProgress(1f)
                    } else if (unlockPhaseState.value == UnlockRevealPhase.PLAYING && unlockRevealTrigger > 0) {
                        val gen = unlockRevealTrigger
                        val duration = if (style == UnlockRevealStyle.CRYSTAL_BLOOM) 760 else 680
                        val easing = if (style == UnlockRevealStyle.CRYSTAL_BLOOM) FastOutSlowInEasing else LinearEasing
                        unlockWaveProgress.snapTo(0f)
                        syncUnlockMotionProgress(0f)
                        unlockWaveProgress.animateTo(
                            targetValue = 1f,
                            animationSpec = tween(durationMillis = duration, easing = easing)
                        ) {
                            syncUnlockMotionProgress(value)
                        }
                        if (unlockStateMachine.completePlay(gen)) {
                            unlockPhaseState.value = UnlockRevealPhase.IDLE
                            syncUnlockMotionProgress(1f)
                        }
                    } else if (unlockPhaseState.value == UnlockRevealPhase.ARMED) {
                        unlockWaveProgress.snapTo(0f)
                        syncUnlockMotionProgress(0f)
                    } else {
                        unlockWaveProgress.snapTo(1f)
                        syncUnlockMotionProgress(1f)
                    }
                }
                LaunchedEffect(unlockPhaseState.value) {
                    if (unlockPhaseState.value == UnlockRevealPhase.ARMED) {
                        val km = getSystemService(KeyguardManager::class.java)
                        repeat(3) {
                            delay(150L)
                            if (unlockPhaseState.value != UnlockRevealPhase.ARMED) return@LaunchedEffect
                            if (lifecycle.currentState.isAtLeast(Lifecycle.State.RESUMED) &&
                                km?.isKeyguardLocked != true
                            ) {
                                tryTriggerUnlockReveal("watchdog")
                                return@LaunchedEffect
                            }
                        }
                    }
                }
                LaunchedEffect(activeTheme.id) {
                    if (activeTheme.id != THICK_GLASS_THEME_ID) {
                        SystemWallpaperOpticalStore.clearCache()
                    }
                }
                val isPixelOverlayCovering by remember {
                    derivedStateOf { showSettings || drawerAnim.value > 0.05f || sidebarAnim.value > 0.05f }
                }
                val pixelUpperDimTarget = if (currentHomePageId == settings.defaultHomePageId) 0f else 0.56f
                val pixelUpperDimAnim = remember { Animatable(pixelUpperDimTarget) }
                LaunchedEffect(pixelUpperDimTarget) {
                    pixelUpperDimAnim.animateTo(
                        targetValue = pixelUpperDimTarget,
                        animationSpec = tween(durationMillis = 220)
                    ) {
                        pixelCityMotion.upperSkyDimAlpha.floatValue = value
                    }
                }
                LaunchedEffect(activeTheme.id, rootSettings.themePixelTodoMode) {
                    pixelCityMotion.showBlimps.value =
                        PixelCityTodoMode.fromId(rootSettings.themePixelTodoMode).showBlimps
                    if (activeTheme.id == PIXEL_CITY_THEME_ID) {
                        container.obsidianTodoBridge.state.collect { st ->
                            pixelCityMotion.blimpTasks.value = st.tasks
                        }
                    } else {
                        pixelCityMotion.blimpTasks.value = emptyList()
                    }
                }
                val isPixelHomeLiveActive = isPixelHomeLiveWallpaperState.value
                val pixelRuntimeState = remember(
                    rootSettings.themePixelTime,
                    rootSettings.themePixelWeather,
                    rootSettings.themePixelHoliday,
                    isPixelOverlayCovering,
                    isPixelHomeLiveActive
                ) {
                    PixelCityRuntimeState(
                        timeMode = PixelCityTimeOfDay.fromId(rootSettings.themePixelTime),
                        weather = PixelCityWeather.fromId(rootSettings.themePixelWeather),
                        holidayMode = PixelCityHoliday.fromId(rootSettings.themePixelHoliday),
                        isPaused = isPixelOverlayCovering,
                        isHomeLiveWallpaperActive = isPixelHomeLiveActive
                    )
                }
                CompositionLocalProvider(
                    LocalThickGlassBackdrop provides thickGlassBackdrop,
                    LocalThickGlassMotion provides (if (activeTheme.id == THICK_GLASS_THEME_ID) thickGlassMotion else null),
                    LocalPixelCityRuntimeState provides pixelRuntimeState,
                    LocalPixelCityMotion provides (if (activeTheme.id == PIXEL_CITY_THEME_ID) pixelCityMotion else null)
                ) {
                val hasOverlayBackdrop = activeTheme.wallpaper.overlayBackdrop != null
                val useSystemPixelWallpaper = activeTheme.id == PIXEL_CITY_THEME_ID && isPixelHomeLiveActive
                val wantsOpaqueBackdropWindow = hasOverlayBackdrop && !useSystemPixelWallpaper
                LaunchedEffect(wantsOpaqueBackdropWindow) {
                    if (wantsOpaqueBackdropWindow) {
                        window.clearFlags(WindowManager.LayoutParams.FLAG_SHOW_WALLPAPER)
                        window.setBackgroundDrawable(android.graphics.drawable.ColorDrawable(0xFF050814.toInt()))
                    } else {
                        window.addFlags(WindowManager.LayoutParams.FLAG_SHOW_WALLPAPER)
                        window.setBackgroundDrawable(android.graphics.drawable.ColorDrawable(android.graphics.Color.TRANSPARENT))
                    }
                }
                if (hasOverlayBackdrop) {
                    Box(
                        modifier = Modifier
                            .fillMaxSize()
                            .graphicsLayer {
                                val w = unlockProgressState.floatValue
                                val wpScale = if (activeTheme.motion.unlockRevealStyle == UnlockRevealStyle.CRYSTAL_BLOOM &&
                                    w < 0.999f
                                ) {
                                    val breath = sin(w * Math.PI.toFloat())
                                    1f + 0.020f * breath
                                } else {
                                    1f
                                }
                                scaleX = wpScale
                                scaleY = wpScale
                            }
                    ) {
                        activeTheme.wallpaper.overlayBackdrop.invoke()
                    }
                }
                if (activeTheme.motion.unlockRevealStyle == UnlockRevealStyle.CRYSTAL_BLOOM) {
                    Canvas(modifier = Modifier.fillMaxSize()) {
                        val w = unlockProgressState.floatValue
                        if (w < 0.999f) {
                            val lift = easeOutCubic((w / 0.34f).coerceIn(0f, 1f))
                            val veilAlpha = (1f - lift).coerceIn(0f, 1f)
                            if (veilAlpha > 0.002f) {
                                drawRect(color = Color.Black, alpha = veilAlpha)
                            }
                        }
                    }
                }
                val statusTopPx = WindowInsets.statusBars.getTop(density).toFloat()
                val extraTopPx = with(density) { 8.dp.toPx() }
                val drawerTravelPx = (constraints.maxHeight.toFloat() - statusTopPx - extraTopPx)
                    .coerceAtLeast(with(density) { 300.dp.toPx() })
                val sidebarWidthPx = (constraints.maxWidth.toFloat() * 0.92f).coerceAtLeast(1f)
                val minOpenPx = with(density) { 48.dp.toPx() }
                val homeSurfaceLayer = rememberGraphicsLayer()
                val sidebarClipPath = remember { Path() }
                val sidebarTopInsetDp = WindowInsets.statusBars.asPaddingValues().calculateTopPadding() + 6.dp
                val sidebarBottomInsetDp = WindowInsets.navigationBars.asPaddingValues().calculateBottomPadding() + 4.dp

                fun animateSidebarTo(target: Float, velocityX: Float = 0f) {
                    val clampedTarget = target.coerceIn(0f, 1f)
                    scope.launch(Dispatchers.Main.immediate) {
                        if (clampedTarget > 0.5f) {
                            val vel = (velocityX / sidebarWidthPx).coerceIn(0f, 7f)
                            sidebarAnim.animateTo(
                                targetValue = 1f,
                                animationSpec = sidebarOpenSpringSpec,
                                initialVelocity = vel
                            )
                        } else {
                            val vel = (velocityX / sidebarWidthPx).coerceIn(-7f, 0f)
                            sidebarAnim.animateTo(
                                targetValue = 0f,
                                animationSpec = sidebarCloseSpringSpec,
                                initialVelocity = vel
                            )
                        }
                    }
                }

                fun animateDrawerTo(target: Float, velocityY: Float = 0f) {
                    isHomeDraggingDrawer = false
                    val clampedTarget = target.coerceIn(0f, 1f)
                    val spec = if (clampedTarget > 0.5f) openSpringSpec else closeSpringSpec
                    val mag = (abs(velocityY) / drawerTravelPx).coerceIn(0f, 7f)
                    val directedVelocity = if (clampedTarget > 0.5f) mag else -mag
                    scope.launch(Dispatchers.Main.immediate) {
                        drawerAnim.animateTo(
                            targetValue = clampedTarget,
                            animationSpec = spec,
                            initialVelocity = directedVelocity
                        )
                    }
                }

                val drawerDragBridge = remember { DrawerDragBridge() }
                var isDrawerDragInFlight by remember { mutableStateOf(false) }

                LaunchedEffect(externalCollapseRequest) {
                    if (externalCollapseRequest > 0) {
                        isHomeDraggingDrawer = false
                        isDrawerDragInFlight = false
                        showSettings = false
                        activeShelfEditor = null
                        pickShelfTargetApp = null
                        launch { sidebarAnim.animateTo(0f, animationSpec = tween(180)) }
                        drawerAnim.animateTo(0f, animationSpec = closeSpringSpec)
                    }
                }

                val hasAnyOverlayOpen by remember {
                    derivedStateOf {
                        activeShelfEditor != null ||
                            pickShelfTargetApp != null ||
                            showSettings ||
                            sidebarAnim.value > 0.05f ||
                            drawerAnim.value > 0.05f ||
                            currentHomePageId != settings.defaultHomePageId
                    }
                }
                BackHandler(enabled = hasAnyOverlayOpen) {
                    when {
                        activeShelfEditor != null -> activeShelfEditor = null
                        pickShelfTargetApp != null -> pickShelfTargetApp = null
                        showSettings -> showSettings = false
                        drawerAnim.value > 0.05f -> animateDrawerTo(0f)
                        sidebarAnim.value > 0.05f -> animateSidebarTo(0f)
                        else -> jumpToHomeTrigger++
                    }
                }

                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .drawWithContent {
                            val p = sidebarAnim.value.coerceIn(0f, 1f)
                            if (p > 0.005f) {
                                homeSurfaceLayer.record {
                                    this@drawWithContent.drawContent()
                                }
                                val panelW = size.width * 0.92f
                                val rightEdge = p * panelW
                                sidebarClipPath.reset()
                                sidebarClipPath.addRect(
                                    Rect(
                                        left = rightEdge - panelW,
                                        top = 0f,
                                        right = rightEdge,
                                        bottom = size.height
                                    )
                                )
                                clipPath(sidebarClipPath, clipOp = ClipOp.Difference) {
                                    drawLayer(homeSurfaceLayer)
                                }
                            } else {
                                drawContent()
                            }
                        }
                ) {
                    HomeWorkspaceScreen(
                    workspaceRepository = container.workspaceRepository,
                    appsRepository = container.appsRepository,
                    settingsRepository = container.settingsRepository,
                    iconResolver = container.iconResolver,
                    widgetHost = container.widgetHost,
                    appShortcutRepository = container.appShortcutRepository,
                    obsidianTodoBridge = container.obsidianTodoBridge,
                    unreadCounts = unreadCounts,
                    unlockRevealProgressProvider = { unlockProgressState.floatValue },
                    drawerProgressProvider = { drawerAnim.value },
                    sidebarProgressProvider = { sidebarAnim.value },
                    externalBlurProgressProvider = {
                        if (showSettings || activeShelfEditor != null || pickShelfTargetApp != null) 1f else 0f
                    },
                    drawerDragBridge = drawerDragBridge,
                    onVerticalDrawerDrag = { deltaY ->
                        isHomeDraggingDrawer = true
                        val next = (drawerAnim.value - deltaY / drawerTravelPx).coerceIn(0f, 1f)
                        scope.launch(Dispatchers.Main.immediate) { drawerAnim.snapTo(next) }
                    },
                    onVerticalDrawerDragEnd = { velocityY ->
                        val draggedPx = drawerAnim.value * drawerTravelPx
                        val open = when {
                            velocityY < -240f -> true
                            velocityY > 360f -> false
                            else -> draggedPx >= minOpenPx || drawerAnim.value > 0.22f
                        }
                        animateDrawerTo(if (open) 1f else 0f, velocityY)
                    },
                    onHorizontalSidebarDrag = { deltaX ->
                        val next = (sidebarAnim.value + deltaX / sidebarWidthPx).coerceIn(0f, 1f)
                        scope.launch(Dispatchers.Main.immediate) { sidebarAnim.snapTo(next) }
                    },
                    onHorizontalSidebarDragEnd = { velocityX ->
                        val draggedPx = sidebarAnim.value * sidebarWidthPx
                        val open = when {
                            velocityX > 150f -> true
                            velocityX < -180f -> false
                            else -> draggedPx >= minOpenPx || sidebarAnim.value > 0.14f
                        }
                        animateSidebarTo(if (open) 1f else 0f, velocityX)
                    },
                    onOpenLeftSidebar = { animateSidebarTo(1f) },
                    onOpenShelfEditor = { mode -> activeShelfEditor = mode },
                    sidebarWidgetPickerTrigger = sidebarWidgetPickerTrigger,
                    onOpenDrawer = { animateDrawerTo(1f) },
                    onOpenSettings = {
                        animateDrawerTo(0f)
                        showSettings = true
                    },
                    onRequestDoubleTapLock = {
                        if (SystemActions.isColorOsOneKeyLockAvailable(this@MainLauncherActivity)) {
                            val locked = SystemActions.lockWithColorOsOneKey(this@MainLauncherActivity)
                            if (locked) {
                                markLockedForReveal("doubleTapColorOsLock")
                            }
                            locked
                        } else {
                            val started = BiometricSleepLockController.startSleepLock(this@MainLauncherActivity)
                            if (started) {
                                markLockedForReveal("doubleTapSleep")
                            }
                            started
                        }
                    },
                    onRequestAddWidget = { info, pageId, col, row ->
                        startAddWidgetFlow(info, pageId, col, row, settings.cols, settings.rows)
                    },
                    onActivatePlaceholderWidget = { widget, info ->
                        startActivatePlaceholderWidgetFlow(widget, info)
                    },
                    onRequestConfigureWidget = { widgetId ->
                        val info = container.widgetHost.getProviderInfo(widgetId) ?: return@HomeWorkspaceScreen
                        pendingWidget = PendingWidgetPlacement(
                            appWidgetId = widgetId,
                            providerInfo = info,
                            pageId = currentHomePageId,
                            col = 0,
                            row = 0,
                            colSpan = 2,
                            rowSpan = 2,
                            isReconfigure = true
                        )
                        runCatching {
                            container.widgetHost.startAppWidgetConfigureActivityForResult(
                                this@MainLauncherActivity,
                                widgetId,
                                0,
                                REQUEST_CONFIGURE_WIDGET,
                                null
                            )
                        }.onFailure {
                            pendingWidget = null
                        }
                    },
                    onDeleteAppWidgetId = { widgetId ->
                        container.widgetHost.deleteId(widgetId)
                    },
                    jumpToHomeTrigger = jumpToHomeTrigger,
                        unlockRevealTrigger = unlockRevealTrigger,
                        onCurrentPageChanged = { pid -> currentHomePageId = pid },
                        modifier = Modifier.fillMaxSize()
                    )
                }

                val showSidebar by remember { derivedStateOf { sidebarAnim.value > 0.005f } }
                val isSidebarSettledOpen by remember { derivedStateOf { sidebarAnim.value > 0.96f } }
                val sidebarWidgets = remember(items) {
                    items.filterIsInstance<GridItem.WidgetItem>().filter { it.pageId == -1 }
                }
                // Keep WidgetSidebarHost warm so native Keep/TV widgets never stall Frame 1 of swipe
                WidgetSidebarHost(
                    sidebarProgressProvider = { sidebarAnim.value },
                    isSidebarVisible = showSidebar,
                    isSidebarSettledOpen = isSidebarSettledOpen,
                    sidebarTopInset = sidebarTopInsetDp,
                    sidebarBottomInset = sidebarBottomInsetDp,
                    homeBackdropLayer = homeSurfaceLayer,
                    widgets = sidebarWidgets,
                    wizLightController = container.wizLightController,
                    samsungTvController = container.samsungTvController,
                    obsidianTodoBridge = container.obsidianTodoBridge,
                    widgetHost = container.widgetHost,
                    settingsRepository = container.settingsRepository,
                    onHorizontalDrag = { deltaX ->
                        val next = (sidebarAnim.value + deltaX / sidebarWidthPx).coerceIn(0f, 1f)
                        scope.launch(Dispatchers.Main.immediate) { sidebarAnim.snapTo(next) }
                    },
                    onHorizontalDragEnd = { velocityX ->
                        val pulledClosePx = (1f - sidebarAnim.value) * sidebarWidthPx
                        val keepOpen = when {
                            velocityX < -150f -> false
                            velocityX > 180f -> true
                            else -> pulledClosePx < minOpenPx && sidebarAnim.value > 0.86f
                        }
                        animateSidebarTo(if (keepOpen) 1f else 0f, velocityX)
                    },
                    onClose = { animateSidebarTo(0f) },
                    onOpenWidgetPicker = {
                        animateSidebarTo(0f)
                        sidebarWidgetPickerTrigger++
                    },
                    onRequestConfigureWidget = { widgetId ->
                        val info = container.widgetHost.getProviderInfo(widgetId) ?: return@WidgetSidebarHost
                        pendingWidget = PendingWidgetPlacement(
                            appWidgetId = widgetId,
                            providerInfo = info,
                            pageId = -1,
                            col = 0,
                            row = 0,
                            colSpan = 2,
                            rowSpan = 2,
                            isReconfigure = true
                        )
                        runCatching {
                            container.widgetHost.startAppWidgetConfigureActivityForResult(
                                this@MainLauncherActivity,
                                widgetId,
                                0,
                                REQUEST_CONFIGURE_WIDGET,
                                null
                            )
                        }.onFailure { pendingWidget = null }
                    },
                    onRemoveWidget = { widget ->
                        container.workspaceRepository.removeItemFromHome(widget.id)
                        container.widgetHost.deleteId(widget.appWidgetId)
                    },
                    onActivatePlaceholderWidget = { widget, info ->
                        startActivatePlaceholderWidgetFlow(widget, info)
                    },
                    onReorderSidebarWidgets = { orderedIds ->
                        container.workspaceRepository.reorderSidebarWidgets(orderedIds)
                    }
                )

                val showDrawer by remember { derivedStateOf { drawerAnim.value > 0.005f } }
                if (showDrawer || isDrawerDragInFlight) {
                    DrawerSheetHost(
                        sheetProgressProvider = { drawerAnim.value },
                        allApps = allApps,
                        placedKeys = placedKeys,
                        settings = settings,
                        iconResolver = container.iconResolver,
                        appShortcutRepository = container.appShortcutRepository,
                        unreadCounts = unreadCounts,
                        onLaunchShortcut = { sc ->
                            val userHandle = allApps.firstOrNull {
                                it.key.packageName == sc.packageName && it.key.userSerial == sc.userSerial
                            }?.userHandle ?: android.os.Process.myUserHandle()
                            container.appShortcutRepository.startShortcut(sc.packageName, sc.id, userHandle, null)
                            animateDrawerTo(0f)
                        },
                        onPinShortcutToHome = { sc ->
                            scope.launch {
                                val res = container.workspaceRepository.pinShortcutToHome(
                                    pageId = currentHomePageId,
                                    pkg = sc.packageName,
                                    cls = sc.className,
                                    shortcutId = sc.id,
                                    label = sc.label,
                                    userSerial = sc.userSerial
                                )
                                val msg = when (res) {
                                    HomePlacementResult.PLACED -> "Pinned ${sc.label} to Home"
                                    HomePlacementResult.ALREADY_PLACED -> "${sc.label} is already on Home"
                                    HomePlacementResult.PAGE_FULL -> "Current Home page is full"
                                    HomePlacementResult.PAGE_MISSING -> "Home page not found"
                                }
                                Toast.makeText(this@MainLauncherActivity, msg, Toast.LENGTH_SHORT).show()
                            }
                            animateDrawerTo(0f)
                        },
                        isExternalDragActive = isHomeDraggingDrawer || isDrawerDragInFlight,
                        isDrawerDragInFlight = isDrawerDragInFlight,
                        sheetHeightOverridePx = drawerTravelPx,
                        onSheetProgressDrag = { nextProgress ->
                            scope.launch(Dispatchers.Main.immediate) { drawerAnim.snapTo(nextProgress.coerceIn(0f, 1f)) }
                        },
                        onSheetDragEnd = { velocityY ->
                            val keepOpen = when {
                                velocityY > 320f -> false
                                velocityY < -220f -> true
                                else -> drawerAnim.value > 0.65f
                            }
                            animateDrawerTo(if (keepOpen) 1f else 0f, velocityY)
                        },
                        onLaunchApp = { app ->
                            container.appsRepository.launchApp(app.key)
                            animateDrawerTo(0f)
                        },
                        onPlaceOnHome = { app ->
                            placeAppOnCurrentPage(app, currentHomePageId)
                            animateDrawerTo(0f)
                        },
                        onAddToShelf = { app ->
                            pickShelfTargetApp = app
                        },
                        onStartAppDrag = { app, rootPos ->
                            isDrawerDragInFlight = true
                            drawerDragBridge.onStart?.invoke(app, rootPos)
                            animateDrawerTo(0f)
                        },
                        onMoveAppDrag = { rootPos, vx ->
                            drawerDragBridge.onMove?.invoke(rootPos, vx)
                        },
                        onEndAppDrag = {
                            drawerDragBridge.onEnd?.invoke()
                            isDrawerDragInFlight = false
                        },
                        onCancelAppDrag = {
                            drawerDragBridge.onCancel?.invoke()
                            isDrawerDragInFlight = false
                        },
                        onAppInfo = { app ->
                            container.appsRepository.openAppInfo(app.key)
                        },
                        canUninstallApp = { app ->
                            container.appsRepository.canUninstallApp(app.key)
                        },
                        onUninstallApp = { app ->
                            container.appsRepository.uninstallApp(app.key)
                        },
                        onOpenSettings = {
                            animateDrawerTo(0f)
                            runCatching {
                                startActivity(
                                    Intent(Settings.ACTION_SETTINGS)
                                        .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                                )
                            }
                        },
                        modifier = Modifier.fillMaxSize()
                    )
                }

                AnimatedVisibility(
                    visible = showSettings,
                    enter = fadeIn(tween(220)) + slideInVertically(tween(240)) { it / 14 },
                    exit = fadeOut(tween(180)) + slideOutVertically(tween(180)) { it / 14 }
                ) {
                    SettingsSheet(
                        settingsRepository = container.settingsRepository,
                        workspaceRepository = container.workspaceRepository,
                        wizLightController = container.wizLightController,
                        iconResolver = container.iconResolver,
                        todoRepository = container.todoRepository,
                        todoSettingsRepository = container.todoSettingsRepository,
                        onDismiss = { showSettings = false },
                        modifier = Modifier.fillMaxSize()
                    )
                }

                val targetAppForShelf = pickShelfTargetApp
                if (targetAppForShelf != null) {
                    PickShelfSheet(
                        app = targetAppForShelf,
                        shelves = shelves,
                        onPickShelf = { shelf ->
                            pickShelfTargetApp = null
                            container.workspaceRepository.addAppsToShelf(shelf.id, listOf(targetAppForShelf)) { added ->
                                val msg = if (added > 0) "Added ${targetAppForShelf.label} to ${shelf.title}" else "${targetAppForShelf.label} is already in ${shelf.title}"
                                Toast.makeText(this@MainLauncherActivity, msg, Toast.LENGTH_SHORT).show()
                            }
                            animateDrawerTo(0f)
                        },
                        onCreateNewShelf = {
                            pickShelfTargetApp = null
                            activeShelfEditor = ShelfEditorMode.Create(initialApps = listOf(targetAppForShelf))
                        },
                        onDismiss = { pickShelfTargetApp = null },
                        modifier = Modifier.fillMaxSize()
                    )
                }

                val shelfEditorMode = activeShelfEditor
                if (shelfEditorMode != null) {
                    ShelfEditorSheet(
                        mode = shelfEditorMode,
                        allApps = allApps,
                        placedKeys = placedKeys,
                        settings = settings,
                        iconResolver = container.iconResolver,
                        onDismiss = { activeShelfEditor = null },
                        onCreateShelf = { title, pageId, apps ->
                            container.workspaceRepository.createShelf(title, pageId, apps) { createdId ->
                                if (createdId != null) {
                                    Toast.makeText(this@MainLauncherActivity, "Created \"$title\"", Toast.LENGTH_SHORT).show()
                                }
                            }
                            animateDrawerTo(0f)
                        },
                        onAddAppsToShelf = { shelfId, apps ->
                            container.workspaceRepository.addAppsToShelf(shelfId, apps) { added ->
                                val msg = if (added == 1) "Added 1 app" else "Added $added apps"
                                Toast.makeText(this@MainLauncherActivity, msg, Toast.LENGTH_SHORT).show()
                            }
                        },
                        onRenameShelf = { shelfId, newTitle ->
                            container.workspaceRepository.renameShelf(shelfId, newTitle)
                        },
                        modifier = Modifier.fillMaxSize()
                    )
                }
                }

                val isSleeping by BiometricSleepLockController.isSleeping.collectAsState()
                if (isSleeping) {
                    BackHandler(enabled = true) {
                        BiometricSleepLockController.restoreIfNeeded(this@MainLauncherActivity, this@MainLauncherActivity)
                    }
                    Box(
                        modifier = Modifier
                            .fillMaxSize()
                            .background(Color.Black)
                            .clickable(
                                interactionSource = remember { MutableInteractionSource() },
                                indication = null
                            ) {
                                // Absorb accidental brushes so the phone still sleeps; Back cancels explicitly.
                            }
                    )
                }
            }
            }
        }
    }

    override fun onStart() {
        super.onStart()
        container.widgetHost.startListeningSafe()
        container.obsidianTodoBridge.startObserving()
    }

    override fun onResume() {
        super.onResume()
        refreshPixelHomeLiveWallpaperState()
        BiometricSleepLockController.restoreIfNeeded(this, this)
        NotificationBadgeStore.requestRebindIfEnabled(this)
        container.obsidianTodoBridge.refresh()
        tryTriggerUnlockReveal("onResume")
    }

    override fun onPause() {
        val km = getSystemService(KeyguardManager::class.java)
        val pm = getSystemService(PowerManager::class.java)
        if (km?.isKeyguardLocked == true || pm?.isInteractive == false) {
            markLockedForReveal("onPause")
        }
        super.onPause()
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) {
            tryTriggerUnlockReveal("onWindowFocusChanged(true)")
        } else {
            val km = getSystemService(KeyguardManager::class.java)
            val pm = getSystemService(PowerManager::class.java)
            if (km?.isKeyguardLocked == true || pm?.isInteractive == false) {
                markLockedForReveal("onWindowFocusChanged(false)")
            }
        }
    }

    override fun onStop() {
        BiometricSleepLockController.restoreIfNeeded(this, this)
        val km = getSystemService(KeyguardManager::class.java)
        val pm = getSystemService(PowerManager::class.java)
        if (km?.isKeyguardLocked == true || pm?.isInteractive == false) {
            markLockedForReveal("onStop")
        }
        super.onStop()
        container.obsidianTodoBridge.stopObserving()
        container.widgetHost.stopListeningSafe()
    }

    override fun onDestroy() {
        BiometricSleepLockController.restoreIfNeeded(this, this)
        runCatching { unregisterReceiver(screenStateReceiver) }
        container.widgetHost.clearViewsSafe()
        super.onDestroy()
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        pendingWidget?.let { p ->
            outState.putInt(KEY_PENDING_WIDGET_ID, p.appWidgetId)
            outState.putString(KEY_PENDING_WIDGET_COMPONENT, p.providerInfo.provider.flattenToString())
            outState.putInt(KEY_PENDING_PAGE_ID, p.pageId)
            outState.putInt(KEY_PENDING_COL, p.col)
            outState.putInt(KEY_PENDING_ROW, p.row)
            outState.putInt(KEY_PENDING_COL_SPAN, p.colSpan)
            outState.putInt(KEY_PENDING_ROW_SPAN, p.rowSpan)
            outState.putBoolean(KEY_PENDING_RECONFIGURE, p.isReconfigure)
            outState.putLong(KEY_PENDING_REPLACE_ID, p.replaceItemId ?: -1L)
        }
    }

    private fun restorePendingWidget(savedInstanceState: Bundle?) {
        if (savedInstanceState == null || !savedInstanceState.containsKey(KEY_PENDING_WIDGET_ID)) return
        val widgetId = savedInstanceState.getInt(KEY_PENDING_WIDGET_ID, -1)
        val compStr = savedInstanceState.getString(KEY_PENDING_WIDGET_COMPONENT) ?: return
        val comp = ComponentName.unflattenFromString(compStr) ?: return
        val info = container.widgetHost.getInstalledProviders().firstOrNull { it.provider == comp } ?: run {
            if (!savedInstanceState.getBoolean(KEY_PENDING_RECONFIGURE, false) && widgetId > 0) {
                container.widgetHost.deleteId(widgetId)
            }
            return
        }
        val replaceRaw = savedInstanceState.getLong(KEY_PENDING_REPLACE_ID, -1L)
        pendingWidget = PendingWidgetPlacement(
            appWidgetId = widgetId,
            providerInfo = info,
            pageId = savedInstanceState.getInt(KEY_PENDING_PAGE_ID, 0),
            col = savedInstanceState.getInt(KEY_PENDING_COL, 0),
            row = savedInstanceState.getInt(KEY_PENDING_ROW, 0),
            colSpan = savedInstanceState.getInt(KEY_PENDING_COL_SPAN, 2),
            rowSpan = savedInstanceState.getInt(KEY_PENDING_ROW_SPAN, 2),
            isReconfigure = savedInstanceState.getBoolean(KEY_PENDING_RECONFIGURE, false),
            replaceItemId = replaceRaw.takeIf { it > 0L }
        )
    }

    private fun abandonPendingWidgetIfNeeded() {
        val prev = pendingWidget ?: return
        pendingWidget = null
        if (!prev.isReconfigure && prev.appWidgetId > 0) {
            container.widgetHost.deleteId(prev.appWidgetId)
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        if (Intent.ACTION_MAIN == intent.action && intent.hasCategory(Intent.CATEGORY_HOME)) {
            externalCollapseRequest++
            jumpToHomeTrigger++
        }
    }

    @Suppress("DEPRECATION")
    @Deprecated("Required by AppWidgetHost.startAppWidgetConfigureActivityForResult")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode == REQUEST_CONFIGURE_WIDGET) {
            val pending = pendingWidget ?: return
            pendingWidget = null
            if (resultCode == RESULT_OK) {
                if (!pending.isReconfigure) {
                    commitWidget(pending)
                }
            } else if (!pending.isReconfigure) {
                container.widgetHost.deleteId(pending.appWidgetId)
            }
        }
    }

    private fun startAddWidgetFlow(
        info: AppWidgetProviderInfo,
        pageId: Int,
        col: Int,
        row: Int,
        gridCols: Int,
        gridRows: Int
    ) {
        abandonPendingWidgetIfNeeded()
        val density = resources.displayMetrics.density
        val approxCellW = (resources.displayMetrics.widthPixels / density - 32f) / gridCols
        val approxCellH = ((resources.displayMetrics.heightPixels / density) * 0.72f) / gridRows
        val spanX = if (info.targetCellWidth > 0) {
            info.targetCellWidth.coerceIn(1, gridCols)
        } else {
            ceil((info.minWidth / density) / approxCellW).toInt().coerceIn(1, gridCols)
        }
        val spanY = if (info.targetCellHeight > 0) {
            info.targetCellHeight.coerceIn(1, gridRows)
        } else {
            ceil((info.minHeight / density) / approxCellH).toInt().coerceIn(1, gridRows)
        }

        val safeCol = col.coerceIn(0, (gridCols - spanX).coerceAtLeast(0))
        val safeRow = row.coerceIn(0, (gridRows - spanY).coerceAtLeast(0))

        val appWidgetId = container.widgetHost.allocateId()
        val placement = PendingWidgetPlacement(
            appWidgetId = appWidgetId,
            providerInfo = info,
            pageId = pageId,
            col = safeCol,
            row = safeRow,
            colSpan = spanX,
            rowSpan = spanY
        )
        pendingWidget = placement

        if (container.widgetHost.bindIfAllowed(appWidgetId, info.provider)) {
            configureOrCommitWidget(placement)
        } else {
            runCatching {
                bindWidgetLauncher.launch(container.widgetHost.createBindIntent(appWidgetId, info.provider))
            }.onFailure {
                pendingWidget = null
                container.widgetHost.deleteId(appWidgetId)
                Toast.makeText(this, "Unable to bind widget", Toast.LENGTH_SHORT).show()
            }
        }
    }

    private fun startActivatePlaceholderWidgetFlow(
        widget: GridItem.WidgetItem,
        info: AppWidgetProviderInfo
    ) {
        abandonPendingWidgetIfNeeded()
        val appWidgetId = container.widgetHost.allocateId()
        val placement = PendingWidgetPlacement(
            appWidgetId = appWidgetId,
            providerInfo = info,
            pageId = widget.pageId,
            col = widget.col,
            row = widget.row,
            colSpan = widget.colSpan,
            rowSpan = widget.rowSpan,
            replaceItemId = widget.id
        )
        pendingWidget = placement
        if (container.widgetHost.bindIfAllowed(appWidgetId, info.provider)) {
            configureOrCommitWidget(placement)
        } else {
            runCatching {
                bindWidgetLauncher.launch(container.widgetHost.createBindIntent(appWidgetId, info.provider))
            }.onFailure {
                pendingWidget = null
                container.widgetHost.deleteId(appWidgetId)
                Toast.makeText(this, "Unable to activate widget", Toast.LENGTH_SHORT).show()
            }
        }
    }

    private fun configureOrCommitWidget(pending: PendingWidgetPlacement) {
        val optionalConfig = (pending.providerInfo.widgetFeatures and
            AppWidgetProviderInfo.WIDGET_FEATURE_CONFIGURATION_OPTIONAL) != 0
        if (pending.providerInfo.configure != null && !optionalConfig) {
            runCatching {
                container.widgetHost.startAppWidgetConfigureActivityForResult(
                    this,
                    pending.appWidgetId,
                    0,
                    REQUEST_CONFIGURE_WIDGET,
                    null
                )
            }.onFailure {
                pendingWidget = null
                if (!pending.isReconfigure && pending.appWidgetId > 0) {
                    container.widgetHost.deleteId(pending.appWidgetId)
                }
                Toast.makeText(this, "Widget configuration unavailable", Toast.LENGTH_SHORT).show()
            }
        } else {
            pendingWidget = null
            commitWidget(pending)
        }
    }

    private fun commitWidget(pending: PendingWidgetPlacement) {
        if (pending.replaceItemId != null) {
            container.workspaceRepository.bindPlaceholderWidget(
                itemId = pending.replaceItemId,
                newAppWidgetId = pending.appWidgetId
            )
            return
        }
        val label = pending.providerInfo.loadLabel(packageManager) ?: "Widget"
        container.workspaceRepository.addWidgetItem(
            pageId = pending.pageId,
            col = pending.col,
            row = pending.row,
            colSpan = pending.colSpan,
            rowSpan = pending.rowSpan,
            appWidgetId = pending.appWidgetId,
            providerPackage = pending.providerInfo.provider.packageName,
            providerClass = pending.providerInfo.provider.className,
            label = label
        )
    }

    private fun placeAppOnCurrentPage(
        app: AppEntry,
        pageId: Int
    ) {
        container.workspaceRepository.placeAppOnFirstFreeCell(pageId, app) { result ->
            val msg = when (result) {
                HomePlacementResult.PLACED -> "Placed ${app.label} on Home"
                HomePlacementResult.ALREADY_PLACED -> "${app.label} is already on Home"
                HomePlacementResult.PAGE_FULL -> "Current page is full — add a Left/Right page"
                HomePlacementResult.PAGE_MISSING -> "Home page unavailable — try another page"
            }
            Toast.makeText(this, msg, Toast.LENGTH_SHORT).show()
        }
    }

    companion object {
        private const val REQUEST_CONFIGURE_WIDGET = 2001
        private const val KEY_PENDING_WIDGET_ID = "pending_widget_id"
        private const val KEY_PENDING_WIDGET_COMPONENT = "pending_widget_component"
        private const val KEY_PENDING_PAGE_ID = "pending_page_id"
        private const val KEY_PENDING_COL = "pending_col"
        private const val KEY_PENDING_ROW = "pending_row"
        private const val KEY_PENDING_COL_SPAN = "pending_col_span"
        private const val KEY_PENDING_ROW_SPAN = "pending_row_span"
        private const val KEY_PENDING_RECONFIGURE = "pending_reconfigure"
        private const val KEY_PENDING_REPLACE_ID = "pending_replace_id"
    }
}
