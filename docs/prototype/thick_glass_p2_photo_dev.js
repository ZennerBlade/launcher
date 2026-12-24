/* ============================================================================
 * Obsidian Launcher — Theme #1: Encased Thick Glass
 * Home Page 2 — Photo & Extras/Dev Icon Pack (11 Hand-Crafted Optical Glass SVGs)
 *
 * Schema per entry:
 *   { id, pkg, name, group, folder, tintHex, tintName, floorCaustic, notes, svg }
 *
 * Groups:
 *   - "photo"  (folder: null -> 1; folder: "Shoot & Beautify" -> 4)
 *   - "extras" (folder: null -> 1; folder: "Dev" -> 5)
 *
 * All SVG <defs> IDs are uniquely prefixed with ic_<id>_.
 * Pure vector SVG only: zero <text>, zero <image>, zero external URLs/data URIs.
 * Uniform 104x104 squircle (x="8" y="8" width="104" height="104" rx="26") in
 * viewBox="0 0 120 120", 3-stroke unclipped double-bevel rims (3.0 / 1.05 / 1.7),
 * and feathered Gaussian-blurred corner bevel blooms (specblur stdDeviation=2.0).
 * ============================================================================ */

window.THICK_GLASS_P2_PHOTO_DEV = [
  /* --------------------------------------------------------------------------
   * 1. Google Photos — Group: photo, Folder: null
   * ------------------------------------------------------------------------ */
  {
    id: "google_photos",
    pkg: "com.google.android.apps.photos",
    name: "Photos",
    group: "photo",
    folder: null,
    tintHex: "#E2E8F0",
    tintName: "Transparent Crystal Pinwheel",
    floorCaustic: "#60A5FA",
    notes: "True transparent crystal-clear glass squircle (0.06-0.22 alpha, corner blooms 0.38/0.26) suspending the glossy 4-petal Google Photos pinwheel in translucent yellow, ruby-red, cerulean-blue, and emerald-green glass.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_google_photos_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_google_photos_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.48"/>
      <stop offset="52%" stop-color="#4ADE80" stop-opacity="0.22"/>
      <stop offset="82%" stop-color="#FACC15" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#60A5FA" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_google_photos_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_google_photos_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_google_photos_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#93C5FD" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_google_photos_yellow" x1="12%" y1="14%" x2="88%" y2="88%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="55%" stop-color="#FBBC04"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="ic_google_photos_red" x1="14%" y1="10%" x2="86%" y2="92%">
      <stop offset="0%" stop-color="#F87171"/>
      <stop offset="55%" stop-color="#EA4335"/>
      <stop offset="100%" stop-color="#DC2626"/>
    </linearGradient>
    <linearGradient id="ic_google_photos_blue" x1="10%" y1="12%" x2="90%" y2="90%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="55%" stop-color="#4285F4"/>
      <stop offset="100%" stop-color="#2563EB"/>
    </linearGradient>
    <linearGradient id="ic_google_photos_green" x1="12%" y1="8%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="55%" stop-color="#34A853"/>
      <stop offset="100%" stop-color="#16A34A"/>
    </linearGradient>
    <linearGradient id="ic_google_photos_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_google_photos_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_google_photos_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_google_photos_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_google_photos_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_google_photos_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_google_photos_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_google_photos_contact)"/>
  <g clip-path="url(#ic_google_photos_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_photos_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_google_photos_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_google_photos_gshadow)" opacity="0.34">
      <path d="M 27.5 58.5 A 16.25 16.25 0 0 1 60 58.5 L 60 60 L 29 60 Q 27.5 60 27.5 58.5 Z" fill="#1E293B"/>
      <path d="M 61.5 27.5 A 16.25 16.25 0 0 1 61.5 60 L 60 60 L 60 29 Q 60 27.5 61.5 27.5 Z" fill="#1E293B"/>
      <path d="M 92.5 61.5 A 16.25 16.25 0 0 1 60 61.5 L 60 60 L 91 60 Q 92.5 60 92.5 61.5 Z" fill="#1E293B"/>
      <path d="M 58.5 92.5 A 16.25 16.25 0 0 1 58.5 60 L 60 60 L 60 91 Q 60 92.5 58.5 92.5 Z" fill="#1E293B"/>
    </g>
    <g>
      <path d="M 27.5 58.5 A 16.25 16.25 0 0 1 60 58.5 L 60 58.5 Q 60 60 58.5 60 L 29 60 Q 27.5 60 27.5 58.5 Z" fill="url(#ic_google_photos_yellow)" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.58"/>
      <path d="M 61.5 27.5 A 16.25 16.25 0 0 1 61.5 60 L 60 60 L 60 29 Q 60 27.5 61.5 27.5 Z" fill="url(#ic_google_photos_red)" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.58"/>
      <path d="M 92.5 61.5 A 16.25 16.25 0 0 1 60 61.5 L 60 60 L 91 60 Q 92.5 60 92.5 61.5 Z" fill="url(#ic_google_photos_blue)" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.58"/>
      <path d="M 58.5 92.5 A 16.25 16.25 0 0 1 58.5 60 L 60 60 L 60 91 Q 60 92.5 58.5 92.5 Z" fill="url(#ic_google_photos_green)" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.58"/>
      <path d="M 31.8 55.2 A 13.0 13.0 0 0 1 48.2 46.8" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.78"/>
      <path d="M 63.8 31.8 A 13.0 13.0 0 0 1 73.2 41.2" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.74"/>
      <path d="M 46.8 78.2 A 13.0 13.0 0 0 1 47.6 69.2" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.62"/>
      <path d="M 79.4 73.0 A 12.6 12.6 0 0 1 68.5 72.8" fill="none" stroke="#BFDBFE" stroke-width="1.3" stroke-linecap="round" opacity="0.58"/>
      <circle cx="60" cy="60" r="2.2" fill="#FFFFFF" opacity="0.88"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_google_photos_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_google_photos_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_google_photos_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_google_photos_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_google_photos_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_google_photos_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 2. Remini — Group: photo, Folder: Shoot & Beautify
   * ------------------------------------------------------------------------ */
  {
    id: "remini",
    pkg: "com.bigwinepot.nwdn.international",
    name: "Remini",
    group: "photo",
    folder: "Shoot & Beautify",
    tintHex: "#A21D23",
    tintName: "Crimson-Burgundy Crystal",
    floorCaustic: "#DC2626",
    notes: "Deep crimson-burgundy thick molded crystal matching com.bigwinepot.nwdn.international.png with warm scarlet spotlight glow behind the 4-point sparkle, sculpted porcelain-white tilted viewfinder brackets, and pure-vector bold 'Remini' wordmark.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_remini_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_remini_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#DC2626" stop-opacity="0.60"/>
      <stop offset="55%" stop-color="#991B1B" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#DC2626" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_remini_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#450A0A" stop-opacity="0.38"/>
      <stop offset="70%" stop-color="#450A0A" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#450A0A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_remini_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#B02026" stop-opacity="0.93"/>
      <stop offset="44%" stop-color="#9D1B21" stop-opacity="0.92"/>
      <stop offset="82%" stop-color="#871419" stop-opacity="0.94"/>
      <stop offset="100%" stop-color="#6F0E13" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="ic_remini_bloom" cx="63%" cy="42%" r="48%">
      <stop offset="0%" stop-color="#EF4444" stop-opacity="0.52"/>
      <stop offset="46%" stop-color="#DC2626" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#7F1D1D" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_remini_glyph" x1="16%" y1="12%" x2="84%" y2="88%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="68%" stop-color="#FFF5F5"/>
      <stop offset="100%" stop-color="#FEE2E2"/>
    </linearGradient>
    <linearGradient id="ic_remini_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_remini_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#450A0A" stop-opacity="0.82"/>
      <stop offset="34%" stop-color="#991B1B" stop-opacity="0.58"/>
      <stop offset="70%" stop-color="#FCA5A5" stop-opacity="0.68"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_remini_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="28%" stop-color="#FECACA" stop-opacity="0.50"/>
      <stop offset="66%" stop-color="#F87171" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_remini_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#450A0A" stop-opacity="0.30"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.56"/>
    </linearGradient>
    <filter id="ic_remini_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.2"/>
    </filter>
    <filter id="ic_remini_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_remini_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_remini_contact)"/>
  <g clip-path="url(#ic_remini_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_remini_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_remini_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#450A0A" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(60,60) scale(0.86) translate(-60,-60)">
      <g fill="none" stroke="url(#ic_remini_glyph)" stroke-width="2.9" stroke-linecap="square" stroke-linejoin="miter" opacity="0.94">
        <path d="M 34.5 47.0 L 34.5 34.0 L 47.5 34.0"/>
        <path d="M 34.5 76.0 L 34.5 85.5 L 44.0 85.5"/>
        <g transform="rotate(6 66 59)">
          <path d="M 52.0 48.5 L 52.0 30.5 L 88.5 30.5 L 88.5 48.5"/>
          <path d="M 52.0 77.5 L 52.0 88.5 L 88.5 88.5 L 88.5 77.5"/>
        </g>
      </g>
      <g transform="translate(1.8,3.0)" filter="url(#ic_remini_gshadow)" opacity="0.44" fill="#450A0A">
        <path d="M18.2 52.5 h8.1 c3.7 0 6.1 2.0 6.1 5.3 c0 2.5 -1.3 4.3 -3.5 5.0 l4.2 8.2 h-3.8 l-3.8 -7.7 h-3.8 v7.7 h-3.5 Z M21.7 55.6 v4.8 h4.3 c1.8 0 2.9 -0.9 2.9 -2.4 c0 -1.5 -1.1 -2.4 -2.9 -2.4 Z"/>
        <path d="M34.0 64.2 c0 -4.2 2.9 -7.2 7.0 -7.2 c4.1 0 6.6 2.9 6.6 7.0 v1.2 h-10.2 c0.3 1.9 1.7 3.2 3.8 3.2 c1.5 0 2.7 -0.6 3.5 -1.5 l2.0 1.9 c-1.3 1.6 -3.3 2.5 -5.7 2.5 c-4.2 0 -7.0 -3.0 -7.0 -7.1 Z M44.2 62.6 c-0.2 -1.8 -1.4 -3.0 -3.3 -3.0 c-1.8 0 -3.2 1.2 -3.5 3.0 Z"/>
        <path d="M50.6 57.4 h3.3 v1.9 c0.9 -1.4 2.4 -2.2 4.3 -2.2 c1.9 0 3.4 0.9 4.2 2.5 c1.1 -1.6 2.7 -2.5 4.8 -2.5 c3.1 0 5.1 2.1 5.1 5.6 v8.3 h-3.4 v-7.6 c0 -2.1 -1.1 -3.3 -2.8 -3.3 c-1.7 0 -2.9 1.3 -2.9 3.4 v7.5 h-3.4 v-7.6 c0 -2.1 -1.1 -3.3 -2.8 -3.3 c-1.7 0 -2.9 1.3 -2.9 3.4 v7.5 h-3.5 Z"/>
        <rect x="76.0" y="57.4" width="3.5" height="13.6" rx="0.5"/>
        <path d="M77.75 45.2 L79.0 48.6 L82.4 49.85 L79.0 51.1 L77.75 54.5 L76.5 51.1 L73.1 49.85 L76.5 48.6 Z"/>
        <path d="M83.0 57.4 h3.3 v2.0 c0.9 -1.5 2.4 -2.3 4.3 -2.3 c3.1 0 5.1 2.1 5.1 5.6 v8.3 h-3.4 v-7.6 c0 -2.1 -1.1 -3.3 -2.9 -3.3 c-1.8 0 -3.0 1.3 -3.0 3.5 v7.4 h-3.4 Z"/>
        <rect x="99.2" y="57.4" width="3.5" height="13.6" rx="0.5"/>
        <circle cx="100.95" cy="52.6" r="2.2"/>
      </g>
      <g fill="url(#ic_remini_glyph)">
        <path d="M18.2 52.5 h8.1 c3.7 0 6.1 2.0 6.1 5.3 c0 2.5 -1.3 4.3 -3.5 5.0 l4.2 8.2 h-3.8 l-3.8 -7.7 h-3.8 v7.7 h-3.5 Z M21.7 55.6 v4.8 h4.3 c1.8 0 2.9 -0.9 2.9 -2.4 c0 -1.5 -1.1 -2.4 -2.9 -2.4 Z"/>
        <path d="M34.0 64.2 c0 -4.2 2.9 -7.2 7.0 -7.2 c4.1 0 6.6 2.9 6.6 7.0 v1.2 h-10.2 c0.3 1.9 1.7 3.2 3.8 3.2 c1.5 0 2.7 -0.6 3.5 -1.5 l2.0 1.9 c-1.3 1.6 -3.3 2.5 -5.7 2.5 c-4.2 0 -7.0 -3.0 -7.0 -7.1 Z M44.2 62.6 c-0.2 -1.8 -1.4 -3.0 -3.3 -3.0 c-1.8 0 -3.2 1.2 -3.5 3.0 Z"/>
        <path d="M50.6 57.4 h3.3 v1.9 c0.9 -1.4 2.4 -2.2 4.3 -2.2 c1.9 0 3.4 0.9 4.2 2.5 c1.1 -1.6 2.7 -2.5 4.8 -2.5 c3.1 0 5.1 2.1 5.1 5.6 v8.3 h-3.4 v-7.6 c0 -2.1 -1.1 -3.3 -2.8 -3.3 c-1.7 0 -2.9 1.3 -2.9 3.4 v7.5 h-3.4 v-7.6 c0 -2.1 -1.1 -3.3 -2.8 -3.3 c-1.7 0 -2.9 1.3 -2.9 3.4 v7.5 h-3.5 Z"/>
        <rect x="76.0" y="57.4" width="3.5" height="13.6" rx="0.5"/>
        <path d="M77.75 45.2 L79.0 48.6 L82.4 49.85 L79.0 51.1 L77.75 54.5 L76.5 51.1 L73.1 49.85 L76.5 48.6 Z"/>
        <path d="M83.0 57.4 h3.3 v2.0 c0.9 -1.5 2.4 -2.3 4.3 -2.3 c3.1 0 5.1 2.1 5.1 5.6 v8.3 h-3.4 v-7.6 c0 -2.1 -1.1 -3.3 -2.9 -3.3 c-1.8 0 -3.0 1.3 -3.0 3.5 v7.4 h-3.4 Z"/>
        <rect x="99.2" y="57.4" width="3.5" height="13.6" rx="0.5"/>
        <circle cx="100.95" cy="52.6" r="2.2"/>
      </g>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_remini_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.46" filter="url(#ic_remini_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.32" filter="url(#ic_remini_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_remini_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_remini_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_remini_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 3. Snapseed — Group: photo, Folder: Shoot & Beautify
   * ------------------------------------------------------------------------ */
  {
    id: "snapseed",
    pkg: "com.niksoftware.snapseed",
    name: "Snapseed",
    group: "photo",
    folder: "Shoot & Beautify",
    tintHex: "#E2E8F0",
    tintName: "Transparent Crystal Leaf",
    floorCaustic: "#4ADE80",
    notes: "True transparent crystal-clear glass squircle (0.06-0.22 alpha, corner blooms 0.38/0.26) encasing the iconic notched Snapseed faceted leaf in luminous lime-chartreuse, vivid mint, medium emerald, and deep forest green.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_snapseed_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_snapseed_leafClip">
      <path d="M 60 21 C 49.5 26 42.5 32.5 38.6 38.0 L 49.2 42.6 L 36.2 45.2 C 30.8 56.5 31.8 77.5 60 99 C 88.2 77.5 89.2 56.5 83.8 45.2 C 79.0 34.5 71.0 26.5 60 21 Z"/>
    </clipPath>
    <radialGradient id="ic_snapseed_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#4ADE80" stop-opacity="0.52"/>
      <stop offset="55%" stop-color="#A3E635" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#4ADE80" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_snapseed_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#052E16" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_snapseed_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_snapseed_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#86EFAC" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_snapseed_leafSheen" x1="12%" y1="8%" x2="80%" y2="75%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.34"/>
      <stop offset="45%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#052E16" stop-opacity="0.08"/>
    </linearGradient>
    <linearGradient id="ic_snapseed_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_snapseed_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_snapseed_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_snapseed_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_snapseed_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_snapseed_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_snapseed_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_snapseed_contact)"/>
  <g clip-path="url(#ic_snapseed_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_snapseed_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_snapseed_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_snapseed_gshadow)" opacity="0.34">
      <path d="M 60 21 C 49.5 26 42.5 32.5 38.6 38.0 L 49.2 42.6 L 36.2 45.2 C 30.8 56.5 31.8 77.5 60 99 C 88.2 77.5 89.2 56.5 83.8 45.2 C 79.0 34.5 71.0 26.5 60 21 Z" fill="#052E16"/>
    </g>
    <g clip-path="url(#ic_snapseed_leafClip)">
      <polygon points="60,18 32,18 32,48 60,52" fill="#2CE582"/>
      <polygon points="60,52 32,40 30,66 60,80" fill="#13B058"/>
      <polygon points="60,80 30,52 30,104 60,104" fill="#098740"/>
      <polygon points="60,18 90,18 90,34 60,52" fill="#CCF98B"/>
      <polygon points="60,52 90,30 92,50 60,80" fill="#92F05B"/>
      <polygon points="60,80 92,46 92,104 60,104" fill="#1BC86A"/>
      <path d="M 60 21 C 49.5 26 42.5 32.5 38.6 38.0 L 49.2 42.6 L 36.2 45.2 C 30.8 56.5 31.8 77.5 60 99 C 88.2 77.5 89.2 56.5 83.8 45.2 C 79.0 34.5 71.0 26.5 60 21 Z" fill="url(#ic_snapseed_leafSheen)"/>
      <line x1="60" y1="20" x2="60" y2="100" stroke="#052E16" stroke-width="0.9" stroke-opacity="0.12"/>
    </g>
    <path d="M 60 21 C 49.5 26 42.5 32.5 38.6 38.0 L 49.2 42.6 L 36.2 45.2 C 30.8 56.5 31.8 77.5 60 99 C 88.2 77.5 89.2 56.5 83.8 45.2 C 79.0 34.5 71.0 26.5 60 21 Z" fill="none" stroke="#FFFFFF" stroke-width="1.25" stroke-opacity="0.62"/>
    <path d="M 60 23.6 C 52 27.6 46 32.6 42 36.8" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.68"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_snapseed_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_snapseed_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_snapseed_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_snapseed_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_snapseed_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_snapseed_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 4. Picsart — Group: photo, Folder: Shoot & Beautify
   * ------------------------------------------------------------------------ */
  {
    id: "picsart",
    pkg: "com.picsart.studio",
    name: "Picsart",
    group: "photo",
    folder: "Shoot & Beautify",
    tintHex: "#9333EA",
    tintName: "Magenta-Violet-Aqua Prism",
    floorCaustic: "#E879F9",
    notes: "Full-bleed Picsart diagonal prism glass blending vibrant hot magenta-pink lower-left, electric violet core, and glowing cyan-aqua upper-right; embossed glossy porcelain-white geometric 'P' ring glyph with translucent center aperture.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_picsart_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_picsart_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E879F9" stop-opacity="0.62"/>
      <stop offset="52%" stop-color="#A855F7" stop-opacity="0.30"/>
      <stop offset="82%" stop-color="#22D3EE" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#E879F9" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_picsart_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B0764" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#3B0764" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#3B0764" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_picsart_body" x1="8%" y1="92%" x2="94%" y2="8%">
      <stop offset="0%" stop-color="#E6009A" stop-opacity="0.94"/>
      <stop offset="32%" stop-color="#C026D3" stop-opacity="0.90"/>
      <stop offset="62%" stop-color="#6D56F0" stop-opacity="0.90"/>
      <stop offset="100%" stop-color="#00F5EC" stop-opacity="0.92"/>
    </linearGradient>
    <radialGradient id="ic_picsart_bloom" cx="84%" cy="16%" r="58%">
      <stop offset="0%" stop-color="#99F6E4" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#22D3EE" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#6D28D9" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_picsart_glyph" x1="16%" y1="10%" x2="84%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="66%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#F3E8FF"/>
    </linearGradient>
    <linearGradient id="ic_picsart_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_picsart_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#4C1D95" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#9333EA" stop-opacity="0.50"/>
      <stop offset="72%" stop-color="#67E8F9" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_picsart_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="30%" stop-color="#F5D0FE" stop-opacity="0.58"/>
      <stop offset="68%" stop-color="#A5F3FC" stop-opacity="0.56"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_picsart_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#4C1D95" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_picsart_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_picsart_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_picsart_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_picsart_contact)"/>
  <g clip-path="url(#ic_picsart_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_picsart_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_picsart_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_picsart_gshadow)" opacity="0.40">
      <path d="M 60 29 C 47.0 29 36.5 39.5 36.5 52.5 L 36.5 91.0 L 46.2 91.0 L 46.2 71.4 C 50.0 74.3 54.8 76.0 60 76.0 C 73.0 76.0 83.5 65.5 83.5 52.5 C 83.5 39.5 73.0 29 60 29 Z M 60 66.2 C 52.4 66.2 46.2 60.0 46.2 52.5 C 46.2 45.0 52.4 38.8 60 38.8 C 67.6 38.8 73.8 45.0 73.8 52.5 C 73.8 60.0 67.6 66.2 60 66.2 Z" fill="#3B0764" fill-rule="evenodd"/>
    </g>
    <path d="M 60 29 C 47.0 29 36.5 39.5 36.5 52.5 L 36.5 91.0 L 46.2 91.0 L 46.2 71.4 C 50.0 74.3 54.8 76.0 60 76.0 C 73.0 76.0 83.5 65.5 83.5 52.5 C 83.5 39.5 73.0 29 60 29 Z M 60 66.2 C 52.4 66.2 46.2 60.0 46.2 52.5 C 46.2 45.0 52.4 38.8 60 38.8 C 67.6 38.8 73.8 45.0 73.8 52.5 C 73.8 60.0 67.6 66.2 60 66.2 Z" fill="url(#ic_picsart_glyph)" fill-rule="evenodd" stroke="#FFFFFF" stroke-width="1.0" stroke-opacity="0.86"/>
    <path d="M 41.5 46 A 19.8 19.8 0 0 1 68 34.4" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.92"/>
    <path d="M 8 52 C 8 20 20 8 56 8 L 88 8 C 60 15 31 29 13 62 Z" fill="url(#ic_picsart_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_picsart_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_picsart_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_picsart_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_picsart_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_picsart_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 5. StoryArt — Group: photo, Folder: Shoot & Beautify
   * ------------------------------------------------------------------------ */
  {
    id: "storyart",
    pkg: "com.ryzenrise.storyart",
    name: "StoryArt",
    group: "photo",
    folder: "Shoot & Beautify",
    tintHex: "#E2E8F0",
    tintName: "Transparent Crystal Obsidian",
    floorCaustic: "#94A3B8",
    notes: "True transparent crystal-clear glass squircle (0.06-0.22 alpha, corner blooms 0.38/0.26, zero opaque white box) floating the authentic StoryArt sculpted obsidian continuous interlocking S-cloud ribbon with fine silver-white rim sheen for crisp legibility on any wallpaper.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_storyart_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_storyart_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.46"/>
      <stop offset="55%" stop-color="#CBD5E1" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_storyart_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.30"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_storyart_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_storyart_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#CBD5E1" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_storyart_ink" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#27272A"/>
      <stop offset="45%" stop-color="#111114"/>
      <stop offset="100%" stop-color="#050507"/>
    </linearGradient>
    <linearGradient id="ic_storyart_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_storyart_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_storyart_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_storyart_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_storyart_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_storyart_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_storyart_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_storyart_contact)"/>
  <g clip-path="url(#ic_storyart_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_storyart_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_storyart_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <g transform="translate(2.2,3.8)" filter="url(#ic_storyart_gshadow)" opacity="0.34" fill="none" stroke="#0F172A" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M 38.8 53.0 C 26.5 48.0 21.0 65.5 34.5 72.0 C 44.5 76.5 52.5 59.5 60.5 51.5 C 67.5 44.5 77.5 46.5 81.5 54.5"/>
      <path d="M 45.2 68.5 C 49.2 76.5 59.2 78.5 66.2 71.5 C 74.2 63.5 82.0 46.5 92.2 51.0 C 101.2 55.0 96.5 72.5 84.2 68.0"/>
    </g>
    <g fill="none" stroke="#FFFFFF" stroke-width="8.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.38">
      <path d="M 38.8 53.0 C 26.5 48.0 21.0 65.5 34.5 72.0 C 44.5 76.5 52.5 59.5 60.5 51.5 C 67.5 44.5 77.5 46.5 81.5 54.5"/>
      <path d="M 45.2 68.5 C 49.2 76.5 59.2 78.5 66.2 71.5 C 74.2 63.5 82.0 46.5 92.2 51.0 C 101.2 55.0 96.5 72.5 84.2 68.0"/>
    </g>
    <g fill="none" stroke="url(#ic_storyart_ink)" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M 38.8 53.0 C 26.5 48.0 21.0 65.5 34.5 72.0 C 44.5 76.5 52.5 59.5 60.5 51.5 C 67.5 44.5 77.5 46.5 81.5 54.5"/>
      <path d="M 45.2 68.5 C 49.2 76.5 59.2 78.5 66.2 71.5 C 74.2 63.5 82.0 46.5 92.2 51.0 C 101.2 55.0 96.5 72.5 84.2 68.0"/>
    </g>
    <g fill="none" stroke="#FFFFFF" stroke-width="1.15" stroke-linecap="round" opacity="0.48">
      <path d="M 36.2 52.2 C 29.0 50.0 25.2 55.8 25.8 61.2"/>
      <path d="M 55.0 58.2 C 61.0 50.4 69.5 46.2 76.2 49.2"/>
      <path d="M 79.8 53.6 C 84.6 49.0 90.2 49.2 93.4 53.0"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_storyart_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_storyart_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_storyart_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_storyart_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_storyart_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_storyart_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 6. Game Assistant — Group: extras, Folder: null
   * ------------------------------------------------------------------------ */
  {
    id: "game_assistant",
    pkg: "com.oplus.games",
    name: "Game Assistant",
    group: "extras",
    folder: null,
    tintHex: "#1A202C",
    tintName: "Obsidian Neon-Lime Hex",
    floorCaustic: "#84CC16",
    notes: "Matches apk_game_assistant.png 1:1: smoked obsidian-navy thick glass body illuminated by a radial emerald-lime halo, housing a luminous glowing lime-green rounded hexagon with the bold dark inverted-Y 3-spoke groove.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_game_assistant_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_game_assistant_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#84CC16" stop-opacity="0.62"/>
      <stop offset="52%" stop-color="#4ADE80" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#84CC16" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_game_assistant_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.44"/>
      <stop offset="70%" stop-color="#020617" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_game_assistant_body" x1="10%" y1="6%" x2="90%" y2="94%">
      <stop offset="0%" stop-color="#222938" stop-opacity="0.96"/>
      <stop offset="52%" stop-color="#171C27" stop-opacity="0.97"/>
      <stop offset="100%" stop-color="#0F131C" stop-opacity="0.98"/>
    </linearGradient>
    <radialGradient id="ic_game_assistant_ambient" cx="50%" cy="54%" r="50%">
      <stop offset="0%" stop-color="#84F842" stop-opacity="0.34"/>
      <stop offset="55%" stop-color="#22C55E" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_game_assistant_hex" cx="50%" cy="48%" r="58%">
      <stop offset="0%" stop-color="#ECFFAA"/>
      <stop offset="34%" stop-color="#BCFF66"/>
      <stop offset="68%" stop-color="#7EE838"/>
      <stop offset="100%" stop-color="#46BA22"/>
    </radialGradient>
    <linearGradient id="ic_game_assistant_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.52"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_game_assistant_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.88"/>
      <stop offset="36%" stop-color="#334155" stop-opacity="0.64"/>
      <stop offset="70%" stop-color="#A3E635" stop-opacity="0.66"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_game_assistant_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.88"/>
      <stop offset="30%" stop-color="#D9F99D" stop-opacity="0.46"/>
      <stop offset="66%" stop-color="#84CC16" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_game_assistant_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.44"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#ECFCCB" stop-opacity="0.54"/>
    </linearGradient>
    <filter id="ic_game_assistant_gshadow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="3.0"/>
    </filter>
    <filter id="ic_game_assistant_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_game_assistant_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_game_assistant_contact)"/>
  <g clip-path="url(#ic_game_assistant_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_game_assistant_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_game_assistant_ambient)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#020617" stroke-opacity="0.34" stroke-width="5"/>
    <path d="M 56.4 25.0 Q 60 22.8 63.6 25.0 L 89.8 40.4 Q 93.4 42.6 93.4 46.8 L 93.4 73.2 Q 93.4 77.4 89.8 79.6 L 63.6 95.0 Q 60 97.2 56.4 95.0 L 30.2 79.6 Q 26.6 77.4 26.6 73.2 L 26.6 46.8 Q 26.6 42.6 30.2 40.4 Z" fill="#84F842" opacity="0.28" filter="url(#ic_game_assistant_gshadow)"/>
    <path d="M 56.4 25.0 Q 60 22.8 63.6 25.0 L 89.8 40.4 Q 93.4 42.6 93.4 46.8 L 93.4 73.2 Q 93.4 77.4 89.8 79.6 L 63.6 95.0 Q 60 97.2 56.4 95.0 L 30.2 79.6 Q 26.6 77.4 26.6 73.2 L 26.6 46.8 Q 26.6 42.6 30.2 40.4 Z" fill="url(#ic_game_assistant_hex)" stroke="#E5FFB0" stroke-width="1.35" stroke-opacity="0.88"/>
    <path d="M 32.5 44.2 L 58.0 29.0 Q 60 27.8 62.0 29.0 L 87.5 44.2" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.62"/>
    <g fill="none" stroke="#182028" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round">
      <line x1="60" y1="36.2" x2="60" y2="59.4"/>
      <line x1="60" y1="59.4" x2="40.0" y2="71.2"/>
      <line x1="60" y1="59.4" x2="80.0" y2="71.2"/>
    </g>
    <g fill="none" stroke="#0B1016" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.58">
      <line x1="60" y1="36.8" x2="60" y2="59.4"/>
      <line x1="60" y1="59.4" x2="40.6" y2="70.8"/>
      <line x1="60" y1="59.4" x2="79.4" y2="70.8"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_game_assistant_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.44" filter="url(#ic_game_assistant_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.30" filter="url(#ic_game_assistant_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_game_assistant_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_game_assistant_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_game_assistant_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 7. Peek — Group: extras, Folder: Dev
   * ------------------------------------------------------------------------ */
  {
    id: "peek",
    pkg: "com.zenexis.peek",
    name: "Peek",
    group: "extras",
    folder: "Dev",
    tintHex: "#0E0E11",
    tintName: "Obsidian Code Loupe",
    floorCaustic: "#7DD3FC",
    notes: "Faithful 1:1 recreation of apk_peek.png / peek_fg.txt inside matte-obsidian optical glass: thick sculpted off-white magnifying glass enclosing the vertical timeline spine and rounded log pills in sky-cyan, mint-green, lavender-purple, and amber-gold.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_peek_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_peek_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#7DD3FC" stop-opacity="0.48"/>
      <stop offset="52%" stop-color="#6EE7B7" stop-opacity="0.24"/>
      <stop offset="82%" stop-color="#C084FC" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#7DD3FC" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_peek_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.46"/>
      <stop offset="70%" stop-color="#020617" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_peek_body" x1="10%" y1="6%" x2="90%" y2="94%">
      <stop offset="0%" stop-color="#19191E" stop-opacity="0.96"/>
      <stop offset="48%" stop-color="#0E0E12" stop-opacity="0.97"/>
      <stop offset="100%" stop-color="#08080A" stop-opacity="0.98"/>
    </linearGradient>
    <radialGradient id="ic_peek_bloom" cx="52%" cy="48%" r="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.14"/>
      <stop offset="60%" stop-color="#1E293B" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_peek_lensBg" x1="15%" y1="12%" x2="85%" y2="88%">
      <stop offset="0%" stop-color="#1D1D22"/>
      <stop offset="65%" stop-color="#141416"/>
      <stop offset="100%" stop-color="#0D0D10"/>
    </linearGradient>
    <linearGradient id="ic_peek_frame" x1="14%" y1="10%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="56%" stop-color="#F4F4F3"/>
      <stop offset="100%" stop-color="#E4E4E2"/>
    </linearGradient>
    <linearGradient id="ic_peek_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.50"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.13"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_peek_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.88"/>
      <stop offset="34%" stop-color="#475569" stop-opacity="0.62"/>
      <stop offset="72%" stop-color="#CBD5E1" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_peek_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.88"/>
      <stop offset="30%" stop-color="#CBD5E1" stop-opacity="0.42"/>
      <stop offset="68%" stop-color="#7DD3FC" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.86"/>
    </linearGradient>
    <linearGradient id="ic_peek_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.44"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#E0F2FE" stop-opacity="0.48"/>
    </linearGradient>
    <filter id="ic_peek_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_peek_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_peek_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_peek_contact)"/>
  <g clip-path="url(#ic_peek_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_peek_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_peek_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#020617" stroke-opacity="0.38" stroke-width="5"/>
    <g transform="translate(2.2,3.8)" filter="url(#ic_peek_gshadow)" opacity="0.48">
      <circle cx="55.5" cy="55.5" r="29.6" fill="none" stroke="#000000" stroke-width="7.4"/>
      <line x1="77.3" y1="77.3" x2="91.8" y2="91.8" stroke="#000000" stroke-width="10.4" stroke-linecap="round"/>
    </g>
    <circle cx="55.5" cy="55.5" r="29.6" fill="url(#ic_peek_lensBg)"/>
    <g stroke-linecap="round">
      <line x1="45.2" y1="39.3" x2="45.2" y2="71.8" stroke="#F4F4F3" stroke-width="3.6"/>
      <line x1="39.3" y1="42.2" x2="46.7" y2="42.2" stroke="#7DD3FC" stroke-width="6.0"/>
      <line x1="52.6" y1="42.2" x2="69.6" y2="42.2" stroke="#6EE7B7" stroke-width="6.0"/>
      <line x1="52.6" y1="55.6" x2="58.5" y2="55.6" stroke="#7DD3FC" stroke-width="6.0"/>
      <line x1="64.4" y1="55.6" x2="72.6" y2="55.6" stroke="#C084FC" stroke-width="6.0"/>
      <line x1="52.6" y1="68.9" x2="58.5" y2="68.9" stroke="#7DD3FC" stroke-width="6.0"/>
      <line x1="64.4" y1="68.9" x2="68.1" y2="68.9" stroke="#FBBF24" stroke-width="6.0"/>
    </g>
    <line x1="77.3" y1="77.3" x2="91.8" y2="91.8" stroke="url(#ic_peek_frame)" stroke-width="10.4" stroke-linecap="round"/>
    <circle cx="55.5" cy="55.5" r="29.6" fill="none" stroke="url(#ic_peek_frame)" stroke-width="7.4"/>
    <path d="M 30.8 44.5 A 27.6 27.6 0 0 1 65.0 29.6" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.65"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_peek_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.44" filter="url(#ic_peek_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.30" filter="url(#ic_peek_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_peek_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_peek_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_peek_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 8. Cover Story — Group: extras, Folder: Dev
   * ------------------------------------------------------------------------ */
  {
    id: "coverstory",
    pkg: "com.example.undercover_game",
    name: "Cover Story",
    group: "extras",
    folder: "Dev",
    tintHex: "#0F1013",
    tintName: "Obsidian Orange-Card Stack",
    floorCaustic: "#FF7A1A",
    notes: "Faithful 1:1 recreation of apk_coverstory.png / coverstory_fg.txt inside matte obsidian glass: ivory-cream stacked rear card peeking bottom-right behind a vibrant tangerine-orange rounded-square card (obsidian border) with solid dark spy-aperture center circle.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_coverstory_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_coverstory_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FF7A1A" stop-opacity="0.58"/>
      <stop offset="56%" stop-color="#FB923C" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#FF7A1A" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_coverstory_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.46"/>
      <stop offset="70%" stop-color="#020617" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_coverstory_body" x1="10%" y1="6%" x2="90%" y2="94%">
      <stop offset="0%" stop-color="#191B21" stop-opacity="0.96"/>
      <stop offset="52%" stop-color="#0F1013" stop-opacity="0.97"/>
      <stop offset="100%" stop-color="#09090C" stop-opacity="0.98"/>
    </linearGradient>
    <radialGradient id="ic_coverstory_bloom" cx="46%" cy="46%" r="54%">
      <stop offset="0%" stop-color="#FF7A1A" stop-opacity="0.22"/>
      <stop offset="58%" stop-color="#9A3412" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#09090C" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_coverstory_ivory" x1="15%" y1="10%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#FAF7F2"/>
      <stop offset="62%" stop-color="#F1EDE6"/>
      <stop offset="100%" stop-color="#DED8CD"/>
    </linearGradient>
    <linearGradient id="ic_coverstory_orange" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FF943D"/>
      <stop offset="48%" stop-color="#FF7A1A"/>
      <stop offset="100%" stop-color="#EA580C"/>
    </linearGradient>
    <linearGradient id="ic_coverstory_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.50"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_coverstory_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.88"/>
      <stop offset="34%" stop-color="#3F3F46" stop-opacity="0.62"/>
      <stop offset="72%" stop-color="#FDBA74" stop-opacity="0.64"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_coverstory_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.88"/>
      <stop offset="30%" stop-color="#FED7AA" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#FB923C" stop-opacity="0.40"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.86"/>
    </linearGradient>
    <linearGradient id="ic_coverstory_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.44"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFEDD5" stop-opacity="0.50"/>
    </linearGradient>
    <filter id="ic_coverstory_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_coverstory_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_coverstory_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_coverstory_contact)"/>
  <g clip-path="url(#ic_coverstory_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_coverstory_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_coverstory_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#020617" stroke-opacity="0.38" stroke-width="5"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_coverstory_gshadow)" opacity="0.48">
      <rect x="33" y="33" width="60" height="60" rx="13.5" fill="#000000"/>
    </g>
    <rect x="33" y="33" width="60" height="60" rx="13.5" fill="url(#ic_coverstory_ivory)"/>
    <rect x="27" y="27" width="60" height="60" rx="13.5" fill="url(#ic_coverstory_orange)" stroke="#07070A" stroke-width="3.2"/>
    <path d="M 39.5 30.2 L 74.5 30.2" fill="none" stroke="#FFD6AE" stroke-width="1.5" stroke-linecap="round" opacity="0.68"/>
    <circle cx="57" cy="57" r="16.5" fill="#0F1013"/>
    <circle cx="57" cy="57" r="16.5" fill="none" stroke="#FFFFFF" stroke-width="0.7" stroke-opacity="0.16"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_coverstory_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.44" filter="url(#ic_coverstory_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.30" filter="url(#ic_coverstory_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_coverstory_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_coverstory_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_coverstory_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 9. Proactive Assistant — Group: extras, Folder: Dev
   * ------------------------------------------------------------------------ */
  {
    id: "proactive_assistant",
    pkg: "com.antigravity.assistant.proactive_assistant",
    name: "Proactive Assistant",
    group: "extras",
    folder: "Dev",
    tintHex: "#E2E8F0",
    tintName: "Transparent Crystal Ribbon",
    floorCaustic: "#38BDF8",
    notes: "True transparent crystal-clear glass squircle (0.06-0.22 alpha, corner blooms 0.38/0.26) faithfully suspending the Flutter folded origami ribbon from apk_proactive_assistant.png in luminous sky-blue, azure, and deep navy with folded crease shadow.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_proactive_assistant_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_proactive_assistant_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.54"/>
      <stop offset="55%" stop-color="#0284C7" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_proactive_assistant_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_proactive_assistant_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_proactive_assistant_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#7DD3FC" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_proactive_assistant_sky" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#66D1FF"/>
      <stop offset="55%" stop-color="#54C5F8"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
    <linearGradient id="ic_proactive_assistant_azure" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#1EA4EE"/>
    </linearGradient>
    <linearGradient id="ic_proactive_assistant_navy" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#01579B"/>
      <stop offset="100%" stop-color="#004480"/>
    </linearGradient>
    <linearGradient id="ic_proactive_assistant_crease" x1="59%" y1="88%" x2="76%" y2="83%">
      <stop offset="0%" stop-color="#001B44" stop-opacity="0.82"/>
      <stop offset="100%" stop-color="#01579B" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_proactive_assistant_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_proactive_assistant_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_proactive_assistant_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_proactive_assistant_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_proactive_assistant_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_proactive_assistant_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_proactive_assistant_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_proactive_assistant_contact)"/>
  <g clip-path="url(#ic_proactive_assistant_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_proactive_assistant_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_proactive_assistant_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <g transform="translate(0.4,4.2)" filter="url(#ic_proactive_assistant_gshadow)" opacity="0.34" fill="#0C4A6E">
      <polygon points="67.4,22.0 90.8,22.0 40.9,71.9 29.2,60.2"/>
      <polygon points="67.4,57.2 90.8,57.2 58.7,89.3 47.0,77.6"/>
      <polygon points="58.7,89.3 70.4,77.6 90.8,98.0 67.4,98.0"/>
    </g>
    <g transform="translate(-2,0)">
      <polygon points="69.4,22.0 92.8,22.0 42.9,71.9 31.2,60.2" fill="url(#ic_proactive_assistant_sky)"/>
      <polygon points="69.4,57.2 92.8,57.2 72.4,77.6 60.7,65.9" fill="url(#ic_proactive_assistant_sky)"/>
      <polygon points="60.7,65.9 72.4,77.6 60.7,89.3 49.0,77.6" fill="url(#ic_proactive_assistant_azure)"/>
      <polygon points="60.7,89.3 72.4,77.6 92.8,98.0 69.4,98.0" fill="url(#ic_proactive_assistant_navy)"/>
      <polygon points="60.7,89.3 72.4,77.6 77.6,82.8" fill="url(#ic_proactive_assistant_crease)"/>
      <line x1="32.6" y1="59.8" x2="69.4" y2="23.0" stroke="#FFFFFF" stroke-width="1.2" stroke-opacity="0.72" stroke-linecap="round"/>
      <line x1="50.4" y1="77.2" x2="69.4" y2="58.2" stroke="#FFFFFF" stroke-width="1.1" stroke-opacity="0.64" stroke-linecap="round"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_proactive_assistant_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_proactive_assistant_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_proactive_assistant_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_proactive_assistant_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_proactive_assistant_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_proactive_assistant_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 10. Play Console — Group: extras, Folder: Dev
   * ------------------------------------------------------------------------ */
  {
    id: "play_console",
    pkg: "com.google.android.apps.playconsole",
    name: "Play Console",
    group: "extras",
    folder: "Dev",
    tintHex: "#E2E8F0",
    tintName: "Transparent Crystal Azure",
    floorCaustic: "#0EA5E9",
    notes: "True transparent crystal-clear glass squircle (0.06-0.22 alpha, corner blooms 0.38/0.26, matching Play Store) suspending the vibrant cerulean-azure Play Console rounded triangle sliced by its luminous ice-cyan zig-zag analytics pulse ribbon.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_play_console_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_play_console_triClip">
      <path d="M 28 31 Q 28 21 36.8 26.0 L 89.2 55.0 Q 98 60 89.2 65.0 L 36.8 94.0 Q 28 99 28 89 Z"/>
    </clipPath>
    <radialGradient id="ic_play_console_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0EA5E9" stop-opacity="0.56"/>
      <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#0EA5E9" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_play_console_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_play_console_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_play_console_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#38BDF8" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_play_console_blue" x1="12%" y1="8%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#0094FF"/>
      <stop offset="52%" stop-color="#0076FF"/>
      <stop offset="100%" stop-color="#0052D4"/>
    </linearGradient>
    <linearGradient id="ic_play_console_wave" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stop-color="#D8FDFF"/>
      <stop offset="55%" stop-color="#B8F7FF"/>
      <stop offset="100%" stop-color="#90EFFF"/>
    </linearGradient>
    <linearGradient id="ic_play_console_triSheen" x1="14%" y1="8%" x2="72%" y2="70%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.38"/>
      <stop offset="46%" stop-color="#FFFFFF" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_play_console_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_play_console_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_play_console_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_play_console_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_play_console_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_play_console_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_play_console_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_play_console_contact)"/>
  <g clip-path="url(#ic_play_console_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_play_console_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_play_console_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_play_console_gshadow)" opacity="0.34">
      <path d="M 28 31 Q 28 21 36.8 26.0 L 89.2 55.0 Q 98 60 89.2 65.0 L 36.8 94.0 Q 28 99 28 89 Z" fill="#0C4A6E"/>
    </g>
    <g clip-path="url(#ic_play_console_triClip)">
      <rect x="24" y="20" width="76" height="80" fill="url(#ic_play_console_blue)"/>
      <polyline points="22,60.5 43.2,52.8 53.0,67.5 84.0,45.5" fill="none" stroke="#003DA5" stroke-width="10.2" stroke-linejoin="round" stroke-opacity="0.18" transform="translate(0,1.6)"/>
      <polyline points="22,60.5 43.2,52.8 53.0,67.5 84.0,45.5" fill="none" stroke="url(#ic_play_console_wave)" stroke-width="10.2" stroke-linejoin="round"/>
      <path d="M 28 31 Q 28 21 36.8 26.0 L 89.2 55.0 Q 98 60 89.2 65.0 L 36.8 94.0 Q 28 99 28 89 Z" fill="url(#ic_play_console_triSheen)"/>
    </g>
    <path d="M 28 31 Q 28 21 36.8 26.0 L 89.2 55.0 Q 98 60 89.2 65.0 L 36.8 94.0 Q 28 99 28 89 Z" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-opacity="0.72"/>
    <path d="M 31.2 49 L 31.2 31.8 Q 31.2 27.6 35.0 29.8 L 51.0 38.6" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.76"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_play_console_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_play_console_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_play_console_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_play_console_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_play_console_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_play_console_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 11. NotebookLM — Group: extras, Folder: Dev
   * ------------------------------------------------------------------------ */
  {
    id: "notebooklm",
    pkg: "com.google.android.apps.labs.language.tailwind",
    name: "NotebookLM",
    group: "extras",
    folder: "Dev",
    tintHex: "#E2E8F0",
    tintName: "Transparent Crystal Arches",
    floorCaustic: "#60A5FA",
    notes: "True transparent crystal-clear glass squircle (0.06-0.22 alpha, corner blooms 0.38/0.26) encasing NotebookLM's iconic three nested arches springing from a shared left base in electric cobalt, sky azure, and lavender-to-cyan gradient glass.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_notebooklm_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_notebooklm_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.52"/>
      <stop offset="55%" stop-color="#A78BFA" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#60A5FA" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_notebooklm_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_notebooklm_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_notebooklm_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#93C5FD" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_notebooklm_arch1" x1="0%" y1="20%" x2="100%" y2="85%">
      <stop offset="0%" stop-color="#2563EB"/>
      <stop offset="55%" stop-color="#2F80FF"/>
      <stop offset="100%" stop-color="#1E6EFF"/>
    </linearGradient>
    <linearGradient id="ic_notebooklm_arch2" x1="0%" y1="30%" x2="100%" y2="85%">
      <stop offset="0%" stop-color="#4FA3FF"/>
      <stop offset="55%" stop-color="#3B93FF"/>
      <stop offset="100%" stop-color="#2B7FFF"/>
    </linearGradient>
    <linearGradient id="ic_notebooklm_arch3" x1="0%" y1="85%" x2="100%" y2="25%">
      <stop offset="0%" stop-color="#A8A1FF"/>
      <stop offset="48%" stop-color="#90B0FF"/>
      <stop offset="100%" stop-color="#67C3FF"/>
    </linearGradient>
    <linearGradient id="ic_notebooklm_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_notebooklm_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_notebooklm_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_notebooklm_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_notebooklm_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_notebooklm_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_notebooklm_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_notebooklm_contact)"/>
  <g clip-path="url(#ic_notebooklm_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_notebooklm_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_notebooklm_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_notebooklm_gshadow)" opacity="0.30" fill="none" stroke="#1E3A8A" stroke-width="9.2" stroke-linecap="round">
      <path d="M 24.0 82.0 C 24.0 21.0 96.0 21.0 96.0 82.0"/>
      <path d="M 24.0 82.0 C 24.0 37.5 79.0 37.5 79.0 82.0"/>
      <path d="M 24.0 82.0 C 24.0 54.0 62.0 54.0 62.0 82.0"/>
    </g>
    <g fill="none" stroke-linecap="round">
      <path d="M 24.0 82.0 C 24.0 21.0 96.0 21.0 96.0 82.0" stroke="url(#ic_notebooklm_arch1)" stroke-width="9.2"/>
      <path d="M 38.0 43.2 C 52.0 30.8 75.5 32.5 87.5 52.0" stroke="#FFFFFF" stroke-width="1.2" stroke-opacity="0.46"/>
      <path d="M 24.0 82.0 C 24.0 37.5 79.0 37.5 79.0 82.0" stroke="url(#ic_notebooklm_arch2)" stroke-width="9.2"/>
      <path d="M 35.5 54.8 C 46.5 44.5 64.5 46.0 73.2 61.5" stroke="#FFFFFF" stroke-width="1.2" stroke-opacity="0.50"/>
      <path d="M 24.0 82.0 C 24.0 54.0 62.0 54.0 62.0 82.0" stroke="url(#ic_notebooklm_arch3)" stroke-width="9.2"/>
      <path d="M 31.0 67.5 C 37.2 58.2 50.8 58.0 57.5 68.5" stroke="#FFFFFF" stroke-width="1.2" stroke-opacity="0.58"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_notebooklm_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_notebooklm_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_notebooklm_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_notebooklm_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_notebooklm_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_notebooklm_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 12. Lightroom — Group: photo, Folder: Shoot & Beautify
   * ------------------------------------------------------------------------ */
  {
    id: "lightroom",
    pkg: "com.adobe.lrmobile",
    name: "Lightroom",
    group: "photo",
    folder: "Shoot & Beautify",
    tintHex: "#001E36",
    tintName: "Midnight Navy Electric-Cyan",
    causticHex: "#31A8FF",
    floorCaustic: "#31A8FF",
    notes: "Full-bleed Adobe deep midnight-navy thick-glass squircle (#001E36 → #001222) with luminous electric-cyan (#31A8FF) inset bevel glow and sculpted pure-vector geometric Lr monogram faithful to com.adobe.lrmobile.png.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_lightroom_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_lightroom_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#31A8FF" stop-opacity="0.62"/>
      <stop offset="52%" stop-color="#0284C7" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#31A8FF" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_lightroom_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#000814" stop-opacity="0.48"/>
      <stop offset="70%" stop-color="#000814" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#000814" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_lightroom_body" x1="10%" y1="6%" x2="90%" y2="94%">
      <stop offset="0%" stop-color="#00294A" stop-opacity="0.97"/>
      <stop offset="48%" stop-color="#001E36" stop-opacity="0.98"/>
      <stop offset="100%" stop-color="#00101E" stop-opacity="0.99"/>
    </linearGradient>
    <radialGradient id="ic_lightroom_ambient" cx="46%" cy="46%" r="56%">
      <stop offset="0%" stop-color="#31A8FF" stop-opacity="0.24"/>
      <stop offset="54%" stop-color="#0C4A6E" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#00101E" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_lightroom_glyph" x1="16%" y1="8%" x2="84%" y2="94%">
      <stop offset="0%" stop-color="#60C5FF"/>
      <stop offset="38%" stop-color="#31A8FF"/>
      <stop offset="100%" stop-color="#1484E6"/>
    </linearGradient>
    <linearGradient id="ic_lightroom_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.50"/>
      <stop offset="48%" stop-color="#31A8FF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_lightroom_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#000C18" stop-opacity="0.90"/>
      <stop offset="34%" stop-color="#0C4A6E" stop-opacity="0.68"/>
      <stop offset="72%" stop-color="#31A8FF" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#BAE6FD" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_lightroom_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#E0F2FE" stop-opacity="0.90"/>
      <stop offset="30%" stop-color="#31A8FF" stop-opacity="0.52"/>
      <stop offset="68%" stop-color="#0284C7" stop-opacity="0.44"/>
      <stop offset="100%" stop-color="#BAE6FD" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_lightroom_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#000A14" stop-opacity="0.48"/>
      <stop offset="50%" stop-color="#31A8FF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#BAE6FD" stop-opacity="0.56"/>
    </linearGradient>
    <filter id="ic_lightroom_gshadow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="2.8"/>
    </filter>
    <filter id="ic_lightroom_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_lightroom_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_lightroom_contact)"/>
  <g clip-path="url(#ic_lightroom_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_lightroom_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_lightroom_ambient)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#31A8FF" stroke-opacity="0.22" stroke-width="4.4"/>
    <g transform="translate(0,1.4)" filter="url(#ic_lightroom_gshadow)" opacity="0.34" fill="#31A8FF">
      <path d="M 28.5 34.0 L 42.2 34.0 L 42.2 72.2 L 64.6 72.2 L 64.6 84.5 L 28.5 84.5 Z"/>
      <path d="M 70.2 84.5 L 70.2 47.6 C 75.8 44.4 83.2 43.2 91.6 44.4 L 91.6 55.6 C 87.2 54.8 83.8 55.6 82.8 57.6 L 82.8 84.5 Z"/>
    </g>
    <g transform="translate(2.0,3.6)" filter="url(#ic_lightroom_gshadow)" opacity="0.54" fill="#00060D">
      <path d="M 28.5 34.0 L 42.2 34.0 L 42.2 72.2 L 64.6 72.2 L 64.6 84.5 L 28.5 84.5 Z"/>
      <path d="M 70.2 84.5 L 70.2 47.6 C 75.8 44.4 83.2 43.2 91.6 44.4 L 91.6 55.6 C 87.2 54.8 83.8 55.6 82.8 57.6 L 82.8 84.5 Z"/>
    </g>
    <g fill="url(#ic_lightroom_glyph)" stroke="#93D5FF" stroke-width="0.9" stroke-opacity="0.72" stroke-linejoin="round">
      <path d="M 28.5 34.0 L 42.2 34.0 L 42.2 72.2 L 64.6 72.2 L 64.6 84.5 L 28.5 84.5 Z"/>
      <path d="M 70.2 84.5 L 70.2 47.6 C 75.8 44.4 83.2 43.2 91.6 44.4 L 91.6 55.6 C 87.2 54.8 83.8 55.6 82.8 57.6 L 82.8 84.5 Z"/>
    </g>
    <g fill="none" stroke="#E0F2FE" stroke-width="1.3" stroke-linecap="round" opacity="0.72">
      <path d="M 30.0 54.0 L 30.0 35.5 L 40.8 35.5"/>
      <path d="M 71.8 48.8 C 76.8 45.8 83.2 44.8 90.0 45.6"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_lightroom_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#BAE6FD" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_lightroom_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#7DD3FC" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_lightroom_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_lightroom_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_lightroom_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_lightroom_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 13. Porter — Group: delivery, Folder: null
   * ------------------------------------------------------------------------ */
  {
    id: "porter",
    pkg: "com.theporter.android.customerapp",
    name: "Porter",
    group: "delivery",
    folder: null,
    tintHex: "#0047FF",
    tintName: "Cobalt Royal-Blue Glass",
    causticHex: "#0051FF",
    floorCaustic: "#0051FF",
    notes: "Full-bleed vibrant Porter royal-cobalt thick-glass squircle (#0A5BFF → #0028A8) featuring hand-crafted pure-vector PORTER geometric wordmark and punched location-pin superscript faithful to com.theporter.android.customerapp.png.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_porter_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_porter_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0051FF" stop-opacity="0.64"/>
      <stop offset="52%" stop-color="#2563EB" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#0051FF" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_porter_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#001144" stop-opacity="0.44"/>
      <stop offset="70%" stop-color="#001144" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#001144" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_porter_body" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#1A6BFF" stop-opacity="0.97"/>
      <stop offset="46%" stop-color="#0044F0" stop-opacity="0.98"/>
      <stop offset="100%" stop-color="#0026A3" stop-opacity="0.99"/>
    </linearGradient>
    <radialGradient id="ic_porter_ambient" cx="38%" cy="32%" r="64%">
      <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.34"/>
      <stop offset="56%" stop-color="#0047FF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#001A70" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_porter_glyph" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="68%" stop-color="#F1F5FF"/>
      <stop offset="100%" stop-color="#D8E6FF"/>
    </linearGradient>
    <linearGradient id="ic_porter_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#93C5FD" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_porter_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#001452" stop-opacity="0.86"/>
      <stop offset="34%" stop-color="#1D4ED8" stop-opacity="0.62"/>
      <stop offset="72%" stop-color="#93C5FD" stop-opacity="0.76"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_porter_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="30%" stop-color="#BFDBFE" stop-opacity="0.52"/>
      <stop offset="68%" stop-color="#60A5FA" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_porter_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#001860" stop-opacity="0.40"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#DBEAFE" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_porter_gshadow" x="-20%" y="-25%" width="140%" height="150%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
    <filter id="ic_porter_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_porter_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_porter_contact)"/>
  <g clip-path="url(#ic_porter_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_porter_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_porter_ambient)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#93C5FD" stroke-opacity="0.18" stroke-width="4.4"/>
    <g transform="translate(1.4,2.8)" filter="url(#ic_porter_gshadow)" opacity="0.44" fill="#00145C" fill-rule="evenodd">
      <path d="M 19.0 53.2 L 24.4 53.2 A 4.3 4.3 0 0 1 24.4 61.8 L 21.5 61.8 L 21.5 66.8 L 19.0 66.8 Z M 21.5 55.5 L 24.3 55.5 A 2.0 2.0 0 0 1 24.3 59.5 L 21.5 59.5 Z"/>
      <path d="M 37.8 53.2 A 6.8 6.8 0 1 0 37.8 66.8 A 6.8 6.8 0 1 0 37.8 53.2 Z M 37.8 55.7 A 4.3 4.3 0 1 1 37.8 64.3 A 4.3 4.3 0 1 1 37.8 55.7 Z"/>
      <path d="M 47.0 53.2 L 52.4 53.2 A 4.3 4.3 0 0 1 53.3 61.7 L 57.1 66.8 L 54.0 66.8 L 50.4 61.8 L 49.5 61.8 L 49.5 66.8 L 47.0 66.8 Z M 49.5 55.5 L 52.3 55.5 A 2.0 2.0 0 0 1 52.3 59.5 L 49.5 59.5 Z"/>
      <path d="M 58.8 53.2 L 69.2 53.2 L 69.2 55.6 L 65.25 55.6 L 65.25 66.8 L 62.75 66.8 L 62.75 55.6 L 58.8 55.6 Z"/>
      <path d="M 71.2 53.2 L 80.0 53.2 L 80.0 55.6 L 73.7 55.6 L 73.7 58.8 L 78.8 58.8 L 78.8 61.1 L 73.7 61.1 L 73.7 64.4 L 80.0 64.4 L 80.0 66.8 L 71.2 66.8 Z"/>
      <path d="M 82.4 53.2 L 87.8 53.2 A 4.3 4.3 0 0 1 88.7 61.7 L 92.5 66.8 L 89.4 66.8 L 85.8 61.8 L 84.9 61.8 L 84.9 66.8 L 82.4 66.8 Z M 84.9 55.5 L 87.7 55.5 A 2.0 2.0 0 0 1 87.7 59.5 L 84.9 59.5 Z"/>
      <path d="M 97.6 52.0 C 95.67 52.0 94.1 53.57 94.1 55.5 C 94.1 57.95 97.6 61.4 97.6 61.4 C 97.6 61.4 101.1 57.95 101.1 55.5 C 101.1 53.57 99.53 52.0 97.6 52.0 Z M 97.6 57.1 A 1.6 1.6 0 1 1 97.6 53.9 A 1.6 1.6 0 1 1 97.6 57.1 Z"/>
    </g>
    <g fill="url(#ic_porter_glyph)" fill-rule="evenodd" stroke="#FFFFFF" stroke-width="0.28" stroke-opacity="0.72" stroke-linejoin="round">
      <path d="M 19.0 53.2 L 24.4 53.2 A 4.3 4.3 0 0 1 24.4 61.8 L 21.5 61.8 L 21.5 66.8 L 19.0 66.8 Z M 21.5 55.5 L 24.3 55.5 A 2.0 2.0 0 0 1 24.3 59.5 L 21.5 59.5 Z"/>
      <path d="M 37.8 53.2 A 6.8 6.8 0 1 0 37.8 66.8 A 6.8 6.8 0 1 0 37.8 53.2 Z M 37.8 55.7 A 4.3 4.3 0 1 1 37.8 64.3 A 4.3 4.3 0 1 1 37.8 55.7 Z"/>
      <path d="M 47.0 53.2 L 52.4 53.2 A 4.3 4.3 0 0 1 53.3 61.7 L 57.1 66.8 L 54.0 66.8 L 50.4 61.8 L 49.5 61.8 L 49.5 66.8 L 47.0 66.8 Z M 49.5 55.5 L 52.3 55.5 A 2.0 2.0 0 0 1 52.3 59.5 L 49.5 59.5 Z"/>
      <path d="M 58.8 53.2 L 69.2 53.2 L 69.2 55.6 L 65.25 55.6 L 65.25 66.8 L 62.75 66.8 L 62.75 55.6 L 58.8 55.6 Z"/>
      <path d="M 71.2 53.2 L 80.0 53.2 L 80.0 55.6 L 73.7 55.6 L 73.7 58.8 L 78.8 58.8 L 78.8 61.1 L 73.7 61.1 L 73.7 64.4 L 80.0 64.4 L 80.0 66.8 L 71.2 66.8 Z"/>
      <path d="M 82.4 53.2 L 87.8 53.2 A 4.3 4.3 0 0 1 88.7 61.7 L 92.5 66.8 L 89.4 66.8 L 85.8 61.8 L 84.9 61.8 L 84.9 66.8 L 82.4 66.8 Z M 84.9 55.5 L 87.7 55.5 A 2.0 2.0 0 0 1 87.7 59.5 L 84.9 59.5 Z"/>
      <path d="M 97.6 52.0 C 95.67 52.0 94.1 53.57 94.1 55.5 C 94.1 57.95 97.6 61.4 97.6 61.4 C 97.6 61.4 101.1 57.95 101.1 55.5 C 101.1 53.57 99.53 52.0 97.6 52.0 Z M 97.6 57.1 A 1.6 1.6 0 1 1 97.6 53.9 A 1.6 1.6 0 1 1 97.6 57.1 Z"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_porter_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_porter_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#93C5FD" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_porter_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_porter_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_porter_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_porter_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 14. Delhivery — Group: delivery, Folder: null
   * ------------------------------------------------------------------------ */
  {
    id: "delhivery",
    pkg: "com.delhiveryConsigneeApp",
    name: "Delhivery",
    group: "delivery",
    folder: null,
    tintHex: "#15161B",
    tintName: "Obsidian Crimson-Square",
    causticHex: "#E11D48",
    floorCaustic: "#E11D48",
    notes: "Full-bleed smoked charcoal-obsidian thick-glass squircle (#26282F → #090A0D) with subtle crimson-red internal bloom, faithfully crafting the angular geometric DELHIVERY wordmark (including stylized r-glyph and dual signature crimson-red corner squares) in pure vector.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_delhivery_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_delhivery_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E11D48" stop-opacity="0.58"/>
      <stop offset="52%" stop-color="#FB7185" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#E11D48" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_delhivery_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.50"/>
      <stop offset="70%" stop-color="#020617" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_delhivery_body" x1="10%" y1="6%" x2="90%" y2="94%">
      <stop offset="0%" stop-color="#282A32" stop-opacity="0.97"/>
      <stop offset="48%" stop-color="#15161B" stop-opacity="0.98"/>
      <stop offset="100%" stop-color="#090A0D" stop-opacity="0.99"/>
    </linearGradient>
    <radialGradient id="ic_delhivery_bloomL" cx="22%" cy="66%" r="44%">
      <stop offset="0%" stop-color="#F43F5E" stop-opacity="0.22"/>
      <stop offset="60%" stop-color="#881337" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#090A0D" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_delhivery_bloomR" cx="84%" cy="46%" r="42%">
      <stop offset="0%" stop-color="#F43F5E" stop-opacity="0.20"/>
      <stop offset="60%" stop-color="#881337" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#090A0D" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_delhivery_glyph" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="62%" stop-color="#E5E7EB"/>
      <stop offset="100%" stop-color="#CBD5E1"/>
    </linearGradient>
    <linearGradient id="ic_delhivery_red" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FF385C"/>
      <stop offset="56%" stop-color="#EE1D3F"/>
      <stop offset="100%" stop-color="#C8102E"/>
    </linearGradient>
    <linearGradient id="ic_delhivery_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.48"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_delhivery_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.90"/>
      <stop offset="34%" stop-color="#3F3F46" stop-opacity="0.64"/>
      <stop offset="72%" stop-color="#FB7185" stop-opacity="0.64"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_delhivery_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.88"/>
      <stop offset="30%" stop-color="#CBD5E1" stop-opacity="0.42"/>
      <stop offset="68%" stop-color="#F43F5E" stop-opacity="0.40"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_delhivery_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.48"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FECDD3" stop-opacity="0.50"/>
    </linearGradient>
    <filter id="ic_delhivery_gshadow" x="-20%" y="-25%" width="140%" height="150%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
    <filter id="ic_delhivery_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_delhivery_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_delhivery_contact)"/>
  <g clip-path="url(#ic_delhivery_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_delhivery_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_delhivery_bloomL)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_delhivery_bloomR)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#020617" stroke-opacity="0.42" stroke-width="4.4"/>
    <g transform="translate(1.4,2.8)" filter="url(#ic_delhivery_gshadow)" opacity="0.56" fill="#000000" fill-rule="evenodd">
      <path d="M 19.4 64.4 L 19.4 52.8 L 25.8 52.8 L 27.8 55.0 L 27.8 65.0 L 25.8 67.2 L 22.2 67.2 L 22.2 64.4 Z M 22.2 55.6 L 22.2 64.4 L 24.4 64.4 L 25.0 63.8 L 25.0 56.2 L 24.4 55.6 Z"/>
      <path d="M 29.8 52.8 L 37.2 52.8 L 37.2 55.5 L 32.6 55.5 L 32.6 58.6 L 36.4 58.6 L 36.4 61.2 L 32.6 61.2 L 32.6 64.5 L 37.2 64.5 L 37.2 67.2 L 29.8 67.2 Z"/>
      <path d="M 39.2 52.8 L 42.0 52.8 L 42.0 64.4 L 45.8 64.4 L 45.8 67.2 L 39.2 67.2 Z"/>
      <path d="M 47.8 52.8 L 50.6 52.8 L 50.6 58.6 L 53.4 58.6 L 53.4 52.8 L 56.2 52.8 L 56.2 67.2 L 53.4 67.2 L 53.4 61.3 L 50.6 61.3 L 50.6 67.2 L 47.8 67.2 Z"/>
      <rect x="58.2" y="52.8" width="2.8" height="14.4"/>
      <path d="M 63.0 52.8 L 65.8 52.8 L 65.8 61.2 L 67.3 64.2 L 68.8 61.2 L 68.8 52.8 L 71.6 52.8 L 71.6 61.8 L 68.8 67.2 L 65.8 67.2 L 63.0 61.8 Z"/>
      <path d="M 73.6 52.8 L 81.0 52.8 L 81.0 55.5 L 76.4 55.5 L 76.4 58.6 L 80.2 58.6 L 80.2 61.2 L 76.4 61.2 L 76.4 64.5 L 81.0 64.5 L 81.0 67.2 L 73.6 67.2 Z"/>
      <path d="M 83.0 52.8 L 90.0 52.8 L 90.0 55.6 L 85.8 55.6 L 85.8 67.2 L 83.0 67.2 Z"/>
      <path d="M 91.8 52.8 L 94.6 52.8 L 94.6 58.4 L 96.2 60.4 L 97.8 58.4 L 97.8 55.6 L 100.6 55.6 L 100.6 59.3 L 97.6 62.5 L 97.6 67.2 L 94.8 67.2 L 94.8 62.5 L 91.8 59.3 Z"/>
      <rect x="19.4" y="64.4" width="2.8" height="2.8"/>
      <rect x="97.8" y="52.8" width="2.8" height="2.8"/>
    </g>
    <g fill="url(#ic_delhivery_glyph)" fill-rule="evenodd">
      <path d="M 19.4 64.4 L 19.4 52.8 L 25.8 52.8 L 27.8 55.0 L 27.8 65.0 L 25.8 67.2 L 22.2 67.2 L 22.2 64.4 Z M 22.2 55.6 L 22.2 64.4 L 24.4 64.4 L 25.0 63.8 L 25.0 56.2 L 24.4 55.6 Z"/>
      <path d="M 29.8 52.8 L 37.2 52.8 L 37.2 55.5 L 32.6 55.5 L 32.6 58.6 L 36.4 58.6 L 36.4 61.2 L 32.6 61.2 L 32.6 64.5 L 37.2 64.5 L 37.2 67.2 L 29.8 67.2 Z"/>
      <path d="M 39.2 52.8 L 42.0 52.8 L 42.0 64.4 L 45.8 64.4 L 45.8 67.2 L 39.2 67.2 Z"/>
      <path d="M 47.8 52.8 L 50.6 52.8 L 50.6 58.6 L 53.4 58.6 L 53.4 52.8 L 56.2 52.8 L 56.2 67.2 L 53.4 67.2 L 53.4 61.3 L 50.6 61.3 L 50.6 67.2 L 47.8 67.2 Z"/>
      <rect x="58.2" y="52.8" width="2.8" height="14.4"/>
      <path d="M 63.0 52.8 L 65.8 52.8 L 65.8 61.2 L 67.3 64.2 L 68.8 61.2 L 68.8 52.8 L 71.6 52.8 L 71.6 61.8 L 68.8 67.2 L 65.8 67.2 L 63.0 61.8 Z"/>
      <path d="M 73.6 52.8 L 81.0 52.8 L 81.0 55.5 L 76.4 55.5 L 76.4 58.6 L 80.2 58.6 L 80.2 61.2 L 76.4 61.2 L 76.4 64.5 L 81.0 64.5 L 81.0 67.2 L 73.6 67.2 Z"/>
      <path d="M 83.0 52.8 L 90.0 52.8 L 90.0 55.6 L 85.8 55.6 L 85.8 67.2 L 83.0 67.2 Z"/>
      <path d="M 91.8 52.8 L 94.6 52.8 L 94.6 58.4 L 96.2 60.4 L 97.8 58.4 L 97.8 55.6 L 100.6 55.6 L 100.6 59.3 L 97.6 62.5 L 97.6 67.2 L 94.8 67.2 L 94.8 62.5 L 91.8 59.3 Z"/>
    </g>
    <g fill="#FF2442" opacity="0.34" filter="url(#ic_delhivery_gshadow)">
      <rect x="19.0" y="64.0" width="3.6" height="3.6"/>
      <rect x="97.4" y="52.4" width="3.6" height="3.6"/>
    </g>
    <g fill="url(#ic_delhivery_red)">
      <rect x="19.4" y="64.4" width="2.8" height="2.8"/>
      <rect x="97.8" y="52.8" width="2.8" height="2.8"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_delhivery_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_delhivery_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FDA4AF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_delhivery_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_delhivery_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_delhivery_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_delhivery_outerRim)" stroke-width="1.7"/>
</svg>`
  }
];
