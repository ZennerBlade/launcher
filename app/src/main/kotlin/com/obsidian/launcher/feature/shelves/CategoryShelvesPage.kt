package com.obsidian.launcher.feature.shelves

import android.graphics.Rect as AndroidRect
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shadow
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.boundsInRoot
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.platform.LocalViewConfiguration
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.sign
import kotlin.math.sin
import com.obsidian.launcher.core.icons.IconResolver
import com.obsidian.launcher.core.model.AppEntry
import com.obsidian.launcher.core.model.ComponentKey
import com.obsidian.launcher.core.model.GridItem
import com.obsidian.launcher.core.model.LauncherSettings
import com.obsidian.launcher.core.model.ShelfGroup
import com.obsidian.launcher.core.shortcuts.AppShortcutRepository
import com.obsidian.launcher.feature.home.PlatinumMergeHalo
import com.obsidian.launcher.feature.home.StackedFolderIcon
import com.obsidian.launcher.feature.home.homeTilePointerGesture
import com.obsidian.launcher.ui.components.AppIconImage
import com.obsidian.launcher.ui.components.BadgeStyle
import com.obsidian.launcher.ui.components.BadgedAppIcon
import com.obsidian.launcher.ui.components.HomeIconLabel
import com.obsidian.launcher.ui.components.IntegratedTabSpec
import com.obsidian.launcher.ui.components.ObsidianSpatialCard
import com.obsidian.launcher.ui.components.RectHolder
import com.obsidian.launcher.ui.components.rememberResolvedIcon
import com.obsidian.launcher.ui.components.rememberResolvedShortcutIcon
import com.obsidian.launcher.ui.components.toAndroidRect
import com.obsidian.launcher.ui.theme.LocalLauncherTheme

private data class ResolvedShelf(
    val id: Long,
    val title: String,
    val items: List<GridItem>
)

private sealed interface ShelfVisualRow {
    data class FullRow(val shelf: ResolvedShelf) : ShelfVisualRow
    data class BentoPairRow(val left: ResolvedShelf, val right: ResolvedShelf) : ShelfVisualRow
}

const val MAX_SHELF_VISUAL_ROWS_PER_PAGE = 8

/**
 * Packs shelves into zero-dead-space Bento rows and chunks them into pages
 * holding up to [maxRowsPerPage] visual rows each (e.g., 8 rows per page).
 */
internal fun partitionShelvesByMaxRows(
    shelves: List<ShelfGroup>,
    itemsById: Map<Long, GridItem>,
    maxRowsPerPage: Int = MAX_SHELF_VISUAL_ROWS_PER_PAGE
): List<List<ShelfGroup>> {
    val nonEmpty = shelves.mapNotNull { shelf ->
        val count = shelf.itemIds.count { id ->
            val item = itemsById[id]
            item != null && item !is GridItem.WidgetItem
        }
        if (count > 0) shelf to count else null
    }
    if (nonEmpty.isEmpty()) return emptyList()

    val safeMax = maxRowsPerPage.coerceAtLeast(1)
    val rowGroups = mutableListOf<List<ShelfGroup>>()
    var idx = 0
    while (idx < nonEmpty.size) {
        val (cur, curCount) = nonEmpty[idx]
        val nextPair = nonEmpty.getOrNull(idx + 1)
        if (nextPair != null && curCount in 1..3 && nextPair.second in 1..3 && curCount + nextPair.second <= 5) {
            rowGroups.add(listOf(cur, nextPair.first))
            idx += 2
        } else {
            rowGroups.add(listOf(cur))
            idx += 1
        }
    }
    return rowGroups.chunked(safeMax).map { chunk -> chunk.flatten() }
}

/**
 * Static, ZERO-vertical-scroll Home page rendering smoked-obsidian Category Shelf cards
 * packed automatically into zero-dead-space Bento rows, with full live drag-and-move
 * support for BOTH folders and direct app icons within and across shelves.
 */
