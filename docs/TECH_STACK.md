# Phase 2 Locked Tech Stack & Engineering Specification

**Target Device & OS:** Oppo Find X9 Pro — ColorOS 17.0.2 (Android 17)  
**Verified Local Build Environment:**
- `JAVA_HOME`: `C:\Program Files\Android\Android Studio\jbr`
- `ANDROID_HOME`: `C:\Users\coolp\AppData\Local\Android\Sdk`
- Installed SDK Platforms: `android-33`, `android-34`, `android-35`, `android-36` (`build-tools` up to `36.1.0`)
- **Locked SDK Config:** `compileSdk = 36`, `targetSdk = 36`, `minSdk = 34` (zero extra SDK download friction; native modern Android support on ColorOS 17.0.2).

---

## 1. Minimal-Footprint Stack & Dependency Choices

| Layer | Locked Choice | Rationale (Size, Battery, 120Hz Speed) |
|---|---|---|
| **Language & UI** | **Kotlin + Jetpack Compose** (Compose BOM: `foundation`, `ui`, `material3` only) | Native ART execution, zero JS/Flutter engine overhead, 120Hz LTPO frame pacing, direct `windowShowWallpaper` transparency. |
| **Widget Interop** | `AndroidView` + custom `LauncherAppWidgetHostView` (`AppWidgetHostView` subclass) | Direct in-process `RemoteViews` hosting without fragile platform bridges. |
| **Dependency Injection** | **Manual Constructor DI (`AppContainer`)** | Eliminates Hilt/Dagger KSP/kapt codegen, reduces APK size and clean-build times, keeps dependency graph explicit. |
| **Workspace Persistence** | **Jetpack Room (KSP)** | Structured relational persistence for bidirectional pages (`pageId`), grid coordinates `(col, row, spanX, spanY)`, folders, dock items, and `appWidgetId` bindings. |
| **User Preferences** | **Jetpack DataStore (Preferences)** | Async, non-blocking storage for grid rows/cols, dock count/visibility, icon scale, label visibility/size, active icon pack, and gesture toggles. |
| **Icon & Image Cache** | **Custom `LruCache` + `DiskLruCache` (WebP/PNG)** (no Coil/Glide needed for icons) | Avoids pulling heavy general-purpose image loaders just for static `192×192` app/pack bitmaps. |
| **APK Shrinking & Packaging** | `isMinifyEnabled = true` (**R8 Full Mode**), `isShrinkResources = true`, `arm64-v8a` ABI filter for personal Find X9 Pro build, `META-INF` packaging excludes | Keeps release APK minimal (~3–6 MB) with dead-code stripping across Compose and Room. |

---

## 2. Battery & 120Hz Performance Architecture

- **Zero Background Drain Policy:**
  - **Zero** always-running background `Service`s, **zero** `WorkManager` periodic syncs, **zero** `AlarmManager` wakeups, and **zero** broadcast polling loops.
  - Only system-driven callbacks active while resident: `LauncherApps.Callback` (app install/uninstall/update) and `ACTION_DATE_CHANGED` / `ACTION_TIMEZONE_CHANGED` (only registered when a dynamic calendar icon pack is active, or checked cheaply on `onStart`).
- **Scoped Widget Listening:**
  - `AppWidgetHost.startListening()` is called strictly in `MainLauncherActivity.onStart()` and `AppWidgetHost.stopListening()` in `onStop()`. Widgets consume **0% CPU** when another app is in the foreground.
- **Zero-Cost Wallpaper Rendering:**
  - Uses `android:windowShowWallpaper="true"` + `FLAG_SHOW_WALLPAPER` with transparent Compose backgrounds on the Home workspace. **No continuous GPU `RenderEffect` / blur shaders** running over live wallpapers at rest (optional subtle dim scrim only when opening the App Drawer or folders).
- **O(N) In-Memory `Remaining` vs `All Apps` Derivation:**
  - `HomeRepository` exposes `placedComponentKeys: StateFlow<Set<ComponentKey>>` (union of all icons on any `-N..+M` page, inside any Home folder, and in the Dock, keyed by `(ComponentName, UserHandle)`).
  - `AppRepository` exposes `allInstalledApps: StateFlow<List<AppEntry>>` via `LauncherApps.getActivityList(null, userProfile)` across all `UserManager.userProfiles` (supporting ColorOS Dual Apps / Work Profile).
  - `DrawerViewModel` combines both flows in memory (`~150–400` items = `<0.5 ms`):
    - `remainingApps = allInstalledApps.filterNot { it.key in placedComponentKeys }`
    - `allApps = allInstalledApps`
  - Precomputed A–Z section index map (`Map<Char, Int>`) enables instant O(1) draggable fast-scroller jumps at 120Hz without list scanning during drags.

