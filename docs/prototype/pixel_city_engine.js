/* ============================================================================
 * Obsidian Launcher — Theme #2: Nocturne 8-Bit (High-Detail v2 Upgrade)
 * Procedural 96-Color Indexed CLUT Palette-Cycling Pixel City Engine
 * Virtual Grid: 195 × 422 (exact 2× integer scale → 390 × 844 phone canvas)
 * Strict Painter's-Order Layering:
 *   1. Calm Bayer-dithered Sky + Stars + Moon/Sun + Clouds (strictly py >= 56)
 *   2. Far Misty Mountains + Distant Atmospheric Skyline
 *   3. Hero Midground Skyline (water tower, spire, clock, marquee, terraces)
 *   4. Arched Harbor Bridge + Gliding 2-Car Pixel Monorail
 *   5. Shimmering Bay Water Reflections
 *   6. OPAQUE Foreground Cliff, Lush Layered Foliage Clusters & Streetlamp
 *      (drawn strictly AFTER bay water — zero water leaking through trees!)
 *   7. Ultra-Dark Calm Basalt Dock Ground (locked dark across ALL times/weather)
 *   8. Foreground Weather Layer (rain/storm/snow drawn strictly ON TOP of ALL
 *      buildings, bridge, bay, and trees!)
 * Exposes window.PixelCityEngine.
 * ============================================================================ */
