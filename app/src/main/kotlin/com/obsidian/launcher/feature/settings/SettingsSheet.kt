package com.obsidian.launcher.feature.settings

import android.Manifest
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Environment
import android.provider.Settings
import android.widget.Toast
import androidx.core.content.ContextCompat
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.expandVertically
import androidx.compose.animation.shrinkVertically
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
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
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.Slider
import androidx.compose.material3.SliderDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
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
import androidx.compose.ui.graphics.vector.ImageVector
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
import com.obsidian.launcher.core.todo.data.TodoRepository
import com.obsidian.launcher.core.todo.data.TodoSettingsRepository
import com.obsidian.launcher.core.icons.IconResolver
import com.obsidian.launcher.core.model.IconPackInfo
import com.obsidian.launcher.core.notifications.NotificationBadgeStore
import com.obsidian.launcher.core.smarthome.WizLightController
import com.obsidian.launcher.core.system.HomeRoleHelper
import com.obsidian.launcher.core.system.SystemActions
import com.obsidian.launcher.ui.components.BadgeStyle
import com.obsidian.launcher.ui.theme.pixelcity.PIXEL_CITY_THEME_ID
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityAtmosphereStore
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityChrome
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityHoliday
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityLiveWallpaperService
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityTimeOfDay
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityTodoMode
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityWeather
import com.obsidian.launcher.ui.theme.thickglass.SystemWallpaperOpticalStore
import com.obsidian.launcher.ui.theme.thickglass.THICK_GLASS_THEME_ID
import com.obsidian.launcher.ui.theme.thickglass.ThickGlassPolarity
import com.obsidian.launcher.ui.components.ObsidianCircleIconButton
import com.obsidian.launcher.ui.components.ObsidianGlassCard
import com.obsidian.launcher.ui.components.ObsidianPillChip
import com.obsidian.launcher.ui.components.opticalEdgeFade
import com.obsidian.launcher.ui.components.thickMoldedGlass
import com.obsidian.launcher.ui.glass.GlassColors
import com.obsidian.launcher.ui.glass.LauncherIcons
import com.obsidian.launcher.ui.theme.LauncherThemeSpec
import com.obsidian.launcher.ui.theme.LocalLauncherTheme
import com.obsidian.launcher.ui.theme.ThemeRegistry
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
    todoRepository: TodoRepository? = null,
    todoSettingsRepository: TodoSettingsRepository? = null,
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
    val hasColorOsOneKeyLock = remember(refreshTick) { SystemActions.isColorOsOneKeyLockAvailable(context) }
    val canWriteSettings = remember(refreshTick) { HomeRoleHelper.canWriteSettings(context) }
    val isPixelHomeWallpaperActive = remember(refreshTick) { PixelCityLiveWallpaperService.isActiveHomeLiveWallpaper(context) }
    val isPixelLockWallpaperActive = remember(refreshTick) { PixelCityLiveWallpaperService.isActiveLockLiveWallpaper(context) }
    val isNotificationAccessEnabled = remember(refreshTick) { NotificationBadgeStore.isListenerEnabled(context) }
    val isIgnoringBattery = remember(refreshTick) { HomeRoleHelper.isIgnoringBatteryOptimizations(context) }
    val hasRefractionAccess = remember(refreshTick) { SystemWallpaperOpticalStore.hasDirectReadPermission(context) }
    val hasLocationPermission = remember(refreshTick) { PixelCityAtmosphereStore.hasLocationPermission(context) }
    LaunchedEffect(Unit) {
        PixelCityAtmosphereStore.ensureLoaded(context)
    }
    val pixelAtmosphere by PixelCityAtmosphereStore.state.collectAsState()
    var expandedThemeId by remember { mutableStateOf<String?>(null) }
    val locationPermissionLauncher = rememberLauncherForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { granted ->
        refreshTick++
        if (granted) {
            scope.launch {
                val ok = PixelCityAtmosphereStore.refreshIfStale(context, force = true)
                Toast.makeText(
                    context,
                    if (ok) "Location & weather synced" else "Location granted — waiting for fix",
                    Toast.LENGTH_SHORT
                ).show()
            }
        }
    }
    val mediaPermissionLauncher = rememberLauncherForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { refreshTick++ }
    val systemWallpaperPickerLauncher = rememberLauncherForActivityResult(
        ActivityResultContracts.OpenDocument()
    ) { uri ->
        if (uri == null) return@rememberLauncherForActivityResult
        val dm = context.resources.displayMetrics
        scope.launch {
            val ok = withContext(Dispatchers.IO) {
                SystemWallpaperOpticalStore.applySystemWallpaperFromUri(
                    context = context,
                    uri = uri,
                    screenW = dm.widthPixels,
                    screenH = dm.heightPixels
                )
            }
            val msg = if (ok) "System wallpaper updated" else "Could not apply selected image"
            Toast.makeText(context, msg, Toast.LENGTH_SHORT).show()
            refreshTick++
        }
    }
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
                    LauncherBackupManager.exportBackupJson(
                        context = context,
                        workspaceRepository = workspaceRepository,
                        todoRepository = todoRepository,
                        todoSettingsRepository = todoSettingsRepository
                    )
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
                        wizLightController = wizLightController,
                        todoRepository = todoRepository,
                        todoSettingsRepository = todoSettingsRepository
                    )
                }
            }
            isBackupBusy = false
            val msg = result.fold(
                onSuccess = { s ->
                    if (s.todoOnly) {
                        "Restored ${s.todoTasks} tasks & ${s.todoRoutines} routines"
                    } else {
                        val wNote = if (s.widgets > 0) " (tap ${s.widgets} widgets to re-enable)" else ""
                        val tNote = if (s.todoTasks > 0 || s.todoRoutines > 0) {
                            ", ${s.todoTasks} tasks & ${s.todoRoutines} routines"
                        } else ""
                        "Restored ${s.pages} pages, ${s.shelves} shelves$tNote$wNote"
                    }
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
    val activeTheme = LocalLauncherTheme.current
    val settingsBgBrush = remember(
        activeTheme.surfaces.settingsBgTop,
        activeTheme.surfaces.settingsBgMid,
        activeTheme.surfaces.settingsBgBottom
    ) {
        Brush.verticalGradient(
            0.00f to activeTheme.surfaces.settingsBgTop,
            0.50f to activeTheme.surfaces.settingsBgMid,
            1.00f to activeTheme.surfaces.settingsBgBottom
        )
    }

    BackHandler { onDismiss() }

    Box(
        modifier = modifier
            .fillMaxSize()
            .background(settingsBgBrush)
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
                SettingsSectionGroup(title = "Home & Grid", icon = LauncherIcons.HomeGlyph) {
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
                        subtitle = if (hasColorOsOneKeyLock) {
                            "Instant ColorOS native lock (zero Accessibility · UPI & banking safe)"
                        } else {
                            "Biometric-safe black-screen sleep (UPI & banking safe)"
                        },
                        checked = settings.doubleTapLock,
                        onCheckedChange = { checked ->
                            settingsRepository.update { it.copy(doubleTapLock = checked) }
                        }
                    )
                }
            }

            // 2. App Drawer
            item(key = "sec_drawer") {
                SettingsSectionGroup(title = "App Drawer", icon = LauncherIcons.AppsGrid) {
                    SettingsToggleRow(
                        title = "Apply Theme Icons to App Drawer",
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

            // 3. Appearance & Themes
            item(key = "sec_appearance") {
                SettingsSectionGroup(title = "Appearance & Themes", icon = LauncherIcons.LayersStack) {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(top = 2.dp, bottom = 4.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Text(
                            text = "Launcher Themes",
                            color = activeTheme.surfaces.settingsTextPrimary,
                            fontSize = 14.5.sp,
                            fontWeight = FontWeight.Medium
                        )
                        ThemeRegistry.allThemes.forEach { themeSpec ->
                            val isActive = activeTheme.id == themeSpec.id
                            val isExpanded = expandedThemeId == themeSpec.id
                            val summaryText = when (themeSpec.id) {
                                THICK_GLASS_THEME_ID -> {
                                    val frostLabel = when {
                                        settings.themeGlassFrost <= 0.02f -> "Clear"
                                        settings.themeGlassFrost >= 0.98f -> "Frosted"
                                        else -> "${(settings.themeGlassFrost * 100f).roundToInt()}% Frost"
                                    }
                                    "$frostLabel · ${ThickGlassPolarity.fromId(settings.themeGlassPolarity).label} Tone"
                                }
                                PIXEL_CITY_THEME_ID -> {
                                    val timeLbl = PixelCityTimeOfDay.fromId(settings.themePixelTime).label
                                    val wxLbl = PixelCityWeather.fromId(settings.themePixelWeather).label
                                    val chLbl = PixelCityChrome.fromId(settings.themePixelChrome).label
                                    "$timeLbl Sky · $wxLbl · $chLbl"
                                }
                                else -> {
                                    val packLabel = effectiveActivePack?.let { pkg ->
                                        iconPacks.firstOrNull { it.packageName == pkg }?.label ?: "Custom Pack"
                                    } ?: "System Default"
                                    if (effectiveActivePack == null && settings.materialYouMonochrome) {
                                        "$packLabel · Mono"
                                    } else {
                                        packLabel
                                    }
                                }
                            }
                            LauncherThemeConfigCard(
                                themeSpec = themeSpec,
                                summary = summaryText,
                                selected = isActive,
                                expanded = isExpanded,
                                onActivate = {
                                    settingsRepository.update { it.copy(activeThemeId = themeSpec.id) }
                                    iconResolver.invalidateMemoryCache()
                                },
                                onToggleExpand = {
                                    expandedThemeId = if (isExpanded) null else themeSpec.id
                                }
                            ) {
                                when (themeSpec.id) {
                                    THICK_GLASS_THEME_ID -> {
                                        SettingsSliderRow(
                                            title = "Glass Frost",
                                            value = settings.themeGlassFrost,
                                            valueRange = 0f..1f,
                                            valueLabel = when {
                                                settings.themeGlassFrost <= 0.02f -> "Clear"
                                                settings.themeGlassFrost >= 0.98f -> "Frosted"
                                                else -> "${(settings.themeGlassFrost * 100f).roundToInt()}%"
                                            },
                                            onValueChange = { v ->
                                                val snapped = ((v * 20f).roundToInt() / 20f).coerceIn(0f, 1f)
                                                if (snapped != settings.themeGlassFrost) {
                                                    settingsRepository.update { it.copy(themeGlassFrost = snapped) }
                                                }
                                            }
                                        )
                                        SettingsSegmentRow(
                                            title = "Glass Tone",
                                            options = ThickGlassPolarity.entries.toList(),
                                            selected = ThickGlassPolarity.fromId(settings.themeGlassPolarity),
                                            labelFor = { it.label },
                                            onSelect = { p -> settingsRepository.update { it.copy(themeGlassPolarity = p.id) } }
                                        )
                                        SetupChecklistRow(
                                            title = "Live Glass Refraction",
                                            subtitle = if (hasRefractionAccess) {
                                                "Active — refracting & blurring your live ColorOS wallpaper"
                                            } else {
                                                "Allow file & photo access once so Thick Glass refracts & blurs any ColorOS wallpaper automatically"
                                            },
                                            isComplete = hasRefractionAccess,
                                            actionLabel = if (hasRefractionAccess) "Active" else "Enable",
                                            onActionClick = {
                                                val hasMedia = ContextCompat.checkSelfPermission(
                                                    context,
                                                    Manifest.permission.READ_MEDIA_IMAGES
                                                ) == PackageManager.PERMISSION_GRANTED
                                                when {
                                                    hasRefractionAccess -> {
                                                        SystemWallpaperOpticalStore.bumpSyncRevision()
                                                        Toast.makeText(context, "Refraction synced", Toast.LENGTH_SHORT).show()
                                                    }
                                                    !hasMedia -> mediaPermissionLauncher.launch(Manifest.permission.READ_MEDIA_IMAGES)
                                                    !Environment.isExternalStorageManager() -> {
                                                        val appAllFiles = Intent(
                                                            Settings.ACTION_MANAGE_APP_ALL_FILES_ACCESS_PERMISSION,
                                                            Uri.parse("package:${context.packageName}")
                                                        )
                                                        runCatching { context.startActivity(appAllFiles) }.onFailure {
                                                            runCatching {
                                                                context.startActivity(Intent(Settings.ACTION_MANAGE_ALL_FILES_ACCESS_PERMISSION))
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        )
                                        SetupChecklistRow(
                                            title = "System Wallpaper",
                                            subtitle = "Set any 4K image as your ColorOS & Obsidian wallpaper",
                                            isComplete = true,
                                            actionLabel = "Set Image",
                                            onActionClick = {
                                                runCatching {
                                                    systemWallpaperPickerLauncher.launch(arrayOf("image/*"))
                                                }.onFailure {
                                                    val chooser = Intent.createChooser(
                                                        Intent(Intent.ACTION_SET_WALLPAPER),
                                                        "Choose Wallpaper"
                                                    )
                                                    runCatching { context.startActivity(chooser) }
                                                }
                                            }
                                        )
                                        SetupChecklistRow(
                                            title = "Recents Icon Sync",
                                            subtitle = "Select 'Obsidian Thick Glass' in ColorOS Icon Settings to match Recents.",
                                            isComplete = false,
                                            actionLabel = "Icon Settings",
                                            onActionClick = {
                                                val intent = Intent(Settings.ACTION_DISPLAY_SETTINGS)
                                                runCatching { context.startActivity(intent) }.onFailure {
                                                    runCatching { context.startActivity(Intent(Settings.ACTION_SETTINGS)) }
                                                }
                                            }
                                        )
                                    }

                                    PIXEL_CITY_THEME_ID -> {
                                        val atm = pixelAtmosphere
                                        val locSubtitle = when {
                                            !hasLocationPermission ->
                                                "Allow approximate location for real sunrise/sunset & live local weather"
                                            atm != null -> {
                                                val tempPart = atm.temperatureC?.let { "${it}°C · " } ?: ""
                                                val rise = PixelCityAtmosphereStore.formatMinutes12h(atm.sunriseMin)
                                                val set = PixelCityAtmosphereStore.formatMinutes12h(atm.sunsetMin)
                                                "Live · $tempPart${atm.weather.label} · $rise–$set"
                                            }
                                            else -> "Waiting for location fix — tap Sync"
                                        }
                                        SetupChecklistRow(
                                            title = "Location Sync",
                                            subtitle = locSubtitle,
                                            isComplete = hasLocationPermission && atm != null,
                                            actionLabel = if (hasLocationPermission) "Sync" else "Enable",
                                            onActionClick = {
                                                if (!hasLocationPermission) {
                                                    locationPermissionLauncher.launch(Manifest.permission.ACCESS_COARSE_LOCATION)
                                                } else {
                                                    scope.launch {
                                                        val ok = PixelCityAtmosphereStore.refreshIfStale(context, force = true)
                                                        Toast.makeText(
                                                            context,
                                                            if (ok) "Sky & weather updated" else "Could not refresh right now",
                                                            Toast.LENGTH_SHORT
                                                        ).show()
                                                    }
                                                }
                                            }
                                        )
                                        val liveWallpaperSubtitle = when {
                                            isPixelHomeWallpaperActive && isPixelLockWallpaperActive ->
                                                "Active on Home, Recents & Lock Screen (0% idle battery)"
                                            isPixelHomeWallpaperActive ->
                                                "Active on Home & Recents — apply to Home & Lock for Lock Screen vista"
                                            isPixelLockWallpaperActive ->
                                                "Lock Screen only — tap Apply and choose Home & Lock Screen for Recents"
                                            else ->
                                                "Apply to Home & Lock Screen so Nocturne 8-Bit appears in Recents & Lock Screen"
                                        }
                                        SetupChecklistRow(
                                            title = "Live System Wallpaper",
                                            subtitle = liveWallpaperSubtitle,
                                            isComplete = isPixelHomeWallpaperActive,
                                            actionLabel = if (isPixelHomeWallpaperActive) "Active" else "Apply",
                                            onActionClick = {
                                                val ok = PixelCityLiveWallpaperService.openLiveWallpaperPicker(context)
                                                if (!ok) {
                                                    Toast.makeText(
                                                        context,
                                                        "Open ColorOS Wallpaper settings to select Nocturne 8-Bit",
                                                        Toast.LENGTH_SHORT
                                                    ).show()
                                                }
                                            }
                                        )
                                        SettingsChipGridRow(
                                            title = "Time of Day",
                                            options = PixelCityTimeOfDay.entries.toList(),
                                            selected = PixelCityTimeOfDay.fromId(settings.themePixelTime),
                                            labelFor = { it.label },
                                            onSelect = { t -> settingsRepository.update { it.copy(themePixelTime = t.id) } }
                                        )
                                        SettingsChipGridRow(
                                            title = "Weather",
                                            options = PixelCityWeather.entries.toList(),
                                            selected = PixelCityWeather.fromId(settings.themePixelWeather),
                                            labelFor = { it.label },
                                            onSelect = { w -> settingsRepository.update { it.copy(themePixelWeather = w.id) } }
                                        )
                                        val todayCal = remember { java.util.Calendar.getInstance() }
                                        val todayYear = todayCal.get(java.util.Calendar.YEAR)
                                        val todayMonth = todayCal.get(java.util.Calendar.MONTH) + 1
                                        val todayDay = todayCal.get(java.util.Calendar.DAY_OF_MONTH)
                                        val selectedHolidayMode = PixelCityHoliday.fromId(settings.themePixelHoliday)
                                        val activeHolidayToday = selectedHolidayMode.resolveEffective(
                                            todayMonth,
                                            todayDay,
                                            todayYear
                                        )
                                        if (activeHolidayToday == PixelCityHoliday.CHRISTMAS) {
                                            Text(
                                                text = "Christmas adds cozy snowfall on Clear & Cloudy days",
                                                color = activeTheme.surfaces.settingsTextSecondary,
                                                fontSize = 11.5.sp,
                                                modifier = Modifier.padding(horizontal = 2.dp, vertical = 2.dp)
                                            )
                                        }
                                        SettingsSegmentRow(
                                            title = "Shelf Chrome",
                                            options = PixelCityChrome.entries.toList(),
                                            selected = PixelCityChrome.fromId(settings.themePixelChrome),
                                            labelFor = { it.label },
                                            onSelect = { c -> settingsRepository.update { it.copy(themePixelChrome = c.id) } }
                                        )
                                        val activeTodoMode = PixelCityTodoMode.fromId(settings.themePixelTodoMode)
                                        SettingsSegmentRow(
                                            title = "To-Do Display",
                                            options = PixelCityTodoMode.entries.toList(),
                                            selected = activeTodoMode,
                                            labelFor = { it.label },
                                            onSelect = { m -> settingsRepository.update { it.copy(themePixelTodoMode = m.id) } }
                                        )
                                        if (activeTodoMode.showQuestLog) {
                                            SettingsSliderRow(
                                                title = "Quest Log Opacity",
                                                value = settings.themePixelQuestOpacity,
                                                valueRange = 0f..1f,
                                                valueLabel = when {
                                                    settings.themePixelQuestOpacity <= 0.02f -> "Clear"
                                                    settings.themePixelQuestOpacity >= 0.98f -> "Solid"
                                                    else -> "${(settings.themePixelQuestOpacity * 100f).roundToInt()}%"
                                                },
                                                onValueChange = { v ->
                                                    val snapped = ((v * 20f).roundToInt() / 20f).coerceIn(0f, 1f)
                                                    if (snapped != settings.themePixelQuestOpacity) {
                                                        settingsRepository.update { it.copy(themePixelQuestOpacity = snapped) }
                                                    }
                                                }
                                            )
                                        }
                                        val activeHolidayHudToday = selectedHolidayMode.hudLabel(
                                            todayMonth,
                                            todayDay,
                                            todayYear
                                        )
                                        SettingsChipScrollRow(
                                            title = "Holiday Theme",
                                            options = PixelCityHoliday.entries.toList(),
                                            selected = selectedHolidayMode,
                                            labelFor = { it.label },
                                            onSelect = { h -> settingsRepository.update { it.copy(themePixelHoliday = h.id) } }
                                        )
                                        if (selectedHolidayMode == PixelCityHoliday.AUTO && activeHolidayHudToday != null) {
                                            val readableEvent = activeHolidayHudToday
                                                .lowercase(java.util.Locale.ENGLISH)
                                                .split(" ")
                                                .joinToString(" ") { word ->
                                                    word.replaceFirstChar { ch ->
                                                        if (ch.isLowerCase()) ch.titlecase(java.util.Locale.ENGLISH) else ch.toString()
                                                    }
                                                }
                                            Text(
                                                text = "Active today: $readableEvent",
                                                color = activeTheme.surfaces.settingsTextSecondary,
                                                fontSize = 11.5.sp,
                                                modifier = Modifier.padding(horizontal = 2.dp, vertical = 2.dp)
                                            )
                                        }
                                    }

                                    else -> {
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
                                                color = activeTheme.surfaces.settingsTextPrimary,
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
                                                    color = activeTheme.surfaces.settingsTextSecondary,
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
                            }
                        }
                    }
                }
            }

            // 3.5 Notification Badges
            item(key = "sec_badges") {
                SettingsSectionGroup(title = "Notification Badges", icon = LauncherIcons.WidgetsGrid) {
                    SetupChecklistRow(
                        title = "Notification Access",
                        subtitle = if (isNotificationAccessEnabled) {
                            "Active — showing live unread badges"
                        } else {
                            "ColorOS 17: App Info > ⋮ > Allow Restricted Settings if greyed out"
                        },
                        isComplete = isNotificationAccessEnabled,
                        actionLabel = if (isNotificationAccessEnabled) "Active" else "Enable",
                        onActionClick = {
                            runCatching {
                                context.startActivity(Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS))
                            }
                        }
                    )
                    if (!isNotificationAccessEnabled) {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(start = 13.dp, bottom = 2.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = "Open Obsidian App Info →",
                                color = activeTheme.palette.accent,
                                fontSize = 12.sp,
                                fontWeight = FontWeight.SemiBold,
                                modifier = Modifier
                                    .clip(RoundedCornerShape(8.dp))
                                    .clickable {
                                        runCatching {
                                            context.startActivity(
                                                Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS).apply {
                                                    data = Uri.fromParts("package", context.packageName, null)
                                                }
                                            )
                                        }
                                    }
                                    .padding(vertical = 3.dp, horizontal = 2.dp)
                            )
                        }
                    }
                    SettingsSegmentRow(
                        title = "Badge Style",
                        options = BadgeStyle.entries.toList(),
                        selected = BadgeStyle.fromId(settings.badgeStyle),
                        labelFor = { it.label },
                        onSelect = { b -> settingsRepository.update { it.copy(badgeStyle = b.id) } }
                    )
                }
            }

            // 4. Backup & Restore (SAF — user chooses any folder on phone)
            item(key = "sec_backup_restore") {
                SettingsSectionGroup(title = "Backup & Restore", icon = LauncherIcons.FolderOpen) {
                    Text(
                        text = "Saves pages, shelves, dock, tasks, routines, settings & WiZ zones.",
                        color = activeTheme.surfaces.settingsTextSecondary,
                        fontSize = 12.sp,
                        lineHeight = 15.5.sp,
                        modifier = Modifier.padding(horizontal = 2.dp, vertical = 2.dp)
                    )
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(top = 4.dp, bottom = 2.dp),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        BackupActionTile(
                            label = if (isBackupBusy) "Saving..." else "Export Backup",
                            icon = LauncherIcons.LayersStack,
                            enabled = !isBackupBusy,
                            isPrimary = true,
                            onClick = {
                                runCatching {
                                    exportBackupLauncher.launch("obsidian_backup_${LocalDate.now()}.json")
                                }
                            },
                            modifier = Modifier.weight(1f)
                        )
                        BackupActionTile(
                            label = if (isBackupBusy) "Loading..." else "Restore Backup",
                            icon = LauncherIcons.FolderOpen,
                            enabled = !isBackupBusy,
                            isPrimary = false,
                            onClick = {
                                runCatching {
                                    importBackupLauncher.launch(arrayOf("application/json", "*/*"))
                                }
                            },
                            modifier = Modifier.weight(1f)
                        )
                    }
                }
            }

            // 5. ColorOS 17 Setup
            item(key = "sec_coloros_checklist") {
                SettingsSectionGroup(title = "ColorOS 17 Setup", icon = LauncherIcons.SlidersTune) {
                    SetupChecklistRow(
                        title = "Set Default Home App",
                        subtitle = "Required for Home gesture & long-press app shortcuts",
                        isComplete = isDefaultHome,
                        actionLabel = if (isDefaultHome) "Change" else "Set Home",
                        onActionClick = {
                            runCatching {
                                roleLauncher.launch(HomeRoleHelper.createDefaultHomeIntent(context))
                            }
                        }
                    )
                    if (hasColorOsOneKeyLock) {
                        SetupChecklistRow(
                            title = "Double-Tap Lock (ColorOS Native)",
                            subtitle = "Uses built-in ColorOS One-Key Lock — zero Accessibility, safe for Google Pay",
                            isComplete = true,
                            actionLabel = "Ready",
                            actionEnabled = false,
                            onActionClick = {}
                        )
                    } else {
                        SetupChecklistRow(
                            title = "Modify System Settings (Double-Tap)",
                            subtitle = "Biometric-safe sleep lock without Accessibility Service (safe for Google Pay / UPI)",
                            isComplete = canWriteSettings,
                            actionLabel = if (canWriteSettings) "Ready" else "Enable",
                            onActionClick = {
                                HomeRoleHelper.openWriteSettings(context)
                            }
                        )
                    }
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
                        0.0f to activeTheme.surfaces.settingsHeaderTop,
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
                color = activeTheme.surfaces.settingsTextPrimary,
                fontSize = 21.sp,
                fontWeight = FontWeight.SemiBold,
                letterSpacing = (-0.35).sp
            )

            val isLightSettings = activeTheme.surfaces.isLightGlass
            ObsidianCircleIconButton(
                contentDescription = "Close",
                icon = LauncherIcons.Close,
                visualSize = 40.dp,
                iconSize = 19.dp,
                tint = activeTheme.surfaces.settingsTextPrimary.copy(alpha = 0.90f),
                topColor = if (isLightSettings) Color(0xCCFFFFFF) else Color(0x2EFFFFFF),
                bottomColor = if (isLightSettings) Color(0x99FFFFFF) else Color(0x1CFFFFFF),
                rimTop = if (isLightSettings) Color(0xE6FFFFFF) else Color(0x52FFFFFF),
                rimMid = if (isLightSettings) Color(0x2E18181B) else Color(0x16FFFFFF),
                rimBottom = if (isLightSettings) Color(0xB8FFFFFF) else Color(0x2EFFFFFF),
                onClick = onDismiss
            )
        }
    }
}

@Composable
private fun SettingsSectionGroup(
    title: String,
    icon: ImageVector? = null,
    content: @Composable ColumnScope.() -> Unit
) {
    val theme = LocalLauncherTheme.current
    val surfaces = theme.surfaces
    val palette = theme.palette
    val cardShape = RoundedCornerShape(24.dp)
    Column {
        Row(
            modifier = Modifier.padding(horizontal = 6.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(7.dp)
        ) {
            if (icon != null) {
                Icon(
                    imageVector = icon,
                    contentDescription = null,
                    tint = palette.accent.copy(alpha = 0.85f),
                    modifier = Modifier.size(14.dp)
                )
            }
            Text(
                text = title,
                color = surfaces.settingsTextPrimary.copy(alpha = 0.78f),
                fontSize = 12.5.sp,
                fontWeight = FontWeight.SemiBold,
                letterSpacing = 0.35.sp
            )
        }
        Spacer(modifier = Modifier.height(9.dp))
        if (surfaces.useThickMoldedGlass) {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .thickMoldedGlass(
                        cornerRadius = 24.dp,
                        frostLevel = 1f,
                        isLight = surfaces.isLightGlass,
                        subtle = false,
                        useBackdropRefraction = true
                    )
                    .clip(cardShape)
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp, vertical = 12.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp),
                    content = content
                )
            }
        } else {
            ObsidianGlassCard(
                shape = cardShape,
                topColor = surfaces.settingsCardTop,
                bottomColor = surfaces.settingsCardBottom,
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
}

@Composable
private fun BackupActionTile(
    label: String,
    icon: ImageVector,
    enabled: Boolean,
    isPrimary: Boolean,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val theme = LocalLauncherTheme.current
    val palette = theme.palette
    val surfaces = theme.surfaces
    val shape = RoundedCornerShape(16.dp)
    val bgBrush = if (isPrimary) {
        Brush.verticalGradient(listOf(palette.accent, palette.accentDeep))
    } else {
        Brush.verticalGradient(listOf(surfaces.settingsRowSelectedBg, surfaces.settingsRowBg))
    }
    val fg = if (isPrimary) palette.onAccent else surfaces.settingsTextPrimary
    Row(
        modifier = modifier
            .height(54.dp)
            .clip(shape)
            .background(bgBrush)
            .then(
                if (!isPrimary) {
                    Modifier.border(0.85.dp, surfaces.settingsOutlineSubtle, shape)
                } else {
                    Modifier
                }
            )
            .then(if (enabled) Modifier.clickable(onClick = onClick) else Modifier)
            .padding(horizontal = 12.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.Center
    ) {
        Icon(
            imageVector = icon,
            contentDescription = null,
            tint = if (enabled) fg else fg.copy(alpha = 0.5f),
            modifier = Modifier.size(16.dp)
        )
        Spacer(modifier = Modifier.width(7.dp))
        Text(
            text = label,
            color = if (enabled) fg else fg.copy(alpha = 0.5f),
            fontSize = 13.sp,
            fontWeight = FontWeight.SemiBold,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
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
    val surfaces = LocalLauncherTheme.current.surfaces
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
                color = if (enabled) surfaces.settingsTextPrimary else surfaces.settingsTextPrimary.copy(alpha = 0.45f),
                fontSize = 14.5.sp,
                fontWeight = FontWeight.Medium
            )
            Spacer(modifier = Modifier.height(1.dp))
            Text(
                text = subtitle,
                color = if (enabled) surfaces.settingsTextSecondary else surfaces.settingsTextSecondary.copy(alpha = 0.45f),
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
    val theme = LocalLauncherTheme.current
    val palette = theme.palette
    val surfaces = theme.surfaces
    val thumbProgressState = animateFloatAsState(
        targetValue = if (checked) 1f else 0f,
        animationSpec = spring(dampingRatio = 0.74f, stiffness = 560f),
        label = "obsidianSwitchThumb"
    )
    val travelPx = with(LocalDensity.current) { 20.dp.toPx() }
    val trackStartColor by animateColorAsState(
        targetValue = when {
            checked && enabled -> palette.accentDeep
            checked -> palette.accentDeep.copy(alpha = 0.35f)
            enabled -> surfaces.settingsControlTrackBg
            else -> surfaces.settingsControlTrackBg.copy(alpha = 0.55f)
        },
        animationSpec = tween(durationMillis = 180),
        label = "obsidianSwitchStart"
    )
    val trackEndColor by animateColorAsState(
        targetValue = when {
            checked && enabled -> palette.accent
            checked -> palette.accent.copy(alpha = 0.35f)
            enabled -> surfaces.settingsControlTrackBg
            else -> surfaces.settingsControlTrackBg.copy(alpha = 0.55f)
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
                    Modifier.border(0.75.dp, surfaces.settingsControlTrackBorder, CircleShape)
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
                        checked && enabled -> palette.onAccent
                        checked -> palette.onAccent.copy(alpha = 0.6f)
                        enabled -> if (surfaces.isLightGlass) Color.White else Color(0xFFB8C2D8)
                        else -> (if (surfaces.isLightGlass) Color.White else Color(0xFFB8C2D8)).copy(alpha = 0.45f)
                    }
                )
        )
    }
}

@Composable
private fun <T> SettingsChipScrollRow(
    title: String,
    options: List<T>,
    selected: T,
    labelFor: (T) -> String,
    onSelect: (T) -> Unit
) {
    val theme = LocalLauncherTheme.current
    val palette = theme.palette
    val surfaces = theme.surfaces
    val scrollState = rememberScrollState()
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(vertical = 4.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        Text(
            text = title,
            color = surfaces.settingsTextPrimary,
            fontSize = 14.sp,
            fontWeight = FontWeight.Medium,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(999.dp))
                .background(surfaces.settingsControlTrackBg)
                .border(0.75.dp, surfaces.settingsControlTrackBorder, RoundedCornerShape(999.dp))
                .horizontalScroll(scrollState)
                .padding(3.dp),
            horizontalArrangement = Arrangement.spacedBy(3.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            options.forEach { option ->
                val isSelected = option == selected
                val ink by animateColorAsState(
                    targetValue = if (isSelected) palette.onAccent else surfaces.settingsInactiveInk,
                    animationSpec = tween(durationMillis = 160),
                    label = "chipOptionInk"
                )
                Box(
                    modifier = Modifier
                        .height(34.dp)
                        .clip(RoundedCornerShape(999.dp))
                        .then(
                            if (isSelected) {
                                Modifier.background(
                                    Brush.verticalGradient(listOf(palette.accent, palette.accentDeep))
                                )
                            } else {
                                Modifier
                            }
                        )
                        .clickable(
                            interactionSource = remember { MutableInteractionSource() },
                            indication = null,
                            role = Role.Tab
                        ) { onSelect(option) }
                        .padding(horizontal = 13.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = labelFor(option),
                        color = ink,
                        fontSize = 12.5.sp,
                        fontWeight = if (isSelected) FontWeight.SemiBold else FontWeight.Medium,
                        style = TextStyle(fontFeatureSettings = "tnum"),
                        maxLines = 1,
                        softWrap = false
                    )
                }
            }
        }
    }
}

@Composable
private fun <T> SettingsSegmentRow(
    title: String,
    options: List<T>,
    selected: T,
    labelFor: (T) -> String,
    onSelect: (T) -> Unit,
    stacked: Boolean = options.any { labelFor(it).length > 5 } ||
        (options.size >= 3 && options.any { labelFor(it).length > 3 })
) {
    val theme = LocalLauncherTheme.current
    val palette = theme.palette
    val surfaces = theme.surfaces
    val rawIndex = options.indexOf(selected)
    val hasSelection = rawIndex >= 0
    val selectedIndex = rawIndex.coerceAtLeast(0)
    val animatedIndexState = animateFloatAsState(
        targetValue = selectedIndex.toFloat(),
        animationSpec = spring(dampingRatio = 0.78f, stiffness = 520f),
        label = "segmentSlideIdx"
    )
    val density = LocalDensity.current
    val pillCount = options.size.coerceAtLeast(1)

    val trackContent: @Composable (Modifier, androidx.compose.ui.unit.Dp, androidx.compose.ui.unit.TextUnit) -> Unit = { trackMod, hDp, fSp ->
        BoxWithConstraints(
            modifier = trackMod
                .height(hDp)
                .clip(RoundedCornerShape(999.dp))
                .background(surfaces.settingsControlTrackBg)
                .border(0.75.dp, surfaces.settingsControlTrackBorder, RoundedCornerShape(999.dp))
                .padding(3.dp)
        ) {
            val segWidthDp = maxWidth / pillCount
            val segWidthPx = with(density) { segWidthDp.toPx() }

            if (hasSelection) {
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
                                    palette.accent,
                                    palette.accentDeep
                                )
                            )
                        )
                )
            }

            Row(modifier = Modifier.fillMaxSize()) {
                options.forEach { option ->
                    val isSelected = option == selected
                    val ink by animateColorAsState(
                        targetValue = if (isSelected) palette.onAccent else surfaces.settingsInactiveInk,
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
                            ) { onSelect(option) }
                            .padding(horizontal = 8.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = labelFor(option),
                            color = ink,
                            fontSize = fSp,
                            fontWeight = if (isSelected) FontWeight.SemiBold else FontWeight.Medium,
                            style = TextStyle(fontFeatureSettings = "tnum"),
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                    }
                }
            }
        }
    }

    if (stacked) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(vertical = 6.dp)
        ) {
            Text(
                text = title,
                color = surfaces.settingsTextPrimary,
                fontSize = 14.5.sp,
                fontWeight = FontWeight.Medium
            )
            Spacer(modifier = Modifier.height(8.dp))
            trackContent(Modifier.fillMaxWidth(), 40.dp, 13.sp)
        }
    } else {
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
                color = surfaces.settingsTextPrimary,
                fontSize = 14.5.sp,
                fontWeight = FontWeight.Medium,
                modifier = Modifier.padding(end = 12.dp)
            )
            trackContent(Modifier.width(152.dp), 36.dp, 12.5.sp)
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
    val theme = LocalLauncherTheme.current
    val sliderPalette = theme.palette
    val surfaces = theme.surfaces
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
                color = surfaces.settingsTextPrimary,
                fontSize = 14.5.sp,
                fontWeight = FontWeight.Medium
            )
            ObsidianPillChip(
                label = valueLabel,
                neutralBg = surfaces.settingsControlTrackBg,
                neutralBorder = surfaces.settingsControlTrackBorder,
                neutralFg = surfaces.settingsTextPrimary
            )
        }
        Slider(
            value = value,
            onValueChange = onValueChange,
            valueRange = valueRange,
            steps = 9,
            colors = SliderDefaults.colors(
                thumbColor = if (surfaces.isLightGlass) sliderPalette.accentDeep else Color.White,
                activeTrackColor = sliderPalette.accent,
                inactiveTrackColor = surfaces.settingsControlTrackBg,
                activeTickColor = sliderPalette.onAccent.copy(alpha = 0.35f),
                inactiveTickColor = surfaces.settingsControlTrackBorder
            )
        )
    }
}

