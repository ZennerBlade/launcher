# Design System & UX Specification — Custom ColorOS 17 Launcher (v2 Motion Edition)

**Target Hardware & OS:** Oppo Find X9 Pro (`ColorOS 17.0.2` / Android 17, ~6.78" 120Hz LTPO AMOLED)  
**Rendering Posture:** Zero continuous GPU blur over live wallpaper at rest (`windowShowWallpaper = true`). Crisp Double-Bezel Smoked Obsidian overlays, hairline elevation, 1:1 gesture coupling, and authored focal choreography (`ALPHABET_FAST_SCROLLER` Liquid Teardrop + Depth-of-Field Spotlight).

---

## 1. Design Tokens & Double-Bezel Craft

### 1.1 Color Tokens (Pure Neutral Obsidian Black-Gray Glass — Zero Blue Tint)
| Token | Dark Mode (Default) | Day Mode | Usage |
|---|---|---|---|
| `surfaceWorkspace` | `#00000000` (100% transparent) | `#00000000` (100% transparent) | Home workspace (`windowShowWallpaper = true`) |
| `surfaceShellOuter` | `#940A0A0A` (`#0A0A0A` @ `58%` alpha) | `#E8E5E7EB` | Double-Bezel outer shell for `DRAWER_SHEET_HOST` & `THUMB_FOLDER_SHEET` |
| `surfaceOverlay` | `#BD121212` (`#121212` @ `74%` alpha) | `#F0F3F4F6` (`#F3F4F6` @ `94%` alpha) | Inner core of Drawer, Thumb Folder, Page Overview, Context Popup, Settings |
| `surfaceElevated` | `#D91D1D1D` (`#1D1D1D` @ `85%` alpha) | `#FFFFFFFF` | Search pill, tab capsule track, morphing rail core, grouped settings cards |
| `borderHairline` | `#18FFFFFF` (`9.4%` white, `1dp`) | `#140F172A` (`8%` slate, `1dp`) | Outer & inner Double-Bezel perimeter edges |
| `specularTopRim` | `#52FFFFFF -> #18FFFFFF` (`32% -> 9.4%` white) | `#99FFFFFF` | Top arc catchlight on Double-Bezel inner core (`1dp`) |
| `scrimWallpaperEdge` | `#00000000` -> `#59050505` (`35%` bottom `88dp`) | `#00000000` -> `#33050505` (`20%` bottom `88dp`) | Optional subtle bottom gradient behind Dock if bright wallpaper drops below `4.5:1` |
| `textPrimary` | `#F4F4F5` | `#0F131A` | Primary labels, drawer titles, folder headers |
| `textSecondary` | `#98989F` | `#525C6B` | Subtitles, inactive tab, settings descriptions |
| `textWallpaperLabel` | `#F8FAFC` + `0.75dp` `#A6000000` shadow | `#F8FAFC` + `0.75dp` shadow (or `#0F131A` if `HINT_SUPPORTS_DARK_TEXT`) | Home icon labels over live wallpaper |
| `colorAccent` | `#F2F2F5` (Platinum silver-white; `OnAccent = #0E0E0F`) | `#18181B` | Active tab/segment highlights, `WIDGET_RESIZE_FRAME`, switches/sliders, `★ Main` badge |
| `colorDanger` | `#F87171` | `#DC2626` | Page delete confirmation, widget/app remove emphasis |

### 1.2 Double-Bezel (Doppelrand) & Elevation Rules
- **Double-Bezel Hardware Architecture (`DRAWER_SHEET_HOST`, `THUMB_FOLDER_SHEET`):**
  - Outer shell: `R_outer = 32dp` (Drawer) / `26dp` (Folder), `surfaceShellOuter`, `1dp` `#1FFFFFFF` hairline, `padding = 6dp`.
  - Inner core: concentric `R_inner = 26dp` / `20dp`, `surfaceOverlay`, `1dp` `specularTopRim` top highlight.
- **Declare Elevation Once:** Zero fuzzy drop shadows on sheets, folders, or cards. Floating controls (`CONTEXT_ACTION_POPUP`, `ALPHABET_FAST_SCROLLER` Liquid Teardrop, `DRAG_PROXY`) use a tight `8dp` ambient shadow + `1dp` rim.

### 1.3 Spacing, Grid & Radii (4dp / 8dp Base Scale)
- **Spacing Scale:** `space1 = 4dp`, `space2 = 8dp`, `space3 = 12dp`, `space4 = 16dp`, `space5 = 20dp`, `space6 = 24dp`, `space8 = 32dp`.
- **Home Grid & Drawer Geometry (Find X9 Pro ~412×915dp logical):**
  - Home horizontal outer margin: `16dp`; cell gap: `8dp` H / `10dp` V; `PERSISTENT_DOCK` `height = 76dp`, `bottomPadding = navBarInset + 8dp`.
  - Drawer airy rhythm: `36dp × 4dp` handle (`24%` white), `16dp` outer grid padding, `14dp` H / `18dp` V icon spacing, `26%` white `12sp` Bold sticky letter markers on `All Apps`.
  - Minimum touch target: `48dp × 48dp` across all interactive controls.
- **Corner Radii:** `R_sheet_outer = 32dp`, `R_sheet_inner = 26dp`, `R_folder = 24dp`, `R_widget = 24dp`, `R_tile = 16dp`, `R_pill = 999dp`.

### 1.4 Typography Scale (Roboto Flex / System Sans + Tabular Numerals)
- Enforce `fontFeatureSettings = "tnum"` on all clocks, folder counts, widget metrics, and index indicators.
- `typeTitleLarge`: `20sp`, SemiBold (`600`), `-0.02em` — Folder title, Settings headers
- `typeTitleMedium`: `15sp`, SemiBold (`600`), `-0.01em` — `DRAWER_TAB_SWITCHER`, section titles
- `typeBody`: `14sp`, Medium (`500`) — Search input, `CONTEXT_ACTION_POPUP` items
- `typeLabelDrawer`: `12.5sp`, Medium (`500`), 1 line ellipsized — `Remaining` / `All Apps` icon labels
- `typeLabelHome`: `11.5sp`, Medium (`500`), 1 line ellipsized — Home & Dock icon labels
- `typeMicro`: `10.5sp`, Bold (`700`), `0.02em` — `ALPHABET_FAST_SCROLLER` A–Z rail
- `typeTeardrop`: `24sp`, Bold (`700`) — Liquid Teardrop focal letter

---

## 2. Motion Choreography (120Hz Physics & Authored Focal Moments)

**Curve & Spring Standard:** Exponential ease-out `CubicBezierEasing(0.16f, 1.0f, 0.30f, 1.0f)` or critically/near-critically damped spring (`dampingRatio = 0.85f–1.0f`, `stiffness = 500f`). **Exit faster than entrance.** Honor `ANIMATOR_DURATION_SCALE == 0f` by snapping spatial movement while keeping opacity/state transitions legible.

### 2.1 Coupled Home-to-Drawer Depth & Tab Continuity
- **1:1 Vertical Pull Physics (`sheetProgress: 0f..1f`):**
  - Dragging up on Home (`AnchoredDraggableState`) drives `DRAWER_SHEET_HOST` (`240ms` open / `190ms` close).
  - Simultaneously scales `WORKSPACE_PAGER` + `PERSISTENT_DOCK` (`1.0f -> 0.93f`) and fades backdrop dim (`0% -> 52%` `#040507`) at zero live-wallpaper blur cost.
- **Fluid Sliding Tab Pill (`DRAWER_TAB_SWITCHER`):**
  - Active capsule inside the Double-Bezel tab track binds continuously (`0f..1f`) to `pagerOffsetFraction` (`Remaining ↔ All Apps`), adding subtle mid-travel stretch (`scaleX = 1f + 0.12f * sin(pi * f)`) and smooth label ink `lerp`.
- **Origin-Anchored `THUMB_FOLDER_SHEET` & `PAGE_INDICATOR_PILL`:**
  - Folder expands (`210ms`) from tapped folder `originBounds` into the lower-60% Double-Bezel sheet; items enter with a capped `20ms` stagger (`<= 90ms` total across first 5 items, `alpha: 0->1`, `translationY: 10dp->0dp`).
  - `PAGE_INDICATOR_PILL` morphs continuously with `pagerOffsetFraction` between the `⌂` home glyph (page `0`) and an elongated `16dp × 5dp` `colorAccent` capsule across `5dp` dots (`1.6s` idle fade to `45%` alpha).

### 2.2 Signature Focal Moment: Unified Single-Path Morphing A–Z Scroller + Zero-Flicker Depth-of-Field Spotlight
**Motion Thesis:** One continuous thumb contact organically bows the scrollbar gutter itself (`edgePath` + `fillPath`) leftward into the drawer, carrying every letter smoothly along the wave with zero straight line cutting behind and zero duplicate teleporting glyphs.

1. **Deterministic Phase Blocking (`state = f(pointerY, vy, scrubProgress)`):**
   - **Phase 1 (Rest, `scrubProgress = 0f`):** Full-height `26dp` neutral open-right gutter (`#0AFFFFFF -> #14FFFFFF`, `1dp` faded left edge), letters at `11sp` (`46%` alpha `#98989F`), all apps `100%` sharp (`0` GPU blur passes).
   - **Phase 2–3 (Active Gaussian Gutter Wave, 1:1):** `edgePath` curves smoothly leftward (`xLeft(y) = railLeftX - 48dp * p * exp(-0.5 * ((y - focusY) / sigma)^2)`, `sigma = clamp(step * 1.95, 38dp, 54dp)`) with zero separate pasted bubble or straight vertical line behind. Each section letter renders **once** (measured at `22sp` Bold), smoothly moving leftward (`37.4dp` max) and scaling `1.0f -> 2.05f` (`11sp -> 22.5sp` peak, `#98989F -> #FFFFFF`). Fires `CLOCK_TICK` on letter boundaries.
   - **Phase 4 (Release / Retract Settle):** `scrubProgress` animates `1f -> 0f` via `spring(dampingRatio = 0.85f, stiffness = 500f)` so the gutter curve flattens smoothly back to rest.
2. **120Hz Zero-Flicker Borderless Depth-of-Field App Spotlight:**
   - **Background Grid Layer:** Single hardware `Modifier.graphicsLayer { renderEffect = BlurEffect(20dp) }` + `alpha = 0.20f` + `scale = 0.93f` on the grid container (`null` / `0` passes at rest). Cells hide (`alpha = 0f`) **only** when already present in `overlayVisibleKeys` (preventing 1-frame vanishes).
   - **Safe-Band Scroll Guard:** Skips `scrollToItem` whenever a matching `AppRow` is already cleanly visible inside `[12%, 76%]` of `viewportHeight`.
   - **Elevated Foreground Spotlight Layer:** Uses synchronous `IconResolver.getCachedIcon(...)` (`240`-entry `LruCache`) with `showPlaceholder = false` and `alpha = 1f` so icons never blink, rendering matching apps **borderless** (`scale = 1.08f`, `translationY = -3dp`, `#D9050505` shadow).

---

## 3. Gesture + Normal Interactive Coexistence Matrix (ColorOS 17.0.2)

| Surface / Zone | Continuous 1:1 Gesture | Coexisting Tap / Scroll | Arbitration Rule |
|---|---|---|---|
| **Home Workspace (`WORKSPACE_PAGER`)** | Horizontal page swipe (`-N..0..+M`); Pinch-in (`<0.86f`) -> Overview; Upward swipe -> Drawer (`sheetProgress`) | Icon/Folder/Dock taps, Long-press (`360ms`), **Empty-space double-tap lock**, Widget taps/scrolls | Child icons & `AppWidgetHostView` handle taps/vertical widget scroll first. Vertical upward swipe (`\|dy\| > \|dx\| * 1.3f`) drives `sheetProgress`. Double-tap lock runs strictly on `EmptyCell` (`<=250ms`, `<=16dp` drift). |
| **Drawer Header & Grid (`DRAWER_SHEET_HOST`)** | Vertical pull-down -> close Drawer; Horizontal swipe -> `Remaining <-> All Apps` | Vertical `LazyVerticalGrid` scroll; Icon tap/long-press-drag; Search & Tab taps | Top Double-Bezel handle (`68dp`) always drags `sheetProgress` down. Over grid, `NestedScrollConnection` scrolls list normally until `firstVisibleItemIndex == 0 && scrollOffset == 0`, then hands off seamlessly to drawer collapse. |
| **Tab Switcher (`DRAWER_TAB_SWITCHER`)** | Continuous horizontal pager swipe across grid body | Direct tap on `Remaining` / `All Apps` pills or Settings gear | Horizontal swipe outside the `28dp` A–Z rail drives `pagerOffsetFraction` 1:1; pill taps animate `pagerState` (`220ms`). |
| **Right-Edge Scroller (`ALPHABET_FAST_SCROLLER`)** | Vertical drag along full-height `32dp` rail -> Liquid Teardrop + Borderless Spotlight; tap letter to jump | Grid scroll, `Remaining <-> All Apps` swipe, **ColorOS Edge-Back** | Dynamic sliding `200dp` `systemGestureExclusion` window tracks `pointerY` during active scrub (rests centered at `60%` height), keeping ColorOS Edge-Back functional while protecting full-height A–Z drags. |
| **Bottom Thumb Search Pill** | IME slide (`imePadding()`) | Tap to focus/type, clear `×`, filtered launch | `48dp` clickable pill captures taps cleanly above `navigationBars` inset without colliding with ColorOS bottom Home pill. |

---

## 4. Settings Hierarchy (`LauncherSettingsActivity`, <= 2 Levels)
1. **Home & Grid:** Grid rows × columns, icon scale, Home icon labels (On/Off), Dock slots & visibility, Optional Dock Drawer Button, Double-Tap Empty Space to Lock.
2. **App Drawer:** **Apply Icon Pack / Theme to App Drawer** toggle (Default **ON**; when **OFF**, drawer shows default native icons while Home keeps custom pack/icons), Search bar placement (Bottom Thumb-Zone vs Top Header), Auto-open keyboard.
3. **Appearance & Icon Packs:** Installed Icon Pack selector, Theme mode (Auto / Smoked Obsidian Dark / Day), Material You `<monochrome>` toggle (OFF by default), Bottom legibility scrim.
4. **ColorOS 17 Setup Checklist:** Live status + deep-links for Default Home (`ROLE_HOME`), Accessibility Lock Screen (+ ColorOS *"Allow Restricted Settings"* guide), Battery Unrestricted / Auto-Launch / Lock in Recents.
