package com.obsidian.launcher.feature.home

import androidx.activity.compose.BackHandler
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.defaultMinSize
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.util.lerp
import com.obsidian.launcher.core.icons.IconResolver
import com.obsidian.launcher.core.model.AppEntry
import com.obsidian.launcher.core.model.ComponentKey
import com.obsidian.launcher.core.model.DockEntry
import com.obsidian.launcher.core.model.GridItem
import com.obsidian.launcher.core.model.LauncherSettings
import com.obsidian.launcher.core.model.ShelfGroup
import com.obsidian.launcher.core.model.WorkspacePage
import com.obsidian.launcher.core.widgets.WidgetCatalogCache
import com.obsidian.launcher.feature.shelves.partitionShelvesByMaxRows
import com.obsidian.launcher.ui.components.AppIconImage
import com.obsidian.launcher.ui.components.FolderMiniGrid
import com.obsidian.launcher.ui.components.ObsidianGlassCard
import com.obsidian.launcher.ui.components.rememberResolvedIcon
import com.obsidian.launcher.ui.glass.GlassColors
import com.obsidian.launcher.ui.glass.LauncherIcons
import kotlin.math.roundToInt

private enum class OverviewScrollTarget {
    LEFT_NEW,
    RIGHT_NEW
}

/**
 * Flagship Workspace Pages Overview showing real miniature Home screen previews flanked by
 * Left/Right `+` page creation cards, inline Main-Home & Delete toggles,
 * and a single-rim bottom pill dock for `Widgets` & `Settings`.
 */
