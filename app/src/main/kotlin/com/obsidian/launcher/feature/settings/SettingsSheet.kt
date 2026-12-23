package com.obsidian.launcher.feature.settings

import android.widget.Toast
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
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
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBars
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.Slider
import androidx.compose.material3.SliderDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.runtime.rememberCoroutineScope
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.compose.LocalLifecycleOwner
import com.obsidian.launcher.core.data.LauncherBackupManager
import com.obsidian.launcher.core.data.SettingsRepository
import com.obsidian.launcher.core.data.WorkspaceRepository
import com.obsidian.launcher.core.icons.IconResolver
import com.obsidian.launcher.core.model.IconPackInfo
import com.obsidian.launcher.core.smarthome.WizLightController
import com.obsidian.launcher.core.system.HomeRoleHelper
import com.obsidian.launcher.core.system.ScreenLockAccessibilityService
import com.obsidian.launcher.ui.components.ObsidianCircleIconButton
import com.obsidian.launcher.ui.components.ObsidianGlassCard
import com.obsidian.launcher.ui.components.ObsidianPillChip
import com.obsidian.launcher.ui.components.opticalEdgeFade
import com.obsidian.launcher.ui.glass.GlassColors
import com.obsidian.launcher.ui.glass.LauncherIcons
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.time.LocalDate
import kotlin.math.roundToInt

/**
 * Full-bleed edge-to-edge smoked-obsidian Settings sheet with single-rim divider-free
 * section cards, Glacial Sapphire interactive accents, and optical scroll dissolve.
 */