---

## 3. Bidirectional Home Pages Architecture (`-N ... 0 ... +M`)

### Data Model & Pager Mapping
- **Signed Integer Page Identity:** Pages are stored in Room (`WorkspacePageEntity`) with a signed integer `pageId: Int`:
  - `0` = initial center anchor; negative IDs (`-1, -2, ...`) live to the **Left** (replacing Google Discover); positive IDs (`+1, +2, ...`) live to the **Right**.
  - A preference `defaultHomePageId: Int` (default `0`, user-configurable to any existing `pageId`) designates the Home snap-back target.
- **Stable Index Mapping for `HorizontalPager`:**
  - Sort active pages ascending by `pageId`: `orderedPages = [-2, -1, 0, +1, +2]`.
  - Map `pagerIndex = orderedPages.indexOfFirst { it.pageId == targetPageId }`.
  - Pass `key = { index -> orderedPages[index].pageId }` to `HorizontalPager` so Compose preserves page state and `AppWidgetHostView` instances even if pages are dynamically inserted/deleted on the Left or Right.
- **Dynamic Add/Remove Without Corrupting Mappings:**
  - Adding a page on the Left inserts `minPageId - 1`; adding on the Right inserts `maxPageId + 1`. Existing `WorkspaceItemEntity.pageId` foreign keys (`icons`, `folders`, `widgets`) **never need renumbering**.
  - Deleting an empty (or confirmed) page deletes its `pageId` row and adjusts `pagerState` safely without shifting sibling `pageId`s.
- **Home Button / Gesture Snap-Back:**
  - `MainLauncherActivity` uses `android:launchMode="singleTask"`. Pressing Home or swiping Home while on any page triggers `onNewIntent(intent)` -> if already on Home (`hasWindowFocus()`), smoothly `animateScrollToPage(defaultHomeIndex)` (and closes open Drawer/Folder); if returning from another app, snaps directly to `defaultHomeIndex` (`scrollToPage` without stutter).

---

## 4. Double-Tap Empty Space to Lock Display on ColorOS 17

### Why Stock Double-Tap Fails in Third-Party Launchers
ColorOS's built-in "Double-tap to lock" gesture is implemented inside OPPO's proprietary system launcher touch handler, not at the WindowManager/SurfaceFlinger layer. Once `ROLE_HOME` belongs to a custom launcher, OPPO's gesture handler is no longer on screen.

### Biometric-Safe Implementation (Zero Background CPU/Battery)
- **Avoid `DevicePolicyManager.lockNow()`:** Legacy Device Admin locking forces a PIN/password on next unlock on modern Android/ColorOS, breaking ultrasonic fingerprint & face unlock.
- **Use Opt-In `AccessibilityService` + `GLOBAL_ACTION_LOCK_SCREEN`:**
  - Declare `ScreenLockAccessibilityService : AccessibilityService` in `AndroidManifest.xml` with `android.permission.BIND_ACCESSIBILITY_SERVICE`.
  - Minimal AAPT2-safe XML (`res/xml/screen_lock_accessibility.xml`):
    - `android:accessibilityFeedbackType="feedbackGeneric"`
    - `android:accessibilityFlags="flagDefault"`
    - `android:canRetrieveWindowContent="false"`
    - `android:canPerformGestures="false"`
    - `android:notificationTimeout="0"`
    - `android:accessibilityEventTypes="typeAnnouncement"` in XML, then immediately set `serviceInfo = serviceInfo.apply { eventTypes = 0 }` inside `onServiceConnected()`.
  - **Result:** The system delivers **0 accessibility events** to `onAccessibilityEvent()`, guaranteeing **0.0% background CPU/battery usage** and zero privacy surface (`canRetrieveWindowContent = false`).
- **Trigger Flow:**
  - Empty-space double-tap detection (`detectTapGestures(onDoubleTap = { ... })` on the grid backdrop, never overlapping icon/widget bounds) invokes `ScreenLockAccessibilityService.lockNow()`, which calls `performGlobalAction(AccessibilityService.GLOBAL_ACTION_LOCK_SCREEN)`.
  - Preserves ColorOS ultrasonic fingerprint & face unlock. If the user hasn't enabled the optional Accessibility toggle yet, tapping shows a concise prompt deep-linking to `Settings.ACTION_ACCESSIBILITY_SETTINGS`.

