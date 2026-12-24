/* ============================================================================
 * Obsidian Launcher — Theme #1: Encased Thick Glass
 * App Drawer Batch 4: Social, Comms & India Consumer (14 Hand-Crafted SVGs)
 *
 * Schema per entry:
 *   { id, pkg, name, group, folder, tintName, tintHex, causticHex, notes, svg }
 *
 * Groups:
 *   - "social_comms" (6): Discord, LinkedIn, Reddit, Telegram, X, Zoom
 *   - "india_consumer" (8): Airtel, BookMyShow, Yatra, Urban Company,
 *                           SBI Rewardz, Shell Asia, LUZO, DiskWala
 *
 * All entries represent clean everyday official brand artwork (NO holiday or
 * Christmas decorations). All SVG <defs> IDs are uniquely prefixed ic_<id>_.
 * ============================================================================ */

window.THICK_GLASS_DRAWER_SOCIAL_INDIA = [
  /* --------------------------------------------------------------------------
   * 1. Discord — Group: social_comms
   * ------------------------------------------------------------------------ */
  {
    id: "discord",
    pkg: "com.discord",
    name: "Discord",
    group: "social_comms",
    folder: null,
    tintName: "Discord Blurple Crystal",
    tintHex: "#5865F2",
    causticHex: "#4752C4",
    notes: "Vivid official Discord Blurple (#5865F2) thick molded crystal tile encasing a crisp sculpted porcelain-white Clyde controller mark with eye cutouts revealing the glowing Blurple core beneath.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_discord_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_discord_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#5865F2" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#818CF8" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#5865F2" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_discord_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E1B4B" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#1E1B4B" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#1E1B4B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_discord_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#7289FF" stop-opacity="0.94"/>
      <stop offset="46%" stop-color="#5865F2" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#404EED" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="ic_discord_bloom" cx="76%" cy="82%" r="62%">
      <stop offset="0%" stop-color="#A5B4FC" stop-opacity="0.46"/>
      <stop offset="48%" stop-color="#5865F2" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#312E81" stop-opacity="0.22"/>
    </radialGradient>
    <linearGradient id="ic_discord_glyph" x1="18%" y1="10%" x2="82%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="68%" stop-color="#F1F5FF"/>
      <stop offset="100%" stop-color="#DCE4FF"/>
    </linearGradient>
    <linearGradient id="ic_discord_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_discord_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#C7D2FE" stop-opacity="0.82"/>
      <stop offset="42%" stop-color="#5865F2" stop-opacity="0.56"/>
      <stop offset="78%" stop-color="#4338CA" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_discord_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="32%" stop-color="#C7D2FE" stop-opacity="0.52"/>
      <stop offset="68%" stop-color="#818CF8" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_discord_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#1E1B4B" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_discord_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_discord_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_discord_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_discord_contact)"/>
  <g clip-path="url(#ic_discord_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_discord_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_discord_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.11"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#312E81" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_discord_gshadow)" opacity="0.34">
      <g transform="translate(26.9,34.9) scale(0.52)">
        <path fill-rule="evenodd" fill="#1E1B4B" d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.42,65.69,73.26,60,73.26,53s5-12.74,11.43-12.74S96.26,46,96.15,53,91.08,65.69,84.69,65.69Z"/>
      </g>
    </g>
    <g transform="translate(26.9,34.9) scale(0.52)">
      <path fill-rule="evenodd" fill="url(#ic_discord_glyph)" stroke="#FFFFFF" stroke-width="1.3" stroke-opacity="0.7" d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.42,65.69,73.26,60,73.26,53s5-12.74,11.43-12.74S96.26,46,96.15,53,91.08,65.69,84.69,65.69Z"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_discord_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.50" filter="url(#ic_discord_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_discord_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_discord_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_discord_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_discord_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 2. LinkedIn — Group: social_comms
   * ------------------------------------------------------------------------ */
  {
    id: "linkedin",
    pkg: "com.linkedin.android",
    name: "LinkedIn",
    group: "social_comms",
    folder: null,
    tintName: "LinkedIn Sapphire Crystal",
    tintHex: "#0A66C2",
    causticHex: "#0A66C2",
    notes: "Authentic LinkedIn blue (#0A66C2) optical glass tile with deep sapphire inner rim refraction and bold sculpted porcelain-white lowercase 'in' letterforms.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_linkedin_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_linkedin_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0A66C2" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#0A66C2" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_linkedin_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#082F49" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#082F49" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#082F49" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_linkedin_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#2282DB" stop-opacity="0.94"/>
      <stop offset="48%" stop-color="#0A66C2" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#004182" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="ic_linkedin_bloom" cx="76%" cy="82%" r="62%">
      <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.44"/>
      <stop offset="50%" stop-color="#0A66C2" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#003166" stop-opacity="0.24"/>
    </radialGradient>
    <linearGradient id="ic_linkedin_glyph" x1="16%" y1="8%" x2="84%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="70%" stop-color="#F0F7FF"/>
      <stop offset="100%" stop-color="#D6E8FF"/>
    </linearGradient>
    <linearGradient id="ic_linkedin_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_linkedin_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#BAE6FD" stop-opacity="0.80"/>
      <stop offset="44%" stop-color="#0A66C2" stop-opacity="0.56"/>
      <stop offset="78%" stop-color="#004182" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_linkedin_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="32%" stop-color="#BAE6FD" stop-opacity="0.50"/>
      <stop offset="68%" stop-color="#38BDF8" stop-opacity="0.40"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_linkedin_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#082F49" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_linkedin_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_linkedin_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_linkedin_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_linkedin_contact)"/>
  <g clip-path="url(#ic_linkedin_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_linkedin_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_linkedin_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#003366" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_linkedin_gshadow)" opacity="0.34">
      <circle cx="38.2" cy="36.8" r="6.8" fill="#082F49"/>
      <rect x="32.2" y="48.5" width="12.0" height="39.0" rx="1.4" fill="#082F49"/>
      <path fill="#082F49" d="M51.6 48.5 H63.0 V54.0 C65.2 50.3 69.8 47.4 75.5 47.4 C83.8 47.4 88.6 53.0 88.6 62.6 V87.5 H76.5 V65.0 C76.5 60.0 74.6 57.2 70.4 57.2 C66.4 57.2 63.7 60.2 63.7 65.0 V87.5 H51.6 Z"/>
    </g>
    <circle cx="38.2" cy="36.8" r="6.8" fill="url(#ic_linkedin_glyph)" stroke="#FFFFFF" stroke-width="0.7" stroke-opacity="0.75"/>
    <rect x="32.2" y="48.5" width="12.0" height="39.0" rx="1.4" fill="url(#ic_linkedin_glyph)" stroke="#FFFFFF" stroke-width="0.7" stroke-opacity="0.75"/>
    <path fill="url(#ic_linkedin_glyph)" stroke="#FFFFFF" stroke-width="0.7" stroke-opacity="0.75" d="M51.6 48.5 H63.0 V54.0 C65.2 50.3 69.8 47.4 75.5 47.4 C83.8 47.4 88.6 53.0 88.6 62.6 V87.5 H76.5 V65.0 C76.5 60.0 74.6 57.2 70.4 57.2 C66.4 57.2 63.7 60.2 63.7 65.0 V87.5 H51.6 Z"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_linkedin_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.50" filter="url(#ic_linkedin_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_linkedin_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_linkedin_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_linkedin_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_linkedin_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 3. Reddit — Group: social_comms
   * ------------------------------------------------------------------------ */
  {
    id: "reddit",
    pkg: "com.reddit.frontpage",
    name: "Reddit",
    group: "social_comms",
    folder: null,
    tintName: "Reddit Orangered Crystal",
    tintHex: "#FF4500",
    causticHex: "#FF5722",
    notes: "Fiery Reddit orange-red (#FF4500) crystal tile housing a sculpted porcelain-white Snoo head with rounded ears, angled antenna tip, glowing recessed orange-red eyes, and friendly smile.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_reddit_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_reddit_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FF4500" stop-opacity="0.64"/>
      <stop offset="55%" stop-color="#FF7847" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#FF4500" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_reddit_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#450A0A" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#450A0A" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#450A0A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_reddit_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FF6B2B" stop-opacity="0.94"/>
      <stop offset="48%" stop-color="#FF4500" stop-opacity="0.94"/>
      <stop offset="100%" stop-color="#D93200" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="ic_reddit_bloom" cx="76%" cy="82%" r="62%">
      <stop offset="0%" stop-color="#FDBA74" stop-opacity="0.40"/>
      <stop offset="48%" stop-color="#FF4500" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#7C2D12" stop-opacity="0.24"/>
    </radialGradient>
    <linearGradient id="ic_reddit_glyph" x1="18%" y1="10%" x2="82%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="68%" stop-color="#FFF7F4"/>
      <stop offset="100%" stop-color="#FFE4D6"/>
    </linearGradient>
    <radialGradient id="ic_reddit_eye" cx="38%" cy="34%" r="70%">
      <stop offset="0%" stop-color="#FF6424"/>
      <stop offset="72%" stop-color="#FF4500"/>
      <stop offset="100%" stop-color="#C82F00"/>
    </radialGradient>
    <linearGradient id="ic_reddit_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_reddit_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#FED7AA" stop-opacity="0.80"/>
      <stop offset="42%" stop-color="#FF4500" stop-opacity="0.58"/>
      <stop offset="78%" stop-color="#B91C1C" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_reddit_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="32%" stop-color="#FED7AA" stop-opacity="0.52"/>
      <stop offset="68%" stop-color="#FB923C" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_reddit_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#450A0A" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_reddit_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_reddit_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_reddit_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_reddit_contact)"/>
  <g clip-path="url(#ic_reddit_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_reddit_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_reddit_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#9A2000" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_reddit_gshadow)" opacity="0.34">
      <path d="M60 47.0 L63.8 31.8 L76.6 34.8" fill="none" stroke="#450A0A" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="81.2" cy="35.8" r="6.2" fill="#450A0A"/>
      <circle cx="33.4" cy="57.2" r="8.2" fill="#450A0A"/>
      <circle cx="86.6" cy="57.2" r="8.2" fill="#450A0A"/>
      <ellipse cx="60" cy="65.8" rx="27.2" ry="20.4" fill="#450A0A"/>
    </g>
    <path d="M60 47.0 L63.8 31.8 L76.6 34.8" fill="none" stroke="url(#ic_reddit_glyph)" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="81.2" cy="35.8" r="6.2" fill="url(#ic_reddit_glyph)" stroke="#FFFFFF" stroke-width="0.7" stroke-opacity="0.75"/>
    <circle cx="33.4" cy="57.2" r="8.2" fill="url(#ic_reddit_glyph)" stroke="#FFFFFF" stroke-width="0.7" stroke-opacity="0.75"/>
    <circle cx="86.6" cy="57.2" r="8.2" fill="url(#ic_reddit_glyph)" stroke="#FFFFFF" stroke-width="0.7" stroke-opacity="0.75"/>
    <ellipse cx="60" cy="65.8" rx="27.2" ry="20.4" fill="url(#ic_reddit_glyph)" stroke="#FFFFFF" stroke-width="0.8" stroke-opacity="0.80"/>
    <circle cx="49.8" cy="63.0" r="5.0" fill="url(#ic_reddit_eye)"/>
    <circle cx="70.2" cy="63.0" r="5.0" fill="url(#ic_reddit_eye)"/>
    <path d="M49.2 74.4 C53.8 79.4 66.2 79.4 70.8 74.4" fill="none" stroke="#E03A00" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_reddit_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.50" filter="url(#ic_reddit_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_reddit_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_reddit_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_reddit_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_reddit_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 4. Telegram — Group: social_comms
   * ------------------------------------------------------------------------ */
  {
    id: "telegram",
    pkg: "org.telegram.messenger",
    name: "Telegram",
    group: "social_comms",
    folder: null,
    tintName: "Telegram Sky Crystal",
    tintHex: "#229ED9",
    causticHex: "#229ED9",
    notes: "Bright Telegram sky-blue (#229ED9) thick optical glass tile suspending a crisp sculpted white paper plane with ice-blue inner crease fold and translucent depth gusset.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_telegram_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_telegram_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#229ED9" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#229ED9" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_telegram_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.32"/>
      <stop offset="70%" stop-color="#0C4A6E" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#0C4A6E" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_telegram_body" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#3DBAF0" stop-opacity="0.94"/>
      <stop offset="48%" stop-color="#229ED9" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#1778B8" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="ic_telegram_bloom" cx="76%" cy="82%" r="62%">
      <stop offset="0%" stop-color="#7DD3FC" stop-opacity="0.46"/>
      <stop offset="48%" stop-color="#229ED9" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#075985" stop-opacity="0.22"/>
    </radialGradient>
    <linearGradient id="ic_telegram_glyph" x1="14%" y1="10%" x2="86%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="70%" stop-color="#F2FAFF"/>
      <stop offset="100%" stop-color="#DCEDFA"/>
    </linearGradient>
    <linearGradient id="ic_telegram_fold" x1="20%" y1="10%" x2="80%" y2="90%">
      <stop offset="0%" stop-color="#CFE4F2"/>
      <stop offset="100%" stop-color="#A8CBE3"/>
    </linearGradient>
    <linearGradient id="ic_telegram_tail" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#A5CBE4"/>
      <stop offset="100%" stop-color="#80B1D4"/>
    </linearGradient>
    <linearGradient id="ic_telegram_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.60"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_telegram_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#BAE6FD" stop-opacity="0.82"/>
      <stop offset="42%" stop-color="#229ED9" stop-opacity="0.56"/>
      <stop offset="78%" stop-color="#0369A1" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_telegram_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="32%" stop-color="#BAE6FD" stop-opacity="0.54"/>
      <stop offset="68%" stop-color="#38BDF8" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_telegram_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_telegram_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_telegram_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_telegram_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_telegram_contact)"/>
  <g clip-path="url(#ic_telegram_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_telegram_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_telegram_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.11"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0C4A6E" stroke-opacity="0.26" stroke-width="5"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_telegram_gshadow)" opacity="0.34">
      <path fill="#0C4A6E" d="M88.2 35.8 L24.6 60.2 C21.8 61.3 21.9 65.2 24.8 66.1 L41.8 71.4 L48.4 86.2 C49.4 88.4 52.2 89.0 54.0 87.3 L62.0 79.6 L77.6 90.4 C79.8 91.9 82.8 90.7 83.4 88.0 L91.8 39.4 C92.3 36.6 90.8 34.8 88.2 35.8 Z"/>
    </g>
    <path fill="url(#ic_telegram_glyph)" stroke="#FFFFFF" stroke-width="0.7" stroke-opacity="0.80" d="M88.2 35.8 L24.6 60.2 C21.8 61.3 21.9 65.2 24.8 66.1 L41.8 71.4 L48.4 86.2 C49.4 88.4 52.2 89.0 54.0 87.3 L62.0 79.6 L77.6 90.4 C79.8 91.9 82.8 90.7 83.4 88.0 L91.8 39.4 C92.3 36.6 90.8 34.8 88.2 35.8 Z"/>
    <path fill="url(#ic_telegram_fold)" d="M41.8 71.4 L80.6 46.8 C81.8 46.0 82.7 47.4 81.6 48.3 L51.2 74.6 L48.6 86.4 C48.2 86.2 47.7 85.6 47.4 84.8 Z"/>
    <path fill="url(#ic_telegram_tail)" d="M51.2 74.6 L62.0 79.6 L53.4 87.6 C51.8 89.0 49.4 88.4 48.8 86.4 Z"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_telegram_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.50" filter="url(#ic_telegram_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_telegram_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_telegram_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_telegram_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_telegram_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 5. X — Group: social_comms
   * ------------------------------------------------------------------------ */
  {
    id: "x_twitter",
    pkg: "com.twitter.android",
    name: "X",
    group: "social_comms",
    folder: null,
    tintName: "Smoked Obsidian Crystal",
    tintHex: "#27272A",
    causticHex: "#64748B",
    notes: "Deep smoked obsidian molded glass tile with cool graphite-silver edge refraction housing the razor-sharp official white double-struck X monogram.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_x_twitter_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_x_twitter_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.34"/>
      <stop offset="55%" stop-color="#475569" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_x_twitter_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.48"/>
      <stop offset="70%" stop-color="#000000" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_x_twitter_body" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#2A2D34" stop-opacity="0.96"/>
      <stop offset="48%" stop-color="#111216" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#050507" stop-opacity="0.98"/>
    </linearGradient>
    <radialGradient id="ic_x_twitter_bloom" cx="76%" cy="80%" r="62%">
      <stop offset="0%" stop-color="#52525B" stop-opacity="0.30"/>
      <stop offset="52%" stop-color="#18181B" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.32"/>
    </radialGradient>
    <linearGradient id="ic_x_twitter_glyph" x1="16%" y1="8%" x2="84%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="72%" stop-color="#F4F4F5"/>
      <stop offset="100%" stop-color="#D4D4D8"/>
    </linearGradient>
    <linearGradient id="ic_x_twitter_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.42"/>
      <stop offset="46%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_x_twitter_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#E4E4E7" stop-opacity="0.72"/>
      <stop offset="40%" stop-color="#52525B" stop-opacity="0.52"/>
      <stop offset="76%" stop-color="#27272A" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#D4D4D8" stop-opacity="0.80"/>
    </linearGradient>
    <linearGradient id="ic_x_twitter_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.78"/>
      <stop offset="30%" stop-color="#A1A1AA" stop-opacity="0.36"/>
      <stop offset="68%" stop-color="#52525B" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <linearGradient id="ic_x_twitter_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.38"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.42"/>
    </linearGradient>
    <filter id="ic_x_twitter_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_x_twitter_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_x_twitter_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_x_twitter_contact)"/>
  <g clip-path="url(#ic_x_twitter_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_x_twitter_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_x_twitter_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.06"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.10" stroke-width="5"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_x_twitter_gshadow)" opacity="0.55">
      <g transform="translate(31.8,31.2) scale(0.047)">
        <path fill-rule="evenodd" fill="#000000" d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z"/>
      </g>
    </g>
    <g transform="translate(31.8,31.2) scale(0.047)">
      <path fill-rule="evenodd" fill="url(#ic_x_twitter_glyph)" d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_x_twitter_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.46" filter="url(#ic_x_twitter_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.30" filter="url(#ic_x_twitter_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_x_twitter_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_x_twitter_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_x_twitter_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 6. Zoom — Group: social_comms
   * ------------------------------------------------------------------------ */
  {
    id: "zoom",
    pkg: "us.zoom.videomeetings",
    name: "Zoom",
    group: "social_comms",
    folder: null,
    tintName: "Zoom Azure Crystal",
    tintHex: "#2D8CFF",
    causticHex: "#2D8CFF",
    notes: "Vivid official Zoom blue (#2D8CFF) molded optical glass tile enclosing the crisp white asymmetric rounded video camera body and tapered lens cone.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_zoom_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_zoom_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#2D8CFF" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#60A5FA" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#2D8CFF" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_zoom_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#1E3A8A" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_zoom_body" x1="12%" y1="8%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#56A5FF" stop-opacity="0.94"/>
      <stop offset="48%" stop-color="#2D8CFF" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#0B5CFF" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="ic_zoom_bloom" cx="76%" cy="82%" r="62%">
      <stop offset="0%" stop-color="#93C5FD" stop-opacity="0.46"/>
      <stop offset="48%" stop-color="#2D8CFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#1E40AF" stop-opacity="0.22"/>
    </radialGradient>
    <linearGradient id="ic_zoom_glyph" x1="16%" y1="8%" x2="84%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="70%" stop-color="#F0F7FF"/>
      <stop offset="100%" stop-color="#D7E9FF"/>
    </linearGradient>
    <linearGradient id="ic_zoom_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.60"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_zoom_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#BFDBFE" stop-opacity="0.82"/>
      <stop offset="42%" stop-color="#2D8CFF" stop-opacity="0.56"/>
      <stop offset="78%" stop-color="#1D4ED8" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_zoom_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="32%" stop-color="#BFDBFE" stop-opacity="0.52"/>
      <stop offset="68%" stop-color="#60A5FA" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_zoom_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.58"/>
    </linearGradient>
    <filter id="ic_zoom_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_zoom_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_zoom_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_zoom_contact)"/>
  <g clip-path="url(#ic_zoom_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_zoom_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_zoom_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.11"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#1E3A8A" stroke-opacity="0.26" stroke-width="5"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_zoom_gshadow)" opacity="0.34">
      <path fill="#1E3A8A" d="M28 45.6 C28 43.4 29.8 41.6 32 41.6 H60.6 C66.9 41.6 72 46.7 72 53 V74.4 C72 76.6 70.2 78.4 68 78.4 H39.4 C33.1 78.4 28 73.3 28 67 Z"/>
      <path fill="#1E3A8A" d="M75.8 52.8 L88.0 43.8 C90.0 42.3 92.6 43.8 92.6 46.3 V73.7 C92.6 76.2 90.0 77.7 88.0 76.2 L75.8 67.2 Z"/>
    </g>
    <path fill="url(#ic_zoom_glyph)" stroke="#FFFFFF" stroke-width="0.7" stroke-opacity="0.80" d="M28 45.6 C28 43.4 29.8 41.6 32 41.6 H60.6 C66.9 41.6 72 46.7 72 53 V74.4 C72 76.6 70.2 78.4 68 78.4 H39.4 C33.1 78.4 28 73.3 28 67 Z"/>
    <path fill="url(#ic_zoom_glyph)" stroke="#FFFFFF" stroke-width="0.7" stroke-opacity="0.80" d="M75.8 52.8 L88.0 43.8 C90.0 42.3 92.6 43.8 92.6 46.3 V73.7 C92.6 76.2 90.0 77.7 88.0 76.2 L75.8 67.2 Z"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_zoom_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.50" filter="url(#ic_zoom_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_zoom_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_zoom_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_zoom_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_zoom_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 7. Airtel — Group: india_consumer
   * ------------------------------------------------------------------------ */
  {
    id: "airtel",
    pkg: "com.myairtelapp",
    name: "Airtel",
    group: "india_consumer",
    folder: null,
    tintName: "Airtel Crimson Crystal",
    tintHex: "#E40000",
    causticHex: "#DC2626",
    notes: "Clean everyday Airtel crimson-red (#E40000) optical crystal tile (strictly no Christmas snow or holiday decor) with the iconic sculpted white lowercase wave 'a' and crisp 'airtel' wordmark below.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_airtel_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_airtel_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E40000" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#F87171" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#E40000" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_airtel_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#450A0A" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#450A0A" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#450A0A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_airtel_body" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FF2929" stop-opacity="0.94"/>
      <stop offset="48%" stop-color="#E40000" stop-opacity="0.94"/>
      <stop offset="100%" stop-color="#B30000" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="ic_airtel_bloom" cx="76%" cy="82%" r="62%">
      <stop offset="0%" stop-color="#FCA5A5" stop-opacity="0.36"/>
      <stop offset="50%" stop-color="#DC2626" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#7F1D1D" stop-opacity="0.24"/>
    </radialGradient>
    <linearGradient id="ic_airtel_glyph" x1="18%" y1="10%" x2="82%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="70%" stop-color="#FFF5F5"/>
      <stop offset="100%" stop-color="#FFE0E0"/>
    </linearGradient>
    <linearGradient id="ic_airtel_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.56"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_airtel_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#FECACA" stop-opacity="0.80"/>
      <stop offset="42%" stop-color="#E40000" stop-opacity="0.58"/>
      <stop offset="78%" stop-color="#991B1B" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_airtel_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="32%" stop-color="#FECACA" stop-opacity="0.50"/>
      <stop offset="68%" stop-color="#F87171" stop-opacity="0.40"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_airtel_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#450A0A" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.56"/>
    </linearGradient>
    <filter id="ic_airtel_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <filter id="ic_airtel_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_airtel_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_airtel_contact)"/>
  <g clip-path="url(#ic_airtel_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_airtel_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_airtel_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#7F1D1D" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.2,3.8)" filter="url(#ic_airtel_gshadow)" opacity="0.34">
      <path fill-rule="evenodd" fill="#450A0A" d="M62.6 26.8 C71.6 25.8 78.6 31.6 78.2 41.2 C77.8 50.8 71.2 61.2 60.4 64.6 C51.2 67.5 42.6 64.6 41.6 58.6 C40.6 52.8 47.4 45.4 55.6 42.0 C61.2 39.7 66.8 39.8 68.4 42.2 C66.2 36.8 60.2 36.2 53.0 39.8 C48.4 42.0 44.4 45.4 42.2 48.2 C43.4 39.2 52.4 28.0 62.6 26.8 Z M62.0 48.8 C56.8 49.4 51.6 53.2 52.0 56.8 C52.4 59.8 57.6 59.8 62.2 57.4 C66.8 55.0 68.6 51.0 67.4 49.6 C66.4 48.5 64.2 48.5 62.0 48.8 Z"/>
      <g fill="none" stroke="#450A0A" stroke-width="3.0" stroke-linecap="round" stroke-linejoin="round">
        <path d="M40.8 80.5 C40.8 77.6 38.2 76.2 35.6 76.8 M40.8 80.5 V87.4 M40.8 83.2 C39.4 81.2 34.4 81.2 34.2 84.6 C34.0 87.8 38.8 88.2 40.8 85.4"/>
        <path d="M47.6 78.2 V87.4"/>
        <circle cx="47.6" cy="73.6" r="1.4" fill="#450A0A" stroke="none"/>
        <path d="M54.6 77.6 V87.4 M54.6 81.0 C55.6 78.2 58.2 77.4 60.4 77.8"/>
        <path d="M66.2 73.2 V85.0 C66.2 86.8 67.4 87.6 69.2 87.4 M63.6 77.8 H69.2"/>
        <path d="M74.4 82.6 H83.4 C83.4 78.6 80.8 76.8 78.2 77.0 C75.2 77.2 73.6 79.8 73.8 82.8 C74.0 86.2 76.6 87.8 80.0 87.4 C81.6 87.2 82.6 86.6 83.2 85.8"/>
        <path d="M88.8 72.8 V87.4"/>
      </g>
    </g>
    <!-- Iconic Airtel cursive wave 'a' -->
    <path fill-rule="evenodd" fill="url(#ic_airtel_glyph)" stroke="#FFFFFF" stroke-width="0.6" stroke-opacity="0.75" d="M62.6 26.8 C71.6 25.8 78.6 31.6 78.2 41.2 C77.8 50.8 71.2 61.2 60.4 64.6 C51.2 67.5 42.6 64.6 41.6 58.6 C40.6 52.8 47.4 45.4 55.6 42.0 C61.2 39.7 66.8 39.8 68.4 42.2 C66.2 36.8 60.2 36.2 53.0 39.8 C48.4 42.0 44.4 45.4 42.2 48.2 C43.4 39.2 52.4 28.0 62.6 26.8 Z M62.0 48.8 C56.8 49.4 51.6 53.2 52.0 56.8 C52.4 59.8 57.6 59.8 62.2 57.4 C66.8 55.0 68.6 51.0 67.4 49.6 C66.4 48.5 64.2 48.5 62.0 48.8 Z"/>
    <!-- Clean vector 'airtel' wordmark -->
    <g fill="none" stroke="#FFFFFF" stroke-width="3.0" stroke-linecap="round" stroke-linejoin="round">
      <path d="M40.8 80.5 C40.8 77.6 38.2 76.2 35.6 76.8 M40.8 80.5 V87.4 M40.8 83.2 C39.4 81.2 34.4 81.2 34.2 84.6 C34.0 87.8 38.8 88.2 40.8 85.4"/>
      <path d="M47.6 78.2 V87.4"/>
      <circle cx="47.6" cy="73.6" r="1.45" fill="#FFFFFF" stroke="none"/>
      <path d="M54.6 77.6 V87.4 M54.6 81.0 C55.6 78.2 58.2 77.4 60.4 77.8"/>
      <path d="M66.2 73.2 V85.0 C66.2 86.8 67.4 87.6 69.2 87.4 M63.6 77.8 H69.2"/>
      <path d="M74.4 82.6 H83.4 C83.4 78.6 80.8 76.8 78.2 77.0 C75.2 77.2 73.6 79.8 73.8 82.8 C74.0 86.2 76.6 87.8 80.0 87.4 C81.6 87.2 82.6 86.6 83.2 85.8"/>
      <path d="M88.8 72.8 V87.4"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_airtel_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.50" filter="url(#ic_airtel_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_airtel_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_airtel_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_airtel_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_airtel_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 8. BookMyShow — Group: india_consumer
   * ------------------------------------------------------------------------ */
  {
    id: "bookmyshow",
    pkg: "com.bt.bms",
    name: "BookMyShow",
    group: "india_consumer",
    folder: null,
    tintName: "BookMyShow Coral-Crimson Crystal",
    tintHex: "#E11D48",
    causticHex: "#F43F5E",
    notes: "Official everyday BookMyShow coral-crimson optical glass tile housing a tilted crisp white cinema ticket stub with 4 serrated zigzag top teeth, 1 centered semicircular bottom punch notch, and horizontal crimson 'my' lettering.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_bookmyshow_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_bookmyshow_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F43F5E" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#E11D48" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#E11D48" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_bookmyshow_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#4C0519" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#4C0519" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#4C0519" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_bookmyshow_body" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#F84464" stop-opacity="0.96"/>
      <stop offset="52%" stop-color="#E11D48" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#BE123C" stop-opacity="0.97"/>
    </linearGradient>
    <radialGradient id="ic_bookmyshow_bloom" cx="76%" cy="82%" r="62%">
      <stop offset="0%" stop-color="#FDA4AF" stop-opacity="0.38"/>
      <stop offset="50%" stop-color="#E11D48" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#4C0519" stop-opacity="0.22"/>
    </radialGradient>
    <linearGradient id="ic_bookmyshow_glyph" gradientUnits="userSpaceOnUse" x1="30" y1="30" x2="90" y2="90">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="76%" stop-color="#FFF5F6"/>
      <stop offset="100%" stop-color="#FFE4E8"/>
    </linearGradient>
    <linearGradient id="ic_bookmyshow_my" gradientUnits="userSpaceOnUse" x1="60" y1="45" x2="60" y2="78">
      <stop offset="0%" stop-color="#F43F5E"/>
      <stop offset="55%" stop-color="#E11D48"/>
      <stop offset="100%" stop-color="#BE123C"/>
    </linearGradient>
    <linearGradient id="ic_bookmyshow_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.54"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_bookmyshow_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#FECDD3" stop-opacity="0.80"/>
      <stop offset="42%" stop-color="#E11D48" stop-opacity="0.56"/>
      <stop offset="78%" stop-color="#881337" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_bookmyshow_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="32%" stop-color="#FECDD3" stop-opacity="0.50"/>
      <stop offset="68%" stop-color="#FB7185" stop-opacity="0.40"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_bookmyshow_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#4C0519" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.56"/>
    </linearGradient>
    <filter id="ic_bookmyshow_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ic_bookmyshow_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_bookmyshow_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_bookmyshow_contact)"/>
  <g clip-path="url(#ic_bookmyshow_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_bookmyshow_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_bookmyshow_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#881337" stroke-opacity="0.28" stroke-width="5"/>

    <!-- Shadow beneath tilted cinema stub -->
    <g transform="translate(2.4,4.0) rotate(18 60 61)" filter="url(#ic_bookmyshow_gshadow)" opacity="0.34">
      <path fill="#4C0519" d="M27.0 34.5 L34.0 28.5 L42.5 34.5 L51.2 28.5 L60.0 34.5 L68.8 28.5 L77.5 34.5 L86.0 28.5 L93.0 34.5 V85.5 H69.2 A9.2 9.2 0 0 0 50.8 85.5 H27.0 Z"/>
    </g>

    <!-- Tilted white cinema stub: 4 crisp zigzag teeth along top edge + centered bottom semicircular punch notch -->
    <g transform="rotate(18 60 61)">
      <path fill="url(#ic_bookmyshow_glyph)" stroke="#FFFFFF" stroke-width="0.6" stroke-opacity="0.78" stroke-linejoin="round" d="M27.0 34.5 L34.0 28.5 L42.5 34.5 L51.2 28.5 L60.0 34.5 L68.8 28.5 L77.5 34.5 L86.0 28.5 L93.0 34.5 V85.5 H69.2 A9.2 9.2 0 0 0 50.8 85.5 H27.0 Z"/>
    </g>

    <!-- Iconic horizontal upright BookMyShow crimson 'my' (rounded squared-top m + tall curved y) -->
    <g fill="none" stroke="#E11D48" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round">
      <!-- m -->
      <path d="M36.5 67.2 V51.2 C36.5 49.4 37.8 48.6 39.8 48.6 H45.0 C47.2 48.6 48.6 50.0 48.6 52.4 V67.2"/>
      <path d="M48.6 52.4 C48.6 50.0 50.0 48.6 52.2 48.6 H57.0 C59.2 48.6 60.6 50.0 60.6 52.4 V67.2"/>
      <!-- y -->
      <path d="M68.6 48.6 V61.4 C68.6 65.2 71.2 67.4 74.8 67.4 C78.4 67.4 81.0 65.2 81.0 61.4 V48.6"/>
      <path d="M81.0 61.4 V68.4 C81.0 73.2 78.2 76.2 73.4 76.2 C71.6 76.2 70.0 75.8 68.8 75.2"/>
    </g>

    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_bookmyshow_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.50" filter="url(#ic_bookmyshow_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_bookmyshow_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_bookmyshow_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_bookmyshow_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_bookmyshow_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 9. Yatra — Group: india_consumer
   * ------------------------------------------------------------------------ */
  {
    id: "yatra",
    pkg: "com.yatra.base",
    name: "Yatra",
    group: "india_consumer",
    folder: null,
    tintName: "Yatra Vermilion Crystal",
    tintHex: "#EA2330",
    causticHex: "#EA2330",
    notes: "Rich Yatra crimson-red (#EA2330) thick optical glass tile featuring the bold sculpted white lowercase 'yatra' brand wordmark.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_yatra_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_yatra_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#EA2330" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#FB7185" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#EA2330" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_yatra_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#450A0A" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#450A0A" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#450A0A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_yatra_body" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#F64652" stop-opacity="0.94"/>
      <stop offset="48%" stop-color="#EA2330" stop-opacity="0.94"/>
      <stop offset="100%" stop-color="#B91220" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="ic_yatra_bloom" cx="76%" cy="82%" r="62%">
      <stop offset="0%" stop-color="#FDA4AF" stop-opacity="0.34"/>
      <stop offset="50%" stop-color="#EA2330" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#7F1D1D" stop-opacity="0.24"/>
    </radialGradient>
    <linearGradient id="ic_yatra_glyph" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="72%" stop-color="#FFF5F6"/>
      <stop offset="100%" stop-color="#FDE2E4"/>
    </linearGradient>
    <linearGradient id="ic_yatra_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.56"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_yatra_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#FECDD3" stop-opacity="0.80"/>
      <stop offset="42%" stop-color="#EA2330" stop-opacity="0.58"/>
      <stop offset="78%" stop-color="#991B1B" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="ic_yatra_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="32%" stop-color="#FECDD3" stop-opacity="0.50"/>
      <stop offset="68%" stop-color="#FB7185" stop-opacity="0.40"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_yatra_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#450A0A" stop-opacity="0.24"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.56"/>
    </linearGradient>
    <filter id="ic_yatra_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.2"/>
    </filter>
    <filter id="ic_yatra_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_yatra_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_yatra_contact)"/>
  <g clip-path="url(#ic_yatra_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_yatra_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_yatra_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.10"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#7F1D1D" stroke-opacity="0.28" stroke-width="5"/>
    <g transform="translate(2.0,3.4)" filter="url(#ic_yatra_gshadow)" opacity="0.34" fill="none" stroke="#450A0A" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round">
      <!-- y -->
      <path d="M24.2 52.8 L30.2 66.0 M36.2 52.8 L28.2 71.2 C27.2 73.4 25.4 74.4 23.6 74.2"/>
      <!-- a -->
      <path d="M51.8 57.6 C51.8 53.8 48.2 51.8 44.0 52.8 M51.8 57.6 V66.4 M51.8 60.4 C49.4 58.2 42.4 58.0 42.2 62.6 C42.0 66.8 48.8 67.6 51.8 63.8"/>
      <!-- t -->
      <path d="M60.8 46.8 V63.0 C60.8 65.8 62.8 66.8 65.4 66.2 M57.4 52.8 H65.4"/>
      <!-- r -->
      <path d="M72.4 52.8 V66.4 M72.4 57.6 C73.6 53.8 77.2 52.4 80.2 53.0"/>
      <!-- a -->
      <path d="M95.6 57.6 C95.6 53.8 92.0 51.8 87.8 52.8 M95.6 57.6 V66.4 M95.6 60.4 C93.2 58.2 86.2 58.0 86.0 62.6 C85.8 66.8 92.6 67.6 95.6 63.8"/>
    </g>
    <g fill="none" stroke="url(#ic_yatra_glyph)" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round">
      <!-- y -->
      <path d="M24.2 52.8 L30.2 66.0 M36.2 52.8 L28.2 71.2 C27.2 73.4 25.4 74.4 23.6 74.2"/>
      <!-- a -->
      <path d="M51.8 57.6 C51.8 53.8 48.2 51.8 44.0 52.8 M51.8 57.6 V66.4 M51.8 60.4 C49.4 58.2 42.4 58.0 42.2 62.6 C42.0 66.8 48.8 67.6 51.8 63.8"/>
      <!-- t -->
      <path d="M60.8 46.8 V63.0 C60.8 65.8 62.8 66.8 65.4 66.2 M57.4 52.8 H65.4"/>
      <!-- r -->
      <path d="M72.4 52.8 V66.4 M72.4 57.6 C73.6 53.8 77.2 52.4 80.2 53.0"/>
      <!-- a -->
      <path d="M95.6 57.6 C95.6 53.8 92.0 51.8 87.8 52.8 M95.6 57.6 V66.4 M95.6 60.4 C93.2 58.2 86.2 58.0 86.0 62.6 C85.8 66.8 92.6 67.6 95.6 63.8"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_yatra_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.50" filter="url(#ic_yatra_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.34" filter="url(#ic_yatra_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_yatra_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_yatra_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_yatra_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 10. Urban Company — Group: india_consumer
   * ------------------------------------------------------------------------ */
  {
    id: "urban_company",
    pkg: "com.urbanclap.urbanclap",
    name: "Urban Company",
    group: "india_consumer",
    folder: null,
    tintName: "Urban Obsidian Crystal",
    tintHex: "#18181B",
    causticHex: "#52525B",
    notes: "Sleek dark charcoal-obsidian molded crystal tile with cool silver bevel highlights framing the bold sculpted pure-white geometric 'UC' monogram.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_urban_company_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_urban_company_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#71717A" stop-opacity="0.34"/>
      <stop offset="55%" stop-color="#3F3F46" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#09090B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_urban_company_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.46"/>
      <stop offset="70%" stop-color="#000000" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_urban_company_body" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#323238" stop-opacity="0.96"/>
      <stop offset="48%" stop-color="#17171A" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#09090B" stop-opacity="0.98"/>
    </linearGradient>
    <radialGradient id="ic_urban_company_bloom" cx="76%" cy="80%" r="62%">
      <stop offset="0%" stop-color="#52525B" stop-opacity="0.30"/>
      <stop offset="52%" stop-color="#27272A" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.30"/>
    </radialGradient>
    <linearGradient id="ic_urban_company_glyph" x1="16%" y1="8%" x2="84%" y2="92%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="72%" stop-color="#F4F4F5"/>
      <stop offset="100%" stop-color="#D4D4D8"/>
    </linearGradient>
    <linearGradient id="ic_urban_company_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.42"/>
      <stop offset="46%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_urban_company_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#E4E4E7" stop-opacity="0.72"/>
      <stop offset="40%" stop-color="#52525B" stop-opacity="0.50"/>
      <stop offset="76%" stop-color="#27272A" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#D4D4D8" stop-opacity="0.82"/>
    </linearGradient>
    <linearGradient id="ic_urban_company_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.78"/>
      <stop offset="30%" stop-color="#A1A1AA" stop-opacity="0.36"/>
      <stop offset="68%" stop-color="#52525B" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <linearGradient id="ic_urban_company_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.38"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.42"/>
    </linearGradient>
    <filter id="ic_urban_company_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_urban_company_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_urban_company_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_urban_company_contact)"/>
  <g clip-path="url(#ic_urban_company_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_urban_company_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_urban_company_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.06"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.10" stroke-width="5"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_urban_company_gshadow)" opacity="0.52">
      <!-- U -->
      <path fill="#000000" d="M27.6 39.2 H36.4 V63.0 C36.4 68.4 39.2 71.8 43.8 71.8 C48.4 71.8 51.2 68.4 51.2 63.0 V39.2 H60.0 V63.4 C60.0 74.2 53.6 80.6 43.8 80.6 C34.0 80.6 27.6 74.2 27.6 63.4 Z"/>
      <!-- C -->
      <path fill="#000000" d="M92.4 51.8 H83.2 C82.0 48.2 79.4 46.2 75.6 46.2 C70.2 46.2 66.8 50.8 66.8 59.6 C66.8 68.4 70.2 72.8 75.6 72.8 C79.5 72.8 82.2 70.6 83.4 66.8 H92.6 C90.8 75.6 84.8 80.6 75.4 80.6 C64.4 80.6 57.6 72.4 57.6 59.6 C57.6 46.8 64.4 38.4 75.4 38.4 C84.8 38.4 90.8 43.4 92.4 51.8 Z"/>
    </g>
    <!-- Crisp sculpted U -->
    <path fill="url(#ic_urban_company_glyph)" d="M26.8 39.2 H35.4 V63.0 C35.4 68.6 38.0 71.9 42.4 71.9 C46.8 71.9 49.4 68.6 49.4 63.0 V39.2 H58.0 V63.4 C58.0 74.2 52.0 80.6 42.4 80.6 C32.8 80.6 26.8 74.2 26.8 63.4 Z"/>
    <!-- Crisp sculpted C -->
    <path fill="url(#ic_urban_company_glyph)" d="M93.2 52.2 H84.4 C83.2 48.5 80.8 46.5 77.2 46.5 C72.2 46.5 69.2 51.0 69.2 59.6 C69.2 68.2 72.2 72.6 77.2 72.6 C81.0 72.6 83.5 70.4 84.6 66.6 H93.4 C91.8 75.4 86.2 80.6 77.0 80.6 C66.8 80.6 60.4 72.4 60.4 59.6 C60.4 46.8 66.8 38.4 77.0 38.4 C86.0 38.4 91.6 43.4 93.2 52.2 Z"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_urban_company_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.46" filter="url(#ic_urban_company_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.30" filter="url(#ic_urban_company_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_urban_company_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_urban_company_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_urban_company_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 11. SBI Rewardz — Group: india_consumer
   * ------------------------------------------------------------------------ */
  {
    id: "sbi_rewardz",
    pkg: "com.freedomrewardz",
    name: "SBI Rewardz",
    group: "india_consumer",
    folder: null,
    tintName: "Pearl Cobalt Crystal",
    tintHex: "#0066B3",
    causticHex: "#0284C7",
    notes: "Clean frosted pearl optical glass tile encasing the royal-blue SBI Rewardz wrapped gift-box emblem with cyan bow ribbon, iconic keyhole cutout, and crisp blue 'rewardz' mark below.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_sbi_rewardz_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_sbi_rewardz_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0284C7" stop-opacity="0.48"/>
      <stop offset="55%" stop-color="#7DD3FC" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#0284C7" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_sbi_rewardz_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.26"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_sbi_rewardz_body" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="54%" stop-color="#F1F5F9" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#E0F2FE" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_sbi_rewardz_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#BAE6FD" stop-opacity="0.44"/>
      <stop offset="54%" stop-color="#E2E8F0" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0.10"/>
    </radialGradient>
    <linearGradient id="ic_sbi_rewardz_box" x1="16%" y1="8%" x2="84%" y2="92%">
      <stop offset="0%" stop-color="#1E88E5"/>
      <stop offset="55%" stop-color="#005BAA"/>
      <stop offset="100%" stop-color="#003E7E"/>
    </linearGradient>
    <linearGradient id="ic_sbi_rewardz_bow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>
    <linearGradient id="ic_sbi_rewardz_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.70"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_sbi_rewardz_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#0284C7" stop-opacity="0.46"/>
      <stop offset="40%" stop-color="#BAE6FD" stop-opacity="0.54"/>
      <stop offset="76%" stop-color="#005BAA" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_sbi_rewardz_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#E0F2FE" stop-opacity="0.58"/>
      <stop offset="68%" stop-color="#CBD5E1" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_sbi_rewardz_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.16"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.68"/>
    </linearGradient>
    <filter id="ic_sbi_rewardz_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.2"/>
    </filter>
    <filter id="ic_sbi_rewardz_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_sbi_rewardz_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_sbi_rewardz_contact)"/>
  <g clip-path="url(#ic_sbi_rewardz_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_sbi_rewardz_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_sbi_rewardz_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.26"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#0284C7" stroke-opacity="0.18" stroke-width="5"/>
    <g transform="translate(2.0,3.4)" filter="url(#ic_sbi_rewardz_gshadow)" opacity="0.22">
      <rect x="40.0" y="42.5" width="40.0" height="27.5" rx="4.5" fill="#0C4A6E"/>
      <rect x="37.2" y="34.0" width="45.6" height="9.2" rx="3.2" fill="#0C4A6E"/>
      <circle cx="52.0" cy="29.0" r="6.2" fill="none" stroke="#0C4A6E" stroke-width="3.6"/>
      <circle cx="68.0" cy="29.0" r="6.2" fill="none" stroke="#0C4A6E" stroke-width="3.6"/>
    </g>
    <!-- Gift box bow loops -->
    <path d="M58.5 34.4 C50.5 34.4 44.5 30.8 46.2 26.2 C47.8 22.0 54.6 24.4 58.6 33.4 Z" fill="none" stroke="url(#ic_sbi_rewardz_bow)" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M61.5 34.4 C69.5 34.4 75.5 30.8 73.8 26.2 C72.2 22.0 65.4 24.4 61.4 33.4 Z" fill="none" stroke="url(#ic_sbi_rewardz_bow)" stroke-width="3.6" stroke-linejoin="round"/>
    <!-- Gift box body with authentic SBI keyhole cutout -->
    <rect x="40.0" y="42.6" width="40.0" height="27.4" rx="4.5" fill="url(#ic_sbi_rewardz_box)"/>
    <circle cx="60.0" cy="54.2" r="4.4" fill="#F1F5F9"/>
    <rect x="58.4" y="55.6" width="3.2" height="14.6" fill="#F1F5F9"/>
    <!-- Gift box lid -->
    <rect x="37.2" y="33.8" width="45.6" height="8.8" rx="3.0" fill="url(#ic_sbi_rewardz_bow)"/>
    <rect x="56.8" y="33.8" width="6.4" height="8.8" fill="#005BAA" fill-opacity="0.35"/>
    <!-- Crisp vector 'rewardz' wordmark -->
    <g fill="none" stroke="#005BAA" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round">
      <!-- r -->
      <path d="M29.4 79.4 V86.8 M29.4 81.8 C30.2 79.8 31.8 79.2 33.2 79.4"/>
      <!-- e -->
      <path d="M36.6 82.8 H42.6 C42.6 80.2 40.8 79.2 39.2 79.3 C37.2 79.4 36.2 81.0 36.3 83.2 C36.5 85.8 38.2 87.0 40.6 86.7 C41.6 86.6 42.2 86.2 42.6 85.7"/>
      <!-- w -->
      <path d="M46.4 79.6 L48.4 86.6 L50.8 80.8 L53.2 86.6 L55.2 79.6"/>
      <!-- a -->
      <path d="M64.0 81.8 C64.0 79.8 62.0 79.0 59.8 79.6 M64.0 81.8 V86.6 M64.0 83.6 C62.8 82.2 59.0 82.2 59.0 84.6 C59.0 86.8 62.6 87.2 64.0 85.2"/>
      <!-- r -->
      <path d="M68.6 79.4 V86.8 M68.6 81.8 C69.4 79.8 71.0 79.2 72.4 79.4"/>
      <!-- d -->
      <path d="M81.2 76.0 V86.6 M81.2 82.8 C81.2 80.2 79.4 79.0 77.6 79.4 C75.6 79.8 74.8 81.6 75.0 83.6 C75.2 85.8 76.8 87.0 78.8 86.6 C80.2 86.3 81.0 85.2 81.2 83.8"/>
      <!-- z -->
      <path d="M85.2 79.6 H90.8 L85.2 86.6 H91.0"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_sbi_rewardz_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.58" filter="url(#ic_sbi_rewardz_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.40" filter="url(#ic_sbi_rewardz_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_sbi_rewardz_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_sbi_rewardz_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_sbi_rewardz_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 12. Shell Asia — Group: india_consumer
   * ------------------------------------------------------------------------ */
  {
    id: "shell_asia",
    pkg: "com.shell.sitibv.shellgoplusindia",
    name: "Shell Asia",
    group: "india_consumer",
    folder: null,
    tintName: "Pearl Amber-Crimson Crystal",
    tintHex: "#FBCE07",
    causticHex: "#DD1D21",
    notes: "Warm pearl optical glass tile encasing the iconic sculpted Shell pecten emblem rendered in bold crimson-red (#DD1D21) with glowing golden-yellow (#FBCE07) fanned ribs.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_shell_asia_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_shell_asia_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FBCE07" stop-opacity="0.56"/>
      <stop offset="55%" stop-color="#DD1D21" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#FBCE07" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_shell_asia_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#451A03" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#451A03" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#451A03" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_shell_asia_body" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="56%" stop-color="#FFFBEB" stop-opacity="0.93"/>
      <stop offset="100%" stop-color="#FEF3C7" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="ic_shell_asia_bloom" cx="76%" cy="82%" r="62%">
      <stop offset="0%" stop-color="#FDE68A" stop-opacity="0.46"/>
      <stop offset="52%" stop-color="#FEF9C3" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FECACA" stop-opacity="0.14"/>
    </radialGradient>
    <linearGradient id="ic_shell_asia_red" x1="16%" y1="8%" x2="84%" y2="92%">
      <stop offset="0%" stop-color="#EF2E33"/>
      <stop offset="56%" stop-color="#DD1D21"/>
      <stop offset="100%" stop-color="#B31217"/>
    </linearGradient>
    <linearGradient id="ic_shell_asia_yellow" x1="20%" y1="8%" x2="80%" y2="92%">
      <stop offset="0%" stop-color="#FFE14D"/>
      <stop offset="55%" stop-color="#FBCE07"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="ic_shell_asia_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.70"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_shell_asia_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.46"/>
      <stop offset="42%" stop-color="#FDE68A" stop-opacity="0.56"/>
      <stop offset="78%" stop-color="#DD1D21" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_shell_asia_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#FEF3C7" stop-opacity="0.58"/>
      <stop offset="68%" stop-color="#FDE68A" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_shell_asia_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#78350F" stop-opacity="0.16"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.68"/>
    </linearGradient>
    <filter id="ic_shell_asia_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="ic_shell_asia_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_shell_asia_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_shell_asia_contact)"/>
  <g clip-path="url(#ic_shell_asia_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_shell_asia_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_shell_asia_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.26"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#F59E0B" stroke-opacity="0.18" stroke-width="5"/>
    <g transform="translate(2.4,4.0)" filter="url(#ic_shell_asia_gshadow)" opacity="0.26">
      <path fill="#7F1D1D" d="M60 28.0 C65.8 28.0 70.6 29.8 73.8 32.8 C78.6 32.6 83.2 35.6 85.4 40.4 C89.6 42.2 92.6 46.8 92.4 52.6 C92.2 58.0 89.2 64.2 82.8 70.0 L73.4 79.0 L71.2 88.2 H48.8 L46.6 79.0 L37.2 70.0 C30.8 64.2 27.8 58.0 27.6 52.6 C27.4 46.8 30.4 42.2 34.6 40.4 C36.8 35.6 41.4 32.6 46.2 32.8 C49.4 29.8 54.2 28.0 60 28.0 Z"/>
    </g>
    <!-- Crimson outer Shell pecten -->
    <path fill="url(#ic_shell_asia_red)" d="M60 28.0 C65.8 28.0 70.6 29.8 73.8 32.8 C78.6 32.6 83.2 35.6 85.4 40.4 C89.6 42.2 92.6 46.8 92.4 52.6 C92.2 58.0 89.2 64.2 82.8 70.0 L73.4 79.0 L71.2 88.2 H48.8 L46.6 79.0 L37.2 70.0 C30.8 64.2 27.8 58.0 27.6 52.6 C27.4 46.8 30.4 42.2 34.6 40.4 C36.8 35.6 41.4 32.6 46.2 32.8 C49.4 29.8 54.2 28.0 60 28.0 Z"/>
    <!-- Golden-yellow sculpted inner pecten -->
    <path fill="url(#ic_shell_asia_yellow)" d="M60 35.4 C64.2 35.4 68.0 36.8 70.4 39.2 C74.4 38.8 78.2 41.2 80.0 45.2 C83.4 46.6 85.6 50.0 85.4 54.4 C85.2 58.6 82.6 63.4 77.2 68.2 L68.8 75.6 L67.0 81.8 H53.0 L51.2 75.6 L42.8 68.2 C37.4 63.4 34.8 58.6 34.6 54.4 C34.4 50.0 36.6 46.6 40.0 45.2 C41.8 41.2 45.6 38.8 49.6 39.2 C52.0 36.8 55.8 35.4 60 35.4 Z"/>
    <!-- Authentic fanned crimson ribs -->
    <g stroke="url(#ic_shell_asia_red)" stroke-width="3.6" stroke-linecap="round">
      <line x1="60.0" y1="73.5" x2="60.0" y2="33.5"/>
      <line x1="57.6" y1="74.0" x2="48.8" y2="36.2"/>
      <line x1="62.4" y1="74.0" x2="71.2" y2="36.2"/>
      <line x1="55.0" y1="75.2" x2="39.0" y2="42.6"/>
      <line x1="65.0" y1="75.2" x2="81.0" y2="42.6"/>
      <line x1="53.0" y1="76.8" x2="33.2" y2="52.0"/>
      <line x1="67.0" y1="76.8" x2="86.8" y2="52.0"/>
    </g>
    <path d="M51.5 81.2 H68.5" stroke="url(#ic_shell_asia_yellow)" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_shell_asia_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.58" filter="url(#ic_shell_asia_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.40" filter="url(#ic_shell_asia_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_shell_asia_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_shell_asia_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_shell_asia_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 13. LUZO — Group: india_consumer
   * ------------------------------------------------------------------------ */
  {
    id: "luzo",
    pkg: "com.salon_surf",
    name: "LUZO",
    group: "india_consumer",
    folder: null,
    tintName: "Sky-Periwinkle Blush Crystal",
    tintHex: "#60A5FA",
    causticHex: "#93C5FD",
    notes: "Matches installed LUZO icon: luminous sky-blue to periwinkle to soft peach-blush gradient optical crystal with delicate white top/bottom hairline rules framing the crisp uppercase 'LUZO' geometric wordmark.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_luzo_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_luzo_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#93C5FD" stop-opacity="0.54"/>
      <stop offset="55%" stop-color="#E9B8C9" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#93C5FD" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_luzo_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E3A5F" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#1E3A5F" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#1E3A5F" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_luzo_body" x1="18%" y1="4%" x2="82%" y2="96%">
      <stop offset="0%" stop-color="#4FA9F5" stop-opacity="0.94"/>
      <stop offset="52%" stop-color="#8AA8EE" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#E7B9C9" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="ic_luzo_bloom" cx="76%" cy="86%" r="60%">
      <stop offset="0%" stop-color="#FBCFE8" stop-opacity="0.50"/>
      <stop offset="54%" stop-color="#A5B4FC" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#3B82F6" stop-opacity="0.12"/>
    </radialGradient>
    <linearGradient id="ic_luzo_glyph" x1="14%" y1="10%" x2="86%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#F8FAFC"/>
    </linearGradient>
    <linearGradient id="ic_luzo_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.60"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_luzo_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#BAE6FD" stop-opacity="0.80"/>
      <stop offset="44%" stop-color="#93C5FD" stop-opacity="0.56"/>
      <stop offset="78%" stop-color="#F5D0FE" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.90"/>
    </linearGradient>
    <linearGradient id="ic_luzo_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="32%" stop-color="#BAE6FD" stop-opacity="0.56"/>
      <stop offset="68%" stop-color="#FCE7F3" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_luzo_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.18"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
    <filter id="ic_luzo_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
    <filter id="ic_luzo_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_luzo_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_luzo_contact)"/>
  <g clip-path="url(#ic_luzo_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_luzo_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_luzo_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.14"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#6366F1" stroke-opacity="0.16" stroke-width="5"/>
    <g transform="translate(1.8,3.0)" filter="url(#ic_luzo_gshadow)" opacity="0.22" fill="none" stroke="#1E3A5F" stroke-linecap="round" stroke-linejoin="round">
      <line x1="27.5" y1="45.2" x2="92.5" y2="45.2" stroke-width="1.6"/>
      <line x1="27.5" y1="74.8" x2="92.5" y2="74.8" stroke-width="1.6"/>
      <g stroke-width="2.9">
        <path d="M29.5 52.0 V68.0 H39.0"/>
        <path d="M44.5 52.0 V62.2 C44.5 66.0 46.8 68.4 50.8 68.4 C54.8 68.4 57.0 66.0 57.0 62.2 V52.0"/>
        <path d="M62.6 52.0 H74.2 L62.6 68.0 H74.6"/>
        <circle cx="85.2" cy="60.0" r="8.0"/>
      </g>
    </g>
    <!-- Crisp delicate hairline rules -->
    <line x1="27.5" y1="45.2" x2="92.5" y2="45.2" stroke="#FFFFFF" stroke-opacity="0.88" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="27.5" y1="74.8" x2="92.5" y2="74.8" stroke="#FFFFFF" stroke-opacity="0.88" stroke-width="1.5" stroke-linecap="round"/>
    <!-- Clean geometric 'LUZO' wordmark -->
    <g fill="none" stroke="url(#ic_luzo_glyph)" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M29.5 52.0 V68.0 H39.0"/>
      <path d="M44.5 52.0 V62.2 C44.5 66.0 46.8 68.4 50.8 68.4 C54.8 68.4 57.0 66.0 57.0 62.2 V52.0"/>
      <path d="M62.6 52.0 H74.2 L62.6 68.0 H74.6"/>
      <circle cx="85.2" cy="60.0" r="8.0"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_luzo_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.54" filter="url(#ic_luzo_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.38" filter="url(#ic_luzo_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_luzo_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_luzo_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_luzo_outerRim)" stroke-width="1.7"/>
</svg>`
  },

  /* --------------------------------------------------------------------------
   * 14. DiskWala — Group: india_consumer
   * ------------------------------------------------------------------------ */
  {
    id: "diskwala",
    pkg: "com.diskwalaapp",
    name: "DiskWala",
    group: "india_consumer",
    folder: null,
    tintName: "Pearl Lime Crystal",
    tintHex: "#4ADE80",
    causticHex: "#22C55E",
    notes: "Matches installed DiskWala icon: clean frosted pearl optical glass tile housing bold charcoal 'd', lime-green tilted interlocking link mark, bold 'Sk', and compact lime-green 'Wala' underneath.",
    svg: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="ic_diskwala_clip">
      <rect x="8" y="8" width="104" height="104" rx="26"/>
    </clipPath>
    <radialGradient id="ic_diskwala_caustic" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#22C55E" stop-opacity="0.46"/>
      <stop offset="55%" stop-color="#86EFAC" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#22C55E" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ic_diskwala_contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.26"/>
      <stop offset="70%" stop-color="#0F172A" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ic_diskwala_body" x1="12%" y1="6%" x2="88%" y2="94%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="56%" stop-color="#F8FAFC" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#ECFEF1" stop-opacity="0.96"/>
    </linearGradient>
    <radialGradient id="ic_diskwala_bloom" cx="76%" cy="82%" r="64%">
      <stop offset="0%" stop-color="#BBF7D0" stop-opacity="0.42"/>
      <stop offset="54%" stop-color="#F1F5F9" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#94A3B8" stop-opacity="0.08"/>
    </radialGradient>
    <linearGradient id="ic_diskwala_ink" x1="16%" y1="8%" x2="84%" y2="92%">
      <stop offset="0%" stop-color="#27272A"/>
      <stop offset="100%" stop-color="#09090B"/>
    </linearGradient>
    <linearGradient id="ic_diskwala_lime" x1="12%" y1="8%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="56%" stop-color="#22C55E"/>
      <stop offset="100%" stop-color="#15803D"/>
    </linearGradient>
    <linearGradient id="ic_diskwala_spec" x1="12%" y1="8%" x2="62%" y2="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ic_diskwala_outerRim" x1="10%" y1="8%" x2="90%" y2="92%">
      <stop offset="0%" stop-color="#22C55E" stop-opacity="0.44"/>
      <stop offset="42%" stop-color="#BBF7D0" stop-opacity="0.54"/>
      <stop offset="78%" stop-color="#16A34A" stop-opacity="0.40"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.92"/>
    </linearGradient>
    <linearGradient id="ic_diskwala_bevel1" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="32%" stop-color="#DCFCE7" stop-opacity="0.56"/>
      <stop offset="68%" stop-color="#CBD5E1" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="ic_diskwala_bevel2" x1="14%" y1="14%" x2="86%" y2="86%">
      <stop offset="0%" stop-color="#0F172A" stop-opacity="0.14"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.68"/>
    </linearGradient>
    <filter id="ic_diskwala_gshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="1.9"/>
    </filter>
    <filter id="ic_diskwala_specblur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.0"/>
    </filter>
  </defs>
  <ellipse cx="62" cy="110" rx="44" ry="9" fill="url(#ic_diskwala_caustic)"/>
  <ellipse cx="60" cy="112.5" rx="36" ry="4.5" fill="url(#ic_diskwala_contact)"/>
  <g clip-path="url(#ic_diskwala_clip)">
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_diskwala_body)"/>
    <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ic_diskwala_bloom)"/>
    <rect x="15" y="15" width="90" height="90" rx="20" fill="#FFFFFF" fill-opacity="0.28"/>
    <rect x="10" y="10" width="100" height="100" rx="24" fill="none" stroke="#22C55E" stroke-opacity="0.16" stroke-width="5"/>
    <g transform="translate(1.8,2.8)" filter="url(#ic_diskwala_gshadow)" opacity="0.18">
      <!-- shadow d -->
      <path fill="none" stroke="#0F172A" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" d="M36.5 46.2 V64.5 M36.5 57.6 C36.5 53.0 33.2 50.8 29.8 51.4 C26.0 52.2 24.4 55.6 24.8 59.0 C25.2 62.8 28.4 64.8 32.0 64.2 C34.8 63.7 36.2 61.8 36.5 59.4"/>
      <!-- shadow link -->
      <g transform="rotate(-42 48.2 57.0)">
        <rect x="40.0" y="51.2" width="16.4" height="11.6" rx="5.8" fill="none" stroke="#0F172A" stroke-width="3.6"/>
      </g>
      <!-- shadow S k -->
      <path fill="none" stroke="#0F172A" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" d="M71.6 49.0 C69.8 46.4 63.4 46.2 61.6 49.6 C59.8 53.0 63.6 54.4 66.8 55.4 C70.2 56.4 73.2 58.2 71.8 61.8 C70.4 65.4 63.2 65.4 60.8 62.4"/>
      <path fill="none" stroke="#0F172A" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" d="M79.2 46.2 V64.5 M88.2 52.4 L80.0 58.8 L89.0 64.5"/>
    </g>
    <!-- Crisp charcoal 'd' -->
    <path fill="none" stroke="url(#ic_diskwala_ink)" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" d="M36.5 46.2 V64.5 M36.5 57.6 C36.5 53.0 33.2 50.8 29.8 51.4 C26.0 52.2 24.4 55.6 24.8 59.0 C25.2 62.8 28.4 64.8 32.0 64.2 C34.8 63.7 36.2 61.8 36.5 59.4"/>
    <!-- Lime-green interlocking chain-link mark -->
    <g transform="rotate(-44 48.2 56.8)">
      <rect x="40.0" y="51.2" width="11.2" height="7.6" rx="3.8" fill="none" stroke="url(#ic_diskwala_lime)" stroke-width="3.2"/>
      <rect x="46.2" y="55.2" width="11.2" height="7.6" rx="3.8" fill="none" stroke="url(#ic_diskwala_lime)" stroke-width="3.2"/>
    </g>
    <!-- Crisp charcoal 'S' and 'k' -->
    <path fill="none" stroke="url(#ic_diskwala_ink)" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" d="M71.6 49.0 C69.8 46.4 63.4 46.2 61.6 49.6 C59.8 53.0 63.6 54.4 66.8 55.4 C70.2 56.4 73.2 58.2 71.8 61.8 C70.4 65.4 63.2 65.4 60.8 62.4"/>
    <path fill="none" stroke="url(#ic_diskwala_ink)" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" d="M79.2 46.2 V64.5 M88.2 52.4 L80.0 58.8 L89.0 64.5"/>
    <!-- Compact vibrant lime-green 'Wala' wordmark underneath -->
    <g fill="none" stroke="#22C55E" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round">
      <!-- W -->
      <path d="M62.4 70.6 L64.0 76.2 L65.8 71.8 L67.6 76.2 L69.2 70.6"/>
      <!-- a -->
      <path d="M75.4 72.6 C75.4 71.2 73.8 70.8 72.4 71.2 M75.4 72.6 V76.2 M75.4 74.0 C74.4 73.2 71.8 73.2 71.8 74.8 C71.8 76.4 74.4 76.6 75.4 75.2"/>
      <!-- l -->
      <path d="M79.2 70.2 V76.2"/>
      <!-- a -->
      <path d="M86.6 72.6 C86.6 71.2 85.0 70.8 83.6 71.2 M86.6 72.6 V76.2 M86.6 74.0 C85.6 73.2 83.0 73.2 83.0 74.8 C83.0 76.4 85.6 76.6 86.6 75.2"/>
    </g>
    <path d="M8 52 C8 20 20 8 56 8 L88 8 C60 15 31 29 13 62 Z" fill="url(#ic_diskwala_spec)"/>
    <path d="M12.2 34 C12.2 19.5 19.5 12.2 34 12.2" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-linecap="round" opacity="0.58" filter="url(#ic_diskwala_specblur)"/>
    <path d="M86 107.8 C100.5 107.8 107.8 100.5 107.8 86" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.40" filter="url(#ic_diskwala_specblur)"/>
  </g>
  <rect x="11.2" y="11.2" width="97.6" height="97.6" rx="22.8" fill="none" stroke="url(#ic_diskwala_bevel1)" stroke-width="3.0"/>
  <rect x="14.2" y="14.2" width="91.6" height="91.6" rx="19.8" fill="none" stroke="url(#ic_diskwala_bevel2)" stroke-width="1.05"/>
  <rect x="8.8" y="8.8" width="102.4" height="102.4" rx="25.2" fill="none" stroke="url(#ic_diskwala_outerRim)" stroke-width="1.7"/>
</svg>`
  }
];
