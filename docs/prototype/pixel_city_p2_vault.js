/* ============================================================================
 * Obsidian Launcher — Theme #2: Nocturne 8-Bit
 * 13 Bespoke 96×96 Diegetic Page 2 Vault / Health / Utility Icons
 * Uses window.PixelSpriteLib. Exposes window.PIXEL_CITY_P2_VAULT.
 * ============================================================================ */
(function (root) {
  'use strict';

  const L = root.PixelSpriteLib;
  if (!L) throw new Error('Load pixel_city_sprite_lib.js before pixel_city_p2_vault.js');
  const { CREAM_HI, CREAM, CREAM_SH, BRASS_HI, BRASS, BRASS_SH, dither, createSprite } = L;

  /* 1. APOLLO 24/7 — Teal-Aqua First-Aid Medical Bag with Warm Amber Heart-Cross */
  function buildApollo247() {
    const s = createSprite({
      D: '#0E3940', M: '#15616B', B: '#22959E', L: '#57CED4', H: '#9CF2F2',
      N: '#12172E', R: BRASS_SH, G: BRASS, Q: BRASS_HI,
      O: '#B8541A', A: '#EB8F2D', Y: '#FFD46B',
      C: CREAM, W: CREAM_HI, S: CREAM_SH
    });
    // Sculpted arched carry handle at top (with open hollow inside)
    s.fillRoundRect(32, 13, 32, 15, 7, (x, y) => dither(x, y, -(y - 13) / 14 + 0.85, ['R', 'G', 'Q']));
    s.fillRoundRect(38, 18, 20, 9, 4, '.');
    // Brass handle mounting lugs
    s.fillRoundRect(29, 22, 8, 6, 2, 'G');
    s.fillRoundRect(59, 22, 8, 6, 2, 'G');
    s.fillRect(31, 23, 4, 2, 'Q');
    s.fillRect(61, 23, 4, 2, 'Q');

    // Main contoured medical satchel silhouette
    s.fillRoundRect(11, 26, 74, 52, 11, (x, y) => {
      const lit = (-(x - 16) * 0.25 - (y - 26) * 0.72) / 56 + 0.84;
      return dither(x, y, lit, ['N', 'D', 'M', 'B', 'L']);
    });
    // Top specular rim along satchel edge
    s.fillRoundRect(15, 27, 66, 4, 2, 'H');

    // Upper satchel flap + stitched seam + twin brass latches
    s.fillRoundRect(12, 27, 72, 17, 8, (x, y) => {
      const lit = (-(y - 27) * 0.78 - (x - 20) * 0.16) / 22 + 0.78;
      return dither(x, y, lit, ['D', 'M', 'B', 'L']);
    });
    s.fillRect(14, 43, 68, 2, 'N');
    s.fillRect(15, 41, 66, 2, 'L');
    // Twin brass strap buckles
    s.fillRoundRect(22, 38, 9, 10, 2, 'R');
    s.fillRect(24, 39, 5, 7, 'G');
    s.fillRect(25, 40, 3, 2, 'Q');
    s.fillRoundRect(65, 38, 9, 10, 2, 'R');
    s.fillRect(67, 39, 5, 7, 'G');
    s.fillRect(68, 40, 3, 2, 'Q');

    // Recessed dark-indigo medical emblem medallion on bag center
    s.fillCircle(48, 59, 15.5, 'N');
    s.fillCircle(48, 59, 13.8, 'D');

    // Warm amber heart-cross emblem (heart lobes + bold plus cross)
    const amberShade = (x, y) => dither(x, y, (-(x - 40) * 0.35 - (y - 49) * 0.65) / 24 + 0.72, ['O', 'A', 'Y']);
    // Heart backing silhouette
    s.fillCircle(43, 55, 6.2, amberShade);
    s.fillCircle(53, 55, 6.2, amberShade);
    s.fillPoly([[37, 57], [59, 57], [48, 70]], amberShade);
    // Crisp cream medical plus inset inside warm amber heart
    s.fillRect(46, 53, 4, 11, 'C');
    s.fillRect(42.5, 56.5, 11, 4, 'C');
    s.fillRect(46, 53, 4, 2, 'W');
    s.fillRect(43, 56.5, 3, 2, 'W');

    // Crisp 24/7 micro-badge tag on upper-right flap corner
    s.fillRoundRect(58, 29, 21, 9, 3, 'N');
    s.drawPixelText('24', 68, 31, 1, 'Y', { font: '3x5' });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 34, 4);
    return s.finalize();
  }

  /* 2. PRACTO — Deep Indigo-Blue Doctor's Badge with Twin Cyan-Blue Flanking Dots */
  function buildPracto() {
    const s = createSprite({
      N: '#12172E', I: '#1A2759', B: '#27428F', M: '#3B63BF', L: '#6992E6',
      D: '#107899', T: '#1DB8D9', C: '#57E8FF', E: '#B8FAFF',
      W: CREAM_HI, P: CREAM, S: CREAM_SH,
      G: BRASS, Q: BRASS_HI, R: BRASS_SH
    });
    // Top metal badge clip clasp
    s.fillRoundRect(41, 10, 14, 11, 3, (x, y) => dither(x, y, -(x - 41) / 14 + 0.75, ['R', 'G', 'Q']));
    s.fillRect(45, 13, 6, 4, 'N');
    s.fillRoundRect(36, 18, 24, 6, 2, 'S');
    s.fillRect(38, 19, 20, 2, 'W');

    // Sculpted scalloped/hexagonal doctor's enamel ID plaque
    s.fillRoundRect(12, 23, 72, 55, 15, (x, y) => {
      const lit = (-(x - 16) * 0.28 - (y - 23) * 0.72) / 58 + 0.85;
      return dither(x, y, lit, ['S', 'P', 'W']);
    });
    // Deep indigo-blue enamel core
    s.fillRoundRect(16, 27, 64, 47, 12, (x, y) => {
      const lit = (-(x - 20) * 0.35 - (y - 28) * 0.65) / 54 + 0.78;
      return dither(x, y, lit, ['N', 'I', 'B', 'M']);
    });
    // Subtle lighter indigo highlight arc across top
    s.fillRoundRect(22, 29, 52, 5, 3, 'L');
    // Brass clinic collar bar at bottom of badge
    s.fillRoundRect(28, 66, 40, 5, 2, 'R');
    s.fillRect(30, 67, 36, 2, 'G');

    // Twin signature glowing cyan-blue flanking dots (left & right)
    const drawDot = (cx, cy) => {
      s.fillCircle(cx, cy, 8.2, 'N');
      s.fillCircle(cx, cy, 6.8, (x, y) => dither(x, y, (-(x - cx + 4) - (y - cy + 4)) / 14 + 0.55, ['D', 'T', 'C']));
      s.fillCircle(cx - 2, cy - 2, 2.1, 'E');
    };
    drawDot(27, 50);
    drawDot(69, 50);

    // Crisp moonlit-cream 'P' monogram centered between the twin dots
    s.drawPixelText('P', 49, 39, 3, 'N', { font: '5x7' });
    s.drawPixelText('P', 48, 38, 3, 'P', { font: '5x7' });
    s.fillRect(41, 38, 12, 3, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 32, 4);
    return s.finalize();
  }

  /* 3. MEDIBUDDY — Pearl-Cream Health Shield with Crimson/Blue Heart-Cross Emblem */
  function buildMediBuddy() {
    const s = createSprite({
      N: '#12172E', S: CREAM_SH, P: CREAM, W: CREAM_HI,
      R: BRASS_SH, G: BRASS, Q: BRASS_HI,
      D: '#6E1426', M: '#B82338', E: '#E84654', H: '#FF9CA1',
      I: '#152C66', B: '#2452B0', C: '#4A89EB', L: '#91C2FF'
    });
    // Pointed heraldic heater shield silhouette (pearl-cream with brass rim)
    const shieldPoly = [
      [16, 16], [48, 12], [80, 16],
      [79, 44], [70, 63], [48, 81],
      [26, 63], [17, 44]
    ];
    const outerRim = (x, y) => dither(x, y, (-(x - 20) * 0.32 - (y - 14) * 0.68) / 72 + 0.85, ['R', 'G', 'Q']);
    s.fillPoly(shieldPoly, outerRim);
    // Smooth rounded shield shoulders
    s.fillCircle(23, 21, 7, outerRim);
    s.fillCircle(73, 21, 7, outerRim);

    // Pearl-cream inner shield plate
    const innerPoly = [
      [20, 20], [48, 17], [76, 20],
      [74, 44], [66, 60], [48, 75],
      [30, 60], [22, 44]
    ];
    const pearlShade = (x, y) => dither(x, y, (-(x - 22) * 0.35 - (y - 18) * 0.65) / 62 + 0.82, ['S', 'P', 'W']);
    s.fillPoly(innerPoly, pearlShade);
    s.fillCircle(25, 23, 4.5, pearlShade);
    s.fillCircle(71, 23, 4.5, pearlShade);
    // Top shield brass rivet pins
    s.fillCircle(25, 23, 1.8, 'R');
    s.fillCircle(71, 23, 1.8, 'R');

    // Dual-tone Crimson (left) & Royal Blue (right) Heart-Cross Emblem
    const leftHeart = (x, y) => dither(x, y, (-(x - 32) * 0.35 - (y - 32) * 0.65) / 30 + 0.78, ['D', 'M', 'E', 'H']);
    const rightHeart = (x, y) => dither(x, y, (-(x - 48) * 0.35 - (y - 32) * 0.65) / 30 + 0.78, ['I', 'B', 'C', 'L']);

    // Build whole heart silhouette split cleanly at x = 48
    const drawSplitHeart = (x, y) => x < 48 ? leftHeart(x, y) : rightHeart(x, y);
    s.fillCircle(39, 39, 10.2, drawSplitHeart);
    s.fillCircle(57, 39, 10.2, drawSplitHeart);
    s.fillPoly([[29, 42], [67, 42], [48, 64]], drawSplitHeart);

    // Subtle dark seam dividing the interlocking buddy halves + crisp cream cross
    s.fillRect(47, 34, 2, 27, 'N');
    s.fillRect(45, 36, 6, 18, 'W');
    s.fillRect(39, 42, 18, 6, 'W');
    // Subtle lower shadow on cross arms
    s.fillRect(45, 52, 6, 2, 'S');
    s.fillRect(39, 46, 18, 2, 'S');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* 4. HERE / HDFC ERGO — Warm Crimson-Red Emergency Shield with White H Beacon Dot */
  function buildHereHdfcErgo() {
    const s = createSprite({
      N: '#12172E', D: '#5C111E', M: '#991D2E', R: '#D4313E', L: '#F26368', H: '#FFA39E',
      G: BRASS, Q: BRASS_HI, B: BRASS_SH,
      W: CREAM_HI, C: CREAM, S: CREAM_SH,
      Y: '#FFD66E'
    });
    // Top emergency beacon cap / siren crown
    s.fillRoundRect(41, 10, 14, 9, 4, 'G');
    s.fillCircle(48, 13, 3.5, 'Y');
    s.fillCircle(47, 12, 1.4, 'W');

    // Winged emergency shield silhouette
    const shieldPts = [
      [15, 22], [48, 17], [81, 22],
      [79, 47], [70, 65], [48, 81],
      [26, 65], [17, 47]
    ];
    const crimsonShade = (x, y) => {
      const lit = (-(x - 20) * 0.30 - (y - 18) * 0.70) / 64 + 0.84;
      return dither(x, y, lit, ['N', 'D', 'M', 'R', 'L']);
    };
    s.fillPoly(shieldPts, crimsonShade);
    s.fillCircle(20, 25, 6, crimsonShade);
    s.fillCircle(76, 25, 6, crimsonShade);

    // Beveled top rim highlight & warm brass corner rivets
    s.drawLine(19, 22, 48, 18, 'H', 2.5);
    s.drawLine(48, 18, 77, 22, 'L', 2.5);
    s.fillCircle(21, 26, 2.2, 'Q');
    s.fillCircle(75, 26, 2.2, 'Q');

    // Recessed deep crimson/indigo inner shield frame
    const innerPts = [
      [22, 27], [48, 23], [74, 27],
      [72, 46], [65, 61], [48, 74],
      [31, 61], [24, 46]
    ];
    s.fillPoly(innerPts, (x, y) => dither(x, y, (-(y - 23) * 0.65) / 52 + 0.68, ['N', 'D', 'M']));

    // Crisp white/cream 'H' emblem + luminous emergency beacon dot at top-right of H
    s.drawPixelText('H', 46, 37, 3, 'N', { font: '5x7' });
    s.drawPixelText('H', 45, 36, 3, 'C', { font: '5x7' });
    s.fillRect(38, 36, 3, 5, 'W');
    s.fillRect(50, 36, 3, 5, 'W');

    // Glowing white + warm halo beacon dot
    s.fillCircle(62, 34, 5.2, 'R');
    s.fillCircle(62, 34, 3.8, 'Y');
    s.fillCircle(62, 34, 2.6, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* 5. PIXEL WATCH — Round Obsidian Smartwatch Face with Dark-Steel Band, Glowing Cyan Hands & Crown */
  function buildPixelWatch() {
    const s = createSprite({
      N: '#0D1224', D: '#1A2340', S: '#334063', L: '#5C6D96', H: '#9CB0D9',
      T: '#0E5875', C: '#26B9DE', Q: '#73EEFF', E: '#CCF9FF',
      W: CREAM_HI, P: CREAM
    });
    // Top & bottom dark-steel sculpted watch band straps
    const bandShade = (x, y) => {
      const cxDist = Math.abs(x - 48) / 14;
      return dither(x, y, 0.72 - cxDist * 0.45 - (y > 48 ? 0.15 : 0), ['N', 'D', 'S', 'L']);
    };
    s.fillRoundRect(33, 10, 30, 18, 4, bandShade);
    s.fillRoundRect(33, 68, 30, 16, 4, bandShade);
    // Subtle ribbed band grooves
    for (const ry of [14, 18, 72, 76]) {
      s.fillRect(35, ry, 26, 1.5, 'N');
      s.fillRect(35, ry + 1, 26, 1, 'S');
    }

    // Glowing tactile rotating crown on right edge
    s.fillRoundRect(74, 41, 10, 14, 3, (x, y) => dither(x, y, -(y - 41) / 14 + 0.85, ['T', 'C', 'Q']));
    s.fillRect(79, 43, 4, 2, 'E');
    s.fillRect(79, 47, 4, 2, 'N');
    s.fillRect(79, 51, 4, 2, 'N');

    // Circular dark-steel watch case & domed obsidian glass bezel
    s.fillCircle(48, 48, 29, (x, y) => dither(x, y, (-(x - 32) * 0.45 - (y - 32) * 0.55) / 50 + 0.68, ['N', 'D', 'S', 'L', 'H']));
    s.fillCircle(48, 48, 25, (x, y) => dither(x, y, (-(x - 36) - (y - 36)) / 50 + 0.35, ['N', 'D']));
    // Domed glass specular highlight arc (upper-left)
    s.drawArc(48, 48, 22.5, 200, 260, 'L', 1.8);
    s.drawArc(48, 48, 21.5, 212, 245, 'H', 1.2);

    // 12 crisp cyan/cream hour tick pips around dial
    for (let i = 0; i < 12; i++) {
      const a = (i * 30 * Math.PI) / 180;
      const r1 = i % 3 === 0 ? 18 : 19.5;
      const r2 = 21.5;
      s.drawLine(48 + Math.cos(a) * r1, 48 + Math.sin(a) * r1, 48 + Math.cos(a) * r2, 48 + Math.sin(a) * r2, i % 3 === 0 ? 'Q' : 'T', i % 3 === 0 ? 2 : 1.5);
    }

    // Glowing cyan watch hands (10:10 iconic watchmaker pose)
    s.drawLine(48, 48, 37, 39, 'T', 4);
    s.drawLine(48, 48, 37, 39, 'Q', 2.4);
    s.drawLine(48, 48, 62, 35, 'T', 3.5);
    s.drawLine(48, 48, 62, 35, 'E', 2);
    // Subtle cyan seconds hand & bright center pivot pin
    s.drawLine(48, 48, 48, 64, 'C', 1.4);
    s.fillCircle(48, 48, 3.2, 'Q');
    s.fillCircle(48, 48, 1.5, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 22, 4);
    return s.finalize();
  }

  /* 6. FITBIT — Teal-and-Obsidian Activity Wristband with Classic Dotted Diamond Pulse */
  function buildFitbit() {
    const s = createSprite({
      N: '#0D1224', S: '#1D2745', G: '#344470',
      D: '#0B454B', M: '#137882', T: '#21B5BE', C: '#62E8E8', E: '#BAFCFA',
      W: CREAM_HI, P: CREAM
    });
    // Tapered obsidian elastomer activity strap (top & bottom)
    s.fillRoundRect(31, 10, 34, 17, 6, (x, y) => dither(x, y, 0.72 - Math.abs(x - 48) / 24, ['N', 'S', 'G']));
    s.fillRoundRect(31, 69, 34, 15, 6, (x, y) => dither(x, y, 0.62 - Math.abs(x - 48) / 24, ['N', 'S', 'G']));
    // Strap clasp pin notch
    s.fillRect(45, 76, 6, 4, 'T');

    // Chamfered teal-titanium tracker capsule frame
    s.fillRoundRect(23, 21, 50, 54, 14, (x, y) => {
      const lit = (-(x - 26) * 0.35 - (y - 21) * 0.65) / 56 + 0.82;
      return dither(x, y, lit, ['D', 'M', 'T', 'C']);
    });
    // Recessed obsidian OLED tracker display
    s.fillRoundRect(28, 26, 40, 44, 10, 'N');
    s.fillRoundRect(30, 28, 36, 40, 8, (x, y) => dither(x, y, (-(y - 28)) / 42 + 0.35, ['N', 'S']));

    // Classic Fitbit dotted diamond pulse (column-graded teal -> cyan -> bright cream-white!)
    const cols = [
      { x: 35, ys: [48], ch: 'M' },
      { x: 40, ys: [43, 48, 53], ch: 'T' },
      { x: 45, ys: [38, 43, 48, 53, 58], ch: 'C' },
      { x: 50, ys: [33, 38, 43, 48, 53, 58, 63], ch: 'E' },
      { x: 56, ys: [38, 43, 48, 53, 58], ch: 'P' },
      { x: 61, ys: [43, 48, 53], ch: 'W' }
    ];
    cols.forEach((col) => {
      col.ys.forEach((dy) => {
        s.fillCircle(col.x, dy, 1.9, col.ch);
      });
    });

    // Subtle glass sheen line at top-left of OLED lens
    s.drawLine(33, 31, 44, 31, 'G', 1.5);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 22, 4);
    return s.finalize();
  }

  /* 7. FITDAYS — Mint-Teal Digital Bathroom Scale with Cream LCD Readout Screen */
  function buildFitdays() {
    const s = createSprite({
      N: '#12172E', D: '#114744', M: '#1B7870', T: '#30B5A5', L: '#70E0CE', H: '#BAF7EB',
      A: '#435273', S: '#7A8CB0', E: '#B8C7E3',
      W: CREAM_HI, C: CREAM, B: CREAM_SH
    });
    // Slightly tilted 3D bathroom scale deck thickness (bottom bevel)
    s.fillRoundRect(13, 19, 70, 62, 13, 'D');
    // Main mint-teal tempered glass weighing platform
    s.fillRoundRect(13, 15, 70, 60, 13, (x, y) => {
      const lit = (-(x - 16) * 0.35 - (y - 15) * 0.65) / 68 + 0.85;
      return dither(x, y, lit, ['D', 'M', 'T', 'L']);
    });
    // Diagonal tempered glass reflection streak
    s.fillPoly([[17, 46], [42, 17], [51, 17], [17, 56]], 'H');
    s.fillPoly([[24, 72], [65, 22], [70, 22], [31, 72]], 'L');

    // 4 brushed-steel BIA foot-sensor corner electrode arcs
    const drawPad = (px, py, w, h) => {
      s.fillRoundRect(px, py, w, h, 4, (x, y) => dither(x, y, (-(y - py)) / h + 0.72, ['A', 'S', 'E']));
    };
    drawPad(18, 22, 14, 16);
    drawPad(64, 22, 14, 16);
    drawPad(18, 52, 16, 17);
    drawPad(62, 52, 16, 17);

    // Center dark-indigo LCD housing bezel + warm cream LCD readout screen
    s.fillRoundRect(27, 21, 42, 22, 5, 'N');
    s.fillRoundRect(30, 24, 36, 16, 3, (x, y) => y < 27 ? 'W' : y < 37 ? 'C' : 'B');
    // Crisp dark-indigo digital weight readout ("68.4")
    s.drawPixelText('68.4', 48, 28, 2, 'N', { font: '3x5', gap: 1 });

    // Brushed center steel emblem bridge below LCD
    s.fillCircle(48, 58, 7.5, 'N');
    s.fillCircle(48, 58, 6, (x, y) => dither(x, y, (-(x - 44) - (y - 54)) / 12 + 0.55, ['A', 'S', 'E']));
    s.drawPixelText('F', 48, 55, 1, 'N', { font: '3x5' });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 35, 4);
    return s.finalize();
  }

  /* 8. DIGILOCKER — Cobalt-Blue Government Vault Padlock Folder with Glowing Cream Keyhole & Cloud */
  function buildDigiLocker() {
    const s = createSprite({
      N: '#12172E', D: '#152766', M: '#1F429E', B: '#3469D9', L: '#6AA1F7',
      S: '#63759E', E: '#A4B5DB', H: '#DCE6FA',
      W: CREAM_HI, C: CREAM, P: CREAM_SH,
      G: BRASS, Q: BRASS_HI, R: BRASS_SH
    });
    // Heavy steel padlock shackle rising from top-right vault crown
    s.fillRoundRect(47, 11, 24, 24, 10, (x, y) => dither(x, y, (-(x - 47) * 0.45 - (y - 11) * 0.55) / 22 + 0.85, ['S', 'E', 'H']));
    s.fillRoundRect(53, 17, 12, 16, 5, '.');

    // Stepped government folder tab on top-left
    s.fillRoundRect(13, 21, 31, 14, 5, 'M');
    s.fillRect(15, 22, 26, 3, 'L');

    // Cobalt-blue armored vault folder body
    s.fillRoundRect(12, 27, 72, 51, 9, (x, y) => {
      const lit = (-(x - 16) * 0.25 - (y - 27) * 0.72) / 54 + 0.82;
      return dither(x, y, lit, ['N', 'D', 'M', 'B', 'L']);
    });
    // Embossed brass vault edge trim along bottom
    s.fillRect(16, 72, 64, 3, 'R');
    s.fillRect(16, 71, 64, 1.5, 'G');

    // Crisp cream-white cloud emblem tucked cleanly on the upper-left folder face
    const cloudShade = (x, y) => dither(x, y, -(y - 34) / 16 + 0.85, ['P', 'C', 'W']);
    s.fillCircle(28, 43, 6.5, cloudShade);
    s.fillCircle(36, 39, 8.0, cloudShade);
    s.fillCircle(44, 43, 5.8, cloudShade);
    s.fillRoundRect(23, 42, 26, 7, 3, cloudShade);

    // Raised brass-framed vault lock plate on lower-right/center with glowing cream keyhole
    s.fillRoundRect(43, 41, 30, 29, 7, 'N');
    s.fillRoundRect(45, 43, 26, 25, 5, (x, y) => dither(x, y, (-(x - 45) * 0.4 - (y - 43) * 0.6) / 26 + 0.75, ['R', 'G', 'Q']));
    // Dark lock recess & glowing cream keyhole
    s.fillCircle(58, 52, 5.5, 'N');
    s.fillPoly([[55, 54], [61, 54], [63, 64], [53, 64]], 'N');
    s.fillCircle(58, 52, 3.6, 'W');
    s.fillPoly([[56, 54], [60, 54], [61.5, 62], [54.5, 62]], 'C');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 35, 4);
    return s.finalize();
  }

  /* 9. DIGIYATRA — Deep Navy Boarding Medallion with Sleek Golden Ascending Airplane */
  function buildDigiYatra() {
    const s = createSprite({
      N: '#0D1226', I: '#15204D', B: '#22367A', L: '#3E5CB3',
      T: '#35A8D9', C: '#7CE3FF',
      R: BRASS_SH, G: BRASS, Q: BRASS_HI,
      W: CREAM_HI, P: CREAM
    });
    // Cardinal aviation compass notches around outer bezel
    s.fillRoundRect(44, 10, 8, 6, 2, 'G');
    s.fillRoundRect(44, 78, 8, 6, 2, 'R');
    s.fillRoundRect(10, 44, 6, 8, 2, 'G');
    s.fillRoundRect(80, 44, 6, 8, 2, 'R');

    // Deep midnight-navy circular boarding medallion with brass rim
    s.fillCircle(48, 47, 34, (x, y) => dither(x, y, (-(x - 24) * 0.4 - (y - 22) * 0.6) / 60 + 0.82, ['R', 'G', 'Q']));
    s.fillCircle(48, 47, 30, (x, y) => dither(x, y, (-(x - 26) * 0.35 - (y - 24) * 0.65) / 56 + 0.72, ['N', 'I', 'B']));
    // Inner boarding-gate dashed runway ring
    s.drawArc(48, 47, 24, 15, 165, 'L', 1.5);
    s.drawArc(48, 47, 24, 195, 345, 'L', 1.5);

    // Sweeping cyan-cream jet contrail arcs rising from bottom-left
    s.drawArc(22, 76, 36, 285, 335, 'T', 2.2);
    s.drawArc(26, 80, 34, 290, 335, 'C', 1.8);

    // Sleek golden ascending airplane (angled bottom-left -> top-right, breaking rim slightly!)
    const goldShade = (x, y) => dither(x, y, (-(x - 32) * 0.3 - (y - 24) * 0.7) / 42 + 0.82, ['R', 'G', 'Q', 'W']);
    // Drop shadow behind plane
    s.drawLine(31, 63, 69, 27, 'N', 7);
    // Fuselage
    s.drawLine(30, 61, 68, 25, goldShade, 6.5);
    s.fillCircle(69, 24, 3.2, 'W');
    // Swept main wings
    s.fillPoly([[43, 45], [27, 30], [34, 28], [52, 40]], goldShade);
    s.fillPoly([[51, 45], [64, 62], [58, 65], [46, 51]], goldShade);
    // Tail stabilizers
    s.fillPoly([[32, 57], [23, 52], [26, 49], [36, 55]], goldShade);
    s.fillPoly([[34, 59], [39, 68], [35, 70], [30, 61]], goldShade);
    // Specular nose & fuselage highlight
    s.drawLine(37, 54, 66, 27, 'W', 1.8);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* 10. mAADHAAR — Warm Saffron-Gold Circular Sun-Print Crest with Red Fingerprint Arcs */
  function buildMAadhaar() {
    const s = createSprite({
      N: '#12172E', O: '#8F380C', A: '#D16919', G: '#F29A2E', Y: '#FFD166',
      W: CREAM_HI, C: CREAM,
      D: '#6E121B', R: '#B5222E', E: '#E34048', H: '#FF857D'
    });
    // Sunburst crest rays radiating around upper/outer rim
    for (let i = 0; i < 12; i++) {
      const a = (i * 30 * Math.PI) / 180;
      const rx = 48 + Math.cos(a) * 35;
      const ry = 46 + Math.sin(a) * 35;
      s.fillCircle(rx, ry, 4.6, (x, y) => dither(x, y, -(y - 12) / 68 + 0.85, ['O', 'A', 'G', 'Y']));
    }

    // Warm saffron-gold circular sun medallion
    s.fillCircle(48, 46, 32, (x, y) => {
      const lit = (-(x - 24) * 0.35 - (y - 18) * 0.65) / 60 + 0.84;
      return dither(x, y, lit, ['O', 'A', 'G', 'Y']);
    });
    // Cream-gold inner horizon plate for crisp fingerprint contrast
    s.fillCircle(48, 46, 25, (x, y) => dither(x, y, -(y - 22) / 48 + 0.78, ['G', 'Y', 'C', 'W']));

    // Crisp crimson-red fingerprint whorl arcs (concentric broken ridges)
    const fpColor = (x, y) => dither(x, y, -(y - 26) / 40 + 0.72, ['D', 'R', 'E']);
    s.drawArc(48, 48, 20, 195, 345, fpColor, 2.4);
    s.drawArc(48, 48, 20, 20, 155, fpColor, 2.4);
    s.drawArc(48, 48, 15, 175, 315, fpColor, 2.4);
    s.drawArc(48, 48, 15, 345, 145, fpColor, 2.4);
    s.drawArc(48, 48, 10, 210, 355, fpColor, 2.3);
    s.drawArc(48, 48, 10, 25, 170, fpColor, 2.3);
    s.drawArc(48, 48, 5, 180, 340, fpColor, 2.2);
    s.fillCircle(48, 48, 2.2, 'R');

    // Compact dark-indigo base ribbon badge with cream 'ID' mark
    s.fillRoundRect(30, 68, 36, 12, 4, 'N');
    s.drawPixelText('ID', 48, 71, 1, 'Y', { font: '5x7' });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 30, 4);
    return s.finalize();
  }

  /* 11. BESCOM — Slate-Cream Electric Power Meter Box with Glowing Yellow Lightning Bolt */
  function buildBescom() {
    const s = createSprite({
      N: '#12172E', A: '#303954', S: '#556387', L: '#8A9AC2',
      B: CREAM_SH, C: CREAM, W: CREAM_HI,
      O: '#C46F14', G: '#F5B82E', Y: '#FFE96B', H: '#FFF9BD',
      T: '#35A8D9', Q: '#8AEBFF', R: BRASS
    });
    // Top weatherproof rain hood / conduit pipe neck
    s.fillRoundRect(41, 10, 14, 9, 2, 'A');
    s.fillRect(44, 11, 4, 6, 'S');
    s.fillRoundRect(14, 17, 68, 9, 4, (x, y) => dither(x, y, -(y - 17) / 9 + 0.85, ['S', 'L', 'C']));

    // Slate-cream industrial electric power meter enclosure
    s.fillRoundRect(17, 24, 62, 55, 7, (x, y) => {
      const lit = (-(x - 20) * 0.30 - (y - 24) * 0.70) / 56 + 0.86;
      return dither(x, y, lit, ['A', 'S', 'B', 'C']);
    });
    // Side brass security padlock loop
    s.fillRoundRect(76, 46, 6, 11, 2, 'R');
    s.fillRect(77, 48, 3, 3, 'Y');

    // Upper dark-indigo digital kWh meter window
    s.fillRoundRect(25, 29, 46, 14, 3, 'N');
    s.drawPixelText('KW', 36, 33, 1, 'Q', { font: '5x7' });
    s.fillRect(52, 34, 13, 3, 'T');
    s.fillRect(52, 34, 7, 3, 'Q');

    // Lower circular glass gauge disc framing the bold glowing yellow lightning bolt
    s.fillCircle(48, 60, 16.5, 'A');
    s.fillCircle(48, 60, 14, 'N');
    // Subtle cyan electric arc sparkles
    s.fillCircle(37, 55, 1.5, 'Q');
    s.fillCircle(60, 64, 1.5, 'Q');

    // Crisp glowing yellow-gold lightning bolt bursting across the center
    const boltDrop = [[52, 43], [38, 61], [47, 61], [43, 75], [59, 56], [50, 56]];
    s.fillPoly(boltDrop.map(([x, y]) => [x + 1, y + 1]), 'O');
    s.fillPoly(boltDrop, (x, y) => dither(x, y, -(y - 43) / 32 + 0.82, ['O', 'G', 'Y', 'H']));
    s.drawLine(50, 46, 42, 58, 'H', 1.5);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 31, 4);
    return s.finalize();
  }

  /* 12. WATERON — Crystal Sky-Blue Teardrop Droplet Gauge with White Specular Crescent */
  function buildWaterOn() {
    const s = createSprite({
      N: '#12172E', D: '#123A69', M: '#1B66A8', B: '#35A2E8', L: '#7AD4FF', H: '#C4F0FF',
      W: CREAM_HI, C: CREAM,
      R: BRASS_SH, G: BRASS, Q: BRASS_HI,
      S: '#5C6C94', E: '#99ABD4'
    });
    // Sculpted 3D crystal sky-blue teardrop silhouette (pointed apex at top, full round belly)
    const dropShade = (x, y) => {
      const lit = (-(x - 30) * 0.42 - (y - 22) * 0.58) / 62 + 0.78;
      return dither(x, y, lit, ['D', 'M', 'B', 'L']);
    };
    s.fillCircle(48, 55, 25.5, dropShade);
    s.fillPoly([[48, 12], [23.5, 48], [72.5, 48]], dropShade);
    // Smooth teardrop neck shoulder fill
    s.fillEllipse(48, 43, 19, 15, dropShade);

    // Deeper crystal refraction bowl at lower-right interior
    s.fillCircle(53, 59, 14, (x, y) => dither(x, y, (x - 42 + y - 48) / 30 + 0.35, ['B', 'M', 'D']));

    // Crisp luminous white/cream specular crescent along upper-left curve
    s.drawArc(48, 54, 18.5, 148, 212, 'H', 3.4);
    s.drawArc(48, 54, 18.5, 156, 198, 'W', 2.4);
    s.fillCircle(39, 36, 2.2, 'W');

    // Horizontal gauge level ticks on the left side of the droplet
    for (const gy of [46, 53, 60, 67]) {
      s.fillRect(26, gy, gy === 53 ? 7 : 4, 2, 'H');
    }

    // Compact brass/steel water-meter pressure dial badge docked at lower-right
    s.fillCircle(66, 65, 11.5, 'N');
    s.fillCircle(66, 65, 9.8, (x, y) => dither(x, y, (-(x - 60) - (y - 59)) / 18 + 0.65, ['R', 'G', 'Q']));
    s.fillCircle(66, 65, 6.8, 'N');
    s.fillCircle(66, 65, 5.4, 'C');
    s.drawLine(66, 65, 69.5, 61.5, 'D', 1.6);
    s.fillCircle(66, 65, 1.4, 'N');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* 13. GAIL GAS — Golden-Amber Gas Stove Flame Rising from a Compact Steel Burner Base */
  function buildGailGas() {
    const s = createSprite({
      N: '#12172E', A: '#2C354D', S: '#55648A', L: '#8A9BBF', E: '#C7D3EB',
      R: BRASS_SH, G: BRASS, Q: BRASS_HI,
      T: '#1A78A8', C: '#4CD4F5',
      O: '#A83812', M: '#E36B1E', Y: '#F7B538', H: '#FFE678', W: CREAM_HI
    });
    // Compact steel stove burner base + pan grate arms at bottom
    s.fillPoly([[15, 64], [25, 64], [29, 72], [19, 72]], 'A');
    s.fillPoly([[71, 64], [81, 64], [77, 72], [67, 72]], 'A');
    s.fillRect(16, 64, 9, 2, 'L');
    s.fillRect(71, 64, 9, 2, 'L');

    // Gunmetal burner pedestal & brass gas nozzle ring
    s.fillRoundRect(23, 68, 50, 12, 4, (x, y) => dither(x, y, (-(x - 26) * 0.35 - (y - 68) * 0.65) / 48 + 0.72, ['N', 'A', 'S', 'L']));
    s.fillRect(26, 69, 44, 2, 'E');
    s.fillRoundRect(30, 61, 36, 8, 3, (x, y) => dither(x, y, -(x - 30) / 36 + 0.78, ['R', 'G', 'Q']));
    // Tiny brass port notches along burner crown
    for (const px of [34, 41, 48, 55, 62]) {
      s.fillRect(px, 63, 2, 3, 'N');
    }

    // Sculpted multi-layered golden-amber flame rising from burner
    const outerFlame = (x, y) => {
      const lit = (-(x - 34) * 0.25 + (y - 14) * 0.65) / 52;
      return dither(x, y, 1 - lit, ['O', 'M', 'Y', 'H']);
    };
    s.fillCircle(48, 48, 17.5, outerFlame);
    s.fillPoly([[31, 46], [48, 11], [65, 46]], outerFlame);
    // Secondary side flame tongue for organic 8-bit silhouette
    s.fillPoly([[34, 52], [29, 32], [41, 41]], outerFlame);
    s.fillPoly([[62, 52], [67, 34], [55, 41]], outerFlame);

    // Bright golden inner flame core + cream-white hot tongue
    const innerFlame = (x, y) => dither(x, y, -(y - 26) / 32 + 0.85, ['Y', 'H', 'W']);
    s.fillCircle(48, 52, 10.5, innerFlame);
    s.fillPoly([[38, 51], [48, 25], [58, 51]], innerFlame);
    s.fillEllipse(48, 53, 5.5, 7.5, 'W');

    // Crisp cyan pilot gas glow right at the burner nozzle base
    s.fillRoundRect(35, 58, 26, 4, 2, 'T');
    s.fillRoundRect(40, 58, 16, 3, 1, 'C');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 30, 4);
    return s.finalize();
  }

  const SPECS = [
    { id: 'apollo_247',     name: 'Apollo 24/7',    build: buildApollo247 },
    { id: 'practo',         name: 'Practo',         build: buildPracto },
    { id: 'medibuddy',      name: 'MediBuddy',      build: buildMediBuddy },
    { id: 'here_hdfc_ergo', name: 'HERE ERGO',      build: buildHereHdfcErgo },
    { id: 'pixel_watch',    name: 'Pixel Watch',    build: buildPixelWatch },
    { id: 'fitbit',         name: 'Fitbit',         build: buildFitbit },
    { id: 'fitdays',        name: 'Fitdays',        build: buildFitdays },
    { id: 'digilocker',     name: 'DigiLocker',     build: buildDigiLocker },
    { id: 'digiyatra',      name: 'DigiYatra',      build: buildDigiYatra },
    { id: 'maadhaar',       name: 'mAadhaar',       build: buildMAadhaar },
    { id: 'bescom',         name: 'BESCOM',         build: buildBescom },
    { id: 'wateron',        name: 'WaterOn',        build: buildWaterOn },
    { id: 'gail_gas',       name: 'GAIL Gas',       build: buildGailGas }
  ];

  root.PIXEL_CITY_P2_VAULT = SPECS.map((s) => {
    const built = s.build();
    return {
      id: s.id,
      name: s.name,
      size: L.S,
      grid: built.grid,
      palette: built.palette,
      svg: built.svg
    };
  });
})(typeof window !== 'undefined' ? window : globalThis);
