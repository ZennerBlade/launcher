package com.obsidian.launcher.feature.home

import android.graphics.Rect as AndroidRect
import android.os.Process
import android.os.SystemClock
import android.view.HapticFeedbackConstants
import androidx.activity.compose.BackHandler
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.combinedClickable
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.gestures.detectVerticalDragGestures
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.asPaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBars
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.PagerState
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.MutableFloatState
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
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
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shadow
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.layer.GraphicsLayer
import androidx.compose.ui.graphics.layer.drawLayer
import androidx.compose.ui.graphics.lerp as colorLerp
import androidx.compose.ui.graphics.rememberGraphicsLayer
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.input.pointer.util.VelocityTracker
import androidx.compose.ui.layout.boundsInRoot
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.platform.LocalViewConfiguration
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.TextRange
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.TextFieldValue
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.util.lerp
import com.obsidian.launcher.core.icons.IconResolver
import com.obsidian.launcher.core.model.AppEntry
import com.obsidian.launcher.core.model.ComponentKey
import com.obsidian.launcher.core.model.GridItem
import com.obsidian.launcher.core.model.GridItem.FolderEntry
import com.obsidian.launcher.core.model.LauncherSettings
import com.obsidian.launcher.core.shortcuts.AppShortcutRepository
import com.obsidian.launcher.ui.components.AppIconImage
import com.obsidian.launcher.ui.components.BadgeStyle
import com.obsidian.launcher.ui.components.BadgedAppIcon
import com.obsidian.launcher.ui.components.FolderMiniGrid
import com.obsidian.launcher.ui.components.FolderOverflowDropletOverlay
import com.obsidian.launcher.ui.components.badgeTintForPackage
import com.obsidian.launcher.ui.components.HomeIconLabel
import com.obsidian.launcher.ui.components.ObsidianCircleIconButton
import com.obsidian.launcher.ui.components.ObsidianGlassCard
import com.obsidian.launcher.ui.components.RectHolder
import com.obsidian.launcher.ui.components.rememberOverlayProgressDecay
import com.obsidian.launcher.ui.components.rememberResolvedIcon
import com.obsidian.launcher.ui.components.rememberResolvedShortcutIcon
import com.obsidian.launcher.ui.components.toAndroidRect
import com.obsidian.launcher.ui.glass.GlassColors
import com.obsidian.launcher.ui.glass.LauncherIcons
import com.obsidian.launcher.ui.glass.LiquidGlassSurface
import com.obsidian.launcher.ui.glass.SpotlightContextMenuOverlay
import com.obsidian.launcher.ui.glass.SpotlightMenuAction
import com.obsidian.launcher.ui.glass.SpotlightShortcutItem
import com.obsidian.launcher.ui.glass.homeBackdropBlur
import com.obsidian.launcher.ui.theme.LocalLauncherTheme
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlin.math.abs
import kotlin.math.ceil
import kotlin.math.roundToInt
import kotlin.math.sign

private val FolderTextShadow = Shadow(
    color = Color(0x66000000),
    offset = Offset(0f, 1.5f),
    blurRadius = 5f
)

/**
 * Frosted obsidian 2x2 mini-grid folder preview inside a smooth squircle tile.
 * Displays up to 4 app icons cleanly side by side, with spring press feedback and expand pulse
 * when highlighted as a Move/Stack merge target.
 */
