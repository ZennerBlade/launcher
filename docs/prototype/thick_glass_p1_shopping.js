/* ============================================================================
 * Obsidian Launcher — Theme #1: Encased Thick Glass
 * Page 1 — Shopping Shelf Icon Pack (17 Hand-Crafted Physical Optical Glass SVGs)
 *
 * Schema per entry:
 *   { id, pkg, name, group, folder, tintName, tintHex, causticHex, notes, svg }
 *
 * Group: "shopping" (17)
 * Folders: "Shopping" (3), "Clothes" (10), "Beauty" (3), null (1)
 * All SVG <defs> IDs are uniquely prefixed with ic_<id>_.
 * ============================================================================ */

window.THICK_GLASS_P1_SHOPPING = [
  /* --------------------------------------------------------------------------
   * 1. Amazon — Folder: Shopping
   * ------------------------------------------------------------------------ */
  {
    id: "amazon",
    pkg: "in.amazon.mShop.android.shopping",
    name: "Amazon",
    group: "shopping",
    folder: "Shopping",
    tintName: "Squid-Ink Amber Glass",
    tintHex: "#232F3E",
    causticHex: "#FF9900",
    notes: "Deep translucent Amazon Squid-Ink obsidian glass block infused with a warm amber internal bloom, sculpted porcelain-white lowercase 'a' emblem, signature glossy Amazon orange (#FF9900) smile arrow, and golden-amber floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_amazon_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_amazon_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FF9900" stop-opacity="0.62"/>
      <stop offset="54%" stop-color="#F59E0B" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#FF9900" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_amazon_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0B111A" stop-opacity="0.40"/>
      <stop offset="70%" stop-color="#0B111A" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#0B111A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_amazon_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#1A2431" stop-opacity="0.93"/>
      <stop offset="38%" stop-color="#232F3E" stop-opacity="0.89"/>
      <stop offset="74%" stop-color="#2F3F52" stop-opacity="0.90"/>
      <stop offset="100%" stop-color="#17202B" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="ic_amazon_bloom" cx="74%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FF9900" stop-opacity="0.42"/>
      <stop offset="48%" stop-color="#F59E0B" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0.20"/>
    </radialGradient>
    <linearGradient id="ic_amazon_letter" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="62%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <linearGradient id="ic_amazon_smile" x1="8%" y1="18%" x2="92%" y2="82%">
      <stop offset="0%" stop-color="#FBBF24"/>
      <stop offset="48%" stop-color="#FF9900"/>
      <stop offset="100%" stop-color="#EA580C"/>
    </linearGradient>
    <linearGradient id="ic_amazon_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_amazon_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#0B111A" stop-opacity="0.84"/>
      <stop offset="36%" stop-color="#475569" stop-opacity="0.60"/>
      <stop offset="72%" stop-color="#FCD34D" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_amazon_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="32%" stop-color="#94A3B8" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#FF9900" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_amazon_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0B111A" stop-opacity="0.38"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FEF3C7" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_amazon_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_amazon_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_amazon_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_amazon_contact)"/>
  <g clip-path="url(#ic_amazon_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_amazon_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_amazon_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.06"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0F172A" stroke-opacity="0.38" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_amazon_gshadow)" opacity="0.52">
      <path fill-rule="evenodd" d="M46.5 36.2 C50.5 30.8 56.2 28.4 62.6 28.4 C71.8 28.4 76.2 33.4 76.2 42.2 L76.2 58.8 C76.2 61.6 76.8 63.6 78.4 65.2 L71.2 68.2 C69.4 66.8 68.4 65.2 67.8 63.2 C64.2 66.6 59.4 68.4 53.8 68.4 C46.4 68.4 41.2 63.8 41.2 56.8 C41.2 49.0 47.4 44.8 58.6 44.4 L66.6 44.1 L66.6 42.0 C66.6 37.6 64.2 35.4 59.8 35.4 C56.2 35.4 53.4 37.0 51.6 39.8 Z M66.6 50.2 L59.4 50.5 C53.4 50.8 50.4 52.8 50.4 56.4 C50.4 59.8 52.8 61.8 56.6 61.8 C62.2 61.8 66.6 58.2 66.6 52.8 Z" fill="#05080F"/>
      <path d="M26.5 74.6 C44.5 85.4 68.5 86.2 85.8 75.8 C87.2 75.0 88.2 76.6 86.8 77.9 C70.8 91.6 43.2 91.8 25.0 77.2 C23.7 76.2 25.0 73.7 26.5 74.6 Z" fill="#05080F"/>
      <path d="M79.2 72.4 C84.5 71.2 90.2 71.4 92.2 72.8 C93.8 74.0 92.2 80.2 89.2 85.2 C88.4 86.4 86.6 85.8 87.0 84.2 C88.2 80.0 88.8 76.4 88.2 75.4 C87.4 74.4 83.4 74.4 79.4 74.8 C77.8 75.0 77.6 72.8 79.2 72.4 Z" fill="#05080F"/>
    </g>
    <path fill-rule="evenodd" d="M46.5 36.2 C50.5 30.8 56.2 28.4 62.6 28.4 C71.8 28.4 76.2 33.4 76.2 42.2 L76.2 58.8 C76.2 61.6 76.8 63.6 78.4 65.2 L71.2 68.2 C69.4 66.8 68.4 65.2 67.8 63.2 C64.2 66.6 59.4 68.4 53.8 68.4 C46.4 68.4 41.2 63.8 41.2 56.8 C41.2 49.0 47.4 44.8 58.6 44.4 L66.6 44.1 L66.6 42.0 C66.6 37.6 64.2 35.4 59.8 35.4 C56.2 35.4 53.4 37.0 51.6 39.8 Z M66.6 50.2 L59.4 50.5 C53.4 50.8 50.4 52.8 50.4 56.4 C50.4 59.8 52.8 61.8 56.6 61.8 C62.2 61.8 66.6 58.2 66.6 52.8 Z" fill="url(#ic_amazon_letter)" stroke="#FFFFFF" stroke-width="0.95" stroke-linejoin="round"/>
    <path d="M51 32.8 C54.5 30.6 58.5 30 62.6 30.2" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.90"/>
    <path d="M26.5 74.6 C44.5 85.4 68.5 86.2 85.8 75.8 C87.2 75.0 88.2 76.6 86.8 77.9 C70.8 91.6 43.2 91.8 25.0 77.2 C23.7 76.2 25.0 73.7 26.5 74.6 Z" fill="url(#ic_amazon_smile)" stroke="#FDE68A" stroke-width="0.9" stroke-opacity="0.84"/>
    <path d="M79.2 72.4 C84.5 71.2 90.2 71.4 92.2 72.8 C93.8 74.0 92.2 80.2 89.2 85.2 C88.4 86.4 86.6 85.8 87.0 84.2 C88.2 80.0 88.8 76.4 88.2 75.4 C87.4 74.4 83.4 74.4 79.4 74.8 C77.8 75.0 77.6 72.8 79.2 72.4 Z" fill="url(#ic_amazon_smile)" stroke="#FDE68A" stroke-width="0.85" stroke-opacity="0.84"/>
    <path d="M30 78.2 C47 87.2 67 87.4 82.5 79.2" fill="none" stroke="#FEF3C7" stroke-width="1.2" stroke-linecap="round" opacity="0.72"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_amazon_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_amazon_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_amazon_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_amazon_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_amazon_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_amazon_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 2. Flipkart — Folder: Shopping
   * ------------------------------------------------------------------------ */
  {
    id: "flipkart",
    pkg: "com.flipkart.android",
    name: "Flipkart",
    group: "shopping",
    folder: "Shopping",
    tintName: "Flipkart Vivid Yellow",
    tintHex: "#FFE11B",
    causticHex: "#FACC15",
    notes: "Iconic Flipkart vivid yellow (#FFE11B) thick molded crystal cube with a sculpted glossy Royal-Blue (#2874F0) shopping bag suspended inside carrying the signature italic yellow 'f' speed-streak emblem.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_flipkart_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_flipkart_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FACC15" stop-opacity="0.66"/>
      <stop offset="55%" stop-color="#FFE11B" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#FACC15" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_flipkart_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#713F12" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#713F12" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#713F12" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_flipkart_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.90"/>
      <stop offset="32%" stop-color="#FFE11B" stop-opacity="0.88"/>
      <stop offset="74%" stop-color="#FEF08A" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#FACC15" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_flipkart_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FEF9C3" stop-opacity="0.78"/>
      <stop offset="48%" stop-color="#FFE11B" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#B45309" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_flipkart_bag" x1="14%" y1="10%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="45%" stop-color="#2874F0"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <linearGradient id="ic_flipkart_fGlyph" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFBEB"/>
      <stop offset="48%" stop-color="#FFE11B"/>
      <stop offset="100%" stop-color="#FACC15"/>
    </linearGradient>
    <linearGradient id="ic_flipkart_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.66"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_flipkart_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#92400E" stop-opacity="0.70"/>
      <stop offset="34%" stop-color="#D97706" stop-opacity="0.52"/>
      <stop offset="70%" stop-color="#FEF08A" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_flipkart_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="28%" stop-color="#FEF08A" stop-opacity="0.62"/>
      <stop offset="66%" stop-color="#FACC15" stop-opacity="0.52"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_flipkart_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#92400E" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.66"/>
    </linearGradient>
    <filter id="ic_flipkart_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_flipkart_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_flipkart_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_flipkart_contact)"/>
  <g clip-path="url(#ic_flipkart_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_flipkart_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_flipkart_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.12"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#CA8A04" stroke-opacity="0.26" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_flipkart_gshadow)" opacity="0.38">
      <path d="M46.5 39 L46.5 33 C46.5 26.8 52.2 23 60 23 C67.8 23 73.5 26.8 73.5 33 L73.5 39" fill="none" stroke="#713F12" stroke-width="5.2" stroke-linecap="round"/>
      <rect x="30" y="38" width="60" height="51" rx="11" fill="#713F12"/>
    </g>
    <path d="M46.5 39 L46.5 33 C46.5 26.8 52.2 23 60 23 C67.8 23 73.5 26.8 73.5 33 L73.5 39" fill="none" stroke="url(#ic_flipkart_bag)" stroke-width="5.2" stroke-linecap="round"/>
    <path d="M48 34.5 C48 28.4 53 24.8 60 24.8 C64.2 24.8 67.8 26.2 70 28.6" fill="none" stroke="#93C5FD" stroke-width="1.3" stroke-linecap="round" opacity="0.86"/>
    <rect x="30" y="38" width="60" height="51" rx="11" fill="url(#ic_flipkart_bag)" stroke="#93C5FD" stroke-width="1.35" stroke-opacity="0.84"/>
    <path d="M38 40.6 L82 40.6" fill="none" stroke="#DBEAFE" stroke-width="1.5" stroke-linecap="round" opacity="0.72"/>
    <g transform="translate(1.8,2.6)" opacity="0.36">
      <path d="M74.5 46.8 L67.2 46.8 C60.4 46.8 56.6 50.2 55.2 56.6 L54.6 59.4 L48.2 59.4 L46.9 65.4 L53.3 65.4 L49.4 83.2 L57.4 83.2 L61.3 65.4 L68.6 65.4 L70.0 59.4 L62.6 59.4 L63.2 56.8 C63.8 54.0 65.4 52.8 68.5 52.8 L73.2 52.8 Z" fill="#0F172A"/>
      <path d="M37.5 55.0 L49.8 55.0 L48.8 58.6 L36.5 58.6 Z M35.5 62.6 L45.2 62.6 L44.2 66.2 L34.5 66.2 Z" fill="#0F172A"/>
    </g>
    <path d="M74.5 46.8 L67.2 46.8 C60.4 46.8 56.6 50.2 55.2 56.6 L54.6 59.4 L48.2 59.4 L46.9 65.4 L53.3 65.4 L49.4 83.2 L57.4 83.2 L61.3 65.4 L68.6 65.4 L70.0 59.4 L62.6 59.4 L63.2 56.8 C63.8 54.0 65.4 52.8 68.5 52.8 L73.2 52.8 Z" fill="url(#ic_flipkart_fGlyph)" stroke="#FFFFFF" stroke-width="0.9" stroke-linejoin="round"/>
    <path d="M37.5 55.0 L49.8 55.0 L48.8 58.6 L36.5 58.6 Z M35.5 62.6 L45.2 62.6 L44.2 66.2 L34.5 66.2 Z" fill="url(#ic_flipkart_fGlyph)" opacity="0.94"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_flipkart_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_flipkart_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_flipkart_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_flipkart_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_flipkart_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_flipkart_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 3. IKEA — Folder: Shopping
   * ------------------------------------------------------------------------ */
  {
    id: "ikea",
    pkg: "com.ingka.ikea.app",
    name: "IKEA",
    group: "shopping",
    folder: "Shopping",
    tintName: "IKEA Sunlit Yellow",
    tintHex: "#FFDA1A",
    causticHex: "#FACC15",
    notes: "Vivid IKEA Yellow (#FFDA1A) thick molded crystal glass squircle suspending the iconic Royal Blue (#0058A3) sculpted IKEA oval with bold yellow geometric vector 'IKEA' letterforms inside.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_ikea_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_ikea_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFDA1A" stop-opacity="0.66"/>
      <stop offset="55%" stop-color="#FACC15" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#FFDA1A" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_ikea_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#713F12" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#713F12" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#713F12" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_ikea_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.90"/>
      <stop offset="32%" stop-color="#FFDA1A" stop-opacity="0.88"/>
      <stop offset="74%" stop-color="#FEF08A" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#FACC15" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_ikea_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FEF9C3" stop-opacity="0.78"/>
      <stop offset="48%" stop-color="#FFDA1A" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#B45309" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_ikea_oval" x1="14%" y1="10%" x2="86%" y2="92%">
      <stop offset="0%" stop-color="#0070C9"/>
      <stop offset="48%" stop-color="#0058A3"/>
      <stop offset="100%" stop-color="#003E78"/>
    </linearGradient>
    <linearGradient id="ic_ikea_letters" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FEF9C3"/>
      <stop offset="46%" stop-color="#FFDA1A"/>
      <stop offset="100%" stop-color="#FACC15"/>
    </linearGradient>
    <linearGradient id="ic_ikea_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.66"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_ikea_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#92400E" stop-opacity="0.70"/>
      <stop offset="34%" stop-color="#D97706" stop-opacity="0.52"/>
      <stop offset="70%" stop-color="#FEF08A" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_ikea_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="28%" stop-color="#FEF08A" stop-opacity="0.62"/>
      <stop offset="66%" stop-color="#FFDA1A" stop-opacity="0.52"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_ikea_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#92400E" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.66"/>
    </linearGradient>
    <filter id="ic_ikea_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_ikea_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_ikea_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_ikea_contact)"/>
  <g clip-path="url(#ic_ikea_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_ikea_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_ikea_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.12"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#CA8A04" stroke-opacity="0.26" stroke-width="5"/>
    <g transform="translate(2.4,4.2)" filter="url(#ic_ikea_gshadow)" opacity="0.40">
      <ellipse cx="60" cy="60" rx="40.5" ry="23.5" fill="#713F12"/>
    </g>
    <ellipse cx="60" cy="60" rx="40.5" ry="23.5" fill="url(#ic_ikea_oval)" stroke="#60A5FA" stroke-width="1.35" stroke-opacity="0.82"/>
    <path d="M29 48.5 C37 40.5 48 38.2 60 38.2 C71 38.2 81 40.2 89 46.2" fill="none" stroke="#BFDBFE" stroke-width="1.4" stroke-linecap="round" opacity="0.68"/>
    <g transform="translate(1.4,2.0)" opacity="0.40">
      <path d="M29.5 50.5 H37.5 V53.4 H36.0 V66.6 H37.5 V69.5 H29.5 V66.6 H31.0 V53.4 H29.5 Z" fill="#001F3F"/>
      <path d="M40.5 50.5 H46.0 V57.8 L51.4 50.5 H57.0 L50.6 59.1 L57.5 69.5 H51.5 L46.9 62.2 L46.0 63.4 V69.5 H40.5 Z" fill="#001F3F"/>
      <path d="M59.5 50.5 H72.5 V54.5 H64.8 V57.9 H71.2 V61.8 H64.8 V65.5 H72.8 V69.5 H59.5 Z" fill="#001F3F"/>
      <path fill-rule="evenodd" d="M80.0 50.5 H85.0 L90.8 69.5 H85.4 L84.4 65.8 H80.6 L79.6 69.5 H74.2 Z M81.4 62.0 H83.6 L82.5 56.6 Z" fill="#001F3F"/>
    </g>
    <path d="M29.5 50.5 H37.5 V53.4 H36.0 V66.6 H37.5 V69.5 H29.5 V66.6 H31.0 V53.4 H29.5 Z" fill="url(#ic_ikea_letters)" stroke="#FEF9C3" stroke-width="0.55" stroke-opacity="0.88"/>
    <path d="M40.5 50.5 H46.0 V57.8 L51.4 50.5 H57.0 L50.6 59.1 L57.5 69.5 H51.5 L46.9 62.2 L46.0 63.4 V69.5 H40.5 Z" fill="url(#ic_ikea_letters)" stroke="#FEF9C3" stroke-width="0.55" stroke-opacity="0.88"/>
    <path d="M59.5 50.5 H72.5 V54.5 H64.8 V57.9 H71.2 V61.8 H64.8 V65.5 H72.8 V69.5 H59.5 Z" fill="url(#ic_ikea_letters)" stroke="#FEF9C3" stroke-width="0.55" stroke-opacity="0.88"/>
    <path fill-rule="evenodd" d="M80.0 50.5 H85.0 L90.8 69.5 H85.4 L84.4 65.8 H80.6 L79.6 69.5 H74.2 Z M81.4 62.0 H83.6 L82.5 56.6 Z" fill="url(#ic_ikea_letters)" stroke="#FEF9C3" stroke-width="0.55" stroke-opacity="0.88"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_ikea_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_ikea_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_ikea_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_ikea_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_ikea_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_ikea_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 4. Myntra — Folder: Clothes
   * ------------------------------------------------------------------------ */
  {
    id: "myntra",
    pkg: "com.myntra.android",
    name: "Myntra",
    group: "shopping",
    folder: "Clothes",
    tintName: "Transparent Crystal Glass",
    tintHex: "#E2E8F0",
    causticHex: "#F43F5E",
    notes: "True transparent crystal-clear glass cube (0.06–0.22 alpha, zero opaque white box, matching Maps & Play Store) suspending the iconic multi-color glossy folded-ribbon Myntra 'M' in hot magenta, coral-pink, tangerine-orange, and warm amber.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_myntra_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_myntra_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F43F5E" stop-opacity="0.52"/>
      <stop offset="52%" stop-color="#FB923C" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#F43F5E" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_myntra_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_myntra_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="36%" stop-color="#E2E8F0" stop-opacity="0.08"/>
      <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.18"/>
    </linearGradient>
    <radialGradient id="ic_myntra_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#FDA4AF" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.06"/>
    </radialGradient>
    <linearGradient id="ic_myntra_r1" x1="10%" y1="90%" x2="90%" y2="10%">
      <stop offset="0%" stop-color="#BE123C"/>
      <stop offset="50%" stop-color="#FF3F6C"/>
      <stop offset="100%" stop-color="#FB7185"/>
    </linearGradient>
    <linearGradient id="ic_myntra_r2" x1="10%" y1="10%" x2="90%" y2="90%">
      <stop offset="0%" stop-color="#FF3F6C"/>
      <stop offset="55%" stop-color="#EC4899"/>
      <stop offset="100%" stop-color="#DB2777"/>
    </linearGradient>
    <linearGradient id="ic_myntra_r3" x1="10%" y1="90%" x2="90%" y2="10%">
      <stop offset="0%" stop-color="#EA580C"/>
      <stop offset="52%" stop-color="#FF6B35"/>
      <stop offset="100%" stop-color="#FB923C"/>
    </linearGradient>
    <linearGradient id="ic_myntra_r4" x1="10%" y1="10%" x2="90%" y2="90%">
      <stop offset="0%" stop-color="#FBBF24"/>
      <stop offset="50%" stop-color="#F97316"/>
      <stop offset="100%" stop-color="#FF3F6C"/>
    </linearGradient>
    <linearGradient id="ic_myntra_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_myntra_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="72%" stop-color="#E2E8F0" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_myntra_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_myntra_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="ic_myntra_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_myntra_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_myntra_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_myntra_contact)"/>
  <g clip-path="url(#ic_myntra_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_myntra_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_myntra_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_myntra_gshadow)" opacity="0.34">
      <path d="M23.5 80.5 C26.2 66.2 31.8 49.0 37.8 39.2 C40.5 34.8 45.4 34.4 48.2 38.6 L60.0 58.6 L71.8 38.6 C74.6 34.4 79.5 34.8 82.2 39.2 C88.2 49.0 93.8 66.2 96.5 80.5 C97.2 84.4 93.8 87.2 90.0 86.2 L81.8 84.0 C79.0 83.2 77.2 80.8 76.6 77.6 L73.2 59.8 L64.2 74.8 C62.0 78.2 58.0 78.2 55.8 74.8 L46.8 59.8 L43.4 77.6 C42.8 80.8 41.0 83.2 38.2 84.0 L30.0 86.2 C26.2 87.2 22.8 84.4 23.5 80.5 Z" fill="#1E293B"/>
    </g>
    <path d="M23.5 80.5 C26.2 66.2 31.8 49.0 37.8 39.2 C40.5 34.8 45.4 34.4 48.2 38.6 L46.8 59.8 L43.4 77.6 C42.8 80.8 41.0 83.2 38.2 84.0 L30.0 86.2 C26.2 87.2 22.8 84.4 23.5 80.5 Z" fill="url(#ic_myntra_r1)" stroke="#FFFFFF" stroke-width="1.0" stroke-opacity="0.72"/>
    <path d="M37.8 39.2 C40.5 34.8 45.4 34.4 48.2 38.6 L64.4 66.0 C66.2 69.0 64.0 73.2 60.4 74.4 L55.8 74.8 L40.4 49.0 C37.2 43.8 36.2 41.8 37.8 39.2 Z" fill="url(#ic_myntra_r2)" stroke="#FFFFFF" stroke-width="1.0" stroke-opacity="0.72"/>
    <path d="M82.2 39.2 C79.5 34.8 74.6 34.4 71.8 38.6 L55.6 66.0 C53.8 69.0 56.0 73.2 59.6 74.4 L64.2 74.8 L79.6 49.0 C82.8 43.8 83.8 41.8 82.2 39.2 Z" fill="url(#ic_myntra_r3)" stroke="#FFFFFF" stroke-width="1.0" stroke-opacity="0.72"/>
    <path d="M96.5 80.5 C93.8 66.2 88.2 49.0 82.2 39.2 C79.5 34.8 74.6 34.4 71.8 38.6 L73.2 59.8 L76.6 77.6 C77.2 80.8 79.0 83.2 81.8 84.0 L90.0 86.2 C93.8 87.2 97.2 84.4 96.5 80.5 Z" fill="url(#ic_myntra_r4)" stroke="#FFFFFF" stroke-width="1.0" stroke-opacity="0.74"/>
    <path d="M55.6 66.0 L60.0 58.6 L64.4 66.0 L60.0 74.8 Z" fill="#9D174D" opacity="0.22"/>
    <path d="M27.6 75.0 C30.4 62.0 34.8 48.0 39.8 40.4" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.80"/>
    <path d="M74.4 40.6 C77.0 37.0 80.4 37.6 82.4 41.6" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.82"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_myntra_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.38" filter="url(#ic_myntra_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.26" filter="url(#ic_myntra_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_myntra_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_myntra_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_myntra_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 5. AJIO — Folder: Clothes
   * ------------------------------------------------------------------------ */
  {
    id: "ajio",
    pkg: "com.ril.ajio",
    name: "AJIO",
    group: "shopping",
    folder: "Clothes",
    tintName: "Obsidian Petrol-Graphite",
    tintHex: "#2C4152",
    causticHex: "#64748B",
    notes: "Sleek smoked AJIO petrol-graphite obsidian thick glass squircle (#111827 -> #2C4152) with crisp sculpted porcelain-white wide geometric 'AJIO' vector monogram floating inside.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_ajio_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_ajio_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#64748B" stop-opacity="0.54"/>
      <stop offset="55%" stop-color="#94A3B8" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_ajio_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.42"/>
      <stop offset="70%" stop-color="#020617" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_ajio_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#111827" stop-opacity="0.95"/>
      <stop offset="40%" stop-color="#223242" stop-opacity="0.91"/>
      <stop offset="76%" stop-color="#2C4152" stop-opacity="0.91"/>
      <stop offset="100%" stop-color="#15202B" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="ic_ajio_bloom" cx="76%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.34"/>
      <stop offset="50%" stop-color="#475569" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0.22"/>
    </radialGradient>
    <linearGradient id="ic_ajio_glyph" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#F1F5F9"/>
      <stop offset="100%" stop-color="#CBD5E1"/>
    </linearGradient>
    <linearGradient id="ic_ajio_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.56"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_ajio_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.86"/>
      <stop offset="34%" stop-color="#475569" stop-opacity="0.62"/>
      <stop offset="70%" stop-color="#CBD5E1" stop-opacity="0.76"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_ajio_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="30%" stop-color="#94A3B8" stop-opacity="0.50"/>
      <stop offset="66%" stop-color="#64748B" stop-opacity="0.44"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_ajio_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.40"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#E2E8F0" stop-opacity="0.56"/>
    </linearGradient>
    <filter id="ic_ajio_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_ajio_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_ajio_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_ajio_contact)"/>
  <g clip-path="url(#ic_ajio_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_ajio_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_ajio_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.06"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0F172A" stroke-opacity="0.38" stroke-width="5"/>
    <g transform="translate(2.2,3.8)" filter="url(#ic_ajio_gshadow)" opacity="0.54">
      <path d="M23.0 71.0 L31.2 49.0 L39.4 71.0 M25.8 64.0 L36.6 64.0" fill="none" stroke="#020617" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M55.2 49.0 L55.2 63.4 C55.2 68.2 52.0 71.2 47.6 71.2 C45.2 71.2 43.2 70.2 42.0 68.8" fill="none" stroke="#020617" stroke-width="3.8" stroke-linecap="round"/>
      <line x1="65.2" y1="49.0" x2="65.2" y2="71.0" stroke="#020617" stroke-width="3.8" stroke-linecap="round"/>
      <circle cx="85.2" cy="60.0" r="10.4" fill="none" stroke="#020617" stroke-width="3.8"/>
    </g>
    <path d="M23.0 71.0 L31.2 49.0 L39.4 71.0 M25.8 64.0 L36.6 64.0" fill="none" stroke="url(#ic_ajio_glyph)" stroke-width="3.7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M55.2 49.0 L55.2 63.4 C55.2 68.2 52.0 71.2 47.6 71.2 C45.2 71.2 43.2 70.2 42.0 68.8" fill="none" stroke="url(#ic_ajio_glyph)" stroke-width="3.7" stroke-linecap="round"/>
    <line x1="65.2" y1="49.0" x2="65.2" y2="71.0" stroke="url(#ic_ajio_glyph)" stroke-width="3.7" stroke-linecap="round"/>
    <circle cx="85.2" cy="60.0" r="10.4" fill="none" stroke="url(#ic_ajio_glyph)" stroke-width="3.7"/>
    <path d="M77.5 53.2 A10.4 10.4 0 0 1 91.8 52.0" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" opacity="0.88"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_ajio_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_ajio_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_ajio_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_ajio_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_ajio_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_ajio_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 6. H&M — Folder: Clothes
   * ------------------------------------------------------------------------ */
  {
    id: "hm",
    pkg: "com.hm.goe",
    name: "H&M",
    group: "shopping",
    folder: "Clothes",
    tintName: "H&M Crimson-Red",
    tintHex: "#E50010",
    causticHex: "#E50010",
    notes: "Signature H&M Crimson-Red (#E50010) thick molded crystal cube with an expressive sculpted porcelain-white brush-script 'H&M' vector monogram floating inside with ruby depth shadows.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_hm_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_hm_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E50010" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#EF4444" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#E50010" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_hm_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#450A0A" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#450A0A" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#450A0A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_hm_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#B91C1C" stop-opacity="0.93"/>
      <stop offset="38%" stop-color="#E50010" stop-opacity="0.88"/>
      <stop offset="74%" stop-color="#F43F5E" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#DC2626" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_hm_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FECACA" stop-opacity="0.66"/>
      <stop offset="48%" stop-color="#F87171" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#7F1D1D" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_hm_glyph" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#FFF5F5"/>
      <stop offset="100%" stop-color="#FEE2E2"/>
    </linearGradient>
    <linearGradient id="ic_hm_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_hm_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#7F1D1D" stop-opacity="0.78"/>
      <stop offset="34%" stop-color="#DC2626" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#FCA5A5" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_hm_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#FECACA" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#F87171" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_hm_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#7F1D1D" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_hm_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_hm_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_hm_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_hm_contact)"/>
  <g clip-path="url(#ic_hm_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_hm_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_hm_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.09"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#991B1B" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_hm_gshadow)" opacity="0.44">
      <path d="M23.5 79.8 C27.2 66.0 31.8 50.6 35.6 38.2 C36.6 35.2 41.8 35.4 41.2 38.8 L37.2 55.6 L47.2 53.0 L51.0 39.2 C51.8 36.2 56.8 36.8 56.0 40.2 L46.2 76.4 C45.4 79.6 40.4 79.0 41.2 75.8 L45.6 58.6 L35.6 61.2 L30.6 80.2 C29.8 83.4 22.8 83.0 23.5 79.8 Z" fill="#450A0A"/>
      <path d="M62.4 72.2 C57.2 75.6 51.0 74.6 50.6 69.8 C50.3 66.2 53.4 63.4 56.8 61.8 C55.2 59.8 54.8 57.0 56.6 54.6 C58.6 52.0 62.6 52.4 63.4 55.4 C64.0 57.6 62.2 59.8 59.4 61.6 L62.0 65.2 L64.4 61.8 L67.2 63.4 L63.8 67.8 L66.6 71.2 L63.6 73.4 Z M57.4 64.2 C55.0 65.6 53.8 67.4 54.2 69.4 C54.6 71.4 57.6 71.8 60.4 69.4 Z" fill-rule="evenodd" fill="#450A0A"/>
      <path d="M65.8 78.6 C69.2 65.2 73.4 49.4 76.6 38.8 C77.6 35.4 82.8 35.8 82.6 39.4 L82.2 56.8 L92.6 39.6 C94.4 36.6 99.6 37.8 98.4 41.6 L88.2 78.8 C87.4 82.0 82.2 81.4 83.0 78.0 L90.6 50.8 L80.8 66.4 C79.4 68.6 76.6 68.0 76.6 65.2 L77.0 51.6 L71.4 79.0 C70.6 82.2 65.0 81.8 65.8 78.6 Z" fill="#450A0A"/>
    </g>
    <path d="M23.5 79.8 C27.2 66.0 31.8 50.6 35.6 38.2 C36.6 35.2 41.8 35.4 41.2 38.8 L37.2 55.6 L47.2 53.0 L51.0 39.2 C51.8 36.2 56.8 36.8 56.0 40.2 L46.2 76.4 C45.4 79.6 40.4 79.0 41.2 75.8 L45.6 58.6 L35.6 61.2 L30.6 80.2 C29.8 83.4 22.8 83.0 23.5 79.8 Z" fill="url(#ic_hm_glyph)" stroke="#FFFFFF" stroke-width="0.9" stroke-linejoin="round"/>
    <path d="M62.4 72.2 C57.2 75.6 51.0 74.6 50.6 69.8 C50.3 66.2 53.4 63.4 56.8 61.8 C55.2 59.8 54.8 57.0 56.6 54.6 C58.6 52.0 62.6 52.4 63.4 55.4 C64.0 57.6 62.2 59.8 59.4 61.6 L62.0 65.2 L64.4 61.8 L67.2 63.4 L63.8 67.8 L66.6 71.2 L63.6 73.4 Z M57.4 64.2 C55.0 65.6 53.8 67.4 54.2 69.4 C54.6 71.4 57.6 71.8 60.4 69.4 Z" fill-rule="evenodd" fill="url(#ic_hm_glyph)" stroke="#FFFFFF" stroke-width="0.7" stroke-linejoin="round"/>
    <path d="M65.8 78.6 C69.2 65.2 73.4 49.4 76.6 38.8 C77.6 35.4 82.8 35.8 82.6 39.4 L82.2 56.8 L92.6 39.6 C94.4 36.6 99.6 37.8 98.4 41.6 L88.2 78.8 C87.4 82.0 82.2 81.4 83.0 78.0 L90.6 50.8 L80.8 66.4 C79.4 68.6 76.6 68.0 76.6 65.2 L77.0 51.6 L71.4 79.0 C70.6 82.2 65.0 81.8 65.8 78.6 Z" fill="url(#ic_hm_glyph)" stroke="#FFFFFF" stroke-width="0.9" stroke-linejoin="round"/>
    <path d="M26 60.5 C34 57.8 44 55.2 52 53.6" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.88"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_hm_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_hm_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_hm_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_hm_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_hm_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_hm_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 7. ZARA — Folder: Clothes
   * ------------------------------------------------------------------------ */
  {
    id: "zara",
    pkg: "com.inditex.zara",
    name: "ZARA",
    group: "shopping",
    folder: "Clothes",
    tintName: "Editorial Obsidian-Noir",
    tintHex: "#0F1014",
    causticHex: "#94A3B8",
    notes: "Editorial deep obsidian-noir (#0F1014 -> #23252C) thick molded crystal glass squircle with ultra-refined high-contrast Didone serifed white 'ZARA' vector letterforms suspended inside.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_zara_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_zara_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.48"/>
      <stop offset="55%" stop-color="#CBD5E1" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_zara_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.44"/>
      <stop offset="70%" stop-color="#000000" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_zara_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#0F1014" stop-opacity="0.96"/>
      <stop offset="40%" stop-color="#1A1C22" stop-opacity="0.93"/>
      <stop offset="76%" stop-color="#23252C" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#0C0D11" stop-opacity="0.97"/>
    </linearGradient>
    <radialGradient id="ic_zara_bloom" cx="76%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#CBD5E1" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#64748B" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.22"/>
    </radialGradient>
    <linearGradient id="ic_zara_glyph" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="62%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <linearGradient id="ic_zara_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_zara_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.88"/>
      <stop offset="34%" stop-color="#4B5563" stop-opacity="0.62"/>
      <stop offset="70%" stop-color="#D1D5DB" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_zara_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="30%" stop-color="#9CA3AF" stop-opacity="0.48"/>
      <stop offset="66%" stop-color="#6B7280" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_zara_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.42"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#F3F4F6" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_zara_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_zara_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_zara_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_zara_contact)"/>
  <g clip-path="url(#ic_zara_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_zara_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_zara_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.05"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#000000" stroke-opacity="0.40" stroke-width="5"/>
    <g transform="translate(2.0,3.6)" filter="url(#ic_zara_gshadow)" opacity="0.56">
      <path d="M21.5 47.0 H39.2 L26.2 71.2 H36.0 C37.8 71.2 38.8 69.8 39.4 67.2 H40.5 L39.8 73.0 H20.8 L33.8 48.8 H25.0 C23.2 48.8 22.2 50.2 21.8 52.6 H20.7 Z" fill="#000000"/>
      <path fill-rule="evenodd" d="M47.8 46.6 H49.6 L58.8 71.6 H60.6 V73.0 H51.2 V71.6 H53.4 L51.0 64.6 H43.0 L40.5 71.6 H43.2 V73.0 H37.4 V71.6 H39.0 Z M43.6 63.0 H50.4 L47.0 52.8 Z" fill="#000000"/>
      <path fill-rule="evenodd" d="M58.4 47.0 H68.8 C73.6 47.0 76.8 49.4 76.8 53.4 C76.8 57.0 74.2 59.4 70.0 60.0 L76.0 70.8 C76.6 71.8 77.6 71.8 78.6 71.6 V73.0 H72.6 L66.0 60.4 H64.2 V71.6 H66.4 V73.0 H58.4 V71.6 H60.4 V48.4 H58.4 Z M64.2 48.6 V58.8 H67.8 C70.8 58.8 72.4 56.8 72.4 53.6 C72.4 50.2 70.8 48.6 67.6 48.6 Z" fill="#000000"/>
      <path fill-rule="evenodd" d="M86.2 46.6 H88.0 L97.2 71.6 H99.0 V73.0 H89.6 V71.6 H91.8 L89.4 64.6 H81.4 L78.9 71.6 H81.6 V73.0 H75.8 V71.6 H77.4 Z M82.0 63.0 H88.8 L85.4 52.8 Z" fill="#000000"/>
    </g>
    <path d="M21.5 47.0 H39.2 L26.2 71.2 H36.0 C37.8 71.2 38.8 69.8 39.4 67.2 H40.5 L39.8 73.0 H20.8 L33.8 48.8 H25.0 C23.2 48.8 22.2 50.2 21.8 52.6 H20.7 Z" fill="url(#ic_zara_glyph)"/>
    <path fill-rule="evenodd" d="M47.8 46.6 H49.6 L58.8 71.6 H60.6 V73.0 H51.2 V71.6 H53.4 L51.0 64.6 H43.0 L40.5 71.6 H43.2 V73.0 H37.4 V71.6 H39.0 Z M43.6 63.0 H50.4 L47.0 52.8 Z" fill="url(#ic_zara_glyph)"/>
    <path fill-rule="evenodd" d="M58.4 47.0 H68.8 C73.6 47.0 76.8 49.4 76.8 53.4 C76.8 57.0 74.2 59.4 70.0 60.0 L76.0 70.8 C76.6 71.8 77.6 71.8 78.6 71.6 V73.0 H72.6 L66.0 60.4 H64.2 V71.6 H66.4 V73.0 H58.4 V71.6 H60.4 V48.4 H58.4 Z M64.2 48.6 V58.8 H67.8 C70.8 58.8 72.4 56.8 72.4 53.6 C72.4 50.2 70.8 48.6 67.6 48.6 Z" fill="url(#ic_zara_glyph)"/>
    <path fill-rule="evenodd" d="M86.2 46.6 H88.0 L97.2 71.6 H99.0 V73.0 H89.6 V71.6 H91.8 L89.4 64.6 H81.4 L78.9 71.6 H81.6 V73.0 H75.8 V71.6 H77.4 Z M82.0 63.0 H88.8 L85.4 52.8 Z" fill="url(#ic_zara_glyph)"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_zara_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_zara_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_zara_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_zara_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_zara_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_zara_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 8. Lifestyle — Folder: Clothes
   * ------------------------------------------------------------------------ */
  {
    id: "lifestyle",
    pkg: "com.applications.lifestyle",
    name: "Lifestyle",
    group: "shopping",
    folder: "Clothes",
    tintName: "Frosted Pearl Quartz",
    tintHex: "#E2E8F0",
    causticHex: "#CBD5E1",
    notes: "Faithful to com.applications.lifestyle.png inside thick molded frosted pearl-quartz glass (translucent silver-pearl sheen, never flat white) suspending razor-sharp obsidian-black geometric 'LIFESTYLE' uppercase vector typography.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_lifestyle_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_lifestyle_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#CBD5E1" stop-opacity="0.54"/>
      <stop offset="55%" stop-color="#94A3B8" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_lifestyle_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.30"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_lifestyle_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#F8FAFC" stop-opacity="0.82"/>
      <stop offset="38%" stop-color="#E2E8F0" stop-opacity="0.72"/>
      <stop offset="74%" stop-color="#F1F5F9" stop-opacity="0.76"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.86"/>
    </linearGradient>
    <radialGradient id="ic_lifestyle_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="50%" stop-color="#E2E8F0" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#64748B" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_lifestyle_ink" x1="22" y1="53" x2="99" y2="67" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0F172A"/>
      <stop offset="55%" stop-color="#1E293B"/>
      <stop offset="100%" stop-color="#020617"/>
    </linearGradient>
    <linearGradient id="ic_lifestyle_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_lifestyle_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#475569" stop-opacity="0.68"/>
      <stop offset="34%" stop-color="#94A3B8" stop-opacity="0.52"/>
      <stop offset="70%" stop-color="#E2E8F0" stop-opacity="0.80"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_lifestyle_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="30%" stop-color="#CBD5E1" stop-opacity="0.52"/>
      <stop offset="68%" stop-color="#E2E8F0" stop-opacity="0.60"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="ic_lifestyle_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.74"/>
    </linearGradient>
    <filter id="ic_lifestyle_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="1.8"/>
    </filter>
    <filter id="ic_lifestyle_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_lifestyle_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_lifestyle_contact)"/>
  <g clip-path="url(#ic_lifestyle_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_lifestyle_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_lifestyle_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.16"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#64748B" stroke-opacity="0.22" stroke-width="5"/>
    <g transform="translate(1.2,2.2)" filter="url(#ic_lifestyle_gshadow)" opacity="0.22" fill="none" stroke="#0F172A" stroke-width="2.1" stroke-linecap="square" stroke-linejoin="miter">
      <path d="M22.2 53.5 V66.5 H28.0"/>
      <rect x="30.75" y="52.45" width="2.1" height="15.1" fill="#0F172A" stroke="none"/>
      <path d="M36.0 66.5 V53.5 H41.8 M36.0 59.8 H41.0"/>
      <path d="M45.6 53.5 V66.5 H51.6 M45.6 53.5 H51.4 M45.6 59.8 H50.6"/>
      <path d="M60.8 55.6 C60.3 54.0 59.0 53.3 57.4 53.3 C55.6 53.3 54.4 54.4 54.4 56.1 C54.4 57.8 55.6 58.6 57.6 59.4 C59.8 60.2 61.2 61.1 61.2 63.1 C61.2 65.2 59.6 66.7 57.5 66.7 C55.4 66.7 54.1 65.6 53.8 63.8"/>
      <path d="M64.2 53.5 H71.4 M67.8 53.5 V66.5"/>
      <path d="M73.8 53.5 L77.4 59.8 L81.0 53.5 M77.4 59.8 V66.5"/>
      <path d="M84.4 53.5 V66.5 H90.2"/>
      <path d="M93.4 53.5 V66.5 H99.4 M93.4 53.5 H99.2 M93.4 59.8 H98.4"/>
    </g>
    <g fill="none" stroke="url(#ic_lifestyle_ink)" stroke-width="2.1" stroke-linecap="square" stroke-linejoin="miter">
      <path d="M22.2 53.5 V66.5 H28.0"/>
      <rect x="30.75" y="52.45" width="2.1" height="15.1" fill="url(#ic_lifestyle_ink)" stroke="none"/>
      <path d="M36.0 66.5 V53.5 H41.8 M36.0 59.8 H41.0"/>
      <path d="M45.6 53.5 V66.5 H51.6 M45.6 53.5 H51.4 M45.6 59.8 H50.6"/>
      <path d="M60.8 55.6 C60.3 54.0 59.0 53.3 57.4 53.3 C55.6 53.3 54.4 54.4 54.4 56.1 C54.4 57.8 55.6 58.6 57.6 59.4 C59.8 60.2 61.2 61.1 61.2 63.1 C61.2 65.2 59.6 66.7 57.5 66.7 C55.4 66.7 54.1 65.6 53.8 63.8"/>
      <path d="M64.2 53.5 H71.4 M67.8 53.5 V66.5"/>
      <path d="M73.8 53.5 L77.4 59.8 L81.0 53.5 M77.4 59.8 V66.5"/>
      <path d="M84.4 53.5 V66.5 H90.2"/>
      <path d="M93.4 53.5 V66.5 H99.4 M93.4 53.5 H99.2 M93.4 59.8 H98.4"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_lifestyle_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_lifestyle_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_lifestyle_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_lifestyle_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_lifestyle_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_lifestyle_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 9. HOUSE OF RARE — Folder: Clothes
   * ------------------------------------------------------------------------ */
  {
    id: "house_of_rare",
    pkg: "rarerabbit.android.app",
    name: "HOUSE OF RARE",
    group: "shopping",
    folder: "Clothes",
    tintName: "Warm Charcoal Obsidian",
    tintHex: "#2B2928",
    causticHex: "#A8A29E",
    notes: "Faithful to rarerabbit.android.app.png inside thick molded warm charcoal-obsidian crystal glass (#1E1C1B -> #2E2C2A) with refined wide-tracked geometric ivory-white 'RARE' vector letterforms suspended inside.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_house_of_rare_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_house_of_rare_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#A8A29E" stop-opacity="0.50"/>
      <stop offset="55%" stop-color="#78716C" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#A8A29E" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_house_of_rare_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0C0A09" stop-opacity="0.42"/>
      <stop offset="70%" stop-color="#0C0A09" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#0C0A09" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_house_of_rare_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#1E1C1B" stop-opacity="0.95"/>
      <stop offset="40%" stop-color="#2B2928" stop-opacity="0.91"/>
      <stop offset="76%" stop-color="#383533" stop-opacity="0.91"/>
      <stop offset="100%" stop-color="#1C1A19" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="ic_house_of_rare_bloom" cx="76%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#D6D3D1" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#78716C" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#0C0A09" stop-opacity="0.22"/>
    </radialGradient>
    <linearGradient id="ic_house_of_rare_glyph" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#FAFAF9"/>
      <stop offset="100%" stop-color="#E7E5E4"/>
    </linearGradient>
    <linearGradient id="ic_house_of_rare_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_house_of_rare_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#0C0A09" stop-opacity="0.86"/>
      <stop offset="34%" stop-color="#57534E" stop-opacity="0.60"/>
      <stop offset="70%" stop-color="#D6D3D1" stop-opacity="0.76"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_house_of_rare_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="30%" stop-color="#A8A29E" stop-opacity="0.48"/>
      <stop offset="66%" stop-color="#78716C" stop-opacity="0.44"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_house_of_rare_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0C0A09" stop-opacity="0.40"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#F5F5F4" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_house_of_rare_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_house_of_rare_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_house_of_rare_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_house_of_rare_contact)"/>
  <g clip-path="url(#ic_house_of_rare_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_house_of_rare_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_house_of_rare_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.06"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0C0A09" stroke-opacity="0.38" stroke-width="5"/>
    <g transform="translate(2.0,3.6)" filter="url(#ic_house_of_rare_gshadow)" opacity="0.54">
      <path fill-rule="evenodd" d="M24.8 49.0 H31.6 C36.2 49.0 39.0 51.4 39.0 55.2 C39.0 58.6 36.8 60.8 33.2 61.3 L39.8 71.0 H36.2 L30.0 61.5 H27.7 V71.0 H24.8 Z M27.7 51.6 V59.0 H31.4 C34.4 59.0 36.1 57.5 36.1 55.2 C36.1 53.0 34.4 51.6 31.4 51.6 Z" fill="#0C0A09"/>
      <path fill-rule="evenodd" d="M49.6 48.6 H51.8 L60.4 71.0 H57.3 L55.0 64.8 H46.4 L44.1 71.0 H41.0 Z M47.4 62.2 H54.0 L50.7 53.0 Z" fill="#0C0A09"/>
      <path fill-rule="evenodd" d="M63.6 49.0 H70.4 C75.0 49.0 77.8 51.4 77.8 55.2 C77.8 58.6 75.6 60.8 72.0 61.3 L78.6 71.0 H75.0 L68.8 61.5 H66.5 V71.0 H63.6 Z M66.5 51.6 V59.0 H70.2 C73.2 59.0 74.9 57.5 74.9 55.2 C74.9 53.0 73.2 51.6 70.2 51.6 Z" fill="#0C0A09"/>
      <path d="M82.4 49.0 H95.2 V51.6 H85.3 V58.4 H94.4 V61.0 H85.3 V68.4 H95.2 V71.0 H82.4 Z" fill="#0C0A09"/>
    </g>
    <path fill-rule="evenodd" d="M24.8 49.0 H31.6 C36.2 49.0 39.0 51.4 39.0 55.2 C39.0 58.6 36.8 60.8 33.2 61.3 L39.8 71.0 H36.2 L30.0 61.5 H27.7 V71.0 H24.8 Z M27.7 51.6 V59.0 H31.4 C34.4 59.0 36.1 57.5 36.1 55.2 C36.1 53.0 34.4 51.6 31.4 51.6 Z" fill="url(#ic_house_of_rare_glyph)"/>
    <path fill-rule="evenodd" d="M49.6 48.6 H51.8 L60.4 71.0 H57.3 L55.0 64.8 H46.4 L44.1 71.0 H41.0 Z M47.4 62.2 H54.0 L50.7 53.0 Z" fill="url(#ic_house_of_rare_glyph)"/>
    <path fill-rule="evenodd" d="M63.6 49.0 H70.4 C75.0 49.0 77.8 51.4 77.8 55.2 C77.8 58.6 75.6 60.8 72.0 61.3 L78.6 71.0 H75.0 L68.8 61.5 H66.5 V71.0 H63.6 Z M66.5 51.6 V59.0 H70.2 C73.2 59.0 74.9 57.5 74.9 55.2 C74.9 53.0 73.2 51.6 70.2 51.6 Z" fill="url(#ic_house_of_rare_glyph)"/>
    <path d="M82.4 49.0 H95.2 V51.6 H85.3 V58.4 H94.4 V61.0 H85.3 V68.4 H95.2 V71.0 H82.4 Z" fill="url(#ic_house_of_rare_glyph)"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_house_of_rare_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_house_of_rare_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_house_of_rare_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_house_of_rare_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_house_of_rare_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_house_of_rare_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 10. UNIQLO — Folder: Clothes
   * ------------------------------------------------------------------------ */
  {
    id: "uniqlo",
    pkg: "com.uniqlo.in.catalogue",
    name: "UNIQLO",
    group: "shopping",
    folder: "Clothes",
    tintName: "UNIQLO Ruby-Red",
    tintHex: "#ED1C24",
    causticHex: "#ED1C24",
    notes: "Iconic UNIQLO Red (#ED1C24) thick molded crystal glass cube suspending bold sculpted porcelain-white 2x3 geometric block 'UNI / QLO' vector letterforms.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_uniqlo_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_uniqlo_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ED1C24" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#F87171" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#ED1C24" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_uniqlo_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#450A0A" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#450A0A" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#450A0A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_uniqlo_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#C8141B" stop-opacity="0.93"/>
      <stop offset="38%" stop-color="#ED1C24" stop-opacity="0.88"/>
      <stop offset="74%" stop-color="#F43F5E" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#DC2626" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_uniqlo_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FECACA" stop-opacity="0.68"/>
      <stop offset="48%" stop-color="#F87171" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#7F1D1D" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_uniqlo_glyph" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#FFF5F5"/>
      <stop offset="100%" stop-color="#FEE2E2"/>
    </linearGradient>
    <linearGradient id="ic_uniqlo_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_uniqlo_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#7F1D1D" stop-opacity="0.78"/>
      <stop offset="34%" stop-color="#DC2626" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#FCA5A5" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_uniqlo_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#FECACA" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#F87171" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_uniqlo_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#7F1D1D" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_uniqlo_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_uniqlo_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_uniqlo_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_uniqlo_contact)"/>
  <g clip-path="url(#ic_uniqlo_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_uniqlo_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_uniqlo_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.09"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#991B1B" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.2,3.8)" filter="url(#ic_uniqlo_gshadow)" opacity="0.44" fill="none" stroke="#450A0A" stroke-width="4.4" stroke-linecap="square" stroke-linejoin="miter">
      <path d="M29.2 31.2 V46.8 C29.2 50.8 31.8 53.2 35.8 53.2 C39.8 53.2 42.4 50.8 42.4 46.8 V31.2"/>
      <path d="M53.4 53.2 V31.2 L66.6 53.2 V31.2"/>
      <path d="M77.6 31.2 H90.8 M84.2 31.2 V53.2 M77.6 53.2 H90.8"/>
      <rect x="29.2" y="66.8" width="13.2" height="22.0" rx="4.6"/>
      <path d="M38.2 83.2 L44.4 90.4"/>
      <path d="M53.4 66.8 V88.8 H66.8"/>
      <rect x="77.6" y="66.8" width="13.2" height="22.0" rx="4.6"/>
    </g>
    <g fill="none" stroke="url(#ic_uniqlo_glyph)" stroke-width="4.3" stroke-linecap="square" stroke-linejoin="miter">
      <path d="M29.2 31.2 V46.8 C29.2 50.8 31.8 53.2 35.8 53.2 C39.8 53.2 42.4 50.8 42.4 46.8 V31.2"/>
      <path d="M53.4 53.2 V31.2 L66.6 53.2 V31.2"/>
      <path d="M77.6 31.2 H90.8 M84.2 31.2 V53.2 M77.6 53.2 H90.8"/>
      <rect x="29.2" y="66.8" width="13.2" height="22.0" rx="4.6"/>
      <path d="M38.2 83.2 L44.4 90.4"/>
      <path d="M53.4 66.8 V88.8 H66.8"/>
      <rect x="77.6" y="66.8" width="13.2" height="22.0" rx="4.6"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_uniqlo_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_uniqlo_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_uniqlo_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_uniqlo_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_uniqlo_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_uniqlo_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 11. SNITCH — Folder: Clothes
   * ------------------------------------------------------------------------ */
  {
    id: "snitch",
    pkg: "co.shopney.snitch",
    name: "SNITCH",
    group: "shopping",
    folder: "Clothes",
    tintName: "Jet Obsidian Glass",
    tintHex: "#0D0E12",
    causticHex: "#94A3B8",
    notes: "Faithful to co.shopney.snitch.png inside deep jet-obsidian thick molded glass (#0D0E12 -> #181A20) suspending the crisp white sculptural dual-S interlocking hashtag knot emblem.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_snitch_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_snitch_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.50"/>
      <stop offset="55%" stop-color="#CBD5E1" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_snitch_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.44"/>
      <stop offset="70%" stop-color="#000000" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_snitch_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#0D0E12" stop-opacity="0.96"/>
      <stop offset="40%" stop-color="#171920" stop-opacity="0.93"/>
      <stop offset="76%" stop-color="#22252F" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#090A0D" stop-opacity="0.97"/>
    </linearGradient>
    <radialGradient id="ic_snitch_bloom" cx="76%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#CBD5E1" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#64748B" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.24"/>
    </radialGradient>
    <linearGradient id="ic_snitch_glyph" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <linearGradient id="ic_snitch_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_snitch_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.88"/>
      <stop offset="34%" stop-color="#475569" stop-opacity="0.62"/>
      <stop offset="70%" stop-color="#CBD5E1" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_snitch_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="30%" stop-color="#94A3B8" stop-opacity="0.48"/>
      <stop offset="66%" stop-color="#64748B" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_snitch_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.42"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#E2E8F0" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_snitch_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_snitch_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_snitch_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_snitch_contact)"/>
  <g clip-path="url(#ic_snitch_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_snitch_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_snitch_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.05"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#000000" stroke-opacity="0.40" stroke-width="5"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_snitch_gshadow)" opacity="0.56" fill="none" stroke="#000000" stroke-width="4.4" stroke-linecap="butt">
      <path d="M43.0 27.0 L43.0 84.5 A8.5 8.5 0 0 0 60.0 84.5 L60.0 35.5 A8.5 8.5 0 0 1 77.0 35.5 L77.0 93.0"/>
      <path d="M27.0 77.0 L84.5 77.0 A8.5 8.5 0 0 0 84.5 60.0 L35.5 60.0 A8.5 8.5 0 0 1 35.5 43.0 L93.0 43.0"/>
    </g>
    <g fill="none" stroke="url(#ic_snitch_glyph)" stroke-width="4.2" stroke-linecap="butt">
      <path d="M43.0 27.0 L43.0 84.5 A8.5 8.5 0 0 0 60.0 84.5 L60.0 35.5 A8.5 8.5 0 0 1 77.0 35.5 L77.0 93.0"/>
      <path d="M27.0 77.0 L84.5 77.0 A8.5 8.5 0 0 0 84.5 60.0 L35.5 60.0 A8.5 8.5 0 0 1 35.5 43.0 L93.0 43.0"/>
    </g>
    <path d="M60.6 34.8 A7.8 7.8 0 0 1 75.0 31.8" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" opacity="0.90"/>
    <path d="M34.8 43.6 A7.8 7.8 0 0 0 28.4 51.5" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.86"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_snitch_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_snitch_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_snitch_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_snitch_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_snitch_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_snitch_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 12. Tata CLiQ — Folder: Clothes
   * ------------------------------------------------------------------------ */
  {
    id: "tata_cliq",
    pkg: "com.tul.tatacliq",
    name: "Tata CLiQ",
    group: "shopping",
    folder: "Clothes",
    tintName: "Magenta-Violet Prism Glass",
    tintHex: "#A855F7",
    causticHex: "#EC4899",
    notes: "Faithful to com.tul.tatacliq.png inside thick molded magenta-to-indigo prism glass with the sweeping glossy translucent pearl teardrop panel carrying crisp 'TATA', rounded 'CLiQ' with its tilted magenta-indigo pill dot, and gradient 'FASHION' vector typography.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_tata_cliq_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_tata_cliq_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#EC4899" stop-opacity="0.58"/>
      <stop offset="52%" stop-color="#7C3AED" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#3B82F6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_tata_cliq_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B0764" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#3B0764" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#3B0764" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_tata_cliq_body" x1="8%" y1="8%" x2="92%" y2="92%">
      <stop offset="0%" stop-color="#EC008C" stop-opacity="0.94"/>
      <stop offset="46%" stop-color="#9333EA" stop-opacity="0.90"/>
      <stop offset="100%" stop-color="#4338CA" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_tata_cliq_bloom" cx="84%" cy="22%" r="60%">
      <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.56"/>
      <stop offset="52%" stop-color="#7C3AED" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#831843" stop-opacity="0.12"/>
    </radialGradient>
    <linearGradient id="ic_tata_cliq_leaf" x1="16%" y1="12%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="65%" stop-color="#F8FAFC" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#EEF2FF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_tata_cliq_fashion" x1="30" y1="78" x2="97" y2="78" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#EC008C"/>
      <stop offset="48%" stop-color="#8B5CF6"/>
      <stop offset="100%" stop-color="#0EA5E9"/>
    </linearGradient>
    <linearGradient id="ic_tata_cliq_dot" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#EC008C"/>
      <stop offset="100%" stop-color="#4F46E5"/>
    </linearGradient>
    <linearGradient id="ic_tata_cliq_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_tata_cliq_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#831843" stop-opacity="0.72"/>
      <stop offset="34%" stop-color="#7C3AED" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#C4B5FD" stop-opacity="0.76"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_tata_cliq_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#F5D0FE" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#93C5FD" stop-opacity="0.54"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_tata_cliq_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#3B0764" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.64"/>
    </linearGradient>
    <filter id="ic_tata_cliq_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.8"/>
    </filter>
    <filter id="ic_tata_cliq_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_tata_cliq_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_tata_cliq_contact)"/>
  <g clip-path="url(#ic_tata_cliq_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_tata_cliq_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_tata_cliq_bloom)"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#581C87" stroke-opacity="0.24" stroke-width="5"/>
    <path d="M114 55 L86 27 C68 11 40 15 26 33 C12 51 15 77 32 94 L52 114 L114 114 Z" fill="#3B0764" opacity="0.34" transform="translate(-2.4,2.6)" filter="url(#ic_tata_cliq_gshadow)"/>
    <path d="M114 55 L86 27 C68 11 40 15 26 33 C12 51 15 77 32 94 L52 114 L114 114 Z" fill="url(#ic_tata_cliq_leaf)" stroke="#FFFFFF" stroke-width="1.3"/>
    <g fill="#18181B">
      <path d="M30.0 37.0 H38.8 V39.6 H36.0 V46.2 H32.8 V39.6 H30.0 Z"/>
      <path d="M41.8 37.0 H45.0 L48.4 46.2 H45.2 L43.4 40.4 L41.6 46.2 H38.4 Z"/>
      <path d="M48.4 37.0 H57.2 V39.6 H54.4 V46.2 H51.2 V39.6 H48.4 Z"/>
      <path d="M60.2 37.0 H63.4 L66.8 46.2 H63.6 L61.8 40.4 L60.0 46.2 H56.8 Z"/>
    </g>
    <g fill="none" stroke="#18181B" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M41.6 54.0 C40.0 52.3 37.8 51.4 35.4 51.6 C31.4 52.0 29.4 55.2 29.4 59.0 C29.4 62.8 31.4 66.0 35.4 66.4 C37.8 66.6 40.0 65.7 41.6 64.0"/>
      <path d="M46.4 51.8 V66.2 H52.4"/>
      <path d="M56.8 56.2 V66.2"/>
      <circle cx="68.8" cy="59.0" r="7.2"/>
      <path d="M73.8 64.0 L76.8 67.0"/>
    </g>
    <rect x="54.5" y="48.2" width="3.4" height="6.2" rx="1.7" transform="rotate(-42 56.2 51.3)" fill="url(#ic_tata_cliq_dot)"/>
    <g fill="none" stroke="url(#ic_tata_cliq_fashion)" stroke-width="2.1" stroke-linecap="square" stroke-linejoin="miter">
      <path d="M30.2 84.0 V72.8 H36.6 M30.2 78.2 H35.6"/>
      <path d="M38.8 84.0 L43.2 72.8 L47.6 84.0 M40.5 80.2 H45.9"/>
      <path d="M56.4 74.6 C55.8 73.2 54.6 72.6 53.0 72.6 C51.2 72.6 50.0 73.6 50.0 75.2 C50.0 76.7 51.2 77.4 53.2 78.0 C55.4 78.6 56.8 79.4 56.8 81.2 C56.8 83.2 55.2 84.2 53.2 84.2 C51.2 84.2 50.0 83.2 49.6 81.8"/>
      <path d="M60.4 72.8 V84.0 M67.6 72.8 V84.0 M60.4 78.2 H67.6"/>
      <rect x="70.55" y="71.75" width="2.1" height="13.3" fill="url(#ic_tata_cliq_fashion)" stroke="none"/>
      <circle cx="80.6" cy="78.4" r="5.5"/>
      <path d="M89.8 84.0 V72.8 L97.2 84.0 V72.8"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_tata_cliq_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_tata_cliq_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_tata_cliq_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_tata_cliq_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_tata_cliq_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_tata_cliq_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 13. Nykaa Fashion — Folder: Clothes
   * ------------------------------------------------------------------------ */
  {
    id: "nykaa_fashion",
    pkg: "com.fsn.nds",
    name: "Nykaa Fashion",
    group: "shopping",
    folder: "Clothes",
    tintName: "Deep Wine-Berry Silk Glass",
    tintHex: "#881D4D",
    causticHex: "#9D174D",
    notes: "Faithful to com.fsn.nds.png inside rich burgundy-plum silk glass (#9E2558 -> #68143A) with subtle diagonal silk-fold reflections, tall sculpted calligraphic white 'N', and editorial condensed 'FASHION' vector typography.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_nykaa_fashion_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_nykaa_fashion_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#9D174D" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#BE185D" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#9D174D" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_nykaa_fashion_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B071E" stop-opacity="0.38"/>
      <stop offset="70%" stop-color="#3B071E" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#3B071E" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_nykaa_fashion_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#A62B60" stop-opacity="0.93"/>
      <stop offset="38%" stop-color="#881D4D" stop-opacity="0.90"/>
      <stop offset="74%" stop-color="#741640" stop-opacity="0.91"/>
      <stop offset="100%" stop-color="#580E2E" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="ic_nykaa_fashion_bloom" cx="76%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#F472B6" stop-opacity="0.38"/>
      <stop offset="50%" stop-color="#9D174D" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#3B071E" stop-opacity="0.20"/>
    </radialGradient>
    <linearGradient id="ic_nykaa_fashion_silk" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/>
      <stop offset="45%" stop-color="#FBCFE8" stop-opacity="0.16"/>
      <stop offset="55%" stop-color="#FFFFFF" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_nykaa_fashion_glyph" x1="24" y1="24" x2="96" y2="89" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="62%" stop-color="#FFF1F5"/>
      <stop offset="100%" stop-color="#FCE7F3"/>
    </linearGradient>
    <linearGradient id="ic_nykaa_fashion_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_nykaa_fashion_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#4A0B26" stop-opacity="0.80"/>
      <stop offset="34%" stop-color="#9D174D" stop-opacity="0.56"/>
      <stop offset="70%" stop-color="#F472B6" stop-opacity="0.66"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_nykaa_fashion_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="30%" stop-color="#F9A8D4" stop-opacity="0.54"/>
      <stop offset="66%" stop-color="#BE185D" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_nykaa_fashion_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#4A0B26" stop-opacity="0.30"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FCE7F3" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_nykaa_fashion_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_nykaa_fashion_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_nykaa_fashion_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_nykaa_fashion_contact)"/>
  <g clip-path="url(#ic_nykaa_fashion_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_nykaa_fashion_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_nykaa_fashion_bloom)"/>
    <path d="M8 62 L72 8 L96 8 L8 88 Z" fill="url(#ic_nykaa_fashion_silk)"/>
    <path d="M24 112 L112 30 L112 58 L54 112 Z" fill="url(#ic_nykaa_fashion_silk)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.06"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#500724" stroke-opacity="0.34" stroke-width="5"/>
    <g transform="translate(2.2,3.8)" filter="url(#ic_nykaa_fashion_gshadow)" opacity="0.48">
      <path d="M43.6 62.6 C41.6 62.6 40.6 61.2 41.6 59.0 L56.8 26.8 C58.0 24.4 60.4 23.8 62.2 24.6 C63.8 25.4 64.2 27.2 64.0 30.2 L62.8 44.4 L73.0 25.4 C74.0 23.6 77.0 23.4 78.2 24.4 C79.2 25.2 78.6 26.8 77.6 28.8 L60.6 61.2 C59.4 63.4 56.2 63.2 56.2 60.4 L57.4 40.2 L47.6 60.4 C46.6 62.2 45.2 62.6 43.6 62.6 Z" fill="#3B071E"/>
      <g fill="none" stroke="#3B071E" stroke-width="2.1" stroke-linecap="square" stroke-linejoin="miter">
        <path d="M24.6 88.8 V72.2 H31.2 M24.6 80.2 H30.0"/>
        <path d="M32.4 88.8 L37.2 72.2 L42.0 88.8 M34.2 83.2 H40.2"/>
        <path d="M51.4 74.6 C50.4 72.6 48.6 72.0 46.8 72.4 C44.6 72.8 43.8 74.6 44.4 76.6 C45.0 78.6 47.4 79.4 49.4 80.6 C51.4 81.8 52.4 83.4 51.8 85.8 C51.2 88.0 49.0 89.2 46.6 89.0 C44.6 88.8 43.4 87.8 42.8 86.2"/>
        <path d="M56.2 72.2 V88.8 M64.4 72.2 V88.8 M56.2 80.2 H64.4"/>
        <rect x="67.75" y="71.15" width="2.1" height="18.7" fill="#3B071E" stroke="none"/>
        <ellipse cx="78.2" cy="80.5" rx="5.0" ry="8.2"/>
        <path d="M87.4 88.8 V72.2 L95.4 88.8 V72.2"/>
      </g>
    </g>
    <path d="M43.6 62.6 C41.6 62.6 40.6 61.2 41.6 59.0 L56.8 26.8 C58.0 24.4 60.4 23.8 62.2 24.6 C63.8 25.4 64.2 27.2 64.0 30.2 L62.8 44.4 L73.0 25.4 C74.0 23.6 77.0 23.4 78.2 24.4 C79.2 25.2 78.6 26.8 77.6 28.8 L60.6 61.2 C59.4 63.4 56.2 63.2 56.2 60.4 L57.4 40.2 L47.6 60.4 C46.6 62.2 45.2 62.6 43.6 62.6 Z" fill="url(#ic_nykaa_fashion_glyph)" stroke="#FFFFFF" stroke-width="0.7" stroke-linejoin="round"/>
    <g fill="none" stroke="url(#ic_nykaa_fashion_glyph)" stroke-width="2.0" stroke-linecap="square" stroke-linejoin="miter">
      <path d="M24.6 88.8 V72.2 H31.2 M24.6 80.2 H30.0"/>
      <path d="M32.4 88.8 L37.2 72.2 L42.0 88.8 M34.2 83.2 H40.2"/>
      <path d="M51.4 74.6 C50.4 72.6 48.6 72.0 46.8 72.4 C44.6 72.8 43.8 74.6 44.4 76.6 C45.0 78.6 47.4 79.4 49.4 80.6 C51.4 81.8 52.4 83.4 51.8 85.8 C51.2 88.0 49.0 89.2 46.6 89.0 C44.6 88.8 43.4 87.8 42.8 86.2"/>
      <path d="M56.2 72.2 V88.8 M64.4 72.2 V88.8 M56.2 80.2 H64.4"/>
      <rect x="67.8" y="71.2" width="2.0" height="18.6" fill="url(#ic_nykaa_fashion_glyph)" stroke="none"/>
      <ellipse cx="78.2" cy="80.5" rx="5.0" ry="8.2"/>
      <path d="M87.4 88.8 V72.2 L95.4 88.8 V72.2"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_nykaa_fashion_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_nykaa_fashion_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_nykaa_fashion_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_nykaa_fashion_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_nykaa_fashion_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_nykaa_fashion_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 14. Nykaa — Folder: Beauty
   * ------------------------------------------------------------------------ */
  {
    id: "nykaa",
    pkg: "com.fsn.nykaa",
    name: "Nykaa",
    group: "shopping",
    folder: "Beauty",
    tintName: "Nykaa Hot Pink",
    tintHex: "#FC2779",
    causticHex: "#FC2779",
    notes: "Signature Nykaa Hot Pink (#FC2779) thick molded crystal glass squircle with bold sculpted glossy porcelain-white 'NYKAA' vanity vector wordmark and luminous diamond-sparkle beauty glint.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_nykaa_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_nykaa_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FC2779" stop-opacity="0.66"/>
      <stop offset="55%" stop-color="#F472B6" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#FC2779" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_nykaa_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#500724" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#500724" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#500724" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_nykaa_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#DB2777" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#FC2779" stop-opacity="0.88"/>
      <stop offset="74%" stop-color="#F472B6" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#EC4899" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_nykaa_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FBCFE8" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#F472B6" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#831843" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_nykaa_glyph" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#FFF1F7"/>
      <stop offset="100%" stop-color="#FCE7F3"/>
    </linearGradient>
    <linearGradient id="ic_nykaa_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.64"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_nykaa_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#831843" stop-opacity="0.74"/>
      <stop offset="34%" stop-color="#DB2777" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#F9A8D4" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_nykaa_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#FBCFE8" stop-opacity="0.60"/>
      <stop offset="66%" stop-color="#F472B6" stop-opacity="0.52"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_nykaa_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#831843" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_nykaa_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_nykaa_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_nykaa_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_nykaa_contact)"/>
  <g clip-path="url(#ic_nykaa_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_nykaa_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_nykaa_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#BE185D" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.2,3.8)" filter="url(#ic_nykaa_gshadow)" opacity="0.42">
      <path d="M21.0 70.5 L24.6 49.5 H28.4 L32.6 63.4 L35.0 49.5 H38.4 L34.8 70.5 H31.2 L26.9 56.2 L24.4 70.5 Z" fill="#500724"/>
      <path d="M40.6 49.5 H44.4 L47.2 58.0 L52.2 49.5 H56.0 L48.4 61.6 L46.8 70.5 H43.2 L44.8 61.6 Z" fill="#500724"/>
      <path d="M57.6 49.5 H61.2 L59.6 58.6 L66.8 49.5 H71.0 L63.2 59.2 L68.6 70.5 H64.4 L59.4 60.2 L57.6 70.5 H54.0 Z" fill="#500724"/>
      <path d="M77.4 49.5 H80.8 L84.2 70.5 H80.4 L78.8 57.6 L73.4 70.5 H69.6 Z" fill="#500724"/>
      <path d="M92.4 49.5 H95.8 L99.2 70.5 H95.4 L93.8 57.6 L88.4 70.5 H84.6 Z" fill="#500724"/>
    </g>
    <path d="M21.0 70.5 L24.6 49.5 H28.4 L32.6 63.4 L35.0 49.5 H38.4 L34.8 70.5 H31.2 L26.9 56.2 L24.4 70.5 Z" fill="url(#ic_nykaa_glyph)"/>
    <path d="M40.6 49.5 H44.4 L47.2 58.0 L52.2 49.5 H56.0 L48.4 61.6 L46.8 70.5 H43.2 L44.8 61.6 Z" fill="url(#ic_nykaa_glyph)"/>
    <path d="M57.6 49.5 H61.2 L59.6 58.6 L66.8 49.5 H71.0 L63.2 59.2 L68.6 70.5 H64.4 L59.4 60.2 L57.6 70.5 H54.0 Z" fill="url(#ic_nykaa_glyph)"/>
    <path d="M77.4 49.5 H80.8 L84.2 70.5 H80.4 L78.8 57.6 L73.4 70.5 H69.6 Z" fill="url(#ic_nykaa_glyph)"/>
    <path d="M92.4 49.5 H95.8 L99.2 70.5 H95.4 L93.8 57.6 L88.4 70.5 H84.6 Z" fill="url(#ic_nykaa_glyph)"/>
    <path d="M60.0 30.0 L61.5 35.0 L66.5 36.5 L61.5 38.0 L60.0 43.0 L58.5 38.0 L53.5 36.5 L58.5 35.0 Z" fill="#FFFFFF" opacity="0.90"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_nykaa_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_nykaa_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_nykaa_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_nykaa_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_nykaa_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_nykaa_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 15. Purplle — Folder: Beauty
   * ------------------------------------------------------------------------ */
  {
    id: "purplle",
    pkg: "com.manash.purplle",
    name: "Purplle",
    group: "shopping",
    folder: "Beauty",
    tintName: "Orchid-Magenta Purple",
    tintHex: "#C000C8",
    causticHex: "#C026D3",
    notes: "Faithful to com.manash.purplle.png inside radiant orchid-magenta to deep royal-purple thick molded crystal glass with the signature giant sculpted geometric porcelain-white lowercase 'p' and its dramatic 45-degree extruded plum glass shadow.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_purplle_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_purplle_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#C026D3" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#E879F9" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#C026D3" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_purplle_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B0764" stop-opacity="0.36"/>
      <stop offset="70%" stop-color="#3B0764" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#3B0764" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_purplle_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#A21CAF" stop-opacity="0.93"/>
      <stop offset="38%" stop-color="#D900B8" stop-opacity="0.88"/>
      <stop offset="74%" stop-color="#B800C4" stop-opacity="0.90"/>
      <stop offset="100%" stop-color="#7E22CE" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_purplle_bloom" cx="24%" cy="52%" r="64%">
      <stop offset="0%" stop-color="#F0ABFC" stop-opacity="0.52"/>
      <stop offset="48%" stop-color="#E879F9" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#581C87" stop-opacity="0.18"/>
    </radialGradient>
    <linearGradient id="ic_purplle_longShadow" x1="12%" y1="10%" x2="88%" y2="88%">
      <stop offset="0%" stop-color="#4A044E" stop-opacity="0.52"/>
      <stop offset="68%" stop-color="#581C87" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#581C87" stop-opacity="0.06"/>
    </linearGradient>
    <linearGradient id="ic_purplle_glyph" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="62%" stop-color="#FDF4FF"/>
      <stop offset="100%" stop-color="#F5D0FE"/>
    </linearGradient>
    <linearGradient id="ic_purplle_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_purplle_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#581C87" stop-opacity="0.78"/>
      <stop offset="34%" stop-color="#A21CAF" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#F0ABFC" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_purplle_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#F5D0FE" stop-opacity="0.60"/>
      <stop offset="66%" stop-color="#E879F9" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_purplle_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#581C87" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FAE8FF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_purplle_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_purplle_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_purplle_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_purplle_contact)"/>
  <g clip-path="url(#ic_purplle_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_purplle_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_purplle_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.08"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#701A75" stroke-opacity="0.28" stroke-width="5"/>
    <polygon points="78,34 114,70 114,114 54,114 35,95 46,72" fill="url(#ic_purplle_longShadow)"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_purplle_gshadow)" opacity="0.40">
      <path fill-rule="evenodd" d="M35.0 26.0 H46.8 V30.4 C50.8 26.8 56.0 24.8 61.6 24.8 C74.8 24.8 84.6 35.2 84.6 49.4 C84.6 63.6 74.8 74.0 61.6 74.0 C55.8 74.0 50.8 72.0 46.8 68.4 V94.0 H35.0 Z M60.2 35.6 C52.4 35.6 46.8 41.4 46.8 49.4 C46.8 57.4 52.4 63.2 60.2 63.2 C67.6 63.2 72.8 57.4 72.8 49.4 C72.8 41.4 67.6 35.6 60.2 35.6 Z" fill="#3B0764"/>
    </g>
    <path fill-rule="evenodd" d="M35.0 26.0 H46.8 V30.4 C50.8 26.8 56.0 24.8 61.6 24.8 C74.8 24.8 84.6 35.2 84.6 49.4 C84.6 63.6 74.8 74.0 61.6 74.0 C55.8 74.0 50.8 72.0 46.8 68.4 V94.0 H35.0 Z M60.2 35.6 C52.4 35.6 46.8 41.4 46.8 49.4 C46.8 57.4 52.4 63.2 60.2 63.2 C67.6 63.2 72.8 57.4 72.8 49.4 C72.8 41.4 67.6 35.6 60.2 35.6 Z" fill="url(#ic_purplle_glyph)" stroke="#FFFFFF" stroke-width="0.95" stroke-linejoin="round"/>
    <path d="M37.4 28.2 H44.6 M52.0 29.2 C55.0 27.2 58.6 26.6 62.0 26.8" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.92"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_purplle_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_purplle_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_purplle_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_purplle_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_purplle_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_purplle_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 16. Tira — Folder: Beauty
   * ------------------------------------------------------------------------ */
  {
    id: "tira",
    pkg: "com.ril.tira",
    name: "Tira",
    group: "shopping",
    folder: "Beauty",
    tintName: "Rose-Blush Quartz Glass",
    tintHex: "#F0C5B9",
    causticHex: "#EF4444",
    notes: "Faithful to com.ril.tira.png inside warm rose-blush translucent quartz glass (#F3C9BD -> #E3ABA0) suspending the signature sculpted vermilion-scarlet (#E61900) minimalist lowercase 't' emblem with warm coral caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_tira_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_tira_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#EF4444" stop-opacity="0.54"/>
      <stop offset="55%" stop-color="#FCA5A5" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#EF4444" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_tira_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#7F1D1D" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#7F1D1D" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#7F1D1D" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_tira_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#E7B3A5" stop-opacity="0.90"/>
      <stop offset="38%" stop-color="#F2CEC4" stop-opacity="0.84"/>
      <stop offset="74%" stop-color="#F8DFD8" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#E2A99B" stop-opacity="0.92"/>
    </linearGradient>
    <radialGradient id="ic_tira_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FFF1ED" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#F5C4B7" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#B91C1C" stop-opacity="0.12"/>
    </radialGradient>
    <linearGradient id="ic_tira_glyph" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FF361A"/>
      <stop offset="50%" stop-color="#E61900"/>
      <stop offset="100%" stop-color="#C21400"/>
    </linearGradient>
    <linearGradient id="ic_tira_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.66"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_tira_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#9A5B4E" stop-opacity="0.64"/>
      <stop offset="34%" stop-color="#D49587" stop-opacity="0.50"/>
      <stop offset="70%" stop-color="#FDE8E2" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_tira_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="28%" stop-color="#FDE8E2" stop-opacity="0.60"/>
      <stop offset="66%" stop-color="#F2B8AA" stop-opacity="0.52"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_tira_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#9A5B4E" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.68"/>
    </linearGradient>
    <filter id="ic_tira_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_tira_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_tira_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_tira_contact)"/>
  <g clip-path="url(#ic_tira_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_tira_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_tira_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.12"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#C07B6D" stroke-opacity="0.24" stroke-width="5"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_tira_gshadow)" opacity="0.32">
      <path d="M39.0 23.0 H46.8 V42.0 H77.6 V49.4 H46.8 V74.2 C46.8 82.8 52.4 88.6 60.4 88.6 C68.4 88.6 74.0 82.8 74.0 74.2 V72.2 H81.8 V74.4 C81.8 87.2 72.8 96.4 60.4 96.4 C48.0 96.4 39.0 87.2 39.0 74.4 Z" fill="#7F1D1D"/>
    </g>
    <path d="M39.0 23.0 H46.8 V42.0 H77.6 V49.4 H46.8 V74.2 C46.8 82.8 52.4 88.6 60.4 88.6 C68.4 88.6 74.0 82.8 74.0 74.2 V72.2 H81.8 V74.4 C81.8 87.2 72.8 96.4 60.4 96.4 C48.0 96.4 39.0 87.2 39.0 74.4 Z" fill="url(#ic_tira_glyph)" stroke="#FCA5A5" stroke-width="0.85" stroke-opacity="0.72"/>
    <path d="M41.2 25.4 V73.8 M48.8 44.0 H75.0" fill="none" stroke="#FFE4E1" stroke-width="1.35" stroke-linecap="round" opacity="0.76"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_tira_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_tira_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_tira_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_tira_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_tira_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_tira_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 17. Decathlon — Folder: null (top-level shelf)
   * ------------------------------------------------------------------------ */
  {
    id: "decathlon",
    pkg: "com.evamall.evacustomer",
    name: "Decathlon",
    group: "shopping",
    folder: null,
    tintName: "Decathlon Cobalt-Blue",
    tintHex: "#0082C3",
    causticHex: "#0082C3",
    notes: "Signature Decathlon athletic cobalt-blue (#0082C3 -> #2563EB) thick molded crystal glass cube suspending the sculpted porcelain-white Decathlon L'Orbit mountain-wave orbit ribbon emblem.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_decathlon_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_decathlon_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0082C3" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#0082C3" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_decathlon_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0C2A4D" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#0C2A4D" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#0C2A4D" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_decathlon_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#0066A1" stop-opacity="0.93"/>
      <stop offset="38%" stop-color="#0082C3" stop-opacity="0.87"/>
      <stop offset="74%" stop-color="#2563EB" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#1D4ED8" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_decathlon_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#BAE6FD" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#38BDF8" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_decathlon_glyph" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#F0F9FF"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
    <linearGradient id="ic_decathlon_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.64"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_decathlon_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.78"/>
      <stop offset="34%" stop-color="#0284C7" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#93C5FD" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_decathlon_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#BAE6FD" stop-opacity="0.60"/>
      <stop offset="66%" stop-color="#38BDF8" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_decathlon_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.26"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_decathlon_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_decathlon_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_decathlon_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_decathlon_contact)"/>
  <g clip-path="url(#ic_decathlon_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_decathlon_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_decathlon_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0369A1" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_decathlon_gshadow)" opacity="0.44">
      <path d="M25.5 75.5 C31.0 54.5 39.5 41.0 47.0 41.0 C53.8 41.0 58.2 52.8 63.4 64.0 C68.0 73.8 74.2 78.0 81.2 77.2 C89.2 76.2 94.6 69.2 94.6 60.8 C94.6 51.8 87.8 45.2 79.4 45.2 C72.6 45.2 67.2 49.4 64.2 55.6" fill="none" stroke="#0C2A4D" stroke-width="8.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <path d="M25.5 75.5 C31.0 54.5 39.5 41.0 47.0 41.0 C53.8 41.0 58.2 52.8 63.4 64.0 C68.0 73.8 74.2 78.0 81.2 77.2 C89.2 76.2 94.6 69.2 94.6 60.8 C94.6 51.8 87.8 45.2 79.4 45.2 C72.6 45.2 67.2 49.4 64.2 55.6" fill="none" stroke="url(#ic_decathlon_glyph)" stroke-width="8.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M29.4 64.2 C34.4 50.0 41.2 42.4 47.0 42.4 C49.4 42.4 51.8 44.2 54.2 47.8" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.92"/>
    <path d="M72.4 47.6 C75.2 46.2 78.4 45.8 81.8 46.6 C86.4 47.6 90.2 50.8 92.0 55.0" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.88"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_decathlon_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_decathlon_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_decathlon_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_decathlon_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_decathlon_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_decathlon_outerRim)" stroke-width="1.7"/>
</svg>`
  }
];
