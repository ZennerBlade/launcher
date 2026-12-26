package com.obsidian.launcher.feature.drawer

import android.view.HapticFeedbackConstants
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.combinedClickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.grid.LazyGridState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shadow
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.layout.LayoutCoordinates
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.util.lerp
import com.obsidian.launcher.core.icons.IconResolver
import com.obsidian.launcher.core.model.AppEntry
import com.obsidian.launcher.core.model.IconSurface
import com.obsidian.launcher.core.model.LauncherSettings
import com.obsidian.launcher.feature.home.homeTilePointerGesture
import com.obsidian.launcher.ui.components.AppIconImage
import com.obsidian.launcher.ui.components.rememberResolvedIcon
import com.obsidian.launcher.ui.glass.GlassColors
import com.obsidian.launcher.ui.theme.LocalLauncherTheme
import com.obsidian.launcher.ui.theme.pixelcity.PixelCityChrome
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.platform.LocalViewConfiguration
import kotlin.math.roundToInt

/**
 * Unblurred borderless foreground Depth-of-Field spotlight layer composed only while scrubbing.
 */
@Composable
fun SpotlightGridOverlay(
    gridState: LazyGridState,
    matchingByKey: Map<Any, AppEntry>,
    spotlightProgressProvider: () -> Float,
    contentStartPadding: Dp,
    gridScale: Float = 1f,
    settings: LauncherSettings,
    iconResolver: IconResolver,
    onLaunchApp: (AppEntry) -> Unit,
    modifier: Modifier = Modifier
) {
    if (matchingByKey.isEmpty()) return

    val density = LocalDensity.current
    val layoutInfo = gridState.layoutInfo
    val visibleItems = layoutInfo.visibleItemsInfo
    val startPadPx = with(density) { contentStartPadding.roundToPx() }
    val topPadPx = layoutInfo.beforeContentPadding
    val viewportCenterX = layoutInfo.viewportSize.width * 0.5f
    val viewportCenterY = layoutInfo.viewportSize.height * 0.5f

    Box(
        modifier = modifier
            .fillMaxSize()
            .clipToBounds()
    ) {
        for (info in visibleItems) {
            val app = matchingByKey[info.key] ?: continue
            key(app.key) {
                val widthDp = with(density) { info.size.width.toDp() }
                val heightDp = with(density) { info.size.height.toDp() }

                Box(
                    modifier = Modifier
                        .offset {
                            val baseX = info.offset.x + startPadPx
                            val baseY = info.offset.y + topPadPx
                            if (gridScale == 1f) {
                                IntOffset(baseX, baseY)
                            } else {
                                val halfW = info.size.width * 0.5f
                                val halfH = info.size.height * 0.5f
                                val scaledX = viewportCenterX + ((baseX + halfW) - viewportCenterX) * gridScale - halfW
                                val scaledY = viewportCenterY + ((baseY + halfH) - viewportCenterY) * gridScale - halfH
                                IntOffset(scaledX.roundToInt(), scaledY.roundToInt())
                            }
                        }
                        .size(width = widthDp, height = heightDp)
                        .graphicsLayer {
                            val p = spotlightProgressProvider().coerceIn(0f, 1f)
                            val s = gridScale * lerp(1f, 1.08f, p)
                            scaleX = s
                            scaleY = s
                            translationY = lerp(0f, -3.dp.toPx(), p)
                        },
                    contentAlignment = Alignment.Center
                ) {
                    DrawerAppCell(
                        app = app,
                        settings = settings,
                        iconResolver = iconResolver,
                        onClick = { onLaunchApp(app) },
                        onLongClick = null,
                        elevatedLabelShadow = true,
                        showPlaceholder = false,
                        isSpotlight = true
                    )
                }
            }
        }
    }
}

/**
 * Shared drawer app cell used by both the 120Hz LazyVerticalGrid and [SpotlightGridOverlay].
 */