@Composable
fun PageManagerOverview(
    pages: List<WorkspacePage>,
    items: List<GridItem>,
    currentPageId: Int,
    defaultHomePageId: Int,
    settings: LauncherSettings,
    iconResolver: IconResolver,
    dockItems: List<DockEntry>,
    allAppsByKey: Map<ComponentKey, AppEntry>,
    shelves: List<ShelfGroup> = emptyList(),
    onSelectPage: (Int) -> Unit,
    onAddPageLeft: () -> Unit,
    onAddPageRight: () -> Unit,
    onSetMainPage: (Int) -> Unit,
    onDeletePage: (Int) -> Unit,
    onOpenWidgetPicker: () -> Unit,
    onCreateShelf: () -> Unit = {},
    onOpenSettings: () -> Unit,
    onDismiss: () -> Unit,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    val density = LocalDensity.current
    val haptic = LocalHapticFeedback.current
    val listState = rememberLazyListState()

    val enterAnim = remember { Animatable(0f) }
    LaunchedEffect(Unit) {
        enterAnim.animateTo(1f, spring(dampingRatio = 0.84f, stiffness = 480f))
    }
    LaunchedEffect(Unit) {
        WidgetCatalogCache.getOrLoadGroups(context)
    }

    var pendingScrollTarget by remember { mutableStateOf<OverviewScrollTarget?>(null) }

    val itemsById = remember(items) { items.associateBy { it.id } }
    val page0Shelves = remember(shelves) { shelves.filter { it.pageId == 0 } }
    val nonHomeShelfPages = remember(shelves, itemsById) {
        partitionShelvesByMaxRows(shelves.filter { it.pageId != 0 }, itemsById, maxRowsPerPage = 6)
    }
    val allShelfItemIds = remember(shelves) { shelves.flatMapTo(HashSet()) { it.itemIds } }

    BackHandler { onDismiss() }

    Box(
        modifier = modifier
            .fillMaxSize()
            .background(Color(0x88060608))
            .clickable(
                interactionSource = remember { MutableInteractionSource() },
                indication = null,
                onClick = onDismiss
            )
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .graphicsLayer {
                    val p = enterAnim.value
                    val s = lerp(0.94f, 1f, p)
                    scaleX = s
                    scaleY = s
                    alpha = p.coerceIn(0f, 1f)
                }
                .statusBarsPadding()
                .navigationBarsPadding(),
            verticalArrangement = Arrangement.SpaceBetween
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(start = 22.dp, end = 22.dp, top = 6.dp, bottom = 2.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "Pages",
                    color = GlassColors.TextPrimary,
                    fontSize = 20.sp,
                    fontWeight = FontWeight.SemiBold,
                    letterSpacing = (-0.35).sp
                )
                Spacer(modifier = Modifier.width(10.dp))
                Text(
                    text = "${pages.size} ${if (pages.size == 1) "screen" else "screens"}",
                    color = Color(0x78FFFFFF),
                    fontSize = 13.sp,
                    fontWeight = FontWeight.Medium,
                    style = TextStyle(fontFeatureSettings = "tnum")
                )
            }

            BoxWithConstraints(
                modifier = Modifier
                    .fillMaxWidth()
                    .weight(1f, fill = true),
                contentAlignment = Alignment.Center
            ) {
                val cardHeightDp = (maxHeight - 54.dp).coerceIn(470.dp, 575.dp)
                val cardWidthDp = (cardHeightDp * 0.495f).coerceIn(248.dp, 286.dp)
                val addCardWidthDp = 76.dp
                val viewportPx = with(density) { maxWidth.toPx() }
                val cardWidthPx = with(density) { cardWidthDp.toPx() }
                val contentPadPx = with(density) { 20.dp.toPx() }
                val centerScrollOffset = -((viewportPx - cardWidthPx) * 0.5f - contentPadPx).roundToInt()

                LaunchedEffect(Unit) {
                    val activeIdx = pages.indexOfFirst { it.pageId == currentPageId }.coerceAtLeast(0)
                    listState.scrollToItem(index = activeIdx + 1, scrollOffset = centerScrollOffset)
                }

                LaunchedEffect(pages.size, pendingScrollTarget) {
                    val target = pendingScrollTarget ?: return@LaunchedEffect
                    val idx = when (target) {
                        OverviewScrollTarget.LEFT_NEW -> 1
                        OverviewScrollTarget.RIGHT_NEW -> pages.size
                    }
                    listState.animateScrollToItem(index = idx, scrollOffset = centerScrollOffset)
                    pendingScrollTarget = null
                }

                LazyRow(
                    state = listState,
                    contentPadding = PaddingValues(horizontal = 20.dp),
                    horizontalArrangement = Arrangement.spacedBy(14.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    modifier = Modifier.fillMaxWidth()
                ) {
                    item(key = "add_page_left") {
                        AddPageFlankCard(
                            width = addCardWidthDp,
                            height = cardHeightDp,
                            contentDescription = "Add page on left",
                            onClick = {
                                haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                                pendingScrollTarget = OverviewScrollTarget.LEFT_NEW
                                onAddPageLeft()
                            }
                        )
                    }

                    items(pages, key = { it.pageId }) { page ->
                        val pageShelves = remember(page.pageId, page0Shelves, nonHomeShelfPages) {
                            when {
                                page.pageId == 0 -> page0Shelves
                                page.pageId >= 1 -> nonHomeShelfPages.getOrNull(page.pageId - 1).orEmpty()
                                else -> emptyList()
                            }
                        }
                        val isFullShelfPage = page.pageId >= 1 && pageShelves.isNotEmpty()
                        val pageItems = remember(items, page.pageId, allShelfItemIds) {
                            items.filter { it.pageId == page.pageId && it.id !in allShelfItemIds }
                        }
                        val isMain = page.pageId == defaultHomePageId
                        val isCurrent = page.pageId == currentPageId

                        Column(
                            modifier = Modifier.width(cardWidthDp),
                            horizontalAlignment = Alignment.CenterHorizontally
                        ) {
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .height(36.dp)
                                    .padding(horizontal = 6.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                InlineMainHomeToggle(
                                    isMain = isMain,
                                    onClick = {
                                        if (!isMain) {
                                            haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                                            onSetMainPage(page.pageId)
                                        }
                                    }
                                )

                                if (pages.size > 1) {
                                    InlineDeletePageButton(
                                        onClick = {
                                            haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                                            onDeletePage(page.pageId)
                                        }
                                    )
                                } else {
                                    Spacer(modifier = Modifier.size(36.dp))
                                }
                            }

                            Spacer(modifier = Modifier.height(4.dp))

                            MiniatureScreenPreviewCard(
                                pageItems = pageItems,
                                pageShelves = pageShelves,
                                isFullShelfPage = isFullShelfPage,
                                itemsById = itemsById,
                                isCurrent = isCurrent,
                                settings = settings,
                                iconResolver = iconResolver,
                                dockItems = dockItems,
                                allAppsByKey = allAppsByKey,
                                cardWidth = cardWidthDp,
                                cardHeight = cardHeightDp,
                                onClick = { onSelectPage(page.pageId) }
                            )
                        }
                    }

                    item(key = "add_page_right") {
                        AddPageFlankCard(
                            width = addCardWidthDp,
                            height = cardHeightDp,
                            contentDescription = "Add page on right",
                            onClick = {
                                haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                                pendingScrollTarget = OverviewScrollTarget.RIGHT_NEW
                                onAddPageRight()
                            }
                        )
                    }
                }
            }

            // Minimal Single-Rim Bottom Action Pill (Widgets & Settings)
            val dockShape = RoundedCornerShape(26.dp)
            ObsidianGlassCard(
                shape = dockShape,
                topColor = Color(0xBA1C1C21),
                bottomColor = Color(0xA6111115),
                rimTop = Color(0x52FFFFFF),
                rimMid = Color(0x14FFFFFF),
                rimBottom = Color(0x32FFFFFF),
                modifier = Modifier
                    .align(Alignment.CenterHorizontally)
                    .padding(bottom = 10.dp)
                    .height(64.dp)
                    .shadow(
                        elevation = 14.dp,
                        shape = dockShape,
                        ambientColor = Color(0x99000000),
                        spotColor = Color(0x99000000)
                    )
                    .clickable(
                        interactionSource = remember { MutableInteractionSource() },
                        indication = null,
                        onClick = {}
                    )
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxHeight()
                        .padding(horizontal = 8.dp, vertical = 6.dp),
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    OverviewDockAction(
                        icon = LauncherIcons.WidgetsGrid,
                        label = "Widgets",
                        onClick = onOpenWidgetPicker
                    )
                    OverviewDockAction(
                        icon = LauncherIcons.LayersStack,
                        label = "+ Shelf",
                        onClick = onCreateShelf
                    )
                    OverviewDockAction(
                        icon = LauncherIcons.Settings,
                        label = "Settings",
                        onClick = onOpenSettings
                    )
                }
            }
        }
    }
}

