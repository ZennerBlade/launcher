/* ============================================================================
 * Obsidian Launcher — Theme #1: Encased Thick Glass
 * Home Page 1 — Travel & Cabs Shelf Icon Pack (13 Physical Optical Glass SVGs)
 *
 * Schema per entry:
 *   { id, pkg, name, group, folder, tintName, tintHex, causticHex, notes, svg }
 *
 * Group: "travel" (13) — Folders: "Travel" (10), "Cabs" (3)
 * All SVG <defs> IDs are uniquely prefixed with ic_<id>_.
 * ============================================================================ */

window.THICK_GLASS_P1_TRAVEL = [
  /* --------------------------------------------------------------------------
   * 1. Goibibo — Folder: Travel
   * ------------------------------------------------------------------------ */
  {
    id: "goibibo",
    pkg: "com.goibibo",
    name: "Goibibo",
    group: "travel",
    folder: "Travel",
    tintName: "Goibibo Orange-Blue",
    tintHex: "#FF6D38",
    causticHex: "#2276E3",
    notes: "Vibrant Goibibo sunset-orange to cerulean-blue dual-refraction thick glass squircle suspending a crisp sculpted porcelain-white connected 'go' loop mark with internal cobalt shadow and warm coral-blue floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_goibibo_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_goibibo_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FF6D38" stop-opacity="0.60"/>
      <stop offset="52%" stop-color="#2276E3" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#2276E3" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_goibibo_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E1B4B" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#431407" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#1E1B4B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_goibibo_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FF5A24" stop-opacity="0.92"/>
      <stop offset="44%" stop-color="#FF6D38" stop-opacity="0.86"/>
      <stop offset="76%" stop-color="#2276E3" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#1D4ED8" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_goibibo_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#93C5FD" stop-opacity="0.68"/>
      <stop offset="48%" stop-color="#2276E3" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#9A3412" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_goibibo_rear" x1="15%" y1="15%" x2="85%" y2="85%">
      <stop offset="0%" stop-color="#FFF7ED" stop-opacity="0.22"/>
      <stop offset="55%" stop-color="#FFEDD5" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0.18"/>
    </linearGradient>
    <linearGradient id="ic_goibibo_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#FFF7ED"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
    <linearGradient id="ic_goibibo_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_goibibo_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#9A3412" stop-opacity="0.74"/>
      <stop offset="36%" stop-color="#EA580C" stop-opacity="0.54"/>
      <stop offset="72%" stop-color="#93C5FD" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_goibibo_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="30%" stop-color="#FDBA74" stop-opacity="0.56"/>
      <stop offset="68%" stop-color="#60A5FA" stop-opacity="0.52"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_goibibo_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#7C2D12" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#DBEAFE" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_goibibo_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_goibibo_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_goibibo_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_goibibo_contact)"/>
  <g clip-path="url(#ic_goibibo_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_goibibo_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_goibibo_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="url(#ic_goibibo_rear)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#C2410C" stroke-opacity="0.26" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_goibibo_gshadow)" opacity="0.42">
      <circle cx="42" cy="54" r="13.2" fill="none" stroke="#1E1B4B" stroke-width="8.2"/>
      <path d="M55.2 41.5 L55.2 71.5 C55.2 81.8 48.2 86.2 39.2 86.2 C34.5 86.2 30.8 84.5 28.6 82.0" fill="none" stroke="#1E1B4B" stroke-width="8.2" stroke-linecap="round"/>
      <path d="M54.2 46.8 C58.6 42.6 63.4 42.6 67.6 46.8" fill="none" stroke="#1E1B4B" stroke-width="6.4" stroke-linecap="round"/>
      <circle cx="78.5" cy="54" r="13.2" fill="none" stroke="#1E1B4B" stroke-width="8.2"/>
    </g>
    <path d="M54.2 46.8 C58.6 42.6 63.4 42.6 67.6 46.8" fill="none" stroke="url(#ic_goibibo_glyph)" stroke-width="6.2" stroke-linecap="round"/>
    <circle cx="42" cy="54" r="13.2" fill="none" stroke="url(#ic_goibibo_glyph)" stroke-width="8.0"/>
    <path d="M55.2 41.5 L55.2 71.5 C55.2 81.8 48.2 86.2 39.2 86.2 C34.5 86.2 30.8 84.5 28.6 82.0" fill="none" stroke="url(#ic_goibibo_glyph)" stroke-width="8.0" stroke-linecap="round"/>
    <circle cx="78.5" cy="54" r="13.2" fill="none" stroke="url(#ic_goibibo_glyph)" stroke-width="8.0"/>
    <path d="M32.8 46.5 A12.2 12.2 0 0 1 48.5 42.5" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.92"/>
    <path d="M69.2 46.5 A12.2 12.2 0 0 1 85.2 42.6" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.92"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_goibibo_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_goibibo_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_goibibo_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_goibibo_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_goibibo_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_goibibo_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 2. Cleartrip — Folder: Travel
   * ------------------------------------------------------------------------ */
  {
    id: "cleartrip",
    pkg: "com.cleartrip.android",
    name: "Cleartrip",
    group: "travel",
    folder: "Travel",
    tintName: "Cleartrip Tangerine-Orange",
    tintHex: "#F97316",
    causticHex: "#E65100",
    notes: "Signature Cleartrip tangerine-orange thick molded crystal cube with luminous sunlit-amber internal bloom, bold sculpted 3D faceted white angled check-wing mark, and burnt-tangerine floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_cleartrip_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_cleartrip_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E65100" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#F97316" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#E65100" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_cleartrip_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#431407" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#431407" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#431407" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_cleartrip_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#E65100" stop-opacity="0.92"/>
      <stop offset="40%" stop-color="#F97316" stop-opacity="0.86"/>
      <stop offset="76%" stop-color="#FB923C" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#EA580C" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_cleartrip_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FED7AA" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FB923C" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#9A3412" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_cleartrip_rear" x1="15%" y1="15%" x2="85%" y2="85%">
      <stop offset="0%" stop-color="#FFF7ED" stop-opacity="0.24"/>
      <stop offset="55%" stop-color="#FFEDD5" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#7C2D12" stop-opacity="0.16"/>
    </linearGradient>
    <linearGradient id="ic_cleartrip_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="62%" stop-color="#FFF7ED"/>
      <stop offset="100%" stop-color="#FFEDD5"/>
    </linearGradient>
    <linearGradient id="ic_cleartrip_wingFacet" x1="20%" y1="15%" x2="88%" y2="85%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#EA580C" stop-opacity="0.16"/>
    </linearGradient>
    <linearGradient id="ic_cleartrip_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_cleartrip_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#7C2D12" stop-opacity="0.76"/>
      <stop offset="34%" stop-color="#EA580C" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#FDBA74" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_cleartrip_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#FED7AA" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#FB923C" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_cleartrip_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#7C2D12" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFEDD5" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_cleartrip_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_cleartrip_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_cleartrip_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_cleartrip_contact)"/>
  <g clip-path="url(#ic_cleartrip_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_cleartrip_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_cleartrip_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="url(#ic_cleartrip_rear)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#C2410C" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.5,4.3)" filter="url(#ic_cleartrip_gshadow)" opacity="0.42">
      <path d="M28.2 60.4 L48.6 81.2 C50.8 83.4 54.4 83.3 56.4 81.0 L92.4 40.6 C94.6 38.2 94.1 34.4 91.5 32.5 C89.0 30.7 85.4 31.2 83.3 33.6 L52.4 68.4 L37.2 52.8 C34.9 50.4 31.1 50.4 28.7 52.6 C26.3 54.8 26.0 58.2 28.2 60.4 Z" fill="#7C2D12"/>
    </g>
    <path d="M28.2 60.4 L48.6 81.2 C50.8 83.4 54.4 83.3 56.4 81.0 L92.4 40.6 C94.6 38.2 94.1 34.4 91.5 32.5 C89.0 30.7 85.4 31.2 83.3 33.6 L52.4 68.4 L37.2 52.8 C34.9 50.4 31.1 50.4 28.7 52.6 C26.3 54.8 26.0 58.2 28.2 60.4 Z" fill="url(#ic_cleartrip_glyph)" stroke="#FFFFFF" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M52.4 76.2 L89.2 35.8 L92.4 40.6 L56.4 81.0 C54.4 83.3 51.8 83.2 50.2 82.0 Z" fill="url(#ic_cleartrip_wingFacet)"/>
    <path d="M32.4 54.2 L51.8 73.6 L86.4 34.8" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.92"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_cleartrip_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_cleartrip_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_cleartrip_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_cleartrip_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_cleartrip_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_cleartrip_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 3. MakeMyTrip — Folder: Travel
   * ------------------------------------------------------------------------ */
  {
    id: "makemytrip",
    pkg: "com.makemytrip",
    name: "MakeMyTrip",
    group: "travel",
    folder: "Travel",
    tintName: "MMT Cerulean-Navy",
    tintHex: "#0652A0",
    causticHex: "#EB2226",
    notes: "Deep MakeMyTrip cerulean-navy thick molded crystal block framing the full 'make [my] trip' lockup — bold porcelain-white geometric 'make' & 'trip' flanking a tilted glossy crimson-red badge embossed with the authentic sweeping calligraphic script 'my'.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_makemytrip_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_makemytrip_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#EB2226" stop-opacity="0.54"/>
      <stop offset="52%" stop-color="#1D4ED8" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#1D4ED8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_makemytrip_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0A193B" stop-opacity="0.36"/>
      <stop offset="70%" stop-color="#0A193B" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#0A193B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_makemytrip_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#043A78" stop-opacity="0.96"/>
      <stop offset="42%" stop-color="#0652A0" stop-opacity="0.92"/>
      <stop offset="78%" stop-color="#1D4ED8" stop-opacity="0.90"/>
      <stop offset="100%" stop-color="#0A3D82" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="ic_makemytrip_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#93C5FD" stop-opacity="0.50"/>
      <stop offset="48%" stop-color="#2563EB" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#0A193B" stop-opacity="0.18"/>
    </radialGradient>
    <linearGradient id="ic_makemytrip_ribbon" gradientUnits="userSpaceOnUse" x1="28" y1="39" x2="92" y2="75">
      <stop offset="0%" stop-color="#FF3B3F"/>
      <stop offset="48%" stop-color="#E31E24"/>
      <stop offset="100%" stop-color="#B91C1C"/>
    </linearGradient>
    <linearGradient id="ic_makemytrip_ribbonSheen" x1="15%" y1="6%" x2="70%" y2="70%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.44"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_makemytrip_wordmark" gradientUnits="userSpaceOnUse" x1="60" y1="20" x2="60" y2="96">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="70%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <linearGradient id="ic_makemytrip_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_makemytrip_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#071B42" stop-opacity="0.80"/>
      <stop offset="34%" stop-color="#1D4ED8" stop-opacity="0.56"/>
      <stop offset="70%" stop-color="#93C5FD" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_makemytrip_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="28%" stop-color="#93C5FD" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#60A5FA" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_makemytrip_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0A193B" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#DBEAFE" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_makemytrip_gshadow" x="-22%" y="-22%" width="144%" height="144%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_makemytrip_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_makemytrip_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_makemytrip_contact)"/>
  <g clip-path="url(#ic_makemytrip_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_makemytrip_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_makemytrip_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.07"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#042F66" stroke-opacity="0.34" stroke-width="5"/>

    <!-- Top wordmark: "make" (bold rounded lowercase, centered at x = 60) -->
    <g transform="translate(7.5,1.6)" opacity="0.32" fill="none" stroke="#041E42" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M29 33.8 V26.8 M29 28.8 C29 25.8 34.4 25.8 34.4 28.8 V33.8 M34.4 28.8 C34.4 25.8 39.8 25.8 39.8 28.8 V33.8"/>
      <path d="M51.2 26.8 V33.8 M51.2 30.3 A3.8 3.6 0 1 0 43.6 30.3 A3.8 3.6 0 1 0 51.2 30.3"/>
      <path d="M56.8 22.8 V33.8 M63.6 26.8 L57.4 30.6 L64.0 33.8"/>
      <path d="M68.6 30.1 H76.0 C76.0 25.8 68.6 25.8 68.6 30.1 C68.6 34.2 74.6 34.6 76.0 32.8"/>
    </g>
    <g transform="translate(7.5,0)" fill="none" stroke="#FFFFFF" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M29 33.8 V26.8 M29 28.8 C29 25.8 34.4 25.8 34.4 28.8 V33.8 M34.4 28.8 C34.4 25.8 39.8 25.8 39.8 28.8 V33.8"/>
      <path d="M51.2 26.8 V33.8 M51.2 30.3 A3.8 3.6 0 1 0 43.6 30.3 A3.8 3.6 0 1 0 51.2 30.3"/>
      <path d="M56.8 22.8 V33.8 M63.6 26.8 L57.4 30.6 L64.0 33.8"/>
      <path d="M68.6 30.1 H76.0 C76.0 25.8 68.6 25.8 68.6 30.1 C68.6 34.2 74.6 34.6 76.0 32.8"/>
    </g>

    <!-- Center crimson-red badge shadow & tilted pill -->
    <g transform="translate(2.0,3.4) rotate(-5 60 57)" filter="url(#ic_makemytrip_gshadow)" opacity="0.50">
      <rect x="25" y="40.0" width="70" height="34" rx="11.5" fill="#041533"/>
    </g>
    <g transform="rotate(-5 60 57)">
      <rect x="25" y="40.0" width="70" height="34" rx="11.5" fill="url(#ic_makemytrip_ribbon)" stroke="#FCA5A5" stroke-width="1.35" stroke-opacity="0.88"/>
      <rect x="25" y="40.0" width="70" height="34" rx="11.5" fill="url(#ic_makemytrip_ribbonSheen)"/>
      <path d="M35 42.6 L85 42.6" fill="none" stroke="#FFFFFF" stroke-width="1.35" stroke-linecap="round" opacity="0.68"/>
      <!-- Authentic sweeping brush-script "my" -->
      <g transform="translate(60,55.8) scale(0.92) translate(-58,-57)">
        <g transform="translate(1.2,1.9)" opacity="0.34" fill="none" stroke="#450A0A" stroke-width="4.9" stroke-linecap="round" stroke-linejoin="round">
          <path d="M33.2 53.0 C34.2 49.4 37.6 49.2 37.6 52.8 L35.8 63.0 C38.8 53.2 43.2 49.2 46.2 50.8 C47.9 51.8 46.6 57.6 45.2 63.0 C48.2 53.4 53.2 49.2 56.2 50.9 C57.9 51.9 55.6 58.6 55.4 61.5 C55.3 63.8 57.8 64.2 60.4 61.2"/>
          <path d="M64.2 50.8 C62.8 57.0 62.6 62.6 66.2 62.8 C69.8 63.0 74.2 56.2 76.2 48.2 L72.4 64.6 C71.6 67.8 71.2 69.8 72.8 70.4 C75.2 71.2 79.8 67.4 83.2 63.6"/>
        </g>
        <g fill="none" stroke="#FFFFFF" stroke-width="4.7" stroke-linecap="round" stroke-linejoin="round">
          <path d="M33.2 53.0 C34.2 49.4 37.6 49.2 37.6 52.8 L35.8 63.0 C38.8 53.2 43.2 49.2 46.2 50.8 C47.9 51.8 46.6 57.6 45.2 63.0 C48.2 53.4 53.2 49.2 56.2 50.9 C57.9 51.9 55.6 58.6 55.4 61.5 C55.3 63.8 57.8 64.2 60.4 61.2"/>
          <path d="M64.2 50.8 C62.8 57.0 62.6 62.6 66.2 62.8 C69.8 63.0 74.2 56.2 76.2 48.2 L72.4 64.6 C71.6 67.8 71.2 69.8 72.8 70.4 C75.2 71.2 79.8 67.4 83.2 63.6"/>
        </g>
      </g>
    </g>

    <!-- Bottom wordmark: "trip" (bold rounded lowercase, centered at x = 60) -->
    <g transform="translate(3.0,1.6)" opacity="0.32" fill="none" stroke="#041E42" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M40.0 79.8 V88.8 C40.0 91.0 41.8 91.6 43.8 90.8 M37.0 83.4 H43.4"/>
      <path d="M49.2 91.0 V83.6 M49.2 86.2 C49.6 83.8 52.2 83.0 54.4 83.8"/>
      <path d="M59.8 83.8 V91.0"/>
      <path d="M66.2 83.8 V95.0 M66.2 87.3 A3.8 3.6 0 1 0 73.8 87.3 A3.8 3.6 0 1 0 66.2 87.3"/>
    </g>
    <circle cx="62.8" cy="80.6" r="1.9" fill="#041E42" opacity="0.32"/>
    <g transform="translate(3.0,0)" fill="none" stroke="#FFFFFF" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M40.0 79.8 V88.8 C40.0 91.0 41.8 91.6 43.8 90.8 M37.0 83.4 H43.4"/>
      <path d="M49.2 91.0 V83.6 M49.2 86.2 C49.6 83.8 52.2 83.0 54.4 83.8"/>
      <path d="M59.8 83.8 V91.0"/>
      <path d="M66.2 83.8 V95.0 M66.2 87.3 A3.8 3.6 0 1 0 73.8 87.3 A3.8 3.6 0 1 0 66.2 87.3"/>
    </g>
    <circle cx="62.8" cy="79.0" r="1.9" fill="#FFFFFF"/>

    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_makemytrip_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_makemytrip_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_makemytrip_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_makemytrip_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_makemytrip_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_makemytrip_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 4. EaseMyTrip — Folder: Travel
   * ------------------------------------------------------------------------ */
  {
    id: "easemytrip",
    pkg: "com.easemytrip.android",
    name: "EaseMyTrip",
    group: "travel",
    folder: "Travel",
    tintName: "Sky-Cerulean Jet",
    tintHex: "#2196F3",
    causticHex: "#38BDF8",
    notes: "Luminous sky-cerulean thick molded crystal block suspending a sculpted glossy white ascending paper-plane jet swoop with shaded underside wing fold, curved vapor trail arc, and azure floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_easemytrip_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_easemytrip_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#2196F3" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_easemytrip_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#0C4A6E" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#0C4A6E" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_easemytrip_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#0284C7" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#2196F3" stop-opacity="0.86"/>
      <stop offset="76%" stop-color="#38BDF8" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#0EA5E9" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_easemytrip_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#E0F2FE" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#7DD3FC" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#0369A1" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_easemytrip_rear" x1="15%" y1="15%" x2="85%" y2="85%">
      <stop offset="0%" stop-color="#F0F9FF" stop-opacity="0.24"/>
      <stop offset="55%" stop-color="#E0F2FE" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#075985" stop-opacity="0.16"/>
    </linearGradient>
    <linearGradient id="ic_easemytrip_planeTop" x1="14%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="62%" stop-color="#F0F9FF"/>
      <stop offset="100%" stop-color="#BAE6FD"/>
    </linearGradient>
    <linearGradient id="ic_easemytrip_planeFold" x1="16%" y1="12%" x2="86%" y2="88%">
      <stop offset="0%" stop-color="#BAE6FD"/>
      <stop offset="56%" stop-color="#7DD3FC"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
    <linearGradient id="ic_easemytrip_trail" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.08"/>
      <stop offset="55%" stop-color="#E0F2FE" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_easemytrip_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.64"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_easemytrip_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.74"/>
      <stop offset="34%" stop-color="#0284C7" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#BAE6FD" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_easemytrip_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#BAE6FD" stop-opacity="0.60"/>
      <stop offset="66%" stop-color="#38BDF8" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_easemytrip_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#E0F2FE" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_easemytrip_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_easemytrip_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_easemytrip_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_easemytrip_contact)"/>
  <g clip-path="url(#ic_easemytrip_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_easemytrip_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_easemytrip_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="url(#ic_easemytrip_rear)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0369A1" stroke-opacity="0.28" stroke-width="5"/>
    <path d="M23 86 C37 86 49 81 58 72" fill="none" stroke="url(#ic_easemytrip_trail)" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M27 77 C38 76 47 72 54 65" fill="none" stroke="url(#ic_easemytrip_trail)" stroke-width="2.2" stroke-linecap="round" opacity="0.72"/>
    <g transform="translate(2.6,4.2)" filter="url(#ic_easemytrip_gshadow)" opacity="0.40">
      <path d="M26.5 55.2 L91.8 29.5 C93.8 28.7 95.8 30.7 94.9 32.7 L71.2 87.2 C70.2 89.4 67.1 89.4 66.0 87.3 L55.4 66.8 L48.2 75.5 L49.4 62.6 L26.9 59.8 C24.6 59.5 24.4 56.1 26.5 55.2 Z" fill="#0C4A6E"/>
    </g>
    <path d="M26.5 55.2 L91.8 29.5 C93.8 28.7 95.8 30.7 94.9 32.7 L71.2 87.2 C70.2 89.4 67.1 89.4 66.0 87.3 L55.4 66.8 L26.9 59.8 C24.6 59.5 24.4 56.1 26.5 55.2 Z" fill="url(#ic_easemytrip_planeTop)" stroke="#FFFFFF" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M49.4 62.6 L92.6 31.4 L55.4 66.8 L48.2 75.5 Z" fill="url(#ic_easemytrip_planeFold)"/>
    <path d="M31 56.6 L88.2 33.4" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.95"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_easemytrip_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_easemytrip_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_easemytrip_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_easemytrip_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_easemytrip_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_easemytrip_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 5. IndiGo — Folder: Travel
   * ------------------------------------------------------------------------ */
  {
    id: "indigo",
    pkg: "in.goindigo.android",
    name: "IndiGo",
    group: "travel",
    folder: "Travel",
    tintName: "IndiGo Royal-Navy",
    tintHex: "#001B94",
    causticHex: "#1E3A8A",
    notes: "Deep IndiGo royal-navy thick molded crystal block suspending the iconic 22-pearl ascending dotted airplane silhouette cluster with luminous porcelain-white glass beads and indigo-cobalt floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_indigo_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_indigo_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1D4ED8" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#001B94" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#001B94" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_indigo_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.40"/>
      <stop offset="70%" stop-color="#020617" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_indigo_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#00126B" stop-opacity="0.95"/>
      <stop offset="40%" stop-color="#001B94" stop-opacity="0.90"/>
      <stop offset="76%" stop-color="#1E3A8A" stop-opacity="0.90"/>
      <stop offset="100%" stop-color="#0B1F7A" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="ic_indigo_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#1D4ED8" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0.20"/>
    </radialGradient>
    <linearGradient id="ic_indigo_rear" x1="15%" y1="15%" x2="85%" y2="85%">
      <stop offset="0%" stop-color="#DBEAFE" stop-opacity="0.18"/>
      <stop offset="55%" stop-color="#93C5FD" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0.22"/>
    </linearGradient>
    <radialGradient id="ic_indigo_dot" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#EFF6FF"/>
      <stop offset="100%" stop-color="#BFDBFE"/>
    </radialGradient>
    <linearGradient id="ic_indigo_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_indigo_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.82"/>
      <stop offset="34%" stop-color="#1E3A8A" stop-opacity="0.58"/>
      <stop offset="70%" stop-color="#93C5FD" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_indigo_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="28%" stop-color="#93C5FD" stop-opacity="0.56"/>
      <stop offset="66%" stop-color="#3B82F6" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_indigo_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.34"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#DBEAFE" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_indigo_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_indigo_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_indigo_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_indigo_contact)"/>
  <g clip-path="url(#ic_indigo_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_indigo_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_indigo_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="url(#ic_indigo_rear)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#000E52" stroke-opacity="0.36" stroke-width="5"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_indigo_gshadow)" opacity="0.50" fill="#020617">
      <circle cx="33.0" cy="80.0" r="3.3"/><circle cx="40.2" cy="73.5" r="3.6"/>
      <circle cx="47.4" cy="67.0" r="3.9"/><circle cx="54.6" cy="60.5" r="4.3"/>
      <circle cx="61.8" cy="54.0" r="4.5"/><circle cx="69.0" cy="47.5" r="4.3"/>
      <circle cx="76.2" cy="41.0" r="3.9"/><circle cx="83.2" cy="34.6" r="3.2"/>
      <circle cx="53.6" cy="50.4" r="4.1"/><circle cx="45.2" cy="46.0" r="3.9"/>
      <circle cx="36.8" cy="41.6" r="3.6"/><circle cx="28.6" cy="37.4" r="3.1"/>
      <circle cx="60.8" cy="44.4" r="3.7"/><circle cx="52.4" cy="40.2" r="3.3"/>
      <circle cx="64.6" cy="62.4" r="4.1"/><circle cx="69.0" cy="70.8" r="3.9"/>
      <circle cx="73.4" cy="79.2" r="3.6"/><circle cx="77.6" cy="87.2" r="3.1"/>
      <circle cx="71.0" cy="55.6" r="3.7"/><circle cx="75.2" cy="63.8" r="3.3"/>
      <circle cx="28.4" cy="71.2" r="3.1"/><circle cx="41.8" cy="84.6" r="3.1"/>
    </g>
    <g fill="url(#ic_indigo_dot)" stroke="#FFFFFF" stroke-width="0.65" stroke-opacity="0.88">
      <circle cx="33.0" cy="80.0" r="3.3"/><circle cx="40.2" cy="73.5" r="3.6"/>
      <circle cx="47.4" cy="67.0" r="3.9"/><circle cx="54.6" cy="60.5" r="4.3"/>
      <circle cx="61.8" cy="54.0" r="4.5"/><circle cx="69.0" cy="47.5" r="4.3"/>
      <circle cx="76.2" cy="41.0" r="3.9"/><circle cx="83.2" cy="34.6" r="3.2"/>
      <circle cx="53.6" cy="50.4" r="4.1"/><circle cx="45.2" cy="46.0" r="3.9"/>
      <circle cx="36.8" cy="41.6" r="3.6"/><circle cx="28.6" cy="37.4" r="3.1"/>
      <circle cx="60.8" cy="44.4" r="3.7"/><circle cx="52.4" cy="40.2" r="3.3"/>
      <circle cx="64.6" cy="62.4" r="4.1"/><circle cx="69.0" cy="70.8" r="3.9"/>
      <circle cx="73.4" cy="79.2" r="3.6"/><circle cx="77.6" cy="87.2" r="3.1"/>
      <circle cx="71.0" cy="55.6" r="3.7"/><circle cx="75.2" cy="63.8" r="3.3"/>
      <circle cx="28.4" cy="71.2" r="3.1"/><circle cx="41.8" cy="84.6" r="3.1"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_indigo_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_indigo_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_indigo_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_indigo_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_indigo_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_indigo_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 6. ixigo — Folder: Travel
   * ------------------------------------------------------------------------ */
  {
    id: "ixigo",
    pkg: "com.ixigo",
    name: "ixigo",
    group: "travel",
    folder: "Travel",
    tintName: "ixigo Sunset-Orange",
    tintHex: "#EC5B24",
    causticHex: "#F97316",
    notes: "Vivid ixigo sunset-orange thick crystal squircle with sculpted bold white geometric 'ixigo' vector paths, crisp crossed-wing x, floating dual crystal dots, sleek overhead flight arc, and warm coral-orange floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_ixigo_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_ixigo_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#EC5B24" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#F97316" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#EC5B24" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_ixigo_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#431407" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#431407" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#431407" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_ixigo_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#D94816" stop-opacity="0.93"/>
      <stop offset="40%" stop-color="#EC5B24" stop-opacity="0.86"/>
      <stop offset="76%" stop-color="#F97316" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#E24E1B" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_ixigo_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FED7AA" stop-opacity="0.70"/>
      <stop offset="48%" stop-color="#FB923C" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#9A3412" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_ixigo_rear" x1="15%" y1="15%" x2="85%" y2="85%">
      <stop offset="0%" stop-color="#FFF7ED" stop-opacity="0.22"/>
      <stop offset="55%" stop-color="#FFEDD5" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#7C2D12" stop-opacity="0.16"/>
    </linearGradient>
    <linearGradient id="ic_ixigo_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="62%" stop-color="#FFF7ED"/>
      <stop offset="100%" stop-color="#FFEDD5"/>
    </linearGradient>
    <linearGradient id="ic_ixigo_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_ixigo_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#7C2D12" stop-opacity="0.76"/>
      <stop offset="34%" stop-color="#DC4917" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#FDBA74" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_ixigo_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#FED7AA" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#FB923C" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_ixigo_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#7C2D12" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFEDD5" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_ixigo_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_ixigo_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_ixigo_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_ixigo_contact)"/>
  <g clip-path="url(#ic_ixigo_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_ixigo_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_ixigo_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="url(#ic_ixigo_rear)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#B93812" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.2,3.8)" filter="url(#ic_ixigo_gshadow)" opacity="0.42">
      <path d="M29 41.5 C46 31.5 72 31.5 91 41.5" fill="none" stroke="#7C2D12" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="25.5" cy="48.5" r="3.1" fill="#7C2D12"/>
      <line x1="25.5" y1="56.5" x2="25.5" y2="73.5" stroke="#7C2D12" stroke-width="5.0" stroke-linecap="round"/>
      <path d="M34.0 56.5 L47.0 73.5 M47.0 56.5 L34.0 73.5" fill="none" stroke="#7C2D12" stroke-width="5.0" stroke-linecap="round"/>
      <circle cx="55.2" cy="48.5" r="3.1" fill="#7C2D12"/>
      <line x1="55.2" y1="56.5" x2="55.2" y2="73.5" stroke="#7C2D12" stroke-width="5.0" stroke-linecap="round"/>
      <circle cx="69.5" cy="64.5" r="7.4" fill="none" stroke="#7C2D12" stroke-width="4.8"/>
      <path d="M76.9 57.5 L76.9 75.5 C76.9 81.8 72.5 84.5 67.2 84.5 C64.2 84.5 62.2 83.6 61.0 82.4" fill="none" stroke="#7C2D12" stroke-width="4.8" stroke-linecap="round"/>
      <circle cx="89.5" cy="64.5" r="7.4" fill="none" stroke="#7C2D12" stroke-width="4.8"/>
    </g>
    <path d="M29 41.5 C46 31.5 72 31.5 91 41.5" fill="none" stroke="url(#ic_ixigo_glyph)" stroke-width="3.0" stroke-linecap="round" opacity="0.88"/>
    <circle cx="25.5" cy="48.5" r="3.1" fill="url(#ic_ixigo_glyph)"/>
    <line x1="25.5" y1="56.5" x2="25.5" y2="73.5" stroke="url(#ic_ixigo_glyph)" stroke-width="5.0" stroke-linecap="round"/>
    <path d="M34.0 56.5 L47.0 73.5 M47.0 56.5 L34.0 73.5" fill="none" stroke="url(#ic_ixigo_glyph)" stroke-width="5.0" stroke-linecap="round"/>
    <circle cx="55.2" cy="48.5" r="3.1" fill="url(#ic_ixigo_glyph)"/>
    <line x1="55.2" y1="56.5" x2="55.2" y2="73.5" stroke="url(#ic_ixigo_glyph)" stroke-width="5.0" stroke-linecap="round"/>
    <circle cx="69.5" cy="64.5" r="7.4" fill="none" stroke="url(#ic_ixigo_glyph)" stroke-width="4.8"/>
    <path d="M76.9 57.5 L76.9 75.5 C76.9 81.8 72.5 84.5 67.2 84.5 C64.2 84.5 62.2 83.6 61.0 82.4" fill="none" stroke="url(#ic_ixigo_glyph)" stroke-width="4.8" stroke-linecap="round"/>
    <circle cx="89.5" cy="64.5" r="7.4" fill="none" stroke="url(#ic_ixigo_glyph)" stroke-width="4.8"/>
    <circle cx="24.6" cy="47.6" r="1.0" fill="#FFFFFF"/>
    <circle cx="54.3" cy="47.6" r="1.0" fill="#FFFFFF"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_ixigo_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_ixigo_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_ixigo_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_ixigo_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_ixigo_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_ixigo_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 7. IRCTC — Folder: Travel
   * ------------------------------------------------------------------------ */
  {
    id: "irctc",
    pkg: "cris.org.in.prs.ima",
    name: "IRCTC",
    group: "travel",
    folder: "Travel",
    tintName: "Indian Railways Cobalt-Blue",
    tintHex: "#213D77",
    causticHex: "#1D4ED8",
    notes: "Rich Indian Railways cobalt-blue thick crystal squircle suspending a crisp sculpted porcelain-white interlocking winged-rail crest emblem with symmetrical aerodynamic speed wings, central rail-wheel hub, and converging tracks.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_irctc_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_irctc_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1D4ED8" stop-opacity="0.60"/>
      <stop offset="55%" stop-color="#213D77" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#1D4ED8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_irctc_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0B1736" stop-opacity="0.38"/>
      <stop offset="70%" stop-color="#0B1736" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#0B1736" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_irctc_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#152A57" stop-opacity="0.94"/>
      <stop offset="40%" stop-color="#213D77" stop-opacity="0.88"/>
      <stop offset="76%" stop-color="#1D4ED8" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#172E61" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_irctc_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#93C5FD" stop-opacity="0.56"/>
      <stop offset="48%" stop-color="#3B82F6" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0.18"/>
    </radialGradient>
    <linearGradient id="ic_irctc_rear" x1="15%" y1="15%" x2="85%" y2="85%">
      <stop offset="0%" stop-color="#EFF6FF" stop-opacity="0.20"/>
      <stop offset="55%" stop-color="#DBEAFE" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#0B1736" stop-opacity="0.18"/>
    </linearGradient>
    <linearGradient id="ic_irctc_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="62%" stop-color="#EFF6FF"/>
      <stop offset="100%" stop-color="#BFDBFE"/>
    </linearGradient>
    <linearGradient id="ic_irctc_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.60"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_irctc_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#0B1736" stop-opacity="0.80"/>
      <stop offset="34%" stop-color="#1E40AF" stop-opacity="0.56"/>
      <stop offset="70%" stop-color="#93C5FD" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_irctc_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="28%" stop-color="#93C5FD" stop-opacity="0.56"/>
      <stop offset="66%" stop-color="#60A5FA" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_irctc_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0B1736" stop-opacity="0.30"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#DBEAFE" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_irctc_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_irctc_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_irctc_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_irctc_contact)"/>
  <g clip-path="url(#ic_irctc_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_irctc_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_irctc_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="url(#ic_irctc_rear)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#13254D" stroke-opacity="0.34" stroke-width="5"/>
    <g transform="translate(2.4,4.2)" filter="url(#ic_irctc_gshadow)" opacity="0.46">
      <circle cx="60" cy="52" r="14.5" fill="none" stroke="#081229" stroke-width="5.0"/>
      <path d="M54 45.5 L67 45.5 L53 58.5 L66 58.5" fill="none" stroke="#081229" stroke-width="4.0" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M24 41.5 L44.5 41.5 M28 49.5 L42.5 49.5 M33 57.5 L44.0 57.5" fill="none" stroke="#081229" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M75.5 41.5 L96 41.5 M77.5 49.5 L92 49.5 M76.0 57.5 L87 57.5" fill="none" stroke="#081229" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M42.5 87 L54.5 67.5 M77.5 87 L65.5 67.5 M46.5 79.5 L73.5 79.5 M41.5 86 L78.5 86" fill="none" stroke="#081229" stroke-width="4.2" stroke-linecap="round"/>
    </g>
    <path d="M24 41.5 L44.5 41.5 M28 49.5 L42.5 49.5 M33 57.5 L44.0 57.5" fill="none" stroke="url(#ic_irctc_glyph)" stroke-width="4.4" stroke-linecap="round"/>
    <path d="M75.5 41.5 L96 41.5 M77.5 49.5 L92 49.5 M76.0 57.5 L87 57.5" fill="none" stroke="url(#ic_irctc_glyph)" stroke-width="4.4" stroke-linecap="round"/>
    <circle cx="60" cy="52" r="14.5" fill="#1E3A8A" fill-opacity="0.35" stroke="url(#ic_irctc_glyph)" stroke-width="4.8"/>
    <path d="M54 45.5 L67 45.5 L53 58.5 L66 58.5" fill="none" stroke="url(#ic_irctc_glyph)" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M42.5 87 L54.5 67.5 M77.5 87 L65.5 67.5 M46.5 79.5 L73.5 79.5 M41.5 86 L78.5 86" fill="none" stroke="url(#ic_irctc_glyph)" stroke-width="4.0" stroke-linecap="round"/>
    <path d="M49 43.2 A13.5 13.5 0 0 1 68.5 40.5" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.90"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_irctc_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_irctc_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_irctc_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_irctc_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_irctc_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_irctc_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 8. Skyscanner — Folder: Travel
   * ------------------------------------------------------------------------ */
  {
    id: "skyscanner",
    pkg: "net.skyscanner.android.main",
    name: "Skyscanner",
    group: "travel",
    folder: "Travel",
    tintName: "Skyscanner Sky-Blue",
    tintHex: "#0770E3",
    causticHex: "#38BDF8",
    notes: "Iconic Skyscanner sky-blue thick molded crystal cube with sculpted glossy porcelain-white sunburst rising dome, five symmetrically fanned capsule rays, curved horizon arc, and luminous azure floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_skyscanner_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_skyscanner_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0770E3" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#0770E3" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_skyscanner_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0C2D6B" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#0C2D6B" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#0C2D6B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_skyscanner_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#055AC2" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#0770E3" stop-opacity="0.86"/>
      <stop offset="76%" stop-color="#38BDF8" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#0284C7" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_skyscanner_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#E0F2FE" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#7DD3FC" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#075985" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_skyscanner_rear" x1="15%" y1="15%" x2="85%" y2="85%">
      <stop offset="0%" stop-color="#F0F9FF" stop-opacity="0.22"/>
      <stop offset="55%" stop-color="#E0F2FE" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0C4A6E" stop-opacity="0.16"/>
    </linearGradient>
    <linearGradient id="ic_skyscanner_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="62%" stop-color="#F0F9FF"/>
      <stop offset="100%" stop-color="#BAE6FD"/>
    </linearGradient>
    <linearGradient id="ic_skyscanner_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.64"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_skyscanner_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#0C387A" stop-opacity="0.76"/>
      <stop offset="34%" stop-color="#0770E3" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#BAE6FD" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_skyscanner_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#BAE6FD" stop-opacity="0.60"/>
      <stop offset="66%" stop-color="#38BDF8" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_skyscanner_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0C387A" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#E0F2FE" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_skyscanner_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_skyscanner_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_skyscanner_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_skyscanner_contact)"/>
  <g clip-path="url(#ic_skyscanner_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_skyscanner_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_skyscanner_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="url(#ic_skyscanner_rear)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0550AD" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.4,4.2)" filter="url(#ic_skyscanner_gshadow)" opacity="0.42">
      <line x1="60" y1="49" x2="60" y2="35" stroke="#082F6B" stroke-width="6.4" stroke-linecap="round"/>
      <line x1="47.8" y1="53.5" x2="40.2" y2="42.2" stroke="#082F6B" stroke-width="6.4" stroke-linecap="round"/>
      <line x1="72.2" y1="53.5" x2="79.8" y2="42.2" stroke="#082F6B" stroke-width="6.4" stroke-linecap="round"/>
      <line x1="39.5" y1="62.8" x2="27.2" y2="57.0" stroke="#082F6B" stroke-width="6.4" stroke-linecap="round"/>
      <line x1="80.5" y1="62.8" x2="92.8" y2="57.0" stroke="#082F6B" stroke-width="6.4" stroke-linecap="round"/>
      <path d="M43.5 72.5 A16.5 16.5 0 0 1 76.5 72.5 Q60 67.5 43.5 72.5 Z" fill="#082F6B"/>
      <path d="M27.5 80.5 Q60 69.5 92.5 80.5" fill="none" stroke="#082F6B" stroke-width="5.2" stroke-linecap="round"/>
    </g>
    <line x1="60" y1="49" x2="60" y2="35" stroke="url(#ic_skyscanner_glyph)" stroke-width="6.2" stroke-linecap="round"/>
    <line x1="47.8" y1="53.5" x2="40.2" y2="42.2" stroke="url(#ic_skyscanner_glyph)" stroke-width="6.2" stroke-linecap="round"/>
    <line x1="72.2" y1="53.5" x2="79.8" y2="42.2" stroke="url(#ic_skyscanner_glyph)" stroke-width="6.2" stroke-linecap="round"/>
    <line x1="39.5" y1="62.8" x2="27.2" y2="57.0" stroke="url(#ic_skyscanner_glyph)" stroke-width="6.2" stroke-linecap="round"/>
    <line x1="80.5" y1="62.8" x2="92.8" y2="57.0" stroke="url(#ic_skyscanner_glyph)" stroke-width="6.2" stroke-linecap="round"/>
    <path d="M43.5 72.5 A16.5 16.5 0 0 1 76.5 72.5 Q60 67.5 43.5 72.5 Z" fill="url(#ic_skyscanner_glyph)" stroke="#FFFFFF" stroke-width="1.1" stroke-linejoin="round"/>
    <path d="M27.5 80.5 Q60 69.5 92.5 80.5" fill="none" stroke="url(#ic_skyscanner_glyph)" stroke-width="5.0" stroke-linecap="round"/>
    <path d="M47.2 67.4 A14.2 14.2 0 0 1 68.4 60.8" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.94"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_skyscanner_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_skyscanner_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_skyscanner_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_skyscanner_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_skyscanner_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_skyscanner_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 9. Airbnb — Folder: Travel
   * ------------------------------------------------------------------------ */
  {
    id: "airbnb",
    pkg: "com.airbnb.android",
    name: "Airbnb",
    group: "travel",
    folder: "Travel",
    tintName: "Airbnb Rausch Coral-Pink",
    tintHex: "#FF385C",
    causticHex: "#FB7185",
    notes: "Iconic Airbnb Rausch coral-pink thick molded crystal block suspending a crisp sculpted porcelain-white continuous-loop Bélo heart-pin emblem with rose-crimson internal depth shadow and coral floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_airbnb_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_airbnb_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FF385C" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#FB7185" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#FF385C" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_airbnb_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#4C0519" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#4C0519" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#4C0519" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_airbnb_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#E11D48" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#FF385C" stop-opacity="0.86"/>
      <stop offset="76%" stop-color="#FB7185" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#F43F5E" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_airbnb_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FFE4E6" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FDA4AF" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#881337" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_airbnb_rear" x1="15%" y1="15%" x2="85%" y2="85%">
      <stop offset="0%" stop-color="#FFF1F2" stop-opacity="0.22"/>
      <stop offset="55%" stop-color="#FFE4E6" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#881337" stop-opacity="0.16"/>
    </linearGradient>
    <linearGradient id="ic_airbnb_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="62%" stop-color="#FFF1F2"/>
      <stop offset="100%" stop-color="#FECDD3"/>
    </linearGradient>
    <linearGradient id="ic_airbnb_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_airbnb_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#881337" stop-opacity="0.74"/>
      <stop offset="34%" stop-color="#E11D48" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#FDA4AF" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_airbnb_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#FECDD3" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#FB7185" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_airbnb_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#881337" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFE4E6" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_airbnb_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_airbnb_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_airbnb_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_airbnb_contact)"/>
  <g clip-path="url(#ic_airbnb_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_airbnb_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_airbnb_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="url(#ic_airbnb_rear)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#BE123C" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_airbnb_gshadow)" opacity="0.42">
      <path d="M60 75.5 C54.5 82.8 46.8 86.5 40.2 84.2 C33.5 81.8 31.2 74.2 34.6 66.2 L48.2 38.2 C51.4 31.6 55.6 29.2 60 29.2 C64.4 29.2 68.6 31.6 71.8 38.2 L85.4 66.2 C88.8 74.2 86.5 81.8 79.8 84.2 C73.2 86.5 65.5 82.8 60 75.5 Z" fill="none" stroke="#881337" stroke-width="6.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M60 75.5 C54.2 68.2 50.8 61.8 50.8 56.2 C50.8 50.8 54.9 46.8 60 46.8 C65.1 46.8 69.2 50.8 69.2 56.2 C69.2 61.8 65.8 68.2 60 75.5 Z" fill="none" stroke="#881337" stroke-width="6.2" stroke-linejoin="round"/>
    </g>
    <path d="M60 75.5 C54.5 82.8 46.8 86.5 40.2 84.2 C33.5 81.8 31.2 74.2 34.6 66.2 L48.2 38.2 C51.4 31.6 55.6 29.2 60 29.2 C64.4 29.2 68.6 31.6 71.8 38.2 L85.4 66.2 C88.8 74.2 86.5 81.8 79.8 84.2 C73.2 86.5 65.5 82.8 60 75.5 Z" fill="none" stroke="url(#ic_airbnb_glyph)" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M60 75.5 C54.2 68.2 50.8 61.8 50.8 56.2 C50.8 50.8 54.9 46.8 60 46.8 C65.1 46.8 69.2 50.8 69.2 56.2 C69.2 61.8 65.8 68.2 60 75.5 Z" fill="none" stroke="url(#ic_airbnb_glyph)" stroke-width="6.0" stroke-linejoin="round"/>
    <path d="M49.5 39.2 C52.4 33.4 56 30.8 60 30.8 C62.8 30.8 65.4 32.0 67.6 34.8" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.94"/>
    <path d="M52.5 55.8 C52.6 51.6 55.8 48.4 60 48.4" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.88"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_airbnb_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_airbnb_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_airbnb_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_airbnb_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_airbnb_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_airbnb_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 10. BikePhone — Folder: Travel (Custom User App — APK res/Ki.xml Exact Vector)
   * ------------------------------------------------------------------------ */
  {
    id: "bikephone",
    pkg: "com.bikephone.companion",
    name: "BikePhone",
    group: "travel",
    folder: "Travel",
    tintName: "Smoked Espresso-Titanium",
    tintHex: "#23211E",
    causticHex: "#F59E0B",
    notes: "Custom BikePhone companion app faithfully recreating its exact APK res/Ki.xml vector paths (handlebar phone + speaker bar, twin wireless signal arcs, right companion phone) scaled proportionally inside warm dark smoked-espresso-titanium glass with luminous warm-ivory #F5F2EC strokes and subtle amber wireless signal glow.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_bikephone_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_bikephone_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.44"/>
      <stop offset="55%" stop-color="#78716C" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#23211E" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_bikephone_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0C0A09" stop-opacity="0.44"/>
      <stop offset="70%" stop-color="#1C1917" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#0C0A09" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_bikephone_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#3A3630" stop-opacity="0.95"/>
      <stop offset="36%" stop-color="#292622" stop-opacity="0.94"/>
      <stop offset="74%" stop-color="#23211E" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#181614" stop-opacity="0.97"/>
    </linearGradient>
    <radialGradient id="ic_bikephone_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FDE68A" stop-opacity="0.26"/>
      <stop offset="48%" stop-color="#78716C" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#0C0A09" stop-opacity="0.22"/>
    </radialGradient>
    <radialGradient id="ic_bikephone_signalAura" cx="56%" cy="50%" r="32%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.42"/>
      <stop offset="55%" stop-color="#FBBF24" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_bikephone_ivory" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="55%" stop-color="#F5F2EC"/>
      <stop offset="100%" stop-color="#E7E0D3"/>
    </linearGradient>
    <linearGradient id="ic_bikephone_amberArc" x1="10%" y1="10%" x2="90%" y2="90%">
      <stop offset="0%" stop-color="#FEF3C7"/>
      <stop offset="52%" stop-color="#FBBF24"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="ic_bikephone_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="46%" stop-color="#F5F2EC" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_bikephone_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#0C0A09" stop-opacity="0.88"/>
      <stop offset="34%" stop-color="#57534E" stop-opacity="0.68"/>
      <stop offset="70%" stop-color="#D6D3D1" stop-opacity="0.80"/>
      <stop offset="100%" stop-color="#FFFBEB" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_bikephone_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="32%" stop-color="#A8A29E" stop-opacity="0.48"/>
      <stop offset="68%" stop-color="#FCD34D" stop-opacity="0.40"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_bikephone_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0C0A09" stop-opacity="0.44"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FEF3C7" stop-opacity="0.56"/>
    </linearGradient>
    <filter id="ic_bikephone_gshadow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_bikephone_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_bikephone_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_bikephone_contact)"/>
  <g clip-path="url(#ic_bikephone_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_bikephone_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_bikephone_bloom)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_bikephone_signalAura)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#F5F2EC" fill-opacity="0.06"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0C0A09" stroke-opacity="0.38" stroke-width="5"/>
    <g transform="translate(-4.9, -7.2) scale(1.32)" filter="url(#ic_bikephone_gshadow)" opacity="0.58">
      <path d="M31 38H41A5 5 0 0 1 46 43V65A5 5 0 0 1 41 70H31A5 5 0 0 1 26 65V43A5 5 0 0 1 31 38Z" fill="none" stroke="#000000" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M32 43H40" fill="none" stroke="#000000" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M50.2 49.8A6 6 0 0 1 50.2 58.2" fill="none" stroke="#000000" stroke-width="3.0" stroke-linecap="round"/>
      <path d="M53.8 46.2A11 11 0 0 1 53.8 61.8" fill="none" stroke="#000000" stroke-width="3.0" stroke-linecap="round"/>
      <path d="M67.5 42H72.5A3.5 3.5 0 0 1 76 45.5V58.5A3.5 3.5 0 0 1 72.5 62H67.5A3.5 3.5 0 0 1 64 58.5V45.5A3.5 3.5 0 0 1 67.5 42Z" fill="none" stroke="#000000" stroke-width="3.4" stroke-linejoin="round"/>
    </g>
    <g transform="translate(-7.32, -11.28) scale(1.32)">
      <path d="M31 38H41A5 5 0 0 1 46 43V65A5 5 0 0 1 41 70H31A5 5 0 0 1 26 65V43A5 5 0 0 1 31 38Z" fill="#F5F2EC" fill-opacity="0.11" stroke="url(#ic_bikephone_ivory)" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M32 43H40" fill="none" stroke="url(#ic_bikephone_ivory)" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M50.2 49.8A6 6 0 0 1 50.2 58.2" fill="none" stroke="url(#ic_bikephone_amberArc)" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M53.8 46.2A11 11 0 0 1 53.8 61.8" fill="none" stroke="url(#ic_bikephone_amberArc)" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M67.5 42H72.5A3.5 3.5 0 0 1 76 45.5V58.5A3.5 3.5 0 0 1 72.5 62H67.5A3.5 3.5 0 0 1 64 58.5V45.5A3.5 3.5 0 0 1 67.5 42Z" fill="#F5F2EC" fill-opacity="0.11" stroke="url(#ic_bikephone_ivory)" stroke-width="3.2" stroke-linejoin="round"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_bikephone_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_bikephone_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_bikephone_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_bikephone_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_bikephone_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_bikephone_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 11. Uber — Folder: Cabs
   * ------------------------------------------------------------------------ */
  {
    id: "uber",
    pkg: "com.ubercab",
    name: "Uber",
    group: "travel",
    folder: "Cabs",
    tintName: "Smoked Obsidian-Graphite",
    tintHex: "#0B0C10",
    causticHex: "#64748B",
    notes: "Sleek smoked-obsidian thick crystal block with cool graphite-silver refraction, bold sculpted brushed-white architectural 'U' monogram over a precision horizontal ride-bar, and muted slate floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_uber_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_uber_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.46"/>
      <stop offset="55%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#0B0C10" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_uber_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.46"/>
      <stop offset="70%" stop-color="#020617" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_uber_body" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#272D3B" stop-opacity="0.95"/>
      <stop offset="34%" stop-color="#171B24" stop-opacity="0.95"/>
      <stop offset="70%" stop-color="#0F1117" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#0B0C10" stop-opacity="0.98"/>
    </linearGradient>
    <radialGradient id="ic_uber_bloom" cx="76%" cy="86%" r="64%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.28"/>
      <stop offset="52%" stop-color="#475569" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0.24"/>
    </radialGradient>
    <linearGradient id="ic_uber_glyph" x1="14%" y1="8%" x2="86%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="55%" stop-color="#F1F5F9"/>
      <stop offset="100%" stop-color="#CBD5E1"/>
    </linearGradient>
    <linearGradient id="ic_uber_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="46%" stop-color="#E2E8F0" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_uber_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.90"/>
      <stop offset="34%" stop-color="#475569" stop-opacity="0.68"/>
      <stop offset="70%" stop-color="#CBD5E1" stop-opacity="0.80"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_uber_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="32%" stop-color="#94A3B8" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#CBD5E1" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_uber_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.46"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#E2E8F0" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_uber_gshadow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="2.8"/>
    </filter>
    <filter id="ic_uber_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_uber_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_uber_contact)"/>
  <g clip-path="url(#ic_uber_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_uber_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_uber_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.05"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#020617" stroke-opacity="0.42" stroke-width="5"/>
    <g transform="translate(2.6,4.4)" filter="url(#ic_uber_gshadow)" opacity="0.64">
      <path d="M39 32 L39 55 C39 67.8 48.2 76.5 60 76.5 C71.8 76.5 81 67.8 81 55 L81 32" fill="none" stroke="#000000" stroke-width="10.8" stroke-linecap="round"/>
      <rect x="35" y="84.5" width="50" height="5.6" rx="2.8" fill="#000000"/>
    </g>
    <path d="M39 32 L39 55 C39 67.8 48.2 76.5 60 76.5 C71.8 76.5 81 67.8 81 55 L81 32" fill="none" stroke="url(#ic_uber_glyph)" stroke-width="10.6" stroke-linecap="round"/>
    <path d="M36.5 32.5 L36.5 54.5 C36.5 65.8 44.2 73.5 54.5 74.8" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.92"/>
    <path d="M78.5 32.5 L78.5 54.5" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.80"/>
    <rect x="35" y="84.5" width="50" height="5.6" rx="2.8" fill="url(#ic_uber_glyph)" stroke="#FFFFFF" stroke-width="0.7" stroke-opacity="0.86"/>
    <path d="M38 86.2 L82 86.2" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.90"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_uber_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_uber_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_uber_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_uber_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_uber_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_uber_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 12. Namma Yatri — Folder: Cabs
   * ------------------------------------------------------------------------ */
  {
    id: "namma_yatri",
    pkg: "in.juspay.nammayatri",
    name: "Namma Yatri",
    group: "travel",
    folder: "Cabs",
    tintName: "Bengaluru Auto-Yellow & Green",
    tintHex: "#FACC15",
    causticHex: "#F59E0B",
    notes: "Vibrant Bengaluru auto-yellow thick crystal squircle with subtle emerald refraction, suspending a sculpted deep forest-green geometric auto-rickshaw emblem featuring a crisp 'Y' windshield pillar, glowing central headlight, and golden-amber floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_namma_yatri_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_namma_yatri_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#FACC15" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_namma_yatri_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#451A03" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#451A03" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#451A03" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_namma_yatri_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#EAB308" stop-opacity="0.93"/>
      <stop offset="40%" stop-color="#FACC15" stop-opacity="0.88"/>
      <stop offset="76%" stop-color="#FDE047" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_namma_yatri_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FEF9C3" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#4ADE80" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#B45309" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_namma_yatri_green" x1="14%" y1="8%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#15803D"/>
      <stop offset="48%" stop-color="#065F46"/>
      <stop offset="100%" stop-color="#064E3B"/>
    </linearGradient>
    <linearGradient id="ic_namma_yatri_windshield" x1="15%" y1="10%" x2="85%" y2="90%">
      <stop offset="0%" stop-color="#FEF9C3" stop-opacity="0.95"/>
      <stop offset="60%" stop-color="#FDE047" stop-opacity="0.82"/>
      <stop offset="100%" stop-color="#FACC15" stop-opacity="0.88"/>
    </linearGradient>
    <radialGradient id="ic_namma_yatri_lamp" cx="38%" cy="34%" r="68%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="55%" stop-color="#FEF9C3"/>
      <stop offset="100%" stop-color="#FDE047"/>
    </radialGradient>
    <linearGradient id="ic_namma_yatri_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.66"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_namma_yatri_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#92400E" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#D97706" stop-opacity="0.52"/>
      <stop offset="70%" stop-color="#FEF08A" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_namma_yatri_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#FEF08A" stop-opacity="0.60"/>
      <stop offset="66%" stop-color="#F59E0B" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_namma_yatri_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#78350F" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FEF9C3" stop-opacity="0.64"/>
    </linearGradient>
    <filter id="ic_namma_yatri_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_namma_yatri_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_namma_yatri_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_namma_yatri_contact)"/>
  <g clip-path="url(#ic_namma_yatri_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_namma_yatri_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_namma_yatri_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#CA8A04" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_namma_yatri_gshadow)" opacity="0.38">
      <path d="M36 47 C36 33.5 46 28.5 60 28.5 C74 28.5 84 33.5 84 47 L86 58 L34 58 Z" fill="#451A03"/>
      <rect x="30" y="56" width="60" height="23" rx="8.5" fill="#451A03"/>
      <rect x="36" y="77" width="9.5" height="12.5" rx="4.2" fill="#451A03"/>
      <rect x="74.5" y="77" width="9.5" height="12.5" rx="4.2" fill="#451A03"/>
    </g>
    <rect x="36" y="76.5" width="9.5" height="12.5" rx="4.2" fill="#0F172A"/>
    <rect x="74.5" y="76.5" width="9.5" height="12.5" rx="4.2" fill="#0F172A"/>
    <path d="M36 47 C36 33.5 46 28.5 60 28.5 C74 28.5 84 33.5 84 47 L86 58 L34 58 Z" fill="url(#ic_namma_yatri_green)" stroke="#4ADE80" stroke-width="1.1" stroke-opacity="0.52"/>
    <path d="M42.5 46.5 C42.5 38.5 49.2 35.5 60 35.5 C70.8 35.5 77.5 38.5 77.5 46.5 L78.8 54 L41.2 54 Z" fill="url(#ic_namma_yatri_windshield)"/>
    <path d="M51.5 39.2 L60 47.2 L68.5 39.2 M60 47.2 L60 54.5" fill="none" stroke="#064E3B" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="30" y="56" width="60" height="23" rx="8.5" fill="url(#ic_namma_yatri_green)" stroke="#86EFAC" stroke-width="1.1" stroke-opacity="0.58"/>
    <path d="M38 58.2 L82 58.2" fill="none" stroke="#BBF7D0" stroke-width="1.3" stroke-linecap="round" opacity="0.62"/>
    <circle cx="60" cy="67.5" r="6.2" fill="#022C22"/>
    <circle cx="60" cy="67.5" r="4.8" fill="url(#ic_namma_yatri_lamp)" stroke="#FFFFFF" stroke-width="0.9"/>
    <circle cx="39.2" cy="67.5" r="2.7" fill="#FDE047"/>
    <circle cx="80.8" cy="67.5" r="2.7" fill="#FDE047"/>
    <path d="M43.5 32.5 C48.5 30.2 54.2 29.6 60 29.6 C65.8 29.6 71.5 30.2 76.5 32.5" fill="none" stroke="#86EFAC" stroke-width="1.4" stroke-linecap="round" opacity="0.72"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_namma_yatri_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_namma_yatri_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_namma_yatri_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_namma_yatri_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_namma_yatri_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_namma_yatri_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 13. Rapido — Folder: Cabs
   * ------------------------------------------------------------------------ */
  {
    id: "rapido",
    pkg: "com.rapido.passenger",
    name: "Rapido",
    group: "travel",
    folder: "Cabs",
    tintName: "Rapido Electric-Yellow",
    tintHex: "#F9C935",
    causticHex: "#FACC15",
    notes: "Iconic Rapido electric-yellow thick molded crystal squircle suspending a sculpted matte-obsidian dynamic winged bike-helmet emblem with aerodynamic visor gleam, three speed-wing blades, speed-'r' cheek cut, and golden floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_rapido_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_rapido_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FACC15" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#F9C935" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#FACC15" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_rapido_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#422006" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#422006" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#422006" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_rapido_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#F5B81D" stop-opacity="0.93"/>
      <stop offset="40%" stop-color="#F9C935" stop-opacity="0.88"/>
      <stop offset="76%" stop-color="#FDE047" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#EAB308" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_rapido_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FEF9C3" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FDE047" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#A16207" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_rapido_helmet" x1="14%" y1="8%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#3F3F46"/>
      <stop offset="38%" stop-color="#18181B"/>
      <stop offset="100%" stop-color="#09090B"/>
    </linearGradient>
    <linearGradient id="ic_rapido_visor" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="52%" stop-color="#FEF08A"/>
      <stop offset="100%" stop-color="#F9C935"/>
    </linearGradient>
    <linearGradient id="ic_rapido_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.66"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_rapido_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#854D0E" stop-opacity="0.74"/>
      <stop offset="34%" stop-color="#CA8A04" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#FEF08A" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_rapido_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#FEF08A" stop-opacity="0.60"/>
      <stop offset="66%" stop-color="#FACC15" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_rapido_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#713F12" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FEF9C3" stop-opacity="0.64"/>
    </linearGradient>
    <filter id="ic_rapido_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_rapido_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_rapido_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_rapido_contact)"/>
  <g clip-path="url(#ic_rapido_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_rapido_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_rapido_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#CA8A04" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_rapido_gshadow)" opacity="0.38">
      <path d="M48 37 C56 31.5 70 31.5 79 38.5 C86.5 44.5 90.5 54 90 64 C89.5 72 84.5 79 76.5 81.5 L50.5 81.5 C44.5 81.5 40.5 77 40.5 71 L40.5 54.5 C40.5 47 43 40.5 48 37 Z" fill="#422006"/>
      <path d="M25.5 47 L42 47 M21.5 56.5 L40 56.5 M26.5 66 L41 66" fill="none" stroke="#422006" stroke-width="5.2" stroke-linecap="round"/>
    </g>
    <path d="M25.5 47 L42 47 M21.5 56.5 L40 56.5 M26.5 66 L41 66" fill="none" stroke="url(#ic_rapido_helmet)" stroke-width="5.0" stroke-linecap="round"/>
    <path d="M48 37 C56 31.5 70 31.5 79 38.5 C86.5 44.5 90.5 54 90 64 C89.5 72 84.5 79 76.5 81.5 L50.5 81.5 C44.5 81.5 40.5 77 40.5 71 L40.5 54.5 C40.5 47 43 40.5 48 37 Z" fill="url(#ic_rapido_helmet)" stroke="#52525B" stroke-width="1.15" stroke-linejoin="round"/>
    <path d="M64.5 48.5 L85.5 48.5 C87.8 53.2 87.8 59.5 85.0 63.5 L66.5 63.5 C61.8 63.5 59.5 59.5 60.0 54.8 C60.5 51.0 62.2 48.5 64.5 48.5 Z" fill="url(#ic_rapido_visor)" stroke="#FFFFFF" stroke-width="0.95" stroke-linejoin="round"/>
    <path d="M64.8 51.6 L82.2 51.6" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.92"/>
    <path d="M49.5 74.5 L49.5 62.5 C49.5 58.2 52.8 55.8 57.2 55.8" fill="none" stroke="#F9C935" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M51 39.2 C57.5 34.8 68 34.8 75.5 39.5" fill="none" stroke="#A1A1AA" stroke-width="1.6" stroke-linecap="round" opacity="0.72"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_rapido_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_rapido_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_rapido_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_rapido_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_rapido_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_rapido_outerRim)" stroke-width="1.7"/>
</svg>`
  }
];
