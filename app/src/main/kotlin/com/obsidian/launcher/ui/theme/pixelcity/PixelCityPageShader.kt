package com.obsidian.launcher.ui.theme.pixelcity

import android.graphics.RenderEffect
import android.graphics.RuntimeShader
import androidx.compose.ui.graphics.RenderEffect as ComposeRenderEffect
import androidx.compose.ui.graphics.asComposeRenderEffect
import kotlin.math.roundToInt

/**
 * Hardware-accelerated AGSL mosaic pixelation + 4x4 ordered Bayer dissolve shader.
 * Turns outgoing/incoming Home pages (icons + shelves) into chunky pixel blocks that
 * dissolve away on swipe and materialize back crisp at rest (`progress == 0f` -> null effect, 0 GPU cost).
 */
private const val PIXEL_MOSAIC_DISSOLVE_AGSL = """
uniform shader content;
uniform float progress;
uniform float maxCellPx;

float bayer4(float x, float y) {
    if (y < 0.5) {
        if (x < 0.5) return 0.0;
        if (x < 1.5) return 8.0;
        if (x < 2.5) return 2.0;
        return 10.0;
    } else if (y < 1.5) {
        if (x < 0.5) return 12.0;
        if (x < 1.5) return 4.0;
        if (x < 2.5) return 14.0;
        return 6.0;
    } else if (y < 2.5) {
        if (x < 0.5) return 3.0;
        if (x < 1.5) return 11.0;
        if (x < 2.5) return 1.0;
        return 9.0;
    } else {
        if (x < 0.5) return 15.0;
        if (x < 1.5) return 7.0;
        if (x < 2.5) return 13.0;
        return 5.0;
    }
}

half4 main(float2 fragCoord) {
    float p = clamp(progress, 0.0, 1.0);
    float cell = max(1.0, floor(1.0 + p * p * maxCellPx));
    float2 cellIdx = floor(fragCoord / cell);
    float2 samplePos = (cellIdx + 0.5) * cell;
    half4 col = content.eval(samplePos);

    float dissolve = clamp((p - 0.22) / 0.74, 0.0, 1.0);
    if (dissolve <= 0.001) {
        return col;
    }

    float bx = floor(mod(cellIdx.x, 4.0));
    float by = floor(mod(cellIdx.y, 4.0));
    float thr = (bayer4(bx, by) + 0.5) / 16.0;

    if (dissolve > thr) {
        return half4(0.0);
    }

    // Subtle warm golden spark strictly on visible blocks bordering the dissolve frontier
    float edgeDist = thr - dissolve;
    if (col.a > 0.08 && edgeDist < 0.14) {
        float spark = (1.0 - edgeDist / 0.14) * 0.42;
        half3 gold = half3(0.95, 0.73, 0.35) * col.a;
        col.rgb = mix(col.rgb, gold, spark);
    }
    return col;
}
"""

/**
 * Per-page cache reusing one [RuntimeShader] and quantizing updates to 48 steps
 * for smooth 120Hz swipes with zero allocation churn and zero idle GPU cost.
 */
class PixelMosaicEffectCache {
    private val shader: RuntimeShader? = runCatching {
        RuntimeShader(PIXEL_MOSAIC_DISSOLVE_AGSL)
    }.getOrNull()

    private var lastStep: Int = -1
    private var lastMaxCellPx: Float = -1f
    private var cachedEffect: ComposeRenderEffect? = null

    fun get(progress: Float, maxCellPx: Float): ComposeRenderEffect? {
        val p = progress.coerceIn(0f, 1f)
        if (p <= 0.008f) return null
        val rs = shader ?: return null
        val safeMaxCell = maxCellPx.coerceAtLeast(4f)
        val step = (p * 48f).roundToInt().coerceIn(0, 48)
        if (step == 0) return null
        val existing = cachedEffect
        if (existing != null && step == lastStep && safeMaxCell == lastMaxCellPx) {
            return existing
        }
        val quantizedP = step / 48f
        rs.setFloatUniform("progress", quantizedP)
        rs.setFloatUniform("maxCellPx", safeMaxCell)
        val effect = RenderEffect.createRuntimeShaderEffect(rs, "content").asComposeRenderEffect()
        lastStep = step
        lastMaxCellPx = safeMaxCell
        cachedEffect = effect
        return effect
    }
}