@Composable
private fun AddPageFlankCard(
    width: Dp,
    height: Dp,
    contentDescription: String,
    onClick: () -> Unit
) {
    val interactionSource = remember { MutableInteractionSource() }
    val isPressed by interactionSource.collectIsPressedAsState()
    val pressScale by animateFloatAsState(
        targetValue = if (isPressed) 0.95f else 1f,
        animationSpec = spring(dampingRatio = 0.76f, stiffness = 620f),
        label = "addFlankScale"
    )
    val fillColor by animateColorAsState(
        targetValue = if (isPressed) Color(0x521C1C22) else Color(0x36121216),
        animationSpec = tween(durationMillis = 130),
        label = "addFlankFill"
    )
    val strokeColor by animateColorAsState(
        targetValue = if (isPressed) Color(0x6BFFFFFF) else Color(0x36FFFFFF),
        animationSpec = tween(durationMillis = 130),
        label = "addFlankStroke"
    )
    val cardShape = RoundedCornerShape(28.dp)

    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Spacer(modifier = Modifier.height(40.dp))
        Box(
            modifier = Modifier
                .width(width)
                .height(height)
                .graphicsLayer {
                    scaleX = pressScale
                    scaleY = pressScale
                }
                .clip(cardShape)
                .background(fillColor)
                .drawBehind {
                    val strokePx = 1.dp.toPx()
                    val dashOn = 7.dp.toPx()
                    val dashOff = 6.dp.toPx()
                    val radiusPx = 28.dp.toPx()
                    drawRoundRect(
                        color = strokeColor,
                        cornerRadius = CornerRadius(radiusPx, radiusPx),
                        style = Stroke(
                            width = strokePx,
                            pathEffect = PathEffect.dashPathEffect(floatArrayOf(dashOn, dashOff), 0f)
                        )
                    )
                }
                .clickable(
                    interactionSource = interactionSource,
                    indication = null,
                    role = Role.Button,
                    onClickLabel = contentDescription,
                    onClick = onClick
                ),
            contentAlignment = Alignment.Center
        ) {
            Box(
                modifier = Modifier
                    .size(38.dp)
                    .clip(CircleShape)
                    .background(Color(0x1CFFFFFF))
                    .border(0.75.dp, Color(0x2EFFFFFF), CircleShape),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = LauncherIcons.Add,
                    contentDescription = contentDescription,
                    tint = Color(0xCCF4F4F5),
                    modifier = Modifier.size(20.dp)
                )
            }
        }
    }
}

@Composable
private fun InlineMainHomeToggle(
    isMain: Boolean,
    onClick: () -> Unit
) {
    val interactionSource = remember { MutableInteractionSource() }
    val isPressed by interactionSource.collectIsPressedAsState()
    val tint = when {
        isMain -> GlassColors.AccentInteractiveText
        isPressed -> Color(0xB8FFFFFF)
        else -> Color(0x54FFFFFF)
    }

    Row(
        modifier = Modifier
            .defaultMinSize(minWidth = 36.dp)
            .height(32.dp)
            .clip(RoundedCornerShape(999.dp))
            .then(
                if (isMain) {
                    Modifier
                        .background(GlassColors.AccentInteractiveSoft)
                        .border(0.85.dp, GlassColors.AccentInteractiveBorder, RoundedCornerShape(999.dp))
                        .padding(horizontal = 10.dp)
                } else {
                    Modifier.padding(horizontal = 8.dp)
                }
            )
            .clickable(
                interactionSource = interactionSource,
                indication = null,
                role = Role.Button,
                onClickLabel = if (isMain) "Main Home screen" else "Set as Main Home",
                onClick = onClick
            ),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.Center
    ) {
        Icon(
            imageVector = LauncherIcons.HomeGlyph,
            contentDescription = if (isMain) "Main Home" else "Set as Main Home",
            tint = tint,
            modifier = Modifier.size(if (isMain) 15.dp else 16.dp)
        )
        if (isMain) {
            Spacer(modifier = Modifier.width(5.dp))
            Text(
                text = "Main",
                color = GlassColors.AccentInteractiveText,
                fontSize = 11.sp,
                fontWeight = FontWeight.SemiBold,
                maxLines = 1
            )
        }
    }
}

@Composable
private fun InlineDeletePageButton(onClick: () -> Unit) {
    val interactionSource = remember { MutableInteractionSource() }
    val isPressed by interactionSource.collectIsPressedAsState()
    val scale by animateFloatAsState(
        targetValue = if (isPressed) 0.88f else 1f,
        animationSpec = spring(dampingRatio = 0.76f, stiffness = 700f),
        label = "deletePageScale"
    )
    val tint = if (isPressed) GlassColors.Danger else Color(0x5EFFFFFF)

    Box(
        modifier = Modifier
            .size(36.dp)
            .graphicsLayer {
                scaleX = scale
                scaleY = scale
            }
            .clip(CircleShape)
            .clickable(
                interactionSource = interactionSource,
                indication = null,
                role = Role.Button,
                onClickLabel = "Delete page",
                onClick = onClick
            ),
        contentAlignment = Alignment.Center
    ) {
        Icon(
            imageVector = LauncherIcons.TrashBin,
            contentDescription = "Delete page",
            tint = tint,
            modifier = Modifier.size(16.dp)
        )
    }
}

