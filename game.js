// «Слідство триває»: наративна гра для Telegram Mini App. DOM + inline SVG, без рушія.
// Шаблони персонажів і локацій: assets/*.js (копії з design/).
'use strict';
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
  { k: 'kantsler', n: 'Канцлер', r: 'ПРОКУРОР · «ІМПЕРІЯ»', c: '#e3a33b', nc: '#b0731a', all: 9, tag: 'СПРАВА 01', play: true },
  { k: 'kryminal', n: 'Кримінал', r: 'ПОСЕРЕДНИК · «КРИША»', c: '#d63b30', nc: '#b52a20', all: 10, tag: 'СПРАВА 02' },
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
  <div class="grid" id="grid">${CHARS.map(c => {
    const done = c.play ? (SAVE.done[c.k] || 0) : 0, st = c.play ? (SAVE.best[c.k] || 0) : 0;
    const fresh = c.play && !done;
    return `<div class="card ${c.play ? '' : 'soon'}" data-k="${c.k}"><div class="pin"></div>
      <div class="photo">${AV[c.k]()}<div class="bar"></div><div class="tag">${c.tag}</div>${c.play ? '' : '<div class="soonst">СКОРО</div>'}</div>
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
    if (c.dataset.k === 'kantsler') showIntro();
    else { shake(c); haptic(); toast('Справа ще засекречена. Скоро.'); }
  }));
  tap($('#snd', s), () => { SAVE.sound = !SAVE.sound; persist(); $('#snd', s).innerHTML = IC.snd(SAVE.sound); if (SAVE.sound) SFX.play('ok'); });
  tap($('#board', s), () => { shake($('#board', s)); toast('Дошка відкриється, коли пройдеш усі справи'); });
  tap($('#shr', s), () => share('«Слідство триває»: пройди справу Канцлера і дізнайся, що знає Бюро.'));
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
function showIntro() {
  const run = SAVE.run && SAVE.run.ch === 'kantsler' && SAVE.run.scene > 1 ? SAVE.run : null;
  const best = SAVE.best.kantsler || 0;
  const s = screen('intro', `
    <button class="round back" id="bk" aria-label="Назад">${IC.back}</button>
    <div class="case mono">СПРАВА 01 · ЦЕНТРАЛЬНА ПРОКУРАТУРА</div><div class="sp0"></div>
    <div class="pol"><div class="photo">${AV.kantsler()}<div class="bar"></div></div>
      <div class="cap">Канцлер</div><div class="role mono">ПРОКУРОР · ДЕВ'ЯТЬ СЦЕН${best ? ' · НАЙКРАЩЕ ' + '★'.repeat(best) : ''}</div></div>
    <div class="chapt">«ІМПЕРІЯ»</div>
    <div class="lead">Він сів у крісло без конкурсу і вирішив, що його ніхто не зачепить. Пройди його шлях від призначення до обшуку.</div>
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

// ---------- сцени глави «Імперія» ----------
const NAMES = { flesh: 'ФЛЕШ', muza: 'МУЗА', kamrad: 'КАМРАД', shef: 'ШЕФ' };
const SC = {};
let CUR = null;   // поточна сцена: { n, def, phase, game, typing ... }

function susBar(n) { return Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join(''); }

function startScene(n) {
  const def = SC[n];
  SAVE.run = { ch: 'kantsler', scene: n, sus: RUN.sus, ev: RUN.ev.slice() }; persist();
  const s = screen('scene', `
    <div class="hdr">
      <div class="top"><button class="round" id="pz" aria-label="Пауза">${IC.pause}</button>
        <div class="chap"><b>КАНЦЛЕР</b> <span class="mono">«ІМПЕРІЯ» · СЦЕНА ${n} / 9 · ${def.title.toUpperCase()}</span></div></div>
      <div class="sus"><span class="lbl mono">ПІДОЗРА</span><div class="bar" id="susbar">${susBar(RUN.sus)}</div></div>
    </div>
    <div class="stage" id="stage"><div class="cover">${def.cover()}</div><div class="notifs" id="notifs"></div></div>
    <div class="panel" id="panel">
      <div class="ava" id="ava"></div>
      <div class="who"><b>КАНЦЛЕР</b><span class="mono" id="whos">ГОЛОС</span></div>
      <div class="say" id="say"></div>
      <div class="task"><div class="k">ДІЯ</div><div class="t" id="task">${def.task}</div></div>
      <div class="row"><div class="count mono" id="count">ТОРКНИСЬ ТЕКСТУ, ЩОБ ПРОПУСТИТИ</div><button class="go" id="go">ДО СПРАВИ ${IC.arrow('#e9e2d2')}</button></div>
    </div>`);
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
  if (def.storyNotif) after(def.storyNotif.at || 900, () => notify(def.storyNotif.who, def.storyNotif.msg, { stay: true, from: def.storyNotif.from }));
}
function setEmo(e) { CUR.curEmo = e; $('#ava').innerHTML = slice(FULL.kHead(e)).replace('fill="#1a130b"', 'fill="#4a3822"'); }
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
  const pic = who === 'kantsler' ? `<div class="pic head">${slice(FULL.kHead('calm'))}</div>` : `<div class="pic">${SIDE[who]()}</div>`;
  const n = el(`<div class="notif"><${'div'} class="from mono"><span>${o.from || NAMES[who]}</span><span style="color:#777">${tm}</span></div><div class="msg">${msg}</div>${pic}</div>`);
  box.appendChild(n); SFX.play('notif'); haptic();
  if (!o.stay) after(o.ms || 4200, () => { n.classList.add('out'); setTimeout(() => n.remove(), 320); });
  return n;
}
function finishScene() {
  const g = CUR.game || {};
  const go = () => {
    const n = CUR.n;
    SAVE.done.kantsler = Math.max(SAVE.done.kantsler || 0, n);
    if (n < 9) { SAVE.run = { ch: 'kantsler', scene: n + 1, sus: RUN.sus, ev: RUN.ev.slice() }; persist(); startScene(n + 1); }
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
  storyNotif: { who: 'kantsler', from: 'КАНЦЛЕР → МУЗІ', msg: 'Уяви: кол-центри обдзвонюють усю країну, а платять нам.', at: 2600 },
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
        const nt = notify('flesh', 'Запити в банки пішли тиждень тому.', { stay: true });
        setEmo('fear'); SFX.play('drone'); haptic('err');
        after(2600, () => {
          const scr = $('#scene'); const en = el(`<div class="ending"><div class="narr">ОПОВІДАЧ</div><div class="big">Слідство<br><span>триває</span></div><button class="bigbtn red">ЩО ЗНАЄ БЮРО ${IC.arrow('#fff')}</button></div>`);
          scr.appendChild(en); void en.offsetWidth; en.classList.add('dark');
          after(1600, () => { SFX.play('knock'); haptic('err'); scr.classList.add('knock'); setTimeout(() => scr.classList.remove('knock'), 900); });
          after(2700, () => en.classList.add('show'));
          after(4200, () => en.classList.add('cta'));
          tap($('.bigbtn', en), () => { finishScene(); });
        });
      });
    }
  },
};

