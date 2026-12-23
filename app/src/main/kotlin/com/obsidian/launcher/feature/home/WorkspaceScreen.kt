package com.obsidian.launcher.feature.home

import android.appwidget.AppWidgetHostView
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProviderInfo
import android.graphics.Outline
import android.graphics.Rect as AndroidRect
import android.view.HapticFeedbackConstants
import android.view.View
import android.view.ViewOutlineProvider
import androidx.activity.compose.BackHandler
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutVertically
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.combinedClickable
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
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
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.layer.drawLayer
import androidx.compose.ui.graphics.rememberGraphicsLayer
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.input.nestedscroll.NestedScrollConnection
import androidx.compose.ui.input.nestedscroll.NestedScrollSource
import androidx.compose.ui.input.nestedscroll.nestedScroll
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.input.pointer.util.VelocityTracker
import androidx.compose.ui.unit.Velocity
import androidx.compose.ui.layout.boundsInRoot
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.platform.LocalViewConfiguration
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.zIndex
import androidx.compose.ui.util.lerp as lerpFloat
import androidx.compose.ui.viewinterop.AndroidView
import com.obsidian.launcher.core.data.InstalledAppsRepository
import com.obsidian.launcher.core.data.SettingsRepository
import com.obsidian.launcher.core.data.WorkspaceRepository
import com.obsidian.launcher.core.icons.IconResolver
import com.obsidian.launcher.core.model.AppEntry
import com.obsidian.launcher.core.model.ComponentKey
import com.obsidian.launcher.core.model.DockEntry
import com.obsidian.launcher.core.model.GridItem
import com.obsidian.launcher.core.model.LauncherSettings
import com.obsidian.launcher.core.model.ShelfGroup
import com.obsidian.launcher.core.model.WorkspacePage
import com.obsidian.launcher.core.system.HomeRoleHelper
import com.obsidian.launcher.core.system.ScreenLockAccessibilityService
import com.obsidian.launcher.core.widgets.LauncherWidgetHost
import com.obsidian.launcher.core.widgets.LauncherWidgetHostView
import com.obsidian.launcher.core.widgets.ScaledWidgetContainer
import com.obsidian.launcher.core.widgets.WidgetCatalogCache
import com.obsidian.launcher.core.widgets.WidgetSizeCalculator
import com.obsidian.launcher.feature.shelves.ShelfEditorMode
import com.obsidian.launcher.feature.shelves.StaticShelvesHomePage
import com.obsidian.launcher.feature.shelves.partitionShelvesByMaxRows
import com.obsidian.launcher.ui.components.AppIconImage
import com.obsidian.launcher.ui.components.HomeIconLabel
import com.obsidian.launcher.ui.components.RectHolder
import com.obsidian.launcher.ui.components.rememberOverlayProgressDecay
import com.obsidian.launcher.ui.components.rememberResolvedIcon
import com.obsidian.launcher.ui.components.toAndroidRect
import com.obsidian.launcher.ui.glass.GlassColors
import com.obsidian.launcher.ui.glass.LauncherIcons
import com.obsidian.launcher.ui.glass.SpotlightContextMenuOverlay
import com.obsidian.launcher.ui.glass.SpotlightMenuAction
import com.obsidian.launcher.ui.glass.homeBackdropBlur
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlin.math.abs
import kotlin.math.ceil
import kotlin.math.roundToInt

private sealed interface DragPayload {
    data class HomeItem(val item: GridItem) : DragPayload
    data class DockItem(val entry: DockEntry) : DragPayload
}

private data class ActiveHomeDrag(
    val payload: DragPayload,
    val hoverCol: Int = (payload as? DragPayload.HomeItem)?.item?.col ?: -1,
    val hoverRow: Int = (payload as? DragPayload.HomeItem)?.item?.row ?: -1,
    val hoverDockSlot: Int? = null,
    val candidateMergeId: Long? = null,
    val confirmedMergeId: Long? = null,
    val isHoveringRemove: Boolean = false
)

private data class ActiveShelfDrag(
    val item: GridItem,
    val sourceShelfId: Long,
    val targetShelfId: Long? = null,
    val targetIndex: Int = 0,
    val isHoveringRemove: Boolean = false
)

private sealed interface ActiveContextMenu {
    val anchorBounds: Rect

    data class AppShortcutMenu(
        val item: GridItem.AppShortcut,
        override val anchorBounds: Rect,
        val baseSlotSize: Dp = 54.dp,
        val labelFontSize: Float = 11.5f
    ) : ActiveContextMenu

    data class FolderMenu(
        val item: GridItem.FolderItem,
        override val anchorBounds: Rect,
        val baseSlotSize: Dp = 54.dp,
        val labelFontSize: Float = 11.5f
    ) : ActiveContextMenu

    data class DockMenu(
        val entry: DockEntry,
        override val anchorBounds: Rect
    ) : ActiveContextMenu

    data class ShelfMenu(
        val shelf: ShelfGroup,
        override val anchorBounds: Rect
    ) : ActiveContextMenu
}

/**
 * Top-level Portrait Home Workspace composable hosting the bidirectional `-N..0..+M` HorizontalPager,
 * 100% usable grid cells, Animated Stacked Folders, AndroidView Widgets + collision-safe resize frame,
 * draw-phase PageIndicatorPill, PersistentDock, and Frosted Overlays.
 */
