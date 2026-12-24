# Obsidian Launcher — Theme #1: Encased Thick Glass (`Home Page 0` Icon Spec)

**Source Asset:** `docs/prototype/thick_glass_p0_icons.js` (`window.THICK_GLASS_P0_ICONS`, 14 self-contained SVGs)  
**Visual Reference:** ColorOS Thick Glass physical crystal blocks (`media_1798025127717_ca7130b9.jpg`, `media_1798025127717_cb33df54.jpg`)  
**Target Rendering Surfaces:** Dual-calibrated for both **Warm Ivory Light Studio** (`#F7F3EA`) and **Deep Dark OLED Obsidian** (`#090A0F`) wallpapers.

---

## 1. Shared 6-Layer Physical Optical Glass Anatomy

Every icon in the 14-icon Home Page 0 pack shares an identical physical coordinate system (`viewBox="0 0 120 120"`, uniform overhead-left studio light vector `~315°`) so that all rows and the 5-slot Dock read as precision-molded crystal blocks cast from the same optical tooling.

| Layer | Z-Order | Geometry (`120×120` space) | Physical Optical Role | Dual-Background Behavior |
| :--- | :--- | :--- | :--- | :--- |
| **L0 — Floor Caustic & Contact Shadow** | Back (Unclipped) | Caustic ellipse `cx="62" cy="110" rx="44" ry="9"` + ambient contact shadow `cx="60" cy="112.5" rx="36" ry="4.5"` | Simulates refracted light focused through the crystal block onto the surface below. | Colored caustic glows softly onto OLED obsidian; contact shadow grounds the cube on warm ivory. |
| **L1 — Molded Squircle Body & Chromatic Bleed** | Clipped (`rx="26"`) | `x="8" y="8" width="104" height="104" rx="26"` + diagonal body gradient + lower-right transmission bloom (`cx="78%" cy="84%"`) + recessed rear floor (`x="15" y="15" w="90" h="90" rx="20"`) + inner wall bleed (`stroke-width="5"`) | Gives genuine front-to-back glass thickness, milky translucent refraction, and jewel color pooling near the lower curved walls. | High translucent opacity (`0.82–0.95`) prevents colored blocks from turning muddy on black OLED while preserving luminous clarity on light ivory. |
| **L2 — Suspended Glyph Internal Shadow** | Clipped | Duplicate emblem geometry offset `translate(2.5, 4.2)`, `feGaussianBlur stdDeviation="2.5–2.6"`, deep tint-matched dark fill (`0.34–0.45` opacity) | Casts the glyph's shadow onto the rear frosted glass floor so the emblem visibly **floats** mid-depth inside the crystal cube. | Provides internal 3D parallax depth independent of wallpaper luminance. |
| **L3 — 3D Sculpted Emblem** | Clipped | Safe zone `~26..94` centered around `(60, 60)`, built exclusively with clean vector paths (zero `<text>`, zero `<image>`, zero external URLs) | Embossed porcelain-white relief, multi-facet translucent prism glass, or precision matte-obsidian + brushed-chrome hardware. | Top-left bevel highlights + subtle dark bottom-right separation guarantee crisp silhouette contrast at 48dp–64dp. |
| **L4 — Specular Dome Crescent & Feathered Corner Blooms** | Clipped | Upper-left gloss sweep `M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z` + 2 Gaussian-blurred (`ic_<id>_specblur`, `σ=2.0`) bevel corner blooms tucked right onto `12.2` (`opacity=0.48`, `0.38` on clear cubes) and `107.8` (`opacity=0.34`, `0.26` on clear cubes) | Reproduces soft studio softbox reflection on the front crystal face and subtle feathered bevel shine with **zero hard white corner outlines** on transparent glass. | Gives silky optical brilliance without looking like stroked corner brackets on clear `Maps`/`Play Store` cubes. |
| **L5 — Layered Double-Bevel Rim & Dark Outer Refraction Edge** | Front (Unclipped) | Bevel 1 (luminous inner glass wall): `x="11.2" y="11.2" w="97.6" h="97.6" rx="22.8"`, `sw="3.0"`<br>Bevel 2 (recessed inner trough): `x="14.2" y="14.2" w="91.6" h="91.6" rx="19.8"`, `sw="1.05"`<br>Outer Rim (dark refraction hairline): `x="8.8" y="8.8" w="102.4" h="102.4" rx="25.2"`, `sw="1.7"` | Signature ColorOS Thick Glass double-bevel profile: deep saturated/charcoal outer refraction on the top-left transitions cleanly to gleaming icy-white at bottom-right, framing a 3px luminous inner glass wall. | Dark top-left outer hairline defines edges sharply on warm ivory; luminous white bevel wall defines edges sharply on pure OLED black. |

