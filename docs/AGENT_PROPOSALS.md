# Phase 0 Multi-Agent Proposals — Custom ColorOS 17 Launcher

Compiled from parallel specialist analyses (`launcher-pm`, `launcher-architect`, `launcher-designer`) for **Oppo Find X9 Pro (ColorOS 17.0.2)**.

---

## Part 1: Product Manager Analysis (`launcher-pm`)

### 1. Competitive Landscape & Gap Analysis

| Capability | Stock ColorOS Launcher | Lawnchair | Nova Launcher | Niagara Launcher | Smart Launcher 6 | Kvaesitso |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Widgets (`AppWidgetHost`)** | Rigid grid; native blur restricted to OEM allowlisted widgets. | Clean `AppWidgetHost` grid & padding; no native widget stacks. | Deep grid/overlap/padding control; no native widget stacks. | Inline + compact stack, restricts freeform multi-column grids. | Native **Widget Stacks** + responsive sizing; limited visual wrappers. | Card/search-centric widgets + built-in cards; less grid freedom. |
| **Icon Tinting / Color Consistency** | Inconsistent dynamic tinting; 3rd-party apps & large folders break style. | Good Material You (`Lawnicons` + accent), forced tint can hurt legibility. | Mostly relies on external tools (e.g., *Icon Pack Studio*). | Uniform vertical list, clean fallbacks, less MIUI-style color tinting. | Strong wallpaper-driven adaptive tinting; universal recolor still leans on packs. | Native themed icons + "Force themed icons" monochrome fallback. |
| **3rd-Party Icon Packs** | Partial pack support; historically quirky inside large folders/search. | Full pack support + per-app overrides. | Industry standard for multi-pack overrides & masking. | Supports 3rd-party packs tuned for vertical list. | Full pack support + custom shape/adaptive handling. | Supports 3rd-party packs + shape/scaling overrides. |

**Key Strategic Gaps:**
1. No single launcher seamlessly unites **freeform `AppWidgetHost` grids/stacks** + **100%-coverage MIUI/Material-You icon tinting** + **multi-pack icon overrides & tint-over-pack fusion**.
2. Stock ColorOS walls off visual treatments to OEM widgets and breaks icon consistency in expanded folders.

### 2. Flagship Ergonomics on Find X9 Pro (~6.78" Tall Display)
- **Thumb-Zone Dead Space:** Top 35–45% requires grip shifting; top search bars and upper icon rows add constant friction.
- **Widget Clutter vs. Glanceability:** Without widget stacks or collapsible trays, multi-widget setups force multi-page swipe fatigue.
- **"Broken Canvas" Tinting:** Even 2–3 untinted legacy icons (banking, transit, games) ruin an entire MIUI/Material-You home screen.
- **Folder Friction:** Large folders break custom icons on stock ColorOS; small folders force 2-step reach-and-tap flows.

### 3. Proposed Feature Concepts Around the 3 Pillars
- **Concept A — Smart Widget Stacks + Unified Surface Wrappers:** Swipeable `AppWidgetHost` stacks in any slot + optional harmonized card wrapper (consistent corner radius, wallpaper-tinted plate, optical trim for mismatched third-party padding) + optional thumb-zone widget sheet.
- **Concept B — 100%-Coverage Icon Tinting Engine + Per-App Rules:** 3-tier pipeline (`<monochrome>` -> silhouette/duotone luminance extraction -> clean container fallback), dual Wallpaper Dynamic + MIUI manual hue/saturation sliders, and per-app *"Keep Original Colors"* toggle.
- **Concept C — Multi-Pack Icon Mixer + Tint-Over-Pack Fusion:** Primary icon pack + per-app overrides from *any* installed pack + optional recoloring applied *through* static glyph/line icon packs.
- **Concept D — Ergonomic Bottom-Up Flow:** Bottom-anchored search + quick-filter chips (including optional MIUI/Poco-style color-bucket filtering) + thumb-reachable expandable folders.

---

## Part 2: Android Systems & Tech Stack Architecture (`launcher-architect`)

### 1. Tech Stack Recommendation: Native Kotlin + Jetpack Compose
- **Why Native Kotlin + Compose over React Native / Flutter:**
  - **Resident Memory & Process Survival:** ~35–70 MB PSS without JS VM or Flutter engine overhead, surviving ColorOS background pressure during heavy camera/gaming sessions.
  - **Cold-Start / Resume:** Instant `singleTask` Activity resume with no engine splash flicker.
  - **Live Wallpaper Compositing:** Direct `android:windowShowWallpaper="true"` + `FLAG_SHOW_WALLPAPER` without `SurfaceView`/`TextureView` z-order lag.
  - **`AppWidgetHost` Native Integration:** Direct `AppWidgetHostView` hosting via `AndroidView` with clean nested touch interception and `OPTION_APPWIDGET_SIZES` updates.

