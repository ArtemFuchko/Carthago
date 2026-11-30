// Глава 2 «Посередник»: Кримінал на повний зріст і емоції, другорядні (Прайс, Акім, Паша, Боксер),
// локації 390×360 і докази 120×120. Потрібні avatars.js, chars_full.js, side_chars.js, locations.js (+ locations2.js).
(() => {
  const R = '#d63b30';
  const uid = () => AV.uid();

  // ---------- КРИМІНАЛ: обличчя й емоції (узгоджено з AV.kryminal) ----------
  const KR_BASE = () => {
    const id = uid();
    return {
      rim: R, jaw: 10, browW: 7, skin: ['#d3a58c', '#a97660', '#6e4a3a'], neckB: 304,
      beard: `<path d="M152 196 C158 238 176 258 200 258 C224 258 242 238 248 196 C244 226 230 244 200 246 C170 244 156 226 152 196 Z" fill="#3a2a22" opacity=".55"/>
        <rect x="140" y="190" width="120" height="80" fill="url(#stb${id})" opacity=".6"/>
        <path d="M150 128 C150 96 176 80 200 80 C224 80 250 96 250 128 C238 104 162 104 150 128 Z" fill="#5c4538" opacity=".55"/>`,
      neckExtra: `<defs><pattern id="stb${id}" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".7" fill="#2a1d16"/></pattern></defs>
        <g transform="translate(232 262)" fill="#2f4a6a" opacity=".85"><path d="M0 -6 L1.8 -1.8 L6 -1.8 L2.6 1 L3.8 5.4 L0 2.8 L-3.8 5.4 L-2.6 1 L-6 -1.8 L-1.8 -1.8 Z"/></g>`,
      scar: `<path d="M166 156 L186 176" stroke="#9e6656" stroke-width="3" stroke-linecap="round" opacity=".9"/><path d="M168 158 L184 174" stroke="#e1b9a6" stroke-width="1" opacity=".7"/>`,
      nose: `M201 180 C204 190 194 196 196 204 C192 208 194 212 200 213 Q206 214 209 210`,
    };
  };
  const KR_EMO = {
    calm: { eyes: 'squint', browL: 4, browR: 1, tiltL: 3, tiltR: -2, look: 1,
      mouth: `<path d="M184 230 Q198 233 211 227 Q217 223 220 218" stroke="#4e2c22" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M190 239 Q200 241 210 238" stroke="#7d5a48" stroke-width="1.5" fill="none" opacity=".7"/>` },
    angry: { eyes: 'squint', browL: 9, browR: 9, tiltL: -7, tiltR: 7, browW: 8,
      mouth: `<path d="M182 234 Q200 222 218 234 L214 238 Q200 230 186 238 Z" fill="#3a1d16"/><path d="M188 233 L212 233" stroke="#efe8dc" stroke-width="2.4"/><path d="M188 214 Q184 222 182 232 M212 214 Q216 222 218 232" stroke="#7d5a48" stroke-width="1.6" fill="none"/>` },
    fear: { eyes: 'wide', browL: -10, browR: -10, tiltL: 6, tiltR: -6, look: -2,
      mouth: `<ellipse cx="200" cy="232" rx="9" ry="7" fill="#3a1d16"/><path d="M192 229 Q200 225 208 229" stroke="#efe8dc" stroke-width="2" fill="none"/>`,
      extra: `<path d="M244 128 Q240 138 244 142 Q249 138 244 128 Z" fill="#cfe3f0" opacity=".9"/>` },
    win: { eyes: 'half', browL: -3, browR: -4, tiltL: 2, tiltR: -2,
      mouth: `<path d="M180 222 Q200 248 220 222 Z" fill="#3a1d16"/><path d="M184 224 L216 224 L214 230 L186 230 Z" fill="#efe8dc"/><rect x="204" y="224" width="6" height="6" fill="#e2b241"/>` },
  };
  function krFace(emo) {
    const b = KR_BASE(), e = KR_EMO[emo] || KR_EMO.calm;
    return AV.face(Object.assign({}, b, e, { inFace: b.scar + (e.extra || '') }));
  }
  const TS = '#141518', TS_D = '#0b0c0e', TS_L = '#22242a', ST = '#dcd6ca', SKN = '#c9977e';
  const CHAIN = (cx, cy, w, d) => Array.from({ length: 13 }, (_, i) => { const t = i / 12, x = cx - w / 2 + t * w, y = cy + Math.sin(t * Math.PI) * d; return `<ellipse cx="${x}" cy="${y}" rx="3.6" ry="2.6" fill="none" stroke="#e2b241" stroke-width="1.8" transform="rotate(${(t - .5) * 120} ${x} ${y})"/>`; }).join('');

  function krFront(emo = 'calm') {
    return `<svg viewBox="0 0 300 740" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="150" cy="724" rx="86" ry="9" fill="#000" opacity=".35"/>
      <path d="M106 392 L148 392 L146 700 L114 700 Z" fill="${TS}"/><path d="M152 392 L194 392 L186 700 L154 700 Z" fill="${TS_D}"/>
      <path d="M112 400 L116 698 M188 400 L182 698" stroke="${ST}" stroke-width="4"/><path d="M120 400 L122 698 M182 400 L176 698" stroke="${ST}" stroke-width="2"/>
      <path d="M98 720 Q98 700 116 698 L148 698 L150 720 Z" fill="#efe9dc"/><path d="M202 720 Q202 700 184 698 L152 698 L150 720 Z" fill="#d8d1c3"/>
      <path d="M98 716 L150 716 M150 716 L202 716" stroke="#8b8f96" stroke-width="3"/>
      <path d="M86 150 Q64 160 64 206 L60 372 L90 376 L100 212 Z" fill="${TS_L}"/><path d="M214 150 Q236 160 236 206 L240 372 L210 376 L200 212 Z" fill="${TS_D}"/>
      <path d="M70 160 L64 370 M78 160 L72 372" stroke="${ST}" stroke-width="3"/><path d="M230 160 L236 370 M222 160 L228 372" stroke="${ST}" stroke-width="3"/>
      <path d="M60 374 Q56 396 66 410 Q78 418 88 406 Q92 392 90 376 Z" fill="${SKN}"/><path d="M210 376 Q206 396 214 410 Q226 418 236 406 Q242 392 240 374 Z" fill="#a8806a"/>
      <g transform="translate(150 14) scale(.56) translate(-200 -66)">${krFace(emo)}</g>
      <path d="M88 142 Q150 124 212 142 L220 176 L212 408 Q150 420 88 408 L80 176 Z" fill="${TS}"/>
      <path d="M150 138 L212 142 L220 176 L212 408 Q180 414 150 416 Z" fill="${TS_D}" opacity=".6"/>
      <path d="M126 136 L150 158 L174 136 L174 150 L150 170 L126 150 Z" fill="${TS_L}"/>
      <path d="M150 166 L150 414" stroke="#4d5056" stroke-width="3"/><rect x="145" y="168" width="10" height="16" fill="#9a9da3"/>
      <path d="M100 404 L200 404" stroke="${TS_L}" stroke-width="8"/>
      <g>${CHAIN(150, 150, 50, 30)}</g><circle cx="150" cy="184" r="7" fill="#e2b241"/><circle cx="150" cy="184" r="4.5" fill="none" stroke="#8a6416" stroke-width="1.2"/>
      <path d="M100 330 L130 328 M170 328 L200 330" stroke="#0b0c0e" stroke-width="2"/>
      <path d="M212 142 Q220 160 220 176" stroke="${R}" stroke-width="2" fill="none" opacity=".7"/>
    </svg>`;
  }
  function krProfile() {
    const sk = ['#d3a58c', '#a97660', '#6e4a3a'], id = uid();
    return `<defs><pattern id="ps${id}" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".7" fill="#2a1d16"/></pattern></defs>
      <path d="M172 236 L168 304 L226 304 L216 236 Z" fill="${sk[1]}"/>
      <path d="M166 92 C196 72 242 82 252 114 C257 130 254 142 258 152 L270 174 C272 179 268 181 262 181 L261 190 C265 194 261 198 257 199 C259 208 255 215 247 217 L245 228 C240 244 222 254 204 255 C188 256 176 250 170 240 C154 222 146 200 146 170 C146 128 152 102 166 92 Z" fill="${sk[0]}"/>
      <path d="M146 170 C146 200 154 222 170 240 C176 250 188 256 204 255 C190 242 176 222 170 196 C164 172 164 140 170 110 C156 124 146 146 146 170 Z" fill="${sk[1]}" opacity=".7"/>
      <path d="M166 92 C196 72 242 82 252 114 C236 100 200 96 176 108 C160 118 150 140 148 160 C146 126 152 102 166 92 Z" fill="#5c4538" opacity=".55"/>
      <path d="M200 200 C214 222 230 232 247 217 L245 228 C240 244 222 254 204 255 C190 244 186 222 200 200 Z" fill="url(#ps${id})" opacity=".8"/>
      <path d="M246 214 Q254 214 258 208" stroke="#4e2c22" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      <path d="M240 152 Q248 147 256 152 Q248 156 240 152 Z" fill="#efe8dc"/><circle cx="251" cy="152" r="3" fill="#2a1d17"/>
      <path d="M237 141 Q248 134 260 142" stroke="#241a14" stroke-width="6" fill="none" stroke-linecap="round"/>
      <ellipse cx="190" cy="168" rx="11" ry="18" fill="${sk[1]}"/><path d="M188 158 Q182 168 188 178" stroke="${sk[2]}" stroke-width="2" fill="none"/>
      <path d="M270 174 L260 152 C258 142 256 132 252 116" stroke="${R}" stroke-width="3" fill="none" opacity=".8"/>`;
  }
  function krSide() {
    return `<svg viewBox="0 0 300 740" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="150" cy="724" rx="80" ry="9" fill="#000" opacity=".35"/>
      <path d="M118 400 L114 700 L142 700 L152 400 Z" fill="${TS_D}"/><path d="M146 400 L160 700 L188 700 L180 400 Z" fill="${TS}"/>
      <path d="M150 404 L166 698" stroke="${ST}" stroke-width="4"/>
      <path d="M108 720 L108 704 Q112 698 124 698 L144 698 Q166 702 168 720 Z" fill="#d8d1c3"/><path d="M154 720 L154 704 Q158 698 170 698 L188 698 Q214 702 216 720 Z" fill="#efe9dc"/>
      <g transform="translate(150 14) scale(.56) translate(-200 -66)">${krProfile()}</g>
      <path d="M110 142 Q150 126 182 140 L194 206 Q198 300 190 408 Q150 418 112 408 Q104 300 106 206 Z" fill="${TS}"/>
      <path d="M182 140 L194 206 Q198 300 190 408 L178 408 Q184 300 180 208 Z" fill="${TS_L}"/>
      <g>${CHAIN(176, 146, 26, 22)}</g>
      <path d="M130 150 Q118 262 132 384 L160 388 Q166 262 162 150 Z" fill="${TS_L}"/><path d="M146 156 L146 384" stroke="${ST}" stroke-width="3"/><path d="M152 156 L152 384" stroke="${ST}" stroke-width="2"/>
      <path d="M134 386 Q130 404 138 416 Q150 422 158 410 Q162 398 160 386 Z" fill="${SKN}"/>
    </svg>`;
  }
  function krHead(emo) {
    return `<svg viewBox="110 54 180 240" xmlns="http://www.w3.org/2000/svg"><rect x="110" y="54" width="180" height="240" fill="#3a1a16"/>${krFace(emo)}
      <path d="M110 296 L110 286 Q150 270 200 268 Q250 270 290 286 L290 296 Z" fill="${TS}"/><path d="M128 284 L120 296 M272 284 L280 296" stroke="${ST}" stroke-width="4"/>
      <g transform="translate(0 -8)">${CHAIN(200, 282, 60, 10)}</g></svg>`;
  }
  Object.assign(FULL, { krFront, krSide, krHead, krProfile });

  // ---------- ДРУГОРЯДНІ ----------
  function bust(bg, body, f, over = '', scale = 1.22) {
    const id = uid();
    return `<svg viewBox="0 0 400 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <defs><pattern id="ht${id}" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r=".8" fill="#000" opacity=".18"/></pattern>
      <radialGradient id="vg${id}" cx=".5" cy=".42" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
      ${bg}<g transform="translate(200 170) scale(${scale}) translate(-200 -170)">${f}</g>${body}${over}
      <rect width="400" height="480" fill="url(#ht${id})"/><rect width="400" height="480" fill="url(#vg${id})"/></svg>`;
  }
  const BL = '#7fa3c8';   // колір Служби
  // ПРАЙС: офіцер Служби, сивий проділ, окуляри, цінник-бирка в кишені
  function prais() {
    const bg = `<rect width="400" height="480" fill="#0f141b"/>${Array.from({ length: 9 }, (_, i) => `<rect x="40" y="${30 + i * 30}" width="320" height="18" fill="#1d2733"/>`).join('')}
      <text x="40" y="22" font-family="JB" font-size="10" fill="${BL}" opacity=".6" letter-spacing="2">СЛУЖБА ЗАХИСТУ ДЕРЖАВИ</text>`;
    const hair = `<path d="M150 150 C146 98 172 72 204 72 C236 72 256 96 252 150 C246 118 232 102 214 98 C196 104 170 104 156 122 Z" fill="#8a8c90"/><path d="M196 74 C190 86 188 96 192 104" stroke="#5a5c60" stroke-width="2" fill="none"/>`;
    const over = `<g fill="none" stroke="#1a1c20" stroke-width="3"><rect x="164" y="166" width="32" height="22" rx="5"/><rect x="204" y="166" width="32" height="22" rx="5"/><path d="M196 174 L204 174 M164 172 L152 168 M236 172 L248 168"/></g>`;
    const f = AV.face({ rim: BL, jaw: 4, eyes: 'half', browC: '#5a5c60', browW: 4, hair, over, skin: ['#dcb8a0', '#b48a70', '#7d5a48'], mouth: `<path d="M186 229 Q200 232 214 228" stroke="#5a3428" stroke-width="2.6" fill="none" stroke-linecap="round"/>` });
    const body = `<path d="M20 480 C30 356 104 312 200 308 C296 312 370 356 380 480 Z" fill="#232a36"/>
      <path d="M170 308 L200 380 L230 308 Z" fill="#e9e6df"/><path d="M194 318 L206 318 L210 410 L200 424 L190 410 Z" fill="#2f4a6a"/>
      <path d="M170 308 L200 380 L160 480 L120 330 Z M230 308 L200 380 L240 480 L280 330 Z" fill="#2c3442"/>
      <g transform="translate(270 400) rotate(-12)"><rect width="40" height="24" rx="3" fill="#e9e2d2"/><circle cx="8" cy="12" r="3" fill="#232a36"/><text x="24" y="16" text-anchor="middle" font-family="JB" font-size="9" fill="#15161a">$</text></g>`;
    return bust(bg, body, f);
  }
  // АКІМ: напівтінь, видно пів обличчя, перепустка на шнурку
  function akim() {
    const id = uid();
    const bg = `<rect width="400" height="480" fill="#090b0f"/><rect x="230" y="0" width="170" height="480" fill="${BL}" opacity=".12"/>
      <path d="M230 0 L250 0 L250 480 L230 480 Z" fill="${BL}" opacity=".2"/>`;
    const hair = `<path d="M150 146 C148 96 176 74 204 74 C232 74 254 96 250 146 C244 112 226 100 200 100 C176 100 158 114 150 146 Z" fill="#1b1714"/>`;
    const f = AV.face({ rim: BL, jaw: 6, eyes: 'half', browW: 6, browL: 3, browR: 3, tiltL: 2, tiltR: -2, hair, skin: ['#cfa88f', '#a57c64', '#6e4a3a'],
      mouth: `<path d="M186 230 L214 230" stroke="#4e2c22" stroke-width="3" stroke-linecap="round"/>` });
    const body = `<path d="M20 480 C30 356 104 312 200 308 C296 312 370 356 380 480 Z" fill="#14171c"/>
      <path d="M176 308 L200 352 L224 308 Z" fill="#c9c6bf"/><path d="M196 316 L204 316 L206 380 L200 388 L194 380 Z" fill="#14171c"/>
      <path d="M160 312 L176 420 M240 312 L224 420" stroke="#2f4a6a" stroke-width="4"/>
      <g transform="translate(176 418)"><rect width="48" height="34" rx="3" fill="#e9e2d2"/><rect width="48" height="9" fill="${BL}"/><text x="24" y="7" text-anchor="middle" font-family="JB" font-size="6" fill="#0b0d10">СЛУЖБА</text><rect x="5" y="13" width="14" height="16" fill="#8b8f96"/><rect x="23" y="15" width="20" height="3" fill="#8b8f96"/><rect x="23" y="22" width="14" height="3" fill="#8b8f96"/></g>`;
    const over = `<defs><linearGradient id="sh${id}" x1="0" x2="1"><stop offset="0" stop-color="#05060a" stop-opacity=".9"/><stop offset=".44" stop-color="#05060a" stop-opacity=".78"/><stop offset=".53" stop-color="#05060a" stop-opacity="0"/></linearGradient></defs>
      <rect width="400" height="480" fill="url(#sh${id})"/>`;
    return bust(bg, body, f, over);
  }
  // ПАША: молодий, кепка козирком назад, худі; фон абстрактні аркуші
  function pasha() {
    const GR = '#8fb86a';
    const bg = `<rect width="400" height="480" fill="#0f140d"/>${Array.from({ length: 7 }, (_, i) => `<rect x="${30 + i * 52}" y="${40 + (i % 3) * 26}" width="44" height="64" fill="${GR}" opacity="${.08 + (i % 3) * .05}" transform="rotate(${-8 + i * 3} ${50 + i * 52} 70)"/>`).join('')}`;
    const hair = `<path d="M148 150 C144 100 170 72 202 72 C234 72 256 98 252 150 L252 132 C250 108 230 96 200 96 C170 96 150 108 148 132 Z" fill="#2a2016"/>
      <path d="M146 136 C146 96 172 70 202 70 C232 70 256 96 254 136 Q200 118 146 136 Z" fill="#3c4a2c"/><path d="M150 132 Q130 136 122 128 Q138 120 150 124 Z" fill="#33402a"/>`;
    const f = AV.face({ rim: GR, jaw: -2, eyes: 'open', look: -2, browW: 4, hair, skin: ['#e0bca4', '#b8907a', '#7d5a48'],
      beard: `<path d="M160 214 C170 252 230 252 240 214 C232 240 168 240 160 214 Z" fill="#6a5040" opacity=".5"/>`,
      mouth: `<path d="M188 230 Q200 236 212 230" stroke="#5a3428" stroke-width="2.6" fill="none" stroke-linecap="round"/>` });
    const body = `<path d="M24 480 C34 358 106 314 200 310 C294 314 366 358 376 480 Z" fill="#2e3a26"/>
      <path d="M150 312 Q200 346 250 312 Q240 352 200 360 Q160 352 150 312 Z" fill="#232c1d"/>
      <path d="M184 356 L180 420 M216 356 L220 420" stroke="#d8d1c3" stroke-width="3"/><rect x="150" y="420" width="100" height="40" rx="4" fill="#26301f"/>`;
    return bust(bg, body, f);
  }
  // БОКСЕР: широкий, зламаний ніс, коротко стрижений, олімпійка; фон зал і рукавиці
  function bokser() {
    const bg = `<rect width="400" height="480" fill="#140d0c"/><circle cx="320" cy="90" r="70" fill="${R}" opacity=".08"/>
      <path d="M60 0 L60 120" stroke="#3a2a26" stroke-width="3"/><g transform="translate(60 150)"><path d="M-26 -30 Q-30 10 -6 20 L14 20 Q30 0 24 -26 Q12 -40 -10 -38 Z" fill="#8a1e18"/><rect x="-14" y="18" width="26" height="16" fill="#e9e2d2"/></g>
      <path d="M340 220 L340 480" stroke="#2a1e1c" stroke-width="40"/>`;
    const hair = `<path d="M148 140 C148 96 172 76 200 76 C228 76 252 96 252 140 C240 112 160 112 148 140 Z" fill="#2a1d16" opacity=".75"/>`;
    const f = AV.face({ rim: R, jaw: 16, eyes: 'squint', browW: 7, browL: 6, browR: 6, hair, skin: ['#c99a80', '#9c6e58', '#62402f'],
      nose: 'M200 180 C198 188 206 194 200 202 C194 206 194 212 200 214 Q208 214 210 208',
      inFace: '<path d="M226 150 L236 156" stroke="#9e6656" stroke-width="2.5"/>',
      mouth: `<path d="M184 232 L216 232" stroke="#4e2c22" stroke-width="3.6" stroke-linecap="round"/>` });
    const body = `<path d="M0 480 C10 340 96 300 200 296 C304 300 390 340 400 480 Z" fill="#1c1d22"/>
      <path d="M150 296 L200 320 L250 296 L250 282 L150 282 Z" fill="#2a2c32"/>
      <path d="M60 480 L96 340 L108 344 L74 480 Z M340 480 L304 340 L292 344 L326 480 Z" fill="${R}"/>
      <path d="M200 320 L200 480" stroke="#4d5056" stroke-width="3"/>`;
    return bust(bg, body, f, '', 1.26);
  }
  Object.assign(SIDE, { prais, akim, pasha, bokser, meks: () => AV.meksykanets(), kons: () => AV.konsultant() });

  // ---------- ЛОКАЦІЇ ----------
  const wrap = (inner, defs = '') => { const id = uid(); return `<svg viewBox="0 0 390 360" xmlns="http://www.w3.org/2000/svg">
    <defs>${defs}<pattern id="h${id}" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".6" fill="#000" opacity=".2"/></pattern>
    <radialGradient id="v${id}" cx=".5" cy=".45" r=".8"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".72"/></radialGradient></defs>
    ${inner}<rect width="390" height="360" fill="url(#h${id})"/><rect width="390" height="360" fill="url(#v${id})"/></svg>`; };
  const phoneS = (x, y, r, c = '#1d2a3a') => `<g transform="translate(${x} ${y}) rotate(${r})"><rect width="22" height="40" rx="4" fill="#0e0f12"/><rect x="2" y="4" width="18" height="30" rx="1" fill="${c}"/></g>`;

  // гараж-підсобка з одноразовими телефонами
  const garage = () => wrap(`<rect width="390" height="360" fill="#120b0a"/>
    ${Array.from({ length: 12 }, (_, i) => `<rect x="0" y="${i * 18}" width="390" height="16" fill="${i % 2 ? '#1a1110' : '#1d1312'}"/>`).join('')}
    <rect x="0" y="210" width="390" height="150" fill="#0d0908"/>
    <path d="M195 0 L195 40" stroke="#2a2a2a" stroke-width="2"/><circle cx="195" cy="48" r="9" fill="#ffd9a0"/><path d="M195 48 L60 230 L330 230 Z" fill="#ffb070" opacity=".08"/>
    <g stroke="#3a2a26" stroke-width="4"><path d="M300 60 L300 220 M372 60 L372 220"/><path d="M300 100 H372 M300 150 H372 M300 200 H372"/></g>
    <rect x="306" y="80" width="26" height="20" fill="#3a2a1a"/><rect x="336" y="130" width="30" height="20" fill="#2a3a2a"/><rect x="310" y="180" width="40" height="20" fill="#3a2a1a"/>
    <path d="M40 232 L350 232 L370 270 L20 270 Z" fill="#3a2418"/><path d="M20 270 L370 270 L370 280 L20 280 Z" fill="#24160f"/>
    ${phoneS(90, 222, -70)}${phoneS(130, 214, -84, '#2a3a2a')}${phoneS(170, 226, -60)}${phoneS(210, 216, -96, '#3a2a2a')}${phoneS(250, 224, -76)}
    <rect x="270" y="236" width="52" height="16" fill="#c9c1b2" transform="rotate(-6 296 244)"/><text x="296" y="248" text-anchor="middle" font-family="JB" font-size="7" fill="#15161a" transform="rotate(-6 296 244)">СІМКИ ×20</text>
    <text x="24" y="30" font-family="JB" font-size="9" fill="${R}" opacity=".6" letter-spacing="2">БОКС 14</text>`);

  // офіс кол-центру після обшуку (без людей)
  const raided = () => wrap(`<rect width="390" height="360" fill="#14171c"/>
    <rect x="0" y="0" width="390" height="40" fill="#1c2027"/>${[40, 140, 240, 340].map(x => `<rect x="${x - 30}" y="14" width="60" height="6" fill="#e9f0ff" opacity=".5"/>`).join('')}
    <rect x="0" y="200" width="390" height="160" fill="#101216"/>
    ${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => { const x = 20 + c * 92, y = 110 + r * 70; return `<rect x="${x}" y="${y}" width="78" height="10" fill="#2a2f36"/><rect x="${x + 4}" y="${y + 10}" width="4" height="30" fill="#2a2f36"/><rect x="${x + 70}" y="${y + 10}" width="4" height="30" fill="#2a2f36"/>${(r + c) % 3 ? `<rect x="${x + 24}" y="${y - 30}" width="32" height="24" fill="#0a0c10" stroke="#3a3f47"/>` : `<rect x="${x + 30}" y="${y - 4}" width="18" height="4" fill="#3a3f47"/>`}`; }).join('')).join('')}
    <g transform="translate(240 280) rotate(-8)"><rect width="110" height="56" fill="#8a6a3a"/><rect x="0" y="0" width="110" height="12" fill="#6a4a22"/><text x="55" y="40" text-anchor="middle" font-family="OS" font-weight="700" font-size="14" fill="#15161a" letter-spacing="1">ВИЛУЧЕНО</text></g>
    <path d="M0 250 L390 222" stroke="#e3a33b" stroke-width="10"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 42} ${250 - i * 3.6} l20 -1.8" stroke="#111" stroke-width="10"/>`).join('')}
    <text x="200" y="238" font-family="OS" font-weight="700" font-size="8" fill="#111" transform="rotate(-4 200 238)">ОБШУК ОБШУК ОБШУК</text>
    <text x="20" y="64" font-family="JB" font-size="9" fill="#8b8f96" letter-spacing="2">ОФІС 3.12 · КОЛ-ЦЕНТР «ТИХИЙ ДВІР»</text>`);

  // коридор суду
  const court = () => wrap(`<rect width="390" height="360" fill="#1d1a16"/>
    <path d="M0 0 L390 0 L300 110 L90 110 Z" fill="#26221c"/><path d="M0 360 L390 360 L300 250 L90 250 Z" fill="#2c2620"/>
    <path d="M0 0 L90 110 L90 250 L0 360 Z" fill="#221e19"/><path d="M390 0 L300 110 L300 250 L390 360 Z" fill="#1f1b17"/>
    <rect x="90" y="110" width="210" height="140" fill="#2a251e"/><rect x="170" y="140" width="50" height="110" fill="#4a3a26"/><circle cx="212" cy="196" r="3" fill="#c9a25a"/>
    <rect x="150" y="120" width="90" height="14" fill="#c9a25a"/><text x="195" y="130" text-anchor="middle" font-family="OS" font-weight="700" font-size="8" fill="#15161a">ЗАЛ № 7</text>
    ${[0, 1].map(i => `<path d="M${20 + i * 30} ${60 + i * 40} L${40 + i * 30} ${74 + i * 36} L${40 + i * 30} ${200 - i * 30} L${20 + i * 30} ${220 - i * 20} Z" fill="#3a2e20"/>`).join('')}
    ${[0, 1].map(i => `<path d="M${370 - i * 30} ${60 + i * 40} L${350 - i * 30} ${74 + i * 36} L${350 - i * 30} ${200 - i * 30} L${370 - i * 30} ${220 - i * 20} Z" fill="#3a2e20"/>`).join('')}
    <path d="M110 300 L280 300 L290 316 L100 316 Z" fill="#4a3826"/><path d="M110 316 L114 340 M280 316 L276 340" stroke="#3a2a1a" stroke-width="4"/>
    <g transform="translate(150 280) rotate(-4)">${[0, 1, 2, 3, 4].map(i => `<rect x="${i * 4}" y="${-i * 3}" width="40" height="26" fill="#e9e2d2" stroke="#b4aa94"/>`).join('')}</g>
    <rect x="100" y="40" width="190" height="22" fill="#15120e"/><text x="195" y="55" text-anchor="middle" font-family="OS" font-weight="700" font-size="10" fill="#c9a25a" letter-spacing="1">ЦЕНТРАЛЬНИЙ РАЙОННИЙ СУД</text>`);

  // вітрина LEAF7 уночі
  const leaf = () => wrap(`<rect width="390" height="360" fill="#0a0d0b"/>
    <rect x="0" y="260" width="390" height="100" fill="#121513"/><path d="M0 262 L390 262" stroke="#2a302c" stroke-width="2"/>
    <rect x="40" y="40" width="310" height="220" fill="#151a17"/>
    <rect x="70" y="56" width="250" height="44" fill="#0c120e" stroke="#3fbf7f" stroke-width="2"/>
    <g transform="translate(104 78)"><path d="M0 14 C-10 0 0 -16 14 -18 C16 -4 10 10 0 14 Z M0 14 L-2 22" fill="none" stroke="#7dffb0" stroke-width="2.5"/></g>
    <text x="210" y="88" text-anchor="middle" font-family="OS" font-weight="700" font-size="30" fill="#7dffb0" letter-spacing="3">LEAF7</text>
    <rect x="70" y="56" width="250" height="44" fill="#3fbf7f" opacity=".12"/>
    <rect x="70" y="116" width="250" height="140" fill="#1a2a20" opacity=".7"/>
    ${Array.from({ length: 3 }, (_, r) => Array.from({ length: 6 }, (_, c) => `<rect x="${82 + c * 38}" y="${128 + r * 36}" width="24" height="26" fill="${['#3f6a4a', '#6a8a3a', '#2f5a5a'][(r + c) % 3]}"/>`).join('')).join('')}
    <rect x="70" y="116" width="250" height="78" fill="#2a2e2c"/>${Array.from({ length: 13 }, (_, i) => `<path d="M70 ${118 + i * 6} H320" stroke="#3a3f3c" stroke-width="2"/>`).join('')}
    <path d="M195 194 L195 200" stroke="#555" stroke-width="3"/>
    <path d="M0 360 L120 262 L270 262 L390 360 Z" fill="#3fbf7f" opacity=".05"/>
    <text x="352" y="250" font-family="JB" font-size="8" fill="#8b8f96" transform="rotate(-90 352 250)">ЦІЛОДОБОВО</text>`);

  // друкарня, абстрактно: силует машини, стоси аркушів, червона лампа
  const print = () => wrap(`<rect width="390" height="360" fill="#0f0b0b"/>
    <circle cx="60" cy="40" r="10" fill="${R}"/><circle cx="60" cy="40" r="40" fill="${R}" opacity=".12"/>
    <rect x="0" y="250" width="390" height="110" fill="#0a0808"/>
    <path d="M90 250 L90 150 Q90 130 110 130 L280 130 Q300 130 300 150 L300 250 Z" fill="#1d1918"/>
    <rect x="110" y="150" width="170" height="30" fill="#141110"/>${[0, 1, 2, 3].map(i => `<circle cx="${130 + i * 44}" cy="${210}" r="16" fill="#141110" stroke="#2a2422" stroke-width="3"/>`).join('')}
    <rect x="300" y="200" width="70" height="8" fill="#2a2422"/>
    ${[0, 1, 2].map(i => `<g transform="translate(${20 + i * 26} ${230 - i * 4})">${Array.from({ length: 6 }, (_, j) => `<rect x="0" y="${-j * 5}" width="44" height="4" fill="#cfc7b6" opacity="${.5 + j * .08}"/>`).join('')}</g>`).join('')}
    ${[0, 1, 2].map(i => `<g transform="translate(${290 + i * 30} ${300})"><rect width="26" height="22" fill="#8a6a3a"/><rect x="2" y="8" width="22" height="7" fill="#e9e2d2"/><text x="13" y="14" text-anchor="middle" font-family="JB" font-size="4" fill="#15161a">БУКЛЕТИ</text></g>`).join('')}
    <path d="M60 40 L0 250 L240 250 Z" fill="${R}" opacity=".05"/>`);

  // порожня вулиця біля спортклубу (без людей)
  const street = () => wrap(`<rect width="390" height="360" fill="#07080b"/>
    <rect x="0" y="0" width="390" height="230" fill="#0b0d12"/>
    <rect x="200" y="60" width="190" height="170" fill="#11141a"/><rect x="226" y="80" width="140" height="26" fill="#0a0c10" stroke="#3a3f47"/>
    <text x="296" y="98" text-anchor="middle" font-family="OS" font-weight="700" font-size="14" fill="#4a505a" letter-spacing="2">СПОРТКЛУБ</text>
    ${[0, 1, 2].map(i => `<rect x="${230 + i * 46}" y="130" width="30" height="40" fill="#14181f"/>`).join('')}<rect x="300" y="180" width="40" height="50" fill="#0a0c10"/>
    <rect x="0" y="230" width="390" height="130" fill="#0d0f13"/><path d="M0 300 L390 280" stroke="#22262c" stroke-width="2" stroke-dasharray="20 18"/>
    <path d="M90 230 L90 60 Q90 44 110 44 L130 44" stroke="#2a2e34" stroke-width="5" fill="none"/><path d="M118 44 L142 44 L136 52 L124 52 Z" fill="#3a3f47"/>
    <path d="M130 52 L40 300 L230 300 Z" fill="#ffd9a0" opacity=".05"/>
    <rect x="20" y="150" width="50" height="80" fill="#0e1015"/><g transform="translate(150 230)"><rect width="20" height="14" fill="#1a1d22"/><circle cx="6" cy="7" r="3" fill="#3a3f47"/></g>
    <text x="16" y="24" font-family="JB" font-size="8" fill="#4a505a" letter-spacing="2">ВУЛ. СПОРТИВНА · 23:47</text>`);

  // двері Бюро вночі, дощ
  const bureau = () => wrap(`<rect width="390" height="360" fill="#080a0e"/>
    <rect x="60" y="20" width="270" height="260" fill="#12151b"/>${Array.from({ length: 4 }, (_, r) => Array.from({ length: 5 }, (_, c) => `<rect x="${78 + c * 50}" y="${34 + r * 44}" width="34" height="26" fill="${(r * 5 + c) % 4 === 1 ? '#e9e0b8' : '#0b0d12'}" opacity="${(r * 5 + c) % 4 === 1 ? .55 : 1}"/>`).join('')).join('')}
    <rect x="150" y="200" width="90" height="80" fill="#e9e0b8" opacity=".75"/><rect x="194" y="200" width="2" height="80" fill="#12151b"/>
    <rect x="140" y="182" width="110" height="16" fill="#0b0d12"/><text x="195" y="194" text-anchor="middle" font-family="OS" font-weight="700" font-size="11" fill="#e3a33b" letter-spacing="6">БЮРО</text>
    <path d="M150 280 L80 360 L310 360 L240 280 Z" fill="#e9e0b8" opacity=".12"/>
    <rect x="0" y="280" width="390" height="80" fill="#0b0d11" opacity=".6"/>
    ${Array.from({ length: 70 }, (_, i) => `<path d="M${(i * 53) % 390} ${(i * 37) % 360} l-4 14" stroke="#9fb3c8" stroke-width="1" opacity=".3"/>`).join('')}
    <g transform="translate(30 250)"><rect width="34" height="60" rx="6" fill="#0e1015"/><rect x="4" y="6" width="26" height="34" fill="#1d2a3a"/><text x="17" y="26" text-anchor="middle" font-family="JB" font-size="5" fill="#cfe3f0">СВІДОК</text></g>`);

  Object.assign(LOC, { kGarage: garage, kRaid: raided, kCourt: court, kLeaf: leaf, kPrint: print, kStreet: street, kBureau: bureau });

  // ---------- ДОКАЗИ ----------
  const box = (inner) => `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  Object.assign(ITEMS, {
    burners: box(`${[[18, 30, -12, '#1d2a3a'], [46, 22, 4, '#2a3a2a'], [74, 32, 14, '#3a2a2a']].map(([x, y, r, c]) => `<g transform="translate(${x} ${y}) rotate(${r} 14 30)"><rect width="28" height="58" rx="5" fill="#0e0f12"/><rect x="3" y="6" width="22" height="26" fill="${c}"/>${[0, 1, 2].map(j => `<rect x="4" y="${36 + j * 6}" width="20" height="3" fill="#3a3f47"/>`).join('')}</g>`).join('')}<rect x="30" y="94" width="60" height="14" fill="#e9e2d2"/><text x="60" y="104" text-anchor="middle" font-family="JB" font-size="7" fill="#15161a">НОМЕР НА ТИЖДЕНЬ</text>`),
    wallet: box(`<rect x="30" y="6" width="60" height="108" rx="9" fill="#111"/><rect x="35" y="14" width="50" height="90" rx="3" fill="#0f1a24"/><circle cx="60" cy="40" r="14" fill="none" stroke="#4c8ddb" stroke-width="3"/><ellipse cx="60" cy="40" rx="22" ry="5" fill="none" stroke="#9fd0e6" stroke-width="1.5"/><text x="60" y="68" text-anchor="middle" font-family="OS" font-weight="700" font-size="9" fill="#cfe3f0" letter-spacing="1">НЕПТУН</text><text x="60" y="82" text-anchor="middle" font-family="JB" font-size="7" fill="#3fbf7f">+ 6 500</text><rect x="42" y="88" width="36" height="8" rx="2" fill="#4c8ddb"/>`),
    complaints: box(`${[0, 1, 2, 3, 4].map(i => `<g transform="translate(${16 + i * 6} ${8 + i * 5})"><rect width="64" height="80" fill="#f3efe6" stroke="#b4aa94"/><text x="32" y="14" text-anchor="middle" font-family="OS" font-weight="700" font-size="7" fill="#15161a">СКАРГА</text>${[22, 30, 38, 46].map(y => `<rect x="8" y="${y}" width="48" height="3" fill="#aaa"/>`).join('')}</g>`).join('')}<text x="96" y="110" text-anchor="middle" font-family="OS" font-weight="700" font-size="14" fill="${R}">×5</text>`),
    pass: box(`<rect x="18" y="30" width="84" height="56" rx="5" fill="#e9e2d2"/><rect x="18" y="30" width="84" height="14" rx="5" fill="#7fa3c8"/><text x="60" y="41" text-anchor="middle" font-family="OS" font-weight="700" font-size="8" fill="#0b0d10" letter-spacing="1">ПЕРЕПУСТКА</text><rect x="26" y="50" width="22" height="28" fill="#8b8f96"/><rect x="54" y="52" width="40" height="4" fill="#8b8f96"/><rect x="54" y="62" width="30" height="4" fill="#8b8f96"/><rect x="54" y="72" width="36" height="6" fill="${R}"/><path d="M60 30 L60 14" stroke="#2f4a6a" stroke-width="3"/>`),
    giftbox: box(`<rect x="10" y="44" width="100" height="36" rx="3" fill="#1a1a1e"/><rect x="10" y="44" width="100" height="36" rx="3" fill="none" stroke="#e2b241" stroke-width="2"/><rect x="54" y="44" width="10" height="36" fill="${R}"/><path d="M59 44 C46 28 36 36 50 44 M59 44 C72 28 82 36 68 44" stroke="${R}" stroke-width="4" fill="none"/><text x="60" y="96" text-anchor="middle" font-family="JB" font-size="7" fill="#e2b241">З ДНЕМ НАРОДЖЕННЯ</text>`),
    usb: box(`<rect x="34" y="22" width="40" height="70" rx="6" fill="#2a2c32"/><rect x="44" y="6" width="20" height="18" fill="#9a9da3"/><rect x="48" y="10" width="4" height="4" fill="#2a2c32"/><rect x="56" y="10" width="4" height="4" fill="#2a2c32"/><path d="M74 60 L96 74" stroke="#c9a25a" stroke-width="2"/><g transform="translate(78 70) rotate(20)"><rect width="34" height="16" fill="#e9e2d2"/><text x="17" y="11" text-anchor="middle" font-family="JB" font-size="5.5" fill="${R}">СТРАХОВКА</text></g><circle cx="54" cy="80" r="3" fill="${R}"/>`),
    radio: box(`<rect x="38" y="30" width="44" height="82" rx="6" fill="#1d1f24"/><rect x="66" y="6" width="6" height="28" fill="#2a2c32"/><rect x="44" y="40" width="32" height="20" fill="#2f4a3a"/><text x="60" y="54" text-anchor="middle" font-family="JB" font-size="7" fill="#9fe6bf">КАНАЛ 4</text>${[0, 1, 2, 3].map(i => `<rect x="46" y="${68 + i * 9}" width="28" height="4" fill="#3a3f47"/>`).join('')}`),
    photo: box(`<rect x="14" y="18" width="92" height="74" fill="#e9e2d2"/><rect x="20" y="24" width="80" height="54" fill="#2a3442"/><rect x="28" y="56" width="64" height="16" fill="#1a2230"/>${[0, 1, 2, 3].map(i => `<circle cx="${36 + i * 16}" cy="50" r="5" fill="#8b8f96"/>`).join('')}<rect x="38" y="30" width="44" height="14" fill="#e9e2d2"/><rect x="42" y="33" width="36" height="8" fill="#0b0d10"/><text x="60" y="88" text-anchor="middle" font-family="JB" font-size="6" fill="#15161a">НАРАДА · ФОТО 3/12</text>`),
  });
})();
