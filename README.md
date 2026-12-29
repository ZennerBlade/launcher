<div align="center">

<img src="docs/assets/gem-obsidian.png" width="84" alt="Obsidian Launcher" />

# Obsidian Launcher

### **One phone. Three living worlds.**

An ultra-lean, 120 Hz-native custom Android launcher built from scratch for **Oppo Find X9 Pro** (`ColorOS 17`).<br />
Zero ads. Zero Discover feed. Zero Accessibility permissions. Three completely different visual worlds — inside a single `7.1 MB` APK.

<p>
  <img src="https://img.shields.io/badge/Android-14–16_(API_34–36)-141824?style=flat-square&logo=android&logoColor=8AD6FF" alt="Android 14-16" />
  <img src="https://img.shields.io/badge/Kotlin-2.3.20_·_Compose-141824?style=flat-square&logo=kotlin&logoColor=F2BA5A" alt="Kotlin 2.3.20 Compose" />
  <img src="https://img.shields.io/badge/120_Hz_LTPO-0%25_Idle_GPU-141824?style=flat-square&logoColor=34D399" alt="120 Hz LTPO 0% Idle GPU" />
  <img src="https://img.shields.io/badge/Bespoke_Icons-416-141824?style=flat-square&logoColor=8AD6FF" alt="416 Bespoke Icons" />
  <img src="https://img.shields.io/badge/Release_APK-7.09_MB-141824?style=flat-square&logoColor=E2E8F0" alt="Release APK 7.09 MB" />
  <img src="https://img.shields.io/badge/Accessibility-None_(UPI_Safe)-141824?style=flat-square&logoColor=34D399" alt="Banking Safe Zero Accessibility" />
</p>

<p>
  <a href="#three-living-worlds">Themes</a> ·
  <a href="#nocturne-8-bit-living-weather-engine">Living Sky Engine</a> ·
  <a href="#everything-it-supports">Features</a> ·
  <a href="#built-in-obsidian-todo">Built-in To-Do</a> ·
  <a href="#zero-cloud-smart-home-hub">Smart Home Hub</a> ·
  <a href="#companion-icon-packs">Icon Packs</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#build--install">Build</a>
</p>

<br />

<img src="docs/assets/hero-banner.png" width="100%" alt="Obsidian Launcher — Obsidian Default, Nocturne 8-Bit, and Encased Thick Glass" />

</div>

<br />

---

## Why Obsidian

Most Android launchers make you choose between **boring stock bloat**, **sluggish heavy customization**, or **invasive permissions** that break banking apps. Obsidian Launcher was designed around three non-negotiable standards:

| **Zero Bloat, Total Control** | **Living Craft, Zero Battery Tax** | **Private, Local & Banking-Safe** |
| :--- | :--- | :--- |
| Reclaims 100% of your home screen — no forced search bars, no algorithmic news feeds, no wasted grid rows. Every pixel works for your apps, tasks, and widgets. | Real-time AGSL optical glass, physical sun/moon shadows, and a living pixel metropolis — engineered for **120 Hz** motion while dropping to **1 Hz LTPO / 0% idle GPU** at rest. | No cloud accounts, no telemetry, no `AccessibilityService`. Local LAN smart-home control, embedded offline To-Do, and unblocked **Google Pay & UPI** payments. |

---

## Three Living Worlds

Switch themes instantaneously without losing your layout, folders, widgets, or tasks. Each theme transforms **every surface** — icons, shelves, dock, app drawer, hub, unlock choreography, and page transitions.

### 1. Obsidian Default — *Smoked Monochrome Precision*

Pure neutral black-gray obsidian surfaces paired with platinum accents, razor-thin Fresnel rims, and zero color distraction.

<table>
  <tr>
    <td align="center" width="33.3%">
      <img src="docs/assets/theme-obsidian-home.png" width="235" alt="Obsidian Default — Bento Shelves" /><br />
      <sub><b>Bento Shelves</b> — Zero-scroll packed categories & adaptive 3×3 folder previews</sub>
    </td>
    <td align="center" width="33.3%">
      <img src="docs/assets/theme-obsidian-drawer.png" width="235" alt="Obsidian Default — Wave A–Z Drawer" /><br />
      <sub><b>Wave A–Z Spotlight</b> — Edge-lens Bezier rail blurs background apps sharply at 120 Hz</sub>
    </td>
    <td align="center" width="33.3%">
      <img src="docs/assets/theme-obsidian-hub.png" width="235" alt="Obsidian Default — Left Control Hub" /><br />
      <sub><b>Zero-Cloud Hub</b> — Local WiZ lights, daily routines, Google Keep & Samsung TV remote</sub>
    </td>
  </tr>
