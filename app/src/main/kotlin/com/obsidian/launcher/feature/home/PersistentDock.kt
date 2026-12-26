package com.obsidian.launcher.feature.home

import android.graphics.Rect as AndroidRect
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.pager.PagerState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.layout.boundsInRoot
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.platform.LocalViewConfiguration
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.dp
import android.view.HapticFeedbackConstants
import com.obsidian.launcher.core.icons.IconResolver
import com.obsidian.launcher.core.model.AppEntry
import com.obsidian.launcher.core.model.ComponentKey
import com.obsidian.launcher.core.model.DockEntry
import com.obsidian.launcher.core.model.LauncherSettings
import com.obsidian.launcher.core.model.WorkspacePage
import com.obsidian.launcher.core.shortcuts.AppShortcutRepository
import com.obsidian.launcher.ui.components.AppIconImage
import com.obsidian.launcher.ui.components.BadgeStyle
import com.obsidian.launcher.ui.components.BadgedAppIcon
import com.obsidian.launcher.ui.components.ObsidianGlassCard
import com.obsidian.launcher.ui.components.RectHolder
import com.obsidian.launcher.ui.components.rememberResolvedIcon
import com.obsidian.launcher.ui.components.rememberResolvedShortcutIcon
import com.obsidian.launcher.ui.components.toAndroidRect
import com.obsidian.launcher.ui.components.thickMoldedGlass
import com.obsidian.launcher.ui.glass.GlassColors
import com.obsidian.launcher.ui.glass.LauncherIcons
import com.obsidian.launcher.ui.theme.LocalLauncherTheme
import kotlinx.coroutines.delay
import kotlin.math.abs
import kotlin.math.sign

/**
 * Draw-phase floating indicator pill above Dock.
 * For the 3-zone spatial home (`-1` Hub, `0` Home, `+1` Shelves), renders a sleek monochrome
 * compass pill with a continuous sliding frosted-platinum capsule behind the active glyph.
 * Gracefully falls back to capsule dots if additional pages are added.
 */
