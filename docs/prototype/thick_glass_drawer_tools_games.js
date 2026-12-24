/* ============================================================================
 * Obsidian Launcher — Theme #1: Encased Thick Glass
 * App Drawer Batch 5 — Hardware, Niche Tools & Games (13 Hand-Crafted SVGs)
 *
 * Schema per entry:
 *   { id, pkg, name, group, folder, tintName, tintHex, causticHex, notes, svg }
 *
 * Groups:
 *   - "hardware_tools" (8): bebird, imaging_edge, tplink_tether, triumph_india,
 *                           phone_battery_comp, smart_kalimba, wallstack, vera_iconpack
 *   - "games" (5):          game_center, master_duel, stumble_guys,
 *                           sugar_and_spice, xcom_2
 *
 * All SVG <defs> IDs are uniquely prefixed with ic_<id>_.
 * Uniform 104x104 squircle (x=8, y=8, rx=26) in viewBox="0 0 120 120".
 * 3-stroke unclipped double-bevel rims (3.0 / 1.05 / 1.7).
 * Feathered Gaussian-blurred corner bevel blooms (specblur stdDeviation=2.0).
 * Zero <text>, zero <image>, zero external URLs, zero data URIs.
 * ============================================================================ */

window.THICK_GLASS_DRAWER_TOOLS_GAMES = [
  /* --------------------------------------------------------------------------
   * 1. Bebird — Group: hardware_tools
   * ------------------------------------------------------------------------ */
  {
    id: "bebird",
    pkg: "com.molink.john.hummingbird",
    name: "Bebird",
    group: "hardware_tools",
    folder: null,
    tintName: "Deep Slate-Teal Crystal",
    tintHex: "#06B6D4",
    causticHex: "#0EA5E9",
    notes: "Matches com.molink.john.hummingbird screenshot: deep slate-navy teal thick glass tile encasing the sleek interlocked cyan-aqua bird/otoscope S-hook mark with glossy rounded terminals.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_bebird_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_bebird_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0EA5E9" stop-opacity="0.54"/>
      <stop offset="58%" stop-color="#06B6D4" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#0EA5E9" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_bebird_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#04131D" stop-opacity="0.46"/>
      <stop offset="70%" stop-color="#04131D" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#04131D" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_bebird_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#1A4C63"/>
      <stop offset="48%" stop-color="#0E2F42"/>
      <stop offset="100%" stop-color="#081C29"/>
    </linearGradient>
    <radialGradient id="ic_bebird_bloom" cx="62%" cy="58%" r="60%">
      <stop offset="0%" stop-color="#06B6D4" stop-opacity="0.30"/>
      <stop offset="55%" stop-color="#0284C7" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#04121B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_bebird_glyph" x1="14%" y1="12%" x2="86%" y2="88%">
      <stop offset="0%" stop-color="#A5F3FC"/>
      <stop offset="40%" stop-color="#22D3EE"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>
    <linearGradient id="ic_bebird_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.44"/>
      <stop offset="48%" stop-color="#BAE6FD" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_bebird_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.58"/>
      <stop offset="38%" stop-color="#0EA5E9" stop-opacity="0.36"/>
      <stop offset="72%" stop-color="#22D3EE" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#E0F2FE" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_bebird_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#E0F2FE" stop-opacity="0.72"/>
      <stop offset="32%" stop-color="#38BDF8" stop-opacity="0.36"/>
      <stop offset="68%" stop-color="#0284C7" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#BAE6FD" stop-opacity="0.78"/>
    </linearGradient>
    <linearGradient id="ic_bebird_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.34"/>
      <stop offset="50%" stop-color="#38BDF8" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#E0F2FE" stop-opacity="0.46"/>
    </linearGradient>
    <filter id="ic_bebird_gshadow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_bebird_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_bebird_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_bebird_contact)"/>
  <g clip-path="url(#ic_bebird_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_bebird_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_bebird_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#7DD3FC" fill-opacity="0.06"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#041824" stroke-opacity="0.36" stroke-width="5"/>
    <g transform="translate(2.0,3.6)" filter="url(#ic_bebird_gshadow)" opacity="0.42">
      <path d="M88 41.5 H62.5 C54.5 41.5 49 47 49 55 V66.5 C49 70.8 45.8 74 41.5 74 H32 C29.5 74 27.5 72 27.5 69.5 C27.5 67 29.5 65 32 65 H39.5 C40.5 65 41 64.4 41 63.4 V55 C41 42.5 50.2 33.5 62.5 33.5 H88 C90.6 33.5 92.5 35.4 92.5 37.5 C92.5 39.8 90.6 41.5 88 41.5 Z" fill="#020D14"/>
      <path d="M32 78.5 H57.5 C65.5 78.5 71 73 71 65 V53.5 C71 49.2 74.2 46 78.5 46 H88 C90.5 46 92.5 48 92.5 50.5 C92.5 53 90.5 55 88 55 H80.5 C79.5 55 79 55.6 79 56.6 V65 C79 77.5 69.8 86.5 57.5 86.5 H32 C29.4 86.5 27.5 84.6 27.5 82.5 C27.5 80.2 29.4 78.5 32 78.5 Z" fill="#020D14"/>
      <circle cx="60" cy="60" r="4.6" fill="#020D14"/>
    </g>
    <!-- Soft cyan ambient halo behind the hook mark -->
    <g filter="url(#ic_bebird_gshadow)" opacity="0.34">
      <path d="M31 76 H56.5 C64 76 69.5 70.5 69.5 63 V52 C69.5 46.5 74 42 79.5 42 H89" fill="none" stroke="#22D3EE" stroke-width="10" stroke-linecap="round"/>
      <path d="M89 42 H63.5 C56 42 50.5 47.5 50.5 55 V66 C50.5 71.5 46 76 40.5 76 H31" fill="none" stroke="#22D3EE" stroke-width="10" stroke-linecap="round"/>
    </g>
    <!-- Authentic interlocked Bebird dual-ribbon S-hook glyph -->
    <path d="M88 41.5 H62.5 C54.5 41.5 49 47 49 55 V66.5 C49 70.8 45.8 74 41.5 74 H32 C29.5 74 27.5 72 27.5 69.5 C27.5 67 29.5 65 32 65 H39.5 C40.5 65 41 64.4 41 63.4 V55 C41 42.5 50.2 33.5 62.5 33.5 H88 C90.6 33.5 92.5 35.4 92.5 37.5 C92.5 39.8 90.6 41.5 88 41.5 Z" fill="url(#ic_bebird_glyph)" stroke="#E0F2FE" stroke-opacity="0.32" stroke-width="0.6"/>
    <path d="M32 78.5 H57.5 C65.5 78.5 71 73 71 65 V53.5 C71 49.2 74.2 46 78.5 46 H88 C90.5 46 92.5 48 92.5 50.5 C92.5 53 90.5 55 88 55 H80.5 C79.5 55 79 55.6 79 56.6 V65 C79 77.5 69.8 86.5 57.5 86.5 H32 C29.4 86.5 27.5 84.6 27.5 82.5 C27.5 80.2 29.4 78.5 32 78.5 Z" fill="url(#ic_bebird_glyph)" stroke="#E0F2FE" stroke-opacity="0.32" stroke-width="0.6"/>
    <!-- Central otoscope lens node dot -->
    <circle cx="60" cy="60" r="4.6" fill="url(#ic_bebird_glyph)"/>
    <circle cx="58.7" cy="58.7" r="1.4" fill="#FFFFFF" opacity="0.82"/>
    <!-- Subtle top bevel highlights on cyan ribbons -->
    <path d="M62 35.3 H87.2" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.48"/>
    <path d="M32.8 80.3 H57.5" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.40"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_bebird_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.44" filter="url(#ic_bebird_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#BAE6FD" stroke-width="1.8" stroke-linecap="round" opacity="0.32" filter="url(#ic_bebird_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_bebird_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_bebird_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_bebird_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 2. Imaging Edge Mobile — Group: hardware_tools
   * ------------------------------------------------------------------------ */
  {
    id: "imaging_edge",
    pkg: "com.sony.playmemories.mobile",
    name: "Imaging Edge Mobile",
    group: "hardware_tools",
    folder: null,
    tintName: "Sony Crimson-Magenta",
    tintHex: "#E11D48",
    causticHex: "#F43F5E",
    notes: "Matches com.sony.playmemories.mobile screenshot: vibrant crimson-magenta Sony red crystal with subtle translucent internal rose wave and bold sculpted pure-vector white 'IEM' wordmark.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_imaging_edge_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_imaging_edge_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F43F5E" stop-opacity="0.62"/>
      <stop offset="56%" stop-color="#E11D48" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#E11D48" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_imaging_edge_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#4C0519" stop-opacity="0.38"/>
      <stop offset="70%" stop-color="#4C0519" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#4C0519" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_imaging_edge_body" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#F43F5E"/>
      <stop offset="48%" stop-color="#DC143C"/>
      <stop offset="100%" stop-color="#881337"/>
    </linearGradient>
    <radialGradient id="ic_imaging_edge_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FB7185" stop-opacity="0.46"/>
      <stop offset="52%" stop-color="#E11D48" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#4C0519" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_imaging_edge_wave" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FDA4AF" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#FB7185" stop-opacity="0.02"/>
    </linearGradient>
    <linearGradient id="ic_imaging_edge_glyph" x1="18%" y1="10%" x2="82%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="68%" stop-color="#FFF1F2"/>
      <stop offset="100%" stop-color="#FECDD3"/>
    </linearGradient>
    <linearGradient id="ic_imaging_edge_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#FFE4E6" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_imaging_edge_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#9F1239" stop-opacity="0.72"/>
      <stop offset="36%" stop-color="#FB7185" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#FDA4AF" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_imaging_edge_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.88"/>
      <stop offset="30%" stop-color="#FECDD3" stop-opacity="0.48"/>
      <stop offset="68%" stop-color="#FB7185" stop-opacity="0.40"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.86"/>
    </linearGradient>
    <linearGradient id="ic_imaging_edge_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#4C0519" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.56"/>
    </linearGradient>
    <filter id="ic_imaging_edge_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.3"/>
    </filter>
    <filter id="ic_imaging_edge_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_imaging_edge_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_imaging_edge_contact)"/>
  <g clip-path="url(#ic_imaging_edge_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_imaging_edge_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_imaging_edge_bloom)"/>
    <!-- Signature diagonal crimson-rose ribbon wave matching screenshot -->
    <path d="M8 78 C28 56 48 92 78 58 C94 40 104 42 112 36 L112 112 L8 112 Z" fill="url(#ic_imaging_edge_wave)"/>
    <path d="M8 66 C34 86 58 36 112 52 L112 18 C82 12 46 38 8 44 Z" fill="#FFFFFF" fill-opacity="0.06"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#881337" stroke-opacity="0.30" stroke-width="5"/>
    <!-- Drop shadow for pure-vector 'IEM' wordmark -->
    <g transform="translate(2.0,3.6)" filter="url(#ic_imaging_edge_gshadow)" opacity="0.38">
      <rect x="27.5" y="43.5" width="7.2" height="33" rx="1.6" fill="#4C0519"/>
      <path d="M42.5 43.5 H62.5 V50 H49.7 V56.7 H60.5 V63 H49.7 V70 H62.8 V76.5 H42.5 Z" fill="#4C0519"/>
      <path d="M68.5 43.5 H75.8 L81.8 63.2 L87.8 43.5 H95.1 V76.5 H88.5 V55.5 L83.8 70.8 H79.8 L75.1 55.5 V76.5 H68.5 Z" fill="#4C0519"/>
    </g>
    <!-- Pure-vector bold sculpted 'IEM' monogram -->
    <rect x="27.5" y="43.5" width="7.2" height="33" rx="1.6" fill="url(#ic_imaging_edge_glyph)" stroke="#FFFFFF" stroke-width="0.4"/>
    <path d="M42.5 43.5 H62.5 V50 H49.7 V56.7 H60.5 V63 H49.7 V70 H62.8 V76.5 H42.5 Z" fill="url(#ic_imaging_edge_glyph)" stroke="#FFFFFF" stroke-width="0.4"/>
    <path d="M68.5 43.5 H75.8 L81.8 63.2 L87.8 43.5 H95.1 V76.5 H88.5 V55.5 L83.8 70.8 H79.8 L75.1 55.5 V76.5 H68.5 Z" fill="url(#ic_imaging_edge_glyph)" stroke="#FFFFFF" stroke-width="0.4"/>
    <!-- Subtle top sheen line on letters -->
    <path d="M28.5 44.8 H33.7 M43.5 44.8 H61.5 M69.5 44.8 H75 M88.5 44.8 H94.1" fill="none" stroke="#FFFFFF" stroke-width="1.1" stroke-linecap="round" opacity="0.65"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_imaging_edge_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.50" filter="url(#ic_imaging_edge_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_imaging_edge_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_imaging_edge_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_imaging_edge_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_imaging_edge_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 3. TP-Link Tether — Group: hardware_tools
   * ------------------------------------------------------------------------ */
  {
    id: "tplink_tether",
    pkg: "com.tplink.tether",
    name: "Tether",
    group: "hardware_tools",
    folder: null,
    tintName: "Aqua-Teal Crystal",
    tintHex: "#14B8A6",
    causticHex: "#2DD4BF",
    notes: "Authentic TP-Link Tether aqua-teal thick glass squircle housing a crisp porcelain-white sculpted house silhouette with carved-through translucent teal Wi-Fi signal waves and glowing center dot.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_tplink_tether_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_tplink_tether_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#2DD4BF" stop-opacity="0.60"/>
      <stop offset="56%" stop-color="#14B8A6" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#14B8A6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_tplink_tether_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#042F2E" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#042F2E" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#042F2E" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_tplink_tether_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#5EEAD4"/>
      <stop offset="46%" stop-color="#19C2CC"/>
      <stop offset="100%" stop-color="#0E7490"/>
    </linearGradient>
    <radialGradient id="ic_tplink_tether_bloom" cx="76%" cy="80%" r="64%">
      <stop offset="0%" stop-color="#99F6E4" stop-opacity="0.46"/>
      <stop offset="52%" stop-color="#2DD4BF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#083344" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_tplink_tether_glyph" x1="16%" y1="10%" x2="84%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="70%" stop-color="#F0FDFA"/>
      <stop offset="100%" stop-color="#CCFBF1"/>
    </linearGradient>
    <linearGradient id="ic_tplink_tether_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.60"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_tplink_tether_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#0F766E" stop-opacity="0.66"/>
      <stop offset="36%" stop-color="#5EEAD4" stop-opacity="0.54"/>
      <stop offset="72%" stop-color="#99F6E4" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_tplink_tether_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="30%" stop-color="#CCFBF1" stop-opacity="0.52"/>
      <stop offset="68%" stop-color="#2DD4BF" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_tplink_tether_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#042F2E" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_tplink_tether_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_tplink_tether_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_tplink_tether_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_tplink_tether_contact)"/>
  <g clip-path="url(#ic_tplink_tether_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_tplink_tether_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_tplink_tether_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.09"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0F766E" stroke-opacity="0.24" stroke-width="5"/>
    <!-- House silhouette cast shadow -->
    <g transform="translate(2.0,3.8)" filter="url(#ic_tplink_tether_gshadow)" opacity="0.34">
      <path d="M56.5 31.8 C58.5 30 61.5 30 63.5 31.8 L89.5 54.6 C91.8 56.6 90.4 60.5 87.3 60.5 H82.5 V82.5 C82.5 86.1 79.6 89 76 89 H44 C40.4 89 37.5 86.1 37.5 82.5 V60.5 H32.7 C29.6 60.5 28.2 56.6 30.5 54.6 Z" fill="#042F2E"/>
    </g>
    <!-- Crisp white house frame -->
    <path d="M56.5 31.8 C58.5 30 61.5 30 63.5 31.8 L89.5 54.6 C91.8 56.6 90.4 60.5 87.3 60.5 H82.5 V82.5 C82.5 86.1 79.6 89 76 89 H44 C40.4 89 37.5 86.1 37.5 82.5 V60.5 H32.7 C29.6 60.5 28.2 56.6 30.5 54.6 Z" fill="url(#ic_tplink_tether_glyph)" stroke="#FFFFFF" stroke-width="0.6"/>
    <!-- Carved-in translucent teal Wi-Fi cavity -->
    <path d="M44.5 60.2 A22 22 0 0 1 75.5 60.2" fill="none" stroke="#0D9488" stroke-width="5.2" stroke-linecap="round"/>
    <path d="M50.5 67.8 A13.5 13.5 0 0 1 69.5 67.8" fill="none" stroke="#0D9488" stroke-width="5.2" stroke-linecap="round"/>
    <circle cx="60" cy="76.5" r="4.0" fill="#0D9488"/>
    <!-- Crisp roof highlight -->
    <path d="M33.5 55.6 L58.6 33.4 C59.4 32.7 60.6 32.7 61.4 33.4 L86.5 55.6" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" opacity="0.65"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_tplink_tether_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.52" filter="url(#ic_tplink_tether_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_tplink_tether_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_tplink_tether_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_tplink_tether_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_tplink_tether_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 4. Triumph India — Group: hardware_tools
   * ------------------------------------------------------------------------ */
  {
    id: "triumph_india",
    pkg: "com.excellonsoft.bajajtriumph",
    name: "Triumph India",
    group: "hardware_tools",
    folder: null,
    tintName: "Obsidian Matte Chrome",
    tintHex: "#94A3B8",
    causticHex: "#64748B",
    notes: "Deep obsidian matte-black sapphire crystal encasing the official Triumph Motorcycles emblem: brushed silver-white rounded inverted triangle outline framing the symmetrical twin stylized Union Jack (British flag) half-crests forming a negative-space 'T'.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_triumph_india_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_triumph_india_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.40"/>
      <stop offset="58%" stop-color="#475569" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#475569" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_triumph_india_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#020617" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_triumph_india_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#2E323A"/>
      <stop offset="48%" stop-color="#14171C"/>
      <stop offset="100%" stop-color="#07080B"/>
    </linearGradient>
    <radialGradient id="ic_triumph_india_bloom" cx="50%" cy="46%" r="56%">
      <stop offset="0%" stop-color="#CBD5E1" stop-opacity="0.16"/>
      <stop offset="60%" stop-color="#475569" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_triumph_india_chrome" gradientUnits="userSpaceOnUse" x1="26" y1="27" x2="94" y2="92">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="36%" stop-color="#E2E8F0"/>
      <stop offset="70%" stop-color="#CBD5E1"/>
      <stop offset="100%" stop-color="#F1F5F9"/>
    </linearGradient>
    <linearGradient id="ic_triumph_india_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.38"/>
      <stop offset="48%" stop-color="#E2E8F0" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_triumph_india_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.56"/>
      <stop offset="38%" stop-color="#475569" stop-opacity="0.40"/>
      <stop offset="72%" stop-color="#CBD5E1" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_triumph_india_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#F8FAFC" stop-opacity="0.68"/>
      <stop offset="32%" stop-color="#94A3B8" stop-opacity="0.32"/>
      <stop offset="68%" stop-color="#475569" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#E2E8F0" stop-opacity="0.72"/>
    </linearGradient>
    <linearGradient id="ic_triumph_india_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.42"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.42"/>
    </linearGradient>
    <filter id="ic_triumph_india_gshadow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_triumph_india_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_triumph_india_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_triumph_india_contact)"/>
  <g clip-path="url(#ic_triumph_india_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_triumph_india_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_triumph_india_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.035"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#000000" stroke-opacity="0.45" stroke-width="5"/>

    <!-- Drop shadow under official Triumph Motorcycles emblem -->
    <g transform="translate(1.8,3.2)" filter="url(#ic_triumph_india_gshadow)" opacity="0.60">
      <path d="M31.0 29.0 H89.0 C93.6 29.0 95.8 33.4 93.4 37.6 L64.2 89.2 C62.3 92.6 57.7 92.6 55.8 89.2 L26.6 37.6 C24.2 33.4 26.4 29.0 31.0 29.0 Z" fill="none" stroke="#000000" stroke-width="3.6" stroke-linejoin="round"/>
      <polygon points="37.4,45.8 53.3,45.8 53.3,48.9 39.1,48.9" fill="#000000"/>
      <polygon points="50.0,48.9 53.3,48.9 53.3,73.8 50.0,67.8" fill="#000000"/>
      <polygon points="50.0,48.9 50.0,51.7 42.3,56.0 40.9,53.5" fill="#000000"/>
      <polygon points="82.6,45.8 66.7,45.8 66.7,48.9 80.9,48.9" fill="#000000"/>
      <polygon points="70.0,48.9 66.7,48.9 66.7,73.8 70.0,67.8" fill="#000000"/>
      <polygon points="70.0,48.9 70.0,51.7 77.7,56.0 79.1,53.5" fill="#000000"/>
    </g>

    <!-- Official Triumph rounded inverted triangle outline -->
    <path d="M31.0 29.0 H89.0 C93.6 29.0 95.8 33.4 93.4 37.6 L64.2 89.2 C62.3 92.6 57.7 92.6 55.8 89.2 L26.6 37.6 C24.2 33.4 26.4 29.0 31.0 29.0 Z" fill="none" stroke="url(#ic_triumph_india_chrome)" stroke-width="3.3" stroke-linejoin="round"/>

    <!-- Symmetrical twin stylized British Flag / Union Jack half-crests (unified seamless paths, negative-space T center) -->
    <g fill="url(#ic_triumph_india_chrome)">
      <!-- Left half-flag -->
      <path d="M37.4 45.8 H53.3 V73.8 L50.0 67.8 V51.7 L42.3 56.0 L40.9 53.5 L49.1 48.9 H39.1 Z"/>
      <!-- Right half-flag (exact horizontal mirror across x = 60) -->
      <path d="M82.6 45.8 H66.7 V73.8 L70.0 67.8 V51.7 L77.7 56.0 L79.1 53.5 L70.9 48.9 H80.9 Z"/>
    </g>

    <!-- Subtle crisp top-edge specular gleam on triangle crest -->
    <path d="M31.5 28.6 H88.5" fill="none" stroke="#FFFFFF" stroke-width="1.0" stroke-linecap="round" opacity="0.65"/>

    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_triumph_india_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.40" filter="url(#ic_triumph_india_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#CBD5E1" stroke-width="1.8" stroke-linecap="round" opacity="0.30" filter="url(#ic_triumph_india_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_triumph_india_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_triumph_india_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_triumph_india_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 5. Phone Battery Complication — Group: hardware_tools
   * ------------------------------------------------------------------------ */
  {
    id: "phone_battery_comp",
    pkg: "com.weartools.phonebattcomp",
    name: "Phone Battery Complication",
    group: "hardware_tools",
    folder: null,
    tintName: "Gunmetal Emerald Gauge",
    tintHex: "#10B981",
    causticHex: "#34D399",
    notes: "Sleek dark gunmetal-slate optical crystal encasing a glowing emerald-mint circular battery gauge arc wrapping a crisp porcelain-white mini smartphone silhouette.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_phone_battery_comp_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_phone_battery_comp_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#34D399" stop-opacity="0.48"/>
      <stop offset="56%" stop-color="#10B981" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#10B981" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_phone_battery_comp_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.48"/>
      <stop offset="70%" stop-color="#020617" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_phone_battery_comp_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#334155"/>
      <stop offset="48%" stop-color="#1B2533"/>
      <stop offset="100%" stop-color="#0C121D"/>
    </linearGradient>
    <radialGradient id="ic_phone_battery_comp_bloom" cx="62%" cy="54%" r="58%">
      <stop offset="0%" stop-color="#10B981" stop-opacity="0.28"/>
      <stop offset="56%" stop-color="#059669" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_phone_battery_comp_ring" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#A7F3D0"/>
      <stop offset="44%" stop-color="#34D399"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
    <linearGradient id="ic_phone_battery_comp_phone" x1="16%" y1="8%" x2="84%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="72%" stop-color="#E2E8F0"/>
      <stop offset="100%" stop-color="#CBD5E1"/>
    </linearGradient>
    <linearGradient id="ic_phone_battery_comp_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.42"/>
      <stop offset="48%" stop-color="#E2E8F0" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_phone_battery_comp_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.58"/>
      <stop offset="38%" stop-color="#34D399" stop-opacity="0.46"/>
      <stop offset="72%" stop-color="#6EE7B7" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#ECFDF5" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_phone_battery_comp_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#F1F5F9" stop-opacity="0.72"/>
      <stop offset="32%" stop-color="#6EE7B7" stop-opacity="0.34"/>
      <stop offset="68%" stop-color="#475569" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#E2E8F0" stop-opacity="0.74"/>
    </linearGradient>
    <linearGradient id="ic_phone_battery_comp_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.38"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#A7F3D0" stop-opacity="0.46"/>
    </linearGradient>
    <filter id="ic_phone_battery_comp_gshadow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_phone_battery_comp_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_phone_battery_comp_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_phone_battery_comp_contact)"/>
  <g clip-path="url(#ic_phone_battery_comp_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_phone_battery_comp_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_phone_battery_comp_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.045"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#020617" stroke-opacity="0.40" stroke-width="5"/>
    <!-- Recessed complication track ring -->
    <circle cx="60" cy="60" r="30.5" fill="none" stroke="#334155" stroke-width="6.8" opacity="0.72"/>
    <!-- Soft emerald glow under active arc -->
    <path d="M60 29.5 A30.5 30.5 0 1 1 31.2 49.8" fill="none" stroke="#10B981" stroke-width="8.5" stroke-linecap="round" filter="url(#ic_phone_battery_comp_gshadow)" opacity="0.46"/>
    <!-- Active emerald-mint gauge arc (~80%) -->
    <path d="M60 29.5 A30.5 30.5 0 1 1 31.2 49.8" fill="none" stroke="url(#ic_phone_battery_comp_ring)" stroke-width="6.8" stroke-linecap="round"/>
    <!-- Drop shadow under mini smartphone -->
    <g transform="translate(1.8,3.2)" filter="url(#ic_phone_battery_comp_gshadow)" opacity="0.45">
      <rect x="49" y="42" width="22" height="36" rx="4.6" fill="#020617"/>
    </g>
    <!-- Crisp white smartphone silhouette -->
    <rect x="49" y="42" width="22" height="36" rx="4.6" fill="url(#ic_phone_battery_comp_phone)" stroke="#FFFFFF" stroke-width="0.5"/>
    <rect x="52" y="46.5" width="16" height="25.5" rx="2.0" fill="#131D2B"/>
    <!-- Tiny speaker bar & bottom charge pill -->
    <rect x="56.5" y="43.8" width="7" height="1.5" rx="0.75" fill="#475569"/>
    <circle cx="60" cy="75" r="1.4" fill="#475569"/>
    <!-- Mini emerald charge bolt inside screen -->
    <path d="M61.6 51.8 L55.4 60.2 H59.6 L58.4 66.8 L64.6 58.2 H60.4 Z" fill="url(#ic_phone_battery_comp_ring)"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_phone_battery_comp_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.42" filter="url(#ic_phone_battery_comp_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#A7F3D0" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_phone_battery_comp_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_phone_battery_comp_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_phone_battery_comp_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_phone_battery_comp_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 6. Smart Kalimba — Group: hardware_tools
   * ------------------------------------------------------------------------ */
  {
    id: "smart_kalimba",
    pkg: "com.cookandroid.tuner",
    name: "Smart Kalimba",
    group: "hardware_tools",
    folder: null,
    tintName: "Vibrant Turquoise Crystal",
    tintHex: "#0D9488",
    causticHex: "#2DD4BF",
    notes: "Vibrant turquoise-teal molded crystal encasing a subtle recessed acoustic soundhole and 7 crisp porcelain-white graduated vertical kalimba tine bars suspended from a sleek bridge bar.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_smart_kalimba_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_smart_kalimba_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#2DD4BF" stop-opacity="0.58"/>
      <stop offset="56%" stop-color="#0D9488" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#0D9488" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_smart_kalimba_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#042F2E" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#042F2E" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#042F2E" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_smart_kalimba_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#2DD4BF"/>
      <stop offset="48%" stop-color="#0EA5A4"/>
      <stop offset="100%" stop-color="#0B615E"/>
    </linearGradient>
    <radialGradient id="ic_smart_kalimba_bloom" cx="76%" cy="80%" r="64%">
      <stop offset="0%" stop-color="#99F6E4" stop-opacity="0.44"/>
      <stop offset="52%" stop-color="#14B8A6" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#042F2E" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_smart_kalimba_glyph" x1="18%" y1="10%" x2="82%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="72%" stop-color="#F0FDFA"/>
      <stop offset="100%" stop-color="#CCFBF1"/>
    </linearGradient>
    <linearGradient id="ic_smart_kalimba_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_smart_kalimba_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#0F766E" stop-opacity="0.68"/>
      <stop offset="36%" stop-color="#5EEAD4" stop-opacity="0.54"/>
      <stop offset="72%" stop-color="#99F6E4" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_smart_kalimba_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.90"/>
      <stop offset="30%" stop-color="#CCFBF1" stop-opacity="0.50"/>
      <stop offset="68%" stop-color="#2DD4BF" stop-opacity="0.44"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_smart_kalimba_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#042F2E" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_smart_kalimba_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.2"/>
    </filter>
    <filter id="ic_smart_kalimba_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_smart_kalimba_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_smart_kalimba_contact)"/>
  <g clip-path="url(#ic_smart_kalimba_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_smart_kalimba_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_smart_kalimba_bloom)"/>
    <!-- Subtle recessed acoustic soundhole behind tines -->
    <circle cx="60" cy="70" r="21" fill="#042F2E" fill-opacity="0.18"/>
    <circle cx="60" cy="70" r="21" fill="none" stroke="#99F6E4" stroke-opacity="0.22" stroke-width="1.4"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0F766E" stroke-opacity="0.26" stroke-width="5"/>
    <!-- Drop shadow under kalimba bridge & 7 graduated tines -->
    <g transform="translate(1.8,3.4)" filter="url(#ic_smart_kalimba_gshadow)" opacity="0.34">
      <rect x="27" y="34" width="66" height="5.6" rx="2.8" fill="#042F2E"/>
      <rect x="29.4" y="34" width="5.4" height="28" rx="2.7" fill="#042F2E"/>
      <rect x="38.6" y="34" width="5.4" height="36" rx="2.7" fill="#042F2E"/>
      <rect x="47.8" y="34" width="5.4" height="44" rx="2.7" fill="#042F2E"/>
      <rect x="57.0" y="34" width="6.0" height="53" rx="3.0" fill="#042F2E"/>
      <rect x="66.8" y="34" width="5.4" height="44" rx="2.7" fill="#042F2E"/>
      <rect x="76.0" y="34" width="5.4" height="36" rx="2.7" fill="#042F2E"/>
      <rect x="85.2" y="34" width="5.4" height="28" rx="2.7" fill="#042F2E"/>
    </g>
    <!-- Crisp white graduated kalimba tine bars -->
    <rect x="29.4" y="34" width="5.4" height="28" rx="2.7" fill="url(#ic_smart_kalimba_glyph)"/>
    <rect x="38.6" y="34" width="5.4" height="36" rx="2.7" fill="url(#ic_smart_kalimba_glyph)"/>
    <rect x="47.8" y="34" width="5.4" height="44" rx="2.7" fill="url(#ic_smart_kalimba_glyph)"/>
    <rect x="57.0" y="34" width="6.0" height="53" rx="3.0" fill="url(#ic_smart_kalimba_glyph)"/>
    <rect x="66.8" y="34" width="5.4" height="44" rx="2.7" fill="url(#ic_smart_kalimba_glyph)"/>
    <rect x="76.0" y="34" width="5.4" height="36" rx="2.7" fill="url(#ic_smart_kalimba_glyph)"/>
    <rect x="85.2" y="34" width="5.4" height="28" rx="2.7" fill="url(#ic_smart_kalimba_glyph)"/>
    <!-- Horizontal bridge clamp bar -->
    <rect x="25.5" y="32.5" width="69" height="6.2" rx="3.1" fill="#FFFFFF" stroke="#0D9488" stroke-opacity="0.22" stroke-width="0.9"/>
    <path d="M28 34.4 H92" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.72"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_smart_kalimba_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.50" filter="url(#ic_smart_kalimba_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_smart_kalimba_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_smart_kalimba_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_smart_kalimba_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_smart_kalimba_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 7. WallStack — Group: hardware_tools
   * ------------------------------------------------------------------------ */
  {
    id: "wallstack",
    pkg: "com.app.wallstack",
    name: "WallStack",
    group: "hardware_tools",
    folder: null,
    tintName: "Smoked Charcoal & Crimson Stack",
    tintHex: "#E11D48",
    causticHex: "#F43F5E",
    notes: "Dark smoked charcoal optical crystal enclosing three floating isometric beveled diamond layers stacked vertically: obsidian base, brushed silver-pearl mid-plane, and luminous crimson-pink crown layer.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_wallstack_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_wallstack_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F43F5E" stop-opacity="0.46"/>
      <stop offset="56%" stop-color="#E11D48" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#E11D48" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_wallstack_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#09090B" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#09090B" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#09090B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_wallstack_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#2C2C32"/>
      <stop offset="50%" stop-color="#151519"/>
      <stop offset="100%" stop-color="#09090B"/>
    </linearGradient>
    <radialGradient id="ic_wallstack_bloom" cx="50%" cy="38%" r="58%">
      <stop offset="0%" stop-color="#FB7185" stop-opacity="0.22"/>
      <stop offset="56%" stop-color="#E11D48" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#09090B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_wallstack_top" x1="10%" y1="0%" x2="90%" y2="100%">
      <stop offset="0%" stop-color="#FDA4AF"/>
      <stop offset="44%" stop-color="#F43F5E"/>
      <stop offset="100%" stop-color="#BE123C"/>
    </linearGradient>
    <linearGradient id="ic_wallstack_mid" x1="10%" y1="0%" x2="90%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="48%" stop-color="#E2E8F0"/>
      <stop offset="100%" stop-color="#94A3B8"/>
    </linearGradient>
    <linearGradient id="ic_wallstack_bot" x1="10%" y1="0%" x2="90%" y2="100%">
      <stop offset="0%" stop-color="#52525B"/>
      <stop offset="52%" stop-color="#27272A"/>
      <stop offset="100%" stop-color="#18181B"/>
    </linearGradient>
    <linearGradient id="ic_wallstack_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.40"/>
      <stop offset="48%" stop-color="#E4E4E7" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_wallstack_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#71717A" stop-opacity="0.56"/>
      <stop offset="38%" stop-color="#FB7185" stop-opacity="0.44"/>
      <stop offset="72%" stop-color="#FDA4AF" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_wallstack_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#F4F4F5" stop-opacity="0.68"/>
      <stop offset="32%" stop-color="#A1A1AA" stop-opacity="0.32"/>
      <stop offset="68%" stop-color="#E11D48" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#FFE4E6" stop-opacity="0.72"/>
    </linearGradient>
    <linearGradient id="ic_wallstack_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.40"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FECDD3" stop-opacity="0.46"/>
    </linearGradient>
    <filter id="ic_wallstack_gshadow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_wallstack_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_wallstack_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_wallstack_contact)"/>
  <g clip-path="url(#ic_wallstack_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_wallstack_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_wallstack_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.035"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#000000" stroke-opacity="0.44" stroke-width="5"/>
    <!-- Soft shadow below stack -->
    <polygon points="60,64 90,79 60,94 30,79" fill="#000000" opacity="0.50" filter="url(#ic_wallstack_gshadow)"/>
    <!-- Bottom Obsidian Diamond Layer (extruded edge + top face) -->
    <path d="M29 73.5 L60 89 L91 73.5 L91 78 L60 93.5 L29 78 Z" fill="#09090B"/>
    <polygon points="60,58 91,73.5 60,89 29,73.5" fill="url(#ic_wallstack_bot)" stroke="#71717A" stroke-opacity="0.72" stroke-width="0.9"/>
    <!-- Middle Shadow -->
    <polygon points="60,50 86,63 60,76 34,63" fill="#000000" opacity="0.40" filter="url(#ic_wallstack_gshadow)"/>
    <!-- Middle Brushed Silver-Pearl Diamond Layer -->
    <path d="M29 58 L60 73.5 L91 58 L91 62.2 L60 77.7 L29 62.2 Z" fill="#64748B"/>
    <polygon points="60,42.5 91,58 60,73.5 29,58" fill="url(#ic_wallstack_mid)" stroke="#FFFFFF" stroke-opacity="0.78" stroke-width="0.9"/>
    <!-- Top Layer Shadow -->
    <polygon points="60,35 85,47.5 60,60 35,47.5" fill="#4C0519" opacity="0.42" filter="url(#ic_wallstack_gshadow)"/>
    <!-- Top Crimson-Pink Diamond Layer -->
    <path d="M29 42.5 L60 58 L91 42.5 L91 46.8 L60 62.3 L29 46.8 Z" fill="#9F1239"/>
    <polygon points="60,27 91,42.5 60,58 29,42.5" fill="url(#ic_wallstack_top)" stroke="#FFE4E6" stroke-opacity="0.72" stroke-width="0.9"/>
    <!-- Razor highlight on leading diamond apex -->
    <path d="M31.5 42.5 L60 28.4 L88.5 42.5" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.65"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_wallstack_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.42" filter="url(#ic_wallstack_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FECDD3" stroke-width="1.8" stroke-linecap="round" opacity="0.32" filter="url(#ic_wallstack_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_wallstack_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_wallstack_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_wallstack_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 8. Vera Icon Pack — Group: hardware_tools
   * ------------------------------------------------------------------------ */
  {
    id: "vera_iconpack",
    pkg: "cs14.pixelperfect.iconpack.vera",
    name: "Vera",
    group: "hardware_tools",
    folder: null,
    tintName: "Obsidian Teal-Blue Ribbon",
    tintHex: "#06B6D4",
    causticHex: "#38BDF8",
    notes: "Deep obsidian dark sapphire glass encasing the signature Vera sculptural folded 'V' ribbon transitioning smoothly from luminous cyan-mint-teal on the left wing to electric cobalt-sky blue on the right wing.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_vera_iconpack_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_vera_iconpack_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.54"/>
      <stop offset="56%" stop-color="#06B6D4" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#06B6D4" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_vera_iconpack_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.50"/>
      <stop offset="70%" stop-color="#020617" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_vera_iconpack_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#1A273D"/>
      <stop offset="48%" stop-color="#0E1525"/>
      <stop offset="100%" stop-color="#060A13"/>
    </linearGradient>
    <radialGradient id="ic_vera_iconpack_bloom" cx="54%" cy="58%" r="58%">
      <stop offset="0%" stop-color="#06B6D4" stop-opacity="0.26"/>
      <stop offset="56%" stop-color="#2563EB" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_vera_iconpack_rightArm" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#1D4ED8"/>
      <stop offset="48%" stop-color="#3B82F6"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
    <linearGradient id="ic_vera_iconpack_leftArm" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#99F6E4"/>
      <stop offset="48%" stop-color="#22D3EE"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>
    <linearGradient id="ic_vera_iconpack_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.42"/>
      <stop offset="48%" stop-color="#BAE6FD" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_vera_iconpack_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#5EEAD4" stop-opacity="0.58"/>
      <stop offset="38%" stop-color="#38BDF8" stop-opacity="0.42"/>
      <stop offset="72%" stop-color="#60A5FA" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#E0F2FE" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_vera_iconpack_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#CCFBF1" stop-opacity="0.72"/>
      <stop offset="32%" stop-color="#38BDF8" stop-opacity="0.34"/>
      <stop offset="68%" stop-color="#1D4ED8" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#BAE6FD" stop-opacity="0.78"/>
    </linearGradient>
    <linearGradient id="ic_vera_iconpack_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.38"/>
      <stop offset="50%" stop-color="#38BDF8" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#E0F2FE" stop-opacity="0.46"/>
    </linearGradient>
    <filter id="ic_vera_iconpack_gshadow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_vera_iconpack_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_vera_iconpack_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_vera_iconpack_contact)"/>
  <g clip-path="url(#ic_vera_iconpack_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_vera_iconpack_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_vera_iconpack_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#7DD3FC" fill-opacity="0.045"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#020617" stroke-opacity="0.42" stroke-width="5"/>
    <!-- Ambient plasma glow behind the V ribbon -->
    <g filter="url(#ic_vera_iconpack_gshadow)" opacity="0.36">
      <path d="M35 37 L60 83 L85 37" fill="none" stroke="#22D3EE" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <!-- Right blue ascending arm -->
    <path d="M51.5 80.5 L78.8 34.2 C80.8 30.8 85.2 29.6 88.6 31.6 C92 33.6 93.1 38 91.1 41.4 L66.2 84.4 C64.2 87.8 59.8 89 56.4 87 C53 85 49.5 83.9 51.5 80.5 Z" fill="url(#ic_vera_iconpack_rightArm)"/>
    <!-- Folded overlap shadow at apex -->
    <path d="M53 69 L66.2 84.4 L60 89 L49 77 Z" fill="#0F172A" opacity="0.44" filter="url(#ic_vera_iconpack_gshadow)"/>
    <!-- Left luminous cyan-teal descending arm overlapping gracefully -->
    <path d="M28.9 41.4 C26.9 38 28 33.6 31.4 31.6 C34.8 29.6 39.2 30.8 41.2 34.2 L66.2 77.2 C68.2 80.6 67 85 63.6 87 C60.2 89 55.8 87.8 53.8 84.4 Z" fill="url(#ic_vera_iconpack_leftArm)" stroke="#CCFBF1" stroke-opacity="0.38" stroke-width="0.6"/>
    <!-- Sculpted edge specular ribbons -->
    <path d="M33.2 34.8 L56.8 75.5" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" opacity="0.55"/>
    <path d="M87.4 35.6 L73.2 59.8" fill="none" stroke="#E0F2FE" stroke-width="1.2" stroke-linecap="round" opacity="0.42"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_vera_iconpack_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.44" filter="url(#ic_vera_iconpack_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#BAE6FD" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_vera_iconpack_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_vera_iconpack_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_vera_iconpack_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_vera_iconpack_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 9. Game Center — Group: games
   * ------------------------------------------------------------------------ */
  {
    id: "game_center",
    pkg: "com.nearme.gamecenter",
    name: "Game Center",
    group: "games",
    folder: null,
    tintName: "Fiery Orange-Red Crystal",
    tintHex: "#F97316",
    causticHex: "#EF4444",
    notes: "Inspired by com.nearme.gamecenter screenshot controller silhouette: vivid orange-red optical glass tile encasing a bold crisp white ergonomic game controller with recessed D-pad cross and action button cluster.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_game_center_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_game_center_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#EF4444" stop-opacity="0.60"/>
      <stop offset="56%" stop-color="#F97316" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#F97316" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_game_center_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#7C2D12" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#7C2D12" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#7C2D12" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_game_center_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FB923C"/>
      <stop offset="48%" stop-color="#F95716"/>
      <stop offset="100%" stop-color="#C21D1D"/>
    </linearGradient>
    <radialGradient id="ic_game_center_bloom" cx="26%" cy="22%" r="60%">
      <stop offset="0%" stop-color="#FDE047" stop-opacity="0.44"/>
      <stop offset="52%" stop-color="#FB923C" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#991B1B" stop-opacity="0.10"/>
    </radialGradient>
    <linearGradient id="ic_game_center_glyph" x1="18%" y1="10%" x2="82%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="72%" stop-color="#FFF7ED"/>
      <stop offset="100%" stop-color="#FED7AA"/>
    </linearGradient>
    <linearGradient id="ic_game_center_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58"/>
      <stop offset="48%" stop-color="#FFEDD5" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_game_center_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#C2410C" stop-opacity="0.68"/>
      <stop offset="36%" stop-color="#FDBA74" stop-opacity="0.56"/>
      <stop offset="72%" stop-color="#FCA5A5" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_game_center_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.90"/>
      <stop offset="30%" stop-color="#FED7AA" stop-opacity="0.52"/>
      <stop offset="68%" stop-color="#F87171" stop-opacity="0.44"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_game_center_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#7C2D12" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.56"/>
    </linearGradient>
    <filter id="ic_game_center_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_game_center_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_game_center_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_game_center_contact)"/>
  <g clip-path="url(#ic_game_center_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_game_center_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_game_center_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.06"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#9A3412" stroke-opacity="0.28" stroke-width="5"/>
    <!-- Controller cast shadow -->
    <g transform="translate(2.0,3.8)" filter="url(#ic_game_center_gshadow)" opacity="0.38">
      <path d="M40 42 H80 C87 42 91.5 47.2 92.8 54.4 L95.5 70 C96.8 77.6 91.4 83.2 85.2 81.2 C81.8 80.1 79.4 76.8 76.8 73.2 C75.2 71 72.8 69.8 70.2 69.8 H49.8 C47.2 69.8 44.8 71 43.2 73.2 C40.6 76.8 38.2 80.1 34.8 81.2 C28.6 83.2 23.2 77.6 24.5 70 L27.2 54.4 C28.5 47.2 33 42 40 42 Z" fill="#7C2D12"/>
    </g>
    <!-- Crisp white ergonomic controller silhouette -->
    <path d="M40 42 H80 C87 42 91.5 47.2 92.8 54.4 L95.5 70 C96.8 77.6 91.4 83.2 85.2 81.2 C81.8 80.1 79.4 76.8 76.8 73.2 C75.2 71 72.8 69.8 70.2 69.8 H49.8 C47.2 69.8 44.8 71 43.2 73.2 C40.6 76.8 38.2 80.1 34.8 81.2 C28.6 83.2 23.2 77.6 24.5 70 L27.2 54.4 C28.5 47.2 33 42 40 42 Z" fill="url(#ic_game_center_glyph)" stroke="#FFFFFF" stroke-width="0.6"/>
    <!-- Recessed D-Pad cross -->
    <path d="M43.2 50.2 H47.8 V54.4 H52 V59 H47.8 V63.2 H43.2 V59 H39 V54.4 H43.2 Z" fill="#EA580C"/>
    <!-- Recessed right action button diamond -->
    <circle cx="75.5" cy="51.8" r="2.7" fill="#DC2626"/>
    <circle cx="75.5" cy="61.6" r="2.7" fill="#EA580C"/>
    <circle cx="70.6" cy="56.7" r="2.7" fill="#F97316"/>
    <circle cx="80.4" cy="56.7" r="2.7" fill="#DC2626"/>
    <!-- Subtle center start/select pills -->
    <rect x="55.5" y="55.2" width="3.8" height="2.4" rx="1.2" fill="#FDBA74"/>
    <rect x="61.2" y="55.2" width="3.8" height="2.4" rx="1.2" fill="#FDBA74"/>
    <!-- Top shoulder bevel sheen -->
    <path d="M40.5 43.6 H79.5" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" opacity="0.72"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_game_center_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.52" filter="url(#ic_game_center_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_game_center_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_game_center_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_game_center_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_game_center_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 10. Master Duel — Group: games
   * ------------------------------------------------------------------------ */
  {
    id: "master_duel",
    pkg: "jp.konami.masterduel",
    name: "Master Duel",
    group: "games",
    folder: null,
    tintName: "Midnight-Violet Gold Arcane",
    tintHex: "#8B5CF6",
    causticHex: "#F59E0B",
    notes: "Inspired by jp.konami.masterduel indigo-gold arcane presence in screenshot: deep midnight-violet thick crystal housing a glowing golden Duel card frame with an iconic stylized Millennium pyramid-and-eye crest.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_master_duel_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_master_duel_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.54"/>
      <stop offset="56%" stop-color="#7C3AED" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#7C3AED" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_master_duel_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#09061A" stop-opacity="0.50"/>
      <stop offset="70%" stop-color="#09061A" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#09061A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_master_duel_body" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#4C1D95"/>
      <stop offset="48%" stop-color="#22124D"/>
      <stop offset="100%" stop-color="#0D0821"/>
    </linearGradient>
    <radialGradient id="ic_master_duel_bloom" cx="50%" cy="50%" r="56%">
      <stop offset="0%" stop-color="#FACC15" stop-opacity="0.34"/>
      <stop offset="52%" stop-color="#8B5CF6" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#09061A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_master_duel_gold" x1="12%" y1="8%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="42%" stop-color="#FBBF24"/>
      <stop offset="78%" stop-color="#D97706"/>
      <stop offset="100%" stop-color="#FDE047"/>
    </linearGradient>
    <linearGradient id="ic_master_duel_cardFace" x1="18%" y1="10%" x2="82%" y2="90%">
      <stop offset="0%" stop-color="#312E81"/>
      <stop offset="52%" stop-color="#1E1B4B"/>
      <stop offset="100%" stop-color="#0F0B2B"/>
    </linearGradient>
    <linearGradient id="ic_master_duel_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.44"/>
      <stop offset="48%" stop-color="#EDE9FE" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_master_duel_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#A78BFA" stop-opacity="0.62"/>
      <stop offset="38%" stop-color="#7C3AED" stop-opacity="0.42"/>
      <stop offset="72%" stop-color="#FBBF24" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FEF3C7" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_master_duel_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FEF3C7" stop-opacity="0.76"/>
      <stop offset="32%" stop-color="#A78BFA" stop-opacity="0.38"/>
      <stop offset="68%" stop-color="#D97706" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#FDE68A" stop-opacity="0.82"/>
    </linearGradient>
    <linearGradient id="ic_master_duel_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#09061A" stop-opacity="0.38"/>
      <stop offset="50%" stop-color="#C4B5FD" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FDE68A" stop-opacity="0.48"/>
    </linearGradient>
    <filter id="ic_master_duel_gshadow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_master_duel_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_master_duel_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_master_duel_contact)"/>
  <g clip-path="url(#ic_master_duel_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_master_duel_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_master_duel_bloom)"/>
    <!-- Subtle arcane compass circle watermark -->
    <circle cx="60" cy="60" r="37" fill="none" stroke="#FBBF24" stroke-opacity="0.20" stroke-width="1.2"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#09061A" stroke-opacity="0.40" stroke-width="5"/>
    <!-- Angled secondary card silhouette -->
    <g transform="rotate(-11 60 60)">
      <rect x="38" y="29" width="44" height="62" rx="5.5" fill="#1E1B4B" stroke="#A78BFA" stroke-opacity="0.58" stroke-width="1.6"/>
    </g>
    <!-- Primary card shadow & golden aura -->
    <rect x="39" y="30" width="46" height="64" rx="6" fill="#09061A" opacity="0.50" filter="url(#ic_master_duel_gshadow)"/>
    <rect x="37" y="28" width="46" height="64" rx="6" fill="#F59E0B" opacity="0.28" filter="url(#ic_master_duel_gshadow)"/>
    <!-- Primary beveled gold Duel card -->
    <rect x="37" y="28" width="46" height="64" rx="6" fill="url(#ic_master_duel_gold)" stroke="#FEF9C3" stroke-width="0.6"/>
    <rect x="41.5" y="32.5" width="37" height="55" rx="3.4" fill="url(#ic_master_duel_cardFace)"/>
    <!-- Stylized Millennium inverted pyramid & eye crest inside card -->
    <polygon points="46.5,45.5 73.5,45.5 60,72.5" fill="url(#ic_master_duel_gold)" stroke="#FEF9C3" stroke-width="0.6"/>
    <polygon points="51.2,48.8 68.8,48.8 60,66.2" fill="#1E1B4B"/>
    <!-- Glowing stylized arcane eye -->
    <path d="M53.5 55.2 Q60 49.5 66.5 55.2 Q60 60.8 53.5 55.2 Z" fill="url(#ic_master_duel_gold)"/>
    <circle cx="60" cy="55.2" r="2.2" fill="#312E81"/>
    <!-- Tiny top card bail ring & bottom star spark -->
    <circle cx="60" cy="40.2" r="3.1" fill="none" stroke="url(#ic_master_duel_gold)" stroke-width="1.8"/>
    <path d="M60 76.5 L61.5 80.2 L65.2 81.7 L61.5 83.2 L60 86.9 L58.5 83.2 L54.8 81.7 L58.5 80.2 Z" fill="#FEF08A"/>
    <!-- Sparkle glints flanking card -->
    <path d="M26 39 L27.6 42.6 L31.2 44.2 L27.6 45.8 L26 49.4 L24.4 45.8 L20.8 44.2 L24.4 42.6 Z" fill="#FDE047" opacity="0.88"/>
    <path d="M92 70 L93.2 72.8 L96 74 L93.2 75.2 L92 78 L90.8 75.2 L88 74 L90.8 72.8 Z" fill="#FEF08A" opacity="0.82"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_master_duel_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.46" filter="url(#ic_master_duel_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FDE68A" stroke-width="1.8" stroke-linecap="round" opacity="0.38" filter="url(#ic_master_duel_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_master_duel_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_master_duel_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_master_duel_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 11. Stumble Guys — Group: games
   * ------------------------------------------------------------------------ */
  {
    id: "stumble_guys",
    pkg: "com.kitkagames.fallbuddies",
    name: "Stumble Guys",
    group: "games",
    folder: null,
    tintName: "Sky-Blue & Gold Crystal",
    tintHex: "#0EA5E9",
    causticHex: "#FACC15",
    notes: "Vibrant sky-blue crystal with sunlit gold lower-right refraction housing a bold playful sculpted porcelain bean character silhouette crowned with a chunky golden 3-point victory crown.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_stumble_guys_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_stumble_guys_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FACC15" stop-opacity="0.58"/>
      <stop offset="56%" stop-color="#0EA5E9" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#0EA5E9" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_stumble_guys_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#0C4A6E" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#0C4A6E" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_stumble_guys_body" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="52%" stop-color="#0284C7"/>
      <stop offset="100%" stop-color="#0369A1"/>
    </linearGradient>
    <radialGradient id="ic_stumble_guys_bloom" cx="76%" cy="84%" r="60%">
      <stop offset="0%" stop-color="#FDE047" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#38BDF8" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#0369A1" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_stumble_guys_bean" x1="20%" y1="10%" x2="80%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="66%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#CBD5E1"/>
    </linearGradient>
    <linearGradient id="ic_stumble_guys_crown" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="48%" stop-color="#FACC15"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
    <linearGradient id="ic_stumble_guys_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.60"/>
      <stop offset="48%" stop-color="#E0F2FE" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_stumble_guys_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#0369A1" stop-opacity="0.68"/>
      <stop offset="36%" stop-color="#7DD3FC" stop-opacity="0.54"/>
      <stop offset="72%" stop-color="#FDE047" stop-opacity="0.76"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_stumble_guys_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="30%" stop-color="#BAE6FD" stop-opacity="0.52"/>
      <stop offset="68%" stop-color="#FEF08A" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_stumble_guys_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_stumble_guys_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_stumble_guys_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_stumble_guys_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_stumble_guys_contact)"/>
  <g clip-path="url(#ic_stumble_guys_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_stumble_guys_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_stumble_guys_bloom)"/>
    <!-- Subtle sunlit radial burst streaks -->
    <circle cx="60" cy="58" r="36" fill="#FFFFFF" fill-opacity="0.08"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0369A1" stroke-opacity="0.24" stroke-width="5"/>
    <!-- Shadow under playful bean + crown -->
    <g transform="translate(2.0,3.8)" filter="url(#ic_stumble_guys_gshadow)" opacity="0.34">
      <path d="M35 88 C35 58 44 45 60 45 C76 45 85 58 85 88 Z" fill="#0C4A6E"/>
      <path d="M40 46 L44 27 L55 37 L60 22 L65 37 L76 27 L80 46 Z" fill="#0C4A6E"/>
    </g>
    <!-- Playful chubby white bean bust silhouette -->
    <path d="M33 94 C33 58 43 44.5 60 44.5 C77 44.5 87 58 87 94 Z" fill="url(#ic_stumble_guys_bean)" stroke="#FFFFFF" stroke-width="0.6"/>
    <!-- Cheerful oval faceplate & eyes -->
    <ellipse cx="60" cy="68.5" rx="18.5" ry="14" fill="#FED7AA" stroke="#FDBA74" stroke-width="0.8"/>
    <ellipse cx="53" cy="66.5" rx="2.7" ry="4.4" fill="#1E293B"/>
    <ellipse cx="67" cy="66.5" rx="2.7" ry="4.4" fill="#1E293B"/>
    <circle cx="52.2" cy="64.8" r="1.1" fill="#FFFFFF"/>
    <circle cx="66.2" cy="64.8" r="1.1" fill="#FFFFFF"/>
    <path d="M55.2 74.2 Q60 78.2 64.8 74.2" fill="none" stroke="#9A3412" stroke-width="2.1" stroke-linecap="round"/>
    <!-- Chunky golden 3-point victory crown perched playfully -->
    <g transform="rotate(-4 60 39)">
      <path d="M39.5 47.5 L42.5 29.5 L53.5 39 L60 24.5 L66.5 39 L77.5 29.5 L80.5 47.5 Q60 51.2 39.5 47.5 Z" fill="url(#ic_stumble_guys_crown)" stroke="#FEF9C3" stroke-width="0.7" stroke-linejoin="round"/>
      <circle cx="42.5" cy="28.5" r="3.0" fill="#FEF08A"/>
      <circle cx="60" cy="23.5" r="3.6" fill="#EF4444" stroke="#FEF08A" stroke-width="1.2"/>
      <circle cx="77.5" cy="28.5" r="3.0" fill="#FEF08A"/>
      <path d="M42.5 44.5 Q60 47.2 77.5 44.5" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" opacity="0.62"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_stumble_guys_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.54" filter="url(#ic_stumble_guys_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FEF08A" stroke-width="1.8" stroke-linecap="round" opacity="0.40" filter="url(#ic_stumble_guys_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_stumble_guys_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_stumble_guys_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_stumble_guys_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 12. Sugar and Spice — Group: games
   * ------------------------------------------------------------------------ */
  {
    id: "sugar_and_spice",
    pkg: "com.busbercs.sugar",
    name: "Sugar and Spice",
    group: "games",
    folder: null,
    tintName: "Warm Cream-Pearl Blush",
    tintHex: "#F472B6",
    causticHex: "#FBCFE8",
    notes: "Soft warm cream-pearl frosted crystal encasing an adorable sculpted round white bear/chibi face with pastel-pink inner ears, rosy blush cheeks, glossy espresso eyes, and a charming coral-rose ribbon bow.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_sugar_and_spice_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_sugar_and_spice_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F9A8D4" stop-opacity="0.54"/>
      <stop offset="56%" stop-color="#FDE68A" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#FBCFE8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_sugar_and_spice_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#831843" stop-opacity="0.22"/>
      <stop offset="70%" stop-color="#831843" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#831843" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_sugar_and_spice_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FFFDF8"/>
      <stop offset="48%" stop-color="#FCE7F3"/>
      <stop offset="100%" stop-color="#FDE6D4"/>
    </linearGradient>
    <radialGradient id="ic_sugar_and_spice_bloom" cx="76%" cy="84%" r="62%">
      <stop offset="0%" stop-color="#FBCFE8" stop-opacity="0.52"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#F5D0FE" stop-opacity="0.08"/>
    </radialGradient>
    <linearGradient id="ic_sugar_and_spice_bear" x1="20%" y1="10%" x2="80%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="72%" stop-color="#FFF8F4"/>
      <stop offset="100%" stop-color="#F3E5E1"/>
    </linearGradient>
    <radialGradient id="ic_sugar_and_spice_blush" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FB7185" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#FDA4AF" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_sugar_and_spice_bow" x1="10%" y1="0%" x2="90%" y2="100%">
      <stop offset="0%" stop-color="#FB7185"/>
      <stop offset="52%" stop-color="#F43F5E"/>
      <stop offset="100%" stop-color="#E11D48"/>
    </linearGradient>
    <linearGradient id="ic_sugar_and_spice_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.68"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_sugar_and_spice_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#D6B4BA" stop-opacity="0.64"/>
      <stop offset="38%" stop-color="#FBCFE8" stop-opacity="0.58"/>
      <stop offset="72%" stop-color="#FED7AA" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_sugar_and_spice_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#FCE7F3" stop-opacity="0.60"/>
      <stop offset="68%" stop-color="#FDE6D4" stop-opacity="0.54"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_sugar_and_spice_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#BE185D" stop-opacity="0.16"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.66"/>
    </linearGradient>
    <filter id="ic_sugar_and_spice_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_sugar_and_spice_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_sugar_and_spice_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_sugar_and_spice_contact)"/>
  <g clip-path="url(#ic_sugar_and_spice_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_sugar_and_spice_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_sugar_and_spice_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.18"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#E2B6C4" stroke-opacity="0.26" stroke-width="5"/>
    <!-- Soft shadow under chibi bear head -->
    <g transform="translate(1.8,3.4)" filter="url(#ic_sugar_and_spice_gshadow)" opacity="0.24">
      <circle cx="38" cy="43" r="11" fill="#831843"/>
      <circle cx="82" cy="43" r="11" fill="#831843"/>
      <ellipse cx="60" cy="64" rx="29" ry="24.5" fill="#831843"/>
    </g>
    <!-- Cute round bear ears with pastel pink inner ovals -->
    <circle cx="38" cy="43" r="10.8" fill="url(#ic_sugar_and_spice_bear)" stroke="#DFC0C2" stroke-width="1.4"/>
    <circle cx="38.5" cy="43.5" r="5.6" fill="#FBCFE8"/>
    <circle cx="82" cy="43" r="10.8" fill="url(#ic_sugar_and_spice_bear)" stroke="#DFC0C2" stroke-width="1.4"/>
    <circle cx="81.5" cy="43.5" r="5.6" fill="#FBCFE8"/>
    <!-- Plump round white bear face -->
    <ellipse cx="60" cy="64" rx="29.5" ry="25" fill="url(#ic_sugar_and_spice_bear)" stroke="#DFC0C2" stroke-width="1.5"/>
    <!-- Rosy blush cheeks -->
    <ellipse cx="43.5" cy="68.5" rx="7.2" ry="4.5" fill="url(#ic_sugar_and_spice_blush)"/>
    <ellipse cx="76.5" cy="68.5" rx="7.2" ry="4.5" fill="url(#ic_sugar_and_spice_blush)"/>
    <!-- Glossy dark-espresso eyes with crisp catchlights -->
    <circle cx="49" cy="61.5" r="3.6" fill="#3B2322"/>
    <circle cx="71" cy="61.5" r="3.6" fill="#3B2322"/>
    <circle cx="47.9" cy="60.3" r="1.25" fill="#FFFFFF"/>
    <circle cx="69.9" cy="60.3" r="1.25" fill="#FFFFFF"/>
    <!-- Sweet tiny button nose & smile -->
    <ellipse cx="60" cy="65.8" rx="3.1" ry="2.2" fill="#5A3331"/>
    <path d="M55.2 70 Q57.6 72.8 60 69.8 Q62.4 72.8 64.8 70" fill="none" stroke="#5A3331" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Charming tilted coral-rose ribbon bow on upper-left ear -->
    <g transform="rotate(-18 45 36)">
      <path d="M45 36 C37 29.5 32.5 33.5 35.5 39 C37.5 42.5 42.5 39.5 45 36 Z" fill="url(#ic_sugar_and_spice_bow)" stroke="#FFE4E6" stroke-width="0.6"/>
      <path d="M45 36 C53 29.5 57.5 33.5 54.5 39 C52.5 42.5 47.5 39.5 45 36 Z" fill="url(#ic_sugar_and_spice_bow)" stroke="#FFE4E6" stroke-width="0.6"/>
      <circle cx="45" cy="36" r="3.0" fill="#FB7185" stroke="#FFE4E6" stroke-width="0.7"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_sugar_and_spice_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.58" filter="url(#ic_sugar_and_spice_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.40" filter="url(#ic_sugar_and_spice_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_sugar_and_spice_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_sugar_and_spice_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_sugar_and_spice_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 13. XCOM 2 — Group: games
   * ------------------------------------------------------------------------ */
  {
    id: "xcom_2",
    pkg: "com.feralinteractive.xcom2_android",
    name: "XCOM 2",
    group: "games",
    folder: null,
    tintName: "Tactical Charcoal-Cyan Armor",
    tintHex: "#06B6D4",
    causticHex: "#22D3EE",
    notes: "Deep tactical charcoal-teal armored crystal encasing a glowing plasma-cyan alien visor chevron framing a sharp chamfered titanium pure-vector 'X2' military stencil emblem.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_xcom_2_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_xcom_2_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#22D3EE" stop-opacity="0.54"/>
      <stop offset="56%" stop-color="#06B6D4" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#06B6D4" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_xcom_2_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#02080A" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#02080A" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#02080A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_xcom_2_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#22323A"/>
      <stop offset="48%" stop-color="#101A20"/>
      <stop offset="100%" stop-color="#060B0E"/>
    </linearGradient>
    <radialGradient id="ic_xcom_2_bloom" cx="54%" cy="56%" r="56%">
      <stop offset="0%" stop-color="#22D3EE" stop-opacity="0.28"/>
      <stop offset="56%" stop-color="#0891B2" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#02080A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_xcom_2_steel" x1="12%" y1="8%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="42%" stop-color="#CBD5E1"/>
      <stop offset="78%" stop-color="#64748B"/>
      <stop offset="100%" stop-color="#94A3B8"/>
    </linearGradient>
    <linearGradient id="ic_xcom_2_cyan" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#CFFAFE"/>
      <stop offset="46%" stop-color="#22D3EE"/>
      <stop offset="100%" stop-color="#0891B2"/>
    </linearGradient>
    <linearGradient id="ic_xcom_2_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.40"/>
      <stop offset="48%" stop-color="#CFFAFE" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_xcom_2_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.60"/>
      <stop offset="38%" stop-color="#22D3EE" stop-opacity="0.46"/>
      <stop offset="72%" stop-color="#67E8F9" stop-opacity="0.66"/>
      <stop offset="100%" stop-color="#ECFEFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_xcom_2_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#E2E8F0" stop-opacity="0.72"/>
      <stop offset="32%" stop-color="#67E8F9" stop-opacity="0.34"/>
      <stop offset="68%" stop-color="#334155" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#CFFAFE" stop-opacity="0.76"/>
    </linearGradient>
    <linearGradient id="ic_xcom_2_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#02080A" stop-opacity="0.42"/>
      <stop offset="50%" stop-color="#22D3EE" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#CFFAFE" stop-opacity="0.46"/>
    </linearGradient>
    <filter id="ic_xcom_2_gshadow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_xcom_2_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_xcom_2_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_xcom_2_contact)"/>
  <g clip-path="url(#ic_xcom_2_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_xcom_2_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_xcom_2_bloom)"/>
    <!-- Subtle armored corner brackets -->
    <path d="M24 34 V26 H34 M96 34 V26 H86 M24 86 V94 H34 M96 86 V94 H86" fill="none" stroke="#64748B" stroke-opacity="0.42" stroke-width="1.8" stroke-linecap="square"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#02080A" stroke-opacity="0.44" stroke-width="5"/>
    <!-- Glowing plasma alien visor chevron V-slash -->
    <path d="M26 67 L60 85 L94 67" fill="none" stroke="#22D3EE" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" filter="url(#ic_xcom_2_gshadow)" opacity="0.62"/>
    <path d="M26 67 L60 85 L94 67 L94 71.5 L60 89.5 L26 71.5 Z" fill="url(#ic_xcom_2_cyan)"/>
    <!-- Cast shadow under bold 'X2' emblem -->
    <g transform="translate(1.8,3.2)" filter="url(#ic_xcom_2_gshadow)" opacity="0.48">
      <path d="M27 36 H36.5 L45 50.2 L53.5 36 H63 L50 56 L63.5 76 H54 L45 61.5 L36 76 H26.5 L40 56 Z" fill="#000000"/>
      <path d="M68 41.5 L72.5 36 H89.5 L94 41.5 V52.5 L89.5 57.5 H75.5 V67.5 H94 V76 H66.5 V56 L71 51 H84.5 V44 H74 V46.8 H68 Z" fill="#000000"/>
    </g>
    <!-- Pure-vector brushed titanium 'X' -->
    <path d="M27 35.5 H36.5 L45 49.6 L53.5 35.5 H63 L49.8 55.2 L63.2 74 H53.6 L45 59.8 L36.4 74 H26.8 L40.2 55.2 Z" fill="url(#ic_xcom_2_steel)" stroke="#FFFFFF" stroke-opacity="0.34" stroke-width="0.5"/>
    <!-- Pure-vector glowing plasma-cyan stencil '2' -->
    <path d="M67.2 41 L72.2 35.5 H88.8 L93.6 41 V51.2 L88.8 56.5 H75.8 V66 H93.6 V74 H66.5 V55.5 L71.2 50.2 H84.2 V43.2 H74.5 V46.5 H67.2 Z" fill="url(#ic_xcom_2_cyan)" stroke="#ECFEFF" stroke-opacity="0.40" stroke-width="0.5"/>
    <!-- Crisp leading edge highlight -->
    <path d="M28 37 H35.8 M54.2 37 H62 M73 37 H88" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.62"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_xcom_2_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.42" filter="url(#ic_xcom_2_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#67E8F9" stroke-width="1.8" stroke-linecap="round" opacity="0.36" filter="url(#ic_xcom_2_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_xcom_2_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_xcom_2_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_xcom_2_outerRim)" stroke-width="1.7"/>
</svg>`
  }
];