### SVG Namespace & ID Hygiene
- Every `<defs>` element (`clipPath`, `linearGradient`, `radialGradient`, `filter`) across all 14 icons is uniquely prefixed with `ic_<id>_` (187 unique IDs total, 0 collisions, 0 dangling `url(#...)` references), enabling all 14 inline SVGs to coexist simultaneously in the same DOM without gradient or filter crosstalk.

---

## 2. Complete 14-Icon Registry (`Home Page 0`)

| # | Group | `id` | Display Name | Glass Tint Name | Primary Tint Hex | Body Gradient Stops | Floor Caustic Hex | Glyph Material & Construction |
| :-: | :--- | :--- | :--- | :--- | :---: | :--- | :---: | :--- |
| 1 | `social` | `whatsapp` | WhatsApp | Mint-Emerald | `#34D399` | `#10B981` → `#34D399` → `#6EE7B7` → `#22C55E` | `#22C55E` | Sculpted porcelain-white speech bubble ring with bottom-left tail + diagonal 3D handset nestled inside, deep forest-emerald internal shadow (`#052E16`), upper-left ring bevel highlight. |
| 2 | `social` | `instagram` | Instagram | Sunset Rose-Peach-Violet | `#F472B6` | `#9333EA` → `#EC4899` → `#FB7185` → `#FB923C` (+ `#FDE047` lower-left radial bloom) | `#F472B6` | Glossy translucent-white 3D rounded camera contour (`rx="16"`), recessed deep amethyst-crystal central lens well (`#C084FC` → `#701A75` → `#2E1065`) with twin specular dots, glossy pearl flash dot (`r="3.8"`). |
| 3 | `social` | `youtube` | YouTube | Ruby-Coral | `#EF4444` | `#DC2626` → `#EF4444` → `#FB7185` → `#F43F5E` | `#EF4444` | Frosted translucent white sculpted rounded screen plate (`68×46`, `rx="14.5"`) with white top-edge highlight + raised porcelain-white 3D play prism floating in front with independent inner drop shadow. |
| 4 | `social` | `facebook` | Facebook | Sky-Cerulean | `#3B82F6` | `#1D4ED8` → `#3B82F6` → `#60A5FA` → `#2563EB` | `#3B82F6` | Bold hand-crafted vector `"f"` emblem (zero `<text>`) sculpted in porcelain-white relief with curved arch highlight, angled crossbar tip, deep sapphire shadow (`#172554`). |
| 5 | `on_the_move` | `maps` | Maps | Transparent Crystal Glass | `#E2E8F0` | `#FFFFFF@0.22` → `#E2E8F0@0.08` → `#FFFFFF@0.06` → `#CBD5E1@0.18` | `#60A5FA` | **Tier 3 — Truly transparent crystal-clear glass cube (zero opaque white fill):** lets the live wallpaper show cleanly behind dual-contrast etched map lines and the suspended 4-color glossy faceted Google Maps pin (ruby, cerulean, sunlit amber, emerald) with translucent crystal core ring (`fill-opacity="0.85"`). |
| 6 | `on_the_move` | `apple_music` | Apple Music | Apple Music Coral-Rose | `#FA243C` | `#E11D48` → `#FA243C` → `#FB5C74` → `#E11D48` | `#FB5C74` | Retains Apple Music's authentic vibrant coral-rose crimson brand color (`#FA243C` → `#FB5C74`): glossy porcelain-white 3D double eighth-note (`♫`) built as a single clean vector path with sloped beam, plump tilted oval noteheads, specular gleam dots, and deep crimson internal shadow (`#881337`). |
| 7 | `on_the_move` | `sound_connect` | Sound Connect | Sony Sound Prism Glass | `#2563FF` | Edge-to-edge Cobalt / Yellow / Coral prism | `#FF6B35` | **Uniform `104×104` full-bleed color-prism squircle (zero dark box):** expands official Sony Sound Connect (`com.sony.songpal.mdr`) geometry edge-to-edge — cobalt-royal blue upper-right, sunlit yellow upper-left, coral-orange lower sweep, and luminous frosted-white overlapping intersection wedge with beveled seam refraction. |
| 8 | `quick` | `solid_explorer` | Solid Explorer | Cobalt Explorer Blue | `#2563EB` | `#1D4ED8` → `#2563EB` → `#3B82F6` → `#1D4ED8` | `#3B82F6` | Retains Solid Explorer's authentic primary brand blue (`#2563EB` / `#3B82F6`): royal-blue rear folder body with tab (`#60A5FA` → `#1D4ED8`), frosted translucent ice-white glass front folder pane (`64×40.5`, `rx="10.5"`) with subtle dual-pane divider hairline and crisp custom-vector 3D embossed `"S"` badge. |
| 9 | `quick` | `play_store` | Play Store | Transparent Crystal Prism | `#E2E8F0` | `#FFFFFF@0.22` → `#E2E8F0@0.08` → `#FFFFFF@0.06` → `#CBD5E1@0.18` | `#38BDF8` | **Uniform `104×104` true transparent crystal squircle (`maps` parity, zero opaque white):** suspended 4-facet jewel-glass Google Play triangle (cerulean, emerald, sunlit amber, coral-ruby) with prism-edge specular seams. |
| 10 | `dock` | `phone` | Phone | Fresh Emerald-Mint | `#22C55E` | `#16A34A` → `#22C55E` → `#4ADE80` → `#22C55E` | `#4ADE80` | Direct match to ColorOS Dock Phone icon: bold curved porcelain-white 3D phone handset floating diagonally inside fresh emerald-mint crystal, subtle green underside contour line, bright white earpad speculars, and soft dark-emerald shadow. |
| 11 | `dock` | `truecaller_messages` | Messages | Electric Truecaller-Blue | `#0EA5E9` | `#0284C7` → `#0EA5E9` → `#38BDF8` → `#0284C7` | `#38BDF8` | Unmistakably distinct from green SMS: electric Truecaller-blue glass cube with sculpted porcelain-white speech bubble, triple graduated Truecaller-blue horizontal message pills inside, and an elevated glossy Truecaller-blue verified check medallion (`r="12.4"`, white border + crisp white check) at upper-right. |
| 12 | `dock` | `chrome` | Chrome | Full-Bleed Chrome Crystal | `#4285F4` | Full-bleed 120° Ruby / Amber / Emerald sectors | `#38BDF8` | **Uniform `104×104` edge-to-edge Chrome squircle (zero white box):** 3 exact 120° translucent glass sectors extending cleanly into all 4 rounded corners, frosted-white center collar (`r="23.5"`), glowing cerulean crystal core orb (`r="18.2"`), dome gloss, and 3-stroke squircle double-bevel rim. |
| 13 | `dock` | `camera` | Camera | Obsidian Optical Lens | `#1E293B` | `#333B4A` → `#1E222B` → `#0F1218` | `#38BDF8` | **Uniform `104×104` optical camera chassis (`rx="26"`):** the entire smoked-obsidian crystal block IS the camera — brushed top ridge, pearl flash (`r=4.5`), crimson shutter dot (`r=3.2`), and commanding multi-element sapphire-coated optical lens (`r=33`) with chrome ring and wet dome glints. |
| 14 | `dock` | `settings` | Settings | Sapphire Control Glass | `#3B66B0` | `#1E3A6E` → `#345EA8` → `#4E7FD1` → `#24427A` | `#38BDF8` | **Uniform `104×104` full-bleed sapphire glass squircle (zero gray, zero gear):** 2 bold horizontal sculpted glass toggle tracks (`x=20..100`) — top ON electric sky-cyan track with raised glossy porcelain-white sphere thumb right, bottom OFF deep frosted-indigo track with white sphere thumb left. |

