package com.obsidian.launcher.core.icons

import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.content.res.Resources
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.PorterDuff
import android.graphics.PorterDuffXfermode
import android.graphics.RectF
import android.os.Process
import androidx.core.content.res.ResourcesCompat
import androidx.core.graphics.drawable.toDrawable
import com.obsidian.launcher.core.data.InstalledAppsRepository
import com.obsidian.launcher.core.model.ComponentKey
import com.obsidian.launcher.core.model.IconPackInfo
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import org.xmlpull.v1.XmlPullParser
import org.xmlpull.v1.XmlPullParserFactory
import java.util.Calendar
import java.util.concurrent.ConcurrentHashMap

/**
 * Discovers installed third-party icon packs compatible with standard launcher theme intents.
 */
object IconPackScanner {
    private val THEME_ACTIONS = listOf(
        "org.adw.launcher.THEMES",
        "com.novalauncher.THEME",
        "com.anddoes.launcher.THEME",
        "com.dlto.atom.launcher.THEME"
    )

    fun scanIconPacks(pm: PackageManager): List<IconPackInfo> {
        val seenPackages = LinkedHashMap<String, IconPackInfo>()
        val flags = PackageManager.ResolveInfoFlags.of(0L)

        for (action in THEME_ACTIONS) {
            val resolves = runCatching {
                pm.queryIntentActivities(Intent(action), flags)
            }.getOrDefault(emptyList())

            for (resolveInfo in resolves) {
                val pkg = resolveInfo.activityInfo?.packageName ?: continue
                if (seenPackages.containsKey(pkg)) continue
                val label = resolveInfo.loadLabel(pm).toString().trim().ifEmpty { pkg }
                seenPackages[pkg] = IconPackInfo(packageName = pkg, label = label)
            }
        }

        return seenPackages.values.sortedBy { it.label.lowercase() }
    }
}

data class AppFilterData(
    val items: Map<String, String> = emptyMap(),
    val calendarPrefixes: Map<String, String> = emptyMap(),
    val iconBacks: List<String> = emptyList(),
    val iconMasks: List<String> = emptyList(),
    val iconUpons: List<String> = emptyList(),
    val scaleFactor: Float = 1.0f
) {
    val hasMasking: Boolean
        get() = iconBacks.isNotEmpty() || iconMasks.isNotEmpty() || iconUpons.isNotEmpty() || scaleFactor != 1.0f
}

/**
 * Parses `appfilter.xml` from an icon pack's `res/xml/appfilter.xml` or `assets/appfilter.xml`.
 */
object AppFilterParser {

    fun parse(resources: Resources, packPackage: String): AppFilterData {

        val xmlResId = resources.getIdentifier("appfilter", "xml", packPackage)
        if (xmlResId != 0) {
            runCatching {
                resources.getXml(xmlResId).use { parser ->
                    return parseXml(parser)
                }
            }
        }

        runCatching {
            resources.assets.open("appfilter.xml").use { input ->
                val factory = XmlPullParserFactory.newInstance()
                val parser = factory.newPullParser()
                parser.setInput(input, Charsets.UTF_8.name())
                return parseXml(parser)
            }
        }

        return AppFilterData()
    }

    private fun parseXml(parser: XmlPullParser): AppFilterData {
        val items = HashMap<String, String>()
        val calendarPrefixes = HashMap<String, String>()
        val iconBacks = ArrayList<String>()
        val iconMasks = ArrayList<String>()
        val iconUpons = ArrayList<String>()
        var scaleFactor = 1.0f

        var eventType = parser.eventType
        while (eventType != XmlPullParser.END_DOCUMENT) {
            if (eventType == XmlPullParser.START_TAG) {
                when (parser.name.lowercase()) {
                    "item" -> {
                        val comp = normalizeComponent(parser.getAttributeValue(null, "component"))
                        val drawable = parser.getAttributeValue(null, "drawable")?.trim()
                        if (comp != null && !drawable.isNullOrEmpty()) {
                            items[comp] = drawable
                        }
                    }

                    "calendar" -> {
                        val comp = normalizeComponent(parser.getAttributeValue(null, "component"))
                        val prefix = parser.getAttributeValue(null, "prefix")?.trim()
                        if (comp != null && !prefix.isNullOrEmpty()) {
                            calendarPrefixes[comp] = prefix
                        }
                    }

                    "iconback" -> collectImageAttributes(parser, iconBacks)
                    "iconmask" -> collectImageAttributes(parser, iconMasks)
                    "iconupon" -> collectImageAttributes(parser, iconUpons)

                    "scale" -> {
                        parser.getAttributeValue(null, "factor")
                            ?.toFloatOrNull()
                            ?.let { scaleFactor = it.coerceIn(0.3f, 1.5f) }
                    }
                }
            }
            eventType = parser.next()
        }

        return AppFilterData(
            items = items,
            calendarPrefixes = calendarPrefixes,
            iconBacks = iconBacks,
            iconMasks = iconMasks,
            iconUpons = iconUpons,
            scaleFactor = scaleFactor
        )
    }

