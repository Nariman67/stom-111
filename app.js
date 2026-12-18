(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const C = window.Curtain, calm = C.calm, root = document.documentElement;
  if (new URLSearchParams(location.search).has('still')) root.classList.add('still');
  const rub = n => n.toLocaleString('ru-RU').replace(/\s/g, '\u00a0') + '\u00a0₽';
  const NB = '\u00a0';

  /* ---------- данные клиники ---------- */
  const WORKS = [
    { k: 'rest', name: 'Сколы на передних зубах', sv: 'lechenie' },
    { k: 'chist', name: 'Чистка от налёта', sv: 'chistka' },
    { k: 'car', name: 'Кариес, врач Омаров Арсен', sv: 'lechenie', dr: 'arsen' },
    { k: 'pulp', name: 'Разрушенный зуб, врач Омаров Арсен', sv: 'lechenie', dr: 'arsen' },
    { k: 'skol', name: 'Щербинка на переднем зубе, врач Омаров Арсен', sv: 'lechenie', dr: 'arsen' }
  ];
  const SERV = [
    { k: 'lechenie', name: 'Лечение', img: 'lechenie', alt: 'Фарфоровый зуб в скорлупе грецкого ореха',
      rows: [['Кариес', 'от ' + rub(1800)], ['Каналы', 'от ' + rub(4000)], ['Восстановление зуба', 'от ' + rub(3500)], ['Лечение дёсен, 5 посещений', rub(4000)]] },
    { k: 'detyam', name: 'Детям', img: 'detyam', alt: 'Мышонок в короне держит молочный зуб',
      rows: [['Кариес', 'от ' + rub(1800)], ['Пульпит', 'от ' + rub(2200)], ['Удаление молочного зуба', 'от ' + rub(500)], ['Чистка', 'от ' + rub(1500)]] },
    { k: 'koronki', name: 'Коронки', img: 'koronki', alt: 'Зуб в золотой короне',
      rows: [['Металлокерамика', 'от ' + rub(6000)], ['Цирконий', 'от ' + rub(14000)], ['Временная коронка', rub(2000)], ['Съёмный протез', 'от ' + rub(15000)]] },
    { k: 'implant', name: 'Импланты', img: 'implant', alt: 'Зуб на золотом винте',
      rows: [['Osstem, Корея', 'от ' + rub(25000)], ['Impro, Германия', 'от ' + rub(30000)], ['AnyRidge, Корея', 'от ' + rub(35000)], ['Straumann, Швейцария', 'от ' + rub(45000)]],
      note: 'Цена за установку импланта. Коронка на имплант отдельно, от ' + rub(15000) + '.' },
    { k: 'chistka', name: 'Чистка', img: 'chistka', alt: 'Зуб в искристом снегу и щётка',
      rows: [['Ультразвук, обе челюсти', rub(2000)], ['Air Flow', rub(2000)], ['Чистка пастой', rub(500)]] },
    { k: 'udalenie', name: 'Удаление', img: 'udalenie', alt: 'Зуб с золотым бантом в бархатной коробочке',
      rows: [['Молочный зуб', 'от ' + rub(500)], ['Зуб мудрости', 'от ' + rub(2500)]] }
  ];
  const DOCS = [
    { k: 'arsen', name: 'Омаров Арсен', dat: 'Омарову Арсену', what: 'Лечение и восстановление', sv: 'lechenie', works: ['car', 'pulp', 'skol'],
      q: 'Особенно выделю стоматолога Арсена как педантичного, аккуратного, ответственного, щепетильного профессионала', by: 'Жора Жоров, Яндекс\u00a0Карты' },
    { k: 'ahmed', name: 'Кадиев Ахмед', dat: 'Кадиеву Ахмеду', what: 'Импланты и коронки', sv: 'implant',
      q: 'Спасибо Ахмеду за аккуратную установку коронок', by: 'Заира М, Яндекс\u00a0Карты' },
    { k: 'saniyat', name: 'Салимгереева Саният', dat: 'Салимгереевой Саният', what: 'Лечение, приём детей', sv: 'detyam',
      q: 'Очень хороший врач, знает свою работу и очень компетентная', by: 'А М, 2ГИС' },
    { k: 'ilyas', name: 'Темаев Ильяс', dat: 'Темаеву Ильясу', what: 'Лечение', sv: 'lechenie',
      q: 'Сын остался довольным. Сказал что его лечил самый лучший доктор. Спасибо доктору Ильясу!', by: 'Эсмира Занкаринова, 2ГИС' }
  ];
  const REV = [
    ['Теперь не страшно приходить даже на такие волнительные процедуры', 'Екатерина Григорьева, Яндекс\u00a0Карты'],
    ['Цены адекватные, никаких навязанных услуг. Теперь только сюда!', 'Патимат Абдулаева, Яндекс\u00a0Карты'],
    ['Поменял 3-4 стоматологов. Остановился на этой', 'М И, Яндекс\u00a0Карты'],
    ['Ребенок доволен и не боится пойти вновь', 'Angel9999, Яндекс\u00a0Карты'],
    ['Начиная с порога царит атмосфера обнадеживающего спокойствия', 'Зухра Мусаева, Яндекс\u00a0Карты']
  ];
  const servBy = k => SERV.find(s => s.k === k), docBy = k => DOCS.find(d => d.k === k);

  /* ---------- Щелкунчик: рот, три зуба, челюсть ---------- */
  const doll = $('#doll'), scene = $('#scene'), NS = 'http://www.w3.org/2000/svg';
  const M = { x: 334, y: 799, w: 232, up: 60, lo: 44, jw: 360, jh: 520, jox: 64, n: 6 };
  const LOST = [1, 3, 4], teeth = [];
  (() => {
    const pc = (v, t) => (v / t * 100) + '%', mouth = $('#mouth'), jaw = $('.jaw', doll);
    mouth.remove();
    const cav = document.createElement('i');
    Object.assign(cav.style, { position: 'absolute', left: pc(M.x - 4, 900), top: pc(M.y - 2, 1240), width: pc(M.w + 8, 900), height: pc(M.up + M.lo + 34, 1240), background: 'linear-gradient(#170203,#3a0709 60%,#1c0304)', borderRadius: '4%' });
    doll.insertBefore(cav, jaw);
    Object.assign(jaw.style, { left: pc(M.x - M.jox, 900), top: pc(M.y + M.up, 1240), width: pc(M.jw, 900), height: 'auto' });
    const tw = M.w / M.n;
    for (let i = 0; i < M.n; i++) {
      const t = new Image(); t.src = 'img/tooth.webp'; t.alt = '';
      Object.assign(t.style, { left: pc(M.x + i * tw + 1, 900), top: pc(M.y, 1240), width: pc(tw - 2, 900), height: pc(M.up, 1240) });
      doll.insertBefore(t, jaw); teeth.push(t);
    }
  })();
  const jaw = $('.jaw', doll), ones = $$('.one');
  const setJaw = v => { jaw.style.transform = `translateY(${v * 5.2}%)`; };
  function snap(times = 1) {
    if (calm) return Promise.resolve();
    const kf = [{ transform: 'translateY(0)' }, { transform: 'translateY(5.2%)', offset: .45, easing: 'cubic-bezier(.6,0,.9,.4)' }, { transform: 'translateY(0)' }];
    return jaw.animate(kf, { duration: 300, iterations: times, easing: 'ease-out' }).finished.catch(() => {});
  }
  function allLit() { teeth.forEach(t => t.style.opacity = 1); ones.forEach(o => o.classList.add('lit')); scene.style.setProperty('--glow', 1); setJaw(0); }
  async function story() {
    if (calm) return allLit();
    LOST.forEach(i => teeth[i].style.opacity = 0); setJaw(1);
    await wait(1150);
    const steps = [() => ones[0].classList.add('lit'), () => scene.style.setProperty('--glow', 1), () => ones[1].classList.add('lit')];
    for (let j = 0; j < 3; j++) {
      const t = teeth[LOST[j]]; t.style.opacity = 1;
      const a = t.animate([
        { transform: 'translateY(-1500%) rotate(-40deg) scale(1.9)', opacity: 0 },
        { transform: 'translateY(-900%) rotate(-24deg) scale(1.8)', opacity: 1, offset: .25 },
        { transform: 'translateY(0) rotate(0) scale(1)', opacity: 1, offset: .82, easing: 'ease-out' },
        { transform: 'translateY(-14%) scale(1.04)', offset: .9 },
        { transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.5,0,.8,.6)' });
      await wait(500); steps[j]();
      doll.animate([{ transform: 'none' }, { transform: 'translateY(.7%) scaleY(.992)' }, { transform: 'none' }], { duration: 240 });
      await Promise.race([a.finished.catch(() => {}), wait(700)]); await wait(90);
    }
    jaw.animate([{ transform: 'translateY(5.2%)' }, { transform: 'translateY(0)' }], { duration: 130, fill: 'none' });
    setJaw(0); await wait(170); await snap(2);
    (function idle() { setTimeout(async () => { if (!document.hidden && scrollY < innerHeight * .7) await snap(2); idle(); }, 6500); })();
  }
  scene.addEventListener('click', () => snap(3));

  /* ---------- занавес: открытие и переходы ---------- */
  let busy = false;
  const spot = el => { const t = $('h2', el).getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(root).getPropertyValue('--valance')); return Math.max(0, Math.round(t - (el.matches('.works,.book') ? Math.min(150, innerWidth * .16) : 34))); };
  async function jump(id) {
    const el = id === 'top' ? document.body : document.getElementById(id); if (!el || busy) return;
    const y = id === 'top' ? 0 : spot(el);
    const go = () => { scrollTo({ top: y, behavior: 'instant' }); history.replaceState(null, '', id === 'top' ? location.pathname + location.search : '#' + id); reveal(el); };
    if (calm || !C.S.ok || Math.abs(y - scrollY) < innerHeight * .6) { if (calm) go(); else { scrollTo({ top: y, behavior: 'smooth' }); } return; }
    busy = true; await C.close(620); go(); await wait(130); await C.open(1150); busy = false;
    if (id !== 'top') { el.tabIndex = -1; el.focus({ preventScroll: true }); }
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    e.preventDefault(); jump(a.getAttribute('href').slice(1));
  });

  /* ---------- снег ---------- */
  (() => {
    const cv = $('#snow'), x = cv.getContext('2d'); let W, H, P = [];
    const spr = document.createElement('canvas'); spr.width = spr.height = 32;
    const g = spr.getContext('2d'), gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    gr.addColorStop(0, 'rgba(255,248,232,1)'); gr.addColorStop(.35, 'rgba(255,244,222,.55)'); gr.addColorStop(1, 'rgba(255,240,210,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32);
    const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; const n = Math.round(Math.min(110, W / 11)); P = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, z: Math.random() ** 2, p: Math.random() * 6.3 })); };
    size(); let lw = innerWidth; addEventListener('resize', () => { if (innerWidth !== lw || innerHeight > H) { lw = innerWidth; size(); } });
    let last = 0, sy = scrollY;
    function frame(t) {
      if (!calm) requestAnimationFrame(frame);
      if (!calm && (document.hidden || t - last < 30)) return;
      const dt = Math.min(60, t - last) / 1000; last = t; const ds = scrollY - sy; sy = scrollY;
      x.clearRect(0, 0, W, H);
      for (const p of P) {
        p.y += dt * (16 + 46 * p.z) - ds * (.06 + .30 * p.z); p.p += dt * .7; const r = 2.6 + 9 * p.z;
        if (p.y > H + 12) { p.y = -12; p.x = Math.random() * W; } else if (p.y < -14) p.y = H + 10;
        x.globalAlpha = .28 + .5 * p.z; x.drawImage(spr, p.x + Math.sin(p.p) * (6 + 16 * p.z) - r, p.y - r, r * 2, r * 2);
      }
    }
    requestAnimationFrame(frame);
  })();

  /* ---------- до Нового года ---------- */
  (() => {
    const now = new Date(), ny = new Date(now.getFullYear() + 1, 0, 1), d = Math.ceil((ny - now) / 864e5); if (d > 60) return;
    const w = d % 10 === 1 && d % 100 !== 11 ? 'день' : d % 10 > 1 && d % 10 < 5 && (d % 100 < 10 || d % 100 > 20) ? 'дня' : 'дней';
    const el = $('#ny'); el.textContent = `До Нового года ${d}${NB}${w}`; el.hidden = false;
  })();

  /* ---------- до и после ---------- */
  const ba = $('#ba'), range = $('#baRange'); let cur = 0, touched = false;
  const setX = v => { ba.style.setProperty('--x', v + '%'); $('.t1', ba).style.opacity = v < 16 ? 0 : 1; $('.t2', ba).style.opacity = v > 84 ? 0 : 1; };
  function showWork(i) {
    cur = i; const w = WORKS[i]; ba.classList.remove('swap'); void ba.offsetWidth; ba.classList.add('swap');
    for (const [c, s, t] of [['.before', 'a', 'до'], ['.after', 'b', 'после']]) { const im = $(c, ba); im.srcset = `img/ba-${w.k}-${s}-s.webp 640w, img/ba-${w.k}-${s}.webp 1200w`; im.sizes = '(max-width:760px) 94vw, 860px'; im.src = `img/ba-${w.k}-${s}.webp`; im.alt = `${w.name}, ${t}`; }
    $('#baCap').textContent = w.name; range.value = 50; setX(50);
    $$('#baThumbs button').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
  }
  WORKS.forEach((w, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', w.name); b.innerHTML = `<img src="img/ba-${w.k}-b-s.webp" alt="" loading="lazy">`; b.onclick = () => { showWork(i); peek(); }; $('#baThumbs').append(b); });
  range.addEventListener('input', () => { touched = true; setX(+range.value); });
  function peek() {
    if (calm) return; touched = false; const t0 = performance.now();
    (function f(t) { if (touched) return; const k = Math.min(1, (t - t0) / 2400), v = 50 + Math.sin(k * Math.PI * 2) * 38 * (1 - k * .25); setX(v); range.value = v; if (k < 1) requestAnimationFrame(f); else { setX(50); range.value = 50; } })(t0);
  }
  showWork(0);

  /* ---------- услуги ---------- */
  const niche = $('#niche'); let sv = 0, svBusy = false;
  function svFill(i) {
    const s = SERV[i]; const im = $('#svImg'); im.srcset = `img/${s.img}-s.webp 640w, img/${s.img}.webp 1024w`; im.sizes = '(max-width:760px) 92vw, 500px'; im.src = `img/${s.img}.webp`; im.alt = s.alt;
    $('#svBody').innerHTML = `<ul class="rows">${s.rows.map(r => `<li><span>${r[0]}</span><b>${r[1]}</b></li>`).join('')}</ul><button type="button" class="btn">Записаться</button>${s.note ? `<p class="fine">${s.note}</p>` : ''}`;
    $('#svBody .btn').onclick = () => { pick('service', s.k); jump('book'); };
    $$('#svTabs button').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    return im.decode ? im.decode().catch(() => {}) : null;
  }
  async function showServ(i) {
    i = (i + SERV.length) % SERV.length; if (svBusy || i === sv) return; svBusy = true; sv = i;
    if (calm) { await svFill(i); svBusy = false; return; }
    niche.classList.remove('open'); $('#svBody').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, fill: 'forwards' });
    await wait(640); await svFill(i); $('#svBody').getAnimations().forEach(a => a.cancel());
    $('#svBody').animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.2,.75,.2,1)' });
    niche.classList.add('open'); await wait(420); svBusy = false;
  }
  SERV.forEach((s, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = s.name; b.onclick = () => showServ(i); $('#svTabs').append(b); });
  $('#svPrev').onclick = () => showServ(sv - 1); $('#svNext').onclick = () => showServ(sv + 1);
  svFill(0); if (calm) niche.classList.add('open');
  { let x0 = null; niche.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true }); niche.addEventListener('touchend', e => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 46) showServ(sv + (d < 0 ? 1 : -1)); }); }

  /* ---------- врачи ---------- */
  const dlg = $('#dlg');
  DOCS.forEach(d => {
    const b = document.createElement('button'); b.type = 'button';
    b.innerHTML = `<span class="fig"><img src="img/dr-${d.k}.webp" alt="" loading="lazy"></span><strong>${d.name.replace(' ', '<br>')}</strong><small>${d.what}</small>`;
    b.onclick = () => openDoc(d); $('#cast').append(b);
  });
  function openDoc(d) {
    const wk = d.works ? `<div class="wk">${d.works.map(k => { const w = WORKS.find(x => x.k === k); return `<figure><div class="pair"><img src="img/ba-${k}-a-s.webp" alt="До" width="640" height="480"><img src="img/ba-${k}-b-s.webp" alt="После" width="640" height="480"></div><figcaption>${w.name.split(',')[0]}</figcaption></figure>`; }).join('')}</div>` : '';
    $('#dlgIn').innerHTML = `<button class="x" type="button" aria-label="Закрыть"><svg viewBox="0 0 22 22"><path d="M3 3l16 16M19 3L3 19"/></svg></button><img src="img/dr-${d.k}.webp" alt=""><h3 id="dlgName">${d.name}</h3><p class="what">${d.what}</p>${wk}<blockquote>«${d.q}»<cite>${d.by}</cite></blockquote><button class="btn" type="button">Записаться</button>`;
    $('.x', dlg).onclick = () => dlg.close();
    $('.btn', dlg).onclick = () => { dlg.close(); pick('doctor', d.k); pick('service', d.sv); jump('book'); };
    dlg.showModal(); dlg.scrollTop = 0;
  }
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

  /* ---------- отзывы ---------- */
  let rv = 0, rvT; const quote = $('#quote');
  REV.forEach((r, i) => { const d = document.createElement('div'); d.innerHTML = `<p>«${r[0]}»</p><cite>${r[1]}</cite>`; quote.append(d); const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Отзыв ' + (i + 1)); b.onclick = () => { rvShow(i); clearInterval(rvT); }; $('#rvDots').append(b); });
  function rvShow(i) { rv = i % REV.length; [...quote.children].forEach((d, j) => d.classList.toggle('on', j === rv)); $$('#rvDots button').forEach((b, j) => b.setAttribute('aria-pressed', j === rv)); }
  rvShow(0);

  /* ---------- билет: запись ---------- */
  const form = $('#form'), err = $('#err');
  const chip = (box, name, val, html) => { const l = document.createElement('label'); l.innerHTML = `<input type="radio" name="${name}" value="${val}"><span>${html}</span>`; box.append(l); return l.firstChild; };
  SERV.forEach(s => chip($('#fService'), 'service', s.k, s.name)); chip($('#fService'), 'service', 'konsult', 'Консультация');
  chip($('#fDoctor'), 'doctor', 'any', 'Любой врач').defaultChecked = true; DOCS.forEach(d => chip($('#fDoctor'), 'doctor', d.k, d.name));
  const DAYS = [], fmt = (d, o) => d.toLocaleDateString('ru-RU', o);
  for (let i = 0; i < 9; i++) { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + i); if (i === 0 && new Date().getHours() >= 17) continue; if (DAYS.length < 7) DAYS.push(d); }
  DAYS.forEach((d, i) => chip($('#fDay'), 'day', i, `<small>${fmt(d, { weekday: 'short' })}</small>${fmt(d, { day: 'numeric', month: 'short' }).replace('.', '')}`));
  ['9:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'].forEach(t => chip($('#fTime'), 'time', t, t));
  function times() { const v = form.elements.day.value, today = v !== '' && DAYS[+v].toDateString() === new Date().toDateString(); $$('#fTime input').forEach(i => { i.disabled = today && parseInt(i.value) <= new Date().getHours(); if (i.disabled) i.checked = false; }); }
  form.addEventListener('change', () => { times(); err.textContent = ''; });
  function pick(name, val) { const i = $(`input[name=${name}][value=${val}]`, form); if (!$('#done').hidden) resetForm(); if (i) i.checked = true; }
  const tel = form.elements.phone;
  tel.addEventListener('focus', () => { if (!tel.value) tel.value = '+7 '; });
  tel.addEventListener('input', () => {
    let d = tel.value.replace(/\D/g, ''); if (d[0] === '8') d = '7' + d.slice(1); if (d && d[0] !== '7') d = '7' + d; d = d.slice(0, 11);
    let o = '+7'; if (d.length > 1) o += ' ' + d.slice(1, 4); if (d.length > 4) o += ' ' + d.slice(4, 7); if (d.length > 7) o += '-' + d.slice(7, 9); if (d.length > 9) o += '-' + d.slice(9, 11);
    tel.value = d.length ? o : '';
  });
  form.addEventListener('submit', async e => {
    e.preventDefault(); const f = form.elements, digits = tel.value.replace(/\D/g, '');
    $$('[aria-invalid]', form).forEach(i => i.removeAttribute('aria-invalid'));
    const bad = (m, el) => { err.textContent = m; if (el) { if (el.type !== 'radio') el.setAttribute('aria-invalid', 'true'); el.focus(); } };
    if (!f.service.value) return bad('Выберите, что нужно', $('[name=service]', form));
    if (f.day.value === '') return bad('Выберите день', $('[name=day]', form));
    if (!f.time.value) return bad('Выберите время', $('[name=time]:not(:disabled)', form));
    if (f.name.value.trim().length < 2) return bad('Напишите имя', f.name);
    if (digits.length !== 11) return bad('Проверьте номер телефона', tel);
    if (!f.agree.checked) return bad('Нужно согласие на обработку данных', f.agree);
    err.textContent = '';
    const s = servBy(f.service.value), d = docBy(f.doctor.value), day = fmt(DAYS[+f.day.value], { weekday: 'long', day: 'numeric', month: 'long' });
    const name = f.name.value.trim();
    if (!calm) { $('#ticketWrap').classList.add('torn'); await wait(760); await C.close(620); }
    const done = $('#done');
    done.innerHTML = `<img src="img/shar.webp" alt="Зуб в снежном шаре" width="680" height="680"><h3></h3><p class="r1"></p><p class="r2"></p><p class="fine">Это демо, заявка никуда не ушла. На готовом сайте она сразу придёт администратору.</p><button class="btn line" type="button">Записаться ещё раз</button>`;
    $('h3', done).textContent = `${name}, ждём вас`;
    $('.r1', done).textContent = `${day[0].toUpperCase() + day.slice(1)}, ${f.time.value}`;
    $('.r2', done).textContent = [s ? s.name : 'Консультация', d ? 'к ' + d.dat : 'любой врач'].join(', ');
    $('.btn', done).onclick = async () => { if (!calm) await C.close(520); resetForm(); scrollTo({ top: spot($('#book')), behavior: 'instant' }); C.open(900); };
    $('#ticketWrap').hidden = true; $('#book h2').textContent = 'Заявка принята'; done.hidden = false;
    scrollTo({ top: spot($('#book')), behavior: 'instant' }); done.focus({ preventScroll: true });
    if (!calm) await C.open(1300);
  });
  function resetForm() { form.reset(); times(); err.textContent = ''; $('#ticketWrap').classList.remove('torn'); $('#ticketWrap').hidden = false; $('#done').hidden = true; $('#book h2').textContent = 'Ваш билет к врачу'; }

  /* ---------- появление при прокрутке ---------- */
  const seen = new WeakSet();
  $$('section:not(.hero)').forEach(s => { [...s.children].forEach(el => { if (!el.matches('.garland,.tree')) el.classList.add('rv'); }); $$('.cast>button,.photos>img', s).forEach((el, i) => { el.classList.add('rv'); el.style.setProperty('--d', (Math.min(i % 4, 3 - i % 4) * .09) + 's'); }); });
  function reveal(sec) { if (sec && sec.querySelectorAll) $$('.rv', sec).forEach(el => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in'); }); }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; e.target.classList.add('in');
    if (e.target === ba && !seen.has(ba)) { seen.add(ba); setTimeout(peek, 700); }
    if (e.target.classList.contains('box')) setTimeout(() => niche.classList.add('open'), 350);
    if (e.target === quote && !rvT && !calm) rvT = setInterval(() => { if (!document.hidden) rvShow(rv + 1); }, 6000);
    io.unobserve(e.target);
  }), { threshold: .18, rootMargin: '0px 0px -6% 0px' });
  $$('.rv').forEach(el => io.observe(el));
  // высокие блоки (билет на телефоне) не должны ждать 18% высоты
  const ioTall = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ioTall.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  $$('.ticket-wrap,.photos,.cast,.price').forEach(el => ioTall.observe(el));
  const bar = $('.bar'); const hid = new Set(), bo = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? hid.add(e.target) : hid.delete(e.target)); bar.classList.toggle('show', !hid.size); }); [$('.hero .btn'), $('#ticketWrap')].forEach(el => bo.observe(el));
  const links = $$('.side a'), spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section').forEach(s => spy.observe(s));

  /* ---------- старт ---------- */
  (async () => {
    if (calm) return allLit();
    LOST.forEach(i => teeth[i].style.opacity = 0); setJaw(1);
    await Promise.race([Promise.all([$('.body', doll).decode?.().catch(() => {}), document.fonts.ready]), wait(2500)]);
    await wait(250);
    const id = location.hash.slice(1), el = id && document.getElementById(id);
    if (el && $('h2', el)) { scrollTo({ top: spot(el), behavior: 'instant' }); allLit(); await C.open(1500); return; }
    C.open(2300); story();
  })();
})();
