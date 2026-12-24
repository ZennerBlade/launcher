/* ============================================================================
 * Obsidian Launcher — Theme #1: Encased Thick Glass
 * Page 1 — Money Shelf Icon Pack (15 Hand-Crafted Physical Optical Glass SVGs)
 *
 * Schema per entry:
 *   { id, pkg, name, group, folder, tintName, tintHex, causticHex, notes, svg }
 *
 * Folders: "Finance" (4), "Bank" (7), "Upi" (3), null (1)
 * All SVG <defs> IDs are uniquely prefixed with ic_<id>_.
 * ============================================================================ */

window.THICK_GLASS_P1_MONEY = [
  /* --------------------------------------------------------------------------
   * 1. CRED — Folder: Finance
   * ------------------------------------------------------------------------ */
  {
    id: "cred",
    pkg: "com.dreamplug.androidapp",
    name: "CRED",
    group: "money",
    folder: "Finance",
    tintName: "Obsidian Luxury Crystal",
    tintHex: "#181B24",
    causticHex: "#94A3B8",
    notes: "Obsidian-black luxury crystal squircle (#111318 -> #242833) with brushed-platinum geometric CRED double-nested shield emblem sculpted inside and subtle platinum-slate floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_cred_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_cred_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.46"/>
      <stop offset="55%" stop-color="#475569" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_cred_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.44"/>
      <stop offset="70%" stop-color="#020617" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_cred_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#242833" stop-opacity="0.95"/>
      <stop offset="38%" stop-color="#181C24" stop-opacity="0.95"/>
      <stop offset="74%" stop-color="#111318" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#1B1F2A" stop-opacity="0.97"/>
    </linearGradient>
    <radialGradient id="ic_cred_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#CBD5E1" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#64748B" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0.24"/>
    </radialGradient>
    <linearGradient id="ic_cred_platinum" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="36%" stop-color="#E2E8F0"/>
      <stop offset="68%" stop-color="#CBD5E1"/>
      <stop offset="100%" stop-color="#94A3B8"/>
    </linearGradient>
    <linearGradient id="ic_cred_shieldFill" x1="18%" y1="12%" x2="82%" y2="88%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="55%" stop-color="#94A3B8" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0.22"/>
    </linearGradient>
    <linearGradient id="ic_cred_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#E2E8F0" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_cred_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.88"/>
      <stop offset="34%" stop-color="#475569" stop-opacity="0.66"/>
      <stop offset="70%" stop-color="#CBD5E1" stop-opacity="0.76"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_cred_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.90"/>
      <stop offset="30%" stop-color="#94A3B8" stop-opacity="0.44"/>
      <stop offset="68%" stop-color="#64748B" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_cred_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.48"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#E2E8F0" stop-opacity="0.56"/>
    </linearGradient>
    <filter id="ic_cred_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_cred_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_cred_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_cred_contact)"/>
  <g clip-path="url(#ic_cred_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_cred_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_cred_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.05"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#020617" stroke-opacity="0.42" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_cred_gshadow)" opacity="0.56">
      <path d="M34 30 L86 30 L86 68.5 L60 91 L34 68.5 Z" fill="none" stroke="#000000" stroke-width="5.2" stroke-linejoin="miter"/>
      <path d="M44 40 L76 40 L76 64 L60 77.8 L44 64 Z" fill="none" stroke="#000000" stroke-width="4.2" stroke-linejoin="miter"/>
    </g>
    <path d="M34 30 L86 30 L86 68.5 L60 91 L34 68.5 Z" fill="url(#ic_cred_shieldFill)" stroke="url(#ic_cred_platinum)" stroke-width="4.6" stroke-linejoin="miter"/>
    <path d="M44 40 L76 40 L76 63.8 L60 77.6 L44 63.8 L44 50.5 L66 50.5 L66 60.2 L60 65.4 L54 60.2" fill="none" stroke="url(#ic_cred_platinum)" stroke-width="3.6" stroke-linecap="square" stroke-linejoin="miter"/>
    <path d="M36 30 L84 30" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.92"/>
    <path d="M45.5 40 L74.5 40" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.82"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_cred_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_cred_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_cred_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_cred_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_cred_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_cred_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 2. Simpl — Folder: Finance
   * ------------------------------------------------------------------------ */
  {
    id: "simpl",
    pkg: "com.simpl.android",
    name: "Simpl",
    group: "money",
    folder: "Finance",
    tintName: "Mint-Teal Crystal",
    tintHex: "#00D1B2",
    causticHex: "#00D1B2",
    notes: "Vibrant mint-teal (#00D1B2 / #00A896) thick molded crystal squircle with sculpted glossy porcelain-white geometric 'S' ribbon glyph floating inside and glowing aqua-mint floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_simpl_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_simpl_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#00D1B2" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#2DD4BF" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#00D1B2" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_simpl_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#042F2E" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#042F2E" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#042F2E" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_simpl_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#009688" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#00A896" stop-opacity="0.86"/>
      <stop offset="74%" stop-color="#00D1B2" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#00BFA5" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_simpl_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#99F6E4" stop-opacity="0.74"/>
      <stop offset="48%" stop-color="#2DD4BF" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#0F766E" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_simpl_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="58%" stop-color="#F0FDFA"/>
      <stop offset="100%" stop-color="#CCFBF1"/>
    </linearGradient>
    <linearGradient id="ic_simpl_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_simpl_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#115E59" stop-opacity="0.76"/>
      <stop offset="34%" stop-color="#0D9488" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#5EEAD4" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_simpl_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#99F6E4" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#2DD4BF" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_simpl_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#134E4A" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_simpl_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_simpl_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_simpl_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_simpl_contact)"/>
  <g clip-path="url(#ic_simpl_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_simpl_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_simpl_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0F766E" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_simpl_gshadow)" opacity="0.42">
      <path d="M76.5 34.5 C71.5 30.2 65.2 28.2 58.2 28.2 C44.8 28.2 35.6 35.4 35.6 46.2 C35.6 56.6 43.2 61.8 55.6 64.6 L63.2 66.4 C70.2 68.0 73.2 70.6 73.2 74.6 C73.2 79.6 68.0 82.6 59.6 82.6 C52.2 82.6 45.8 79.8 40.8 75.2 L34.0 83.6 C40.4 89.4 49.4 92.4 59.8 92.4 C75.2 92.4 85.2 84.8 85.2 73.4 C85.2 63.2 78.2 57.6 64.4 54.6 L56.8 52.9 C49.8 51.3 47.4 49.2 47.4 45.4 C47.4 41.0 51.8 38.0 58.8 38.0 C64.8 38.0 69.8 40.2 73.4 43.8 L80.8 36.4 C79.4 35.4 77.9 35.6 76.5 34.5 Z" fill="#042F2E"/>
    </g>
    <path d="M77.8 34.8 C72.6 30.4 65.8 28.2 58.2 28.2 C44.8 28.2 35.6 35.4 35.6 46.2 C35.6 56.6 43.2 61.8 55.6 64.6 L63.2 66.4 C70.2 68.0 73.2 70.6 73.2 74.6 C73.2 79.6 68.0 82.6 59.6 82.6 C52.2 82.6 45.8 79.8 40.8 75.2 L34.2 83.4 C40.6 89.2 49.5 92.4 59.8 92.4 C75.2 92.4 85.2 84.8 85.2 73.4 C85.2 63.2 78.2 57.6 64.4 54.6 L56.8 52.9 C49.8 51.3 47.4 49.2 47.4 45.4 C47.4 41.0 51.8 38.0 58.8 38.0 C64.8 38.0 69.8 40.2 73.6 43.8 L80.4 36.8 C79.6 36.1 78.7 35.5 77.8 34.8 Z" fill="url(#ic_simpl_glyph)" stroke="#FFFFFF" stroke-width="1.1" stroke-linejoin="round"/>
    <path d="M40.5 44.5 C40.8 36.8 48.2 31.6 58.5 31.4 C64.6 31.3 69.8 33.0 74.2 36.2" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.92"/>
    <path d="M56.5 56.2 L65.8 58.2 C74.2 60.0 79.8 63.6 81.4 70.0" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.80"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_simpl_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_simpl_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_simpl_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_simpl_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_simpl_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_simpl_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 3. Upstox — Folder: Finance
   * ------------------------------------------------------------------------ */
  {
    id: "upstox",
    pkg: "in.upstox.app",
    name: "Upstox",
    group: "money",
    folder: "Finance",
    tintName: "Royal-Violet Crystal",
    tintHex: "#6D28D9",
    causticHex: "#7C3AED",
    notes: "Rich royal-violet (#5B21B6 / #7C3AED) thick molded crystal squircle with sculpted porcelain-white bold Upstox 'U' wave emblem suspended inside and radiant violet floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_upstox_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_upstox_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#A78BFA" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#7C3AED" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_upstox_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#2E1065" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#2E1065" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#2E1065" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_upstox_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#4C1D95" stop-opacity="0.93"/>
      <stop offset="38%" stop-color="#5B21B6" stop-opacity="0.88"/>
      <stop offset="74%" stop-color="#7C3AED" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#6D28D9" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_upstox_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#DDD6FE" stop-opacity="0.68"/>
      <stop offset="48%" stop-color="#A78BFA" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#3B0764" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_upstox_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="58%" stop-color="#F5F3FF"/>
      <stop offset="100%" stop-color="#DDD6FE"/>
    </linearGradient>
    <linearGradient id="ic_upstox_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_upstox_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#2E1065" stop-opacity="0.78"/>
      <stop offset="34%" stop-color="#6D28D9" stop-opacity="0.56"/>
      <stop offset="70%" stop-color="#C4B5FD" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_upstox_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#DDD6FE" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#8B5CF6" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_upstox_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#2E1065" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_upstox_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_upstox_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_upstox_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_upstox_contact)"/>
  <g clip-path="url(#ic_upstox_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_upstox_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_upstox_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.09"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#4C1D95" stroke-opacity="0.30" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_upstox_gshadow)" opacity="0.46">
      <path d="M31 40.5 C31 37.2 33.7 34.5 37 34.5 C40.3 34.5 43 37.2 43 40.5 L43 62.5 C43 71.2 49.6 77.6 58.2 77.6 C66.8 77.6 73.4 71.2 73.4 62.5 L73.4 45.2 C73.4 39.2 78.2 34.4 84.2 34.4 L87 34.4 C89.8 34.4 91.4 37.2 90 39.6 C87.8 43.2 85.4 45.4 85.4 49.4 L85.4 63.2 C85.4 78.2 73.6 89.4 58.2 89.4 C42.8 89.4 31 78.2 31 63.2 Z" fill="#2E1065"/>
    </g>
    <path d="M31 40.5 C31 37.2 33.7 34.5 37 34.5 C40.3 34.5 43 37.2 43 40.5 L43 62.5 C43 71.2 49.6 77.6 58.2 77.6 C66.8 77.6 73.4 71.2 73.4 62.5 L73.4 45.2 C73.4 39.2 78.2 34.4 84.2 34.4 L87 34.4 C89.8 34.4 91.4 37.2 90 39.6 C87.8 43.2 85.4 45.4 85.4 49.4 L85.4 63.2 C85.4 78.2 73.6 89.4 58.2 89.4 C42.8 89.4 31 78.2 31 63.2 Z" fill="url(#ic_upstox_glyph)" stroke="#FFFFFF" stroke-width="1.1" stroke-linejoin="round"/>
    <path d="M34.2 41 L34.2 62.5 C34.2 74.2 43.0 83.2 54.5 85.4" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.90"/>
    <path d="M76.5 45.2 C76.5 41.0 79.8 37.6 84.5 37.4" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.92"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_upstox_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_upstox_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_upstox_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_upstox_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_upstox_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_upstox_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 4. Stable Money — Folder: Finance
   * ------------------------------------------------------------------------ */
  {
    id: "stable_money",
    pkg: "in.stablemoney.app",
    name: "Stable Money",
    group: "money",
    folder: "Finance",
    tintName: "Jet-Obsidian Crystal",
    tintHex: "#111318",
    causticHex: "#94A3B8",
    notes: "Matches in.stablemoney.app.png faithfully: smoked jet-obsidian thick molded crystal squircle suspending Stable Money's crisp sculpted porcelain-white split geometric origami arrow wings separated by a clean 45-degree diagonal channel.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_stable_money_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_stable_money_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.44"/>
      <stop offset="55%" stop-color="#475569" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_stable_money_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.46"/>
      <stop offset="70%" stop-color="#020617" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_stable_money_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#1E222B" stop-opacity="0.95"/>
      <stop offset="36%" stop-color="#101217" stop-opacity="0.96"/>
      <stop offset="74%" stop-color="#090B0E" stop-opacity="0.97"/>
      <stop offset="100%" stop-color="#151820" stop-opacity="0.97"/>
    </linearGradient>
    <radialGradient id="ic_stable_money_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#CBD5E1" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#64748B" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.24"/>
    </radialGradient>
    <linearGradient id="ic_stable_money_glyph" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="62%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <linearGradient id="ic_stable_money_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#E2E8F0" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_stable_money_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.88"/>
      <stop offset="34%" stop-color="#475569" stop-opacity="0.66"/>
      <stop offset="70%" stop-color="#CBD5E1" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_stable_money_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.90"/>
      <stop offset="30%" stop-color="#94A3B8" stop-opacity="0.44"/>
      <stop offset="68%" stop-color="#64748B" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_stable_money_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.48"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#E2E8F0" stop-opacity="0.56"/>
    </linearGradient>
    <filter id="ic_stable_money_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_stable_money_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_stable_money_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_stable_money_contact)"/>
  <g clip-path="url(#ic_stable_money_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_stable_money_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_stable_money_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.04"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#000000" stroke-opacity="0.44" stroke-width="5"/>
    <g transform="translate(2.4,4.2)" filter="url(#ic_stable_money_gshadow)" opacity="0.56">
      <path d="M33.2 35.8 L76.6 35.8 C78.4 35.8 79.3 38.0 78.0 39.3 L52.6 64.7 C51.4 65.9 49.4 64.9 49.6 63.2 L51.4 51.0 L32.2 39.2 C30.4 38.1 31.2 35.8 33.2 35.8 Z" fill="#000000"/>
      <path d="M84.2 86.8 L84.2 43.4 C84.2 41.6 82.0 40.7 80.7 42.0 L55.3 67.4 C54.1 68.6 55.1 70.6 56.8 70.4 L69.0 68.6 L80.8 87.8 C81.9 89.6 84.2 88.8 84.2 86.8 Z" fill="#000000"/>
    </g>
    <path d="M33.2 35.8 L76.6 35.8 C78.4 35.8 79.3 38.0 78.0 39.3 L52.6 64.7 C51.4 65.9 49.4 64.9 49.6 63.2 L51.4 51.0 L32.2 39.2 C30.4 38.1 31.2 35.8 33.2 35.8 Z" fill="url(#ic_stable_money_glyph)" stroke="#FFFFFF" stroke-width="1.0" stroke-linejoin="round"/>
    <path d="M84.2 86.8 L84.2 43.4 C84.2 41.6 82.0 40.7 80.7 42.0 L55.3 67.4 C54.1 68.6 55.1 70.6 56.8 70.4 L69.0 68.6 L80.8 87.8 C81.9 89.6 84.2 88.8 84.2 86.8 Z" fill="url(#ic_stable_money_glyph)" stroke="#FFFFFF" stroke-width="1.0" stroke-linejoin="round"/>
    <path d="M35.5 37.8 L74.2 37.8" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.95"/>
    <path d="M58.0 66.8 L81.6 43.2" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.88"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_stable_money_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_stable_money_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_stable_money_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_stable_money_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_stable_money_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_stable_money_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 5. Axis Mobile — Folder: Bank
   * ------------------------------------------------------------------------ */
  {
    id: "axis_mobile",
    pkg: "com.axis.mobile",
    name: "Axis Mobile",
    group: "money",
    folder: "Bank",
    tintName: "Burgundy-Maroon Crystal",
    tintHex: "#97144D",
    causticHex: "#BE185D",
    notes: "Signature Axis burgundy-maroon (#97144D / #BE185D) thick molded crystal squircle with sculpted glossy porcelain-white Axis geometric triangular 'A' ribbon mark and deep rose floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_axis_mobile_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_axis_mobile_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#BE185D" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#EC4899" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#BE185D" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_axis_mobile_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#4A0420" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#4A0420" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#4A0420" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_axis_mobile_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#7A0E3D" stop-opacity="0.93"/>
      <stop offset="38%" stop-color="#97144D" stop-opacity="0.88"/>
      <stop offset="74%" stop-color="#BE185D" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#9D174D" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_axis_mobile_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FBCFE8" stop-opacity="0.64"/>
      <stop offset="48%" stop-color="#F472B6" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#500724" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_axis_mobile_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#FFF1F7"/>
      <stop offset="100%" stop-color="#FCE7F3"/>
    </linearGradient>
    <linearGradient id="ic_axis_mobile_glyphShade" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FCE7F3"/>
      <stop offset="100%" stop-color="#FBCFE8"/>
    </linearGradient>
    <linearGradient id="ic_axis_mobile_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_axis_mobile_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#500724" stop-opacity="0.78"/>
      <stop offset="34%" stop-color="#97144D" stop-opacity="0.56"/>
      <stop offset="70%" stop-color="#F9A8D4" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_axis_mobile_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#FBCFE8" stop-opacity="0.56"/>
      <stop offset="66%" stop-color="#DB2777" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_axis_mobile_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#500724" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_axis_mobile_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_axis_mobile_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_axis_mobile_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_axis_mobile_contact)"/>
  <g clip-path="url(#ic_axis_mobile_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_axis_mobile_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_axis_mobile_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.09"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#831843" stroke-opacity="0.30" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_axis_mobile_gshadow)" opacity="0.46">
      <path d="M60 28.5 L28.5 87.5 L45.8 87.5 L68.8 44.5 Z" fill="#4A0420"/>
      <path d="M60.2 60.8 L74.6 87.5 L91.5 87.5 L68.8 44.5 Z" fill="#4A0420"/>
    </g>
    <path d="M60 28.5 L28.5 87.5 L45.8 87.5 L68.8 44.5 Z" fill="url(#ic_axis_mobile_glyph)" stroke="#FFFFFF" stroke-width="1.0" stroke-linejoin="round"/>
    <path d="M60.2 60.8 L74.6 87.5 L91.5 87.5 L68.8 44.5 Z" fill="url(#ic_axis_mobile_glyphShade)" stroke="#FFFFFF" stroke-width="1.0" stroke-linejoin="round"/>
    <path d="M32.4 84.5 L59.8 32.8" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.94"/>
    <path d="M68.6 47.6 L87.8 84.2" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.80"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_axis_mobile_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_axis_mobile_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_axis_mobile_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_axis_mobile_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_axis_mobile_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_axis_mobile_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 6. YONO SBI — Folder: Bank
   * ------------------------------------------------------------------------ */
  {
    id: "yono_sbi",
    pkg: "com.sbi.SBIFreedomPlus",
    name: "YONO SBI",
    group: "money",
    folder: "Bank",
    tintName: "SBI Royal-Blue Cyan",
    tintHex: "#1A4B9C",
    causticHex: "#00A9E0",
    notes: "Deep SBI indigo-royal blue & electric cyan (#280071 -> #1A4B9C -> #00A9E0) thick molded crystal squircle suspending the iconic sculpted porcelain-white SBI keyhole circle and crisp vertical slit.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_yono_sbi_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_yono_sbi_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#00A9E0" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#1A4B9C" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#00A9E0" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_yono_sbi_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#120042" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#120042" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#120042" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_yono_sbi_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#280071" stop-opacity="0.93"/>
      <stop offset="40%" stop-color="#1A4B9C" stop-opacity="0.88"/>
      <stop offset="78%" stop-color="#0089D0" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#00A9E0" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_yono_sbi_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#BAE6FD" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#38BDF8" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#1E1B4B" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_yono_sbi_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#F0F9FF"/>
      <stop offset="100%" stop-color="#E0F2FE"/>
    </linearGradient>
    <linearGradient id="ic_yono_sbi_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_yono_sbi_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#1E1B4B" stop-opacity="0.80"/>
      <stop offset="34%" stop-color="#1A4B9C" stop-opacity="0.56"/>
      <stop offset="70%" stop-color="#7DD3FC" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_yono_sbi_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#BAE6FD" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#38BDF8" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_yono_sbi_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#1E1B4B" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_yono_sbi_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_yono_sbi_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_yono_sbi_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_yono_sbi_contact)"/>
  <g clip-path="url(#ic_yono_sbi_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_yono_sbi_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_yono_sbi_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.09"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#1E3A8A" stroke-opacity="0.32" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_yono_sbi_gshadow)" opacity="0.46">
      <path d="M56.8 89.8 A 30 30 0 1 1 63.2 89.8 L 63.2 68.7 A 9.2 9.2 0 1 0 56.8 68.7 Z" fill="#120042"/>
    </g>
    <path d="M56.8 89.8 A 30 30 0 1 1 63.2 89.8 L 63.2 68.7 A 9.2 9.2 0 1 0 56.8 68.7 Z" fill="url(#ic_yono_sbi_glyph)" stroke="#FFFFFF" stroke-width="1.15" stroke-linejoin="round"/>
    <path d="M35.4 53.5 A 25.6 25.6 0 0 1 62.5 34.2" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.92"/>
    <path d="M53.8 66.8 A 9.2 9.2 0 0 1 66.2 53.4" fill="none" stroke="#BAE6FD" stroke-width="1.0" stroke-linecap="round" opacity="0.62"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_yono_sbi_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_yono_sbi_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_yono_sbi_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_yono_sbi_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_yono_sbi_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_yono_sbi_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 7. HSBC India — Folder: Bank
   * ------------------------------------------------------------------------ */
  {
    id: "hsbc_india",
    pkg: "in.hsbc.hsbcindia",
    name: "HSBC India",
    group: "money",
    folder: "Bank",
    tintName: "Transparent Crystal Glass",
    tintHex: "#E2E8F0",
    causticHex: "#DB0011",
    notes: "True transparent crystal-clear glass squircle (0.06–0.22 alpha, zero opaque white box, matching Maps & Play Store) suspending the crisp 3D glossy HSBC red (#DB0011) bowtie hexagon triangles with gleaming white inner core facets.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_hsbc_india_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_hsbc_india_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#DB0011" stop-opacity="0.46"/>
      <stop offset="55%" stop-color="#F87171" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#DB0011" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_hsbc_india_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_hsbc_india_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_hsbc_india_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#FCA5A5" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_hsbc_india_redLit" x1="10%" y1="10%" x2="90%" y2="90%">
      <stop offset="0%" stop-color="#EF4444"/>
      <stop offset="48%" stop-color="#DB0011"/>
      <stop offset="100%" stop-color="#B91C1C"/>
    </linearGradient>
    <linearGradient id="ic_hsbc_india_redDeep" x1="10%" y1="10%" x2="90%" y2="90%">
      <stop offset="0%" stop-color="#DC2626"/>
      <stop offset="56%" stop-color="#C80010"/>
      <stop offset="100%" stop-color="#991B1B"/>
    </linearGradient>
    <linearGradient id="ic_hsbc_india_coreL" x1="0%" y1="10%" x2="100%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <linearGradient id="ic_hsbc_india_coreR" x1="0%" y1="10%" x2="100%" y2="90%">
      <stop offset="0%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#CBD5E1"/>
    </linearGradient>
    <linearGradient id="ic_hsbc_india_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_hsbc_india_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_hsbc_india_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_hsbc_india_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_hsbc_india_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_hsbc_india_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_hsbc_india_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_hsbc_india_contact)"/>
  <g clip-path="url(#ic_hsbc_india_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_hsbc_india_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_hsbc_india_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <g transform="translate(2.6,4.4)" filter="url(#ic_hsbc_india_gshadow)" opacity="0.34">
      <polygon points="22,60 41,41 79,41 98,60 79,79 41,79" fill="#1E293B"/>
    </g>
    <polygon points="41,41 60,60 41,79" fill="url(#ic_hsbc_india_coreL)"/>
    <polygon points="79,41 79,79 60,60" fill="url(#ic_hsbc_india_coreR)"/>
    <polygon points="22,60 41,41 41,79" fill="url(#ic_hsbc_india_redLit)"/>
    <polygon points="41,41 79,41 60,60" fill="url(#ic_hsbc_india_redLit)"/>
    <polygon points="98,60 79,41 79,79" fill="url(#ic_hsbc_india_redDeep)"/>
    <polygon points="41,79 79,79 60,60" fill="url(#ic_hsbc_india_redDeep)"/>
    <polygon points="22,60 41,41 79,41 98,60 79,79 41,79" fill="none" stroke="#FFFFFF" stroke-width="1.35" stroke-opacity="0.80" stroke-linejoin="round"/>
    <line x1="41" y1="41" x2="79" y2="79" stroke="#FFFFFF" stroke-width="0.95" stroke-opacity="0.62"/>
    <line x1="79" y1="41" x2="41" y2="79" stroke="#FFFFFF" stroke-width="0.95" stroke-opacity="0.62"/>
    <path d="M25.5 58.5 L42.2 42.2 L76.8 42.2" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.86"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_hsbc_india_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_hsbc_india_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_hsbc_india_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_hsbc_india_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_hsbc_india_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_hsbc_india_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 8. IDFC FIRST — Folder: Bank
   * ------------------------------------------------------------------------ */
  {
    id: "idfc_first",
    pkg: "com.idfcfirstbank.optimus",
    name: "IDFC FIRST",
    group: "money",
    folder: "Bank",
    tintName: "Crimson-Maroon Crystal",
    tintHex: "#9D1D27",
    causticHex: "#B91C1C",
    notes: "Deep IDFC FIRST crimson-maroon (#9D1D27 / #B91C1C) thick molded crystal squircle suspending sculpted glossy porcelain-white stepped ascending horizontal bars with ruby floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_idfc_first_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_idfc_first_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#B91C1C" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#EF4444" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#B91C1C" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_idfc_first_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#450A0A" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#450A0A" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#450A0A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_idfc_first_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#7F121B" stop-opacity="0.93"/>
      <stop offset="38%" stop-color="#9D1D27" stop-opacity="0.88"/>
      <stop offset="74%" stop-color="#B91C1C" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#991B1B" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_idfc_first_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FECACA" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#F87171" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#450A0A" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_idfc_first_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#FFF5F5"/>
      <stop offset="100%" stop-color="#FEE2E2"/>
    </linearGradient>
    <linearGradient id="ic_idfc_first_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_idfc_first_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#450A0A" stop-opacity="0.78"/>
      <stop offset="34%" stop-color="#9D1D27" stop-opacity="0.56"/>
      <stop offset="70%" stop-color="#FCA5A5" stop-opacity="0.70"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_idfc_first_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#FECACA" stop-opacity="0.56"/>
      <stop offset="66%" stop-color="#EF4444" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_idfc_first_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#450A0A" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_idfc_first_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_idfc_first_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_idfc_first_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_idfc_first_contact)"/>
  <g clip-path="url(#ic_idfc_first_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_idfc_first_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_idfc_first_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.09"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#7F1D1D" stroke-opacity="0.30" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_idfc_first_gshadow)" opacity="0.46">
      <rect x="44" y="33" width="46" height="9.2" rx="2.6" fill="#450A0A"/>
      <rect x="37" y="47.8" width="44" height="9.2" rx="2.6" fill="#450A0A"/>
      <rect x="30" y="62.6" width="42" height="9.2" rx="2.6" fill="#450A0A"/>
      <rect x="30" y="77.4" width="28" height="9.2" rx="2.6" fill="#450A0A"/>
    </g>
    <rect x="44" y="33" width="46" height="9.2" rx="2.6" fill="url(#ic_idfc_first_glyph)" stroke="#FFFFFF" stroke-width="0.9"/>
    <rect x="37" y="47.8" width="44" height="9.2" rx="2.6" fill="url(#ic_idfc_first_glyph)" stroke="#FFFFFF" stroke-width="0.9"/>
    <rect x="30" y="62.6" width="42" height="9.2" rx="2.6" fill="url(#ic_idfc_first_glyph)" stroke="#FFFFFF" stroke-width="0.9"/>
    <rect x="30" y="77.4" width="28" height="9.2" rx="2.6" fill="url(#ic_idfc_first_glyph)" stroke="#FFFFFF" stroke-width="0.9"/>
    <line x1="47" y1="35.2" x2="87" y2="35.2" stroke="#FFFFFF" stroke-width="1.35" stroke-linecap="round" opacity="0.95"/>
    <line x1="40" y1="50.0" x2="78" y2="50.0" stroke="#FFFFFF" stroke-width="1.35" stroke-linecap="round" opacity="0.90"/>
    <line x1="33" y1="64.8" x2="69" y2="64.8" stroke="#FFFFFF" stroke-width="1.35" stroke-linecap="round" opacity="0.86"/>
    <line x1="33" y1="79.6" x2="55" y2="79.6" stroke="#FFFFFF" stroke-width="1.35" stroke-linecap="round" opacity="0.82"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_idfc_first_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_idfc_first_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_idfc_first_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_idfc_first_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_idfc_first_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_idfc_first_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 9. iMobile Pay — Folder: Bank
   * ------------------------------------------------------------------------ */
  {
    id: "imobile_pay",
    pkg: "com.csam.icici.bank.imobile",
    name: "iMobile Pay",
    group: "money",
    folder: "Bank",
    tintName: "ICICI Amber-Orange",
    tintHex: "#F37021",
    causticHex: "#F37021",
    notes: "Warm ICICI amber-orange (#F37021 / #EA580C) thick molded crystal squircle suspending a sculpted deep-maroon & porcelain-white ICICI curved 'i' swoosh badge with sunlit tangerine caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_imobile_pay_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_imobile_pay_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F37021" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#FB923C" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#F37021" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_imobile_pay_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#431407" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#431407" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#431407" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_imobile_pay_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#D9480F" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#EA580C" stop-opacity="0.88"/>
      <stop offset="74%" stop-color="#F37021" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#F97316" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_imobile_pay_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.68"/>
      <stop offset="48%" stop-color="#FDBA74" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#7C2D12" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_imobile_pay_maroon" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#A61C31"/>
      <stop offset="54%" stop-color="#8A1527"/>
      <stop offset="100%" stop-color="#5E0B18"/>
    </linearGradient>
    <linearGradient id="ic_imobile_pay_white" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#FFF7ED"/>
      <stop offset="100%" stop-color="#FFEDD5"/>
    </linearGradient>
    <linearGradient id="ic_imobile_pay_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_imobile_pay_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#7C2D12" stop-opacity="0.76"/>
      <stop offset="34%" stop-color="#EA580C" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#FDBA74" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_imobile_pay_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#FED7AA" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#FB923C" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_imobile_pay_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#7C2D12" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_imobile_pay_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_imobile_pay_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_imobile_pay_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_imobile_pay_contact)"/>
  <g clip-path="url(#ic_imobile_pay_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_imobile_pay_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_imobile_pay_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#C2410C" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_imobile_pay_gshadow)" opacity="0.44">
      <circle cx="60" cy="60" r="29" fill="#431407"/>
    </g>
    <circle cx="60" cy="60" r="28.6" fill="url(#ic_imobile_pay_white)" stroke="#FFFFFF" stroke-width="1.4"/>
    <path d="M35.5 72.5 C46 84 68 86 83.5 72 C75 88 50 91 35.5 72.5 Z" fill="url(#ic_imobile_pay_maroon)" opacity="0.88"/>
    <circle cx="63.8" cy="40.5" r="5.6" fill="url(#ic_imobile_pay_maroon)"/>
    <circle cx="62.2" cy="39.0" r="1.6" fill="#FFFFFF" opacity="0.72"/>
    <path d="M53.5 52.8 L64.8 50.8 C66.2 50.6 67.2 51.9 66.8 53.3 L61.6 71.2 C60.8 73.8 62.6 75.4 65.4 74.6 C68.0 73.8 70.6 71.6 72.6 69.2 L74.2 71.8 C70.2 77.6 63.8 81.4 56.8 81.4 C51.0 81.4 48.2 77.4 50.0 71.2 L54.6 56.4 L49.6 57.2 Z" fill="url(#ic_imobile_pay_maroon)" stroke="#FFFFFF" stroke-width="0.8" stroke-opacity="0.48" stroke-linejoin="round"/>
    <path d="M36 53 A 25 25 0 0 1 68 35" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.92"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_imobile_pay_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_imobile_pay_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_imobile_pay_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_imobile_pay_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_imobile_pay_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_imobile_pay_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 10. SBI Card — Folder: Bank
   * ------------------------------------------------------------------------ */
  {
    id: "sbi_card",
    pkg: "com.ge.capital.konysbiapp",
    name: "SBI Card",
    group: "money",
    folder: "Bank",
    tintName: "Cobalt-Cyan Crystal",
    tintHex: "#0077C8",
    causticHex: "#00A8E8",
    notes: "Vibrant cobalt-cyan (#0077C8 / #00A8E8) thick molded crystal squircle suspending a sculpted glossy porcelain-white credit-card silhouette with chip contour and crisp SBI keyhole circle emblem.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_sbi_card_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_sbi_card_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#00A8E8" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#00A8E8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_sbi_card_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#082F49" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#082F49" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#082F49" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_sbi_card_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#005B9F" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#0077C8" stop-opacity="0.88"/>
      <stop offset="74%" stop-color="#00A8E8" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#0284C7" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_sbi_card_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#BAE6FD" stop-opacity="0.74"/>
      <stop offset="48%" stop-color="#38BDF8" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#0C4A6E" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_sbi_card_cardFill" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="56%" stop-color="#F0F9FF" stop-opacity="0.90"/>
      <stop offset="100%" stop-color="#E0F2FE" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_sbi_card_blueMark" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#00A8E8"/>
      <stop offset="58%" stop-color="#0077C8"/>
      <stop offset="100%" stop-color="#004C8C"/>
    </linearGradient>
    <linearGradient id="ic_sbi_card_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_sbi_card_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.78"/>
      <stop offset="34%" stop-color="#0077C8" stop-opacity="0.56"/>
      <stop offset="70%" stop-color="#7DD3FC" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_sbi_card_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#BAE6FD" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#38BDF8" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_sbi_card_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_sbi_card_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_sbi_card_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_sbi_card_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_sbi_card_contact)"/>
  <g clip-path="url(#ic_sbi_card_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_sbi_card_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_sbi_card_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0369A1" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_sbi_card_gshadow)" opacity="0.44">
      <rect x="25" y="37" width="70" height="46" rx="9.5" fill="#082F49"/>
    </g>
    <rect x="25" y="37" width="70" height="46" rx="9.5" fill="url(#ic_sbi_card_cardFill)" stroke="#FFFFFF" stroke-width="1.5"/>
    <rect x="33" y="51" width="15" height="11.5" rx="2.6" fill="url(#ic_sbi_card_blueMark)" opacity="0.24" stroke="#0077C8" stroke-width="1.15" stroke-opacity="0.55"/>
    <line x1="33" y1="56.8" x2="48" y2="56.8" stroke="#0077C8" stroke-width="0.9" stroke-opacity="0.45"/>
    <line x1="40.5" y1="51" x2="40.5" y2="62.5" stroke="#0077C8" stroke-width="0.9" stroke-opacity="0.45"/>
    <rect x="33" y="69.5" width="23" height="4.2" rx="2.1" fill="#0077C8" opacity="0.34"/>
    <path d="M72.4 72.8 A 13 13 0 1 1 75.6 72.8 L 75.6 63.8 A 4.2 4.2 0 1 0 72.4 63.8 Z" fill="url(#ic_sbi_card_blueMark)"/>
    <line x1="32" y1="39.5" x2="88" y2="39.5" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.92"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_sbi_card_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_sbi_card_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_sbi_card_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_sbi_card_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_sbi_card_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_sbi_card_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 11. BOBCARD — Folder: Bank
   * ------------------------------------------------------------------------ */
  {
    id: "bobcard",
    pkg: "com.bob.fe",
    name: "BOBCARD",
    group: "money",
    folder: "Bank",
    tintName: "Baroda Vermilion-Orange",
    tintHex: "#F26522",
    causticHex: "#F26522",
    notes: "Matches com.bob.fe.png faithfully: Bank of Baroda vibrant vermilion-orange (#F26522) thick molded crystal squircle suspending the sculpted porcelain-white Baroda Sun twin-B emblem with crisp radial sun-ray cutouts revealing the warm glass beneath.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_bobcard_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <mask id="ic_bobcard_raysMask">
      <rect x="0" y="0" width="120" height="120" fill="#FFFFFF"/>
      <circle cx="38" cy="79" r="9.2" fill="#000000"/>
      <line x1="38" y1="79" x2="50.5" y2="33.5" stroke="#000000" stroke-width="2.1" stroke-linecap="round"/>
      <line x1="38" y1="79" x2="62.5" y2="33.5" stroke="#000000" stroke-width="2.1" stroke-linecap="round"/>
      <line x1="38" y1="79" x2="73.5" y2="39.5" stroke="#000000" stroke-width="2.1" stroke-linecap="round"/>
      <line x1="38" y1="79" x2="71.5" y2="57.5" stroke="#000000" stroke-width="2.1" stroke-linecap="round"/>
      <line x1="38" y1="79" x2="70.5" y2="69.5" stroke="#000000" stroke-width="2.1" stroke-linecap="round"/>
    </mask>
    <radialGradient id="ic_bobcard_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F26522" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#FB923C" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#F26522" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_bobcard_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#431407" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#431407" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#431407" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_bobcard_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#D9480F" stop-opacity="0.93"/>
      <stop offset="38%" stop-color="#F26522" stop-opacity="0.88"/>
      <stop offset="74%" stop-color="#F97316" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#EA580C" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_bobcard_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FED7AA" stop-opacity="0.68"/>
      <stop offset="48%" stop-color="#FB923C" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#7C2D12" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_bobcard_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#FFF7ED"/>
      <stop offset="100%" stop-color="#FFEDD5"/>
    </linearGradient>
    <linearGradient id="ic_bobcard_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_bobcard_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#7C2D12" stop-opacity="0.76"/>
      <stop offset="34%" stop-color="#EA580C" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#FDBA74" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_bobcard_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#FED7AA" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#FB923C" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_bobcard_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#7C2D12" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_bobcard_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_bobcard_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_bobcard_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_bobcard_contact)"/>
  <g clip-path="url(#ic_bobcard_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_bobcard_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_bobcard_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#C2410C" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_bobcard_gshadow)" opacity="0.42">
      <path d="M44.5 32.5 L66.5 32.5 C76.0 32.5 80.2 37.8 78.6 44.8 C77.4 50.2 72.8 54.0 66.2 55.5 C73.6 56.8 77.6 62.4 75.4 70.0 C73.0 78.4 64.2 82.5 52.0 82.5 L34.2 82.5 L33.2 74.0 Z" fill="#431407" mask="url(#ic_bobcard_raysMask)"/>
      <path d="M76.2 35.0 C86.4 35.4 91.6 40.6 89.6 48.0 C88.2 53.0 83.8 56.4 77.6 58.2 C85.2 60.0 89.2 65.8 86.6 74.0 C83.4 83.6 73.2 88.2 59.5 88.2 L42.5 88.2 L42.5 85.4 L58.0 85.4 C70.2 85.4 78.6 80.8 81.2 72.2 C83.2 65.6 79.4 59.8 71.2 57.6 C78.6 55.6 82.8 51.6 84.0 46.6 C85.4 40.6 82.2 36.6 76.2 35.0 Z" fill="#431407"/>
    </g>
    <path d="M44.5 32.5 L66.5 32.5 C76.0 32.5 80.2 37.8 78.6 44.8 C77.4 50.2 72.8 54.0 66.2 55.5 C73.6 56.8 77.6 62.4 75.4 70.0 C73.0 78.4 64.2 82.5 52.0 82.5 L34.2 82.5 L33.2 74.0 Z" fill="url(#ic_bobcard_glyph)" mask="url(#ic_bobcard_raysMask)"/>
    <path d="M76.2 35.0 C86.4 35.4 91.6 40.6 89.6 48.0 C88.2 53.0 83.8 56.4 77.6 58.2 C85.2 60.0 89.2 65.8 86.6 74.0 C83.4 83.6 73.2 88.2 59.5 88.2 L42.5 88.2 L42.5 85.4 L58.0 85.4 C70.2 85.4 78.6 80.8 81.2 72.2 C83.2 65.6 79.4 59.8 71.2 57.6 C78.6 55.6 82.8 51.6 84.0 46.6 C85.4 40.6 82.2 36.6 76.2 35.0 Z" fill="url(#ic_bobcard_glyph)" stroke="#FFFFFF" stroke-width="0.8" stroke-linejoin="round"/>
    <path d="M46.5 34.4 L66.0 34.4 C72.2 34.4 76.0 37.2 76.4 41.2" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.92"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_bobcard_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_bobcard_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_bobcard_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_bobcard_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_bobcard_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_bobcard_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 12. slice — Folder: Upi
   * ------------------------------------------------------------------------ */
  {
    id: "slice",
    pkg: "indwin.c3.shareapp",
    name: "slice",
    group: "money",
    folder: "Upi",
    tintName: "Electric Orchid-Purple",
    tintHex: "#A900F5",
    causticHex: "#A900F5",
    notes: "Matches indwin.c3.shareapp.png faithfully: electric orchid-purple (#A900F5 / #9333EA) thick molded crystal squircle with pure-vector sculpted porcelain-white lowercase 'slice' mark featuring the signature quarter-circle slice dot on the 'i'.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_slice_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_slice_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#A900F5" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#D946EF" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#A900F5" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_slice_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B0764" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#3B0764" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#3B0764" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_slice_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#8B00E0" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#A900F5" stop-opacity="0.88"/>
      <stop offset="74%" stop-color="#C026D3" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#9D00FF" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_slice_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#F5D0FE" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#E879F9" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#581C87" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_slice_glyph" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#FDF4FF"/>
      <stop offset="100%" stop-color="#FAE8FF"/>
    </linearGradient>
    <linearGradient id="ic_slice_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_slice_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#4A044E" stop-opacity="0.78"/>
      <stop offset="34%" stop-color="#9333EA" stop-opacity="0.56"/>
      <stop offset="70%" stop-color="#F0ABFC" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_slice_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#F5D0FE" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#E879F9" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_slice_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#4A044E" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_slice_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_slice_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_slice_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_slice_contact)"/>
  <g clip-path="url(#ic_slice_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_slice_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_slice_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#7E22CE" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.2,3.8)" filter="url(#ic_slice_gshadow)" opacity="0.44">
      <path d="M35.2 55.6 C34.8 52.8 31.8 51.0 28.0 51.0 C24.0 51.0 21.0 53.3 21.0 56.7 C21.0 60.0 23.4 61.7 27.6 62.6 L30.2 63.2 C32.4 63.7 33.4 64.6 33.4 66.0 C33.4 67.8 31.4 69.0 28.6 69.0 C26.0 69.0 24.4 67.8 23.6 66.4 L19.6 66.4 C20.4 70.6 24.0 73.4 28.8 73.4 C33.8 73.4 37.6 70.6 37.6 66.4 C37.6 62.6 35.0 60.7 30.6 59.8 L28.0 59.2 C26.0 58.7 25.2 58.0 25.2 56.8 C25.2 55.4 26.6 54.5 28.6 54.5 C30.6 54.5 31.8 55.4 32.4 56.4 L35.2 56.4 Z" fill="#3B0764"/>
      <rect x="40.0" y="42.4" width="4.4" height="30.6" rx="1.4" fill="#3B0764"/>
      <rect x="47.6" y="51.6" width="4.4" height="21.4" rx="1.4" fill="#3B0764"/>
      <path d="M47.2 42.4 L52.4 42.4 L52.4 47.6 A 5.2 5.2 0 0 1 47.2 42.4 Z" fill="#3B0764"/>
      <path d="M74.14 58.4 A 11.2 11.2 0 1 0 74.14 66.0 L 68.87 66.0 A 6.5 6.5 0 1 1 68.87 58.4 Z" fill="#3B0764"/>
      <path fill-rule="evenodd" d="M 98.18 63.8 L 80.90 63.8 A 6.5 6.5 0 0 0 92.16 66.4 L 97.47 66.4 A 11.1 11.1 0 1 1 98.18 63.8 Z M 81.24 59.6 A 6.5 6.5 0 0 1 93.16 59.6 Z" fill="#3B0764"/>
    </g>
    <path d="M35.2 55.6 C34.8 52.8 31.8 51.0 28.0 51.0 C24.0 51.0 21.0 53.3 21.0 56.7 C21.0 60.0 23.4 61.7 27.6 62.6 L30.2 63.2 C32.4 63.7 33.4 64.6 33.4 66.0 C33.4 67.8 31.4 69.0 28.6 69.0 C26.0 69.0 24.4 67.8 23.6 66.4 L19.6 66.4 C20.4 70.6 24.0 73.4 28.8 73.4 C33.8 73.4 37.6 70.6 37.6 66.4 C37.6 62.6 35.0 60.7 30.6 59.8 L28.0 59.2 C26.0 58.7 25.2 58.0 25.2 56.8 C25.2 55.4 26.6 54.5 28.6 54.5 C30.6 54.5 31.8 55.4 32.4 56.4 L35.2 56.4 Z" fill="url(#ic_slice_glyph)" stroke="#FFFFFF" stroke-width="0.6"/>
    <rect x="40.0" y="42.4" width="4.4" height="30.6" rx="1.4" fill="url(#ic_slice_glyph)" stroke="#FFFFFF" stroke-width="0.6"/>
    <rect x="47.6" y="51.6" width="4.4" height="21.4" rx="1.4" fill="url(#ic_slice_glyph)" stroke="#FFFFFF" stroke-width="0.6"/>
    <path d="M47.2 42.4 L52.4 42.4 L52.4 47.6 A 5.2 5.2 0 0 1 47.2 42.4 Z" fill="url(#ic_slice_glyph)" stroke="#FFFFFF" stroke-width="0.6"/>
    <path d="M74.14 58.4 A 11.2 11.2 0 1 0 74.14 66.0 L 68.87 66.0 A 6.5 6.5 0 1 1 68.87 58.4 Z" fill="url(#ic_slice_glyph)" stroke="#FFFFFF" stroke-width="0.6"/>
    <path fill-rule="evenodd" d="M 98.18 63.8 L 80.90 63.8 A 6.5 6.5 0 0 0 92.16 66.4 L 97.47 66.4 A 11.1 11.1 0 1 1 98.18 63.8 Z M 81.24 59.6 A 6.5 6.5 0 0 1 93.16 59.6 Z" fill="url(#ic_slice_glyph)" stroke="#FFFFFF" stroke-width="0.6"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_slice_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_slice_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_slice_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_slice_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_slice_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_slice_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 13. PhonePe — Folder: Upi
   * ------------------------------------------------------------------------ */
  {
    id: "phonepe",
    pkg: "com.phonepe.app",
    name: "PhonePe",
    group: "money",
    folder: "Upi",
    tintName: "PhonePe Royal Purple",
    tintHex: "#5F259F",
    causticHex: "#7C3AED",
    notes: "Rich PhonePe purple (#5F259F / #7C3AED) thick molded crystal squircle suspending the sculpted porcelain-white pure-vector Devanagari 'पे' glyph with authentic curved e-matra flourish and violet floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_phonepe_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_phonepe_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#A78BFA" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#7C3AED" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_phonepe_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#2E1065" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#2E1065" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#2E1065" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_phonepe_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#4A1980" stop-opacity="0.93"/>
      <stop offset="38%" stop-color="#5F259F" stop-opacity="0.88"/>
      <stop offset="74%" stop-color="#7C3AED" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#6B21A8" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_phonepe_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#DDD6FE" stop-opacity="0.68"/>
      <stop offset="48%" stop-color="#A78BFA" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#3B0764" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_phonepe_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#F5F3FF"/>
      <stop offset="100%" stop-color="#EDE9FE"/>
    </linearGradient>
    <linearGradient id="ic_phonepe_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_phonepe_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#2E1065" stop-opacity="0.78"/>
      <stop offset="34%" stop-color="#5F259F" stop-opacity="0.56"/>
      <stop offset="70%" stop-color="#C4B5FD" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_phonepe_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#DDD6FE" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#8B5CF6" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_phonepe_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#2E1065" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_phonepe_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_phonepe_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_phonepe_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_phonepe_contact)"/>
  <g clip-path="url(#ic_phonepe_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_phonepe_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_phonepe_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.09"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#4C1D95" stroke-opacity="0.30" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_phonepe_gshadow)" opacity="0.46">
      <path d="M81.5 42.5 L69.2 42.5 C64.4 33.4 55.6 27.6 46.8 27.2 C43.4 27.0 41.2 29.8 42.8 32.8 C44.2 35.4 47.2 35.4 50.6 36.2 C54.8 37.2 58.6 39.4 61.4 42.5 L36.5 42.5 C34.4 42.5 32.8 44.2 32.8 46.2 C32.8 48.2 34.4 49.8 36.5 49.8 L41.5 49.8 L41.5 64.5 C41.5 72.8 47.4 77.6 55.6 77.6 C59.4 77.6 62.6 76.4 64.6 74.6 L64.6 86.2 C64.6 88.6 66.5 90.4 68.8 90.4 C71.1 90.4 73.0 88.6 73.0 86.2 L73.0 49.8 L81.5 49.8 C83.6 49.8 85.2 48.2 85.2 46.2 C85.2 44.2 83.6 42.5 81.5 42.5 Z M64.6 66.8 C62.6 69.2 59.8 70.4 56.6 70.4 C52.2 70.4 49.8 68.0 49.8 63.4 L49.8 49.8 L64.6 49.8 Z" fill="#2E1065"/>
    </g>
    <path d="M81.5 42.5 L69.2 42.5 C64.4 33.4 55.6 27.6 46.8 27.2 C43.4 27.0 41.2 29.8 42.8 32.8 C44.2 35.4 47.2 35.4 50.6 36.2 C54.8 37.2 58.6 39.4 61.4 42.5 L36.5 42.5 C34.4 42.5 32.8 44.2 32.8 46.2 C32.8 48.2 34.4 49.8 36.5 49.8 L41.5 49.8 L41.5 64.5 C41.5 72.8 47.4 77.6 55.6 77.6 C59.4 77.6 62.6 76.4 64.6 74.6 L64.6 86.2 C64.6 88.6 66.5 90.4 68.8 90.4 C71.1 90.4 73.0 88.6 73.0 86.2 L73.0 49.8 L81.5 49.8 C83.6 49.8 85.2 48.2 85.2 46.2 C85.2 44.2 83.6 42.5 81.5 42.5 Z M64.6 66.8 C62.6 69.2 59.8 70.4 56.6 70.4 C52.2 70.4 49.8 68.0 49.8 63.4 L49.8 49.8 L64.6 49.8 Z" fill="url(#ic_phonepe_glyph)" stroke="#FFFFFF" stroke-width="1.05" stroke-linejoin="round"/>
    <path d="M46.2 30.2 C54.0 31.0 61.2 35.4 65.8 42.2" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.92"/>
    <line x1="36.2" y1="44.8" x2="81.6" y2="44.8" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.92"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_phonepe_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_phonepe_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_phonepe_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_phonepe_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_phonepe_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_phonepe_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 14. GPay — Folder: Upi
   * ------------------------------------------------------------------------ */
  {
    id: "gpay",
    pkg: "com.google.android.apps.nbu.paisa.user",
    name: "GPay",
    group: "money",
    folder: "Upi",
    tintName: "Transparent Crystal Glass",
    tintHex: "#E2E8F0",
    causticHex: "#38BDF8",
    notes: "True transparent crystal-clear glass squircle suspending the official Google Pay India 4-color interlocking folded ribbon mark with smooth contour clipping and sculpted fold shadows.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_gpay_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_gpay_fgClip">
      <path d="M 63.05 28.93 Q 63.14 28.91 64.48 28.88 Q 65.81 28.84 67.15 29.05 Q 68.48 29.25 69.82 29.69 Q 71.15 30.12 72.39 30.74 Q 73.63 31.36 74.87 32.08 Q 76.11 32.80 77.34 33.51 Q 78.58 34.22 79.82 34.94 Q 81.06 35.66 82.30 36.38 Q 83.54 37.11 84.78 37.81 Q 86.02 38.52 87.26 39.24 Q 88.49 39.97 89.73 40.70 Q 90.97 41.44 92.02 42.38 Q 93.07 43.32 93.93 44.47 Q 94.78 45.61 95.32 46.85 Q 95.86 48.09 96.18 49.42 Q 96.50 50.76 96.50 52.09 Q 96.50 53.42 96.27 54.76 Q 96.04 56.09 95.53 57.33 Q 95.02 58.57 94.31 59.81 Q 93.60 61.05 92.89 62.29 Q 92.17 63.53 91.46 64.77 Q 90.75 66.00 90.03 67.24 Q 89.31 68.48 88.60 69.72 Q 87.89 70.96 87.17 72.20 Q 86.45 73.44 85.74 74.68 Q 85.03 75.92 84.25 77.05 Q 83.47 78.19 82.36 79.03 Q 81.25 79.86 79.92 80.28 Q 78.58 80.69 77.25 80.67 Q 75.92 80.64 74.58 80.16 Q 73.25 79.68 72.01 78.97 Q 70.77 78.25 70.20 78.07 Q 69.64 77.89 68.89 79.00 Q 68.14 80.11 67.41 81.35 Q 66.69 82.59 65.97 83.83 Q 65.24 85.06 64.38 86.11 Q 63.53 87.16 62.48 88.05 Q 61.43 88.94 60.19 89.59 Q 58.95 90.25 57.62 90.61 Q 56.28 90.98 54.95 91.07 Q 53.61 91.16 52.28 90.98 Q 50.95 90.81 49.61 90.33 Q 48.28 89.86 47.04 89.15 Q 45.80 88.44 44.56 87.73 Q 43.32 87.02 42.08 86.31 Q 40.84 85.60 39.61 84.88 Q 38.37 84.16 37.13 83.49 Q 35.89 82.81 34.65 82.09 Q 33.41 81.37 32.17 80.64 Q 30.93 79.91 29.79 79.04 Q 28.65 78.17 27.73 77.14 Q 26.81 76.11 26.09 74.96 Q 25.36 73.82 24.81 72.58 Q 24.27 71.34 23.94 70.01 Q 23.62 68.67 23.56 67.34 Q 23.50 66.00 23.58 64.67 Q 23.66 63.34 24.00 62.00 Q 24.34 60.67 24.89 59.43 Q 25.45 58.19 26.17 56.95 Q 26.88 55.71 27.59 54.47 Q 28.30 53.23 29.02 51.99 Q 29.74 50.76 30.45 49.52 Q 31.16 48.28 31.88 47.04 Q 32.60 45.80 33.32 44.56 Q 34.03 43.32 34.74 42.18 Q 35.45 41.04 36.53 40.12 Q 37.60 39.21 38.94 38.79 Q 40.27 38.37 41.61 38.48 Q 42.94 38.58 44.18 39.14 Q 45.42 39.70 46.28 40.20 Q 47.13 40.70 47.78 40.58 Q 48.43 40.46 49.15 39.22 Q 49.88 37.99 50.59 36.84 Q 51.31 35.70 52.17 34.65 Q 53.04 33.61 54.09 32.75 Q 55.14 31.89 56.38 31.16 Q 57.62 30.44 58.95 29.95 Q 60.29 29.47 61.62 29.21 Q 62.95 28.95 63.05 28.93 Z"/>
    </clipPath>
    <clipPath id="ic_gpay_blueClip">
      <path d="M 38.84 38.21 Q 39.32 38.06 40.65 38.02 Q 41.99 37.99 43.32 38.34 Q 44.66 38.70 45.90 39.41 Q 47.13 40.12 48.37 40.86 Q 49.61 41.61 50.85 42.31 Q 52.09 43.02 53.23 43.84 Q 54.36 44.66 55.06 45.80 Q 55.75 46.94 56.02 48.28 Q 56.28 49.61 56.12 50.95 Q 55.96 52.28 55.38 53.52 Q 54.80 54.76 54.09 56.00 Q 53.37 57.24 52.66 58.48 Q 51.94 59.71 51.21 60.95 Q 50.49 62.19 49.78 63.43 Q 49.08 64.67 48.36 65.91 Q 47.63 67.15 46.93 68.39 Q 46.22 69.63 45.50 70.86 Q 44.77 72.10 44.11 73.34 Q 43.44 74.58 43.04 75.92 Q 42.63 77.25 42.56 78.58 Q 42.49 79.92 42.75 81.25 Q 43.02 82.59 43.58 83.83 Q 44.14 85.06 44.97 86.21 Q 45.80 87.35 46.19 87.83 Q 46.58 88.30 45.24 88.13 Q 43.89 87.96 42.66 87.25 Q 41.42 86.54 40.18 85.82 Q 38.94 85.10 37.70 84.42 Q 36.46 83.73 35.22 83.00 Q 33.98 82.28 32.74 81.57 Q 31.51 80.87 30.36 80.09 Q 29.22 79.31 28.21 78.38 Q 27.20 77.44 26.34 76.30 Q 25.48 75.15 24.87 73.91 Q 24.26 72.67 23.85 71.34 Q 23.43 70.01 23.27 68.67 Q 23.12 67.34 23.12 66.00 Q 23.12 64.67 23.30 63.34 Q 23.48 62.00 23.91 60.67 Q 24.34 59.33 24.97 58.09 Q 25.60 56.86 26.32 55.62 Q 27.05 54.38 27.77 53.14 Q 28.49 51.90 29.20 50.66 Q 29.91 49.42 30.63 48.18 Q 31.35 46.94 32.06 45.70 Q 32.77 44.47 33.49 43.23 Q 34.21 41.99 35.05 40.88 Q 35.89 39.78 37.13 39.07 Q 38.37 38.37 38.84 38.21 Z"/>
    </clipPath>
    <clipPath id="ic_gpay_redClip">
      <path d="M 80.87 39.58 Q 82.20 39.20 83.54 39.17 Q 84.87 39.13 86.21 39.28 Q 87.54 39.44 88.88 39.91 Q 90.21 40.38 91.35 41.19 Q 92.50 41.99 93.45 43.04 Q 94.40 44.08 95.11 45.32 Q 95.81 46.56 96.23 47.90 Q 96.66 49.23 96.77 50.57 Q 96.88 51.90 96.84 53.23 Q 96.81 54.57 96.48 55.90 Q 96.16 57.24 95.55 58.48 Q 94.94 59.71 94.23 60.95 Q 93.52 62.19 92.80 63.43 Q 92.08 64.67 91.37 65.91 Q 90.67 67.15 89.94 68.39 Q 89.22 69.63 88.51 70.86 Q 87.81 72.10 87.08 73.34 Q 86.36 74.58 85.65 75.82 Q 84.95 77.06 84.05 78.12 Q 83.16 79.19 81.92 79.91 Q 80.68 80.64 79.35 80.85 Q 78.01 81.06 76.68 81.02 Q 75.34 80.99 74.01 80.47 Q 72.67 79.95 71.44 79.23 Q 70.20 78.51 69.76 78.07 Q 69.31 77.63 69.91 76.39 Q 70.50 75.15 71.21 73.91 Q 71.91 72.67 72.64 71.44 Q 73.36 70.20 74.07 68.96 Q 74.77 67.72 75.50 66.48 Q 76.22 65.24 76.93 64.00 Q 77.63 62.76 78.36 61.52 Q 79.08 60.29 79.75 59.05 Q 80.42 57.81 80.73 56.47 Q 81.04 55.14 80.77 53.81 Q 80.49 52.47 79.74 51.23 Q 79.00 49.99 77.93 49.08 Q 76.87 48.16 75.63 47.44 Q 74.39 46.71 74.03 46.26 Q 73.66 45.80 74.33 44.56 Q 75.00 43.32 76.03 42.34 Q 77.06 41.36 78.30 40.66 Q 79.54 39.97 80.87 39.58 Z"/>
    </clipPath>
    <radialGradient id="ic_gpay_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.46"/>
      <stop offset="52%" stop-color="#4ADE80" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_gpay_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.26"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_gpay_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_gpay_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.24"/>
      <stop offset="52%" stop-color="#93C5FD" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_gpay_blue" x1="25" y1="36" x2="54" y2="86" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="52%" stop-color="#3B82F6"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <linearGradient id="ic_gpay_green" x1="46" y1="28" x2="72" y2="74" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="54%" stop-color="#22C55E"/>
      <stop offset="100%" stop-color="#15803D"/>
    </linearGradient>
    <linearGradient id="ic_gpay_yellow" x1="78" y1="44" x2="48" y2="90" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="56%" stop-color="#FBBC04"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
    <linearGradient id="ic_gpay_red" x1="78" y1="38" x2="88" y2="80" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#F87171"/>
      <stop offset="52%" stop-color="#EA4335"/>
      <stop offset="100%" stop-color="#B91C1C"/>
    </linearGradient>
    <linearGradient id="ic_gpay_ribbonSheen" x1="22" y1="28" x2="74" y2="78" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.34"/>
      <stop offset="42%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0.12"/>
    </linearGradient>
    <linearGradient id="ic_gpay_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.70"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_gpay_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_gpay_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_gpay_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_gpay_gshadow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_gpay_foldblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="1.9"/>
    </filter>
    <filter id="ic_gpay_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_gpay_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_gpay_contact)"/>
  <g clip-path="url(#ic_gpay_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_gpay_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_gpay_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>

    <!-- Soft ambient drop shadow floating the official Google Pay mark inside the crystal -->
    <g transform="translate(2.2, 3.8)" filter="url(#ic_gpay_gshadow)" opacity="0.28">
      <path d="M 63.05 28.93 Q 63.14 28.91 64.48 28.88 Q 65.81 28.84 67.15 29.05 Q 68.48 29.25 69.82 29.69 Q 71.15 30.12 72.39 30.74 Q 73.63 31.36 74.87 32.08 Q 76.11 32.80 77.34 33.51 Q 78.58 34.22 79.82 34.94 Q 81.06 35.66 82.30 36.38 Q 83.54 37.11 84.78 37.81 Q 86.02 38.52 87.26 39.24 Q 88.49 39.97 89.73 40.70 Q 90.97 41.44 92.02 42.38 Q 93.07 43.32 93.93 44.47 Q 94.78 45.61 95.32 46.85 Q 95.86 48.09 96.18 49.42 Q 96.50 50.76 96.50 52.09 Q 96.50 53.42 96.27 54.76 Q 96.04 56.09 95.53 57.33 Q 95.02 58.57 94.31 59.81 Q 93.60 61.05 92.89 62.29 Q 92.17 63.53 91.46 64.77 Q 90.75 66.00 90.03 67.24 Q 89.31 68.48 88.60 69.72 Q 87.89 70.96 87.17 72.20 Q 86.45 73.44 85.74 74.68 Q 85.03 75.92 84.25 77.05 Q 83.47 78.19 82.36 79.03 Q 81.25 79.86 79.92 80.28 Q 78.58 80.69 77.25 80.67 Q 75.92 80.64 74.58 80.16 Q 73.25 79.68 72.01 78.97 Q 70.77 78.25 70.20 78.07 Q 69.64 77.89 68.89 79.00 Q 68.14 80.11 67.41 81.35 Q 66.69 82.59 65.97 83.83 Q 65.24 85.06 64.38 86.11 Q 63.53 87.16 62.48 88.05 Q 61.43 88.94 60.19 89.59 Q 58.95 90.25 57.62 90.61 Q 56.28 90.98 54.95 91.07 Q 53.61 91.16 52.28 90.98 Q 50.95 90.81 49.61 90.33 Q 48.28 89.86 47.04 89.15 Q 45.80 88.44 44.56 87.73 Q 43.32 87.02 42.08 86.31 Q 40.84 85.60 39.61 84.88 Q 38.37 84.16 37.13 83.49 Q 35.89 82.81 34.65 82.09 Q 33.41 81.37 32.17 80.64 Q 30.93 79.91 29.79 79.04 Q 28.65 78.17 27.73 77.14 Q 26.81 76.11 26.09 74.96 Q 25.36 73.82 24.81 72.58 Q 24.27 71.34 23.94 70.01 Q 23.62 68.67 23.56 67.34 Q 23.50 66.00 23.58 64.67 Q 23.66 63.34 24.00 62.00 Q 24.34 60.67 24.89 59.43 Q 25.45 58.19 26.17 56.95 Q 26.88 55.71 27.59 54.47 Q 28.30 53.23 29.02 51.99 Q 29.74 50.76 30.45 49.52 Q 31.16 48.28 31.88 47.04 Q 32.60 45.80 33.32 44.56 Q 34.03 43.32 34.74 42.18 Q 35.45 41.04 36.53 40.12 Q 37.60 39.21 38.94 38.79 Q 40.27 38.37 41.61 38.48 Q 42.94 38.58 44.18 39.14 Q 45.42 39.70 46.28 40.20 Q 47.13 40.70 47.78 40.58 Q 48.43 40.46 49.15 39.22 Q 49.88 37.99 50.59 36.84 Q 51.31 35.70 52.17 34.65 Q 53.04 33.61 54.09 32.75 Q 55.14 31.89 56.38 31.16 Q 57.62 30.44 58.95 29.95 Q 60.29 29.47 61.62 29.21 Q 62.95 28.95 63.05 28.93 Z" fill="#0F172A"/>
    </g>

    <!-- Official Google Pay India interlocking 4-color folded ribbon mark (exact silhouette) -->
    <g clip-path="url(#ic_gpay_fgClip)">
      <path d="M 62.19 28.65 Q 62.95 28.53 64.29 28.49 Q 65.62 28.46 66.96 28.63 Q 68.29 28.80 69.63 29.17 Q 70.96 29.54 72.20 30.12 Q 73.44 30.70 74.68 31.41 Q 75.92 32.13 77.15 32.84 Q 78.39 33.55 79.63 34.27 Q 80.87 34.98 82.11 35.70 Q 83.35 36.41 84.59 37.12 Q 85.83 37.83 87.06 38.55 Q 88.30 39.27 88.56 39.80 Q 88.82 40.33 87.42 40.10 Q 86.02 39.86 84.68 39.79 Q 83.35 39.71 82.01 40.06 Q 80.68 40.40 79.44 41.04 Q 78.20 41.67 77.15 42.59 Q 76.11 43.51 75.27 44.66 Q 74.44 45.80 73.72 47.04 Q 73.01 48.28 72.29 49.52 Q 71.58 50.76 70.86 51.99 Q 70.15 53.23 69.43 54.47 Q 68.72 55.71 68.01 56.95 Q 67.29 58.19 66.58 59.43 Q 65.86 60.67 65.15 61.91 Q 64.43 63.14 63.72 64.38 Q 63.00 65.62 62.29 66.86 Q 61.57 68.10 60.86 69.34 Q 60.15 70.58 59.45 71.72 Q 58.76 72.87 57.81 73.85 Q 56.86 74.83 55.62 75.44 Q 54.38 76.04 53.04 76.26 Q 51.71 76.49 50.37 76.31 Q 49.04 76.13 47.80 75.58 Q 46.56 75.04 45.33 74.31 Q 44.10 73.59 43.85 73.04 Q 43.61 72.48 44.28 71.25 Q 44.96 70.01 45.69 68.77 Q 46.41 67.53 47.13 66.29 Q 47.85 65.05 48.56 63.81 Q 49.27 62.57 49.99 61.33 Q 50.71 60.10 51.42 58.86 Q 52.13 57.62 52.85 56.38 Q 53.56 55.14 54.28 53.90 Q 54.99 52.66 55.34 51.33 Q 55.69 49.99 55.36 48.66 Q 55.02 47.33 54.22 46.18 Q 53.42 45.04 52.28 44.26 Q 51.14 43.48 49.90 42.77 Q 48.66 42.06 48.23 41.64 Q 47.80 41.22 48.34 39.99 Q 48.89 38.75 49.60 37.51 Q 50.31 36.27 51.19 35.13 Q 52.08 33.98 53.04 33.05 Q 54.00 32.11 55.14 31.36 Q 56.28 30.60 57.52 30.04 Q 58.76 29.47 60.10 29.12 Q 61.43 28.76 62.19 28.65 Z" fill="url(#ic_gpay_green)"/>
      <path d="M 80.87 39.58 Q 82.20 39.20 83.54 39.17 Q 84.87 39.13 86.21 39.28 Q 87.54 39.44 88.88 39.91 Q 90.21 40.38 91.35 41.19 Q 92.50 41.99 93.45 43.04 Q 94.40 44.08 95.11 45.32 Q 95.81 46.56 96.23 47.90 Q 96.66 49.23 96.77 50.57 Q 96.88 51.90 96.84 53.23 Q 96.81 54.57 96.48 55.90 Q 96.16 57.24 95.55 58.48 Q 94.94 59.71 94.23 60.95 Q 93.52 62.19 92.80 63.43 Q 92.08 64.67 91.37 65.91 Q 90.67 67.15 89.94 68.39 Q 89.22 69.63 88.51 70.86 Q 87.81 72.10 87.08 73.34 Q 86.36 74.58 85.65 75.82 Q 84.95 77.06 84.05 78.12 Q 83.16 79.19 81.92 79.91 Q 80.68 80.64 79.35 80.85 Q 78.01 81.06 76.68 81.02 Q 75.34 80.99 74.01 80.47 Q 72.67 79.95 71.44 79.23 Q 70.20 78.51 69.76 78.07 Q 69.31 77.63 69.91 76.39 Q 70.50 75.15 71.21 73.91 Q 71.91 72.67 72.64 71.44 Q 73.36 70.20 74.07 68.96 Q 74.77 67.72 75.50 66.48 Q 76.22 65.24 76.93 64.00 Q 77.63 62.76 78.36 61.52 Q 79.08 60.29 79.75 59.05 Q 80.42 57.81 80.73 56.47 Q 81.04 55.14 80.77 53.81 Q 80.49 52.47 79.74 51.23 Q 79.00 49.99 77.93 49.08 Q 76.87 48.16 75.63 47.44 Q 74.39 46.71 74.03 46.26 Q 73.66 45.80 74.33 44.56 Q 75.00 43.32 76.03 42.34 Q 77.06 41.36 78.30 40.66 Q 79.54 39.97 80.87 39.58 Z" fill="url(#ic_gpay_red)"/>
      <g clip-path="url(#ic_gpay_redClip)">
        <path d="M 73.94 46.34 Q 74.02 46.31 75.26 46.93 Q 76.49 47.55 77.61 48.33 Q 78.74 49.11 79.54 50.22 Q 80.35 51.33 80.74 52.66 Q 81.14 54.00 81.09 55.33 Q 81.05 56.66 80.54 58.00 Q 80.03 59.33 79.33 60.57 Q 78.62 61.81 77.90 63.05 Q 77.18 64.29 76.47 65.53 Q 75.76 66.77 75.04 68.01 Q 74.32 69.24 73.61 70.48 Q 72.90 71.72 72.18 72.96 Q 71.46 74.20 70.75 75.44 Q 70.04 76.68 69.36 77.92 Q 68.67 79.16 67.95 80.39 Q 67.22 81.63 66.52 82.87 Q 65.81 84.11 65.04 85.25 Q 64.27 86.40 63.23 87.41 Q 62.19 88.42 60.95 89.15 Q 59.71 89.88 58.38 90.36 Q 57.05 90.85 55.71 91.01 Q 54.38 91.16 53.04 91.07 Q 51.71 90.97 50.37 90.59 Q 49.04 90.21 47.90 89.45 Q 46.75 88.69 45.82 87.73 Q 44.88 86.78 44.18 85.64 Q 43.48 84.49 43.03 83.16 Q 42.59 81.82 42.48 80.49 Q 42.37 79.16 42.46 77.82 Q 42.56 76.49 42.97 75.25 Q 43.38 74.01 43.92 73.71 Q 44.47 73.42 45.70 74.13 Q 46.94 74.84 48.18 75.39 Q 49.42 75.94 50.76 76.10 Q 52.09 76.26 53.42 75.93 Q 54.76 75.60 55.90 74.89 Q 57.05 74.19 57.93 73.14 Q 58.82 72.10 59.55 70.86 Q 60.29 69.63 60.99 68.39 Q 61.69 67.15 62.42 65.91 Q 63.14 64.67 63.85 63.43 Q 64.55 62.19 65.28 60.95 Q 66.00 59.71 66.71 58.48 Q 67.41 57.24 68.14 56.00 Q 68.86 54.76 69.57 53.52 Q 70.27 52.28 71.00 51.04 Q 71.72 49.80 72.43 48.56 Q 73.13 47.33 73.49 46.85 Q 73.86 46.37 73.94 46.34 Z" fill="none" stroke="#7F1D1D" stroke-width="3.2" stroke-opacity="0.34" filter="url(#ic_gpay_foldblur)"/>
      </g>
      <path d="M 38.84 38.21 Q 39.32 38.06 40.65 38.02 Q 41.99 37.99 43.32 38.34 Q 44.66 38.70 45.90 39.41 Q 47.13 40.12 48.37 40.86 Q 49.61 41.61 50.85 42.31 Q 52.09 43.02 53.23 43.84 Q 54.36 44.66 55.06 45.80 Q 55.75 46.94 56.02 48.28 Q 56.28 49.61 56.12 50.95 Q 55.96 52.28 55.38 53.52 Q 54.80 54.76 54.09 56.00 Q 53.37 57.24 52.66 58.48 Q 51.94 59.71 51.21 60.95 Q 50.49 62.19 49.78 63.43 Q 49.08 64.67 48.36 65.91 Q 47.63 67.15 46.93 68.39 Q 46.22 69.63 45.50 70.86 Q 44.77 72.10 44.11 73.34 Q 43.44 74.58 43.04 75.92 Q 42.63 77.25 42.56 78.58 Q 42.49 79.92 42.75 81.25 Q 43.02 82.59 43.58 83.83 Q 44.14 85.06 44.97 86.21 Q 45.80 87.35 46.19 87.83 Q 46.58 88.30 45.24 88.13 Q 43.89 87.96 42.66 87.25 Q 41.42 86.54 40.18 85.82 Q 38.94 85.10 37.70 84.42 Q 36.46 83.73 35.22 83.00 Q 33.98 82.28 32.74 81.57 Q 31.51 80.87 30.36 80.09 Q 29.22 79.31 28.21 78.38 Q 27.20 77.44 26.34 76.30 Q 25.48 75.15 24.87 73.91 Q 24.26 72.67 23.85 71.34 Q 23.43 70.01 23.27 68.67 Q 23.12 67.34 23.12 66.00 Q 23.12 64.67 23.30 63.34 Q 23.48 62.00 23.91 60.67 Q 24.34 59.33 24.97 58.09 Q 25.60 56.86 26.32 55.62 Q 27.05 54.38 27.77 53.14 Q 28.49 51.90 29.20 50.66 Q 29.91 49.42 30.63 48.18 Q 31.35 46.94 32.06 45.70 Q 32.77 44.47 33.49 43.23 Q 34.21 41.99 35.05 40.88 Q 35.89 39.78 37.13 39.07 Q 38.37 38.37 38.84 38.21 Z" fill="url(#ic_gpay_blue)"/>
      <g clip-path="url(#ic_gpay_blueClip)">
        <path d="M 73.94 46.34 Q 74.02 46.31 75.26 46.93 Q 76.49 47.55 77.61 48.33 Q 78.74 49.11 79.54 50.22 Q 80.35 51.33 80.74 52.66 Q 81.14 54.00 81.09 55.33 Q 81.05 56.66 80.54 58.00 Q 80.03 59.33 79.33 60.57 Q 78.62 61.81 77.90 63.05 Q 77.18 64.29 76.47 65.53 Q 75.76 66.77 75.04 68.01 Q 74.32 69.24 73.61 70.48 Q 72.90 71.72 72.18 72.96 Q 71.46 74.20 70.75 75.44 Q 70.04 76.68 69.36 77.92 Q 68.67 79.16 67.95 80.39 Q 67.22 81.63 66.52 82.87 Q 65.81 84.11 65.04 85.25 Q 64.27 86.40 63.23 87.41 Q 62.19 88.42 60.95 89.15 Q 59.71 89.88 58.38 90.36 Q 57.05 90.85 55.71 91.01 Q 54.38 91.16 53.04 91.07 Q 51.71 90.97 50.37 90.59 Q 49.04 90.21 47.90 89.45 Q 46.75 88.69 45.82 87.73 Q 44.88 86.78 44.18 85.64 Q 43.48 84.49 43.03 83.16 Q 42.59 81.82 42.48 80.49 Q 42.37 79.16 42.46 77.82 Q 42.56 76.49 42.97 75.25 Q 43.38 74.01 43.92 73.71 Q 44.47 73.42 45.70 74.13 Q 46.94 74.84 48.18 75.39 Q 49.42 75.94 50.76 76.10 Q 52.09 76.26 53.42 75.93 Q 54.76 75.60 55.90 74.89 Q 57.05 74.19 57.93 73.14 Q 58.82 72.10 59.55 70.86 Q 60.29 69.63 60.99 68.39 Q 61.69 67.15 62.42 65.91 Q 63.14 64.67 63.85 63.43 Q 64.55 62.19 65.28 60.95 Q 66.00 59.71 66.71 58.48 Q 67.41 57.24 68.14 56.00 Q 68.86 54.76 69.57 53.52 Q 70.27 52.28 71.00 51.04 Q 71.72 49.80 72.43 48.56 Q 73.13 47.33 73.49 46.85 Q 73.86 46.37 73.94 46.34 Z" fill="none" stroke="#1E3A8A" stroke-width="3.4" stroke-opacity="0.30" filter="url(#ic_gpay_foldblur)"/>
      </g>
      <path d="M 73.94 46.34 Q 74.02 46.31 75.26 46.93 Q 76.49 47.55 77.61 48.33 Q 78.74 49.11 79.54 50.22 Q 80.35 51.33 80.74 52.66 Q 81.14 54.00 81.09 55.33 Q 81.05 56.66 80.54 58.00 Q 80.03 59.33 79.33 60.57 Q 78.62 61.81 77.90 63.05 Q 77.18 64.29 76.47 65.53 Q 75.76 66.77 75.04 68.01 Q 74.32 69.24 73.61 70.48 Q 72.90 71.72 72.18 72.96 Q 71.46 74.20 70.75 75.44 Q 70.04 76.68 69.36 77.92 Q 68.67 79.16 67.95 80.39 Q 67.22 81.63 66.52 82.87 Q 65.81 84.11 65.04 85.25 Q 64.27 86.40 63.23 87.41 Q 62.19 88.42 60.95 89.15 Q 59.71 89.88 58.38 90.36 Q 57.05 90.85 55.71 91.01 Q 54.38 91.16 53.04 91.07 Q 51.71 90.97 50.37 90.59 Q 49.04 90.21 47.90 89.45 Q 46.75 88.69 45.82 87.73 Q 44.88 86.78 44.18 85.64 Q 43.48 84.49 43.03 83.16 Q 42.59 81.82 42.48 80.49 Q 42.37 79.16 42.46 77.82 Q 42.56 76.49 42.97 75.25 Q 43.38 74.01 43.92 73.71 Q 44.47 73.42 45.70 74.13 Q 46.94 74.84 48.18 75.39 Q 49.42 75.94 50.76 76.10 Q 52.09 76.26 53.42 75.93 Q 54.76 75.60 55.90 74.89 Q 57.05 74.19 57.93 73.14 Q 58.82 72.10 59.55 70.86 Q 60.29 69.63 60.99 68.39 Q 61.69 67.15 62.42 65.91 Q 63.14 64.67 63.85 63.43 Q 64.55 62.19 65.28 60.95 Q 66.00 59.71 66.71 58.48 Q 67.41 57.24 68.14 56.00 Q 68.86 54.76 69.57 53.52 Q 70.27 52.28 71.00 51.04 Q 71.72 49.80 72.43 48.56 Q 73.13 47.33 73.49 46.85 Q 73.86 46.37 73.94 46.34 Z" fill="url(#ic_gpay_yellow)"/>
      <!-- Unified molded-glass directional sheen across the sculpted ribbon -->
      <path d="M 63.05 28.93 Q 63.14 28.91 64.48 28.88 Q 65.81 28.84 67.15 29.05 Q 68.48 29.25 69.82 29.69 Q 71.15 30.12 72.39 30.74 Q 73.63 31.36 74.87 32.08 Q 76.11 32.80 77.34 33.51 Q 78.58 34.22 79.82 34.94 Q 81.06 35.66 82.30 36.38 Q 83.54 37.11 84.78 37.81 Q 86.02 38.52 87.26 39.24 Q 88.49 39.97 89.73 40.70 Q 90.97 41.44 92.02 42.38 Q 93.07 43.32 93.93 44.47 Q 94.78 45.61 95.32 46.85 Q 95.86 48.09 96.18 49.42 Q 96.50 50.76 96.50 52.09 Q 96.50 53.42 96.27 54.76 Q 96.04 56.09 95.53 57.33 Q 95.02 58.57 94.31 59.81 Q 93.60 61.05 92.89 62.29 Q 92.17 63.53 91.46 64.77 Q 90.75 66.00 90.03 67.24 Q 89.31 68.48 88.60 69.72 Q 87.89 70.96 87.17 72.20 Q 86.45 73.44 85.74 74.68 Q 85.03 75.92 84.25 77.05 Q 83.47 78.19 82.36 79.03 Q 81.25 79.86 79.92 80.28 Q 78.58 80.69 77.25 80.67 Q 75.92 80.64 74.58 80.16 Q 73.25 79.68 72.01 78.97 Q 70.77 78.25 70.20 78.07 Q 69.64 77.89 68.89 79.00 Q 68.14 80.11 67.41 81.35 Q 66.69 82.59 65.97 83.83 Q 65.24 85.06 64.38 86.11 Q 63.53 87.16 62.48 88.05 Q 61.43 88.94 60.19 89.59 Q 58.95 90.25 57.62 90.61 Q 56.28 90.98 54.95 91.07 Q 53.61 91.16 52.28 90.98 Q 50.95 90.81 49.61 90.33 Q 48.28 89.86 47.04 89.15 Q 45.80 88.44 44.56 87.73 Q 43.32 87.02 42.08 86.31 Q 40.84 85.60 39.61 84.88 Q 38.37 84.16 37.13 83.49 Q 35.89 82.81 34.65 82.09 Q 33.41 81.37 32.17 80.64 Q 30.93 79.91 29.79 79.04 Q 28.65 78.17 27.73 77.14 Q 26.81 76.11 26.09 74.96 Q 25.36 73.82 24.81 72.58 Q 24.27 71.34 23.94 70.01 Q 23.62 68.67 23.56 67.34 Q 23.50 66.00 23.58 64.67 Q 23.66 63.34 24.00 62.00 Q 24.34 60.67 24.89 59.43 Q 25.45 58.19 26.17 56.95 Q 26.88 55.71 27.59 54.47 Q 28.30 53.23 29.02 51.99 Q 29.74 50.76 30.45 49.52 Q 31.16 48.28 31.88 47.04 Q 32.60 45.80 33.32 44.56 Q 34.03 43.32 34.74 42.18 Q 35.45 41.04 36.53 40.12 Q 37.60 39.21 38.94 38.79 Q 40.27 38.37 41.61 38.48 Q 42.94 38.58 44.18 39.14 Q 45.42 39.70 46.28 40.20 Q 47.13 40.70 47.78 40.58 Q 48.43 40.46 49.15 39.22 Q 49.88 37.99 50.59 36.84 Q 51.31 35.70 52.17 34.65 Q 53.04 33.61 54.09 32.75 Q 55.14 31.89 56.38 31.16 Q 57.62 30.44 58.95 29.95 Q 60.29 29.47 61.62 29.21 Q 62.95 28.95 63.05 28.93 Z" fill="url(#ic_gpay_ribbonSheen)"/>
    </g>

    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_gpay_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.36" filter="url(#ic_gpay_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.24" filter="url(#ic_gpay_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_gpay_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_gpay_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_gpay_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 15. Hubble — Folder: null
   * ------------------------------------------------------------------------ */
  {
    id: "hubble",
    pkg: "money.myhubble",
    name: "Hubble",
    group: "money",
    folder: null,
    tintName: "Frosted Pearl-Quartz",
    tintHex: "#F1F5F9",
    causticHex: "#94A3B8",
    notes: "Matches money.myhubble.png faithfully: luminous frosted pearl-quartz thick molded crystal squircle suspending Hubble's sculpted glossy jet-obsidian tapered comet pillar and companion orb.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_hubble_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_hubble_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="55%" stop-color="#CBD5E1" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_hubble_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.30"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_hubble_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.93"/>
      <stop offset="40%" stop-color="#F1F5F9" stop-opacity="0.88"/>
      <stop offset="76%" stop-color="#E2E8F0" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_hubble_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.76"/>
      <stop offset="50%" stop-color="#E2E8F0" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_hubble_obsidian" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#1E293B"/>
      <stop offset="42%" stop-color="#0F172A"/>
      <stop offset="100%" stop-color="#020617"/>
    </linearGradient>
    <radialGradient id="ic_hubble_orb" cx="34%" cy="28%" r="72%">
      <stop offset="0%" stop-color="#334155"/>
      <stop offset="42%" stop-color="#0F172A"/>
      <stop offset="100%" stop-color="#020617"/>
    </radialGradient>
    <linearGradient id="ic_hubble_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_hubble_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.68"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.50"/>
      <stop offset="70%" stop-color="#E2E8F0" stop-opacity="0.76"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_hubble_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="30%" stop-color="#CBD5E1" stop-opacity="0.52"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_hubble_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_hubble_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_hubble_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_hubble_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_hubble_contact)"/>
  <g clip-path="url(#ic_hubble_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_hubble_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_hubble_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.16"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#94A3B8" stroke-opacity="0.24" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_hubble_gshadow)" opacity="0.34">
      <path d="M 33.34 64.25 L 60.96 30.91 A 7.2 7.2 0 0 1 73.24 38.02 L 58.07 78.58 A 14.5 14.5 0 1 1 33.34 64.25 Z" fill="#0F172A"/>
      <circle cx="79.5" cy="76.5" r="11.5" fill="#0F172A"/>
    </g>
    <path d="M 33.34 64.25 L 60.96 30.91 A 7.2 7.2 0 0 1 73.24 38.02 L 58.07 78.58 A 14.5 14.5 0 1 1 33.34 64.25 Z" fill="url(#ic_hubble_obsidian)" stroke="#020617" stroke-width="0.9"/>
    <circle cx="79.5" cy="76.5" r="11.5" fill="url(#ic_hubble_orb)" stroke="#020617" stroke-width="0.9"/>
    <path d="M 36.2 64.8 L 62.2 33.4" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.36"/>
    <ellipse cx="75.6" cy="72.4" rx="3.8" ry="2.2" transform="rotate(-32 75.6 72.4)" fill="#FFFFFF" opacity="0.32"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_hubble_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_hubble_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_hubble_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_hubble_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_hubble_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_hubble_outerRim)" stroke-width="1.7"/>
</svg>`
  }
];
