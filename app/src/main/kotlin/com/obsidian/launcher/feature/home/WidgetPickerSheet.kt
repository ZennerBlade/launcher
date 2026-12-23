package com.obsidian.launcher.feature.home

import android.appwidget.AppWidgetProviderInfo
import androidx.activity.compose.BackHandler
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.expandVertically
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.shrinkVertically
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.asPaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBars
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.obsidian.launcher.core.widgets.WidgetAppGroup
import com.obsidian.launcher.core.widgets.WidgetCatalogCache
import com.obsidian.launcher.core.widgets.WidgetProviderItem
import com.obsidian.launcher.ui.components.ObsidianCircleIconButton
import com.obsidian.launcher.ui.components.ObsidianGlassCard
import com.obsidian.launcher.ui.components.ObsidianPillChip
import com.obsidian.launcher.ui.components.ObsidianSearchPill
import com.obsidian.launcher.ui.components.opticalEdgeFade
import com.obsidian.launcher.ui.glass.GlassColors
import com.obsidian.launcher.ui.glass.LauncherIcons

/**
 * Full-screen edge-to-edge smoked-obsidian Widget Picker with async pre-warmed catalog,
 * collapsible app cards, and monochrome platinum span pills.
 */
@Composable
fun WidgetPickerSheet(
    onRequestAddWidget: (AppWidgetProviderInfo) -> Unit,
    onDismiss: () -> Unit,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    var groups by remember { mutableStateOf(WidgetCatalogCache.peekCachedGroups()) }
    LaunchedEffect(Unit) {
        groups = WidgetCatalogCache.getOrLoadGroups(context)
    }
    DisposableEffect(Unit) {
        onDispose { WidgetCatalogCache.evictPreviews() }
    }

    var query by remember { mutableStateOf("") }
    var expandedPackages by remember { mutableStateOf(emptySet<String>()) }

    val filteredGroups = remember(groups, query) {
        val loaded = groups ?: return@remember emptyList()
        val q = query.trim()
        if (q.isEmpty()) {
            loaded
        } else {
            loaded.mapNotNull { group ->
                val appMatches = group.appName.contains(q, ignoreCase = true) ||
                    group.packageName.contains(q, ignoreCase = true)
                if (appMatches) {
                    group
                } else {
                    val matchingWidgets = group.widgets.filter {
                        it.widgetLabel.contains(q, ignoreCase = true)
                    }
                    if (matchingWidgets.isEmpty()) null else group.copy(widgets = matchingWidgets)
                }
            }
        }
    }

    val totalWidgetCount = remember(filteredGroups) {
        filteredGroups.sumOf { it.widgets.size }
    }
    val statusBarTopDp = WindowInsets.statusBars.asPaddingValues().calculateTopPadding()
    val navBarBottomDp = WindowInsets.navigationBars.asPaddingValues().calculateBottomPadding()

    BackHandler { onDismiss() }

    Box(
        modifier = modifier
            .fillMaxSize()
            .background(
                Brush.verticalGradient(
                    0.00f to Color(0xEB0A0A0D),
                    0.50f to Color(0xDE0D0D11),
                    1.00f to Color(0xF008080A)
                )
            )
            .clickable(
                interactionSource = remember { MutableInteractionSource() },
                indication = null,
                onClick = {}
            )
    ) {
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .imePadding()
                .opticalEdgeFade(
                    topZeroDp = statusBarTopDp + 104.dp,
                    topFullDp = statusBarTopDp + 130.dp,
                    bottomFullInsetDp = navBarBottomDp + 34.dp,
                    bottomZeroInsetDp = navBarBottomDp + 6.dp
                ),
            contentPadding = PaddingValues(
                top = statusBarTopDp + 134.dp,
                bottom = navBarBottomDp + 28.dp,
                start = 16.dp,
                end = 16.dp
            ),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            if (groups == null) {
                items(count = 6, key = { "widget_skeleton_$it" }) {
                    WidgetPickerSkeletonRow()
                }
            } else if (filteredGroups.isEmpty()) {
                item(key = "widget_empty") {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(vertical = 84.dp),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        Icon(
                            imageVector = LauncherIcons.WidgetsGrid,
                            contentDescription = null,
                            tint = Color(0x66FFFFFF),
                            modifier = Modifier.size(28.dp)
                        )
                        Text(
                            text = "No matching widgets",
                            color = GlassColors.TextSecondary,
                            fontSize = 14.sp,
                            fontWeight = FontWeight.Medium
                        )
                    }
                }
            } else {
                items(
                    items = filteredGroups,
                    key = { it.packageName }
                ) { group ->
                    val isExpanded = query.isNotBlank() || group.packageName in expandedPackages
                    WidgetAppAccordionCard(
                        group = group,
                        isExpanded = isExpanded,
                        onToggleExpand = {
                            if (query.isBlank()) {
                                expandedPackages = if (group.packageName in expandedPackages) {
                                    expandedPackages - group.packageName
                                } else {
                                    expandedPackages + group.packageName
                                }
                            }
                        },
                        onSelectWidget = { widget ->
                            onRequestAddWidget(widget.providerInfo)
                            onDismiss()
                        }
                    )
                }
            }
        }

        Column(
            modifier = Modifier
                .align(Alignment.TopCenter)
                .fillMaxWidth()
                .background(
                    Brush.verticalGradient(
                        0.00f to Color(0xDE0A0A0D),
                        0.72f to Color(0xAD0A0A0D),
                        1.00f to Color.Transparent
                    )
                )
                .statusBarsPadding()
                .padding(start = 18.dp, end = 14.dp, top = 8.dp, bottom = 12.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Column(modifier = Modifier.padding(start = 4.dp)) {
                    Text(
                        text = "Widgets",
                        color = GlassColors.TextPrimary,
                        fontSize = 21.sp,
                        fontWeight = FontWeight.SemiBold,
                        letterSpacing = (-0.35).sp
                    )
                    Spacer(modifier = Modifier.height(2.dp))
                    Text(
                        text = if (groups == null) {
                            "Loading widgets\u2026"
                        } else {
                            "$totalWidgetCount ${if (totalWidgetCount == 1) "widget" else "widgets"} \u00B7 ${filteredGroups.size} ${if (filteredGroups.size == 1) "app" else "apps"}"
                        },
                        color = Color(0x78FFFFFF),
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Medium,
                        style = TextStyle(fontFeatureSettings = "tnum")
                    )
                }

                ObsidianCircleIconButton(
                    contentDescription = "Close",
                    icon = LauncherIcons.Close,
                    visualSize = 40.dp,
                    iconSize = 19.dp,
                    onClick = onDismiss
                )
            }

            Spacer(modifier = Modifier.height(10.dp))

            ObsidianSearchPill(
                query = query,
                placeholder = "Search apps or widgets\u2026",
                onQueryChange = { query = it },
                height = 46.dp,
                modifier = Modifier.fillMaxWidth()
            )
        }
    }
}

