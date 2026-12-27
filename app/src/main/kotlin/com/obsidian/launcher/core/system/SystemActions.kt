package com.obsidian.launcher.core.system

import android.app.Activity
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.provider.Settings
import android.view.WindowManager
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

/**
 * Non-Accessibility system actions safe for Google Pay and Indian UPI/banking apps.
 */
object SystemActions {

    const val COLOROS_ONEKEY_LOCK_PKG = "com.coloros.onekeylockscreen"
    const val COLOROS_ONEKEY_LOCK_CLS = "com.oplus.onekeylockscreen.OneKeyLockScreen"

    fun isColorOsOneKeyLockAvailable(context: Context): Boolean {
        val intent = Intent(Intent.ACTION_MAIN)
            .addCategory(Intent.CATEGORY_LAUNCHER)
            .setComponent(ComponentName(COLOROS_ONEKEY_LOCK_PKG, COLOROS_ONEKEY_LOCK_CLS))
        return context.packageManager.resolveActivity(
            intent,
            PackageManager.ResolveInfoFlags.of(0L)
        ) != null
    }

    fun lockWithColorOsOneKey(context: Context): Boolean {
        return runCatching {
            val intent = Intent(Intent.ACTION_MAIN)
                .addCategory(Intent.CATEGORY_LAUNCHER)
                .setComponent(ComponentName(COLOROS_ONEKEY_LOCK_PKG, COLOROS_ONEKEY_LOCK_CLS))
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_NO_ANIMATION)
            context.startActivity(intent)
            true
        }.getOrDefault(false)
    }

    @Suppress("WrongConstant", "PrivateApi")
    fun expandNotificationShade(context: Context): Boolean {
        return runCatching {
            val sb = context.getSystemService("statusbar") ?: return@runCatching false
            Class.forName("android.app.StatusBarManager")
                .getMethod("expandNotificationsPanel")
                .invoke(sb)
            true
        }.getOrDefault(false)
    }
}

/**
 * Biometric-safe Double-Tap to Lock without Accessibility Service or Device Admin.
 * Covers the AMOLED display in pure `#000000`, drops brightness to minimum, hides system bars,
 * and temporarily lowers `SCREEN_OFF_TIMEOUT` to minimum (ColorOS floor = 7s on Find X9 Pro).
 * Persists the original timeout immediately so it is ALWAYS restored on `ACTION_SCREEN_OFF`,
 * `onResume`, `onStop`, or early tap/Back cancellation.
 */
object BiometricSleepLockController {
    private const val PREFS_NAME = "obsidian_sleep_lock_prefs"
    private const val KEY_SAVED_TIMEOUT_MS = "saved_timeout_ms"
    private const val MIN_VALID_USER_TIMEOUT_MS = 10_000
    private const val DEFAULT_FALLBACK_TIMEOUT_MS = 30_000
    private const val SLEEP_TIMEOUT_MS = 1_000

    private val _isSleeping = MutableStateFlow(false)
    val isSleeping: StateFlow<Boolean> = _isSleeping.asStateFlow()

    fun canWriteSettings(context: Context): Boolean = Settings.System.canWrite(context)

    fun startSleepLock(activity: Activity): Boolean {
        if (!canWriteSettings(activity)) return false
        val prefs = activity.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        if (!prefs.contains(KEY_SAVED_TIMEOUT_MS)) {
            val current = runCatching {
                Settings.System.getInt(activity.contentResolver, Settings.System.SCREEN_OFF_TIMEOUT)
            }.getOrDefault(DEFAULT_FALLBACK_TIMEOUT_MS)
            val safeOriginal = if (current >= MIN_VALID_USER_TIMEOUT_MS) current else DEFAULT_FALLBACK_TIMEOUT_MS
            prefs.edit().putInt(KEY_SAVED_TIMEOUT_MS, safeOriginal).commit()
        }
        val wrote = runCatching {
            Settings.System.putInt(activity.contentResolver, Settings.System.SCREEN_OFF_TIMEOUT, SLEEP_TIMEOUT_MS)
        }.getOrDefault(false)
        if (!wrote) {
            prefs.edit().remove(KEY_SAVED_TIMEOUT_MS).apply()
            return false
        }

        activity.window?.let { window ->
            val attrs = window.attributes
            attrs.screenBrightness = 0f
            window.attributes = attrs
            WindowCompat.getInsetsController(window, window.decorView).apply {
                systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
                hide(WindowInsetsCompat.Type.systemBars())
            }
        }
        _isSleeping.value = true
        return true
    }

    fun restoreIfNeeded(context: Context, activity: Activity? = null) {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        if (prefs.contains(KEY_SAVED_TIMEOUT_MS) && canWriteSettings(context)) {
            val saved = prefs.getInt(KEY_SAVED_TIMEOUT_MS, DEFAULT_FALLBACK_TIMEOUT_MS)
            val restored = runCatching {
                Settings.System.putInt(context.contentResolver, Settings.System.SCREEN_OFF_TIMEOUT, saved)
            }.getOrDefault(false)
            if (restored) {
                prefs.edit().remove(KEY_SAVED_TIMEOUT_MS).apply()
            }
        }
        activity?.window?.let { window ->
            if (_isSleeping.value || window.attributes.screenBrightness == 0f) {
                val attrs = window.attributes
                attrs.screenBrightness = WindowManager.LayoutParams.BRIGHTNESS_OVERRIDE_NONE
                window.attributes = attrs
                WindowCompat.getInsetsController(window, window.decorView)
                    .show(WindowInsetsCompat.Type.systemBars())
            }
        }
        _isSleeping.value = false
    }
}