@Composable
fun HomeWorkspaceScreen(
    workspaceRepository: WorkspaceRepository,
    appsRepository: InstalledAppsRepository,
    settingsRepository: SettingsRepository,
    iconResolver: IconResolver,
    widgetHost: LauncherWidgetHost,
    drawerProgressProvider: () -> Float,
    sidebarProgressProvider: () -> Float = { 0f },
    externalBlurProgressProvider: () -> Float = { 0f },
    onVerticalDrawerDrag: (deltaY: Float) -> Unit,
    onVerticalDrawerDragEnd: (velocityY: Float) -> Unit,
    onHorizontalSidebarDrag: (deltaX: Float) -> Unit = {},
    onHorizontalSidebarDragEnd: (velocityX: Float) -> Unit = {},
    onOpenLeftSidebar: () -> Unit = {},
    onOpenShelfEditor: (ShelfEditorMode) -> Unit = {},
    sidebarWidgetPickerTrigger: Int = 0,
    onOpenDrawer: () -> Unit,
    onOpenSettings: () -> Unit,
    onRequestAddWidget: (providerInfo: AppWidgetProviderInfo, pageId: Int, col: Int, row: Int) -> Unit,
    onActivatePlaceholderWidget: (widget: GridItem.WidgetItem, providerInfo: AppWidgetProviderInfo) -> Unit = { _, _ -> },
    onRequestConfigureWidget: (appWidgetId: Int) -> Unit,
    onDeleteAppWidgetId: (appWidgetId: Int) -> Unit,
    jumpToHomeTrigger: Int = 0,
    onCurrentPageChanged: (Int) -> Unit = {},
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    val view = LocalView.current
    val density = LocalDensity.current
    val scope = rememberCoroutineScope()
    val viewConfig = LocalViewConfiguration.current

    val pagesState by workspaceRepository.pages.collectAsState()
    val items by workspaceRepository.items.collectAsState()
    val dockItems by workspaceRepository.dock.collectAsState()
    val shelves by workspaceRepository.shelves.collectAsState()
    val allApps by appsRepository.allApps.collectAsState()
    val settings by settingsRepository.settings.collectAsState()

    val itemsById = remember(items) { items.associateBy { it.id } }
    val page0Shelves = remember(shelves) { shelves.filter { it.pageId == 0 } }
    val nonHomeShelfPages = remember(shelves, itemsById) {
        partitionShelvesByMaxRows(shelves.filter { it.pageId != 0 }, itemsById, maxRowsPerPage = 6)
    }
    val currentPage0Shelves by rememberUpdatedState(page0Shelves)
    val currentNonHomeShelfPages by rememberUpdatedState(nonHomeShelfPages)

    val orderedPages = remember(pagesState) {
        pagesState.filter { it.pageId != -1 }.ifEmpty { listOf(WorkspacePage(0)) }
    }
    val allAppsByKey = remember(allApps) {
        allApps.associateBy { it.key }
    }

    val defaultHomeIndex = remember(orderedPages, settings.defaultHomePageId) {
        orderedPages.indexOfFirst { it.pageId == settings.defaultHomePageId }.coerceAtLeast(0)
    }

    val pagerState = rememberPagerState(
        initialPage = defaultHomeIndex,
        pageCount = { orderedPages.size }
    )

    // Track logical pageId across page insertions on the left without Effect ordering races
    var activeLogicalPageId by remember { mutableIntStateOf(settings.defaultHomePageId) }

    LaunchedEffect(pagerState.currentPage) {
        val current = orderedPages.getOrNull(pagerState.currentPage)?.pageId
        if (current != null) {
            activeLogicalPageId = current
            onCurrentPageChanged(current)
        }
    }

    LaunchedEffect(orderedPages) {
        val currentAtPager = orderedPages.getOrNull(pagerState.currentPage)?.pageId
        if (currentAtPager != activeLogicalPageId) {
            val targetIdx = orderedPages.indexOfFirst { it.pageId == activeLogicalPageId }
            if (targetIdx >= 0) {
                pagerState.scrollToPage(targetIdx)
            } else {
                val fallbackIdx = orderedPages.indexOfFirst { it.pageId == settings.defaultHomePageId }
                    .coerceAtLeast(0)
                pagerState.scrollToPage(fallbackIdx)
                val fallbackId = orderedPages.getOrNull(fallbackIdx)?.pageId ?: settings.defaultHomePageId
                activeLogicalPageId = fallbackId
                onCurrentPageChanged(fallbackId)
            }
        }
    }

    // Overlay states
    var openFolderId by remember { mutableStateOf<Long?>(null) }
    var openFolderOrigin by remember { mutableStateOf(Rect.Zero) }
    var activeContextMenu by remember { mutableStateOf<ActiveContextMenu?>(null) }
    var activeResizeWidgetId by remember { mutableStateOf<Long?>(null) }
    var showPageOverview by remember { mutableStateOf(false) }
    var showWidgetPicker by remember { mutableStateOf(false) }
    var widgetPickerTargetPageId by remember { mutableIntStateOf(0) }
    var showAccessibilityGuide by remember { mutableStateOf(false) }

    LaunchedEffect(sidebarWidgetPickerTrigger) {
        if (sidebarWidgetPickerTrigger > 0) {
            widgetPickerTargetPageId = -1
            showWidgetPicker = true
        }
    }

    LaunchedEffect(pagerState.isScrollInProgress) {
        if (pagerState.isScrollInProgress && activeContextMenu != null) {
            activeContextMenu = null
        }
    }

    // High-frequency pointer/bounds holders isolated from discrete drag state
    var activeHomeDrag by remember { mutableStateOf<ActiveHomeDrag?>(null) }
    var activeShelfDrag by remember { mutableStateOf<ActiveShelfDrag?>(null) }
    val dragPointerRootState = remember { mutableStateOf(Offset.Zero) }
    val dragVelocityXState = remember { mutableFloatStateOf(0f) }

    val homeRootBoundsHolder = remember { RectHolder() }
    val activePageGridBoundsHolder = remember { RectHolder() }
    var activePageMetrics by remember { mutableStateOf<HomeGridMetrics?>(null) }
    val dockRowBoundsHolder = remember { RectHolder() }
    val removePillBoundsHolder = remember { RectHolder() }
    val shelfCardBounds = remember { HashMap<Long, Rect>() }
    val shelfItemBounds = remember { HashMap<Long, MutableMap<Long, Rect>>() }
    var edgeFlipDir by remember { mutableIntStateOf(0) }

    LaunchedEffect(jumpToHomeTrigger) {
        if (jumpToHomeTrigger > 0) {
            openFolderId = null
            activeContextMenu = null
            activeResizeWidgetId = null
            showPageOverview = false
            showWidgetPicker = false
            showAccessibilityGuide = false
            val targetIdx = orderedPages.indexOfFirst { it.pageId == settings.defaultHomePageId }.coerceAtLeast(0)
            if (pagerState.currentPage != targetIdx) {
                pagerState.animateScrollToPage(targetIdx)
            }
        }
    }

    BackHandler(
        enabled = activeResizeWidgetId != null || activeContextMenu != null
    ) {
        when {
            activeContextMenu != null -> activeContextMenu = null
            activeResizeWidgetId != null -> activeResizeWidgetId = null
        }
    }

    val openFolder = remember(items, openFolderId) {
        openFolderId?.let { fid ->
            items.filterIsInstance<GridItem.FolderItem>().firstOrNull { it.id == fid }
        }
    }
    LaunchedEffect(openFolderId, openFolder) {
        if (openFolderId != null && openFolder == null) {
            openFolderId = null
        }
    }

    val blockingModalOverlayActive = showPageOverview ||
        showWidgetPicker ||
        showAccessibilityGuide ||
        openFolder != null

    val localOverlayActive = blockingModalOverlayActive || activeContextMenu != null

    val fullBlurOverlayActive = showPageOverview || showWidgetPicker || showAccessibilityGuide
    val localBlurProgressState = animateFloatAsState(
        targetValue = if (fullBlurOverlayActive) 1f else 0f,
        animationSpec = tween(durationMillis = 180, easing = FastOutSlowInEasing),
        label = "localOverlayBlur"
    )
    val folderOpenProgress = remember { mutableFloatStateOf(0f) }
    rememberOverlayProgressDecay(isClosed = openFolder == null, progress = folderOpenProgress)

    val contextMenuProgress = remember { mutableFloatStateOf(0f) }
    rememberOverlayProgressDecay(isClosed = activeContextMenu == null, progress = contextMenuProgress)

    val currentVerticalDrag by rememberUpdatedState(onVerticalDrawerDrag)
    val currentVerticalDragEnd by rememberUpdatedState(onVerticalDrawerDragEnd)
    val currentDrawerProgressProvider by rememberUpdatedState(drawerProgressProvider)

    val candidateId = activeHomeDrag?.candidateMergeId
    LaunchedEffect(candidateId) {
        if (candidateId != null) {
            delay(140L)
            val cur = activeHomeDrag ?: return@LaunchedEffect
            if (cur.candidateMergeId == candidateId && cur.confirmedMergeId != candidateId) {
                activeHomeDrag = cur.copy(confirmedMergeId = candidateId)
                view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
            }
        }
    }

    // Keyed on currentPage too so holding at a screen edge keeps flipping across multiple pages
    LaunchedEffect(edgeFlipDir, pagerState.currentPage) {
        if (edgeFlipDir != 0) {
            delay(420L)
            if (activeHomeDrag == null) return@LaunchedEffect
            val targetPage = (pagerState.currentPage + edgeFlipDir).coerceIn(0, orderedPages.lastIndex)
            if (targetPage != pagerState.currentPage) {
                view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
                pagerState.animateScrollToPage(targetPage)
            }
        }
    }

    val edgeZonePx = with(density) { 28.dp.toPx() }
    val removeSlopPx = with(density) { 10.dp.toPx() }
    val dockSlopPx = with(density) { 14.dp.toPx() }

    fun updateShelfDragPointer(pointerRoot: Offset, vx: Float) {
        dragPointerRootState.value = pointerRoot
        dragVelocityXState.floatValue = vx
        val cur = activeShelfDrag ?: return
        val removeBounds = removePillBoundsHolder.rect
        val overRemove = removeBounds != Rect.Zero &&
            pointerRoot.x in (removeBounds.left - removeSlopPx)..(removeBounds.right + removeSlopPx) &&
            pointerRoot.y in (removeBounds.top - removeSlopPx)..(removeBounds.bottom + removeSlopPx)
        if (overRemove && !cur.isHoveringRemove) {
            view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
        }

        val curPageId = orderedPages.getOrNull(pagerState.currentPage)?.pageId ?: 0
        val currentPageShelfIds = when {
            curPageId == 0 -> currentPage0Shelves.map { it.id }.toSet()
            curPageId >= 1 -> currentNonHomeShelfPages.getOrNull(curPageId - 1)?.map { it.id }?.toSet().orEmpty()
            else -> emptySet()
        }
        val candidates = shelfCardBounds.entries.filter { it.key in currentPageShelfIds && it.value != Rect.Zero }
        val hitShelfId = if (overRemove) {
            null
        } else {
            candidates.firstOrNull { pointerRoot in it.value }?.key
                ?: candidates.minByOrNull { (_, r) ->
                    val cy = r.center.y
                    abs(pointerRoot.y - cy)
                }?.key
        }
        val targetIdx = if (hitShelfId != null) {
            val slotMap = shelfItemBounds[hitShelfId]
            val targetShelf = shelves.firstOrNull { it.id == hitShelfId }
            val otherIds = targetShelf?.itemIds?.filter { it != cur.item.id }.orEmpty()
            otherIds.count { oid ->
                val rect = slotMap?.get(oid)
                rect != null && (rect.bottom < pointerRoot.y || (pointerRoot.y in rect.top..rect.bottom && rect.center.x < pointerRoot.x))
            }.coerceIn(0, otherIds.size)
        } else 0

        if (hitShelfId != cur.targetShelfId || targetIdx != cur.targetIndex) {
            if (!overRemove && hitShelfId != null) {
                view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
            }
        }
        activeShelfDrag = cur.copy(
            targetShelfId = hitShelfId,
            targetIndex = targetIdx,
            isHoveringRemove = overRemove
        )
    }

    fun cancelShelfDrag() {
        activeShelfDrag = null
        removePillBoundsHolder.rect = Rect.Zero
    }

    fun finishShelfDrag() {
        val drag = activeShelfDrag ?: return
        activeShelfDrag = null
        removePillBoundsHolder.rect = Rect.Zero
        if (drag.isHoveringRemove) {
            workspaceRepository.removeItemFromHome(drag.item.id)
            return
        }
        val targetShelfId = drag.targetShelfId ?: return
        workspaceRepository.moveShelfItem(drag.item.id, targetShelfId, drag.targetIndex)
    }

    fun updateHomeDragPointer(pointerRoot: Offset, vx: Float) {
        dragPointerRootState.value = pointerRoot
        dragVelocityXState.floatValue = vx

        val cur = activeHomeDrag ?: return
        val removeBounds = removePillBoundsHolder.rect
        val overRemove = removeBounds != Rect.Zero &&
            pointerRoot.x in (removeBounds.left - removeSlopPx)..(removeBounds.right + removeSlopPx) &&
            pointerRoot.y in (removeBounds.top - removeSlopPx)..(removeBounds.bottom + removeSlopPx)
        if (overRemove && !cur.isHoveringRemove) {
            view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
        }

        val payload = cur.payload
        val canDropInDock = settings.showDock && (
            payload is DragPayload.DockItem ||
                (payload is DragPayload.HomeItem && payload.item is GridItem.AppShortcut)
            )
        val dockBounds = dockRowBoundsHolder.rect
        val overDock = canDropInDock &&
            dockBounds != Rect.Zero &&
            pointerRoot.x in (dockBounds.left - dockSlopPx)..(dockBounds.right + dockSlopPx) &&
            pointerRoot.y in (dockBounds.top - dockSlopPx)..(dockBounds.bottom + dockSlopPx)

        val visibleDock = dockItems.take(settings.dockCount)
        val dockSlotCount = when {
            payload is DragPayload.DockItem -> visibleDock.size.coerceAtLeast(1)
            visibleDock.size < settings.dockCount -> (visibleDock.size + 1).coerceAtLeast(1)
            else -> visibleDock.size.coerceAtLeast(1)
        }
        val nextDockSlot = if (overDock) {
            val frac = ((pointerRoot.x - dockBounds.left) / dockBounds.width.coerceAtLeast(1f))
                .coerceIn(0f, 0.9999f)
            (frac * dockSlotCount).toInt().coerceIn(0, dockSlotCount - 1)
        } else null
        if (nextDockSlot != null && nextDockSlot != cur.hoverDockSlot) {
            view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
        }

        val rootBounds = homeRootBoundsHolder.rect
        edgeFlipDir = if (!overRemove && !overDock && rootBounds != Rect.Zero) {
            when {
                pointerRoot.x <= rootBounds.left + edgeZonePx && pagerState.currentPage > 0 -> -1
                pointerRoot.x >= rootBounds.right - edgeZonePx && pagerState.currentPage < orderedPages.lastIndex -> 1
                else -> 0
            }
        } else 0

        val cols = settings.cols.coerceIn(4, 6)
        val rows = settings.rows.coerceIn(5, 7)
        val gBounds = activePageGridBoundsHolder.rect
        val metrics = activePageMetrics
        var nextCol = -1
        var nextRow = -1
        var candMerge: Long? = null

        val inGridBounds = gBounds != Rect.Zero &&
            pointerRoot.x in gBounds.left..gBounds.right &&
            pointerRoot.y in gBounds.top..gBounds.bottom

        if (!overRemove && !overDock && inGridBounds && metrics != null) {
            val stepX = (metrics.cellW + metrics.gapH).coerceAtLeast(1f)
            val stepY = (metrics.cellH + metrics.gapV).coerceAtLeast(1f)
            val draggedWidget = (payload as? DragPayload.HomeItem)?.item as? GridItem.WidgetItem
            if (draggedWidget != null) {
                nextCol = (((pointerRoot.x - gBounds.left) / stepX) - (draggedWidget.colSpan - 1) * 0.5f)
                    .roundToInt()
                    .coerceIn(0, (cols - draggedWidget.colSpan).coerceAtLeast(0))
                nextRow = (((pointerRoot.y - gBounds.top) / stepY) - (draggedWidget.rowSpan - 1) * 0.5f)
                    .roundToInt()
                    .coerceIn(0, (rows - draggedWidget.rowSpan).coerceAtLeast(0))
            } else {
                nextCol = ((pointerRoot.x - gBounds.left) / stepX).toInt().coerceIn(0, cols - 1)
                nextRow = ((pointerRoot.y - gBounds.top) / stepY).toInt().coerceIn(0, rows - 1)
            }

            val dragAppSourceId = (payload as? DragPayload.HomeItem)?.item?.id
            val isSingleApp = payload is DragPayload.DockItem ||
                (payload is DragPayload.HomeItem && payload.item is GridItem.AppShortcut)
            if (isSingleApp) {
                val curPageId = orderedPages.getOrNull(pagerState.currentPage)?.pageId ?: settings.defaultHomePageId
                val cellItem = items.firstOrNull {
                    it.pageId == curPageId &&
                        it.id != dragAppSourceId &&
                        it !is GridItem.WidgetItem &&
                        it.col == nextCol &&
                        it.row == nextRow
                }
                if (cellItem != null) {
                    val cellLeft = gBounds.left + nextCol * stepX
                    val cellTop = gBounds.top + nextRow * stepY
                    val inInner60 = pointerRoot.x in (cellLeft + metrics.cellW * 0.20f)..(cellLeft + metrics.cellW * 0.80f) &&
                        pointerRoot.y in (cellTop + metrics.cellH * 0.20f)..(cellTop + metrics.cellH * 0.80f)
                    if (inInner60) {
                        candMerge = cellItem.id
                    }
                }
            }
        }

        val cellChanged = nextCol != cur.hoverCol || nextRow != cur.hoverRow
        val confirmedId = if (candMerge != null && cur.confirmedMergeId == candMerge) candMerge else null
        if (cellChanged && nextCol >= 0 && candMerge == null && !overRemove && !overDock) {
            view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
        }

        activeHomeDrag = cur.copy(
            hoverCol = nextCol,
            hoverRow = nextRow,
            hoverDockSlot = nextDockSlot,
            candidateMergeId = candMerge,
            confirmedMergeId = confirmedId,
            isHoveringRemove = overRemove
        )
    }

    fun cancelHomeDrag() {
        activeHomeDrag = null
        edgeFlipDir = 0
        removePillBoundsHolder.rect = Rect.Zero
    }

    fun finishHomeDrag() {
        val drag = activeHomeDrag ?: return
        activeHomeDrag = null
        edgeFlipDir = 0
        removePillBoundsHolder.rect = Rect.Zero
        val currentPageId = orderedPages.getOrNull(pagerState.currentPage)?.pageId ?: return
        val payload = drag.payload

        if (drag.isHoveringRemove) {
            when (payload) {
                is DragPayload.HomeItem -> {
                    workspaceRepository.removeItemFromHome(payload.item.id)
                    val w = payload.item as? GridItem.WidgetItem
                    if (w != null && w.appWidgetId > 0) {
                        onDeleteAppWidgetId(w.appWidgetId)
                    }
                }
                is DragPayload.DockItem -> workspaceRepository.removeDockSlot(payload.entry.slotIndex)
            }
            return
        }

        val targetDockSlot = drag.hoverDockSlot
        if (targetDockSlot != null) {
            when (payload) {
                is DragPayload.DockItem -> {
                    workspaceRepository.reorderDock(payload.entry.slotIndex, targetDockSlot)
                }
                is DragPayload.HomeItem -> {
                    if (payload.item is GridItem.AppShortcut) {
                        workspaceRepository.moveShortcutToDock(
                            shortcutId = payload.item.id,
                            targetSlot = targetDockSlot,
                            maxDockCount = settings.dockCount
                        )
                    }
                }
            }
            return
        }

        val mergeId = drag.confirmedMergeId
        if (mergeId != null) {
            val target = items.firstOrNull { it.id == mergeId }
            when (payload) {
                is DragPayload.HomeItem -> if (payload.item is GridItem.AppShortcut) {
                    when (target) {
                        is GridItem.AppShortcut -> {
                            workspaceRepository.createFolderFromShortcuts(payload.item.id, target.id)
                            return
                        }
                        is GridItem.FolderItem -> {
                            workspaceRepository.addAppToFolder(
                                folderId = target.id,
                                appKey = payload.item.appKey,
                                removeSourceItemId = payload.item.id
                            )
                            return
                        }
                        else -> Unit
                    }
                }
                is DragPayload.DockItem -> {
                    when (target) {
                        is GridItem.AppShortcut -> {
                            workspaceRepository.mergeDockItemIntoHomeShortcut(payload.entry.slotIndex, target.id)
                            return
                        }
                        is GridItem.FolderItem -> {
                            workspaceRepository.addDockItemToFolder(payload.entry.slotIndex, target.id)
                            return
                        }
                        else -> Unit
                    }
                }
            }
        }

        val cols = settings.cols.coerceIn(4, 6)
        val rows = settings.rows.coerceIn(5, 7)
        if (drag.hoverCol !in 0 until cols || drag.hoverRow !in 0 until rows) return

        val pageItems = items.filter { it.pageId == currentPageId }
        val ignoreId = (payload as? DragPayload.HomeItem)?.item?.id
        val reservedRows = if (currentPageId == 0 && shelves.isNotEmpty()) 2 else 0
        val occupied = buildOccupiedMatrix(pageItems, cols, rows, ignoreItemId = ignoreId, reservedBottomRows = reservedRows)
        val draggedWidget = (payload as? DragPayload.HomeItem)?.item as? GridItem.WidgetItem
        val areaFree = if (draggedWidget != null) {
            canFitSpan(occupied, drag.hoverCol, drag.hoverRow, draggedWidget.colSpan, draggedWidget.rowSpan)
        } else {
            !occupied[drag.hoverRow][drag.hoverCol]
        }
        if (areaFree) {
            when (payload) {
                is DragPayload.HomeItem -> workspaceRepository.moveItem(payload.item.id, currentPageId, drag.hoverCol, drag.hoverRow)
                is DragPayload.DockItem -> workspaceRepository.moveDockItemToHome(
                    slotIndex = payload.entry.slotIndex,
                    pageId = currentPageId,
                    col = drag.hoverCol,
                    row = drag.hoverRow,
                    label = payload.entry.label
                )
            }
        }
    }

    val showScrim by remember {
        derivedStateOf { maxOf(drawerProgressProvider(), externalBlurProgressProvider()) > 0.01f }
    }

    Box(
        modifier = modifier
            .fillMaxSize()
            .onGloballyPositioned { homeRootBoundsHolder.rect = it.boundsInRoot() }
            .pointerInput(activeResizeWidgetId, localOverlayActive, activeHomeDrag != null) {
                if (activeResizeWidgetId != null || localOverlayActive || activeHomeDrag != null) return@pointerInput
                awaitEachGesture {
                    val down = awaitFirstDown(requireUnconsumed = false)
                    val velocityTracker = VelocityTracker()
                    velocityTracker.addPosition(down.uptimeMillis, Offset.Zero)
                    var totalDx = 0f
                    var totalDy = 0f
                    var peakUpVelocity = 0f
                    var verticalLocked = false
                    var abortedHorizontal = false
                    val touchSlop = viewConfig.touchSlop

                    while (true) {
                        val event = awaitPointerEvent()
                        val change = event.changes.firstOrNull { it.id == down.id } ?: break
                        if (!change.pressed) {
                            if (verticalLocked) {
                                val endVy = velocityTracker.calculateVelocity().y
                                val finalVy = if (totalDy < 0f && peakUpVelocity < -240f && endVy > -120f) {
                                    peakUpVelocity
                                } else {
                                    endVy
                                }
                                currentVerticalDragEnd(finalVy)
                            }
                            break
                        }

                        val delta = change.position - change.previousPosition
                        totalDx += delta.x
                        totalDy += delta.y
                        velocityTracker.addPosition(change.uptimeMillis, Offset(totalDx, totalDy))

                        val drawerOpenNow = currentDrawerProgressProvider() > 0.01f
                        if (!verticalLocked && !abortedHorizontal) {
                            if (change.isConsumed) {
                                abortedHorizontal = true
                                continue
                            }
                            val absDx = abs(totalDx)
                            val absDy = abs(totalDy)
                            if (absDx > touchSlop && absDx > absDy) {
                                abortedHorizontal = true
                            } else if (
                                totalDy > touchSlop * 1.4f &&
                                absDy > absDx * 1.25f &&
                                !drawerOpenNow
                            ) {
                                abortedHorizontal = true
                                change.consume()
                                view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
                                ScreenLockAccessibilityService.expandNotificationShade(context)
                            } else if (
                                absDy > touchSlop * 0.5f &&
                                absDy > absDx * 1.15f &&
                                (totalDy < 0f || drawerOpenNow)
                            ) {
                                verticalLocked = true
                                change.consume()
                                currentVerticalDrag(totalDy)
                            }
                        } else if (verticalLocked) {
                            change.consume()
                            val v = velocityTracker.calculateVelocity().y
                            if (v < peakUpVelocity) peakUpVelocity = v
                            currentVerticalDrag(delta.y)
                        }
                    }
                }
            }
    ) {
        // On-demand post-blur Home backdrop layer (recorded ONLY while folder or context menu is active)
        val homeBackdropLayer = rememberGraphicsLayer()
        val shouldRecordHomeBackdrop by remember {
            derivedStateOf {
                openFolder != null ||
                    folderOpenProgress.floatValue > 0.005f ||
                    activeContextMenu != null ||
                    contextMenuProgress.floatValue > 0.005f
            }
        }
        val homeBackdropTrigger: () -> Int = {
            (folderOpenProgress.floatValue * 100f).toInt() xor
                (contextMenuProgress.floatValue * 100f).toInt()
        }

        // Main Workspace + Dock layer (zero GPU cost at rest, structurally stable graphicsLayer)
        Column(
            modifier = Modifier
                .fillMaxSize()
                .drawWithContent {
                    if (shouldRecordHomeBackdrop) {
                        homeBackdropLayer.record {
                            this@drawWithContent.drawContent()
                        }
                        drawLayer(homeBackdropLayer)
                    } else {
                        drawContent()
                    }
                }
                .homeBackdropBlur(
                    progressProvider = {
                        maxOf(
                            drawerProgressProvider(),
                            localBlurProgressState.value,
                            externalBlurProgressProvider(),
                            contextMenuProgress.floatValue,
                            folderOpenProgress.floatValue
                        )
                    },
                    maxBlurDp = 18.dp,
                    maxScaleDelta = 0.04f
                )
                .statusBarsPadding()
        ) {
            val currentOnSidebarDrag by rememberUpdatedState(onHorizontalSidebarDrag)
            val currentOnSidebarDragEnd by rememberUpdatedState(onHorizontalSidebarDragEnd)
            val currentSidebarProgress by rememberUpdatedState(sidebarProgressProvider)
            val currentCanPullSidebar by rememberUpdatedState(
                pagerState.currentPage == 0 &&
                    !localOverlayActive &&
                    activeHomeDrag == null &&
                    activeShelfDrag == null &&
                    activeResizeWidgetId == null
            )

            val sidebarNestedScroll = remember {
                object : NestedScrollConnection {
                    override fun onPreScroll(available: Offset, source: NestedScrollSource): Offset {
                        if (source == NestedScrollSource.UserInput) {
                            val pullingOpen = available.x > 0f &&
                                currentCanPullSidebar &&
                                pagerState.currentPageOffsetFraction <= 0.001f
                            if (currentSidebarProgress() > 0.001f || pullingOpen) {
                                currentOnSidebarDrag(available.x)
                                return Offset(available.x, 0f)
                            }
                        }
                        return Offset.Zero
                    }

                    override fun onPostScroll(
                        consumed: Offset,
                        available: Offset,
                        source: NestedScrollSource
                    ): Offset {
                        if (source == NestedScrollSource.UserInput &&
                            available.x > 0f &&
                            currentCanPullSidebar
                        ) {
                            currentOnSidebarDrag(available.x)
                            return Offset(available.x, 0f)
                        }
                        return Offset.Zero
                    }

                    override suspend fun onPreFling(available: Velocity): Velocity {
                        if (currentSidebarProgress() > 0.001f) {
                            currentOnSidebarDragEnd(available.x)
                            return Velocity(available.x, 0f)
                        }
                        return Velocity.Zero
                    }

                    override suspend fun onPostFling(consumed: Velocity, available: Velocity): Velocity {
                        if (currentSidebarProgress() > 0.001f) {
                            currentOnSidebarDragEnd(available.x)
                            return Velocity(available.x, 0f)
                        }
                        return Velocity.Zero
                    }
                }
            }

            // Static Non-Scrolling Horizontal Home Pages (0, 1, 2...)
            HorizontalPager(
                state = pagerState,
                key = { idx -> orderedPages[idx].pageId },
                beyondViewportPageCount = 1,
                overscrollEffect = null,
                userScrollEnabled = activeResizeWidgetId == null && activeHomeDrag == null && activeShelfDrag == null && !localOverlayActive,
                modifier = Modifier
                    .fillMaxWidth()
                    .weight(1f)
                    .nestedScroll(sidebarNestedScroll)
                    .padding(top = 8.dp)
            ) { pageIndex ->
                val page = orderedPages[pageIndex]
                val isCurrentPage = pagerState.currentPage == pageIndex
                val pageItems = remember(items, page.pageId) {
                    items.filter { it.pageId == page.pageId }
                }
                val dragForThisPage = activeHomeDrag?.takeIf {
                    isCurrentPage && !it.isHoveringRemove && it.hoverDockSlot == null
                }
                val draggedHomeItemId = (activeHomeDrag?.payload as? DragPayload.HomeItem)?.item?.id
                    ?: activeShelfDrag?.item?.id
                    ?: openFolderId
                    ?: when (val cm = activeContextMenu) {
                        is ActiveContextMenu.AppShortcutMenu -> cm.item.id
                        is ActiveContextMenu.FolderMenu -> cm.item.id
                        else -> null
                    }

                val isPageBusyScrolling: () -> Boolean = {
                    pagerState.isScrollInProgress ||
                        abs(pagerState.currentPageOffsetFraction) > 0.02f ||
                        pagerState.currentPage != pageIndex
                }
                val isLongPressBlocked: () -> Boolean = {
                    localOverlayActive ||
                        !isCurrentPage ||
                        pagerState.isScrollInProgress ||
                        abs(pagerState.currentPageOffsetFraction) > 0.03f
                }

                val dynamicShelfPage = if (page.pageId >= 1) {
                    nonHomeShelfPages.getOrNull(page.pageId - 1).orEmpty()
                } else {
                    emptyList()
                }
                val activeDragSrcShelfId = activeShelfDrag?.sourceShelfId
                val activeDragTgtShelfId = activeShelfDrag?.takeIf { !it.isHoveringRemove }?.targetShelfId
                val activeDragTgtIdx = activeShelfDrag?.takeIf { !it.isHoveringRemove }?.targetIndex ?: -1

                when {
                    page.pageId >= 1 && dynamicShelfPage.isNotEmpty() -> {
                        StaticShelvesHomePage(
                            shelves = dynamicShelfPage,
                            allItems = items,
                            allAppsByKey = allAppsByKey,
                            iconResolver = iconResolver,
                            settings = settings,
                            activeHiddenItemId = draggedHomeItemId,
                            columns = 5,
                            cardSpacingDp = 7.dp,
                            iconSlotBaseDp = 44.dp,
                            labelFontSize = 10.5f,
                            cardBottomPadding = 8.dp,
                            cardTopPadding = 7.dp,
                            headerHeightDp = 18.dp,
                            headerGapDp = 3.dp,
                            activeDragSourceShelfId = activeDragSrcShelfId,
                            activeDragTargetShelfId = activeDragTgtShelfId,
                            activeDragTargetIndex = activeDragTgtIdx,
                            dragPointerRootProvider = { dragPointerRootState.value },
                            onShelfCardBoundsChanged = { sid, rect -> shelfCardBounds[sid] = rect },
                            onShelfItemBoundsChanged = { sid, iid, rect ->
                                shelfItemBounds.getOrPut(sid) { HashMap() }[iid] = rect
                            },
                            onStartShelfDrag = { item, sourceShelfId, rootPos ->
                                if (blockingModalOverlayActive) return@StaticShelvesHomePage
                                activeContextMenu = null
                                val startIdx = shelves.firstOrNull { it.id == sourceShelfId }
                                    ?.itemIds?.indexOf(item.id)?.coerceAtLeast(0) ?: 0
                                activeShelfDrag = ActiveShelfDrag(
                                    item = item,
                                    sourceShelfId = sourceShelfId,
                                    targetShelfId = sourceShelfId,
                                    targetIndex = startIdx
                                )
                                updateShelfDragPointer(rootPos, 0f)
                            },
                            onMoveShelfDrag = { rootPos, vx -> updateShelfDragPointer(rootPos, vx) },
                            onEndShelfDrag = { finishShelfDrag() },
                            onCancelShelfDrag = { cancelShelfDrag() },
                            onOpenFolder = { folder, bounds ->
                                if (localOverlayActive) return@StaticShelvesHomePage
                                openFolderOrigin = bounds
                                openFolderId = folder.id
                            },
                            onLaunchApp = { appKey, bounds ->
                                if (localOverlayActive) return@StaticShelvesHomePage
                                appsRepository.launchApp(appKey, bounds)
                            },
                            onLongPressShortcut = { shortcut, bounds ->
                                if (isLongPressBlocked()) return@StaticShelvesHomePage
                                activeContextMenu = ActiveContextMenu.AppShortcutMenu(
                                    item = shortcut,
                                    anchorBounds = bounds,
                                    baseSlotSize = 46.dp,
                                    labelFontSize = 10.8f
                                )
                            },
                            onLongPressFolder = { folder, bounds ->
                                if (isLongPressBlocked()) return@StaticShelvesHomePage
                                activeContextMenu = ActiveContextMenu.FolderMenu(
                                    item = folder,
                                    anchorBounds = bounds,
                                    baseSlotSize = 46.dp,
                                    labelFontSize = 10.8f
                                )
                            },
                            onLongPressShelfHeader = { shelfId, _, bounds ->
                                if (isLongPressBlocked()) return@StaticShelvesHomePage
                                val target = shelves.firstOrNull { it.id == shelfId } ?: return@StaticShelvesHomePage
                                activeContextMenu = ActiveContextMenu.ShelfMenu(target, bounds)
                            },
                            onEmptyDoubleTap = {
                                if (localOverlayActive || activeShelfDrag != null) return@StaticShelvesHomePage
                                if (settings.doubleTapLock) {
                                    if (ScreenLockAccessibilityService.isServiceEnabled(context)) {
                                        ScreenLockAccessibilityService.lockScreenNow()
                                    } else {
                                        showAccessibilityGuide = true
                                    }
                                }
                            },
                            onEmptyLongPress = {
                                if (!localOverlayActive && activeShelfDrag == null) showPageOverview = true
                            }
                        )
                    }

                    else -> {
                        val hasHomeShelves = page.pageId == 0 && page0Shelves.isNotEmpty()
                        val homeReservedBottomRows = if (hasHomeShelves) 2 else 0
                        Box(modifier = Modifier.fillMaxSize()) {
                            WorkspaceGridPage(
                                page = page,
                                pageItems = pageItems,
                                settings = settings,
                                iconResolver = iconResolver,
                                widgetHost = widgetHost,
                                allAppsByKey = allAppsByKey,
                                activeResizeWidgetId = activeResizeWidgetId,
                                activeDragItemId = draggedHomeItemId,
                                activeDraggedWidgetSpan = ((activeHomeDrag?.payload as? DragPayload.HomeItem)?.item as? GridItem.WidgetItem)
                                    ?.let { it.colSpan to it.rowSpan },
                                activeDragHoverCell = dragForThisPage
                                    ?.takeIf { it.confirmedMergeId == null && it.hoverCol >= 0 && it.hoverRow >= 0 }
                                    ?.let { it.hoverCol to it.hoverRow },
                                activeMergeTargetId = dragForThisPage?.confirmedMergeId,
                                isPagerScrollingProvider = isPageBusyScrolling,
                                reservedBottomRows = homeReservedBottomRows,
                                onGridMeasured = { rect, cw, ch, gh, gv ->
                                    if (isCurrentPage) {
                                        activePageGridBoundsHolder.rect = rect
                                        activePageMetrics = HomeGridMetrics(cw, ch, gh, gv)
                                    }
                                },
                                onLaunchApp = { appKey, bounds ->
                                    if (localOverlayActive) return@WorkspaceGridPage
                                    appsRepository.launchApp(appKey, bounds)
                                },
                                onOpenFolder = { folder, bounds ->
                                    if (localOverlayActive) return@WorkspaceGridPage
                                    openFolderOrigin = bounds
                                    openFolderId = folder.id
                                },
                                onLongPressShortcut = { shortcut, bounds ->
                                    if (isLongPressBlocked()) return@WorkspaceGridPage
                                    activeContextMenu = ActiveContextMenu.AppShortcutMenu(shortcut, bounds)
                                },
                                onLongPressFolder = { folder, bounds ->
                                    if (isLongPressBlocked()) return@WorkspaceGridPage
                                    activeContextMenu = ActiveContextMenu.FolderMenu(folder, bounds)
                                },
                                onStartItemDrag = { item, rootPos ->
                                    if (blockingModalOverlayActive) return@WorkspaceGridPage
                                    activeContextMenu = null
                                    activeResizeWidgetId = null
                                    activeHomeDrag = ActiveHomeDrag(payload = DragPayload.HomeItem(item))
                                    updateHomeDragPointer(rootPos, 0f)
                                },
                                onDragMove = { rootPos, vx -> updateHomeDragPointer(rootPos, vx) },
                                onDragEnd = { finishHomeDrag() },
                                onDragCancel = { cancelHomeDrag() },
                                onLongPressWidget = { widget, _, _ ->
                                    if (isLongPressBlocked()) return@WorkspaceGridPage
                                    activeContextMenu = null
                                    activeResizeWidgetId = widget.id
                                },
                                onActivatePlaceholderWidget = onActivatePlaceholderWidget,
                                onUpdateWidgetBounds = { widgetId, c, r, cs, rs ->
                                    val occupied = buildOccupiedMatrix(
                                        items = pageItems,
                                        cols = settings.cols.coerceIn(4, 6),
                                        rows = settings.rows.coerceIn(5, 7),
                                        ignoreItemId = widgetId,
                                        reservedBottomRows = homeReservedBottomRows
                                    )
                                    if (canFitSpan(occupied, c, r, cs, rs)) {
                                        workspaceRepository.updateWidgetBounds(widgetId, c, r, cs, rs)
                                    }
                                },
                                onConfigureWidget = { appWidgetId ->
                                    onRequestConfigureWidget(appWidgetId)
                                },
                                onRemoveWidget = { widget ->
                                    activeResizeWidgetId = null
                                    workspaceRepository.removeItemFromHome(widget.id)
                                    if (widget.appWidgetId > 0) onDeleteAppWidgetId(widget.appWidgetId)
                                },
                                onDoneResizeWidget = { activeResizeWidgetId = null },
                                onEmptyDoubleTap = {
                                    if (settings.doubleTapLock) {
                                        if (ScreenLockAccessibilityService.isServiceEnabled(context)) {
                                            ScreenLockAccessibilityService.lockScreenNow()
                                        } else {
                                            showAccessibilityGuide = true
                                        }
                                    }
                                },
                                onEmptyLongPress = { showPageOverview = true }
                            )

                            if (hasHomeShelves) {
                                StaticShelvesHomePage(
                                    shelves = page0Shelves,
                                    allItems = items,
                                    allAppsByKey = allAppsByKey,
                                    iconResolver = iconResolver,
                                    settings = settings,
                                    activeHiddenItemId = draggedHomeItemId,
                                    columns = 5,
                                    cardSpacingDp = 9.dp,
                                    iconSlotBaseDp = 46.dp,
                                    labelFontSize = 10.8f,
                                    cardBottomPadding = 9.dp,
                                    cardTopPadding = 10.dp,
                                    fillParentHeight = false,
                                    handleEmptyGestures = false,
                                    activeDragSourceShelfId = activeDragSrcShelfId,
                                    activeDragTargetShelfId = activeDragTgtShelfId,
                                    activeDragTargetIndex = activeDragTgtIdx,
                                    dragPointerRootProvider = { dragPointerRootState.value },
                                    onShelfCardBoundsChanged = { sid, rect -> shelfCardBounds[sid] = rect },
                                    onShelfItemBoundsChanged = { sid, iid, rect ->
                                        shelfItemBounds.getOrPut(sid) { HashMap() }[iid] = rect
                                    },
                                    onStartShelfDrag = { item, sourceShelfId, rootPos ->
                                        if (blockingModalOverlayActive) return@StaticShelvesHomePage
                                        activeContextMenu = null
                                        val startIdx = shelves.firstOrNull { it.id == sourceShelfId }
                                            ?.itemIds?.indexOf(item.id)?.coerceAtLeast(0) ?: 0
                                        activeShelfDrag = ActiveShelfDrag(
                                            item = item,
                                            sourceShelfId = sourceShelfId,
                                            targetShelfId = sourceShelfId,
                                            targetIndex = startIdx
                                        )
                                        updateShelfDragPointer(rootPos, 0f)
                                    },
                                    onMoveShelfDrag = { rootPos, vx -> updateShelfDragPointer(rootPos, vx) },
                                    onEndShelfDrag = { finishShelfDrag() },
                                    onCancelShelfDrag = { cancelShelfDrag() },
                                    onOpenFolder = { folder, bounds ->
                                        if (localOverlayActive) return@StaticShelvesHomePage
                                        openFolderOrigin = bounds
                                        openFolderId = folder.id
                                    },
                                    onLaunchApp = { appKey, bounds ->
                                        if (localOverlayActive) return@StaticShelvesHomePage
                                        appsRepository.launchApp(appKey, bounds)
                                    },
                                    onLongPressShortcut = { shortcut, bounds ->
                                        if (isLongPressBlocked()) return@StaticShelvesHomePage
                                        activeContextMenu = ActiveContextMenu.AppShortcutMenu(
                                            item = shortcut,
                                            anchorBounds = bounds,
                                            baseSlotSize = 46.dp,
                                            labelFontSize = 10.8f
                                        )
                                    },
                                    onLongPressFolder = { folder, bounds ->
                                        if (isLongPressBlocked()) return@StaticShelvesHomePage
                                        activeContextMenu = ActiveContextMenu.FolderMenu(
                                            item = folder,
                                            anchorBounds = bounds,
                                            baseSlotSize = 46.dp,
                                            labelFontSize = 10.8f
                                        )
                                    },
                                    onLongPressShelfHeader = { shelfId, _, bounds ->
                                        if (isLongPressBlocked()) return@StaticShelvesHomePage
                                        val target = shelves.firstOrNull { it.id == shelfId } ?: return@StaticShelvesHomePage
                                        activeContextMenu = ActiveContextMenu.ShelfMenu(target, bounds)
                                    },
                                    onEmptyDoubleTap = {},
                                    onEmptyLongPress = {},
                                    modifier = Modifier
                                        .align(Alignment.BottomCenter)
                                        .padding(bottom = 6.dp)
                                )
                            }
                        }
                    }
                }
            }

            // Floating Indicator Pill with Left Widget Sidebar shortcut trigger
            PageIndicatorPill(
                pages = orderedPages,
                pagerState = pagerState,
                defaultHomePageId = settings.defaultHomePageId,
                onJumpToPageIndex = { idx ->
                    scope.launch { pagerState.animateScrollToPage(idx) }
                },
                onOpenLeftSidebar = onOpenLeftSidebar,
                modifier = Modifier
                    .align(Alignment.CenterHorizontally)
                    .padding(top = 4.dp, bottom = 10.dp)
                    .graphicsLayer {
                        alpha = if (activeHomeDrag != null || activeShelfDrag != null) 0f else 1f
                    }
            )

            // Persistent Dock
            if (settings.showDock) {
                val draggedDockSlot = (activeHomeDrag?.payload as? DragPayload.DockItem)?.entry?.slotIndex
                    ?: (activeContextMenu as? ActiveContextMenu.DockMenu)?.entry?.slotIndex
                val dockDropHoverSlot = activeHomeDrag?.hoverDockSlot
                val isDraggingFromHomeToDock = activeHomeDrag?.payload is DragPayload.HomeItem
                val canDropActiveDragInDock = activeHomeDrag?.payload?.let { p ->
                    p is DragPayload.DockItem || (p is DragPayload.HomeItem && p.item is GridItem.AppShortcut)
                } ?: false
                val dimDockForRemove = activeShelfDrag != null || (activeHomeDrag != null && !canDropActiveDragInDock)
                val visibleDockList = dockItems.take(settings.dockCount)
                val draggedDockVisualIdx = (activeHomeDrag?.payload as? DragPayload.DockItem)?.let { payload ->
                    visibleDockList.indexOfFirst { it.slotIndex == payload.entry.slotIndex }
                } ?: -1
                PersistentDock(
                    dockItems = visibleDockList,
                    settings = settings,
                    iconResolver = iconResolver,
                    showDrawerButton = settings.showDockDrawerBtn,
                    draggedSlotIndex = draggedDockSlot,
                    draggedVisualIndex = draggedDockVisualIdx,
                    hoverDropSlotIndex = dockDropHoverSlot,
                    showAppendDropSlot = isDraggingFromHomeToDock && dockDropHoverSlot != null &&
                        dockDropHoverSlot >= visibleDockList.size,
                    dragPointerRootProvider = { dragPointerRootState.value },
                    onDockRowMeasured = { dockRowBoundsHolder.rect = it },
                    onOpenDrawer = {
                        if (!localOverlayActive) onOpenDrawer()
                    },
                    onLaunchDockItem = { entry, bounds ->
                        if (localOverlayActive) return@PersistentDock
                        appsRepository.launchApp(entry.appKey, bounds)
                    },
                    onLongPressDockItem = { entry, bounds ->
                        if (localOverlayActive) return@PersistentDock
                        activeContextMenu = ActiveContextMenu.DockMenu(entry, bounds)
                    },
                    onStartDockDrag = { entry, rootPos ->
                        if (blockingModalOverlayActive) return@PersistentDock
                        activeContextMenu = null
                        activeHomeDrag = ActiveHomeDrag(payload = DragPayload.DockItem(entry))
                        updateHomeDragPointer(rootPos, 0f)
                    },
                    onDockDragMove = { rootPos, vx -> updateHomeDragPointer(rootPos, vx) },
                    onDockDragEnd = { finishHomeDrag() },
                    onDockDragCancel = { cancelHomeDrag() },
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp)
                        .navigationBarsPadding()
                        .padding(bottom = 28.dp)
                        .graphicsLayer {
                            alpha = if (dimDockForRemove) 0.18f else 1f
                        }
                )
            } else {
                Spacer(
                    modifier = Modifier
                        .navigationBarsPadding()
                        .height(24.dp)
                )
            }
        }

        // Live Direct Drag-to-Move / Stack Overlays (Edge Page Shimmer, Top Remove Pill, 120Hz Floating Proxy)
        val liveDrag = activeHomeDrag
        if (liveDrag != null) {
            if (edgeFlipDir == -1) {
                Box(
                    modifier = Modifier
                        .align(Alignment.CenterStart)
                        .fillMaxHeight()
                        .width(24.dp)
                        .background(
                            Brush.horizontalGradient(
                                listOf(Color(0x26F2F2F5), Color.Transparent)
                            )
                        )
                )
            } else if (edgeFlipDir == 1) {
                Box(
                    modifier = Modifier
                        .align(Alignment.CenterEnd)
                        .fillMaxHeight()
                        .width(24.dp)
                        .background(
                            Brush.horizontalGradient(
                                listOf(Color.Transparent, Color(0x26F2F2F5))
                            )
                        )
                )
            }

            val removeFill by animateColorAsState(
                targetValue = if (liveDrag.isHoveringRemove) Color(0xD945181A) else Color(0xCC18181A),
                animationSpec = tween(140),
                label = "removePillBg"
            )
            val removeBorder by animateColorAsState(
                targetValue = if (liveDrag.isHoveringRemove) Color(0x99F87171) else Color(0x38FFFFFF),
                animationSpec = tween(140),
                label = "removePillBorder"
            )
            val removeText by animateColorAsState(
                targetValue = if (liveDrag.isHoveringRemove) Color(0xFFFCA5A5) else Color(0xFFE4E4E7),
                animationSpec = tween(140),
                label = "removePillText"
            )

            val canDropInDock = settings.showDock && (
                liveDrag.payload is DragPayload.DockItem ||
                    (liveDrag.payload is DragPayload.HomeItem && liveDrag.payload.item is GridItem.AppShortcut)
                )
            Box(
                modifier = Modifier
                    .align(Alignment.BottomCenter)
                    .navigationBarsPadding()
                    .padding(bottom = if (canDropInDock) 108.dp else 38.dp)
                    .onGloballyPositioned { removePillBoundsHolder.rect = it.boundsInRoot() }
                    .height(40.dp)
                    .clip(RoundedCornerShape(999.dp))
                    .background(removeFill)
                    .border(1.dp, removeBorder, RoundedCornerShape(999.dp))
                    .padding(horizontal = 18.dp),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = "Remove from Home",
                    color = removeText,
                    fontSize = 13.sp,
                    fontWeight = FontWeight.SemiBold
                )
            }

            val proxyLiftState = animateFloatAsState(
                targetValue = 1f,
                animationSpec = spring(dampingRatio = 0.74f, stiffness = 560f),
                label = "homeDragProxyLift"
            )
            val iconSize = 54.dp * settings.iconScale
            val thumbClearancePx = with(density) { 18.dp.toPx() }
            val isFolderDrag = (liveDrag.payload as? DragPayload.HomeItem)?.item is GridItem.FolderItem
            val targetLiftScale = if (isFolderDrag) 1.10f else 1.14f

            FloatingDragProxy(
                pointerProvider = {
                    dragPointerRootState.value - homeRootBoundsHolder.rect.topLeft - Offset(0f, thumbClearancePx)
                },
                scale = targetLiftScale,
                alpha = 0.96f,
                modifier = Modifier
                    .graphicsLayer {
                        val s = lerpFloat(0.88f, 1.0f, proxyLiftState.value)
                        scaleX = s
                        scaleY = s
                        rotationZ = (dragVelocityXState.floatValue * 0.0018f).coerceIn(-5.5f, 5.5f)
                    }
                    .shadow(14.dp, RoundedCornerShape(16.dp), clip = false)
            ) {
                when (val payload = liveDrag.payload) {
                    is DragPayload.HomeItem -> when (val dragItem = payload.item) {
                        is GridItem.AppShortcut -> {
                            val bmp = rememberResolvedIcon(
                                key = dragItem.appKey,
                                iconResolver = iconResolver,
                                settings = settings,
                                customIconUri = dragItem.customIconUri
                            )
                            AppIconImage(
                                bitmap = bmp,
                                label = dragItem.label,
                                size = iconSize
                            )
                        }
                        is GridItem.FolderItem -> {
                            StackedFolderIcon(
                                folder = dragItem,
                                iconResolver = iconResolver,
                                settings = settings.copy(showHomeLabels = false),
                                allAppsByKey = allAppsByKey,
                                onOpen = {},
                                onLongPress = {}
                            )
                        }
                        is GridItem.WidgetItem -> {
                            Box(
                                modifier = Modifier
                                    .clip(RoundedCornerShape(22.dp))
                                    .background(Color(0xB818181E))
                                    .border(1.2.dp, Color(0x66FFFFFF), RoundedCornerShape(22.dp))
                                    .padding(horizontal = 18.dp, vertical = 14.dp),
                                contentAlignment = Alignment.Center
                            ) {
                                Text(
                                    text = "${dragItem.label.ifBlank { "Widget" }} · ${dragItem.colSpan}\u00D7${dragItem.rowSpan}",
                                    color = Color(0xFFF5F5F7),
                                    fontSize = 13.sp,
                                    fontWeight = FontWeight.SemiBold,
                                    maxLines = 1
                                )
                            }
                        }
                    }
                    is DragPayload.DockItem -> {
                        val bmp = rememberResolvedIcon(
                            key = payload.entry.appKey,
                            iconResolver = iconResolver,
                            settings = settings
                        )
                        AppIconImage(
                            bitmap = bmp,
                            label = payload.entry.label,
                            size = iconSize
                        )
                    }
                }
            }
        }

        // Live Shelf Drag-to-Move Overlay (Top Remove Pill + 120Hz Floating Proxy)
        val liveShelfDrag = activeShelfDrag
        if (liveShelfDrag != null) {
            val sRemoveFill by animateColorAsState(
                targetValue = if (liveShelfDrag.isHoveringRemove) Color(0xD945181A) else Color(0xCC18181A),
                animationSpec = tween(140),
                label = "shelfRemoveBg"
            )
            val sRemoveBorder by animateColorAsState(
                targetValue = if (liveShelfDrag.isHoveringRemove) Color(0x99F87171) else Color(0x38FFFFFF),
                animationSpec = tween(140),
                label = "shelfRemoveBorder"
            )
            val sRemoveText by animateColorAsState(
                targetValue = if (liveShelfDrag.isHoveringRemove) Color(0xFFFCA5A5) else Color(0xFFE4E4E7),
                animationSpec = tween(140),
                label = "shelfRemoveText"
            )
            Box(
                modifier = Modifier
                    .align(Alignment.BottomCenter)
                    .navigationBarsPadding()
                    .padding(bottom = 38.dp)
                    .onGloballyPositioned { removePillBoundsHolder.rect = it.boundsInRoot() }
                    .height(40.dp)
                    .clip(RoundedCornerShape(999.dp))
                    .background(sRemoveFill)
                    .border(1.dp, sRemoveBorder, RoundedCornerShape(999.dp))
                    .padding(horizontal = 18.dp),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = "Remove from Home",
                    color = sRemoveText,
                    fontSize = 13.sp,
                    fontWeight = FontWeight.SemiBold
                )
            }
            val thumbClearancePx = with(density) { 18.dp.toPx() }
            FloatingDragProxy(
                pointerProvider = {
                    dragPointerRootState.value - homeRootBoundsHolder.rect.topLeft - Offset(0f, thumbClearancePx)
                },
                scale = 1.12f,
                alpha = 0.96f,
                modifier = Modifier
                    .graphicsLayer {
                        rotationZ = (dragVelocityXState.floatValue * 0.0016f).coerceIn(-5f, 5f)
                    }
                    .shadow(14.dp, RoundedCornerShape(16.dp), clip = false)
            ) {
                when (val sItem = liveShelfDrag.item) {
                    is GridItem.AppShortcut -> {
                        val bmp = rememberResolvedIcon(
                            key = sItem.appKey,
                            iconResolver = iconResolver,
                            settings = settings,
                            customIconUri = sItem.customIconUri
                        )
                        AppIconImage(
                            bitmap = bmp,
                            label = sItem.label,
                            size = 48.dp * settings.iconScale
                        )
                    }
                    is GridItem.FolderItem -> {
                        StackedFolderIcon(
                            folder = sItem,
                            iconResolver = iconResolver,
                            settings = settings.copy(showHomeLabels = false),
                            allAppsByKey = allAppsByKey,
                            baseSlotSize = 48.dp,
                            onOpen = {},
                            onLongPress = {}
                        )
                    }
                    is GridItem.WidgetItem -> Unit
                }
            }
        }

        // Coupled drawer / external overlay backdrop dim (deferred to draw phase)
        if (showScrim) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .drawBehind {
                        val scrimProgress = maxOf(drawerProgressProvider(), externalBlurProgressProvider())
                        if (scrimProgress > 0.01f) {
                            drawRect(Color(0xFF050505).copy(alpha = (scrimProgress * 0.45f).coerceIn(0f, 0.45f)))
                        }
                    }
            )
        }

        // Hero Unstacking / Restacking Folder Sheet
        if (openFolder != null) {
            ThumbFolderSheet(
                folder = openFolder,
                originBounds = openFolderOrigin,
                iconResolver = iconResolver,
                allAppsByKey = allAppsByKey,
                settings = settings,
                externalProgress = folderOpenProgress,
                backdropLayer = homeBackdropLayer,
                backdropTrigger = homeBackdropTrigger,
                modifier = Modifier.fillMaxSize(),
                onLaunchApp = { key, bounds -> appsRepository.launchApp(key, bounds) },
                onOpenAppInfo = { key -> appsRepository.openAppInfo(key) },
                onUninstallApp = { key -> appsRepository.uninstallApp(key) },
                canUninstallApp = { key -> appsRepository.canUninstallApp(key) },
                onRenameFolder = { folderId, newTitle -> workspaceRepository.renameFolder(folderId, newTitle) },
                onReorderFolderApps = { folderId, keys -> workspaceRepository.reorderFolderApps(folderId, keys) },
                onRemoveAppFromFolder = { folderId, appKey -> workspaceRepository.removeAppFromFolder(folderId, appKey) },
                onMoveAppOutToHome = { folder, appKey ->
                    val entry = allAppsByKey[appKey] ?: return@ThumbFolderSheet
                    val slot = findFirstFreeCell(
                        pages = orderedPages,
                        items = items,
                        preferredPageId = folder.pageId,
                        cols = settings.cols,
                        rows = settings.rows
                    )
                    if (slot != null) {
                        workspaceRepository.ejectAppFromFolderToHome(
                            folderId = folder.id,
                            app = entry,
                            pageId = slot.first,
                            col = slot.second,
                            row = slot.third
                        )
                    } else {
                        scope.launch {
                            val newPageId = workspaceRepository.addPageRightAndAwait()
                            workspaceRepository.ejectAppFromFolderToHome(
                                folderId = folder.id,
                                app = entry,
                                pageId = newPageId,
                                col = 0,
                                row = 0
                            )
                        }
                    }
                },
                onDismiss = { openFolderId = null }
            )
        }

        // Unified Spotlight Context Menu Overlay
        val menu = activeContextMenu
        if (menu != null) {
            val actions = remember(menu) {
                when (menu) {
                    is ActiveContextMenu.AppShortcutMenu -> buildList {
                        add(SpotlightMenuAction("info", "App Info", LauncherIcons.InfoCircle))
                        add(SpotlightMenuAction("remove", "Remove", LauncherIcons.MinusCircle))
                        if (appsRepository.canUninstallApp(menu.item.appKey)) {
                            add(SpotlightMenuAction("uninstall", "Uninstall", LauncherIcons.TrashBin, isDestructive = true))
                        }
                    }
                    is ActiveContextMenu.FolderMenu -> listOf(
                        SpotlightMenuAction("open", "Open Folder", LauncherIcons.FolderOpen),
                        SpotlightMenuAction("remove", "Remove", LauncherIcons.MinusCircle)
                    )
                    is ActiveContextMenu.DockMenu -> buildList {
                        add(SpotlightMenuAction("info", "App Info", LauncherIcons.InfoCircle))
                        add(SpotlightMenuAction("remove_dock", "Remove", LauncherIcons.MinusCircle))
                        if (appsRepository.canUninstallApp(menu.entry.appKey)) {
                            add(SpotlightMenuAction("uninstall", "Uninstall", LauncherIcons.TrashBin, isDestructive = true))
                        }
                    }
                    is ActiveContextMenu.ShelfMenu -> {
                        val group = shelves.filter { it.pageId == menu.shelf.pageId }
                        val idxInGroup = group.indexOfFirst { it.id == menu.shelf.id }
                        buildList {
                            add(SpotlightMenuAction("add_apps", "Add Apps", LauncherIcons.Add))
                            add(SpotlightMenuAction("rename", "Rename", LauncherIcons.SlidersTune))
                            if (idxInGroup > 0) {
                                add(SpotlightMenuAction("move_up", "Move Up", LauncherIcons.MoveArrows))
                            }
                            if (idxInGroup >= 0 && idxInGroup < group.lastIndex) {
                                add(SpotlightMenuAction("move_down", "Move Down", LauncherIcons.MoveArrows))
                            }
                            if (menu.shelf.pageId == 0) {
                                add(SpotlightMenuAction("move_shelves", "Move to Shelves", LauncherIcons.LayersStack))
                            } else {
                                add(SpotlightMenuAction("move_home", "Move to Home", LauncherIcons.HomeGlyph))
                            }
                            add(SpotlightMenuAction("delete_shelf", "Delete Shelf", LauncherIcons.TrashBin, isDestructive = true))
                        }
                    }
                }
            }
            SpotlightContextMenuOverlay(
                anchorBounds = menu.anchorBounds,
                actions = actions,
                externalProgress = contextMenuProgress,
                anchorIsRootCoords = true,
                scrimAlpha = 0.46f,
                backdropLayer = homeBackdropLayer,
                backdropTrigger = homeBackdropTrigger,
                backdropBlurRadius = 16.dp,
                backdropOcclusionColor = Color(0x8209090D),
                onActionClick = { action ->
                    activeContextMenu = null
                    when (menu) {
                        is ActiveContextMenu.AppShortcutMenu -> when (action.id) {
                            "info" -> appsRepository.openAppInfo(menu.item.appKey)
                            "remove" -> workspaceRepository.removeItemFromHome(menu.item.id)
                            "uninstall" -> appsRepository.uninstallApp(menu.item.appKey)
                        }
                        is ActiveContextMenu.FolderMenu -> when (action.id) {
                            "open" -> {
                                openFolderOrigin = menu.anchorBounds
                                openFolderId = menu.item.id
                            }
                            "remove" -> workspaceRepository.removeItemFromHome(menu.item.id)
                        }
                        is ActiveContextMenu.DockMenu -> when (action.id) {
                            "info" -> appsRepository.openAppInfo(menu.entry.appKey)
                            "remove_dock" -> workspaceRepository.removeDockSlot(menu.entry.slotIndex)
                            "uninstall" -> appsRepository.uninstallApp(menu.entry.appKey)
                        }
                        is ActiveContextMenu.ShelfMenu -> when (action.id) {
                            "add_apps" -> {
                                val existingKeys = menu.shelf.itemIds.mapNotNull { id ->
                                    (items.firstOrNull { it.id == id } as? GridItem.AppShortcut)?.appKey
                                }.toSet()
                                onOpenShelfEditor(ShelfEditorMode.AddApps(menu.shelf, existingKeys))
                            }
                            "rename" -> onOpenShelfEditor(ShelfEditorMode.Rename(menu.shelf))
                            "move_up" -> workspaceRepository.reorderShelf(menu.shelf.id, -1)
                            "move_down" -> workspaceRepository.reorderShelf(menu.shelf.id, 1)
                            "move_home" -> workspaceRepository.moveShelfToPage(menu.shelf.id, 0)
                            "move_shelves" -> workspaceRepository.moveShelfToPage(menu.shelf.id, 1)
                            "delete_shelf" -> workspaceRepository.deleteShelf(menu.shelf.id)
                        }
                    }
                },
                onDismiss = { activeContextMenu = null }
            ) {
                when (menu) {
                    is ActiveContextMenu.AppShortcutMenu -> {
                        val iconSize = menu.baseSlotSize * settings.iconScale
                        val bitmap = rememberResolvedIcon(
                            key = menu.item.appKey,
                            iconResolver = iconResolver,
                            settings = settings,
                            customIconUri = menu.item.customIconUri
                        )
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(horizontal = 2.dp, vertical = 2.dp),
                            horizontalAlignment = Alignment.CenterHorizontally,
                            verticalArrangement = Arrangement.Top
                        ) {
                            AppIconImage(
                                bitmap = bitmap,
                                label = menu.item.label,
                                size = iconSize
                            )
                            if (settings.showHomeLabels) {
                                Spacer(modifier = Modifier.height(4.dp))
                                HomeIconLabel(text = menu.item.label, fontSize = menu.labelFontSize)
                            }
                        }
                    }
                    is ActiveContextMenu.DockMenu -> {
                        val dockIconSize = (50.dp * settings.iconScale).coerceIn(38.dp, 58.dp)
                        val bitmap = rememberResolvedIcon(
                            key = menu.entry.appKey,
                            iconResolver = iconResolver,
                            settings = settings
                        )
                        AppIconImage(
                            bitmap = bitmap,
                            label = menu.entry.label,
                            size = dockIconSize
                        )
                    }
                    is ActiveContextMenu.FolderMenu -> {
                        StackedFolderIcon(
                            folder = menu.item,
                            iconResolver = iconResolver,
                            settings = settings,
                            allAppsByKey = allAppsByKey,
                            baseSlotSize = menu.baseSlotSize,
                            labelFontSize = menu.labelFontSize,
                            onOpen = {},
                            onLongPress = {},
                            modifier = Modifier.fillMaxWidth()
                        )
                    }
                    is ActiveContextMenu.ShelfMenu -> {
                        Box(
                            modifier = Modifier
                                .fillMaxSize()
                                .padding(horizontal = 4.dp),
                            contentAlignment = Alignment.CenterStart
                        ) {
                            Text(
                                text = menu.shelf.title,
                                color = Color(0xF5FFFFFF),
                                fontSize = 13.sp,
                                fontWeight = FontWeight.SemiBold,
                                letterSpacing = 0.2.sp,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                    }
                }
            }
        }

        // Page Manager Overview
        if (showPageOverview) {
            PageManagerOverview(
                pages = orderedPages,
                items = items,
                currentPageId = activeLogicalPageId,
                defaultHomePageId = settings.defaultHomePageId,
                settings = settings,
                iconResolver = iconResolver,
                dockItems = dockItems.take(settings.dockCount),
                allAppsByKey = allAppsByKey,
                shelves = shelves,
                onSelectPage = { pid ->
                    val idx = orderedPages.indexOfFirst { it.pageId == pid }
                    if (idx >= 0) {
                        showPageOverview = false
                        scope.launch { pagerState.animateScrollToPage(idx) }
                    }
                },
                onAddPageLeft = { workspaceRepository.addPageLeft() },
                onAddPageRight = { workspaceRepository.addPageRight() },
                onSetMainPage = { pid -> settingsRepository.update { it.copy(defaultHomePageId = pid) } },
                onDeletePage = { pid -> workspaceRepository.deletePage(pid) },
                onOpenWidgetPicker = {
                    showPageOverview = false
                    widgetPickerTargetPageId = activeLogicalPageId
                    showWidgetPicker = true
                },
                onCreateShelf = {
                    showPageOverview = false
                    onOpenShelfEditor(ShelfEditorMode.Create())
                },
                onOpenSettings = {
                    showPageOverview = false
                    onOpenSettings()
                },
                onDismiss = { showPageOverview = false }
            )
        }

        // Widget Picker Sheet
        AnimatedVisibility(
            visible = showWidgetPicker,
            enter = fadeIn(tween(190)) + slideInVertically(tween(240)) { it / 14 },
            exit = fadeOut(tween(140)) + slideOutVertically(tween(180)) { it / 14 }
        ) {
            WidgetPickerSheet(
                onRequestAddWidget = { providerInfo ->
                    val densityVal = context.resources.displayMetrics.density.coerceAtLeast(1f)
                    val spanCols = if (providerInfo.targetCellWidth > 0) {
                        providerInfo.targetCellWidth
                    } else {
                        ceil((providerInfo.minWidth / densityVal) / 74f).toInt().coerceIn(1, settings.cols)
                    }.coerceIn(1, settings.cols)
                    val spanRows = if (providerInfo.targetCellHeight > 0) {
                        providerInfo.targetCellHeight
                    } else {
                        ceil((providerInfo.minHeight / densityVal) / 74f).toInt().coerceIn(1, settings.rows)
                    }.coerceIn(1, settings.rows)

                    if (widgetPickerTargetPageId == -1) {
                        onRequestAddWidget(providerInfo, -1, 0, 0)
                    } else {
                        val slot = findFirstFreeSpan(
                            pages = orderedPages,
                            items = items,
                            preferredPageId = widgetPickerTargetPageId,
                            cols = settings.cols,
                            rows = settings.rows,
                            spanCols = spanCols,
                            spanRows = spanRows
                        )
                        if (slot != null) {
                            onRequestAddWidget(providerInfo, slot.first, slot.second, slot.third)
                        } else {
                            scope.launch {
                                val newPageId = workspaceRepository.addPageRightAndAwait()
                                onRequestAddWidget(providerInfo, newPageId, 0, 0)
                            }
                        }
                    }
                },
                onDismiss = { showWidgetPicker = false }
            )
        }

        // Accessibility Lock Guide Dialog (ColorOS 17)
        if (showAccessibilityGuide) {
            AccessibilityLockGuideDialog(
                onOpenAccessibilitySettings = {
                    HomeRoleHelper.openAccessibilitySettings(context)
                },
                onDismiss = { showAccessibilityGuide = false }
            )
        }
    }
}

