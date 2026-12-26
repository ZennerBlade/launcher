/* ============================================================================
 * Obsidian Launcher — Theme #2: Nocturne 8-Bit
 * 14 Bespoke 96×96 Diegetic Social, Comms & India Services Icons
 * (using window.PixelSpriteLib)
 *
 * Groups:
 *   - social_comms (6): discord, linkedin, reddit, telegram, x_twitter, zoom
 *   - india_consumer (8): airtel, bookmyshow, yatra, urban_company,
 *                         sbi_rewardz, shell_asia, luzo, diskwala
 *
 * Exposes window.PIXEL_CITY_DRAWER_SOCIAL_INDIA.
 * ============================================================================ */
(function (root) {
  'use strict';

  const L = root.PixelSpriteLib;
  if (!L) throw new Error('Load pixel_city_sprite_lib.js before pixel_city_drawer_social_india.js');
  const { CREAM_HI, CREAM, CREAM_SH, BRASS_HI, BRASS, BRASS_SH, dither, createSprite } = L;

  /* Local helper: draw a beveled rounded plaque tile (keeps >=7px before 2px outline) */
  function drawTile(s, x, y, w, h, r, bodyFn, rimLight, rimDark, topBevel) {
    // Outer bezel rim (16-bit enamel/ceramic plaque edge)
    s.fillRoundRect(x, y, w, h, r, (px, py) => {
      const diag = ((px - x) * 0.45 + (py - y) * 0.55) / ((w + h) * 0.5);
      return diag < 0.42 ? rimLight : rimDark;
    });
    // Inner face body
    s.fillRoundRect(x + 3, y + 3, w - 6, h - 6, Math.max(2, r - 3), bodyFn);
    // Subtle top specular strip for tactile 16-bit depth
    if (topBevel) {
      s.fillRoundRect(x + 6, y + 4, w - 12, 3, 1.5, (px, py) =>
        py <= y + 5 && ((px + py) & 1) === 0 ? topBevel : null
      );
    }
  }

  /* Local helper: draw a crisp bitmap pattern array (strings of '#' and '.') */
  function stampPattern(s, rows, ox, oy, sx, sy, ch) {
    const scaleX = sx || 1;
    const scaleY = sy || scaleX;
    for (let ry = 0; ry < rows.length; ry++) {
      const row = rows[ry];
      for (let rx = 0; rx < row.length; rx++) {
        if (row[rx] !== '.') {
          const c = typeof ch === 'function' ? ch(row[rx], rx, ry) : ch;
          if (c && c !== '.') {
            s.fillRect(ox + rx * scaleX, oy + ry * scaleY, scaleX, scaleY, c);
          }
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
   * 1. DISCORD — Frameless Blurple Controller-Head Clyde Mascot
   * ------------------------------------------------------------------------ */
  function buildDiscord() {
    const s = createSprite({
      D: '#242B75', M: '#3E4BD1', B: '#5865F2', L: '#7C8AFF', H: '#B5BDFF',
      N: '#171C4F', C: CREAM, W: CREAM_HI, S: CREAM_SH
    });

    // Helper: smooth rounded blurple Clyde silhouette via polygon + sculpted shoulders/grips
    const clydeColor = (x, y) => {
      const lit = (-(x - 14) * 0.25 - (y - 18) * 0.78) / 62 + 0.86;
      return dither(x, y, lit, ['D', 'M', 'B', 'L']);
    };

    // Core head & rounded shoulder ears
    s.fillRoundRect(16, 26, 64, 34, 15, clydeColor);
    // Upper ear tabs (characteristic Discord twin crown lobes)
    s.fillPoly([[24, 29], [31, 19], [40, 21], [43, 29]], clydeColor);
    s.fillPoly([[72, 29], [65, 19], [56, 21], [53, 29]], clydeColor);
    // Soft bridge across top crown
    s.fillRoundRect(30, 22, 36, 12, 5, clydeColor);
    // Flared controller side cheeks widening outward toward bottom
    s.fillPoly([[17, 36], [10, 62], [17, 73], [28, 69], [32, 46]], clydeColor);
    s.fillPoly([[79, 36], [86, 62], [79, 73], [68, 69], [64, 46]], clydeColor);
    // Rounded lower-left & lower-right controller grips
    s.fillCircle(20, 66, 9.5, clydeColor);
    s.fillCircle(76, 66, 9.5, clydeColor);
    // Solid lower jaw connecting grips
    s.fillRoundRect(20, 50, 56, 19, 8, clydeColor);

    // Carve classic bottom notch between controller grips + ear crown dip
    s.fillPoly([[31, 69], [35, 76], [61, 76], [65, 69]], '.');
    s.fillEllipse(48, 72.5, 14.5, 6.8, '.');
    // Subtle concave dip between top ears
    s.fillEllipse(48, 19.5, 8.5, 3.6, '.');

    // Bottom dark bevel under jaw for chunky 16-bit depth
    for (let x = 16; x <= 80; x++) {
      for (let y = 58; y <= 75; y++) {
        if (s.get(x, y) !== '.' && s.get(x, y + 3) === '.' && s.get(x, y + 1) !== '.') {
          s.set(x, y, 'D');
        }
      }
    }
    // Crisp specular edge highlights across upper crown & ear lobes (strictly inside contour)
    s.drawLine(32, 21, 39, 22, 'H', 2.0);
    s.drawLine(57, 22, 64, 21, 'H', 2.0);
    s.drawLine(41, 24, 55, 24, 'H', 1.6);
    s.fillRect(21, 29, 4, 2, 'H');

    // Iconic big cream oval Clyde eyes with deep-indigo recessed rim
    s.fillEllipse(35.5, 49.5, 8.6, 9.8, 'N');
    s.fillEllipse(60.5, 49.5, 8.6, 9.8, 'N');
    s.fillEllipse(35.5, 48.8, 7.2, 8.4, (x, y) => y > 53 ? 'S' : y < 44 ? 'W' : 'C');
    s.fillEllipse(60.5, 48.8, 7.2, 8.4, (x, y) => y > 53 ? 'S' : y < 44 ? 'W' : 'C');
    // Upper-left crisp eye glints
    s.fillRect(32, 43, 3, 2, 'W');
    s.fillRect(57, 43, 3, 2, 'W');

    // Subtle dark recessed smile seam tucked between bottom edge of cheeks
    s.drawArc(48, 49, 17.5, 62, 118, 'N', 2.0);
    s.drawArc(48, 49.8, 17.5, 64, 116, 'L', 1.2);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 84, 32, 4);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 2. LINKEDIN — Royal-Blue Enamel Plaque with Crisp Lowercase 'in'
   * ------------------------------------------------------------------------ */
  function buildLinkedIn() {
    const s = createSprite({
      D: '#003063', M: '#064F99', B: '#0A66C2', L: '#2F87E0', H: '#82C2FF',
      C: CREAM, W: CREAM_HI, S: CREAM_SH
    });

    drawTile(s, 11, 11, 74, 74, 16, (x, y) => {
      const lit = (-(x - 14) * 0.35 - (y - 12) * 0.65) / 76 + 0.85;
      return dither(x, y, lit, ['D', 'M', 'B', 'L']);
    }, 'H', 'D', 'H');

    // Subtle inner enamel rim line
    s.drawArc(27, 27, 13, 180, 270, 'H', 1.6);

    // Sculpted 'i' dot + stem, and bold lowercase 'n' (with sapphire drop shadow)
    const drawIN = (ox, oy, ch) => {
      // 'i' dot
      s.fillCircle(30.5 + ox, 30.5 + oy, 5.4, ch);
      // 'i' vertical bar
      s.fillRoundRect(25.2 + ox, 40.5 + oy, 10.6, 31.0, 1.5, ch);
      // 'n' left stem
      s.fillRoundRect(41.8 + ox, 40.5 + oy, 10.2, 31.0, 1.5, ch);
      // 'n' rounded shoulder arch
      s.fillCircle(59.0 + ox, 51.0 + oy, 12.2, ch);
      s.fillRoundRect(58.5 + ox, 50.0 + oy, 12.7, 21.5, 1.5, ch);
    };

    // Pass 1: drop shadow
    drawIN(2, 2.5, 'D');
    // Pass 2: crisp warm-cream letterforms
    drawIN(0, 0, (x, y) => y < 32 || y < 44 ? 'W' : y > 68 ? 'S' : 'C');

    // Punch out clean inner counter arch of lowercase 'n'
    const archCut = (x, y) => {
      const lit = (-(x - 14) * 0.35 - (y - 12) * 0.65) / 76 + 0.85;
      return dither(x, y, lit, ['D', 'M', 'B', 'L']);
    };
    s.fillRoundRect(52.0, 51.0, 8.8, 22.0, 4.0, archCut);
    s.fillCircle(56.4, 52.8, 4.4, archCut);
    // Crisp dark top edge inside arch cutout for tactile relief
    s.drawArc(56.4, 52.8, 4.5, 195, 345, 'D', 1.4);

    // Subtle specular highlight tops on dot and shoulders
    s.fillRect(28, 26, 5, 2, 'W');
    s.fillRect(27, 41, 7, 2, 'W');
    s.fillRect(43, 41, 7, 2, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 88, 34, 3.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 3. REDDIT — Orange-Red Medallion + Diegetic Cream Snoo Mascot Head
   * ------------------------------------------------------------------------ */
  function buildReddit() {
    const s = createSprite({
      D: '#8F2100', M: '#D13100', O: '#FF4500', L: '#FF7538', H: '#FFB385',
      C: CREAM, W: CREAM_HI, S: CREAM_SH
    });

    // Vibrant Bayer-dithered orange-red circular badge (sits cleanly inside margins)
    s.fillCircle(48, 50, 35, (x, y) => {
      const lit = (-(x - 20) * 0.38 - (y - 18) * 0.62) / 68 + 0.84;
      return dither(x, y, lit, ['D', 'M', 'O', 'L']);
    });
    // Crisp upper-left inner bevel arc on orange-red disc
    s.drawArc(48, 50, 31.5, 195, 260, 'H', 2.0);
    s.drawArc(48, 50, 32.5, 20, 120, 'D', 2.0);

    // Drop shadow behind Snoo mascot silhouette
    const drawSnooShape = (ox, oy, ch) => {
      // Antenna stem + bent arm + ball tip
      s.drawLine(48 + ox, 37 + oy, 51 + ox, 24 + oy, ch, 4.2);
      s.drawLine(51 + ox, 24 + oy, 63 + ox, 27 + oy, ch, 4.2);
      s.fillCircle(67 + ox, 28 + oy, 5.6, ch);
      // Left & right round ears
      s.fillCircle(24.5 + ox, 47.5 + oy, 7.2, ch);
      s.fillCircle(71.5 + ox, 47.5 + oy, 7.2, ch);
      // Sculpted oval Snoo head
      s.fillEllipse(48 + ox, 54.5 + oy, 23.2, 17.5, ch);
    };

    drawSnooShape(1.5, 2.5, 'D');
    drawSnooShape(0, 0, (x, y) => {
      const lit = (-(x - 26) * 0.28 - (y - 26) * 0.72) / 56 + 0.86;
      return dither(x, y, lit, ['S', 'C', 'W']);
    });

    // Recessed glowing orange-red Snoo eyes
    s.fillCircle(38.8, 52.0, 4.8, 'D');
    s.fillCircle(57.2, 52.0, 4.8, 'D');
    s.fillCircle(38.8, 52.4, 4.1, 'O');
    s.fillCircle(57.2, 52.4, 4.1, 'O');
    s.fillRect(37, 50, 2, 2, 'H');
    s.fillRect(55, 50, 2, 2, 'H');

    // Warm friendly curved smile
    s.drawArc(48, 52.5, 13.0, 42, 138, 'O', 3.4);
    s.drawArc(48, 52.0, 13.0, 45, 135, 'M', 1.4);

    // Subtle ear inner shadow dimples
    s.fillCircle(23.5, 48.0, 2.6, 'S');
    s.fillCircle(72.5, 48.0, 2.6, 'S');
    // Antenna ball top highlight
    s.fillRect(65, 24, 3, 2, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 88, 28, 3.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 4. TELEGRAM — Dynamic Sky-Blue Origami Paper Airplane
   * ------------------------------------------------------------------------ */
  function buildTelegram() {
    const s = createSprite({
      D: '#0B4978', M: '#1575B8', B: '#229ED9', L: '#57C4F7', H: '#A8E6FF',
      C: CREAM, W: CREAM_HI, S: '#B8DDF2'
    });

    // Upper left/top broad wing (bright sky-lit cream-ice fading into sky blue)
    const upperWing = (x, y) => {
      const lit = (-(x - 16) * 0.25 - (y - 16) * 0.75) / 62 + 0.92;
      return dither(x, y, lit, ['B', 'L', 'H', 'W']);
    };
    // Lower right main wing (rich vivid Telegram sky blue)
    const lowerWing = (x, y) => {
      const lit = (-(x - 36) * 0.30 - (y - 24) * 0.70) / 58 + 0.80;
      return dither(x, y, lit, ['M', 'B', 'L']);
    };

    // Pass 1: upper wing leading triangle: left tip (10, 46) → nose (84, 15) → crease root (35, 57)
    s.fillPoly([[10, 46], [84, 15], [35, 57]], upperWing);
    // Pass 2: inner tucked underside gusset fold (darker azure/cerulean)
    s.fillPoly([[35, 57], [84, 15], [47, 65], [39, 79]], (x, y) =>
      dither(x, y, (68 - y) / 48 + 0.25, ['D', 'M'])
    );
    // Pass 3: lower-right broad wing: nose (84, 15) → bottom-right tip (72, 79) → fold edge (47, 65)
    s.fillPoly([[84, 15], [72, 79], [47, 65]], lowerWing);
    // Pass 4: crisp small return fold triangle at tail notch
    s.fillPoly([[39, 79], [53, 68], [47, 65]], 'D');
    s.fillPoly([[39, 79], [50, 67], [46, 65]], 'B');

    // Crisp leading edge highlight streaks + origami center ridge
    s.drawLine(13, 45, 81, 17, 'W', 2.0);
    s.drawLine(36, 57, 79, 19, 'H', 1.8);
    s.drawLine(47, 65, 82, 18, 'D', 1.4);
    s.drawLine(47, 65, 70, 77, 'H', 1.4);

    // Subtle 16-bit air-rush trailing pixel dashes (adds lively charm without clutter)
    s.fillRect(10, 61, 8, 2, 'H');
    s.fillRect(16, 67, 6, 2, 'L');
    s.fillRect(21, 73, 5, 2, 'B');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(50, 86, 30, 3.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 5. X (Twitter) — Strictly Monochrome Smoked Obsidian & Silver Double-Struck X
   * ------------------------------------------------------------------------ */
  function buildXTwitter() {
    const s = createSprite({
      D: '#0E0F12', A: '#181A1F', M: '#262930', G: '#3C404A', L: '#7D828E',
      S: '#C8CCD4', C: '#EAECEF', W: '#FFFFFF'
    });

    // Sleek monochrome beveled obsidian plaque (NO color!)
    drawTile(s, 11, 11, 74, 74, 16, (x, y) => {
      const lit = (-(x - 14) * 0.35 - (y - 12) * 0.65) / 76 + 0.78;
      return dither(x, y, lit, ['D', 'A', 'M']);
    }, 'L', 'D', 'S');

    // Inner recessed bevel outline (pure cool silver/graphite)
    s.drawArc(27, 27, 13, 180, 270, 'S', 1.2);

    // Official double-struck X monogram:
    //  1) Thick hollow diagonal band (top-left -> bottom-right)
    //  2) Crisp solid crossing bar (bottom-left -> top-right)
    const drawX = (ox, oy, outerCh, innerCh) => {
      // Hollow ribbon outer polygon
      s.fillPoly([
        [24 + ox, 24 + oy],
        [40 + ox, 24 + oy],
        [72 + ox, 72 + oy],
        [56 + ox, 72 + oy]
      ], outerCh);
      // Hollow dark interior channel of the wide ribbon
      s.fillPoly([
        [31 + ox, 28 + oy],
        [37.5 + ox, 28 + oy],
        [65 + ox, 68 + oy],
        [58.5 + ox, 68 + oy]
      ], innerCh);
      // Solid crossing bar (bottom-left -> top-right)
      s.fillPoly([
        [64 + ox, 24 + oy],
        [71 + ox, 24 + oy],
        [32 + ox, 72 + oy],
        [25 + ox, 72 + oy]
      ], outerCh);
    };

    // Subtle monochrome drop shadow
    drawX(1.5, 2.5, 'D', 'D');
    // Razor-sharp silver-white official X mark
    drawX(0, 0, (x, y) => y < 32 ? 'W' : y > 62 ? 'S' : 'C', 'A');

    // Clean top edge crisp highlights
    s.fillRect(25, 24, 15, 2, 'W');
    s.fillRect(64, 24, 7, 2, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 88, 34, 3.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 6. ZOOM — Bright-Blue Asymmetric Video Camera Silhouette
   * ------------------------------------------------------------------------ */
  function buildZoom() {
    const s = createSprite({
      D: '#0B3E9E', M: '#1567D9', B: '#2D8CFF', L: '#64B2FF', H: '#C4E4FF',
      N: '#0A2766', C: CREAM, W: CREAM_HI, S: CREAM_SH
    });

    const blueShade = (x, y) => {
      const lit = (-(x - 14) * 0.25 - (y - 24) * 0.78) / 56 + 0.85;
      return dither(x, y, lit, ['D', 'M', 'B', 'L']);
    };

    // Main asymmetric rounded Zoom camera body (sharp top-left & bottom-right, round bottom-left & top-right)
    // Start with rounded base rect covering x:12..61, y:26..70
    s.fillRoundRect(12, 26, 49, 44, 13, blueShade);
    // Sharpen top-left corner and bottom-right corner to match official Zoom glyph
    s.fillRoundRect(12, 26, 18, 18, 4, blueShade);
    s.fillRoundRect(43, 52, 18, 18, 4, blueShade);

    // Tapered trapezoidal video lens cone on the right
    s.fillPoly([[64, 41], [83, 29], [85, 31], [85, 65], [83, 67], [64, 55]], blueShade);
    // Smooth dark blue seam between body & lens cone
    s.fillRoundRect(61, 41, 4, 14, 1.5, 'D');

    // Top specular ridge highlights for chunky 16-bit camera feel
    s.drawLine(16, 27, 47, 27, 'H', 2.4);
    s.drawLine(67, 41, 82, 31, 'H', 2.0);
    s.fillRect(14, 30, 3, 20, 'L');
    // Subtle dark base rim for grounded weight
    s.drawLine(25, 68, 57, 68, 'D', 2.0);

    // Subtle crisp cream inner camera emblem bevel (classic Zoom white-glyph echo!)
    // Inner light sapphire screen recess with gleaming cream lens dot
    s.fillRoundRect(20, 34, 33, 28, 7, (x, y) => {
      const lit = (-(x - 20) * 0.35 - (y - 34) * 0.65) / 40 + 0.65;
      return dither(x, y, lit, ['D', 'M', 'B']);
    });
    // Minimal gleaming lens reflection in warm-cream (classic video-camera read!)
    s.fillCircle(36.5, 48, 8.2, 'N');
    s.fillCircle(36.5, 48, 6.4, (x, y) => dither(x, y, (-(x - 32) - (y - 43)) / 14 + 0.55, ['D', 'B', 'L', 'H']));
    s.fillCircle(36.5, 48, 2.8, 'N');
    s.fillRect(32, 43, 3, 2, 'W');
    // Tiny cream record tally LED on upper-left of camera deck
    s.fillCircle(24.5, 38.5, 1.8, 'W');
    // Crisp solid ice-cream front glass bar inside lens cone
    s.fillRect(79, 34, 2, 28, 'H');
    s.fillRect(79, 35, 2, 9, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 82, 34, 4);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 7. AIRTEL — Crimson Enamel Tile with Wave Swirl 'a' & 'airtel' Wordmark
   * ------------------------------------------------------------------------ */
  function buildAirtel() {
    const s = createSprite({
      D: '#780000', M: '#B30000', R: '#E40000', L: '#FF3636', H: '#FF9494',
      C: CREAM, W: CREAM_HI, S: CREAM_SH
    });

    drawTile(s, 11, 11, 74, 74, 16, (x, y) => {
      const lit = (-(x - 14) * 0.35 - (y - 12) * 0.65) / 76 + 0.85;
      return dither(x, y, lit, ['D', 'M', 'R', 'L']);
    }, 'H', 'D', 'H');

    // Authentic Airtel sculptural lowercase wave 'a' emblem (clean open swoosh + bowl)
    const redFill = (x, y) => {
      const lit = (-(x - 14) * 0.35 - (y - 12) * 0.65) / 76 + 0.85;
      return dither(x, y, lit, ['D', 'M', 'R', 'L']);
    };

    const drawWaveA = (ox, oy, ch, holeCh) => {
      // Unmistakable Airtel italic lowercase wave 'a':
      // Outer smooth organic body arching from top-left peak down the right cheek to rounded lower base
      const drawStroke = (pts, r0, r1) => {
        for (let i = 0; i <= 48; i++) {
          const t = i / 48;
          const seg = t * (pts.length - 1);
          const idx = Math.min(pts.length - 2, Math.floor(seg));
          const f = seg - idx;
          const px = pts[idx][0] + (pts[idx + 1][0] - pts[idx][0]) * f + ox;
          const py = pts[idx][1] + (pts[idx + 1][1] - pts[idx][1]) * f + oy;
          const rad = r0 + (r1 - r0) * Math.sin(t * Math.PI);
          s.fillCircle(px, py, rad, ch);
        }
      };
      // Top swoosh crest -> right vertical cheek -> bottom base curving left
      drawStroke([
        [36.5, 29.0],
        [43.0, 23.0],
        [52.5, 21.8],
        [59.5, 26.8],
        [61.2, 35.5],
        [59.5, 45.5],
        [55.5, 50.0]
      ], 2.8, 4.6);
      // Lower closed bowl curving from left base -> bottom -> right cheek
      drawStroke([
        [58.0, 34.0],
        [46.5, 34.5],
        [36.5, 39.0],
        [35.2, 46.2],
        [42.0, 50.5],
        [52.5, 48.8],
        [59.5, 43.0]
      ], 3.0, 3.8);
      // Fill lower-left swoosh lip and crisp diagonal right heel
      s.fillCircle(58.0 + ox, 47.0 + oy, 3.8, ch);
      s.fillCircle(36.0 + ox, 29.5 + oy, 2.8, ch);
      // Carve clean iconic diagonal oval inner counter (makes it unmistakably 'a'!)
      if (holeCh) {
        s.fillEllipse(47.2 + ox, 41.8 + oy, 5.4, 3.6, holeCh);
        s.fillCircle(44.2 + ox, 42.6 + oy, 2.9, holeCh);
        s.fillCircle(50.2 + ox, 40.8 + oy, 2.9, holeCh);
        // Subtle crisp notch under upper left arch separating swoosh lip from bowl
        s.fillEllipse(44.5 + ox, 29.6 + oy, 6.2, 2.8, holeCh);
      }
    };

    drawWaveA(1.5, 2.0, 'D', null);
    drawWaveA(0, 0, (x, y) => y < 27 ? 'W' : y > 47 ? 'S' : 'C', redFill);

    // Draw clean exact 1px-grid 'airtel' with 2px strokes centered cleanly at x:23..72, y:58..70
    const drawAirtelText = (ox, oy, ch) => {
      const dx = ox + 3;
      // 'a' (x: 23..31)
      s.fillRect(21 + dx, 62 + oy, 6, 2, ch);
      s.fillRect(26 + dx, 63 + oy, 2, 7, ch);
      s.fillRect(21 + dx, 65 + oy, 6, 2, ch);
      s.fillRect(20 + dx, 66 + oy, 2, 3, ch);
      s.fillRect(21 + dx, 68 + oy, 7, 2, ch);
      // 'i' (x: 34..36)
      s.fillRect(31 + dx, 59 + oy, 2, 2, ch);
      s.fillRect(31 + dx, 62 + oy, 2, 8, ch);
      // 'r' (x: 39..45)
      s.fillRect(36 + dx, 62 + oy, 2, 8, ch);
      s.fillRect(38 + dx, 62 + oy, 4, 2, ch);
      s.fillRect(41 + dx, 63 + oy, 2, 2, ch);
      // 't' (x: 48..55)
      s.fillRect(47 + dx, 59 + oy, 2, 10, ch);
      s.fillRect(45 + dx, 62 + oy, 6, 2, ch);
      s.fillRect(48 + dx, 68 + oy, 3, 2, ch);
      // 'e' (x: 57..65)
      s.fillRect(55 + dx, 62 + oy, 6, 2, ch);
      s.fillRect(54 + dx, 63 + oy, 2, 6, ch);
      s.fillRect(60 + dx, 63 + oy, 2, 3, ch);
      s.fillRect(55 + dx, 65 + oy, 7, 2, ch);
      s.fillRect(55 + dx, 68 + oy, 6, 2, ch);
      // 'l' (x: 68..72)
      s.fillRect(65 + dx, 58 + oy, 2, 11, ch);
      s.fillRect(66 + dx, 68 + oy, 3, 2, ch);
    };
    drawAirtelText(1, 1, 'D');
    drawAirtelText(0, 0, (x, y) => y <= 60 ? 'W' : 'C');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 88, 34, 3.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 8. BOOKMYSHOW — Crimson Tile + Tilted Serrated Cream Cinema Stub with 'my'
   * ------------------------------------------------------------------------ */
  function buildBookMyShow() {
    const s = createSprite({
      D: '#700822', M: '#B31236', R: '#E11D48', L: '#FF4F75', H: '#FFA8BC',
      C: CREAM, W: CREAM_HI, S: CREAM_SH
    });

    drawTile(s, 11, 11, 74, 74, 16, (x, y) => {
      const lit = (-(x - 14) * 0.35 - (y - 12) * 0.65) / 76 + 0.85;
      return dither(x, y, lit, ['D', 'M', 'R', 'L']);
    }, 'H', 'D', 'H');

    // Helper: rotated ticket polygon around center (48, 49) by angle +16°
    const ang = 16 * Math.PI / 180;
    const cosA = Math.cos(ang), sinA = Math.sin(ang);
    const rot = (lx, ly) => [48 + lx * cosA - ly * sinA, 49 + lx * sinA + ly * cosA];

    const stubLocalPts = [
      [-26, -15], [-21, -20], [-14, -15], [-7, -20], [0, -15],
      [7, -20], [14, -15], [21, -20], [26, -15],
      [26, 17], [-26, 17]
    ];
    const stubPts = stubLocalPts.map(([x, y]) => rot(x, y));
    const stubPtsShadow = stubLocalPts.map(([x, y]) => {
      const p = rot(x, y);
      return [p[0] + 1.8, p[1] + 2.6];
    });

    // Ticket drop shadow
    s.fillPoly(stubPtsShadow, 'D');
    // Cream cinema stub body
    s.fillPoly(stubPts, (x, y) => {
      const lit = (-(x - 24) * 0.25 - (y - 28) * 0.75) / 48 + 0.86;
      return dither(x, y, lit, ['S', 'C', 'W']);
    });

    // Punch out iconic semicircular bottom ticket notch revealing crimson tile
    const notch = rot(0, 17.5);
    const redBack = (x, y) => {
      const lit = (-(x - 14) * 0.35 - (y - 12) * 0.65) / 76 + 0.85;
      return dither(x, y, lit, ['D', 'M', 'R', 'L']);
    };
    s.fillCircle(notch[0], notch[1], 7.4, redBack);

    // Bold horizontal crimson lowercase 'my' centered on the ticket face
    const MY_ROWS = [
      '####..####...#...#',
      '#...##...#...#...#',
      '#...##...#...#...#',
      '#...##...#...#...#',
      '#...##...#....####',
      '#...##...#.......#',
      '.............####.'
    ];
    stampPattern(s, MY_ROWS, 30, 41, 2, 2, (ch, rx, ry) => ry <= 1 ? 'L' : 'R');
    // Thicken rounded corners of m & y slightly for bold iconic BMS feel
    s.fillRect(30, 43, 2, 10, 'R');
    s.fillRect(64, 41, 2, 10, 'R');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 88, 34, 3.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 9. YATRA — Bold Crimson Travel Tile with Crisp Lowercase 'yatra' Wordmark
   * ------------------------------------------------------------------------ */
  function buildYatra() {
    const s = createSprite({
      D: '#7A0A12', M: '#B91220', R: '#EA2330', L: '#FF525D', H: '#FFA8AE',
      C: CREAM, W: CREAM_HI, S: CREAM_SH
    });

    drawTile(s, 11, 11, 74, 74, 16, (x, y) => {
      const lit = (-(x - 14) * 0.35 - (y - 12) * 0.65) / 76 + 0.85;
      return dither(x, y, lit, ['D', 'M', 'R', 'L']);
    }, 'H', 'D', 'H');

    // Crisp custom hand-drawn bold lowercase 'yatra' pixel wordmark (30×11 * 2 = 60×22 -> x:18..78, y:37..59)
    const YATRA_ROWS = [
      '..............#...............',
      '..............#...............',
      '#...#..####..###..#.##...####.',
      '#...#.#...#...#...##..#.#...#.',
      '#...#.....#...#...#.........#.',
      '.####..####...#...#......####.',
      '....#.#...#...#...#.....#...#.',
      '....#.#...#...#...#.....#...#.',
      '...#...####...##..#......####.',
      '.##...........................'
    ];

    stampPattern(s, YATRA_ROWS, 20, 40, 2, 2, 'D');
    stampPattern(s, YATRA_ROWS, 18, 38, 2, 2, (c, rx, ry) => ry <= 2 ? 'W' : ry >= 8 ? 'S' : 'C');

    // Subtle crisp hairline underline accent reflecting classic ticket/travel style
    s.fillRect(26, 62, 44, 2, 'H');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 88, 34, 3.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 10. URBAN COMPANY — Strictly Monochrome Matte Obsidian 'UC' Plaque
   * ------------------------------------------------------------------------ */
  function buildUrbanCompany() {
    const s = createSprite({
      D: '#0B0C0E', A: '#16171A', M: '#25272C', G: '#3C3F47', L: '#7D828C',
      S: '#C8CCD2', C: '#EFEFF2', W: '#FFFFFF'
    });

    // Matte obsidian monochrome rounded plaque (NO color!)
    drawTile(s, 11, 11, 74, 74, 16, (x, y) => {
      const lit = (-(x - 14) * 0.35 - (y - 12) * 0.65) / 76 + 0.78;
      return dither(x, y, lit, ['D', 'A', 'M']);
    }, 'L', 'D', 'S');

    // Bold sculpted geometric 'UC' monogram (faithful to urban_company.webp)
    const drawUC = (ox, oy, ch) => {
      // Bold U (x: 20..45, y: 31..65)
      s.fillRect(20 + ox, 31 + oy, 7, 22, ch);
      s.fillRect(38 + ox, 31 + oy, 7, 22, ch);
      s.fillCircle(32.5 + ox, 52.5 + oy, 12.5, ch);
      // Bold C (x: 50..76, y: 31..65)
      s.fillEllipse(63.5 + ox, 48.0 + oy, 13.0, 17.0, ch);
    };

    const bgPlate = (x, y) => {
      const lit = (-(x - 14) * 0.35 - (y - 12) * 0.65) / 76 + 0.78;
      return dither(x, y, lit, ['D', 'A', 'M']);
    };

    drawUC(1.5, 2.5, 'D');
    drawUC(0, 0, (x, y) => y < 35 ? 'W' : y > 60 ? 'S' : 'C');

    // Carve clean interior counter of U
    s.fillRect(27, 30, 11, 22, bgPlate);
    s.fillCircle(32.5, 52.5, 5.6, bgPlate);
    // Carve clean interior counter & right opening gap of C
    s.fillEllipse(63.5, 48.0, 6.2, 10.2, bgPlate);
    s.fillRect(67, 42, 12, 12, bgPlate);

    // Subtle crisp top-bar highlights on U & C
    s.fillRect(20, 31, 7, 2, 'W');
    s.fillRect(38, 31, 7, 2, 'W');
    s.fillRect(58, 31, 11, 2, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 88, 34, 3.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 11. SBI REWARDZ — Pearl Card with Royal-Blue Gift Box, Keyhole & 'rewardz'
   * ------------------------------------------------------------------------ */
  function buildSbiRewardz() {
    const s = createSprite({
      D: '#002E66', M: '#0056A3', B: '#0A70CC', L: '#29B2F2', H: '#9BE2FF',
      P: '#CBD8E8', Q: '#E6EEF7', C: '#F5F9FC', W: '#FFFFFF'
    });

    // Clean pearl-frosted rounded plaque with soft sky-blue bevel
    drawTile(s, 11, 11, 74, 74, 16, (x, y) => {
      const lit = (-(x - 16) * 0.35 - (y - 12) * 0.65) / 76 + 0.85;
      return dither(x, y, lit, ['Q', 'C', 'W']);
    }, 'L', 'P', 'W');

    // Subtle shadow underneath gift box
    s.fillRoundRect(34, 37, 30, 21, 3, 'P');
    s.fillRoundRect(32, 30, 34, 8, 2.5, 'P');

    // Bow loops on top (bright cyan ribbon)
    s.drawArc(41.5, 25.0, 5.4, 35, 345, 'L', 3.0);
    s.drawArc(54.5, 25.0, 5.4, 195, 505, 'L', 3.0);
    s.fillRect(46, 26, 4, 4, 'B');
    s.fillRect(38, 20, 4, 2, 'H');
    s.fillRect(54, 20, 4, 2, 'H');

    // Gift-box royal-blue body
    s.fillRoundRect(33, 36, 30, 21, 3.5, (x, y) => {
      const lit = (-(x - 33) * 0.25 - (y - 36) * 0.75) / 28 + 0.82;
      return dither(x, y, lit, ['D', 'M', 'B']);
    });

    // Iconic SBI circular keyhole + vertical slot cutout centered on box
    s.fillCircle(48, 44.5, 3.5, 'W');
    s.fillRect(46.5, 45.5, 3, 12.0, 'W');

    // Bright cyan gift-box lid + darker vertical ribbon stripe across center
    s.fillRoundRect(30.5, 29, 35, 8, 2.8, (x, y) => y < 31 ? 'H' : 'L');
    s.fillRect(45.5, 29, 5, 8, 'M');

    // Crisp 1:1 integer-pixel royal-blue lowercase 'rewardz' wordmark (x:19..76, y:62..72)
    // Every glyph is cleanly separated so all 7 letters read effortlessly at 48px!
    const drawRewardz = (ch) => {
      const y = 65; // baseline top of x-height (x-height = 7px, bottom = 71)
      // 'r' (x: 19..24)
      s.fillRect(19, y, 2, 7, ch);
      s.fillRect(21, y, 3, 2, ch);
      // 'e' (x: 26..32)
      s.fillRect(27, y, 4, 2, ch);
      s.fillRect(26, y + 1, 2, 5, ch);
      s.fillRect(30, y + 1, 2, 2, ch);
      s.fillRect(27, y + 3, 5, 1, ch);
      s.fillRect(27, y + 5, 5, 2, ch);
      // 'w' (x: 34..42)
      s.fillRect(34, y, 2, 6, ch);
      s.fillRect(37, y + 2, 2, 4, ch);
      s.fillRect(40, y, 2, 6, ch);
      s.fillRect(35, y + 5, 6, 2, ch);
      // 'a' (x: 44..50)
      s.fillRect(45, y, 4, 2, ch);
      s.fillRect(48, y + 1, 2, 6, ch);
      s.fillRect(45, y + 3, 4, 1, ch);
      s.fillRect(44, y + 4, 2, 2, ch);
      s.fillRect(45, y + 5, 5, 2, ch);
      // 'r' (x: 52..57)
      s.fillRect(52, y, 2, 7, ch);
      s.fillRect(54, y, 3, 2, ch);
      // 'd' (x: 59..66)
      s.fillRect(64, y - 3, 2, 10, ch);
      s.fillRect(60, y, 5, 2, ch);
      s.fillRect(59, y + 1, 2, 5, ch);
      s.fillRect(60, y + 5, 5, 2, ch);
      // 'z' (x: 68..74)
      s.fillRect(68, y, 6, 2, ch);
      s.fillRect(71, y + 2, 2, 1, ch);
      s.fillRect(70, y + 3, 2, 1, ch);
      s.fillRect(69, y + 4, 2, 1, ch);
      s.fillRect(68, y + 5, 6, 2, ch);
    };
    drawRewardz((x, y) => y >= 69 ? 'D' : 'M');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 88, 34, 3.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 12. SHELL ASIA — Frameless Iconic Red-Edged Golden-Yellow Scallop Pecten
   * ------------------------------------------------------------------------ */
  function buildShellAsia() {
    const s = createSprite({
      D: '#8C0E12', M: '#C4161A', R: '#DD1D21', L: '#FF4549',
      G: '#C77A00', A: '#F59E0B', Y: '#FBCE07', H: '#FFE966', W: CREAM_HI
    });

    const redShade = (x, y) => {
      const lit = (-(x - 16) * 0.25 - (y - 14) * 0.75) / 68 + 0.85;
      return dither(x, y, lit, ['D', 'M', 'R', 'L']);
    };
    const yellowShade = (x, y) => {
      const lit = (-(x - 22) * 0.25 - (y - 20) * 0.75) / 56 + 0.88;
      return dither(x, y, lit, ['G', 'A', 'Y', 'H']);
    };

    // Pass 1: Iconic scalloped crimson-red outer shell body (7 fanned lobes + flat base)
    const lobes = [
      [48, 30, 12.5],
      [35, 33, 11.8],
      [61, 33, 11.8],
      [25, 42, 11.2],
      [71, 42, 11.2],
      [23, 52, 9.8],
      [73, 52, 9.8]
    ];
    s.fillPoly([[15, 51], [32, 74], [36, 80], [60, 80], [64, 74], [81, 51]], redShade);
    lobes.forEach(([cx, cy, r]) => s.fillCircle(cx, cy, r, redShade));
    // Smooth connecting core fan
    s.fillEllipse(48, 49, 31, 20, redShade);

    // Pass 2: Golden-yellow sculpted inner pecten fan
    const innerLobes = [
      [48, 33, 9.0],
      [37, 36, 8.2],
      [59, 36, 8.2],
      [29, 44, 7.6],
      [67, 44, 7.6]
    ];
    s.fillPoly([[24, 51], [37, 70], [39, 73.5], [57, 73.5], [59, 70], [72, 51]], yellowShade);
    innerLobes.forEach(([cx, cy, r]) => s.fillCircle(cx, cy, r, yellowShade));
    s.fillEllipse(48, 50, 23, 15, yellowShade);

    // Pass 3: Iconic fanned bold crimson ribs radiating cleanly from hinge (48, 69)
    const ribTips = [
      [48, 25],
      [38, 27],
      [58, 27],
      [29, 34],
      [67, 34],
      [23, 45],
      [73, 45]
    ];
    ribTips.forEach(([tx, ty], i) => {
      const bx = 48 + (i === 0 ? 0 : (tx < 48 ? -3.2 : 3.2)) * (Math.abs(tx - 48) > 15 ? 1.5 : 0.8);
      s.drawLine(bx, 68, tx, ty, 'R', 3.4);
    });

    // Crisp bright yellow specular crest on upper crown scallops & hinge lip
    s.fillRect(44, 24, 8, 2, 'W');
    s.fillRect(34, 28, 6, 2, 'H');
    s.fillRect(56, 28, 6, 2, 'H');
    s.drawLine(40, 72.5, 56, 72.5, 'H', 2.0);

    // Dark crimson bevel line across bottom shell base
    s.drawLine(37, 79, 59, 79, 'D', 2.0);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 24, 3.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 13. LUZO — Luminous Sky-Blue → Periwinkle → Peach-Blush Card with 'LUZO'
   * ------------------------------------------------------------------------ */
  function buildLuzo() {
    const s = createSprite({
      B: '#3E97F0', S: '#68B0F5', V: '#8DA4EE', P: '#B7A9E6',
      R: '#D9B6CD', H: '#F2CEDA', C: CREAM, W: '#FFFFFF'
    });

    // Diagonal dreamy sky-blue -> periwinkle -> soft peach-blush gradient tile
    drawTile(s, 11, 11, 74, 74, 16, (x, y) => {
      const t = ((x - 12) * 0.42 + (y - 12) * 0.58) / 72;
      return dither(x, y, t, ['B', 'S', 'V', 'P', 'R', 'H']);
    }, 'W', 'V', 'W');

    // Top and bottom crisp horizontal hairline rules framing 'LUZO'
    s.fillRect(21, 35, 54, 2, 'W');
    s.fillRect(21, 60, 54, 2, 'W');
    // Subtle soft-violet 1px underline shadow beneath rules
    s.fillRect(21, 37, 54, 1, 'V');
    s.fillRect(21, 62, 54, 1, 'V');

    // Crisp uppercase geometric 'LUZO' centered inside (using PixelSpriteLib drawPixelText)
    s.drawPixelText('LUZO', 49, 43, 2, 'V', { font: '5x7', gap: 3 });
    s.drawPixelText('LUZO', 48, 42, 2, 'W', { font: '5x7', gap: 3 });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 88, 34, 3.5);
    return s.finalize();
  }

  /* --------------------------------------------------------------------------
   * 14. DISKWALA — Pearl Card with 'd', Green Interlocking Link, 'Sk' & 'wala'
   * ------------------------------------------------------------------------ */
  function buildDiskWala() {
    const s = createSprite({
      D: '#15803D', G: '#22C55E', L: '#4ADE80', H: '#BBF7D0',
      N: '#111216', A: '#272930', P: '#CBD5E1', Q: '#EDF2F7', W: '#FFFFFF'
    });

    // Clean pearl card with soft emerald-green outer bevel rim (matches diskwala.webp!)
    drawTile(s, 11, 11, 74, 74, 16, (x, y) => {
      const lit = (-(x - 16) * 0.35 - (y - 12) * 0.65) / 76 + 0.85;
      return dither(x, y, lit, ['Q', 'W']);
    }, 'L', 'P', 'W');

    // Bold charcoal lowercase 'd' (x: 18..31, y: 31..53) — clean integer pixels
    s.fillRect(27, 31, 4, 22, 'N');
    s.fillCircle(24.0, 46.0, 6.5, 'N');
    s.fillCircle(24.0, 46.0, 3.0, 'W');

    // Vibrant green interlocking double-link mark (tilted up-right, matches diskwala.webp!)
    // Outer rings
    s.fillCircle(37.5, 47.0, 5.5, 'D');
    s.fillCircle(37.5, 46.4, 5.2, 'G');
    s.fillCircle(45.5, 43.2, 5.5, 'D');
    s.fillCircle(45.5, 42.6, 5.2, 'L');
    // Hollow centers
    s.fillCircle(37.5, 46.4, 2.5, 'W');
    s.fillCircle(45.5, 42.6, 2.5, 'W');
    // Clean interlocking green bridge strokes
    s.drawLine(40.2, 43.8, 42.4, 46.0, 'G', 2.4);
    s.fillRect(42, 38, 5, 2, 'H');

    // Bold charcoal 'S' and 'k' (100% exact integer pixels! x: 54..78, y: 31..53)
    // 'S' (x: 54..65, y: 35..53)
    s.fillRect(55, 35, 9, 3, 'N');
    s.fillRect(54, 37, 3, 6, 'N');
    s.fillRect(55, 42, 9, 3, 'N');
    s.fillRect(62, 44, 3, 7, 'N');
    s.fillRect(54, 50, 10, 3, 'N');
    // 'k' (x: 68..78, y: 31..53)
    s.fillRect(68, 31, 3, 22, 'N');
    s.drawLine(71, 44, 77, 37, 'N', 3.0);
    s.drawLine(71, 43, 77, 52, 'N', 3.0);

    // Crisp bright-green lowercase 'wala' underneath (aligned cleanly beneath 'Sk', x:45..76, y:58..66)
    const drawWala = (ch) => {
      const y = 59; // height = 7px (y: 59..65)
      // 'w' (x: 45..53)
      s.fillRect(45, y, 2, 6, ch);
      s.fillRect(48, y + 2, 2, 4, ch);
      s.fillRect(51, y, 2, 6, ch);
      s.fillRect(46, y + 5, 6, 2, ch);
      // 'a' (x: 55..61)
      s.fillRect(56, y, 4, 2, ch);
      s.fillRect(59, y + 1, 2, 6, ch);
      s.fillRect(56, y + 3, 4, 1, ch);
      s.fillRect(55, y + 4, 2, 2, ch);
      s.fillRect(56, y + 5, 5, 2, ch);
      // 'l' (x: 64..66)
      s.fillRect(64, y - 3, 2, 10, ch);
      // 'a' (x: 69..75)
      s.fillRect(70, y, 4, 2, ch);
      s.fillRect(73, y + 1, 2, 6, ch);
      s.fillRect(70, y + 3, 4, 1, ch);
      s.fillRect(69, y + 4, 2, 2, ch);
      s.fillRect(70, y + 5, 5, 2, ch);
    };
    drawWala((x, y) => y <= 59 ? 'L' : y >= 64 ? 'D' : 'G');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 88, 34, 3.5);
    return s.finalize();
  }

  const SPECS = [
    { id: 'discord',       name: 'Discord',       build: buildDiscord },
    { id: 'linkedin',      name: 'LinkedIn',      build: buildLinkedIn },
    { id: 'reddit',        name: 'Reddit',        build: buildReddit },
    { id: 'telegram',      name: 'Telegram',      build: buildTelegram },
    { id: 'x_twitter',     name: 'X',             build: buildXTwitter },
    { id: 'zoom',          name: 'Zoom',          build: buildZoom },
    { id: 'airtel',        name: 'Airtel',        build: buildAirtel },
    { id: 'bookmyshow',    name: 'BookMyShow',    build: buildBookMyShow },
    { id: 'yatra',         name: 'Yatra',         build: buildYatra },
    { id: 'urban_company', name: 'Urban Company', build: buildUrbanCompany },
    { id: 'sbi_rewardz',   name: 'SBI Rewardz',   build: buildSbiRewardz },
    { id: 'shell_asia',    name: 'Shell Asia',    build: buildShellAsia },
    { id: 'luzo',          name: 'LUZO',          build: buildLuzo },
    { id: 'diskwala',      name: 'DiskWala',      build: buildDiskWala }
  ];

  root.PIXEL_CITY_DRAWER_SOCIAL_INDIA = SPECS.map((sp) =>
    Object.assign({ id: sp.id, name: sp.name, size: 96 }, sp.build())
  );
})(typeof window !== 'undefined' ? window : globalThis);
