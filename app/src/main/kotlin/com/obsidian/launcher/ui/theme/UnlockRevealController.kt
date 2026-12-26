package com.obsidian.launcher.ui.theme

/**
 * Universal zero-flicker unlock reveal lifecycle used by ALL themes:
 * - [IDLE] (`progress = 1f`): Resting homepage, 100% visible, 0 GPU/CPU work.
 * - [ARMED] (`progress = 0f`): Pre-staged at Frame 0 while screen is off or covered by keyguard,
 *   guaranteeing SurfaceFlinger never flashes the resting homepage before the reveal begins.
 * - [PLAYING] (`progress = 0f -> 1f`): Animates smoothly from Frame 0 straight to [IDLE] (`1f`)
 *   with zero snap-back.
 */
enum class UnlockRevealPhase {
    IDLE,
    ARMED,
    PLAYING
}

/**
 * Pure-Kotlin, generation-guarded state machine for unlock reveal transitions.
 * Prevents stale cancelled animations from resetting a newer [ARMED] or [PLAYING] cycle.
 */
class UnlockRevealStateMachine {
    var phase: UnlockRevealPhase = UnlockRevealPhase.IDLE
        private set

    var playGeneration: Int = 0
        private set

    val restingProgress: Float
        get() = if (phase == UnlockRevealPhase.IDLE) 1f else 0f

    fun arm(style: UnlockRevealStyle): Boolean {
        if (style == UnlockRevealStyle.NONE) {
            phase = UnlockRevealPhase.IDLE
            return false
        }
        if (phase == UnlockRevealPhase.ARMED) return false
        phase = UnlockRevealPhase.ARMED
        return true
    }

    fun tryStartPlay(style: UnlockRevealStyle, isKeyguardLocked: Boolean): Boolean {
        if (style == UnlockRevealStyle.NONE) {
            phase = UnlockRevealPhase.IDLE
            return false
        }
        if (phase == UnlockRevealPhase.ARMED && !isKeyguardLocked) {
            phase = UnlockRevealPhase.PLAYING
            playGeneration++
            return true
        }
        return false
    }

    fun completePlay(generation: Int): Boolean {
        if (phase == UnlockRevealPhase.PLAYING && generation == playGeneration) {
            phase = UnlockRevealPhase.IDLE
            return true
        }
        return false
    }

    fun resetToIdle() {
        phase = UnlockRevealPhase.IDLE
    }
}

fun easeOutCubic(t: Float): Float {
    val c = t.coerceIn(0f, 1f)
    val inv = 1f - c
    return 1f - inv * inv * inv
}
