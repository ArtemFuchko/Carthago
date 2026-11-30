// Нові версії локацій: авто (сц. 2), седан біля обмінника (сц. 4), апартаменти (сц. 6), обшук (сц. 9).
(() => {
  const G = '#e3a33b';
  const wrap = (inner, defs = '') => { const id = AV.uid(); return `<svg viewBox="0 0 390 360" xmlns="http://www.w3.org/2000/svg">
    <defs>${defs}<pattern id="h${id}" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".6" fill="#000" opacity=".18"/></pattern>
    <radialGradient id="v${id}" cx=".5" cy=".45" r=".8"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
    ${inner}<rect width="390" height="360" fill="url(#h${id})"/><rect width="390" height="360" fill="url(#v${id})"/></svg>`; };
  const rnd = (i, m) => ((i * 9301 + 49297) % 233280) / 233280 * m;

  // ---------- СЦЕНА 2: Канцлер на задньому сидінні ----------
  LOC.car = () => wrap(`
    <rect width="390" height="360" fill="#0c0e14"/>
    <!-- бокове вікно з нічним містом -->
    <path d="M150 40 Q156 26 176 26 L360 30 Q380 32 382 52 L382 236 L150 236 Z" fill="url(#night)"/>
    <g clip-path="url(#win)">
      ${Array.from({ length: 12 }, (_, i) => `<rect x="${150 + i * 22}" y="${110 + rnd(i + 3, 60)}" width="${16 + rnd(i, 14)}" height="200" fill="#0a1222"/>`).join('')}
      ${Array.from({ length: 60 }, (_, i) => `<rect x="${152 + rnd(i * 7, 228)}" y="${120 + rnd(i * 13, 110)}" width="2" height="2" fill="#f3c46a" opacity="${.3 + rnd(i, .6)}"/>`).join('')}
      <g filter="url(#blur)">${Array.from({ length: 16 }, (_, i) => `<circle cx="${160 + rnd(i * 5 + 1, 220)}" cy="${60 + rnd(i * 11 + 2, 150)}" r="${6 + rnd(i * 3, 14)}" fill="${['#f3c46a', '#e85d4a', '#7fb2ff', '#ffd9a0'][i % 4]}" opacity=".45"/>`).join('')}</g>
      ${Array.from({ length: 7 }, (_, i) => `<rect x="${140 + i * 40}" y="${200 + rnd(i, 30)}" width="${70 + rnd(i * 2, 60)}" height="2" fill="${i % 2 ? '#e85d4a' : '#f3c46a'}" opacity=".7"/>`).join('')}
      <path d="M150 26 L382 26 L382 70 Q260 60 150 90 Z" fill="#fff" opacity=".05"/>
    </g>
    <path d="M150 40 Q156 26 176 26 L360 30 Q380 32 382 52 L382 236 L150 236 Z" fill="none" stroke="#1a1d24" stroke-width="8"/>
    <rect x="262" y="26" width="10" height="210" fill="#15171d"/>
    <!-- оббивка дверей -->
    <path d="M140 236 L390 236 L390 360 L140 360 Z" fill="#1d1712"/>
    <path d="M140 250 L390 250" stroke="#5a3d22" stroke-width="10"/><path d="M140 256 L390 256" stroke="${G}" stroke-width="1.6" opacity=".9"/>
    <path d="M140 262 L390 262 L390 360 L140 360 Z" fill="#e6dccb"/>
    ${Array.from({ length: 7 }, (_, i) => `<path d="M${150 + i * 36} 262 L${150 + i * 36} 360" stroke="#cfc3ae" stroke-width="1.5"/>`).join('')}
    ${Array.from({ length: 3 }, (_, i) => `<path d="M140 ${290 + i * 26} L390 ${290 + i * 26}" stroke="#cfc3ae" stroke-width="1.5"/>`).join('')}
    <!-- спинка сидіння й підголівник -->
    <path d="M0 120 Q0 100 20 100 L120 100 Q140 100 140 120 L150 360 L0 360 Z" fill="#e9e0cf"/>
    ${[30, 60, 90, 120].map(x => `<path d="M${x} 110 L${x + 4} 360" stroke="#d5c8b1" stroke-width="2"/>`).join('')}
    <rect x="28" y="40" width="90" height="70" rx="22" fill="#efe6d6"/><rect x="40" y="52" width="66" height="46" rx="14" fill="none" stroke="#d5c8b1" stroke-width="2"/>
    <!-- Канцлер -->
    <path d="M40 360 L52 254 Q70 212 132 206 Q178 208 196 238 L210 360 Z" fill="#1b2335"/>
    <path d="M150 210 Q182 214 196 238 L210 360 L176 360 Q180 290 168 240 Z" fill="#2a3550"/>
    <path d="M164 204 L178 206 L188 236 L172 240 Z" fill="#ece6da"/><path d="M180 214 L186 216 L190 262 L183 268 Z" fill="#6e1a24"/>
    <path d="M96 234 Q84 290 110 326 L230 318 L232 296 L130 300 Q118 270 124 236 Z" fill="#232c42"/>
    <rect x="222" y="296" width="12" height="22" fill="#ece6da"/><rect x="230" y="298" width="7" height="18" rx="2" fill="${G}"/>
    <path d="M236 296 Q258 292 266 302 Q268 316 250 320 L236 320 Z" fill="#c99f86"/>
    <g transform="translate(150 140) scale(.6) translate(-210 -160)">${FULL.kProfile()}</g>
    <!-- підлокітник із телефоном -->
    <path d="M196 322 L390 314 L390 360 L196 360 Z" fill="#3a2a1c"/><path d="M196 322 L390 314" stroke="#5a3d22" stroke-width="4"/>
    <g transform="translate(296 326) rotate(-12)"><rect width="56" height="28" rx="4" fill="#111"/><rect x="3" y="3" width="50" height="22" rx="2" fill="${G}"/><text x="28" y="13" text-anchor="middle" font-family="JB" font-size="6.5" font-weight="700" fill="#111">ШЕФ</text><text x="28" y="21" text-anchor="middle" font-family="JB" font-size="5" fill="#111">вхідний дзвінок</text></g>
    <ellipse cx="324" cy="336" rx="60" ry="22" fill="${G}" opacity=".14"/>
    <g transform="translate(14 300) rotate(-10)"><rect width="84" height="56" fill="#c9a25a"/><rect x="4" y="-6" width="84" height="56" fill="#b48a42"/><rect x="18" y="8" width="54" height="14" fill="#e9e2d2"/><text x="45" y="18" text-anchor="middle" font-family="OS" font-weight="700" font-size="8" fill="#15161a">КІБЕР · IT</text></g>`,
    `<linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1a33"/><stop offset="1" stop-color="#1c2240"/></linearGradient>
     <clipPath id="win"><path d="M150 40 Q156 26 176 26 L360 30 Q380 32 382 52 L382 236 L150 236 Z"/></clipPath>
     <filter id="blur"><feGaussianBlur stdDeviation="4"/></filter>`);

  // ---------- СЦЕНА 4: сучасний бізнес-седан без значків ----------
  const sedan = () => `
    <g>
      <ellipse cx="196" cy="320" rx="190" ry="10" fill="#000" opacity=".6"/>
      <!-- кузов -->
      <path d="M14 300 L12 276 Q14 262 34 256 L76 250 Q104 218 150 208 L238 206 Q268 208 294 232 L330 248 Q368 252 382 266 L386 296 Q384 306 372 308 L14 308 Z" fill="url(#paint)"/>
      <path d="M14 300 L12 276 Q14 262 34 256 L76 250 L382 266 L386 296 Q384 306 372 308 L14 308 Z" fill="#0a0b0e" opacity=".35"/>
      <!-- лінія кузова й відблиски -->
      <path d="M30 266 Q200 258 378 270" stroke="#9aa3b2" stroke-width="1.6" fill="none" opacity=".7"/>
      <path d="M40 260 Q200 250 370 262" stroke="#fff" stroke-width="1" fill="none" opacity=".35"/>
      <path d="M90 226 Q150 206 238 208" stroke="#fff" stroke-width="1.2" fill="none" opacity=".35"/>
      <!-- вікна -->
      <path d="M90 248 Q114 222 152 214 L196 213 L196 248 Z" fill="url(#glass)"/>
      <path d="M202 213 L238 213 Q262 216 284 238 L288 248 L202 248 Z" fill="url(#glass)"/>
      <path d="M86 250 Q112 218 152 210 L238 209 Q266 212 290 240 L292 250" stroke="#c9ced6" stroke-width="2" fill="none"/>
      <rect x="196" y="212" width="6" height="38" fill="#0b0c10"/>
      <!-- сумка видно крізь заднє скло, підсвічена салоном -->
      <path d="M120 248 L184 248 L184 230 Q152 226 124 236 Z" fill="${G}" opacity=".18"/>
      <g transform="translate(138 232)"><rect width="34" height="16" rx="2" fill="#3a2a18"/><path d="M9 0 Q17 -8 25 0" stroke="#3a2a18" stroke-width="2.5" fill="none"/><rect x="14" y="5" width="6" height="4" fill="${G}"/></g>
      <!-- двері, ручки -->
      <path d="M196 250 L196 302 M88 252 Q86 280 92 302 M292 252 Q298 278 300 300" stroke="#0a0b0e" stroke-width="1.6" fill="none"/>
      <rect x="150" y="262" width="24" height="3" rx="1.5" fill="#c9ced6"/><rect x="244" y="262" width="24" height="3" rx="1.5" fill="#c9ced6"/>
      <path d="M296 246 L312 244 L316 252 L300 254 Z" fill="#14161b"/>
      <!-- фари -->
      <path d="M352 262 L384 268 L384 274 L356 270 Z" fill="#eaf2ff"/><path d="M356 264 L382 268" stroke="#9fd0ff" stroke-width="1.4"/>
      <path d="M384 278 L388 296 L378 298 L374 280 Z" fill="#14161b"/>${[0, 1, 2, 3].map(i => `<line x1="${376 + i * 2.5}" y1="281" x2="${378 + i * 2.5}" y2="296" stroke="#3a3f48" stroke-width="1"/>`).join('')}
      <path d="M12 270 L44 262 L44 268 L12 276 Z" fill="#e8322a"/><path d="M12 272 L44 264" stroke="#ff8a7a" stroke-width="1"/>
      <!-- колеса -->
      ${[86, 318].map(x => `<path d="M${x - 40} 308 Q${x - 38} 262 ${x} 262 Q${x + 38} 262 ${x + 40} 308 Z" fill="#06070a"/>
        <circle cx="${x}" cy="300" r="31" fill="#0d0e11"/><circle cx="${x}" cy="300" r="24" fill="#2a2e35"/>
        ${Array.from({ length: 10 }, (_, k) => `<path d="M${x} 300 L${x + 22 * Math.cos(k * Math.PI / 5)} ${300 + 22 * Math.sin(k * Math.PI / 5)}" stroke="#8d949e" stroke-width="3"/>`).join('')}
        <circle cx="${x}" cy="300" r="22" fill="none" stroke="#b9c0ca" stroke-width="1.5"/><circle cx="${x}" cy="300" r="6" fill="#14161b"/>
        <path d="M${x - 14} 290 A18 18 0 0 1 ${x + 8} 283" stroke="#c4232a" stroke-width="4" fill="none"/>`).join('')}
    </g>`;
  const sedanDefs = `<linearGradient id="paint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a414d"/><stop offset=".35" stop-color="#14171d"/><stop offset="1" stop-color="#07080b"/></linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#28313f"/><stop offset=".6" stop-color="#0b0e14"/><stop offset="1" stop-color="#1a2230"/></linearGradient>`;

  LOC.exchange = () => wrap(`<rect width="390" height="360" fill="#0a0c10"/>
      <path d="M260 0 L330 0 L390 300 L190 300 Z" fill="#fff3c0" opacity=".06"/>
      <rect x="14" y="30" width="186" height="190" fill="#16191f"/>
      <rect x="24" y="40" width="166" height="36" fill="#0f2a1c"/><text x="107" y="65" text-anchor="middle" font-family="OS" font-weight="700" font-size="20" fill="#3fbf7f" letter-spacing="2">ОБМІН 24</text>
      <rect x="32" y="86" width="150" height="80" fill="#06080b"/>
      ${[['USD', '41.20', '41.55'], ['EUR', '44.10', '44.60'], ['PLN', '10.20', '10.45']].map(([c, a, b], i) => `<text x="42" y="${108 + i * 22}" font-family="JB" font-size="12" fill="#e85d4a">${c}</text><text x="88" y="${108 + i * 22}" font-family="JB" font-size="12" fill="#f3c46a">${a}</text><text x="134" y="${108 + i * 22}" font-family="JB" font-size="12" fill="#f3c46a">${b}</text>`).join('')}
      <rect x="54" y="174" width="106" height="46" fill="#2a2f38"/><rect x="86" y="186" width="42" height="22" fill="#e8d27a" opacity=".55"/>
      <rect x="0" y="220" width="390" height="140" fill="#111317"/>
      <path d="M0 316 L390 316 L390 360 L0 360 Z" fill="#0c0d10"/>
      ${Array.from({ length: 6 }, (_, i) => `<rect x="${i * 70}" y="${334 + (i % 2) * 8}" width="40" height="2" fill="#3fbf7f" opacity=".2"/>`).join('')}
      <rect x="334" y="0" width="6" height="240" fill="#22262d"/><path d="M300 22 L360 22 L350 32 L310 32 Z" fill="#22262d"/><ellipse cx="330" cy="36" rx="16" ry="5" fill="#fff3c0" opacity=".9"/>
      <g transform="translate(10 22) scale(.94)">${sedan()}</g>
      <path d="M20 340 Q200 330 380 340" stroke="#3a414d" stroke-width="2" opacity=".4"/>`, sedanDefs);

  // ---------- СЦЕНИ 6 і 9: апартаменти на Срібному Перевалі ----------
  function chalet(search) {
    return wrap(`
      <rect width="390" height="360" fill="#2a1a10"/>
      <!-- стеля з балками -->
      <path d="M0 0 L390 0 L390 30 L0 30 Z" fill="#3a2414"/>${[20, 120, 220, 320].map(x => `<rect x="${x}" y="0" width="22" height="34" fill="#4e321c"/>`).join('')}
      <!-- панорамне вікно -->
      <rect x="20" y="40" width="300" height="190" fill="url(#sky)"/>
      <g clip-path="url(#pw)">
        <path d="M20 170 L70 110 L100 130 L150 70 L200 120 L230 100 L280 140 L320 110 L320 230 L20 230 Z" fill="#3b4f6e"/>
        <path d="M20 190 L80 130 L120 160 L170 100 L240 160 L290 130 L320 150 L320 230 L20 230 Z" fill="#dfe9f2"/>
        <path d="M80 130 L100 150 L86 160 L72 146 Z M170 100 L196 126 L178 136 L162 116 Z" fill="#b6c6d8"/>
        <path d="M60 230 L250 116" stroke="#14202e" stroke-width="1.2"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${60 + i * 38}" cy="${230 - i * 22.8}" r="2" fill="#ffd27a"/>`).join('')}
        ${Array.from({ length: 20 }, (_, i) => `<path d="M${20 + i * 16} 232 l7 -${20 + rnd(i, 14)} l7 ${20 + rnd(i, 14)} Z" fill="#0f1d2b"/>`).join('')}
        ${Array.from({ length: 70 }, (_, i) => `<circle cx="${20 + rnd(i * 7 + 3, 300)}" cy="${40 + rnd(i * 11 + 5, 190)}" r="${.8 + rnd(i, 1.6)}" fill="#fff" opacity=".85"/>`).join('')}
        ${search ? `<rect x="20" y="40" width="300" height="190" fill="#2b5cff" opacity=".18"/><rect x="20" y="40" width="150" height="190" fill="#ff2b2b" opacity=".12"/>` : ''}
      </g>
      ${[20, 120, 220, 320].map(x => `<rect x="${x - 4}" y="38" width="8" height="194" fill="#3a2414"/>`).join('')}<rect x="16" y="36" width="308" height="8" fill="#3a2414"/><rect x="16" y="228" width="308" height="8" fill="#3a2414"/>
      <text x="300" y="58" text-anchor="end" font-family="JB" font-size="7" fill="#dfe9f2" opacity=".7">СРІБНИЙ ПЕРЕВАЛ</text>
      <!-- камін -->
      <rect x="328" y="40" width="62" height="196" fill="#5a5048"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${328 + (i % 2) * 14}" y="${44 + i * 16}" width="30" height="14" fill="#6a5f55" stroke="#4a423b"/>`).join('')}
      <rect x="334" y="150" width="50" height="58" fill="#0a0806"/>
      ${search ? '' : `<path d="M342 208 Q346 168 358 180 Q362 156 374 208 Z" fill="#f08a2a"/><path d="M350 208 Q354 186 360 192 Q364 180 368 208 Z" fill="#ffd27a"/><ellipse cx="358" cy="240" rx="80" ry="40" fill="#f08a2a" opacity=".14"/>`}
      <!-- підлога, килим -->
      <path d="M0 236 L390 236 L390 360 L0 360 Z" fill="#4a2e18"/>${Array.from({ length: 7 }, (_, i) => `<path d="M0 ${244 + i * 18} L390 ${244 + i * 18}" stroke="#3c2412" stroke-width="2"/>`).join('')}
      <ellipse cx="190" cy="318" rx="150" ry="34" fill="#e8e0d0" opacity="${search ? .5 : .9}"/>
      <!-- диван -->
      <path d="M30 300 L30 256 Q30 244 46 244 L254 244 Q270 244 270 256 L270 300 Z" fill="#6b3f22"/>
      <path d="M22 304 L22 270 Q22 262 32 262 L44 262 L44 304 Z M256 304 L256 270 Q256 262 266 262 L278 262 L278 304 Z" fill="#5a331b"/>
      <path d="M44 270 L256 270 L256 300 L44 300 Z" fill="#7a4a28"/><path d="M150 270 L150 300" stroke="#5a331b" stroke-width="2"/>
      <path d="M40 248 L260 248" stroke="#8d5a32" stroke-width="2"/>
      <!-- столик із договором і ключами -->
      <rect x="110" y="312" width="150" height="10" fill="#2a1a10"/><rect x="118" y="322" width="6" height="20" fill="#2a1a10"/><rect x="246" y="322" width="6" height="20" fill="#2a1a10"/>
      ${search ? `
        ${[0, 1, 2, 3, 4].map(i => `<rect x="${60 + i * 60}" y="${330 + (i % 2) * 10}" width="34" height="24" fill="#e9e2d2" transform="rotate(${-20 + i * 11} ${77 + i * 60} 342)"/>`).join('')}
        <g transform="translate(176 290)"><rect width="30" height="22" rx="3" fill="#111"/><rect x="2" y="2" width="26" height="18" rx="2" fill="#d63b30"/><text x="15" y="14" text-anchor="middle" font-family="JB" font-size="6" font-weight="700" fill="#fff">ФЛЕШ</text>
          <path d="M-8 4 L-3 7 M-8 18 L-3 15 M38 4 L33 7 M38 18 L33 15" stroke="#d63b30" stroke-width="2"/></g>`
        : `<g transform="translate(150 296) rotate(-6)"><rect width="40" height="16" fill="#e9e2d2"/><rect x="4" y="4" width="28" height="2" fill="#999"/><rect x="4" y="9" width="20" height="2" fill="#999"/></g>
           <g transform="translate(208 296) rotate(70)"><rect width="10" height="20" rx="5" fill="#0b0c0f" stroke="${G}" stroke-width="1"/><circle cx="5" cy="6" r="1.6" fill="${G}"/><circle cx="5" cy="10" r="1.6" fill="${G}"/><circle cx="5" cy="14" r="1.6" fill="${G}"/></g>`}
      <!-- лижі біля стіни -->
      <path d="M318 236 L330 340 M326 236 L336 340" stroke="#c4232a" stroke-width="4"/>
      ${search ? `
        <rect width="390" height="360" fill="#000" opacity=".38"/>
        <path d="M110 120 L10 360 L120 360 Z" fill="#fffbe6" opacity=".14"/><path d="M300 130 L180 360 L320 360 Z" fill="#fffbe6" opacity=".12"/>
        ${[[96, 1], [300, -1]].map(([x, d]) => `
          <g transform="translate(${x} 128)">
            <path d="M-34 232 L-30 100 Q-28 70 0 66 Q28 70 30 100 L34 232 Z" fill="#0a0c12"/>
            <path d="M-26 96 L26 96 L28 160 L-28 160 Z" fill="#1c2638"/><rect x="-24" y="116" width="48" height="16" fill="${G}"/><text x="0" y="128" text-anchor="middle" font-family="OS" font-weight="700" font-size="11" fill="#0a0c12">БЮРО</text>
            <circle cx="0" cy="40" r="22" fill="#0a0c12"/><path d="M-24 34 Q0 14 24 34 L30 36 L-26 36 Z" fill="#141a26"/>
            <path d="M${d * 24} 110 L${d * 50} 74" stroke="#0a0c12" stroke-width="12" stroke-linecap="round"/><rect x="${d * 50 - 6}" y="64" width="12" height="16" fill="#2a2f38"/><circle cx="${d * 50}" cy="64" r="5" fill="#fffbe6"/>
            <path d="M-30 100 Q-28 70 0 66 Q28 70 30 100" stroke="#4c8ddb" stroke-width="2" fill="none" opacity=".7"/>
          </g>`).join('')}
        <path d="M0 340 L390 322" stroke="${G}" stroke-width="9"/><path d="M0 340 L390 322" stroke="#0a0c12" stroke-width="9" stroke-dasharray="18 18"/>
        <text x="200" y="334" text-anchor="middle" font-family="OS" font-weight="700" font-size="7" fill="#0a0c12" transform="rotate(-2.6 200 334)">СЛІДЧА ДІЯ · НЕ ЗАХОДИТИ</text>
        <g transform="translate(176 290)"><rect width="30" height="22" rx="3" fill="#111"/><rect x="2" y="2" width="26" height="18" rx="2" fill="#d63b30"/><text x="15" y="14" text-anchor="middle" font-family="JB" font-size="6" font-weight="700" fill="#fff">ФЛЕШ</text></g>
        <ellipse cx="191" cy="301" rx="34" ry="22" fill="#d63b30" opacity=".25"/>` : ''}`,
      `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1a33"/><stop offset="1" stop-color="#3a4f78"/></linearGradient>
       <clipPath id="pw"><rect x="20" y="40" width="300" height="190"/></clipPath>`);
  }
  LOC.resort = () => chalet(false);
  LOC.search = () => chalet(true);
})();