</table>

---

### 2. Encased Thick Glass — *Physical AGSL Liquid Refraction*

A custom premultiplied-alpha **AGSL `RuntimeShader`** simulates thick molded crystal right on your display — complete with curved-bevel SDF refraction, chromatic rim dispersion, caustic catchlights, and wallpaper-adaptive tinting.

<table>
  <tr>
    <td align="center" width="33.3%">
      <img src="docs/assets/theme-glass-dark.png" width="235" alt="Encased Thick Glass — Dark Wallpaper" /><br />
      <sub><b>AMOLED Obsidian Glass</b> — Razor-crisp optical rims over deep dark wallpapers</sub>
    </td>
    <td align="center" width="33.3%">
      <img src="docs/assets/theme-glass-warm.png" width="235" alt="Encased Thick Glass — Warm Adaptive" /><br />
      <sub><b>Wallpaper-Adaptive Optics</b> — Automatically catches warm amber or cool cyan ambient light</sub>
    </td>
    <td align="center" width="33.3%">
      <img src="docs/assets/theme-glass-drawer.png" width="235" alt="Encased Thick Glass — Crystal Drawer" /><br />
      <sub><b>Crystal App Drawer</b> — 208 hand-molded glass icons over live blurred bokeh</sub>
    </td>
  </tr>
</table>

- **Crystal Bloom unlock** — pre-armed forward scale & opacity reveal (`0.965× → 1.0×`) with zero resting-frame flash.
- **Selective widget optics** — neutralizes harsh bright chrome on hosted Android widgets while preserving vivid accents (with per-widget override).
- **208 bespoke crystal icons** bundled natively and exported via the companion `:iconpack-thickglass` APK.

---

### 3. Nocturne 8-Bit — *A Living Pixel Metropolis*

An entire procedural pixel-art skyline that breathes with **your real local time, weather, and astronomical lunar phase** — spanning both your home screen and a matching distant-city lock screen.

<table>
  <tr>
    <td align="center" width="33.3%">
      <img src="docs/assets/theme-nocturne-home.png" width="235" alt="Nocturne 8-Bit — Home" /><br />
      <sub><b>Home Skyline</b> — Live <i>At a Glance</i> HUD, Harbor Quest Log & 16-bit dock</sub>
    </td>
    <td align="center" width="33.3%">
      <img src="docs/assets/theme-nocturne-shelves.png" width="235" alt="Nocturne 8-Bit — Folder-Tab Shelves" /><br />
      <sub><b>Folder-Tab Shelves</b> — Compact notched-rim shelves maximizing skyline breathing room</sub>
    </td>
    <td align="center" width="33.3%">
      <img src="docs/assets/theme-nocturne-lock.png" width="235" alt="Nocturne 8-Bit — Distant Lock Screen" /><br />
      <sub><b>Distant-City Lock Screen</b> — Quiet starry sky above for notifications, 1:1 skyline below</sub>
    </td>
  </tr>
</table>

<br />

<a id="nocturne-8-bit-living-weather-engine"></a>

<div align="center">
  <img src="docs/assets/nocturne-weather-strip.png" width="100%" alt="Nocturne 8-Bit Live Atmosphere Engine — Day Clouds, Golden Hour, Snowfall, Thunderstorm" />
</div>

- **24-hour celestial arc & live clock tower** — sun and moon travel smoothly left-to-right across the skyline with real-time bay reflections, while the central tower clock displays the actual hour and minute.
- **Astronomical moon phases** — computed from synodic epoch (`29.53d`) with Bayer-dithered terminator, craters, illumination-scaled water glow, and hemisphere flip.
- **Exact per-pixel depth & occlusion** — atmospheric horizon haze, **3-depth distinct cloud tiers** (mid-clouds pass behind hero towers & red aviation beacons), occluded rain & snowfall in 3 tonal depths, and physical shadows driven by sun/moon angle & cloud cover.
- **Distant-City Live Wallpaper Lock Screen** — `195×422` zero-allocation pixel vista running at `10 FPS` **strictly while visible** (`0%` idle battery), transitioning into the close-up home skyline via the **`City Lights Wake-Up` zoom unlock** (`0.86× → 1.0×`).
- **RPG hardware chrome** — Bayer-mosaic page dissolve with golden frontier sparks, stepped 8-bit A–Z wave scroller, recessed inventory drawer deck, and seasonal touches (holiday bridge lights, snow drifts, fireworks).

---

