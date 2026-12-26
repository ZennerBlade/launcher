package com.obsidian.launcher.feature.drawer

import android.graphics.Paint as AndroidPaint
import android.graphics.RectF
import android.graphics.RenderEffect
import android.graphics.Shader
import androidx.activity.compose.BackHandler
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectVerticalDragGestures
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.asPaddingValues
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.ime
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.statusBars
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.union
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.GridItemSpan
import androidx.compose.foundation.lazy.grid.LazyGridState
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.lazy.grid.rememberLazyGridState
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asComposeRenderEffect
import androidx.compose.ui.graphics.drawscope.drawIntoCanvas
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.layer.drawLayer
import androidx.compose.ui.graphics.nativeCanvas
import androidx.compose.ui.graphics.rememberGraphicsLayer
import androidx.compose.ui.input.nestedscroll.NestedScrollConnection
import androidx.compose.ui.input.nestedscroll.NestedScrollSource
import androidx.compose.ui.input.nestedscroll.nestedScroll
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.input.pointer.util.VelocityTracker
import androidx.compose.ui.layout.LayoutCoordinates
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.Velocity
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.util.lerp
import com.obsidian.launcher.core.icons.IconResolver
import com.obsidian.launcher.core.model.AppEntry
import com.obsidian.launcher.core.model.ComponentKey
import com.obsidian.launcher.core.model.LauncherSettings
import com.obsidian.launcher.core.shortcuts.AppShortcutRepository
import com.obsidian.launcher.ui.components.ObsidianCircleIconButton
import com.obsidian.launcher.ui.components.ObsidianPillChip
import com.obsidian.launcher.ui.components.ObsidianSearchPill
import com.obsidian.launcher.ui.components.opticalEdgeFade
import com.obsidian.launcher.ui.components.rememberOverlayProgressDecay
import com.obsidian.launcher.ui.glass.GlassColors
import com.obsidian.launcher.ui.glass.LauncherIcons
import com.obsidian.launcher.ui.glass.SpotlightContextMenuOverlay
import com.obsidian.launcher.ui.glass.SpotlightMenuAction
import com.obsidian.launcher.ui.glass.SpotlightShortcutItem
import com.obsidian.launcher.ui.glass.homeBackdropBlur
import com.obsidian.launcher.ui.theme.LocalLauncherTheme
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityFontFamily
import com.obsidian.launcher.ui.theme.thickglass.LocalThickGlassBackdrop
import kotlinx.coroutines.launch
import kotlin.math.roundToInt

private sealed interface DrawerGridRow {
    val key: String

    data class SectionHeader(val letter: Char) : DrawerGridRow {
        override val key: String = "header_$letter"
    }

    data class AppRow(val app: AppEntry) : DrawerGridRow {
        override val key: String = app.key.toStorageString()
    }
}

private data class AppContextTarget(
    val app: AppEntry,
    val boundsInHost: Rect
)

/**
 * Smoked Obsidian Double-Bezel App Drawer sheet hosting:
 * - 1:1 vertical drag-down collapse (handle + NestedScrollConnection) and Close button
 * - Two-tab HorizontalPager (`Remaining` vs `All Apps`) with fluid [DrawerTabSwitcher]
 * - Bottom-thumb or top-header frosted Search Pill
 * - Right-edge Wave-to-Bubble [AlphabetFastScroller]
 * - Single-RenderNode Depth-of-Field [SpotlightGridOverlay]
 * - Compact frosted [GlassPopupCard] on app long-press (`Place on Home` / `App Info`)
 *
 * Contract:
 * - [onSheetProgressDrag] receives the updated clamped target `sheetProgress` in `0f..1f`.
 * - [onSheetDragEnd] receives vertical release velocity in `px/s` (`> 0f` = downward toward close).
 */
