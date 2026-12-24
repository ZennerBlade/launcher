package com.obsidian.launcher.ui.glass

import android.graphics.RenderEffect
import android.graphics.RuntimeShader
import android.graphics.Shader
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.asComposeRenderEffect
import androidx.compose.ui.graphics.drawscope.translate
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.layer.GraphicsLayer
import androidx.compose.ui.graphics.layer.drawLayer
import androidx.compose.ui.layout.LayoutCoordinates
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.dp
import com.obsidian.launcher.ui.theme.LocalLauncherTheme

object GlassColors {
    // Pure neutral obsidian & graphite glass tokens
    val SpecularTop = Color(0x52FFFFFF)
    val SpecularSide = Color(0x18FFFFFF)
    val ScrimBackdrop = Color(0x8F050505)

    // Neutral platinum silver-white accent + obsidian contrast ink
    val Accent = Color(0xFFF2F2F5)
    val AccentSoft = Color(0x26F2F2F5)

    val TextPrimary = Color(0xFFF4F4F5)
    val TextSecondary = Color(0xFF98989F)
    val Danger = Color(0xFFFF5C5C)

    val AccentInteractive = Color(0xFFF2F2F5)
    val AccentInteractiveDeep = Color(0xFFDCDCE2)
    val AccentInteractiveSoft = Color(0x22FFFFFF)
    val AccentInteractiveBorder = Color(0x52FFFFFF)
    val AccentInteractiveText = Color(0xFFF4F4F5)

    // Semantic Status (verified green badge + quiet monochrome pending state)
    val StatusSuccess = Color(0xFF34D399)
    val StatusSuccessSoft = Color(0x2034D399)
    val StatusSuccessText = Color(0xFF6EE7B7)
}

/**
 * Premultiplied-alpha-safe AGSL shader simulating a curved optical glass bevel around a
 * rounded-rectangle perimeter: bends underlying light/bokeh inward along the SDF normal,
 * applies subtle chromatic dispersion only along the curved rim, lifts sampled bokeh
 * saturation, and adds a restrained upper-left/lower-right caustic catchlight.
 */
private const val LIQUID_BEVEL_AGSL = """
    uniform shader content;
    uniform float2 resolution;
    uniform float cornerRadius;
    uniform float bevelWidth;
    uniform float refractionStrength;
    uniform float saturationBoost;
    uniform float rimLightStrength;

    float sdRoundRect(float2 p, float2 halfSize, float r) {
        float2 q = abs(p) - halfSize + float2(r);
        return length(max(q, float2(0.0))) + min(max(q.x, q.y), 0.0) - r;
    }

    half4 main(float2 fragCoord) {
        float2 halfSize = resolution * 0.5;
        float r = clamp(cornerRadius, 0.0, min(halfSize.x, halfSize.y));
        float2 p = fragCoord - halfSize;

        float sdf = sdRoundRect(p, halfSize, r);
        float inward = max(-sdf, 0.0);
        float bw = max(bevelWidth, 1.0);
        float t = clamp(1.0 - inward / bw, 0.0, 1.0);
        float lens = pow(t, 1.9);

        // Outward normal via finite difference
        float eps = 1.5;
        float gx = sdRoundRect(p + float2(eps, 0.0), halfSize, r) - sdRoundRect(p - float2(eps, 0.0), halfSize, r);
        float gy = sdRoundRect(p + float2(0.0, eps), halfSize, r) - sdRoundRect(p - float2(0.0, eps), halfSize, r);
        float2 normal = normalize(float2(gx, gy) + float2(1e-5, 0.0));

        float2 disp = -normal * (lens * refractionStrength);
        float2 uv = clamp(fragCoord + disp, float2(0.0), resolution - float2(1.0));
        half4 baseCol = content.eval(uv);

        // Subtle rim chromatic dispersion strictly on outer curved bevel (neutral on grayscale)
        if (t > 0.40) {
            float chroma = pow(t, 2.2) * 2.0;
            float2 uvR = clamp(uv + normal * chroma, float2(0.0), resolution - float2(1.0));
            float2 uvB = clamp(uv - normal * chroma, float2(0.0), resolution - float2(1.0));
            baseCol.r = content.eval(uvR).r;
            baseCol.b = content.eval(uvB).b;
        }

        // Premultiplied-alpha-safe saturation boost + subtle bevel caustic catchlight
        float a = float(baseCol.a);
        if (a > 0.001) {
            float3 rgb = float3(baseCol.rgb) / a;
            float luma = dot(rgb, float3(0.2126, 0.7152, 0.0722));
            rgb = mix(float3(luma), rgb, saturationBoost);

            float2 lightDir = normalize(float2(-0.7071, -0.7071));
            float topLeftHit = max(dot(normal, lightDir), 0.0);
            float botRightHit = max(dot(normal, -lightDir), 0.0);
            float caustic = (topLeftHit * 0.16 + botRightHit * 0.10 + 0.04 * pow(t, 3.0)) * pow(t, 1.8) * rimLightStrength;
            rgb = clamp(rgb + float3(caustic), 0.0, 1.0);
            return half4(half3(rgb * a), half(a));
        }
        return baseCol;
    }
"""

