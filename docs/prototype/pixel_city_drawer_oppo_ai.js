/* ============================================================================
 * Obsidian Launcher — Theme #2: Nocturne 8-Bit
 * App Drawer Batch: Oppo AI, Ecosystem & SIM (14 Bespoke 96×96 Pixel Icons)
 * Uses window.PixelSpriteLib. Exposes window.PIXEL_CITY_DRAWER_OPPO_AI.
 * ============================================================================ */
(function (root) {
  'use strict';

  const L = root.PixelSpriteLib;
  if (!L) throw new Error('Load pixel_city_sprite_lib.js before pixel_city_drawer_oppo_ai.js');
  const { CREAM_HI, CREAM, CREAM_SH, BRASS_HI, BRASS, BRASS_SH, dither, createSprite } = L;

  // Helper: draw subtle diegetic beveled plaque tile (bounds x=12..83, y=11..82)
  function drawBevelTile(s, fillFn, rimHi, rimMid, rimLo, bevelOpts) {
    const o = bevelOpts || {};
    s.fillRoundRect(12, 11, 72, 72, 17, fillFn);
    // Subtle top bevel & bottom thickness lip clipped cleanly inside rounded corners
    for (let x = 29; x <= 66; x++) {
      if (rimHi) s.set(x, 12, rimHi);
      if (rimMid) s.set(x, 13, rimMid);
      if (rimLo) {
        s.set(x, 81, rimLo);
      }
    }
    if (!o.noCornerGlint && rimHi) {
      s.fillRect(18, 18, 2, 2, rimHi);
      s.set(20, 17, rimHi);
      s.set(17, 20, rimHi);
    }
    if (o.innerFrame) {
      s.drawArc(29, 28, 15.5, 180, 270, o.innerFrame, 1.3);
      s.drawArc(66, 65, 15.5, 0, 90, o.innerShadow || rimLo, 1.3);
    }
  }

  // Helper: plump-to-sharp concave 4-point AI sparkle star (exact Bezier-like curve)
  function fillSparkle4(s, cx, cy, rOuter, rWaist, chOrFn) {
    const isFn = typeof chOrFn === 'function';
    const x0 = Math.floor(cx - rOuter), x1 = Math.ceil(cx + rOuter);
    const y0 = Math.floor(cy - rOuter), y1 = Math.ceil(cy + rOuter);
    const ratio = Math.max(0.18, Math.min(0.55, rWaist / rOuter));
    const p = Math.log(0.5) / Math.log(ratio * 0.7071);
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const dx = Math.abs(x - cx) / rOuter;
        const dy = Math.abs(y - cy) / rOuter;
        if (dx > 1 || dy > 1) continue;
        if (Math.pow(dx, p) + Math.pow(dy, p) <= 1.0) {
          const c = isFn ? chOrFn(x, y) : chOrFn;
          if (c && c !== '.') s.set(x, y, c);
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
   * 1. Airtel Alert (SIM Toolkit) — airtel_alert_stk
   * Dark charcoal-slate beveled plaque framing a crisp clipped-corner cream
   * SIM card with a rich 6-pad golden-brass contact chip.
   * ------------------------------------------------------------------------ */
  function buildAirtelAlertStk() {
    const s = createSprite({
      D: '#151821', M: '#252A36', B: '#3A4152', L: '#576075', H: '#828DA6',
      C: CREAM, W: CREAM_HI, S: CREAM_SH, T: '#B5A88F',
      G: BRASS, Q: BRASS_HI, R: BRASS_SH, Y: '#F5B82E', O: '#C97B12', E: '#FFF0B3'
    });

    drawBevelTile(
      s,
      (x, y) => {
        const lit = (-(x - 12) * 0.30 - (y - 11) * 0.70) / 80 + 0.74;
        if (y > 75) return dither(x, y, lit * 0.45, ['D', 'M']);
        return dither(x, y, lit, ['D', 'M', 'B', 'L']);
      },
      'H', 'L', 'D', { innerFrame: 'B', innerShadow: 'D' }
    );

    // Subtle SIM card drop shadow (rounded + chamfered top-right)
    const fillSimShape = (ox, oy, chOrFn) => {
      const isFn = typeof chOrFn === 'function';
      const x0 = 29 + ox, y0 = 19 + oy, x1 = 67 + ox, y1 = 73 + oy, r = 4;
      for (let py = y0; py <= y1; py++) {
        for (let px = x0; px <= x1; px++) {
          // Top-right 45-degree chamfer cut
          if ((px - x0) + (y1 - py) > (x1 - x0) + (y1 - y0) - 11) continue;
          let dx = 0, dy = 0;
          if (px < x0 + r) dx = x0 + r - px;
          else if (px > x1 - r) dx = px - (x1 - r);
          if (py < y0 + r) dy = y0 + r - py;
          else if (py > y1 - r) dy = py - (y1 - r);
          if (dx * dx + dy * dy <= r * r + 0.45) {
            const c = isFn ? chOrFn(px, py) : chOrFn;
            if (c && c !== '.') s.set(px, py, c);
          }
        }
      }
    };
    fillSimShape(2, 3, 'D');

    // Cream chamfered SIM card body with clean rounded corners
    const simShade = (x, y) => {
      const lit = (-(x - 28) * 0.35 - (y - 19) * 0.65) / 62 + 0.88;
      return dither(x, y, lit, ['T', 'S', 'C', 'W']);
    };
    fillSimShape(0, 0, simShade);
    // Crisp top-left highlight & bottom-right bevel on SIM card
    for (let x = 33; x <= 55; x++) s.set(x, 20, 'W');
    for (let y = 23; y <= 69; y++) s.set(30, y, 'W');
    for (let x = 33; x <= 63; x++) s.set(x, 72, 'T');

    // Recessed gold chip pocket shadow
    s.fillRoundRect(35, 41, 26, 23, 4, 'R');
    // Rich golden-brass chip base
    s.fillRoundRect(36, 42, 24, 21, 3.5, (x, y) => {
      const lit = (-(x - 36) * 0.45 - (y - 42) * 0.55) / 34 + 0.84;
      return dither(x, y, lit, ['O', 'G', 'Y', 'Q', 'E']);
    });
    // Crisp ivory-cream 3×2 contact grid dividers
    s.fillRect(43, 42, 2, 21, 'C');
    s.fillRect(51, 42, 2, 21, 'C');
    s.fillRect(36, 52, 24, 2, 'C');
    // Subtle top specular glint on top chip pads
    s.fillRect(37, 43, 5, 1, 'E');
    s.fillRect(46, 43, 4, 1, 'E');
    s.fillRect(54, 43, 5, 1, 'E');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 87, 27, 2.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 2. AI Studio — ai_studio
   * Electric indigo-violet to magenta-pink crystal plaque housing dual
   * interlocking cream orbital loops, 4-point sparkle star & pearl dot.
   * ------------------------------------------------------------------------ */
  function buildAiStudio() {
    const s = createSprite({
      I: '#2B2F9E', U: '#4F46E5', V: '#7C3AED', P: '#B82ED1', M: '#EC4899', F: '#F98BC4',
      A: '#6F7CFF', C: CREAM, W: CREAM_HI, S: '#E8D6F7', D: '#3E1B73', L: '#FCD6EA'
    });

    drawBevelTile(
      s,
      (x, y) => {
        const t = ((x - 12) * 0.56 + (y - 11) * 0.44) / 72;
        return dither(x, y, t, ['I', 'U', 'V', 'P', 'M', 'F']);
      },
      'A', 'U', 'D', { innerFrame: 'A', innerShadow: 'D' }
    );

    // Helper: draw rotated tilted ellipse loop
    const drawOrbit = (cx, cy, rx, ry, deg, thick, chOrFn) => {
      const rad = (deg * Math.PI) / 180;
      const cs = Math.cos(rad), sn = Math.sin(rad);
      const isFn = typeof chOrFn === 'function';
      const steps = 110;
      for (let i = 0; i < steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const lx = Math.cos(a) * rx;
        const ly = Math.sin(a) * ry;
        const px = cx + lx * cs - ly * sn;
        const py = cy + lx * sn + ly * cs;
        const c = isFn ? chOrFn(px, py, i / steps) : chOrFn;
        s.fillCircle(px, py, thick, c);
      }
    };

    // Deep violet drop shadows under orbital ribbons
    drawOrbit(49.5, 51, 24, 9.5, -36, 3.8, 'D');
    drawOrbit(49.5, 51, 24, 9.5, 36, 3.8, 'D');

    // Back tilted orbital ribbon (bottom-left to top-right, pale lavender-pink tint)
    drawOrbit(48, 49, 24, 9.5, -36, 3.4, (x, y) =>
      dither(x, y, (x - 24) / 50, ['S', 'C', 'L'])
    );
    // Front tilted orbital ribbon (top-left to bottom-right, luminous cream)
    drawOrbit(48, 49, 24, 9.5, 36, 3.4, (x, y) =>
      dither(x, y, (-(y - 25)) / 50 + 0.62, ['S', 'C', 'W'])
    );

    // Glowing plump-tipped 4-point AI sparkle star at upper-left intersection
    fillSparkle4(s, 36, 31, 13, 5.4, 'D');
    fillSparkle4(s, 35, 30, 12.5, 5.0, (x, y) => (x <= 35 && y <= 30) ? 'W' : 'C');

    // Crisp pearl orb resting on the lower-right orbital loop
    s.fillCircle(61.5, 65.5, 4.0, 'D');
    s.fillCircle(60.5, 64.5, 3.6, 'W');
    s.set(59, 63, 'C');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 87, 27, 2.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 3. Mind Pilot — mind_pilot
   * Moonlit pearl-cream tile framing a vibrant cyan-blue-violet-emerald-coral
   * interwoven circular twisted ribbon ring.
   * ------------------------------------------------------------------------ */
  function buildMindPilot() {
    const s = createSprite({
      W: CREAM_HI, C: CREAM, P: '#EEF1FA', B: '#CFD7E8', S: '#A9B6D1',
      Q: '#38D6FF', U: '#0099F7', R: '#2B56E8', I: '#6E35E0',
      M: '#E32B7F', O: '#F59E0B', G: '#10B981', L: '#8EEBFF', D: '#22284A'
    });

    drawBevelTile(
      s,
      (x, y) => {
        const lit = (-(x - 12) * 0.35 - (y - 11) * 0.65) / 86 + 0.88;
        return dither(x, y, lit, ['B', 'P', 'W']);
      },
      'W', 'W', 'S', { innerFrame: 'W', innerShadow: 'B' }
    );

    // Subtle soft shadow beneath the interwoven ring
    s.drawArc(49, 49, 21.5, 0, 360, 'B', 7.2);

    // Interlocking colorful rotated rounded-square loops matching mind_pilot.webp
    const drawRotLoop = (deg, colFn, thick) => {
      const rad = (deg * Math.PI) / 180;
      const cs = Math.cos(rad), sn = Math.sin(rad);
      const half = 17.5, cr = 7.5;
      for (let i = 0; i < 160; i++) {
        const a = (i / 160) * Math.PI * 2;
        const ca = Math.cos(a), sa = Math.sin(a);
        // Superellipse rounded square (n=3.6)
        const rx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.56) * half;
        const ry = Math.sign(sa) * Math.pow(Math.abs(sa), 0.56) * half;
        const px = 48 + rx * cs - ry * sn;
        const py = 47 + rx * sn + ry * cs;
        const col = typeof colFn === 'function' ? colFn(px, py, i / 160) : colFn;
        s.fillCircle(px, py, thick, col);
      }
    };

    // Back warm coral-magenta-orange loop (0°)
    drawRotLoop(0, (x, y, t) => t < 0.25 ? 'M' : t < 0.5 ? 'I' : t < 0.75 ? 'O' : 'M', 2.8);
    // Middle emerald-teal loop (30°)
    drawRotLoop(30, (x, y, t) => t < 0.35 ? 'G' : t < 0.65 ? 'Q' : 'G', 2.8);
    // Front electric cyan-blue-violet loop (60°)
    drawRotLoop(60, (x, y, t) => t < 0.33 ? 'R' : t < 0.66 ? 'I' : 'Q', 3.0);

    // Clean bright specular crest arcs on upper-right & lower-left ribbons
    s.drawArc(48, 47, 19.6, 255, 320, 'L', 1.2);
    s.drawArc(48, 47, 19.6, 118, 160, 'L', 1.2);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 87, 27, 2.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 4. Mind Space — mind_space
   * Pearl-cream tile framing a rainbow-spectrum stylized human head profile
   * outline with a cyan-emerald 4-point AI sparkle nestled at the forehead.
   * ------------------------------------------------------------------------ */
  function buildMindSpace() {
    const s = createSprite({
      W: CREAM_HI, P: '#EFF5F4', B: '#CCD8DE', S: '#A3B6BF',
      Y: '#FACC15', O: '#FB923C', R: '#F43F5E', G: '#10B981',
      Q: '#06B6D4', U: '#2563EB', I: '#4F46E5', L: '#7FF2FF', D: '#1E293B'
    });

    drawBevelTile(
      s,
      (x, y) => {
        const lit = (-(x - 12) * 0.35 - (y - 11) * 0.65) / 86 + 0.88;
        return dither(x, y, lit, ['B', 'P', 'W']);
      },
      'W', 'W', 'S', { innerFrame: 'W', innerShadow: 'B' }
    );

    // Subtle backing shadow behind head profile
    const drawHead = (ox, oy, colorFn) => {
      // Sweeping cranium arc from lower-left back of head up over crown to forehead
      for (let i = 0; i <= 75; i++) {
        const deg = 110 + (i / 75) * 196; // 110 -> 306 degrees
        const a = (deg * Math.PI) / 180;
        const px = 47 + Math.cos(a) * 19.5 + ox;
        const py = 44 + Math.sin(a) * 19.5 + oy;
        s.fillCircle(px, py, 3.6, colorFn(0.14 + (i / 75) * 0.62));
      }
      // Neck stem descending cleanly from the bottom-left end of the arc
      const neckStartY = Math.round(44 + Math.sin((110 * Math.PI) / 180) * 19.5);
      for (let y = neckStartY; y <= 69; y++) {
        s.fillCircle(40.5 + ox, y + oy, 3.6, colorFn(0.06));
      }
      // Nose & lips/chin sculpted blue curve on right side
      const facePts = [
        [63, 41], [67, 46], [68, 50], [64, 52],
        [65, 56], [61, 61], [54, 62], [49, 63]
      ];
      for (let i = 0; i < facePts.length - 1; i++) {
        const [x0, y0] = facePts[i], [x1, y1] = facePts[i + 1];
        for (let k = 0; k <= 10; k++) {
          const u = k / 10;
          const px = x0 + (x1 - x0) * u + ox;
          const py = y0 + (y1 - y0) * u + oy;
          s.fillCircle(px, py, 3.6, colorFn(0.80 + ((i + u) / facePts.length) * 0.20));
        }
      }
    };

    drawHead(1.5, 2.0, () => 'B');
    drawHead(0, 0, (t) => {
      if (t < 0.14) return 'Y';
      if (t < 0.28) return 'R';
      if (t < 0.44) return 'O';
      if (t < 0.56) return 'Y';
      if (t < 0.68) return 'G';
      if (t < 0.78) return 'Q';
      if (t < 0.90) return 'U';
      return 'I';
    });

    // Specular highlight along emerald/cyan crown curve
    s.drawArc(47, 44, 21.0, 235, 282, 'L', 1.2);

    // Emerald-to-cyan 4-point AI sparkle nestled cleanly at upper-right forehead
    fillSparkle4(s, 61, 29, 10.5, 4.6, 'W');
    fillSparkle4(s, 61, 29, 8.8, 3.8, (x, y) => (y < 29 ? 'G' : 'Q'));
    s.set(60, 28, 'L');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 87, 27, 2.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 5. OCloud — ocloud
   * Pearl-white tile suspending the iconic continuous royal-blue & sky-cyan
   * triple-lobe hollow infinity cloud knot.
   * ------------------------------------------------------------------------ */
  function buildOCloud() {
    const s = createSprite({
      W: CREAM_HI, P: '#EEF4FC', B: '#C8DCF7', S: '#96B5E0',
      Q: '#38BDF8', L: '#8CE2FF', U: '#1D6EF2', R: '#0C47C9', D: '#092B7A'
    });

    drawBevelTile(
      s,
      (x, y) => {
        const lit = (-(x - 12) * 0.35 - (y - 11) * 0.65) / 86 + 0.88;
        return dither(x, y, lit, ['B', 'P', 'W']);
      },
      'W', 'W', 'S', { innerFrame: 'W', innerShadow: 'B' }
    );

    const drawRibbonCircle = (cx, cy, r, th, colFn) => {
      const steps = 80;
      for (let i = 0; i < steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        s.fillCircle(px, py, th, colFn(px, py, a));
      }
    };

    // Subtle soft drop shadow beneath cloud knot
    drawRibbonCircle(49.5, 39, 12.2, 4.2, () => 'B');
    drawRibbonCircle(35.5, 57, 11.2, 4.2, () => 'B');
    drawRibbonCircle(62.5, 57, 11.2, 4.2, () => 'B');

    // Back diagonal crossing ribbon tying top lobe down toward lower-left
    s.drawLine(58, 36, 40, 62, 'D', 6.8);

    // Top circular cloud lobe
    drawRibbonCircle(48, 36.5, 11.8, 4.1, (x, y) =>
      dither(x, y, (-(y - 25) * 0.6 - (x - 36) * 0.4) / 28 + 0.72, ['R', 'U', 'Q'])
    );
    // Left lower cloud lobe
    drawRibbonCircle(35, 55, 10.8, 4.1, (x, y) =>
      dither(x, y, (-(x - 24) * 0.6 - (y - 44) * 0.4) / 26 + 0.70, ['R', 'U', 'Q'])
    );
    // Right lower cloud lobe
    drawRibbonCircle(61, 55, 10.8, 4.1, (x, y) =>
      dither(x, y, (-(y - 44) * 0.55 + (60 - x) * 0.25) / 28 + 0.52, ['D', 'R', 'U'])
    );
    // Smooth bridge sealing center knot cleanly
    s.fillCircle(48, 56, 3.8, 'U');
    s.fillCircle(48, 58, 3.6, 'R');
    // Keep crisp pearl-shaded hollow interiors matching tile gradient inside all 3 lobes
    const holeShade = (x, y) => {
      const lit = (-(x - 12) * 0.35 - (y - 11) * 0.65) / 86 + 0.88;
      return dither(x, y, lit, ['B', 'P', 'W']);
    };
    s.fillCircle(48, 36.5, 7.6, holeShade);
    s.fillCircle(35, 55, 6.7, holeShade);
    s.fillCircle(61, 55, 6.7, holeShade);

    // Glossy cyan specular streaks along upper-left curves
    s.drawArc(48, 36.5, 12.2, 210, 265, 'L', 1.3);
    s.drawArc(35, 55, 11.2, 165, 225, 'L', 1.3);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 87, 27, 2.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 6. Music (ColorOS) — music_coloros
   * Vivid coral-red to deep crimson plaque housing a chunky sculpted cream
   * single eighth note (♪).
   * ------------------------------------------------------------------------ */
  function buildMusicColoros() {
    const s = createSprite({
      D: '#7A0A26', M: '#BA1439', R: '#E82E54', L: '#FF5C77', H: '#FF98A8',
      W: CREAM_HI, C: CREAM, P: '#FFD9DF'
    });

    drawBevelTile(
      s,
      (x, y) => {
        const lit = (-(x - 12) * 0.25 - (y - 11) * 0.75) / 80 + 0.80;
        return dither(x, y, lit, ['D', 'M', 'R', 'L', 'H']);
      },
      'H', 'L', 'D', { innerFrame: 'H', innerShadow: 'D' }
    );

    const drawNote = (ox, oy, chFn) => {
      // Chunky tilted oval note head bottom-left
      s.fillEllipse(40 + ox, 60 + oy, 11.5, 9.2, (x, y) => chFn(x, y));
      // Sturdy stem rising right side of head
      s.fillRoundRect(46 + ox, 25 + oy, 7.2, 36, 3.4, (x, y) => chFn(x, y));
      // Bold curved top flag sweeping right
      s.fillPoly([
        [48 + ox, 25 + oy],
        [53 + ox, 25 + oy],
        [63 + ox, 31 + oy],
        [66 + ox, 37 + oy],
        [61 + ox, 40 + oy],
        [55 + ox, 36 + oy],
        [48 + ox, 33 + oy]
      ], (x, y) => chFn(x, y));
      s.fillCircle(63 + ox, 35.5 + oy, 3.6, (x, y) => chFn(x, y));
      s.fillCircle(50 + ox, 28 + oy, 3.6, (x, y) => chFn(x, y));
    };

    // Deep ruby shadow
    drawNote(2, 3, () => 'D');
    // Sculpted moonlit cream eighth note
    drawNote(0, 0, (x, y) => dither(x, y, (-(y - 25) * 0.55 - (x - 30) * 0.45) / 56 + 0.88, ['P', 'C', 'W']));
    // Clean upper-left specular glint on note head & stem
    s.fillRect(34, 54, 4, 2, 'W');
    s.fillRect(47, 27, 2, 22, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 87, 27, 2.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 7. OPPO Store — oppo_store
   * Bright emerald shopping bag plaque with deeper green lower band, white
   * smiling handle arc & crisp geometric 'oppo' mark (4 clean rounded loops).
   * ------------------------------------------------------------------------ */
  function buildOppoStore() {
    const s = createSprite({
      D: '#065734', E: '#0D7D47', M: '#15A85C', B: '#22C96B', L: '#63E897', H: '#AEFAC9',
      W: CREAM_HI, C: CREAM, S: '#C8F7D8'
    });

    drawBevelTile(
      s,
      (x, y) => {
        if (y >= 59) {
          const lit = (-(y - 59) * 0.65 - (x - 12) * 0.15) / 30 + 0.62;
          return dither(x, y, lit, ['D', 'E', 'M']);
        }
        const lit = (-(y - 11) * 0.65 - (x - 12) * 0.25) / 62 + 0.78;
        return dither(x, y, lit, ['M', 'B', 'L', 'H']);
      },
      'H', 'L', 'D', { innerFrame: 'H', innerShadow: 'D' }
    );

    // Subtle crisp mint seam line separating upper bag & lower band
    for (let x = 13; x <= 82; x++) s.set(x, 59, 'L');

    // Handle anchor grommets (subtle dark emerald dimples)
    s.fillCircle(32, 29, 4.4, 'E');
    s.fillCircle(64, 29, 4.4, 'E');

    // Drop shadow beneath smiling handle arc
    s.drawArc(48, 29.5, 16, 12, 168, 'E', 6.8);
    // Bold sculpted white smile handle arc
    s.drawArc(48, 27.5, 16, 12, 168, 'W', 6.2);
    // Crisp soft green lower shading along smile bottom rim
    s.drawArc(48, 28.8, 17.5, 32, 148, 'S', 1.2);
    // End-caps cleanly rounded
    s.fillCircle(32.5, 30.8, 3.1, 'W');
    s.fillCircle(63.5, 30.8, 3.1, 'W');

    // Geometric lowercase 'oppo' wordmark inside darker bottom band (4 balanced loops)
    const drawOvalLoop = (cx, cy, rx, ry, ch) => {
      s.fillEllipse(cx, cy, rx, ry, ch);
      s.fillEllipse(cx, cy, rx - 2.2, ry - 2.0, 'E');
    };
    const wordmark = (ox, oy, ch) => {
      // 'o'
      drawOvalLoop(29 + ox, 69 + oy, 4.5, 3.6, ch);
      // 'p'
      drawOvalLoop(42 + ox, 69 + oy, 4.5, 3.6, ch);
      s.fillRect(37.5 + ox, 67 + oy, 2.3, 9.5, ch);
      // 'p'
      drawOvalLoop(55 + ox, 69 + oy, 4.5, 3.6, ch);
      s.fillRect(50.5 + ox, 67 + oy, 2.3, 9.5, ch);
      // 'o'
      drawOvalLoop(68 + ox, 69 + oy, 4.5, 3.6, ch);
    };
    // Subtle dark shadow + crisp cream letters
    wordmark(0, 1, 'D');
    wordmark(0, 0, 'W');

    // Re-hollow inner eyes cleanly against dark band so all 4 rings pop razor sharp
    [29, 42, 55, 68].forEach((cx) => s.fillEllipse(cx, 69, 2.2, 1.5, 'E'));

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 87, 27, 2.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 8. My OPPO — my_oppo
   * Golden-amber plaque suspending a plump rounded cream diamond emblem
   * embossed with a crisp amber V chevron.
   * ------------------------------------------------------------------------ */
  function buildMyOppo() {
    const s = createSprite({
      D: '#944C00', O: '#C97006', G: '#F29F05', Y: '#FCC81C', L: '#FFE36E', H: '#FFF4A8',
      W: CREAM_HI, C: CREAM, P: '#FFF1BF'
    });

    drawBevelTile(
      s,
      (x, y) => {
        const lit = (-(x - 12) * 0.25 - (y - 11) * 0.75) / 80 + 0.80;
        return dither(x, y, lit, ['O', 'G', 'Y', 'L', 'H']);
      },
      'H', 'L', 'D', { innerFrame: 'H', innerShadow: 'O' }
    );

    // Helper: draw plump rounded diamond centered at (cx, cy)
    const fillRoundedDiamond = (cx, cy, rad, cornerR, chOrFn) => {
      const isFn = typeof chOrFn === 'function';
      const inner = rad - cornerR;
      for (let y = Math.floor(cy - rad - 1); y <= Math.ceil(cy + rad + 1); y++) {
        for (let x = Math.floor(cx - rad - 1); x <= Math.ceil(cx + rad + 1); x++) {
          const rx = (x - cx) * 0.7071 - (y - cy) * 0.7071;
          const ry = (x - cx) * 0.7071 + (y - cy) * 0.7071;
          const dx = Math.max(0, Math.abs(rx) - inner);
          const dy = Math.max(0, Math.abs(ry) - inner);
          if (dx * dx + dy * dy <= cornerR * cornerR) {
            const c = isFn ? chOrFn(x, y) : chOrFn;
            if (c && c !== '.') s.set(x, y, c);
          }
        }
      }
    };

    // Subtle delicate golden arch halo peeking behind top vertex
    s.drawArc(48, 30, 8.8, 215, 325, 'P', 1.8);
    // Drop shadow beneath diamond
    fillRoundedDiamond(49, 50.5, 22.8, 6.5, 'O');
    // Sculpted pearl-cream diamond badge
    fillRoundedDiamond(48, 48, 22.5, 6.5, (x, y) =>
      dither(x, y, (-(y - 25) * 0.65 - (x - 25) * 0.35) / 50 + 0.88, ['P', 'C', 'W'])
    );

    // Crisp embossed amber-orange V chevron inside diamond
    s.drawLine(37, 44.5, 48, 55.5, 'G', 5.8);
    s.drawLine(48, 55.5, 59, 44.5, 'G', 5.8);
    s.drawLine(37.5, 44, 48, 54.5, 'O', 2.0);
    s.drawLine(48, 54.5, 58.5, 44, 'O', 2.0);
    s.fillCircle(37, 44.5, 2.8, 'G');
    s.fillCircle(59, 44.5, 2.8, 'G');
    s.fillCircle(48, 55.5, 2.8, 'G');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 87, 27, 2.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 9. Theme Store — theme_store
   * Luminous sky-indigo-violet-to-amber-gold prism swatch tile framing a big
   * faceted 4-point cream sparkle star + crisp pearl corner dot.
   * ------------------------------------------------------------------------ */
  function buildThemeStore() {
    const s = createSprite({
      Q: '#3FA7F5', B: '#4C6CF0', I: '#6B4CE6', V: '#9B3FD6',
      P: '#D9569A', O: '#F59342', Y: '#FBC95A',
      W: CREAM_HI, C: CREAM, S: '#EDE3D2', D: '#332578'
    });

    drawBevelTile(
      s,
      (x, y) => {
        const t = ((x - 12) * 0.56 + (y - 11) * 0.44) / 72;
        return dither(x, y, t, ['Q', 'B', 'I', 'V', 'P', 'O', 'Y']);
      },
      'Q', 'B', 'D', { innerFrame: 'Q', innerShadow: 'O' }
    );

    // Subtle deep violet shadow beneath star
    fillSparkle4(s, 49.5, 50.5, 25.5, 11.4, 'D');
    // Big crisp faceted 4-point cream sparkle star matching theme_store.webp
    fillSparkle4(s, 48, 48, 25.0, 11.0, (x, y) => {
      if (x <= 48 && y <= 48) return 'W';
      if (x > 48 && y > 48) return dither(x, y, 0.35, ['S', 'C']);
      return 'C';
    });
    // Subtle facet divider glint line across horizontal & vertical center
    for (let i = 26; i <= 47; i++) s.set(i, 48, 'W');
    for (let i = 26; i <= 47; i++) s.set(48, i, 'W');

    // Crisp pearl dot in upper-right corner
    s.fillCircle(67.5, 30.5, 3.6, 'D');
    s.fillCircle(66.5, 29.5, 3.3, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 87, 27, 2.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 10. Tips (ColorOS) — tips_coloros
   * Warm golden-amber tile holding a layered cream tips guide notepad card
   * with three amber horizontal lines, burnt-orange dot & corner sparkle.
   * ------------------------------------------------------------------------ */
  function buildTipsColoros() {
    const s = createSprite({
      D: '#9E3E05', O: '#D96B07', G: '#F59A0B', Y: '#FCC41C', L: '#FFE36E', H: '#FFF4AD',
      W: CREAM_HI, C: CREAM, P: '#FFF2C4', R: '#E04D09'
    });

    drawBevelTile(
      s,
      (x, y) => {
        const lit = (-(x - 12) * 0.25 - (y - 11) * 0.75) / 80 + 0.80;
        return dither(x, y, lit, ['O', 'G', 'Y', 'L', 'H']);
      },
      'H', 'L', 'D', { innerFrame: 'H', innerShadow: 'O' }
    );

    // Subtle back stacked card peeking slightly up-right
    s.fillRoundRect(34, 23, 33, 42, 7, 'P');
    // Drop shadow behind front card
    s.fillRoundRect(31, 29, 36, 44, 8, 'O');
    // Main sculpted ivory guide notepad card
    s.fillRoundRect(29, 27, 36, 44, 8, (x, y) =>
      dither(x, y, (-(y - 27) * 0.65 - (x - 29) * 0.35) / 48 + 0.88, ['P', 'C', 'W'])
    );
    // Crisp top bevel on card
    for (let x = 36; x <= 57; x++) s.set(x, 28, 'W');

    // Three rounded amber content bars + burnt-orange tip dot
    s.fillRoundRect(35, 37, 24, 4, 2, 'G');
    s.fillRoundRect(35, 47, 19, 4, 2, 'Y');
    s.fillRoundRect(35, 57, 12, 4, 2, 'G');
    s.fillCircle(56, 59, 3.0, 'R');
    s.set(55, 58, 'O');

    // Crisp white 4-point tip sparkle gleaming at upper-right card corner
    fillSparkle4(s, 66, 26, 8.8, 3.8, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 87, 27, 2.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 11. IR Remote — ir_remote
   * Deep indigo-midnight plaque with a sleek pearl remote top rising from
   * bottom bezel, glowing crimson IR emitter dot & two crisp arched waves.
   * ------------------------------------------------------------------------ */
  function buildIrRemote() {
    const s = createSprite({
      D: '#0E1024', N: '#181C3E', M: '#252B63', B: '#394194', L: '#6671CF',
      W: CREAM_HI, C: '#E5EAF5', S: '#B8C2D9', G: '#8996B5',
      R: '#F02E2E', P: '#FF9B9B', H: '#D6DCFA'
    });

    drawBevelTile(
      s,
      (x, y) => {
        const lit = (-(x - 12) * 0.25 - (y - 11) * 0.75) / 84 + 0.72;
        return dither(x, y, lit, ['D', 'N', 'M', 'B', 'L']);
      },
      'L', 'B', 'D', { innerFrame: 'L', innerShadow: 'D' }
    );

    // Subtle dark glow behind IR signal arcs
    s.drawArc(48, 52, 26.5, 224, 316, 'D', 5.0);
    s.drawArc(48, 52, 17.5, 224, 316, 'D', 5.0);

    // Two crisp concentric white/ice-lavender IR signal waves
    s.drawArc(48, 51, 26, 224, 316, 'W', 4.3);
    s.drawArc(48, 51, 17, 226, 314, 'H', 4.2);

    // Remote shadow
    s.fillRoundRect(34, 49, 30, 33, 6, 'D');
    // Remote body rising flush to inner bottom bezel
    s.fillRoundRect(33, 48, 30, 33, 6, (x, y) => {
      const lit = (-(x - 33) * 0.35 - (y - 48) * 0.65) / 44 + 0.88;
      return dither(x, y, lit, ['S', 'C', 'W']);
    });
    // Flatten bottom edge cleanly against tile floor rim
    s.fillRect(33, 74, 30, 7, (x, y) => dither(x, y, (-(x - 33)) / 42 + 0.70, ['S', 'C']));
    // Crisp top bevel on remote cap
    for (let x = 38; x <= 57; x++) s.set(x, 49, 'W');

    // Crimson IR LED emitter dot (upper-left)
    s.fillCircle(42, 57, 3.2, 'R');
    s.set(41, 56, 'P');
    // Soft gray center button dot
    s.fillCircle(48, 69, 2.7, 'G');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 87, 27, 2.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 12. Zen Space — zen_space
   * Calm sky-cyan to turquoise-azure plaque suspending a clean thick cream
   * circular medallion ring enclosing a bold geometric 'Z'.
   * ------------------------------------------------------------------------ */
  function buildZenSpace() {
    const s = createSprite({
      D: '#0077B3', M: '#00A1DE', B: '#10C5EE', L: '#52E0FA', H: '#AEF4FF',
      W: CREAM_HI, C: CREAM, P: '#D9FAFF'
    });

    drawBevelTile(
      s,
      (x, y) => {
        const lit = (-(x - 12) * 0.32 - (y - 11) * 0.68) / 82 + 0.78;
        return dither(x, y, lit, ['D', 'M', 'B', 'L', 'H']);
      },
      'H', 'L', 'D', { innerFrame: 'H', innerShadow: 'D' }
    );

    // Subtle deep cyan backing shadow
    s.drawArc(49.5, 48.5, 21.5, 0, 360, 'M', 5.2);
    // Crisp thick cream medallion ring
    s.drawArc(48, 47, 21.5, 0, 360, 'W', 4.8);
    // Soft mint-ice shading along bottom edge of ring
    s.drawArc(48, 47, 22.8, 35, 145, 'P', 1.3);

    // Bold balanced rounded geometric 'Z' centered cleanly inside medallion
    const drawZ = (ox, oy, ch) => {
      s.fillRoundRect(39 + ox, 37.5 + oy, 18, 4.4, 2, ch); // top bar
      s.drawLine(54.5 + ox, 39.5 + oy, 41.5 + ox, 54.5 + oy, ch, 4.4); // crisp diagonal
      s.fillRoundRect(39 + ox, 52.5 + oy, 18, 4.4, 2, ch); // bottom bar
    };
    drawZ(1.5, 2.0, 'M');
    drawZ(0, 0, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 87, 27, 2.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 13. ORoaming — oroaming
   * Electric azure-blue plaque with a faint orbital globe ring, diagonal
   * flight trail & crisp cream soaring paper-plane / dart.
   * ------------------------------------------------------------------------ */
  function buildOroaming() {
    const s = createSprite({
      D: '#0B36B0', M: '#134FE0', B: '#2472FA', L: '#579DFF', H: '#9EC9FF',
      W: CREAM_HI, C: '#EEF5FF', S: '#C8DCFA'
    });

    drawBevelTile(
      s,
      (x, y) => {
        const lit = (-(x - 12) * 0.25 - (y - 11) * 0.75) / 82 + 0.76;
        return dither(x, y, lit, ['D', 'M', 'B', 'L', 'H']);
      },
      'H', 'L', 'D', { innerFrame: 'H', innerShadow: 'D' }
    );

    // Subtle translucent orbital globe ring
    s.drawArc(48, 47, 23.5, 0, 360, 'L', 1.6);

    // Diagonal translucent flight trail streaking up from lower-left
    s.drawLine(25, 68, 40, 52, 'L', 3.4);

    // Subtle shadow beneath paper plane
    const planeOuter = [[70, 30], [28, 48], [43, 54], [49, 69]];
    s.fillPoly(planeOuter.map(([px, py]) => [px + 2, py + 3]), 'D');

    // Bright upper-left wing & body
    s.fillPoly([[70, 29], [26, 47], [42, 53]], 'W');
    // Shaded lower-right wing fold facet for crisp 3D paper-plane depth
    s.fillPoly([[70, 29], [42, 53], [48, 69]], (x, y) => dither(x, y, (x - 42) / 28, ['S', 'C']));
    // Crisp dark cobalt center fold crease line
    s.drawLine(68, 31, 42, 53, 'L', 1.1);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 87, 27, 2.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 14. Documents (OPlus) — documents_oplus
   * Luminous pearl-white plaque framing three layered fanned royal-to-sky
   * blue document pages stepping forward left-to-right.
   * ------------------------------------------------------------------------ */
  function buildDocumentsOplus() {
    const s = createSprite({
      W: CREAM_HI, P: '#EEF3FA', B: '#C8D8EE', S: '#9DB7DB',
      D: '#0838A8', R: '#0C56E8', U: '#1A7EF5', Q: '#0EA5E9', L: '#7CE4FF'
    });

    drawBevelTile(
      s,
      (x, y) => {
        const lit = (-(x - 12) * 0.35 - (y - 11) * 0.65) / 86 + 0.88;
        return dither(x, y, lit, ['B', 'P', 'W']);
      },
      'W', 'W', 'S', { innerFrame: 'W', innerShadow: 'B' }
    );

    // Subtle soft contact shadow beneath fanned document pages
    s.fillRoundRect(25, 31, 46, 36, 5, 'B');

    // Back page (leftmost, deep navy-cobalt tucked card)
    s.fillRoundRect(24, 32, 22, 30, 4.5, (x, y) =>
      dither(x, y, (-(y - 32)) / 36 + 0.65, ['D', 'R'])
    );

    // Crisp rounded royal-blue middle card fanning behind front card
    s.fillPoly([[35, 24], [61, 28], [61, 63], [35, 67]], (x, y) =>
      dither(x, y, (-(y - 24) * 0.5 + (61 - x) * 0.3) / 48 + 0.55, ['D', 'R', 'U'])
    );
    s.fillRoundRect(34, 24, 12, 43, 4.2, 'R');

    // Front page (bright cerulean-sky-blue card pivoting forward right)
    s.fillRoundRect(44, 29, 28, 36, 5.5, (x, y) =>
      dither(x, y, (-(y - 29) * 0.55 - (x - 44) * 0.25) / 44 + 0.78, ['R', 'U', 'Q'])
    );
    // Crisp bright ice-cyan vertical spine highlight along left edge of front card
    for (let y = 32; y <= 61; y++) s.set(45, y, 'L');
    for (let x = 48; x <= 68; x++) s.set(x, 30, 'L');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 87, 27, 2.5);
    return s.finalize();
  }

  const SPECS = [
    { id: 'airtel_alert_stk', name: 'Airtel Alert', build: buildAirtelAlertStk },
    { id: 'ai_studio',        name: 'AI Studio',    build: buildAiStudio },
    { id: 'mind_pilot',       name: 'Mind Pilot',   build: buildMindPilot },
    { id: 'mind_space',       name: 'Mind Space',   build: buildMindSpace },
    { id: 'ocloud',           name: 'OCloud',       build: buildOCloud },
    { id: 'music_coloros',    name: 'Music',        build: buildMusicColoros },
    { id: 'oppo_store',       name: 'OPPO Store',   build: buildOppoStore },
    { id: 'my_oppo',          name: 'My OPPO',      build: buildMyOppo },
    { id: 'theme_store',      name: 'Theme Store',  build: buildThemeStore },
    { id: 'tips_coloros',     name: 'Tips',         build: buildTipsColoros },
    { id: 'ir_remote',        name: 'IR Remote',    build: buildIrRemote },
    { id: 'zen_space',        name: 'Zen Space',    build: buildZenSpace },
    { id: 'oroaming',         name: 'ORoaming',     build: buildOroaming },
    { id: 'documents_oplus',  name: 'Documents',    build: buildDocumentsOplus }
  ];

  root.PIXEL_CITY_DRAWER_OPPO_AI = SPECS.map((sp) =>
    Object.assign({ id: sp.id, name: sp.name, size: 96 }, sp.build())
  );
})(typeof window !== 'undefined' ? window : globalThis);
