package com.obsidian.launcher.ui.components

import android.graphics.Bitmap
import android.graphics.BitmapShader
import android.graphics.Paint
import android.graphics.RuntimeShader
import android.graphics.Shader
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.RoundRect
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.ClipOp
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.drawscope.clipPath
import androidx.compose.ui.graphics.drawscope.drawIntoCanvas
import androidx.compose.ui.graphics.nativeCanvas
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.obsidian.launcher.ui.theme.thickglass.LocalThickGlassBackdrop
import com.obsidian.launcher.ui.theme.thickglass.LocalThickGlassMotion
import com.obsidian.launcher.ui.theme.thickglass.ThickGlassBackdropState

/**
 * Full optical molded thick glass AGSL shader sampling the real active ColorOS System Wallpaper:
 * - Snell's-law curved bevel refraction + convex slab lensing
 * - 5-tap optical lens micro-diffusion in Clear Glass mode
 * - Silky ~55px pre-blurred sampling + luminous chroma lift in Frosted Acrylic mode
 * - Subtle outer chromatic prism dispersion along the curved bevel
 * - Exponentially feathered top sheen, dark TIR internal thickness groove,
 *   paper-thin directional Fresnel specular lip, swipe tilt, and unlock glint sweep.
 */
private const val MOLDED_GLASS_AGSL = """
    uniform shader wallpaper;
    uniform float2 resolution;
    uniform float2 surfaceOrigin;
    uniform float2 cropOffset;
    uniform float cropScale;
    uniform float2 bmpSize;
    uniform float cornerRadius;
    uniform float bevelWidth;
    uniform float refractionPx;
    uniform float dpPx;
    uniform float isFrosted;
    uniform float isLight;
    uniform float2 screenSize;
    uniform float lightSweep;
    uniform float shimmerProgress;

    float sdRoundRect(float2 p, float2 halfSize, float r) {
        float2 q = abs(p) - halfSize + float2(r);
        return length(max(q, float2(0.0))) + min(max(q.x, q.y), 0.0) - r;
    }

    float2 sampleBmpCoord(float2 rootPos) {
        float2 bmpPos = (rootPos - cropOffset) / max(cropScale, 1e-4);
        return clamp(bmpPos, float2(0.0), bmpSize - float2(1.0));
    }

    half4 main(float2 fragCoord) {
        float2 halfSize = resolution * 0.5;
        float r = clamp(cornerRadius, 0.0, min(halfSize.x, halfSize.y));
        float2 p = fragCoord - halfSize;

        float sdf = sdRoundRect(p, halfSize, r);
        float inward = max(-sdf, 0.0);
        float bw = max(bevelWidth, 1.0);
        float t = clamp(1.0 - inward / bw, 0.0, 1.0);

        // Smooth outward SDF normal
        float eps = 1.5;
        float gx = sdRoundRect(p + float2(eps, 0.0), halfSize, r) - sdRoundRect(p - float2(eps, 0.0), halfSize, r);
        float gy = sdRoundRect(p + float2(0.0, eps), halfSize, r) - sdRoundRect(p - float2(0.0, eps), halfSize, r);
        float2 normal = normalize(float2(gx, gy) + float2(1e-5, 0.0));

        // Snell's-law curved bevel refraction + convex slab lensing
        float tSafe = max(t, 0.0001);
        float2 lensedLocal = halfSize + p * mix(0.958, 0.980, isFrosted);
        float2 disp = -normal * (pow(tSafe, 1.80) * refractionPx);
        float2 baseRoot = surfaceOrigin + lensedLocal + disp;

        float3 rgb;
        if (isFrosted >= 0.5) {
            rgb = float3(wallpaper.eval(sampleBmpCoord(baseRoot)).rgb);
        } else {
            // 5-tap optical micro-diffusion so Clear Glass bends & softens sharp lines like real glass
            float spread = (2.6 + t * 4.0) * dpPx;
            float3 c0 = float3(wallpaper.eval(sampleBmpCoord(baseRoot)).rgb);
            float3 s1 = float3(wallpaper.eval(sampleBmpCoord(baseRoot + float2(spread, spread))).rgb);
            float3 s2 = float3(wallpaper.eval(sampleBmpCoord(baseRoot + float2(-spread, spread))).rgb);
            float3 s3 = float3(wallpaper.eval(sampleBmpCoord(baseRoot + float2(spread, -spread))).rgb);
            float3 s4 = float3(wallpaper.eval(sampleBmpCoord(baseRoot + float2(-spread, -spread))).rgb);
            rgb = 0.44 * c0 + 0.14 * (s1 + s2 + s3 + s4);
        }

        // Precompute unified diagonal unlock glint so bevel prism dispersion flares with the shine
        float unlockGlint = 0.0;
        float unlockDiagOffset = 0.0;
        if (shimmerProgress > 0.001 && shimmerProgress < 0.999) {
            float2 screenUv = (surfaceOrigin + fragCoord) / max(screenSize, float2(1.0));
            float diag = screenUv.x * 0.38 + screenUv.y * 0.62;
            float bandCenter = mix(-0.22, 1.24, shimmerProgress);
            unlockDiagOffset = diag - bandCenter;
            float dist = unlockDiagOffset / 0.13;
            float fadeEnvelope = sin(shimmerProgress * 3.14159265);
            unlockGlint = exp(-dist * dist) * fadeEnvelope;
        }

        // Outer chromatic prism dispersion along curved bevel
        if (t > 0.30) {
            float chroma = (3.6 + abs(lightSweep) * 2.2 + unlockGlint * 4.0) * dpPx * (t * t);
            float2 uvR = sampleBmpCoord(baseRoot + normal * chroma);
            float2 uvB = sampleBmpCoord(baseRoot - normal * chroma);
            rgb.r = float(wallpaper.eval(uvR).r);
            rgb.b = float(wallpaper.eval(uvB).b);
        }

        // Luminous chroma lift so refracted/blurred wallpaper colors glow cleanly through glass
        float luma = dot(rgb, float3(0.2126, 0.7152, 0.0722));
        float satBoost = mix(1.20, 1.32, isFrosted);
        rgb = mix(float3(luma), rgb, satBoost);

        // Optical core fill: crystal transmission vs luminous satin frosted acrylic
        if (isFrosted >= 0.5) {
            float3 frostTone = mix(float3(0.10, 0.12, 0.17), float3(0.98, 0.97, 0.95), isLight);
            float frostAmt = mix(0.16, 0.26, isLight);
            rgb = mix(rgb, frostTone, frostAmt);
        } else {
            float veil = mix(0.03, 0.14, isLight);
            rgb = mix(rgb, float3(1.0), veil);
        }

        // Exponentially feathered top edge sheen (zero horizontal cut line)
        float ny = fragCoord.y / max(resolution.y, 1.0);
        float topSheen = exp(-ny * 5.0) * mix(0.09, 0.18, isLight);
        rgb += float3(topSheen);

        // Gentle dark TIR internal thickness groove
        float tirCenter = 2.6 * dpPx;
        float tirWidth = 1.8 * dpPx;
        float tirDist = (inward - tirCenter) / max(tirWidth, 0.5);
        float tir = exp(-tirDist * tirDist) * mix(0.30, 0.18, isLight);
        rgb *= (1.0 - tir);

        // Paper-thin continuous directional Fresnel specular lip + soft inner bevel kiss
        float outerDist = (inward - 0.75 * dpPx) / max(0.85 * dpPx, 0.4);
        float outerEdge = exp(-outerDist * outerDist);

        float kissDist = (inward - 4.6 * dpPx) / max(1.4 * dpPx, 0.5);
        float innerKiss = exp(-kissDist * kissDist) * 0.22;

        float2 lightDir = normalize(float2(-0.68 + lightSweep * 0.58, -0.73 + abs(lightSweep) * 0.16));
        float tl = pow(max(dot(normal, lightDir), 0.0001), 1.4);
        float br = pow(max(dot(normal, -lightDir), 0.0001), 1.6);

        float spec = outerEdge * (0.15 + 0.64 * tl + 0.45 * br)
            + innerKiss * (0.08 + 0.24 * br + 0.16 * tl);
        rgb += float3(spec);

        // Unified screen-space diagonal prismatic crystal glint sweep on screen unlock
        if (unlockGlint > 0.0005) {
            float rimAmplify = 1.0 + t * 1.15 + outerEdge * 1.65;
            float3 glintColor = float3(1.04, 1.00, 0.96) + float3(0.12, 0.02, -0.10) * clamp(unlockDiagOffset * 4.0, -1.0, 1.0);
            rgb += glintColor * (unlockGlint * mix(0.32, 0.38, isLight) * rimAmplify);
        }

        // Light-mode crisp outer contact silhouette darkening
        if (isLight > 0.5 && inward < 0.7 * dpPx) {
            float contact = 1.0 - smoothstep(0.0, 0.7 * dpPx, inward);
            rgb -= float3(0.14 * contact);
        }

        rgb = clamp(rgb, 0.0, 1.0);
        return half4(half3(rgb), 1.0);
    }
"""