@Composable
fun DrawerSheetHost(
    sheetProgressProvider: () -> Float,
    allApps: List<AppEntry>,
    placedKeys: Set<ComponentKey>,
    settings: LauncherSettings,
    iconResolver: IconResolver,
    appShortcutRepository: AppShortcutRepository? = null,
    unreadCounts: Map<String, Int> = emptyMap(),
    onLaunchShortcut: (SpotlightShortcutItem) -> Unit = {},
    onPinShortcutToHome: (SpotlightShortcutItem) -> Unit = {},
    isExternalDragActive: Boolean = false,
    isDrawerDragInFlight: Boolean = false,
    sheetHeightOverridePx: Float = 0f,
    onSheetProgressDrag: (Float) -> Unit,
    onSheetDragEnd: (Float) -> Unit,
    onLaunchApp: (AppEntry) -> Unit,
    onPlaceOnHome: (AppEntry) -> Unit,
    onAddToShelf: (AppEntry) -> Unit = {},
    onStartAppDrag: (AppEntry, Offset) -> Unit = { _, _ -> },
    onMoveAppDrag: (Offset, Float) -> Unit = { _, _ -> },
    onEndAppDrag: () -> Unit = {},
    onCancelAppDrag: () -> Unit = {},
    onAppInfo: (AppEntry) -> Unit,
    canUninstallApp: (AppEntry) -> Boolean = { false },
    onUninstallApp: (AppEntry) -> Unit = {},
    onOpenSettings: () -> Unit,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    val pagerState = rememberPagerState(initialPage = 0, pageCount = { 2 })

    var searchQuery by remember { mutableStateOf("") }
    var activeScrubLetter by remember { mutableStateOf<Char?>(null) }
    var lastScrubLetter by remember { mutableStateOf<Char?>(null) }
    var contextTarget by remember { mutableStateOf<AppContextTarget?>(null) }

    val scope = rememberCoroutineScope()
    val focusManager = LocalFocusManager.current

    val remainingGridState = rememberLazyGridState()
    val allAppsGridState = rememberLazyGridState()

    LaunchedEffect(pagerState.currentPage) {
        activeScrubLetter = null
    }

    LaunchedEffect(activeScrubLetter) {
        if (activeScrubLetter != null) {
            lastScrubLetter = activeScrubLetter
        }
    }

    val enterBlurSpec = remember { spring<Float>(dampingRatio = 0.9f, stiffness = 520f) }
    val exitBlurSpec = remember { spring<Float>(dampingRatio = 1f, stiffness = 260f) }
    val blurProgressState = animateFloatAsState(
        targetValue = if (activeScrubLetter != null) 1f else 0f,
        animationSpec = if (activeScrubLetter != null) enterBlurSpec else exitBlurSpec,
        label = "drawerSpotlightBlur"
    )

    val remainingBase = remember(allApps, placedKeys) {
        allApps.filterNot { it.key in placedKeys }
    }
    val remainingFiltered = remember(remainingBase, searchQuery) {
        val q = searchQuery.trim()
        if (q.isEmpty()) remainingBase else remainingBase.filter { it.label.contains(q, ignoreCase = true) }
    }
    val allFiltered = remember(allApps, searchQuery) {
        val q = searchQuery.trim()
        if (q.isEmpty()) allApps else allApps.filter { it.label.contains(q, ignoreCase = true) }
    }

    val remainingRows = remember(remainingFiltered) {
        remainingFiltered.map { DrawerGridRow.AppRow(it) }
    }
    val allAppsRows = remember(allFiltered, searchQuery) {
        if (searchQuery.isNotBlank()) {
            allFiltered.map { DrawerGridRow.AppRow(it) }
        } else {
            buildList<DrawerGridRow>(allFiltered.size + 26) {
                var prevLetter: Char? = null
                for (app in allFiltered) {
                    if (app.sortLetter != prevLetter) {
                        add(DrawerGridRow.SectionHeader(app.sortLetter))
                        prevLetter = app.sortLetter
                    }
                    add(DrawerGridRow.AppRow(app))
                }
            }
        }
    }

    val activeSections = remember(pagerState.currentPage, remainingFiltered, allFiltered) {
        val source = if (pagerState.currentPage == 0) remainingFiltered else allFiltered
        source.map { it.sortLetter }.distinct()
    }

    var sheetHeightPx by remember { mutableFloatStateOf(if (sheetHeightOverridePx > 0f) sheetHeightOverridePx else 1800f) }
    val effectiveSheetHeightPx = if (sheetHeightOverridePx > 0f) sheetHeightOverridePx else sheetHeightPx
    val hostCoordinatesHolder = remember { arrayOfNulls<LayoutCoordinates>(1) }

    val currentProgressProvider by rememberUpdatedState(sheetProgressProvider)
    val currentSheetHeightPx by rememberUpdatedState(effectiveSheetHeightPx)
    val currentOnDrag by rememberUpdatedState(onSheetProgressDrag)
    val currentOnDragEnd by rememberUpdatedState(onSheetDragEnd)

    val drawerNestedScroll = remember {
        object : NestedScrollConnection {
            override fun onPreScroll(available: Offset, source: NestedScrollSource): Offset {
                if (source != NestedScrollSource.UserInput) return Offset.Zero
                val p = currentProgressProvider()
                if (p < 0.999f && available.y != 0f) {
                    val h = currentSheetHeightPx.coerceAtLeast(1f)
                    val deltaProgress = -available.y / h
                    val next = (p + deltaProgress).coerceIn(0f, 1f)
                    val consumedProgress = next - p
                    val consumedY = -consumedProgress * h
                    currentOnDrag(next)
                    return Offset(0f, consumedY)
                }
                return Offset.Zero
            }

            override fun onPostScroll(
                consumed: Offset,
                available: Offset,
                source: NestedScrollSource
            ): Offset {
                if (source == NestedScrollSource.UserInput && available.y > 0f) {
                    val h = currentSheetHeightPx.coerceAtLeast(1f)
                    val next = (currentProgressProvider() - available.y / h).coerceIn(0f, 1f)
                    currentOnDrag(next)
                    return Offset(0f, available.y)
                }
                return Offset.Zero
            }

            override suspend fun onPreFling(available: Velocity): Velocity {
                if (currentProgressProvider() < 0.999f) {
                    currentOnDragEnd(available.y)
                    return Velocity(0f, available.y)
                }
                return Velocity.Zero
            }
        }
    }

    val openContextForApp: (AppEntry, LayoutCoordinates) -> Unit = { app, cellCoords ->
        val rootCoords = hostCoordinatesHolder[0]
        if (rootCoords != null && rootCoords.isAttached && cellCoords.isAttached) {
            focusManager.clearFocus()
            contextTarget = AppContextTarget(
                app = app,
                boundsInHost = rootCoords.localBoundingBoxOf(cellCoords, clipBounds = false)
            )
        }
    }

    val density = LocalDensity.current
    val statusBarTopDp = WindowInsets.statusBars.asPaddingValues().calculateTopPadding()
    val navBarBottomDp = WindowInsets.navigationBars.asPaddingValues().calculateBottomPadding()
    val bottomBarInsets = WindowInsets.navigationBars.union(WindowInsets.ime)
    val bottomInsetDp = bottomBarInsets.asPaddingValues().calculateBottomPadding()
    val isImeVisible = WindowInsets.ime.getBottom(density) > 0

    LaunchedEffect(isImeVisible, searchQuery.isNotBlank(), activeSections.isEmpty()) {
        if (isImeVisible || searchQuery.isNotBlank() || activeSections.isEmpty()) {
            activeScrubLetter = null
        }
    }

    BackHandler(enabled = searchQuery.isNotEmpty() && contextTarget == null) {
        searchQuery = ""
        focusManager.clearFocus()
    }

    val maxTravelPx = with(density) { 140.dp.toPx() }

    Box(
        modifier = modifier
            .fillMaxSize()
            .onGloballyPositioned { coords -> hostCoordinatesHolder[0] = coords }
            .onSizeChanged { size ->
                if (size.height > 0) sheetHeightPx = size.height.toFloat()
            }
    ) {
        val drawerSurfaces = LocalLauncherTheme.current.surfaces
        val thickGlassBackdrop = LocalThickGlassBackdrop.current
        val wallpaperPaint = remember { AndroidPaint(AndroidPaint.FILTER_BITMAP_FLAG) }
        val wallpaperDestRect = remember { RectF() }
        val drawerBgBrush = remember(
            drawerSurfaces.drawerBgTop,
            drawerSurfaces.drawerBgMid,
            drawerSurfaces.drawerBgBottom
        ) {
            Brush.verticalGradient(
                0.0f to drawerSurfaces.drawerBgTop,
                0.50f to drawerSurfaces.drawerBgMid,
                1.0f to drawerSurfaces.drawerBgBottom
            )
        }
        val backdropInteraction = remember { MutableInteractionSource() }
        Box(
            modifier = Modifier
                .fillMaxSize()
                .graphicsLayer { alpha = (sheetProgressProvider() / 0.35f).coerceIn(0f, 1f) }
                .drawBehind {
                    val frostedBmp = if (drawerSurfaces.useThickMoldedGlass) thickGlassBackdrop?.frostedBitmap else null
                    if (frostedBmp != null && thickGlassBackdrop != null) {
                        val screenW = thickGlassBackdrop.screenWidthPx.coerceAtLeast(1f)
                        val screenH = thickGlassBackdrop.screenHeightPx.coerceAtLeast(1f)
                        val bmpW = frostedBmp.width.toFloat().coerceAtLeast(1f)
                        val bmpH = frostedBmp.height.toFloat().coerceAtLeast(1f)
                        val cropScale = maxOf(screenW / bmpW, screenH / bmpH)
                        val cropOffX = (screenW - bmpW * cropScale) * 0.5f
                        val cropOffY = (screenH - bmpH * cropScale) * 0.5f
                        wallpaperDestRect.set(
                            cropOffX,
                            cropOffY,
                            cropOffX + bmpW * cropScale,
                            cropOffY + bmpH * cropScale
                        )
                        drawIntoCanvas { canvas ->
                            canvas.nativeCanvas.drawBitmap(frostedBmp, null, wallpaperDestRect, wallpaperPaint)
                        }
                    }
                }
                .background(drawerBgBrush)
                .drawBehind {
                    if (drawerSurfaces.usePixelChrome) {
                        // Ultra-subtle 18dp blueprint pixel dot-matrix
                        val step = 18.dp.toPx()
                        val dotSize = 1.5.dp.toPx()
                        val dotColor = Color(0x14A8BEF5)
                        var y = step * 0.5f
                        while (y < size.height) {
                            var x = step * 0.5f
                            while (x < size.width) {
                                drawRect(dotColor, Offset(x, y), Size(dotSize, dotSize))
                                x += step
                            }
                            y += step
                        }
                        // Quiet static pixel city skyline horizon behind search bar (0% idle cost)
                        val horizonH = 110.dp.toPx()
                        val baseY = size.height
                        val towerCol = Color(0xFF0A1024)
                        val litBlue = Color(0xFF263763)
                        val litGold = Color(0xFF5A4522)
                        val blocks = floatArrayOf(
                            0.00f, 0.08f, 0.56f,
                            0.08f, 0.16f, 0.78f,
                            0.16f, 0.24f, 0.42f,
                            0.24f, 0.34f, 0.88f,
                            0.34f, 0.42f, 0.52f,
                            0.42f, 0.52f, 0.96f,
                            0.52f, 0.61f, 0.62f,
                            0.61f, 0.70f, 0.82f,
                            0.70f, 0.79f, 0.48f,
                            0.79f, 0.89f, 0.76f,
                            0.89f, 1.00f, 0.54f
                        )
                        for (i in blocks.indices step 3) {
                            val left = blocks[i] * size.width
                            val right = blocks[i + 1] * size.width
                            val h = blocks[i + 2] * horizonH
                            drawRect(towerCol, Offset(left, baseY - h), Size(right - left + 1f, h))
                        }
                        val winSz = 2.5.dp.toPx()
                        val windows = floatArrayOf(
                            0.11f, 0.62f, 0f,
                            0.13f, 0.48f, 1f,
                            0.27f, 0.72f, 0f,
                            0.30f, 0.56f, 1f,
                            0.45f, 0.82f, 0f,
                            0.48f, 0.64f, 0f,
                            0.46f, 0.42f, 1f,
                            0.64f, 0.68f, 0f,
                            0.67f, 0.50f, 1f,
                            0.82f, 0.60f, 0f,
                            0.85f, 0.44f, 1f,
                            0.93f, 0.40f, 0f
                        )
                        for (i in windows.indices step 3) {
                            val wx = windows[i] * size.width
                            val wy = baseY - windows[i + 1] * horizonH
                            drawRect(
                                color = if (windows[i + 2] > 0.5f) litGold else litBlue,
                                topLeft = Offset(wx, wy),
                                size = Size(winSz, winSz)
                            )
                        }
                    }
                }
                .then(
                    if (!isExternalDragActive) {
                        Modifier.clickable(
                            interactionSource = backdropInteraction,
                            indication = null,
                            onClick = {}
                        )
                    } else {
                        Modifier
                    }
                )
        )

        val drawerBackdropLayer = rememberGraphicsLayer()
        val backdropCoordsHolder = remember { arrayOfNulls<LayoutCoordinates>(1) }
        val backdropTrigger: () -> Int = {
            (remainingGridState.firstVisibleItemIndex * 7919) xor
                remainingGridState.firstVisibleItemScrollOffset xor
                (allAppsGridState.firstVisibleItemIndex * 65537) xor
                (allAppsGridState.firstVisibleItemScrollOffset shl 8) xor
                ((pagerState.currentPageOffsetFraction * 1000f).toInt() shl 4) xor
                (searchQuery.hashCode() shl 2) xor
                (if (isImeVisible) 0x101 else 0)
        }

        val contextMenuProgress = remember { mutableFloatStateOf(0f) }
        rememberOverlayProgressDecay(
            isClosed = contextTarget == null,
            progress = contextMenuProgress
        )

        val shouldRecordDrawerBackdrop by remember {
            derivedStateOf {
                (!drawerSurfaces.useThickMoldedGlass && !drawerSurfaces.usePixelChrome) ||
                    contextTarget != null ||
                    contextMenuProgress.floatValue > 0.005f
            }
        }

        // Foreground Full-Bleed Drawer Content Stack
        Box(
            modifier = Modifier
                .fillMaxSize()
                .graphicsLayer {
                    val p = sheetProgressProvider().coerceIn(0f, 1f)
                    if (isDrawerDragInFlight) {
                        translationY = 0f
                        scaleX = 1f
                        scaleY = 1f
                        alpha = (p / 0.6f).coerceIn(0f, 1f)
                    } else {
                        translationY = maxTravelPx * (1f - p)
                        alpha = ((p - 0.08f) / 0.65f).coerceIn(0f, 1f)
                        val s = lerp(0.96f, 1f, p)
                        scaleX = s
                        scaleY = s
                    }
                }
                .homeBackdropBlur(
                    progressProvider = { contextMenuProgress.floatValue },
                    maxBlurDp = 18.dp,
                    maxScaleDelta = 0.04f
                )
        ) {
            // Layer 1 (recorded into drawerBackdropLayer on demand): Full-height grid + soft smoked base
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .onGloballyPositioned { backdropCoordsHolder[0] = it }
                    .drawWithContent {
                        if (shouldRecordDrawerBackdrop) {
                            drawerBackdropLayer.record {
                                this@drawWithContent.drawContent()
                            }
                            drawLayer(drawerBackdropLayer)
                        } else {
                            drawContent()
                        }
                    }
            ) {
                HorizontalPager(
                    state = pagerState,
                    userScrollEnabled = activeScrubLetter == null && !isDrawerDragInFlight,
                    modifier = Modifier
                        .fillMaxSize()
                        .opticalEdgeFade(
                            topZeroDp = statusBarTopDp + 4.dp,
                            topFullDp = statusBarTopDp + 22.dp,
                            bottomFullInsetDp = bottomInsetDp + (if (settings.searchAtBottom) 70.dp else 28.dp),
                            bottomZeroInsetDp = bottomInsetDp + (if (settings.searchAtBottom) 36.dp else 8.dp)
                        )
                ) { pageIndex ->
                    val rows = if (pageIndex == 0) remainingRows else allAppsRows
                    val gridState = if (pageIndex == 0) remainingGridState else allAppsGridState
                    val isCurrentPage = pagerState.currentPage == pageIndex

                    DrawerGridTabPage(
                        pageIndex = pageIndex,
                        rows = rows,
                        gridState = gridState,
                        isCurrentPage = isCurrentPage,
                        searchQuery = searchQuery,
                        activeScrubLetter = if (isCurrentPage) activeScrubLetter else null,
                        spotlightLetter = if (isCurrentPage) (activeScrubLetter ?: lastScrubLetter) else null,
                        blurProgressProvider = if (isCurrentPage) ({ blurProgressState.value }) else ({ 0f }),
                        hiddenContextKey = contextTarget?.app?.key,
                        settings = settings,
                        iconResolver = iconResolver,
                        nestedScrollConnection = drawerNestedScroll,
                        topPadding = statusBarTopDp + (if (settings.searchAtBottom) 76.dp else 134.dp),
                        bottomPadding = bottomInsetDp + (if (settings.searchAtBottom) 88.dp else 28.dp),
                        onLaunchApp = onLaunchApp,
                        onLongPressApp = openContextForApp,
                        isDragEnabled = !isExternalDragActive || isDrawerDragInFlight,
                        onStartAppDrag = { app, rootPos ->
                            contextTarget = null
                            focusManager.clearFocus()
                            onStartAppDrag(app, rootPos)
                        },
                        onMoveAppDrag = onMoveAppDrag,
                        onEndAppDrag = onEndAppDrag,
                        onCancelAppDrag = onCancelAppDrag,
                        onSwitchToAllApps = {
                            scope.launch { pagerState.animateScrollToPage(1) }
                        }
                    )
                }
            }

            // Minimal status-bar readability mask & solid cap strictly behind bottom inset (IME / nav bar)
            Box(
                modifier = Modifier
                    .align(Alignment.TopCenter)
                    .fillMaxWidth()
                    .height(statusBarTopDp + 16.dp)
                    .background(
                        Brush.verticalGradient(
                            0.0f to drawerSurfaces.drawerStatusMask,
                            1.0f to Color.Transparent
                        )
                    )
            )
            if (settings.searchAtBottom && bottomInsetDp > 0.dp) {
                Box(
                    modifier = Modifier
                        .align(Alignment.BottomCenter)
                        .fillMaxWidth()
                        .height(bottomInsetDp)
                        .background(drawerSurfaces.drawerBottomCap)
                )
            }

            // Layer 3: Floating Top Header (Segmented Tab Switcher + Gear only; drag down to close)
            Column(
                modifier = Modifier
                    .align(Alignment.TopCenter)
                    .fillMaxWidth()
                    .statusBarsPadding()
                    .padding(top = 10.dp, start = 16.dp, end = 16.dp)
                    .pointerInput(Unit) {
                        var cumulativeY = 0f
                        val tracker = VelocityTracker()
                        detectVerticalDragGestures(
                            onDragStart = {
                                cumulativeY = 0f
                                tracker.resetTracking()
                            },
                            onVerticalDrag = { change, dragAmount ->
                                change.consume()
                                cumulativeY += dragAmount
                                tracker.addPosition(change.uptimeMillis, Offset(0f, cumulativeY))
                                val h = currentSheetHeightPx.coerceAtLeast(1f)
                                val next = (currentProgressProvider() - dragAmount / h).coerceIn(0f, 1f)
                                currentOnDrag(next)
                            },
                            onDragEnd = {
                                currentOnDragEnd(tracker.calculateVelocity().y)
                            },
                            onDragCancel = {
                                currentOnDragEnd(0f)
                            }
                        )
                    }
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    DrawerTabSwitcher(
                        pagerProgressProvider = {
                            (pagerState.currentPage + pagerState.currentPageOffsetFraction).coerceIn(0f, 1f)
                        },
                        remainingCount = remainingBase.size,
                        allCount = allApps.size,
                        onSelectTab = { target ->
                            scope.launch { pagerState.animateScrollToPage(target) }
                        },
                        backdropLayer = drawerBackdropLayer,
                        backdropCoordsProvider = { backdropCoordsHolder[0] },
                        backdropTrigger = backdropTrigger,
                        modifier = Modifier.weight(1f)
                    )

                    Spacer(modifier = Modifier.width(10.dp))

                    ObsidianCircleIconButton(
                        contentDescription = "System Settings",
                        icon = LauncherIcons.Settings,
                        visualSize = 44.dp,
                        iconSize = 19.dp,
                        tint = drawerSurfaces.drawerTextPrimary,
                        backdropLayer = drawerBackdropLayer,
                        backdropCoordsProvider = { backdropCoordsHolder[0] },
                        backdropTrigger = backdropTrigger,
                        onClick = onOpenSettings
                    )
                }

                if (!settings.searchAtBottom) {
                    Spacer(modifier = Modifier.height(10.dp))
                    ObsidianSearchPill(
                        query = searchQuery,
                        placeholder = if (pagerState.currentPage == 0) {
                            "Search Remaining..."
                        } else {
                            "Search All Apps..."
                        },
                        onQueryChange = { searchQuery = it },
                        onSubmit = {
                            val list = if (pagerState.currentPage == 0) remainingFiltered else allFiltered
                            list.firstOrNull()?.let(onLaunchApp)
                        },
                        backdropLayer = drawerBackdropLayer,
                        backdropCoordsProvider = { backdropCoordsHolder[0] },
                        backdropTrigger = backdropTrigger,
                        modifier = Modifier.fillMaxWidth()
                    )
                }
            }

            // Layer 4: Seamless Right-Edge Morphing A-Z Scroller
            if (activeSections.isNotEmpty() && searchQuery.isBlank() && !isImeVisible) {
                AlphabetFastScroller(
                    sections = activeSections,
                    activeLetter = activeScrubLetter,
                    onScrubLetter = { letter ->
                        activeScrubLetter = letter
                    },
                    modifier = Modifier
                        .align(Alignment.CenterEnd)
                        .fillMaxHeight()
                        .padding(
                            top = statusBarTopDp + 52.dp,
                            bottom = navBarBottomDp + (if (settings.searchAtBottom) 56.dp else 12.dp)
                        )
                )
            }

            // Layer 5: Floating Liquid Glass Bottom Search Pill
            if (settings.searchAtBottom) {
                Box(
                    modifier = Modifier
                        .align(Alignment.BottomCenter)
                        .fillMaxWidth()
                        .windowInsetsPadding(bottomBarInsets)
                        .padding(horizontal = 16.dp, vertical = 10.dp)
                ) {
                    ObsidianSearchPill(
                        query = searchQuery,
                        placeholder = if (pagerState.currentPage == 0) {
                            "Search Remaining..."
                        } else {
                            "Search All Apps..."
                        },
                        onQueryChange = { searchQuery = it },
                        onSubmit = {
                            val list = if (pagerState.currentPage == 0) remainingFiltered else allFiltered
                            list.firstOrNull()?.let(onLaunchApp)
                        },
                        backdropLayer = drawerBackdropLayer,
                        backdropCoordsProvider = { backdropCoordsHolder[0] },
                        backdropTrigger = backdropTrigger,
                        modifier = Modifier.fillMaxWidth()
                    )
                }
            }
        }

        // Unified Spotlight Context Menu Overlay
        val activePopup = contextTarget
        if (activePopup != null) {
            val canUninstall = remember(activePopup.app.key) { canUninstallApp(activePopup.app) }
            val actions = remember(activePopup.app.key, canUninstall) {
                buildList {
                    add(SpotlightMenuAction("place_home", "Place on Home", LauncherIcons.HomeGlyph))
                    add(SpotlightMenuAction("add_shelf", "Add to Shelf", LauncherIcons.LayersStack))
                    add(SpotlightMenuAction("info", "App Info", LauncherIcons.InfoCircle))
                    if (canUninstall) {
                        add(SpotlightMenuAction("uninstall", "Uninstall", LauncherIcons.TrashBin, isDestructive = true))
                    }
                }
            }
            val drawerMenuTint = remember {
                Brush.verticalGradient(listOf(Color(0xB4141419), Color(0xC20C0C10)))
            }
            val drawerShortcuts by produceState(
                initialValue = emptyList<SpotlightShortcutItem>(),
                activePopup.app.key,
                settings.activeThemeId
            ) {
                val repo = appShortcutRepository ?: return@produceState
                value = repo.queryShortcutsForPackage(
                    packageName = activePopup.app.key.packageName,
                    userHandle = activePopup.app.userHandle,
                    limit = 4,
                    activeThemeId = settings.activeThemeId
                ).map { si ->
                    SpotlightShortcutItem(
                        id = si.id,
                        label = si.shortLabel,
                        packageName = activePopup.app.key.packageName,
                        className = activePopup.app.key.className,
                        userSerial = activePopup.app.key.userSerial,
                        iconBitmap = si.iconBitmap
                    )
                }
            }
            SpotlightContextMenuOverlay(
                anchorBounds = activePopup.boundsInHost,
                actions = actions,
                externalProgress = contextMenuProgress,
                anchorIsRootCoords = false,
                scrimAlpha = if (drawerSurfaces.useThickMoldedGlass) drawerSurfaces.menuScrimAlpha else 0.48f,
                backdropLayer = drawerBackdropLayer,
                backdropTrigger = backdropTrigger,
                backdropBlurRadius = 26.dp,
                backdropOcclusionColor = when {
                    drawerSurfaces.useThickMoldedGlass -> drawerSurfaces.menuOcclusionColor
                    drawerSurfaces.usePixelChrome -> Color(0xCC060914)
                    else -> Color(0xB80A0A0E)
                },
                tintBrush = if (drawerSurfaces.useThickMoldedGlass || drawerSurfaces.usePixelChrome) null else drawerMenuTint,
                shortcuts = drawerShortcuts,
                shortcutPermissionPrompt = if (appShortcutRepository?.hasShortcutHostPermission() == false) {
                    {
                        contextTarget = null
                        runCatching {
                            context.startActivity(
                                com.obsidian.launcher.core.system.HomeRoleHelper.createDefaultHomeIntent(context)
                            )
                        }
                    }
                } else {
                    null
                },
                onShortcutClick = { sc ->
                    contextTarget = null
                    onLaunchShortcut(sc)
                },
                onActionClick = { action ->
                    val app = activePopup.app
                    contextTarget = null
                    when (action.id) {
                        "place_home" -> onPlaceOnHome(app)
                        "add_shelf" -> onAddToShelf(app)
                        "info" -> onAppInfo(app)
                        "uninstall" -> onUninstallApp(app)
                    }
                },
                onDismiss = { contextTarget = null }
            ) {
                DrawerAppCell(
                    app = activePopup.app,
                    settings = settings,
                    iconResolver = iconResolver,
                    onClick = {},
                    onLongClick = null,
                    elevatedLabelShadow = true
                )
            }
        }
    }
}