@Composable
private fun <T> SettingsChipGridRow(
    title: String,
    options: List<T>,
    selected: T,
    labelFor: (T) -> String,
    onSelect: (T) -> Unit,
    columns: Int = 3
) {
    val theme = LocalLauncherTheme.current
    val palette = theme.palette
    val surfaces = theme.surfaces
    val rows = remember(options, columns) { options.chunked(columns.coerceAtLeast(1)) }

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(vertical = 6.dp)
    ) {
        Text(
            text = title,
            color = surfaces.settingsTextPrimary,
            fontSize = 14.sp,
            fontWeight = FontWeight.Medium
        )
        Spacer(modifier = Modifier.height(8.dp))
        Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
            rows.forEach { rowItems ->
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    rowItems.forEach { option ->
                        val isSelected = option == selected
                        val chipShape = RoundedCornerShape(999.dp)
                        Box(
                            modifier = Modifier
                                .weight(1f)
                                .height(38.dp)
                                .clip(chipShape)
                                .then(
                                    if (isSelected) {
                                        Modifier.background(
                                            Brush.verticalGradient(
                                                listOf(palette.accent, palette.accentDeep)
                                            )
                                        )
                                    } else {
                                        Modifier
                                            .background(surfaces.settingsControlTrackBg)
                                            .border(0.75.dp, surfaces.settingsControlTrackBorder, chipShape)
                                    }
                                )
                                .clickable(
                                    interactionSource = remember { MutableInteractionSource() },
                                    indication = null,
                                    role = Role.Tab
                                ) { onSelect(option) }
                                .padding(horizontal = 8.dp),
                            contentAlignment = Alignment.Center
                        ) {
                            Text(
                                text = labelFor(option),
                                color = if (isSelected) palette.onAccent else surfaces.settingsTextPrimary,
                                fontSize = 12.5.sp,
                                fontWeight = if (isSelected) FontWeight.SemiBold else FontWeight.Medium,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                    }
                    repeat((columns - rowItems.size).coerceAtLeast(0)) {
                        Spacer(modifier = Modifier.weight(1f))
                    }
                }
            }
        }
    }
}

