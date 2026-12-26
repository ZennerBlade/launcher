/* ============================================================================
 * Obsidian Launcher — Theme #2: Nocturne 8-Bit
 * 5 Bespoke 96×96 Diegetic System / Share / Connectivity Icons
 * (Quick Share, Bluetooth, Print, Oppo Share, Link to Windows)
 * Uses window.PixelSpriteLib. Exposes window.PIXEL_CITY_DRAWER_SYSTEM.
 * ============================================================================ */
(function (root) {
  'use strict';

  const L = root.PixelSpriteLib;
  if (!L) throw new Error('Load pixel_city_sprite_lib.js before pixel_city_drawer_system.js');
  const { dither, createSprite } = L;

  /* 1. QUICK SHARE — Google royal-blue rounded disc with crisp interlocking opposing arrows */
  function buildQuickShare() {
    const s = createSprite({
      D: '#0B3780', M: '#1558C0', B: '#1A73E8', L: '#4D96F8', H: '#93C5FD',
      W: '#FFFFFF', S: '#D2E3FC', C: '#8AB4F8'
    });

    // Subtle 3D bevel base + vivid Google royal-blue coin body
    s.fillCircle(48, 50, 35, 'D');
    s.fillCircle(48, 46, 35, (x, y) => {
      const lit = (-(x - 16) * 0.35 - (y - 12) * 0.65) / 70 + 0.90;
      return dither(x, y, lit, ['D', 'M', 'B', 'L']);
    });
    // Crisp specular top-left rim arc
    s.drawArc(48, 46, 32.5, 200, 290, 'H', 2.0);
    s.drawArc(48, 46, 33.2, 42, 138, 'D', 1.5);

    // Subtle recessed dark-blue shadow under arrows for depth
    const drawArrows = (ox, oy, fg, hi) => {
      // Upper right-pointing curved arrow (sweeping from left-mid up and right)
      s.drawArc(48 + ox, 52 + oy, 20, 208, 298, fg, 6.2);
      // Right arrowhead triangle (pointing right/down-right)
      s.fillPoly([
        [54 + ox, 24 + oy],
        [68 + ox, 34 + oy],
        [54 + ox, 44 + oy]
      ], fg);
      // Horizontal shaft linking arc end into arrowhead
      s.fillRoundRect(46 + ox, 31 + oy, 11, 6.2, 2.5, fg);

      // Lower left-pointing curved arrow (sweeping from right-mid down and left)
      s.drawArc(48 + ox, 40 + oy, 20, 28, 118, fg, 6.2);
      // Left arrowhead triangle (pointing left)
      s.fillPoly([
        [42 + ox, 48 + oy],
        [28 + ox, 58 + oy],
        [42 + ox, 68 + oy]
      ], fg);
      // Horizontal shaft linking arc end into arrowhead
      s.fillRoundRect(39 + ox, 55 + oy, 11, 6.2, 2.5, fg);

      if (hi) {
        s.drawArc(48 + ox, 52 + oy, 21.8, 218, 275, hi, 1.4);
        s.drawArc(48 + ox, 40 + oy, 18.2, 42, 102, hi, 1.4);
      }
    };

    drawArrows(0, 2.2, 'D', null);
    drawArrows(0, 0, 'W', 'S');

    // Clean bevel rim highlight
    s.fillCircle(31, 24, 2.2, 'H');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 26, 3.2);
    return Object.assign({ id: 'quick_share', name: 'Quick Share', size: 96 }, s.finalize());
  }

  /* 2. BLUETOOTH — Tall royal-blue stadium badge with razor-sharp Nordic B-rune */
  function buildBluetooth() {
    const s = createSprite({
      D: '#002D73', M: '#004FB8', B: '#006AE0', L: '#3B91FF', H: '#94C9FF',
      W: '#FFFFFF', S: '#CFE4FF'
    });

    // Stadium pill bevel + gradient body
    s.fillRoundRect(22, 13, 52, 72, 26, 'D');
    s.fillRoundRect(22, 10, 52, 71, 26, (x, y) => {
      const lit = (-(x - 22) * 0.32 - (y - 10) * 0.68) / 72 + 0.90;
      return dither(x, y, lit, ['D', 'M', 'B', 'L']);
    });
    // Specular pill rim highlight along top-left curve
    s.drawArc(48, 36, 23.5, 195, 290, 'H', 2.0);
    s.fillRect(24, 38, 1.5, 18, 'L');

    // Iconic Nordic Bluetooth B-rune (centered at x=48, y=45.5)
    const drawRune = (ox, oy, c) => {
      // Spine
      s.drawLine(47 + ox, 22 + oy, 47 + ox, 69 + oy, c, 5.2);
      // Upper triangle loop
      s.drawLine(47 + ox, 22 + oy, 63 + ox, 34.5 + oy, c, 5.2);
      s.drawLine(63 + ox, 34.5 + oy, 33 + ox, 57 + oy, c, 5.0);
      // Lower triangle loop
      s.drawLine(47 + ox, 69 + oy, 63 + ox, 56.5 + oy, c, 5.2);
      s.drawLine(63 + ox, 56.5 + oy, 33 + ox, 34 + oy, c, 5.0);
    };

    drawRune(0, 2.2, 'D');
    drawRune(0, 0, 'W');

    // Subtle crisp dot bevel on upper left corner
    s.fillRect(46, 23, 2, 11, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 22, 3.0);
    return Object.assign({ id: 'bluetooth', name: 'Bluetooth', size: 96 }, s.finalize());
  }

  /* 3. PRINT — Diegetic desktop printer with top sheet, emerald LED & printed output */
  function buildPrintService() {
    const s = createSprite({
      D: '#172030', M: '#2B3A52', B: '#425573', L: '#6B82A6', H: '#A9BDD9',
      P: '#CBD5E1', W: '#F8FAFC', T: '#334155', E: '#4ADE80', G: '#16A34A',
      Q: '#38BDF8', U: '#94A3B8'
    });

    // Top paper input tray backing
    s.fillRoundRect(25, 11, 46, 24, 4, 'D');
    // Clean white sheet sticking out of top slot
    s.fillRoundRect(28, 13, 40, 22, 3, (x, y) => y > 28 ? 'P' : 'W');
    s.fillRect(28, 13, 40, 2, 'W');
    s.fillRect(34, 19, 20, 2, 'P');
    s.fillRect(34, 24, 28, 2, 'P');

    // Main printer chassis shadow & rounded body
    s.fillRoundRect(12, 33, 72, 36, 9, 'D');
    s.fillRoundRect(12, 30, 72, 35, 9, (x, y) => {
      const lit = (-(x - 12) * 0.2 - (y - 30) * 0.8) / 48 + 0.90;
      return dither(x, y, lit, ['D', 'M', 'B', 'L']);
    });
    // Crisp top metallic bevel + seam line
    s.fillRect(20, 31, 56, 2, 'H');
    s.fillRect(14, 45, 68, 2, 'D');
    s.fillRect(14, 47, 68, 1, 'B');
    // Dark recessed paper feed slot on top front edge
    s.fillRect(25, 34, 46, 3, 'D');

    // Status LED indicators on upper-right bezel
    s.fillCircle(72, 39, 3.0, 'G');
    s.fillCircle(72, 38.5, 2.0, 'E');
    s.fillCircle(63, 39, 2.0, 'Q');

    // Front recessed output mouth
    s.fillRoundRect(22, 52, 52, 11, 3, 'D');

    // Printed document emerging from front tray
    s.fillRoundRect(26, 56, 44, 25, 3, 'P');
    s.fillRoundRect(27, 56, 42, 23, 2, (x, y) => y < 60 ? 'P' : 'W');
    // Printed crisp dark ink lines on page
    s.fillRect(33, 62, 24, 2.5, 'T');
    s.fillRect(33, 67, 30, 2.5, 'T');
    s.fillRect(33, 72, 18, 2.5, 'U');
    // Subtle fold bevel along bottom edge
    s.fillRect(27, 77, 42, 2, 'P');

    // Bottom rubberized feet peeking out
    s.fillRoundRect(16, 63, 8, 4, 1, 'D');
    s.fillRoundRect(72, 63, 8, 4, 1, 'D');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 34, 3.2);
    return Object.assign({ id: 'print_service', name: 'Print', size: 96 }, s.finalize());
  }

  /* 4. OPPO SHARE — Vivid emerald-jade emblem with concentric broadcast rings & send arrow */
  function buildOppoShare() {
    const s = createSprite({
      D: '#004F32', M: '#008554', B: '#00B873', L: '#36E29E', H: '#A7F3D0',
      W: '#FFFFFF', S: '#D1FAE5'
    });

    // Emerald-jade rounded squircle with sculpted depth
    s.fillRoundRect(14, 15, 68, 68, 20, 'D');
    s.fillRoundRect(14, 12, 68, 67, 20, (x, y) => {
      const lit = (-(x - 14) * 0.30 - (y - 12) * 0.70) / 72 + 0.90;
      return dither(x, y, lit, ['D', 'M', 'B', 'L']);
    });
    // Specular rim catchlight
    s.drawArc(34, 32, 18, 185, 265, 'H', 1.8);
    s.fillRect(32, 13, 30, 2, 'H');

    // Dark shadow pass for concentric share arcs + center dot + upper-right send chevron
    const drawGlyph = (ox, oy, c, hi) => {
      const cx = 44 + ox, cy = 51 + oy;
      // Outer wireless share arc
      s.drawArc(cx, cy, 24, 242, 378, c, 4.8);
      // Inner wireless share arc
      s.drawArc(cx, cy, 14, 245, 375, c, 4.6);
      // Center solid node (O+ origin dot)
      s.fillCircle(cx, cy, 5.2, c);
      // Dynamic diagonal broadcast line leading to bright corner chevron
      s.drawLine(cx, cy, 62 + ox, 33 + oy, c, 4.0);
      if (hi) {
        s.fillCircle(cx - 1, cy - 1, 1.8, hi);
      }
    };

    drawGlyph(0, 2.2, 'D', null);
    drawGlyph(0, 0, 'W', 'S');

    // Accent diamond spark in upper-right clearing
    s.fillPoly([
      [66, 22], [69, 27], [66, 32], [63, 27]
    ], 'S');
    s.fillPoly([
      [66, 24], [68, 27], [66, 30], [64, 27]
    ], 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 30, 3.2);
    return Object.assign({ id: 'oppo_share', name: 'Oppo Share', size: 96 }, s.finalize());
  }

  /* 5. LINK TO WINDOWS — Diegetic dual-device azure PC laptop + overlapping smartphone */
  function buildLinkToWindows() {
    const s = createSprite({
      D: '#082654', M: '#0056A3', B: '#0078D4', L: '#3FB8FF', H: '#A5F3FC',
      C: '#1D4ED8', N: '#0F172A', E: '#CBD5E1', G: '#94A3B8',
      W: '#FFFFFF', S: '#E0F2FE', Y: '#50E6FF'
    });

    // Upper-right laptop display bezel
    s.fillRoundRect(24, 16, 60, 42, 5, 'D');
    s.fillRoundRect(24, 14, 60, 41, 5, (x, y) => {
      const lit = (-(x - 24) * 0.25 - (y - 14) * 0.75) / 50 + 0.85;
      return dither(x, y, lit, ['D', 'M', 'B']);
    });
    // Crisp glowing Windows azure desktop screen
    s.fillRoundRect(28, 18, 52, 33, 2.5, (x, y) => {
      const lit = ((x - 28) * 0.35 - (y - 18) * 0.65) / 48 + 0.68;
      return dither(x, y, lit, ['B', 'L', 'Y']);
    });
    // Subtle 4-pane Windows tile mark on laptop screen (upper-right)
    s.fillRect(58, 25, 7, 7, 'W');
    s.fillRect(67, 25, 7, 7, 'W');
    s.fillRect(58, 34, 7, 7, 'S');
    s.fillRect(67, 34, 7, 7, 'S');

    // Sleek silver-slate laptop keyboard base
    s.fillPoly([
      [18, 56], [88, 56], [84, 64], [22, 64]
    ], 'E');
    s.fillRect(22, 61, 62, 3, 'G');
    s.fillRect(46, 57, 16, 2, 'G');

    // Foreground overlapping cobalt smartphone (lower-left)
    s.fillRoundRect(11, 37, 32, 46, 6, 'D');
    s.fillRoundRect(12, 35, 31, 46, 6, (x, y) => {
      const lit = (-(x - 12) * 0.3 - (y - 35) * 0.7) / 44 + 0.85;
      return dither(x, y, lit, ['D', 'C', 'B', 'L']);
    });
    // Phone screen with crisp cyan gradient
    s.fillRoundRect(16, 41, 23, 33, 2.5, (x, y) => {
      const lit = (-(x - 16) * 0.25 - (y - 41) * 0.75) / 36 + 0.88;
      return dither(x, y, lit, ['M', 'L', 'Y']);
    });
    // Speaker notch + home bar on phone
    s.fillRect(23, 38, 9, 1.5, 'D');
    s.fillRect(22, 76.5, 11, 1.8, 'S');

    // Crisp luminous bidirectional sync arrow bridging phone -> PC
    s.fillCircle(44, 52, 6.2, 'D');
    s.fillCircle(44, 51, 5.2, 'W');
    // Double opposing mini arrows (unmistakably sync/link, not video play)
    s.fillRect(41, 48, 4, 1.5, 'B');
    s.fillPoly([[45, 47], [48, 49], [45, 51]], 'B');
    s.fillRect(43, 52.5, 4, 1.5, 'B');
    s.fillPoly([[43, 51], [40, 53], [43, 55]], 'B');
    // Subtle corner catchlight on phone
    s.fillRect(16, 41, 7, 1.5, 'H');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 3.2);
    return Object.assign({ id: 'link_to_windows', name: 'Link to Windows', size: 96 }, s.finalize());
  }

  /* 6. INSTAMART — 2025/2026 cobalt-blue quick-commerce tote bag + tangerine Swiggy S-pin */
  function buildInstamart() {
    const s = createSprite({
      D: '#092369', M: '#1447C4', B: '#1D63FF', L: '#4D90FF', H: '#9BC4FF',
      O: '#C95408', A: '#FC8019', Y: '#FFAE52',
      W: '#FFFFFF', S: '#DBEAFE', C: '#F8FAFC'
    });

    // Curved white tote handle behind top rim
    s.drawArc(48, 28, 13, 185, 355, 'S', 5.2);
    s.drawArc(48, 27, 13, 195, 345, 'W', 3.0);

    // Sculpted cobalt-blue quick-commerce grocery tote bag (tapered slightly wider at base)
    s.fillPoly([
      [21, 29], [75, 29], [81, 80], [15, 80]
    ], 'D');
    s.fillPoly([
      [21, 27], [75, 27], [80, 77], [16, 77]
    ], (x, y) => {
      const lit = (-(x - 18) * 0.30 - (y - 27) * 0.70) / 72 + 0.90;
      return dither(x, y, lit, ['D', 'M', 'B', 'L']);
    });
    // Crisp specular top fold + corner highlights (strictly inside tapered bag edges)
    s.fillRect(23, 28, 50, 2, 'H');
    s.fillRect(21, 34, 54, 1.5, 'D');
    s.fillRect(21, 35.5, 54, 1.5, 'L');
    // Subtle handle rivet grommets
    s.fillCircle(35, 31, 2.6, 'D');
    s.fillCircle(35, 30.5, 1.6, 'S');
    s.fillCircle(61, 31, 2.6, 'D');
    s.fillCircle(61, 30.5, 1.6, 'S');

    // Centered vivid tangerine-orange Swiggy S-pin emblem
    const drawPin = (ox, oy, cBody, cHi) => {
      s.fillCircle(48 + ox, 51 + oy, 13.5, cBody);
      s.fillPoly([
        [36.2 + ox, 57 + oy],
        [59.8 + ox, 57 + oy],
        [48 + ox, 72 + oy]
      ], cBody);
      if (cHi) {
        s.drawArc(48 + ox, 51 + oy, 11.4, 200, 285, cHi, 1.8);
      }
    };
    drawPin(0, 2.0, 'D', null);
    drawPin(0, 0, 'A', 'Y');

    // Razor-sharp bold pixel 'S' inside the orange pin
    s.drawPixelText('S', 48, 44, 2, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 31, 3.2);
    return Object.assign({ id: 'instamart', name: 'Instamart', size: 96 }, s.finalize());
  }

  /* 7. PACKAGE INSTALLER / STDSP_CORE — Tactile emerald-teal APK crate + white downward install arrow */
  function buildPackageInstaller() {
    const s = createSprite({
      D: '#063B38', M: '#0B6E66', B: '#0D9488', L: '#2DD4BF', H: '#99F6E4',
      S: '#0F172A', W: '#FFFFFF', C: '#CCFBF1', A: '#14B8A6'
    });

    // Sculpted rounded teal installer box / package crate
    s.fillRoundRect(16, 17, 64, 65, 16, 'D');
    s.fillRoundRect(16, 13, 64, 65, 16, (x, y) => {
      const lit = (-(x - 16) * 0.30 - (y - 13) * 0.70) / 72 + 0.90;
      return dither(x, y, lit, ['D', 'M', 'B', 'L']);
    });
    // Crisp specular top edge + subtle side bevel
    s.fillRect(28, 14, 40, 2.2, 'H');
    s.drawArc(32, 29, 14, 190, 265, 'H', 1.8);
    // Subtle package flap seam line across top third
    s.fillRect(19, 31, 58, 1.5, 'D');
    s.fillRect(19, 32.5, 58, 1, 'L');
    s.fillRect(46, 15, 4, 16, 'D');
    s.fillRect(47, 15, 2, 16, 'C');

    // Bold drop-shadowed downward APK install arrow + tray bar
    const drawGlyph = (ox, oy, cBody, cHi) => {
      // Arrow shaft
      s.fillRoundRect(43 + ox, 36 + oy, 10, 17, 2.5, cBody);
      // Arrowhead triangle
      s.fillPoly([
        [33 + ox, 47 + oy],
        [63 + ox, 47 + oy],
        [48 + ox, 62 + oy]
      ], cBody);
      // Base install tray U-bar
      s.fillRoundRect(29 + ox, 64 + oy, 38, 6.5, 2.5, cBody);
      s.fillRoundRect(29 + ox, 57 + oy, 6, 12, 2.5, cBody);
      s.fillRoundRect(61 + ox, 57 + oy, 6, 12, 2.5, cBody);
      if (cHi) {
        s.fillRect(44.5 + ox, 37 + oy, 2.5, 13, cHi);
        s.fillRect(31 + ox, 65.5 + oy, 34, 1.5, cHi);
      }
    };
    drawGlyph(0, 2.2, 'D', null);
    drawGlyph(0, 0, 'W', 'C');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 30, 3.2);
    return Object.assign({ id: 'package_installer', name: 'Package Installer', size: 96 }, s.finalize());
  }

  root.PIXEL_CITY_DRAWER_SYSTEM = [
    buildQuickShare(),
    buildBluetooth(),
    buildPrintService(),
    buildOppoShare(),
    buildLinkToWindows(),
    buildInstamart(),
    buildPackageInstaller()
  ];
})(typeof window !== 'undefined' ? window : globalThis);
