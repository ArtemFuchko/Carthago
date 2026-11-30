// Персонажі на повний зріст: спереду, збоку, емоції. Канцлер.
const FULL = (() => {
  const G = '#e3a33b';
  const K_HAIR = `<path d="M147 160 C140 96 172 64 206 66 C244 68 260 98 254 156 C250 128 240 108 222 100 C200 92 176 96 162 110 C154 120 150 138 147 160 Z" fill="#1f1610"/>
    <path d="M176 92 C196 80 222 80 240 96 M170 100 C192 86 226 86 246 106" stroke="#3a2a1c" stroke-width="1.4" fill="none"/>
    <path d="M150 150 C148 136 150 124 154 118 L154 158 Z M250 150 C252 136 250 124 246 118 L246 158 Z" fill="#2b2017"/>`;
  const K_EMO = {
    calm: { browR: -5, tiltR: -2, browL: 1, eyes: 'half', look: 1, mouth: `<path d="M184 229 Q198 233 210 228 Q217 224 221 219" stroke="#5a3428" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M219 221 Q224 224 223 229" stroke="#7d5a48" stroke-width="1.6" fill="none"/>` },
    angry: { browL: 5, browR: 5, tiltL: -6, tiltR: 6, browW: 6, eyes: 'squint', mouth: `<path d="M184 232 Q200 224 216 232" stroke="#4e2c22" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M190 214 Q186 222 184 230 M210 214 Q214 222 216 230" stroke="#7d5a48" stroke-width="1.6" fill="none"/>` },
    fear: { browL: -12, browR: -12, tiltL: 7, tiltR: -7, eyes: 'wide', look: 0, mouth: `<ellipse cx="200" cy="231" rx="10" ry="8" fill="#3a1d16"/><path d="M191 228 Q200 224 209 228" stroke="#efe8dc" stroke-width="2" fill="none"/>`, inFace: `<circle cx="236" cy="128" r="3.5" fill="#cfe3f0" opacity=".85"/><path d="M236 124 L233 131 L239 131 Z" fill="#cfe3f0" opacity=".85"/>` },
    win: { browL: -3, browR: -3, eyes: 'squint', mouth: `<path d="M182 222 Q200 246 218 222 Z" fill="#3a1d16"/><path d="M186 224 L214 224 L212 229 L188 229 Z" fill="#efe8dc"/>` },
  };
  const kFace = (emo) => AV.face(Object.assign({ rim: G, hair: K_HAIR, iris: '#4a3826' }, K_EMO[emo]));

  // профіль голови (дивиться праворуч)
  function kProfile() {
    const sk = ['#d8b49a', '#b48a70', '#7d5a48'];
    return `
      <path d="M176 236 L172 300 L222 300 L214 236 Z" fill="${sk[1]}"/>
      <path d="M170 92 C198 74 240 84 250 114 C255 130 252 142 256 152 L268 174 C270 179 266 181 260 181 L259 190 C263 194 259 198 255 199 C257 208 253 215 245 217 L243 226 C238 240 222 250 204 251 C190 252 178 246 172 238 C158 222 150 200 150 170 C150 128 156 102 170 92 Z" fill="${sk[0]}"/>
      <path d="M150 170 C150 200 158 222 172 238 C178 246 190 252 204 251 C190 240 178 220 172 196 C166 172 166 140 172 110 C160 124 150 146 150 170 Z" fill="${sk[1]}" opacity=".7"/>
      <path d="M268 174 C270 179 266 181 260 181" stroke="${sk[2]}" stroke-width="2" fill="none"/>
      <path d="M244 214 Q252 214 256 208" stroke="#5a3428" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M238 152 Q246 146 254 152 Q246 156 238 152 Z" fill="#efe8dc"/><circle cx="249" cy="152" r="3" fill="#2a1d17"/>
      <path d="M236 150 Q246 142 256 150" stroke="#2a1d17" stroke-width="2.4" fill="none" transform="translate(0 2)"/>
      <path d="M234 138 Q246 130 258 138" stroke="#241a14" stroke-width="5" fill="none" stroke-linecap="round" transform="translate(0 -3)"/>
      <ellipse cx="192" cy="168" rx="11" ry="18" fill="${sk[1]}"/><path d="M190 158 Q184 168 190 178" stroke="${sk[2]}" stroke-width="2" fill="none"/>
      <path d="M150 160 C142 100 172 64 214 66 C246 68 258 92 254 118 C246 104 230 98 212 98 C196 98 186 106 182 120 C178 134 178 146 180 156 C170 150 160 150 150 160 Z" fill="#1f1610"/>
      <path d="M186 90 C206 78 232 80 248 96 M178 102 C200 88 230 90 250 108" stroke="#3a2a1c" stroke-width="1.4" fill="none"/>
      <path d="M268 174 L258 152 C256 142 254 132 250 116" stroke="${G}" stroke-width="3" fill="none" opacity=".8"/>`;
  }

  const SUIT = '#1b2335', SUIT_D = '#121827', SUIT_L = '#2a3550', SK = '#c99f86';
  function kFront() {
    return `<svg viewBox="0 0 300 740" xmlns="http://www.w3.org/2000/svg">
      <defs><pattern id="pinF" width="7" height="7" patternUnits="userSpaceOnUse"><line x1="3.5" y1="0" x2="3.5" y2="7" stroke="#33405c" stroke-width=".8"/></pattern></defs>
      <ellipse cx="150" cy="724" rx="80" ry="9" fill="#000" opacity=".35"/>
      <!-- ноги -->
      <path d="M110 388 L148 388 L145 704 L117 704 Z" fill="${SUIT}"/><path d="M152 388 L190 388 L183 704 L155 704 Z" fill="${SUIT_D}"/>
      <path d="M110 388 L148 388 L145 704 L117 704 Z M152 388 L190 388 L183 704 L155 704 Z" fill="url(#pinF)"/>
      <path d="M130 400 L131 700 M171 400 L169 700" stroke="#0d1220" stroke-width="1.2"/>
      <path d="M102 718 Q102 700 118 698 L146 698 L148 718 Z" fill="#0b0908"/><path d="M198 718 Q198 700 182 698 L154 698 L152 718 Z" fill="#0b0908"/>
      <path d="M110 704 Q120 700 134 701" stroke="#3a2c22" stroke-width="2" fill="none"/>
      <!-- руки -->
      <path d="M90 150 Q72 160 72 204 L68 378 L94 382 L102 212 Z" fill="${SUIT_L}"/>
      <path d="M210 150 Q228 160 228 204 L232 378 L206 382 L198 212 Z" fill="${SUIT_D}"/>
      <rect x="68" y="370" width="26" height="9" fill="#ece6da"/><rect x="206" y="370" width="26" height="9" fill="#c9c1b2"/>
      <rect x="70" y="378" width="20" height="7" rx="2" fill="${G}"/>
      <path d="M70 384 Q66 402 74 414 Q84 420 92 410 Q96 398 92 384 Z" fill="${SK}"/>
      <path d="M208 384 Q204 402 212 414 Q222 420 230 410 Q234 398 230 384 Z" fill="#a8806a"/>
      <g transform="translate(150 14) scale(.56) translate(-200 -66)">${kFace('calm')}</g>
      <!-- піджак -->
      <path d="M94 142 Q150 126 206 142 L214 172 L208 404 Q150 416 92 404 L86 172 Z" fill="${SUIT}"/>
      <path d="M94 142 Q150 126 206 142 L214 172 L208 404 Q150 416 92 404 L86 172 Z" fill="url(#pinF)"/>
      <path d="M150 140 L206 142 L214 172 L208 404 Q180 410 150 412 Z" fill="${SUIT_D}" opacity=".5"/>
      <path d="M132 136 L150 214 L168 136 Z" fill="#ece6da"/>
      <path d="M146 146 L154 146 L158 254 L150 266 L142 254 Z" fill="#6e1a24"/><rect x="138" y="210" width="24" height="4" rx="1" fill="${G}"/>
      <path d="M132 136 L150 214 L134 296 L110 160 Z" fill="${SUIT_L}"/><path d="M168 136 L150 214 L166 296 L190 160 Z" fill="#202a40"/>
      <path d="M150 300 L150 410" stroke="#0d1220" stroke-width="1.5"/>
      <circle cx="146" cy="310" r="3.5" fill="#0b0d14"/><circle cx="146" cy="340" r="3.5" fill="#0b0d14"/>
      <path d="M178 196 L198 192 L196 202 Z" fill="${G}"/><path d="M174 202 L200 198" stroke="#0d1220" stroke-width="1.5"/>
      <path d="M106 340 L132 338 M168 338 L194 340" stroke="#0d1220" stroke-width="1.5"/>
      <circle cx="122" cy="170" r="3" fill="${G}"/>
    </svg>`;
  }
  function kSide() {
    return `<svg viewBox="0 0 300 740" xmlns="http://www.w3.org/2000/svg">
      <defs><pattern id="pinS" width="7" height="7" patternUnits="userSpaceOnUse"><line x1="3.5" y1="0" x2="3.5" y2="7" stroke="#33405c" stroke-width=".8"/></pattern></defs>
      <ellipse cx="150" cy="724" rx="80" ry="9" fill="#000" opacity=".35"/>
      <path d="M122 396 L118 704 L142 704 L150 396 Z" fill="${SUIT_D}"/>
      <path d="M146 396 L160 704 L184 704 L176 396 Z" fill="${SUIT}"/><path d="M146 396 L160 704 L184 704 L176 396 Z" fill="url(#pinS)"/>
      <path d="M112 718 L112 704 Q116 698 128 698 L144 698 Q164 702 166 718 Z" fill="#0b0908"/>
      <path d="M156 718 L156 704 Q160 698 172 698 L186 698 Q210 702 212 718 Z" fill="#0b0908"/>
      <g transform="translate(150 14) scale(.56) translate(-200 -66)">${kProfile()}</g>
      <path d="M116 142 Q150 128 176 140 L188 204 Q192 300 184 404 Q150 412 116 404 Q110 300 112 204 Z" fill="${SUIT}"/>
      <path d="M116 142 Q150 128 176 140 L188 204 Q192 300 184 404 Q150 412 116 404 Q110 300 112 204 Z" fill="url(#pinS)"/>
      <path d="M176 140 L188 204 Q192 300 184 404 L172 404 Q178 300 174 206 Z" fill="${SUIT_L}"/>
      <path d="M172 138 L180 140 L186 196 L178 200 Z" fill="#ece6da"/><path d="M180 150 L186 152 L190 252 L184 262 L180 252 Z" fill="#6e1a24"/>
      <path d="M132 150 Q122 262 134 380 L158 384 Q162 262 160 150 Z" fill="${SUIT_L}"/><path d="M146 160 Q140 262 146 376" stroke="#0d1220" stroke-width="1.2" fill="none"/>
      <rect x="134" y="374" width="24" height="9" fill="#ece6da"/>
      <path d="M136 382 Q132 402 140 414 Q152 420 160 408 Q162 394 158 382 Z" fill="${SK}"/>
    </svg>`;
  }
  function kHead(emo) {
    return `<svg viewBox="110 54 180 240" xmlns="http://www.w3.org/2000/svg"><rect x="110" y="54" width="180" height="240" fill="#1a130b"/>${kFace(emo)}
      <path d="M110 296 L110 286 Q150 272 200 270 Q250 272 290 286 L290 296 Z" fill="${SUIT}"/><path d="M184 276 L200 296 L216 276 Z" fill="#ece6da"/><path d="M196 280 L204 280 L203 296 L197 296 Z" fill="#6e1a24"/></svg>`;
  }
  return { kFront, kSide, kHead, kProfile };
})();