@Composable
private fun WidgetPickerSkeletonRow() {
    val pulse = rememberInfiniteTransition(label = "widgetSkeletonPulse")
    val alpha by pulse.animateFloat(
        initialValue = 0.45f,
        targetValue = 0.85f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 850),
            repeatMode = RepeatMode.Reverse
        ),
        label = "widgetSkeletonAlpha"
    )
    ObsidianGlassCard(
        shape = RoundedCornerShape(22.dp),
        topColor = Color(0x8C141419),
        bottomColor = Color(0x8C141419),
        rimTop = Color(0x26FFFFFF),
        rimMid = Color(0x14FFFFFF),
        rimBottom = Color(0x26FFFFFF),
        modifier = Modifier
            .fillMaxWidth()
            .height(64.dp)
            .graphicsLayer { this.alpha = alpha }
    ) {
        Row(
            modifier = Modifier
                .fillMaxSize()
                .padding(horizontal = 14.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Box(
                modifier = Modifier
                    .size(38.dp)
                    .clip(RoundedCornerShape(10.dp))
                    .background(Color(0x1CFFFFFF))
            )
            Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Box(
                    modifier = Modifier
                        .width(136.dp)
                        .height(12.dp)
                        .clip(RoundedCornerShape(999.dp))
                        .background(Color(0x22FFFFFF))
                )
                Box(
                    modifier = Modifier
                        .width(74.dp)
                        .height(9.dp)
                        .clip(RoundedCornerShape(999.dp))
                        .background(Color(0x14FFFFFF))
                )
            }
        }
    }
}

