package com.obsidian.launcher.core.system

import android.accessibilityservice.AccessibilityService
import android.accessibilityservice.AccessibilityServiceInfo
import android.content.Context
import android.content.Intent
import android.view.accessibility.AccessibilityEvent
import android.view.accessibility.AccessibilityManager
import java.lang.ref.WeakReference

/**
 * Zero-overhead accessibility service used solely to trigger [GLOBAL_ACTION_LOCK_SCREEN]
 * on double-tap without draining battery or intercepting accessibility events.
 */
class ScreenLockAccessibilityService : AccessibilityService() {

    override fun onServiceConnected() {
        super.onServiceConnected()
        serviceInfo = serviceInfo?.apply {
            eventTypes = 0
        }
        instanceRef = WeakReference(this)
    }

    override fun onAccessibilityEvent(event: AccessibilityEvent?) = Unit

    override fun onInterrupt() = Unit

    override fun onUnbind(intent: Intent?): Boolean {
        if (instanceRef?.get() === this) {
            instanceRef = null
        }
        return super.onUnbind(intent)
    }

    override fun onDestroy() {
        if (instanceRef?.get() === this) {
            instanceRef = null
        }
        super.onDestroy()
    }

    companion object {
        @Volatile
        private var instanceRef: WeakReference<ScreenLockAccessibilityService>? = null

        fun isServiceEnabled(context: Context): Boolean {
            if (instanceRef?.get() != null) return true
            val am = context.getSystemService(AccessibilityManager::class.java) ?: return false
            val targetPackage = context.packageName
            val targetClass = ScreenLockAccessibilityService::class.java.name
            return am.getEnabledAccessibilityServiceList(AccessibilityServiceInfo.FEEDBACK_ALL_MASK)
                .any { info ->
                    val si = info.resolveInfo?.serviceInfo ?: return@any false
                    si.packageName == targetPackage && si.name == targetClass
                }
        }

        fun lockScreenNow(): Boolean {
            val service = instanceRef?.get() ?: return false
            return service.performGlobalAction(GLOBAL_ACTION_LOCK_SCREEN)
        }

        fun openNotificationsNow(): Boolean {
            val service = instanceRef?.get() ?: return false
            return service.performGlobalAction(GLOBAL_ACTION_NOTIFICATIONS)
        }

        @Suppress("WrongConstant", "PrivateApi")
        fun expandNotificationShade(context: Context): Boolean {
            if (openNotificationsNow()) return true
            return runCatching {
                val sb = context.getSystemService("statusbar") ?: return@runCatching false
                Class.forName("android.app.StatusBarManager")
                    .getMethod("expandNotificationsPanel")
                    .invoke(sb)
                true
            }.getOrDefault(false)
        }
    }
}
