/* ============================================================================
 * Obsidian Launcher — Theme #1: Encased Thick Glass
 * App Drawer Batch 1 — ColorOS & System Utilities (17 Hand-Crafted SVGs)
 *
 * Schema per entry:
 *   { id, pkg, [component], name, group, folder, tintName, tintHex, causticHex, notes, svg }
 *
 * Note: contacts_coloros uses pkg: null + component alias so it does NOT
 *       override com.android.contacts -> phone.
 *
 * All SVG <defs> IDs are uniquely prefixed with ic_<id>_.
 * Uniform 104x104 squircle (x=8, y=8, rx=26) in viewBox="0 0 120 120".
 * 3-stroke unclipped double-bevel rims (3.0 / 1.05 / 1.7).
 * Feathered Gaussian-blurred corner bevel blooms (specblur stdDeviation=2.0).
 * Zero <text>, zero <image>, zero external URLs, zero data URIs.
 * ============================================================================ */

window.THICK_GLASS_DRAWER_COLOROS = [
  /* --------------------------------------------------------------------------
   * 1. Calculator — com.coloros.calculator
   * ------------------------------------------------------------------------ */
  {
    id: "calculator",
    pkg: "com.coloros.calculator",
    name: "Calculator",
    group: "coloros_utilities",
    folder: null,
    tintName: "Graphite Amber",
    tintHex: "#334155",
    causticHex: "#F59E0B",
    notes: "Matches com.coloros.calculator: smoked graphite optical glass housing a crisp 2x2 circular key matrix (+, −, ×) in brushed slate and a glowing amber-orange '=' disc.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_calculator_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_calculator_caustic" cx="56%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.52"/>
      <stop offset="52%" stop-color="#475569" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_calculator_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.46"/>
      <stop offset="70%" stop-color="#020617" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_calculator_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#475569"/>
      <stop offset="46%" stop-color="#334155"/>
      <stop offset="82%" stop-color="#1E293B"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
    <radialGradient id="ic_calculator_bloom" cx="76%" cy="76%" r="54%">
      <stop offset="0%" stop-color="#F97316" stop-opacity="0.36"/>
      <stop offset="52%" stop-color="#334155" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_calculator_btn" x1="15%" y1="10%" x2="85%" y2="90%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.92"/>
      <stop offset="55%" stop-color="#475569" stop-opacity="0.90"/>
      <stop offset="100%" stop-color="#334155" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_calculator_eq" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FDBA74"/>
      <stop offset="32%" stop-color="#FB923C"/>
      <stop offset="72%" stop-color="#F97316"/>
      <stop offset="100%" stop-color="#EA580C"/>
    </linearGradient>
    <linearGradient id="ic_calculator_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.38"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_calculator_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.62"/>
      <stop offset="42%" stop-color="#475569" stop-opacity="0.44"/>
      <stop offset="78%" stop-color="#F97316" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <linearGradient id="ic_calculator_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.74"/>
      <stop offset="34%" stop-color="#CBD5E1" stop-opacity="0.30"/>
      <stop offset="72%" stop-color="#FDBA74" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.64"/>
    </linearGradient>
    <linearGradient id="ic_calculator_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.32"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.40"/>
    </linearGradient>
    <filter id="ic_calculator_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.2"/>
    </filter>
    <filter id="ic_calculator_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_calculator_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_calculator_contact)"/>
  <g clip-path="url(#ic_calculator_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_calculator_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_calculator_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.06"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#020617" stroke-opacity="0.34" stroke-width="5"/>
    <g transform="translate(1.8,3.2)" filter="url(#ic_calculator_gshadow)" opacity="0.44">
      <circle cx="39.5" cy="39.5" r="16.5" fill="#020617"/>
      <circle cx="80.5" cy="39.5" r="16.5" fill="#020617"/>
      <circle cx="39.5" cy="80.5" r="16.5" fill="#020617"/>
      <circle cx="80.5" cy="80.5" r="16.5" fill="#020617"/>
    </g>
    <circle cx="39.5" cy="39.5" r="16.5" fill="url(#ic_calculator_btn)" stroke="#94A3B8" stroke-opacity="0.38" stroke-width="0.9"/>
    <circle cx="80.5" cy="39.5" r="16.5" fill="url(#ic_calculator_btn)" stroke="#94A3B8" stroke-opacity="0.38" stroke-width="0.9"/>
    <circle cx="39.5" cy="80.5" r="16.5" fill="url(#ic_calculator_btn)" stroke="#94A3B8" stroke-opacity="0.38" stroke-width="0.9"/>
    <circle cx="80.5" cy="80.5" r="16.5" fill="url(#ic_calculator_eq)" stroke="#FFEDD5" stroke-opacity="0.65" stroke-width="1.0"/>
    <g stroke="#FFFFFF" stroke-width="3.8" stroke-linecap="round">
      <line x1="32" y1="39.5" x2="47" y2="39.5"/>
      <line x1="39.5" y1="32" x2="39.5" y2="47"/>
      <line x1="73" y1="39.5" x2="88" y2="39.5"/>
      <line x1="34" y1="75" x2="45" y2="86"/>
      <line x1="45" y1="75" x2="34" y2="86"/>
      <line x1="73" y1="76.2" x2="88" y2="76.2"/>
      <line x1="73" y1="84.8" x2="88" y2="84.8"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_calculator_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_calculator_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.32" filter="url(#ic_calculator_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_calculator_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_calculator_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_calculator_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 2. Calendar — com.oplus.calendar
   * ------------------------------------------------------------------------ */
  {
    id: "calendar_coloros",
    pkg: "com.oplus.calendar",
    name: "Calendar",
    group: "coloros_utilities",
    folder: null,
    tintName: "Pearl Cobalt",
    tintHex: "#2563EB",
    causticHex: "#3B82F6",
    notes: "Matches com.oplus.calendar ColorOS Calendar: crisp luminous pearl crystal tile with a muted weekday pill accent bar above bold hand-crafted vector numerals '28' in cobalt blue (zero <text>).",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_calendar_coloros_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_calendar_coloros_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.46"/>
      <stop offset="56%" stop-color="#93C5FD" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#3B82F6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_calendar_coloros_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.30"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_calendar_coloros_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="52%" stop-color="#F8FAFC"/>
      <stop offset="86%" stop-color="#E2E8F0"/>
      <stop offset="100%" stop-color="#CBD5E1"/>
    </linearGradient>
    <radialGradient id="ic_calendar_coloros_bloom" cx="62%" cy="66%" r="60%">
      <stop offset="0%" stop-color="#DBEAFE" stop-opacity="0.58"/>
      <stop offset="55%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0.08"/>
    </radialGradient>
    <linearGradient id="ic_calendar_coloros_num" x1="18%" y1="8%" x2="82%" y2="92%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="38%" stop-color="#3B82F6"/>
      <stop offset="80%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <linearGradient id="ic_calendar_coloros_header" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#94A3B8"/>
      <stop offset="50%" stop-color="#64748B"/>
      <stop offset="100%" stop-color="#94A3B8"/>
    </linearGradient>
    <linearGradient id="ic_calendar_coloros_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_calendar_coloros_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="42%" stop-color="#CBD5E1" stop-opacity="0.60"/>
      <stop offset="78%" stop-color="#60A5FA" stop-opacity="0.68"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_calendar_coloros_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.54"/>
      <stop offset="72%" stop-color="#BFDBFE" stop-opacity="0.56"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_calendar_coloros_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.18"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.74"/>
    </linearGradient>
    <filter id="ic_calendar_coloros_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
    <filter id="ic_calendar_coloros_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_calendar_coloros_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_calendar_coloros_contact)"/>
  <g clip-path="url(#ic_calendar_coloros_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_calendar_coloros_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_calendar_coloros_bloom)"/>
    <rect x="8" y="8" width="104" height="22" fill="#E2E8F0" fill-opacity="0.55"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.22"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#94A3B8" stroke-opacity="0.20" stroke-width="5"/>
    <rect x="44" y="21.5" width="32" height="5.4" rx="2.7" fill="url(#ic_calendar_coloros_header)"/>
    <circle cx="38" cy="24.2" r="2.1" fill="#EF4444" fill-opacity="0.88"/>
    <circle cx="82" cy="24.2" r="2.1" fill="#94A3B8" fill-opacity="0.72"/>
    <line x1="26" y1="34" x2="94" y2="34" stroke="#CBD5E1" stroke-width="1.2" stroke-linecap="round" opacity="0.75"/>
    <g transform="translate(1.8,3.0)" filter="url(#ic_calendar_coloros_gshadow)" opacity="0.26">
      <path d="M29.5 53.5 C29.5 44.8 35.8 40.5 43.8 40.5 C51.6 40.5 57 45.2 57 52.8 C57 59.5 52.8 64.2 46.8 69.2 L38.6 76.2 H55.6" fill="none" stroke="#1E3A8A" stroke-width="8.4" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="77.2" cy="50.5" r="9.6" fill="none" stroke="#1E3A8A" stroke-width="7.8"/>
      <circle cx="77.2" cy="70.8" r="10.8" fill="none" stroke="#1E3A8A" stroke-width="7.8"/>
    </g>
    <path d="M29.5 53.5 C29.5 44.8 35.8 40.5 43.8 40.5 C51.6 40.5 57 45.2 57 52.8 C57 59.5 52.8 64.2 46.8 69.2 L38.6 76.2 H55.6" fill="none" stroke="url(#ic_calendar_coloros_num)" stroke-width="8.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="77.2" cy="50.5" r="9.6" fill="none" stroke="url(#ic_calendar_coloros_num)" stroke-width="7.8"/>
    <circle cx="77.2" cy="70.8" r="10.8" fill="none" stroke="url(#ic_calendar_coloros_num)" stroke-width="7.8"/>
    <path d="M31 50.5 C32 45.2 36.8 41.8 43.8 41.8 C49 41.8 53 44.4 54.4 48.2" fill="none" stroke="#DBEAFE" stroke-width="1.3" stroke-linecap="round" opacity="0.65"/>
    <path d="M70 46.2 C71.6 43 74.2 41.2 77.2 41.2 C80.2 41.2 82.8 43 84.4 46.2" fill="none" stroke="#DBEAFE" stroke-width="1.2" stroke-linecap="round" opacity="0.60"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_calendar_coloros_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.60" filter="url(#ic_calendar_coloros_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.46" filter="url(#ic_calendar_coloros_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_calendar_coloros_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_calendar_coloros_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_calendar_coloros_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 3. Clock — com.coloros.alarmclock
   * ------------------------------------------------------------------------ */
  {
    id: "clock_coloros",
    pkg: "com.coloros.alarmclock",
    name: "Clock",
    group: "coloros_utilities",
    folder: null,
    tintName: "Pearl Crimson",
    tintHex: "#F1F5F9",
    causticHex: "#EF4444",
    notes: "Matches com.coloros.alarmclock: pure luminous pearl crystal housing a precision circular dial with 12 clean tick marks, slim dark hour/minute hands set to 10:09, and a sharp crimson-red second hand.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_clock_coloros_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_clock_coloros_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.40"/>
      <stop offset="50%" stop-color="#EF4444" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_clock_coloros_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.30"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_clock_coloros_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="55%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <radialGradient id="ic_clock_coloros_dial" cx="42%" cy="34%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="78%" stop-color="#F1F5F9"/>
      <stop offset="100%" stop-color="#CBD5E1"/>
    </radialGradient>
    <linearGradient id="ic_clock_coloros_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.76"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_clock_coloros_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="46%" stop-color="#CBD5E1" stop-opacity="0.62"/>
      <stop offset="82%" stop-color="#FFFFFF" stop-opacity="0.90"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_clock_coloros_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="40%" stop-color="#E2E8F0" stop-opacity="0.56"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_clock_coloros_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.18"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.76"/>
    </linearGradient>
    <filter id="ic_clock_coloros_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="1.6"/>
    </filter>
    <filter id="ic_clock_coloros_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_clock_coloros_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_clock_coloros_contact)"/>
  <g clip-path="url(#ic_clock_coloros_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_clock_coloros_body)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#94A3B8" stroke-opacity="0.20" stroke-width="5"/>
    <circle cx="60" cy="60" r="41" fill="url(#ic_clock_coloros_dial)" stroke="#CBD5E1" stroke-width="1.4"/>
    <circle cx="60" cy="60" r="39.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.78" stroke-width="1.0"/>
    <g stroke="#0F172A" stroke-linecap="round">
      <line x1="60" y1="24.5" x2="60" y2="30.5" stroke-width="2.6"/>
      <line x1="95.5" y1="60" x2="89.5" y2="60" stroke-width="2.6"/>
      <line x1="60" y1="95.5" x2="60" y2="89.5" stroke-width="2.6"/>
      <line x1="24.5" y1="60" x2="30.5" y2="60" stroke-width="2.6"/>
    </g>
    <g stroke="#64748B" stroke-width="1.6" stroke-linecap="round" opacity="0.78">
      <line x1="77.8" y1="29.3" x2="75.3" y2="33.5"/>
      <line x1="90.7" y1="42.2" x2="86.5" y2="44.7"/>
      <line x1="90.7" y1="77.8" x2="86.5" y2="75.3"/>
      <line x1="77.8" y1="90.7" x2="75.3" y2="86.5"/>
      <line x1="42.2" y1="90.7" x2="44.7" y2="86.5"/>
      <line x1="29.3" y1="77.8" x2="33.5" y2="75.3"/>
      <line x1="29.3" y1="42.2" x2="33.5" y2="44.7"/>
      <line x1="42.2" y1="29.3" x2="44.7" y2="33.5"/>
    </g>
    <g transform="translate(1.2,2.2)" filter="url(#ic_clock_coloros_gshadow)" opacity="0.28">
      <line x1="60" y1="60" x2="43.5" y2="49.5" stroke="#0F172A" stroke-width="4.4" stroke-linecap="round"/>
      <line x1="60" y1="60" x2="80.5" y2="41.5" stroke="#0F172A" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="56.5" y1="53.5" x2="74.5" y2="86.5" stroke="#0F172A" stroke-width="1.9" stroke-linecap="round"/>
    </g>
    <line x1="60" y1="60" x2="43.5" y2="49.5" stroke="#18181B" stroke-width="4.4" stroke-linecap="round"/>
    <line x1="60" y1="60" x2="80.5" y2="41.5" stroke="#27272A" stroke-width="3.2" stroke-linecap="round"/>
    <line x1="56.5" y1="53.5" x2="74.5" y2="86.5" stroke="#EF4444" stroke-width="1.9" stroke-linecap="round"/>
    <circle cx="60" cy="60" r="4.0" fill="#18181B"/>
    <circle cx="60" cy="60" r="2.2" fill="#EF4444"/>
    <circle cx="60" cy="60" r="0.9" fill="#FFFFFF"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_clock_coloros_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.62" filter="url(#ic_clock_coloros_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.46" filter="url(#ic_clock_coloros_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_clock_coloros_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_clock_coloros_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_clock_coloros_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 4. Compass — com.coloros.compass2
   * ------------------------------------------------------------------------ */
  {
    id: "compass_coloros",
    pkg: "com.coloros.compass2",
    name: "Compass",
    group: "coloros_utilities",
    folder: null,
    tintName: "Obsidian Vermilion",
    tintHex: "#18181B",
    causticHex: "#F97316",
    notes: "Matches com.coloros.compass2: deep smoked obsidian glass dial with crisp concentric calibration ring, subtle degree ticks, and a sharp faceted diagonal compass needle in fiery orange-red and pearl silver.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_compass_coloros_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_compass_coloros_caustic" cx="52%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F97316" stop-opacity="0.50"/>
      <stop offset="52%" stop-color="#EA580C" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#F97316" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_compass_coloros_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.48"/>
      <stop offset="70%" stop-color="#020617" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_compass_coloros_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#3F3F46"/>
      <stop offset="42%" stop-color="#27272A"/>
      <stop offset="78%" stop-color="#18181B"/>
      <stop offset="100%" stop-color="#09090B"/>
    </linearGradient>
    <radialGradient id="ic_compass_coloros_dial" cx="46%" cy="40%" r="58%">
      <stop offset="0%" stop-color="#3F3F46" stop-opacity="0.48"/>
      <stop offset="68%" stop-color="#18181B" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#09090B" stop-opacity="0.92"/>
    </radialGradient>
    <linearGradient id="ic_compass_coloros_northL" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#EA580C"/>
      <stop offset="50%" stop-color="#FB923C"/>
      <stop offset="100%" stop-color="#FDBA74"/>
    </linearGradient>
    <linearGradient id="ic_compass_coloros_northR" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#C2410C"/>
      <stop offset="55%" stop-color="#F97316"/>
      <stop offset="100%" stop-color="#EA580C"/>
    </linearGradient>
    <linearGradient id="ic_compass_coloros_southL" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#CBD5E1"/>
    </linearGradient>
    <linearGradient id="ic_compass_coloros_southR" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#94A3B8"/>
      <stop offset="100%" stop-color="#64748B"/>
    </linearGradient>
    <linearGradient id="ic_compass_coloros_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.34"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_compass_coloros_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#71717A" stop-opacity="0.62"/>
      <stop offset="46%" stop-color="#3F3F46" stop-opacity="0.44"/>
      <stop offset="78%" stop-color="#FB923C" stop-opacity="0.54"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.66"/>
    </linearGradient>
    <linearGradient id="ic_compass_coloros_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.68"/>
      <stop offset="38%" stop-color="#A1A1AA" stop-opacity="0.28"/>
      <stop offset="76%" stop-color="#FDBA74" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.58"/>
    </linearGradient>
    <linearGradient id="ic_compass_coloros_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#09090B" stop-opacity="0.42"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.34"/>
    </linearGradient>
    <filter id="ic_compass_coloros_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_compass_coloros_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_compass_coloros_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_compass_coloros_contact)"/>
  <g clip-path="url(#ic_compass_coloros_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_compass_coloros_body)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#09090B" stroke-opacity="0.46" stroke-width="5"/>
    <circle cx="60" cy="60" r="39" fill="url(#ic_compass_coloros_dial)" stroke="#52525B" stroke-width="1.4"/>
    <circle cx="60" cy="60" r="33.5" fill="none" stroke="#A1A1AA" stroke-opacity="0.34" stroke-width="0.9" stroke-dasharray="1.8 4.4"/>
    <g stroke-linecap="round">
      <line x1="60" y1="22.5" x2="60" y2="27.5" stroke="#FB923C" stroke-width="2.4"/>
      <line x1="97.5" y1="60" x2="92.5" y2="60" stroke="#E4E4E7" stroke-width="2.0" opacity="0.82"/>
      <line x1="60" y1="97.5" x2="60" y2="92.5" stroke="#E4E4E7" stroke-width="2.0" opacity="0.82"/>
      <line x1="22.5" y1="60" x2="27.5" y2="60" stroke="#E4E4E7" stroke-width="2.0" opacity="0.82"/>
    </g>
    <g transform="translate(2.0,3.2) rotate(45 60 60)" filter="url(#ic_compass_coloros_gshadow)" opacity="0.50">
      <polygon points="60,24 68.5,60 60,96 51.5,60" fill="#000000"/>
    </g>
    <g transform="rotate(45 60 60)">
      <polygon points="60,24.5 51.5,60 60,60" fill="url(#ic_compass_coloros_northL)"/>
      <polygon points="60,24.5 68.5,60 60,60" fill="url(#ic_compass_coloros_northR)"/>
      <polygon points="60,95.5 51.5,60 60,60" fill="url(#ic_compass_coloros_southL)"/>
      <polygon points="60,95.5 68.5,60 60,60" fill="url(#ic_compass_coloros_southR)"/>
      <line x1="51.8" y1="60" x2="68.2" y2="60" stroke="#09090B" stroke-opacity="0.28" stroke-width="0.9"/>
    </g>
    <circle cx="60" cy="60" r="4.6" fill="#27272A" stroke="#E4E4E7" stroke-width="1.2"/>
    <circle cx="60" cy="60" r="1.9" fill="#F8FAFC"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_compass_coloros_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.44" filter="url(#ic_compass_coloros_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.28" filter="url(#ic_compass_coloros_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_compass_coloros_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_compass_coloros_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_compass_coloros_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 5. My Files — com.coloros.filemanager
   * ------------------------------------------------------------------------ */
  {
    id: "my_files_coloros",
    pkg: "com.coloros.filemanager",
    name: "My Files",
    group: "coloros_utilities",
    folder: null,
    tintName: "Azure Folder Crystal",
    tintHex: "#2563EB",
    causticHex: "#3B82F6",
    notes: "Matches com.coloros.filemanager: full vibrant sky-to-royal blue optical glass tile suspending a glossy sculpted white-and-azure tabbed folder with tucked paper sheet peek.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_my_files_coloros_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_my_files_coloros_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.62"/>
      <stop offset="56%" stop-color="#60A5FA" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#3B82F6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_my_files_coloros_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#1E3A8A" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_my_files_coloros_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="44%" stop-color="#3B82F6"/>
      <stop offset="82%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <radialGradient id="ic_my_files_coloros_bloom" cx="28%" cy="22%" r="64%">
      <stop offset="0%" stop-color="#BAE6FD" stop-opacity="0.56"/>
      <stop offset="50%" stop-color="#60A5FA" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#1E40AF" stop-opacity="0.12"/>
    </radialGradient>
    <linearGradient id="ic_my_files_coloros_back" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#DBEAFE"/>
      <stop offset="60%" stop-color="#93C5FD"/>
      <stop offset="100%" stop-color="#60A5FA"/>
    </linearGradient>
    <linearGradient id="ic_my_files_coloros_front" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="56%" stop-color="#EFF6FF"/>
      <stop offset="100%" stop-color="#BFDBFE"/>
    </linearGradient>
    <linearGradient id="ic_my_files_coloros_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_my_files_coloros_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#93C5FD" stop-opacity="0.72"/>
      <stop offset="40%" stop-color="#3B82F6" stop-opacity="0.48"/>
      <stop offset="76%" stop-color="#DBEAFE" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_my_files_coloros_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="36%" stop-color="#BFDBFE" stop-opacity="0.48"/>
      <stop offset="74%" stop-color="#93C5FD" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.86"/>
    </linearGradient>
    <linearGradient id="ic_my_files_coloros_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_my_files_coloros_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_my_files_coloros_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_my_files_coloros_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_my_files_coloros_contact)"/>
  <g clip-path="url(#ic_my_files_coloros_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_my_files_coloros_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_my_files_coloros_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#1E3A8A" stroke-opacity="0.24" stroke-width="5"/>
    <g transform="translate(2.0,3.6)" filter="url(#ic_my_files_coloros_gshadow)" opacity="0.34">
      <path d="M26 40 C26 35.6 29.6 32 34 32 H51.5 C54.2 32 56.7 33.4 58.2 35.7 L61.2 40.3 H86 C90.4 40.3 94 43.9 94 48.3 V80 C94 84.4 90.4 88 86 88 H34 C29.6 88 26 84.4 26 80 Z" fill="#1E3A8A"/>
    </g>
    <path d="M26 40 C26 35.6 29.6 32 34 32 H51.5 C54.2 32 56.7 33.4 58.2 35.7 L61.2 40.3 H86 C90.4 40.3 94 43.9 94 48.3 V76 H26 Z" fill="url(#ic_my_files_coloros_back)"/>
    <rect x="31" y="45" width="58" height="12" rx="4" fill="#FFFFFF" fill-opacity="0.88"/>
    <rect x="26" y="49.5" width="68" height="38.5" rx="9" fill="url(#ic_my_files_coloros_front)" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="1.0"/>
    <line x1="36" y1="62" x2="84" y2="62" stroke="#93C5FD" stroke-width="2.4" stroke-linecap="round" opacity="0.58"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_my_files_coloros_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.56" filter="url(#ic_my_files_coloros_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.38" filter="url(#ic_my_files_coloros_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_my_files_coloros_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_my_files_coloros_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_my_files_coloros_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 6. Photos — com.coloros.gallery3d
   * ------------------------------------------------------------------------ */
  {
    id: "photos_coloros",
    pkg: "com.coloros.gallery3d",
    name: "Photos",
    group: "coloros_utilities",
    folder: null,
    tintName: "Sunlit Alpine Sky",
    tintHex: "#0EA5E9",
    causticHex: "#38BDF8",
    notes: "Matches com.coloros.gallery3d: luminous azure-sky optical glass filled with a radiant golden sun disc above layered frosted alpine mountain crests.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_photos_coloros_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_photos_coloros_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.58"/>
      <stop offset="56%" stop-color="#FBBF24" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_photos_coloros_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#0C4A6E" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#0C4A6E" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_photos_coloros_body" x1="16%" y1="8%" x2="84%" y2="94%">
      <stop offset="0%" stop-color="#7DD3FC"/>
      <stop offset="38%" stop-color="#38BDF8"/>
      <stop offset="76%" stop-color="#0EA5E9"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>
    <radialGradient id="ic_photos_coloros_sunglow" cx="38%" cy="35%" r="48%">
      <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.72"/>
      <stop offset="46%" stop-color="#FDE047" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_photos_coloros_sun" x1="15%" y1="10%" x2="85%" y2="90%">
      <stop offset="0%" stop-color="#FEF9C3"/>
      <stop offset="48%" stop-color="#FDE047"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="ic_photos_coloros_mtnBack" x1="20%" y1="10%" x2="80%" y2="95%">
      <stop offset="0%" stop-color="#DBEAFE" stop-opacity="0.90"/>
      <stop offset="52%" stop-color="#93C5FD" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#3B82F6" stop-opacity="0.95"/>
    </linearGradient>
    <linearGradient id="ic_photos_coloros_mtnFront" x1="16%" y1="8%" x2="86%" y2="96%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="48%" stop-color="#E0F2FE"/>
      <stop offset="100%" stop-color="#7DD3FC"/>
    </linearGradient>
    <linearGradient id="ic_photos_coloros_mtnShade" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#0369A1" stop-opacity="0.58"/>
    </linearGradient>
    <linearGradient id="ic_photos_coloros_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_photos_coloros_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#BAE6FD" stop-opacity="0.78"/>
      <stop offset="44%" stop-color="#0EA5E9" stop-opacity="0.48"/>
      <stop offset="80%" stop-color="#E0F2FE" stop-opacity="0.76"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_photos_coloros_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="36%" stop-color="#BAE6FD" stop-opacity="0.48"/>
      <stop offset="72%" stop-color="#7DD3FC" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_photos_coloros_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0369A1" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.64"/>
    </linearGradient>
    <filter id="ic_photos_coloros_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.2"/>
    </filter>
    <filter id="ic_photos_coloros_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_photos_coloros_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_photos_coloros_contact)"/>
  <g clip-path="url(#ic_photos_coloros_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_photos_coloros_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_photos_coloros_sunglow)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0369A1" stroke-opacity="0.20" stroke-width="5"/>
    <circle cx="42" cy="39" r="14" fill="url(#ic_photos_coloros_sun)" filter="url(#ic_photos_coloros_gshadow)" opacity="0.48"/>
    <circle cx="42" cy="39" r="12.5" fill="url(#ic_photos_coloros_sun)" stroke="#FEF9C3" stroke-opacity="0.80" stroke-width="0.9"/>
    <path d="M52 114 L78.5 64 C80.5 60.4 85.7 60.4 87.7 64 L116 114 Z" fill="url(#ic_photos_coloros_mtnBack)"/>
    <path d="M2 114 L42 54.5 C44.5 50.8 49.9 50.8 52.4 54.5 L92 114 Z" fill="url(#ic_photos_coloros_mtnFront)"/>
    <path d="M47.2 51.7 L52.4 54.5 L92 114 L60 114 Z" fill="url(#ic_photos_coloros_mtnShade)"/>
    <path d="M12 114 L46.5 62" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" opacity="0.62"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_photos_coloros_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.56" filter="url(#ic_photos_coloros_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.38" filter="url(#ic_photos_coloros_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_photos_coloros_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_photos_coloros_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_photos_coloros_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 7. Notes — com.coloros.note
   * ------------------------------------------------------------------------ */
  {
    id: "notes_coloros",
    pkg: "com.coloros.note",
    name: "Notes",
    group: "coloros_utilities",
    folder: null,
    tintName: "Golden Amber Pad",
    tintHex: "#F59E0B",
    causticHex: "#FACC15",
    notes: "Matches com.coloros.note: warm golden-amber ruled notepad optical crystal topped with a diagonal sculpted cream-white pencil, brushed silver ferrule, and warm timber nib.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_notes_coloros_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_notes_coloros_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FACC15" stop-opacity="0.62"/>
      <stop offset="56%" stop-color="#F59E0B" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#FACC15" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_notes_coloros_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#78350F" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#78350F" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#78350F" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_notes_coloros_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="44%" stop-color="#FACC15"/>
      <stop offset="82%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
    <radialGradient id="ic_notes_coloros_bloom" cx="28%" cy="24%" r="64%">
      <stop offset="0%" stop-color="#FEF9C3" stop-opacity="0.62"/>
      <stop offset="52%" stop-color="#FDE047" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#B45309" stop-opacity="0.12"/>
    </radialGradient>
    <linearGradient id="ic_notes_coloros_pencil" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="52%" stop-color="#FEFCE8"/>
      <stop offset="100%" stop-color="#FDE68A"/>
    </linearGradient>
    <linearGradient id="ic_notes_coloros_ferrule" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F8FAFC"/>
      <stop offset="55%" stop-color="#CBD5E1"/>
      <stop offset="100%" stop-color="#94A3B8"/>
    </linearGradient>
    <linearGradient id="ic_notes_coloros_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.56"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_notes_coloros_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.78"/>
      <stop offset="44%" stop-color="#F59E0B" stop-opacity="0.52"/>
      <stop offset="80%" stop-color="#FEF9C3" stop-opacity="0.80"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_notes_coloros_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="36%" stop-color="#FEF08A" stop-opacity="0.56"/>
      <stop offset="72%" stop-color="#FDE047" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_notes_coloros_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#92400E" stop-opacity="0.20"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.64"/>
    </linearGradient>
    <filter id="ic_notes_coloros_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_notes_coloros_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_notes_coloros_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_notes_coloros_contact)"/>
  <g clip-path="url(#ic_notes_coloros_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_notes_coloros_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_notes_coloros_bloom)"/>
    <rect x="8" y="8" width="104" height="22" fill="#D97706" fill-opacity="0.22"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#B45309" stroke-opacity="0.22" stroke-width="5"/>
    <g stroke="#FEF9C3" stroke-width="1.6" stroke-linecap="round" opacity="0.46">
      <line x1="22" y1="42" x2="98" y2="42"/>
      <line x1="22" y1="58" x2="98" y2="58"/>
      <line x1="22" y1="74" x2="98" y2="74"/>
      <line x1="22" y1="90" x2="98" y2="90"/>
    </g>
    <g transform="translate(2.6,4.0) rotate(-45 60 60)" filter="url(#ic_notes_coloros_gshadow)" opacity="0.34">
      <path d="M22 60 L35 51.5 H88 C92.4 51.5 96 55.1 96 59.5 V60.5 C96 64.9 92.4 68.5 88 68.5 H35 Z" fill="#78350F"/>
    </g>
    <g transform="rotate(-45 60 60)">
      <path d="M35 51.5 H80 V68.5 H35 Z" fill="url(#ic_notes_coloros_pencil)"/>
      <rect x="80" y="51.5" width="7.5" height="17" fill="url(#ic_notes_coloros_ferrule)"/>
      <path d="M87.5 51.5 H90.5 C94 51.5 96.5 54 96.5 57.5 V62.5 C96.5 66 94 68.5 90.5 68.5 H87.5 Z" fill="#FEF3C7"/>
      <polygon points="35,51.5 22.5,60 35,68.5" fill="#FDE68A"/>
      <polygon points="27.2,56.8 22.5,60 27.2,63.2" fill="#92400E"/>
      <line x1="35" y1="56.4" x2="80" y2="56.4" stroke="#FFFFFF" stroke-width="1.3" opacity="0.88"/>
      <line x1="35" y1="64.5" x2="80" y2="64.5" stroke="#F59E0B" stroke-opacity="0.28" stroke-width="1.2"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_notes_coloros_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.58" filter="url(#ic_notes_coloros_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.40" filter="url(#ic_notes_coloros_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_notes_coloros_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_notes_coloros_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_notes_coloros_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 8. Recorder — com.coloros.soundrecorder
   * ------------------------------------------------------------------------ */
  {
    id: "recorder_coloros",
    pkg: "com.coloros.soundrecorder",
    name: "Recorder",
    group: "coloros_utilities",
    folder: null,
    tintName: "Pearl Crimson Wave",
    tintHex: "#EF4444",
    causticHex: "#EF4444",
    notes: "Matches com.coloros.soundrecorder: luminous pearl-white crystal housing symmetric crimson-to-slate vertical audio waveform bars with soft optical shadows.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_recorder_coloros_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_recorder_coloros_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#EF4444" stop-opacity="0.46"/>
      <stop offset="56%" stop-color="#FCA5A5" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#EF4444" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_recorder_coloros_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.30"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_recorder_coloros_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="56%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <radialGradient id="ic_recorder_coloros_bloom" cx="50%" cy="54%" r="52%">
      <stop offset="0%" stop-color="#FEE2E2" stop-opacity="0.54"/>
      <stop offset="58%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_recorder_coloros_crimson" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F87171"/>
      <stop offset="50%" stop-color="#EF4444"/>
      <stop offset="100%" stop-color="#DC2626"/>
    </linearGradient>
    <linearGradient id="ic_recorder_coloros_slate" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#475569"/>
      <stop offset="56%" stop-color="#334155"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
    <linearGradient id="ic_recorder_coloros_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_recorder_coloros_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.50"/>
      <stop offset="44%" stop-color="#CBD5E1" stop-opacity="0.60"/>
      <stop offset="80%" stop-color="#FCA5A5" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_recorder_coloros_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="38%" stop-color="#E2E8F0" stop-opacity="0.56"/>
      <stop offset="76%" stop-color="#FECACA" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_recorder_coloros_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.18"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.74"/>
    </linearGradient>
    <filter id="ic_recorder_coloros_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
    <filter id="ic_recorder_coloros_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_recorder_coloros_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_recorder_coloros_contact)"/>
  <g clip-path="url(#ic_recorder_coloros_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_recorder_coloros_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_recorder_coloros_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#94A3B8" stroke-opacity="0.20" stroke-width="5"/>
    <g transform="translate(1.5,2.8)" filter="url(#ic_recorder_coloros_gshadow)" opacity="0.26">
      <rect x="24" y="53" width="6.8" height="14" rx="3.4" fill="#0F172A"/>
      <rect x="35" y="45" width="6.8" height="30" rx="3.4" fill="#0F172A"/>
      <rect x="46" y="34" width="6.8" height="52" rx="3.4" fill="#7F1D1D"/>
      <rect x="56.6" y="25" width="6.8" height="70" rx="3.4" fill="#7F1D1D"/>
      <rect x="67.2" y="37" width="6.8" height="46" rx="3.4" fill="#7F1D1D"/>
      <rect x="78.2" y="47" width="6.8" height="26" rx="3.4" fill="#0F172A"/>
      <rect x="89.2" y="53" width="6.8" height="14" rx="3.4" fill="#0F172A"/>
    </g>
    <rect x="24" y="53" width="6.8" height="14" rx="3.4" fill="url(#ic_recorder_coloros_slate)"/>
    <rect x="35" y="45" width="6.8" height="30" rx="3.4" fill="url(#ic_recorder_coloros_slate)"/>
    <rect x="46" y="34" width="6.8" height="52" rx="3.4" fill="url(#ic_recorder_coloros_crimson)"/>
    <rect x="56.6" y="25" width="6.8" height="70" rx="3.4" fill="url(#ic_recorder_coloros_crimson)"/>
    <rect x="67.2" y="37" width="6.8" height="46" rx="3.4" fill="url(#ic_recorder_coloros_crimson)"/>
    <rect x="78.2" y="47" width="6.8" height="26" rx="3.4" fill="url(#ic_recorder_coloros_slate)"/>
    <rect x="89.2" y="53" width="6.8" height="14" rx="3.4" fill="url(#ic_recorder_coloros_slate)"/>
    <line x1="58.5" y1="29" x2="58.5" y2="56" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.52"/>
    <line x1="47.9" y1="38" x2="47.9" y2="58" stroke="#FFFFFF" stroke-width="1.1" stroke-linecap="round" opacity="0.46"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_recorder_coloros_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.60" filter="url(#ic_recorder_coloros_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.46" filter="url(#ic_recorder_coloros_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_recorder_coloros_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_recorder_coloros_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_recorder_coloros_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 9. Videos — com.coloros.video
   * ------------------------------------------------------------------------ */
  {
    id: "videos_coloros",
    pkg: "com.coloros.video",
    name: "Videos",
    group: "coloros_utilities",
    folder: null,
    tintName: "Coral Rose Cinema",
    tintHex: "#F43F5E",
    causticHex: "#FB7185",
    notes: "Matches com.coloros.video: warm coral-pink-to-rose optical glass suspending a luminous rounded-corner glossy white play triangle.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_videos_coloros_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_videos_coloros_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FB7185" stop-opacity="0.62"/>
      <stop offset="56%" stop-color="#EC4899" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#FB7185" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_videos_coloros_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#881337" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#881337" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#881337" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_videos_coloros_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FDA4AF"/>
      <stop offset="36%" stop-color="#FB7185"/>
      <stop offset="72%" stop-color="#F43F5E"/>
      <stop offset="100%" stop-color="#DB2777"/>
    </linearGradient>
    <radialGradient id="ic_videos_coloros_bloom" cx="30%" cy="24%" r="64%">
      <stop offset="0%" stop-color="#FFE4E6" stop-opacity="0.52"/>
      <stop offset="50%" stop-color="#FB7185" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#9D174D" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_videos_coloros_play" x1="16%" y1="10%" x2="84%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="68%" stop-color="#FFF1F2"/>
      <stop offset="100%" stop-color="#FECDD3"/>
    </linearGradient>
    <linearGradient id="ic_videos_coloros_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_videos_coloros_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#FECDD3" stop-opacity="0.78"/>
      <stop offset="44%" stop-color="#F43F5E" stop-opacity="0.52"/>
      <stop offset="80%" stop-color="#FFE4E6" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_videos_coloros_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="36%" stop-color="#FECDD3" stop-opacity="0.50"/>
      <stop offset="72%" stop-color="#F9A8D4" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_videos_coloros_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#9F1239" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_videos_coloros_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_videos_coloros_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_videos_coloros_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_videos_coloros_contact)"/>
  <g clip-path="url(#ic_videos_coloros_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_videos_coloros_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_videos_coloros_bloom)"/>
    <circle cx="60" cy="60" r="34" fill="#FFFFFF" fill-opacity="0.09"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#9F1239" stroke-opacity="0.22" stroke-width="5"/>
    <g transform="translate(2.2,3.6)" filter="url(#ic_videos_coloros_gshadow)" opacity="0.34">
      <path d="M46 37.5 C46 33.4 50.5 30.8 54 32.9 L83.5 55.4 C86.9 57.5 86.9 62.5 83.5 64.6 L54 87.1 C50.5 89.2 46 86.6 46 82.5 Z" fill="#881337"/>
    </g>
    <path d="M46 37.5 C46 33.4 50.5 30.8 54 32.9 L83.5 55.4 C86.9 57.5 86.9 62.5 83.5 64.6 L54 87.1 C50.5 89.2 46 86.6 46 82.5 Z" fill="url(#ic_videos_coloros_play)" stroke="#FFFFFF" stroke-opacity="0.88" stroke-width="1.0"/>
    <line x1="48.5" y1="39.5" x2="48.5" y2="79" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" opacity="0.72"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_videos_coloros_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.56" filter="url(#ic_videos_coloros_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.38" filter="url(#ic_videos_coloros_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_videos_coloros_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_videos_coloros_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_videos_coloros_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 10. Clone Phone — com.coloros.backuprestore
   * ------------------------------------------------------------------------ */
  {
    id: "clone_phone",
    pkg: "com.coloros.backuprestore",
    name: "Clone Phone",
    group: "coloros_utilities",
    folder: null,
    tintName: "Pearl Cyan-Emerald",
    tintHex: "#2563EB",
    causticHex: "#10B981",
    notes: "Matches com.coloros.backuprestore: pearl-white crystal tile framing overlapping sky-blue and emerald-green phone plates bridged by opposing crisp white transfer arrows.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_clone_phone_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_clone_phone_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#10B981" stop-opacity="0.44"/>
      <stop offset="52%" stop-color="#3B82F6" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#10B981" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_clone_phone_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.30"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_clone_phone_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="56%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <linearGradient id="ic_clone_phone_blue" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="52%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <linearGradient id="ic_clone_phone_green" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="52%" stop-color="#10B981"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
    <linearGradient id="ic_clone_phone_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_clone_phone_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#93C5FD" stop-opacity="0.62"/>
      <stop offset="46%" stop-color="#CBD5E1" stop-opacity="0.58"/>
      <stop offset="80%" stop-color="#6EE7B7" stop-opacity="0.68"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_clone_phone_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="38%" stop-color="#DBEAFE" stop-opacity="0.56"/>
      <stop offset="74%" stop-color="#A7F3D0" stop-opacity="0.52"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_clone_phone_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.18"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.74"/>
    </linearGradient>
    <filter id="ic_clone_phone_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
    <filter id="ic_clone_phone_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_clone_phone_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_clone_phone_contact)"/>
  <g clip-path="url(#ic_clone_phone_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_clone_phone_body)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#94A3B8" stroke-opacity="0.20" stroke-width="5"/>
    <g transform="translate(1.8,3.2)" filter="url(#ic_clone_phone_gshadow)" opacity="0.28">
      <rect x="52" y="29" width="38" height="54" rx="8.5" fill="#064E3B"/>
      <rect x="30" y="37" width="38" height="54" rx="8.5" fill="#1E3A8A"/>
    </g>
    <rect x="52" y="29" width="38" height="54" rx="8.5" fill="url(#ic_clone_phone_green)" stroke="#A7F3D0" stroke-opacity="0.65" stroke-width="0.9"/>
    <rect x="30" y="37" width="38" height="54" rx="8.5" fill="url(#ic_clone_phone_blue)" stroke="#DBEAFE" stroke-opacity="0.80" stroke-width="1.0"/>
    <g fill="none" stroke="#FFFFFF" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M40 53.5 H79"/>
      <path d="M71.5 46 L79 53.5 L71.5 61"/>
      <path d="M80 68.5 H41"/>
      <path d="M48.5 61 L41 68.5 L48.5 76"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_clone_phone_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.62" filter="url(#ic_clone_phone_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.46" filter="url(#ic_clone_phone_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_clone_phone_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_clone_phone_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_clone_phone_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 11. OSee — com.coloros.ocrscanner
   * ------------------------------------------------------------------------ */
  {
    id: "osee_scanner",
    pkg: "com.coloros.ocrscanner",
    name: "OSee",
    group: "coloros_utilities",
    folder: null,
    tintName: "Spectrum Lens Prism",
    tintHex: "#7C3AED",
    causticHex: "#8B5CF6",
    notes: "Matches com.coloros.ocrscanner: vivid blue-violet-magenta-gold iridescent optical prism glass housing four crisp white corner scanner brackets and a glowing central lens ring.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_osee_scanner_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_osee_scanner_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#8B5CF6" stop-opacity="0.60"/>
      <stop offset="52%" stop-color="#EC4899" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#8B5CF6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_osee_scanner_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#2E1065" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#2E1065" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#2E1065" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_osee_scanner_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="28%" stop-color="#EC4899"/>
      <stop offset="62%" stop-color="#7C3AED"/>
      <stop offset="100%" stop-color="#2563EB"/>
    </linearGradient>
    <radialGradient id="ic_osee_scanner_bloom1" cx="84%" cy="18%" r="58%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.72"/>
      <stop offset="55%" stop-color="#6366F1" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#7C3AED" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_osee_scanner_bloom2" cx="20%" cy="84%" r="56%">
      <stop offset="0%" stop-color="#FDE047" stop-opacity="0.54"/>
      <stop offset="52%" stop-color="#FB7185" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#EC4899" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_osee_scanner_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_osee_scanner_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#FDE68A" stop-opacity="0.76"/>
      <stop offset="38%" stop-color="#F472B6" stop-opacity="0.56"/>
      <stop offset="72%" stop-color="#93C5FD" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_osee_scanner_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="36%" stop-color="#F5D0FE" stop-opacity="0.50"/>
      <stop offset="72%" stop-color="#BFDBFE" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_osee_scanner_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#312E81" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_osee_scanner_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.2"/>
    </filter>
    <filter id="ic_osee_scanner_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_osee_scanner_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_osee_scanner_contact)"/>
  <g clip-path="url(#ic_osee_scanner_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_osee_scanner_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_osee_scanner_bloom1)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_osee_scanner_bloom2)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#312E81" stroke-opacity="0.22" stroke-width="5"/>
    <g transform="translate(1.8,3.0)" filter="url(#ic_osee_scanner_gshadow)" opacity="0.34" fill="none" stroke="#2E1065" stroke-width="7.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M31 46 V39 C31 34.6 34.6 31 39 31 H46"/>
      <path d="M74 31 H81 C85.4 31 89 34.6 89 39 V46"/>
      <path d="M89 74 V81 C89 85.4 85.4 89 81 89 H74"/>
      <path d="M46 89 H39 C34.6 89 31 85.4 31 81 V74"/>
      <circle cx="60" cy="60" r="15"/>
    </g>
    <g fill="none" stroke="#FFFFFF" stroke-width="7.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M31 46 V39 C31 34.6 34.6 31 39 31 H46"/>
      <path d="M74 31 H81 C85.4 31 89 34.6 89 39 V46"/>
      <path d="M89 74 V81 C89 85.4 85.4 89 81 89 H74"/>
      <path d="M46 89 H39 C34.6 89 31 85.4 31 81 V74"/>
    </g>
    <circle cx="60" cy="60" r="15" fill="#FFFFFF" fill-opacity="0.16" stroke="#FFFFFF" stroke-width="6.8"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_osee_scanner_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.58" filter="url(#ic_osee_scanner_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.40" filter="url(#ic_osee_scanner_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_osee_scanner_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_osee_scanner_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_osee_scanner_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 12. Translate — com.coloros.translate
   * ------------------------------------------------------------------------ */
  {
    id: "translate_coloros",
    pkg: "com.coloros.translate",
    name: "Translate",
    group: "coloros_utilities",
    folder: null,
    tintName: "Cerulean Dual-Tile",
    tintHex: "#2563EB",
    causticHex: "#38BDF8",
    notes: "Matches com.coloros.translate: saturated cerulean-to-royal blue optical crystal housing overlapping frosted translation tiles with hand-crafted geometric glyph paths (zero <text>).",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_translate_coloros_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_translate_coloros_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.58"/>
      <stop offset="56%" stop-color="#2563EB" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_translate_coloros_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#1E3A8A" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_translate_coloros_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="46%" stop-color="#2563EB"/>
      <stop offset="86%" stop-color="#1D4ED8"/>
      <stop offset="100%" stop-color="#1E40AF"/>
    </linearGradient>
    <radialGradient id="ic_translate_coloros_bloom" cx="26%" cy="22%" r="60%">
      <stop offset="0%" stop-color="#BAE6FD" stop-opacity="0.52"/>
      <stop offset="52%" stop-color="#38BDF8" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0.12"/>
    </radialGradient>
    <linearGradient id="ic_translate_coloros_tileFront" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="62%" stop-color="#EFF6FF"/>
      <stop offset="100%" stop-color="#BFDBFE"/>
    </linearGradient>
    <linearGradient id="ic_translate_coloros_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_translate_coloros_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#BAE6FD" stop-opacity="0.76"/>
      <stop offset="44%" stop-color="#2563EB" stop-opacity="0.48"/>
      <stop offset="80%" stop-color="#DBEAFE" stop-opacity="0.76"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_translate_coloros_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="36%" stop-color="#BFDBFE" stop-opacity="0.48"/>
      <stop offset="72%" stop-color="#93C5FD" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_translate_coloros_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_translate_coloros_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.2"/>
    </filter>
    <filter id="ic_translate_coloros_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_translate_coloros_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_translate_coloros_contact)"/>
  <g clip-path="url(#ic_translate_coloros_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_translate_coloros_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_translate_coloros_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#1E3A8A" stroke-opacity="0.24" stroke-width="5"/>
    <g transform="translate(2.0,3.4)" filter="url(#ic_translate_coloros_gshadow)" opacity="0.32">
      <rect x="48" y="27" width="44" height="44" rx="10" fill="#1E3A8A"/>
      <rect x="28" y="49" width="44" height="44" rx="10" fill="#1E3A8A"/>
    </g>
    <rect x="48" y="27" width="44" height="44" rx="10" fill="#FFFFFF" fill-opacity="0.28" stroke="#FFFFFF" stroke-opacity="0.62" stroke-width="1.2"/>
    <g fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="70" y1="36.5" x2="70" y2="41.5"/>
      <line x1="60.5" y1="42" x2="80" y2="42"/>
      <path d="M77 42 C75 50 69.5 55.5 62.5 58.5"/>
      <path d="M64.5 46 C67 51.5 72 56 78.5 59"/>
    </g>
    <rect x="28" y="49" width="44" height="44" rx="10" fill="url(#ic_translate_coloros_tileFront)" stroke="#FFFFFF" stroke-opacity="0.88" stroke-width="1.0"/>
    <path d="M40.5 81 L49.2 59.5 C49.6 58.6 50.4 58.6 50.8 59.5 L59.5 81" fill="none" stroke="#2563EB" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="44" y1="73.5" x2="56" y2="73.5" stroke="#2563EB" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M35 42 C35 35.5 39 32 43 32" fill="none" stroke="#DBEAFE" stroke-width="2.6" stroke-linecap="round" opacity="0.88"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_translate_coloros_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.56" filter="url(#ic_translate_coloros_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.38" filter="url(#ic_translate_coloros_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_translate_coloros_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_translate_coloros_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_translate_coloros_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 13. Screen Lock — com.coloros.onekeylockscreen
   * ------------------------------------------------------------------------ */
  {
    id: "screen_lock",
    pkg: "com.coloros.onekeylockscreen",
    name: "Screen Lock",
    group: "coloros_utilities",
    folder: null,
    tintName: "Smoked Slate Lock",
    tintHex: "#475569",
    causticHex: "#64748B",
    notes: "Matches com.coloros.onekeylockscreen: cool smoked gunmetal-slate optical glass housing a sculpted glossy white padlock with metallic shackle and deep recessed keyhole.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_screen_lock_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_screen_lock_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.52"/>
      <stop offset="56%" stop-color="#38BDF8" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_screen_lock_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.44"/>
      <stop offset="70%" stop-color="#020617" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_screen_lock_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#64748B"/>
      <stop offset="44%" stop-color="#475569"/>
      <stop offset="82%" stop-color="#334155"/>
      <stop offset="100%" stop-color="#1E293B"/>
    </linearGradient>
    <radialGradient id="ic_screen_lock_bloom" cx="30%" cy="22%" r="60%">
      <stop offset="0%" stop-color="#CBD5E1" stop-opacity="0.34"/>
      <stop offset="52%" stop-color="#475569" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0.18"/>
    </radialGradient>
    <linearGradient id="ic_screen_lock_pad" x1="16%" y1="8%" x2="84%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#F1F5F9"/>
      <stop offset="100%" stop-color="#CBD5E1"/>
    </linearGradient>
    <linearGradient id="ic_screen_lock_shackle" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F8FAFC"/>
      <stop offset="52%" stop-color="#CBD5E1"/>
      <stop offset="100%" stop-color="#94A3B8"/>
    </linearGradient>
    <linearGradient id="ic_screen_lock_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.44"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_screen_lock_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#CBD5E1" stop-opacity="0.66"/>
      <stop offset="44%" stop-color="#475569" stop-opacity="0.46"/>
      <stop offset="80%" stop-color="#94A3B8" stop-opacity="0.66"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.82"/>
    </linearGradient>
    <linearGradient id="ic_screen_lock_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.82"/>
      <stop offset="36%" stop-color="#CBD5E1" stop-opacity="0.34"/>
      <stop offset="72%" stop-color="#94A3B8" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <linearGradient id="ic_screen_lock_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.30"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.48"/>
    </linearGradient>
    <filter id="ic_screen_lock_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_screen_lock_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_screen_lock_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_screen_lock_contact)"/>
  <g clip-path="url(#ic_screen_lock_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_screen_lock_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_screen_lock_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0F172A" stroke-opacity="0.30" stroke-width="5"/>
    <g transform="translate(2.0,3.6)" filter="url(#ic_screen_lock_gshadow)" opacity="0.40">
      <path d="M43 54 V42 C43 32.6 50.6 25 60 25 C69.4 25 77 32.6 77 42 V54" fill="none" stroke="#0F172A" stroke-width="8.5" stroke-linecap="round"/>
      <rect x="33" y="50" width="54" height="41" rx="10.5" fill="#0F172A"/>
    </g>
    <path d="M43 54 V42 C43 32.6 50.6 25 60 25 C69.4 25 77 32.6 77 42 V54" fill="none" stroke="url(#ic_screen_lock_shackle)" stroke-width="8.5" stroke-linecap="round"/>
    <rect x="33" y="50" width="54" height="41" rx="10.5" fill="url(#ic_screen_lock_pad)" stroke="#FFFFFF" stroke-opacity="0.82" stroke-width="1.0"/>
    <circle cx="60" cy="67" r="5.6" fill="#334155"/>
    <path d="M56.8 69.5 L57.8 79.5 C57.9 80.7 58.8 81.5 60 81.5 C61.2 81.5 62.1 80.7 62.2 79.5 L63.2 69.5 Z" fill="#334155"/>
    <line x1="40" y1="53" x2="80" y2="53" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.82"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_screen_lock_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.50" filter="url(#ic_screen_lock_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_screen_lock_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_screen_lock_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_screen_lock_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_screen_lock_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 14. Phone Manager — com.coloros.phonemanager
   * ------------------------------------------------------------------------ */
  {
    id: "phone_manager",
    pkg: "com.coloros.phonemanager",
    name: "Phone Manager",
    group: "coloros_utilities",
    folder: null,
    tintName: "Emerald Shield",
    tintHex: "#10B981",
    causticHex: "#10B981",
    notes: "Matches com.coloros.phonemanager: vivid emerald-green optical glass housing a crisp glossy white heraldic shield cut through by a bold emerald lightning bolt.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_phone_manager_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_phone_manager_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#10B981" stop-opacity="0.62"/>
      <stop offset="56%" stop-color="#34D399" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#10B981" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_phone_manager_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#064E3B" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#064E3B" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#064E3B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_phone_manager_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#34D399"/>
      <stop offset="44%" stop-color="#10B981"/>
      <stop offset="82%" stop-color="#059669"/>
      <stop offset="100%" stop-color="#047857"/>
    </linearGradient>
    <radialGradient id="ic_phone_manager_bloom" cx="28%" cy="22%" r="62%">
      <stop offset="0%" stop-color="#A7F3D0" stop-opacity="0.54"/>
      <stop offset="52%" stop-color="#34D399" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#065F46" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_phone_manager_shield" x1="16%" y1="8%" x2="84%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="62%" stop-color="#ECFDF5"/>
      <stop offset="100%" stop-color="#A7F3D0"/>
    </linearGradient>
    <linearGradient id="ic_phone_manager_bolt" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#10B981"/>
      <stop offset="100%" stop-color="#047857"/>
    </linearGradient>
    <linearGradient id="ic_phone_manager_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_phone_manager_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#A7F3D0" stop-opacity="0.76"/>
      <stop offset="44%" stop-color="#10B981" stop-opacity="0.48"/>
      <stop offset="80%" stop-color="#D1FAE5" stop-opacity="0.76"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_phone_manager_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="36%" stop-color="#A7F3D0" stop-opacity="0.48"/>
      <stop offset="72%" stop-color="#6EE7B7" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_phone_manager_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#065F46" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_phone_manager_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_phone_manager_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_phone_manager_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_phone_manager_contact)"/>
  <g clip-path="url(#ic_phone_manager_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_phone_manager_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_phone_manager_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#065F46" stroke-opacity="0.22" stroke-width="5"/>
    <g transform="translate(2.0,3.6)" filter="url(#ic_phone_manager_gshadow)" opacity="0.34">
      <path d="M60 25 L88 35.5 C90 36.2 91.2 38.1 91.2 40.2 V57.8 C91.2 74.5 79.4 86.8 63.2 93.2 C61.1 94 58.9 94 56.8 93.2 C40.6 86.8 28.8 74.5 28.8 57.8 V40.2 C28.8 38.1 30 36.2 32 35.5 Z" fill="#064E3B"/>
    </g>
    <path d="M60 25 L88 35.5 C90 36.2 91.2 38.1 91.2 40.2 V57.8 C91.2 74.5 79.4 86.8 63.2 93.2 C61.1 94 58.9 94 56.8 93.2 C40.6 86.8 28.8 74.5 28.8 57.8 V40.2 C28.8 38.1 30 36.2 32 35.5 Z" fill="url(#ic_phone_manager_shield)" stroke="#FFFFFF" stroke-opacity="0.86" stroke-width="1.0"/>
    <path d="M64.2 39 L48.2 61.5 H59.6 L55.4 80.5 L72.2 57.2 H60.6 Z" fill="url(#ic_phone_manager_bolt)" stroke="#059669" stroke-opacity="0.32" stroke-width="0.6" stroke-linejoin="round"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_phone_manager_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.56" filter="url(#ic_phone_manager_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.38" filter="url(#ic_phone_manager_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_phone_manager_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_phone_manager_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_phone_manager_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 15. Messages — com.android.mms
   * ------------------------------------------------------------------------ */
  {
    id: "messages_coloros",
    pkg: "com.android.mms",
    name: "Messages",
    group: "coloros_utilities",
    folder: null,
    tintName: "Fresh Leaf Green",
    tintHex: "#22C55E",
    causticHex: "#22C55E",
    notes: "Matches com.android.mms ColorOS Messages: bright green optical crystal housing dual overlapping silky speech bubbles — translucent back-right bubble and glossy white front-left bubble.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_messages_coloros_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_messages_coloros_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#22C55E" stop-opacity="0.62"/>
      <stop offset="56%" stop-color="#4ADE80" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#22C55E" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_messages_coloros_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#14532D" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#14532D" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#14532D" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_messages_coloros_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#86EFAC"/>
      <stop offset="38%" stop-color="#4ADE80"/>
      <stop offset="74%" stop-color="#22C55E"/>
      <stop offset="100%" stop-color="#16A34A"/>
    </linearGradient>
    <radialGradient id="ic_messages_coloros_bloom" cx="28%" cy="22%" r="62%">
      <stop offset="0%" stop-color="#DCFCE7" stop-opacity="0.54"/>
      <stop offset="52%" stop-color="#4ADE80" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#166534" stop-opacity="0.12"/>
    </radialGradient>
    <linearGradient id="ic_messages_coloros_bubble" x1="14%" y1="8%" x2="86%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="68%" stop-color="#F0FDF4"/>
      <stop offset="100%" stop-color="#BBF7D0"/>
    </linearGradient>
    <linearGradient id="ic_messages_coloros_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_messages_coloros_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#BBF7D0" stop-opacity="0.76"/>
      <stop offset="44%" stop-color="#22C55E" stop-opacity="0.48"/>
      <stop offset="80%" stop-color="#DCFCE7" stop-opacity="0.76"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_messages_coloros_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="36%" stop-color="#BBF7D0" stop-opacity="0.48"/>
      <stop offset="72%" stop-color="#86EFAC" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_messages_coloros_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#166534" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_messages_coloros_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_messages_coloros_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_messages_coloros_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_messages_coloros_contact)"/>
  <g clip-path="url(#ic_messages_coloros_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_messages_coloros_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_messages_coloros_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#166534" stroke-opacity="0.22" stroke-width="5"/>
    <g transform="translate(2.0,3.4)" filter="url(#ic_messages_coloros_gshadow)" opacity="0.32">
      <path d="M56 32 H82 C88.1 32 93 36.9 93 43 V57 C93 63.1 88.1 68 82 68 H80 V75.5 L71 68 H56 C49.9 68 45 63.1 45 57 V43 C45 36.9 49.9 32 56 32 Z" fill="#14532D"/>
      <path d="M38 44 H68 C74.6 44 80 49.4 80 56 V71 C80 77.6 74.6 83 68 83 H48 L36 92.5 V81.8 C30.8 80.5 27 76.2 27 71 V56 C27 49.4 32.4 44 38 44 Z" fill="#14532D"/>
    </g>
    <path d="M56 32 H82 C88.1 32 93 36.9 93 43 V57 C93 63.1 88.1 68 82 68 H80 V75.5 L71 68 H56 C49.9 68 45 63.1 45 57 V43 C45 36.9 49.9 32 56 32 Z" fill="#FFFFFF" fill-opacity="0.56" stroke="#FFFFFF" stroke-opacity="0.70" stroke-width="0.9"/>
    <path d="M38 44 H68 C74.6 44 80 49.4 80 56 V71 C80 77.6 74.6 83 68 83 H48 L36 92.5 V81.8 C30.8 80.5 27 76.2 27 71 V56 C27 49.4 32.4 44 38 44 Z" fill="url(#ic_messages_coloros_bubble)" stroke="#FFFFFF" stroke-opacity="0.90" stroke-width="1.0"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_messages_coloros_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.56" filter="url(#ic_messages_coloros_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.38" filter="url(#ic_messages_coloros_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_messages_coloros_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_messages_coloros_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_messages_coloros_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 16. Airtel Alert — com.android.stk
   * ------------------------------------------------------------------------ */
  {
    id: "airtel_alert_stk",
    pkg: "com.android.stk",
    name: "Airtel Alert",
    group: "coloros_utilities",
    folder: null,
    tintName: "Charcoal Gold SIM",
    tintHex: "#3F3F46",
    causticHex: "#F59E0B",
    notes: "Matches com.android.stk (Airtel Alert): smoked charcoal optical glass housing a chamfered pearl-white SIM card with gleaming golden-amber 3x2 contact pads.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_airtel_alert_stk_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_airtel_alert_stk_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.46"/>
      <stop offset="56%" stop-color="#52525B" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_airtel_alert_stk_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#09090B" stop-opacity="0.46"/>
      <stop offset="70%" stop-color="#09090B" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#09090B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_airtel_alert_stk_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#52525B"/>
      <stop offset="44%" stop-color="#3F3F46"/>
      <stop offset="82%" stop-color="#27272A"/>
      <stop offset="100%" stop-color="#18181B"/>
    </linearGradient>
    <linearGradient id="ic_airtel_alert_stk_card" x1="16%" y1="8%" x2="84%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#E4E4E7"/>
      <stop offset="100%" stop-color="#D4D4D8"/>
    </linearGradient>
    <linearGradient id="ic_airtel_alert_stk_chip" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="48%" stop-color="#FBBF24"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
    <linearGradient id="ic_airtel_alert_stk_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.40"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_airtel_alert_stk_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#A1A1AA" stop-opacity="0.62"/>
      <stop offset="44%" stop-color="#52525B" stop-opacity="0.44"/>
      <stop offset="78%" stop-color="#FBBF24" stop-opacity="0.56"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.78"/>
    </linearGradient>
    <linearGradient id="ic_airtel_alert_stk_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.76"/>
      <stop offset="36%" stop-color="#A1A1AA" stop-opacity="0.32"/>
      <stop offset="74%" stop-color="#FDE047" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.66"/>
    </linearGradient>
    <linearGradient id="ic_airtel_alert_stk_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#09090B" stop-opacity="0.34"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.44"/>
    </linearGradient>
    <filter id="ic_airtel_alert_stk_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_airtel_alert_stk_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_airtel_alert_stk_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_airtel_alert_stk_contact)"/>
  <g clip-path="url(#ic_airtel_alert_stk_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_airtel_alert_stk_body)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#09090B" stroke-opacity="0.36" stroke-width="5"/>
    <g transform="translate(2.0,3.6)" filter="url(#ic_airtel_alert_stk_gshadow)" opacity="0.42">
      <path d="M41 25 H69.5 L86 41.5 V88 C86 91.9 82.9 95 79 95 H41 C37.1 95 34 91.9 34 88 V32 C34 28.1 37.1 25 41 25 Z" fill="#000000"/>
    </g>
    <path d="M41 25 H69.5 L86 41.5 V88 C86 91.9 82.9 95 79 95 H41 C37.1 95 34 91.9 34 88 V32 C34 28.1 37.1 25 41 25 Z" fill="url(#ic_airtel_alert_stk_card)" stroke="#FFFFFF" stroke-opacity="0.80" stroke-width="1.0"/>
    <rect x="44" y="54" width="32" height="29" rx="4.5" fill="url(#ic_airtel_alert_stk_chip)" stroke="#B45309" stroke-opacity="0.30" stroke-width="0.8"/>
    <g stroke="#FFFBEB" stroke-width="2.0" stroke-linecap="round" opacity="0.92">
      <line x1="54.7" y1="54.5" x2="54.7" y2="82.5"/>
      <line x1="65.3" y1="54.5" x2="65.3" y2="82.5"/>
      <line x1="44.5" y1="68.5" x2="75.5" y2="68.5"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_airtel_alert_stk_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_airtel_alert_stk_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.32" filter="url(#ic_airtel_alert_stk_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_airtel_alert_stk_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_airtel_alert_stk_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_airtel_alert_stk_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 17. Contacts — component: com.android.contacts/com.android.contacts.PeopleActivityAlias
   *     (pkg: null so it does NOT overwrite com.android.contacts -> phone)
   * ------------------------------------------------------------------------ */
  {
    id: "contacts_coloros",
    pkg: null,
    component: "com.android.contacts/com.android.contacts.PeopleActivityAlias",
    name: "Contacts",
    group: "coloros_utilities",
    folder: null,
    tintName: "Vibrant Mint Contact",
    tintHex: "#22C55E",
    causticHex: "#22C55E",
    notes: "Matches com.android.contacts PeopleActivityAlias (ColorOS Contacts): vibrant green optical glass suspending a sculpted glossy white head-and-shoulders silhouette. Uses pkg: null + component to avoid colliding with Phone.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_contacts_coloros_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_contacts_coloros_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#22C55E" stop-opacity="0.62"/>
      <stop offset="56%" stop-color="#4ADE80" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#22C55E" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_contacts_coloros_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#14532D" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#14532D" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#14532D" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_contacts_coloros_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#86EFAC"/>
      <stop offset="38%" stop-color="#4ADE80"/>
      <stop offset="74%" stop-color="#22C55E"/>
      <stop offset="100%" stop-color="#16A34A"/>
    </linearGradient>
    <radialGradient id="ic_contacts_coloros_bloom" cx="28%" cy="22%" r="62%">
      <stop offset="0%" stop-color="#DCFCE7" stop-opacity="0.54"/>
      <stop offset="52%" stop-color="#4ADE80" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#166534" stop-opacity="0.12"/>
    </radialGradient>
    <linearGradient id="ic_contacts_coloros_head" x1="20%" y1="10%" x2="80%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="68%" stop-color="#F0FDF4"/>
      <stop offset="100%" stop-color="#BBF7D0"/>
    </linearGradient>
    <linearGradient id="ic_contacts_coloros_torso" x1="14%" y1="8%" x2="86%" y2="92%">
      <stop offset="0%" stop-color="#F0FDF4"/>
      <stop offset="56%" stop-color="#DCFCE7"/>
      <stop offset="100%" stop-color="#86EFAC"/>
    </linearGradient>
    <linearGradient id="ic_contacts_coloros_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_contacts_coloros_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#BBF7D0" stop-opacity="0.76"/>
      <stop offset="44%" stop-color="#22C55E" stop-opacity="0.48"/>
      <stop offset="80%" stop-color="#DCFCE7" stop-opacity="0.76"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_contacts_coloros_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="36%" stop-color="#BBF7D0" stop-opacity="0.48"/>
      <stop offset="72%" stop-color="#86EFAC" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_contacts_coloros_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#166534" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_contacts_coloros_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_contacts_coloros_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_contacts_coloros_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_contacts_coloros_contact)"/>
  <g clip-path="url(#ic_contacts_coloros_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_contacts_coloros_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_contacts_coloros_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#166534" stroke-opacity="0.22" stroke-width="5"/>
    <g transform="translate(2.0,3.6)" filter="url(#ic_contacts_coloros_gshadow)" opacity="0.34">
      <circle cx="60" cy="43" r="15.5" fill="#14532D"/>
      <path d="M29 83.5 C29 69.5 42.9 62 60 62 C77.1 62 91 69.5 91 83.5 C91 88.2 87.2 92 82.5 92 H37.5 C32.8 92 29 88.2 29 83.5 Z" fill="#14532D"/>
    </g>
    <path d="M29 83.5 C29 69.5 42.9 62 60 62 C77.1 62 91 69.5 91 83.5 C91 88.2 87.2 92 82.5 92 H37.5 C32.8 92 29 88.2 29 83.5 Z" fill="url(#ic_contacts_coloros_torso)" stroke="#FFFFFF" stroke-opacity="0.80" stroke-width="1.0"/>
    <circle cx="60" cy="43" r="15.5" fill="url(#ic_contacts_coloros_head)" stroke="#FFFFFF" stroke-opacity="0.88" stroke-width="1.0"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_contacts_coloros_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.56" filter="url(#ic_contacts_coloros_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.38" filter="url(#ic_contacts_coloros_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_contacts_coloros_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_contacts_coloros_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_contacts_coloros_outerRim)" stroke-width="1.7"/>
</svg>`
  }
];
