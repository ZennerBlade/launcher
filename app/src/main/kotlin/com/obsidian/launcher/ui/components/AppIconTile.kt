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
import com.obsidian.launcher.core.model.GridItem.FolderEntry
import com.obsidian.launcher.core.model.IconSurface
import com.obsidian.launcher.core.model.LauncherSettings
import com.obsidian.launcher.core.shortcuts.AppShortcutRepository
import com.obsidian.launcher.ui.glass.GlassColors
import com.obsidian.launcher.ui.theme.LocalLauncherTheme
import kotlin.math.roundToInt

/**
 * Resolves a pinned Android shortcut icon (using bespoke Thick Glass shortcut artwork
 * when mapped, otherwise falling back to the app's native shortcut drawable).
 */
@Composable
fun rememberResolvedShortcutIcon(
    key: ComponentKey,
    shortcutId: String?,
    label: String,
    iconResolver: IconResolver,
    appShortcutRepository: AppShortcutRepository?,
    allAppsByKey: Map<ComponentKey, AppEntry>,
    settings: LauncherSettings,
    surface: IconSurface = IconSurface.HOME,
    customIconUri: String? = null,
    sizePx: Int = 192,
    initialFallback: ImageBitmap? = null
): ImageBitmap? {
    val fallback = rememberResolvedIcon(
        key = key,
        iconResolver = iconResolver,
        settings = settings,
        surface = surface,
        customIconUri = customIconUri,
        sizePx = sizePx
    )
    if (shortcutId == null || appShortcutRepository == null) return fallback
    val userHandle = allAppsByKey[key]?.userHandle ?: android.os.Process.myUserHandle()
    val cachedShortcut = appShortcutRepository.peekCachedPinnedShortcutIcon(
        packageName = key.packageName,
        shortcutId = shortcutId,
        activeThemeId = settings.activeThemeId,
        sizePx = sizePx
    )
    val shortcutBmp by produceState<ImageBitmap?>(
        initialValue = cachedShortcut ?: initialFallback,
        key,
        shortcutId,
        label,
        settings.activeThemeId,
        sizePx
    ) {
        value = cachedShortcut ?: appShortcutRepository.resolvePinnedShortcutIcon(
            packageName = key.packageName,
            shortcutId = shortcutId,
            label = label,
            userHandle = userHandle,
            activeThemeId = settings.activeThemeId,
            sizePx = sizePx
        ) ?: initialFallback
    }
    return cachedShortcut ?: shortcutBmp ?: initialFallback ?: fallback
}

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
        sizePx = sizePx,
        activeThemeId = settings.activeThemeId
    )
    val bitmap by produceState<ImageBitmap?>(
        initialValue = cached,
        key,
        surface,
        settings.activeIconPack,
        settings.applyPackToDrawer,
        settings.materialYouMonochrome,
        settings.activeThemeId,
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
            sizePx = sizePx,
            activeThemeId = settings.activeThemeId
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
    cornerRadius: Dp = LocalLauncherTheme.current.icons.defaultCornerRadius,
    showPlaceholder: Boolean = true
) {
    val tileShape = RoundedCornerShape(cornerRadius)
    val filterQuality = if (LocalLauncherTheme.current.icons.useNearestFilter) {
        FilterQuality.None
    } else {
        FilterQuality.High
    }
    if (bitmap != null) {
        Image(
            bitmap = bitmap,
            contentDescription = label,
            contentScale = ContentScale.Fit,
            filterQuality = filterQuality,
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
    val palette = LocalLauncherTheme.current.palette
    Text(
        text = text,
        color = palette.wallpaperLabel,
        fontSize = fontSize.sp,
        fontWeight = FontWeight.Medium,
        maxLines = 1,
        overflow = TextOverflow.Ellipsis,
        textAlign = TextAlign.Center,
        style = TextStyle(
            shadow = Shadow(
                color = palette.wallpaperLabelShadow,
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
    unreadCounts: Map<String, Int> = emptyMap(),
    badgeStyle: BadgeStyle = BadgeStyle.OFF,
    entries: List<FolderEntry> = keys.map { FolderEntry(it) },
    appShortcutRepository: AppShortcutRepository? = null,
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
                    val slotEntry = entries.getOrNull(rowIdx * safeDim + colIdx)
                    if (slotEntry != null) {
                        val appLabel = slotEntry.shortcutLabel
                            ?: allAppsByKey[slotEntry.appKey]?.label
                            ?: slotEntry.appKey.packageName
                        val bmp = rememberResolvedShortcutIcon(
                            key = slotEntry.appKey,
                            shortcutId = slotEntry.shortcutId,
                            label = appLabel,
                            iconResolver = iconResolver,
                            appShortcutRepository = appShortcutRepository,
                            allAppsByKey = allAppsByKey,
                            settings = settings,
                            sizePx = iconSizePx
                        )
                        val count = if (slotEntry.shortcutId == null) {
                            unreadCounts[slotEntry.appKey.packageName] ?: 0
                        } else 0
                        BadgedAppIcon(
                            bitmap = bmp,
                            label = appLabel,
                            packageName = slotEntry.appKey.packageName,
                            size = miniSize,
                            badgeCount = count,
                            badgeStyle = badgeStyle,
                            cornerRadius = miniRadius,
                            isMini = true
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