@Composable
fun SettingsSheet(
    settingsRepository: SettingsRepository,
    workspaceRepository: WorkspaceRepository,
    wizLightController: WizLightController,
    iconResolver: IconResolver,
    onDismiss: () -> Unit,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val lifecycleOwner = LocalLifecycleOwner.current
    val settings by settingsRepository.settings.collectAsState()

    var refreshTick by remember { mutableIntStateOf(0) }
    DisposableEffect(lifecycleOwner) {
        val observer = LifecycleEventObserver { _, event ->
            if (event == Lifecycle.Event.ON_RESUME) {
                refreshTick++
            }
        }
        lifecycleOwner.lifecycle.addObserver(observer)
        onDispose { lifecycleOwner.lifecycle.removeObserver(observer) }
    }

    val isDefaultHome = remember(refreshTick) { HomeRoleHelper.isDefaultHome(context) }
    val isAccessibilityEnabled = remember(refreshTick) { ScreenLockAccessibilityService.isServiceEnabled(context) }
    val isIgnoringBattery = remember(refreshTick) { HomeRoleHelper.isIgnoringBatteryOptimizations(context) }
    val iconPacks by produceState(initialValue = emptyList<IconPackInfo>(), key1 = refreshTick) {
        value = withContext(Dispatchers.IO) { iconResolver.scanIconPacks() }
    }
    val roleLauncher = rememberLauncherForActivityResult(
        ActivityResultContracts.StartActivityForResult()
    ) { refreshTick++ }

    var isBackupBusy by remember { mutableStateOf(false) }
    val exportBackupLauncher = rememberLauncherForActivityResult(
        ActivityResultContracts.CreateDocument("application/json")
    ) { uri ->
        if (uri == null) return@rememberLauncherForActivityResult
        isBackupBusy = true
        scope.launch {
            val result = runCatching {
                val json = withContext(Dispatchers.IO) {
                    LauncherBackupManager.exportBackupJson(context, workspaceRepository)
                }
                withContext(Dispatchers.IO) {
                    context.contentResolver.openOutputStream(uri)?.use { out ->
                        out.write(json.toByteArray(Charsets.UTF_8))
                    } ?: error("Could not open selected file")
                }
            }
            isBackupBusy = false
            val msg = if (result.isSuccess) "Layout backup saved" else "Backup failed: ${result.exceptionOrNull()?.message}"
            Toast.makeText(context, msg, Toast.LENGTH_SHORT).show()
        }
    }
    val importBackupLauncher = rememberLauncherForActivityResult(
        ActivityResultContracts.OpenDocument()
    ) { uri ->
        if (uri == null) return@rememberLauncherForActivityResult
        isBackupBusy = true
        scope.launch {
            val result = runCatching {
                val jsonText = withContext(Dispatchers.IO) {
                    context.contentResolver.openInputStream(uri)?.bufferedReader(Charsets.UTF_8)?.use { it.readText() }
                        ?: error("Could not read selected file")
                }
                withContext(Dispatchers.IO) {
                    LauncherBackupManager.importBackupJson(
                        context = context,
                        jsonText = jsonText,
                        workspaceRepository = workspaceRepository,
                        settingsRepository = settingsRepository,
                        wizLightController = wizLightController
                    )
                }
            }
            isBackupBusy = false
            val msg = result.fold(
                onSuccess = { s ->
                    val wNote = if (s.widgets > 0) " (tap ${s.widgets} widgets to re-enable)" else ""
                    "Restored ${s.pages} pages, ${s.shelves} shelves$wNote"
                },
                onFailure = { e -> "Restore failed: ${e.message ?: "invalid file"}" }
            )
            Toast.makeText(context, msg, Toast.LENGTH_LONG).show()
            iconResolver.invalidateMemoryCache()
            refreshTick++
        }
    }

    val selectedPackInstalled = settings.activeIconPack != null &&
        iconPacks.any { it.packageName == settings.activeIconPack }
    val effectiveActivePack = if (iconPacks.isEmpty() || selectedPackInstalled) {
        settings.activeIconPack
    } else {
        null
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
        // Scrollable Body with top/bottom BlendMode.DstIn optical dissolve (zero dividers)
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .opticalEdgeFade(
                    topZeroDp = statusBarTopDp + 50.dp,
                    topFullDp = statusBarTopDp + 76.dp,
                    bottomFullInsetDp = navBarBottomDp + 34.dp,
                    bottomZeroInsetDp = navBarBottomDp + 6.dp
                ),
            contentPadding = PaddingValues(
                top = statusBarTopDp + 76.dp,
                bottom = navBarBottomDp + 34.dp,
                start = 16.dp,
                end = 16.dp
            ),
            verticalArrangement = Arrangement.spacedBy(22.dp)
        ) {
            // 1. Home & Grid
            item(key = "sec_home_grid") {
                SettingsSectionGroup(title = "Home & Grid") {
                    SettingsSegmentRow(
                        title = "Grid Columns",
                        options = listOf(4, 5, 6),
                        selected = settings.cols,
                        labelFor = { "$it" },
                        onSelect = { c -> settingsRepository.update { it.copy(cols = c) } }
                    )
                    SettingsSegmentRow(
                        title = "Grid Rows",
                        options = listOf(5, 6, 7),
                        selected = settings.rows,
                        labelFor = { "$it" },
                        onSelect = { r -> settingsRepository.update { it.copy(rows = r) } }
                    )
                    SettingsSliderRow(
                        title = "Icon Scale",
                        value = settings.iconScale,
                        valueRange = 0.75f..1.25f,
                        valueLabel = "${(settings.iconScale * 100f).roundToInt()}%",
                        onValueChange = { s ->
                            val snapped = ((s * 20f).roundToInt() / 20f).coerceIn(0.75f, 1.25f)
                            if (snapped != settings.iconScale) {
                                settingsRepository.update { it.copy(iconScale = snapped) }
                            }
                        }
                    )
                    SettingsToggleRow(
                        title = "Show Home Labels",
                        subtitle = "Display app and folder names on Home grid",
                        checked = settings.showHomeLabels,
                        onCheckedChange = { checked ->
                            settingsRepository.update { it.copy(showHomeLabels = checked) }
                        }
                    )
                    SettingsToggleRow(
                        title = "Show Persistent Dock",
                        subtitle = "Floating glass dock at the bottom of Home",
                        checked = settings.showDock,
                        onCheckedChange = { checked ->
                            settingsRepository.update { it.copy(showDock = checked) }
                        }
                    )
                    SettingsToggleRow(
                        title = "Show Dock Drawer Button",
                        subtitle = "Quick apps grid button inside Dock",
                        checked = settings.showDockDrawerBtn,
                        enabled = settings.showDock,
                        onCheckedChange = { checked ->
                            settingsRepository.update { it.copy(showDockDrawerBtn = checked) }
                        }
                    )
                    SettingsToggleRow(
                        title = "Double-Tap Empty Space to Lock",
                        subtitle = "Biometric-safe lock via Accessibility Service",
                        checked = settings.doubleTapLock,
                        onCheckedChange = { checked ->
                            settingsRepository.update { it.copy(doubleTapLock = checked) }
                        }
                    )
                }
            }

            // 2. App Drawer
            item(key = "sec_drawer") {
                SettingsSectionGroup(title = "App Drawer") {
                    SettingsToggleRow(
                        title = "Apply Icon Pack to App Drawer",
                        subtitle = "Off by default to keep native icons in Drawer",
                        checked = settings.applyPackToDrawer,
                        onCheckedChange = { checked ->
                            settingsRepository.update { it.copy(applyPackToDrawer = checked) }
                            iconResolver.invalidateMemoryCache()
                        }
                    )
                    SettingsSegmentRow(
                        title = "Search Bar Position",
                        options = listOf(true, false),
                        selected = settings.searchAtBottom,
                        labelFor = { if (it) "Bottom" else "Top" },
                        onSelect = { atBottom ->
                            settingsRepository.update { it.copy(searchAtBottom = atBottom) }
                        }
                    )
                }
            }

            // 3. Appearance & Icon Packs
            item(key = "sec_appearance") {
                SettingsSectionGroup(title = "Appearance & Icon Packs") {
                    SettingsToggleRow(
                        title = "Material You Monochrome",
                        subtitle = if (effectiveActivePack != null) {
                            "Disabled while third-party icon pack is active"
                        } else {
                            "Use adaptive monochrome icon layer when supported"
                        },
                        checked = settings.materialYouMonochrome,
                        enabled = effectiveActivePack == null,
                        onCheckedChange = { checked ->
                            settingsRepository.update { it.copy(materialYouMonochrome = checked) }
                            iconResolver.invalidateMemoryCache()
                        }
                    )
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(top = 4.dp, bottom = 2.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Text(
                            text = "Installed Icon Pack",
                            color = GlassColors.TextPrimary,
                            fontSize = 14.5.sp,
                            fontWeight = FontWeight.Medium
                        )
                        IconPackOptionRow(
                            label = "System Default",
                            subtitle = "Native adaptive & launcher icons",
                            selected = effectiveActivePack == null,
                            onClick = {
                                settingsRepository.update { it.copy(activeIconPack = null) }
                                iconResolver.invalidateMemoryCache()
                            }
                        )
                        if (iconPacks.isEmpty()) {
                            Text(
                                text = "No third-party icon packs detected",
                                color = GlassColors.TextSecondary,
                                fontSize = 12.sp,
                                modifier = Modifier.padding(horizontal = 4.dp, vertical = 2.dp)
                            )
                        } else {
                            iconPacks.forEach { pack ->
                                IconPackOptionRow(
                                    label = pack.label,
                                    subtitle = pack.packageName,
                                    selected = effectiveActivePack == pack.packageName,
                                    onClick = {
                                        settingsRepository.update { it.copy(activeIconPack = pack.packageName) }
                                        iconResolver.invalidateMemoryCache()
                                    }
                                )
                            }
                        }
                    }
                }
            }

            // 4. Backup & Restore (SAF — user chooses any folder on phone)
            item(key = "sec_backup_restore") {
                SettingsSectionGroup(title = "Backup & Restore") {
                    SetupChecklistRow(
                        title = "Save Layout Backup",
                        subtitle = "Save to any folder — persists across uninstall",
                        isComplete = false,
                        actionLabel = if (isBackupBusy) "Saving..." else "Export",
                        actionEnabled = !isBackupBusy,
                        onActionClick = {
                            runCatching {
                                exportBackupLauncher.launch("obsidian_backup_${LocalDate.now()}.json")
                            }
                        }
                    )
                    SetupChecklistRow(
                        title = "Restore Layout Backup",
                        subtitle = "Load pages, shelves, dock, settings & WiZ zones",
                        isComplete = false,
                        actionLabel = if (isBackupBusy) "Loading..." else "Restore",
                        actionEnabled = !isBackupBusy,
                        onActionClick = {
                            runCatching {
                                importBackupLauncher.launch(arrayOf("application/json", "*/*"))
                            }
                        }
                    )
                }
            }

            // 5. ColorOS 17 Setup
            item(key = "sec_coloros_checklist") {
                SettingsSectionGroup(title = "ColorOS 17 Setup") {
                    SetupChecklistRow(
                        title = "Set Default Home App",
                        subtitle = "Required so Home gesture snaps back to Obsidian",
                        isComplete = isDefaultHome,
                        actionLabel = if (isDefaultHome) "Change" else "Set Home",
                        onActionClick = {
                            runCatching {
                                roleLauncher.launch(HomeRoleHelper.createDefaultHomeIntent(context))
                            }
                        }
                    )
                    SetupChecklistRow(
                        title = "Double-Tap Lock Accessibility",
                        subtitle = "ColorOS 17: App Info > Allow Restricted Settings if blocked",
                        isComplete = isAccessibilityEnabled,
                        actionLabel = if (isAccessibilityEnabled) "Manage" else "Enable",
                        onActionClick = {
                            HomeRoleHelper.openAccessibilitySettings(context)
                        }
                    )
                    SetupChecklistRow(
                        title = "Ignore Battery Optimization",
                        subtitle = "Prevents ColorOS from killing widget host & state",
                        isComplete = isIgnoringBattery,
                        actionLabel = if (isIgnoringBattery) "Verified" else "Allow",
                        actionEnabled = !isIgnoringBattery,
                        onActionClick = {
                            runCatching {
                                context.startActivity(HomeRoleHelper.createBatteryOptimizationIntent(context))
                            }
                        }
                    )
                }
            }
        }

        // Floating Top Header (zero divider, borderless Close icon)
        Row(
            modifier = Modifier
                .align(Alignment.TopCenter)
                .fillMaxWidth()
                .background(
                    Brush.verticalGradient(
                        0.0f to Color(0xD60A0A0D),
                        1.0f to Color.Transparent
                    )
                )
                .statusBarsPadding()
                .padding(start = 22.dp, end = 14.dp, top = 8.dp, bottom = 14.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Text(
                text = "Obsidian Settings",
                color = GlassColors.TextPrimary,
                fontSize = 21.sp,
                fontWeight = FontWeight.SemiBold,
                letterSpacing = (-0.35).sp
            )

            ObsidianCircleIconButton(
                contentDescription = "Close",
                icon = LauncherIcons.Close,
                visualSize = 40.dp,
                iconSize = 19.dp,
                onClick = onDismiss
            )
        }
    }
}