@Composable
private fun DrawerGridTabPage(
    pageIndex: Int,
    rows: List<DrawerGridRow>,
    gridState: LazyGridState,
    isCurrentPage: Boolean,
    searchQuery: String,
    activeScrubLetter: Char?,
    spotlightLetter: Char?,
    blurProgressProvider: () -> Float,
    hiddenContextKey: ComponentKey? = null,
    settings: LauncherSettings,
    iconResolver: IconResolver,
    nestedScrollConnection: NestedScrollConnection,
    topPadding: Dp,
    bottomPadding: Dp,
    onLaunchApp: (AppEntry) -> Unit,
    onLongPressApp: (AppEntry, LayoutCoordinates) -> Unit,
    isDragEnabled: Boolean = true,
    onStartAppDrag: (AppEntry, Offset) -> Unit = { _, _ -> },
    onMoveAppDrag: (Offset, Float) -> Unit = { _, _ -> },
    onEndAppDrag: () -> Unit = {},
    onCancelAppDrag: () -> Unit = {},
    onSwitchToAllApps: () -> Unit
) {
    // Only scroll when matching app is outside the comfortable [12%, 76%] viewport band to stop scrub flicker
    LaunchedEffect(activeScrubLetter, isCurrentPage, rows) {
        if (!isCurrentPage || activeScrubLetter == null) return@LaunchedEffect
        val layoutInfo = gridState.layoutInfo
        val viewportH = layoutInfo.viewportSize.height.toFloat()
        if (viewportH > 0f) {
            val matchingKeys = buildSet {
                for (row in rows) {
                    if (row is DrawerGridRow.AppRow && row.app.sortLetter == activeScrubLetter) {
                        add(row.key)
                    }
                }
            }
            val alreadyInSafeBand = layoutInfo.visibleItemsInfo.any { info ->
                val visualTop = info.offset.y + layoutInfo.beforeContentPadding
                info.key in matchingKeys &&
                    visualTop >= viewportH * 0.12f &&
                    (visualTop + info.size.height) <= viewportH * 0.76f
            }
            if (alreadyInSafeBand) return@LaunchedEffect
        }
        val targetIndex = rows.indexOfFirst { row ->
            when (row) {
                is DrawerGridRow.SectionHeader -> row.letter == activeScrubLetter
                is DrawerGridRow.AppRow -> row.app.sortLetter == activeScrubLetter
            }
        }
        if (targetIndex >= 0) {
            val safeZoneOffset = if (viewportH > 0f) -(viewportH * 0.26f).roundToInt() else 0
            gridState.scrollToItem(targetIndex, safeZoneOffset)
        }
    }

    val isSpotlightActive by remember { derivedStateOf { blurProgressProvider() > 0.01f } }
    val matchingByKey = remember(rows, spotlightLetter, isSpotlightActive) {
        if (!isSpotlightActive || spotlightLetter == null) {
            emptyMap()
        } else {
            buildMap<Any, AppEntry> {
                for (row in rows) {
                    if (row is DrawerGridRow.AppRow && row.app.sortLetter == spotlightLetter) {
                        put(row.key, row.app)
                    }
                }
            }
        }
    }
    val overlayVisibleKeys by remember(gridState, matchingByKey) {
        derivedStateOf {
            if (matchingByKey.isEmpty()) {
                emptySet()
            } else {
                buildSet {
                    for (info in gridState.layoutInfo.visibleItemsInfo) {
                        if (info.key in matchingByKey) add(info.key)
                    }
                }
            }
        }
    }

    val cols = settings.cols.coerceIn(4, 6)
    val gridContentStartPadding = 16.dp

    Box(modifier = Modifier.fillMaxSize()) {
        if (rows.isEmpty()) {
            DrawerEmptyState(
                isRemainingTab = pageIndex == 0,
                searchQuery = searchQuery,
                onSwitchToAllApps = onSwitchToAllApps,
                modifier = Modifier.align(Alignment.Center)
            )
        } else {
            val gridBlurCache = remember { arrayOfNulls<Pair<Float, androidx.compose.ui.graphics.RenderEffect>>(1) }
            LazyVerticalGrid(
                columns = GridCells.Fixed(cols),
                state = gridState,
                contentPadding = PaddingValues(
                    start = gridContentStartPadding,
                    end = 34.dp,
                    top = topPadding,
                    bottom = bottomPadding
                ),
                horizontalArrangement = Arrangement.spacedBy(10.dp),
                verticalArrangement = Arrangement.spacedBy(16.dp),
                modifier = Modifier
                    .fillMaxSize()
                    .nestedScroll(nestedScrollConnection)
                    .graphicsLayer {
                        val bp = blurProgressProvider()
                        if (bp > 0.01f) {
                            val q = ((20.dp.toPx() * bp) * 2f).toInt() * 0.5f
                            val radiusPx = q.coerceAtLeast(0.5f)
                            val cached = gridBlurCache[0]
                            val effect = if (cached != null && cached.first == radiusPx) {
                                cached.second
                            } else {
                                RenderEffect.createBlurEffect(radiusPx, radiusPx, Shader.TileMode.CLAMP)
                                    .asComposeRenderEffect()
                                    .also { gridBlurCache[0] = radiusPx to it }
                            }
                            renderEffect = effect
                            alpha = lerp(1f, 0.20f, bp)
                            val s = lerp(1f, 0.93f, bp)
                            scaleX = s
                            scaleY = s
                        } else {
                            renderEffect = null
                            alpha = 1f
                            scaleX = 1f
                            scaleY = 1f
                        }
                    }
            ) {
                items(
                    items = rows,
                    key = { it.key },
                    contentType = { row ->
                        when (row) {
                            is DrawerGridRow.SectionHeader -> "header"
                            is DrawerGridRow.AppRow -> "app"
                        }
                    },
                    span = { row ->
                        when (row) {
                            is DrawerGridRow.SectionHeader -> GridItemSpan(maxLineSpan)
                            is DrawerGridRow.AppRow -> GridItemSpan(1)
                        }
                    }
                ) { row ->
                    when (row) {
                        is DrawerGridRow.SectionHeader -> {
                            val headerSurfaces = LocalLauncherTheme.current.surfaces
                            if (headerSurfaces.usePixelChrome) {
                                val badgeShape = remember { RoundedCornerShape(4.dp) }
                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .padding(start = 2.dp, top = 8.dp, bottom = 2.dp),
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                                ) {
                                    Box(
                                        modifier = Modifier
                                            .clip(badgeShape)
                                            .background(Color(0xFF141E3B))
                                            .border(1.dp, Color(0xFF070A14), badgeShape)
                                            .padding(1.dp)
                                            .border(1.dp, Color(0x45A8BEF5), badgeShape)
                                            .padding(horizontal = 7.dp, vertical = 2.dp),
                                        contentAlignment = Alignment.Center
                                    ) {
                                        Text(
                                            text = row.letter.toString(),
                                            color = Color(0xFFF2BA5A),
                                            fontFamily = PixelCityFontFamily,
                                            fontSize = 11.sp,
                                            fontWeight = FontWeight.Normal
                                        )
                                    }
                                    Canvas(
                                        modifier = Modifier
                                            .weight(1f)
                                            .height(1.dp)
                                    ) {
                                        val dash = 4.dp.toPx()
                                        val gap = 3.dp.toPx()
                                        var x = 0f
                                        while (x < size.width) {
                                            val frac = (x / size.width.coerceAtLeast(1f)).coerceIn(0f, 1f)
                                            val alpha = 0.45f * (1f - frac)
                                            drawRect(
                                                color = Color(0xFFA8BEF5).copy(alpha = alpha),
                                                topLeft = Offset(x, 0f),
                                                size = Size(minOf(dash, size.width - x), size.height)
                                            )
                                            x += dash + gap
                                        }
                                    }
                                }
                            } else {
                                Text(
                                    text = row.letter.toString(),
                                    color = headerSurfaces.drawerSectionHeader,
                                    fontSize = 12.sp,
                                    fontWeight = FontWeight.Bold,
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .padding(start = 6.dp, top = 6.dp, bottom = 2.dp)
                                )
                            }
                        }

                        is DrawerGridRow.AppRow -> {
                            DrawerAppCell(
                                app = row.app,
                                settings = settings,
                                iconResolver = iconResolver,
                                onClick = { onLaunchApp(row.app) },
                                onLongClick = { coords -> onLongPressApp(row.app, coords) },
                                isDragEnabled = isDragEnabled,
                                onStartDrag = { rootPos -> onStartAppDrag(row.app, rootPos) },
                                onDragMove = onMoveAppDrag,
                                onDragEnd = onEndAppDrag,
                                onDragCancel = onCancelAppDrag,
                                modifier = Modifier.graphicsLayer {
                                    val hideInBlurLayer = (isSpotlightActive && row.key in overlayVisibleKeys) ||
                                        row.app.key == hiddenContextKey
                                    alpha = if (hideInBlurLayer) 0f else 1f
                                }
                            )
                        }
                    }
                }
            }

            if (isSpotlightActive && matchingByKey.isNotEmpty()) {
                SpotlightGridOverlay(
                    gridState = gridState,
                    matchingByKey = matchingByKey,
                    spotlightProgressProvider = blurProgressProvider,
                    contentStartPadding = gridContentStartPadding,
                    gridScale = 1f,
                    settings = settings,
                    iconResolver = iconResolver,
                    onLaunchApp = onLaunchApp
                )
            }
        }
    }
}

