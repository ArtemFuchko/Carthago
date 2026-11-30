// Глава 1: Канцлер «Імперія». Дані сцен для рушія з game.js.
'use strict';
(() => {
const SC = chapter('kantsler', {
  hero: 'КАНЦЛЕР', arc: '«ІМПЕРІЯ»', n: 9, color: '#e3a33b', nameColor: '#b0731a',
  head: e => FULL.kHead(e).replace('fill="#1a130b"', 'fill="#4a3822"'),
  heroKey: 'kantsler',
  heroPic: () => AV.kantsler(),
  caseLine: 'СПРАВА 01 · ЦЕНТРАЛЬНА ПРОКУРАТУРА', cap: 'Канцлер', role: 'ПРОКУРОР', count: 'ДЕВ\'ЯТЬ СЦЕН',
  lead: 'Він сів у крісло без конкурсу і вирішив, що його ніхто не зачепить. Пройди його шлях від призначення до обшуку.',
  share: '«Слідство триває»: пройди справу Канцлера і дізнайся, що знає Бюро.',
  verdicts: ['Бюро має достатньо, щоб прийти з підозрою. Канцлер наслідив скрізь.', 'Бюро має кілька ниток. Потягнуть за одну, і розплутається все.', 'Бюро бачить тільки тіні. Канцлер обережний, але запити в банки вже пішли.'],
  clean: 'Жодної помилки. Бюро має тільки запити в банки, і цього поки мало.',
}).scenes;

// ---------- СЦЕНА 1 ----------
SC[1] = {
  title: 'Призначення', emo: 'calm', cover: () => slice(LOC.office()),
  voice: 'Конкурс? Не для мене. Закон проти Бюро тоді зупинили, але одна норма в ньому вижила: *прокурора можна призначити без відбору*. Через неї я й сів у це крісло. Шеф дав мені посаду і відчуття, що мене ніхто не зачепить.',
  task: 'Знайди в законі норму, через яку тебе призначили без конкурсу. Торкнись її.',
  play(g, api) {
    const CL = [
      'Прокурори Центральної прокуратури призначаються за результатами відкритого конкурсу.',
      'Конкурсна комісія складається з представників держави та незалежних експертів.',
      'Бюро розслідує злочини, вчинені посадовими особами найвищого рівня.',
      'Строк повноважень прокурора становить п\'ять років без права повторного призначення.',
      'Прокурор щороку подає декларацію про майно, доходи та видатки.',
      'Тимчасово, до завершення конкурсу, прокурора може бути призначено на посаду без проведення відбору.',
      'Повідомлення про підозру прокурору погоджує керівник Центральної прокуратури.',
      'Закон набирає чинності з дня, наступного за днем його опублікування.',
    ];
    const OK = 5;
    g.innerHTML = `<div class="law"><h3>ЗАКОН ПРО ЦЕНТРАЛЬНУ ПРОКУРАТУРУ</h3><div class="lsub">ПРОЄКТ · ПЕРЕХІДНІ ПОЛОЖЕННЯ</div>
      <div class="cls">${CL.map((t, i) => `<button class="cl" data-i="${i}"><i>${i + 1}.</i><span>${t}</span></button>`).join('')}</div></div>`;
    api.count('ЗНАЙДЕНО <b>0</b> / 1');
    let found = false;
    $$('.cl', g).forEach(b => b.addEventListener('click', () => {
      if (found) return;
      if (+b.dataset.i === OK) {
        found = true; b.classList.add('hit'); b.appendChild(el('<div class="st pop">ЛАЗІВКА</div>')); SFX.play('stamp');
        api.count('ЗНАЙДЕНО <b>1</b> / 1'); api.done();
      } else { shake(b); SFX.play('soft'); haptic(); }
    }));
  },
};

// ---------- СЦЕНА 2 ----------
SC[2] = {
  title: 'Мрія', emo: 'calm', cover: () => slice(LOC.car()), bg: () => LOC.car(),
  voice: 'За посадою я відповідаю за міжнародну співпрацю. А насправді *кібер, IT і міжнародка* тепер мої.',
  storyNotif: { who: 'hero', from: 'КАНЦЛЕР → МУЗІ', msg: 'Уяви: кол-центри обдзвонюють усю країну, а платять нам.', at: 2600 },
  task: 'Склади в портфель тільки свої напрямки: кібер, IT, міжнародку. Прихопиш чуже, і підозра зросте.',
  play(g, api) {
    const F = [['cyber', 'Кібер', 1, '#c9a25a'], ['tax', 'Податки', 0, '#b9a27a'], ['it', 'IT', 1, '#d0aa62'], ['intl', 'Міжнародка', 1, '#c4a05e'], ['cust', 'Митниця', 0, '#a99468']];
    g.innerHTML = `<div class="s2"><div class="folders">${F.map(([k, n, , c]) => `<div class="folder" data-item="${k}">${DRAW.folder(c)}<span>${n}</span></div>`).join('')}</div>
      <div class="case" data-zone="case">${DRAW.briefcase}<div class="lbl mono">ПОРТФЕЛЬ КАНЦЛЕРА</div><div class="in"></div></div></div>`;
    let good = 0;
    const upd = () => api.count(`У ПОРТФЕЛІ <b>${good}</b> / 3`); upd();
    dnd(g, {
      auto: () => $('.case', g),
      drop(it, z) {
        if (it.classList.contains('used')) return;
        const f = F.find(x => x[0] === it.dataset.item);
        it.classList.add('used'); SFX.play('paper');
        $('.in', g).appendChild(el(`<b class="${f[2] ? '' : 'bad'} pop">${f[1].toUpperCase()}</b>`));
        if (f[2]) { good++; upd(); if (good === 3) api.done(); }
        else api.sus(1, 'Забрав чужі провадження: зайва увага');
      },
    });
  },
};

// ---------- СЦЕНА 3 ----------
const MAPBASE = `<defs>
      <radialGradient id="gG"><stop offset="0" stop-color="#3fbf7f" stop-opacity=".9"/><stop offset="1" stop-color="#3fbf7f" stop-opacity="0"/></radialGradient>
      <radialGradient id="gR"><stop offset="0" stop-color="#d63b30" stop-opacity=".9"/><stop offset="1" stop-color="#d63b30" stop-opacity="0"/></radialGradient>
      <pattern id="blk" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#1d242a" stroke-width="2"/></pattern></defs>
    <rect width="390" height="360" fill="#0c1014"/>
    <g fill="url(#blk)" stroke="#1f272e" stroke-width="1">
      <rect x="20" y="70" width="80" height="60"/><rect x="112" y="64" width="70" height="72"/><rect x="198" y="60" width="64" height="56"/><rect x="276" y="56" width="100" height="62"/>
      <rect x="18" y="146" width="62" height="70"/><rect x="94" y="150" width="96" height="50"/><rect x="292" y="132" width="86" height="80"/>
      <rect x="30" y="262" width="90" height="80"/><rect x="134" y="282" width="80" height="64"/><rect x="232" y="270" width="70" height="76"/><rect x="316" y="252" width="66" height="94"/></g>
    <path d="M-10 236 C70 214 130 262 210 236 S330 196 400 224" stroke="#123344" stroke-width="26" fill="none"/>
    <path d="M-10 236 C70 214 130 262 210 236 S330 196 400 224" stroke="#1c4a60" stroke-width="1" fill="none" stroke-dasharray="4 5"/>
    <g stroke="#323c46" stroke-width="3" fill="none"><path d="M0 140 L390 124"/><path d="M106 40 L84 360"/><path d="M190 40 L222 360"/><path d="M270 40 L308 360"/><path d="M0 256 L390 250"/></g>
    <g font-family="JB" font-size="7.5" fill="#56616c" letter-spacing=".05em"><text x="10" y="144">ПР. МЕТАЛУРГІВ</text><text x="300" y="120">ВУЛ. ЗАВОДСЬКА</text><text x="232" y="244">ЛІВИЙ БЕРЕГ</text><text x="12" y="252">НАБЕРЕЖНА</text></g>
    <g stroke="#e3a33b" stroke-width="1.5" fill="none" opacity=".75"><path d="M8 18 v-10 h10 M382 18 v-10 h-10 M8 352 v-10 M8 352 h10 M382 352 v-10 M382 352 h-10"/></g>
    <text x="16" y="28" font-family="JB" font-size="8.5" fill="#e3a33b" letter-spacing=".1em">ОПЕРАТИВНА КАРТА</text>`;
const PTS = [
  { id: 'a', x: 60, y: 100, n: 'Металургів, 4', ours: 1, known: 1 },
  { id: 'b', x: 150, y: 176, n: 'Набережна, 11', ours: 1, known: 1 },
  { id: 'c', x: 74, y: 300, n: 'Річкова, 5', ours: 1, known: 1 },
  { id: 'd', x: 344, y: 300, n: 'Лівий берег, 30', ours: 1, known: 1 },
  { id: 'u1', x: 48, y: 180, n: 'Набережна, 3', ours: 0 },
  { id: 'u2', x: 176, y: 312, n: 'Лівий берег, 8', ours: 0 },
  { id: 'u3', x: 336, y: 172, n: 'Заводська, 17', ours: 0 },
  { id: 'u4', x: 266, y: 306, n: 'Річкова, 21', ours: 0 },
  { id: 'u5', x: 230, y: 88, n: 'Металургів, 40', ours: 1 },
  { id: 'u6', x: 326, y: 86, n: 'Заводська, 2', ours: 1 },
];
function ptSvg(p) {
  const lbl = `<text x="${p.x}" y="${p.y + 19}" text-anchor="middle" font-family="JB" font-size="7.5" fill="${p.st === 'mark' ? '#e98a80' : p.st === 'green' ? '#7fd7a8' : '#9aa1aa'}">${p.n}</text>`;
  let g = '';
  if (p.st === 'green') g = `<circle cx="${p.x}" cy="${p.y}" r="22" fill="url(#gG)"/><circle cx="${p.x}" cy="${p.y}" r="5" fill="#3fbf7f"/>`;
  else if (p.st === 'mark') g = `<circle cx="${p.x}" cy="${p.y}" r="24" fill="url(#gR)"/><circle cx="${p.x}" cy="${p.y}" r="6" fill="#d63b30"/><g transform="translate(${p.x - 26} ${p.y - 34}) rotate(-6)"><rect width="52" height="15" fill="#0c1014" stroke="#d63b30" stroke-width="1.5"/><text x="26" y="11" text-anchor="middle" font-family="OS" font-weight="700" font-size="9.5" fill="#d63b30" letter-spacing=".12em">ОБШУК</text></g>`;
  else if (p.st === 'hint') g = `<circle cx="${p.x}" cy="${p.y}" r="15" fill="none" stroke="#e3a33b" stroke-width="2" stroke-dasharray="3 3"><animateTransform attributeName="transform" type="rotate" from="0 ${p.x} ${p.y}" to="360 ${p.x} ${p.y}" dur="6s" repeatCount="indefinite"/></circle><circle cx="${p.x}" cy="${p.y}" r="6" fill="#8b8f96"/><circle cx="${p.x}" cy="${p.y}" r="26" fill="none" stroke="#e3a33b" stroke-width="1" opacity=".45"/>`;
  else g = `<circle cx="${p.x}" cy="${p.y}" r="6" fill="#8b8f96"/><text x="${p.x}" y="${p.y - 10}" text-anchor="middle" font-family="OS" font-weight="700" font-size="12" fill="#8b8f96">?</text>`;
  return `<g class="pt" data-id="${p.id}">${g}${lbl}<circle cx="${p.x}" cy="${p.y}" r="24" fill="transparent"/></g>`;
}
SC[3] = {
  title: 'Кол-центри', emo: 'calm',
  cover: () => `<svg viewBox="0 0 390 360">${MAPBASE}${PTS.map(p => ptSvg({ ...p, st: p.known ? 'green' : '' })).join('')}</svg>`,
  voice: 'Найприбутковіший бізнес у країні: кол-центри. Усі провадження про них ідуть через мене. Флеш перевіряє точку. Якщо вона *не наша*, вранці туди заходять з обшуком. Два десятки обшуків за тиждень: гарна картинка для новин, а наші працюють далі.',
  task: 'Позначай чужі кол-центри: туди підуть з обшуком. Слухай Флеша. Зачепиш свого, і підозра зросте.',
  play(g, api) {
    const P = PTS.map(p => ({ ...p, st: p.known ? 'green' : '' }));
    g.innerHTML = `<div class="s3"><div class="mapw"><svg viewBox="0 0 390 360">${MAPBASE}<g id="pts"></g></svg></div></div>`;
    const draw = () => { $('#pts', g).innerHTML = P.map(ptSvg).join(''); };
    draw();
    let marked = 0, wave = 1; const hurt = {};
    const upd = () => api.count(`ПОЗНАЧЕНО <b>${marked}</b> / 4`); upd();
    const MSG = [
      ['u3', 'Заводська, 17 не наша. Там сидять люди Гаріка.'],
      ['u5', 'Металургів, 40 наша. Не чіпай.'],
      ['u1', 'Набережна, 3 не наша. Працюють без нас.'],
      ['u4', 'Річкова, 21 не наша. Новенькі, ще не платили.'],
      ['u6', 'Заводська, 2 наша, своя бухгалтерія.'],
      ['u2', 'Лівий берег, 8 не наша. Можна заходити.'],
    ];
    let mi = 0;
    const next = () => {
      if (wave !== 1 || mi >= MSG.length) return;
      const [id, m] = MSG[mi++]; const p = P.find(x => x.id === id);
      if (p.st !== 'mark') p.st = p.ours ? 'green' : 'hint';
      draw(); notify('flesh', m, { ms: 5200 });
      after(4200, next);
    };
    after(500, next);
    $('.mapw svg', g).addEventListener('click', e => {
      if (wave !== 1) return;
      const t = e.target.closest('.pt'); if (!t) return;
      const p = P.find(x => x.id === t.dataset.id);
      if (p.st === 'mark') return;
      if (p.ours) {
        if (!hurt[p.id]) { hurt[p.id] = 1; api.sus(1, 'Обшук у своєму кол-центрі: свої почали нервувати'); }
        else { SFX.play('soft'); toast('Це наша точка'); }
        p.st = 'green'; draw(); shake($('.mapw', g)); return;
      }
      p.st = 'mark'; marked++; draw(); SFX.play('stamp'); haptic(); upd();
      if (marked === 4) { wave = 2; after(900, wave2); }
    });
    function wave2() {
      notify('flesh', 'Кажуть, кол-центри закриють.', { stay: true });
      api.task('Розклади 6 обшуків на три тижні: не більше двох на тиждень. Усі разом виглядатимуть як зачистка.');
      const w2 = el(`<div class="wave2 fadein"><div class="tok">${[1, 2, 3, 4, 5, 6].map(i => `<div class="raid" data-item="r${i}">ОБШУК<small>№${i}</small></div>`).join('')}</div>
        <div class="weeks">${[1, 2, 3].map(i => `<div class="week" data-zone="w${i}"><h4>ТИЖДЕНЬ ${i}</h4><div class="cap mono">0 / 2</div><div class="slots"></div></div>`).join('')}</div></div>`);
      $('.s3', g).appendChild(w2);
      let placed = 0; const cnt = { w1: 0, w2: 0, w3: 0 }, over = {};
      const upd2 = () => api.count(`РОЗКЛАДЕНО <b>${placed}</b> / 6`); upd2();
      dnd(w2, {
        drop(it, z) {
          if (it.classList.contains('used')) return;
          it.classList.add('used'); placed++; const k = z.dataset.zone; cnt[k]++;
          $('.slots', z).appendChild(el(`<i class="pop">№${it.dataset.item.slice(1)}</i>`));
          $('.cap', z).textContent = `${cnt[k]} / 2`; SFX.play('stamp');
          if (cnt[k] > 2) { z.classList.add('over'); if (!over[k]) { over[k] = 1; api.sus(1, 'Обшуки пачкою за тиждень: схоже на зачистку'); } }
          upd2(); if (placed === 6) api.done();
        },
      });
    }
  },
};

// ---------- СЦЕНА 4 ----------
SC[4] = {
  title: 'Гроші', emo: 'calm', cover: () => slice(LOC.exchange()), bg: () => LOC.exchange(),
  voice: 'Я беру відсоток з кол-центрів, фінкомпаній і обмінників. Гроші йдуть через обмінник, Камрад забирає пакунки. *Мене цікавить фінансовий результат*, а не демагогія.',
  storyNotif: { who: 'kamrad', msg: 'Пакунок забрав. Важкий цього разу.', at: 2400 },
  task: 'З\'єднай джерела з обмінником «Обмін 24», а обмінник з Камрадом: торкнись двох вузлів або протягни від одного до іншого.',
  play(g, api) {
    const N = [
      { id: 'cc', t: 'src', n: 'Кол-центри', s: '10% з точки', x: 70, y: .22 },
      { id: 'fin', t: 'src', n: 'Фінкомпанії', s: 'кредити онлайн', x: 70, y: .5 },
      { id: 'obm', t: 'src', n: 'Обмінники', s: 'щотижня', x: 70, y: .78 },
      { id: 'hub', t: 'hub', n: 'Обмін 24', x: 200, y: .5 },
      { id: 'kam', t: 'kam', n: 'Камрад', s: 'пакунки', x: 322, y: .5 },
      { id: 'card', t: 'trap', n: 'Переказ на картку', x: 236, y: .1 },
      { id: 'cab', t: 'trap', n: 'Готівка в кабінет', x: 236, y: .9 },
    ];
    g.innerHTML = `<div class="s4"><svg class="lines"></svg>${N.map(n => `<div class="node ${n.t}" data-id="${n.id}">${n.t === 'kam' ? `<div class="pic">${SIDE.kamrad()}</div>` : ''}<div>${n.n}${n.s ? `<small>${n.s}</small>` : ''}</div></div>`).join('')}</div>`;
    const box = $('.s4', g), svg = $('svg.lines', g);
    const links = []; const burned = {}; let sel = null, ok = 0;
    const pos = id => { const n = N.find(x => x.id === id); return [n.x, n.y * box.clientHeight]; };
    const lay = () => {
      const H = box.clientHeight;
      N.forEach(n => { const e = $(`[data-id="${n.id}"]`, box); e.style.left = n.x + 'px'; e.style.top = Math.max(32, Math.min(H - 32, n.y * H)) + 'px'; });
      svg.setAttribute('viewBox', `0 0 390 ${H}`);
      svg.innerHTML = `<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e3a33b"/></marker></defs>` + links.map(([a, b, bad]) => {
        const [x1, y1] = pos(a), [x2, y2] = pos(b); const yy1 = Math.max(32, Math.min(H - 32, y1)), yy2 = Math.max(32, Math.min(H - 32, y2));
        return `<path d="M${x1} ${yy1} L${x2} ${yy2}" stroke="${bad ? '#d63b30' : '#e3a33b'}" stroke-width="${bad ? 2.5 : 3}" stroke-dasharray="${bad ? '5 4' : '8 5'}" fill="none" marker-end="url(#ar)"><animate attributeName="stroke-dashoffset" from="26" to="0" dur="1s" repeatCount="indefinite"/></path>`;
      }).join('');
    };
    lay(); const ro = new ResizeObserver(lay); ro.observe(box); cleanups.push(() => ro.disconnect());
    const upd = () => api.count(`ЗВ'ЯЗКІВ <b>${ok}</b> / 4`); upd();
    const type = id => N.find(x => x.id === id).t;
    const node = id => $(`[data-id="${id}"]`, box);
    const clearSel = () => { if (sel) node(sel).classList.remove('sel'); sel = null; };
    function connect(a, b) {
      let ta = type(a), tb = type(b);
      const rank = { src: 0, hub: 1, kam: 2, trap: 3 };
      if (rank[ta] > rank[tb]) { [a, b] = [b, a]; [ta, tb] = [tb, ta]; }
      const has = links.some(l => l[0] === a && l[1] === b);
      if (has) { SFX.play('soft'); return; }
      if ((ta === 'src' && tb === 'hub') || (ta === 'hub' && tb === 'kam')) {
        links.push([a, b, 0]); ok++; node(a).classList.add('ok'); node(b).classList.add('ok'); SFX.play('ok'); haptic(); upd(); lay();
        if (ok === 4) api.done();
      } else if ((ta === 'src' || ta === 'hub') && tb === 'trap') {
        if (burned[b]) { SFX.play('soft'); return; }
        burned[b] = 1; links.push([a, b, 1]); node(b).classList.add('burn'); lay();
        api.sus(2, b === 'card' ? 'Переказ на картку: гроші зі схеми на особистому рахунку' : 'Готівка в кабінет: пакунки бачили в прокуратурі');
      } else if (ta === 'src' && tb === 'kam') { shake(node(a)); shake(node(b)); SFX.play('soft'); toast('Напряму не можна: тільки через обмінник'); }
      else { SFX.play('soft'); shake(node(b)); }
    }
    let down = null;
    listen(box, 'pointerdown', e => { const n = e.target.closest('.node'); down = n ? n.dataset.id : null; });
    listen(window, 'pointerup', e => {
      if (!down) return; const d0 = down; down = null;
      const h = document.elementFromPoint(e.clientX, e.clientY); const n = h && h.closest('.node');
      if (!n || !box.contains(n)) return;
      const id = n.dataset.id;
      if (id !== d0) { clearSel(); connect(d0, id); return; }
      if (sel && sel !== id) { const s0 = sel; clearSel(); connect(s0, id); return; }
      if (sel === id) { clearSel(); return; }
      SFX.play('click'); sel = id; n.classList.add('sel');
    });
  },
};

// ---------- СЦЕНА 5 ----------
SC[5] = {
  title: 'Чисте майно', emo: 'win',
  cover: () => `<svg viewBox="0 0 390 360" preserveAspectRatio="xMidYMid slice"><rect width="390" height="360" fill="#14110c"/><rect x="40" y="40" width="310" height="280" fill="#1e1a12"/>
    <g transform="translate(70 70) scale(1.4)">${ITEMS.fop.replace(/<\/?svg[^>]*>/g, '')}</g><g transform="translate(200 120) scale(1.2) rotate(8 60 60)">${ITEMS.cash.replace(/<\/?svg[^>]*>/g, '')}</g>
    <g transform="translate(150 230)">${DRAW.plane.replace(/<\/?svg[^>]*>/g, '')}</g><text x="195" y="320" text-anchor="middle" font-family="JB" font-size="9" fill="#8a7a5a" letter-spacing="2">ВСЕ НЕ НА МЕНЕ</text></svg>`,
  voice: 'На себе я нічого не записую. Музі, її мамі, її сестрі відкриваємо ФОПи і проганяємо суми через них. Батьки дружини "привезли гроші з-за кордону". А ще є *компанія в Америці*: через неї платимо за квартири, які ще будуються.',
  task: 'Розклади 10 пачок: у кожного ФОПа є ліміт. Що не влазить, відправ через компанію в Америці.',
  play(g, api) {
    const R = [
      { id: 'muza', n: 'Муза', tag: 'ФОП', lim: 3, pic: `<div class="pic side">${SIDE.muza()}</div>` },
      { id: 'mama', n: 'Мама Музи', tag: 'ФОП', lim: 2, pic: `<div class="pic">${DRAW.sil('M18 24 C18 10 42 10 42 24 C42 20 36 16 30 16 C24 16 18 20 18 24 Z M18 22 C14 30 18 34 20 30 Z M42 22 C46 30 42 34 40 30 Z', '#2a2230', '#9a9a9a')}</div>` },
      { id: 'sis', n: 'Сестра Музи', tag: 'ФОП', lim: 2, pic: `<div class="pic">${DRAW.sil('M18 26 C16 10 44 10 42 26 L44 46 L40 46 L38 24 C34 18 26 18 22 24 L20 46 L16 46 Z', '#2a2230', '#d9b45a')}</div>` },
      { id: 'us', n: 'Компанія в Америці', tag: 'КВАРТИРИ', lim: 99, plane: 1 },
    ];
    g.innerHTML = `<div class="s5"><div class="boss"><div class="h">${slice(FULL.kHead('win'))}</div><span class="mono">КАНЦЛЕР: НА МЕНІ НІЧОГО</span></div>
      <svg class="tree" viewBox="0 0 390 30" preserveAspectRatio="none"><path d="M195 0 V12 M52 30 V12 H338 V30 M146 12 V30 M242 12 V30" stroke="#c4231a" stroke-width="1.6" fill="none"/></svg>
      <div class="rel">${R.map(r => `<div class="rcard ${r.plane ? 'plane' : ''}" data-zone="${r.id}">${r.plane ? DRAW.plane : r.pic}<b>${r.n}</b><div class="ftag">${r.tag}</div>
        ${r.plane ? '<div class="cnt">0</div><div class="limt mono">БЕЗ ЛІМІТУ</div>' : `<div class="lim">${'<i></i>'.repeat(r.lim)}</div><div class="limt mono">ЛІМІТ ${r.lim}</div>`}</div>`).join('')}</div>
      <div class="pile">${Array.from({ length: 10 }, (_, i) => `<div class="pack" data-item="p${i}">${ITEMS.cash}</div>`).join('')}</div></div>`;
    const cnt = {}; let placed = 0;
    const upd = () => api.count(`РОЗКЛАДЕНО <b>${placed}</b> / 10`); upd();
    dnd(g, {
      drop(it, z) {
        if (it.classList.contains('used')) return;
        const r = R.find(x => x.id === z.dataset.zone); it.classList.add('used'); placed++;
        cnt[r.id] = (cnt[r.id] || 0) + 1; SFX.play('paper');
        if (r.plane) $('.cnt', z).textContent = cnt[r.id];
        else {
          const bars = $$('.lim i', z);
          if (cnt[r.id] <= r.lim) bars[cnt[r.id] - 1].classList.add('f');
          else { $('.lim', z).appendChild(el('<i class="x"></i>')); z.classList.add('over'); api.sus(1, `ФОП: ${r.n.toLowerCase()} перевищує ліміт оборотів`); }
        }
        z.classList.remove('pop'); void z.offsetWidth; z.classList.add('pop');
        upd(); if (placed === 10) api.done();
      },
    });
  },
};

// ---------- СЦЕНА 6 ----------
SC[6] = {
  title: 'Курорт', emo: 'win', cover: () => slice(LOC.resort()), bg: () => LOC.resort(),
  voice: 'Журналісти написали, хто насправді володіє апартаментами на Перевалі. Мене там не знайшли, пощастило. Але ризикувати не буду: *переписую апартаменти на родичку Камрада*. Їй 10%, мені дивіденди. Хай їздять туди, платять своїми картками і лишають сліди.',
  task: 'Заміни у договорі кожне «К.» на родичку Камрада і постав їй частку 10%. Потім підпиши.',
  play(g, api) {
    const F = [
      ['Об\'єкт', 'Апартаменти 12, Срібний Перевал', 0],
      ['Власник', 'К.', 1],
      ['Платник за послуги', 'К.', 1],
      ['Контактна особа', 'Родичка Камрада', 0],
      ['Картка для оплат', 'К.', 1],
      ['Ключі отримує', 'К.', 1],
    ];
    g.innerHTML = `<div class="s6"><div class="doc"><h3>ДОГОВІР КУПІВЛІ-ПРОДАЖУ</h3><div class="lsub">ЧАСТКИ В АПАРТАМЕНТАХ · СРІБНИЙ ПЕРЕВАЛ</div>
      <div class="fields">${F.map(([l, v, k], i) => `<button class="fld ${k ? 'k' : ''}" data-i="${i}"><i>${l.toUpperCase()}</i><span>${v === 'К.' ? '«К.»' : v}</span></button>`).join('')}</div>
      <div class="share"><div class="sh"><span>ЧАСТКА РОДИЧКИ КАМРАДА</span><b id="pct">100%</b></div>
      <input type="range" min="0" max="100" step="10" value="100" id="rng"><div class="ticks"><span>0</span><span>50</span><span>100</span></div></div></div></div>`;
    let fixed = 0, pct = 100;
    const upd = () => { api.count(`ЗАМІНЕНО <b>${fixed}</b> / 4 · ЧАСТКА ${pct}%`); api.done(pct === 10); };
    $$('.fld.k', g).forEach(b => b.addEventListener('click', () => {
      if (b.classList.contains('done')) return;
      b.classList.remove('k'); b.classList.add('done'); $('span', b).textContent = 'родичка Камрада'; fixed++; SFX.play('paper'); haptic(); upd();
    }));
    $$('.fld:not(.k)', g).forEach(b => b.addEventListener('click', () => { if (!b.classList.contains('done')) { shake(b); SFX.play('soft'); } }));
    const rng = $('#rng', g);
    rng.addEventListener('input', () => { pct = +rng.value; $('#pct', g).textContent = pct + '%'; rng.style.setProperty('--p', pct + '%'); if (pct === 10) SFX.play('tick'); upd(); });
    upd();
    return {
      beforeNext() {
        const miss = 4 - fixed;
        SFX.play('stamp');
        if (miss > 0) { $$('.fld.k', g).forEach(b => shake(b)); api.sus(2, `У договорі лишилось «К.»: ${miss} ${miss === 1 ? 'поле' : 'поля'} з прізвищем`); return 1600; }
        return 300;
      },
    };
  },
};

// ---------- СЦЕНА 7 ----------
SC[7] = {
  title: 'Свої люди', emo: 'win', cover: () => slice(LOC.office()), bg: () => LOC.office(),
  voice: 'Влада: це люди. Я ставлю своїх у Заріччя і Степове, серед них і родичі. У податковій свій заступник. Треба налякати боржника: дзвоню в поліцію Приморщини. Треба рішення суду: *"від трьох до п\'яти"*. Конверти беруть навіть в IT-відділі.',
  task: 'Розстав своїх людей на п\'ять посад. Родича на найпомітнішу посаду краще не ставити.',
  play(g, api) {
    const POSTS = [
      ['zar', 'Прокурор Заріччя', 'журналісти пишуть щодня', 1],
      ['step', 'Прокурор Степового', 'тихий район', 0],
      ['tax', 'Заступник у податковій', 'перевірки', 0],
      ['pol', 'Поліція Приморщини', 'налякати боржника', 0],
      ['court', 'Суддя', '"від трьох до п\'яти"', 0],
    ];
    const PPL = [['p1', 'Кузен', 'родич', 1], ['p2', 'Шурин', 'родич', 1], ['p3', 'Майор Р.', 'винен послугу', 0], ['p4', 'Однокурсник', 'винен послугу', 0], ['p5', 'Пан Л.', 'бере конверти', 0]];
    const post = ([id, n, s, v]) => `<div class="post ${v ? 'vis' : ''}" data-zone="${id}">${v ? '<span class="eye">НА ВИДУ</span>' : ''}<b>${n}</b><small>${s}</small><div class="seat"></div></div>`;
    g.innerHTML = `<div class="s7"><div class="board">${post(POSTS[0])}<div class="post king">${IC.king('#c9a25a')}<b>Шеф</b><small>грає білими</small></div>${post(POSTS[1])}${POSTS.slice(2).map(post).join('')}</div>
      <div class="tray" data-zone="tray">${PPL.map(([id, n, h, r]) => `<div class="piece ${r ? 'rel' : ''}" data-item="${id}">${IC.pawn(r ? '#ff8a80' : '#e3a33b')}<b>${n}</b><small>${h}</small></div>`).join('')}</div></div>`;
    let warned = false;
    const tray = $('.tray', g);
    const upd = () => { const n = $$('.post .piece', g).length; api.count(`РОЗСТАВЛЕНО <b>${n}</b> / 5`); api.done(n === 5); };
    upd();
    dnd(g, {
      drop(it, z) {
        if (z.dataset.zone === 'tray') { if (it.parentElement.closest('.post')) { tray.appendChild(it); SFX.play('soft'); upd(); } return; }
        const seat = $('.seat', z);
        if (seat.contains(it)) return;
        const old = $('.piece', seat); if (old) tray.appendChild(old);
        seat.appendChild(it); it.classList.remove('pop'); void it.offsetWidth; it.classList.add('pop'); SFX.play('stamp'); haptic();
        if (z.classList.contains('vis') && it.classList.contains('rel') && !warned) { warned = true; api.sus(1, 'Родич на найпомітнішій посаді: журналісти вже копають'); }
        upd();
      },
    });
  },
};

// ---------- СЦЕНА 8 ----------
SC[8] = {
  title: 'Розкіш', emo: 'win',
  cover: () => slice(SIDE.muza()),
  voice: 'Соцмережі: це зло. Там спорткар, годинники, сумки, і тепер усе треба *терміново видаляти*. А Барселона: це відрядження. Мені хороший номер, а для звіту бюджетний готель поруч.',
  task: '20 секунд: видали з профілю Музи все розкішне. Кіт і море можуть лишитися.',
  play(g, api) {
    const PO = [
      ['watch', 'Новий годинник, ну красень', 'годинник'], ['cat', 'Мурчик знову спить'], ['carkey', 'Ключі від нової ластівки', 'ключ від спорткара'], ['sea', 'Море, нарешті'],
      ['coffee', 'Кава на терасі'], ['bag', 'Сумочка, повна сюрпризів', 'сумка'], ['flowers', 'Квіти від мами'], ['mount', 'Гори кличуть'],
    ];
    g.innerHTML = `<div class="s8"><div class="phone"><div class="ph"><div class="pic">${SIDE.muza()}</div><b>muza.life</b><span class="tm" id="tm">20</span></div>
      <div class="tbar"><i id="tb"></i></div><div class="feed">${PO.map(([k, c, lux], i) => `<button class="post8" data-i="${i}"><div class="img">${lux ? ITEMS[k] : DRAW[k]}</div><div class="cap">${c}</div></button>`).join('')}</div></div></div>`;
    let left = 20000, del = 0, over = false;
    const upd = () => api.count(`ВИДАЛЕНО <b>${del}</b> / 3`); upd();
    const stop = ticker(dt => {
      left -= dt; const s = Math.max(0, Math.ceil(left / 1000));
      $('#tm', g).textContent = s; $('#tb', g).style.width = Math.max(0, left / 200) + '%'; $('.tbar', g).classList.toggle('low', left < 6000);
      if (left <= 0) end();
    });
    $$('.post8', g).forEach(b => b.addEventListener('click', () => {
      if (over) return; const p = PO[+b.dataset.i];
      if (b.classList.contains('del')) return;
      if (p[2]) { b.classList.add('del'); b.appendChild(el('<div class="stamp pop">ВИДАЛЕНО</div>')); del++; SFX.play('stamp'); haptic(); upd(); if (del === 3) end(); }
      else { shake(b); SFX.play('soft'); }
    }));
    function end() {
      if (over) return; over = true; stop();
      const missed = PO.map((p, i) => [p, i]).filter(([p, i]) => p[2] && !$(`.post8[data-i="${i}"]`, g).classList.contains('del'));
      missed.forEach(([p, i]) => { $(`.post8[data-i="${i}"]`, g).classList.add('miss'); api.sus(1, `Пост Музи лишився в мережі: ${p[2]}`); });
      after(missed.length ? 1800 : 900, receipts);
    }
    function receipts() {
      api.task('Барселона: обери чек для звіту про відрядження.');
      api.count('ЧЕК ДЛЯ ЗВІТУ');
      $('.s8', g).innerHTML = `<div class="qhead fadein">ЧЕК ДЛЯ ЗВІТУ</div><div class="rcpts fadein">
        <button class="rcpt" data-k="lux">${DRAW.lux}<b>Гранд Марина</b><small>люкс з терасою<br>2 800 €</small></button>
        <button class="rcpt" data-k="cheap">${ITEMS.receipt}<b>Готель поруч</b><small>дві зірки<br>64 €</small></button></div>`;
      $$('.rcpt', g).forEach(b => b.addEventListener('click', () => {
        if ($('.rcpt.pick', g)) return;
        b.classList.add('pick'); $$('.rcpt', g).forEach(x => { if (x !== b) x.classList.add('no'); });
        if (b.dataset.k === 'lux') api.sus(1, 'У звіті чек люксового номера за 2 800 €');
        else SFX.play('stamp');
        api.count('ЧЕК ОБРАНО'); api.done();
      }));
    }
  },
};

// ---------- СЦЕНА 9 ----------
SC[9] = {
  title: 'Точка Ч', emo: 'fear', cover: () => slice(LOC.search()), bg: () => LOC.search(),
  voice: 'Бюро прийшло на Перевал. Готуємось до точки Ч: що продати, що залишити і як пояснити все "пасивним доходом". І головне питання: *чи вже пішли запити в банки?*',
  task: '30 секунд: розсортуй майно. «Пасивний дохід» не безрозмірний: більше чотирьох речей там викликають питання.',
  play(g, api) {
    const L = [['watch', 'Годинник', 'подарунок?'], ['carkey', 'Спорткар', 'оформлений на тещу'], ['bag', 'Сумка з готівкою', 'з шафи'], ['contract', 'Апартаменти', 'частка родички'],
      ['fop', 'ФОПи родичів', 'обороти'], ['cash', 'Готівка', 'у сейфі'], ['envelope', 'Конверти', 'з IT-відділу'], ['receipt', 'Чеки з Барселони', 'відрядження'], ['phone', 'Телефон Флеша', 'листування']];
    g.innerHTML = `<div class="s9"><div class="tline mono"><span>ДО ТОЧКИ Ч</span><b id="tm">30</b></div><div class="tbar"><i id="tb"></i></div>
      <div class="arena" id="arena"></div>
      <div class="bins">${[['sell', 'Продати', ''], ['keep', 'Залишити', ''], ['pas', 'Пасивний дохід', 'pas']].map(([k, n, c]) => `<div class="bin ${c}" data-zone="${k}"><h4>${n}</h4><div class="cap mono">${k === 'pas' ? '0 / 4' : '0'}</div><div class="got"></div></div>`).join('')}</div></div>`;
    let i = 0, left = 30000, over = false; const cnt = { sell: 0, keep: 0, pas: 0 }; let warned = false;
    const upd = () => api.count(`РОЗСОРТОВАНО <b>${i}</b> / ${L.length}`); upd();
    const show = () => { const [k, n, s] = L[i]; $('#arena', g).innerHTML = `<div class="loot" data-item="${k}">${ITEMS[k]}<b>${n}</b><small>${s}</small></div>`; };
    show();
    const put = (k, z) => {
      const key = z.dataset.zone; cnt[key]++;
      $('.got', z).appendChild(el(`<i class="pop">${ITEMS[k]}</i>`));
      $('.cap', z).textContent = key === 'pas' ? `${cnt.pas} / 4` : cnt[key];
      if (key === 'pas' && cnt.pas > 4) { z.classList.add('over'); if (!warned) { warned = true; api.sus(1, '«Пасивний дохід» більший за всі зарплати: Бюро рахує'); } }
    };
    const dd = dnd(g, {
      drop(it, z) { if (over || !it.classList.contains('loot')) return; put(it.dataset.item, z); SFX.play('paper'); haptic(); i++; upd(); if (i >= L.length) end(); else show(); },
      zoneTap(z) { const it = $('.loot', g); if (it) this.drop(it, z); },
    });
    const stop = ticker(dt => {
      if (over) return; left -= dt;
      $('#tm', g).textContent = Math.max(0, Math.ceil(left / 1000)); $('#tb', g).style.width = Math.max(0, left / 300) + '%'; $('.tbar', g).classList.toggle('low', left < 8000);
      if (left <= 0) { const keep = $('[data-zone="keep"]', g); while (i < L.length) { put(L[i][0], keep); i++; } upd(); end(); }
    });
    function end() {
      if (over) return; over = true; stop(); dd.clear();
      $('#arena', g).innerHTML = '';
      after(500, () => {
        notify('flesh', 'Запити в банки пішли тиждень тому.', { stay: true });
        setEmo('fear'); SFX.play('drone'); haptic('err');
        after(2600, () => runEnding('Слідство<br><span>триває</span>'));
      });
    }
  },
};

})();