@Composable
private fun SettingsSectionGroup(
    title: String,
    content: @Composable ColumnScope.() -> Unit
) {
    Column {
        Text(
            text = title,
            color = Color(0x99F4F4F5),
            fontSize = 12.5.sp,
            fontWeight = FontWeight.SemiBold,
            letterSpacing = 0.35.sp,
            modifier = Modifier.padding(horizontal = 6.dp)
        )
        Spacer(modifier = Modifier.height(9.dp))
        ObsidianGlassCard(
            shape = RoundedCornerShape(24.dp),
            topColor = Color(0xA619191E),
            bottomColor = Color(0x8C111115),
            rimTop = Color(0x3BFFFFFF),
            rimMid = Color(0x0FFFFFFF),
            rimBottom = Color(0x26FFFFFF),
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp, vertical = 10.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp),
                content = content
            )
        }
    }
}

@Composable
private fun SettingsToggleRow(
    title: String,
    subtitle: String,
    checked: Boolean,
    onCheckedChange: (Boolean) -> Unit,
    enabled: Boolean = true
) {
    val interactionSource = remember { MutableInteractionSource() }
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .heightIn(min = 50.dp)
            .clip(RoundedCornerShape(14.dp))
            .toggleable(
                value = checked,
                interactionSource = interactionSource,
                indication = null,
                enabled = enabled,
                role = Role.Switch,
                onValueChange = onCheckedChange
            )
            .padding(vertical = 5.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Column(modifier = Modifier.weight(1f)) {
            Text(
                text = title,
                color = if (enabled) GlassColors.TextPrimary else GlassColors.TextPrimary.copy(alpha = 0.45f),
                fontSize = 14.5.sp,
                fontWeight = FontWeight.Medium
            )
            Spacer(modifier = Modifier.height(1.dp))
            Text(
                text = subtitle,
                color = if (enabled) GlassColors.TextSecondary else GlassColors.TextSecondary.copy(alpha = 0.45f),
                fontSize = 12.sp,
                lineHeight = 15.5.sp
            )
        }
        ObsidianSwitch(
            checked = checked,
            enabled = enabled
        )
    }
}

