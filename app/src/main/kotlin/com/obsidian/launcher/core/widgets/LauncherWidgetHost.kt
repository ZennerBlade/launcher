package com.obsidian.launcher.core.widgets

import android.appwidget.AppWidgetHost
import android.appwidget.AppWidgetHostView
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProviderInfo
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.util.Log

/**
 * Manages app widget lifecycle, binding, allocation, and [LauncherWidgetHostView] creation.
 */
class LauncherWidgetHost(
    context: Context,
    hostId: Int = 1024
) : AppWidgetHost(context.applicationContext, hostId) {

    val appWidgetManager: AppWidgetManager =
        AppWidgetManager.getInstance(context.applicationContext)

    override fun onCreateView(
        context: Context,
        appWidgetId: Int,
        appWidget: AppWidgetProviderInfo?
    ): AppWidgetHostView = LauncherWidgetHostView(context)

    fun startListeningSafe() {
        runCatching { startListening() }
            .onFailure { Log.w("LauncherWidgetHost", "startListening failed", it) }
    }

    fun stopListeningSafe() {
        runCatching { stopListening() }
            .onFailure { Log.w("LauncherWidgetHost", "stopListening failed", it) }
    }

    fun clearViewsSafe() {
        runCatching { clearViews() }
            .onFailure { Log.w("LauncherWidgetHost", "clearViews failed", it) }
    }

    fun getBoundAppWidgetIdsSafe(): IntArray =
        runCatching { appWidgetIds }.getOrDefault(IntArray(0))

    fun allocateId(): Int = allocateAppWidgetId()

    fun deleteId(appWidgetId: Int) = runCatching { deleteAppWidgetId(appWidgetId) }

    fun bindIfAllowed(appWidgetId: Int, provider: ComponentName): Boolean {
        return runCatching {
            appWidgetManager.bindAppWidgetIdIfAllowed(appWidgetId, provider)
        }.getOrDefault(false)
    }

    fun createBindIntent(appWidgetId: Int, provider: ComponentName): Intent {
        return Intent(AppWidgetManager.ACTION_APPWIDGET_BIND).apply {
            putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, appWidgetId)
            putExtra(AppWidgetManager.EXTRA_APPWIDGET_PROVIDER, provider)
        }
    }

    fun getInstalledProviders(): List<AppWidgetProviderInfo> {
        return runCatching { appWidgetManager.installedProviders }.getOrDefault(emptyList())
    }

    fun getProviderInfo(appWidgetId: Int): AppWidgetProviderInfo? {
        return runCatching { appWidgetManager.getAppWidgetInfo(appWidgetId) }.getOrNull()
    }
}