@Composable
private fun LauncherThemeConfigCard(
    themeSpec: LauncherThemeSpec,
    summary: String,
    selected: Boolean,
    expanded: Boolean,
    onActivate: () -> Unit,
    onToggleExpand: () -> Unit,
    content: @Composable ColumnScope.() -> Unit
) {
    val theme = LocalLauncherTheme.current
    val palette = theme.palette
    val surfaces = theme.surfaces
    val shape = RoundedCornerShape(16.dp)
    val chevronRot by animateFloatAsState(
        targetValue = if (expanded) 180f else 0f,
        animationSpec = tween(durationMillis = 180),
        label = "themeChevronRot"
    )

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(if (selected) surfaces.settingsRowSelectedBg else surfaces.settingsRowBg)
            .then(
                if (selected) {
                    Modifier.border(0.95.dp, palette.accentBorder, shape)
                } else {
                    Modifier.border(0.65.dp, surfaces.settingsOutlineSubtle.copy(alpha = 0.55f), shape)
                }
            )
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .heightIn(min = 62.dp)
                .clickable {
                    if (selected) onToggleExpand() else onActivate()
                }
                .padding(start = 12.dp, end = 10.dp, top = 10.dp, bottom = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            // 4-color preview swatch pill
            Row(
                modifier = Modifier
                    .clip(RoundedCornerShape(10.dp))
                    .border(0.75.dp, surfaces.settingsOutlineSubtle, RoundedCornerShape(10.dp))
                    .background(if (surfaces.isLightGlass) Color(0x1818181B) else Color(0x22000000))
                    .padding(3.dp),
                horizontalArrangement = Arrangement.spacedBy(2.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                themeSpec.previewSwatches.take(4).forEach { swatch ->
                    Box(
                        modifier = Modifier
                            .width(9.dp)
                            .height(26.dp)
                            .clip(RoundedCornerShape(4.dp))
                            .background(swatch)
                    )
                }
            }

            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = themeSpec.name,
                    color = surfaces.settingsTextPrimary,
                    fontSize = 14.sp,
                    fontWeight = FontWeight.SemiBold,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Text(
                    text = summary,
                    color = surfaces.settingsTextSecondary,
                    fontSize = 11.5.sp,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
            }

            // Expand/configure toggle — always works even when theme is inactive
            Box(
                modifier = Modifier
                    .size(32.dp)
                    .clip(CircleShape)
                    .background(surfaces.settingsControlTrackBg)
                    .border(0.65.dp, surfaces.settingsControlTrackBorder, CircleShape)
                    .clickable(onClick = onToggleExpand),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = LauncherIcons.ChevronDown,
                    contentDescription = if (expanded) "Collapse theme settings" else "Expand theme settings",
                    tint = surfaces.settingsTextPrimary,
                    modifier = Modifier
                        .size(16.dp)
                        .graphicsLayer { rotationZ = chevronRot }
                )
            }

            if (selected) {
                Box(
                    modifier = Modifier
                        .size(22.dp)
                        .clip(CircleShape)
                        .background(palette.accent),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(
                        imageVector = LauncherIcons.Check,
                        contentDescription = "Active theme",
                        tint = palette.onAccent,
                        modifier = Modifier.size(13.dp)
                    )
                }
            } else {
                Box(
                    modifier = Modifier
                        .size(20.dp)
                        .border(1.25.dp, surfaces.settingsOutlineSubtle, CircleShape)
                )
            }
        }

        AnimatedVisibility(
            visible = expanded,
            enter = expandVertically(animationSpec = tween(durationMillis = 200)),
            exit = shrinkVertically(animationSpec = tween(durationMillis = 160))
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(start = 12.dp, end = 12.dp, bottom = 12.dp),
                verticalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(0.75.dp)
                        .background(surfaces.settingsOutlineSubtle.copy(alpha = 0.45f))
                )
                Spacer(modifier = Modifier.height(4.dp))
                if (!selected) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(bottom = 6.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = "Viewing inactive theme",
                            color = surfaces.settingsTextSecondary,
                            fontSize = 12.sp,
                            fontWeight = FontWeight.Medium
                        )
                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(999.dp))
                                .background(palette.accent)
                                .clickable(onClick = onActivate)
                                .padding(horizontal = 12.dp, vertical = 5.dp),
                            contentAlignment = Alignment.Center
                        ) {
                            Text(
                                text = "Activate",
                                color = palette.onAccent,
                                fontSize = 11.5.sp,
                                fontWeight = FontWeight.SemiBold
                            )
                        }
                    }
                }
                content()
            }
        }
    }
}

