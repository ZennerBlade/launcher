package com.obsidian.launcher.core.model

import android.content.ComponentName
import android.os.UserHandle
import androidx.compose.runtime.Immutable
import com.obsidian.launcher.ui.theme.ThemeRegistry

@Immutable
data class ComponentKey(
    val packageName: String,
    val className: String,
    val userSerial: Long = 0L
) {
    fun toComponentName(): ComponentName = ComponentName(packageName, className)

    fun toStorageString(): String = "$packageName/$className#$userSerial"
}

@Immutable
data class AppEntry(
    val key: ComponentKey,
    val label: String,
    val sortLetter: Char,
    val versionCode: Long,
    val userHandle: UserHandle
)

@Immutable
data class WorkspacePage(
    val pageId: Int
)

sealed interface GridItem {
    val id: Long
    val pageId: Int
    val col: Int
    val row: Int

    @Immutable
    data class AppShortcut(
        override val id: Long,
        override val pageId: Int,
        override val col: Int,
        override val row: Int,
        val appKey: ComponentKey,
        val label: String,
        val customIconUri: String? = null,
        val shortcutId: String? = null
    ) : GridItem

    @Immutable
    data class FolderEntry(
        val appKey: ComponentKey,
        val shortcutId: String? = null,
        val shortcutLabel: String? = null
    ) {
        fun storageKey(): String = "${appKey.toStorageString()}#${shortcutId.orEmpty()}"
    }

    @Immutable
    data class FolderItem(
        override val id: Long,
        override val pageId: Int,
        override val col: Int,
        override val row: Int,
        val title: String,
        val entries: List<FolderEntry>
    ) : GridItem {
        val appKeys: List<ComponentKey>
            get() = entries.map { it.appKey }
    }

    @Immutable
    data class WidgetItem(
        override val id: Long,
        override val pageId: Int,
        override val col: Int,
        override val row: Int,
        val colSpan: Int,
        val rowSpan: Int,
        val appWidgetId: Int,
        val providerPackage: String,
        val providerClass: String,
        val label: String
    ) : GridItem
}

@Immutable
data class DockEntry(
    val slotIndex: Int,
    val appKey: ComponentKey,
    val label: String,
    val shortcutId: String? = null
)

@Immutable
data class LauncherSettings(
    val cols: Int = 4,
    val rows: Int = 6,
    val dockCount: Int = 4,
    val showDock: Boolean = true,
    val showDockDrawerBtn: Boolean = true,
    val iconScale: Float = 1.0f,
    val showHomeLabels: Boolean = true,
    val showDrawerLabels: Boolean = true,
    val searchAtBottom: Boolean = true,
    val activeIconPack: String? = null,
    val applyPackToDrawer: Boolean = false,
    val materialYouMonochrome: Boolean = false,
    val doubleTapLock: Boolean = true,
    val defaultHomePageId: Int = 0,
    val activeThemeId: String = ThemeRegistry.DEFAULT_THEME_ID,
    val themeGlassFrost: Float = 0.0f,
    val themeGlassPolarity: String = "auto",
    val themePixelTime: String = "auto",
    val themePixelWeather: String = "auto",
    val themePixelChrome: String = "clean",
    val themePixelHoliday: String = "auto",
    val themePixelTodoMode: String = "both",
    val themePixelQuestOpacity: Float = 0.85f,
    val badgeStyle: String = "count"
)

enum class IconSurface { HOME, DRAWER }

@Immutable
data class IconPackInfo(
    val packageName: String,
    val label: String
)