@Composable
private fun MiniatureScreenPreviewCard(
    pageItems: List<GridItem>,
    pageShelves: List<ShelfGroup>,
    isFullShelfPage: Boolean,
    itemsById: Map<Long, GridItem>,
    isCurrent: Boolean,
    settings: LauncherSettings,
    iconResolver: IconResolver,
    dockItems: List<DockEntry>,
    allAppsByKey: Map<ComponentKey, AppEntry>,
    cardWidth: Dp,
    cardHeight: Dp,
    onClick: () -> Unit
) {
    val cardShape = RoundedCornerShape(28.dp)
    val interactionSource = remember { MutableInteractionSource() }
    val isPressed by interactionSource.collectIsPressedAsState()
    val pressScale by animateFloatAsState(
        targetValue = if (isPressed) 0.97f else 1f,
        animationSpec = spring(dampingRatio = 0.8f, stiffness = 600f),
        label = "miniScreenPress"
    )

    val rimTop = if (isCurrent) Color(0x99FFFFFF) else Color(0x4DFFFFFF)
    val rimMid = if (isCurrent) Color(0x2EFFFFFF) else Color(0x14FFFFFF)
    val rimBottom = if (isCurrent) Color(0x66FFFFFF) else Color(0x2BFFFFFF)

    ObsidianGlassCard(
        shape = cardShape,
        topColor = Color(0x70141418),
        bottomColor = Color(0x940A0A0D),
        rimTop = rimTop,
        rimMid = rimMid,
        rimBottom = rimBottom,
        borderWidth = if (isCurrent) 1.4.dp else 0.85.dp,
        modifier = Modifier
            .width(cardWidth)
            .height(cardHeight)
            .graphicsLayer {
                scaleX = pressScale
                scaleY = pressScale
            }
            .then(
                if (isCurrent) {
                    Modifier.shadow(
                        elevation = 16.dp,
                        shape = cardShape,
                        ambientColor = Color(0x80000000),
                        spotColor = Color(0x80000000)
                    )
                } else {
                    Modifier
                }
            )
            .clickable(
                interactionSource = interactionSource,
                indication = null,
                onClick = onClick
            )
    ) {
        Column(modifier = Modifier.fillMaxSize()) {
            // Micro Status Bar with Find X9 Pro Punch-Hole Silhouette
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(18.dp)
                    .padding(horizontal = 14.dp)
            ) {
                Box(
                    modifier = Modifier
                        .align(Alignment.CenterStart)
                        .width(14.dp)
                        .height(2.dp)
                        .clip(RoundedCornerShape(999.dp))
                        .background(Color(0x2EFFFFFF))
                )
                Box(
                    modifier = Modifier
                        .align(Alignment.Center)
                        .size(5.5.dp)
                        .clip(CircleShape)
                        .background(Color(0x73000000))
                        .border(0.5.dp, Color(0x1FFFFFFF), CircleShape)
                )
                Row(
                    modifier = Modifier.align(Alignment.CenterEnd),
                    horizontalArrangement = Arrangement.spacedBy(2.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Box(
                        modifier = Modifier
                            .size(width = 7.dp, height = 2.dp)
                            .clip(RoundedCornerShape(999.dp))
                            .background(Color(0x2EFFFFFF))
                    )
                    Box(
                        modifier = Modifier
                            .size(width = 10.dp, height = 2.5.dp)
                            .clip(RoundedCornerShape(999.dp))
                            .background(Color(0x2EFFFFFF))
                    )
                }
            }

            // Proportional Live Home Grid / Shelves Canvas
            val cols = settings.cols.coerceAtLeast(1)
            val rows = settings.rows.coerceAtLeast(1)
            BoxWithConstraints(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth()
                    .padding(horizontal = 9.dp, vertical = 4.dp)
            ) {
                val cellW = maxWidth / cols
                val cellH = maxHeight / rows
                val miniIconSize = (minOf(cellW, cellH) * 0.62f * settings.iconScale)
                    .coerceIn(20.dp, 42.dp)

                if (isFullShelfPage) {
                    MiniShelvesCanvas(
                        shelves = pageShelves,
                        itemsById = itemsById,
                        allAppsByKey = allAppsByKey,
                        iconResolver = iconResolver,
                        settings = settings,
                        canvasWidth = maxWidth,
                        canvasHeight = maxHeight,
                        fillParentHeight = true,
                        modifier = Modifier.fillMaxSize()
                    )
                } else {
                    if (pageItems.isEmpty() && pageShelves.isEmpty()) {
                        Canvas(modifier = Modifier.fillMaxSize()) {
                            val cw = size.width / cols
                            val ch = size.height / rows
                            val rPx = 1.dp.toPx()
                            for (r in 0 until rows) {
                                for (c in 0 until cols) {
                                    drawCircle(
                                        color = Color(0x18FFFFFF),
                                        radius = rPx,
                                        center = Offset((c + 0.5f) * cw, (r + 0.5f) * ch)
                                    )
                                }
                            }
                        }
                    } else {
                        pageItems.forEach { item ->
                            when (item) {
                                is GridItem.WidgetItem -> {
                                    val safeCol = item.col.coerceIn(0, cols - 1)
                                    val safeRow = item.row.coerceIn(0, rows - 1)
                                    val safeColSpan = item.colSpan.coerceIn(1, cols - safeCol)
                                    val safeRowSpan = item.rowSpan.coerceIn(1, rows - safeRow)
                                    MiniWidgetPreviewTile(
                                        widget = item,
                                        rowSpan = safeRowSpan,
                                        modifier = Modifier
                                            .offset(x = cellW * safeCol, y = cellH * safeRow)
                                            .width(cellW * safeColSpan)
                                            .height(cellH * safeRowSpan)
                                            .padding(2.5.dp)
                                    )
                                }

                                is GridItem.AppShortcut -> {
                                    val safeCol = item.col.coerceIn(0, cols - 1)
                                    val safeRow = item.row.coerceIn(0, rows - 1)
                                    val bitmap = rememberResolvedIcon(
                                        key = item.appKey,
                                        iconResolver = iconResolver,
                                        settings = settings,
                                        customIconUri = item.customIconUri,
                                        sizePx = 96
                                    )
                                    Column(
                                        modifier = Modifier
                                            .offset(x = cellW * safeCol, y = cellH * safeRow)
                                            .width(cellW)
                                            .height(cellH),
                                        horizontalAlignment = Alignment.CenterHorizontally,
                                        verticalArrangement = Arrangement.Center
                                    ) {
                                        AppIconImage(
                                            bitmap = bitmap,
                                            label = item.label,
                                            size = miniIconSize,
                                            cornerRadius = miniIconSize * 0.27f
                                        )
                                        if (settings.showHomeLabels) {
                                            Spacer(modifier = Modifier.height(2.5.dp))
                                            Box(
                                                modifier = Modifier
                                                    .width(miniIconSize * 0.76f)
                                                    .height(2.5.dp)
                                                    .clip(RoundedCornerShape(999.dp))
                                                    .background(Color(0x42FFFFFF))
                                            )
                                        }
                                    }
                                }

                                is GridItem.FolderItem -> {
                                    val safeCol = item.col.coerceIn(0, cols - 1)
                                    val safeRow = item.row.coerceIn(0, rows - 1)
                                    val isDense = item.appKeys.size > 4
                                    val gridDim = if (isDense) 3 else 2
                                    val miniFolderRadius = miniIconSize * 0.28f
                                    val miniInnerSize = if (isDense) {
                                        ((miniIconSize - 6.dp) / 3f).coerceAtLeast(4.dp)
                                    } else {
                                        ((miniIconSize - 5.5.dp) / 2f).coerceAtLeast(6.dp)
                                    }
                                    val folderKeys = item.appKeys.take(if (isDense) 9 else 4)

                                    Column(
                                        modifier = Modifier
                                            .offset(x = cellW * safeCol, y = cellH * safeRow)
                                            .width(cellW)
                                            .height(cellH),
                                        horizontalAlignment = Alignment.CenterHorizontally,
                                        verticalArrangement = Arrangement.Center
                                    ) {
                                        ObsidianGlassCard(
                                            shape = RoundedCornerShape(miniFolderRadius),
                                            topColor = Color(0xB8202026),
                                            bottomColor = Color(0xA8111115),
                                            rimTop = Color(0x70FFFFFF),
                                            rimMid = Color(0x1CFFFFFF),
                                            rimBottom = Color(0x42FFFFFF),
                                            borderWidth = 0.65.dp,
                                            contentAlignment = Alignment.Center,
                                            modifier = Modifier.size(miniIconSize)
                                        ) {
                                            FolderMiniGrid(
                                                keys = folderKeys,
                                                iconResolver = iconResolver,
                                                settings = settings,
                                                allAppsByKey = allAppsByKey,
                                                miniSize = miniInnerSize,
                                                miniRadius = if (isDense) 1.6.dp else 2.5.dp,
                                                cellGap = if (isDense) 1.dp else 1.5.dp,
                                                innerPad = 2.dp,
                                                iconSizePx = if (isDense) 48 else 64,
                                                gridDim = gridDim
                                            )
                                        }
                                        if (settings.showHomeLabels) {
                                            Spacer(modifier = Modifier.height(2.5.dp))
                                            Box(
                                                modifier = Modifier
                                                    .width(miniIconSize * 0.76f)
                                                    .height(2.5.dp)
                                                    .clip(RoundedCornerShape(999.dp))
                                                    .background(Color(0x42FFFFFF))
                                            )
                                        }
                                    }
                                }
                            }
                        }
                    }

                    if (pageShelves.isNotEmpty()) {
                        MiniShelvesCanvas(
                            shelves = pageShelves,
                            itemsById = itemsById,
                            allAppsByKey = allAppsByKey,
                            iconResolver = iconResolver,
                            settings = settings,
                            canvasWidth = maxWidth,
                            canvasHeight = maxHeight,
                            fillParentHeight = false,
                            modifier = Modifier
                                .align(Alignment.BottomCenter)
                                .fillMaxWidth()
                                .padding(bottom = 2.dp)
                        )
                    }
                }
            }

            // Miniature Persistent Dock
            if (settings.showDock) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(start = 9.dp, end = 9.dp, top = 4.dp, bottom = 9.dp)
                        .height(34.dp)
                        .clip(RoundedCornerShape(14.dp))
                        .background(Color(0x8A1A1A1F))
                        .border(0.6.dp, Color(0x2EFFFFFF), RoundedCornerShape(14.dp))
                        .padding(horizontal = 8.dp),
                    horizontalArrangement = Arrangement.SpaceEvenly,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    dockItems.forEach { entry ->
                        val bmp = rememberResolvedIcon(
                            key = entry.appKey,
                            iconResolver = iconResolver,
                            settings = settings,
                            sizePx = 64
                        )
                        AppIconImage(
                            bitmap = bmp,
                            label = entry.label,
                            size = 18.dp,
                            cornerRadius = 5.dp
                        )
                    }
                    if (settings.showDockDrawerBtn) {
                        Icon(
                            imageVector = LauncherIcons.AppsGrid,
                            contentDescription = null,
                            tint = Color(0xB8FFFFFF),
                            modifier = Modifier.size(14.dp)
                        )
                    }
                }
            } else {
                Spacer(modifier = Modifier.height(9.dp))
            }
        }
    }
}

