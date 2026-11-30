// Аватарки персонажів «Слідство триває»: власні стилізовані дизайни (нуар-плакат, 3 тони на матеріал + контурне світло кольору персонажа).
const AV = (() => {
  const uid = () => Math.random().toString(36).slice(2, 8);
  // голова: базова форма; sx/sy масштаб, jaw ширина щелепи
  const HEAD = (jaw = 0) => `M150 168 C150 108 174 80 200 80 C226 80 250 108 250 168 C250 204 ${242 + jaw} 230 ${227 + jaw} 247 C214 260 186 260 ${173 - jaw} 247 C${158 - jaw} 230 150 204 150 168 Z`;

  function face(o) {
    const id = uid(), j = o.jaw || 0;
    const skin = o.skin || ['#d8b49a', '#b48a70', '#7d5a48'];
    const eyeY = o.eyeY || 176;
    const iris = o.iris || '#3b2c22';
    // очі: o.eyes = 'open' | 'half' | 'squint'
    const lid = o.eyes === 'half' ? 5 : o.eyes === 'squint' ? 7 : o.eyes === 'wide' ? -3 : 2;
    const eye = (cx, flip) => `
      <path d="M${cx - 12} ${eyeY} Q${cx} ${eyeY - 8} ${cx + 12} ${eyeY} Q${cx} ${eyeY + 6} ${cx - 12} ${eyeY} Z" fill="#efe8dc"/>
      <circle cx="${cx + (o.look || 0)}" cy="${eyeY}" r="4.6" fill="${iris}"/><circle cx="${cx + (o.look || 0)}" cy="${eyeY}" r="2" fill="#0b0908"/>
      <circle cx="${cx + (o.look || 0) - 1.5}" cy="${eyeY - 1.5}" r="1.1" fill="#fff" opacity=".9"/>
      <path d="M${cx - 13} ${eyeY + 1} Q${cx} ${eyeY - 9 + lid * 0} ${cx + 13} ${eyeY + 1} L${cx + 13} ${eyeY - 9} L${cx - 13} ${eyeY - 9} Z" fill="${skin[1]}" transform="translate(0 ${lid})"/>
      <path d="M${cx - 13} ${eyeY + lid - 1} Q${cx} ${eyeY - 8 + lid} ${cx + 13} ${eyeY + lid - 1}" stroke="#2a1d17" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <path d="M${cx - 9} ${eyeY + 7} Q${cx} ${eyeY + 10} ${cx + 9} ${eyeY + 7}" stroke="${skin[2]}" stroke-width="1.2" fill="none" opacity=".7"/>`;
    const brow = (cx, dy, tilt) => `<path d="M${cx - 15} ${eyeY - 13 + dy + tilt} Q${cx} ${eyeY - 20 + dy} ${cx + 15} ${eyeY - 13 + dy - tilt}" stroke="${o.browC || '#241a14'}" stroke-width="${o.browW || 5}" fill="none" stroke-linecap="round"/>`;
    return `
    <defs>
      <linearGradient id="sk${id}" x1="0" x2="1"><stop offset="0" stop-color="${skin[0]}"/><stop offset=".55" stop-color="${skin[0]}"/><stop offset="1" stop-color="${skin[1]}"/></linearGradient>
      <filter id="bl${id}"><feGaussianBlur stdDeviation="1.3"/></filter><clipPath id="hc${id}"><path d="${HEAD(j)}"/></clipPath>
    </defs>
    <!-- шия -->
    <path d="M${176 - j / 2} 236 L${172 - j} ${o.neckB || 300} L${228 + j} ${o.neckB || 300} L${224 + j / 2} 236 Z" fill="${skin[1]}"/>
    <path d="M${176 - j / 2} 244 Q200 266 ${224 + j / 2} 244 L${226 + j} 262 Q200 280 ${174 - j} 262 Z" fill="${skin[2]}" opacity=".6"/>
    ${o.neckExtra || ''}
    <!-- вуха -->
    <ellipse cx="151" cy="${eyeY + 6}" rx="10" ry="18" fill="${skin[1]}"/><path d="M148 ${eyeY - 2} Q144 ${eyeY + 6} 149 ${eyeY + 14}" stroke="${skin[2]}" stroke-width="2" fill="none"/>
    <ellipse cx="249" cy="${eyeY + 6}" rx="10" ry="18" fill="${skin[1]}"/><path d="M252 ${eyeY - 2} Q256 ${eyeY + 6} 251 ${eyeY + 14}" stroke="${skin[2]}" stroke-width="2" fill="none"/>
    <!-- обличчя -->
    <path d="${HEAD(j)}" fill="url(#sk${id})"/>
    <g clip-path="url(#hc${id})">
      <path d="M232 70 C262 120 262 220 214 270 L280 270 L280 70 Z" fill="${skin[2]}" opacity=".35"/>
      <ellipse cx="174" cy="${eyeY + 26}" rx="12" ry="7" fill="#c46f5c" opacity=".13"/>
      ${o.beard || ''}
      ${o.inFace || ''}
      <!-- контурне світло -->
      <path d="${HEAD(j)}" fill="none" stroke="${o.rim}" stroke-width="3.5" transform="translate(-2.5 0)" opacity=".8" filter="url(#bl${id})" clip-path="url(#hc${id})" style="clip-path:inset(0 0 0 52%)"/>
      ${o.rimL ? `<path d="${HEAD(j)}" fill="none" stroke="${o.rimL}" stroke-width="3.5" transform="translate(2.5 0)" opacity=".8" filter="url(#bl${id})" style="clip-path:inset(0 52% 0 0)"/>` : ''}
    </g>
    ${eye(180, 0)}${eye(220, 1)}
    ${brow(180, o.browL || 0, o.tiltL || 0)}${brow(220, o.browR || 0, o.tiltR || 0)}
    <!-- ніс -->
    <path d="${o.nose || `M201 ${eyeY + 4} C199 ${eyeY + 18} 194 ${eyeY + 28} 194 ${eyeY + 33} Q200 ${eyeY + 38} 208 ${eyeY + 33}`}" stroke="${skin[2]}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M190 ${eyeY + 34} Q193 ${eyeY + 38} 197 ${eyeY + 36} M204 ${eyeY + 36} Q208 ${eyeY + 38} 211 ${eyeY + 34}" stroke="${skin[2]}" stroke-width="1.8" fill="none"/>
    <!-- рот -->
    ${o.mouth || `<path d="M186 ${eyeY + 52} Q200 ${eyeY + 55} 214 ${eyeY + 52}" stroke="#5a3428" stroke-width="3" fill="none" stroke-linecap="round"/>`}
    ${o.hair || ''}
    ${o.over || ''}`;
  }

  function wrap(bg, body, f, front, tint) {
    const id = uid();
    return `<svg viewBox="0 0 400 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <defs><pattern id="ht${id}" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r=".8" fill="#000" opacity=".18"/></pattern>
      <radialGradient id="vg${id}" cx=".5" cy=".42" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
      ${bg}<g transform="translate(200 170) scale(1.22) translate(-200 -170)">${f}</g>${body}${front || ''}
      <rect width="400" height="480" fill="url(#ht${id})"/>
      <rect width="400" height="480" fill="url(#vg${id})"/>
    </svg>`;
  }

  // ---------------- КАНЦЛЕР ----------------
  function kantsler() {
    const G = '#e3a33b';
    const leaves = (side) => '<path d="'+Array.from({length:2},()=>'').join('')+'"/>' + Array.from({ length: 10 }, (_, i) => {
      const a = (100 + i * 13) * Math.PI / 180, r = 150, cx = 200 + side * -Math.cos(a) * -r * -1, cy = 200 + Math.sin(a) * r;
      const x = side < 0 ? 200 + Math.cos(a) * r : 200 - Math.cos(a) * r;
      const rot = side < 0 ? (100 + i * 13) + 90 + (i % 2 ? 28 : -28) : 180 - ((100 + i * 13) + 90 + (i % 2 ? 28 : -28));
      return `<ellipse cx="${x}" cy="${cy}" rx="15" ry="5.5" fill="${G}" transform="rotate(${rot} ${x} ${cy})"/>`;
    }).join('') + `<path d="M${side < 0 ? 200 + Math.cos(100*Math.PI/180)*150 : 200 - Math.cos(100*Math.PI/180)*150} ${200 + Math.sin(100*Math.PI/180)*150} A150 150 0 0 ${side < 0 ? 1 : 0} ${side < 0 ? 200 + Math.cos(217*Math.PI/180)*150 : 200 - Math.cos(217*Math.PI/180)*150} ${200 + Math.sin(217*Math.PI/180)*150}" stroke="${G}" stroke-width="2" fill="none"/>`;
    const bg = `<rect width="400" height="480" fill="#1a130b"/>
      <g opacity=".22">${Array.from({ length: 9 }, (_, i) => `<path d="M${-60 + i * 70} 0 L${120 + i * 70} 480 L${150 + i * 70} 480 L${-30 + i * 70} 0 Z" fill="#f3c46a"/>`).join('')}</g>
      <circle cx="200" cy="190" r="170" fill="${G}" opacity=".08"/>
      <g opacity=".38">${leaves(1)}${leaves(-1)}</g>
      <rect x="262" y="40" width="118" height="30" fill="#2b2014" stroke="#6b4d22"/><text x="321" y="52" text-anchor="middle" font-family="JB" font-size="7" fill="#c9a25a">МІЖНАРОДНЕ</text><text x="321" y="63" text-anchor="middle" font-family="JB" font-size="7" fill="#c9a25a">СПІВРОБІТНИЦТВО</text>`;
    const body = `
      <defs><pattern id="pin" width="9" height="9" patternUnits="userSpaceOnUse"><line x1="4.5" y1="0" x2="4.5" y2="9" stroke="#33405c" stroke-width="1"/></pattern></defs>
      <path d="M30 480 C40 362 110 318 200 312 C290 318 360 362 370 480 Z" fill="#1b2335"/>
      <path d="M30 480 C40 362 110 318 200 312 C290 318 360 362 370 480 Z" fill="url(#pin)"/>
      <path d="M300 330 C340 360 362 410 370 480 L320 480 Z" fill="#0e1320" opacity=".7"/>
      <path d="M168 300 L200 400 L232 300 Z" fill="#eee8dc"/><path d="M216 300 L232 300 L210 380 Z" fill="#c9c1b2"/>
      <path d="M192 318 L208 318 L214 420 L200 436 L186 420 Z" fill="#6e1a24"/><path d="M192 318 L208 318 L204 332 L196 332 Z" fill="#8a2430"/>
      <rect x="180" y="372" width="40" height="6" rx="2" fill="${G}"/>
      <path d="M168 300 L200 400 L150 480 L100 480 L112 352 Z" fill="#232c42"/><path d="M232 300 L200 400 L250 480 L300 480 L288 352 Z" fill="#161d2d"/>
      <path d="M150 350 L136 352 L128 380 Z" fill="#232c42"/>
      <circle cx="140" cy="378" r="5" fill="${G}"/>
      <path d="M262 402 L292 396 L290 410 Z" fill="${G}"/>`;
    const hair = `<path d="M147 160 C140 96 172 64 206 66 C244 68 260 98 254 156 C250 128 240 108 222 100 C200 92 176 96 162 110 C154 120 150 138 147 160 Z" fill="#1f1610"/>
      <path d="M176 92 C196 80 222 80 240 96 M170 100 C192 86 226 86 246 106" stroke="#3a2a1c" stroke-width="1.4" fill="none"/>
      
      <path d="M150 150 C148 136 150 124 154 118 L154 158 Z M250 150 C252 136 250 124 246 118 L246 158 Z" fill="#2b2017"/>`;
    const mouth = `<path d="M184 229 Q198 233 210 228 Q217 224 221 219" stroke="#5a3428" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M219 221 Q224 224 223 229" stroke="#7d5a48" stroke-width="1.6" fill="none"/>`;
    const f = face({ rim: G, browR: -5, tiltR: -2, browL: 1, eyes: 'half', look: 1, hair, mouth, iris: '#4a3826' });
    return wrap(bg, body, f, '', G);
  }

  // ---------------- КРИМІНАЛ ----------------
  function kryminal() {
    const R = '#d63b30';
    const bg = `<rect width="400" height="480" fill="#1c0b0a"/>
      <radialGradient id="bulb" cx=".5" cy=".1" r=".7"><stop offset="0" stop-color="#ff6a4a" stop-opacity=".45"/><stop offset="1" stop-color="#ff6a4a" stop-opacity="0"/></radialGradient>
      <rect width="400" height="480" fill="url(#bulb)"/>
      <g stroke="#5a2420" stroke-width="2" opacity=".55">${Array.from({ length: 22 }, (_, i) => `<line x1="${-200 + i * 30}" y1="0" x2="${i * 30 + 280}" y2="480"/><line x1="${i * 30 + 80}" y1="0" x2="${-400 + i * 30}" y2="480"/>`).join('')}</g>
      <g font-family="JB" font-size="9" fill="#e9877d" opacity=".7"><text x="20" y="40">СТ. 186</text><text x="20" y="54">СТ. 289</text><text x="20" y="68">СТ. 296</text></g>`;
    const body = `
      <path d="M10 480 C20 352 100 310 200 306 C300 310 380 352 390 480 Z" fill="#141518"/>
      <path d="M300 330 C350 360 380 410 390 480 L330 480 Z" fill="#08090a" opacity=".8"/>
      <path d="M70 480 L104 352 L116 356 L84 480 Z M330 480 L296 352 L284 356 L316 480 Z" fill="#dcd6ca"/>
      <path d="M90 480 L118 360 L124 362 L98 480 Z M310 480 L282 360 L276 362 L302 480 Z" fill="#dcd6ca"/>
      <path d="M150 306 L200 332 L250 306 L250 292 L150 292 Z" fill="#1d1f23"/>
      <path d="M200 330 L200 480" stroke="#4d5056" stroke-width="3"/><rect x="195" y="330" width="10" height="16" fill="#9a9da3"/>
      ${Array.from({ length: 15 }, (_, i) => { const t = i / 14, x = 156 + t * 88, y = 300 + Math.sin(t * Math.PI) * 52; return `<ellipse cx="${x}" cy="${y}" rx="6" ry="4.2" fill="none" stroke="#e2b241" stroke-width="2.6" transform="rotate(${(t - .5) * 120} ${x} ${y})"/>`; }).join('')}
      <circle cx="200" cy="362" r="11" fill="#e2b241"/><circle cx="200" cy="362" r="7" fill="none" stroke="#8a6416" stroke-width="1.6"/>`;
    const beard = `<path d="M152 196 C158 238 176 258 200 258 C224 258 242 238 248 196 C244 226 230 244 200 246 C170 244 156 226 152 196 Z" fill="#3a2a22" opacity=".55"/>
      <rect x="140" y="190" width="120" height="80" fill="url(#stub)" opacity=".6"/>
      <path d="M150 128 C150 96 176 80 200 80 C224 80 250 96 250 128 C238 104 162 104 150 128 Z" fill="#5c4538" opacity=".55"/>`;
    const neckExtra = `<defs><pattern id="stub" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".7" fill="#2a1d16"/></pattern></defs>
      <g transform="translate(232 262)" fill="#2f4a6a" opacity=".85"><path d="M0 -6 L1.8 -1.8 L6 -1.8 L2.6 1 L3.8 5.4 L0 2.8 L-3.8 5.4 L-2.6 1 L-6 -1.8 L-1.8 -1.8 Z"/></g>`;
    const inFace = `<path d="M166 156 L186 176" stroke="#9e6656" stroke-width="3" stroke-linecap="round" opacity=".9"/><path d="M168 158 L184 174" stroke="#e1b9a6" stroke-width="1" opacity=".7"/>`;
    const nose = `M201 180 C204 190 194 196 196 204 C192 208 194 212 200 213 Q206 214 209 210`;
    const mouth = `<path d="M184 229 Q200 226 216 230" stroke="#4e2c22" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M190 238 Q200 240 210 238" stroke="#7d5a48" stroke-width="1.5" fill="none" opacity=".7"/>`;
    const f = face({ rim: R, jaw: 10, eyes: 'squint', browW: 7, browL: 4, browR: 4, tiltL: 3, tiltR: -3, beard, neckExtra, inFace, nose, mouth, skin: ['#d3a58c', '#a97660', '#6e4a3a'], neckB: 304 });
    return wrap(bg, body, `<g transform="translate(200 300) scale(1.08 1.02) translate(-200 -300)">${f}</g>`, '', R);
  }

  // ---------------- МЕКСИКАНЕЦЬ ----------------
  function meksykanets() {
    const GR = '#3fbf7f';
    const hex = (x, y, r) => { const p = Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 3 * i + Math.PI / 6; return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`; }).join(' '); return `<polygon points="${p}" fill="none" stroke="${GR}" stroke-width="1.6"/>`; };
    const bg = `<rect width="400" height="480" fill="#0a1812"/>
      <g opacity=".35">${hex(70, 90, 26)}${hex(115, 116, 26)}${hex(70, 142, 26)}<line x1="137" y1="103" x2="170" y2="84" stroke="${GR}" stroke-width="1.6"/><text x="172" y="84" font-family="JB" font-size="11" fill="${GR}">OH</text>
      ${hex(330, 330, 22)}${hex(330, 374, 22)}<text x="356" y="320" font-family="JB" font-size="10" fill="${GR}">CH₃</text></g>
      <polyline points="16,300 60,284 96,292 140,250 180,262 220,214 262,226 300,176 340,186 386,120" fill="none" stroke="${GR}" stroke-width="2.5" opacity=".45"/>
      <g font-family="JB" font-size="9" fill="${GR}" opacity=".55"><text x="300" y="40">₴ 3 000 000 / день</text><text x="300" y="54">НАША ЧАСТКА 23%</text></g>`;
    const body = `
      <path d="M36 480 C46 364 112 322 200 316 C288 322 354 364 364 480 Z" fill="#3b3e44"/>
      <path d="M300 336 C340 366 358 410 364 480 L318 480 Z" fill="#26282c"/>
      <path d="M150 316 C150 300 250 300 250 316 L262 480 L138 480 Z" fill="#0f1012"/>
      <path d="M160 296 C160 284 240 284 240 296 L246 326 C246 340 154 340 154 326 Z" fill="#17181b"/>
      ${[300, 310, 320].map(y => `<path d="M158 ${y} Q200 ${y + 6} 242 ${y}" stroke="#25272b" stroke-width="2" fill="none"/>`).join('')}
      <path d="M150 318 L120 480 L80 480 L104 356 Z" fill="#45494f"/><path d="M250 318 L280 480 L320 480 L296 356 Z" fill="#2e3035"/>
      <path d="M112 352 L132 344 L150 318 Z" fill="#45494f"/>`;
    const hair = `<path d="M150 156 C144 96 172 70 204 70 C238 70 258 96 252 156 C248 120 236 100 200 98 C168 98 154 118 150 156 Z" fill="#1a1512"/>
      <path d="M151 158 C151 142 152 132 155 126 L155 160 Z M251 158 C251 142 250 132 247 126 L247 160 Z" fill="#7d7873"/>
      <path d="M172 86 C196 76 226 78 242 94 M166 98 C190 86 224 88 244 104" stroke="#3a312a" stroke-width="2" fill="none"/>`;
    const beard = `<path d="M152 200 C156 236 176 262 200 262 C224 262 244 236 248 200 C246 214 236 222 224 222 Q200 216 176 222 C164 222 154 214 152 200 Z" fill="#221c18"/>
      <path d="M182 222 Q200 214 218 222 Q216 230 200 228 Q184 230 182 222 Z" fill="#221c18"/>`;
    const over = `<g fill="none" stroke="#c9d2cc" stroke-width="2"><rect x="164" y="166" width="31" height="20" rx="3"/><rect x="205" y="166" width="31" height="20" rx="3"/><path d="M195 174 Q200 170 205 174 M164 172 L150 168 M236 172 L250 168"/></g>
      <path d="M168 169 L176 169 L170 183 Z M209 169 L217 169 L211 183 Z" fill="#fff" opacity=".25"/>`;
    const mouth = `<path d="M188 231 L212 231" stroke="#6a4436" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    const f = face({ rim: GR, jaw: -4, eyes: 'half', browW: 4, browL: 2, browR: 2, hair, beard, over, mouth, iris: '#5d6b62', skin: ['#d9bba8', '#b2907c', '#7b5f50'] });
    return wrap(bg, body, `<g transform="translate(200 300) scale(.95 1.03) translate(-200 -300)">${f}</g>`, '', GR);
  }

  // ---------------- КОНСУЛЬТАНТ ----------------
  function konsultant() {
    const B = '#4c8ddb', R = '#d63b30';
    const bg = `<rect width="400" height="480" fill="#0b1220"/>
      <rect width="200" height="480" fill="${B}" opacity=".10"/><rect x="200" width="200" height="480" fill="${R}" opacity=".08"/>
      <g stroke="#1e2c44" stroke-width="1.2">${Array.from({ length: 14 }, (_, i) => `<line x1="${i * 30}" y1="0" x2="${i * 30}" y2="480"/><line x1="0" y1="${i * 36}" x2="400" y2="${i * 36}"/>`).join('')}</g>
      <path d="M30 420 C80 360 60 280 120 240 S140 120 90 60" stroke="${B}" stroke-width="2.5" fill="none" stroke-dasharray="7 6" opacity=".7"/>
      <circle cx="90" cy="60" r="7" fill="none" stroke="${B}" stroke-width="2"/><text x="102" y="48" font-family="JB" font-size="9" fill="${B}">ОБЛАСТЬ</text>
      <path d="M350 330 C362 316 362 300 350 288 M362 342 C384 320 384 296 362 276" stroke="${R}" stroke-width="2.5" fill="none" opacity=".7"/>`;
    const body = `
      <path d="M30 480 C40 362 110 318 200 312 C290 318 360 362 370 480 Z" fill="#1a1f29"/>
      <path d="M100 340 C140 324 170 320 200 320 C230 320 260 324 300 340" stroke="#2a3140" stroke-width="10" fill="none"/>
      <path d="M170 302 L200 352 L230 302 L236 330 L200 372 L164 330 Z" fill="#5d7798"/><path d="M200 352 L200 480" stroke="#0f131a" stroke-width="3"/>
      <path d="M170 302 L200 352 L200 372 L164 330 Z" fill="#6e88aa"/>
      <rect x="262" y="378" width="34" height="56" rx="5" fill="#0e1015"/><rect x="284" y="346" width="6" height="34" fill="#0e1015"/>
      <rect x="268" y="388" width="22" height="12" fill="${B}" opacity=".8"/><circle cx="273" cy="414" r="3" fill="${R}"/>${[408, 414, 420].map(y => `<line x1="280" y1="${y}" x2="292" y2="${y}" stroke="#2a3140" stroke-width="2"/>`).join('')}`;
    const neckExtra = `<path d="M256 196 C268 226 262 262 246 300 C240 316 248 330 262 340" stroke="#0a0c10" stroke-width="2.5" fill="none"/>`;
    const hair = `<path d="M146 150 C140 96 168 72 202 72 C236 72 262 96 256 150 Z" fill="#101318"/>
      <path d="M140 150 C170 136 232 136 262 150 L300 166 C270 162 230 156 200 156 C176 156 156 158 140 162 Z" fill="#0a0c10"/>
      <path d="M150 146 C176 134 228 134 254 146" stroke="#2a3040" stroke-width="2" fill="none"/>
      <circle cx="201" cy="74" r="4" fill="#1d222b"/>
      <circle cx="252" cy="182" r="6" fill="#0a0c10"/>`;
    const inFace = `<path d="M140 158 C180 170 222 170 262 160 L262 196 C222 188 180 188 140 196 Z" fill="#000" opacity=".35"/>`;
    const beard = `<path d="M180 219 Q200 212 220 219 Q222 228 214 226 Q200 222 186 226 Q178 228 180 219 Z" fill="#3b2d24"/>
      <rect x="150" y="200" width="100" height="60" fill="url(#stubK)" opacity=".5"/>`;
    const mouth = `<defs><pattern id="stubK" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".6" fill="#3b2d24"/></pattern></defs>
      <path d="M189 233 Q200 234 211 233" stroke="#5a3428" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    const f = face({ rim: R, rimL: B, eyes: 'half', browL: 2, browR: 2, hair, inFace, beard, mouth, neckExtra, eyeY: 180, iris: '#4a5868', skin: ['#d2ae96', '#a8826c', '#735446'] });
    return wrap(bg, body, f, '', B);
  }

  return { kantsler, kryminal, meksykanets, konsultant, face, uid };
})();