### 2. Pillar 1 — Widgets (`core:widgets`)
- Singleton `AppWidgetHost(applicationContext, HOST_ID)` + `AppWidgetManager`; `startListening()` in `onStart()`, `stopListening()` in `onStop()`.
- Binding flow: `allocateAppWidgetId()` -> `bindAppWidgetIdIfAllowed()` -> fallback `ACTION_APPWIDGET_BIND` -> `startAppWidgetConfigureActivityForResult()` when `configure != null` (respecting `WIDGET_FEATURE_RECONFIGURABLE` / `CONFIGURATION_OPTIONAL`). Always `deleteAppWidgetId()` on cancel/failure to avoid orphan IDs.
- Dynamic sizing via `hostView.updateAppWidgetSize(optionsBundle, listOfSizes)` (`OPTION_APPWIDGET_SIZES`) for portrait/landscape grid spans.
- **Scrollable Widget Touch Interception inside Compose:** Custom `LauncherAppWidgetHostView : AppWidgetHostView` overrides `onInterceptTouchEvent` to call `parent?.requestDisallowInterceptTouchEvent(true)` for vertical scroll gestures inside `ListView`/`RecyclerView` widgets, plus a custom `CheckForLongPress` helper for launcher drag/resize without breaking widget `PendingIntent` clicks.

### 3. Pillar 2 — MIUI / Material-You Icon Tinting Engine (`core:icons` + `core:theming`)
- **Layer A (`<monochrome>`):** API 33+ `AdaptiveIconDrawable.monochrome` tinted with `BlendMode.SRC_IN` over a customizable adaptive plate (`Path`: squircle, circle, rounded-rect, teardrop).
- **Layer B (MIUI Dual-Layer Plate + Glyph Palette):** Supports both `WallpaperManager.getWallpaperColors(FLAG_SYSTEM)` (`OnColorsChangedListener` + Material/HCT dynamic tones) and manual MIUI-style preset/hex pickers for plate background + glyph tint.
- **Layer C (Algorithmic Forced-Tint Fallback):** Off-thread (`Dispatchers.Default`) processing cached to disk/memory LRU keyed by `(packageName, versionCode, themeHash)`:
  - *Mode 1 (Glyph Extraction):* Outer background detection/strip + perceptual luminance contrast stretch into an alpha mask tinted cleanly onto the plate.
  - *Mode 2 (Tonal Duotone / AGSL Shader):* Saturation-zeroed `ColorMatrix` + tonal mapping (`RuntimeShader` / `LightingColorFilter`) so complex icons (games/photos) retain legibility without turning into unreadable blobs.
- **Optional Color Drawer Filter:** `androidx.palette.graphics.Palette` dominant-hue bucketing (6–8 perceptual color dots) for MIUI/Poco-style drawer filtering.

### 4. Pillar 3 — Third-Party Icon Packs (`core:icons`)
- Query installed packs via `PackageManager.queryIntentActivities` (`org.adw.launcher.THEMES`, `com.novalauncher.THEME`, `com.anddoes.launcher.THEME`, `com.dlto.atom.launcher.THEME`).
- Sideloaded personal APK safely declares `QUERY_ALL_PACKAGES` + `<queries>`.
- Parse `res/xml/appfilter.xml` (fallback `assets/appfilter.xml`) via `XmlPullParser` for `<item component="..." drawable="..."/>`, `<calendar prefix="..."/>` (refreshing on `ACTION_DATE_CHANGED`), and `<iconback>`, `<iconmask>`, `<iconupon>`, `<scale>`.
- Option to pass resolved pack drawables through Layer C Tinting so monochrome/line packs can also pick up dynamic wallpaper tints.

### 5. ColorOS 17.0.2 / Find X9 Pro Compatibility (`core:coloros`)
- **Default Home:** `RoleManager.ROLE_HOME` request + fallback deep-link to `Settings.ACTION_HOME_SETTINGS`.
- **Gesture Navigation & Micro-Stutter Mitigation:** ColorOS 17 supports third-party launcher gesture nav natively; keep `MainLauncherActivity` `singleTask` + `stateNotNeeded` + `configChanges` handled, keep `HorizontalPager` warm (`beyondViewportPageCount = 1`), and avoid any main-thread I/O on `onNewIntent`/`onResume`.
- **Battery / Process Lock:** In-app ColorOS checklist checking `isIgnoringBatteryOptimizations`, plus deep-links/guides for **Allow Background Activity**, **Auto-launch**, and **Lock in Recents**.
- **ColorOS Dual Apps (App Cloner):** Enumerate apps via `LauncherApps.getActivityList(null, userHandle)` across all `UserManager.userProfiles` so cloned apps (user ID 999) appear and launch cleanly.

