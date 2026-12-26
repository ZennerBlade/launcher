/* ============================================================================
 * Obsidian Launcher — Theme #2: Nocturne 8-Bit
 * 25 Bespoke 96×96 Diegetic Page 1 Icons (Food & Grocery 12 + Travel & Cabs 13)
 * Uses window.PixelSpriteLib. Exposes window.PIXEL_CITY_P1_FOOD_TRAVEL.
 * ============================================================================ */
(function (root) {
  'use strict';

  const L = root.PixelSpriteLib;
  if (!L) throw new Error('Load pixel_city_sprite_lib.js before pixel_city_p1_food_travel.js');
  const { CREAM_HI, CREAM, CREAM_SH, BRASS_HI, BRASS, BRASS_SH, dither, createSprite } = L;

  /* ==========================================================================
   * FOOD & GROCERY (12)
   * ========================================================================== */

  /* 1. EAZYDINER — Vermilion-orange cloche / fork-spoon dinner plate badge */
  function buildEazyDiner() {
    const s = createSprite({
      N: '#12172E', D: '#6E1E12', M: '#B33519', R: '#E8572A', L: '#FF8D57', H: '#FFC89E',
      C: CREAM, W: CREAM_HI, S: CREAM_SH,
      G: BRASS, Q: BRASS_HI, B: BRASS_SH
    });
    // Tilted fork (left) and spoon (right) peeking behind plate/cloche
    s.drawLine(17, 25, 29, 73, 'S', 4);
    s.drawLine(16, 25, 28, 72, 'C', 2.5);
    s.fillRect(12, 17, 2, 11, 'W');
    s.fillRect(16, 16, 2, 12, 'W');
    s.fillRect(20, 17, 2, 11, 'W');
    s.fillRoundRect(12, 24, 10, 5, 2, 'C');

    s.drawLine(79, 27, 67, 73, 'S', 4);
    s.drawLine(78, 27, 66, 72, 'C', 2.5);
    s.fillEllipse(80, 23, 5.5, 8.5, 'C');
    s.fillEllipse(79, 21, 3, 4.5, 'W');

    // Warm cream & twilight-indigo rimmed dinner plate base
    s.fillEllipse(48, 67, 36, 13, 'N');
    s.fillEllipse(48, 65, 35, 11.5, (x, y) => dither(x, y, (-(y - 56) * 0.65 - (x - 24) * 0.25) / 28 + 0.72, ['S', 'C', 'W']));
    s.fillEllipse(48, 64, 29, 8.5, 'N');
    s.fillEllipse(48, 63, 28, 7.5, 'D');

    // Brass top handle finial
    s.fillRect(45, 22, 6, 6, 'B');
    s.fillCircle(48, 20, 5.2, 'G');
    s.fillCircle(46.8, 18.8, 2.5, 'Q');

    // Sculpted vermilion-orange cloche dome
    for (let y = 26; y <= 64; y++) {
      for (let x = 18; x <= 78; x++) {
        const nx = (x - 48) / 29;
        const ny = (63 - y) / 36;
        if (ny < 0 || ny > 1) continue;
        if (nx * nx + (1 - ny) * (1 - ny) <= 1.0 && y >= 27) {
          const lit = (-nx * 0.45 + ny * 0.55) * 0.5 + 0.48;
          s.set(x, y, dither(x, y, lit, ['D', 'M', 'R', 'L', 'H']));
        }
      }
    }
    // Crisp curved specular arc & lower brass rim
    s.drawArc(48, 61, 23, 205, 250, 'H', 2.4);
    s.fillRoundRect(18, 60, 60, 5, 2, (x, y) => y < 62 ? 'Q' : 'G');

    // Crisp miniature 'ED' monogram on cloche front
    s.drawPixelText('ED', 49, 43, 2, 'D', { gap: 2 });
    s.drawPixelText('ED', 48, 42, 2, 'W', { gap: 2 });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 34, 4);
    return s.finalize();
  }

  /* 2. SWIGGY — Tangerine-orange sculpted delivery pin / flame drop with crisp white S curve */
  function buildSwiggy() {
    const s = createSprite({
      N: '#12172E', D: '#7A240E', M: '#BA3E16', O: '#EB6B26', L: '#FF9E4D', H: '#FFD49E',
      C: CREAM, W: CREAM_HI, S: CREAM_SH
    });
    // Sculpted teardrop / delivery pin silhouette (no box)
    const inPin = (x, y) => {
      const dx = x - 48;
      const dy = y - 39;
      if (dy <= 6 && dx * dx + dy * dy <= 27.5 * 27.5) return true;
      if (y > 42 && y <= 80) {
        const t = (y - 42) / 38;
        const halfW = 26.8 * Math.pow(1 - t, 0.85);
        return Math.abs(dx) <= halfW;
      }
      return false;
    };
    for (let y = 11; y <= 81; y++) {
      for (let x = 19; x <= 77; x++) {
        if (!inPin(x, y)) continue;
        const lit = (-(x - 32) * 0.42 - (y - 18) * 0.58) / 58 + 0.82;
        s.set(x, y, dither(x, y, lit, ['D', 'M', 'O', 'L', 'H']));
      }
    }
    // Warm specular rim on top-left curve
    s.drawArc(48, 39, 23.5, 195, 255, 'H', 2.4);

    // Recessed shadow + crisp sculpted white/cream S-curve ribbon inside drop
    const drawSCurve = (ox, oy, ch) => {
      // Upper loop
      s.drawArc(48 + ox, 32 + oy, 10, 145, 345, ch, 6.5);
      // Diagonal S-bridge
      s.drawLine(39 + ox, 36 + oy, 57 + ox, 47 + oy, ch, 6.8);
      // Lower reverse loop tapering into pin
      s.drawArc(48 + ox, 51 + oy, 10, -25, 165, ch, 6.5);
      // Clean terminal caps
      s.fillCircle(57 + ox, 28 + oy, 3.2, ch);
      s.fillCircle(39 + ox, 56 + oy, 3.2, ch);
    };
    drawSCurve(1.5, 2.5, 'D');
    drawSCurve(0, 0, 'C');
    s.drawArc(48, 32, 10, 195, 310, 'W', 2.5);
    s.drawLine(41, 37, 56, 46, 'W', 2.2);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 16, 4);
    return s.finalize();
  }

  /* 3. ZOMATO — Crimson-red retro takeout menu badge with cream Z / fork */
  function buildZomato() {
    const s = createSprite({
      N: '#12172E', D: '#611223', M: '#9C1C34', R: '#D62E49', L: '#F26B7A', H: '#FFB3BA',
      G: BRASS, Q: BRASS_HI, B: BRASS_SH,
      C: CREAM, W: CREAM_HI, S: CREAM_SH
    });
    // Retro notched takeout menu plaque with top brass hanger tab
    s.fillRoundRect(39, 10, 18, 9, 3, 'G');
    s.fillCircle(48, 14, 2.2, 'N');

    const badgeShade = (x, y) => dither(x, y, (-(x - 16) * 0.35 - (y - 16) * 0.65) / 72 + 0.85, ['N', 'D', 'M', 'R', 'L']);
    // Crest shield / scalloped menu card silhouette
    s.fillPoly([[15, 18], [81, 18], [84, 58], [68, 76], [48, 81], [28, 76], [12, 58]], badgeShade);
    s.fillRoundRect(15, 17, 66, 46, 7, badgeShade);

    // Inner cream menu border & brass corner studs
    s.fillRect(19, 22, 58, 2, 'C');
    s.fillRect(19, 22, 2, 36, 'C');
    s.fillRect(75, 22, 2, 36, 'C');
    [[21, 24], [75, 24]].forEach(([bx, by]) => {
      s.fillCircle(bx, by, 2.5, 'G');
      s.set(bx - 1, by - 1, 'Q');
    });

    // Crisp cream Z monogram + miniature dinner fork on right
    s.drawPixelText('Z', 40, 32, 4, 'N');
    s.drawPixelText('Z', 39, 30, 4, 'W');

    // Vertical fork beside the Z
    s.fillRect(62, 42, 4, 24, 'N');
    s.fillRect(61, 41, 4, 23, 'C');
    s.fillRoundRect(57, 36, 12, 7, 2, 'C');
    s.fillRect(57, 28, 2.5, 9, 'W');
    s.fillRect(61.5, 28, 2.5, 9, 'W');
    s.fillRect(66, 28, 2.5, 9, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 26, 4);
    return s.finalize();
  }

  /* 4. DOMINOS — Angled red & cobalt tilted domino tile with 3 crisp cream pips */
  function buildDominos() {
    const s = createSprite({
      N: '#12172E',
      R: '#8A1A2D', r: '#C92C44', p: '#F06A78',
      B: '#16316E', b: '#2754B8', c: '#5E92F2',
      C: CREAM, W: CREAM_HI, S: CREAM_SH, G: BRASS
    });
    // Tilted 45-degree 3D domino tile using rotated coordinates (u along NE-SW, v along NW-SE)
    const cx = 47, cy = 46;
    const cos = Math.SQRT1_2, sin = Math.SQRT1_2;
    // 3D depth extrusion behind tile (offset +3, +4)
    for (let y = 10; y <= 84; y++) {
      for (let x = 10; x <= 86; x++) {
        const dx = x - (cx + 2), dy = y - (cy + 3.5);
        const u = dx * cos - dy * sin;
        const v = dx * cos + dy * sin;
        if (Math.abs(u) <= 34 && Math.abs(v) <= 18.5 && (Math.abs(u) <= 31 || Math.abs(v) <= 15.5)) {
          s.set(x, y, 'N');
        }
      }
    }
    // Top face of tilted domino: upper-right (u > 0) = Crimson Red, lower-left (u < 0) = Cobalt Blue
    for (let y = 8; y <= 82; y++) {
      for (let x = 8; x <= 84; x++) {
        const dx = x - cx, dy = y - cy;
        const u = dx * cos - dy * sin;
        const v = dx * cos + dy * sin;
        if (Math.abs(u) <= 34 && Math.abs(v) <= 18.5 && (Math.abs(u) <= 31 || Math.abs(v) <= 15.5)) {
          if (Math.abs(u) < 1.6) {
            s.set(x, y, Math.abs(v) > 15 ? 'G' : 'W');
          } else if (u > 0) {
            const lit = (-(x - 44) * 0.3 - (y - 16) * 0.7) / 48 + 0.85;
            s.set(x, y, dither(x, y, lit, ['R', 'r', 'p']));
          } else {
            const lit = (-(x - 16) * 0.3 - (y - 38) * 0.7) / 48 + 0.82;
            s.set(x, y, dither(x, y, lit, ['B', 'b', 'c']));
          }
        }
      }
    }
    // 1 pip on top-right red square
    s.fillCircle(59, 34, 5.2, 'N');
    s.fillCircle(58.5, 33.5, 4.5, 'C');
    s.fillCircle(57.5, 32.5, 2.0, 'W');

    // 2 pips on bottom-left cobalt square
    [[29, 51], [41, 63]].forEach(([px, py]) => {
      s.fillCircle(px + 0.8, py + 0.8, 5.0, 'N');
      s.fillCircle(px, py, 4.4, 'C');
      s.fillCircle(px - 1, py - 1, 1.9, 'W');
    });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* 5. THIRD WAVE — Deep slate-teal ceramic coffee cup with rising warm cream steam curls */
  function buildThirdWave() {
    const s = createSprite({
      N: '#12172E', D: '#163542', M: '#225363', T: '#357D91', L: '#6AB8C9', H: '#AEE4EE',
      C: CREAM, W: CREAM_HI, S: CREAM_SH,
      G: BRASS, Q: BRASS_HI
    });
    // Rising warm cream steam curls (3 graceful wisps)
    const drawWisp = (bx, by, h) => {
      for (let i = 0; i <= h; i++) {
        const y = by - i;
        const x = bx + Math.sin((i / h) * Math.PI * 2.2) * 3.2;
        s.fillCircle(x, y, i > h - 4 ? 1.4 : 2.1, i % 3 === 0 ? 'W' : 'C');
      }
    };
    drawWisp(34, 31, 17);
    drawWisp(46, 29, 20);
    drawWisp(58, 31, 15);

    // Saucer base
    s.fillEllipse(45, 76, 31, 7.5, 'N');
    s.fillEllipse(45, 74, 30, 6.5, (x, y) => y < 73 ? 'L' : 'D');

    // Ceramic right handle
    s.drawArc(66, 54, 11, -78, 82, 'D', 7);
    s.drawArc(66, 54, 11, -72, 72, 'T', 4);
    s.drawArc(66, 54, 11, -60, -10, 'H', 2);

    // Tapered ceramic coffee cup body
    const cupShade = (x, y) => dither(x, y, (-(x - 20) * 0.48 - (y - 36) * 0.52) / 56 + 0.85, ['N', 'D', 'M', 'T', 'L']);
    s.fillPoly([[20, 38], [70, 38], [64, 72], [26, 72]], cupShade);
    s.fillEllipse(45, 71, 19, 5, 'D');
    // Warm cream crema/latte foam rim
    s.fillEllipse(45, 38, 25, 6.5, 'W');
    s.fillEllipse(45, 39, 21, 4.5, 'G');
    s.fillEllipse(44, 38.5, 16, 2.8, 'C');

    // Subtle brass collar + crisp cream '3W' mark
    s.fillRect(24, 52, 42, 2, 'G');
    s.drawPixelText('3W', 46, 57, 2, 'N', { font: '3x5', gap: 2 });
    s.drawPixelText('3W', 45, 56, 2, 'W', { font: '3x5', gap: 2 });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(46, 86, 30, 4);
    return s.finalize();
  }

  /* 6. LICIOUS — Rich ruby-rose butcher stamp / heart-cloche medallion with cream L */
  function buildLicious() {
    const s = createSprite({
      N: '#12172E', D: '#5C1128', M: '#941E3E', R: '#CC3357', L: '#F26B88', H: '#FFB3C2',
      G: BRASS, Q: BRASS_HI, B: BRASS_SH,
      C: CREAM, W: CREAM_HI, S: CREAM_SH
    });
    // Brass scalloped stamp rim
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      s.fillCircle(48 + Math.cos(a) * 29, 47 + Math.sin(a) * 29, 7.2, (x, y) => y < 44 ? 'Q' : 'G');
    }
    // Heart-medallion body
    const rubyShade = (x, y) => dither(x, y, (-(x - 20) * 0.35 - (y - 18) * 0.65) / 64 + 0.86, ['N', 'D', 'M', 'R', 'L']);
    s.fillCircle(48, 47, 29, rubyShade);
    // Heart-top lobes bulge for diegetic butcher-heart stamp silhouette
    s.fillCircle(35, 34, 15, rubyShade);
    s.fillCircle(61, 34, 15, rubyShade);
    s.fillPoly([[21, 41], [75, 41], [48, 76]], rubyShade);

    // Inner stitched cream ring
    s.drawArc(48, 47, 23, 0, 360, 'C', 1.8);
    // Specular kiss on upper-left lobe
    s.drawArc(35, 34, 11.5, 190, 260, 'H', 2.4);

    // Bold cream L monogram centered cleanly
    s.drawPixelText('L', 50, 35, 4, 'N');
    s.drawPixelText('L', 48, 33, 4, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 26, 4);
    return s.finalize();
  }

  /* 7. DISTRICT — Royal plum-violet cinema/concert ticket stub with gold corner */
  function buildDistrict() {
    const s = createSprite({
      N: '#12172E', D: '#2E184F', M: '#4E2982', P: '#7643BA', L: '#A97BE6', H: '#D7BAFF',
      G: BRASS, Q: BRASS_HI, B: BRASS_SH,
      C: CREAM, W: CREAM_HI, S: CREAM_SH
    });
    // Wide retro cinema/concert ticket stub
    const tickShade = (x, y) => dither(x, y, (-(x - 14) * 0.32 - (y - 24) * 0.68) / 68 + 0.85, ['N', 'D', 'M', 'P', 'L']);
    s.fillRoundRect(11, 25, 74, 46, 5, tickShade);
    // Bottom 3D bevel edge
    s.fillRect(13, 67, 70, 4, 'D');

    // Gold top-right stub corner accent
    s.fillPoly([[63, 25], [85, 25], [85, 47]], (x, y) => (x + y < 114) ? 'Q' : 'G');
    s.fillRect(13, 26, 50, 2, 'H');

    // Perforation tear notches on left & right edges + vertical dotted stub seam
    s.clearCircle(11, 48, 5.5);
    s.clearCircle(85, 48, 5.5);
    for (let py = 29; py <= 65; py += 5) {
      s.fillRect(62, py, 2.5, 2.5, 'C');
    }

    // Inner ticket border frame & crisp cream 'D' monogram
    s.fillRect(19, 31, 39, 2, 'L');
    s.fillRect(19, 61, 39, 2, 'D');
    s.drawPixelText('D', 39, 36, 4, 'N');
    s.drawPixelText('D', 38, 34, 4, 'W');

    // Small star & barcode bars on right stub
    s.fillCircle(73, 41, 3, 'W');
    for (let by = 49; by <= 61; by += 3) s.fillRect(68, by, 10, 1.5, 'C');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 36, 4);
    return s.finalize();
  }

  /* 8. ZEPTO — Deep purple lightning-bolt scooter crate with glowing lavender Z */
  function buildZepto() {
    const s = createSprite({
      N: '#12172E', D: '#27144D', M: '#442480', P: '#6B3CC2', L: '#9E74EB', H: '#D6BEFF',
      Y: BRASS_HI, G: BRASS, C: CREAM, W: CREAM_HI
    });
    // Insulated delivery crate body (with overhang lid and straps)
    s.fillRoundRect(15, 29, 66, 48, 7, (x, y) => dither(x, y, (-(x - 15) * 0.35 - (y - 29) * 0.65) / 68 + 0.82, ['N', 'D', 'M', 'P', 'L']));
    // Overhanging padded top lid
    s.fillRoundRect(12, 20, 72, 15, 5, (x, y) => y < 24 ? 'L' : y < 30 ? 'P' : 'M');
    s.fillRect(15, 21, 66, 2, 'H');
    // Strap clasps on crate front
    s.fillRoundRect(22, 32, 6, 10, 2, 'G');
    s.fillRoundRect(68, 32, 6, 10, 2, 'G');
    s.fillRect(23, 33, 4, 3, 'Y');
    s.fillRect(69, 33, 4, 3, 'Y');

    // Electric lightning bolt peeking on upper-right edge
    s.fillPoly([[70, 12], [84, 12], [77, 25], [85, 25], [71, 41], [74, 28], [67, 28]], 'Y');
    s.fillPoly([[72, 14], [81, 14], [75, 25]], 'W');

    // Glowing lavender/cream Z monogram on front face
    s.drawPixelText('Z', 49, 43, 4, 'N');
    s.drawPixelText('Z', 47, 41, 4, 'H');
    s.fillRect(38, 41, 20, 3, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 4);
    return s.finalize();
  }

  /* 9. BLINKIT — Sunny mustard-yellow express delivery bag with crisp dark B */
  function buildBlinkit() {
    const s = createSprite({
      N: '#12172E', D: '#6E460C', M: '#AD7416', Y: '#E3A724', L: '#FAD14D', H: '#FFF099',
      G: '#257A4B', g: '#4AC27D', C: CREAM, W: CREAM_HI
    });
    // Twin arched woven carry handles at top
    s.drawArc(48, 29, 14, 185, 355, 'D', 5.5);
    s.drawArc(48, 29, 14, 190, 350, 'C', 3);

    // Tapered upright paper/canvas express delivery bag
    const bagShade = (x, y) => dither(x, y, (-(x - 18) * 0.30 - (y - 24) * 0.70) / 62 + 0.86, ['D', 'M', 'Y', 'L', 'H']);
    s.fillPoly([[21, 25], [75, 25], [80, 77], [16, 77]], bagShade);
    // Folded top cuff & green express tape stripe
    s.fillRect(20, 25, 56, 9, 'L');
    s.fillRect(20, 25, 56, 2.5, 'H');
    s.fillRect(20, 34, 56, 4, 'G');
    s.fillRect(20, 34, 56, 1.5, 'g');
    // Subtle folded side gusset shadow
    s.fillPoly([[71, 26], [75, 26], [80, 77], [74, 77]], 'M');

    // Crisp dark twilight-indigo B monogram centered on bag
    s.drawPixelText('B', 49, 45, 4, 'L');
    s.drawPixelText('B', 48, 44, 4, 'N');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 32, 4);
    return s.finalize();
  }

  /* 10. DMART — Emerald-green grocery shopping basket with crisp cream handle */
  function buildDMart() {
    const s = createSprite({
      N: '#12172E', D: '#10452D', M: '#1A7349', G: '#2CA86B', L: '#63D699', H: '#A8F5C8',
      C: CREAM, W: CREAM_HI, S: CREAM_SH, B: BRASS
    });
    // Tall arched cream carry handle rising above basket
    s.drawArc(48, 39, 24, 185, 355, 'S', 6.5);
    s.drawArc(48, 39, 24, 190, 350, 'C', 4.5);
    s.drawArc(48, 39, 24, 215, 325, 'W', 2.2);

    // Flared emerald-green basket body
    const bskShade = (x, y) => dither(x, y, (-(x - 14) * 0.30 - (y - 38) * 0.70) / 50 + 0.85, ['N', 'D', 'M', 'G', 'L']);
    s.fillPoly([[13, 39], [83, 39], [75, 78], [21, 78]], bskShade);
    // Molded top rim lip
    s.fillRoundRect(10, 34, 76, 9, 3, (x, y) => y < 37 ? 'H' : y < 40 ? 'L' : 'G');
    // Brass handle pivot rivets
    s.fillCircle(23, 38.5, 3, 'B');
    s.fillCircle(73, 38.5, 3, 'B');

    // Ventilation basket slots (left & right wings)
    [22, 29, 64, 71].forEach((sx) => {
      s.fillRoundRect(sx, 48, 3.5, 22, 1.5, 'N');
    });

    // Center cream badge & crisp D monogram
    s.fillRoundRect(36, 46, 24, 26, 4, 'D');
    s.fillRoundRect(35, 45, 24, 25, 4, 'C');
    s.fillRect(37, 46, 20, 2, 'W');
    s.drawPixelText('D', 47, 48, 3, 'M');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 30, 4);
    return s.finalize();
  }

  /* 11. BIGBASKET — Fresh olive-lime woven produce basket with tiny orange/red fruit peeks */
  function buildBigBasket() {
    const s = createSprite({
      N: '#12172E', D: '#2A4214', M: '#49731F', G: '#72AB2E', L: '#A9DB53', H: '#D6F58C',
      O: '#EB6D24', o: '#FFA852', R: '#D62E42', r: '#FF7D8A',
      C: CREAM, W: CREAM_HI, S: CREAM_SH
    });
    // Woven wicker arched handle
    s.drawArc(48, 43, 25, 190, 350, 'D', 6);
    s.drawArc(48, 43, 25, 195, 345, 'L', 3.5);

    // Peeking fresh produce (leafy greens, tangerine orange, ruby apple)
    s.fillCircle(31, 37, 9, (x, y) => y < 35 ? 'o' : 'O');
    s.fillCircle(28, 34, 2.5, 'W');
    s.fillCircle(63, 36, 9.5, (x, y) => y < 34 ? 'r' : 'R');
    s.fillCircle(60, 33, 2.5, 'W');
    s.fillEllipse(48, 34, 11, 8, 'G');
    s.fillEllipse(46, 31, 7, 4, 'L');

    // Rounded woven olive-lime basket body with cross-hatch weave
    s.fillPoly([[14, 42], [82, 42], [72, 78], [24, 78]], (x, y) => {
      const weave = (((x >> 2) + (y >> 2)) & 1) === 0 ? 0.12 : -0.10;
      const lit = (-(x - 16) * 0.25 - (y - 42) * 0.75) / 48 + 0.80 + weave;
      return dither(x, y, lit, ['N', 'D', 'M', 'G', 'L']);
    });
    // Rim band
    s.fillRoundRect(11, 39, 74, 8, 3, (x, y) => y < 42 ? 'H' : 'G');

    // Cream woven front label with 'BB'
    s.fillRoundRect(34, 52, 28, 19, 3, 'D');
    s.fillRoundRect(33, 51, 28, 18, 3, 'C');
    s.fillRect(35, 52, 24, 2, 'W');
    s.drawPixelText('BB', 47, 53, 3, 'M', { font: '3x5', gap: 2 });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* 12. FOODBOOK — Warm amber-orange hardcover recipe/menu book with cream fork emblem */
  function buildFoodbook() {
    const s = createSprite({
      N: '#12172E', D: '#6E270C', M: '#AD4215', O: '#E06E26', L: '#FFA14D', H: '#FFD499',
      G: BRASS, Q: BRASS_HI, C: CREAM, W: CREAM_HI, S: CREAM_SH
    });
    // Brass bookmark ribbon hanging from bottom edge
    s.fillPoly([[58, 74], [67, 74], [67, 84], [62.5, 80], [58, 84]], 'G');
    s.fillRect(59, 75, 3, 6, 'Q');

    // Cream page block peeking along right & bottom
    s.fillRoundRect(20, 18, 59, 60, 5, 'S');
    s.fillRect(22, 70, 55, 6, 'C');
    s.fillRect(72, 20, 5, 54, 'C');

    // Hardcover amber-orange cover + deep leather spine
    s.fillRoundRect(16, 14, 58, 59, 5, (x, y) => dither(x, y, (-(x - 16) * 0.35 - (y - 14) * 0.65) / 68 + 0.85, ['D', 'M', 'O', 'L', 'H']));
    s.fillRoundRect(16, 14, 11, 59, 4, 'D');
    s.fillRect(27, 15, 2, 57, 'N');
    s.fillRect(29, 15, 1.5, 57, 'H');

    // Brass corner guards on cover
    s.fillPoly([[64, 14], [74, 14], [74, 24]], 'G');
    s.fillPoly([[64, 73], [74, 73], [74, 63]], 'G');

    // Cream fork & plate emblem centered on front cover
    s.fillCircle(51, 43, 15, 'M');
    s.drawArc(51, 43, 13.5, 0, 360, 'Q', 1.8);
    // Fork
    s.fillRect(46, 40, 3.5, 16, 'W');
    s.fillRoundRect(43, 34, 9.5, 7, 2, 'W');
    s.fillRect(43, 29, 2, 6, 'W');
    s.fillRect(46.7, 29, 2, 6, 'W');
    s.fillRect(50.5, 29, 2, 6, 'W');
    // Spoon beside fork
    s.fillRect(55, 41, 3, 15, 'C');
    s.fillEllipse(56.5, 35, 3.5, 5.5, 'C');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 30, 4);
    return s.finalize();
  }

  /* ==========================================================================
   * TRAVEL & CABS (13)
   * ========================================================================== */

  /* 13. GOIBIBO — Coral-orange glossy luggage suitcase with cobalt handle & brass corner */
  function buildGoibibo() {
    const s = createSprite({
      N: '#12172E', D: '#781E12', M: '#BA361E', O: '#F05E35', L: '#FF9166', H: '#FFC8AD',
      B: '#1B3E8A', b: '#3574DB', c: '#7EB3FA',
      G: BRASS, Q: BRASS_HI, C: CREAM, W: CREAM_HI
    });
    // Twin bottom caster wheels
    s.fillCircle(30, 77, 4.5, 'N'); s.fillCircle(29, 76, 2, 'c');
    s.fillCircle(66, 77, 4.5, 'N'); s.fillCircle(65, 76, 2, 'c');

    // Telescopic cobalt-blue top handle
    s.fillRect(34, 15, 5, 14, 'B');
    s.fillRect(57, 15, 5, 14, 'B');
    s.fillRoundRect(32, 11, 32, 7, 3, (x, y) => y < 14 ? 'c' : 'b');

    // Glossy coral-orange hard-shell suitcase body
    s.fillRoundRect(20, 27, 56, 49, 8, (x, y) => dither(x, y, (-(x - 20) * 0.35 - (y - 27) * 0.65) / 62 + 0.85, ['D', 'M', 'O', 'L', 'H']));
    // Molded vertical luggage ribs
    [30, 64].forEach((rx) => {
      s.fillRect(rx, 31, 2.5, 40, 'M');
      s.fillRect(rx + 2, 31, 1.5, 40, 'L');
    });

    // Brass reinforced top-left & bottom-right corners
    s.fillPoly([[20, 39], [20, 27], [32, 27]], 'G');
    s.fillPoly([[76, 64], [76, 76], [64, 76]], 'G');
    s.set(24, 30, 'Q');
    s.set(71, 72, 'Q');

    // Cobalt travel sticker badge + crisp cream 'GO'
    s.fillRoundRect(31, 41, 34, 21, 5, 'B');
    s.fillRoundRect(31, 41, 34, 4, 2, 'b');
    s.drawPixelText('GO', 49, 45, 2, 'N', { gap: 2 });
    s.drawPixelText('GO', 48, 44, 2, 'W', { gap: 2 });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* 14. CLEARTRIP — Tangerine-orange boarding pass ticket with white plane cutout */
  function buildCleartrip() {
    const s = createSprite({
      N: '#12172E', D: '#78260C', M: '#BA4114', O: '#EE6F26', L: '#FFA152', H: '#FFD4A6',
      C: CREAM, W: CREAM_HI, S: CREAM_SH
    });
    // Boarding pass rectangle
    const passShade = (x, y) => dither(x, y, (-(x - 10) * 0.30 - (y - 26) * 0.70) / 68 + 0.85, ['D', 'M', 'O', 'L', 'H']);
    s.fillRoundRect(10, 26, 76, 44, 6, passShade);
    s.fillRect(14, 27, 68, 2.5, 'H');
    s.fillRect(12, 66, 72, 4, 'D');

    // Semicircular tear notches top & bottom at x=61 + dotted stub seam
    s.clearCircle(61, 26, 5);
    s.clearCircle(61, 70, 5);
    for (let py = 33; py <= 63; py += 5) {
      s.fillRect(60, py, 2.2, 2.5, 'C');
    }

    // Crisp cream airplane flying diagonally right-upward
    const drawPlane = (ox, oy, ch) => {
      // Fuselage
      s.drawLine(21 + ox, 54 + oy, 50 + ox, 39 + oy, ch, 5);
      // Swept wings
      s.fillPoly([[29 + ox, 47 + oy], [37 + ox, 33 + oy], [43 + ox, 36 + oy], [37 + ox, 49 + oy]], ch);
      s.fillPoly([[33 + ox, 51 + oy], [44 + ox, 58 + oy], [48 + ox, 55 + oy], [40 + ox, 46 + oy]], ch);
      // Tail fin
      s.fillPoly([[19 + ox, 52 + oy], [22 + ox, 44 + oy], [26 + ox, 48 + oy]], ch);
    };
    drawPlane(1.5, 2, 'D');
    drawPlane(0, 0, 'W');

    // Stub barcode bars on right
    for (let by = 36; by <= 58; by += 4) {
      s.fillRect(67, by, (by % 8 === 0) ? 12 : 9, 2, 'C');
    }

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 36, 4);
    return s.finalize();
  }

  /* 15. MAKEMYTRIP — Deep navy passport/ticket badge with tilted crimson MY ribbon */
  function buildMakeMyTrip() {
    const s = createSprite({
      N: '#12172E', D: '#14224A', M: '#1E3675', B: '#3157AD', L: '#638CE0',
      R: '#7A1424', r: '#C7263E', p: '#F05B6E',
      G: BRASS, Q: BRASS_HI, C: CREAM, W: CREAM_HI
    });
    // Cream passport page edge on right
    s.fillRoundRect(23, 16, 54, 62, 5, 'C');
    // Deep navy passport cover
    s.fillRoundRect(19, 14, 54, 61, 6, (x, y) => dither(x, y, (-(x - 19) * 0.32 - (y - 14) * 0.68) / 68 + 0.85, ['N', 'D', 'M', 'B', 'L']));
    s.fillRect(19, 15, 7, 59, 'N');
    s.fillRect(26, 16, 1.5, 57, 'L');

    // Gold passport globe emblem at top
    s.drawArc(48, 28, 8.5, 0, 360, 'G', 1.8);
    s.drawLine(40, 28, 56, 28, 'Q', 1.5);
    s.drawLine(48, 20, 48, 36, 'Q', 1.5);

    // Tilted crimson sash ribbon across center
    s.fillPoly([[17, 47], [77, 36], [77, 57], [17, 68]], 'R');
    s.fillPoly([[17, 45], [77, 34], [77, 54], [17, 65]], (x, y) => y < 48 ? 'p' : 'r');

    // Crisp cream MY lettering on ribbon
    s.drawPixelText('MY', 49, 44, 3, 'N', { font: '3x5', gap: 2 });
    s.drawPixelText('MY', 48, 43, 3, 'W', { font: '3x5', gap: 2 });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* 16. EASEMYTRIP — Sky-blue airplane soaring diagonally across small cream cloud */
  function buildEaseMyTrip() {
    const s = createSprite({
      N: '#12172E', D: '#133B6B', M: '#1F64AD', B: '#399EE3', L: '#7AD1FF', H: '#C4EDFF',
      C: CREAM, W: CREAM_HI, S: CREAM_SH
    });
    // Fluffy stepped cream cloud base (lower-left to center)
    const cloudShade = (x, y) => y < 56 ? 'W' : y < 65 ? 'C' : 'S';
    s.fillCircle(28, 61, 12, cloudShade);
    s.fillCircle(44, 56, 15, cloudShade);
    s.fillCircle(61, 62, 11, cloudShade);
    s.fillRoundRect(20, 58, 50, 15, 7, cloudShade);

    // Cream contrail arc behind plane
    s.drawArc(40, 48, 22, 140, 210, 'C', 2.5);

    // Sleek sky-blue jet soaring diagonally bottom-left to top-right
    const jetShade = (x, y) => dither(x, y, (-(x - 20) * 0.25 - (y - 16) * 0.75) / 56 + 0.86, ['D', 'M', 'B', 'L', 'H']);
    // Main fuselage
    s.drawLine(25, 58, 76, 20, 'D', 8.5);
    s.drawLine(24, 56, 75, 18, 'L', 6);
    s.drawLine(26, 54, 72, 19, 'H', 2.5);
    // Swept upper wing & lower wing
    s.fillPoly([[38, 44], [32, 18], [41, 20], [52, 36]], jetShade);
    s.fillPoly([[46, 42], [65, 60], [72, 55], [56, 35]], jetShade);
    // Tail stabilizer
    s.fillPoly([[21, 56], [17, 42], [24, 44], [30, 52]], jetShade);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(46, 86, 30, 4);
    return s.finalize();
  }

  /* 17. INDIGO — Deep indigo-blue angled airplane tail fin with white dotted flight dots */
  function buildIndigo() {
    const s = createSprite({
      N: '#12172E', D: '#161D54', M: '#23338F', B: '#3856C7', L: '#7191F5', H: '#B5C9FF',
      C: CREAM, W: CREAM_HI
    });
    // Swept commercial airplane tail fin + curved fuselage section
    const finShade = (x, y) => dither(x, y, (-(x - 16) * 0.35 - (y - 14) * 0.65) / 68 + 0.86, ['N', 'D', 'M', 'B', 'L']);
    // Swept vertical stabilizer
    s.fillPoly([[18, 62], [44, 15], [72, 15], [64, 62]], finShade);
    // Rounded fuselage lower hull
    s.fillRoundRect(12, 58, 72, 19, 9, finShade);
    // Leading edge highlight stripe
    s.drawLine(20, 60, 45, 16, 'H', 3);
    s.fillRect(18, 60, 58, 2.5, 'L');

    // Signature IndiGo dotted flight plane pattern in warm cream
    const dots = [
      [48, 28], [55, 28], [62, 28],
      [42, 35], [49, 35], [56, 35],
      [36, 42], [43, 42], [50, 42], [57, 42],
      [44, 49], [51, 49],
      [45, 56]
    ];
    dots.forEach(([dx, dy], idx) => {
      s.fillCircle(dx, dy, 2.3, idx < 5 ? 'W' : 'C');
    });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 35, 4);
    return s.finalize();
  }

  /* 18. IXIGO — Tangerine-orange pixel locomotive / train front with cream headlight */
  function buildIxigo() {
    const s = createSprite({
      N: '#12172E', D: '#78250B', M: '#BA4114', O: '#EE6F26', L: '#FFA14D', H: '#FFD499',
      T: '#1E2C4F', G: BRASS, Q: BRASS_HI, C: CREAM, W: CREAM_HI
    });
    // Steel rails & wooden sleepers at base
    s.drawLine(26, 72, 18, 82, 'T', 3.5);
    s.drawLine(70, 72, 78, 82, 'T', 3.5);
    s.fillRect(22, 77, 52, 3, 'N');

    // Lower cowcatcher / bumper skirt
    s.fillPoly([[24, 65], [72, 65], [76, 74], [20, 74]], 'N');
    s.fillCircle(26, 68, 3.5, 'G');
    s.fillCircle(70, 68, 3.5, 'G');

    // Front-facing rounded tangerine locomotive cab
    s.fillRoundRect(22, 16, 52, 52, 14, (x, y) => dither(x, y, (-(x - 22) * 0.30 - (y - 16) * 0.70) / 56 + 0.85, ['D', 'M', 'O', 'L', 'H']));
    // Roof signal box
    s.fillRoundRect(39, 12, 18, 7, 3, 'M');
    s.fillRect(42, 14, 12, 3, 'W');

    // Twin front windshields
    s.fillRoundRect(28, 25, 17, 15, 3, 'N');
    s.fillRoundRect(51, 25, 17, 15, 3, 'N');
    s.fillRect(30, 27, 13, 11, 'T');
    s.fillRect(53, 27, 13, 11, 'T');
    s.drawLine(31, 35, 38, 28, 'H', 2);
    s.drawLine(54, 35, 61, 28, 'H', 2);

    // Central glowing cream/brass cyclops headlight
    s.fillCircle(48, 53, 9.2, 'G');
    s.fillCircle(48, 53, 7.2, 'C');
    s.fillCircle(46.5, 51.5, 4.5, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 32, 4);
    return s.finalize();
  }

  /* 19. IRCTC — Navy-blue heritage railway crest / rounded train shield with gold wheel */
  function buildIrctc() {
    const s = createSprite({
      N: '#12172E', D: '#13204A', M: '#1E377A', B: '#315BB5', L: '#6690E3',
      G: BRASS, Q: BRASS_HI, R: BRASS_SH, C: CREAM, W: CREAM_HI
    });
    // Heritage winged railway shield crest
    s.fillPoly([[11, 30], [26, 30], [26, 46], [15, 38]], 'G');
    s.fillPoly([[85, 30], [70, 30], [70, 46], [81, 38]], 'G');
    s.fillRect(13, 31, 11, 2.5, 'Q');
    s.fillRect(72, 31, 11, 2.5, 'Q');

    // Outer brass shield rim
    const shieldShape = (pad) => [
      [20 - pad, 16 - pad], [48, 12 - pad], [76 + pad, 16 - pad],
      [76 + pad, 52], [48, 80 + pad], [20 - pad, 52]
    ];
    s.fillPoly(shieldShape(3), (x, y) => y < 40 ? 'Q' : 'G');
    // Navy-blue inner crest
    s.fillPoly(shieldShape(0), (x, y) => dither(x, y, (-(x - 20) * 0.30 - (y - 14) * 0.70) / 68 + 0.85, ['N', 'D', 'M', 'B', 'L']));

    // Gold spoked railway wheel at center
    s.drawArc(48, 43, 15, 0, 360, 'Q', 3.5);
    s.drawArc(48, 43, 15, 30, 180, 'G', 3.5);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      s.drawLine(48, 43, 48 + Math.cos(a) * 14, 43 + Math.sin(a) * 14, 'G', 2);
    }
    s.fillCircle(48, 43, 5.5, 'N');
    s.fillCircle(48, 43, 4, 'W');

    // Crisp 'IR' heritage mark on lower shield tip
    s.drawPixelText('IR', 48, 61, 2, 'W', { font: '3x5', gap: 2 });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 26, 4);
    return s.finalize();
  }

  /* 20. SKYSCANNER — Cerulean-sky rising sun/cloud arch over wing emblem */
  function buildSkyscanner() {
    const s = createSprite({
      N: '#12172E', D: '#103D6B', M: '#1B66A8', B: '#2B9AE0', L: '#75D1FF', H: '#C4ECFF',
      G: BRASS, Q: BRASS_HI, C: CREAM, W: CREAM_HI, S: CREAM_SH
    });
    // Radiating cerulean sky-dome arch
    for (let y = 14; y <= 58; y++) {
      for (let x = 14; x <= 82; x++) {
        const dx = x - 48, dy = y - 54;
        const d = Math.hypot(dx, dy);
        if (d <= 33 && y <= 54) {
          const lit = (1 - d / 33) * 0.6 + (-(x - 20) * 0.3) / 60 + 0.35;
          s.set(x, y, dither(x, y, lit, ['D', 'M', 'B', 'L', 'H']));
        }
      }
    }
    // Sun rays & golden rising horizon orb
    for (let i = 0; i < 5; i++) {
      const a = ((-155 + i * 32.5) * Math.PI) / 180;
      s.drawLine(48 + Math.cos(a) * 16, 54 + Math.sin(a) * 16, 48 + Math.cos(a) * 28, 54 + Math.sin(a) * 28, 'H', 2.4);
    }
    s.fillCircle(48, 52, 12, 'G');
    s.fillCircle(47, 50, 9.5, 'Q');

    // Sculpted cream winged cloud chevron cradling the horizon
    s.fillCircle(30, 58, 10, 'C');
    s.fillCircle(66, 58, 10, 'C');
    s.fillCircle(48, 59, 12, 'W');
    s.fillPoly([[16, 58], [48, 76], [80, 58], [72, 69], [48, 80], [24, 69]], 'W');
    s.fillPoly([[24, 65], [48, 78], [72, 65], [48, 72]], 'S');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* 21. AIRBNB — Warm coral-rose heart-loop / cottage roof symbol on cream */
  function buildAirbnb() {
    const s = createSprite({
      N: '#12172E', D: '#6E182D', M: '#AD2A47', R: '#EB4D62', L: '#FF8593', H: '#FFC2C9',
      C: CREAM, W: CREAM_HI, S: CREAM_SH
    });
    // Cozy cottage-roof cream ceramic plaque (angled roof peak + rounded bottom)
    const roofShade = (x, y) => dither(x, y, (-(x - 16) * 0.25 - (y - 16) * 0.75) / 68 + 0.88, ['S', 'C', 'W']);
    s.fillPoly([[48, 13], [82, 39], [80, 66], [68, 78], [28, 78], [16, 66], [14, 39]], roofShade);
    s.fillRoundRect(16, 39, 64, 39, 14, roofShade);
    // Warm chimney bump on upper right roof
    s.fillRoundRect(62, 18, 10, 14, 2, 'C');

    // Iconic coral-rose Belo A-heart loop centered cleanly
    const drawBelo = (ox, oy, ch) => {
      // Swept A-frame sides
      s.drawLine(48 + ox, 26 + oy, 30 + ox, 57 + oy, ch, 6.2);
      s.drawLine(48 + ox, 26 + oy, 66 + ox, 57 + oy, ch, 6.2);
      // Bottom twin lobes curving into center heart drop
      s.drawArc(38 + ox, 58 + oy, 9.5, 10, 195, ch, 6.2);
      s.drawArc(58 + ox, 58 + oy, 9.5, -15, 170, ch, 6.2);
      // Inner center tear loop
      s.drawArc(48 + ox, 51 + oy, 5.5, 0, 360, ch, 4.2);
    };
    drawBelo(1, 2, 'D');
    drawBelo(0, 0, 'R');
    s.drawLine(47, 26, 31, 54, 'L', 2.2);
    s.drawLine(49, 26, 65, 54, 'L', 2.2);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* 22. BIKEPHONE — Charcoal-brass retro motorcycle handlebar speedometer gauge */
  function buildBikePhone() {
    const s = createSprite({
      N: '#12172E', A: '#1E263D', M: '#334063', L: '#63759E',
      G: BRASS, Q: BRASS_HI, B: BRASS_SH,
      R: '#D93B48', C: CREAM, W: CREAM_HI
    });
    // Handlebar clamp stem & side bars
    s.fillRoundRect(10, 42, 76, 12, 5, (x, y) => y < 46 ? 'L' : y < 50 ? 'M' : 'A');
    s.fillRoundRect(41, 68, 14, 13, 3, 'A');

    // Circular analog speedometer housing
    s.fillCircle(48, 45, 31, 'B');
    s.fillCircle(48, 45, 29.5, (x, y) => dither(x, y, (-(x - 24) * 0.4 - (y - 20) * 0.6) / 56 + 0.85, ['B', 'G', 'Q']));
    s.fillCircle(48, 45, 24, 'N');
    s.fillCircle(48, 45, 22, 'A');

    // Crisp dial tick marks & redline zone
    for (let i = 0; i <= 8; i++) {
      const a = ((145 + i * 31.25) * Math.PI) / 180;
      const x0 = 48 + Math.cos(a) * 15.5;
      const y0 = 45 + Math.sin(a) * 15.5;
      const x1 = 48 + Math.cos(a) * 20;
      const y1 = 45 + Math.sin(a) * 20;
      s.drawLine(x0, y0, x1, y1, i >= 7 ? 'R' : 'C', 2.2);
    }
    // Digital trip odometer pill at lower dial
    s.fillRoundRect(39, 55, 18, 6, 1.5, 'N');
    s.fillRect(41, 57, 14, 2, 'Q');

    // Speedometer needle & brass hub cap
    s.drawLine(48, 45, 62, 31, 'R', 3.2);
    s.fillCircle(48, 45, 5, 'G');
    s.fillCircle(47, 44, 2.5, 'Q');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 22, 4);
    return s.finalize();
  }

  /* 23. UBER — Obsidian-slate sleek license plate / minimalist pill with crisp cream UBER bar */
  function buildUber() {
    const s = createSprite({
      N: '#12172E', D: '#181F36', M: '#263152', L: '#425280', H: '#7487BA',
      G: BRASS, Q: BRASS_HI, C: CREAM, W: CREAM_HI
    });
    // Sleek stamped obsidian-slate vehicle license plate
    s.fillRoundRect(10, 26, 76, 44, 8, (x, y) => dither(x, y, (-(x - 10) * 0.25 - (y - 26) * 0.75) / 62 + 0.80, ['N', 'D', 'M', 'L']));
    s.fillRect(15, 27, 66, 2, 'H');
    // Subtle cream recessed plate border
    s.fillRect(14, 31, 68, 1.5, 'L');
    s.fillRect(14, 63, 68, 1.5, 'N');

    // Twin brass plate mounting bolts
    [[19, 34], [77, 34]].forEach(([bx, by]) => {
      s.fillCircle(bx, by, 2.6, 'G');
      s.set(bx - 1, by - 1, 'Q');
    });

    // Crisp cream UBER wordmark bar
    s.drawPixelText('UBER', 49, 41, 3, 'N', { gap: 2 });
    s.drawPixelText('UBER', 48, 39, 3, 'W', { gap: 2 });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 36, 4);
    return s.finalize();
  }

  /* 24. NAMMA YATRI — Warm golden-yellow auto-rickshaw silhouette from front with green windshield stripe */
  function buildNammaYatri() {
    const s = createSprite({
      N: '#12172E', D: '#784A0B', M: '#B87716', Y: '#EDAB24', L: '#FFD34D', H: '#FFEE94',
      G: '#144D35', g: '#218557', h: '#52CC8E',
      T: '#243661', C: CREAM, W: CREAM_HI
    });
    // Twin rear wheels & central front tire
    s.fillRoundRect(19, 64, 11, 14, 4, 'N');
    s.fillRoundRect(66, 64, 11, 14, 4, 'N');
    s.fillRoundRect(41, 62, 14, 18, 5, 'N');
    s.fillRect(45, 66, 6, 10, 'T');

    // Golden-yellow front body cowling & mudguard
    s.fillRoundRect(20, 44, 56, 24, 9, (x, y) => dither(x, y, (-(x - 20) * 0.30 - (y - 44) * 0.70) / 48 + 0.85, ['D', 'M', 'Y', 'L']));
    s.fillRoundRect(39, 58, 18, 8, 4, 'Y');

    // Emerald-green canopy roof & visor stripe
    s.fillRoundRect(22, 15, 52, 18, 9, (x, y) => y < 21 ? 'h' : y < 27 ? 'g' : 'G');
    s.fillRect(21, 29, 54, 4, 'L');

    // Panoramic twilight windshield + pillars + diagonal reflection
    s.fillRoundRect(24, 32, 48, 14, 4, 'N');
    s.fillRect(26, 33, 44, 11, 'T');
    s.drawLine(31, 43, 41, 33, 'W', 2);
    s.drawLine(48, 33, 48, 44, 'G', 2.5);

    // Twin warm cream headlights + front bumper grille
    s.fillCircle(28, 55, 4.5, 'C'); s.fillCircle(27, 54, 2.2, 'W');
    s.fillCircle(68, 55, 4.5, 'C'); s.fillCircle(67, 54, 2.2, 'W');
    s.fillRoundRect(38, 48, 20, 5, 2, 'G');
    s.fillRect(41, 49.5, 14, 2, 'H');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 30, 4);
    return s.finalize();
  }

  /* 25. RAPIDO — Sunny-gold retro motorbike helmet with dark visor */
  function buildRapido() {
    const s = createSprite({
      N: '#12172E', D: '#6E420B', M: '#AD6D14', Y: '#E6A324', L: '#FFD04A', H: '#FFEE94',
      T: '#1A264A', B: '#395A9E', C: CREAM, W: CREAM_HI, R: '#D63848'
    });
    // Rounded 3/4 motorbike helmet shell
    for (let y = 14; y <= 76; y++) {
      for (let x = 15; x <= 81; x++) {
        const dx = (x - 47) / 31;
        const dy = (y - 44) / 30;
        const d = Math.hypot(dx, dy);
        if (d <= 1.0 && (y <= 67 || x < 54)) {
          const lit = (-dx * 0.42 - dy * 0.58) * 0.5 + 0.52;
          s.set(x, y, dither(x, y, lit, ['D', 'M', 'Y', 'L', 'H']));
        }
      }
    }
    // Bold racing stripe over crown
    s.drawArc(47, 44, 27, 215, 295, 'R', 4.5);
    s.drawArc(47, 44, 23, 220, 285, 'W', 2.2);

    // Padded dark-indigo lower neck trim
    s.fillRoundRect(20, 65, 38, 10, 4, 'N');
    s.fillRect(23, 66, 32, 2.5, 'T');

    // Smoked dark twilight-indigo helmet visor across front-right
    s.fillRoundRect(43, 30, 37, 24, 9, (x, y) => dither(x, y, (-(x - 43) * 0.35 - (y - 30) * 0.65) / 38 + 0.72, ['N', 'T', 'B']));
    s.drawLine(50, 49, 64, 33, 'C', 2.4);
    s.drawLine(60, 49, 71, 37, 'W', 1.8);

    // Brass visor hinge stud on side
    s.fillCircle(39, 44, 4.5, 'N');
    s.fillCircle(39, 44, 3.2, 'C');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(46, 86, 28, 4);
    return s.finalize();
  }

  const SPECS = [
    { id: 'eazydiner',   name: 'EazyDiner',   build: buildEazyDiner },
    { id: 'swiggy',      name: 'Swiggy',      build: buildSwiggy },
    { id: 'zomato',      name: 'Zomato',      build: buildZomato },
    { id: 'dominos',     name: "Domino's",    build: buildDominos },
    { id: 'third_wave',  name: 'Third Wave',  build: buildThirdWave },
    { id: 'licious',     name: 'Licious',     build: buildLicious },
    { id: 'district',    name: 'District',    build: buildDistrict },
    { id: 'zepto',       name: 'Zepto',       build: buildZepto },
    { id: 'blinkit',     name: 'Blinkit',     build: buildBlinkit },
    { id: 'dmart',       name: 'DMart',       build: buildDMart },
    { id: 'bigbasket',   name: 'bigbasket',   build: buildBigBasket },
    { id: 'foodbook',    name: 'Foodbook',    build: buildFoodbook },
    { id: 'goibibo',     name: 'Goibibo',     build: buildGoibibo },
    { id: 'cleartrip',   name: 'Cleartrip',   build: buildCleartrip },
    { id: 'makemytrip',  name: 'MakeMyTrip',  build: buildMakeMyTrip },
    { id: 'easemytrip',  name: 'EaseMyTrip',  build: buildEaseMyTrip },
    { id: 'indigo',      name: 'IndiGo',      build: buildIndigo },
    { id: 'ixigo',       name: 'ixigo',       build: buildIxigo },
    { id: 'irctc',       name: 'IRCTC',       build: buildIrctc },
    { id: 'skyscanner',  name: 'Skyscanner',  build: buildSkyscanner },
    { id: 'airbnb',      name: 'Airbnb',      build: buildAirbnb },
    { id: 'bikephone',   name: 'BikePhone',   build: buildBikePhone },
    { id: 'uber',        name: 'Uber',        build: buildUber },
    { id: 'namma_yatri', name: 'Namma Yatri', build: buildNammaYatri },
    { id: 'rapido',      name: 'Rapido',      build: buildRapido }
  ];

  root.PIXEL_CITY_P1_FOOD_TRAVEL = SPECS.map((s) => {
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
