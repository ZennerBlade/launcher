# Product Requirements Document (PRD): Custom Launcher — Phase 1

- **Target Device & OS:** Oppo Find X9 Pro (`ColorOS 17.0.2` / `Android 17`, 6.78" 120Hz AMOLED)
- **Tech Stack (Locked):** Native Kotlin + Jetpack Compose
- **Document Status:** Phase 1 Specification (Pending User Go/No-Go Sign-Off)

---

## 1. Product Vision & Non-Negotiable Principles

### 1.1 Vision Statement
Build an ultra-lean, 120Hz-native Android home launcher tailored for the **Oppo Find X9 Pro** that reclaims 100% of screen real estate from ColorOS bloat ("Find & Ask" and Google Discover), organizes apps cleanly around a bidirectional Home workspace (`-N … 0 … +M`), and isolates unorganized apps into a zero-clutter `Remaining` app drawer—with full `AppWidgetHost` widgets, third-party icon packs, and biometric-safe double-tap screen lock.

### 1.2 Non-Negotiable Engineering & Product Principles
Every architectural and UX decision in Phase 1 is gated by four hard constraints:
1. **120Hz Fluidity First:** Page swipes, folder expansions, drawer transitions, and A–Z fast-scrubbing must feel instantaneous and sustain native 120Hz frame pacing with zero visible jank.
2. **Zero Unnecessary Background Battery Drain:** No background telemetry, no polling loops, no persistent wake locks, and no always-active feed/AI services. Launcher work occurs strictly on user interaction or explicit OS package/widget callbacks.
3. **Small APK Footprint:** Keep dependencies minimal and strictly native (Kotlin + Jetpack Compose + essential AndroidX libraries). No bundled ML models, heavy image-processing SDKs, or bloated asset packs in the base APK.
4. **Zero Bloat & 100% Canvas Ownership:** No forced OEM search bars, no Discover news feed hijack, no ads, and no forced cloud accounts. Every grid row from top edge to dock is user-controllable.

---

## 2. Phase 1 MVP Scope

### 2.1 In-Scope (Phase 1 MVP)
- **Bidirectional Home Workspace (`-N … 0 … +M`):** Designated default center Home Page (`0`) with user-created pages to both the Left (`-1, -2, …`) and Right (`+1, +2, …`); Home key/gesture always returns to `0`.
- **100% Reclaimed Grid Real Estate:** Zero forced ColorOS "Find & Ask" bar and zero Google Discover sidebar; full top-to-bottom grid available for icons, folders, and widgets.
- **Persistent Anchored Bottom Dock:** Configurable slot count and visibility, fixed across all `-N … 0 … +M` Home pages.
- **Home App Grouping (Folders):** Create, rename, reorder, and customize Home folders directly on any Home page.
- **Signature Two-Tab App Drawer:**
  - **Tab 1 (`Remaining`):** Opens by default via swipe-up gesture or optional App Drawer button; automatically excludes every app placed anywhere on Home (any `-N..0..+M` page, inside any Home folder, or in the Dock).
  - **Tab 2 (`All Apps`):** Accessible via horizontal swipe right from `Remaining`; displays all launchable installed apps alphabetically.
  - **Draggable A–Z Fast Scroller + Search:** Right-edge draggable alphabet rail with live floating letter preview bubble and fast app search on both tabs.
- **Grid & Icon Customization:** Configurable Home grid rows × columns, Dock slot count/visibility, icon size scale, and icon label size/visibility.
- **Full `AppWidgetHost` Support:** Bind, configure, place, move, and resize standard Android widgets anywhere on the Home grid, including nested-scroll handling for scrollable widgets.
- **Third-Party Icon Packs + Lightweight Material You Toggle:** Full Play Store/APK icon pack support (`appfilter.xml` parsing + masking) plus a simple, off-by-default Material You themed-icons toggle.
- **Gestures & Biometric-Safe Double-Tap Screen Lock:** Double-tap empty Home space to switch off/lock display while preserving fingerprint/biometric unlock, plus configurable core launcher gestures.

### 2.2 Explicitly Out-of-Scope (Phase 1)
- **DROPPED PERMANENTLY:** Filtering the App Drawer by icon color (explicitly rejected by user).
- **DEFERRED TO PHASE 2:** Vision-model on-the-go icon theme generator (feasibility verified in [TECH_STACK.md](./TECH_STACK.md); Phase 1 includes the clean `IconThemeSource` extension seam).
- **DEFERRED TO PHASE 2:** Swipeable Widget Stacks, harmonized widget card wrappers, JSON layout backup/restore, and multi-pack per-app icon mixer UI.
- **OUT OF SCOPE:** Cloud sync, social/news feeds, proprietary weather/calendar widgets (use standard `AppWidgetHost` widgets instead), and heavy MIUI multi-layer color-wash tinting.

---

## 3. Detailed User Stories & Acceptance Criteria

### Capability 1: Bidirectional Home Pages (`-N … 0 … +M`) & Reclaimed Canvas

**User Story 1.1 — Bidirectional Page Navigation & Center Anchor**
> "As a Find X9 Pro user, I want customizable Home pages extending both to the left and right of my main center page (`0`), with zero forced Discover or ColorOS Find & Ask bars, so that I can organize dedicated workspaces in both directions and use 100% of my screen."

**Acceptance Criteria:**
- [ ] Given I am on the designated main Home page (`0`), when I swipe right (moving left to `-1`, `-2`, …) or swipe left (moving right to `+1`, `+2`, …), then the launcher smoothly transitions to my configured Left or Right Home pages at 120Hz with zero Google Discover or OEM feed hijack.
- [ ] Given I am on any non-center Home page (e.g., `-2` or `+1`), when I tap the Home navigation gesture/button, then the launcher immediately returns to the designated center page (`0`).
- [ ] Given I am configuring Home pages, when I add, delete, reorder, or designate which page is center (`0`), then page mappings update cleanly without losing placed icons, folders, or widgets.
- [ ] Given any Home page is displayed, when I inspect the layout bounds (excluding system status/navigation bar safe insets), then zero screen rows are reserved for ColorOS "Find & Ask" or any unremovable search bar; top and bottom grid cells accept icons, folders, and widgets freely.

---

### Capability 2: Home App Grouping (Folders + Persistent Dock)

**User Story 2.1 — Home Folders & Dock Anchoring**
> "As a user who groups similar apps on Home, I want to organize apps into Home folders and pin essentials to a persistent bottom Dock, so that frequent tools stay one-handed and logically clustered."

**Acceptance Criteria:**
- [ ] Given I drag one app icon onto another on any Home page, when I release it, then a Home folder is created containing both apps, with an editable folder title.
- [ ] Given I tap a Home folder, when it opens, then it renders its contents in a thumb-friendly overlay with smooth open/close animation and allows launching, reordering, dragging apps back out to Home, or removing them from Home.
- [ ] Given I swipe horizontally between any `-N … 0 … +M` Home pages, when the page animates, then the bottom Dock remains anchored and visible (unless toggled hidden in settings).
- [ ] Given I place, move, or remove an app in the Dock, then Dock state persists across app restarts and device reboots.

---

### Capability 3: Signature Two-Tab App Drawer (`Remaining` + `All Apps` + A–Z Scroller)

**User Story 3.1 — Auto-Filtered `Remaining` Default Drawer Tab**
> "As a user who organizes key apps onto Home pages and folders, I want opening the App Drawer to show ONLY the apps not yet placed on Home, so that I immediately spot unorganized or rarely used apps without visual clutter."

**Acceptance Criteria:**
- [ ] Given I trigger the App Drawer via either a **swipe-up gesture** on Home or an **optional App Drawer button** in the Dock, when the drawer opens, then **Tab 1 (`Remaining`)** is selected and displayed immediately.
- [ ] Given an app component (package + activity + user profile) is placed anywhere on Home—on any Left/Center/Right page (`-N … 0 … +M`), inside any Home folder, or in the Dock—when I open `Remaining`, then that app is automatically excluded from the `Remaining` list.
- [ ] Given an app is removed from all Home locations (last instance deleted from Home page, Home folder, and Dock), when I next open `Remaining`, then that app immediately reappears in `Remaining` in alphabetical order.
- [ ] Given a newly installed app is added on the device (via `LauncherApps.Callback`), when I open `Remaining`, then it appears automatically until I place it on Home.

**User Story 3.2 — `All Apps` Tab, Draggable A–Z Fast Scroller & Search**
> "As a user navigating hundreds of installed apps on a tall 6.78" screen, I want to swipe horizontally to `All Apps`, scrub via a right-edge A–Z fast scroller, or type to search, so that I can reach any app single-handedly in under a second."

**Acceptance Criteria:**
- [ ] Given I am viewing Tab 1 (`Remaining`), when I swipe horizontally to the right (revealing the second tab), then the drawer switches cleanly to **Tab 2 (`All Apps`)**, displaying every launchable app on the device alphabetically.
- [ ] Given I am on either `Remaining` or `All Apps`, when I touch and drag along the **right-edge A–Z fast scroller**, then the list scrubs live at 120Hz to the matching alphabetical section and displays a clear floating letter preview bubble near my thumb.
- [ ] Given I tap or type in the Drawer search bar, when I enter characters, then results filter instantaneously by app label (with optional keyboard auto-open toggle) and clear cleanly when the drawer closes.
- [ ] Given I close the App Drawer, when I reopen it later, then it resets deterministically to **Tab 1 (`Remaining`)** at the top of the list.

---

### Capability 4: Grid & Icon Customization

**User Story 4.1 — Layout Density & Icon Sizing Control**
> "As a Find X9 Pro power user, I want precise control over grid rows/columns, Dock slots, icon scale, and label appearance, so that my 6.78" display balances information density and one-handed readability."

**Acceptance Criteria:**
- [ ] Given I open Launcher Settings → Grid & Layout, when I adjust Home Grid Rows and Columns (e.g., 4–7 columns × 5–9 rows) or Dock slot count (and Dock visibility on/off), then the Home grid recalculates cleanly without deleting user placements (if shrinking below existing coordinates, items reflow safely rather than disappearing).
- [ ] Given I adjust Icon Size Scale (e.g., 75%–125%), Label Font Size, or Label Visibility (Show/Hide on Home, Dock, and/or Drawer independently), when I return to Home/Drawer, then changes apply immediately with crisp rendering and zero clipping.

---

### Capability 5: Full `AppWidgetHost` Widgets

**User Story 5.1 — Place, Configure, Resize & Scroll Android Widgets**
> "As an Android user relying on live widgets, I want full `AppWidgetHost` support to add, configure, resize, and interact with any third-party widget anywhere on my Home grid without OEM restrictions."

**Acceptance Criteria:**
- [ ] Given I long-press an empty grid area or open the Widget Picker, when I select any installed app's widget, then the launcher handles `AppWidgetHost` ID allocation, permission binding (`ACTION_APPWIDGET_BIND` if needed), and provider configuration activity (`ACTION_APPWIDGET_CONFIGURE`) reliably, cleaning up widget IDs if configuration is canceled.
- [ ] Given a widget is placed on any `-N … 0 … +M` Home page, when I enter resize mode, then I can resize it freely down to its `minResizeWidth`/`minResizeHeight` within available grid spans (including top and bottom rows).
- [ ] Given a scrollable widget (e.g., Calendar agenda, Email, Keep notes) is placed on a Home page, when I scroll vertically inside the widget bounds, then vertical scroll events pass cleanly to the widget without accidentally triggering drawer swipe-up or page-swipe conflicts.
- [ ] Given the launcher process restarts or the device reboots, then all bound widgets restore their exact page, span, and live updates via `AppWidgetHost.startListening()` only while visible/active (stopping listening when stopped/screen off to protect battery).

---

### Capability 6: Third-Party Icon Packs & Optional Material You Toggle

**User Story 6.1 — Standard Icon Packs + Optional Lightweight Material You Tinting**
> "As a user who curates custom icon packs, I want full support for third-party Play Store icon packs (`appfilter.xml` + masking) and a simple optional Material You themed-icon toggle (off by default), without bloated color-filter pipelines."

**Acceptance Criteria:**
- [ ] Given I have third-party icon packs installed, when I select a pack in Launcher Settings → Appearance → Icon Pack, then the launcher parses `appfilter.xml` (and drawable mappings) off the main thread, caches resolved icons efficiently, and applies matched icons across Home, Folders, Dock, and (when enabled) the App Drawer.
- [ ] Given I toggle **"Apply Icon Pack / Theme to App Drawer"** `OFF` (default `ON`), when I open `Remaining` or `All Apps`, then the App Drawer renders default native system icons for fast recognition while the Home Screen and Dock continue displaying the active Icon Pack / custom Home icons.
- [ ] Given an app has no explicit entry in the selected icon pack's `appfilter.xml`, when the pack defines masking assets (`iconback`, `iconupon`, `iconmask`, `scale`), then the launcher applies the pack's mask cleanly so unmapped apps blend visually.
- [ ] Given I leave the **Material You Themed Icons** toggle in its default `OFF` state, then icons render purely in their native or selected Icon Pack colors with zero tint overhead.
- [ ] Given I toggle **Material You Themed Icons** `ON`, then apps providing Android adaptive `monochrome` layers render tinted with the system dynamic wallpaper palette.

---

### Capability 7: Gestures & Biometric-Safe Double-Tap Screen Lock

**User Story 7.1 — Empty-Space Double-Tap to Lock Display (Biometric-Safe)**
> "As an Oppo Find X9 Pro user replacing ColorOS's stock launcher, I want double-tapping an empty area on my Home screen to turn off and lock the display without disabling fingerprint/biometric unlock, alongside configurable Home gestures."

**Acceptance Criteria:**
- [ ] Given I enable Double-Tap to Lock in Launcher Settings and grant the zero-event Accessibility permission (with clear plain-language disclosure explaining it only invokes screen lock on double-tap and reads zero screen content), when I double-tap any empty Home grid cell, then the screen turns off/locks immediately via `AccessibilityService.GLOBAL_ACTION_LOCK_SCREEN` (NOT `DevicePolicyManager.lockNow()`).
- [ ] Given the display was locked via Double-Tap to Lock on the Oppo Find X9 Pro, when I wake the phone, then **fingerprint and biometric unlock remain fully functional** (does not force PIN/password entry).
- [ ] Given I double-tap on an app icon, folder, or interactive widget, then the tap routes normally to that item and does **not** accidentally lock the screen.
- [ ] Given I configure Home gestures (Swipe Up → Open Drawer [`Remaining`], Swipe Down → Expand Notifications / Search, Double-Tap → Lock Screen), then each gesture executes reliably without conflicting with horizontal `-N … 0 … +M` paging or scrollable widgets.

### 3.1 Platform Risk Flag (ColorOS 17.0.2 / Android 17 Verification)
- **Gesture Navigation Home Handoff:** ColorOS versions have historically shown brief touch/animation delays when swiping up to go Home on third-party launchers. During Phase 1 on-device testing on Find X9 Pro (`ColorOS 17.0.2`), measure swipe-home latency and animation handoff explicitly and keep `MainLauncherActivity` warm (`singleTask`, no main-thread I/O on resume).

---

## 4. Phase 2 Roadmap (Post-MVP)

### 4.1 Vision-Model On-The-Go Icon Theme Generator (BYOK)
- **Feasibility Verdict:** Feasible as an **on-demand batch theme compiler** in Phase 2 (zero runtime battery drain and zero bundled VLM bloat). See [TECH_STACK.md](./TECH_STACK.md#5-vision-model-on-the-go-icon-theme-feasibility-verdict-phase-1-vs-phase-2) for the exact architecture and the Phase 1 `IconThemeSource` extension seam.
- **How it works (BYOK Workflow):**
  - Users plug in their own **Groq / OpenAI-compatible API key** (targeting free/open-source vision or generation models, constrained naturally by per-user request limits).
  - **Selective & Missing-Icon Scope:** Operates selectively on chosen Home screen icons or missing entries from an existing third-party icon pack (rather than regenerating hundreds of drawer apps unnecessarily).
  - **Context & Variations:** Uses the active wallpaper, neighboring pack icons, or a user style prompt (e.g., *"pixelated look"*), generates **3–4 candidate variations** for the user to pick from, and caches the chosen icon locally as compact WebP/PNG for 120Hz offline rendering—while optionally keeping default native icons in the App Drawer.

### 4.2 Additional Phase 2 Candidates
- **Swipeable Widget Stacks**
- **Harmonized Widget Card Wrappers**
- **JSON Layout & Settings Backup/Restore**
- **Multi-Pack Per-App Icon Picker**

---

## 5. Measurable Engineering Targets (Phase 1 Success Criteria)

*Engineering targets to be verified on the physical Oppo Find X9 Pro (`ColorOS 17.0.2`) before Phase 1 ship:*

| Category | Metric | Phase 1 Target | Verification Method |
| :--- | :--- | :--- | :--- |
| **APK Size** | Release APK (`arm64-v8a`) | **≤ 8 MB** (aiming ~3–6 MB with R8 full mode) | Gradle release build + APK Analyzer |
| **Frame Pacing (120Hz)** | Home swipe (`-N..0..+M`), Drawer open, A–Z fast scrub | **Zero noticeable jank; ≥ 99% frames within 8.33 ms budget** | Perfetto / Frame Timeline on Find X9 Pro |
| **Cold Start & Wake** | Launcher cold launch to interactive Home | **≤ 350 ms** time-to-initial-display | `am start -W` / Macrobenchmark |
| **Battery Impact** | Background drain when idle / screen off | **< 0.5% battery attribution over 24h**; 0 wake locks, 0 polling | ColorOS Battery Usage + `dumpsys batterystats` |
| **Memory Footprint** | Steady-state PSS with widgets + icon pack | **≤ 120 MB PSS** | `dumpsys meminfo` |
| **Drawer Sync Accuracy** | `Remaining` tab exclusion accuracy | **100% parity** (0 apps in both Home/Folder/Dock and `Remaining`) | Unit tests + on-device add/remove/install verification |
| **Biometric Screen Lock** | Double-tap empty space lock behavior | **100% biometric (fingerprint) unlock preserved** | Physical device verification on Find X9 Pro |