@Composable
private fun MiniWidgetPreviewTile(
    widget: GridItem.WidgetItem,
    rowSpan: Int,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    val providerIcon by produceState<ImageBitmap?>(
        initialValue = WidgetCatalogCache.peekAppIcon(widget.providerPackage),
        key1 = widget.providerPackage
    ) {
        if (value == null) {
            value = WidgetCatalogCache.loadAppIcon(context, widget.providerPackage)
        }
    }

    ObsidianGlassCard(
        shape = RoundedCornerShape(10.dp),
        topColor = Color(0x36FFFFFF),
        bottomColor = Color(0x16FFFFFF),
        rimTop = Color(0x47FFFFFF),
        rimMid = Color(0x16FFFFFF),
        rimBottom = Color(0x2EFFFFFF),
        borderWidth = 0.75.dp,
        modifier = modifier
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(6.dp),
            verticalArrangement = Arrangement.SpaceBetween
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                if (providerIcon != null) {
                    Image(
                        bitmap = providerIcon!!,
                        contentDescription = widget.label,
                        modifier = Modifier
                            .size(13.dp)
                            .clip(RoundedCornerShape(3.5.dp))
                    )
                }
                Text(
                    text = widget.label,
                    color = Color(0xD6FFFFFF),
                    fontSize = 8.sp,
                    fontWeight = FontWeight.Medium,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
            }
            if (rowSpan >= 2) {
                Column(verticalArrangement = Arrangement.spacedBy(3.dp)) {
                    Box(
                        modifier = Modifier
                            .fillMaxWidth(0.82f)
                            .height(4.dp)
                            .clip(RoundedCornerShape(999.dp))
                            .background(Color(0x1EFFFFFF))
                    )
                    Box(
                        modifier = Modifier
                            .fillMaxWidth(0.58f)
                            .height(4.dp)
                            .clip(RoundedCornerShape(999.dp))
                            .background(Color(0x1EFFFFFF))
                    )
                }
            }
        }
    }
}

