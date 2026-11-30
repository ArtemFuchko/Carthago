// «Слідство триває»: наративна гра для Telegram Mini App. DOM + inline SVG, без рушія.
// Шаблони персонажів і локацій: assets/*.js (копії з design/).
'use strict';
const EYE_Y = { kantsler: 177, kryminal: 174, meksykanets: 173, konsultant: 182 };
function barred(svg, k) { const y = EYE_Y[k] || 176; return svg.replace(/<\/svg>\s*$/, `<rect x="112" y="${y - 16}" width="176" height="32" fill="#060606" transform="rotate(-2 200 ${y})"/></svg>`); }
const tg = window.Telegram && window.Telegram.WebApp;
try { tg.ready(); tg.expand(); if (tg.disableVerticalSwipes) tg.disableVerticalSwipes(); } catch (e) {}
try { if (tg.isVersionAtLeast && tg.isVersionAtLeast('6.1')) { tg.setHeaderColor('#0e1013'); tg.setBackgroundColor('#0e1013'); } } catch (e) {}

const GAME_LINK = 'https://t.me/carthago_game_bot/game';
const PAGES_LINK = 'https://artemfuchko.github.io/carthago/';
const W = 390;
let S = 1, HL = 844;
const root = document.getElementById('root');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
function el(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
const slice = svg => svg.replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ');

// ---------- розмір: логічна ширина 390, висота адаптивна ----------
function insets() {
  let t = 0, b = 0;
  try { t = ((tg.safeAreaInset && tg.safeAreaInset.top) || 0) + ((tg.contentSafeAreaInset && tg.contentSafeAreaInset.top) || 0); b = (tg.safeAreaInset && tg.safeAreaInset.bottom) || 0; } catch (e) {}
  return { t: Math.min(110, t), b: Math.min(60, b) };
}
function fit() {
  const iw = window.innerWidth, ih = window.innerHeight;
  S = iw / W;
  if (iw > 560) S = Math.min(iw / W, ih / 780);
  if (ih / S < 600) S = ih / 600;
  HL = ih / S;
  const left = Math.max(0, (iw - W * S) / 2);
  root.style.height = HL + 'px';
  root.style.transform = `translateX(${left}px) scale(${S})`;
  const ins = insets();
  root.style.setProperty('--ti', ins.t / S + 'px');
  root.style.setProperty('--bi', ins.b / S + 'px');
  if (onFit) onFit();
}
let onFit = null;
window.addEventListener('resize', () => setTimeout(fit, 60));
window.addEventListener('orientationchange', () => setTimeout(fit, 300));
try { tg && tg.onEvent && ['viewportChanged', 'fullscreenChanged', 'safeAreaChanged', 'contentSafeAreaChanged'].forEach(e => tg.onEvent(e, () => setTimeout(fit, 60))); } catch (e) {}
const toLogical = (cx, cy) => { const r = root.getBoundingClientRect(); return [(cx - r.left) / S, (cy - r.top) / S]; };

// ---------- збереження ----------
const KEY = 'slidstvo_v1';
const SAVE = { best: {}, done: {}, run: null, sound: true, t: 0 };
function mergeSave(o) { if (o && typeof o === 'object' && (+o.t || 0) >= SAVE.t) Object.assign(SAVE, o); }
function persist() {
  SAVE.t = Date.now(); const s = JSON.stringify(SAVE);
  try { localStorage.setItem(KEY, s); } catch (e) {}
  try { if (tg && tg.CloudStorage && tg.isVersionAtLeast && tg.isVersionAtLeast('6.9')) tg.CloudStorage.setItem(KEY, s, () => {}); } catch (e) {}
}
function loadSave(cb) {
  try { mergeSave(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch (e) {}
  let fin = false; const go = () => { if (!fin) { fin = true; cb(); } };
  setTimeout(go, 1500);
  try {
    if (tg && tg.CloudStorage && tg.isVersionAtLeast && tg.isVersionAtLeast('6.9'))
      tg.CloudStorage.getItem(KEY, (err, v) => { try { if (!err && v) mergeSave(JSON.parse(v)); } catch (e) {} go(); });
    else go();
  } catch (e) { go(); }
}

// ---------- поділитися ----------
const ME = (() => { try { return (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || null; } catch (e) { return null; } })();
function share(text) {
  const base = GAME_LINK.includes('<') ? PAGES_LINK : GAME_LINK;
  const url = base + (ME && ME.id && !GAME_LINK.includes('<') ? '?startapp=ref_' + ME.id : '');
  try { if (tg && tg.openTelegramLink && tg.initData) { tg.openTelegramLink('https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(text)); return; } } catch (e) {}
  try { if (navigator.share) { navigator.share({ text, url }).catch(() => {}); return; } } catch (e) {}
  try { navigator.clipboard.writeText(text + ' ' + url); toast('Посилання скопійовано'); } catch (e) {}
}

// ---------- звук (синтез) ----------
const SFX = {
  ctx: null,
  unlock() { try { if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)(); if (this.ctx.state === 'suspended') this.ctx.resume(); } catch (e) {} },
  tone(f0, f1, dur, type = 'sine', vol = 0.1, delay = 0) {
    if (!SAVE.sound || !this.ctx) return;
    try {
      const c = this.ctx, t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.02);
    } catch (e) {}
  },
  noise(dur, vol, delay = 0, freq = 180) {
    if (!SAVE.sound || !this.ctx) return;
    try {
      const c = this.ctx, n = Math.floor(c.sampleRate * dur), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + delay;
      s.buffer = b; f.type = 'lowpass'; f.frequency.value = freq; g.gain.value = vol; s.connect(f).connect(g).connect(c.destination); s.start(t);
    } catch (e) {}
  },
  play(k) {
    switch (k) {
      case 'click': this.tone(520, 480, 0.05, 'square', 0.035); break;
      case 'ok': [587, 880].forEach((f, i) => this.tone(f, f, 0.12, 'triangle', 0.07, i * 0.07)); break;
      case 'soft': this.tone(220, 180, 0.12, 'triangle', 0.06); break;
      case 'wrong': this.tone(180, 90, 0.35, 'sawtooth', 0.06); this.noise(0.25, 0.25, 0, 300); break;
      case 'notif': this.tone(988, 988, 0.07, 'sine', 0.06); this.tone(1318, 1318, 0.12, 'sine', 0.05, 0.08); break;
      case 'stamp': this.noise(0.12, 0.6, 0, 900); this.tone(110, 60, 0.12, 'square', 0.05); break;
      case 'paper': this.noise(0.18, 0.18, 0, 2400); break;
      case 'knock': [0, 0.28, 0.56].forEach(d => { this.tone(95, 50, 0.16, 'sine', 0.5, d); this.noise(0.08, 0.9, d, 400); }); break;
      case 'tick': this.tone(1500, 1500, 0.02, 'square', 0.015); break;
      case 'drone': this.tone(70, 55, 3.2, 'sawtooth', 0.04); this.tone(104, 98, 3.2, 'sine', 0.06); break;
    }
  },
};
['pointerdown', 'touchstart', 'keydown'].forEach(ev => window.addEventListener(ev, () => SFX.unlock(), { passive: true }));
function haptic(kind) { try { if (kind === 'err') tg.HapticFeedback.notificationOccurred('error'); else if (kind === 'ok') tg.HapticFeedback.notificationOccurred('success'); else tg.HapticFeedback.impactOccurred('light'); } catch (e) {} }

// ---------- годинник гри (зупиняється на паузі) ----------
const CLK = { paused: false, t: 0, last: performance.now(), timers: [], tickers: [] };
function loop(now) {
  const dt = Math.min(100, now - CLK.last); CLK.last = now;
  if (!CLK.paused) {
    CLK.t += dt;
    const due = CLK.timers.filter(x => x.at <= CLK.t); CLK.timers = CLK.timers.filter(x => x.at > CLK.t);
    due.forEach(x => { try { x.fn(); } catch (e) { console.error(e); } });
    CLK.tickers.slice().forEach(f => { try { f(dt); } catch (e) { console.error(e); } });
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
const after = (ms, fn) => { const x = { at: CLK.t + ms, fn }; CLK.timers.push(x); return x; };
const ticker = f => { CLK.tickers.push(f); return () => { CLK.tickers = CLK.tickers.filter(g => g !== f); }; };
let cleanups = [];
function listen(t, ev, fn, o) { t.addEventListener(ev, fn, o); cleanups.push(() => t.removeEventListener(ev, fn, o)); }
function resetWorld() { cleanups.forEach(f => f()); cleanups = []; CLK.timers = []; CLK.tickers = []; CLK.paused = false; onFit = null; }

function toast(msg, ms = 1800) {
  $$('.toast', root).forEach(t => t.remove());
  const t = el(`<div class="toast">${msg}</div>`); root.appendChild(t); setTimeout(() => t.remove(), ms);
}
function shake(e) { if (!e) return; e.classList.remove('shake'); void e.offsetWidth; e.classList.add('shake'); }
function screen(id, html) {
  resetWorld(); root.innerHTML = ''; const s = el(`<div class="scr" id="${id}">${html}<div class="vign"></div><div class="grain"></div></div>`); root.appendChild(s); return s;
}
function tap(e, fn) { e.addEventListener('click', ev => { SFX.play('click'); fn(ev); }); }

// ---------- іконки ----------
const IC = {
  snd: on => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#cfc8b8" stroke-width="2"><path d="M4 9v6h4l5 4V5L8 9z"/>${on ? '<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>' : '<path d="M16 9l6 6M22 9l-6 6"/>'}</svg>`,
  lock: `<svg class="lock" width="14" height="16" viewBox="0 0 14 16" fill="none" stroke="#cfc8b8" stroke-width="1.8"><rect x="1.5" y="7" width="11" height="8" rx="1"/><path d="M4 7V5a3 3 0 0 1 6 0v2"/></svg>`,
  share: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#cfc8b8" stroke-width="2"><path d="M4 12h16M12 4l8 8-8 8"/></svg>`,
  pause: `<svg width="12" height="14"><rect x="1" y="1" width="3.5" height="12" fill="#cfc8b8"/><rect x="7.5" y="1" width="3.5" height="12" fill="#cfc8b8"/></svg>`,
  back: `<svg width="16" height="14" viewBox="0 0 16 14" fill="none" stroke="#cfc8b8" stroke-width="2"><path d="M15 7H2M7 1L1 7l6 6"/></svg>`,
  arrow: c => `<svg width="14" height="12" viewBox="0 0 14 12" fill="none" stroke="${c}" stroke-width="2"><path d="M0 6h12M7 1l5 5-5 5"/></svg>`,
  pawn: c => `<svg viewBox="0 0 22 24"><circle cx="11" cy="5" r="4" fill="${c}"/><path d="M7 10h8l-1.5 7h-5z M4 20h14l1 3H3z" fill="${c}"/></svg>`,
  king: c => `<svg viewBox="0 0 22 26" width="26" height="30"><path d="M10 0h2v3h3v2h-3v3h-2V5H7V3h3z M6 9h10l-2 9H8z M3 20h16l1 4H2z" fill="${c}"/></svg>`,
};

// ---------- справи (меню) ----------
const CHARS = [
  { k: 'kantsler', n: 'Канцлер', r: 'ПРОКУРОР · «ІМПЕРІЯ»', c: '#e3a33b', nc: '#b0731a', all: 9, tag: 'СПРАВА 01' },
  { k: 'kryminal', n: 'Кримінал', r: 'БРАТВА · «ПОСЕРЕДНИК»', c: '#d63b30', nc: '#b52a20', all: 10, tag: 'СПРАВА 02' },
  { k: 'meksykanets', n: 'Мексиканець', r: 'БІЗНЕСМЕН · «ЦИФРИ»', c: '#3fbf7f', nc: '#23875a', all: 8, tag: 'СПРАВА 03' },
  { k: 'konsultant', n: 'Консультант', r: 'ПОЛІЦЕЙСЬКИЙ · «ДВІ СЛУЖБИ»', c: '#4c8ddb', nc: '#2c63a8', all: 7, tag: 'СПРАВА 04' },
];
const starsHtml = n => `${'<span style="color:#c98a1c">★</span>'.repeat(n)}${'☆'.repeat(3 - n)}`;

function showMenu() {
  const s = screen('menu', `
  <svg class="mapbg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice"><g stroke="#9fb3c8" fill="none" stroke-width="1">
    <path d="M-10 520 C80 470 140 560 230 500 S360 420 410 470" stroke-width="14" stroke="#4d6a85" opacity=".6"/>
    <path d="M0 120 L390 180 M0 300 L390 250 M60 0 L120 844 M250 0 L300 844 M0 700 L390 640 M170 0 L150 844 M330 0 L360 844 M0 420 L390 400"/>
    <path d="M0 200 L390 220 M0 600 L390 580 M30 0 L60 844 M210 0 L200 844" stroke-width=".5"/></g></svg>
  <div class="head">
    <div class="case mono">КРИМІНАЛЬНЕ ПРОВАДЖЕННЯ № 52017-0914</div>
    <div class="title">Слідство<br><span class="t2">триває</span></div>
    <div class="stamp">ТАЄМНО</div>
    <div class="sub">Четверо людей. Одна схема.<br>Обери, чию історію пройти.</div>
  </div>
  <svg class="strings"><g stroke="#c4231a" stroke-width="1.6" fill="none" opacity=".9" id="str"></g></svg>
  <div class="grid" id="grid">${CHARS.map(c => { c.play = !!CH[c.k];
    const done = c.play ? (SAVE.done[c.k] || 0) : 0, st = c.play ? (SAVE.best[c.k] || 0) : 0;
    const fresh = c.play && !done;
    return `<div class="card ${c.play ? '' : 'soon'}" data-k="${c.k}"><div class="pin"></div>
      <div class="photo">${barred(AV[c.k](), c.k)}<div class="tag">${c.tag}</div>${c.play ? '' : '<div class="soonst">СКОРО</div>'}</div>
      ${fresh ? '<div class="new">НОВЕ</div>' : ''}
      <div class="nick" style="color:${c.nc}">${c.n}</div><div class="role">${c.r}</div>
      <div class="prog"><div class="segs">${Array.from({ length: c.all }, (_, j) => `<i style="${j < done ? 'background:' + c.c : ''}"></i>`).join('')}</div>
      <div class="stars">${starsHtml(st)}</div></div></div>`;
  }).join('')}</div>
  <div class="bottom">
    <button class="btn sq ${SAVE.sound ? '' : 'off'}" id="snd" aria-label="Звук">${IC.snd(SAVE.sound)}</button>
    <button class="btn wide" id="board">${IC.lock}Дошка зв'язків</button>
    <button class="btn sq" id="shr" aria-label="Поділитися">${IC.share}</button>
  </div>
  <div class="foot mono">Твір художній. Персонажі та події вигадані.</div>`);
  $$('.card', s).forEach(c => tap(c, () => {
    if (CH[c.dataset.k]) showIntro(c.dataset.k);
    else { shake(c); haptic(); toast('Справа ще засекречена. Скоро.'); }
  }));
  tap($('#snd', s), () => { SAVE.sound = !SAVE.sound; persist(); $('#snd', s).innerHTML = IC.snd(SAVE.sound); if (SAVE.sound) SFX.play('ok'); });
  tap($('#board', s), () => { shake($('#board', s)); toast('Дошка відкриється, коли пройдеш усі справи'); });
  tap($('#shr', s), () => share('«Слідство триває»: чотири справи, одна схема. Дізнайся, що знає Бюро.'));
  const lay = () => {
    const head = $('.head', s), grid = $('#grid', s);
    const top = head.offsetTop + head.offsetHeight + 24;
    const bottomRes = 26 + 46 + 18 + (parseFloat(getComputedStyle(root).getPropertyValue('--bi')) || 0);
    const avail = HL - top - bottomRes;
    const ph = Math.max(70, Math.min(140, (avail - 16 - 2 * 74) / 2));
    grid.style.setProperty('--ph', ph + 'px');
    const used = 2 * (ph + 74) + 16;
    grid.style.top = (top + Math.max(0, (avail - used) * 0.35)) + 'px';
    const pins = $$('.pin', s).map(p => { const r = p.getBoundingClientRect(); const [x, y] = toLogical(r.left + r.width / 2, r.top + r.height / 2); return [x, y]; });
    const [a, b, c, d] = pins;
    const q = (p, r, dx, dy) => `<path d="M${p[0]} ${p[1]} Q${(p[0] + r[0]) / 2 + dx} ${(p[1] + r[1]) / 2 + dy} ${r[0]} ${r[1]}"/>`;
    $('#str', s).innerHTML = q(a, b, 0, 28) + q(a, c, -20, 0) + q(b, c, 0, 0) + q(b, d, 10, 0) + q(c, d, 0, 20);
    $('.strings', s).setAttribute('viewBox', `0 0 390 ${HL}`);
  };
  onFit = lay; requestAnimationFrame(lay);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if ($('#menu')) lay(); });
}

// ---------- інтро глави ----------
function showIntro(k) {
  CC = CH[k];
  const run = SAVE.run && SAVE.run.ch === k && SAVE.run.scene > 1 ? SAVE.run : null;
  const best = SAVE.best[k] || 0;
  const s = screen('intro', `
    <button class="round back" id="bk" aria-label="Назад">${IC.back}</button>
    <div class="case mono">${CC.caseLine}</div><div class="sp0"></div>
    <div class="pol"><div class="photo">${barred(CC.heroPic(), CC.heroKey)}</div>
      <div class="cap" style="color:${CC.nameColor}">${CC.cap}</div><div class="role mono">${CC.role} · ${CC.count}${best ? ' · НАЙКРАЩЕ ' + '★'.repeat(best) : ''}</div></div>
    <div class="chapt" style="color:${CC.color}">${CC.arc}</div>
    <div class="lead">${CC.lead}</div>
    <div class="rules mono">Кожна помилка додає <b>ПІДОЗРУ</b> і лишає слід. Програти не можна, але в кінці побачиш, <b>що знає Бюро</b>.</div>
    <div class="sp"></div>
    ${run ? `<button class="bigbtn" id="go">ПРОДОВЖИТИ · СЦЕНА ${run.scene} ${IC.arrow('#17181b')}</button>
      <div class="btnrow"><button class="bigbtn ghost" id="new">З ПОЧАТКУ</button></div>`
      : `<button class="bigbtn" id="go">ПОЧАТИ ${IC.arrow('#17181b')}</button>`}`);
  tap($('#bk', s), showMenu);
  tap($('#go', s), () => { if (run) { RUN = { sus: run.sus, ev: run.ev.slice() }; startScene(run.scene); } else newRun(); });
  if (run) tap($('#new', s), newRun);
  const lay = () => { const ph = $('.pol .photo', s); ph.style.height = Math.max(90, Math.min(240, HL - 560)) + 'px'; };
  onFit = lay; lay();
}
let RUN = { sus: 0, ev: [] };
function newRun() { RUN = { sus: 0, ev: [] }; startScene(1); }

// ---------- глави (дані сцен у ch1.js, ch2.js) ----------
const NAMES = { flesh: 'ФЛЕШ', muza: 'МУЗА', kamrad: 'КАМРАД', shef: 'ШЕФ', prais: 'ПРАЙС', akim: 'АКІМ', pasha: 'ПАША', bokser: 'БОКСЕР', meks: 'МЕКСИКАНЕЦЬ', kons: 'КОНСУЛЬТАНТ', narr: 'ДИКТОР' };
const CH = {};
function chapter(k, o) { CH[k] = Object.assign({ k, scenes: {} }, o); return CH[k]; }
let CC = null;    // поточна глава
let CUR = null;   // поточна сцена: { n, def, phase, game, typing ... }

function susBar(n) { return Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join(''); }

function startScene(n) {
  const def = CC.scenes[n];
  SAVE.run = { ch: CC.k, scene: n, sus: RUN.sus, ev: RUN.ev.slice() }; persist();
  const s = screen('scene', `
    <div class="hdr">
      <div class="top"><button class="round" id="pz" aria-label="Пауза">${IC.pause}</button>
        <div class="chap"><b>${CC.hero}</b> <span class="mono">${CC.arc} · СЦЕНА ${n} / ${CC.n} · ${def.title.toUpperCase()}</span></div></div>
      <div class="sus"><span class="lbl mono">ПІДОЗРА</span><div class="bar" id="susbar">${susBar(RUN.sus)}</div></div>
    </div>
    <div class="stage" id="stage"><div class="cover">${def.cover()}</div><div class="notifs" id="notifs"></div></div>
    <div class="panel" id="panel">
      <div class="ava" id="ava"></div>
      <div class="who"><b>${CC.hero}</b><span class="mono" id="whos">ГОЛОС</span></div>
      <div class="say" id="say"></div>
      <div class="task"><div class="k">ДІЯ</div><div class="t" id="task">${def.task}</div></div>
      <div class="row"><div class="count mono" id="count">ТОРКНИСЬ ТЕКСТУ, ЩОБ ПРОПУСТИТИ</div><button class="go" id="go">ДО СПРАВИ ${IC.arrow('#e9e2d2')}</button></div>
    </div>`);
  s.style.setProperty('--cc', CC.color);
  CUR = { n, def, phase: 'story', game: null, emo: def.emo, ready: false, s };
  setEmo(def.emo);
  // друкарська машинка
  const segs = []; def.voice.split('*').forEach((t, i) => segs.push({ t, em: i % 2 === 1 }));
  const total = segs.reduce((a, x) => a + x.t.length, 0);
  let k = 0;
  const render = () => {
    let left = Math.floor(k), a = '', b = '';
    segs.forEach(x => {
      const shown = x.t.slice(0, Math.max(0, left)), rest = x.t.slice(Math.max(0, left)); left -= x.t.length;
      if (shown) a += x.em ? `<em>${shown}</em>` : shown;
      if (rest) b += x.em ? `<em>${rest}</em>` : rest;
    });
    $('#say').innerHTML = a + `<span class="rest">${b}</span>`;
  };
  render(); CUR.typing = true;
  let lastTick = 0;
  const stopType = ticker(dt => {
    if (!CUR.typing) return;
    k += dt / 24; if (k - lastTick > 6) { lastTick = k; SFX.play('tick'); }
    if (k >= total) { k = total; endType(); }
    render();
  });
  const endType = () => { k = total; CUR.typing = false; render(); stopType(); $('#count').innerHTML = ''; if (CUR.phase === 'story') $('#go').classList.add('ready'); };
  tap($('#say'), () => { if (CUR.typing) endType(); });
  tap($('#go'), () => {
    if (CUR.phase === 'story') { if (CUR.typing) endType(); else enterPlay(); }
    else if (CUR.phase === 'play' && CUR.ready) finishScene();
  });
  // дотик до ілюстрації в фазі історії: дочитати текст або одразу почати гру (і передати дотик у гру)
  $('#stage').addEventListener('click', e => {
    if (CUR.phase !== 'story') return;
    if (CUR.typing) { endType(); return; }
    SFX.play('click'); const hit = e.target.closest && e.target.closest('.cover [data-id]'); enterPlay(hit ? hit.dataset.id : null);
  });
  tap($('#pz'), pauseGame);
  listen(document, 'visibilitychange', () => { if (document.hidden && !$('.overlay')) pauseGame(); });
  if (def.prelude) { const b = el(`<div class="blackout"><span class="mono">${def.prelude}</span></div>`); $('#stage').appendChild(b); after(2600, () => { b.classList.add('off'); setTimeout(() => b.remove(), 900); }); }
  if (def.storyNotif) after(def.storyNotif.at || 900, () => notify(def.storyNotif.who, def.storyNotif.msg, { stay: true, from: def.storyNotif.from }));
}
function setEmo(e) { CUR.curEmo = e; $('#ava').innerHTML = slice(CC.head(e)); }
function angry() {
  setEmo('angry'); $('#ava').classList.add('bad');
  if (CUR.emoT) CUR.emoT.fn = () => {};
  CUR.emoT = after(1700, () => { if (CUR) { setEmo(CUR.emo); $('#ava') && $('#ava').classList.remove('bad'); } });
}
function enterPlay(pt) {   // pt: data-id елемента обкладинки, якого торкнулись
  const st = $('#stage');
  CUR.phase = 'play';
  const go = $('#go'); go.classList.remove('ready'); go.innerHTML = `ДАЛІ ${IC.arrow('#e9e2d2')}`;
  $('#panel').classList.add('compact'); $('#whos').textContent = 'ДІЯ';
  $('#count').innerHTML = '';
  $$('.notif', st).forEach(x => x.remove());
  st.querySelector('.cover').remove();
  if (CUR.def.bg) st.insertBefore(el(`<div class="bgloc">${slice(CUR.def.bg())}</div>`), st.firstChild);
  const g = el('<div class="game fadein"></div>'); st.insertBefore(g, $('#notifs'));
  $('#go').disabled = true;
  requestAnimationFrame(() => {
    CUR.game = CUR.def.play(g, API) || {};
    // той самий елемент (напр. точка на карті) отримує дотик, зроблений ще в фазі історії
    const h = pt && g.querySelector(`[data-id="${pt}"]`);
    if (h) h.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  });
}
const API = {
  count(h) { $('#count').innerHTML = h; },
  task(t) { const x = $('#task'); x.textContent = t; x.parentNode.classList.remove('pop'); void x.offsetWidth; x.parentNode.classList.add('pop'); },
  done(on = true) { CUR.ready = on; const g = $('#go'); g.disabled = !on; g.classList.toggle('ready', on); if (on) { SFX.play('ok'); haptic('ok'); } },
  sus(n, text) {
    const before = RUN.sus; RUN.sus += n;
    const ex = RUN.ev.find(e => e.s === CUR.n && e.t === text);
    if (ex) { ex.x = (ex.x || 1) + 1; ex.n += n; } else RUN.ev.push({ s: CUR.n, t: text, n });
    $('#susbar').innerHTML = susBar(RUN.sus);
    $$('#susbar i', root).forEach((x, i) => { if (i >= before && i < RUN.sus) x.classList.add('flash'); });
    SFX.play('wrong'); haptic('err'); angry();
    toast(`ПІДОЗРА +${n}: ${text}`, 2200);
  },
  emo: setEmo,
  notify: (...a) => notify(...a),
};
let clockMin = 134;
function notify(who, msg, o = {}) {
  const box = $('#notifs'); if (!box) return null;
  const items = $$('.notif', box); if (items.length >= 2) items[0].remove();
  clockMin += 1 + Math.floor(Math.random() * 3);
  const tm = `${String(Math.floor(clockMin / 60) % 24).padStart(2, '0')}:${String(clockMin % 60).padStart(2, '0')}`;
  const pic = who === 'hero' ? `<div class="pic head">${slice(CC.head('calm'))}</div>` : who === 'narr' ? '' : `<div class="pic">${SIDE[who]()}</div>`;
  const n = el(`<div class="notif ${who === 'narr' ? 'nopic' : ''}"><${'div'} class="from mono"><span>${o.from || NAMES[who]}</span><span style="color:#777">${tm}</span></div><div class="msg">${msg}</div>${pic}</div>`);
  box.appendChild(n); SFX.play('notif'); haptic();
  if (!o.stay) after(o.ms || 4200, () => { n.classList.add('out'); setTimeout(() => n.remove(), 320); });
  return n;
}
function finishScene() {
  const g = CUR.game || {};
  const go = () => {
    const n = CUR.n;
    SAVE.done[CC.k] = Math.max(SAVE.done[CC.k] || 0, n);
    if (n < CC.n) { SAVE.run = { ch: CC.k, scene: n + 1, sus: RUN.sus, ev: RUN.ev.slice() }; persist(); startScene(n + 1); }
    else showFinal();
  };
  CUR.ready = false; $('#go').disabled = true;
  const d = g.beforeNext ? g.beforeNext() : 0;
  if (d) after(d, go); else go();
}
function pauseGame() {
  if ($('.overlay', root)) return;
  CLK.paused = true;
  const o = el(`<div class="overlay"><h2>ПАУЗА</h2>
    <button class="bigbtn" id="res">ПРОДОВЖИТИ</button>
    <button class="bigbtn ghost" id="psnd">ЗВУК: ${SAVE.sound ? 'УВІМК' : 'ВИМК'}</button>
    <button class="bigbtn ghost" id="restart">СЦЕНА З ПОЧАТКУ</button>
    <button class="bigbtn ghost" id="menu">ДО МЕНЮ</button></div>`);
  root.appendChild(o);
  tap($('#res', o), () => { o.remove(); CLK.paused = false; });
  tap($('#psnd', o), () => { SAVE.sound = !SAVE.sound; persist(); $('#psnd', o).textContent = 'ЗВУК: ' + (SAVE.sound ? 'УВІМК' : 'ВИМК'); });
  tap($('#restart', o), () => { const r = SAVE.run; RUN = { sus: r.sus, ev: r.ev.slice() }; startScene(r.scene); });
  tap($('#menu', o), () => { CUR = null; showMenu(); });
}

// ---------- перетягування або дотик ----------
// items: [data-item]; zones: [data-zone]. Тягни предмет у зону, або торкнись предмета, потім зони.
function dnd(box, o) {
  let sel = null, d = null;
  const clearSel = () => { if (sel) sel.classList.remove('sel'); sel = null; $$('.zone-hint', box).forEach(z => z.classList.remove('zone-hint')); };
  const select = it => { clearSel(); sel = it; it.classList.add('sel'); $$('[data-zone]', box).forEach(z => z.classList.add('zone-hint')); };
  listen(box, 'pointerdown', e => {
    const it = e.target.closest('[data-item]'); if (!it || it.classList.contains('used') || it.dataset.lock) return;
    d = { it, x0: e.clientX, y0: e.clientY, moved: false, ghost: null };
  });
  listen(window, 'pointermove', e => {
    if (!d) return;
    if (!d.moved && Math.hypot(e.clientX - d.x0, e.clientY - d.y0) > 9) {
      d.moved = true; clearSel();
      const r = d.it.getBoundingClientRect();
      d.w = r.width / S; d.h = r.height / S;
      d.ghost = d.it.cloneNode(true); d.ghost.classList.add('dghost'); d.ghost.classList.remove('sel');
      d.ghost.style.width = d.w + 'px'; d.ghost.style.height = d.h + 'px'; d.ghost.style.margin = 0;
      root.appendChild(d.ghost); d.it.classList.add('lift');
    }
    if (d.moved) { const [x, y] = toLogical(e.clientX, e.clientY); d.ghost.style.left = (x - d.w / 2) + 'px'; d.ghost.style.top = (y - d.h * 0.7) + 'px'; }
  });
  const up = e => {
    if (!d) return; const cur = d; d = null;
    if (cur.moved) {
      cur.ghost.remove(); cur.it.classList.remove('lift');
      const hit = document.elementFromPoint(e.clientX, e.clientY);
      const z = hit && hit.closest('[data-zone]');
      if (z && box.contains(z)) o.drop(cur.it, z); else SFX.play('soft');
      return;
    }
    // дотик
    const inZone = cur.it.parentElement && cur.it.parentElement.closest('[data-zone]');
    if (sel && sel !== cur.it && inZone) { const s0 = sel; clearSel(); o.drop(s0, inZone); return; }
    if (o.tapItem && o.tapItem(cur.it)) return;
    if (o.auto) { o.drop(cur.it, o.auto()); return; }
    if (sel === cur.it) clearSel(); else { SFX.play('click'); select(cur.it); }
  };
  listen(window, 'pointerup', up);
  listen(window, 'pointercancel', () => { if (d && d.ghost) { d.ghost.remove(); d.it.classList.remove('lift'); } d = null; });
  listen(box, 'click', e => {
    if (e.target.closest('[data-item]')) return;
    const z = e.target.closest('[data-zone]'); if (!z) return;
    if (sel) { const s0 = sel; clearSel(); o.drop(s0, z); } else if (o.zoneTap) o.zoneTap(z);
  });
  return { clear: clearSel };
}

// ---------- малюнки для ігор ----------
const DRAW = {
  folder: c => `<svg viewBox="0 0 108 78" preserveAspectRatio="none"><path d="M4 10 L36 10 L42 17 L104 17 L104 74 L4 74 Z" fill="${c}"/><rect x="4" y="22" width="100" height="52" fill="${c}" opacity=".85"/><path d="M4 22 H104" stroke="#000" stroke-opacity=".25"/><rect x="4" y="22" width="100" height="52" fill="none" stroke="#000" stroke-opacity=".3"/></svg>`,
  briefcase: `<svg class="bc" viewBox="0 0 300 180" preserveAspectRatio="none"><path d="M112 30 Q112 8 134 8 L166 8 Q188 8 188 30" stroke="#2a1d10" stroke-width="10" fill="none"/><rect x="6" y="28" width="288" height="148" rx="10" fill="#4a3220"/><rect x="6" y="28" width="288" height="148" rx="10" fill="none" stroke="#2a1d10" stroke-width="3"/><path d="M6 76 H294" stroke="#2a1d10" stroke-width="3"/><rect x="128" y="66" width="44" height="20" rx="3" fill="#e3a33b"/><rect x="40" y="70" width="10" height="14" fill="#c9a25a"/><rect x="250" y="70" width="10" height="14" fill="#c9a25a"/><path d="M20 40 Q150 32 280 40" stroke="#6a4a30" stroke-width="2" fill="none"/></svg>`,
  sil: (hair, bg, extra = '') => `<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="${bg}"/><path d="M8 60 C10 46 20 42 30 42 C40 42 50 46 52 60 Z" fill="#3a2e3a"/><rect x="26" y="34" width="8" height="9" fill="#b48a70"/><ellipse cx="30" cy="27" rx="10" ry="12" fill="#d8b49a"/><path d="${hair}" fill="${extra || '#6a4a2a'}"/></svg>`,
  plane: `<svg viewBox="0 0 80 50" width="70" height="44"><path d="M6 28 L60 22 Q74 20 76 25 Q74 30 60 30 L6 30 Z" fill="#cfd8e2"/><path d="M30 25 L46 6 L52 6 L44 25 Z M30 29 L44 46 L50 46 L42 29 Z" fill="#9fb3c8"/><path d="M6 28 L2 16 L8 16 L16 26 Z" fill="#9fb3c8"/><rect x="40" y="23" width="18" height="2" fill="#4c6a8a"/><text x="40" y="44" font-family="JB" font-size="0">.</text></svg>`,
  cat: `<svg viewBox="0 0 120 120"><rect width="120" height="120" fill="#3b4a5c"/><rect y="84" width="120" height="36" fill="#6b5a48"/><ellipse cx="60" cy="84" rx="36" ry="16" fill="#e0a060"/><circle cx="40" cy="70" r="16" fill="#e0a060"/><path d="M28 60 L30 46 L38 56 Z M44 56 L52 46 L52 62 Z" fill="#e0a060"/><path d="M34 70 Q37 72 40 70 M42 70 Q45 72 48 70" stroke="#5a3a1a" stroke-width="1.5" fill="none"/><path d="M92 82 Q108 70 100 58" stroke="#e0a060" stroke-width="7" fill="none" stroke-linecap="round"/><text x="96" y="40" font-family="JB" font-size="12" fill="#cfd8e2">z z</text></svg>`,
  sea: `<svg viewBox="0 0 120 120"><rect width="120" height="70" fill="#f0a868"/><circle cx="60" cy="66" r="18" fill="#ffd27a"/><rect y="66" width="120" height="54" fill="#2f6a8a"/>${[74, 84, 96, 108].map((y, i) => `<path d="M${i * 6} ${y} q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#9fd0e6" stroke-width="2" fill="none" opacity=".7"/>`).join('')}</svg>`,
  coffee: `<svg viewBox="0 0 120 120"><rect width="120" height="120" fill="#5a4636"/><ellipse cx="60" cy="88" rx="40" ry="10" fill="#e9e2d2"/><path d="M34 48 H86 L80 88 H40 Z" fill="#f3efe6"/><ellipse cx="60" cy="48" rx="26" ry="6" fill="#6b3e1e"/><path d="M86 56 Q100 58 96 72 Q92 80 82 78" stroke="#f3efe6" stroke-width="5" fill="none"/><path d="M52 38 Q48 30 54 24 M64 36 Q60 28 66 20" stroke="#e9e2d2" stroke-width="2" fill="none" opacity=".6"/></svg>`,
  flowers: `<svg viewBox="0 0 120 120"><rect width="120" height="120" fill="#efe2cf"/><path d="M48 108 L56 70 M60 108 L60 66 M72 108 L66 70" stroke="#4f7a3e" stroke-width="3"/>${[[50, 60, '#e06a8a'], [62, 52, '#f2c14e'], [72, 62, '#c85a9a'], [56, 46, '#e8838f'], [44, 50, '#f29a4e']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/><circle cx="${x}" cy="${y}" r="3" fill="#7a4a1a"/>`).join('')}<path d="M42 92 H78 L74 112 H46 Z" fill="#8ab0c8"/></svg>`,
  mount: `<svg viewBox="0 0 120 120"><rect width="120" height="120" fill="#8fb4d8"/><path d="M0 96 L34 40 L56 74 L76 46 L120 100 V120 H0 Z" fill="#4c6a85"/><path d="M34 40 L42 54 L30 56 Z M76 46 L84 58 L70 60 Z" fill="#f3efe6"/><rect y="100" width="120" height="20" fill="#4f7a3e"/></svg>`,
  lux: `<svg viewBox="0 0 120 120"><path d="M28 6 L92 6 L92 112 L86 106 L80 112 L74 106 L68 112 L62 106 L56 112 L50 106 L44 112 L38 106 L32 112 L28 108 Z" fill="#f6f1e4"/><rect x="28" y="6" width="64" height="16" fill="#15161a"/><text x="60" y="17" text-anchor="middle" font-family="OS" font-weight="700" font-size="8" fill="#e3a33b" letter-spacing="1">ГРАНД МАРИНА</text><text x="60" y="32" text-anchor="middle" font-size="8" fill="#c98a1c">★★★★★</text><text x="60" y="42" text-anchor="middle" font-family="JB" font-size="5.5" fill="#555">ЛЮКС · ТЕРАСА · СПА</text>${[50, 57, 64].map(y => `<rect x="36" y="${y}" width="48" height="3" fill="#bbb"/>`).join('')}<text x="60" y="88" text-anchor="middle" font-family="JB" font-size="12" font-weight="700" fill="#15161a">€ 2 800</text></svg>`,
};

// ---------- фінал ----------
function starsFor(s) { return s <= 2 ? 3 : s <= 5 ? 2 : 1; }
function showFinal() {
  const sus = RUN.sus, st = starsFor(sus);
  const k = CC.k;
  SAVE.best[k] = Math.max(SAVE.best[k] || 0, st); SAVE.done[k] = CC.n; SAVE.run = null; persist();
  const verdict = CC.verdicts[st - 1];
  const s = screen('final', `<div class="scroll" style="--cc:${CC.color}">
    <div class="case mono">${CC.caseLine.split(' · ')[0]} · ${CC.hero} · ${CC.arc}</div>
    <h1>Що знає<br><span>Бюро</span></h1>
    <div class="score"><div class="st">${'<em>★</em>'.repeat(st)}${'★'.repeat(3 - st)}</div>
      <div class="sx"><div class="mono">ПІДОЗРА ${sus} / 10${(SAVE.best[k] || 0) > st ? ' · НАЙКРАЩЕ ' + '★'.repeat(SAVE.best[k]) : ''}</div><div class="sus"><div class="bar">${susBar(sus)}</div></div></div></div>
    <div class="verdict">${verdict}</div>
    <div class="evh">Докази в матеріалах справи</div>
    <div class="evs">${RUN.ev.length ? RUN.ev.map((e, i) => `<div class="ev"><div class="no">№${i + 1}</div><div class="tx"><small>СЦЕНА ${e.s} · ${CC.scenes[e.s].title.toUpperCase()}</small><div>${e.t}${e.x > 1 ? `<b>×${e.x}</b>` : ''}</div></div></div>`).join('')
      : `<div class="ev clean"><div class="tx"><small>МАТЕРІАЛИ СПРАВИ</small><div>${CC.clean}</div></div></div>`}</div>
  </div>
  <div class="foot"><button class="bigbtn ghost" id="again">ЩЕ РАЗ</button><button class="bigbtn" id="menu">ДО МЕНЮ</button></div>`);
  tap($('#again', s), newRun);
  tap($('#menu', s), showMenu);
  SFX.play('stamp');
}

// ---------- фінальна заставка глави ----------
function runEnding(bigHtml, cls = '') {
  const scr = $('#scene'); const en = el(`<div class="ending"><div class="narr">ДИКТОР</div><div class="big ${cls}">${bigHtml}</div><button class="bigbtn red">ЩО ЗНАЄ БЮРО ${IC.arrow('#fff')}</button></div>`);
  scr.appendChild(en); void en.offsetWidth; en.classList.add('dark');
  after(1600, () => { SFX.play('knock'); haptic('err'); scr.classList.add('knock'); setTimeout(() => scr.classList.remove('knock'), 900); });
  after(2700, () => en.classList.add('show'));
  after(4200, () => en.classList.add('cta'));
  tap($('.bigbtn', en), () => { finishScene(); });
}

// ---------- старт (після завантаження всіх глав) ----------
function boot() {
  fit();
  loadSave(() => {
    const go = () => { fit(); showMenu(); };
    if (document.fonts && document.fonts.load) Promise.race([Promise.all(['700 20px OS', 'italic 15px PT', '400 10px JB'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 1500))]).then(go, go); else go();
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else setTimeout(boot, 0);
window.__game = { CH, RUN: () => RUN, SAVE, startScene, showFinal, showMenu, showIntro, CUR: () => CUR, play(k, n, sus = 0) { CC = CH[k]; RUN = { sus, ev: [] }; startScene(n); } };
