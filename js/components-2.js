/* Option 2: loads after js/components.js and replaces only the screen parts around the cards.
   The cards themselves (week cards, bookings, explore offerings) stay exactly as Option 1 draws them. */

(function () {
  const A = 'assets/';
  const px = (n) => n + 'px';
  const btn = (label, cls, extra) => `<button class="tap flex h-[48px] items-center justify-center rounded-[24px] px-[16px] text-[17px] font-semibold leading-[24px] ${cls}" ${extra || ''}>${label}</button>`;

  /* ---------- Header ---------- */

  BB.greeting = function () {
    return `
      <div class="absolute left-[24px] top-[54px] flex h-[44px] w-[342px] items-center gap-[8px]">
        <!-- Profile picture: a circle cropped to the face in the mum-to-be photo -->
        <button class="tap size-[44px] shrink-0 overflow-hidden rounded-full border-2 border-signal bg-butter" data-action="toast" data-msg="Your profile is on its way" aria-label="Your profile"
          style="background-image:url('${A}photos/mum-to-be.jpg');background-size:158px 173px;background-position:-40px -22px"></button>
        <div class="flex min-w-0 flex-1 flex-col justify-center pl-[4px]">
          <p class="text-[18px] font-medium leading-[23px] text-deep">Hi ${BB.user.name}</p>
          <p class="text-[15px] leading-[20px] text-primary">Week ${BB.user.week}</p>
        </div>
        <!-- The two icons sit ~14px apart; the group is pulled right so the bell lines up with the 24px margin -->
        <div class="-mr-[7px] flex shrink-0 items-center">
          <button class="tap relative flex size-[40px] shrink-0 items-center justify-center rounded-full" data-action="whatsapp" aria-label="Message a midwife, midwives available now">
            <img src="${A}icons-2/hello.svg" width="26" height="26" alt="">
            <span class="online-dot absolute right-[5px] top-[5px] size-[11px] rounded-full border-2 border-white bg-[#5b9e2d]" aria-hidden="true"></span>
          </button>
          <button class="tap bell relative flex size-[40px] shrink-0 items-center justify-center rounded-full" data-action="toast" data-msg="You have ${BB.user.notifications} new notifications" aria-label="Notifications, ${BB.user.notifications} new">
            <img src="${A}icons-2/bell.svg" width="26" height="26" alt="">
            <span class="absolute left-[21px] top-[1px] flex h-[19px] min-w-[19px] items-center justify-center rounded-full border-2 border-white bg-primary px-[4px] text-[11px] font-semibold leading-none text-white" aria-hidden="true">${BB.user.notifications}</span>
          </button>
        </div>
      </div>`;
  };

  /* ---------- Tab bar: the selected tab gets a green underline ---------- */

  BB.tabBar = function () {
    const tab = (id, icon, label) => `
      <button class="tab relative z-10 flex h-[52px] min-w-0 flex-1 flex-col items-center justify-center gap-[2px] rounded-[26px]" data-tab="${id}" aria-label="${label}">
        <img src="${A}icons-2/${icon}.svg" width="22" height="22" alt="">
        <span class="text-[12px] leading-[15px] tracking-[-0.12px] text-deep">${label}</span>
      </button>`;
    return `
      <div class="relative flex h-[52px] w-full">
        <div class="tab-pill absolute bottom-[-2px] left-0 flex h-[3px] w-1/4 justify-center"><span class="h-[3px] w-[28px] rounded-full bg-signal"></span></div>
        ${tab('home', 'home', 'Home')}
        ${tab('journey', 'sprout', 'Journey')}
        ${tab('booking', 'calendar', 'Booking')}
        ${tab('library', 'book', 'Library')}
      </div>`;
  };

  /* ---------- Home: a calmer box, pillow and phone only ---------- */

  function boxObject(name, left, top, w, h, src, iw, ih, rot) {
    return `
      <div class="obj absolute" data-obj="${name}" style="left:${px(left)};top:${px(top)};width:${px(w)};height:${px(h)}">
        <div class="obj-rise size-full"><div class="obj-float flex size-full items-center justify-center">
          <img src="${A}objects/${src}" width="${iw}" height="${ih}" alt="" style="transform:rotate(${rot}deg);max-width:none" draggable="false">
        </div></div>
      </div>`;
  }

  BB.boxObjects = function (week) {
    if (week === BB.user.week) return ['pillow', 'phone'];
    return [['pillow', 'phone'], ['phone'], ['pillow']][week % 3];
  };

  BB.homeBox = function () {
    return `
      <div class="box-inner absolute inset-0">
        <img class="box-shadow absolute inset-0" src="${A}box-2/home-shadow.svg" width="308.7" height="336" alt="" draggable="false">
        <img class="absolute inset-0" src="${A}box-2/home-back.svg" width="308.7" height="336" alt="" draggable="false">
        <div class="box-contents absolute inset-0">
          ${boxObject('pillow', 43.81, 137.37, 99.324, 77.608, 'pillow.svg', 90.384, 64.26, -9)}
          ${boxObject('phone', 197.74, 136.23, 48.943, 77.561, 'phone.svg', 36.96, 72.24, 10)}
        </div>
        <div class="box-front absolute inset-0">
          <img class="absolute" style="left:55.01px;top:200.76px" src="${A}box-2/home-front.svg" width="199.08" height="110.46" alt="" draggable="false">
          <!-- Not masked to the front face: the cord runs off both sides and joins the thread behind the box -->
          <div class="absolute" style="left:37.785px;top:241.92px;width:235.23px;height:53.29px">
            <img class="absolute" style="left:-0.729px;top:-5.883px;max-width:none" src="${A}box-2/home-cord.svg" width="237.561" height="65.0432" alt="" draggable="false">
          </div>
          <img class="absolute" style="left:41.6px;top:200.34px;max-width:none" src="${A}box-2/home-cord-band.svg" width="225.96" height="31.08" alt="" draggable="false">
        </div>
      </div>
      <div class="box-title pointer-events-none absolute flex flex-col items-center gap-[4px] whitespace-nowrap text-deep" style="left:56.99px;top:0;width:193.94px">
        <p class="week-title text-[48px] font-medium leading-[56px] tracking-[-0.96px]">Week ${BB.user.week}</p>
        <p class="week-sub text-[18px] leading-[26px]">${BB.boxSubtitle(BB.user.week)}</p>
      </div>`;
  };

  /* ---------- Journey: a stack of photo cards per stage, fanned out as it scrolls in ---------- */

  /* Each stack shows small versions of the stage's own cards (the week cards from Option 1), at the
     cards' own 310 × 524 proportions. "You are here" shows three; every other stage shows two.
     The minis are pictures of the cards: not focusable and not tappable on their own. */
  BB.stackWidths = { sm: 82, md: 94, lg: 116 };
  const CARD_W = 310, CARD_H = 524;

  BB.journeyStack = function (stage) {
    const w = BB.stackWidths[stage.size || 'sm'];
    const s = w / CARD_W, h = Math.round(CARD_H * s);
    const shown = (stage.show || stage.cards).slice(0, stage.size === 'lg' ? 3 : 2);
    return shown.map((n, i) => `
      <div class="j-card absolute left-1/2 top-1/2 overflow-hidden rounded-[12px] border-[3px] border-white bg-white" inert aria-hidden="true"
        style="width:${px(w + 6)};height:${px(h + 6)};margin:${px(-(h + 6) / 2)} 0 0 ${px(-(w + 6) / 2)};z-index:${i + 1}">
        <div class="pointer-events-none" style="width:${px(CARD_W)};height:${px(CARD_H)};transform:scale(${s});transform-origin:0 0">${BB.weekCards[n]()}</div>
      </div>`).join('');
  };

  /* ---------- Message a midwife (bottom sheet) ---------- */

  BB.whatsappSheet = function () {
    const w = BB.whatsapp;
    return `
      <div class="flex justify-center"><span class="h-[5px] w-[40px] rounded-[2.5px] bg-deep/20"></span></div>
      <div class="wa-in mt-[18px] flex items-center gap-[14px]">
        <img class="shrink-0" src="${A}photos/midwives.png" width="72" height="72" alt="Two of our midwives">
        <div class="flex flex-col gap-[4px]">
          <span class="flex items-center gap-[6px] text-[14px] font-medium leading-[18px] text-[#3f7a1c]">
            <span class="size-[9px] rounded-full bg-[#5b9e2d]"></span>Midwives available now
          </span>
          <h2 id="wa-title" class="text-[26px] font-medium leading-[30px] tracking-[-0.3px]">Message a midwife</h2>
        </div>
      </div>
      <p class="wa-in mt-[12px] text-[17px] leading-[24px]">Chat with our midwives on WhatsApp about anything on your mind, big or small.</p>

      <p class="wa-in mt-[20px] text-[15px] font-medium leading-[20px]">Good things to ask about</p>
      <!-- One row of pills, scrolled sideways, running edge to edge of the sheet -->
      <div class="wa-in no-scrollbar -mx-[24px] mt-[10px] flex gap-[8px] overflow-x-auto px-[24px]">
        ${w.topics.map((t) => `<span class="shrink-0 whitespace-nowrap rounded-[18px] bg-butter px-[14px] py-[7px] text-[15px] leading-[20px]">${t}</span>`).join('')}
      </div>

      <div class="wa-in mt-[20px] rounded-[20px] bg-butter p-[16px]">
        <p class="text-[15px] font-medium leading-[20px]">Something urgent?</p>
        <p class="mt-[4px] text-[15px] leading-[21px]">For bleeding, fewer baby movements or severe pain, don’t wait for a reply.</p>
        <button class="tap mt-[12px] flex h-[44px] items-center justify-center rounded-[22px] border-[1.5px] border-deep px-[18px] text-[16px] font-medium leading-[22px]" data-action="toast" data-msg="Calling your hospital…">Call your hospital</button>
      </div>

      <!-- Pinned to the bottom of the sheet, so it stays in view when the sheet scrolls on short phones -->
      <div class="wa-in sticky bottom-0 -mx-[24px] mt-[12px] flex flex-col items-center gap-[6px] bg-white px-[24px] pb-[20px] pt-[12px]">
        ${btn(`<img src="${A}icons-2/whatsapp.svg" width="22" height="22" alt="" class="mr-[8px]">Message us on WhatsApp`, 'w-full bg-primary text-white', 'id="wa-go"')}
        <button class="tap flex h-[44px] items-center text-[17px] font-medium leading-[24px] text-deep underline" id="wa-close">Not now</button>
      </div>`;
  };
})();