@Composable
private fun WorkspaceGridPage(
    page: WorkspacePage,
    pageItems: List<GridItem>,
    settings: LauncherSettings,
    iconResolver: IconResolver,
    widgetHost: LauncherWidgetHost,
    allAppsByKey: Map<ComponentKey, AppEntry>,
    activeResizeWidgetId: Long?,
    activeDragItemId: Long?,
    activeDraggedWidgetSpan: Pair<Int, Int>? = null,
    activeDragHoverCell: Pair<Int, Int>?,
    activeMergeTargetId: Long?,
    isPagerScrollingProvider: () -> Boolean = { false },
    reservedBottomRows: Int = 0,
    onGridMeasured: (Rect, Float, Float, Float, Float) -> Unit,
    onLaunchApp: (ComponentKey, AndroidRect?) -> Unit,
    onOpenFolder: (GridItem.FolderItem, Rect) -> Unit,
    onLongPressShortcut: (GridItem.AppShortcut, Rect) -> Unit,
    onLongPressFolder: (GridItem.FolderItem, Rect) -> Unit,
    onStartItemDrag: (GridItem, Offset) -> Unit,
    onDragMove: (Offset, Float) -> Unit,
    onDragEnd: () -> Unit,
    onDragCancel: () -> Unit,
    onLongPressWidget: (GridItem.WidgetItem, Boolean, Rect) -> Unit,
    onActivatePlaceholderWidget: (GridItem.WidgetItem, AppWidgetProviderInfo) -> Unit,
    onUpdateWidgetBounds: (Long, Int, Int, Int, Int) -> Unit,
    onConfigureWidget: (Int) -> Unit,
    onRemoveWidget: (GridItem.WidgetItem) -> Unit,
    onDoneResizeWidget: () -> Unit,
    onEmptyDoubleTap: () -> Unit,
    onEmptyLongPress: () -> Unit
) {
    val context = LocalContext.current
    val density = LocalDensity.current
    val haptic = LocalHapticFeedback.current
    val viewConfig = LocalViewConfiguration.current
    val cols = settings.cols.coerceIn(4, 6)
    val rows = settings.rows.coerceIn(5, 7)

    val occupied = remember(pageItems, cols, rows, activeDragItemId, reservedBottomRows) {
        buildOccupiedMatrix(pageItems, cols, rows, ignoreItemId = activeDragItemId, reservedBottomRows = reservedBottomRows)
    }

    BoxWithConstraints(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 16.dp)
    ) {
        val gapH = 8.dp
        val gapV = 10.dp
        val cellWidth = ((maxWidth - gapH * (cols - 1)) / cols).coerceAtLeast(36.dp)
        val cellHeight = ((maxHeight - gapV * (rows - 1)) / rows).coerceAtLeast(48.dp)
        val cellWidthPx = with(density) { cellWidth.toPx() }
        val cellHeightPx = with(density) { cellHeight.toPx() }
        val gapHPx = with(density) { gapH.toPx() }
        val gapVPx = with(density) { gapV.toPx() }

        val currentOccupied by rememberUpdatedState(occupied)
        val currentOnEmptyDoubleTap by rememberUpdatedState(onEmptyDoubleTap)
        val currentOnEmptyLongPress by rememberUpdatedState(onEmptyLongPress)

        Box(
            modifier = Modifier
                .fillMaxSize()
                .onGloballyPositioned { coords ->
                    onGridMeasured(coords.boundsInRoot(), cellWidthPx, cellHeightPx, gapHPx, gapVPx)
                }
        ) {
            // Smooth Frosted Glass Landing Pad while live-dragging over an empty cell (full span for widgets)
            if (activeDragHoverCell != null) {
                val (hc, hr) = activeDragHoverCell
                val (spanC, spanR) = activeDraggedWidgetSpan ?: (1 to 1)
                if (canFitSpan(occupied, hc, hr, spanC, spanR)) {
                    val padX by animateDpAsState(
                        targetValue = cellWidth * hc + gapH * hc + 4.dp,
                        animationSpec = spring(dampingRatio = 0.84f, stiffness = 540f),
                        label = "landingPadX"
                    )
                    val padY by animateDpAsState(
                        targetValue = cellHeight * hr + gapV * hr + 4.dp,
                        animationSpec = spring(dampingRatio = 0.84f, stiffness = 540f),
                        label = "landingPadY"
                    )
                    val padW = (cellWidth * spanC + gapH * (spanC - 1) - 8.dp).coerceAtLeast(24.dp)
                    val padH = (cellHeight * spanR + gapV * (spanR - 1) - 8.dp).coerceAtLeast(24.dp)
                    val padShape = RoundedCornerShape(if (activeDraggedWidgetSpan != null) 24.dp else 20.dp)
                    Box(
                        modifier = Modifier
                            .offset(x = padX, y = padY)
                            .width(padW)
                            .height(padH)
                            .clip(padShape)
                            .background(Color(0x1CF2F2F5))
                            .border(
                                width = 1.dp,
                                brush = Brush.verticalGradient(
                                    listOf(Color(0x52FFFFFF), Color(0x1CFFFFFF))
                                ),
                                shape = padShape
                            )
                    )
                }
            }

            // 1. Background Gesture Catcher (single node replaces up to 42 empty-cell Boxes & pointerInputs)
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .pointerInput(page.pageId, cols, rows, cellWidthPx, cellHeightPx, gapHPx, gapVPx) {
                        fun isEmptyAt(offset: Offset): Boolean {
                            val stepX = (cellWidthPx + gapHPx).coerceAtLeast(1f)
                            val stepY = (cellHeightPx + gapVPx).coerceAtLeast(1f)
                            val col = (offset.x / stepX).toInt().coerceIn(0, cols - 1)
                            val row = (offset.y / stepY).toInt().coerceIn(0, rows - 1)
                            val occ = currentOccupied
                            return row in occ.indices && col in occ[row].indices && !occ[row][col]
                        }
                        detectTapGestures(
                            onDoubleTap = { offset ->
                                if (isEmptyAt(offset)) currentOnEmptyDoubleTap()
                            },
                            onLongPress = { offset ->
                                if (isEmptyAt(offset)) {
                                    haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                                    currentOnEmptyLongPress()
                                }
                            }
                        )
                    }
            )

            // 2. Widgets layer
            pageItems.filterIsInstance<GridItem.WidgetItem>().forEach { widget ->
                key(widget.id) {
                    val safeCol = widget.col.coerceIn(0, cols - 1)
                    val safeRow = widget.row.coerceIn(0, rows - 1)
                    val safeColSpan = widget.colSpan.coerceIn(1, cols - safeCol)
                    val safeRowSpan = widget.rowSpan.coerceIn(1, rows - safeRow)

                    val wWidth = cellWidth * safeColSpan + gapH * (safeColSpan - 1)
                    val wHeight = cellHeight * safeRowSpan + gapV * (safeRowSpan - 1)
                    val xOffset = cellWidth * safeCol + gapH * safeCol
                    val yOffset = cellHeight * safeRow + gapV * safeRow

                    val isResizing = activeResizeWidgetId == widget.id
                    val isDraggingWidget = activeDragItemId == widget.id

                    Box(
                        modifier = Modifier
                            .offset(x = xOffset, y = yOffset)
                            .width(wWidth)
                            .height(wHeight)
                            .zIndex(if (isResizing) 10f else 0f)
                            .graphicsLayer { alpha = if (isDraggingWidget) 0.14f else 1f }
                    ) {
                        val appWidgetManager = remember(context) { AppWidgetManager.getInstance(context) }
                        val providerInfo = remember(widget.appWidgetId) {
                            appWidgetManager.getAppWidgetInfo(widget.appWidgetId)
                        }
                        val hasConfigure = providerInfo?.configure != null
                        val widgetBoundsHolder = remember { RectHolder() }
                        val currentOnLongPress by rememberUpdatedState {
                            haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                            onLongPressWidget(widget, hasConfigure, widgetBoundsHolder.rect)
                        }

                        if (providerInfo != null) {
                            val contentScale = WidgetSizeCalculator.contentScaleForSpan(safeColSpan, safeRowSpan)
                            val virtualWidthDp = (wWidth.value / contentScale).roundToInt().coerceAtLeast(48)
                            val virtualHeightDp = (wHeight.value / contentScale).roundToInt().coerceAtLeast(48)
                            val cornerRadiusPx = with(density) { 24.dp.toPx() }

                            key(widget.appWidgetId) {
                                AndroidView(
                                    factory = { ctx ->
                                        val container = ScaledWidgetContainer(ctx).apply {
                                            this.contentScale = contentScale
                                            outlineProvider = object : ViewOutlineProvider() {
                                                override fun getOutline(view: View, outline: Outline) {
                                                    outline.setRoundRect(0, 0, view.width, view.height, cornerRadiusPx)
                                                }
                                            }
                                            clipToOutline = true
                                        }
                                        val hostView: AppWidgetHostView = runCatching {
                                            widgetHost.createView(ctx, widget.appWidgetId, providerInfo)
                                        }.getOrElse {
                                            AppWidgetHostView(ctx)
                                        }
                                        (hostView as? LauncherWidgetHostView)?.also { hv ->
                                            hv.onLongPressWidget = { currentOnLongPress() }
                                            hv.onWidgetDragStart = { wx, wy -> onStartItemDrag(widget, Offset(wx, wy)) }
                                            hv.onWidgetDragMove = { wx, wy -> onDragMove(Offset(wx, wy), 0f) }
                                            hv.onWidgetDragEnd = { cancelled -> if (cancelled) onDragCancel() else onDragEnd() }
                                            hv.isPagerScrollingProvider = isPagerScrollingProvider
                                        }
                                        WidgetSizeCalculator.updateSize(
                                            hostView,
                                            virtualWidthDp.toFloat(),
                                            virtualHeightDp.toFloat()
                                        )
                                        container.addView(hostView)
                                        container.tag = WidgetViewTag(
                                            virtualW = virtualWidthDp,
                                            virtualH = virtualHeightDp,
                                            scale = contentScale
                                        )
                                        container
                                    },
                                    update = { container ->
                                        val hostView = container.getChildAt(0) as? AppWidgetHostView
                                        (hostView as? LauncherWidgetHostView)?.also { hv ->
                                            hv.onLongPressWidget = { currentOnLongPress() }
                                            hv.onWidgetDragStart = { wx, wy -> onStartItemDrag(widget, Offset(wx, wy)) }
                                            hv.onWidgetDragMove = { wx, wy -> onDragMove(Offset(wx, wy), 0f) }
                                            hv.onWidgetDragEnd = { cancelled -> if (cancelled) onDragCancel() else onDragEnd() }
                                            hv.isPagerScrollingProvider = isPagerScrollingProvider
                                        }
                                        val prevTag = container.tag as? WidgetViewTag
                                        val curTag = WidgetViewTag(
                                            virtualW = virtualWidthDp,
                                            virtualH = virtualHeightDp,
                                            scale = contentScale
                                        )
                                        if (prevTag != curTag) {
                                            container.contentScale = contentScale
                                            container.requestLayout()
                                            if (hostView != null) {
                                                WidgetSizeCalculator.updateSize(
                                                    hostView,
                                                    virtualWidthDp.toFloat(),
                                                    virtualHeightDp.toFloat()
                                                )
                                            }
                                            container.tag = curTag
                                        }
                                    },
                                    onRelease = { container ->
                                        val hostView = container.getChildAt(0) as? LauncherWidgetHostView
                                        hostView?.onLongPressWidget = null
                                        hostView?.onWidgetDragStart = null
                                        hostView?.onWidgetDragMove = null
                                        hostView?.onWidgetDragEnd = null
                                        hostView?.isPagerScrollingProvider = null
                                        container.removeAllViews()
                                    },
                                    modifier = Modifier
                                        .fillMaxSize()
                                        .onGloballyPositioned { widgetBoundsHolder.rect = it.boundsInRoot() }
                                        .clip(RoundedCornerShape(24.dp))
                                )
                            }
                        } else {
                            // Async one-tap activation placeholder preserving imported ColorOS widget bounds
                            val matchingProvider by produceState<AppWidgetProviderInfo?>(
                                initialValue = WidgetCatalogCache.peekCachedGroups()
                                    ?.asSequence()
                                    ?.flatMap { it.widgets }
                                    ?.firstOrNull {
                                        it.providerInfo.provider.packageName == widget.providerPackage &&
                                            it.providerInfo.provider.className == widget.providerClass
                                    }?.providerInfo,
                                key1 = widget.providerPackage,
                                key2 = widget.providerClass
                            ) {
                                if (value == null) {
                                    val groups = WidgetCatalogCache.getOrLoadGroups(context)
                                    value = groups.asSequence()
                                        .flatMap { it.widgets }
                                        .firstOrNull {
                                            it.providerInfo.provider.packageName == widget.providerPackage &&
                                                it.providerInfo.provider.className == widget.providerClass
                                        }?.providerInfo
                                }
                            }
                            val appIconBitmap by produceState<ImageBitmap?>(
                                initialValue = WidgetCatalogCache.peekAppIcon(widget.providerPackage),
                                key1 = widget.providerPackage
                            ) {
                                if (value == null) {
                                    value = WidgetCatalogCache.loadAppIcon(context, widget.providerPackage)
                                }
                            }
                            val cardShape = RoundedCornerShape(24.dp)
                            Box(
                                modifier = Modifier
                                    .fillMaxSize()
                                    .onGloballyPositioned { widgetBoundsHolder.rect = it.boundsInRoot() }
                                    .clip(cardShape)
                                    .background(Color(0x88141418))
                                    .border(
                                        width = 0.85.dp,
                                        brush = Brush.linearGradient(
                                            0.00f to Color(0x42FFFFFF),
                                            0.50f to Color(0x12FFFFFF),
                                            1.00f to Color(0x2BFFFFFF)
                                        ),
                                        shape = cardShape
                                    )
                                    .homeTilePointerGesture(
                                        enabled = !isResizing && !isPagerScrollingProvider(),
                                        touchSlop = viewConfig.touchSlop,
                                        getBounds = { widgetBoundsHolder.rect },
                                        onTap = {
                                            matchingProvider?.let { onActivatePlaceholderWidget(widget, it) }
                                        },
                                        onLongPressHold = { currentOnLongPress() },
                                        onStartDrag = { rootPos -> onStartItemDrag(widget, rootPos) },
                                        onDragMove = onDragMove,
                                        onDragEnd = onDragEnd,
                                        onDragCancel = onDragCancel
                                    )
                                    .padding(horizontal = 16.dp, vertical = 12.dp),
                                contentAlignment = Alignment.CenterStart
                            ) {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                                ) {
                                    if (appIconBitmap != null) {
                                        Image(
                                            bitmap = appIconBitmap!!,
                                            contentDescription = widget.label,
                                            modifier = Modifier
                                                .size(34.dp)
                                                .clip(RoundedCornerShape(9.dp))
                                        )
                                    } else {
                                        Icon(
                                            imageVector = LauncherIcons.WidgetsGrid,
                                            contentDescription = null,
                                            tint = GlassColors.TextSecondary,
                                            modifier = Modifier.size(26.dp)
                                        )
                                    }
                                    Column(modifier = Modifier.weight(1f)) {
                                        Text(
                                            text = widget.label,
                                            color = GlassColors.TextPrimary,
                                            fontSize = 14.sp,
                                            fontWeight = FontWeight.SemiBold,
                                            maxLines = 1,
                                            overflow = TextOverflow.Ellipsis
                                        )
                                        Spacer(modifier = Modifier.height(2.dp))
                                        Text(
                                            text = if (matchingProvider != null) {
                                                "Tap to activate \u00B7 ${safeColSpan}\u00D7${safeRowSpan}"
                                            } else {
                                                "Provider unavailable \u00B7 Long-press to remove"
                                            },
                                            color = GlassColors.TextSecondary,
                                            fontSize = 11.5.sp,
                                            maxLines = 1,
                                            overflow = TextOverflow.Ellipsis,
                                            style = TextStyle(fontFeatureSettings = "tnum")
                                        )
                                    }
                                    if (matchingProvider != null) {
                                        Icon(
                                            imageVector = LauncherIcons.Add,
                                            contentDescription = "Activate widget",
                                            tint = Color(0xCCF4F4F5),
                                            modifier = Modifier.size(18.dp)
                                        )
                                    }
                                }
                            }
                        }

                        if (isResizing) {
                            val occupiedByOthers = remember(pageItems, cols, rows, widget.id, reservedBottomRows) {
                                buildOccupiedMatrix(pageItems, cols, rows, ignoreItemId = widget.id, reservedBottomRows = reservedBottomRows)
                            }
                            WidgetResizeFrame(
                                widget = widget.copy(
                                    col = safeCol,
                                    row = safeRow,
                                    colSpan = safeColSpan,
                                    rowSpan = safeRowSpan
                                ),
                                cols = cols,
                                rows = rows,
                                cellWidthPx = cellWidthPx + gapHPx,
                                cellHeightPx = cellHeightPx + gapVPx,
                                hasConfigureActivity = hasConfigure,
                                occupiedByOthers = occupiedByOthers,
                                onUpdateBounds = { newCol, newRow, newColSpan, newRowSpan ->
                                    onUpdateWidgetBounds(widget.id, newCol, newRow, newColSpan, newRowSpan)
                                },
                                onConfigure = { onConfigureWidget(widget.appWidgetId) },
                                onRemove = { onRemoveWidget(widget) },
                                onDone = onDoneResizeWidget,
                                modifier = Modifier.fillMaxSize()
                            )
                        }
                    }
                }
            }

            // 3. App Shortcuts & Stacked Folders layer
            pageItems.forEach { item ->
                if (item is GridItem.WidgetItem) return@forEach
                val safeCol = item.col.coerceIn(0, cols - 1)
                val safeRow = item.row.coerceIn(0, rows - 1)
                val xOffset = cellWidth * safeCol + gapH * safeCol
                val yOffset = cellHeight * safeRow + gapV * safeRow

                when (item) {
                    is GridItem.AppShortcut -> key(item.id) {
                        HomeAppShortcutTile(
                            shortcut = item,
                            iconResolver = iconResolver,
                            settings = settings,
                            isMergeTargetLocked = activeMergeTargetId == item.id,
                            isBeingDragged = activeDragItemId == item.id,
                            onClick = { bounds ->
                                onLaunchApp(item.appKey, bounds.toAndroidRect())
                            },
                            onLongPress = { bounds ->
                                onLongPressShortcut(item, bounds)
                            },
                            onDragStart = { rootPos -> onStartItemDrag(item, rootPos) },
                            onDragMove = onDragMove,
                            onDragEnd = onDragEnd,
                            onDragCancel = onDragCancel,
                            modifier = Modifier
                                .offset(x = xOffset, y = yOffset)
                                .width(cellWidth)
                                .height(cellHeight)
                        )
                    }

                    is GridItem.FolderItem -> key(item.id) {
                        StackedFolderIcon(
                            folder = item,
                            iconResolver = iconResolver,
                            settings = settings,
                            allAppsByKey = allAppsByKey,
                            isMergeTargetLocked = activeMergeTargetId == item.id,
                            isBeingDragged = activeDragItemId == item.id,
                            onOpen = { bounds ->
                                onOpenFolder(item, bounds)
                            },
                            onLongPress = { bounds ->
                                onLongPressFolder(item, bounds)
                            },
                            onDragStart = { rootPos -> onStartItemDrag(item, rootPos) },
                            onDragMove = onDragMove,
                            onDragEnd = onDragEnd,
                            onDragCancel = onDragCancel,
                            modifier = Modifier
                                .offset(x = xOffset, y = yOffset)
                                .width(cellWidth)
                                .height(cellHeight)
                        )
                    }

                    is GridItem.WidgetItem -> Unit
                }
            }
        }
    }
}