@Composable
private fun IconPackOptionRow(
    label: String,
    subtitle: String,
    selected: Boolean,
    onClick: () -> Unit
) {
    val theme = LocalLauncherTheme.current
    val palette = theme.palette
    val surfaces = theme.surfaces
    val shape = RoundedCornerShape(16.dp)
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .heightIn(min = 52.dp)
            .clip(shape)
            .background(if (selected) surfaces.settingsRowSelectedBg else surfaces.settingsRowBg)
            .then(
                if (selected) {
                    Modifier.border(0.85.dp, palette.accentBorder, shape)
                } else {
                    Modifier.border(0.65.dp, surfaces.settingsOutlineSubtle.copy(alpha = 0.55f), shape)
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
                color = surfaces.settingsTextPrimary,
                fontSize = 14.sp,
                fontWeight = FontWeight.Medium,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis
            )
            Text(
                text = subtitle,
                color = surfaces.settingsTextSecondary,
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
                    .background(palette.accent),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = LauncherIcons.Check,
                    contentDescription = "Selected",
                    tint = palette.onAccent,
                    modifier = Modifier.size(13.dp)
                )
            }
        } else {
            Box(
                modifier = Modifier
                    .size(20.dp)
                    .border(1.25.dp, surfaces.settingsOutlineSubtle, CircleShape)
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
    val theme = LocalLauncherTheme.current
    val palette = theme.palette
    val surfaces = theme.surfaces
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .heightIn(min = 52.dp)
            .padding(vertical = 5.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(12.dp)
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
                            if (isComplete) palette.statusSuccess else surfaces.settingsOutlineSubtle
                        )
                )
                Text(
                    text = title,
                    color = surfaces.settingsTextPrimary,
                    fontSize = 14.5.sp,
                    fontWeight = FontWeight.Medium,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
            }
            Spacer(modifier = Modifier.height(2.dp))
            Text(
                text = subtitle,
                color = surfaces.settingsTextSecondary,
                fontSize = 12.sp,
                lineHeight = 15.5.sp,
                modifier = Modifier.padding(start = 13.dp)
            )
        }

        if (isComplete) {
            Row(
                modifier = Modifier
                    .widthIn(min = 96.dp)
                    .height(34.dp)
                    .clip(RoundedCornerShape(999.dp))
                    .background(palette.statusSuccessSoft)
                    .then(
                        if (actionEnabled) Modifier.clickable(onClick = onActionClick) else Modifier
                    )
                    .padding(horizontal = 13.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.Center
            ) {
                Icon(
                    imageVector = LauncherIcons.Check,
                    contentDescription = null,
                    tint = palette.statusSuccessText,
                    modifier = Modifier.size(13.dp)
                )
                Spacer(modifier = Modifier.width(5.dp))
                Text(
                    text = actionLabel,
                    color = palette.statusSuccessText,
                    fontSize = 12.sp,
                    fontWeight = FontWeight.SemiBold,
                    maxLines = 1
                )
            }
        } else {
            Box(
                modifier = Modifier
                    .widthIn(min = 96.dp)
                    .height(34.dp)
                    .clip(RoundedCornerShape(999.dp))
                    .background(
                        Brush.verticalGradient(
                            listOf(
                                palette.accent,
                                palette.accentDeep
                            )
                        )
                    )
                    .then(if (actionEnabled) Modifier.clickable(onClick = onActionClick) else Modifier)
                    .padding(horizontal = 13.dp),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = actionLabel,
                    color = palette.onAccent,
                    fontSize = 12.sp,
                    fontWeight = FontWeight.SemiBold,
                    maxLines = 1
                )
            }
        }
    }
}
