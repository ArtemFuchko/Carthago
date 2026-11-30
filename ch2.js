// Глава 2: Кримінал «Посередник». Дані сцен для рушія з game.js. Арт: assets/kryminal.js.
'use strict';
(() => {
const SC = chapter('kryminal', {
  hero: 'КРИМІНАЛ', arc: '«ПОСЕРЕДНИК»', n: 10, color: '#d63b30', nameColor: '#b52a20',
  head: e => FULL.krHead(e),
  heroKey: 'kryminal',
  heroPic: () => AV.kryminal(),
  caseLine: 'СПРАВА 02 · ПОЛІСЬКА ОБЛАСТЬ', cap: 'Кримінал', role: 'ПОСЕРЕДНИК', count: 'ДЕСЯТЬ СЦЕН',
  lead: 'Три вироки за плечима, а всі силовики для нього свої пацани. Він продає дах кол-центрам і певен, що Бюро до нього не дотягнеться.',
  verdicts: ['Бюро має його голос, гроші й людей. Підозру вже друкують.', 'У Бюро досить ниток, щоб чекати, поки він помилиться ще раз.', 'Бюро бачить тільки тінь. Але свідок уже записався на прийом.'],
  clean: 'Жодної помилки. У Бюро тільки показання свідка, і цього поки мало.',
}).scenes;

const mini = who => `<span class="mpic">${SIDE[who]()}</span>`;
const pick = (g, sel, fn) => $$(sel, g).forEach(b => b.addEventListener('click', () => fn(b)));

// ---------- 1. Хто я ----------
SC[1] = {
  title: 'Хто я', emo: 'calm', cover: () => slice(LOC.kGarage()),
  voice: 'Три ходки: грабіж, угон, хуліганка. Я ріс у Поліській області разом з тими, хто тепер носить погони, тому *всі силовики для мене свої пацани*. Вперше Бюро мене помітило, коли я просив у людини великі гроші від імені Служби, щоб її не видали за кордон. Тоді пронесло.',
  task: 'Розбери своє досьє: познач три старі вироки і епізод, на якому тебе вперше помітило Бюро.',
  play(g, api) {
    const T = [['v', 'Грабіж', 'вирок · 2008'], ['v', 'Угон', 'вирок · 2011'], ['x', 'Подяка', 'від районного відділку'], ['v', 'Хуліганство', 'вирок · 2014'], ['b', 'Вимагання від імені Служби', 'Бюро · 2019']];
    g.innerHTML = `<div class="col"><div class="dhead mono">ДОСЬЄ · КРИМІНАЛ · ПОЛІСЬКА ОБЛАСТЬ</div><div class="tiles">${T.map(([k, n, s], i) => `<button class="tile ${k === 'b' ? 'wide' : ''}" data-i="${i}"><b>${n}</b><small>${s}</small></button>`).join('')}</div></div>`;
    let n = 0; const upd = () => api.count(`ПОЗНАЧЕНО <b>${n}</b> / 4`); upd();
    pick(g, '.tile', b => {
      const t = T[+b.dataset.i]; if (b.classList.contains('done')) return;
      if (t[0] === 'x') { shake(b); SFX.play('soft'); toast('Подяку в досьє не підшивають'); return; }
      b.classList.add('done'); b.appendChild(el(`<div class="st pop">${t[0] === 'v' ? 'ВІДСИДІВ' : 'ПРОНЕСЛО'}</div>`)); SFX.play('stamp'); haptic();
      n++; upd(); if (n === 4) api.done();
    });
  },
};

// ---------- 2. Угода ----------
SC[2] = {
  title: 'Угода', emo: 'calm', cover: () => slice(LOC.kGarage()), bg: () => LOC.kGarage(),
  voice: 'Мексиканець з Півночі, у нього "Реактив" і кол-центри. Він приносить бізнес, я приношу дах: Акіма і друзів у Службі. *Номери міняю щотижня*, а акаунти називаю так, щоб самому було смішно.',
  storyNotif: { who: 'meks', msg: 'Бізнес мій, дах твій. Домовились, братан?', at: 2600 },
  task: 'Розклади контакти по одноразових телефонах: один контакт на один телефон. Старий телефон викинь.',
  play(g, api) {
    const P = [['p1', 'Похоронне бюро'], ['p2', 'Тихий двір'], ['p3', 'Чесний пацан']];
    const C = [['meks', 'Мексиканець'], ['akim', 'Акім'], ['prais', 'Прайс']];
    g.innerHTML = `<div class="col"><div class="items">${C.map(([k, n]) => `<div class="chip big" data-item="${k}">${mini(k)}${n}</div>`).join('')}<div class="chip big old" data-item="old">${ITEMS.burners}Старий телефон</div></div>
      <div class="zones3">${P.map(([k, n]) => `<div class="zbox phone3" data-zone="${k}"><h4>«${n}»</h4><small class="mono">ОДНОРАЗОВИЙ</small><div class="in"></div></div>`).join('')}</div>
      <div class="zbox trash" data-zone="trash"><h4>УТИЛІЗАЦІЯ</h4><small class="mono">РОЗБИТИ І ВИКИНУТИ</small><div class="in"></div></div></div>`;
    let placed = 0, old = false; const used = {};
    const upd = () => { api.count(`РОЗКЛАДЕНО <b>${placed + (old ? 1 : 0)}</b> / 4`); if (placed === 3 && old) api.done(); }; upd();
    dnd(g, {
      drop(it, z) {
        if (it.classList.contains('used')) return;
        const k = it.dataset.item, zk = z.dataset.zone;
        if (k === 'old') { if (zk !== 'trash') { shake(z); SFX.play('soft'); toast('Старий телефон тільки в утилізацію'); return; } old = true; }
        else if (zk === 'trash') { shake(z); SFX.play('soft'); toast('Контакт ще знадобиться'); return; }
        else { if (used[zk]) api.sus(1, 'Два контакти на одному номері: розмови легко зшити'); used[zk] = 1; placed++; }
        it.classList.add('used'); $('.in', z).appendChild(el(`<i class="pop">${k === 'old' ? 'РОЗБИТО' : C.find(c => c[0] === k)[1]}</i>`)); SFX.play('paper'); haptic(); upd();
      },
    });
  },
};

// ---------- 3. Тариф ----------
SC[3] = {
  title: 'Тариф', emo: 'win',
  cover: () => `<svg viewBox="0 0 390 360" preserveAspectRatio="xMidYMid slice"><rect width="390" height="360" fill="#120b0a"/><g transform="translate(40 60) scale(2)">${ITEMS.wallet.replace(/<\/?svg[^>]*>/g, '')}</g>
    <text x="300" y="130" text-anchor="middle" font-family="OS" font-weight="700" font-size="46" fill="#d63b30">47</text><text x="300" y="150" text-anchor="middle" font-family="JB" font-size="9" fill="#e9877d" letter-spacing="2">КОЛ-ЦЕНТРІВ</text>
    <text x="300" y="210" text-anchor="middle" font-family="OS" font-weight="700" font-size="40" fill="#e9e2d2">3 100</text><text x="300" y="230" text-anchor="middle" font-family="JB" font-size="9" fill="#8b8f96" letter-spacing="2">ЛЮДЕЙ НА ЗМІНАХ</text>
    <text x="300" y="290" text-anchor="middle" font-family="JB" font-size="11" fill="#3fbf7f">$6 500 / МІС</text></svg>`,
  voice: 'Тариф простий: шість з половиною тисяч доларів з кол-центру на місяць. На початку місяця скидаю адреси нагору, крипта має прийти на "Нептун" до п\'ятого числа. *Усе на центральному обліку*: сорок сім кол-центрів, понад три тисячі людей.',
  task: 'Склади список адрес нагору: тільки точки, що заплатили до 5 числа. Позначай рядки, потім ДАЛІ.',
  play(g, api) {
    const L = [['Тихий двір', 'Заводська, 9', 2], ['Сонячний', 'Лісова, 14', 7], ['Альфа-Дзвін', 'Річкова, 3', 4], ['Колібрі', 'Мирна, 21', 0], ['Північний вітер', 'Садова, 8', 5], ['Вежа', 'Шкільна, 40', 9], ['Оріон', 'Паркова, 2', 3]];
    g.innerHTML = `<div class="col"><div class="wallet mono"><span>ГАМАНЕЦЬ «НЕПТУН»</span><b id="sum">$0</b></div>
      <div class="ledger">${L.map(([n, a, d], i) => `<button class="lrow" data-i="${i}"><span class="box"></span><span class="ln"><b>${n}</b><small>${a}</small></span><span class="pay ${d && d <= 5 ? 'ok' : 'late'}">${d ? 'оплата ' + d + ' числа' : 'не оплачено'}</span></button>`).join('')}</div></div>`;
    const sel = new Set();
    const upd = () => { api.count(`У СПИСКУ НАГОРУ <b>${sel.size}</b>`); $('#sum', g).textContent = '$' + ([...sel].filter(i => L[i][2] && L[i][2] <= 5).length * 6500).toLocaleString('uk-UA'); api.done(sel.size > 0); };
    upd();
    pick(g, '.lrow', b => { const i = +b.dataset.i; if (sel.has(i)) sel.delete(i); else sel.add(i); b.classList.toggle('on'); SFX.play('tick'); upd(); });
    return {
      beforeNext() {
        let bad = 0, miss = 0;
        L.forEach(([, , d], i) => { const paid = d && d <= 5; if (sel.has(i) && !paid) bad++; if (!sel.has(i) && paid) miss++; });
        for (let i = 0; i < bad; i++) api.sus(1, 'Адреса без оплати у списку нагору: облік не сходиться');
        for (let i = 0; i < miss; i++) api.sus(1, 'Точка заплатила, але її не прикрили: свої почали дзвонити');
        SFX.play('stamp'); return bad + miss ? 1800 : 300;
      },
    };
  },
};

// ---------- 4. Збій ----------
SC[4] = {
  title: 'Збій', emo: 'angry', cover: () => slice(LOC.kRaid()), bg: () => LOC.kCourt(),
  voice: 'Помилились з адресою і прийшли з обшуком до наших. Дзвоню Прайсу. Техніку повертаємо через Центральний районний суд: *п\'ять однакових скарг*, щоб одна точно потрапила до потрібного судді.',
  storyNotif: { who: 'prais', msg: 'Не кіпішуй. Техніку повернемо через суд, тихенько.', at: 2600 },
  task: 'Зроби п\'ять скарг однаковими: торкнись кожного поля, що відрізняється від зразка. Потім ДАЛІ.',
  play(g, api) {
    const REF = ['ТОВ «Тихий двір»', 'повернути техніку', '03.11'];
    const ROWS = [REF.slice(), ['ТОВ «Тихий дворик»', 'повернути техніку', '03.11'], REF.slice(), ['ТОВ «Тихий двір»', 'повернути гроші', '03.11'], ['ТОВ «Тихий двір»', 'повернути техніку', '04.11']];
    g.innerHTML = `<div class="col"><div class="cmp ref"><span class="no mono">ЗРАЗОК</span>${REF.map(v => `<span class="fv">${v}</span>`).join('')}</div>
      ${ROWS.map((r, i) => `<div class="cmp"><span class="no mono">№${i + 1}</span>${r.map((v, j) => `<button class="fv ${v !== REF[j] ? 'diff' : ''}" data-r="${i}" data-j="${j}">${v}</button>`).join('')}</div>`).join('')}</div>`;
    let left = $$('.fv.diff', g).length; const total = left;
    const upd = () => api.count(`ВИПРАВЛЕНО <b>${total - left}</b> / ${total}`); upd(); api.done(true);
    pick(g, 'button.fv', b => {
      if (b.classList.contains('diff')) { b.classList.remove('diff'); b.classList.add('fixed'); b.textContent = REF[+b.dataset.j]; left--; SFX.play('paper'); haptic(); upd(); }
      else if (!b.classList.contains('fixed')) { shake(b); SFX.play('soft'); }
    });
    return {
      beforeNext() {
        if (left) api.sus(left, 'Скарги відрізняються: видно, що їх писали пачкою');
        notify('prais', left ? 'Розписали, але судді не сподобалось, що скарги різні.' : 'Розписали на потрібного суддю. Техніку віддадуть.', { stay: true });
        return 2200;
      },
    };
  },
};

// ---------- 5. Стоп ----------
SC[5] = {
  title: 'Стоп', emo: 'angry',
  cover: () => `<svg viewBox="0 0 390 360" preserveAspectRatio="xMidYMid slice"><rect width="390" height="360" fill="#0d0f13"/><rect x="40" y="40" width="310" height="200" rx="8" fill="#1a1d22"/><rect x="52" y="52" width="286" height="176" fill="#0f1a2a"/>
    <rect x="52" y="170" width="286" height="40" fill="#d63b30"/><text x="64" y="186" font-family="OS" font-weight="700" font-size="11" fill="#fff" letter-spacing="1">ТЕРМІНОВО</text><text x="64" y="202" font-family="JB" font-size="9.5" fill="#fff">Президент доручив взятися за кол-центри</text>
    <rect x="52" y="210" width="286" height="18" fill="#111"/><text x="64" y="223" font-family="JB" font-size="8" fill="#cfc8b8">У ЦЕНТРАЛЬНІЙ ПРОКУРАТУРІ НАРАДА · НАЖИВО</text>
    <circle cx="195" cy="110" r="30" fill="#2a3442"/><rect x="155" y="140" width="80" height="30" fill="#2a3442"/><rect x="180" y="240" width="30" height="40" fill="#1a1d22"/><rect x="140" y="280" width="110" height="10" fill="#1a1d22"/></svg>`,
  bg: () => LOC.kRaid(),
  voice: 'Президент доручив взятися за кол-центри, у прокуратурі нарада. Прайс і Акім кажуть: зупиняйтесь, міняйте адреси, сідайте по квартирах. Я їм віддав купу грошей, *а мені розповідають казки*.',
  storyNotif: { who: 'akim', msg: 'Все на паузу. Адреси міняйте, сідайте по квартирах. Без варіантів.', at: 2800 },
  task: '25 секунд: перевези 5 кол-центрів з офісів по квартирах, одна точка на квартиру.',
  play(g, api) {
    const O = ['Тихий двір', 'Альфа-Дзвін', 'Оріон', 'Північний вітер', 'Колібрі'];
    const A = ['Кв. 12', 'Кв. 47', 'Кв. 3', 'Кв. 88', 'Кв. 105'];
    g.innerHTML = `<div class="col"><div class="tline mono"><span>ДО ОБШУКІВ</span><b id="tm">25</b></div><div class="tbar"><i id="tb"></i></div>
      <div class="items">${O.map((n, i) => `<div class="chip big off" data-item="o${i}">ОФІС<b>${n}</b></div>`).join('')}</div>
      <div class="apts">${A.map((n, i) => `<div class="zbox apt" data-zone="a${i}"><h4>${n}</h4><small class="mono">ЖИТЛОВИЙ</small><div class="in"></div></div>`).join('')}</div></div>`;
    let placed = 0, left = 25000, over = false; const occ = {};
    const upd = () => api.count(`ПЕРЕВЕЗЕНО <b>${placed}</b> / 5`); upd();
    const dd = dnd(g, {
      drop(it, z) {
        if (over || it.classList.contains('used')) return;
        if (occ[z.dataset.zone]) { api.sus(1, 'Дві точки в одній квартирі: сусіди скаржаться на шум'); z.classList.add('over'); }
        occ[z.dataset.zone] = 1; it.classList.add('used'); placed++;
        $('.in', z).appendChild(el(`<i class="pop">${O[+it.dataset.item.slice(1)]}</i>`)); SFX.play('paper'); haptic(); upd();
        if (placed === 5) end();
      },
    });
    const stop = ticker(dt => {
      if (over) return; left -= dt;
      $('#tm', g).textContent = Math.max(0, Math.ceil(left / 1000)); $('#tb', g).style.width = Math.max(0, left / 250) + '%'; $('.tbar', g).classList.toggle('low', left < 7000);
      if (left <= 0) end();
    });
    function end() {
      if (over) return; over = true; stop(); dd.clear();
      const rest = 5 - placed; for (let i = 0; i < rest; i++) api.sus(1, 'Офіс працював і після наради');
      after(rest ? 1600 : 600, reply);
    }
    function reply() {
      api.task('Акім чекає відповіді. Ти злий, але що напишеш у месенджер?');
      api.count('ВІДПОВІДЬ АКІМУ');
      const R = [['Зрозумів. Переїжджаємо.', 0], ['Я вам сорок тисяч заніс, а ви мені казки розповідаєте?', 1], ['Наберу з нового номера.', 0]];
      g.innerHTML = `<div class="col chat fadein"><div class="bub">${mini('akim')}<div><small class="mono">АКІМ</small>Все на паузу. Адреси міняйте, сідайте по квартирах. Без варіантів.</div></div>
        <div class="opts">${R.map(([t], i) => `<button class="opt" data-i="${i}">${t}</button>`).join('')}</div></div>`;
      pick(g, '.opt', b => {
        if ($('.opt.picked', g)) return; const r = R[+b.dataset.i];
        b.classList.add('picked'); $$('.opt', g).forEach(x => { if (x !== b) x.classList.add('no'); });
        $('.chat', g).insertBefore(el(`<div class="bub me pop"><div><small class="mono">КРИМІНАЛ</small>${r[0]}</div></div>`), $('.opts', g));
        if (r[1]) api.sus(1, 'Сума за дах у месенджері: «сорок тисяч»'); else SFX.play('ok');
        api.count('ВІДПРАВЛЕНО'); api.done();
      });
    }
  },
};

// ---------- 6. LEAF7 ----------
SC[6] = {
  title: 'LEAF7', emo: 'calm', cover: () => slice(LOC.kLeaf()), bg: () => LOC.kLeaf(),
  voice: 'Ще в мене частка з обороту мережі магазинів LEAF7. Шукаю вихід на "міністра". Журналіст-розслідувач готує сюжет, тож обшуки будуть показові, і *нас попередять заздалегідь*.',
  storyNotif: { who: 'akim', msg: 'У четвер прийдуть на три точки: Лісова, Мирна, Паркова. Для камер.', at: 2800 },
  task: 'Прибери товар з вітрин тільки на трьох точках, які назвав Акім. Решта працює як завжди.',
  play(g, api) {
    const S = [['Лісова, 14', 1], ['Садова, 8', 0], ['Мирна, 21', 1], ['Шкільна, 40', 0], ['Паркова, 2', 1], ['Річкова, 3', 0]];
    notify('akim', 'У четвер прийдуть на три точки: Лісова, Мирна, Паркова. Для камер.', { stay: true });
    g.innerHTML = `<div class="col"><div class="shops">${S.map(([a], i) => `<button class="shop" data-i="${i}"><span class="sign">LEAF7</span><span class="win"></span><b>${a}</b><small class="mono">ПРАЦЮЄ</small></button>`).join('')}</div></div>`;
    const off = new Set();
    const upd = () => { api.count(`ВІТРИН ПРИБРАНО <b>${off.size}</b>`); api.done(off.size > 0); }; upd();
    pick(g, '.shop', b => { const i = +b.dataset.i; if (off.has(i)) off.delete(i); else off.add(i); b.classList.toggle('shut'); $('small', b).textContent = off.has(i) ? 'ВІТРИНА ПОРОЖНЯ' : 'ПРАЦЮЄ'; SFX.play('paper'); haptic(); upd(); });
    return {
      beforeNext() {
        let pen = 0;
        S.forEach(([, r], i) => { if (r && !off.has(i)) { pen++; api.sus(1, 'На показовому обшуку LEAF7 знайшли товар'); } if (!r && off.has(i)) { pen++; api.sus(1, 'Закрились точки, куди ніхто не йшов: видно, що попередили'); } });
        notify('narr', 'Четвер. Обшуки пройшли на камери.', { stay: true });
        return pen ? 2000 : 1200;
      },
    };
  },
};

// ---------- 7. Цех ----------
SC[7] = {
  title: 'Цех', emo: 'calm', cover: () => slice(LOC.kPrint()), bg: () => LOC.kPrint(),
  voice: 'Паша і Консультант запускають цех. Я в це руками не лізу, моє діло: *щоб партія доїхала до Праги* і там її забрали.',
  storyNotif: { who: 'pasha', msg: 'Партія готова. На коробках написав "буклети". Ну, майже на всіх.', at: 2400 },
  task: 'Переклей коробку з неправильним написом, потім розклади 6 коробок по трьох рейсах до Праги, не більше двох у бус.',
  play(g, api) {
    g.innerHTML = `<div class="col center"><div class="tok">${[1, 2, 3, 4, 5, 6].map(i => `<div class="raid box7 ${i === 4 ? 'bad' : ''}" data-item="b${i}">${i === 4 ? 'ЄВРО' : 'БУКЛЕТИ'}<small>№${i}</small></div>`).join('')}</div>
      <div class="hint mono" id="hint">Торкнись червоної коробки, щоб переклеїти напис</div>
      <div class="weeks">${['ПН', 'СР', 'ПТ'].map((d, i) => `<div class="week" data-zone="w${i}"><h4>РЕЙС ${d}</h4><div class="cap mono">0 / 2 · ПРАГА</div><div class="slots"></div></div>`).join('')}</div></div>`;
    let placed = 0; const cnt = {}, over = {}; let fixed = false;
    const upd = () => api.count(`У РЕЙСАХ <b>${placed}</b> / 6`); upd();
    dnd(g, {
      tapItem(it) { if (it.classList.contains('bad')) { it.classList.remove('bad'); it.firstChild.textContent = 'БУКЛЕТИ'; fixed = true; $('#hint', g).textContent = 'Напис переклеєно'; SFX.play('paper'); haptic(); return true; } return false; },
      drop(it, z) {
        if (it.classList.contains('used')) return;
        const k = z.dataset.zone; cnt[k] = (cnt[k] || 0) + 1; it.classList.add('used'); placed++;
        if (it.classList.contains('bad')) api.sus(2, 'Коробка з написом «євро» доїхала до кордону');
        $('.slots', z).appendChild(el(`<i class="pop">№${it.dataset.item.slice(1)}</i>`)); $('.cap', z).textContent = `${cnt[k]} / 2 · ПРАГА`; SFX.play('stamp');
        if (cnt[k] > 2) { z.classList.add('over'); if (!over[k]) { over[k] = 1; api.sus(1, 'Перевантажений бус: на кордоні відкрили багажник'); } }
        upd(); if (placed === 6) { api.done(); notify('kons', 'Прага на зв\'язку. Забрали.', { stay: true }); }
      },
    });
  },
};

// ---------- 8. Брудна робота ----------
SC[8] = {
  title: 'Брудна робота', emo: 'calm', cover: () => slice(LOC.kStreet()), bg: () => LOC.kStreet(),
  prelude: '23:47',
  voice: 'Біля спортклубу комерсанту "пояснили", що він неправий. Мене там не було, я чекав дзвінка. Тепер головне, *щоб це лишилось хуліганкою*.',
  task: 'Читай доповіді Консультанта і обирай відповідь, з якою справа лишиться хуліганкою. Потім почисти телефон.',
  play(g, api) {
    const STEPS = [
      ['Перехоплення немає. Камери "Міські очі" на Спортивній того вечора не писали.', [['Добре. Пиши як є.', 0], ['Скинь мені записи з сусідніх камер.', 'Запит на записи камер з його номера'], ['Дай номер чергового, сам поговорю.', 'Дзвінок черговому з його телефону']]],
      ['Заявник каже, що в нього забрали телефон. Тоді це вже грабіж, не хуліганка.', [['Пиши грабіж, потім розберемось.', 'Грабіж: справа пішла б до слідчих, а не до дільничного'], ['Хай Акім вирішує.', 'Служба в справі про бійку: зайвий слід'], ['Телефон знайшовся. Хуліганка.', 0]]],
      ['Матеріали в дільничного. Кваліфікація: хуліганство.', [['Прийнято.', 0], ['Красава. Конверт у машині.', 'Конверт за кваліфікацію прямо в листуванні'], ['Видали цю переписку.', 0]]],
    ];
    let step = 0;
    g.innerHTML = `<div class="col chat"><div class="thread"></div><div class="opts"></div></div>`;
    const th = $('.thread', g), op = $('.opts', g);
    const upd = () => api.count(`ДОПОВІДЕЙ <b>${Math.min(step, 3)}</b> / 3`);
    function show() {
      upd();
      if (step >= STEPS.length) return wipe();
      const [msg, R] = STEPS[step];
      th.appendChild(el(`<div class="bub pop">${mini('kons')}<div><small class="mono">КОНСУЛЬТАНТ · РАЦІЯ</small>${msg}</div></div>`)); SFX.play('notif');
      op.innerHTML = R.map(([t], i) => `<button class="opt" data-i="${i}">${t}</button>`).join('');
      pick(op, '.opt', b => {
        const r = R[+b.dataset.i]; op.innerHTML = '';
        th.appendChild(el(`<div class="bub me pop"><div><small class="mono">КРИМІНАЛ</small>${r[0]}</div></div>`));
        if (r[1]) api.sus(1, r[1]); else SFX.play('ok');
        while (th.children.length > 3) th.firstChild.remove();
        step++; after(900, show);
      });
    }
    after(300, show);
    function wipe() {
      api.task('Почисти телефон: видали чати про цей вечір. Решту не чіпай, порожній телефон теж підозрілий.');
      const CH8 = [['kons', 'Консультант', 'рація, доповіді', 1], ['bokser', 'Боксер', '«зроблено»', 1], ['meks', 'Мексиканець', 'тариф на грудень', 0], ['akim', 'Акім', 'перепустки', 0], [null, 'Мама', 'купи хліба', 0], [null, 'Шиномонтаж', 'запис на суботу', 0]];
      g.innerHTML = `<div class="col"><div class="mlist">${CH8.map(([w, n, s], i) => `<button class="mrow" data-i="${i}">${w ? mini(w) : `<span class="mpic ltr">${n[0]}</span>`}<span class="ln"><b>${n}</b><small>${s}</small></span><span class="del mono">ВИДАЛИТИ</span></button>`).join('')}</div></div>`;
      const gone = new Set();
      const upd2 = () => { api.count(`ВИДАЛЕНО ЧАТІВ <b>${gone.size}</b>`); api.done(gone.size > 0); }; upd2();
      pick(g, '.mrow', b => { const i = +b.dataset.i; if (gone.has(i)) return; gone.add(i); b.classList.add('gone'); $('.del', b).textContent = 'ВИДАЛЕНО'; SFX.play('stamp'); haptic(); upd2(); });
      CUR.game.beforeNext = () => {
        let p = 0;
        CH8.forEach(([, n, , bad], i) => { if (bad && !gone.has(i)) { p++; api.sus(1, `Чат з абонентом «${n}» лишився в телефоні`); } });
        if (gone.size >= 5) { p++; api.sus(1, 'Телефон чистий до нуля: так чистять тільки перед обшуком'); }
        notify('narr', 'Це не перший такий епізод у його біографії.', { stay: true });
        return p ? 2400 : 1800;
      };
    }
    return {};
  },
};

// ---------- 9. Ціна даху ----------
SC[9] = {
  title: 'Ціна даху', emo: 'fear',
  cover: () => `<svg viewBox="0 0 390 360" preserveAspectRatio="xMidYMid slice"><rect width="390" height="360" fill="#120b0a"/>
    <g transform="translate(30 40) scale(1.1)">${ITEMS.pass.replace(/<\/?svg[^>]*>/g, '')}</g><g transform="translate(220 30) scale(1.2)">${ITEMS.giftbox.replace(/<\/?svg[^>]*>/g, '')}</g>
    <g transform="translate(40 190) scale(1.1)">${ITEMS.envelope.replace(/<\/?svg[^>]*>/g, '')}</g><g transform="translate(210 180) scale(1.4) rotate(-6 60 60)">${ITEMS.photo.replace(/<\/?svg[^>]*>/g, '')}</g></svg>`,
  bg: () => LOC.kGarage(),
  voice: 'Дах коштує дорого: гроші щомісяця, перепустки, водій із посвідченням Служби, ніж у подарунок на день народження. А тепер мені скидають фото з наради європейських поліцейських, і *там є я*. Значить, потрібна страховка: компромат на всіх.',
  storyNotif: { who: 'kons', msg: 'Глянь, це з наради. Третій зліва на слайді: ти.', at: 3000 },
  task: 'Збери на флешку компромат на своїх покровителів. Те, що топить тільки тебе, туди не клади.',
  play(g, api) {
    const F = [['Аудіо: Прайс про суддю', 0], ['Твоє селфі з ножем-подарунком', 1], ['Фото: Акім біля LEAF7', 0], ['Листування: тариф з Акімом', 0], ['Твої чати з Мексиканцем', 1], ['Відео: водій Служби з конвертом', 0]];
    g.innerHTML = `<div class="col"><div class="files">${F.map(([n], i) => `<div class="file" data-item="f${i}"><span class="ic"></span>${n}</div>`).join('')}</div>
      <div class="zbox usbz" data-zone="usb">${ITEMS.usb}<div><h4>СТРАХОВКА</h4><small class="mono" id="usbn">0 ФАЙЛІВ</small></div></div></div>`;
    let good = 0, n = 0;
    const upd = () => api.count(`НА ФЛЕШЦІ <b>${good}</b> / 4`); upd();
    dnd(g, {
      auto: () => $('.usbz', g),
      drop(it, z) {
        if (it.classList.contains('used')) return;
        const f = F[+it.dataset.item.slice(1)]; it.classList.add('used'); n++; $('#usbn', g).textContent = n + ' ФАЙЛІВ';
        if (f[1]) api.sus(1, 'У страховці докази на самого себе'); else { good++; SFX.play('paper'); haptic(); }
        upd(); if (good === 4) after(700, hide);
      },
    });
    function hide() {
      api.task('Де сховати флешку?'); api.count('СХОВАНКА');
      const H = [['Сейф удома', 'Флешка в домашньому сейфі: перше, що знайдуть на обшуку'], ['У адвоката', 0], ['Хмара з паролем «орбіта»', 'Той самий пароль, що й на гаманці «Нептун»']];
      g.innerHTML = `<div class="col"><div class="qhead fadein">ДЕ СХОВАТИ СТРАХОВКУ</div><div class="opts">${H.map(([t], i) => `<button class="opt" data-i="${i}">${t}</button>`).join('')}</div></div>`;
      pick(g, '.opt', b => {
        if ($('.opt.picked', g)) return; const h = H[+b.dataset.i];
        b.classList.add('picked'); $$('.opt', g).forEach(x => { if (x !== b) x.classList.add('no'); });
        if (h[1]) api.sus(1, h[1]); else SFX.play('stamp');
        api.count('СХОВАНО'); api.done();
      });
    }
  },
};

// ---------- 10. Бюро ----------
SC[10] = {
  title: 'Бюро', emo: 'fear', cover: () => slice(LOC.kBureau()), bg: () => LOC.kBureau(),
  voice: 'Свідок хоче дати Бюро показання, що справу на нього сфальшували. Мені це вже скинули в месенджер. *Пересилаю Акіму*: він розбереться.',
  task: 'Перешли повідомлення Акіму. Тільки йому.',
  play(g, api) {
    const C = [['prais', 'Прайс'], ['meks', 'Мексиканець'], [null, 'Похоронне бюро', 'група · 14 учасників'], ['akim', 'Акім'], ['kons', 'Консультант']];
    g.innerHTML = `<div class="col chat"><div class="bub fwd">${'<span class="mpic ltr">?</span>'}<div><small class="mono">ПЕРЕСЛАНЕ · НЕВІДОМИЙ НОМЕР</small>Свідок записався на прийом у Бюро на четвер. Каже, справу на нього зробили.</div></div>
      <div class="dhead mono">ПЕРЕСЛАТИ КОМУ</div><div class="mlist">${C.map(([w, n, s], i) => `<button class="mrow" data-i="${i}">${w ? mini(w) : `<span class="mpic ltr">${n[0]}</span>`}<span class="ln"><b>${n}</b><small>${s || 'був у мережі нещодавно'}</small></span><span class="del mono">НАДІСЛАТИ</span></button>`).join('')}</div></div>`;
    api.count('ПЕРЕСЛАНО <b>0</b>');
    let done = false;
    pick(g, '.mrow', b => {
      if (done || b.classList.contains('sent')) return; const c = C[+b.dataset.i];
      b.classList.add('sent'); $('.del', b).textContent = 'ДОСТАВЛЕНО';
      if (c[1] !== 'Акім') { api.sus(1, `Переслав не тому (${c[1]}): ланцюжок пересилань у справі`); return; }
      done = true; SFX.play('ok'); api.count('ПЕРЕСЛАНО <b>АКІМУ</b>');
      after(1200, () => notify('akim', 'Прочитав. Розберусь.', { stay: true }));
      after(3200, () => { setEmo('fear'); SFX.play('drone'); haptic('err'); notify('narr', 'Тієї ж ночі Бюро відкрило нове провадження.', { stay: true }); });
      after(5400, () => runEnding('Досудове<br>розслідування<br><span>триває</span>', 'long'));
    });
  },
};
})();