/**
 * Fallback pure translucent-alpha AGSL shader used when no matching system wallpaper
 * bitmap is available yet (e.g. before permission grant or for live video wallpapers).
 * Uses strict premultiplied-alpha Porter-Duff SrcOver composition (`rgb <= a`).
 */
private const val TRANSLUCENT_MOLDED_GLASS_AGSL = """
    uniform float2 resolution;
    uniform float2 surfaceOrigin;
    uniform float2 screenSize;
    uniform float cornerRadius;
    uniform float bevelWidth;
    uniform float dpPx;
    uniform float isFrosted;
    uniform float isLight;
    uniform float subtle;
    uniform float3 ambientTint;
    uniform float lightSweep;
    uniform float shimmerProgress;

    float sdRoundRect(float2 p, float2 halfSize, float r) {
        float2 q = abs(p) - halfSize + float2(r);
        return length(max(q, float2(0.0))) + min(max(q.x, q.y), 0.0) - r;
    }

    float4 overPremul(float4 dst, float3 srcRgb, float srcA) {
        float a = clamp(srcA, 0.0, 1.0);
        float3 c = clamp(srcRgb, 0.0, 1.0) * a;
        return float4(c + dst.rgb * (1.0 - a), a + dst.a * (1.0 - a));
    }

    half4 main(float2 fragCoord) {
        float2 halfSize = resolution * 0.5;
        float r = clamp(cornerRadius, 0.0, min(halfSize.x, halfSize.y));
        float2 p = fragCoord - halfSize;

        float sdf = sdRoundRect(p, halfSize, r);
        float inward = max(-sdf, 0.0);
        float bw = max(bevelWidth, 1.0);
        float t = clamp(1.0 - inward / bw, 0.0, 1.0);

        float eps = 1.5;
        float gx = sdRoundRect(p + float2(eps, 0.0), halfSize, r) - sdRoundRect(p - float2(eps, 0.0), halfSize, r);
        float gy = sdRoundRect(p + float2(0.0, eps), halfSize, r) - sdRoundRect(p - float2(0.0, eps), halfSize, r);
        float2 normal = normalize(float2(gx, gy) + float2(1e-5, 0.0));

        float ny = fragCoord.y / max(resolution.y, 1.0);
        float4 outCol = float4(0.0);

        if (isFrosted >= 0.5) {
            float3 frostRgb = mix(
                mix(float3(0.08, 0.10, 0.14), ambientTint, 0.10),
                float3(0.98, 0.97, 0.95),
                isLight
            );
            float frostA = mix(mix(0.48, 0.36, ny), mix(0.72, 0.56, ny), isLight);
            outCol = overPremul(outCol, frostRgb, frostA);
        } else {
            float3 clearRgb = mix(
                mix(float3(0.08, 0.10, 0.14), ambientTint, 0.08),
                float3(1.0),
                isLight
            );
            float clearA = mix(
                mix(0.14, 0.07, ny) * mix(1.0, 0.78, subtle),
                mix(0.40, 0.18, ny),
                isLight
            );
            outCol = overPremul(outCol, clearRgb, clearA);
        }

        float topSheen = exp(-ny * 5.0) * mix(0.10, 0.20, isLight);
        outCol = overPremul(outCol, float3(1.0), topSheen);

        float bevelLift = pow(max(t, 0.0001), 2.3) * mix(0.14, 0.18, isLight) * mix(1.0, 0.65, subtle);
        float3 bevelRgb = mix(float3(1.0), ambientTint * 0.45 + float3(0.65), 0.25);
        outCol = overPremul(outCol, bevelRgb, bevelLift);

        float tirCenter = 2.6 * dpPx;
        float tirWidth = 1.8 * dpPx;
        float tirDist = (inward - tirCenter) / max(tirWidth, 0.5);
        float tir = exp(-tirDist * tirDist) * mix(0.32, 0.18, isLight) * mix(1.0, 0.72, subtle);
        outCol = overPremul(outCol, float3(0.02, 0.03, 0.05), tir);

        float outerDist = (inward - 0.75 * dpPx) / max(0.85 * dpPx, 0.4);
        float outerEdge = exp(-outerDist * outerDist);

        float kissDist = (inward - 4.6 * dpPx) / max(1.4 * dpPx, 0.5);
        float innerKiss = exp(-kissDist * kissDist);

        float2 lightDir = normalize(float2(-0.68 + lightSweep * 0.58, -0.73 + abs(lightSweep) * 0.16));
        float tl = pow(max(dot(normal, lightDir), 0.0001), 1.4);
        float br = pow(max(dot(normal, -lightDir), 0.0001), 1.6);

        float specA = clamp(
            outerEdge * (0.16 + 0.68 * tl + 0.46 * br)
                + innerKiss * (0.07 + 0.22 * br + 0.14 * tl),
            0.0,
            0.92
        );
        outCol = overPremul(outCol, float3(1.0), specA);

        if (shimmerProgress > 0.001 && shimmerProgress < 0.999) {
            float2 screenUv = (surfaceOrigin + fragCoord) / max(screenSize, float2(1.0));
            float diag = screenUv.x * 0.38 + screenUv.y * 0.62;
            float bandCenter = mix(-0.22, 1.24, shimmerProgress);
            float unlockDiagOffset = diag - bandCenter;
            float dist = unlockDiagOffset / 0.13;
            float fadeEnvelope = sin(shimmerProgress * 3.14159265);
            float unlockGlint = exp(-dist * dist) * fadeEnvelope;
            if (unlockGlint > 0.0005) {
                float rimAmplify = 1.0 + t * 1.15 + outerEdge * 1.65;
                float glintA = clamp(unlockGlint * mix(0.32, 0.40, isLight) * rimAmplify, 0.0, 0.90);
                float3 glintRgb = clamp(
                    float3(1.0, 0.98, 0.95) + float3(0.10, 0.02, -0.08) * clamp(unlockDiagOffset * 4.0, -1.0, 1.0),
                    0.0,
                    1.0
                );
                outCol = overPremul(outCol, glintRgb, glintA);
            }
        }

        if (isLight > 0.5 && inward < 0.7 * dpPx) {
            float contact = 1.0 - smoothstep(0.0, 0.7 * dpPx, inward);
            outCol = overPremul(outCol, float3(0.10, 0.11, 0.14), 0.16 * contact);
        }

        float finalA = clamp(outCol.a, 0.0, 1.0);
        return half4(half3(clamp(outCol.rgb, 0.0, finalA)), half(finalA));
    }
"""

