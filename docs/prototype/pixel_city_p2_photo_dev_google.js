/* ============================================================================
 * Obsidian Launcher — Theme #2: Nocturne 8-Bit
 * 25 Bespoke 96×96 Diegetic Page 2 Icons (Photo & Dev [14] + Google Suite [11])
 * Uses window.PixelSpriteLib. Exposes window.PIXEL_CITY_P2_PHOTO_DEV_GOOGLE.
 * ============================================================================ */
(function (root) {
  'use strict';

  const L = root.PixelSpriteLib;
  if (!L) throw new Error('Load pixel_city_sprite_lib.js before pixel_city_p2_photo_dev_google.js');
  const { CREAM_HI, CREAM, CREAM_SH, BRASS_HI, BRASS, BRASS_SH, dither, createSprite } = L;

  /* ==========================================================================
   * PHOTO & DEV (14)
   * ========================================================================== */

  /* 1. GOOGLE PHOTOS — 4-Petal Pinwheel Windmill Flower */
  function buildGooglePhotos() {
    const s = createSprite({
      r: '#7D1B2A', R: '#D9434E', P: '#FF8D85',
      y: '#8F5A12', Y: '#EBB138', L: '#FFE285',
      g: '#17573C', G: '#2EA369', M: '#74E3A3',
      b: '#183C85', B: '#3474E0', S: '#7FC2FF',
      W: CREAM_HI, C: CREAM, Q: BRASS_HI, D: '#12172E'
    });
    const cx = 48, cy = 46, pr = 17.5;
    // Left horizontal petal (amber-gold, bulging upward from y=46)
    for (let py = 26; py <= 46; py++) {
      for (let px = 12; px <= 48; px++) {
        if ((px - 30) * (px - 30) + (py - 46) * (py - 46) <= pr * pr) {
          const lit = (-(px - 14) * 0.35 - (py - 28) * 0.65) / 36 + 0.78;
          s.set(px, py, dither(px, py, lit, ['y', 'Y', 'L']));
        }
      }
    }
    // Top vertical petal (coral-red, bulging rightward from x=48)
    for (let py = 10; py <= 46; py++) {
      for (let px = 48; px <= 68; px++) {
        if ((px - 48) * (px - 48) + (py - 28) * (py - 28) <= pr * pr) {
          const lit = (-(px - 48) * 0.35 - (py - 12) * 0.65) / 36 + 0.78;
          s.set(px, py, dither(px, py, lit, ['r', 'R', 'P']));
        }
      }
    }
    // Right horizontal petal (sky-blue, bulging downward from y=46)
    for (let py = 46; py <= 66; py++) {
      for (let px = 48; px <= 84; px++) {
        if ((px - 66) * (px - 66) + (py - 46) * (py - 46) <= pr * pr) {
          const lit = (-(px - 50) * 0.35 - (py - 46) * 0.65) / 36 + 0.72;
          s.set(px, py, dither(px, py, lit, ['b', 'B', 'S']));
        }
      }
    }
    // Bottom vertical petal (sage-green, bulging leftward from x=48)
    for (let py = 46; py <= 82; py++) {
      for (let px = 28; px <= 48; px++) {
        if ((px - 48) * (px - 48) + (py - 64) * (py - 64) <= pr * pr) {
          const lit = (-(px - 30) * 0.35 - (py - 46) * 0.65) / 36 + 0.72;
          s.set(px, py, dither(px, py, lit, ['g', 'G', 'M']));
        }
      }
    }
    // Subtle twilight crease seams + brass/cream pinwheel hub
    s.fillRect(14, 45, 68, 2, 'D');
    s.fillRect(47, 12, 2, 68, 'D');
    s.fillCircle(30, 35, 2.2, 'W');
    s.fillCircle(57, 22, 2.2, 'W');
    s.fillCircle(cx, cy, 5.2, 'D');
    s.fillCircle(cx, cy, 3.6, 'C');
    s.set(cx - 1, cy - 1, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 26, 4);
    return s.finalize();
  }

  /* 2. REMINI — Ruby-Crimson Sparkling Portrait Frame with Twin White Stars */
  function buildRemini() {
    const s = createSprite({
      D: '#570F22', M: '#991D39', R: '#D93450', L: '#F76B7E', H: '#FFC2C9',
      N: '#12172E', P: '#222B4F', S: '#44548A',
      C: CREAM, W: CREAM_HI, E: CREAM_SH, G: BRASS, Q: BRASS_HI
    });
    // Outer ruby-crimson portrait frame
    s.fillRoundRect(15, 13, 66, 68, 10, (x, y) => dither(x, y, (-(x - 15) * 0.3 - (y - 13) * 0.7) / 72 + 0.85, ['D', 'M', 'R', 'L']));
    s.fillRect(20, 15, 56, 2, 'H');
    // Brass inner bezel + deep twilight portrait window
    s.fillRoundRect(22, 20, 52, 54, 6, 'G');
    s.fillRect(24, 21, 48, 2, 'Q');
    s.fillRoundRect(25, 23, 46, 48, 4, (x, y) => x < 48 ? 'N' : 'P');
    // Split-clarity portrait bust inside frame (left softer dithered, right crisp cream)
    s.fillCircle(48, 42, 9.5, (x, y) => x < 48 ? dither(x, y, 0.45, ['S', 'E']) : 'C');
    s.fillRoundRect(34, 54, 28, 17, 8, (x, y) => x < 48 ? dither(x, y, 0.42, ['S', 'E']) : 'C');
    s.fillRect(48, 34, 4, 4, 'W');
    s.fillRect(48, 55, 8, 2, 'W');
    // Center vertical enhancement line
    s.fillRect(47, 25, 2, 44, 'L');
    // Twin crisp 4-point sparkle stars (top-right + mid-left)
    const drawStar = (cx, cy, r) => {
      s.fillPoly([[cx, cy - r], [cx + 2, cy - 2], [cx + r, cy], [cx + 2, cy + 2], [cx, cy + r], [cx - 2, cy + 2], [cx - r, cy], [cx - 2, cy - 2]], 'W');
      s.fillCircle(cx, cy, 2, 'W');
    };
    drawStar(72, 21, 9);
    drawStar(24, 34, 6);
    s.fillRect(62, 59, 3, 3, 'H');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 4);
    return s.finalize();
  }

  /* 3. SNAPSEED — Bright Emerald-Green Glossy Leaf on Tilted Cream Polaroid Frame */
  function buildSnapseed() {
    const s = createSprite({
      C: CREAM, W: CREAM_HI, E: CREAM_SH, N: '#12172E', P: '#222B4F',
      D: '#114A2E', M: '#1D7D49', G: '#2FB863', L: '#70E695', H: '#C4FAD4'
    });
    // Tilted cream Polaroid frame underneath
    s.fillPoly([[16, 22], [68, 14], [78, 74], [26, 82]], (x, y) => dither(x, y, (-(x - 16) * 0.2 - (y - 14) * 0.8) / 72 + 0.88, ['E', 'C', 'W']));
    // Dark slate inner photo well
    s.fillPoly([[21, 27], [63, 21], [69, 58], [27, 64]], (x, y) => ((x + y) & 3) === 0 ? 'P' : 'N');
    // Glossy emerald-green leaf sweeping diagonally bottom-left to top-right
    for (let py = 12; py <= 78; py++) {
      for (let px = 22; px <= 84; px++) {
        const dx = px - 53, dy = py - 45;
        // Rotate by -45 deg
        const u = (dx - dy) * 0.7071; // length axis (-36..+36)
        const v = (dx + dy) * 0.7071; // width axis
        const halfW = 19 * Math.max(0, 1 - (u / 34) * (u / 34));
        if (Math.abs(v) <= halfW && u >= -33 && u <= 34) {
          if (Math.abs(v) < 1.3 && u < 28 && u > -30) {
            s.set(px, py, 'H');
          } else {
            const lit = (-v * 0.7 + u * 0.3) / 26 + 0.52;
            s.set(px, py, dither(px, py, lit, ['D', 'M', 'G', 'L']));
          }
        }
      }
    }
    // Diagonal leaf veins + glossy tip highlight
    s.drawLine(45, 53, 45, 41, 'H', 1.6);
    s.drawLine(55, 43, 55, 31, 'H', 1.6);
    s.drawLine(47, 51, 59, 51, 'L', 1.6);
    s.drawLine(57, 41, 68, 41, 'L', 1.6);
    s.drawLine(25, 73, 35, 63, 'G', 2.6);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 32, 4);
    return s.finalize();
  }

  /* 4. PICSART — Vivid Amethyst-Violet Swirling Paintbrush / P Palette Drop */
  function buildPicsart() {
    const s = createSprite({
      D: '#2B104F', V: '#5B21A8', M: '#8B3CE0', L: '#C06CF7', H: '#F79EFF',
      B: BRASS, Q: BRASS_HI, R: BRASS_SH,
      N: '#12172E', W: CREAM_HI, C: CREAM
    });
    // Teardrop / P-swirl outer palette body
    s.fillCircle(45, 41, 29, (x, y) => dither(x, y, (-(x - 16) * 0.35 - (y - 12) * 0.65) / 62 + 0.85, ['D', 'V', 'M', 'L']));
    s.fillRoundRect(16, 40, 22, 39, 10, (x, y) => dither(x, y, (-(x - 16) * 0.4 - (y - 40) * 0.6) / 45 + 0.8, ['D', 'V', 'M', 'L']));
    // Luminous pink-violet swirl ribbon arc around upper right
    s.drawArc(45, 41, 22, 220, 350, 'H', 4.5);
    // Clear circular palette thumb-hole in center of bowl
    s.clearCircle(46, 41, 11.5);
    // Inner dark ring around cutout
    s.drawArc(46, 41, 12.2, 0, 360, 'D', 2.2);
    // Diagonal artist paintbrush tucked across right side
    s.drawLine(79, 16, 54, 62, 'R', 5.5);
    s.drawLine(78, 15, 53, 61, 'B', 3.5);
    s.fillCircle(53, 62, 4.2, 'C'); // brass/silver ferrule
    s.fillPoly([[51, 64], [56, 67], [46, 79]], 'H'); // magenta paint-dipped brush tip
    s.fillCircle(47, 77, 2.2, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(46, 86, 30, 4);
    return s.finalize();
  }

  /* 5. STORYART — Minimal Warm-Ivory Filmstrip Frame with Tilted Coral Heart/Sun */
  function buildStoryArt() {
    const s = createSprite({
      W: CREAM_HI, C: CREAM, E: CREAM_SH,
      N: '#12172E', P: '#1D274A',
      D: '#7A202E', R: '#DE4B5A', O: '#F58567', Y: '#FFD180'
    });
    // Minimal warm-ivory vertical filmstrip card
    s.fillRoundRect(19, 12, 58, 70, 8, (x, y) => dither(x, y, (-(x - 19) * 0.25 - (y - 12) * 0.75) / 74 + 0.9, ['E', 'C', 'W']));
    // Crisp filmstrip sprocket holes along left & right rails
    for (let sy = 19; sy <= 69; sy += 11) {
      s.fillRoundRect(23, sy, 5, 6, 1.5, 'N');
      s.fillRoundRect(68, sy, 5, 6, 1.5, 'N');
    }
    // Deep twilight center story window
    s.fillRoundRect(32, 19, 32, 56, 4, (x, y) => y < 38 ? 'N' : 'P');
    // Warm golden-amber glowing sun circle inside top half
    s.fillCircle(48, 35, 9.5, (x, y) => y < 33 ? 'Y' : 'O');
    // Tilted coral-red heart overlapping sun & horizon
    s.fillCircle(44, 52, 6.2, 'R');
    s.fillCircle(53, 50, 6.2, 'R');
    s.fillPoly([[38, 53], [59, 51], [50, 66]], 'R');
    s.fillCircle(43, 50, 2.0, 'O');
    s.fillCircle(52, 48, 2.0, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 29, 4);
    return s.finalize();
  }

  /* 6. GAME ASSISTANT — Sleek Gunmetal-Obsidian Retro Pixel Gamepad with Cyan LEDs */
  function buildGameAssistant() {
    const s = createSprite({
      D: '#12172E', M: '#232E4D', A: '#3A4A73', L: '#6B7FA8', H: '#A9BCE0',
      N: '#0A0E1C', T: '#115E78', C: '#38BDF8', B: '#8CE9FF',
      Y: '#F2B84B', R: '#E85464', W: CREAM_HI
    });
    // Left & right angled grips
    s.fillPoly([[16, 36], [34, 36], [28, 74], [11, 70]], (x, y) => dither(x, y, (-(y - 36) / 42) + 0.75, ['D', 'M', 'A']));
    s.fillPoly([[62, 36], [80, 36], [85, 70], [68, 74]], (x, y) => dither(x, y, (-(y - 36) / 42) + 0.75, ['D', 'M', 'A']));
    s.fillCircle(19.5, 69, 8.5, 'D');
    s.fillCircle(76.5, 69, 8.5, 'D');
    // Top glowing cyan shoulder bumpers
    s.fillRoundRect(19, 25, 18, 8, 3, 'C');
    s.fillRoundRect(59, 25, 18, 8, 3, 'C');
    // Main sleek gunmetal center chassis
    s.fillRoundRect(15, 30, 66, 32, 12, (x, y) => dither(x, y, (-(x - 15) * 0.25 - (y - 30) * 0.75) / 48 + 0.85, ['D', 'M', 'A', 'L']));
    s.fillRect(24, 31, 48, 2, 'H');
    // Left D-pad (deep recess + cream/slate cross)
    s.fillCircle(31, 46, 9, 'N');
    s.fillRect(29, 39, 4, 14, 'L');
    s.fillRect(24, 44, 14, 4, 'L');
    s.fillRect(29, 39, 4, 2, 'W');
    // Twin glowing cyan LED visor bars in center
    s.fillRoundRect(41, 41, 14, 9, 3, 'N');
    s.fillRect(43, 44, 4, 3, 'B');
    s.fillRect(49, 44, 4, 3, 'C');
    // Right 4 ABXY jewel buttons
    s.fillCircle(65, 40, 2.6, 'Y');
    s.fillCircle(71, 46, 2.6, 'R');
    s.fillCircle(65, 52, 2.6, 'C');
    s.fillCircle(59, 46, 2.6, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 34, 4);
    return s.finalize();
  }

  /* 7. PEEK — Dark Obsidian Owl/Eye Aperture Badge with Gleaming Cream Pupil */
  function buildPeek() {
    const s = createSprite({
      D: '#12172E', M: '#202A4D', A: '#374878', L: '#6B7FA8',
      N: '#0A0E1C', B: '#2B78C9', C: '#62CCF5',
      E: CREAM_SH, P: CREAM, W: CREAM_HI, G: BRASS, Q: BRASS_HI
    });
    // Owl-ear silhouette / hooded nocturnal crest
    s.fillPoly([[15, 22], [35, 28], [26, 48]], 'M');
    s.fillPoly([[81, 22], [61, 28], [70, 48]], 'M');
    s.fillRoundRect(16, 24, 64, 50, 24, (x, y) => dither(x, y, (-(x - 16) * 0.25 - (y - 24) * 0.75) / 56 + 0.78, ['D', 'M', 'A']));
    // Brass brow ridge
    s.drawArc(48, 49, 25, 200, 340, 'G', 2.5);
    // Wide almond eye aperture in cream
    for (let py = 33; py <= 65; py++) {
      for (let px = 22; px <= 74; px++) {
        const nx = (px - 48) / 26;
        const maxY = 16 * (1 - nx * nx);
        if (Math.abs(py - 49) <= maxY) {
          s.set(px, py, py < 46 ? 'W' : py < 56 ? 'P' : 'E');
        }
      }
    }
    // Sapphire iris + obsidian pupil + gleaming cream catchlight
    s.fillCircle(48, 49, 12.2, 'N');
    s.fillCircle(48, 49, 9.8, (x, y) => dither(x, y, (-(x - 42) - (y - 42)) / 20 + 0.5, ['B', 'C']));
    s.fillCircle(48, 49, 5.2, 'N');
    s.fillCircle(44, 45, 2.8, 'W');
    s.set(52, 53, 'C');
    // Subtle owl beak notch at bottom center
    s.fillPoly([[44, 68], [52, 68], [48, 76]], 'Q');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 30, 4);
    return s.finalize();
  }

  /* 8. COVERSTORY — Deep Obsidian Cover Folio + Cream Offset Sheet + Bold Orange Square Aperture */
  function buildCoverStory() {
    const s = createSprite({
      D: '#101422', M: '#1E243B', A: '#303A5C',
      S: CREAM_SH, C: CREAM, W: CREAM_HI,
      o: '#A33A08', O: '#EE6214', L: '#FF8F3D'
    });
    // Deep charcoal-obsidian folio backing
    s.fillRoundRect(13, 18, 70, 61, 12, 'D');
    s.fillRoundRect(13, 14, 70, 60, 12, (x, y) => dither(x, y, (-(x - 13) * 0.3 - (y - 14) * 0.7) / 68 + 0.72, ['D', 'M', 'A']));
    // Warm cream offset under-card peeking bottom-right
    s.fillRoundRect(27, 27, 46, 42, 9, (x, y) => dither(x, y, (-(x - 27) * 0.3 - (y - 27) * 0.7) / 48 + 0.88, ['S', 'C', 'W']));
    // Crisp dark rim separating under-card and orange front square
    s.fillRoundRect(20, 20, 48, 47, 10, 'D');
    // Bold tangerine-orange rounded square cover
    s.fillRoundRect(21, 21, 46, 45, 9, (x, y) => dither(x, y, (-(x - 21) * 0.3 - (y - 21) * 0.7) / 52 + 0.84, ['o', 'O', 'L']));
    s.fillRect(28, 22, 32, 2, 'L');
    // Bold dark obsidian circular aperture in center
    s.fillCircle(44, 43.5, 11.5, 'D');
    s.drawArc(44, 43.5, 10.5, 195, 260, 'M', 1.5);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 4);
    return s.finalize();
  }

  /* 9. PROACTIVE ASSISTANT — Sky-Blue/Violet Floating Spark-Orb Beacon + Orbiting Cream Ring */
  function buildProactiveAssistant() {
    const s = createSprite({
      D: '#1D215E', V: '#4F46E5', B: '#38BDF8', C: '#8EE8FF', P: '#B98EFF',
      W: CREAM_HI, M: CREAM, Q: BRASS_HI, G: BRASS
    });
    // Back half of tilted orbital cream ring (drawn behind orb)
    for (let i = 0; i <= 60; i++) {
      const a = (Math.PI + (i / 60) * Math.PI); // upper/back arc
      const rx = Math.cos(a) * 34, ry = Math.sin(a) * 11;
      const rot = -0.35;
      const px = 48 + rx * Math.cos(rot) - ry * Math.sin(rot);
      const py = 46 + rx * Math.sin(rot) + ry * Math.cos(rot);
      s.fillCircle(px, py, 2.2, 'M');
    }
    // Luminous sky-blue / violet core orb
    s.fillCircle(48, 46, 22, (x, y) => {
      const t = (-(x - 32) * 0.45 - (y - 30) * 0.55) / 42 + 0.58;
      return dither(x, y, t, ['D', 'V', 'P', 'B', 'C']);
    });
    // Crisp specular crescent on orb
    s.fillCircle(40, 37, 5, 'C');
    s.fillCircle(39, 36, 2.5, 'W');
    // Front half of tilted orbital cream ring (drawn over orb)
    for (let i = 0; i <= 60; i++) {
      const a = ((i / 60) * Math.PI); // lower/front arc
      const rx = Math.cos(a) * 34, ry = Math.sin(a) * 11;
      const rot = -0.35;
      const px = 48 + rx * Math.cos(rot) - ry * Math.sin(rot);
      const py = 46 + rx * Math.sin(rot) + ry * Math.cos(rot);
      s.fillCircle(px, py, 2.4, 'W');
    }
    // Orbiting miniature golden beacon satellite + top-left spark
    s.fillCircle(74, 34, 4.2, 'Q');
    s.fillCircle(23, 22, 3, 'W');
    s.fillRect(22, 17, 2, 10, 'W');
    s.fillRect(18, 21, 10, 2, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 26, 4);
    return s.finalize();
  }

  /* 10. PLAY CONSOLE — Slate-Teal Angled Dev Badge Holding 4-Color Play Triangle */
  function buildPlayConsole() {
    const s = createSprite({
      D: '#102C38', M: '#1B4B5E', T: '#29768F', L: '#57AFC2', H: '#9FE3ED',
      N: '#0D1326',
      B: '#3482F5', G: '#34BA7D', Y: '#F2B84B', R: '#E04D58', W: CREAM_HI
    });
    // Angled octagonal / hex slate-teal developer badge
    s.fillPoly([[24, 14], [72, 14], [84, 30], [84, 62], [72, 78], [24, 78], [12, 62], [12, 30]],
      (x, y) => dither(x, y, (-(x - 12) * 0.3 - (y - 14) * 0.7) / 72 + 0.85, ['D', 'M', 'T', 'L']));
    s.fillRect(25, 16, 46, 2, 'H');
    // Recessed dark-indigo dev console screen well
    s.fillRoundRect(22, 23, 52, 46, 8, 'N');
    // Subtle corner terminal chevrons `<` and `>`
    s.fillRect(26, 27, 4, 2, 'L');
    s.fillRect(66, 63, 4, 2, 'L');
    // Crisp 4-color miniature Google Play prism triangle inside well
    s.fillPoly([[36, 31], [36, 61], [50, 46]], 'B');
    s.fillPoly([[36, 31], [56, 40], [50, 46]], 'G');
    s.fillPoly([[36, 61], [56, 52], [50, 46]], 'R');
    s.fillPoly([[50, 46], [56, 40], [64, 46], [56, 52]], 'Y');
    s.fillRect(38, 34, 2, 22, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 4);
    return s.finalize();
  }

  /* 11. NOTEBOOKLM — Spiral-Bound Warm-Cream Notebook + Dark Slate Cover & Sound-Wave Arcs */
  function buildNotebookLM() {
    const s = createSprite({
      C: CREAM, W: CREAM_HI, E: CREAM_SH,
      D: '#12172E', M: '#1E2747', A: '#324273', L: '#6378AD',
      Q: BRASS_HI, G: BRASS, T: '#6CE0C8'
    });
    // Exposed warm-cream paper thickness block on right/bottom
    s.fillRoundRect(23, 15, 57, 67, 6, (x, y) => y < 74 ? 'C' : 'E');
    // Dark slate hardcover shifted slightly left/up
    s.fillRoundRect(20, 13, 54, 64, 6, (x, y) => dither(x, y, (-(x - 20) * 0.25 - (y - 13) * 0.75) / 68 + 0.82, ['D', 'M', 'A']));
    s.fillRect(24, 15, 46, 2, 'L');
    // 6 spiral wire binding rings along the left edge
    for (let ry = 19; ry <= 69; ry += 10) {
      s.fillRoundRect(12, ry, 13, 4, 2, 'G');
      s.fillRect(14, ry, 8, 1.5, 'Q');
      s.fillCircle(24, ry + 2, 2.2, 'D');
    }
    // Layered NotebookLM acoustic wave arcs radiating from bottom-left of cover
    s.fillCircle(36, 59, 4.2, 'W');
    s.drawArc(36, 59, 10, -85, 5, 'W', 2.8);
    s.drawArc(36, 59, 18, -85, 5, 'C', 2.8);
    s.drawArc(36, 59, 26, -85, 5, 'T', 2.8);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 32, 4);
    return s.finalize();
  }

  /* 12. LIGHTROOM — Midnight-Navy Darkroom Plate with Bright Cyan Beveled `Lr` */
  function buildLightroom() {
    const s = createSprite({
      D: '#0B1636', M: '#132B61', B: '#1E4699', L: '#487BE0',
      C: '#38BDF8', H: '#9BE7FF', W: CREAM_HI, N: '#080F24'
    });
    // Beveled darkroom plate (slightly cropped octagon / notched film plate)
    s.fillRoundRect(13, 15, 70, 66, 12, (x, y) => dither(x, y, (-(x - 13) * 0.3 - (y - 15) * 0.7) / 72 + 0.85, ['D', 'M', 'B']));
    // Bright cyan beveled inner border
    s.fillRoundRect(17, 19, 62, 58, 9, 'C');
    s.fillRect(22, 19, 52, 2, 'H');
    // Deep midnight-navy center darkroom field
    s.fillRoundRect(21, 23, 54, 50, 6, (x, y) => y < 28 ? 'D' : 'N');
    // Subtle darkroom exposure scale ticks along top edge
    for (let tx = 27; tx <= 69; tx += 6) s.fillRect(tx, 25, 2, 3, 'M');
    // Crisp `L` using drawPixelText + bespoke beveled lowercase `r` in bright cyan/ice-white
    s.drawPixelText('L', 36, 36, 4, 'D');
    s.drawPixelText('L', 35, 34, 4, 'C');
    s.fillRect(25, 34, 2, 28, 'H'); // highlight left spine of L
    s.fillRect(25, 58, 20, 2, 'H'); // highlight top of L foot
    // Clean lowercase `r` at x=50..66, y=42..62
    s.fillRect(51, 44, 5, 20, 'D');
    s.fillRect(50, 42, 5, 20, 'C');
    s.fillRect(50, 42, 3, 18, 'H');
    s.fillRoundRect(54, 42, 13, 6, 2, 'C');
    s.fillRect(55, 42, 10, 2, 'H');
    s.fillRect(63, 45, 4, 4, 'C');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 4);
    return s.finalize();
  }

  /* 13. PORTER — Cobalt-Blue Boxy Delivery Mini-Truck Facing Right */
  function buildPorter() {
    const s = createSprite({
      D: '#122A6B', M: '#1D47A8', B: '#2F6CE8', L: '#75ADFF', H: '#C4E2FF',
      C: CREAM, W: CREAM_HI, E: CREAM_SH,
      N: '#111626', G: '#2B3554', Y: BRASS_HI, R: '#E85464'
    });
    // Cobalt cargo box on left
    s.fillRoundRect(10, 24, 45, 40, 5, (x, y) => dither(x, y, (-(x - 10) * 0.25 - (y - 24) * 0.75) / 50 + 0.85, ['D', 'M', 'B', 'L']));
    s.fillRect(13, 25, 39, 2, 'H');
    // Corrugated cargo panel ribs + crisp cream stripe
    for (let rx = 17; rx <= 47; rx += 8) s.fillRect(rx, 30, 2, 26, 'M');
    s.fillRect(12, 54, 43, 4, 'W');
    // Right-facing sloped truck cab
    s.fillPoly([[55, 32], [75, 32], [85, 47], [85, 64], [55, 64]], (x, y) => dither(x, y, (-(y - 32) / 36) + 0.82, ['D', 'M', 'B']));
    s.fillRect(57, 33, 17, 2, 'H');
    // Warm-cream angled cab windshield
    s.fillPoly([[61, 36], [73, 36], [80, 47], [61, 47]], 'C');
    s.fillRect(62, 37, 10, 3, 'W');
    // Headlight + dark bumper chassis
    s.fillRect(80, 53, 5, 4, 'Y');
    s.fillRect(10, 62, 76, 6, 'N');
    s.fillRect(10, 58, 3, 4, 'R');
    // Twin chunky wheels with cream hubcaps
    [26, 69].forEach((wx) => {
      s.fillCircle(wx, 69, 9.2, 'N');
      s.fillCircle(wx, 69, 6.2, 'G');
      s.fillCircle(wx, 69, 3.8, 'C');
      s.set(wx - 1, 68, 'W');
    });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 36, 4);
    return s.finalize();
  }

  /* 14. DELHIVERY — Dark Matte-Charcoal Parcel Cube with Crimson Diagonal Ribbon */
  function buildDelhivery() {
    const s = createSprite({
      D: '#111524', M: '#1F263D', A: '#354061', L: '#637199',
      r: '#7D1628', R: '#DC2645', P: '#FF7084',
      C: CREAM, W: CREAM_HI, G: BRASS
    });
    // Sculpted isometric-style matte charcoal parcel box
    s.fillPoly([[48, 13], [82, 27], [48, 42], [14, 27]], (x, y) => dither(x, y, (-(x - 14) * 0.4 - (y - 13) * 0.6) / 48 + 0.78, ['M', 'A', 'L']));
    s.fillPoly([[14, 27], [48, 42], [48, 80], [14, 65]], (x, y) => dither(x, y, (-(y - 27) / 55) + 0.72, ['D', 'M', 'A']));
    s.fillPoly([[48, 42], [82, 27], [82, 65], [48, 80]], (x, y) => dither(x, y, (-(y - 27) / 55) + 0.52, ['D', 'M']));
    // Crisp seam & top tape strip
    s.drawLine(30, 20, 65, 34, 'L', 2);
    // Bold crimson diagonal courier ribbon across left+right faces
    s.fillPoly([[14, 48], [48, 63], [48, 72], [14, 57]], 'R');
    s.fillPoly([[48, 63], [82, 42], [82, 51], [48, 72]], (x, y) => y < 56 ? 'P' : 'r');
    s.fillPoly([[28, 18], [38, 14], [70, 28], [60, 32]], 'R');
    // Cream shipping label tag on upper-left face
    s.fillPoly([[20, 34], [36, 41], [36, 51], [20, 44]], 'C');
    s.fillRect(23, 39, 8, 2, 'D');
    s.fillRect(72, 34, 4, 4, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 32, 4);
    return s.finalize();
  }

  /* ==========================================================================
   * GOOGLE SUITE (11)
   * ========================================================================== */

  /* 15. GOOGLE SEARCH — Luminous Pearl-Ivory Magnifying Glass Lens Framing Bold 4-Color `G` */
  function buildGoogleSearch() {
    const s = createSprite({
      D: '#1A2442', M: '#384870', L: '#7D8FB8', H: '#C9D6F2',
      S: CREAM_SH, C: CREAM, W: CREAM_HI, G: BRASS, Q: BRASS_HI,
      R: '#E84D4A', r: '#FF8D85', Y: '#F2B84B', y: '#FFE285',
      V: '#34A853', v: '#7BE39B', B: '#3478F6', b: '#82B9FF'
    });
    const cx = 42, cy = 41;
    // Steel handle + brass collar extending bottom-right
    s.drawLine(59, 58, 79, 78, 'D', 11);
    s.drawLine(59, 58, 78, 77, 'M', 8);
    s.drawLine(58, 57, 65, 64, 'G', 8);
    s.drawLine(57, 56, 63, 62, 'Q', 4);
    // Steel bezel ring + luminous pearl-ivory glass lens
    s.fillCircle(cx, cy, 29, (x, y) => dither(x, y, (-(x - 14) - (y - 12)) / 56 + 0.65, ['D', 'M', 'L', 'H']));
    s.fillCircle(cx, cy, 23.5, 'D');
    s.fillCircle(cx, cy, 22, (x, y) => dither(x, y, (-(x - 20) * 0.3 - (y - 19) * 0.7) / 48 + 0.88, ['S', 'C', 'W']));
    // Bold 4-color Google `G` inside the lens
    for (let py = 22; py <= 60; py++) {
      for (let px = 23; px <= 61; px++) {
        const dx = px - cx, dy = py - cy;
        const d = Math.hypot(dx, dy);
        const ang = Math.atan2(dy, dx) * (180 / Math.PI);
        const inRing = d >= 8.2 && d <= 17.5;
        const inBar = dx >= 0 && dx <= 17.5 && dy >= -3 && dy <= 3.5;
        if (inBar) {
          s.set(px, py, dy < 0 ? 'b' : 'B');
        } else if (inRing) {
          if (ang >= -40 && ang <= 0) continue; // gap above crossbar
          if (ang > -145 && ang < -40) s.set(px, py, d < 12.5 ? 'R' : 'r');
          else if (ang >= 145 || ang <= -145) s.set(px, py, 'Y');
          else if (ang > 45 && ang < 145) s.set(px, py, 'V');
          else if (ang >= 0 && ang <= 45) s.set(px, py, 'B');
        }
      }
    }
    // Lens glass glint
    s.fillCircle(28, 27, 2.2, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 32, 4);
    return s.finalize();
  }

  /* 16. GOOGLE DRIVE — Folded Triangular Prism Ribbon (Sky-Blue, Sage-Green & Honey-Gold) */
  function buildGoogleDrive() {
    const s = createSprite({
      g: '#1B5E3F', G: '#34A853', M: '#7CE39E',
      y: '#A36B12', Y: '#FBBC04', L: '#FFE27A',
      b: '#1D46A8', B: '#4285F4', S: '#8BC2FF',
      W: CREAM_HI, D: '#12172E'
    });
    // Left sage-green ribbon arm
    s.fillPoly([[38, 16], [53, 25], [27, 72], [12, 62]], (x, y) => dither(x, y, (-(y - 16) / 58) + 0.85, ['g', 'G', 'M']));
    // Right honey-gold ribbon arm
    s.fillPoly([[38, 16], [58, 16], [84, 62], [69, 71]], (x, y) => dither(x, y, (-(y - 16) / 58) + 0.85, ['y', 'Y', 'L']));
    // Bottom sky-blue ribbon arm
    s.fillPoly([[24, 60], [74, 60], [84, 62], [74, 78], [22, 78], [12, 62]], (x, y) => dither(x, y, (-(x - 12) * 0.2 - (y - 60) * 0.8) / 36 + 0.8, ['b', 'B', 'S']));
    // Crease shadows at origami overlaps + crisp top highlights
    s.fillPoly([[38, 16], [48, 34], [58, 16]], 'y');
    s.fillPoly([[22, 60], [32, 60], [27, 72]], 'b');
    s.fillPoly([[64, 60], [74, 60], [69, 71]], 'b');
    s.drawLine(39, 17, 56, 17, 'W', 2);
    s.drawLine(25, 61, 71, 61, 'S', 2);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 4);
    return s.finalize();
  }

  /* 17. GOOGLE ONE — Sleek Silver-Ivory Pill Badge with 4-Color Bold Numeral `1` */
  function buildGoogleOne() {
    const s = createSprite({
      S: '#8D9BB8', E: CREAM_SH, C: CREAM, W: CREAM_HI, D: '#12172E',
      R: '#E84D4A', r: '#FF8A85', Y: '#F2B84B', G: '#34A853', B: '#3478F6', b: '#7DB8FF'
    });
    // Sleek silver-ivory pill medallion
    s.fillRoundRect(16, 16, 64, 64, 30, (x, y) => dither(x, y, (-(x - 16) * 0.25 - (y - 16) * 0.75) / 68 + 0.88, ['S', 'E', 'C', 'W']));
    s.fillRoundRect(22, 22, 52, 52, 24, 'D');
    s.fillRoundRect(24, 24, 48, 48, 22, (x, y) => dither(x, y, (-(x - 24) * 0.2 - (y - 24) * 0.8) / 52 + 0.85, ['E', 'C', 'W']));
    // 4-color bold numeral `1` (red angled top flag, yellow upper stem, green mid stem, blue lower stem & base)
    s.fillPoly([[33, 38], [46, 28], [52, 28], [52, 37], [38, 44]], 'R');
    s.fillRect(42, 29, 8, 3, 'r');
    s.fillRect(43, 37, 10, 10, 'Y');
    s.fillRect(43, 47, 10, 10, 'G');
    s.fillRect(43, 57, 10, 11, 'B');
    s.fillRoundRect(36, 63, 24, 6, 2, 'B');
    s.fillRect(38, 63, 20, 2, 'b');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* 18. GOOGLE TV — Vintage Framed TV Screen Outline in 4 Colors + Glowing Center Dot */
  function buildGoogleTV() {
    const s = createSprite({
      R: '#E84D4A', Y: '#F2B84B', G: '#34A853', B: '#3478F6',
      N: '#0C1124', P: '#192347', L: '#4B5E99',
      S: '#8D9BB8', W: CREAM_HI, C: CREAM, Q: BRASS_HI
    });
    // Retro bunny-ear antennas + tiny feet
    s.drawLine(39, 22, 28, 11, 'S', 2.6);
    s.drawLine(57, 22, 68, 11, 'S', 2.6);
    s.fillCircle(28, 11, 2.5, 'Q');
    s.fillCircle(68, 11, 2.5, 'Q');
    s.fillRect(24, 73, 7, 7, 'S');
    s.fillRect(65, 73, 7, 7, 'S');
    // 4-color thick rounded TV frame
    s.fillRoundRect(12, 21, 72, 54, 14, (x, y) => {
      if (x < 48 && y < 48) return 'R';
      if (x >= 48 && y < 48) return 'Y';
      if (x < 48 && y >= 48) return 'B';
      return 'G';
    });
    // Deep twilight-indigo recessed CRT screen
    s.fillRoundRect(20, 29, 56, 38, 8, (x, y) => (y & 3) === 0 ? 'N' : 'P');
    s.drawLine(24, 32, 36, 32, 'L', 2);
    // Glowing center play/power dot + faint ring
    s.fillCircle(48, 48, 9, 'L');
    s.fillCircle(48, 48, 6.5, 'C');
    s.fillCircle(47, 47, 3.2, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 4);
    return s.finalize();
  }

  /* 19. GOOGLE WALLET — Layered Cream/Blue/Green/Amber/Red Leather Card Wallet */
  function buildGoogleWallet() {
    const s = createSprite({
      R: '#E04845', Y: '#F2B84B', G: '#34A853', B: '#3478F6', b: '#73B2FF',
      C: CREAM, W: CREAM_HI, E: CREAM_SH, D: '#1E2747', Q: BRASS_HI, N: '#12172E'
    });
    // Layered colorful payment cards fanned at top
    s.fillRoundRect(20, 15, 56, 22, 6, 'R');
    s.fillRoundRect(17, 22, 62, 22, 6, 'Y');
    s.fillRoundRect(15, 29, 66, 22, 6, 'G');
    s.fillRoundRect(13, 36, 70, 22, 6, 'B');
    s.fillRect(18, 37, 60, 2, 'b');
    // Sculpted warm-cream stitched leather front wallet pocket with curved dip
    s.fillRoundRect(12, 43, 72, 36, 9, (x, y) => dither(x, y, (-(x - 12) * 0.25 - (y - 43) * 0.75) / 48 + 0.88, ['E', 'C', 'W']));
    // Curved upper wallet thumb-notch showing blue card inside
    for (let py = 43; py <= 55; py++) {
      for (let px = 31; px <= 65; px++) {
        const nx = (px - 48) / 17;
        if (py - 43 <= 10 * (1 - nx * nx)) s.set(px, py, 'B');
      }
    }
    // Subtle stitch ticks along lower pocket + brass snap button
    for (let sx = 18; sx <= 76; sx += 6) s.fillRect(sx, 74, 3, 1.5, 'D');
    s.fillCircle(48, 63, 4.5, 'D');
    s.fillCircle(48, 63, 3, 'Q');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 35, 4);
    return s.finalize();
  }

  /* 20. GOOGLE LENS — Rounded 4-Color Viewfinder Brackets Framing a Cyan Center Orb */
  function buildGoogleLens() {
    const s = createSprite({
      R: '#E84D4A', r: '#FF8D85',
      Y: '#F2B84B', y: '#FFE285',
      G: '#34A853', g: '#7CE39E',
      B: '#3478F6', b: '#82B9FF',
      N: '#12172E', C: '#38BDF8', H: '#9BE7FF', W: CREAM_HI
    });
    // Top-left coral-red rounded L-bracket
    s.fillRoundRect(14, 15, 24, 9, 4, 'R');
    s.fillRoundRect(14, 15, 9, 24, 4, 'R');
    s.fillRect(17, 17, 18, 2, 'r');
    // Top-right amber-gold rounded L-bracket
    s.fillRoundRect(58, 15, 24, 9, 4, 'Y');
    s.fillRoundRect(73, 15, 9, 24, 4, 'Y');
    s.fillRect(61, 17, 18, 2, 'y');
    // Bottom-left sage-green rounded L-bracket
    s.fillRoundRect(14, 56, 9, 24, 4, 'G');
    s.fillRoundRect(14, 71, 24, 9, 4, 'G');
    s.fillRect(16, 58, 2, 18, 'g');
    // Bottom-right sky-blue corner dot (iconic Lens signature) + small bracket
    s.fillCircle(74, 72, 7.2, 'B');
    s.fillCircle(72, 70, 2.5, 'b');
    // Central luminous cyan camera orb
    s.fillCircle(48, 47, 17, 'N');
    s.fillCircle(48, 47, 14.5, (x, y) => dither(x, y, (-(x - 36) - (y - 34)) / 30 + 0.6, ['B', 'C', 'H']));
    s.fillCircle(43, 41, 4.2, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 30, 4);
    return s.finalize();
  }

  /* 21. GOOGLE CONTACTS — Cobalt-Blue Address Book Silhouette + Crisp Cream Bust */
  function buildGoogleContacts() {
    const s = createSprite({
      D: '#11296B', M: '#1B47A8', B: '#2F6CE8', L: '#75ADFF', H: '#C2DEFF',
      C: CREAM, W: CREAM_HI, E: CREAM_SH,
      R: '#E84D4A', Y: '#F2B84B', G: '#34A853'
    });
    // Index tabs peeking out the right side
    s.fillRoundRect(68, 22, 13, 12, 3, 'R');
    s.fillRoundRect(68, 39, 13, 12, 3, 'Y');
    s.fillRoundRect(68, 56, 13, 12, 3, 'G');
    // Cobalt-blue rounded address book body + darker left spine
    s.fillRoundRect(16, 14, 58, 68, 9, (x, y) => dither(x, y, (-(x - 16) * 0.25 - (y - 14) * 0.75) / 72 + 0.85, ['D', 'M', 'B', 'L']));
    s.fillRoundRect(16, 14, 11, 68, 6, 'D');
    s.fillRect(27, 16, 2, 64, 'H');
    // Crisp warm-cream embossed head & shoulders bust on cover
    s.fillCircle(49, 36, 9.5, 'D');
    s.fillCircle(48, 35, 9.2, (x, y) => y < 32 ? 'W' : 'C');
    s.fillRoundRect(34, 49, 30, 18, 9, 'D');
    s.fillRoundRect(33, 48, 30, 17, 9, (x, y) => y < 53 ? 'W' : 'C');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 32, 4);
    return s.finalize();
  }

  /* 22. FIND HUB — Cerulean Radar Beacon Pin with Concentric Cream Sonar Rings */
  function buildFindHub() {
    const s = createSprite({
      D: '#0E2D6B', M: '#1A52B8', B: '#2B85E8', L: '#75C9FF',
      W: CREAM_HI, C: CREAM, R: '#FF5C6C'
    });
    // Teardrop radar beacon pin silhouette
    s.fillCircle(48, 42, 30, (x, y) => dither(x, y, (-(x - 20) * 0.35 - (y - 14) * 0.65) / 64 + 0.85, ['D', 'M', 'B', 'L']));
    s.fillPoly([[24, 58], [72, 58], [48, 83]], 'M');
    // Concentric warm-cream sonar rings inside radar dish
    s.drawArc(48, 42, 22, 0, 360, 'L', 2.4);
    s.drawArc(48, 42, 14, -40, 220, 'C', 2.6);
    // Radar sweep hand + bright glowing coral/cream center target pip
    s.drawLine(48, 42, 63, 27, 'W', 2.4);
    s.fillCircle(48, 42, 6.2, 'W');
    s.fillCircle(48, 42, 3.2, 'R');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 25, 4);
    return s.finalize();
  }

  /* 23. PERSONAL SAFETY — Crimson-Coral Emergency Safety Shield + White Pulse Heart/Plus */
  function buildPersonalSafety() {
    const s = createSprite({
      D: '#661124', M: '#AD203A', R: '#E63950', L: '#FF7582',
      C: CREAM, W: CREAM_HI, E: CREAM_SH
    });
    // Classic emergency shield silhouette
    s.fillPoly([[48, 12], [79, 22], [77, 50], [64, 70], [48, 81], [32, 70], [19, 50], [17, 22]],
      (x, y) => dither(x, y, (-(x - 17) * 0.3 - (y - 12) * 0.7) / 72 + 0.85, ['D', 'M', 'R', 'L']));
    // Warm-cream inner shield rim
    s.fillPoly([[48, 18], [72, 26], [70, 48], [60, 65], [48, 74], [36, 65], [26, 48], [24, 26]], 'C');
    s.fillPoly([[48, 22], [68, 29], [66, 47], [58, 62], [48, 70], [38, 62], [30, 47], [28, 29]], 'R');
    // Crisp white heart + medical pulse/plus inside shield
    s.fillCircle(41, 40, 7.2, 'W');
    s.fillCircle(55, 40, 7.2, 'W');
    s.fillPoly([[34, 42], [62, 42], [48, 59]], 'W');
    // Crimson medical plus centered on white heart
    s.fillRect(46, 39, 4, 12, 'R');
    s.fillRect(42, 43, 12, 4, 'R');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 26, 4);
    return s.finalize();
  }

  /* 24. GOOGLE MEET — Chunky Retro 4-Color Camcorder Video Camera Facing Right */
  function buildGoogleMeet() {
    const s = createSprite({
      G: '#2EA369', g: '#74E3A3', d: '#165E3E',
      Y: '#F2B84B', y: '#FFE285',
      B: '#3478F6', b: '#82B9FF',
      R: '#E84D4A', N: '#12172E', W: CREAM_HI, C: CREAM
    });
    // Retro film-reel / top handle detail
    s.fillRoundRect(22, 19, 26, 7, 3, 'Y');
    // Main camcorder body split into Google's 4 colors
    s.fillRoundRect(12, 26, 50, 46, 9, (x, y) => {
      if (x < 34 && y < 49) return 'G';
      if (x >= 34 && y < 49) return 'Y';
      if (x < 34 && y >= 49) return 'B';
      return 'R';
    });
    s.fillRect(16, 27, 18, 2, 'g');
    s.fillRect(34, 27, 24, 2, 'y');
    // Flared trapezoidal right-facing camcorder lens hood in emerald-green
    s.fillPoly([[60, 35], [84, 24], [84, 72], [60, 61]], (x, y) => dither(x, y, (-(y - 24) / 48) + 0.8, ['d', 'G', 'g']));
    // Dark twilight inner glass viewfinder inside body
    s.fillRoundRect(23, 38, 26, 22, 5, 'N');
    s.fillCircle(36, 49, 6.2, 'b');
    s.fillCircle(34, 47, 2.5, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 35, 4);
    return s.finalize();
  }

  /* 25. FILES BY GOOGLE — Sky-Cobalt Tabbed File Folder with Folded R/Y/G Corner Flap */
  function buildFilesByGoogle() {
    const s = createSprite({
      D: '#122D75', M: '#1E4BB8', B: '#3478F6', L: '#7BB8FF', H: '#C4E2FF',
      R: '#E84D4A', Y: '#F2B84B', G: '#34A853', W: CREAM_HI, C: CREAM
    });
    // Back folder tab
    s.fillRoundRect(12, 18, 30, 14, 5, 'M');
    // Main cobalt-blue folder body
    s.fillRoundRect(12, 24, 72, 54, 9, (x, y) => dither(x, y, (-(x - 12) * 0.25 - (y - 24) * 0.75) / 60 + 0.85, ['D', 'M', 'B', 'L']));
    s.fillRect(16, 25, 64, 2, 'H');
    // Iconic folded 3-color corner ribbon along top-left flap
    s.fillPoly([[12, 27], [38, 27], [38, 40], [12, 40]], 'R');
    s.fillPoly([[38, 27], [58, 27], [58, 40], [38, 40]], 'Y');
    s.fillPoly([[12, 40], [38, 40], [38, 52], [12, 52]], 'G');
    // Folded crease highlight + clean cream document strip
    s.fillRect(15, 29, 40, 2, 'W');
    s.fillRoundRect(46, 56, 28, 5, 2, 'C');
    s.fillRect(46, 65, 20, 4, 'H');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 35, 4);
    return s.finalize();
  }

  const SPECS = [
    // Photo & Dev (14)
    { id: 'google_photos',       name: 'Photos',              group: 'photo',    folder: null,               build: buildGooglePhotos },
    { id: 'remini',              name: 'Remini',              group: 'photo',    folder: 'Shoot & Beautify', build: buildRemini },
    { id: 'snapseed',            name: 'Snapseed',            group: 'photo',    folder: 'Shoot & Beautify', build: buildSnapseed },
    { id: 'picsart',             name: 'Picsart',             group: 'photo',    folder: 'Shoot & Beautify', build: buildPicsart },
    { id: 'storyart',            name: 'StoryArt',            group: 'photo',    folder: 'Shoot & Beautify', build: buildStoryArt },
    { id: 'game_assistant',      name: 'Game Assistant',      group: 'extras',   folder: null,               build: buildGameAssistant },
    { id: 'peek',                name: 'Peek',                group: 'extras',   folder: 'Dev',              build: buildPeek },
    { id: 'coverstory',          name: 'Cover Story',         group: 'extras',   folder: 'Dev',              build: buildCoverStory },
    { id: 'proactive_assistant', name: 'Proactive Assistant', group: 'extras',   folder: 'Dev',              build: buildProactiveAssistant },
    { id: 'play_console',        name: 'Play Console',        group: 'extras',   folder: 'Dev',              build: buildPlayConsole },
    { id: 'notebooklm',          name: 'NotebookLM',          group: 'extras',   folder: 'Dev',              build: buildNotebookLM },
    { id: 'lightroom',           name: 'Lightroom',           group: 'photo',    folder: 'Shoot & Beautify', build: buildLightroom },
    { id: 'porter',              name: 'Porter',              group: 'delivery', folder: null,               build: buildPorter },
    { id: 'delhivery',           name: 'Delhivery',           group: 'delivery', folder: null,               build: buildDelhivery },
    // Google Suite (11)
    { id: 'google_search',       name: 'Google',              group: 'extras',   folder: 'Google',           build: buildGoogleSearch },
    { id: 'google_drive',        name: 'Drive',               group: 'extras',   folder: 'Google',           build: buildGoogleDrive },
    { id: 'google_one',          name: 'Google One',          group: 'extras',   folder: 'Google',           build: buildGoogleOne },
    { id: 'google_tv',           name: 'Google TV',           group: 'extras',   folder: 'Google',           build: buildGoogleTV },
    { id: 'google_wallet',       name: 'Wallet',              group: 'extras',   folder: 'Google',           build: buildGoogleWallet },
    { id: 'google_lens',         name: 'Lens',                group: 'extras',   folder: 'Google',           build: buildGoogleLens },
    { id: 'google_contacts',     name: 'Contacts',            group: 'extras',   folder: 'Google',           build: buildGoogleContacts },
    { id: 'find_hub',            name: 'Find Hub',            group: 'extras',   folder: 'Google',           build: buildFindHub },
    { id: 'personal_safety',     name: 'Safety',              group: 'extras',   folder: 'Google',           build: buildPersonalSafety },
    { id: 'google_meet',         name: 'Meet',                group: 'extras',   folder: 'Google',           build: buildGoogleMeet },
    { id: 'files_by_google',     name: 'Files',               group: 'extras',   folder: 'Google',           build: buildFilesByGoogle }
  ];

  root.PIXEL_CITY_P2_PHOTO_DEV_GOOGLE = SPECS.map((s) => {
    const built = s.build();
    return {
      id: s.id,
      name: s.name,
      group: s.group,
      folder: s.folder,
      size: L.S,
      grid: built.grid,
      palette: built.palette,
      svg: built.svg
    };
  });
})(typeof window !== 'undefined' ? window : globalThis);