## Everything It Supports

### Home Screen, Bento Shelves & Folders
- **Zero-scroll folder-tab shelves** — balanced categories packed automatically into zero-dead-space bento rows (`1–5` columns), with subtle notched-rim folder labels that stay quiet until you look for them.
- **Full shelf & page management** — move entire shelves cleanly, automatic empty-page cleanup with smooth adjacent-page slide animations (never snapping abruptly back to Page 0), and bidirectional `+ Add Left/Right Page` overview.
- **Smart new-app placement** — freshly installed apps automatically land in the **first free space** instead of stranding themselves on a trailing page.
- **Paged `3×4` Stacked Folders** — up to `12` apps per page with adaptive `2×2` / `3×3` closed mini-grids, live drag-to-reorder, cross-page card-edge flip, and drag-out-to-Home ejection.
- **Bidirectional Persistent Dock** — drag apps seamlessly between Home, Folders, Shelves, Drawer, and Dock with live merge halos and swap displacement.

### Two-Tab Smart App Drawer & Wave A–Z Finder
- **`Remaining` ↔ `All Apps`** — opens straight to `Remaining`, automatically filtering out every app already placed on Home, in Folders, in Shelves, or in the Dock.
- **Edge-lens Bezier Wave Spotlight** — thumb-scrubbing the right rail bends a fluid frosted wave around your finger (or a stepped golden RPG wave in Nocturne 8-Bit), blurring non-matching icons in a single RenderNode pass while elevating matches razor-sharp.
- **Direct Drawer-to-Home Drag** — long-press any icon inside the drawer to fade it away and drop directly onto Home cells, Folders, Shelves, or the Dock.

<a id="built-in-obsidian-todo"></a>

### Built-In `Obsidian ToDo` *(Single APK · 0 ms Sync)*
Previously a standalone companion app, `Obsidian ToDo` is now absorbed directly into `:app` behind an isolated internal package and its own `obsidian_todo.db` WAL SQLite database — giving **0 ms in-memory `StateFlow` sync** with zero IPC overhead.

| **Actionable Home Tasks** | **Read-Only Reference Routines** | **Standalone In-App Ledger** |
| :--- | :--- | :--- |
| Checkable one-off tasks, overdue carryover, subtasks with collapse-on-complete, and recurring accountability items — with **strict Hide-Until-Due** so future tasks stay invisible until their day arrives. In **Nocturne 8-Bit**, active tasks also patrol the skyline as **tappable balloon-popping Sky Blimps** paired with a cliffside **Quest Log** (`Both` / `Quest` / `Blimps` / `Off` + opacity slider). | Daily routines (*Skincare*, *Workout Split*, etc.) live in the Left Control Hub with **zero checkboxes and zero completion tracking** — pure glanceable reference cards with a 7-day `M T W T F S S` hardware picker and tap-to-open schedule editor. | Opening any task or routine launches the decoupled *Architectural Pocket Ledger* (`Figtree` font, Graphite dark / Mineral light) in its own task stack — no extra App Drawer icon clutter. Includes natural-language parsing, `ACTION_SEND` / `ACTION_PROCESS_TEXT` Share Sheet capture, opt-in exact alarms, and Android 16 `AppFunctionService`. |

<a id="zero-cloud-smart-home-hub"></a>

### Zero-Cloud Left Control Hub *(Replaces Google Discover)*
Swipe right from empty Home wallpaper (or tap the quiet compass pill) to slide open a full-height translucent control panel with **zero background polling**:

- **Local LAN WiZ Smart Lights** — on-demand UDP discovery & control on home Wi-Fi: per-room power switches, smooth or **10-segment discrete LED pixel faders**, `Warm` / `Daylight` / `Cozy` / `Night` vibe presets, and one-tap WiZ V2 away fallback.
- **Native Samsung Smart TV Remote (`65" OLED`)** — pure-Kotlin local controller using site-local HTTP `:8001` probing, SSDP `M-SEARCH`, bounded `/24` sweep, Wake-on-LAN magic packet, and self-contained RFC 6455 `wss://:8002` remote socket that disconnects immediately when the Hub closes.
- **Monotonic Z-Depth Optical Stack** — strictly darker, calmer recessed bays (`Z0 → Z1 → Z2 → Z3`) so bright wallpapers and moonlight never bleed behind buttons or text.
- **Full `AppWidgetHost` + Pinning** — resizeable Android widgets with nested-scroll protection and selective AGSL dark-mode reskinning (plus native custom `At a Glance` & TV Remote replacements in Nocturne 8-Bit).

---