---

## 3. 1:1 Mapping to Native Kotlin `Canvas` / AGSL `ThemeIconProvider` (`:app`)

When migrating Theme #1 (**Encased Thick Glass**) from the HTML prototype into `:app` (Kotlin + Jetpack Compose on Android 16 / ColorOS 17.0.2, 120Hz display), the 6-layer SVG anatomy maps cleanly onto a **cached `RenderNode` / `ImageBitmap` pipeline** inside `ThemeIconProvider` so zero shader or blur work runs during scroll frames.

### Architecture Pipeline
```
App ComponentName / PackageName
        │
        ▼
ThickGlassIconSpecRegistry (maps package → GlassTintToken + VectorGlyphPath / AdaptiveForeground)
        │
        ▼
ThickGlassBitmapRenderer (offscreen 192×192px / 256×256px Bitmap or Hardware RenderNode, LRU cached)
   ├── Pass 0: Floor Caustic + Contact Shadow (Canvas radialGradient + RenderEffect blur or analytic falloff)
   ├── Pass 1: Squircle Clip (RoundRect rx = 0.2167 * size) + AGSL Glass Body Shader (diagonal tint + bottom-right caustic bloom + rear frosted inset + edge chromatic bleed)
   ├── Pass 2: Glyph Internal Shadow (Canvas saveLayer + ColorFilter darken + RenderEffect.createBlurEffect(σ = 0.021 * size) translated by (+0.021w, +0.035h))
   ├── Pass 3: 3D Embossed Vector Glyph (Compose ImageVector / Android Path with volumetric LinearGradient + top-left bevel stroke)
   ├── Pass 4: Front Specular Crescent + Corner Glint + Bottom-Right Bounce Catchlight (AGSL or pre-baked Path + LinearGradient)
   └── Pass 5: Unclipped Double-Bevel Rim (3 concentric RoundRect strokes matching Bevel 1 = 0.025w, Bevel 2 = 0.0088w, Outer Dark Refraction Rim = 0.0142w)
```

