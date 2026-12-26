/* ============================================================================
 * Obsidian Launcher — Theme #2: Nocturne 8-Bit
 * 19 Bespoke 96×96 Diegetic Page 1 Icons (Home & Smart Devices, AI, Mail & Util)
 * Uses window.PixelSpriteLib. Exposes window.PIXEL_CITY_P1_HOME_AI_UTIL.
 * ============================================================================ */
(function (root) {
  'use strict';

  const L = root.PixelSpriteLib;
  if (!L) throw new Error('Load pixel_city_sprite_lib.js before pixel_city_p1_home_ai_util.js');
  const { CREAM_HI, CREAM, CREAM_SH, BRASS_HI, BRASS, BRASS_SH, dither, createSprite } = L;

  /* ------------------------------------------------------------------------
   * HOME & SMART DEVICES (10)
   * ------------------------------------------------------------------------ */

  /* 1. MYGATE — Sky-cyan -> ivory -> sunny-gold beveled security badge with bold dark m/g blocks */
  function buildMyGate() {
    const s = createSprite({
      D: '#101528', N: '#1E284A', B: '#394D85',
      T: '#2FA6E6', Q: '#7CE3FF',
      S: CREAM_SH, C: CREAM, W: CREAM_HI,
      R: '#C4841D', G: '#F2B830', Y: '#FFE073'
    });
    const faceShade = (x, y) => {
      const t = ((x - 14) * 0.45 + (y - 14) * 0.55) / 64;
      return dither(x, y, t, ['T', 'Q', 'W', 'C', 'Y', 'G']);
    };

    // Beveled enamel security badge body
    s.fillRoundRect(14, 18, 68, 61, 15, 'R');
    s.fillRoundRect(14, 14, 68, 60, 15, faceShade);
    // Crisp recessed inner frame & moonlit top-left highlight
    s.drawArc(29, 29, 13, 180, 270, 'W', 2);
    s.fillRect(28, 16, 40, 2, 'W');

    // Bold dark obsidian geometric m / g square blocks (matching MyGate mark)
    // Top-left vertical stem
    s.fillRoundRect(29, 32, 9, 13, 3, 'D');
    s.fillRect(31, 33, 5, 2, 'B');
    // Top-right arch bar + twin legs
    s.fillRoundRect(36, 24, 31, 9, 3, 'D');
    s.fillRoundRect(43, 28, 8, 17, 3, 'D');
    s.fillRoundRect(59, 28, 8, 17, 3, 'D');
    s.fillRect(38, 25, 27, 2, 'B');

    // Bottom-left hollow square block
    s.fillRoundRect(29, 49, 24, 18, 4, 'D');
    s.fillRoundRect(36, 54, 10, 8, 2, faceShade);
    s.fillRect(31, 50, 19, 2, 'B');

    // Bottom-right inverted-L block
    s.fillRoundRect(56, 49, 13, 8, 3, 'D');
    s.fillRoundRect(56, 49, 8, 18, 3, 'D');
    s.fillRect(58, 50, 9, 2, 'B');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 31, 4);
    return s.finalize();
  }

  /* 2. BELONG — Ivory-cream house-roof badge with warm golden chevron & dark BE */
  function buildBeLong() {
    const s = createSprite({
      D: '#12172E', N: '#263259',
      S: CREAM_SH, C: CREAM, W: CREAM_HI,
      R: BRASS_SH, G: BRASS, A: '#E89B3C', Q: BRASS_HI
    });
    const ivoryShade = (x, y) => dither(x, y, (-(x - 22) * 0.35 - (y - 24) * 0.65) / 56 + 0.86, ['S', 'C', 'W']);

    // Warm brass chimney on right roof slope
    s.fillRoundRect(60, 21, 9, 15, 2, 'R');
    s.fillRect(61, 21, 7, 3, 'Q');

    // Ivory-cream house walls & stepped stone base
    s.fillRoundRect(22, 39, 52, 38, 4, ivoryShade);
    s.fillRect(20, 73, 56, 5, 'S');
    s.fillRect(20, 76, 56, 2, 'N');

    // Warm golden pitched roof chevron
    const roofShade = (x, y) => dither(x, y, (-(x - 16) * 0.42 - (y - 14) * 0.58) / 56 + 0.78, ['R', 'G', 'A', 'Q']);
    s.fillPoly([[12, 44], [48, 13], [84, 44], [77, 51], [48, 25], [19, 51]], roofShade);
    s.drawLine(14, 43, 48, 14, 'W', 2);

    // Crisp dark BE monogram on cream facade
    s.drawPixelText('BE', 48, 47, 3, 'D', { gap: 3 });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 30, 4);
    return s.finalize();
  }

  /* 3. ECOVACS — Cobalt-blue robot vacuum disc with glowing cyan bumper arcs & twin-bracket E crest */
  function buildEcovacs() {
    const s = createSprite({
      D: '#0A1E4D', N: '#123A8C', M: '#1D5FD4', B: '#3489F5', L: '#6AC4FF', Q: '#B5F6FF',
      S: CREAM_SH, C: CREAM, W: CREAM_HI
    });

    // Outer deep-cobalt robot chassis + glossy cobalt face
    s.fillCircle(48, 49, 33, 'D');
    s.fillCircle(48, 46, 32, (x, y) => dither(x, y, (-(x - 24) * 0.35 - (y - 20) * 0.65) / 60 + 0.78, ['D', 'N', 'M', 'B']));
    s.drawArc(48, 46, 29, 205, 265, 'L', 2);

    // Top & bottom glowing cyan-to-ivory curved bumper arcs
    s.drawArc(48, 46, 22, 222, 318, 'L', 3.6);
    s.drawArc(48, 46, 22, 232, 285, 'W', 1.8);
    s.drawArc(48, 46, 22, 42, 138, 'L', 3.6);
    s.drawArc(48, 46, 22, 102, 136, 'W', 1.8);

    // Crisp ivory/cyan Ecovacs C-bracket + inner horizontal capsule pill
    for (let py = 33; py <= 59; py++) {
      for (let px = 34; px <= 62; px++) {
        const dx = px - 47, dy = py - 46;
        const dist = Math.hypot(dx, dy);
        if (dist >= 6.0 && dist <= 12.6) {
          // Open on the right side with crisp horizontal/angled tips
          if (dx > 2 && Math.abs(dy) < 6.0) continue;
          if (dx > 8.5 - Math.abs(dy) * 0.35 && Math.abs(dy) > 5.5) continue;
          s.set(px, py, py < 46 ? 'W' : dither(px, py, (py - 46) / 14, ['W', 'C', 'L']));
        }
      }
    }
    // Inner rounded horizontal capsule pill inside the E
    s.fillRoundRect(45, 43, 13, 6, 3, 'W');
    s.fillRect(47, 47, 9, 2, 'L');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 31, 4);
    return s.finalize();
  }

  /* 4. WIZ — Cobalt-blue glowing smart LED bulb with bright cyan/cream filament glow & brass base */
  function buildWiZ() {
    const s = createSprite({
      D: '#12172E', N: '#18306E', M: '#2552B0', B: '#4285EB', L: '#75C6FF', Q: '#B5F6FF',
      C: CREAM, W: CREAM_HI,
      R: BRASS_SH, G: BRASS, Y: BRASS_HI
    });
    const bulbShade = (x, y) => dither(x, y, (-(x - 30) * 0.35 - (y - 18) * 0.65) / 52 + 0.78, ['N', 'M', 'B', 'L']);

    // Bulb glass dome & tapered neck
    s.fillPoly([[29, 44], [67, 44], [60, 62], [36, 62]], bulbShade);
    s.fillCircle(48, 37, 23, bulbShade);

    // Bright cyan/cream luminous filament core
    s.fillCircle(48, 39, 12.5, (x, y) => dither(x, y, 1 - Math.hypot(x - 48, y - 39) / 13.5, ['B', 'L', 'Q']));
    s.drawLine(44, 58, 44, 41, 'C', 2);
    s.drawLine(52, 58, 52, 41, 'C', 2);
    s.drawArc(48, 38, 6.5, 180, 360, 'W', 2.4);
    s.fillCircle(48, 38, 3.2, 'W');

    // Upper-left specular glass reflection
    s.drawArc(48, 37, 19, 200, 248, 'W', 2.4);

    // Collar & ribbed brass Edison screw base
    s.fillRoundRect(35, 61, 26, 4, 1.5, 'D');
    s.fillRoundRect(37, 64, 22, 13, 3, (x, y) => ((y % 4) < 2 ? (x < 46 ? 'Y' : 'G') : 'R'));
    s.fillRoundRect(42, 77, 12, 4, 2, 'D');
    s.fillRect(44, 78, 5, 2, 'N');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 18, 4);
    return s.finalize();
  }

  /* 5. SMARTTHINGS — Sky-cyan connected molecular hub ring with 3 glowing orbital nodes */
  function buildSmartThings() {
    const s = createSprite({
      D: '#12172E', N: '#144269', M: '#1E70AD', B: '#35A9E3', L: '#75DAFF', Q: '#BDF4FF',
      C: CREAM, W: CREAM_HI
    });
    const cyanShade = (x, y) => dither(x, y, (-(x - 24) * 0.38 - (y - 20) * 0.62) / 56 + 0.80, ['N', 'M', 'B', 'L']);

    // Outer molecular hub ring (open center)
    s.fillCircle(48, 48, 25, cyanShade);
    s.clearCircle(48, 48, 15.5);

    // 3 radial molecular spokes connecting center hub to 3 orbital nodes
    const nodes = [
      [48, 19],
      [23, 62],
      [73, 62]
    ];
    nodes.forEach(([nx, ny]) => {
      s.drawLine(48, 48, nx, ny, 'M', 4);
      s.drawLine(48, 48, nx, ny, 'L', 2);
    });

    // Central luminous hub core
    s.fillCircle(48, 48, 9.5, 'N');
    s.fillCircle(48, 48, 8, (x, y) => dither(x, y, (-(x - 44) - (y - 44)) / 14 + 0.62, ['M', 'B', 'L', 'Q']));
    s.fillCircle(46, 46, 2.5, 'W');

    // 3 glowing orbital nodes
    nodes.forEach(([nx, ny]) => {
      s.fillCircle(nx, ny, 9.2, 'N');
      s.fillCircle(nx, ny, 7.6, (x, y) => dither(x, y, (-(x - (nx - 3)) - (y - (ny - 3))) / 13 + 0.65, ['M', 'B', 'L', 'Q']));
      s.fillCircle(nx - 2, ny - 2, 2.2, 'W');
    });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 29, 4);
    return s.finalize();
  }

  /* 6. WIPRO NEXT — Pearl-ivory medallion with crisp dark-navy WIPRO & open C-arc rainbow dot burst */
  function buildWiproNext() {
    const s = createSprite({
      S: CREAM_SH, C: CREAM, W: CREAM_HI,
      D: '#1A134A', N: '#262C7A',
      G: '#3EB54A', T: '#14A6B8', B: '#1D62D6', P: '#9E3BC8', R: '#E0324A', O: '#F27E2C', Y: '#F5C430'
    });

    // Lower beveled puck rim & clean warm pearl disk face
    s.fillCircle(48, 50, 32, 'S');
    s.fillCircle(48, 46, 32, (x, y) => dither(x, y, (-(x - 24) * 0.35 - (y - 20) * 0.65) / 60 + 0.88, ['S', 'C', 'W']));

    // Crisp deep-indigo WIPRO wordmark on left-center (clean separation from dot arc)
    s.drawPixelText('WIPRO', 32, 43, 2, 'D', { font: '3x5', gap: 1 });

    // Open C-shaped multi-ring rainbow dot burst wrapping top -> right -> bottom
    const sweepCols = ['G', 'G', 'T', 'T', 'B', 'B', 'P', 'P', 'R', 'O', 'Y'];
    sweepCols.forEach((col, i) => {
      const deg = -126 + i * 25.2;
      const a = (deg * Math.PI) / 180;
      const ox = Math.round(54 + Math.cos(a) * 22);
      const oy = Math.round(46 + Math.sin(a) * 22);
      s.fillCircle(ox, oy, 2.5, col);
    });
    const midCols = ['G', 'T', 'T', 'B', 'B', 'P', 'R', 'O', 'Y'];
    midCols.forEach((col, i) => {
      const deg = -112 + i * 28;
      const a = (deg * Math.PI) / 180;
      const mx = Math.round(55 + Math.cos(a) * 15.5);
      const my = Math.round(46 + Math.sin(a) * 15.5);
      s.fillCircle(mx, my, 1.9, col);
    });
    const innerCols = ['T', 'B', 'P', 'R', 'O'];
    innerCols.forEach((col, i) => {
      const deg = -72 + i * 36;
      const a = (deg * Math.PI) / 180;
      const ix = Math.round(56 + Math.cos(a) * 9.5);
      const iy = Math.round(46 + Math.sin(a) * 9.5);
      s.fillCircle(ix, iy, 1.4, col);
    });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 31, 4);
    return s.finalize();
  }

  /* 7. ATOMBERG — Warm golden-amber beveled house badge with bold obsidian house frame & a-swirl */
  function buildAtomberg() {
    const s = createSprite({
      D: '#7A4208', R: '#B86A14', G: '#F2A318', Y: '#FFD147', Q: '#FFE891',
      N: '#111626', M: '#273154', W: CREAM_HI
    });

    // Warm golden-amber beveled rounded badge
    s.fillRoundRect(14, 18, 68, 61, 14, 'D');
    s.fillRoundRect(14, 14, 68, 60, 14, (x, y) => dither(x, y, (-(x - 14) * 0.32 - (y - 14) * 0.68) / 68 + 0.84, ['R', 'G', 'Y', 'Q']));
    s.fillRect(26, 16, 44, 2, 'Q');

    // Bold obsidian house outline (pitched roof + rounded lower corners)
    s.drawLine(48, 22, 23, 41, 'N', 4.6);
    s.drawLine(48, 22, 73, 41, 'N', 4.6);
    s.drawLine(23, 41, 23, 61, 'N', 4.6);
    s.drawLine(73, 41, 73, 61, 'N', 4.6);
    s.drawArc(29, 61, 6, 90, 180, 'N', 4.6);
    s.drawArc(67, 61, 6, 0, 90, 'N', 4.6);
    s.drawLine(29, 67, 67, 67, 'N', 4.6);
    // Subtle moonlit edge on upper roof slope
    s.drawLine(25, 40, 48, 22, 'M', 1.5);

    // Signature Atomberg lowercase 'a' swirl + center hub dot (open gap on upper-left)
    // Upper arched hood curving down-right
    s.drawArc(48, 41, 9.2, 222, 355, 'N', 5.2);
    s.fillCircle(42, 34, 3.0, 'N');
    s.fillRoundRect(53, 39, 6, 8, 2, 'N');
    // Lower C-bowl wrapping left -> bottom -> right (open at top-right, clear gap from hood)
    s.fillRoundRect(36, 44, 5, 11, 2, 'N');
    s.drawArc(47, 51, 9.2, 65, 185, 'N', 4.6);
    s.fillRoundRect(47, 57, 13, 5, 2, 'N');
    // Central dark circular dot
    s.fillCircle(48, 50, 3.8, 'N');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 31, 4);
    return s.finalize();
  }

  /* 8. MIRAIE — Pearl-silver smart AC/home remote tile with cobalt blue indicator wave & M */
  function buildMirAIe() {
    const s = createSprite({
      D: '#12172E', N: '#1D294D', A: '#6E7C99', L: '#A7B4CC',
      S: CREAM_SH, C: CREAM, W: CREAM_HI,
      B: '#2665D9', T: '#4DA6FF', Q: '#A8EAFF'
    });

    // Top IR emitter lens bump
    s.fillRoundRect(41, 12, 14, 6, 3, 'N');
    s.fillRect(45, 13, 6, 2, 'T');

    // Pearl-silver remote chassis with bottom bevel
    s.fillRoundRect(23, 18, 50, 62, 8, 'A');
    s.fillRoundRect(23, 16, 50, 59, 8, (x, y) => dither(x, y, (-(x - 23) * 0.35 - (y - 16) * 0.65) / 65 + 0.85, ['L', 'S', 'C', 'W']));

    // Recessed twilight OLED screen
    s.fillRoundRect(28, 22, 40, 23, 4, 'D');

    // Glowing cobalt-blue indicator wave inside OLED window
    for (let x = 31; x <= 64; x++) {
      const waveY = Math.round(33.5 + Math.sin((x - 31) * 0.28) * 5.2);
      s.fillRect(x, waveY - 1, 1, 3, 'B');
      s.set(x, waveY, x % 4 === 0 ? 'Q' : 'T');
    }
    s.fillCircle(63, 26, 1.5, 'Q');

    // Crisp cobalt-indigo M monogram + flanking tactile control dots
    s.drawPixelText('M', 48, 49, 3, 'B');
    s.fillCircle(33, 60, 2.5, 'A');
    s.fillCircle(63, 60, 2.5, 'A');
    s.set(32, 59, 'W');
    s.set(62, 59, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 24, 4);
    return s.finalize();
  }

  /* 9. ALEXA — Obsidian smart-speaker puck with glowing cyan top LED ring */
  function buildAlexa() {
    const s = createSprite({
      D: '#12172E', N: '#1C2445', M: '#2E3B6B', L: '#4D619E',
      T: '#17669C', B: '#2AB5ED', Q: '#8FF0FF', W: CREAM_HI
    });

    // Cylindrical lower obsidian fabric body
    s.fillEllipse(48, 63, 33, 15.5, (x, y) => dither(x, y, (-(x - 24) * 0.45 - (y - 48) * 0.25) / 56 + 0.65, ['D', 'N', 'M']));
    s.fillRect(15, 36, 66, 27, (x, y) => {
      const mesh = ((x + y) & 1) === 0 ? 0.08 : -0.05;
      return dither(x, y, (-(x - 20) * 0.45 - (y - 36) * 0.2) / 58 + 0.68 + mesh, ['D', 'N', 'M', 'L']);
    });

    // Glowing electric-cyan LED top bezel
    s.fillEllipse(48, 36, 33, 15.5, (x, y) => dither(x, y, (-(x - 26) * 0.35 - (y - 22) * 0.65) / 48 + 0.72, ['T', 'B', 'Q', 'W']));

    // Obsidian inner top deck & 4 subtle mic pinholes
    s.fillEllipse(48, 36, 25.5, 11, (x, y) => dither(x, y, (-(x - 30) - (y - 28)) / 42 + 0.52, ['D', 'N', 'M']));
    [[48, 30], [48, 42], [35, 36], [61, 36]].forEach(([mx, my]) => s.set(mx, my, 'L'));

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 32, 4);
    return s.finalize();
  }

  /* 10. GOOGLE HOME — Minimalist pitched-roof ivory cottage outline with 4-color roof/wall accents */
  function buildGoogleHome() {
    const s = createSprite({
      S: CREAM_SH, C: CREAM, W: CREAM_HI, D: '#12172E',
      R: '#D94848', L: '#F2796D',
      Y: '#E6A635', Q: '#FAD165',
      G: '#2E9E5B', E: '#61D48B',
      B: '#346CE0', T: '#6BA4FF'
    });

    // Ivory-cream pitched-roof cottage base silhouette
    s.fillPoly([[14, 44], [48, 15], [82, 44], [75, 48], [75, 77], [21, 77], [21, 48]], (x, y) => dither(x, y, (-(x - 20) * 0.35 - (y - 20) * 0.65) / 60 + 0.88, ['S', 'C', 'W']));

    // 4-color Google architectural roof & wall accent beams
    // Left roof: Red
    s.fillPoly([[14, 44], [48, 15], [48, 25], [20, 49]], (x, y) => y < 32 ? 'L' : 'R');
    // Right roof: Amber Gold
    s.fillPoly([[48, 15], [82, 44], [76, 49], [48, 25]], (x, y) => y < 32 ? 'Q' : 'Y');
    // Left wall: Emerald Green
    s.fillRect(21, 46, 9, 31, (x, y) => x < 25 ? 'E' : 'G');
    // Right wall & sill: Cobalt Blue
    s.fillRect(66, 46, 9, 31, (x, y) => x < 70 ? 'T' : 'B');
    s.fillRect(21, 69, 54, 8, (x, y) => y < 72 ? 'T' : 'B');

    // Crisp ivory trim dividing beams & dark twilight cottage interior doorway
    s.fillPoly([[36, 48], [48, 37], [60, 48], [60, 69], [36, 69]], 'D');
    s.fillCircle(48, 53, 3.2, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 29, 4);
    return s.finalize();
  }

  /* ------------------------------------------------------------------------
   * AI (4)
   * ------------------------------------------------------------------------ */

  /* 11. CHATGPT — Warm-ivory 6-petal rosette medallion with crisp monochrome obsidian-slate OpenAI knot */
  function buildChatGPT() {
    const s = createSprite({
      D: '#141826', N: '#262E44', M: '#3E4A6B',
      S: CREAM_SH, C: CREAM, W: CREAM_HI
    });
    const ivoryShade = (x, y) => dither(x, y, (-(x - 22) * 0.35 - (y - 18) * 0.65) / 60 + 0.88, ['S', 'C', 'W']);

    // Beveled warm-ivory 6-petal rosette medallion backing (zero green)
    for (let i = 0; i < 6; i++) {
      const a = ((i * 60 - 90) * Math.PI) / 180;
      s.fillCircle(48 + Math.cos(a) * 16.5, 49 + Math.sin(a) * 16.5, 16.5, 'S');
    }
    for (let i = 0; i < 6; i++) {
      const a = ((i * 60 - 90) * Math.PI) / 180;
      s.fillCircle(48 + Math.cos(a) * 16.5, 46 + Math.sin(a) * 16.5, 16.5, ivoryShade);
    }
    s.fillCircle(48, 46, 24, ivoryShade);
    s.drawArc(48, 46, 29, 195, 260, 'W', 2);

    // Monochrome obsidian-slate OpenAI hexagonal bloom rosette knot
    const hexR = 7.4;
    for (let i = 0; i < 6; i++) {
      const a0 = ((i * 60 - 90) * Math.PI) / 180;
      const a1 = (((i + 1) * 60 - 90) * Math.PI) / 180;
      const vx0 = 48 + Math.cos(a0) * hexR;
      const vy0 = 46 + Math.sin(a0) * hexR;
      const vx1 = 48 + Math.cos(a1) * hexR;
      const vy1 = 46 + Math.sin(a1) * hexR;

      // Tangent direction extending outward along edge vx0 -> vx1
      const dx = vx1 - vx0, dy = vy1 - vy0;
      const len = Math.hypot(dx, dy);
      const ux = dx / len, uy = dy / len;
      const nx = -uy, ny = ux; // outward normal for CW/CCW

      const endX = vx1 + ux * 9.5;
      const endY = vy1 + uy * 9.5;
      const arcCx = 48 + Math.cos((a0 + a1) / 2) * 14.2;
      const arcCy = 46 + Math.sin((a0 + a1) / 2) * 14.2;
      const col = (i === 0 || i === 4 || i === 5) ? 'D' : 'N';

      s.drawLine(vx0, vy0, endX, endY, col, 3.3);
      s.drawArc(arcCx, arcCy, 9.2, i * 60 - 125, i * 60 + 25, col, 3.3);
    }
    // Crisp open warm-ivory central hexagon core
    const hexPts = [];
    for (let i = 0; i < 6; i++) {
      const a = ((i * 60 - 90) * Math.PI) / 180;
      hexPts.push([48 + Math.cos(a) * 5.2, 46 + Math.sin(a) * 5.2]);
    }
    s.fillPoly(hexPts, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 29, 4);
    return s.finalize();
  }

  /* 12. CLAUDE — Warm terracotta-clay sunburst asterisk flower radiating 10 clean rays */
  function buildClaude() {
    const s = createSprite({
      D: '#6E2616', M: '#A84229', B: '#D4613F', L: '#ED8E68', H: '#F7BD9E',
      C: CREAM, W: CREAM_HI
    });
    const terraShade = (x, y) => dither(x, y, (-(x - 24) * 0.35 - (y - 18) * 0.65) / 58 + 0.82, ['D', 'M', 'B', 'L', 'H']);

    // 10 clean radiating sunburst rays
    for (let i = 0; i < 10; i++) {
      const deg = i * 36 - 90;
      const a = (deg * Math.PI) / 180;
      const perp = a + Math.PI / 2;
      const len = (i % 2 === 0) ? 32 : 29;
      const tipX = 48 + Math.cos(a) * len;
      const tipY = 47 + Math.sin(a) * len;
      const baseW = 4.0;
      const tipW = 1.9;
      s.fillPoly([
        [48 + Math.cos(perp) * baseW, 47 + Math.sin(perp) * baseW],
        [tipX + Math.cos(perp) * tipW, tipY + Math.sin(perp) * tipW],
        [tipX - Math.cos(perp) * tipW, tipY - Math.sin(perp) * tipW],
        [48 - Math.cos(perp) * baseW, 47 - Math.sin(perp) * baseW]
      ], terraShade);
      s.fillCircle(tipX, tipY, tipW, terraShade);
    }

    // Central terracotta hub with warm cream-clay highlight
    s.fillCircle(48, 47, 10.5, terraShade);
    s.fillCircle(45.5, 44.5, 3, 'C');
    s.set(45, 44, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 26, 4);
    return s.finalize();
  }

  /* 13. GROK — Luminous pearl-silver orbital C-ring sliced by sharp tapered warm-ivory slash */
  function buildGrok() {
    const s = createSprite({
      D: '#101526', N: '#1E2744', M: '#5A6B94', L: '#A7B5D6',
      S: CREAM_SH, C: CREAM, W: CREAM_HI
    });

    // High-contrast pearl-silver orbital C-ring (open upper-right gap matching Grok)
    for (let py = 18; py <= 76; py++) {
      for (let px = 19; px <= 77; px++) {
        const dx = px - 47, dy = py - 47;
        const dist = Math.hypot(dx, dy);
        if (dist >= 16 && dist <= 26.5) {
          const ang = Math.atan2(dy, dx) * (180 / Math.PI);
          if (ang >= -40 && ang <= 6) continue;
          s.set(px, py, dither(px, py, (-(px - 22) * 0.35 - (py - 20) * 0.65) / 50 + 0.78, ['M', 'L', 'C', 'W']));
        }
      }
    }

    // Dark channel separating the diagonal slash from the ring
    s.drawLine(17, 74, 76, 18, 'D', 9.0);

    // Crisp tapered warm-ivory diagonal slash from bottom-left to needle tip top-right
    s.fillPoly([[14, 76], [23, 76], [80, 17], [78, 15], [14, 72]], (x, y) => y < 38 ? 'W' : x > 42 ? 'C' : 'L');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* 14. GEMINI — Floating radiant 4-point pixel star diamond shaded sky-blue -> violet -> coral -> gold */
  function buildGemini() {
    const s = createSprite({
      D: '#1A244D', B: '#3C8CE8', L: '#75C6FF',
      V: '#885CE6', P: '#C968B0',
      R: '#E86876', O: '#F29A52', G: '#F5CA5B',
      C: CREAM, W: CREAM_HI
    });

    // Radiant 4-point astroid star diamond
    const R = 34;
    for (let y = 12; y <= 82; y++) {
      for (let x = 12; x <= 84; x++) {
        const dx = Math.abs(x - 48) / R;
        const dy = Math.abs(y - 47) / R;
        if (Math.pow(dx, 0.62) + Math.pow(dy, 0.62) <= 1.0) {
          const dist = Math.hypot(x - 48, y - 47);
          if (dist < 6.5) {
            s.set(x, y, dist < 3.2 ? 'W' : 'C');
          } else {
            const t = ((x - 16) * 0.55 + (y - 14) * 0.45) / 64;
            s.set(x, y, dither(x, y, t, ['L', 'B', 'V', 'P', 'R', 'O', 'G']));
          }
        }
      }
    }

    // Companion floating tiny sparkle starlet at top-right
    s.fillPoly([[75, 16], [77, 21], [82, 23], [77, 25], [75, 30], [73, 25], [68, 23], [73, 21]], 'G');
    s.set(75, 23, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 22, 4);
    return s.finalize();
  }

  /* ------------------------------------------------------------------------
   * MAIL & UTILITIES (5)
   * ------------------------------------------------------------------------ */

  /* 15. GMAIL — Tactile cream sealed envelope with iconic red/blue/green/amber folded M flap */
  function buildGmail() {
    const s = createSprite({
      S: CREAM_SH, C: CREAM, W: CREAM_HI, D: '#12172E',
      B: '#2B62CC', L: '#5C98F5',
      R: '#BF2C3B', M: '#EA4D55',
      Y: '#DE9628', Q: '#F7C659',
      G: '#1F804E', E: '#42BA7A'
    });

    // Tactile cream sealed envelope base
    s.fillRoundRect(13, 24, 70, 50, 7, (x, y) => dither(x, y, (-(y - 24) * 0.65 - (x - 13) * 0.2) / 52 + 0.88, ['S', 'C', 'W']));
    s.drawLine(17, 71, 38, 52, 'S', 1.6);
    s.drawLine(79, 71, 58, 52, 'S', 1.6);

    // Left vertical M pillar (Cobalt Blue)
    s.fillRoundRect(13, 33, 13, 41, 4, (x, y) => x < 18 ? 'L' : 'B');
    // Right vertical M pillar (Emerald Green)
    s.fillRoundRect(70, 33, 13, 41, 4, (x, y) => x < 75 ? 'E' : 'G');

    // Top-right M shoulder (Warm Amber Gold)
    s.fillCircle(76.5, 31, 6.5, 'Y');
    s.fillPoly([[70, 31], [76, 25], [83, 31], [83, 39], [70, 44], [60, 42]], (x, y) => y < 34 ? 'Q' : 'Y');

    // Top-left & center folded M V-flap (Crimson Red)
    s.fillCircle(19.5, 31, 6.5, 'M');
    s.fillPoly([[15, 27], [24, 26], [48, 46], [71, 27], [71, 41], [48, 59], [13, 37]], (x, y) => y < 38 ? 'M' : 'R');

    // Crisp cream paper fold highlight along top V-flap edge
    s.drawLine(25, 27, 48, 45, 'W', 1.5);
    s.drawLine(48, 45, 70, 28, 'W', 1.5);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 4);
    return s.finalize();
  }

  /* 16. YAHOO MAIL — Deep plum-violet retro envelope with bright cream V flap & tiny exclamation dot */
  function buildYahooMail() {
    const s = createSprite({
      D: '#12172E', P: '#2E164A', M: '#562987', B: '#8146BD', L: '#B57EEB',
      S: CREAM_SH, C: CREAM, W: CREAM_HI,
      G: BRASS, Q: BRASS_HI
    });

    // Deep plum-violet retro envelope body
    s.fillRoundRect(13, 25, 70, 49, 7, (x, y) => dither(x, y, (-(x - 13) * 0.3 - (y - 25) * 0.65) / 58 + 0.78, ['P', 'M', 'B', 'L']));

    // Envelope fold creases on lower corners
    s.drawLine(16, 71, 38, 49, 'P', 1.8);
    s.drawLine(80, 71, 58, 49, 'P', 1.8);

    // Bright cream folded V-flap
    s.drawLine(15, 29, 48, 56, 'P', 2.4);
    s.drawLine(81, 29, 48, 56, 'P', 2.4);
    s.fillPoly([[15, 27], [81, 27], [48, 53]], (x, y) => dither(x, y, (-(y - 27) * 0.85) / 28 + 0.92, ['S', 'C', 'W']));

    // Retro exclamation mark & golden exclamation dot badge on right side
    s.drawLine(72, 48, 70, 58, 'W', 3);
    s.fillCircle(69.5, 65, 2.6, 'Q');
    s.set(69, 64, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 4);
    return s.finalize();
  }

  /* 17. TRUECALLER — Cerulean-blue rounded shield crest with crisp curved Bezier handset + caller-ID wave arcs */
  function buildTruecaller() {
    const s = createSprite({
      D: '#12172E', N: '#0E3F82', M: '#1567CC', B: '#2B93FF', L: '#70C1FF',
      A: '#9ED8FF', S: CREAM_SH, C: CREAM, W: '#FFFFFF'
    });
    const shieldShade = (x, y) => dither(x, y, (-(x - 18) * 0.32 - (y - 14) * 0.68) / 70 + 0.84, ['N', 'M', 'B', 'L']);

    // Cerulean-blue rounded shield crest
    s.fillRoundRect(17, 15, 62, 34, 11, shieldShade);
    s.fillPoly([[17, 42], [79, 42], [74, 58], [63, 70], [48, 80], [33, 70], [22, 58]], shieldShade);
    s.fillCircle(48, 74, 6, shieldShade);

    // Smooth upper-left specular gleam clipped cleanly along top edge
    s.drawLine(28, 17, 68, 17, 'A', 1.6);

    // Proven smooth quadratic Bezier diagonal handset (matches buildWhatsApp)
    const drawHandset = (ox, oy, ch) => {
      for (let i = 0; i <= 40; i++) {
        const t = i / 40;
        const u = 1 - t;
        const px = u * u * 37 + 2 * u * t * 38 + t * t * 59 + ox;
        const py = u * u * 32 + 2 * u * t * 54 + t * t * 55 + oy;
        const edge = Math.abs(t - 0.5) * 2;
        const rad = 3.2 + edge * 1.4;
        s.fillCircle(px, py, rad, ch);
      }
      // Sculpted rounded earpiece ear-cup (top-left)
      s.fillRoundRect(33 + ox, 26 + oy, 10, 12, 4.2, ch);
      // Sculpted rounded mouthpiece cup (bottom-right)
      s.fillRoundRect(53 + ox, 48 + oy, 12, 10, 4.2, ch);
    };

    // Deep-cobalt relief shadow, then crisp cream/white handset
    drawHandset(1.5, 2.5, 'N');
    drawHandset(0, 0, 'C');
    s.fillRect(35, 27, 6, 2.5, 'W');
    s.fillRect(55, 49, 7, 2.5, 'W');

    // Two clean concentric pale-sky caller-ID signal wave arcs in upper-right hollow
    s.drawArc(50, 43, 10.5, 282, 344, 'N', 2.4);
    s.drawArc(50, 43, 16.5, 282, 344, 'N', 2.4);
    s.drawArc(49, 42, 10.5, 282, 344, 'A', 2.2);
    s.drawArc(49, 42, 16.5, 282, 344, 'A', 2.2);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 24, 4);
    return s.finalize();
  }

  /* 18. VIP ACCESS — Cream-ivory security token badge with bold gold ring & dark check mark */
  function buildVipAccess() {
    const s = createSprite({
      D: '#12172E', N: '#222D52',
      S: CREAM_SH, C: CREAM, W: CREAM_HI,
      R: BRASS_SH, G: BRASS, Q: BRASS_HI
    });
    const ivoryShade = (x, y) => dither(x, y, (-(x - 20) * 0.35 - (y - 20) * 0.65) / 60 + 0.86, ['S', 'C', 'W']);

    // Top keyring eyelet loop
    s.fillCircle(48, 16, 7.5, 'S');
    s.fillCircle(47, 15, 6, 'C');
    s.clearCircle(48, 16, 2.8);

    // Chunky chamfered octagonal security token badge body
    s.fillPoly([[31, 21], [65, 21], [79, 35], [79, 63], [65, 78], [31, 78], [17, 63], [17, 35]], ivoryShade);

    // Bold engraved brass-gold security ring
    s.drawArc(48, 50, 18.5, 0, 360, 'R', 6.5);
    s.drawArc(48, 50, 18.2, 0, 360, 'G', 4.6);
    s.drawArc(48, 50, 18.2, 195, 285, 'Q', 2.4);

    // Crisp bold dark twilight-indigo check mark
    s.drawLine(37, 51, 45, 59, 'D', 5.4);
    s.drawLine(45, 59, 60, 41, 'D', 5.4);
    s.drawLine(37, 50, 45, 58, 'N', 2);
    s.drawLine(45, 58, 59, 41, 'N', 2);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 26, 4);
    return s.finalize();
  }

  /* 19. CANON PRINT — Chunky retro cream/silver desktop inkjet printer with protruding printed sheet & red C stripe */
  function buildCanonPrint() {
    const s = createSprite({
      D: '#12172E', N: '#27314A', A: '#6D7894', L: '#A9B4CC',
      S: CREAM_SH, C: CREAM, W: CREAM_HI,
      R: '#A82230', M: '#DE3C47', H: '#FF8585',
      G: '#45D98E'
    });

    // Top rear paper feed tray & standing cream paper sheet
    s.fillRoundRect(25, 16, 46, 14, 3, 'N');
    s.fillRect(30, 12, 36, 16, (x, y) => x < 35 ? 'W' : 'C');

    // Chunky retro cream/silver desktop printer body
    s.fillRoundRect(13, 55, 70, 10, 4, 'N');
    s.fillRoundRect(13, 26, 70, 33, 7, (x, y) => dither(x, y, (-(x - 13) * 0.3 - (y - 26) * 0.65) / 46 + 0.86, ['L', 'S', 'C', 'W']));

    // Bold Canon crimson-red fascia stripe & crisp cream C monogram
    s.fillRect(15, 37, 66, 9, (x, y) => y < 39 ? 'H' : y < 43 ? 'M' : 'R');
    s.drawPixelText('C', 24, 38, 1, 'W');

    // Right control LED & recessed output paper slot
    s.fillCircle(74, 31.5, 2.2, 'G');
    s.fillRect(24, 52, 48, 5, 'D');

    // Protruding printed paper sheet with text & color preview block
    s.fillRect(28, 55, 40, 25, (x, y) => y > 76 ? 'S' : x < 33 ? 'W' : 'C');
    s.fillRect(33, 60, 14, 6, 'M');
    s.fillRect(50, 60, 13, 2, 'A');
    s.fillRect(50, 64, 10, 2, 'A');
    s.fillRect(33, 69, 28, 2, 'A');
    s.fillRect(33, 73, 20, 2, 'A');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 4);
    return s.finalize();
  }

  /* ------------------------------------------------------------------------
   * REGISTRY (Exact 19 IDs in Required Order)
   * ------------------------------------------------------------------------ */
  const SPECS = [
    // Home & Smart Devices (10)
    { id: 'mygate',      name: 'MyGate',      group: 'home',      build: buildMyGate },
    { id: 'belong',      name: 'BeLong',      group: 'home',      build: buildBeLong },
    { id: 'ecovacs',     name: 'Ecovacs',     group: 'home',      build: buildEcovacs },
    { id: 'wiz',         name: 'WiZ',         group: 'home',      build: buildWiZ },
    { id: 'smartthings', name: 'SmartThings', group: 'home',      build: buildSmartThings },
    { id: 'wipro_next',  name: 'Wipro Next',  group: 'home',      build: buildWiproNext },
    { id: 'atomberg',    name: 'Atomberg',    group: 'home',      build: buildAtomberg },
    { id: 'miraie',      name: 'MirAIe',      group: 'home',      build: buildMirAIe },
    { id: 'alexa',       name: 'Alexa',       group: 'home',      build: buildAlexa },
    { id: 'google_home', name: 'Google Home', group: 'home',      build: buildGoogleHome },
    // AI (4)
    { id: 'chatgpt',     name: 'ChatGPT',     group: 'ai',        build: buildChatGPT },
    { id: 'claude',      name: 'Claude',      group: 'ai',        build: buildClaude },
    { id: 'grok',        name: 'Grok',        group: 'ai',        build: buildGrok },
    { id: 'gemini',      name: 'Gemini',      group: 'ai',        build: buildGemini },
    // Mail & Utilities (5)
    { id: 'gmail',       name: 'Gmail',       group: 'mail_util', build: buildGmail },
    { id: 'yahoo_mail',  name: 'Yahoo Mail',  group: 'mail_util', build: buildYahooMail },
    { id: 'truecaller',  name: 'Truecaller',  group: 'mail_util', build: buildTruecaller },
    { id: 'vip_access',  name: 'VIP Access',  group: 'mail_util', build: buildVipAccess },
    { id: 'canon_print', name: 'Canon Print', group: 'mail_util', build: buildCanonPrint }
  ];

  root.PIXEL_CITY_P1_HOME_AI_UTIL = SPECS.map((s) => {
    const built = s.build();
    return {
      id: s.id,
      name: s.name,
      group: s.group,
      size: L.S,
      grid: built.grid,
      palette: built.palette,
      svg: built.svg
    };
  });
})(typeof window !== 'undefined' ? window : globalThis);