<a id="companion-icon-packs"></a>

## Companion Icon Packs

Every themed icon set also ships as a **standalone, release-signed Android / ColorOS icon pack APK** with identical `res/xml/appfilter.xml` and `assets/appfilter.xml` tables plus ColorOS, OnePlus, ADW, Nova, Apex, Lawnchair, Go, and Smart Launcher discovery intent filters — so your icons appear consistently across **Recents, share sheets, and system surfaces**.

<div align="center">
  <img src="docs/assets/icon-packs-showcase.png" width="100%" alt="Encased Thick Glass and Nocturne 8-Bit companion icon packs — 208 bespoke icons each" />
</div>

<br />

- **Cross-theme Obsidian gem identity** — each icon pack APK uses the Obsidian gem crafted in *that theme's medium* (cyan-ice crystal gem for Thick Glass; gold-rimmed 8-bit gem with twin sparkles for Nocturne 8-Bit), and each pack includes crossover icons rendering the *other* theme's gem in its own style.
- **Independent Home vs. Drawer overrides** — supports third-party icon packs, dynamic calendar icons, optical area normalization, and off-by-default Material You `<monochrome>` tinting.
- **Share-sheet & system coverage** — includes bespoke icons for `Quick Share`, `Oppo Share`, `Link to Windows`, `Bluetooth`, `Print Service`, `Package Installer`, `Google Wallet`, `Instamart`, and seasonal launcher aliases (plus automatic alias self-healing when apps swap holiday icons).

---

## Banking-Safe Security, Unlock Hygiene & Backup

- **Zero `AccessibilityService` — 100% UPI & Banking Safe:** Removing accessibility services keeps Google Pay, PhonePe, and all Indian banking/UPI apps completely unblocked.
  - Pull-down notification shade uses `EXPAND_STATUS_BAR` / `StatusBarManager`.
  - Double-tap sleep lock routes through **ColorOS's native 0 ms `OneKeyLockScreen`** with a biometric-safe pure-black AMOLED fallback controller.
- **Zero-Flicker Pre-Armed Unlock State Machine:** Every animated unlock uses `IDLE (1f)` / `ARMED (0f)` / `PLAYING (0f→1f)` staged *before* the screen turns back on, paired with `setRecentsScreenshotEnabled(false)` and `android:windowDisablePreview="true"` so Android never flashes a stale `SnapshotStartingWindow` screenshot over Frame 0.
- **One-Tap Unified SAF Backup & Restore:** Exports your entire launcher layout, shelves, settings, WiZ state, **and** embedded `Obsidian ToDo` tasks/routines into a single JSON file — backward-compatible with both legacy launcher backups and standalone `Obsidian ToDo` backups.

---

## Engineering Snapshot

| Specification | Value |
| :--- | :--- |
| **Target Device & OS** | Oppo Find X9 Pro (`CPH2791IN`) · ColorOS 17.0.2 |
| **Android SDK** | `minSdk 34` (Android 14) · `compileSdk` / `targetSdk 36` (Android 16) |
| **Language & UI** | Kotlin `2.3.20` · Jetpack Compose (BOM `2026.03.01`) · AGSL `RuntimeShader` |
| **Toolchain** | AGP `9.0.1` · Gradle `9.1.0` · JDK `17` / `21` toolchain |
| **Frame Pacing** | `120 Hz` draw-phase choreography · API 35 ARR `1 Hz` LTPO idle · `0%` resting GPU |
| **Modules** | `:app` (`100` Kotlin files) · `:iconpack-thickglass` (`208` icons) · `:iconpack-pixelcity` (`208` icons) |
| **Release Footprints** | `app-release.apk` **`7.09 MB`** (`arm64-v8a`, R8 minified) · Thick Glass `3.16 MB` · Pixel City `0.39 MB` |
| **Quality Gate** | **`23/23` unit tests passing** · **`0` Kotlin warnings** · `lintVitalRelease` clean |

<a id="architecture"></a>

<details>
<summary><b>Explore Repository & Architecture Map</b></summary>

<br />

