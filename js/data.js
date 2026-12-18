/* Beloved Bumps · prototype content
   Copy comes from the Figma file. Prices and times are the design's placeholders. */

window.BB = window.BB || {};

BB.user = { name: 'Priya', week: 25, todayWeek: 26, notifications: 3 };

/* Messaging a midwife on WhatsApp.
   Put the real number here (country code, digits only, e.g. '6591234567') to open WhatsApp for real. */
BB.whatsapp = {
  number: '',
  topics: ['Aches, pains and symptoms', 'Feeding and sleep', 'How you’re feeling', 'Getting ready for birth', 'Your bookings'],
};

/* Weeks the home picker can show. Only the current week's box opens. */
BB.weeks = { min: 4, max: 40 };

/* Which objects sit in each week's box. Week 25 is the designed one. */
BB.boxObjects = function (week) {
  if (week === 25) return ['pillow', 'journal', 'phone', 'mask'];
  const patterns = [
    ['pillow', 'phone'],
    ['journal', 'mask'],
    ['pillow', 'journal', 'phone'],
    ['phone', 'journal'],
    ['pillow', 'mask'],
    ['journal', 'phone', 'mask'],
  ];
  return patterns[week % patterns.length];
};

BB.boxSubtitle = function (week) {
  const now = BB.user.week;
  if (week === now) return '2 new updates';
  if (week < now) return 'All caught up';
  if (week === now + 1) return 'Opens next week';
  return 'Opens in ' + (week - now) + ' weeks';
};

/* Explore offerings, by category */
BB.offerings = {
  packages: [
    {
      kind: 'photo',
      photo: 'assets/photos/mum-to-be.jpg',
      photoTop: 0,
      fade: { top: 110, height: 231, via: '#45091fdb', at: '55%' },
      copyTop: 188,
      eyebrow: 'Around 30 to 32 weeks',
      title: 'Preparing for Parenthood',
      desc: '4-week antenatal course, Active Birth class and First Aid for Parents.',
      price: 'S$1,345',
    },
    {
      kind: 'photo',
      photo: 'assets/photos/package-continuity.jpg',
      photoTop: -50,
      fade: { top: 125, height: 166, via: '#45091fbd', at: '26%' },
      copyTop: 210,
      eyebrow: 'Pregnancy to 6 weeks',
      title: 'Continuity of Care',
      desc: 'One care team from pregnancy to six weeks after birth.',
      price: 'S$1,305',
      saving: 'Save S$196 · 15% off',
    },
    { kind: 'help-photo' },
  ],
  courses: [
    { kind: 'type', theme: 'course', name: ['4-week', 'antenatal', 'course'], desc: 'Labour, birth, baby care and becoming parents.', facts: [['4', 'sessions'], ['2.5 hours', 'each'], ['Redhill', 'studio']], price: 'S$825', cord: 'course-4week', cordTop: 152.82, cordH: 81.4084 },
    { kind: 'type', theme: 'course', name: ['2-week', 'antenatal', 'course'], desc: 'All ways to birth,<br>then Baby &amp; You.', facts: [['2', 'sessions'], ['3 hours', 'each'], ['Redhill', 'or Katong']], price: 'S$620', cord: 'course-2week', cordTop: 144.70, cordH: 91.0244 },
    { kind: 'type', theme: 'course', name: ['2-week', 'C-section', 'course'], desc: 'C-section class, then Baby &amp; You.', facts: [['2', 'sessions'], ['3 hours', 'each'], ['Redhill', 'studio']], price: 'S$620', cord: 'course-csection', cordTop: 149.26, cordH: 86.4023 },
    { kind: 'type', theme: 'course', name: ['Helper', 'Infant Care', '&amp; First Aid'], desc: 'Infant care, then infant and child first aid.', facts: [['2', 'sessions'], ['2.5 hours', 'each'], ['Redhill', 'studio']], price: 'S$ ___', cord: 'course-helper', cordTop: 180.18, cordH: 54.4697 },
    { kind: 'help-type' },
  ],
  classes: [
    { kind: 'type', theme: 'class', name: ['C-section', 'class'], size: 'xl', desc: 'For parents planning a C-section.', facts: [['3 hours', 'one session'], ['Redhill', 'studio']], price: 'S$475', cord: 'class-csection', cordTop: 131.74, cordH: 99.9316 },
    { kind: 'type', theme: 'class', name: ['Baby', '&amp; You', 'class'], desc: 'Newborn care and your first weeks together.', facts: [['3 hours', 'one session'], ['Redhill', 'studio']], price: 'S$ ___', cord: 'class-baby-you', cordTop: 133.02, cordH: 98.0511 },
    { kind: 'type', theme: 'class', name: ['Active', 'Birth', 'class'], desc: 'Movement and positions<br>for labour.', facts: [['3 hours', 'one session'], ['Redhill', 'studio']], price: 'S$260', cord: 'class-active-birth', cordTop: 141.14, cordH: 89.3353 },
    { kind: 'type', theme: 'class', name: ['Private', 'antenatal', 'class'], desc: 'An antenatal class<br>just for your family.', facts: [['3 hours', 'one session']], price: 'S$475', cord: 'class-private', cordTop: 138.86, cordH: 91.6131 },
    { kind: 'type', theme: 'class', name: ['First Aid', 'for', 'Parents'], desc: 'Infant and child first aid,<br>for parents.', facts: [['2.5 hours', 'one session'], ['Redhill', 'studio']], price: 'S$ ___', cord: 'class-fa-parents', cordTop: 158.38, cordH: 71.5154 },
    { kind: 'type', theme: 'class', name: ['Helper', 'Infant', 'Care'], desc: 'Everyday baby care,<br>for your helper.', facts: [['2.5 hours', 'one session'], ['Redhill', 'studio']], price: 'S$ ___', cord: 'class-helper-infant', cordTop: 132.02, cordH: 98.4622 },
    { kind: 'type', theme: 'class', name: ['Helper Infant', '&amp; Child', 'First Aid'], size: 'sm', desc: 'Infant and child first aid,<br>for your helper.', facts: [['2.5 hours', 'one session'], ['Redhill', 'studio']], price: 'S$ ___', cord: 'class-helper-child-fa', cordTop: 156.10, cordH: 73.7868 },
    { kind: 'help-type' },
  ],
  appointments: [
    { kind: 'type', theme: 'appt', name: ['Pregnancy', 'consultation'], size: 'md', desc: 'Time with a midwife for your pregnancy and birth questions.', facts: [['45 min', 'long'], ['Redhill', 'studio'], ['Online', 'Google Meet']], price: 'S$ ___', cord: 'appt-pregnancy', cordTop: 140.50, cordH: 91.1452 },
    { kind: 'type', theme: 'appt', name: ['Lactation', 'consultation'], size: 'md', desc: 'Plan how you would like to feed, before your baby arrives.', facts: [['45 min', 'long'], ['Redhill', 'studio'], ['Online', 'Google Meet']], price: 'S$ ___', cord: 'appt-lactation', cordTop: 142.42, cordH: 93.3376 },
    { kind: 'help-type' },
  ],
};

