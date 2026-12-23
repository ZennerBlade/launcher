package com.obsidian.launcher.feature.shelves

import androidx.activity.compose.BackHandler
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.spring
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.text.TextRange
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.TextFieldValue
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.util.lerp
import com.obsidian.launcher.core.icons.IconResolver
import com.obsidian.launcher.core.model.AppEntry
import com.obsidian.launcher.core.model.ComponentKey
import com.obsidian.launcher.core.model.LauncherSettings
import com.obsidian.launcher.core.model.ShelfGroup
import com.obsidian.launcher.ui.components.AppIconImage
import com.obsidian.launcher.ui.components.ObsidianCircleIconButton
import com.obsidian.launcher.ui.components.ObsidianGlassCard
import com.obsidian.launcher.ui.components.rememberResolvedIcon
import com.obsidian.launcher.ui.glass.GlassColors
import com.obsidian.launcher.ui.glass.LauncherIcons

sealed interface ShelfEditorMode {
    data class Create(val initialApps: List<AppEntry> = emptyList()) : ShelfEditorMode
    data class AddApps(val shelf: ShelfGroup, val existingKeys: Set<ComponentKey> = emptySet()) : ShelfEditorMode
    data class Rename(val shelf: ShelfGroup) : ShelfEditorMode
}

@Composable
fun ShelfEditorSheet(
    mode: ShelfEditorMode,
    allApps: List<AppEntry>,
    placedKeys: Set<ComponentKey>,
    settings: LauncherSettings,
    iconResolver: IconResolver,
    onDismiss: () -> Unit,
    onCreateShelf: (title: String, pageId: Int, apps: List<AppEntry>) -> Unit,
    onAddAppsToShelf: (shelfId: Long, apps: List<AppEntry>) -> Unit,
    onRenameShelf: (shelfId: Long, newTitle: String) -> Unit,
    modifier: Modifier = Modifier
) {
    val enterAnim = remember { Animatable(0f) }
    LaunchedEffect(Unit) {
        enterAnim.animateTo(1f, spring(dampingRatio = 0.86f, stiffness = 480f))
    }

    BackHandler(onBack = onDismiss)

    when (mode) {
        is ShelfEditorMode.Rename -> {
            RenameShelfModal(
                shelf = mode.shelf,
                enterProgress = { enterAnim.value },
                onDismiss = onDismiss,
                onSave = { newTitle ->
                    onRenameShelf(mode.shelf.id, newTitle)
                    onDismiss()
                },
                modifier = modifier
            )
        }

        is ShelfEditorMode.Create,
        is ShelfEditorMode.AddApps -> {
            val isCreate = mode is ShelfEditorMode.Create
            val existingKeys = (mode as? ShelfEditorMode.AddApps)?.existingKeys ?: emptySet()
            var titleField by remember(mode) {
                mutableStateOf(TextFieldValue("", selection = TextRange(0)))
            }
            var targetPageId by remember(mode) { mutableIntStateOf(1) }
            var showAllApps by remember(mode) { mutableStateOf(false) }
            var searchQuery by remember(mode) { mutableStateOf("") }
            val selectedKeys = remember(mode) {
                mutableStateListOf<ComponentKey>().apply {
                    if (mode is ShelfEditorMode.Create) {
                        addAll(mode.initialApps.map { it.key })
                    }
                }
            }
            val appsByKey = remember(allApps) { allApps.associateBy { it.key } }

            val selectedSnapshot = selectedKeys.toSet()
            val filteredApps = remember(allApps, placedKeys, existingKeys, showAllApps, searchQuery, selectedSnapshot) {
                val base = if (showAllApps) {
                    allApps
                } else {
                    allApps.filter { it.key !in placedKeys || it.key in selectedSnapshot }
                }
                val q = searchQuery.trim()
                val withoutExisting = if (existingKeys.isEmpty()) base else base.filter { it.key !in existingKeys }
                if (q.isEmpty()) {
                    withoutExisting
                } else {
                    withoutExisting.filter { it.label.contains(q, ignoreCase = true) }
                }
            }

            Box(
                modifier = modifier
                    .fillMaxSize()
                    .background(Color(0xD8070709))
                    .clickable(
                        interactionSource = remember { MutableInteractionSource() },
                        indication = null,
                        onClick = {}
                    )
                    .graphicsLayer {
                        val p = enterAnim.value.coerceIn(0f, 1f)
                        alpha = p
                        translationY = (1f - p) * 32f
                    }
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxSize()
                        .statusBarsPadding()
                        .navigationBarsPadding()
                        .imePadding()
                        .padding(horizontal = 16.dp)
                ) {
                    Spacer(modifier = Modifier.height(10.dp))

                    // Top bar
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(
                            text = if (isCreate) "New Shelf" else "Add to ${(mode as ShelfEditorMode.AddApps).shelf.title}",
                            color = GlassColors.TextPrimary,
                            fontSize = 22.sp,
                            fontWeight = FontWeight.SemiBold,
                            letterSpacing = (-0.35).sp,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis,
                            modifier = Modifier.weight(1f)
                        )
                        Spacer(modifier = Modifier.width(12.dp))
                        ObsidianCircleIconButton(
                            icon = LauncherIcons.Close,
                            contentDescription = "Close",
                            visualSize = 38.dp,
                            onClick = onDismiss
                        )
                    }

                    Spacer(modifier = Modifier.height(14.dp))

                    if (isCreate) {
                        // Title Input
                        val fieldShape = RoundedCornerShape(16.dp)
                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(48.dp)
                                .clip(fieldShape)
                                .background(Color(0x18FFFFFF))
                                .border(0.8.dp, Color(0x30FFFFFF), fieldShape)
                                .padding(horizontal = 14.dp),
                            contentAlignment = Alignment.CenterStart
                        ) {
                            if (titleField.text.isEmpty()) {
                                Text(
                                    text = "Shelf name (e.g. Reading, Fitness, Media)",
                                    color = Color(0x55FFFFFF),
                                    fontSize = 14.sp,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis
                                )
                            }
                            BasicTextField(
                                value = titleField,
                                onValueChange = { titleField = it },
                                singleLine = true,
                                cursorBrush = SolidColor(GlassColors.Accent),
                                textStyle = TextStyle(
                                    color = GlassColors.TextPrimary,
                                    fontSize = 15.sp,
                                    fontWeight = FontWeight.Medium
                                ),
                                keyboardOptions = KeyboardOptions(imeAction = ImeAction.Done),
                                modifier = Modifier.fillMaxWidth()
                            )
                        }

                        Spacer(modifier = Modifier.height(12.dp))

                        // Destination segmented toggle
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(40.dp)
                                .clip(RoundedCornerShape(14.dp))
                                .background(Color(0x14FFFFFF))
                                .border(0.75.dp, Color(0x22FFFFFF), RoundedCornerShape(14.dp))
                                .padding(3.dp),
                            horizontalArrangement = Arrangement.spacedBy(3.dp)
                        ) {
                            DestinationToggleChip(
                                label = "Shelves Pages",
                                selected = targetPageId != 0,
                                onClick = { targetPageId = 1 },
                                modifier = Modifier.weight(1f)
                            )
                            DestinationToggleChip(
                                label = "Home",
                                selected = targetPageId == 0,
                                onClick = { targetPageId = 0 },
                                modifier = Modifier.weight(1f)
                            )
                        }

                        Spacer(modifier = Modifier.height(14.dp))
                    }

                    // Search + Filter Chips
                    val searchShape = RoundedCornerShape(14.dp)
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(42.dp)
                            .clip(searchShape)
                            .background(Color(0x14FFFFFF))
                            .border(0.75.dp, Color(0x24FFFFFF), searchShape)
                            .padding(horizontal = 12.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Icon(
                            imageVector = LauncherIcons.Search,
                            contentDescription = null,
                            tint = Color(0x70FFFFFF),
                            modifier = Modifier.size(16.dp)
                        )
                        Spacer(modifier = Modifier.width(8.dp))
                        Box(modifier = Modifier.weight(1f)) {
                            if (searchQuery.isEmpty()) {
                                Text(
                                    text = "Search apps...",
                                    color = Color(0x52FFFFFF),
                                    fontSize = 13.5.sp
                                )
                            }
                            BasicTextField(
                                value = searchQuery,
                                onValueChange = { searchQuery = it },
                                singleLine = true,
                                cursorBrush = SolidColor(GlassColors.Accent),
                                textStyle = TextStyle(
                                    color = GlassColors.TextPrimary,
                                    fontSize = 14.sp
                                ),
                                keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
                                modifier = Modifier.fillMaxWidth()
                            )
                        }
                        if (searchQuery.isNotEmpty()) {
                            Icon(
                                imageVector = LauncherIcons.Close,
                                contentDescription = "Clear search",
                                tint = Color(0x88FFFFFF),
                                modifier = Modifier
                                    .size(18.dp)
                                    .clickable { searchQuery = "" }
                            )
                        }
                    }

                    Spacer(modifier = Modifier.height(10.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            FilterPill(
                                label = "Remaining",
                                selected = !showAllApps,
                                onClick = { showAllApps = false }
                            )
                            FilterPill(
                                label = "All Apps",
                                selected = showAllApps,
                                onClick = { showAllApps = true }
                            )
                        }
                        Text(
                            text = "${selectedKeys.size} selected",
                            color = Color(0x88FFFFFF),
                            fontSize = 12.sp,
                            fontWeight = FontWeight.Medium
                        )
                    }

                    Spacer(modifier = Modifier.height(8.dp))

                    // Multi-select app list
                    LazyColumn(
                        modifier = Modifier
                            .fillMaxWidth()
                            .weight(1f),
                        contentPadding = PaddingValues(vertical = 4.dp),
                        verticalArrangement = Arrangement.spacedBy(4.dp)
                    ) {
                        items(filteredApps, key = { it.key.toStorageString() }) { app ->
                            val isSelected = app.key in selectedKeys
                            val bitmap = rememberResolvedIcon(app.key, iconResolver, settings)
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .clip(RoundedCornerShape(14.dp))
                                    .background(if (isSelected) Color(0x1EFFFFFF) else Color.Transparent)
                                    .clickable {
                                        if (isSelected) selectedKeys.remove(app.key)
                                        else selectedKeys.add(app.key)
                                    }
                                    .padding(horizontal = 10.dp, vertical = 8.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                AppIconImage(
                                    bitmap = bitmap,
                                    label = app.label,
                                    size = 38.dp
                                )
                                Spacer(modifier = Modifier.width(12.dp))
                                Text(
                                    text = app.label,
                                    color = GlassColors.TextPrimary,
                                    fontSize = 14.sp,
                                    fontWeight = if (isSelected) FontWeight.SemiBold else FontWeight.Normal,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis,
                                    modifier = Modifier.weight(1f)
                                )
                                Spacer(modifier = Modifier.width(8.dp))
                                Box(
                                    modifier = Modifier
                                        .size(22.dp)
                                        .clip(CircleShape)
                                        .background(if (isSelected) Color(0xFFF2F2F5) else Color(0x18FFFFFF))
                                        .border(
                                            1.dp,
                                            if (isSelected) Color(0xFFF2F2F5) else Color(0x40FFFFFF),
                                            CircleShape
                                        ),
                                    contentAlignment = Alignment.Center
                                ) {
                                    if (isSelected) {
                                        Icon(
                                            imageVector = LauncherIcons.CheckSmall,
                                            contentDescription = null,
                                            tint = Color(0xFF0E0E0F),
                                            modifier = Modifier.size(14.dp)
                                        )
                                    }
                                }
                            }
                        }
                    }

                    Spacer(modifier = Modifier.height(10.dp))

                    // Primary confirm button
                    val canSubmit = if (isCreate) {
                        titleField.text.trim().isNotEmpty() || selectedKeys.isNotEmpty()
                    } else {
                        selectedKeys.isNotEmpty()
                    }
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(bottom = 12.dp)
                            .height(50.dp)
                            .clip(RoundedCornerShape(16.dp))
                            .background(if (canSubmit) Color(0xFFF2F2F5) else Color(0x22FFFFFF))
                            .clickable(enabled = canSubmit) {
                                val chosenApps = selectedKeys.mapNotNull { appsByKey[it] }
                                if (mode is ShelfEditorMode.Create) {
                                    onCreateShelf(titleField.text.trim().ifEmpty { "New Shelf" }, targetPageId, chosenApps)
                                } else if (mode is ShelfEditorMode.AddApps) {
                                    onAddAppsToShelf(mode.shelf.id, chosenApps)
                                }
                                onDismiss()
                            },
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = when (mode) {
                                is ShelfEditorMode.Create -> "Create Shelf"
                                is ShelfEditorMode.AddApps -> if (selectedKeys.size == 1) "Add 1 App" else "Add ${selectedKeys.size} Apps"
                            },
                            color = if (canSubmit) Color(0xFF0E0E0F) else Color(0x66FFFFFF),
                            fontSize = 15.sp,
                            fontWeight = FontWeight.SemiBold
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun RenameShelfModal(
    shelf: ShelfGroup,
    enterProgress: () -> Float,
    onDismiss: () -> Unit,
    onSave: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    val focusRequester = remember { FocusRequester() }
    var titleField by remember(shelf.id) {
        mutableStateOf(TextFieldValue(shelf.title, selection = TextRange(shelf.title.length)))
    }
    LaunchedEffect(Unit) {
        focusRequester.requestFocus()
    }

    Box(
        modifier = modifier
            .fillMaxSize()
            .background(Color(0xA6050507))
            .clickable(
                interactionSource = remember { MutableInteractionSource() },
                indication = null,
                onClick = onDismiss
            )
            .imePadding()
            .padding(horizontal = 24.dp),
        contentAlignment = Alignment.Center
    ) {
        ObsidianGlassCard(
            shape = RoundedCornerShape(24.dp),
            topColor = Color(0xEA1D1D22),
            bottomColor = Color(0xEC111115),
            rimTop = Color(0x68FFFFFF),
            rimMid = Color(0x1EFFFFFF),
            rimBottom = Color(0x38FFFFFF),
            modifier = Modifier
                .fillMaxWidth()
                .graphicsLayer {
                    val p = enterProgress().coerceIn(0f, 1f)
                    val s = lerp(0.92f, 1f, p)
                    scaleX = s
                    scaleY = s
                    alpha = p
                }
                .clickable(
                    interactionSource = remember { MutableInteractionSource() },
                    indication = null,
                    onClick = {}
                )
        ) {
            Column(modifier = Modifier.padding(20.dp)) {
                Text(
                    text = "Rename Shelf",
                    color = GlassColors.TextPrimary,
                    fontSize = 18.sp,
                    fontWeight = FontWeight.SemiBold
                )
                Spacer(modifier = Modifier.height(14.dp))
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(46.dp)
                        .clip(RoundedCornerShape(14.dp))
                        .background(Color(0x18FFFFFF))
                        .border(0.8.dp, Color(0x32FFFFFF), RoundedCornerShape(14.dp))
                        .padding(horizontal = 14.dp),
                    contentAlignment = Alignment.CenterStart
                ) {
                    BasicTextField(
                        value = titleField,
                        onValueChange = { titleField = it },
                        singleLine = true,
                        cursorBrush = SolidColor(GlassColors.Accent),
                        textStyle = TextStyle(
                            color = GlassColors.TextPrimary,
                            fontSize = 15.sp,
                            fontWeight = FontWeight.Medium
                        ),
                        keyboardOptions = KeyboardOptions(imeAction = ImeAction.Done),
                        keyboardActions = KeyboardActions(
                            onDone = {
                                if (titleField.text.trim().isNotEmpty()) onSave(titleField.text.trim())
                            }
                        ),
                        modifier = Modifier
                            .fillMaxWidth()
                            .focusRequester(focusRequester)
                    )
                }
                Spacer(modifier = Modifier.height(16.dp))
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .height(42.dp)
                            .clip(RoundedCornerShape(12.dp))
                            .background(Color(0x18FFFFFF))
                            .clickable(onClick = onDismiss),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = "Cancel",
                            color = GlassColors.TextPrimary,
                            fontSize = 14.sp,
                            fontWeight = FontWeight.Medium
                        )
                    }
                    val valid = titleField.text.trim().isNotEmpty()
                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .height(42.dp)
                            .clip(RoundedCornerShape(12.dp))
                            .background(if (valid) Color(0xFFF2F2F5) else Color(0x26FFFFFF))
                            .clickable(enabled = valid) { onSave(titleField.text.trim()) },
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = "Save",
                            color = if (valid) Color(0xFF0E0E0F) else Color(0x66FFFFFF),
                            fontSize = 14.sp,
                            fontWeight = FontWeight.SemiBold
                        )
                    }
                }
            }
        }
    }
}

