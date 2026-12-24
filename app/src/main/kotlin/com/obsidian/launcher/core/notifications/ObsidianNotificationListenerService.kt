package com.obsidian.launcher.core.notifications

import android.app.Notification
import android.content.ComponentName
import android.content.Context
import android.provider.Settings
import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification
import androidx.core.app.NotificationManagerCompat
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

/**
 * In-memory reactive store of unread notification counts keyed by package name.
 * Driven strictly by [ObsidianNotificationListenerService] callbacks (zero polling,
 * zero wakeups, safe for 1 Hz LTPO idle).
 */
object NotificationBadgeStore {
    private val _unreadCounts = MutableStateFlow<Map<String, Int>>(emptyMap())
    val unreadCounts: StateFlow<Map<String, Int>> = _unreadCounts.asStateFlow()

    fun isListenerEnabled(context: Context): Boolean = try {
        val enabledPackages = NotificationManagerCompat.getEnabledListenerPackages(context)
        if (enabledPackages.contains(context.packageName)) {
            true
        } else {
            val flat = Settings.Secure.getString(
                context.contentResolver,
                "enabled_notification_listeners"
            )
            flat?.split(':')?.any { entry ->
                entry.startsWith("${context.packageName}/") || entry == context.packageName
            } == true
        }
    } catch (_: Exception) {
        false
    }

    fun requestRebindIfEnabled(context: Context) {
        if (!isListenerEnabled(context)) return
        if (_unreadCounts.value.isNotEmpty()) return
        runCatching {
            NotificationListenerService.requestRebind(
                ComponentName(context.applicationContext, ObsidianNotificationListenerService::class.java)
            )
        }
    }

    fun updateCounts(counts: Map<String, Int>) {
        _unreadCounts.value = counts
    }

    fun clear() {
        _unreadCounts.value = emptyMap()
    }
}

/**
 * Event-driven notification listener that aggregates badgeable unread counts per app.
 * Ignores ongoing, foreground-service, group-summary, non-clearable, and self notifications.
 */
class ObsidianNotificationListenerService : NotificationListenerService() {

    override fun onListenerConnected() {
        super.onListenerConnected()
        recomputeActiveNotifications()
    }

    override fun onNotificationPosted(sbn: StatusBarNotification?) {
        super.onNotificationPosted(sbn)
        recomputeActiveNotifications()
    }

    override fun onNotificationRemoved(sbn: StatusBarNotification?) {
        super.onNotificationRemoved(sbn)
        recomputeActiveNotifications()
    }

    override fun onListenerDisconnected() {
        super.onListenerDisconnected()
        NotificationBadgeStore.clear()
    }

    private fun recomputeActiveNotifications() {
        try {
            val ownPackage = applicationContext.packageName
            val notifications = activeNotifications
            if (notifications == null) {
                NotificationBadgeStore.clear()
                return
            }

            val aggregated = LinkedHashMap<String, Int>()
            val summaryFallback = LinkedHashSet<String>()
            for (sbn in notifications) {
                val pkg = sbn.packageName ?: continue
                if (pkg.isBlank() || pkg == ownPackage) continue
                val notification = sbn.notification ?: continue
                val flags = notification.flags
                if ((flags and HARD_NON_BADGEABLE_FLAGS) != 0) continue

                if ((flags and Notification.FLAG_GROUP_SUMMARY) != 0) {
                    summaryFallback.add(pkg)
                    continue
                }

                val increment = notification.number.takeIf { it > 0 } ?: 1
                val previous = aggregated[pkg] ?: 0
                aggregated[pkg] = (previous + increment).coerceAtMost(MAX_AGGREGATED_COUNT)
            }
            for (pkg in summaryFallback) {
                if ((aggregated[pkg] ?: 0) == 0) {
                    aggregated[pkg] = 1
                }
            }

            NotificationBadgeStore.updateCounts(aggregated)
        } catch (_: SecurityException) {
            NotificationBadgeStore.clear()
        } catch (_: Exception) {
            NotificationBadgeStore.clear()
        }
    }

    companion object {
        private const val MAX_AGGREGATED_COUNT = 999
        private const val HARD_NON_BADGEABLE_FLAGS =
            Notification.FLAG_ONGOING_EVENT or
                Notification.FLAG_FOREGROUND_SERVICE or
                Notification.FLAG_NO_CLEAR
    }
}