(function (root) {
  'use strict';

  const W = 195;
  const H = 422;
  const PALETTE_SIZE = 96;

  const BAYER4 = [
     0,  8,  2, 10,
    12,  4, 14,  6,
     3, 11,  1,  9,
    15,  7, 13,  5
  ];

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hexToRgb(hex) {
    const n = parseInt(hex.replace('#', ''), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgbToHex(rgb) {
    const h = (v) => clampByte(v).toString(16).padStart(2, '0');
    return '#' + h(rgb[0]) + h(rgb[1]) + h(rgb[2]);
  }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function lerpRgb(c1, c2, t) {
    return [
      Math.round(lerp(c1[0], c2[0], t)),
      Math.round(lerp(c1[1], c2[1], t)),
      Math.round(lerp(c1[2], c2[2], t))
    ];
  }
  function clampByte(v) { return v < 0 ? 0 : v > 255 ? 255 : (v | 0); }
  function packAbgr(r, g, b, a) {
    return ((a & 255) << 24) | ((b & 255) << 16) | ((g & 255) << 8) | (r & 255);
  }

  /* ==========================================================================
   * 96-COLOR NOCTURNE CLUT PALETTES (Single Curated Palette × 5 Times of Day)
   * Indices 58..61 (Basalt Dock Ground) are ALWAYS ultra-dark across every state
   * ========================================================================== */
  const NOCTURNE_PALETTES = {
      night: {
        sky: ['#050712', '#090D20', '#0F1532', '#161F45', '#1E2957', '#293469', '#384176', '#4E4F80'],
        stars: ['#1E2957', '#6070A0', '#BAC8EC', '#FFFFFF'],
        mtn: ['#1B2246', '#26305E', '#333C6B'],
        dist: ['#131936', '#1D254B', '#28325E'],
        mid: ['#0D1229', '#151D3B', '#25305C'],
        fg: ['#090D1E', '#11182E', '#2A355C'],
        winA: ['#704B20', '#B37A30', '#E8AE4C', '#FFE499'],
        winB: ['#455A82', '#6C84AB', '#D18E52', '#F7C27C'],
        winOff: ['#0A0F22', '#17203F'],
        beacon: ['#4A1922', '#942838', '#E0414B', '#FF998C'],
        waterBase: ['#070B1C', '#0D142E', '#172246'],
        waterShim: ['#273562', '#4D5D8E', '#9E7E54', '#E8BC6B'],
        celestial: ['#CED8F2', '#F2F6FF', '#444F80'],
        cloud: ['#232C54', '#3B4573', '#151B38'],
        cliff: ['#384370', '#181F3B', '#0E1326'],
        foliage: ['#060A14', '#0C1720', '#162930', '#274447'], // 4-tone deep twilight leaves
        basalt: ['#05070E', '#070A13', '#090D18', '#0C111E'],
        bridge: ['#181F38', '#263052', '#3B4770', '#FFD88A'],
        lamp: ['#FFEAA8', '#E8A53D'],
        mono: ['#495885', '#FFE08A'],
        weather: ['#DCEBFF', '#7E98C9'],
        accent: ['#F6FBFF', '#FFE699'],
        isDay: false, moonPhase: 'moon', winLitProb: 0.72
      },
      midnight: {
        sky: ['#020308', '#040610', '#070B1C', '#0C1129', '#111836', '#172144', '#1F2B52', '#283660'],
        stars: ['#111836', '#4F6194', '#A8BBE6', '#FFFFFF'],
        mtn: ['#0F152E', '#172042', '#202C56'],
        dist: ['#0A0E20', '#121933', '#1A2444'],
        mid: ['#060916', '#0B1024', '#192244'],
        fg: ['#040610', '#080C1B', '#1F2849'],
        winA: ['#4A3114', '#855822', '#C78E38', '#F2C977'],
        winB: ['#2A3B5E', '#4C6490', '#966538', '#D1A064'],
        winOff: ['#050712', '#0F152B'],
        beacon: ['#3D121A', '#871E2E', '#D63240', '#FF857A'],
        waterBase: ['#03050D', '#070B1A', '#0E152E'],
        waterShim: ['#1B264B', '#354575', '#70593B', '#B89150'],
        celestial: ['#DCE4F7', '#F4F7FF', '#28355E'],
        cloud: ['#141B36', '#212B4F', '#0C1022'],
        cliff: ['#283358', '#11172E', '#080C1A'],
        foliage: ['#04070E', '#09101A', '#111D26', '#1D333B'],
        basalt: ['#04050B', '#060810', '#080A14', '#0A0D19'],
        bridge: ['#10162B', '#1C2544', '#2F3D66', '#E8C26E'],
        lamp: ['#FFDE8A', '#CC8A2C'],
        mono: ['#33416B', '#F0C460'],
        weather: ['#CCE0FF', '#627AAA'],
        accent: ['#EEF6FF', '#F2DF94'],
        isDay: false, moonPhase: 'moon', winLitProb: 0.36
      },
      dawn: {
        sky: ['#161B38', '#22274D', '#38325E', '#5E416B', '#8E566E', '#C4776B', '#E8A579', '#FAD49B'],
        stars: ['#38325E', '#625680', '#9989AC', '#E8D8D8'],
        mtn: ['#4A3B5E', '#75536C', '#9E6E78'],
        dist: ['#2C2847', '#4B3C5E', '#6D5270'],
        mid: ['#181930', '#272644', '#584461'],
        fg: ['#101222', '#1D1D33', '#52405C'],
        winA: ['#6E4A24', '#A86E32', '#E0A148', '#FFD88A'],
        winB: ['#64739E', '#9098BD', '#DB9B6C', '#F7C99E'],
        winOff: ['#24223B', '#484163'],
        beacon: ['#4A1922', '#942838', '#DF4249', '#FFA094'],
        waterBase: ['#181A33', '#2E2A4A', '#5E4460'],
        waterShim: ['#6E516A', '#AE736C', '#E8A579', '#FCE0AA'],
        celestial: ['#FFF3CF', '#FFC782', '#E8926E'],
        cloud: ['#996873', '#D9A18E', '#543C59'],
        cliff: ['#705268', '#241F36', '#111021'],
        foliage: ['#0B1018', '#152224', '#263B33', '#49614C'],
        basalt: ['#060810', '#080A14', '#0B0D18', '#0F1120'],
        bridge: ['#242238', '#3F3452', '#705268', '#FFE099'],
        lamp: ['#FFD987', '#CF8F34'],
        mono: ['#6B5B82', '#FFE099'],
        weather: ['#F2E8FA', '#A894BA'],
        accent: ['#FFF6F2', '#1B1A2C'],
        isDay: false, moonPhase: 'sun', winLitProb: 0.44
      },
      day: {
        sky: ['#2A66AD', '#3678C4', '#468BD4', '#5B9FE0', '#74B2E8', '#90C6F0', '#B0D9F5', '#D6ECFA'],
        stars: ['#2A66AD', '#3678C4', '#468BD4', '#5B9FE0'],
        mtn: ['#6B93BA', '#8FB2D1', '#B2CFE6'],
        dist: ['#4B7096', '#6D91B3', '#8EAFCC'],
        mid: ['#2C4563', '#3E5E82', '#6F93B5'],
        fg: ['#1D2E45', '#2B425E', '#587899'],
        winA: ['#7098BA', '#90B5D4', '#B5D3EB', '#E0F0FA'],
        winB: ['#547C9E', '#7AA2C2', '#A6CBE3', '#CBE5F5'],
        winOff: ['#273F5C', '#4D7296'],
        beacon: ['#6E2930', '#A83842', '#D94854', '#FF999E'],
        waterBase: ['#1E4A7D', '#2D629C', '#4782B8'],
        waterShim: ['#5690C4', '#7EB2DE', '#B0D9F5', '#ECF6FC'],
        celestial: ['#FFFFFF', '#FFF3B0', '#FCD977'],
        cloud: ['#EBF5FC', '#FFFFFF', '#A9C8E0'],
        cliff: ['#567796', '#1A2638', '#0D1422'],
        foliage: ['#0A1712', '#153322', '#265734', '#4E8A4F'], // lush sunlit emerald foliage!
        basalt: ['#060810', '#080B14', '#0A0E19', '#0D1220'],
        bridge: ['#2C3E57', '#445C7A', '#6D88A8', '#D6ECFA'],
        lamp: ['#EBF2F7', '#B2C4D4'],
        mono: ['#DCEBFF', '#243C5C'],
        weather: ['#FFFFFF', '#B2CFE6'],
        accent: ['#FFFFFF', '#182436'],
        isDay: true, moonPhase: 'sun', winLitProb: 0.22
      },
      sunset: {
        sky: ['#1B1638', '#331F4E', '#5E2B5C', '#913E5E', '#C45B56', '#E58352', '#F5B062', '#FCE090'],
        stars: ['#331F4E', '#57366B', '#8F5B84', '#E0BAC0'],
        mtn: ['#522A4E', '#823D52', '#AD5A5B'],
        dist: ['#321E3D', '#572E47', '#7A4252'],
        mid: ['#1B1329', '#2B1B38', '#6B394F'],
        fg: ['#120D1F', '#1F142B', '#6E3B4A'],
        winA: ['#7D411A', '#C46C2B', '#F09D3E', '#FFE28A'],
        winB: ['#573C63', '#8A5670', '#E07F4C', '#FFC27D'],
        winOff: ['#1C142B', '#3E2747'],
        beacon: ['#4F151D', '#A62332', '#EB3E4A', '#FFA18F'],
        waterBase: ['#1E1433', '#3D2247', '#733850'],
        waterShim: ['#823D52', '#C7654E', '#F09D54', '#FCE090'],
        celestial: ['#FFF8D6', '#FFC864', '#F07D4F'],
        cloud: ['#BA5C59', '#F2A679', '#59294B'],
        cliff: ['#8A4754', '#24162E', '#110C1D'],
        foliage: ['#0B0D14', '#1A1C21', '#332F2B', '#6B4E3C'], // warm amber-rimmed dusk foliage
        basalt: ['#060810', '#080A14', '#0B0D18', '#0F1120'],
        bridge: ['#241730', '#4A2B45', '#824652', '#FFE08A'],
        lamp: ['#FFE89E', '#F09D3E'],
        mono: ['#6E4161', '#FFE08A'],
        weather: ['#FFF0E0', '#C4948B'],
        accent: ['#FFF8E8', '#1A1124'],
        isDay: false, moonPhase: 'sun', winLitProb: 0.80
      }
  };

  function resolvePaletteSpec(time) {
    return NOCTURNE_PALETTES[time] || NOCTURNE_PALETTES.night;
  }

  function buildClut(spec) {
    const clut = new Array(PALETTE_SIZE).fill(null).map(() => [0, 0, 0]);
    const put = (i, hex) => { clut[i] = hexToRgb(hex); };
    for (let i = 0; i < 8; i++) put(i, spec.sky[i]);                 // 0..7   sky
    for (let i = 0; i < 4; i++) put(8 + i, spec.stars[i]);           // 8..11  stars (cycle)
    for (let i = 0; i < 3; i++) put(12 + i, spec.mtn[i]);            // 12..14 mountains
    for (let i = 0; i < 3; i++) put(15 + i, spec.dist[i]);           // 15..17 distant skyline
    for (let i = 0; i < 3; i++) put(18 + i, spec.mid[i]);            // 18..20 hero mid towers
    for (let i = 0; i < 3; i++) put(21 + i, spec.fg[i]);             // 21..23 hero fg towers
    for (let i = 0; i < 4; i++) put(24 + i, spec.winA[i]);           // 24..27 winA (cycle)
    for (let i = 0; i < 4; i++) put(28 + i, spec.winB[i]);           // 28..31 winB (cycle)
    put(32, spec.winOff[0]); put(33, spec.winOff[1]);                // 32..33 unlit panes
    for (let i = 0; i < 4; i++) put(34 + i, spec.beacon[i]);         // 34..37 beacons/marquee (cycle)
    for (let i = 0; i < 4; i++) put(38 + i, spec.waterShim[i]);      // 38..41 bay shimmer (cycle)
    for (let i = 0; i < 3; i++) put(42 + i, spec.waterBase[i]);      // 42..44 bay depth
    for (let i = 0; i < 3; i++) put(45 + i, spec.celestial[i]);      // 45..47 moon/sun
    for (let i = 0; i < 3; i++) put(48 + i, spec.cloud[i]);          // 48..50 clouds
    for (let i = 0; i < 3; i++) put(51 + i, spec.cliff[i]);          // 51..53 cliff edge
    for (let i = 0; i < 4; i++) put(54 + i, spec.foliage[i]);        // 54..57 lush foliage
    for (let i = 0; i < 4; i++) put(58 + i, spec.basalt[i]);         // 58..61 locked dark basalt dock
    for (let i = 0; i < 4; i++) put(62 + i, spec.bridge[i]);         // 62..65 arched bridge + lamp
    put(66, spec.lamp[0]); put(67, spec.lamp[1]);                    // 66..67 streetlamp glow
    put(68, spec.mono[0]); put(69, spec.mono[1]);                    // 68..69 monorail
    put(70, spec.weather[0]); put(71, spec.weather[1]);              // 70..71 rain/snow
    put(72, spec.accent[0]); put(73, spec.accent[1]);                // 72..73 lightning/bird
    return clut;
  }

  /* ==========================================================================
   * SCENE GEOMETRY — 195 × 422 HIGH-DETAIL PORTRAIT OVERLOOK
   * ========================================================================== */
  const HORIZON_Y = 204;
  const BRIDGE_Y = 190;
  const BAY_BOTTOM_Y = 238;

  const CLIFF_PROFILE = (function () {
    const arr = new Uint8Array(W);
    for (let x = 0; x < W; x++) {
      let y = 230;
      if (x < 34) y = 224 + Math.floor(x / 10);
      else if (x < 64) y = 228 + (x > 48 ? 2 : 0);
      else if (x < 130) y = 232 + ((x > 80 && x < 115) ? 2 : 0); // wide bay vista window!
      else if (x < 162) y = 229 - Math.floor((x - 130) / 14);
      else y = 224 - Math.floor((x - 162) / 18);
      if ((x % 11 === 4) && x > 32 && x < 162) y -= 1;
      arr[x] = y;
    }
    return arr;
  })();

  const HERO_TOWERS = [
    { x: 0,   w: 22, top: 136, kind: 'watertower', shade: 'mid' },
    { x: 23,  w: 20, top: 114, kind: 'setback',    shade: 'fg'  },
    { x: 45,  w: 24, top: 100, kind: 'spire',      shade: 'mid' },
    { x: 71,  w: 30, top: 146, kind: 'marquee',    shade: 'fg'  },
    { x: 103, w: 24, top: 108, kind: 'clock',      shade: 'mid' },
    { x: 129, w: 26, top: 128, kind: 'terrace',    shade: 'fg'  },
    { x: 157, w: 24, top: 112, kind: 'citadel',    shade: 'mid' },
    { x: 182, w: 14, top: 150, kind: 'harbor',     shade: 'fg'  }
  ];

  const ROOF_MAP = new Int16Array(W).fill(-1);

  /* Reusable painterly foliage cluster helper (Mark Ferrari-style rounded leaf clumps) */
  function stampLeafCluster(setPx, rng, cx, cy, rx, ry, baseIdx) {
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
      for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
        const nx = (x - cx) / rx, ny = (y - cy) / ry;
        const d2 = nx * nx + ny * ny;
        if (d2 > 1.0 + (rng() * 0.24 - 0.12)) continue;
        // Directional upper-right sky lighting + organic dithered shade
        const light = (-ny * 0.72 + nx * 0.35) + (rng() * 0.35 - 0.17);
        let c = baseIdx + 1;
        if (light > 0.56) c = baseIdx + 3;      // bright rim highlight leaf
        else if (light > 0.14) c = baseIdx + 2; // midtone leaf
        else if (light < -0.35) c = baseIdx;    // deep underside shadow
        setPx(x, y, c);
      }
    }
  }

  function buildStaticScene(winLitProb, seed) {
    const buf = new Uint8Array(W * H);
    const rng = mulberry32(seed || 20261224);
    ROOF_MAP.fill(-1);

    const setPx = (x, y, c) => {
      const ix = x | 0, iy = y | 0;
      if (ix >= 0 && ix < W && iy >= 0 && iy < H) buf[iy * W + ix] = c;
    };
    const fillRect = (x, y, w, h, c) => {
      for (let yy = y; yy < y + h; yy++)
        for (let xx = x; xx < x + w; xx++) setPx(xx, yy, c);
    };

    /* 1. Ordered 4×4 Bayer-dithered Sky Canopy (py = 0..HORIZON_Y) */
    for (let y = 0; y < HORIZON_Y; y++) {
      const t = (y / (HORIZON_Y - 1)) * 7;
      const i0 = Math.floor(t), i1 = Math.min(7, i0 + 1);
      const frac = t - i0;
      const rowOff = (y & 3) * 4;
      for (let x = 0; x < W; x++) {
        const thr = (BAYER4[rowOff + (x & 3)] + 0.5) / 16;
        setPx(x, y, frac > thr ? i1 : i0);
      }
    }

    /* 2. Twinkling Starfield (gentle density, clear behind At a Glance) */
    for (let i = 0; i < 120; i++) {
      const sx = Math.floor(rng() * (W - 6)) + 3;
      const sy = Math.floor(rng() * 142) + 6;
      if (sy < 22) continue;
      if (sy < 54 && sx < 130 && rng() < 0.78) continue;
      const g = 8 + Math.floor(rng() * 4);
      setPx(sx, sy, g);
      if (i % 14 === 0 && sy > 28 && sy < 124) {
        const arm = 8 + ((g + 2) & 3);
        setPx(sx - 1, sy, arm); setPx(sx + 1, sy, arm);
        setPx(sx, sy - 1, arm); setPx(sx, sy + 1, arm);
      }
    }

    /* 3. Far Misty Mountain Ridges */
    for (let x = 0; x < W; x++) {
      const ridge =
        Math.sin(x * 0.036 + 0.5) * 14 +
        Math.sin(x * 0.085 + 2.0) * 6 +
        Math.cos(x * 0.021) * 8;
      const topY = Math.round(166 - Math.abs(ridge));
      for (let y = topY; y < HORIZON_Y; y++) {
        if (y === topY) setPx(x, y, 14);
        else if (y - topY < 5) setPx(x, y, 13);
        else setPx(x, y, 12);
      }
    }

    /* 4. Distant Background Skyline Layer */
    let dx = 0;
    while (dx < W) {
      const bw = 9 + Math.floor(rng() * 13);
      const bh = 28 + Math.floor(rng() * 52);
      const topY = HORIZON_Y - bh;
      for (let y = topY; y < HORIZON_Y; y++) {
        for (let x = dx; x < Math.min(W, dx + bw); x++) {
          setPx(x, y, (y === topY || x === dx + bw - 1) ? 17 : (y - topY < 3 ? 16 : 15));
        }
      }
      for (let wy = topY + 5; wy < HORIZON_Y - 14; wy += 6) {
        for (let wx = dx + 2; wx < Math.min(W - 2, dx + bw - 2); wx += 3) {
          if (rng() < winLitProb * 0.28) setPx(wx, wy, rng() < 0.72 ? 24 : 28);
        }
      }
      dx += bw + (rng() < 0.35 ? 3 : 0);
    }

    /* 5. Hero Midground City Skyline */
    HERO_TOWERS.forEach((b, idx) => {
      const dark = b.shade === 'fg' ? 21 : 18;
      const body = b.shade === 'fg' ? 22 : 19;
      const edge = b.shade === 'fg' ? 23 : 20;

      for (let rx = b.x; rx < Math.min(W, b.x + b.w); rx++) ROOF_MAP[rx] = b.top;

      fillRect(b.x, b.top, b.w, HORIZON_Y - b.top, body);
      fillRect(b.x, b.top, 3, HORIZON_Y - b.top, dark);
      fillRect(b.x + b.w - 2, b.top, 2, HORIZON_Y - b.top, edge);
      fillRect(b.x, b.top, b.w, 2, edge);
      fillRect(b.x, b.top + 2, b.w, 1, dark);

      if (b.kind === 'watertower') {
        fillRect(b.x + 6, b.top - 4, 2, 4, dark);
        fillRect(b.x + 13, b.top - 4, 2, 4, dark);
        fillRect(b.x + 4, b.top - 13, 12, 9, body);
        fillRect(b.x + 4, b.top - 13, 2, 9, dark);
        fillRect(b.x + 14, b.top - 13, 2, 9, edge);
        fillRect(b.x + 5, b.top - 15, 10, 2, edge);
        fillRect(b.x + 8, b.top - 17, 4, 2, edge);
        for (let rx = b.x + 4; rx <= b.x + 15; rx++) ROOF_MAP[rx] = b.top - 15;
      } else if (b.kind === 'setback') {
        fillRect(b.x + 3, b.top - 9, b.w - 6, 9, body);
        fillRect(b.x + 3, b.top - 9, b.w - 6, 2, edge);
        fillRect(b.x + 7, b.top - 18, 2, 9, edge);
        setPx(b.x + 7, b.top - 19, 36); setPx(b.x + 8, b.top - 19, 36);
        for (let rx = b.x + 3; rx < b.x + b.w - 3; rx++) ROOF_MAP[rx] = b.top - 9;
      } else if (b.kind === 'spire') {
        fillRect(b.x + 3, b.top - 8, b.w - 6, 8, body);
        fillRect(b.x + 3, b.top - 8, b.w - 6, 2, edge);
        fillRect(b.x + 7, b.top - 16, b.w - 14, 8, body);
        fillRect(b.x + 7, b.top - 16, b.w - 14, 2, edge);
        fillRect(b.x + 11, b.top - 30, 2, 14, dark);
        setPx(b.x + 12, b.top - 30, edge);
        fillRect(b.x + 11, b.top - 32, 2, 2, 34);
        for (let rx = b.x + 3; rx < b.x + b.w - 3; rx++) ROOF_MAP[rx] = b.top - 8;
        for (let rx = b.x + 7; rx < b.x + b.w - 7; rx++) ROOF_MAP[rx] = b.top - 16;
      } else if (b.kind === 'marquee') {
        fillRect(b.x + 5, b.top - 3, 2, 3, dark);
        fillRect(b.x + b.w - 7, b.top - 3, 2, 3, dark);
        fillRect(b.x + 3, b.top - 10, b.w - 6, 8, 21);
        fillRect(b.x + 3, b.top - 10, b.w - 6, 1, edge);
        for (let mx = b.x + 5; mx < b.x + b.w - 5; mx++) {
          const c = 34 + ((mx - b.x) & 3);
          setPx(mx, b.top - 7, c);
          setPx(mx, b.top - 6, c);
          if (mx % 3 !== 0) setPx(mx, b.top - 4, 24 + ((mx + 1) & 3));
        }
        for (let rx = b.x + 3; rx < b.x + b.w - 3; rx++) ROOF_MAP[rx] = b.top - 10;
      } else if (b.kind === 'clock') {
        fillRect(b.x + 2, b.top - 8, b.w - 4, 8, body);
        fillRect(b.x + 2, b.top - 8, b.w - 4, 2, edge);
        fillRect(b.x + 5, b.top - 13, b.w - 10, 5, dark);
        fillRect(b.x + 5, b.top - 13, b.w - 10, 1, edge);
        // Symmetrical 9×9 pixel circular dial (hands drawn live in renderFrame)
        const clkX = b.x + 12, clkY = b.top + 7;
        for (let cdy = -4; cdy <= 4; cdy++) {
          for (let cdx = -4; cdx <= 4; cdx++) {
            const cd2 = cdx * cdx + cdy * cdy;
            if (cd2 <= 18) setPx(clkX + cdx, clkY + cdy, 27);
            else if (cd2 <= 22) setPx(clkX + cdx, clkY + cdy, 21);
          }
        }
        fillRect(b.x + 11, b.top - 22, 2, 9, edge);
        fillRect(b.x + 11, b.top - 24, 2, 2, 36);
        for (let rx = b.x + 2; rx < b.x + b.w - 2; rx++) ROOF_MAP[rx] = b.top - 8;
      } else if (b.kind === 'terrace') {
        fillRect(b.x + 3, b.top - 5, 8, 5, dark);
        fillRect(b.x + 14, b.top - 7, 8, 7, body);
        fillRect(b.x + 14, b.top - 7, 8, 2, edge);
        fillRect(b.x + 20, b.top - 16, 1, 9, edge);
        fillRect(b.x + 20, b.top - 18, 2, 2, 35);
      } else if (b.kind === 'citadel') {
        for (let step = 0; step < 12; step++) {
          const yy = b.top - step;
          const sw = b.w - step * 1.4;
          fillRect(b.x, yy, Math.max(5, Math.round(sw)), 1, step === 11 ? edge : body);
          setPx(b.x + Math.max(5, Math.round(sw)) - 1, yy, edge);
        }
        fillRect(b.x + 4, b.top - 20, 2, 8, edge);
        fillRect(b.x + 4, b.top - 22, 2, 2, 34);
        ROOF_MAP[b.x + 3] = b.top - 11;
      }

      // Rich high-res window grids (2×2 / 3×2 pixel panes)
      const startX = b.x + 4, endX = b.x + b.w - 3;
      const fStep = idx % 2 === 0 ? 6 : 5;
      for (let wy = b.top + (b.kind === 'clock' ? 14 : 6); wy < BRIDGE_Y - 5; wy += fStep) {
        const floorActive = rng() < (winLitProb * 1.05 + 0.12);
        for (let wx = startX; wx < endX; wx += 4) {
          if (wx + 2 >= endX) continue;
          const r = rng();
          if (floorActive && r < winLitProb) {
            const warm = r < winLitProb * 0.78;
            const grp = warm ? (24 + Math.floor(rng() * 4)) : (28 + Math.floor(rng() * 4));
            fillRect(wx, wy, 2, 2, grp);
            if (fStep === 6) setPx(wx + 1, wy + 2, warm ? 24 + ((grp + 1) & 3) : grp);
          } else {
            fillRect(wx, wy, 2, 2, ((wx + wy) % 3 === 0) ? 33 : 32);
          }
        }
      }
    });

    /* 6. Iconic Arched Harbor Bridge (echoes classic RPG stone bridge silhouette!) */
    fillRect(0, BRIDGE_Y, W, 2, 64);      // crisp top deck rim
    fillRect(0, BRIDGE_Y + 2, W, 3, 63);  // deck body
    fillRect(0, BRIDGE_Y + 5, W, 2, 62);  // underside shadow
    // Repeating stone arches across the bay
    const archSpan = 34;
    for (let ax = 0; ax < W + archSpan; ax += archSpan) {
      // Pier column
      fillRect(ax - 3, BRIDGE_Y + 5, 6, HORIZON_Y - BRIDGE_Y - 5, 62);
      fillRect(ax + 1, BRIDGE_Y + 5, 2, HORIZON_Y - BRIDGE_Y - 5, 63);
      // Warm bridge pier lamp
      if (ax > 8 && ax < W - 8) {
        fillRect(ax - 1, BRIDGE_Y - 3, 2, 3, 63);
        fillRect(ax - 1, BRIDGE_Y - 4, 2, 2, 65);
      }
      // Underside arch curve carved smoothly
      for (let ox = 3; ox < archSpan - 3; ox++) {
        const nx = (ox - archSpan / 2) / (archSpan / 2 - 2);
        if (Math.abs(nx) <= 1) {
          const drop = Math.round((1 - Math.sqrt(1 - nx * nx)) * 8);
          fillRect(ax + ox, BRIDGE_Y + 5, 1, drop + 1, 63);
          setPx(ax + ox, BRIDGE_Y + 5 + drop + 1, 62);
        }
      }
    }

    /* 7. Clean Bay Water Base (dynamic reflections composited in renderFrame) */
    for (let y = HORIZON_Y; y < BAY_BOTTOM_Y; y++) {
      const depth = (y - HORIZON_Y) / (BAY_BOTTOM_Y - HORIZON_Y);
      const baseIdx = depth < 0.28 ? 44 : depth < 0.62 ? 43 : 42;
      const rowOff = (y & 3) * 4;
      for (let x = 0; x < W; x++) {
        const bayer = BAYER4[rowOff + (x & 3)] / 16;
        const col = (depth < 0.35 && bayer > 0.64) ? 43 : baseIdx;
        setPx(x, y, col);
      }
    }

    /* 8. OPAQUE Foreground Cliff Overlook & Ultra-Dark Basalt Dock Ground
     *    Drawn STRICTLY AFTER bay water so ZERO water ever bleeds in front! */
    for (let x = 0; x < W; x++) {
      const cy = CLIFF_PROFILE[x];
      setPx(x, cy, 51);
      setPx(x, cy + 1, (x % 3 === 0) ? 52 : 53);
      fillRect(x, cy + 2, 1, 4, (x % 5 === 1) ? 52 : 53);
      for (let y = cy + 6; y < H; y++) {
        const d = (y - (cy + 6)) / 52;
        const thr = (BAYER4[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
        let idx = 58;
        if (d < 0.25) idx = thr > 0.45 ? 61 : 60;
        else if (d < 0.58) idx = thr > 0.52 ? 60 : 59;
        else if (d < 1.1) idx = thr > 0.62 ? 59 : 58;
        setPx(x, y, idx);
      }
    }

    /* 9. Lush Mark Ferrari-Inspired Layered Foliage Framing Left & Right
     *    STRICTLY OPAQUE in front of bay water & bridge! */
    // Left cliff overhanging pine + clustered foliage canopy
    const leftTrunks = [
      { cx: 11, base: CLIFF_PROFILE[11], h: 28 },
      { cx: 24, base: CLIFF_PROFILE[24], h: 20 }
    ];
    leftTrunks.forEach((t) => {
      fillRect(t.cx - 1, t.base - 6, 3, 7, 54);
      for (let i = 0; i < 6; i++) {
        const ry = t.base - 7 - i * (t.h / 6);
        const rx = Math.max(3, 10 - i * 1.4);
        stampLeafCluster(setPx, rng, t.cx, ry, rx, 4.4, 54);
      }
    });
    // Lush overhanging foreground left bank bushes hugging cliff edge (solid!)
    stampLeafCluster(setPx, rng, 6,  228, 12, 8, 54);
    stampLeafCluster(setPx, rng, 18, 232, 10, 7, 54);
    stampLeafCluster(setPx, rng, 30, 231, 8,  6, 54);
    stampLeafCluster(setPx, rng, 4,  218, 8,  7, 54);

    // Right overlook wrought-iron railing anchored to cliff profile + warm sodium streetlamp + bush cluster
    for (let rx = 162; rx < W; rx++) {
      const cy = CLIFF_PROFILE[rx];
      setPx(rx, cy - 5, 52);
      setPx(rx, cy - 2, 53);
    }
    for (let rx = 164; rx < W; rx += 7) {
      fillRect(rx, CLIFF_PROFILE[rx] - 5, 1, 6, 54);
    }
    const lx = 176, ly = CLIFF_PROFILE[lx];
    fillRect(lx, ly - 22, 2, 22, 54);
    fillRect(lx - 4, ly - 22, 5, 1, 52);
    fillRect(lx - 5, ly - 20, 4, 3, 66);
    setPx(lx - 6, ly - 19, 67); setPx(lx - 1, ly - 19, 67);
    setPx(lx - 4, ly - 17, 67); setPx(lx - 3, ly - 17, 67);

    // Right corner lush bushes
    stampLeafCluster(setPx, rng, 190, 224, 10, 8, 54);
    stampLeafCluster(setPx, rng, 185, 212, 9,  7, 54);
    stampLeafCluster(setPx, rng, 179, 230, 9,  6, 54);

    return buf;
  }

  /* ==========================================================================
   * ENGINE INSTANCE
   * ========================================================================== */
  function createEngine(canvas, initialOpts) {
    const ctx = canvas.getContext('2d', { alpha: false });
    canvas.width = W;
    canvas.height = H;
    ctx.imageSmoothingEnabled = false;

    const imageData = ctx.createImageData(W, H);
    const out32 = new Uint32Array(imageData.data.buffer);

    let state = Object.assign({
      time: 'night',
      weather: 'clear',
      holiday: 'none',
      celestialProgress: null,
      minuteOfDay: 180,
      moonPhase: 0.5,
      southernHemisphere: false,
      fps: 8
    }, initialOpts || {});
    let tick = 0;
    let timerId = null;
    let lastBlitMs = 0;
    let baseSpec = resolvePaletteSpec(state.time);
    let staticBuf = buildStaticScene(baseSpec.winLitProb, 20261224);

    /* Clouds strictly below At a Glance (py >= 58) */
    const clouds = [
      { x: 20,  y: 66, w: 38, h: 10, speed: 0.22 },
      { x: 112, y: 58, w: 34, h: 9,  speed: 0.16 },
      { x: 64,  y: 84, w: 46, h: 11, speed: 0.26 },
      { x: 160, y: 88, w: 36, h: 9,  speed: 0.18 },
      { x: -18, y: 74, w: 40, h: 10, speed: 0.21 }
    ];

    const prng = mulberry32(99173);
    /* Three-depth atmospheric rain streaks (0 = far behind hero towers, 1 = mid behind cliff/trees, 2 = sparse near full-height) */
    const rainDrops = Array.from({ length: 112 }, (_, i) => {
      const depth = i < 40 ? 0 : (i < 84 ? 1 : 2);
      return {
        depth,
        x: Math.floor(prng() * W),
        y: Math.floor(prng() * (depth === 2 ? H : 234)),
        spd: depth === 0 ? (3 + Math.floor(prng() * 2)) : (depth === 1 ? (5 + Math.floor(prng() * 3)) : (8 + Math.floor(prng() * 4))),
        len: depth === 0 ? (3 + Math.floor(prng() * 2)) : (depth === 1 ? (5 + Math.floor(prng() * 2)) : (7 + Math.floor(prng() * 3))),
        near: depth === 2
      };
    });
    const snowFlakes = Array.from({ length: 76 }, () => ({
      x: prng() * W,
      y: prng() * 234,
      spd: 0.9 + prng() * 1.1,
      phase: prng() * Math.PI * 2,
      big: prng() < 0.3
    }));
    const birds = [
      { x: 30, y: 78, spd: 0.55 },
      { x: 40, y: 72, spd: 0.55 },
      { x: 49, y: 82, spd: 0.55 }
    ];

    function rotateSlice(arr, start, len, shift) {
      const copy = new Array(len);
      for (let i = 0; i < len; i++) copy[i] = arr[start + ((i + shift) % len)];
      for (let i = 0; i < len; i++) arr[start + i] = copy[i];
    }

    function computeTickClut(t, lightningFlash) {
      const clut = buildClut(baseSpec);
      if (state.weather === 'storm' && !lightningFlash) {
        const stormTint = [10, 14, 24];
        for (let i = 0; i < 58; i++) {
          if (i >= 24 && i <= 37) continue;
          clut[i] = lerpRgb(clut[i], stormTint, 0.34);
        }
      } else if (state.weather === 'cloudy') {
        const cloudTint = baseSpec.isDay ? [150, 168, 186] : [18, 22, 36];
        for (let i = 0; i < 8; i++) clut[i] = lerpRgb(clut[i], cloudTint, baseSpec.isDay ? 0.34 : 0.24);
      }
      // Indexed palette cycling banks
      rotateSlice(clut, 8,  4, Math.floor(t / 3) % 4);
      rotateSlice(clut, 24, 4, Math.floor(t / 9) % 4);
      rotateSlice(clut, 28, 4, Math.floor((t + 4) / 11) % 4);
      rotateSlice(clut, 34, 4, Math.floor(t / 4) % 4);
      rotateSlice(clut, 38, 4, Math.floor(t / 2) % 4);

      if (lightningFlash) {
        const flashColor = [225, 238, 255];
        for (let i = 0; i < 8; i++) clut[i] = lerpRgb(clut[i], flashColor, 0.72);
        clut[12] = lerpRgb(clut[12], flashColor, 0.45);
        clut[14] = lerpRgb(clut[14], flashColor, 0.60);
        clut[51] = [215, 232, 255];
        clut[48] = [196, 212, 240];
        clut[49] = [255, 255, 255];
      }
      return clut;
    }

    const drawPixel = (x, y, abgr) => {
      const ix = x | 0, iy = y | 0;
      if (ix >= 0 && ix < W && iy >= 0 && iy < H) out32[iy * W + ix] = abgr;
    };

    function resolveCelestialProgress() {
      if (typeof state.celestialProgress === 'number' && !Number.isNaN(state.celestialProgress)) {
        return Math.max(0, Math.min(1, state.celestialProgress));
      }
      if (state.time === 'dawn') return 0.10;
      if (state.time === 'day') return 0.45;
      if (state.time === 'sunset') return 0.90;
      if (state.time === 'midnight') return 0.62;
      return 0.24;
    }

    function drawCelestial(clut32, cx, cy, moonPhase, southernHemisphere) {
      const core = clut32[45], body = clut32[46], halo = clut32[47];
      if (baseSpec.moonPhase === 'sun') {
        for (let dy = -18; dy <= 18; dy++) {
          for (let dx = -18; dx <= 18; dx++) {
            const d2 = dx * dx + dy * dy;
            if (d2 <= 84) drawPixel(cx + dx, cy + dy, core);
            else if (d2 <= 144) drawPixel(cx + dx, cy + dy, body);
            else if (d2 <= 290 && ((dx + dy) & 1) === 0) drawPixel(cx + dx, cy + dy, halo);
          }
        }
        return 1.0;
      }

      const phase = ((moonPhase % 1) + 1) % 1;
      const phaseAngle = phase * 2 * Math.PI;
      const cosA = Math.cos(phaseAngle);
      const illum = Math.max(0, Math.min(1, (1 - cosA) * 0.5));
      const haloMaxD2 = illum < 0.45 ? 155 : 190;
      for (let dy = -14; dy <= 14; dy++) {
        for (let dx = -14; dx <= 14; dx++) {
          const d2 = dx * dx + dy * dy;
          const px = cx + dx, py = cy + dy;
          if (px < 0 || px >= W || py < 0 || py >= H) continue;
          if (d2 <= 121) {
            const halfW = Math.sqrt(121 - dy * dy);
            const sx = southernHemisphere ? -dx : dx;
            const boundary = phase < 0.5 ? cosA * halfW : -cosA * halfW;
            const distLit = phase < 0.5 ? (sx - boundary) : (boundary - sx);
            const lit = distLit >= 0.6 || (distLit > -0.6 && ((dx + dy) & 1) === 0);
            if (lit) {
              const crater = ((dx + 3) ** 2 + (dy + 2) ** 2 <= 4) ||
                ((dx - 3) ** 2 + (dy - 4) ** 2 <= 3) ||
                ((dx - 1) ** 2 + (dy + 5) ** 2 <= 2);
              out32[py * W + px] = crater ? body : core;
            } else {
              const sky = clut32[Math.min(7, staticBuf[py * W + px])];
              const sr = sky & 0xFF, sg = (sky >>> 8) & 0xFF, sb = (sky >>> 16) & 0xFF;
              const br = body & 0xFF, bg = (body >>> 8) & 0xFF, bb = (body >>> 16) & 0xFF;
              const amt = (d2 >= 100 && illum < 0.08 && ((dx + dy) & 1) === 0) ? 0.22 : 0.14;
              const rgb = lerpRgb([sr, sg, sb], [br, bg, bb], amt);
              out32[py * W + px] = packAbgr(rgb[0], rgb[1], rgb[2], 255);
            }
          } else if (illum > 0.12 && d2 <= haloMaxD2 && ((dx + dy) & 1) === 0) {
            out32[py * W + px] = halo;
          }
        }
      }
      return illum;
    }

    function drawClockTowerHands(clut32, minuteOfDay) {
      const cx = 115, cy = 115;
      const handCol = clut32[21];
      const m = ((minuteOfDay % 1440) + 1440) % 1440;
      const minAngle = (m % 60) * (Math.PI / 30) - Math.PI / 2;
      const hrAngle = ((m % 720) / 60) * (Math.PI / 6) - Math.PI / 2;
      drawPixel(cx, cy, handCol);
      for (const r of [1.0, 2.0, 3.0, 3.6]) {
        const dx = Math.round(Math.cos(minAngle) * r);
        const dy = Math.round(Math.sin(minAngle) * r);
        if (dx * dx + dy * dy <= 16) drawPixel(cx + dx, cy + dy, handCol);
      }
      for (const r of [1.0, 2.2]) {
        const dx = Math.round(Math.cos(hrAngle) * r);
        const dy = Math.round(Math.sin(hrAngle) * r);
        if (dx * dx + dy * dy <= 16) drawPixel(cx + dx, cy + dy, handCol);
      }
    }

    function drawClouds(clut32) {
      const count = (state.weather === 'cloudy' || state.weather === 'storm') ? clouds.length : 3;
      const body = clut32[48], hi = clut32[49], sh = clut32[50];
      for (let i = 0; i < count; i++) {
        const c = clouds[i];
        const bx = Math.floor((c.x + tick * c.speed) % (W + 56)) - 28;
        for (let yy = 0; yy < c.h; yy++) {
          const inset = yy === 0 ? 7 : yy === 1 ? 3 : yy === c.h - 1 ? 2 : 0;
          for (let xx = inset; xx < c.w - inset; xx++) {
            const px = bx + xx, py = c.y + yy;
            if (py < 54 || py > 138 || px < 0 || px >= W) continue;
            // Behind foreground towers only (sky index < 12)
            if (staticBuf[py * W + px] >= 12) continue;
            const pCol = (yy === 0 || (yy === 1 && xx < c.w * 0.65)) ? hi : (yy === c.h - 1 ? sh : body);
            drawPixel(px, py, pCol);
          }
        }
      }
    }

    function drawMonorail(clut32) {
      const totalSpan = W + 64;
      const mx = Math.floor(((tick * 1.6 + 86) % totalSpan) - 32);
      const my = BRIDGE_Y - 5;
      const body = clut32[68], hi = clut32[51], win = clut32[69], dark = clut32[21];
      for (let car = 0; car < 2; car++) {
        const cx = mx + car * 16;
        for (let x = 0; x < 14; x++) {
          drawPixel(cx + x, my, (x === 0 || x === 13) ? body : hi);
          drawPixel(cx + x, my + 1, body);
          drawPixel(cx + x, my + 2, (x >= 1 && x <= 12 && (x % 3 !== 0)) ? win : body);
          drawPixel(cx + x, my + 3, (x >= 1 && x <= 12 && (x % 3 !== 0)) ? win : body);
          drawPixel(cx + x, my + 4, dark);
        }
      }
      // Bright leading headlight
      drawPixel(mx + 30, my + 2, win);
      drawPixel(mx + 31, my + 2, clut32[27]);
      drawPixel(mx + 32, my + 2, clut32[25]);
      drawPixel(mx + 33, my + 3, clut32[24]);
    }

    const blendPixel = (x, y, abgr, alpha) => {
      const ix = x | 0, iy = y | 0;
      if (ix < 0 || ix >= W || iy < 0 || iy >= H) return;
      const idx = iy * W + ix;
      const dst = out32[idx];
      const inv = 1 - alpha;
      const r = ((abgr & 0xFF) * alpha + (dst & 0xFF) * inv) | 0;
      const g = (((abgr >>> 8) & 0xFF) * alpha + ((dst >>> 8) & 0xFF) * inv) | 0;
      const b = (((abgr >>> 16) & 0xFF) * alpha + ((dst >>> 16) & 0xFF) * inv) | 0;
      out32[idx] = (255 << 24) | (b << 16) | (g << 8) | r;
    };

    const mixAbgr = (a, b, t) => {
      const inv = 1 - t;
      const r = ((a & 0xFF) * inv + (b & 0xFF) * t) | 0;
      const g = (((a >>> 8) & 0xFF) * inv + ((b >>> 8) & 0xFF) * t) | 0;
      const bl = (((a >>> 16) & 0xFF) * inv + ((b >>> 16) & 0xFF) * t) | 0;
      return (255 << 24) | (bl << 16) | (g << 8) | r;
    };

    const drawRainTier = (clut32, tier, isStorm) => {
      const bright = clut32[70], dim = clut32[71];
      const farCol = mixAbgr(clut32[6], dim, 0.35);          // muted horizon-slate mist
      const midCol = mixAbgr(clut32[14], dim, 0.65);         // cool steel-silver
      const midLitCol = mixAbgr(dim, clut32[27], 0.48);      // warm golden catch across lit windows
      const step = isStorm ? 1 : 2;
      for (let i = 0; i < rainDrops.length; i++) {
        const d = rainDrops[i];
        if (d.depth !== tier) continue;
        // Distinct sparsity: dense soft far mist, medium mid plane, very sparse crisp near streaks
        if (tier === 0 && !isStorm && (i % 3 === 2)) continue;
        if (tier === 1 && !isStorm && (i % 3 === 2)) continue;
        if (tier === 2 && (i % (isStorm ? 2 : 3) !== 0)) continue;

        const wind = tier === 0 ? 0.8 : (tier === 1 ? 1.7 : 3.1);
        const rx = Math.floor((d.x - tick * wind + W * 8) % W);
        const maxY = tier === 0 ? HORIZON + 2 : (tier === 1 ? BAY_BOTTOM_Y : H);
        const ry = Math.floor((d.y + tick * d.spd) % maxY);
        if (ry < 16) continue;

        const effLen = tier === 0 ? Math.min(d.len, 3) : (tier === 1 ? Math.min(d.len, 5) : d.len);
        for (let s = 0; s < effLen; s++) {
          const px = rx + s;
          const py = ry - s;
          if (px < 0 || px >= W || py < 0 || py >= H) continue;
          const tTail = effLen <= 1 ? 0 : s / (effLen - 1);
          const bufIdx = staticBuf[py * W + px];
          if (tier === 0) {
            // Far plane: muted slate haze strictly occluded behind hero skyline
            if (bufIdx > 17) continue;
            blendPixel(px, py, farCol, 0.22 - tTail * 0.12);
          } else if (tier === 1) {
            // Mid plane: cool steel-silver across towers/bridge/bay (warm tint over lit windows), behind cliff/trees
            if (bufIdx >= 51 && bufIdx <= 61) continue;
            const col = (bufIdx >= 24 && bufIdx <= 31) ? midLitCol : midCol;
            blendPixel(px, py, col, 0.42 - tTail * 0.24);
          } else {
            // Near plane: crisp luminous silver-white head tapering quickly into faint misty tail
            const lowerFade = py <= 240 ? 1 : Math.max(0.24, 1 - (py - 240) / 182);
            const alpha = (s === 0 ? 0.60 : (s === 1 ? 0.36 : Math.max(0.10, 0.30 * (1 - tTail)))) * lowerFade;
            const col = s === 0 ? bright : dim;
            blendPixel(px, py, col, alpha);
          }
        }

        // Environmental surface splashes matched to each depth tier
        const rxClamped = Math.max(0, Math.min(W - 1, rx));
        if (tier === 1) {
          const roofY = ROOF_MAP[rxClamped];
          if (roofY > 0 && ry >= roofY - 2 && ry <= roofY + 2 && (i % step === 0)) {
            blendPixel(rxClamped - 1, roofY - 1, midCol, 0.50);
            blendPixel(rxClamped + 1, roofY - 1, midCol, 0.36);
          }
          if (ry >= BRIDGE_Y - 2 && ry <= BRIDGE_Y + 1 && (i % 2 === 0)) {
            blendPixel(rxClamped - 1, BRIDGE_Y - 1, midCol, 0.46);
            blendPixel(rxClamped + 1, BRIDGE_Y - 1, midCol, 0.34);
          }
          if (ry >= HORIZON + 4 && ry <= 228 && staticBuf[ry * W + rxClamped] >= 38 && staticBuf[ry * W + rxClamped] <= 44 && (i % 2 === 0)) {
            blendPixel(rxClamped - 2, ry, midCol, 0.42);
            blendPixel(rxClamped + 2, ry, midCol, 0.42);
            blendPixel(rxClamped, ry - 1, farCol, 0.30);
          }
        } else if (tier === 2) {
          const cy = CLIFF_PROFILE[rxClamped];
          if (ry >= cy - 3 && ry <= cy + 2 && (i % 2 === 0)) {
            blendPixel(rxClamped - 2, cy - 1, bright, 0.58);
            blendPixel(rxClamped + 2, cy - 1, bright, 0.58);
            blendPixel(rxClamped, cy - 2, dim, 0.36);
          }
        }
      }
    };

    const drawSkyPixel = (x, y, abgr) => {
      const ix = x | 0, iy = y | 0;
      if (ix >= 0 && ix < W && iy >= 0 && iy < H && staticBuf[iy * W + ix] < 12) out32[iy * W + ix] = abgr;
    };

    function drawSnowLayer(clut32, flakeCount) {
      const bright = clut32[70], dim = clut32[71];
      for (let x = 0; x < W; x++) {
        const cy = CLIFF_PROFILE[x];
        if (x % 3 !== 1) drawPixel(x, cy, bright);
        if (ROOF_MAP[x] > 0) {
          drawPixel(x, ROOF_MAP[x], bright);
          if (x % 2 === 0) drawPixel(x, ROOF_MAP[x] - 1, bright);
        }
      }
      const count = Math.min(flakeCount, snowFlakes.length);
      for (let i = 0; i < count; i++) {
        const f = snowFlakes[i];
        const sx = Math.floor((f.x + Math.sin(tick * 0.12 + f.phase) * 5.0 + W * 4) % W);
        const sy = Math.floor((f.y + tick * f.spd) % 232);
        if (sy < 18) continue;
        drawPixel(sx, sy, f.big ? bright : dim);
        if (f.big) {
          drawPixel(sx + 1, sy, bright);
          drawPixel(sx, sy + 1, dim);
        }
      }
    }

    function drawHolidayMidground() {
      const h = state.holiday || 'none';
      if (h === 'christmas') {
        const span = W + 90;
        const sx = Math.floor(((tick * 1.5 + 95) % span) - 45);
        const sy = 70 + Math.round(Math.sin(tick * 0.25));
        const red = packAbgr(0xD9, 0x36, 0x46, 255);
        const redBright = packAbgr(0xFF, 0x2E, 0x44, 255);
        const redGlow = packAbgr(0xFF, 0x8A, 0x96, 255);
        const gold = packAbgr(0xFF, 0xD8, 0x66, 255);
        const sack = packAbgr(0xE8, 0xB8, 0x4B, 255);
        const white = packAbgr(0xFF, 0xF4, 0xE0, 255);
        const dustHi = packAbgr(0xFF, 0xE8, 0x96, 255);
        const dustDim = packAbgr(0xB8, 0x98, 0x4C, 255);
        const deer = packAbgr(0x14, 0x10, 0x20, 255);
        const deerRim = packAbgr(0xD8, 0xCB, 0xB8, 255);

        for (let i = 1; i <= 4; i++) {
          const tx = sx - i * 3 - ((tick + i) & 1);
          const ty = sy + 2 + (((Math.floor(tick / 2) + i) % 2 === 0) ? -1 : 1);
          drawSkyPixel(tx, ty, (i <= 2 && (tick + i) % 2 === 0) ? dustHi : dustDim);
        }

        drawSkyPixel(sx, sy + 1, sack);
        drawSkyPixel(sx + 1, sy, sack);
        drawSkyPixel(sx + 1, sy + 1, sack);
        drawSkyPixel(sx, sy + 2, red);
        drawSkyPixel(sx + 1, sy + 2, red);
        drawSkyPixel(sx + 2, sy + 2, red);
        drawSkyPixel(sx + 3, sy + 2, red);
        drawSkyPixel(sx + 4, sy + 2, red);
        drawSkyPixel(sx + 5, sy + 2, gold);
        drawSkyPixel(sx + 1, sy + 3, red);
        drawSkyPixel(sx + 2, sy + 3, red);
        drawSkyPixel(sx + 3, sy + 3, red);
        drawSkyPixel(sx + 4, sy + 3, red);
        drawSkyPixel(sx + 5, sy + 1, gold);
        drawSkyPixel(sx + 3, sy, red);
        drawSkyPixel(sx + 3, sy + 1, red);
        drawSkyPixel(sx + 3, sy - 1, white);
        drawSkyPixel(sx + 2, sy - 1, red);
        for (let rx = 0; rx <= 5; rx++) drawSkyPixel(sx + rx, sy + 4, gold);
        drawSkyPixel(sx + 6, sy + 3, gold);
        for (let rx = 6; rx <= 26; rx += 2) drawSkyPixel(sx + rx, sy + 2, dustDim);

        const gallop = (Math.floor(tick / 2) % 2) === 0;
        for (let i = 0; i <= 2; i++) {
          const rx = sx + 11 + i * 8;
          const ry = sy + (((i === 1) !== gallop) ? -1 : 0);
          drawSkyPixel(rx, ry + 1, deerRim);
          drawSkyPixel(rx + 1, ry + 1, deerRim);
          drawSkyPixel(rx + 2, ry + 1, deerRim);
          drawSkyPixel(rx, ry + 2, deer);
          drawSkyPixel(rx + 1, ry + 2, deer);
          drawSkyPixel(rx + 2, ry + 2, deer);
          drawSkyPixel(rx + 3, ry + 2, deer);
          drawSkyPixel(rx + 3, ry + 1, deer);
          drawSkyPixel(rx + 4, ry, deer);
          drawSkyPixel(rx + 5, ry, deer);
          drawSkyPixel(rx + 3, ry - 1, deerRim);
          if (gallop !== (i === 1)) {
            drawSkyPixel(rx - 1, ry + 3, deer);
            drawSkyPixel(rx + 4, ry + 3, deer);
          } else {
            drawSkyPixel(rx + 1, ry + 3, deer);
            drawSkyPixel(rx + 2, ry + 3, deer);
          }
          if (i === 2) {
            const glow = (Math.floor(tick / 3) % 2) === 0;
            drawSkyPixel(rx + 6, ry, glow ? redGlow : redBright);
            if (glow) drawSkyPixel(rx + 6, ry + 1, redBright);
          }
        }

        const phase = Math.floor(tick / 4);
        const onCols = [packAbgr(0xFF,0x45,0x55,255), packAbgr(0xFF,0xE0,0x66,255), packAbgr(0x3C,0xE8,0x8A,255), packAbgr(0xFF,0xF4,0xD2,255)];
        const offCols = [packAbgr(0x9E,0x26,0x34,255), packAbgr(0x9C,0x84,0x36,255), packAbgr(0x1E,0x7E,0x4B,255), packAbgr(0x9A,0x8F,0x73,255)];
        for (let x = 0; x < W; x += 4) {
          const drop = Math.round(Math.sin(Math.PI * ((x % 34) / 34)) * 3);
          const by = BRIDGE_Y + 2 + drop;
          const slot = Math.floor(x / 4) & 3;
          const bright = ((phase + slot) & 3) !== 0;
          drawPixel(x, by, bright ? onCols[slot] : offCols[slot]);
        }

        const mCols = [packAbgr(0xFF,0x3B,0x4E,255), packAbgr(0x38,0xE0,0x80,255), packAbgr(0xFF,0xE2,0x7A,255)];
        for (let mx = 76; mx < 95; mx++) {
          const c = mCols[(mx - 76 + Math.floor(tick / 3)) % 3];
          drawPixel(mx, 139, c);
          drawPixel(mx, 140, c);
          if (mx % 3 !== 0) drawPixel(mx, 142, ((mx + Math.floor(tick / 4)) % 2 === 0) ? mCols[2] : onCols[0]);
        }
      } else if (h === 'new_year') {
        const phase = Math.floor(tick / 3);
        const nyBright = packAbgr(0xFF,0xF8,0xD6,255);
        const nyGold = packAbgr(0xFF,0xE6,0x80,255);
        for (let x = 0; x < W; x += 4) {
          const drop = Math.round(Math.sin(Math.PI * ((x % 34) / 34)) * 3);
          drawPixel(x, BRIDGE_Y + 2 + drop, ((phase + Math.floor(x / 4)) & 1) === 0 ? nyBright : nyGold);
        }
        const bursts = [[56, 68, 0], [114, 62, 8], [164, 72, 16]];
        const cols = [nyGold, packAbgr(0xFF,0x7A,0x9E,255), packAbgr(0x7C,0xEE,0xFF,255)];
        const dims = [packAbgr(0x9C,0x84,0x36,255), packAbgr(0x99,0x42,0x5B,255), packAbgr(0x3F,0x7D,0x8A,255)];
        bursts.forEach(([bx, by, offset], idx) => {
          const ph = (tick + offset) % 24;
          if (ph >= 1 && ph <= 14) {
            const col = ph <= 9 ? cols[idx] : dims[idx];
            const r = Math.round(ph * 1.15);
            const diag = Math.round(r * 0.72);
            if (ph <= 3) drawSkyPixel(bx, by, nyBright);
            drawSkyPixel(bx + r, by, col); drawSkyPixel(bx - r, by, col);
            drawSkyPixel(bx, by + r, col); drawSkyPixel(bx, by - r, col);
            drawSkyPixel(bx + diag, by + diag, col); drawSkyPixel(bx - diag, by + diag, col);
            drawSkyPixel(bx + diag, by - diag, col); drawSkyPixel(bx - diag, by - diag, col);
            if (ph >= 4 && ph <= 10) {
              const r2 = Math.max(1, r - 3), d2 = Math.round(r2 * 0.72);
              drawSkyPixel(bx + r2, by, dims[idx]); drawSkyPixel(bx - r2, by, dims[idx]);
              drawSkyPixel(bx, by + r2, dims[idx]); drawSkyPixel(bx, by - r2, dims[idx]);
              drawSkyPixel(bx + d2, by + d2, dims[idx]); drawSkyPixel(bx - d2, by + d2, dims[idx]);
              drawSkyPixel(bx + d2, by - d2, dims[idx]); drawSkyPixel(bx - d2, by - d2, dims[idx]);
            }
          }
        });
      }
    }

    function drawHolidayForeground() {
      const h = state.holiday || 'none';
      if (h === 'christmas') {
        const tw = Math.floor(tick / 4);
        const frost = packAbgr(0xD8, 0xEA, 0xFF, 255);
        for (let y = 188; y <= 226; y++) {
          for (let x = 2; x <= 32; x++) {
            const idx = staticBuf[y * W + x];
            const upIdx = staticBuf[(y - 1) * W + x];
            if ((idx === 56 || idx === 57) && upIdx < 54 && ((x + y) % 2 === 0)) drawPixel(x, y, frost);
          }
        }
        const starX = 11, starY = CLIFF_PROFILE[11] - 37;
        const starCore = packAbgr(0xFF, 0xF6, 0xBF, 255);
        const starArm = (Math.floor(tick / 4) % 2 === 0) ? packAbgr(0xFF, 0xCB, 0x47, 255) : packAbgr(0xD9, 0x9E, 0x2B, 255);
        drawPixel(starX, starY, starCore);
        drawPixel(starX - 1, starY, starArm); drawPixel(starX + 1, starY, starArm);
        drawPixel(starX, starY - 1, starArm); drawPixel(starX, starY + 1, starArm);

        const ornRgb = [[0xFF,0x45,0x55], [0xFF,0xE0,0x66], [0x3C,0xE8,0x8A], [0x72,0xE4,0xFF]];
        const ornaments = [
          [11,196,1],[8,200,0],[14,201,3],[10,206,2],[15,207,1],[7,211,3],[12,213,0],[16,215,2],[9,217,1],[14,218,0],[6,218,2],
          [24,204,1],[21,209,0],[27,210,3],[23,214,2],[26,216,0],[20,218,1],[28,219,2]
        ];
        ornaments.forEach(([ox, oy, ci], i) => {
          const b = staticBuf[oy * W + ox];
          if (b >= 54 && b <= 57) {
            const lit = ((tw + i) % 4) !== 0;
            const rgb = lit ? ornRgb[ci] : lerpRgb(ornRgb[ci], [0x0A,0x0D,0x19], 0.45);
            drawPixel(ox, oy, packAbgr(rgb[0], rgb[1], rgb[2], 255));
          }
        });

        const lx = 176, ly = CLIFF_PROFILE[lx];
        const wreath = packAbgr(0x2E, 0xCC, 0x71, 255);
        const bow = packAbgr(0xFF, 0x3B, 0x4E, 255);
        drawPixel(lx - 1, ly - 14, wreath); drawPixel(lx, ly - 14, wreath); drawPixel(lx + 1, ly - 14, wreath);
        drawPixel(lx - 1, ly - 13, wreath); drawPixel(lx + 1, ly - 13, wreath);
        drawPixel(lx - 1, ly - 12, wreath); drawPixel(lx, ly - 12, bow); drawPixel(lx + 1, ly - 12, wreath);

        const goldOn = packAbgr(0xFF,0xE0,0x66,255), goldOff = packAbgr(0xA6,0x89,0x34,255);
        const redOn = packAbgr(0xFF,0x45,0x55,255), redOff = packAbgr(0xA3,0x26,0x35,255);
        for (let rx = 164; rx <= 192; rx += 5) {
          const ry = CLIFF_PROFILE[rx] - 5;
          const isGold = (Math.floor(rx / 5) & 1) === 0;
          const lit = ((tw + rx) % 3) !== 0;
          drawPixel(rx, ry, isGold ? (lit ? goldOn : goldOff) : (lit ? redOn : redOff));
        }
      } else if (h === 'new_year') {
        const tw = Math.floor(tick / 3);
        const nyBright = packAbgr(0xFF,0xF8,0xD6,255), nyGold = packAbgr(0xFF,0xE6,0x80,255);
        for (let rx = 164; rx <= 192; rx += 5) {
          drawPixel(rx, CLIFF_PROFILE[rx] - 5, ((tw + rx) & 1) === 0 ? nyBright : nyGold);
        }
      }
    }

    /* STRICT FOREGROUND WEATHER LAYER — drawn ON TOP of ALL buildings, bridge & trees! */
    function drawForegroundWeather(clut32, lightningFlash) {
      if (state.holiday === 'christmas' && (state.weather === 'clear' || state.weather === 'cloudy')) {
        drawSnowLayer(clut32, 44);
        return;
      }
      if (state.weather === 'clear') {
        if (!baseSpec.isDay && (state.time === 'night' || state.time === 'midnight')) {
          const ph = tick % 56;
          if (ph < 10) {
            const sx = 28 + ph * 8, sy = 26 + ph * 3;
            drawPixel(sx, sy, clut32[72]);
            drawPixel(sx - 1, sy, clut32[10]);
            drawPixel(sx - 3, sy - 1, clut32[9]);
            drawPixel(sx - 5, sy - 2, clut32[8]);
          }
        } else if (baseSpec.isDay || state.time === 'dawn' || state.time === 'sunset') {
          const flap = Math.floor(tick / 4) % 2 === 0;
          birds.forEach((b) => {
            const bx = Math.floor((b.x + tick * b.spd) % (W + 24)) - 12;
            const by = b.y;
            drawPixel(bx, by, clut32[73]);
            drawPixel(bx - 1, by + (flap ? -1 : 1), clut32[73]);
            drawPixel(bx - 2, by + (flap ? -2 : 2), clut32[73]);
            drawPixel(bx + 1, by + (flap ? -1 : 1), clut32[73]);
            drawPixel(bx + 2, by + (flap ? -2 : 2), clut32[73]);
          });
        }
        return;
      }

      if (state.weather === 'rain' || state.weather === 'storm') {
        const isStorm = state.weather === 'storm';
        drawRainTier(clut32, 1, isStorm);
        drawRainTier(clut32, 2, isStorm);
        if (lightningFlash) {
          let lx = 86;
          for (let ly = 18; ly < 156; ly += 2) {
            drawPixel(lx, ly, clut32[72]);
            drawPixel(lx + 1, ly, clut32[72]);
            drawPixel(lx, ly + 1, clut32[70]);
            if (ly % 12 === 4) lx -= 3;
            else if (ly % 8 === 0) lx += 4;
            else lx -= 1;
            if (ly === 64) {
              drawPixel(lx + 3, ly + 2, clut32[70]);
              drawPixel(lx + 6, ly + 4, clut32[70]);
              drawPixel(lx + 8, ly + 7, clut32[71]);
            }
          }
        }
        return;
      }

      if (state.weather === 'snow') {
        drawSnowLayer(clut32, snowFlakes.length);
      }
    }

    function drawBayReflections(clut32, celestialX, moonIllum) {
      const c45 = clut32[45], c46 = clut32[46];
      const c45r = c45 & 0xFF, c45g = (c45 >>> 8) & 0xFF, c45b = (c45 >>> 16) & 0xFF;
      const c46r = c46 & 0xFF, c46g = (c46 >>> 8) & 0xFF, c46b = (c46 >>> 16) & 0xFF;
      const phaseScale = baseSpec.moonPhase === 'moon' ? (0.30 + 0.70 * moonIllum) : 1.0;
      const celScale = ((state.weather === 'cloudy' || state.weather === 'rain') ? 0.5 : 1.0) * phaseScale;
      const isStorm = state.weather === 'storm';

      for (let y = HORIZON_Y; y < BAY_BOTTOM_Y; y++) {
        const dy = y - HORIZON_Y;
        const depth = dy / 34;
        const srcDy = Math.round(dy * 1.65 + dy * dy * 0.065);
        const srcY = Math.max(0, Math.min(HORIZON_Y - 1, HORIZON_Y - 1 - srcDy));
        const amp = 0.55 + depth * 2.1;
        const glitW = 4.2 + depth * 5.0;
        const bridgeRamp = Math.max(0, Math.min(1, (dy - 8) / 3));
        const rowOff = y * W;
        const srcRowOff = srcY * W;

        for (let x = 0; x < W; x++) {
          const bufIdx = staticBuf[rowOff + x];
          if (bufIdx < 42 || bufIdx > 44) continue;

          const baseWater = clut32[bufIdx];
          let wr = baseWater & 0xFF;
          let wg = (baseWater >>> 8) & 0xFF;
          let wb = (baseWater >>> 16) & 0xFF;
          if (dy === 0) {
            wr = (wr * 3) >> 2;
            wg = (wg * 3) >> 2;
            wb = (wb * 3) >> 2;
          }

          const wave = Math.sin(dy * 0.72 + tick * 0.38 + x * 0.05) + 0.45 * Math.sin(dy * 1.35 - tick * 0.24);
          const sx = Math.max(0, Math.min(W - 1, x + Math.round(wave * amp)));
          const refCol = out32[srcRowOff + sx];
          const rr = refCol & 0xFF;
          const rg = (refCol >>> 8) & 0xFF;
          const rb = (refCol >>> 16) & 0xFF;

          const lum = (rr * 3 + rg * 6 + rb) / 10;
          const crest = Math.sin(dy * 1.05 + tick * 0.35 + Math.sin(x * 0.09) * 1.4) * 0.5 + 0.5;
          const mix = lum > 140
            ? (0.54 + crest * 0.30) * (1.0 - depth * 0.20)
            : (0.46 - depth * 0.14) * (0.85 + crest * 0.25);

          let fr = Math.round(wr + (rr - wr) * mix);
          let fg = Math.round(wg + (rg - wg) * mix);
          let fb = Math.round(wb + (rb - wb) * mix);

          const distCel = Math.abs(x - celestialX);
          if (distCel < glitW && dy >= 9 && !isStorm) {
            const cliffY = CLIFF_PROFILE[x];
            const cliffGap = cliffY - y;
            let shoreFade = 1.0;
            if (x >= 161 && y >= cliffY - 6) shoreFade = 0.0;
            else if (cliffGap <= 2) shoreFade = 0.0;
            else if (cliffGap === 3) shoreFade = 0.40;
            else if (cliffGap === 4) shoreFade = 0.75;
            if (shoreFade > 0.0) {
              const glitWave = Math.sin(dy * 1.25 - tick * 0.42 + (x - celestialX) * 0.14) + 0.5 * Math.sin(dy * 2.1 + tick * 0.28);
              const thr = 0.25 + (distCel / glitW) * 0.85;
              if (glitWave > thr) {
                const useCore = distCel < glitW * 0.45;
                const cr = useCore ? c45r : c46r;
                const cg = useCore ? c45g : c46g;
                const cb = useCore ? c45b : c46b;
                const celMix = (0.40 + (1.0 - distCel / glitW) * 0.36) * bridgeRamp * shoreFade * celScale;
                fr = Math.round(fr + (cr - fr) * celMix);
                fg = Math.round(fg + (cg - fg) * celMix);
                fb = Math.round(fb + (cb - fb) * celMix);
              }
            }
          }

          out32[rowOff + x] = packAbgr(fr, fg, fb, 255);
        }
      }
    }

    function renderFrame() {
      const t0 = performance.now();
      const lCycle = tick % 32;
      const lightningFlash = state.weather === 'storm' && (lCycle === 20 || lCycle === 22);

      const clut = computeTickClut(tick, lightningFlash);
      const clut32 = new Uint32Array(PALETTE_SIZE);
      for (let i = 0; i < PALETTE_SIZE; i++) {
        clut32[i] = packAbgr(clut[i][0], clut[i][1], clut[i][2], 255);
      }

      // Layer 1–6: Fast indexed CLUT blit (sky, mountains, towers, bridge, bay, opaque cliff & foliage)
      for (let i = 0; i < W * H; i++) out32[i] = clut32[staticBuf[i]];

      // Celestial disc arcing left -> right tucked behind foreground towers & clouds
      const celP = resolveCelestialProgress();
      const celX = Math.max(22, Math.min(173, Math.round(26 + celP * 143)));
      const celY = Math.round(104 - Math.sin(celP * Math.PI) * 32);
      const moonIllum = drawCelestial(clut32, celX, celY, state.moonPhase, state.southernHemisphere);
      const ry0 = Math.max(0, celY - 20);
      const ry1 = Math.min(HORIZON_Y, celY + 21);
      const rx0 = Math.max(0, celX - 20);
      const rx1 = Math.min(W, celX + 21);
      for (let y = ry0; y < ry1; y++) {
        for (let x = rx0; x < rx1; x++) {
          const idx = staticBuf[y * W + x];
          if (idx >= 12 && idx <= 37) out32[y * W + x] = clut32[idx];
        }
      }

      drawClouds(clut32);
      if (state.weather === 'rain' || state.weather === 'storm') {
        drawRainTier(clut32, 0, state.weather === 'storm');
      }
      drawMonorail(clut32);
      drawClockTowerHands(clut32, state.minuteOfDay);
      drawHolidayMidground();
      drawBayReflections(clut32, celX, moonIllum);

      // Layer 7: Subtle streetlamp breathing halo (strictly on top of foliage)
      const lx = 176, ly = CLIFF_PROFILE[lx];
      drawPixel(lx - 4, ly - 19, clut32[66]);
      if (Math.floor(tick / 5) % 2 === 0) drawPixel(lx - 4, ly - 16, clut32[67]);

      drawHolidayForeground();

      // Layer 8: Weather strictly ON TOP of ALL buildings, bridge, bay, and trees!
      drawForegroundWeather(clut32, lightningFlash);

      ctx.putImageData(imageData, 0, 0);
      lastBlitMs = performance.now() - t0;
    }

    function stop() {
      if (timerId !== null) { root.clearInterval(timerId); timerId = null; }
    }
    function schedule() {
      stop();
      if (state.fps <= 0) return;
      timerId = root.setInterval(() => { tick++; renderFrame(); }, Math.max(40, Math.round(1000 / state.fps)));
    }
    function setState(patch) {
      const prevTime = state.time, prevFps = state.fps;
      Object.assign(state, patch || {});
      if (state.time !== prevTime) {
        baseSpec = resolvePaletteSpec(state.time);
        staticBuf = buildStaticScene(baseSpec.winLitProb, 20261224);
      }
      renderFrame();
      if (state.fps !== prevFps) schedule();
    }
    function stepOnce() { tick++; renderFrame(); }
    function getStats() {
      return { width: W, height: H, paletteSize: PALETTE_SIZE, tick, fps: state.fps, blitMs: lastBlitMs.toFixed(2) };
    }

    renderFrame();
    schedule();
    return { setState, stepOnce, start: schedule, stop, getStats, destroy: stop };
  }

  root.PixelCityEngine = { W, H, PALETTE_SIZE, createEngine };
})(typeof window !== 'undefined' ? window : globalThis);
