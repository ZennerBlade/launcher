/* ============================================================================
 * Obsidian Launcher — Theme #1: Encased Thick Glass
 * Home Page 0 Icon Pack (14 Hand-Crafted Physical Optical Glass SVGs)
 *
 * Schema per entry:
 *   { id, name, group, tintName, tintHex, causticHex, notes, svg }
 *
 * Groups: "social" (4), "on_the_move" (3), "quick" (2), "dock" (5)
 * All SVG <defs> IDs are uniquely prefixed with ic_<id>_.
 * ============================================================================ */

window.THICK_GLASS_P0_ICONS = [
  /* --------------------------------------------------------------------------
   * 1. WhatsApp — Group: social
   * ------------------------------------------------------------------------ */
  {
    id: "whatsapp",
    name: "WhatsApp",
    group: "social",
    tintName: "Mint-Emerald",
    tintHex: "#34D399",
    causticHex: "#22C55E",
    notes: "Mint-emerald thick molded crystal block with deep forest outer refraction, sculptural porcelain-white speech bubble ring + tilted handset floating inside, emerald floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_whatsapp_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_whatsapp_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#22C55E" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#34D399" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#22C55E" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_whatsapp_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#052E16" stop-opacity="0.30"/>
      <stop offset="70%" stop-color="#052E16" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#052E16" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_whatsapp_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#10B981" stop-opacity="0.90"/>
      <stop offset="36%" stop-color="#34D399" stop-opacity="0.82"/>
      <stop offset="72%" stop-color="#6EE7B7" stop-opacity="0.84"/>
      <stop offset="100%" stop-color="#22C55E" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_whatsapp_bloom" cx="78%" cy="84%" r="62%">
      <stop offset="0%" stop-color="#A7F3D0" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#34D399" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#047857" stop-opacity="0.12"/>
    </radialGradient>
    <linearGradient id="ic_whatsapp_rear" x1="15%" y1="15%" x2="85%" y2="85%">
      <stop offset="0%" stop-color="#ECFDF5" stop-opacity="0.24"/>
      <stop offset="55%" stop-color="#D1FAE5" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#065F46" stop-opacity="0.16"/>
    </linearGradient>
    <linearGradient id="ic_whatsapp_glyph" x1="18%" y1="12%" x2="84%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="58%" stop-color="#F2FDF7"/>
      <stop offset="100%" stop-color="#D1FAE5"/>
    </linearGradient>
    <linearGradient id="ic_whatsapp_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_whatsapp_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#064E3B" stop-opacity="0.72"/>
      <stop offset="32%" stop-color="#059669" stop-opacity="0.52"/>
      <stop offset="68%" stop-color="#6EE7B7" stop-opacity="0.66"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_whatsapp_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="28%" stop-color="#A7F3D0" stop-opacity="0.52"/>
      <stop offset="65%" stop-color="#34D399" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_whatsapp_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#064E3B" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_whatsapp_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
      <filter id="ic_whatsapp_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_whatsapp_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_whatsapp_contact)"/>
  <g clip-path="url(#ic_whatsapp_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_whatsapp_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_whatsapp_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="url(#ic_whatsapp_rear)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#059669" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.4,4.2)" filter="url(#ic_whatsapp_gshadow)" opacity="0.42">
      <path d="M60.5 29 C43.4 29 29.6 42.6 29.6 59.4 C29.6 65.1 31.2 70.4 34 75 L30.2 89.2 L44.9 85.4 C49.5 87.9 54.8 89.4 60.5 89.4 C77.6 89.4 91.4 75.8 91.4 59.4 C91.4 42.6 77.6 29 60.5 29 Z M60.5 82.4 C55.6 82.4 51 81 47.1 78.6 L46.1 78 L37.8 80.1 L40 72.1 L39.3 71 C36.7 67 35.3 62.3 35.3 59.4 C35.3 45.7 46.6 34.6 60.5 34.6 C74.4 34.6 85.7 45.7 85.7 59.4 C85.7 72.1 74.4 82.4 60.5 82.4 Z" fill="#052E16"/>
      <path d="M74.4 66.2 C73.7 65.8 70.1 64 69.4 63.8 C68.7 63.5 68.2 63.4 67.7 64.1 C67.2 64.8 65.8 66.5 65.4 67 C65 67.5 64.5 67.6 63.8 67.2 C63.1 66.8 60.7 66.1 57.9 63.6 C55.7 61.6 54.2 59.2 53.8 58.5 C53.4 57.8 53.8 57.4 54.1 57 C54.5 56.6 54.9 56.1 55.3 55.6 C55.7 55.1 55.8 54.8 56.1 54.2 C56.4 53.6 56.2 53.1 56 52.7 C55.8 52.3 54.3 48.6 53.7 47.1 C53.1 45.6 52.5 45.8 52 45.8 L50.6 45.8 C50 45.8 49.1 46 48.4 46.8 C47.7 47.6 45.6 49.5 45.6 53.3 C45.6 57.1 48.4 60.8 48.8 61.3 C49.2 61.8 54.3 69.8 62.2 73.1 C67.7 75.5 69.6 75.4 71.1 75.2 C72.8 74.9 76.2 73.1 76.9 71 C77.6 69 77.6 67.3 77.4 66.9 C77.2 66.5 75.1 66.6 74.4 66.2 Z" fill="#052E16"/>
    </g>
    <path d="M60.5 29 C43.4 29 29.6 42.6 29.6 59.4 C29.6 65.1 31.2 70.4 34 75 L30.2 89.2 L44.9 85.4 C49.5 87.9 54.8 89.4 60.5 89.4 C77.6 89.4 91.4 75.8 91.4 59.4 C91.4 42.6 77.6 29 60.5 29 Z M60.5 82.4 C55.6 82.4 51 81 47.1 78.6 L46.1 78 L37.8 80.1 L40 72.1 L39.3 71 C36.7 67 35.3 62.3 35.3 59.4 C35.3 45.7 46.6 34.6 60.5 34.6 C74.4 34.6 85.7 45.7 85.7 59.4 C85.7 72.1 74.4 82.4 60.5 82.4 Z" fill="url(#ic_whatsapp_glyph)" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.88"/>
    <path d="M74.4 66.2 C73.7 65.8 70.1 64 69.4 63.8 C68.7 63.5 68.2 63.4 67.7 64.1 C67.2 64.8 65.8 66.5 65.4 67 C65 67.5 64.5 67.6 63.8 67.2 C63.1 66.8 60.7 66.1 57.9 63.6 C55.7 61.6 54.2 59.2 53.8 58.5 C53.4 57.8 53.8 57.4 54.1 57 C54.5 56.6 54.9 56.1 55.3 55.6 C55.7 55.1 55.8 54.8 56.1 54.2 C56.4 53.6 56.2 53.1 56 52.7 C55.8 52.3 54.3 48.6 53.7 47.1 C53.1 45.6 52.5 45.8 52 45.8 L50.6 45.8 C50 45.8 49.1 46 48.4 46.8 C47.7 47.6 45.6 49.5 45.6 53.3 C45.6 57.1 48.4 60.8 48.8 61.3 C49.2 61.8 54.3 69.8 62.2 73.1 C67.7 75.5 69.6 75.4 71.1 75.2 C72.8 74.9 76.2 73.1 76.9 71 C77.6 69 77.6 67.3 77.4 66.9 C77.2 66.5 75.1 66.6 74.4 66.2 Z" fill="url(#ic_whatsapp_glyph)" stroke="#FFFFFF" stroke-width="0.85" stroke-opacity="0.92"/>
    <path d="M35.5 55 C36.5 42 47 32.5 60.5 32.2" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.88"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_whatsapp_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_whatsapp_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_whatsapp_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_whatsapp_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_whatsapp_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_whatsapp_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 2. Instagram — Group: social
   * ------------------------------------------------------------------------ */
  {
    id: "instagram",
    name: "Instagram",
    group: "social",
    tintName: "Sunset Rose-Peach-Violet",
    tintHex: "#F472B6",
    causticHex: "#F472B6",
    notes: "Tri-band sunset glass prism blending royal violet, magenta-rose, and warm peach-gold; glossy sculpted 3D rounded camera contour, suspended crystal lens with twin speculars, and pearl flash dot.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_instagram_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_instagram_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F472B6" stop-opacity="0.62"/>
      <stop offset="52%" stop-color="#FB923C" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#A855F7" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_instagram_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B0764" stop-opacity="0.30"/>
      <stop offset="70%" stop-color="#500724" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#3B0764" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_instagram_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#9333EA" stop-opacity="0.90"/>
      <stop offset="46%" stop-color="#EC4899" stop-opacity="0.84"/>
      <stop offset="82%" stop-color="#FB7185" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#FB923C" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_instagram_peach" cx="22%" cy="88%" r="64%">
      <stop offset="0%" stop-color="#FDE047" stop-opacity="0.72"/>
      <stop offset="45%" stop-color="#FB923C" stop-opacity="0.40"/>
      <stop offset="100%" stop-color="#EC4899" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_instagram_lensWell" cx="42%" cy="38%" r="60%">
      <stop offset="0%" stop-color="#C084FC" stop-opacity="0.58"/>
      <stop offset="48%" stop-color="#701A75" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#2E1065" stop-opacity="0.90"/>
    </radialGradient>
    <linearGradient id="ic_instagram_glyph" x1="16%" y1="12%" x2="84%" y2="88%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#FFF1F7"/>
      <stop offset="100%" stop-color="#FBCFE8"/>
    </linearGradient>
    <linearGradient id="ic_instagram_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_instagram_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#4C1D95" stop-opacity="0.76"/>
      <stop offset="36%" stop-color="#BE185D" stop-opacity="0.54"/>
      <stop offset="74%" stop-color="#FDBA74" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_instagram_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="30%" stop-color="#F5D0FE" stop-opacity="0.56"/>
      <stop offset="68%" stop-color="#FDBA74" stop-opacity="0.52"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_instagram_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#3B0764" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_instagram_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
      <filter id="ic_instagram_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_instagram_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_instagram_contact)"/>
  <g clip-path="url(#ic_instagram_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_instagram_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_instagram_peach)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#DB2777" stroke-opacity="0.26" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_instagram_gshadow)" opacity="0.44">
      <rect x="33" y="33" width="54" height="54" rx="16" fill="none" stroke="#3B0764" stroke-width="6.4"/>
      <circle cx="60" cy="60" r="14.5" fill="#3B0764"/>
      <circle cx="75.2" cy="44.8" r="3.9" fill="#3B0764"/>
    </g>
    <rect x="33" y="33" width="54" height="54" rx="16" fill="#FFFFFF" fill-opacity="0.14" stroke="url(#ic_instagram_glyph)" stroke-width="6.2"/>
    <rect x="31.5" y="31.5" width="57" height="57" rx="17.5" fill="none" stroke="#FFFFFF" stroke-width="1.1" stroke-opacity="0.72"/>
    <circle cx="60" cy="60" r="14.6" fill="url(#ic_instagram_lensWell)" stroke="url(#ic_instagram_glyph)" stroke-width="5.2"/>
    <circle cx="60" cy="60" r="9.4" fill="none" stroke="#F5D0FE" stroke-width="1" stroke-opacity="0.42"/>
    <ellipse cx="56.2" cy="55.8" rx="3.8" ry="2.5" transform="rotate(-32 56.2 55.8)" fill="#FFFFFF" opacity="0.86"/>
    <circle cx="64.6" cy="64.6" r="1.5" fill="#FDE68A" opacity="0.78"/>
    <circle cx="75.2" cy="44.8" r="3.8" fill="url(#ic_instagram_glyph)"/>
    <circle cx="74.2" cy="43.8" r="1.3" fill="#FFFFFF"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_instagram_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_instagram_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_instagram_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_instagram_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_instagram_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_instagram_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 3. YouTube — Group: social
   * ------------------------------------------------------------------------ */
  {
    id: "youtube",
    name: "YouTube",
    group: "social",
    tintName: "Ruby-Coral",
    tintHex: "#EF4444",
    causticHex: "#EF4444",
    notes: "Ruby-coral translucent crystal block with frosted-white sculpted rounded screen bezel and raised porcelain-white 3D play prism floating inside, ruby floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_youtube_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_youtube_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#EF4444" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#FB7185" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#EF4444" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_youtube_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#450A0A" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#450A0A" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#450A0A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_youtube_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#DC2626" stop-opacity="0.92"/>
      <stop offset="40%" stop-color="#EF4444" stop-opacity="0.84"/>
      <stop offset="76%" stop-color="#FB7185" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#F43F5E" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_youtube_bloom" cx="78%" cy="84%" r="62%">
      <stop offset="0%" stop-color="#FECDD3" stop-opacity="0.68"/>
      <stop offset="48%" stop-color="#FB7185" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#991B1B" stop-opacity="0.12"/>
    </radialGradient>
    <linearGradient id="ic_youtube_screen" x1="15%" y1="10%" x2="85%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.44"/>
      <stop offset="52%" stop-color="#FFE4E6" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FECDD3" stop-opacity="0.36"/>
    </linearGradient>
    <linearGradient id="ic_youtube_play" x1="16%" y1="12%" x2="86%" y2="88%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="62%" stop-color="#FFF5F6"/>
      <stop offset="100%" stop-color="#FFE4E6"/>
    </linearGradient>
    <linearGradient id="ic_youtube_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_youtube_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#7F1D1D" stop-opacity="0.76"/>
      <stop offset="34%" stop-color="#DC2626" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#FDA4AF" stop-opacity="0.68"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_youtube_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="28%" stop-color="#FECDD3" stop-opacity="0.56"/>
      <stop offset="66%" stop-color="#FB7185" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_youtube_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#7F1D1D" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_youtube_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
      <filter id="ic_youtube_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_youtube_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_youtube_contact)"/>
  <g clip-path="url(#ic_youtube_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_youtube_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_youtube_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.09"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#B91C1C" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_youtube_gshadow)" opacity="0.44">
      <rect x="26" y="37" width="68" height="46" rx="14.5" fill="#450A0A"/>
    </g>
    <rect x="26" y="37" width="68" height="46" rx="14.5" fill="url(#ic_youtube_screen)" stroke="#FFFFFF" stroke-width="2.6" stroke-opacity="0.88"/>
    <rect x="28.6" y="39.6" width="62.8" height="40.8" rx="12" fill="none" stroke="#991B1B" stroke-width="0.9" stroke-opacity="0.22"/>
    <path d="M35 40.5 L85 40.5" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.72"/>
    <g transform="translate(2.0,3.2)" filter="url(#ic_youtube_gshadow)" opacity="0.42">
      <path d="M53.5 49.4 C53.5 47.6 55.4 46.5 57 47.4 L73.2 57.6 C74.7 58.5 74.7 60.7 73.2 61.6 L57 71.8 C55.4 72.7 53.5 71.6 53.5 69.8 Z" fill="#450A0A"/>
    </g>
    <path d="M53.5 49.4 C53.5 47.6 55.4 46.5 57 47.4 L73.2 57.6 C74.7 58.5 74.7 60.7 73.2 61.6 L57 71.8 C55.4 72.7 53.5 71.6 53.5 69.8 Z" fill="url(#ic_youtube_play)" stroke="#FFFFFF" stroke-width="1.1" stroke-linejoin="round"/>
    <path d="M55.6 50.8 L69.2 59.3" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.95"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_youtube_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_youtube_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_youtube_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_youtube_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_youtube_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_youtube_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 4. Facebook — Group: social
   * ------------------------------------------------------------------------ */
  {
    id: "facebook",
    name: "Facebook",
    group: "social",
    tintName: "Sky-Cerulean",
    tintHex: "#3B82F6",
    causticHex: "#3B82F6",
    notes: "Deep cerulean-sky translucent crystal block echoing ColorOS azure glass tiles, bold custom-vector embossed porcelain-white 'f' emblem floating inside with sapphire shadow, cerulean floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_facebook_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_facebook_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#60A5FA" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#3B82F6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_facebook_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#172554" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#172554" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#172554" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_facebook_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#1D4ED8" stop-opacity="0.92"/>
      <stop offset="40%" stop-color="#3B82F6" stop-opacity="0.85"/>
      <stop offset="76%" stop-color="#60A5FA" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#2563EB" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_facebook_bloom" cx="78%" cy="84%" r="62%">
      <stop offset="0%" stop-color="#BFDBFE" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#60A5FA" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_facebook_glyph" x1="18%" y1="10%" x2="84%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="58%" stop-color="#F0F7FF"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
    <linearGradient id="ic_facebook_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_facebook_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.78"/>
      <stop offset="34%" stop-color="#2563EB" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#93C5FD" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_facebook_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="28%" stop-color="#BFDBFE" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#60A5FA" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_facebook_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_facebook_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
      <filter id="ic_facebook_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_facebook_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_facebook_contact)"/>
  <g clip-path="url(#ic_facebook_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_facebook_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_facebook_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.09"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#1D4ED8" stroke-opacity="0.30" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_facebook_gshadow)" opacity="0.45">
      <path d="M67.2 95.5 L67.2 66.2 L76.6 66.2 L78.4 54.4 L67.2 54.4 L67.2 46.8 C67.2 43.3 68.4 40.9 73.1 40.9 L79 40.9 L79 30.2 C77.9 30 74.2 29.6 69.8 29.6 C59.8 29.6 53.6 35.6 53.6 46.2 L53.6 54.4 L43.4 54.4 L43.4 66.2 L53.6 66.2 L53.6 95.5 C53.6 97.6 55.2 99 57.3 99 L63.5 99 C65.6 99 67.2 97.6 67.2 95.5 Z" fill="#172554"/>
    </g>
    <path d="M67.2 95.5 L67.2 66.2 L76.6 66.2 L78.4 54.4 L67.2 54.4 L67.2 46.8 C67.2 43.3 68.4 40.9 73.1 40.9 L79 40.9 L79 30.2 C77.9 30 74.2 29.6 69.8 29.6 C59.8 29.6 53.6 35.6 53.6 46.2 L53.6 54.4 L43.4 54.4 L43.4 66.2 L53.6 66.2 L53.6 95.5 C53.6 97.6 55.2 99 57.3 99 L63.5 99 C65.6 99 67.2 97.6 67.2 95.5 Z" fill="url(#ic_facebook_glyph)" stroke="#FFFFFF" stroke-width="1.1" stroke-linejoin="round"/>
    <path d="M55.8 54.4 L55.8 46.5 C55.8 37.5 61 32 70 32 L76.8 32" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.92"/>
    <path d="M45.5 56.6 L55.2 56.6" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.82"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_facebook_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_facebook_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_facebook_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_facebook_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_facebook_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_facebook_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 5. Maps — Group: on_the_move
   * ------------------------------------------------------------------------ */
  {
    id: "maps",
    name: "Maps",
    group: "on_the_move",
    tintName: "Transparent Crystal Glass",
    tintHex: "#E2E8F0",
    causticHex: "#60A5FA",
    notes: "Truly transparent crystal-clear glass cube (0.06–0.22 alpha, zero opaque white box) letting the live wallpaper shine right through behind subtle etched street lines and the suspended 4-color glossy faceted Google Maps pin.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_maps_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_maps_pinClip">
      <path d="M60 26 C45.6 26 34 37.6 34 52 C34 64.8 46.8 75.8 55.2 87.2 C57.5 90.4 58.9 92.6 60 94.2 C61.1 92.6 62.5 90.4 64.8 87.2 C73.2 75.8 86 64.8 86 52 C86 37.6 74.4 26 60 26 Z"/>
    </clipPath>
    <radialGradient id="ic_maps_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.48"/>
      <stop offset="55%" stop-color="#CBD5E1" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_maps_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_maps_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_maps_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#93C5FD" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_maps_red" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F87171"/>
      <stop offset="100%" stop-color="#DC2626"/>
    </linearGradient>
    <linearGradient id="ic_maps_blue" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="100%" stop-color="#2563EB"/>
    </linearGradient>
    <linearGradient id="ic_maps_amber" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="ic_maps_green" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="100%" stop-color="#16A34A"/>
    </linearGradient>
    <linearGradient id="ic_maps_pinSheen" x1="15%" y1="8%" x2="72%" y2="70%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="45%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_maps_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_maps_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_maps_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_maps_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_maps_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
      <filter id="ic_maps_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_maps_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_maps_contact)"/>
  <g clip-path="url(#ic_maps_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_maps_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_maps_bloom)"/>
    <g fill="none">
      <path d="M12 78 L108 42" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="5"/>
      <path d="M24 14 L82 108" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="4.2"/>
      <path d="M14 48 L64 68" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="2.5"/>
      <path d="M58 20 L108 66" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="2.5"/>
      <path d="M12 78 L108 42" stroke="#334155" stroke-opacity="0.12" stroke-width="5"/>
      <path d="M24 14 L82 108" stroke="#334155" stroke-opacity="0.12" stroke-width="4.2"/>
      <path d="M14 48 L64 68" stroke="#334155" stroke-opacity="0.12" stroke-width="2.5"/>
      <path d="M58 20 L108 66" stroke="#334155" stroke-opacity="0.12" stroke-width="2.5"/>
    </g>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <g transform="translate(2.6,4.4)" filter="url(#ic_maps_gshadow)" opacity="0.34">
      <path d="M60 26 C45.6 26 34 37.6 34 52 C34 64.8 46.8 75.8 55.2 87.2 C57.5 90.4 58.9 92.6 60 94.2 C61.1 92.6 62.5 90.4 64.8 87.2 C73.2 75.8 86 64.8 86 52 C86 37.6 74.4 26 60 26 Z" fill="#1E293B"/>
    </g>
    <g clip-path="url(#ic_maps_pinClip)">
      <path d="M32 24 L65 24 L48 56 L32 45 Z" fill="url(#ic_maps_red)"/>
      <path d="M62 24 L89 24 L89 58 L54 55 Z" fill="url(#ic_maps_blue)"/>
      <path d="M32 44 L58 55 L46 78 L32 66 Z" fill="url(#ic_maps_amber)"/>
      <path d="M56 54 L89 54 L89 96 L44 96 L46 75 Z" fill="url(#ic_maps_green)"/>
      <path d="M60 26 C45.6 26 34 37.6 34 52 C34 64.8 46.8 75.8 55.2 87.2 C57.5 90.4 58.9 92.6 60 94.2 C61.1 92.6 62.5 90.4 64.8 87.2 C73.2 75.8 86 64.8 86 52 C86 37.6 74.4 26 60 26 Z" fill="url(#ic_maps_pinSheen)"/>
    </g>
    <path d="M60 26 C45.6 26 34 37.6 34 52 C34 64.8 46.8 75.8 55.2 87.2 C57.5 90.4 58.9 92.6 60 94.2 C61.1 92.6 62.5 90.4 64.8 87.2 C73.2 75.8 86 64.8 86 52 C86 37.6 74.4 26 60 26 Z" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-opacity="0.72"/>
    <circle cx="60" cy="51.5" r="10.4" fill="#FFFFFF" fill-opacity="0.85" stroke="#FFFFFF" stroke-width="1.6"/>
    <circle cx="60" cy="51.5" r="8.2" fill="none" stroke="#64748B" stroke-width="1.2" stroke-opacity="0.28"/>
    <path d="M40 48 C40 37.5 48.5 29.5 59.5 29.2" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.78"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_maps_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_maps_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_maps_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_maps_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_maps_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_maps_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 6. Apple Music — Group: on_the_move
   * ------------------------------------------------------------------------ */
  {
    id: "apple_music",
    name: "Apple Music",
    group: "on_the_move",
    tintName: "Apple Music Coral-Rose",
    tintHex: "#FA243C",
    causticHex: "#FB5C74",
    notes: "Retains Apple Music's authentic vibrant coral-rose crimson brand color (#FA243C -> #FB5C74) encased inside thick beveled crystal with a crisp sculpted porcelain-white 3D double eighth-note suspended inside.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_apple_music_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_apple_music_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FA243C" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#FB5C74" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#FA243C" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_apple_music_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#4C0519" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#4C0519" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#4C0519" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_apple_music_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#E11D48" stop-opacity="0.90"/>
      <stop offset="38%" stop-color="#FA243C" stop-opacity="0.86"/>
      <stop offset="74%" stop-color="#FB5C74" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#E11D48" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_apple_music_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FFE4E6" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FDA4AF" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#881337" stop-opacity="0.18"/>
    </radialGradient>
    <linearGradient id="ic_apple_music_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#FFF1F2"/>
      <stop offset="100%" stop-color="#FFE4E6"/>
    </linearGradient>
    <linearGradient id="ic_apple_music_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_apple_music_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#881337" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#E11D48" stop-opacity="0.52"/>
      <stop offset="70%" stop-color="#FDA4AF" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_apple_music_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#FDA4AF" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#FB5C74" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_apple_music_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#881337" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_apple_music_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
      <filter id="ic_apple_music_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_apple_music_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_apple_music_contact)"/>
  <g clip-path="url(#ic_apple_music_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_apple_music_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_apple_music_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.12"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#E11D48" stroke-opacity="0.26" stroke-width="5"/>
    <g transform="translate(2.6,4.2)" filter="url(#ic_apple_music_gshadow)" opacity="0.40">
      <path d="M82.8 30.8 C83.9 30.6 85 31.4 85 32.6 L85 73.2 C85 80.1 79.4 85.4 72.3 85.4 C66.2 85.4 61.8 81.8 61.8 76.7 C61.8 71.2 66.8 67.3 73.4 67.3 C75.2 67.3 76.9 67.6 78.2 68.2 L78.2 44.5 L50.8 49.4 L50.8 79.2 C50.8 86.1 45.2 91.4 38.1 91.4 C32 91.4 27.6 87.8 27.6 82.7 C27.6 77.2 32.6 73.3 39.2 73.3 C41 73.3 42.7 73.6 44 74.2 L44 39.6 C44 38.2 45 37 46.4 36.8 Z" fill="#881337"/>
    </g>
    <path d="M82.8 30.8 C83.9 30.6 85 31.4 85 32.6 L85 73.2 C85 80.1 79.4 85.4 72.3 85.4 C66.2 85.4 61.8 81.8 61.8 76.7 C61.8 71.2 66.8 67.3 73.4 67.3 C75.2 67.3 76.9 67.6 78.2 68.2 L78.2 44.5 L50.8 49.4 L50.8 79.2 C50.8 86.1 45.2 91.4 38.1 91.4 C32 91.4 27.6 87.8 27.6 82.7 C27.6 77.2 32.6 73.3 39.2 73.3 C41 73.3 42.7 73.6 44 74.2 L44 39.6 C44 38.2 45 37 46.4 36.8 Z" fill="url(#ic_apple_music_glyph)" stroke="#FFFFFF" stroke-width="1.15" stroke-linejoin="round"/>
    <path d="M47 39.2 L81.8 33.2" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.95"/>
    <ellipse cx="37.4" cy="80.2" rx="4.4" ry="2.2" transform="rotate(-18 37.4 80.2)" fill="#FFFFFF" opacity="0.88"/>
    <ellipse cx="71.6" cy="74.2" rx="4.4" ry="2.2" transform="rotate(-18 71.6 74.2)" fill="#FFFFFF" opacity="0.88"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_apple_music_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_apple_music_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_apple_music_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_apple_music_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_apple_music_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_apple_music_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 7. Sound Connect — Group: on_the_move
   * ------------------------------------------------------------------------ */
  {
    id: "sound_connect",
    name: "Sound Connect",
    group: "on_the_move",
    tintName: "Sony Sound Prism Glass",
    tintHex: "#2563FF",
    causticHex: "#FF6B35",
    notes: "Full-bleed 104x104 edge-to-edge Sony Sound Connect crystal prism squircle with zero dark encasing box: sweeping cobalt-royal blue upper-right sector, luminous sunlit-yellow upper-left quadrant, vibrant coral-orange lower sweep, subtle notehead glass refraction, and a glowing frosted-white overlapping crystal intersection wedge at the heart.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_sound_connect_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_sound_connect_noteClip">
      <circle cx="54" cy="76" r="32"/>
    </clipPath>
    <radialGradient id="ic_sound_connect_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FF6B35" stop-opacity="0.60"/>
      <stop offset="48%" stop-color="#FB923C" stop-opacity="0.30"/>
      <stop offset="78%" stop-color="#2563FF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FF6B35" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_sound_connect_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_sound_connect_blue" x1="12%" y1="90%" x2="88%" y2="8%">
      <stop offset="0%" stop-color="#93C5FD" stop-opacity="0.95"/>
      <stop offset="32%" stop-color="#608EFF" stop-opacity="0.94"/>
      <stop offset="70%" stop-color="#2563FF" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#1D4ED8" stop-opacity="0.97"/>
    </linearGradient>
    <linearGradient id="ic_sound_connect_yellow" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.96"/>
      <stop offset="46%" stop-color="#FDE047" stop-opacity="0.94"/>
      <stop offset="100%" stop-color="#FACC2E" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_sound_connect_coral" x1="14%" y1="10%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FB923C" stop-opacity="0.95"/>
      <stop offset="48%" stop-color="#FF6B35" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#EA580C" stop-opacity="0.97"/>
    </linearGradient>
    <radialGradient id="ic_sound_connect_noteLens" cx="38%" cy="30%" r="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.30"/>
      <stop offset="56%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0.14"/>
    </radialGradient>
    <radialGradient id="ic_sound_connect_depth" cx="36%" cy="28%" r="74%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.24"/>
      <stop offset="54%" stop-color="#FFFFFF" stop-opacity="0"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0.20"/>
    </radialGradient>
    <linearGradient id="ic_sound_connect_white" x1="14%" y1="10%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.99"/>
      <stop offset="58%" stop-color="#F8FAFC" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#E0F2FE" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_sound_connect_wedgeSheen" x1="12%" y1="6%" x2="78%" y2="82%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="46%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#BAE6FD" stop-opacity="0.18"/>
    </linearGradient>
    <linearGradient id="ic_sound_connect_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.68"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_sound_connect_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.62"/>
      <stop offset="34%" stop-color="#2563FF" stop-opacity="0.46"/>
      <stop offset="72%" stop-color="#FED7AA" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_sound_connect_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="34%" stop-color="#FEF08A" stop-opacity="0.52"/>
      <stop offset="68%" stop-color="#93C5FD" stop-opacity="0.54"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_sound_connect_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFEDD5" stop-opacity="0.68"/>
    </linearGradient>
    <filter id="ic_sound_connect_gshadow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="2.8"/>
    </filter>
      <filter id="ic_sound_connect_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_sound_connect_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_sound_connect_contact)"/>
  <g clip-path="url(#ic_sound_connect_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="#0F172A" fill-opacity="0.10"/>
    <polygon points="46,6 116,6 116,41 46,76" fill="url(#ic_sound_connect_blue)"/>
    <polygon points="4,6 46,6 46,76 4,97" fill="url(#ic_sound_connect_yellow)"/>
    <polygon points="4,97 46,76 116,41 116,116 4,116" fill="url(#ic_sound_connect_coral)"/>
    <g clip-path="url(#ic_sound_connect_noteClip)">
      <circle cx="54" cy="76" r="32" fill="url(#ic_sound_connect_noteLens)"/>
      <path d="M 24.4 85.8 A 31.2 31.2 0 0 1 44.8 46.2" fill="none" stroke="#FEF9C3" stroke-width="1.6" stroke-linecap="round" opacity="0.62"/>
      <path d="M 80.0 60.2 A 31.2 31.2 0 0 1 25.4 88.2" fill="none" stroke="#9A3412" stroke-width="1.4" stroke-linecap="round" opacity="0.24"/>
    </g>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_sound_connect_depth)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0F172A" stroke-opacity="0.16" stroke-width="5"/>
    <line x1="45.3" y1="8" x2="45.3" y2="76.4" stroke="#1E3A8A" stroke-width="1.35" stroke-opacity="0.30"/>
    <line x1="46.6" y1="8" x2="46.6" y2="75.8" stroke="#FFFFFF" stroke-width="1.15" stroke-opacity="0.62"/>
    <line x1="8" y1="95.0" x2="112" y2="43.0" stroke="#7C2D12" stroke-width="1.4" stroke-opacity="0.32"/>
    <line x1="8" y1="96.2" x2="112" y2="44.2" stroke="#FFFFFF" stroke-width="1.1" stroke-opacity="0.58"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_sound_connect_gshadow)" opacity="0.38">
      <path d="M 46 76 L 46 45.02 A 32 32 0 0 1 80.84 58.58 Z" fill="#1E3A8A"/>
    </g>
    <path d="M 46 76 L 46 45.02 A 32 32 0 0 1 80.84 58.58 Z" fill="url(#ic_sound_connect_white)" stroke="#FFFFFF" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M 46 76 L 46 45.02 A 32 32 0 0 1 80.84 58.58 Z" fill="url(#ic_sound_connect_wedgeSheen)"/>
    <path d="M 48.2 47.2 A 29.8 29.8 0 0 1 77.6 58.4" fill="none" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round" opacity="0.96"/>
    <line x1="47.4" y1="73.8" x2="47.4" y2="47.8" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" opacity="0.88"/>
    <line x1="48.2" y1="74.6" x2="77.8" y2="59.8" stroke="#BAE6FD" stroke-width="1.2" stroke-linecap="round" opacity="0.82"/>
    <path d="M 8 52 C 8 20 20 8 56 8 L 88 8 C 60 15 31 29 13 62 Z" fill="url(#ic_sound_connect_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_sound_connect_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_sound_connect_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_sound_connect_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_sound_connect_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_sound_connect_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 8. Solid Explorer — Group: quick
   * ------------------------------------------------------------------------ */
  {
    id: "solid_explorer",
    name: "Solid Explorer",
    group: "quick",
    tintName: "Cobalt Explorer Blue",
    tintHex: "#2563EB",
    causticHex: "#3B82F6",
    notes: "Retains Solid Explorer's authentic primary brand blue (#2563EB / #3B82F6) encased in a thick molded crystal cube: deep cobalt-royal glass body, layered translucent twin-pane folder, and embossed 3D geometric 'S' badge inside.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_solid_explorer_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_solid_explorer_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#60A5FA" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#3B82F6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_solid_explorer_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#172554" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#172554" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#172554" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_solid_explorer_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#1D4ED8" stop-opacity="0.90"/>
      <stop offset="38%" stop-color="#2563EB" stop-opacity="0.86"/>
      <stop offset="74%" stop-color="#3B82F6" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#1D4ED8" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_solid_explorer_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#DBEAFE" stop-opacity="0.72"/>
      <stop offset="50%" stop-color="#60A5FA" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0.18"/>
    </radialGradient>
    <linearGradient id="ic_solid_explorer_tab" x1="10%" y1="0%" x2="88%" y2="100%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="60%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <linearGradient id="ic_solid_explorer_frontPane" x1="14%" y1="8%" x2="84%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.74"/>
      <stop offset="46%" stop-color="#EFF6FF" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.84"/>
    </linearGradient>
    <linearGradient id="ic_solid_explorer_sGlyph" x1="18%" y1="10%" x2="84%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="55%" stop-color="#EFF6FF"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
    <linearGradient id="ic_solid_explorer_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.64"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_solid_explorer_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.74"/>
      <stop offset="34%" stop-color="#1D4ED8" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#93C5FD" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_solid_explorer_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#93C5FD" stop-opacity="0.60"/>
      <stop offset="66%" stop-color="#3B82F6" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_solid_explorer_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_solid_explorer_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
      <filter id="ic_solid_explorer_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_solid_explorer_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_solid_explorer_contact)"/>
  <g clip-path="url(#ic_solid_explorer_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_solid_explorer_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_solid_explorer_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.12"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#1D4ED8" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_solid_explorer_gshadow)" opacity="0.40">
      <path d="M35.5 34 L50.5 34 C53.4 34 55.6 35.6 57.5 38.4 L60 42 L84.5 42 C88.6 42 92 45.4 92 49.5 L92 78.5 C92 82.6 88.6 86 84.5 86 L35.5 86 C31.4 86 28 82.6 28 78.5 L28 41.5 C28 37.4 31.4 34 35.5 34 Z" fill="#172554"/>
    </g>
    <path d="M35.5 34 L50.5 34 C53.4 34 55.6 35.6 57.5 38.4 L60 42 L84.5 42 C88.6 42 92 45.4 92 49.5 L92 78.5 C92 82.6 88.6 86 84.5 86 L35.5 86 C31.4 86 28 82.6 28 78.5 L28 41.5 C28 37.4 31.4 34 35.5 34 Z" fill="url(#ic_solid_explorer_tab)" stroke="#93C5FD" stroke-width="1.2" stroke-opacity="0.80"/>
    <rect x="28" y="45.5" width="64" height="40.5" rx="10.5" fill="url(#ic_solid_explorer_frontPane)" stroke="#FFFFFF" stroke-width="2.0" stroke-opacity="0.94"/>
    <path d="M36 48.2 L84 48.2" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.86"/>
    <line x1="60" y1="50" x2="60" y2="82" stroke="#1D4ED8" stroke-width="1.1" stroke-opacity="0.22"/>
    <g transform="translate(1.4,2.2)" opacity="0.34">
      <path d="M68.2 58.6 C66.2 56.8 63.3 55.8 59.8 55.8 C54.5 55.8 51.2 58.3 51.2 61.9 C51.2 65.4 54.1 67.1 59.1 68.1 L62.3 68.8 C65.1 69.4 66.2 70.3 66.2 71.8 C66.2 73.6 64.1 74.8 60.5 74.8 C57.2 74.8 54.4 73.7 52.3 71.9 L49.6 75.5 C52.2 77.9 56.1 79.3 60.6 79.3 C67.1 79.3 71.2 76.2 71.2 71.5 C71.2 67.6 68.4 65.5 63.1 64.4 L59.8 63.8 C57.1 63.2 56.1 62.5 56.1 61.3 C56.1 59.9 57.6 59 60.2 59 C62.6 59 64.6 59.8 66.1 61.1 Z" fill="#1E3A8A"/>
    </g>
    <path d="M68.2 58.6 C66.2 56.8 63.3 55.8 59.8 55.8 C54.5 55.8 51.2 58.3 51.2 61.9 C51.2 65.4 54.1 67.1 59.1 68.1 L62.3 68.8 C65.1 69.4 66.2 70.3 66.2 71.8 C66.2 73.6 64.1 74.8 60.5 74.8 C57.2 74.8 54.4 73.7 52.3 71.9 L49.6 75.5 C52.2 77.9 56.1 79.3 60.6 79.3 C67.1 79.3 71.2 76.2 71.2 71.5 C71.2 67.6 68.4 65.5 63.1 64.4 L59.8 63.8 C57.1 63.2 56.1 62.5 56.1 61.3 C56.1 59.9 57.6 59 60.2 59 C62.6 59 64.6 59.8 66.1 61.1 Z" fill="url(#ic_solid_explorer_sGlyph)" stroke="#1E40AF" stroke-width="0.9" stroke-opacity="0.34"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_solid_explorer_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_solid_explorer_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_solid_explorer_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_solid_explorer_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_solid_explorer_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_solid_explorer_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 9. Play Store — Group: quick
   * ------------------------------------------------------------------------ */
  {
    id: "play_store",
    name: "Play Store",
    group: "quick",
    tintName: "Transparent Crystal Prism",
    tintHex: "#E2E8F0",
    causticHex: "#38BDF8",
    notes: "Uniform 104x104 true transparent crystal-clear glass squircle (0.06–0.22 alpha, zero opaque white box, matching Maps) suspending a generous 4-facet glossy Google Play rounded triangle prism in cerulean, emerald, sunlit amber, and coral-ruby glass.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_play_store_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_play_store_triClip">
      <path d="M 34 35.5 Q 34 28 40.54 31.67 L 84.46 56.33 Q 91 60 84.46 63.67 L 40.54 88.33 Q 34 92 34 84.5 Z"/>
    </clipPath>
    <radialGradient id="ic_play_store_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.50"/>
      <stop offset="52%" stop-color="#4ADE80" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_play_store_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_play_store_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_play_store_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#38BDF8" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_play_store_cyan" x1="8%" y1="12%" x2="92%" y2="88%">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="52%" stop-color="#0EA5E9"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>
    <linearGradient id="ic_play_store_green" x1="12%" y1="8%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="52%" stop-color="#22C55E"/>
      <stop offset="100%" stop-color="#16A34A"/>
    </linearGradient>
    <linearGradient id="ic_play_store_coral" x1="12%" y1="92%" x2="88%" y2="10%">
      <stop offset="0%" stop-color="#DC2626"/>
      <stop offset="52%" stop-color="#EF4444"/>
      <stop offset="100%" stop-color="#F43F5E"/>
    </linearGradient>
    <linearGradient id="ic_play_store_amber" x1="10%" y1="8%" x2="92%" y2="92%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="54%" stop-color="#FACC15"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="ic_play_store_triSheen" x1="14%" y1="8%" x2="72%" y2="70%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="46%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_play_store_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_play_store_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_play_store_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_play_store_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_play_store_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
      <filter id="ic_play_store_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_play_store_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_play_store_contact)"/>
  <g clip-path="url(#ic_play_store_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_play_store_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_play_store_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <g transform="translate(2.6,4.4)" filter="url(#ic_play_store_gshadow)" opacity="0.34">
      <path d="M 34 35.5 Q 34 28 40.54 31.67 L 84.46 56.33 Q 91 60 84.46 63.67 L 40.54 88.33 Q 34 92 34 84.5 Z" fill="#1E293B"/>
    </g>
    <g clip-path="url(#ic_play_store_triClip)">
      <polygon points="32,26 65,60 32,94" fill="url(#ic_play_store_cyan)"/>
      <polygon points="32,26 78,46 65,60" fill="url(#ic_play_store_green)"/>
      <polygon points="32,94 65,60 78,74" fill="url(#ic_play_store_coral)"/>
      <polygon points="65,60 78,46 94,60 78,74" fill="url(#ic_play_store_amber)"/>
      <path d="M 34 35.5 Q 34 28 40.54 31.67 L 84.46 56.33 Q 91 60 84.46 63.67 L 40.54 88.33 Q 34 92 34 84.5 Z" fill="url(#ic_play_store_triSheen)"/>
      <line x1="35.5" y1="29.5" x2="74.2" y2="69.5" stroke="#0F172A" stroke-width="1.5" stroke-opacity="0.18"/>
      <line x1="35.5" y1="90.5" x2="74.2" y2="50.5" stroke="#0F172A" stroke-width="1.5" stroke-opacity="0.18"/>
      <line x1="36.2" y1="28.9" x2="74.8" y2="68.8" stroke="#FFFFFF" stroke-width="1.35" stroke-opacity="0.78"/>
      <line x1="36.2" y1="89.9" x2="74.8" y2="49.9" stroke="#FFFFFF" stroke-width="1.35" stroke-opacity="0.74"/>
      <circle cx="65" cy="60" r="2.6" fill="#FFFFFF" opacity="0.62"/>
    </g>
    <path d="M 34 35.5 Q 34 28 40.54 31.67 L 84.46 56.33 Q 91 60 84.46 63.67 L 40.54 88.33 Q 34 92 34 84.5 Z" fill="none" stroke="#FFFFFF" stroke-width="1.35" stroke-opacity="0.76"/>
    <path d="M 36.8 54 L 36.8 36.2 Q 36.8 32.5 40.4 34.5 L 55.2 42.8" fill="none" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round" opacity="0.82"/>
    <path d="M 8 52 C 8 20 20 8 56 8 L 88 8 C 60 15 31 29 13 62 Z" fill="url(#ic_play_store_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_play_store_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_play_store_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_play_store_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_play_store_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_play_store_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 10. Phone — Group: dock
   * ------------------------------------------------------------------------ */
  {
    id: "phone",
    name: "Phone",
    group: "dock",
    tintName: "Fresh Emerald-Mint",
    tintHex: "#22C55E",
    causticHex: "#4ADE80",
    notes: "Directly matches the ColorOS Dock Phone icon in both reference screenshots: lush fresh emerald-mint crystal cube with bright lime-mint caustic rim and sculpted glossy porcelain-white 3D handset floating inside.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_phone_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_phone_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#22C55E" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#4ADE80" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#22C55E" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_phone_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#052E16" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#052E16" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#052E16" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_phone_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#16A34A" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#22C55E" stop-opacity="0.84"/>
      <stop offset="74%" stop-color="#4ADE80" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#22C55E" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_phone_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#BBF7D0" stop-opacity="0.78"/>
      <stop offset="50%" stop-color="#4ADE80" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#15803D" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_phone_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#F0FDF4"/>
      <stop offset="100%" stop-color="#DCFCE7"/>
    </linearGradient>
    <linearGradient id="ic_phone_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.64"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_phone_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#14532D" stop-opacity="0.74"/>
      <stop offset="34%" stop-color="#16A34A" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#86EFAC" stop-opacity="0.70"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_phone_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#BBF7D0" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#4ADE80" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_phone_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#14532D" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_phone_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
      <filter id="ic_phone_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_phone_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_phone_contact)"/>
  <g clip-path="url(#ic_phone_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_phone_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_phone_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#15803D" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.6,4.2)" filter="url(#ic_phone_gshadow)" opacity="0.42">
      <path d="M40.6 31.2 C43.2 31.2 45.4 32.8 46.5 35.3 L50.8 45 C51.8 47.4 51.3 50.1 49.4 51.9 L44.7 56.2 C47.7 63.3 53.7 69.3 60.8 72.3 L65.1 67.6 C66.9 65.7 69.6 65.2 72 66.2 L81.7 70.5 C84.2 71.6 85.8 73.8 85.8 76.4 L85.8 82.6 C85.8 86.2 82.8 89 79.2 88.8 C51.5 87.2 29.8 65.5 28.2 37.8 C28 34.2 30.8 31.2 34.4 31.2 Z" fill="#052E16"/>
    </g>
    <path d="M40.6 31.2 C43.2 31.2 45.4 32.8 46.5 35.3 L50.8 45 C51.8 47.4 51.3 50.1 49.4 51.9 L44.7 56.2 C47.7 63.3 53.7 69.3 60.8 72.3 L65.1 67.6 C66.9 65.7 69.6 65.2 72 66.2 L81.7 70.5 C84.2 71.6 85.8 73.8 85.8 76.4 L85.8 82.6 C85.8 86.2 82.8 89 79.2 88.8 C51.5 87.2 29.8 65.5 28.2 37.8 C28 34.2 30.8 31.2 34.4 31.2 Z" fill="url(#ic_phone_glyph)" stroke="#FFFFFF" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M32.8 36.2 C34.8 60.5 53.8 79.5 78.2 83.2" fill="none" stroke="#16A34A" stroke-width="1.3" stroke-linecap="round" opacity="0.20"/>
    <path d="M34.2 34.2 L42.4 34.2" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.94"/>
    <path d="M47 56.5 C50.5 64 56.5 70 64 73.2" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.82"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_phone_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_phone_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_phone_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_phone_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_phone_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_phone_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 11. Messages (Truecaller) — Group: dock
   * ------------------------------------------------------------------------ */
  {
    id: "truecaller_messages",
    name: "Messages",
    group: "dock",
    tintName: "Electric Truecaller-Blue",
    tintHex: "#0EA5E9",
    causticHex: "#38BDF8",
    notes: "Electric Truecaller-blue translucent crystal block (distinct from generic green SMS), glossy sculpted porcelain-white speech bubble with Truecaller-blue triple-line message accents and a floating verified check medallion.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_truecaller_messages_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_truecaller_messages_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0EA5E9" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#0EA5E9" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_truecaller_messages_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#082F49" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#082F49" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#082F49" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_truecaller_messages_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#0284C7" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#0EA5E9" stop-opacity="0.85"/>
      <stop offset="74%" stop-color="#38BDF8" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#0284C7" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_truecaller_messages_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#BAE6FD" stop-opacity="0.78"/>
      <stop offset="50%" stop-color="#38BDF8" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#0369A1" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_truecaller_messages_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#F0F9FF"/>
      <stop offset="100%" stop-color="#E0F2FE"/>
    </linearGradient>
    <linearGradient id="ic_truecaller_messages_badge" x1="10%" y1="10%" x2="90%" y2="90%">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="55%" stop-color="#0284C7"/>
      <stop offset="100%" stop-color="#0369A1"/>
    </linearGradient>
    <linearGradient id="ic_truecaller_messages_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.64"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_truecaller_messages_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.76"/>
      <stop offset="34%" stop-color="#0284C7" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#7DD3FC" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_truecaller_messages_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#BAE6FD" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#38BDF8" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_truecaller_messages_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_truecaller_messages_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
      <filter id="ic_truecaller_messages_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_truecaller_messages_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_truecaller_messages_contact)"/>
  <g clip-path="url(#ic_truecaller_messages_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_truecaller_messages_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_truecaller_messages_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0369A1" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_truecaller_messages_gshadow)" opacity="0.42">
      <path d="M58 34 C41.4 34 28 45.2 28 59 C28 65.4 30.8 71.2 35.6 75.6 L32.2 88.2 L45.8 82.8 C49.6 83.6 53.7 84 58 84 C74.6 84 88 72.8 88 59 C88 45.2 74.6 34 58 34 Z" fill="#082F49"/>
      <circle cx="80.5" cy="40.5" r="12.5" fill="#082F49"/>
    </g>
    <path d="M58 34 C41.4 34 28 45.2 28 59 C28 65.4 30.8 71.2 35.6 75.6 L32.2 88.2 L45.8 82.8 C49.6 83.6 53.7 84 58 84 C74.6 84 88 72.8 88 59 C88 45.2 74.6 34 58 34 Z" fill="url(#ic_truecaller_messages_glyph)" stroke="#FFFFFF" stroke-width="1.2" stroke-linejoin="round"/>
    <rect x="40" y="49.5" width="24" height="4.4" rx="2.2" fill="#0284C7" opacity="0.88"/>
    <rect x="40" y="57.6" width="33" height="4.4" rx="2.2" fill="#0EA5E9" opacity="0.86"/>
    <rect x="40" y="65.7" width="21" height="4.4" rx="2.2" fill="#38BDF8" opacity="0.86"/>
    <circle cx="80.5" cy="40.5" r="12.4" fill="url(#ic_truecaller_messages_badge)" stroke="#FFFFFF" stroke-width="2.4"/>
    <path d="M75.2 40.8 L79.0 44.6 L86.4 36.8" fill="none" stroke="#FFFFFF" stroke-width="3.0" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M35 47 C39 40 48 36.8 58 36.6" fill="none" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round" opacity="0.90"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_truecaller_messages_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_truecaller_messages_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_truecaller_messages_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_truecaller_messages_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_truecaller_messages_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_truecaller_messages_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 12. Chrome — Group: dock
   * ------------------------------------------------------------------------ */
  {
    id: "chrome",
    name: "Chrome",
    group: "dock",
    tintName: "Full-Bleed Chrome Crystal",
    tintHex: "#4285F4",
    causticHex: "#38BDF8",
    notes: "Full-bleed 104x104 rounded-square thick-glass Chrome squircle with zero white box: 3 authentic 120-degree tangent crystal sectors (ruby-red, sunlit amber, emerald) extending edge-to-edge into all four corners, luminous seam refraction lines, frosted-white center collar ring, glowing cerulean crystal core orb, and 3-stroke squircle double-bevel rim.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_chrome_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_chrome_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.54"/>
      <stop offset="52%" stop-color="#4ADE80" stop-opacity="0.24"/>
      <stop offset="82%" stop-color="#FACC15" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_chrome_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_chrome_red" x1="12%" y1="6%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#F87171" stop-opacity="0.93"/>
      <stop offset="48%" stop-color="#EF4444" stop-opacity="0.94"/>
      <stop offset="100%" stop-color="#DC2626" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_chrome_amber" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FDE047" stop-opacity="0.95"/>
      <stop offset="54%" stop-color="#FACC15" stop-opacity="0.94"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_chrome_green" x1="10%" y1="10%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#4ADE80" stop-opacity="0.94"/>
      <stop offset="52%" stop-color="#22C55E" stop-opacity="0.94"/>
      <stop offset="100%" stop-color="#16A34A" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="ic_chrome_depth" cx="38%" cy="32%" r="72%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="56%" stop-color="#FFFFFF" stop-opacity="0"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0.22"/>
    </radialGradient>
    <linearGradient id="ic_chrome_collar" x1="14%" y1="10%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.98"/>
      <stop offset="58%" stop-color="#F1F5F9" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_chrome_orb" cx="36%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#BAE6FD"/>
      <stop offset="30%" stop-color="#38BDF8"/>
      <stop offset="68%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </radialGradient>
    <linearGradient id="ic_chrome_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.68"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_chrome_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.62"/>
      <stop offset="34%" stop-color="#334155" stop-opacity="0.44"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.76"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_chrome_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="34%" stop-color="#FFFFFF" stop-opacity="0.48"/>
      <stop offset="68%" stop-color="#E0F2FE" stop-opacity="0.52"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_chrome_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.68"/>
    </linearGradient>
    <filter id="ic_chrome_gshadow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
      <filter id="ic_chrome_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_chrome_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_chrome_contact)"/>
  <g clip-path="url(#ic_chrome_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="#0F172A" fill-opacity="0.14"/>
    <path d="M 60 60 L 39.65 71.75 L -5.35 -6.19 L 125 -6.19 L 125 36.50 L 60 36.50 Z" fill="url(#ic_chrome_red)"/>
    <path d="M 60 60 L 60 36.50 L 125 36.50 L 125 132.37 L 45.35 132.37 L 80.35 71.75 Z" fill="url(#ic_chrome_amber)"/>
    <path d="M 60 60 L 80.35 71.75 L 45.35 132.37 L -10 132.37 L -10 -6.19 L -5.35 -6.19 L 39.65 71.75 Z" fill="url(#ic_chrome_green)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_chrome_depth)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0F172A" stroke-opacity="0.18" stroke-width="5"/>
    <line x1="60.00" y1="36.50" x2="114.00" y2="36.50" stroke="#92400E" stroke-width="1.35" stroke-opacity="0.34"/>
    <line x1="60.00" y1="37.65" x2="114.00" y2="37.65" stroke="#FFFFFF" stroke-width="1.05" stroke-opacity="0.54"/>
    <line x1="80.35" y1="71.75" x2="55.00" y2="115.65" stroke="#14532D" stroke-width="1.35" stroke-opacity="0.34"/>
    <line x1="81.35" y1="72.32" x2="56.00" y2="116.22" stroke="#FFFFFF" stroke-width="1.05" stroke-opacity="0.50"/>
    <line x1="39.65" y1="71.75" x2="12.00" y2="23.86" stroke="#7F1D1D" stroke-width="1.35" stroke-opacity="0.34"/>
    <line x1="40.65" y1="71.18" x2="13.00" y2="23.29" stroke="#FFFFFF" stroke-width="1.05" stroke-opacity="0.54"/>
    <circle cx="62" cy="63.8" r="23.8" fill="#0F172A" opacity="0.34" filter="url(#ic_chrome_gshadow)"/>
    <circle cx="60" cy="60" r="23.5" fill="url(#ic_chrome_collar)" stroke="#FFFFFF" stroke-width="1.45" stroke-opacity="0.94"/>
    <circle cx="61.6" cy="62.6" r="18.2" fill="#0F172A" opacity="0.32" filter="url(#ic_chrome_gshadow)"/>
    <circle cx="60" cy="60" r="18.2" fill="url(#ic_chrome_orb)" stroke="#93C5FD" stroke-width="1.2" stroke-opacity="0.90"/>
    <path d="M 47.6 52.2 A 14.4 14.4 0 0 1 69.6 49.0" fill="none" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round" opacity="0.76"/>
    <ellipse cx="53.8" cy="53.0" rx="5.6" ry="3.3" transform="rotate(-34 53.8 53.0)" fill="#FFFFFF" opacity="0.90"/>
    <circle cx="67.6" cy="68.2" r="2.2" fill="#7DD3FC" opacity="0.66"/>
    <path d="M 8 52 C 8 20 20 8 56 8 L 88 8 C 60 15 31 29 13 62 Z" fill="url(#ic_chrome_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_chrome_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_chrome_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_chrome_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_chrome_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_chrome_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 13. Camera — Group: dock
   * ------------------------------------------------------------------------ */
  {
    id: "camera",
    name: "Camera",
    group: "dock",
    tintName: "Obsidian Optical Lens",
    tintHex: "#1E293B",
    causticHex: "#38BDF8",
    notes: "Full-bleed 104x104 smoked-obsidian and brushed-titanium glass camera body with brushed top horizontal ridge, warm pearl flash dot, crimson shutter indicator, and commanding multi-element sapphire-coated optical lens.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_camera_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_camera_lensGlassClip">
      <circle cx="60" cy="62" r="21"/>
    </clipPath>
    <radialGradient id="ic_camera_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.50"/>
      <stop offset="54%" stop-color="#1D4ED8" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_camera_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.42"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_camera_body" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#333B4A" stop-opacity="0.94"/>
      <stop offset="32%" stop-color="#1E222B" stop-opacity="0.95"/>
      <stop offset="70%" stop-color="#151922" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#0F1218" stop-opacity="0.97"/>
    </linearGradient>
    <linearGradient id="ic_camera_topRidge" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.46"/>
      <stop offset="48%" stop-color="#CBD5E1" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#334155" stop-opacity="0.34"/>
    </linearGradient>
    <radialGradient id="ic_camera_bloom" cx="76%" cy="86%" r="64%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.28"/>
      <stop offset="52%" stop-color="#64748B" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0.22"/>
    </radialGradient>
    <linearGradient id="ic_camera_chrome" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="30%" stop-color="#E2E8F0"/>
      <stop offset="58%" stop-color="#64748B"/>
      <stop offset="82%" stop-color="#94A3B8"/>
      <stop offset="100%" stop-color="#F1F5F9"/>
    </linearGradient>
    <linearGradient id="ic_camera_barrel" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#334155"/>
      <stop offset="42%" stop-color="#0F172A"/>
      <stop offset="100%" stop-color="#020617"/>
    </linearGradient>
    <radialGradient id="ic_camera_lens" cx="38%" cy="34%" r="68%">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="26%" stop-color="#0284C7"/>
      <stop offset="56%" stop-color="#1E3A8A"/>
      <stop offset="82%" stop-color="#0F172A"/>
      <stop offset="100%" stop-color="#020617"/>
    </radialGradient>
    <radialGradient id="ic_camera_violetCoat" cx="74%" cy="74%" r="56%">
      <stop offset="0%" stop-color="#A855F7" stop-opacity="0.62"/>
      <stop offset="46%" stop-color="#6366F1" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_camera_flash" cx="36%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="42%" stop-color="#FEF3C7"/>
      <stop offset="82%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#B45309"/>
    </radialGradient>
    <radialGradient id="ic_camera_shutter" cx="36%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#FDA4AF"/>
      <stop offset="45%" stop-color="#EF4444"/>
      <stop offset="100%" stop-color="#991B1B"/>
    </radialGradient>
    <linearGradient id="ic_camera_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="46%" stop-color="#E2E8F0" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_camera_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.88"/>
      <stop offset="34%" stop-color="#475569" stop-opacity="0.68"/>
      <stop offset="70%" stop-color="#CBD5E1" stop-opacity="0.80"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_camera_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="32%" stop-color="#94A3B8" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#38BDF8" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_camera_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.44"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#E0F2FE" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_camera_gshadow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="3.0"/>
    </filter>
      <filter id="ic_camera_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110.5" rx="44" ry="9" fill="url(#ic_camera_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_camera_contact)"/>
  <g clip-path="url(#ic_camera_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_camera_body)"/>
    <rect x="8" y="8" width="104" height="28" fill="url(#ic_camera_topRidge)"/>
    <line x1="8" y1="36" x2="112" y2="36" stroke="#020617" stroke-width="1.6" stroke-opacity="0.72"/>
    <line x1="8" y1="37.4" x2="112" y2="37.4" stroke="#94A3B8" stroke-width="0.9" stroke-opacity="0.38"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_camera_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#020617" stroke-opacity="0.36" stroke-width="5"/>
    <circle cx="90" cy="26" r="6.2" fill="#0F172A" stroke="url(#ic_camera_chrome)" stroke-width="1.1"/>
    <circle cx="90" cy="26" r="4.5" fill="url(#ic_camera_flash)"/>
    <circle cx="88.6" cy="24.5" r="1.2" fill="#FFFFFF" opacity="0.92"/>
    <circle cx="28" cy="26" r="4.6" fill="#0F172A" stroke="#64748B" stroke-width="0.9"/>
    <circle cx="28" cy="26" r="3.2" fill="url(#ic_camera_shutter)"/>
    <circle cx="27" cy="25" r="0.9" fill="#FFFFFF" opacity="0.88"/>
    <circle cx="62.4" cy="65.8" r="33.2" fill="#020617" opacity="0.54" filter="url(#ic_camera_gshadow)"/>
    <circle cx="60" cy="62" r="33" fill="url(#ic_camera_chrome)" stroke="#020617" stroke-width="1.2"/>
    <circle cx="60" cy="62" r="29.4" fill="url(#ic_camera_barrel)" stroke="#64748B" stroke-width="1.0" stroke-opacity="0.65"/>
    <circle cx="60" cy="62" r="26.4" fill="none" stroke="#475569" stroke-width="1.0" stroke-opacity="0.52"/>
    <circle cx="60" cy="62" r="23.8" fill="none" stroke="#334155" stroke-width="0.9" stroke-opacity="0.64"/>
    <g clip-path="url(#ic_camera_lensGlassClip)">
      <circle cx="60" cy="62" r="21" fill="url(#ic_camera_lens)"/>
      <circle cx="60" cy="62" r="21" fill="url(#ic_camera_violetCoat)"/>
      <circle cx="60" cy="62" r="14.2" fill="#020617" fill-opacity="0.46" stroke="#38BDF8" stroke-width="0.85" stroke-opacity="0.48"/>
      <circle cx="60" cy="62" r="8.6" fill="#020617" stroke="#1D4ED8" stroke-width="1.0" stroke-opacity="0.62"/>
      <path d="M 44.8 53.5 A 17.5 17.5 0 0 1 70.5 48.2" fill="none" stroke="#7DD3FC" stroke-width="2.1" stroke-linecap="round" opacity="0.72"/>
      <path d="M 52 76.2 A 16.2 16.2 0 0 0 74.6 68.5" fill="none" stroke="#A78BFA" stroke-width="1.8" stroke-linecap="round" opacity="0.74"/>
      <ellipse cx="51.6" cy="53.0" rx="6.2" ry="3.4" transform="rotate(-34 51.6 53.0)" fill="#FFFFFF" opacity="0.92"/>
      <circle cx="58.6" cy="48.4" r="1.7" fill="#FFFFFF" opacity="0.86"/>
      <ellipse cx="68.5" cy="70.8" rx="3.4" ry="2.0" transform="rotate(-32 68.5 70.8)" fill="#C4B5FD" opacity="0.84"/>
    </g>
    <circle cx="60" cy="62" r="21" fill="none" stroke="#94A3B8" stroke-width="1.15" stroke-opacity="0.64"/>
    <path d="M 35.5 46 A 29 29 0 0 1 68 34.2" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.78"/>
    <path d="M 8 50 C 8 20 20 8 56 8 L 88 8 C 60 15 31 29 13 60 Z" fill="url(#ic_camera_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_camera_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_camera_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_camera_bevel1)" stroke-width="2.9"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_camera_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_camera_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 14. Settings — Group: dock
   * ------------------------------------------------------------------------ */
  {
    id: "settings",
    name: "Settings",
    group: "dock",
    tintName: "Sapphire Control Glass",
    tintHex: "#3B66B0",
    causticHex: "#38BDF8",
    notes: "Full-bleed 104x104 deep midnight-sapphire and cobalt-indigo translucent glass squircle (zero gray, zero gear) filled boldly edge-to-edge by two chunky sculpted horizontal glass toggle switches: glowing electric sky-cyan ON track on top with raised porcelain-white crystal thumb on the right, and recessed deep frosted-indigo OFF track below with crystal thumb on the left.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_settings_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_settings_topTrackClip">
      <rect x="20" y="26" width="80" height="28" rx="14"/>
    </clipPath>
    <clipPath id="ic_settings_botTrackClip">
      <rect x="20" y="66" width="80" height="28" rx="14"/>
    </clipPath>
    <radialGradient id="ic_settings_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.62"/>
      <stop offset="54%" stop-color="#3B66B0" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_settings_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0B1736" stop-opacity="0.36"/>
      <stop offset="70%" stop-color="#0B1736" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#0B1736" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_settings_body" x1="10%" y1="6%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#1E3A6E" stop-opacity="0.93"/>
      <stop offset="36%" stop-color="#345EA8" stop-opacity="0.88"/>
      <stop offset="72%" stop-color="#4E7FD1" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#24427A" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_settings_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#93C5FD" stop-opacity="0.58"/>
      <stop offset="46%" stop-color="#38BDF8" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#172554" stop-opacity="0.16"/>
    </radialGradient>
    <radialGradient id="ic_settings_onAura" cx="56%" cy="40%" r="48%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.46"/>
      <stop offset="60%" stop-color="#0EA5E9" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#0EA5E9" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_settings_topTrack" x1="14%" y1="4%" x2="86%" y2="96%">
      <stop offset="0%" stop-color="#0284C7" stop-opacity="0.94"/>
      <stop offset="42%" stop-color="#0EA5E9" stop-opacity="0.92"/>
      <stop offset="82%" stop-color="#38BDF8" stop-opacity="0.94"/>
      <stop offset="100%" stop-color="#7DD3FC" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_settings_topRim" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.74"/>
      <stop offset="48%" stop-color="#7DD3FC" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_settings_botTrack" x1="14%" y1="4%" x2="86%" y2="96%">
      <stop offset="0%" stop-color="#0E1B3D" stop-opacity="0.92"/>
      <stop offset="46%" stop-color="#182E63" stop-opacity="0.88"/>
      <stop offset="84%" stop-color="#254488" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#3157A6" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_settings_botRim" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#0A1430" stop-opacity="0.80"/>
      <stop offset="48%" stop-color="#60A5FA" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#DBEAFE" stop-opacity="0.86"/>
    </linearGradient>
    <radialGradient id="ic_settings_knobOn" cx="34%" cy="28%" r="72%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="44%" stop-color="#F8FAFC"/>
      <stop offset="78%" stop-color="#E0F2FE"/>
      <stop offset="100%" stop-color="#BAE6FD"/>
    </radialGradient>
    <radialGradient id="ic_settings_knobOff" cx="34%" cy="28%" r="72%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="44%" stop-color="#F1F5F9"/>
      <stop offset="78%" stop-color="#DBEAFE"/>
      <stop offset="100%" stop-color="#93C5FD"/>
    </radialGradient>
    <linearGradient id="ic_settings_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.60"/>
      <stop offset="46%" stop-color="#E0F2FE" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_settings_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#172554" stop-opacity="0.80"/>
      <stop offset="34%" stop-color="#2563EB" stop-opacity="0.56"/>
      <stop offset="70%" stop-color="#93C5FD" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_settings_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="30%" stop-color="#93C5FD" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#38BDF8" stop-opacity="0.52"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_settings_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#E0F2FE" stop-opacity="0.64"/>
    </linearGradient>
    <filter id="ic_settings_gshadow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="2.3"/>
    </filter>
    <filter id="ic_settings_insetBlur" x="-15%" y="-25%" width="130%" height="150%">
      <feGaussianBlur stdDeviation="1.9"/>
    </filter>
      <filter id="ic_settings_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_settings_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_settings_contact)"/>
  <g clip-path="url(#ic_settings_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_settings_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_settings_bloom)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_settings_onAura)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.08"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#1E3A8A" stroke-opacity="0.34" stroke-width="5"/>
    <g clip-path="url(#ic_settings_topTrackClip)">
      <rect x="20" y="26" width="80" height="28" rx="14" fill="url(#ic_settings_topTrack)"/>
      <rect x="20" y="28.2" width="80" height="28" rx="14" fill="none" stroke="#082F49" stroke-width="4.2" stroke-opacity="0.42" filter="url(#ic_settings_insetBlur)"/>
      <path d="M 32 51.6 L 86 51.6" fill="none" stroke="#E0F2FE" stroke-width="1.8" stroke-linecap="round" opacity="0.72"/>
      <circle cx="82.4" cy="42.4" r="11.4" fill="#082F49" opacity="0.48" filter="url(#ic_settings_gshadow)"/>
      <circle cx="83.4" cy="41.4" r="11.2" fill="#0C4A6E" opacity="0.24"/>
    </g>
    <rect x="20" y="26" width="80" height="28" rx="14" fill="none" stroke="url(#ic_settings_topRim)" stroke-width="1.6"/>
    <path d="M 32 27.6 L 86 27.6" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.64"/>
    <circle cx="84" cy="40" r="11.5" fill="url(#ic_settings_knobOn)" stroke="#FFFFFF" stroke-width="1.15" stroke-opacity="0.96"/>
    <path d="M 76.2 46.8 A 10.2 10.2 0 0 0 92.2 45.6" fill="none" stroke="#7DD3FC" stroke-width="1.35" stroke-linecap="round" opacity="0.62"/>
    <ellipse cx="80.2" cy="35.3" rx="4.7" ry="2.6" transform="rotate(-28 80.2 35.3)" fill="#FFFFFF" opacity="0.96"/>
    <circle cx="86.0" cy="33.4" r="1.2" fill="#FFFFFF" opacity="0.86"/>
    <g clip-path="url(#ic_settings_botTrackClip)">
      <rect x="20" y="66" width="80" height="28" rx="14" fill="url(#ic_settings_botTrack)"/>
      <rect x="20" y="68.4" width="80" height="28" rx="14" fill="none" stroke="#060E24" stroke-width="4.4" stroke-opacity="0.58" filter="url(#ic_settings_insetBlur)"/>
      <path d="M 34 91.6 L 88 91.6" fill="none" stroke="#93C5FD" stroke-width="1.5" stroke-linecap="round" opacity="0.48"/>
      <circle cx="38.2" cy="82.4" r="11.4" fill="#060E24" opacity="0.56" filter="url(#ic_settings_gshadow)"/>
      <circle cx="36.8" cy="81.4" r="11.2" fill="#0B1736" opacity="0.28"/>
    </g>
    <rect x="20" y="66" width="80" height="28" rx="14" fill="none" stroke="url(#ic_settings_botRim)" stroke-width="1.6"/>
    <path d="M 32 67.6 L 86 67.6" fill="none" stroke="#BFDBFE" stroke-width="1.25" stroke-linecap="round" opacity="0.42"/>
    <circle cx="36" cy="80" r="11.5" fill="url(#ic_settings_knobOff)" stroke="#FFFFFF" stroke-width="1.15" stroke-opacity="0.94"/>
    <path d="M 28.2 86.8 A 10.2 10.2 0 0 0 44.2 85.6" fill="none" stroke="#93C5FD" stroke-width="1.35" stroke-linecap="round" opacity="0.58"/>
    <ellipse cx="32.2" cy="75.3" rx="4.7" ry="2.6" transform="rotate(-28 32.2 75.3)" fill="#FFFFFF" opacity="0.96"/>
    <circle cx="38.0" cy="73.4" r="1.2" fill="#FFFFFF" opacity="0.84"/>
    <path d="M 8 52 C 8 20 20 8 56 8 L 88 8 C 60 15 31 29 13 62 Z" fill="url(#ic_settings_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_settings_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_settings_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_settings_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_settings_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_settings_outerRim)" stroke-width="1.7"/>
</svg>`
  }
];
