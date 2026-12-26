package com.obsidian.launcher

import android.content.Context
import com.obsidian.launcher.core.data.InstalledAppsRepository
import com.obsidian.launcher.core.data.SettingsRepository
import com.obsidian.launcher.core.data.WorkspaceRepository
import com.obsidian.launcher.core.icons.IconResolver
import com.obsidian.launcher.core.shortcuts.AppShortcutRepository
import com.obsidian.launcher.core.smarthome.SamsungTvController
import com.obsidian.launcher.core.smarthome.WizLightController
import com.obsidian.launcher.core.todo.ObsidianTodoBridge
import com.obsidian.launcher.core.widgets.LauncherWidgetHost

class AppContainer(context: Context) {
    private val appContext = context.applicationContext

    val appsRepository: InstalledAppsRepository by lazy { InstalledAppsRepository(appContext) }
    val settingsRepository: SettingsRepository by lazy { SettingsRepository(appContext) }
    val wizLightController: WizLightController by lazy { WizLightController(appContext) }
    val samsungTvController: SamsungTvController by lazy { SamsungTvController(appContext) }
    val obsidianTodoBridge: ObsidianTodoBridge by lazy { ObsidianTodoBridge(appContext) }
    val widgetHost: LauncherWidgetHost by lazy { LauncherWidgetHost(appContext, hostId = 1024) }
    val appShortcutRepository: AppShortcutRepository by lazy { AppShortcutRepository(appContext) }
    val workspaceRepository: WorkspaceRepository by lazy {
        WorkspaceRepository(appContext, appsRepository, settingsRepository, widgetHost)
    }
    val iconResolver: IconResolver by lazy { IconResolver(appContext, appsRepository) }
}
