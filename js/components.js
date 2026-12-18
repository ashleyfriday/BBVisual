/* Markup builders shared by the screens. Sizes and positions follow the Figma frames. */

window.BB = window.BB || {};

(function () {
  const A = 'assets/';
  const px = (n) => n + 'px';

  /* ---------- Small pieces ---------- */

  BB.greeting = function (helloIcon) {
    return `
      <div class="absolute left-[24px] top-[54px] flex h-[44px] w-[342px] items-center gap-[8px]">
        <!-- Profile picture: a circle cropped to the face in the mum-to-be photo -->
        <button class="tap size-[44px] shrink-0 overflow-hidden rounded-full border-2 border-durian-green bg-durian" data-action="toast" data-msg="Your profile is on its way" aria-label="Your profile"
          style="background-image:url('${A}photos/mum-to-be.jpg');background-size:158px 173px;background-position:-40px -22px"></button>
        <div class="flex min-w-0 flex-1 flex-col justify-center pl-[4px]">
          <p class="text-[18px] font-semibold leading-[23px] text-wine">Hi ${BB.user.name}</p>
          <p class="text-[15px] font-medium leading-[20px] text-plum">Week ${BB.user.week}</p>
        </div>
        <!-- The two icons sit ~14px apart; the group is pulled right so the bell lines up with the 24px margin -->
        <div class="-mr-[7px] flex shrink-0 items-center">
        <button class="tap relative flex size-[40px] shrink-0 items-center justify-center rounded-full" data-action="whatsapp" aria-label="Message a midwife, midwives available now">
          <img src="${A}icons/hello.svg" width="26" height="26" alt="">
          <span class="online-dot absolute right-[5px] top-[5px] size-[11px] rounded-full border-2 border-cream bg-[#5b9e2d]" aria-hidden="true"></span>
        </button>
        <button class="tap bell relative flex size-[40px] shrink-0 items-center justify-center rounded-full" data-action="toast" data-msg="You have ${BB.user.notifications} new notifications" aria-label="Notifications, ${BB.user.notifications} new">
          <img src="${A}icons/bell.svg" width="26" height="26" alt="">
          <span class="absolute left-[21px] top-[1px] flex h-[19px] min-w-[19px] items-center justify-center rounded-full border-2 border-cream bg-wine px-[4px] text-[11px] font-semibold leading-none text-cream" aria-hidden="true">${BB.user.notifications}</span>
        </button>
        </div>
      </div>`;
  };

  /* An object that sits in the box. Outer = position, rise = in/out of the box, float = idle bob. */
  function boxObject(name, left, top, w, h, src, iw, ih, rot) {
    return `
      <div class="obj absolute" data-obj="${name}" style="left:${px(left)};top:${px(top)};width:${px(w)};height:${px(h)}">
        <div class="obj-rise size-full"><div class="obj-float flex size-full items-center justify-center">
          <img src="${A}objects/${src}" width="${iw}" height="${ih}" alt="" style="transform:rotate(${rot}deg);max-width:none" draggable="false">
        </div></div>
      </div>`;
  }

  const inside = () => `
    <div class="box-contents absolute inset-0">
      ${boxObject('pillow', 43.81, 137.37, 99.324, 77.608, 'pillow.svg', 90.384, 64.26, -9)}
      ${boxObject('journal', 147.07, 133.19, 65.43, 77.121, 'mood-journal.svg', 60.48, 73.08, 4)}
      ${boxObject('phone', 197.74, 136.23, 48.943, 77.561, 'phone.svg', 36.96, 72.24, 10)}
    </div>`;

  const sleepMask = () => boxObject('mask', 31.56, 184.69, 77.739, 59.038, 'sleep-mask.svg', 72.7309, 53.4954, -6);

  /* Home: "Cord around the box", with the week title on top */
  BB.homeBox = function () {
    return `
      <div class="box-inner absolute inset-0">
        <img class="box-shadow absolute inset-0" src="${A}box/home-shadow.svg" width="308.7" height="336" alt="" draggable="false">
        <img class="absolute inset-0" src="${A}box/home-back.svg" width="308.7" height="336" alt="" draggable="false">
        ${inside()}
        <div class="box-front absolute inset-0">
          <img class="absolute" style="left:55.01px;top:200.76px" src="${A}box/home-front.svg" width="199.08" height="110.46" alt="" draggable="false">
          <!-- Not masked to the front face: the cord runs off both sides and joins the thread behind the box -->
          <div class="absolute" style="left:37.785px;top:241.92px;width:235.23px;height:53.29px">
            <img class="absolute" style="left:-0.729px;top:-5.883px;max-width:none" src="${A}box/home-cord.svg" width="237.561" height="65.0432" alt="" draggable="false">
          </div>
          <img class="absolute" style="left:41.6px;top:200.34px;max-width:none" src="${A}box/home-cord-band.svg" width="225.96" height="31.08" alt="" draggable="false">
        </div>
        ${sleepMask()}
      </div>
      <div class="box-title pointer-events-none absolute flex flex-col items-center gap-[4px] whitespace-nowrap text-wine" style="left:56.99px;top:0;width:193.94px">
        <p class="week-title text-[48px] font-semibold leading-[56px] tracking-[-0.96px]">Week ${BB.user.week}</p>
        <p class="week-sub text-[18px] leading-[26px]">${BB.boxSubtitle(BB.user.week)}</p>
      </div>`;
  };

  /* Journey: "Parcel / week 25" */
  BB.parcel = function () {
    return `
      <div class="box-inner absolute inset-0">
        <img class="box-shadow absolute inset-0" src="${A}box/parcel-shadow.svg" width="308.7" height="336" alt="" draggable="false">
        <img class="absolute inset-0" src="${A}box/parcel-back.svg" width="308.7" height="336" alt="" draggable="false">
        ${inside()}
        <img class="absolute inset-0" src="${A}box/parcel-front.svg" width="308.7" height="336" alt="" draggable="false">
        <div class="cord-on-box parcel-cord absolute" style="left:37.2px;top:221.89px;width:236.8px;height:79.67px">
          <img class="absolute inset-0" src="${A}box/parcel-cord.svg" width="236.796" height="79.674" alt="" draggable="false">
        </div>
        ${sleepMask()}
      </div>`;
  };

  BB.tabBar = function () {
    const tab = (id, icon, label) => `
      <button class="tab relative z-10 flex h-[52px] min-w-0 flex-1 flex-col items-center justify-center gap-[2px] rounded-[26px]" data-tab="${id}" aria-label="${label}">
        <img src="${A}icons/${icon}.svg" width="22" height="22" alt="">
        <span class="text-[12px] leading-[15px] tracking-[-0.12px] text-wine">${label}</span>
      </button>`;
    return `
      <div class="relative flex h-[52px] w-full">
        <div class="tab-pill absolute left-0 top-0 h-[52px] w-1/4 rounded-[26px] bg-menu-green"></div>
        ${tab('home', 'home', 'Home')}
        ${tab('journey', 'sprout', 'Journey')}
        ${tab('booking', 'calendar', 'Booking')}
        ${tab('library', 'book', 'Library')}
      </div>`;
  };

  /* ---------- Week cards (310 × 524) ---------- */

  const copyBlock = (eyebrow, title, body, light) => `
    <div class="absolute left-[24px] top-[14px] flex flex-col items-start gap-[10px] ${light ? 'text-cream' : 'text-wine'}">
      <p class="w-[200px] text-[15px] font-medium leading-[44px]">${eyebrow}</p>
      <p class="w-[270px] text-[28px] font-semibold leading-[33px] tracking-[-0.42px]">${title}</p>
      ${body ? `<p class="w-[262px] text-[17px] leading-[24px]">${body}</p>` : ''}
    </div>`;

  const openBtn = (msg) => `
    <button class="tap absolute left-[242px] top-[14px] flex size-[44px] items-center justify-center rounded-full bg-wine" data-action="toast" data-msg="${msg}" aria-label="Open">
      <img src="${A}icons/chevron-open.svg" width="20" height="20" alt="">
    </button>`;

  const btn = (label, cls, extra) => `<button class="tap flex h-[48px] items-center justify-center rounded-[24px] px-[16px] text-[17px] font-semibold leading-[24px] ${cls}" ${extra || ''}>${label}</button>`;

  const rotated = (left, top, w, h, src, iw, ih, rot) => `
    <div class="card-art absolute flex items-center justify-center" style="left:${px(left)};top:${px(top)};width:${px(w)};height:${px(h)}">
      <img src="${A}cards/${src}" width="${iw}" height="${ih}" alt="" style="transform:rotate(${rot}deg);max-width:none" draggable="false">
    </div>`;

  BB.weekCards = [
    /* Real question */
    () => `
      <article class="wcard bg-periwinkle-tint">
        <div class="absolute left-[24px] top-[20px] flex items-center gap-[8px]">
          <span class="new-tag flex h-[26px] items-center rounded-[13px] bg-wine px-[10px] text-[13px] font-semibold leading-[18px] text-cream">New</span>
          <p class="text-[15px] font-medium leading-[21px] text-wine">Parents often ask</p>
        </div>
        <img class="card-art absolute left-[18px] top-[58px]" src="${A}cards/question-bubble.svg" width="274" height="222" alt="">
        <p class="absolute left-[40px] top-[82px] w-[230px] text-[28px] font-semibold leading-[33px] text-wine">Is this a contraction, or just my bump tightening?</p>
        <img class="card-art absolute left-[66px] top-[304px]" src="${A}cards/answer-bubble.svg" width="226" height="112" alt="">
        <div class="absolute left-[86px] top-[328px] flex flex-col text-cream">
          <p class="w-[190px] text-[17px] font-semibold leading-[24px]">Good question. Here’s how to tell.</p>
        </div>
        <div class="absolute left-[24px] top-[452px] w-[262px]">${btn('Read the answer', 'w-full bg-periwinkle text-ink', 'data-action="toast" data-msg="Opening the answer"')}</div>
      </article>`,

    /* Baby's movements */
    () => `
      <article class="wcard bg-periwinkle-tint">
        <img class="card-art absolute left-0 top-[22px]" src="${A}cards/bump.svg" width="310" height="524" alt="">
        ${copyBlock('Guide · Free', 'Get to know your baby’s movements', 'There’s no set number of kicks to count. Get to know your baby’s usual pattern.')}
        <img class="card-art baby-kick absolute left-[160px] top-[256px]" src="${A}cards/baby.svg" width="88.704" height="88.704" alt="">
        ${openBtn('Opening the movements guide')}
        <div class="absolute left-0 top-[340px] flex w-[310px] flex-col items-start gap-[12px] bg-wine px-[24px] py-[18px]">
          <p class="w-[262px] text-[16px] font-medium leading-[22px] text-cream">If movements slow down, change or stop, call your hospital straight away. Don’t wait until the next day.</p>
          ${btn('Call your hospital', 'w-[262px] bg-durian-green text-wine !leading-[23px]', 'data-action="toast" data-msg="Calling your hospital…"')}
        </div>
      </article>`,

    /* Sleep */
    () => `
      <article class="wcard bg-durian-green">
        ${copyBlock('Read · 4 min', 'Sleep and back comfort', 'Simple positions that help you rest.')}
        ${rotated(14, 246, 273.14, 213.422, 'pillow-big.svg', 248.556, 176.715, -9)}
        ${rotated(96, 352, 155.477, 118.076, 'sleep-mask-big.svg', 145.462, 106.991, -6)}
        ${openBtn('Opening “Sleep and back comfort”')}
      </article>`,

    /* Course to book, photo with soft fade */
    () => `
      <article class="wcard bg-wine">
        <div class="absolute left-[-30px] top-[-24px] h-[470px] w-[370px] overflow-hidden">
          <img class="card-photo absolute left-[-11.55%] top-0 h-full w-[116.14%] max-w-none object-cover" src="${A}photos/mum-to-be.jpg" alt="">
          <img class="soft-blur absolute left-[-11.55%] top-0 h-full w-[116.14%] max-w-none object-cover" src="${A}photos/mum-to-be.jpg" alt="">
        </div>
        <div class="absolute left-0 top-[230px] h-[294px] w-[310px]" style="background-image:linear-gradient(180deg,rgba(74,15,38,0) 0%,rgba(74,15,38,.78) 42%,#4a0f26 68%,#4a0f26 100%)"></div>
        <div class="absolute left-[24px] top-[340px] flex flex-col gap-[16px]">
          <div class="flex flex-col gap-[6px] text-cream">
            <p class="w-[262px] text-[17px] font-medium leading-[24px]">Best from 28 to 32 weeks</p>
            <p class="w-[262px] text-[28px] font-semibold leading-[33px]">4-week antenatal course</p>
          </div>
          <div class="flex w-[262px] items-center justify-between">
            <p class="text-[28px] font-semibold leading-[33px] text-cream">S$825</p>
            ${btn('Book', 'w-[124px] bg-periwinkle text-ink', 'data-action="go-explore" data-cat="courses"')}
          </div>
        </div>
      </article>`,

    /* Check in */
    () => `
      <article class="wcard bg-cream">
        ${copyBlock('Check in', 'How are you feeling this week?', 'Every answer is welcome.')}
        ${rotated(72, 212, 179.934, 212.082, 'mood-journal-big.svg', 166.32, 200.97, 4)}
        <div class="mood absolute left-[16px] top-[452px] flex items-start gap-[8px]">
          <button class="tap mood-btn h-[48px] w-[104px] rounded-[24px] bg-durian text-[15px] font-semibold leading-[21px] text-wine">Doing well</button>
          <button class="tap mood-btn h-[48px] w-[66px] rounded-[24px] bg-durian text-[15px] font-semibold leading-[21px] text-wine">Tired</button>
          <button class="tap mood-btn h-[48px] w-[92px] rounded-[24px] bg-durian text-[15px] font-semibold leading-[21px] text-wine">A bit low</button>
        </div>
      </article>`,

    /* Pick what fits */
    () => {
      const chip = (label, on) => `
        <button class="tap chip ${on ? 'is-on' : ''} flex h-[44px] items-center justify-center gap-[6px] rounded-[22px] px-[16px] text-[17px] font-medium leading-[24px] text-wine">
          <img class="chip-tick" src="${A}icons/tick-chip.svg" width="18" height="18" alt="">${label}
        </button>`;
      return `
      <article class="wcard bg-porcelain">
        <div class="absolute left-[24px] top-[22px] flex flex-col gap-[6px] text-wine">
          <p class="w-[262px] text-[15px] font-medium leading-[21px]">This week</p>
          <p class="w-[262px] text-[28px] font-semibold leading-[33px]">Anything bothering you?</p>
          <p class="w-[262px] text-[17px] leading-[24px]">Choose as many as you like.</p>
        </div>
        <div class="absolute left-[24px] top-[163px] flex w-[270px] flex-wrap content-start gap-[8px]">
          ${chip('Back ache', true)}${chip('Tired')}${chip('Heartburn')}${chip('Leg cramps')}${chip('Poor sleep', true)}${chip('None')}${chip('Something else')}
        </div>
        <button class="tap absolute left-[24px] top-[416px] w-[262px] text-center text-[15px] font-medium leading-[21px] text-wine underline" data-action="whatsapp">Worried? Message a midwife</button>
        <div class="absolute left-[24px] top-[452px] w-[262px]">${btn('Save', 'w-full bg-periwinkle text-ink', 'data-action="toast" data-msg="Saved. Thanks for telling us."')}</div>
      </article>`;
    },

    /* Checklist */
    () => {
      const row = (label, done) => `
        <button class="tap check-row ${done ? 'is-done' : ''} flex h-[46px] w-[278px] items-center gap-[12px] rounded-[16px] bg-porcelain pl-[12px] text-left">
          <span class="check-box relative size-[26px] shrink-0">
            <img class="check-empty absolute inset-0" src="${A}icons/tick-circle.svg" width="26" height="26" alt="">
            <span class="check-done absolute inset-0 flex items-center justify-center rounded-full bg-durian-green"><img src="${A}icons/tick.svg" width="17" height="17" alt=""></span>
          </span>
          <span class="check-label whitespace-nowrap text-[17px] font-medium leading-[24px] text-wine">${label}</span>
        </button>`;
      return `
      <article class="wcard bg-periwinkle-tint">
        <img class="card-art absolute left-[80px] top-[6px]" src="${A}cards/hospital-bag.svg" width="150" height="150" alt="">
        <p class="absolute left-[24px] top-[162px] w-[262px] text-center text-[22px] font-semibold leading-[31px] text-wine">Pack your hospital bag</p>
        <p class="check-count absolute left-[24px] top-[194px] w-[262px] text-center text-[15px] font-medium leading-[21px] text-wine">2 of 4 packed</p>
        <div class="absolute left-[16px] top-[228px] flex flex-col gap-[6px]">
          ${row('ID and hospital notes', true)}${row('Baby’s first clothes', true)}${row('Phone charger')}${row('Snacks and water')}
        </div>
        <div class="absolute left-[24px] top-[456px] w-[262px]">${btn('See the full list', 'w-full bg-periwinkle text-ink', 'data-action="toast" data-msg="Opening your full packing list"')}</div>
      </article>`;
    },

    /* Course already booked: four Saturdays */
    () => `
      <article class="wcard bg-periwinkle">
        <p class="absolute left-[24px] top-[24px] w-[262px] text-[17px] font-medium leading-[24px] text-ink">Antenatal course<br>4 Saturdays, 10:00 am</p>
        <div class="absolute left-0 top-[196px] h-[84px] w-[310px] bg-cream"></div>
        <p class="big-date absolute left-[22px] top-[112px] text-ink line-through opacity-[.55]">30 Jan</p>
        <p class="big-date absolute left-[22px] top-[196px] text-wine">6 Feb</p>
        <p class="big-date absolute left-[22px] top-[280px] text-ink">13 Feb</p>
        <p class="big-date absolute left-[22px] top-[364px] text-ink">20 Feb</p>
        <span class="next-chip absolute left-[219px] top-[222px] flex h-[32px] items-center rounded-[16px] bg-durian-green px-[16px] text-[15px] font-semibold leading-[21px] text-wine">Next</span>
        <p class="absolute left-[24px] top-[476px] w-[262px] text-[17px] font-medium leading-[24px] text-ink">BB Studio, Redhill</p>
      </article>`,

    /* Upcoming: midwife home visit */
    () => `
      <article class="wcard bg-porcelain">
        <div class="absolute left-0 top-[8px] h-[290px] w-[310px] overflow-hidden">
          <img class="card-art absolute left-[24.99px] top-[17px]" src="${A}photos/newborn-flower.png" width="260.03" height="260.03" alt="A parent with their newborn">
        </div>
        <div class="absolute left-[24px] top-[322px] flex flex-col gap-[16px]">
          <div class="flex flex-col gap-[6px] text-wine">
            <p class="w-[262px] text-[15px] font-medium leading-[21px]">Included in your course</p>
            <p class="w-[262px] text-[28px] font-semibold leading-[33px]">Midwife home visit</p>
            <p class="w-[262px] text-[17px] leading-[24px]">We’ll set the day once your baby is here.</p>
          </div>
          ${btn('My baby is here', 'w-[262px] bg-periwinkle text-ink', 'data-action="toast" data-msg="Congratulations! We’ll be in touch to set the day."')}
        </div>
      </article>`,
  ];

  /* ---------- Message a midwife (bottom sheet) ---------- */

  BB.whatsappSheet = function () {
    const w = BB.whatsapp;
    return `
      <div class="flex justify-center"><span class="h-[5px] w-[40px] rounded-[2.5px] bg-wine/30"></span></div>
      <div class="wa-in mt-[18px] flex items-center gap-[14px]">
        <img class="shrink-0" src="${A}photos/midwives.png" width="72" height="72" alt="Two of our midwives">
        <div class="flex flex-col gap-[4px]">
          <span class="flex items-center gap-[6px] text-[14px] font-semibold leading-[18px] text-[#3f7a1c]">
            <span class="size-[9px] rounded-full bg-[#5b9e2d]"></span>Midwives available now
          </span>
          <h2 id="wa-title" class="text-[26px] font-semibold leading-[30px] tracking-[-0.3px]">Message a midwife</h2>
        </div>
      </div>
      <p class="wa-in mt-[12px] text-[17px] leading-[24px]">Chat with our midwives on WhatsApp about anything on your mind, big or small.</p>

      <p class="wa-in mt-[20px] text-[15px] font-semibold leading-[20px]">Good things to ask about</p>
      <!-- One row of pills, scrolled sideways, running edge to edge of the sheet -->
      <div class="wa-in no-scrollbar -mx-[24px] mt-[10px] flex gap-[8px] overflow-x-auto px-[24px]">
        ${w.topics.map((t) => `<span class="shrink-0 whitespace-nowrap rounded-[18px] bg-durian px-[14px] py-[7px] text-[15px] font-medium leading-[20px]">${t}</span>`).join('')}
      </div>

      <div class="wa-in mt-[20px] rounded-[20px] bg-pill p-[16px]">
        <p class="text-[15px] font-semibold leading-[20px]">Something urgent?</p>
        <p class="mt-[4px] text-[15px] leading-[21px]">For bleeding, fewer baby movements or severe pain, don’t wait for a reply.</p>
        <button class="tap mt-[12px] flex h-[44px] items-center justify-center rounded-[22px] border-[1.5px] border-wine px-[18px] text-[16px] font-semibold leading-[22px]" data-action="toast" data-msg="Calling your hospital…">Call your hospital</button>
      </div>

      <!-- Pinned to the bottom of the sheet, so it stays in view when the sheet scrolls on short phones -->
      <div class="wa-in sticky bottom-0 -mx-[24px] mt-[12px] flex flex-col items-center gap-[6px] bg-cream px-[24px] pb-[20px] pt-[12px]">
        ${btn(`<img src="${A}icons/whatsapp.svg" width="22" height="22" alt="" class="mr-[8px]">Message us on WhatsApp`, 'w-full bg-periwinkle text-ink', 'id="wa-go"')}
        <button class="tap flex h-[44px] items-center text-[17px] font-medium leading-[24px] text-wine underline" id="wa-close">Not now</button>
      </div>`;
  };

  /* ---------- Bookings ---------- */

  BB.myBookings = function () {
    const date = (d, m, first) => `
      <div class="flex min-w-0 flex-1 flex-col items-center rounded-[16px] py-[7px] ${first ? 'bg-cream text-wine' : 'bg-cream/[.16] text-cream'}">
        <p class="text-[20px] font-semibold leading-[24px]">${d}</p>
        <p class="text-[13px] font-medium leading-[16px]">${m}</p>
      </div>`;
    return `
      <div class="flex w-[342px] flex-col items-start gap-[12px]">
        <article class="reveal relative h-[500px] w-[342px] overflow-hidden rounded-[32px] bg-wine">
          <img class="card-photo absolute left-0 top-0 h-[354px] w-[342px] object-cover" src="${A}photos/couple.jpg" alt="A couple holding a scan photo">
          <div class="absolute left-0 top-[140px] h-[360px] w-[342px]" style="background-image:linear-gradient(180deg,rgba(74,15,38,0) 0%,rgba(74,15,38,.78) 42%,#4a0f26 68%,#4a0f26 100%)"></div>
          <span class="absolute left-[20px] top-[20px] rounded-[18px] bg-cream px-[14px] py-[7px] text-[15px] font-semibold leading-[21px] text-wine">Starts in 6 weeks</span>
          <div class="absolute left-[24px] top-[248px] flex w-[294px] flex-col gap-[16px]">
            <div class="flex flex-col gap-[4px] text-cream">
              <p class="text-[28px] font-semibold leading-[33px]">4-week antenatal course</p>
              <p class="text-[17px] leading-[24px]">Saturdays, 10:00 am</p>
            </div>
            <div class="flex w-full gap-[8px] whitespace-nowrap">${date('30', 'Jan', true)}${date('6', 'Feb')}${date('13', 'Feb')}${date('20', 'Feb')}</div>
            ${btn('View my course', 'w-[294px] bg-periwinkle text-ink', 'data-action="toast" data-msg="Opening your course"')}
          </div>
        </article>
        <div class="reveal w-full pt-[20px]"><p class="text-[22px] font-semibold leading-[28px] text-wine">Also booked</p></div>
        <button class="reveal tap relative flex h-[112px] w-full items-center gap-[16px] rounded-[24px] bg-porcelain p-[12px] pr-[16px] text-left" data-action="toast" data-msg="Coffee morning · Wed 13 Jan, 10:00 am">
          <span class="flex h-[88px] w-[80px] shrink-0 flex-col items-center justify-center rounded-[16px] bg-periwinkle-tint text-wine">
            <span class="text-[36px] font-semibold leading-[40px]">13</span>
            <span class="text-[15px] font-medium leading-[21px]">Jan</span>
          </span>
          <span class="flex min-w-0 flex-1 flex-col gap-[2px] text-wine">
            <span class="text-[19px] font-semibold leading-[24px]">Coffee morning</span>
            <span class="text-[15px] leading-[21px]">Wed, 10:00 am, Redhill</span>
          </span>
          <img src="${A}icons/chevron-list.svg" width="20" height="20" alt="">
        </button>
        <button class="reveal tap flex w-[342px] items-center gap-[16px] rounded-[24px] bg-porcelain py-[12px] pl-[12px] pr-[16px] text-left" data-action="toast" data-msg="Midwife home visit · once your baby is here">
          <span class="relative size-[88px] shrink-0">
            <img class="absolute left-[6.89px] top-0" src="${A}photos/newborn-small.png" width="74.215" height="88" alt="">
          </span>
          <span class="flex min-w-0 flex-1 flex-col gap-[2px] text-wine">
            <span class="text-[19px] font-semibold leading-[24px]">Midwife home visit</span>
            <span class="text-[15px] leading-[21px]">Once your baby is here</span>
          </span>
          <img src="${A}icons/chevron-list.svg" width="20" height="20" alt="">
        </button>
        <div class="reveal flex h-[48px] w-full items-center justify-center">
          <button class="tap text-[17px] font-medium leading-[24px] text-wine underline" data-action="toast" data-msg="No past bookings yet">Past bookings</button>
        </div>
      </div>`;
  };

  BB.emptyBookings = function () {
    return `
      <div class="relative h-[560px] w-[390px]">
        <img class="reveal-cord absolute left-0 top-[2px]" src="${A}cords/empty-state.svg" width="390" height="300" alt="">
        <img class="reveal absolute left-[59.83px] top-[-2px]" src="${A}photos/mum-heart.png" width="270.347" height="284" alt="A pregnant mum resting">
        <div class="reveal absolute left-[40px] top-[298px] flex w-[310px] flex-col items-center gap-[14px]">
          <div class="flex w-full flex-col gap-[6px] text-center text-wine">
            <p class="text-[28px] font-semibold leading-[33px]">Nothing booked yet</p>
            <p class="text-[17px] leading-[24px]">Your courses, classes and visits will be here once you book.</p>
          </div>
          ${btn('Explore offerings', 'bg-wine px-[24px] text-cream', 'data-action="booking-tab" data-tab="explore"')}
          <button class="tap flex h-[44px] items-center text-[17px] font-medium leading-[24px] text-wine underline" data-action="toast" data-msg="Opening a chat with your care team">Not sure? Talk to your care team</button>
        </div>
      </div>`;
  };

  /* ---------- Explore offerings (310 × 434) ---------- */

  BB.offerCard = function (o) {
    if (o.kind === 'photo') {
      return `
        <article class="ocard bg-deep-wine">
          <img class="card-photo absolute left-0 h-[340px] w-[310px] object-cover" style="top:${px(o.photoTop)}" src="${o.photo}" alt="">
          <div class="absolute left-0 w-[310px]" style="top:${px(o.fade.top)};height:${px(o.fade.height)};background-image:linear-gradient(180deg,#45091f00 0%,${o.fade.via} ${o.fade.at},#45091f 100%)"></div>
          <div class="absolute left-[24px] flex w-[262px] flex-col gap-[14px]" style="top:${px(o.copyTop)}">
            <div class="flex w-full flex-col gap-[4px] text-cream">
              <p class="text-[15px] font-medium leading-[20px]">${o.eyebrow}</p>
              <p class="text-[30px] font-semibold leading-[34px] tracking-[-0.3px]">${o.title}</p>
              <p class="text-[16px] leading-[22px]">${o.desc}</p>
            </div>
            <div class="flex w-full items-center justify-between">
              <div class="flex flex-col whitespace-nowrap text-cream">
                <p class="text-[22px] font-semibold leading-[29px]">${o.price}</p>
                ${o.saving ? `<p class="text-[14px] leading-[18px]">${o.saving}</p>` : ''}
              </div>
              ${btn('Book', 'bg-periwinkle !px-[28px] text-ink', `data-action="toast" data-msg="Booking “${o.title}”…"`)}
            </div>
          </div>
        </article>`;
    }
    if (o.kind === 'help-photo') {
      return `
        <article class="ocard flex flex-col items-start justify-end gap-[16px] bg-periwinkle-tint p-[24px]">
          <img src="${A}photos/midwives.png" width="120" height="120" alt="Your midwives">
          <p class="w-full text-[34px] font-semibold leading-[38px] text-wine">Not sure what you need?</p>
          <p class="w-full text-[16px] leading-[20px] text-wine">Free 30-minute call or WhatsApp chat</p>
          ${btn('Talk to your care team', 'bg-periwinkle !px-[28px] text-ink', 'data-action="toast" data-msg="Opening a chat with your care team"')}
        </article>`;
    }
    if (o.kind === 'help-type') {
      return `
        <article class="ocard tcard bg-periwinkle text-ink">
          <img class="tcard-cord absolute left-[-24px]" style="top:195.5px" src="${A}cords/help.svg" width="358" height="80.7187" alt="">
          <p class="tcard-name relative text-[50px] leading-[48px] tracking-[-2px]">Not sure<br>what you<br>need?</p>
          <div class="relative flex flex-col items-start gap-[14px]">
            <p class="w-[262px] text-[16px] leading-[22px]">Free 30-minute call or WhatsApp chat with your care team.</p>
            ${btn('Talk to your care team', 'bg-cream !px-[28px] text-ink', 'data-action="toast" data-msg="Opening a chat with your care team"')}
          </div>
        </article>`;
    }
    const themes = { course: 'bg-lavender', class: 'bg-durian', appt: 'bg-white border border-[#e0dcce]' };
    const sizes = {
      xl: 'text-[54px] leading-[51px] tracking-[-2.16px]',
      md: 'text-[45px] leading-[43px] tracking-[-1.8px]',
      sm: 'text-[43px] leading-[41px] tracking-[-1.72px]',
    };
    const nameCls = sizes[o.size] || 'text-[50px] leading-[48px] tracking-[-2px]';
    const factsCls = o.theme === 'class' ? 'gap-[40px]' : 'justify-between';
    return `
      <article class="ocard tcard ${themes[o.theme]} text-wine">
        <img class="tcard-cord absolute ${o.theme === 'appt' ? 'left-[-25px]' : 'left-[-24px]'}" style="top:${px(o.cordTop)}" src="${A}cords/${o.cord}.svg" width="358" height="${o.cordH}" alt="">
        <p class="tcard-name relative ${nameCls}">${o.name.join('<br>')}</p>
        <div class="relative flex flex-col items-start gap-[14px]">
          <p class="w-[262px] text-[16px] leading-[22px]">${o.desc}</p>
          <div class="h-px w-[262px] bg-wine/20" role="separator"></div>
          <div class="flex w-[262px] items-start whitespace-nowrap ${factsCls}">
            ${o.facts.map(([a, b]) => `<div class="flex flex-col"><p class="text-[18px] font-semibold leading-[24px]">${a}</p><p class="text-[14px] leading-[18px]">${b}</p></div>`).join('')}
          </div>
          <div class="flex w-[262px] items-center justify-between">
            <p class="text-[22px] font-semibold leading-[28px]">${o.price}</p>
            ${btn('Book', 'bg-periwinkle !px-[28px] text-ink', `data-action="toast" data-msg="Booking “${o.name.join(' ').replace('&amp;', '&')}”…"`)}
          </div>
        </div>
      </article>`;
  };
})();
