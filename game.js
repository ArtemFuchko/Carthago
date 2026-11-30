// Каркас Telegram Mini App на Phaser 3 (без жанру). Узятий з гри «Кубічні історії» і очищений.
// Що тут уже є: Telegram init, адаптивний розмір і поворот, безпечна зона під кнопки Telegram,
// збереження (localStorage + Telegram CloudStorage), синтезовані звуки, музика з лінивим завантаженням,
// кнопки з правильним hit-test, меню, пауза, «Поділитися» з запрошенням друга, заготовка сцени гри.
'use strict';
const tg = window.Telegram && window.Telegram.WebApp;
try { tg.ready(); tg.expand(); if (tg.disableVerticalSwipes) tg.disableVerticalSwipes(); } catch (e) {}

// ---------- налаштування ----------
const VER = (document.currentScript && document.currentScript.src.split('v=')[1]) || Date.now();
const LANDSCAPE = true;                 // false для вертикальної гри (тоді H = ширина, див. gameSize)
const H = 540;                          // логічна висота (для LANDSCAPE)
const FONT = 'Rubik, Arial, sans-serif';
const C = { ink: 0x14121a, accent: 0xf2c14e, bg: '#15131c', text: '#f4efe6' };
const GAME_LINK = 'https://t.me/<bot_username>/<short_name>';   // TODO: бот ще не створено   // ← заповнити після /newapp
const SAVE_PREFIX = 'game_';

