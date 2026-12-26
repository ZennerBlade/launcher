/* ============================================================================
 * Obsidian Launcher — Theme #2: Nocturne 8-Bit
 * App Drawer Batch 5 — Hardware, Niche Tools & Games (13 Bespoke 96×96 Sprites)
 * Uses window.PixelSpriteLib. Exposes window.PIXEL_CITY_DRAWER_TOOLS_GAMES.
 * ============================================================================ */
(function (root) {
  'use strict';

  const L = root.PixelSpriteLib;
  if (!L) throw new Error('Load pixel_city_sprite_lib.js before pixel_city_drawer_tools_games.js');
  const { CREAM_HI, CREAM, CREAM_SH, BRASS_HI, BRASS, BRASS_SH, dither, createSprite } = L;

  /* Helper: shared beveled dark/colored enamel plaque base with clipped smooth corner bevels */
  function fillBevelPlaque(s, x, y, w, h, r, bodyFn, rimLightCh, rimDarkCh) {
    s.fillRoundRect(x, y, w, h, r, bodyFn);
    // Clipped inner recessed shadow along bottom curve (never pokes outside rounded corners!)
    for (let py = y + h - 5; py < y + h; py++) {
      for (let px = x; px < x + w; px++) {
        if (s.get(px, py) !== '.') s.set(px, py, rimDarkCh);
      }
    }
    // Crisp top-left specular bevel lip clipped inside rounded shape
    for (let py = y + 1; py < y + 4; py++) {
      for (let px = x + 6; px < x + w - 12; px++) {
        if (s.get(px, py) !== '.') s.set(px, py, rimLightCh);
      }
    }
    for (let py = y + 11; py < y + Math.floor(h * 0.46); py++) {
      for (let px = x + 2; px < x + 4; px++) {
        if (s.get(px, py) !== '.') s.set(px, py, rimLightCh);
      }
    }
  }

  /* 1. BEBIRD — Deep Slate-Teal Scope Tile w/ Interlocked Cyan-Aqua S-Hook Mark */
  function buildBebird() {
    const s = createSprite({
      N: '#061520', D: '#0B283A', M: '#12415C', S: '#1D5E7F',
      T: '#0284C7', B: '#0EA5E9', C: '#22D3EE', L: '#7DF0FF', H: '#E0FAFF'
    });
    fillBevelPlaque(
      s, 11, 11, 74, 71, 16,
      (x, y) => {
        const lit = (-(x - 16) * 0.30 - (y - 11) * 0.70) / 72 + 0.78;
        return dither(x, y, lit, ['N', 'D', 'M', 'S']);
      },
      'S', 'N'
    );
    // Inner recessed dark lens chamber
    s.fillRoundRect(16, 16, 64, 61, 12, (x, y) => {
      const dx = x - 48, dy = y - 46;
      const dist = Math.sqrt(dx * dx + dy * dy);
      return dither(x, y, 0.78 - dist / 46, ['N', 'D', 'M']);
    });

    // Helper for crisp rounded interlocked S-hook ribbon
    const drawRibbonTop = (ox, oy, chOrFn) => {
      // Upper horizontal bar extending right (48..72, y=28)
      s.drawLine(49 + ox, 28 + oy, 72 + ox, 28 + oy, chOrFn, 7);
      // Curved shoulder down into left vertical stem
      s.drawArc(49 + ox, 39 + oy, 11, 180, 270, chOrFn, 7);
      s.drawLine(38 + ox, 39 + oy, 38 + ox, 47 + oy, chOrFn, 7);
      // Tight lower elbow bending left to terminal stub
      s.drawArc(31 + ox, 47 + oy, 7, 0, 90, chOrFn, 7);
      s.drawLine(24 + ox, 54 + oy, 31 + ox, 54 + oy, chOrFn, 7);
    };
    const drawRibbonBot = (ox, oy, chOrFn) => {
      // Lower horizontal bar extending left (24..47, y=64)
      s.drawLine(24 + ox, 64 + oy, 47 + ox, 64 + oy, chOrFn, 7);
      // Curved shoulder up into right vertical stem
      s.drawArc(47 + ox, 53 + oy, 11, 0, 90, chOrFn, 7);
      s.drawLine(58 + ox, 45 + oy, 58 + ox, 53 + oy, chOrFn, 7);
      // Tight upper elbow bending right to terminal stub
      s.drawArc(65 + ox, 45 + oy, 7, 180, 270, chOrFn, 7);
      s.drawLine(65 + ox, 38 + oy, 72 + ox, 38 + oy, chOrFn, 7);
    };

    // Cast shadow for depth
    drawRibbonTop(1, 2, 'N');
    drawRibbonBot(1, 2, 'N');
    s.fillCircle(49, 48, 5, 'N');

    const cyanShade = (x, y) => {
      const lit = (-(x - 24) * 0.30 - (y - 24) * 0.70) / 52 + 0.85;
      return dither(x, y, lit, ['T', 'B', 'C', 'L']);
    };
    drawRibbonTop(0, 0, cyanShade);
    drawRibbonBot(0, 0, cyanShade);

    // Specular ice-white sheen lines along horizontal top faces
    s.drawLine(50, 26, 71, 26, 'H', 1.6);
    s.drawLine(25, 62, 46, 62, 'L', 1.5);
    s.fillCircle(72, 27, 1.5, 'H');

    // Central glowing otoscope lens node bead
    s.fillCircle(48, 46, 4.4, cyanShade);
    s.fillCircle(46.8, 44.8, 1.6, 'H');

    // Crisp outer glass corner catchlight
    s.drawArc(27, 27, 13, 188, 252, 'L', 1.8);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 3.5);
    return s.finalize();
  }

  /* 2. IMAGING EDGE MOBILE — Sony Crimson-Magenta Badge w/ Bold Cream "IEM" */
  function buildImagingEdge() {
    const s = createSprite({
      D: '#5E0721', M: '#9E0E38', R: '#DC143C', B: '#F43F5E', P: '#FB7185',
      H: '#FFD6DF', C: CREAM, W: CREAM_HI, S: CREAM_SH
    });
    fillBevelPlaque(
      s, 11, 11, 74, 71, 16,
      (x, y) => {
        const lit = (-(x - 14) * 0.25 - (y - 11) * 0.75) / 72 + 0.86;
        return dither(x, y, lit, ['D', 'M', 'R', 'B']);
      },
      'P', 'D'
    );
    // Signature diagonal translucent rose wave sweep matching reference
    for (let y = 38; y < 79; y++) {
      for (let x = 14; x < 82; x++) {
        const wave = 56 - (x - 48) * 0.34 + Math.sin((x - 14) / 11) * 5;
        if (y > wave && y < wave + 14) {
          s.set(x, y, dither(x, y, (y - wave) / 14, ['B', 'P', 'B']));
        }
      }
    }
    // Subtle dark-burgundy inner vignette corner glow
    s.fillRect(14, 74, 68, 4, 'D');

    // Custom bold sculpted pure-pixel "IEM" wordmark (centered across x=48, y=35..58)
    const drawIEM = (ox, oy, ch) => {
      // 'I' (x: 22..28)
      s.fillRect(22 + ox, 35 + oy, 6, 23, ch);
      // 'E' (x: 34..50)
      s.fillRect(34 + ox, 35 + oy, 6, 23, ch);
      s.fillRect(34 + ox, 35 + oy, 16, 5, ch);
      s.fillRect(34 + ox, 44 + oy, 13, 5, ch);
      s.fillRect(34 + ox, 53 + oy, 16, 5, ch);
      // 'M' (x: 55..75)
      s.fillRect(55 + ox, 35 + oy, 5, 23, ch);
      s.fillRect(70 + ox, 35 + oy, 5, 23, ch);
      s.fillPoly([[55 + ox, 35 + oy], [60 + ox, 35 + oy], [65 + ox, 49 + oy], [61 + ox, 49 + oy]], ch);
      s.fillPoly([[75 + ox, 35 + oy], [70 + ox, 35 + oy], [65 + ox, 49 + oy], [69 + ox, 49 + oy]], ch);
      s.fillRect(63 + ox, 47 + oy, 4, 5, ch);
    };
    // Crisp burgundy drop shadow + cream-white wordmark
    drawIEM(1.5, 2.5, 'D');
    drawIEM(0, 0, (x, y) => dither(x, y, -(y - 35) / 24 + 0.88, ['S', 'C', 'W']));
    // Clean upper specular edges on letter tops
    s.fillRect(22, 35, 6, 2, 'W');
    s.fillRect(34, 35, 16, 2, 'W');
    s.fillRect(55, 35, 5, 2, 'W');
    s.fillRect(70, 35, 5, 2, 'W');

    // Subtle upper-left specular glass arc
    s.drawArc(27, 27, 13, 188, 252, 'H', 1.8);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 3.5);
    return s.finalize();
  }

  /* 3. TP-LINK TETHER — Aqua-Teal Plaque w/ Porcelain House & Carved Wi-Fi Arcs */
  function buildTplinkTether() {
    const s = createSprite({
      D: '#074B52', M: '#0D7D87', T: '#14B8B8', B: '#2AD9CE', L: '#7AF2EA', H: '#D6FFFC',
      C: CREAM, W: CREAM_HI, S: CREAM_SH
    });
    fillBevelPlaque(
      s, 11, 11, 74, 71, 16,
      (x, y) => {
        const lit = (-(x - 16) * 0.28 - (y - 11) * 0.72) / 72 + 0.84;
        return dither(x, y, lit, ['D', 'M', 'T', 'B']);
      },
      'L', 'D'
    );
    // Faint sunlit aqua corner bloom
    s.fillRoundRect(15, 15, 66, 30, 12, (x, y) => dither(x, y, -(y - 15) / 30 + 0.45, ['T', 'B']));

    // Crisp house silhouette cast shadow
    s.fillPoly([[49, 24], [22, 46], [76, 46]], 'D');
    s.fillRoundRect(30, 44, 38, 28, 5, 'D');

    // Porcelain-white sculpted house frame
    const houseShade = (x, y) => dither(x, y, -(y - 22) / 50 + 0.88, ['S', 'C', 'W']);
    s.fillPoly([[48, 22], [20, 45], [76, 45]], houseShade);
    // Rounded eave caps & peak
    s.fillCircle(48, 24, 3.2, 'W');
    s.fillCircle(23, 44.5, 3.0, houseShade);
    s.fillCircle(73, 44.5, 3.0, houseShade);
    s.fillRoundRect(29, 43, 38, 27, 6, houseShade);
    // Upper roof specular gleam
    s.drawLine(24, 43, 47, 24, 'W', 1.8);

    // Carved-through teal Wi-Fi arcs + center signal dot inside house
    const wifiCh = (x, y) => dither(x, y, -(y - 45) / 22 + 0.55, ['D', 'M', 'T']);
    s.drawArc(48, 63, 15, 222, 318, wifiCh, 4.4);
    s.drawArc(48, 63, 9, 218, 322, wifiCh, 4.2);
    s.fillCircle(48, 62, 3.4, 'M');
    s.fillCircle(47.2, 61, 1.1, 'T');

    s.drawArc(27, 27, 13, 188, 252, 'H', 1.8);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 3.5);
    return s.finalize();
  }

  /* 4. TRIUMPH INDIA — Strict Monochrome Obsidian Steel Badge & Silver Triangle Crest */
  function buildTriumphIndia() {
    const s = createSprite({
      N: '#0A0D12', D: '#161A22', M: '#262C37', G: '#434C5C',
      S: '#8D98A8', L: '#CBD5E1', H: '#F1F5F9', W: '#FFFFFF'
    });
    fillBevelPlaque(
      s, 11, 11, 74, 71, 16,
      (x, y) => {
        const lit = (-(x - 16) * 0.30 - (y - 11) * 0.70) / 72 + 0.65;
        return dither(x, y, lit, ['N', 'D', 'M']);
      },
      'G', 'N'
    );
    // Subtle dark brushed metallic inset panel
    s.fillRoundRect(15, 15, 66, 63, 12, (x, y) => {
      const lit = (-(y - 15) * 0.68 - (x - 15) * 0.22) / 64 + 0.68;
      return dither(x, y, lit, ['N', 'D', 'M']);
    });

    // Helper for rounded inverted Triumph triangle outline
    const drawTriangle = (ox, oy, chOrFn, th) => {
      const ax = 22 + ox, ay = 26 + oy;
      const bx = 74 + ox, by = 26 + oy;
      const cx = 48 + ox, cy = 70 + oy;
      s.drawLine(ax, ay, bx, by, chOrFn, th);
      s.drawLine(bx, by, cx, cy, chOrFn, th);
      s.drawLine(cx, cy, ax, ay, chOrFn, th);
      s.fillCircle(ax, ay, th / 2 + 0.5, chOrFn);
      s.fillCircle(bx, by, th / 2 + 0.5, chOrFn);
      s.fillCircle(cx, cy, th / 2 + 0.5, chOrFn);
    };
    const chromeShade = (x, y) => dither(x, y, -(y - 24) / 48 + 0.85, ['S', 'L', 'H']);

    // Subtle recessed drop shadow under official crest
    drawTriangle(1, 2, 'N', 4.6);
    // Official silver-chrome inverted triangle
    drawTriangle(0, 0, chromeShade, 3.8);
    // Crisp top metallic specular line
    s.drawLine(23, 25, 73, 25, 'W', 1.2);

    // Symmetrical twin stylized Union Jack half-crests forming crisp negative-space 'T'
    const drawHalfCrests = (ox, oy, chOrFn) => {
      // Left half
      s.fillRect(29 + ox, 37 + oy, 15, 3, chOrFn);                  // top bar
      s.fillRect(41 + ox, 37 + oy, 3, 21, chOrFn);                  // vertical bar left of 'T' stem
      s.drawLine(41 + ox, 40 + oy, 33 + ox, 44 + oy, chOrFn, 2.2);  // clean diagonal ray
      // Right half (exact horizontal mirror across x = 48)
      s.fillRect(52 + ox, 37 + oy, 15, 3, chOrFn);
      s.fillRect(52 + ox, 37 + oy, 3, 21, chOrFn);
      s.drawLine(55 + ox, 40 + oy, 63 + ox, 44 + oy, chOrFn, 2.2);
    };
    drawHalfCrests(0, 0, chromeShade);
    // Clean white specular highlights along crest top bars
    s.fillRect(29, 37, 15, 1.2, 'W');
    s.fillRect(52, 37, 15, 1.2, 'W');

    // Subtle steel corner bevel glint
    s.drawArc(27, 27, 13, 188, 252, 'L', 1.4);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 3.5);
    return s.finalize();
  }

  /* 5. PHONE BATTERY COMPLICATION — Gunmetal Dial w/ Emerald Ring, Phone & Bolt */
  function buildPhoneBatteryComp() {
    const s = createSprite({
      N: '#0A1018', D: '#162230', M: '#253547', S: '#475B73', L: '#7D92AB',
      G: '#047857', E: '#10B981', B: '#34D399', Q: '#8FF7CD',
      C: CREAM, W: CREAM_HI, P: '#CBD5E1'
    });
    // Compact brushed-steel circular watch complication bezel
    s.fillCircle(48, 46, 34, (x, y) => {
      const lit = (-(x - 24) * 0.42 - (y - 20) * 0.58) / 56 + 0.78;
      return dither(x, y, lit, ['N', 'D', 'M', 'S']);
    });
    s.fillCircle(48, 46, 30, (x, y) => {
      const lit = (-(x - 28) * 0.30 - (y - 24) * 0.70) / 58 + 0.65;
      return dither(x, y, lit, ['N', 'D']);
    });
    // Recessed dark track ring
    s.drawArc(48, 46, 24, 0, 360, 'M', 5.4);

    // Active emerald-mint gauge arc (~78%, gap at upper-left matching reference)
    const arcShade = (x, y) => dither(x, y, -(y - 20) / 52 + 0.85, ['G', 'E', 'B', 'Q']);
    s.drawArc(48, 46, 24, -85, 200, arcShade, 5.4);
    // Crisp specular glint along top arc cap
    s.fillCircle(50, 22, 1.5, 'Q');

    // Subtle dark shadow behind mini smartphone
    s.fillRoundRect(40, 33, 18, 29, 3.6, 'N');
    // Crisp porcelain-white mini smartphone silhouette
    s.fillRoundRect(39, 31, 18, 30, 3.6, (x, y) => dither(x, y, -(y - 31) / 30 + 0.86, ['P', 'C', 'W']));
    // Dark recessed OLED phone screen
    s.fillRoundRect(42, 35, 12, 20, 1.5, 'N');
    // Tiny earpiece bar & bottom home dot
    s.fillRect(45, 32.5, 6, 1.4, 'S');
    s.fillCircle(48, 58, 1.2, 'S');

    // Bright glowing emerald lightning bolt inside phone screen
    const bolt = [[49.5, 37.5], [43.5, 46], [48, 46], [46, 53], [52.5, 44], [48, 44]];
    s.fillPoly(bolt, 'B');
    s.drawLine(49, 38.5, 45.2, 45, 'Q', 1.5);
    s.fillCircle(49.5, 44.8, 1.2, 'Q');

    // Watch bezel glass specular highlight arc
    s.drawArc(48, 46, 31, 198, 246, 'L', 1.6);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 26, 3.5);
    return s.finalize();
  }

  /* 6. SMART KALIMBA — Vibrant Turquoise Tile w/ Recessed Soundhole & 7 Tine Bars */
  function buildSmartKalimba() {
    const s = createSprite({
      D: '#054442', M: '#09736F', T: '#0EA5A4', B: '#2DD4BF', L: '#7BF0DE', H: '#D6FFF7',
      C: CREAM, W: CREAM_HI, S: CREAM_SH
    });
    fillBevelPlaque(
      s, 11, 11, 74, 71, 16,
      (x, y) => {
        const lit = (-(x - 16) * 0.28 - (y - 11) * 0.72) / 72 + 0.84;
        return dither(x, y, lit, ['D', 'M', 'T', 'B']);
      },
      'L', 'D'
    );
    // Subtle recessed circular acoustic soundhole behind the tines
    s.fillCircle(48, 54, 18, 'D');
    s.drawArc(48, 54, 18, 20, 160, 'T', 1.4);
    s.drawArc(48, 54, 17, 200, 340, 'M', 1.4);

    // 7 symmetric graduated kalimba tines (x-center around 48, step 8px)
    const tines = [
      { cx: 24, len: 24 },
      { cx: 32, len: 31 },
      { cx: 40, len: 38 },
      { cx: 48, len: 45 },
      { cx: 56, len: 38 },
      { cx: 64, len: 31 },
      { cx: 72, len: 24 }
    ];
    const tineShade = (x, y) => dither(x, y, -(y - 25) / 48 + 0.88, ['S', 'C', 'W']);

    // Cast shadows behind tines & bridge
    tines.forEach((t) => {
      s.fillRoundRect(t.cx - 1.5, 29, 5, t.len, 2.2, 'D');
    });
    s.fillRoundRect(19, 27, 60, 6, 3, 'D');

    // Crisp porcelain-white graduated tine bars
    tines.forEach((t) => {
      s.fillRoundRect(t.cx - 2.5, 27, 5, t.len, 2.2, tineShade);
      s.fillRect(t.cx - 1.5, 31, 1.5, t.len - 7, 'W');
    });

    // Horizontal bridge clamp bar holding the tines
    s.fillRoundRect(18, 24, 60, 6.2, 3.0, (x, y) => y < 26 ? 'W' : y < 29 ? 'C' : 'S');
    s.fillRect(22, 24.5, 52, 1.6, 'W');
    // Subtle dark groove separating bridge bottom from tines
    s.fillRect(20, 30, 56, 1.2, 'M');

    s.drawArc(27, 27, 13, 188, 252, 'H', 1.8);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 3.5);
    return s.finalize();
  }

  /* 7. WALLSTACK — Dark Charcoal Tile w/ Isometric Red, Silver & Charcoal Stacked Cards */
  function buildWallstack() {
    const s = createSprite({
      N: '#0A0A0D', D: '#1A1A20', G: '#34343D', S: '#6A7180',
      P: '#CBD5E1', L: '#E2E8F0', W: '#FFFFFF',
      B: '#7F1228', R: '#D91A42', E: '#F43F5E', H: '#FFA3B4'
    });
    fillBevelPlaque(
      s, 11, 11, 74, 71, 16,
      (x, y) => {
        const lit = (-(x - 16) * 0.25 - (y - 11) * 0.75) / 72 + 0.65;
        return dither(x, y, lit, ['N', 'D', 'G']);
      },
      'S', 'N'
    );
    // Subtle rose-crimson top glow cast by crown layer
    s.fillEllipse(48, 30, 26, 14, (x, y) => dither(x, y, 0.35 - Math.abs(y - 30) / 38, ['N', 'D']));

    // Helper: draw one isometric beveled diamond card with extruded sides
    const drawIsoCard = (cy, rx, ry, thick, topFn, sideLeftCh, sideRightCh, rimCh) => {
      // Soft contact shadow directly underneath
      s.fillPoly([[48, cy - ry + 5], [48 + rx - 2, cy + 5], [48, cy + ry + 5], [48 - rx + 2, cy + 5]], 'N');
      // Extruded left-front & right-front bevel faces
      s.fillPoly([[48 - rx, cy], [48, cy + ry], [48, cy + ry + thick], [48 - rx, cy + thick]], sideLeftCh);
      s.fillPoly([[48 + rx, cy], [48, cy + ry], [48, cy + ry + thick], [48 + rx, cy + thick]], sideRightCh);
      // Top diamond surface
      s.fillPoly([[48, cy - ry], [48 + rx, cy], [48, cy + ry], [48 - rx, cy]], topFn);
      // Crisp upper leading bevel highlight
      s.drawLine(48 - rx + 2, cy, 48, cy - ry + 1, rimCh, 1.4);
      s.drawLine(48, cy - ry + 1, 48 + rx - 2, cy, rimCh, 1.4);
      // Sharp front apex divider
      s.fillRect(47.5, cy + ry, 1.5, thick, rimCh);
    };

    // Bottom layer — Charcoal-Slate (crisp rim so all 3 stacked cards pop clearly!)
    drawIsoCard(
      59, 26, 13, 4.0,
      (x, y) => dither(x, y, (-(x - 32) * 0.35 - (y - 46) * 0.65) / 36 + 0.72, ['D', 'G', 'S']),
      'G', 'D', 'S'
    );
    // Crisp lower outer edge highlight on bottom obsidian card
    s.drawLine(48 - 25, 59, 48, 59 + 13, 'S', 1.2);
    s.drawLine(48, 59 + 13, 48 + 25, 59, 'G', 1.2);
    // Middle layer — Brushed Silver-Pearl
    drawIsoCard(
      46, 26, 13, 4.0,
      (x, y) => dither(x, y, (-(x - 32) * 0.35 - (y - 33) * 0.65) / 36 + 0.78, ['S', 'P', 'L', 'W']),
      'S', 'G', 'W'
    );
    // Top crown layer — Luminous Crimson-Rose
    drawIsoCard(
      33, 26, 13, 4.0,
      (x, y) => dither(x, y, (-(x - 32) * 0.35 - (y - 20) * 0.65) / 36 + 0.80, ['B', 'R', 'E', 'H']),
      'B', 'B', 'H'
    );

    s.drawArc(27, 27, 13, 188, 252, 'S', 1.4);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 3.5);
    return s.finalize();
  }

  /* 8. VERA ICON PACK — Dark Slate Sapphire Tile w/ Glowing Cyan-to-Blue Folded "V" */
  function buildVeraIconpack() {
    const s = createSprite({
      N: '#070E1C', D: '#0E1C36', M: '#1A2E52',
      I: '#1D4ED8', B: '#3B82F6', S: '#38BDF8',
      T: '#06B6D4', C: '#22D3EE', L: '#99F6E4', H: '#E6FFFA'
    });
    fillBevelPlaque(
      s, 11, 11, 74, 71, 16,
      (x, y) => {
        const lit = (-(x - 16) * 0.28 - (y - 11) * 0.72) / 72 + 0.70;
        return dither(x, y, lit, ['N', 'D', 'M']);
      },
      'S', 'N'
    );
    // Faint plasma glow behind V mark
    s.fillCircle(48, 49, 22, (x, y) => {
      const dist = Math.sqrt((x - 48) ** 2 + (y - 49) ** 2);
      return dither(x, y, 0.55 - dist / 30, ['N', 'D', 'M']);
    });

    // Right ascending cobalt-to-sky blue arm
    const rightArm = (x, y) => dither(x, y, (-(y - 24) * 0.78 + (x - 44) * 0.22) / 48 + 0.72, ['I', 'B', 'S']);
    s.drawLine(45, 65, 70, 27, rightArm, 11.5);
    s.drawLine(58, 47, 67, 32, 'S', 2.2);

    // Subtle overlap fold shadow at V apex
    s.drawLine(42, 54, 51, 66, 'N', 12.5);

    // Left descending luminous cyan-mint arm overlapping crisply in front
    const leftArm = (x, y) => dither(x, y, (-(y - 24) * 0.78 - (x - 24) * 0.22) / 48 + 0.85, ['T', 'C', 'L']);
    s.drawLine(26, 27, 49, 65, leftArm, 11.5);
    // Crisp white-mint specular highlight line along left arm spine
    s.drawLine(29, 31, 45, 58, 'H', 2.0);
    s.fillCircle(26, 26, 2.0, 'H');

    // Tiny subtle icon-pack shimmer sparkles
    s.fillRect(68, 56, 2, 2, 'C');
    s.fillRect(23, 52, 2, 2, 'L');

    s.drawArc(27, 27, 13, 188, 252, 'C', 1.6);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 3.5);
    return s.finalize();
  }

  /* 9. GAME CENTER — Fiery Orange-Red Arcade Tile w/ Cream Retro Controller */
  function buildGameCenter() {
    const s = createSprite({
      D: '#9A1F0A', R: '#DC2626', O: '#F95716', A: '#FB923C', Y: '#FDE047',
      C: CREAM, W: CREAM_HI, S: CREAM_SH
    });
    fillBevelPlaque(
      s, 11, 11, 74, 71, 16,
      (x, y) => {
        const lit = (-(x - 14) * 0.28 - (y - 11) * 0.72) / 72 + 0.86;
        return dither(x, y, lit, ['D', 'R', 'O', 'A']);
      },
      'Y', 'D'
    );

    // Helper for chunky ergonomic retro controller silhouette
    const drawPad = (ox, oy, chOrFn) => {
      // Main rounded upper body
      s.fillRoundRect(23 + ox, 31 + oy, 50, 23, 11, chOrFn);
      // Chunky left & right ergonomic palm grips curving down
      s.fillCircle(28 + ox, 54 + oy, 8.8, chOrFn);
      s.fillCircle(68 + ox, 54 + oy, 8.8, chOrFn);
      s.fillPoly([[20 + ox, 45 + oy], [37 + ox, 48 + oy], [36 + ox, 56 + oy], [20 + ox, 54 + oy]], chOrFn);
      s.fillPoly([[76 + ox, 45 + oy], [59 + ox, 48 + oy], [60 + ox, 56 + oy], [76 + ox, 54 + oy]], chOrFn);
      // Flat lower bridge connecting grips cleanly
      s.fillRect(32 + ox, 47 + oy, 32, 7, chOrFn);
    };

    drawPad(1, 2.5, 'D');
    drawPad(0, 0, (x, y) => dither(x, y, -(y - 31) / 34 + 0.88, ['S', 'C', 'W']));
    // Clean upper shoulder highlight
    s.fillRect(31, 31.5, 34, 2, 'W');

    // Recessed orange D-Pad cross on left
    s.fillRect(31, 37, 4, 12, 'O');
    s.fillRect(27, 41, 12, 4, 'O');
    s.fillRect(31, 37, 4, 2, 'R');

    // Twin small horizontal start/select pills in center
    s.fillRoundRect(42, 42, 5, 2.6, 1.2, 'A');
    s.fillRoundRect(49, 42, 5, 2.6, 1.2, 'A');

    // Diamond action button cluster on right (red/orange jewel accents)
    s.fillCircle(62, 38.5, 2.3, 'R');
    s.fillCircle(62, 47.5, 2.3, 'O');
    s.fillCircle(57.5, 43, 2.3, 'A');
    s.fillCircle(66.5, 43, 2.3, 'R');

    s.drawArc(27, 27, 13, 188, 252, 'W', 1.8);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 3.5);
    return s.finalize();
  }

  /* 10. MASTER DUEL — Deep Indigo-Violet Arcane Tile w/ Ornate Gold Duel Card */
  function buildMasterDuel() {
    const s = createSprite({
      N: '#0F0824', D: '#1E1148', P: '#3B1E80', V: '#6D28D9', L: '#A78BFA',
      R: BRASS_SH, G: BRASS, Q: BRASS_HI, Y: '#FEF08A', W: CREAM_HI
    });
    fillBevelPlaque(
      s, 11, 11, 74, 71, 16,
      (x, y) => {
        const lit = (-(x - 16) * 0.25 - (y - 11) * 0.75) / 72 + 0.80;
        return dither(x, y, lit, ['N', 'D', 'P', 'V']);
      },
      'L', 'N'
    );
    // Subtle arcane compass ring watermark
    s.drawArc(48, 46, 28, 0, 360, 'V', 1.2);
    // Tilted muted violet secondary card corner peeking behind
    s.fillPoly([[26, 34], [55, 22], [68, 56], [39, 68]], 'P');

    // Primary card shadow
    s.fillRoundRect(32, 23, 34, 49, 4.5, 'N');
    // Ornate golden Duel card frame
    s.fillRoundRect(30, 20, 36, 51, 4.5, (x, y) => {
      const lit = (-(x - 30) * 0.35 - (y - 20) * 0.65) / 48 + 0.85;
      return dither(x, y, lit, ['R', 'G', 'Q', 'Y']);
    });
    // Deep midnight-indigo card face
    s.fillRoundRect(34, 24, 28, 43, 2.5, (x, y) => dither(x, y, -(y - 24) / 44 + 0.55, ['N', 'D']));

    // Top golden bail ring
    s.drawArc(48, 30.5, 3.3, 0, 360, 'Q', 1.8);

    // Inverted Millennium pyramid triangle in gold
    s.fillPoly([[38, 37], [58, 37], [48, 57]], (x, y) => dither(x, y, -(y - 37) / 22 + 0.86, ['G', 'Q', 'Y']));
    s.fillPoly([[41.5, 39.5], [54.5, 39.5], [48, 52.5]], 'D');

    // Stylized glowing golden eye inside pyramid
    s.fillEllipse(48, 44.5, 5.2, 2.8, 'Y');
    s.fillEllipse(48, 44.5, 4.2, 2.0, 'Q');
    s.fillCircle(48, 44.5, 1.8, 'D');

    // Crisp bottom 4-point star spark on card (integer aligned)
    s.fillRect(47, 58, 2, 6, 'Y');
    s.fillRect(45, 60, 6, 2, 'Y');
    s.fillRect(47, 60, 2, 2, 'W');

    // Flanking arcane gold sparkles
    const drawSpark = (cx, cy, ch) => {
      s.fillRect(cx - 1, cy - 3, 2, 6, ch);
      s.fillRect(cx - 3, cy - 1, 6, 2, ch);
      s.fillRect(cx - 1, cy - 1, 2, 2, 'W');
    };
    drawSpark(21, 35, 'Y');
    drawSpark(74, 57, 'Q');

    s.drawArc(27, 27, 13, 188, 252, 'L', 1.6);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 3.5);
    return s.finalize();
  }

  /* 11. STUMBLE GUYS — Sky-Blue Tile w/ Crowned Cheerful White Bean Character */
  function buildStumbleGuys() {
    const s = createSprite({
      D: '#035991', M: '#0284C7', B: '#38BDF8', L: '#91DCFF',
      A: '#FDBA74', P: '#FED7AA', F: '#FFE6C9',
      E: '#1E293B',
      R: '#D97706', G: '#FACC15', Q: '#FEF08A', T: '#EF4444',
      C: CREAM, W: CREAM_HI, S: '#CBD5E1'
    });
    fillBevelPlaque(
      s, 11, 11, 74, 71, 16,
      (x, y) => {
        const lit = (-(x - 16) * 0.25 - (y - 11) * 0.75) / 72 + 0.85;
        return dither(x, y, lit, ['D', 'M', 'B', 'L']);
      },
      'L', 'D'
    );
    // Warm sunlit bounce glow clipped strictly inside plaque lower-right corner
    for (let y = 52; y <= 80; y++) {
      for (let x = 56; x <= 83; x++) {
        if (s.get(x, y) === '.') continue;
        const dist = Math.sqrt((x - 72) ** 2 + (y - 68) ** 2);
        if (dist <= 16) {
          s.set(x, y, dither(x, y, 0.55 - dist / 24, ['D', 'M', 'B']));
        }
      }
    }

    // Chubby white bean bust shadow
    s.fillEllipse(49, 63, 21, 19, 'D');
    // Chubby sculpted porcelain-white bean bust (flat base at y=74)
    const beanShade = (x, y) => dither(x, y, (-(x - 36) * 0.25 - (y - 42) * 0.75) / 36 + 0.88, ['S', 'C', 'W']);
    s.fillEllipse(48, 59, 20, 17, beanShade);
    s.fillPoly([[28, 58], [68, 58], [69, 75], [27, 75]], beanShade);
    // Clean bottom bevel edge
    s.fillRect(28, 73, 40, 2, 'S');

    // Warm peach oval faceplate
    s.fillEllipse(48, 59, 13.5, 10.5, 'A');
    s.fillEllipse(48, 58.2, 12.2, 9.2, (x, y) => dither(x, y, -(y - 49) / 18 + 0.82, ['P', 'F']));

    // Expressive tall dark eyes + crisp white catchlights
    s.fillEllipse(42.5, 56.5, 2.3, 3.6, 'E');
    s.fillEllipse(53.5, 56.5, 2.3, 3.6, 'E');
    s.fillRect(41, 54, 1.5, 2, 'W');
    s.fillRect(52, 54, 1.5, 2, 'W');

    // Cheerful curved smile (clean single warm-espresso arc)
    s.drawArc(48, 59.5, 4.6, 28, 152, 'E', 1.8);

    // Chunky golden 3-point victory crown perched playfully atop head
    const crownShade = (x, y) => dither(x, y, -(y - 24) / 20 + 0.84, ['R', 'G', 'Q']);
    s.fillPoly([[33, 43], [35, 29], [43, 36], [48, 25], [53, 36], [61, 29], [63, 43]], crownShade);
    // Bottom band highlight
    s.fillRect(35, 40, 26, 2, 'Q');
    // Left & right golden tip orbs
    s.fillCircle(34.5, 28, 2.8, 'Q');
    s.fillCircle(61.5, 28, 2.8, 'Q');
    // Center vivid ruby-red victory gem on middle spike
    s.fillCircle(48, 24, 3.4, 'Q');
    s.fillCircle(48, 24, 2.4, 'T');
    s.fillRect(47, 23, 1.2, 1.2, 'W');

    s.drawArc(27, 27, 13, 188, 252, 'W', 1.8);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 3.5);
    return s.finalize();
  }

  /* 12. SUGAR AND SPICE — Pastel Pink Blush Tile w/ Cute Bear Face & Rose Bow */
  function buildSugarAndSpice() {
    const s = createSprite({
      D: '#C27E93', P: '#F4A8C2', M: '#FBCFE8', L: '#FFEBF4',
      E: '#3B2322', N: '#5A3331',
      B: '#E11D48', R: '#F43F5E', A: '#FB7185',
      C: '#FFF8F4', W: '#FFFFFF', S: '#EAD2D6'
    });
    fillBevelPlaque(
      s, 11, 11, 74, 71, 16,
      (x, y) => {
        const lit = (-(x - 16) * 0.25 - (y - 11) * 0.75) / 72 + 0.85;
        return dither(x, y, lit, ['P', 'M', 'L']);
      },
      'W', 'D'
    );
    // Soft shadow under bear head
    s.fillEllipse(49, 55, 24, 19, 'P');
    s.fillCircle(31, 37, 9.5, 'P');
    s.fillCircle(67, 37, 9.5, 'P');

    // Cute round white bear ears with soft rose outer rim & pastel pink inner ovals
    const drawEar = (cx, cy) => {
      s.fillCircle(cx, cy, 9.6, 'D');
      s.fillCircle(cx, cy, 8.2, (x, y) => dither(x, y, -(y - cy + 8) / 16 + 0.85, ['S', 'C', 'W']));
      s.fillCircle(cx, cy + 0.5, 4.8, 'M');
      s.fillCircle(cx - 0.5, cy, 3.2, 'P');
    };
    drawEar(30, 35);
    drawEar(66, 35);

    // Plump round white bear face with gentle rose-tinted rim contour
    s.fillEllipse(48, 53, 24.5, 20.5, 'D');
    s.fillEllipse(48, 53, 23, 19, (x, y) => {
      const lit = (-(x - 36) * 0.20 - (y - 38) * 0.80) / 40 + 0.88;
      return dither(x, y, lit, ['S', 'C', 'W']);
    });

    // Rosy pastel-pink blush cheeks
    s.fillEllipse(35, 57, 5.2, 3.2, 'M');
    s.fillEllipse(35, 57, 3.6, 2.2, 'P');
    s.fillEllipse(61, 57, 5.2, 3.2, 'M');
    s.fillEllipse(61, 57, 3.6, 2.2, 'P');

    // Glossy dark-espresso eyes with crisp bright catchlights
    s.fillCircle(39.5, 50, 3.1, 'E');
    s.fillCircle(56.5, 50, 3.1, 'E');
    s.fillRect(38, 48, 1.8, 1.8, 'W');
    s.fillRect(55, 48, 1.8, 1.8, 'W');

    // Tiny button nose & adorable 'w' smile
    s.fillEllipse(48, 54, 2.6, 1.8, 'N');
    s.drawArc(45.2, 56, 2.8, 15, 165, 'N', 1.5);
    s.drawArc(50.8, 56, 2.8, 15, 165, 'N', 1.5);

    // Charming tilted coral-rose ribbon bow perched cleanly on upper-left ear
    s.fillPoly([[35, 29], [25, 25], [27, 33]], (x, y) => dither(x, y, -(y - 25) / 10 + 0.78, ['B', 'R', 'A']));
    s.fillPoly([[35, 29], [44, 23], [44, 31]], (x, y) => dither(x, y, -(y - 23) / 10 + 0.78, ['B', 'R', 'A']));
    s.fillCircle(35, 28, 2.7, 'R');
    s.fillRect(34, 26.5, 1.4, 1.4, 'W');

    s.drawArc(27, 27, 13, 188, 252, 'W', 1.6);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 3.5);
    return s.finalize();
  }

  /* 13. XCOM 2 — Tactical Slate-Cyan Armor Plate w/ Visor Chevron & "X2" Emblem */
  function buildXcom2() {
    const s = createSprite({
      N: '#070E12', D: '#112129', M: '#1E343E', G: '#475569',
      S: '#94A3B8', L: '#CBD5E1', W: '#FFFFFF',
      T: '#0891B2', C: '#22D3EE', Q: '#A5F3FC'
    });
    fillBevelPlaque(
      s, 11, 11, 74, 71, 16,
      (x, y) => {
        const lit = (-(x - 16) * 0.28 - (y - 11) * 0.72) / 72 + 0.72;
        return dither(x, y, lit, ['N', 'D', 'M']);
      },
      'G', 'N'
    );
    // Subtle tactical targeting corner brackets inside armor plate
    const drawBracket = (x, y, dx, dy) => {
      s.fillRect(x, y, dx * 7, 2, 'G');
      s.fillRect(x, y, 2, dy * 7, 'G');
    };
    drawBracket(19, 19, 1, 1);
    drawBracket(75, 19, -1, 1);
    drawBracket(19, 73, 1, -1);
    drawBracket(75, 73, -1, -1);

    // Glowing plasma-cyan alien visor chevron V-slash beneath "X2"
    s.fillPoly([[21, 57], [48, 70], [75, 57], [75, 61], [48, 74], [21, 61]], 'T');
    s.drawLine(22, 58, 48, 71, 'C', 2.4);
    s.drawLine(48, 71, 74, 58, 'C', 2.4);
    s.fillCircle(48, 71, 1.6, 'Q');

    // Drop shadows for bold "X2" mark
    const drawX = (ox, oy, chOrFn) => {
      s.drawLine(22 + ox, 28 + oy, 42 + ox, 56 + oy, chOrFn, 6.2);
      s.drawLine(42 + ox, 28 + oy, 22 + ox, 56 + oy, chOrFn, 6.2);
      // Clean flush military flat top/bottom edges
      s.fillRect(20 + ox, 27 + oy, 7, 3, chOrFn);
      s.fillRect(37 + ox, 27 + oy, 7, 3, chOrFn);
      s.fillRect(20 + ox, 55 + oy, 7, 3, chOrFn);
      s.fillRect(37 + ox, 55 + oy, 7, 3, chOrFn);
    };
    const draw2 = (ox, oy, chOrFn) => {
      // Chamfered military stencil '2' (x: 52..74, y: 27..58)
      s.fillRect(55 + ox, 27 + oy, 16, 6, chOrFn);   // top bar
      s.fillRect(68 + ox, 30 + oy, 6, 12, chOrFn);   // upper-right leg
      s.fillRect(55 + ox, 40 + oy, 16, 6, chOrFn);   // mid bar
      s.fillRect(52 + ox, 43 + oy, 6, 12, chOrFn);   // lower-left leg
      s.fillRect(52 + ox, 52 + oy, 22, 6, chOrFn);   // base bar
      // Subtle angled bevel fills matching chamfered corners
      s.fillRect(52 + ox, 30 + oy, 5, 4, chOrFn);
    };

    drawX(1.5, 2.5, 'N');
    draw2(1.5, 2.5, 'N');

    // Brushed silver-titanium 'X'
    drawX(0, 0, (x, y) => dither(x, y, -(y - 27) / 31 + 0.86, ['G', 'S', 'L', 'W']));
    s.fillRect(20, 27, 7, 2, 'W');
    s.fillRect(37, 27, 7, 2, 'W');

    // Glowing plasma-cyan stencil '2'
    draw2(0, 0, (x, y) => dither(x, y, -(y - 27) / 31 + 0.86, ['T', 'C', 'Q']));
    s.fillRect(56, 27, 14, 2, 'W');

    s.drawArc(27, 27, 13, 188, 252, 'C', 1.4);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 3.5);
    return s.finalize();
  }

  const SPECS = [
    { id: 'bebird',             name: 'Bebird',                     build: buildBebird },
    { id: 'imaging_edge',       name: 'Imaging Edge Mobile',        build: buildImagingEdge },
    { id: 'tplink_tether',      name: 'Tether',                     build: buildTplinkTether },
    { id: 'triumph_india',      name: 'Triumph India',              build: buildTriumphIndia },
    { id: 'phone_battery_comp', name: 'Phone Battery Complication', build: buildPhoneBatteryComp },
    { id: 'smart_kalimba',      name: 'Smart Kalimba',              build: buildSmartKalimba },
    { id: 'wallstack',          name: 'WallStack',                  build: buildWallstack },
    { id: 'vera_iconpack',      name: 'Vera',                       build: buildVeraIconpack },
    { id: 'game_center',        name: 'Game Center',                build: buildGameCenter },
    { id: 'master_duel',        name: 'Master Duel',                build: buildMasterDuel },
    { id: 'stumble_guys',       name: 'Stumble Guys',               build: buildStumbleGuys },
    { id: 'sugar_and_spice',    name: 'Sugar and Spice',            build: buildSugarAndSpice },
    { id: 'xcom_2',             name: 'XCOM 2',                     build: buildXcom2 }
  ];

  root.PIXEL_CITY_DRAWER_TOOLS_GAMES = SPECS.map((s) =>
    Object.assign({ id: s.id, name: s.name, size: L.S }, s.build())
  );
})(typeof window !== 'undefined' ? window : globalThis);