@Composable
fun StaticShelvesHomePage(
    shelves: List<ShelfGroup>,
    allItems: List<GridItem>,
    allAppsByKey: Map<ComponentKey, AppEntry>,
    iconResolver: IconResolver,
    settings: LauncherSettings,
    appShortcutRepository: AppShortcutRepository? = null,
    unreadCounts: Map<String, Int> = emptyMap(),
    activeHiddenItemId: Long?,
    columns: Int,
    cardSpacingDp: Dp,
    iconSlotBaseDp: Dp,
    labelFontSize: Float,
    cardBottomPadding: Dp,
    cardTopPadding: Dp = 10.dp,
    headerHeightDp: Dp = 19.dp,
    headerGapDp: Dp = 6.dp,
    wakeStartFraction: Float = 0.34f,
    pageOffsetProvider: () -> Float = { 0f },
    activeDragSourceShelfId: Long? = null,
    activeDragTargetShelfId: Long? = null,
    activeDragTargetIndex: Int = -1,
    activeMergeTargetId: Long? = null,
    dragPointerRootProvider: () -> Offset = { Offset.Zero },
    fillParentHeight: Boolean = true,
    handleEmptyGestures: Boolean = true,
    onShelfCardBoundsChanged: (shelfId: Long, bounds: Rect) -> Unit = { _, _ -> },
    onShelfItemBoundsChanged: (shelfId: Long, itemId: Long, bounds: Rect) -> Unit = { _, _, _ -> },
    onStartShelfDrag: (item: GridItem, sourceShelfId: Long, rootPointer: Offset) -> Unit = { _, _, _ -> },
    onMoveShelfDrag: (rootPointer: Offset, velocityX: Float) -> Unit = { _, _ -> },
    onEndShelfDrag: () -> Unit = {},
    onCancelShelfDrag: () -> Unit = {},
    onOpenFolder: (GridItem.FolderItem, Rect) -> Unit,
    onLaunchApp: (ComponentKey, AndroidRect?) -> Unit,
    onLaunchShortcut: (GridItem.AppShortcut, AndroidRect?) -> Unit = { s, b -> onLaunchApp(s.appKey, b) },
    onLongPressShortcut: (GridItem.AppShortcut, Rect) -> Unit,
    onLongPressFolder: (GridItem.FolderItem, Rect) -> Unit,
    onLongPressShelfHeader: (shelfId: Long, title: String, bounds: Rect) -> Unit = { _, _, _ -> },
    onEmptyDoubleTap: () -> Unit,
    onEmptyLongPress: () -> Unit,
    modifier: Modifier = Modifier
) {
    val usePixelChrome = LocalLauncherTheme.current.surfaces.usePixelChrome
    val itemsById = remember(allItems) { allItems.associateBy { it.id } }
    val rootBoundsHolder = remember { RectHolder() }
    val localCardBounds = remember { HashMap<Long, Rect>() }
    val currentShelves by rememberUpdatedState(shelves)
    val currentOnEmptyDoubleTap by rememberUpdatedState(onEmptyDoubleTap)
    val currentOnEmptyLongPress by rememberUpdatedState(onEmptyLongPress)
    val wrappedCardBoundsChanged: (Long, Rect) -> Unit = { sid, rect ->
        localCardBounds[sid] = rect
        onShelfCardBoundsChanged(sid, rect)
    }

    val visualRows = remember(shelves, itemsById) {
        val resolved = shelves.mapNotNull { shelf ->
            val shelfItems = shelf.itemIds
                .mapNotNull { itemsById[it] }
                .filter { it !is GridItem.WidgetItem }
            if (shelfItems.isEmpty()) null else ResolvedShelf(shelf.id, shelf.title, shelfItems)
        }
        val packed = mutableListOf<ShelfVisualRow>()
        var idx = 0
        while (idx < resolved.size) {
            val cur = resolved[idx]
            val next = resolved.getOrNull(idx + 1)
            if (next != null &&
                cur.items.size in 1..3 &&
                next.items.size in 1..3 &&
                cur.items.size + next.items.size <= 5
            ) {
                packed.add(ShelfVisualRow.BentoPairRow(cur, next))
                idx += 2
            } else {
                packed.add(ShelfVisualRow.FullRow(cur))
                idx += 1
            }
        }
        packed
    }

    Box(
        modifier = modifier
            .fillMaxWidth()
            .then(if (fillParentHeight) Modifier.fillMaxSize() else Modifier)
            .onGloballyPositioned { rootBoundsHolder.rect = it.boundsInRoot() }
            .then(
                if (handleEmptyGestures) {
                    Modifier.pointerInput(Unit) {
                        detectTapGestures(
                            onDoubleTap = { pos ->
                                val rootPos = rootBoundsHolder.rect.topLeft + pos
                                val hitCard = currentShelves.any { s -> localCardBounds[s.id]?.contains(rootPos) == true }
                                if (!hitCard) currentOnEmptyDoubleTap()
                            },
                            onLongPress = { pos ->
                                val rootPos = rootBoundsHolder.rect.topLeft + pos
                                val hitCard = currentShelves.any { s -> localCardBounds[s.id]?.contains(rootPos) == true }
                                if (!hitCard) currentOnEmptyLongPress()
                            }
                        )
                    }
                } else {
                    Modifier
                }
            )
            .padding(horizontal = 16.dp),
        contentAlignment = if (fillParentHeight) Alignment.Center else Alignment.BottomCenter
    ) {
        Column(
            modifier = if (fillParentHeight) Modifier.fillMaxSize() else Modifier.fillMaxWidth(),
            verticalArrangement = if (fillParentHeight) {
                Arrangement.spacedBy(cardSpacingDp, Alignment.CenterVertically)
            } else {
                Arrangement.spacedBy(cardSpacingDp)
            }
        ) {
            visualRows.forEachIndexed { rowIndex, row ->
                val baseWakeStart = when (rowIndex) {
                    0 -> 0.34f
                    1 -> 0.46f
                    else -> (0.34f + rowIndex * 0.08f).coerceAtMost(0.54f)
                }
                val rowParallaxModifier = Modifier
                    .graphicsLayer {
                        if (usePixelChrome) {
                            val off = pageOffsetProvider().coerceIn(-1f, 1f)
                            val absOff = abs(off)
                            if (absOff > 0.001f) {
                                translationX = -off * ((rowIndex + 1) * 48.dp.toPx())
                                val rowScale = (1f - absOff * (0.09f + rowIndex * 0.025f)).coerceAtLeast(0.82f)
                                scaleX = rowScale
                                scaleY = rowScale
                            } else {
                                translationX = 0f
                                scaleX = 1f
                                scaleY = 1f
                            }
                        }
                    }
                    .drawWithContent {
                        drawContent()
                        if (usePixelChrome) {
                            val absOff = abs(pageOffsetProvider().coerceIn(-1f, 1f))
                            if (absOff in 0.05f..0.70f) {
                                val glow = sin(absOff * PI.toFloat())
                                val cr = CornerRadius(8.dp.toPx(), 8.dp.toPx())
                                drawRoundRect(
                                    color = Color(0xFFF2BA5A).copy(alpha = glow * 0.85f),
                                    cornerRadius = cr,
                                    style = Stroke(width = 1.6.dp.toPx())
                                )
                            }
                        }
                    }
                when (row) {
                    is ShelfVisualRow.BentoPairRow -> {
                        val leftCols = row.left.items.size.coerceIn(1, 3)
                        val rightCols = row.right.items.size.coerceIn(1, 3)
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .then(rowParallaxModifier)
                                .height(IntrinsicSize.Max),
                            horizontalArrangement = Arrangement.spacedBy(10.dp)
                        ) {
                            StaticShelfCard(
                                shelfId = row.left.id,
                                title = row.left.title,
                                items = row.left.items,
                                columns = leftCols,
                                innerHorizontalPadding = 8.dp,
                                iconSlotBaseDp = iconSlotBaseDp,
                                labelFontSize = labelFontSize,
                                cardBottomPadding = cardBottomPadding,
                                cardTopPadding = cardTopPadding,
                                headerHeightDp = headerHeightDp,
                                headerGapDp = headerGapDp,
                                wakeStartFraction = baseWakeStart,
                                activeDragSourceShelfId = activeDragSourceShelfId,
                                activeDragTargetShelfId = activeDragTargetShelfId,
                                activeDragTargetIndex = activeDragTargetIndex,
                                activeMergeTargetId = activeMergeTargetId,
                                dragPointerRootProvider = dragPointerRootProvider,
                                allAppsByKey = allAppsByKey,
                                iconResolver = iconResolver,
                                settings = settings,
                                appShortcutRepository = appShortcutRepository,
                                unreadCounts = unreadCounts,
                                activeHiddenItemId = activeHiddenItemId,
                                onCardBoundsChanged = wrappedCardBoundsChanged,
                                onItemBoundsChanged = onShelfItemBoundsChanged,
                                onStartDrag = onStartShelfDrag,
                                onMoveDrag = onMoveShelfDrag,
                                onEndDrag = onEndShelfDrag,
                                onCancelDrag = onCancelShelfDrag,
                                onOpenFolder = onOpenFolder,
                                onLaunchApp = onLaunchApp,
                                onLaunchShortcut = onLaunchShortcut,
                                onLongPressShortcut = onLongPressShortcut,
                                onLongPressFolder = onLongPressFolder,
                                onLongPressHeader = onLongPressShelfHeader,
                                modifier = Modifier
                                    .weight(leftCols.toFloat())
                                    .fillMaxHeight()
                            )
                            StaticShelfCard(
                                shelfId = row.right.id,
                                title = row.right.title,
                                items = row.right.items,
                                columns = rightCols,
                                innerHorizontalPadding = 8.dp,
                                iconSlotBaseDp = iconSlotBaseDp,
                                labelFontSize = labelFontSize,
                                cardBottomPadding = cardBottomPadding,
                                cardTopPadding = cardTopPadding,
                                headerHeightDp = headerHeightDp,
                                headerGapDp = headerGapDp,
                                wakeStartFraction = (baseWakeStart + 0.04f).coerceAtMost(0.56f),
                                activeDragSourceShelfId = activeDragSourceShelfId,
                                activeDragTargetShelfId = activeDragTargetShelfId,
                                activeDragTargetIndex = activeDragTargetIndex,
                                activeMergeTargetId = activeMergeTargetId,
                                dragPointerRootProvider = dragPointerRootProvider,
                                allAppsByKey = allAppsByKey,
                                iconResolver = iconResolver,
                                settings = settings,
                                appShortcutRepository = appShortcutRepository,
                                unreadCounts = unreadCounts,
                                activeHiddenItemId = activeHiddenItemId,
                                onCardBoundsChanged = wrappedCardBoundsChanged,
                                onItemBoundsChanged = onShelfItemBoundsChanged,
                                onStartDrag = onStartShelfDrag,
                                onMoveDrag = onMoveShelfDrag,
                                onEndDrag = onEndShelfDrag,
                                onCancelDrag = onCancelShelfDrag,
                                onOpenFolder = onOpenFolder,
                                onLaunchApp = onLaunchApp,
                                onLaunchShortcut = onLaunchShortcut,
                                onLongPressShortcut = onLongPressShortcut,
                                onLongPressFolder = onLongPressFolder,
                                onLongPressHeader = onLongPressShelfHeader,
                                modifier = Modifier
                                    .weight(rightCols.toFloat())
                                    .fillMaxHeight()
                            )
                        }
                    }

                    is ShelfVisualRow.FullRow -> {
                        val maxCols = columns.coerceIn(1, 5)
                        val fitCols = if (row.shelf.items.size <= maxCols) {
                            row.shelf.items.size.coerceAtLeast(1)
                        } else {
                            maxCols
                        }
                        StaticShelfCard(
                            shelfId = row.shelf.id,
                            title = row.shelf.title,
                            items = row.shelf.items,
                            columns = fitCols,
                            innerHorizontalPadding = 12.dp,
                            iconSlotBaseDp = iconSlotBaseDp,
                            labelFontSize = labelFontSize,
                            cardBottomPadding = cardBottomPadding,
                            cardTopPadding = cardTopPadding,
                            headerHeightDp = headerHeightDp,
                            headerGapDp = headerGapDp,
                            wakeStartFraction = baseWakeStart,
                            activeDragSourceShelfId = activeDragSourceShelfId,
                            activeDragTargetShelfId = activeDragTargetShelfId,
                            activeDragTargetIndex = activeDragTargetIndex,
                            activeMergeTargetId = activeMergeTargetId,
                            dragPointerRootProvider = dragPointerRootProvider,
                            allAppsByKey = allAppsByKey,
                            iconResolver = iconResolver,
                            settings = settings,
                            appShortcutRepository = appShortcutRepository,
                            unreadCounts = unreadCounts,
                            activeHiddenItemId = activeHiddenItemId,
                            onCardBoundsChanged = wrappedCardBoundsChanged,
                            onItemBoundsChanged = onShelfItemBoundsChanged,
                            onStartDrag = onStartShelfDrag,
                            onMoveDrag = onMoveShelfDrag,
                            onEndDrag = onEndShelfDrag,
                            onCancelDrag = onCancelShelfDrag,
                            onOpenFolder = onOpenFolder,
                            onLaunchApp = onLaunchApp,
                            onLaunchShortcut = onLaunchShortcut,
                            onLongPressShortcut = onLongPressShortcut,
                            onLongPressFolder = onLongPressFolder,
                            onLongPressHeader = onLongPressShelfHeader,
                            modifier = Modifier
                                .fillMaxWidth()
                                .then(rowParallaxModifier)
                        )
                    }
                }
            }
        }
    }
}