/**
 * True optical molded thick glass surface:
 * - Uses full [MOLDED_GLASS_AGSL] refraction + silky blur when a matching System Wallpaper
 *   bitmap is available via [LocalThickGlassBackdrop].
 * - Gracefully falls back to [TRANSLUCENT_MOLDED_GLASS_AGSL] otherwise so stale bitmaps
 *   are never refracted.
 * - For dimmed-overlay cards (e.g., [SettingsSheet]), pass `useBackdropRefraction = false`.
 */
@Composable
fun Modifier.thickMoldedGlass(
    cornerRadius: Dp,
    isFrosted: Boolean,
    isLight: Boolean,
    subtle: Boolean = false,
    useBackdropRefraction: Boolean = true
): Modifier {
    if (!useBackdropRefraction) {
        val shape = RoundedCornerShape(cornerRadius)
        val fillBrush = remember(isLight, isFrosted) {
            when {
                isLight && isFrosted -> Brush.verticalGradient(listOf(Color(0x9CFFFFFF), Color(0x78FFFFFF)))
                isLight -> Brush.verticalGradient(listOf(Color(0x48FFFFFF), Color(0x22FFFFFF)))
                isFrosted -> Brush.verticalGradient(listOf(Color(0x2E181B24), Color(0x1E10121A)))
                else -> Brush.verticalGradient(listOf(Color(0x1AFFFFFF), Color(0x09FFFFFF)))
            }
        }
        val rimBrush = remember(isLight) {
            Brush.linearGradient(
                0.00f to if (isLight) Color(0xD8FFFFFF) else Color(0x52FFFFFF),
                0.42f to if (isLight) Color(0x2E282C36) else Color(0x1AFFFFFF),
                0.76f to if (isLight) Color(0x24282C36) else Color(0x12FFFFFF),
                1.00f to if (isLight) Color(0xA8FFFFFF) else Color(0x36FFFFFF)
            )
        }
        return this
            .clip(shape)
            .background(fillBrush)
            .border(width = 0.95.dp, brush = rimBrush, shape = shape)
    }

    val backdrop = LocalThickGlassBackdrop.current
    val targetBitmap = if (backdrop != null) {
        if (isFrosted) backdrop.frostedBitmap else backdrop.clearBitmap
    } else {
        null
    }

    return if (backdrop != null && targetBitmap != null) {
        thickRefractedGlass(
            backdrop = backdrop,
            targetBitmap = targetBitmap,
            cornerRadius = cornerRadius,
            isFrosted = isFrosted,
            isLight = isLight,
            subtle = subtle
        )
    } else {
        thickTranslucentGlass(
            backdrop = backdrop,
            cornerRadius = cornerRadius,
            isFrosted = isFrosted,
            isLight = isLight,
            subtle = subtle
        )
    }
}

