/* ============================================================================
 * Obsidian Launcher — Theme #1: Encased Thick Glass
 * Page 2 — Personal Vault Icon Pack (13 Hand-Crafted Physical Optical Glass SVGs)
 *
 * Schema per entry:
 *   { id, pkg, name, group, folder, tintHex, tintName, floorCaustic, causticHex, notes, svg }
 *
 * Group: "vault" (13)
 * Folders: "Medical" (4), "Fitness" (3), "Gov & ID" (3), "Bills" (3)
 * All SVG <defs> IDs are uniquely prefixed with ic_<id>_.
 * Uniform 104x104 squircle (x=8, y=8, rx=26) in viewBox="0 0 120 120".
 * 3-stroke unclipped double-bevel rims (3.0 / 1.05 / 1.7).
 * Feathered Gaussian-blurred corner bevel blooms (specblur stdDeviation=2.0).
 * Zero <text>, zero <image>, zero external URLs, zero data URIs.
 * ============================================================================ */

window.THICK_GLASS_P2_VAULT = [
  /* --------------------------------------------------------------------------
   * 1. Apollo 24|7 — Group: vault, Folder: Medical
   * ------------------------------------------------------------------------ */
  {
    id: "apollo_247",
    pkg: "com.apollo.patientapp",
    name: "Apollo 24|7",
    group: "vault",
    folder: "Medical",
    tintHex: "#00A89D",
    tintName: "Apollo Teal-Emerald",
    floorCaustic: "#00B5A8",
    causticHex: "#00B5A8",
    notes: "Authentic Apollo teal-emerald thick molded crystal block suspending a sculpted porcelain-white pure-vector 'Apollo' wordmark above a raised rounded speech bubble with recessed teal '24|7' vector digits and divider bar.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_apollo_247_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_apollo_247_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#00B5A8" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#2DD4BF" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#00B5A8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_apollo_247_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#042F2E" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#042F2E" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#042F2E" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_apollo_247_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#00897F" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#00A89D" stop-opacity="0.86"/>
      <stop offset="74%" stop-color="#00B5A8" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#009288" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_apollo_247_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#99F6E4" stop-opacity="0.58"/>
      <stop offset="48%" stop-color="#2DD4BF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#115E59" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_apollo_247_rear" x1="15%" y1="15%" x2="85%" y2="85%">
      <stop offset="0%" stop-color="#CCFBF1" stop-opacity="0.22"/>
      <stop offset="55%" stop-color="#99F6E4" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#0F766E" stop-opacity="0.16"/>
    </linearGradient>
    <linearGradient id="ic_apollo_247_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#F0FDFA"/>
      <stop offset="100%" stop-color="#CCFBF1"/>
    </linearGradient>
    <linearGradient id="ic_apollo_247_cut" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#009B90"/>
      <stop offset="100%" stop-color="#007A72"/>
    </linearGradient>
    <linearGradient id="ic_apollo_247_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_apollo_247_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#134E4A" stop-opacity="0.74"/>
      <stop offset="34%" stop-color="#0D9488" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#5EEAD4" stop-opacity="0.70"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_apollo_247_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#99F6E4" stop-opacity="0.56"/>
      <stop offset="66%" stop-color="#2DD4BF" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_apollo_247_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#115E59" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_apollo_247_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_apollo_247_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_apollo_247_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_apollo_247_contact)"/>
  <g clip-path="url(#ic_apollo_247_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_apollo_247_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_apollo_247_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="url(#ic_apollo_247_rear)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0F766E" stroke-opacity="0.28" stroke-width="5"/>
    <!-- Internal shadow for Apollo wordmark + 24|7 bubble -->
    <g transform="translate(2.4,3.8)" filter="url(#ic_apollo_247_gshadow)" opacity="0.38">
      <path d="M27.4 31 L31.2 31 L37.8 49.4 L33.8 49.4 L32.3 45.2 L26.1 45.2 L24.6 49.4 L20.8 49.4 Z M27.2 42.1 L31.2 42.1 L29.2 35.6 Z" fill="#042F2E" fill-rule="evenodd"/>
      <path d="M40.0 36.2 L43.2 36.2 L43.2 37.9 C44.2 36.6 45.6 35.8 47.4 35.8 C51.0 35.8 53.5 38.7 53.5 42.8 C53.5 46.9 51.0 49.8 47.4 49.8 C45.6 49.8 44.3 49.0 43.4 47.8 L43.4 55.2 L40.0 55.2 Z M46.7 38.8 C44.6 38.8 43.2 40.5 43.2 42.8 C43.2 45.2 44.6 46.8 46.7 46.8 C48.8 46.8 50.1 45.1 50.1 42.8 C50.1 40.5 48.8 38.8 46.7 38.8 Z" fill="#042F2E" fill-rule="evenodd"/>
      <path d="M62.4 35.8 C66.5 35.8 69.3 38.6 69.3 42.8 C69.3 47.0 66.5 49.8 62.4 49.8 C58.3 49.8 55.5 47.0 55.5 42.8 C55.5 38.6 58.3 35.8 62.4 35.8 Z M62.4 38.8 C60.2 38.8 58.9 40.4 58.9 42.8 C58.9 45.2 60.2 46.8 62.4 46.8 C64.6 46.8 65.9 45.2 65.9 42.8 C65.9 40.4 64.6 38.8 62.4 38.8 Z" fill="#042F2E" fill-rule="evenodd"/>
      <rect x="72.0" y="30.6" width="3.4" height="18.8" rx="0.8" fill="#042F2E"/>
      <rect x="78.2" y="30.6" width="3.4" height="18.8" rx="0.8" fill="#042F2E"/>
      <path d="M90.8 35.8 C94.9 35.8 97.7 38.6 97.7 42.8 C97.7 47.0 94.9 49.8 90.8 49.8 C86.7 49.8 83.9 47.0 83.9 42.8 C83.9 38.6 86.7 35.8 90.8 35.8 Z M90.8 38.8 C88.6 38.8 87.3 40.4 87.3 42.8 C87.3 45.2 88.6 46.8 90.8 46.8 C93.0 46.8 94.3 45.2 94.3 42.8 C94.3 40.4 93.0 38.8 90.8 38.8 Z" fill="#042F2E" fill-rule="evenodd"/>
      <path d="M55.2 52.8 L93.2 52.8 C97.4 52.8 100.8 56.2 100.8 60.4 L100.8 75.8 C100.8 80.0 97.4 83.4 93.2 83.4 L54.6 83.4 C53.4 83.4 50.6 85.4 47.6 87.4 L47.6 78.8 L47.6 60.4 C47.6 56.2 51.0 52.8 55.2 52.8 Z" fill="#042F2E"/>
    </g>
    <!-- Pure-vector porcelain-white 'Apollo' wordmark -->
    <g fill="url(#ic_apollo_247_glyph)">
      <path d="M27.4 31 L31.2 31 L37.8 49.4 L33.8 49.4 L32.3 45.2 L26.1 45.2 L24.6 49.4 L20.8 49.4 Z M27.2 42.1 L31.2 42.1 L29.2 35.6 Z" fill-rule="evenodd"/>
      <path d="M40.0 36.2 L43.2 36.2 L43.2 37.9 C44.2 36.6 45.6 35.8 47.4 35.8 C51.0 35.8 53.5 38.7 53.5 42.8 C53.5 46.9 51.0 49.8 47.4 49.8 C45.6 49.8 44.3 49.0 43.4 47.8 L43.4 55.2 L40.0 55.2 Z M46.7 38.8 C44.6 38.8 43.2 40.5 43.2 42.8 C43.2 45.2 44.6 46.8 46.7 46.8 C48.8 46.8 50.1 45.1 50.1 42.8 C50.1 40.5 48.8 38.8 46.7 38.8 Z" fill-rule="evenodd"/>
      <path d="M62.4 35.8 C66.5 35.8 69.3 38.6 69.3 42.8 C69.3 47.0 66.5 49.8 62.4 49.8 C58.3 49.8 55.5 47.0 55.5 42.8 C55.5 38.6 58.3 35.8 62.4 35.8 Z M62.4 38.8 C60.2 38.8 58.9 40.4 58.9 42.8 C58.9 45.2 60.2 46.8 62.4 46.8 C64.6 46.8 65.9 45.2 65.9 42.8 C65.9 40.4 64.6 38.8 62.4 38.8 Z" fill-rule="evenodd"/>
      <rect x="72.0" y="30.6" width="3.4" height="18.8" rx="0.8"/>
      <rect x="78.2" y="30.6" width="3.4" height="18.8" rx="0.8"/>
      <path d="M90.8 35.8 C94.9 35.8 97.7 38.6 97.7 42.8 C97.7 47.0 94.9 49.8 90.8 49.8 C86.7 49.8 83.9 47.0 83.9 42.8 C83.9 38.6 86.7 35.8 90.8 35.8 Z M90.8 38.8 C88.6 38.8 87.3 40.4 87.3 42.8 C87.3 45.2 88.6 46.8 90.8 46.8 C93.0 46.8 94.3 45.2 94.3 42.8 C94.3 40.4 93.0 38.8 90.8 38.8 Z" fill-rule="evenodd"/>
    </g>
    <!-- Porcelain-white rounded speech bubble -->
    <path d="M55.2 52.8 L93.2 52.8 C97.4 52.8 100.8 56.2 100.8 60.4 L100.8 75.8 C100.8 80.0 97.4 83.4 93.2 83.4 L54.6 83.4 C53.4 83.4 50.6 85.4 47.6 87.4 L47.6 78.8 L47.6 60.4 C47.6 56.2 51.0 52.8 55.2 52.8 Z" fill="url(#ic_apollo_247_glyph)" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.92"/>
    <path d="M56 54.4 L92 54.4" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.90"/>
    <!-- Recessed teal '24|7' pure-vector digits inside bubble -->
    <g fill="url(#ic_apollo_247_cut)">
      <!-- '2' -->
      <path d="M52.1 63.7 C52.4 60.4 55.0 58.6 58.4 58.6 C61.8 58.6 64.2 60.6 64.2 63.6 C64.2 66.2 62.6 68.1 59.4 70.6 L56.7 72.7 L64.4 72.7 L64.4 75.9 L51.8 75.9 L51.8 73.1 L57.4 68.3 C59.6 66.4 60.5 65.2 60.5 63.8 C60.5 62.4 59.6 61.6 58.2 61.6 C56.7 61.6 55.7 62.5 55.5 64.1 Z"/>
      <!-- '4' -->
      <path d="M74.4 58.9 L78.1 58.9 L78.1 69.6 L80.3 69.6 L80.3 72.6 L78.1 72.6 L78.1 75.9 L74.5 75.9 L74.5 72.6 L66.3 72.6 L66.3 69.8 Z M74.5 63.3 L69.7 69.6 L74.5 69.6 Z" fill-rule="evenodd"/>
      <!-- '|' divider bar -->
      <rect x="82.4" y="57.2" width="1.5" height="21.0" rx="0.75"/>
      <!-- '7' -->
      <path d="M86.2 58.9 L97.6 58.9 L97.6 61.7 L91.5 75.9 L87.7 75.9 L93.7 62.1 L86.2 62.1 Z"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_apollo_247_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_apollo_247_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_apollo_247_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_apollo_247_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_apollo_247_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_apollo_247_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 2. Practo — Group: vault, Folder: Medical
   * ------------------------------------------------------------------------ */
  {
    id: "practo",
    pkg: "com.practo.fabric",
    name: "Practo",
    group: "vault",
    folder: "Medical",
    tintHex: "#28328C",
    tintName: "Indigo-Navy Cyan",
    floorCaustic: "#14BEF0",
    causticHex: "#14BEF0",
    notes: "Deep Practo royal indigo-navy crystal cube suspending a bold geometric porcelain-white lowercase 'p' flanked symmetrically by twin glowing cyan-aqua spheres with specular dots and indigo-cyan floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_practo_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_practo_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#14BEF0" stop-opacity="0.54"/>
      <stop offset="52%" stop-color="#3B49B8" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#28328C" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_practo_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.38"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_practo_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#1D256E" stop-opacity="0.94"/>
      <stop offset="40%" stop-color="#28328C" stop-opacity="0.90"/>
      <stop offset="76%" stop-color="#323FA3" stop-opacity="0.90"/>
      <stop offset="100%" stop-color="#202875" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="ic_practo_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.34"/>
      <stop offset="48%" stop-color="#3B82F6" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#1E1B4B" stop-opacity="0.22"/>
    </radialGradient>
    <linearGradient id="ic_practo_glyph" x1="16%" y1="10%" x2="84%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="62%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#E0E7FF"/>
    </linearGradient>
    <radialGradient id="ic_practo_orb" cx="35%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#7CEBFF"/>
      <stop offset="45%" stop-color="#14BEF0"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </radialGradient>
    <linearGradient id="ic_practo_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.56"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_practo_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#1E1B4B" stop-opacity="0.78"/>
      <stop offset="34%" stop-color="#4338CA" stop-opacity="0.56"/>
      <stop offset="72%" stop-color="#7DD3FC" stop-opacity="0.70"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_practo_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="28%" stop-color="#A5B4FC" stop-opacity="0.52"/>
      <stop offset="66%" stop-color="#38BDF8" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_practo_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_practo_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_practo_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_practo_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_practo_contact)"/>
  <g clip-path="url(#ic_practo_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_practo_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_practo_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.06"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#1E1B4B" stroke-opacity="0.34" stroke-width="5"/>
    <!-- Internal shadows -->
    <g transform="translate(2.4,4.0)" filter="url(#ic_practo_gshadow)" opacity="0.46">
      <circle cx="26.5" cy="56.5" r="10.2" fill="#0B1033"/>
      <circle cx="93.5" cy="56.5" r="10.2" fill="#0B1033"/>
      <path d="M40.8 39.2 L50.8 39.2 L50.8 43.2 C53.8 39.8 58.0 37.8 63.0 37.8 C73.2 37.8 80.5 45.8 80.5 56.5 C80.5 67.2 73.2 75.2 63.0 75.2 C58.0 75.2 53.9 73.2 50.8 69.8 L50.8 88.2 L40.8 88.2 Z M61.0 46.8 C55.0 46.8 50.8 50.9 50.8 56.5 C50.8 62.1 55.0 66.2 61.0 66.2 C66.8 66.2 70.6 62.1 70.6 56.5 C70.6 50.9 66.8 46.8 61.0 46.8 Z" fill="#0B1033" fill-rule="evenodd"/>
    </g>
    <!-- Twin cyan-aqua orbs -->
    <circle cx="26.5" cy="56.5" r="10.2" fill="url(#ic_practo_orb)" stroke="#7CEBFF" stroke-width="0.9" stroke-opacity="0.72"/>
    <ellipse cx="23.4" cy="52.8" rx="3.2" ry="1.8" transform="rotate(-30 23.4 52.8)" fill="#FFFFFF" opacity="0.62"/>
    <circle cx="93.5" cy="56.5" r="10.2" fill="url(#ic_practo_orb)" stroke="#7CEBFF" stroke-width="0.9" stroke-opacity="0.72"/>
    <ellipse cx="90.4" cy="52.8" rx="3.2" ry="1.8" transform="rotate(-30 90.4 52.8)" fill="#FFFFFF" opacity="0.62"/>
    <!-- Sculpted porcelain-white geometric 'p' -->
    <path d="M40.8 39.2 L50.8 39.2 L50.8 43.2 C53.8 39.8 58.0 37.8 63.0 37.8 C73.2 37.8 80.5 45.8 80.5 56.5 C80.5 67.2 73.2 75.2 63.0 75.2 C58.0 75.2 53.9 73.2 50.8 69.8 L50.8 88.2 L40.8 88.2 Z M61.0 46.8 C55.0 46.8 50.8 50.9 50.8 56.5 C50.8 62.1 55.0 66.2 61.0 66.2 C66.8 66.2 70.6 62.1 70.6 56.5 C70.6 50.9 66.8 46.8 61.0 46.8 Z" fill="url(#ic_practo_glyph)" fill-rule="evenodd" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.90"/>
    <path d="M42.4 40.8 L49.2 40.8 M54 42.6 C58.6 39.8 64.8 39.2 70.0 41.6" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.88"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_practo_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_practo_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_practo_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_practo_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_practo_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_practo_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 3. MediBuddy — Group: vault, Folder: Medical
   * ------------------------------------------------------------------------ */
  {
    id: "medibuddy",
    pkg: "in.medibuddy",
    name: "MediBuddy",
    group: "vault",
    folder: "Medical",
    tintHex: "#E2E8F0",
    tintName: "Crystal Clear Red-Blue Weave",
    floorCaustic: "#0066CC",
    causticHex: "#0066CC",
    notes: "True transparent crystal-clear glass squircle (0.06–0.22 alpha, zero opaque white box) suspending the iconic MediBuddy 45-degree interwoven crimson-red and royal-blue double-loop ribbon knot with subtle over-under separation and pure-vector 'MediBuddy' wordmark below.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_medibuddy_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_medibuddy_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0066CC" stop-opacity="0.46"/>
      <stop offset="52%" stop-color="#E30613" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#0066CC" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_medibuddy_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_medibuddy_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_medibuddy_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#93C5FD" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_medibuddy_blue" x1="10%" y1="0%" x2="90%" y2="100%">
      <stop offset="0%" stop-color="#0EA5E9"/>
      <stop offset="45%" stop-color="#0066CC"/>
      <stop offset="100%" stop-color="#004C99"/>
    </linearGradient>
    <linearGradient id="ic_medibuddy_red" x1="0%" y1="10%" x2="100%" y2="90%">
      <stop offset="0%" stop-color="#FF2A36"/>
      <stop offset="50%" stop-color="#E30613"/>
      <stop offset="100%" stop-color="#B91C1C"/>
    </linearGradient>
    <linearGradient id="ic_medibuddy_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_medibuddy_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_medibuddy_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_medibuddy_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_medibuddy_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.2"/>
    </filter>
    <filter id="ic_medibuddy_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_medibuddy_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_medibuddy_contact)"/>
  <g clip-path="url(#ic_medibuddy_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_medibuddy_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_medibuddy_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <!-- Drop shadow under woven knot -->
    <g transform="translate(62 54.5) rotate(-45)" filter="url(#ic_medibuddy_gshadow)" opacity="0.26">
      <rect x="-29" y="-13.5" width="58" height="27" rx="13.5" fill="none" stroke="#0F172A" stroke-width="4"/>
      <rect x="-13.5" y="-29" width="27" height="58" rx="13.5" fill="none" stroke="#0F172A" stroke-width="4"/>
    </g>
    <!-- Interlocking woven MediBuddy heart-diamond ribbon knot -->
    <g transform="translate(60 51.5) rotate(-45)" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <!-- Subtle translucent glass backing fills inside the loops -->
      <path d="M-28 0 A6.6 6.6 0 0 1 -21.4 -6.6 L21.4 -6.6 A6.6 6.6 0 0 1 28 0 A6.6 6.6 0 0 1 21.4 6.6 L-21.4 6.6 A6.6 6.6 0 0 1 -28 0 Z" fill="#FFFFFF" fill-opacity="0.14"/>
      <!-- BLUE double-lobe arms (SW <-> NE axis = local X) -->
      <!-- Upper-right double lobe -->
      <path d="M5.2 -13.2 L19.8 -13.2 A6.6 6.6 0 0 1 26.4 -6.6 A6.6 6.6 0 0 1 21.8 -0.2 A6.6 6.6 0 0 1 26.4 6.6 A6.6 6.6 0 0 1 19.8 13.2 L5.2 13.2" stroke="url(#ic_medibuddy_blue)" stroke-width="3.9"/>
      <path d="M6.4 0 L19.6 0" stroke="url(#ic_medibuddy_blue)" stroke-width="3.6"/>
      <!-- Lower-left double lobe -->
      <path d="M-5.2 -13.2 L-19.8 -13.2 A6.6 6.6 0 0 0 -26.4 -6.6 A6.6 6.6 0 0 0 -21.8 -0.2 A6.6 6.6 0 0 0 -26.4 6.6 A6.6 6.6 0 0 0 -19.8 13.2 L-5.2 13.2" stroke="url(#ic_medibuddy_blue)" stroke-width="3.9"/>
      <path d="M-6.4 0 L-19.6 0" stroke="url(#ic_medibuddy_blue)" stroke-width="3.6"/>
      <!-- RED double-lobe arms (NW <-> SE axis = local Y) crossing smoothly through center -->
      <path d="M-13.2 -4.2 L-13.2 -19.8 A6.6 6.6 0 0 1 -6.6 -26.4 A6.6 6.6 0 0 1 -0.2 -21.8 A6.6 6.6 0 0 1 6.6 -26.4 A6.6 6.6 0 0 1 13.2 -19.8 L13.2 -4.2" stroke="url(#ic_medibuddy_red)" stroke-width="3.9"/>
      <path d="M-13.2 4.2 L-13.2 19.8 A6.6 6.6 0 0 0 -6.6 26.4 A6.6 6.6 0 0 0 -0.2 21.8 A6.6 6.6 0 0 0 6.6 26.4 A6.6 6.6 0 0 0 13.2 19.8 L13.2 4.2" stroke="url(#ic_medibuddy_red)" stroke-width="3.9"/>
      <!-- Continuous red center spine passing OVER the blue inner bars -->
      <line x1="0" y1="-21.4" x2="0" y2="21.4" stroke="url(#ic_medibuddy_red)" stroke-width="4.0"/>
      <!-- Tiny crisp specular rim glints along top edges -->
      <path d="M12 -13.2 L20 -13.2 A6.6 6.6 0 0 1 25.8 -9.2" stroke="#FFFFFF" stroke-width="0.9" opacity="0.68"/>
      <path d="M-13.2 -12 L-13.2 -19.8 A6.6 6.6 0 0 1 -9.2 -25.8" stroke="#FFFFFF" stroke-width="0.9" opacity="0.68"/>
    </g>
    <!-- Pure-vector 'MediBuddy' wordmark below (Medi=blue, Buddy=red) -->
    <g fill="url(#ic_medibuddy_blue)">
      <!-- M -->
      <path d="M21.0 95.8 L21.0 86.2 L23.0 86.2 L25.6 91.6 L28.2 86.2 L30.2 86.2 L30.2 95.8 L28.3 95.8 L28.3 89.6 L26.2 93.8 L25.0 93.8 L22.9 89.6 L22.9 95.8 Z"/>
      <!-- e -->
      <path d="M35.6 88.6 C37.8 88.6 39.2 90.1 39.2 92.4 L39.2 92.9 L33.8 92.9 C34.0 94.0 34.7 94.6 35.9 94.6 C36.8 94.6 37.5 94.3 38.0 93.7 L39.0 94.8 C38.2 95.6 37.2 96.0 35.8 96.0 C33.5 96.0 31.9 94.5 31.9 92.3 C31.9 90.1 33.4 88.6 35.6 88.6 Z M33.8 91.6 L37.4 91.6 C37.3 90.6 36.6 90.0 35.6 90.0 C34.6 90.0 34.0 90.6 33.8 91.6 Z" fill-rule="evenodd"/>
      <!-- d -->
      <path d="M46.2 85.4 L48.1 85.4 L48.1 95.8 L46.3 95.8 L46.3 94.7 C45.8 95.5 44.9 96.0 43.8 96.0 C41.9 96.0 40.5 94.5 40.5 92.3 C40.5 90.1 41.9 88.6 43.8 88.6 C44.9 88.6 45.7 89.0 46.2 89.8 Z M44.3 90.2 C43.1 90.2 42.4 91.0 42.4 92.3 C42.4 93.6 43.1 94.4 44.3 94.4 C45.5 94.4 46.2 93.6 46.2 92.3 C46.2 91.0 45.5 90.2 44.3 90.2 Z" fill-rule="evenodd"/>
      <!-- i -->
      <rect x="50.3" y="88.8" width="1.9" height="7.0" rx="0.4"/>
      <circle cx="51.25" cy="86.6" r="1.15"/>
    </g>
    <g fill="url(#ic_medibuddy_red)">
      <!-- B -->
      <path d="M54.6 86.2 L59.0 86.2 C61.0 86.2 62.2 87.2 62.2 88.7 C62.2 89.8 61.5 90.5 60.5 90.8 C61.8 91.1 62.6 92.0 62.6 93.2 C62.6 94.8 61.2 95.8 59.1 95.8 L54.6 95.8 Z M56.6 87.8 L56.6 90.1 L58.8 90.1 C59.8 90.1 60.3 89.7 60.3 88.9 C60.3 88.2 59.8 87.8 58.8 87.8 Z M56.6 91.6 L56.6 94.2 L59.0 94.2 C60.1 94.2 60.6 93.7 60.6 92.9 C60.6 92.1 60.0 91.6 59.0 91.6 Z" fill-rule="evenodd"/>
      <!-- u -->
      <path d="M64.2 88.8 L66.1 88.8 L66.1 92.8 C66.1 93.8 66.6 94.4 67.5 94.4 C68.5 94.4 69.1 93.7 69.1 92.6 L69.1 88.8 L71.0 88.8 L71.0 95.8 L69.2 95.8 L69.2 94.8 C68.6 95.6 67.8 96.0 66.8 96.0 C65.2 96.0 64.2 94.9 64.2 93.1 Z"/>
      <!-- d -->
      <path d="M78.2 85.4 L80.1 85.4 L80.1 95.8 L78.3 95.8 L78.3 94.7 C77.8 95.5 76.9 96.0 75.8 96.0 C73.9 96.0 72.5 94.5 72.5 92.3 C72.5 90.1 73.9 88.6 75.8 88.6 C76.9 88.6 77.7 89.0 78.2 89.8 Z M76.3 90.2 C75.1 90.2 74.4 91.0 74.4 92.3 C74.4 93.6 75.1 94.4 76.3 94.4 C77.5 94.4 78.2 93.6 78.2 92.3 C78.2 91.0 77.5 90.2 76.3 90.2 Z" fill-rule="evenodd"/>
      <!-- d -->
      <path d="M87.4 85.4 L89.3 85.4 L89.3 95.8 L87.5 95.8 L87.5 94.7 C87.0 95.5 86.1 96.0 85.0 96.0 C83.1 96.0 81.7 94.5 81.7 92.3 C81.7 90.1 83.1 88.6 85.0 88.6 C86.1 88.6 86.9 89.0 87.4 89.8 Z M85.5 90.2 C84.3 90.2 83.6 91.0 83.6 92.3 C83.6 93.6 84.3 94.4 85.5 94.4 C86.7 94.4 87.4 93.6 87.4 92.3 C87.4 91.0 86.7 90.2 85.5 90.2 Z" fill-rule="evenodd"/>
      <!-- y -->
      <path d="M90.5 88.8 L92.6 88.8 L94.6 93.6 L96.6 88.8 L98.6 88.8 L94.5 98.2 L92.5 98.2 L93.7 95.6 Z"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_medibuddy_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_medibuddy_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_medibuddy_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_medibuddy_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_medibuddy_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_medibuddy_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 4. Here (HDFC ERGO) — Group: vault, Folder: Medical
   * ------------------------------------------------------------------------ */
  {
    id: "here_hdfc_ergo",
    pkg: "com.hdfcergo.here",
    name: "Here",
    group: "vault",
    folder: "Medical",
    tintHex: "#E2E8F0",
    tintName: "Crystal Clear Crimson",
    floorCaustic: "#E31E24",
    causticHex: "#E31E24",
    notes: "True transparent crystal-clear glass squircle (0.06–0.22 alpha, zero opaque white box) suspending the authentic HDFC ERGO crimson-red pure-vector 'here.' wordmark with its continuous horizontal bar bridging e-r-e, crisp cutout square notch inside 'h', and trailing square red dot.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_here_hdfc_ergo_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_here_hdfc_ergo_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E31E24" stop-opacity="0.48"/>
      <stop offset="55%" stop-color="#F87171" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#E31E24" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_here_hdfc_ergo_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#450A0A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#450A0A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#450A0A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_here_hdfc_ergo_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_here_hdfc_ergo_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#FCA5A5" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_here_hdfc_ergo_red" x1="12%" y1="8%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#F43F5E"/>
      <stop offset="48%" stop-color="#E31E24"/>
      <stop offset="100%" stop-color="#B91C1C"/>
    </linearGradient>
    <linearGradient id="ic_here_hdfc_ergo_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_here_hdfc_ergo_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_here_hdfc_ergo_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_here_hdfc_ergo_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_here_hdfc_ergo_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.2"/>
    </filter>
    <filter id="ic_here_hdfc_ergo_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_here_hdfc_ergo_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_here_hdfc_ergo_contact)"/>
  <g clip-path="url(#ic_here_hdfc_ergo_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_here_hdfc_ergo_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_here_hdfc_ergo_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <!-- Internal shadow for 'here.' wordmark -->
    <g transform="translate(2.0,3.2)" filter="url(#ic_here_hdfc_ergo_gshadow)" opacity="0.28">
      <g transform="translate(60 60) scale(0.90 0.94) translate(-60 -60)" fill="#450A0A">
        <path d="M18.6 42 L24.2 42 L24.2 53.5 C26.1 51.4 28.7 50.4 31.8 50.4 C37.8 50.4 41.2 54.4 41.2 60.8 L41.2 76 L35.5 76 L35.5 61.6 C35.5 57.6 33.4 55.6 29.8 55.6 C26.5 55.6 24.2 57.8 24.2 61.4 L24.2 76 L18.6 76 Z"/>
        <path d="M52.8 50.4 C59.8 50.4 64.4 55.8 64.4 63.4 L64.4 65.4 L46.6 65.4 C47.1 69.2 49.6 71.6 53.4 71.6 C56.2 71.6 58.2 70.6 59.6 69.0 L63.5 72.2 C61.2 75.1 57.7 76.6 53.2 76.6 C45.8 76.6 40.8 71.4 40.8 63.6 C40.8 55.8 45.8 50.4 52.8 50.4 Z M46.7 61.0 L58.8 61.0 C58.4 57.4 56.1 55.2 52.8 55.2 C49.6 55.2 47.3 57.3 46.7 61.0 Z" fill-rule="evenodd"/>
        <path d="M66.2 51.0 L71.6 51.0 L71.6 54.6 C73.0 51.9 75.3 50.4 78.4 50.4 L79.0 50.4 L79.0 56.0 L77.6 56.0 C73.7 56.0 71.8 58.2 71.8 62.6 L71.8 76 L66.2 76 Z"/>
        <path d="M88.6 50.4 C95.4 50.4 99.6 55.8 99.6 63.4 L99.6 65.4 L82.6 65.4 C83.1 69.2 85.6 71.6 89.2 71.6 C91.9 71.6 93.9 70.6 95.2 69.0 L99.0 72.2 C96.8 75.1 93.4 76.6 89.0 76.6 C81.8 76.6 76.9 71.4 76.9 63.6 C76.9 55.8 81.8 50.4 88.6 50.4 Z M82.7 61.0 L94.2 61.0 C93.8 57.4 91.6 55.2 88.6 55.2 C85.4 55.2 83.2 57.3 82.7 61.0 Z" fill-rule="evenodd"/>
        <rect x="41.4" y="61.2" width="53.0" height="4.2"/>
        <rect x="102.2" y="61.0" width="5.4" height="5.4" rx="0.6"/>
      </g>
    </g>
    <!-- Pure-vector bold crimson 'here.' wordmark -->
    <g transform="translate(60 60) scale(0.90 0.94) translate(-60 -60)" fill="url(#ic_here_hdfc_ergo_red)">
      <!-- h (with crisp transparent notch carved on right stem at y=61.4..65.6) -->
      <path d="M18.6 42 L24.2 42 L24.2 53.5 C26.1 51.4 28.7 50.4 31.8 50.4 C37.8 50.4 41.2 54.4 41.2 60.8 L41.2 61.4 L35.5 61.4 C35.5 57.6 33.4 55.6 29.8 55.6 C26.5 55.6 24.2 57.8 24.2 61.4 L24.2 76 L18.6 76 Z"/>
      <rect x="35.5" y="65.6" width="5.7" height="10.4"/>
      <!-- e -->
      <path d="M52.8 50.4 C59.8 50.4 64.4 55.8 64.4 63.4 L64.4 65.4 L46.6 65.4 C47.1 69.2 49.6 71.6 53.4 71.6 C56.2 71.6 58.2 70.6 59.6 69.0 L63.5 72.2 C61.2 75.1 57.7 76.6 53.2 76.6 C45.8 76.6 40.8 71.4 40.8 63.6 C40.8 55.8 45.8 50.4 52.8 50.4 Z M46.7 61.0 L58.8 61.0 C58.4 57.4 56.1 55.2 52.8 55.2 C49.6 55.2 47.3 57.3 46.7 61.0 Z" fill-rule="evenodd"/>
      <!-- r -->
      <path d="M66.2 51.0 L71.6 51.0 L71.6 54.6 C73.0 51.9 75.3 50.4 78.4 50.4 L79.0 50.4 L79.0 56.0 L77.6 56.0 C73.7 56.0 71.8 58.2 71.8 62.6 L71.8 76 L66.2 76 Z"/>
      <!-- e -->
      <path d="M88.6 50.4 C95.4 50.4 99.6 55.8 99.6 63.4 L99.6 65.4 L82.6 65.4 C83.1 69.2 85.6 71.6 89.2 71.6 C91.9 71.6 93.9 70.6 95.2 69.0 L99.0 72.2 C96.8 75.1 93.4 76.6 89.0 76.6 C81.8 76.6 76.9 71.4 76.9 63.6 C76.9 55.8 81.8 50.4 88.6 50.4 Z M82.7 61.0 L94.2 61.0 C93.8 57.4 91.6 55.2 88.6 55.2 C85.4 55.2 83.2 57.3 82.7 61.0 Z" fill-rule="evenodd"/>
      <!-- Continuous signature connecting crossbar spanning right of h-notch through e-r-e -->
      <rect x="41.4" y="61.2" width="53.0" height="4.2"/>
      <!-- Square trailing period dot separated cleanly to the right of e -->
      <rect x="102.2" y="61.0" width="5.4" height="5.4" rx="0.6"/>
    </g>
    <!-- Crisp inner highlight along top of h stem -->
    <line x1="20.0" y1="43.5" x2="22.8" y2="43.5" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.65"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_here_hdfc_ergo_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_here_hdfc_ergo_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_here_hdfc_ergo_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_here_hdfc_ergo_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_here_hdfc_ergo_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_here_hdfc_ergo_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 5. Pixel Watch — Group: vault, Folder: Fitness
   * ------------------------------------------------------------------------ */
  {
    id: "pixel_watch",
    pkg: "com.google.android.apps.wear.companion",
    name: "Pixel Watch",
    group: "vault",
    folder: "Fitness",
    tintHex: "#E2E8F0",
    tintName: "Crystal Clear Obsidian Watch",
    floorCaustic: "#4F46E5",
    causticHex: "#4F46E5",
    notes: "True transparent crystal-clear glass squircle (0.06–0.22 alpha, zero opaque white box) suspending the Pixel Watch top-down silhouette with cobalt-periwinkle tapered straps, rounded azure side crown, domed obsidian-indigo-orchid glass dial, indigo pill hour hand, and white-blush minute hand.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_pixel_watch_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_pixel_watch_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#4F46E5" stop-opacity="0.50"/>
      <stop offset="52%" stop-color="#E879F9" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#4F46E5" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_pixel_watch_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.30"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_pixel_watch_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_pixel_watch_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#A5B4FC" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_pixel_watch_strapTop" x1="50%" y1="0%" x2="50%" y2="100%">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="100%" stop-color="#2563EB"/>
    </linearGradient>
    <linearGradient id="ic_pixel_watch_strapBot" x1="50%" y1="0%" x2="50%" y2="100%">
      <stop offset="0%" stop-color="#2563EB"/>
      <stop offset="68%" stop-color="#4F6BFF"/>
      <stop offset="100%" stop-color="#A5B4FC"/>
    </linearGradient>
    <radialGradient id="ic_pixel_watch_face" cx="50%" cy="46%" r="54%">
      <stop offset="0%" stop-color="#02030A"/>
      <stop offset="54%" stop-color="#030512"/>
      <stop offset="78%" stop-color="#1E2B6B"/>
      <stop offset="100%" stop-color="#3730A3"/>
    </radialGradient>
    <radialGradient id="ic_pixel_watch_glowBot" cx="50%" cy="94%" r="64%">
      <stop offset="0%" stop-color="#F9A8D4" stop-opacity="0.90"/>
      <stop offset="40%" stop-color="#C084FC" stop-opacity="0.52"/>
      <stop offset="76%" stop-color="#4338CA" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_pixel_watch_hour" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#7C77FF"/>
      <stop offset="100%" stop-color="#5B5CE6"/>
    </linearGradient>
    <linearGradient id="ic_pixel_watch_min" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FBCFE8"/>
      <stop offset="35%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#FFFFFF"/>
    </linearGradient>
    <linearGradient id="ic_pixel_watch_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_pixel_watch_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_pixel_watch_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_pixel_watch_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_pixel_watch_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_pixel_watch_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_pixel_watch_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_pixel_watch_contact)"/>
  <g clip-path="url(#ic_pixel_watch_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_pixel_watch_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_pixel_watch_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <!-- Internal shadow -->
    <g transform="translate(2.4,4.0)" filter="url(#ic_pixel_watch_gshadow)" opacity="0.34">
      <circle cx="59" cy="60" r="28" fill="#0F172A"/>
      <path d="M47 22 C47 18.5 52 17 59 17 C66 17 71 18.5 71 22 C72.5 29 75.5 34 78.5 38 L39.5 38 C42.5 34 45.5 29 47 22 Z" fill="#0F172A"/>
      <path d="M39.5 82 L78.5 82 C75.5 86 72.5 91 71 98 C71 101.5 66 103 59 103 C52 103 47 101.5 47 98 C45.5 91 42.5 86 39.5 82 Z" fill="#0F172A"/>
    </g>
    <!-- Top & bottom tapered watch straps -->
    <path d="M46.5 24.5 C47.5 19.8 52.2 17.8 59 17.8 C65.8 17.8 70.5 19.8 71.5 24.5 C73.0 31.2 76.2 35.8 79.4 40.5 L38.6 40.5 C41.8 35.8 45.0 31.2 46.5 24.5 Z" fill="url(#ic_pixel_watch_strapTop)"/>
    <path d="M38.6 79.5 L79.4 79.5 C76.2 84.2 73.0 88.8 71.5 95.5 C70.5 100.2 65.8 102.2 59 102.2 C52.2 102.2 47.5 100.2 46.5 95.5 C45.0 88.8 41.8 84.2 38.6 79.5 Z" fill="url(#ic_pixel_watch_strapBot)"/>
    <!-- Side crown button -->
    <rect x="83.5" y="51.8" width="7.2" height="16.4" rx="3.6" fill="#7AB3FF" stroke="#FFFFFF" stroke-width="0.6" stroke-opacity="0.5"/>
    <!-- Domed circular AMOLED watch dial -->
    <circle cx="59" cy="60" r="28" fill="url(#ic_pixel_watch_face)"/>
    <circle cx="59" cy="60" r="28" fill="url(#ic_pixel_watch_glowBot)"/>
    <circle cx="59" cy="60" r="27.2" fill="none" stroke="#FFFFFF" stroke-width="1.0" stroke-opacity="0.28"/>
    <!-- Sculpted watch hands: indigo rounded hour hand + white-blush minute hand -->
    <rect x="44.2" y="54.8" width="20.0" height="10.4" rx="5.2" transform="rotate(30 59 60)" fill="url(#ic_pixel_watch_hour)"/>
    <line x1="59.0" y1="60.0" x2="74.6" y2="50.6" stroke="url(#ic_pixel_watch_min)" stroke-width="4.4" stroke-linecap="round"/>
    <!-- Curved glass dome highlight on watch face -->
    <path d="M36 53 C37.5 41 47.5 34.5 59 34.5 C68.5 34.5 76.5 39.2 80.5 47" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.34"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_pixel_watch_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_pixel_watch_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_pixel_watch_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_pixel_watch_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_pixel_watch_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_pixel_watch_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 6. Fitbit — Group: vault, Folder: Fitness
   * ------------------------------------------------------------------------ */
  {
    id: "fitbit",
    pkg: "com.fitbit.FitbitMobile",
    name: "Fitbit",
    group: "vault",
    folder: "Fitness",
    tintHex: "#E2E8F0",
    tintName: "Crystal Clear Rainbow Heart",
    floorCaustic: "#3B82F6",
    causticHex: "#3B82F6",
    notes: "True transparent crystal-clear glass squircle (0.06–0.22 alpha, zero opaque white box) suspending the vibrant Google Fitbit rainbow-gradient heart ribbon — periwinkle-blue left lobe, azure-teal-yellow upper arch, and detached coral-red-pink rounded capsule leg.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_fitbit_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_fitbit_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.46"/>
      <stop offset="52%" stop-color="#FF3D5E" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#3B82F6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_fitbit_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_fitbit_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_fitbit_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#38BDF8" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_fitbit_leftGrad" x1="14%" y1="22%" x2="88%" y2="48%">
      <stop offset="0%" stop-color="#8FA8FF"/>
      <stop offset="28%" stop-color="#2979FF"/>
      <stop offset="62%" stop-color="#1D75FF"/>
      <stop offset="84%" stop-color="#00BFA5"/>
      <stop offset="100%" stop-color="#FACC15"/>
    </linearGradient>
    <linearGradient id="ic_fitbit_rightGrad" x1="88%" y1="16%" x2="22%" y2="92%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="28%" stop-color="#FB923C"/>
      <stop offset="62%" stop-color="#FF3D3D"/>
      <stop offset="100%" stop-color="#FF2D75"/>
    </linearGradient>
    <linearGradient id="ic_fitbit_blueBase" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#8B9EFF"/>
      <stop offset="48%" stop-color="#2979FF"/>
      <stop offset="100%" stop-color="#0070F3"/>
    </linearGradient>
    <linearGradient id="ic_fitbit_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_fitbit_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_fitbit_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_fitbit_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_fitbit_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_fitbit_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_fitbit_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_fitbit_contact)"/>
  <g clip-path="url(#ic_fitbit_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_fitbit_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_fitbit_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <!-- Internal shadow -->
    <g transform="translate(2.2,3.8)" filter="url(#ic_fitbit_gshadow)" opacity="0.30">
      <path d="M51.8 48.2 L62.0 34.4 C70.8 23.6 86.2 26.8 92.2 38.6 L92.2 38.6 C76.6 38.2 66.8 48.8 56.4 64.0 L49.4 74.6 C47.6 77.2 43.8 77.2 42.0 74.8 L24.6 52.8 C19.8 46.6 21.0 36.8 27.6 31.8 C34.8 26.2 44.6 28.6 47.6 37.2 Z" fill="#1E293B"/>
      <path d="M92.4 39.2 C97.2 48.2 94.8 59.6 87.2 68.0 L67.2 90.0 C63.2 94.4 56.4 94.0 52.8 89.6 C50.4 86.6 50.6 82.2 53.4 79.0 L77.6 49.6 C81.6 44.6 87.2 40.4 92.4 39.2 Z" fill="#1E293B"/>
    </g>
    <!-- Right warm-rainbow rounded ribbon leg (yellow -> orange -> coral -> pink) -->
    <path d="M84.4 30.8 C94.6 36.8 98.4 51.0 91.6 62.2 C89.2 66.2 84.8 71.2 80.2 76.2 L66.8 90.4 C63.2 94.4 57.0 94.2 53.6 90.0 C50.8 86.4 51.0 81.2 54.0 77.6 L76.6 50.2 C81.0 44.8 83.2 38.8 78.6 33.4 Z" fill="url(#ic_fitbit_rightGrad)"/>
    <!-- Left + top arch continuous blue-to-teal-to-yellow heart wing -->
    <path d="M23.8 52.2 C19.4 45.6 21.2 36.2 28.2 31.4 C35.8 26.2 45.8 28.6 48.8 36.8 L46.2 48.0 L42.4 64.2 L23.8 52.2 Z" fill="url(#ic_fitbit_blueBase)"/>
    <path d="M40.8 74.0 L23.8 52.2 C19.2 46.2 20.8 36.6 27.6 31.8 C34.8 26.6 44.8 29.0 47.6 37.0 L45.2 48.4 L48.2 50.8 C54.2 40.2 62.6 28.0 76.4 28.0 C83.4 28.0 89.2 31.8 92.4 37.8 C84.6 37.6 77.6 41.2 71.2 49.0 L49.4 75.4 C46.8 78.2 42.8 77.4 40.8 74.0 Z" fill="url(#ic_fitbit_leftGrad)"/>
    <!-- Subtle specular ribbon highlight along upper arcs -->
    <path d="M28.6 35.6 C34.8 30.8 42.4 32.0 45.4 37.6" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.58"/>
    <path d="M62.4 35.2 C69.4 30.2 78.8 29.8 85.4 33.8" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.62"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_fitbit_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_fitbit_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_fitbit_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_fitbit_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_fitbit_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_fitbit_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 7. Fitdays — Group: vault, Folder: Fitness
   * ------------------------------------------------------------------------ */
  {
    id: "fitdays",
    pkg: "cn.fitdays.fitdays",
    name: "Fitdays",
    group: "vault",
    folder: "Fitness",
    tintHex: "#20DFB2",
    tintName: "Mint-Aqua Vitality",
    floorCaustic: "#10D9A8",
    causticHex: "#10D9A8",
    notes: "Vibrant Fitdays mint-emerald to aqua-cyan thick molded crystal cube suspending a sleek slanted porcelain-white origami 'F' ribbon mark with detached top bar and fading translucent lower stem.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_fitdays_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_fitdays_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#10D9A8" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#5EEAD4" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#10D9A8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_fitdays_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#064E3B" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#064E3B" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#064E3B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_fitdays_body" x1="8%" y1="6%" x2="94%" y2="94%">
      <stop offset="0%" stop-color="#5FE3A6" stop-opacity="0.90"/>
      <stop offset="46%" stop-color="#22DFB2" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#00CCA8" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_fitdays_bloom" cx="22%" cy="18%" r="64%">
      <stop offset="0%" stop-color="#CCFBF1" stop-opacity="0.48"/>
      <stop offset="50%" stop-color="#34D399" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#0F766E" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_fitdays_white" x1="16%" y1="10%" x2="84%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="68%" stop-color="#F0FDFA"/>
      <stop offset="100%" stop-color="#CCFBF1"/>
    </linearGradient>
    <linearGradient id="ic_fitdays_stem" x1="78%" y1="6%" x2="18%" y2="96%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.34"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.80"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.99"/>
    </linearGradient>
    <linearGradient id="ic_fitdays_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_fitdays_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#065F46" stop-opacity="0.68"/>
      <stop offset="34%" stop-color="#10B981" stop-opacity="0.48"/>
      <stop offset="72%" stop-color="#99F6E4" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_fitdays_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#99F6E4" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#2DD4BF" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_fitdays_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#065F46" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_fitdays_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_fitdays_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_fitdays_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_fitdays_contact)"/>
  <g clip-path="url(#ic_fitdays_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_fitdays_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_fitdays_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0D9488" stroke-opacity="0.24" stroke-width="5"/>
    <!-- Internal shadow -->
    <g transform="translate(2.4,4.0)" filter="url(#ic_fitdays_gshadow)" opacity="0.34">
      <path d="M51.2 26.8 L92.8 26.8 C94.6 26.8 95.8 28.4 95.0 30.2 L90.8 39.8 C90.2 41.2 88.8 42.0 87.2 42.0 L45.6 42.0 C43.8 42.0 42.6 40.4 43.4 38.6 L47.6 29.0 C48.2 27.6 49.6 26.8 51.2 26.8 Z" fill="#064E3B"/>
      <path d="M43.4 46.8 L84.8 46.8 C86.6 46.8 87.8 48.4 87.0 50.2 L82.8 59.8 C82.2 61.2 80.8 62.0 79.2 62.0 L37.8 62.0 C36.0 62.0 34.8 60.4 35.6 58.6 L39.8 49.0 C40.4 47.6 41.8 46.8 43.4 46.8 Z" fill="#064E3B"/>
      <path d="M35.6 62.0 L53.4 62.0 L39.2 91.6 C38.6 92.8 37.2 93.4 35.8 93.4 L24.8 93.4 C23.2 93.4 22.0 91.8 22.8 90.2 Z" fill="#064E3B"/>
    </g>
    <!-- Translucent folded lower stem fading solid down-left -->
    <path d="M36.4 60.8 C37.2 59.4 38.6 58.6 40.4 58.6 L55.4 58.6 L40.0 91.6 C39.3 92.8 38.0 93.6 36.6 93.6 L24.8 93.6 C23.2 93.6 22.0 92.0 22.8 90.2 Z" fill="url(#ic_fitdays_stem)"/>
    <!-- Crisp detached top slanted bar -->
    <path d="M51.2 26.8 L92.8 26.8 C94.6 26.8 95.8 28.4 95.0 30.2 L90.8 39.8 C90.2 41.2 88.8 42.0 87.2 42.0 L45.6 42.0 C43.8 42.0 42.6 40.4 43.4 38.6 L47.6 29.0 C48.2 27.6 49.6 26.8 51.2 26.8 Z" fill="url(#ic_fitdays_white)" stroke="#FFFFFF" stroke-width="0.8" stroke-opacity="0.92"/>
    <!-- Middle slanted bar seamlessly overlapping fold -->
    <path d="M43.4 46.8 L84.8 46.8 C86.6 46.8 87.8 48.4 87.0 50.2 L82.8 59.8 C82.2 61.2 80.8 62.0 79.2 62.0 L37.8 62.0 C36.0 62.0 34.8 60.4 35.6 58.6 L39.8 49.0 C40.4 47.6 41.8 46.8 43.4 46.8 Z" fill="url(#ic_fitdays_white)" stroke="#FFFFFF" stroke-width="0.8" stroke-opacity="0.92"/>
    <!-- Top edge highlights -->
    <line x1="50.5" y1="28.6" x2="91.0" y2="28.6" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.90"/>
    <line x1="42.8" y1="48.6" x2="83.0" y2="48.6" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.90"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_fitdays_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_fitdays_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_fitdays_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_fitdays_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_fitdays_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_fitdays_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 8. DigiLocker — Group: vault, Folder: Gov & ID
   * ------------------------------------------------------------------------ */
  {
    id: "digilocker",
    pkg: "com.digilocker.android",
    name: "DigiLocker",
    group: "vault",
    folder: "Gov & ID",
    tintHex: "#E2E8F0",
    tintName: "Crystal Clear Royal Violet",
    floorCaustic: "#4F31F5",
    causticHex: "#4F31F5",
    notes: "True transparent crystal-clear glass squircle (0.06–0.22 alpha, zero opaque white box) suspending the authentic DigiLocker royal indigo-violet dog-eared document sheet, sculpted porcelain-white cloud with indigo rim & keyhole, pure-vector 'DigiLocker' wordmark, and sky-blue rule.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_digilocker_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_digilocker_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#4F31F5" stop-opacity="0.50"/>
      <stop offset="55%" stop-color="#818CF8" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#4F31F5" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_digilocker_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E1B4B" stop-opacity="0.30"/>
      <stop offset="70%" stop-color="#1E1B4B" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#1E1B4B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_digilocker_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_digilocker_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#A5B4FC" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_digilocker_doc" x1="10%" y1="8%" x2="90%" y2="94%">
      <stop offset="0%" stop-color="#6D4AFF"/>
      <stop offset="52%" stop-color="#5130F5"/>
      <stop offset="100%" stop-color="#3719CC"/>
    </linearGradient>
    <linearGradient id="ic_digilocker_cloud" x1="18%" y1="12%" x2="82%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="72%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#DDE2FF"/>
    </linearGradient>
    <linearGradient id="ic_digilocker_word" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#5B38FA"/>
      <stop offset="100%" stop-color="#3B21D9"/>
    </linearGradient>
    <linearGradient id="ic_digilocker_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_digilocker_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_digilocker_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_digilocker_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_digilocker_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_digilocker_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_digilocker_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_digilocker_contact)"/>
  <g clip-path="url(#ic_digilocker_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_digilocker_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_digilocker_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <!-- Internal shadow -->
    <g transform="translate(2.4,3.8)" filter="url(#ic_digilocker_gshadow)" opacity="0.32">
      <path d="M41.5 23 L65.2 23 L65.2 39.2 L83.5 39.2 L83.5 72.5 C83.5 75.5 81.1 78.0 78.0 78.0 L41.5 78.0 C38.5 78.0 36.0 75.5 36.0 72.5 L36.0 28.5 C36.0 25.5 38.5 23 41.5 23 Z" fill="#1E1B4B"/>
      <polygon points="68.0,23 83.5,36.8 68.0,36.8" fill="#1E1B4B"/>
      <path d="M35.4 69.2 C28.8 69.2 24.4 64.4 24.4 58.6 C24.4 53.2 28.2 48.8 33.4 48.2 C35.0 42.6 40.2 38.8 46.2 38.8 C52.4 38.8 57.6 43.0 59.0 48.8 C64.2 49.4 68.4 53.6 68.4 59.0 C68.4 64.8 63.8 69.2 57.6 69.2 Z" fill="#1E1B4B"/>
    </g>
    <!-- Royal violet dog-eared document sheet -->
    <path d="M41.5 23 L64.8 23 L64.8 39.4 L83.5 39.4 L83.5 72.5 C83.5 75.5 81.1 78.0 78.0 78.0 L41.5 78.0 C38.5 78.0 36.0 75.5 36.0 72.5 L36.0 28.5 C36.0 25.5 38.5 23 41.5 23 Z" fill="url(#ic_digilocker_doc)" stroke="#FFFFFF" stroke-width="0.7" stroke-opacity="0.32"/>
    <polygon points="67.6,23 83.5,37.0 67.6,37.0" fill="url(#ic_digilocker_doc)"/>
    <line x1="41.5" y1="24.6" x2="62.8" y2="24.6" stroke="#C4B5FD" stroke-width="1.0" stroke-linecap="round" opacity="0.65"/>
    <!-- Sculpted porcelain-white cloud with indigo rim -->
    <path d="M35.2 69.4 C28.6 69.4 24.4 64.6 24.4 58.8 C24.4 53.6 28.0 49.2 33.2 48.4 C35.0 42.6 40.2 38.8 46.2 38.8 C52.4 38.8 57.6 42.8 59.2 48.4 C64.4 49.0 68.4 53.2 68.4 58.8 C68.4 64.6 63.8 69.4 57.4 69.4 Z" fill="url(#ic_digilocker_cloud)" stroke="#3B1ED9" stroke-width="1.8"/>
    <path d="M36.5 47.2 C38.6 43.2 42.2 41.0 46.2 41.0" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.92"/>
    <!-- Cutout keyhole inside cloud -->
    <circle cx="46.4" cy="54.2" r="2.8" fill="url(#ic_digilocker_word)"/>
    <polygon points="44.8,55.8 48.0,55.8 49.0,62.4 43.8,62.4" fill="url(#ic_digilocker_word)"/>
    <!-- Pure-vector 'DigiLocker' wordmark -->
    <g fill="url(#ic_digilocker_word)">
      <!-- D -->
      <path d="M26.6 83.2 L29.8 83.2 C32.6 83.2 34.4 84.9 34.4 88.2 C34.4 91.5 32.6 93.2 29.8 93.2 L26.6 93.2 Z M28.5 84.9 L28.5 91.5 L29.8 91.5 C31.5 91.5 32.5 90.4 32.5 88.2 C32.5 86.0 31.5 84.9 29.8 84.9 Z" fill-rule="evenodd"/>
      <!-- i -->
      <rect x="36.2" y="85.8" width="1.8" height="7.4" rx="0.3"/><circle cx="37.1" cy="83.9" r="1.05"/>
      <!-- g -->
      <path d="M44.2 85.8 L45.9 85.8 L45.9 92.8 C45.9 94.9 44.6 96.0 42.5 96.0 C41.2 96.0 40.2 95.5 39.7 94.7 L40.9 93.6 C41.3 94.1 41.8 94.4 42.6 94.4 C43.6 94.4 44.1 93.9 44.1 92.7 L44.1 92.1 C43.6 92.8 42.9 93.1 42.0 93.1 C40.3 93.1 39.2 91.7 39.2 89.4 C39.2 87.2 40.3 85.7 42.0 85.7 C42.9 85.7 43.7 86.1 44.2 86.8 Z M42.6 87.3 C41.6 87.3 41.0 88.1 41.0 89.4 C41.0 90.7 41.6 91.5 42.6 91.5 C43.6 91.5 44.2 90.7 44.2 89.4 C44.2 88.1 43.6 87.3 42.6 87.3 Z" fill-rule="evenodd"/>
      <!-- i -->
      <rect x="47.9" y="85.8" width="1.8" height="7.4" rx="0.3"/><circle cx="48.8" cy="83.9" r="1.05"/>
      <!-- L -->
      <path d="M51.8 83.2 L53.7 83.2 L53.7 91.4 L57.7 91.4 L57.7 93.2 L51.8 93.2 Z"/>
      <!-- o -->
      <path d="M62.0 85.7 C64.2 85.7 65.6 87.2 65.6 89.5 C65.6 91.8 64.2 93.3 62.0 93.3 C59.8 93.3 58.4 91.8 58.4 89.5 C58.4 87.2 59.8 85.7 62.0 85.7 Z M62.0 87.3 C60.9 87.3 60.2 88.1 60.2 89.5 C60.2 90.9 60.9 91.7 62.0 91.7 C63.1 91.7 63.8 90.9 63.8 89.5 C63.8 88.1 63.1 87.3 62.0 87.3 Z" fill-rule="evenodd"/>
      <!-- c -->
      <path d="M70.6 85.7 C71.9 85.7 72.9 86.2 73.5 87.1 L72.2 88.2 C71.8 87.6 71.3 87.3 70.6 87.3 C69.5 87.3 68.8 88.1 68.8 89.5 C68.8 90.9 69.5 91.7 70.6 91.7 C71.3 91.7 71.9 91.4 72.3 90.8 L73.6 91.9 C72.9 92.8 71.9 93.3 70.6 93.3 C68.3 93.3 66.9 91.8 66.9 89.5 C66.9 87.2 68.3 85.7 70.6 85.7 Z"/>
      <!-- k -->
      <path d="M75.0 82.8 L76.8 82.8 L76.8 88.8 L79.6 85.8 L81.8 85.8 L78.8 89.0 L82.0 93.2 L79.8 93.2 L77.6 90.2 L76.8 91.0 L76.8 93.2 L75.0 93.2 Z"/>
      <!-- e -->
      <path d="M85.7 85.7 C87.7 85.7 89.0 87.2 89.0 89.5 L89.0 90.0 L84.0 90.0 C84.2 91.1 84.9 91.8 86.0 91.8 C86.8 91.8 87.4 91.5 87.9 91.0 L88.8 92.1 C88.1 92.9 87.1 93.3 85.8 93.3 C83.7 93.3 82.2 91.8 82.2 89.5 C82.2 87.2 83.6 85.7 85.7 85.7 Z M84.1 88.7 L87.3 88.7 C87.2 87.7 86.6 87.1 85.7 87.1 C84.8 87.1 84.2 87.7 84.1 88.7 Z" fill-rule="evenodd"/>
      <!-- r -->
      <path d="M90.7 85.8 L92.4 85.8 L92.4 87.0 C92.9 86.1 93.6 85.7 94.6 85.7 L95.0 85.7 L95.0 87.4 L94.4 87.4 C93.2 87.4 92.5 88.1 92.5 89.4 L92.5 93.2 L90.7 93.2 Z"/>
    </g>
    <!-- Thin signature sky-blue accent underline -->
    <rect x="33.5" y="96.0" width="56.5" height="1.15" rx="0.58" fill="#0EA5E9" opacity="0.88"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_digilocker_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_digilocker_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_digilocker_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_digilocker_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_digilocker_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_digilocker_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 9. DigiYatra — Group: vault, Folder: Gov & ID
   * ------------------------------------------------------------------------ */
  {
    id: "digiyatra",
    pkg: "org.digiyatra.org",
    name: "DigiYatra",
    group: "vault",
    folder: "Gov & ID",
    tintHex: "#14112E",
    tintName: "Midnight Spectral Prism",
    floorCaustic: "#00EA8F",
    causticHex: "#00EA8F",
    notes: "Deep midnight obsidian-indigo thick molded crystal cube encasing the futuristic DigiYatra 'D' speed-prism built from four staggered horizontal luminous bands fading from sky-blue, sunlit yellow, neon emerald-mint, and electric violet into deep darkness.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_digiyatra_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_digiyatra_dClip">
      <path d="M18 33 L73 33 A27 27 0 0 1 73 87 L18 87 Z"/>
    </clipPath>
    <radialGradient id="ic_digiyatra_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#00EA8F" stop-opacity="0.48"/>
      <stop offset="50%" stop-color="#6D5EF2" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#00A8F3" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_digiyatra_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#050410" stop-opacity="0.44"/>
      <stop offset="70%" stop-color="#050410" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#050410" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_digiyatra_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#19163A" stop-opacity="0.94"/>
      <stop offset="48%" stop-color="#100D26" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#0A081A" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="ic_digiyatra_bloom" cx="76%" cy="56%" r="56%">
      <stop offset="0%" stop-color="#34D399" stop-opacity="0.22"/>
      <stop offset="48%" stop-color="#6366F1" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#0A081A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_digiyatra_cyan" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00A8F3" stop-opacity="0"/>
      <stop offset="38%" stop-color="#00A8F3" stop-opacity="0.42"/>
      <stop offset="82%" stop-color="#00B4FF" stop-opacity="1"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="1"/>
    </linearGradient>
    <linearGradient id="ic_digiyatra_yellow" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFE600" stop-opacity="0"/>
      <stop offset="34%" stop-color="#FACC15" stop-opacity="0.42"/>
      <stop offset="78%" stop-color="#FFE600" stop-opacity="1"/>
      <stop offset="100%" stop-color="#FEF08A" stop-opacity="1"/>
    </linearGradient>
    <linearGradient id="ic_digiyatra_mint" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00EA8F" stop-opacity="0"/>
      <stop offset="30%" stop-color="#00E088" stop-opacity="0.46"/>
      <stop offset="76%" stop-color="#10F29A" stop-opacity="1"/>
      <stop offset="100%" stop-color="#4ADE80" stop-opacity="1"/>
    </linearGradient>
    <linearGradient id="ic_digiyatra_violet" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#6D5EF2" stop-opacity="0"/>
      <stop offset="36%" stop-color="#5B4CE6" stop-opacity="0.42"/>
      <stop offset="80%" stop-color="#7C6CFF" stop-opacity="1"/>
      <stop offset="100%" stop-color="#818CF8" stop-opacity="1"/>
    </linearGradient>
    <linearGradient id="ic_digiyatra_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.46"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_digiyatra_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#1E1B4B" stop-opacity="0.80"/>
      <stop offset="34%" stop-color="#4338CA" stop-opacity="0.54"/>
      <stop offset="72%" stop-color="#34D399" stop-opacity="0.56"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.86"/>
    </linearGradient>
    <linearGradient id="ic_digiyatra_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.82"/>
      <stop offset="28%" stop-color="#818CF8" stop-opacity="0.42"/>
      <stop offset="66%" stop-color="#34D399" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.84"/>
    </linearGradient>
    <linearGradient id="ic_digiyatra_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.34"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.48"/>
    </linearGradient>
    <filter id="ic_digiyatra_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.8"/>
    </filter>
    <filter id="ic_digiyatra_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_digiyatra_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_digiyatra_contact)"/>
  <g clip-path="url(#ic_digiyatra_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_digiyatra_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_digiyatra_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#000000" stroke-opacity="0.36" stroke-width="5"/>
    <!-- Subtle inner glow halo behind the right curve -->
    <circle cx="74" cy="60" r="26" fill="#10F29A" opacity="0.16" filter="url(#ic_digiyatra_gshadow)"/>
    <!-- Four staggered spectral speed-ribbon bars clipped to futuristic 'D' -->
    <g clip-path="url(#ic_digiyatra_dClip)">
      <rect x="44" y="33.0" width="58" height="13.6" fill="url(#ic_digiyatra_cyan)"/>
      <rect x="33" y="46.5" width="69" height="13.6" fill="url(#ic_digiyatra_yellow)"/>
      <rect x="20" y="60.0" width="82" height="13.6" fill="url(#ic_digiyatra_mint)"/>
      <rect x="28" y="73.5" width="74" height="13.6" fill="url(#ic_digiyatra_violet)"/>
      <!-- Subtle horizontal glass band glint -->
      <line x1="56" y1="34.2" x2="90" y2="34.2" stroke="#FFFFFF" stroke-width="0.9" opacity="0.45"/>
      <line x1="48" y1="47.7" x2="98" y2="47.7" stroke="#FFFFFF" stroke-width="0.9" opacity="0.42"/>
      <line x1="38" y1="61.2" x2="99" y2="61.2" stroke="#FFFFFF" stroke-width="0.9" opacity="0.42"/>
      <line x1="46" y1="74.7" x2="96" y2="74.7" stroke="#FFFFFF" stroke-width="0.9" opacity="0.34"/>
    </g>
    <!-- Crisp bright specular edge on the curved right rim of the 'D' -->
    <path d="M73 33.8 A26.2 26.2 0 0 1 97.6 51.0" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.58"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_digiyatra_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.44" filter="url(#ic_digiyatra_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.32" filter="url(#ic_digiyatra_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_digiyatra_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_digiyatra_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_digiyatra_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 10. Aadhaar (mAadhaar) — Group: vault, Folder: Gov & ID
   * ------------------------------------------------------------------------ */
  {
    id: "maadhaar",
    pkg: "in.gov.uidai.pehchaan",
    name: "Aadhaar",
    group: "vault",
    folder: "Gov & ID",
    tintHex: "#FDE8D4",
    tintName: "Warm Ivory-Navy Hologram",
    floorCaustic: "#D97706",
    causticHex: "#D97706",
    notes: "Warm cream-ivory over deep navy-slate split Aadhaar card glass block with golden sunburst rays, concentric crimson fingerprint arcs, pure-vector 'AADHAAR' wordmark, sculpted concave navy ledge, and shimmering iridescent guilloche security stripe.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_maadhaar_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_maadhaar_holoClip">
      <rect x="8" y="92.5" width="104" height="8.5"/>
    </clipPath>
    <radialGradient id="ic_maadhaar_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#052E52" stop-opacity="0.54"/>
      <stop offset="52%" stop-color="#F59E0B" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#052E52" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_maadhaar_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#02182B" stop-opacity="0.38"/>
      <stop offset="70%" stop-color="#02182B" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#02182B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_maadhaar_cream" x1="10%" y1="6%" x2="90%" y2="80%">
      <stop offset="0%" stop-color="#FFF5EA" stop-opacity="0.96"/>
      <stop offset="62%" stop-color="#FDECD8" stop-opacity="0.94"/>
      <stop offset="100%" stop-color="#FADCC0" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_maadhaar_navy" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#08365E"/>
      <stop offset="55%" stop-color="#042645"/>
      <stop offset="100%" stop-color="#021B33"/>
    </linearGradient>
    <linearGradient id="ic_maadhaar_gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FBBF24"/>
      <stop offset="60%" stop-color="#F5A623"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
    <linearGradient id="ic_maadhaar_red" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#DC2626"/>
      <stop offset="55%" stop-color="#C81D25"/>
      <stop offset="100%" stop-color="#991B1B"/>
    </linearGradient>
    <linearGradient id="ic_maadhaar_holo" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stop-color="#CBD5E1"/>
      <stop offset="16%" stop-color="#A5B4FC"/>
      <stop offset="32%" stop-color="#6EE7B7"/>
      <stop offset="48%" stop-color="#E2E8F0"/>
      <stop offset="64%" stop-color="#67E8F9"/>
      <stop offset="80%" stop-color="#86EFAC"/>
      <stop offset="100%" stop-color="#C4B5FD"/>
    </linearGradient>
    <linearGradient id="ic_maadhaar_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_maadhaar_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#B45309" stop-opacity="0.52"/>
      <stop offset="34%" stop-color="#F59E0B" stop-opacity="0.44"/>
      <stop offset="72%" stop-color="#38BDF8" stop-opacity="0.54"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_maadhaar_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="30%" stop-color="#FDE68A" stop-opacity="0.52"/>
      <stop offset="68%" stop-color="#93C5FD" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_maadhaar_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#78350F" stop-opacity="0.18"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_maadhaar_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="1.8"/>
    </filter>
    <filter id="ic_maadhaar_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_maadhaar_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_maadhaar_contact)"/>
  <g clip-path="url(#ic_maadhaar_clip)">
    <!-- Upper warm ivory-cream body -->
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_maadhaar_cream)"/>
    <!-- Lower deep navy card pocket band with concave center curve -->
    <path d="M8 74.5 L40.5 74.5 C46.8 74.5 50.8 85.2 60 85.2 C69.2 85.2 73.2 74.5 79.5 74.5 L112 74.5 L112 112 L8 112 Z" fill="url(#ic_maadhaar_navy)"/>
    <path d="M8 74.5 L40.5 74.5 C46.8 74.5 50.8 85.2 60 85.2 C69.2 85.2 73.2 74.5 79.5 74.5 L112 74.5" fill="none" stroke="#38BDF8" stroke-width="0.9" stroke-opacity="0.34"/>
    <!-- Holographic iridescent security ribbon across lower navy band -->
    <g clip-path="url(#ic_maadhaar_holoClip)">
      <rect x="8" y="92.5" width="104" height="8.5" fill="url(#ic_maadhaar_holo)"/>
      <path d="M8 94.8 Q21 91.8 34 94.8 T60 94.8 T86 94.8 T112 94.8" fill="none" stroke="#FFFFFF" stroke-width="0.6" opacity="0.58"/>
      <path d="M8 96.8 Q21 99.8 34 96.8 T60 96.8 T86 96.8 T112 96.8" fill="none" stroke="#FFFFFF" stroke-width="0.55" opacity="0.52"/>
      <path d="M8 98.8 Q21 95.8 34 98.8 T60 98.8 T86 98.8 T112 98.8" fill="none" stroke="#0F172A" stroke-width="0.45" opacity="0.18"/>
    </g>
    <!-- 7 Golden sunburst petals around fingerprint dome -->
    <g fill="url(#ic_maadhaar_gold)">
      <path d="M60 19.6 C63.2 22.8 64.6 25.6 64.8 28.0 L55.2 28.0 C55.4 25.6 56.8 22.8 60 19.6 Z"/>
      <path d="M40.8 24.4 C45.2 25.8 47.4 27.6 48.6 29.8 L40.2 34.4 C39.4 31.8 39.6 28.4 40.8 24.4 Z"/>
      <path d="M79.2 24.4 C74.8 25.8 72.6 27.6 71.4 29.8 L79.8 34.4 C80.6 31.8 80.4 28.4 79.2 24.4 Z"/>
      <path d="M27.6 37.8 C32.0 37.2 34.6 38.0 36.4 39.8 L30.8 47.0 C29.0 44.8 27.8 41.8 27.6 37.8 Z"/>
      <path d="M92.4 37.8 C88.0 37.2 85.4 38.0 83.6 39.8 L89.2 47.0 C91.0 44.8 92.2 41.8 92.4 37.8 Z"/>
      <path d="M22.2 55.8 C25.8 53.2 28.8 52.2 31.2 52.0 L28.4 57.6 L22.2 57.6 Z"/>
      <path d="M97.8 55.8 C94.2 53.2 91.2 52.2 88.8 52.0 L91.6 57.6 L97.8 57.6 Z"/>
    </g>
    <!-- Crimson fingerprint arcs + sweeping golden right flank -->
    <g fill="none" stroke-linecap="round">
      <path d="M36.5 57.0 C38.0 40.2 48.8 30.8 60.2 30.8 C69.8 30.8 76.2 37.6 77.6 56.8" stroke="url(#ic_maadhaar_red)" stroke-width="2.9"/>
      <path d="M41.8 57.0 C43.2 43.8 50.8 36.4 59.6 36.4 C67.2 36.4 72.2 42.6 72.8 56.8" stroke="url(#ic_maadhaar_red)" stroke-width="2.8"/>
      <path d="M47.2 57.0 C48.2 47.2 53.0 42.0 59.2 42.0 C64.2 42.0 67.6 46.8 67.8 56.8" stroke="url(#ic_maadhaar_red)" stroke-width="2.8"/>
      <path d="M52.6 57.0 C53.4 51.0 55.8 48.0 58.8 48.0 C61.2 48.0 62.6 51.0 62.6 56.8" stroke="url(#ic_maadhaar_red)" stroke-width="2.7"/>
      <path d="M32.4 56.8 C34.8 44.2 40.2 36.8 47.2 33.4" stroke="url(#ic_maadhaar_red)" stroke-width="2.4" stroke-dasharray="1 5.5"/>
      <path d="M68.8 32.0 C79.0 34.4 85.4 43.4 87.2 56.8" stroke="url(#ic_maadhaar_gold)" stroke-width="3.6"/>
      <path d="M72.4 37.0 C79.8 41.2 82.8 48.4 83.4 56.8" stroke="url(#ic_maadhaar_gold)" stroke-width="2.6"/>
    </g>
    <!-- Pure-vector bold crimson 'AADHAAR' wordmark -->
    <g fill="url(#ic_maadhaar_red)">
      <!-- A -->
      <path d="M34.2 60.4 L36.6 60.4 L39.8 69.2 L37.6 69.2 L36.9 67.2 L33.8 67.2 L33.1 69.2 L30.9 69.2 Z M34.4 65.5 L36.3 65.5 L35.4 62.5 Z" fill-rule="evenodd"/>
      <!-- A -->
      <path d="M43.4 60.4 L45.8 60.4 L49.0 69.2 L46.8 69.2 L46.1 67.2 L43.0 67.2 L42.3 69.2 L40.1 69.2 Z M43.6 65.5 L45.5 65.5 L44.6 62.5 Z" fill-rule="evenodd"/>
      <!-- D -->
      <path d="M50.4 60.4 L53.6 60.4 C56.4 60.4 58.1 62.0 58.1 64.8 C58.1 67.6 56.4 69.2 53.6 69.2 L50.4 69.2 Z M52.4 62.0 L52.4 67.6 L53.6 67.6 C55.2 67.6 56.0 66.6 56.0 64.8 C56.0 63.0 55.2 62.0 53.6 62.0 Z" fill-rule="evenodd"/>
      <!-- H -->
      <path d="M59.9 60.4 L61.9 60.4 L61.9 63.8 L65.3 63.8 L65.3 60.4 L67.3 60.4 L67.3 69.2 L65.3 69.2 L65.3 65.5 L61.9 65.5 L61.9 69.2 L59.9 69.2 Z"/>
      <!-- A -->
      <path d="M71.9 60.4 L74.3 60.4 L77.5 69.2 L75.3 69.2 L74.6 67.2 L71.5 67.2 L70.8 69.2 L68.6 69.2 Z M72.1 65.5 L74.0 65.5 L73.1 62.5 Z" fill-rule="evenodd"/>
      <!-- A -->
      <path d="M81.1 60.4 L83.5 60.4 L86.7 69.2 L84.5 69.2 L83.8 67.2 L80.7 67.2 L80.0 69.2 L77.8 69.2 Z M81.3 65.5 L83.2 65.5 L82.3 62.5 Z" fill-rule="evenodd"/>
      <!-- R -->
      <path d="M88.0 60.4 L91.5 60.4 C93.5 60.4 94.7 61.4 94.7 63.1 C94.7 64.4 94.0 65.3 92.8 65.6 L95.0 69.2 L92.7 69.2 L90.8 65.9 L90.0 65.9 L90.0 69.2 L88.0 69.2 Z M90.0 62.0 L90.0 64.3 L91.4 64.3 C92.3 64.3 92.8 63.9 92.8 63.1 C92.8 62.4 92.3 62.0 91.4 62.0 Z" fill-rule="evenodd"/>
    </g>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="5"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_maadhaar_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_maadhaar_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_maadhaar_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_maadhaar_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_maadhaar_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_maadhaar_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 11. BESCOM Mithra — Group: vault, Folder: Bills
   * ------------------------------------------------------------------------ */
  {
    id: "bescom",
    pkg: "com.bescom.consumerengagementmasters",
    name: "BESCOM Mithra",
    group: "vault",
    folder: "Bills",
    tintHex: "#E2E8F0",
    tintName: "Crystal Clear Electric Blue",
    floorCaustic: "#009DE0",
    causticHex: "#009DE0",
    notes: "True transparent crystal-clear glass squircle (0.06–0.22 alpha, zero opaque white box) suspending the iconic BESCOM electric sky-blue 'B' emblem with a bright frosted circular window showcasing the utility pole, crossarm, 4 insulators, power lines, Kannada header curves, and pure-vector 'BESCOM' wordmark.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_bescom_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <clipPath id="ic_bescom_winClip">
      <circle cx="57.2" cy="54.5" r="20.4"/>
    </clipPath>
    <radialGradient id="ic_bescom_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#009DE0" stop-opacity="0.52"/>
      <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#009DE0" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_bescom_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.30"/>
      <stop offset="70%" stop-color="#0C4A6E" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#0C4A6E" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_bescom_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_bescom_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#38BDF8" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_bescom_blue" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#1AB0F0"/>
      <stop offset="52%" stop-color="#009DE0"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>
    <linearGradient id="ic_bescom_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_bescom_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_bescom_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_bescom_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_bescom_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_bescom_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_bescom_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_bescom_contact)"/>
  <g clip-path="url(#ic_bescom_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_bescom_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_bescom_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <!-- Internal shadow -->
    <g transform="translate(2.2,3.4)" filter="url(#ic_bescom_gshadow)" opacity="0.28">
      <path d="M31 28 L66.5 28 C78.5 28 84.5 34.8 84.5 44.2 C84.5 50.0 81.6 54.4 76.8 56.8 C84.8 59.2 89.2 64.8 89.2 71.8 C89.2 82.0 81.2 88.2 68.5 88.2 L31 88.2 Z" fill="#0C4A6E"/>
    </g>
    <!-- Authentic bold electric-blue Kannada header (ಬೆವಿಕಂ) matching com.bescom.consumerengagementmasters.png -->
    <text x="58.5" y="25.2" text-anchor="middle" font-family="'Noto Sans Kannada', 'Nirmala UI', 'Tunga', sans-serif" font-size="13.8" font-weight="900" letter-spacing="1.6" fill="url(#ic_bescom_blue)">ಬೆವಿಕಂ</text>
    <!-- Giant iconic electric-blue 'B' body -->
    <path d="M31 28.5 L66.5 28.5 C78.2 28.5 84.4 35.0 84.4 44.0 C84.4 49.6 81.8 53.8 77.2 56.2 C85.0 58.6 89.2 64.2 89.2 71.2 C89.2 81.2 81.4 87.5 68.8 87.5 L31 87.5 Z" fill="url(#ic_bescom_blue)"/>
    <!-- Crisp bright circular cutout window containing utility pole & power lines -->
    <circle cx="57.2" cy="54.5" r="20.4" fill="#FFFFFF" fill-opacity="0.90"/>
    <g clip-path="url(#ic_bescom_winClip)">
      <!-- 4 sweeping power cables -->
      <path d="M35 44.2 Q55 47.6 79 44.6" fill="none" stroke="url(#ic_bescom_blue)" stroke-width="1.3"/>
      <path d="M35 49.2 Q55 52.2 79 49.0" fill="none" stroke="url(#ic_bescom_blue)" stroke-width="1.3"/>
      <path d="M35 54.0 Q55 56.8 79 53.6" fill="none" stroke="url(#ic_bescom_blue)" stroke-width="1.3"/>
      <path d="M35 58.6 Q55 61.2 79 58.2" fill="none" stroke="url(#ic_bescom_blue)" stroke-width="1.3"/>
      <!-- Utility pole vertical shaft -->
      <rect x="52.0" y="40.0" width="3.2" height="36.0" fill="url(#ic_bescom_blue)"/>
      <!-- Tilted diagonal crossarm -->
      <line x1="41.8" y1="60.4" x2="66.2" y2="42.2" stroke="url(#ic_bescom_blue)" stroke-width="2.5" stroke-linecap="round"/>
      <!-- 4 insulators perched along crossarm -->
      <rect x="44.2" y="53.6" width="2.6" height="4.2" rx="1.2" fill="url(#ic_bescom_blue)"/>
      <rect x="48.8" y="49.8" width="2.6" height="4.2" rx="1.2" fill="url(#ic_bescom_blue)"/>
      <rect x="56.2" y="44.6" width="2.6" height="4.2" rx="1.2" fill="url(#ic_bescom_blue)"/>
      <rect x="61.6" y="40.4" width="2.6" height="4.2" rx="1.2" fill="url(#ic_bescom_blue)"/>
    </g>
    <circle cx="57.2" cy="54.5" r="20.4" fill="none" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.72"/>
    <!-- Pure-vector bold electric-blue 'BESCOM' wordmark -->
    <g fill="url(#ic_bescom_blue)">
      <!-- B -->
      <path d="M31.2 91.6 L36.0 91.6 C37.8 91.6 38.8 92.4 38.8 93.7 C38.8 94.6 38.2 95.3 37.3 95.6 C38.4 95.8 39.2 96.6 39.2 97.6 C39.2 99.1 38.0 100.0 36.1 100.0 L31.2 100.0 Z M33.5 93.3 L33.5 95.0 L35.6 95.0 C36.3 95.0 36.7 94.7 36.7 94.2 C36.7 93.6 36.3 93.3 35.6 93.3 Z M33.5 96.6 L33.5 98.3 L35.9 98.3 C36.6 98.3 37.0 98.0 37.0 97.4 C37.0 96.9 36.6 96.6 35.9 96.6 Z" fill-rule="evenodd"/>
      <!-- E -->
      <path d="M41.2 91.6 L47.8 91.6 L47.8 93.4 L43.6 93.4 L43.6 94.9 L47.2 94.9 L47.2 96.6 L43.6 96.6 L43.6 98.2 L47.9 98.2 L47.9 100.0 L41.2 100.0 Z"/>
      <!-- S -->
      <path d="M55.8 93.4 C54.8 93.0 53.8 92.8 53.0 92.8 C52.2 92.8 51.8 93.1 51.8 93.6 C51.8 94.1 52.4 94.3 53.6 94.6 C55.6 95.0 56.6 95.8 56.6 97.3 C56.6 99.1 55.2 100.2 52.8 100.2 C51.4 100.2 50.0 99.8 49.0 99.2 L49.9 97.5 C50.8 98.0 51.9 98.4 52.9 98.4 C53.8 98.4 54.3 98.1 54.3 97.5 C54.3 97.0 53.8 96.7 52.4 96.4 C50.6 96.0 49.4 95.2 49.4 93.7 C49.4 92.1 50.8 91.2 53.0 91.2 C54.3 91.2 55.5 91.5 56.5 92.0 Z"/>
      <!-- C -->
      <path d="M62.4 91.3 C64.2 91.3 65.5 92.1 66.2 93.4 L64.1 94.4 C63.7 93.6 63.2 93.2 62.4 93.2 C61.1 93.2 60.4 94.2 60.4 95.8 C60.4 97.4 61.1 98.3 62.4 98.3 C63.2 98.3 63.8 97.9 64.2 97.1 L66.3 98.2 C65.5 99.4 64.2 100.2 62.3 100.2 C59.6 100.2 57.9 98.5 57.9 95.8 C57.9 93.1 59.6 91.3 62.4 91.3 Z"/>
      <!-- O -->
      <path d="M72.2 91.3 C75.0 91.3 76.8 93.0 76.8 95.8 C76.8 98.5 75.0 100.2 72.2 100.2 C69.4 100.2 67.6 98.5 67.6 95.8 C67.6 93.0 69.4 91.3 72.2 91.3 Z M72.2 93.2 C70.9 93.2 70.1 94.1 70.1 95.8 C70.1 97.4 70.9 98.3 72.2 98.3 C73.5 98.3 74.3 97.4 74.3 95.8 C74.3 94.1 73.5 93.2 72.2 93.2 Z" fill-rule="evenodd"/>
      <!-- M -->
      <path d="M78.9 91.6 L81.8 91.6 L83.8 96.4 L85.8 91.6 L88.7 91.6 L88.7 100.0 L86.5 100.0 L86.5 94.6 L84.5 99.2 L83.1 99.2 L81.1 94.6 L81.1 100.0 L78.9 100.0 Z"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_bescom_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_bescom_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_bescom_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_bescom_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_bescom_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_bescom_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 12. WaterOn — Group: vault, Folder: Bills
   * ------------------------------------------------------------------------ */
  {
    id: "wateron",
    pkg: "com.wateron2.smarterhomes",
    name: "WaterOn",
    group: "vault",
    folder: "Bills",
    tintHex: "#E2E8F0",
    tintName: "Crystal Clear 4-Color Gauge",
    floorCaustic: "#008CFF",
    causticHex: "#008CFF",
    notes: "True transparent crystal-clear glass squircle (0.06–0.22 alpha, zero opaque white box) suspending the crisp WaterOn teardrop meter ring in lime-green, electric azure-blue 90-degree corner, hot magenta-pink, and tangerine orange with a beveled charcoal pointer needle.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_wateron_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_wateron_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#008CFF" stop-opacity="0.48"/>
      <stop offset="50%" stop-color="#E9007E" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#8AC440" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_wateron_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_wateron_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_wateron_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#38BDF8" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_wateron_lime" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#84CC16"/>
      <stop offset="100%" stop-color="#9BD64A"/>
    </linearGradient>
    <linearGradient id="ic_wateron_blue" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0EA5FF"/>
      <stop offset="100%" stop-color="#007BFF"/>
    </linearGradient>
    <linearGradient id="ic_wateron_pink" x1="100%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F00088"/>
      <stop offset="100%" stop-color="#D60072"/>
    </linearGradient>
    <linearGradient id="ic_wateron_orange" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FB923C"/>
      <stop offset="100%" stop-color="#EA7C14"/>
    </linearGradient>
    <linearGradient id="ic_wateron_needle" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#52565A"/>
      <stop offset="100%" stop-color="#2D3134"/>
    </linearGradient>
    <linearGradient id="ic_wateron_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_wateron_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_wateron_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_wateron_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_wateron_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_wateron_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_wateron_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_wateron_contact)"/>
  <g clip-path="url(#ic_wateron_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_wateron_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_wateron_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <!-- Internal shadow -->
    <g transform="translate(2.4,3.8)" filter="url(#ic_wateron_gshadow)" opacity="0.28">
      <path d="M27.8 60 A32.2 32.2 0 0 1 60 27.8 L92.2 27.8 L92.2 60 A32.2 32.2 0 0 1 60 92.2 A32.2 32.2 0 0 1 27.8 60 Z" fill="none" stroke="#0F172A" stroke-width="8.4"/>
      <polygon points="59.8,56.2 74.6,41.4 79.4,41.4 79.4,46.2 64.6,61.0 59.8,61.0" fill="#0F172A"/>
    </g>
    <!-- 4-segment sculpted teardrop meter ring -->
    <!-- Top-left: Lime green -->
    <path d="M23.6 60 A36.4 36.4 0 0 1 60 23.6 L60 32.0 A28.0 28.0 0 0 0 32.0 60 Z" fill="url(#ic_wateron_lime)"/>
    <!-- Top-right: Electric azure blue (sharp 90° outer corner) -->
    <path d="M60 23.6 L96.4 23.6 L96.4 60 L88.0 60 L88.0 32.0 L60 32.0 Z" fill="url(#ic_wateron_blue)"/>
    <!-- Bottom-right: Hot magenta-pink -->
    <path d="M96.4 60 A36.4 36.4 0 0 1 60 96.4 L60 88.0 A28.0 28.0 0 0 0 88.0 60 Z" fill="url(#ic_wateron_pink)"/>
    <!-- Bottom-left: Tangerine orange -->
    <path d="M60 96.4 A36.4 36.4 0 0 1 23.6 60 L32.0 60 A28.0 28.0 0 0 0 60 88.0 Z" fill="url(#ic_wateron_orange)"/>
    <!-- Crisp optical glass highlight arcs on top edges -->
    <path d="M27.8 54 A32.6 32.6 0 0 1 56 26.8" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.62"/>
    <path d="M62 25.8 L94.2 25.8 L94.2 54" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="miter" opacity="0.54"/>
    <!-- Center beveled slate pointer needle pointing NE -->
    <polygon points="59.4,55.8 74.6,40.6 79.4,40.6 79.4,45.4 64.2,60.6 59.4,60.6" fill="url(#ic_wateron_needle)" stroke="#FFFFFF" stroke-width="0.6" stroke-opacity="0.34"/>
    <line x1="61.2" y1="56.4" x2="75.2" y2="42.4" stroke="#FFFFFF" stroke-width="0.9" stroke-linecap="round" opacity="0.34"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_wateron_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_wateron_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_wateron_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_wateron_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_wateron_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_wateron_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 13. GAIL Gas (PNG MITRA) — Group: vault, Folder: Bills
   * ------------------------------------------------------------------------ */
  {
    id: "gail_gas",
    pkg: "com.gailgas.pngcustomer",
    name: "GAIL Gas",
    group: "vault",
    folder: "Bills",
    tintHex: "#E2E8F0",
    tintName: "Crystal Clear Forest-Amber",
    floorCaustic: "#15803D",
    causticHex: "#15803D",
    notes: "True transparent crystal-clear glass squircle (0.06–0.22 alpha, zero opaque white box) faithfully encapsulating the GAIL Gas PNG MITRA emblem: pure-vector forest-green 'PNG' + amber-dot rule + 'MITRA', pitched-roof house with 3 joyful rising amber/green/lime figures cradled by twin leaves, bottom sweeping eco-waves, top-left lime dots, and top-right twin-leaf arc.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_gail_gas_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_gail_gas_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#15803D" stop-opacity="0.48"/>
      <stop offset="52%" stop-color="#F59E0B" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#15803D" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_gail_gas_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#052E16" stop-opacity="0.30"/>
      <stop offset="70%" stop-color="#052E16" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#052E16" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_gail_gas_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_gail_gas_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#86EFAC" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_gail_gas_forest" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#065F33"/>
      <stop offset="100%" stop-color="#033B1F"/>
    </linearGradient>
    <linearGradient id="ic_gail_gas_lime" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#84CC16"/>
      <stop offset="100%" stop-color="#4D7C0F"/>
    </linearGradient>
    <linearGradient id="ic_gail_gas_amber" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FBBF24"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="ic_gail_gas_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_gail_gas_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_gail_gas_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_gail_gas_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_gail_gas_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
    <filter id="ic_gail_gas_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_gail_gas_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_gail_gas_contact)"/>
  <g clip-path="url(#ic_gail_gas_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_gail_gas_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_gail_gas_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <!-- Decorative top-left lime halftone dots -->
    <g fill="#65A30D" opacity="0.72">
      <circle cx="16" cy="16" r="1.2"/><circle cx="21" cy="15" r="1.0"/><circle cx="26" cy="14" r="0.8"/>
      <circle cx="15" cy="21" r="1.1"/><circle cx="20" cy="20" r="0.9"/><circle cx="25" cy="19" r="0.7"/>
      <circle cx="14" cy="26" r="0.9"/><circle cx="19" cy="25" r="0.7"/>
    </g>
    <!-- Decorative top-right curved twig & twin lime leaves -->
    <path d="M90 8 C90 22 100 28 112 28" fill="none" stroke="#65A30D" stroke-width="1.0" opacity="0.78"/>
    <path d="M101.8 25.4 C98.2 24.4 96.4 21.4 96.8 18.6 C99.6 19.2 102.0 21.8 101.8 25.4 Z" fill="#065F33"/>
    <path d="M102.4 25.4 C103.0 21.6 105.6 19.2 108.4 18.8 C108.6 21.8 106.0 24.6 102.4 25.4 Z" fill="#84CC16"/>
    <!-- Bottom sweeping layered eco-wave ribbons -->
    <path d="M8 79 C28 96 48 105 70 101 C88 97 100 84 112 78 L112 112 L8 112 Z" fill="url(#ic_gail_gas_amber)" opacity="0.86"/>
    <path d="M8 86 C30 101 56 108 78 102 C92 98 102 86 112 80 L112 112 L8 112 Z" fill="url(#ic_gail_gas_lime)" opacity="0.88"/>
    <path d="M8 94 C34 106 64 110 86 102 C98 98 106 90 112 86 L112 112 L8 112 Z" fill="url(#ic_gail_gas_forest)" opacity="0.94"/>
    <!-- Subtle shadow under PNG MITRA mark -->
    <g transform="translate(1.4,2.2)" filter="url(#ic_gail_gas_gshadow)" opacity="0.22">
      <rect x="28" y="27" width="64" height="19" rx="3" fill="#052E16"/>
      <polygon points="44,82 60,68 76,82 76,90 44,90" fill="#052E16"/>
    </g>
    <!-- Pure-vector bold forest-green 'PNG' wordmark -->
    <g fill="url(#ic_gail_gas_forest)">
      <!-- P -->
      <path d="M26.2 26.8 L36.6 26.8 C41.4 26.8 44.4 29.5 44.4 33.8 C44.4 38.2 41.4 40.9 36.6 40.9 L31.8 40.9 L31.8 46.8 L26.2 46.8 Z M31.8 31.1 L31.8 36.6 L36.2 36.6 C38.0 36.6 39.0 35.6 39.0 33.8 C39.0 32.1 38.0 31.1 36.2 31.1 Z" fill-rule="evenodd"/>
      <!-- N -->
      <path d="M47.6 26.8 L52.8 26.8 L61.6 38.0 L61.6 26.8 L66.9 26.8 L66.9 46.8 L62.0 46.8 L52.9 35.2 L52.9 46.8 L47.6 46.8 Z"/>
      <!-- G -->
      <path d="M81.8 26.2 C85.8 26.2 88.8 27.6 90.8 30.2 L86.8 33.0 C85.5 31.4 83.9 30.6 81.8 30.6 C78.2 30.6 76.0 33.0 76.0 36.8 C76.0 40.6 78.2 43.0 81.8 43.0 C84.2 43.0 85.9 42.0 86.6 40.2 L81.8 40.2 L81.8 36.2 L92.0 36.2 L92.0 39.4 C92.0 44.4 88.0 47.4 81.8 47.4 C75.0 47.4 70.4 43.1 70.4 36.8 C70.4 30.5 75.0 26.2 81.8 26.2 Z"/>
    </g>
    <!-- Divider bars + central amber dot -->
    <rect x="28.0" y="50.4" width="9.0" height="1.5" rx="0.75" fill="url(#ic_gail_gas_lime)"/>
    <rect x="40.0" y="50.8" width="16.2" height="0.9" rx="0.45" fill="url(#ic_gail_gas_amber)"/>
    <circle cx="60.0" cy="51.2" r="1.9" fill="url(#ic_gail_gas_amber)"/>
    <rect x="63.8" y="50.8" width="16.2" height="0.9" rx="0.45" fill="url(#ic_gail_gas_amber)"/>
    <rect x="83.0" y="50.4" width="9.0" height="1.5" rx="0.75" fill="url(#ic_gail_gas_lime)"/>
    <!-- Pure-vector 'MITRA' wordmark -->
    <g fill="url(#ic_gail_gas_forest)">
      <!-- M -->
      <path d="M40.8 54.4 L42.8 54.4 L44.6 58.6 L46.4 54.4 L48.4 54.4 L48.4 61.2 L46.8 61.2 L46.8 56.8 L45.2 60.4 L44.0 60.4 L42.4 56.8 L42.4 61.2 L40.8 61.2 Z"/>
      <!-- I -->
      <rect x="51.6" y="54.4" width="1.7" height="6.8" rx="0.2"/>
      <!-- T -->
      <path d="M56.2 54.4 L62.4 54.4 L62.4 55.9 L60.1 55.9 L60.1 61.2 L58.4 61.2 L58.4 55.9 L56.2 55.9 Z"/>
      <!-- R -->
      <path d="M64.8 54.4 L68.0 54.4 C69.6 54.4 70.6 55.2 70.6 56.5 C70.6 57.5 70.0 58.2 69.0 58.4 L70.8 61.2 L68.9 61.2 L67.3 58.6 L66.5 58.6 L66.5 61.2 L64.8 61.2 Z M66.5 55.7 L66.5 57.4 L67.9 57.4 C68.6 57.4 68.9 57.1 68.9 56.5 C68.9 56.0 68.6 55.7 67.9 55.7 Z" fill-rule="evenodd"/>
      <!-- A -->
      <path d="M75.0 54.4 L76.9 54.4 L79.6 61.2 L77.8 61.2 L77.2 59.6 L74.6 59.6 L74.0 61.2 L72.3 61.2 Z M75.1 58.3 L76.7 58.3 L75.9 56.0 Z" fill-rule="evenodd"/>
    </g>
    <!-- 3 joyful rising figures behind roof -->
    <circle cx="44.2" cy="68.8" r="2.6" fill="url(#ic_gail_gas_amber)"/>
    <path d="M36.4 68.8 C40.4 71.2 44.0 73.6 47.2 76.2 L44.6 77.8 C41.6 75.4 39.2 73.0 36.4 68.8 Z" fill="url(#ic_gail_gas_amber)"/>
    <path d="M44.2 72.2 C47.6 71.2 50.8 70.4 53.2 69.6 C50.4 72.4 47.6 74.6 45.6 76.4 Z" fill="url(#ic_gail_gas_amber)"/>
    <circle cx="59.2" cy="65.8" r="3.1" fill="url(#ic_gail_gas_forest)"/>
    <path d="M51.2 66.2 C54.8 68.2 57.8 70.0 59.6 72.4 C62.2 69.8 65.4 67.8 69.2 66.2 C65.8 69.4 62.6 72.0 60.0 74.8 C57.2 72.2 54.2 69.4 51.2 66.2 Z" fill="url(#ic_gail_gas_forest)"/>
    <circle cx="74.8" cy="68.8" r="2.6" fill="url(#ic_gail_gas_lime)"/>
    <path d="M82.4 68.8 C78.6 71.4 75.2 74.0 72.0 76.8 L74.4 78.2 C77.4 75.6 79.8 73.0 82.4 68.8 Z" fill="url(#ic_gail_gas_lime)"/>
    <path d="M74.4 72.4 C71.0 71.2 68.2 70.4 65.8 69.6 C68.4 72.4 71.0 74.6 73.0 76.4 Z" fill="url(#ic_gail_gas_lime)"/>
    <!-- Pitched-roof house with 4-pane window & chimney -->
    <polygon points="46.0,80.4 60.0,69.8 74.0,80.4 71.2,80.4 71.2,87.8 48.8,87.8 48.8,80.4" fill="url(#ic_gail_gas_forest)"/>
    <rect x="68.6" y="72.4" width="2.4" height="5.2" fill="url(#ic_gail_gas_forest)"/>
    <rect x="57.0" y="79.2" width="2.6" height="2.6" rx="0.2" fill="#FFFFFF" opacity="0.95"/>
    <rect x="60.4" y="79.2" width="2.6" height="2.6" rx="0.2" fill="#FFFFFF" opacity="0.95"/>
    <rect x="57.0" y="82.6" width="2.6" height="2.6" rx="0.2" fill="#FFFFFF" opacity="0.95"/>
    <rect x="60.4" y="82.6" width="2.6" height="2.6" rx="0.2" fill="#FFFFFF" opacity="0.95"/>
    <!-- Twin cradling green leaves & curved stem -->
    <path d="M47.8 89.2 C40.2 88.8 36.2 82.6 36.4 76.0 C42.8 77.2 47.4 81.8 47.8 89.2 Z" fill="url(#ic_gail_gas_lime)"/>
    <path d="M72.2 89.2 C79.8 88.8 83.8 82.6 83.6 76.0 C77.2 77.2 72.6 81.8 72.2 89.2 Z" fill="url(#ic_gail_gas_lime)"/>
    <path d="M44.2 88.4 C50.8 94.8 69.2 94.8 75.8 88.4" fill="none" stroke="url(#ic_gail_gas_forest)" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_gail_gas_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_gail_gas_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_gail_gas_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_gail_gas_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_gail_gas_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_gail_gas_outerRim)" stroke-width="1.7"/>
</svg>`
  }
];
