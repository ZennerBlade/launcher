/* ============================================================================
 * Obsidian Launcher — Theme #2: Nocturne 8-Bit
 * Shared 96×96 Diegetic Pixel-Art Sprite Toolkit (window.PixelSpriteLib)
 * Provides integer-pixel drawing primitives, Bayer 4×4 dithering, crisp
 * 5×7 / 3×5 pixel bitmap fonts, automatic 2px #070A14 contour outlining,
 * and subtle ground contact shadows.
 * ============================================================================ */
(function (root) {
  'use strict';

  const S = 96;
  const K = '#070A14';
  const X = '#0C1020';
  const CREAM_HI = '#FFF4DC';
  const CREAM = '#F0E4C8';
  const CREAM_SH = '#C7B89A';
  const BRASS_HI = '#FFD982';
  const BRASS = '#D9A146';
  const BRASS_SH = '#8C5E22';

  const BAYER4 = [
     0,  8,  2, 10,
    12,  4, 14,  6,
     3, 11,  1,  9,
    15,  7, 13,  5
  ];

  function dither(x, y, t, stops) {
    const sc = Math.max(0, Math.min(0.9999, t)) * (stops.length - 1);
    const i0 = Math.floor(sc);
    const i1 = Math.min(stops.length - 1, i0 + 1);
    const thr = (BAYER4[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
    return (sc - i0) > thr ? stops[i1] : stops[i0];
  }

  /* Crisp 5×7 bitmap font (uppercase + digits + basic symbols) */
  const FONT_5X7 = {
    'A': ['01110','10001','10001','11111','10001','10001','10001'],
    'B': ['11110','10001','10001','11110','10001','10001','11110'],
    'C': ['01111','10000','10000','10000','10000','10000','01111'],
    'D': ['11110','10001','10001','10001','10001','10001','11110'],
    'E': ['11111','10000','10000','11110','10000','10000','11111'],
    'F': ['11111','10000','10000','11110','10000','10000','10000'],
    'G': ['01111','10000','10000','10111','10001','10001','01111'],
    'H': ['10001','10001','10001','11111','10001','10001','10001'],
    'I': ['11111','00100','00100','00100','00100','00100','11111'],
    'J': ['00111','00010','00010','00010','10010','10010','01100'],
    'K': ['10001','10010','10100','11000','10100','10010','10001'],
    'L': ['10000','10000','10000','10000','10000','10000','11111'],
    'M': ['10001','11011','10101','10101','10001','10001','10001'],
    'N': ['10001','11001','10101','10011','10001','10001','10001'],
    'O': ['01110','10001','10001','10001','10001','10001','01110'],
    'P': ['11110','10001','10001','11110','10000','10000','10000'],
    'Q': ['01110','10001','10001','10001','10101','10010','01101'],
    'R': ['11110','10001','10001','11110','10100','10010','10001'],
    'S': ['01111','10000','10000','01110','00001','00001','11110'],
    'T': ['11111','00100','00100','00100','00100','00100','00100'],
    'U': ['10001','10001','10001','10001','10001','10001','01110'],
    'V': ['10001','10001','10001','10001','10001','01010','00100'],
    'W': ['10001','10001','10001','10101','10101','11011','10001'],
    'X': ['10001','10001','01010','00100','01010','10001','10001'],
    'Y': ['10001','10001','01010','00100','00100','00100','00100'],
    'Z': ['11111','00001','00010','00100','01000','10000','11111'],
    '0': ['01110','10001','10011','10101','11001','10001','01110'],
    '1': ['00100','01100','00100','00100','00100','00100','01110'],
    '2': ['01110','10001','00001','00110','01000','10000','11111'],
    '3': ['11110','00001','00001','01110','00001','00001','11110'],
    '4': ['00010','00110','01010','10010','11111','00010','00010'],
    '5': ['11111','10000','11110','00001','00001','10001','01110'],
    '6': ['01110','10000','10000','11110','10001','10001','01110'],
    '7': ['11111','00001','00010','00100','01000','01000','01000'],
    '8': ['01110','10001','10001','01110','10001','10001','01110'],
    '9': ['01110','10001','10001','01111','00001','00001','01110'],
    '+': ['00000','00100','00100','11111','00100','00100','00000'],
    '-': ['00000','00000','00000','11111','00000','00000','00000'],
    '&': ['01100','10010','10100','01000','10101','10010','01101'],
    '.': ['00000','00000','00000','00000','00000','01100','01100'],
    ':': ['00000','01100','01100','00000','01100','01100','00000'],
    '!': ['00100','00100','00100','00100','00100','00000','00100'],
    ' ': ['00000','00000','00000','00000','00000','00000','00000']
  };

  /* Compact 3×5 bitmap font for small badges / wordmarks */
  const FONT_3X5 = {
    'A': ['010','101','111','101','101'],
    'B': ['110','101','110','101','110'],
    'C': ['011','100','100','100','011'],
    'D': ['110','101','101','101','110'],
    'E': ['111','100','110','100','111'],
    'F': ['111','100','110','100','100'],
    'G': ['011','100','101','101','011'],
    'H': ['101','101','111','101','101'],
    'I': ['111','010','010','010','111'],
    'J': ['001','001','001','101','010'],
    'K': ['101','101','110','101','101'],
    'L': ['100','100','100','100','111'],
    'M': ['101','111','101','101','101'],
    'N': ['110','101','101','101','101'],
    'O': ['010','101','101','101','010'],
    'P': ['110','101','110','100','100'],
    'Q': ['010','101','101','011','001'],
    'R': ['110','101','110','101','101'],
    'S': ['011','100','010','001','110'],
    'T': ['111','010','010','010','010'],
    'U': ['101','101','101','101','111'],
    'V': ['101','101','101','101','010'],
    'W': ['101','101','101','111','101'],
    'X': ['101','101','010','101','101'],
    'Y': ['101','101','010','010','010'],
    'Z': ['111','001','010','100','111'],
    '0': ['111','101','101','101','111'],
    '1': ['010','110','010','010','111'],
    '2': ['110','001','010','100','111'],
    '3': ['110','001','010','001','110'],
    '4': ['101','101','111','001','001'],
    '5': ['111','100','110','001','110'],
    '6': ['011','100','111','101','111'],
    '7': ['111','001','010','010','010'],
    '8': ['111','101','111','101','111'],
    '9': ['111','101','111','001','110'],
    '+': ['000','010','111','010','000'],
    '-': ['000','000','111','000','000'],
    ' ': ['000','000','000','000','000']
  };

  function createSprite(paletteObj) {
    const palette = Object.assign({ K, X }, paletteObj);
    const buf = Array.from({ length: S }, () => new Array(S).fill('.'));

    const set = (x, y, ch) => {
      const ix = x | 0, iy = y | 0;
      if (ix >= 0 && ix < S && iy >= 0 && iy < S) buf[iy][ix] = ch;
    };
    const get = (x, y) => {
      const ix = x | 0, iy = y | 0;
      return (ix >= 0 && ix < S && iy >= 0 && iy < S) ? buf[iy][ix] : '.';
    };
    const fillRect = (x, y, w, h, chOrFn) => {
      const isFn = typeof chOrFn === 'function';
      for (let yy = Math.floor(y); yy < Math.ceil(y + h); yy++) {
        for (let xx = Math.floor(x); xx < Math.ceil(x + w); xx++) {
          const c = isFn ? chOrFn(xx, yy) : chOrFn;
          if (c && c !== '.') set(xx, yy, c);
        }
      }
    };
    const fillCircle = (cx, cy, r, chOrFn) => {
      const r2 = r * r;
      const isFn = typeof chOrFn === 'function';
      for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) {
        for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
          if ((x - cx) * (x - cx) + (y - cy) * (y - cy) <= r2) {
            const c = isFn ? chOrFn(x, y) : chOrFn;
            if (c && c !== '.') set(x, y, c);
          }
        }
      }
    };
    const clearCircle = (cx, cy, r) => {
      const r2 = r * r;
      for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) {
        for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
          if ((x - cx) * (x - cx) + (y - cy) * (y - cy) <= r2) set(x, y, '.');
        }
      }
    };
    const fillEllipse = (cx, cy, rx, ry, chOrFn) => {
      const isFn = typeof chOrFn === 'function';
      for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
        for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
          const nx = (x - cx) / rx, ny = (y - cy) / ry;
          if (nx * nx + ny * ny <= 1.0) {
            const c = isFn ? chOrFn(x, y) : chOrFn;
            if (c && c !== '.') set(x, y, c);
          }
        }
      }
    };
    const fillRoundRect = (x, y, w, h, r, chOrFn) => {
      const x0 = Math.floor(x), y0 = Math.floor(y);
      const x1 = Math.ceil(x + w - 1), y1 = Math.ceil(y + h - 1);
      const isFn = typeof chOrFn === 'function';
      for (let py = y0; py <= y1; py++) {
        for (let px = x0; px <= x1; px++) {
          let dx = 0, dy = 0;
          if (px < x0 + r) dx = x0 + r - px;
          else if (px > x1 - r) dx = px - (x1 - r);
          if (py < y0 + r) dy = y0 + r - py;
          else if (py > y1 - r) dy = py - (y1 - r);
          if (dx * dx + dy * dy <= r * r + 0.45) {
            const c = isFn ? chOrFn(px, py) : chOrFn;
            if (c && c !== '.') set(px, py, c);
          }
        }
      }
    };
    const drawLine = (x0, y0, x1, y1, ch, thick) => {
      const dx = x1 - x0, dy = y1 - y0;
      const steps = Math.max(Math.abs(dx), Math.abs(dy), 1) * 1.2;
      const r = (thick || 2) / 2;
      for (let i = 0; i <= steps; i++) {
        const px = x0 + (dx * i) / steps;
        const py = y0 + (dy * i) / steps;
        fillCircle(px, py, r, ch);
      }
    };
    const drawArc = (cx, cy, r, startDeg, endDeg, ch, thick) => {
      const steps = Math.max(12, Math.ceil(Math.abs(endDeg - startDeg) * r * 0.04));
      for (let i = 0; i <= steps; i++) {
        const a = ((startDeg + ((endDeg - startDeg) * i) / steps) * Math.PI) / 180;
        fillCircle(cx + Math.cos(a) * r, cy + Math.sin(a) * r, (thick || 2) / 2, ch);
      }
    };
    const fillPoly = (pts, chOrFn) => {
      const isFn = typeof chOrFn === 'function';
      let minY = S, maxY = -1;
      pts.forEach((p) => { if (p[1] < minY) minY = p[1]; if (p[1] > maxY) maxY = p[1]; });
      for (let y = Math.max(0, Math.floor(minY)); y <= Math.min(S - 1, Math.ceil(maxY)); y++) {
        const inter = [];
        for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
          const xi = pts[i][0], yi = pts[i][1];
          const xj = pts[j][0], yj = pts[j][1];
          if ((yi > y + 0.5) !== (yj > y + 0.5)) {
            inter.push(xi + ((y + 0.5 - yi) * (xj - xi)) / (yj - yi));
          }
        }
        inter.sort((a, b) => a - b);
        for (let k = 0; k < inter.length; k += 2) {
          if (inter[k + 1] === undefined) break;
          for (let x = Math.ceil(inter[k] - 0.1); x <= Math.floor(inter[k + 1] + 0.1); x++) {
            const c = isFn ? chOrFn(x, y) : chOrFn;
            if (c && c !== '.') set(x, y, c);
          }
        }
      }
    };
    /* Crisp bitmap text helper: font='5x7'|'3x5', align='center'|'left' */
    const drawPixelText = (text, cx, topY, scale, ch, opts) => {
      const o = opts || {};
      const font = o.font === '3x5' ? FONT_3X5 : FONT_5X7;
      const gw = o.font === '3x5' ? 3 : 5;
      const gap = o.gap != null ? o.gap : scale;
      const up = String(text || '').toUpperCase();
      const totalW = up.length * gw * scale + Math.max(0, up.length - 1) * gap;
      let cursorX = o.align === 'left' ? cx : Math.round(cx - totalW / 2);
      for (let i = 0; i < up.length; i++) {
        const glyph = font[up[i]] || font[' '];
        for (let ry = 0; ry < glyph.length; ry++) {
          for (let rx = 0; rx < gw; rx++) {
            if (glyph[ry][rx] === '1') {
              fillRect(cursorX + rx * scale, topY + ry * scale, scale, scale, ch);
            }
          }
        }
        cursorX += gw * scale + gap;
      }
    };

    /* Smooth classic curved diagonal telephone handset (centered at cx, cy) */
    const drawClassicHandset = (cx, cy, size, ch) => {
      const rOuter = size * 0.66;
      // Draw gentle diagonal arc from top-left to bottom-right
      const acx = cx + size * 0.34;
      const acy = cy - size * 0.34;
      const steps = 40;
      for (let i = 0; i <= steps; i++) {
        const deg = 138 + (i / steps) * 86; // smooth arc sweeping top-left -> bottom-right
        const a = (deg * Math.PI) / 180;
        const px = acx + Math.cos(a) * rOuter;
        const py = acy + Math.sin(a) * rOuter;
        // Slightly thicker at ear/mouth ends, sleeker across grip
        const t = Math.abs(i / steps - 0.5) * 2;
        const rad = size * (0.115 + t * 0.045);
        fillCircle(px, py, rad, ch);
      }
      // Sculpted rounded earpiece cap (top-left)
      const ea = (138 * Math.PI) / 180;
      const ex = acx + Math.cos(ea) * rOuter;
      const ey = acy + Math.sin(ea) * rOuter;
      fillCircle(ex + size * 0.07, ey - size * 0.05, size * 0.165, ch);
      // Sculpted rounded mouthpiece cap (bottom-right)
      const ma = (224 * Math.PI) / 180;
      const mx = acx + Math.cos(ma) * rOuter;
      const my = acy + Math.sin(ma) * rOuter;
      fillCircle(mx + size * 0.05, my - size * 0.07, size * 0.165, ch);
    };

    const applyOutline = (thickness, ch) => {
      const oc = ch || 'K';
      const th = thickness || 2;
      const toDraw = [];
      for (let y = 0; y < S; y++) {
        for (let x = 0; x < S; x++) {
          if (buf[y][x] !== '.') continue;
          let hit = false;
          for (let dy = -th; dy <= th && !hit; dy++) {
            for (let dx = -th; dx <= th && !hit; dx++) {
              if (dx * dx + dy * dy > th * th + 1) continue;
              const v = get(x + dx, y + dy);
              if (v !== '.' && v !== oc && v !== 'X') hit = true;
            }
          }
          if (hit) toDraw.push([x, y]);
        }
      }
      toDraw.forEach(([x, y]) => set(x, y, oc));
    };

    const applyGroundShadow = (cx, cy, rx, ry) => {
      for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
        for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
          if (get(x, y) !== '.') continue;
          const nx = (x - cx) / rx, ny = (y - cy) / ry;
          if (nx * nx + ny * ny <= 1.0 && ((x + y) & 1) === 0) set(x, y, 'X');
        }
      }
    };

    const finalize = () => {
      const grid = buf.map((r) => r.join(''));
      const rects = [];
      for (let y = 0; y < S; y++) {
        let x = 0;
        while (x < S) {
          const ch = grid[y][x];
          if (ch === '.') { x++; continue; }
          const color = palette[ch];
          if (!color) throw new Error(`Unmapped char "${ch}" at (${x},${y})`);
          let end = x + 1;
          while (end < S && grid[y][end] === ch) end++;
          rects.push(`<rect x="${x}" y="${y}" width="${end - x}" height="1" fill="${color}"/>`);
          x = end;
        }
      }
      return {
        palette,
        grid,
        svg: `<svg viewBox="0 0 ${S} ${S}" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">${rects.join('')}</svg>`
      };
    };

    return {
      set, get, fillRect, fillCircle, clearCircle, fillEllipse, fillRoundRect,
      drawLine, drawArc, fillPoly, drawPixelText, drawClassicHandset,
      applyOutline, applyGroundShadow, finalize
    };
  }

  root.PixelSpriteLib = {
    S, K, X, CREAM_HI, CREAM, CREAM_SH, BRASS_HI, BRASS, BRASS_SH,
    BAYER4, dither, createSprite
  };
})(typeof window !== 'undefined' ? window : globalThis);
