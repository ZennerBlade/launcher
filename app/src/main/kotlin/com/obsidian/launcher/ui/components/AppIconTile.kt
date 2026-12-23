package com.obsidian.launcher.ui.components

import android.graphics.Rect as AndroidRect
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.produceState
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.FilterQuality
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.Shadow
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.obsidian.launcher.core.icons.IconResolver
import com.obsidian.launcher.core.model.AppEntry
import com.obsidian.launcher.core.model.ComponentKey
import com.obsidian.launcher.core.model.IconSurface
import com.obsidian.launcher.core.model.LauncherSettings
import com.obsidian.launcher.ui.glass.GlassColors
import kotlin.math.roundToInt

/**
 * Single shared icon resolver hook with synchronous RAM cache hit initialization
 * (zero first-frame monogram flash and zero composition-phase SnapshotStateMap mutation).
 */
@Composable
fun rememberResolvedIcon(
    key: ComponentKey,
    iconResolver: IconResolver,
    settings: LauncherSettings,
    surface: IconSurface = IconSurface.HOME,
    customIconUri: String? = null,
    sizePx: Int = 192
): ImageBitmap? {
    val cached = iconResolver.getCachedIcon(
        key = key,
        surface = surface,
        activeIconPack = settings.activeIconPack,
        applyPackToDrawer = settings.applyPackToDrawer,
        materialYouMonochrome = settings.materialYouMonochrome,
        customIconUri = customIconUri,
        sizePx = sizePx
    )
    val bitmap by produceState<ImageBitmap?>(
        initialValue = cached,
        key,
        surface,
        settings.activeIconPack,
        settings.applyPackToDrawer,
        settings.materialYouMonochrome,
        customIconUri,
        sizePx
    ) {
        value = cached ?: iconResolver.resolveIcon(
            key = key,
            surface = surface,
            activeIconPack = settings.activeIconPack,
            applyPackToDrawer = settings.applyPackToDrawer,
            materialYouMonochrome = settings.materialYouMonochrome,
            customIconUri = customIconUri,
            sizePx = sizePx
        )
    }
    return cached ?: bitmap
}

/**
 * Unified app icon tile across Home, Dock, Folders, Spotlight Context Menu, and App Drawer.
 */
@Composable
fun AppIconImage(
    bitmap: ImageBitmap?,
    label: String,
    size: Dp,
    modifier: Modifier = Modifier,
    cornerRadius: Dp = 14.dp,
    showPlaceholder: Boolean = true
) {
    val tileShape = RoundedCornerShape(cornerRadius)
    if (bitmap != null) {
        Image(
            bitmap = bitmap,
            contentDescription = label,
            contentScale = ContentScale.Fit,
            filterQuality = FilterQuality.High,
            modifier = modifier
                .size(size)
                .clip(tileShape)
        )
    } else if (showPlaceholder) {
        Box(
            modifier = modifier
                .size(size)
                .clip(tileShape)
                .background(
                    Brush.linearGradient(
                        listOf(Color(0x66242426), Color(0x66141416))
                    )
                )
                .border(1.dp, GlassColors.SpecularSide, tileShape),
            contentAlignment = Alignment.Center
        ) {
            Text(
                text = label.firstOrNull()?.uppercaseChar()?.toString() ?: "?",
                color = GlassColors.TextPrimary,
                fontSize = (size.value * 0.36f).coerceIn(10f, 22f).sp,
                fontWeight = FontWeight.SemiBold
            )
        }
    } else {
        Spacer(modifier = modifier.size(size))
    }
}

/**
 * Shared shadowed workspace / folder-grid label preserving readability across wallpapers.
 */
@Composable
fun HomeIconLabel(
    text: String,
    modifier: Modifier = Modifier,
    fontSize: Float = 11.5f
) {
    Text(
        text = text,
        color = Color(0xFFF8FAFC),
        fontSize = fontSize.sp,
        fontWeight = FontWeight.Medium,
        maxLines = 1,
        overflow = TextOverflow.Ellipsis,
        textAlign = TextAlign.Center,
        style = TextStyle(
            shadow = Shadow(
                color = Color(0xA6000000),
                offset = Offset(0f, 1.5f),
                blurRadius = 3f
            )
        ),
        modifier = modifier.fillMaxWidth()
    )
}

/**
 * Shared miniature icon grid (2x2 for <= 4 apps, 3x3 for > 4 apps) used by both Home
 * [StackedFolderIcon] and Page Overview cards.
 */
@Composable
fun FolderMiniGrid(
    keys: List<ComponentKey>,
    iconResolver: IconResolver,
    settings: LauncherSettings,
    allAppsByKey: Map<ComponentKey, AppEntry>,
    miniSize: Dp,
    miniRadius: Dp,
    cellGap: Dp,
    innerPad: Dp,
    iconSizePx: Int = 96,
    gridDim: Int = if (keys.size > 4) 3 else 2,
    modifier: Modifier = Modifier
) {
    val safeDim = gridDim.coerceIn(2, 3)
    Column(
        modifier = modifier
            .fillMaxSize()
            .padding(innerPad),
        verticalArrangement = Arrangement.spacedBy(cellGap)
    ) {
        for (rowIdx in 0 until safeDim) {
            Row(
                horizontalArrangement = Arrangement.spacedBy(cellGap),
                verticalAlignment = Alignment.CenterVertically
            ) {
                for (colIdx in 0 until safeDim) {
                    val slotKey = keys.getOrNull(rowIdx * safeDim + colIdx)
                    if (slotKey != null) {
                        val bmp = rememberResolvedIcon(
                            key = slotKey,
                            iconResolver = iconResolver,
                            settings = settings,
                            sizePx = iconSizePx
                        )
                        val appLabel = allAppsByKey[slotKey]?.label ?: slotKey.packageName
                        AppIconImage(
                            bitmap = bmp,
                            label = appLabel,
                            size = miniSize,
                            cornerRadius = miniRadius
                        )
                    } else {
                        Spacer(modifier = Modifier.size(miniSize))
                    }
                }
            }
        }
    }
}

fun Rect.toAndroidRect(): AndroidRect? =
    if (this == Rect.Zero) null else AndroidRect(
        left.roundToInt(),
        top.roundToInt(),
        right.roundToInt(),
        bottom.roundToInt()
    )