@OptIn(ExperimentalFoundationApi::class)
@Composable
private fun StaticShelfCard(
    shelfId: Long,
    title: String,
    items: List<GridItem>,
    columns: Int,
    innerHorizontalPadding: Dp,
    iconSlotBaseDp: Dp,
    labelFontSize: Float,
    cardBottomPadding: Dp,
    cardTopPadding: Dp = 10.dp,
    headerHeightDp: Dp = 19.dp,
    headerGapDp: Dp = 6.dp,
    wakeStartFraction: Float = 0.34f,
    pageOffsetProvider: () -> Float = { 0f },
    activeDragSourceShelfId: Long? = null,
    activeDragTargetShelfId: Long? = null,
    activeDragTargetIndex: Int = -1,
    activeMergeTargetId: Long? = null,
    dragPointerRootProvider: () -> Offset = { Offset.Zero },
    allAppsByKey: Map<ComponentKey, AppEntry>,
    iconResolver: IconResolver,
    settings: LauncherSettings,
    appShortcutRepository: AppShortcutRepository? = null,
    unreadCounts: Map<String, Int> = emptyMap(),
    activeHiddenItemId: Long?,
    onCardBoundsChanged: (shelfId: Long, bounds: Rect) -> Unit,
    onItemBoundsChanged: (shelfId: Long, itemId: Long, bounds: Rect) -> Unit,
    onStartDrag: (item: GridItem, sourceShelfId: Long, rootPointer: Offset) -> Unit,
    onMoveDrag: (rootPointer: Offset, velocityX: Float) -> Unit,
    onEndDrag: () -> Unit,
    onCancelDrag: () -> Unit,
    onOpenFolder: (GridItem.FolderItem, Rect) -> Unit,
    onLaunchApp: (ComponentKey, AndroidRect?) -> Unit,
    onLaunchShortcut: (GridItem.AppShortcut, AndroidRect?) -> Unit = { s, b -> onLaunchApp(s.appKey, b) },
    onLongPressShortcut: (GridItem.AppShortcut, Rect) -> Unit,
    onLongPressFolder: (GridItem.FolderItem, Rect) -> Unit,
    onLongPressHeader: (shelfId: Long, title: String, bounds: Rect) -> Unit = { _, _, _ -> },
    modifier: Modifier = Modifier
) {
    val safeCols = columns.coerceIn(1, 5)
    val rows = remember(items, safeCols) { items.chunked(safeCols) }
    val density = LocalDensity.current
    val haptic = LocalHapticFeedback.current
    val viewConfig = LocalViewConfiguration.current
    val theme = LocalLauncherTheme.current
    val surfaces = theme.surfaces
    val motion = theme.motion
    val cellGapH = if (safeCols <= 3) 4.dp else if (safeCols == 4) 6.dp else 4.dp
    val cardShape = remember(surfaces.shelfCornerRadius) { RoundedCornerShape(surfaces.shelfCornerRadius) }
    val hasMergeTargetInShelf = activeMergeTargetId != null && items.any { it.id == activeMergeTargetId }
    val isDropHovered = activeDragTargetShelfId == shelfId || hasMergeTargetInShelf
    val isTargetShelf = activeDragTargetShelfId == shelfId && activeDragTargetIndex >= 0 && !hasMergeTargetInShelf
    val srcIdx = if (activeDragSourceShelfId == shelfId && activeHiddenItemId != null) {
        items.indexOfFirst { it.id == activeHiddenItemId }
    } else -1
    val shiftSpring = remember(motion.shelfShiftDamping, motion.shelfShiftStiffness) {
        spring<Float>(dampingRatio = motion.shelfShiftDamping, stiffness = motion.shelfShiftStiffness)
    }
    val headerBoundsHolder = remember { RectHolder() }
    val cardBoundsHolder = remember { RectHolder() }
    var labelWidthPx by remember { mutableIntStateOf(0) }
    val tabRiseDp = 7.dp
    val tabPadHDp = 6.dp
    val tabLeftDp = if (surfaces.shelfCornerRadius >= 18.dp) 22.dp else 12.dp
    val tabCornerDp = if (surfaces.shelfCornerRadius >= 18.dp) 6.dp else 4.dp
    val tabLeftPx = with(density) { tabLeftDp.toPx() }
    val tabPadHPx = with(density) { tabPadHDp.toPx() }
    val tabRisePx = with(density) { tabRiseDp.toPx() }
    val tabCornerPx = with(density) { tabCornerDp.toPx() }
    val topTabSpec = if (labelWidthPx > 0 && surfaces.pixelChromeStyle != "minimal") {
        IntegratedTabSpec(
            leftPx = tabLeftPx,
            rightPx = tabLeftPx + labelWidthPx + tabPadHPx * 2f,
            risePx = tabRisePx,
            tabCornerRadiusPx = tabCornerPx
        )
    } else {
        null
    }
    val quietLabelColor = when {
        surfaces.usePixelChrome -> Color(0xB89EB0D8)
        surfaces.isLightGlass -> Color(0x8A18181B)
        else -> Color(0x8AF4F4F6)
    }
    val labelShadow = if (surfaces.isLightGlass) {
        null
    } else {
        Shadow(color = Color(0xB804060E), offset = Offset(0f, 1f), blurRadius = 2f)
    }

    ObsidianSpatialCard(
        cornerRadius = surfaces.shelfCornerRadius,
        wakeStartFraction = wakeStartFraction,
        topTabSpec = topTabSpec,
        borderOverrideColor = if (isDropHovered) surfaces.shelfHoverBorder else null,
        modifier = modifier
            .onGloballyPositioned { coords ->
                val rect = coords.boundsInRoot()
                cardBoundsHolder.rect = rect
                onCardBoundsChanged(shelfId, rect)
            }
            .pointerInput(shelfId, title) {
                detectTapGestures(
                    onLongPress = {
                        haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                        onLongPressHeader(shelfId, title, cardBoundsHolder.rect)
                    }
                )
            }
    ) {
        // Quiet dimmed shelf label seated inside the unified raised folder tab
        Box(
            modifier = Modifier
                .align(Alignment.TopStart)
                .padding(start = tabLeftDp + tabPadHDp, top = 1.dp)
                .widthIn(max = 112.dp)
                .onGloballyPositioned { headerBoundsHolder.rect = it.boundsInRoot() }
                .pointerInput(shelfId, title) {
                    detectTapGestures(
                        onLongPress = {
                            haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                            onLongPressHeader(shelfId, title, headerBoundsHolder.rect)
                        }
                    )
                }
                .padding(vertical = 2.dp)
        ) {
            Text(
                text = title,
                color = quietLabelColor,
                fontSize = 10.sp,
                fontWeight = FontWeight.Medium,
                letterSpacing = 0.15.sp,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
                style = if (labelShadow != null) TextStyle(shadow = labelShadow) else TextStyle.Default,
                modifier = Modifier.onSizeChanged { labelWidthPx = it.width }
            )
        }

        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(
                    start = innerHorizontalPadding,
                    end = innerHorizontalPadding,
                    top = tabRiseDp + cardTopPadding,
                    bottom = cardBottomPadding
                )
        ) {
            var gridWidthPx by remember { mutableIntStateOf(0) }
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .onSizeChanged { gridWidthPx = it.width }
            ) {
                val maxWidthDp = with(density) { gridWidthPx.toDp() }
                val slotWidthDp = ((maxWidthDp - cellGapH * (safeCols - 1)) / safeCols).coerceAtLeast(36.dp)
                val slotHeightDp = iconSlotBaseDp * settings.iconScale + 22.dp
                val slotStepXPx = with(density) { (slotWidthDp + cellGapH).toPx() }
                val slotStepYPx = with(density) { (slotHeightDp + 10.dp).toPx() }

                // Gliding frosted landing pad at the vacated target slot during same-shelf reorder
                if (isTargetShelf && srcIdx >= 0 && gridWidthPx > 0) {
                    val padIdx = activeDragTargetIndex.coerceIn(0, (items.size - 1).coerceAtLeast(0))
                    val padCol = padIdx % safeCols
                    val padRow = padIdx / safeCols
                    val padX by animateDpAsState(
                        targetValue = (slotWidthDp + cellGapH) * padCol + 2.dp,
                        animationSpec = spring(dampingRatio = 0.80f, stiffness = 480f),
                        label = "shelfPadX"
                    )
                    val padY by animateDpAsState(
                        targetValue = (slotHeightDp + 10.dp) * padRow,
                        animationSpec = spring(dampingRatio = 0.80f, stiffness = 480f),
                        label = "shelfPadY"
                    )
                    Box(
                        modifier = Modifier
                            .offset(x = padX, y = padY)
                            .width((slotWidthDp - 4.dp).coerceAtLeast(24.dp))
                            .height(slotHeightDp)
                            .clip(RoundedCornerShape(16.dp))
                            .background(Color(0x16FFFFFF))
                            .border(0.9.dp, Color(0x48FFFFFF), RoundedCornerShape(16.dp))
                    )
                }

                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    rows.forEachIndexed { rowIdx, rowItems ->
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(cellGapH),
                            verticalAlignment = Alignment.Top
                        ) {
                            for (col in 0 until safeCols) {
                                val item = rowItems.getOrNull(col)
                                if (item == null) {
                                    Spacer(modifier = Modifier.weight(1f))
                                } else {
                                    val oldIdx = rowIdx * safeCols + col
                                    val clampedTarget = if (isTargetShelf && items.isNotEmpty()) {
                                        activeDragTargetIndex.coerceIn(0, items.lastIndex)
                                    } else -1
                                    val sameShelfNewIdx = if (isTargetShelf && srcIdx >= 0 && oldIdx != srcIdx) {
                                        when {
                                            oldIdx < srcIdx && oldIdx >= clampedTarget -> oldIdx + 1
                                            oldIdx > srcIdx && oldIdx <= clampedTarget -> oldIdx - 1
                                            else -> oldIdx
                                        }
                                    } else oldIdx
                                    val (targetTx, targetTy, targetStretch) = when {
                                        // Same-shelf reorder: shift displaced items smoothly
                                        isTargetShelf && srcIdx >= 0 && oldIdx != srcIdx -> {
                                            val newCol = sameShelfNewIdx % safeCols
                                            val newRow = sameShelfNewIdx / safeCols
                                            val dx = newCol - col
                                            val dy = newRow - rowIdx
                                            Triple(
                                                dx * slotStepXPx,
                                                dy * slotStepYPx,
                                                dx.coerceIn(-1, 1).toFloat()
                                            )
                                        }
                                        // Cross-shelf hover-in: part icons apart around the insertion point
                                        isTargetShelf && srcIdx < 0 -> {
                                            if (oldIdx >= activeDragTargetIndex) {
                                                Triple(slotStepXPx * 0.40f, 0f, 0.90f)
                                            } else {
                                                Triple(-slotStepXPx * 0.22f, 0f, -0.55f)
                                            }
                                        }
                                        // Cross-shelf drag-out: gently preview closing the gap
                                        srcIdx >= 0 && !isTargetShelf && !hasMergeTargetInShelf && oldIdx > srcIdx -> {
                                            Triple(-slotStepXPx * 0.34f, 0f, -0.60f)
                                        }
                                        else -> Triple(0f, 0f, 0f)
                                    }
                                    val animTx by animateFloatAsState(targetTx, shiftSpring, label = "shelfShiftX")
                                    val animTy by animateFloatAsState(targetTy, shiftSpring, label = "shelfShiftY")
                                    val animStretch by animateFloatAsState(targetStretch, shiftSpring, label = "shelfStretch")

                                    key(item.id) {
                                        val slotBoundsHolder = remember { RectHolder() }
                                        val shiftModifier = Modifier.graphicsLayer {
                                            if (!isDropHovered && srcIdx < 0) {
                                                translationX = 0f
                                                translationY = 0f
                                                scaleX = 1f
                                                scaleY = 1f
                                                rotationZ = 0f
                                                return@graphicsLayer
                                            }
                                            if (isTargetShelf && srcIdx >= 0 && oldIdx != srcIdx && gridWidthPx > 0) {
                                                val stepX = slotStepXPx.coerceAtLeast(1f)
                                                val flightRaw = (targetTx - animTx) / stepX
                                                val flightMag = abs(flightRaw).coerceIn(0f, 1f)
                                                val flightDir = sign(flightRaw)

                                                var approachDir = 0f
                                                var approachVal = 0f
                                                val ptr = dragPointerRootProvider()
                                                val restRect = slotBoundsHolder.rect
                                                val curCx = restRect.center.x + animTx
                                                val curCy = restRect.center.y + animTy
                                                if (restRect != Rect.Zero && ptr != Offset.Zero && abs(ptr.y - curCy) <= slotStepYPx * 0.90f) {
                                                    val range = stepX * 1.25f
                                                    if (sameShelfNewIdx < clampedTarget) {
                                                        val dx = ptr.x - curCx
                                                        if (dx in 0f..range) {
                                                            val t = (1f - dx / range).coerceIn(0f, 1f)
                                                            val smooth = t * t * (3f - 2f * t)
                                                            val w = if (sameShelfNewIdx == clampedTarget - 1) 1f else 0.28f
                                                            approachDir = 1f
                                                            approachVal = smooth * w
                                                        }
                                                    } else if (sameShelfNewIdx > clampedTarget) {
                                                        val dx = curCx - ptr.x
                                                        if (dx in 0f..range) {
                                                            val t = (1f - dx / range).coerceIn(0f, 1f)
                                                            val smooth = t * t * (3f - 2f * t)
                                                            val w = if (sameShelfNewIdx == clampedTarget + 1) 1f else 0.28f
                                                            approachDir = -1f
                                                            approachVal = smooth * w
                                                        }
                                                    }
                                                }

                                                val combinedDir = if (flightMag > 0.05f) flightDir else approachDir
                                                val combinedMag = maxOf(approachVal, flightMag)
                                                val leadFraction = 0.30f
                                                val leadTx = if (flightMag > 0.05f) {
                                                    flightDir * flightMag * stepX * leadFraction
                                                } else {
                                                    approachDir * approachVal * stepX * leadFraction
                                                }
                                                translationX = animTx + leadTx
                                                translationY = animTy
                                                scaleX = 1f + 0.28f * combinedMag
                                                scaleY = 1f - 0.13f * combinedMag
                                                rotationZ = combinedDir * 5.5f * combinedMag
                                                transformOrigin = TransformOrigin(
                                                    when {
                                                        combinedDir > 0.05f -> 0.08f
                                                        combinedDir < -0.05f -> 0.92f
                                                        else -> 0.5f
                                                    },
                                                    0.5f
                                                )
                                            } else {
                                                // Cross-shelf hover-in / drag-out: elastic stretch only while actively in flight, relaxing to 1.0x once settled
                                                val stepX = slotStepXPx.coerceAtLeast(1f)
                                                val flightRaw = (targetTx - animTx) / stepX
                                                val flightMag = abs(flightRaw).coerceIn(0f, 1f)
                                                val flightDir = sign(flightRaw)
                                                translationX = animTx
                                                translationY = animTy
                                                scaleX = 1f + 0.22f * flightMag
                                                scaleY = 1f - 0.10f * flightMag
                                                rotationZ = flightDir * 4.5f * flightMag
                                                transformOrigin = TransformOrigin(
                                                    when {
                                                        flightDir > 0.05f -> 0.08f
                                                        flightDir < -0.05f -> 0.92f
                                                        else -> 0.5f
                                                    },
                                                    0.5f
                                                )
                                            }
                                        }

                                        when (item) {
                                            is GridItem.FolderItem -> {
                                                StackedFolderIcon(
                                                    folder = item,
                                                    iconResolver = iconResolver,
                                                    settings = settings,
                                                    allAppsByKey = allAppsByKey,
                                                    unreadCounts = unreadCounts,
                                                    appShortcutRepository = appShortcutRepository,
                                                    isBeingDragged = activeHiddenItemId == item.id,
                                                    isMergeTargetLocked = activeMergeTargetId == item.id,
                                                    baseSlotSize = iconSlotBaseDp,
                                                    labelFontSize = labelFontSize,
                                                    onOpen = { bounds -> onOpenFolder(item, bounds) },
                                                    onLongPress = { bounds -> onLongPressFolder(item, bounds) },
                                                    onDragStart = { rootPos -> onStartDrag(item, shelfId, rootPos) },
                                                    onDragMove = onMoveDrag,
                                                    onDragEnd = onEndDrag,
                                                    onDragCancel = onCancelDrag,
                                                    modifier = Modifier
                                                        .weight(1f)
                                                        .onGloballyPositioned { coords ->
                                                            val r = coords.boundsInRoot()
                                                            slotBoundsHolder.rect = r
                                                            onItemBoundsChanged(shelfId, item.id, r)
                                                        }
                                                        .then(shiftModifier)
                                                )
                                            }

                                            is GridItem.AppShortcut -> {
                                                val boundsHolder = remember { RectHolder() }
                                                val bitmap = rememberResolvedShortcutIcon(
                                                    key = item.appKey,
                                                    shortcutId = item.shortcutId,
                                                    label = item.label,
                                                    iconResolver = iconResolver,
                                                    appShortcutRepository = appShortcutRepository,
                                                    allAppsByKey = allAppsByKey,
                                                    settings = settings,
                                                    customIconUri = item.customIconUri
                                                )
                                                val badgeCount = if (item.shortcutId == null) (unreadCounts[item.appKey.packageName] ?: 0) else 0
                                                val isHidden = activeHiddenItemId == item.id
                                                val isMergeTarget = activeMergeTargetId == item.id
                                                val mergeScale by animateFloatAsState(
                                                    targetValue = if (isMergeTarget) 0.88f else 1f,
                                                    animationSpec = spring(dampingRatio = 0.80f, stiffness = 520f),
                                                    label = "shelfAppMergeScale"
                                                )
                                                val iconSlotSize = iconSlotBaseDp * settings.iconScale
                                                Column(
                                                    modifier = Modifier
                                                        .weight(1f)
                                                        .onGloballyPositioned { coords ->
                                                            val r = coords.boundsInRoot()
                                                            slotBoundsHolder.rect = r
                                                            boundsHolder.rect = r
                                                            onItemBoundsChanged(shelfId, item.id, r)
                                                        }
                                                        .then(shiftModifier)
                                                        .graphicsLayer { alpha = if (isHidden) 0f else 1f }
                                                        .homeTilePointerGesture(
                                                            enabled = !isHidden,
                                                            touchSlop = viewConfig.touchSlop,
                                                            getBounds = { boundsHolder.rect },
                                                            onTap = {
                                                                onLaunchShortcut(item, boundsHolder.rect.toAndroidRect())
                                                            },
                                                            onLongPressHold = {
                                                                haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                                                                onLongPressShortcut(item, boundsHolder.rect)
                                                            },
                                                            onStartDrag = { rootPos ->
                                                                onStartDrag(item, shelfId, rootPos)
                                                            },
                                                            onDragMove = onMoveDrag,
                                                            onDragEnd = onEndDrag,
                                                            onDragCancel = onCancelDrag
                                                        )
                                                        .padding(horizontal = 2.dp, vertical = 2.dp),
                                                    horizontalAlignment = Alignment.CenterHorizontally
                                                ) {
                                                    Box(contentAlignment = Alignment.Center) {
                                                        if (isMergeTarget) {
                                                            PlatinumMergeHalo(baseSize = iconSlotSize + 14.dp)
                                                        }
                                                        Box(
                                                            modifier = Modifier.graphicsLayer {
                                                                scaleX = mergeScale
                                                                scaleY = mergeScale
                                                            }
                                                        ) {
                                                            BadgedAppIcon(
                                                                bitmap = bitmap,
                                                                label = item.label,
                                                                packageName = item.appKey.packageName,
                                                                size = iconSlotSize,
                                                                badgeCount = badgeCount,
                                                                badgeStyle = BadgeStyle.fromId(settings.badgeStyle)
                                                            )
                                                        }
                                                    }
                                                    Spacer(modifier = Modifier.height(4.dp))
                                                    HomeIconLabel(text = item.label, fontSize = labelFontSize)
                                                }
                                            }

                                            is GridItem.WidgetItem -> Unit
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
