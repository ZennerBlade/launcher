/* ============================================================================
 * Obsidian Launcher — Theme #2: Nocturne 8-Bit
 * 16 Bespoke 96×96 Diegetic Drawer Icons — ColorOS Core Utilities
 * Uses window.PixelSpriteLib. Exposes window.PIXEL_CITY_DRAWER_COLOROS.
 * ============================================================================ */
(function (root) {
  'use strict';

  const L = root.PixelSpriteLib;
  if (!L) throw new Error('Load pixel_city_sprite_lib.js before pixel_city_drawer_coloros.js');
  const { CREAM_HI, CREAM, CREAM_SH, BRASS_HI, BRASS, BRASS_SH, dither, createSprite } = L;

  /* 1. CALCULATOR — Smoked-slate pocket calculator with LCD readout & 2x2 dark/amber keys */
  function buildCalculator() {
    const s = createSprite({
      D: '#141B29', M: '#253147', B: '#3A4A66', L: '#5C7091', H: '#94A7C4',
      N: '#0F1A1D', T: '#1E3E3B', G: '#4FB894', Q: '#92E8C7',
      O: '#C45309', A: '#F58216', Y: '#FFBA5C',
      C: CREAM, W: CREAM_HI, S: CREAM_SH
    });

    // Pocket calculator outer chassis (taller than wide for true handheld silhouette)
    s.fillRoundRect(16, 12, 64, 72, 10, 'D');
    s.fillRoundRect(16, 10, 64, 71, 10, (x, y) => {
      const lit = (-(x - 16) * 0.25 - (y - 10) * 0.75) / 76 + 0.88;
      return dither(x, y, lit, ['D', 'M', 'B', 'L']);
    });
    // Crisp top-left bezel sheen
    s.drawArc(26, 20, 8, 180, 270, 'H', 1.8);
    s.fillRect(25, 11, 46, 2, 'H');

    // Recessed LCD screen strip at top
    s.fillRoundRect(22, 17, 52, 14, 3, 'N');
    s.fillRoundRect(24, 19, 48, 10, 2, (x, y) => y < 22 ? 'T' : 'N');
    s.fillRect(25, 19, 46, 1, 'G');
    // Subtle LCD readout digits "28" on right side
    s.drawPixelText('28', 60, 21, 1, 'Q', { font: '3x5' });
    s.fillRect(27, 23, 5, 2, 'G');
    s.fillRect(34, 23, 3, 2, 'G');

    // Tactile 2×2 key matrix (+, -, ×, glowing amber =)
    const keys = [
      { cx: 35, cy: 46, eq: false },
      { cx: 61, cy: 46, eq: false },
      { cx: 35, cy: 67, eq: false },
      { cx: 61, cy: 67, eq: true }
    ];
    keys.forEach((k) => {
      // Recessed well shadow
      s.fillCircle(k.cx, k.cy + 1.5, 9.8, 'D');
      if (k.eq) {
        s.fillCircle(k.cx, k.cy, 9.2, (x, y) => dither(x, y, (-(x - k.cx + 7) * 0.35 - (y - k.cy + 7) * 0.65) / 18 + 0.85, ['O', 'A', 'Y']));
        s.drawArc(k.cx, k.cy, 7.6, 200, 280, 'W', 1.2);
      } else {
        s.fillCircle(k.cx, k.cy, 9.2, (x, y) => dither(x, y, (-(x - k.cx + 7) * 0.35 - (y - k.cy + 7) * 0.65) / 18 + 0.78, ['M', 'B', 'L']));
        s.drawArc(k.cx, k.cy, 7.6, 200, 280, 'H', 1.2);
      }
    });

    // Crisp cream symbols inside each key
    // '+' top-left
    s.fillRoundRect(30, 44.5, 10, 3, 1.2, 'W');
    s.fillRoundRect(33.5, 41, 3, 10, 1.2, 'W');
    // '−' top-right
    s.fillRoundRect(56, 44.5, 10, 3, 1.2, 'W');
    // '×' bottom-left
    s.drawLine(31.5, 63.5, 38.5, 70.5, 'W', 2.8);
    s.drawLine(38.5, 63.5, 31.5, 70.5, 'W', 2.8);
    // '=' bottom-right
    s.fillRoundRect(56, 63.5, 10, 2.8, 1.1, 'W');
    s.fillRoundRect(56, 68.2, 10, 2.8, 1.1, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 31, 3.5);
    return Object.assign({ id: 'calculator', name: 'Calculator', size: 96 }, s.finalize());
  }

  /* 2. CALENDAR — Tear-off desk calendar displaying bold cobalt "28" */
  function buildCalendar() {
    const s = createSprite({
      D: '#17378C', M: '#2558D4', B: '#3B7DF5', L: '#80B4FF',
      R: '#D93B43', E: '#FF8A80',
      A: '#54627A', G: '#9AA8BF',
      S: CREAM_SH, C: CREAM, W: CREAM_HI,
      U: BRASS_SH, V: BRASS, Y: BRASS_HI
    });

    // Stacked paper thickness underneath
    s.fillRoundRect(16, 26, 64, 56, 9, 'S');
    s.fillRoundRect(16, 22, 64, 56, 9, 'A');
    // Main cream tear-off sheet
    s.fillRoundRect(16, 18, 64, 58, 8, (x, y) => {
      const lit = (-(x - 18) * 0.2 - (y - 18) * 0.8) / 68 + 0.90;
      return dither(x, y, lit, ['S', 'C', 'W']);
    });

    // Top pale-blue header band + subtle rule divider
    s.fillRoundRect(16, 18, 64, 17, 8, (x, y) => y < 22 ? 'L' : y < 31 ? 'B' : 'M');
    s.fillRect(16, 28, 64, 7, 'M');
    s.fillRect(16, 35, 64, 2, 'D');

    // Weekday pill & red dot accent on header (echoing ColorOS calendar)
    s.fillRoundRect(36, 25, 24, 5, 2.5, 'W');
    s.fillCircle(28, 27.5, 2.6, 'R');
    s.set(27, 26.5, 'E');
    s.fillCircle(68, 27.5, 2.6, 'L');

    // Twin brass binding rings projecting through the top edge
    [31, 65].forEach((rx) => {
      s.fillCircle(rx, 20, 4.0, 'D');
      s.fillRoundRect(rx - 3, 10, 6, 12, 3, 'U');
      s.fillRoundRect(rx - 2, 11, 4, 10, 2, (x, y) => y < 14 ? 'Y' : 'V');
      s.set(rx - 1, 12, 'W');
    });

    // Bold custom rounded "28" numerals in cobalt blue
    // '2'
    s.drawArc(36, 48, 7.2, 185, 360, 'M', 5.2);
    s.drawLine(43, 49, 29, 64, 'M', 5.2);
    s.fillRoundRect(27, 62.5, 19, 5, 2.2, 'M');
    // '8'
    s.drawArc(59, 47, 6.2, 0, 360, 'M', 4.6);
    s.drawArc(59, 60, 7.0, 0, 360, 'M', 4.6);
    // Crisp sky-blue inner sheen along tops of '2' and '8'
    s.drawArc(36, 47, 7.2, 205, 330, 'L', 1.6);
    s.drawArc(59, 46, 6.2, 210, 330, 'L', 1.5);
    s.drawArc(59, 59, 7.0, 210, 330, 'L', 1.4);

    // Subtle curled page corner accent bottom-right
    s.fillPoly([[70, 76], [80, 66], [80, 76]], 'S');
    s.drawLine(70, 76, 80, 66, 'G', 1.2);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 31, 3.5);
    return Object.assign({ id: 'calendar_coloros', name: 'Calendar', size: 96 }, s.finalize());
  }

  /* 3. CLOCK — Classic pearl-and-slate circular analog timepiece with crimson second hand */
  function buildClock() {
    const s = createSprite({
      D: '#192030', M: '#45516B', G: '#8B98B0', L: '#CDD6E6',
      S: CREAM_SH, C: CREAM, W: CREAM_HI,
      R: '#D92D3A', E: '#FF7D85',
      U: BRASS_SH, V: BRASS, Y: BRASS_HI
    });

    // Subtle brass winding crown at 12 o'clock
    s.fillRoundRect(43, 9, 10, 7, 2.5, 'U');
    s.fillRoundRect(44, 10, 8, 5, 2, (x, y) => y < 12 ? 'Y' : 'V');

    // Sculpted outer clock rim (3D pearl/silver casing)
    s.fillCircle(48, 51, 33, 'M');
    s.fillCircle(48, 49, 33, (x, y) => {
      const lit = (-(x - 18) * 0.35 - (y - 18) * 0.65) / 66 + 0.85;
      return dither(x, y, lit, ['M', 'G', 'L', 'W']);
    });

    // Inner recessed dial ring & crisp cream clock face
    s.fillCircle(48, 49, 27.5, 'G');
    s.fillCircle(48, 49, 26.2, (x, y) => {
      const lit = (-(x - 24) * 0.28 - (y - 24) * 0.72) / 56 + 0.88;
      return dither(x, y, lit, ['S', 'C', 'W']);
    });

    // 12 precision tick marks (clean crisp bars without arrowhead flare)
    for (let i = 0; i < 12; i++) {
      const ang = ((i * 30 - 90) * Math.PI) / 180;
      const major = i % 3 === 0;
      const r0 = major ? 20.0 : 21.8;
      const r1 = 24.4;
      s.drawLine(
        48 + Math.cos(ang) * r0, 49 + Math.sin(ang) * r0,
        48 + Math.cos(ang) * r1, 49 + Math.sin(ang) * r1,
        major ? 'D' : 'M',
        major ? 2.2 : 1.3
      );
    }

    // Hour hand (10 o'clock) & Minute hand (2 o'clock)
    s.drawLine(48, 49, 36.5, 41.5, 'D', 3.6);
    s.drawLine(48, 49, 62.5, 36.0, 'D', 2.6);

    // Sharp crimson second hand
    s.drawLine(45.5, 44.5, 58.5, 67.5, 'R', 1.8);
    // Center jewel pivot
    s.fillCircle(48, 49, 3.6, 'D');
    s.fillCircle(48, 49, 2.0, 'R');
    s.set(47.3, 48.3, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 26, 3.5);
    return Object.assign({ id: 'clock_coloros', name: 'Clock', size: 96 }, s.finalize());
  }

  /* 4. COMPASS — Explorer's brass & obsidian pocket compass with crimson/ivory needle */
  function buildCompass() {
    const s = createSprite({
      D: '#0E111A', N: '#1C2233', M: '#333C52', L: '#6B7791',
      U: BRASS_SH, V: BRASS, Y: BRASS_HI,
      Q: '#9E1F28', R: '#E83F3F', O: '#FF865E',
      S: CREAM_SH, C: CREAM, W: CREAM_HI
    });

    // Brass pocket-watch suspension bail loop at top
    s.drawArc(48, 13.5, 5.5, 0, 360, 'V', 3.0);
    s.drawArc(48, 13.5, 5.5, 200, 330, 'Y', 1.6);
    s.fillRoundRect(43, 17, 10, 5.5, 2, 'U');
    s.fillRect(44, 18, 8, 3, 'V');

    // Chunky beveled brass outer bezel ring
    s.fillCircle(48, 52, 32, 'U');
    s.fillCircle(48, 50, 32, (x, y) => {
      const lit = (-(x - 18) * 0.35 - (y - 20) * 0.65) / 64 + 0.80;
      return dither(x, y, lit, ['U', 'V', 'Y']);
    });

    // Deep obsidian compass dial
    s.fillCircle(48, 50, 26.5, 'D');
    s.fillCircle(48, 50, 25.0, (x, y) => {
      const lit = (-(x - 24) * 0.3 - (y - 26) * 0.7) / 52 + 0.65;
      return dither(x, y, lit, ['D', 'N', 'M']);
    });

    // Calibration ring dots & crisp cardinal bars
    for (let i = 0; i < 16; i++) {
      const a = (i * 22.5 * Math.PI) / 180;
      const major = i % 4 === 0;
      if (major) {
        const col = i === 12 ? 'R' : 'C';
        const dx = Math.round(Math.cos(a));
        const dy = Math.round(Math.sin(a));
        if (dx === 0) {
          s.fillRect(47, dy < 0 ? 27 : 69, 2, 4, col);
        } else {
          s.fillRect(dx < 0 ? 25 : 67, 49, 4, 2, col);
        }
      } else {
        s.set(48 + Math.cos(a) * 21.5, 50 + Math.sin(a) * 21.5, 'L');
      }
    }

    // Faceted diagonal compass needle (45° NE-SW)
    // Subtle dark drop shadow beneath needle
    s.fillPoly([[67, 35], [44.5, 48], [53.5, 57]], 'D');
    s.fillPoly([[31, 71], [44.5, 48], [53.5, 57]], 'D');
    // North needle (crimson/vermilion split facet)
    s.fillPoly([[66, 32], [43.5, 45.5], [48, 50]], 'O');
    s.fillPoly([[66, 32], [52.5, 54.5], [48, 50]], 'R');
    // South needle (ivory/silver split facet)
    s.fillPoly([[30, 68], [43.5, 45.5], [48, 50]], 'W');
    s.fillPoly([[30, 68], [52.5, 54.5], [48, 50]], 'L');

    // Central brass pivot cap
    s.fillCircle(48, 50, 4.4, 'U');
    s.fillCircle(48, 50, 3.0, 'Y');
    s.fillCircle(48, 50, 1.4, 'D');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 26, 3.5);
    return Object.assign({ id: 'compass_coloros', name: 'Compass', size: 96 }, s.finalize());
  }

  /* 5. MY FILES — Crisp tabbed cobalt-blue folder with tucked ivory document sheet */
  function buildMyFiles() {
    const s = createSprite({
      D: '#11307D', M: '#1E52BD', B: '#347CF2', L: '#6EB1FF', H: '#A6D2FF',
      S: CREAM_SH, C: CREAM, W: CREAM_HI
    });

    // Back tabbed blue folder plate
    s.fillRoundRect(13, 25, 70, 50, 8, 'D');
    s.fillRoundRect(13, 20, 32, 20, 6, (x, y) => y < 23 ? 'H' : 'B');
    s.fillPoly([[39, 21], [48, 30], [48, 41], [37, 41]], 'B');
    s.fillRoundRect(13, 29, 70, 46, 8, 'M');
    s.fillRect(46, 29, 30, 2, 'L');

    // Tucked crisp ivory document sheet peeking between back & front flaps
    s.fillRoundRect(19, 35, 58, 22, 4, (x, y) => y < 39 ? 'W' : 'C');
    s.fillRect(25, 40, 24, 2, 'S');
    s.fillRect(25, 44, 38, 2, 'S');

    // Front sculpted azure-to-royal blue folder flap
    s.fillRoundRect(13, 44, 70, 36, 8, (x, y) => {
      const lit = (-(x - 14) * 0.25 - (y - 44) * 0.75) / 48 + 0.85;
      return dither(x, y, lit, ['D', 'M', 'B', 'L']);
    });
    // Crisp luminous top edge highlight & horizontal grip recess
    s.fillRect(19, 45, 58, 2, 'H');
    s.fillRoundRect(29, 55, 38, 4, 2, 'D');
    s.fillRect(30, 58, 36, 1.5, 'L');
    // Subtle dark base bevel
    s.fillRect(18, 76, 60, 3, 'D');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 34, 3.5);
    return Object.assign({ id: 'my_files_coloros', name: 'My Files', size: 96 }, s.finalize());
  }

  /* 6. PHOTOS — Cream gallery frame holding sunny azure sky & snow-capped alpine peaks */
  function buildPhotos() {
    const s = createSprite({
      S: CREAM_SH, C: CREAM, W: CREAM_HI,
      T: '#0284C7', B: '#29A9F0', L: '#7AD4FF',
      A: '#3A7FD9', D: '#1A4E9E',
      G: '#F59E0B', Y: '#FDE047', Q: '#FEF9C3',
      M: '#B8D4F5'
    });

    // Outer tactile gallery / polaroid frame
    s.fillRoundRect(13, 18, 70, 64, 7, 'S');
    s.fillRoundRect(13, 14, 70, 64, 7, (x, y) => {
      const lit = (-(x - 14) * 0.25 - (y - 14) * 0.75) / 74 + 0.90;
      return dither(x, y, lit, ['S', 'C', 'W']);
    });

    // Inner photo viewport (sky gradient)
    s.fillRoundRect(19, 20, 58, 45, 3, (x, y) => {
      const lit = (y - 20) / 45;
      return dither(x, y, lit, ['T', 'B', 'L']);
    });

    // Warm golden sun disc + soft halo glow
    s.fillCircle(33, 33, 11, (x, y) => {
      const dist = Math.hypot(x - 33, y - 33);
      return dist < 7.2 ? (dist < 4.5 ? 'Q' : 'Y') : dither(x, y, (11 - dist) / 4, ['B', 'L', 'G']);
    });
    s.fillCircle(33, 33, 6.8, (x, y) => dither(x, y, (-(x - 28) - (y - 28)) / 12 + 0.65, ['G', 'Y', 'Q']));

    // Rear right alpine mountain peak
    s.fillPoly([[46, 65], [63, 41], [77, 65]], 'A');
    s.fillPoly([[63, 41], [69, 51], [77, 65], [64, 65]], 'D');
    s.fillPoly([[58.5, 47], [63, 41], [67.5, 47], [63, 49]], 'M');

    // Hero left alpine mountain peak (crisp white lit face + icy blue shaded face)
    s.fillPoly([[19, 65], [38, 37], [58, 65]], 'W');
    s.fillPoly([[38, 37], [46, 65], [58, 65]], 'L');
    s.fillPoly([[38, 37], [40, 48], [46, 65], [39, 65]], 'A');
    // Subtle sun-rim edge
    s.drawLine(20, 64, 38, 37, 'Q', 1.2);

    // Neat inner recess border line
    s.fillRect(19, 65, 58, 1.5, 'S');
    // Tiny decorative film notches along bottom chin
    s.fillRect(21, 71, 8, 2, 'S');
    s.fillRect(70, 71, 5, 2, 'S');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 3.5);
    return Object.assign({ id: 'photos_coloros', name: 'Photos', size: 96 }, s.finalize());
  }

  /* 7. NOTES — Golden-amber ruled notepad with diagonal cream wooden pencil */
  function buildNotes() {
    const s = createSprite({
      D: '#9E5409', M: '#D9820B', B: '#F5B51B', Y: '#FFE066',
      R: '#C46812',
      S: CREAM_SH, C: CREAM, W: CREAM_HI,
      L: '#8A98B2', H: '#D2DCEB',
      P: '#E8838B', T: '#E8B884', N: '#3E2312'
    });

    // Notepad main body
    s.fillRoundRect(15, 18, 62, 64, 7, 'D');
    s.fillRoundRect(15, 14, 62, 64, 7, (x, y) => {
      const lit = (-(x - 16) * 0.2 - (y - 14) * 0.8) / 70 + 0.84;
      return dither(x, y, lit, ['M', 'B', 'Y']);
    });

    // Top darker amber binding strip + 3 little ring notches
    s.fillRoundRect(15, 14, 62, 13, 7, 'M');
    s.fillRect(15, 22, 62, 5, 'M');
    s.fillRect(15, 27, 62, 2, 'D');
    [28, 46, 64].forEach((bx) => {
      s.fillCircle(bx, 18, 2.5, 'D');
      s.set(bx - 0.8, 17.2, 'Y');
    });

    // Ruled notepad lines
    [36, 46, 56, 66].forEach((ly) => {
      s.fillRect(22, ly, 48, 2, 'R');
      s.fillRect(22, ly + 2, 48, 1, 'Y');
    });

    // Diagonal cream-and-silver pencil resting across pad (shadow first)
    const pencilPts = (ox, oy) => [
      [34 + ox, 57 + oy], [64 + ox, 27 + oy],
      [73 + ox, 36 + oy], [43 + ox, 66 + oy]
    ];
    s.fillPoly(pencilPts(2, 3), 'D');
    s.fillPoly([[32 + 2, 59 + 3], [27 + 2, 70 + 3], [43 + 2, 66 + 3]], 'D');

    // Pencil shaft (lit top edge, cream mid, shaded lower edge)
    s.fillPoly(pencilPts(0, 0), (x, y) => {
      const d = (x - 34) - (57 - y);
      return d < 5 ? 'W' : d < 9 ? 'C' : 'S';
    });

    // Rosy/cream rounded eraser cap aligned cleanly with ferrule
    s.fillCircle(72.5, 27.5, 6.2, (x, y) => dither(x, y, (-(x - 68) - (y - 23)) / 12 + 0.72, ['P', 'W']));
    // Silver ferrule collar (drawn crisp over base of eraser so seam is razor-straight)
    s.fillPoly([[60, 31], [65, 26], [74, 35], [69, 40]], (x, y) => ((x + y) & 1) ? 'H' : 'L');
    s.drawLine(65, 26, 74, 35, 'L', 1.2);

    // Tapered sharpened wood cone & dark graphite tip
    s.fillPoly([[34, 57], [28, 69], [43, 66]], 'T');
    s.fillPoly([[34, 57], [28, 69], [36, 62]], 'C');
    s.fillPoly([[30.5, 64.5], [27.5, 70.5], [33.5, 68.5]], 'N');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(47, 86, 31, 3.5);
    return Object.assign({ id: 'notes_coloros', name: 'Notes', size: 96 }, s.finalize());
  }

  /* 8. RECORDER — Studio audio meter card with bold crimson/slate waveform bars & REC LED */
  function buildRecorder() {
    const s = createSprite({
      D: '#141B29', M: '#334155', G: '#7A889E', L: '#CBD5E1',
      S: CREAM_SH, C: CREAM, W: CREAM_HI,
      Q: '#9E1420', R: '#E82E3A', E: '#FF8585'
    });

    // Subtle tabletop meter stand foot (gives diegetic studio unit silhouette!)
    s.fillRoundRect(30, 77, 36, 6, 3, 'M');
    s.fillRect(34, 78, 28, 2, 'G');
    s.fillRect(42, 72, 12, 6, 'D');

    // Main pearl-cream studio meter body
    s.fillRoundRect(13, 18, 70, 56, 11, 'G');
    s.fillRoundRect(13, 15, 70, 56, 11, (x, y) => {
      const lit = (-(x - 16) * 0.25 - (y - 15) * 0.75) / 68 + 0.90;
      return dither(x, y, lit, ['S', 'C', 'W']);
    });
    // Tiny glowing REC LED indicator in upper-right corner
    s.fillCircle(73, 25, 2.8, 'Q');
    s.fillCircle(73, 25, 2.0, 'R');
    s.set(72.3, 24.3, 'W');
    // Subtle dark speaker vent dots on bottom-left
    [22, 26, 30].forEach((vx) => s.fillRect(vx, 65, 2, 2, 'G'));

    // Symmetric 7-bar audio waveform matching ColorOS Recorder
    const bars = [
      { x: 21, h: 12, red: false },
      { x: 29, h: 24, red: false },
      { x: 37, h: 36, red: true },
      { x: 45, h: 46, red: true },
      { x: 53, h: 32, red: true },
      { x: 61, h: 22, red: false },
      { x: 69, h: 12, red: false }
    ];
    const cy = 43;
    bars.forEach((b) => {
      const top = Math.round(cy - b.h / 2);
      // Slight relief shadow
      s.fillRoundRect(b.x + 1, top + 1.5, 5.5, b.h, 2.7, 'S');
      if (b.red) {
        s.fillRoundRect(b.x, top, 5.5, b.h, 2.7, (x, y) => x < b.x + 2 ? 'E' : y > cy + 8 ? 'Q' : 'R');
        s.fillRect(b.x + 1, top + 3, 1.5, Math.max(4, b.h * 0.35), 'W');
      } else {
        s.fillRoundRect(b.x, top, 5.5, b.h, 2.7, (x, y) => x < b.x + 2 ? 'M' : 'D');
        s.fillRect(b.x + 1, top + 3, 1.2, Math.max(3, b.h * 0.3), 'G');
      }
    });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 26, 3.5);
    return Object.assign({ id: 'recorder_coloros', name: 'Recorder', size: 96 }, s.finalize());
  }

  /* 9. VIDEOS — Coral-rose cinema play badge with rounded white play triangle */
  function buildVideos() {
    const s = createSprite({
      D: '#8C153B', M: '#C72452', B: '#F44868', L: '#FF8AA0', H: '#FFC7D2',
      S: CREAM_SH, C: CREAM, W: CREAM_HI
    });

    // Cinema 16:10 coral-rose badge body
    s.fillRoundRect(12, 20, 72, 58, 13, 'D');
    s.fillRoundRect(12, 16, 72, 58, 13, (x, y) => {
      const lit = (-(x - 14) * 0.32 - (y - 16) * 0.68) / 76 + 0.85;
      return dither(x, y, lit, ['D', 'M', 'B', 'L']);
    });
    // Subtle inner cinema halo circle
    s.fillCircle(48, 45, 22, 'L');
    s.fillCircle(48, 45, 20, (x, y) => {
      const lit = (-(x - 30) * 0.3 - (y - 26) * 0.7) / 40 + 0.82;
      return dither(x, y, lit, ['M', 'B', 'L']);
    });
    // Top rim highlight
    s.drawArc(25, 29, 11, 185, 265, 'H', 1.8);
    s.fillRect(26, 17, 44, 2, 'H');

    // Tiny film sprocket accents along left edge for cinema charm
    [29, 43, 57].forEach((sy) => s.fillRoundRect(16, sy, 4, 5, 1, 'D'));

    // Large crisp convex rounded cream-white play triangle (optically centered)
    const drawPlayTri = (ox, oy, ch) => {
      // Three corner circles defining a smooth convex hull + flat connecting quads
      const ax = 40 + ox, ay = 32 + oy;
      const bx = 40 + ox, by = 58 + oy;
      const cx = 63 + ox, cy = 45 + oy;
      const r = 3.0;
      s.fillPoly([[ax, ay], [cx, cy], [bx, by]], ch);
      s.drawLine(ax, ay, bx, by, ch, r * 2);
      s.drawLine(ax, ay, cx, cy, ch, r * 2);
      s.drawLine(bx, by, cx, cy, ch, r * 2);
    };
    drawPlayTri(1.6, 2.6, 'D');
    drawPlayTri(0, 0, (x, y) => y < 40 ? 'W' : y < 53 ? 'C' : 'S');
    s.fillRect(38.2, 33, 2, 23, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 3.5);
    return Object.assign({ id: 'videos_coloros', name: 'Videos', size: 96 }, s.finalize());
  }

  /* 10. CLONE PHONE — Overlapping emerald & royal-blue phones bridged by opposing white arrows */
  function buildClonePhone() {
    const s = createSprite({
      G: '#065F46', E: '#10B981', M: '#54E0A8',
      D: '#17378C', B: '#2563EB', L: '#6DB3FF',
      S: CREAM_SH, C: CREAM, W: CREAM_HI
    });

    // Rear right emerald-green smartphone card
    s.fillRoundRect(43, 18, 38, 56, 8, 'G');
    s.fillRoundRect(43, 14, 38, 56, 8, (x, y) => {
      const lit = (-(x - 43) * 0.35 - (y - 14) * 0.65) / 56 + 0.85;
      return dither(x, y, lit, ['G', 'E', 'M']);
    });
    s.fillRect(57, 18, 10, 2, 'G'); // earpiece notch

    // Subtle overlap drop shadow onto emerald phone
    s.fillRoundRect(18, 28, 37, 55, 8, 'G');

    // Front left royal-blue smartphone card
    s.fillRoundRect(15, 26, 38, 56, 8, 'D');
    s.fillRoundRect(15, 23, 38, 56, 8, (x, y) => {
      const lit = (-(x - 15) * 0.35 - (y - 23) * 0.65) / 56 + 0.88;
      return dither(x, y, lit, ['D', 'B', 'L']);
    });
    s.fillRect(29, 27, 10, 2, 'D'); // earpiece notch
    s.fillRect(27, 74, 14, 2, 'L'); // home indicator bar

    // Crisp opposing transfer arrows bridging both phones
    const drawArrows = (ox, oy, ch) => {
      // Top arrow →
      s.fillRoundRect(25 + ox, 39 + oy, 40, 6, 3, ch);
      s.drawLine(58 + ox, 34 + oy, 66 + ox, 42 + oy, ch, 5.5);
      s.drawLine(58 + ox, 50 + oy, 66 + ox, 42 + oy, ch, 5.5);
      // Bottom arrow ←
      s.fillRoundRect(31 + ox, 55 + oy, 40, 6, 3, ch);
      s.drawLine(38 + ox, 50 + oy, 30 + ox, 58 + oy, ch, 5.5);
      s.drawLine(38 + ox, 66 + oy, 30 + ox, 58 + oy, ch, 5.5);
    };
    drawArrows(1, 2.2, 'D');
    drawArrows(0, 0, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 30, 3.5);
    return Object.assign({ id: 'clone_phone', name: 'Clone Phone', size: 96 }, s.finalize());
  }

  /* 11. OSEE SCANNER — Iridescent indigo/violet/magenta prism with corner brackets & lens ring */
  function buildOseeScanner() {
    const s = createSprite({
      Y: '#F7C948', O: '#F07838', P: '#E03C8A', V: '#7C3AED', I: '#2E2A9E', B: '#3474F0',
      S: CREAM_SH, C: CREAM, W: CREAM_HI
    });

    // Iridescent prism rounded lens badge
    s.fillRoundRect(13, 17, 70, 66, 15, 'I');
    s.fillRoundRect(13, 13, 70, 66, 15, (x, y) => {
      // Diagonal spectrum: amber top-left -> coral/magenta -> violet -> cobalt bottom-right
      const t = ((x - 13) * 0.56 + (y - 13) * 0.44) / 70;
      return dither(x, y, t, ['Y', 'O', 'P', 'V', 'I', 'B']);
    });
    // Crisp top-left corner sheen
    s.drawArc(28, 28, 12, 180, 270, 'W', 1.8);

    // Subtle dark drop shadow behind viewfinder brackets + center ring
    const drawBrackets = (ox, oy, ch) => {
      // Top-left
      s.fillRoundRect(24 + ox, 24 + oy, 15, 6, 3, ch);
      s.fillRoundRect(24 + ox, 24 + oy, 6, 15, 3, ch);
      // Top-right
      s.fillRoundRect(57 + ox, 24 + oy, 15, 6, 3, ch);
      s.fillRoundRect(66 + ox, 24 + oy, 6, 15, 3, ch);
      // Bottom-left
      s.fillRoundRect(24 + ox, 62 + oy, 15, 6, 3, ch);
      s.fillRoundRect(24 + ox, 53 + oy, 6, 15, 3, ch);
      // Bottom-right
      s.fillRoundRect(57 + ox, 62 + oy, 15, 6, 3, ch);
      s.fillRoundRect(66 + ox, 53 + oy, 6, 15, 3, ch);
      // Central lens ring
      s.drawArc(48 + ox, 46 + oy, 12.2, 0, 360, ch, 6.0);
    };
    drawBrackets(1, 2, 'I');
    drawBrackets(0, 0, 'W');

    // Tiny glossy aperture glint inside ring
    s.fillCircle(44, 42, 2.2, 'C');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 32, 3.5);
    return Object.assign({ id: 'osee_scanner', name: 'OSee', size: 96 }, s.finalize());
  }

  /* 12. TRANSLATE — Overlapping royal-blue "文" & pearl-ivory "A" translation tiles */
  function buildTranslate() {
    const s = createSprite({
      D: '#153282', M: '#1F4EC4', B: '#347CF2', L: '#7AC0FF',
      S: CREAM_SH, C: CREAM, W: CREAM_HI
    });

    // Subtle curved swap guide ticks connecting the two cards
    s.drawArc(27, 29, 9, 180, 265, 'L', 2.4);
    s.drawArc(69, 67, 9, 0, 85, 'L', 2.4);

    // Back-right blue tile with crisp cream "文" glyph
    s.fillRoundRect(41, 18, 40, 40, 8, 'D');
    s.fillRoundRect(41, 15, 40, 40, 8, (x, y) => {
      const lit = (-(x - 41) * 0.3 - (y - 15) * 0.7) / 48 + 0.85;
      return dither(x, y, lit, ['D', 'M', 'B', 'L']);
    });
    // Crisp top border sheen
    s.fillRect(48, 16, 26, 1.5, 'W');

    // Hand-plotted crisp pixel "文" glyph centered at (61, 35)
    s.fillRect(60, 21, 3, 4, 'W');             // top stroke
    s.fillRect(51, 25, 21, 3, 'W');            // horizontal crossbar
    s.drawLine(67, 28, 53, 43, 'W', 2.8);      // right-to-left sweep
    s.drawLine(55, 29, 69, 43, 'W', 2.8);      // left-to-right sweep

    // Front-left pearl-ivory tile with royal-blue "A" glyph
    s.fillRoundRect(15, 41, 41, 41, 8, 'D');
    s.fillRoundRect(15, 38, 41, 41, 8, (x, y) => {
      const lit = (-(x - 15) * 0.25 - (y - 38) * 0.75) / 50 + 0.90;
      return dither(x, y, lit, ['S', 'C', 'W']);
    });

    // Crisp bold royal-blue "A" centered at (35.5, 58.5)
    s.drawLine(35.5, 46, 25.5, 70, 'M', 4.4);
    s.drawLine(35.5, 46, 45.5, 70, 'M', 4.4);
    s.fillRect(28.5, 60.5, 14, 4.0, 'M');
    s.fillCircle(35.5, 46.5, 2.2, 'B');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 31, 3.5);
    return Object.assign({ id: 'translate_coloros', name: 'Translate', size: 96 }, s.finalize());
  }

  /* 13. SCREEN LOCK — Standalone sculpted metallic silver/gunmetal padlock */
  function buildScreenLock() {
    const s = createSprite({
      D: '#192233', M: '#334155', G: '#64748B', L: '#A9B8CC', H: '#E2E8F0',
      S: CREAM_SH, C: CREAM, W: CREAM_HI,
      U: BRASS_SH, V: BRASS
    });

    // Thick metallic inverted-U shackle
    const shackleCx = 48, shackleCy = 32;
    for (let y = 10; y <= 46; y++) {
      for (let x = 25; x <= 71; x++) {
        let inside = false;
        if (y <= shackleCy) {
          const d = Math.hypot(x - shackleCx, y - shackleCy);
          if (d >= 11.2 && d <= 20.0) inside = true;
        } else {
          if ((x >= 28 && x <= 37) || (x >= 59 && x <= 68)) inside = true;
        }
        if (inside) {
          const shade = dither(x, y, (-(x - 28) * 0.45 - (y - 12) * 0.55) / 48 + 0.85, ['G', 'L', 'H', 'W']);
          s.set(x, y, shade);
        }
      }
    }
    // Dark collar rings where shackle enters lock body
    s.fillRect(28, 40, 9, 4, 'D');
    s.fillRect(59, 40, 9, 4, 'D');

    // Solid sculpted metallic lock body
    s.fillRoundRect(18, 44, 60, 38, 9, 'D');
    s.fillRoundRect(18, 41, 60, 37, 9, (x, y) => {
      const lit = (-(x - 18) * 0.28 - (y - 41) * 0.72) / 56 + 0.88;
      return dither(x, y, lit, ['G', 'L', 'C', 'W']);
    });
    // Crisp brushed metallic bevel lines
    s.fillRect(25, 42, 46, 2, 'W');
    s.fillRect(23, 74, 50, 3, 'M');

    // Subtle brass rivets in bottom corners
    s.fillCircle(26, 70, 2.0, 'U');
    s.set(25.5, 69.5, 'V');
    s.fillCircle(70, 70, 2.0, 'U');
    s.set(69.5, 69.5, 'V');

    // Crisp deep recessed keyhole
    s.fillCircle(48, 56, 5.6, 'D');
    s.fillPoly([[44.8, 59], [51.2, 59], [49.8, 71.5], [46.2, 71.5]], 'D');
    s.set(45.5, 53.8, 'G');
    // Subtle left brushed metallic sheen
    s.fillRect(20, 48, 2, 20, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 3.5);
    return Object.assign({ id: 'screen_lock', name: 'Screen Lock', size: 96 }, s.finalize());
  }

  /* 14. PHONE MANAGER — Standalone emerald heraldic shield with white face & emerald bolt */
  function buildPhoneManager() {
    const s = createSprite({
      D: '#045C40', M: '#059669', B: '#10B981', L: '#5EE8B2',
      S: CREAM_SH, C: CREAM, W: CREAM_HI
    });

    // Parametric heraldic shield mask
    const inShield = (x, y, pad) => {
      const cx = 48;
      const top = 12 + pad * 1.1;
      const bot = 83 - pad * 1.25;
      if (y < top || y > bot) return false;
      const halfTop = 32 - pad;
      const shoulderY = 23 + pad * 0.7;
      // Gently peaked top crown
      const peakY = top + (Math.abs(x - cx) / Math.max(1, halfTop)) * (shoulderY - top);
      if (y < peakY) return false;
      // Straight upper sides curving to shield point at bottom
      const curveStart = 44;
      if (y <= curveStart) {
        return Math.abs(x - cx) <= halfTop;
      }
      const t = (y - curveStart) / Math.max(1, bot - curveStart);
      const maxW = halfTop * Math.pow(1 - t, 0.76);
      return Math.abs(x - cx) <= maxW;
    };

    // Outer vivid emerald shield body
    for (let y = 10; y <= 85; y++) {
      for (let x = 14; x <= 82; x++) {
        if (inShield(x, y, 0)) {
          const lit = (-(x - 16) * 0.35 - (y - 12) * 0.65) / 72 + 0.85;
          s.set(x, y, dither(x, y, lit, ['D', 'M', 'B', 'L']));
        }
      }
    }

    // Inset glossy pearl-cream inner shield face
    for (let y = 15; y <= 78; y++) {
      for (let x = 19; x <= 77; x++) {
        if (inShield(x, y, 6.5)) {
          const lit = (-(x - 22) * 0.3 - (y - 18) * 0.7) / 62 + 0.88;
          s.set(x, y, dither(x, y, lit, ['S', 'C', 'W']));
        }
      }
    }

    // Sharp emerald lightning bolt slicing down the center
    s.fillPoly([[53, 27], [36, 51], [47, 51], [43, 69], [61, 44], [49, 44]], (x, y) => {
      return y < 44 ? 'B' : x < 48 ? 'M' : 'D';
    });
    // Crisp specular edge along top-left bolt facet
    s.drawLine(51, 29, 39, 48, 'L', 1.4);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 20, 3.5);
    return Object.assign({ id: 'phone_manager', name: 'Phone Manager', size: 96 }, s.finalize());
  }

  /* 15. MESSAGES — Twin overlapping emerald speech bubbles with typing dots */
  function buildMessages() {
    const s = createSprite({
      D: '#0E5C2F', M: '#16A34A', B: '#22C55E', L: '#7BF0A2',
      S: CREAM_SH, C: CREAM, W: CREAM_HI
    });

    // Rear right lighter mint-emerald speech bubble + lower-right tail
    s.fillRoundRect(39, 17, 45, 34, 10, 'M');
    s.fillRoundRect(39, 15, 45, 34, 10, (x, y) => {
      const lit = (-(x - 39) * 0.3 - (y - 15) * 0.7) / 48 + 0.88;
      return dither(x, y, lit, ['M', 'B', 'L']);
    });
    s.fillPoly([[66, 46], [77, 58], [76, 44]], 'M');

    // Slight shadow between bubbles
    s.fillRoundRect(15, 33, 50, 37, 11, 'D');

    // Front left hero emerald speech bubble + pointed lower-left tail
    s.fillRoundRect(13, 30, 50, 37, 11, (x, y) => {
      const lit = (-(x - 13) * 0.35 - (y - 30) * 0.65) / 52 + 0.86;
      return dither(x, y, lit, ['D', 'M', 'B', 'L']);
    });
    s.fillPoly([[20, 62], [17, 79], [36, 65]], (x, y) => y < 69 ? 'M' : 'D');
    // Glossy top-left bubble rim highlight
    s.drawArc(24, 41, 9, 180, 270, 'W', 1.8);
    s.fillRect(24, 31, 28, 2, 'L');

    // Three crisp cream typing dots inside front bubble
    [27, 38, 49].forEach((dx) => {
      s.fillCircle(dx + 0.5, 50.0, 3.6, 'D');
      s.fillCircle(dx, 48.5, 3.6, 'W');
      s.fillCircle(dx + 0.6, 49.4, 2.2, 'C');
    });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(46, 86, 30, 3.5);
    return Object.assign({ id: 'messages_coloros', name: 'Messages', size: 96 }, s.finalize());
  }

  /* 16. CONTACTS — Emerald ID portrait badge with lanyard slot & glossy cream silhouette */
  function buildContacts() {
    const s = createSprite({
      D: '#0E5C2F', M: '#16A34A', B: '#22C55E', L: '#7BF0A2',
      S: CREAM_SH, C: CREAM, W: CREAM_HI
    });

    // Vertical ID badge card silhouette
    s.fillRoundRect(18, 15, 60, 68, 12, 'D');
    s.fillRoundRect(18, 12, 60, 67, 12, (x, y) => {
      const lit = (-(x - 18) * 0.32 - (y - 12) * 0.68) / 70 + 0.86;
      return dither(x, y, lit, ['D', 'M', 'B', 'L']);
    });
    // Crisp top specular highlight
    s.fillRect(29, 13, 38, 2, 'L');
    // Subtle diegetic lanyard punch-slot at top edge
    s.fillRoundRect(40, 18, 16, 4.5, 2.2, 'D');
    s.fillRect(42, 22, 12, 1, 'L');

    // Contact portrait drop shadow (clipped cleanly inside badge bounds)
    s.fillCircle(49.5, 40.5, 11.5, 'D');
    for (let y = 55; y <= 75; y++) {
      for (let x = 27; x <= 72; x++) {
        const nx = (x - 49.5) / 21.5;
        const ny = (y - 72) / 16.5;
        if (nx * nx + ny * ny <= 1.0) s.set(x, y, 'D');
      }
    }

    // Glossy cream-white head circle
    s.fillCircle(48, 39, 11.5, (x, y) => {
      const lit = (-(x - 38) * 0.35 - (y - 29) * 0.65) / 24 + 0.85;
      return dither(x, y, lit, ['S', 'C', 'W']);
    });
    s.drawArc(48, 39, 8.8, 200, 275, 'W', 1.4);

    // Sculpted head-and-shoulders bust cropped cleanly inside badge bottom
    for (let y = 53; y <= 73; y++) {
      for (let x = 25; x <= 71; x++) {
        const nx = (x - 48) / 21.5;
        const ny = (y - 71) / 16.5;
        if (nx * nx + ny * ny <= 1.0) {
          const lit = (-(x - 28) * 0.3 - (y - 54) * 0.7) / 42 + 0.86;
          s.set(x, y, dither(x, y, lit, ['S', 'C', 'W']));
        }
      }
    }
    // Flat clean rounded lower edge on shoulders
    s.fillRect(28, 72, 40, 2, 'S');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 3.5);
    return Object.assign({ id: 'contacts_coloros', name: 'Contacts', size: 96 }, s.finalize());
  }

  root.PIXEL_CITY_DRAWER_COLOROS = [
    buildCalculator(),
    buildCalendar(),
    buildClock(),
    buildCompass(),
    buildMyFiles(),
    buildPhotos(),
    buildNotes(),
    buildRecorder(),
    buildVideos(),
    buildClonePhone(),
    buildOseeScanner(),
    buildTranslate(),
    buildScreenLock(),
    buildPhoneManager(),
    buildMessages(),
    buildContacts()
  ];
})(typeof window !== 'undefined' ? window : globalThis);
