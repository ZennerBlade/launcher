/* ============================================================================
 * Obsidian Launcher — Theme #1: Encased Thick Glass
 * Page 2 — Extras / Google Folder Icon Pack (11 Hand-Crafted Optical Glass SVGs)
 *
 * Schema per entry:
 *   { id, pkg, name, group, folder, tintHex, tintName, floorCaustic, notes, svg }
 *
 * Group: "extras", Folder: "Google" (11 icons)
 *   - 10 True Transparent Crystal Glass (0.06–0.22 alpha, 0.38/0.26 blooms)
 *   - 1 Vivid Cobalt Brand Squircle (Contacts, matching Google blue identity)
 *
 * All SVG <defs> IDs are uniquely prefixed with ic_<id>_.
 * Pure vector SVG: zero <text>, zero <image>, zero external URLs/data URIs.
 * ============================================================================ */

window.THICK_GLASS_P2_GOOGLE = [
  /* --------------------------------------------------------------------------
   * 1. Google (Search) — True Transparent Crystal Glass + 4-Color Glossy G
   * ------------------------------------------------------------------------ */
  {
    id: "google_search",
    pkg: "com.google.android.googlequicksearchbox",
    name: "Google",
    group: "extras",
    folder: "Google",
    tintHex: "#E2E8F0",
    tintName: "Transparent Crystal Glass",
    floorCaustic: "#60A5FA",
    notes: "True transparent crystal glass squircle (0.06–0.22 alpha, zero opaque white box) suspending a sculpted glossy 4-color Google G prism with crisp bevel highlights and blue-tinted floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_google_search_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_google_search_gClip">
      <path d="M90.4 53.8 C90.8 56 91 58.3 91 60.7 C91 79.2 78.6 92 60 92 C42.3 92 28 77.7 28 60 C28 42.3 42.3 28 60 28 C68.6 28 75.8 31.1 81.4 36.3 L72.4 45 C69.1 41.9 65 39.9 60 39.9 C49 39.9 40.3 48.9 40.3 60 C40.3 71.1 49 80.1 60 80.1 C70.8 80.1 77.4 73.7 78.6 65.5 L60 65.5 L60 53.8 Z"/>
    </clipPath>
    <radialGradient id="ic_google_search_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.46"/>
      <stop offset="52%" stop-color="#4ADE80" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#60A5FA" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_google_search_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_google_search_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_google_search_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#93C5FD" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_google_search_red" x1="10%" y1="10%" x2="90%" y2="90%">
      <stop offset="0%" stop-color="#F87171"/>
      <stop offset="52%" stop-color="#EA4335"/>
      <stop offset="100%" stop-color="#DC2626"/>
    </linearGradient>
    <linearGradient id="ic_google_search_yellow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="55%" stop-color="#FBBC05"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="ic_google_search_green" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="52%" stop-color="#34A853"/>
      <stop offset="100%" stop-color="#15803D"/>
    </linearGradient>
    <linearGradient id="ic_google_search_blue" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="52%" stop-color="#4285F4"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <linearGradient id="ic_google_search_gsheen" x1="14%" y1="8%" x2="74%" y2="74%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.50"/>
      <stop offset="44%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_search_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_search_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_google_search_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_google_search_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_google_search_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_google_search_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_google_search_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_google_search_contact)"/>
  <g clip-path="url(#ic_google_search_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_search_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_search_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_google_search_gshadow)" opacity="0.34">
      <path d="M90.4 53.8 C90.8 56 91 58.3 91 60.7 C91 79.2 78.6 92 60 92 C42.3 92 28 77.7 28 60 C28 42.3 42.3 28 60 28 C68.6 28 75.8 31.1 81.4 36.3 L72.4 45 C69.1 41.9 65 39.9 60 39.9 C49 39.9 40.3 48.9 40.3 60 C40.3 71.1 49 80.1 60 80.1 C70.8 80.1 77.4 73.7 78.6 65.5 L60 65.5 L60 53.8 Z" fill="#1E293B"/>
    </g>
    <g clip-path="url(#ic_google_search_gClip)">
      <path d="M24 24 L86 24 L86 48 L60 60 L24 44 Z" fill="url(#ic_google_search_red)"/>
      <path d="M24 42 L60 60 L44 82 L24 80 Z" fill="url(#ic_google_search_yellow)"/>
      <path d="M32 95 L60 60 L86 81 L86 96 Z" fill="url(#ic_google_search_green)"/>
      <path d="M58 51 L95 51 L95 88 L81 84 L58 60 Z" fill="url(#ic_google_search_blue)"/>
      <path d="M28 28 L92 28 L92 92 L28 92 Z" fill="url(#ic_google_search_gsheen)"/>
    </g>
    <path d="M90.4 53.8 C90.8 56 91 58.3 91 60.7 C91 79.2 78.6 92 60 92 C42.3 92 28 77.7 28 60 C28 42.3 42.3 28 60 28 C68.6 28 75.8 31.1 81.4 36.3 L72.4 45 C69.1 41.9 65 39.9 60 39.9 C49 39.9 40.3 48.9 40.3 60 C40.3 71.1 49 80.1 60 80.1 C70.8 80.1 77.4 73.7 78.6 65.5 L60 65.5 L60 53.8 Z" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-opacity="0.78"/>
    <path d="M37 42 A26.5 26.5 0 0 1 73 34.5" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.80"/>
    <path d="M63 56.2 L87.5 56.2" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.65"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_google_search_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_google_search_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_google_search_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_google_search_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_google_search_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_google_search_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 2. Google Drive — True Transparent Crystal Glass + 4-Color Folded Triangle
   * ------------------------------------------------------------------------ */
  {
    id: "google_drive",
    pkg: "com.google.android.apps.docs",
    name: "Drive",
    group: "extras",
    folder: "Google",
    tintHex: "#E2E8F0",
    tintName: "Transparent Crystal Glass",
    floorCaustic: "#34D399",
    notes: "True transparent crystal glass squircle (0.06–0.22 alpha) suspending the modern glossy 4-color folded Google Drive ribbon triangle with green, yellow, blue, dark-blue, deep-green, and red fold facets and clear hollow center.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_google_drive_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_google_drive_triClip">
      <path fill-rule="evenodd" d="M45.8 30.6 Q50.2 24 58.6 24 L61.4 24 Q69.8 24 74.2 30.6 L93.2 63.6 Q97.6 71.2 93.2 78.8 Q89.8 84.8 83 84.8 L37 84.8 Q30.2 84.8 26.8 78.8 Q22.4 71.2 26.8 63.6 Z M60 47.4 L47.4 69.2 L72.6 69.2 Z"/>
    </clipPath>
    <radialGradient id="ic_google_drive_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#34D399" stop-opacity="0.46"/>
      <stop offset="52%" stop-color="#FACC15" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#34D399" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_google_drive_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_google_drive_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_google_drive_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#86EFAC" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_google_drive_green" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="55%" stop-color="#00AC47"/>
      <stop offset="100%" stop-color="#00832D"/>
    </linearGradient>
    <linearGradient id="ic_google_drive_yellow" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="54%" stop-color="#FFBA00"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="ic_google_drive_blue" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="55%" stop-color="#2684FC"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <linearGradient id="ic_google_drive_red" x1="10%" y1="10%" x2="90%" y2="90%">
      <stop offset="0%" stop-color="#F87171"/>
      <stop offset="100%" stop-color="#DC2626"/>
    </linearGradient>
    <linearGradient id="ic_google_drive_sheen" x1="14%" y1="8%" x2="72%" y2="72%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.52"/>
      <stop offset="46%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_drive_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_drive_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_google_drive_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_google_drive_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_google_drive_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_google_drive_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_google_drive_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_google_drive_contact)"/>
  <g clip-path="url(#ic_google_drive_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_drive_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_drive_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_google_drive_gshadow)" opacity="0.34">
      <path fill-rule="evenodd" d="M45.8 30.6 Q50.2 24 58.6 24 L61.4 24 Q69.8 24 74.2 30.6 L93.2 63.6 Q97.6 71.2 93.2 78.8 Q89.8 84.8 83 84.8 L37 84.8 Q30.2 84.8 26.8 78.8 Q22.4 71.2 26.8 63.6 Z M60 47.4 L47.4 69.2 L72.6 69.2 Z" fill="#1E293B"/>
    </g>
    <g clip-path="url(#ic_google_drive_triClip)">
      <polygon points="20,76 52,20 68,20 46,72" fill="url(#ic_google_drive_green)"/>
      <polygon points="52,20 68,20 98,74 74,74" fill="url(#ic_google_drive_yellow)"/>
      <polygon points="20,69 98,69 98,88 20,88" fill="url(#ic_google_drive_blue)"/>
      <polygon points="50,30 60,47.4 70,30 60,20" fill="#00832D"/>
      <polygon points="20,69 47.4,69 37,88 20,88" fill="#0066DA"/>
      <polygon points="72.6,69 98,69 98,88 83,88" fill="url(#ic_google_drive_red)"/>
      <path d="M22 22 L98 22 L98 86 L22 86 Z" fill="url(#ic_google_drive_sheen)"/>
      <line x1="47.4" y1="69.2" x2="38" y2="85" stroke="#0F172A" stroke-opacity="0.16" stroke-width="1.2"/>
      <line x1="72.6" y1="69.2" x2="82" y2="85" stroke="#0F172A" stroke-opacity="0.16" stroke-width="1.2"/>
    </g>
    <path fill-rule="evenodd" d="M45.8 30.6 Q50.2 24 58.6 24 L61.4 24 Q69.8 24 74.2 30.6 L93.2 63.6 Q97.6 71.2 93.2 78.8 Q89.8 84.8 83 84.8 L37 84.8 Q30.2 84.8 26.8 78.8 Q22.4 71.2 26.8 63.6 Z M60 47.4 L47.4 69.2 L72.6 69.2 Z" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-opacity="0.78"/>
    <path d="M30.5 64 L49.5 31 Q53.5 26 59 26.2" fill="none" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round" opacity="0.80"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_google_drive_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_google_drive_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_google_drive_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_google_drive_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_google_drive_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_google_drive_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 3. Google One — True Transparent Crystal Glass + Glossy 4-Color "1"
   * ------------------------------------------------------------------------ */
  {
    id: "google_one",
    pkg: "com.google.android.apps.subscriptions.red",
    name: "Google One",
    group: "extras",
    folder: "Google",
    tintHex: "#E2E8F0",
    tintName: "Transparent Crystal Glass",
    floorCaustic: "#60A5FA",
    notes: "Matched to Play Store reference: true transparent crystal glass squircle suspending the sleek rounded-pill 4-color Google One numeral '1' (yellow diagonal arm, red rounded cap, blue middle stem, green rounded foot).",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_google_one_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_google_one_numClip">
      <path d="M58.4 28.2 C62.1 24.7 68.1 24.8 71.6 28.5 C73.3 30.2 74.2 32.5 74.2 34.9 L74.2 84.5 C74.2 89.7 70 94 64.8 94 C59.6 94 55.4 89.7 55.4 84.5 L55.4 49.8 L48.8 56.1 C45 59.7 39.1 59.5 35.5 55.7 C32 51.9 32.1 46 35.9 42.4 Z"/>
    </clipPath>
    <radialGradient id="ic_google_one_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.46"/>
      <stop offset="52%" stop-color="#F87171" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#60A5FA" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_google_one_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_google_one_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_google_one_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#93C5FD" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_google_one_yellow" x1="10%" y1="10%" x2="90%" y2="90%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="54%" stop-color="#FBBC04"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="ic_google_one_red" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#F87171"/>
      <stop offset="55%" stop-color="#EA4335"/>
      <stop offset="100%" stop-color="#DC2626"/>
    </linearGradient>
    <linearGradient id="ic_google_one_blue" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="52%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <linearGradient id="ic_google_one_green" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="52%" stop-color="#34A853"/>
      <stop offset="100%" stop-color="#15803D"/>
    </linearGradient>
    <linearGradient id="ic_google_one_sheen" x1="14%" y1="8%" x2="72%" y2="72%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.50"/>
      <stop offset="46%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_one_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_one_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_google_one_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_google_one_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_google_one_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_google_one_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_google_one_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_google_one_contact)"/>
  <g clip-path="url(#ic_google_one_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_one_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_one_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_google_one_gshadow)" opacity="0.34">
      <path d="M58.4 28.2 C62.1 24.7 68.1 24.8 71.6 28.5 C73.3 30.2 74.2 32.5 74.2 34.9 L74.2 84.5 C74.2 89.7 70 94 64.8 94 C59.6 94 55.4 89.7 55.4 84.5 L55.4 49.8 L48.8 56.1 C45 59.7 39.1 59.5 35.5 55.7 C32 51.9 32.1 46 35.9 42.4 Z" fill="#1E293B"/>
    </g>
    <g clip-path="url(#ic_google_one_numClip)">
      <rect x="30" y="24" width="26" height="40" fill="url(#ic_google_one_yellow)"/>
      <path d="M55.4 24 L76 24 L76 34 L55.4 53 Z" fill="url(#ic_google_one_red)"/>
      <path d="M55.4 50 L76 31 L76 74 L55.4 61 Z" fill="url(#ic_google_one_blue)"/>
      <path d="M55.4 60 L76 73 L76 96 L55.4 96 Z" fill="url(#ic_google_one_green)"/>
      <path d="M32 24 L76 24 L76 96 L32 96 Z" fill="url(#ic_google_one_sheen)"/>
    </g>
    <path d="M58.4 28.2 C62.1 24.7 68.1 24.8 71.6 28.5 C73.3 30.2 74.2 32.5 74.2 34.9 L74.2 84.5 C74.2 89.7 70 94 64.8 94 C59.6 94 55.4 89.7 55.4 84.5 L55.4 49.8 L48.8 56.1 C45 59.7 39.1 59.5 35.5 55.7 C32 51.9 32.1 46 35.9 42.4 Z" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-opacity="0.78"/>
    <path d="M38 45 L58.5 29" fill="none" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round" opacity="0.80"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_google_one_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_google_one_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_google_one_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_google_one_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_google_one_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_google_one_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 4. Google TV — True Transparent Crystal Glass + 4-Color Rounded TV Frame
   * ------------------------------------------------------------------------ */
  {
    id: "google_tv",
    pkg: "com.google.android.videos",
    name: "Google TV",
    group: "extras",
    folder: "Google",
    tintHex: "#E2E8F0",
    tintName: "Transparent Crystal Glass",
    floorCaustic: "#38BDF8",
    notes: "Matched to Play Store reference: true transparent crystal glass squircle suspending the hollow 4-color interlocking rounded-TV ribbon badge (green left, blue top, red right, yellow bottom) with crystal center window.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_google_tv_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_google_tv_frameClip">
      <path fill-rule="evenodd" d="M36 32 L84 32 Q98 32 98 46 L98 74 Q98 88 84 88 L36 88 Q22 88 22 74 L22 46 Q22 32 36 32 Z M36 45 L84 45 L84 75 L36 75 Z"/>
    </clipPath>
    <radialGradient id="ic_google_tv_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.46"/>
      <stop offset="52%" stop-color="#FACC15" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_google_tv_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_google_tv_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_google_tv_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#93C5FD" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_google_tv_green" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="55%" stop-color="#34A853"/>
      <stop offset="100%" stop-color="#15803D"/>
    </linearGradient>
    <linearGradient id="ic_google_tv_blue" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="55%" stop-color="#4285F4"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <linearGradient id="ic_google_tv_red" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F87171"/>
      <stop offset="55%" stop-color="#EA4335"/>
      <stop offset="100%" stop-color="#DC2626"/>
    </linearGradient>
    <linearGradient id="ic_google_tv_yellow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="55%" stop-color="#FBBC04"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="ic_google_tv_sheen" x1="14%" y1="8%" x2="72%" y2="72%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.50"/>
      <stop offset="46%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_tv_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_tv_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_google_tv_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_google_tv_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_google_tv_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_google_tv_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_google_tv_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_google_tv_contact)"/>
  <g clip-path="url(#ic_google_tv_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_tv_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_tv_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_google_tv_gshadow)" opacity="0.34">
      <path fill-rule="evenodd" d="M36 32 L84 32 Q98 32 98 46 L98 74 Q98 88 84 88 L36 88 Q22 88 22 74 L22 46 Q22 32 36 32 Z M36 45 L84 45 L84 75 L36 75 Z" fill="#1E293B"/>
    </g>
    <g clip-path="url(#ic_google_tv_frameClip)">
      <path d="M22 30 L45 30 L36 45 L36 76 L22 76 Z" fill="url(#ic_google_tv_green)"/>
      <path d="M84 44 L98 44 L98 88 L76 88 L84 75 Z" fill="url(#ic_google_tv_red)"/>
      <path d="M46 30 Q36 30 36 46 L84 46 Q96 46 98 54 L98 30 Z" fill="url(#ic_google_tv_blue)"/>
      <path d="M22 66 Q24 75 36 75 L84 75 Q84 88 74 88 L22 88 Z" fill="url(#ic_google_tv_yellow)"/>
      <path d="M22 30 L98 30 L98 90 L22 90 Z" fill="url(#ic_google_tv_sheen)"/>
    </g>
    <path fill-rule="evenodd" d="M36 32 L84 32 Q98 32 98 46 L98 74 Q98 88 84 88 L36 88 Q22 88 22 74 L22 46 Q22 32 36 32 Z M36 45 L84 45 L84 75 L36 75 Z" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-opacity="0.78"/>
    <path d="M26 42 Q26 35 35 35 L82 35" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.82"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_google_tv_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_google_tv_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_google_tv_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_google_tv_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_google_tv_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_google_tv_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 5. Google Wallet — Full-Bleed Thick-Glass Stacked Cards & Blue Pocket
   * ------------------------------------------------------------------------ */
  {
    id: "google_wallet",
    pkg: "com.google.android.apps.walletnfcrel",
    name: "Wallet",
    group: "extras",
    folder: "Google",
    tintHex: "#4285F4",
    tintName: "Full-Bleed Wallet Glass",
    causticHex: "#3B82F6",
    floorCaustic: "#3B82F6",
    notes: "Full-bleed 104x104 thick-glass squircle wallet: upper 42% shows stacked glossy emerald-green, sunburst-yellow, and crimson-red molded glass cards flush edge-to-edge with depth shadows and top sheen lines; lower 60% is the sculpted Google Blue curved front pocket with recessed center lip/notch and crisp specular bevel catchlight.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_google_wallet_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_google_wallet_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.62"/>
      <stop offset="54%" stop-color="#34A853" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#3B82F6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_google_wallet_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#172554" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_google_wallet_green" x1="8%" y1="0%" x2="92%" y2="100%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="48%" stop-color="#34A853"/>
      <stop offset="100%" stop-color="#15803D"/>
    </linearGradient>
    <linearGradient id="ic_google_wallet_yellow" x1="8%" y1="0%" x2="92%" y2="100%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="52%" stop-color="#FBBC04"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
    <linearGradient id="ic_google_wallet_red" x1="8%" y1="0%" x2="92%" y2="100%">
      <stop offset="0%" stop-color="#F87171"/>
      <stop offset="52%" stop-color="#EA4335"/>
      <stop offset="100%" stop-color="#B91C1C"/>
    </linearGradient>
    <linearGradient id="ic_google_wallet_blue" x1="10%" y1="6%" x2="90%" y2="96%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="32%" stop-color="#4285F4"/>
      <stop offset="72%" stop-color="#1A73E8"/>
      <stop offset="100%" stop-color="#1557B0"/>
    </linearGradient>
    <radialGradient id="ic_google_wallet_bloom" cx="76%" cy="86%" r="64%">
      <stop offset="0%" stop-color="#93C5FD" stop-opacity="0.56"/>
      <stop offset="48%" stop-color="#38BDF8" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#172554" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_google_wallet_cardShadow" x1="0%" y1="100%" x2="0%" y2="0%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_wallet_lipGlow" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.35"/>
      <stop offset="28%" stop-color="#FFFFFF" stop-opacity="0.88"/>
      <stop offset="50%" stop-color="#E0F2FE" stop-opacity="0.96"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.82"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.30"/>
    </linearGradient>
    <linearGradient id="ic_google_wallet_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="46%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_wallet_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#14532D" stop-opacity="0.72"/>
      <stop offset="32%" stop-color="#1D4ED8" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#93C5FD" stop-opacity="0.76"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_google_wallet_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="30%" stop-color="#BBF7D0" stop-opacity="0.46"/>
      <stop offset="66%" stop-color="#93C5FD" stop-opacity="0.52"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_google_wallet_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#E0F2FE" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_google_wallet_gshadow" x="-15%" y="-30%" width="130%" height="160%">
      <feGaussianBlur stdDeviation="2.2"/>
    </filter>
    <filter id="ic_google_wallet_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_google_wallet_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_google_wallet_contact)"/>
  <g clip-path="url(#ic_google_wallet_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_wallet_green)"/>
    <rect x="8" y="17" width="104" height="6.5" fill="url(#ic_google_wallet_cardShadow)"/>
    <path d="M8 28 Q8 23 14 23 L106 23 Q112 23 112 28 L112 58 L8 58 Z" fill="url(#ic_google_wallet_yellow)"/>
    <path d="M8 24.4 L112 24.4" fill="none" stroke="#FFFFFF" stroke-width="1.35" stroke-opacity="0.68"/>
    <path d="M8 23 L112 23" fill="none" stroke="#FEF9C3" stroke-width="0.9" stroke-opacity="0.55"/>
    <rect x="8" y="30.5" width="104" height="6.5" fill="url(#ic_google_wallet_cardShadow)"/>
    <path d="M8 42 Q8 36.5 14 36.5 L106 36.5 Q112 36.5 112 42 L112 76 L8 76 Z" fill="url(#ic_google_wallet_red)"/>
    <path d="M8 38.0 L112 38.0" fill="none" stroke="#FFFFFF" stroke-width="1.35" stroke-opacity="0.64"/>
    <path d="M8 36.5 L112 36.5" fill="none" stroke="#FECACA" stroke-width="0.9" stroke-opacity="0.52"/>
    <path d="M8 47.5 C22 47.5 31.5 50 41 57.5 C47.8 62.9 53 65 60 65 C67 65 72.2 62.9 79 57.5 C88.5 50 98 47.5 112 47.5 L112 58 L8 58 Z" fill="#450A0A" opacity="0.34" filter="url(#ic_google_wallet_gshadow)"/>
    <path d="M8 49 C22 49 32 51.5 41.5 58.6 C48.2 63.7 53.2 65.8 60 65.8 C66.8 65.8 71.8 63.7 78.5 58.6 C88 51.5 98 49 112 49 L112 112 L8 112 Z" fill="url(#ic_google_wallet_blue)"/>
    <path d="M8 49 C22 49 32 51.5 41.5 58.6 C48.2 63.7 53.2 65.8 60 65.8 C66.8 65.8 71.8 63.7 78.5 58.6 C88 51.5 98 49 112 49 L112 112 L8 112 Z" fill="url(#ic_google_wallet_bloom)"/>
    <path d="M8 49 C22 49 32 51.5 41.5 58.6 C48.2 63.7 53.2 65.8 60 65.8 C66.8 65.8 71.8 63.7 78.5 58.6 C88 51.5 98 49 112 49" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-opacity="0.18"/>
    <path d="M8 50.2 C22 50.2 32 52.7 41.5 59.8 C48.2 64.9 53.2 67 60 67 C66.8 67 71.8 64.9 78.5 59.8 C88 52.7 98 50.2 112 50.2" fill="none" stroke="url(#ic_google_wallet_lipGlow)" stroke-width="1.6"/>
    <path d="M8 54.6 C22 54.6 31.8 57.2 41.2 64.3 C48 69.5 53.2 71.6 60 71.6 C66.8 71.6 72 69.5 78.8 64.3 C88.2 57.2 98 54.6 112 54.6" fill="none" stroke="#0F2D6B" stroke-width="1.1" stroke-opacity="0.22"/>
    <path d="M8 55.8 C22 55.8 31.8 58.4 41.2 65.5 C48 70.7 53.2 72.8 60 72.8 C66.8 72.8 72 70.7 78.8 65.5 C88.2 58.4 98 55.8 112 55.8" fill="none" stroke="#BFDBFE" stroke-width="0.9" stroke-opacity="0.30"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0F172A" stroke-opacity="0.16" stroke-width="5"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_google_wallet_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_google_wallet_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_google_wallet_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_google_wallet_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_google_wallet_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_google_wallet_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 6. Google Lens — Full-Bleed Smoked Optical Sapphire Viewfinder Chassis
   * ------------------------------------------------------------------------ */
  {
    id: "google_lens",
    pkg: "com.google.ar.lens",
    name: "Lens",
    group: "extras",
    folder: "Google",
    tintHex: "#1B283E",
    tintName: "Smoked Optical Sapphire",
    causticHex: "#38BDF8",
    floorCaustic: "#38BDF8",
    notes: "Full-bleed 104x104 smoked obsidian-sapphire optical viewfinder chassis (#101828 to #1B283E) framed edge-to-edge by bold 4-color Google Lens quadrant corner bracket arcs (Blue top-left, Red top-right, Yellow bottom-left, glossy Emerald-Green shutter orb lower-right) around a large luminous faceted cerulean aperture lens.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_google_lens_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_google_lens_irisClip">
      <circle cx="60" cy="60" r="20.2"/>
    </clipPath>
    <radialGradient id="ic_google_lens_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.56"/>
      <stop offset="52%" stop-color="#34A853" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_google_lens_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.42"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_google_lens_body" cx="46%" cy="42%" r="68%">
      <stop offset="0%" stop-color="#243554"/>
      <stop offset="46%" stop-color="#1B283E"/>
      <stop offset="82%" stop-color="#101828"/>
      <stop offset="100%" stop-color="#0A101D"/>
    </radialGradient>
    <radialGradient id="ic_google_lens_bloom" cx="76%" cy="84%" r="62%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.26"/>
      <stop offset="48%" stop-color="#34A853" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0.18"/>
    </radialGradient>
    <linearGradient id="ic_google_lens_blueArc" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="50%" stop-color="#4285F4"/>
      <stop offset="100%" stop-color="#1A73E8"/>
    </linearGradient>
    <linearGradient id="ic_google_lens_redArc" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F87171"/>
      <stop offset="52%" stop-color="#EA4335"/>
      <stop offset="100%" stop-color="#C5221F"/>
    </linearGradient>
    <linearGradient id="ic_google_lens_yellowArc" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="52%" stop-color="#FBBC04"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
    <radialGradient id="ic_google_lens_greenOrb" cx="36%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#86EFAC"/>
      <stop offset="38%" stop-color="#34A853"/>
      <stop offset="78%" stop-color="#15803D"/>
      <stop offset="100%" stop-color="#052E16"/>
    </radialGradient>
    <linearGradient id="ic_google_lens_bezelRing" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#94A3B8"/>
      <stop offset="34%" stop-color="#334155"/>
      <stop offset="68%" stop-color="#0F172A"/>
      <stop offset="100%" stop-color="#475569"/>
    </linearGradient>
    <radialGradient id="ic_google_lens_lensOrb" cx="36%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#BAE6FD"/>
      <stop offset="28%" stop-color="#4285F4"/>
      <stop offset="66%" stop-color="#1A73E8"/>
      <stop offset="100%" stop-color="#0E3477"/>
    </radialGradient>
    <radialGradient id="ic_google_lens_pupil" cx="42%" cy="38%" r="64%">
      <stop offset="0%" stop-color="#1E3A8A"/>
      <stop offset="52%" stop-color="#0B1936"/>
      <stop offset="100%" stop-color="#020617"/>
    </radialGradient>
    <linearGradient id="ic_google_lens_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="46%" stop-color="#E0F2FE" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_lens_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.88"/>
      <stop offset="34%" stop-color="#3B82F6" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#CBD5E1" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_google_lens_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="32%" stop-color="#93C5FD" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#38BDF8" stop-opacity="0.40"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_google_lens_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.42"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#E0F2FE" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_google_lens_gshadow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_google_lens_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110.5" rx="44" ry="9" fill="url(#ic_google_lens_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_google_lens_contact)"/>
  <g clip-path="url(#ic_google_lens_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_lens_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_lens_bloom)"/>
    <circle cx="60" cy="60" r="39" fill="none" stroke="#93C5FD" stroke-width="0.9" stroke-opacity="0.09"/>
    <circle cx="60" cy="60" r="31.5" fill="none" stroke="#93C5FD" stroke-width="0.8" stroke-opacity="0.12"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#020617" stroke-opacity="0.34" stroke-width="5"/>
    <g transform="translate(1.5,2.6)" filter="url(#ic_google_lens_gshadow)" opacity="0.52" fill="none" stroke="#020617" stroke-width="9.2" stroke-linecap="round">
      <path d="M21 51 L21 34 A13 13 0 0 1 34 21 L51 21"/>
      <path d="M69 21 L86 21 A13 13 0 0 1 99 34 L99 51"/>
      <path d="M21 69 L21 86 A13 13 0 0 0 34 99 L54 99"/>
      <circle cx="85.5" cy="85.5" r="10.4" fill="#020617" stroke="none"/>
    </g>
    <path d="M21 51 L21 34 A13 13 0 0 1 34 21 L51 21" fill="none" stroke="url(#ic_google_lens_blueArc)" stroke-width="8.8" stroke-linecap="round"/>
    <path d="M69 21 L86 21 A13 13 0 0 1 99 34 L99 51" fill="none" stroke="url(#ic_google_lens_redArc)" stroke-width="8.8" stroke-linecap="round"/>
    <path d="M21 69 L21 86 A13 13 0 0 0 34 99 L54 99" fill="none" stroke="url(#ic_google_lens_yellowArc)" stroke-width="8.8" stroke-linecap="round"/>
    <path d="M22.2 44 L22.2 34 A11.8 11.8 0 0 1 34 22.2 L45 22.2" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.56"/>
    <path d="M72 22.2 L86 22.2 A11.8 11.8 0 0 1 97.8 34 L97.8 43" fill="none" stroke="#FFFFFF" stroke-width="1.45" stroke-linecap="round" opacity="0.52"/>
    <path d="M22.2 74 L22.2 86 A11.8 11.8 0 0 0 34 97.8 L47 97.8" fill="none" stroke="#FEF9C3" stroke-width="1.35" stroke-linecap="round" opacity="0.46"/>
    <circle cx="85.5" cy="85.5" r="10.2" fill="url(#ic_google_lens_greenOrb)" stroke="#86EFAC" stroke-width="1.0" stroke-opacity="0.72"/>
    <ellipse cx="82.2" cy="81.6" rx="3.4" ry="2.0" transform="rotate(-34 82.2 81.6)" fill="#FFFFFF" opacity="0.88"/>
    <circle cx="89.4" cy="89.6" r="1.3" fill="#BBF7D0" opacity="0.58"/>
    <circle cx="61.8" cy="63.4" r="26.4" fill="#020617" opacity="0.62" filter="url(#ic_google_lens_gshadow)"/>
    <circle cx="60" cy="60" r="25.8" fill="url(#ic_google_lens_bezelRing)" stroke="#020617" stroke-width="1.0"/>
    <circle cx="60" cy="60" r="22.8" fill="#091326" stroke="#38BDF8" stroke-width="0.9" stroke-opacity="0.38"/>
    <g clip-path="url(#ic_google_lens_irisClip)">
      <circle cx="60" cy="60" r="20.2" fill="url(#ic_google_lens_lensOrb)"/>
      <polygon points="60,39.8 78,49 60,60" fill="#7DD3FC" fill-opacity="0.24"/>
      <polygon points="78,49 78,71 60,60" fill="#1D4ED8" fill-opacity="0.28"/>
      <polygon points="78,71 60,80.2 60,60" fill="#0C2A6E" fill-opacity="0.42"/>
      <polygon points="60,80.2 42,71 60,60" fill="#1E40AF" fill-opacity="0.28"/>
      <polygon points="42,71 42,49 60,60" fill="#38BDF8" fill-opacity="0.22"/>
      <polygon points="42,49 60,39.8 60,60" fill="#BAE6FD" fill-opacity="0.26"/>
      <circle cx="60" cy="60" r="12.2" fill="none" stroke="#93C5FD" stroke-width="0.85" stroke-opacity="0.45"/>
      <circle cx="60" cy="60" r="8.8" fill="url(#ic_google_lens_pupil)" stroke="#38BDF8" stroke-width="0.95" stroke-opacity="0.56"/>
      <path d="M45.2 52.6 A16.8 16.8 0 0 1 70.2 47.0" fill="none" stroke="#E0F2FE" stroke-width="1.9" stroke-linecap="round" opacity="0.76"/>
      <path d="M51.8 74.6 A15.6 15.6 0 0 0 74.4 66.8" fill="none" stroke="#38BDF8" stroke-width="1.7" stroke-linecap="round" opacity="0.68"/>
      <ellipse cx="52.6" cy="51.4" rx="5.4" ry="3.0" transform="rotate(-34 52.6 51.4)" fill="#FFFFFF" opacity="0.92"/>
      <circle cx="58.6" cy="47.2" r="1.6" fill="#FFFFFF" opacity="0.84"/>
      <ellipse cx="67.8" cy="68.8" rx="3.0" ry="1.8" transform="rotate(-32 67.8 68.8)" fill="#7DD3FC" opacity="0.74"/>
    </g>
    <circle cx="60" cy="60" r="20.2" fill="none" stroke="#93C5FD" stroke-width="1.15" stroke-opacity="0.60"/>
    <path d="M8 50 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 60 Z" fill="url(#ic_google_lens_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_google_lens_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_google_lens_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_google_lens_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_google_lens_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_google_lens_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 7. Contacts — Authentic Vivid Cobalt/Azure Google Contacts Squircle
   * ------------------------------------------------------------------------ */
  {
    id: "google_contacts",
    pkg: "com.google.android.contacts",
    name: "Contacts",
    group: "extras",
    folder: "Google",
    tintHex: "#2563EB",
    tintName: "Cobalt-Azure Glass",
    floorCaustic: "#3B82F6",
    notes: "Authentic vivid cobalt/azure Google Contacts brand blue thick glass squircle with crisp porcelain-white circular head and rounded pill-shoulder bust silhouette matching the Play Store reference layered crescent contour.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_google_contacts_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_google_contacts_torsoClip">
      <path d="M29 79 C29 66.8 39 60 51.5 60 L68.5 60 C81 60 91 66.8 91 79 C91 86.2 85.2 91 78 91 L42 91 C34.8 91 29 86.2 29 79 Z"/>
    </clipPath>
    <radialGradient id="ic_google_contacts_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#60A5FA" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#3B82F6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_google_contacts_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#172554" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#172554" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#172554" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_google_contacts_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#1D4ED8" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#2563EB" stop-opacity="0.86"/>
      <stop offset="74%" stop-color="#3B82F6" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#1E40AF" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_google_contacts_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#BFDBFE" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#60A5FA" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0.18"/>
    </radialGradient>
    <linearGradient id="ic_google_contacts_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#F0F7FF"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
    <linearGradient id="ic_google_contacts_layer" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#C7D2FE" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#93C5FD" stop-opacity="0.76"/>
    </linearGradient>
    <linearGradient id="ic_google_contacts_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_contacts_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.76"/>
      <stop offset="34%" stop-color="#2563EB" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#93C5FD" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_google_contacts_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#BFDBFE" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#60A5FA" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_google_contacts_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_google_contacts_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_google_contacts_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_google_contacts_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_google_contacts_contact)"/>
  <g clip-path="url(#ic_google_contacts_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_contacts_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_contacts_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#1D4ED8" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_google_contacts_gshadow)" opacity="0.42">
      <circle cx="60" cy="40.5" r="14.2" fill="#172554"/>
      <path d="M29 79 C29 66.8 39 60 51.5 60 L68.5 60 C81 60 91 66.8 91 79 C91 86.2 85.2 91 78 91 L42 91 C34.8 91 29 86.2 29 79 Z" fill="#172554"/>
    </g>
    <circle cx="60" cy="40.5" r="14.2" fill="url(#ic_google_contacts_glyph)" stroke="#FFFFFF" stroke-width="1.1"/>
    <path d="M51 35 A11 11 0 0 1 67 32" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.92"/>
    <g clip-path="url(#ic_google_contacts_torsoClip)">
      <path d="M29 79 C29 66.8 39 60 51.5 60 L68.5 60 C81 60 91 66.8 91 79 C91 86.2 85.2 91 78 91 L42 91 C34.8 91 29 86.2 29 79 Z" fill="url(#ic_google_contacts_layer)"/>
      <path d="M40.5 79 C40.5 66.8 49.5 60 61.5 60 L72 60 C83 60 92 66.8 92 79 C92 86.5 86 92 78 92 L50 92 C44 92 40.5 86.5 40.5 79 Z" fill="url(#ic_google_contacts_glyph)"/>
    </g>
    <path d="M29 79 C29 66.8 39 60 51.5 60 L68.5 60 C81 60 91 66.8 91 79 C91 86.2 85.2 91 78 91 L42 91 C34.8 91 29 86.2 29 79 Z" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-opacity="0.88"/>
    <path d="M36 69 Q45 62.6 60 62.6 L74 62.6" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.86"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_google_contacts_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_google_contacts_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_google_contacts_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_google_contacts_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_google_contacts_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_google_contacts_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 8. Find Hub — True Transparent Crystal Glass + 4-Color Beacon Ring
   * ------------------------------------------------------------------------ */
  {
    id: "find_hub",
    pkg: "com.google.android.apps.adm",
    name: "Find Hub",
    group: "extras",
    folder: "Google",
    tintHex: "#E2E8F0",
    tintName: "Transparent Crystal Glass",
    floorCaustic: "#3B82F6",
    notes: "Matched to Play Store reference: true transparent crystal glass squircle suspending the concentric 4-quadrant Find Hub beacon ring (sky-blue TL, cobalt TR, forest-green BL, emerald BR) with red top-right and amber bottom-left outer radar fins and clear crystal center hole.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_find_hub_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_find_hub_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.46"/>
      <stop offset="52%" stop-color="#34D399" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#3B82F6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_find_hub_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_find_hub_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_find_hub_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#93C5FD" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_find_hub_sky" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="100%" stop-color="#5C96FF"/>
    </linearGradient>
    <linearGradient id="ic_find_hub_cobalt" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1D4ED8"/>
      <stop offset="100%" stop-color="#0A56D1"/>
    </linearGradient>
    <linearGradient id="ic_find_hub_forest" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#16A34A"/>
      <stop offset="100%" stop-color="#107E35"/>
    </linearGradient>
    <linearGradient id="ic_find_hub_mint" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="100%" stop-color="#34A853"/>
    </linearGradient>
    <linearGradient id="ic_find_hub_red" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F87171"/>
      <stop offset="100%" stop-color="#EA4335"/>
    </linearGradient>
    <linearGradient id="ic_find_hub_yellow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="100%" stop-color="#FBBC04"/>
    </linearGradient>
    <linearGradient id="ic_find_hub_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_find_hub_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_find_hub_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_find_hub_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_find_hub_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_find_hub_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_find_hub_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_find_hub_contact)"/>
  <g clip-path="url(#ic_find_hub_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_find_hub_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_find_hub_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_find_hub_gshadow)" opacity="0.32" fill="#1E293B">
      <path d="M60 22.8 Q60 19 63.8 19.2 A41 41 0 0 1 100.8 56.2 Q101 60 97.2 60 L87 60 A27 27 0 0 0 60 33 Z"/>
      <path d="M60 97.2 Q60 101 56.2 100.8 A41 41 0 0 1 19.2 63.8 Q19 60 22.8 60 L33 60 A27 27 0 0 0 60 87 Z"/>
      <path fill-rule="evenodd" d="M60 33 A27 27 0 1 1 59.99 33 Z M60 48 A12 12 0 1 0 60.01 48 Z"/>
    </g>
    <path d="M60 22.8 Q60 19 63.8 19.2 A41 41 0 0 1 100.8 56.2 Q101 60 97.2 60 L87 60 A27 27 0 0 0 60 33 Z" fill="url(#ic_find_hub_red)" stroke="#FFFFFF" stroke-width="1.0" stroke-opacity="0.62"/>
    <path d="M60 97.2 Q60 101 56.2 100.8 A41 41 0 0 1 19.2 63.8 Q19 60 22.8 60 L33 60 A27 27 0 0 0 60 87 Z" fill="url(#ic_find_hub_yellow)" stroke="#FFFFFF" stroke-width="1.0" stroke-opacity="0.62"/>
    <path d="M33 60 A27 27 0 0 1 60 33 L60 48 A12 12 0 0 0 48 60 Z" fill="url(#ic_find_hub_sky)"/>
    <path d="M60 33 A27 27 0 0 1 87 60 L72 60 A12 12 0 0 0 60 48 Z" fill="url(#ic_find_hub_cobalt)"/>
    <path d="M87 60 A27 27 0 0 1 60 87 L60 72 A12 12 0 0 0 72 60 Z" fill="url(#ic_find_hub_mint)"/>
    <path d="M60 87 A27 27 0 0 1 33 60 L48 60 A12 12 0 0 0 60 72 Z" fill="url(#ic_find_hub_forest)"/>
    <path fill-rule="evenodd" d="M60 33 A27 27 0 1 1 59.99 33 Z M60 48 A12 12 0 1 0 60.01 48 Z" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-opacity="0.72"/>
    <path d="M64 22.4 A37.5 37.5 0 0 1 93.8 43" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.74"/>
    <path d="M36.5 55 A24 24 0 0 1 56 36" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.76"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_find_hub_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_find_hub_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_find_hub_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_find_hub_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_find_hub_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_find_hub_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 9. Personal Safety — True Transparent Crystal Glass + Red/Blue Star of Life
   * ------------------------------------------------------------------------ */
  {
    id: "personal_safety",
    pkg: "com.google.android.apps.safetyhub",
    name: "Safety",
    group: "extras",
    folder: "Google",
    tintHex: "#E2E8F0",
    tintName: "Transparent Crystal Glass",
    floorCaustic: "#F87171",
    notes: "Matched faithfully to Play Store reference: true transparent crystal glass squircle suspending the 6-armed rounded-pill Star of Life asterisk with its vivid red left chevron pointing into the center and layered two-tone cobalt/azure blue vertical and right arms.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_personal_safety_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_personal_safety_starClip">
      <rect x="50" y="23" width="20" height="74" rx="10"/>
      <rect x="50" y="23" width="20" height="74" rx="10" transform="rotate(60 60 60)"/>
      <rect x="50" y="23" width="20" height="74" rx="10" transform="rotate(120 60 60)"/>
    </clipPath>
    <radialGradient id="ic_personal_safety_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F87171" stop-opacity="0.44"/>
      <stop offset="52%" stop-color="#3B82F6" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#F87171" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_personal_safety_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_personal_safety_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_personal_safety_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#FCA5A5" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_personal_safety_blueDark" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1967D2"/>
      <stop offset="100%" stop-color="#0B57D0"/>
    </linearGradient>
    <linearGradient id="ic_personal_safety_blueLight" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <linearGradient id="ic_personal_safety_redTop" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#EF4444"/>
      <stop offset="100%" stop-color="#DC2626"/>
    </linearGradient>
    <linearGradient id="ic_personal_safety_redBot" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#EA4335"/>
      <stop offset="100%" stop-color="#B91C1C"/>
    </linearGradient>
    <linearGradient id="ic_personal_safety_sheen" x1="14%" y1="8%" x2="72%" y2="72%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.48"/>
      <stop offset="46%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_personal_safety_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_personal_safety_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_personal_safety_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_personal_safety_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_personal_safety_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_personal_safety_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_personal_safety_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_personal_safety_contact)"/>
  <g clip-path="url(#ic_personal_safety_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_personal_safety_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_personal_safety_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_personal_safety_gshadow)" opacity="0.34" fill="#1E293B">
      <rect x="50" y="23" width="20" height="74" rx="10"/>
      <rect x="50" y="23" width="20" height="74" rx="10" transform="rotate(60 60 60)"/>
      <rect x="50" y="23" width="20" height="74" rx="10" transform="rotate(120 60 60)"/>
    </g>
    <g clip-path="url(#ic_personal_safety_starClip)">
      <rect x="20" y="20" width="80" height="80" fill="url(#ic_personal_safety_blueDark)"/>
      <polygon points="80,60 100,48 100,98 48,98 48,72" fill="url(#ic_personal_safety_blueLight)"/>
      <polygon points="60,20 74,20 74,98 60,98" fill="#0B57D0" fill-opacity="0.28"/>
      <polygon points="18,24.2 80,60 40,60 18,47.3" fill="url(#ic_personal_safety_redTop)"/>
      <polygon points="18,95.8 80,60 40,60 18,72.7" fill="url(#ic_personal_safety_redBot)"/>
      <line x1="40" y1="60" x2="80" y2="60" stroke="#7F1D1D" stroke-opacity="0.22" stroke-width="1.0"/>
      <rect x="20" y="20" width="80" height="80" fill="url(#ic_personal_safety_sheen)"/>
    </g>
    <g fill="none" stroke="#FFFFFF" stroke-width="1.0" stroke-opacity="0.58">
      <rect x="50" y="23" width="20" height="74" rx="10"/>
      <rect x="50" y="23" width="20" height="74" rx="10" transform="rotate(60 60 60)"/>
      <rect x="50" y="23" width="20" height="74" rx="10" transform="rotate(120 60 60)"/>
    </g>
    <path d="M52.5 31 A8 8 0 0 1 66 26.8" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.72"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_personal_safety_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_personal_safety_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_personal_safety_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_personal_safety_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_personal_safety_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_personal_safety_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 10. Google Meet — True Transparent Crystal Glass + 4-Color Camera Ribbon
   * ------------------------------------------------------------------------ */
  {
    id: "google_meet",
    pkg: "com.google.android.apps.tachyon",
    name: "Meet",
    group: "extras",
    folder: "Google",
    tintHex: "#E2E8F0",
    tintName: "Transparent Crystal Glass",
    floorCaustic: "#34D399",
    notes: "True transparent crystal glass squircle suspending the 4-color folded Google Meet video camera ribbon (red top-left corner flap, yellow top bar, blue left/bottom-left bars, green bottom/right bars and folded lens cone) with clear hollow center.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_google_meet_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_google_meet_camClip">
      <path fill-rule="evenodd" d="M38.5 32 L68.5 32 Q77 32 77 40.5 L77 48 L92.6 35.6 Q97 32.1 97 37.8 L97 82.2 Q97 87.9 92.6 84.4 L77 72 L77 79.5 Q77 88 68.5 88 L30.5 88 Q22 88 22 79.5 L22 48.5 Z M36 46.5 L62 46.5 L62 73.5 L36 73.5 Z"/>
    </clipPath>
    <radialGradient id="ic_google_meet_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#34D399" stop-opacity="0.46"/>
      <stop offset="52%" stop-color="#60A5FA" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#34D399" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_google_meet_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_google_meet_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_google_meet_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#86EFAC" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_google_meet_red" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F87171"/>
      <stop offset="100%" stop-color="#EA4335"/>
    </linearGradient>
    <linearGradient id="ic_google_meet_yellow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="100%" stop-color="#FFBA00"/>
    </linearGradient>
    <linearGradient id="ic_google_meet_blue" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="100%" stop-color="#2684FC"/>
    </linearGradient>
    <linearGradient id="ic_google_meet_green" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="55%" stop-color="#00AC47"/>
      <stop offset="100%" stop-color="#00832D"/>
    </linearGradient>
    <linearGradient id="ic_google_meet_sheen" x1="14%" y1="8%" x2="72%" y2="72%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.50"/>
      <stop offset="46%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_meet_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_meet_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_google_meet_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_google_meet_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_google_meet_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_google_meet_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_google_meet_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_google_meet_contact)"/>
  <g clip-path="url(#ic_google_meet_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_meet_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_meet_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_google_meet_gshadow)" opacity="0.34">
      <path fill-rule="evenodd" d="M38.5 32 L68.5 32 Q77 32 77 40.5 L77 48 L92.6 35.6 Q97 32.1 97 37.8 L97 82.2 Q97 87.9 92.6 84.4 L77 72 L77 79.5 Q77 88 68.5 88 L30.5 88 Q22 88 22 79.5 L22 48.5 Z M36 46.5 L62 46.5 L62 73.5 L36 73.5 Z" fill="#1E293B"/>
    </g>
    <g clip-path="url(#ic_google_meet_camClip)">
      <polygon points="22,48.5 38.5,32 38.5,48.5" fill="url(#ic_google_meet_red)"/>
      <rect x="38.5" y="30" width="40" height="30" fill="url(#ic_google_meet_yellow)"/>
      <path d="M22 48.5 L38.5 48.5 L38.5 73.5 L38.5 88 L22 88 Z" fill="url(#ic_google_meet_blue)"/>
      <rect x="22" y="73.5" width="16.5" height="16.5" fill="#0066DA"/>
      <path d="M38.5 73.5 L62 73.5 L62 60 L98 60 L98 90 L38.5 90 Z" fill="url(#ic_google_meet_green)"/>
      <polygon points="77,48 98,32 98,60 62,60" fill="#00832D"/>
      <path d="M22 30 L98 30 L98 90 L22 90 Z" fill="url(#ic_google_meet_sheen)"/>
    </g>
    <path fill-rule="evenodd" d="M38.5 32 L68.5 32 Q77 32 77 40.5 L77 48 L92.6 35.6 Q97 32.1 97 37.8 L97 82.2 Q97 87.9 92.6 84.4 L77 72 L77 79.5 Q77 88 68.5 88 L30.5 88 Q22 88 22 79.5 L22 48.5 Z M36 46.5 L62 46.5 L62 73.5 L36 73.5 Z" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-opacity="0.78"/>
    <path d="M26 48 L40 34.8 L69 34.8" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.80"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_google_meet_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_google_meet_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_google_meet_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_google_meet_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_google_meet_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_google_meet_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 11. Files by Google — Full-Bleed Blue Folder with 3-Color Peeled Ribbon
   * ------------------------------------------------------------------------ */
  {
    id: "files_by_google",
    pkg: "com.google.android.apps.nbu.files",
    name: "Files",
    group: "extras",
    folder: "Google",
    tintHex: "#4285F4",
    tintName: "Full-Bleed Google Blue Folder",
    causticHex: "#3B82F6",
    floorCaustic: "#3B82F6",
    notes: "Full-bleed 104x104 Google Blue molded thick-glass folder body (#4285F4 to #1967D2) with subtle recessed folder tab contour, signature top-left 3-color peeled corner ribbon (emerald-green, sunburst-yellow, crimson-red) flush edge-to-edge into the squircle corner, soft diagonal fold shadow cast onto the blue body, and glossy fold crease highlight.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_files_by_google_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_files_by_google_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.62"/>
      <stop offset="54%" stop-color="#34A853" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#3B82F6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_files_by_google_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#172554" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_files_by_google_blue" x1="10%" y1="6%" x2="92%" y2="96%">
      <stop offset="0%" stop-color="#5C9EFF"/>
      <stop offset="38%" stop-color="#4285F4"/>
      <stop offset="78%" stop-color="#1967D2"/>
      <stop offset="100%" stop-color="#1557B0"/>
    </linearGradient>
    <radialGradient id="ic_files_by_google_bloom" cx="76%" cy="86%" r="64%">
      <stop offset="0%" stop-color="#93C5FD" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#38BDF8" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#172554" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_files_by_google_tab" x1="14%" y1="0%" x2="86%" y2="100%">
      <stop offset="0%" stop-color="#93C5FD" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#4285F4" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#0D3B8C" stop-opacity="0.20"/>
    </linearGradient>
    <linearGradient id="ic_files_by_google_foldShadow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0A2563" stop-opacity="0.50"/>
      <stop offset="44%" stop-color="#0D3B8C" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#0A2563" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_files_by_google_green" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="52%" stop-color="#34A853"/>
      <stop offset="100%" stop-color="#15803D"/>
    </linearGradient>
    <linearGradient id="ic_files_by_google_yellow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="52%" stop-color="#FBBC04"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
    <linearGradient id="ic_files_by_google_red" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F87171"/>
      <stop offset="52%" stop-color="#EA4335"/>
      <stop offset="100%" stop-color="#B91C1C"/>
    </linearGradient>
    <linearGradient id="ic_files_by_google_creaseGlow" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="30%" stop-color="#FFFFFF" stop-opacity="0.88"/>
      <stop offset="52%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.84"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.18"/>
    </linearGradient>
    <linearGradient id="ic_files_by_google_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="46%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_files_by_google_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#14532D" stop-opacity="0.70"/>
      <stop offset="32%" stop-color="#1967D2" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#93C5FD" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_files_by_google_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="30%" stop-color="#FDE68A" stop-opacity="0.46"/>
      <stop offset="66%" stop-color="#93C5FD" stop-opacity="0.54"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_files_by_google_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#E0F2FE" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_files_by_google_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.8"/>
    </filter>
    <filter id="ic_files_by_google_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_files_by_google_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_files_by_google_contact)"/>
  <g clip-path="url(#ic_files_by_google_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_files_by_google_blue)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_files_by_google_bloom)"/>
    <path d="M8 70 L46 70 Q54 70 60 62 Q66 54 75 54 L112 54 L112 112 L8 112 Z" fill="url(#ic_files_by_google_tab)"/>
    <path d="M8 69.2 L46 69.2 Q54 69.2 60 61.2 Q66 53.2 75 53.2 L112 53.2" fill="none" stroke="#0D3B8C" stroke-width="1.2" stroke-opacity="0.28"/>
    <path d="M8 70.6 L46 70.6 Q54 70.6 60 62.6 Q66 54.6 75 54.6 L112 54.6" fill="none" stroke="#BFDBFE" stroke-width="1.25" stroke-opacity="0.46"/>
    <polygon points="8,80 80,8 106,8 8,106" fill="url(#ic_files_by_google_foldShadow)"/>
    <line x1="9" y1="81" x2="81" y2="9" stroke="#0A2563" stroke-width="4.2" stroke-opacity="0.34" filter="url(#ic_files_by_google_gshadow)"/>
    <polygon points="8,64 64,8 80,8 8,80" fill="url(#ic_files_by_google_red)"/>
    <line x1="8" y1="79.2" x2="79.2" y2="8" stroke="url(#ic_files_by_google_creaseGlow)" stroke-width="1.75"/>
    <line x1="8" y1="65.2" x2="65.2" y2="8" stroke="#7F1D1D" stroke-width="2.6" stroke-opacity="0.30"/>
    <polygon points="8,48 48,8 64,8 8,64" fill="url(#ic_files_by_google_yellow)"/>
    <line x1="8" y1="63.2" x2="63.2" y2="8" stroke="#FEF9C3" stroke-width="1.35" stroke-opacity="0.76"/>
    <line x1="8" y1="49.2" x2="49.2" y2="8" stroke="#92400E" stroke-width="2.6" stroke-opacity="0.28"/>
    <polygon points="8,8 48,8 8,48" fill="url(#ic_files_by_google_green)"/>
    <line x1="8" y1="47.2" x2="47.2" y2="8" stroke="#DCFCE7" stroke-width="1.35" stroke-opacity="0.74"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0F172A" stroke-opacity="0.16" stroke-width="5"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_files_by_google_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_files_by_google_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_files_by_google_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_files_by_google_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_files_by_google_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_files_by_google_outerRim)" stroke-width="1.7"/>
</svg>`
  }
];
