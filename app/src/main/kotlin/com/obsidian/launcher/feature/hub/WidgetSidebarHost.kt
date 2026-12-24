package com.obsidian.launcher.feature.hub

import android.appwidget.AppWidgetProviderInfo
import android.graphics.Paint as AndroidPaint
import android.graphics.RectF
import android.view.HapticFeedbackConstants
import androidx.activity.compose.BackHandler
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.RoundRect
import androidx.compose.ui.graphics.BlurEffect
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.ClipOp
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.TileMode
import androidx.compose.ui.graphics.drawscope.clipPath
import androidx.compose.ui.graphics.drawscope.drawIntoCanvas
import androidx.compose.ui.graphics.drawscope.translate
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.layer.GraphicsLayer
import androidx.compose.ui.graphics.layer.drawLayer
import androidx.compose.ui.graphics.nativeCanvas
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.input.pointer.util.VelocityTracker
import androidx.compose.ui.layout.boundsInRoot
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.platform.LocalViewConfiguration
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.zIndex
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.compose.LocalLifecycleOwner
import com.obsidian.launcher.core.data.SettingsRepository
import com.obsidian.launcher.core.model.GridItem
import com.obsidian.launcher.core.smarthome.WizLightController
import com.obsidian.launcher.core.widgets.LauncherWidgetHost
import com.obsidian.launcher.feature.home.homeTilePointerGesture
import com.obsidian.launcher.ui.components.RectHolder
import com.obsidian.launcher.ui.components.rememberOverlayProgressDecay
import com.obsidian.launcher.ui.glass.LauncherIcons
import com.obsidian.launcher.ui.glass.SpotlightContextMenuOverlay
import com.obsidian.launcher.ui.glass.SpotlightMenuAction
import com.obsidian.launcher.ui.glass.homeBackdropBlur
import com.obsidian.launcher.ui.theme.LocalLauncherTheme
import com.obsidian.launcher.ui.theme.thickglass.LocalThickGlassBackdrop
import java.time.LocalDate
import java.time.format.DateTimeFormatter
import java.util.Locale
import kotlin.math.abs

private val SidebarDateFormatter = DateTimeFormatter.ofPattern("EEE, d MMM", Locale.ENGLISH)

private data class SidebarWidgetMenuTarget(
    val widget: GridItem.WidgetItem,
    val hasConfigure: Boolean,
    val anchorBounds: Rect
)

private sealed interface SidebarModule {
    val key: String

    data object WizLights : SidebarModule {
        override val key: String = "wiz_lights"
    }

    data class HostedWidget(val widget: GridItem.WidgetItem) : SidebarModule {
        override val key: String = "w_${widget.id}"
    }
}

/**
 * Full-screen Google-Discover-style Left Widget Sidebar Overlay sliding in from `-width -> 0`
 * directly over the blurred Home screen & Dock. Vertical scrolling is 100% isolated inside
 * this panel so Home pages remain completely static for clean pull-down Notifications and
 * pull-up App Drawer gestures.
 */
