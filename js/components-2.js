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

  /* ---------- The week box (Figma: "Quiet box"), on Home and at "You are here" on the Journey ---------- */

  const boxArt = (name, w, h, at) => `<img class="absolute block max-w-none" src="${A}box-2/${name}.svg" width="${w}" height="${h}" alt="" draggable="false" style="${at || 'left:0;top:0'}">`;

  function boxObject(name, w, h, art) {
    return `
            <div class="obj relative shrink-0" data-obj="${name}" style="width:${px(w)};height:${px(h)}">
              <div class="obj-rise size-full overflow-hidden">${art}</div>
            </div>`;
  }

  /* `cord` is 'home' (thin, meets the thread) or 'journey' (12px, meets the Journey's cords).
     The objects stand side by side in the box; switching one off closes the gap. */
  BB.quietBox = function (cord) {
    return `
        ${boxArt('shadow', 236, 12, 'left:36.5px;top:307px')}
        ${boxArt('back', 199, 26, 'left:55px;top:190px')}
        <div class="box-contents absolute inset-0">
          <div class="absolute flex items-end justify-center gap-[4px]" style="left:55px;top:136px;width:199px;height:86px">
            ${boxObject('pillow', 87, 65, boxArt('pillow', 87, 65))}
            ${boxObject('journal', 56, 86, boxArt('journal', 56, 86))}
            ${boxObject('phone', 35, 72, boxArt('phone', 35, 80))}
          </div>
        </div>
        ${boxArt('front', 207, 104, 'left:51px;top:208px')}
        ${boxArt('cord-' + cord, 199, 91, 'left:55px;top:221px')}
        <div class="obj absolute" data-obj="mask" style="left:61.89px;top:200.94px;width:56.22px;height:39.05px">
          <div class="obj-rise size-full">${boxArt('mask', 56.2173, 39.0534)}</div>
        </div>`;
  };

  BB.homeBox = function () {
    return `
      <div class="box-inner absolute inset-0">${BB.quietBox('home')}</div>
      <div class="box-title pointer-events-none absolute flex flex-col items-center gap-[4px] whitespace-nowrap text-deep" style="left:57.35px;top:0;width:194px">
        <p class="week-title text-[48px] font-medium leading-[56px] tracking-[-0.96px]">Week ${BB.user.week}</p>
        <p class="week-sub text-[18px] leading-[26px]">${BB.boxSubtitle(BB.user.week)}</p>
      </div>`;
  };

  /* The same box on the Journey. Its button covers only the drawn part, so the art is pulled up 106px */
  BB.journeyBox = () => `<div class="box-inner absolute left-0 top-[-106px] h-[336px] w-[309px]">${BB.quietBox('journey')}</div>`;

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
