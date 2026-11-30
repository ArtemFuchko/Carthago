// Власні стилізовані портрети-силуети (не схожі на реальних людей): смуга на очах як на фото зі справи.
const SKIN = '#b9a596', SKIN_D = '#8f7c70';
const P = {
  kantsler: `
    <path d="M8 240 C18 186 58 170 100 168 C142 170 182 186 192 240 Z" fill="#20283a"/>
    <path d="M80 170 L100 214 L120 170 Z" fill="#ece6da"/>
    <path d="M95 182 L105 182 L108 226 L100 236 L92 226 Z" fill="#7a1c1c"/>
    <path d="M80 170 L100 214 L74 240 L52 186 Z" fill="#2c3650"/><path d="M120 170 L100 214 L126 240 L148 186 Z" fill="#2c3650"/>
    <rect x="87" y="138" width="26" height="38" rx="6" fill="${SKIN_D}"/>
    <ellipse cx="66" cy="112" rx="6" ry="10" fill="${SKIN_D}"/><ellipse cx="134" cy="112" rx="6" ry="10" fill="${SKIN_D}"/>
    <ellipse cx="100" cy="108" rx="34" ry="43" fill="${SKIN}"/>
    <path d="M65 104 C60 66 92 56 112 60 C134 64 142 82 136 102 C130 84 112 76 94 78 C80 80 70 90 65 104 Z" fill="#17120e"/>
    <path d="M92 79 C100 72 116 70 128 76" stroke="#3a2e26" stroke-width="2" fill="none"/>
    <path d="M86 134 Q100 140 116 130" stroke="#5b463c" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  kryminal: `
    <path d="M0 240 C8 178 54 160 100 160 C146 160 192 178 200 240 Z" fill="#16181c"/>
    <path d="M36 240 L52 180 L58 182 L44 240 Z M164 240 L148 180 L142 182 L156 240 Z" fill="#d9d4c8"/>
    <path d="M100 166 L100 240" stroke="#6c6f75" stroke-width="3"/>
    <path d="M76 160 L100 176 L124 160 L124 150 L76 150 Z" fill="#202329"/>
    <rect x="78" y="130" width="44" height="40" rx="10" fill="${SKIN_D}"/>
    <path d="M72 168 Q100 200 128 168" stroke="#d6a93c" stroke-width="5" fill="none"/>
    <path d="M74 170 Q100 196 126 170" stroke="#f0cf6a" stroke-width="2" fill="none" stroke-dasharray="3 3"/>
    <ellipse cx="62" cy="110" rx="8" ry="12" fill="${SKIN_D}"/><ellipse cx="138" cy="110" rx="8" ry="12" fill="${SKIN_D}"/>
    <ellipse cx="100" cy="104" rx="39" ry="42" fill="${SKIN}"/>
    <path d="M62 96 C64 62 136 62 138 96 C130 74 70 74 62 96 Z" fill="#8d7d72" opacity=".7"/>
    <path d="M70 124 C80 146 120 146 130 124 C126 140 112 150 100 150 C88 150 74 140 70 124 Z" fill="#7e6d63" opacity=".55"/>
    <path d="M88 130 L114 130" stroke="#4e3c34" stroke-width="3" stroke-linecap="round"/>
    <path d="M118 84 L126 92" stroke="#7e6b60" stroke-width="2"/>`,
  meksykanets: `
    <path d="M14 240 C22 188 60 172 100 170 C140 172 178 188 186 240 Z" fill="#3a3d42"/>
    <path d="M70 176 C70 160 130 160 130 176 L134 240 L66 240 Z" fill="#0f1012"/>
    <path d="M74 156 C74 142 126 142 126 156 L126 178 C126 186 74 186 74 178 Z" fill="#17181b"/>
    <path d="M76 162 L124 162 M76 170 L124 170" stroke="#26282c" stroke-width="2"/>
    <rect x="88" y="132" width="24" height="26" fill="${SKIN_D}"/>
    <ellipse cx="68" cy="106" rx="6" ry="10" fill="${SKIN_D}"/><ellipse cx="132" cy="106" rx="6" ry="10" fill="${SKIN_D}"/>
    <ellipse cx="100" cy="102" rx="31" ry="43" fill="${SKIN}"/>
    <path d="M70 92 C66 62 88 52 104 54 C124 56 134 70 130 92 C128 76 118 70 100 70 C84 70 74 78 70 92 Z" fill="#26201c"/>
    <path d="M70 108 C70 136 84 148 100 148 C116 148 130 136 130 108 C126 126 118 132 112 132 L88 132 C82 132 74 126 70 108 Z" fill="#2b2420"/>
    <path d="M90 136 L110 136" stroke="#6a5448" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M62 98 L72 98 M128 98 L138 98" stroke="#c9c2b6" stroke-width="2.5"/>`,
  konsultant: `
    <path d="M10 240 C20 186 58 170 100 168 C142 170 180 186 190 240 Z" fill="#1b2433"/>
    <path d="M24 196 L64 182 L66 190 L28 204 Z M176 196 L136 182 L134 190 L172 204 Z" fill="#2a3a52"/>
    <path d="M82 168 L100 196 L118 168 Z" fill="#c9cfd8"/>
    <path d="M100 196 L100 240" stroke="#33445e" stroke-width="3"/>
    <rect x="87" y="136" width="26" height="38" rx="6" fill="${SKIN_D}"/>
    <ellipse cx="66" cy="112" rx="6" ry="10" fill="${SKIN_D}"/><ellipse cx="134" cy="112" rx="6" ry="10" fill="${SKIN_D}"/>
    <path d="M138 114 C150 130 146 156 128 176" stroke="#0d0f12" stroke-width="2.5" fill="none"/>
    <circle cx="136" cy="113" r="4" fill="#0d0f12"/>
    <ellipse cx="100" cy="108" rx="33" ry="42" fill="${SKIN}"/>
    <path d="M64 92 C62 60 138 60 136 92 Z" fill="#13161b"/>
    <path d="M60 92 C80 86 120 86 140 92 L160 100 C130 96 90 94 60 98 Z" fill="#0d0f12"/>
    <path d="M90 134 L112 134" stroke="#5b463c" stroke-width="3" stroke-linecap="round"/>`,
};
function portrait(key, tint, opts = {}) {
  const id = key + Math.random().toString(36).slice(2, 7);
  return `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" class="ph">
    <defs>
      <linearGradient id="bg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3f45"/><stop offset="1" stop-color="#16181b"/></linearGradient>
      <pattern id="ht${id}" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="#000" opacity=".35"/></pattern>
      <filter id="gr${id}"><feColorMatrix type="saturate" values="0"/></filter>
    </defs>
    <rect width="200" height="240" fill="url(#bg${id})"/>
    <g opacity=".25" stroke="#fff" stroke-width=".6">${[40, 80, 120, 160, 200].map(y => `<line x1="0" y1="${y}" x2="14" y2="${y}"/><text x="2" y="${y - 3}" font-size="7" fill="#fff" stroke="none" font-family="JB">${190 - y / 2}</text>`).join('')}</g>
    <g filter="url(#gr${id})">${P[key]}</g>
    <rect width="200" height="240" fill="${tint}" style="mix-blend-mode:color" opacity=".55"/>
    <rect width="200" height="240" fill="${tint}" style="mix-blend-mode:multiply" opacity=".18"/>
    <rect width="200" height="240" fill="url(#ht${id})"/>
    ${opts.noBar ? '' : `<rect x="54" y="${key === 'kryminal' ? 92 : key === 'meksykanets' ? 88 : 96}" width="92" height="17" fill="#060606" transform="rotate(-3 100 100)"/>`}
  </svg>`;
}
