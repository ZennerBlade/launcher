package com.obsidian.launcher

import android.appwidget.AppWidgetProviderInfo
import android.content.ComponentName
import android.content.Intent
import android.os.Build
import android.os.Bundle
import android.provider.Settings
import android.view.WindowManager
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutVertically
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.asPaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.statusBars
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.RoundRect
import androidx.compose.ui.graphics.ClipOp
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.drawscope.clipPath
import androidx.compose.ui.graphics.layer.drawLayer
import androidx.compose.ui.graphics.rememberGraphicsLayer
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.unit.dp
import androidx.core.view.WindowCompat
import com.obsidian.launcher.core.data.HomePlacementResult
import com.obsidian.launcher.core.model.AppEntry
import com.obsidian.launcher.core.model.GridItem
import com.obsidian.launcher.feature.drawer.DrawerSheetHost
import com.obsidian.launcher.feature.home.HomeWorkspaceScreen
import com.obsidian.launcher.feature.hub.WidgetSidebarHost
import com.obsidian.launcher.feature.settings.SettingsSheet
import com.obsidian.launcher.feature.shelves.PickShelfSheet
import com.obsidian.launcher.feature.shelves.ShelfEditorMode
import com.obsidian.launcher.feature.shelves.ShelfEditorSheet
import com.obsidian.launcher.ui.theme.ObsidianTheme
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlin.math.abs
import kotlin.math.ceil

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
        enableEdgeToEdge()
        WindowCompat.setDecorFitsSystemWindows(window, false)
        window.addFlags(WindowManager.LayoutParams.FLAG_SHOW_WALLPAPER)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.VANILLA_ICE_CREAM) {
            window.isFrameRatePowerSavingsBalanced = true
        }
        restorePendingWidget(savedInstanceState)

        setContent {
            ObsidianTheme {
            val scope = rememberCoroutineScope()
            val density = LocalDensity.current
            val drawerAnim = remember { Animatable(0f) }
            val sidebarAnim = remember { Animatable(0f) }

            val allApps by container.appsRepository.allApps.collectAsState()
            val placedKeys by container.workspaceRepository.placedKeys.collectAsState()
            val settings by container.settingsRepository.settings.collectAsState()
            val items by container.workspaceRepository.items.collectAsState()
            val shelves by container.workspaceRepository.shelves.collectAsState()

            var currentHomePageId by remember { mutableIntStateOf(settings.defaultHomePageId) }
            var showSettings by remember { mutableStateOf(false) }
            var activeShelfEditor by remember { mutableStateOf<ShelfEditorMode?>(null) }
            var pickShelfTargetApp by remember { mutableStateOf<AppEntry?>(null) }
            var sidebarWidgetPickerTrigger by remember { mutableIntStateOf(0) }
            var isHomeDraggingDrawer by remember { mutableStateOf(false) }

            val openSpringSpec = remember {
                spring<Float>(dampingRatio = 0.88f, stiffness = 480f)
            }
            val sidebarOpenSpringSpec = remember {
                spring<Float>(dampingRatio = 0.90f, stiffness = 460f)
            }
            val sidebarCloseSpringSpec = remember {
                spring<Float>(dampingRatio = 0.92f, stiffness = 520f)
            }
            val closeSpringSpec = remember {
                spring<Float>(dampingRatio = 0.94f, stiffness = 620f)
            }

            BoxWithConstraints(modifier = Modifier.fillMaxSize()) {
                val statusTopPx = WindowInsets.statusBars.getTop(density).toFloat()
                val extraTopPx = with(density) { 8.dp.toPx() }
                val drawerTravelPx = (constraints.maxHeight.toFloat() - statusTopPx - extraTopPx)
                    .coerceAtLeast(with(density) { 300.dp.toPx() })
                val sidebarWidthPx = (constraints.maxWidth.toFloat() * 0.92f).coerceAtLeast(1f)
                val minOpenPx = with(density) { 48.dp.toPx() }
                val homeSurfaceLayer = rememberGraphicsLayer()
                val sidebarClipPath = remember { Path() }
                val sidebarCornerPx = with(density) { 30.dp.toPx() }
                val sidebarTopInsetDp = WindowInsets.statusBars.asPaddingValues().calculateTopPadding() + 6.dp
                val sidebarBottomInsetDp = WindowInsets.navigationBars.asPaddingValues().calculateBottomPadding() + 4.dp
                val sidebarTopPx = with(density) { sidebarTopInsetDp.toPx() }
                val sidebarBottomPx = with(density) { sidebarBottomInsetDp.toPx() }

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

                LaunchedEffect(externalCollapseRequest) {
                    if (externalCollapseRequest > 0) {
                        isHomeDraggingDrawer = false
                        showSettings = false
                        activeShelfEditor = null
                        pickShelfTargetApp = null
                        launch { sidebarAnim.animateTo(0f, animationSpec = tween(180)) }
                        drawerAnim.animateTo(0f, animationSpec = closeSpringSpec)
                    }
                }

                BackHandler(
                    enabled = activeShelfEditor != null ||
                        pickShelfTargetApp != null ||
                        showSettings ||
                        sidebarAnim.value > 0.05f ||
                        drawerAnim.value > 0.05f ||
                        currentHomePageId != settings.defaultHomePageId
                ) {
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
                                sidebarClipPath.addRoundRect(
                                    RoundRect(
                                        left = rightEdge - panelW,
                                        top = sidebarTopPx,
                                        right = rightEdge,
                                        bottom = (size.height - sidebarBottomPx).coerceAtLeast(sidebarTopPx + 1f),
                                        topRightCornerRadius = CornerRadius(sidebarCornerPx, sidebarCornerPx),
                                        bottomRightCornerRadius = CornerRadius(sidebarCornerPx, sidebarCornerPx)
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
                    drawerProgressProvider = { drawerAnim.value },
                    sidebarProgressProvider = { sidebarAnim.value },
                    externalBlurProgressProvider = {
                        if (showSettings || activeShelfEditor != null || pickShelfTargetApp != null) 1f else 0f
                    },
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
                if (showDrawer) {
                    DrawerSheetHost(
                        sheetProgressProvider = { drawerAnim.value },
                        allApps = allApps,
                        placedKeys = placedKeys,
                        settings = settings,
                        iconResolver = container.iconResolver,
                        isExternalDragActive = isHomeDraggingDrawer,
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
            }
        }
    }

    override fun onStart() {
        super.onStart()
        container.widgetHost.startListeningSafe()
    }

    override fun onStop() {
        super.onStop()
        container.widgetHost.stopListeningSafe()
    }

    override fun onDestroy() {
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