/**
 * Transient hardware RenderEffect blur + depth scale applied via a structurally stable
 * `graphicsLayer` node so toggling overlays never tears down the underlying RenderNode subtree.
 */
private class CachedBlurEffect {
    var lastRadiusPx: Float = -1f
    var effect: androidx.compose.ui.graphics.RenderEffect? = null

    fun get(radiusPx: Float): androidx.compose.ui.graphics.RenderEffect {
        val q = (radiusPx * 2f).toInt() * 0.5f
        val safe = q.coerceAtLeast(0.5f)
        val existing = effect
        if (existing != null && lastRadiusPx == safe) return existing
        val created = RenderEffect.createBlurEffect(safe, safe, Shader.TileMode.CLAMP)
            .asComposeRenderEffect()
        lastRadiusPx = safe
        effect = created
        return created
    }
}

@Composable
fun Modifier.homeBackdropBlur(
    progressProvider: () -> Float,
    maxBlurDp: Dp = 20.dp,
    maxScaleDelta: Float = 0.04f
): Modifier {
    val cache = remember { CachedBlurEffect() }
    return this.graphicsLayer {
        val p = progressProvider().coerceIn(0f, 1f)
        if (p > 0.005f) {
            renderEffect = cache.get(maxBlurDp.toPx() * p)
            val scale = 1f - (maxScaleDelta * p)
            scaleX = scale
            scaleY = scale
        } else {
            renderEffect = null
            scaleX = 1f
            scaleY = 1f
        }
    }
}

/**
 * True Water-Drop / Liquid Glass container backed by a live offscreen [backdropLayer].
 * Optionally chains a hardware AGSL rounded-rectangle bevel refraction shader ([cornerRadius] > 0.dp),
 * cached per measured [IntSize] with zero per-frame allocations at 120Hz.
 */