@Composable
private fun ObsidianSwitch(
    checked: Boolean,
    enabled: Boolean
) {
    val thumbProgressState = animateFloatAsState(
        targetValue = if (checked) 1f else 0f,
        animationSpec = spring(dampingRatio = 0.74f, stiffness = 560f),
        label = "obsidianSwitchThumb"
    )
    val travelPx = with(LocalDensity.current) { 20.dp.toPx() }
    val trackStartColor by animateColorAsState(
        targetValue = when {
            checked && enabled -> GlassColors.AccentInteractiveDeep
            checked -> GlassColors.AccentInteractiveDeep.copy(alpha = 0.35f)
            enabled -> Color(0x24FFFFFF)
            else -> Color(0x14FFFFFF)
        },
        animationSpec = tween(durationMillis = 180),
        label = "obsidianSwitchStart"
    )
    val trackEndColor by animateColorAsState(
        targetValue = when {
            checked && enabled -> GlassColors.AccentInteractive
            checked -> GlassColors.AccentInteractive.copy(alpha = 0.35f)
            enabled -> Color(0x24FFFFFF)
            else -> Color(0x14FFFFFF)
        },
        animationSpec = tween(durationMillis = 180),
        label = "obsidianSwitchEnd"
    )

    Box(
        modifier = Modifier
            .width(48.dp)
            .height(28.dp)
            .clip(CircleShape)
            .background(Brush.horizontalGradient(listOf(trackStartColor, trackEndColor)))
            .then(
                if (!checked) {
                    Modifier.border(0.75.dp, Color(0x1CFFFFFF), CircleShape)
                } else {
                    Modifier
                }
            )
            .padding(3.dp),
        contentAlignment = Alignment.CenterStart
    ) {
        Box(
            modifier = Modifier
                .graphicsLayer { translationX = thumbProgressState.value * travelPx }
                .size(22.dp)
                .shadow(elevation = 2.dp, shape = CircleShape)
                .clip(CircleShape)
                .background(
                    when {
                        checked && enabled -> Color(0xFF101013)
                        checked -> Color(0x99101013)
                        enabled -> Color(0xFFDCDCE2)
                        else -> Color(0x80DCDCE2)
                    }
                )
        )
    }
}