    private fun collectImageAttributes(parser: XmlPullParser, target: MutableList<String>) {
        for (i in 0 until parser.attributeCount) {
            val value = parser.getAttributeValue(i)?.trim()
            if (!value.isNullOrEmpty()) {
                target.add(value)
            }
        }
    }

    internal fun normalizeComponent(raw: String?): String? {
        if (raw.isNullOrBlank()) return null
        var value = raw.trim()
        if (value.startsWith("ComponentInfo{") && value.endsWith("}")) {
            value = value.substring("ComponentInfo{".length, value.length - 1)
        }
        val slashIdx = value.indexOf('/')
        if (slashIdx <= 0 || slashIdx >= value.length - 1) return null
        val pkg = value.substring(0, slashIdx)
        val rawCls = value.substring(slashIdx + 1)
        val cls = if (rawCls.startsWith(".")) "$pkg$rawCls" else rawCls
        return "$pkg/$cls"
    }
}

/**
 * Composites unthemed app icons using an icon pack's `iconback`, `scale`, `iconmask`
 * (with automatic DST_IN / DST_OUT polarity detection), and `iconupon`.
 */
object IconPackMasker {

    fun mask(
        baseIcon: Bitmap,
        sizePx: Int,
        iconBack: Bitmap?,
        iconMask: Bitmap?,
        iconMaskMode: PorterDuff.Mode?,
        iconUpon: Bitmap?,
        scaleFactor: Float
    ): Bitmap {
        val targetSize = sizePx.coerceAtLeast(16)
        val output = Bitmap.createBitmap(targetSize, targetSize, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(output)
        val drawPaint = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
        val fullBounds = RectF(0f, 0f, targetSize.toFloat(), targetSize.toFloat())

        if (iconBack != null) {
            canvas.drawBitmap(iconBack, null, fullBounds, drawPaint)
        }

        val layerId = canvas.saveLayer(fullBounds, null)
        val scaledSize = (targetSize * scaleFactor).coerceAtLeast(1f)
        val offset = (targetSize - scaledSize) / 2f
        val iconBounds = RectF(offset, offset, offset + scaledSize, offset + scaledSize)
        canvas.drawBitmap(baseIcon, null, iconBounds, drawPaint)

        if (iconMask != null) {
            val maskMode = iconMaskMode ?: detectMaskPolarity(iconMask)
            val maskPaint = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG).apply {
                xfermode = PorterDuffXfermode(maskMode)
            }
            canvas.drawBitmap(iconMask, null, fullBounds, maskPaint)
        }
        canvas.restoreToCount(layerId)

        if (iconUpon != null) {
            canvas.drawBitmap(iconUpon, null, fullBounds, drawPaint)
        }

        return output
    }

    internal fun detectMaskPolarity(mask: Bitmap): PorterDuff.Mode {
        val centerAlpha = Color.alpha(mask.getPixel(mask.width / 2, mask.height / 2))
        return if (centerAlpha >= 128) PorterDuff.Mode.DST_IN else PorterDuff.Mode.DST_OUT
    }
}

/**
 * [IconThemeSource] backed by an installed third-party icon pack package.
 */