### 6. Proposed Module Layout
`app`, `core:model`, `core:data`, `core:widgets`, `core:icons`, `core:theming`, `core:coloros`, `feature:home`, `feature:drawer`, `feature:settings` (features never depend on other features).

---

## Part 3: UX & Visual Design Directions (`launcher-designer`)

### 1. Three Visual & Ergonomic Directions

1. **Folio Shelf** *(Tactile Hardware-Deck & Open-Sky Canvas)*
   - **Layout:** Upper ~40% open wallpaper breath zone (minimal date/next-event line); lower ~60% thumb deck with clamped widget rail (`<= 2` rows) + compact `5×3`/`4×3` grid + flush 4-app dock + bottom-anchored command sheet.
   - **Surfaces:** Zero whole-screen blur at rest; matte mineral/basalt scrims (`90%` alpha, `1dp` hairline rim).
   - **Type & Palette:** Wallpaper-keyed restrained basalt `#13161B` (day `#ECEAE4`), single clamped signal accent, **Roboto Flex** with tabular numerals (`tnum`).
   - **Trade-Off:** Sacrifices top-half page-1 icon density for one-handed reach and wallpaper framing.

2. **Obsidian Cut** *(True-Black AMOLED Stage & Spatial Depth)*
   - **Layout:** `4×2` hero widget zone pushed below the top notch + `4×4` open icon field; 2-tier thumb dock (4 pinned + 2 contextual/recent slots + side-configurable Search pill); dedicated swipe-left Widget Board; swipe-up Kinetic A–Z Drawer with tactile edge scrubber.
   - **Surfaces:** Progressive vertical edge vignette (`0%` -> `76%` `#040507`) behind the dock + Android `RenderEffect` backdrop blur (`24dp` over `82%` `#050608`) on overlays (clean opaque fallback `#07080B` if disabled).
   - **Type & Palette:** True OLED dark `#040507`/`#080A0D` + clamped `L* >= 62` wallpaper accent; **Switzer** geometric sans with tabular lining numerals.
   - **Trade-Off:** Bottom vignette darkens bright pastel wallpapers near the dock.

3. **Chroma Sheet** *(Wallpaper-Drenched Tonal Plane & Modular Tiles)*
   - **Layout:** Borderless bottom-weighted `4×6`/`5×6` modular grid with interlocking icons & `2×2`/`4×2` widgets, invisible locked bottom dock row, and continuous single-gesture morph from predictive 5-app strip + bottom search into full drawer.
   - **Surfaces:** Tonal scrimming in HCT/Monet space (`Tone 12` dark / `Tone 92` light at `93%` alpha) — zero heavy blur, depth purely via tonal steps.
   - **Type & Palette:** Drenched HCT 4-role palette with minimum chroma floor (`C >= 12`) so B&W wallpapers don't turn dead grey; **Manrope** with tabular numerals.
   - **Trade-Off:** Strong tonal unity can reduce visual separation between widgets unless framed carefully.

### 2. Three Icon-Tinting Treatments
- **Treatment A — Tinted Plate (Anodized Squircle):** Uniform squircle (`Tone 18` dark / `Tone 92` light) with `1dp` top specular rim and high-contrast monochrome glyph (`|T_fg - T_plate| >= 60`). Legacy/photographic icons fall back to desaturated contrast-stretched tint inside a `70%` safe zone.
- **Treatment B — Monochrome Glyph on Smoked Canvas (Frameless):** Floating vector-crisp glyphs directly over live wallpaper (`Tone 95` + subtle perimeter shadow in dark mode), sampling local grid-zone luminance. Complex icons that fail silhouette extraction get a `14%` alpha smoked capsule rather than breaking the floating field.
- **Treatment C — Duotone Accent Wash (MIUI-Inspired Selective Chroma):** Preserves 1-second app recognition by splitting icons into a neutral structural body (`Tone 90` / `Tone 22`) + one harmonized chroma highlight (wallpaper accent or quantized brand hue clamped to `C <= 48` dark mode to avoid OLED bloom).

### 3. Visual Coherence Rules (Icon Packs + Arbitrary Widgets)
- **Optical Mass Normalization:** Scan each icon pack bitmap's opaque bounding box at cache time to normalize visual scale so circular/square/glyph packs don't dwarf neighbors.
- **Per-Widget `Frame Mode` (`Auto / Unified Plate / Native`):** Automatically inject a contrast scrim under frameless widgets when wallpaper contrast drops, or wrap clashing opaque white widgets in a tight launcher-themed tray (`R = 24dp` matching Find X9 Pro's screen corners) with optional night-dimming `ColorMatrix`.
- **Optical Trim:** Compensate for third-party widgets' inconsistent internal `8dp–16dp` margins so visible card edges align cleanly with icon column gutters.
