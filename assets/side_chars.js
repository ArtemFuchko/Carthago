// Другорядні персонажі глави Канцлера: Шеф, Муза, Камрад, Флеш.
const SIDE = (() => {
  function bust(bg, body, f, scale = 1.22) {
    const id = AV.uid();
    return `<svg viewBox="0 0 400 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <defs><pattern id="ht${id}" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r=".8" fill="#000" opacity=".18"/></pattern>
      <radialGradient id="vg${id}" cx=".5" cy=".42" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
      ${bg}<g transform="translate(200 170) scale(${scale}) translate(-200 -170)">${f}</g>${body}
      <rect width="400" height="480" fill="url(#ht${id})"/><rect width="400" height="480" fill="url(#vg${id})"/></svg>`;
  }
  const G = '#e3a33b';

  // ШЕФ: завжди в тіні, видно тільки силует, відблиск окулярів і перстень
  function shef() {
    const bg = `<rect width="400" height="480" fill="#120d07"/>
      <rect x="60" y="30" width="280" height="300" fill="#e3a33b" opacity=".16"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="60" y="${44 + i * 48}" width="280" height="6" fill="#120d07"/>`).join('')}
      <rect x="196" y="30" width="8" height="300" fill="#120d07"/>`;
    const f = `<path d="M146 168 C146 100 172 76 200 76 C228 76 254 100 254 168 C254 214 236 254 200 258 C164 254 146 214 146 168 Z" fill="#0a0806"/>
      <ellipse cx="146" cy="176" rx="10" ry="18" fill="#0a0806"/><ellipse cx="254" cy="176" rx="10" ry="18" fill="#0a0806"/>
      <path d="M146 168 C146 100 172 76 200 76 C228 76 254 100 254 168" stroke="${G}" stroke-width="3" fill="none" opacity=".7"/>
      <path d="M166 172 L194 172 M206 172 L234 172" stroke="${G}" stroke-width="3" opacity=".85"/><rect x="164" y="166" width="32" height="18" rx="3" fill="none" stroke="#5a4520" stroke-width="2"/><rect x="204" y="166" width="32" height="18" rx="3" fill="none" stroke="#5a4520" stroke-width="2"/>
      <path d="M176 236 L172 300 L228 300 L224 236 Z" fill="#0a0806"/>`;
    const body = `<path d="M10 480 C20 350 100 304 200 300 C300 304 380 350 390 480 Z" fill="#0d0a07"/>
      <path d="M10 480 C20 350 100 304 200 300 C300 304 380 350 390 480" stroke="${G}" stroke-width="2" fill="none" opacity=".45"/>
      <path d="M180 306 L200 350 L220 306 Z" fill="#2a2116"/>
      <g transform="translate(286 420)"><path d="M-20 30 C-24 10 -16 -6 0 -8 C16 -6 24 10 20 30 Z" fill="#0d0a07"/><circle cx="-2" cy="-4" r="7" fill="none" stroke="${G}" stroke-width="3.5"/><circle cx="-2" cy="-11" r="3.5" fill="#f3d27a"/></g>
      <text x="200" y="460" text-anchor="middle" font-family="JB" font-size="11" fill="${G}" opacity=".7" letter-spacing="3">ОБЛИЧЧЯ НЕ ВСТАНОВЛЕНО</text>`;
    return bust(bg, body, f);
  }

  // МУЗА: дружина, гламур, телефон із соцмережею
  function muza() {
    const P = '#d9668a';
    const bg = `<rect width="400" height="480" fill="#1e0f16"/>
      ${Array.from({ length: 14 }, (_, i) => `<circle cx="${(i * 73) % 400}" cy="${40 + (i * 131) % 380}" r="${10 + (i % 4) * 8}" fill="#f4b8c8" opacity="${.05 + (i % 3) * .03}"/>`).join('')}`;
    const hairBack = `<path d="M140 170 C126 90 168 60 204 62 C244 64 274 96 262 176 C268 230 276 300 296 330 L104 330 C122 296 132 236 140 170 Z" fill="#d8b56a"/>
      <path d="M150 140 C160 100 190 84 222 88 C246 94 258 116 256 150 C246 122 222 108 200 110 C178 112 160 124 150 140 Z" fill="#e8c87c"/>`;
    const hairFront = `<path d="M146 150 C150 104 178 78 210 80 C240 82 258 108 254 150 C246 116 228 100 206 100 C188 100 170 110 160 126 C152 140 150 160 152 200 C146 186 144 166 146 150 Z" fill="#e8c87c"/>
      <path d="M254 150 C262 200 258 250 270 300 L250 300 C246 260 252 210 246 160 Z" fill="#d8b56a"/>
      <path d="M180 92 C200 84 226 88 242 104" stroke="#f6dc9c" stroke-width="2" fill="none"/>
      <circle cx="152" cy="208" r="5" fill="#f3e9d2"/><circle cx="152" cy="220" r="7" fill="#f3e9d2" opacity=".9"/>`;
    const mouth = `<path d="M188 228 Q200 222 212 228 Q200 238 188 228 Z" fill="#b8364f"/><path d="M188 228 Q200 231 212 228" stroke="#7c1f33" stroke-width="1.2" fill="none"/>`;
    const over = `<path d="M166 172 L162 166 M172 169 L169 162 M228 169 L231 162 M234 172 L238 166" stroke="#1a1412" stroke-width="1.8"/>
      <ellipse cx="180" cy="166" rx="13" ry="5" fill="#b06a8a" opacity=".35"/><ellipse cx="220" cy="166" rx="13" ry="5" fill="#b06a8a" opacity=".35"/>`;
    const f = hairBack + AV.face({ rim: P, jaw: -10, eyes: 'half', browW: 3, browL: -2, browR: -3, tiltR: -2, browC: '#7a5a3a', iris: '#4f6f64', mouth, over, hair: hairFront, skin: ['#ecc8b0', '#cc9f86', '#93705e'],
      nose: 'M201 182 C200 192 197 200 196 205 Q200 208 205 205' });
    const body = `<path d="M40 480 C52 370 120 330 200 326 C280 330 348 370 360 480 Z" fill="#2a1a20"/>
      <path d="M40 480 C40 396 70 350 120 330 C150 350 150 420 140 480 Z M360 480 C360 396 330 350 280 330 C250 350 250 420 260 480 Z" fill="#d9cbbb"/>
      ${Array.from({ length: 30 }, (_, i) => `<path d="M${60 + (i * 37) % 300} ${340 + (i * 53) % 140} q6 -8 12 0" stroke="#efe4d6" stroke-width="2" fill="none" opacity=".7"/>`).join('')}
      <path d="M168 326 Q200 360 232 326" stroke="#f3e9d2" stroke-width="3" fill="none"/>
      <g transform="translate(250 360) rotate(-8)"><rect width="74" height="120" rx="10" fill="#111"/><rect x="5" y="10" width="64" height="104" rx="4" fill="#f5efe6"/>
        <rect x="9" y="16" width="27" height="27" fill="#e3a33b"/><rect x="38" y="16" width="27" height="27" fill="#d9668a"/><rect x="9" y="45" width="27" height="27" fill="#4c8ddb"/><rect x="38" y="45" width="27" height="27" fill="#c9c1b2"/>
        <circle cx="37" cy="96" r="8" fill="none" stroke="#d63b30" stroke-width="2"/><path d="M33 96 L41 96" stroke="#d63b30" stroke-width="2"/></g>
      <path d="M244 420 Q236 400 250 392 L262 400 Q266 424 252 432 Z" fill="#e2bba3"/>`;
    return bust(bg, body, f);
  }

  // КАМРАД: кур'єр, бомбер, шапка, сумка через плече
  function kamrad() {
    const C = '#8fa35a';
    const bg = `<rect width="400" height="480" fill="#12140c"/>
      <rect x="0" y="300" width="400" height="180" fill="#1b1e13"/>
      <circle cx="320" cy="90" r="80" fill="#e8d27a" opacity=".12"/><circle cx="320" cy="90" r="30" fill="#e8d27a" opacity=".2"/>
      <rect x="40" y="60" width="90" height="40" fill="#2a2e1c"/><text x="85" y="86" text-anchor="middle" font-family="OS" font-weight="700" font-size="18" fill="${C}" opacity=".7">ОБМІН</text>`;
    const hair = `<path d="M144 150 C140 92 170 66 202 66 C236 66 262 92 256 150 C232 140 168 140 144 150 Z" fill="#3c4a2a"/>
      <path d="M144 150 C168 140 232 140 256 150 L256 136 C232 126 168 126 144 136 Z" fill="#2c3820"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<line x1="${156 + i * 12}" y1="80" x2="${152 + i * 13}" y2="140" stroke="#2c3820" stroke-width="2"/>`).join('')}`;
    const beard = `<rect x="150" y="196" width="100" height="64" fill="url(#stK2)" opacity=".7"/>`;
    const mouth = `<defs><pattern id="stK2" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".7" fill="#3b2d24"/></pattern></defs>
      <path d="M188 230 Q200 233 212 229" stroke="#5a3428" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    const f = AV.face({ rim: C, jaw: 4, eyes: 'open', look: 3, browL: 1, browR: 0, hair, beard, mouth, skin: ['#d6ae94', '#ad8269', '#755645'] });
    const body = `<path d="M24 480 C34 356 104 314 200 308 C296 314 366 356 376 480 Z" fill="#2f3824"/>
      <path d="M150 300 Q200 324 250 300 L254 322 Q200 344 146 322 Z" fill="#1b2014"/>
      ${[0, 1, 2].map(i => `<path d="M150 ${304 + i * 6} Q200 ${328 + i * 6} 250 ${304 + i * 6}" stroke="#262d1a" stroke-width="1.5" fill="none"/>`).join('')}
      <path d="M200 334 L200 480" stroke="#1b2014" stroke-width="3"/>
      <path d="M90 360 L300 480 L330 480 L104 340 Z" fill="#141610"/>
      <rect x="264" y="404" width="96" height="70" rx="6" fill="#1d1f17"/><rect x="270" y="412" width="84" height="14" fill="#2a2d22"/><rect x="306" y="430" width="12" height="8" fill="${C}"/>
      <path d="M120 360 L130 350 L144 380 L134 386 Z" fill="${C}" opacity=".8"/>`;
    return bust(bg, body, f);
  }

  // ФЛЕШ: швидкий, худі, навушники на шиї, телефон, перевіряє точки
  function flesh() {
    const F = '#4fd1c5';
    const bg = `<rect width="400" height="480" fill="#071618"/>
      ${Array.from({ length: 9 }, (_, i) => `<path d="M${-20 + i * 50} 480 L${120 + i * 50} 0" stroke="${F}" stroke-width="${1 + (i % 3)}" opacity=".12"/>`).join('')}
      <g font-family="JB" font-size="10" fill="${F}" opacity=".6"><text x="20" y="40">ТОЧКА 07 · НАША ✓</text><text x="20" y="56">ТОЧКА 12 · НЕ НАША ✗</text><text x="20" y="72">ТОЧКА 15 · ?</text></g>`;
    const hair = `<path d="M146 150 C138 90 166 60 202 60 C240 60 264 92 254 150 C250 120 236 100 210 96 C230 92 214 86 196 92 C206 84 186 80 176 92 C170 86 156 96 154 106 C148 120 146 134 146 150 Z" fill="#141d22"/>
      <path d="M170 78 L160 64 L184 74 L188 58 L202 72 L214 56 L218 74 L240 66 L234 84" fill="#141d22"/>`;
    const mouth = `<path d="M186 227 Q198 232 214 224" stroke="#5a3428" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
    const f = AV.face({ rim: F, jaw: -6, eyes: 'open', look: -3, browL: -3, browR: -1, browW: 4, hair, mouth, skin: ['#dcb9a0', '#b48e76', '#7b5d4d'], iris: '#2f4a52' });
    const body = `<path d="M40 480 C50 364 116 324 200 318 C284 324 350 364 360 480 Z" fill="#203236"/>
      <path d="M126 318 C120 280 150 262 200 262 C250 262 280 280 274 318 C250 330 150 330 126 318 Z" fill="#2a4046"/>
      <path d="M170 326 L176 400 M230 326 L224 400" stroke="#9fb9bd" stroke-width="3"/>
      <path d="M150 300 C150 330 250 330 250 300" stroke="#0b0f11" stroke-width="12" fill="none"/>
      <ellipse cx="146" cy="300" rx="14" ry="20" fill="#0b0f11"/><ellipse cx="254" cy="300" rx="14" ry="20" fill="#0b0f11"/><ellipse cx="254" cy="300" rx="6" ry="9" fill="${F}" opacity=".7"/>
      <rect x="150" y="400" width="100" height="60" rx="4" fill="#18262a"/>
      <g transform="translate(96 372) rotate(10)"><rect width="56" height="96" rx="8" fill="#0b0f11"/><rect x="4" y="8" width="48" height="80" rx="3" fill="${F}" opacity=".85"/>
        <path d="M12 30 L20 38 L36 20" stroke="#071618" stroke-width="4" fill="none"/><path d="M12 60 L36 60 M12 70 L30 70" stroke="#071618" stroke-width="3"/></g>`;
    return bust(bg, body, f);
  }
  return { shef, muza, kamrad, flesh };
})();