---

## 5. Vision-Model On-the-Go Icon Theme Feasibility Verdict (Phase 1 vs Phase 2)

### Feasibility Verdict: **FEASIBLE in Phase 2 as an On-Demand Batch Theme Compiler (Infeasible/Rejected as Continuous On-Device VLM)**

| Approach | APK Size Impact | Battery Impact | Verdict |
|---|---|---|---|
| **On-Device Local VLM** (bundled weights / continuous inference) | **+500 MB – 2+ GB** (violates small APK constraint) | **Severe** thermal/battery drain on NPU/GPU | **REJECTED** |
| **Phase 2: On-Demand Batch Vision Theme Compiler** (cloud/BYO-API on user tap) | **~0 KB** (uses `HttpURLConnection` / `org.json` already in Android SDK) | **0.0% idle drain** (runs once only when user taps "Generate Theme") | **FEASIBLE & RECOMMENDED for Phase 2** |

### How Phase 2 Works Without Breaking Phase 1 Constraints
1. **BYOK Configuration:** User enters their own **Groq / OpenAI-compatible API key** (stored locally with Keystore-backed encryption in Phase 2) selecting an open-source model.
2. **Selective On-Demand Trigger (Zero Idle Drain):** Runs only when the user picks specific Home screen icons or missing entries from an active icon pack and enters an optional style prompt (e.g., *"pixelated look"*), optionally including wallpaper/pack style context.
3. **3–4 Variations & Local Cache:** Generates **3–4 candidate variations** for user selection, saves the winning icon locally to `DiskIconCache` (referencing `WorkspaceItemEntity.customIconUri`), and renders at 120Hz offline with 0% ongoing AI or battery cost.

### Phase 1 Extension Seam (Zero Bloat Now)
Define a minimal 1-method interface + surface-aware cache key in `core/icons` during Phase 1:
```kotlin
enum class IconSurface { HOME, DRAWER }

interface IconThemeSource {
    val themeId: String
    suspend fun resolveIcon(
        component: ComponentName,
        user: UserHandle,
        sizePx: Int,
        customIconUri: String? = null
    ): Bitmap?
}
```
- **Phase 1 Implementations & Surface Toggle:**
  1. `DefaultIconSource` (system adaptive/legacy icons; optional off-by-default Material You `<monochrome>` tinting via `AdaptiveIconDrawable.monochrome`).
  2. `ThirdPartyIconPackSource` (`appfilter.xml` + dynamic `<calendar>` + `iconback`/`iconmask`/`iconupon`/`scale` compositor).
  3. DataStore preference `applyIconThemeToDrawer: Boolean` (default `true`): `IconResolver` checks this for `IconSurface.DRAWER` so users can keep default native icons in the drawer while theming Home icons, and Room `WorkspaceItemEntity` includes nullable `customIconUri: String?` ready for per-icon overrides.
- **Disk Cache Key:** `"{packageName}_{className}_{userId}_{versionCode}_{themeId}"` — Phase 2 simply drops in `VisionCompiledThemeSource : IconThemeSource` with zero refactoring of Home, Drawer, or Cache layers.

---

## 6. Clean Feature-First Package Structure (Phase 1 Locked Scope)

```text
app/src/main/kotlin/com/launcher/
├── LauncherApplication.kt              # Holds lazy AppContainer (manual DI root)
├── AppContainer.kt                     # Repositories, Room DB, DataStore, AppWidgetHost, IconResolver
├── MainLauncherActivity.kt             # singleTask, edge-to-edge, windowShowWallpaper, onNewIntent snap-back
│
├── core/
│   ├── model/                          # AppEntry, WorkspacePage (-N..0..+M), WorkspaceItem, LauncherSettings
│   ├── data/                           # Room DB (pages, workspace_items, folder_entries), DataStore, InstalledAppsRepository
│   ├── widgets/                        # LauncherWidgetHost, LauncherWidgetHostView, WidgetBinder, WidgetSizeCalculator
│   ├── icons/                          # IconThemeSource, IconResolver, DiskIconCache, MonochromeIconSource, pack/*
│   └── system/                         # HomeRoleHelper, ColorOsOptimizationHelper, ScreenLockAccessibilityService
│
└── feature/
    ├── home/                           # Bidirectional -N..0..+M WorkspaceGrid, DockBar, FolderModal, WidgetContainer/Resize/Picker
    ├── drawer/                         # Two-Tab DrawerScreen (Remaining + All Apps), SpotlightGridOverlay, AlphabetFastScroller
    └── settings/                       # SettingsScreen, IconPackPickerSheet, ColorOsSetupSheet
```

