/* ============================================================================
 * Obsidian Launcher — Theme #1: Encased Thick Glass
 * Page 1 Icon Pack — Home & Society, AI, Mail & Utilities (19 Hand-Crafted SVGs)
 *
 * Schema per entry:
 *   { id, pkg, name, group, folder, tintName, tintHex, causticHex, notes, svg }
 *
 * Groups:
 *   - "home_society" (folder: null -> 3; folder: "Devices" -> 7)
 *   - "ai" (folder: null -> 4)
 *   - "mail" (folder: null -> 2)
 *   - "utilities" (folder: null -> 3)
 *
 * All SVG <defs> IDs are uniquely prefixed with ic_<id>_.
 * ============================================================================ */

window.THICK_GLASS_P1_HOME_AI_UTIL = [
  /* --------------------------------------------------------------------------
   * 1. mygate — Group: home_society, Folder: null
   * ------------------------------------------------------------------------ */
  {
    id: "mygate",
    pkg: "com.mygate.user",
    name: "mygate",
    group: "home_society",
    folder: null,
    tintName: "Sky-to-Gold Prism",
    tintHex: "#38BDF8",
    causticHex: "#FACC15",
    notes: "Matches com.mygate.user Play Store brand palette: airy sky-blue upper-left to sunlit golden-amber lower-right thick crystal prism housing glossy sculpted obsidian-charcoal modular gate blocks.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_mygate_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_mygate_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FACC15" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#FACC15" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_mygate_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E293B" stop-opacity="0.30"/>
      <stop offset="70%" stop-color="#1E293B" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#1E293B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_mygate_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#7DD3FC" stop-opacity="0.90"/>
      <stop offset="44%" stop-color="#F0F9FF" stop-opacity="0.84"/>
      <stop offset="74%" stop-color="#FEF08A" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#FACC15" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_mygate_bloom" cx="80%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FDE047" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#BAE6FD" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#0284C7" stop-opacity="0.12"/>
    </radialGradient>
    <linearGradient id="ic_mygate_glyph" x1="16%" y1="10%" x2="84%" y2="90%">
      <stop offset="0%" stop-color="#27272A"/>
      <stop offset="56%" stop-color="#18181B"/>
      <stop offset="100%" stop-color="#09090B"/>
    </linearGradient>
    <linearGradient id="ic_mygate_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.66"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_mygate_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#0369A1" stop-opacity="0.68"/>
      <stop offset="36%" stop-color="#38BDF8" stop-opacity="0.50"/>
      <stop offset="72%" stop-color="#FDE047" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_mygate_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="30%" stop-color="#BAE6FD" stop-opacity="0.56"/>
      <stop offset="68%" stop-color="#FEF08A" stop-opacity="0.54"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_mygate_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.64"/>
    </linearGradient>
    <filter id="ic_mygate_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_mygate_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_mygate_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_mygate_contact)"/>
  <g clip-path="url(#ic_mygate_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_mygate_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_mygate_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.14"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0284C7" stroke-opacity="0.22" stroke-width="5"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_mygate_gshadow)" opacity="0.34">
      <rect x="33" y="40" width="9.2" height="16.5" rx="3.2" fill="#0F172A"/>
      <path d="M44.5 31.5 H83.8 C85.6 31.5 87 32.9 87 34.7 V53.3 C87 55.1 85.6 56.5 83.8 56.5 H81 C79.2 56.5 77.8 55.1 77.8 53.3 V42.4 C77.8 41.1 76.7 40 75.4 40 H67.2 C65.9 40 64.8 41.1 64.8 42.4 V53.3 C64.8 55.1 63.4 56.5 61.6 56.5 H58.8 C57 56.5 55.6 55.1 55.6 53.3 V42.4 C55.6 41.1 54.5 40 53.2 40 H44.5 C42.7 40 41.3 38.6 41.3 36.8 V34.7 C41.3 32.9 42.7 31.5 44.5 31.5 Z" fill="#0F172A"/>
      <path fill-rule="evenodd" d="M36.5 61.5 H61.3 C63.2 61.5 64.8 63.1 64.8 65 V83.5 C64.8 85.4 63.2 87 61.3 87 H36.5 C34.6 87 33 85.4 33 83.5 V65 C33 63.1 34.6 61.5 36.5 61.5 Z M44.8 70.2 C43.4 70.2 42.3 71.3 42.3 72.7 V75.8 C42.3 77.2 43.4 78.3 44.8 78.3 H53 C54.4 78.3 55.5 77.2 55.5 75.8 V72.7 C55.5 71.3 54.4 70.2 53 70.2 Z" fill="#0F172A"/>
      <path d="M72.6 61.5 H83.8 C85.6 61.5 87 62.9 87 64.7 V67.4 C87 69.2 85.6 70.6 83.8 70.6 H79.9 C79.1 70.6 78.5 71.2 78.5 72 V83.8 C78.5 85.6 77.1 87 75.3 87 H72.6 C70.8 87 69.4 85.6 69.4 83.8 V64.7 C69.4 62.9 70.8 61.5 72.6 61.5 Z" fill="#0F172A"/>
    </g>
    <rect x="33" y="40" width="9.2" height="16.5" rx="3.2" fill="url(#ic_mygate_glyph)" stroke="#52525B" stroke-width="0.8"/>
    <path d="M44.5 31.5 H83.8 C85.6 31.5 87 32.9 87 34.7 V53.3 C87 55.1 85.6 56.5 83.8 56.5 H81 C79.2 56.5 77.8 55.1 77.8 53.3 V42.4 C77.8 41.1 76.7 40 75.4 40 H67.2 C65.9 40 64.8 41.1 64.8 42.4 V53.3 C64.8 55.1 63.4 56.5 61.6 56.5 H58.8 C57 56.5 55.6 55.1 55.6 53.3 V42.4 C55.6 41.1 54.5 40 53.2 40 H44.5 C42.7 40 41.3 38.6 41.3 36.8 V34.7 C41.3 32.9 42.7 31.5 44.5 31.5 Z" fill="url(#ic_mygate_glyph)" stroke="#52525B" stroke-width="0.8"/>
    <path fill-rule="evenodd" d="M36.5 61.5 H61.3 C63.2 61.5 64.8 63.1 64.8 65 V83.5 C64.8 85.4 63.2 87 61.3 87 H36.5 C34.6 87 33 85.4 33 83.5 V65 C33 63.1 34.6 61.5 36.5 61.5 Z M44.8 70.2 C43.4 70.2 42.3 71.3 42.3 72.7 V75.8 C42.3 77.2 43.4 78.3 44.8 78.3 H53 C54.4 78.3 55.5 77.2 55.5 75.8 V72.7 C55.5 71.3 54.4 70.2 53 70.2 Z" fill="url(#ic_mygate_glyph)" stroke="#52525B" stroke-width="0.8"/>
    <path d="M72.6 61.5 H83.8 C85.6 61.5 87 62.9 87 64.7 V67.4 C87 69.2 85.6 70.6 83.8 70.6 H79.9 C79.1 70.6 78.5 71.2 78.5 72 V83.8 C78.5 85.6 77.1 87 75.3 87 H72.6 C70.8 87 69.4 85.6 69.4 83.8 V64.7 C69.4 62.9 70.8 61.5 72.6 61.5 Z" fill="url(#ic_mygate_glyph)" stroke="#52525B" stroke-width="0.8"/>
    <path d="M44.5 33.4 H83.2" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.34"/>
    <path d="M36.5 63.4 H61.2" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.30"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_mygate_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_mygate_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_mygate_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_mygate_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_mygate_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_mygate_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 2. Belong — Group: home_society, Folder: null
   * ------------------------------------------------------------------------ */
  {
    id: "belong",
    pkg: "com.belongapp",
    name: "Belong",
    group: "home_society",
    folder: null,
    tintName: "Pearl-Amber Frosted Crystal",
    tintHex: "#FBBF24",
    causticHex: "#F59E0B",
    notes: "Matches com.belongapp Play Store mark: luminous frosted pearl-champagne crystal squircle suspending a gleaming molten-gold broken chevron roof with detached left diamond above crisp sculpted slate-charcoal vector 'BE' monoliths.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_belong_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_belong_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.58"/>
      <stop offset="55%" stop-color="#FBBF24" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_belong_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E293B" stop-opacity="0.30"/>
      <stop offset="70%" stop-color="#1E293B" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#1E293B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_belong_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#F8FAFC" stop-opacity="0.90"/>
      <stop offset="46%" stop-color="#F1F5F9" stop-opacity="0.82"/>
      <stop offset="80%" stop-color="#FEF3C7" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#FDE68A" stop-opacity="0.92"/>
    </linearGradient>
    <radialGradient id="ic_belong_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FDE68A" stop-opacity="0.62"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0.12"/>
    </radialGradient>
    <linearGradient id="ic_belong_gold" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="48%" stop-color="#FFB800"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
    <linearGradient id="ic_belong_charcoal" x1="16%" y1="10%" x2="84%" y2="92%">
      <stop offset="0%" stop-color="#283540"/>
      <stop offset="56%" stop-color="#1B242B"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
    <linearGradient id="ic_belong_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.68"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_belong_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.66"/>
      <stop offset="36%" stop-color="#CBD5E1" stop-opacity="0.54"/>
      <stop offset="72%" stop-color="#FDE68A" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_belong_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="30%" stop-color="#E2E8F0" stop-opacity="0.54"/>
      <stop offset="68%" stop-color="#FDE68A" stop-opacity="0.56"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_belong_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.20"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.68"/>
    </linearGradient>
    <filter id="ic_belong_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_belong_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_belong_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_belong_contact)"/>
  <g clip-path="url(#ic_belong_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_belong_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_belong_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.18"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#D97706" stroke-opacity="0.18" stroke-width="5"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_belong_gshadow)" opacity="0.32">
      <polygon points="35.2,46.8 41.2,40.8 47.2,46.8 41.2,52.8" fill="#1E293B"/>
      <polygon points="45.2,36.8 60,22 84.8,46.8 78.8,52.8 60,34 51.2,42.8" fill="#1E293B"/>
      <path fill-rule="evenodd" d="M30 57.5 H46.8 C54.2 57.5 58.6 61.2 58.6 66.8 C58.6 70.4 56.6 73.1 53.5 74.4 C57.4 75.8 59.6 78.9 59.6 83.2 C59.6 89.4 54.6 93.2 46.6 93.2 H30 Z M38.8 64.6 V71.2 H45.8 C48.4 71.2 50 69.9 50 67.9 C50 65.9 48.4 64.6 45.8 64.6 Z M38.8 77.6 V85.8 H46.4 C49.4 85.8 51.2 84.3 51.2 81.7 C51.2 79.1 49.4 77.6 46.4 77.6 Z" fill="#1E293B"/>
      <path d="M63.4 57.5 H90 V65.4 H72.4 V71.2 H87.8 V79.1 H72.4 V85.3 H90 V93.2 H63.4 Z" fill="#1E293B"/>
    </g>
    <polygon points="35.2,46.8 41.2,40.8 47.2,46.8 41.2,52.8" fill="url(#ic_belong_gold)" stroke="#FEF08A" stroke-width="0.9"/>
    <polygon points="45.2,36.8 60,22 84.8,46.8 78.8,52.8 60,34 51.2,42.8" fill="url(#ic_belong_gold)" stroke="#FEF08A" stroke-width="0.9"/>
    <path d="M47.4 37.2 L60 24.6 L82.6 47.2" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.72"/>
    <path fill-rule="evenodd" d="M30 57.5 H46.8 C54.2 57.5 58.6 61.2 58.6 66.8 C58.6 70.4 56.6 73.1 53.5 74.4 C57.4 75.8 59.6 78.9 59.6 83.2 C59.6 89.4 54.6 93.2 46.6 93.2 H30 Z M38.8 64.6 V71.2 H45.8 C48.4 71.2 50 69.9 50 67.9 C50 65.9 48.4 64.6 45.8 64.6 Z M38.8 77.6 V85.8 H46.4 C49.4 85.8 51.2 84.3 51.2 81.7 C51.2 79.1 49.4 77.6 46.4 77.6 Z" fill="url(#ic_belong_charcoal)" stroke="#475569" stroke-width="0.7"/>
    <path d="M63.4 57.5 H90 V65.4 H72.4 V71.2 H87.8 V79.1 H72.4 V85.3 H90 V93.2 H63.4 Z" fill="url(#ic_belong_charcoal)" stroke="#475569" stroke-width="0.7"/>
    <path d="M32 59.2 H47" fill="none" stroke="#FFFFFF" stroke-width="1.1" stroke-linecap="round" opacity="0.28"/>
    <path d="M65.4 59.2 H88" fill="none" stroke="#FFFFFF" stroke-width="1.1" stroke-linecap="round" opacity="0.28"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_belong_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_belong_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_belong_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_belong_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_belong_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_belong_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 3. ECOVACS HOME — Group: home_society, Folder: null
   * ------------------------------------------------------------------------ */
  {
    id: "ecovacs",
    pkg: "com.eco.global.app",
    name: "ECOVACS HOME",
    group: "home_society",
    folder: null,
    tintName: "Deep Royal-Blue",
    tintHex: "#0B5EC2",
    causticHex: "#0284C7",
    notes: "Matches com.eco.global.app deep ocean-to-royal blue robotic identity: sculpted glossy porcelain-white ECOVACS central 'E' core framed by symmetric upper and lower orbital Deebot bumper arcs and a luminous horizon curve.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_ecovacs_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_ecovacs_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0284C7" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#0284C7" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_ecovacs_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#082F49" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#082F49" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#082F49" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_ecovacs_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#072B61" stop-opacity="0.94"/>
      <stop offset="40%" stop-color="#0B4EA2" stop-opacity="0.88"/>
      <stop offset="76%" stop-color="#0E74C7" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#0369A1" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_ecovacs_bloom" cx="76%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#7DD3FC" stop-opacity="0.68"/>
      <stop offset="50%" stop-color="#0EA5E9" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#082F49" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_ecovacs_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#F0F9FF"/>
      <stop offset="100%" stop-color="#BAE6FD"/>
    </linearGradient>
    <linearGradient id="ic_ecovacs_arc" x1="10%" y1="0%" x2="90%" y2="100%">
      <stop offset="0%" stop-color="#E0F2FE"/>
      <stop offset="50%" stop-color="#7DD3FC"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
    <linearGradient id="ic_ecovacs_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_ecovacs_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#0C244E" stop-opacity="0.78"/>
      <stop offset="36%" stop-color="#0369A1" stop-opacity="0.54"/>
      <stop offset="72%" stop-color="#7DD3FC" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_ecovacs_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="28%" stop-color="#7DD3FC" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#38BDF8" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_ecovacs_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#082F49" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_ecovacs_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_ecovacs_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_ecovacs_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_ecovacs_contact)"/>
  <g clip-path="url(#ic_ecovacs_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_ecovacs_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_ecovacs_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.09"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0C4A6E" stroke-opacity="0.30" stroke-width="5"/>
    <g transform="translate(2.4,4.2)" filter="url(#ic_ecovacs_gshadow)" opacity="0.46">
      <path d="M36 40.5 A30 30 0 0 1 84 40.5" fill="none" stroke="#041738" stroke-width="6.4" stroke-linecap="round"/>
      <path d="M36 79.5 A30 30 0 0 0 84 79.5" fill="none" stroke="#041738" stroke-width="6.4" stroke-linecap="round"/>
      <path d="M75.5 47.5 L59 47.5 C51.2 47.5 45.2 53.1 45.2 60 C45.2 66.9 51.2 72.5 59 72.5 L75.5 72.5 L71 66.2 L59.4 66.2 C55.2 66.2 52 63.6 52 60 C52 56.4 55.2 53.8 59.4 53.8 L71 53.8 Z" fill="#041738"/>
      <rect x="57.5" y="56.8" width="16.2" height="6.4" rx="3.2" fill="#041738"/>
    </g>
    <path d="M36 40.5 A30 30 0 0 1 84 40.5" fill="none" stroke="url(#ic_ecovacs_arc)" stroke-width="6.2" stroke-linecap="round"/>
    <path d="M37.5 39.2 A29 29 0 0 1 82.5 39.2" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" opacity="0.82"/>
    <path d="M36 79.5 A30 30 0 0 0 84 79.5" fill="none" stroke="url(#ic_ecovacs_arc)" stroke-width="6.2" stroke-linecap="round"/>
    <path d="M75.5 47.5 L59 47.5 C51.2 47.5 45.2 53.1 45.2 60 C45.2 66.9 51.2 72.5 59 72.5 L75.5 72.5 L71 66.2 L59.4 66.2 C55.2 66.2 52 63.6 52 60 C52 56.4 55.2 53.8 59.4 53.8 L71 53.8 Z" fill="url(#ic_ecovacs_glyph)" stroke="#FFFFFF" stroke-width="0.9" stroke-linejoin="round"/>
    <rect x="57.5" y="56.8" width="16.2" height="6.4" rx="3.2" fill="url(#ic_ecovacs_glyph)" stroke="#FFFFFF" stroke-width="0.8"/>
    <path d="M32 95.5 Q60 88.5 88 95.5 Q60 99 32 95.5 Z" fill="#7DD3FC" fill-opacity="0.46"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_ecovacs_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_ecovacs_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_ecovacs_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_ecovacs_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_ecovacs_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_ecovacs_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 4. WiZ — Group: home_society, Folder: "Devices"
   * ------------------------------------------------------------------------ */
  {
    id: "wiz",
    pkg: "com.wizconnected.wiz2",
    name: "WiZ",
    group: "home_society",
    folder: "Devices",
    tintName: "Electric Cobalt-Cyan",
    tintHex: "#1E4BFF",
    causticHex: "#38BDF8",
    notes: "Matches com.wizconnected.wiz2 Play Store mark: electric cobalt-blue molded crystal cube featuring the glowing sky-cyan LED bulb contour on the left and sculpted glossy porcelain-white custom vector 'WiZ' monogram with signature cyan dot on the right.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_wiz_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_wiz_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#2563EB" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_wiz_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#172554" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#172554" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#172554" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_wiz_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#1438E8" stop-opacity="0.93"/>
      <stop offset="42%" stop-color="#1E4BFF" stop-opacity="0.88"/>
      <stop offset="78%" stop-color="#3B6BFF" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#1D4ED8" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_wiz_bloom" cx="76%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#93C5FD" stop-opacity="0.66"/>
      <stop offset="48%" stop-color="#38BDF8" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_wiz_cyan" x1="10%" y1="10%" x2="90%" y2="90%">
      <stop offset="0%" stop-color="#A5F3FC"/>
      <stop offset="55%" stop-color="#67E8F9"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
    <linearGradient id="ic_wiz_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#F0F9FF"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
    <linearGradient id="ic_wiz_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_wiz_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.78"/>
      <stop offset="36%" stop-color="#1D4ED8" stop-opacity="0.54"/>
      <stop offset="72%" stop-color="#67E8F9" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_wiz_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#A5F3FC" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#60A5FA" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_wiz_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#172554" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_wiz_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_wiz_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_wiz_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_wiz_contact)"/>
  <g clip-path="url(#ic_wiz_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_wiz_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_wiz_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.09"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#1E3A8A" stroke-opacity="0.30" stroke-width="5"/>
    <g transform="translate(2.3,4.0)" filter="url(#ic_wiz_gshadow)" opacity="0.44">
      <path d="M12 41 C15 33 22 29 29.5 31 C36 32.8 40 38.5 39.5 45.5" fill="none" stroke="#0F172A" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M12 52.5 H38.2 C35 58.5 32.5 64 31.8 70.5 C31.4 73.5 29.2 75.5 26 75.5 H20 C17 75.5 16.5 79.8 19.5 79.8 H29.5" fill="none" stroke="#0F172A" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="20.5" y1="84.8" x2="29" y2="84.8" stroke="#0F172A" stroke-width="3.0" stroke-linecap="round"/>
      <path d="M47 56 L51.4 70.2 L56.8 59.5 L62.2 70.2 L68.2 52.2" fill="none" stroke="#0F172A" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="74.4" y1="61.5" x2="74.4" y2="70.5" stroke="#0F172A" stroke-width="4.4" stroke-linecap="round"/>
      <circle cx="74.4" cy="54.2" r="2.4" fill="#0F172A"/>
      <path d="M81.5 55.6 H94.5 C95.6 55.6 96.2 56.8 95.3 57.6 L82.8 68.4 C81.9 69.2 82.5 70.5 83.6 70.5 H99.5" fill="none" stroke="#0F172A" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <path d="M12 41 C15 33 22 29 29.5 31 C36 32.8 40 38.5 39.5 45.5" fill="none" stroke="url(#ic_wiz_cyan)" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M12 52.5 H38.2 C35 58.5 32.5 64 31.8 70.5 C31.4 73.5 29.2 75.5 26 75.5 H20 C17 75.5 16.5 79.8 19.5 79.8 H29.5" fill="none" stroke="url(#ic_wiz_cyan)" stroke-width="3.0" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M15.5 58.5 C17.5 63 18.6 67.5 18.8 71.5" fill="none" stroke="url(#ic_wiz_cyan)" stroke-width="2.6" stroke-linecap="round" opacity="0.88"/>
    <line x1="20.5" y1="84.8" x2="29" y2="84.8" stroke="url(#ic_wiz_cyan)" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M47 56 L51.4 70.2 L56.8 59.5 L62.2 70.2 L68.2 52.2" fill="none" stroke="url(#ic_wiz_glyph)" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="74.4" y1="61.5" x2="74.4" y2="70.5" stroke="url(#ic_wiz_glyph)" stroke-width="4.4" stroke-linecap="round"/>
    <circle cx="74.4" cy="54.2" r="2.4" fill="url(#ic_wiz_cyan)"/>
    <path d="M81.5 55.6 H94.5 C95.6 55.6 96.2 56.8 95.3 57.6 L82.8 68.4 C81.9 69.2 82.5 70.5 83.6 70.5 H99.5" fill="none" stroke="url(#ic_wiz_glyph)" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_wiz_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_wiz_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_wiz_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_wiz_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_wiz_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_wiz_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 5. SmartThings — Group: home_society, Folder: "Devices"
   * ------------------------------------------------------------------------ */
  {
    id: "smartthings",
    pkg: "com.samsung.android.oneconnect",
    name: "SmartThings",
    group: "home_society",
    folder: "Devices",
    tintName: "SmartThings Cerulean",
    tintHex: "#15BFFF",
    causticHex: "#0EA5E9",
    notes: "Vibrant Samsung SmartThings cerulean-blue thick glass squircle with sculpted glossy porcelain-white connected-ring 6-node constellation suspended inside.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_smartthings_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_smartthings_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0EA5E9" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#0EA5E9" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_smartthings_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#0C4A6E" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#0C4A6E" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_smartthings_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#0284C7" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#15BFFF" stop-opacity="0.86"/>
      <stop offset="74%" stop-color="#38BDF8" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#0284C7" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_smartthings_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#BAE6FD" stop-opacity="0.76"/>
      <stop offset="48%" stop-color="#38BDF8" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#0369A1" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_smartthings_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#F0F9FF"/>
      <stop offset="100%" stop-color="#E0F2FE"/>
    </linearGradient>
    <linearGradient id="ic_smartthings_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.64"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_smartthings_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#075985" stop-opacity="0.76"/>
      <stop offset="34%" stop-color="#0284C7" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#7DD3FC" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_smartthings_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#BAE6FD" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#38BDF8" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_smartthings_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_smartthings_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_smartthings_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_smartthings_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_smartthings_contact)"/>
  <g clip-path="url(#ic_smartthings_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_smartthings_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_smartthings_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0284C7" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.4,4.2)" filter="url(#ic_smartthings_gshadow)" opacity="0.40" fill="none" stroke="#075985" stroke-linecap="round">
      <line x1="60" y1="51.2" x2="60" y2="41.8" stroke-width="3.6"/>
      <line x1="67.6" y1="55.6" x2="75.8" y2="50.9" stroke-width="3.6"/>
      <line x1="67.6" y1="64.4" x2="75.8" y2="69.1" stroke-width="3.6"/>
      <line x1="60" y1="68.8" x2="60" y2="78.2" stroke-width="3.6"/>
      <line x1="52.4" y1="64.4" x2="44.2" y2="69.1" stroke-width="3.6"/>
      <line x1="52.4" y1="55.6" x2="44.2" y2="50.9" stroke-width="3.6"/>
      <circle cx="60" cy="60" r="8.2" stroke-width="4.4"/>
      <circle cx="60" cy="36" r="5.4" stroke-width="3.8"/>
      <circle cx="80.8" cy="48" r="5.4" stroke-width="3.8"/>
      <circle cx="80.8" cy="72" r="5.4" stroke-width="3.8"/>
      <circle cx="60" cy="84" r="5.4" stroke-width="3.8"/>
      <circle cx="39.2" cy="72" r="5.4" stroke-width="3.8"/>
      <circle cx="39.2" cy="48" r="5.4" stroke-width="3.8"/>
    </g>
    <g fill="none" stroke="url(#ic_smartthings_glyph)" stroke-linecap="round">
      <line x1="60" y1="51.2" x2="60" y2="41.8" stroke-width="3.5"/>
      <line x1="67.6" y1="55.6" x2="75.8" y2="50.9" stroke-width="3.5"/>
      <line x1="67.6" y1="64.4" x2="75.8" y2="69.1" stroke-width="3.5"/>
      <line x1="60" y1="68.8" x2="60" y2="78.2" stroke-width="3.5"/>
      <line x1="52.4" y1="64.4" x2="44.2" y2="69.1" stroke-width="3.5"/>
      <line x1="52.4" y1="55.6" x2="44.2" y2="50.9" stroke-width="3.5"/>
      <circle cx="60" cy="60" r="8.2" stroke-width="4.4"/>
      <circle cx="60" cy="36" r="5.4" stroke-width="3.8"/>
      <circle cx="80.8" cy="48" r="5.4" stroke-width="3.8"/>
      <circle cx="80.8" cy="72" r="5.4" stroke-width="3.8"/>
      <circle cx="60" cy="84" r="5.4" stroke-width="3.8"/>
      <circle cx="39.2" cy="72" r="5.4" stroke-width="3.8"/>
      <circle cx="39.2" cy="48" r="5.4" stroke-width="3.8"/>
    </g>
    <circle cx="60" cy="60" r="24" fill="none" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.22" stroke-dasharray="3 5"/>
    <path d="M54 55 A8 8 0 0 1 65 54" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.92"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_smartthings_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_smartthings_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_smartthings_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_smartthings_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_smartthings_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_smartthings_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 6. Wipro Next — Group: home_society, Folder: "Devices"
   * ------------------------------------------------------------------------ */
  {
    id: "wipro_next",
    pkg: "wipro.com",
    name: "Wipro Next",
    group: "home_society",
    folder: "Devices",
    tintName: "Frosted Pearl Rainbow Prism",
    tintHex: "#E2E8F0",
    causticHex: "#8B5CF6",
    notes: "Matches wipro.com faithfully: frosted pearl crystal glass housing the full concentric rainbow dot mandala wrapping around the crisp deep-indigo lowercase 'wipro' vector wordmark.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_wipro_next_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_wipro_next_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#8B5CF6" stop-opacity="0.48"/>
      <stop offset="48%" stop-color="#EC4899" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#0EA5E9" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_wipro_next_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E1B4B" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#1E1B4B" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#1E1B4B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_wipro_next_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="46%" stop-color="#F1F5F9" stop-opacity="0.86"/>
      <stop offset="80%" stop-color="#E2E8F0" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.92"/>
    </linearGradient>
    <radialGradient id="ic_wipro_next_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#EDE9FE" stop-opacity="0.54"/>
      <stop offset="52%" stop-color="#FFFFFF" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.10"/>
    </radialGradient>
    <linearGradient id="ic_wipro_next_ink" x1="18" y1="52" x2="66" y2="68" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#281150"/>
      <stop offset="60%" stop-color="#31165E"/>
      <stop offset="100%" stop-color="#1E0C3E"/>
    </linearGradient>
    <linearGradient id="ic_wipro_next_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_wipro_next_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.68"/>
      <stop offset="36%" stop-color="#94A3B8" stop-opacity="0.50"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.80"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_wipro_next_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="28%" stop-color="#CBD5E1" stop-opacity="0.52"/>
      <stop offset="66%" stop-color="#DDD6FE" stop-opacity="0.54"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_wipro_next_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.20"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.68"/>
    </linearGradient>
    <filter id="ic_wipro_next_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="1.6"/>
    </filter>
    <filter id="ic_wipro_next_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_wipro_next_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_wipro_next_contact)"/>
  <g clip-path="url(#ic_wipro_next_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_wipro_next_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_wipro_next_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.16"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#64748B" stroke-opacity="0.20" stroke-width="5"/>
    <g>
      <circle cx="63.0" cy="47.7" r="0.86" fill="#009F99"/>
      <circle cx="69.7" cy="50.1" r="0.98" fill="#1378BA"/>
      <circle cx="72.2" cy="52.7" r="1.02" fill="#155BA2"/>
      <circle cx="73.8" cy="56.0" r="1.04" fill="#153E81"/>
      <circle cx="74.3" cy="59.5" r="1.05" fill="#2D4C93"/>
      <circle cx="73.8" cy="63.0" r="1.04" fill="#4D4F98"/>
      <circle cx="72.2" cy="66.3" r="1.02" fill="#77448D"/>
      <circle cx="69.7" cy="68.9" r="0.98" fill="#AC2372"/>
      <circle cx="53.4" cy="45.6" r="1.00" fill="#32B34D"/>
      <circle cx="57.2" cy="43.8" r="1.08" fill="#00A764"/>
      <circle cx="61.4" cy="42.9" r="1.17" fill="#00A189"/>
      <circle cx="65.6" cy="43.2" r="1.25" fill="#019BAC"/>
      <circle cx="69.7" cy="44.5" r="1.32" fill="#0B88B4"/>
      <circle cx="73.2" cy="46.8" r="1.38" fill="#1574BB"/>
      <circle cx="76.1" cy="50.0" r="1.43" fill="#155BA2"/>
      <circle cx="78.1" cy="53.8" r="1.46" fill="#144284"/>
      <circle cx="79.0" cy="57.9" r="1.48" fill="#25488E"/>
      <circle cx="78.9" cy="62.2" r="1.48" fill="#3B529B"/>
      <circle cx="77.7" cy="66.3" r="1.46" fill="#5C4D95"/>
      <circle cx="75.4" cy="69.9" r="1.42" fill="#823D87"/>
      <circle cx="72.4" cy="72.8" r="1.37" fill="#AE2170"/>
      <circle cx="68.7" cy="74.9" r="1.30" fill="#C72B5D"/>
      <circle cx="64.5" cy="76.0" r="1.23" fill="#DD3D4B"/>
      <circle cx="60.3" cy="76.0" r="1.14" fill="#E85C38"/>
      <circle cx="56.2" cy="74.8" r="1.06" fill="#F27D26"/>
      <circle cx="52.5" cy="72.7" r="0.98" fill="#F7A51D"/>
      <circle cx="45.6" cy="45.4" r="1.21" fill="#7BC437"/>
      <circle cx="49.6" cy="41.7" r="1.30" fill="#3EB649"/>
      <circle cx="54.3" cy="39.1" r="1.41" fill="#00A85C"/>
      <circle cx="59.4" cy="37.7" r="1.52" fill="#00A37F"/>
      <circle cx="64.8" cy="37.6" r="1.62" fill="#009EA2"/>
      <circle cx="70.0" cy="38.8" r="1.72" fill="#078FB1"/>
      <circle cx="74.8" cy="41.3" r="1.81" fill="#107CB8"/>
      <circle cx="78.8" cy="44.8" r="1.88" fill="#1668B0"/>
      <circle cx="81.9" cy="49.2" r="1.94" fill="#154F94"/>
      <circle cx="83.8" cy="54.2" r="1.97" fill="#1A4184"/>
      <circle cx="84.5" cy="59.5" r="1.98" fill="#2D4C93"/>
      <circle cx="83.8" cy="64.8" r="1.97" fill="#46509A"/>
      <circle cx="81.9" cy="69.8" r="1.94" fill="#654B94"/>
      <circle cx="78.8" cy="74.2" r="1.88" fill="#8C3782"/>
      <circle cx="74.8" cy="77.7" r="1.81" fill="#B61C6C"/>
      <circle cx="70.0" cy="80.2" r="1.72" fill="#CA2D5B"/>
      <circle cx="64.8" cy="81.4" r="1.62" fill="#DE3E4A"/>
      <circle cx="59.4" cy="81.3" r="1.52" fill="#E85D38"/>
      <circle cx="54.3" cy="79.9" r="1.41" fill="#F27C26"/>
      <circle cx="49.6" cy="77.3" r="1.30" fill="#F7A21E"/>
      <circle cx="45.6" cy="73.6" r="1.21" fill="#FBC915"/>
      <circle cx="41.6" cy="40.8" r="1.53" fill="#73C239"/>
      <circle cx="46.8" cy="36.3" r="1.67" fill="#36B44C"/>
      <circle cx="52.8" cy="33.2" r="1.81" fill="#00A761"/>
      <circle cx="59.5" cy="31.7" r="1.96" fill="#00A284"/>
      <circle cx="66.3" cy="31.8" r="2.10" fill="#009DA7"/>
      <circle cx="72.9" cy="33.5" r="2.22" fill="#088CB2"/>
      <circle cx="78.9" cy="36.8" r="2.34" fill="#127AB9"/>
      <circle cx="83.9" cy="41.4" r="2.43" fill="#1564AC"/>
      <circle cx="87.6" cy="47.1" r="2.50" fill="#154C90"/>
      <circle cx="89.9" cy="53.6" r="2.54" fill="#1C4286"/>
      <circle cx="90.5" cy="60.4" r="2.55" fill="#2F4D95"/>
      <circle cx="89.4" cy="67.1" r="2.53" fill="#4A4F99"/>
      <circle cx="86.8" cy="73.4" r="2.48" fill="#694B93"/>
      <circle cx="82.7" cy="78.9" r="2.41" fill="#91337F"/>
      <circle cx="77.4" cy="83.2" r="2.31" fill="#B91E6A"/>
      <circle cx="71.2" cy="86.1" r="2.19" fill="#CD2F59"/>
      <circle cx="64.5" cy="87.4" r="2.06" fill="#DF4248"/>
      <circle cx="57.7" cy="87.1" r="1.92" fill="#E96136"/>
      <circle cx="51.2" cy="85.1" r="1.77" fill="#F38125"/>
      <circle cx="45.3" cy="81.6" r="1.63" fill="#F7A71D"/>
      <circle cx="40.5" cy="76.8" r="1.53" fill="#FCCE14"/>
      <circle cx="35.8" cy="37.1" r="1.89" fill="#7BC437"/>
      <circle cx="42.4" cy="31.1" r="2.05" fill="#3AB54A"/>
      <circle cx="50.3" cy="26.9" r="2.25" fill="#00A760"/>
      <circle cx="59.0" cy="24.9" r="2.45" fill="#00A285"/>
      <circle cx="67.9" cy="25.1" r="2.64" fill="#009CA9"/>
      <circle cx="76.5" cy="27.6" r="2.82" fill="#098AB3"/>
      <circle cx="84.1" cy="32.2" r="2.97" fill="#1477BA"/>
      <circle cx="90.4" cy="38.6" r="3.09" fill="#155FA6"/>
      <circle cx="94.7" cy="46.4" r="3.17" fill="#144588"/>
      <circle cx="97.0" cy="55.0" r="3.21" fill="#23468B"/>
      <circle cx="97.0" cy="64.0" r="3.21" fill="#37529B"/>
      <circle cx="94.7" cy="72.6" r="3.17" fill="#584D96"/>
      <circle cx="90.4" cy="80.4" r="3.09" fill="#7D418A"/>
      <circle cx="84.1" cy="86.8" r="2.97" fill="#A92473"/>
      <circle cx="76.5" cy="91.4" r="2.82" fill="#C5295F"/>
      <circle cx="67.9" cy="93.9" r="2.64" fill="#DA3A4E"/>
      <circle cx="59.0" cy="94.1" r="2.45" fill="#E6583B"/>
      <circle cx="50.3" cy="92.1" r="2.25" fill="#F17928"/>
      <circle cx="42.4" cy="87.9" r="2.05" fill="#F6A01E"/>
      <circle cx="35.8" cy="81.9" r="1.89" fill="#FBC915"/>
    </g>
    <g transform="translate(0.9,1.6)" filter="url(#ic_wipro_next_gshadow)" opacity="0.22">
      <g transform="translate(-0.8,5.9) scale(0.90)">
      <path d="M18.4 53.6 L22.0 64.4 H24.8 L27.0 57.6 L29.2 64.4 H32.0 L35.6 53.6 H32.8 L30.6 61.0 L28.4 53.6 H25.6 L23.4 61.0 L21.2 53.6 Z" fill="#1E1B4B"/>
      <rect x="37.4" y="53.6" width="2.9" height="10.8" rx="0.7" fill="#1E1B4B"/>
      <path d="M43.0 53.6 H45.8 V55.0 C46.6 53.9 47.9 53.3 49.4 53.3 C52.4 53.3 54.4 55.6 54.4 59.0 C54.4 62.4 52.4 64.7 49.4 64.7 C48.0 64.7 46.8 64.1 46.0 63.1 V69.0 H43.0 Z M48.6 55.9 C46.9 55.9 45.8 57.1 45.8 59.0 C45.8 60.9 46.9 62.1 48.6 62.1 C50.3 62.1 51.4 60.9 51.4 59.0 C51.4 57.1 50.3 55.9 48.6 55.9 Z" fill-rule="evenodd" fill="#1E1B4B"/>
      <path d="M56.2 53.6 H58.9 V55.4 C59.4 54.0 60.4 53.3 61.8 53.3 C62.2 53.3 62.6 53.4 62.8 53.5 V56.2 C62.4 56.1 62.0 56.0 61.5 56.0 C59.9 56.0 59.1 57.0 59.1 59.0 V64.4 H56.2 Z" fill="#1E1B4B"/>
      <path d="M68.6 53.3 C71.9 53.3 74.2 55.7 74.2 59.0 C74.2 62.3 71.9 64.7 68.6 64.7 C65.3 64.7 63.0 62.3 63.0 59.0 C63.0 55.7 65.3 53.3 68.6 53.3 Z M68.6 55.9 C66.9 55.9 65.9 57.1 65.9 59.0 C65.9 60.9 66.9 62.1 68.6 62.1 C70.3 62.1 71.3 60.9 71.3 59.0 C71.3 57.1 70.3 55.9 68.6 55.9 Z" fill-rule="evenodd" fill="#1E1B4B"/>
      </g>
    </g>
    <g transform="translate(-0.8,5.9) scale(0.90)" fill="url(#ic_wipro_next_ink)">
      <path d="M18.4 53.6 L22.0 64.4 H24.8 L27.0 57.6 L29.2 64.4 H32.0 L35.6 53.6 H32.8 L30.6 61.0 L28.4 53.6 H25.6 L23.4 61.0 L21.2 53.6 Z"/>
      <rect x="37.4" y="53.6" width="2.9" height="10.8" rx="0.7"/>
      <path d="M43.0 53.6 H45.8 V55.0 C46.6 53.9 47.9 53.3 49.4 53.3 C52.4 53.3 54.4 55.6 54.4 59.0 C54.4 62.4 52.4 64.7 49.4 64.7 C48.0 64.7 46.8 64.1 46.0 63.1 V69.0 H43.0 Z M48.6 55.9 C46.9 55.9 45.8 57.1 45.8 59.0 C45.8 60.9 46.9 62.1 48.6 62.1 C50.3 62.1 51.4 60.9 51.4 59.0 C51.4 57.1 50.3 55.9 48.6 55.9 Z" fill-rule="evenodd"/>
      <path d="M56.2 53.6 H58.9 V55.4 C59.4 54.0 60.4 53.3 61.8 53.3 C62.2 53.3 62.6 53.4 62.8 53.5 V56.2 C62.4 56.1 62.0 56.0 61.5 56.0 C59.9 56.0 59.1 57.0 59.1 59.0 V64.4 H56.2 Z"/>
      <path d="M68.6 53.3 C71.9 53.3 74.2 55.7 74.2 59.0 C74.2 62.3 71.9 64.7 68.6 64.7 C65.3 64.7 63.0 62.3 63.0 59.0 C63.0 55.7 65.3 53.3 68.6 53.3 Z M68.6 55.9 C66.9 55.9 65.9 57.1 65.9 59.0 C65.9 60.9 66.9 62.1 68.6 62.1 C70.3 62.1 71.3 60.9 71.3 59.0 C71.3 57.1 70.3 55.9 68.6 55.9 Z" fill-rule="evenodd"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_wipro_next_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_wipro_next_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_wipro_next_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_wipro_next_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_wipro_next_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_wipro_next_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 7. Atomberg — Group: home_society, Folder: "Devices"
   * ------------------------------------------------------------------------ */
  {
    id: "atomberg",
    pkg: "com.atomberg.app",
    name: "Atomberg",
    group: "home_society",
    folder: "Devices",
    tintName: "Atomberg Marigold-Amber",
    tintHex: "#FFB400",
    causticHex: "#F59E0B",
    notes: "Matches com.atomberg.app Play Store identity: luminous marigold-amber thick crystal block encapsulating the sculpted charcoal-graphite rounded smart-house outline and signature swirling lowercase 'a' hub emblem.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_atomberg_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_atomberg_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#FBBF24" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_atomberg_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#451A03" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#451A03" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#451A03" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_atomberg_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.93"/>
      <stop offset="38%" stop-color="#FFB400" stop-opacity="0.88"/>
      <stop offset="74%" stop-color="#FACC15" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_atomberg_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.74"/>
      <stop offset="50%" stop-color="#FBBF24" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#B45309" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_atomberg_glyph" x1="16%" y1="10%" x2="86%" y2="92%">
      <stop offset="0%" stop-color="#374151"/>
      <stop offset="52%" stop-color="#262B32"/>
      <stop offset="100%" stop-color="#14171C"/>
    </linearGradient>
    <linearGradient id="ic_atomberg_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.64"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_atomberg_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#92400E" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#D97706" stop-opacity="0.52"/>
      <stop offset="70%" stop-color="#FEF08A" stop-opacity="0.76"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_atomberg_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#FEF08A" stop-opacity="0.60"/>
      <stop offset="66%" stop-color="#FBBF24" stop-opacity="0.52"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_atomberg_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#78350F" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.64"/>
    </linearGradient>
    <filter id="ic_atomberg_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_atomberg_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_atomberg_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_atomberg_contact)"/>
  <g clip-path="url(#ic_atomberg_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_atomberg_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_atomberg_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.12"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#D97706" stroke-opacity="0.26" stroke-width="5"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_atomberg_gshadow)" opacity="0.34">
      <path d="M56.6 26.8 L31.2 47.6 C29.5 49 28.5 51.1 28.5 53.3 V83.5 C28.5 87.9 32.1 91.5 36.5 91.5 H83.5 C87.9 91.5 91.5 87.9 91.5 83.5 V53.3 C91.5 51.1 90.5 49 88.8 47.6 L63.4 26.8 C61.4 25.2 58.6 25.2 56.6 26.8 Z" fill="none" stroke="#451A03" stroke-width="4.4" stroke-linejoin="round"/>
      <path d="M51.5 51.4 C48.2 51.4 45.6 49 45.6 46 C45.6 42.2 51.4 39.2 58.5 39.2 C69.2 39.2 76.2 46.2 76.2 56.8 V58.4 H65.6 C65.6 52.8 62.6 48.6 57.6 48.6 C55.2 48.6 53.5 51.4 51.5 51.4 Z" fill="#451A03"/>
      <path d="M44.5 58.4 H55.6 C47.6 59.4 42.2 64.4 42.2 70.6 C42.2 77.6 48.8 81.4 56.8 81.4 C61.2 81.4 64.6 79.8 67 77.2 V79.8 C67 80.7 67.7 81.4 68.6 81.4 H76.2 C75.2 84.8 72.1 87.2 68 87.2 H49.6 C44.6 87.2 41.2 83.8 41.2 78.6 V61.8 C41.2 59.9 42.7 58.4 44.5 58.4 Z" fill="#451A03"/>
      <circle cx="59.4" cy="69.2" r="5.3" fill="#451A03"/>
    </g>
    <path d="M56.6 26.8 L31.2 47.6 C29.5 49 28.5 51.1 28.5 53.3 V83.5 C28.5 87.9 32.1 91.5 36.5 91.5 H83.5 C87.9 91.5 91.5 87.9 91.5 83.5 V53.3 C91.5 51.1 90.5 49 88.8 47.6 L63.4 26.8 C61.4 25.2 58.6 25.2 56.6 26.8 Z" fill="none" stroke="url(#ic_atomberg_glyph)" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M51.5 51.4 C48.2 51.4 45.6 49 45.6 46 C45.6 42.2 51.4 39.2 58.5 39.2 C69.2 39.2 76.2 46.2 76.2 56.8 V58.4 H65.6 C65.6 52.8 62.6 48.6 57.6 48.6 C55.2 48.6 53.5 51.4 51.5 51.4 Z" fill="url(#ic_atomberg_glyph)"/>
    <path d="M44.5 58.4 H55.6 C47.6 59.4 42.2 64.4 42.2 70.6 C42.2 77.6 48.8 81.4 56.8 81.4 C61.2 81.4 64.6 79.8 67 77.2 V79.8 C67 80.7 67.7 81.4 68.6 81.4 H76.2 C75.2 84.8 72.1 87.2 68 87.2 H49.6 C44.6 87.2 41.2 83.8 41.2 78.6 V61.8 C41.2 59.9 42.7 58.4 44.5 58.4 Z" fill="url(#ic_atomberg_glyph)"/>
    <circle cx="59.4" cy="69.2" r="5.3" fill="url(#ic_atomberg_glyph)"/>
    <path d="M33 47.5 L58.4 26.8" fill="none" stroke="#FFFFFF" stroke-width="1.1" stroke-linecap="round" opacity="0.34"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_atomberg_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_atomberg_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_atomberg_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_atomberg_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_atomberg_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_atomberg_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 8. MirAIe — Group: home_society, Folder: "Devices"
   * ------------------------------------------------------------------------ */
  {
    id: "miraie",
    pkg: "com.panasonic.in.miraie",
    name: "MirAIe",
    group: "home_society",
    folder: "Devices",
    tintName: "Silver-Pearl Frost Glass",
    tintHex: "#E5E7EB",
    causticHex: "#005BAC",
    notes: "Faithful to com.panasonic.in.miraie.png: crisp light silver-pearl frosted crystal tile (#E5E7EB -> #CBD5E1) housing bold obsidian 'Mir', Panasonic blue (#005BAC) pitched-roof smart house enclosing crisp white serif 'AI', bold black 'e', and clean 'by Panasonic' below.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_miraie_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_miraie_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#005BAC" stop-opacity="0.46"/>
      <stop offset="56%" stop-color="#38BDF8" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#005BAC" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_miraie_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.30"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_miraie_body" x1="10%" y1="6%" x2="90%" y2="94%">
      <stop offset="0%" stop-color="#EFF1F4" stop-opacity="0.94"/>
      <stop offset="46%" stop-color="#E5E7EB" stop-opacity="0.90"/>
      <stop offset="80%" stop-color="#D5DBE3" stop-opacity="0.91"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_miraie_bloom" cx="76%" cy="84%" r="62%">
      <stop offset="0%" stop-color="#DBEAFE" stop-opacity="0.44"/>
      <stop offset="54%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_miraie_house" x1="56" y1="32" x2="86" y2="62" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0A72C8"/>
      <stop offset="48%" stop-color="#005BAC"/>
      <stop offset="100%" stop-color="#004486"/>
    </linearGradient>
    <linearGradient id="ic_miraie_ink" x1="18" y1="38" x2="102" y2="82" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#090A0D"/>
      <stop offset="60%" stop-color="#111318"/>
      <stop offset="100%" stop-color="#050608"/>
    </linearGradient>
    <linearGradient id="ic_miraie_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.68"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_miraie_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="36%" stop-color="#94A3B8" stop-opacity="0.54"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.80"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_miraie_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="30%" stop-color="#CBD5E1" stop-opacity="0.54"/>
      <stop offset="68%" stop-color="#93C5FD" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_miraie_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.70"/>
    </linearGradient>
    <filter id="ic_miraie_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="1.4"/>
    </filter>
    <filter id="ic_miraie_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_miraie_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_miraie_contact)"/>
  <g clip-path="url(#ic_miraie_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_miraie_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_miraie_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.16"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#005BAC" stroke-opacity="0.14" stroke-width="5"/>
    <!-- Subtle embossed shadow under logo lockup -->
    <g transform="translate(1.0,1.6)" filter="url(#ic_miraie_gshadow)" opacity="0.20">
      <path d="M56.8 43.2 L71.2 32.8 L85.6 43.2 V62.0 H56.8 Z" fill="#0F172A"/>
      <path d="M19.8 43.4 H24.5 L29.4 55.6 L34.3 43.4 H39.0 V62.0 H35.2 V49.6 L30.8 60.4 H28.0 L23.6 49.6 V62.0 H19.8 Z" fill="#0F172A"/>
      <circle cx="43.8" cy="39.5" r="2.7" fill="#0F172A"/>
      <rect x="41.8" y="45.2" width="4.0" height="16.8" fill="#0F172A"/>
      <path d="M48.4 45.8 H52.1 V48.2 C53.0 46.2 54.4 45.4 56.2 45.4 V49.2 C54.0 49.2 52.4 50.2 52.4 52.9 V62.0 H48.4 Z" fill="#0F172A"/>
      <path d="M94.2 45.4 C98.5 45.4 101.2 48.6 101.2 53.6 V54.8 H90.7 C91.0 57.6 92.6 59.1 95.1 59.1 C96.8 59.1 98.1 58.3 98.9 57.1 L101.0 59.4 C99.6 61.3 97.5 62.4 94.7 62.4 C90.0 62.4 86.9 59.1 86.9 53.9 C86.9 48.8 90.0 45.4 94.2 45.4 Z M90.8 52.1 H97.5 C97.3 49.7 96.0 48.4 94.2 48.4 C92.4 48.4 91.1 49.7 90.8 52.1 Z" fill-rule="evenodd" fill="#0F172A"/>
    </g>
    <!-- Panasonic blue pitched-roof house with crisp white serif AI carved cleanly out -->
    <path d="M56.8 43.2 L71.2 32.8 L85.6 43.2 V62.0 H56.8 Z" fill="url(#ic_miraie_house)"/>
    <path d="M57.6 43.6 L71.2 33.8 L84.8 43.6" fill="none" stroke="#93C5FD" stroke-width="0.9" stroke-linecap="round" opacity="0.62"/>
    <!-- White serif 'A' + 'I' negative space inside the blue house -->
    <path d="M58.4 62.0 C60.2 60.8 61.3 58.4 62.4 55.2 L67.6 37.8 H69.0 L74.2 55.2 C75.2 58.6 76.0 60.8 77.6 62.0 H72.5 C71.8 60.2 71.2 58.0 70.6 56.0 H64.8 C64.2 58.2 63.5 60.2 62.5 62.0 Z M68.1 43.2 L65.7 52.8 H69.8 Z" fill-rule="evenodd" fill="#F8FAFC"/>
    <path d="M77.4 40.4 H83.4 V42.4 H81.9 V59.8 H83.4 V62.0 H77.4 V59.8 H79.0 V42.4 H77.4 Z" fill="#F8FAFC"/>
    <!-- Crisp black 'Mir' left of house -->
    <g fill="url(#ic_miraie_ink)">
      <path d="M19.8 43.4 H24.5 L29.4 55.6 L34.3 43.4 H39.0 V62.0 H35.2 V49.6 L30.8 60.4 H28.0 L23.6 49.6 V62.0 H19.8 Z"/>
      <circle cx="43.8" cy="39.5" r="2.7"/>
      <rect x="41.8" y="45.2" width="4.0" height="16.8"/>
      <path d="M48.4 45.8 H52.1 V48.2 C53.0 46.2 54.4 45.4 56.2 45.4 V49.2 C54.0 49.2 52.4 50.2 52.4 52.9 V62.0 H48.4 Z"/>
      <!-- Crisp black 'e' right of house -->
      <path d="M94.2 45.4 C98.5 45.4 101.2 48.6 101.2 53.6 V54.8 H90.7 C91.0 57.6 92.6 59.1 95.1 59.1 C96.8 59.1 98.1 58.3 98.9 57.1 L101.0 59.4 C99.6 61.3 97.5 62.4 94.7 62.4 C90.0 62.4 86.9 59.1 86.9 53.9 C86.9 48.8 90.0 45.4 94.2 45.4 Z M90.8 52.1 H97.5 C97.3 49.7 96.0 48.4 94.2 48.4 C92.4 48.4 91.1 49.7 90.8 52.1 Z" fill-rule="evenodd"/>
    </g>
    <!-- Clean 'by Panasonic' subtitle below -->
    <g fill="#111318">
      <text x="27.2" y="80.6" font-family="Inter, 'Segoe UI', Roboto, Arial, sans-serif" font-size="8.6" font-weight="600" letter-spacing="-0.1">by</text>
      <text x="39.5" y="80.6" font-family="Inter, 'Segoe UI', Roboto, Arial, sans-serif" font-size="13.8" font-weight="500" letter-spacing="-0.2">Panasonic</text>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_miraie_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_miraie_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_miraie_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_miraie_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_miraie_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_miraie_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 9. Alexa — Group: home_society, Folder: "Devices"
   * ------------------------------------------------------------------------ */
  {
    id: "alexa",
    pkg: "com.amazon.dee.app",
    name: "Alexa",
    group: "home_society",
    folder: "Devices",
    tintName: "Alexa Sky-Cyan",
    tintHex: "#00CAFF",
    causticHex: "#00CAFF",
    notes: "Iconic Amazon Alexa luminous sky-cyan thick crystal squircle with glossy sculpted porcelain-white speech-ring tail emblem and subtle glowing aqua aperture inside.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_alexa_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_alexa_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#00CAFF" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#00CAFF" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_alexa_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#0C4A6E" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#0C4A6E" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_alexa_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#0284C7" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#00B4F0" stop-opacity="0.86"/>
      <stop offset="74%" stop-color="#00CAFF" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#0EA5E9" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_alexa_bloom" cx="76%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#A5F3FC" stop-opacity="0.78"/>
      <stop offset="48%" stop-color="#22D3EE" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#0369A1" stop-opacity="0.14"/>
    </radialGradient>
    <radialGradient id="ic_alexa_coreGlow" cx="50%" cy="54%" r="50%">
      <stop offset="0%" stop-color="#67E8F9" stop-opacity="0.46"/>
      <stop offset="62%" stop-color="#0284C7" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#0369A1" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_alexa_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#F0FDFF"/>
      <stop offset="100%" stop-color="#CFFAFE"/>
    </linearGradient>
    <linearGradient id="ic_alexa_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.64"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_alexa_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#075985" stop-opacity="0.74"/>
      <stop offset="34%" stop-color="#0284C7" stop-opacity="0.52"/>
      <stop offset="70%" stop-color="#67E8F9" stop-opacity="0.76"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_alexa_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="28%" stop-color="#A5F3FC" stop-opacity="0.60"/>
      <stop offset="66%" stop-color="#22D3EE" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_alexa_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.64"/>
    </linearGradient>
    <filter id="ic_alexa_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_alexa_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_alexa_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_alexa_contact)"/>
  <g clip-path="url(#ic_alexa_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_alexa_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_alexa_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0284C7" stroke-opacity="0.28" stroke-width="5"/>
    <circle cx="60" cy="58" r="24" fill="url(#ic_alexa_coreGlow)"/>
    <g transform="translate(2.4,4.2)" filter="url(#ic_alexa_gshadow)" opacity="0.40">
      <path fill-rule="evenodd" d="M60 28 C42.3 28 28 42.3 28 60 C28 73.1 35.9 84.3 47.2 89.2 C49.1 90 51.2 88.6 51.2 86.5 V80.6 C51.2 79.1 50.3 77.8 48.9 77.1 C42.6 73.7 38.4 67 38.4 59.3 C38.4 47.7 48.1 38.3 60 38.3 C71.9 38.3 81.6 47.7 81.6 59.3 C81.6 70.3 73.1 79.4 62.2 80.3 C59.6 80.5 57.5 82.7 57.5 85.3 V91.8 C57.5 92 58.7 92 60 92 C77.7 92 92 77.7 92 60 C92 42.3 77.7 28 60 28 Z" fill="#075985"/>
    </g>
    <path fill-rule="evenodd" d="M60 28 C42.3 28 28 42.3 28 60 C28 73.1 35.9 84.3 47.2 89.2 C49.1 90 51.2 88.6 51.2 86.5 V80.6 C51.2 79.1 50.3 77.8 48.9 77.1 C42.6 73.7 38.4 67 38.4 59.3 C38.4 47.7 48.1 38.3 60 38.3 C71.9 38.3 81.6 47.7 81.6 59.3 C81.6 70.3 73.1 79.4 62.2 80.3 C59.6 80.5 57.5 82.7 57.5 85.3 V91.8 C57.5 92 58.7 92 60 92 C77.7 92 92 77.7 92 60 C92 42.3 77.7 28 60 28 Z" fill="url(#ic_alexa_glyph)" stroke="#FFFFFF" stroke-width="1.0" stroke-linejoin="round"/>
    <path d="M35.5 54 C37 41 47.5 31.8 60.5 31.5" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.90"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_alexa_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_alexa_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_alexa_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_alexa_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_alexa_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_alexa_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 10. Google Home — Group: home_society, Folder: "Devices"
   * ------------------------------------------------------------------------ */
  {
    id: "google_home",
    pkg: "com.google.android.apps.chromecast.app",
    name: "Google Home",
    group: "home_society",
    folder: "Devices",
    tintName: "Transparent Crystal Glass",
    tintHex: "#E2E8F0",
    causticHex: "#4285F4",
    notes: "True transparent crystal-clear glass squircle (0.06–0.22 alpha, zero opaque white box, matching Maps/Play Store) suspending a sculpted glossy 4-color Google Home geometric house outline (red roof, amber left wall, emerald floor, cobalt right wall).",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_google_home_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_google_home_houseClip">
      <path fill-rule="evenodd" d="M56.2 26.8 L29.2 48.2 C27.2 49.8 26 52.2 26 54.8 V83.5 C26 88.2 29.8 92 34.5 92 H85.5 C90.2 92 94 88.2 94 83.5 V54.8 C94 52.2 92.8 49.8 90.8 48.2 L63.8 26.8 C61.6 25 58.4 25 56.2 26.8 Z M60 37.6 L83 55.8 V80.5 C83 80.8 82.8 81 82.5 81 H37.5 C37.2 81 37 80.8 37 80.5 V55.8 Z"/>
    </clipPath>
    <radialGradient id="ic_google_home_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#4285F4" stop-opacity="0.48"/>
      <stop offset="52%" stop-color="#34A853" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#4285F4" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_google_home_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_google_home_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_google_home_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#93C5FD" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_google_home_red" x1="10%" y1="0%" x2="90%" y2="100%">
      <stop offset="0%" stop-color="#F87171"/>
      <stop offset="55%" stop-color="#EA4335"/>
      <stop offset="100%" stop-color="#DC2626"/>
    </linearGradient>
    <linearGradient id="ic_google_home_amber" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="55%" stop-color="#FBBC04"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="ic_google_home_green" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="55%" stop-color="#34A853"/>
      <stop offset="100%" stop-color="#16A34A"/>
    </linearGradient>
    <linearGradient id="ic_google_home_blue" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="55%" stop-color="#4285F4"/>
      <stop offset="100%" stop-color="#2563EB"/>
    </linearGradient>
    <linearGradient id="ic_google_home_sheen" x1="15%" y1="8%" x2="74%" y2="74%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.52"/>
      <stop offset="46%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_home_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_home_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_google_home_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_google_home_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_google_home_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_google_home_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_google_home_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_google_home_contact)"/>
  <g clip-path="url(#ic_google_home_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_home_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_home_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <g transform="translate(2.5,4.4)" filter="url(#ic_google_home_gshadow)" opacity="0.34">
      <path fill-rule="evenodd" d="M56.2 26.8 L29.2 48.2 C27.2 49.8 26 52.2 26 54.8 V83.5 C26 88.2 29.8 92 34.5 92 H85.5 C90.2 92 94 88.2 94 83.5 V54.8 C94 52.2 92.8 49.8 90.8 48.2 L63.8 26.8 C61.6 25 58.4 25 56.2 26.8 Z M60 37.6 L83 55.8 V80.5 C83 80.8 82.8 81 82.5 81 H37.5 C37.2 81 37 80.8 37 80.5 V55.8 Z" fill="#1E293B"/>
    </g>
    <g clip-path="url(#ic_google_home_houseClip)">
      <polygon points="22,22 98,22 98,59 60,44 22,59" fill="url(#ic_google_home_red)"/>
      <polygon points="22,52 44,58 44,82 22,95" fill="url(#ic_google_home_amber)"/>
      <polygon points="22,95 44,78 76,78 98,95" fill="url(#ic_google_home_green)"/>
      <polygon points="76,58 98,52 98,95 76,82" fill="url(#ic_google_home_blue)"/>
      <rect x="24" y="24" width="72" height="72" fill="url(#ic_google_home_sheen)"/>
    </g>
    <path fill-rule="evenodd" d="M56.2 26.8 L29.2 48.2 C27.2 49.8 26 52.2 26 54.8 V83.5 C26 88.2 29.8 92 34.5 92 H85.5 C90.2 92 94 88.2 94 83.5 V54.8 C94 52.2 92.8 49.8 90.8 48.2 L63.8 26.8 C61.6 25 58.4 25 56.2 26.8 Z M60 37.6 L83 55.8 V80.5 C83 80.8 82.8 81 82.5 81 H37.5 C37.2 81 37 80.8 37 80.5 V55.8 Z" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-opacity="0.76"/>
    <path d="M31 49.2 L58.4 27.6" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.82"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_google_home_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_google_home_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_google_home_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_google_home_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_google_home_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_google_home_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 11. ChatGPT — Group: ai, Folder: null
   * ------------------------------------------------------------------------ */
  {
    id: "chatgpt",
    pkg: "com.openai.chatgpt",
    name: "ChatGPT",
    group: "ai",
    folder: null,
    tintName: "Pearl Quartz",
    tintHex: "#E8ECF4",
    causticHex: "#CBD5E1",
    floorCaustic: "#CBD5E1",
    notes: "Matches the real installed monochrome ChatGPT app icon on the Oppo Find X9 Pro: full-bleed frosted pearl-quartz crystal squircle (#F5F7FB -> #EDF1F7 -> #DDE4EF) suspending a sculpted obsidian-black (#0E1015) 6-fold rotational OpenAI blossom knot with soft ground shadow and delicate top specular catchlight.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_chatgpt_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_chatgpt_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#CBD5E1" stop-opacity="0.58"/>
      <stop offset="55%" stop-color="#E2E8F0" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_chatgpt_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.30"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_chatgpt_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#F5F7FB" stop-opacity="0.95"/>
      <stop offset="48%" stop-color="#EDF1F7" stop-opacity="0.90"/>
      <stop offset="100%" stop-color="#DDE4EF" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="ic_chatgpt_bloom" cx="76%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="50%" stop-color="#E2E8F0" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_chatgpt_glyph" x1="16%" y1="10%" x2="84%" y2="92%">
      <stop offset="0%" stop-color="#1E222B"/>
      <stop offset="52%" stop-color="#0E1015"/>
      <stop offset="100%" stop-color="#06070A"/>
    </linearGradient>
    <linearGradient id="ic_chatgpt_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_chatgpt_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.64"/>
      <stop offset="34%" stop-color="#CBD5E1" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_chatgpt_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.98"/>
      <stop offset="30%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="68%" stop-color="#CBD5E1" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_chatgpt_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_chatgpt_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_chatgpt_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_chatgpt_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_chatgpt_contact)"/>
  <g clip-path="url(#ic_chatgpt_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_chatgpt_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_chatgpt_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.18"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#94A3B8" stroke-opacity="0.18" stroke-width="5"/>
    <g transform="translate(2.0,3.6)" filter="url(#ic_chatgpt_gshadow)" opacity="0.24" fill="none" stroke="#0F172A" stroke-width="3.9" stroke-linecap="round" stroke-linejoin="round">
      <g><path d="M52.10 64.56 L52.10 47.60 A7.9 7.9 0 0 1 60.16 39.70"/><path d="M42.50 37.66 L42.50 47.60 A17.5 17.5 0 0 1 73.55 36.53"/></g>
      <g transform="rotate(60 60 60)"><path d="M52.10 64.56 L52.10 47.60 A7.9 7.9 0 0 1 60.16 39.70"/><path d="M42.50 37.66 L42.50 47.60 A17.5 17.5 0 0 1 73.55 36.53"/></g>
      <g transform="rotate(120 60 60)"><path d="M52.10 64.56 L52.10 47.60 A7.9 7.9 0 0 1 60.16 39.70"/><path d="M42.50 37.66 L42.50 47.60 A17.5 17.5 0 0 1 73.55 36.53"/></g>
      <g transform="rotate(180 60 60)"><path d="M52.10 64.56 L52.10 47.60 A7.9 7.9 0 0 1 60.16 39.70"/><path d="M42.50 37.66 L42.50 47.60 A17.5 17.5 0 0 1 73.55 36.53"/></g>
      <g transform="rotate(240 60 60)"><path d="M52.10 64.56 L52.10 47.60 A7.9 7.9 0 0 1 60.16 39.70"/><path d="M42.50 37.66 L42.50 47.60 A17.5 17.5 0 0 1 73.55 36.53"/></g>
      <g transform="rotate(300 60 60)"><path d="M52.10 64.56 L52.10 47.60 A7.9 7.9 0 0 1 60.16 39.70"/><path d="M42.50 37.66 L42.50 47.60 A17.5 17.5 0 0 1 73.55 36.53"/></g>
    </g>
    <g fill="none" stroke="url(#ic_chatgpt_glyph)" stroke-width="3.9" stroke-linecap="round" stroke-linejoin="round">
      <g><path d="M52.10 64.56 L52.10 47.60 A7.9 7.9 0 0 1 60.16 39.70"/><path d="M42.50 37.66 L42.50 47.60 A17.5 17.5 0 0 1 73.55 36.53"/></g>
      <g transform="rotate(60 60 60)"><path d="M52.10 64.56 L52.10 47.60 A7.9 7.9 0 0 1 60.16 39.70"/><path d="M42.50 37.66 L42.50 47.60 A17.5 17.5 0 0 1 73.55 36.53"/></g>
      <g transform="rotate(120 60 60)"><path d="M52.10 64.56 L52.10 47.60 A7.9 7.9 0 0 1 60.16 39.70"/><path d="M42.50 37.66 L42.50 47.60 A17.5 17.5 0 0 1 73.55 36.53"/></g>
      <g transform="rotate(180 60 60)"><path d="M52.10 64.56 L52.10 47.60 A7.9 7.9 0 0 1 60.16 39.70"/><path d="M42.50 37.66 L42.50 47.60 A17.5 17.5 0 0 1 73.55 36.53"/></g>
      <g transform="rotate(240 60 60)"><path d="M52.10 64.56 L52.10 47.60 A7.9 7.9 0 0 1 60.16 39.70"/><path d="M42.50 37.66 L42.50 47.60 A17.5 17.5 0 0 1 73.55 36.53"/></g>
      <g transform="rotate(300 60 60)"><path d="M52.10 64.56 L52.10 47.60 A7.9 7.9 0 0 1 60.16 39.70"/><path d="M42.50 37.66 L42.50 47.60 A17.5 17.5 0 0 1 73.55 36.53"/></g>
    </g>
    <path d="M47.63 34.63 A17.5 17.5 0 0 1 70.04 32.66" fill="none" stroke="#FFFFFF" stroke-width="0.75" stroke-linecap="round" opacity="0.28"/>
    <path d="M52.13 46.31 A7.9 7.9 0 0 1 60.00 39.10" fill="none" stroke="#FFFFFF" stroke-width="0.7" stroke-linecap="round" opacity="0.18"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_chatgpt_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.50" filter="url(#ic_chatgpt_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.36" filter="url(#ic_chatgpt_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_chatgpt_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_chatgpt_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_chatgpt_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 12. Claude — Group: ai, Folder: null
   * ------------------------------------------------------------------------ */
  {
    id: "claude",
    pkg: "com.anthropic.claude",
    name: "Claude",
    group: "ai",
    folder: null,
    tintName: "Anthropic Terracotta-Coral",
    tintHex: "#D97757",
    causticHex: "#EA580C",
    notes: "Warm Anthropic terracotta-coral thick glass squircle with sculpted glossy cream-white 12-ray organic starburst mark suspended inside and warm amber-coral floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_claude_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_claude_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#EA580C" stop-opacity="0.60"/>
      <stop offset="55%" stop-color="#FB923C" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#EA580C" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_claude_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#431407" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#431407" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#431407" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_claude_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#B85336" stop-opacity="0.93"/>
      <stop offset="40%" stop-color="#D97757" stop-opacity="0.87"/>
      <stop offset="76%" stop-color="#E89172" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#C25E3F" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_claude_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FED7AA" stop-opacity="0.72"/>
      <stop offset="50%" stop-color="#FDBA74" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#7C2D12" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_claude_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFDF9"/>
      <stop offset="60%" stop-color="#FFF7ED"/>
      <stop offset="100%" stop-color="#FFEDD5"/>
    </linearGradient>
    <linearGradient id="ic_claude_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_claude_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#7C2D12" stop-opacity="0.76"/>
      <stop offset="34%" stop-color="#C25E3F" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#FDBA74" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_claude_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#FED7AA" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#FDBA74" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_claude_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#7C2D12" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_claude_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_claude_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_claude_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_claude_contact)"/>
  <g clip-path="url(#ic_claude_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_claude_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_claude_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.09"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#9A3412" stroke-opacity="0.26" stroke-width="5"/>
    <g transform="translate(2.4,4.2)" filter="url(#ic_claude_gshadow)" opacity="0.40" fill="#431407">
      <circle cx="60" cy="60" r="8.2"/>
      <path d="M61.4 53.7 L61.3 30.9 Q58.9 28.9 56.7 31.1 L58.1 53.9 Z M64.2 55.2 L73.2 37.5 Q72.2 35.0 69.6 35.8 L61.2 53.7 Z M66.0 57.7 L85.7 44.3 Q86.0 41.1 82.9 40.4 L64.0 55.0 Z M66.4 60.8 L85.0 58.6 Q86.6 56.3 84.5 54.4 L65.9 57.5 Z M65.2 63.8 L86.2 72.5 Q89.0 71.1 87.9 68.2 L66.4 60.7 Z M62.5 65.9 L75.0 82.5 Q77.7 82.7 78.2 80.0 L65.1 63.9 Z M59.1 66.4 L61.3 90.1 Q63.9 91.9 66.0 89.5 L62.4 66.0 Z M56.0 65.0 L47.5 82.9 Q48.7 85.5 51.3 84.6 L59.0 66.3 Z M54.0 62.2 L34.9 74.7 Q34.5 77.8 37.6 78.5 L55.9 64.9 Z M53.7 59.0 L32.9 60.8 Q31.4 63.0 33.4 64.8 L54.0 62.3 Z M55.0 56.0 L33.6 45.6 Q30.6 46.9 31.6 50.0 L53.7 59.0 Z M57.9 53.9 L47.2 37.3 Q44.4 36.9 43.7 39.6 L55.2 55.8 Z"/>
    </g>
    <g fill="url(#ic_claude_glyph)" stroke="#FFFFFF" stroke-width="0.65" stroke-linejoin="round">
      <circle cx="60" cy="60" r="8.0"/>
      <path d="M61.4 53.7 L61.3 30.9 Q58.9 28.9 56.7 31.1 L58.1 53.9 Z M64.2 55.2 L73.2 37.5 Q72.2 35.0 69.6 35.8 L61.2 53.7 Z M66.0 57.7 L85.7 44.3 Q86.0 41.1 82.9 40.4 L64.0 55.0 Z M66.4 60.8 L85.0 58.6 Q86.6 56.3 84.5 54.4 L65.9 57.5 Z M65.2 63.8 L86.2 72.5 Q89.0 71.1 87.9 68.2 L66.4 60.7 Z M62.5 65.9 L75.0 82.5 Q77.7 82.7 78.2 80.0 L65.1 63.9 Z M59.1 66.4 L61.3 90.1 Q63.9 91.9 66.0 89.5 L62.4 66.0 Z M56.0 65.0 L47.5 82.9 Q48.7 85.5 51.3 84.6 L59.0 66.3 Z M54.0 62.2 L34.9 74.7 Q34.5 77.8 37.6 78.5 L55.9 64.9 Z M53.7 59.0 L32.9 60.8 Q31.4 63.0 33.4 64.8 L54.0 62.3 Z M55.0 56.0 L33.6 45.6 Q30.6 46.9 31.6 50.0 L53.7 59.0 Z M57.9 53.9 L47.2 37.3 Q44.4 36.9 43.7 39.6 L55.2 55.8 Z"/>
    </g>
    <circle cx="58.5" cy="58.5" r="3.2" fill="#FFFFFF" opacity="0.72"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_claude_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_claude_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_claude_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_claude_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_claude_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_claude_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 13. Grok — Group: ai, Folder: null
   * ------------------------------------------------------------------------ */
  {
    id: "grok",
    pkg: "ai.x.grok",
    name: "Grok",
    group: "ai",
    folder: null,
    tintName: "Smoked Obsidian",
    tintHex: "#181B22",
    causticHex: "#64748B",
    notes: "Sleek smoked-obsidian thick crystal squircle (#0D0F14 -> #232732) suspending a sculpted brushed-platinum diagonal-slash orbit ring Grok eclipse emblem.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_grok_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_grok_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.56"/>
      <stop offset="55%" stop-color="#94A3B8" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_grok_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.44"/>
      <stop offset="70%" stop-color="#020617" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_grok_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#0B0D12" stop-opacity="0.95"/>
      <stop offset="44%" stop-color="#171A22" stop-opacity="0.90"/>
      <stop offset="78%" stop-color="#252A36" stop-opacity="0.90"/>
      <stop offset="100%" stop-color="#11141B" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="ic_grok_bloom" cx="76%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.34"/>
      <stop offset="50%" stop-color="#475569" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0.22"/>
    </radialGradient>
    <linearGradient id="ic_grok_platinum" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="46%" stop-color="#E2E8F0"/>
      <stop offset="78%" stop-color="#CBD5E1"/>
      <stop offset="100%" stop-color="#94A3B8"/>
    </linearGradient>
    <linearGradient id="ic_grok_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.46"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_grok_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.86"/>
      <stop offset="36%" stop-color="#334155" stop-opacity="0.60"/>
      <stop offset="72%" stop-color="#CBD5E1" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_grok_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.86"/>
      <stop offset="28%" stop-color="#94A3B8" stop-opacity="0.48"/>
      <stop offset="66%" stop-color="#64748B" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.86"/>
    </linearGradient>
    <linearGradient id="ic_grok_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.34"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.54"/>
    </linearGradient>
    <filter id="ic_grok_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_grok_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_grok_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_grok_contact)"/>
  <g clip-path="url(#ic_grok_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_grok_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_grok_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.05"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#020617" stroke-opacity="0.38" stroke-width="5"/>
    <g transform="translate(2.4,4.2)" filter="url(#ic_grok_gshadow)" opacity="0.55">
      <path d="M74.5 39.5 A24 24 0 1 0 82.8 66.5 L75.2 66.5 A16.8 16.8 0 1 1 68.5 45.2 Z" fill="#000000"/>
      <path d="M30.5 88.5 C46.5 68.5 64.5 52.5 91.5 29.5 C76.5 49.5 60.5 67.5 39.5 91.5 Z" fill="#000000"/>
    </g>
    <path d="M75.5 39.8 A24.2 24.2 0 1 0 83.2 66.2 L75.6 66.2 A16.8 16.8 0 1 1 69.2 45.6 Z" fill="url(#ic_grok_platinum)" stroke="#FFFFFF" stroke-width="0.9" stroke-linejoin="round"/>
    <path d="M84 57.5 A24.2 24.2 0 0 1 73.2 80.5 L68.8 74.4 A16.8 16.8 0 0 0 76.6 58.2 Z" fill="url(#ic_grok_platinum)" opacity="0.92"/>
    <path d="M30.5 87.8 C45.8 67.6 63.8 51.2 91.2 28.8 C75.2 50.6 59.8 67.6 41.2 89.2 Z" fill="url(#ic_grok_platinum)" stroke="#FFFFFF" stroke-width="0.95" stroke-linejoin="round"/>
    <path d="M37 80.5 C50.5 64 65.5 49.5 86 33.2" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.92"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_grok_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_grok_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_grok_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_grok_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_grok_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_grok_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 14. Gemini — Group: ai, Folder: null
   * ------------------------------------------------------------------------ */
  {
    id: "gemini",
    pkg: "com.google.android.apps.bard",
    name: "Gemini",
    group: "ai",
    folder: null,
    tintName: "Transparent Crystal Spark",
    tintHex: "#E2E8F0",
    causticHex: "#8B5CF6",
    notes: "True transparent crystal-clear glass squircle (0.06–0.22 alpha, zero opaque white box) suspending a luminous sculpted Blue->Cyan->Violet->Rose 4-point Google Gemini sparkle star.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_gemini_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_gemini_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#8B5CF6" stop-opacity="0.54"/>
      <stop offset="52%" stop-color="#38BDF8" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#8B5CF6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_gemini_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_gemini_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_gemini_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#C4B5FD" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <radialGradient id="ic_gemini_aura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#8B5CF6" stop-opacity="0.34"/>
      <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_gemini_star" x1="12%" y1="12%" x2="88%" y2="88%">
      <stop offset="0%" stop-color="#22D3EE"/>
      <stop offset="34%" stop-color="#3B82F6"/>
      <stop offset="68%" stop-color="#8B5CF6"/>
      <stop offset="100%" stop-color="#EC4899"/>
    </linearGradient>
    <linearGradient id="ic_gemini_starSheen" x1="16%" y1="10%" x2="72%" y2="72%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="45%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_gemini_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_gemini_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_gemini_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_gemini_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_gemini_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.8"/>
    </filter>
    <filter id="ic_gemini_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_gemini_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_gemini_contact)"/>
  <g clip-path="url(#ic_gemini_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_gemini_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_gemini_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <circle cx="60" cy="60" r="36" fill="url(#ic_gemini_aura)"/>
    <g transform="translate(2.6,4.4)" filter="url(#ic_gemini_gshadow)" opacity="0.34">
      <path d="M60 22 C60 44.5 75.5 60 98 60 C75.5 60 60 75.5 60 98 C60 75.5 44.5 60 22 60 C44.5 60 60 44.5 60 22 Z" fill="#312E81"/>
    </g>
    <path d="M60 22 C60 44.5 75.5 60 98 60 C75.5 60 60 75.5 60 98 C60 75.5 44.5 60 22 60 C44.5 60 60 44.5 60 22 Z" fill="url(#ic_gemini_star)" stroke="#FFFFFF" stroke-width="1.35" stroke-opacity="0.82"/>
    <path d="M60 22 C60 44.5 75.5 60 98 60 C75.5 60 60 75.5 60 98 C60 75.5 44.5 60 22 60 C44.5 60 60 44.5 60 22 Z" fill="url(#ic_gemini_starSheen)"/>
    <path d="M32 58.2 C47 55 55 47 58.2 32" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.88"/>
    <circle cx="60" cy="60" r="4.5" fill="#FFFFFF" opacity="0.58"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_gemini_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_gemini_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_gemini_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_gemini_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_gemini_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_gemini_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 15. Gmail — Group: mail, Folder: null
   * ------------------------------------------------------------------------ */
  {
    id: "gmail",
    pkg: "com.google.android.gm",
    name: "Gmail",
    group: "mail",
    folder: null,
    tintName: "Transparent Crystal Glass",
    tintHex: "#E2E8F0",
    causticHex: "#EF4444",
    notes: "True transparent crystal-clear glass squircle (0.06–0.22 alpha, zero opaque white box) suspending a sculpted glossy 4-color Google Gmail 'M' envelope ribbon in cobalt blue, crimson red, sunlit amber, and emerald green.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_gmail_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_gmail_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#EF4444" stop-opacity="0.48"/>
      <stop offset="52%" stop-color="#3B82F6" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#EF4444" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_gmail_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_gmail_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_gmail_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#FCA5A5" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_gmail_blue" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="55%" stop-color="#4285F4"/>
      <stop offset="100%" stop-color="#2563EB"/>
    </linearGradient>
    <linearGradient id="ic_gmail_red" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F87171"/>
      <stop offset="55%" stop-color="#EA4335"/>
      <stop offset="100%" stop-color="#DC2626"/>
    </linearGradient>
    <linearGradient id="ic_gmail_deepRed" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#DC2626"/>
      <stop offset="100%" stop-color="#991B1B"/>
    </linearGradient>
    <linearGradient id="ic_gmail_amber" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="55%" stop-color="#FBBC04"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="ic_gmail_green" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="55%" stop-color="#34A853"/>
      <stop offset="100%" stop-color="#16A34A"/>
    </linearGradient>
    <linearGradient id="ic_gmail_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_gmail_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_gmail_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_gmail_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_gmail_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_gmail_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_gmail_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_gmail_contact)"/>
  <g clip-path="url(#ic_gmail_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_gmail_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_gmail_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <g transform="translate(2.5,4.4)" filter="url(#ic_gmail_gshadow)" opacity="0.34">
      <path d="M26 42.2 C26 35.4 33.8 31.6 39.2 35.6 L60 51.2 L80.8 35.6 C86.2 31.6 94 35.4 94 42.2 V80.5 C94 84.4 90.9 87.5 87 87.5 H78.5 V57.8 L60 71.8 L41.5 57.8 V87.5 H33 C29.1 87.5 26 84.4 26 80.5 Z" fill="#1E293B"/>
    </g>
    <path d="M26 45.8 L41.5 57.8 V87.5 H33 C29.1 87.5 26 84.4 26 80.5 Z" fill="url(#ic_gmail_blue)"/>
    <path d="M94 45.8 L78.5 57.8 V87.5 H87 C90.9 87.5 94 84.4 94 80.5 Z" fill="url(#ic_gmail_green)"/>
    <path d="M41.5 37.3 L60 51.2 L78.5 37.3 V57.8 L60 71.8 L41.5 57.8 Z" fill="url(#ic_gmail_red)"/>
    <path d="M26 42.2 C26 35.4 33.8 31.6 39.2 35.6 L41.5 37.3 V57.8 L26 46.2 Z" fill="url(#ic_gmail_deepRed)"/>
    <path d="M94 42.2 C94 35.4 86.2 31.6 80.8 35.6 L78.5 37.3 V57.8 L94 46.2 Z" fill="url(#ic_gmail_amber)"/>
    <path d="M26 42.2 C26 35.4 33.8 31.6 39.2 35.6 L60 51.2 L80.8 35.6 C86.2 31.6 94 35.4 94 42.2 V80.5 C94 84.4 90.9 87.5 87 87.5 H78.5 V57.8 L60 71.8 L41.5 57.8 V87.5 H33 C29.1 87.5 26 84.4 26 80.5 Z" fill="none" stroke="#FFFFFF" stroke-width="1.35" stroke-opacity="0.78" stroke-linejoin="round"/>
    <path d="M31.8 36.8 L60 54.4 L88.2 36.8" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.64"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_gmail_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_gmail_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_gmail_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_gmail_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_gmail_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_gmail_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 16. Yahoo Mail — Group: mail, Folder: null
   * ------------------------------------------------------------------------ */
  {
    id: "yahoo_mail",
    pkg: "com.yahoo.mobile.client.android.mail",
    name: "Yahoo Mail",
    group: "mail",
    folder: null,
    tintName: "Yahoo Electric-Violet",
    tintHex: "#6001D2",
    causticHex: "#7C3AED",
    notes: "Signature Yahoo electric-violet thick glass squircle (#6001D2 -> #7C3AED) housing a translucent frosted-glass mail envelope silhouette paired with a bold sculpted porcelain-white tilted 'y!' monogram.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_yahoo_mail_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_yahoo_mail_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#A855F7" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#7C3AED" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_yahoo_mail_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#2E1065" stop-opacity="0.36"/>
      <stop offset="70%" stop-color="#2E1065" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#2E1065" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_yahoo_mail_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#4C01A8" stop-opacity="0.93"/>
      <stop offset="38%" stop-color="#6001D2" stop-opacity="0.88"/>
      <stop offset="76%" stop-color="#7C3AED" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#6D28D9" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_yahoo_mail_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#DDD6FE" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#A78BFA" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#3B0764" stop-opacity="0.18"/>
    </radialGradient>
    <linearGradient id="ic_yahoo_mail_env" x1="15%" y1="10%" x2="85%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.34"/>
      <stop offset="55%" stop-color="#EDE9FE" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#DDD6FE" stop-opacity="0.28"/>
    </linearGradient>
    <linearGradient id="ic_yahoo_mail_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#F5F3FF"/>
      <stop offset="100%" stop-color="#EDE9FE"/>
    </linearGradient>
    <linearGradient id="ic_yahoo_mail_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_yahoo_mail_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#3B0764" stop-opacity="0.78"/>
      <stop offset="34%" stop-color="#6001D2" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#C4B5FD" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_yahoo_mail_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#DDD6FE" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#A78BFA" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_yahoo_mail_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#2E1065" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_yahoo_mail_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_yahoo_mail_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_yahoo_mail_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_yahoo_mail_contact)"/>
  <g clip-path="url(#ic_yahoo_mail_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_yahoo_mail_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_yahoo_mail_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.09"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#4C1D95" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.4,4.2)" filter="url(#ic_yahoo_mail_gshadow)" opacity="0.44">
      <rect x="26" y="34" width="68" height="52" rx="12" fill="#2E1065"/>
    </g>
    <rect x="26" y="34" width="68" height="52" rx="12" fill="url(#ic_yahoo_mail_env)" stroke="#FFFFFF" stroke-width="2.3" stroke-opacity="0.86"/>
    <path d="M29 38.5 L60 61 L91 38.5" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round" opacity="0.46"/>
    <g transform="translate(2.0,3.2)" filter="url(#ic_yahoo_mail_gshadow)" opacity="0.42">
      <path d="M36.5 45.5 H45.2 L51.4 61.2 L58.4 45.5 H66.8 L51.2 79.2 H42.6 L46.6 70.6 Z" fill="#2E1065"/>
      <path d="M74.4 40.5 L83.8 40.5 L76.6 64.2 L68.8 64.2 Z" fill="#2E1065"/>
      <circle cx="71.2" cy="73.2" r="4.8" fill="#2E1065"/>
    </g>
    <path d="M36.5 45.5 H45.2 L51.4 61.2 L58.4 45.5 H66.8 L51.2 79.2 H42.6 L46.6 70.6 Z" fill="url(#ic_yahoo_mail_glyph)" stroke="#FFFFFF" stroke-width="0.9" stroke-linejoin="round"/>
    <path d="M74.4 40.5 L83.8 40.5 L76.6 64.2 L68.8 64.2 Z" fill="url(#ic_yahoo_mail_glyph)" stroke="#FFFFFF" stroke-width="0.9" stroke-linejoin="round"/>
    <circle cx="71.2" cy="73.2" r="4.8" fill="url(#ic_yahoo_mail_glyph)" stroke="#FFFFFF" stroke-width="0.9"/>
    <path d="M35 37 L85 37" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.68"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_yahoo_mail_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_yahoo_mail_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_yahoo_mail_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_yahoo_mail_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_yahoo_mail_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_yahoo_mail_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 17. Truecaller — Group: utilities, Folder: null
   * ------------------------------------------------------------------------ */
  {
    id: "truecaller",
    pkg: "com.truecaller",
    name: "Truecaller",
    group: "utilities",
    folder: null,
    tintName: "Truecaller Bright-Blue",
    tintHex: "#0087FF",
    causticHex: "#0EA5E9",
    notes: "Iconic Truecaller bright azure-blue thick glass squircle (#0087FF -> #0EA5E9) with a glossy sculpted porcelain-white curved phone handset framed by subtle frosted caller-ID waves (distinct from Page 0's Messages bubble).",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_truecaller_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_truecaller_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0EA5E9" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#0EA5E9" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_truecaller_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#0C4A6E" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#0C4A6E" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_truecaller_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#006CE6" stop-opacity="0.93"/>
      <stop offset="38%" stop-color="#0087FF" stop-opacity="0.87"/>
      <stop offset="74%" stop-color="#29A8FF" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#0077E6" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_truecaller_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#BAE6FD" stop-opacity="0.76"/>
      <stop offset="48%" stop-color="#38BDF8" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#0369A1" stop-opacity="0.15"/>
    </radialGradient>
    <linearGradient id="ic_truecaller_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#F0F9FF"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
    <linearGradient id="ic_truecaller_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.64"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_truecaller_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#075985" stop-opacity="0.76"/>
      <stop offset="34%" stop-color="#0284C7" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#7DD3FC" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_truecaller_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#BAE6FD" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#38BDF8" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_truecaller_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_truecaller_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_truecaller_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_truecaller_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_truecaller_contact)"/>
  <g clip-path="url(#ic_truecaller_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_truecaller_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_truecaller_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0369A1" stroke-opacity="0.28" stroke-width="5"/>
    <circle cx="60" cy="60" r="34" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-opacity="0.20"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_truecaller_gshadow)" opacity="0.42">
      <path d="M45.2 33.4 C47.5 32.8 50 33.9 51.1 36.1 L55.4 44.8 C56.4 46.9 55.9 49.5 54.1 51.1 L50.4 54.4 C53.1 60.2 57.8 64.9 63.6 67.6 L66.9 63.9 C68.5 62.1 71.1 61.6 73.2 62.6 L81.9 66.9 C84.1 68 85.2 70.5 84.6 72.8 L82.8 79.8 C82.1 82.6 79.6 84.6 76.7 84.7 C53.4 85.2 34.8 66.6 35.3 43.3 C35.4 40.4 37.4 37.9 40.2 37.2 Z" fill="#075985"/>
    </g>
    <path d="M45.2 33.4 C47.5 32.8 50 33.9 51.1 36.1 L55.4 44.8 C56.4 46.9 55.9 49.5 54.1 51.1 L50.4 54.4 C53.1 60.2 57.8 64.9 63.6 67.6 L66.9 63.9 C68.5 62.1 71.1 61.6 73.2 62.6 L81.9 66.9 C84.1 68 85.2 70.5 84.6 72.8 L82.8 79.8 C82.1 82.6 79.6 84.6 76.7 84.7 C53.4 85.2 34.8 66.6 35.3 43.3 C35.4 40.4 37.4 37.9 40.2 37.2 Z" fill="url(#ic_truecaller_glyph)" stroke="#FFFFFF" stroke-width="1.15" stroke-linejoin="round"/>
    <path d="M64.5 39.5 A17 17 0 0 1 80.5 55.5" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" opacity="0.72"/>
    <path d="M65.8 46.8 A9.8 9.8 0 0 1 73.2 54.2" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.54"/>
    <path d="M40.5 40.5 L45.6 37.4" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.90"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_truecaller_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_truecaller_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_truecaller_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_truecaller_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_truecaller_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_truecaller_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 18. VIP Access — Group: utilities, Folder: null
   * ------------------------------------------------------------------------ */
  {
    id: "vip_access",
    pkg: "com.verisign.mvip.main",
    name: "VIP Access",
    group: "utilities",
    folder: null,
    tintName: "Security Gold-Obsidian",
    tintHex: "#FBBF24",
    causticHex: "#F59E0B",
    notes: "Matches com.verisign.mvip.main Symantec/VeriSign VIP Access mark faithfully: warm pearl-champagne frosted thick glass suspending the bold molten-gold security ring and obsidian-black checkmark dissolving into black-and-gold digital pixels.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_vip_access_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_vip_access_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.60"/>
      <stop offset="55%" stop-color="#FBBF24" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_vip_access_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E293B" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#1E293B" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#1E293B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_vip_access_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#F8FAFC" stop-opacity="0.90"/>
      <stop offset="46%" stop-color="#F1F5F9" stop-opacity="0.83"/>
      <stop offset="78%" stop-color="#FEF3C7" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#FDE68A" stop-opacity="0.92"/>
    </linearGradient>
    <radialGradient id="ic_vip_access_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FDE047" stop-opacity="0.62"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0.12"/>
    </radialGradient>
    <linearGradient id="ic_vip_access_gold" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="48%" stop-color="#FFC20E"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
    <linearGradient id="ic_vip_access_black" x1="16%" y1="10%" x2="84%" y2="90%">
      <stop offset="0%" stop-color="#27272A"/>
      <stop offset="56%" stop-color="#18181B"/>
      <stop offset="100%" stop-color="#09090B"/>
    </linearGradient>
    <linearGradient id="ic_vip_access_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.68"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_vip_access_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.68"/>
      <stop offset="36%" stop-color="#CBD5E1" stop-opacity="0.54"/>
      <stop offset="72%" stop-color="#FDE047" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_vip_access_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="30%" stop-color="#E2E8F0" stop-opacity="0.54"/>
      <stop offset="68%" stop-color="#FDE68A" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_vip_access_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.20"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.68"/>
    </linearGradient>
    <filter id="ic_vip_access_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_vip_access_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_vip_access_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_vip_access_contact)"/>
  <g clip-path="url(#ic_vip_access_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_vip_access_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_vip_access_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.18"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#D97706" stroke-opacity="0.20" stroke-width="5"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_vip_access_gshadow)" opacity="0.30">
      <circle cx="57" cy="64" r="28" fill="none" stroke="#1E293B" stroke-width="8.6"/>
      <path d="M44.5 58.5 C48.2 61.8 53.6 68.4 57 74.5 C61.2 65.4 66.8 55.8 73.4 47.4 L67.6 47.4 L67.6 51.8 L63.2 51.8 L57.2 63.4 C54.5 59.8 50.6 55.6 47.4 53.6 C44.6 52 42.4 56.2 44.5 58.5 Z" fill="#1E293B"/>
    </g>
    <circle cx="57" cy="64" r="28" fill="none" stroke="url(#ic_vip_access_gold)" stroke-width="8.4"/>
    <path d="M35 46 A28 28 0 0 1 68 38" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.72"/>
    <path d="M43.8 56.4 C46.4 53.8 50.8 57.4 56.2 65.0 C61.0 56.8 65.4 50.2 70.6 44.8 L76.6 44.8 L76.6 49.4 L73.2 49.4 L73.2 54.0 L69.8 54.0 L69.8 58.4 L60.0 75.8 C58.6 78.2 55.2 78.2 53.8 75.6 C50.4 69.2 46.8 63.8 43.2 60.0 C42.0 58.8 42.4 57.6 43.8 56.4 Z" fill="url(#ic_vip_access_black)"/>
    <g>
      <rect x="69.6" y="40.6" width="4.4" height="4.4" fill="url(#ic_vip_access_black)"/>
      <rect x="74.0" y="40.6" width="4.4" height="4.4" fill="url(#ic_vip_access_gold)"/>
      <rect x="78.4" y="40.6" width="4.4" height="4.4" fill="url(#ic_vip_access_black)"/>
      <rect x="74.0" y="36.2" width="4.4" height="4.4" fill="url(#ic_vip_access_black)"/>
      <rect x="78.4" y="36.2" width="4.4" height="4.4" fill="url(#ic_vip_access_black)"/>
      <rect x="82.8" y="36.2" width="4.4" height="4.4" fill="url(#ic_vip_access_black)"/>
      <rect x="78.4" y="31.8" width="4.4" height="4.4" fill="url(#ic_vip_access_black)"/>
      <rect x="82.8" y="31.8" width="4.4" height="4.4" fill="url(#ic_vip_access_gold)"/>
      <rect x="87.2" y="31.8" width="4.4" height="4.4" fill="url(#ic_vip_access_black)"/>
      <rect x="82.8" y="27.4" width="4.4" height="4.4" fill="url(#ic_vip_access_black)"/>
      <rect x="87.2" y="27.4" width="4.4" height="4.4" fill="url(#ic_vip_access_black)"/>
      <rect x="89.4" y="23.0" width="4.4" height="4.4" fill="url(#ic_vip_access_black)"/>
      <rect x="93.8" y="27.4" width="4.2" height="4.2" fill="url(#ic_vip_access_gold)"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_vip_access_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_vip_access_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_vip_access_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_vip_access_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_vip_access_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_vip_access_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 19. Canon PRINT — Group: utilities, Folder: null
   * ------------------------------------------------------------------------ */
  {
    id: "canon_print",
    pkg: "jp.co.canon.bsd.ad.pixmaprint",
    name: "Canon PRINT",
    group: "utilities",
    folder: null,
    tintName: "Canon Crimson-Red",
    tintHex: "#BC0024",
    causticHex: "#DC2626",
    notes: "Classic Canon crimson-red thick glass squircle (#BC0024 -> #DC2626) with a crisp sculpted porcelain-white 3D desktop printer chassis, curved top feed sheet, and printed output page mark.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_canon_print_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_canon_print_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#DC2626" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#F43F5E" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#DC2626" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_canon_print_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#450A0A" stop-opacity="0.36"/>
      <stop offset="70%" stop-color="#450A0A" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#450A0A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_canon_print_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#99001C" stop-opacity="0.94"/>
      <stop offset="38%" stop-color="#BC0024" stop-opacity="0.88"/>
      <stop offset="76%" stop-color="#DC2626" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#B91C1C" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_canon_print_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FECDD3" stop-opacity="0.66"/>
      <stop offset="48%" stop-color="#FB7185" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#7F1D1D" stop-opacity="0.18"/>
    </radialGradient>
    <linearGradient id="ic_canon_print_chassis" x1="15%" y1="10%" x2="85%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.46"/>
      <stop offset="52%" stop-color="#FFE4E6" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#FECDD3" stop-opacity="0.38"/>
    </linearGradient>
    <linearGradient id="ic_canon_print_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#FFF5F6"/>
      <stop offset="100%" stop-color="#FFE4E6"/>
    </linearGradient>
    <linearGradient id="ic_canon_print_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_canon_print_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#6B0014" stop-opacity="0.78"/>
      <stop offset="34%" stop-color="#BC0024" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#FDA4AF" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_canon_print_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#FECDD3" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#FB7185" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_canon_print_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#7F1D1D" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_canon_print_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_canon_print_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_canon_print_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_canon_print_contact)"/>
  <g clip-path="url(#ic_canon_print_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_canon_print_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_canon_print_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.09"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#881337" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.4,4.2)" filter="url(#ic_canon_print_gshadow)" opacity="0.44">
      <path d="M44 31 H76 C78.2 31 80 32.8 80 35 V47 H40 V35 C40 32.8 41.8 31 44 31 Z" fill="#450A0A"/>
      <rect x="28" y="45" width="64" height="30" rx="9" fill="#450A0A"/>
      <path d="M40 65 H80 V84.5 C80 86.7 78.2 88.5 76 88.5 H44 C41.8 88.5 40 86.7 40 84.5 Z" fill="#450A0A"/>
    </g>
    <path d="M44 31 H76 C78.2 31 80 32.8 80 35 V47 H40 V35 C40 32.8 41.8 31 44 31 Z" fill="url(#ic_canon_print_glyph)" stroke="#FFFFFF" stroke-width="1.0" stroke-linejoin="round"/>
    <rect x="28" y="45" width="64" height="30" rx="9" fill="url(#ic_canon_print_chassis)" stroke="#FFFFFF" stroke-width="2.4" stroke-opacity="0.92"/>
    <path d="M36 48.2 H84" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.80"/>
    <circle cx="81.5" cy="54.8" r="2.6" fill="#FFFFFF"/>
    <path d="M40 64.5 H80 V84.5 C80 86.7 78.2 88.5 76 88.5 H44 C41.8 88.5 40 86.7 40 84.5 Z" fill="url(#ic_canon_print_glyph)" stroke="#FFFFFF" stroke-width="1.0" stroke-linejoin="round"/>
    <path d="M48 73.5 Q60 70.5 72 73.5" fill="none" stroke="#BC0024" stroke-width="2.4" stroke-linecap="round" opacity="0.72"/>
    <line x1="48" y1="80.2" x2="66" y2="80.2" stroke="#BC0024" stroke-width="2.2" stroke-linecap="round" opacity="0.56"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_canon_print_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_canon_print_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_canon_print_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_canon_print_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_canon_print_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_canon_print_outerRim)" stroke-width="1.7"/>
</svg>`
  }
];
