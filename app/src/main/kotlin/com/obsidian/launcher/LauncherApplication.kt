package com.obsidian.launcher

import android.app.Application
import android.content.ComponentCallbacks2
import com.obsidian.launcher.core.widgets.WidgetCatalogCache

class LauncherApplication : Application() {
    private val containerLazy = lazy { AppContainer(this) }
    val container: AppContainer get() = containerLazy.value

    override fun onTrimMemory(level: Int) {
        super.onTrimMemory(level)
        WidgetCatalogCache.trimMemory(level)
        if (containerLazy.isInitialized()) {
            container.iconResolver.trimMemory(level)
        }
    }

    @Suppress("DEPRECATION")
    override fun onLowMemory() {
        super.onLowMemory()
        WidgetCatalogCache.trimMemory(ComponentCallbacks2.TRIM_MEMORY_COMPLETE)
        if (containerLazy.isInitialized()) {
            container.iconResolver.trimMemory(ComponentCallbacks2.TRIM_MEMORY_COMPLETE)
        }
    }
}
