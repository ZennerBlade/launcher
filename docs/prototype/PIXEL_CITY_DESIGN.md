# Obsidian Launcher — Theme #2: Nocturne 8-Bit (Design Direction & Page 0 Spec)

**Branch:** `theme-pixel-city` (branched off `main` / `v2.0-thick-glass`)  
**Status:** Design Direction & Page 0 Interactive Prototype  
**Prototype Files:**
- `docs/prototype/pixel-city-home-p0.html` — Interactive two-column Studio Workbench (390×844 phone preview + controls + 14-icon gallery + 192px `96×96` pixel inspector)
- `docs/prototype/pixel_city_engine.js` — Live procedural `195×422` indexed 96-color CLUT palette-cycling skyline engine (strict painter's-order layering)
- `docs/prototype/pixel_city_p0_icons.js` — 14 bespoke **`96×96` diegetic pixel-art objects** (custom silhouettes, unified Nocturne twilight gamut, automatic 2px `#070A14` ink contour + soft ground shadow) compiled to run-length-merged `crispEdges` SVGs

---

## 1. Visual World & Anti-Default Calibration

- **Mode per Surface:**
  - *Home Wallpaper (Bands 1–2):* **Experience** — calm, living pixel-art diorama with poetic twilight stillness.
  - *Home Shelves, Dock & HUD (Band 3):* **Operate** — ultra-legible, zero-clutter dark basalt backdrop so icons, badges, and text scan instantly.
  - *Studio Workbench:* **Experience + Operate** — matte charcoal-slate inspection bench that frames the live pixel canvas cleanly.
- **Cultural Anchor:** Late-90s Japanese 16-bit RPG cliffside overlook meets **Mark Ferrari / Deluxe Paint** indexed-palette skyboxes. Warm sodium-amber apartment windows glow softly across a misty bay against deep midnight indigo and slate-violet.
- **What Is Deliberately Refused:**
  - No generic neon-cyan / magenta cyberpunk gridlines or glowing wireframe slop.
  - No blurred glassmorphism or frosted gradients on pixel-art chrome (shelves, dock, badges, and HUD all speak crisp stepped pixel geometry).
  - No sub-pixel anti-aliasing or fuzzy CSS blurs on sprites (`image-rendering: pixelated` / `FilterQuality.None`).
  - No high-contrast skyline windows or glowing signage bleeding behind icons or the Dock.
- **The One Memorable Thing:** A genuine **96-color indexed CLUT palette-cycling pixel city** running live in the empty middle band of Home Page 0 — twinkling stars, breathing apartment windows, arched harbor bridge with gliding monorail, Mark Ferrari-inspired layered foliage framing both cliff wings, shimmering bay reflections, and foreground weather synced to Time of Day — anchored above a perpetually calm, dark basalt cliff so icons never clash.

---

## 2. Three-Band Portrait Spatial Calibration (`195 × 422` Virtual Grid → `2×` Exact Integer Scale)

Rendered at `195 × 422` virtual pixels and upscaled strictly by **2× nearest-neighbor** to `390 × 844` (exact 1:2 mapping to the Oppo Find X9 Pro portrait preview).

| Band | Virtual `py` | Phone `y` (px) | Page 0 Elements | Visual Role & Contrast Rule |
| :--- | :---: | :---: | :--- | :--- |
| **Band 1 — Sky Canopy** | `0..136` | `0..272` | Status Bar (`0..42`), **Floating At a Glance** (`42..96`) | Calm ordered 4×4 Bayer-dithered sky gradient. Frameless floating pixel HUD; clouds stay strictly below `py=58`. Moon/Sun sits upper-right (`px=156, py=62`). |
| **Band 2 — Living City, Bridge & Bay** | `96..234` | `192..468` | Open breathing zone | Asymmetric multi-plane pixel skyline (far ridges, distant towers, hero spires, water tower, clock tower, rooftop marquee), **arched stone harbor bridge** (`py=190..204`) with gliding monorail, and shimmering bay water (`py=204..238`). |
| **Band 3 — Foreground Cliff, Foliage & Dock** | `224..422` | `448..844` | `Social`, `On the Move` + `Quick`, Page Pill, `Dock` (`y >= 468`) | Opaque cliff rim (`py=224..234`) + lush 4-tone left/right foliage clusters drawn strictly **after** bay water (zero water leaking through trees). Below `py=238`: **locked ultra-dark Bayer-dithered basalt (`#05070E`–`#0C111E`)** across *all* Times of Day and Weather states. Foreground weather (rain/storm/snow) draws strictly **on top** of all buildings, bridge, bay, and trees. |

---

## 3. Indexed Palette Cycling Architecture (96-Entry CLUT)

The static skyline, mountains, arched bridge, bay water, foliage, and basalt cliff live inside a single `Uint8Array(195 * 422)` indexed buffer (**82.3 KB**). Each discrete animation tick rotates designated CLUT index ranges and blits via `Uint32Array` in **`< 0.5 ms`**:

| CLUT Indices | Role | Cycling Behavior |
| :---: | :--- | :--- |
| `0..7` | Sky gradient (8 stops) | Static per Time-of-Day/Mood; flashed on Storm lightning frames |
| `8..11` | Twinkling starfield | 4-step smooth phase rotation (dim → medium → bright → medium) |
| `12..15` | Far mountains & distant skyline | Atmospheric tint per Time-of-Day |
| `16..21` | Hero towers & elevated viaduct | 3-value shadow/base/lit-face pixel modeling |
| `22..25` | Window glow bank A (sodium amber) | Subtle slow breathing pulse |
| `26..29` | Window glow bank B (soft peach / cool blue) | Offset-phase breathing pulse |
| `30..31` | Unlit window panes | Dark slate at night; soft sky reflection at day |
| `32..35` | Aviation beacons & rooftop marquee | 4-frame crisp blink & horizontal pixel scroll |
| `36..39` | Bay water reflection shimmer | 4-step rolling wave shimmer under skyline & moon/sun |
| `40..42` | Bay water base | 3-stop dithered bay depth |
| `43..48` | Moon/Sun & drifting pixel clouds | Crisp dynamic sprites rendered above sky, behind skyline |
| `49..51` | Cliff rim-light, rock facet, pine silhouette | Rim hue adapts to sky/moonlight |
| `52..55` | **Calm basalt cliff / Dock zone** | **Locked dark (`#060810`–`#0E1220`)** in every Time/Weather state |
| `56..63` | Streetlamp glow, monorail, weather FX, lightning | Dynamic overlay sprites drawn per tick |

### Supported Live States (Prototype Controls)
- **5 Times of Day:** `Night` (default, `23:20`), `Midnight` (`02:15`), `Dawn` (`06:15`), `Day` (`13:30`), `Sunset` (`18:10`)
- **3 Palette Moods:** `Nocturne Indigo` (default — Indigo + Sodium Amber), `Tokyo Amber` (Teal-Navy + Warm Coral/Gold), `Synthwave Dusk` (Plum-Violet + Peach/Cyan)
- **5 Weather Modes:** `Clear` (default — rare shooting star at night / V-birds by day), `Cloudy`, `Rain` (slanted streaks + cliff ridge splashes), `Storm` (darkened CLUT + heavy rain + periodic branching lightning & 2-frame flash), `Snow` (wobbling flakes + rooftop/cliff snowcaps)
- **Shelf & Dock Chrome Variants:** `Stepped Pixel Bevel` (default), `RPG Double Frame`, `Minimal Cliff`
- **Notification Badges:** `Pixel Count` (default), `Pixel Dot`, `Off`
- **Tick Rates (LTPO Battery Preview):** `4 FPS (Ultra-Low)`, `8 FPS (Classic)` (default), `12 FPS`, `Paused` + `Step +1 Tick`

---

## 4. Pixel Chrome & Typography Tokens

- **Display / HUD Typeface:** `Silkscreen` (`400` / `700`) with crisp monospace fallback (`ui-monospace, Consolas, monospace`)
- **UI / Inspection Bench Typeface:** `JetBrains Mono` / system UI sans for right-hand specs and readable copy
- **Icon Grid:** **`96 × 96` virtual pixels** — **NO uniform Material squircle boxes!** Every app is a **custom diegetic pixel-art object** (speech balloon, Polaroid dusk camera, vermilion CRT TV, enamel street plaque, folded parchment map, vinyl sleeve + disc, over-ear studio headphones, archivist folder, boutique prism satchel, retro corded handset, cyan chat balloon + verified shield, 3D circular compass sphere, gunmetal rangefinder camera, analog metal switchboard), unified under the Nocturne twilight gamut (warm moonlit cream `#F0E4C8`/`#FFF4DC` highlights, deep indigo shadows, muted brand-hue families, automatic 2px `#070A14` ink contour + dithered contact shadow).
- **Corner Treatment:** Zero rounded CSS circles on pixel surfaces; stepped `clip-path` pixel chamfers (`4px` / `6px` stair-step corners) for shelves, dock, page pill, badges, and buttons.

---

## 5. 14-Icon `24 × 24` Page 0 Registry

| Group | `id` | Label | Brand Anchor Hex | Construction Summary |
| :--- | :--- | :--- | :---: | :--- |
| `social` | `whatsapp` | WhatsApp | `#22C55E` | Emerald chamfered tile, white speech bubble + tail, green interior handset |
| `social` | `instagram` | Instagram | `#EC4899` | Bayer-dithered violet → magenta → orange → gold gradient, white camera outline, lens & flash |
| `social` | `youtube` | YouTube | `#EF4444` | Ruby red tile, bold centered crisp white pixel play triangle |
| `social` | `facebook` | Facebook | `#2563EB` | Cobalt blue tile, bold white pixel `f` offset cleanly toward lower-right |
| `on_the_move` | `maps` | Maps | `#34A853` | Parchment street-map tile with park green & road blue pixels + 4-color teardrop pin |
| `on_the_move` | `apple_music` | Apple Music | `#FA243C` | Coral-crimson tile, crisp white pixel double eighth note (`♫`) |
| `on_the_move` | `sound_connect` | Sound Connect | `#2563FF` | Full-bleed yellow / cobalt / coral geometric prism with white overlap diamond |
| `quick` | `solid_explorer` | Solid Explorer | `#2563EB` | Royal blue dual-pane folder rear + ice-white front pane + pixel `S` emblem |
| `quick` | `play_store` | Play Store | `#E2E8F0` | Pearl-ice dark-outlined tile + crisp 4-facet Play prism triangle |
| `dock` | `phone` | Phone | `#16A34A` | Fresh emerald tile + bold diagonal white pixel handset |
| `dock` | `truecaller_messages` | Messages | `#0EA5E9` | Truecaller blue tile, white bubble with blue lines + top-right verified check badge |
| `dock` | `chrome` | Chrome | `#4285F4` | Full-bleed red / green / yellow wheel, white collar & cerulean center orb |
| `dock` | `camera` | Camera | `#1E293B` | Smoked obsidian camera chassis, top ridge, red shutter dot, sapphire-cyan lens + white glint |
| `dock` | `settings` | Settings | `#3B66B0` | Sapphire control tile + twin horizontal pixel toggle tracks (top ON cyan, bottom OFF slate) |

---

## 6. Native Android / Kotlin Compose & 1 Hz LTPO Porting Notes

When locked and moved to Kotlin inside `:app/src/main/kotlin/com/obsidian/launcher/ui/theme/pixelcity/`:
1. **CPU Blit Cost:** Keep the `130×282` `IntArray` pixel buffer and `Bitmap.createBitmap(130, 282, ARGB_8888)` inside a single `PixelCityRenderer`. Writing `36,660` pixels takes `< 0.25 ms` on a single background core, then draws via Compose `Canvas` with **`FilterQuality.None`**.
2. **LTPO Battery Safety:** Pause the animation ticker immediately when `Lifecycle != RESUMED`, App Drawer / Sidebar / Folder covers Home, or battery saver is active. Even at **4–8 FPS** discrete steps (`delay(125L)` / `delay(250L)`), the scene feels authentically alive while keeping GPU power negligible.
3. **Live Time & Weather Binding:** Map real `Calendar` hour directly to the 5 CLUT presets (`Night`, `Midnight`, `Dawn`, `Day`, `Sunset`) with smooth 15-minute RGB CLUT crossfades during transitions, and bind existing weather data (already shown in `At a Glance` or optional cached fetch) to `Clear` / `Cloudy` / `Rain` / `Storm` / `Snow`.
4. **Icons:** Bake the `24×24` grids into crisp `96×96` or `120×120` nearest-neighbor PNG/WebP assets inside `app/src/main/assets/themes/pixel_city/icons/`, plus a procedural `24×24` chamfered-tile downsampler/quantizer for unmapped App Drawer apps.