@OptIn(ExperimentalFoundationApi::class)
@Composable
fun StackedFolderIcon(
    folder: GridItem.FolderItem,
    iconResolver: IconResolver,
    settings: LauncherSettings,
    allAppsByKey: Map<ComponentKey, AppEntry>,
    unreadCounts: Map<String, Int> = emptyMap(),
    appShortcutRepository: AppShortcutRepository? = null,
    isMergeTargetLocked: Boolean = false,
    isBeingDragged: Boolean = false,
    baseSlotSize: Dp = 54.dp,
    labelFontSize: Float = 11.5f,
    onOpen: (Rect) -> Unit,
    onLongPress: (Rect) -> Unit,
    onDragStart: ((Offset) -> Unit)? = null,
    onDragMove: ((Offset, Float) -> Unit)? = null,
    onDragEnd: (() -> Unit)? = null,
    onDragCancel: (() -> Unit)? = onDragEnd,
    modifier: Modifier = Modifier
) {
    val haptic = LocalHapticFeedback.current
    val viewConfig = LocalViewConfiguration.current
    val boundsHolder = remember { RectHolder() }
    var isPressed by remember { mutableStateOf(false) }

    val pressScaleState = animateFloatAsState(
        targetValue = if (isMergeTargetLocked) 0.88f else if (isPressed) 0.92f else 1f,
        animationSpec = spring(
            dampingRatio = if (isMergeTargetLocked) 0.80f else Spring.DampingRatioMediumBouncy,
            stiffness = if (isMergeTargetLocked) 520f else Spring.StiffnessMedium
        ),
        label = "folderPressScale"
    )

    val slotSize = baseSlotSize * settings.iconScale
    val boxSize = slotSize * 0.91f
    val outerRadius = boxSize * 0.278f
    val surfaces = LocalLauncherTheme.current.surfaces
    val closedFolderSheenBrush = remember(surfaces.folderClosedSheenStops) {
        Brush.linearGradient(*surfaces.folderClosedSheenStops.toTypedArray())
    }
    val isDensePreview = folder.entries.size > 4
    val gridDim = if (isDensePreview) 3 else 2
    val innerPad = if (isDensePreview) boxSize * 0.100f else boxSize * 0.102f
    val cellGap = if (isDensePreview) boxSize * 0.048f else boxSize * 0.074f
    val miniSize = if (isDensePreview) {
        (boxSize - innerPad * 2 - cellGap * 2) / 3f
    } else {
        (boxSize - innerPad * 2 - cellGap) / 2f
    }
    val miniRadius = if (isDensePreview) miniSize * 0.27f else miniSize * 0.28f
    val miniIconPx = if (isDensePreview) 72 else 96
    val squircleShape = RoundedCornerShape(outerRadius)
    val previewEntries = folder.entries.take(if (isDensePreview) 9 else 4)
    val badgeStyle = BadgeStyle.fromId(settings.badgeStyle)
    val overflowPkg = if (badgeStyle != BadgeStyle.OFF && unreadCounts.isNotEmpty() && folder.entries.size > previewEntries.size) {
        folder.entries.drop(previewEntries.size)
            .firstOrNull { it.shortcutId == null && (unreadCounts[it.appKey.packageName] ?: 0) > 0 }?.appKey?.packageName
    } else {
        null
    }

    val gestureMod = if (onDragStart != null && onDragMove != null && onDragEnd != null) {
        Modifier.homeTilePointerGesture(
            enabled = !isBeingDragged,
            touchSlop = viewConfig.touchSlop,
            getBounds = { boundsHolder.rect },
            onPressChanged = { isPressed = it },
            onTap = { onOpen(boundsHolder.rect) },
            onLongPressHold = {
                haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                onLongPress(boundsHolder.rect)
            },
            onStartDrag = onDragStart,
            onDragMove = onDragMove,
            onDragEnd = onDragEnd,
            onDragCancel = onDragCancel ?: onDragEnd
        )
    } else {
        val fallbackInteraction = remember { MutableInteractionSource() }
        Modifier.combinedClickable(
            interactionSource = fallbackInteraction,
            indication = null,
            enabled = !isBeingDragged,
            onClick = { onOpen(boundsHolder.rect) },
            onLongClick = {
                haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                onLongPress(boundsHolder.rect)
            }
        )
    }

    Column(
        modifier = modifier
            .onGloballyPositioned { boundsHolder.rect = it.boundsInRoot() }
            .graphicsLayer { alpha = if (isBeingDragged) 0f else 1f }
            .then(gestureMod)
            .padding(horizontal = 2.dp, vertical = 2.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        Box(
            modifier = Modifier.size(slotSize),
            contentAlignment = Alignment.Center
        ) {
            if (isMergeTargetLocked) {
                PlatinumMergeHalo(baseSize = boxSize + 14.dp)
            }
            ObsidianGlassCard(
                shape = squircleShape,
                topColor = surfaces.folderClosedTopColor,
                bottomColor = surfaces.folderClosedBottomColor,
                rimTop = surfaces.folderClosedRimTop,
                rimMid = surfaces.folderClosedRimMid,
                rimBottom = surfaces.folderClosedRimBottom,
                borderWidth = 0.9.dp,
                contentAlignment = Alignment.Center,
                modifier = Modifier
                    .size(boxSize)
                    .graphicsLayer {
                        val s = pressScaleState.value
                        scaleX = s
                        scaleY = s
                    }
            ) {
                Box(
                    modifier = Modifier
                        .matchParentSize()
                        .background(closedFolderSheenBrush)
                )
                when (previewEntries.size) {
                    0 -> {
                        Icon(
                            imageVector = LauncherIcons.AppsGrid,
                            contentDescription = folder.title,
                            tint = GlassColors.TextSecondary,
                            modifier = Modifier.size(boxSize * 0.42f)
                        )
                    }
                    1 -> {
                        val entry0 = previewEntries[0]
                        val label0 = entry0.shortcutLabel
                            ?: allAppsByKey[entry0.appKey]?.label
                            ?: entry0.appKey.packageName
                        val bmp0 = rememberResolvedShortcutIcon(
                            key = entry0.appKey,
                            shortcutId = entry0.shortcutId,
                            label = label0,
                            iconResolver = iconResolver,
                            appShortcutRepository = appShortcutRepository,
                            allAppsByKey = allAppsByKey,
                            settings = settings,
                            sizePx = 128
                        )
                        AppIconImage(
                            bitmap = bmp0,
                            label = label0,
                            size = boxSize * 0.62f,
                            cornerRadius = boxSize * 0.175f
                        )
                    }
                    else -> {
                        FolderMiniGrid(
                            keys = previewEntries.map { it.appKey },
                            entries = previewEntries,
                            appShortcutRepository = appShortcutRepository,
                            iconResolver = iconResolver,
                            settings = settings,
                            allAppsByKey = allAppsByKey,
                            miniSize = miniSize,
                            miniRadius = miniRadius,
                            cellGap = cellGap,
                            innerPad = innerPad,
                            iconSizePx = miniIconPx,
                            gridDim = gridDim,
                            unreadCounts = unreadCounts,
                            badgeStyle = badgeStyle
                        )
                    }
                }
            }
            if (overflowPkg != null) {
                FolderOverflowDropletOverlay(
                    badgeTint = badgeTintForPackage(overflowPkg),
                    size = boxSize
                )
            }
        }

        if (settings.showHomeLabels) {
            Spacer(modifier = Modifier.height(4.dp))
            HomeIconLabel(text = folder.title, fontSize = labelFontSize)
        }
    }
}

private data class FolderAppMenuTarget(
    val entry: FolderEntry,
    val label: String,
    val anchorBounds: Rect
)

/**
 * Floating Liquid Glass stacked-folder modal with hardware AGSL curved bevel refraction,
 * unified centered title (tap to rename, zero redundant count), `3x4 = 12` apps/page
 * [HorizontalPager] with locked height across pages, centered monochrome page dots,
 * touch-isolated backdrop, unified Spotlight long-press menus, live drag-to-reorder with
 * cross-page edge-flip, and seamless live background-view drag-out handoff.
 */
@Composable
fun ThumbFolderSheet(
    folder: GridItem.FolderItem,
    originBounds: Rect,
    iconResolver: IconResolver,
    allAppsByKey: Map<ComponentKey, AppEntry>,
    settings: LauncherSettings,
    unreadCounts: Map<String, Int> = emptyMap(),
    appShortcutRepository: AppShortcutRepository? = null,
    onLaunchApp: (ComponentKey, AndroidRect?) -> Unit,
    onLaunchShortcut: ((SpotlightShortcutItem, AndroidRect?) -> Unit)? = null,
    onStartShortcutDrag: ((SpotlightShortcutItem, Offset) -> Unit)? = null,
    onShortcutDragMove: ((Offset, Float) -> Unit)? = null,
    onShortcutDragEnd: (() -> Unit)? = null,
    onShortcutDragCancel: (() -> Unit)? = null,
    onStartEntryDragOut: ((GridItem.FolderItem, FolderEntry, String, Offset) -> Unit)? = null,
    onEntryDragOutMove: ((Offset, Float) -> Unit)? = null,
    onEntryDragOutEnd: (() -> Unit)? = null,
    onEntryDragOutCancel: (() -> Unit)? = null,
    onOpenAppInfo: (ComponentKey) -> Unit,
    onUninstallApp: (ComponentKey) -> Unit,
    canUninstallApp: (ComponentKey) -> Boolean,
    onRenameFolder: (Long, String) -> Unit,
    onReorderFolderApps: (Long, List<FolderEntry>) -> Unit,
    onRemoveAppFromFolder: (Long, FolderEntry) -> Unit,
    onMoveAppOutToHome: (GridItem.FolderItem, FolderEntry, String) -> Unit,
    onDismiss: () -> Unit,
    modifier: Modifier = Modifier,
    backdropLayer: GraphicsLayer? = null,
    backdropTrigger: () -> Int = { 0 },
    externalProgress: MutableFloatState? = null
) {
    val scope = rememberCoroutineScope()
    val view = LocalView.current
    val density = LocalDensity.current
    val haptic = LocalHapticFeedback.current
    val viewConfig = LocalViewConfiguration.current

    val openProgress = remember { Animatable(0f) }
    var isClosing by remember { mutableStateOf(false) }
    val cardBoundsHolder = remember { RectHolder() }
    var cardSize by remember { mutableStateOf(IntSize.Zero) }
    val gridBoundsHolder = remember { RectHolder() }
    val overlayBoundsHolder = remember { RectHolder() }

    var isEditingTitle by remember { mutableStateOf(false) }
    var titleField by remember(folder.id, folder.title) {
        mutableStateOf(TextFieldValue(folder.title, selection = TextRange(folder.title.length)))
    }
    val titleFocusRequester = remember { FocusRequester() }

    var workingEntries by remember(folder.id, folder.entries) { mutableStateOf(folder.entries) }
    val itemBoundsMap = remember(folder.id) { HashMap<String, Rect>() }

    var activeAppMenu by remember(folder.id) { mutableStateOf<FolderAppMenuTarget?>(null) }
    var draggingShortcutOut by remember(folder.id) { mutableStateOf(false) }
    var draggingEntryOut by remember(folder.id) { mutableStateOf(false) }
    val isHandedOffToWorkspace = draggingShortcutOut || draggingEntryOut
    val appMenuProgress = remember { mutableFloatStateOf(0f) }
    rememberOverlayProgressDecay(
        isClosed = activeAppMenu == null,
        progress = appMenuProgress
    )

    // On-demand backdrop layer recorded strictly while an in-folder Spotlight menu is open
    val folderBackdropLayer = rememberGraphicsLayer()
    val shouldRecordFolderBackdrop by remember {
        derivedStateOf { activeAppMenu != null || appMenuProgress.floatValue > 0.005f }
    }
    val folderBackdropTrigger: () -> Int = { (appMenuProgress.floatValue * 100f).toInt() }

    // Direct drag-to-reorder & drag-out-to-Home state
    var draggedEntry by remember(folder.id) { mutableStateOf<FolderEntry?>(null) }
    var hoverTargetGlobalIdx by remember(folder.id) { mutableIntStateOf(-1) }
    val dragPointerState = remember(folder.id) { mutableStateOf(Offset.Zero) }
    val dragVelocityXState = remember(folder.id) { mutableFloatStateOf(0f) }
    var isOutsideCard by remember { mutableStateOf(false) }
    var folderEdgeFlipDir by remember(folder.id) { mutableIntStateOf(0) }
    val folderShiftSpring = remember { spring<Float>(dampingRatio = 0.72f, stiffness = 420f) }

    val gridCols = if (workingEntries.size <= 2) 2 else 3
    val pageCapacity = if (gridCols == 2) 2 else 12
    val pageCount = ceil(workingEntries.size.coerceAtLeast(1) / pageCapacity.toFloat())
        .toInt()
        .coerceAtLeast(1)
    val folderPagerState = rememberPagerState(initialPage = 0, pageCount = { pageCount })

    LaunchedEffect(pageCount) {
        if (folderPagerState.currentPage >= pageCount) {
            folderPagerState.scrollToPage((pageCount - 1).coerceAtLeast(0))
        }
    }

    LaunchedEffect(folderEdgeFlipDir, folderPagerState.currentPage, pageCount) {
        val dir = folderEdgeFlipDir
        if (dir != 0 && draggedEntry != null && !draggingEntryOut) {
            delay(420L)
            val de = draggedEntry ?: return@LaunchedEffect
            val targetPage = (folderPagerState.currentPage + dir).coerceIn(0, pageCount - 1)
            if (targetPage != folderPagerState.currentPage) {
                view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
                val curList = workingEntries.toMutableList()
                val fromIdx = curList.indexOfFirst { it.storageKey() == de.storageKey() }
                if (fromIdx >= 0) {
                    val boundaryIdx = if (dir > 0) {
                        (targetPage * pageCapacity).coerceIn(0, curList.lastIndex)
                    } else {
                        ((targetPage + 1) * pageCapacity - 1).coerceIn(0, curList.lastIndex)
                    }
                    val moved = curList.removeAt(fromIdx)
                    curList.add(boundaryIdx, moved)
                    workingEntries = curList
                    hoverTargetGlobalIdx = boundaryIdx
                }
                folderPagerState.animateScrollToPage(targetPage)
            }
        }
    }

    val currentWorkingEntries by rememberUpdatedState(workingEntries)
    val currentFolder by rememberUpdatedState(folder)
    val currentAllApps by rememberUpdatedState(allAppsByKey)
    val currentOnReorder by rememberUpdatedState(onReorderFolderApps)
    val currentOnMoveOut by rememberUpdatedState(onMoveAppOutToHome)
    val currentOnStartEntryDragOut by rememberUpdatedState(onStartEntryDragOut)
    val currentOnEntryDragOutMove by rememberUpdatedState(onEntryDragOutMove)
    val currentOnEntryDragOutEnd by rememberUpdatedState(onEntryDragOutEnd)
    val currentOnEntryDragOutCancel by rememberUpdatedState(onEntryDragOutCancel)
    val currentPageCapacity by rememberUpdatedState(pageCapacity)
    val currentPageCount by rememberUpdatedState(pageCount)

    fun commitTitleEdit() {
        val clean = titleField.text.trim().ifBlank { "Folder" }
        if (clean != folder.title) {
            onRenameFolder(folder.id, clean)
        }
        titleField = TextFieldValue(clean, selection = TextRange(clean.length))
        isEditingTitle = false
    }

    fun dismissAnimated() {
        if (isClosing) return
        isClosing = true
        activeAppMenu = null
        appMenuProgress.floatValue = 0f
        draggedEntry = null
        hoverTargetGlobalIdx = -1
        folderEdgeFlipDir = 0
        if (isEditingTitle) {
            commitTitleEdit()
        }
        scope.launch {
            openProgress.animateTo(
                targetValue = 0f,
                animationSpec = tween(
                    durationMillis = 165,
                    easing = CubicBezierEasing(0.32f, 0.0f, 0.2f, 1.0f)
                )
            ) {
                externalProgress?.floatValue = value.coerceIn(0f, 1f)
            }
            externalProgress?.floatValue = 0f
            onDismiss()
        }
    }

    LaunchedEffect(folder.id) {
        isClosing = false
        openProgress.snapTo(0f)
        externalProgress?.floatValue = 0f
        openProgress.animateTo(
            targetValue = 1f,
            animationSpec = spring(dampingRatio = 0.82f, stiffness = 520f)
        ) {
            externalProgress?.floatValue = value.coerceIn(0f, 1f)
        }
    }

    LaunchedEffect(isEditingTitle) {
        if (isEditingTitle) {
            titleFocusRequester.requestFocus()
        }
    }

    BackHandler(enabled = !isClosing && activeAppMenu == null) {
        if (isEditingTitle) {
            isEditingTitle = false
            titleField = TextFieldValue(folder.title, selection = TextRange(folder.title.length))
        } else {
            dismissAnimated()
        }
    }

    val statusBarTopDp = WindowInsets.statusBars.asPaddingValues().calculateTopPadding()
    val navBarBottomDp = WindowInsets.navigationBars.asPaddingValues().calculateBottomPadding()

    val cardAlphaForDragState = animateFloatAsState(
        targetValue = if (isOutsideCard && draggedEntry != null && !draggingEntryOut) 0.28f else 1f,
        animationSpec = tween(durationMillis = 160),
        label = "folderDragRecedeAlpha"
    )
    val cardScaleForDragState = animateFloatAsState(
        targetValue = if (isOutsideCard && draggedEntry != null && !draggingEntryOut) 0.94f else 1f,
        animationSpec = tween(durationMillis = 160),
        label = "folderDragRecedeScale"
    )

    val showOriginProxy by remember { derivedStateOf { openProgress.value < 0.42f } }

    val outsideMarginPx = with(density) { 12.dp.toPx() }
    val cardEdgeZonePx = with(density) { 28.dp.toPx() }
    val cardDismissDragPx = with(density) { 52.dp.toPx() }
    val outsideDismissDragPx = with(density) { 24.dp.toPx() }

    BoxWithConstraints(
        modifier = modifier
            .fillMaxSize()
            .onGloballyPositioned { overlayBoundsHolder.rect = it.boundsInRoot() }
    ) {
        val hostW = with(density) { maxWidth.toPx() }.coerceAtLeast(1f)
        val hostH = with(density) { maxHeight.toPx() }.coerceAtLeast(1f)
        val closedBoxPx = with(density) { (54.dp * settings.iconScale).toPx() }
        val overlayRect = overlayBoundsHolder.rect
        val localOrigin = if (originBounds != Rect.Zero) {
            if (overlayRect != Rect.Zero) {
                originBounds.translate(-overlayRect.topLeft.x, -overlayRect.topLeft.y)
            } else {
                originBounds
            }
        } else {
            Rect(
                left = hostW * 0.5f - closedBoxPx * 0.5f,
                top = hostH * 0.55f - closedBoxPx * 0.5f,
                right = hostW * 0.5f + closedBoxPx * 0.5f,
                bottom = hostH * 0.55f + closedBoxPx * 0.5f
            )
        }
        val labelShiftPx = if (settings.showHomeLabels) with(density) { 9.dp.toPx() } else 0f
        val closedSquircleCenter = Offset(localOrigin.center.x, localOrigin.center.y - labelShiftPx)

        val folderIconSize = 56.dp
        val gridColSpacing = 4.dp
        val rowHeight = 82.dp
        val rowSpacing = 14.dp
        val rowsPerPage = when {
            workingEntries.size <= 3 -> 1
            workingEntries.size <= 6 -> 2
            workingEntries.size <= 9 -> 3
            else -> 4
        }
        val pagerHeight = rowHeight * rowsPerPage + rowSpacing * (rowsPerPage - 1)
        val targetCardWidthDp = (if (gridCols == 2) 208.dp else 296.dp)
            .coerceAtMost((maxWidth - 32.dp).coerceAtLeast(196.dp))
        val headerHeightDp = 38.dp
        val footerHeightDp = if (pageCount > 1) 40.dp else 18.dp
        val estCardHPx = with(density) { (16.dp + headerHeightDp + 14.dp + pagerHeight + footerHeightDp).toPx() }

        val cardW = if (cardSize.width > 0) cardSize.width.toFloat() else with(density) { targetCardWidthDp.toPx() }
        val cardH = if (cardSize.height > 0) cardSize.height.toFloat() else estCardHPx

        val sideMarginPx = with(density) { 16.dp.toPx() }
        val topMarginPx = with(density) { (statusBarTopDp + 18.dp).toPx() }
        val bottomMarginPx = with(density) { (navBarBottomDp + 20.dp).toPx() }
        val clampedX = (localOrigin.center.x - cardW * 0.5f)
            .coerceIn(sideMarginPx, (hostW - sideMarginPx - cardW).coerceAtLeast(sideMarginPx))
        val clampedY = (localOrigin.center.y - cardH * 0.5f)
            .coerceIn(topMarginPx, (hostH - bottomMarginPx - cardH).coerceAtLeast(topMarginPx))
        val openCenter = Offset(clampedX + cardW * 0.5f, clampedY + cardH * 0.5f)

        // Gesture-isolated backdrop: deep velvet scrim lets thick smoked Liquid Glass bevels pop
        Box(
            modifier = Modifier
                .matchParentSize()
                .drawBehind {
                    if (isHandedOffToWorkspace) return@drawBehind
                    val p = openProgress.value.coerceIn(0f, 1f)
                    drawRect(Color(0xFF050507).copy(alpha = 0.44f * (p / 0.72f).coerceIn(0f, 1f)))
                }
                .pointerInput(Unit) {
                    awaitEachGesture {
                        val down = awaitFirstDown(requireUnconsumed = false)
                        if (isHandedOffToWorkspace) return@awaitEachGesture
                        down.consume()
                        var totalDx = 0f
                        var totalDy = 0f
                        var dismissed = false
                        while (!dismissed) {
                            val event = awaitPointerEvent()
                            val change = event.changes.firstOrNull { it.id == down.id } ?: break
                            if (!change.pressed) {
                                dismissAnimated()
                                dismissed = true
                                break
                            }
                            val delta = change.position - change.previousPosition
                            totalDx += delta.x
                            totalDy += delta.y
                            change.consume()
                            if (abs(totalDx) > outsideDismissDragPx || abs(totalDy) > outsideDismissDragPx) {
                                dismissAnimated()
                                dismissed = true
                                break
                            }
                        }
                    }
                }
        )

        // Morphing source folder proxy above blur for exact 1:1 grid-slot departure & landing
        if (showOriginProxy && originBounds != Rect.Zero && !isHandedOffToWorkspace) {
            Box(
                modifier = Modifier
                    .offset { IntOffset(localOrigin.left.roundToInt(), localOrigin.top.roundToInt()) }
                    .size(
                        width = with(density) { localOrigin.width.toDp() },
                        height = with(density) { localOrigin.height.toDp() }
                    )
                    .graphicsLayer {
                        val p = openProgress.value.coerceIn(0f, 1f)
                        val proxyScale = lerp(1f, 1.30f, p)
                        translationX = (openCenter.x - closedSquircleCenter.x) * (p * 0.45f)
                        translationY = (openCenter.y - closedSquircleCenter.y) * (p * 0.45f)
                        scaleX = proxyScale
                        scaleY = proxyScale
                        alpha = (1f - p / 0.34f).coerceIn(0f, 1f)
                    }
            ) {
                StackedFolderIcon(
                    folder = folder,
                    iconResolver = iconResolver,
                    settings = settings,
                    allAppsByKey = allAppsByKey,
                    appShortcutRepository = appShortcutRepository,
                    onOpen = {},
                    onLongPress = {},
                    modifier = Modifier.matchParentSize()
                )
            }
        }

        // True Liquid Glass Paged Folder Card with hardware AGSL curved bevel refraction
        val closedScale = (closedBoxPx / cardW.coerceAtLeast(1f)).coerceIn(0.18f, 0.38f)
        val theme = LocalLauncherTheme.current
        val surfaces = theme.surfaces
        val optics = theme.optics
        val folderCardShape = remember(surfaces.folderCardCornerRadius) {
            RoundedCornerShape(surfaces.folderCardCornerRadius)
        }
        val folderTintBrush = remember(surfaces.folderTintTop, surfaces.folderTintBottom) {
            Brush.verticalGradient(listOf(surfaces.folderTintTop, surfaces.folderTintBottom))
        }
        val folderSheenBrush = remember(surfaces.folderSheenStops) {
            Brush.linearGradient(*surfaces.folderSheenStops.toTypedArray())
        }
        val folderRimStops = remember(surfaces.folderRimStops) {
            surfaces.folderRimStops.toTypedArray()
        }

        LiquidGlassSurface(
            backdropLayer = backdropLayer,
            shape = folderCardShape,
            blurRadius = optics.folderBlurRadius,
            refractionScale = 1.04f,
            backdropTrigger = backdropTrigger,
            backdropSampleOffsetProvider = { Offset(clampedX, clampedY) },
            backdropOcclusionColor = surfaces.folderOcclusionColor,
            tintBrush = folderTintBrush,
            rimStops = folderRimStops,
            rimWidth = 1.0.dp,
            innerSheenBrush = folderSheenBrush,
            showInnerMeniscus = true,
            innerMeniscusColor = Color(0x45000000),
            innerMeniscusWidth = 1.2.dp,
            cornerRadius = surfaces.folderCardCornerRadius,
            bevelWidth = optics.folderBevelWidth,
            bevelRefractionStrength = optics.folderBevelRefractionStrength,
            saturationBoost = optics.folderSaturationBoost,
            rimLightStrength = optics.folderRimLightStrength,
            modifier = Modifier
                .offset { IntOffset(clampedX.roundToInt(), clampedY.roundToInt()) }
                .width(targetCardWidthDp)
                .onSizeChanged { cardSize = it }
                .onGloballyPositioned { cardBoundsHolder.rect = it.boundsInRoot() }
                .graphicsLayer {
                    val p = openProgress.value.coerceIn(0f, 1f)
                    transformOrigin = TransformOrigin.Center
                    translationX = lerp(closedSquircleCenter.x - openCenter.x, 0f, p)
                    translationY = lerp(closedSquircleCenter.y - openCenter.y, 0f, p)
                    val containerScale = lerp(closedScale, 1f, p) * cardScaleForDragState.value
                    scaleX = containerScale
                    scaleY = containerScale
                    alpha = if (isHandedOffToWorkspace) 0f else ((p - 0.10f) / 0.32f).coerceIn(0f, 1f) * cardAlphaForDragState.value
                }
                .clickable(
                    interactionSource = remember { MutableInteractionSource() },
                    indication = null,
                    enabled = !isHandedOffToWorkspace,
                    onClick = {}
                )
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .drawWithContent {
                        if (shouldRecordFolderBackdrop) {
                            folderBackdropLayer.record {
                                this@drawWithContent.drawContent()
                            }
                            drawLayer(folderBackdropLayer)
                        } else {
                            drawContent()
                        }
                    }
                    .homeBackdropBlur(
                        progressProvider = { appMenuProgress.floatValue },
                        maxBlurDp = 10.dp,
                        maxScaleDelta = 0.02f
                    )
                    .pointerInput(folder.id) {
                        var totalDy = 0f
                        val tracker = VelocityTracker()
                        detectVerticalDragGestures(
                            onDragStart = {
                                totalDy = 0f
                                tracker.resetTracking()
                            },
                            onVerticalDrag = { change, dragAmount ->
                                if (draggedEntry == null && activeAppMenu == null) {
                                    totalDy += dragAmount
                                    tracker.addPosition(change.uptimeMillis, Offset(0f, totalDy))
                                    if (totalDy > cardDismissDragPx) {
                                        change.consume()
                                        dismissAnimated()
                                    }
                                }
                            },
                            onDragEnd = {
                                if (draggedEntry == null &&
                                    activeAppMenu == null &&
                                    tracker.calculateVelocity().y > 580f
                                ) {
                                    dismissAnimated()
                                }
                            }
                        )
                    }
                    .padding(top = 16.dp, bottom = if (pageCount > 1) 12.dp else 18.dp)
            ) {
                // Unified Centered Folder Title + App Count Subtitle (single monolithic crown)
                if (isEditingTitle) {
                    val textStyle = TextStyle(
                        color = Color(0xFFF5F5F7),
                        fontSize = 19.sp,
                        fontWeight = FontWeight.SemiBold,
                        letterSpacing = (-0.3).sp,
                        lineHeight = 22.sp,
                        textAlign = TextAlign.Center
                    )
                    if (gridCols == 2) {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .heightIn(min = 38.dp)
                                .padding(horizontal = 14.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            BasicTextField(
                                value = titleField,
                                onValueChange = { if (it.text.length <= 28) titleField = it },
                                singleLine = true,
                                textStyle = textStyle,
                                cursorBrush = SolidColor(GlassColors.Accent),
                                keyboardOptions = KeyboardOptions(imeAction = ImeAction.Done),
                                keyboardActions = KeyboardActions(onDone = { commitTitleEdit() }),
                                modifier = Modifier
                                    .weight(1f)
                                    .focusRequester(titleFocusRequester)
                                    .clip(RoundedCornerShape(12.dp))
                                    .background(Color(0x1EFFFFFF))
                                    .border(0.85.dp, Color(0x4AFFFFFF), RoundedCornerShape(12.dp))
                                    .padding(horizontal = 10.dp, vertical = 6.dp)
                            )
                            Spacer(modifier = Modifier.width(6.dp))
                            ObsidianCircleIconButton(
                                contentDescription = "Save folder name",
                                icon = LauncherIcons.Check,
                                visualSize = 32.dp,
                                iconSize = 16.dp,
                                onClick = { commitTitleEdit() }
                            )
                        }
                    } else {
                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .heightIn(min = 38.dp)
                                .padding(horizontal = 16.dp),
                            contentAlignment = Alignment.Center
                        ) {
                            BasicTextField(
                                value = titleField,
                                onValueChange = { if (it.text.length <= 28) titleField = it },
                                singleLine = true,
                                textStyle = textStyle,
                                cursorBrush = SolidColor(GlassColors.Accent),
                                keyboardOptions = KeyboardOptions(imeAction = ImeAction.Done),
                                keyboardActions = KeyboardActions(onDone = { commitTitleEdit() }),
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(horizontal = 40.dp)
                                    .focusRequester(titleFocusRequester)
                                    .clip(RoundedCornerShape(12.dp))
                                    .background(Color(0x1EFFFFFF))
                                    .border(0.85.dp, Color(0x4AFFFFFF), RoundedCornerShape(12.dp))
                                    .padding(horizontal = 12.dp, vertical = 6.dp)
                            )
                            ObsidianCircleIconButton(
                                contentDescription = "Save folder name",
                                icon = LauncherIcons.Check,
                                visualSize = 32.dp,
                                iconSize = 16.dp,
                                onClick = { commitTitleEdit() },
                                modifier = Modifier.align(Alignment.CenterEnd)
                            )
                        }
                    }
                } else {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .heightIn(min = 38.dp)
                            .padding(horizontal = 20.dp)
                            .clip(RoundedCornerShape(12.dp))
                            .clickable(
                                interactionSource = remember { MutableInteractionSource() },
                                indication = null,
                                onClick = {
                                    titleField = TextFieldValue(
                                        text = folder.title,
                                        selection = TextRange(folder.title.length)
                                    )
                                    isEditingTitle = true
                                }
                            ),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.Center
                    ) {
                        Text(
                            text = folder.title,
                            color = Color(0xFFF5F5F7),
                            fontSize = 19.sp,
                            fontWeight = FontWeight.SemiBold,
                            letterSpacing = (-0.3).sp,
                            lineHeight = 22.sp,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis,
                            textAlign = TextAlign.Center,
                            style = TextStyle(shadow = FolderTextShadow)
                        )
                        Spacer(modifier = Modifier.height(2.dp))
                        Text(
                            text = if (workingEntries.size == 1) "1 item" else "${workingEntries.size} items",
                            color = Color(0x78FFFFFF),
                            fontSize = 11.5.sp,
                            fontWeight = FontWeight.Medium,
                            letterSpacing = 0.2.sp,
                            lineHeight = 14.sp,
                            maxLines = 1,
                            textAlign = TextAlign.Center,
                            style = TextStyle(fontFeatureSettings = "tnum", shadow = FolderTextShadow)
                        )
                    }
                }

                Spacer(modifier = Modifier.height(14.dp))

                // Locked-Height Paged App Grid with 320ms Long-Press Context Menu & Cross-Page Drag
                val maxStackOriginOffsetPx = with(density) { 42.dp.toPx() }

                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(pagerHeight)
                        .onGloballyPositioned { gridBoundsHolder.rect = it.boundsInRoot() }
                        .pointerInput(folder.id) {
                            awaitEachGesture {
                                val down = awaitFirstDown(requireUnconsumed = false)
                                val downRoot = gridBoundsHolder.rect.topLeft + down.position
                                val entriesNow = currentWorkingEntries
                                val cap = currentPageCapacity
                                val curPage = folderPagerState.currentPage.coerceIn(0, currentPageCount - 1)
                                val sliceStart = (curPage * cap).coerceAtMost(entriesNow.size)
                                val sliceEnd = (sliceStart + cap).coerceAtMost(entriesNow.size)
                                val pageSlice = entriesNow.subList(sliceStart, sliceEnd)
                                val visibleKeys = pageSlice.map { it.storageKey() }.toSet()

                                val hitBound = itemBoundsMap.entries.firstOrNull { (sk, rect) ->
                                    sk in visibleKeys && rect.contains(downRoot)
                                } ?: return@awaitEachGesture

                                val hitEntry = pageSlice.firstOrNull { it.storageKey() == hitBound.key }
                                    ?: return@awaitEachGesture
                                val hitRect = hitBound.value
                                val hitLabel = hitEntry.shortcutLabel
                                    ?: currentAllApps[hitEntry.appKey]?.label
                                    ?: hitEntry.appKey.className.substringAfterLast('.')

                                var longPressed = false
                                var dragging = false
                                val startTime = down.uptimeMillis
                                val velocityTracker = VelocityTracker()
                                velocityTracker.addPosition(down.uptimeMillis, downRoot)

                                try {
                                    while (true) {
                                        val elapsed = SystemClock.uptimeMillis() - startTime
                                        val remaining = (320L - elapsed).coerceAtLeast(1L)
                                        val event = withTimeoutOrNull(remaining) { awaitPointerEvent() }
                                        if (event == null) {
                                            longPressed = true
                                            haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                                            activeAppMenu = FolderAppMenuTarget(
                                                entry = hitEntry,
                                                label = hitLabel,
                                                anchorBounds = hitRect
                                            )
                                            break
                                        }
                                        val ch = event.changes.firstOrNull { it.id == down.id } ?: break
                                        if (!ch.pressed) return@awaitEachGesture
                                        if ((ch.position - down.position).getDistance() > viewConfig.touchSlop) {
                                            return@awaitEachGesture
                                        }
                                    }

                                    var outsideSinceMs = 0L

                                    while (longPressed) {
                                        val event = awaitPointerEvent()
                                        val ch = event.changes.firstOrNull { it.id == down.id }
                                            ?: event.changes.firstOrNull()
                                        if (ch == null || !ch.pressed) {
                                            if (dragging) {
                                                if (draggingEntryOut) {
                                                    draggingEntryOut = false
                                                    draggedEntry = null
                                                    hoverTargetGlobalIdx = -1
                                                    isOutsideCard = false
                                                    folderEdgeFlipDir = 0
                                                    dragging = false
                                                    currentOnEntryDragOutEnd?.invoke()
                                                    onDismiss()
                                                    return@awaitEachGesture
                                                }
                                                val activeEntry = draggedEntry
                                                val tgtIdx = hoverTargetGlobalIdx
                                                val shouldEject = isOutsideCard && activeEntry != null
                                                draggedEntry = null
                                                hoverTargetGlobalIdx = -1
                                                isOutsideCard = false
                                                folderEdgeFlipDir = 0
                                                dragging = false
                                                if (shouldEject && activeEntry != null) {
                                                    val ejectLabel = activeEntry.shortcutLabel
                                                        ?: currentAllApps[activeEntry.appKey]?.label
                                                        ?: activeEntry.appKey.className.substringAfterLast('.')
                                                    currentOnMoveOut(currentFolder, activeEntry, ejectLabel)
                                                    dismissAnimated()
                                                } else if (activeEntry != null) {
                                                    val curList = currentWorkingEntries.toMutableList()
                                                    val fromIdx = curList.indexOfFirst { it.storageKey() == activeEntry.storageKey() }
                                                    if (fromIdx >= 0 && tgtIdx >= 0) {
                                                        val safeTgt = tgtIdx.coerceIn(0, curList.lastIndex)
                                                        if (safeTgt != fromIdx) {
                                                            val moved = curList.removeAt(fromIdx)
                                                            curList.add(safeTgt, moved)
                                                            workingEntries = curList
                                                        }
                                                    }
                                                    if (curList != currentFolder.entries) {
                                                        currentOnReorder(currentFolder.id, curList)
                                                    }
                                                }
                                            }
                                            return@awaitEachGesture
                                        }

                                        val pointerRoot = gridBoundsHolder.rect.topLeft + ch.position
                                        velocityTracker.addPosition(ch.uptimeMillis, pointerRoot)
                                        val vx = velocityTracker.calculateVelocity().x

                                        if (!dragging) {
                                            if ((ch.position - down.position).getDistance() > viewConfig.touchSlop) {
                                                dragging = true
                                                ch.consume()
                                                activeAppMenu = null
                                                appMenuProgress.floatValue = 0f
                                                draggedEntry = hitEntry
                                                hoverTargetGlobalIdx = currentWorkingEntries.indexOfFirst {
                                                    it.storageKey() == hitEntry.storageKey()
                                                }.coerceAtLeast(0)
                                                dragPointerState.value = pointerRoot
                                                dragVelocityXState.floatValue = vx
                                                isOutsideCard = false
                                            }
                                        } else {
                                            ch.consume()
                                            dragPointerState.value = pointerRoot
                                            dragVelocityXState.floatValue = vx

                                            if (draggingEntryOut) {
                                                currentOnEntryDragOutMove?.invoke(pointerRoot, vx)
                                                continue
                                            }

                                            val cb = cardBoundsHolder.rect
                                            val expandedCard = Rect(
                                                left = cb.left - outsideMarginPx,
                                                top = cb.top - outsideMarginPx,
                                                right = cb.right + outsideMarginPx,
                                                bottom = cb.bottom + outsideMarginPx
                                            )
                                            val curDragged = draggedEntry
                                            if (cb != Rect.Zero && !expandedCard.contains(pointerRoot)) {
                                                folderEdgeFlipDir = 0
                                                val handoff = currentOnStartEntryDragOut
                                                if (handoff != null && curDragged != null) {
                                                    draggingEntryOut = true
                                                    isOutsideCard = true
                                                    externalProgress?.floatValue = 0f
                                                    haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                                                    val outLabel = curDragged.shortcutLabel
                                                        ?: currentAllApps[curDragged.appKey]?.label
                                                        ?: curDragged.appKey.className.substringAfterLast('.')
                                                    handoff(currentFolder, curDragged, outLabel, pointerRoot)
                                                    continue
                                                }
                                                if (outsideSinceMs == 0L) outsideSinceMs = ch.uptimeMillis
                                                val nowOutside = (ch.uptimeMillis - outsideSinceMs) >= 180L
                                                if (nowOutside && !isOutsideCard) {
                                                    haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                                                }
                                                isOutsideCard = nowOutside
                                            } else {
                                                outsideSinceMs = 0L
                                                isOutsideCard = false
                                                folderEdgeFlipDir = if (cb != Rect.Zero && currentPageCount > 1) {
                                                    when {
                                                        pointerRoot.x <= cb.left + cardEdgeZonePx &&
                                                            folderPagerState.currentPage > 0 -> -1
                                                        pointerRoot.x >= cb.right - cardEdgeZonePx &&
                                                            folderPagerState.currentPage < currentPageCount - 1 -> 1
                                                        else -> 0
                                                    }
                                                } else {
                                                    0
                                                }
                                            }

                                            if (!isOutsideCard && curDragged != null && folderEdgeFlipDir == 0) {
                                                val nowEntries = currentWorkingEntries
                                                val nowPage = folderPagerState.currentPage.coerceIn(0, currentPageCount - 1)
                                                val start = (nowPage * currentPageCapacity).coerceAtMost(nowEntries.size)
                                                val end = (start + currentPageCapacity).coerceAtMost(nowEntries.size)
                                                val otherOnPage = nowEntries.subList(start, end)
                                                    .filter { it.storageKey() != curDragged.storageKey() }
                                                val beforeCount = otherOnPage.count { e ->
                                                    val r = itemBoundsMap[e.storageKey()]
                                                    r != null && (r.bottom < pointerRoot.y || (pointerRoot.y in r.top..r.bottom && r.center.x < pointerRoot.x))
                                                }
                                                val newGlobalTarget = (start + beforeCount).coerceIn(start, (end - 1).coerceAtLeast(start))
                                                if (newGlobalTarget != hoverTargetGlobalIdx) {
                                                    hoverTargetGlobalIdx = newGlobalTarget
                                                    view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
                                                }
                                            }
                                        }
                                    }
                                } finally {
                                    if (draggingEntryOut) {
                                        draggingEntryOut = false
                                        currentOnEntryDragOutCancel?.invoke()
                                        onDismiss()
                                    }
                                    draggedEntry = null
                                    hoverTargetGlobalIdx = -1
                                    isOutsideCard = false
                                    folderEdgeFlipDir = 0
                                }
                            }
                        }
                ) {
                    HorizontalPager(
                        state = folderPagerState,
                        userScrollEnabled = draggedEntry == null && activeAppMenu == null,
                        modifier = Modifier.fillMaxSize()
                    ) { pageIndex ->
                        val startIdx = (pageIndex * pageCapacity).coerceAtMost(workingEntries.size)
                        val endIdx = (startIdx + pageCapacity).coerceAtMost(workingEntries.size)
                        val pageEntries = workingEntries.subList(startIdx, endIdx)
                        val activeOnPage = draggedEntry
                        val srcLocalIdx = if (activeOnPage != null && !isOutsideCard && pageIndex == folderPagerState.currentPage) {
                            pageEntries.indexOfFirst { it.storageKey() == activeOnPage.storageKey() }
                        } else -1
                        val isFolderReordering = srcLocalIdx >= 0 && hoverTargetGlobalIdx in startIdx until endIdx
                        val tgtLocalIdx = if (isFolderReordering) {
                            (hoverTargetGlobalIdx - startIdx).coerceIn(0, (pageEntries.size - 1).coerceAtLeast(0))
                        } else -1
                        val cellWidthDp = ((targetCardWidthDp - 28.dp - gridColSpacing * (gridCols - 1)) / gridCols).coerceAtLeast(48.dp)
                        val slotStepXPx = with(density) { (cellWidthDp + gridColSpacing).toPx() }
                        val slotStepYPx = with(density) { (rowHeight + rowSpacing).toPx() }

                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(pagerHeight)
                        ) {
                            if (isFolderReordering && tgtLocalIdx >= 0) {
                                val padCol = tgtLocalIdx % gridCols
                                val padRow = tgtLocalIdx / gridCols
                                val padX by animateDpAsState(
                                    targetValue = 14.dp + (cellWidthDp + gridColSpacing) * padCol + 2.dp,
                                    animationSpec = spring(dampingRatio = 0.80f, stiffness = 480f),
                                    label = "folderPadX"
                                )
                                val padY by animateDpAsState(
                                    targetValue = (rowHeight + rowSpacing) * padRow,
                                    animationSpec = spring(dampingRatio = 0.80f, stiffness = 480f),
                                    label = "folderPadY"
                                )
                                Box(
                                    modifier = Modifier
                                        .offset(x = padX, y = padY)
                                        .width((cellWidthDp - 4.dp).coerceAtLeast(24.dp))
                                        .height(rowHeight)
                                        .clip(RoundedCornerShape(16.dp))
                                        .background(Color(0x16FFFFFF))
                                        .border(0.9.dp, Color(0x48FFFFFF), RoundedCornerShape(16.dp))
                                )
                            }

                            Column(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .height(pagerHeight)
                                    .padding(horizontal = 14.dp),
                                verticalArrangement = Arrangement.spacedBy(rowSpacing)
                            ) {
                                for (rowIdx in 0 until rowsPerPage) {
                                    Row(
                                        modifier = Modifier
                                            .fillMaxWidth()
                                            .height(rowHeight),
                                        horizontalArrangement = Arrangement.spacedBy(gridColSpacing),
                                        verticalAlignment = Alignment.Top
                                    ) {
                                        for (colIdx in 0 until gridCols) {
                                            val localIdx = rowIdx * gridCols + colIdx
                                            val folderEntry = pageEntries.getOrNull(localIdx)
                                            if (folderEntry != null) {
                                                val sKey = folderEntry.storageKey()
                                                key(sKey) {
                                                    val entry = allAppsByKey[folderEntry.appKey]
                                                    val label = folderEntry.shortcutLabel
                                                        ?: entry?.label
                                                        ?: folderEntry.appKey.className.substringAfterLast('.')
                                                    val bitmap = rememberResolvedShortcutIcon(
                                                        key = folderEntry.appKey,
                                                        shortcutId = folderEntry.shortcutId,
                                                        label = label,
                                                        iconResolver = iconResolver,
                                                        appShortcutRepository = appShortcutRepository,
                                                        allAppsByKey = allAppsByKey,
                                                        settings = settings
                                                    )
                                                    val itemBoundsHolder = remember { RectHolder() }
                                                    val isBeingDragged = draggedEntry?.storageKey() == sKey
                                                    val isHidden = isBeingDragged || activeAppMenu?.entry?.storageKey() == sKey

                                                    val newLocalIdx = if (isFolderReordering && localIdx != srcLocalIdx) {
                                                        when {
                                                            localIdx < srcLocalIdx && localIdx >= tgtLocalIdx -> localIdx + 1
                                                            localIdx > srcLocalIdx && localIdx <= tgtLocalIdx -> localIdx - 1
                                                            else -> localIdx
                                                        }
                                                    } else localIdx
                                                    val targetTx = if (isFolderReordering && localIdx != srcLocalIdx) {
                                                        ((newLocalIdx % gridCols) - colIdx) * slotStepXPx
                                                    } else 0f
                                                    val targetTy = if (isFolderReordering && localIdx != srcLocalIdx) {
                                                        ((newLocalIdx / gridCols) - rowIdx) * slotStepYPx
                                                    } else 0f
                                                    val animTx by animateFloatAsState(targetTx, folderShiftSpring, label = "folderShiftX")
                                                    val animTy by animateFloatAsState(targetTy, folderShiftSpring, label = "folderShiftY")

                                                    DisposableEffect(sKey) {
                                                        onDispose { itemBoundsMap.remove(sKey) }
                                                    }

                                                    val staggerNorm = (minOf(localIdx, 4) * 0.08f).coerceAtMost(0.32f)
                                                    val centerBiasX = ((gridCols - 1) * 0.5f - colIdx) * maxStackOriginOffsetPx
                                                    val centerBiasY = -rowIdx * (maxStackOriginOffsetPx * 0.6f)

                                                    Box(
                                                        modifier = Modifier
                                                            .weight(1f)
                                                            .height(rowHeight)
                                                            .onGloballyPositioned { coords ->
                                                                val r = coords.boundsInRoot()
                                                                itemBoundsHolder.rect = r
                                                                itemBoundsMap[sKey] = r
                                                            }
                                                            .graphicsLayer {
                                                                val p = openProgress.value.coerceIn(0f, 1f)
                                                                val itemProgress = if (pageIndex == 0) {
                                                                    ((p - staggerNorm) / (1f - staggerNorm)).coerceIn(0f, 1f)
                                                                } else {
                                                                    p
                                                                }
                                                                val s = lerp(0.55f, 1f, itemProgress)
                                                                if (isFolderReordering && !isBeingDragged) {
                                                                    val stepX = slotStepXPx.coerceAtLeast(1f)
                                                                    val flightRaw = (targetTx - animTx) / stepX
                                                                    val flightMag = abs(flightRaw).coerceIn(0f, 1f)
                                                                    val flightDir = sign(flightRaw)
                                                                    var approachDir = 0f
                                                                    var approachVal = 0f
                                                                    val ptr = dragPointerState.value
                                                                    val restRect = itemBoundsHolder.rect
                                                                    val curCx = restRect.center.x + animTx
                                                                    val curCy = restRect.center.y + animTy
                                                                    val range = stepX * 1.25f
                                                                    if (restRect != Rect.Zero && ptr != Offset.Zero && abs(ptr.y - curCy) <= slotStepYPx * 0.90f) {
                                                                        if (newLocalIdx < tgtLocalIdx) {
                                                                            val dx = ptr.x - curCx
                                                                            if (dx in 0f..range) {
                                                                                val t = (1f - dx / range).coerceIn(0f, 1f)
                                                                                val smooth = t * t * (3f - 2f * t)
                                                                                val w = if (newLocalIdx == tgtLocalIdx - 1) 1f else 0.28f
                                                                                approachDir = 1f
                                                                                approachVal = smooth * w
                                                                            }
                                                                        } else if (newLocalIdx > tgtLocalIdx) {
                                                                            val dx = curCx - ptr.x
                                                                            if (dx in 0f..range) {
                                                                                val t = (1f - dx / range).coerceIn(0f, 1f)
                                                                                val smooth = t * t * (3f - 2f * t)
                                                                                val w = if (newLocalIdx == tgtLocalIdx + 1) 1f else 0.28f
                                                                                approachDir = -1f
                                                                                approachVal = smooth * w
                                                                            }
                                                                        }
                                                                    }
                                                                    val combinedDir = if (flightMag > 0.05f) flightDir else approachDir
                                                                    val combinedMag = maxOf(approachVal, flightMag)
                                                                    val leadTx = if (flightMag > 0.05f) {
                                                                        flightDir * flightMag * stepX * 0.26f
                                                                    } else {
                                                                        approachDir * approachVal * stepX * 0.26f
                                                                    }
                                                                    translationX = animTx + leadTx
                                                                    translationY = animTy
                                                                    scaleX = s * (1f + 0.24f * combinedMag)
                                                                    scaleY = s * (1f - 0.12f * combinedMag)
                                                                    rotationZ = combinedDir * 4.5f * combinedMag
                                                                    transformOrigin = TransformOrigin(
                                                                        when {
                                                                            combinedDir > 0.05f -> 0.08f
                                                                            combinedDir < -0.05f -> 0.92f
                                                                            else -> 0.5f
                                                                        },
                                                                        0.5f
                                                                    )
                                                                } else {
                                                                    translationX = if (pageIndex == 0) centerBiasX * (1f - itemProgress) else 0f
                                                                    translationY = if (pageIndex == 0) centerBiasY * (1f - itemProgress) else 0f
                                                                    scaleX = s
                                                                    scaleY = s
                                                                    rotationZ = 0f
                                                                    transformOrigin = TransformOrigin.Center
                                                                }
                                                                alpha = if (isHidden) 0f else itemProgress
                                                            },
                                                        contentAlignment = Alignment.TopCenter
                                                    ) {
                                                        Column(
                                                            modifier = Modifier
                                                                .fillMaxWidth()
                                                                .clickable(
                                                                    interactionSource = remember { MutableInteractionSource() },
                                                                    indication = null,
                                                                    enabled = !isBeingDragged && activeAppMenu == null && !isClosing
                                                                ) {
                                                                    val scId = folderEntry.shortcutId
                                                                    if (scId != null && appShortcutRepository != null) {
                                                                        val uh = allAppsByKey[folderEntry.appKey]?.userHandle
                                                                            ?: Process.myUserHandle()
                                                                        appShortcutRepository.startShortcut(
                                                                            folderEntry.appKey.packageName,
                                                                            scId,
                                                                            uh,
                                                                            itemBoundsHolder.rect.toAndroidRect()
                                                                        )
                                                                    } else {
                                                                        onLaunchApp(folderEntry.appKey, itemBoundsHolder.rect.toAndroidRect())
                                                                    }
                                                                    dismissAnimated()
                                                                }
                                                                .padding(vertical = 2.dp, horizontal = 2.dp),
                                                            horizontalAlignment = Alignment.CenterHorizontally
                                                        ) {
                                                            BadgedAppIcon(
                                                                bitmap = bitmap,
                                                                label = label,
                                                                packageName = folderEntry.appKey.packageName,
                                                                size = folderIconSize,
                                                                badgeCount = if (folderEntry.shortcutId == null) {
                                                                    unreadCounts[folderEntry.appKey.packageName] ?: 0
                                                                } else 0,
                                                                badgeStyle = BadgeStyle.fromId(settings.badgeStyle)
                                                            )
                                                            Spacer(modifier = Modifier.height(6.dp))
                                                            Text(
                                                                text = label,
                                                                color = Color(0xFFF5F5F7),
                                                                fontSize = 11.5.sp,
                                                                fontWeight = FontWeight.Medium,
                                                                lineHeight = 14.sp,
                                                                maxLines = 1,
                                                                overflow = TextOverflow.Ellipsis,
                                                                textAlign = TextAlign.Center,
                                                                style = TextStyle(shadow = FolderTextShadow)
                                                            )
                                                        }
                                                    }
                                                }
                                            } else {
                                                Spacer(modifier = Modifier.weight(1f).height(rowHeight))
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }

                // Centered monochrome dots (rendered directly on folder glass ONLY when pageCount > 1)
                if (pageCount > 1) {
                    Spacer(modifier = Modifier.height(12.dp))
                    FolderPageIndicator(
                        pageCount = pageCount,
                        pagerState = folderPagerState,
                        onJumpToPage = { idx ->
                            scope.launch { folderPagerState.animateScrollToPage(idx) }
                        },
                        modifier = Modifier.align(Alignment.CenterHorizontally)
                    )
                }
            }
        }

        // Unified Liquid Glass Spotlight Context Menu Overlay for long-pressed folder items
        val appMenu = activeAppMenu
        if (appMenu != null) {
            val menuEntry = appMenu.entry
            val actions = remember(menuEntry.storageKey()) {
                buildList {
                    add(SpotlightMenuAction("move_home", "Move to Home", LauncherIcons.HomeGlyph))
                    if (menuEntry.shortcutId == null) {
                        add(SpotlightMenuAction("info", "App Info", LauncherIcons.InfoCircle))
                    }
                    add(SpotlightMenuAction("remove", "Remove", LauncherIcons.MinusCircle))
                    if (menuEntry.shortcutId == null && canUninstallApp(menuEntry.appKey)) {
                        add(SpotlightMenuAction("uninstall", "Uninstall", LauncherIcons.TrashBin, isDestructive = true))
                    }
                }
            }
            val bitmap = rememberResolvedShortcutIcon(
                key = menuEntry.appKey,
                shortcutId = menuEntry.shortcutId,
                label = appMenu.label,
                iconResolver = iconResolver,
                appShortcutRepository = appShortcutRepository,
                allAppsByKey = allAppsByKey,
                settings = settings
            )
            val folderContext = androidx.compose.ui.platform.LocalContext.current
            val folderAppShortcuts by produceState(
                initialValue = emptyList<SpotlightShortcutItem>(),
                menuEntry.storageKey(),
                settings.activeThemeId
            ) {
                if (menuEntry.shortcutId != null) return@produceState
                val repo = appShortcutRepository ?: return@produceState
                val uh = allAppsByKey[menuEntry.appKey]?.userHandle ?: Process.myUserHandle()
                value = repo.queryShortcutsForPackage(
                    packageName = menuEntry.appKey.packageName,
                    userHandle = uh,
                    limit = 4,
                    activeThemeId = settings.activeThemeId
                ).map { si ->
                    SpotlightShortcutItem(
                        id = si.id,
                        label = si.shortLabel,
                        packageName = menuEntry.appKey.packageName,
                        className = menuEntry.appKey.className,
                        userSerial = menuEntry.appKey.userSerial,
                        iconBitmap = si.iconBitmap
                    )
                }
            }
            SpotlightContextMenuOverlay(
                anchorBounds = appMenu.anchorBounds,
                actions = actions,
                externalProgress = appMenuProgress,
                scrimAlpha = 0.38f,
                backdropLayer = folderBackdropLayer,
                backdropTrigger = folderBackdropTrigger,
                backdropBlurRadius = 14.dp,
                backdropOcclusionColor = Color(0xA80A0A0E),
                shortcuts = folderAppShortcuts,
                shortcutPermissionPrompt = if (menuEntry.shortcutId == null && appShortcutRepository?.hasShortcutHostPermission() == false) {
                    {
                        activeAppMenu = null
                        runCatching {
                            folderContext.startActivity(
                                com.obsidian.launcher.core.system.HomeRoleHelper.createDefaultHomeIntent(folderContext)
                            )
                        }
                    }
                } else {
                    null
                },
                onShortcutClick = { sc ->
                    activeAppMenu = null
                    onLaunchShortcut?.invoke(sc, appMenu.anchorBounds.toAndroidRect())
                    dismissAnimated()
                },
                onStartShortcutDrag = if (onStartShortcutDrag != null) {
                    { sc, rootPos ->
                        draggingShortcutOut = true
                        externalProgress?.floatValue = 0f
                        onStartShortcutDrag(sc, rootPos)
                    }
                } else {
                    null
                },
                onShortcutDragMove = onShortcutDragMove,
                onShortcutDragEnd = if (onShortcutDragEnd != null) {
                    {
                        draggingShortcutOut = false
                        activeAppMenu = null
                        onShortcutDragEnd()
                        onDismiss()
                    }
                } else {
                    null
                },
                onShortcutDragCancel = if (onShortcutDragCancel != null) {
                    {
                        draggingShortcutOut = false
                        activeAppMenu = null
                        onShortcutDragCancel()
                        onDismiss()
                    }
                } else {
                    null
                },
                onActionClick = { action ->
                    activeAppMenu = null
                    when (action.id) {
                        "move_home" -> {
                            onMoveAppOutToHome(folder, menuEntry, appMenu.label)
                            dismissAnimated()
                        }
                        "info" -> {
                            onOpenAppInfo(menuEntry.appKey)
                            dismissAnimated()
                        }
                        "remove" -> {
                            workingEntries = workingEntries.filterNot { it.storageKey() == menuEntry.storageKey() }
                            onRemoveAppFromFolder(folder.id, menuEntry)
                        }
                        "uninstall" -> {
                            onUninstallApp(menuEntry.appKey)
                            dismissAnimated()
                        }
                    }
                },
                onDismiss = { activeAppMenu = null }
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(vertical = 2.dp, horizontal = 2.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    AppIconImage(
                        bitmap = bitmap,
                        label = appMenu.label,
                        size = folderIconSize
                    )
                    Spacer(modifier = Modifier.height(6.dp))
                    Text(
                        text = appMenu.label,
                        color = Color(0xFFF5F5F7),
                        fontSize = 11.5.sp,
                        fontWeight = FontWeight.Medium,
                        lineHeight = 14.sp,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                        textAlign = TextAlign.Center,
                        style = TextStyle(shadow = FolderTextShadow)
                    )
                }
            }
        }

        // Lifted Folder Drag Proxy & Outside-Card Eject Hint Pill (only while dragging inside folder;
        // once handed off to WorkspaceScreen, the Workspace proxy & live halos take over!)
        val activeDragEntry = draggedEntry
        if (activeDragEntry != null && !draggingEntryOut) {
            val dragEntry = allAppsByKey[activeDragEntry.appKey]
            val dragLabel = activeDragEntry.shortcutLabel
                ?: dragEntry?.label
                ?: activeDragEntry.appKey.className.substringAfterLast('.')
            val dragBitmap = rememberResolvedShortcutIcon(
                key = activeDragEntry.appKey,
                shortcutId = activeDragEntry.shortcutId,
                label = dragLabel,
                iconResolver = iconResolver,
                appShortcutRepository = appShortcutRepository,
                allAppsByKey = allAppsByKey,
                settings = settings
            )

            val liftProgressState = animateFloatAsState(
                targetValue = 1f,
                animationSpec = spring(dampingRatio = 0.72f, stiffness = 560f),
                label = "folderProxyLift"
            )
            val thumbOffsetPx = with(density) { 14.dp.toPx() }

            FloatingDragProxy(
                pointerProvider = {
                    dragPointerState.value - overlayBoundsHolder.rect.topLeft - Offset(0f, thumbOffsetPx)
                },
                scale = 1.14f,
                alpha = 0.96f,
                modifier = Modifier
                    .graphicsLayer {
                        val s = lerp(0.88f, 1.0f, liftProgressState.value)
                        scaleX = s
                        scaleY = s
                        rotationZ = (dragVelocityXState.floatValue * 0.002f).coerceIn(-6f, 6f)
                    }
                    .shadow(14.dp, RoundedCornerShape(14.dp), clip = false)
            ) {
                AppIconImage(
                    bitmap = dragBitmap,
                    label = dragLabel,
                    size = folderIconSize
                )
            }

            AnimatedVisibility(
                visible = isOutsideCard,
                enter = fadeIn(tween(140)),
                exit = fadeOut(tween(120)),
                modifier = Modifier
                    .align(Alignment.TopCenter)
                    .padding(top = statusBarTopDp + 16.dp)
            ) {
                ObsidianGlassCard(
                    shape = RoundedCornerShape(999.dp),
                    topColor = Color(0xD91A1A1D),
                    bottomColor = Color(0xD9141417),
                    rimTop = Color(0x38FFFFFF),
                    rimMid = Color(0x18FFFFFF),
                    rimBottom = Color(0x2EFFFFFF),
                    contentAlignment = Alignment.Center,
                    modifier = Modifier.height(36.dp)
                ) {
                    Text(
                        text = "Release to move to Home",
                        color = GlassColors.Accent,
                        fontSize = 12.5.sp,
                        fontWeight = FontWeight.SemiBold,
                        modifier = Modifier.padding(horizontal = 16.dp)
                    )
                }
            }
        }
    }
}

/**
 * Bare monochrome dot-to-capsule indicator floated directly on folder glass (zero nested box).
 */
@Composable
private fun FolderPageIndicator(
    pageCount: Int,
    pagerState: PagerState,
    onJumpToPage: (Int) -> Unit,
    modifier: Modifier = Modifier
) {
    val density = LocalDensity.current
    val pitchPx = with(density) { 14.dp.toPx() }
    val smallDotPx = with(density) { 5.dp.toPx() }
    val activeDotPx = with(density) { 15.dp.toPx() }
    val dotHeightPx = with(density) { 5.dp.toPx() }
    val totalWidthDp = (pageCount * 14 + 10).dp

    Box(
        modifier = modifier
            .width(totalWidthDp)
            .height(16.dp),
        contentAlignment = Alignment.Center
    ) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val continuous = pagerState.currentPage + pagerState.currentPageOffsetFraction
            val startX = (size.width - pageCount * pitchPx) * 0.5f
            val cy = size.height * 0.5f
            val corner = CornerRadius(dotHeightPx * 0.5f, dotHeightPx * 0.5f)
            for (idx in 0 until pageCount) {
                val proximity = (1f - abs(continuous - idx)).coerceIn(0f, 1f)
                val w = smallDotPx + (activeDotPx - smallDotPx) * proximity
                val cx = startX + (idx + 0.5f) * pitchPx
                drawRoundRect(
                    color = colorLerp(Color(0x4DFFFFFF), GlassColors.Accent, proximity),
                    topLeft = Offset(cx - w * 0.5f, cy - dotHeightPx * 0.5f),
                    size = Size(w, dotHeightPx),
                    cornerRadius = corner
                )
            }
        }
        Row(
            modifier = Modifier.fillMaxSize(),
            horizontalArrangement = Arrangement.Center,
            verticalAlignment = Alignment.CenterVertically
        ) {
            for (idx in 0 until pageCount) {
                Box(
                    modifier = Modifier
                        .size(width = 24.dp, height = 16.dp)
                        .weight(1f, fill = false)
                        .clickable(
                            interactionSource = remember { MutableInteractionSource() },
                            indication = null,
                            role = Role.Tab,
                            onClickLabel = "Folder page ${idx + 1}",
                            onClick = { onJumpToPage(idx) }
                        )
                )
            }
        }
    }
}