@Composable
fun PageIndicatorPill(
    pages: List<WorkspacePage>,
    pagerState: PagerState,
    defaultHomePageId: Int,
    onJumpToPageIndex: (Int) -> Unit,
    onOpenLeftSidebar: (() -> Unit)? = null,
    modifier: Modifier = Modifier
) {
    if (pages.isEmpty()) return

    var isActive by remember { mutableStateOf(true) }
    LaunchedEffect(pagerState.currentPage, pagerState.isScrollInProgress) {
        isActive = true
        if (!pagerState.isScrollInProgress) {
            delay(1600L)
            isActive = false
        }
    }

    val pillAlphaState = animateFloatAsState(
        targetValue = if (isActive || pagerState.isScrollInProgress) 1f else 0.55f,
        animationSpec = tween(durationMillis = 320),
        label = "indicatorIdleAlpha"
    )
    val density = LocalDensity.current
    val view = LocalView.current
    val theme = LocalLauncherTheme.current
    val surfaces = theme.surfaces
    val palette = theme.palette
    val pillShape = RoundedCornerShape(999.dp)

    val slotPitchPx = with(density) { 18.dp.toPx() }
    val smallDotPx = with(density) { 5.dp.toPx() }
    val activeDotPx = with(density) { 15.dp.toPx() }
    val dotHeightPx = with(density) { 5.dp.toPx() }
    val trackPadPx = with(density) { 2.dp.toPx() }

    Box(
        modifier = modifier
            .graphicsLayer { alpha = pillAlphaState.value }
            .height(28.dp)
            .then(
                if (surfaces.useThickMoldedGlass) {
                    Modifier
                        .thickMoldedGlass(
                            cornerRadius = 14.dp,
                            frostLevel = surfaces.glassFrostLevel,
                            isLight = surfaces.isLightGlass,
                            subtle = true,
                            useBackdropRefraction = true
                        )
                        .clip(pillShape)
                } else {
                    Modifier
                        .clip(pillShape)
                        .background(surfaces.indicatorBg)
                        .border(0.8.dp, surfaces.indicatorBorder, pillShape)
                }
            ),
        contentAlignment = Alignment.Center
    ) {
        Row(
            modifier = Modifier.padding(horizontal = 10.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            if (onOpenLeftSidebar != null) {
                val sidebarInteraction = remember { MutableInteractionSource() }
                Box(
                    modifier = Modifier
                        .width(24.dp)
                        .height(28.dp)
                        .clickable(
                            interactionSource = sidebarInteraction,
                            indication = null,
                            role = Role.Button,
                            onClickLabel = "Open Widget Hub",
                            onClick = {
                                view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
                                onOpenLeftSidebar()
                            }
                        ),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(
                        imageVector = LauncherIcons.WidgetsGrid,
                        contentDescription = "Open Widget Hub",
                        tint = surfaces.indicatorSidebarTint,
                        modifier = Modifier.size(12.5.dp)
                    )
                }
                Spacer(modifier = Modifier.width(4.dp))
                Box(
                    modifier = Modifier
                        .width(0.75.dp)
                        .height(10.dp)
                        .background(surfaces.indicatorBorder)
                )
                Spacer(modifier = Modifier.width(4.dp))
            }

            Box(contentAlignment = Alignment.Center) {
                Canvas(
                    modifier = Modifier
                        .width((18 * pages.size + 4).dp)
                        .height(28.dp)
                ) {
                    val continuousPage = pagerState.currentPage + pagerState.currentPageOffsetFraction
                    val centerY = size.height * 0.5f
                    val corner = CornerRadius(dotHeightPx * 0.5f, dotHeightPx * 0.5f)
                    pages.forEachIndexed { idx, page ->
                        if (page.pageId != defaultHomePageId) {
                            val proximity = (1f - abs(continuousPage - idx)).coerceIn(0f, 1f)
                            val w = smallDotPx + (activeDotPx - smallDotPx) * proximity
                            val cx = trackPadPx + (idx + 0.5f) * slotPitchPx
                            drawRoundRect(
                                color = lerp(surfaces.indicatorInactiveDot, palette.accent, proximity),
                                topLeft = Offset(cx - w * 0.5f, centerY - dotHeightPx * 0.5f),
                                size = Size(w, dotHeightPx),
                                cornerRadius = corner
                            )
                        }
                    }
                }

                Row(
                    modifier = Modifier.padding(horizontal = 2.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    pages.forEachIndexed { idx, page ->
                        val interactionSource = remember { MutableInteractionSource() }
                        Box(
                            modifier = Modifier
                                .width(18.dp)
                                .height(28.dp)
                                .clickable(
                                    interactionSource = interactionSource,
                                    indication = null,
                                    role = Role.Tab,
                                    onClickLabel = "Go to page ${idx + 1}",
                                    onClick = { onJumpToPageIndex(idx) }
                                ),
                            contentAlignment = Alignment.Center
                        ) {
                            if (page.pageId == defaultHomePageId) {
                                Icon(
                                    imageVector = LauncherIcons.HomeGlyph,
                                    contentDescription = "Main Home Page",
                                    tint = if (surfaces.isLightGlass) Color(0xFF18181B) else palette.textPrimary,
                                    modifier = Modifier
                                        .size(13.dp)
                                        .graphicsLayer {
                                            val proximity = (1f - abs(
                                                (pagerState.currentPage + pagerState.currentPageOffsetFraction) - idx
                                            )).coerceIn(0f, 1f)
                                            val s = 0.88f + 0.16f * proximity
                                            scaleX = s
                                            scaleY = s
                                            alpha = 0.52f + 0.48f * proximity
                                        }
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}

/**
 * Bottom-pinned frosted glass Dock hosting [dockItems] and optional Drawer button ([LauncherIcons.AppsGrid]).
 */
@Composable
fun PersistentDock(
    dockItems: List<DockEntry>,
    settings: LauncherSettings,
    iconResolver: IconResolver,
    showDrawerButton: Boolean,
    appShortcutRepository: AppShortcutRepository? = null,
    allAppsByKey: Map<ComponentKey, AppEntry> = emptyMap(),
    unreadCounts: Map<String, Int> = emptyMap(),
    draggedSlotIndex: Int? = null,
    draggedVisualIndex: Int = -1,
    hoverDropSlotIndex: Int? = null,
    showAppendDropSlot: Boolean = false,
    dragPointerRootProvider: () -> Offset = { Offset.Zero },
    onDockRowMeasured: (Rect) -> Unit = {},
    onOpenDrawer: () -> Unit,
    onLaunchDockItem: (DockEntry, AndroidRect?) -> Unit,
    onLongPressDockItem: (DockEntry, Rect) -> Unit,
    onStartDockDrag: (DockEntry, Offset) -> Unit = { _, _ -> },
    onDockDragMove: (Offset, Float) -> Unit = { _, _ -> },
    onDockDragEnd: () -> Unit = {},
    onDockDragCancel: () -> Unit = onDockDragEnd,
    modifier: Modifier = Modifier
) {
    val density = LocalDensity.current
    val haptic = LocalHapticFeedback.current
    val viewConfig = LocalViewConfiguration.current
    val theme = LocalLauncherTheme.current
    val surfaces = theme.surfaces
    val palette = theme.palette
    val iconSize = (50.dp * settings.iconScale).coerceIn(38.dp, 58.dp)
    val dockShiftSpring = remember { spring<Float>(dampingRatio = 0.72f, stiffness = 420f) }
    val slotStepPx = with(density) { 64.dp.toPx() }

    val dockContent: @Composable androidx.compose.foundation.layout.BoxScope.() -> Unit = {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(80.dp)
                .padding(horizontal = 14.dp, vertical = 11.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxHeight()
                    .onGloballyPositioned { onDockRowMeasured(it.boundsInRoot()) },
                horizontalArrangement = Arrangement.SpaceEvenly,
                verticalAlignment = Alignment.CenterVertically
            ) {
                dockItems.forEachIndexed { visualIdx, entry ->
                    key(entry.slotIndex, entry.appKey.toStorageString()) {
                        val boundsHolder = remember { RectHolder() }
                        var isPressed by remember { mutableStateOf(false) }
                        val isDragged = draggedSlotIndex == entry.slotIndex
                        val isReorderingDock = draggedVisualIndex >= 0 && hoverDropSlotIndex != null && !isDragged
                        val isExternalHover = draggedVisualIndex < 0 && hoverDropSlotIndex != null && !isDragged
                        val dockHasRoom = dockItems.size < settings.dockCount
                        val clampedTarget = if (isReorderingDock && dockItems.isNotEmpty()) {
                            hoverDropSlotIndex.coerceIn(0, dockItems.lastIndex)
                        } else -1
                        val dockNewIdx = if (isReorderingDock) {
                            when {
                                visualIdx < draggedVisualIndex && visualIdx >= clampedTarget -> visualIdx + 1
                                visualIdx > draggedVisualIndex && visualIdx <= clampedTarget -> visualIdx - 1
                                else -> visualIdx
                            }
                        } else visualIdx
                        val targetTx = when {
                            isReorderingDock -> (dockNewIdx - visualIdx) * slotStepPx
                            isExternalHover && dockHasRoom -> {
                                if (visualIdx >= hoverDropSlotIndex) slotStepPx * 0.34f else -slotStepPx * 0.24f
                            }
                            isExternalHover && !dockHasRoom -> {
                                when {
                                    visualIdx == hoverDropSlotIndex - 1 -> -slotStepPx * 0.18f
                                    visualIdx == hoverDropSlotIndex + 1 -> slotStepPx * 0.18f
                                    else -> 0f
                                }
                            }
                            else -> 0f
                        }
                        val animTx by animateFloatAsState(targetTx, dockShiftSpring, label = "dockShiftX")
                        val isDropTarget = isExternalHover && !dockHasRoom && hoverDropSlotIndex == visualIdx
                        val scaleState = animateFloatAsState(
                            targetValue = if (isDropTarget) 0.90f else if (isPressed) 0.90f else 1f,
                            animationSpec = spring(dampingRatio = Spring.DampingRatioMediumBouncy),
                            label = "dockPress"
                        )
                        val bitmap = rememberResolvedShortcutIcon(
                            key = entry.appKey,
                            shortcutId = entry.shortcutId,
                            label = entry.label,
                            iconResolver = iconResolver,
                            appShortcutRepository = appShortcutRepository,
                            allAppsByKey = allAppsByKey,
                            settings = settings
                        )
                        val badgeStyle = BadgeStyle.fromId(settings.badgeStyle)
                        val badgeCount = if (entry.shortcutId == null) (unreadCounts[entry.appKey.packageName] ?: 0) else 0

                        Box(
                            modifier = Modifier
                                .size(56.dp)
                                .onGloballyPositioned { boundsHolder.rect = it.boundsInRoot() }
                                .graphicsLayer {
                                    val baseScale = scaleState.value
                                    if (!isReorderingDock && !isExternalHover) {
                                        translationX = 0f
                                        scaleX = baseScale
                                        scaleY = baseScale
                                        rotationZ = 0f
                                        return@graphicsLayer
                                    }
                                    val flightRaw = (targetTx - animTx) / slotStepPx.coerceAtLeast(1f)
                                    val flightMag = abs(flightRaw).coerceIn(0f, 1f)
                                    val flightDir = sign(flightRaw)
                                    var approachDir = 0f
                                    var approachVal = 0f
                                    val ptr = dragPointerRootProvider()
                                    val restRect = boundsHolder.rect
                                    val curCx = restRect.center.x + animTx
                                    val curCy = restRect.center.y
                                    val range = slotStepPx * 1.25f
                                    if (restRect != Rect.Zero && ptr != Offset.Zero && abs(ptr.y - curCy) <= slotStepPx * 1.15f) {
                                        val effectiveTarget = if (isReorderingDock) clampedTarget else hoverDropSlotIndex
                                        val effectiveIdx = if (isReorderingDock) dockNewIdx else visualIdx
                                        if (effectiveIdx < effectiveTarget) {
                                            val dx = ptr.x - curCx
                                            if (dx in 0f..range) {
                                                val t = (1f - dx / range).coerceIn(0f, 1f)
                                                val smooth = t * t * (3f - 2f * t)
                                                val w = if (effectiveIdx == effectiveTarget - 1) 1f else 0.28f
                                                approachDir = 1f
                                                approachVal = smooth * w
                                            }
                                        } else if (effectiveIdx >= effectiveTarget && !isReorderingDock && dockHasRoom) {
                                            val dx = curCx - ptr.x
                                            if (dx in 0f..range) {
                                                val t = (1f - dx / range).coerceIn(0f, 1f)
                                                val smooth = t * t * (3f - 2f * t)
                                                val w = if (effectiveIdx == effectiveTarget) 1f else 0.28f
                                                approachDir = -1f
                                                approachVal = smooth * w
                                            }
                                        } else if (effectiveIdx > effectiveTarget) {
                                            val dx = curCx - ptr.x
                                            if (dx in 0f..range) {
                                                val t = (1f - dx / range).coerceIn(0f, 1f)
                                                val smooth = t * t * (3f - 2f * t)
                                                val w = if (effectiveIdx == effectiveTarget + 1) 1f else 0.28f
                                                approachDir = -1f
                                                approachVal = smooth * w
                                            }
                                        }
                                    }
                                    val combinedDir = if (flightMag > 0.05f) flightDir else approachDir
                                    val combinedMag = maxOf(approachVal, flightMag)
                                    val leadTx = if (flightMag > 0.05f) {
                                        flightDir * flightMag * slotStepPx * 0.26f
                                    } else {
                                        approachDir * approachVal * slotStepPx * 0.26f
                                    }
                                    translationX = animTx + leadTx
                                    scaleX = baseScale * (1f + 0.24f * combinedMag)
                                    scaleY = baseScale * (1f - 0.12f * combinedMag)
                                    rotationZ = combinedDir * 4.5f * combinedMag
                                    transformOrigin = TransformOrigin(
                                        when {
                                            combinedDir > 0.05f -> 0.08f
                                            combinedDir < -0.05f -> 0.92f
                                            else -> 0.5f
                                        },
                                        0.5f
                                    )
                                }
                                .then(
                                    if (isDropTarget || (isDragged && hoverDropSlotIndex == visualIdx)) {
                                        Modifier
                                            .clip(RoundedCornerShape(16.dp))
                                            .background(Color(0x24F2F2F5))
                                            .border(1.dp, Color(0x58FFFFFF), RoundedCornerShape(16.dp))
                                    } else {
                                        Modifier
                                    }
                                )
                                .homeTilePointerGesture(
                                    enabled = !isDragged,
                                    touchSlop = viewConfig.touchSlop,
                                    getBounds = { boundsHolder.rect },
                                    onPressChanged = { isPressed = it },
                                    onTap = { onLaunchDockItem(entry, boundsHolder.rect.toAndroidRect()) },
                                    onLongPressHold = {
                                        haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                                        onLongPressDockItem(entry, boundsHolder.rect)
                                    },
                                    onStartDrag = { rootPos -> onStartDockDrag(entry, rootPos) },
                                    onDragMove = onDockDragMove,
                                    onDragEnd = onDockDragEnd,
                                    onDragCancel = onDockDragCancel
                                ),
                            contentAlignment = Alignment.Center
                        ) {
                            if (!isDragged) {
                                BadgedAppIcon(
                                    bitmap = bitmap,
                                    label = entry.label,
                                    packageName = entry.appKey.packageName,
                                    size = iconSize,
                                    badgeCount = badgeCount,
                                    badgeStyle = badgeStyle
                                )
                            }
                        }
                    }
                }

                if (showAppendDropSlot) {
                    Box(
                        modifier = Modifier
                            .size(56.dp)
                            .clip(RoundedCornerShape(16.dp))
                            .background(Color(0x24F2F2F5))
                            .border(1.dp, Color(0x58FFFFFF), RoundedCornerShape(16.dp))
                    )
                }
            }

            if (showDrawerButton) {
                Spacer(modifier = Modifier.width(6.dp))
                val interactionSource = remember { MutableInteractionSource() }
                val isPressed by interactionSource.collectIsPressedAsState()
                val scaleState = animateFloatAsState(
                    targetValue = if (isPressed) 0.91f else 1f,
                    animationSpec = spring(dampingRatio = Spring.DampingRatioMediumBouncy),
                    label = "drawerBtnPress"
                )
                Box(
                    modifier = Modifier
                        .size(iconSize)
                        .graphicsLayer {
                            val s = scaleState.value
                            scaleX = s
                            scaleY = s
                        }
                        .clip(RoundedCornerShape(14.dp))
                        .background(surfaces.dockDrawerBtnBg)
                        .clickable(
                            interactionSource = interactionSource,
                            indication = null,
                            role = Role.Button,
                            onClickLabel = "Open App Drawer",
                            onClick = onOpenDrawer
                        ),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(
                        imageVector = LauncherIcons.AppsGrid,
                        contentDescription = "Open App Drawer",
                        tint = palette.textPrimary,
                        modifier = Modifier.size(24.dp)
                    )
                }
            }
        }
    }

    val dockShape = RoundedCornerShape(surfaces.dockCornerRadius)
    if (surfaces.useThickMoldedGlass) {
        Box(
            modifier = modifier
                .thickMoldedGlass(
                    cornerRadius = surfaces.dockCornerRadius,
                    frostLevel = surfaces.glassFrostLevel,
                    isLight = surfaces.isLightGlass,
                    subtle = false,
                    useBackdropRefraction = true
                )
                .clip(dockShape),
            content = dockContent
        )
    } else if (surfaces.usePixelChrome && surfaces.pixelChromeStyle == "rpg") {
        Box(
            modifier = modifier
                .clip(dockShape)
                .background(surfaces.dockTopColor)
                .border(width = 1.6.dp, color = Color(0xFFDCE4FA), shape = dockShape)
                .border(width = 3.2.dp, color = Color(0xFF090C18), shape = dockShape)
                .border(width = 4.2.dp, color = Color(0xFF566494), shape = dockShape),
            content = dockContent
        )
    } else {
        ObsidianGlassCard(
            shape = dockShape,
            topColor = surfaces.dockTopColor,
            bottomColor = surfaces.dockBottomColor,
            rimTop = surfaces.dockRimTop,
            rimMid = surfaces.dockRimMid,
            rimBottom = surfaces.dockRimBottom,
            borderWidth = surfaces.dockBorderWidth,
            modifier = modifier,
            content = dockContent
        )
    }
}
