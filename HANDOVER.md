# Obsidian Launcher — Project Handover

**Last Updated:** 2026-12-23  
**Purpose:** Agent-agnostic handover briefing covering repository state, final `v1.0` build artifacts, signing-key decisions, future public-repo checklist, V2 Themes architecture, and on-device swap steps.  
**Full Technical Reference:** [docs/HANDBOOK.md](docs/HANDBOOK.md)

---

## 1. Repository & Branches
- **Remote:** `https://github.com/ZennerBlade/launcher.git` (**private**, personal use)
- **`main` + tag `v1.0` (`8b87302`):** Locked `v1.0` baseline (do not push experimental V2 work directly to `main`).
- **`v2-themes`:** Active development branch checked out locally for V2 Themes work.

---

## 2. Final `v1.0` Build Artifacts
Built cleanly from commit `8b87302` (`lintVitalRelease` passed):
- **Signed Release APK (`R8` + resource-shrunk, `arm64-v8a`, `en`):**  
  `app/build/outputs/apk/release/app-release.apk` — **`2.53 MB`** (`2,654,284` bytes, **91.9% smaller** than debug)
- **Debug APK:**  
  `app/build/outputs/apk/debug/app-debug.apk` — **`31.16 MB`** (`32,677,882` bytes)
- **Included App Icon:** Design Director `46.0dp` pure-neutral anodized-slate adaptive prism (`#424242 → #303030 → #212121` brushed slate + frosted-platinum studio backlight, `13.0dp` clear margin on all 4 sides, `1px` micro-bevel catchlight, two-stage shadow).

*(Note: APKs are gitignored via `*.apk`.)*

---

## 3. Signing Key Decision & Future Public-Repo Checklist
### What Was Decided (2026-12-23)
- `keystore/obsidian-release.jks` (RSA 2048, alias `obsidian`, 10,000-day validity) and `keystore.properties` were **NOT pushed to GitHub**.
- Both are excluded via `.gitignore` (`keystore/`, `keystore.properties`, `*.jks`, `*.keystore`).
- Both files live locally on the dev machine and are privately synced off-device via **OneDrive** (`c:\Users\coolp\OneDrive\Documents\Code\launcher\keystore\`).
- *(If the user later explicitly requests committing the keystore to the private repo, update both this file and `docs/HANDBOOK.md` with the exact commit hash and branches.)*

### Mandatory Checklist Before Ever Making This Repo Public (or Publishing to Play Store)
1. **Verify Zero Keys in Git History:**
   ```powershell
   git log --all --full-history -- keystore/ keystore.properties "*.jks" "*.keystore"
   ```
   Confirm empty output. If a keystore was ever committed later, purge it across all branches/tags with `git filter-repo` (force-push) and rotate signing keys before flipping repo visibility to public.
2. **Rotate to a Play App Signing Upload Key:** Generate a fresh strong-password upload keystore stored outside the repo / in CI secrets rather than reusing the personal local `obsidian-release.jks`.
3. **Scrub Personal Home Identifiers:** Audit `app/src/main/kotlin/com/obsidian/launcher/core/smarthome/WizLightController.kt` and remove/externalize hardcoded personal WiZ room IDs (`29093072`, `29093116`) and bulb MAC addresses (`cc4085...`) into user-captured preferences.

---

## 4. V2 Architecture Plan (`v2-themes` Branch)
- **Built-in Theme Applicator inside `:app`:** One-tap atomic switching across 4 layers:
  1. OLED Wallpaper (`WallpaperManager`)
  2. Bespoke icons for the user's ~60–80 apps + automatic per-theme **procedural icon fallbacks** for unmapped/rare apps
  3. Surface & chrome tokens (shelves, dock, folders, search pill, sidebar)
  4. Motion profile (strictly zero-idle to preserve 1 Hz LTPO)
- **Standalone Dual-Compatible Theme Pack APKs** as sibling Gradle subprojects in this same repo (keeping `:app` lean at `~2.5 MB`):
  - `:themes:glass` — Encased Thick Glass
  - `:themes:pixel-city` — 8-Bit OLED Night City
  - `:themes:flat` — Wallpaper-Embedded Flat
  - Each pack ships `assets/obsidian_theme.json` + OLED wallpaper (for Obsidian's Theme Applicator) **and** standard ADW/Nova `appfilter.xml` (so ColorOS can apply the same pack system-wide, including Recents).
- **Separate Repo Rule:** Only completely unrelated apps (e.g., the standalone To-Do widget app with its own `AppWidgetProvider`) belong in a separate repository.

---

## 5. On-Device Swap Status (`Oppo Find X9 Pro`, `3C161N001SQ00000`)
- The phone currently runs the **debug** APK (different signing key from `app-release.apk`).
- **DO NOT uninstall or `pm clear` without confirming the user has exported their backup.**
- Safe swap procedure once USB is connected:
  1. On phone: **Obsidian Launcher → long-press empty space → Settings → Backup & Restore → Export** (save `.json` to any folder).
  2. Uninstall debug package (`adb -s 3C161N001SQ00000 uninstall com.obsidian.launcher`).
  3. Install signed release (`adb -s 3C161N001SQ00000 install app\build\outputs\apk\release\app-release.apk`).
  4. On phone: **Settings → Backup & Restore → Restore** and pick the saved `.json`.
  5. Tap each restored widget placeholder once to re-bind (positions/spans and sidebar widget order are preserved).

---

## 6. Local Toolchain & Quick Build
- **OS / Shell:** Windows PowerShell 5.1 (use `;`, not `&&`)
- **JDK (`JAVA_HOME`):** `C:\Users\coolp\.jdks\jdk-21.0.12.1+1` *(Android Studio's bundled `jbr` lacks `lib\jvm.cfg` on this PC)*
- **Android SDK:** `C:\Users\coolp\AppData\Local\Android\Sdk` (`compileSdk = 36`, `targetSdk = 36`, `minSdk = 34`, AGP `9.0.1`, Kotlin `2.3.20`)
- **Build Command:**
  ```powershell
  $env:JAVA_HOME = "C:\Users\coolp\.jdks\jdk-21.0.12.1+1"
  .\gradlew.bat :app:assembleDebug :app:assembleRelease
  ```
- **Screenshot Rule:** Always capture via `adb shell screencap -p /sdcard/<name>.png` + `adb pull` (never `exec-out >`).