class IconPackThemeSource(
    context: Context,
    private val packPackage: String,
    private val appsRepository: InstalledAppsRepository,
    private val fallbackSource: DefaultIconSource
) : IconThemeSource {

    private data class CachedLayer(
        val bitmap: Bitmap,
        val maskMode: PorterDuff.Mode
    )

    private val appContext = context.applicationContext
    private val packageManager = appContext.packageManager
    private val loadMutex = Mutex()
    private val layerCache = ConcurrentHashMap<String, CachedLayer>()

    @Volatile
    private var packResources: Resources? = null

    @Volatile
    private var filterData: AppFilterData? = null

    override val themeId: String = "pack_$packPackage"

    fun isCalendarComponent(key: ComponentKey): Boolean =
        filterData?.calendarPrefixes?.containsKey("${key.packageName}/${key.className}") == true

    suspend fun ensureLoaded() {
        if (filterData != null) return
        loadMutex.withLock {
            if (filterData != null) return
            val res = runCatching {
                packageManager.getResourcesForApplication(packPackage)
            }.getOrNull()
            packResources = res
            filterData = if (res != null) {
                AppFilterParser.parse(res, packPackage)
            } else {
                AppFilterData()
            }
        }
    }

    override suspend fun resolveIcon(key: ComponentKey, sizePx: Int): Bitmap? {
        val targetSize = sizePx.coerceAtLeast(16)
        ensureLoaded()
        val res = packResources ?: return null
        val data = filterData ?: return null
        val compKey = "${key.packageName}/${key.className}"

        val calendarPrefix = data.calendarPrefixes[compKey]
        val drawableName = if (calendarPrefix != null) {
            val day = Calendar.getInstance().get(Calendar.DAY_OF_MONTH)
            "$calendarPrefix$day"
        } else {
            data.items[compKey]
        }

        val themedBitmap = drawableName?.let { loadPackBitmap(res, it, targetSize) }
        val resolved = if (themedBitmap != null) {
            themedBitmap
        } else if (data.hasMasking) {
            val baseIcon = fallbackSource.resolveIcon(key, targetSize) ?: return null
            val seed = compKey.hashCode() and Int.MAX_VALUE
            val back = pickPackLayer(res, data.iconBacks, seed, targetSize)?.bitmap
            val maskEntry = pickPackLayer(res, data.iconMasks, seed, targetSize)
            val upon = pickPackLayer(res, data.iconUpons, seed, targetSize)?.bitmap
            IconPackMasker.mask(
                baseIcon = baseIcon,
                sizePx = targetSize,
                iconBack = back,
                iconMask = maskEntry?.bitmap,
                iconMaskMode = maskEntry?.maskMode,
                iconUpon = upon,
                scaleFactor = data.scaleFactor
            )
        } else {
            return null
        }

        val user = appsRepository.userForSerial(key.userSerial)
        return if (user != Process.myUserHandle()) {
            val badged = packageManager.getUserBadgedIcon(
                resolved.toDrawable(appContext.resources),
                user
            )
            DefaultIconSource.drawableToBitmap(badged, targetSize)
        } else {
            resolved
        }
    }

    private fun pickPackLayer(
        res: Resources,
        names: List<String>,
        seed: Int,
        sizePx: Int
    ): CachedLayer? {
        if (names.isEmpty()) return null
        val name = names[seed % names.size]
        val cacheKey = "${name}_$sizePx"
        layerCache[cacheKey]?.let { return it }
        val bmp = loadPackBitmap(res, name, sizePx) ?: return null
        val entry = CachedLayer(bmp, IconPackMasker.detectMaskPolarity(bmp))
        layerCache.putIfAbsent(cacheKey, entry)
        return layerCache[cacheKey] ?: entry
    }

    private fun loadPackBitmap(res: Resources, rawName: String, sizePx: Int): Bitmap? {
        val cleanName = rawName.substringBeforeLast('.').trim()
        if (cleanName.isEmpty()) return null
        val resId = res.getIdentifier(cleanName, "drawable", packPackage)
            .takeIf { it != 0 }
            ?: res.getIdentifier(cleanName, "mipmap", packPackage)
        if (resId == 0) return null

        val drawable = runCatching {
            ResourcesCompat.getDrawable(res, resId, null)
        }.getOrNull() ?: return null
        return DefaultIconSource.drawableToBitmap(drawable, sizePx)
    }
}