@Composable
private fun HomeAppShortcutTile(
    shortcut: GridItem.AppShortcut,
    iconResolver: IconResolver,
    settings: LauncherSettings,
    isMergeTargetLocked: Boolean,
    isBeingDragged: Boolean,
    onClick: (Rect) -> Unit,
    onLongPress: (Rect) -> Unit,
    onDragStart: (Offset) -> Unit,
    onDragMove: (Offset, Float) -> Unit,
    onDragEnd: () -> Unit,
    onDragCancel: () -> Unit,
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
        label = "shortcutPress"
    )

    val bitmap = rememberResolvedIcon(
        key = shortcut.appKey,
        iconResolver = iconResolver,
        settings = settings,
        customIconUri = shortcut.customIconUri
    )
    val iconSize = 54.dp * settings.iconScale

    Column(
        modifier = modifier
            .onGloballyPositioned { boundsHolder.rect = it.boundsInRoot() }
            .clip(RoundedCornerShape(16.dp))
            .homeTilePointerGesture(
                enabled = !isBeingDragged,
                touchSlop = viewConfig.touchSlop,
                getBounds = { boundsHolder.rect },
                onPressChanged = { isPressed = it },
                onTap = { onClick(boundsHolder.rect) },
                onLongPressHold = {
                    haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                    onLongPress(boundsHolder.rect)
                },
                onStartDrag = onDragStart,
                onDragMove = onDragMove,
                onDragEnd = onDragEnd,
                onDragCancel = onDragCancel
            )
            .graphicsLayer {
                val s = pressScaleState.value
                scaleX = s
                scaleY = s
                alpha = if (isBeingDragged) 0f else 1f
            }
            .padding(horizontal = 2.dp, vertical = 2.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        Box(contentAlignment = Alignment.Center) {
            if (isMergeTargetLocked) {
                PlatinumMergeHalo(baseSize = iconSize + 14.dp)
            }
            AppIconImage(
                bitmap = bitmap,
                label = shortcut.label,
                size = iconSize
            )
        }
        if (settings.showHomeLabels) {
            Spacer(modifier = Modifier.height(4.dp))
            HomeIconLabel(text = shortcut.label)
        }
    }
}

private data class WidgetViewTag(
    val virtualW: Int,
    val virtualH: Int,
    val scale: Float
)
