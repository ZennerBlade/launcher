/* ============================================================================
 * Obsidian Launcher — Theme #2: Nocturne 8-Bit
 * 14 Bespoke 96×96 Diegetic Drawer Icons — Google Suite & Productivity
 * Uses window.PixelSpriteLib. Exposes window.PIXEL_CITY_DRAWER_GOOGLE_PROD.
 * ============================================================================ */
(function (root) {
  'use strict';

  const L = root.PixelSpriteLib;
  if (!L) throw new Error('Load pixel_city_sprite_lib.js before pixel_city_drawer_google_prod.js');
  const { CREAM_HI, CREAM, CREAM_SH, BRASS_HI, BRASS, BRASS_SH, dither, createSprite } = L;

  /* 1. GOOGLE MESSAGES — Overlapping Cobalt & Electric-Blue Speech Bubbles */
  function buildGoogleMessages() {
    const s = createSprite({
      d: '#0E2E7A', C: '#1546B8', M: '#1C5ED9',
      B: '#2874F0', L: '#579DFF', P: '#94C2FF', W: CREAM_HI
    });
    // Rear deep-cobalt speech bubble (upper-left)
    s.fillRoundRect(11, 17, 56, 39, 19, (x, y) => {
      const t = (-(x - 12) * 0.30 - (y - 17) * 0.70) / 48 + 0.80;
      return dither(x, y, t, ['d', 'C', 'M']);
    });
    // Subtle deep separation crescent under front bubble edge
    s.fillRoundRect(18, 24, 67, 46, 22, 'd');
    // Front electric-blue-to-periwinkle speech bubble
    const frontShade = (x, y) => {
      const t = (-(x - 20) * 0.36 - (y - 26) * 0.64) / 62 + 0.82;
      return dither(x, y, t, ['C', 'M', 'B', 'L', 'P']);
    };
    s.fillRoundRect(20, 26, 65, 44, 21, frontShade);
    // Pointed bottom-center chat tail (matching Google Messages silhouette)
    s.fillPoly([[33, 64], [49.5, 80.5], [53, 64]], frontShade);
    s.fillCircle(49.5, 78.5, 2.2, 'M');
    // Subtle dark inner ridge where rear bubble dips behind front bubble
    s.drawArc(41, 47, 21.8, 184, 248, 'd', 1.5);
    // Clean upper-left specular highlight arc on front bubble
    s.drawArc(41, 47, 16.5, 198, 260, 'W', 2.0);
    s.drawLine(41, 30.5, 58, 30.5, 'P', 2.0);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(49, 86, 30, 4);
    return Object.assign({ id: 'google_messages', name: 'Google Messages', size: 96 }, s.finalize());
  }

  /* 2. GOOGLE AUTHENTICATOR — 4-Color 6-Arm Horizontal Asterisk Pinwheel */
  function buildGoogleAuthenticator() {
    const s = createSprite({
      y: '#B37409', Y: '#FBBC04', l: '#FFE273',
      g: '#176632', G: '#34A853', m: '#7EE09B',
      b: '#14429E', B: '#1A73E8', s: '#72B4FF',
      r: '#941D19', R: '#EA4335', p: '#FF8A80',
      N: '#112B7A', W: CREAM_HI
    });
    const cx = 48, cy = 46;
    const arm = (x1, y1, x2, y2, dark, mid, hi) => {
      s.drawLine(x1, y1, x2, y2, dark, 15.2);
      s.drawLine(x1 - 0.5, y1 - 0.7, x2 - 0.5, y2 - 0.7, mid, 12.2);
      // Crisp specular highlight line along upper side of arm
      s.drawLine(x1, y1 - 2.4, x2, y2 - 2.4, hi, 3.0);
    };

    // Bottom inverted-V red arms
    arm(cx, cy, 33, 72, 'r', 'R', 'p');
    arm(cx, cy, 63, 72, 'r', 'R', 'p');
    // Top-left yellow arm
    arm(cx, cy, 33, 20, 'y', 'Y', 'l');
    // Left horizontal green arm
    arm(cx, cy, 18, cy, 'g', 'G', 'm');
    // Top-right & right horizontal blue chevron arms
    arm(cx, cy, 63, 20, 'b', 'B', 's');
    arm(cx, cy, 78, cy, 'b', 'B', 's');

    // Deep royal-navy authentic center overlap triangle
    s.fillPoly([[40, 52], [56, 52], [48, 39]], 'N');
    s.fillCircle(48, 46, 2.2, 'b');
    // Tiny specular pips on outer rounded tips
    s.fillCircle(31, 18, 1.5, 'W');
    s.fillCircle(15.5, 43.5, 1.5, 'W');
    s.fillCircle(61, 18, 1.5, 'W');
    s.fillCircle(76, 43.5, 1.5, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 29, 4);
    return Object.assign({ id: 'google_authenticator', name: 'Authenticator', size: 96 }, s.finalize());
  }

  /* 3. GOOGLE CALENDAR — 4-Color Folded-Corner Frame & Blue "31" */
  function buildGoogleCalendar() {
    const s = createSprite({
      d: '#134A9E', B: '#1A73E8', L: '#5EA1FF', S: '#9EC9FF',
      y: '#C78806', Y: '#FBBC04', l: '#FFE375',
      e: '#166E31', G: '#34A853', m: '#74E397',
      r: '#9E1B18', R: '#EA4335', p: '#FF8A80',
      C: CREAM, W: CREAM_HI, H: '#D6D9E3'
    });
    const x0 = 14, y0 = 13, x1 = 81, y1 = 80;
    const midL = 30, midR = 65, midT = 29, midB = 64;

    // Mask out rounded square with clipped bottom-right dog-ear corner
    s.fillRoundRect(x0, y0, x1 - x0 + 1, y1 - y0 + 1, 9, (x, y) => {
      // Clip outside dog-ear diagonal
      if (x + y > midR + y1) return '.';
      // Top-right dark blue corner
      if (x >= midR && y < midT) return 'd';
      // Top & left blue L-frame
      if (y < midT || (x < midL && y < midB)) {
        return dither(x, y, (-(x - x0) * 0.25 - (y - y0) * 0.75) / 56 + 0.85, ['B', 'L']);
      }
      // Right amber-yellow bar
      if (x >= midR && y < midB) {
        return dither(x, y, (-(y - midT) / 38) + 0.82, ['y', 'Y', 'l']);
      }
      // Bottom-left deep forest-green corner
      if (x < midL && y >= midB) return 'e';
      // Bottom Google green bar
      if (x < midR && y >= midB) {
        return dither(x, y, (-(x - midL) / 36) + 0.78, ['G', 'm']);
      }
      // Bottom-right folded red dog-ear triangle
      if (x >= midR && y >= midB) {
        return (x + y < midR + y1 - 2) ? 'R' : 'r';
      }
      return 'W';
    });

    // Crisp cream-white inner well with subtle inset bevel shadow
    s.fillRect(midL, midT, midR - midL, midB - midT, (x, y) => {
      if (y <= midT + 1 || x <= midL + 1) return 'H';
      return dither(x, y, (-(y - midT) / 36) + 0.88, ['C', 'W']);
    });
    // Top rim specular highlight across blue header
    s.drawLine(x0 + 6, y0 + 2, midR - 2, y0 + 2, 'S', 2.0);
    // Crisp fold crease glint on red dog-ear
    s.drawLine(midR + 1, y1 - 2, x1 - 2, midB + 1, 'p', 1.5);

    // Bold custom crisp Google-Blue "31" centered inside well (x=30..65, y=29..64)
    // Digit "3" (x=34..47, y=36..57)
    const draw31 = (ox, oy, ch) => {
      // 3 top bar & curl
      s.fillRect(36 + ox, 36 + oy, 9, 4, ch);
      s.fillRect(34 + ox, 38 + oy, 4, 3, ch);
      s.fillRect(43 + ox, 38 + oy, 4, 6, ch);
      // 3 middle bar
      s.fillRect(38 + ox, 44 + oy, 8, 4, ch);
      // 3 lower curve
      s.fillRect(43 + ox, 48 + oy, 4, 7, ch);
      s.fillRect(34 + ox, 52 + oy, 4, 3, ch);
      s.fillRect(36 + ox, 54 + oy, 9, 4, ch);
      // 1 serif + vertical stem
      s.fillRect(51 + ox, 39 + oy, 4, 3, ch);
      s.fillRect(53 + ox, 37 + oy, 4, 3, ch);
      s.fillRect(55 + ox, 36 + oy, 4, 22, ch);
    };
    draw31(1, 1, 'H');
    draw31(0, 0, 'B');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(47, 86, 33, 4);
    return Object.assign({ id: 'google_calendar', name: 'Calendar', size: 96 }, s.finalize());
  }

  /* 4. GOOGLE DOCS — Royal-Blue Backed Folded Page with Blue Ruled Lines */
  function buildGoogleDocs() {
    const s = createSprite({
      d: '#133C9E', B: '#1F5AE0', L: '#4B8AF7', S: '#93C5FF',
      A: '#C7E0FF', C: CREAM, W: CREAM_HI, H: '#D0DDF0'
    });
    // Thick royal-blue folio backing peeking around top-left and bottom
    s.fillRoundRect(14, 12, 57, 70, 8, (x, y) => {
      const t = (-(x - 14) * 0.30 - (y - 12) * 0.70) / 68 + 0.80;
      return dither(x, y, t, ['d', 'B', 'L']);
    });
    s.drawLine(20, 14, 65, 14, 'S', 2.0);
    // Subtle dark cast seam beneath white sheet
    s.fillRoundRect(23, 19, 55, 62, 6, 'd');

    // Crisp cream-white folded document page
    s.fillRoundRect(25, 16, 54, 62, 6, (x, y) => {
      // Clip top-right dog-ear corner
      if (x >= 61 && y <= 34 && (x - 61) > (y - 16)) return '.';
      return dither(x, y, (-(x - 25) * 0.25 - (y - 16) * 0.75) / 62 + 0.86, ['A', 'C', 'W']);
    });
    // Soft blue shadow beneath folded corner
    s.fillPoly([[61, 34], [79, 34], [79, 41]], 'H');
    // Sky-blue dog-ear folded flap
    s.fillPoly([[61, 16], [79, 34], [61, 34]], (x, y) => {
      return dither(x, y, (-(y - 16) / 20) + 0.85, ['L', 'S']);
    });
    s.drawLine(61, 16, 61, 34, 'B', 1.2);
    s.drawLine(61, 34, 79, 34, 'B', 1.2);
    // Subtle vertical blue left margin line accent
    s.drawLine(28, 19, 28, 75, 'S', 1.5);

    // 3 bold embossed Google-blue ruled text bars
    const drawBar = (y, w) => {
      s.fillRoundRect(35, y + 1, w, 6, 2.5, 'S');
      s.fillRoundRect(35, y, w, 6, 2.5, (x, yy) => yy <= y + 1 ? 'L' : 'B');
    };
    drawBar(42, 34);
    drawBar(53, 34);
    drawBar(64, 21);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(47, 86, 33, 4);
    return Object.assign({ id: 'google_docs', name: 'Docs', size: 96 }, s.finalize());
  }

  /* 5. GOOGLE KEEP — Golden-Amber Curled Sticky Note + Glowing Lightbulb */
  function buildGoogleKeep() {
    const s = createSprite({
      d: '#995205', o: '#CC7108', O: '#EB9614',
      Y: '#FACC15', L: '#FFE666', H: '#FFF4A8',
      P: '#FDB474', C: CREAM, W: CREAM_HI
    });
    // Sticky note base (rounded square with curled bottom-right corner)
    s.fillRoundRect(16, 13, 64, 66, 7, (x, y) => {
      if (x + y > 142) return '.';
      if (y < 21) return dither(x, y, (-(x - 16) / 64) + 0.72, ['o', 'O']);
      return dither(x, y, (-(x - 16) * 0.30 - (y - 20) * 0.70) / 68 + 0.86, ['O', 'Y', 'L']);
    });
    // Curled corner fold shadow + upturned flap
    s.fillPoly([[63, 79], [79, 63], [63, 63]], 'L');
    s.fillPoly([[63, 79], [66, 66], [79, 63]], 'H');
    s.drawLine(63, 63, 79, 63, 'o', 1.2);
    s.drawLine(63, 63, 63, 79, 'o', 1.2);
    // Crisp top-edge sticky note highlight
    s.drawLine(21, 14, 74, 14, 'H', 2.0);

    // Subtle warm shadow/rim behind lightbulb so it pops crisply off golden note
    s.fillCircle(48, 41, 18.6, 'o');
    s.fillPoly([[33, 49], [63, 49], [58, 60], [38, 60]], 'o');
    s.fillRoundRect(40, 56, 18, 16, 5.5, 'd');

    // Glowing cream-white lightbulb globe
    s.fillCircle(48, 41, 16.8, (x, y) => {
      const dist = Math.hypot(x - 48, y - 48);
      if (dist < 10.5 && y > 43) return dither(x, y, 1 - dist / 12, ['C', 'P']);
      return dither(x, y, (-(x - 32) * 0.3 - (y - 24) * 0.7) / 36 + 0.88, ['H', 'C', 'W']);
    });
    // Taper bulb neck smoothly into screw base
    s.fillPoly([[35, 49], [61, 49], [56, 59], [40, 59]], (x, y) => {
      const dist = Math.hypot(x - 48, y - 50);
      return dist < 7 ? 'P' : 'C';
    });
    // Bright white pill filament core inside bulb neck
    s.fillRoundRect(43, 47, 10, 6, 3, 'W');
    // Specular glass arc along upper-left bulb
    s.drawArc(48, 41, 13.0, 196, 258, 'W', 2.2);

    // Warm copper-amber rounded screw base with thread highlights
    s.fillRoundRect(39, 57, 18, 15, 6, (x, y) => {
      return dither(x, y, (-(x - 39) * 0.4 - (y - 57) * 0.3) / 20 + 0.75, ['d', 'o', 'O']);
    });
    s.drawLine(41, 61, 55, 61, 'L', 1.8);
    s.drawLine(42, 66, 54, 66, 'L', 1.8);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 31, 4);
    return Object.assign({ id: 'google_keep', name: 'Keep Notes', size: 96 }, s.finalize());
  }

  /* 6. GOOGLE PLAY GAMES — Faceted Emerald Play Triangle + D-Pad & Action Dots */
  function buildPlayGames() {
    const s = createSprite({
      d: '#06543A', M: '#0E8A4D', G: '#1DB95E',
      L: '#4ADE80', H: '#8EF7B2', S: '#125937',
      C: CREAM, W: CREAM_HI
    });
    // Rounded emerald Google Play triangle pointing right (x=19..83, y=13..79)
    const A = [23, 18], B = [79, 46], C = [23, 74];
    const triFill = (x, y) => {
      // Split facets: lower diagonal shadow, bright right tip, crisp upper body
      const onLower = (y - 46) > (x - 23) * -0.05 && (x - 23) * 0.50 + (y - 46) > 8;
      const onTip = x > 53 && Math.abs(y - 46) < (82 - x) * 0.86;
      if (onTip) return dither(x, y, (-(y - 36) / 28) + 0.72, ['G', 'L', 'H']);
      if (onLower) return dither(x, y, (-(y - 46) / 36) + 0.65, ['d', 'M']);
      return dither(x, y, (-(x - 19) * 0.2 - (y - 14) * 0.8) / 56 + 0.86, ['M', 'G', 'L']);
    };
    s.fillPoly([A, B, C], triFill);
    // Round the 3 vertices cleanly
    s.fillCircle(24, 20, 6.2, 'L');
    s.fillCircle(24, 72, 6.2, 'd');
    s.fillCircle(77, 46, 6.2, 'G');
    // Connect tangent borders between rounded vertices
    s.fillPoly([[18, 20], [30, 14], [80, 40], [74, 52]], (x, y) => triFill(x, y));
    s.fillPoly([[18, 72], [30, 78], [80, 52], [74, 40]], (x, y) => triFill(x, y));
    s.fillRect(18, 20, 12, 52, (x, y) => triFill(x, y));
    // Crisp specular ridge highlight along upper edge
    s.drawLine(25, 16, 74, 41, 'H', 2.0);

    // Subtle pine drop shadow then crisp cream-white D-pad cross (left)
    const drawPad = (ox, oy, ch) => {
      s.fillRoundRect(27 + ox, 42.5 + oy, 18, 7, 2.0, ch);
      s.fillRoundRect(32.5 + ox, 37 + oy, 7, 18, 2.0, ch);
      // 4 diamond action buttons (right)
      s.fillCircle(59 + ox, 39 + oy, 3.2, ch);
      s.fillCircle(59 + ox, 53 + oy, 3.2, ch);
      s.fillCircle(52 + ox, 46 + oy, 3.2, ch);
      s.fillCircle(66 + ox, 46 + oy, 3.2, ch);
    };
    drawPad(1, 1.5, 'S');
    drawPad(0, 0, 'W');
    s.fillRect(33.5, 38, 5, 2, 'C');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(46, 86, 30, 4);
    return Object.assign({ id: 'play_games', name: 'Play Games', size: 96 }, s.finalize());
  }

  /* 7. CHROME REMOTE DESKTOP — Dual Displays + Terminal Prompt + Chrome Badge */
  function buildRemoteDesktop() {
    const s = createSprite({
      d: '#133C9E', B: '#1A73E8', L: '#5DA0FF', S: '#A3D1FF',
      I: '#DCEEFF', W: CREAM_HI, C: CREAM,
      r: '#9E1D1B', R: '#EA4335', y: '#C28A0A', Y: '#FBBC04',
      g: '#186E34', G: '#34A853'
    });
    // Back remote display (upper-right)
    s.fillRoundRect(36, 15, 47, 34, 5, (x, y) => dither(x, y, (-(y - 15) / 34) + 0.85, ['B', 'L', 'S']));
    s.fillRoundRect(40, 19, 39, 26, 2.5, (x, y) => dither(x, y, (-(y - 19) / 26) + 0.85, ['S', 'I']));
    s.drawLine(40, 19, 78, 19, 'W', 1.2);

    // Front local monitor stand & pedestal base
    s.fillRect(32, 62, 11, 9, 'd');
    s.fillRect(33, 62, 9, 8, 'B');
    s.fillRoundRect(22, 69, 31, 7, 3.0, (x, y) => y < 72 ? 'L' : 'd');

    // Front local display bezel & crisp screen
    s.fillRoundRect(11, 27, 52, 37, 6, (x, y) => dither(x, y, (-(y - 27) / 37) + 0.85, ['d', 'B', 'L']));
    s.fillRoundRect(15, 31, 44, 29, 3, (x, y) => dither(x, y, (-(y - 31) / 30) + 0.88, ['I', 'W']));
    // Crisp terminal prompt `>_` inside front screen
    s.drawLine(23, 39, 31, 45, 'B', 3.0);
    s.drawLine(31, 45, 23, 51, 'B', 3.0);
    s.drawLine(35, 51, 45, 51, 'L', 3.0);

    // Overlapping 4-color Chrome ring badge (bottom-right)
    const cx = 67, cy = 62;
    s.fillCircle(cx, cy, 17.5, 'W');
    for (let py = cy - 15; py <= cy + 15; py++) {
      for (let px = cx - 15; px <= cx + 15; px++) {
        const dx = px - cx, dy = py - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > 14.5 || dist < 6.0) continue;
        const ang = Math.atan2(dy, dx) * (180 / Math.PI);
        if (ang >= -150 && ang < -30) {
          s.set(px, py, dist > 11.5 ? 'R' : 'r');
        } else if (ang >= -30 && ang < 90) {
          s.set(px, py, dist > 11.5 ? 'Y' : 'y');
        } else {
          s.set(px, py, dist > 11.5 ? 'G' : 'g');
        }
      }
    }
    // White collar & royal-blue Chrome eye
    s.fillCircle(cx, cy, 7.2, 'W');
    s.fillCircle(cx, cy, 5.2, (x, y) => (x < cx && y < cy) ? 'L' : 'B');
    s.fillCircle(cx - 1.5, cy - 1.5, 1.4, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 4);
    return Object.assign({ id: 'remote_desktop', name: 'Remote Desktop', size: 96 }, s.finalize());
  }

  /* 8. GOOGLE REWARDS — Sculpted Google-Blue Trophy Cup with Crisp White Star */
  function buildGoogleRewards() {
    const s = createSprite({
      d: '#10368A', C: '#1754C4', B: '#1A73E8',
      L: '#5EA1FF', S: '#A3D1FF', W: CREAM_HI, E: CREAM
    });
    // Sweeping rounded C-handles (left & right)
    const drawHandle = (side) => {
      const hcx = 48 + side * 20;
      for (let deg = 0; deg <= 180; deg += 4) {
        const a = ((side < 0 ? 90 + deg : -90 + deg) * Math.PI) / 180;
        const px = hcx + Math.cos(a) * 12;
        const py = 35 + Math.sin(a) * 13.5;
        s.fillCircle(px, py, 4.2, 'C');
        s.fillCircle(px - side * 0.4, py - 0.8, 2.5, 'L');
      }
      // Re-anchor horizontal top & bottom junctions into cup wall
      s.fillRect(side < 0 ? 22 : 66, 22, 10, 6, 'B');
      s.fillRect(side < 0 ? 25 : 64, 46, 8, 6, 'C');
    };
    drawHandle(-1);
    drawHandle(1);

    // Fluted trophy stem & tiered pedestal base
    s.fillRect(42, 54, 12, 14, (x, y) => dither(x, y, (-(x - 42) / 12) + 0.72, ['d', 'C', 'B', 'L']));
    s.fillRoundRect(34, 65, 28, 7, 3, (x, y) => y < 68 ? 'L' : 'C');
    s.fillRoundRect(25, 71, 46, 8, 3.5, (x, y) => y < 74 ? 'B' : 'd');
    s.drawLine(28, 72, 68, 72, 'S', 1.5);

    // Sculpted Google-blue chalice bowl
    s.fillRoundRect(27, 20, 42, 26, 5, (x, y) => {
      const t = (-(x - 27) * 0.55 - (y - 20) * 0.25) / 42 + 0.82;
      return dither(x, y, t, ['d', 'C', 'B', 'L', 'S']);
    });
    s.fillEllipse(48, 41, 21, 17, (x, y) => {
      const t = (-(x - 27) * 0.55 - (y - 26) * 0.35) / 42 + 0.78;
      return dither(x, y, t, ['d', 'C', 'B', 'L']);
    });
    // Wide flared upper chalice rim with ice-white highlight
    s.fillRoundRect(24, 16, 48, 7, 3.5, (x, y) => y < 18 ? 'S' : y < 21 ? 'L' : 'C');
    s.drawLine(27, 17, 68, 17, 'W', 1.5);

    // Crisp 5-point cream-white star centered on bowl
    const starPts = (cx, cy, ro, ri) => {
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const a = ((-90 + i * 36) * Math.PI) / 180;
        const r = (i % 2 === 0) ? ro : ri;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
      }
      return pts;
    };
    s.fillPoly(starPts(48, 38.5, 11.2, 4.9), 'd');
    s.fillPoly(starPts(48, 37, 11.2, 4.9), (x, y) => y < 37 ? 'W' : 'E');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return Object.assign({ id: 'google_rewards', name: 'Rewards', size: 96 }, s.finalize());
  }

  /* 9. NOTION — Strictly Monochrome Isometric Obsidian-Trimmed Ivory Cube "N" */
  function buildNotion() {
    const s = createSprite({
      O: '#0E1015', G: '#20242C', A: '#434A57', M: '#7A8291',
      S: '#C8CDD6', C: '#EFECE6', W: '#FCFBF8'
    });
    // Thick obsidian 3D cube outer silhouette (matches notion.webp faithfully)
    s.fillPoly([[17, 23], [60, 14], [79, 22], [79, 73], [32, 81], [17, 70]], 'O');
    // Left dark obsidian spine with subtle graphite bevel glint
    s.fillPoly([[19, 25], [29, 31], [29, 77], [19, 68]], (x, y) => x < 21 ? 'G' : 'O');
    s.drawLine(20, 27, 20, 66, 'A', 1.2);
    // Bright ivory-white slanted top lid
    s.fillPoly([[21, 22], [60, 16], [76, 21], [31, 28]], (x, y) => dither(x, y, (-(y - 16) / 12) + 0.88, ['C', 'W']));
    s.drawLine(26, 22, 62, 16.5, 'W', 1.2);
    // Crisp ivory-cream front face
    s.fillPoly([[31, 31], [75, 24], [75, 69], [31, 76]], (x, y) => dither(x, y, (-(x - 31) * 0.2 - (y - 24) * 0.8) / 56 + 0.90, ['S', 'C', 'W']));

    // Bold tilted serif capital "N" in deep obsidian `#0E1015`
    // Left serif vertical pillar (slightly sheared to match face angle)
    s.fillPoly([[39, 40], [45, 39], [45, 68], [39, 69]], 'O');
    s.fillRect(36, 40, 12, 3, 'O');
    s.fillRect(36, 66, 12, 3, 'O');
    // Right serif vertical pillar
    s.fillPoly([[61, 36], [67, 35], [67, 64], [61, 65]], 'O');
    s.fillRect(58, 36, 12, 3, 'O');
    s.fillRect(58, 62, 12, 3, 'O');
    // Bold diagonal crossbar connecting top-left to bottom-right
    s.fillPoly([[40, 40], [47, 39], [66, 63], [59, 64]], 'O');
    // Clean single-pixel serif anti-jaggy touch
    s.set(36, 39, 'O');
    s.set(58, 35, 'O');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 32, 4);
    return Object.assign({ id: 'notion', name: 'Notion', size: 96 }, s.finalize());
  }

  /* 10. MICROSOFT TEAMS — Violet Teammate Silhouettes + Overlapping "T" Badge */
  function buildTeams() {
    const s = createSprite({
      d: '#1E1B5E', V: '#3836A8', M: '#5B5FC7',
      P: '#848AE6', L: '#B5BAFA', C: '#E3E6FF', W: CREAM_HI
    });
    // Rear teammate silhouette (right-back, periwinkle)
    s.fillCircle(68, 30, 9.8, (x, y) => dither(x, y, (-(y - 20) / 20) + 0.85, ['M', 'P', 'L']));
    s.fillRoundRect(52, 42, 31, 29, 12, (x, y) => dither(x, y, (-(y - 42) / 30) + 0.80, ['V', 'M', 'P']));
    // Front teammate silhouette (center-right, brighter lavender-cream)
    s.fillCircle(51, 24, 12.2, (x, y) => dither(x, y, (-(x - 40) * 0.25 - (y - 12) * 0.75) / 24 + 0.88, ['L', 'C', 'W']));
    s.fillRoundRect(31, 39, 39, 40, 15, (x, y) => dither(x, y, (-(x - 31) * 0.2 - (y - 39) * 0.8) / 42 + 0.86, ['P', 'L', 'C', 'W']));

    // Soft indigo cast shadow behind overlapping "T" badge
    s.fillRoundRect(15, 34, 38, 38, 7, 'd');
    // Overlapping deep royal-indigo rounded "T" badge
    s.fillRoundRect(12, 32, 38, 38, 7, (x, y) => {
      const t = (-(x - 12) * 0.35 - (y - 32) * 0.65) / 44 + 0.82;
      return dither(x, y, t, ['d', 'V', 'M']);
    });
    s.drawLine(17, 33, 45, 33, 'P', 1.5);
    // Bold crisp cream-white "T" centered on badge
    s.fillRect(21, 41, 20, 5.8, 'W');
    s.fillRect(28, 41, 6, 20, 'W');
    s.drawLine(21, 47, 28, 47, 'd', 1.0);
    s.drawLine(34, 47, 41, 47, 'd', 1.0);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(47, 86, 33, 4);
    return Object.assign({ id: 'teams', name: 'Teams', size: 96 }, s.finalize());
  }

  /* 11. MICROSOFT SWIFTKEY — Pearlescent Keyboard Deck + Cobalt Wave Crest */
  function buildSwiftKey() {
    const s = createSprite({
      d: '#0E2D80', C: '#174EC7', B: '#2672F0', L: '#63A8FF',
      S: '#A8C6E8', I: '#DCE8F7', W: CREAM_HI
    });
    // Pearlescent rounded keyboard chassis
    s.fillRoundRect(11, 43, 74, 36, 9, (x, y) => {
      if (y > 74) return 'S';
      return dither(x, y, (-(y - 43) / 34) + 0.86, ['I', 'W']);
    });
    s.drawLine(17, 44, 79, 44, 'W', 1.5);
    // Cobalt-blue rounded keys (top flanking row, middle row, wide spacebar)
    const key = (kx, ky, kw) => {
      s.fillRoundRect(kx, ky, kw, 6.2, 1.8, (x, y) => y < ky + 2 ? 'L' : 'B');
    };
    key(17, 51, 7.5); key(27, 51, 7.5);
    key(62, 51, 7.5); key(72, 51, 7.5);
    key(17, 60, 7.5); key(28, 60, 7.5); key(39, 60, 7.5); key(50, 60, 7.5); key(61, 60, 7.5); key(72, 60, 7.5);
    key(28, 69, 40);

    // Overlapping deep cobalt circular SwiftKey crest with crisp cream ring
    const cx = 48, cy = 34;
    s.fillCircle(cx, cy, 22.8, 'W');
    s.fillCircle(cx, cy, 19.6, (x, y) => {
      const t = (-(x - 28) * 0.35 - (y - 14) * 0.65) / 40 + 0.78;
      return dither(x, y, t, ['d', 'C', 'B', 'L']);
    });
    // Iconic 4 crossing crisp swirling wave arcs inside badge (matching swiftkey.webp)
    const drawWave = (x0, y0, cx1, cy1, x1, y1, ch, r) => {
      for (let i = 0; i <= 32; i++) {
        const t = i / 32, u = 1 - t;
        const px = u * u * x0 + 2 * u * t * cx1 + t * t * x1;
        const py = u * u * y0 + 2 * u * t * cy1 + t * t * y1;
        s.fillCircle(px, py, r || 1.25, ch);
      }
    };
    // Two sweeping horizontal-to-downward ribbon curves
    drawWave(33, 29, 49, 25, 62, 37, 'W', 1.3);
    drawWave(33, 35, 47, 31, 59, 43, 'L', 1.2);
    // Two dynamic rising cross-ribbon curves
    drawWave(35, 43, 47, 41, 57, 26, 'W', 1.3);
    drawWave(42, 46, 52, 42, 62, 31, 'L', 1.15);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 35, 4);
    return Object.assign({ id: 'swiftkey', name: 'Microsoft SwiftKey', size: 96 }, s.finalize());
  }

  /* 12. TODOERY — Light-Blue Checklist Card with Sky, Violet & Coral Ticks */
  function buildTodoery() {
    const s = createSprite({
      e: '#6DAFE6', s: '#A5D5FA', I: '#DDF0FF', W: CREAM_HI,
      b: '#1D4ED8', B: '#3B82F6', c: '#7DD3FC',
      v: '#5B21B6', V: '#8B5CF6', l: '#C4B5FD',
      r: '#BE123C', R: '#F43F5E', p: '#FDA4AF'
    });
    // Thick beveled ice-blue checklist card (bottom-edge depth + pale ice face)
    s.fillRoundRect(13, 18, 70, 62, 10, 'e');
    s.fillRoundRect(13, 14, 70, 62, 10, (x, y) => {
      return dither(x, y, (-(x - 13) * 0.25 - (y - 14) * 0.75) / 70 + 0.88, ['s', 'I', 'W']);
    });
    s.drawLine(20, 15, 76, 15, 'W', 2.0);

    // Helper for rounded checkmark tick + horizontal pill bar
    const drawRow = (ry, w, dark, mid, hi) => {
      // Soft ice inset shadow
      s.drawLine(21, ry + 1.5, 25, ry + 5.5, 's', 3.4);
      s.drawLine(25, ry + 5.5, 33, ry - 2.5, 's', 3.4);
      s.fillRoundRect(39, ry - 1.5, w, 7, 3.5, 's');
      // Vivid checkmark
      s.drawLine(21, ry + 0.5, 25, ry + 4.5, mid, 3.8);
      s.drawLine(25, ry + 4.5, 33, ry - 3.5, mid, 3.8);
      s.drawLine(25, ry + 3.0, 32, ry - 4.0, hi, 1.4);
      // Vivid pill bar
      s.fillRoundRect(39, ry - 3, w, 7, 3.5, (x, y) => {
        if (y < ry - 1) return hi;
        if (y > ry + 1.5) return dark;
        return mid;
      });
    };

    drawRow(30, 36, 'b', 'B', 'c');
    drawRow(46, 32, 'v', 'V', 'l');
    drawRow(62, 24, 'r', 'R', 'p');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 34, 4);
    return Object.assign({ id: 'todoery', name: 'Todoery', size: 96 }, s.finalize());
  }

  /* 13. SPLITWISE — Emerald & Slate Diagonally Split House with Cream "S" */
  function buildSplitwise() {
    const s = createSprite({
      d: '#046C4E', G: '#10B981', M: '#34D399', H: '#7FF5CC',
      n: '#111827', N: '#1E2D45', A: '#364A6B',
      C: CREAM, W: CREAM_HI
    });
    // Outer thick cream-white house silhouette (matches splitwise.webp)
    const houseOuter = [[48, 12], [81, 39], [81, 74], [75, 79], [21, 79], [15, 74], [15, 39]];
    s.fillPoly(houseOuter, (x, y) => dither(x, y, (-(y - 12) / 68) + 0.88, ['C', 'W']));
    s.fillCircle(48, 16, 4.5, 'W');

    // Inner diagonally split house interior (emerald upper-left, slate lower-right)
    const houseInner = [[48, 22], [72, 42], [72, 70], [24, 70], [24, 42]];
    s.fillPoly(houseInner, (x, y) => {
      // Diagonal line from bottom-left (24,70) to upper-right (72,34)
      const isSlate = (x - 24) * 0.75 + (y - 70) > 0;
      if (isSlate) {
        return dither(x, y, (-(x - 32) * 0.3 - (y - 44) * 0.7) / 44 + 0.72, ['n', 'N', 'A']);
      }
      return dither(x, y, (-(x - 24) * 0.3 - (y - 22) * 0.7) / 48 + 0.86, ['d', 'G', 'M', 'H']);
    });
    // Crisp specular edge highlight along upper-left interior diagonal
    s.drawLine(25, 69, 71, 35, 'W', 1.4);

    // Bold crisp rounded cream-white "S" centered in the house
    const drawS = (ox, oy, ch) => {
      // Upper arc (thick rounded C opening right)
      s.drawArc(45.5 + ox, 42.5 + oy, 6.2, 130, 295, ch, 5.4);
      s.fillCircle(53.5 + ox, 37.5 + oy, 2.7, ch);
      // Smooth diagonal waist linking top loop to bottom loop
      s.drawLine(41 + ox, 46.5 + oy, 54.5 + ox, 50.5 + oy, ch, 5.6);
      // Lower arc (thick rounded C opening left)
      s.drawArc(50.5 + ox, 56.5 + oy, 6.2, -50, 118, ch, 5.4);
      s.fillCircle(41 + ox, 60.5 + oy, 2.7, ch);
      // Ensure clean top & bottom horizontal flats
      s.fillRoundRect(42 + ox, 33.8 + oy, 13, 5.6, 2.6, ch);
      s.fillRoundRect(39.5 + ox, 58.8 + oy, 13.5, 5.6, 2.6, ch);
    };
    drawS(1, 1.5, 'n');
    drawS(0, 0, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 4);
    return Object.assign({ id: 'splitwise', name: 'Splitwise', size: 96 }, s.finalize());
  }

  /* 14. OBSIDIAN LAUNCHER — Strictly Monochrome Faceted Dark Obsidian Octagon Gem */
  function buildObsidianLauncher() {
    const s = createSprite({
      O: '#0D0F14', D: '#181B22', G: '#282C36', A: '#3F4552',
      M: '#5C6473', S: '#858E9E', L: '#B8C0CC', P: '#E2E7F0', W: '#F8FAFC'
    });
    const cx = 48, cy = 46;
    const makeOct = (r) => {
      const pts = [];
      for (let i = 0; i < 8; i++) {
        const a = ((-112.5 + i * 45) * Math.PI) / 180;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
      }
      return pts;
    };
    const outO = makeOct(35);
    const midO = makeOct(26);
    const inO  = makeOct(17);

    // Solid dark obsidian gem inner chamber backdrop
    s.fillPoly(outO, 'O');

    // Triangulated 8-sector outer crown facets + inner bevel wall facets
    // Sector colors: [outerA, outerB, innerA, innerB] tuned for top-left blazing catchlight
    const sectors = [
      ['L', 'S', 'D', 'O'], // 0: top
      ['A', 'G', 'G', 'D'], // 1: top-right
      ['G', 'D', 'M', 'A'], // 2: right
      ['D', 'O', 'P', 'L'], // 3: bottom-right (bright inner catchlight!)
      ['O', 'D', 'S', 'M'], // 4: bottom
      ['D', 'G', 'A', 'G'], // 5: bottom-left
      ['M', 'A', 'D', 'O'], // 6: left
      ['W', 'P', 'O', 'D']  // 7: top-left (blazing crown facet!)
    ];
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      const [oa, ob, ia, ib] = sectors[i];
      // Outer crown triangulated pair
      s.fillPoly([outO[i], outO[j], midO[j]], oa);
      s.fillPoly([outO[i], midO[j], midO[i]], ob);
      // Inner bevel wall triangulated pair
      s.fillPoly([midO[i], midO[j], inO[j]], ia);
      s.fillPoly([midO[i], inO[j], inO[i]], ib);
    }

    // Deep matte obsidian octagonal center table with subtle diagonal Bayer sheen
    s.fillPoly(inO, (x, y) => {
      const t = (-(x - 31) * 0.4 - (y - 29) * 0.6) / 36 + 0.45;
      return dither(x, y, t, ['O', 'D', 'G']);
    });
    // Crisp razor specular edges along blazing top-left ridge & inner bottom-right lip
    s.drawLine(outO[7][0], outO[7][1], outO[0][0], outO[0][1], 'W', 1.4);
    s.drawLine(outO[0][0], outO[0][1], outO[1][0], outO[1][1], 'P', 1.2);
    s.drawLine(midO[3][0], midO[3][1], midO[4][0], midO[4][1], 'W', 1.4);
    s.drawLine(inO[3][0], inO[3][1], inO[4][0], inO[4][1], 'P', 1.2);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 31, 4);
    return Object.assign({ id: 'obsidian_launcher', name: 'Obsidian Launcher', size: 96 }, s.finalize());
  }

  /* 15. ICONPACK PIXELCITY — 8-Bit Obsidian Gem with Nocturne Gold Rim & Twin Pixel Sparkles */
  function buildIconPackPixelCity() {
    const s = createSprite({
      O: '#080C18', D: '#121933', G: '#202B52', A: '#35457A',
      M: '#5A6DA3', S: '#8CA0D1', L: '#C9D6F2', W: '#FFF8EB',
      r: '#9C6B20', g: '#D99E3A', y: '#F2BA5A', Y: '#FFE293'
    });
    const cx = 47, cy = 48;
    const makeOct = (r) => {
      const pts = [];
      for (let i = 0; i < 8; i++) {
        const a = ((-112.5 + i * 45) * Math.PI) / 180;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
      }
      return pts;
    };
    const outO = makeOct(33);
    const midO = makeOct(24);
    const inO  = makeOct(15);

    s.fillPoly(outO, 'O');
    const sectors = [
      ['L', 'S', 'D', 'O'],
      ['A', 'G', 'g', 'r'],
      ['G', 'D', 'M', 'A'],
      ['D', 'O', 'Y', 'y'],
      ['O', 'D', 'y', 'g'],
      ['D', 'G', 'A', 'G'],
      ['M', 'A', 'D', 'O'],
      ['W', 'L', 'g', 'D']
    ];
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      const [oa, ob, ia, ib] = sectors[i];
      s.fillPoly([outO[i], outO[j], midO[j]], oa);
      s.fillPoly([outO[i], midO[j], midO[i]], ob);
      s.fillPoly([midO[i], midO[j], inO[j]], ia);
      s.fillPoly([midO[i], inO[j], inO[i]], ib);
    }

    // Midnight-indigo octagonal core with subtle Bayer shimmer
    s.fillPoly(inO, (x, y) => {
      const t = (-(x - 32) * 0.4 - (y - 32) * 0.6) / 32 + 0.48;
      return dither(x, y, t, ['O', 'D', 'G']);
    });
    // Warm Nocturne gold inner bevel edge + crisp top-left platinum highlight
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      const col = (i === 7 || i === 0) ? 'W' : (i === 3 || i === 4) ? 'Y' : 'y';
      s.drawLine(inO[i][0], inO[i][1], inO[j][0], inO[j][1], col, 1.3);
    }
    s.drawLine(outO[7][0], outO[7][1], outO[0][0], outO[0][1], 'W', 1.5);
    s.drawLine(midO[3][0], midO[3][1], midO[4][0], midO[4][1], 'Y', 1.4);

    // Twin crisp golden 4-point pixel sparkles at upper-right to mark the Icon Pack
    const sparkle = (sx, sy, arm) => {
      s.fillRect(sx - arm, sy, arm * 2 + 1, 1, 'y');
      s.fillRect(sx, sy - arm, 1, arm * 2 + 1, 'y');
      s.fillRect(sx - 1, sy - 1, 3, 3, 'Y');
      s.set(sx, sy, 'W');
    };
    sparkle(75, 22, 5);
    sparkle(67, 15, 3);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(47, 86, 30, 4);
    return Object.assign({ id: 'iconpack_pixelcity', name: 'Nocturne 8-Bit Icons', size: 96 }, s.finalize());
  }

  /* 16. ICONPACK THICKGLASS — Thick Glass Made Out of Pixels (Molded Cyan-Ice Squircle + Obsidian Gem) */
  function buildIconPackThickGlass() {
    const s = createSprite({
      o: '#081826', n: '#0E2D45', b: '#1B5E8A', c: '#3AA6DC', l: '#8CE2FF', h: '#E8FAFF', W: '#FFFFFF',
      O: '#0D111A', D: '#1A202E', G: '#2E3647', M: '#5B677E', S: '#97A4BD', P: '#DCE5F5'
    });
    // Outer chunky crystal-glass squircle tile (molded thick bevel rendered in crisp pixel art)
    const rimShade = (x, y) => {
      const lit = (-(x - 14) * 0.45 - (y - 12) * 0.55) / 76 + 0.85;
      return dither(x, y, lit, ['n', 'b', 'c', 'l', 'h']);
    };
    s.fillRoundRect(11, 10, 74, 74, 17, rimShade);

    // Inner recessed translucent cyan-slate glass cavity
    s.fillRoundRect(17, 16, 62, 62, 12, (x, y) => {
      const lit = (-(x - 18) * 0.40 - (y - 18) * 0.60) / 64 + 0.72;
      return dither(x, y, lit, ['o', 'n', 'b', 'c']);
    });

    // Crisp diagonal pixel specular sheen bands across the glass body (top-left -> middle)
    for (let i = 0; i < 60; i++) {
      const y = 17 + i;
      const xStart = Math.max(18, 18 + Math.floor(i * 0.7));
      if (y < 42) {
        for (let k = 0; k < 5; k++) {
          const px = 42 - i + k;
          if (px >= 19 && px <= 76 && y >= 17 && y <= 76 && ((px + y) & 1) === 0) {
            s.set(px, y, k < 2 ? 'h' : 'l');
          }
        }
      }
      if (xStart < 70 && y < 34 && ((xStart + y) & 1) === 0) {
        s.set(xStart + 2, y, 'l');
      }
    }
    // Clean upper-left and bottom-right inner glass bevel catchlights
    s.drawLine(25, 17, 68, 17, 'h', 1.4);
    s.drawLine(18, 25, 18, 66, 'l', 1.3);
    s.drawLine(28, 76, 69, 76, 'l', 1.2);
    s.drawLine(77, 29, 77, 66, 'c', 1.2);

    // Faceted dark-obsidian octagonal gem sealed inside the pixelated thick glass
    const cx = 48, cy = 47;
    const makeOct = (r) => {
      const pts = [];
      for (let i = 0; i < 8; i++) {
        const a = ((-112.5 + i * 45) * Math.PI) / 180;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
      }
      return pts;
    };
    const outO = makeOct(23);
    const midO = makeOct(16.5);
    const inO  = makeOct(10.5);

    s.fillPoly(outO, 'O');
    const sectors = [
      ['P', 'S', 'D', 'O'],
      ['G', 'D', 'b', 'n'],
      ['D', 'O', 'M', 'G'],
      ['O', 'n', 'h', 'l'],
      ['n', 'O', 'S', 'M'],
      ['D', 'G', 'b', 'n'],
      ['M', 'G', 'D', 'O'],
      ['W', 'P', 'o', 'D']
    ];
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      const [oa, ob, ia, ib] = sectors[i];
      s.fillPoly([outO[i], outO[j], midO[j]], oa);
      s.fillPoly([outO[i], midO[j], midO[i]], ob);
      s.fillPoly([midO[i], midO[j], inO[j]], ia);
      s.fillPoly([midO[i], inO[j], inO[i]], ib);
    }
    s.fillPoly(inO, (x, y) => dither(x, y, (-(x - 38) - (y - 38)) / 22 + 0.5, ['O', 'n', 'b']));
    s.drawLine(outO[7][0], outO[7][1], outO[0][0], outO[0][1], 'W', 1.4);
    s.drawLine(midO[3][0], midO[3][1], midO[4][0], midO[4][1], 'h', 1.3);

    // Subtle glass specular tick floating over the upper-left corner of the gem
    s.drawLine(25, 22, 34, 22, 'W', 1.4);
    s.set(22, 26, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 34, 4);
    return Object.assign({ id: 'iconpack_thickglass', name: 'Obsidian Thick Glass', size: 96 }, s.finalize());
  }

  root.PIXEL_CITY_DRAWER_GOOGLE_PROD = [
    buildGoogleMessages(),
    buildGoogleAuthenticator(),
    buildGoogleCalendar(),
    buildGoogleDocs(),
    buildGoogleKeep(),
    buildPlayGames(),
    buildRemoteDesktop(),
    buildGoogleRewards(),
    buildNotion(),
    buildTeams(),
    buildSwiftKey(),
    buildTodoery(),
    buildSplitwise(),
    buildObsidianLauncher(),
    buildIconPackPixelCity(),
    buildIconPackThickGlass()
  ];
})(typeof window !== 'undefined' ? window : globalThis);
