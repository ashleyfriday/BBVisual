/* Beloved Bumps · app behaviour and motion (GSAP) */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  gsap.defaults({ overwrite: 'auto' });
  if (reduceMotion) gsap.globalTimeline.timeScale(8);

  const device = $('#device');
  const wrap = $('#device-wrap');
  const CARD_STEP = 322; // 310 card + 12 gap
  const PHONE_TOP_CUT = 40; // height of the drawn status bar, hidden on phones

  const state = {
    scale: 1,
    screen: 'home',
    week: BB.user.week,
    weekOpen: false,
    weekSource: null,
    drawer: false,
    hasBookings: true,
    bookingTab: 'mine',
    exploreCat: 'packages',
    stage: BB.stages[0],
    seen: {},
  };

  /* ================= Device sizing ================= */

  function fit() {
    const vw = window.innerWidth;
    const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    const phone = vw <= 520;
    const s = phone ? vw / 390 : Math.min(1, (vh - 48) / 844, (vw - 48) / 390);
    // On a phone the frame is as tall as the screen, so the tab bar stays pinned to the bottom;
    // screens taller than that scroll inside it. The phone shows its own clock and battery, so the
    // drawn status bar (top 40px) is pushed off the top and the screen starts at the header.
    // Elsewhere the frame keeps the designed 844px height, status bar and all.
    const cut = phone ? PHONE_TOP_CUT : 0;
    const h = phone ? vh / s + cut : 844;
    state.scale = s;
    device.classList.toggle('is-phone', phone);
    device.style.transform = `translateY(${-cut * s}px) scale(${s})`;
    device.style.height = h + 'px';
    wrap.style.width = 390 * s + 'px';
    wrap.style.height = (h - cut) * s + 'px';
  }

  function relRect(el) {
    const d = device.getBoundingClientRect(), r = el.getBoundingClientRect(), s = state.scale;
    return { x: (r.left - d.left) / s, y: (r.top - d.top) / s, w: r.width / s, h: r.height / s };
  }

  /* ================= Toast ================= */

  const toastEl = $('#toast');
  let toastTl;
  gsap.set(toastEl, { xPercent: -50 });
  function toast(msg) {
    toastEl.textContent = msg;
    if (toastTl) toastTl.kill();
    toastTl = gsap.timeline()
      .fromTo(toastEl, { autoAlpha: 0, y: -12, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.35, ease: 'expo.out' })
      .to(toastEl, { autoAlpha: 0, y: -8, duration: 0.3, delay: 1.9, ease: 'power2.in' });
  }

  /* ================= Static renders ================= */

  function renderShell() {
    $$('[data-slot="greeting"]').forEach((slot) => { slot.innerHTML = BB.greeting(slot.dataset.hello); });
    $('#tabbar').innerHTML = BB.tabBar();
    $('#home-box').innerHTML = BB.homeBox();
    fillStacks();
    $('#home-thread path').setAttribute('d', threadPath());
    $('#wa-sheet').innerHTML = BB.whatsappSheet();

    // Week picker
    const track = $('.week-track');
    let html = '';
    for (let w = BB.weeks.min; w <= BB.weeks.max; w++) {
      html += `<button class="week-item" data-week="${w}" aria-label="Week ${w}">${w}${w === BB.user.todayWeek ? '<img class="today-dot" src="assets/icons-2/today-dot.svg" width="6" height="6" alt="">' : ''}</button>`;
    }
    track.innerHTML = html;

    // Week cards, each in a snap slot
    $('#week-cards').innerHTML = BB.weekCards.map((c) => `<div class="wslot">${c()}</div>`).join('');
    $('#week-dots').innerHTML = BB.weekCards.map((_, i) => `<button class="dot" data-dot="${i}" aria-label="Card ${i + 1}"></button>`).join('');

    // Explore pills and stage menu
    $('#explore-pills').insertAdjacentHTML('beforeend', BB.exploreCategories.map((c) => `<button class="pill tap" data-cat="${c.id}">${c.label}</button>`).join(''));
    $('#stage-menu').innerHTML = BB.stages.map((s) => `<button class="stage-opt" data-stage="${s}" role="option">${s}</button>`).join('');

    renderMyBookings();
  }

  /* The home thread runs behind the boxes, one repeat per week (390px); c is each box's centre (195 on
     screen, then a week's width either side). It starts exactly where the box cord ends on the right
     (c + 118.97, 520.68, heading up at -0.29), dips between boxes, and meets the next box cord's start
     (c + 273.77, 535.80, heading down at 0.123), so the two read as one thread. */
  function threadPath() {
    const R = (c) => [c + 118.97, 520.68];
    const L = (c) => [c + 273.77, 535.80];
    const seg = (c) => {
      const [rx, ry] = R(c), [lx, ly] = L(c), [nx, ny] = R(c + 390);
      return `C ${rx + 40} ${ry - 11.6} ${c + 165} 548 ${c + 195} 548 ` +   // out of the box cord, down into the dip
        `C ${c + 225} 548 ${lx - 40} ${ly - 4.9} ${lx} ${ly} ` +             // up into the next box cord
        `C ${lx + 60} ${ly + 7.4} ${nx - 60} ${ny + 17.4} ${nx} ${ny} `;     // hidden behind that box
    };
    let d = `M ${R(-975).join(' ')} `;
    for (let c = -975; c < 1170; c += 390) d += seg(c);
    return d;
  }

  /* ================= Navigation ================= */

  function updateTabbar(instant) {
    const bar = $('#tabbar');
    bar.dataset.look = state.screen;
    const tab = $(`.tab[data-tab="${state.screen}"]`, bar);
    $$('.tab', bar).forEach((t) => t.classList.toggle('is-on', t === tab));
    const i = ['home', 'journey', 'booking', 'library'].indexOf(state.screen);
    gsap.to($('.tab-pill', bar), { xPercent: i * 100, duration: instant ? 0 : 0.5, ease: 'expo.out' });
  }

  function showScreen(name, opts = {}) {
    if (name === state.screen && !opts.force) return;
    const to = $(`#screen-${name}`);
    state.screen = name;
    updateTabbar(opts.instant);
    to.classList.add('is-active');
    gsap.set(to, { zIndex: 2 });
    $$('.screen').forEach((s) => { if (s !== to) gsap.set(s, { zIndex: 1 }); });
    const done = () => $$('.screen').forEach((s) => { if (s.dataset.screen !== state.screen) { s.classList.remove('is-active'); gsap.set(s, { clearProps: 'opacity,transform' }); } });
    if (opts.instant) { gsap.set(to, { opacity: 1, y: 0 }); done(); }
    else gsap.fromTo(to, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.42, ease: 'power3.out', onComplete: done });
    onEnter(name);
  }

  function onEnter(name) {
    if (name === 'home') {
      if (!state.seen.home) introHomeBox(); else bounceObjects($('#home-box'));
    }
    if (name === 'journey') enterJourney();
    if (name === 'booking') setBookingTab(state.bookingTab, { instant: !state.seen.booking, force: true });
    if (name === 'library') gsap.fromTo('.lib-art', { y: 20, scale: 0.9, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.7, ease: 'expo.out' });
    state.seen[name] = true;
  }

  /* ================= The box ================= */

  // The Journey's "You are here" photo opens the week like a box but has no objects inside it
  const innerOf = (box) => $('.box-inner', box) || box;
  const rises = (box) => $$('.box-contents .obj', innerOf(box)).filter((o) => o.dataset.on !== '0').map((o) => $('.obj-rise', o));
  const maskRise = (box) => $('[data-obj="mask"] .obj-rise', innerOf(box));
  const maskOn = (box) => { const m = $('[data-obj="mask"]', innerOf(box)); return !!m && m.dataset.on !== '0'; };

  function applyWeek(box, week) {
    const items = BB.boxObjects(week);
    $$('.obj', innerOf(box)).forEach((o) => {
      const on = items.includes(o.dataset.obj);
      o.dataset.on = on ? '1' : '0';
      gsap.set(o, { autoAlpha: on ? 1 : 0 });
    });
    const title = $('.week-title', box);
    if (title) {
      title.textContent = 'Week ' + week;
      $('.week-sub', box).textContent = BB.boxSubtitle(week);
      box.setAttribute('aria-label', week === BB.user.week ? `Open week ${week}` : `Week ${week}, ${BB.boxSubtitle(week)}`);
    }
  }

  /* Option 2 is still: no idle bobbing of the objects or pulsing shadow */
  function startFloat() {}

  /* One quiet arrival: the thread draws across, the box settles in, the title and weeks follow */
  function introHomeBox() {
    const box = $('#home-box');
    const inner = $('.box-inner', box);
    const path = $('#home-thread path');
    const len = path.getTotalLength();
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    const tl = gsap.timeline({ delay: 0.1 });
    tl.to(path, { strokeDashoffset: 0, duration: 1.6, ease: 'expo.out', clearProps: 'strokeDasharray,strokeDashoffset' }, 0)
      .from(inner, { y: 16, opacity: 0, duration: 0.9, ease: 'expo.out' }, 0.15)
      .fromTo(rises(box), { y: 60 }, { y: 0, duration: 1, stagger: 0.12, ease: 'expo.out' }, 0.35)
      .from($$('.box-title > *', box), { y: 10, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'expo.out' }, 0.2)
      .from('.week-item', { opacity: 0, duration: 0.6, stagger: { each: 0.02, from: 'center' }, ease: 'power2.out' }, 0.5)
      .from('.week-selector', { opacity: 0, duration: 0.6, ease: 'power2.out' }, 0.55)
      .from('#home-hint', { opacity: 0, duration: 0.6 }, 1.1);
  }

  function bounceObjects(box) {
    gsap.fromTo(rises(box), { y: 40 }, { y: 0, duration: 0.6, stagger: 0.07, ease: 'expo.out' });
  }

  /* Week picker and switching weeks */

  function updatePicker(animate) {
    const idx = state.week - BB.weeks.min;
    $$('.week-item').forEach((b) => b.classList.toggle('is-on', +b.dataset.week === state.week));
    gsap.to('.week-track', { x: 135 - idx * 67.5, duration: animate ? 0.55 : 0, ease: 'power3.out' });
    if (animate) gsap.fromTo('.week-selector', { scale: 0.82 }, { scale: 1, duration: 0.45, ease: 'expo.out' });
    updateHomeJump();
  }

  /* "Back to week 25" under the week numbers: only away from this week, arrow pointing towards it */
  const homeJump = $('#home-jump');
  gsap.set(homeJump, { xPercent: -50, autoAlpha: 0, y: 10 });
  let homeJumpShown = false;
  function updateHomeJump() {
    const show = state.week !== BB.user.week;
    if (show) gsap.set('.home-jump-arrow', { rotation: state.week < BB.user.week ? 90 : -90 });
    if (show === homeJumpShown) return;
    homeJumpShown = show;
    gsap.to(homeJump, show ? { autoAlpha: 1, y: 0, duration: 0.35, ease: 'expo.out' } : { autoAlpha: 0, y: 10, duration: 0.25 });
  }

  let weekTl;
  const WEEK_GAP = 390; // one week along the thread

  function settleBox() {
    const box = $('#home-box');
    gsap.to(innerOf(box), { x: 0, rotation: 0, duration: 0.7, ease: 'expo.out' });
    gsap.to('#home-thread', { x: 0, duration: 0.7, ease: 'expo.out' });
    gsap.to($('.box-title', box), { x: 0, opacity: 1, duration: 0.35 });
  }

  /* Changing week slides along the thread: the old box leaves on one side while the next arrives on the other */
  function setWeek(n, dir) {
    const box = $('#home-box');
    const inner = innerOf(box);
    const title = $('.box-title', box);
    const thread = $('#home-thread');
    if (n < BB.weeks.min || n > BB.weeks.max || n === state.week) return settleBox();
    dir = dir || Math.sign(n - state.week);
    state.week = n;
    updatePicker(true);
    hideHint();
    if (weekTl) weekTl.kill();
    $$('.box-ghost', box).forEach((g) => g.parentNode.removeChild(g));

    // A copy of the current box and title leaves while the real ones come back as the new week
    const x0 = gsap.getProperty(inner, 'x') || 0;
    const r0 = gsap.getProperty(inner, 'rotation') || 0;
    const ghost = inner.cloneNode(true);
    ghost.classList.replace('box-inner', 'box-ghost');
    box.insertBefore(ghost, inner);
    const ghostTitle = title.cloneNode(true);
    ghostTitle.classList.replace('box-title', 'box-ghost');
    box.appendChild(ghostTitle);
    gsap.set(ghost, { x: x0, rotation: r0 });
    gsap.set(ghostTitle, { x: gsap.getProperty(title, 'x'), opacity: gsap.getProperty(title, 'opacity') });

    applyWeek(box, n);
    gsap.killTweensOf([...rises(box), maskRise(box)]);
    gsap.set(rises(box), { y: 95 });
    gsap.set(maskRise(box), { scale: 0.4, opacity: 0, y: -20 });
    // Boxes stay level while they slide, so their cord keeps meeting the thread
    gsap.set(inner, { x: x0 + dir * WEEK_GAP, rotation: 0, opacity: 1 });
    gsap.set(title, { x: dir * 160, opacity: 0 });

    const T = 0.75, ease = 'power3.inOut';
    weekTl = gsap.timeline();
    weekTl.to(ghost, { x: x0 - dir * WEEK_GAP, rotation: 0, duration: T, ease }, 0)
      .to(inner, { x: 0, rotation: 0, duration: T, ease }, 0)
      .fromTo(thread, { x: x0 }, { x: -dir * WEEK_GAP, duration: T, ease }, 0)
      .to(ghostTitle, { x: -dir * 160, opacity: 0, duration: 0.4, ease: 'power2.in' }, 0)
      .to(title, { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, T - 0.3)
      .add(() => {
        gsap.fromTo(rises(box), { y: 95 }, { y: 0, duration: 0.65, stagger: 0.08, ease: 'expo.out' });
        if (maskOn(box)) gsap.fromTo(maskRise(box), { scale: 0.4, opacity: 0, y: -20 }, { scale: 1, opacity: 1, y: 0, duration: 0.55, delay: 0.15, ease: 'expo.out' });
      }, T - 0.25)
      .add(() => {
        [ghost, ghostTitle].forEach((g) => g.parentNode && g.parentNode.removeChild(g));
        gsap.set(thread, { x: 0 }); // the thread repeats every week, so this is the same picture
      }, T);
  }

  function tapBox(box) {
    if (box.id === 'journey-box' || state.week === BB.user.week) return openWeek(box);
    // A sideways shake, box and thread together, so the cord stays joined
    const both = [innerOf(box), '#home-thread'];
    gsap.timeline()
      .to(both, { x: -7, duration: 0.07 })
      .to(both, { x: 7, duration: 0.09 })
      .to(both, { x: -3, duration: 0.08 })
      .to(both, { x: 0, duration: 0.25, ease: 'expo.out' });
    toast(state.week < BB.user.week ? `Week ${state.week} is done · only week ${BB.user.week} opens in this preview` : `Week ${state.week} isn’t ready yet · it ${BB.boxSubtitle(state.week).toLowerCase()}`);
  }

  function bindHomeBox() {
    const box = $('#home-box');
    const inner = () => innerOf(box);
    const title = () => $('.box-title', box);
    let start = null, dragging = false;

    box.addEventListener('pointerdown', (e) => {
      start = { x: e.clientX, y: e.clientY };
      dragging = false;
      box.setPointerCapture(e.pointerId);
    });
    box.addEventListener('pointermove', (e) => {
      if (!start) return;
      const dx = (e.clientX - start.x) / state.scale;
      if (!dragging && Math.abs(dx) > 8) dragging = true;
      if (dragging) {
        gsap.set(inner(), { x: dx * 0.55 });
        gsap.set('#home-thread', { x: dx * 0.55 });
        gsap.set(title(), { x: dx * 0.35, opacity: 1 - Math.min(Math.abs(dx) / 260, 0.7) });
      }
    });
    const end = (e) => {
      if (!start) return;
      const dx = (e.clientX - start.x) / state.scale;
      start = null;
      if (!dragging) return tapBox(box);
      if (Math.abs(dx) > 50) setWeek(state.week + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
      else settleBox();
    };
    box.addEventListener('pointerup', end);
    // The browser took the touch over (e.g. to scroll the page): not a tap, just let the box settle
    box.addEventListener('pointercancel', () => {
      if (!start) return;
      start = null;
      if (dragging) settleBox();
    });
    box.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tapBox(box); }
      if (e.key === 'ArrowRight') setWeek(state.week + 1, 1);
      if (e.key === 'ArrowLeft') setWeek(state.week - 1, -1);
    });

    $('span', homeJump).textContent = `Back to week ${BB.user.week}`;
    homeJump.addEventListener('click', () => setWeek(BB.user.week));

    $('.week-track').addEventListener('click', (e) => {
      const b = e.target.closest('.week-item');
      if (b) setWeek(+b.dataset.week);
    });
  }

  function hideHint() {
    if (state.seen.hint) return;
    state.seen.hint = true;
    gsap.to('#home-hint', { opacity: 0, y: 6, duration: 0.4 });
  }

  /* ================= Journey ================= */

  const JOURNEY_NOW = 274; // scroll position that opens on "You are here"
  let journeyObserver;

  /* Each stage is a small stack of its own cards (three for "You are here", two elsewhere). Gathered,
     they sit almost square on each other; fanned, they spread like a hand to show what the stage holds. */
  // How far each card moves out from the middle when fanned. Two cards split either side of the
  // middle; three put one in the middle and one either side.
  const FAN = { sm: 36, md: 42, lg: 84 };
  const spreadOf = (el) => FAN[BB.journey2[+el.dataset.stage].size || 'sm'];
  const LAYOUT = {
    2: { x: [-1, 1], y: [4, -4], rot: [-8, 7], rest: [-4, 3] },
    3: { x: [-1, 0, 1], y: [8, -6, 10], rot: [-12, -1, 10], rest: [-5, 0, 4] },
  };
  const fanned = (i, spread, n = 3) => { const L = LAYOUT[n]; return { x: L.x[i] * spread, y: L.y[i], rotation: L.rot[i], scale: 1 }; };
  const gathered = (i, n = 3) => ({ x: 0, y: 0, rotation: LAYOUT[n].rest[i], scale: 0.92 });

  function fillStacks() {
    $$('.j-stack').forEach((el) => {
      el.innerHTML = BB.journeyStack(BB.journey2[+el.dataset.stage]);
      const cards = $$('.j-card', el);
      cards.forEach((c, i) => gsap.set(c, gathered(i, cards.length)));
    });
  }

  function fanStack(el, open, opts = {}) {
    const spread = (opts.wider || 1) * spreadOf(el);
    const cards = $$('.j-card', el);
    cards.forEach((c, i) => gsap.to(c, {
      ...(open ? fanned(i, spread, cards.length) : gathered(i, cards.length)),
      ...(opts.lift ? { y: '-=6' } : {}),
      duration: opts.duration || 1.1, delay: (opts.delay || 0) + i * 0.06, ease: 'expo.out',
    }));
  }

  function enterJourney() {
    const sc = $('#journey-scroll');
    sc.scrollTop = JOURNEY_NOW;
    updateJump();
    if (!journeyObserver) {
      const words = $$('.j-stop, .j-reveal, .j-badge, .cord-draw');
      const stacks = $$('.j-stack');
      gsap.set(words, { opacity: 0 });
      gsap.set(stacks, { opacity: 0, y: 24 });
      journeyObserver = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target;
          journeyObserver.unobserve(el);
          if (el.classList.contains('cord-draw')) return gsap.to(el, { opacity: 1, duration: 1.1, ease: 'power2.out' });
          if (el.classList.contains('j-badge')) return gsap.fromTo(el, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, delay: 0.5, ease: 'expo.out' });
          if (el.classList.contains('j-stack')) {
            // The stack arrives gathered, then fans out to show what's inside
            gsap.to(el, { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out' });
            return fanStack(el, true, { delay: 0.25, duration: 1.2 });
          }
          gsap.fromTo(el, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' });
        });
      }, { root: sc, threshold: 0.2 });
      [...words, ...stacks].forEach((el) => journeyObserver.observe(el));
    }
  }

  const jumpBtn = $('#journey-jump');
  gsap.set(jumpBtn, { xPercent: -50 });
  let jumpShown = false;
  function updateJump() {
    const top = $('#journey-scroll').scrollTop;
    const show = Math.abs(top - JOURNEY_NOW) > 650;
    gsap.set('.jump-arrow', { rotation: top > JOURNEY_NOW ? 0 : 180 });
    if (show === jumpShown) return;
    jumpShown = show;
    gsap.to(jumpBtn, show ? { autoAlpha: 1, y: 0, duration: 0.35, ease: 'expo.out' } : { autoAlpha: 0, y: -10, duration: 0.25 });
  }

  function bindJourney() {
    const sc = $('#journey-scroll');
    sc.addEventListener('scroll', updateJump, { passive: true });
    jumpBtn.addEventListener('click', () => sc.scrollTo({ top: JOURNEY_NOW, behavior: 'smooth' }));
    // Tapping a stack opens that stage's cards, the same way the box opens the week
    $$('.j-stack').forEach((el) => {
      el.addEventListener('click', () => openWeek(el));
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openWeek(el); } });
      // With a mouse, the fan opens a little wider on hover as an invitation
      el.addEventListener('mouseenter', () => fanStack(el, true, { wider: 1.15, lift: true, duration: 0.6 }));
      el.addEventListener('mouseleave', () => fanStack(el, true, { duration: 0.7 }));
    });
  }

  /* ================= Week cards ================= */

  const view = $('#week-view');
  const slots = () => $$('#week-cards .wslot');

  function updateCarousel() {
    const sc = $('#week-cards');
    const center = sc.scrollLeft + 195;
    $$('.wcard', sc).forEach((card) => {
      const slot = card.parentElement;
      const d = (slot.offsetLeft + 155 - center) / CARD_STEP;
      const ad = Math.min(Math.abs(d), 1);
      card.style.transform = `scale(${1 - ad * 0.07}) rotate(${clamp(d, -1, 1) * 1.6}deg)`;
    });
    const active = clamp(Math.round(sc.scrollLeft / CARD_STEP), 0, slots().length - 1);
    $$('#week-dots .dot').forEach((d, i) => d.classList.toggle('is-on', i === active));
  }

  /* What the cards view shows: a Journey stack opens its stage's cards under the stage's name;
     the Home box and "You are here" open the whole week. */
  function fillWeekView(fromBox) {
    const i = fromBox.dataset.stage;
    const stage = i != null && +i !== 1 ? BB.journey2[+i] : null;
    const list = stage ? stage.cards : BB.weekCards.map((_, n) => n);
    const title = stage ? stage.name : `Week ${BB.user.week}`;
    const h = $('#week-view-title');
    h.textContent = title;
    h.style.fontSize = title.length > 19 ? '23px' : title.length > 14 ? '27px' : '';
    $('#week-cards').innerHTML = list.map((n) => `<div class="wslot">${BB.weekCards[n]()}</div>`).join('');
    $('#week-dots').innerHTML = list.map((_, n) => `<button class="dot" data-dot="${n}" aria-label="Card ${n + 1}"></button>`).join('');
  }

  function openWeek(fromBox) {
    if (state.weekOpen) return;
    state.weekOpen = true;
    state.weekSource = fromBox;
    fillWeekView(fromBox);
    hideHint();
    const r = relRect(fromBox);
    const cx = clamp(r.x + r.w / 2, 0, 390), cy = clamp(r.y + r.h * 0.6, 0, device.offsetHeight); // keep the reveal circle on screen
    const sc = $('#week-cards');
    sc.scrollLeft = 0;
    updateCarousel();
    toggleDrawer(false, true);

    const boxRises = rises(fromBox);
    const first = slots().slice(0, 2);
    gsap.timeline()
      .to(boxRises, { y: -34, duration: 0.32, stagger: 0.05, ease: 'power2.out' })
      .to(maskRise(fromBox), { y: -20, rotation: -10, duration: 0.3, ease: 'power2.out' }, 0)
      .to(fromBox, { scale: 1.28, duration: 0.5, ease: 'power2.in' }, 0.06)
      .set(view, { visibility: 'visible', clipPath: `circle(0px at ${cx}px ${cy}px)` }, 0.3)
      .to(view, { clipPath: `circle(1000px at ${cx}px ${cy}px)`, duration: 0.7, ease: 'power3.inOut' }, 0.3)
      .fromTo(first, { x: 140, y: 30, rotation: 5, opacity: 0 }, { x: 0, y: 0, rotation: 0, opacity: 1, duration: 0.8, stagger: 0.09, ease: 'expo.out' }, 0.55)
      .fromTo(['#week-view-title', '#week-close', '#week-dots'], { y: -14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, ease: 'power3.out' }, 0.62)
      .fromTo('#help-drawer', { y: 150 }, { y: 0, duration: 0.65, ease: 'power3.out' }, 0.75)
      .add(() => {
        gsap.set(fromBox, { scale: 1 });
        gsap.set(boxRises, { y: 0 });
        gsap.set(maskRise(fromBox), { y: 0, rotation: 0 });
        $('#week-close').focus({ preventScroll: true });
      });
  }

  function closeWeek(then) {
    if (!state.weekOpen) { if (then) then(); return; }
    toggleDrawer(false);
    const src = state.weekSource;
    const onScreen = src && $(`#screen-${state.screen}`).contains(src) && !then;
    const r = onScreen ? relRect(src) : { x: 195, y: 422, w: 0, h: 0 };
    const cx = clamp(r.x + r.w / 2, 0, 390), cy = clamp(r.y + r.h * 0.6, 0, device.offsetHeight); // keep the reveal circle on screen
    const visible = slots().filter((s) => {
      const x = s.offsetLeft - $('#week-cards').scrollLeft;
      return x > -310 && x < 390;
    });
    const tl = gsap.timeline()
      .to(visible, { y: 50, opacity: 0, duration: 0.28, stagger: 0.04, ease: 'power2.in' })
      .to(view, { clipPath: `circle(0px at ${cx}px ${cy}px)`, duration: 0.55, ease: 'power3.inOut' }, 0.12)
      .set(view, { visibility: 'hidden', clearProps: 'clipPath' })
      .add(() => {
        gsap.set(slots(), { clearProps: 'x,y,opacity,rotation' });
        state.weekOpen = false;
        if (then) then();
      });
    if (onScreen) {
      tl.fromTo(src, { scale: 1.22 }, { scale: 1, duration: 0.8, ease: 'expo.out' }, 0.5)
        .fromTo(rises(src), { y: -30 }, { y: 0, duration: 0.6, stagger: 0.05, ease: 'expo.out' }, 0.55);
    }
  }

  /* "How can we help?" drawer */

  function toggleDrawer(open, instant) {
    state.drawer = open;
    const d = instant ? 0 : 1;
    gsap.to('#help-drawer', { height: open ? 324 : 136, bottom: open ? 0 : -26, duration: 0.55 * d, ease: open ? 'power3.out' : 'power3.inOut' });
    gsap.to('#help-dimmer', { autoAlpha: open ? 1 : 0, duration: 0.35 * d });
    gsap.to('.help-chev', { rotation: open ? 180 : 0, duration: 0.45 * d, ease: 'expo.out' });
    $('#help-toggle').setAttribute('aria-expanded', String(open));
    if (open) gsap.fromTo('.help-row', { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45 * d, stagger: 0.07 * d, delay: 0.12 * d, ease: 'power3.out' });
    else gsap.to('.help-row', { autoAlpha: 0, duration: 0.2 * d });
  }

  function bindWeekView() {
    const sc = $('#week-cards');
    sc.addEventListener('scroll', () => requestAnimationFrame(updateCarousel), { passive: true });
    $('#week-dots').addEventListener('click', (e) => {
      const d = e.target.closest('.dot');
      if (d) sc.scrollTo({ left: +d.dataset.dot * CARD_STEP, behavior: 'smooth' });
    });
    $('#week-close').addEventListener('click', () => closeWeek());
    $('#help-dimmer').addEventListener('click', () => toggleDrawer(false));
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (state.drawer) toggleDrawer(false); else if (state.weekOpen) closeWeek();
    });

    // Drawer: tap to toggle, or drag up/down on its handle
    const handle = $('#help-toggle');
    const grab = $('#help-drawer .grabber');
    let y0 = null;
    [handle, grab].forEach((el) => {
      el.addEventListener('pointerdown', (e) => { y0 = e.clientY; });
      el.addEventListener('pointerup', (e) => {
        if (y0 === null) return;
        const dy = (e.clientY - y0) / state.scale;
        y0 = null;
        if (dy < -24) toggleDrawer(true);
        else if (dy > 24) toggleDrawer(false);
        else toggleDrawer(!state.drawer);
      });
    });

    // Card interactions
    sc.addEventListener('click', (e) => {
      const mood = e.target.closest('.mood-btn');
      if (mood) {
        $$('.mood-btn', mood.parentElement).forEach((b) => b.classList.toggle('is-on', b === mood));
        gsap.fromTo(mood, { scale: 0.86 }, { scale: 1, duration: 0.5, ease: 'expo.out' });
        const art = $('.card-art', mood.closest('.wcard'));
        gsap.fromTo(art, { rotation: -6, y: -6 }, { rotation: 0, y: 0, duration: 0.8, ease: 'expo.out' });
        toast(mood.textContent === 'Doing well' ? 'Lovely to hear. Thanks for checking in.' : 'Thanks for telling us. Your midwife can see this.');
        return;
      }
      const chip = e.target.closest('.chip');
      if (chip) {
        const all = $$('.chip', chip.parentElement);
        const none = all.find((c) => c.textContent.trim() === 'None');
        const on = !chip.classList.contains('is-on');
        if (chip === none && on) all.forEach((c) => c.classList.remove('is-on'));
        else if (on && none) none.classList.remove('is-on');
        chip.classList.toggle('is-on', on);
        gsap.fromTo(chip, { scale: 0.9 }, { scale: 1, duration: 0.45, ease: 'expo.out' });
        return;
      }
      const row = e.target.closest('.check-row');
      if (row) {
        row.classList.toggle('is-done');
        const card = row.closest('.wcard');
        const n = $$('.check-row.is-done', card).length;
        $('.check-count', card).textContent = `${n} of 4 packed`;
        gsap.fromTo(row, { x: 0 }, { keyframes: [{ x: 4, duration: 0.08 }, { x: 0, duration: 0.3, ease: 'expo.out' }] });
        if (n === 4) {
          toast('All packed. You’re ready!');
          gsap.fromTo($('.card-art', card), { y: 0 }, { keyframes: [{ y: -18, duration: 0.25, ease: 'power2.out' }, { y: 0, duration: 0.6, ease: 'expo.out' }] });
        }
      }
    });
  }

  /* ================= Booking ================= */

  function renderMyBookings() {
    $('#booking-mine').innerHTML = state.hasBookings ? BB.myBookings() : BB.emptyBookings();
    $('#booking-mine').classList.toggle('px-[24px]', state.hasBookings);
    $('#booking-mine').classList.toggle('pt-[24px]', state.hasBookings);
  }

  function revealMine() {
    const pane = $('#booking-mine');
    gsap.fromTo($$('.reveal', pane), { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.07, ease: 'power3.out' });
    const cord = $('.reveal-cord', pane);
    if (cord) gsap.fromTo(cord, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'power2.inOut' });
    const photo = $('.card-photo', pane);
    if (photo) gsap.fromTo(photo, { scale: 1.12 }, { scale: 1, duration: 1.6, ease: 'power2.out' });
    const heart = $('img[src*="mum-heart"]', pane);
    if (heart) gsap.fromTo(heart, { scale: 0.8, rotation: -6 }, { scale: 1, rotation: 0, duration: 0.9, ease: 'expo.out' });
  }

  function setBookingTab(tab, opts = {}) {
    const changed = tab !== state.bookingTab;
    state.bookingTab = tab;
    const btn = $(`.booking-tab[data-booking-tab="${tab}"]`);
    $$('.booking-tab').forEach((b) => { b.classList.toggle('is-on', b === btn); b.setAttribute('aria-selected', String(b === btn)); });
    gsap.to('.booking-ink', { x: (tab === 'mine' ? 0 : 171) + 49.5, duration: opts.instant ? 0 : 0.5, ease: 'expo.out' });
    gsap.to('#screen-booking', { backgroundColor: tab === 'mine' ? '#fbf7ec' : '#ffffff', duration: opts.instant ? 0 : 0.4 });
    // The tabs are the top bar; on Explore its rounded bottom flattens into the cream page
    const slim = tab === 'explore', dur = opts.instant ? 0 : 0.5;
    gsap.to('#booking-head', { borderBottomLeftRadius: slim ? 0 : 32, borderBottomRightRadius: slim ? 0 : 32, duration: dur, ease: 'power3.inOut' });
    if (!changed && !opts.force) return;

    const mine = $('#booking-mine'), explore = $('#booking-explore');
    const show = tab === 'mine' ? mine : explore;
    const hide = tab === 'mine' ? explore : mine;
    $('#booking-scroll').scrollTop = 0;
    hide.classList.add('hidden');
    show.classList.remove('hidden');
    if (tab === 'mine') revealMine();
    else {
      gsap.fromTo($$('#booking-explore > div:first-child > *'), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out' });
      setExploreCat(state.exploreCat, { force: true });
    }
  }

  function placePill(instant) {
    const pill = $(`.pill[data-cat="${state.exploreCat}"]`);
    if (!pill) return;
    if (!instant) gsap.fromTo(pill, { scale: 0.9 }, { scale: 1, duration: 0.5, ease: 'expo.out' });
    const row = $('#explore-pills');
    const left = pill.offsetLeft, right = left + pill.offsetWidth;
    let target = null;
    if (right > row.scrollLeft + row.clientWidth - 24) target = right - row.clientWidth + 48;
    else if (left < row.scrollLeft) target = Math.max(0, left - 24);
    if (target !== null) row.scrollTo({ left: target, behavior: instant ? 'auto' : 'smooth' });
  }

  function setExploreCat(cat, opts = {}) {
    const changed = cat !== state.exploreCat;
    state.exploreCat = cat;
    $$('.pill').forEach((p) => p.classList.toggle('is-on', p.dataset.cat === cat));
    requestAnimationFrame(() => placePill(opts.force && !changed));
    if (!changed && !opts.force) return;

    const row = $('#explore-cards');
    const render = () => {
      row.innerHTML = BB.offerings[cat].map(BB.offerCard).join('');
      row.scrollLeft = 0;
      $('#explore-dots').innerHTML = BB.offerings[cat].map((_, i) => `<span class="mini-dot ${i === 0 ? 'is-on' : ''}"></span>`).join('');
      gsap.fromTo($$('.ocard', row), { x: 70, opacity: 0, rotation: 2 }, { x: 0, opacity: 1, rotation: 0, duration: 0.65, stagger: 0.07, ease: 'expo.out' });
      gsap.fromTo($$('.tcard-cord', row), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.1, delay: 0.25, stagger: 0.1, ease: 'power2.inOut' });
    };
    const old = $$('.ocard', row);
    if (old.length && changed) gsap.to(old, { x: -40, opacity: 0, duration: 0.2, stagger: 0.03, ease: 'power2.in', onComplete: render });
    else render();
  }

  function bindBooking() {
    $$('.booking-tab').forEach((b) => b.addEventListener('click', () => setBookingTab(b.dataset.bookingTab)));
    $('#explore-pills').addEventListener('click', (e) => {
      const p = e.target.closest('.pill');
      if (p) setExploreCat(p.dataset.cat);
    });
    $('#explore-cards').addEventListener('scroll', (e) => {
      const i = Math.round(e.target.scrollLeft / CARD_STEP);
      $$('#explore-dots .mini-dot').forEach((d, j) => d.classList.toggle('is-on', j === i));
    }, { passive: true });

    // Stage menu
    const menu = $('#stage-menu');
    let open = false;
    const setMenu = (v) => {
      open = v;
      gsap.to(menu, v ? { autoAlpha: 1, y: 0, scale: 1, duration: 0.3, ease: 'expo.out' } : { autoAlpha: 0, y: -6, scale: 0.97, duration: 0.18 });
      gsap.to('.stage-chev', { rotation: v ? 180 : 0, duration: 0.3 });
      $$('.stage-opt', menu).forEach((o) => o.classList.toggle('is-on', o.dataset.stage === state.stage));
    };
    gsap.set(menu, { y: -6, scale: 0.97, transformOrigin: 'top left' });
    $('#stage-btn').addEventListener('click', (e) => { e.stopPropagation(); setMenu(!open); });
    menu.addEventListener('click', (e) => {
      const o = e.target.closest('.stage-opt');
      if (!o) return;
      state.stage = o.dataset.stage;
      $('#stage-label').textContent = state.stage;
      setMenu(false);
      setExploreCat(state.exploreCat, { force: true });
      if (state.stage !== BB.stages[0]) toast(`Showing what fits “${state.stage.toLowerCase()}”`);
    });
    document.addEventListener('click', () => open && setMenu(false));
  }

  /* ================= Message a midwife (WhatsApp sheet) ================= */

  const waSheet = $('#wa-sheet');
  let waOpen = false, waReturnFocus = null;

  function setWhatsApp(open) {
    if (open === waOpen) return;
    waOpen = open;
    if (open) {
      waReturnFocus = document.activeElement;
      waSheet.scrollTop = 0;
      gsap.to('#wa-dimmer', { autoAlpha: 1, duration: 0.3 });
      gsap.fromTo(waSheet, { autoAlpha: 1, yPercent: 100 }, { yPercent: 0, duration: 0.55, ease: 'power3.out' });
      gsap.fromTo($$('.wa-in', waSheet), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, delay: 0.15, ease: 'power3.out' });
      $('#wa-close').focus({ preventScroll: true });
    } else {
      gsap.to('#wa-dimmer', { autoAlpha: 0, duration: 0.3 });
      gsap.to(waSheet, { yPercent: 100, duration: 0.4, ease: 'power3.in', onComplete: () => gsap.set(waSheet, { autoAlpha: 0 }) });
      if (waReturnFocus) waReturnFocus.focus({ preventScroll: true });
    }
  }

  function bindWhatsApp() {
    $('#wa-dimmer').addEventListener('click', () => setWhatsApp(false));
    $('#wa-close').addEventListener('click', () => setWhatsApp(false));
    $('#wa-go').addEventListener('click', () => {
      const n = BB.whatsapp.number;
      if (n) window.open(`https://wa.me/${n}`, '_blank', 'noopener');
      else toast('Opening WhatsApp… (add the midwives’ number to switch this on)');
      setWhatsApp(false);
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && waOpen) { e.stopImmediatePropagation(); setWhatsApp(false); } }, true);
  }

  /* ================= Actions ================= */

  function goExplore(cat) {
    closeWeek(() => {
      state.exploreCat = cat || state.exploreCat;
      state.bookingTab = 'explore';
      if (state.screen === 'booking') setBookingTab('explore', { force: true });
      else showScreen('booking');
    });
  }

  function bindActions() {
    document.addEventListener('click', (e) => {
      const tab = e.target.closest('#tabbar .tab');
      if (tab) {
        closeWeek();
        return showScreen(tab.dataset.tab);
      }
      const a = e.target.closest('[data-action]');
      if (!a) return;
      const act = a.dataset.action;
      if (act === 'toast') toast(a.dataset.msg);
      if (act === 'whatsapp') setWhatsApp(true);
      if (act === 'open-week') openWeek($('#journey-box'));
      if (act === 'go-explore') goExplore(a.dataset.cat);
      if (act === 'booking-tab') setBookingTab(a.dataset.tab);
      if (act === 'go') closeWeek(() => showScreen(a.dataset.to)); // closes the week cards first, if open
    });
  }

  /* ================= Start ================= */

  function init() {
    fit();
    window.addEventListener('resize', fit);
    if (window.visualViewport) window.visualViewport.addEventListener('resize', fit); // phone browser bars showing/hiding
    renderShell();

    applyWeek($('#home-box'), state.week);
    updatePicker(false);
    gsap.set(jumpBtn, { autoAlpha: 0, y: -10 });
    gsap.set('#stage-menu', { autoAlpha: 0 });

    bindHomeBox();
    bindJourney();
    bindWeekView();
    bindBooking();
    bindActions();
    bindWhatsApp();

    $('#screen-home').classList.add('is-active');
    state.screen = 'home';
    updateTabbar(true);
    onEnter('home');
  }

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(init);
  else window.addEventListener('load', init);
})();