@Composable
private fun <T> SettingsSegmentRow(
    title: String,
    options: List<T>,
    selected: T,
    labelFor: (T) -> String,
    onSelect: (T) -> Unit
) {
    val selectedIndex = options.indexOf(selected).coerceAtLeast(0)
    val animatedIndexState = animateFloatAsState(
        targetValue = selectedIndex.toFloat(),
        animationSpec = spring(dampingRatio = 0.78f, stiffness = 520f),
        label = "segmentSlideIdx"
    )
    val density = LocalDensity.current

    Row(
        modifier = Modifier
            .fillMaxWidth()
            .heightIn(min = 50.dp)
            .padding(vertical = 5.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Text(
            text = title,
            color = GlassColors.TextPrimary,
            fontSize = 14.5.sp,
            fontWeight = FontWeight.Medium,
            modifier = Modifier.padding(end = 12.dp)
        )

        val pillCount = options.size.coerceAtLeast(1)
        val trackWidth = if (pillCount >= 3) 132.dp else 136.dp
        BoxWithConstraints(
            modifier = Modifier
                .width(trackWidth)
                .height(36.dp)
                .clip(RoundedCornerShape(999.dp))
                .background(Color(0x1CFFFFFF))
                .padding(3.dp)
        ) {
            val segWidthDp = maxWidth / pillCount
            val segWidthPx = with(density) { segWidthDp.toPx() }

            // Borderless sliding platinum capsule
            Box(
                modifier = Modifier
                    .width(segWidthDp)
                    .fillMaxHeight()
                    .graphicsLayer {
                        translationX = animatedIndexState.value * segWidthPx
                    }
                    .clip(RoundedCornerShape(999.dp))
                    .background(
                        Brush.verticalGradient(
                            listOf(
                                Color(0xFFF2F2F5),
                                Color(0xFFE4E4EA)
                            )
                        )
                    )
            )

            Row(modifier = Modifier.fillMaxSize()) {
                options.forEach { option ->
                    val isSelected = option == selected
                    val ink by animateColorAsState(
                        targetValue = if (isSelected) Color(0xFF0E0E10) else Color(0x8CFFFFFF),
                        animationSpec = tween(durationMillis = 160),
                        label = "segmentOptionInk"
                    )
                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .fillMaxHeight()
                            .clip(RoundedCornerShape(999.dp))
                            .clickable(
                                interactionSource = remember { MutableInteractionSource() },
                                indication = null,
                                role = Role.Tab
                            ) { onSelect(option) },
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = labelFor(option),
                            color = ink,
                            fontSize = 12.5.sp,
                            fontWeight = if (isSelected) FontWeight.SemiBold else FontWeight.Medium,
                            style = TextStyle(fontFeatureSettings = "tnum"),
                            maxLines = 1
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun SettingsSliderRow(
    title: String,
    value: Float,
    valueRange: ClosedFloatingPointRange<Float>,
    valueLabel: String,
    onValueChange: (Float) -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(vertical = 5.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = title,
                color = GlassColors.TextPrimary,
                fontSize = 14.5.sp,
                fontWeight = FontWeight.Medium
            )
            ObsidianPillChip(label = valueLabel)
        }
        Slider(
            value = value,
            onValueChange = onValueChange,
            valueRange = valueRange,
            steps = 9,
            colors = SliderDefaults.colors(
                thumbColor = Color.White,
                activeTrackColor = Color(0xFFF2F2F5),
                inactiveTrackColor = Color(0x24FFFFFF),
                activeTickColor = Color(0x550E0E10),
                inactiveTickColor = Color(0x33FFFFFF)
            )
        )
    }
}

@Composable
private fun IconPackOptionRow(
    label: String,
    subtitle: String,
    selected: Boolean,
    onClick: () -> Unit
) {
    val shape = RoundedCornerShape(16.dp)
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .heightIn(min = 52.dp)
            .clip(shape)
            .background(if (selected) Color(0x1EFFFFFF) else Color(0x10FFFFFF))
            .then(
                if (selected) {
                    Modifier.border(0.85.dp, Color(0x4DFFFFFF), shape)
                } else {
                    Modifier
                }
            )
            .clickable(onClick = onClick)
            .padding(horizontal = 14.dp, vertical = 10.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Column(modifier = Modifier.weight(1f)) {
            Text(
                text = label,
                color = GlassColors.TextPrimary,
                fontSize = 14.sp,
                fontWeight = FontWeight.Medium,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis
            )
            Text(
                text = subtitle,
                color = GlassColors.TextSecondary,
                fontSize = 11.5.sp,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis
            )
        }
        Spacer(modifier = Modifier.width(12.dp))
        if (selected) {
            Box(
                modifier = Modifier
                    .size(22.dp)
                    .clip(CircleShape)
                    .background(Color(0xFFF2F2F5)),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = LauncherIcons.Check,
                    contentDescription = "Selected",
                    tint = Color(0xFF0E0E10),
                    modifier = Modifier.size(13.dp)
                )
            }
        } else {
            Box(
                modifier = Modifier
                    .size(20.dp)
                    .border(1.25.dp, Color(0x33FFFFFF), CircleShape)
            )
        }
    }
}

@Composable
private fun SetupChecklistRow(
    title: String,
    subtitle: String,
    isComplete: Boolean,
    actionLabel: String,
    actionEnabled: Boolean = true,
    onActionClick: () -> Unit
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .heightIn(min = 52.dp)
            .padding(vertical = 5.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Column(modifier = Modifier.weight(1f)) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Box(
                    modifier = Modifier
                        .size(5.dp)
                        .clip(CircleShape)
                        .background(
                            if (isComplete) GlassColors.StatusSuccess else Color(0x59FFFFFF)
                        )
                )
                Text(
                    text = title,
                    color = GlassColors.TextPrimary,
                    fontSize = 14.5.sp,
                    fontWeight = FontWeight.Medium,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
            }
            Spacer(modifier = Modifier.height(2.dp))
            Text(
                text = subtitle,
                color = GlassColors.TextSecondary,
                fontSize = 12.sp,
                lineHeight = 15.5.sp,
                modifier = Modifier.padding(start = 13.dp)
            )
        }

        if (isComplete) {
            Row(
                modifier = Modifier
                    .height(34.dp)
                    .clip(RoundedCornerShape(999.dp))
                    .background(GlassColors.StatusSuccessSoft)
                    .then(
                        if (actionEnabled) Modifier.clickable(onClick = onActionClick) else Modifier
                    )
                    .padding(horizontal = 13.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(5.dp)
            ) {
                Icon(
                    imageVector = LauncherIcons.Check,
                    contentDescription = null,
                    tint = GlassColors.StatusSuccessText,
                    modifier = Modifier.size(13.dp)
                )
                Text(
                    text = actionLabel,
                    color = GlassColors.StatusSuccessText,
                    fontSize = 12.sp,
                    fontWeight = FontWeight.SemiBold
                )
            }
        } else {
            Box(
                modifier = Modifier
                    .height(34.dp)
                    .clip(RoundedCornerShape(999.dp))
                    .background(
                        Brush.verticalGradient(
                            listOf(
                                Color(0xFFF2F2F5),
                                Color(0xFFE4E4EA)
                            )
                        )
                    )
                    .clickable(onClick = onActionClick)
                    .padding(horizontal = 13.dp),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = actionLabel,
                    color = Color(0xFF0E0E10),
                    fontSize = 12.sp,
                    fontWeight = FontWeight.SemiBold
                )
            }
        }
    }
}