// ---------- фінал ----------
function starsFor(s) { return s <= 2 ? 3 : s <= 5 ? 2 : 1; }
function showFinal() {
  const sus = RUN.sus, st = starsFor(sus);
  SAVE.best.kantsler = Math.max(SAVE.best.kantsler || 0, st); SAVE.done.kantsler = 9; SAVE.run = null; persist();
  const verdict = st === 3 ? 'Бюро бачить тільки тіні. Канцлер обережний, але запити в банки вже пішли.' : st === 2 ? 'Бюро має кілька ниток. Потягнуть за одну, і розплутається все.' : 'Бюро має достатньо, щоб прийти з підозрою. Канцлер наслідив скрізь.';
  const s = screen('final', `<div class="scroll">
    <div class="case mono">СПРАВА 01 · КАНЦЛЕР · «ІМПЕРІЯ»</div>
    <h1>Що знає<br><span>Бюро</span></h1>
    <div class="score"><div class="st">${'<em>★</em>'.repeat(st)}${'★'.repeat(3 - st)}</div>
      <div class="sx"><div class="mono">ПІДОЗРА ${sus} / 10${(SAVE.best.kantsler || 0) > st ? ' · НАЙКРАЩЕ ' + '★'.repeat(SAVE.best.kantsler) : ''}</div><div class="sus"><div class="bar">${susBar(sus)}</div></div></div></div>
    <div class="verdict">${verdict}</div>
    <div class="evh">Докази в матеріалах справи</div>
    <div class="evs">${RUN.ev.length ? RUN.ev.map((e, i) => `<div class="ev"><div class="no">№${i + 1}</div><div class="tx"><small>СЦЕНА ${e.s} · ${SC[e.s].title.toUpperCase()}</small><div>${e.t}${e.x > 1 ? `<b>×${e.x}</b>` : ''}</div></div></div>`).join('')
      : '<div class="ev clean"><div class="tx"><small>МАТЕРІАЛИ СПРАВИ</small><div>Жодної помилки. Бюро має тільки запити в банки, і цього поки мало.</div></div></div>'}</div>
  </div>
  <div class="foot"><button class="bigbtn ghost" id="again">ЩЕ РАЗ</button><button class="bigbtn" id="menu">ДО МЕНЮ</button></div>`);
  tap($('#again', s), newRun);
  tap($('#menu', s), showMenu);
  SFX.play('stamp');
}

// ---------- старт ----------
fit();
loadSave(() => {
  const go = () => { fit(); showMenu(); };
  if (document.fonts && document.fonts.load) Promise.race([Promise.all(['700 20px OS', 'italic 15px PT', '400 10px JB'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 1500))]).then(go, go); else go();
});
window.__game = { SC, RUN: () => RUN, SAVE, startScene, showFinal, showMenu, showIntro, CUR: () => CUR };