@Composable
fun PickShelfSheet(
    app: AppEntry,
    shelves: List<ShelfGroup>,
    onPickShelf: (ShelfGroup) -> Unit,
    onCreateNewShelf: () -> Unit,
    onDismiss: () -> Unit,
    modifier: Modifier = Modifier
) {
    val enterAnim = remember { Animatable(0f) }
    LaunchedEffect(Unit) {
        enterAnim.animateTo(1f, spring(dampingRatio = 0.86f, stiffness = 480f))
    }

    BackHandler(onBack = onDismiss)

    Box(
        modifier = modifier
            .fillMaxSize()
            .background(Color(0xAA050507))
            .clickable(
                interactionSource = remember { MutableInteractionSource() },
                indication = null,
                onClick = onDismiss
            )
            .navigationBarsPadding()
            .padding(horizontal = 20.dp, vertical = 24.dp),
        contentAlignment = Alignment.Center
    ) {
        ObsidianGlassCard(
            shape = RoundedCornerShape(26.dp),
            topColor = Color(0xEB1B1B20),
            bottomColor = Color(0xED101014),
            rimTop = Color(0x68FFFFFF),
            rimMid = Color(0x1EFFFFFF),
            rimBottom = Color(0x36FFFFFF),
            modifier = Modifier
                .fillMaxWidth()
                .heightIn(max = 520.dp)
                .graphicsLayer {
                    val p = enterAnim.value.coerceIn(0f, 1f)
                    val s = lerp(0.92f, 1f, p)
                    scaleX = s
                    scaleY = s
                    alpha = p
                }
                .clickable(
                    interactionSource = remember { MutableInteractionSource() },
                    indication = null,
                    onClick = {}
                )
        ) {
            Column(modifier = Modifier.padding(18.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = "Add to Shelf",
                            color = GlassColors.TextPrimary,
                            fontSize = 18.sp,
                            fontWeight = FontWeight.SemiBold
                        )
                        Spacer(modifier = Modifier.height(2.dp))
                        Text(
                            text = app.label,
                            color = Color(0x88FFFFFF),
                            fontSize = 12.5.sp,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                    }
                    ObsidianCircleIconButton(
                        icon = LauncherIcons.Close,
                        contentDescription = "Close",
                        visualSize = 34.dp,
                        onClick = onDismiss
                    )
                }

                Spacer(modifier = Modifier.height(12.dp))

                LazyColumn(
                    modifier = Modifier
                        .fillMaxWidth()
                        .weight(1f, fill = false),
                    verticalArrangement = Arrangement.spacedBy(4.dp)
                ) {
                    items(shelves, key = { it.id }) { shelf ->
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(14.dp))
                                .background(Color(0x10FFFFFF))
                                .clickable { onPickShelf(shelf) }
                                .padding(horizontal = 14.dp, vertical = 11.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = shelf.title,
                                color = GlassColors.TextPrimary,
                                fontSize = 14.5.sp,
                                fontWeight = FontWeight.Medium,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis,
                                modifier = Modifier.weight(1f)
                            )
                            Spacer(modifier = Modifier.width(8.dp))
                            Box(
                                modifier = Modifier
                                    .clip(RoundedCornerShape(8.dp))
                                    .background(Color(0x16FFFFFF))
                                    .padding(horizontal = 7.dp, vertical = 3.dp)
                            ) {
                                Text(
                                    text = if (shelf.pageId == 0) "Home" else "Shelves",
                                    color = Color(0x99FFFFFF),
                                    fontSize = 10.5.sp,
                                    fontWeight = FontWeight.Medium
                                )
                            }
                            Spacer(modifier = Modifier.width(8.dp))
                            Text(
                                text = "${shelf.itemIds.size}",
                                color = Color(0x70FFFFFF),
                                fontSize = 12.sp,
                                fontWeight = FontWeight.Medium
                            )
                        }
                    }
                }

                Spacer(modifier = Modifier.height(12.dp))

                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(46.dp)
                        .clip(RoundedCornerShape(14.dp))
                        .background(
                            Brush.horizontalGradient(
                                listOf(Color(0xFFF2F2F5), Color(0xFFE5E5EA))
                            )
                        )
                        .clickable(onClick = onCreateNewShelf),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.Center
                ) {
                    Icon(
                        imageVector = LauncherIcons.Add,
                        contentDescription = null,
                        tint = Color(0xFF0E0E0F),
                        modifier = Modifier.size(18.dp)
                    )
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(
                        text = "New Shelf",
                        color = Color(0xFF0E0E0F),
                        fontSize = 14.sp,
                        fontWeight = FontWeight.SemiBold
                    )
                }
            }
        }
    }
}

@Composable
private fun DestinationToggleChip(
    label: String,
    selected: Boolean,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    Box(
        modifier = modifier
            .height(34.dp)
            .clip(RoundedCornerShape(11.dp))
            .background(if (selected) Color(0xFFF2F2F5) else Color.Transparent)
            .clickable(onClick = onClick),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = label,
            color = if (selected) Color(0xFF0E0E0F) else Color(0xAAFFFFFF),
            fontSize = 13.sp,
            fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Medium
        )
    }
}

@Composable
private fun FilterPill(
    label: String,
    selected: Boolean,
    onClick: () -> Unit
) {
    Box(
        modifier = Modifier
            .clip(RoundedCornerShape(999.dp))
            .background(if (selected) Color(0xFFF2F2F5) else Color(0x16FFFFFF))
            .clickable(onClick = onClick)
            .padding(horizontal = 12.dp, vertical = 6.dp),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = label,
            color = if (selected) Color(0xFF0E0E0F) else Color(0xAAFFFFFF),
            fontSize = 12.sp,
            fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Medium
        )
    }
}