@Composable
private fun DrawerEmptyState(
    isRemainingTab: Boolean,
    searchQuery: String,
    onSwitchToAllApps: () -> Unit,
    modifier: Modifier = Modifier
) {
    val surfaces = LocalLauncherTheme.current.surfaces
    Column(
        modifier = modifier.padding(horizontal = 32.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        Text(
            text = when {
                searchQuery.isNotBlank() -> "No apps matching \"$searchQuery\""
                isRemainingTab -> "Everything is on Home"
                else -> "No apps found"
            },
            color = surfaces.drawerTextPrimary,
            fontFamily = if (surfaces.usePixelChrome) PixelCityFontFamily else null,
            fontSize = if (surfaces.usePixelChrome) 13.5.sp else 15.sp,
            fontWeight = if (surfaces.usePixelChrome) FontWeight.Normal else FontWeight.SemiBold,
            textAlign = TextAlign.Center
        )
        if (isRemainingTab && searchQuery.isBlank()) {
            Text(
                text = "All installed apps are already placed on your Home pages or Dock.",
                color = surfaces.drawerTextSecondary,
                fontSize = 13.sp,
                textAlign = TextAlign.Center
            )
            Spacer(modifier = Modifier.height(4.dp))
            ObsidianPillChip(
                label = "Browse All Apps",
                accent = true,
                onClick = onSwitchToAllApps,
                modifier = Modifier.heightIn(min = 48.dp)
            )
        }
    }
}