@Composable
private fun OverviewDockAction(
    icon: ImageVector,
    label: String,
    onClick: () -> Unit
) {
    val interactionSource = remember { MutableInteractionSource() }
    val isPressed by interactionSource.collectIsPressedAsState()
    val scale by animateFloatAsState(
        targetValue = if (isPressed) 0.94f else 1f,
        animationSpec = spring(dampingRatio = 0.78f, stiffness = 620f),
        label = "overviewDockBtnScale"
    )
    val bgColor = if (isPressed) Color(0x1CFFFFFF) else Color.Transparent

    Column(
        modifier = Modifier
            .width(96.dp)
            .fillMaxHeight()
            .graphicsLayer {
                scaleX = scale
                scaleY = scale
            }
            .clip(RoundedCornerShape(20.dp))
            .background(bgColor)
            .clickable(
                interactionSource = interactionSource,
                indication = null,
                role = Role.Button,
                onClickLabel = label,
                onClick = onClick
            ),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        Icon(
            imageVector = icon,
            contentDescription = null,
            tint = GlassColors.TextPrimary,
            modifier = Modifier.size(20.dp)
        )
        Spacer(modifier = Modifier.height(3.dp))
        Text(
            text = label,
            color = Color(0xCCF4F4F5),
            fontSize = 11.5.sp,
            fontWeight = FontWeight.Medium,
            maxLines = 1
        )
    }
}

private data class MiniResolvedShelf(
    val id: Long,
    val title: String,
    val items: List<GridItem>
)

