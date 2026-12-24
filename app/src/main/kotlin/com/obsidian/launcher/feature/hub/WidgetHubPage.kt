package com.obsidian.launcher.feature.hub

import android.appwidget.AppWidgetHostView
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProviderInfo
import android.graphics.Outline
import android.provider.Settings
import android.view.HapticFeedbackConstants
import android.view.View
import android.view.ViewOutlineProvider
import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.combinedClickable
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.gestures.detectTapGestures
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
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.boundsInRoot
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.platform.LocalViewConfiguration
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.viewinterop.AndroidView
import com.obsidian.launcher.core.model.GridItem
import com.obsidian.launcher.core.model.WizHubState
import com.obsidian.launcher.core.model.WizRoomState
import com.obsidian.launcher.core.model.WizScenePreset
import com.obsidian.launcher.core.model.WizZoneOption
import com.obsidian.launcher.core.widgets.LauncherWidgetHost
import com.obsidian.launcher.core.widgets.LauncherWidgetHostView
import com.obsidian.launcher.core.widgets.ScaledWidgetContainer
import com.obsidian.launcher.core.widgets.WidgetCatalogCache
import com.obsidian.launcher.core.widgets.WidgetSizeCalculator
import com.obsidian.launcher.feature.home.homeTilePointerGesture
import com.obsidian.launcher.ui.components.ObsidianSpatialCard
import com.obsidian.launcher.ui.components.RectHolder
import com.obsidian.launcher.ui.glass.GlassColors
import com.obsidian.launcher.ui.glass.LauncherIcons
import com.obsidian.launcher.ui.theme.LocalLauncherTheme
import kotlin.math.roundToInt

private val WarmAmber = Color(0xFFFBBF24)
private val WarmRoomBg = Brush.horizontalGradient(listOf(Color(0x24FBBF24), Color(0x6619191F)))
private val WarmRoomBorder = Brush.horizontalGradient(listOf(Color(0x4DFBBF24), Color(0x24FFFFFF)))
private val WarmSliderFill = Brush.horizontalGradient(listOf(Color(0xFFDCDCE2), WarmAmber))
private val ShimmerEasing = CubicBezierEasing(0.35f, 0f, 0.25f, 1f)
private val WizEaseOut = CubicBezierEasing(0.16f, 1f, 0.30f, 1f)

private fun obsidianShimmerBrush(
    progress: Float?,
    base: Color = Color(0x10FFFFFF),
    peak: Color = Color(0x22FFFFFF)
): Brush {
    if (progress == null) return SolidColor(base)
    val startX = progress * 600f
    return Brush.linearGradient(
        colors = listOf(base, peak, base),
        start = Offset(startX - 240f, 0f),
        end = Offset(startX + 240f, 110f)
    )
}

