/* ============================================================================
 * Obsidian Launcher — Theme #1: Encased Thick Glass
 * App Drawer Batch 2 — OPPO Ecosystem & AI (13 Hand-Crafted SVGs)
 *
 * Schema per entry:
 *   { id, pkg, name, group, folder, tintName, tintHex, causticHex, notes, svg }
 *
 * Group:
 *   - "oppo_ai" (folder: null -> 13)
 *
 * All SVG <defs> IDs are uniquely prefixed with ic_<id>_.
 * ============================================================================ */

window.THICK_GLASS_DRAWER_OPPO_AI = [
  /* --------------------------------------------------------------------------
   * 1. AI Studio — com.oplus.ai.magicstudio
   * ------------------------------------------------------------------------ */
  {
    id: "ai_studio",
    pkg: "com.oplus.ai.magicstudio",
    name: "AI Studio",
    group: "oppo_ai",
    folder: null,
    tintName: "Violet-Magenta Crystal",
    tintHex: "#7C3AED",
    causticHex: "#EC4899",
    notes: "Matches ColorOS AI Studio icon: electric indigo-violet upper-left to vivid magenta-pink lower-right thick crystal tile housing a luminous sculpted white sweeping double-ribbon loop and crisp 4-point AI sparkle star.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_ai_studio_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_ai_studio_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#EC4899" stop-opacity="0.62"/>
      <stop offset="52%" stop-color="#7C3AED" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#EC4899" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_ai_studio_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E1B4B" stop-opacity="0.36"/>
      <stop offset="70%" stop-color="#1E1B4B" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#1E1B4B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_ai_studio_body" x1="10%" y1="8%" x2="90%" y2="94%">
      <stop offset="0%" stop-color="#4F46E5"/>
      <stop offset="38%" stop-color="#7C3AED"/>
      <stop offset="74%" stop-color="#C026D3"/>
      <stop offset="100%" stop-color="#EC4899"/>
    </linearGradient>
    <radialGradient id="ic_ai_studio_bloom" cx="78%" cy="80%" r="64%">
      <stop offset="0%" stop-color="#F472B6" stop-opacity="0.68"/>
      <stop offset="46%" stop-color="#A855F7" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#312E81" stop-opacity="0.18"/>
    </radialGradient>
    <radialGradient id="ic_ai_studio_topglow" cx="22%" cy="18%" r="52%">
      <stop offset="0%" stop-color="#818CF8" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#4F46E5" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_ai_studio_glyph" x1="16%" y1="12%" x2="86%" y2="88%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="68%" stop-color="#F5F3FF"/>
      <stop offset="100%" stop-color="#FCE7F3"/>
    </linearGradient>
    <linearGradient id="ic_ai_studio_ribbon_back" x1="18%" y1="78%" x2="84%" y2="20%">
      <stop offset="0%" stop-color="#E0E7FF" stop-opacity="0.92"/>
      <stop offset="55%" stop-color="#FFFFFF" stop-opacity="0.98"/>
      <stop offset="100%" stop-color="#FBCFE8" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_ai_studio_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_ai_studio_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#3730A3" stop-opacity="0.72"/>
      <stop offset="42%" stop-color="#A78BFA" stop-opacity="0.56"/>
      <stop offset="76%" stop-color="#F472B6" stop-opacity="0.76"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_ai_studio_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="32%" stop-color="#C4B5FD" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#F9A8D4" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_ai_studio_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#312E81" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_ai_studio_gshadow" x="-22%" y="-22%" width="144%" height="144%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_ai_studio_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_ai_studio_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_ai_studio_contact)"/>
  <g clip-path="url(#ic_ai_studio_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_ai_studio_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_ai_studio_bloom)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_ai_studio_topglow)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#4C1D95" stroke-opacity="0.26" stroke-width="5"/>
    <g transform="translate(2.2,3.6)" filter="url(#ic_ai_studio_gshadow)" opacity="0.38">
      <path d="M35 81 C42 74, 52 63, 61 52 C70 41, 79 34, 86 35 C92 36, 91 46, 81 55 C71 64, 58 72, 48 80" fill="none" stroke="#1E1B4B" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="61" cy="60" rx="30" ry="12.5" transform="rotate(36 61 60)" fill="none" stroke="#1E1B4B" stroke-width="7.8"/>
      <path d="M40 27 L43.4 35.6 L52 39 L43.4 42.4 L40 51 L36.6 42.4 L28 39 L36.6 35.6 Z" fill="#1E1B4B"/>
    </g>
    <path d="M36 82 C44 73, 56 59, 68 46 C77 36, 86 34, 89 39 C92 44, 84 55, 72 64 C60 73, 47 81, 36 82 Z" fill="none" stroke="url(#ic_ai_studio_ribbon_back)" stroke-width="7.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M34 80 C44 68, 60 52, 74 42 C84 35, 92 35, 89 45" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.62"/>
    <ellipse cx="61" cy="61" rx="28.5" ry="11.5" transform="rotate(38 61 61)" fill="none" stroke="url(#ic_ai_studio_glyph)" stroke-width="7.2" stroke-linecap="round"/>
    <path d="M39 43 C48 45, 62 56, 74 68" fill="none" stroke="#D8B4FE" stroke-width="1.6" stroke-linecap="round" opacity="0.45"/>
    <path d="M40 26.5 C41.4 33.4, 44.6 36.6, 51.5 38 C44.6 39.4, 41.4 42.6, 40 49.5 C38.6 42.6, 35.4 39.4, 28.5 38 C35.4 36.6, 38.6 33.4, 40 26.5 Z" fill="url(#ic_ai_studio_glyph)" stroke="#FFFFFF" stroke-width="0.6"/>
    <circle cx="77" cy="83" r="3.4" fill="#FFFFFF" opacity="0.92"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_ai_studio_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.50" filter="url(#ic_ai_studio_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_ai_studio_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_ai_studio_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_ai_studio_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_ai_studio_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 2. Mind Pilot — com.oplus.aiassistant
   * ------------------------------------------------------------------------ */
  {
    id: "mind_pilot",
    pkg: "com.oplus.aiassistant",
    name: "Mind Pilot",
    group: "oppo_ai",
    folder: null,
    tintName: "Pearl Iridescent Crystal",
    tintHex: "#38BDF8",
    causticHex: "#A855F7",
    notes: "Matches ColorOS Mind Pilot icon: luminous pearl-white crystal tile framing interlocking translucent ribbon loops in electric sky-blue, mint-emerald, coral-magenta, and warm violet.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_mind_pilot_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_mind_pilot_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.48"/>
      <stop offset="48%" stop-color="#A855F7" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#EC4899" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_mind_pilot_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E293B" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#1E293B" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#1E293B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_mind_pilot_body" x1="10%" y1="8%" x2="90%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="48%" stop-color="#F1F5F9" stop-opacity="0.90"/>
      <stop offset="82%" stop-color="#EEF2FF" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#E0F2FE" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_mind_pilot_bloom" cx="72%" cy="80%" r="64%">
      <stop offset="0%" stop-color="#E0E7FF" stop-opacity="0.54"/>
      <stop offset="52%" stop-color="#FFFFFF" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.12"/>
    </radialGradient>
    <linearGradient id="ic_mind_pilot_loop1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F43F5E"/>
      <stop offset="52%" stop-color="#EC4899"/>
      <stop offset="100%" stop-color="#8B5CF6"/>
    </linearGradient>
    <linearGradient id="ic_mind_pilot_loop2" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FB923C"/>
      <stop offset="50%" stop-color="#10B981"/>
      <stop offset="100%" stop-color="#06B6D4"/>
    </linearGradient>
    <linearGradient id="ic_mind_pilot_loop3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#22D3EE"/>
      <stop offset="50%" stop-color="#3B82F6"/>
      <stop offset="100%" stop-color="#A855F7"/>
    </linearGradient>
    <linearGradient id="ic_mind_pilot_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_mind_pilot_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.54"/>
      <stop offset="36%" stop-color="#38BDF8" stop-opacity="0.46"/>
      <stop offset="72%" stop-color="#C084FC" stop-opacity="0.56"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_mind_pilot_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="34%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="72%" stop-color="#E0E7FF" stop-opacity="0.60"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.95"/>
    </linearGradient>
    <linearGradient id="ic_mind_pilot_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.18"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.66"/>
    </linearGradient>
    <filter id="ic_mind_pilot_gshadow" x="-22%" y="-22%" width="144%" height="144%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_mind_pilot_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_mind_pilot_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_mind_pilot_contact)"/>
  <g clip-path="url(#ic_mind_pilot_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_mind_pilot_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_mind_pilot_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.22"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#94A3B8" stroke-opacity="0.18" stroke-width="5"/>
    <g transform="translate(2.0,3.2)" filter="url(#ic_mind_pilot_gshadow)" opacity="0.26">
      <rect x="34" y="34" width="52" height="52" rx="19" fill="none" stroke="#1E293B" stroke-width="7.8"/>
      <rect x="34" y="34" width="52" height="52" rx="19" transform="rotate(30 60 60)" fill="none" stroke="#1E293B" stroke-width="7.8"/>
      <rect x="34" y="34" width="52" height="52" rx="19" transform="rotate(60 60 60)" fill="none" stroke="#1E293B" stroke-width="7.8"/>
    </g>
    <rect x="34" y="34" width="52" height="52" rx="19" fill="none" stroke="url(#ic_mind_pilot_loop1)" stroke-width="7.8" opacity="0.90"/>
    <rect x="34" y="34" width="52" height="52" rx="19" transform="rotate(30 60 60)" fill="none" stroke="url(#ic_mind_pilot_loop2)" stroke-width="7.8" opacity="0.88"/>
    <rect x="34" y="34" width="52" height="52" rx="19" transform="rotate(60 60 60)" fill="none" stroke="url(#ic_mind_pilot_loop3)" stroke-width="7.8" opacity="0.90"/>
    <path d="M51 34.4 H69 C78 34.4 85.4 41.8 85.4 51" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.52"/>
    <path d="M40 76 C35 71 34 62 34.5 52" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.46"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_mind_pilot_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.58" filter="url(#ic_mind_pilot_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.42" filter="url(#ic_mind_pilot_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_mind_pilot_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_mind_pilot_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_mind_pilot_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 3. Mind Space — com.oplus.aimemory
   * ------------------------------------------------------------------------ */
  {
    id: "mind_space",
    pkg: "com.oplus.aimemory",
    name: "Mind Space",
    group: "oppo_ai",
    folder: null,
    tintName: "Pearl Spectrum Crystal",
    tintHex: "#10B981",
    causticHex: "#38BDF8",
    notes: "Matches ColorOS Mind Space icon: luminous pearl-white crystal tile framing a glowing rainbow-spectrum stylized human head profile outline with an emerald-to-azure 4-point AI sparkle nestled at the forehead.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_mind_space_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_mind_space_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.48"/>
      <stop offset="50%" stop-color="#10B981" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_mind_space_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E293B" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#1E293B" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#1E293B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_mind_space_body" x1="10%" y1="8%" x2="90%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="52%" stop-color="#F8FAFC" stop-opacity="0.90"/>
      <stop offset="84%" stop-color="#ECFDF5" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#E0F2FE" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_mind_space_bloom" cx="76%" cy="78%" r="64%">
      <stop offset="0%" stop-color="#DBEAFE" stop-opacity="0.48"/>
      <stop offset="52%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.10"/>
    </radialGradient>
    <linearGradient id="ic_mind_space_spectrum" x1="15%" y1="80%" x2="88%" y2="18%">
      <stop offset="0%" stop-color="#FACC15"/>
      <stop offset="22%" stop-color="#F43F5E"/>
      <stop offset="46%" stop-color="#FB923C"/>
      <stop offset="68%" stop-color="#22C55E"/>
      <stop offset="86%" stop-color="#06B6D4"/>
      <stop offset="100%" stop-color="#3B82F6"/>
    </linearGradient>
    <linearGradient id="ic_mind_space_chin" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#06B6D4"/>
      <stop offset="48%" stop-color="#3B82F6"/>
      <stop offset="100%" stop-color="#8B5CF6"/>
    </linearGradient>
    <linearGradient id="ic_mind_space_star" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#10B981"/>
      <stop offset="52%" stop-color="#06B6D4"/>
      <stop offset="100%" stop-color="#2563EB"/>
    </linearGradient>
    <linearGradient id="ic_mind_space_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_mind_space_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="36%" stop-color="#34D399" stop-opacity="0.48"/>
      <stop offset="72%" stop-color="#38BDF8" stop-opacity="0.56"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_mind_space_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="34%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="72%" stop-color="#BAE6FD" stop-opacity="0.56"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.95"/>
    </linearGradient>
    <linearGradient id="ic_mind_space_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.18"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.66"/>
    </linearGradient>
    <filter id="ic_mind_space_gshadow" x="-22%" y="-22%" width="144%" height="144%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_mind_space_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_mind_space_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_mind_space_contact)"/>
  <g clip-path="url(#ic_mind_space_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_mind_space_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_mind_space_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.22"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#94A3B8" stroke-opacity="0.18" stroke-width="5"/>
    <g transform="translate(2.0,3.2)" filter="url(#ic_mind_space_gshadow)" opacity="0.24">
      <path d="M51 89 V80 C41 79 34 72 34 62 C34 45 45 32 61 32 C66 32 70 33 73 35" fill="none" stroke="#1E293B" stroke-width="8.4" stroke-linecap="round"/>
      <path d="M84 56 L88.5 64 C90 66.8 88 70 84.5 70 H81 V76 C81 82 76 86 69 86 H65" fill="none" stroke="#1E293B" stroke-width="8.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M77 28 C78 34.5 80.5 37 87 38 C80.5 39 78 41.5 77 48 C76 41.5 73.5 39 67 38 C73.5 37 76 34.5 77 28 Z" fill="#1E293B"/>
    </g>
    <path d="M48 89 V79 C39 77.5 33 70.5 33 60.5 C33 43.5 44.5 31 61 31 C65.5 31 69.5 32 72.5 33.6" fill="none" stroke="url(#ic_mind_space_spectrum)" stroke-width="8.2" stroke-linecap="round"/>
    <path d="M84 54.5 L88.2 63.5 C89.6 66.5 87.6 69.8 84 69.8 H80.5 V75.5 C80.5 81.5 75.8 86 69.2 86 H64.5" fill="none" stroke="url(#ic_mind_space_chin)" stroke-width="8.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M41 44 C47 35.5 57 31.2 66 32" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.54"/>
    <path d="M77 26.5 C78.2 33.2 80.8 35.8 87.5 37 C80.8 38.2 78.2 40.8 77 47.5 C75.8 40.8 73.2 38.2 66.5 37 C73.2 35.8 75.8 33.2 77 26.5 Z" fill="url(#ic_mind_space_star)" stroke="#FFFFFF" stroke-width="0.6"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_mind_space_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.58" filter="url(#ic_mind_space_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.42" filter="url(#ic_mind_space_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_mind_space_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_mind_space_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_mind_space_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 4. OCloud — com.heytap.cloud
   * ------------------------------------------------------------------------ */
  {
    id: "ocloud",
    pkg: "com.heytap.cloud",
    name: "OCloud",
    group: "oppo_ai",
    folder: null,
    tintName: "Pearl Azure Crystal",
    tintHex: "#2563EB",
    causticHex: "#38BDF8",
    notes: "Matches ColorOS OCloud icon: crisp pearl-white thick crystal tile suspending a glossy royal-blue continuous triple-lobed infinity cloud ribbon with clean inner loops.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_ocloud_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_ocloud_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.52"/>
      <stop offset="56%" stop-color="#2563EB" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_ocloud_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#1E3A8A" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_ocloud_body" x1="10%" y1="8%" x2="90%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="50%" stop-color="#F1F5F9" stop-opacity="0.90"/>
      <stop offset="84%" stop-color="#EFF6FF" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#DBEAFE" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_ocloud_bloom" cx="76%" cy="80%" r="64%">
      <stop offset="0%" stop-color="#BFDBFE" stop-opacity="0.56"/>
      <stop offset="52%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0.10"/>
    </radialGradient>
    <linearGradient id="ic_ocloud_blue" x1="14%" y1="12%" x2="88%" y2="88%">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="38%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <linearGradient id="ic_ocloud_blue_deep" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1D4ED8"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>
    <linearGradient id="ic_ocloud_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_ocloud_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.50"/>
      <stop offset="40%" stop-color="#60A5FA" stop-opacity="0.54"/>
      <stop offset="76%" stop-color="#3B82F6" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_ocloud_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="34%" stop-color="#DBEAFE" stop-opacity="0.60"/>
      <stop offset="72%" stop-color="#BFDBFE" stop-opacity="0.56"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.95"/>
    </linearGradient>
    <linearGradient id="ic_ocloud_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#1E40AF" stop-opacity="0.16"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.66"/>
    </linearGradient>
    <filter id="ic_ocloud_gshadow" x="-22%" y="-22%" width="144%" height="144%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_ocloud_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_ocloud_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_ocloud_contact)"/>
  <g clip-path="url(#ic_ocloud_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_ocloud_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_ocloud_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.22"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#93C5FD" stroke-opacity="0.20" stroke-width="5"/>
    <g transform="translate(2.2,3.4)" filter="url(#ic_ocloud_gshadow)" opacity="0.28">
      <circle cx="60" cy="46" r="14.5" fill="none" stroke="#1E3A8A" stroke-width="10.2"/>
      <circle cx="44" cy="69" r="13.5" fill="none" stroke="#1E3A8A" stroke-width="10.2"/>
      <circle cx="76" cy="69" r="13.5" fill="none" stroke="#1E3A8A" stroke-width="10.2"/>
    </g>
    <path d="M51 58 C44 58 34 61 34 70 C34 78.5 41 83 49 83 C58 83 63 72 68 62 C72.5 53 77 45 77 45" fill="none" stroke="url(#ic_ocloud_blue_deep)" stroke-width="10.2" stroke-linecap="round" opacity="0.96"/>
    <circle cx="60" cy="45.5" r="14" fill="none" stroke="url(#ic_ocloud_blue)" stroke-width="10.2"/>
    <path d="M44 56 C36.5 56 30.5 61.8 30.5 69.5 C30.5 77 36.8 83 44.5 83 C52.2 83 56.8 78.5 60 72 C63.2 78.5 67.8 83 75.5 83 C83.2 83 89.5 77 89.5 69.5 C89.5 61.8 83.5 56 76 56" fill="none" stroke="url(#ic_ocloud_blue)" stroke-width="10.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M50 38 C53.5 34.5 60 32.5 66 34.5" fill="none" stroke="#BAE6FD" stroke-width="1.8" stroke-linecap="round" opacity="0.68"/>
    <path d="M32 64 C33 59 38 56.2 44 56.2" fill="none" stroke="#BAE6FD" stroke-width="1.6" stroke-linecap="round" opacity="0.54"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_ocloud_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.58" filter="url(#ic_ocloud_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.42" filter="url(#ic_ocloud_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_ocloud_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_ocloud_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_ocloud_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 5. Music — com.heytap.music
   * ------------------------------------------------------------------------ */
  {
    id: "music_coloros",
    pkg: "com.heytap.music",
    name: "Music",
    group: "oppo_ai",
    folder: null,
    tintName: "Coral-Crimson Crystal",
    tintHex: "#F43F5E",
    causticHex: "#E11D48",
    notes: "Matches ColorOS Music icon: vivid coral-red to deep crimson crystal tile housing a sculpted translucent white single eighth note with soft frosted beveled edges.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_music_coloros_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_music_coloros_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E11D48" stop-opacity="0.62"/>
      <stop offset="56%" stop-color="#FB7185" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#E11D48" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_music_coloros_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#4C0519" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#4C0519" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#4C0519" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_music_coloros_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FF6B6B"/>
      <stop offset="44%" stop-color="#F43F5E"/>
      <stop offset="100%" stop-color="#BE123C"/>
    </linearGradient>
    <radialGradient id="ic_music_coloros_bloom" cx="76%" cy="80%" r="64%">
      <stop offset="0%" stop-color="#FDA4AF" stop-opacity="0.56"/>
      <stop offset="48%" stop-color="#F43F5E" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#881337" stop-opacity="0.22"/>
    </radialGradient>
    <linearGradient id="ic_music_coloros_note" x1="20%" y1="14%" x2="84%" y2="88%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="55%" stop-color="#FFF1F2" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#FECDD3" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_music_coloros_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_music_coloros_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#9F1239" stop-opacity="0.72"/>
      <stop offset="40%" stop-color="#FB7185" stop-opacity="0.58"/>
      <stop offset="76%" stop-color="#FDA4AF" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_music_coloros_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="32%" stop-color="#FECDD3" stop-opacity="0.56"/>
      <stop offset="70%" stop-color="#FDA4AF" stop-opacity="0.54"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_music_coloros_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#881337" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_music_coloros_gshadow" x="-22%" y="-22%" width="144%" height="144%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_music_coloros_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_music_coloros_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_music_coloros_contact)"/>
  <g clip-path="url(#ic_music_coloros_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_music_coloros_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_music_coloros_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#881337" stroke-opacity="0.26" stroke-width="5"/>
    <g transform="translate(2.4,3.8)" filter="url(#ic_music_coloros_gshadow)" opacity="0.34">
      <path d="M58 31 C58 28.8 59.8 27 62 27 C64.2 27 65.8 28 67.4 29.5 C71.6 33.4 76.2 35.8 81 36.8 C83.4 37.3 85 39.4 85 41.8 C85 44.8 82.4 47.2 79.4 46.8 C74.4 46.2 69.8 44.5 66 42 V73.5 C66 82.8 58 90.2 48.2 90.2 C39.8 90.2 33 84.4 33 76.8 C33 69.2 40.4 63.2 49.4 63.2 C52.6 63.2 55.6 63.8 58 65.1 Z" fill="#4C0519"/>
    </g>
    <path d="M58 30.5 C58 28.3 59.8 26.5 62 26.5 C64.2 26.5 65.8 27.5 67.4 29 C71.6 32.9 76.4 35.4 81.2 36.4 C83.6 36.9 85.2 39 85.2 41.4 C85.2 44.4 82.6 46.8 79.6 46.4 C74.6 45.8 69.8 44 66 41.4 V73 C66 82.4 58 89.8 48.2 89.8 C39.8 89.8 33 84 33 76.4 C33 68.8 40.4 62.8 49.4 62.8 C52.6 62.8 55.6 63.4 58 64.7 Z" fill="url(#ic_music_coloros_note)" stroke="#FFFFFF" stroke-width="0.9"/>
    <path d="M36.5 74.5 C37 69 42.5 65.2 49.5 65.2 C52.5 65.2 55.2 65.8 57.5 66.8" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.65"/>
    <path d="M60.2 30.5 V62" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" opacity="0.52"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_music_coloros_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.50" filter="url(#ic_music_coloros_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_music_coloros_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_music_coloros_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_music_coloros_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_music_coloros_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 6. OPPO Store — com.heytap.store
   * ------------------------------------------------------------------------ */
  {
    id: "oppo_store",
    pkg: "com.heytap.store",
    name: "OPPO Store",
    group: "oppo_ai",
    folder: null,
    tintName: "Emerald Bag Crystal",
    tintHex: "#22C55E",
    causticHex: "#16A34A",
    notes: "Matches OPPO Store icon: bright emerald-green thick crystal shopping bag tile with a deeper base band, sculpted glossy white smile handle arc, and crisp geometric lowercase 'oppo' wordmark.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_oppo_store_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_oppo_store_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#16A34A" stop-opacity="0.60"/>
      <stop offset="56%" stop-color="#4ADE80" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#16A34A" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_oppo_store_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#052E16" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#052E16" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#052E16" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_oppo_store_body" x1="12%" y1="6%" x2="88%" y2="96%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="48%" stop-color="#22C55E"/>
      <stop offset="100%" stop-color="#15803D"/>
    </linearGradient>
    <linearGradient id="ic_oppo_store_baseband" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#15803D" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#065F46" stop-opacity="0.72"/>
    </linearGradient>
    <radialGradient id="ic_oppo_store_bloom" cx="76%" cy="74%" r="64%">
      <stop offset="0%" stop-color="#86EFAC" stop-opacity="0.48"/>
      <stop offset="48%" stop-color="#22C55E" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#064E3B" stop-opacity="0.20"/>
    </radialGradient>
    <linearGradient id="ic_oppo_store_glyph" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#DCFCE7"/>
    </linearGradient>
    <linearGradient id="ic_oppo_store_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.56"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_oppo_store_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#15803D" stop-opacity="0.72"/>
      <stop offset="42%" stop-color="#4ADE80" stop-opacity="0.58"/>
      <stop offset="76%" stop-color="#86EFAC" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_oppo_store_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="32%" stop-color="#BBF7D0" stop-opacity="0.56"/>
      <stop offset="70%" stop-color="#86EFAC" stop-opacity="0.52"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_oppo_store_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#065F46" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_oppo_store_gshadow" x="-22%" y="-22%" width="144%" height="144%">
      <feGaussianBlur stdDeviation="2.2"/>
    </filter>
    <filter id="ic_oppo_store_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_oppo_store_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_oppo_store_contact)"/>
  <g clip-path="url(#ic_oppo_store_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_oppo_store_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_oppo_store_bloom)"/>
    <path d="M8 74 H112 V112 H8 Z" fill="url(#ic_oppo_store_baseband)"/>
    <path d="M8 74 H112" stroke="#86EFAC" stroke-opacity="0.30" stroke-width="1.2"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#14532D" stroke-opacity="0.24" stroke-width="5"/>
    <g transform="translate(1.8,3.0)" filter="url(#ic_oppo_store_gshadow)" opacity="0.34">
      <path d="M39 33 C42.5 52, 77.5 52, 81 33" fill="none" stroke="#052E16" stroke-width="7.6" stroke-linecap="round"/>
      <ellipse cx="37" cy="87" rx="5.0" ry="3.8" fill="none" stroke="#052E16" stroke-width="2.6"/>
      <ellipse cx="52.2" cy="87" rx="5.0" ry="3.8" fill="none" stroke="#052E16" stroke-width="2.6"/>
      <line x1="47.2" y1="84.2" x2="47.2" y2="96.2" stroke="#052E16" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse cx="67.4" cy="87" rx="5.0" ry="3.8" fill="none" stroke="#052E16" stroke-width="2.6"/>
      <line x1="62.4" y1="84.2" x2="62.4" y2="96.2" stroke="#052E16" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse cx="82.6" cy="87" rx="5.0" ry="3.8" fill="none" stroke="#052E16" stroke-width="2.6"/>
    </g>
    <circle cx="39" cy="31.5" r="4.8" fill="#065F46" opacity="0.32"/>
    <circle cx="81" cy="31.5" r="4.8" fill="#065F46" opacity="0.32"/>
    <path d="M39 32 C42.5 51, 77.5 51, 81 32" fill="none" stroke="url(#ic_oppo_store_glyph)" stroke-width="7.4" stroke-linecap="round"/>
    <path d="M43 37 C48.5 46, 71.5 46, 77 37" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.62"/>
    <g fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="37" cy="87" rx="5.0" ry="3.8"/>
      <ellipse cx="52.2" cy="87" rx="5.0" ry="3.8"/>
      <line x1="47.2" y1="84.2" x2="47.2" y2="96.2"/>
      <ellipse cx="67.4" cy="87" rx="5.0" ry="3.8"/>
      <line x1="62.4" y1="84.2" x2="62.4" y2="96.2"/>
      <ellipse cx="82.6" cy="87" rx="5.0" ry="3.8"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_oppo_store_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.50" filter="url(#ic_oppo_store_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_oppo_store_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_oppo_store_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_oppo_store_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_oppo_store_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 7. My OPPO — com.oplus.member
   * ------------------------------------------------------------------------ */
  {
    id: "my_oppo",
    pkg: "com.oplus.member",
    name: "My OPPO",
    group: "oppo_ai",
    folder: null,
    tintName: "Golden Amber Crystal",
    tintHex: "#F59E0B",
    causticHex: "#FBBF24",
    notes: "Matches My OPPO membership icon: rich golden-amber crystal tile suspending a plump sculpted white rounded diamond emblem embossed with a crisp amber chevron cutout.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_my_oppo_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_my_oppo_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FBBF24" stop-opacity="0.62"/>
      <stop offset="56%" stop-color="#F59E0B" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#FBBF24" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_my_oppo_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#78350F" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#78350F" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#78350F" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_my_oppo_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="48%" stop-color="#FBBF24"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
    <radialGradient id="ic_my_oppo_bloom" cx="76%" cy="80%" r="64%">
      <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.56"/>
      <stop offset="48%" stop-color="#F59E0B" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#B45309" stop-opacity="0.18"/>
    </radialGradient>
    <linearGradient id="ic_my_oppo_diamond" x1="14%" y1="12%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="64%" stop-color="#FFFBEB"/>
      <stop offset="100%" stop-color="#FDE68A"/>
    </linearGradient>
    <linearGradient id="ic_my_oppo_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_my_oppo_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#B45309" stop-opacity="0.68"/>
      <stop offset="42%" stop-color="#FBBF24" stop-opacity="0.56"/>
      <stop offset="76%" stop-color="#FEF08A" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_my_oppo_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="32%" stop-color="#FEF08A" stop-opacity="0.58"/>
      <stop offset="70%" stop-color="#FDE68A" stop-opacity="0.54"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_my_oppo_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#92400E" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.64"/>
    </linearGradient>
    <filter id="ic_my_oppo_gshadow" x="-22%" y="-22%" width="144%" height="144%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_my_oppo_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_my_oppo_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_my_oppo_contact)"/>
  <g clip-path="url(#ic_my_oppo_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_my_oppo_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_my_oppo_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.12"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#B45309" stroke-opacity="0.22" stroke-width="5"/>
    <g transform="translate(2.2,3.6)" filter="url(#ic_my_oppo_gshadow)" opacity="0.30">
      <rect x="33" y="33" width="54" height="54" rx="14" transform="rotate(45 60 60)" fill="#78350F"/>
    </g>
    <rect x="33.5" y="33.5" width="53" height="53" rx="14" transform="rotate(45 60 60)" fill="url(#ic_my_oppo_diamond)" stroke="#FFFFFF" stroke-width="0.9"/>
    <path d="M47 55.5 L60 68.5 L73 55.5" fill="none" stroke="#F59E0B" stroke-width="7.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M48 55 L60 67 L72 55" fill="none" stroke="#D97706" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.45"/>
    <path d="M44 37.5 L56 26 C58.2 23.8 61.8 23.8 64 26 L76 37.5" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.72"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_my_oppo_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.52" filter="url(#ic_my_oppo_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.36" filter="url(#ic_my_oppo_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_my_oppo_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_my_oppo_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_my_oppo_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 8. Theme Store — com.oplus.themestore
   * ------------------------------------------------------------------------ */
  {
    id: "theme_store",
    pkg: "com.oplus.themestore",
    name: "Theme Store",
    group: "oppo_ai",
    folder: null,
    tintName: "Blue-Violet-Gold Prism",
    tintHex: "#6366F1",
    causticHex: "#F59E0B",
    notes: "Matches ColorOS Theme Store icon: luminous blue-violet-gold optical prism crystal tile refracting a crisp glossy sculpted white 4-point star emblem.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_theme_store_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_theme_store_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.56"/>
      <stop offset="50%" stop-color="#8B5CF6" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_theme_store_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E1B4B" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#1E1B4B" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#1E1B4B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_theme_store_body" x1="8%" y1="8%" x2="92%" y2="92%">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="36%" stop-color="#6366F1"/>
      <stop offset="68%" stop-color="#A855F7"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <radialGradient id="ic_theme_store_bloom" cx="82%" cy="84%" r="62%">
      <stop offset="0%" stop-color="#FDE047" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#EC4899" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#312E81" stop-opacity="0.14"/>
    </radialGradient>
    <radialGradient id="ic_theme_store_cool" cx="18%" cy="18%" r="54%">
      <stop offset="0%" stop-color="#7DD3FC" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#6366F1" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_theme_store_star" x1="18%" y1="12%" x2="86%" y2="88%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="68%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#FEF3C7"/>
    </linearGradient>
    <linearGradient id="ic_theme_store_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.60"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_theme_store_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#0284C7" stop-opacity="0.70"/>
      <stop offset="42%" stop-color="#A78BFA" stop-opacity="0.58"/>
      <stop offset="76%" stop-color="#FBBF24" stop-opacity="0.76"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_theme_store_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="32%" stop-color="#BAE6FD" stop-opacity="0.56"/>
      <stop offset="70%" stop-color="#FDE68A" stop-opacity="0.56"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_theme_store_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#312E81" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.64"/>
    </linearGradient>
    <filter id="ic_theme_store_gshadow" x="-22%" y="-22%" width="144%" height="144%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_theme_store_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_theme_store_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_theme_store_contact)"/>
  <g clip-path="url(#ic_theme_store_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_theme_store_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_theme_store_bloom)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_theme_store_cool)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.12"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#4338CA" stroke-opacity="0.24" stroke-width="5"/>
    <g transform="translate(2.2,3.6)" filter="url(#ic_theme_store_gshadow)" opacity="0.34">
      <path d="M60 25 C63.5 45.5, 74.5 56.5, 95 60 C74.5 63.5, 63.5 74.5, 60 95 C56.5 74.5, 45.5 63.5, 25 60 C45.5 56.5, 56.5 45.5, 60 25 Z" fill="#1E1B4B"/>
    </g>
    <path d="M60 25 C63.5 45.5, 74.5 56.5, 95 60 C74.5 63.5, 63.5 74.5, 60 95 C56.5 74.5, 45.5 63.5, 25 60 C45.5 56.5, 56.5 45.5, 60 25 Z" fill="url(#ic_theme_store_star)" stroke="#FFFFFF" stroke-width="0.9"/>
    <path d="M60 25 L60 60 L25 60 C45.5 56.5, 56.5 45.5, 60 25 Z" fill="#FFFFFF" opacity="0.45"/>
    <path d="M60 60 L95 60 C74.5 63.5, 63.5 74.5, 60 95 Z" fill="#FDE68A" opacity="0.28"/>
    <circle cx="84" cy="34" r="3.4" fill="#FFFFFF" opacity="0.88"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_theme_store_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.52" filter="url(#ic_theme_store_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.36" filter="url(#ic_theme_store_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_theme_store_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_theme_store_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_theme_store_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 9. Tips — com.oplus.tips
   * ------------------------------------------------------------------------ */
  {
    id: "tips_coloros",
    pkg: "com.oplus.tips",
    name: "Tips",
    group: "oppo_ai",
    folder: null,
    tintName: "Warm Amber Guide Crystal",
    tintHex: "#F59E0B",
    causticHex: "#EA580C",
    notes: "Matches ColorOS Tips icon: sunlit warm golden-amber crystal tile containing a sculpted glossy white layered guide card with amber content bars and a luminous corner tip sparkle.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_tips_coloros_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_tips_coloros_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#EA580C" stop-opacity="0.58"/>
      <stop offset="56%" stop-color="#FBBF24" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#EA580C" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_tips_coloros_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#7C2D12" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#7C2D12" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#7C2D12" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_tips_coloros_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="46%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#EA580C"/>
    </linearGradient>
    <radialGradient id="ic_tips_coloros_bloom" cx="76%" cy="80%" r="64%">
      <stop offset="0%" stop-color="#FED7AA" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#F59E0B" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#9A3412" stop-opacity="0.20"/>
    </radialGradient>
    <linearGradient id="ic_tips_coloros_card" x1="16%" y1="12%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="68%" stop-color="#FFFBEB"/>
      <stop offset="100%" stop-color="#FDE68A"/>
    </linearGradient>
    <linearGradient id="ic_tips_coloros_card_back" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FEF3C7" stop-opacity="0.80"/>
      <stop offset="100%" stop-color="#FCD34D" stop-opacity="0.62"/>
    </linearGradient>
    <linearGradient id="ic_tips_coloros_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_tips_coloros_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#C2410C" stop-opacity="0.68"/>
      <stop offset="42%" stop-color="#FBBF24" stop-opacity="0.56"/>
      <stop offset="76%" stop-color="#FEF08A" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_tips_coloros_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="32%" stop-color="#FEF08A" stop-opacity="0.56"/>
      <stop offset="70%" stop-color="#FDBA74" stop-opacity="0.56"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_tips_coloros_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#9A3412" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.64"/>
    </linearGradient>
    <filter id="ic_tips_coloros_gshadow" x="-22%" y="-22%" width="144%" height="144%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_tips_coloros_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_tips_coloros_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_tips_coloros_contact)"/>
  <g clip-path="url(#ic_tips_coloros_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_tips_coloros_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_tips_coloros_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.12"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#B45309" stroke-opacity="0.22" stroke-width="5"/>
    <g transform="translate(2.2,3.4)" filter="url(#ic_tips_coloros_gshadow)" opacity="0.30">
      <rect x="33" y="29" width="54" height="62" rx="12" transform="rotate(-5 60 60)" fill="#7C2D12"/>
    </g>
    <rect x="37" y="27" width="48" height="58" rx="11" transform="rotate(8 61 56)" fill="url(#ic_tips_coloros_card_back)"/>
    <rect x="33" y="30" width="52" height="60" rx="12" fill="url(#ic_tips_coloros_card)" stroke="#FFFFFF" stroke-width="0.9"/>
    <path d="M44 48 H74" stroke="#F59E0B" stroke-width="5.2" stroke-linecap="round"/>
    <path d="M44 61 H68" stroke="#FBBF24" stroke-width="5.2" stroke-linecap="round"/>
    <path d="M44 74 H58" stroke="#F59E0B" stroke-width="5.2" stroke-linecap="round" opacity="0.72"/>
    <circle cx="72" cy="74" r="3.4" fill="#EA580C"/>
    <path d="M84 22 C84.8 26.2, 86.8 28.2, 91 29 C86.8 29.8, 84.8 31.8, 84 36 C83.2 31.8, 81.2 29.8, 77 29 C81.2 28.2, 83.2 26.2, 84 22 Z" fill="#FFFFFF" opacity="0.95"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_tips_coloros_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.52" filter="url(#ic_tips_coloros_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.36" filter="url(#ic_tips_coloros_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_tips_coloros_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_tips_coloros_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_tips_coloros_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 10. IR Remote — com.oplus.consumerIRApp
   * ------------------------------------------------------------------------ */
  {
    id: "ir_remote",
    pkg: "com.oplus.consumerIRApp",
    name: "IR Remote",
    group: "oppo_ai",
    folder: null,
    tintName: "Deep Slate-Indigo Crystal",
    tintHex: "#312E81",
    causticHex: "#6366F1",
    notes: "Matches ColorOS IR Remote icon: deep slate-indigo optical glass tile framing a frosted white remote top rising from the base edge with a crimson IR LED emitter dot and two crisp arched signal waves above.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_ir_remote_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_ir_remote_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#6366F1" stop-opacity="0.48"/>
      <stop offset="56%" stop-color="#312E81" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#6366F1" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_ir_remote_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.42"/>
      <stop offset="70%" stop-color="#020617" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_ir_remote_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#3730A3"/>
      <stop offset="40%" stop-color="#272A47"/>
      <stop offset="100%" stop-color="#131526"/>
    </linearGradient>
    <radialGradient id="ic_ir_remote_bloom" cx="50%" cy="34%" r="58%">
      <stop offset="0%" stop-color="#6366F1" stop-opacity="0.34"/>
      <stop offset="54%" stop-color="#312E81" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0.24"/>
    </radialGradient>
    <linearGradient id="ic_ir_remote_remote" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="56%" stop-color="#E2E8F0"/>
      <stop offset="100%" stop-color="#CBD5E1"/>
    </linearGradient>
    <linearGradient id="ic_ir_remote_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.44"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_ir_remote_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#4338CA" stop-opacity="0.62"/>
      <stop offset="46%" stop-color="#818CF8" stop-opacity="0.42"/>
      <stop offset="78%" stop-color="#CBD5E1" stop-opacity="0.52"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.80"/>
    </linearGradient>
    <linearGradient id="ic_ir_remote_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="32%" stop-color="#A5B4FC" stop-opacity="0.40"/>
      <stop offset="70%" stop-color="#64748B" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.68"/>
    </linearGradient>
    <linearGradient id="ic_ir_remote_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.36"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.42"/>
    </linearGradient>
    <filter id="ic_ir_remote_gshadow" x="-22%" y="-22%" width="144%" height="144%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_ir_remote_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_ir_remote_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_ir_remote_contact)"/>
  <g clip-path="url(#ic_ir_remote_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_ir_remote_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_ir_remote_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.06"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#1E1B4B" stroke-opacity="0.32" stroke-width="5"/>
    <g transform="translate(2.0,3.2)" filter="url(#ic_ir_remote_gshadow)" opacity="0.42">
      <path d="M35 37 C48.5 24, 71.5 24, 85 37" fill="none" stroke="#020617" stroke-width="6.2" stroke-linecap="round"/>
      <path d="M44.5 47 C53 38.5, 67 38.5, 75.5 47" fill="none" stroke="#020617" stroke-width="6.2" stroke-linecap="round"/>
      <rect x="40" y="59" width="40" height="58" rx="9" fill="#020617"/>
    </g>
    <path d="M35 36.5 C48.5 23.5, 71.5 23.5, 85 36.5" fill="none" stroke="#FFFFFF" stroke-width="5.8" stroke-linecap="round"/>
    <path d="M44.5 46.5 C53 38, 67 38, 75.5 46.5" fill="none" stroke="#E0E7FF" stroke-width="5.8" stroke-linecap="round"/>
    <rect x="40" y="58.5" width="40" height="58" rx="9" fill="url(#ic_ir_remote_remote)" stroke="#FFFFFF" stroke-width="0.8"/>
    <rect x="42" y="60.5" width="36" height="2" rx="1" fill="#FFFFFF" opacity="0.82"/>
    <circle cx="52.5" cy="72" r="3.6" fill="#EF4444"/>
    <circle cx="51.6" cy="71" r="1.1" fill="#FCA5A5" opacity="0.9"/>
    <circle cx="60" cy="89" r="3.4" fill="#94A3B8" opacity="0.42"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_ir_remote_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.44" filter="url(#ic_ir_remote_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_ir_remote_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_ir_remote_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_ir_remote_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_ir_remote_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 11. Zen Space — com.oneplus.brickmode
   * ------------------------------------------------------------------------ */
  {
    id: "zen_space",
    pkg: "com.oneplus.brickmode",
    name: "Zen Space",
    group: "oppo_ai",
    folder: null,
    tintName: "Sky-Cyan Calm Crystal",
    tintHex: "#0EA5E9",
    causticHex: "#22D3EE",
    notes: "Matches Zen Space icon: vibrant tranquil sky-cyan crystal tile suspending a clean sculpted glossy white circular ring enclosing a centered geometric 'Z' emblem.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_zen_space_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_zen_space_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#22D3EE" stop-opacity="0.60"/>
      <stop offset="56%" stop-color="#0EA5E9" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#22D3EE" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_zen_space_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#0C4A6E" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#0C4A6E" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_zen_space_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#67E8F9"/>
      <stop offset="46%" stop-color="#22D3EE"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>
    <radialGradient id="ic_zen_space_bloom" cx="76%" cy="80%" r="64%">
      <stop offset="0%" stop-color="#BAE6FD" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#0EA5E9" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#075985" stop-opacity="0.20"/>
    </radialGradient>
    <linearGradient id="ic_zen_space_glyph" x1="18%" y1="12%" x2="84%" y2="88%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="68%" stop-color="#F0F9FF"/>
      <stop offset="100%" stop-color="#CCFBF1"/>
    </linearGradient>
    <linearGradient id="ic_zen_space_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_zen_space_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#0369A1" stop-opacity="0.68"/>
      <stop offset="42%" stop-color="#22D3EE" stop-opacity="0.58"/>
      <stop offset="76%" stop-color="#A5F3FC" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_zen_space_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="32%" stop-color="#CFFAFE" stop-opacity="0.58"/>
      <stop offset="70%" stop-color="#7DD3FC" stop-opacity="0.54"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_zen_space_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.64"/>
    </linearGradient>
    <filter id="ic_zen_space_gshadow" x="-22%" y="-22%" width="144%" height="144%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_zen_space_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_zen_space_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_zen_space_contact)"/>
  <g clip-path="url(#ic_zen_space_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_zen_space_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_zen_space_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.12"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0369A1" stroke-opacity="0.22" stroke-width="5"/>
    <g transform="translate(2.2,3.5)" filter="url(#ic_zen_space_gshadow)" opacity="0.30">
      <circle cx="60" cy="60" r="28" fill="none" stroke="#0C4A6E" stroke-width="6.8"/>
      <path d="M50 49.5 H70 L50 70.5 H70" fill="none" stroke="#0C4A6E" stroke-width="6.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <circle cx="60" cy="60" r="28" fill="none" stroke="url(#ic_zen_space_glyph)" stroke-width="6.6"/>
    <path d="M50 49.5 H70 L50 70.5 H70" fill="none" stroke="url(#ic_zen_space_glyph)" stroke-width="6.0" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M40 41 C45 34.5, 53 31.8, 61 32" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.68"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_zen_space_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.52" filter="url(#ic_zen_space_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.36" filter="url(#ic_zen_space_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_zen_space_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_zen_space_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_zen_space_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 12. ORoaming — com.redteamobile.roaming
   * ------------------------------------------------------------------------ */
  {
    id: "oroaming",
    pkg: "com.redteamobile.roaming",
    name: "ORoaming",
    group: "oppo_ai",
    folder: null,
    tintName: "Azure Globe Crystal",
    tintHex: "#2563EB",
    causticHex: "#38BDF8",
    notes: "Matches ColorOS ORoaming icon: bright azure-blue crystal tile housing a soft translucent globe ring, sweeping white orbital trail, and sculpted white jet plane soaring diagonally up-right.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_oroaming_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_oroaming_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.60"/>
      <stop offset="56%" stop-color="#2563EB" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_oroaming_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#1E3A8A" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_oroaming_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="46%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <radialGradient id="ic_oroaming_globe" cx="50%" cy="46%" r="50%">
      <stop offset="0%" stop-color="#E0F2FE" stop-opacity="0.56"/>
      <stop offset="68%" stop-color="#7DD3FC" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_oroaming_plane" x1="16%" y1="16%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="68%" stop-color="#EFF6FF"/>
      <stop offset="100%" stop-color="#BFDBFE"/>
    </linearGradient>
    <linearGradient id="ic_oroaming_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_oroaming_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#1E40AF" stop-opacity="0.72"/>
      <stop offset="42%" stop-color="#60A5FA" stop-opacity="0.58"/>
      <stop offset="76%" stop-color="#BAE6FD" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_oroaming_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="32%" stop-color="#BFDBFE" stop-opacity="0.58"/>
      <stop offset="70%" stop-color="#7DD3FC" stop-opacity="0.54"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_oroaming_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.64"/>
    </linearGradient>
    <filter id="ic_oroaming_gshadow" x="-22%" y="-22%" width="144%" height="144%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_oroaming_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_oroaming_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_oroaming_contact)"/>
  <g clip-path="url(#ic_oroaming_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_oroaming_body)"/>
    <circle cx="60" cy="60" r="35" fill="url(#ic_oroaming_globe)"/>
    <circle cx="60" cy="60" r="35" fill="none" stroke="#FFFFFF" stroke-opacity="0.32" stroke-width="1.6"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#1E40AF" stroke-opacity="0.24" stroke-width="5"/>
    <path d="M27 77 C40 60, 56 46, 86 35" fill="none" stroke="#FFFFFF" stroke-width="4.4" stroke-linecap="round" opacity="0.54"/>
    <g transform="translate(2.2,3.4)" filter="url(#ic_oroaming_gshadow)" opacity="0.34">
      <path d="M84 35 L58 79 L52 63 L36 58 Z" fill="#1E3A8A"/>
      <path d="M78 39 L40 46 L52 54 Z" fill="#1E3A8A"/>
    </g>
    <path d="M84.5 34.5 C86 33.8, 87.2 35, 86.5 36.5 L61 81 C60.2 82.4, 58.2 82.2, 57.6 80.7 L51.5 64 L35 58 C33.5 57.4, 33.3 55.4, 34.7 54.6 Z" fill="url(#ic_oroaming_plane)" stroke="#FFFFFF" stroke-width="0.7"/>
    <path d="M84.5 34.5 L51.5 64 L58.8 81.2 Z" fill="#DBEAFE" opacity="0.55"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_oroaming_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.52" filter="url(#ic_oroaming_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.36" filter="url(#ic_oroaming_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_oroaming_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_oroaming_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_oroaming_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 13. Documents — andes.oplus.documentsreader
   * ------------------------------------------------------------------------ */
  {
    id: "documents_oplus",
    pkg: "andes.oplus.documentsreader",
    name: "Documents",
    group: "oppo_ai",
    folder: null,
    tintName: "Pearl Royal-Blue Crystal",
    tintHex: "#2563EB",
    causticHex: "#38BDF8",
    notes: "Matches OPlus Documents icon: crisp pearl-white crystal tile framing three layered royal-to-sky blue fanned document pages pivoting forward from left to right with translucent depth.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_documents_oplus_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_documents_oplus_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.50"/>
      <stop offset="56%" stop-color="#2563EB" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_documents_oplus_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#1E3A8A" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_documents_oplus_body" x1="10%" y1="8%" x2="90%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="50%" stop-color="#F1F5F9" stop-opacity="0.90"/>
      <stop offset="84%" stop-color="#EFF6FF" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#DBEAFE" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_documents_oplus_bloom" cx="76%" cy="80%" r="64%">
      <stop offset="0%" stop-color="#BFDBFE" stop-opacity="0.54"/>
      <stop offset="52%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0.10"/>
    </radialGradient>
    <linearGradient id="ic_documents_oplus_p1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="100%" stop-color="#1E3A8A"/>
    </linearGradient>
    <linearGradient id="ic_documents_oplus_p2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <linearGradient id="ic_documents_oplus_p3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#0284C7" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_documents_oplus_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_documents_oplus_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.50"/>
      <stop offset="40%" stop-color="#60A5FA" stop-opacity="0.54"/>
      <stop offset="76%" stop-color="#3B82F6" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_documents_oplus_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="34%" stop-color="#DBEAFE" stop-opacity="0.60"/>
      <stop offset="72%" stop-color="#BFDBFE" stop-opacity="0.56"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.95"/>
    </linearGradient>
    <linearGradient id="ic_documents_oplus_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#1E40AF" stop-opacity="0.16"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.66"/>
    </linearGradient>
    <filter id="ic_documents_oplus_gshadow" x="-22%" y="-22%" width="144%" height="144%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_documents_oplus_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_documents_oplus_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_documents_oplus_contact)"/>
  <g clip-path="url(#ic_documents_oplus_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_documents_oplus_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_documents_oplus_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.22"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#93C5FD" stroke-opacity="0.20" stroke-width="5"/>
    <g transform="translate(2.2,3.4)" filter="url(#ic_documents_oplus_gshadow)" opacity="0.28">
      <rect x="28" y="34" width="38" height="54" rx="6" fill="#1E3A8A"/>
      <path d="M46 28 L76 34 C79 34.6 81 37.2 81 40 V82 C81 84.8 79 87.2 76 87.8 L46 93 Z" fill="#1E3A8A"/>
      <path d="M62 31 L88 38 C90.6 38.7 92.2 41 92.2 43.7 V78.3 C92.2 81 90.6 83.3 88 84 L62 90 Z" fill="#1E3A8A"/>
    </g>
    <rect x="28" y="33" width="36" height="54" rx="6" fill="url(#ic_documents_oplus_p1)"/>
    <path d="M44 27 L73 33 C76 33.6 78 36 78 39 V81 C78 84 76 86.4 73 87 L44 93 C41.6 93.4 39.5 91.6 39.5 89.2 V30.8 C39.5 28.4 41.6 26.6 44 27 Z" fill="url(#ic_documents_oplus_p2)" stroke="#93C5FD" stroke-opacity="0.40" stroke-width="0.8"/>
    <path d="M58 31.5 L87 37.8 C89.6 38.4 91.5 40.8 91.5 43.5 V76.5 C91.5 79.2 89.6 81.6 87 82.2 L58 88.5 C55.6 89 53.5 87.2 53.5 84.8 V35.2 C53.5 32.8 55.6 31 58 31.5 Z" fill="url(#ic_documents_oplus_p3)" stroke="#E0F2FE" stroke-opacity="0.65" stroke-width="0.8"/>
    <path d="M56 35.5 V84.5" fill="none" stroke="#E0F2FE" stroke-width="1.3" stroke-linecap="round" opacity="0.58"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_documents_oplus_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.58" filter="url(#ic_documents_oplus_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.42" filter="url(#ic_documents_oplus_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_documents_oplus_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_documents_oplus_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_documents_oplus_outerRim)" stroke-width="1.7"/>
</svg>`
  }
];