@Composable
private fun MiniShelvesCanvas(
    shelves: List<ShelfGroup>,
    itemsById: Map<Long, GridItem>,
    allAppsByKey: Map<ComponentKey, AppEntry>,
    iconResolver: IconResolver,
    settings: LauncherSettings,
    canvasWidth: Dp,
    canvasHeight: Dp,
    fillParentHeight: Boolean,
    modifier: Modifier = Modifier
) {
    val visualRows = remember(shelves, itemsById) {
        val resolved = shelves.mapNotNull { shelf ->
            val list = shelf.itemIds.mapNotNull { itemsById[it] }
            if (list.isEmpty()) null else MiniResolvedShelf(shelf.id, shelf.title, list)
        }
        val rows = mutableListOf<List<MiniResolvedShelf>>()
        var i = 0
        while (i < resolved.size) {
            val cur = resolved[i]
            val next = resolved.getOrNull(i + 1)
            if (cur.items.size in 1..3 && next != null && next.items.size in 1..3 && cur.items.size + next.items.size <= 5) {
                rows.add(listOf(cur, next))
                i += 2
            } else {
                rows.add(listOf(cur))
                i += 1
            }
        }
        rows
    }

    // Exact proportional scale matching the real Workspace (~392.dp x 700.dp)
    val s = minOf(canvasWidth / 392.dp, canvasHeight / 700.dp).coerceIn(0.45f, 0.78f)
    val isCompact = fillParentHeight
    val cardGap = (if (isCompact) 7.dp else 9.dp) * s
    val pairGap = 10.dp * s
    val padTop = (if (isCompact) 7.dp else 10.dp) * s
    val padBottom = (if (isCompact) 8.dp else 9.dp) * s
    val padH = 10.dp * s
    val headerHeight = (if (isCompact) 18.dp else 19.dp) * s
    val headerGap = (if (isCompact) 3.dp else 6.dp) * s
    val headerFontSp = (12f * s).coerceIn(6.5f, 9.5f)
    val iconSize = ((if (isCompact) 44.dp else 46.dp) * s * settings.iconScale)
        .coerceIn(if (isCompact) 18.dp else 20.dp, if (isCompact) 36.dp else 38.dp)
    val labelGap = 4.dp * s
    val labelFontSp = ((if (isCompact) 10.5f else 10.8f) * s)
        .coerceIn(if (isCompact) 5.5f else 5.8f, if (isCompact) 8.2f else 8.5f)
    val labelHeight = 14.dp * s
    val cardRadius = (24.dp * s).coerceIn(10.dp, 16.dp)

    Column(
        modifier = modifier.fillMaxWidth(),
        verticalArrangement = if (fillParentHeight) {
            Arrangement.spacedBy(cardGap, Alignment.CenterVertically)
        } else {
            Arrangement.spacedBy(cardGap)
        }
    ) {
        visualRows.forEach { rowShelves ->
            if (rowShelves.size == 2) {
                val left = rowShelves[0]
                val right = rowShelves[1]
                val leftCols = left.items.size.coerceIn(1, 3)
                val rightCols = right.items.size.coerceIn(1, 3)
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(pairGap)
                ) {
                    MiniShelfCard(
                        shelf = left,
                        columns = leftCols,
                        cardRadius = cardRadius,
                        iconSize = iconSize,
                        padH = padH,
                        padTop = padTop,
                        padBottom = padBottom,
                        headerHeight = headerHeight,
                        headerGap = headerGap,
                        headerFontSp = headerFontSp,
                        labelGap = labelGap,
                        labelFontSp = labelFontSp,
                        labelHeight = labelHeight,
                        allAppsByKey = allAppsByKey,
                        iconResolver = iconResolver,
                        settings = settings,
                        modifier = Modifier.weight(leftCols.toFloat())
                    )
                    MiniShelfCard(
                        shelf = right,
                        columns = rightCols,
                        cardRadius = cardRadius,
                        iconSize = iconSize,
                        padH = padH,
                        padTop = padTop,
                        padBottom = padBottom,
                        headerHeight = headerHeight,
                        headerGap = headerGap,
                        headerFontSp = headerFontSp,
                        labelGap = labelGap,
                        labelFontSp = labelFontSp,
                        labelHeight = labelHeight,
                        allAppsByKey = allAppsByKey,
                        iconResolver = iconResolver,
                        settings = settings,
                        modifier = Modifier.weight(rightCols.toFloat())
                    )
                }
            } else {
                val shelf = rowShelves[0]
                val cols = if (shelf.items.size <= 5) shelf.items.size.coerceAtLeast(1) else 5
                MiniShelfCard(
                    shelf = shelf,
                    columns = cols,
                    cardRadius = cardRadius,
                    iconSize = iconSize,
                    padH = padH,
                    padTop = padTop,
                    padBottom = padBottom,
                    headerHeight = headerHeight,
                    headerGap = headerGap,
                    headerFontSp = headerFontSp,
                    labelGap = labelGap,
                    labelFontSp = labelFontSp,
                    labelHeight = labelHeight,
                    allAppsByKey = allAppsByKey,
                    iconResolver = iconResolver,
                    settings = settings,
                    modifier = Modifier.fillMaxWidth()
                )
            }
        }
    }
}