@Composable
internal fun WizLightsCard(
    state: WizHubState,
    onRefresh: () -> Unit,
    onTogglePower: (Int, Boolean) -> Unit,
    onChangeBrightness: (Int, Int) -> Unit,
    onSelectScene: (Int, WizScenePreset) -> Unit,
    onSelectZone: (Int, String) -> Unit,
    onCaptureZone: (Int, String) -> Unit,
    onOpenWizApp: () -> Unit,
    headerModifier: Modifier = Modifier
) {
    val context = LocalContext.current
    val isSkeleton = !state.hasSyncedLive && state.isOnHomeWifi && (state.isScanning || !state.hasAttemptedSync)
    val animationsEnabled = remember(context) {
        runCatching {
            Settings.Global.getFloat(
                context.contentResolver,
                Settings.Global.ANIMATOR_DURATION_SCALE,
                1f
            ) > 0f
        }.getOrDefault(true)
    }
    // Strict 1 Hz LTPO safety: infinite shimmer clock only enters composition while syncing live state
    val shimmerProgress: Float? = if (isSkeleton && animationsEnabled) {
        val transition = rememberInfiniteTransition(label = "wiz_skeleton")
        transition.animateFloat(
            initialValue = -0.6f,
            targetValue = 1.6f,
            animationSpec = infiniteRepeatable(
                animation = tween(1350, easing = ShimmerEasing),
                repeatMode = RepeatMode.Restart
            ),
            label = "shimmer_x"
        ).value
    } else {
        null
    }

    ObsidianSpatialCard(
        cornerRadius = 26.dp,
        stackedOnGlass = true,
        modifier = Modifier
            .fillMaxWidth()
            .clickable(
                interactionSource = remember { MutableInteractionSource() },
                indication = null,
                role = Role.Button,
                onClickLabel = "Open WiZ V2",
                onClick = onOpenWizApp
            )
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp)
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(30.dp)
                    .then(headerModifier),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Icon(
                    imageVector = LauncherIcons.LightBulb,
                    contentDescription = null,
                    tint = if (!isSkeleton && state.rooms.any { it.isOn }) WarmAmber else Color(0xFFF5F5F7),
                    modifier = Modifier.size(16.dp)
                )
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    text = "Lights",
                    color = Color(0xFFF5F5F7),
                    fontSize = 15.sp,
                    fontWeight = FontWeight.SemiBold,
                    letterSpacing = (-0.2).sp,
                    modifier = Modifier.weight(1f)
                )
                Row(
                    modifier = Modifier
                        .height(24.dp)
                        .clip(RoundedCornerShape(999.dp))
                        .background(Color(0x14FFFFFF))
                        .border(0.75.dp, Color(0x24FFFFFF), RoundedCornerShape(999.dp))
                        .clickable(role = Role.Button, onClick = onRefresh)
                        .padding(horizontal = 9.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(5.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .size(6.dp)
                            .clip(CircleShape)
                            .background(
                                when {
                                    isSkeleton -> Color(0x4DFFFFFF)
                                    state.isOnHomeWifi && state.rooms.isNotEmpty() -> GlassColors.StatusSuccess
                                    else -> Color(0x55FFFFFF)
                                }
                            )
                    )
                    Text(
                        text = when {
                            isSkeleton -> "Syncing"
                            state.isScanning -> "Scanning"
                            state.isOnHomeWifi && state.rooms.isNotEmpty() -> "Home Wi-Fi"
                            state.isOnHomeWifi -> "Local"
                            else -> "Away"
                        },
                        color = Color(0xCCFFFFFF),
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Medium
                    )
                }
                Spacer(modifier = Modifier.width(6.dp))
                Box(
                    modifier = Modifier
                        .height(24.dp)
                        .clip(RoundedCornerShape(999.dp))
                        .background(Color(0x18FFFFFF))
                        .clickable(role = Role.Button, onClick = onOpenWizApp)
                        .padding(horizontal = 9.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = "WiZ \u2197",
                        color = Color(0xFFE8E8EC),
                        fontSize = 11.sp,
                        fontWeight = FontWeight.SemiBold
                    )
                }
            }

            Spacer(modifier = Modifier.height(12.dp))

            if (!state.isOnHomeWifi || state.rooms.isEmpty()) {
                Text(
                    text = if (!state.isOnHomeWifi) {
                        "Connect to home Wi-Fi for instant controls"
                    } else if (state.isScanning) {
                        "Discovering WiZ lights on your home network\u2026"
                    } else {
                        "No WiZ lights responded yet \u2014 tap Home Wi-Fi to retry or launch WiZ V2"
                    },
                    color = Color(0x88FFFFFF),
                    fontSize = 12.5.sp
                )
                Spacer(modifier = Modifier.height(10.dp))
                Box(
                    modifier = Modifier
                        .height(34.dp)
                        .clip(RoundedCornerShape(999.dp))
                        .background(GlassColors.Accent)
                        .clickable(role = Role.Button, onClick = onOpenWizApp)
                        .padding(horizontal = 16.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = "Open WiZ V2",
                        color = Color(0xFF0E0E11),
                        fontSize = 12.5.sp,
                        fontWeight = FontWeight.SemiBold
                    )
                }
            } else {
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    state.rooms.forEach { room ->
                        WizRoomTile(
                            room = room,
                            isSkeleton = isSkeleton,
                            shimmerProgress = shimmerProgress,
                            onTogglePower = { onTogglePower(room.roomId, !room.isOn) },
                            onChangeBrightness = { dim -> onChangeBrightness(room.roomId, dim) },
                            onSelectScene = { preset -> onSelectScene(room.roomId, preset) },
                            onSelectZone = { zoneId -> onSelectZone(room.roomId, zoneId) },
                            onCaptureZone = { zoneId -> onCaptureZone(room.roomId, zoneId) }
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun WizRoomTile(
    room: WizRoomState,
    isSkeleton: Boolean,
    shimmerProgress: Float?,
    onTogglePower: () -> Unit,
    onChangeBrightness: (Int) -> Unit,
    onSelectScene: (WizScenePreset) -> Unit,
    onSelectZone: (String) -> Unit,
    onCaptureZone: (String) -> Unit
) {
    val view = LocalView.current
    val shape = RoundedCornerShape(18.dp)
    var localDim by remember(room.roomId, room.dimming) { mutableFloatStateOf(room.dimming.toFloat()) }

    val liveAlpha by animateFloatAsState(
        targetValue = if (isSkeleton) 0f else 1f,
        animationSpec = tween(220, easing = WizEaseOut),
        label = "wiz_live_alpha"
    )
    val warmAlpha by animateFloatAsState(
        targetValue = if (!isSkeleton && room.isOn) 1f else 0f,
        animationSpec = tween(260, easing = WizEaseOut),
        label = "wiz_warm_alpha"
    )
    val showSkeletonLayer = isSkeleton || liveAlpha < 0.99f
    val shimmerBrush = if (showSkeletonLayer) obsidianShimmerBrush(shimmerProgress) else null
    val trackShimmerBrush = if (showSkeletonLayer) {
        obsidianShimmerBrush(shimmerProgress, base = Color(0x14FFFFFF), peak = Color(0x28FFFFFF))
    } else null

    val useThickGlass = LocalLauncherTheme.current.surfaces.useThickMoldedGlass
    val tileBgModifier = if (useThickGlass) {
        val wellBrush = remember {
            Brush.verticalGradient(listOf(Color(0xBD1E2028), Color(0xAD15171E)))
        }
        val wellRim = remember {
            Brush.linearGradient(listOf(Color(0x38FFFFFF), Color(0x16FFFFFF), Color(0x22FFFFFF)))
        }
        Modifier
            .clip(shape)
            .background(wellBrush)
            .border(0.85.dp, wellRim, shape)
    } else {
        Modifier
            .clip(shape)
            .background(Color(0x6619191F))
            .border(0.75.dp, Color(0x1EFFFFFF), shape)
    }

    Box(
        modifier = Modifier
            .fillMaxWidth()
            .then(tileBgModifier)
    ) {
        if (warmAlpha > 0.005f) {
            Box(
                modifier = Modifier
                    .matchParentSize()
                    .graphicsLayer { alpha = warmAlpha }
                    .background(WarmRoomBg, shape)
                    .border(0.85.dp, WarmRoomBorder, shape)
            )
        }

        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(12.dp)
        ) {
            // Row 1 (32.dp): Room Name (always live) + Status/% + Power Pill
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(32.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = room.name,
                    color = Color(0xFFF5F5F7),
                    fontSize = 14.sp,
                    fontWeight = FontWeight.SemiBold
                )
                Spacer(modifier = Modifier.width(8.dp))
                Box(contentAlignment = Alignment.CenterStart) {
                    if (liveAlpha > 0.01f) {
                        Text(
                            text = when {
                                !room.isOn -> "Off"
                                room.activeZoneLabel != null -> "${localDim.roundToInt()}% \u00B7 ${room.activeZoneLabel}"
                                else -> "${localDim.roundToInt()}%"
                            },
                            color = if (room.isOn) Color(0xB3FBBF24) else Color(0x5CFFFFFF),
                            fontSize = 12.sp,
                            fontWeight = FontWeight.Medium,
                            style = TextStyle(fontFeatureSettings = "tnum"),
                            modifier = Modifier.graphicsLayer { alpha = liveAlpha }
                        )
                    }
                    if (showSkeletonLayer && shimmerBrush != null) {
                        Box(
                            modifier = Modifier
                                .size(width = 52.dp, height = 12.dp)
                                .graphicsLayer { alpha = 1f - liveAlpha }
                                .clip(RoundedCornerShape(999.dp))
                                .background(shimmerBrush)
                        )
                    }
                }
                Spacer(modifier = Modifier.weight(1f))
                Box(contentAlignment = Alignment.Center) {
                    if (liveAlpha > 0.01f) {
                        Box(
                            modifier = Modifier
                                .size(width = 50.dp, height = 28.dp)
                                .graphicsLayer { alpha = liveAlpha }
                                .clip(RoundedCornerShape(999.dp))
                                .background(if (room.isOn) Color(0x2EFBBF24) else Color(0x14FFFFFF))
                                .border(
                                    width = 0.9.dp,
                                    color = if (room.isOn) Color(0x8CFBBF24) else Color(0x24FFFFFF),
                                    shape = RoundedCornerShape(999.dp)
                                )
                                .clickable(enabled = !isSkeleton, role = Role.Switch) {
                                    view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
                                    onTogglePower()
                                },
                            contentAlignment = Alignment.Center
                        ) {
                            Icon(
                                imageVector = LauncherIcons.PowerGlyph,
                                contentDescription = if (room.isOn) "Turn off ${room.name}" else "Turn on ${room.name}",
                                tint = if (room.isOn) WarmAmber else Color(0x78FFFFFF),
                                modifier = Modifier.size(14.dp)
                            )
                        }
                    }
                    if (showSkeletonLayer && shimmerBrush != null) {
                        Box(
                            modifier = Modifier
                                .size(width = 50.dp, height = 28.dp)
                                .graphicsLayer { alpha = 1f - liveAlpha }
                                .clip(RoundedCornerShape(999.dp))
                                .background(shimmerBrush)
                                .border(0.75.dp, Color(0x16FFFFFF), RoundedCornerShape(999.dp))
                        )
                    }
                }
            }

            Spacer(modifier = Modifier.height(8.dp))

            // Row 2 (26.dp): Slim 6.dp Horizontal Brightness Slider (10% - 100%)
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(26.dp),
                contentAlignment = Alignment.CenterStart
            ) {
                if (liveAlpha > 0.01f) {
                    BoxWithConstraints(
                        modifier = Modifier
                            .fillMaxSize()
                            .graphicsLayer { alpha = liveAlpha }
                            .pointerInput(room.roomId, isSkeleton) {
                                if (isSkeleton) return@pointerInput
                                detectTapGestures { offset ->
                                    val frac = (offset.x / size.width.coerceAtLeast(1)).coerceIn(0f, 1f)
                                    val dim = (10f + frac * 90f).roundToInt()
                                    localDim = dim.toFloat()
                                    onChangeBrightness(dim)
                                }
                            }
                            .pointerInput(room.roomId, isSkeleton) {
                                if (isSkeleton) return@pointerInput
                                detectHorizontalDragGestures(
                                    onHorizontalDrag = { change, _ ->
                                        change.consume()
                                        val frac = (change.position.x / size.width.coerceAtLeast(1)).coerceIn(0f, 1f)
                                        localDim = 10f + frac * 90f
                                    },
                                    onDragEnd = {
                                        onChangeBrightness(localDim.roundToInt())
                                    }
                                )
                            },
                        contentAlignment = Alignment.CenterStart
                    ) {
                        val frac = ((localDim - 10f) / 90f).coerceIn(0f, 1f)
                        val thumbSize = 16.dp
                        val usableW = (maxWidth - thumbSize).coerceAtLeast(1.dp)
                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(6.dp)
                                .clip(RoundedCornerShape(999.dp))
                                .background(Color(0x1CFFFFFF))
                        )
                        Box(
                            modifier = Modifier
                                .fillMaxWidth(frac.coerceAtLeast(0.05f))
                                .height(6.dp)
                                .clip(RoundedCornerShape(999.dp))
                                .then(
                                    if (room.isOn) Modifier.background(WarmSliderFill)
                                    else Modifier.background(Color(0x38FFFFFF))
                                )
                        )
                        Box(
                            modifier = Modifier
                                .padding(start = usableW * frac)
                                .size(thumbSize)
                                .clip(CircleShape)
                                .background(Color(0xFFF5F5F7))
                        )
                    }
                }
                if (showSkeletonLayer && trackShimmerBrush != null) {
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(6.dp)
                            .graphicsLayer { alpha = 1f - liveAlpha }
                            .clip(RoundedCornerShape(999.dp))
                            .background(trackShimmerBrush)
                    )
                }
            }

            Spacer(modifier = Modifier.height(8.dp))

            // Row 3 (32.dp): Bifurcated Vibe Well | Hairline | Architectural Light-Group Keycaps
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(32.dp)
            ) {
                if (liveAlpha > 0.01f) {
                    Row(
                        modifier = Modifier
                            .fillMaxSize()
                            .graphicsLayer { alpha = liveAlpha },
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        VibeSegmentedWell(
                            room = room,
                            enabled = !isSkeleton,
                            onSelectScene = { preset ->
                                view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
                                onSelectScene(preset)
                            },
                            modifier = Modifier
                                .weight(if (room.hasZones) 1.08f else 1f)
                                .fillMaxHeight()
                        )
                        if (room.hasZones) {
                            Spacer(modifier = Modifier.width(4.5.dp))
                            Box(
                                modifier = Modifier
                                    .width(1.dp)
                                    .height(14.dp)
                                    .background(if (room.isOn) Color(0x24FFFFFF) else Color(0x18FFFFFF))
                            )
                            Spacer(modifier = Modifier.width(4.5.dp))
                            LightGroupKeycapRow(
                                room = room,
                                enabled = !isSkeleton,
                                onSelectZone = { zoneId ->
                                    view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
                                    onSelectZone(zoneId)
                                },
                                onCaptureZone = { zoneId ->
                                    view.performHapticFeedback(HapticFeedbackConstants.LONG_PRESS)
                                    onCaptureZone(zoneId)
                                },
                                modifier = Modifier
                                    .weight(0.92f)
                                    .fillMaxHeight()
                            )
                        }
                    }
                }
                if (showSkeletonLayer && shimmerBrush != null) {
                    Row(
                        modifier = Modifier
                            .fillMaxSize()
                            .graphicsLayer { alpha = 1f - liveAlpha },
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Row(
                            modifier = Modifier
                                .weight(if (room.hasZones) 1.08f else 1f)
                                .fillMaxHeight()
                                .clip(RoundedCornerShape(999.dp))
                                .background(Color(0x4009090D))
                                .padding(3.dp),
                            horizontalArrangement = Arrangement.spacedBy(2.dp)
                        ) {
                            repeat(2) {
                                Box(
                                    modifier = Modifier
                                        .weight(1f)
                                        .fillMaxHeight()
                                        .clip(RoundedCornerShape(999.dp))
                                        .background(shimmerBrush)
                                )
                            }
                        }
                        if (room.hasZones) {
                            Spacer(modifier = Modifier.width(4.5.dp))
                            Box(
                                modifier = Modifier
                                    .width(1.dp)
                                    .height(14.dp)
                                    .background(Color(0x14FFFFFF))
                            )
                            Spacer(modifier = Modifier.width(4.5.dp))
                            Row(
                                modifier = Modifier
                                    .weight(0.92f)
                                    .fillMaxHeight()
                                    .clip(RoundedCornerShape(10.dp))
                                    .background(Color(0x4009090D))
                                    .border(0.75.dp, Color(0x16FFFFFF), RoundedCornerShape(10.dp))
                                    .padding(2.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Box(
                                    modifier = Modifier
                                        .weight(1f)
                                        .fillMaxHeight()
                                        .clip(RoundedCornerShape(8.dp))
                                        .background(shimmerBrush)
                                )
                                Spacer(modifier = Modifier.width(1.dp))
                                Box(
                                    modifier = Modifier
                                        .width(1.dp)
                                        .height(16.dp)
                                        .background(Color(0x14FFFFFF))
                                )
                                Spacer(modifier = Modifier.width(1.dp))
                                Box(
                                    modifier = Modifier
                                        .weight(1f)
                                        .fillMaxHeight()
                                        .clip(RoundedCornerShape(8.dp))
                                        .background(shimmerBrush)
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun VibeSegmentedWell(
    room: WizRoomState,
    enabled: Boolean,
    onSelectScene: (WizScenePreset) -> Unit,
    modifier: Modifier = Modifier
) {
    Row(
        modifier = modifier
            .clip(RoundedCornerShape(999.dp))
            .background(if (room.isOn) Color(0x4709090D) else Color(0x3D09090D))
            .padding(3.dp),
        horizontalArrangement = Arrangement.spacedBy(2.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        WizScenePreset.entries.forEach { preset ->
            val active = room.isOn && room.activeSceneId == preset.sceneId
            val dotColor = when (preset) {
                WizScenePreset.COZY -> when {
                    active -> WarmAmber
                    room.isOn -> Color(0x73FBBF24)
                    else -> Color(0x45FBBF24)
                }
                WizScenePreset.DAYLIGHT -> when {
                    active -> Color(0xFFF5F5F7)
                    room.isOn -> Color(0x66F5F5F7)
                    else -> Color(0x3DF5F5F7)
                }
            }
            val labelColor = when {
                active -> Color(0xFFF5F5F7)
                room.isOn -> Color(0x80FFFFFF)
                else -> Color(0x66FFFFFF)
            }
            Box(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxHeight()
                    .clip(RoundedCornerShape(999.dp))
                    .then(
                        if (active) {
                            Modifier
                                .background(Color(0x26FFFFFF))
                                .border(0.75.dp, Color(0x52FFFFFF), RoundedCornerShape(999.dp))
                        } else {
                            Modifier
                        }
                    )
                    .clickable(enabled = enabled, role = Role.Button) {
                        onSelectScene(preset)
                    },
                contentAlignment = Alignment.Center
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(4.5.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .size(5.dp)
                            .clip(CircleShape)
                            .background(dotColor)
                    )
                    Text(
                        text = preset.label,
                        color = labelColor,
                        fontSize = 11.sp,
                        fontWeight = if (active) FontWeight.SemiBold else FontWeight.Medium,
                        maxLines = 1,
                        softWrap = false
                    )
                }
            }
        }
    }
}

@Composable
private fun LightGroupKeycapRow(
    room: WizRoomState,
    enabled: Boolean,
    onSelectZone: (String) -> Unit,
    onCaptureZone: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    val housingShape = RoundedCornerShape(10.dp)
    val anyZoneActive = room.isOn && room.activeZoneId != null
    val housingFill = if (room.isOn) Color(0x4709090D) else Color(0x3D09090D)
    val housingBorder = if (room.isOn) Color(0x22FFFFFF) else Color(0x18FFFFFF)
    val seamColor = if (anyZoneActive) Color(0x0EFFFFFF) else Color(0x1CFFFFFF)

    // Linked 2-way architectural rocker housing: signals mutual exclusivity while
    // keeping both halves recessed/neutral when full-room lights are active
    Row(
        modifier = modifier
            .clip(housingShape)
            .background(housingFill)
            .border(0.75.dp, housingBorder, housingShape)
            .padding(2.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        room.zones.forEachIndexed { index, zone: WizZoneOption ->
            if (index > 0) {
                Spacer(modifier = Modifier.width(1.dp))
                Box(
                    modifier = Modifier
                        .width(1.dp)
                        .height(16.dp)
                        .background(seamColor)
                )
                Spacer(modifier = Modifier.width(1.dp))
            }
            val active = room.isOn && room.activeZoneId == zone.id
            val halfShape = RoundedCornerShape(8.dp)
            val labelColor = when {
                active -> WarmAmber
                room.isOn -> Color(0x88FFFFFF)
                else -> Color(0x62FFFFFF)
            }
            val slitColor = when {
                active -> WarmAmber
                room.isOn -> Color(0x29FFFFFF)
                else -> Color(0x18FFFFFF)
            }
            Box(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxHeight()
                    .clip(halfShape)
                    .then(
                        if (active) {
                            Modifier
                                .background(Color(0x28FBBF24))
                                .border(0.85.dp, Color(0x8CFBBF24), halfShape)
                        } else {
                            Modifier
                        }
                    )
                    .combinedClickable(
                        enabled = enabled,
                        role = Role.Button,
                        onClick = { onSelectZone(zone.id) },
                        onLongClick = { onCaptureZone(zone.id) }
                    ),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = zone.label,
                    color = labelColor,
                    fontSize = 11.sp,
                    fontWeight = if (active) FontWeight.SemiBold else FontWeight.Medium,
                    maxLines = 1,
                    softWrap = false,
                    modifier = Modifier.padding(bottom = 3.dp)
                )
                Box(
                    modifier = Modifier
                        .align(Alignment.BottomCenter)
                        .padding(bottom = 2.5.dp)
                        .size(width = 14.dp, height = 2.dp)
                        .clip(RoundedCornerShape(999.dp))
                        .background(slitColor)
                )
            }
        }
    }
}

@Composable
internal fun HubHostedWidgetSlot(
    widget: GridItem.WidgetItem,
    widgetHost: LauncherWidgetHost,
    isPagerScrollingProvider: () -> Boolean,
    onLongPressWidget: (GridItem.WidgetItem, Boolean, Rect) -> Unit,
    onActivatePlaceholderWidget: (GridItem.WidgetItem, AppWidgetProviderInfo) -> Unit,
    onWidgetDragStart: ((Float, Float) -> Unit)? = null,
    onWidgetDragMove: ((Float, Float) -> Unit)? = null,
    onWidgetDragEnd: ((Boolean) -> Unit)? = null
) {
    val context = LocalContext.current
    val density = LocalDensity.current
    val haptic = LocalHapticFeedback.current
    val viewConfig = LocalViewConfiguration.current
    val appWidgetManager = remember(context) { AppWidgetManager.getInstance(context) }
    val providerInfo = remember(widget.appWidgetId) {
        if (widget.appWidgetId > 0) appWidgetManager.getAppWidgetInfo(widget.appWidgetId) else null
    }
    val hasConfigure = providerInfo?.configure != null
    val boundsHolder = remember { RectHolder() }
    val currentOnLongPress by rememberUpdatedState {
        haptic.performHapticFeedback(HapticFeedbackType.LongPress)
        onLongPressWidget(widget, hasConfigure, boundsHolder.rect)
    }
    val currentDragStart by rememberUpdatedState(onWidgetDragStart)
    val currentDragMove by rememberUpdatedState(onWidgetDragMove)
    val currentDragEnd by rememberUpdatedState(onWidgetDragEnd)

    val slotHeightDp = remember(widget.providerPackage, widget.rowSpan) {
        when (widget.providerPackage) {
            "com.google.android.keep" -> 310.dp
            "com.samsung.android.oneconnect" -> 276.dp
            else -> (widget.rowSpan.coerceIn(1, 5) * 92).dp
        }
    }

    if (providerInfo != null) {
        BoxWithConstraints(
            modifier = Modifier
                .fillMaxWidth()
                .height(slotHeightDp)
        ) {
            val wWidth = maxWidth
            val wHeight = maxHeight
            val contentScale = WidgetSizeCalculator.contentScaleForSpan(widget.colSpan, widget.rowSpan)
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
                            hv.onWidgetDragStart = currentDragStart?.let { { wx, wy -> currentDragStart?.invoke(wx, wy) } }
                            hv.onWidgetDragMove = currentDragMove?.let { { wx, wy -> currentDragMove?.invoke(wx, wy) } }
                            hv.onWidgetDragEnd = currentDragEnd?.let { { cancelled -> currentDragEnd?.invoke(cancelled) } }
                            hv.isPagerScrollingProvider = isPagerScrollingProvider
                        }
                        WidgetSizeCalculator.updateSize(
                            hostView,
                            virtualWidthDp.toFloat(),
                            virtualHeightDp.toFloat()
                        )
                        container.addView(hostView)
                        container.tag = Pair(virtualWidthDp, virtualHeightDp)
                        container
                    },
                    update = { container ->
                        val hostView = container.getChildAt(0) as? AppWidgetHostView
                        (hostView as? LauncherWidgetHostView)?.also { hv ->
                            hv.onLongPressWidget = { currentOnLongPress() }
                            hv.onWidgetDragStart = currentDragStart?.let { { wx, wy -> currentDragStart?.invoke(wx, wy) } }
                            hv.onWidgetDragMove = currentDragMove?.let { { wx, wy -> currentDragMove?.invoke(wx, wy) } }
                            hv.onWidgetDragEnd = currentDragEnd?.let { { cancelled -> currentDragEnd?.invoke(cancelled) } }
                            hv.isPagerScrollingProvider = isPagerScrollingProvider
                        }
                        val curTag = Pair(virtualWidthDp, virtualHeightDp)
                        val prevTag = container.tag as? Pair<*, *>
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
                        .onGloballyPositioned { boundsHolder.rect = it.boundsInRoot() }
                        .clip(RoundedCornerShape(24.dp))
                )
            }
        }
    } else {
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
                value = WidgetCatalogCache.getOrLoadGroups(context).asSequence()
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
            if (value == null) value = WidgetCatalogCache.loadAppIcon(context, widget.providerPackage)
        }
        ObsidianSpatialCard(
            cornerRadius = 24.dp,
            stackedOnGlass = true,
            modifier = Modifier
                .fillMaxWidth()
                .height(82.dp)
                .onGloballyPositioned { boundsHolder.rect = it.boundsInRoot() }
                .then(
                    if (onWidgetDragStart != null) {
                        Modifier.homeTilePointerGesture(
                            enabled = !isPagerScrollingProvider(),
                            touchSlop = viewConfig.touchSlop,
                            getBounds = { boundsHolder.rect },
                            onTap = { matchingProvider?.let { onActivatePlaceholderWidget(widget, it) } },
                            onLongPressHold = { currentOnLongPress() },
                            onStartDrag = { pos -> currentDragStart?.invoke(pos.x, pos.y) },
                            onDragMove = { pos, _ -> currentDragMove?.invoke(pos.x, pos.y) },
                            onDragEnd = { currentDragEnd?.invoke(false) },
                            onDragCancel = { currentDragEnd?.invoke(true) }
                        )
                    } else {
                        Modifier.combinedClickable(
                            interactionSource = remember { MutableInteractionSource() },
                            indication = null,
                            onClick = { matchingProvider?.let { onActivatePlaceholderWidget(widget, it) } },
                            onLongClick = { currentOnLongPress() }
                        )
                    }
                )
        ) {
            Row(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(horizontal = 16.dp),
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
                        text = if (matchingProvider != null) "Tap to activate" else "Provider unavailable",
                        color = GlassColors.TextSecondary,
                        fontSize = 11.5.sp
                    )
                }
            }
        }
    }
}