@Composable
private fun WidgetAppAccordionCard(
    group: WidgetAppGroup,
    isExpanded: Boolean,
    onToggleExpand: () -> Unit,
    onSelectWidget: (WidgetProviderItem) -> Unit
) {
    val context = LocalContext.current
    val chevronRotation by animateFloatAsState(
        targetValue = if (isExpanded) 180f else 0f,
        animationSpec = spring(dampingRatio = 0.8f, stiffness = 560f),
        label = "widgetChevronRotation"
    )
    val appIconBitmap by produceState<ImageBitmap?>(
        initialValue = WidgetCatalogCache.peekAppIcon(group.packageName),
        key1 = group.packageName
    ) {
        if (value == null) {
            value = WidgetCatalogCache.loadAppIcon(context, group.packageName)
        }
    }

    ObsidianGlassCard(
        shape = RoundedCornerShape(22.dp),
        topColor = Color(0xA619191E),
        bottomColor = Color(0x8C111115),
        rimTop = if (isExpanded) Color(0x59FFFFFF) else Color(0x3BFFFFFF),
        rimMid = if (isExpanded) Color(0x1AFFFFFF) else Color(0x0FFFFFFF),
        rimBottom = if (isExpanded) Color(0x3DFFFFFF) else Color(0x26FFFFFF),
        modifier = Modifier.fillMaxWidth()
    ) {
        Column(modifier = Modifier.fillMaxWidth()) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .heightIn(min = 64.dp)
                    .clickable(
                        interactionSource = remember { MutableInteractionSource() },
                        indication = null,
                        onClick = onToggleExpand
                    )
                    .padding(horizontal = 14.dp, vertical = 12.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                if (appIconBitmap != null) {
                    Image(
                        bitmap = appIconBitmap!!,
                        contentDescription = group.appName,
                        modifier = Modifier
                            .size(38.dp)
                            .clip(RoundedCornerShape(10.dp))
                    )
                } else {
                    Box(
                        modifier = Modifier
                            .size(38.dp)
                            .clip(RoundedCornerShape(10.dp))
                            .background(Color(0x18FFFFFF))
                    )
                }

                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = group.appName,
                        color = GlassColors.TextPrimary,
                        fontSize = 15.sp,
                        fontWeight = FontWeight.SemiBold,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                    Spacer(modifier = Modifier.height(2.dp))
                    Text(
                        text = "${group.widgets.size} ${if (group.widgets.size == 1) "widget" else "widgets"}",
                        color = Color(0x80FFFFFF),
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Medium,
                        style = TextStyle(fontFeatureSettings = "tnum")
                    )
                }

                Icon(
                    imageVector = LauncherIcons.ChevronDown,
                    contentDescription = if (isExpanded) "Collapse" else "Expand",
                    tint = if (isExpanded) Color(0xFFF4F4F5) else Color(0x99F4F4F5),
                    modifier = Modifier
                        .size(18.dp)
                        .graphicsLayer { rotationZ = chevronRotation }
                )
            }

            AnimatedVisibility(
                visible = isExpanded,
                enter = expandVertically(spring(dampingRatio = 0.86f, stiffness = 460f)) +
                    fadeIn(tween(160)),
                exit = shrinkVertically(spring(dampingRatio = 0.9f, stiffness = 540f)) +
                    fadeOut(tween(120))
            ) {
                LazyRow(
                    modifier = Modifier.fillMaxWidth(),
                    contentPadding = PaddingValues(start = 12.dp, end = 12.dp, bottom = 12.dp),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    items(
                        items = group.widgets,
                        key = { it.providerKey }
                    ) { widget ->
                        WidgetPreviewTile(
                            item = widget,
                            fallbackAppIcon = appIconBitmap,
                            onClick = { onSelectWidget(widget) }
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun WidgetPreviewTile(
    item: WidgetProviderItem,
    fallbackAppIcon: ImageBitmap?,
    onClick: () -> Unit
) {
    val context = LocalContext.current
    val haptic = LocalHapticFeedback.current
    val interactionSource = remember { MutableInteractionSource() }
    val isPressed by interactionSource.collectIsPressedAsState()
    val scale by animateFloatAsState(
        targetValue = if (isPressed) 0.96f else 1f,
        animationSpec = spring(dampingRatio = 0.78f, stiffness = 620f),
        label = "widgetTileScale"
    )
    val tileWidth = if (item.cols <= 2) 156.dp else 216.dp
    val previewBitmap by produceState<ImageBitmap?>(
        initialValue = WidgetCatalogCache.peekWidgetPreview(item.providerKey),
        key1 = item.providerKey
    ) {
        if (value == null) {
            value = WidgetCatalogCache.loadWidgetPreview(context, item.providerInfo, item.providerKey)
        }
    }
    val displayBitmap = previewBitmap ?: fallbackAppIcon

    ObsidianGlassCard(
        shape = RoundedCornerShape(16.dp),
        topColor = Color(0x88141419),
        bottomColor = Color(0x88141419),
        rimTop = Color(0x2BFFFFFF),
        rimMid = Color(0x0EFFFFFF),
        rimBottom = Color(0x1FFFFFFF),
        borderWidth = 0.75.dp,
        modifier = Modifier
            .width(tileWidth)
            .height(138.dp)
            .graphicsLayer {
                scaleX = scale
                scaleY = scale
            }
            .clickable(
                interactionSource = interactionSource,
                indication = null,
                role = Role.Button,
                onClickLabel = "Add ${item.widgetLabel}",
                onClick = {
                    haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                    onClick()
                }
            )
    ) {
        Column(modifier = Modifier.fillMaxSize()) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(start = 11.dp, end = 9.dp, top = 9.dp, bottom = 4.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                Text(
                    text = item.widgetLabel,
                    color = GlassColors.TextPrimary,
                    fontSize = 13.sp,
                    fontWeight = FontWeight.Medium,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                    modifier = Modifier.weight(1f)
                )
                ObsidianPillChip(label = item.spanText)
                Icon(
                    imageVector = LauncherIcons.Add,
                    contentDescription = "Add widget",
                    tint = Color(0xCCF4F4F5),
                    modifier = Modifier.size(14.dp)
                )
            }

            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .weight(1f)
                    .padding(start = 10.dp, end = 10.dp, bottom = 10.dp),
                contentAlignment = Alignment.Center
            ) {
                if (displayBitmap != null) {
                    Image(
                        bitmap = displayBitmap,
                        contentDescription = item.widgetLabel,
                        contentScale = ContentScale.Fit,
                        modifier = Modifier.fillMaxSize()
                    )
                } else {
                    Icon(
                        imageVector = LauncherIcons.WidgetsGrid,
                        contentDescription = null,
                        tint = Color(0x4DFFFFFF),
                        modifier = Modifier.size(26.dp)
                    )
                }
            }
        }
    }
}