@Composable
private fun MiniShelfCard(
    shelf: MiniResolvedShelf,
    columns: Int,
    cardRadius: Dp,
    iconSize: Dp,
    padH: Dp,
    padTop: Dp,
    padBottom: Dp,
    headerHeight: Dp,
    headerGap: Dp,
    headerFontSp: Float,
    labelGap: Dp,
    labelFontSp: Float,
    labelHeight: Dp,
    allAppsByKey: Map<ComponentKey, AppEntry>,
    iconResolver: IconResolver,
    settings: LauncherSettings,
    modifier: Modifier = Modifier
) {
    val safeCols = columns.coerceIn(1, 5)
    val itemRows = remember(shelf.items, safeCols) { shelf.items.chunked(safeCols) }

    ObsidianGlassCard(
        shape = RoundedCornerShape(cardRadius),
        topColor = Color(0x881A1A20),
        bottomColor = Color(0x94101014),
        rimTop = Color(0x42FFFFFF),
        rimMid = Color(0x12FFFFFF),
        rimBottom = Color(0x28FFFFFF),
        borderWidth = 0.6.dp,
        modifier = modifier
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(start = padH, end = padH, top = padTop, bottom = padBottom)
        ) {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .heightIn(min = headerHeight)
                    .padding(horizontal = 2.dp),
                contentAlignment = Alignment.CenterStart
            ) {
                Text(
                    text = shelf.title,
                    color = Color(0x88FFFFFF),
                    fontSize = headerFontSp.sp,
                    fontWeight = FontWeight.SemiBold,
                    lineHeight = (headerFontSp * 1.25f).sp,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
            }
            Spacer(modifier = Modifier.height(headerGap))
            Column(verticalArrangement = Arrangement.spacedBy(5.dp)) {
                itemRows.forEach { rowItems ->
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceEvenly,
                        verticalAlignment = Alignment.Top
                    ) {
                        for (col in 0 until safeCols) {
                            val item = rowItems.getOrNull(col)
                            if (item == null) {
                                Spacer(modifier = Modifier.weight(1f))
                            } else {
                                androidx.compose.runtime.key(item.id) {
                                    val tileLabel = when (item) {
                                        is GridItem.AppShortcut -> item.label
                                        is GridItem.FolderItem -> item.title
                                        is GridItem.WidgetItem -> ""
                                    }
                                    Column(
                                        modifier = Modifier
                                            .weight(1f)
                                            .padding(horizontal = 1.dp),
                                        horizontalAlignment = Alignment.CenterHorizontally
                                    ) {
                                        when (item) {
                                            is GridItem.AppShortcut -> {
                                                val bitmap = rememberResolvedIcon(
                                                    key = item.appKey,
                                                    iconResolver = iconResolver,
                                                    settings = settings,
                                                    customIconUri = item.customIconUri,
                                                    sizePx = 192
                                                )
                                                AppIconImage(
                                                    bitmap = bitmap,
                                                    label = item.label,
                                                    size = iconSize,
                                                    cornerRadius = iconSize * 0.27f
                                                )
                                            }
                                            is GridItem.FolderItem -> {
                                                val isDense = item.appKeys.size > 4
                                                val gridDim = if (isDense) 3 else 2
                                                val innerSize = if (isDense) {
                                                    ((iconSize - 5.dp) / 3f).coerceAtLeast(3.dp)
                                                } else {
                                                    ((iconSize - 4.dp) / 2f).coerceAtLeast(4.dp)
                                                }
                                                ObsidianGlassCard(
                                                    shape = RoundedCornerShape(iconSize * 0.28f),
                                                    topColor = Color(0xB8202026),
                                                    bottomColor = Color(0xA8111115),
                                                    rimTop = Color(0x66FFFFFF),
                                                    rimMid = Color(0x1CFFFFFF),
                                                    rimBottom = Color(0x3CFFFFFF),
                                                    borderWidth = 0.5.dp,
                                                    contentAlignment = Alignment.Center,
                                                    modifier = Modifier.size(iconSize)
                                                ) {
                                                    FolderMiniGrid(
                                                        keys = item.appKeys.take(if (isDense) 9 else 4),
                                                        iconResolver = iconResolver,
                                                        settings = settings,
                                                        allAppsByKey = allAppsByKey,
                                                        miniSize = innerSize,
                                                        miniRadius = if (isDense) 1.2.dp else 1.8.dp,
                                                        cellGap = if (isDense) 0.8.dp else 1.2.dp,
                                                        innerPad = 1.6.dp,
                                                        iconSizePx = 48,
                                                        gridDim = gridDim
                                                    )
                                                }
                                            }
                                            is GridItem.WidgetItem -> Unit
                                        }
                                        if (settings.showHomeLabels && tileLabel.isNotEmpty()) {
                                            Spacer(modifier = Modifier.height(labelGap))
                                            Box(
                                                modifier = Modifier
                                                    .fillMaxWidth()
                                                    .heightIn(min = labelHeight),
                                                contentAlignment = Alignment.Center
                                            ) {
                                                Text(
                                                    text = tileLabel,
                                                    color = Color(0xCCFFFFFF),
                                                    fontSize = labelFontSp.sp,
                                                    lineHeight = (labelFontSp * 1.22f).sp,
                                                    fontWeight = FontWeight.Normal,
                                                    maxLines = 1,
                                                    overflow = TextOverflow.Ellipsis,
                                                    textAlign = TextAlign.Center
                                                )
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
}