@Composable
fun WidgetSidebarHost(
    sidebarProgressProvider: () -> Float,
    isSidebarVisible: Boolean,
    isSidebarSettledOpen: Boolean,
    sidebarTopInset: Dp,
    sidebarBottomInset: Dp,
    homeBackdropLayer: GraphicsLayer,
    widgets: List<GridItem.WidgetItem>,
    wizLightController: WizLightController,
    widgetHost: LauncherWidgetHost,
    settingsRepository: SettingsRepository,
    onHorizontalDrag: (Float) -> Unit,
    onHorizontalDragEnd: (Float) -> Unit,
    onClose: () -> Unit,
    onOpenWidgetPicker: () -> Unit,
    onRequestConfigureWidget: (Int) -> Unit,
    onRemoveWidget: (GridItem.WidgetItem) -> Unit,
    onActivatePlaceholderWidget: (GridItem.WidgetItem, AppWidgetProviderInfo) -> Unit,
    onReorderSidebarWidgets: (List<Long>) -> Unit = {},
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    val lifecycleOwner = LocalLifecycleOwner.current
    var today by remember { mutableStateOf(LocalDate.now()) }
    DisposableEffect(lifecycleOwner) {
        val observer = LifecycleEventObserver { _, event ->
            if (event == Lifecycle.Event.ON_RESUME) {
                today = LocalDate.now()
            }
        }
        lifecycleOwner.lifecycle.addObserver(observer)
        onDispose { lifecycleOwner.lifecycle.removeObserver(observer) }
    }
    val density = LocalDensity.current
    val view = LocalView.current
    val viewConfig = LocalViewConfiguration.current
    val surfaces = LocalLauncherTheme.current.surfaces
    val thickGlassBackdrop = LocalThickGlassBackdrop.current
    val wallpaperPaint = remember { AndroidPaint(AndroidPaint.FILTER_BITMAP_FLAG) }
    val wallpaperDestRect = remember { RectF() }
    val sidebarBlurEffect = remember(density, surfaces.sidebarBlurRadius) {
        val r = with(density) { surfaces.sidebarBlurRadius.toPx().coerceAtLeast(0.5f) }
        BlurEffect(r, r, TileMode.Clamp)
    }
    val sidebarBgBrush = remember(surfaces.sidebarBgTop, surfaces.sidebarBgMid, surfaces.sidebarBgBottom) {
        Brush.verticalGradient(
            0.00f to surfaces.sidebarBgTop,
            0.50f to surfaces.sidebarBgMid,
            1.00f to surfaces.sidebarBgBottom
        )
    }
    val sidebarSheenBrush = remember(surfaces.sidebarSheenStops) {
        Brush.linearGradient(*surfaces.sidebarSheenStops.toTypedArray())
    }
    val sidebarRimBrush = remember(surfaces.sidebarRimStops) {
        Brush.linearGradient(*surfaces.sidebarRimStops.toTypedArray())
    }
    val sidebarTopPx = with(density) { sidebarTopInset.toPx() }
    val spacingPx = with(density) { 14.dp.toPx() }
    val wizState by wizLightController.state.collectAsState()
    val listState = rememberLazyListState()
    val sortedWidgets = remember(widgets) { widgets.sortedWith(compareBy({ it.row }, { it.id })) }

    // Unified reorderable sidebar module list (Lights + all hosted widgets, persisted locally)
    val defaultKeys = remember(sortedWidgets) {
        listOf("wiz_lights") + sortedWidgets.map { "w_${it.id}" }
    }
    var moduleOrder by remember { mutableStateOf(settingsRepository.getSidebarModuleOrder()) }
    LaunchedEffect(defaultKeys) {
        val saved = moduleOrder.filter { it in defaultKeys }
        val missing = defaultKeys.filter { it !in saved }
        val merged = saved + missing
        if (merged != moduleOrder) {
            moduleOrder = merged
        }
    }
    val orderedModules = remember(sortedWidgets, moduleOrder) {
        val byKey = LinkedHashMap<String, SidebarModule>()
        byKey["wiz_lights"] = SidebarModule.WizLights
        sortedWidgets.forEach { w -> byKey["w_${w.id}"] = SidebarModule.HostedWidget(w) }
        val out = mutableListOf<SidebarModule>()
        moduleOrder.forEach { k -> byKey.remove(k)?.let(out::add) }
        out.addAll(byKey.values)
        out
    }

    var draggingKey by remember { mutableStateOf<String?>(null) }
    var dragDeltaY by remember { mutableFloatStateOf(0f) }
    var dragAnchorY by remember { mutableFloatStateOf(0f) }
    val moduleVerticalBounds = remember { HashMap<String, Pair<Float, Float>>() }
    val wizHeaderBoundsHolder = remember { RectHolder() }

    var widgetMenuTarget by remember { mutableStateOf<SidebarWidgetMenuTarget?>(null) }
    val menuProgress = remember { mutableFloatStateOf(0f) }
    rememberOverlayProgressDecay(isClosed = widgetMenuTarget == null, progress = menuProgress)

    fun startModuleDrag(key: String, rootY: Float) {
        widgetMenuTarget = null
        draggingKey = key
        dragAnchorY = rootY
        dragDeltaY = 0f
        view.performHapticFeedback(HapticFeedbackConstants.LONG_PRESS)
    }

    fun moveModuleDrag(rootY: Float) {
        val activeKey = draggingKey ?: return
        val newDelta = rootY - dragAnchorY
        dragDeltaY = newDelta

        val activeBounds = moduleVerticalBounds[activeKey] ?: return
        val activeMid = (activeBounds.first + activeBounds.second) * 0.5f + newDelta
        val currentKeys = orderedModules.map { it.key }
        val idx = currentKeys.indexOf(activeKey)
        if (idx < 0) return

        if (idx > 0) {
            val prevKey = currentKeys[idx - 1]
            val prevBounds = moduleVerticalBounds[prevKey]
            if (prevBounds != null) {
                val prevMid = (prevBounds.first + prevBounds.second) * 0.5f
                if (activeMid < prevMid) {
                    val swapped = currentKeys.toMutableList()
                    swapped[idx] = prevKey
                    swapped[idx - 1] = activeKey
                    moduleOrder = swapped
                    val shift = (prevBounds.second - prevBounds.first) + spacingPx
                    dragAnchorY -= shift
                    dragDeltaY = rootY - dragAnchorY
                    view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
                    return
                }
            }
        }
        if (idx < currentKeys.lastIndex) {
            val nextKey = currentKeys[idx + 1]
            val nextBounds = moduleVerticalBounds[nextKey]
            if (nextBounds != null) {
                val nextMid = (nextBounds.first + nextBounds.second) * 0.5f
                if (activeMid > nextMid) {
                    val swapped = currentKeys.toMutableList()
                    swapped[idx] = nextKey
                    swapped[idx + 1] = activeKey
                    moduleOrder = swapped
                    val shift = (nextBounds.second - nextBounds.first) + spacingPx
                    dragAnchorY += shift
                    dragDeltaY = rootY - dragAnchorY
                    view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
                }
            }
        }
    }

    fun endModuleDrag(cancelled: Boolean) {
        if (draggingKey == null) return
        if (cancelled) {
            moduleOrder = settingsRepository.getSidebarModuleOrder()
        } else {
            val finalOrder = orderedModules.map { it.key }
            moduleOrder = finalOrder
            settingsRepository.saveSidebarModuleOrder(finalOrder)
            val orderedWidgetIds = orderedModules.mapNotNull { (it as? SidebarModule.HostedWidget)?.widget?.id }
            if (orderedWidgetIds.isNotEmpty()) {
                onReorderSidebarWidgets(orderedWidgetIds)
            }
        }
        draggingKey = null
        dragDeltaY = 0f
    }

    val currentOnDrag by rememberUpdatedState(onHorizontalDrag)
    val currentOnDragEnd by rememberUpdatedState(onHorizontalDragEnd)
    val currentProgress by rememberUpdatedState(sidebarProgressProvider)

    LaunchedEffect(isSidebarVisible) {
        if (isSidebarVisible) {
            wizLightController.refresh()
        } else {
            widgetMenuTarget = null
        }
    }

    LaunchedEffect(listState.isScrollInProgress) {
        if (listState.isScrollInProgress && widgetMenuTarget != null) {
            widgetMenuTarget = null
        }
    }

    BackHandler(enabled = isSidebarVisible && widgetMenuTarget == null) {
        onClose()
    }

    BoxWithConstraints(
        modifier = modifier
            .fillMaxSize()
            .graphicsLayer {
                alpha = if (currentProgress() > 0.002f) 1f else 0f
            }
    ) {
        val panelWidthPx = constraints.maxWidth.toFloat() * 0.92f

        // Exposed 8% right peek-strip tap-to-close (keeps right strip 100% crisp & unblurred)
        if (isSidebarSettledOpen && widgetMenuTarget == null) {
            Box(
                modifier = Modifier
                    .align(Alignment.CenterEnd)
                    .fillMaxWidth(0.08f)
                    .fillMaxHeight()
                    .clickable(
                        interactionSource = remember { MutableInteractionSource() },
                        indication = null,
                        onClick = onClose
                    )
            )
        }

        // Physical curved drop shadow hugging the exact panelShape (zero rectangular corner ears)
        val shadowCornerPx = with(density) { surfaces.sidebarCornerRadius.toPx() }
        val shadowPanelPath = remember { Path() }
        val shadowSpreadsPx = remember(density) {
            listOf(
                with(density) { 4.dp.toPx() } to Color(0x22000000),
                with(density) { 9.dp.toPx() } to Color(0x16000000),
                with(density) { 15.dp.toPx() } to Color(0x0C000000),
                with(density) { 22.dp.toPx() } to Color(0x05000000)
            )
        }
        val sidebarBottomPx = with(density) { sidebarBottomInset.toPx() }
        Box(
            modifier = Modifier
                .fillMaxSize()
                .drawBehind {
                    val p = currentProgress().coerceIn(0f, 1f)
                    if (p <= 0.002f) return@drawBehind
                    val rightEdge = p * panelWidthPx
                    val topY = sidebarTopPx
                    val bottomY = (size.height - sidebarBottomPx).coerceAtLeast(topY + 1f)
                    shadowPanelPath.reset()
                    shadowPanelPath.addRoundRect(
                        RoundRect(
                            left = rightEdge - panelWidthPx,
                            top = topY,
                            right = rightEdge,
                            bottom = bottomY,
                            topRightCornerRadius = CornerRadius(shadowCornerPx, shadowCornerPx),
                            bottomRightCornerRadius = CornerRadius(shadowCornerPx, shadowCornerPx)
                        )
                    )
                    clipPath(shadowPanelPath, clipOp = ClipOp.Difference) {
                        for ((spread, col) in shadowSpreadsPx) {
                            val r = shadowCornerPx + spread
                            drawRoundRect(
                                color = col.copy(alpha = col.alpha * p),
                                topLeft = Offset(rightEdge - panelWidthPx - spread, topY - spread * 0.45f),
                                size = androidx.compose.ui.geometry.Size(
                                    panelWidthPx + spread * 2f,
                                    (bottomY - topY) + spread * 1.1f
                                ),
                                cornerRadius = CornerRadius(r, r)
                            )
                        }
                    }
                }
        )

        // Sliding 92%-Width Floating Translucent Smoked-Crystal Panel (strictly below status bar)
        val panelShape = remember(surfaces.sidebarCornerRadius) {
            RoundedCornerShape(topEnd = surfaces.sidebarCornerRadius, bottomEnd = surfaces.sidebarCornerRadius)
        }
        Box(
            modifier = Modifier
                .align(Alignment.CenterStart)
                .padding(top = sidebarTopInset, bottom = sidebarBottomInset)
                .fillMaxWidth(0.92f)
                .fillMaxHeight()
                .graphicsLayer {
                    val p = currentProgress().coerceIn(0f, 1f)
                    translationX = -(1f - p) * size.width
                }
                .clip(panelShape)
                .pointerInput(isSidebarVisible, widgetMenuTarget != null, draggingKey != null) {
                    if (!isSidebarVisible || widgetMenuTarget != null || draggingKey != null) return@pointerInput
                    awaitEachGesture {
                        val down = awaitFirstDown(requireUnconsumed = false)
                        val tracker = VelocityTracker()
                        tracker.addPosition(down.uptimeMillis, Offset.Zero)
                        var totalDx = 0f
                        var totalDy = 0f
                        var horizontalLocked = false
                        var abortedVertical = false
                        val touchSlop = viewConfig.touchSlop

                        while (true) {
                            val event = awaitPointerEvent()
                            val change = event.changes.firstOrNull { it.id == down.id } ?: break
                            if (!change.pressed) {
                                if (horizontalLocked) {
                                    currentOnDragEnd(tracker.calculateVelocity().x)
                                }
                                break
                            }
                            val delta = change.position - change.previousPosition
                            totalDx += delta.x
                            totalDy += delta.y
                            tracker.addPosition(change.uptimeMillis, Offset(totalDx, totalDy))

                            if (!horizontalLocked && !abortedVertical) {
                                if (change.isConsumed) {
                                    abortedVertical = true
                                    continue
                                }
                                val absDx = abs(totalDx)
                                val absDy = abs(totalDy)
                                if (absDy > touchSlop && absDy > absDx) {
                                    abortedVertical = true
                                } else if (absDx > touchSlop * 0.8f && absDx > absDy * 1.25f && totalDx < 0f) {
                                    horizontalLocked = true
                                    change.consume()
                                    currentOnDrag(totalDx)
                                }
                            } else if (horizontalLocked) {
                                change.consume()
                                currentOnDrag(delta.x)
                            }
                        }
                    }
                }
        ) {
            // 1. Localized blurred Home backdrop covering 100% of panel height (zero bottom cutoff)
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .graphicsLayer {
                        val p = currentProgress().coerceIn(0f, 1f)
                        renderEffect = if (p > 0.002f) sidebarBlurEffect else null
                    }
                    .drawBehind {
                        val p = currentProgress().coerceIn(0f, 1f)
                        if (p > 0.002f) {
                            translate(left = (1f - p) * size.width, top = -sidebarTopPx) {
                                val clearBmp = thickGlassBackdrop?.clearBitmap
                                if (clearBmp != null && thickGlassBackdrop != null) {
                                    val screenW = thickGlassBackdrop.screenWidthPx.coerceAtLeast(1f)
                                    val screenH = thickGlassBackdrop.screenHeightPx.coerceAtLeast(1f)
                                    val bmpW = clearBmp.width.toFloat().coerceAtLeast(1f)
                                    val bmpH = clearBmp.height.toFloat().coerceAtLeast(1f)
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
                                        canvas.nativeCanvas.drawBitmap(clearBmp, null, wallpaperDestRect, wallpaperPaint)
                                    }
                                }
                                drawLayer(homeBackdropLayer)
                            }
                        }
                    }
            )
            // 2. Translucent smoked-crystal glass tint + diagonal sheen above the blurred backdrop
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .background(sidebarBgBrush)
                    .background(sidebarSheenBrush)
            )
            // 3. Hub content
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .homeBackdropBlur(
                        progressProvider = { menuProgress.floatValue },
                        maxBlurDp = 14.dp,
                        maxScaleDelta = 0.02f
                    )
            ) {
                // Compact Hub Header + Collapse Chevron
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(start = 18.dp, end = 12.dp, top = 14.dp)
                        .height(36.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(
                        modifier = Modifier.weight(1f),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Box(
                            modifier = Modifier
                                .size(28.dp)
                                .clip(RoundedCornerShape(9.dp))
                                .background(Color(0x16FFFFFF))
                                .border(0.75.dp, Color(0x2EFFFFFF), RoundedCornerShape(9.dp)),
                            contentAlignment = Alignment.Center
                        ) {
                            Icon(
                                imageVector = LauncherIcons.WidgetsGrid,
                                contentDescription = null,
                                tint = Color(0xE6F5F5F7),
                                modifier = Modifier.size(15.dp)
                            )
                        }
                        Spacer(modifier = Modifier.width(9.dp))
                        Text(
                            text = "Hub",
                            color = Color(0xFFF5F5F7),
                            fontSize = 20.sp,
                            fontWeight = FontWeight.SemiBold,
                            letterSpacing = (-0.3).sp
                        )
                    }
                    Text(
                        text = remember(today) { today.format(SidebarDateFormatter) },
                        color = Color(0x73FFFFFF),
                        fontSize = 12.5.sp,
                        fontWeight = FontWeight.Medium,
                        style = TextStyle(fontFeatureSettings = "tnum")
                    )
                    Spacer(modifier = Modifier.width(6.dp))
                    Box(
                        modifier = Modifier
                            .size(36.dp)
                            .clip(CircleShape)
                            .clickable(
                                interactionSource = remember { MutableInteractionSource() },
                                indication = null,
                                role = Role.Button,
                                onClickLabel = "Close Widget Hub",
                                onClick = {
                                    view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
                                    onClose()
                                }
                            ),
                        contentAlignment = Alignment.Center
                    ) {
                        Box(
                            modifier = Modifier
                                .size(28.dp)
                                .clip(CircleShape)
                                .background(Color(0x14FFFFFF))
                                .border(0.75.dp, Color(0x24FFFFFF), CircleShape),
                            contentAlignment = Alignment.Center
                        ) {
                            Icon(
                                imageVector = LauncherIcons.ChevronLeft,
                                contentDescription = null,
                                tint = Color(0xA6FFFFFF),
                                modifier = Modifier.size(14.dp)
                            )
                        }
                    }
                }

                // Isolated Vertical Scroll Body (solid inner clip so opaque widgets never fade into background)
                val scrollClipShape = remember(surfaces.sidebarCornerRadius) {
                    RoundedCornerShape(bottomEnd = (surfaces.sidebarCornerRadius - 10.dp).coerceAtLeast(16.dp))
                }
                LazyColumn(
                    state = listState,
                    userScrollEnabled = draggingKey == null,
                    modifier = Modifier
                        .fillMaxWidth()
                        .weight(1f)
                        .padding(top = 6.dp, bottom = 10.dp)
                        .clip(scrollClipShape),
                    contentPadding = PaddingValues(
                        start = 14.dp,
                        end = 14.dp,
                        top = 4.dp,
                        bottom = 14.dp
                    ),
                    verticalArrangement = Arrangement.spacedBy(14.dp)
                ) {
                    items(items = orderedModules, key = { it.key }) { module ->
                        val isDragging = draggingKey == module.key
                        val cardCorner = if (module is SidebarModule.WizLights) 26.dp else 24.dp
                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .animateItem()
                                .zIndex(if (isDragging) 8f else 0f)
                                .onGloballyPositioned { coords ->
                                    val b = coords.boundsInRoot()
                                    moduleVerticalBounds[module.key] = b.top to b.bottom
                                }
                                .graphicsLayer {
                                    translationY = if (isDragging) dragDeltaY else 0f
                                    val s = if (isDragging) 1.025f else 1f
                                    scaleX = s
                                    scaleY = s
                                    alpha = if (isDragging) 0.94f else 1f
                                }
                                .then(
                                    if (isDragging) {
                                        Modifier.border(1.2.dp, Color(0x70FFFFFF), RoundedCornerShape(cardCorner))
                                    } else {
                                        Modifier
                                    }
                                )
                        ) {
                            when (module) {
                                SidebarModule.WizLights -> {
                                    WizLightsCard(
                                        state = wizState,
                                        onRefresh = { wizLightController.refresh(force = true) },
                                        onTogglePower = { roomId, on -> wizLightController.setRoomPower(roomId, on) },
                                        onChangeBrightness = { roomId, dim -> wizLightController.setRoomBrightness(roomId, dim) },
                                        onSelectScene = { roomId, preset -> wizLightController.setRoomScene(roomId, preset) },
                                        onSelectZone = { roomId, zone -> wizLightController.setRoomZone(roomId, zone) },
                                        onCaptureZone = { roomId, zone -> wizLightController.captureCurrentOnAsZone(roomId, zone) },
                                        onOpenWizApp = { wizLightController.openWizApp(context) },
                                        headerModifier = Modifier
                                            .onGloballyPositioned { wizHeaderBoundsHolder.rect = it.boundsInRoot() }
                                            .homeTilePointerGesture(
                                                enabled = !listState.isScrollInProgress && currentProgress() >= 0.98f && widgetMenuTarget == null,
                                                touchSlop = viewConfig.touchSlop,
                                                getBounds = { wizHeaderBoundsHolder.rect },
                                                onTap = { wizLightController.openWizApp(context) },
                                                onLongPressHold = {
                                                    view.performHapticFeedback(HapticFeedbackConstants.LONG_PRESS)
                                                },
                                                onStartDrag = { pos -> startModuleDrag(module.key, pos.y) },
                                                onDragMove = { pos, _ -> moveModuleDrag(pos.y) },
                                                onDragEnd = { endModuleDrag(false) },
                                                onDragCancel = { endModuleDrag(true) }
                                            )
                                    )
                                }
                                is SidebarModule.HostedWidget -> {
                                    val widget = module.widget
                                    HubHostedWidgetSlot(
                                        widget = widget,
                                        widgetHost = widgetHost,
                                        isPagerScrollingProvider = {
                                            draggingKey != null || listState.isScrollInProgress || currentProgress() < 0.98f || widgetMenuTarget != null
                                        },
                                        onLongPressWidget = { w, hasCfg, bounds ->
                                            if (draggingKey != null || listState.isScrollInProgress || currentProgress() < 0.98f) {
                                                return@HubHostedWidgetSlot
                                            }
                                            widgetMenuTarget = SidebarWidgetMenuTarget(w, hasCfg, bounds)
                                        },
                                        onActivatePlaceholderWidget = onActivatePlaceholderWidget,
                                        onWidgetDragStart = { _, wy -> startModuleDrag(module.key, wy) },
                                        onWidgetDragMove = { _, wy -> moveModuleDrag(wy) },
                                        onWidgetDragEnd = { cancelled -> endModuleDrag(cancelled) }
                                    )
                                }
                            }
                        }
                    }

                    item(key = "sidebar_pin_widget") {
                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(top = 2.dp, bottom = 6.dp),
                            contentAlignment = Alignment.Center
                        ) {
                            Row(
                                modifier = Modifier
                                    .height(36.dp)
                                    .clip(RoundedCornerShape(999.dp))
                                    .background(Color(0x18FFFFFF))
                                    .border(0.8.dp, Color(0x30FFFFFF), RoundedCornerShape(999.dp))
                                    .clickable(role = Role.Button, onClick = onOpenWidgetPicker)
                                    .padding(horizontal = 16.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(6.dp)
                            ) {
                                Icon(
                                    imageVector = LauncherIcons.Add,
                                    contentDescription = null,
                                    tint = Color(0xFFE4E4EC),
                                    modifier = Modifier.size(14.dp)
                                )
                                Text(
                                    text = "Pin Widget",
                                    color = Color(0xFFE4E4EC),
                                    fontSize = 12.5.sp,
                                    fontWeight = FontWeight.Medium
                                )
                            }
                        }
                    }
                }
            }
            // 4. Curved Fresnel edge rim above all glass layers
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .border(1.dp, sidebarRimBrush, panelShape)
            )
        }

        // Local Spotlight Context Menu for Sidebar widgets (Back dismisses menu before Sidebar)
        val activeTarget = widgetMenuTarget
        if (activeTarget != null) {
            val actions = remember(activeTarget) {
                buildList {
                    if (activeTarget.hasConfigure) {
                        add(SpotlightMenuAction("configure", "Configure", LauncherIcons.SlidersTune))
                    }
                    add(SpotlightMenuAction("remove", "Remove", LauncherIcons.MinusCircle))
                }
            }
            SpotlightContextMenuOverlay(
                anchorBounds = activeTarget.anchorBounds,
                actions = actions,
                externalProgress = menuProgress,
                anchorIsRootCoords = true,
                scrimAlpha = 0.42f,
                onActionClick = { action ->
                    widgetMenuTarget = null
                    when (action.id) {
                        "configure" -> onRequestConfigureWidget(activeTarget.widget.appWidgetId)
                        "remove" -> onRemoveWidget(activeTarget.widget)
                    }
                },
                onDismiss = { widgetMenuTarget = null }
            ) {
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .clip(RoundedCornerShape(24.dp))
                        .background(Color(0x22FFFFFF))
                        .border(0.9.dp, Color(0x45FFFFFF), RoundedCornerShape(24.dp))
                )
            }
        }
    }
}
