package com.obsidian.launcher.ui.theme.pixelcity

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.util.Log
import com.obsidian.launcher.core.model.ComponentKey
import com.obsidian.launcher.ui.theme.ThemeIconProvider
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

class PixelCityIconProvider : ThemeIconProvider {

    override val providerId: String = "pixel_city_v9"

    override suspend fun resolveIcon(
        context: Context,
        key: ComponentKey,
        fallbackBitmap: suspend () -> Bitmap?,
        sizePx: Int
    ): Bitmap? {
        if (sizePx <= 0) return null

        val assetId = PixelCityIconCatalog.byComponent["${key.packageName}/${key.className}"]
            ?: PixelCityIconCatalog.byPackage[key.packageName]
        if (assetId != null) {
            val decoded = withContext(Dispatchers.IO) {
                decodeAsset(context, assetId, sizePx)
            }
            if (decoded != null) return decoded
        }

        val fallback = fallbackBitmap() ?: return null
        return withContext(Dispatchers.Default) {
            runCatching {
                PixelCityProceduralIcon.wrap(fallback, sizePx)
            }.onFailure { err ->
                Log.w(TAG, "Failed to pixelize fallback icon for ${key.packageName}", err)
            }.getOrNull() ?: fallback
        }
    }

    private fun decodeAsset(context: Context, assetId: String, sizePx: Int): Bitmap? {
        val path = "themes/pixel_city/icons/$assetId.png"
        val decoded = runCatching {
            val opts = BitmapFactory.Options().apply {
                inPreferredConfig = Bitmap.Config.ARGB_8888
                inScaled = false
            }
            context.assets.open(path).use { stream ->
                BitmapFactory.decodeStream(stream, null, opts)
            }
        }.onFailure { err ->
            Log.w(TAG, "Failed to decode pixel city icon: $path", err)
        }.getOrNull() ?: return null

        return if (decoded.width == sizePx && decoded.height == sizePx) {
            ensureArgb8888(decoded)
        } else {
            val scaled = Bitmap.createScaledBitmap(decoded, sizePx, sizePx, false)
            if (scaled !== decoded) decoded.recycle()
            ensureArgb8888(scaled)
        }
    }

    private fun ensureArgb8888(bmp: Bitmap): Bitmap {
        if (bmp.config == Bitmap.Config.ARGB_8888) return bmp
        val copy = bmp.copy(Bitmap.Config.ARGB_8888, false)
        if (copy != null) {
            bmp.recycle()
            return copy
        }
        return bmp
    }

    private companion object {
        const val TAG = "PixelCityIconProvider"
    }
}
