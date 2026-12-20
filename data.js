/* Portfolio content — bilingual (ar / en) */
window.SITE = {
  name: { ar: 'نديم باسم عبود', en: 'Nadeem Bassem Aboud' },
  handle: { ar: 'N', en: 'N' },
  role: { ar: 'مصمم جرافيك', en: 'Graphic Designer' },
  whatsapp: '201092709804',
  whatsappText: { ar: 'أهلاً نديم، شفت البورتفوليو وحابب نتكلم عن شغل.', en: 'Hi Nadeem, I saw your portfolio and would like to talk about a project.' },
  marquee: [
    'cover.webp','od-01-umrah-kaaba.webp','wa-03.webp','myths-facts.webp','od-11-tickets.webp',
    'wa-07.webp','reviews-say.webp','od-09-team-profile.webp','wa-13.webp','video-review.webp',
    'wa-22.webp','first-visit-dark.webp','od-07-midyear-offer.webp','wa-34.webp','ask-answer.webp','od-02-umrah-flight.webp'
  ]
};

window.UI = {
  ar: {
    dir: 'rtl',
    navWork: 'المشاريع', navAbout: 'نبذة', navContact: 'تواصل', langBtn: 'EN',
    kicker: 'مصمم جرافيك — سوشيال ميديا وهوية بصرية',
    heroTitle: 'تصميمات بتشتغل كحملة، مش بوستات متفرقة.',
    heroLead: 'أشتغل على المشروع من الفكرة والتكوين البصري لحد آخر تصميم، وأطلع كل حاجة بروح بصرية واحدة تتحفظ.',
    ctaWork: 'شوف المشاريع', ctaContact: 'تواصل',
    marqueeLabel: 'من الشغل', dragHint: 'اسحب يمين وشمال',
    svcIdx: '01', svcTitle: 'إيه اللي بعمله',
    svcLead: 'بشتغل على المشروع كوحدة واحدة — من أول فكرة لحد آخر تصميم.',
    svcItems: ['فكرة المحتوى', 'فكرة التصميم', 'التكوين البصري', 'الهوكات', 'التنفيذ'],
    svcCta: 'كل ده بيتجمع في مشروع واحد — شوف الأعمال.',
    svcBtn: 'شوف الأعمال',
    workIdx: '02', workTitle: 'المشاريع', workSub: 'ثلاث حملات، كل واحدة نظام بصري كامل.',
    openProject: 'افتح المشروع',
    aboutIdx: '03', aboutTitle: 'نبذة',
    aboutText: 'خريج كلية الذكاء الاصطناعي بجامعة المنوفية، وتخصصي الأساسي برمجة. الشغل الإبداعي هو اللي شدني من البداية، فبنيت فيه شغل حقيقي مع عملاء بدل ما يفضل حب من بعيد.',
    contactIdx: '04', contactTitle: 'تواصل',
    contactLead: 'لأي شغل أو استفسار، واتساب أسرع طريق.',
    contactBtn: 'كلّم على واتساب',
    back: 'كل المشاريع',
    lblClient: 'العميل', lblRole: 'الدور', lblOut: 'المخرجات', lblPeriod: 'المدة',
    approachTitle: 'إيه اللي اتعمل',
    nextLabel: 'المشروع التالي',
    footNote: 'كل الصور من أعمال العملاء وتُنشر بموافقتهم.',
    of: 'من'
  },
  en: {
    dir: 'ltr',
    navWork: 'Work', navAbout: 'About', navContact: 'Contact', langBtn: 'عربي',
    kicker: 'Graphic designer — social media & visual identity',
    heroTitle: 'Designs that work as a campaign, not scattered posts.',
    heroLead: 'I take a project from the idea and visual composition to the last piece, and ship it as one coherent visual system.',
    ctaWork: 'View work', ctaContact: 'Contact',
    marqueeLabel: 'Selected work', dragHint: 'Drag left or right',
    svcIdx: '01', svcTitle: 'What I do',
    svcLead: 'I take a project as one unit — from the first idea to the final design.',
    svcItems: ['Content concept', 'Design concept', 'Visual composition', 'Hooks', 'Production'],
    svcCta: 'All of it lands in one project — see the work.',
    svcBtn: 'View work',
    workIdx: '02', workTitle: 'Work', workSub: 'Three campaigns, each with its own visual system.',
    openProject: 'Open project',
    aboutIdx: '03', aboutTitle: 'About',
    aboutText: 'I studied AI at Menoufia University and my core discipline is software. Design is what pulled me in early, so I turned it into real client work instead of leaving it as a hobby.',
    contactIdx: '04', contactTitle: 'Contact',
    contactLead: 'For work or a question, WhatsApp is the fastest way.',
    contactBtn: 'Message on WhatsApp',
    back: 'All projects',
    lblClient: 'Client', lblRole: 'Role', lblOut: 'Deliverables', lblPeriod: 'Period',
    approachTitle: 'What was made',
    nextLabel: 'Next project',
    footNote: 'All images are client work, published with their approval.',
    of: 'of'
  }
};

