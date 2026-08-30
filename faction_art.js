/* ROOT MANUAL - Detailed papercut faction illustrations (10 factions, 400x400 viewBox) */

const FACTION_ART_NEW = {
cat: `
<defs>
  <filter id="dropCat" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="2" dy="3" stdDeviation="2" flood-color="#1a1410" flood-opacity=".45"/>
  </filter>
  <filter id="dropCatDeep" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="3" dy="5" stdDeviation="3" flood-color="#1a1410" flood-opacity=".5"/>
  </filter>
  <linearGradient id="catSky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#e8a878"/>
    <stop offset="60%" stop-color="#d97544"/>
    <stop offset="100%" stop-color="#a84a1c"/>
  </linearGradient>
  <pattern id="catPaper" width="6" height="6" patternUnits="userSpaceOnUse">
    <rect width="6" height="6" fill="transparent"/>
    <circle cx="1" cy="1" r=".4" fill="#1a1410" opacity=".08"/>
    <circle cx="4" cy="3" r=".3" fill="#1a1410" opacity=".06"/>
  </pattern>
</defs>

<!-- BACKGROUND: sunset sky -->
<rect x="0" y="0" width="400" height="400" fill="url(#catSky)"/>
<rect x="0" y="0" width="400" height="400" fill="url(#catPaper)"/>

<!-- sun -->
<circle cx="320" cy="90" r="38" fill="#f5d090" filter="url(#dropCat)"/>
<circle cx="320" cy="90" r="28" fill="#fae0a8"/>

<!-- distant clouds (paper-cut wisps) -->
<g filter="url(#dropCat)">
  <path d="M40 80 Q60 70 80 80 Q100 70 120 80 Q140 70 160 85 L40 85 Z" fill="#f5d090" opacity=".75"/>
  <path d="M200 60 Q220 50 240 60 Q260 50 280 65 L200 65 Z" fill="#fae0a8" opacity=".7"/>
</g>

<!-- distant rolling hills (back layer) -->
<path d="M0 280 Q80 240 160 270 Q240 300 320 260 Q360 240 400 270 L400 400 L0 400 Z" fill="#2d5a3f" opacity=".65" filter="url(#dropCat)"/>
<path d="M0 310 Q100 270 200 300 Q300 330 400 295 L400 400 L0 400 Z" fill="#1e3f2a" filter="url(#dropCat)"/>

<!-- MID-BACK: trees on left (forest of paper trees) -->
<g filter="url(#dropCat)">
  <!-- tree 1 -->
  <rect x="32" y="240" width="6" height="40" fill="#3a2820"/>
  <polygon points="35,200 15,250 55,250" fill="#2d5a3f"/>
  <polygon points="35,210 18,248 52,248" fill="#1e3f2a"/>
  <!-- tree 2 -->
  <rect x="62" y="225" width="6" height="50" fill="#3a2820"/>
  <polygon points="65,180 45,235 85,235" fill="#2d5a3f"/>
  <polygon points="65,192 48,232 82,232" fill="#1e3f2a"/>
  <!-- tree 3 -->
  <rect x="92" y="235" width="6" height="45" fill="#3a2820"/>
  <polygon points="95,200 78,245 112,245" fill="#2d5a3f"/>
</g>

<!-- MID-BACK: Cat buildings on right (sawmill, workshop, recruiter) -->
<g filter="url(#dropCat)">
  <!-- Sawmill with saw blade -->
  <g transform="translate(290, 260)">
    <rect x="0" y="20" width="50" height="40" fill="#5a4030"/>
    <polygon points="0,20 25,0 50,20" fill="#3a2820"/>
    <rect x="22" y="32" width="6" height="28" fill="#2a1a10"/>
    <!-- circular saw blade -->
    <circle cx="40" cy="50" r="14" fill="#8a7f72" stroke="#2a1a10" stroke-width="1.5"/>
    <g transform="translate(40, 50)">
      <path d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z" fill="#5a544a"/>
      <circle cx="0" cy="0" r="3" fill="#2a1a10"/>
    </g>
    <!-- chimney smoke -->
    <rect x="6" y="6" width="6" height="14" fill="#3a2820"/>
    <path d="M9 0 Q5 -10 12 -15 Q18 -20 8 -28" stroke="#e0d0b0" stroke-width="2" fill="none" opacity=".6"/>
  </g>

  <!-- Workshop with hammer -->
  <g transform="translate(345, 275)">
    <rect x="0" y="15" width="40" height="35" fill="#5a4030"/>
    <polygon points="0,15 20,-2 40,15" fill="#3a2820"/>
    <rect x="16" y="25" width="8" height="25" fill="#2a1a10"/>
    <!-- hammer emblem -->
    <g transform="translate(20, 5)">
      <rect x="-2" y="0" width="4" height="10" fill="#2a1a10"/>
      <rect x="-7" y="-2" width="14" height="6" fill="#8a7f72"/>
    </g>
  </g>
</g>

<!-- GROUND (where cat stands) -->
<ellipse cx="200" cy="350" rx="160" ry="20" fill="#3a2820" opacity=".4" filter="url(#dropCat)"/>
<ellipse cx="200" cy="345" rx="130" ry="14" fill="#5a4030"/>

<!-- CHARACTER: Marquise de Cat (standing on hind legs) -->
<g filter="url(#dropCatDeep)">
  <!-- Tail (curling) -->
  <path d="M 140 280 Q 110 290 100 260 Q 92 230 115 215" stroke="#c8531a" stroke-width="22" fill="none" stroke-linecap="round"/>
  <path d="M 140 280 Q 110 290 100 260 Q 92 230 115 215" stroke="#a53f0e" stroke-width="14" fill="none" stroke-linecap="round"/>
  <!-- tail stripes -->
  <ellipse cx="105" cy="270" rx="11" ry="4" fill="#a53f0e" transform="rotate(60 105 270)"/>
  <ellipse cx="100" cy="248" rx="10" ry="3" fill="#a53f0e" transform="rotate(40 100 248)"/>

  <!-- Back legs / hindquarters -->
  <path d="M 165 320 L 160 360 L 178 360 L 180 320 Z" fill="#c8531a"/>
  <path d="M 220 320 L 220 360 L 240 360 L 235 320 Z" fill="#c8531a"/>
  <!-- paw details -->
  <ellipse cx="169" cy="360" rx="11" ry="5" fill="#a53f0e"/>
  <ellipse cx="230" cy="360" rx="11" ry="5" fill="#a53f0e"/>
  <circle cx="165" cy="360" r="2" fill="#2a1a10"/>
  <circle cx="172" cy="360" r="2" fill="#2a1a10"/>
  <circle cx="226" cy="360" r="2" fill="#2a1a10"/>
  <circle cx="234" cy="360" r="2" fill="#2a1a10"/>

  <!-- Body (torso) -->
  <path d="M 155 200 Q 145 240 150 290 Q 150 325 175 330 L 230 330 Q 250 325 250 290 Q 255 240 245 200 Q 240 175 200 170 Q 160 175 155 200 Z" fill="#c8531a"/>
  <!-- Chest fur (lighter) -->
  <path d="M 175 220 Q 175 260 185 295 Q 200 305 215 295 Q 225 260 225 220 Q 220 210 200 208 Q 180 210 175 220 Z" fill="#e8956a" opacity=".7"/>
  <!-- Body stripes (tabby pattern) -->
  <path d="M 160 230 Q 165 240 160 250" stroke="#a53f0e" stroke-width="3" fill="none"/>
  <path d="M 158 255 Q 163 265 158 275" stroke="#a53f0e" stroke-width="3" fill="none"/>
  <path d="M 240 230 Q 245 240 240 250" stroke="#a53f0e" stroke-width="3" fill="none"/>
  <path d="M 242 255 Q 247 265 242 275" stroke="#a53f0e" stroke-width="3" fill="none"/>

  <!-- Front legs / arms -->
  <!-- left arm holding scroll -->
  <path d="M 162 215 Q 145 225 140 250 L 152 254 Q 158 230 172 225 Z" fill="#c8531a"/>
  <!-- right arm gesturing -->
  <path d="M 238 215 Q 258 220 265 240 L 252 248 Q 245 230 228 225 Z" fill="#c8531a"/>

  <!-- Medallion on chest -->
  <circle cx="200" cy="240" r="9" fill="#d4a548" stroke="#8a6a20" stroke-width="1.5"/>
  <circle cx="200" cy="240" r="5" fill="#a53f0e"/>
  <text x="200" y="244" text-anchor="middle" font-family="serif" font-size="9" fill="#f5d090" font-weight="700">M</text>

  <!-- HEAD -->
  <!-- head base -->
  <path d="M 165 130 Q 155 150 160 180 Q 165 195 200 198 Q 235 195 240 180 Q 245 150 235 130 Q 220 110 200 108 Q 180 110 165 130 Z" fill="#c8531a"/>

  <!-- Ears (triangular, pointed) -->
  <polygon points="170,110 158,75 180,98" fill="#c8531a" stroke="#1a1410" stroke-width="1.5"/>
  <polygon points="230,110 242,75 220,98" fill="#c8531a" stroke="#1a1410" stroke-width="1.5"/>
  <polygon points="172,108 167,90 178,100" fill="#e8956a"/>
  <polygon points="228,108 233,90 222,100" fill="#e8956a"/>

  <!-- Crown (small gold tricorn) -->
  <g transform="translate(200, 75)">
    <path d="M -28 8 L -22 -10 L -10 0 L 0 -14 L 10 0 L 22 -10 L 28 8 Z" fill="#d4a548" stroke="#8a6a20" stroke-width="1.5"/>
    <circle cx="-22" cy="-10" r="2.5" fill="#a53f0e"/>
    <circle cx="0" cy="-14" r="2.5" fill="#a53f0e"/>
    <circle cx="22" cy="-10" r="2.5" fill="#a53f0e"/>
    <rect x="-28" y="8" width="56" height="5" fill="#d4a548" stroke="#8a6a20" stroke-width="1"/>
  </g>

  <!-- FOREHEAD pattern (M marking) -->
  <path d="M 188 122 L 195 138 L 200 125 L 205 138 L 212 122" stroke="#a53f0e" stroke-width="2.5" fill="none" stroke-linecap="round"/>

  <!-- EYES -->
  <ellipse cx="183" cy="155" rx="9" ry="11" fill="#f5d090"/>
  <ellipse cx="217" cy="155" rx="9" ry="11" fill="#f5d090"/>
  <ellipse cx="183" cy="157" rx="3" ry="8" fill="#1a1410"/>
  <ellipse cx="217" cy="157" rx="3" ry="8" fill="#1a1410"/>
  <circle cx="184" cy="153" r="1.2" fill="#f5efe0"/>
  <circle cx="218" cy="153" r="1.2" fill="#f5efe0"/>

  <!-- NOSE -->
  <path d="M 195 170 L 200 175 L 205 170 L 200 178 Z" fill="#a53f0e"/>

  <!-- MOUTH -->
  <path d="M 200 178 L 200 184 M 200 184 Q 192 192 187 187 M 200 184 Q 208 192 213 187" stroke="#1a1410" stroke-width="2" fill="none" stroke-linecap="round"/>

  <!-- WHISKERS -->
  <line x1="170" y1="172" x2="140" y2="167" stroke="#1a1410" stroke-width="1" opacity=".7"/>
  <line x1="170" y1="178" x2="138" y2="180" stroke="#1a1410" stroke-width="1" opacity=".7"/>
  <line x1="230" y1="172" x2="260" y2="167" stroke="#1a1410" stroke-width="1" opacity=".7"/>
  <line x1="230" y1="178" x2="262" y2="180" stroke="#1a1410" stroke-width="1" opacity=".7"/>

  <!-- HAT brim shadow (crown casts shadow) -->
  <path d="M 175 108 Q 200 116 225 108 L 220 114 Q 200 120 180 114 Z" fill="#1a1410" opacity=".25"/>
</g>

<!-- SCROLL in left paw -->
<g filter="url(#dropCat)">
  <g transform="translate(140, 250) rotate(-15)">
    <rect x="-15" y="-4" width="30" height="22" fill="#f5efe0" stroke="#8a7f72" stroke-width="1.5"/>
    <line x1="-12" y1="2" x2="12" y2="2" stroke="#8a7f72" stroke-width=".5"/>
    <line x1="-12" y1="6" x2="12" y2="6" stroke="#8a7f72" stroke-width=".5"/>
    <line x1="-12" y1="10" x2="8" y2="10" stroke="#8a7f72" stroke-width=".5"/>
    <circle cx="-15" cy="7" r="3" fill="#d4a548"/>
    <circle cx="15" cy="7" r="3" fill="#d4a548"/>
  </g>
</g>

<!-- FOREGROUND: small sawmill wheel at base, scattered acorns -->
<g filter="url(#dropCat)">
  <circle cx="100" cy="365" r="6" fill="#8a6a20"/>
  <circle cx="100" cy="365" r="3" fill="#5a3a10"/>
  <ellipse cx="290" cy="370" rx="5" ry="3" fill="#5a4030"/>
  <ellipse cx="310" cy="368" rx="4" ry="2.5" fill="#3a2820"/>
</g>

<!-- FRAME: a small sigil banner at bottom -->
<g transform="translate(200, 385)">
  <path d="M -50 -8 L 50 -8 L 45 0 L 50 8 L -50 8 L -45 0 Z" fill="#1a1410" opacity=".85"/>
  <text x="0" y="3" text-anchor="middle" font-family="serif" font-size="11" fill="#d4a548" font-style="italic" font-weight="600" letter-spacing="2">MARQUISE</text>
</g>
`,
eyrie: `
<defs>
  <filter id="dropEyrie" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="2" dy="3" stdDeviation="2" flood-color="#1a1410" flood-opacity=".45"/>
  </filter>
  <filter id="dropEyrieDeep" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="3" dy="5" stdDeviation="3" flood-color="#1a1410" flood-opacity=".5"/>
  </filter>
  <linearGradient id="eyrieSky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#5a2828"/>
    <stop offset="60%" stop-color="#7a3a3a"/>
    <stop offset="100%" stop-color="#3a1818"/>
  </linearGradient>
  <pattern id="eyriePaper" width="6" height="6" patternUnits="userSpaceOnUse">
    <rect width="6" height="6" fill="transparent"/>
    <circle cx="2" cy="2" r=".4" fill="#1a1410" opacity=".1"/>
  </pattern>
</defs>

<rect x="0" y="0" width="400" height="400" fill="url(#eyrieSky)"/>
<rect x="0" y="0" width="400" height="400" fill="url(#eyriePaper)"/>

<!-- moon -->
<circle cx="80" cy="70" r="28" fill="#e0c585" filter="url(#dropEyrie)" opacity=".75"/>
<circle cx="80" cy="70" r="20" fill="#f0d595"/>

<!-- distant mountains -->
<path d="M0 280 L60 200 L100 240 L150 180 L200 230 L260 170 L320 220 L400 190 L400 400 L0 400 Z" fill="#3a1818" opacity=".7" filter="url(#dropEyrie)"/>

<!-- MID-BACK: two tall spires (roosts) -->
<g filter="url(#dropEyrie)">
  <!-- left spire -->
  <g transform="translate(60, 250)">
    <polygon points="0,0 30,0 28,150 2,150" fill="#1a1410"/>
    <polygon points="-8,0 38,0 30,30 0,30" fill="#3a2820"/>
    <rect x="13" y="40" width="4" height="20" fill="#d4a548"/>
    <rect x="13" y="70" width="4" height="20" fill="#d4a548"/>
    <polygon points="15,-20 5,0 25,0" fill="#1a1410"/>
    <polygon points="15,-25 10,-5 20,-5" fill="#1a1410"/>
  </g>
  <!-- right spire -->
  <g transform="translate(310, 240)">
    <polygon points="0,0 30,0 28,160 2,160" fill="#1a1410"/>
    <polygon points="-8,0 38,0 30,30 0,30" fill="#3a2820"/>
    <rect x="13" y="40" width="4" height="20" fill="#d4a548"/>
    <polygon points="15,-20 5,0 25,0" fill="#1a1410"/>
    <polygon points="15,-25 10,-5 20,-5" fill="#1a1410"/>
  </g>
</g>

<!-- ground / rocky ledge where owl perches -->
<ellipse cx="200" cy="345" rx="180" ry="22" fill="#1a1410" opacity=".5"/>
<path d="M60 350 Q150 330 250 340 Q330 348 360 355 L360 400 L60 400 Z" fill="#2a1a10" filter="url(#dropEyrie)"/>

<!-- small bird silhouettes flying in background -->
<g fill="#1a1410" opacity=".6">
  <path d="M 250 90 Q 256 86 262 90 Q 268 86 274 90" stroke="#1a1410" stroke-width="1.5" fill="none"/>
  <path d="M 290 110 Q 295 107 300 110 Q 305 107 310 110" stroke="#1a1410" stroke-width="1.5" fill="none"/>
  <path d="M 180 70 Q 184 67 188 70 Q 192 67 196 70" stroke="#1a1410" stroke-width="1.5" fill="none"/>
</g>

<!-- CHARACTER: great horned owl (regal pose, wings slightly spread) -->
<g filter="url(#dropEyrieDeep)">
  <!-- wing left (back) -->
  <path d="M 200 200 Q 140 180 90 220 Q 70 250 90 290 Q 120 280 150 250 Q 175 230 200 240 Z" fill="#3a2820"/>
  <path d="M 200 200 Q 140 180 90 220 Q 70 250 90 290 Q 120 280 150 250 Q 175 230 200 240 Z" fill="#1a1410" opacity=".3"/>
  <!-- wing feather lines (left) -->
  <path d="M 100 230 L 120 240 M 110 250 L 130 260 M 125 270 L 145 275" stroke="#1a1410" stroke-width="1.5" fill="none"/>
  <path d="M 95 215 L 115 225 M 105 235 L 125 245" stroke="#5a4030" stroke-width="1" fill="none" opacity=".5"/>

  <!-- wing right (back) -->
  <path d="M 200 200 Q 260 180 310 220 Q 330 250 310 290 Q 280 280 250 250 Q 225 230 200 240 Z" fill="#3a2820"/>
  <path d="M 310 220 Q 330 250 310 290 Q 280 280 250 250 Q 225 230 200 240" stroke="#1a1410" stroke-width="1.5" fill="none"/>
  <!-- wing feather lines (right) -->
  <path d="M 300 230 L 280 240 M 290 250 L 270 260 M 275 270 L 255 275" stroke="#1a1410" stroke-width="1.5" fill="none"/>

  <!-- body / chest -->
  <ellipse cx="200" cy="270" rx="55" ry="65" fill="#7a3a3a"/>
  <!-- chest feather pattern (V shapes) -->
  <path d="M 175 240 L 185 255 L 175 270" stroke="#3a1818" stroke-width="1.5" fill="none"/>
  <path d="M 200 240 L 210 255 L 200 270" stroke="#3a1818" stroke-width="1.5" fill="none"/>
  <path d="M 225 240 L 235 255 L 225 270" stroke="#3a1818" stroke-width="1.5" fill="none"/>
  <path d="M 180 270 L 190 285 L 180 300" stroke="#3a1818" stroke-width="1.5" fill="none"/>
  <path d="M 210 270 L 220 285 L 210 300" stroke="#3a1818" stroke-width="1.5" fill="none"/>
  <path d="M 240 270 L 250 285 L 240 300" stroke="#3a1818" stroke-width="1.5" fill="none"/>
  <path d="M 185 300 L 195 315 L 185 325" stroke="#3a1818" stroke-width="1.5" fill="none"/>
  <path d="M 215 300 L 225 315 L 215 325" stroke="#3a1818" stroke-width="1.5" fill="none"/>

  <!-- head -->
  <ellipse cx="200" cy="170" rx="55" ry="50" fill="#5a2828"/>
  <!-- facial disc (heart-shaped) -->
  <ellipse cx="200" cy="180" rx="38" ry="38" fill="#e0c585"/>
  <ellipse cx="200" cy="180" rx="32" ry="32" fill="#f0d595"/>

  <!-- ear tufts (horned owl) -->
  <path d="M 160 130 L 145 95 L 175 125 Z" fill="#5a2828" stroke="#1a1410" stroke-width="1.5"/>
  <path d="M 240 130 L 255 95 L 225 125 Z" fill="#5a2828" stroke="#1a1410" stroke-width="1.5"/>
  <path d="M 165 125 L 158 110 L 170 122" fill="#7a3a3a"/>
  <path d="M 235 125 L 242 110 L 230 122" fill="#7a3a3a"/>

  <!-- EYES (large, round, intense) -->
  <ellipse cx="183" cy="178" rx="11" ry="13" fill="#d4a548"/>
  <ellipse cx="217" cy="178" rx="11" ry="13" fill="#d4a548"/>
  <circle cx="183" cy="178" r="6" fill="#1a1410"/>
  <circle cx="217" cy="178" r="6" fill="#1a1410"/>
  <circle cx="185" cy="175" r="2" fill="#f5efe0"/>
  <circle cx="219" cy="175" r="2" fill="#f5efe0"/>

  <!-- BEAK (curved, sharp) -->
  <path d="M 200 188 L 196 200 L 200 210 L 204 200 Z" fill="#d4a548" stroke="#8a6a20" stroke-width="1"/>

  <!-- small crown/crest on top of head -->
  <g transform="translate(200, 120)">
    <path d="M -10 0 L -7 -8 L 0 -2 L 7 -8 L 10 0 Z" fill="#d4a548" stroke="#8a6a20" stroke-width="1"/>
    <circle cx="0" cy="-4" r="1.5" fill="#a53f0e"/>
  </g>

  <!-- talons / feet -->
  <g>
    <path d="M 175 325 L 170 345 L 180 340 L 185 345 L 178 325" fill="#d4a548" stroke="#8a6a20" stroke-width="1"/>
    <path d="M 215 325 L 220 345 L 225 340 L 230 345 L 222 325" fill="#d4a548" stroke="#8a6a20" stroke-width="1"/>
  </g>
</g>

<!-- FRAME: a small decree scroll -->
<g filter="url(#dropEyrie)" transform="translate(200, 385)">
  <path d="M -60 -8 L 60 -8 L 55 0 L 60 8 L -60 8 L -55 0 Z" fill="#1a1410" opacity=".85"/>
  <text x="0" y="3" text-anchor="middle" font-family="serif" font-size="11" fill="#d4a548" font-style="italic" font-weight="600" letter-spacing="2">EYRIE</text>
</g>
`,
alliance: `
<defs>
  <filter id="dropAlliance" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="2" dy="3" stdDeviation="2" flood-color="#1a1410" flood-opacity=".45"/>
  </filter>
  <filter id="dropAllianceDeep" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="3" dy="5" stdDeviation="3" flood-color="#1a1410" flood-opacity=".5"/>
  </filter>
  <linearGradient id="alForestSky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#3a4a3a"/>
    <stop offset="60%" stop-color="#2d5a3f"/>
    <stop offset="100%" stop-color="#1e3f2a"/>
  </linearGradient>
  <pattern id="alPaper" width="6" height="6" patternUnits="userSpaceOnUse">
    <rect width="6" height="6" fill="transparent"/>
    <circle cx="2" cy="2" r=".4" fill="#1a1410" opacity=".08"/>
  </pattern>
</defs>

<rect x="0" y="0" width="400" height="400" fill="url(#alForestSky)"/>
<rect x="0" y="0" width="400" height="400" fill="url(#alPaper)"/>

<!-- moon (full, behind trees) -->
<circle cx="100" cy="100" r="40" fill="#e8dfc8" opacity=".35" filter="url(#dropAlliance)"/>
<circle cx="100" cy="100" r="30" fill="#f5efe0" opacity=".5"/>

<!-- distant tree silhouettes (mid-back) -->
<g filter="url(#dropAlliance)">
  <polygon points="280,180 320,90 360,180" fill="#1e3f2a" opacity=".85"/>
  <polygon points="295,175 320,110 345,175" fill="#2d5a3f" opacity=".85"/>
  <polygon points="330,180 370,100 400,180" fill="#1e3f2a" opacity=".85"/>
  <polygon points="345,175 370,120 390,175" fill="#2d5a3f" opacity=".85"/>
  <polygon points="0,200 30,110 60,200" fill="#1e3f2a" opacity=".85"/>
  <polygon points="15,195 30,125 50,195" fill="#2d5a3f" opacity=".85"/>
</g>

<!-- mid-ground: forest floor with grass and ferns -->
<g filter="url(#dropAlliance)">
  <!-- ground -->
  <path d="M0 320 Q100 300 200 315 Q300 330 400 310 L400 400 L0 400 Z" fill="#1a3a25"/>
  <path d="M0 340 Q120 325 220 335 Q320 345 400 325 L400 400 L0 400 Z" fill="#0f2a18"/>
  <!-- ferns and grass tufts -->
  <g stroke="#3a6b4a" stroke-width="1.5" fill="none">
    <path d="M 30 340 L 25 320 M 30 340 L 35 320 M 30 340 L 30 318"/>
    <path d="M 80 350 L 75 330 M 80 350 L 85 330"/>
    <path d="M 320 345 L 315 322 M 320 345 L 325 322"/>
    <path d="M 360 340 L 355 320 M 360 340 L 365 320"/>
  </g>
</g>

<!-- supporter silhouettes (smaller rabbits in the background) -->
<g filter="url(#dropAlliance)" opacity=".75">
  <g transform="translate(70, 280) scale(0.5)">
    <ellipse cx="0" cy="20" rx="20" ry="14" fill="#c8b896"/>
    <ellipse cx="-12" cy="0" rx="10" ry="8" fill="#c8b896"/>
    <polygon points="-15,-10 -18,-22 -10,-15" fill="#c8b896"/>
    <polygon points="-8,-10 -5,-22 -12,-15" fill="#c8b896"/>
  </g>
  <g transform="translate(320, 290) scale(0.5)">
    <ellipse cx="0" cy="20" rx="20" ry="14" fill="#c8b896"/>
    <ellipse cx="12" cy="0" rx="10" ry="8" fill="#c8b896"/>
    <polygon points="15,-10 18,-22 10,-15" fill="#c8b896"/>
    <polygon points="8,-10 5,-22 12,-15" fill="#c8b896"/>
  </g>
  <g transform="translate(250, 295) scale(0.45)">
    <ellipse cx="0" cy="20" rx="20" ry="14" fill="#c8b896"/>
    <ellipse cx="-10" cy="0" rx="10" ry="8" fill="#c8b896"/>
    <polygon points="-13,-10 -16,-22 -8,-15" fill="#c8b896"/>
    <polygon points="-6,-10 -3,-22 -10,-15" fill="#c8b896"/>
  </g>
</g>

<!-- CHAR: rabbit revolutionary with green bandana and torch -->
<g filter="url(#dropAllianceDeep)">
  <!-- hind legs -->
  <ellipse cx="180" cy="350" rx="20" ry="10" fill="#d4c5a0"/>
  <ellipse cx="220" cy="350" rx="20" ry="10" fill="#d4c5a0"/>
  <ellipse cx="180" cy="358" rx="14" ry="4" fill="#a89580"/>
  <ellipse cx="220" cy="358" rx="14" ry="4" fill="#a89580"/>

  <!-- body (upright) -->
  <path d="M 165 240 Q 155 280 160 320 Q 165 345 180 350 L 220 350 Q 235 345 240 320 Q 245 280 235 240 Q 230 220 200 215 Q 170 220 165 240 Z" fill="#e8d8b8"/>
  <!-- chest fur -->
  <ellipse cx="200" cy="290" rx="20" ry="30" fill="#f5efe0" opacity=".6"/>

  <!-- tail (round, puffy) -->
  <circle cx="155" cy="290" r="14" fill="#f5efe0"/>

  <!-- left arm holding torch -->
  <path d="M 168 260 Q 145 270 130 290 L 140 300 Q 158 280 178 275 Z" fill="#e8d8b8"/>
  <!-- right arm raised (rebellious) -->
  <path d="M 232 250 Q 255 240 270 210 L 260 200 Q 240 230 225 245 Z" fill="#e8d8b8"/>

  <!-- HEAD -->
  <ellipse cx="200" cy="200" rx="35" ry="32" fill="#e8d8b8"/>
  <!-- snout -->
  <ellipse cx="200" cy="220" rx="18" ry="14" fill="#f5efe0"/>

  <!-- EARS (long, rabbit) -->
  <ellipse cx="180" cy="160" rx="8" ry="40" fill="#e8d8b8" stroke="#a89580" stroke-width="1" transform="rotate(-12 180 160)"/>
  <ellipse cx="220" cy="160" rx="8" ry="40" fill="#e8d8b8" stroke="#a89580" stroke-width="1" transform="rotate(12 220 160)"/>
  <ellipse cx="180" cy="160" rx="4" ry="32" fill="#e8a0a0" transform="rotate(-12 180 160)"/>
  <ellipse cx="220" cy="160" rx="4" ry="32" fill="#e8a0a0" transform="rotate(12 220 160)"/>

  <!-- BANDANA over eyes (revolutionary mask) -->
  <path d="M 165 188 Q 200 178 235 188 L 235 210 Q 200 200 165 210 Z" fill="#2d5a3f" stroke="#1a3a25" stroke-width="1.5"/>
  <path d="M 170 192 Q 200 184 230 192" stroke="#1a3a25" stroke-width="1" fill="none"/>
  <!-- eye holes -->
  <ellipse cx="183" cy="198" rx="6" ry="3" fill="#f5efe0"/>
  <ellipse cx="217" cy="198" rx="6" ry="3" fill="#f5efe0"/>
  <circle cx="183" cy="198" r="2" fill="#1a1410"/>
  <circle cx="217" cy="198" r="2" fill="#1a1410"/>

  <!-- NOSE -->
  <path d="M 195 215 L 200 220 L 205 215 L 200 224 Z" fill="#a87a5a"/>
  <!-- MOUTH -->
  <path d="M 200 224 L 200 230 M 200 230 Q 192 234 188 230 M 200 230 Q 208 234 212 230" stroke="#1a1410" stroke-width="1.5" fill="none" stroke-linecap="round"/>

  <!-- WHISKERS -->
  <line x1="180" y1="220" x2="155" y2="215" stroke="#1a1410" stroke-width=".8" opacity=".6"/>
  <line x1="180" y1="224" x2="152" y2="225" stroke="#1a1410" stroke-width=".8" opacity=".6"/>
  <line x1="220" y1="220" x2="245" y2="215" stroke="#1a1410" stroke-width=".8" opacity=".6"/>
  <line x1="220" y1="224" x2="248" y2="225" stroke="#1a1410" stroke-width=".8" opacity=".6"/>

  <!-- bandana knot/tails -->
  <path d="M 240 200 Q 260 195 265 210 Q 258 215 245 210 Z" fill="#2d5a3f"/>
  <path d="M 240 215 Q 262 220 268 235 L 255 240 Q 250 225 238 222 Z" fill="#2d5a3f"/>
</g>

<!-- TORCH in left paw -->
<g filter="url(#dropAlliance)">
  <g transform="translate(130, 290)">
    <!-- handle -->
    <rect x="-3" y="0" width="6" height="50" fill="#3a2820" stroke="#1a1410" stroke-width="1"/>
    <rect x="-3" y="0" width="6" height="50" fill="#5a3a20" opacity=".4"/>
    <!-- torch head (cloth wrap) -->
    <path d="M -8 -8 L 8 -8 L 6 -2 L 8 4 L -8 4 L -6 -2 Z" fill="#5a3a20" stroke="#1a1410" stroke-width="1"/>
    <!-- flame -->
    <path d="M 0 -28 Q -10 -22 -8 -10 Q -2 -2 0 0 Q 2 -2 8 -10 Q 10 -22 0 -28 Z" fill="#c8531a" filter="url(#dropAlliance)"/>
    <path d="M 0 -22 Q -6 -18 -5 -10 Q -2 -4 0 -3 Q 2 -4 5 -10 Q 6 -18 0 -22 Z" fill="#f5d090"/>
    <path d="M 0 -16 Q -3 -13 -2 -8 Q 0 -5 0 -4 Q 0 -5 2 -8 Q 3 -13 0 -16 Z" fill="#f5efe0"/>
    <!-- smoke -->
    <path d="M 0 -32 Q -3 -40 2 -48 Q -2 -56 4 -62" stroke="#1a1410" stroke-width="1" fill="none" opacity=".4"/>
  </g>
</g>

<!-- BANNER (frame) -->
<g filter="url(#dropAlliance)" transform="translate(200, 385)">
  <path d="M -65 -8 L 65 -8 L 60 0 L 65 8 L -65 8 L -60 0 Z" fill="#1a1410" opacity=".85"/>
  <text x="0" y="3" text-anchor="middle" font-family="serif" font-size="10" fill="#e8d8b8" font-style="italic" font-weight="600" letter-spacing="2">ALLIANCE</text>
</g>
`,
vagabond: `
<defs>
  <filter id="dropVag" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="2" dy="3" stdDeviation="2" flood-color="#1a1410" flood-opacity=".45"/>
  </filter>
  <filter id="dropVagDeep" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="3" dy="5" stdDeviation="3" flood-color="#1a1410" flood-opacity=".5"/>
  </filter>
  <linearGradient id="vagSky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#3a4a5a"/>
    <stop offset="60%" stop-color="#5a6a7a"/>
    <stop offset="100%" stop-color="#3a3a4a"/>
  </linearGradient>
  <pattern id="vagPaper" width="6" height="6" patternUnits="userSpaceOnUse">
    <rect width="6" height="6" fill="transparent"/>
    <circle cx="2" cy="2" r=".4" fill="#1a1410" opacity=".08"/>
  </pattern>
</defs>

<rect x="0" y="0" width="400" height="400" fill="url(#vagSky)"/>
<rect x="0" y="0" width="400" height="400" fill="url(#vagPaper)"/>

<!-- moon -->
<circle cx="310" cy="80" r="32" fill="#e0e8f0" opacity=".75" filter="url(#dropVag)"/>
<circle cx="310" cy="80" r="22" fill="#f5f8fc"/>

<!-- distant hills (twilight) -->
<path d="M0 270 Q80 240 160 260 Q240 280 320 250 Q360 240 400 260 L400 400 L0 400 Z" fill="#2a3038" opacity=".85" filter="url(#dropVag)"/>
<path d="M0 300 Q100 280 200 295 Q300 310 400 285 L400 400 L0 400 Z" fill="#1a1f25"/>

<!-- a winding path leading into the distance -->
<path d="M 200 380 Q 220 360 210 340 Q 195 320 215 300 Q 235 285 225 265" stroke="#c8b896" stroke-width="14" fill="none" stroke-linecap="round" opacity=".5"/>
<path d="M 200 380 Q 220 360 210 340 Q 195 320 215 300 Q 235 285 225 265" stroke="#e8d8b8" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/>

<!-- a couple of distant ruin shapes -->
<g filter="url(#dropVag)" opacity=".75">
  <polygon points="50,270 80,250 110,270 110,310 50,310" fill="#3a3030"/>
  <rect x="68" y="280" width="14" height="30" fill="#1a1410"/>
  <polygon points="320,275 350,250 380,275 380,310 320,310" fill="#3a3030"/>
  <polygon points="345,255 365,235 365,275" fill="#1a1410" opacity=".5"/>
</g>

<!-- ground shadow under vagabond -->
<ellipse cx="200" cy="370" rx="80" ry="10" fill="#1a1410" opacity=".4"/>

<!-- CHAR: raccoon adventurer with backpack, sword, staff -->
<g filter="url(#dropVagDeep)">
  <!-- staff (leaning, left side) -->
  <g transform="translate(110, 350) rotate(-15)">
    <rect x="-2" y="-180" width="4" height="180" fill="#3a2820"/>
    <circle cx="0" cy="-180" r="6" fill="#d4a548" stroke="#8a6a20" stroke-width="1"/>
    <circle cx="0" cy="-180" r="3" fill="#a53f0e"/>
  </g>

  <!-- hind legs (walking pose) -->
  <ellipse cx="180" cy="365" rx="22" ry="10" fill="#5a544a"/>
  <ellipse cx="225" cy="365" rx="22" ry="10" fill="#5a544a"/>
  <ellipse cx="180" cy="370" rx="16" ry="4" fill="#3a3530"/>
  <ellipse cx="225" cy="370" rx="16" ry="4" fill="#3a3530"/>

  <!-- tail (long, ringed) -->
  <g transform="translate(140, 340) rotate(-20)">
    <ellipse cx="0" cy="0" rx="50" ry="10" fill="#5a544a"/>
    <ellipse cx="-30" cy="0" rx="8" ry="10" fill="#1a1410"/>
    <ellipse cx="-10" cy="0" rx="8" ry="10" fill="#1a1410"/>
    <ellipse cx="10" cy="0" rx="8" ry="10" fill="#1a1410"/>
    <ellipse cx="30" cy="0" rx="8" ry="10" fill="#1a1410"/>
  </g>

  <!-- backpack behind -->
  <g transform="translate(195, 280)">
    <ellipse cx="0" cy="0" rx="38" ry="30" fill="#5a3a20" stroke="#1a1410" stroke-width="1.5"/>
    <ellipse cx="0" cy="-2" rx="35" ry="25" fill="#7a5a3a"/>
    <!-- top flap -->
    <path d="M -38 -10 L 38 -10 L 35 -22 L -35 -22 Z" fill="#3a2820" stroke="#1a1410" stroke-width="1.5"/>
    <!-- straps -->
    <line x1="-25" y1="-22" x2="-15" y2="-50" stroke="#1a1410" stroke-width="3"/>
    <line x1="25" y1="-22" x2="15" y2="-50" stroke="#1a1410" stroke-width="3"/>
    <!-- buckles -->
    <rect x="-20" y="-30" width="10" height="6" fill="#d4a548"/>
    <rect x="10" y="-30" width="10" height="6" fill="#d4a548"/>
  </g>

  <!-- body (slightly hunched, walking) -->
  <path d="M 175 230 Q 165 270 170 320 Q 175 350 200 355 L 215 355 Q 240 350 245 320 Q 250 270 240 230 Q 235 215 207 210 Q 180 215 175 230 Z" fill="#5a544a"/>
  <!-- belly fur (lighter) -->
  <ellipse cx="208" cy="290" rx="22" ry="30" fill="#8a8070" opacity=".5"/>
  <!-- sword at hip -->
  <g transform="translate(240, 280)">
    <rect x="-1.5" y="0" width="3" height="50" fill="#8a7f72" stroke="#1a1410" stroke-width=".5"/>
    <rect x="-6" y="-2" width="12" height="5" fill="#d4a548" stroke="#8a6a20" stroke-width="1"/>
    <rect x="-2" y="50" width="4" height="6" fill="#3a2820"/>
  </g>

  <!-- arms (one raised, one down) -->
  <!-- left arm down (holding staff area) -->
  <path d="M 178 250 Q 158 280 152 310 L 165 318 Q 175 290 188 270 Z" fill="#5a544a"/>
  <!-- right arm forward (sword hand) -->
  <path d="M 238 250 Q 260 270 270 295 L 256 305 Q 240 280 230 270 Z" fill="#5a544a"/>

  <!-- HEAD -->
  <ellipse cx="208" cy="200" rx="32" ry="30" fill="#5a544a"/>
  <!-- face cream patch -->
  <ellipse cx="208" cy="208" rx="22" ry="20" fill="#a89e8a"/>
  <!-- snout -->
  <ellipse cx="208" cy="218" rx="10" ry="7" fill="#f5efe0"/>

  <!-- EARS (rounded) -->
  <ellipse cx="180" cy="175" rx="10" ry="14" fill="#5a544a" stroke="#1a1410" stroke-width="1" transform="rotate(-15 180 175)"/>
  <ellipse cx="236" cy="175" rx="10" ry="14" fill="#5a544a" stroke="#1a1410" stroke-width="1" transform="rotate(15 236 175)"/>
  <ellipse cx="180" cy="178" rx="6" ry="9" fill="#a87a5a" transform="rotate(-15 180 178)"/>
  <ellipse cx="236" cy="178" rx="6" ry="9" fill="#a87a5a" transform="rotate(15 236 178)"/>

  <!-- RACCOON MASK (signature black band) -->
  <path d="M 180 195 Q 188 188 195 195 L 195 210 Q 188 205 180 210 Z" fill="#1a1410"/>
  <path d="M 236 195 Q 228 188 221 195 L 221 210 Q 228 205 236 210 Z" fill="#1a1410"/>
  <path d="M 195 200 Q 208 196 221 200 L 221 206 Q 208 203 195 206 Z" fill="#1a1410"/>

  <!-- EYES (in the mask) -->
  <circle cx="186" cy="200" r="2.5" fill="#f5d090"/>
  <circle cx="230" cy="200" r="2.5" fill="#f5d090"/>
  <circle cx="186" cy="200" r="1" fill="#1a1410"/>
  <circle cx="230" cy="200" r="1" fill="#1a1410"/>

  <!-- NOSE -->
  <ellipse cx="208" cy="218" rx="4" ry="3" fill="#1a1410"/>
  <!-- MOUTH -->
  <path d="M 208 224 L 208 230 M 208 230 Q 200 234 196 230 M 208 230 Q 216 234 220 230" stroke="#1a1410" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  <!-- WHISKERS -->
  <line x1="195" y1="220" x2="170" y2="217" stroke="#1a1410" stroke-width=".8" opacity=".6"/>
  <line x1="195" y1="224" x2="168" y2="226" stroke="#1a1410" stroke-width=".8" opacity=".6"/>
  <line x1="221" y1="220" x2="246" y2="217" stroke="#1a1410" stroke-width=".8" opacity=".6"/>
  <line x1="221" y1="224" x2="248" y2="226" stroke="#1a1410" stroke-width=".8" opacity=".6"/>
</g>

<!-- BANNER -->
<g filter="url(#dropVag)" transform="translate(200, 385)">
  <path d="M -60 -8 L 60 -8 L 55 0 L 60 8 L -60 8 L -55 0 Z" fill="#1a1410" opacity=".85"/>
  <text x="0" y="3" text-anchor="middle" font-family="serif" font-size="11" fill="#d4a548" font-style="italic" font-weight="600" letter-spacing="2">VAGABOND</text>
</g>
`,
lizard: `
<defs>
  <filter id="dropLiz" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="2" dy="3" stdDeviation="2" flood-color="#1a1410" flood-opacity=".45"/>
  </filter>
  <filter id="dropLizDeep" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="3" dy="5" stdDeviation="3" flood-color="#1a1410" flood-opacity=".5"/>
  </filter>
  <linearGradient id="lizSky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#2a3a2a"/>
    <stop offset="60%" stop-color="#1e3f2a"/>
    <stop offset="100%" stop-color="#0f2a18"/>
  </linearGradient>
  <pattern id="lizPaper" width="6" height="6" patternUnits="userSpaceOnUse">
    <rect width="6" height="6" fill="transparent"/>
    <circle cx="2" cy="2" r=".4" fill="#1a1410" opacity=".08"/>
  </pattern>
  <radialGradient id="lizGlow">
    <stop offset="0%" stop-color="#d4a548" stop-opacity=".6"/>
    <stop offset="100%" stop-color="#d4a548" stop-opacity="0"/>
  </radialGradient>
</defs>

<rect x="0" y="0" width="400" height="400" fill="url(#lizSky)"/>
<rect x="0" y="0" width="400" height="400" fill="url(#lizPaper)"/>

<!-- ambient glow from ritual -->
<circle cx="200" cy="220" r="150" fill="url(#lizGlow)"/>

<!-- distant gnarled trees -->
<g filter="url(#dropLiz)">
  <g transform="translate(40, 280)">
    <path d="M 0 0 L 0 -80" stroke="#1a1410" stroke-width="6" fill="none"/>
    <path d="M 0 -50 L -20 -70" stroke="#1a1410" stroke-width="3" fill="none"/>
    <path d="M 0 -60 L 15 -80" stroke="#1a1410" stroke-width="3" fill="none"/>
    <ellipse cx="0" cy="-85" rx="20" ry="8" fill="#1e3f2a"/>
  </g>
  <g transform="translate(350, 290)">
    <path d="M 0 0 L 0 -100" stroke="#1a1410" stroke-width="7" fill="none"/>
    <path d="M 0 -70 L -25 -95" stroke="#1a1410" stroke-width="3" fill="none"/>
    <path d="M 0 -80 L 20 -100" stroke="#1a1410" stroke-width="3" fill="none"/>
    <ellipse cx="0" cy="-105" rx="22" ry="10" fill="#1e3f2a"/>
  </g>
</g>

<!-- ground (mossy swamp) -->
<path d="M 0 340 Q 100 320 200 335 Q 300 350 400 325 L 400 400 L 0 400 Z" fill="#0f1f12" filter="url(#dropLiz)"/>
<g stroke="#3a6b4a" stroke-width="1.5" fill="none" opacity=".5">
  <path d="M 30 360 L 25 340"/>
  <path d="M 30 360 L 35 340"/>
  <path d="M 90 365 L 85 345"/>
  <path d="M 320 360 L 315 340"/>
  <path d="M 360 365 L 355 345"/>
</g>

<!-- candles in foreground (ritual altar) -->
<g filter="url(#dropLiz)">
  <g transform="translate(80, 360)">
    <rect x="-2" y="-12" width="4" height="12" fill="#f5d090"/>
    <ellipse cx="0" cy="-12" rx="3" ry="4" fill="#c8531a"/>
    <ellipse cx="0" cy="-12" rx="1.5" ry="2" fill="#f5d090"/>
  </g>
  <g transform="translate(330, 365)">
    <rect x="-2" y="-15" width="4" height="15" fill="#f5d090"/>
    <ellipse cx="0" cy="-15" rx="3" ry="5" fill="#c8531a"/>
    <ellipse cx="0" cy="-15" rx="1.5" ry="2" fill="#f5d090"/>
  </g>
  <g transform="translate(60, 370)">
    <rect x="-2" y="-10" width="4" height="10" fill="#f5d090"/>
    <ellipse cx="0" cy="-10" rx="3" ry="3" fill="#c8531a"/>
  </g>
  <g transform="translate(350, 372)">
    <rect x="-2" y="-8" width="4" height="8" fill="#f5d090"/>
    <ellipse cx="0" cy="-8" rx="2.5" ry="3" fill="#c8531a"/>
  </g>
</g>

<!-- Acolyte silhouettes (smaller lizards) -->
<g filter="url(#dropLiz)" opacity=".7">
  <g transform="translate(95, 320) scale(0.5)">
    <ellipse cx="0" cy="20" rx="22" ry="12" fill="#3a6b3a"/>
    <ellipse cx="0" cy="0" rx="14" ry="10" fill="#3a6b3a"/>
    <polygon points="-8,-10 -12,-22 -5,-15" fill="#3a6b3a"/>
    <polygon points="8,-10 12,-22 5,-15" fill="#3a6b3a"/>
  </g>
  <g transform="translate(310, 320) scale(0.5)">
    <ellipse cx="0" cy="20" rx="22" ry="12" fill="#3a6b3a"/>
    <ellipse cx="0" cy="0" rx="14" ry="10" fill="#3a6b3a"/>
    <polygon points="-8,-10 -12,-22 -5,-15" fill="#3a6b3a"/>
    <polygon points="8,-10 12,-22 5,-15" fill="#3a6b3a"/>
  </g>
</g>

<!-- CHAR: large bipedal lizard with purple robes -->
<g filter="url(#dropLizDeep)">
  <!-- tail (curling) -->
  <path d="M 195 320 Q 230 340 260 320 Q 280 290 270 260 Q 255 240 235 245" stroke="#3a6b3a" stroke-width="20" fill="none" stroke-linecap="round"/>
  <path d="M 195 320 Q 230 340 260 320 Q 280 290 270 260 Q 255 240 235 245" stroke="#4a7a4a" stroke-width="14" fill="none" stroke-linecap="round"/>

  <!-- back legs -->
  <ellipse cx="175" cy="355" rx="18" ry="8" fill="#3a6b3a"/>
  <ellipse cx="225" cy="355" rx="18" ry="8" fill="#3a6b3a"/>
  <ellipse cx="175" cy="360" rx="12" ry="3" fill="#1a3a20"/>
  <ellipse cx="225" cy="360" rx="12" ry="3" fill="#1a3a20"/>
  <!-- toes/claws -->
  <path d="M 165 360 L 162 365 M 170 362 L 167 367 M 175 362 L 172 367" stroke="#1a1410" stroke-width="1.5"/>
  <path d="M 215 360 L 212 365 M 220 362 L 217 367 M 225 362 L 222 367" stroke="#1a1410" stroke-width="1.5"/>

  <!-- body / torso (lizard, scaled) -->
  <path d="M 165 220 Q 155 260 160 305 Q 165 335 200 340 Q 235 335 240 305 Q 245 260 235 220 Q 230 200 200 195 Q 170 200 165 220 Z" fill="#4a7a4a"/>
  <!-- chest scales (hexagon pattern) -->
  <g fill="#3a6b3a" opacity=".7">
    <polygon points="180,240 188,234 196,240 196,250 188,256 180,250"/>
    <polygon points="200,235 208,229 216,235 216,245 208,251 200,245"/>
    <polygon points="220,240 228,234 236,240 236,250 228,256 220,250"/>
    <polygon points="180,265 188,259 196,265 196,275 188,281 180,275"/>
    <polygon points="200,260 208,254 216,260 216,270 208,276 200,270"/>
    <polygon points="220,265 228,259 236,265 236,275 228,281 220,275"/>
    <polygon points="190,290 198,284 206,290 206,300 198,306 190,300"/>
    <polygon points="210,290 218,284 226,290 226,300 218,306 210,300"/>
  </g>

  <!-- PURPLE ROBES (draped over shoulders, falling down) -->
  <path d="M 155 210 Q 145 240 150 290 L 160 320 Q 180 280 200 220 Z" fill="#5a3a7a" stroke="#1a1410" stroke-width="1.5"/>
  <path d="M 245 210 Q 255 240 250 290 L 240 320 Q 220 280 200 220 Z" fill="#5a3a7a" stroke="#1a1410" stroke-width="1.5"/>
  <!-- robe details / hood -->
  <path d="M 175 200 Q 165 195 155 200 L 150 220 Q 175 215 195 210 Z" fill="#5a3a7a" stroke="#1a1410" stroke-width="1.5"/>
  <path d="M 225 200 Q 235 195 245 200 L 250 220 Q 225 215 205 210 Z" fill="#5a3a7a" stroke="#1a1410" stroke-width="1.5"/>
  <!-- robe gold trim -->
  <path d="M 155 285 L 160 320" stroke="#d4a548" stroke-width="1.5"/>
  <path d="M 245 285 L 240 320" stroke="#d4a548" stroke-width="1.5"/>

  <!-- arms (clawed) -->
  <path d="M 165 250 Q 140 280 130 320 L 145 325 Q 158 290 175 270 Z" fill="#4a7a4a"/>
  <path d="M 235 250 Q 260 280 270 320 L 255 325 Q 242 290 225 270 Z" fill="#4a7a4a"/>
  <!-- claws -->
  <path d="M 130 320 L 128 327 M 137 322 L 135 329 M 144 322 L 142 329" stroke="#1a1410" stroke-width="1.5"/>
  <path d="M 270 320 L 272 327 M 263 322 L 265 329 M 256 322 L 258 329" stroke="#1a1410" stroke-width="1.5"/>

  <!-- HEAD (lizard, scaled) -->
  <ellipse cx="200" cy="180" rx="38" ry="35" fill="#4a7a4a"/>
  <!-- snout / jaw -->
  <ellipse cx="200" cy="205" rx="20" ry="12" fill="#3a6b3a"/>
  <!-- head scales -->
  <g fill="#3a6b3a" opacity=".7">
    <polygon points="178,160 184,154 190,160 190,168 184,174 178,168"/>
    <polygon points="193,156 199,150 205,156 205,164 199,170 193,164"/>
    <polygon points="208,160 214,154 220,160 220,168 214,174 208,168"/>
  </g>
  <!-- ridges along head -->
  <path d="M 175 145 L 200 135 L 225 145" stroke="#1a1410" stroke-width="1" fill="none" opacity=".6"/>
  <path d="M 180 155 L 200 148 L 220 155" stroke="#1a1410" stroke-width="1" fill="none" opacity=".6"/>

  <!-- EYES (glowing yellow) -->
  <ellipse cx="184" cy="180" rx="6" ry="4" fill="#f5d090"/>
  <ellipse cx="216" cy="180" rx="6" ry="4" fill="#f5d090"/>
  <ellipse cx="184" cy="180" rx="2" ry="3.5" fill="#c8531a"/>
  <ellipse cx="216" cy="180" rx="2" ry="3.5" fill="#c8531a"/>
  <circle cx="184" cy="178" r=".8" fill="#1a1410"/>
  <circle cx="216" cy="178" r=".8" fill="#1a1410"/>

  <!-- NARES (nostrils) -->
  <circle cx="195" cy="200" r="1" fill="#1a1410"/>
  <circle cx="205" cy="200" r="1" fill="#1a1410"/>

  <!-- MOUTH (slight smile, forked tongue) -->
  <path d="M 180 210 Q 200 220 220 210" stroke="#1a1410" stroke-width="1.5" fill="none"/>
  <!-- forked tongue -->
  <path d="M 200 218 L 200 226 M 200 226 L 196 232 M 200 226 L 204 232" stroke="#a53f0e" stroke-width="1.5" fill="none"/>
</g>

<!-- BANNER -->
<g filter="url(#dropLiz)" transform="translate(200, 385)">
  <path d="M -55 -8 L 55 -8 L 50 0 L 55 8 L -55 8 L -50 0 Z" fill="#1a1410" opacity=".85"/>
  <text x="0" y="3" text-anchor="middle" font-family="serif" font-size="11" fill="#d4a548" font-style="italic" font-weight="600" letter-spacing="2">CULT</text>
</g>
`,
riverfolk: `
<defs>
  <filter id="dropRiv" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="2" dy="3" stdDeviation="2" flood-color="#1a1410" flood-opacity=".45"/>
  </filter>
  <filter id="dropRivDeep" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="3" dy="5" stdDeviation="3" flood-color="#1a1410" flood-opacity=".5"/>
  </filter>
  <linearGradient id="rivSky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#3a4a5a"/>
    <stop offset="60%" stop-color="#5a7a8a"/>
    <stop offset="100%" stop-color="#3a5a6a"/>
  </linearGradient>
  <linearGradient id="rivWater" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#3a7a96"/>
    <stop offset="100%" stop-color="#2a5a76"/>
  </linearGradient>
  <pattern id="rivPaper" width="6" height="6" patternUnits="userSpaceOnUse">
    <rect width="6" height="6" fill="transparent"/>
    <circle cx="2" cy="2" r=".4" fill="#1a1410" opacity=".08"/>
  </pattern>
</defs>

<rect x="0" y="0" width="400" height="400" fill="url(#rivSky)"/>
<rect x="0" y="0" width="400" height="400" fill="url(#rivPaper)"/>

<!-- river in background -->
<path d="M 0 200 Q 100 180 200 200 Q 300 220 400 195 L 400 250 Q 300 270 200 250 Q 100 230 0 250 Z" fill="url(#rivWater)"/>
<!-- water lines -->
<g stroke="#a8d4e8" stroke-width="1.2" fill="none" opacity=".6">
  <path d="M 20 215 Q 60 210 100 218"/>
  <path d="M 150 225 Q 200 220 250 228"/>
  <path d="M 290 232 Q 340 226 380 235"/>
  <path d="M 30 240 Q 80 235 130 242"/>
  <path d="M 220 245 Q 270 240 320 247"/>
</g>

<!-- boat in the background -->
<g filter="url(#dropRiv)" transform="translate(80, 195)">
  <path d="M -25 0 L 25 0 L 20 12 L -20 12 Z" fill="#5a3a20" stroke="#1a1410" stroke-width="1.5"/>
  <rect x="-1" y="-25" width="2" height="25" fill="#3a2820"/>
  <path d="M 0 -25 L 18 -5 L 0 -5 Z" fill="#f5efe0"/>
</g>

<!-- distant trees on right -->
<g filter="url(#dropRiv)">
  <polygon points="320,160 350,100 380,160" fill="#2d5a3f"/>
  <polygon points="335,155 350,115 365,155" fill="#3a6b4a"/>
  <polygon points="370,165 395,110 420,165" fill="#2d5a3f"/>
</g>

<!-- ground (bank) -->
<path d="M 0 280 Q 100 265 200 275 Q 300 285 400 270 L 400 400 L 0 400 Z" fill="#3a2820" filter="url(#dropRiv)"/>
<path d="M 0 300 Q 120 290 220 300 Q 320 310 400 295 L 400 400 L 0 400 Z" fill="#2a1a10"/>

<!-- stacks of trade goods in background -->
<g filter="url(#dropRiv)">
  <!-- barrels -->
  <g transform="translate(310, 280)">
    <ellipse cx="0" cy="0" rx="15" ry="6" fill="#5a3a20"/>
    <rect x="-15" y="0" width="30" height="20" fill="#7a5a3a"/>
    <ellipse cx="0" cy="20" rx="15" ry="6" fill="#3a2820"/>
    <line x1="-15" y1="6" x2="15" y2="6" stroke="#3a2820" stroke-width="1.5"/>
    <line x1="-15" y1="14" x2="15" y2="14" stroke="#3a2820" stroke-width="1.5"/>
  </g>
  <!-- boxes -->
  <g transform="translate(345, 290)">
    <rect x="-10" y="0" width="20" height="20" fill="#8a6a40" stroke="#1a1410" stroke-width="1"/>
    <line x1="-10" y1="6" x2="10" y2="6" stroke="#1a1410" stroke-width="0.8"/>
    <line x1="-10" y1="14" x2="10" y2="14" stroke="#1a1410" stroke-width="0.8"/>
  </g>
  <!-- fish pile -->
  <g transform="translate(60, 305)">
    <ellipse cx="0" cy="0" rx="12" ry="4" fill="#5a6a7a"/>
    <ellipse cx="3" cy="-2" rx="10" ry="3" fill="#6a7a8a"/>
    <path d="M -10 0 L -14 -2 L -14 2 Z" fill="#3a4a5a"/>
    <path d="M 3 -2 L 0 -5 L 0 1 Z" fill="#3a4a5a"/>
  </g>
</g>

<!-- CHAR: otter merchant with coin pouch -->
<g filter="url(#dropRivDeep)">
  <!-- hind legs -->
  <ellipse cx="180" cy="355" rx="18" ry="8" fill="#5a3a20"/>
  <ellipse cx="225" cy="355" rx="18" ry="8" fill="#5a3a20"/>
  <ellipse cx="180" cy="362" rx="12" ry="3" fill="#3a2820"/>
  <ellipse cx="225" cy="362" rx="12" ry="3" fill="#3a2820"/>
  <!-- webbed feet details -->
  <ellipse cx="170" cy="365" rx="6" ry="3" fill="#3a2820"/>
  <ellipse cx="235" cy="365" rx="6" ry="3" fill="#3a2820"/>

  <!-- long otter tail (curving) -->
  <path d="M 200 320 Q 230 350 250 340 Q 280 320 280 280 Q 280 250 250 240" stroke="#5a3a20" stroke-width="22" fill="none" stroke-linecap="round"/>
  <path d="M 200 320 Q 230 350 250 340 Q 280 320 280 280 Q 280 250 250 240" stroke="#7a5a3a" stroke-width="14" fill="none" stroke-linecap="round"/>

  <!-- body -->
  <path d="M 165 230 Q 155 270 160 315 Q 165 345 200 350 Q 235 345 240 315 Q 245 270 235 230 Q 230 215 200 210 Q 170 215 165 230 Z" fill="#5a3a20"/>
  <!-- belly cream -->
  <ellipse cx="200" cy="290" rx="22" ry="30" fill="#c8a880" opacity=".65"/>

  <!-- MERCHANT'S APRON (over body) -->
  <path d="M 175 220 L 225 220 L 240 350 L 160 350 Z" fill="#7a5a3a" stroke="#1a1410" stroke-width="1.5"/>
  <!-- apron pocket -->
  <rect x="185" y="280" width="30" height="20" fill="#3a2820" stroke="#1a1410" stroke-width="1"/>
  <!-- apron strap -->
  <line x1="178" y1="220" x2="175" y2="200" stroke="#3a2820" stroke-width="3"/>
  <line x1="222" y1="220" x2="225" y2="200" stroke="#3a2820" stroke-width="3"/>
  <!-- coins in pocket -->
  <circle cx="192" cy="290" r="3" fill="#d4a548" stroke="#8a6a20" stroke-width=".5"/>
  <circle cx="200" cy="288" r="3" fill="#d4a548" stroke="#8a6a20" stroke-width=".5"/>
  <circle cx="208" cy="290" r="3" fill="#d4a548" stroke="#8a6a20" stroke-width=".5"/>

  <!-- arms -->
  <path d="M 168 240 Q 145 250 130 280 L 142 290 Q 158 265 178 258 Z" fill="#5a3a20"/>
  <path d="M 232 240 Q 255 250 270 280 L 258 290 Q 242 265 222 258 Z" fill="#5a3a20"/>

  <!-- HEAD (otter) -->
  <ellipse cx="200" cy="180" rx="32" ry="28" fill="#5a3a20"/>
  <!-- face cream patch -->
  <ellipse cx="200" cy="190" rx="24" ry="20" fill="#c8a880"/>
  <!-- snout -->
  <ellipse cx="200" cy="198" rx="12" ry="9" fill="#f5efe0"/>
  <!-- round ears -->
  <circle cx="172" cy="162" r="6" fill="#5a3a20" stroke="#1a1410" stroke-width="1"/>
  <circle cx="228" cy="162" r="6" fill="#5a3a20" stroke="#1a1410" stroke-width="1"/>
  <circle cx="172" cy="162" r="3" fill="#a87a5a"/>
  <circle cx="228" cy="162" r="3" fill="#a87a5a"/>

  <!-- MERCHANT HAT (small tricorne) -->
  <g transform="translate(200, 152)">
    <path d="M -25 8 L -18 -8 L 0 0 L 18 -8 L 25 8 Z" fill="#3a2820" stroke="#1a1410" stroke-width="1.5"/>
    <rect x="-25" y="8" width="50" height="4" fill="#3a2820"/>
    <circle cx="0" cy="0" r="2" fill="#d4a548"/>
  </g>

  <!-- EYES (bright, friendly) -->
  <circle cx="186" cy="183" r="4" fill="#f5d090"/>
  <circle cx="214" cy="183" r="4" fill="#f5d090"/>
  <circle cx="186" cy="183" r="2" fill="#1a1410"/>
  <circle cx="214" cy="183" r="2" fill="#1a1410"/>
  <circle cx="187" cy="182" r=".8" fill="#f5efe0"/>
  <circle cx="215" cy="182" r=".8" fill="#f5efe0"/>

  <!-- NOSE (big, black) -->
  <ellipse cx="200" cy="200" rx="4" ry="3" fill="#1a1410"/>
  <!-- MOUTH -->
  <path d="M 200 203 L 200 208 M 200 208 Q 192 212 188 208 M 200 208 Q 208 212 212 208" stroke="#1a1410" stroke-width="1.5" fill="none" stroke-linecap="round"/>

  <!-- WHISKERS (lots, otter style) -->
  <g stroke="#1a1410" stroke-width=".8" opacity=".7">
    <line x1="186" y1="200" x2="155" y2="195"/>
    <line x1="186" y1="204" x2="152" y2="205"/>
    <line x1="186" y1="208" x2="155" y2="215"/>
    <line x1="214" y1="200" x2="245" y2="195"/>
    <line x1="214" y1="204" x2="248" y2="205"/>
    <line x1="214" y1="208" x2="245" y2="215"/>
  </g>
</g>

<!-- COIN POUCH in right hand -->
<g filter="url(#dropRiv)">
  <g transform="translate(260, 280)">
    <ellipse cx="0" cy="0" rx="20" ry="22" fill="#5a3a20" stroke="#1a1410" stroke-width="1.5"/>
    <ellipse cx="0" cy="0" rx="15" ry="17" fill="#7a5a3a"/>
    <!-- coins spilling out -->
    <circle cx="10" cy="-15" r="4" fill="#d4a548" stroke="#8a6a20" stroke-width="0.5"/>
    <circle cx="18" cy="-10" r="3" fill="#d4a548" stroke="#8a6a20" stroke-width="0.5"/>
    <circle cx="-12" cy="-18" r="3" fill="#d4a548" stroke="#8a6a20" stroke-width="0.5"/>
    <!-- drawstring -->
    <path d="M -20 -10 Q 0 -25 20 -10" stroke="#3a2820" stroke-width="2" fill="none"/>
  </g>
</g>

<!-- BANNER -->
<g filter="url(#dropRiv)" transform="translate(200, 385)">
  <path d="M -65 -8 L 65 -8 L 60 0 L 65 8 L -65 8 L -60 0 Z" fill="#1a1410" opacity=".85"/>
  <text x="0" y="3" text-anchor="middle" font-family="serif" font-size="10" fill="#d4a548" font-style="italic" font-weight="600" letter-spacing="1.5">RIVERFOLK</text>
</g>
`,
duchy: `
<defs>
  <filter id="dropDuc" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="2" dy="3" stdDeviation="2" flood-color="#1a1410" flood-opacity=".45"/>
  </filter>
  <filter id="dropDucDeep" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="3" dy="5" stdDeviation="3" flood-color="#1a1410" flood-opacity=".5"/>
  </filter>
  <radialGradient id="ducCave" cx="50%" cy="40%">
    <stop offset="0%" stop-color="#5a3a6a"/>
    <stop offset="100%" stop-color="#1a0f2a"/>
  </radialGradient>
  <pattern id="ducPaper" width="6" height="6" patternUnits="userSpaceOnUse">
    <rect width="6" height="6" fill="transparent"/>
    <circle cx="2" cy="2" r=".4" fill="#1a1410" opacity=".08"/>
  </pattern>
</defs>

<rect x="0" y="0" width="400" height="400" fill="url(#ducCave)"/>
<rect x="0" y="0" width="400" height="400" fill="url(#ducPaper)"/>

<!-- cave archway (entrance framing the duchy) -->
<g filter="url(#dropDuc)">
  <path d="M 40 400 L 40 200 Q 40 80 200 80 Q 360 80 360 200 L 360 400 Z" fill="#1a0f2a" opacity=".6"/>
  <!-- stalactites -->
  <polygon points="80,90 95,140 110,90" fill="#1a0f2a"/>
  <polygon points="180,75 195,135 210,75" fill="#1a0f2a"/>
  <polygon points="280,90 295,140 310,90" fill="#1a0f2a"/>
  <polygon points="100,160 110,200 120,160" fill="#1a0f2a"/>
  <polygon points="300,160 310,200 320,160" fill="#1a0f2a"/>
</g>

<!-- underground chamber floor -->
<path d="M 0 320 Q 100 305 200 315 Q 300 325 400 310 L 400 400 L 0 400 Z" fill="#1a0f2a" filter="url(#dropDuc)"/>
<!-- crystal formations -->
<g filter="url(#dropDuc)">
  <polygon points="50,330 60,290 70,330" fill="#8a4a8a"/>
  <polygon points="55,315 60,300 65,315" fill="#c87adc"/>
  <polygon points="340,340 350,295 360,340" fill="#8a4a8a"/>
  <polygon points="345,320 350,305 355,320" fill="#c87adc"/>
</g>

<!-- tunnel arches in background (paper-cut stone) -->
<g filter="url(#dropDuc)">
  <path d="M 30 320 L 30 240 Q 30 220 50 220 L 90 220 Q 110 220 110 240 L 110 320" fill="#3a203a" stroke="#1a0f2a" stroke-width="2"/>
  <path d="M 290 320 L 290 240 Q 290 220 310 220 L 350 220 Q 370 220 370 240 L 370 320" fill="#3a203a" stroke="#1a0f2a" stroke-width="2"/>
  <ellipse cx="70" cy="240" rx="15" ry="4" fill="#1a0f2a"/>
  <ellipse cx="330" cy="240" rx="15" ry="4" fill="#1a0f2a"/>
</g>

<!-- minister mole silhouettes -->
<g filter="url(#dropDuc)" opacity=".75">
  <g transform="translate(70, 300) scale(0.5)">
    <ellipse cx="0" cy="0" rx="14" ry="10" fill="#3a203a"/>
    <ellipse cx="0" cy="-10" rx="10" ry="6" fill="#3a203a"/>
    <circle cx="-3" cy="-12" r="1" fill="#d4a548"/>
    <circle cx="3" cy="-12" r="1" fill="#d4a548"/>
  </g>
  <g transform="translate(330, 300) scale(0.5)">
    <ellipse cx="0" cy="0" rx="14" ry="10" fill="#3a203a"/>
    <ellipse cx="0" cy="-10" rx="10" ry="6" fill="#3a203a"/>
    <circle cx="-3" cy="-12" r="1" fill="#d4a548"/>
    <circle cx="3" cy="-12" r="1" fill="#d4a548"/>
  </g>
</g>

<!-- CHAR: mole in royal robes with scepter and crown -->
<g filter="url(#dropDucDeep)">
  <!-- hind legs -->
  <ellipse cx="180" cy="355" rx="20" ry="8" fill="#3a203a"/>
  <ellipse cx="225" cy="355" rx="20" ry="8" fill="#3a203a"/>
  <ellipse cx="180" cy="362" rx="14" ry="3" fill="#1a0f2a"/>
  <ellipse cx="225" cy="362" rx="14" ry="3" fill="#1a0f2a"/>
  <!-- large clawed feet -->
  <path d="M 168 365 L 162 370 L 168 372 L 175 370 Z" fill="#3a203a" stroke="#1a0f2a" stroke-width="1"/>
  <path d="M 232 365 L 238 370 L 232 372 L 225 370 Z" fill="#3a203a" stroke="#1a0f2a" stroke-width="1"/>

  <!-- body (round, mole shape) -->
  <ellipse cx="200" cy="290" rx="55" ry="60" fill="#3a203a"/>
  <!-- chest fur -->
  <ellipse cx="200" cy="305" rx="30" ry="35" fill="#5a3a5a" opacity=".4"/>

  <!-- ROYAL ROBES (purple cape) -->
  <path d="M 145 250 Q 135 290 145 350 L 165 360 L 165 280 Z" fill="#5a2a6a" stroke="#1a0f2a" stroke-width="1.5"/>
  <path d="M 255 250 Q 265 290 255 350 L 235 360 L 235 280 Z" fill="#5a2a6a" stroke="#1a0f2a" stroke-width="1.5"/>
  <!-- robe collar -->
  <path d="M 160 240 Q 200 225 240 240 L 235 260 Q 200 250 165 260 Z" fill="#5a2a6a" stroke="#1a0f2a" stroke-width="1.5"/>
  <!-- robe gold trim -->
  <path d="M 148 320 L 162 358" stroke="#d4a548" stroke-width="1.5"/>
  <path d="M 252 320 L 238 358" stroke="#d4a548" stroke-width="1.5"/>

  <!-- arms (short, mole) -->
  <ellipse cx="160" cy="290" rx="14" ry="10" fill="#3a203a"/>
  <ellipse cx="240" cy="290" rx="14" ry="10" fill="#3a203a"/>

  <!-- SCEPTER in right paw -->
  <g transform="translate(258, 290) rotate(15)">
    <rect x="-1.5" y="-30" width="3" height="60" fill="#d4a548" stroke="#8a6a20" stroke-width=".5"/>
    <!-- scepter head with gem -->
    <circle cx="0" cy="-32" r="6" fill="#d4a548" stroke="#8a6a20" stroke-width="1"/>
    <circle cx="0" cy="-32" r="3" fill="#a53f0e"/>
  </g>

  <!-- HEAD (mole, snouty) -->
  <ellipse cx="200" cy="200" rx="40" ry="35" fill="#3a203a"/>
  <!-- snout -->
  <ellipse cx="200" cy="225" rx="18" ry="14" fill="#5a3a5a"/>
  <!-- pink nose -->
  <ellipse cx="200" cy="220" rx="6" ry="4" fill="#e8a0a0"/>
  <circle cx="200" cy="219" r="2" fill="#c87878"/>

  <!-- small eyes -->
  <circle cx="184" cy="200" r="2.5" fill="#f5d090"/>
  <circle cx="216" cy="200" r="2.5" fill="#f5d090"/>
  <circle cx="184" cy="200" r="1.2" fill="#1a1410"/>
  <circle cx="216" cy="200" r="1.2" fill="#1a1410"/>

  <!-- mouth (small) -->
  <path d="M 195 232 Q 200 236 205 232" stroke="#1a1410" stroke-width="1.5" fill="none"/>

  <!-- whiskers -->
  <line x1="186" y1="222" x2="160" y2="218" stroke="#1a1410" stroke-width=".7" opacity=".6"/>
  <line x1="186" y1="226" x2="158" y2="227" stroke="#1a1410" stroke-width=".7" opacity=".6"/>
  <line x1="214" y1="222" x2="240" y2="218" stroke="#1a1410" stroke-width=".7" opacity=".6"/>
  <line x1="214" y1="226" x2="242" y2="227" stroke="#1a1410" stroke-width=".7" opacity=".6"/>

  <!-- CROWN (small gold) -->
  <g transform="translate(200, 165)">
    <path d="M -22 8 L -15 -10 L -7 0 L 0 -14 L 7 0 L 15 -10 L 22 8 Z" fill="#d4a548" stroke="#8a6a20" stroke-width="1.5"/>
    <rect x="-22" y="8" width="44" height="5" fill="#d4a548" stroke="#8a6a20" stroke-width="1"/>
    <circle cx="-15" cy="-10" r="2" fill="#a53f0e"/>
    <circle cx="0" cy="-14" r="2" fill="#a53f0e"/>
    <circle cx="15" cy="-10" r="2" fill="#a53f0e"/>
  </g>
</g>

<!-- BANNER -->
<g filter="url(#dropDuc)" transform="translate(200, 385)">
  <path d="M -55 -8 L 55 -8 L 50 0 L 55 8 L -55 8 L -50 0 Z" fill="#1a1410" opacity=".85"/>
  <text x="0" y="3" text-anchor="middle" font-family="serif" font-size="10" fill="#d4a548" font-style="italic" font-weight="600" letter-spacing="1.5">DUCHY</text>
</g>
`,
corvid: `
<defs>
  <filter id="dropCor" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="2" dy="3" stdDeviation="2" flood-color="#1a1410" flood-opacity=".45"/>
  </filter>
  <filter id="dropCorDeep" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="3" dy="5" stdDeviation="3" flood-color="#1a1410" flood-opacity=".5"/>
  </filter>
  <radialGradient id="corNight" cx="50%" cy="20%">
    <stop offset="0%" stop-color="#3a2a4a"/>
    <stop offset="100%" stop-color="#0a0510"/>
  </radialGradient>
  <pattern id="corPaper" width="6" height="6" patternUnits="userSpaceOnUse">
    <rect width="6" height="6" fill="transparent"/>
    <circle cx="2" cy="2" r=".4" fill="#1a1410" opacity=".08"/>
  </pattern>
</defs>

<rect x="0" y="0" width="400" height="400" fill="url(#corNight)"/>
<rect x="0" y="0" width="400" height="400" fill="url(#corPaper)"/>

<!-- moon (small, hidden) -->
<circle cx="320" cy="70" r="22" fill="#e0e0f0" opacity=".6" filter="url(#dropCor)"/>
<circle cx="320" cy="70" r="14" fill="#f5f5fc" opacity=".8"/>

<!-- distant gnarled trees (paper-cut) -->
<g filter="url(#dropCor)">
  <g transform="translate(40, 280)">
    <path d="M 0 0 L 0 -120" stroke="#1a1410" stroke-width="6" fill="none"/>
    <path d="M 0 -60 L -30 -100" stroke="#1a1410" stroke-width="3" fill="none"/>
    <path d="M 0 -80 L 25 -110" stroke="#1a1410" stroke-width="3" fill="none"/>
    <ellipse cx="0" cy="-125" rx="25" ry="10" fill="#0a0510"/>
  </g>
  <g transform="translate(360, 290)">
    <path d="M 0 0 L 0 -100" stroke="#1a1410" stroke-width="6" fill="none"/>
    <path d="M 0 -50 L 25 -85" stroke="#1a1410" stroke-width="3" fill="none"/>
    <path d="M 0 -70 L -20 -95" stroke="#1a1410" stroke-width="3" fill="none"/>
    <ellipse cx="0" cy="-105" rx="22" ry="9" fill="#0a0510"/>
  </g>
</g>

<!-- ground -->
<path d="M 0 320 Q 100 305 200 315 Q 300 325 400 310 L 400 400 L 0 400 Z" fill="#0a0510" filter="url(#dropCor)"/>

<!-- scattered plot tokens (face-down) -->
<g filter="url(#dropCor)">
  <g transform="translate(80, 350)">
    <circle cx="0" cy="0" r="8" fill="#1a1410" stroke="#3a2a4a" stroke-width="1.5"/>
    <text x="0" y="2" text-anchor="middle" font-size="8" fill="#d4a548">?</text>
  </g>
  <g transform="translate(330, 355)">
    <circle cx="0" cy="0" r="8" fill="#1a1410" stroke="#3a2a4a" stroke-width="1.5"/>
    <text x="0" y="2" text-anchor="middle" font-size="8" fill="#d4a548">?</text>
  </g>
  <g transform="translate(310, 380)">
    <circle cx="0" cy="0" r="7" fill="#1a1410" stroke="#3a2a4a" stroke-width="1.5"/>
    <text x="0" y="2" text-anchor="middle" font-size="7" fill="#d4a548">?</text>
  </g>
</g>

<!-- corvid silhouettes in trees -->
<g filter="url(#dropCor)" opacity=".8">
  <g transform="translate(80, 200) scale(0.4)">
    <ellipse cx="0" cy="0" rx="20" ry="10" fill="#1a1410"/>
    <ellipse cx="0" cy="-8" rx="10" ry="6" fill="#1a1410"/>
  </g>
  <g transform="translate(330, 220) scale(0.4)">
    <ellipse cx="0" cy="0" rx="20" ry="10" fill="#1a1410"/>
    <ellipse cx="0" cy="-8" rx="10" ry="6" fill="#1a1410"/>
  </g>
  <g transform="translate(60, 240) scale(0.3)">
    <ellipse cx="0" cy="0" rx="20" ry="10" fill="#1a1410"/>
    <ellipse cx="0" cy="-8" rx="10" ry="6" fill="#1a1410"/>
  </g>
</g>

<!-- CHAR: large black crow with domino mask holding plot token -->
<g filter="url(#dropCorDeep)">
  <!-- tail (long feathers) -->
  <g transform="translate(165, 280)">
    <path d="M 0 0 L -25 -15 L -20 0 L -28 10 L -15 8 L -22 22 L -8 15 L -15 30 L 0 20 Z" fill="#1a1410"/>
    <path d="M -10 5 L -18 12" stroke="#3a2a4a" stroke-width=".5"/>
  </g>

  <!-- body -->
  <ellipse cx="200" cy="280" rx="50" ry="55" fill="#1a1410"/>
  <!-- belly iridescent -->
  <ellipse cx="200" cy="295" rx="30" ry="35" fill="#2a2030" opacity=".6"/>

  <!-- wing (folded) -->
  <path d="M 180 240 Q 220 250 240 280 Q 230 320 200 320 Q 175 300 175 270 Z" fill="#1a1410"/>
  <path d="M 180 240 Q 220 250 240 280 Q 230 320 200 320" stroke="#3a2a4a" stroke-width="1" fill="none" opacity=".5"/>
  <!-- feather lines -->
  <path d="M 195 260 L 220 270 M 195 275 L 225 285 M 195 290 L 220 300 M 195 305 L 215 312" stroke="#3a2a4a" stroke-width="0.8" fill="none" opacity=".4"/>

  <!-- legs -->
  <rect x="188" y="325" width="3" height="20" fill="#1a1410"/>
  <rect x="208" y="325" width="3" height="20" fill="#1a1410"/>
  <path d="M 188 345 L 184 350 M 188 345 L 192 350 M 188 345 L 188 350" stroke="#1a1410" stroke-width="1"/>
  <path d="M 208 345 L 204 350 M 208 345 L 212 350 M 208 345 L 208 350" stroke="#1a1410" stroke-width="1"/>

  <!-- HEAD -->
  <ellipse cx="200" cy="195" rx="32" ry="30" fill="#1a1410"/>
  <!-- beak -->
  <path d="M 200 200 L 188 218 L 200 222 L 212 218 Z" fill="#d4a548" stroke="#8a6a20" stroke-width="1.5"/>
  <path d="M 200 200 L 200 222" stroke="#8a6a20" stroke-width="1" fill="none"/>

  <!-- EYES (yellow, sharp) -->
  <circle cx="188" cy="190" r="3.5" fill="#f5d090"/>
  <circle cx="212" cy="190" r="3.5" fill="#f5d090"/>
  <circle cx="188" cy="190" r="1.5" fill="#1a1410"/>
  <circle cx="212" cy="190" r="1.5" fill="#1a1410"/>

  <!-- DOMINO MASK (signature) -->
  <g filter="url(#dropCor)">
    <path d="M 175 184 L 175 196 L 200 200 L 225 196 L 225 184 L 200 180 Z" fill="#f5efe0" stroke="#1a1410" stroke-width="1.5"/>
    <!-- mask strings -->
    <line x1="175" y1="186" x2="160" y2="180" stroke="#f5efe0" stroke-width="1.5"/>
    <line x1="225" y1="186" x2="240" y2="180" stroke="#f5efe0" stroke-width="1.5"/>
  </g>

  <!-- head feathers (crest) -->
  <path d="M 195 165 L 192 175 L 198 172 L 200 178 L 202 172 L 208 175 L 205 165" fill="#1a1410"/>
</g>

<!-- PLOT TOKEN held in wing (right) -->
<g filter="url(#dropCor)">
  <g transform="translate(255, 290) rotate(20)">
    <circle cx="0" cy="0" r="14" fill="#1a1410" stroke="#d4a548" stroke-width="1.5"/>
    <text x="0" y="4" text-anchor="middle" font-family="serif" font-size="14" fill="#d4a548" font-weight="700">?</text>
  </g>
</g>

<!-- BANNER -->
<g filter="url(#dropCor)" transform="translate(200, 385)">
  <path d="M -60 -8 L 60 -8 L 55 0 L 60 8 L -60 8 L -55 0 Z" fill="#1a1410" opacity=".85"/>
  <text x="0" y="3" text-anchor="middle" font-family="serif" font-size="11" fill="#d4a548" font-style="italic" font-weight="600" letter-spacing="2">CORVID</text>
</g>
`,
hundreds: `
<defs>
  <filter id="dropHun" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="2" dy="3" stdDeviation="2" flood-color="#1a1410" flood-opacity=".45"/>
  </filter>
  <filter id="dropHunDeep" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="3" dy="5" stdDeviation="3" flood-color="#1a1410" flood-opacity=".5"/>
  </filter>
  <linearGradient id="hunSky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#3a2020"/>
    <stop offset="60%" stop-color="#5a2828"/>
    <stop offset="100%" stop-color="#2a1010"/>
  </linearGradient>
  <pattern id="hunPaper" width="6" height="6" patternUnits="userSpaceOnUse">
    <rect width="6" height="6" fill="transparent"/>
    <circle cx="2" cy="2" r=".4" fill="#1a1410" opacity=".08"/>
  </pattern>
</defs>

<rect x="0" y="0" width="400" height="400" fill="url(#hunSky)"/>
<rect x="0" y="0" width="400" height="400" fill="url(#hunPaper)"/>

<!-- distant battlefield smoke -->
<g opacity=".5">
  <ellipse cx="80" cy="100" rx="50" ry="20" fill="#a8a0a0"/>
  <ellipse cx="320" cy="80" rx="60" ry="25" fill="#a8a0a0"/>
  <ellipse cx="200" cy="60" rx="40" ry="15" fill="#c8c0c0"/>
</g>

<!-- battle standards (red banners) -->
<g filter="url(#dropHun)">
  <g transform="translate(60, 280)">
    <rect x="-1" y="-80" width="2" height="80" fill="#3a2820"/>
    <path d="M 1 -80 L 25 -70 L 25 -50 L 1 -60 Z" fill="#a53f0e" stroke="#1a1410" stroke-width="1"/>
    <circle cx="14" cy="-65" r="3" fill="#d4a548"/>
  </g>
  <g transform="translate(340, 280)">
    <rect x="-1" y="-100" width="2" height="100" fill="#3a2820"/>
    <path d="M 1 -100 L 28 -88 L 28 -65 L 1 -78 Z" fill="#a53f0e" stroke="#1a1410" stroke-width="1"/>
    <circle cx="15" cy="-82" r="3" fill="#d4a548"/>
  </g>
</g>

<!-- war camp / tents in background -->
<g filter="url(#dropHun)">
  <polygon points="100,280 130,250 160,280" fill="#3a2820" stroke="#1a1410" stroke-width="1.5"/>
  <polygon points="105,275 130,253 155,275" fill="#5a3a20"/>
  <polygon points="280,290 310,255 340,290" fill="#3a2820" stroke="#1a1410" stroke-width="1.5"/>
  <polygon points="285,285 310,258 335,285" fill="#5a3a20"/>
</g>

<!-- ground (muddy battlefield) -->
<path d="M 0 330 Q 100 315 200 325 Q 300 335 400 320 L 400 400 L 0 400 Z" fill="#1a0f0a" filter="url(#dropHun)"/>
<path d="M 0 350 Q 120 340 220 350 Q 320 360 400 345 L 400 400 L 0 400 Z" fill="#0a0505"/>

<!-- warband silhouettes (smaller boars in background) -->
<g filter="url(#dropHun)" opacity=".8">
  <g transform="translate(80, 310) scale(0.45)">
    <ellipse cx="0" cy="0" rx="25" ry="15" fill="#3a2020"/>
    <ellipse cx="-15" cy="-5" rx="15" ry="10" fill="#3a2020"/>
    <polygon points="-22,-15 -28,-25 -18,-18" fill="#1a1410"/>
    <polygon points="-8,-15 -14,-25 -4,-18" fill="#1a1410"/>
  </g>
  <g transform="translate(330, 315) scale(0.45)">
    <ellipse cx="0" cy="0" rx="25" ry="15" fill="#3a2020"/>
    <ellipse cx="-15" cy="-5" rx="15" ry="10" fill="#3a2020"/>
    <polygon points="-22,-15 -28,-25 -18,-18" fill="#1a1410"/>
    <polygon points="-8,-15 -14,-25 -4,-18" fill="#1a1410"/>
  </g>
</g>

<!-- CHAR: massive warthog with spiked iron collar -->
<g filter="url(#dropHunDeep)">
  <!-- hind legs -->
  <ellipse cx="180" cy="355" rx="22" ry="10" fill="#3a2020"/>
  <ellipse cx="225" cy="355" rx="22" ry="10" fill="#3a2020"/>
  <ellipse cx="180" cy="362" rx="15" ry="3" fill="#1a0f0a"/>
  <ellipse cx="225" cy="362" rx="15" ry="3" fill="#1a0f0a"/>
  <!-- hooves -->
  <path d="M 170 365 L 168 370 L 175 370 L 175 365" fill="#1a1410"/>
  <path d="M 220 365 L 218 370 L 225 370 L 225 365" fill="#1a1410"/>

  <!-- body (massive, barrel-chested) -->
  <ellipse cx="200" cy="285" rx="65" ry="55" fill="#3a2020"/>
  <!-- bristly back mane (paper-cut lines) -->
  <g stroke="#1a1410" stroke-width="1.5" fill="none">
    <line x1="160" y1="240" x2="155" y2="225"/>
    <line x1="170" y1="235" x2="167" y2="220"/>
    <line x1="180" y1="232" x2="178" y2="217"/>
    <line x1="200" y1="230" x2="200" y2="215"/>
    <line x1="220" y1="232" x2="222" y2="217"/>
    <line x1="230" y1="235" x2="233" y2="220"/>
    <line x1="240" y1="240" x2="245" y2="225"/>
  </g>

  <!-- IRON COLLAR (with spikes) -->
  <ellipse cx="200" cy="290" rx="50" ry="18" fill="#3a3530" stroke="#1a1410" stroke-width="1.5"/>
  <g fill="#1a1410">
    <polygon points="160,288 158,278 162,278"/>
    <polygon points="175,295 173,282 177,282"/>
    <polygon points="200,298 198,283 202,283"/>
    <polygon points="225,295 223,282 227,282"/>
    <polygon points="240,288 238,278 242,278"/>
  </g>
  <ellipse cx="200" cy="295" rx="20" ry="3" fill="#a53f0e" opacity=".5"/>

  <!-- head (large, boar) -->
  <ellipse cx="200" cy="210" rx="45" ry="35" fill="#3a2020"/>
  <!-- snout (flat) -->
  <ellipse cx="200" cy="225" rx="25" ry="18" fill="#5a3a30"/>
  <!-- nostrils -->
  <ellipse cx="192" cy="222" rx="3" ry="4" fill="#1a1410"/>
  <ellipse cx="208" cy="222" rx="3" ry="4" fill="#1a1410"/>

  <!-- EYES (small, red, fierce) -->
  <ellipse cx="183" cy="200" rx="4" ry="3" fill="#a53f0e"/>
  <ellipse cx="217" cy="200" rx="4" ry="3" fill="#a53f0e"/>
  <circle cx="183" cy="200" r="1.5" fill="#1a1410"/>
  <circle cx="217" cy="200" r="1.5" fill="#1a1410"/>

  <!-- TUSKS (signature) -->
  <path d="M 178 220 Q 165 235 158 248" stroke="#f5efe0" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M 222 220 Q 235 235 242 248" stroke="#f5efe0" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M 178 220 Q 165 235 158 248" stroke="#d4c5a0" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M 222 220 Q 235 235 242 248" stroke="#d4c5a0" stroke-width="2" fill="none" stroke-linecap="round"/>

  <!-- EARS (pointed, alert) -->
  <polygon points="170,180 158,155 178,170" fill="#3a2020" stroke="#1a1410" stroke-width="1.5"/>
  <polygon points="230,180 242,155 222,170" fill="#3a2020" stroke="#1a1410" stroke-width="1.5"/>
  <polygon points="170,178 165,165 175,170" fill="#5a3a30"/>
  <polygon points="230,178 235,165 225,170" fill="#5a3a30"/>

  <!-- BATTLE SCARS (lines on face) -->
  <path d="M 195 195 L 200 215" stroke="#a53f0e" stroke-width="1.5" opacity=".7"/>
  <path d="M 210 198 L 215 210" stroke="#a53f0e" stroke-width="1" opacity=".5"/>

  <!-- arms / front legs (with hooves) -->
  <ellipse cx="170" cy="320" rx="14" ry="20" fill="#3a2020"/>
  <ellipse cx="230" cy="320" rx="14" ry="20" fill="#3a2020"/>
  <ellipse cx="170" cy="340" rx="14" ry="5" fill="#1a1410"/>
  <ellipse cx="230" cy="340" rx="14" ry="5" fill="#1a1410"/>
  <path d="M 162 345 L 160 350 M 170 345 L 170 350 M 178 345 L 180 350" stroke="#1a1410" stroke-width="1"/>
  <path d="M 222 345 L 220 350 M 230 345 L 230 350 M 238 345 L 240 350" stroke="#1a1410" stroke-width="1"/>

  <!-- CLUB / WEAPON in right hand -->
  <g transform="translate(248, 320) rotate(25)">
    <rect x="-2" y="0" width="4" height="60" fill="#3a2820"/>
    <ellipse cx="0" cy="60" rx="8" ry="14" fill="#3a2820" stroke="#1a1410" stroke-width="1"/>
    <circle cx="-2" cy="60" r="1" fill="#d4a548"/>
    <circle cx="3" cy="65" r="1" fill="#d4a548"/>
    <circle cx="-1" cy="68" r="1" fill="#d4a548"/>
  </g>
</g>

<!-- BANNER -->
<g filter="url(#dropHun)" transform="translate(200, 385)">
  <path d="M -65 -8 L 65 -8 L 60 0 L 65 8 L -65 8 L -60 0 Z" fill="#1a1410" opacity=".85"/>
  <text x="0" y="3" text-anchor="middle" font-family="serif" font-size="10" fill="#d4a548" font-style="italic" font-weight="600" letter-spacing="1.5">HUNDREDS</text>
</g>
`,
keepers: `
<defs>
  <filter id="dropKeep" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="2" dy="3" stdDeviation="2" flood-color="#1a1410" flood-opacity=".45"/>
  </filter>
  <filter id="dropKeepDeep" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="3" dy="5" stdDeviation="3" flood-color="#1a1410" flood-opacity=".5"/>
  </filter>
  <linearGradient id="keepSky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#4a4a5a"/>
    <stop offset="60%" stop-color="#5a5a6a"/>
    <stop offset="100%" stop-color="#3a3a4a"/>
  </linearGradient>
  <radialGradient id="relicGlow">
    <stop offset="0%" stop-color="#d4a548" stop-opacity=".7"/>
    <stop offset="100%" stop-color="#d4a548" stop-opacity="0"/>
  </radialGradient>
  <pattern id="keepPaper" width="6" height="6" patternUnits="userSpaceOnUse">
    <rect width="6" height="6" fill="transparent"/>
    <circle cx="2" cy="2" r=".4" fill="#1a1410" opacity=".08"/>
  </pattern>
</defs>

<rect x="0" y="0" width="400" height="400" fill="url(#keepSky)"/>
<rect x="0" y="0" width="400" height="400" fill="url(#keepPaper)"/>

<!-- ambient glow from relic -->
<circle cx="200" cy="230" r="100" fill="url(#relicGlow)"/>

<!-- distant iron-grey trees -->
<g filter="url(#dropKeep)">
  <g transform="translate(60, 290)">
    <rect x="-2" y="-90" width="4" height="90" fill="#3a3530"/>
    <path d="M 0 -90 L -15 -120 L 0 -100 L 15 -120 Z" fill="#5a5550" stroke="#1a1410" stroke-width=".5"/>
  </g>
  <g transform="translate(340, 295)">
    <rect x="-2" y="-110" width="4" height="110" fill="#3a3530"/>
    <path d="M 0 -110 L -18 -140 L 0 -118 L 18 -140 Z" fill="#5a5550" stroke="#1a1410" stroke-width=".5"/>
  </g>
</g>

<!-- stone ruins (broken pillars) -->
<g filter="url(#dropKeep)">
  <g transform="translate(40, 320)">
    <rect x="-8" y="-50" width="16" height="50" fill="#7a7570" stroke="#1a1410" stroke-width="1.5"/>
    <rect x="-10" y="-55" width="20" height="8" fill="#8a857f" stroke="#1a1410" stroke-width="1.5"/>
    <line x1="-8" y1="-30" x2="8" y2="-30" stroke="#1a1410" stroke-width=".5"/>
  </g>
  <g transform="translate(360, 320)">
    <rect x="-6" y="-30" width="12" height="30" fill="#7a7570" stroke="#1a1410" stroke-width="1.5"/>
    <rect x="-8" y="-35" width="16" height="6" fill="#8a857f" stroke="#1a1410" stroke-width="1.5"/>
  </g>
  <!-- broken arch on left -->
  <g transform="translate(110, 340)">
    <path d="M 0 0 L 0 -40 Q 0 -55 15 -55 L 30 -55 Q 45 -55 45 -40 L 45 0" stroke="#7a7570" stroke-width="10" fill="none"/>
  </g>
</g>

<!-- ground (stone) -->
<path d="M 0 330 Q 100 320 200 330 Q 300 340 400 325 L 400 400 L 0 400 Z" fill="#3a3a40" filter="url(#dropKeep)"/>
<g stroke="#1a1410" stroke-width=".5" fill="none" opacity=".4">
  <line x1="0" y1="350" x2="400" y2="350"/>
  <line x1="0" y1="370" x2="400" y2="370"/>
  <line x1="0" y1="385" x2="400" y2="385"/>
</g>

<!-- CHAR: deer knight in plate armor with antlers holding glowing relic -->
<g filter="url(#dropKeepDeep)">
  <!-- hind legs (armored) -->
  <rect x="172" y="320" width="20" height="40" fill="#5a5550" stroke="#1a1410" stroke-width="1.5"/>
  <rect x="210" y="320" width="20" height="40" fill="#5a5550" stroke="#1a1410" stroke-width="1.5"/>
  <!-- leg armor details -->
  <line x1="172" y1="335" x2="192" y2="335" stroke="#1a1410" stroke-width=".5"/>
  <line x1="172" y1="350" x2="192" y2="350" stroke="#1a1410" stroke-width=".5"/>
  <line x1="210" y1="335" x2="230" y2="335" stroke="#1a1410" stroke-width=".5"/>
  <line x1="210" y1="350" x2="230" y2="350" stroke="#1a1410" stroke-width=".5"/>
  <!-- hooves -->
  <rect x="170" y="358" width="24" height="6" fill="#1a1410"/>
  <rect x="208" y="358" width="24" height="6" fill="#1a1410"/>

  <!-- CLOAK (flowing behind) -->
  <path d="M 145 220 Q 130 270 135 340 L 165 350 L 175 230 Z" fill="#3a2a3a" stroke="#1a1410" stroke-width="1.5"/>
  <path d="M 255 220 Q 270 270 265 340 L 235 350 L 225 230 Z" fill="#3a2a3a" stroke="#1a1410" stroke-width="1.5"/>
  <!-- cloak clasp -->
  <circle cx="200" cy="225" r="6" fill="#d4a548" stroke="#8a6a20" stroke-width="1"/>

  <!-- body (plate armor) -->
  <path d="M 160 220 Q 150 260 155 305 Q 165 325 200 330 Q 235 325 245 305 Q 250 260 240 220 Q 230 200 200 195 Q 170 200 160 220 Z" fill="#7a7570" stroke="#1a1410" stroke-width="2"/>
  <!-- armor plates (layered) -->
  <path d="M 165 240 Q 200 230 235 240 L 235 280 Q 200 270 165 280 Z" fill="#8a857f" stroke="#1a1410" stroke-width="1"/>
  <path d="M 170 290 Q 200 285 230 290 L 225 320 Q 200 315 175 320 Z" fill="#5a5550" stroke="#1a1410" stroke-width="1"/>
  <!-- center ridge -->
  <line x1="200" y1="230" x2="200" y2="320" stroke="#1a1410" stroke-width="1.5"/>
  <!-- armor rivets -->
  <circle cx="180" cy="255" r="1.5" fill="#d4a548"/>
  <circle cx="220" cy="255" r="1.5" fill="#d4a548"/>
  <circle cx="180" cy="295" r="1.5" fill="#d4a548"/>
  <circle cx="220" cy="295" r="1.5" fill="#d4a548"/>

  <!-- arms (armored) -->
  <path d="M 162 240 Q 142 250 130 290 L 145 298 Q 158 270 175 260 Z" fill="#5a5550" stroke="#1a1410" stroke-width="1"/>
  <path d="M 238 240 Q 258 250 270 290 L 255 298 Q 242 270 225 260 Z" fill="#5a5550" stroke="#1a1410" stroke-width="1"/>
  <!-- gauntlets -->
  <ellipse cx="135" cy="295" rx="8" ry="10" fill="#3a3530" stroke="#1a1410" stroke-width="1"/>
  <ellipse cx="265" cy="295" rx="8" ry="10" fill="#3a3530" stroke="#1a1410" stroke-width="1"/>

  <!-- HEAD (deer) -->
  <ellipse cx="200" cy="195" rx="32" ry="38" fill="#d4c5a0"/>
  <!-- snout -->
  <ellipse cx="200" cy="218" rx="14" ry="10" fill="#e8d8b8"/>
  <!-- black nose -->
  <ellipse cx="200" cy="215" rx="4" ry="3" fill="#1a1410"/>

  <!-- EYES (noble, dark) -->
  <ellipse cx="185" cy="190" rx="3" ry="2" fill="#1a1410"/>
  <ellipse cx="215" cy="190" rx="3" ry="2" fill="#1a1410"/>
  <circle cx="186" cy="189" r=".8" fill="#f5efe0"/>
  <circle cx="216" cy="189" r=".8" fill="#f5efe0"/>

  <!-- MOUTH -->
  <path d="M 200 222 L 200 226 M 200 226 Q 196 230 193 227" stroke="#1a1410" stroke-width="1" fill="none"/>

  <!-- HELMET (great helm with antler slots) -->
  <g transform="translate(200, 175)">
    <path d="M -28 10 L -28 -5 Q -28 -25 0 -25 Q 28 -25 28 -5 L 28 10 L -28 10 Z" fill="#3a3530" stroke="#1a1410" stroke-width="1.5"/>
    <!-- visor slit -->
    <rect x="-18" y="-3" width="36" height="3" fill="#1a1410"/>
    <!-- breathing holes -->
    <circle cx="-12" cy="5" r=".8" fill="#1a1410"/>
    <circle cx="-6" cy="5" r=".8" fill="#1a1410"/>
    <circle cx="0" cy="5" r=".8" fill="#1a1410"/>
    <circle cx="6" cy="5" r=".8" fill="#1a1410"/>
    <circle cx="12" cy="5" r=".8" fill="#1a1410"/>
    <!-- helmet plume -->
    <path d="M 0 -25 Q 5 -45 0 -55 Q -5 -45 0 -25 Z" fill="#a53f0e"/>
  </g>

  <!-- ANTLERS (the signature, branching from helmet) -->
  <g stroke="#3a2820" stroke-width="3" fill="none" stroke-linecap="round">
    <!-- left antler -->
    <path d="M 175 165 Q 165 150 158 130"/>
    <path d="M 165 150 L 155 145"/>
    <path d="M 162 142 L 168 130"/>
    <path d="M 160 138 L 152 135"/>
    <path d="M 165 145 L 155 138"/>
    <!-- right antler -->
    <path d="M 225 165 Q 235 150 242 130"/>
    <path d="M 235 150 L 245 145"/>
    <path d="M 238 142 L 232 130"/>
    <path d="M 240 138 L 248 135"/>
    <path d="M 235 145 L 245 138"/>
  </g>
</g>

<!-- GLOWING RELIC held in left hand (extended forward) -->
<g filter="url(#dropKeep)">
  <g transform="translate(135, 295)">
    <!-- hand/staff base -->
    <rect x="-1" y="0" width="2" height="20" fill="#5a5550"/>
    <!-- relic gem/totem (glowing) -->
    <circle cx="0" cy="-10" r="14" fill="#d4a548" stroke="#8a6a20" stroke-width="1.5"/>
    <circle cx="0" cy="-10" r="10" fill="#f5d090"/>
    <circle cx="0" cy="-10" r="6" fill="#f5efe0"/>
    <!-- relic shape (paper-cut angular) -->
    <polygon points="0,-18 -4,-12 0,-6 4,-12" fill="#d4a548"/>
    <!-- radiance lines -->
    <g stroke="#f5d090" stroke-width="1" opacity=".7">
      <line x1="0" y1="-26" x2="0" y2="-30"/>
      <line x1="14" y1="-10" x2="18" y2="-10"/>
      <line x1="-14" y1="-10" x2="-18" y2="-10"/>
      <line x1="10" y1="-20" x2="14" y2="-24"/>
      <line x1="-10" y1="-20" x2="-14" y2="-24"/>
      <line x1="10" y1="0" x2="14" y2="4"/>
      <line x1="-10" y1="0" x2="-14" y2="4"/>
    </g>
  </g>
</g>

<!-- BANNER -->
<g filter="url(#dropKeep)" transform="translate(200, 385)">
  <path d="M -60 -8 L 60 -8 L 55 0 L 60 8 L -60 8 L -55 0 Z" fill="#1a1410" opacity=".85"/>
  <text x="0" y="3" text-anchor="middle" font-family="serif" font-size="10" fill="#d4a548" font-style="italic" font-weight="600" letter-spacing="1.5">KEEPERS</text>
</g>
`,
};

if (typeof window !== "undefined") window.FACTION_ART_NEW = FACTION_ART_NEW;