### Exact Parameter Conversion Table (`120px` SVG → Normalized `0..1` Compose/AGSL Units)

| Optical Property | SVG Reference (`120×120`) | Normalized Ratio (`× iconSizePx`) | Native Android Implementation |
| :--- | :--- | :--- | :--- |
| Squircle Inset | `8px` (`w=104`) | `inset = 0.0667f`, `body = 0.8667f` | `RoundRect(inset, inset, s - inset, s - inset, cornerRadius = 0.2167f * s)` (or superellipse SDF in AGSL) |
| Floor Caustic Center & Radii | `(62, 110)`, `rx=44, ry=9` | `(0.517f, 0.917f)`, `rx=0.367f, ry=0.075f` | `RadialGradientShader` drawn on stretched `Canvas.scale(1f, 0.205f)` ellipse |
| Internal Glyph Shadow Offset | `dx=2.5, dy=4.2`, `σ=2.5` | `dx=0.021f, dy=0.035f`, `σ=0.021f` | `Paint.maskFilter = BlurMaskFilter(0.021f * s, NORMAL)` on offscreen bitmap bake |
| Outer Dark Refraction Rim | `inset=8.8`, `rx=25.2`, `sw=1.7` | `inset=0.0733f`, `sw=0.0142f` | `drawRoundRect(style = Stroke(0.0142f * s), brush = outerRimLinearGradient)` |
| Inner Luminous Wall (Bevel 1) | `inset=11.2`, `rx=22.8`, `sw=3.0` | `inset=0.0933f`, `sw=0.0250f` | `drawRoundRect(style = Stroke(0.0250f * s), brush = bevel1LinearGradient)` |
| Recessed Trough (Bevel 2) | `inset=14.2`, `rx=19.8`, `sw=1.05` | `inset=0.1183f`, `sw=0.0088f` | `drawRoundRect(style = Stroke(0.0088f * s), brush = bevel2LinearGradient)` |
| Top-Left Specular Crescent | `M8 52 C8 20 20 8 56 8 ...` | Normalized cubic Bezier path | `Path` scaled by `s / 120f` filled with `Brush.linearGradient(White@0.64 → Transparent)` |
| Bottom-Right Bounce Arc | `M84 105.5 C99 105.5 105.5 99 105.5 84` | `sw=0.0217f`, `StrokeCap.Round` | `drawArc` / cubic `Path` with tinted-white gradient |

