/* ============================================================================
 * Obsidian Launcher — Theme #2: Nocturne 8-Bit
 * Page 1 — Money (15) & Shopping (17) Icon Pack (32 Bespoke 96×96 Sprites)
 * Uses window.PixelSpriteLib (pixel_city_sprite_lib.js).
 * Exposes window.PIXEL_CITY_P1_MONEY_SHOP.
 * ============================================================================ */
(function (root) {
  'use strict';

  const L = root.PixelSpriteLib;
  if (!L) throw new Error('Load pixel_city_sprite_lib.js before pixel_city_p1_money_shop.js');
  const { CREAM_HI, CREAM, CREAM_SH, BRASS_HI, BRASS, BRASS_SH, dither, createSprite } = L;

  /* ==========================================================================
   * MONEY (15)
   * ========================================================================== */

  /* 1. CRED — Sleek Matte Obsidian Shield with Silver Bevel & 3-Tier Concentric Spiral Mark */
  function buildCred() {
    const s = createSprite({
      D: '#0E1119', M: '#181D28', B: '#242B3A', L: '#3E485C',
      P: '#9BA6BC', S: '#CFD7E6', H: '#EEF2FA', W: '#FFFFFF'
    });
    // Sleek metallic silver-platinum outer bevel rim
    const rimShade = (x, y) => dither(x, y, (-(x - 16) * 0.35 - (y - 12) * 0.65) / 72 + 0.80, ['L', 'P', 'S', 'H']);
    s.fillPoly([[15, 13], [81, 13], [81, 56], [48, 84], [15, 56]], rimShade);
    s.drawLine(18, 13, 78, 13, 'H', 1.6);

    // Matte obsidian-charcoal shield interior
    const darkShade = (x, y) => dither(x, y, (-(x - 20) * 0.35 - (y - 18) * 0.65) / 62 + 0.72, ['D', 'M', 'B']);
    s.fillPoly([[19, 17], [77, 17], [77, 54], [48, 79], [19, 54]], darkShade);
    s.drawLine(21, 18, 75, 18, 'L', 1.4);

    // Iconic CRED 3-tier concentric spiral shield labyrinth
    const drawSpiral = (ox, oy, col, w) => {
      // Tier 1: Closed outer pointed shield outline
      const outer = [[25, 24], [71, 24], [71, 52], [48, 71], [25, 52], [25, 24]];
      for (let i = 0; i < outer.length - 1; i++) {
        s.drawLine(outer[i][0] + ox, outer[i][1] + oy, outer[i + 1][0] + ox, outer[i + 1][1] + oy, col, w);
      }
      // Tier 2: Middle nested open spiral (inset top-left gap -> right -> down -> V -> left up)
      const mid = [[34, 32], [62, 32], [62, 49], [48, 61], [34, 49], [34, 40]];
      for (let i = 0; i < mid.length - 1; i++) {
        s.drawLine(mid[i][0] + ox, mid[i][1] + oy, mid[i + 1][0] + ox, mid[i + 1][1] + oy, col, w);
      }
      // Tier 3: Inner spiral continuation -> down -> point -> short diagonal hook up-left
      const inner = [[34, 40], [54, 40], [54, 46], [48, 52], [43, 47]];
      for (let i = 0; i < inner.length - 1; i++) {
        s.drawLine(inner[i][0] + ox, inner[i][1] + oy, inner[i + 1][0] + ox, inner[i + 1][1] + oy, col, w);
      }
    };

    drawSpiral(1, 1.5, 'D', 3.8);
    drawSpiral(0, 0, (x, y) => (y < 33 ? 'W' : y > 55 ? 'S' : 'H'), 3.4);
    // Clean upper specular highlight cap across top two bars
    s.drawLine(25, 23, 71, 23, 'W', 1.2);
    s.drawLine(34, 31, 62, 31, 'W', 1.2);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 24, 4);
    return s.finalize();
  }

  /* 2. SIMPL — Teal-Mint Lightning Receipt / Check Card */
  function buildSimpl() {
    const s = createSprite({
      D: '#0E4242', M: '#187570', B: '#2AB5A8', L: '#6CE3D4', H: '#B5FAF0',
      C: CREAM, W: CREAM_HI, S: CREAM_SH, N: '#17223B', G: BRASS, Q: BRASS_HI
    });
    // Paper receipt silhouette with serrated zig-zag bottom
    const bodyPts = [
      [20, 12], [76, 12], [76, 78],
      [69, 72], [62, 79], [55, 72], [48, 79], [41, 72], [34, 79], [27, 72], [20, 78]
    ];
    s.fillPoly(bodyPts, (x, y) => {
      if (y < 36) return dither(x, y, (-(x - 20) * 0.3 - (y - 12) * 0.7) / 48 + 0.84, ['D', 'M', 'B', 'L']);
      return dither(x, y, (-(x - 20) * 0.25 - (y - 36) * 0.75) / 56 + 0.88, ['S', 'C', 'W']);
    });
    s.fillRect(22, 13, 52, 2, 'H');
    s.fillRect(20, 35, 56, 3, 'D');

    // Top teal emblem circle + lightning check
    s.fillCircle(34, 24, 6.5, 'W');
    s.fillCircle(34, 24, 4.5, 'M');
    s.drawLine(32, 24, 34, 26, 'W', 2);
    s.drawLine(34, 26, 37, 21, 'W', 2);
    s.drawPixelText('SIMPL', 57, 21, 1, 'W', { font: '3x5' });

    // Lightning bolt + check card motif on cream receipt
    s.fillRoundRect(27, 42, 42, 22, 4, (x, y) => dither(x, y, (-(x - 27) - (y - 42)) / 50 + 0.72, ['D', 'M', 'B']));
    s.fillPoly([[51, 44], [43, 54], [49, 54], [45, 62], [55, 52], [49, 52]], 'Q');
    s.drawLine(31, 53, 35, 57, 'H', 2.6);
    s.drawLine(35, 57, 41, 49, 'H', 2.6);
    s.fillRect(28, 67, 24, 2, 'S');
    s.fillRect(56, 67, 12, 2, 'B');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* 3. UPSTOX — Deep Violet Candlestick Chart / Upward Arrow Coin */
  function buildUpstox() {
    const s = createSprite({
      D: '#25104A', M: '#491D87', B: '#7538C7', L: '#A46EEB', H: '#D6BAFF',
      G: BRASS, Q: BRASS_HI, R: BRASS_SH,
      E: '#3CE08E', T: '#1A7D52', P: '#F26B7A', C: CREAM, W: CREAM_HI, N: '#12152B'
    });
    // Minted brass coin base with 3D rim
    s.fillCircle(48, 49, 34, 'R');
    s.fillCircle(48, 45, 34, (x, y) => dither(x, y, (-(x - 20) * 0.35 - (y - 16) * 0.65) / 68 + 0.85, ['R', 'G', 'Q']));
    // Deep violet face
    s.fillCircle(48, 45, 29, (x, y) => dither(x, y, (-(x - 24) * 0.35 - (y - 20) * 0.65) / 58 + 0.78, ['D', 'M', 'B', 'L']));
    s.drawArc(48, 45, 26, 200, 260, 'H', 2);

    // Inset dark twilight chart screen
    s.fillCircle(48, 45, 22, 'N');
    // Subtle grid lines
    s.fillRect(30, 40, 36, 1, 'D');
    s.fillRect(30, 50, 36, 1, 'D');

    // 3 Candlestick bars
    s.drawLine(34, 43, 34, 58, 'P', 1.5);
    s.fillRect(32, 46, 5, 9, 'P');
    s.drawLine(44, 36, 44, 55, 'E', 1.5);
    s.fillRect(42, 40, 5, 11, 'E');
    s.drawLine(54, 31, 54, 51, 'E', 1.5);
    s.fillRect(52, 34, 5, 12, 'E');

    // Bold upward cream/gold arrow breaking right
    s.drawLine(33, 56, 62, 32, 'Q', 3.4);
    s.fillPoly([[66, 28], [54, 30], [62, 39]], 'W');
    s.fillCircle(63, 31, 2, 'Q');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* 4. STABLE MONEY — Charcoal/Gold Brass Vault Coin with Percentage & Bars */
  function buildStableMoney() {
    const s = createSprite({
      D: '#131624', M: '#23283D', B: '#39415E', L: '#606B91',
      G: BRASS, Q: BRASS_HI, R: BRASS_SH, Y: '#FFE9A3',
      W: CREAM_HI, C: CREAM, S: CREAM_SH
    });
    // Heavy octagonal vault dial / brass rimmed coin
    s.fillCircle(48, 49, 34, 'R');
    s.fillCircle(48, 45, 34, (x, y) => dither(x, y, (-(x - 18) * 0.3 - (y - 14) * 0.7) / 68 + 0.88, ['R', 'G', 'Q', 'Y']));
    // Vault notch ticks around bezel
    for (let deg = 0; deg < 360; deg += 45) {
      const a = (deg * Math.PI) / 180;
      s.fillCircle(48 + Math.cos(a) * 30.5, 45 + Math.sin(a) * 30.5, 2, 'D');
    }
    // Charcoal vault inner face
    s.fillCircle(48, 45, 26, (x, y) => dither(x, y, (-(x - 26) * 0.35 - (y - 22) * 0.65) / 52 + 0.72, ['D', 'M', 'B', 'L']));
    s.drawArc(48, 45, 24, 195, 265, 'Q', 1.6);

    // Ascending golden stability bars on left
    s.fillRect(30, 50, 5, 9, 'G'); s.fillRect(30, 50, 5, 2, 'Y');
    s.fillRect(37, 44, 5, 15, 'G'); s.fillRect(37, 44, 5, 2, 'Y');
    s.fillRect(44, 37, 5, 22, 'Q'); s.fillRect(44, 37, 5, 2, 'W');

    // Bold golden percentage emblem on right
    s.fillCircle(55, 36, 3.6, 'Y'); s.fillCircle(55, 36, 1.4, 'D');
    s.drawLine(53, 55, 65, 35, 'Q', 2.8);
    s.fillCircle(63, 53, 3.6, 'G'); s.fillCircle(63, 53, 1.4, 'D');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* 5. AXIS MOBILE — Burgundy-Maroon Geometric A Triangle Plaque */
  function buildAxisMobile() {
    const s = createSprite({
      D: '#4A0B23', M: '#87133E', B: '#B82159', L: '#E05184', H: '#F79BBA',
      G: BRASS, Q: BRASS_HI, R: BRASS_SH, W: CREAM_HI, C: CREAM, S: CREAM_SH
    });
    // 3D beveled architectural triangle monolith
    s.fillPoly([[48, 12], [85, 76], [79, 82], [17, 82], [11, 76]], 'D');
    s.fillPoly([[48, 12], [85, 76], [11, 76]], (x, y) => {
      const lit = (-(x - 16) * 0.35 - (y - 16) * 0.65) / 68 + 0.85;
      return dither(x, y, lit, ['D', 'M', 'B', 'L']);
    });
    // Crisp specular left slope
    s.drawLine(48, 14, 14, 73, 'H', 2);
    // Brass corner rivets
    s.fillCircle(48, 18, 2.2, 'Q');
    s.fillCircle(19, 72, 2.2, 'G');
    s.fillCircle(77, 72, 2.2, 'G');

    // Iconic geometric Axis A ribbon cutout
    s.fillPoly([[48, 28], [67, 66], [56, 66], [48, 48], [40, 66], [29, 66]], 'W');
    s.fillPoly([[48, 28], [67, 66], [59, 66], [48, 42]], 'C');
    // Inner negative burgundy triangle + bottom ribbon leg
    s.fillPoly([[48, 48], [55, 66], [41, 66]], 'M');
    s.fillPoly([[38, 56], [58, 56], [62, 63], [34, 63]], 'S');
    s.fillPoly([[38, 56], [58, 56], [60, 60], [36, 60]], 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 34, 4);
    return s.finalize();
  }

  /* 6. YONO SBI — Deep Sapphire-Blue Bank Vault / Keyhole Medallion */
  function buildYonoSbi() {
    const s = createSprite({
      D: '#0E1F54', M: '#1A3BA3', B: '#2B62DB', L: '#5EA0F7', H: '#A8D4FF',
      T: '#15A8E6', Z: '#5EE0FF',
      G: BRASS, Q: BRASS_HI, R: BRASS_SH, W: CREAM_HI, C: CREAM
    });
    // Heavy sapphire circular bank vault with 4 outer locking lugs
    [[23, 21], [73, 21], [23, 69], [73, 69]].forEach(([lx, ly]) => {
      s.fillCircle(lx, ly, 7, 'R');
      s.fillCircle(lx, ly - 1, 6, 'G');
      s.fillCircle(lx - 1, ly - 2, 2.5, 'Q');
    });
    s.fillCircle(48, 48, 33, 'D');
    s.fillCircle(48, 45, 33, (x, y) => dither(x, y, (-(x - 18) * 0.35 - (y - 14) * 0.65) / 68 + 0.85, ['D', 'M', 'B', 'L']));
    s.fillCircle(48, 45, 27, 'D');
    s.fillCircle(48, 45, 25, (x, y) => dither(x, y, (-(x - 24) * 0.35 - (y - 22) * 0.65) / 52 + 0.78, ['M', 'B', 'T']));
    s.drawArc(48, 45, 23, 195, 260, 'H', 2);

    // Classic SBI cyan/cream keyhole circle + slot
    s.fillCircle(48, 41, 13.5, 'Z');
    s.fillCircle(48, 41, 11.5, 'W');
    s.fillCircle(48, 41, 5.2, 'M');
    s.fillRect(45.5, 45, 5, 21, 'D');
    s.fillRect(45.5, 45, 5, 19, 'M');
    s.drawPixelText('YONO', 48, 72, 1, 'Q', { font: '3x5' });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* 7. HSBC INDIA — Cream Banner + Red Bowtie Hourglass Hexagon */
  function buildHsbcIndia() {
    const s = createSprite({
      D: '#6E0F1A', M: '#B31828', R: '#E32B3B', L: '#F56E78', H: '#FFB5B8',
      C: CREAM, W: CREAM_HI, S: CREAM_SH,
      G: BRASS, Q: BRASS_HI, B: BRASS_SH, N: '#171C30'
    });
    // Notched cream parchment bank plaque with brass rivets
    s.fillPoly([[11, 27], [85, 27], [85, 69], [11, 69]], 'S');
    s.fillPoly([[11, 25], [85, 25], [85, 66], [11, 66]], (x, y) => dither(x, y, (-(x - 12) * 0.25 - (y - 25) * 0.75) / 56 + 0.88, ['S', 'C', 'W']));
    s.fillRect(14, 27, 68, 2, 'W');
    [[16, 30], [80, 30], [16, 61], [80, 61]].forEach(([rx, ry]) => {
      s.fillCircle(rx, ry, 2.2, 'B');
      s.fillCircle(rx - 0.5, ry - 0.5, 1.5, 'Q');
    });

    // Iconic HSBC crimson bowtie-hexagon emblem (centered at 48, 45)
    const redShade = (x, y) => dither(x, y, (-(x - 24) * 0.35 - (y - 28) * 0.65) / 48 + 0.82, ['D', 'M', 'R', 'L']);
    // Left outward triangle
    s.fillPoly([[20, 45], [34, 31], [34, 59]], redShade);
    // Right outward triangle
    s.fillPoly([[76, 45], [62, 31], [62, 59]], redShade);
    // Top inward triangle
    s.fillPoly([[34, 31], [62, 31], [48, 45]], redShade);
    // Bottom inward triangle
    s.fillPoly([[34, 59], [62, 59], [48, 45]], redShade);
    // Crisp white hourglass center diamond & highlight
    s.drawLine(34, 32, 61, 32, 'H', 1.5);
    s.fillPoly([[48, 39], [54, 45], [48, 51], [42, 45]], 'W');
    s.drawPixelText('HSBC', 48, 72, 1, 'Q', { font: '3x5' });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 36, 4);
    return s.finalize();
  }

  /* 8. IDFC FIRST — Crimson-Maroon Shield / Emblem with Cream Horizontal Bars */
  function buildIdfcFirst() {
    const s = createSprite({
      D: '#4A0B17', M: '#85162B', B: '#B5243D', L: '#E0556C', H: '#FFA3B0',
      G: BRASS, Q: BRASS_HI, R: BRASS_SH, W: CREAM_HI, C: CREAM, S: CREAM_SH
    });
    // Stepped chamfered heraldic bank badge
    s.fillRoundRect(16, 15, 64, 66, 10, 'D');
    s.fillRoundRect(16, 13, 64, 64, 10, (x, y) => dither(x, y, (-(x - 16) * 0.35 - (y - 13) * 0.65) / 68 + 0.85, ['D', 'M', 'B', 'L']));
    // Brass crown tab & corner trim
    s.fillRoundRect(34, 10, 28, 7, 2, 'Q');
    s.fillRect(36, 11, 24, 2, 'W');
    s.fillRoundRect(22, 19, 52, 52, 6, 'D');
    s.fillRoundRect(24, 21, 48, 48, 5, (x, y) => dither(x, y, (-(x - 24) * 0.3 - (y - 21) * 0.7) / 52 + 0.75, ['D', 'M', 'B']));
    s.drawLine(25, 22, 70, 22, 'H', 1.5);

    // Signature IDFC FIRST staggered cream horizontal bars
    s.fillRect(29, 28, 38, 6, 'W');
    s.fillRect(29, 38, 28, 6, 'C');
    s.fillRect(29, 48, 20, 6, 'W');
    s.fillRect(29, 58, 12, 6, 'Q');
    // Subtle gold ledger accents on right of shorter bars
    s.fillRect(60, 39, 7, 4, 'G');
    s.fillRect(52, 49, 15, 4, 'G');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 30, 4);
    return s.finalize();
  }

  /* 9. IMOBILE PAY — Warm Saffron-Orange Coin Pouch / Card with Blue Corner */
  function buildImobilePay() {
    const s = createSprite({
      D: '#702409', M: '#BA4112', B: '#EB6824', L: '#FA9C4B', H: '#FFD494',
      N: '#10245C', A: '#1E46A8', Z: '#4D82EB',
      G: BRASS, Q: BRASS_HI, W: CREAM_HI, C: CREAM
    });
    // Brass-cinched coin pouch silhouette
    s.fillPoly([[32, 14], [64, 14], [58, 27], [38, 27]], (x, y) => dither(x, y, (-(x - 32) - (y - 14)) / 30 + 0.75, ['D', 'M', 'B', 'L']));
    s.fillRoundRect(34, 24, 28, 6, 3, 'Q');
    s.fillCircle(48, 27, 3, 'W');

    // Plump saffron-orange pouch body
    s.fillEllipse(48, 55, 32, 26, (x, y) => dither(x, y, (-(x - 18) * 0.35 - (y - 30) * 0.65) / 56 + 0.85, ['D', 'M', 'B', 'L']));
    s.drawArc(48, 55, 24, 195, 250, 'H', 2);

    // Signature ICICI cobalt-blue corner sash on lower-right
    s.fillPoly([[49, 79], [79, 49], [77, 67], [63, 79]], (x, y) => dither(x, y, (-(x - 49) - (y - 49)) / 35 + 0.65, ['N', 'A', 'Z']));

    // Crisp cream lower-case "i" emblem on pouch front
    s.fillCircle(45, 39, 4.2, 'D');
    s.fillCircle(44, 38, 4.0, 'W');
    s.fillRoundRect(41, 47, 8, 20, 3, 'D');
    s.fillRoundRect(40, 46, 8, 20, 3, 'C');
    s.fillRect(41, 47, 6, 3, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* 10. SBI CARD — Sky-Blue Rounded Credit Card with Chip & Keyhole Dot */
  function buildSbiCard() {
    const s = createSprite({
      D: '#0B3E70', M: '#126AB5', B: '#239EE8', L: '#6BCCFA', H: '#BAF0FF',
      G: BRASS, Q: BRASS_HI, R: BRASS_SH,
      W: CREAM_HI, C: CREAM, N: '#121933'
    });
    // Physical landscape credit card with 3D lower bevel
    s.fillRoundRect(10, 26, 76, 49, 8, 'D');
    s.fillRoundRect(10, 23, 76, 48, 8, (x, y) => dither(x, y, (-(x - 10) * 0.35 - (y - 23) * 0.65) / 76 + 0.85, ['D', 'M', 'B', 'L']));
    s.fillRect(14, 24, 68, 2, 'H');

    // Subtle dark magnetic stripe / header bar
    s.fillRect(11, 31, 74, 6, 'D');
    // Brass EMV chip on left
    s.fillRoundRect(19, 43, 15, 12, 2.5, 'R');
    s.fillRoundRect(19, 42, 15, 11, 2.5, (x, y) => dither(x, y, (-(x - 19) - (y - 42)) / 22 + 0.72, ['G', 'Q', 'W']));
    s.fillRect(24, 42, 1, 11, 'R');
    s.fillRect(19, 47, 15, 1, 'R');

    // Iconic SBI keyhole medallion on right
    s.fillCircle(63, 51, 12, 'D');
    s.fillCircle(62, 50, 12, 'W');
    s.fillCircle(62, 50, 4.2, 'M');
    s.fillRect(60, 53, 4, 9, 'M');

    // Card embossed number dots
    for (let cx = 20; cx <= 42; cx += 6) s.fillRect(cx, 62, 4, 2.5, 'H');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 36, 4);
    return s.finalize();
  }

  /* 11. BOBCARD — Tangerine-Orange Credit Card with Brass Chip & White B */
  function buildBobcard() {
    const s = createSprite({
      D: '#7D2607', M: '#C94814', B: '#F26A24', L: '#FA9D55', H: '#FFD4A6',
      G: BRASS, Q: BRASS_HI, R: BRASS_SH, W: CREAM_HI, C: CREAM
    });
    // Physical landscape credit card with 3D bevel
    s.fillRoundRect(10, 26, 76, 49, 8, 'D');
    s.fillRoundRect(10, 23, 76, 48, 8, (x, y) => dither(x, y, (-(x - 10) * 0.35 - (y - 23) * 0.65) / 76 + 0.85, ['D', 'M', 'B', 'L']));
    s.fillRect(14, 24, 68, 2, 'H');
    // Subtle dark wave band across card
    s.fillRect(11, 31, 74, 5, 'M');

    // Brass EMV chip on left
    s.fillRoundRect(18, 43, 14, 11, 2.5, 'R');
    s.fillRoundRect(18, 42, 14, 10, 2.5, (x, y) => dither(x, y, (-(x - 18) - (y - 42)) / 20 + 0.72, ['G', 'Q', 'W']));
    s.fillRect(23, 42, 1, 10, 'R');
    s.fillRect(18, 46, 14, 1, 'R');

    // Bold Baroda Sun-arc + white 'B' monogram on right
    s.drawArc(61, 49, 13, 130, 310, 'Q', 2.4);
    s.drawPixelText('B', 62, 41, 3, 'D', { font: '5x7' });
    s.drawPixelText('B', 61, 40, 3, 'W', { font: '5x7' });
    s.fillRect(19, 62, 24, 2.5, 'H');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 36, 4);
    return s.finalize();
  }

  /* 12. SLICE — Vivid Plum-Violet Jagged Slash / Lightning Card */
  function buildSlice() {
    const s = createSprite({
      D: '#31095C', M: '#5F17A6', B: '#8E3CE3', L: '#BD7CFA', H: '#E4C4FF',
      T: '#5CF2C7', W: CREAM_HI, C: CREAM, G: BRASS, Q: BRASS_HI
    });
    // Left half of sliced plum card (tilted upper-left)
    s.fillPoly([[13, 21], [67, 21], [35, 67], [13, 67]], (x, y) => dither(x, y, (-(x - 13) * 0.35 - (y - 21) * 0.65) / 64 + 0.85, ['D', 'M', 'B', 'L']));
    s.fillRect(15, 22, 48, 2, 'H');

    // Right half of sliced card (shifted slightly down-right for dramatic split!)
    s.fillPoly([[79, 25], [83, 25], [83, 73], [45, 73]], (x, y) => dither(x, y, (-(x - 45) * 0.35 - (y - 25) * 0.65) / 48 + 0.82, ['D', 'M', 'B', 'L']));
    // Diagonal electric mint-cream lightning slash between halves
    s.drawLine(72, 16, 34, 78, 'W', 4.5);
    s.drawLine(74, 16, 36, 78, 'T', 2.2);

    // Bold cream 'S' badge on upper-left card face
    s.drawPixelText('S', 32, 34, 3, 'D', { font: '5x7' });
    s.drawPixelText('S', 31, 33, 3, 'W', { font: '5x7' });
    s.fillCircle(72, 62, 3.2, 'Q');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 34, 4);
    return s.finalize();
  }

  /* 13. PHONEPE — Royal Indigo-Purple Circular Coin with Crisp Hindi 'पे' Emblem */
  function buildPhonePe() {
    const s = createSprite({
      D: '#250D54', M: '#4C1B99', B: '#7335D1', L: '#A26BF5', H: '#D6B8FF',
      G: BRASS, Q: BRASS_HI, R: BRASS_SH, W: CREAM_HI, C: CREAM
    });
    // 3D royal purple coin with subtle brass milled outer collar
    s.fillCircle(48, 49, 34, 'R');
    s.fillCircle(48, 45, 34, 'G');
    s.fillCircle(48, 45, 31, (x, y) => dither(x, y, (-(x - 18) * 0.35 - (y - 14) * 0.65) / 62 + 0.86, ['D', 'M', 'B', 'L']));
    s.drawArc(48, 45, 28, 195, 260, 'H', 2);

    // Crisp Devanagari 'पे' (Pe) glyph in warm moonlit cream
    const drawPe = (ox, oy, ch) => {
      // Top Shirorekha crossbar
      s.fillRect(30 + ox, 31 + oy, 36, 5, ch);
      // Right vertical stem
      s.fillRect(53 + ox, 34 + oy, 6, 30, ch);
      // Left curved cup of 'प'
      s.fillRect(35 + ox, 34 + oy, 5, 13, ch);
      s.drawArc(45 + ox, 45 + oy, 9, 10, 175, ch, 5);
      // Diagonal 'े' matra flag top-right
      s.drawLine(55 + ox, 31 + oy, 45 + ox, 21 + oy, ch, 4.5);
      s.fillCircle(44 + ox, 21 + oy, 2.8, ch);
    };
    drawPe(1.5, 2, 'D');
    drawPe(0, 0, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* 14. GPAY — Deep Obsidian-Navy Beveled Card with Interlocking 4-Color GPay Ribbon */
  function buildGpay() {
    const s = createSprite({
      D: '#10162B', N: '#1A2342', M: '#2B3A66',
      R: '#E04438', r: '#FF7D73', Y: '#F2B830', y: '#FFE078',
      E: '#2CA85C', e: '#6EE096', A: '#3578E5', a: '#7AB2FF',
      G: BRASS, Q: BRASS_HI
    });
    // Deep obsidian-navy beveled wallet/card tile + subtle brass top trim
    s.fillRoundRect(12, 21, 72, 56, 10, 'D');
    s.fillRoundRect(12, 18, 72, 55, 10, (x, y) => dither(x, y, (-(x - 12) * 0.3 - (y - 18) * 0.7) / 68 + 0.76, ['D', 'N', 'M']));
    s.fillRect(19, 22, 58, 2, 'G');
    s.fillCircle(20, 23, 1.5, 'Q');
    s.fillCircle(76, 23, 1.5, 'Q');

    // Bold 4-color interlocking GPay ribbon (green top arch, red right hook, yellow J-hook, blue pill left)
    // Green upper-middle arched ribbon
    s.drawLine(37, 45, 49, 32, 'E', 13);
    s.drawLine(49, 32, 60, 38, 'E', 11);
    s.drawLine(43, 38, 51, 30, 'e', 2.5);

    // Red right-side curved ribbon
    s.drawLine(60, 38, 66, 46, 'R', 11);
    s.drawLine(66, 46, 57, 56, 'R', 11);
    s.drawLine(59, 37, 66, 44, 'r', 2.5);

    // Yellow J-hook ribbon sweeping under blue -> up right side
    s.drawLine(36, 55, 45, 61, 'D', 13);
    s.drawLine(45, 61, 58, 44, 'D', 13);
    s.drawLine(36, 55, 45, 60, 'Y', 10);
    s.drawLine(45, 60, 58, 43, 'Y', 10);
    s.drawLine(46, 58, 57, 44, 'y', 2.5);

    // Blue left-side smooth tilted pill capsule
    s.drawLine(29, 50, 39, 37, 'D', 16);
    s.drawLine(29, 50, 39, 37, 'A', 13);
    s.fillCircle(32, 53, 6.2, 'A');
    s.drawLine(27, 47, 36, 36, 'a', 2.8);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 35, 4);
    return s.finalize();
  }

  /* 15. HUBBLE — Warm Pearl-Ivory Beveled Medallion with Angled Dark Capsule Bar & Separate Dot */
  function buildHubble() {
    const s = createSprite({
      D: '#0E1326', M: '#1E284A', B: '#445894',
      C: CREAM, W: CREAM_HI, S: CREAM_SH
    });
    // Thick beveled pearl-ivory rounded medallion
    s.fillRoundRect(15, 18, 66, 62, 18, 'S');
    s.fillRoundRect(15, 15, 66, 60, 18, (x, y) => dither(x, y, (-(x - 15) * 0.35 - (y - 15) * 0.65) / 68 + 0.88, ['S', 'C', 'W']));
    s.drawArc(33, 33, 15, 185, 265, 'W', 2);

    // Hubble angled dark obsidian teardrop/capsule bar (top-center-right -> bottom-left)
    const steps = 36;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const px = 52 - t * 17;
      const py = 27 + t * 31;
      const r = 5.4 + t * 4.2;
      s.fillCircle(px, py, r, 'D');
    }
    // Subtle moonlit edge highlight along upper-left flank of capsule
    s.drawLine(48, 25, 32, 51, 'B', 1.8);

    // Separate dark obsidian circular dot on lower-right
    s.fillCircle(61, 56, 9.2, 'D');
    s.fillCircle(58.5, 53.5, 2.4, 'B');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* ==========================================================================
   * SHOPPING (17)
   * ========================================================================== */

  /* 16. AMAZON — Kraft-Amber Cardboard Parcel Box with Classic Curved Smile Arrow */
  function buildAmazon() {
    const s = createSprite({
      D: '#543218', M: '#8C592E', B: '#BD8248', L: '#E0AC6E', H: '#F7D29E',
      T: '#F0E4C8', W: CREAM_HI, N: '#12182E', O: '#F59A23', Q: BRASS_HI
    });
    // 3D kraft cardboard box silhouette with folded side flaps
    s.fillRoundRect(13, 21, 70, 56, 7, 'D');
    s.fillRoundRect(13, 18, 70, 54, 7, (x, y) => {
      if (y < 30) return dither(x, y, (-(x - 13) * 0.25 - (y - 18) * 0.75) / 50 + 0.90, ['B', 'L', 'H']);
      return dither(x, y, (-(x - 13) * 0.35 - (y - 30) * 0.65) / 64 + 0.80, ['D', 'M', 'B', 'L']);
    });
    // Box flap seam + center packing tape strip
    s.fillRect(14, 30, 68, 2, 'D');
    s.fillRect(41, 18, 14, 21, 'T');
    s.fillRect(41, 18, 14, 3, 'W');
    s.fillPoly([[41, 39], [45, 36], [48, 39], [51, 36], [55, 39]], 'D');

    // Classic dark smile arrow + glowing amber highlight
    s.drawArc(48, 42, 22, 28, 152, 'N', 4.4);
    s.drawArc(48, 43, 22, 32, 148, 'O', 2.0);
    // Arrowhead swoop on right
    s.fillPoly([[63, 48], [73, 49], [71, 61], [67, 56], [64, 52]], 'N');
    s.fillPoly([[65, 50], [71, 51], [70, 58]], 'O');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 34, 4);
    return s.finalize();
  }

  /* 17. FLIPKART — Golden-Yellow Shopping Cart / Tag with Cobalt F Wing */
  function buildFlipkart() {
    const s = createSprite({
      D: '#7A520B', M: '#BA8514', B: '#E8B828', L: '#FAE064', H: '#FFF4AD',
      A: '#163D9E', Z: '#2B6CF0', S: '#6EB0FF', W: CREAM_HI, C: CREAM
    });
    // Golden shopping tag / bag silhouette with arched handle
    s.drawArc(48, 23, 12, 180, 360, 'D', 4);
    s.drawArc(48, 23, 12, 180, 360, 'L', 2);
    s.fillPoly([[17, 25], [79, 25], [82, 76], [14, 76]], 'D');
    s.fillPoly([[17, 23], [79, 23], [82, 73], [14, 73]], (x, y) => dither(x, y, (-(x - 16) * 0.3 - (y - 23) * 0.7) / 68 + 0.88, ['M', 'B', 'L', 'H']));
    s.fillRect(19, 25, 58, 2, 'H');

    // Iconic cobalt-blue badge & winged F
    s.fillRoundRect(27, 32, 42, 34, 9, (x, y) => dither(x, y, (-(x - 27) - (y - 32)) / 48 + 0.78, ['A', 'Z', 'S']));
    // Speed wings on left of F
    s.fillRect(21, 41, 12, 3, 'L');
    s.fillRect(23, 47, 10, 3, 'H');
    // Bold cream winged F
    s.drawPixelText('F', 50, 38, 3, 'A', { font: '5x7' });
    s.drawPixelText('F', 49, 37, 3, 'W', { font: '5x7' });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 4);
    return s.finalize();
  }

  /* 18. IKEA — Sunny-Gold Oval Brass Plaque Inside Cobalt-Blue Frame with Crisp IKEA */
  function buildIkea() {
    const s = createSprite({
      D: '#0E2461', M: '#1842A6', B: '#2B64D9', L: '#6396F2',
      G: BRASS, Q: BRASS_HI, R: BRASS_SH, Y: '#FFE97D', W: CREAM_HI
    });
    // Wide cobalt storefront enamel signboard
    s.fillRoundRect(9, 23, 78, 52, 9, 'D');
    s.fillRoundRect(9, 20, 78, 51, 9, (x, y) => dither(x, y, (-(x - 9) * 0.35 - (y - 20) * 0.65) / 76 + 0.85, ['D', 'M', 'B', 'L']));
    // Corner screws
    [[14, 25], [82, 25], [14, 66], [82, 66]].forEach(([rx, ry]) => {
      s.fillCircle(rx, ry, 2, 'R');
      s.set(rx - 1, ry - 1, 'Q');
    });

    // Sunny-gold beveled oval plaque
    s.fillEllipse(48, 45, 33, 19, 'R');
    s.fillEllipse(48, 44, 32, 18, (x, y) => dither(x, y, (-(x - 16) * 0.25 - (y - 26) * 0.75) / 48 + 0.88, ['G', 'Q', 'Y']));
    // Crisp dark cobalt 'IKEA' wordmark
    s.drawPixelText('IKEA', 48, 37, 3, 'D', { font: '3x5', gap: 2 });
    s.drawPixelText('IKEA', 48, 36, 3, 'M', { font: '3x5', gap: 2 });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 37, 4);
    return s.finalize();
  }

  /* 19. MYNTRA — Ivory Boutique Tag with Coral/Amber/Magenta Ribbon M */
  function buildMyntra() {
    const s = createSprite({
      C: CREAM, W: CREAM_HI, S: CREAM_SH,
      G: BRASS, Q: BRASS_HI, R: BRASS_SH,
      P: '#D92B6B', O: '#F26B3A', Y: '#F5B536', M: '#A81856'
    });
    // Brass hang cord at top
    s.drawArc(48, 17, 7, 160, 380, 'R', 2.5);
    // Chamfered ivory boutique clothing tag
    s.fillPoly([[28, 18], [68, 18], [78, 30], [78, 78], [18, 78], [18, 30]], 'S');
    s.fillPoly([[28, 16], [68, 16], [78, 28], [78, 75], [18, 75], [18, 28]], (x, y) => dither(x, y, (-(x - 18) * 0.3 - (y - 16) * 0.7) / 68 + 0.88, ['S', 'C', 'W']));
    s.fillCircle(48, 24, 3.5, 'R');
    s.fillCircle(48, 24, 2, 'Q');

    // Iconic multi-ribbon Myntra 'M' petals
    s.fillPoly([[26, 63], [26, 40], [36, 36], [42, 54], [34, 63]], 'P');
    s.fillPoly([[35, 36], [44, 36], [49, 54], [42, 60]], 'O');
    s.fillPoly([[49, 54], [54, 36], [63, 36], [56, 60]], 'Y');
    s.fillPoly([[56, 54], [62, 36], [70, 40], [70, 63], [62, 63]], 'M');
    s.fillRect(28, 39, 6, 3, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 30, 4);
    return s.finalize();
  }

  /* 20. AJIO — Charcoal-Teal Sharp Folded Garment Tag with Crisp A */
  function buildAjio() {
    const s = createSprite({
      D: '#141926', M: '#232C40', B: '#374461', L: '#5D6E94',
      T: '#24B8A8', H: '#7EF5E6', G: BRASS, Q: BRASS_HI, W: CREAM_HI, C: CREAM
    });
    // Sharp angular folded garment tag
    s.fillPoly([[22, 16], [64, 16], [78, 32], [78, 78], [18, 78], [18, 24]], 'D');
    s.fillPoly([[22, 14], [64, 14], [78, 30], [78, 75], [18, 75], [18, 22]], (x, y) => dither(x, y, (-(x - 18) * 0.35 - (y - 14) * 0.65) / 68 + 0.78, ['D', 'M', 'B', 'L']));
    // Folded corner dog-ear in teal
    s.fillPoly([[64, 14], [78, 30], [64, 30]], 'T');
    s.drawLine(64, 15, 77, 29, 'H', 1.5);
    // Brass eyelet at top-left
    s.fillCircle(28, 24, 3.2, 'G');
    s.fillCircle(28, 24, 1.5, 'D');
    // Teal bottom selvedge strip
    s.fillRect(20, 68, 56, 4, 'T');

    // Crisp monument geometric 'A' + AJIO micro-tag
    s.drawPixelText('A', 48, 33, 4, 'D', { font: '5x7' });
    s.drawPixelText('A', 47, 32, 4, 'W', { font: '5x7' });
    s.fillRect(40, 48, 14, 3, 'H');
    s.drawPixelText('AJIO', 48, 62, 1, 'C', { font: '3x5' });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 30, 4);
    return s.finalize();
  }

  /* 21. H&M — Crimson Vintage Cloth Label with Crisp Cream H&M */
  function buildHm() {
    const s = createSprite({
      D: '#5C0E1B', M: '#99182C', B: '#CF253B', L: '#F0596A', H: '#FFA8B0',
      G: BRASS, Q: BRASS_HI, W: CREAM_HI, C: CREAM, S: CREAM_SH
    });
    // Wide stitched woven garment neck-label with folded side tabs
    s.fillRect(10, 29, 7, 39, 'D');
    s.fillRect(79, 29, 7, 39, 'D');
    s.fillRoundRect(15, 25, 66, 48, 5, 'D');
    s.fillRoundRect(15, 23, 66, 47, 5, (x, y) => dither(x, y, (-(x - 15) * 0.3 - (y - 23) * 0.7) / 66 + 0.85, ['D', 'M', 'B', 'L']));
    // Woven dashed gold stitching along top & bottom
    for (let sx = 19; sx <= 73; sx += 5) {
      s.fillRect(sx, 26, 3, 1.5, 'Q');
      s.fillRect(sx, 65, 3, 1.5, 'Q');
    }
    // Crisp bold cream 'H&M'
    s.drawPixelText('H&M', 49, 37, 3, 'D', { font: '5x7', gap: 2 });
    s.drawPixelText('H&M', 48, 36, 3, 'W', { font: '5x7', gap: 2 });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 36, 4);
    return s.finalize();
  }

  /* 22. ZARA — Tall Black-Slate Luxury Garment Tag with Cream Vertical Serifed Z */
  function buildZara() {
    const s = createSprite({
      D: '#0F1322', M: '#1B2238', B: '#2B3554', L: '#4D5C85',
      G: BRASS, Q: BRASS_HI, R: BRASS_SH, W: CREAM_HI, C: CREAM, S: CREAM_SH
    });
    // Brass hang loop
    s.drawArc(48, 13, 5.5, 160, 380, 'G', 2.2);
    // Tall slender luxury boutique tag
    s.fillRoundRect(26, 15, 44, 65, 4, 'D');
    s.fillRoundRect(26, 13, 44, 64, 4, (x, y) => dither(x, y, (-(x - 26) * 0.3 - (y - 13) * 0.7) / 64 + 0.75, ['D', 'M', 'B', 'L']));
    s.fillCircle(48, 20, 2.8, 'R');
    s.fillCircle(48, 20, 1.5, 'Q');
    // Hairline cream inner frame
    s.drawLine(30, 26, 66, 26, 'S', 1);
    s.drawLine(30, 72, 66, 72, 'S', 1);

    // Tall serifed cream 'Z'
    s.fillRect(34, 31, 28, 5, 'W');
    s.fillRect(34, 31, 3, 8, 'C'); // top-left serif
    s.drawLine(60, 33, 36, 60, 'W', 5.5);
    s.fillRect(34, 58, 28, 5, 'W');
    s.fillRect(59, 55, 3, 8, 'C'); // bottom-right serif
    s.drawPixelText('ZARA', 48, 66, 1, 'C', { font: '3x5' });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 22, 4);
    return s.finalize();
  }

  /* 23. LIFESTYLE — Cream Shopping Bag with Golden Coral Strip & Crisp LS */
  function buildLifestyle() {
    const s = createSprite({
      C: CREAM, W: CREAM_HI, S: CREAM_SH,
      O: '#E86343', R: '#B53824', Y: '#F7AF3E',
      D: '#141B33', M: '#253259', G: BRASS, Q: BRASS_HI
    });
    // Twin arched rope handles
    s.drawArc(38, 23, 8, 180, 360, 'R', 3.5);
    s.drawArc(38, 23, 8, 180, 360, 'Y', 1.8);
    s.drawArc(58, 23, 8, 180, 360, 'R', 3.5);
    s.drawArc(58, 23, 8, 180, 360, 'Y', 1.8);

    // Upright tapered paper shopping bag
    s.fillPoly([[20, 25], [76, 25], [80, 78], [16, 78]], 'S');
    s.fillPoly([[20, 23], [76, 23], [80, 75], [16, 75]], (x, y) => dither(x, y, (-(x - 18) * 0.3 - (y - 23) * 0.7) / 64 + 0.88, ['S', 'C', 'W']));
    // Side gusset fold shadow
    s.fillPoly([[67, 23], [76, 23], [80, 75], [69, 75]], 'S');
    // Golden-coral horizontal ribbon band
    s.fillRect(17, 57, 62, 11, (x, y) => dither(x, y, (-(x - 17) - (y - 57)) / 42 + 0.78, ['R', 'O', 'Y']));

    // Crisp dark indigo 'LS' monogram
    s.drawPixelText('LS', 46, 33, 3, 'D', { font: '5x7', gap: 2 });
    s.fillCircle(34, 29, 2, 'G');
    s.fillCircle(62, 29, 2, 'G');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 32, 4);
    return s.finalize();
  }

  /* 24. HOUSE OF RARE — Matte Espresso-Charcoal Crested Coat-Hanger / Wax Seal with Brass R */
  function buildHouseOfRare() {
    const s = createSprite({
      D: '#15121B', M: '#27222E', B: '#3D3547', L: '#5D526B',
      G: BRASS, Q: BRASS_HI, R: BRASS_SH, W: CREAM_HI, C: CREAM
    });
    // Brass coat-hanger hook + shoulders at top
    s.drawArc(48, 15, 5, 160, 40, 'Q', 2.6);
    s.drawLine(48, 20, 48, 25, 'G', 2.6);
    s.fillPoly([[15, 34], [48, 23], [81, 34], [77, 38], [48, 29], [19, 38]], 'R');
    s.fillPoly([[16, 33], [48, 22], [80, 33], [77, 36], [48, 27], [19, 36]], 'Q');

    // Matte espresso-charcoal wax seal / crested medallion suspended below
    s.fillCircle(48, 55, 25, 'R');
    s.fillCircle(48, 54, 23, (x, y) => dither(x, y, (-(x - 24) * 0.35 - (y - 31) * 0.65) / 48 + 0.78, ['D', 'M', 'B', 'L']));
    s.drawArc(48, 54, 20, 0, 359, 'G', 1.6);
    // Bold brass 'R' crest
    s.drawPixelText('R', 49, 44, 3, 'D', { font: '5x7' });
    s.drawPixelText('R', 48, 43, 3, 'Q', { font: '5x7' });
    s.fillRect(42, 43, 9, 2, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 26, 4);
    return s.finalize();
  }

  /* 25. UNIQLO — Bright Crimson Woven Japanese Patch with Crisp Cream UNI/QLO */
  function buildUniqlo() {
    const s = createSprite({
      D: '#700E1B', M: '#B81B2C', B: '#E62E3D', L: '#FA6B75', H: '#FFB3B8',
      W: CREAM_HI, C: CREAM, S: CREAM_SH, G: BRASS, Q: BRASS_HI
    });
    // Square woven crimson patch with subtle selvedge side notches
    s.fillRoundRect(16, 17, 64, 64, 6, 'D');
    s.fillRoundRect(16, 14, 64, 64, 6, (x, y) => dither(x, y, (-(x - 16) * 0.35 - (y - 14) * 0.65) / 64 + 0.85, ['D', 'M', 'B', 'L']));
    s.fillRect(19, 15, 58, 2, 'H');
    // Subtle woven stitch ticks along edges
    for (let i = 22; i <= 70; i += 8) {
      s.fillRect(i, 17, 4, 1.5, 'C');
      s.fillRect(i, 73, 4, 1.5, 'D');
    }

    // Stacked iconic UNI / QLO typography
    s.drawPixelText('UNI', 49, 27, 3, 'D', { font: '3x5', gap: 3 });
    s.drawPixelText('UNI', 48, 26, 3, 'W', { font: '3x5', gap: 3 });
    s.drawPixelText('QLO', 49, 49, 3, 'D', { font: '3x5', gap: 3 });
    s.drawPixelText('QLO', 48, 48, 3, 'W', { font: '3x5', gap: 3 });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 31, 4);
    return s.finalize();
  }

  /* 26. SNITCH — Charcoal-Indigo Denim Rivet Patch with Bold Cream S */
  function buildSnitch() {
    const s = createSprite({
      D: '#12182E', M: '#202B4D', B: '#314275', L: '#576EA8',
      G: BRASS, Q: BRASS_HI, R: BRASS_SH, W: CREAM_HI, C: CREAM
    });
    // Stepped-corner denim pocket leather/twill patch
    s.fillPoly([[20, 16], [76, 16], [82, 22], [82, 72], [76, 78], [20, 78], [14, 72], [14, 22]], 'D');
    s.fillPoly([[20, 14], [76, 14], [82, 20], [82, 69], [76, 75], [20, 75], [14, 69], [14, 20]], (x, y) => dither(x, y, (-(x - 14) * 0.35 - (y - 14) * 0.65) / 68 + 0.78, ['D', 'M', 'B', 'L']));

    // Golden denim topstitching border
    for (let sx = 22; sx <= 70; sx += 6) {
      s.fillRect(sx, 17, 3, 1.5, 'G');
      s.fillRect(sx, 71, 3, 1.5, 'G');
    }
    // 4 Copper-brass corner rivets
    [[21, 22], [75, 22], [21, 67], [75, 67]].forEach(([rx, ry]) => {
      s.fillCircle(rx, ry, 3, 'R');
      s.fillCircle(rx - 0.5, ry - 0.5, 2.2, 'G');
      s.set(rx - 1, ry - 1, 'Q');
    });

    // Bold cream 'S' mark
    s.drawPixelText('S', 49, 29, 4, 'D', { font: '5x7' });
    s.drawPixelText('S', 48, 28, 4, 'W', { font: '5x7' });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 33, 4);
    return s.finalize();
  }

  /* 27. TATA CLIQ — Royal Violet/Plum Jewel Parcel Box with Golden Q */
  function buildTataCliq() {
    const s = createSprite({
      D: '#2B0D4A', M: '#531B85', B: '#8234BA', L: '#B56AE8', H: '#E3BAFF',
      G: BRASS, Q: BRASS_HI, R: BRASS_SH, W: CREAM_HI, C: CREAM
    });
    // Golden ribbon bow on top of gift parcel
    s.fillEllipse(39, 17, 8, 5, 'Q'); s.fillEllipse(39, 17, 4, 2, 'D');
    s.fillEllipse(57, 17, 8, 5, 'G'); s.fillEllipse(57, 17, 4, 2, 'D');
    s.fillCircle(48, 19, 3.5, 'W');

    // Royal plum gift parcel box
    s.fillRoundRect(15, 24, 66, 54, 7, 'D');
    s.fillRoundRect(15, 21, 66, 53, 7, (x, y) => dither(x, y, (-(x - 15) * 0.35 - (y - 21) * 0.65) / 66 + 0.85, ['D', 'M', 'B', 'L']));
    // Lid overhang & gold ribbon band
    s.fillRect(15, 32, 66, 3, 'D');
    s.fillRect(17, 22, 62, 2, 'H');
    s.fillRect(45, 21, 6, 12, 'Q');

    // Bold golden/cream 'Q' emblem on front face
    s.drawPixelText('Q', 49, 41, 4, 'D', { font: '5x7' });
    s.drawPixelText('Q', 48, 40, 4, 'W', { font: '5x7' });
    s.fillRect(54, 62, 6, 4, 'Q');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 32, 4);
    return s.finalize();
  }

  /* 28. NYKAA FASHION — Rose-Burgundy Silk Dress-Tag with Gold Ribbon */
  function buildNykaaFashion() {
    const s = createSprite({
      D: '#470B21', M: '#87183E', B: '#C22B5B', L: '#ED648E', H: '#FFB3C9',
      G: BRASS, Q: BRASS_HI, R: BRASS_SH, W: CREAM_HI, C: CREAM
    });
    // Gold ribbon tie & loop at top
    s.drawArc(48, 15, 6, 160, 380, 'Q', 2.4);
    s.fillPoly([[38, 22], [48, 25], [35, 28]], 'G');
    s.fillPoly([[58, 22], [48, 25], [61, 28]], 'Q');

    // Waisted / scalloped luxury dress-tag silhouette
    s.fillPoly([[24, 21], [72, 21], [77, 41], [70, 52], [76, 76], [20, 76], [26, 52], [19, 41]], 'D');
    s.fillPoly([[24, 19], [72, 19], [77, 39], [70, 50], [76, 73], [20, 73], [26, 50], [19, 39]], (x, y) => dither(x, y, (-(x - 20) * 0.35 - (y - 19) * 0.65) / 64 + 0.85, ['D', 'M', 'B', 'L']));
    s.fillCircle(48, 26, 3, 'R'); s.fillCircle(48, 26, 1.5, 'Q');
    // Delicate gold waistline seam
    s.fillRect(28, 49, 40, 2, 'Q');

    // Crisp cream 'NF' monogram
    s.drawPixelText('NF', 49, 32, 2, 'D', { font: '5x7', gap: 3 });
    s.drawPixelText('NF', 48, 31, 2, 'W', { font: '5x7', gap: 3 });
    s.drawPixelText('FASHION', 48, 57, 1, 'C', { font: '3x5' });

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* 29. NYKAA — Hot-Pink Compact Lipstick / Mirror Badge with Cream N */
  function buildNykaa() {
    const s = createSprite({
      D: '#6E0D3E', M: '#B81B68', B: '#EB3B8E', L: '#FA7CB8', H: '#FFC2E0',
      G: BRASS, Q: BRASS_HI, R: BRASS_SH, W: CREAM_HI, C: CREAM
    });
    // Vanity compact mirror silhouette with brass clasp at bottom & hinge at top
    s.fillRoundRect(36, 12, 24, 6, 2, 'G');
    s.fillCircle(48, 49, 32, 'D');
    s.fillCircle(48, 45, 32, (x, y) => dither(x, y, (-(x - 18) * 0.35 - (y - 14) * 0.65) / 64 + 0.85, ['D', 'M', 'B', 'L']));
    // Brass mirror bevel collar
    s.fillCircle(48, 45, 25, 'R');
    s.fillCircle(48, 45, 24, 'Q');
    s.fillCircle(48, 45, 21.5, (x, y) => dither(x, y, (-(x - 27) * 0.35 - (y - 24) * 0.65) / 44 + 0.78, ['M', 'B', 'L']));
    // Diagonal mirror glint
    s.drawLine(34, 34, 42, 28, 'H', 2.5);
    // Bold cream 'N'
    s.drawPixelText('N', 49, 35, 3, 'D', { font: '5x7' });
    s.drawPixelText('N', 48, 34, 3, 'W', { font: '5x7' });
    s.fillRoundRect(42, 74, 12, 5, 2, 'Q');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 26, 4);
    return s.finalize();
  }

  /* 30. PURPLLE — Plum-Magenta Perfume Bottle with Cream Label & Brass Cap */
  function buildPurplle() {
    const s = createSprite({
      D: '#38094A', M: '#701887', B: '#A832BD', L: '#DB6EEB', H: '#F7BAFF',
      G: BRASS, Q: BRASS_HI, R: BRASS_SH, W: CREAM_HI, C: CREAM, S: CREAM_SH
    });
    // Stepped brass atomizer cap & neck
    s.fillRoundRect(37, 11, 22, 12, 3, (x, y) => dither(x, y, (-(x - 37) - (y - 11)) / 24 + 0.8, ['R', 'G', 'Q']));
    s.fillRect(40, 23, 16, 5, 'G');
    // Faceted plum-magenta glass perfume flacon
    s.fillPoly([[24, 29], [72, 29], [79, 44], [75, 78], [21, 78], [17, 44]], 'D');
    s.fillPoly([[24, 27], [72, 27], [79, 42], [75, 75], [21, 75], [17, 42]], (x, y) => dither(x, y, (-(x - 18) * 0.35 - (y - 27) * 0.65) / 64 + 0.85, ['D', 'M', 'B', 'L']));
    s.drawLine(25, 29, 20, 42, 'H', 2);

    // Cream apothecary label on bottle front with plum 'P'
    s.fillRoundRect(29, 39, 38, 28, 4, 'S');
    s.fillRoundRect(29, 38, 38, 27, 4, (x, y) => dither(x, y, (-(x - 29) - (y - 38)) / 42 + 0.88, ['S', 'C', 'W']));
    s.drawPixelText('P', 48, 44, 2, 'M', { font: '5x7' });
    s.fillRect(34, 60, 28, 2, 'G');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* 31. TIRA — Warm Peach-Blush Cosmetic Jar / Compact with Dark T */
  function buildTira() {
    const s = createSprite({
      D: '#151A30', M: '#263054',
      P: '#9E3E2B', O: '#E07558', L: '#F7AC8E', H: '#FFE0CF',
      G: BRASS, Q: BRASS_HI, W: CREAM_HI, C: CREAM, S: CREAM_SH
    });
    // Beveled brass-peach cosmetic jar lid
    s.fillRoundRect(21, 17, 54, 15, 6, (x, y) => dither(x, y, (-(x - 21) * 0.3 - (y - 17) * 0.7) / 48 + 0.85, ['P', 'O', 'L', 'H']));
    s.fillRect(25, 18, 46, 2, 'W');
    // Brass collar band
    s.fillRect(20, 31, 56, 4, 'Q');

    // Rounded blush cosmetic jar pot
    s.fillRoundRect(18, 36, 60, 42, 14, 'P');
    s.fillRoundRect(18, 34, 60, 41, 14, (x, y) => dither(x, y, (-(x - 18) * 0.35 - (y - 34) * 0.65) / 60 + 0.88, ['O', 'L', 'H', 'W']));
    // Cream front plaque & bold dark 'T'
    s.fillRoundRect(30, 41, 36, 26, 6, 'C');
    s.fillRect(32, 42, 32, 2, 'W');
    s.drawPixelText('T', 48, 46, 2, 'D', { font: '5x7' });
    s.fillCircle(57, 46, 2, 'O');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 28, 4);
    return s.finalize();
  }

  /* 32. DECATHLON — Cerulean-Cobalt Sport Jersey with Iconic White "Orbit" Wave-Loop Mark */
  function buildDecathlon() {
    const s = createSprite({
      D: '#0B356E', M: '#1558B0', B: '#2782E0', L: '#63B5FA', H: '#BCE3FF',
      W: '#FFFFFF', C: '#EAF4FF', S: '#B8D8FA'
    });
    // Sleeveless sport jersey / athletic pennant silhouette
    const jerseyPts = [
      [23, 16], [36, 16], [42, 24], [54, 24], [60, 16], [73, 16],
      [83, 35], [73, 41], [73, 76], [23, 76], [23, 41], [13, 35]
    ];
    s.fillPoly(jerseyPts, (x, y) => dither(x, y, (-(x - 14) * 0.35 - (y - 16) * 0.65) / 72 + 0.85, ['D', 'M', 'B', 'L']));
    // Collar rib & shoulder highlights
    s.drawArc(48, 17, 11, 15, 165, 'H', 2.4);
    s.fillRect(24, 17, 11, 2, 'H');
    s.fillRect(61, 17, 11, 2, 'H');

    // Decathlon modern "Orbit" wave-loop mark: sweeping left arch -> diagonal dip -> closed right loop
    const drawOrbit = (ox, oy, col, w) => {
      // Sweeping left arch rising from (28, 60) over peak (38, 41) down diagonally through (47, 51) into loop bottom (55, 61)
      for (let i = 0; i <= 50; i++) {
        const t = i / 50;
        let px, py;
        if (t < 0.52) {
          // Left upward arch: quadratic Bezier (28,60) -> ctrl (36,30) -> (45,49)
          const u = t / 0.52;
          const inv = 1 - u;
          px = inv * inv * 28 + 2 * inv * u * 36.5 + u * u * 45.5;
          py = inv * inv * 60 + 2 * inv * u * 29 + u * u * 49.5;
        } else {
          // Diagonal bridge curving smoothly down-right into the bottom of the circular loop
          const u = (t - 0.52) / 0.48;
          const inv = 1 - u;
          px = inv * inv * 45.5 + 2 * inv * u * 50.5 + u * u * 58;
          py = inv * inv * 49.5 + 2 * inv * u * 62 + u * u * 61.5;
        }
        s.fillCircle(px + ox, py + oy, w / 2, col);
      }
      // Closed right circular orbit loop centered at (57.5, 52), radius ~9.5 (hollow cobalt center)
      s.drawArc(57.5 + ox, 52 + oy, 9.5, 0, 360, col, w);
    };

    drawOrbit(1, 2, 'D', 4.6);
    drawOrbit(0, 0, (x, y) => (y < 46 ? 'W' : y > 58 ? 'S' : 'C'), 4.0);

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 26, 4);
    return s.finalize();
  }

  /* ==========================================================================
   * REGISTRY (EXACTLY 32: 15 MONEY + 17 SHOPPING)
   * ========================================================================== */

  const SPECS = [
    // Money (15)
    { id: 'cred',         name: 'CRED',         group: 'money',    folder: 'Finance',  tintName: 'Obsidian Silver Shield', tintHex: '#242B3A', notes: 'Sleek monochrome obsidian shield with silver bevel rim and 3-tier concentric spiral labyrinth.', build: buildCred },
    { id: 'simpl',        name: 'Simpl',        group: 'money',    folder: 'Finance',  tintName: 'Teal Lightning Receipt', tintHex: '#2AB5A8', notes: 'Serrated cream receipt with teal-mint header & lightning check card.', build: buildSimpl },
    { id: 'upstox',       name: 'Upstox',       group: 'money',    folder: 'Finance',  tintName: 'Violet Chart Coin',      tintHex: '#7538C7', notes: 'Brass-rimmed deep violet coin showing candlestick bars & upward arrow.', build: buildUpstox },
    { id: 'stable_money', name: 'Stable Money', group: 'money',    folder: 'Finance',  tintName: 'Brass Vault Coin',       tintHex: '#D9A146', notes: 'Charcoal-and-brass vault dial coin with ascending gold bars & percentage.', build: buildStableMoney },
    { id: 'axis_mobile',  name: 'Axis Mobile',  group: 'money',    folder: 'Bank',     tintName: 'Burgundy Monolith',      tintHex: '#B82159', notes: 'Beveled burgundy-maroon geometric A triangle plaque with cream ribbon.', build: buildAxisMobile },
    { id: 'yono_sbi',     name: 'YONO SBI',     group: 'money',    folder: 'Bank',     tintName: 'Sapphire Vault',         tintHex: '#2B62DB', notes: 'Sapphire bank vault medallion with 4 brass lugs & SBI keyhole.', build: buildYonoSbi },
    { id: 'hsbc_india',   name: 'HSBC India',   group: 'money',    folder: 'Bank',     tintName: 'Crimson Hourglass',      tintHex: '#E32B3B', notes: 'Cream brass-riveted bank plaque with iconic crimson bowtie hexagon.', build: buildHsbcIndia },
    { id: 'idfc_first',   name: 'IDFC FIRST',   group: 'money',    folder: 'Bank',     tintName: 'Maroon Ledger Seal',     tintHex: '#B5243D', notes: 'Chamfered crimson-maroon shield with brass crown & cream stepped bars.', build: buildIdfcFirst },
    { id: 'imobile_pay',  name: 'iMobile Pay',  group: 'money',    folder: 'Bank',     tintName: 'Saffron Coin Pouch',     tintHex: '#EB6824', notes: 'Warm saffron-orange cinched coin pouch with cobalt corner & cream i.', build: buildImobilePay },
    { id: 'sbi_card',     name: 'SBI Card',     group: 'money',    folder: 'Bank',     tintName: 'Sky Credit Card',        tintHex: '#239EE8', notes: 'Sky-blue landscape credit card with brass EMV chip & SBI keyhole.', build: buildSbiCard },
    { id: 'bobcard',      name: 'BOBCARD',      group: 'money',    folder: 'Bank',     tintName: 'Tangerine Card',         tintHex: '#F26A24', notes: 'Tangerine-orange credit card with brass chip, sun arc & cream B.', build: buildBobcard },
    { id: 'slice',        name: 'slice',        group: 'money',    folder: 'Upi',      tintName: 'Plum Slash Card',        tintHex: '#8E3CE3', notes: 'Vivid plum-violet card split by an electric mint-cream lightning slash.', build: buildSlice },
    { id: 'phonepe',      name: 'PhonePe',      group: 'money',    folder: 'Upi',      tintName: 'Indigo Rupee Coin',      tintHex: '#7335D1', notes: 'Royal indigo-purple 3D coin bearing crisp Hindi Devanagari Pe emblem.', build: buildPhonePe },
    { id: 'gpay',         name: 'GPay',         group: 'money',    folder: 'Upi',      tintName: 'Obsidian GPay Card',     tintHex: '#1A2342', notes: 'Deep obsidian-navy beveled card with brass trim & interlocking 4-color GPay ribbon.', build: buildGpay },
    { id: 'hubble',       name: 'Hubble',       group: 'money',    folder: null,       tintName: 'Pearl Angled Pill',      tintHex: '#F0E4C8', notes: 'Warm pearl-ivory beveled medallion with angled dark capsule bar & circular dot.', build: buildHubble },

    // Shopping (17)
    { id: 'amazon',        name: 'Amazon',        group: 'shopping', folder: 'Shopping', tintName: 'Kraft Parcel Box',    tintHex: '#BD8248', notes: 'Kraft-amber cardboard parcel box with cream tape & curved smile arrow.', build: buildAmazon },
    { id: 'flipkart',      name: 'Flipkart',      group: 'shopping', folder: 'Shopping', tintName: 'Gold Winged Tag',     tintHex: '#E8B828', notes: 'Golden-yellow shopping bag tag with cobalt badge & winged F.', build: buildFlipkart },
    { id: 'ikea',          name: 'IKEA',          group: 'shopping', folder: 'Shopping', tintName: 'Cobalt Brass Sign',   tintHex: '#2B64D9', notes: 'Cobalt-blue riveted signboard framing a sunny-gold oval IKEA plaque.', build: buildIkea },
    { id: 'myntra',        name: 'Myntra',        group: 'shopping', folder: 'Clothes',  tintName: 'Ivory Boutique Tag',  tintHex: '#F0E4C8', notes: 'Chamfered ivory hang-tag with brass eyelet & multi-ribbon M.', build: buildMyntra },
    { id: 'ajio',          name: 'AJIO',          group: 'shopping', folder: 'Clothes',  tintName: 'Charcoal Teal Tag',   tintHex: '#374461', notes: 'Charcoal-teal folded garment tag with dog-ear corner & crisp A.', build: buildAjio },
    { id: 'hm',            name: 'H&M',           group: 'shopping', folder: 'Clothes',  tintName: 'Crimson Neck Label',  tintHex: '#CF253B', notes: 'Woven crimson cloth neck-label with gold stitches & cream H&M.', build: buildHm },
    { id: 'zara',          name: 'ZARA',          group: 'shopping', folder: 'Clothes',  tintName: 'Obsidian Tall Tag',   tintHex: '#1B2238', notes: 'Tall black-slate luxury garment tag with cream vertical serifed Z.', build: buildZara },
    { id: 'lifestyle',     name: 'Lifestyle',     group: 'shopping', folder: 'Clothes',  tintName: 'Coral Cream Bag',     tintHex: '#E86343', notes: 'Upright cream boutique shopping bag with golden-coral strip & LS.', build: buildLifestyle },
    { id: 'house_of_rare', name: 'HOUSE OF RARE', group: 'shopping', folder: 'Clothes',  tintName: 'Espresso Crest Seal', tintHex: '#3D3547', notes: 'Brass coat-hanger suspending an espresso-charcoal wax seal with R.', build: buildHouseOfRare },
    { id: 'uniqlo',        name: 'UNIQLO',        group: 'shopping', folder: 'Clothes',  tintName: 'Crimson Woven Patch', tintHex: '#E62E3D', notes: 'Bright crimson Japanese woven square patch with stacked UNI QLO.', build: buildUniqlo },
    { id: 'snitch',        name: 'SNITCH',        group: 'shopping', folder: 'Clothes',  tintName: 'Denim Rivet Patch',   tintHex: '#314275', notes: 'Charcoal-indigo denim pocket patch with brass rivets & bold S.', build: buildSnitch },
    { id: 'tata_cliq',     name: 'Tata CLiQ',     group: 'shopping', folder: 'Clothes',  tintName: 'Plum Jewel Parcel',   tintHex: '#8234BA', notes: 'Royal violet/plum gift parcel with golden bow & crisp cream Q.', build: buildTataCliq },
    { id: 'nykaa_fashion', name: 'Nykaa Fashion', group: 'shopping', folder: 'Clothes',  tintName: 'Rose Dress Tag',      tintHex: '#C22B5B', notes: 'Waisted rose-burgundy silk dress-tag with gold ribbon & NF.', build: buildNykaaFashion },
    { id: 'nykaa',         name: 'Nykaa',         group: 'shopping', folder: 'Beauty',   tintName: 'Pink Vanity Compact', tintHex: '#EB3B8E', notes: 'Hot-pink circular vanity compact mirror with brass bezel & cream N.', build: buildNykaa },
    { id: 'purplle',       name: 'Purplle',       group: 'shopping', folder: 'Beauty',   tintName: 'Plum Perfume Flacon', tintHex: '#A832BD', notes: 'Faceted plum-magenta glass perfume bottle with brass cap & label.', build: buildPurplle },
    { id: 'tira',          name: 'Tira',          group: 'shopping', folder: 'Beauty',   tintName: 'Peach Cosmetic Jar',  tintHex: '#E07558', notes: 'Warm peach-blush cosmetic cream jar with brass collar & dark T.', build: buildTira },
    { id: 'decathlon',     name: 'Decathlon',     group: 'shopping', folder: null,       tintName: 'Cobalt Sport Jersey', tintHex: '#2782E0', notes: 'Cerulean-cobalt athletic sport jersey with iconic white Decathlon Orbit wave-loop mark.', build: buildDecathlon }
  ];

  root.PIXEL_CITY_P1_MONEY_SHOP = SPECS.map((s) => {
    const built = s.build();
    return {
      id: s.id,
      name: s.name,
      group: s.group,
      folder: s.folder,
      tintName: s.tintName,
      tintHex: s.tintHex,
      notes: s.notes,
      size: L.S,
      grid: built.grid,
      palette: built.palette,
      svg: built.svg
    };
  });
})(typeof window !== 'undefined' ? window : globalThis);
