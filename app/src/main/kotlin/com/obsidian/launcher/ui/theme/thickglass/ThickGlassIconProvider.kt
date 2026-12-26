package com.obsidian.launcher.ui.theme.thickglass

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.util.Log
import com.obsidian.launcher.core.model.ComponentKey
import com.obsidian.launcher.ui.theme.ThemeIconProvider
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

class ThickGlassIconProvider : ThemeIconProvider {

    override val providerId: String = "thick_glass_v10"

    override suspend fun resolveIcon(
        context: Context,
        key: ComponentKey,
        fallbackBitmap: suspend () -> Bitmap?,
        sizePx: Int
    ): Bitmap? {
        if (sizePx <= 0) return null

        val entry = ThickGlassIconCatalog.byComponent["${key.packageName}/${key.className}"]
            ?: ThickGlassIconCatalog.byPackage[key.packageName]
        if (entry != null) {
            val assetBitmap = withContext(Dispatchers.IO) {
                decodeCatalogAsset(context, entry.assetId, sizePx)
            }
            if (assetBitmap != null) {
                return assetBitmap
            }
        }

        val fallback = fallbackBitmap() ?: return null
        return withContext(Dispatchers.Default) {
            runCatching {
                ThickGlassProceduralIcon.wrap(fallback, sizePx)
            }.onFailure { err ->
                Log.w(TAG, "Failed to procedurally wrap icon for ${key.packageName}", err)
            }.getOrNull() ?: fallback
        }
    }

    private fun decodeCatalogAsset(context: Context, assetId: String, sizePx: Int): Bitmap? {
        val path = "themes/thick_glass/icons/$assetId.webp"
        val decoded = runCatching {
            val options = BitmapFactory.Options().apply {
                inPreferredConfig = Bitmap.Config.ARGB_8888
            }
            context.assets.open(path).use { stream ->
                BitmapFactory.decodeStream(stream, null, options)
            }
        }.onFailure { err ->
            Log.w(TAG, "Failed to decode thick glass icon asset: $path", err)
        }.getOrNull() ?: return null

        return if (decoded.width == sizePx && decoded.height == sizePx) {
            ensureArgb8888(decoded)
        } else {
            val scaled = Bitmap.createScaledBitmap(decoded, sizePx, sizePx, true)
            if (scaled !== decoded) {
                decoded.recycle()
            }
            ensureArgb8888(scaled)
        }
    }

    private fun ensureArgb8888(bitmap: Bitmap): Bitmap {
        if (bitmap.config == Bitmap.Config.ARGB_8888) return bitmap
        val converted = bitmap.copy(Bitmap.Config.ARGB_8888, false)
        if (converted != null) {
            bitmap.recycle()
            return converted
        }
        return bitmap
    }

    private companion object {
        const val TAG = "ThickGlassIconProvider"
    }
}