```text
launcher/
├── app/                          # Main launcher + built-in Obsidian ToDo (com.obsidian.launcher)
│   └── src/main/kotlin/com/obsidian/launcher/
│       ├── core/
│       │   ├── data/             # SQLite WAL DB, WorkspaceRepository, Settings, ColorOS importer, Unified SAF backup
│       │   ├── icons/            # IconResolver (16 MB LRU + disk cache), optical normalizer, theme icon catalogs
│       │   ├── model/            # Workspace, spatial, shelf, WiZ, and task models
│       │   ├── smarthome/        # Zero-idle LAN WiZ UDP + pure-Kotlin Samsung Tizen TV controller
│       │   ├── system/           # Banking-safe SystemActions & BiometricSleepLockController
│       │   ├── todo/             # Embedded Obsidian ToDo DB, visibility engine, NL parser, alarms & AppFunctionService
│       │   └── widgets/          # AppWidgetHost, nested-scroll wrapper, AGSL widget theme, catalog cache
│       ├── feature/
│       │   ├── home/             # Workspace pager, Dock, Stacked Folders, Page Overview, Widget Picker
│       │   ├── shelves/          # Zero-scroll folder-tab bento shelves
│       │   ├── drawer/           # Two-tab App Drawer, Wave A–Z scroller, Spotlight overlay
│       │   ├── hub/              # Full-height sliding Left Control Hub (WiZ, TV, Routines, Hosted widgets)
│       │   ├── settings/         # Monochrome settings & theme controls
│       │   └── todo/             # Decoupled Architectural Pocket Ledger activities & Quick Add sheet
│       └── ui/
│           ├── theme/            # Obsidian Default, Encased Thick Glass, Nocturne 8-Bit + UnlockRevealController
│           ├── glass/            # AGSL liquid-bevel shaders, single-RenderNode blur, unified Spotlight menus
│           ├── themes/pixelcity/ # Procedural PixelCityEngine, Distant Lock Screen engine, Live Wallpaper service
│           ├── components/       # Shared Obsidian primitives, cards, icon tiles
│           └── todo/             # Figtree Pocket Ledger design system & custom pickers
├── iconpack-thickglass/          # Standalone ColorOS/ADW icon pack APK (208 crystal icons, isShrinkResources = false)
├── iconpack-pixelcity/           # Standalone ColorOS/ADW icon pack APK (208 8-bit icons, isShrinkResources = false)
├── docs/                         # HANDBOOK, PRD, DESIGN, TECH_STACK, COMPONENTS, prototypes & README assets
└── demo-video/                   # Remotion 4K 3D launch film & portrait reel compositions
```

**Living Documentation:**
- [`docs/HANDBOOK.md`](docs/HANDBOOK.md) — full engineering log, verified build environment, and release history
- [`docs/PRD.md`](docs/PRD.md) — product requirements and acceptance criteria
- [`docs/DESIGN.md`](docs/DESIGN.md) — double-bezel glass design system and motion choreography
- [`docs/TECH_STACK.md`](docs/TECH_STACK.md) — Kotlin, Compose, AGSL, and LTPO architecture
- [`docs/COMPONENTS.md`](docs/COMPONENTS.md) — locked Compose component registry

</details>

---

## Build & Install

### Prerequisites
- **JDK 21** *(or JDK 17)* and **Android SDK 36** (`build-tools 36.1.0`)
- For signed release builds: provide a local `keystore.properties` pointing to your `.jks` keystore *(kept untracked via `.gitignore`)*

### Quickstart (PowerShell)

```powershell
# 1. Run unit tests & build Debug APKs
.\gradlew.bat :app:testDebugUnitTest :app:assembleDebug --no-daemon

# 2. Build Release-Signed Launcher + Both Companion Icon Packs
.\gradlew.bat :app:assembleRelease :iconpack-thickglass:assembleRelease :iconpack-pixelcity:assembleRelease --no-daemon

# 3. Install All 3 Signed APKs via ADB
adb install -r "app\build\outputs\apk\release\app-release.apk"
adb install -r "iconpack-thickglass\build\outputs\apk\release\iconpack-thickglass-release.apk"
adb install -r "iconpack-pixelcity\build\outputs\apk\release\iconpack-pixelcity-release.apk"
adb shell am start -n com.obsidian.launcher/.MainLauncherActivity
```

> **Tip:** To enable the **Nocturne 8-Bit Lock Screen Live Vista**, open *Settings → Nocturne 8-Bit → Lock Screen Live Vista* after switching to Nocturne 8-Bit.

### Launch Film (`demo-video/`)
The `demo-video/` workspace contains the Remotion + Three.js 4K product launch film (`ObsidianLaunch4K`) and vertical social cut (`ObsidianReel40s`) built directly from real screenshots, pixel-engine frames, and bespoke icon pack assets — with zero mocked UI.

---

<div align="center">

<img src="docs/assets/gem-obsidian.png" width="38" alt="Obsidian Gem" /><br />
<sub><b>Obsidian Launcher</b> — Built with precision for daily use on Oppo Find X9 Pro.</sub>

</div>
