Start here: docs/HANDBOOK.md

# Custom Android Launcher — Project Context

- **Target Device & OS:** Oppo Find X9 Pro (`ColorOS 17.0.2`)
- **Workspace Root:** `c:\Users\coolp\OneDrive\Documents\Code\launcher`
- **Current Phase:** Phase 4, 5 & 6 Complete — `Obsidian Launcher` (`com.obsidian.launcher`) Installed & Running on Oppo Find X9 Pro (`CPH2791IN`, `3C161N001SQ00000`) and Verified on `Medium_Phone` Emulator
- **Key Docs:**
  - `docs/HANDBOOK.md` — Living project state, verified JDK/SDK paths, repo map, and build/install commands
  - `docs/PRD.md` — Phase 1 Product Requirements Document & acceptance criteria
  - `docs/TECH_STACK.md` — Locked Kotlin + Compose stack, 120Hz RenderNode blur & Phase 2 Groq BYOK hook
  - `docs/DESIGN.md` — Double-Bezel frosted glass Design System & Motion Choreography spec
  - `docs/COMPONENTS.md` — Phase 3.5 Locked Compose Component Registry
  - `docs/AGENT_PROPOSALS.md` — Phase 0 PM, Android Architect, and UX Design Director proposals

## Permanent Theme Policy — Mandatory Companion Icon Pack APK
- **Every built-in theme with bespoke icons MUST also ship a standalone companion Android/ColorOS Icon Pack module** (`:iconpack-<theme>`, e.g., `:iconpack-thickglass`, `:iconpack-pixelcity`), release-signed with `keystore/obsidian-release.jks`, with `isShrinkResources = false` (so `appfilter.xml`-only drawables are never stripped), exposing identical `res/xml/appfilter.xml` and `assets/appfilter.xml` plus all ColorOS / OnePlus / ADW / Nova / Apex / Lawnchair / Go / Smart Launcher icon pack discovery intent filters so ColorOS attaches the icons in Recents and system surfaces.
- **Cross-Theme Companion Icon Pack Identity Rule:** Every theme's companion Icon Pack APK uses the Obsidian Launcher gem styled in *that theme's visual identity* as its default APK icon (e.g., glowing cyan-ice glass gem for Thick Glass; gold-accented 8-bit pixel gem with sparkles for Nocturne 8-Bit). Furthermore, every built-in theme (and its companion icon pack) **MUST** ship bespoke crossover icons for all *other* themes' icon pack APKs, rendering the target theme's obsidian gem in the active theme's medium (e.g., Pixel Gem encased in Thick Glass when Thick Glass is active; Thick Glass Gem drawn in 16-bit pixels when Nocturne 8-Bit is active).

## Permanent Unlock Reveal Policy — Pre-Armed `IDLE (1f)` / `ARMED (0f)` / `PLAYING (0f→1f)`
- **Every theme unlock reveal animation MUST follow `UnlockRevealStateMachine` (`UnlockRevealController.kt`):**
  - `1f` = **IDLE (rest)**: 100% visible, `w < 0.999f` is `false` → zero idle GPU/CPU cost.
  - `0f` = **ARMED (Frame 0)**: Synchronously staged while screen is off (`ACTION_SCREEN_OFF` / `onStop`) or covered by keyguard (`onWindowFocusChanged(false)_locked`) so SurfaceFlinger **never** flashes the resting homepage before the animation starts.
  - `0f → 1f` = **PLAYING**: Triggered on the earliest `!isKeyguardLocked` signal (never blocked on `hasWindowFocus()`), settling directly at `1f` with no snap-back. Never rest at `0f` and branch on `w > 0.001f`.
  - **Window & Snapshot Suppression:** Always keep `setRecentsScreenshotEnabled(false)` in `MainLauncherActivity.onCreate` and `android:windowDisablePreview="true"` in `themes.xml` so ColorOS/Android never flashes a cached `SnapshotStartingWindow` screenshot of the resting homepage on top of our pre-armed Frame 0.
