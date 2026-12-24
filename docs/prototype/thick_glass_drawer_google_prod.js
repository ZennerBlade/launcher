/* ============================================================================
 * Obsidian Launcher — Theme #1: Encased Thick Glass
 * App Drawer Batch 3 — Google Suite, Productivity & Obsidian (13 Icons)
 *
 * Schema per entry:
 *   { id, pkg, name, group, folder, tintName, tintHex, causticHex, notes, svg }
 *
 * Groups:
 *   - "google" (7): Authenticator, Calendar, Docs, Keep Notes, Play Games,
 *                   Remote Desktop, Rewards
 *   - "productivity" (5): Notion, Teams, Microsoft SwiftKey, Todoery, Splitwise
 *   - "obsidian" (1): Obsidian Launcher
 *
 * All SVG <defs> IDs are uniquely prefixed with ic_<id>_.
 * Pure vector SVG: zero <text>, zero <image>, zero external URLs/data URIs.
 * ============================================================================ */

window.THICK_GLASS_DRAWER_GOOGLE_PROD = [
  /* --------------------------------------------------------------------------
   * 1. Google Authenticator — Pearl Crystal + 4-Color 6-Arm Asterisk
   * ------------------------------------------------------------------------ */
  {
    id: "google_authenticator",
    pkg: "com.google.android.apps.authenticator2",
    name: "Authenticator",
    group: "google",
    folder: null,
    tintName: "Pearl Optical Crystal",
    tintHex: "#E2E8F0",
    causticHex: "#4285F4",
    notes: "Matches com.google.android.apps.authenticator2 installed icon: luminous pearl-clear thick crystal squircle housing the iconic 4-color horizontal 6-arm Google asterisk with royal-navy center overlap.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_google_authenticator_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_google_authenticator_armClip">
      <circle cx="60" cy="60" r="14"/>
    </clipPath>
    <radialGradient id="ic_google_authenticator_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#4285F4" stop-opacity="0.44"/>
      <stop offset="48%" stop-color="#34A853" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#4285F4" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_google_authenticator_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_google_authenticator_body" x1="10%" y1="6%" x2="90%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="46%" stop-color="#F8FAFC" stop-opacity="0.90"/>
      <stop offset="100%" stop-color="#E2E8F0" stop-opacity="0.92"/>
    </linearGradient>
    <radialGradient id="ic_google_authenticator_bloom" cx="76%" cy="80%" r="60%">
      <stop offset="0%" stop-color="#DBEAFE" stop-opacity="0.52"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0.08"/>
    </radialGradient>
    <linearGradient id="ic_google_authenticator_yellow" x1="20%" y1="10%" x2="80%" y2="90%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="52%" stop-color="#FBBC04"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="ic_google_authenticator_green" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="50%" stop-color="#34A853"/>
      <stop offset="100%" stop-color="#1E8E3E"/>
    </linearGradient>
    <linearGradient id="ic_google_authenticator_blue" x1="15%" y1="8%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="48%" stop-color="#1A73E8"/>
      <stop offset="100%" stop-color="#1557B0"/>
    </linearGradient>
    <linearGradient id="ic_google_authenticator_red" x1="18%" y1="10%" x2="84%" y2="90%">
      <stop offset="0%" stop-color="#F87171"/>
      <stop offset="48%" stop-color="#EA4335"/>
      <stop offset="100%" stop-color="#C5221F"/>
    </linearGradient>
    <linearGradient id="ic_google_authenticator_navy" x1="10%" y1="10%" x2="90%" y2="90%">
      <stop offset="0%" stop-color="#1E40AF"/>
      <stop offset="100%" stop-color="#174EA6"/>
    </linearGradient>
    <linearGradient id="ic_google_authenticator_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_authenticator_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#CBD5E1" stop-opacity="0.72"/>
      <stop offset="42%" stop-color="#FFFFFF" stop-opacity="0.88"/>
      <stop offset="76%" stop-color="#93C5FD" stop-opacity="0.54"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_google_authenticator_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="48%" stop-color="#E2E8F0" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_google_authenticator_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.18"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.70"/>
    </linearGradient>
    <filter id="ic_google_authenticator_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.2"/>
    </filter>
    <filter id="ic_google_authenticator_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_google_authenticator_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_google_authenticator_contact)"/>
  <g clip-path="url(#ic_google_authenticator_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_authenticator_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_authenticator_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.24"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#94A3B8" stroke-opacity="0.18" stroke-width="4.5"/>
    <!-- Soft glyph cast shadow -->
    <g transform="translate(2.0,3.6)" filter="url(#ic_google_authenticator_gshadow)" opacity="0.28">
      <line x1="33.5" y1="60" x2="86.5" y2="60" stroke="#0F172A" stroke-width="11.6" stroke-linecap="round"/>
      <line x1="46.8" y1="37" x2="73.2" y2="83" stroke="#0F172A" stroke-width="11.6" stroke-linecap="round"/>
      <line x1="73.2" y1="37" x2="46.8" y2="83" stroke="#0F172A" stroke-width="11.6" stroke-linecap="round"/>
    </g>
    <!-- Bottom Red inverted-V chevron -->
    <path d="M46.8 83 L60 60 L73.2 83" fill="none" stroke="url(#ic_google_authenticator_red)" stroke-width="11.6" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Top-left Yellow arm -->
    <line x1="46.8" y1="37" x2="60" y2="60" stroke="url(#ic_google_authenticator_yellow)" stroke-width="11.6" stroke-linecap="round"/>
    <!-- Left horizontal Green arm -->
    <line x1="33.5" y1="60" x2="62.5" y2="60" stroke="url(#ic_google_authenticator_green)" stroke-width="11.6" stroke-linecap="round"/>
    <!-- Top-right + Right Blue chevron -->
    <path d="M73.2 37 L60 60 L86.5 60" fill="none" stroke="url(#ic_google_authenticator_blue)" stroke-width="11.6" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Authentic deep royal-navy overlap triangle at center -->
    <g clip-path="url(#ic_google_authenticator_armClip)">
      <polygon points="53.3,65.8 66.7,65.8 60,54.2" fill="url(#ic_google_authenticator_navy)"/>
    </g>
    <!-- Subtle specular top glints on arms -->
    <line x1="35" y1="56.3" x2="48" y2="56.3" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" opacity="0.46"/>
    <line x1="45.2" y1="37.2" x2="52" y2="49" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.44"/>
    <line x1="71.6" y1="37.2" x2="65.4" y2="47.8" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.40"/>
    <line x1="71" y1="56.3" x2="84.5" y2="56.3" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" opacity="0.42"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_google_authenticator_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.54" filter="url(#ic_google_authenticator_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.38" filter="url(#ic_google_authenticator_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_google_authenticator_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_google_authenticator_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_google_authenticator_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 2. Google Calendar — Pearl Crystal + Classic 4-Color Frame & Blue "31"
   * ------------------------------------------------------------------------ */
  {
    id: "google_calendar",
    pkg: "com.google.android.calendar",
    name: "Calendar",
    group: "google",
    folder: null,
    tintName: "Pearl Optical Crystal",
    tintHex: "#E2E8F0",
    causticHex: "#4285F4",
    notes: "Classic Google Calendar identity encased in bright pearl crystal glass: 4-color folded-corner frame (blue, amber, green, red dog-ear, navy corner) enclosing crisp pure-vector Google blue '31'.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_google_calendar_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_google_calendar_frameClip">
      <path d="M36 28 H84 C88.4 28 92 31.6 92 36 V77 L77 92 H36 C31.6 92 28 88.4 28 84 V36 C28 31.6 31.6 28 36 28 Z"/>
    </clipPath>
    <radialGradient id="ic_google_calendar_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#4285F4" stop-opacity="0.46"/>
      <stop offset="56%" stop-color="#34A853" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#4285F4" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_google_calendar_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_google_calendar_body" x1="10%" y1="6%" x2="90%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="48%" stop-color="#F8FAFC" stop-opacity="0.90"/>
      <stop offset="100%" stop-color="#E2E8F0" stop-opacity="0.92"/>
    </linearGradient>
    <radialGradient id="ic_google_calendar_bloom" cx="76%" cy="80%" r="60%">
      <stop offset="0%" stop-color="#DBEAFE" stop-opacity="0.50"/>
      <stop offset="55%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0.08"/>
    </radialGradient>
    <linearGradient id="ic_google_calendar_blue" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="45%" stop-color="#4285F4"/>
      <stop offset="100%" stop-color="#1A73E8"/>
    </linearGradient>
    <linearGradient id="ic_google_calendar_green" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="100%" stop-color="#34A853"/>
    </linearGradient>
    <linearGradient id="ic_google_calendar_yellow" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="100%" stop-color="#FBBC04"/>
    </linearGradient>
    <linearGradient id="ic_google_calendar_red" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F87171"/>
      <stop offset="100%" stop-color="#DC2626"/>
    </linearGradient>
    <linearGradient id="ic_google_calendar_inner" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F1F5F9"/>
      <stop offset="18%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#F8FAFC"/>
    </linearGradient>
    <linearGradient id="ic_google_calendar_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_calendar_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#CBD5E1" stop-opacity="0.72"/>
      <stop offset="42%" stop-color="#FFFFFF" stop-opacity="0.88"/>
      <stop offset="76%" stop-color="#93C5FD" stop-opacity="0.54"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_google_calendar_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="48%" stop-color="#E2E8F0" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_google_calendar_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.18"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.70"/>
    </linearGradient>
    <filter id="ic_google_calendar_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_google_calendar_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_google_calendar_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_google_calendar_contact)"/>
  <g clip-path="url(#ic_google_calendar_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_calendar_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_calendar_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.22"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#94A3B8" stroke-opacity="0.18" stroke-width="4.5"/>
    <!-- Cast shadow beneath calendar block -->
    <path d="M36 28 H84 C88.4 28 92 31.6 92 36 V77 L77 92 H36 C31.6 92 28 88.4 28 84 V36 C28 31.6 31.6 28 36 28 Z" transform="translate(2.0,3.6)" fill="#0F172A" opacity="0.24" filter="url(#ic_google_calendar_gshadow)"/>
    <!-- Outer 4-color frame -->
    <g clip-path="url(#ic_google_calendar_frameClip)">
      <rect x="28" y="28" width="49" height="49" fill="url(#ic_google_calendar_blue)"/>
      <rect x="77" y="28" width="15" height="15" fill="#1967D2"/>
      <rect x="77" y="43" width="15" height="34" fill="url(#ic_google_calendar_yellow)"/>
      <rect x="28" y="77" width="15" height="15" fill="#188038"/>
      <rect x="43" y="77" width="34" height="15" fill="url(#ic_google_calendar_green)"/>
      <polygon points="77,77 92,77 77,92" fill="url(#ic_google_calendar_red)"/>
      <!-- Inner white calendar well -->
      <rect x="43" y="43" width="34" height="34" fill="url(#ic_google_calendar_inner)"/>
      <rect x="43" y="43" width="34" height="1.5" fill="#0F172A" opacity="0.08"/>
      <rect x="43" y="43" width="1.5" height="34" fill="#0F172A" opacity="0.06"/>
      <!-- Subtle top rim highlight across blue header -->
      <rect x="28" y="28" width="64" height="1.8" fill="#FFFFFF" opacity="0.34"/>
    </g>
    <!-- Pure vector Google Blue "31" -->
    <g fill="#1A73E8">
      <!-- Digit 3 -->
      <path d="M51.8 55.6 C51.8 52.6 54.0 50.8 56.9 50.8 C59.8 50.8 61.9 52.5 61.9 55.1 C61.9 57.1 60.6 58.6 58.8 59.1 C61.0 59.5 62.5 61.2 62.5 63.6 C62.5 66.8 60.1 69.0 56.6 69.0 C53.4 69.0 51.2 67.2 50.9 64.2 L54.3 63.7 C54.4 65.1 55.3 66.0 56.7 66.0 C58.1 66.0 59.0 65.0 59.0 63.6 C59.0 62.0 57.9 61.1 56.1 61.1 L54.8 61.1 L54.8 58.2 L56.0 58.2 C57.6 58.2 58.5 57.2 58.5 55.7 C58.5 54.5 57.7 53.7 56.6 53.7 C55.4 53.7 54.7 54.5 54.6 55.7 Z"/>
      <!-- Digit 1 -->
      <path d="M68.2 51.2 L71.4 51.2 L71.4 68.5 L68.0 68.5 L68.0 55.9 L64.7 58.0 L63.2 55.4 Z"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_google_calendar_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.54" filter="url(#ic_google_calendar_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.38" filter="url(#ic_google_calendar_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_google_calendar_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_google_calendar_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_google_calendar_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 3. Google Docs — Full-Bleed Royal Blue Crystal + White Folded Page
   * ------------------------------------------------------------------------ */
  {
    id: "google_docs",
    pkg: "com.google.android.apps.docs.editors.docs",
    name: "Docs",
    group: "google",
    folder: null,
    tintName: "Royal Google Blue Crystal",
    tintHex: "#2563EB",
    causticHex: "#3B82F6",
    notes: "Full-bleed royal Google blue thick crystal tile with soft lower periwinkle bloom housing a sculpted crisp white folded-corner document page with sky-blue dog-ear and clean horizontal text lines.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_google_docs_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_google_docs_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.62"/>
      <stop offset="56%" stop-color="#60A5FA" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#3B82F6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_google_docs_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_google_docs_body" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.96"/>
      <stop offset="42%" stop-color="#2563EB" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#1D4ED8" stop-opacity="0.98"/>
    </linearGradient>
    <radialGradient id="ic_google_docs_bloom" cx="28%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#A5B4FC" stop-opacity="0.52"/>
      <stop offset="52%" stop-color="#3B82F6" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_google_docs_page" x1="16%" y1="8%" x2="84%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="68%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#E0F2FE"/>
    </linearGradient>
    <linearGradient id="ic_google_docs_fold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#BAE6FD"/>
      <stop offset="100%" stop-color="#60A5FA"/>
    </linearGradient>
    <linearGradient id="ic_google_docs_line" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <linearGradient id="ic_google_docs_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.56"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_docs_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#1E40AF" stop-opacity="0.72"/>
      <stop offset="40%" stop-color="#93C5FD" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_google_docs_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="46%" stop-color="#93C5FD" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_google_docs_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_google_docs_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_google_docs_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_google_docs_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_google_docs_contact)"/>
  <g clip-path="url(#ic_google_docs_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_docs_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_docs_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#1E40AF" stroke-opacity="0.28" stroke-width="5"/>
    <!-- Page drop shadow -->
    <path d="M41.5 27 H67 L84.5 44.5 V87.5 C84.5 90.8 81.8 93.5 78.5 93.5 H41.5 C38.2 93.5 35.5 90.8 35.5 87.5 V33 C35.5 29.7 38.2 27 41.5 27 Z" transform="translate(2.2,4.0)" fill="#0F172A" opacity="0.34" filter="url(#ic_google_docs_gshadow)"/>
    <!-- Crisp white folded document sheet -->
    <path d="M41.5 27 H67 L84.5 44.5 V87.5 C84.5 90.8 81.8 93.5 78.5 93.5 H41.5 C38.2 93.5 35.5 90.8 35.5 87.5 V33 C35.5 29.7 38.2 27 41.5 27 Z" fill="url(#ic_google_docs_page)"/>
    <!-- Subtle shadow under folded corner -->
    <polygon points="67,44.5 84.5,44.5 84.5,51.5" fill="#1D4ED8" opacity="0.16"/>
    <!-- Dog-ear folded corner -->
    <path d="M67 27 L84.5 44.5 H71.5 C69.0 44.5 67 42.5 67 40 Z" fill="url(#ic_google_docs_fold)"/>
    <!-- Embossed blue horizontal lines -->
    <rect x="45.5" y="54.5" width="29" height="5.2" rx="2.6" fill="url(#ic_google_docs_line)"/>
    <rect x="45.5" y="65.5" width="29" height="5.2" rx="2.6" fill="url(#ic_google_docs_line)"/>
    <rect x="45.5" y="76.5" width="18" height="5.2" rx="2.6" fill="url(#ic_google_docs_line)"/>
    <!-- Subtle top highlight on page -->
    <path d="M41.5 28.2 H66.2" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" opacity="0.80"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_google_docs_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_google_docs_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_google_docs_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_google_docs_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_google_docs_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_google_docs_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 4. Google Keep Notes — Full-Bleed Golden Amber Crystal + White Lightbulb
   * ------------------------------------------------------------------------ */
  {
    id: "google_keep",
    pkg: "com.google.android.keep",
    name: "Keep Notes",
    group: "google",
    folder: null,
    tintName: "Golden Amber Crystal",
    tintHex: "#FACC15",
    causticHex: "#F59E0B",
    notes: "Full-bleed vibrant golden-amber thick crystal tile housing a glowing sculpted white lightbulb with delicate warm filament core and amber-orange screw base, echoing com.google.android.keep.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_google_keep_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_google_keep_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FACC15" stop-opacity="0.64"/>
      <stop offset="56%" stop-color="#F59E0B" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_google_keep_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#451A03" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#451A03" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#451A03" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_google_keep_body" x1="14%" y1="6%" x2="86%" y2="94%">
      <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.96"/>
      <stop offset="38%" stop-color="#FACC15" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#EA580C" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_google_keep_bloom" cx="50%" cy="46%" r="54%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.52"/>
      <stop offset="46%" stop-color="#FDE047" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#D97706" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_google_keep_bulb" x1="26%" y1="12%" x2="78%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="68%" stop-color="#FFFBEB"/>
      <stop offset="100%" stop-color="#FDE68A"/>
    </linearGradient>
    <radialGradient id="ic_google_keep_filamentGlow" cx="50%" cy="76%" r="42%">
      <stop offset="0%" stop-color="#FDBA74" stop-opacity="0.80"/>
      <stop offset="48%" stop-color="#F9A8D4" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_google_keep_base" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="56%" stop-color="#D97706"/>
      <stop offset="100%" stop-color="#B45309"/>
    </linearGradient>
    <linearGradient id="ic_google_keep_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_keep_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#B45309" stop-opacity="0.58"/>
      <stop offset="42%" stop-color="#FDE047" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_google_keep_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="48%" stop-color="#FEF08A" stop-opacity="0.54"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_google_keep_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#92400E" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_google_keep_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_google_keep_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_google_keep_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_google_keep_contact)"/>
  <g clip-path="url(#ic_google_keep_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_keep_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_keep_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.12"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#B45309" stroke-opacity="0.24" stroke-width="5"/>
    <!-- Soft glyph cast shadow -->
    <g transform="translate(2.0,3.8)" filter="url(#ic_google_keep_gshadow)" opacity="0.26">
      <path d="M60 27 C46.2 27 35 38.2 35 51.8 C35 60.8 39.8 68.7 47.0 73.1 L47.6 74.5 H72.4 L73.0 73.1 C80.2 68.7 85 60.8 85 51.8 C85 38.2 73.8 27 60 27 Z" fill="#78350F"/>
      <path d="M48.5 76.5 H71.5 V82 C71.5 87.8 66.8 92.5 61 92.5 H59 C53.2 92.5 48.5 87.8 48.5 82 Z" fill="#78350F"/>
    </g>
    <!-- Glowing white lightbulb body -->
    <path d="M60 27 C46.2 27 35 38.2 35 51.8 C35 60.8 39.8 68.7 47.0 73.1 C47.6 73.5 48.2 74.2 48.5 74.5 H71.5 C71.8 74.2 72.4 73.5 73.0 73.1 C80.2 68.7 85 60.8 85 51.8 C85 38.2 73.8 27 60 27 Z" fill="url(#ic_google_keep_bulb)"/>
    <!-- Warm luminous filament glow inside bulb neck -->
    <path d="M60 27 C46.2 27 35 38.2 35 51.8 C35 60.8 39.8 68.7 47.0 73.1 C47.6 73.5 48.2 74.2 48.5 74.5 H71.5 C71.8 74.2 72.4 73.5 73.0 73.1 C80.2 68.7 85 60.8 85 51.8 C85 38.2 73.8 27 60 27 Z" fill="url(#ic_google_keep_filamentGlow)"/>
    <!-- Inner bright white pill filament core -->
    <rect x="53" y="61" width="14" height="8.5" rx="4.25" fill="#FFFFFF" opacity="0.96"/>
    <!-- Bulb upper-left specular reflection arc -->
    <path d="M43 49 C43.2 40.5 49.5 34 57.5 33" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" opacity="0.88"/>
    <!-- Warm amber-orange rounded bulb base -->
    <path d="M48.5 75.5 H71.5 V81.5 C71.5 87.3 66.8 92 61 92 H59 C53.2 92 48.5 87.3 48.5 81.5 Z" fill="url(#ic_google_keep_base)"/>
    <line x1="51.2" y1="79.5" x2="68.8" y2="79.5" stroke="#FEF08A" stroke-width="1.8" stroke-linecap="round" opacity="0.58"/>
    <line x1="52.6" y1="84.5" x2="67.4" y2="84.5" stroke="#FEF08A" stroke-width="1.6" stroke-linecap="round" opacity="0.46"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_google_keep_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.50" filter="url(#ic_google_keep_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_google_keep_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_google_keep_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_google_keep_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_google_keep_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 5. Google Play Games — Pearl Crystal + Green Play Triangle & Gamepad
   * ------------------------------------------------------------------------ */
  {
    id: "play_games",
    pkg: "com.google.android.play.games",
    name: "Play Games",
    group: "google",
    folder: null,
    tintName: "Pearl Optical Crystal",
    tintHex: "#E2E8F0",
    causticHex: "#10B981",
    notes: "Clear pearl thick crystal squircle enclosing the sculpted Google Play emerald-green rounded triangle with faceted lighting, crisp white D-pad cross, and diamond action dots.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_play_games_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_play_games_triClip">
      <path d="M35.5 28.8 C38.3 27.1 41.8 27.0 44.8 28.7 L87.8 53.5 C93.1 56.5 93.1 63.5 87.8 66.5 L44.8 91.3 C39.7 94.2 33 90.5 33 84.5 V35.5 C33 32.6 33.9 30.2 35.5 28.8 Z"/>
    </clipPath>
    <radialGradient id="ic_play_games_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#10B981" stop-opacity="0.50"/>
      <stop offset="56%" stop-color="#34D399" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#10B981" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_play_games_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_play_games_body" x1="10%" y1="6%" x2="90%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="52%" stop-color="#F8FAFC" stop-opacity="0.90"/>
      <stop offset="100%" stop-color="#E2E8F0" stop-opacity="0.92"/>
    </linearGradient>
    <radialGradient id="ic_play_games_bloom" cx="76%" cy="80%" r="60%">
      <stop offset="0%" stop-color="#D1FAE5" stop-opacity="0.56"/>
      <stop offset="55%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0.08"/>
    </radialGradient>
    <linearGradient id="ic_play_games_triMain" x1="15%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#34D399"/>
      <stop offset="48%" stop-color="#16A34A"/>
      <stop offset="100%" stop-color="#0F9D58"/>
    </linearGradient>
    <linearGradient id="ic_play_games_triBot" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#059669"/>
      <stop offset="100%" stop-color="#047857"/>
    </linearGradient>
    <linearGradient id="ic_play_games_triTip" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="100%" stop-color="#22C55E"/>
    </linearGradient>
    <linearGradient id="ic_play_games_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_play_games_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#CBD5E1" stop-opacity="0.72"/>
      <stop offset="42%" stop-color="#FFFFFF" stop-opacity="0.88"/>
      <stop offset="76%" stop-color="#6EE7B7" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_play_games_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="48%" stop-color="#E2E8F0" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_play_games_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.18"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.70"/>
    </linearGradient>
    <filter id="ic_play_games_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_play_games_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_play_games_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_play_games_contact)"/>
  <g clip-path="url(#ic_play_games_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_play_games_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_play_games_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.22"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#94A3B8" stroke-opacity="0.18" stroke-width="4.5"/>
    <!-- Soft shadow beneath triangle -->
    <path d="M35.5 28.8 C38.3 27.1 41.8 27.0 44.8 28.7 L87.8 53.5 C93.1 56.5 93.1 63.5 87.8 66.5 L44.8 91.3 C39.7 94.2 33 90.5 33 84.5 V35.5 C33 32.6 33.9 30.2 35.5 28.8 Z" transform="translate(2.0,3.6)" fill="#064E3B" opacity="0.28" filter="url(#ic_play_games_gshadow)"/>
    <!-- Faceted Google Play green triangle -->
    <g clip-path="url(#ic_play_games_triClip)">
      <rect x="30" y="25" width="66" height="70" fill="url(#ic_play_games_triMain)"/>
      <polygon points="32,93 95,59 68,45" fill="url(#ic_play_games_triBot)" opacity="0.65"/>
      <polygon points="62,40 94,60 62,79" fill="url(#ic_play_games_triTip)" opacity="0.72"/>
      <!-- Upper facet specular sheen -->
      <line x1="42" y1="29.5" x2="86" y2="54.8" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.45"/>
    </g>
    <!-- Crisp white embossed D-pad cross -->
    <g fill="#FFFFFF">
      <rect x="40.5" y="57.4" width="14.6" height="5.2" rx="1.6"/>
      <rect x="45.2" y="52.7" width="5.2" height="14.6" rx="1.6"/>
      <!-- Action button diamond dots -->
      <circle cx="67.5" cy="55.2" r="2.6"/>
      <circle cx="72.5" cy="60.0" r="2.6"/>
      <circle cx="62.5" cy="60.0" r="2.6"/>
      <circle cx="67.5" cy="64.8" r="2.6"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_play_games_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.54" filter="url(#ic_play_games_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.38" filter="url(#ic_play_games_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_play_games_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_play_games_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_play_games_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 6. Chrome Remote Desktop — Pearl Crystal + Dual Displays & Chrome Badge
   * ------------------------------------------------------------------------ */
  {
    id: "remote_desktop",
    pkg: "com.google.chromeremotedesktop",
    name: "Remote Desktop",
    group: "google",
    folder: null,
    tintName: "Pearl Optical Crystal",
    tintHex: "#E2E8F0",
    causticHex: "#4285F4",
    notes: "Pearl crystal squircle suspending overlapping remote and local displays accented by the sculpted 4-color Chrome ring badge.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_remote_desktop_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_remote_desktop_chromeClip">
      <circle cx="75.5" cy="72" r="13.5"/>
    </clipPath>
    <radialGradient id="ic_remote_desktop_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#4285F4" stop-opacity="0.46"/>
      <stop offset="56%" stop-color="#34A853" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#4285F4" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_remote_desktop_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_remote_desktop_body" x1="10%" y1="6%" x2="90%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="48%" stop-color="#F8FAFC" stop-opacity="0.90"/>
      <stop offset="100%" stop-color="#E2E8F0" stop-opacity="0.92"/>
    </linearGradient>
    <radialGradient id="ic_remote_desktop_bloom" cx="76%" cy="80%" r="60%">
      <stop offset="0%" stop-color="#DBEAFE" stop-opacity="0.52"/>
      <stop offset="55%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0.08"/>
    </radialGradient>
    <linearGradient id="ic_remote_desktop_back" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#93C5FD"/>
      <stop offset="100%" stop-color="#3B82F6"/>
    </linearGradient>
    <linearGradient id="ic_remote_desktop_front" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4285F4"/>
      <stop offset="100%" stop-color="#1A73E8"/>
    </linearGradient>
    <linearGradient id="ic_remote_desktop_screen" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F0F9FF"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
    <linearGradient id="ic_remote_desktop_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_remote_desktop_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#CBD5E1" stop-opacity="0.72"/>
      <stop offset="42%" stop-color="#FFFFFF" stop-opacity="0.88"/>
      <stop offset="76%" stop-color="#93C5FD" stop-opacity="0.54"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_remote_desktop_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="48%" stop-color="#E2E8F0" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_remote_desktop_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.18"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.70"/>
    </linearGradient>
    <filter id="ic_remote_desktop_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_remote_desktop_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_remote_desktop_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_remote_desktop_contact)"/>
  <g clip-path="url(#ic_remote_desktop_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_remote_desktop_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_remote_desktop_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.22"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#94A3B8" stroke-opacity="0.18" stroke-width="4.5"/>
    <!-- Soft glyph cast shadow -->
    <g transform="translate(2.0,3.6)" filter="url(#ic_remote_desktop_gshadow)" opacity="0.24">
      <rect x="44" y="30" width="46" height="33" rx="5" fill="#0F172A"/>
      <rect x="27" y="42" width="49" height="34" rx="5" fill="#0F172A"/>
      <circle cx="75.5" cy="72" r="15.5" fill="#0F172A"/>
    </g>
    <!-- Back/remote monitor -->
    <rect x="44" y="30" width="46" height="33" rx="5" fill="url(#ic_remote_desktop_back)"/>
    <rect x="48.5" y="34.5" width="37" height="24" rx="2" fill="#E0F2FE"/>
    <path d="M44 35 C44 32.2 46.2 30 49 30 H85" fill="none" stroke="#FFFFFF" stroke-width="1.2" opacity="0.52"/>
    <!-- Primary/local monitor -->
    <rect x="27" y="42" width="49" height="34" rx="5" fill="url(#ic_remote_desktop_front)"/>
    <rect x="31.8" y="46.8" width="39.4" height="24.4" rx="2" fill="url(#ic_remote_desktop_screen)"/>
    <!-- Stand neck & base -->
    <rect x="46.5" y="75.5" width="10" height="7" fill="#1D4ED8"/>
    <rect x="39" y="81.5" width="25" height="4.8" rx="2.4" fill="#1A73E8"/>
    <!-- Minimal connection chevron inside primary screen -->
    <path d="M44 54.5 L50.5 59 L44 63.5" fill="none" stroke="#1A73E8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.80"/>
    <line x1="53.5" y1="63.5" x2="60" y2="63.5" stroke="#60A5FA" stroke-width="2.4" stroke-linecap="round" opacity="0.85"/>
    <!-- Sculpted Chrome badge protective white ring -->
    <circle cx="75.5" cy="72" r="15.8" fill="#FFFFFF" opacity="0.96"/>
    <!-- 4-color Chrome ring emblem -->
    <g clip-path="url(#ic_remote_desktop_chromeClip)">
      <!-- Red top -->
      <path d="M62 58.5 H89 V66 H75.5 L68 72 L62 61 Z" fill="#EA4335"/>
      <!-- Yellow right -->
      <path d="M89 58.5 V85.5 H75.5 L81.8 74.6 L75.5 65.5 H89 Z" fill="#FBBC04"/>
      <!-- Green bottom-left -->
      <path d="M62 61 L69 73.5 L75.5 78.5 L82 74 L75.5 85.5 H62 Z" fill="#34A853"/>
      <!-- Inner crisp ring & Google blue core sphere -->
      <circle cx="75.5" cy="72" r="6.8" fill="#FFFFFF"/>
      <circle cx="75.5" cy="72" r="5.3" fill="#1A73E8"/>
      <circle cx="74" cy="70.4" r="1.8" fill="#93C5FD" opacity="0.72"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_remote_desktop_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.54" filter="url(#ic_remote_desktop_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.38" filter="url(#ic_remote_desktop_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_remote_desktop_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_remote_desktop_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_remote_desktop_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 7. Google Opinion Rewards — Rich Google Blue Crystal + White Trophy Cup
   * ------------------------------------------------------------------------ */
  {
    id: "google_rewards",
    pkg: "com.google.android.apps.paidtasks",
    name: "Rewards",
    group: "google",
    folder: null,
    tintName: "Sapphire Google Blue Crystal",
    tintHex: "#1A73E8",
    causticHex: "#3B82F6",
    notes: "Rich Google blue thick optical glass tile enclosing a gleaming sculpted white trophy cup with sweeping C-handles, tiered pedestal, and embossed sapphire 5-point star.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_google_rewards_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_google_rewards_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.60"/>
      <stop offset="56%" stop-color="#60A5FA" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#3B82F6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_google_rewards_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_google_rewards_body" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.96"/>
      <stop offset="44%" stop-color="#1A73E8" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#1557B0" stop-opacity="0.98"/>
    </linearGradient>
    <radialGradient id="ic_google_rewards_bloom" cx="74%" cy="80%" r="62%">
      <stop offset="0%" stop-color="#93C5FD" stop-opacity="0.44"/>
      <stop offset="52%" stop-color="#2563EB" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_google_rewards_cup" x1="16%" y1="8%" x2="84%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="68%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
    <linearGradient id="ic_google_rewards_star" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <linearGradient id="ic_google_rewards_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.56"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_rewards_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#1E40AF" stop-opacity="0.72"/>
      <stop offset="40%" stop-color="#93C5FD" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_google_rewards_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="46%" stop-color="#93C5FD" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_google_rewards_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_google_rewards_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_google_rewards_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_google_rewards_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_google_rewards_contact)"/>
  <g clip-path="url(#ic_google_rewards_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_rewards_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_rewards_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#1E40AF" stroke-opacity="0.28" stroke-width="5"/>
    <!-- Cast shadow beneath trophy -->
    <g transform="translate(2.0,3.8)" filter="url(#ic_google_rewards_gshadow)" opacity="0.34">
      <path d="M40 35 H34 C29.5 35 27.5 38.5 28.5 44 C29.6 50.5 34.8 55.8 42.5 56.8" fill="none" stroke="#0F172A" stroke-width="5.2" stroke-linecap="round"/>
      <path d="M80 35 H86 C90.5 35 92.5 38.5 91.5 44 C90.4 50.5 85.2 55.8 77.5 56.8" fill="none" stroke="#0F172A" stroke-width="5.2" stroke-linecap="round"/>
      <path d="M39 30 H81 V48 C81 60.5 72.2 69.5 60 69.5 C47.8 69.5 39 60.5 39 48 Z" fill="#0F172A"/>
      <rect x="55" y="68" width="10" height="14" fill="#0F172A"/>
      <rect x="44" y="80" width="32" height="8.5" rx="4" fill="#0F172A"/>
    </g>
    <!-- Trophy curved side handles -->
    <path d="M40 35 H34 C29.5 35 27.5 38.5 28.5 44 C29.6 50.5 34.8 55.8 42.5 56.8" fill="none" stroke="url(#ic_google_rewards_cup)" stroke-width="5.2" stroke-linecap="round"/>
    <path d="M80 35 H86 C90.5 35 92.5 38.5 91.5 44 C90.4 50.5 85.2 55.8 77.5 56.8" fill="none" stroke="url(#ic_google_rewards_cup)" stroke-width="5.2" stroke-linecap="round"/>
    <!-- Trophy chalice bowl -->
    <path d="M41.5 30 H78.5 C80.2 30 81.5 31.3 81.5 33 V48 C81.5 60.5 72.5 69.5 60 69.5 C47.5 69.5 38.5 60.5 38.5 48 V33 C38.5 31.3 39.8 30 41.5 30 Z" fill="url(#ic_google_rewards_cup)"/>
    <!-- Stem and pedestal base -->
    <rect x="55.2" y="68" width="9.6" height="13.5" fill="url(#ic_google_rewards_cup)"/>
    <rect x="48" y="78" width="24" height="5" rx="2.5" fill="url(#ic_google_rewards_cup)"/>
    <rect x="43" y="81.5" width="34" height="7.5" rx="3.75" fill="url(#ic_google_rewards_cup)"/>
    <!-- Embossed 5-point blue star inside bowl -->
    <polygon points="60,38.8 62.9,44.7 69.4,45.6 64.7,50.2 65.8,56.6 60,53.6 54.2,56.6 55.3,50.2 50.6,45.6 57.1,44.7" fill="url(#ic_google_rewards_star)"/>
    <!-- Subtle top sheen on cup rim -->
    <path d="M42.5 32.0 H76.5" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.80"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_google_rewards_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_google_rewards_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_google_rewards_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_google_rewards_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_google_rewards_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_google_rewards_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 8. Notion — Crisp Pearl Crystal + Bold Sculpted 3D Isometric 'N' Cube
   * ------------------------------------------------------------------------ */
  {
    id: "notion",
    pkg: "notion.id",
    name: "Notion",
    group: "productivity",
    folder: null,
    tintName: "Pearl Optical Crystal",
    tintHex: "#F1F5F9",
    causticHex: "#64748B",
    notes: "Matches notion.id installed icon: crisp white-pearl thick crystal squircle enclosing the bold obsidian-black sculpted 3D isometric 'N' cube with tilted pure-vector serif capital N.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_notion_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_notion_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.42"/>
      <stop offset="56%" stop-color="#94A3B8" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_notion_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.30"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_notion_body" x1="10%" y1="6%" x2="90%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.97"/>
      <stop offset="52%" stop-color="#F8FAFC" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#E2E8F0" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_notion_bloom" cx="76%" cy="82%" r="60%">
      <stop offset="0%" stop-color="#E2E8F0" stop-opacity="0.50"/>
      <stop offset="55%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0.08"/>
    </radialGradient>
    <linearGradient id="ic_notion_ink" x1="15%" y1="8%" x2="85%" y2="92%">
      <stop offset="0%" stop-color="#27272A"/>
      <stop offset="52%" stop-color="#111113"/>
      <stop offset="100%" stop-color="#050506"/>
    </linearGradient>
    <linearGradient id="ic_notion_face" x1="15%" y1="10%" x2="85%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#F1F5F9"/>
    </linearGradient>
    <linearGradient id="ic_notion_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_notion_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#CBD5E1" stop-opacity="0.74"/>
      <stop offset="44%" stop-color="#FFFFFF" stop-opacity="0.90"/>
      <stop offset="78%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_notion_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="48%" stop-color="#E2E8F0" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_notion_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.18"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.70"/>
    </linearGradient>
    <filter id="ic_notion_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_notion_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_notion_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_notion_contact)"/>
  <g clip-path="url(#ic_notion_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_notion_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_notion_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.22"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#94A3B8" stroke-opacity="0.18" stroke-width="4.5"/>
    <!-- Soft shadow beneath cube -->
    <path d="M31.5 32.5 C32.2 29.8 34.4 28.4 38 28.1 L72.5 26 C75.2 25.8 77.6 26.8 80.5 29 L88.8 35.6 C90.4 36.9 91.5 38.8 91.5 41.2 V83.5 C91.5 87.2 88.8 89.8 84.8 90.1 L46.5 92.6 C42.8 92.8 40.4 91.7 38.3 89 L32.2 81.2 C30.8 79.4 30.2 77.4 30.2 74.8 V36.5 C30.2 34.8 30.8 33.4 31.5 32.5 Z" transform="translate(2.2,3.8)" fill="#0F172A" opacity="0.28" filter="url(#ic_notion_gshadow)"/>
    <!-- Solid obsidian 3D Notion cube body -->
    <path d="M31.5 32.5 C32.2 29.8 34.4 28.4 38 28.1 L72.5 26 C75.2 25.8 77.6 26.8 80.5 29 L88.8 35.6 C90.4 36.9 91.5 38.8 91.5 41.2 V83.5 C91.5 87.2 88.8 89.8 84.8 90.1 L46.5 92.6 C42.8 92.8 40.4 91.7 38.3 89 L32.2 81.2 C30.8 79.4 30.2 77.4 30.2 74.8 V36.5 C30.2 34.8 30.8 33.4 31.5 32.5 Z" fill="url(#ic_notion_ink)"/>
    <!-- Top white face -->
    <path d="M36.8 33.0 L71.2 30.8 C73.2 30.7 75.2 31.3 76.8 32.6 L82.6 37.3 L44.4 39.8 Z" fill="url(#ic_notion_face)"/>
    <!-- Front white face -->
    <path d="M44.2 44.4 C44.2 42.6 45.6 41.2 47.4 41.1 L83.4 38.8 C85.2 38.7 86.7 40.1 86.7 41.9 V81.8 C86.7 83.6 85.3 85.0 83.5 85.1 L47.5 87.4 C45.7 87.5 44.2 86.1 44.2 84.3 Z" fill="url(#ic_notion_face)"/>
    <!-- Bold serif capital 'N' on tilted cube face (pure vector) -->
    <path d="M49.6 50.2 L59.4 49.5 L72.8 70.6 L72.8 53.0 L69.2 53.3 L69.2 48.9 L80.8 48.1 L80.8 52.4 L77.6 52.7 L77.6 80.5 L71.6 80.9 L57.4 58.6 L57.4 77.3 L61.2 77.0 L61.2 81.6 L49.6 82.4 L49.6 77.8 L52.8 77.6 L52.8 54.8 L49.6 55.0 Z" fill="url(#ic_notion_ink)"/>
    <!-- Subtle specular ridge edge on top-left corner of cube -->
    <path d="M37 29.6 L72 27.4" fill="none" stroke="#FFFFFF" stroke-width="1.0" stroke-linecap="round" opacity="0.28"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_notion_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.54" filter="url(#ic_notion_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.38" filter="url(#ic_notion_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_notion_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_notion_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_notion_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 9. Microsoft Teams — Indigo-Violet Crystal + Interlocking 'T' & People
   * ------------------------------------------------------------------------ */
  {
    id: "teams",
    pkg: "com.microsoft.teams",
    name: "Teams",
    group: "productivity",
    folder: null,
    tintName: "Microsoft Indigo-Violet Crystal",
    tintHex: "#5B5FC7",
    causticHex: "#6366F1",
    notes: "Full-bleed Microsoft Teams indigo-violet thick crystal tile housing two sculpted teammate silhouettes and the overlapping royal-indigo 'T' badge.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_teams_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_teams_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#6366F1" stop-opacity="0.60"/>
      <stop offset="56%" stop-color="#818CF8" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#6366F1" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_teams_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E1B4B" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#1E1B4B" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#1E1B4B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_teams_body" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#818CF8" stop-opacity="0.96"/>
      <stop offset="46%" stop-color="#5B5FC7" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#3730A3" stop-opacity="0.98"/>
    </linearGradient>
    <radialGradient id="ic_teams_bloom" cx="76%" cy="80%" r="62%">
      <stop offset="0%" stop-color="#A5B4FC" stop-opacity="0.44"/>
      <stop offset="50%" stop-color="#6366F1" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#1E1B4B" stop-opacity="0.18"/>
    </radialGradient>
    <linearGradient id="ic_teams_back" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E0E7FF" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#A5B4FC" stop-opacity="0.86"/>
    </linearGradient>
    <linearGradient id="ic_teams_front" x1="15%" y1="8%" x2="85%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E0E7FF"/>
    </linearGradient>
    <linearGradient id="ic_teams_badge" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#4F46E5"/>
      <stop offset="54%" stop-color="#3B3A9E"/>
      <stop offset="100%" stop-color="#2E2A72"/>
    </linearGradient>
    <linearGradient id="ic_teams_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_teams_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#312E81" stop-opacity="0.72"/>
      <stop offset="42%" stop-color="#A5B4FC" stop-opacity="0.60"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_teams_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="46%" stop-color="#C7D2FE" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_teams_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#1E1B4B" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.56"/>
    </linearGradient>
    <filter id="ic_teams_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_teams_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_teams_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_teams_contact)"/>
  <g clip-path="url(#ic_teams_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_teams_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_teams_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#312E81" stroke-opacity="0.28" stroke-width="5"/>
    <!-- Soft glyph cast shadow -->
    <g transform="translate(2.0,3.6)" filter="url(#ic_teams_gshadow)" opacity="0.34">
      <circle cx="80.5" cy="44" r="7.5" fill="#1E1B4B"/>
      <path d="M70 55 H85 C89 55 92 58 92 62 V69 C92 76.2 86.2 82 79 82 H70 Z" fill="#1E1B4B"/>
      <circle cx="63" cy="38.5" r="10" fill="#1E1B4B"/>
      <path d="M46 52 H76 C79.3 52 82 54.7 82 58 V70 C82 80.5 73.5 89 63 89 C52.5 89 44 80.5 44 70 V54 C44 52.9 44.9 52 46 52 Z" fill="#1E1B4B"/>
      <rect x="27" y="44" width="35" height="35" rx="6.5" fill="#1E1B4B"/>
    </g>
    <!-- Back-right teammate -->
    <circle cx="80.5" cy="44" r="7.5" fill="url(#ic_teams_back)"/>
    <path d="M71 54.5 H85.5 C89 54.5 92 57.5 92 61 V69.5 C92 76.4 86.4 82 79.5 82 H71 Z" fill="url(#ic_teams_back)"/>
    <!-- Front center teammate -->
    <circle cx="63" cy="38.5" r="10" fill="url(#ic_teams_front)"/>
    <path d="M47 52 H76 C79.3 52 82 54.7 82 58 V70 C82 80.5 73.5 89 63 89 C52.5 89 44 80.5 44 70 V55 C44 53.3 45.3 52 47 52 Z" fill="url(#ic_teams_front)"/>
    <!-- Shadow cast by 'T' badge onto front white figure -->
    <rect x="30" y="47" width="35" height="35" rx="6.5" fill="#1E1B4B" opacity="0.28" filter="url(#ic_teams_gshadow)"/>
    <!-- Interlocking indigo 'T' badge -->
    <rect x="27" y="44" width="35" height="35" rx="6.5" fill="url(#ic_teams_badge)" stroke="#FFFFFF" stroke-opacity="0.38" stroke-width="1.2"/>
    <!-- Pure vector crisp white 'T' -->
    <path d="M35.2 52.8 H53.8 V57.6 H47.1 V71.2 H41.9 V57.6 H35.2 Z" fill="#FFFFFF"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_teams_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_teams_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_teams_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_teams_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_teams_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_teams_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 10. Microsoft SwiftKey — Cobalt/Cyan Crystal + Keyboard & Ribbon Globe
   * ------------------------------------------------------------------------ */
  {
    id: "swiftkey",
    pkg: "com.touchtype.swiftkey",
    name: "Microsoft SwiftKey",
    group: "productivity",
    folder: null,
    tintName: "Cobalt-Cyan Crystal",
    tintHex: "#2563EB",
    causticHex: "#38BDF8",
    notes: "Matches com.touchtype.swiftkey icon silhouette: luminous cobalt-to-cyan thick crystal tile housing a sculpted pearlescent-white keyboard base topped by the deep-cobalt badge with iconic 4-arc swirling ribbon.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_swiftkey_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_swiftkey_orbClip">
      <circle cx="60" cy="48.5" r="19"/>
    </clipPath>
    <radialGradient id="ic_swiftkey_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.60"/>
      <stop offset="56%" stop-color="#2563EB" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_swiftkey_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_swiftkey_body" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.96"/>
      <stop offset="48%" stop-color="#2563EB" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#1D4ED8" stop-opacity="0.98"/>
    </linearGradient>
    <radialGradient id="ic_swiftkey_bloom" cx="28%" cy="18%" r="60%">
      <stop offset="0%" stop-color="#BAE6FD" stop-opacity="0.46"/>
      <stop offset="52%" stop-color="#38BDF8" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_swiftkey_kbd" x1="10%" y1="0%" x2="90%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
    <linearGradient id="ic_swiftkey_orb" x1="15%" y1="10%" x2="85%" y2="90%">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="54%" stop-color="#1D4ED8"/>
      <stop offset="100%" stop-color="#1E3A8A"/>
    </linearGradient>
    <linearGradient id="ic_swiftkey_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.56"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_swiftkey_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#0369A1" stop-opacity="0.68"/>
      <stop offset="42%" stop-color="#7DD3FC" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_swiftkey_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="46%" stop-color="#BAE6FD" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_swiftkey_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_swiftkey_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_swiftkey_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_swiftkey_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_swiftkey_contact)"/>
  <g clip-path="url(#ic_swiftkey_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_swiftkey_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_swiftkey_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0369A1" stroke-opacity="0.26" stroke-width="5"/>
    <!-- Soft glyph cast shadow -->
    <g transform="translate(2.0,3.6)" filter="url(#ic_swiftkey_gshadow)" opacity="0.32">
      <rect x="26" y="53" width="68" height="36" rx="6.5" fill="#0F172A"/>
      <circle cx="60" cy="48.5" r="20.5" fill="#0F172A"/>
    </g>
    <!-- Crisp white keyboard base -->
    <rect x="26" y="53" width="68" height="36" rx="6.5" fill="url(#ic_swiftkey_kbd)"/>
    <!-- Keyboard recessed cobalt keys -->
    <g fill="#60A5FA" opacity="0.88">
      <!-- Top row flanking orb -->
      <rect x="31.5" y="59" width="7.2" height="5.8" rx="1.6"/>
      <rect x="81.3" y="59" width="7.2" height="5.8" rx="1.6"/>
      <!-- Mid row -->
      <rect x="36.5" y="68" width="7.2" height="5.8" rx="1.6"/>
      <rect x="46.5" y="68" width="7.2" height="5.8" rx="1.6"/>
      <rect x="56.5" y="68" width="7.2" height="5.8" rx="1.6"/>
      <rect x="66.5" y="68" width="7.2" height="5.8" rx="1.6"/>
      <rect x="76.5" y="68" width="7.2" height="5.8" rx="1.6"/>
      <!-- Bottom spacebar -->
      <rect x="42" y="77.2" width="36" height="6.0" rx="2.0" fill="#3B82F6"/>
    </g>
    <!-- White protective halo separating ribbon globe orb -->
    <circle cx="60" cy="48.5" r="21.4" fill="#FFFFFF" opacity="0.96"/>
    <circle cx="60" cy="48.5" r="19" fill="url(#ic_swiftkey_orb)"/>
    <!-- Iconic 4-arc swirling white SwiftKey ribbon -->
    <g clip-path="url(#ic_swiftkey_orbClip)" fill="none" stroke="#FFFFFF" stroke-linecap="round">
      <path d="M46 42.5 C57 42 66.5 44.5 72.5 52.5" stroke-width="2.1" opacity="0.98"/>
      <path d="M47.5 46.8 C57 45 65.5 47.2 70.5 55.2" stroke-width="1.9" opacity="0.94"/>
      <path d="M46.8 54.5 C56.5 54.2 64.5 49.5 68.5 41.5" stroke-width="2.1" opacity="0.96"/>
      <path d="M51 57.5 C59.5 56.5 66.5 52 70.2 44.8" stroke-width="1.8" opacity="0.90"/>
      <path d="M55.5 59.5 C63 58 69 54 72.2 47.8" stroke-width="1.6" opacity="0.82"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_swiftkey_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_swiftkey_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_swiftkey_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_swiftkey_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_swiftkey_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_swiftkey_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 11. Todoery — Ice-Blue Pearl Crystal + Violet/Pink/Blue Checklist
   * ------------------------------------------------------------------------ */
  {
    id: "todoery",
    pkg: "todolist.scheduleplanner.dailyplanner.todo.reminders",
    name: "Todoery",
    group: "productivity",
    folder: null,
    tintName: "Ice-Pearl Optical Crystal",
    tintHex: "#E0F2FE",
    causticHex: "#8B5CF6",
    notes: "Airy ice-blue pearl thick crystal tile suspending sculpted rounded checklist ticks and pill bars in vivid sky-blue, violet-purple, and coral-pink.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_todoery_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_todoery_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#8B5CF6" stop-opacity="0.46"/>
      <stop offset="56%" stop-color="#38BDF8" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#8B5CF6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_todoery_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E293B" stop-opacity="0.26"/>
      <stop offset="70%" stop-color="#1E293B" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#1E293B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_todoery_body" x1="10%" y1="6%" x2="90%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="48%" stop-color="#F0F9FF" stop-opacity="0.90"/>
      <stop offset="100%" stop-color="#E0F2FE" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_todoery_bloom" cx="76%" cy="80%" r="60%">
      <stop offset="0%" stop-color="#EDE9FE" stop-opacity="0.56"/>
      <stop offset="52%" stop-color="#E0F2FE" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0.08"/>
    </radialGradient>
    <linearGradient id="ic_todoery_row1" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#2563EB"/>
    </linearGradient>
    <linearGradient id="ic_todoery_row2" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#A855F7"/>
      <stop offset="100%" stop-color="#6D28D9"/>
    </linearGradient>
    <linearGradient id="ic_todoery_row3" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FB7185"/>
      <stop offset="100%" stop-color="#DB2777"/>
    </linearGradient>
    <linearGradient id="ic_todoery_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_todoery_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#BAE6FD" stop-opacity="0.72"/>
      <stop offset="42%" stop-color="#FFFFFF" stop-opacity="0.88"/>
      <stop offset="76%" stop-color="#C4B5FD" stop-opacity="0.60"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_todoery_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="48%" stop-color="#E0F2FE" stop-opacity="0.52"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_todoery_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.16"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.70"/>
    </linearGradient>
    <filter id="ic_todoery_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
    <filter id="ic_todoery_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_todoery_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_todoery_contact)"/>
  <g clip-path="url(#ic_todoery_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_todoery_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_todoery_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.26"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#93C5FD" stroke-opacity="0.24" stroke-width="4.5"/>
    <!-- Soft shadow beneath checklist -->
    <g transform="translate(1.8,3.2)" filter="url(#ic_todoery_gshadow)" opacity="0.22">
      <path d="M29.5 39.2 L34.6 44.2 L44 33.8" fill="none" stroke="#0F172A" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="52" y="34.5" width="38" height="8.5" rx="4.25" fill="#0F172A"/>
      <path d="M29.5 60.2 L34.6 65.2 L44 54.8" fill="none" stroke="#0F172A" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="52" y="55.5" width="31" height="8.5" rx="4.25" fill="#0F172A"/>
      <path d="M29.5 81.2 L34.6 86.2 L44 75.8" fill="none" stroke="#0F172A" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="52" y="76.5" width="23" height="8.5" rx="4.25" fill="#0F172A"/>
    </g>
    <!-- Row 1: Sky Blue -->
    <path d="M29.5 39.2 L34.6 44.2 L44 33.8" fill="none" stroke="url(#ic_todoery_row1)" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="52" y="34.5" width="38" height="8.5" rx="4.25" fill="url(#ic_todoery_row1)"/>
    <line x1="55.5" y1="36.8" x2="86" y2="36.8" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.48"/>
    <!-- Row 2: Vivid Violet -->
    <path d="M29.5 60.2 L34.6 65.2 L44 54.8" fill="none" stroke="url(#ic_todoery_row2)" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="52" y="55.5" width="31" height="8.5" rx="4.25" fill="url(#ic_todoery_row2)"/>
    <line x1="55.5" y1="57.8" x2="79" y2="57.8" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.46"/>
    <!-- Row 3: Coral Pink -->
    <path d="M29.5 81.2 L34.6 86.2 L44 75.8" fill="none" stroke="url(#ic_todoery_row3)" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="52" y="76.5" width="23" height="8.5" rx="4.25" fill="url(#ic_todoery_row3)"/>
    <line x1="55.5" y1="78.8" x2="71" y2="78.8" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.46"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_todoery_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.54" filter="url(#ic_todoery_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.38" filter="url(#ic_todoery_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_todoery_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_todoery_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_todoery_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 12. Splitwise — Emerald-Mint & Slate Split-House Molded Crystal Tile
   * ------------------------------------------------------------------------ */
  {
    id: "splitwise",
    pkg: "com.Splitwise.SplitwiseMobile",
    name: "Splitwise",
    group: "productivity",
    folder: null,
    tintName: "Emerald-Mint & Slate Split Crystal",
    tintHex: "#10B981",
    causticHex: "#34D399",
    notes: "Full-bleed Splitwise molded optical glass tile uniting vibrant mint-emerald upper glass and cool charcoal-slate lower split fold around the sculpted white split-house 'S' crest.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_splitwise_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_splitwise_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#34D399" stop-opacity="0.58"/>
      <stop offset="56%" stop-color="#10B981" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#10B981" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_splitwise_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_splitwise_body" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#34D399" stop-opacity="0.96"/>
      <stop offset="52%" stop-color="#10B981" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#059669" stop-opacity="0.98"/>
    </linearGradient>
    <linearGradient id="ic_splitwise_slate" x1="18%" y1="10%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.96"/>
      <stop offset="55%" stop-color="#334155" stop-opacity="0.97"/>
      <stop offset="100%" stop-color="#1E293B" stop-opacity="0.98"/>
    </linearGradient>
    <linearGradient id="ic_splitwise_white" x1="15%" y1="8%" x2="85%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <linearGradient id="ic_splitwise_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_splitwise_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#047857" stop-opacity="0.68"/>
      <stop offset="42%" stop-color="#6EE7B7" stop-opacity="0.60"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_splitwise_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="46%" stop-color="#A7F3D0" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_splitwise_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#064E3B" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.56"/>
    </linearGradient>
    <filter id="ic_splitwise_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_splitwise_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_splitwise_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_splitwise_contact)"/>
  <g clip-path="url(#ic_splitwise_clip)">
    <!-- Emerald-mint primary glass bed -->
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_splitwise_body)"/>
    <!-- Signature charcoal-slate split lower-right glass facet -->
    <polygon points="112,8 112,112 8,112" fill="url(#ic_splitwise_slate)"/>
    <!-- Subtle diagonal optical seam highlight -->
    <line x1="112" y1="8" x2="8" y2="112" stroke="#FFFFFF" stroke-width="1.2" opacity="0.20"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.08"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#064E3B" stroke-opacity="0.24" stroke-width="5"/>
    <!-- Soft shadow beneath split-house S crest -->
    <g transform="translate(2.0,3.8)" filter="url(#ic_splitwise_gshadow)" opacity="0.34">
      <path d="M60 28 L87 50 V84 C87 87.3 84.3 90 81 90 H39 C35.7 90 33 87.3 33 84 V50 Z" fill="#0F172A"/>
    </g>
    <!-- Crisp sculpted Splitwise house & envelope 'S' emblem -->
    <path d="M57.2 29.4 C58.8 28.0 61.2 28.0 62.8 29.4 L85.5 48.2 C86.9 49.4 87.8 51.2 87.8 53.0 V83 C87.8 86.3 85.1 89 81.8 89 H38.2 C34.9 89 32.2 86.3 32.2 83 V53.0 C32.2 51.2 33.1 49.4 34.5 48.2 Z" fill="url(#ic_splitwise_white)"/>
    <!-- Mint upper-left triangle + slate lower-right split cut inside the white house -->
    <polygon points="39.5,53 60,36.5 79.5,53 39.5,82" fill="#10B981" opacity="0.96"/>
    <polygon points="80.5,55.5 80.5,82 42.5,82" fill="#334155" opacity="0.96"/>
    <!-- Clean geometric 'S' path inside split house -->
    <path d="M68.2 53.6 C67.8 50.6 64.8 48.4 60.2 48.4 C55.4 48.4 52.8 50.7 52.8 53.5 C52.8 56.2 55.2 57.6 59.6 58.5 L61.8 59.0 C67.4 60.2 71.2 63.0 71.2 68.4 C71.2 74.1 66.6 77.6 60.0 77.6 C53.6 77.6 49.0 74.4 48.6 69.0 L54.8 68.5 C55.0 70.9 57.0 72.3 60.0 72.3 C62.9 72.3 64.8 71.0 64.8 68.8 C64.8 66.6 62.8 65.4 58.8 64.6 L56.6 64.1 C50.8 62.8 47.0 59.8 47.0 54.4 C47.0 49.0 51.8 44.6 59.4 44.6 C66.2 44.6 70.6 47.9 71.4 53.0 Z" fill="#FFFFFF"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_splitwise_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_splitwise_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_splitwise_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_splitwise_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_splitwise_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_splitwise_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 13. Obsidian Launcher — Smoked Obsidian Crystal + Faceted Octagon Ring
   * ------------------------------------------------------------------------ */
  {
    id: "obsidian_launcher",
    pkg: "com.obsidian.launcher",
    name: "Obsidian Launcher",
    group: "obsidian",
    folder: null,
    tintName: "Smoked Obsidian Dark Crystal",
    tintHex: "#27272A",
    causticHex: "#94A3B8",
    notes: "Matches com.obsidian.launcher actual installed icon: deep smoked matte obsidian crystal squircle suspending a razor-sharp triangulated monochrome platinum/graphite cut-diamond octagon ring with blazing top-left crown facets and bright bottom-right inner wall catchlight.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_obsidian_launcher_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_obsidian_launcher_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#CBD5E1" stop-opacity="0.34"/>
      <stop offset="56%" stop-color="#64748B" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_obsidian_launcher_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#000000" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_obsidian_launcher_body" x1="14%" y1="6%" x2="86%" y2="94%">
      <stop offset="0%" stop-color="#3A3A40" stop-opacity="0.96"/>
      <stop offset="48%" stop-color="#26262B" stop-opacity="0.97"/>
      <stop offset="100%" stop-color="#141417" stop-opacity="0.99"/>
    </linearGradient>
    <radialGradient id="ic_obsidian_launcher_bloom" cx="42%" cy="28%" r="62%">
      <stop offset="0%" stop-color="#71717A" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#27272A" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#09090B" stop-opacity="0.24"/>
    </radialGradient>
    <radialGradient id="ic_obsidian_launcher_well" cx="44%" cy="38%" r="68%">
      <stop offset="0%" stop-color="#3F3F46"/>
      <stop offset="65%" stop-color="#2A2A2F"/>
      <stop offset="100%" stop-color="#1B1B1F"/>
    </radialGradient>
    <linearGradient id="ic_obsidian_launcher_plat" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#CBD5E1"/>
    </linearGradient>
    <linearGradient id="ic_obsidian_launcher_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.28"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_obsidian_launcher_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#71717A" stop-opacity="0.62"/>
      <stop offset="42%" stop-color="#E4E4E7" stop-opacity="0.54"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <linearGradient id="ic_obsidian_launcher_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.64"/>
      <stop offset="46%" stop-color="#71717A" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.56"/>
    </linearGradient>
    <linearGradient id="ic_obsidian_launcher_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.46"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.34"/>
    </linearGradient>
    <filter id="ic_obsidian_launcher_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.8"/>
    </filter>
    <filter id="ic_obsidian_launcher_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_obsidian_launcher_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_obsidian_launcher_contact)"/>
  <g clip-path="url(#ic_obsidian_launcher_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_obsidian_launcher_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_obsidian_launcher_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.04"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#000000" stroke-opacity="0.40" stroke-width="5"/>
    <!-- Heavy ambient shadow beneath octagon jewel -->
    <polygon points="46.2,26.7 73.8,26.7 93.3,46.2 93.3,73.8 73.8,93.3 46.2,93.3 26.7,73.8 26.7,46.2" transform="translate(1.8,4.0)" fill="#000000" opacity="0.62" filter="url(#ic_obsidian_launcher_gshadow)"/>
    <!-- Inner recessed matte graphite well -->
    <polygon points="52.7,42.5 67.3,42.5 77.5,52.7 77.5,67.3 67.3,77.5 52.7,77.5 42.5,67.3 42.5,52.7" fill="url(#ic_obsidian_launcher_well)"/>
    <!-- ====== Outer Crown Bevel (O -> M): blazing top-left platinum facets ====== -->
    <!-- Segment 7 (top-left diagonal: O7-O0-M0-M7) -->
    <polygon points="26.7,46.2 46.2,26.7 48.7,32.7" fill="url(#ic_obsidian_launcher_plat)"/>
    <polygon points="26.7,46.2 48.7,32.7 32.7,48.7" fill="#E4E4E7"/>
    <!-- Segment 0 (top: O0-O1-M1-M0) -->
    <polygon points="46.2,26.7 73.8,26.7 48.7,32.7" fill="#A1A1AA"/>
    <polygon points="73.8,26.7 71.3,32.7 48.7,32.7" fill="#52525B"/>
    <!-- Segment 1 (top-right diagonal: O1-O2-M2-M1) -->
    <polygon points="73.8,26.7 93.3,46.2 71.3,32.7" fill="#3F3F46"/>
    <polygon points="93.3,46.2 87.3,48.7 71.3,32.7" fill="#27272A"/>
    <!-- Segment 2 (right: O2-O3-M3-M2) -->
    <polygon points="93.3,46.2 93.3,73.8 87.3,48.7" fill="#2E2E33"/>
    <polygon points="93.3,73.8 87.3,71.3 87.3,48.7" fill="#18181B"/>
    <!-- Segment 3 (bottom-right diagonal: O3-O4-M4-M3) -->
    <polygon points="93.3,73.8 73.8,93.3 87.3,71.3" fill="#27272A"/>
    <polygon points="73.8,93.3 71.3,87.3 87.3,71.3" fill="#121215"/>
    <!-- Segment 4 (bottom: O4-O5-M5-M4) -->
    <polygon points="73.8,93.3 46.2,93.3 71.3,87.3" fill="#09090B"/>
    <polygon points="46.2,93.3 48.7,87.3 71.3,87.3" fill="#18181B"/>
    <!-- Segment 5 (bottom-left diagonal: O5-O6-M6-M5) -->
    <polygon points="46.2,93.3 26.7,73.8 48.7,87.3" fill="#27272A"/>
    <polygon points="26.7,73.8 32.7,71.3 48.7,87.3" fill="#3F3F46"/>
    <!-- Segment 6 (left: O6-O7-M7-M6) -->
    <polygon points="26.7,73.8 26.7,46.2 32.7,71.3" fill="#52525B"/>
    <polygon points="26.7,46.2 32.7,48.7 32.7,71.3" fill="#71717A"/>
    <!-- ====== Inner Crown Facets (M -> I): alternating cut-diamond planes ====== -->
    <!-- Segment 7 (top-left diagonal) -->
    <polygon points="32.7,48.7 48.7,32.7 39.2,51.4" fill="#A1A1AA"/>
    <polygon points="48.7,32.7 51.4,39.2 39.2,51.4" fill="#52525B"/>
    <!-- Segment 0 (top) -->
    <polygon points="48.7,32.7 71.3,32.7 68.6,39.2" fill="#3F3F46"/>
    <polygon points="48.7,32.7 68.6,39.2 51.4,39.2" fill="#27272A"/>
    <!-- Segment 1 (top-right diagonal) -->
    <polygon points="71.3,32.7 87.3,48.7 68.6,39.2" fill="#52525B"/>
    <polygon points="87.3,48.7 80.8,51.4 68.6,39.2" fill="#18181B"/>
    <!-- Segment 2 (right) -->
    <polygon points="87.3,48.7 87.3,71.3 80.8,51.4" fill="#3F3F46"/>
    <polygon points="87.3,71.3 80.8,68.6 80.8,51.4" fill="#27272A"/>
    <!-- Segment 3 (bottom-right diagonal) -->
    <polygon points="87.3,71.3 71.3,87.3 80.8,68.6" fill="#52525B"/>
    <polygon points="71.3,87.3 68.6,80.8 80.8,68.6" fill="#1F1F23"/>
    <!-- Segment 4 (bottom) -->
    <polygon points="71.3,87.3 48.7,87.3 51.4,80.8" fill="#18181B"/>
    <polygon points="71.3,87.3 51.4,80.8 68.6,80.8" fill="#2E2E33"/>
    <!-- Segment 5 (bottom-left diagonal) -->
    <polygon points="48.7,87.3 32.7,71.3 51.4,80.8" fill="#27272A"/>
    <polygon points="32.7,71.3 39.2,68.6 51.4,80.8" fill="#52525B"/>
    <!-- Segment 6 (left) -->
    <polygon points="32.7,71.3 32.7,48.7 39.2,68.6" fill="#3F3F46"/>
    <polygon points="32.7,48.7 39.2,51.4 39.2,68.6" fill="#71717A"/>
    <!-- ====== Steep Inner Bevel Walls (I -> W): blazing bottom-right silver catchlight ====== -->
    <polygon points="39.2,51.4 51.4,39.2 52.7,42.5 42.5,52.7" fill="#141417"/>
    <polygon points="51.4,39.2 68.6,39.2 67.3,42.5 52.7,42.5" fill="#1F1F23"/>
    <polygon points="68.6,39.2 80.8,51.4 77.5,52.7 67.3,42.5" fill="#3F3F46"/>
    <polygon points="80.8,51.4 80.8,68.6 77.5,67.3 77.5,52.7" fill="#71717A"/>
    <!-- Iconic bright bottom-right diagonal inner bevel reflection -->
    <polygon points="80.8,68.6 68.6,80.8 67.3,77.5 77.5,67.3" fill="url(#ic_obsidian_launcher_plat)"/>
    <polygon points="68.6,80.8 51.4,80.8 52.7,77.5 67.3,77.5" fill="#71717A"/>
    <polygon points="51.4,80.8 39.2,68.6 42.5,67.3 52.7,77.5" fill="#2E2E33"/>
    <polygon points="39.2,68.6 39.2,51.4 42.5,52.7 42.5,67.3" fill="#1F1F23"/>
    <!-- Razor-sharp platinum ridge crests -->
    <polyline points="26.7,46.2 46.2,26.7 73.8,26.7" fill="none" stroke="#FFFFFF" stroke-width="0.85" stroke-linejoin="round" opacity="0.85"/>
    <line x1="32.7" y1="48.7" x2="48.7" y2="32.7" stroke="#FFFFFF" stroke-width="0.7" opacity="0.72"/>
    <line x1="80.8" y1="68.6" x2="68.6" y2="80.8" stroke="#FFFFFF" stroke-width="0.8" opacity="0.82"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_obsidian_launcher_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.34" filter="url(#ic_obsidian_launcher_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.24" filter="url(#ic_obsidian_launcher_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_obsidian_launcher_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_obsidian_launcher_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_obsidian_launcher_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 14. Google Messages — Group: google_suite (distinct from Truecaller & ColorOS Messages)
   * ------------------------------------------------------------------------ */
  {
    id: "google_messages",
    pkg: "com.google.android.apps.messaging",
    name: "Google Messages",
    group: "google_suite",
    folder: null,
    isCrystal: true,
    tintName: "Crystal Azure-Periwinkle",
    tintHex: "#E2E8F0",
    causticHex: "#4285F4",
    notes: "Transparent crystal-clear optical glass squircle (matching Google Photos, Gmail, Maps, GPay) suspending the official Google Messages glowing overlapping double speech bubble — cobalt-blue rear bubble behind an electric-blue-to-periwinkle-lavender front bubble with crisp bottom-center tail.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_google_messages_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_google_messages_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#4285F4" stop-opacity="0.46"/>
      <stop offset="56%" stop-color="#8AB4F8" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#4285F4" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_google_messages_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_google_messages_body" x1="12%" y1="8%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="48%" stop-color="#E2E8F0" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.14"/>
    </linearGradient>
    <linearGradient id="ic_google_messages_rear" gradientUnits="userSpaceOnUse" x1="28" y1="30" x2="82" y2="70">
      <stop offset="0%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#1A73E8"/>
    </linearGradient>
    <linearGradient id="ic_google_messages_front" gradientUnits="userSpaceOnUse" x1="56" y1="38" x2="56" y2="90">
      <stop offset="0%" stop-color="#B4C6FC"/>
      <stop offset="28%" stop-color="#7CACF8"/>
      <stop offset="68%" stop-color="#3B82F6"/>
      <stop offset="100%" stop-color="#1D6EF2"/>
    </linearGradient>
    <radialGradient id="ic_google_messages_frontGlow" cx="68%" cy="22%" r="60%">
      <stop offset="0%" stop-color="#E0E7FF" stop-opacity="0.72"/>
      <stop offset="55%" stop-color="#93C5FD" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#2563EB" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_google_messages_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.46"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_messages_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.88"/>
      <stop offset="38%" stop-color="#CBD5E1" stop-opacity="0.54"/>
      <stop offset="72%" stop-color="#94A3B8" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.86"/>
    </linearGradient>
    <linearGradient id="ic_google_messages_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.84"/>
      <stop offset="34%" stop-color="#E2E8F0" stop-opacity="0.42"/>
      <stop offset="68%" stop-color="#CBD5E1" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.82"/>
    </linearGradient>
    <linearGradient id="ic_google_messages_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.42"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.38"/>
    </linearGradient>
    <filter id="ic_google_messages_gshadow" x="-24%" y="-24%" width="148%" height="148%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_google_messages_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_google_messages_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_google_messages_contact)"/>
  <g clip-path="url(#ic_google_messages_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_messages_body)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="2.4"/>

    <!-- Soft emblem shadow inside clear glass -->
    <g transform="translate(2.0,3.8)" filter="url(#ic_google_messages_gshadow)" opacity="0.30">
      <rect x="27" y="33" width="56" height="38" rx="19" fill="#0F172A"/>
      <path d="M51.5 40 H70.5 C83.5 40 93.0 49.4 93.0 61.6 C93.0 73.8 83.5 83.2 70.5 83.2 H64.8 V91.2 C64.8 93.0 62.7 93.8 61.2 92.8 L45.0 82.8 C36.2 80.8 30.5 72.4 30.5 61.6 C30.5 49.4 39.2 40 51.5 40 Z" fill="#0F172A"/>
    </g>

    <!-- Rear cobalt-blue speech bubble (slightly upper-left) -->
    <rect x="26.5" y="32.5" width="56.5" height="37.5" rx="18.75" fill="url(#ic_google_messages_rear)"/>

    <!-- Front electric-blue to periwinkle-lavender speech bubble with sharp bottom-center tail -->
    <path d="M51.5 39.5 H70.5 C83.8 39.5 93.5 48.8 93.5 61.2 C93.5 73.6 83.8 82.8 70.5 82.8 H65.2 V90.2 C65.2 92.1 63.1 93.0 61.5 91.9 L46.2 82.2 C36.5 80.4 30.5 72.0 30.5 61.2 C30.5 48.8 39.2 39.5 51.5 39.5 Z" fill="url(#ic_google_messages_front)"/>
    <path d="M51.5 39.5 H70.5 C83.8 39.5 93.5 48.8 93.5 61.2 C93.5 73.6 83.8 82.8 70.5 82.8 H65.2 V90.2 C65.2 92.1 63.1 93.0 61.5 91.9 L46.2 82.2 C36.5 80.4 30.5 72.0 30.5 61.2 C30.5 48.8 39.2 39.5 51.5 39.5 Z" fill="url(#ic_google_messages_frontGlow)"/>

    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_google_messages_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_google_messages_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_google_messages_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_google_messages_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_google_messages_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_google_messages_outerRim)" stroke-width="1.7"/>
</svg>`
  }
];
