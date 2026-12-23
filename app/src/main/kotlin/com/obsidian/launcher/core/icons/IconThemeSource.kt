package com.obsidian.launcher.core.icons

import android.content.Context
import android.content.pm.LauncherApps
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Path
import android.graphics.drawable.AdaptiveIconDrawable
import android.graphics.drawable.BitmapDrawable
import android.graphics.drawable.Drawable
import android.os.Process
import androidx.core.graphics.drawable.toDrawable
import com.obsidian.launcher.core.data.InstalledAppsRepository
import com.obsidian.launcher.core.model.ComponentKey

/**
 * Resolves themed or system icons as [Bitmap] instances for a given [ComponentKey].
 */
interface IconThemeSource {
    val themeId: String
    suspend fun resolveIcon(key: ComponentKey, sizePx: Int): Bitmap?
}

/**
 * Resolves native system icons via [LauncherApps] / [PackageManager], with optional
 * Material You monochrome extraction onto a dynamic dark squircle plate.
 */
class DefaultIconSource(
    context: Context,
    private val appsRepository: InstalledAppsRepository,
    private val materialYouMonochrome: Boolean = false
) : IconThemeSource {

    private val appContext = context.applicationContext
    private val launcherApps = appContext.getSystemService(LauncherApps::class.java)
    private val packageManager = appContext.packageManager

    override val themeId: String =
        if (materialYouMonochrome) "system_monochrome" else "system_default"

    override suspend fun resolveIcon(key: ComponentKey, sizePx: Int): Bitmap? {
        val targetSize = sizePx.coerceAtLeast(16)
        val user = appsRepository.userForSerial(key.userSerial)
        val activityInfo = runCatching {
            launcherApps?.getActivityList(key.packageName, user)
                ?.firstOrNull { it.componentName.className == key.className }
        }.getOrNull()

        if (materialYouMonochrome) {
            val rawDrawable = activityInfo?.getIcon(0)
                ?: loadPackageManagerIcon(key)
            if (rawDrawable is AdaptiveIconDrawable) {
                val monochromeLayer = rawDrawable.monochrome
                if (monochromeLayer != null) {
                    val monoBitmap = renderMonochromeSquircle(monochromeLayer, targetSize)
                    return if (user != Process.myUserHandle()) {
                        val badged = packageManager.getUserBadgedIcon(
                            monoBitmap.toDrawable(appContext.resources),
                            user
                        )
                        drawableToBitmap(badged, targetSize)
                    } else {
                        monoBitmap
                    }
                }
            }
        }

        val badgedDrawable = activityInfo?.getBadgedIcon(0)
            ?: loadPackageManagerIcon(key)?.let { drawable ->
                if (user != Process.myUserHandle()) {
                    packageManager.getUserBadgedIcon(drawable, user)
                } else {
                    drawable
                }
            }
            ?: return null

        return drawableToBitmap(badgedDrawable, targetSize)
    }

    private fun loadPackageManagerIcon(key: ComponentKey): Drawable? {
        return runCatching {
            packageManager.getActivityIcon(key.toComponentName())
        }.getOrNull() ?: runCatching {
            packageManager.getApplicationIcon(key.packageName)
        }.getOrNull()
    }

    private fun renderMonochromeSquircle(monochromeDrawable: Drawable, sizePx: Int): Bitmap {
        val plateColor = runCatching {
            appContext.getColor(android.R.color.system_neutral1_900)
        }.getOrDefault(0xFF1C1B1F.toInt())
        val accentColor = runCatching {
            appContext.getColor(android.R.color.system_accent1_200)
        }.getOrDefault(0xFFD0BCFF.toInt())

        val bitmap = Bitmap.createBitmap(sizePx, sizePx, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(bitmap)
        val cornerRadius = sizePx * 0.26f
        val squirclePath = Path().apply {
            addRoundRect(
                0f,
                0f,
                sizePx.toFloat(),
                sizePx.toFloat(),
                cornerRadius,
                cornerRadius,
                Path.Direction.CW
            )
        }

        canvas.save()
        canvas.clipPath(squirclePath)
        canvas.drawColor(plateColor)

        val layer = (monochromeDrawable.constantState?.newDrawable(appContext.resources)
            ?: monochromeDrawable).mutate()
        layer.setTint(accentColor)
        // Adaptive icon layers span 108dp around a 72dp viewport (25% outset per side).
        val outset = (sizePx * 0.25f).toInt()
        layer.setBounds(-outset, -outset, sizePx + outset, sizePx + outset)
        layer.draw(canvas)
        canvas.restore()
        return bitmap
    }

    companion object {
        internal fun drawableToBitmap(drawable: Drawable, sizePx: Int): Bitmap {
            if (drawable is BitmapDrawable && drawable.bitmap != null) {
                val src = drawable.bitmap
                if (src.width == sizePx && src.height == sizePx && src.config == Bitmap.Config.ARGB_8888) {
                    return src
                }
            }
            val bitmap = Bitmap.createBitmap(sizePx, sizePx, Bitmap.Config.ARGB_8888)
            val canvas = Canvas(bitmap)
            val copy = drawable.constantState?.newDrawable()?.mutate() ?: drawable
            copy.setBounds(0, 0, sizePx, sizePx)
            copy.draw(canvas)
            return bitmap
        }
    }
}