@Composable
internal fun DrawerAppCell(
    app: AppEntry,
    settings: LauncherSettings,
    iconResolver: IconResolver,
    onClick: () -> Unit,
    onLongClick: ((LayoutCoordinates) -> Unit)?,
    modifier: Modifier = Modifier,
    elevatedLabelShadow: Boolean = false,
    showPlaceholder: Boolean = true,
    isSpotlight: Boolean = false,
    isDragEnabled: Boolean = true,
    onStartDrag: ((Offset) -> Unit)? = null,
    onDragMove: ((Offset, Float) -> Unit)? = null,
    onDragEnd: (() -> Unit)? = null,
    onDragCancel: (() -> Unit)? = null
) {
    val view = LocalView.current
    val viewConfig = LocalViewConfiguration.current
    val theme = LocalLauncherTheme.current
    val surfaces = theme.surfaces
    val usePixelChrome = surfaces.usePixelChrome
    val isRpgChrome = usePixelChrome && PixelCityChrome.fromId(surfaces.pixelChromeStyle) == PixelCityChrome.RPG
    val coordsHolder = remember { arrayOfNulls<LayoutCoordinates>(1) }
    val boundsHolder = remember { com.obsidian.launcher.ui.components.RectHolder() }
    var isGesturePressed by remember { mutableStateOf(false) }

    val iconBitmap = rememberResolvedIcon(
        key = app.key,
        iconResolver = iconResolver,
        settings = settings,
        surface = IconSurface.DRAWER
    )
    val iconSizeDp = (52f * settings.iconScale.coerceIn(0.75f, 1.25f)).dp
    val iconCornerRadius = if (surfaces.useThickMoldedGlass || usePixelChrome) {
        theme.icons.defaultCornerRadius
    } else {
        16.dp
    }
    val labelStyle = when {
        usePixelChrome -> {
            TextStyle(
                shadow = Shadow(
                    color = Color(0xCC04060E),
                    offset = Offset(0f, 1.5f),
                    blurRadius = 0f
                )
            )
        }
        surfaces.useThickMoldedGlass && surfaces.isLightGlass -> {
            if (elevatedLabelShadow) {
                TextStyle(
                    shadow = Shadow(
                        color = Color(0xB8FFFFFF),
                        offset = Offset(0f, 1.5f),
                        blurRadius = 6f
                    )
                )
            } else {
                TextStyle.Default
            }
        }
        surfaces.useThickMoldedGlass -> {
            TextStyle(
                shadow = Shadow(
                    color = if (elevatedLabelShadow) Color(0xD9050505) else Color(0xB8000000),
                    offset = if (elevatedLabelShadow) Offset(0f, 3f) else Offset(0f, 1.5f),
                    blurRadius = if (elevatedLabelShadow) 10f else 4f
                )
            )
        }
        elevatedLabelShadow -> {
            TextStyle(
                shadow = Shadow(
                    color = Color(0xD9050505),
                    offset = Offset(0f, 3f),
                    blurRadius = 10f
                )
            )
        }
        else -> TextStyle.Default
    }

    val cellInteraction = remember { MutableInteractionSource() }
    val isInteractionPressed by cellInteraction.collectIsPressedAsState()
    val isPressed = isInteractionPressed || isGesturePressed
    val slotShape = remember { RoundedCornerShape(8.dp) }
    val showReticle = usePixelChrome && (isPressed || isSpotlight)

    val pixelSlotModifier = if (usePixelChrome) {
        val fillCol = if (isRpgChrome) Color(0x78101830) else Color(0x520D1429)
        val borderCol = if (isRpgChrome) Color(0x4CB0C0EB) else Color(0x28A8BEF5)
        Modifier
            .graphicsLayer {
                if (isPressed) {
                    scaleX = 0.96f
                    scaleY = 0.96f
                }
            }
            .clip(slotShape)
            .background(fillCol)
            .border(1.dp, borderCol, slotShape)
            .drawWithContent {
                drawContent()
                if (showReticle) {
                    drawRect(color = Color(0x22F2BA5A))
                    val stroke = 2.dp.toPx()
                    val arm = 7.dp.toPx()
                    val gold = Color(0xFFF2BA5A)
                    // Top-left L
                    drawRect(gold, Offset(0f, 0f), Size(arm, stroke))
                    drawRect(gold, Offset(0f, 0f), Size(stroke, arm))
                    // Top-right L
                    drawRect(gold, Offset(size.width - arm, 0f), Size(arm, stroke))
                    drawRect(gold, Offset(size.width - stroke, 0f), Size(stroke, arm))
                    // Bottom-left L
                    drawRect(gold, Offset(0f, size.height - stroke), Size(arm, stroke))
                    drawRect(gold, Offset(0f, size.height - arm), Size(stroke, arm))
                    // Bottom-right L
                    drawRect(gold, Offset(size.width - arm, size.height - stroke), Size(arm, stroke))
                    drawRect(gold, Offset(size.width - stroke, size.height - arm), Size(stroke, arm))
                }
            }
    } else {
        Modifier
    }

    Column(
        modifier = modifier
            .fillMaxWidth()
            .onGloballyPositioned { coords ->
                coordsHolder[0] = coords
                if (coords.isAttached) {
                    val topLeft = coords.localToRoot(Offset.Zero)
                    boundsHolder.rect = androidx.compose.ui.geometry.Rect(
                        left = topLeft.x,
                        top = topLeft.y,
                        right = topLeft.x + coords.size.width,
                        bottom = topLeft.y + coords.size.height
                    )
                }
            }
            .then(pixelSlotModifier)
            .then(
                if (onStartDrag != null) {
                    Modifier.homeTilePointerGesture(
                        enabled = isDragEnabled,
                        touchSlop = viewConfig.touchSlop,
                        getBounds = { boundsHolder.rect },
                        onPressChanged = { isGesturePressed = it },
                        onTap = onClick,
                        onLongPressHold = {
                            view.performHapticFeedback(HapticFeedbackConstants.LONG_PRESS)
                            coordsHolder[0]?.let { onLongClick?.invoke(it) }
                        },
                        onStartDrag = { rootPos -> onStartDrag(rootPos) },
                        onDragMove = { rootPos, vx -> onDragMove?.invoke(rootPos, vx) },
                        onDragEnd = { onDragEnd?.invoke() },
                        onDragCancel = { onDragCancel?.invoke() }
                    )
                } else {
                    Modifier.combinedClickable(
                        interactionSource = cellInteraction,
                        indication = null,
                        onClick = onClick,
                        onLongClick = if (onLongClick != null) {
                            {
                                view.performHapticFeedback(HapticFeedbackConstants.LONG_PRESS)
                                coordsHolder[0]?.let(onLongClick)
                            }
                        } else {
                            null
                        }
                    )
                }
            )
            .padding(
                horizontal = if (usePixelChrome) 5.dp else 4.dp,
                vertical = if (usePixelChrome) 8.dp else 6.dp
            ),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        AppIconImage(
            bitmap = iconBitmap,
            label = app.label,
            size = iconSizeDp,
            cornerRadius = iconCornerRadius,
            showPlaceholder = showPlaceholder
        )

        if (settings.showDrawerLabels) {
            Spacer(modifier = Modifier.height(6.dp))
            Text(
                text = app.label,
                color = surfaces.drawerTextPrimary,
                fontSize = 12.5.sp,
                fontWeight = FontWeight.Medium,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
                textAlign = TextAlign.Center,
                style = labelStyle,
                modifier = Modifier.fillMaxWidth()
            )
        }
    }
}
