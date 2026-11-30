// Локації глави Канцлера, формат ілюстрації сцени 390×360.
const LOC = (() => {
  const G = '#e3a33b';
  const wrap = (inner) => { const id = AV.uid(); return `<svg viewBox="0 0 390 360" xmlns="http://www.w3.org/2000/svg">
    <defs><pattern id="h${id}" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".7" fill="#000" opacity=".22"/></pattern>
    <radialGradient id="v${id}" cx=".5" cy=".45" r=".8"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
    ${inner}<rect width="390" height="360" fill="url(#h${id})"/><rect width="390" height="360" fill="url(#v${id})"/></svg>`; };
  const cityLights = (x, y, w, h, n, col = '#f3c46a') => Array.from({ length: n }, (_, i) => `<rect x="${x + (i * 37 % w)}" y="${y + (i * 53 % h)}" width="${2 + i % 3}" height="${2 + i % 2}" fill="${col}" opacity="${.3 + (i % 5) * .12}"/>`).join('');

  function office() {
    return wrap(`<rect width="390" height="360" fill="#1f160d"/>
      ${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 50}" y="0" width="48" height="250" fill="${i % 2 ? '#251a10' : '#22180e'}"/>`).join('')}
      <rect x="40" y="30" width="170" height="150" fill="#0c1424"/>${cityLights(46, 90, 160, 86, 60)}
      <path d="M40 120 L80 100 L80 180 L40 180 Z M90 180 L90 80 L120 72 L120 180 Z M130 180 L130 110 L170 96 L170 180 Z M176 180 L176 120 L210 120 L210 180 Z" fill="#0a101c"/>
      ${Array.from({ length: 13 }, (_, i) => `<rect x="40" y="${30 + i * 11.5}" width="170" height="4" fill="#3b2c1a" opacity=".85"/>`).join('')}
      <rect x="36" y="26" width="178" height="158" fill="none" stroke="#3b2a16" stroke-width="6"/>
      <g transform="translate(240 40)"><rect width="120" height="150" fill="#2a1d11"/>${[0, 1, 2].map(r => `<rect x="0" y="${r * 50 + 46}" width="120" height="4" fill="#3b2a16"/>` + Array.from({ length: 9 }, (_, i) => `<rect x="${6 + i * 12}" y="${r * 50 + 8}" width="10" height="38" fill="${['#5a2020', '#2b3b55', '#6b5432', '#3a4a2a'][(i + r) % 4]}"/>`).join('')).join('')}</g>
      <rect x="0" y="250" width="390" height="110" fill="#140e08"/>
      <path d="M150 150 C150 120 230 120 230 150 L236 250 L144 250 Z" fill="#120c07"/><path d="M150 150 C150 120 230 120 230 150" stroke="${G}" stroke-width="1.5" fill="none" opacity=".4"/>
      <path d="M-10 250 L400 250 L400 360 L-10 360 Z" fill="#3a2414"/><path d="M-10 250 L400 250 L400 262 L-10 262 Z" fill="#4e321c"/>
      <g transform="translate(300 180)"><path d="M0 70 L30 70 L22 62 L8 62 Z" fill="#1a1208"/><rect x="13" y="20" width="4" height="44" fill="#1a1208"/><path d="M-6 26 L36 26 L26 0 L4 0 Z" fill="#2d4b2d"/><ellipse cx="15" cy="40" rx="70" ry="40" fill="${G}" opacity=".12"/></g>
      <g transform="translate(110 222)"><rect width="140" height="26" fill="#2b2014" stroke="${G}" stroke-width="1.5"/><text x="70" y="11" text-anchor="middle" font-family="JB" font-size="7.5" fill="${G}">МІЖНАРОДНЕ</text><text x="70" y="21" text-anchor="middle" font-family="JB" font-size="7.5" fill="${G}">СПІВРОБІТНИЦТВО</text></g>
      <g transform="translate(40 268) rotate(-6)"><rect width="70" height="50" fill="#e9e2d2"/><rect x="6" y="8" width="58" height="3" fill="#999"/><rect x="6" y="15" width="44" height="3" fill="#999"/><rect x="6" y="22" width="52" height="3" fill="#999"/><text x="40" y="44" font-family="OS" font-weight="700" font-size="9" fill="#c4231a" transform="rotate(-8 40 44)">НАКАЗ</text></g>
      <g transform="translate(276 276)"><rect width="30" height="54" rx="5" fill="#111"/><rect x="3" y="5" width="24" height="42" rx="2" fill="#1d2a3a"/></g>`);
  }

  function car() {
    return wrap(`<rect width="390" height="360" fill="#0b0d12"/>
      <path d="M20 40 Q30 20 70 18 L320 18 Q360 20 370 40 L380 200 L10 200 Z" fill="#111521"/>
      <path d="M34 50 Q40 34 74 32 L316 32 Q350 34 356 50 L362 186 L28 186 Z" fill="#0d1a2c"/>
      ${Array.from({ length: 16 }, (_, i) => `<rect x="${30 + i * 22}" y="${70 + (i * 37) % 90}" width="${40 + (i % 4) * 30}" height="2.5" fill="${['#f3c46a', '#e85d4a', '#7fb2ff'][i % 3]}" opacity=".55" transform="skewX(-20)"/>`).join('')}
      <rect x="180" y="30" width="18" height="160" fill="#0b0d12"/>
      <path d="M0 200 L390 200 L390 360 L0 360 Z" fill="#1a1210"/>
      <path d="M0 210 Q200 196 390 210 L390 300 Q200 286 0 300 Z" fill="#3a2418"/>${[60, 130, 200, 270, 340].map(x => `<path d="M${x} 206 L${x - 4} 296" stroke="#2a1910" stroke-width="2"/>`).join('')}
      <path d="M0 300 Q200 286 390 300 L390 360 L0 360 Z" fill="#2c1b12"/>
      <g transform="translate(150 70)"><path d="M0 120 C0 40 20 10 50 10 C80 10 100 40 100 120 Z" fill="#06070a"/><rect x="10" y="0" width="80" height="30" rx="12" fill="#06070a"/></g>
      <g transform="translate(240 250) rotate(8)"><rect width="34" height="60" rx="5" fill="#111"/><rect x="3" y="6" width="28" height="46" rx="2" fill="${G}" opacity=".85"/><text x="17" y="26" text-anchor="middle" font-family="JB" font-size="6" fill="#111">ШЕФ</text><text x="17" y="36" text-anchor="middle" font-family="JB" font-size="5" fill="#111">дзвонить</text></g>
      <ellipse cx="257" cy="280" rx="60" ry="30" fill="${G}" opacity=".12"/>
      <g transform="translate(70 254) rotate(-4)"><rect width="90" height="22" fill="#5a3a1a"/><rect y="6" width="90" height="16" fill="#6b4824"/><rect x="38" y="2" width="14" height="6" fill="#c9a25a"/></g>`);
  }

  function exchange() {
    return wrap(`<rect width="390" height="360" fill="#0a0c10"/>
      <path d="M150 0 L250 0 L320 360 L80 360 Z" fill="#e8d27a" opacity=".07"/>
      <rect x="20" y="40" width="200" height="200" fill="#16191f"/>
      <rect x="30" y="50" width="180" height="40" fill="#0f2a1c"/><text x="120" y="78" text-anchor="middle" font-family="OS" font-weight="700" font-size="22" fill="#3fbf7f" letter-spacing="2">ОБМІН 24</text>
      <rect x="40" y="104" width="160" height="90" fill="#06080b"/>
      ${[['USD', '41.20', '41.55'], ['EUR', '44.10', '44.60'], ['PLN', '10.20', '10.45']].map(([c, a, b], i) => `<text x="52" y="${130 + i * 24}" font-family="JB" font-size="13" fill="#e85d4a">${c}</text><text x="104" y="${130 + i * 24}" font-family="JB" font-size="13" fill="#f3c46a">${a}</text><text x="152" y="${130 + i * 24}" font-family="JB" font-size="13" fill="#f3c46a">${b}</text>`).join('')}
      <rect x="60" y="200" width="120" height="40" fill="#2a2f38"/><rect x="100" y="214" width="40" height="18" fill="#e8d27a" opacity=".55"/>
      <rect x="0" y="240" width="390" height="120" fill="#111317"/>
      ${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 60 - 10}" y="${290 + (i % 2) * 20}" width="40" height="3" fill="#3fbf7f" opacity=".18"/>`).join('')}
      <rect x="334" y="0" width="6" height="250" fill="#22262d"/><path d="M300 30 L360 30 L350 40 L310 40 Z" fill="#22262d"/><ellipse cx="330" cy="44" rx="16" ry="5" fill="#fff3c0" opacity=".85"/>
      <g transform="translate(180 210)"><path d="M0 70 L10 30 Q20 10 60 8 L150 8 Q180 10 196 30 L210 70 Z" fill="#14171c"/><path d="M24 34 Q34 18 60 16 L104 16 L104 34 Z M110 16 L150 16 Q172 18 184 34 L110 34 Z" fill="#20283a"/>
        <rect x="-6" y="56" width="222" height="30" rx="8" fill="#1a1d23"/><circle cx="40" cy="88" r="16" fill="#08090b"/><circle cx="168" cy="88" r="16" fill="#08090b"/><circle cx="40" cy="88" r="6" fill="#333"/><circle cx="168" cy="88" r="6" fill="#333"/>
        <rect x="204" y="62" width="10" height="7" fill="#e85d4a"/>
        <path d="M110 34 L150 16 L170 -10 L130 4 Z" fill="#1a1d23"/>
        <g transform="translate(122 40)"><rect width="40" height="22" rx="3" fill="#3a2a18"/><path d="M10 0 Q20 -10 30 0" stroke="#3a2a18" stroke-width="3" fill="none"/><rect x="16" y="6" width="8" height="5" fill="${G}"/></g></g>`);
  }

  function resort(search) {
    return wrap(`<rect width="390" height="360" fill="#141a22"/>
      <rect x="20" y="20" width="350" height="210" fill="#1c3550"/>
      <path d="M20 170 L90 80 L140 140 L210 50 L290 150 L330 110 L370 160 L370 230 L20 230 Z" fill="#dfe9f2"/>
      <path d="M20 170 L90 80 L110 104 L80 130 Z M210 50 L240 88 L214 100 L196 70 Z" fill="#b8c8d8"/>
      <path d="M20 200 L370 190 L370 230 L20 230 Z" fill="#2b4058"/>${Array.from({ length: 14 }, (_, i) => `<path d="M${30 + i * 25} 220 l6 -22 l6 22 Z" fill="#14283a"/>`).join('')}
      ${Array.from({ length: 50 }, (_, i) => `<circle cx="${20 + (i * 71) % 350}" cy="${20 + (i * 43) % 205}" r="${1 + i % 2}" fill="#fff" opacity=".8"/>`).join('')}
      <rect x="190" y="20" width="8" height="210" fill="#3a2818"/><rect x="16" y="16" width="358" height="218" fill="none" stroke="#3a2818" stroke-width="8"/>
      <rect x="0" y="234" width="390" height="126" fill="#5a3c22"/>${Array.from({ length: 8 }, (_, i) => `<rect x="0" y="${240 + i * 16}" width="390" height="2" fill="#4a3018"/>`).join('')}
      <path d="M40 300 L40 260 Q40 248 56 248 L250 248 Q266 248 266 260 L266 300 Z" fill="#c9c1b2"/><path d="M30 300 L276 300 L276 330 L30 330 Z" fill="#a89f8e"/>
      <g transform="translate(300 240)"><rect width="70" height="90" fill="#2a2a2e"/><rect x="10" y="40" width="50" height="40" fill="#0a0a0a"/><path d="M20 80 Q25 50 35 60 Q40 44 50 80 Z" fill="#f08a2a"/><path d="M28 80 Q33 64 38 70 Q42 62 44 80 Z" fill="#ffd27a"/><ellipse cx="35" cy="80" rx="60" ry="30" fill="#f08a2a" opacity=".12"/></g>
      <path d="M286 236 L296 330 M292 236 L300 330" stroke="#c9c1b2" stroke-width="2"/>
      ${search ? `
        <rect width="390" height="360" fill="#000" opacity=".45"/>
        <path d="M0 40 L180 220 L150 250 Z" fill="#fffbe6" opacity=".18"/><path d="M390 60 L210 240 L250 260 Z" fill="#fffbe6" opacity=".15"/>
        ${[60, 330].map((x, i) => `<g transform="translate(${x} ${i ? 150 : 160})"><circle cx="0" cy="0" r="18" fill="#06070a"/><path d="M-30 120 C-30 40 -20 22 0 22 C20 22 30 40 30 120 Z" fill="#06070a"/><rect x="-26" y="50" width="52" height="16" fill="#e3a33b"/><text x="0" y="62" text-anchor="middle" font-family="OS" font-weight="700" font-size="12" fill="#06070a">БЮРО</text></g>`).join('')}
        <path d="M0 300 L390 280" stroke="#e3a33b" stroke-width="10"/><path d="M0 300 L390 280" stroke="#06070a" stroke-width="10" stroke-dasharray="20 20"/>
        <g transform="translate(160 262)"><rect width="34" height="56" rx="5" fill="#111"/><rect x="3" y="6" width="28" height="44" rx="2" fill="#d63b30" opacity=".9"/><path d="M-10 10 L-4 14 M-10 46 L-4 42 M44 10 L38 14 M44 46 L38 42" stroke="#d63b30" stroke-width="2.5"/></g>` : ''}`);
  }
  return { office, car, exchange, resort: () => resort(false), search: () => resort(true) };
})();

// Докази й предмети
const ITEMS = (() => {
  const G = '#e3a33b';
  const box = (inner) => `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  return {
    bag: box(`<path d="M20 50 L100 50 L106 104 L14 104 Z" fill="#3a2a18"/><path d="M40 50 Q60 20 80 50" stroke="#2a1d10" stroke-width="6" fill="none"/><rect x="52" y="56" width="16" height="10" fill="${G}"/>${[0, 1, 2].map(i => `<rect x="${28 + i * 22}" y="${36 - i * 3}" width="26" height="14" fill="#6f9a5e" stroke="#3d5a33" transform="rotate(${-8 + i * 8} ${40 + i * 22} 42)"/>`).join('')}`),
    cash: box(`${[0, 1, 2, 3].map(i => `<g transform="translate(${18 + i * 4} ${30 + i * 12}) rotate(${-6 + i * 3})"><rect width="80" height="36" fill="#7fa86c" stroke="#3d5a33" stroke-width="2"/><circle cx="40" cy="18" r="9" fill="none" stroke="#3d5a33" stroke-width="2"/><rect x="34" y="0" width="12" height="36" fill="#e9e2d2" opacity=".9"/></g>`).join('')}`),
    watch: box(`<rect x="44" y="6" width="32" height="30" rx="4" fill="#8a6a2a"/><rect x="44" y="84" width="32" height="30" rx="4" fill="#8a6a2a"/><circle cx="60" cy="60" r="30" fill="${G}"/><circle cx="60" cy="60" r="24" fill="#10151e"/>${Array.from({ length: 12 }, (_, i) => `<rect x="59" y="38" width="2" height="5" fill="${G}" transform="rotate(${i * 30} 60 60)"/>`).join('')}<path d="M60 60 L60 44 M60 60 L72 64" stroke="#e9e2d2" stroke-width="2.5" stroke-linecap="round"/><rect x="89" y="56" width="6" height="8" fill="#8a6a2a"/>`),
    carkey: box(`<defs><linearGradient id="fobG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3d44"/><stop offset=".35" stop-color="#0b0c0f"/><stop offset="1" stop-color="#050506"/></linearGradient><linearGradient id="goldB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d98a"/><stop offset="1" stop-color="#b07a1e"/></linearGradient></defs>
      <ellipse cx="60" cy="112" rx="30" ry="4" fill="#000" opacity=".25"/>
      <rect x="34" y="8" width="52" height="102" rx="24" fill="url(#fobG)"/><rect x="34" y="8" width="52" height="102" rx="24" fill="none" stroke="${G}" stroke-width="1.6"/>
      <path d="M44 20 Q50 12 64 12" stroke="#fff" stroke-width="2.5" fill="none" opacity=".45" stroke-linecap="round"/>
      <circle cx="60" cy="18" r="3" fill="none" stroke="${G}" stroke-width="1.5"/>
      ${[38, 62, 86].map(y => `<circle cx="60" cy="${y}" r="10" fill="url(#goldB)"/><circle cx="60" cy="${y}" r="10" fill="none" stroke="#7a5512" stroke-width="1"/>`).join('')}
      <g fill="none" stroke="#3a2608" stroke-width="1.8" stroke-linecap="round">
        <rect x="55" y="37" width="10" height="7" rx="1"/><path d="M57 37 V34 A3 3 0 0 1 63 33"/>
        <rect x="55" y="61" width="10" height="7" rx="1"/><path d="M57 61 V58 A3 3 0 0 1 63 58 V61"/>
        <path d="M52.5 89 L52.5 86.5 L56.5 86 L59 83.5 L63.5 83.5 L66 86 L68 86.5 L68 89 Z" stroke-width="1.5"/><path d="M56.5 86 L53.5 82.5" stroke-width="1.5"/><circle cx="55.5" cy="89.5" r="1.2" fill="#3a2608"/><circle cx="65" cy="89.5" r="1.2" fill="#3a2608"/></g>`),
    phone: box(`<rect x="34" y="8" width="52" height="104" rx="9" fill="#111"/><rect x="38" y="16" width="44" height="86" rx="3" fill="#1d2a3a"/><rect x="42" y="24" width="36" height="20" rx="3" fill="${G}"/><text x="60" y="37" text-anchor="middle" font-family="JB" font-size="7" fill="#111">ФЛЕШ</text><rect x="42" y="50" width="30" height="4" fill="#4c6a8a"/><rect x="42" y="58" width="24" height="4" fill="#4c6a8a"/><path d="M24 40 L30 44 M24 76 L30 72 M96 40 L90 44 M96 76 L90 72" stroke="#d63b30" stroke-width="3"/>`),
    contract: box(`<rect x="22" y="10" width="76" height="100" fill="#e9e2d2"/><text x="60" y="26" text-anchor="middle" font-family="OS" font-weight="700" font-size="10" fill="#15161a">ДОГОВІР</text>${[36, 44, 52, 60, 68].map(y => `<rect x="30" y="${y}" width="${y % 16 ? 60 : 44}" height="3" fill="#9a9384"/>`).join('')}<rect x="30" y="76" width="44" height="9" fill="${G}" opacity=".5"/><path d="M58 96 Q66 86 72 96 T88 94" stroke="#2b3b8a" stroke-width="2" fill="none"/>`),
    fop: box(`<path d="M14 26 L46 26 L52 34 L106 34 L106 100 L14 100 Z" fill="#c9a25a"/><rect x="14" y="40" width="92" height="60" fill="#d8b46a"/><rect x="30" y="56" width="60" height="22" fill="#e9e2d2"/><text x="60" y="71" text-anchor="middle" font-family="OS" font-weight="700" font-size="12" fill="#15161a">ФОП ×3</text>`),
    receipt: box(`<path d="M30 8 L90 8 L90 108 L84 102 L78 108 L72 102 L66 108 L60 102 L54 108 L48 102 L42 108 L36 102 L30 108 Z" fill="#f3efe6"/><text x="60" y="24" text-anchor="middle" font-family="JB" font-size="8" fill="#15161a">HOTEL ★★</text><text x="60" y="34" text-anchor="middle" font-family="JB" font-size="6" fill="#555">Barcelona</text>${[44, 52, 60].map(y => `<rect x="38" y="${y}" width="44" height="3" fill="#aaa"/>`).join('')}<text x="60" y="80" text-anchor="middle" font-family="JB" font-size="11" font-weight="700" fill="#15161a">€ 64</text><rect x="36" y="86" width="48" height="10" fill="none" stroke="#d63b30" stroke-width="1.5" transform="rotate(-6 60 91)"/><text x="60" y="94" text-anchor="middle" font-family="OS" font-weight="700" font-size="7" fill="#d63b30" transform="rotate(-6 60 91)">ДЛЯ ЗВІТУ</text>`),
    envelope: box(`<rect x="14" y="30" width="92" height="62" fill="#d8c8a4"/><path d="M14 30 L60 68 L106 30" stroke="#a8956a" stroke-width="2" fill="#cdbb94"/>${[0, 1].map(i => `<rect x="${30 + i * 6}" y="${20 + i * 3}" width="56" height="22" fill="#7fa86c" stroke="#3d5a33" transform="rotate(${-5 + i * 6} 60 30)"/>`).join('')}<path d="M14 30 L60 68 L106 30" stroke="#a8956a" stroke-width="2" fill="none"/>`),
    law: box(`<rect x="20" y="8" width="80" height="104" fill="#e9e2d2"/><text x="60" y="22" text-anchor="middle" font-family="OS" font-weight="700" font-size="9" fill="#15161a">ЗАКОН</text>${[30, 38, 46, 54, 62, 70, 78, 86, 94].map(y => `<rect x="28" y="${y}" width="${56 + (y % 3) * 4}" height="3" fill="#9a9384"/>`).join('')}<rect x="26" y="60" width="68" height="13" fill="none" stroke="#d63b30" stroke-width="2.5"/>`),
  };
})();