BB.exploreCategories = [
  { id: 'packages', label: 'Packages' },
  { id: 'courses', label: 'Courses' },
  { id: 'classes', label: 'Classes' },
  { id: 'appointments', label: 'Appointments' },
];

BB.stages = ['For pregnancy', 'After birth'];

/* Option 2's Journey: each stage is a small stack of its own cards that fans out as it scrolls in, and
   tapping it opens all of that stage's cards. "You are here" (size 'lg') shows three cards in its
   stack; every other stage shows two. The stack shows `show` when given, otherwise the first cards.
   `cards` lists which week cards the stage opens, by their order in BB.weekCards (js/components.js):
   0 Parents often ask · 1 Baby's movements · 2 Sleep · 3 Course to book · 4 Check in ·
   5 Anything bothering you · 6 Hospital bag · 7 Course booked · 8 Midwife home visit */
BB.journey2 = [
  { name: 'Early pregnancy', cards: [4, 0, 5] },
  { name: 'Growing and planning', size: 'lg', cards: [0, 1, 2, 3, 4, 5, 6, 7, 8], show: [0, 3, 2] },
  { name: 'Getting ready for birth', cards: [3, 6, 7, 1] },
  { name: 'Nearly there', cards: [6, 1, 0, 4] },
  { name: 'Baby’s here', size: 'md', cards: [8, 4, 5] },
  { name: 'The first 72 hours', cards: [4, 8, 0] },
  { name: 'Milk, tears and healing', cards: [5, 4, 8] },
  { name: 'Back to birth weight', cards: [8, 0, 4] },
  { name: 'Finding your rhythm', cards: [2, 4, 5] },
  { name: 'Rebuilding your strength', cards: [5, 2, 4] },
  { name: 'Growing family life', cards: [0, 4, 2] },
  { name: 'To the first birthday', size: 'md', cards: [4, 5, 0] },
];