### AGSL `RuntimeShader` Upgrade Path (Android 13+ / API 33+)
On the Oppo Find X9 Pro (API 36), Passes 1, 4, and 5 can be unified into a single **signed-distance-field (SDF) Thick Glass AGSL shader** (`ThickGlassCubeShader.agsl`) parameterized by:
- `uniform float4 uTintPrimary;` (`tintHex`)
- `uniform float4 uTintCaustic;` (`causticHex`)
- `uniform float4 uRimDark;` (derived dark refraction shade, e.g. HSL lightness × 0.32)
- `uniform float2 uLightTilt;` (optional subtle gyroscope/scroll parallax tilt driving the top-left specular crescent and bottom-right bounce catchlight at 120Hz!)

### Fallback Rule for Unlisted / Newly Installed Apps
For any app outside the 14 hand-crafted Home Page 0 icons:
1. Extract dominant brand hue from the app's `AdaptiveIconDrawable` foreground/background via `Palette` (clamping saturation and luminance into the ColorOS crystal jewel gamut, or mapping neutral/multi-color glyphs like Google apps onto **Crystal-Clear White `#F8FAFC`**).
2. Extract the `AdaptiveIconDrawable.foreground`, render its tinted internal drop shadow (`L2`), composite the sculpted foreground with a subtle top-left highlight (`L3`), and encase it inside the exact same `L0/L1/L4/L5` Thick Glass crystal block!
3. Cache the baked `ImageBitmap` in an in-memory `LruCache<IconCacheKey, ImageBitmap>` keyed by `(packageName, themeId, iconSizePx, darkMode)` so Home Page 0 and App Drawer scrolling stays locked at 120fps.

---

## 4. Locked Theme Design Rules (2026-12-23 Review)
- **Brand-Color Fidelity:** Every icon MUST retain its authentic primary brand color (e.g., **Solid Explorer = Blue `#2563EB`**, **Apple Music = Coral-Rose `#FA243C`**, **IKEA = Yellow + blue accent**, **Truecaller Messages = Truecaller Blue `#0EA5E9`**). Never recolor an iconic brand hue into an unrelated color to match a reference screenshot.
- **Physics-First Clear Glass:** Shelves, the Dock, the Page Indicator Pill, and overlay Clock Cards MUST remain **100% optically clear and colorless** — zero baked-in painted cyan/amber/coral rims or blobs. All tint inside clear glass must arise strictly from real refraction/blur of the wallpaper beneath (`backdrop-filter` in HTML prototype; `RenderEffect` + `LIQUID_BEVEL_AGSL` in `:app`).
- **Multi-Wallpaper & Multi-Icon-Pack Architecture:** Each built-in theme defines a material/surface system supporting multiple selectable wallpapers and multiple selectable icon packs inside `:app`.
- **Uniform Rounded-Square Thick Glass Rule (14/14 Consistent `104×104`, `rx="26"` Squircles):**
  - **Tier A — Full-Bleed Brand / Hardware Crystal Squircle (Preferred):** Expands primary brand colors (`WhatsApp`, `Instagram`, `YouTube`, `Facebook`, `Apple Music`, `Solid Explorer`, `Phone`, `Truecaller Messages`, edge-to-edge `Chrome`) or smoked-obsidian hardware faces (`Camera`, `Settings` hardware pair, `Sound Connect` official overlapping Sony geometric note) edge-to-edge inside the uniform `104×104` `rx="26"` thick-glass block.
  - **Tier B — True Transparent Crystal-Clear Squircle (`0.06–0.22` alpha, NEVER opaque white):** For complex multi-color emblems (`Maps`, `Play Store`) and any procedural fallback — encased in crisp optically clear glass with double-bevel rims and wet specular highlights so the live wallpaper shines right through.
- **Official Play Store Icon Verification Rule:** Before restyling any unfamiliar or rebranded app (e.g., `com.sony.songpal.mdr` = **Sony | Sound Connect**), fetch and inspect its current official Play Store icon first so the vector redesign matches real-world identity.