window.PROJECTS = [
  {
    id: 'islam',
    cover: 'cover.webp',
    thumbs: ['th-islam-1.webp','th-islam-2.webp','th-islam-3.webp','th-islam-4.webp','th-islam-5.webp'],
    tag: { ar: 'قطاع صحي', en: 'Healthcare' },
    title: { ar: 'د. إسلام سلمان', en: 'Dr. Islam Salman' },
    client: { ar: 'عيادة علاج طبيعي وتغذية — شبين الكوم', en: 'Physiotherapy & nutrition clinic — Shebin El-Kom' },
    role: { ar: 'من الفكرة للتنفيذ', en: 'Concept to delivery' },
    out: { ar: '15 تصميم — 4 مجموعات: سوشيال ميديا، آراء العملاء، لوحات الملخص، كوفرات الريلز', en: '15 designs in 4 groups: social, client reviews, summary boards, reel covers' },
    period: { ar: 'ديسمبر 2026', en: 'December 2026' },
    blurb: {
      ar: 'حملة سوشيال ميديا كاملة لعيادة علاج طبيعي وتغذية. المواضيع الطبية من الدكتور، والفكرة والتكوين البصري والهوكات مني — حملة واحدة بروح بصرية موحّدة.',
      en: 'A full social media campaign for a physiotherapy and nutrition clinic. The medical topics came from the doctor; the concept, visual composition and hooks are mine — one campaign with a single visual language.'
    },
    approach: [
      { t: { ar: 'هوية بصرية موحّدة', en: 'One visual system' }, b: { ar: 'أخضر وذهبي متكررين في كل تصميم، وصور معالجة في بيئة العيادة، عشان الحملة تتقري كسلسلة واحدة.', en: 'Green and gold repeated across every piece, with treated photography in the clinic, so the campaign reads as one series.' } },
      { t: { ar: 'هوك لكل موضوع', en: 'A hook per topic' }, b: { ar: 'عناوين بتفتح الشغل قبل التفاصيل: «خرافات وحقائق»، «اسأل وأنا أجاوب»، «الناس بتقول إيه؟».', en: 'Headlines that open the piece before the details: “Myths & facts”, “Ask me”, “What people say”.' } },
      { t: { ar: 'مخرجات متعددة', en: 'Multiple formats' }, b: { ar: 'تصميمات سوشيال ميديا، لوحات ملخص للمواضيع الطويلة، وكوفرات ريلز بنفس اللغة البصرية.', en: 'Social designs, summary boards for longer topics, and Reels covers in the same visual language.' } }
    ],
        galleries: [
      { h: { ar: 'تصميمات السوشيال ميديا', en: 'Social designs' }, n: { ar: '5 تصميم', en: '5 designs' }, block: true, items: [
        ['is-01.webp','بينا على الإنستجرام','sq'],
        ['is-02.webp','أول زيارة — نسخة غامقة','sq'],
        ['is-03.webp','خرافات وحقايق','sq'],
        ['is-04.webp','أسألوا وأنا أجاوب','sq'],
        ['is-05.webp','الناس بتقول إيه؟','sq'],
      ] },
      { h: { ar: 'آراء العملاء', en: 'Client reviews' }, n: { ar: '4 تصميم', en: '4 designs' }, block: true, items: [
        ['is-06.webp','رأي عميل — 3','sq'],
        ['is-07.webp','رأي عميل — 4','sq'],
        ['is-08.webp','رأي عميل — 2','sq'],
        ['is-09.webp','رأي عميل — 1','sq'],
      ] },
      { h: { ar: 'لوحات الملخص', en: 'Summary boards' }, n: { ar: '3 تصميم', en: '3 designs' }, block: true, items: [
        ['is-10.webp','ملخص الكامبين — لوحة 1','pt'],
        ['is-11.webp','ملخص الكامبين — لوحة 2','pt'],
        ['is-12.webp','غلاف ملخص الكامبين','pt'],
      ] },
      { h: { ar: 'كوفرات الريلز والغلاف', en: 'Reel covers and cover' }, n: { ar: '3 تصميم', en: '3 designs' }, block: true, items: [
        ['is-13.webp','كوفر ريل — كافيتيشن','tl'],
        ['is-14.webp','كوفر ريل — ريفيو','tl'],
        ['is-15.webp','غلاف المشروع','wd'],
      ] }
    ]
  },
  {
    id: 'odyssey',
    cover: 'oy-66.webp',
    thumbs: ['oy-th-1.webp','oy-th-2.webp','oy-th-3.webp','oy-th-4.webp','oy-th-5.webp'],
    tag: { ar: 'سياحة وسفر', en: 'Travel' },
    title: { ar: 'سنة مع أوديسي', en: 'A Year with Odyssey' },
    client: { ar: 'وكيل سفر وسياحة — طنطا', en: 'Travel agency — Tanta' },
    role: { ar: 'من الفكرة للتنفيذ', en: 'Concept to delivery' },
    out: { ar: '64 تصميم — 7 مجموعات: العمرة، رمضان، الحج، الصيف، الطيران، التوعية، المناسبات', en: '64 designs in 7 groups: Umrah, Ramadan, Hajj, summer, tickets, trust, occasions' },
    period: { ar: 'سنة كاملة — 2025 / 2026', en: 'A full year — 2025 / 2026' },
    blurb: {
      ar: 'شغل سنة كاملة مع وكيل سفر وسياحة: برامج العمرة وأسعارها، موسم رمضان، موسم الحج من التسجيل لحد تعليمات السفر، عروض الصيف والفنادق، تذاكر الطيران، وحملات التوعية والمناسبات. نفس إطار البراند طول السنة، وكل حملة بتتغيّر بحسب الموسم والعرض.',
      en: 'A full year of work for a travel agency: Umrah programmes and price tables, the Ramadan season, the Hajj season from registration to travel instructions, summer and hotel offers, flight tickets, plus awareness and occasion campaigns. The same brand frame all year, with each campaign shifting to fit the season and the offer.'
    },
    approach: [
      { t: { ar: 'تقويم موسمي', en: 'A seasonal calendar' }, b: { ar: 'الشغل ماشي مع السنة: عمرة، رمضان، حج، صيف. كل موسم بياخد لغة بصرية مناسبة للعرض اللي جواه.', en: 'The work follows the year: Umrah, Ramadan, Hajj, summer. Each season gets a visual language that fits what it sells.' } },
      { t: { ar: 'إطار براند ثابت', en: 'A fixed brand frame' }, b: { ar: 'اللوجو وشريط الفروع والأرقام في نفس المكان في كل تصميم، فالسلسلة بتتقري كأنها براند واحد مهما اختلف الموسم.', en: 'Logo, branch bar and phone numbers sit in the same place in every piece, so the series reads as one brand whatever the season.' } },
      { t: { ar: 'العرض في بلوكات واضحة', en: 'Offers in clear blocks' }, b: { ar: 'السعر والمدة والفنادق في بلوكات منفصلة، والرقم الأهم هو آخر حاجة العين توقف عندها.', en: 'Price, duration and hotels in separate blocks, with the key number the last thing the eye lands on.' } },
      { t: { ar: 'دمج صور بدل خلفيات فاضية', en: 'Composited scenes' }, b: { ar: 'قص ودمج: المعتمر والكعبة، الطيارة، المدينة، الفنادق — مشهد كامل بدل صورة خام.', en: 'Cut-out and composited imagery: the pilgrim and the Kaaba, the plane, the city, the hotels, a full scene instead of a raw photo.' } },
      { t: { ar: 'أكتر من مقاس', en: 'More than one format' }, b: { ar: 'مربع للحساب، 4:5 للستوري، وبانرات عريضة للبوست المزدوج والغلاف.', en: 'Square for the feed, 4:5 for stories, and wide banners for double posts and covers.' } }
    ],
                galleries: [
      { h: { ar: 'برامج العمرة', en: 'Umrah programmes' }, n: { ar: '13 تصميم', en: '13 designs' }, block: true, items: [
        ['oy-56.webp','رحلات العمرة — عروض جديدة','sq'],
        ['oy-67.webp','فنادق مكة والمدينة — أسعار','sq'],
        ['oy-66.webp','عمرة سبتمبر — 41,000','sq'],
        ['oy-68.webp','فندق مكة — 11 ليلة','sq'],
        ['oy-69.webp','المستندات المطلوبة للتقديم','sq'],
        ['oy-11.webp','البرنامج الاقتصادي — نصف العام','sq'],
        ['oy-61.webp','كل اللي بيدور في عمرتك','sq'],
        ['oy-9.webp','عمرة ديسمبر — 39,000','pt'],
        ['oy-2.webp','العمرة الاقتصادية — 12 رحلة','pt'],
        ['oy-1.webp','متاجلش العمرة — تقسيط','pt'],
        ['oy-3.webp','العمرة الاقتصادية — أسعار 15 يوم','pt'],
        ['oy-7.webp','عمرة ديسمبر — أسعار (بانر)','wd'],
        ['oy-8.webp','4 نجوم — أسعار العمرة (بانر)','wd'],
      ] },
      { h: { ar: 'موسم رمضان', en: 'Ramadan season' }, n: { ar: '4 تصميم', en: '4 designs' }, block: true, items: [
        ['oy-21.webp','شعبان 25 — 49,500','sq'],
        ['oy-20.webp','عمرة رمضان — 71,000','sq'],
        ['oy-24.webp','أوديسي للسياحة — رمضان','sq'],
        ['oy-19.webp','شعبان · رمضان · عمرة رمضان (بانر)','wd'],
      ] },
      { h: { ar: 'موسم الحج', en: 'Hajj season' }, n: { ar: '15 تصميم', en: '15 designs' }, block: true, items: [
        ['oy-70.webp','بدأ التسجيل — الحج 1448','sq'],
        ['oy-35.webp','أركان الحج','sq'],
        ['oy-60.webp','بس جميل الحج مع أوديسي','sq'],
        ['oy-36.webp','النية للإحرام','sq'],
        ['oy-38.webp','طواف الإفاضة','sq'],
        ['oy-40.webp','دعاء — احفظ البوست','sq'],
        ['oy-71.webp','ليه تحجز رحلتك مع أوديسي','sq'],
        ['oy-37.webp','الوقوف بعرفة','sq'],
        ['oy-39.webp','سعي الحج','sq'],
        ['oy-52.webp','لكل حجاج أوديسي — 17/05/2026','sq'],
        ['oy-80.webp','آخر يوم للتقديم','sq'],
        ['oy-78.webp','5 أيام فقط — كلم أوديسي','sq'],
        ['oy-58.webp','بطاقة الرقم القومي — ويس!','sq'],
        ['oy-77.webp','حجزت الحج؟ فاضل 12 يوم','sq'],
        ['oy-79.webp','باقي 10 أيام','sq'],
      ] },
      { h: { ar: 'الصيف والمصايف', en: 'Summer and resorts' }, n: { ar: '8 تصميم', en: '8 designs' }, block: true, items: [
        ['oy-47.webp','الحق الحجز قبل اكتمال النوافذ','sq'],
        ['oy-48.webp','شرم الشيخ مع أوديسي','sq'],
        ['oy-41.webp','الصيف مع أوديسي','sq'],
        ['oy-49.webp','مرسى مطروح مع أوديسي','sq'],
        ['oy-44.webp','الشروقة — 12 ليلة','sq'],
        ['oy-46.webp','فندق جراندي سهل حشيش','sq'],
        ['oy-42.webp','العين السخنة — مع أوديسي','sq'],
        ['oy-55.webp','أقوى عرض الأضحى — العدد المحدود','sq'],
      ] },
      { h: { ar: 'تذاكر الطيران', en: 'Flight tickets' }, n: { ar: '2 تصميم', en: '2 designs' }, block: true, items: [
        ['oy-34.webp','أرخص تذكرة — احجز من البيت','sq'],
        ['oy-23.webp','أرخص تذكرة — أي مكان في العالم','sq'],
      ] },
      { h: { ar: 'الثقة والتوعية', en: 'Trust and awareness' }, n: { ar: '10 تصميم', en: '10 designs' }, block: true, items: [
        ['oy-30.webp','السمسار الأرخص؟','sq'],
        ['oy-27.webp','الشركة المعتمدة — تحذير','sq'],
        ['oy-29.webp','الشركة المعتمدة — علامة الصح','sq'],
        ['oy-65.webp','10 خطوات — دليل الحاج','sq'],
        ['oy-50.webp','شاركنا تجربتك','sq'],
        ['oy-57.webp','تم تسجيل الشركة — الحج 1447','sq'],
        ['oy-64.webp','10 حقوق جديدة — عملاء أوديسي','sq'],
        ['oy-81.webp','شركة توكيلات الحج — المصرية','sq'],
        ['oy-28.webp','رسالة عميل — الشركة المعتمدة','sq'],
        ['oy-63.webp','4 رسائل خدمة العملاء','sq'],
      ] },
      { h: { ar: 'المناسبات وهوية الشركة', en: 'Occasions and brand' }, n: { ar: '12 تصميم', en: '12 designs' }, block: true, items: [
        ['oy-59.webp','عيدك مبارك','sq'],
        ['oy-72.webp','حجز واضح من البداية','sq'],
        ['oy-76.webp','احجز رحلتك وانت مطمن','sq'],
        ['oy-75.webp','رحلتك محتاجة تنظيم يريحك','sq'],
        ['oy-74.webp','خبرة تطلعك وفريق جاهز','sq'],
        ['oy-53.webp','عيدك سعيد','sq'],
        ['oy-73.webp','معاك في كل خطواتك','sq'],
        ['oy-33.webp','عيد أضحى مبارك','sq'],
        ['oy-5.webp','جمعة مباركة','pt'],
        ['oy-18.webp','كل سنة وكل عام طيبة','wd'],
        ['oy-32.webp','أوديسي للسياحة — تهاني (بانر)','wd'],
        ['oy-31.webp','كل سنة وأنت معانا','wd'],
      ] }
    ]
  },
  {
    id: 'wahed',
    cover: 'wa-cover.webp',
    thumbs: ['th-wahed-1.webp','th-wahed-2.webp','th-wahed-3.webp','th-wahed-4.webp','th-wahed-5.webp'],
    tag: { ar: 'مطاعم', en: 'F&B' },
    title: { ar: 'واحد شاورما', en: 'Wahed Shawarma' },
    client: { ar: 'مطعم شاورما — منوف، المنوفية', en: 'Shawarma restaurant — Menouf, Menoufia' },
    role: { ar: 'من الفكرة للتنفيذ', en: 'Concept to delivery' },
    out: { ar: '33 تصميم — 5 مجموعات: العروض، العراميس، الدليفري، الماتشات، الصواني والمناسبات', en: '33 designs in 5 groups: offers, armais, delivery, matches, trays and occasions' },
    period: { ar: 'مارس – سبتمبر 2026', en: 'March – September 2026' },
    blurb: {
      ar: 'شغل متواصل على مدار ست شهور لمطعم شاورما: عروض أسبوعية، منتجات جديدة، مناسبات ومواسم، وحملة «الزمن الجميل» — بنفس الهوية في كل تصميم.',
      en: 'Six months of continuous work for a shawarma restaurant: weekly offers, new products, seasons and occasions, and a “Good Old Days” campaign — the same identity across every piece.'
    },
    approach: [
      { t: { ar: 'نظام عروض واضح', en: 'A clear offer system' }, b: { ar: 'السعر والعرض في مقدمة التصميم، والصور مقصوصة ومدموجة مع الإضاءة عشان الأكل يبقى هو البطل.', en: 'Price and offer lead the layout, with cut-out food composited and lit so the product is the hero.' } },
      { t: { ar: 'إيقاع أسبوعي', en: 'A weekly rhythm' }, b: { ar: 'تصميمات بتتبني على نفس الشبكة والألوان، فالحساب بيبان كسلسلة مش بوستات متفرقة.', en: 'Designs built on the same grid and palette, so the feed reads as a series rather than scattered posts.' } },
      { t: { ar: 'مناسبات ومواسم', en: 'Seasons & occasions' }, b: { ar: 'رمضان، العيد، المولد، ومباريات الكورة — كل مناسبة ليها تصميمها ومدخلها الخاص.', en: 'Ramadan, Eid, Moulid and match nights — each occasion gets its own design and angle.' } },
      { t: { ar: 'حملة «الزمن الجميل»', en: '“Good Old Days” campaign' }, b: { ar: 'سلسلة خمس تصميمات بشخصيات وأجواء زمن فات، بنفس هوية البراند لكن بروح مختلفة.', en: 'A five-piece series with period characters and styling, in the brand identity but with a different mood.' } }
    ],
        galleries: [
      { h: { ar: 'العروض والوجبات', en: 'Offers and meals' }, n: { ar: '13 تصميم', en: '13 designs' }, block: true, items: [
        ['wa-06.webp','بوكس السهرة','sq'],
        ['wa-15.webp','إيد فاتحة وزك + سبيط','sq'],
        ['wa-04.webp','عرض 5 شاورما','sq'],
        ['wa-03.webp','3 كريب شاورما','sq'],
        ['wa-10.webp','كريب جديد','sq'],
        ['wa-01.webp','ميجا عرض','sq'],
        ['wa-02.webp','قطعة بروست + رز','sq'],
        ['wa-32.webp','عرض ليلة المولد','pt'],
        ['wa-31.webp','عرض البروكان','pt'],
        ['wa-27.webp','عرض عالماشي — 2 ساندوتش','pt'],
        ['wa-09.webp','عرض التقسيم — 12 قطعة','pt'],
        ['wa-28.webp','عرض الزلزال','pt'],
        ['wa-29.webp','عرض القاتل','pt'],
      ] },
      { h: { ar: 'العراميس', en: 'Armais sandwiches' }, n: { ar: '5 تصميم', en: '5 designs' }, block: true, items: [
        ['wa-33.webp','عراميس — 3 ساندوتش','sq'],
        ['wa-37.webp','عراميس — 2 قطعة بروست','sq'],
        ['wa-34.webp','عراميس — 3 فتة','sq'],
        ['wa-35.webp','عراميس — نص فرخة','sq'],
        ['wa-36.webp','عراميس — فرخة مشوية','sq'],
      ] },
      { h: { ar: 'الدليفري', en: 'Delivery' }, n: { ar: '3 تصميم', en: '3 designs' }, block: true, items: [
        ['wa-05.webp','شغالين ليل ونهار — 9pm','sq'],
        ['wa-07.webp','الدليفري على الأصول — 450','sq'],
        ['wa-08.webp','الدليفري على الأصول — 100','sq'],
      ] },
      { h: { ar: 'الكورة والماتشات', en: 'Football and matches' }, n: { ar: '5 تصميم', en: '5 designs' }, block: true, items: [
        ['wa-11.webp','الشاطر اللي يكسب','sq'],
        ['wa-20.webp','مش مهم تكسب في الماتش','sq'],
        ['wa-24.webp','عايزين منتخبنا يكسب','sq'],
        ['wa-21.webp','اللعب بقى على الكورة','sq'],
        ['wa-23.webp','مش خسرانين','sq'],
      ] },
      { h: { ar: 'الصواني والمناسبات', en: 'Trays and occasions' }, n: { ar: '7 تصميم', en: '7 designs' }, block: true, items: [
        ['wa-14.webp','نص فرخة شواية + رز','sq'],
        ['wa-12.webp','صينية اللحمة','sq'],
        ['wa-13.webp','صينية الوجبات','sq'],
        ['wa-25.webp','بوكس شاورما عربي','sq'],
        ['wa-26.webp','شنط الخير — توزيع لحوم','sq'],
        ['wa-30.webp','فته ولا ساندوتش','pt'],
        ['wa-22.webp','صينية معيز','wd'],
      ] }
    ]
  }
];