@Composable
private fun Modifier.thickRefractedGlass(
    backdrop: ThickGlassBackdropState,
    targetBitmap: Bitmap,
    cornerRadius: Dp,
    isFrosted: Boolean,
    isLight: Boolean,
    subtle: Boolean
): Modifier {
    val originState = remember { mutableStateOf(Offset.Zero) }
    val glassMotion = LocalThickGlassMotion.current
    val shaderBundle = remember(targetBitmap) {
        val runtimeShader = RuntimeShader(MOLDED_GLASS_AGSL)
        val bmpShader = BitmapShader(targetBitmap, Shader.TileMode.CLAMP, Shader.TileMode.CLAMP)
        runtimeShader.setInputShader("wallpaper", bmpShader)
        val paint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            shader = runtimeShader
        }
        Triple(runtimeShader, paint, Path())
    }

    return this
        .onGloballyPositioned { coords ->
            val pos = coords.positionInRoot()
            if (originState.value != pos) {
                originState.value = pos
            }
        }
        .drawBehind {
            val w = size.width
            val h = size.height
            if (w <= 1f || h <= 1f) return@drawBehind

            val origin = originState.value
            val screenW = backdrop.screenWidthPx.coerceAtLeast(1f)
            val screenH = backdrop.screenHeightPx.coerceAtLeast(1f)
            val bmpW = targetBitmap.width.toFloat().coerceAtLeast(1f)
            val bmpH = targetBitmap.height.toFloat().coerceAtLeast(1f)

            val cropScale = maxOf(screenW / bmpW, screenH / bmpH)
            val cropOffsetX = (screenW - bmpW * cropScale) * 0.5f
            val cropOffsetY = (screenH - bmpH * cropScale) * 0.5f
            val crPx = cornerRadius.toPx().coerceAtMost(minOf(w, h) * 0.5f)
            val bevelPx = (if (subtle) 11.dp else 24.dp).toPx()
            val refractPx = (if (subtle) 16.dp else 44.dp).toPx()
            val dpPx = 1.dp.toPx()
            val lightSweep = glassMotion?.pageScrollTilt?.floatValue ?: 0f
            val shimmer = glassMotion?.unlockShimmerProgress?.floatValue ?: 0f

            val (runtimeShader, paint, glassPath) = shaderBundle
            runtimeShader.setFloatUniform("resolution", w, h)
            runtimeShader.setFloatUniform("surfaceOrigin", origin.x, origin.y)
            runtimeShader.setFloatUniform("cropOffset", cropOffsetX, cropOffsetY)
            runtimeShader.setFloatUniform("cropScale", cropScale)
            runtimeShader.setFloatUniform("bmpSize", bmpW, bmpH)
            runtimeShader.setFloatUniform("cornerRadius", crPx)
            runtimeShader.setFloatUniform("bevelWidth", bevelPx)
            runtimeShader.setFloatUniform("refractionPx", refractPx)
            runtimeShader.setFloatUniform("dpPx", dpPx)
            runtimeShader.setFloatUniform("isFrosted", if (isFrosted) 1f else 0f)
            runtimeShader.setFloatUniform("isLight", if (isLight) 1f else 0f)
            runtimeShader.setFloatUniform("screenSize", screenW, screenH)
            runtimeShader.setFloatUniform("lightSweep", lightSweep)
            runtimeShader.setFloatUniform("shimmerProgress", shimmer)

            // Re-bind shader to guarantee HWUI uploads fresh uniforms on every scroll/shimmer frame.
            paint.shader = null
            paint.shader = runtimeShader

            if (isLight) {
                glassPath.reset()
                glassPath.addRoundRect(
                    RoundRect(0f, 0f, w, h, CornerRadius(crPx, crPx))
                )
                clipPath(glassPath, ClipOp.Difference) {
                    val spread = 8.dp.toPx()
                    val offsetY = 4.dp.toPx()
                    drawRoundRect(
                        color = Color(0x181C1810),
                        topLeft = Offset(-spread * 0.35f, offsetY),
                        size = androidx.compose.ui.geometry.Size(w + spread * 0.7f, h + spread * 0.45f),
                        cornerRadius = CornerRadius(crPx + spread * 0.3f, crPx + spread * 0.3f)
                    )
                }
            }

            drawIntoCanvas { canvas ->
                canvas.nativeCanvas.drawRoundRect(0f, 0f, w, h, crPx, crPx, paint)
            }
        }
}

