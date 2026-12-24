/* ============================================================================
 * Obsidian Launcher — Theme #1: Encased Thick Glass
 * Home Page 1 — Food & Grocery Shelf Icon Pack (12 Hand-Crafted Glass SVGs)
 *
 * Schema per entry:
 *   { id, pkg, name, group, folder, tintName, tintHex, causticHex, notes, svg }
 *
 * Group: "food" (12)
 * Folders: "Food" (7), "Grocery" (4), null (1)
 * All SVG <defs> IDs are uniquely prefixed with ic_<id>_.
 * Zero <text>, zero <image>, zero external URLs.
 * ============================================================================ */

window.THICK_GLASS_P1_FOOD = [
  /* --------------------------------------------------------------------------
   * 1. EazyDiner — Group: food, Folder: Food
   * ------------------------------------------------------------------------ */
  {
    id: "eazydiner",
    pkg: "com.easydiner",
    name: "EazyDiner",
    group: "food",
    folder: "Food",
    tintName: "Coral-Vermilion",
    tintHex: "#F34315",
    causticHex: "#F95322",
    notes: "Vibrant EazyDiner coral-vermilion thick molded crystal matching com.easydiner.png, suspending a crisp sculpted porcelain-white hand-crafted 'eazydiner' serif-slab vector wordmark with its iconic curly 'y' descender loop and warm vermilion floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_eazydiner_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_eazydiner_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F95322" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#FB7144" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#F95322" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_eazydiner_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#431407" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#431407" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#431407" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_eazydiner_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#DC2F0B" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#F34315" stop-opacity="0.86"/>
      <stop offset="74%" stop-color="#FA6132" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#E53910" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_eazydiner_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FED7AA" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FB923C" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#9A3412" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_eazydiner_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#FFF7F4"/>
      <stop offset="100%" stop-color="#FFEDD5"/>
    </linearGradient>
    <linearGradient id="ic_eazydiner_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_eazydiner_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#7C2D12" stop-opacity="0.76"/>
      <stop offset="34%" stop-color="#DC2F0B" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#FDBA74" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_eazydiner_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#FDBA74" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#FB7144" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_eazydiner_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#7C2D12" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.13"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_eazydiner_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_eazydiner_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_eazydiner_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_eazydiner_contact)"/>
  <g clip-path="url(#ic_eazydiner_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_eazydiner_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_eazydiner_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#C22708" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.0,3.6)" filter="url(#ic_eazydiner_gshadow)" opacity="0.44" fill="#431407">
      <path fill-rule="evenodd" d="M21.8 52.8 C24.6 52.8 26.2 54.6 26.1 57.1 C26 59.4 23.6 61.1 19.6 61.3 C19.9 63.1 21.1 64.1 22.7 64.1 C23.9 64.1 24.8 63.7 25.6 63.1 L26.4 64.9 C25.3 65.8 23.8 66.3 22.2 66.3 C18.8 66.3 17 63.9 17 60.1 C17 55.8 18.9 52.8 21.8 52.8 Z M19.5 59.3 C22.2 59.1 23.7 58.1 23.7 56.7 C23.7 55.6 22.9 54.8 21.7 54.8 C20.3 54.8 19.5 56.4 19.5 59.3 Z"/>
      <path fill-rule="evenodd" d="M28.2 53.9 C29.4 53.2 30.8 52.8 32.3 52.8 C34.8 52.8 36.1 54.2 36.1 56.8 L36.1 64 L37.3 64 L37.3 66 L33.8 66 L33.8 64.7 C33 65.7 31.8 66.3 30.4 66.3 C28.5 66.3 27.2 64.9 27.2 62.7 C27.2 59.9 29.5 58.6 33.6 58.4 L33.6 56.9 C33.6 55.5 32.9 54.9 31.7 54.9 C30.6 54.9 29.6 55.3 28.8 55.9 Z M33.6 60.2 C30.9 60.4 29.7 61.2 29.7 62.5 C29.7 63.6 30.4 64.3 31.4 64.3 C32.6 64.3 33.6 63.4 33.6 62 Z"/>
      <path d="M38.2 53.2 L46.1 53.2 L46.1 55.1 L41.2 63.9 L44.3 63.9 L44.3 61.8 L46.3 61.8 L46.3 66 L38.1 66 L38.1 64.1 L43 55.3 L40.2 55.3 L40.2 57.2 L38.2 57.2 Z"/>
      <path d="M47.2 53.2 L51.4 53.2 L51.4 55.1 L50.4 55.1 L52.3 61.8 L54.4 55.1 L53.4 55.1 L53.4 53.2 L57.5 53.2 L57.5 55.1 L56.6 55.1 L52.4 67.6 C51.1 71.2 49.4 73.1 46.8 73.1 C44.2 73.1 42.6 71.4 42.6 69.2 C42.6 67.3 43.9 65.9 45.6 65.9 C46.8 65.9 47.6 66.7 47.6 67.7 C47.6 68.5 47 69.1 46.2 69.1 C45.6 69.1 45.1 68.8 44.8 68.4 C44.7 69.8 45.5 70.9 46.9 70.9 C48.4 70.9 49.4 69.8 50.2 67.4 L51 64.9 L48 55.1 L47.2 55.1 Z"/>
      <path fill-rule="evenodd" d="M63.8 46.5 L67.8 46.5 L67.8 64 L69 64 L69 66 L65.4 66 L65.4 64.6 C64.5 65.7 63.3 66.3 61.9 66.3 C59.1 66.3 57.4 63.8 57.4 59.7 C57.4 55.5 59.4 52.8 62.3 52.8 C63.6 52.8 64.6 53.3 65.3 54.1 L65.3 48.6 L63.8 48.6 Z M65.3 59.6 C65.3 56.6 64.3 55 62.6 55 C60.9 55 59.9 56.7 59.9 59.6 C59.9 62.6 60.9 64.2 62.6 64.2 C64.3 64.2 65.3 62.5 65.3 59.6 Z"/>
      <circle cx="72.4" cy="48.5" r="1.85"/>
      <path d="M69.9 53.2 L73.7 53.2 L73.7 64 L75 64 L75 66 L69.9 66 L69.9 64 L71.2 64 L71.2 55.2 L69.9 55.2 Z"/>
      <path d="M75.9 53.2 L79.3 53.2 L79.3 54.9 C80.1 53.6 81.3 52.8 82.8 52.8 C84.9 52.8 86 54.3 86 57.1 L86 64 L87.1 64 L87.1 66 L82.6 66 L82.6 64 L83.5 64 L83.5 57.6 C83.5 55.8 82.9 55 81.7 55 C80.4 55 79.5 56.1 79.5 58.1 L79.5 64 L80.5 64 L80.5 66 L75.9 66 L75.9 64 L77 64 L77 55.2 L75.9 55.2 Z"/>
      <path fill-rule="evenodd" d="M92.3 52.8 C95.1 52.8 96.7 54.6 96.6 57.1 C96.5 59.4 94.1 61.1 90.1 61.3 C90.4 63.1 91.6 64.1 93.2 64.1 C94.4 64.1 95.3 63.7 96.1 63.1 L96.9 64.9 C95.8 65.8 94.3 66.3 92.7 66.3 C89.3 66.3 87.5 63.9 87.5 60.1 C87.5 55.8 89.4 52.8 92.3 52.8 Z M90 59.3 C92.7 59.1 94.2 58.1 94.2 56.7 C94.2 55.6 93.4 54.8 92.2 54.8 C90.8 54.8 90 56.4 90 59.3 Z"/>
      <path d="M97.4 53.2 L100.8 53.2 L100.8 55.2 C101.4 53.6 102.4 52.8 103.6 52.8 C104.2 52.8 104.7 53 105 53.3 L104.8 56.2 L102.9 56.2 L102.9 55.2 C101.7 55.4 101 56.6 101 58.7 L101 64 L102.3 64 L102.3 66 L97.4 66 L97.4 64 L98.5 64 L98.5 55.2 L97.4 55.2 Z"/>
    </g>
    <g fill="url(#ic_eazydiner_glyph)" stroke="#FFFFFF" stroke-width="0.35" stroke-linejoin="round">
      <path fill-rule="evenodd" d="M21.8 52.8 C24.6 52.8 26.2 54.6 26.1 57.1 C26 59.4 23.6 61.1 19.6 61.3 C19.9 63.1 21.1 64.1 22.7 64.1 C23.9 64.1 24.8 63.7 25.6 63.1 L26.4 64.9 C25.3 65.8 23.8 66.3 22.2 66.3 C18.8 66.3 17 63.9 17 60.1 C17 55.8 18.9 52.8 21.8 52.8 Z M19.5 59.3 C22.2 59.1 23.7 58.1 23.7 56.7 C23.7 55.6 22.9 54.8 21.7 54.8 C20.3 54.8 19.5 56.4 19.5 59.3 Z"/>
      <path fill-rule="evenodd" d="M28.2 53.9 C29.4 53.2 30.8 52.8 32.3 52.8 C34.8 52.8 36.1 54.2 36.1 56.8 L36.1 64 L37.3 64 L37.3 66 L33.8 66 L33.8 64.7 C33 65.7 31.8 66.3 30.4 66.3 C28.5 66.3 27.2 64.9 27.2 62.7 C27.2 59.9 29.5 58.6 33.6 58.4 L33.6 56.9 C33.6 55.5 32.9 54.9 31.7 54.9 C30.6 54.9 29.6 55.3 28.8 55.9 Z M33.6 60.2 C30.9 60.4 29.7 61.2 29.7 62.5 C29.7 63.6 30.4 64.3 31.4 64.3 C32.6 64.3 33.6 63.4 33.6 62 Z"/>
      <path d="M38.2 53.2 L46.1 53.2 L46.1 55.1 L41.2 63.9 L44.3 63.9 L44.3 61.8 L46.3 61.8 L46.3 66 L38.1 66 L38.1 64.1 L43 55.3 L40.2 55.3 L40.2 57.2 L38.2 57.2 Z"/>
      <path d="M47.2 53.2 L51.4 53.2 L51.4 55.1 L50.4 55.1 L52.3 61.8 L54.4 55.1 L53.4 55.1 L53.4 53.2 L57.5 53.2 L57.5 55.1 L56.6 55.1 L52.4 67.6 C51.1 71.2 49.4 73.1 46.8 73.1 C44.2 73.1 42.6 71.4 42.6 69.2 C42.6 67.3 43.9 65.9 45.6 65.9 C46.8 65.9 47.6 66.7 47.6 67.7 C47.6 68.5 47 69.1 46.2 69.1 C45.6 69.1 45.1 68.8 44.8 68.4 C44.7 69.8 45.5 70.9 46.9 70.9 C48.4 70.9 49.4 69.8 50.2 67.4 L51 64.9 L48 55.1 L47.2 55.1 Z"/>
      <path fill-rule="evenodd" d="M63.8 46.5 L67.8 46.5 L67.8 64 L69 64 L69 66 L65.4 66 L65.4 64.6 C64.5 65.7 63.3 66.3 61.9 66.3 C59.1 66.3 57.4 63.8 57.4 59.7 C57.4 55.5 59.4 52.8 62.3 52.8 C63.6 52.8 64.6 53.3 65.3 54.1 L65.3 48.6 L63.8 48.6 Z M65.3 59.6 C65.3 56.6 64.3 55 62.6 55 C60.9 55 59.9 56.7 59.9 59.6 C59.9 62.6 60.9 64.2 62.6 64.2 C64.3 64.2 65.3 62.5 65.3 59.6 Z"/>
      <circle cx="72.4" cy="48.5" r="1.85"/>
      <path d="M69.9 53.2 L73.7 53.2 L73.7 64 L75 64 L75 66 L69.9 66 L69.9 64 L71.2 64 L71.2 55.2 L69.9 55.2 Z"/>
      <path d="M75.9 53.2 L79.3 53.2 L79.3 54.9 C80.1 53.6 81.3 52.8 82.8 52.8 C84.9 52.8 86 54.3 86 57.1 L86 64 L87.1 64 L87.1 66 L82.6 66 L82.6 64 L83.5 64 L83.5 57.6 C83.5 55.8 82.9 55 81.7 55 C80.4 55 79.5 56.1 79.5 58.1 L79.5 64 L80.5 64 L80.5 66 L75.9 66 L75.9 64 L77 64 L77 55.2 L75.9 55.2 Z"/>
      <path fill-rule="evenodd" d="M92.3 52.8 C95.1 52.8 96.7 54.6 96.6 57.1 C96.5 59.4 94.1 61.1 90.1 61.3 C90.4 63.1 91.6 64.1 93.2 64.1 C94.4 64.1 95.3 63.7 96.1 63.1 L96.9 64.9 C95.8 65.8 94.3 66.3 92.7 66.3 C89.3 66.3 87.5 63.9 87.5 60.1 C87.5 55.8 89.4 52.8 92.3 52.8 Z M90 59.3 C92.7 59.1 94.2 58.1 94.2 56.7 C94.2 55.6 93.4 54.8 92.2 54.8 C90.8 54.8 90 56.4 90 59.3 Z"/>
      <path d="M97.4 53.2 L100.8 53.2 L100.8 55.2 C101.4 53.6 102.4 52.8 103.6 52.8 C104.2 52.8 104.7 53 105 53.3 L104.8 56.2 L102.9 56.2 L102.9 55.2 C101.7 55.4 101 56.6 101 58.7 L101 64 L102.3 64 L102.3 66 L97.4 66 L97.4 64 L98.5 64 L98.5 55.2 L97.4 55.2 Z"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_eazydiner_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_eazydiner_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_eazydiner_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_eazydiner_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_eazydiner_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_eazydiner_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 2. Swiggy — Group: food, Folder: Food
   * ------------------------------------------------------------------------ */
  {
    id: "swiggy",
    pkg: "in.swiggy.android",
    name: "Swiggy",
    group: "food",
    folder: "Food",
    tintName: "Swiggy Tangerine",
    tintHex: "#FC8019",
    causticHex: "#F97316",
    notes: "Iconic Swiggy tangerine-orange (#FC8019 / #F97316) thick molded crystal cube with golden-apricot lower refraction and a sculpted glossy porcelain-white Swiggy teardrop location-pin 'S' emblem floating inside.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_swiggy_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_swiggy_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FC8019" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#FB923C" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#FC8019" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_swiggy_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#431407" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#431407" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#431407" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_swiggy_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#EA580C" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#FC8019" stop-opacity="0.86"/>
      <stop offset="74%" stop-color="#FB923C" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#F97316" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_swiggy_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FEF3C7" stop-opacity="0.74"/>
      <stop offset="48%" stop-color="#FDBA74" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#9A3412" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_swiggy_glyph" x1="18%" y1="10%" x2="84%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="58%" stop-color="#FFFBF5"/>
      <stop offset="100%" stop-color="#FFEDD5"/>
    </linearGradient>
    <linearGradient id="ic_swiggy_cut" x1="14%" y1="12%" x2="86%" y2="88%">
      <stop offset="0%" stop-color="#EA580C"/>
      <stop offset="54%" stop-color="#FC8019"/>
      <stop offset="100%" stop-color="#C2410C"/>
    </linearGradient>
    <linearGradient id="ic_swiggy_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_swiggy_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#7C2D12" stop-opacity="0.74"/>
      <stop offset="34%" stop-color="#EA580C" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#FDE68A" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_swiggy_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#FED7AA" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#FB923C" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_swiggy_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#7C2D12" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_swiggy_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_swiggy_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_swiggy_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_swiggy_contact)"/>
  <g clip-path="url(#ic_swiggy_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_swiggy_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_swiggy_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#C2410C" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.6,4.2)" filter="url(#ic_swiggy_gshadow)" opacity="0.44">
      <path d="M60 25 C44.5 25 33.8 36 33.8 50.2 C33.8 64.2 47.4 76.2 57.1 91.6 C58.5 93.8 61.5 93.8 62.9 91.6 C72.6 76.2 86.2 64.2 86.2 50.2 C86.2 36 75.5 25 60 25 Z" fill="#431407"/>
    </g>
    <path d="M60 25 C44.5 25 33.8 36 33.8 50.2 C33.8 58.6 38.6 66.2 45.2 74.2 L57.1 91.6 C58.5 93.8 61.5 93.8 62.9 91.6 L74.8 74.2 C81.4 66.2 86.2 58.6 86.2 50.2 C86.2 36 75.5 25 60 25 Z" fill="url(#ic_swiggy_glyph)" stroke="#FFFFFF" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M84.4 45.8 L60.5 45.8 C54.5 45.8 52.8 49.4 55.6 51.8 C58.2 54 67.2 54.4 71.2 58.8 C75.2 63.2 71.8 70.6 63.4 71.4 L51.4 71.4" fill="none" stroke="url(#ic_swiggy_cut)" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M62.4 39.2 L62.4 45.8 M57.6 71.4 L57.6 78.2" fill="none" stroke="url(#ic_swiggy_cut)" stroke-width="4.4" stroke-linecap="round"/>
    <path d="M40.5 46.5 C40.5 36.2 48.8 29 60 28.8 C67 28.8 72.5 31.6 76.2 36.2" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.92"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_swiggy_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_swiggy_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_swiggy_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_swiggy_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_swiggy_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_swiggy_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 3. Zomato — Group: food, Folder: Food
   * ------------------------------------------------------------------------ */
  {
    id: "zomato",
    pkg: "com.application.zomato",
    name: "Zomato",
    group: "food",
    folder: "Food",
    tintName: "Zomato Crimson",
    tintHex: "#E23744",
    causticHex: "#DC2626",
    notes: "Signature Zomato crimson-red (#E23744 / #DC2626) thick molded crystal cube with rose-ruby inner refraction, suspending a bold sculpted glossy porcelain-white italic 'zomato' geometric vector wordmark.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_zomato_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_zomato_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E23744" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#FB7185" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#E23744" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_zomato_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#450A0A" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#450A0A" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#450A0A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_zomato_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#BE1E2D" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#E23744" stop-opacity="0.86"/>
      <stop offset="74%" stop-color="#F43F5E" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#DC2626" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_zomato_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FFE4E6" stop-opacity="0.70"/>
      <stop offset="48%" stop-color="#FDA4AF" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#881337" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_zomato_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#FFF5F6"/>
      <stop offset="100%" stop-color="#FFE4E6"/>
    </linearGradient>
    <linearGradient id="ic_zomato_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_zomato_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#7F1D1D" stop-opacity="0.76"/>
      <stop offset="34%" stop-color="#DC2626" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#FDA4AF" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_zomato_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#FECDD3" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#FB7185" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_zomato_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#7F1D1D" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.13"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_zomato_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_zomato_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_zomato_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_zomato_contact)"/>
  <g clip-path="url(#ic_zomato_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_zomato_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_zomato_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#B91C1C" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.2,3.8) translate(60,60) skewX(-9) translate(-60,-60)" filter="url(#ic_zomato_gshadow)" opacity="0.46" fill="#450A0A">
      <path d="M18.5 52.8 L30.2 52.8 L30.2 55.9 L23.5 64.1 L30.3 64.1 L30.3 67.6 L18.3 67.6 L18.3 64.5 L25 56.3 L18.5 56.3 Z"/>
      <path fill-rule="evenodd" d="M38.2 52.3 C42.4 52.3 45.1 55.4 45.1 60.2 C45.1 65 42.4 68.1 38.2 68.1 C34 68.1 31.3 65 31.3 60.2 C31.3 55.4 34 52.3 38.2 52.3 Z M38.2 55.7 C36.2 55.7 35.1 57.5 35.1 60.2 C35.1 62.9 36.2 64.7 38.2 64.7 C40.2 64.7 41.3 62.9 41.3 60.2 C41.3 57.5 40.2 55.7 38.2 55.7 Z"/>
      <path d="M46.8 52.8 L50.4 52.8 L50.4 54.6 C51.3 53.1 52.7 52.3 54.3 52.3 C56.1 52.3 57.3 53.2 57.9 54.7 C58.9 53.1 60.4 52.3 62.2 52.3 C64.9 52.3 66.5 54.3 66.5 57.7 L66.5 67.6 L62.8 67.6 L62.8 58.6 C62.8 56.7 62 55.8 60.7 55.8 C59.4 55.8 58.5 56.9 58.5 58.9 L58.5 67.6 L54.8 67.6 L54.8 58.6 C54.8 56.7 54 55.8 52.7 55.8 C51.4 55.8 50.5 56.9 50.5 58.9 L50.5 67.6 L46.8 67.6 Z"/>
      <path fill-rule="evenodd" d="M74.3 52.3 C75.7 52.3 76.9 52.9 77.7 53.9 L77.7 52.8 L81.3 52.8 L81.3 67.6 L77.7 67.6 L77.7 66.3 C76.9 67.4 75.7 68.1 74.2 68.1 C70.5 68.1 68 65 68 60.2 C68 55.4 70.6 52.3 74.3 52.3 Z M74.9 55.8 C73 55.8 71.8 57.5 71.8 60.2 C71.8 62.9 73 64.6 74.9 64.6 C76.7 64.6 77.9 62.9 77.9 60.2 C77.9 57.5 76.7 55.8 74.9 55.8 Z"/>
      <path d="M84.3 48.2 L88 47.4 L88 52.8 L90.8 52.8 L90.8 56.1 L88 56.1 L88 62.5 C88 64 88.6 64.6 89.8 64.6 C90.3 64.6 90.7 64.5 91 64.4 L91 67.6 C90.3 67.9 89.4 68.1 88.4 68.1 C85.6 68.1 84.3 66.4 84.3 63.1 L84.3 56.1 L82.3 56.1 L82.3 52.8 L84.3 52.8 Z"/>
      <path fill-rule="evenodd" d="M98.4 52.3 C102.6 52.3 105.3 55.4 105.3 60.2 C105.3 65 102.6 68.1 98.4 68.1 C94.2 68.1 91.5 65 91.5 60.2 C91.5 55.4 94.2 52.3 98.4 52.3 Z M98.4 55.7 C96.4 55.7 95.3 57.5 95.3 60.2 C95.3 62.9 96.4 64.7 98.4 64.7 C100.4 64.7 101.5 62.9 101.5 60.2 C101.5 57.5 100.4 55.7 98.4 55.7 Z"/>
    </g>
    <g transform="translate(60,60) skewX(-9) translate(-60,-60)" fill="url(#ic_zomato_glyph)" stroke="#FFFFFF" stroke-width="0.45" stroke-linejoin="round">
      <path d="M18.5 52.8 L30.2 52.8 L30.2 55.9 L23.5 64.1 L30.3 64.1 L30.3 67.6 L18.3 67.6 L18.3 64.5 L25 56.3 L18.5 56.3 Z"/>
      <path fill-rule="evenodd" d="M38.2 52.3 C42.4 52.3 45.1 55.4 45.1 60.2 C45.1 65 42.4 68.1 38.2 68.1 C34 68.1 31.3 65 31.3 60.2 C31.3 55.4 34 52.3 38.2 52.3 Z M38.2 55.7 C36.2 55.7 35.1 57.5 35.1 60.2 C35.1 62.9 36.2 64.7 38.2 64.7 C40.2 64.7 41.3 62.9 41.3 60.2 C41.3 57.5 40.2 55.7 38.2 55.7 Z"/>
      <path d="M46.8 52.8 L50.4 52.8 L50.4 54.6 C51.3 53.1 52.7 52.3 54.3 52.3 C56.1 52.3 57.3 53.2 57.9 54.7 C58.9 53.1 60.4 52.3 62.2 52.3 C64.9 52.3 66.5 54.3 66.5 57.7 L66.5 67.6 L62.8 67.6 L62.8 58.6 C62.8 56.7 62 55.8 60.7 55.8 C59.4 55.8 58.5 56.9 58.5 58.9 L58.5 67.6 L54.8 67.6 L54.8 58.6 C54.8 56.7 54 55.8 52.7 55.8 C51.4 55.8 50.5 56.9 50.5 58.9 L50.5 67.6 L46.8 67.6 Z"/>
      <path fill-rule="evenodd" d="M74.3 52.3 C75.7 52.3 76.9 52.9 77.7 53.9 L77.7 52.8 L81.3 52.8 L81.3 67.6 L77.7 67.6 L77.7 66.3 C76.9 67.4 75.7 68.1 74.2 68.1 C70.5 68.1 68 65 68 60.2 C68 55.4 70.6 52.3 74.3 52.3 Z M74.9 55.8 C73 55.8 71.8 57.5 71.8 60.2 C71.8 62.9 73 64.6 74.9 64.6 C76.7 64.6 77.9 62.9 77.9 60.2 C77.9 57.5 76.7 55.8 74.9 55.8 Z"/>
      <path d="M84.3 48.2 L88 47.4 L88 52.8 L90.8 52.8 L90.8 56.1 L88 56.1 L88 62.5 C88 64 88.6 64.6 89.8 64.6 C90.3 64.6 90.7 64.5 91 64.4 L91 67.6 C90.3 67.9 89.4 68.1 88.4 68.1 C85.6 68.1 84.3 66.4 84.3 63.1 L84.3 56.1 L82.3 56.1 L82.3 52.8 L84.3 52.8 Z"/>
      <path fill-rule="evenodd" d="M98.4 52.3 C102.6 52.3 105.3 55.4 105.3 60.2 C105.3 65 102.6 68.1 98.4 68.1 C94.2 68.1 91.5 65 91.5 60.2 C91.5 55.4 94.2 52.3 98.4 52.3 Z M98.4 55.7 C96.4 55.7 95.3 57.5 95.3 60.2 C95.3 62.9 96.4 64.7 98.4 64.7 C100.4 64.7 101.5 62.9 101.5 60.2 C101.5 57.5 100.4 55.7 98.4 55.7 Z"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_zomato_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_zomato_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_zomato_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_zomato_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_zomato_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_zomato_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 4. Domino's — Group: food, Folder: Food
   * ------------------------------------------------------------------------ */
  {
    id: "dominos",
    pkg: "com.Dominos",
    name: "Domino's",
    group: "food",
    folder: "Food",
    tintName: "Domino's Sapphire",
    tintHex: "#006491",
    causticHex: "#0284C7",
    notes: "Rich Domino's sapphire-blue (#006491 / #0284C7) thick molded crystal cube encasing a glossy 45-degree tilted 3D split domino tile in porcelain white, with a Ruby-Red (#E31837) top half bearing 1 white pip and a Cerulean-Blue bottom half bearing 2 white pips.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_dominos_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_dominos_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0284C7" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#0284C7" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_dominos_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#082F49" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#082F49" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#082F49" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_dominos_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#004C70" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#006491" stop-opacity="0.86"/>
      <stop offset="74%" stop-color="#0284C7" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#0369A1" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_dominos_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#BAE6FD" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#38BDF8" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#0C4A6E" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_dominos_frame" x1="16%" y1="10%" x2="84%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#E0F2FE"/>
    </linearGradient>
    <linearGradient id="ic_dominos_red" x1="14%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#F43F5E"/>
      <stop offset="48%" stop-color="#E31837"/>
      <stop offset="100%" stop-color="#B91C1C"/>
    </linearGradient>
    <linearGradient id="ic_dominos_blue" x1="14%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#0EA5E9"/>
      <stop offset="50%" stop-color="#006491"/>
      <stop offset="100%" stop-color="#00496B"/>
    </linearGradient>
    <linearGradient id="ic_dominos_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_dominos_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#082F49" stop-opacity="0.76"/>
      <stop offset="34%" stop-color="#0369A1" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#7DD3FC" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_dominos_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#BAE6FD" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#38BDF8" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_dominos_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#082F49" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_dominos_gshadow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_dominos_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_dominos_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_dominos_contact)"/>
  <g clip-path="url(#ic_dominos_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_dominos_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_dominos_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0C4A6E" stroke-opacity="0.30" stroke-width="5"/>
    <g transform="translate(2.5,4.2) rotate(45 60 60)" filter="url(#ic_dominos_gshadow)" opacity="0.46">
      <rect x="42" y="24" width="36" height="72" rx="7.5" fill="#082F49"/>
    </g>
    <g transform="rotate(45 60 60)">
      <rect x="42" y="24" width="36" height="72" rx="7.5" fill="url(#ic_dominos_frame)" stroke="#FFFFFF" stroke-width="1.2"/>
      <rect x="45.2" y="27.2" width="29.6" height="31.0" rx="4.6" fill="url(#ic_dominos_red)"/>
      <rect x="45.2" y="61.8" width="29.6" height="31.0" rx="4.6" fill="url(#ic_dominos_blue)"/>
      <circle cx="60" cy="42.7" r="4.6" fill="#FFFFFF"/>
      <circle cx="52.6" cy="77.3" r="4.3" fill="#FFFFFF"/>
      <circle cx="67.4" cy="77.3" r="4.3" fill="#FFFFFF"/>
      <path d="M47 29.2 L72.5 29.2" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" opacity="0.62"/>
      <path d="M47 63.8 L72.5 63.8" fill="none" stroke="#BAE6FD" stroke-width="1.2" stroke-linecap="round" opacity="0.55"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_dominos_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_dominos_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_dominos_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_dominos_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_dominos_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_dominos_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 5. Third Wave — Group: food, Folder: Food
   * ------------------------------------------------------------------------ */
  {
    id: "third_wave",
    pkg: "in.thirdwavecoffee.android",
    name: "Third Wave",
    group: "food",
    folder: "Food",
    tintName: "Roastery Slate-Navy",
    tintHex: "#263744",
    causticHex: "#476278",
    notes: "Faithfully translates in.thirdwavecoffee.android.png into deep roastery slate-navy smoked crystal (#1B2934 -> #263744), suspending Third Wave's crisp sculpted porcelain-white minimalist teacup outline, right D-handle, and twin flowing coffee-wave crests inside.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_third_wave_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_third_wave_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#476278" stop-opacity="0.58"/>
      <stop offset="55%" stop-color="#64748B" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#476278" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_third_wave_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#090F15" stop-opacity="0.38"/>
      <stop offset="70%" stop-color="#090F15" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#090F15" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_third_wave_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#1A2630" stop-opacity="0.93"/>
      <stop offset="38%" stop-color="#263744" stop-opacity="0.88"/>
      <stop offset="74%" stop-color="#354B5C" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#1E2C37" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_third_wave_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.54"/>
      <stop offset="50%" stop-color="#475569" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0.18"/>
    </radialGradient>
    <linearGradient id="ic_third_wave_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="62%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <linearGradient id="ic_third_wave_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.56"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_third_wave_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.82"/>
      <stop offset="34%" stop-color="#334155" stop-opacity="0.58"/>
      <stop offset="70%" stop-color="#94A3B8" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_third_wave_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="28%" stop-color="#CBD5E1" stop-opacity="0.52"/>
      <stop offset="66%" stop-color="#64748B" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_third_wave_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.56"/>
    </linearGradient>
    <filter id="ic_third_wave_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_third_wave_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_third_wave_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_third_wave_contact)"/>
  <g clip-path="url(#ic_third_wave_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_third_wave_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_third_wave_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.08"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0F172A" stroke-opacity="0.34" stroke-width="5"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_third_wave_gshadow)" opacity="0.52">
      <path d="M24 44 L90 44 L90 48.5 C90 67.5 75.5 82.5 57 82.5 C38.5 82.5 24 67.5 24 48.5 Z" fill="none" stroke="#090F15" stroke-width="3.6" stroke-linejoin="miter"/>
      <path d="M89.2 49.5 L93.2 49.5 C96.5 49.5 98.8 51.8 98.8 55 C98.8 58.2 96.5 60.5 93.2 60.5 L87.8 60.5" fill="none" stroke="#090F15" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M31.2 58.5 C35 52.5 45.5 54 55 58.2 C65 62.5 76.5 63.5 83.2 54.5 C80.5 69 70 77.5 57 77.5 C44.5 77.5 34.5 69.8 31.2 58.5 Z" fill="#090F15"/>
    </g>
    <path d="M24 44 L90 44 L90 48.5 C90 67.5 75.5 82.5 57 82.5 C38.5 82.5 24 67.5 24 48.5 Z" fill="none" stroke="url(#ic_third_wave_glyph)" stroke-width="3.5" stroke-linejoin="miter"/>
    <path d="M89.2 49.5 L93.2 49.5 C96.5 49.5 98.8 51.8 98.8 55 C98.8 58.2 96.5 60.5 93.2 60.5 L87.8 60.5" fill="none" stroke="url(#ic_third_wave_glyph)" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M45.8 52.2 C50.5 47.6 56.5 48.6 63.6 52.6 C70.2 56.4 76.2 57.6 81.4 53.2 C77.6 60.2 70.6 62.6 63.2 59.6 C56.2 56.8 51 54.2 45.8 52.2 Z" fill="url(#ic_third_wave_glyph)"/>
    <path d="M29.6 52.8 C34.8 49.6 42.5 51.4 50.8 55.6 C55.2 57.8 59.4 59.8 63 61.2 C54.8 59.8 46.8 56.4 40.2 57.2 C35.5 57.8 33.2 60.4 31.4 63 C30.2 59.8 29.5 56.4 29.6 52.8 Z" fill="url(#ic_third_wave_glyph)"/>
    <path d="M32.2 63.2 C36.2 59.4 43.2 58.4 51.8 61.6 C61.2 65.2 72.2 66.8 83.2 55.2 C80.2 69.2 69.8 77.6 57 77.6 C45.4 77.6 36.2 71.8 32.2 63.2 Z" fill="url(#ic_third_wave_glyph)"/>
    <path d="M25.5 44 L88.5 44" fill="none" stroke="#FFFFFF" stroke-width="1.1" stroke-linecap="round" opacity="0.92"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_third_wave_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_third_wave_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_third_wave_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_third_wave_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_third_wave_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_third_wave_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 6. Licious — Group: food, Folder: Food
   * ------------------------------------------------------------------------ */
  {
    id: "licious",
    pkg: "com.licious",
    name: "Licious",
    group: "food",
    folder: "Food",
    tintName: "Licious Crimson-Pink",
    tintHex: "#D11243",
    causticHex: "#E11D48",
    notes: "Signature Licious crimson-pink (#D11243) thick molded crystal cube faithfully translating com.licious.png, suspending the sculpted porcelain-white 'Licious' script mark with its smile arc above the bold brush-script 'Sizz!' lightning emblem.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_licious_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_licious_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#D11243" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#F43F5E" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#D11243" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_licious_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#4C0519" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#4C0519" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#4C0519" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_licious_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#B00D37" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#D11243" stop-opacity="0.86"/>
      <stop offset="74%" stop-color="#EC244D" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#C8103D" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_licious_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FFE4E6" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FDA4AF" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#881337" stop-opacity="0.18"/>
    </radialGradient>
    <linearGradient id="ic_licious_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#FFF1F4"/>
      <stop offset="100%" stop-color="#FFE4E6"/>
    </linearGradient>
    <linearGradient id="ic_licious_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_licious_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#881337" stop-opacity="0.76"/>
      <stop offset="34%" stop-color="#D11243" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#FDA4AF" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_licious_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#FECDD3" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#FB7185" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_licious_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#881337" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_licious_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_licious_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_licious_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_licious_contact)"/>
  <g clip-path="url(#ic_licious_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_licious_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_licious_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#9F1239" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.2,3.8)" filter="url(#ic_licious_gshadow)" opacity="0.46" fill="#4C0519">
      <path d="M49.5 31.2 C51.6 31.2 52 33 51.4 35.6 L50.1 40.5 L53.2 40.3 C53.8 40.3 54 41.9 53 42.3 L47.7 42.3 C47.1 42.3 46.8 41.6 47.1 40.6 L48.8 33.4 C49 32.3 48.6 31.6 49.5 31.2 Z"/>
      <circle cx="56.5" cy="33" r="1.35"/>
      <path d="M54.8 35.6 L57.4 35.4 L56.1 40.4 C55.9 41.2 56.5 41.4 57 41.2 L56.6 42.3 C55.2 42.6 53.9 41.9 54.3 40.1 Z"/>
      <path d="M62.6 35.4 C63.8 35.4 64.4 36.2 64.2 37.3 L62.5 37.5 C62.5 36.8 62.2 36.5 61.6 36.5 C60.5 36.5 59.6 37.9 59.6 39.4 C59.6 40.4 60.2 41.1 61.2 41.1 C62.1 41.1 62.7 40.6 63.3 40 L63.7 41.2 C62.9 42.1 61.8 42.6 60.5 42.6 C58.5 42.6 57.5 41.2 57.7 39.2 C58 36.9 60.2 35.4 62.6 35.4 Z"/>
      <circle cx="67.4" cy="33" r="1.35"/>
      <path d="M65.8 35.6 L68.3 35.4 L67 40.4 C66.8 41.2 67.4 41.4 67.9 41.2 L67.5 42.3 C66.1 42.6 64.8 41.9 65.2 40.1 Z"/>
      <path fill-rule="evenodd" d="M72.8 35.3 C75.1 35.3 76.2 36.9 75.9 39.1 C75.6 41.3 73.7 42.6 71.5 42.6 C69.3 42.6 68.1 41.1 68.4 38.9 C68.8 36.6 70.6 35.3 72.8 35.3 Z M72.5 36.7 C71.3 36.7 70.5 37.7 70.3 39 C70.1 40.2 70.7 41.2 71.8 41.2 C73 41.2 73.8 40.2 74 38.9 C74.2 37.6 73.6 36.7 72.5 36.7 Z"/>
      <path d="M77.4 35.5 L79.7 35.5 L78.8 39.6 C78.6 40.5 79.1 40.9 79.8 40.9 C80.6 40.9 81.4 40 81.7 38.8 L82.4 35.5 L84.6 35.5 L83.4 41.2 C83.3 41.8 83.7 42 84.1 41.8 L83.8 42.6 C82.5 42.9 81.5 42.4 81.4 41.4 C80.6 42.2 79.7 42.6 78.7 42.6 C77.1 42.6 76.4 41.5 76.7 39.6 Z"/>
      <path d="M88.6 35.3 C89.6 35.3 90.2 35.8 90.3 36.3 L89.2 37.2 C89.1 36.9 88.8 36.6 88.3 36.6 C87.8 36.6 87.5 37 87.7 37.5 C88 38.1 90.2 39 90.1 40.8 C90 42.5 88.5 43.4 86.7 43.4 C85.3 43.4 84.4 42.6 84.6 41.6 C84.7 40.8 85.4 40.4 86.1 40.6 C86.4 41.4 86.8 41.8 87.4 41.8 C88 41.8 88.3 41.4 88.3 40.9 C88.3 40.1 86.1 39.2 86 37.5 C85.9 36.2 87.1 35.3 88.6 35.3 Z"/>
      <path d="M53.8 43.6 C56.8 47.6 64.2 48.2 68.4 43.6" fill="none" stroke="#4C0519" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M35.8 53.6 C31.4 51.8 25.4 53.5 23.6 58.6 C22.1 62.9 25.4 66.2 29.8 69.2 C34.5 72.4 36.2 76.2 33.4 80.5 C30.5 84.9 24.4 88.4 18.6 89.2 C16.4 89.5 15.6 87.2 17.1 85.1 C19.5 81.8 25.8 80 28.4 76.9 C29.8 75.2 28.6 73.1 25.4 70.9 C20.4 67.5 17.5 63.1 19.2 56.8 C21.2 49.4 29.6 46.2 36.6 49.4 C38.6 50.3 38.1 54.5 35.8 53.6 Z"/>
      <ellipse cx="44.8" cy="50.6" rx="2.7" ry="3.4" transform="rotate(8 44.8 50.6)"/>
      <path d="M40.8 56.8 L47.2 55.6 L44.4 63.4 L47.6 63.4 L38.6 84.4 C37.8 86.1 36.4 85.8 36.8 83.6 L39.6 69.8 L36.6 69.8 Z"/>
      <path d="M49.4 59.6 C54.8 59.6 61.5 56.8 66.4 56.8 C68.4 56.8 69.1 58.6 67.8 60.4 L55.6 75.6 C61.2 73.8 68.5 72.8 73.4 73.4 C70.8 76.6 65.4 79.4 58.8 80.6 C53.4 81.6 48.2 84.6 46.2 82.8 C44.4 81.2 46 77.2 49.4 72.8 L58.4 61.8 C54.6 62.6 50.6 63.6 48.6 62.4 C47.6 61.8 47.9 59.6 49.4 59.6 Z"/>
      <path d="M71.6 55.6 C77.6 55.6 84.8 52 90.2 52 C92.4 52 93.2 54.2 91.6 56.2 L78.8 71.8 C84.8 70.2 91.4 69.4 95.8 71.2 C97.4 71.8 97.4 74.6 95.2 76.2 C92.2 78.2 83.6 76.6 75.8 80.2 C72.2 81.8 68.8 81.4 67.4 79.8 C66.2 78.4 68.2 74.4 71.8 69.8 L81.8 57.6 C77.6 58.4 73.2 59.4 70.8 58.2 C69.8 57.6 70.1 55.6 71.6 55.6 Z"/>
      <path d="M101.2 31.4 C104.2 30.8 106.8 33.4 105.6 36.2 C102.6 43.2 100.6 55.4 98.8 74.6 C98.5 77.6 95.6 77.6 95.2 74.8 C93.8 63.2 95.6 45.2 99 33.8 C99.5 32.2 100.2 31.6 101.2 31.4 Z"/>
    </g>
    <g fill="url(#ic_licious_glyph)" stroke="#FFFFFF" stroke-width="0.35" stroke-linejoin="round">
      <path d="M49.5 31.2 C51.6 31.2 52 33 51.4 35.6 L50.1 40.5 L53.2 40.3 C53.8 40.3 54 41.9 53 42.3 L47.7 42.3 C47.1 42.3 46.8 41.6 47.1 40.6 L48.8 33.4 C49 32.3 48.6 31.6 49.5 31.2 Z"/>
      <circle cx="56.5" cy="33" r="1.35"/>
      <path d="M54.8 35.6 L57.4 35.4 L56.1 40.4 C55.9 41.2 56.5 41.4 57 41.2 L56.6 42.3 C55.2 42.6 53.9 41.9 54.3 40.1 Z"/>
      <path d="M62.6 35.4 C63.8 35.4 64.4 36.2 64.2 37.3 L62.5 37.5 C62.5 36.8 62.2 36.5 61.6 36.5 C60.5 36.5 59.6 37.9 59.6 39.4 C59.6 40.4 60.2 41.1 61.2 41.1 C62.1 41.1 62.7 40.6 63.3 40 L63.7 41.2 C62.9 42.1 61.8 42.6 60.5 42.6 C58.5 42.6 57.5 41.2 57.7 39.2 C58 36.9 60.2 35.4 62.6 35.4 Z"/>
      <circle cx="67.4" cy="33" r="1.35"/>
      <path d="M65.8 35.6 L68.3 35.4 L67 40.4 C66.8 41.2 67.4 41.4 67.9 41.2 L67.5 42.3 C66.1 42.6 64.8 41.9 65.2 40.1 Z"/>
      <path fill-rule="evenodd" d="M72.8 35.3 C75.1 35.3 76.2 36.9 75.9 39.1 C75.6 41.3 73.7 42.6 71.5 42.6 C69.3 42.6 68.1 41.1 68.4 38.9 C68.8 36.6 70.6 35.3 72.8 35.3 Z M72.5 36.7 C71.3 36.7 70.5 37.7 70.3 39 C70.1 40.2 70.7 41.2 71.8 41.2 C73 41.2 73.8 40.2 74 38.9 C74.2 37.6 73.6 36.7 72.5 36.7 Z"/>
      <path d="M77.4 35.5 L79.7 35.5 L78.8 39.6 C78.6 40.5 79.1 40.9 79.8 40.9 C80.6 40.9 81.4 40 81.7 38.8 L82.4 35.5 L84.6 35.5 L83.4 41.2 C83.3 41.8 83.7 42 84.1 41.8 L83.8 42.6 C82.5 42.9 81.5 42.4 81.4 41.4 C80.6 42.2 79.7 42.6 78.7 42.6 C77.1 42.6 76.4 41.5 76.7 39.6 Z"/>
      <path d="M88.6 35.3 C89.6 35.3 90.2 35.8 90.3 36.3 L89.2 37.2 C89.1 36.9 88.8 36.6 88.3 36.6 C87.8 36.6 87.5 37 87.7 37.5 C88 38.1 90.2 39 90.1 40.8 C90 42.5 88.5 43.4 86.7 43.4 C85.3 43.4 84.4 42.6 84.6 41.6 C84.7 40.8 85.4 40.4 86.1 40.6 C86.4 41.4 86.8 41.8 87.4 41.8 C88 41.8 88.3 41.4 88.3 40.9 C88.3 40.1 86.1 39.2 86 37.5 C85.9 36.2 87.1 35.3 88.6 35.3 Z"/>
      <path d="M53.8 43.6 C56.8 47.6 64.2 48.2 68.4 43.6" fill="none" stroke="url(#ic_licious_glyph)" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M35.8 53.6 C31.4 51.8 25.4 53.5 23.6 58.6 C22.1 62.9 25.4 66.2 29.8 69.2 C34.5 72.4 36.2 76.2 33.4 80.5 C30.5 84.9 24.4 88.4 18.6 89.2 C16.4 89.5 15.6 87.2 17.1 85.1 C19.5 81.8 25.8 80 28.4 76.9 C29.8 75.2 28.6 73.1 25.4 70.9 C20.4 67.5 17.5 63.1 19.2 56.8 C21.2 49.4 29.6 46.2 36.6 49.4 C38.6 50.3 38.1 54.5 35.8 53.6 Z"/>
      <ellipse cx="44.8" cy="50.6" rx="2.7" ry="3.4" transform="rotate(8 44.8 50.6)"/>
      <path d="M40.8 56.8 L47.2 55.6 L44.4 63.4 L47.6 63.4 L38.6 84.4 C37.8 86.1 36.4 85.8 36.8 83.6 L39.6 69.8 L36.6 69.8 Z"/>
      <path d="M49.4 59.6 C54.8 59.6 61.5 56.8 66.4 56.8 C68.4 56.8 69.1 58.6 67.8 60.4 L55.6 75.6 C61.2 73.8 68.5 72.8 73.4 73.4 C70.8 76.6 65.4 79.4 58.8 80.6 C53.4 81.6 48.2 84.6 46.2 82.8 C44.4 81.2 46 77.2 49.4 72.8 L58.4 61.8 C54.6 62.6 50.6 63.6 48.6 62.4 C47.6 61.8 47.9 59.6 49.4 59.6 Z"/>
      <path d="M71.6 55.6 C77.6 55.6 84.8 52 90.2 52 C92.4 52 93.2 54.2 91.6 56.2 L78.8 71.8 C84.8 70.2 91.4 69.4 95.8 71.2 C97.4 71.8 97.4 74.6 95.2 76.2 C92.2 78.2 83.6 76.6 75.8 80.2 C72.2 81.8 68.8 81.4 67.4 79.8 C66.2 78.4 68.2 74.4 71.8 69.8 L81.8 57.6 C77.6 58.4 73.2 59.4 70.8 58.2 C69.8 57.6 70.1 55.6 71.6 55.6 Z"/>
      <path d="M101.2 31.4 C104.2 30.8 106.8 33.4 105.6 36.2 C102.6 43.2 100.6 55.4 98.8 74.6 C98.5 77.6 95.6 77.6 95.2 74.8 C93.8 63.2 95.6 45.2 99 33.8 C99.5 32.2 100.2 31.6 101.2 31.4 Z"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_licious_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_licious_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_licious_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_licious_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_licious_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_licious_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 7. District — Group: food, Folder: Food
   * ------------------------------------------------------------------------ */
  {
    id: "district",
    pkg: "com.application.zomato.district",
    name: "District",
    group: "food",
    folder: "Food",
    tintName: "Nightlife Indigo-Orchid",
    tintHex: "#5B21B6",
    causticHex: "#7C3AED",
    notes: "Faithfully translates com.application.zomato.district.png into deep nightlife indigo-violet crystal with a glowing top magenta-orchid bloom, tilted translucent architectural frame accents inside the rear chamber, and the bold cut-paper cream-ivory 'district' geometric vector wordmark.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_district_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_district_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#C026D3" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#7C3AED" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_district_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E1042" stop-opacity="0.38"/>
      <stop offset="70%" stop-color="#1E1042" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#1E1042" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_district_body" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#9333EA" stop-opacity="0.92"/>
      <stop offset="32%" stop-color="#5B21B6" stop-opacity="0.88"/>
      <stop offset="72%" stop-color="#4C1D95" stop-opacity="0.90"/>
      <stop offset="100%" stop-color="#3B0764" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_district_orchid" cx="46%" cy="8%" r="64%">
      <stop offset="0%" stop-color="#E879F9" stop-opacity="0.72"/>
      <stop offset="46%" stop-color="#A855F7" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#4C1D95" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_district_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#DDD6FE" stop-opacity="0.46"/>
      <stop offset="50%" stop-color="#7C3AED" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#2E1065" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_district_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FCFBF4"/>
      <stop offset="58%" stop-color="#F3EFE0"/>
      <stop offset="100%" stop-color="#E6E0CA"/>
    </linearGradient>
    <linearGradient id="ic_district_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.60"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_district_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#3B0764" stop-opacity="0.80"/>
      <stop offset="34%" stop-color="#7E22CE" stop-opacity="0.56"/>
      <stop offset="70%" stop-color="#D8B4FE" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_district_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="28%" stop-color="#E9D5FF" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#A855F7" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_district_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#2E1065" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_district_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_district_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_district_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_district_contact)"/>
  <g clip-path="url(#ic_district_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_district_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_district_orchid)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_district_bloom)"/>
    <g transform="rotate(21 60 60)" opacity="0.22">
      <rect x="46" y="42" width="28" height="36" rx="4" fill="#C4B5FD"/>
      <rect x="18" y="16" width="84" height="88" rx="6" fill="none" stroke="#C4B5FD" stroke-width="11"/>
    </g>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#3B0764" stroke-opacity="0.30" stroke-width="5"/>
    <g transform="translate(2.2,3.8)" filter="url(#ic_district_gshadow)" opacity="0.50" fill="#1E1042">
      <path fill-rule="evenodd" d="M25.6 46.2 L31.2 46.2 L31.2 72.2 L18.2 72.2 L17 55.4 L26.5 54.4 Z M20.8 58.9 L21.7 67.7 L27.6 67.3 L26.9 58.1 Z"/>
      <polygon points="32.9,53.9 37.6,53.9 35.8,58.2 32.9,58.2"/>
      <polygon points="32.9,59.8 36.2,59.8 37.3,72.2 32.9,72.2"/>
      <polygon points="39.8,53.9 47.4,53.9 46.4,58.3 42.1,58.3 41.6,60.3 49.2,62.3 48.2,72.2 39.2,72.2 38.4,67.6 44.6,68.6 45.2,65.2 37.8,63.3 37.3,61.6"/>
      <polygon points="52.4,46.2 57.6,46.2 57.1,53.9 60.1,53.9 60.8,58.1 56.9,58.1 56.4,68.1 60.6,66.6 62,72.2 52.4,72.2 52.4,58.1 49.4,58.1 50.6,53.9 52.4,53.9"/>
      <polygon points="62.2,53.9 66.2,53.9 66.9,58.6 69.2,53.9 71.5,53.9 73.6,59.2 67.4,62.8 69.5,72.2 64.6,72.2"/>
      <polygon points="75.2,53.9 79.8,53.9 79.3,58.2 76.2,58.2"/>
      <polygon points="76.2,59.8 79.3,59.8 79.3,72.2 74.6,72.2"/>
      <polygon points="81.6,53.9 90.2,53.9 88.9,58.1 84.8,58.9 86.2,67.4 91.5,67 92.6,72.2 81.6,72.2"/>
      <polygon points="94,46.2 98.8,46.2 98.8,53.9 101.2,53.9 101.9,58.1 98.8,58.1 98.8,67.7 102.4,66.4 103.5,72.2 94,72.2 94,58.1 91.2,58.1 92.2,53.9 94,53.9"/>
    </g>
    <g fill="url(#ic_district_glyph)" stroke="#FFFFFF" stroke-width="0.3" stroke-linejoin="miter">
      <path fill-rule="evenodd" d="M25.6 46.2 L31.2 46.2 L31.2 72.2 L18.2 72.2 L17 55.4 L26.5 54.4 Z M20.8 58.9 L21.7 67.7 L27.6 67.3 L26.9 58.1 Z"/>
      <polygon points="32.9,53.9 37.6,53.9 35.8,58.2 32.9,58.2"/>
      <polygon points="32.9,59.8 36.2,59.8 37.3,72.2 32.9,72.2"/>
      <polygon points="39.8,53.9 47.4,53.9 46.4,58.3 42.1,58.3 41.6,60.3 49.2,62.3 48.2,72.2 39.2,72.2 38.4,67.6 44.6,68.6 45.2,65.2 37.8,63.3 37.3,61.6"/>
      <polygon points="52.4,46.2 57.6,46.2 57.1,53.9 60.1,53.9 60.8,58.1 56.9,58.1 56.4,68.1 60.6,66.6 62,72.2 52.4,72.2 52.4,58.1 49.4,58.1 50.6,53.9 52.4,53.9"/>
      <polygon points="62.2,53.9 66.2,53.9 66.9,58.6 69.2,53.9 71.5,53.9 73.6,59.2 67.4,62.8 69.5,72.2 64.6,72.2"/>
      <polygon points="75.2,53.9 79.8,53.9 79.3,58.2 76.2,58.2"/>
      <polygon points="76.2,59.8 79.3,59.8 79.3,72.2 74.6,72.2"/>
      <polygon points="81.6,53.9 90.2,53.9 88.9,58.1 84.8,58.9 86.2,67.4 91.5,67 92.6,72.2 81.6,72.2"/>
      <polygon points="94,46.2 98.8,46.2 98.8,53.9 101.2,53.9 101.9,58.1 98.8,58.1 98.8,67.7 102.4,66.4 103.5,72.2 94,72.2 94,58.1 91.2,58.1 92.2,53.9 94,53.9"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_district_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_district_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_district_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_district_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_district_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_district_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 8. Zepto — Group: food, Folder: Grocery
   * ------------------------------------------------------------------------ */
  {
    id: "zepto",
    pkg: "com.zeptoconsumerapp",
    name: "Zepto",
    group: "food",
    folder: "Grocery",
    tintName: "Zepto Royal-Violet",
    tintHex: "#5B168E",
    causticHex: "#7C3AED",
    notes: "Iconic Zepto royal-violet (#4B0082 / #7C3AED) thick molded crystal cube suspending a sculpted glossy coral-pink ('#FF4569') bold geometric 'z' lightning-bolt speed emblem with gleaming porcelain-white flash highlight and violet floor caustic.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_zepto_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_zepto_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#EC4899" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#7C3AED" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_zepto_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#240046" stop-opacity="0.38"/>
      <stop offset="70%" stop-color="#240046" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#240046" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_zepto_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#3B0764" stop-opacity="0.93"/>
      <stop offset="38%" stop-color="#581C87" stop-opacity="0.88"/>
      <stop offset="74%" stop-color="#7C3AED" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#4B0082" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_zepto_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#F5D0FE" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#C084FC" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#2E1065" stop-opacity="0.18"/>
    </radialGradient>
    <linearGradient id="ic_zepto_coral" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FF7E9D"/>
      <stop offset="46%" stop-color="#FF4569"/>
      <stop offset="100%" stop-color="#E11D48"/>
    </linearGradient>
    <linearGradient id="ic_zepto_bolt" x1="16%" y1="10%" x2="84%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="62%" stop-color="#FFF1F5"/>
      <stop offset="100%" stop-color="#FECDD3"/>
    </linearGradient>
    <linearGradient id="ic_zepto_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_zepto_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#2E1065" stop-opacity="0.80"/>
      <stop offset="34%" stop-color="#6D28D9" stop-opacity="0.56"/>
      <stop offset="70%" stop-color="#F0ABFC" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_zepto_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#E9D5FF" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#C084FC" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_zepto_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#2E1065" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_zepto_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_zepto_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_zepto_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_zepto_contact)"/>
  <g clip-path="url(#ic_zepto_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_zepto_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_zepto_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.09"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#3B0764" stroke-opacity="0.32" stroke-width="5"/>
    <g transform="translate(2.5,4.2)" filter="url(#ic_zepto_gshadow)" opacity="0.50" fill="#240046">
      <path d="M35.5 34.5 L83.5 34.5 C87.5 34.5 89.2 39.2 86.4 42.2 L55.4 73.8 L84.2 73.8 C87.8 73.8 90.4 76.5 90.4 80.1 C90.4 83.7 87.8 86.4 84.2 86.4 L35.8 86.4 C31.8 86.4 30.1 81.7 32.9 78.7 L63.9 47.1 L35.5 47.1 C31.9 47.1 29.3 44.4 29.3 40.8 C29.3 37.2 31.9 34.5 35.5 34.5 Z"/>
    </g>
    <path d="M35.5 34.5 L83.5 34.5 C87.5 34.5 89.2 39.2 86.4 42.2 L55.4 73.8 L84.2 73.8 C87.8 73.8 90.4 76.5 90.4 80.1 C90.4 83.7 87.8 86.4 84.2 86.4 L35.8 86.4 C31.8 86.4 30.1 81.7 32.9 78.7 L63.9 47.1 L35.5 47.1 C31.9 47.1 29.3 44.4 29.3 40.8 C29.3 37.2 31.9 34.5 35.5 34.5 Z" fill="url(#ic_zepto_coral)" stroke="#FFE4E6" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M68.8 43.2 L47.2 61.4 L58.4 61.4 L51.4 77.6 L73.4 58.6 L62.2 58.6 Z" fill="url(#ic_zepto_bolt)" stroke="#FFFFFF" stroke-width="0.9" stroke-linejoin="round"/>
    <path d="M35.5 37.4 L80.5 37.4" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.82"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_zepto_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_zepto_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_zepto_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_zepto_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_zepto_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_zepto_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 9. Blinkit — Group: food, Folder: Grocery
   * ------------------------------------------------------------------------ */
  {
    id: "blinkit",
    pkg: "com.grofers.customerapp",
    name: "Blinkit",
    group: "food",
    folder: "Grocery",
    tintName: "Blinkit Electric-Yellow",
    tintHex: "#F8CB46",
    causticHex: "#FACC15",
    notes: "Iconic Blinkit electric-yellow (#F8CB46 / #FACC15) thick molded crystal cube with sunlit lemon-gold refraction, suspending a bold sculpted matte-black 'blink' + vibrant emerald-green (#0C831F) 'it' hand-crafted vector wordmark.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_blinkit_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_blinkit_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FACC15" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#FDE047" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#FACC15" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_blinkit_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#713F12" stop-opacity="0.30"/>
      <stop offset="70%" stop-color="#713F12" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#713F12" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_blinkit_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#EAB308" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#F8CB46" stop-opacity="0.88"/>
      <stop offset="74%" stop-color="#FDE047" stop-opacity="0.90"/>
      <stop offset="100%" stop-color="#FACC15" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_blinkit_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FEF9C3" stop-opacity="0.80"/>
      <stop offset="48%" stop-color="#FDE047" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#A16207" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_blinkit_black" x1="16%" y1="10%" x2="86%" y2="92%">
      <stop offset="0%" stop-color="#27272A"/>
      <stop offset="55%" stop-color="#18181B"/>
      <stop offset="100%" stop-color="#09090B"/>
    </linearGradient>
    <linearGradient id="ic_blinkit_green" x1="16%" y1="10%" x2="86%" y2="92%">
      <stop offset="0%" stop-color="#16A34A"/>
      <stop offset="55%" stop-color="#0C831F"/>
      <stop offset="100%" stop-color="#065F17"/>
    </linearGradient>
    <linearGradient id="ic_blinkit_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.66"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_blinkit_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#854D0E" stop-opacity="0.68"/>
      <stop offset="34%" stop-color="#CA8A04" stop-opacity="0.50"/>
      <stop offset="70%" stop-color="#FEF08A" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_blinkit_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="28%" stop-color="#FEF08A" stop-opacity="0.62"/>
      <stop offset="66%" stop-color="#FACC15" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_blinkit_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#854D0E" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.64"/>
    </linearGradient>
    <filter id="ic_blinkit_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.2"/>
    </filter>
    <filter id="ic_blinkit_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_blinkit_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_blinkit_contact)"/>
  <g clip-path="url(#ic_blinkit_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_blinkit_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_blinkit_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.14"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#CA8A04" stroke-opacity="0.26" stroke-width="5"/>
    <g transform="translate(2.0,3.4)" filter="url(#ic_blinkit_gshadow)" opacity="0.28" fill="#713F12">
      <path fill-rule="evenodd" d="M18.6 46.8 L22.8 46.8 L22.8 55.6 C23.8 54.4 25.3 53.7 27.1 53.7 C31.2 53.7 34.1 56.9 34.1 61.9 C34.1 66.9 31.2 70.1 27.1 70.1 C25.3 70.1 23.7 69.3 22.8 68.1 L22.8 69.6 L18.6 69.6 Z M26.2 57.3 C24.1 57.3 22.7 59.1 22.7 61.9 C22.7 64.7 24.1 66.5 26.2 66.5 C28.3 66.5 29.8 64.7 29.8 61.9 C29.8 59.1 28.3 57.3 26.2 57.3 Z"/>
      <rect x="36.4" y="46.8" width="4.2" height="22.8" rx="1.2"/>
      <circle cx="45.2" cy="49.2" r="2.35"/>
      <rect x="43.1" y="54.2" width="4.2" height="15.4" rx="1.2"/>
      <path d="M49.8 54.2 L54 54.2 L54 56.1 C55 54.5 56.6 53.7 58.6 53.7 C62 53.7 64.1 56 64.1 59.9 L64.1 69.6 L59.9 69.6 L59.9 60.8 C59.9 58.5 58.8 57.4 57.1 57.4 C55.2 57.4 54 58.7 54 61 L54 69.6 L49.8 69.6 Z"/>
      <path d="M66.8 46.8 L71 46.8 L71 59.6 L76.2 54.2 L81.2 54.2 L75.2 60.5 L81.6 69.6 L76.5 69.6 L72.3 63.1 L71 64.5 L71 69.6 L66.8 69.6 Z"/>
      <circle cx="85.2" cy="49.2" r="2.35"/>
      <rect x="83.1" y="54.2" width="4.2" height="15.4" rx="1.2"/>
      <path d="M91.4 49.4 L95.6 48.6 L95.6 54.2 L99.6 54.2 L99.6 57.7 L95.6 57.7 L95.6 64.1 C95.6 65.7 96.4 66.4 97.9 66.4 C98.6 66.4 99.2 66.3 99.7 66.1 L99.7 69.6 C98.8 69.9 97.7 70.1 96.5 70.1 C93.1 70.1 91.4 68.3 91.4 64.7 L91.4 57.7 L89 57.7 L89 54.2 L91.4 54.2 Z"/>
    </g>
    <g fill="url(#ic_blinkit_black)" stroke="#3F3F46" stroke-width="0.35" stroke-linejoin="round">
      <path fill-rule="evenodd" d="M18.6 46.8 L22.8 46.8 L22.8 55.6 C23.8 54.4 25.3 53.7 27.1 53.7 C31.2 53.7 34.1 56.9 34.1 61.9 C34.1 66.9 31.2 70.1 27.1 70.1 C25.3 70.1 23.7 69.3 22.8 68.1 L22.8 69.6 L18.6 69.6 Z M26.2 57.3 C24.1 57.3 22.7 59.1 22.7 61.9 C22.7 64.7 24.1 66.5 26.2 66.5 C28.3 66.5 29.8 64.7 29.8 61.9 C29.8 59.1 28.3 57.3 26.2 57.3 Z"/>
      <rect x="36.4" y="46.8" width="4.2" height="22.8" rx="1.2"/>
      <circle cx="45.2" cy="49.2" r="2.35"/>
      <rect x="43.1" y="54.2" width="4.2" height="15.4" rx="1.2"/>
      <path d="M49.8 54.2 L54 54.2 L54 56.1 C55 54.5 56.6 53.7 58.6 53.7 C62 53.7 64.1 56 64.1 59.9 L64.1 69.6 L59.9 69.6 L59.9 60.8 C59.9 58.5 58.8 57.4 57.1 57.4 C55.2 57.4 54 58.7 54 61 L54 69.6 L49.8 69.6 Z"/>
      <path d="M66.8 46.8 L71 46.8 L71 59.6 L76.2 54.2 L81.2 54.2 L75.2 60.5 L81.6 69.6 L76.5 69.6 L72.3 63.1 L71 64.5 L71 69.6 L66.8 69.6 Z"/>
    </g>
    <g fill="url(#ic_blinkit_green)" stroke="#16A34A" stroke-width="0.35" stroke-linejoin="round">
      <circle cx="85.2" cy="49.2" r="2.35"/>
      <rect x="83.1" y="54.2" width="4.2" height="15.4" rx="1.2"/>
      <path d="M91.4 49.4 L95.6 48.6 L95.6 54.2 L99.6 54.2 L99.6 57.7 L95.6 57.7 L95.6 64.1 C95.6 65.7 96.4 66.4 97.9 66.4 C98.6 66.4 99.2 66.3 99.7 66.1 L99.7 69.6 C98.8 69.9 97.7 70.1 96.5 70.1 C93.1 70.1 91.4 68.3 91.4 64.7 L91.4 57.7 L89 57.7 L89 54.2 L91.4 54.2 Z"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_blinkit_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_blinkit_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_blinkit_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_blinkit_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_blinkit_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_blinkit_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 10. DMart Ready — Group: food, Folder: Grocery
   * ------------------------------------------------------------------------ */
  {
    id: "dmart",
    pkg: "in.dmart",
    name: "DMart Ready",
    group: "food",
    folder: "Grocery",
    tintName: "DMart Emerald",
    tintHex: "#008B45",
    causticHex: "#16A34A",
    notes: "Signature DMart emerald-green (#008B45 / #16A34A) thick molded crystal cube with mint-jade lower bloom, suspending a bold sculpted porcelain-white 'D' monogram paired with a gleaming golden-yellow shopping-cart swoosh emblem.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_dmart_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_dmart_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#16A34A" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#4ADE80" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#16A34A" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_dmart_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#052E16" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#052E16" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#052E16" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_dmart_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#006B35" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#008B45" stop-opacity="0.86"/>
      <stop offset="74%" stop-color="#16A34A" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#007A3D" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_dmart_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#BBF7D0" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#4ADE80" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#14532D" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_dmart_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#F0FDF4"/>
      <stop offset="100%" stop-color="#DCFCE7"/>
    </linearGradient>
    <linearGradient id="ic_dmart_gold" x1="10%" y1="10%" x2="90%" y2="90%">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="50%" stop-color="#FACC15"/>
      <stop offset="100%" stop-color="#EAB308"/>
    </linearGradient>
    <linearGradient id="ic_dmart_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_dmart_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#052E16" stop-opacity="0.76"/>
      <stop offset="34%" stop-color="#008B45" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#86EFAC" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_dmart_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#BBF7D0" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#4ADE80" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_dmart_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#052E16" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_dmart_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_dmart_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_dmart_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_dmart_contact)"/>
  <g clip-path="url(#ic_dmart_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_dmart_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_dmart_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#14532D" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_dmart_gshadow)" opacity="0.44" fill="#052E16">
      <path fill-rule="evenodd" d="M32 30.5 L57.5 30.5 C73.2 30.5 83.2 40.2 83.2 54.5 C83.2 68.8 73.2 78.5 57.5 78.5 L32 78.5 Z M43.4 40.6 L43.4 68.4 L56.8 68.4 C65.8 68.4 71.5 62.9 71.5 54.5 C71.5 46.1 65.8 40.6 56.8 40.6 Z"/>
      <path d="M24.5 75.4 C39.5 86.2 64.5 88.2 85.4 79.4 L92.6 64.2 L64.5 64.2 L68.8 74.8 C53.2 80.2 37.2 79.6 24.5 75.4 Z"/>
      <circle cx="67.8" cy="87.6" r="4.2"/>
      <circle cx="84.2" cy="87.6" r="4.2"/>
    </g>
    <path fill-rule="evenodd" d="M32 30.5 L57.5 30.5 C73.2 30.5 83.2 40.2 83.2 54.5 C83.2 68.8 73.2 78.5 57.5 78.5 L32 78.5 Z M43.4 40.6 L43.4 68.4 L56.8 68.4 C65.8 68.4 71.5 62.9 71.5 54.5 C71.5 46.1 65.8 40.6 56.8 40.6 Z" fill="url(#ic_dmart_glyph)" stroke="#FFFFFF" stroke-width="1.1" stroke-linejoin="round"/>
    <path d="M34.5 33.4 L56.5 33.4 C66.2 33.4 73.8 38.2 77.6 45.2" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.90"/>
    <path d="M24.5 75.4 C39.5 86.2 64.5 88.2 85.4 79.4 L92.6 64.2 L64.5 64.2 L68.8 74.8 C53.2 80.2 37.2 79.6 24.5 75.4 Z" fill="url(#ic_dmart_gold)" stroke="#FEF9C3" stroke-width="1.1" stroke-linejoin="round"/>
    <path d="M68.2 67.2 L88.4 67.2" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.86"/>
    <circle cx="67.8" cy="87.6" r="4.2" fill="url(#ic_dmart_gold)" stroke="#FEF9C3" stroke-width="1"/>
    <circle cx="84.2" cy="87.6" r="4.2" fill="url(#ic_dmart_gold)" stroke="#FEF9C3" stroke-width="1"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_dmart_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_dmart_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_dmart_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_dmart_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_dmart_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_dmart_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 11. bigbasket — Group: food, Folder: Grocery
   * ------------------------------------------------------------------------ */
  {
    id: "bigbasket",
    pkg: "com.bigbasket.mobileapp",
    name: "bigbasket",
    group: "food",
    folder: "Grocery",
    tintName: "bigbasket Leaf-Green",
    tintHex: "#689F38",
    causticHex: "#84CC16",
    notes: "Fresh bigbasket leaf-green (#689F38 / #84CC16) thick molded crystal cube with sunlit chartreuse lower refraction, suspending a crisp sculpted ruby-red and porcelain-white stacked lowercase 'bb' vector monogram.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_bigbasket_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_bigbasket_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#84CC16" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#A3E635" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#84CC16" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_bigbasket_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1A2E05" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#1A2E05" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#1A2E05" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_bigbasket_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#4D7C0F" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#689F38" stop-opacity="0.86"/>
      <stop offset="74%" stop-color="#84CC16" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#65A30D" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_bigbasket_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#ECFCCB" stop-opacity="0.74"/>
      <stop offset="48%" stop-color="#BEF264" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#365314" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_bigbasket_ruby" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#F43F5E"/>
      <stop offset="48%" stop-color="#E11D48"/>
      <stop offset="100%" stop-color="#BE123C"/>
    </linearGradient>
    <linearGradient id="ic_bigbasket_white" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#F7FEE7"/>
      <stop offset="100%" stop-color="#ECFCCB"/>
    </linearGradient>
    <linearGradient id="ic_bigbasket_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_bigbasket_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#365314" stop-opacity="0.76"/>
      <stop offset="34%" stop-color="#65A30D" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#D9F99D" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_bigbasket_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#D9F99D" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#A3E635" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_bigbasket_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#365314" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_bigbasket_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_bigbasket_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_bigbasket_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_bigbasket_contact)"/>
  <g clip-path="url(#ic_bigbasket_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_bigbasket_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_bigbasket_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#3F6212" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.4,4.2)" filter="url(#ic_bigbasket_gshadow)" opacity="0.44" fill="#1A2E05">
      <path fill-rule="evenodd" d="M26 28.5 C26 26.8 27.3 25.5 29 25.5 L33.2 25.5 C34.9 25.5 36.2 26.8 36.2 28.5 L36.2 44.2 C38.6 41.9 42.1 40.5 46.2 40.5 C55.6 40.5 62.6 47.6 62.6 57.6 C62.6 67.6 55.6 74.7 46.2 74.7 C42 74.7 38.4 73.1 36 70.6 L36 71.5 C36 73.2 34.7 74.5 33 74.5 L29 74.5 C27.3 74.5 26 73.2 26 71.5 Z M44.4 49.4 C39.5 49.4 36.2 52.8 36.2 57.6 C36.2 62.4 39.5 65.8 44.4 65.8 C49.2 65.8 52.4 62.4 52.4 57.6 C52.4 52.8 49.2 49.4 44.4 49.4 Z"/>
      <path fill-rule="evenodd" d="M58.4 45.5 C58.4 43.8 59.7 42.5 61.4 42.5 L65.6 42.5 C67.3 42.5 68.6 43.8 68.6 45.5 L68.6 61.2 C71 58.9 74.5 57.5 78.6 57.5 C88 57.5 95 64.6 95 74.6 C95 84.6 88 91.7 78.6 91.7 C74.4 91.7 70.8 90.1 68.4 87.6 L68.4 88.5 C68.4 90.2 67.1 91.5 65.4 91.5 L61.4 91.5 C59.7 91.5 58.4 90.2 58.4 88.5 Z M76.8 66.4 C71.9 66.4 68.6 69.8 68.6 74.6 C68.6 79.4 71.9 82.8 76.8 82.8 C81.6 82.8 84.8 79.4 84.8 74.6 C84.8 69.8 81.6 66.4 76.8 66.4 Z"/>
    </g>
    <path fill-rule="evenodd" d="M26 28.5 C26 26.8 27.3 25.5 29 25.5 L33.2 25.5 C34.9 25.5 36.2 26.8 36.2 28.5 L36.2 44.2 C38.6 41.9 42.1 40.5 46.2 40.5 C55.6 40.5 62.6 47.6 62.6 57.6 C62.6 67.6 55.6 74.7 46.2 74.7 C42 74.7 38.4 73.1 36 70.6 L36 71.5 C36 73.2 34.7 74.5 33 74.5 L29 74.5 C27.3 74.5 26 73.2 26 71.5 Z M44.4 49.4 C39.5 49.4 36.2 52.8 36.2 57.6 C36.2 62.4 39.5 65.8 44.4 65.8 C49.2 65.8 52.4 62.4 52.4 57.6 C52.4 52.8 49.2 49.4 44.4 49.4 Z" fill="url(#ic_bigbasket_ruby)" stroke="#FFE4E6" stroke-width="1.35" stroke-linejoin="round"/>
    <path fill-rule="evenodd" d="M58.4 45.5 C58.4 43.8 59.7 42.5 61.4 42.5 L65.6 42.5 C67.3 42.5 68.6 43.8 68.6 45.5 L68.6 61.2 C71 58.9 74.5 57.5 78.6 57.5 C88 57.5 95 64.6 95 74.6 C95 84.6 88 91.7 78.6 91.7 C74.4 91.7 70.8 90.1 68.4 87.6 L68.4 88.5 C68.4 90.2 67.1 91.5 65.4 91.5 L61.4 91.5 C59.7 91.5 58.4 90.2 58.4 88.5 Z M76.8 66.4 C71.9 66.4 68.6 69.8 68.6 74.6 C68.6 79.4 71.9 82.8 76.8 82.8 C81.6 82.8 84.8 79.4 84.8 74.6 C84.8 69.8 81.6 66.4 76.8 66.4 Z" fill="url(#ic_bigbasket_white)" stroke="#FFFFFF" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M28.8 29 L28.8 68" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.62"/>
    <path d="M61.2 46 L61.2 85" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.90"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_bigbasket_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_bigbasket_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_bigbasket_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_bigbasket_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_bigbasket_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_bigbasket_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 12. FoodBook — Group: food, Folder: null
   * ------------------------------------------------------------------------ */
  {
    id: "foodbook",
    pkg: "com.thesmartq.compass.foodbook",
    name: "FoodBook",
    group: "food",
    folder: null,
    tintName: "Warm Pumpkin-Orange",
    tintHex: "#EE6C1B",
    causticHex: "#F97316",
    notes: "Faithfully translates com.thesmartq.compass.foodbook.png into warm pumpkin-tangerine thick molded crystal (#D9570E -> #EE6C1B), suspending the clean sculpted porcelain-white 4x2 stacked geometric 'FOOD / BOOK' uppercase vector emblem.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_foodbook_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_foodbook_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F97316" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#FB923C" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#F97316" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_foodbook_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#431407" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#431407" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#431407" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_foodbook_body" x1="10%" y1="8%" x2="92%" y2="94%">
      <stop offset="0%" stop-color="#D9570E" stop-opacity="0.92"/>
      <stop offset="38%" stop-color="#EE6C1B" stop-opacity="0.86"/>
      <stop offset="74%" stop-color="#FA8634" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#E56013" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="ic_foodbook_bloom" cx="78%" cy="84%" r="64%">
      <stop offset="0%" stop-color="#FED7AA" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FDBA74" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#9A3412" stop-opacity="0.16"/>
    </radialGradient>
    <linearGradient id="ic_foodbook_glyph" x1="16%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#FFFBF5"/>
      <stop offset="100%" stop-color="#FFEDD5"/>
    </linearGradient>
    <linearGradient id="ic_foodbook_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_foodbook_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#7C2D12" stop-opacity="0.76"/>
      <stop offset="34%" stop-color="#EA580C" stop-opacity="0.54"/>
      <stop offset="70%" stop-color="#FDBA74" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_foodbook_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="28%" stop-color="#FED7AA" stop-opacity="0.58"/>
      <stop offset="66%" stop-color="#FB923C" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_foodbook_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#7C2D12" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.60"/>
    </linearGradient>
    <filter id="ic_foodbook_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_foodbook_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_foodbook_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_foodbook_contact)"/>
  <g clip-path="url(#ic_foodbook_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_foodbook_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_foodbook_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#C2410C" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.2,3.6)" filter="url(#ic_foodbook_gshadow)" opacity="0.44" fill="#431407">
      <path d="M29 41.2 L38.4 41.2 L38.4 44.6 L32.7 44.6 L32.7 47.4 L37.8 47.4 L37.8 50.7 L32.7 50.7 L32.7 56.2 L29 56.2 Z"/>
      <path fill-rule="evenodd" d="M49.8 40.9 C54.2 40.9 57.5 44.2 57.5 48.7 C57.5 53.2 54.2 56.5 49.8 56.5 C45.4 56.5 42.1 53.2 42.1 48.7 C42.1 44.2 45.4 40.9 49.8 40.9 Z M49.8 44.4 C47.4 44.4 45.8 46.2 45.8 48.7 C45.8 51.2 47.4 53 49.8 53 C52.2 53 53.8 51.2 53.8 48.7 C53.8 46.2 52.2 44.4 49.8 44.4 Z"/>
      <path fill-rule="evenodd" d="M68.8 40.9 C73.2 40.9 76.5 44.2 76.5 48.7 C76.5 53.2 73.2 56.5 68.8 56.5 C64.4 56.5 61.1 53.2 61.1 48.7 C61.1 44.2 64.4 40.9 68.8 40.9 Z M68.8 44.4 C66.4 44.4 64.8 46.2 64.8 48.7 C64.8 51.2 66.4 53 68.8 53 C71.2 53 72.8 51.2 72.8 48.7 C72.8 46.2 71.2 44.4 68.8 44.4 Z"/>
      <path fill-rule="evenodd" d="M80.5 41.2 L85.8 41.2 C90.4 41.2 93.4 44.1 93.4 48.7 C93.4 53.3 90.4 56.2 85.8 56.2 L80.5 56.2 Z M84.2 44.5 L84.2 52.9 L85.7 52.9 C88.3 52.9 89.7 51.3 89.7 48.7 C89.7 46.1 88.3 44.5 85.7 44.5 Z"/>
      <path fill-rule="evenodd" d="M29 63.2 L35.2 63.2 C38.4 63.2 40.3 64.8 40.3 67.2 C40.3 68.8 39.4 69.9 38.1 70.4 C39.8 70.9 40.8 72.2 40.8 74.1 C40.8 76.8 38.7 78.2 35.4 78.2 L29 78.2 Z M32.6 66.2 L32.6 69.2 L34.8 69.2 C36 69.2 36.7 68.6 36.7 67.7 C36.7 66.8 36 66.2 34.8 66.2 Z M32.6 72 L32.6 75.2 L35.1 75.2 C36.5 75.2 37.2 74.6 37.2 73.6 C37.2 72.6 36.5 72 35.1 72 Z"/>
      <path fill-rule="evenodd" d="M49.8 62.9 C54.2 62.9 57.5 66.2 57.5 70.7 C57.5 75.2 54.2 78.5 49.8 78.5 C45.4 78.5 42.1 75.2 42.1 70.7 C42.1 66.2 45.4 62.9 49.8 62.9 Z M49.8 66.4 C47.4 66.4 45.8 68.2 45.8 70.7 C45.8 73.2 47.4 75 49.8 75 C52.2 75 53.8 73.2 53.8 70.7 C53.8 68.2 52.2 66.4 49.8 66.4 Z"/>
      <path fill-rule="evenodd" d="M68.8 62.9 C73.2 62.9 76.5 66.2 76.5 70.7 C76.5 75.2 73.2 78.5 68.8 78.5 C64.4 78.5 61.1 75.2 61.1 70.7 C61.1 66.2 64.4 62.9 68.8 62.9 Z M68.8 66.4 C66.4 66.4 64.8 68.2 64.8 70.7 C64.8 73.2 66.4 75 68.8 75 C71.2 75 72.8 73.2 72.8 70.7 C72.8 68.2 71.2 66.4 68.8 66.4 Z"/>
      <path d="M80.5 63.2 L84.2 63.2 L84.2 69.5 L89.2 63.2 L93.4 63.2 L87.7 70.2 L93.8 78.2 L89.3 78.2 L84.2 71.3 L84.2 78.2 L80.5 78.2 Z"/>
    </g>
    <g fill="url(#ic_foodbook_glyph)" stroke="#FFFFFF" stroke-width="0.4" stroke-linejoin="round">
      <path d="M29 41.2 L38.4 41.2 L38.4 44.6 L32.7 44.6 L32.7 47.4 L37.8 47.4 L37.8 50.7 L32.7 50.7 L32.7 56.2 L29 56.2 Z"/>
      <path fill-rule="evenodd" d="M49.8 40.9 C54.2 40.9 57.5 44.2 57.5 48.7 C57.5 53.2 54.2 56.5 49.8 56.5 C45.4 56.5 42.1 53.2 42.1 48.7 C42.1 44.2 45.4 40.9 49.8 40.9 Z M49.8 44.4 C47.4 44.4 45.8 46.2 45.8 48.7 C45.8 51.2 47.4 53 49.8 53 C52.2 53 53.8 51.2 53.8 48.7 C53.8 46.2 52.2 44.4 49.8 44.4 Z"/>
      <path fill-rule="evenodd" d="M68.8 40.9 C73.2 40.9 76.5 44.2 76.5 48.7 C76.5 53.2 73.2 56.5 68.8 56.5 C64.4 56.5 61.1 53.2 61.1 48.7 C61.1 44.2 64.4 40.9 68.8 40.9 Z M68.8 44.4 C66.4 44.4 64.8 46.2 64.8 48.7 C64.8 51.2 66.4 53 68.8 53 C71.2 53 72.8 51.2 72.8 48.7 C72.8 46.2 71.2 44.4 68.8 44.4 Z"/>
      <path fill-rule="evenodd" d="M80.5 41.2 L85.8 41.2 C90.4 41.2 93.4 44.1 93.4 48.7 C93.4 53.3 90.4 56.2 85.8 56.2 L80.5 56.2 Z M84.2 44.5 L84.2 52.9 L85.7 52.9 C88.3 52.9 89.7 51.3 89.7 48.7 C89.7 46.1 88.3 44.5 85.7 44.5 Z"/>
      <path fill-rule="evenodd" d="M29 63.2 L35.2 63.2 C38.4 63.2 40.3 64.8 40.3 67.2 C40.3 68.8 39.4 69.9 38.1 70.4 C39.8 70.9 40.8 72.2 40.8 74.1 C40.8 76.8 38.7 78.2 35.4 78.2 L29 78.2 Z M32.6 66.2 L32.6 69.2 L34.8 69.2 C36 69.2 36.7 68.6 36.7 67.7 C36.7 66.8 36 66.2 34.8 66.2 Z M32.6 72 L32.6 75.2 L35.1 75.2 C36.5 75.2 37.2 74.6 37.2 73.6 C37.2 72.6 36.5 72 35.1 72 Z"/>
      <path fill-rule="evenodd" d="M49.8 62.9 C54.2 62.9 57.5 66.2 57.5 70.7 C57.5 75.2 54.2 78.5 49.8 78.5 C45.4 78.5 42.1 75.2 42.1 70.7 C42.1 66.2 45.4 62.9 49.8 62.9 Z M49.8 66.4 C47.4 66.4 45.8 68.2 45.8 70.7 C45.8 73.2 47.4 75 49.8 75 C52.2 75 53.8 73.2 53.8 70.7 C53.8 68.2 52.2 66.4 49.8 66.4 Z"/>
      <path fill-rule="evenodd" d="M68.8 62.9 C73.2 62.9 76.5 66.2 76.5 70.7 C76.5 75.2 73.2 78.5 68.8 78.5 C64.4 78.5 61.1 75.2 61.1 70.7 C61.1 66.2 64.4 62.9 68.8 62.9 Z M68.8 66.4 C66.4 66.4 64.8 68.2 64.8 70.7 C64.8 73.2 66.4 75 68.8 75 C71.2 75 72.8 73.2 72.8 70.7 C72.8 68.2 71.2 66.4 68.8 66.4 Z"/>
      <path d="M80.5 63.2 L84.2 63.2 L84.2 69.5 L89.2 63.2 L93.4 63.2 L87.7 70.2 L93.8 78.2 L89.3 78.2 L84.2 71.3 L84.2 78.2 L80.5 78.2 Z"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_foodbook_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.48" filter="url(#ic_foodbook_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_foodbook_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_foodbook_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_foodbook_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_foodbook_outerRim)" stroke-width="1.7"/>
</svg>`
  }
];