// ---------- збереження ----------
const store = {
  get(k) { try { return localStorage.getItem(SAVE_PREFIX + k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(SAVE_PREFIX + k, v); } catch (e) {} try { tg && tg.CloudStorage && tg.CloudStorage.setItem(k, String(v)); } catch (e) {} },
};
const PROG = { chapter: 1, flags: {}, t: 0 };      // прогрес гри; t = час останньої зміни
function mergeProg(o) { if (o && typeof o === 'object' && (+o.t || 0) >= PROG.t) Object.assign(PROG, o); }
function saveProg() { PROG.t = Date.now(); store.set('progress', JSON.stringify(PROG)); }
function loadProg(cb) {
  try { mergeProg(JSON.parse(store.get('progress') || 'null')); } catch (e) {}
  let done = false; const fin = () => { if (!done) { done = true; cb(); } };
  setTimeout(fin, 1500);   // Telegram може не відповісти: не чекаємо довше
  try {
    if (tg && tg.CloudStorage && tg.isVersionAtLeast && tg.isVersionAtLeast('6.9'))
      tg.CloudStorage.getItem('progress', (err, val) => { try { if (!err && val) mergeProg(JSON.parse(val)); } catch (e) {} fin(); });
    else fin();
  } catch (e) { fin(); }
}

// ---------- запрошення / поділитися ----------
const ME = (() => { try { return (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || null; } catch (e) { return null; } })();
const inviteLink = () => GAME_LINK + (ME && ME.id ? '?startapp=ref_' + ME.id : '');
function share(text) {
  const url = inviteLink();
  try { if (tg && tg.openTelegramLink) { tg.openTelegramLink('https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(text)); return; } } catch (e) {}
  try { if (navigator.share) { navigator.share({ text, url }).catch(() => {}); return; } } catch (e) {}
  try { navigator.clipboard.writeText(text + ' ' + url); } catch (e) {}
}

// ---------- звук: синтезовані ефекти + музика, що вантажиться після старту ----------
const SFX = {
  ctx: null, on: store.get('sound') !== '0', music: null, failed: {}, loading: {}, wanted: null, cur: null,
  unlock() { try { if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)(); if (this.ctx.state === 'suspended') this.ctx.resume(); } catch (e) {} },
  tone(f0, f1, dur, type = 'sine', vol = 0.1, delay = 0) {
    if (!this.on || !this.ctx) return; const c = this.ctx, t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.02);
  },
  play(k) {
    switch (k) {
      case 'click': this.tone(660, 660, 0.05, 'square', 0.05); break;
      case 'found': [660, 880].forEach((f, i) => this.tone(f, f, 0.12, 'triangle', 0.08, i * 0.08)); break;
      case 'wrong': this.tone(300, 150, 0.25, 'sawtooth', 0.06); break;
    }
  },
  // ключ 'music_<name>' -> файл music/<name>.mp3
  playMusic(scene, key) {
    this.wanted = key; if (!this.on) return;
    if (this.cur === key && this.music && this.music.isPlaying) return;
    const start = () => {
      if (this.wanted !== key || !this.on) return;
      try { if (this.music) { this.music.stop(); this.music.destroy(); } } catch (e) {}
      try { this.music = scene.sound.add(key, { loop: true, volume: 0.32 }); this.music.play(); this.cur = key; } catch (e) {}
    };
    if (scene.cache.audio.exists(key)) return start();
    if (this.failed[key]) return;
    const owner = this.loading[key]; if (owner && owner !== scene && owner.sys && owner.sys.isActive()) return; if (owner === scene) return;
    this.loading[key] = scene;
    const ld = scene.load; ld.audio(key, [`music/${key.replace('music_', '')}.mp3?v=${VER}`]);
    ld.once('filecomplete-audio-' + key, () => { this.loading[key] = null; start(); });
    ld.once('loaderror', f => { if (f && f.key === key) { this.failed[key] = true; this.loading[key] = null; } });
    if (!ld.isLoading()) ld.start();
  },
  stopMusic() { try { this.music && this.music.stop(); } catch (e) {} this.music = null; this.cur = null; },
  toggle() { this.on = !this.on; store.set('sound', this.on ? '1' : '0'); if (!this.on) this.stopMusic(); },
};
['pointerdown', 'touchstart', 'keydown'].forEach(ev => window.addEventListener(ev, () => SFX.unlock(), { passive: true }));

// ---------- UI-хелпери ----------
function txt(scene, x, y, s, size, color = C.text, stroke = 0) {
  return scene.add.text(x, y, s, { fontFamily: FONT, fontSize: size, fontStyle: '700', color, stroke: '#000', strokeThickness: stroke, align: 'center' }).setOrigin(0.5);
}
// відступ зверху під кнопки Telegram у повноекранному режимі (у логічних пікселях)
function topInset() {
  try { const k = H / Math.max(1, window.innerHeight); return Math.min(70, (((tg.safeAreaInset && tg.safeAreaInset.top) || 0) + ((tg.contentSafeAreaInset && tg.contentSafeAreaInset.top) || 0)) * k); } catch (e) { return 0; }
}
// Кнопка. ВАЖЛИВО: діти контейнера мають власний scrollFactor; якщо камера рухається, а кнопка закріплена
// на екрані (scrollFactor 0), треба ставити 0 і дітям, інакше натискання «з'їжджає». Тут це вже зроблено.
function button(scene, x, y, label, cb, w = 260) {
  const c = scene.add.container(x, y), g = scene.add.graphics();
  g.fillStyle(C.ink, 1); g.fillRoundedRect(-w / 2 + 3, -27, w, 60, 14); g.fillStyle(C.accent, 1); g.fillRoundedRect(-w / 2, -30, w, 60, 14);
  const t = scene.add.text(0, 0, label, { fontFamily: FONT, fontSize: 26, fontStyle: '700', color: '#14121a' }).setOrigin(0.5);
  const z = scene.add.zone(0, 0, w, 68).setInteractive({ useHandCursor: true }); c.add([g, t, z]);
  z.on('pointerdown', () => { SFX.play('click'); c.setScale(0.95); scene.time.delayedCall(90, () => { c.setScale(1); cb(); }); });
  const sf = c.setScrollFactor.bind(c); c.setScrollFactor = (a, b) => { sf(a, b); z.setScrollFactor(a, b); g.setScrollFactor(a, b); t.setScrollFactor(a, b); return c; };
  c.label = t; return c;
}

// ---------- сцени ----------
class Boot extends Phaser.Scene {
  constructor() { super('boot'); }
  preload() {
    const w = this.scale.width;
    const bar = this.add.rectangle(w / 2 - 150, H / 2, 0, 10, C.accent).setOrigin(0, 0.5);
    this.load.on('progress', p => bar.width = 300 * p);
    // this.load.json('man', 'assets/manifest.json?v=' + VER);   // спрайти зі студії (tools/bake)
  }
  create() {
    const go = () => loadProg(() => this.scene.start('menu'));
    if (document.fonts && document.fonts.load) Promise.race([document.fonts.load('700 20px Rubik'), new Promise(r => setTimeout(r, 1500))]).then(go, go); else go();
  }
}
class Menu extends Phaser.Scene {
  constructor() { super('menu'); }
  create() {
    const w = this.scale.width, top = topInset();
    SFX.playMusic(this, 'music_menu');
    txt(this, w / 2, 90 + top, 'НАЗВА ГРИ', 54, '#f2c14e', 0);
    button(this, w / 2, 260, 'Грати', () => this.scene.start('game'));
    button(this, w / 2, 340, 'Поділитися', () => share('Спробуй цю гру!'));
    const onResize = () => this.time.delayedCall(50, () => this.scene.restart());
    this.scale.on('resize', onResize); this.events.once('shutdown', () => this.scale.off('resize', onResize));
  }
}
class Game extends Phaser.Scene {
  constructor() { super('game'); }
  init() { this.state = {}; }   // сцена перевикористовується: скидати стан тут, а не в конструкторі
  create() {
    const w = this.scale.width;
    txt(this, w / 2, H / 2, 'Тут буде гра', 36);
    const pb = txt(this, w - 34, 30 + topInset(), '☰', 32).setScrollFactor(0);
    this.add.zone(pb.x, pb.y, 84, 72).setScrollFactor(0).setInteractive().on('pointerdown', () => this.pauseGame());
    if (this.input.keyboard) this.input.keyboard.on('keydown-ESC', () => this.pauseGame());
    this.game.events.on('hidden', this.autoPause, this); this.events.once('shutdown', () => this.game.events.off('hidden', this.autoPause, this));
  }
  autoPause() { if (this.scene.isActive()) this.pauseGame(); }
  pauseGame() { if (this.scene.isPaused()) return; SFX.play('click'); try { SFX.music && SFX.music.pause(); } catch (e) {} this.scene.pause(); this.scene.launch('pause'); }
}
class Pause extends Phaser.Scene {
  constructor() { super('pause'); }
  create() {
    const w = this.scale.width;
    this.add.rectangle(0, 0, w, H, 0x000000, 0.6).setOrigin(0).setInteractive();
    txt(this, w / 2, 120, 'ПАУЗА', 52, '#f2c14e');
    const resume = () => { this.scene.stop(); this.scene.resume('game'); try { SFX.music && SFX.music.resume(); } catch (e) {} };
    button(this, w / 2, 230, 'Продовжити', resume);
    const snd = button(this, w / 2, 305, SFX.on ? 'Звук: увімк' : 'Звук: вимк', () => { SFX.toggle(); snd.label.setText(SFX.on ? 'Звук: увімк' : 'Звук: вимк'); });
    button(this, w / 2, 380, 'Меню', () => { this.scene.stop(); SFX.stopMusic(); this.scene.stop('game'); this.scene.start('menu'); });
  }
}

// ---------- старт і адаптивний розмір ----------
function gameWidth() { const a = window.innerWidth / Math.max(1, window.innerHeight); return Math.round(Math.min(1400, Math.max(720, H * a))); }
const game = new Phaser.Game({
  type: Phaser.AUTO, parent: 'game', backgroundColor: C.bg,
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH, width: gameWidth(), height: H },
  input: { activePointers: 4 },
  scene: [Boot, Menu, Game, Pause],
});
let lastW = 0;
const refit = () => { const w = gameWidth(); if (w !== lastW) { lastW = w; game.scale.setGameSize(w, H); } else game.scale.refresh(); };
window.addEventListener('resize', () => setTimeout(refit, 150));
window.addEventListener('orientationchange', () => setTimeout(refit, 400));
try { tg && tg.onEvent && ['viewportChanged', 'fullscreenChanged', 'contentSafeAreaChanged'].forEach(e => tg.onEvent(e, () => setTimeout(refit, 100))); } catch (e) {}
game.events.once('ready', () => { lastW = game.scale.width; });