@Composable
private fun Modifier.thickTranslucentGlass(
    backdrop: ThickGlassBackdropState?,
    cornerRadius: Dp,
    isFrosted: Boolean,
    isLight: Boolean,
    subtle: Boolean
): Modifier {
    val originState = remember { mutableStateOf(Offset.Zero) }
    val glassMotion = LocalThickGlassMotion.current
    val shaderBundle = remember {
        val runtimeShader = RuntimeShader(TRANSLUCENT_MOLDED_GLASS_AGSL)
        val paint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            shader = runtimeShader
        }
        Triple(runtimeShader, paint, Path())
    }

    return this
        .onGloballyPositioned { coords ->
            val pos = coords.positionInRoot()
            if (originState.value != pos) {
                originState.value = pos
            }
        }
        .drawBehind {
            val w = size.width
            val h = size.height
            if (w <= 1f || h <= 1f) return@drawBehind

            val origin = originState.value
            val screenW = (backdrop?.screenWidthPx ?: 1080f).coerceAtLeast(1f)
            val screenH = (backdrop?.screenHeightPx ?: 2400f).coerceAtLeast(1f)
            val tint = backdrop?.ambientTint ?: Color(0xFF38BDF8)
            val crPx = cornerRadius.toPx().coerceAtMost(minOf(w, h) * 0.5f)
            val bevelPx = (if (subtle) 10.dp else 22.dp).toPx()
            val dpPx = 1.dp.toPx()
            val lightSweep = glassMotion?.pageScrollTilt?.floatValue ?: 0f
            val shimmer = glassMotion?.unlockShimmerProgress?.floatValue ?: 0f

            val (runtimeShader, paint, glassPath) = shaderBundle
            runtimeShader.setFloatUniform("resolution", w, h)
            runtimeShader.setFloatUniform("surfaceOrigin", origin.x, origin.y)
            runtimeShader.setFloatUniform("screenSize", screenW, screenH)
            runtimeShader.setFloatUniform("cornerRadius", crPx)
            runtimeShader.setFloatUniform("bevelWidth", bevelPx)
            runtimeShader.setFloatUniform("dpPx", dpPx)
            runtimeShader.setFloatUniform("isFrosted", if (isFrosted) 1f else 0f)
            runtimeShader.setFloatUniform("isLight", if (isLight) 1f else 0f)
            runtimeShader.setFloatUniform("subtle", if (subtle) 1f else 0f)
            runtimeShader.setFloatUniform("ambientTint", tint.red, tint.green, tint.blue)
            runtimeShader.setFloatUniform("lightSweep", lightSweep)
            runtimeShader.setFloatUniform("shimmerProgress", shimmer)

            paint.shader = null
            paint.shader = runtimeShader

            if (isLight) {
                glassPath.reset()
                glassPath.addRoundRect(
                    RoundRect(0f, 0f, w, h, CornerRadius(crPx, crPx))
                )
                clipPath(glassPath, ClipOp.Difference) {
                    val spread = 8.dp.toPx()
                    val offsetY = 4.dp.toPx()
                    drawRoundRect(
                        color = Color(0x181C1810),
                        topLeft = Offset(-spread * 0.35f, offsetY),
                        size = androidx.compose.ui.geometry.Size(w + spread * 0.7f, h + spread * 0.45f),
                        cornerRadius = CornerRadius(crPx + spread * 0.3f, crPx + spread * 0.3f)
                    )
                }
            }

            drawIntoCanvas { canvas ->
                canvas.nativeCanvas.drawRoundRect(0f, 0f, w, h, crPx, crPx, paint)
            }
        }
}