@Composable
fun LiquidGlassSurface(
    backdropLayer: GraphicsLayer?,
    backdropCoordsProvider: () -> LayoutCoordinates? = { null },
    shape: Shape,
    modifier: Modifier = Modifier,
    blurRadius: Dp = 16.dp,
    refractionScale: Float = 1.04f,
    backdropTrigger: () -> Int = { 0 },
    backdropSampleOffsetProvider: (() -> Offset)? = null,
    backdropOcclusionColor: Color = Color(0xF209090B),
    tintColor: Color = Color(0x30121216),
    tintBrush: Brush? = null,
    rimTopLeft: Color = Color(0x62FFFFFF),
    rimMid: Color = Color(0x16FFFFFF),
    rimBottomRight: Color = Color(0x3EFFFFFF),
    rimStops: Array<Pair<Float, Color>>? = null,
    rimWidth: Dp = 0.85.dp,
    innerSheenBrush: Brush? = null,
    showInnerMeniscus: Boolean = false,
    innerMeniscusColor: Color = Color(0x28000000),
    innerMeniscusWidth: Dp = 1.dp,
    cornerRadius: Dp = 0.dp,
    bevelWidth: Dp = 18.dp,
    bevelRefractionStrength: Dp = 14.dp,
    saturationBoost: Float = 1.18f,
    rimLightStrength: Float = 0.85f,
    content: @Composable BoxScope.() -> Unit
) {
    val surfaceCoordsHolder = remember { arrayOfNulls<LayoutCoordinates>(1) }
    var measuredSize by remember { mutableStateOf(IntSize.Zero) }
    val density = LocalDensity.current
    val enableAgslBevel = LocalLauncherTheme.current.optics.enableAgslBevel

    val blurPx = with(density) { blurRadius.toPx().coerceAtLeast(0f) }
    val cornerRadiusPx = with(density) { cornerRadius.toPx().coerceAtLeast(0f) }
    val bevelWidthPx = with(density) { bevelWidth.toPx().coerceAtLeast(1f) }
    val refractionStrengthPx = with(density) { bevelRefractionStrength.toPx().coerceAtLeast(0f) }

    val cachedEffect = remember(
        enableAgslBevel,
        blurPx,
        cornerRadiusPx,
        bevelWidthPx,
        refractionStrengthPx,
        saturationBoost,
        rimLightStrength,
        measuredSize
    ) {
        val blurEffect = if (blurPx >= 0.5f) {
            RenderEffect.createBlurEffect(blurPx, blurPx, Shader.TileMode.CLAMP)
        } else {
            null
        }
        val combined = if (enableAgslBevel && cornerRadiusPx > 0f && measuredSize.width > 0 && measuredSize.height > 0) {
            val shader = RuntimeShader(LIQUID_BEVEL_AGSL).apply {
                setFloatUniform("resolution", measuredSize.width.toFloat(), measuredSize.height.toFloat())
                setFloatUniform("cornerRadius", cornerRadiusPx)
                setFloatUniform("bevelWidth", bevelWidthPx)
                setFloatUniform("refractionStrength", refractionStrengthPx)
                setFloatUniform("saturationBoost", saturationBoost)
                setFloatUniform("rimLightStrength", rimLightStrength)
            }
            val refractionEffect = RenderEffect.createRuntimeShaderEffect(shader, "content")
            if (blurEffect != null) {
                RenderEffect.createChainEffect(refractionEffect, blurEffect)
            } else {
                refractionEffect
            }
        } else {
            blurEffect
        }
        combined?.asComposeRenderEffect()
    }

    val effectiveRimBrush = remember(rimStops, rimTopLeft, rimMid, rimBottomRight) {
        if (rimStops != null) {
            Brush.linearGradient(*rimStops)
        } else {
            Brush.linearGradient(
                0.00f to rimTopLeft,
                0.45f to rimMid,
                1.00f to rimBottomRight
            )
        }
    }

    Box(
        modifier = modifier
            .onSizeChanged { measuredSize = it }
            .onGloballyPositioned { surfaceCoordsHolder[0] = it }
            .clip(shape)
    ) {
        if (backdropLayer != null) {
            Box(
                modifier = Modifier
                    .matchParentSize()
                    .graphicsLayer {
                        renderEffect = cachedEffect
                        scaleX = refractionScale
                        scaleY = refractionScale
                    }
                    .drawBehind {
                        @Suppress("UNUSED_EXPRESSION")
                        backdropTrigger()
                        if (backdropOcclusionColor.alpha > 0f) {
                            drawRect(backdropOcclusionColor)
                        }
                        val offset = if (backdropSampleOffsetProvider != null) {
                            backdropSampleOffsetProvider()
                        } else {
                            val bc = backdropCoordsProvider()
                            val sc = surfaceCoordsHolder[0]
                            if (bc != null && sc != null && bc.isAttached && sc.isAttached) {
                                bc.localPositionOf(sc, Offset.Zero)
                            } else {
                                Offset.Zero
                            }
                        }
                        translate(left = -offset.x, top = -offset.y) {
                            drawLayer(backdropLayer)
                        }
                    }
            )
        } else if (backdropOcclusionColor.alpha > 0f) {
            Box(
                modifier = Modifier
                    .matchParentSize()
                    .background(backdropOcclusionColor)
            )
        }

        Box(
            modifier = Modifier
                .matchParentSize()
                .then(
                    if (tintBrush != null) {
                        Modifier.background(tintBrush)
                    } else {
                        Modifier.background(tintColor)
                    }
                )
        )

        if (innerSheenBrush != null) {
            Box(
                modifier = Modifier
                    .matchParentSize()
                    .background(innerSheenBrush)
            )
        }

        if (showInnerMeniscus) {
            Box(
                modifier = Modifier
                    .matchParentSize()
                    .padding(0.9.dp)
                    .border(
                        width = innerMeniscusWidth,
                        color = innerMeniscusColor,
                        shape = shape
                    )
            )
        }

        Box(
            modifier = Modifier
                .matchParentSize()
                .border(
                    width = rimWidth,
                    brush = effectiveRimBrush,
                    shape = shape
                )
        )

        content()
    }
}

/**
 * Compact neutral frosted glass popup card for toolbars, resize controls, and dialogs.
 */
@Composable
fun GlassPopupCard(
    modifier: Modifier = Modifier,
    radius: Dp = 22.dp,
    content: @Composable BoxScope.() -> Unit
) {
    val shape = RoundedCornerShape(radius)
    Box(
        modifier = modifier
            .clip(shape)
            .background(
                Brush.linearGradient(
                    listOf(Color(0xE6202020), Color(0xD6141414))
                )
            )
            .border(
                1.dp,
                Brush.verticalGradient(listOf(GlassColors.SpecularTop, GlassColors.SpecularSide)),
                shape
            ),
        content = content
    )
}