---

## 7. 120Hz Motion & Gesture Coexistence Addendum (v2 UX Upgrade)

### 7.1 Single-RenderNode Depth-of-Field Spotlight Blur (`0%` Idle Battery Cost)
To keep matching A–Z apps razor-sharp and elevated in front while non-matching apps blur and recede—within an `8.33 ms` (120Hz) frame budget:
- **Background Grid (`LazyVerticalGrid`):** Apply **one** hardware `Modifier.graphicsLayer { renderEffect = if (radiusPx > 0.5f) BlurEffect(radiusPx, radiusPx, TileMode.Clamp) else null }` on the grid container (`radiusPx` animated to `~18.dp` *only* while `activeScrubLetter != null`; **`null` at rest and during normal scroll = 0 blur passes, 0% idle GPU/battery drain**). Matching cells hide (`alpha = 0f`) inside this background layer during active scrub so no blurred halo bleeds behind foreground items.
- **Elevated Foreground Spotlight Layer:** Composed **only** when `activeScrubLetter != null`. Reads `LazyGridState.layoutInfo.visibleItemsInfo` (`offset: IntOffset`, `size: IntSize`) and positions the 2–8 matching items directly with `Modifier.offset { ... }` + `graphicsLayer { scaleX = 1.07f; scaleY = 1.07f; translationY = -3.dp.toPx() }` and a `1dp` specular rim—skipping measure/layout passes on drag frames.

### 7.2 Allocation-Free `Canvas` Cubic Bezier Liquid Teardrop
- Pre-allocate `val teardropPath = remember { Path() }` (`reset()` per frame) and `VelocityTracker` (`remember`).
- Drive `protrudeProgress`, `teardropY`, and clamped velocity tilt (`tiltDeg = clamp(vy * k, -12f, +12f)`) with `SpringSpec(dampingRatio = 0.85f, stiffness = 500f)` for `0 B/frame` GC allocation.
- Gaussian rail wave shifts A–Z rail letters horizontally (`dx = -A * p * exp(-0.5 * ((y - yThumb)/sigma)^2)`), firing `CLOCK_TICK` strictly on letter-boundary transitions.

### 7.3 Gesture vs. Normal Interactive Coexistence (ColorOS 17.0.2)
| Surface / Zone | Continuous 1:1 Gesture | Normal Interactive Controls | Arbitration Mechanism |
|---|---|---|---|
| **Home Workspace** | `HorizontalPager` (`-N..0..+M`), `AnchoredDraggableState` pull-up (Drawer) | Icon/Folder/Dock taps, Drawer button, Double-tap empty space (Lock) | `detectTapGestures` resolves taps (`< touchSlop`); double-tap listener sits strictly on empty cells (`EmptyCell`), never icons or widgets. |
| **AppWidgets** | Horizontal page swipe, long-press move/resize | Internal widget buttons & vertical `ListView`/`RecyclerView` scroll | `LauncherAppWidgetHostView.onInterceptTouchEvent` calls `requestDisallowInterceptTouchEvent(true)` for vertical widget scrolls, releasing on `ACTION_UP`/`CANCEL`. |
| **App Drawer** | 1:1 vertical open/close (`AnchoredDraggableState` + `NestedScrollConnection`); horizontal `Remaining ↔ All Apps` swipe | `LazyVerticalGrid` scroll/fling, Search pill, Tab pills, Icon taps | `NestedScrollConnection` lets grid scroll normally and hands off to drawer collapse only when `firstVisibleItemIndex == 0 && scrollOffset == 0 && dy > 0`. Tab pills animate `pagerState`. |
| **Right-Edge A–Z Scroller** | Vertical scrub -> Liquid Teardrop + Spotlight | ColorOS **Edge-Back** gesture, grid scroll | `Modifier.systemGestureExclusion` clamped to `<= 200.dp` vertical height in the thumb band so ColorOS Edge-Back stays active above/below while A–Z drags never trigger Back. |
