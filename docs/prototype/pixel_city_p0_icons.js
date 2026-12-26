/* ============================================================================
 * Obsidian Launcher — Theme #2: Nocturne 8-Bit
 * 14 Bespoke 96×96 Diegetic Page 0 Icons (using PixelSpriteLib)
 * Includes completely rebuilt iconic WhatsApp balloon + retro rotary Phone.
 * Exposes window.PIXEL_CITY_P0_ICONS.
 * ============================================================================ */
(function (root) {
  'use strict';

  const L = root.PixelSpriteLib;
  if (!L) throw new Error('Load pixel_city_sprite_lib.js before pixel_city_p0_icons.js');
  const { CREAM_HI, CREAM, CREAM_SH, BRASS_HI, BRASS, BRASS_SH, dither, createSprite } = L;

  /* 1. WHATSAPP — Iconic 5px Cream Outer Speech-Bubble Ring + Emerald Core + Classic Handset */
  function buildWhatsApp() {
    const s = createSprite({
      D: '#144D3B', M: '#1F7A59', B: '#34BA7D', L: '#6CE0A4', H: '#AEF7CF',
      C: CREAM, W: CREAM_HI, S: CREAM_SH
    });
    // Outer warm-cream speech-bubble shell + crisp pointed lower-left tail
    const ringShade = (x, y) => dither(x, y, (-(x - 16) * 0.25 - (y - 12) * 0.75) / 72 + 0.90, ['S', 'C', 'W']);
    s.fillCircle(49, 44, 34, ringShade);
    s.fillPoly([[24, 62], [13, 82], [38, 72]], ringShade);

    // Rich emerald-jade inner field (leaves unmistakable crisp 5px cream ring!)
    const coreShade = (x, y) => {
      const lit = (-(x - 24) * 0.38 - (y - 20) * 0.62) / 58 + 0.78;
      return dither(x, y, lit, ['D', 'M', 'B', 'L']);
    };
    s.fillCircle(49, 44, 28, coreShade);
    s.fillPoly([[27, 60], [20, 75], [37, 68]], coreShade);
    // Crisp specular arc along upper-left green interior rim
    s.drawArc(49, 44, 24.5, 198, 256, 'H', 2.2);

    // Iconic clean diagonal white/cream WhatsApp handset (explicit Bezier curve — 100% connected!)
    const drawHandset = (ox, oy, ch) => {
      // Smooth curved arc from earpiece (38, 33) through elbow (41, 54) to mouthpiece (60, 56)
      for (let i = 0; i <= 40; i++) {
        const t = i / 40;
        const u = 1 - t;
        const px = u * u * 38 + 2 * u * t * 39 + t * t * 60 + ox;
        const py = u * u * 33 + 2 * u * t * 55 + t * t * 56 + oy;
        const edge = Math.abs(t - 0.5) * 2;
        const rad = 3.2 + edge * 1.4;
        s.fillCircle(px, py, rad, ch);
      }
      // Sculpted rounded earpiece ear-cup (top-left)
      s.fillRoundRect(34 + ox, 27 + oy, 10, 12, 4.2, ch);
      // Sculpted rounded mouthpiece cup (bottom-right)
      s.fillRoundRect(54 + ox, 49 + oy, 12, 10, 4.2, ch);
    };
    // Subtle pine relief shadow, then crisp moonlit-cream handset
    drawHandset(1.5, 2.5, 'D');
    drawHandset(0, 0, 'C');
    // Clean upper specular highlights on handset cups
    s.fillRect(36, 28, 6, 2.5, 'W');
    s.fillRect(56, 50, 7, 2.5, 'W');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(47, 86, 26, 4);
    return s.finalize();
  }

  /* 2. INSTAGRAM — Vintage Twin-Tone Dusk Polaroid / Retro Camera */
  function buildInstagram() {
    const s = createSprite({
      V: '#382054', P: '#8A2E66', R: '#CC4B66', O: '#E88354', Y: '#F5C469',
      A: '#3A4361', L: '#7D8AA8', H: '#C5D0E6',
      N: '#111629', B: '#2B5AA8', C: '#62B8F2', W: CREAM_HI, G: CREAM
    });
    s.fillRoundRect(20, 15, 13, 8, 2, 'O');
    s.fillRect(21, 15, 11, 2, 'Y');
    s.fillRoundRect(62, 17, 11, 6, 2, 'L');
    s.fillRoundRect(11, 22, 74, 15, 6, (x, y) => y < 26 ? 'H' : y < 32 ? 'L' : 'A');
    s.fillRoundRect(63, 25, 14, 9, 2, 'N');
    s.fillRoundRect(65, 27, 10, 5, 1, 'Y');
    s.fillRect(66, 27, 4, 2, 'W');
    s.fillCircle(22, 29, 3.2, 'R');
    s.fillCircle(21, 28, 1.3, 'W');
    s.fillRoundRect(11, 35, 74, 44, 9, (x, y) => {
      const t = ((x - 12) * 0.42 + (78 - y) * 0.58) / 72;
      return dither(x, y, t, ['Y', 'O', 'R', 'P', 'V']);
    });
    s.fillRect(14, 72, 68, 5, 'V');
    s.fillRect(16, 40, 4, 30, 'V');
    s.fillRect(20, 40, 4, 30, 'R');
    s.fillRect(24, 40, 4, 30, 'O');
    s.fillRect(28, 40, 4, 30, 'Y');
    s.fillCircle(50, 56, 21.5, 'K');
    s.fillCircle(50, 56, 19.2, (x, y) => dither(x, y, (-(x - 42) - (y - 46)) / 36 + 0.5, ['A', 'L', 'H']));
    s.fillCircle(50, 56, 15.2, 'N');
    s.fillCircle(50, 56, 12.2, (x, y) => dither(x, y, (-(x - 45) - (y - 50)) / 24 + 0.45, ['V', 'P', 'B', 'C']));
    s.fillCircle(50, 56, 6.2, 'N');
    s.fillRect(41, 46, 5, 3, 'W');
    s.fillRect(39, 49, 3, 4, 'G');
    s.fillRect(55, 62, 4, 2, 'C');
    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 36, 4);
    return s.finalize();
  }

  /* 3. YOUTUBE — Retro Vermilion CRT Television */
  function buildYouTube() {
    const s = createSprite({
      D: '#5E1528', M: '#9E263B', R: '#D94452', L: '#F27D7A', H: '#FFC2B0',
      N: '#0F152B', T: '#1C284D', G: '#2E4378',
      B: BRASS, Q: BRASS_HI, W: CREAM_HI, C: CREAM, S: '#6E7999'
    });
    s.drawLine(39, 25, 25, 9, 'S', 3);
    s.drawLine(55, 25, 72, 10, 'S', 3);
    s.fillCircle(25, 9, 3, 'H');
    s.fillCircle(72, 10, 3, 'H');
    s.fillPoly([[21, 74], [17, 83], [24, 83], [27, 74]], 'D');
    s.fillPoly([[70, 74], [73, 83], [80, 83], [75, 74]], 'D');
    s.fillRoundRect(11, 24, 74, 52, 11, (x, y) => {
      const lit = (-(y - 24) * 0.72 - (x - 11) * 0.18) / 56 + 0.86;
      return dither(x, y, lit, ['D', 'M', 'R', 'L', 'H']);
    });
    s.fillRoundRect(17, 30, 50, 40, 8, 'D');
    s.fillRoundRect(19, 32, 46, 36, 6, (x, y) => {
      if ((y & 3) === 0) return 'N';
      const glow = 1 - Math.hypot((x - 42) / 26, (y - 50) / 22);
      return dither(x, y, glow, ['N', 'T', 'G']);
    });
    s.drawLine(23, 35, 34, 35, 'G', 2);
    s.drawLine(22, 37, 25, 42, 'G', 2);
    s.fillPoly([[35, 41], [35, 61], [54, 51]], 'T');
    s.fillPoly([[34, 39], [34, 59], [53, 49]], 'C');
    s.fillPoly([[35, 40], [35, 51], [49, 48]], 'W');
    s.fillCircle(75, 38, 5, 'B'); s.fillCircle(74, 37, 2, 'Q');
    s.fillCircle(75, 52, 5, 'B'); s.fillCircle(74, 51, 2, 'Q');
    for (let gy = 61; gy <= 68; gy += 3) s.fillRect(70, gy, 10, 1.5, 'D');
    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 36, 4);
    return s.finalize();
  }

  /* 4. FACEBOOK — Riveted Twilight-Cobalt Enamel Street Plaque */
  function buildFacebook() {
    const s = createSprite({
      D: '#152452', M: '#213B82', B: '#3464BA', L: '#6396E6', H: '#9BC4F7',
      Q: BRASS_HI, G: BRASS, R: BRASS_SH, C: CREAM, W: CREAM_HI
    });
    s.fillRoundRect(13, 13, 70, 68, 12, (x, y) => dither(x, y, (-(x - 13) * 0.35 - (y - 13) * 0.65) / 76 + 0.85, ['D', 'M', 'B', 'L']));
    s.fillRoundRect(18, 18, 60, 58, 8, 'H');
    s.fillRoundRect(20, 20, 56, 54, 6, (x, y) => dither(x, y, (-(x - 20) * 0.35 - (y - 20) * 0.65) / 62 + 0.78, ['D', 'M', 'B', 'L']));
    [[24, 24], [72, 24], [24, 70], [72, 70]].forEach(([rx, ry]) => {
      s.fillCircle(rx, ry, 2.8, 'R');
      s.fillCircle(rx - 0.5, ry - 0.5, 2.0, 'G');
      s.set(rx - 1, ry - 1, 'Q');
    });
    s.fillRect(48, 38, 11, 36, 'D');
    s.fillRoundRect(48, 28, 19, 17, 7, 'D');
    s.fillRect(36, 46, 28, 10, 'D');
    s.fillRect(46, 36, 11, 38, 'C');
    s.fillRoundRect(46, 26, 19, 17, 7, 'C');
    s.fillRect(57, 36, 10, 9, 'M');
    s.fillRect(34, 44, 28, 9, 'C');
    s.fillRect(48, 26, 15, 3, 'W');
    s.fillRect(34, 44, 26, 2.5, 'W');
    s.fillRect(44, 74, 18, 2, 'H');
    s.fillRect(44, 76, 18, 5, 'D');
    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 34, 4);
    return s.finalize();
  }

  /* 5. MAPS — Folded 3-Panel Parchment City Map + Waypoint Pin */
  function buildMaps() {
    const s = createSprite({
      p: '#F5EDD8', q: '#E2D4B4', t: '#C2B18E',
      g: '#3C7A5C', l: '#5BA87E', a: '#2A5B82', c: '#4B8EC2', W: CREAM_HI,
      R: '#D94A4A', r: '#F78A82', B: '#3574D4', b: '#7AB3F7',
      Y: '#F2B84B', y: '#FFE18A', G: '#3AA876', h: '#7CE0AA'
    });
    s.fillPoly([[10, 26], [35, 19], [35, 74], [10, 81]], 'p');
    s.fillPoly([[35, 19], [61, 27], [61, 82], [35, 74]], 'q');
    s.fillPoly([[61, 27], [86, 20], [86, 75], [61, 82]], 'p');
    for (let y = 20; y <= 82; y++) {
      for (let x = 10; x <= 86; x++) {
        const v = s.get(x, y);
        if (v !== 'p' && v !== 'q') continue;
        if (x === 35 || x === 61 || x === 34 || x === 60) { s.set(x, y, 't'); continue; }
        if (x < 33 && y < 48 && (x + y) > 54) s.set(x, y, v === 'p' ? 'l' : 'g');
        else if (x > 62 && y < 56) s.set(x, y, 'c');
        else if (y > 60 && x > 44 && x < 72) s.set(x, y, 'a');
        else if (Math.abs((y - 52) - (x - 10) * 0.16) < 3.0) s.set(x, y, 'W');
        else if (Math.abs(x - 24) < 2.2) s.set(x, y, 'W');
        else if (Math.abs(x - 73) < 2.0 && y > 48) s.set(x, y, 'W');
      }
    }
    s.drawLine(10, 80, 35, 73, 't', 2);
    s.drawLine(35, 73, 61, 81, 't', 2);
    s.drawLine(61, 81, 86, 74, 't', 2);
    s.fillEllipse(49, 66, 9, 3, 't');
    const inPin = (x, y, exp) => {
      const dx = x - 48, dy = y - 34;
      const r = 18.5 + exp;
      if (dx * dx + dy * dy <= r * r) return true;
      return y >= 39 && y <= 65 + exp && Math.abs(dx) <= (65 + exp - y) * 0.68;
    };
    for (let y = 12; y <= 68; y++)
      for (let x = 26; x <= 70; x++)
        if (inPin(x, y, 2.0)) s.set(x, y, 'K');
    for (let y = 12; y <= 68; y++)
      for (let x = 26; x <= 70; x++) {
        if (!inPin(x, y, 0)) continue;
        const dx = x - 48, dy = y - 34, hi = (-dx - dy) > 8;
        if (dy < -2 && dx < 4) s.set(x, y, hi ? 'r' : 'R');
        else if (dx >= 4 && dy < 8) s.set(x, y, hi ? 'b' : 'B');
        else if (y >= 46) s.set(x, y, (dx < 0) ? 'h' : 'G');
        else if (dx < 0 && y >= 32) s.set(x, y, hi ? 'y' : 'Y');
        else s.set(x, y, dy < 2 ? 'R' : 'G');
      }
    s.fillCircle(48, 34, 8.8, 'K');
    s.fillCircle(48, 34, 6.8, 'W');
    s.fillCircle(49.5, 35.5, 4.8, 'q');
    s.fillCircle(47.2, 33.2, 4.8, 'W');
    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 36, 4);
    return s.finalize();
  }

  /* 6. APPLE MUSIC — Dusk-Coral Vinyl Sleeve + Peeking Obsidian Disc */
  function buildAppleMusic() {
    const s = createSprite({
      D: '#6E1630', M: '#A82644', R: '#DE4059', L: '#F77A89', H: '#FFC2C7',
      V: '#0E1224', G: '#202845', S: '#3C4873',
      Y: BRASS, Q: BRASS_HI, W: CREAM_HI, C: CREAM
    });
    s.fillCircle(59, 49, 28, (x, y) => {
      const d = Math.hypot(x - 59, y - 49);
      if (d < 4) return 'V';
      if (d < 11) return y < 48 ? 'Q' : 'Y';
      if (Math.round(d) % 4 === 0) return 'S';
      return (x + y < 108) ? 'G' : 'V';
    });
    s.fillRoundRect(10, 17, 56, 60, 8, (x, y) => dither(x, y, (-(x - 10) * 0.35 - (y - 17) * 0.65) / 68 + 0.85, ['D', 'M', 'R', 'L', 'H']));
    s.fillRect(15, 19, 2, 56, 'D');
    s.fillRect(17, 19, 1, 56, 'H');
    s.fillRect(63, 21, 3, 52, 'D');
    const drawNotes = (ox, oy, ch) => {
      s.fillPoly([[28 + ox, 36 + oy], [54 + ox, 28 + oy], [54 + ox, 37 + oy], [28 + ox, 45 + oy]], ch);
      s.fillRect(28 + ox, 38 + oy, 5, 25, ch);
      s.fillRect(49 + ox, 32 + oy, 5, 25, ch);
      s.fillEllipse(26 + ox, 63 + oy, 7.5, 5.8, ch);
      s.fillEllipse(47 + ox, 57 + oy, 7.5, 5.8, ch);
    };
    drawNotes(2, 3, 'D');
    drawNotes(0, 0, 'C');
    s.drawLine(28, 36, 53, 28, 'W', 2.5);
    s.fillEllipse(24, 61, 3, 2, 'W');
    s.fillEllipse(45, 55, 3, 2, 'W');
    s.applyOutline(2, 'K');
    s.applyGroundShadow(47, 86, 36, 4);
    return s.finalize();
  }

  /* 7. SOUND CONNECT — Chunky Over-Ear Studio Pixel Headphones */
  function buildSoundConnect() {
    const s = createSprite({
      D: '#192442', M: '#2F416E', L: '#5D74A8', H: '#9DB4DE',
      Y: '#F2B84B', y: '#FFE08A', z: '#A86E1D',
      B: '#3574E0', b: '#7EB3FA', d: '#193B85',
      O: '#EB6A45', C: '#6EE2F5', W: CREAM_HI
    });
    for (let y = 12; y <= 50; y++) {
      for (let x = 14; x <= 82; x++) {
        const dx = (x - 48) / 31, dy = (y - 46) / 31, d = Math.hypot(dx, dy);
        if (d >= 0.78 && d <= 1.06 && y <= 46) s.set(x, y, d > 0.96 ? 'H' : d < 0.85 ? 'D' : (y < 24 ? 'L' : 'M'));
      }
    }
    s.fillRoundRect(16, 40, 10, 8, 3, 'O');
    s.fillRoundRect(70, 40, 10, 8, 3, 'O');
    s.fillRoundRect(12, 46, 17, 30, 7, (x, y) => dither(x, y, (-(y - 46) / 34) + 0.78, ['z', 'Y', 'y']));
    s.fillRoundRect(25, 48, 8, 26, 4, 'D');
    s.fillRect(15, 53, 3, 14, 'O');
    s.fillRoundRect(67, 46, 17, 30, 7, (x, y) => dither(x, y, (-(y - 46) / 34) + 0.78, ['d', 'B', 'b']));
    s.fillRoundRect(63, 48, 8, 26, 4, 'D');
    s.fillRect(78, 53, 3, 14, 'O');
    [{ x: 39, h: 12 }, { x: 44.5, h: 24 }, { x: 50, h: 16 }, { x: 55.5, h: 26 }].forEach((b) => {
      const y0 = 60 - b.h / 2;
      s.fillRoundRect(b.x, y0, 3.8, b.h, 1.8, (xx, yy) => yy < y0 + 5 ? 'W' : 'C');
    });
    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 30, 4);
    return s.finalize();
  }

  /* 8. SOLID EXPLORER — Archivist Cobalt-Steel Dual-Tab Folder */
  function buildSolidExplorer() {
    const s = createSprite({
      D: '#152A63', M: '#23499E', B: '#346CD4', L: '#6BA6F2', H: '#A8D0FA',
      P: CREAM, W: CREAM_HI, S: CREAM_SH, G: BRASS, Q: BRASS_HI, O: '#E07A5F', T: '#4FB8A0'
    });
    s.fillRoundRect(11, 20, 28, 13, 5, (x, y) => y < 24 ? 'H' : 'L');
    s.fillRoundRect(11, 27, 74, 48, 8, 'M');
    s.fillRoundRect(20, 24, 24, 16, 2, 'T');
    s.fillRoundRect(46, 21, 26, 18, 2, 'O');
    s.fillRoundRect(17, 30, 62, 16, 2, 'P');
    s.fillRect(19, 32, 58, 3, 'W');
    s.fillRoundRect(10, 37, 76, 40, 8, (x, y) => dither(x, y, (-(x - 10) * 0.25 - (y - 37) * 0.75) / 52 + 0.85, ['D', 'M', 'B', 'L']));
    s.fillRect(14, 39, 68, 2.5, 'H');
    s.fillRect(54, 41, 2, 34, 'D');
    s.fillRoundRect(50, 52, 10, 12, 2, 'G');
    s.fillRect(52, 54, 6, 3, 'Q');
    s.fillRect(62, 48, 16, 3, 'H');
    s.fillRect(62, 55, 13, 3, 'L');
    s.fillRect(62, 62, 15, 3, 'L');
    s.drawPixelText('S', 32, 48, 3, 'D');
    s.drawPixelText('S', 31, 46, 3, 'W');
    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 36, 4);
    return s.finalize();
  }

  /* 9. PLAY STORE — Ivory Boutique Satchel with 4-Facet Prism Jewel */
  function buildPlayStore() {
    const s = createSprite({
      D: '#252E4A', M: '#475578', L: '#C7CFD9', P: CREAM, W: CREAM_HI,
      B: '#2E9CF5', b: '#7ED2FF', G: '#38B87C', g: '#84E8B6',
      Y: '#F2B84B', y: '#FFE18A', R: '#E05259', r: '#FF9999'
    });
    for (let y = 11; y <= 34; y++)
      for (let x = 28; x <= 68; x++) {
        const dx = (x - 48) / 14, dy = (y - 30) / 16, d = Math.hypot(dx, dy);
        if (d >= 0.72 && d <= 1.06 && y <= 32) s.set(x, y, y < 18 ? 'M' : 'D');
      }
    s.fillPoly([[17, 29], [79, 29], [84, 77], [12, 77]], (x, y) => dither(x, y, (-(x - 16) * 0.25 - (y - 29) * 0.75) / 72 + 0.90, ['L', 'P', 'W']));
    s.fillPoly([[17, 29], [79, 29], [80, 36], [16, 36]], 'D');
    s.fillRect(14, 72, 68, 5, 'L');
    s.fillCircle(34, 33, 2.5, 'Y');
    s.fillCircle(62, 33, 2.5, 'Y');
    s.fillPoly([[32, 41], [32, 69], [68, 55]], 'K');
    s.fillPoly([[34, 43], [34, 67], [50, 55]], (x, y) => y < 55 ? 'b' : 'B');
    s.fillPoly([[34, 43], [57, 50], [50, 55]], (x, y) => x < 46 ? 'g' : 'G');
    s.fillPoly([[34, 67], [57, 60], [50, 55]], (x, y) => x < 46 ? 'r' : 'R');
    s.fillPoly([[50, 55], [57, 50], [65, 55], [57, 60]], (x, y) => y < 55 ? 'y' : 'Y');
    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 36, 4);
    return s.finalize();
  }

  /* 10. PHONE — Charming Retro Emerald-Jade Rotary Desk Telephone (rebuilt!) */
  function buildPhone() {
    const s = createSprite({
      D: '#144D3B', M: '#1F7A59', B: '#34BA7D', L: '#6CE0A4', H: '#B5F7CF',
      Q: BRASS_HI, G: BRASS, R: BRASS_SH,
      C: CREAM, W: CREAM_HI, S: CREAM_SH, N: '#122026'
    });
    // Flared vintage enamel rotary desk body
    const bodyShade = (x, y) => dither(x, y, (-(y - 36) * 0.65 - (x - 20) * 0.25) / 56 + 0.85, ['D', 'M', 'B', 'L']);
    // Lower pedestal base
    s.fillRoundRect(16, 68, 64, 11, 5, (x, y) => y < 72 ? 'B' : 'D');
    // Main sloped chassis
    s.fillPoly([[28, 36], [68, 36], [77, 71], [19, 71]], bodyShade);
    s.fillRoundRect(25, 34, 46, 11, 5, 'M');
    // Crisp top bevel rim on desk body
    s.fillRect(28, 35, 40, 2, 'H');

    // Twin warm brass cradle prongs
    s.fillRect(32, 26, 6, 10, 'R'); s.fillRect(33, 26, 3, 9, 'G'); s.fillRect(33, 26, 2, 3, 'Q');
    s.fillRect(58, 26, 6, 10, 'R'); s.fillRect(59, 26, 3, 9, 'G'); s.fillRect(59, 26, 2, 3, 'Q');

    // Iconic curved retro emerald handset resting gracefully across top cradle
    const handShade = (x, y) => dither(x, y, (-(y - 12) * 0.78 - (x - 14) * 0.12) / 28 + 0.82, ['D', 'M', 'B', 'L', 'H']);
    // Center arched crossbar
    s.fillRoundRect(24, 14, 48, 12, 6, handShade);
    // Chunky sculpted left & right receiver bells
    s.fillRoundRect(11, 16, 20, 17, 7, handShade);
    s.fillRoundRect(65, 16, 20, 17, 7, handShade);
    // Crisp upper highlight across entire handset arch
    s.fillRect(28, 15, 40, 2.5, 'H');
    s.fillRect(15, 18, 10, 2.5, 'H');
    s.fillRect(69, 18, 10, 2.5, 'H');
    // Shaded undersides of receiver bells
    s.fillRect(14, 29, 14, 3, 'D');
    s.fillRect(68, 29, 14, 3, 'D');

    // Circular warm-ivory rotary dial centered on front face!
    s.fillCircle(48, 56, 14.2, 'D');
    s.fillCircle(48, 56, 12.6, (x, y) => dither(x, y, (-(y - 44) * 0.65 - (x - 36) * 0.35) / 26 + 0.86, ['S', 'C', 'W']));
    // 8 crisp dial finger holes arranged evenly around brass hub
    for (let i = 0; i < 8; i++) {
      const a = ((i * 38 + 125) * Math.PI) / 180;
      const hx = 48 + Math.cos(a) * 8.2;
      const hy = 56 + Math.sin(a) * 8.2;
      s.fillCircle(hx, hy, 2.0, 'N');
    }
    // Warm brass rotary center plate + tiny cream stop tab
    s.fillCircle(48, 56, 4.6, 'G');
    s.fillCircle(47.2, 55.2, 2.6, 'Q');
    s.fillRect(54, 59, 6, 2.5, 'R');

    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 32, 4);
    return s.finalize();
  }

  /* 11. TRUECALLER MESSAGES — Layered Cyan Bubble + Gold Verified Shield */
  function buildTruecallerMessages() {
    const s = createSprite({
      D: '#0E3F69', M: '#1B6DA8', B: '#2B95DB', L: '#6CC7F7', H: '#BCE8FF',
      T: '#1A345C', W: CREAM_HI, C: CREAM, Q: BRASS_HI, G: BRASS
    });
    s.fillRoundRect(26, 20, 56, 40, 13, 'D');
    const shadeBub = (x, y) => dither(x, y, (-(x - 12) * 0.32 - (y - 22) * 0.68) / 56 + 0.85, ['D', 'M', 'B', 'L', 'H']);
    s.fillRoundRect(11, 24, 62, 43, 14, shadeBub);
    s.fillPoly([[23, 62], [14, 81], [37, 65]], shadeBub);
    s.fillRoundRect(21, 35, 36, 5.5, 2.5, 'D');
    s.fillRoundRect(20, 34, 36, 5, 2.5, 'W');
    s.fillRoundRect(21, 45, 38, 5.5, 2.5, 'D');
    s.fillRoundRect(20, 44, 38, 5, 2.5, 'C');
    s.fillRoundRect(21, 55, 24, 5.5, 2.5, 'D');
    s.fillRoundRect(20, 54, 24, 5, 2.5, 'C');
    s.fillCircle(72, 27, 15.5, 'K');
    s.fillCircle(72, 27, 13.5, (x, y) => y < 27 ? 'Q' : 'G');
    s.fillCircle(72, 27, 10.5, 'M');
    s.drawLine(66, 27, 70, 31, 'W', 3.2);
    s.drawLine(70, 31, 78, 22, 'W', 3.2);
    s.applyOutline(2, 'K');
    s.applyGroundShadow(46, 86, 32, 4);
    return s.finalize();
  }

  /* 12. CHROME — 3D Pixel-Shaded Circular Compass Sphere */
  function buildChrome() {
    const s = createSprite({
      q: '#8F2432', R: '#D94A4A', r: '#F78A82',
      z: '#A8701D', Y: '#EBB446', y: '#FFE08A',
      d: '#18543B', G: '#319668', g: '#74D9A3',
      e: '#153478', B: '#2B6CD6', b: '#6DB6FA',
      W: CREAM_HI, C: CREAM
    });
    const cx = 48, cy = 47, R = 36;
    for (let y = 8; y <= 86; y++) {
      for (let x = 8; x <= 88; x++) {
        const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy);
        if (d > R) continue;
        const nx = dx / R, ny = dy / R, nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
        const lit = Math.max(0, Math.min(1, nz * 0.55 - nx * 0.35 - ny * 0.42 + 0.32));
        if (d <= 12.5) s.set(x, y, dither(x, y, lit + 0.12, ['e', 'B', 'b']));
        else if (d <= 17.5) s.set(x, y, dither(x, y, lit, ['C', 'W']));
        else {
          const ang = Math.atan2(dy, dx) * (180 / Math.PI);
          if (ang >= -155 && ang < -35) s.set(x, y, dither(x, y, lit, ['q', 'R', 'r']));
          else if (ang >= -35 && ang < 95) s.set(x, y, dither(x, y, lit, ['z', 'Y', 'y']));
          else s.set(x, y, dither(x, y, lit, ['d', 'G', 'g']));
        }
      }
    }
    s.fillCircle(44, 42, 3.2, 'W');
    s.fillRect(51, 51, 3, 2, 'b');
    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 26, 4);
    return s.finalize();
  }

  /* 13. CAMERA — Vintage Gunmetal Rangefinder Pixel Camera */
  function buildCamera() {
    const s = createSprite({
      D: '#151B2B', M: '#252F47', A: '#384666', L: '#7E8CAE', H: '#D4DDEF',
      N: '#0A0E1B', B: '#3469C2', C: '#75D1FA',
      R: '#E64C5A', Y: BRASS_HI, W: CREAM_HI, G: BRASS
    });
    s.fillRoundRect(19, 16, 12, 8, 2, 'H');
    s.fillRect(21, 16, 8, 2, 'W');
    s.fillRoundRect(64, 18, 12, 6, 2, 'G');
    s.fillRoundRect(10, 23, 76, 16, 6, (x, y) => y < 27 ? 'H' : y < 34 ? 'L' : 'A');
    s.fillRoundRect(63, 26, 15, 9, 2, 'N');
    s.fillRect(65, 28, 11, 5, 'Y');
    s.fillRect(66, 28, 4, 2, 'W');
    s.fillCircle(22, 30, 3, 'R');
    s.fillCircle(21, 29, 1, 'W');
    s.fillRoundRect(10, 37, 76, 42, 8, (x, y) => y > 73 ? 'D' : ((x + y) & 1) === 0 ? 'M' : (y < 43 ? 'A' : 'D'));
    s.fillRect(12, 38, 72, 2.5, 'L');
    s.fillCircle(48, 56, 22.5, 'K');
    s.fillCircle(48, 56, 20.0, (x, y) => dither(x, y, (-(x - 40) - (y - 46)) / 36 + 0.5, ['A', 'L', 'H']));
    s.fillCircle(48, 56, 15.8, 'N');
    s.fillCircle(48, 56, 12.6, (x, y) => dither(x, y, (-(x - 44) - (y - 50)) / 24 + 0.45, ['M', 'B', 'C']));
    s.fillCircle(48, 56, 6.2, 'N');
    s.fillRect(39, 46, 5, 3, 'W');
    s.fillRect(37, 49, 3, 4, 'C');
    s.fillRect(54, 62, 4, 2, 'C');
    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 36, 4);
    return s.finalize();
  }

  /* 14. SETTINGS — Analog Pixel Switchboard */
  function buildSettings() {
    const s = createSprite({
      D: '#1C2952', M: '#2F4680', B: '#4968B0', L: '#7E9BE0', H: '#BED0F5',
      N: '#0E1429', C: '#6ED4FA', T: '#247AB0',
      G: BRASS, Q: BRASS_HI, R: BRASS_SH, W: CREAM_HI, P: CREAM
    });
    s.fillRoundRect(11, 16, 74, 64, 10, (x, y) => dither(x, y, (-(x - 11) * 0.25 - (y - 16) * 0.75) / 72 + 0.85, ['D', 'M', 'B', 'L']));
    s.fillRect(16, 18, 64, 2, 'H');
    [[19, 24], [77, 24], [19, 72], [77, 72]].forEach(([sx, sy]) => {
      s.fillCircle(sx, sy, 3.0, 'R');
      s.fillCircle(sx - 0.5, sy - 0.5, 2.2, 'G');
      s.set(sx - 1, sy - 1, 'Q');
    });
    s.fillRoundRect(20, 29, 56, 17, 8, 'K');
    s.fillRoundRect(22, 31, 52, 13, 6, (x, y) => y < 35 ? 'C' : 'T');
    s.fillCircle(64, 37.5, 9.2, 'K');
    s.fillCircle(64, 37.5, 7.6, (x, y) => dither(x, y, (-(x - 59) - (y - 33)) / 14 + 0.5, ['G', 'P', 'W']));
    s.fillRect(62, 34, 2, 7, 'R');
    s.fillRoundRect(20, 52, 56, 17, 8, 'K');
    s.fillRoundRect(22, 54, 52, 13, 6, 'N');
    s.fillCircle(32, 60.5, 9.2, 'K');
    s.fillCircle(32, 60.5, 7.6, (x, y) => dither(x, y, (-(x - 27) - (y - 56)) / 14 + 0.45, ['M', 'L', 'H']));
    s.fillRect(30, 57, 2, 7, 'D');
    s.applyOutline(2, 'K');
    s.applyGroundShadow(48, 86, 36, 4);
    return s.finalize();
  }

  const SPECS = [
    { id: 'whatsapp',            name: 'WhatsApp',       group: 'social',      tintName: 'Emerald Balloon',   tintHex: '#34BA7D', notes: 'Iconic 5px warm-cream outer speech-bubble ring framing emerald-jade core & curved handset.', build: buildWhatsApp },
    { id: 'instagram',           name: 'Instagram',      group: 'social',      tintName: 'Dusk Polaroid',     tintHex: '#CC4B66', notes: 'Retro twin-tone camera graded plum → coral → amber with rainbow stripe & sapphire lens.', build: buildInstagram },
    { id: 'youtube',             name: 'YouTube',        group: 'social',      tintName: 'Vermilion CRT',     tintHex: '#D94452', notes: 'Vintage vermilion TV with twin V-antennas, brass dials, scanlined glass & glowing play glyph.', build: buildYouTube },
    { id: 'facebook',            name: 'Facebook',       group: 'social',      tintName: 'Enamel Plaque',     tintHex: '#3464BA', notes: 'Riveted twilight-cobalt metal street sign with brass rivets & cream embossed f.', build: buildFacebook },
    { id: 'maps',                name: 'Maps',           group: 'on_the_move', tintName: 'Parchment Map',     tintHex: '#E2D4B4', notes: '3-panel accordion folded parchment city map topped by a beveled 4-color RPG waypoint pin.', build: buildMaps },
    { id: 'apple_music',         name: 'Apple Music',    group: 'on_the_move', tintName: 'Vinyl Sleeve',      tintHex: '#DE4059', notes: 'Coral-rose record sleeve with grooved obsidian vinyl disc peeking out & cream ♫.', build: buildAppleMusic },
    { id: 'sound_connect',       name: 'Sound Connect',  group: 'on_the_move', tintName: 'Studio Phones',     tintHex: '#3574E0', notes: 'Chunky over-ear headphones (amber left, cobalt right) with glowing acoustic wave bars.', build: buildSoundConnect },
    { id: 'solid_explorer',      name: 'Solid Explorer', group: 'quick',       tintName: 'Archivist Folder',  tintHex: '#346CD4', notes: 'Cobalt-steel dual-pane folder with peeking colored tabs, brass clasp & cream S mark.', build: buildSolidExplorer },
    { id: 'play_store',          name: 'Play Store',     group: 'quick',       tintName: 'Prism Satchel',     tintHex: '#F0E4C8', notes: 'Warm-ivory boutique tote with indigo trim and inset 4-facet luminous prism jewel.', build: buildPlayStore },
    { id: 'phone',               name: 'Phone',          group: 'dock',        tintName: 'Rotary Desk Phone', tintHex: '#34BA7D', notes: 'Charming retro emerald rotary telephone with arched cradle handset, brass prongs & cream dial.', build: buildPhone },
    { id: 'truecaller_messages', name: 'Messages',       group: 'dock',        tintName: 'Cyan Bubble',       tintHex: '#2B95DB', notes: 'Layered cerulean-cyan balloon with warm cream message bars & gold verified shield.', build: buildTruecallerMessages },
    { id: 'chrome',              name: 'Chrome',         group: 'dock',        tintName: 'Compass Sphere',    tintHex: '#EBB446', notes: 'Frameless 3D Bayer-shaded circular tri-color orb with cream collar & cobalt glass eye.', build: buildChrome },
    { id: 'camera',              name: 'Camera',         group: 'dock',        tintName: 'Rangefinder',       tintHex: '#384666', notes: 'Vintage gunmetal rangefinder chassis, brushed deck, amber finder & sapphire lens.', build: buildCamera },
    { id: 'settings',            name: 'Settings',       group: 'dock',        tintName: 'Switchboard',       tintHex: '#4968B0', notes: 'Twilight-indigo metal console with brass screws & chunky twin mechanical slider switches.', build: buildSettings }
  ];

  root.PIXEL_CITY_P0_ICONS = SPECS.map((s) => {
    const built = s.build();
    return {
      id: s.id,
      name: s.name,
      group: s.group,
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
