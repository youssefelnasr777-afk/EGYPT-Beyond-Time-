export const LOCALES = ['ar', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const isLocale = (v: string | undefined | null): v is Locale => v === 'ar' || v === 'en';
export const dirOf = (l: Locale) => (l === 'ar' ? 'rtl' : 'ltr');
export const otherLocale = (l: Locale): Locale => (l === 'ar' ? 'en' : 'ar');
export const LOCALE_COOKIE = 'ebt_lang';

/** Pick the localized field of a bilingual row, e.g. pick(row, 'title', 'ar') → row.titleAr */
export function pick<T extends Record<string, unknown>>(row: T, base: string, l: Locale): string {
  const v = row[`${base}${l === 'ar' ? 'Ar' : 'En'}`];
  return typeof v === 'string' ? v : '';
}
export const tr = (l: Locale, ar: string, en: string) => (l === 'ar' ? ar : en);

const ar = {
  siteName: 'مصر.. حضارة تتجاوز الزمن',
  brand: 'EGYPT – Beyond Time',
  tagline: 'مصر.. حضارة تتجاوز الزمن',
  skip: 'تخطَّ إلى المحتوى',
  nav: {
    home: 'الرئيسية', civilization: 'الحضارة', timeline: 'الخط الزمني', culture: 'الثقافة', map: 'الخريطة',
    modern: 'مصر الحديثة', relations: 'مصر والسعودية', travel: 'خطط رحلتك', egybot: 'EgyBot', challenge: 'التحدي', gallery: 'المعرض', sources: 'المصادر',
    menu: 'القائمة', close: 'إغلاق', switchLang: 'English', explore: 'استكشف',
  },
  home: {
    eyebrow: 'رحلة عبر سبعة آلاف عام',
    intro: 'من ضفاف النيل حيث وُلدت واحدة من أقدم حضارات الأرض، إلى مدن جديدة تتطلع إلى المستقبل. اكتشف مصر كما لم ترها من قبل: تاريخها، وثقافتها، وأماكنها، وناسها.',
    ctaCiv: 'اكتشف الحضارة', ctaCulture: 'تعرّف على الثقافة', ctaTravel: 'خطط رحلتك',
    stats: [
      ['7000+', 'عام من التاريخ المتصل'],
      ['27', 'محافظة لكل منها حكاية'],
      ['7', 'مواقع تراث عالمي لليونسكو'],
      ['1', 'آخر عجائب الدنيا القديمة الباقية'],
    ],
    sectionsTitle: 'ابدأ رحلتك',
    askBot: 'اسأل EgyBot عن أي شيء في مصر',
    challengeTitle: 'هل تعرف مصر حقًا؟',
    challengeText: '90 سؤالًا في ثلاثة مستويات. اختبر معلوماتك وحسّن نتيجتك.',
    challengeCta: 'ابدأ التحدي',
    featuredTitle: 'أماكن لا تُفوَّت',
  },
  common: {
    readMore: 'اقرأ المزيد', back: 'رجوع', sources: 'المصادر', photo: 'صورة', viewAll: 'عرض الكل', close: 'إغلاق', next: 'التالي', prev: 'السابق',
    all: 'الكل', search: 'بحث', learnMore: 'تعرف أكثر', lastUpdated: 'آخر تحديث', openInMaps: 'افتح في خرائط Google', notFoundTitle: 'الصفحة غير موجودة',
    notFoundText: 'ربما ضاعت هذه الصفحة في رمال الزمن. لنعد إلى بداية الرحلة.', backHome: 'العودة للرئيسية', loading: 'جارٍ التحميل…', credit: 'تصوير',
  },
  civ: { title: 'الحضارة المصرية القديمة', lead: 'ثلاثة آلاف عام من الملوك والمعابد والكتابة والعلوم. اختر موضوعًا وابدأ الاستكشاف.', rulers: 'أشهر الملوك والملكات', finds: 'اكتشافات غيّرت التاريخ', facts: 'حقائق سريعة', related: 'مواضيع أخرى' },
  cartouche: {
    title: 'اكتب اسمك بالهيروغليفية', lead: 'اكتب اسمك بالعربية أو الإنجليزية وشاهده داخل خرطوش ملكي كما كان يكتب الفراعنة.', placeholder: 'اكتب اسمك… مثل: نور أو Nour',
    download: 'تنزيل الصورة', note: 'تحويل تقريبي بالحروف الصوتية الهيروغليفية لأغراض تعليمية وترفيهية.', empty: 'اكتب حروفًا عربية أو لاتينية',
  },
  timeline: { title: 'الخط الزمني لمصر', lead: 'من القرى الزراعية الأولى إلى المتحف المصري الكبير. اضغط على أي حقبة لاستكشاف أحداثها.', era: 'الحقبة', events: 'أحداث بارزة', filters: { all: 'الكل', ancient: 'مصر القديمة', classical: 'العصر اليوناني الروماني', islamic: 'العصر الإسلامي', modern: 'العصر الحديث' } },
  culture: { title: 'الثقافة المصرية', lead: 'ثقافة تعيش في الطعام والموسيقى والحِرف والأعياد، وتجمع إرث آلاف السنين في تفاصيل الحياة اليومية.', cats: { food: 'الأكلات', arts: 'الموسيقى والفنون', customs: 'العادات والتقاليد', clothing: 'الأزياء التراثية', crafts: 'الحرف اليدوية', festivals: 'الأعياد والمناسبات' } },
  map: { title: 'خريطة مصر التفاعلية', lead: 'اضغط على أي محافظة لتعرف عاصمتها وأشهر معالمها.', pick: 'اختر محافظة', landmarks: 'أشهر المعالم', placesHere: 'أماكن سياحية هنا', hint: 'مرّر أو اضغط على الخريطة، أو اختر من القائمة', regions: { cairo: 'القاهرة الكبرى', mediterranean: 'الساحل الشمالي', delta: 'الدلتا', canal: 'مدن القناة', sinai: 'سيناء', redsea: 'البحر الأحمر', middle: 'مصر الوسطى', upper: 'الصعيد', western: 'الصحراء الغربية' } },
  modern: { title: 'مصر الحديثة', lead: 'مدن جديدة، ومتاحف عالمية، وطاقة متجددة، وشبكات نقل حديثة: مصر تبني مستقبلها على أساس حضارتها.', cats: { cities: 'المدن الجديدة', culture: 'المتاحف والثقافة', infrastructure: 'البنية التحتية والطاقة', achievements: 'الإنجازات' }, note: 'الأرقام مؤرخة ومصادرها مذكورة، وقد تتغير مع الوقت.' },
  relations: { title: 'مصر والسعودية', lead: 'علاقات تاريخية وروابط ثقافية وتعاون متنامٍ بين بلدين يجمعهما البحر الأحمر.', timeline: 'محطات تاريخية', stats: 'أرقام وحقائق', areas: 'مجالات التعاون والروابط', note: 'الأرقام من مصادر رسمية وإعلامية موثقة وفق تاريخها.' },
  travel: {
    title: 'خطط رحلتك إلى مصر', lead: 'دليلك التفاعلي المتكامل: أماكن، وأسعار تذاكر موثقة، ومخطط رحلات ذكي، وحاسبة تكلفة، ونصائح عملية.',
    tools: { places: 'اكتشف الأماكن', tickets: 'أسعار التذاكر', planner: 'مخطط الرحلات', budget: 'حاسبة التكلفة', guide: 'دليل السائح', map: 'الخريطة السياحية' },
    toolsDesc: { places: '28 مكانًا بالصور والمواعيد والنصائح', tickets: 'أسعار رسمية بتاريخها ومصدرها', planner: 'برنامج يومي حسب وقتك وميزانيتك', budget: 'تكلفة تقديرية للتذاكر والإقامة والتنقل', guide: 'المواصلات والعملة والعادات والطوارئ', map: 'كل المعالم على خريطة واحدة' },
    cats: { ancient: 'آثار', museum: 'متاحف', islamic: 'إسلامي', coptic: 'قبطي', beach: 'شواطئ', nature: 'طبيعة', modern: 'حديث' },
    hours: 'مواعيد الزيارة', tips: 'نصائح', duration: 'مدة الزيارة المقترحة', hoursUnit: 'ساعة', tickets: 'التذاكر', bookOfficial: 'الحجز من الموقع الرسمي', noPrices: 'لا تتوفر لدينا أسعار مؤكدة لهذا المكان. راجع منصة التذاكر الرسمية.', addToPlan: 'خطط رحلة تشمله', city: 'المدينة',
  },
  tickets: {
    title: 'أسعار تذاكر الدخول', lead: 'أسعار المواقع الأثرية والمتاحف كما تنشرها الجهات الرسمية، مع تاريخ آخر مراجعة ومصدر كل سعر.',
    audience: { foreign: 'أجنبي', foreign_student: 'طالب أجنبي', egyptian: 'مصري', egyptian_student: 'طالب مصري', arab: 'عربي', resident: 'أجنبي مقيم' },
    status: { official: 'رسمي', reported: 'منشور إعلاميًا — تأكد قبل الزيارة', estimate: 'تقديري' },
    place: 'المكان', price: 'السعر', verified: 'آخر مراجعة', source: 'المصدر', filter: 'ابحث عن مكان', currencyNote: 'جميع الأسعار بالجنيه المصري (EGP) ما لم يُذكر غير ذلك. تتغير الأسعار من وقت لآخر، لذا تأكد دائمًا من المصدر الرسمي قبل الزيارة.', convert: 'عرض تقريبي بعملة', approx: 'تقريبًا',
    disclaimer: 'الأسعار المعلّمة «منشور إعلاميًا» لم نتمكن من مطابقتها مع صفحة رسمية، ولا تُعرض كأسعار رسمية.',
  },
  planner: {
    title: 'مخطط الرحلات الذكي', lead: 'حدد مدة رحلتك وميزانيتك واهتماماتك، وسننشئ لك برنامجًا يوميًا متوازنًا.', days: 'عدد الأيام', budget: 'الميزانية', interests: 'ما الذي تحبه؟', cities: 'مدن تريد زيارتها (اختياري)', generate: 'أنشئ برنامجي', regenerate: 'أعد الإنشاء',
    tiers: { budget: 'اقتصادية', mid: 'متوسطة', luxury: 'فاخرة' },
    interestsList: { history: 'التاريخ والآثار', museums: 'المتاحف', architecture: 'العمارة', beach: 'الشواطئ', diving: 'الغوص', nature: 'الطبيعة والصحراء', adventure: 'المغامرة', food: 'الطعام', shopping: 'التسوق', family: 'مناسب للعائلة', photography: 'التصوير' },
    day: 'اليوم', arrive: 'الوصول والانتقال إلى', travelTo: 'الانتقال إلى', freeTime: 'وقت حر للاستكشاف والراحة', result: 'برنامجك المقترح', estCost: 'التكلفة التقديرية', perPerson: 'للشخص', print: 'طباعة البرنامج', askBot: 'عدّل البرنامج مع EgyBot', costDetails: 'تفاصيل التكلفة', travelers: 'عدد المسافرين', empty: 'اختر اهتمامًا واحدًا على الأقل', note: 'البرنامج مقترح مبدئي؛ راجع المواعيد الرسمية قبل السفر.', tickets: 'التذاكر', hotel: 'الإقامة', food: 'الطعام', transport: 'التنقل', nationality: 'فئة التذاكر',
  },
  budget: { title: 'حاسبة تكلفة الرحلة', lead: 'احسب تكلفة تقديرية لرحلتك: التذاكر والإقامة والطعام والتنقل والأنشطة.', nights: 'عدد الليالي', travelers: 'عدد المسافرين', tier: 'مستوى الإقامة', sites: 'الأماكن التي ستزورها', activities: 'أنشطة إضافية', transfers: 'عدد التنقلات بين المدن', total: 'الإجمالي التقديري', breakdown: 'تفاصيل التكلفة', perPerson: 'للفرد', currency: 'العملة', note: 'تقديرات للتخطيط فقط. التذاكر محسوبة من جدول الأسعار، والإقامة والطعام والتنقل متوسطات تقريبية.', ticketCategory: 'فئة التذاكر', rateNote: 'سعر الصرف المستخدم' },
  guide: { title: 'دليل السائح', lead: 'كل ما تحتاج معرفته قبل السفر وأثناء الرحلة.' },
  tmap: { title: 'الخريطة السياحية', lead: 'كل المعالم السياحية على خريطة واحدة لتنظيم جولاتك. اضغط على أي نقطة للتفاصيل.', filter: 'تصفية حسب النوع', zoomIn: 'تكبير', zoomOut: 'تصغير', reset: 'إعادة الضبط' },
  bot: {
    title: 'EgyBot — اسأل مصر', lead: 'مساعد ذكي متخصص في مصر: تاريخها وثقافتها وجغرافيتها وسياحتها. يجيب بالعربية أو الإنجليزية.', placeholder: 'اكتب سؤالك عن مصر…', send: 'إرسال', thinking: 'يفكر…', open: 'اسأل EgyBot', clear: 'محادثة جديدة',
    welcome: 'أهلًا بك! أنا EgyBot، مرشدك الذكي إلى مصر. اسألني عن التاريخ أو الأماكن أو أسعار التذاكر أو خطط رحلتك.',
    suggestions: ['ما أفضل برنامج لزيارة الأقصر في يومين؟', 'كم سعر تذكرة الأهرامات للأجانب؟', 'من هي حتشبسوت؟', 'ما أشهر الأكلات المصرية؟'],
    disclaimer: 'قد يخطئ المساعد أحيانًا. تحقق من المعلومات المهمة من المصادر الرسمية.', error: 'تعذر الاتصال بالمساعد الآن. حاول مرة أخرى بعد قليل.', limit: 'وصلت إلى الحد المسموح من الرسائل مؤقتًا. حاول بعد قليل.', notConfigured: 'المساعد غير مفعّل على هذا الخادم بعد (مفتاح الذكاء الاصطناعي غير مضبوط).',
  },
  quiz: {
    title: 'تحدي مصر', lead: 'اختبر معلوماتك عن مصر في ثلاثة مستويات، واجمع النقاط، وحاول تحطيم رقمك القياسي.', level: 'المستوى', levels: { easy: 'سهل', medium: 'متوسط', hard: 'صعب' }, timer: 'مؤقت لكل سؤال (20 ثانية)', count: 'عدد الأسئلة', start: 'ابدأ', question: 'السؤال', of: 'من', score: 'النقاط',
    correct: 'إجابة صحيحة!', wrong: 'إجابة خاطئة', timeUp: 'انتهى الوقت!', next: 'السؤال التالي', finish: 'عرض النتيجة', resultTitle: 'نتيجتك', best: 'أفضل نتيجة لك', newBest: 'رقم قياسي جديد!', again: 'العب مرة أخرى', changeLevel: 'غيّر المستوى', share: 'نسخ النتيجة', copied: 'تم النسخ', correctAnswer: 'الإجابة الصحيحة', bonus: 'مكافأة السرعة', seconds: 'ث', review: 'مراجعة إجاباتك',
    grades: ['ابدأ رحلتك في اكتشاف مصر!', 'بداية جيدة، واصل التعلم!', 'رائع! معرفتك بمصر قوية', 'مذهل! أنت خبير في شؤون مصر'],
  },
  gallery: { title: 'معرض الصور', lead: 'مصر بعدسات المصورين: الحضارة والمعالم والطبيعة والثقافة ومصر الحديثة.', cats: { ancient: 'الحضارة القديمة', landmarks: 'المعالم', nature: 'الطبيعة', culture: 'الثقافة', modern: 'مصر الحديثة' }, of: 'من' },
  sources: { title: 'المصادر وحقوق الصور', lead: 'نعتمد على مصادر موثوقة، وجميع الصور مرخصة للاستخدام الحر مع ذكر أصحابها.', images: 'حقوق الصور', imagesNote: 'الصور من ويكيميديا كومنز وفق التراخيص المذكورة لكل صورة.', content: 'مصادر المحتوى', author: 'المصور', license: 'الترخيص' },
  footer: { about: 'مشروع تفاعلي ثنائي اللغة عن حضارة مصر وتاريخها وثقافتها وسياحتها، أُعد للمشاركة في مسابقة السفارة المصرية بجدة.', explore: 'استكشف', plan: 'خطط', rights: 'جميع الصور مرخّصة للاستخدام الحر — راجع صفحة المصادر.', made: 'صُنع بحب لمصر', byLabel: 'إعداد وتصميم', author: 'يوسف حسن' },
  splash: { choose: 'اختر لغتك', ar: 'العربية', en: 'English', remember: 'سنتذكر اختيارك، ويمكنك تغييره في أي وقت.' },
};

type Dict = typeof ar;

const en: Dict = {
  siteName: 'EGYPT – Beyond Time',
  brand: 'EGYPT – Beyond Time',
  tagline: 'Egypt — a civilization beyond time',
  skip: 'Skip to content',
  nav: {
    home: 'Home', civilization: 'Civilization', timeline: 'Timeline', culture: 'Culture', map: 'Map',
    modern: 'Modern Egypt', relations: 'Egypt & Saudi', travel: 'Plan Your Trip', egybot: 'EgyBot', challenge: 'Challenge', gallery: 'Gallery', sources: 'Sources',
    menu: 'Menu', close: 'Close', switchLang: 'العربية', explore: 'Explore',
  },
  home: {
    eyebrow: 'A journey through seven thousand years',
    intro: 'From the banks of the Nile, where one of Earth’s oldest civilizations was born, to new cities looking to the future. Discover Egypt as never before: its history, culture, places and people.',
    ctaCiv: 'Explore the civilization', ctaCulture: 'Discover the culture', ctaTravel: 'Plan your trip',
    stats: [
      ['7000+', 'years of continuous history'],
      ['27', 'governorates, each with a story'],
      ['7', 'UNESCO World Heritage Sites'],
      ['1', 'surviving ancient wonder of the world'],
    ],
    sectionsTitle: 'Begin your journey',
    askBot: 'Ask EgyBot anything about Egypt',
    challengeTitle: 'Do you really know Egypt?',
    challengeText: '90 questions across three levels. Test yourself and beat your best score.',
    challengeCta: 'Take the challenge',
    featuredTitle: 'Places not to miss',
  },
  common: {
    readMore: 'Read more', back: 'Back', sources: 'Sources', photo: 'Photo', viewAll: 'View all', close: 'Close', next: 'Next', prev: 'Previous',
    all: 'All', search: 'Search', learnMore: 'Learn more', lastUpdated: 'Last updated', openInMaps: 'Open in Google Maps', notFoundTitle: 'Page not found',
    notFoundText: 'This page seems lost in the sands of time. Let’s return to the start of the journey.', backHome: 'Back to home', loading: 'Loading…', credit: 'Photo',
  },
  civ: { title: 'Ancient Egyptian Civilization', lead: 'Three thousand years of kings, temples, writing and science. Choose a topic and start exploring.', rulers: 'Famous kings & queens', finds: 'Discoveries that changed history', facts: 'Quick facts', related: 'More topics' },
  cartouche: {
    title: 'Write your name in hieroglyphs', lead: 'Type your name in English or Arabic and see it inside a royal cartouche, as the pharaohs wrote.', placeholder: 'Type your name… e.g. Nour',
    download: 'Download image', note: 'An approximate phonetic transcription for education and fun.', empty: 'Use Latin or Arabic letters',
  },
  timeline: { title: 'Timeline of Egypt', lead: 'From the first farming villages to the Grand Egyptian Museum. Tap any era to explore its events.', era: 'Era', events: 'Key events', filters: { all: 'All', ancient: 'Ancient Egypt', classical: 'Greco-Roman', islamic: 'Islamic era', modern: 'Modern era' } },
  culture: { title: 'Egyptian Culture', lead: 'A culture that lives in food, music, crafts and festivals — thousands of years of heritage in the details of daily life.', cats: { food: 'Food', arts: 'Music & arts', customs: 'Customs & traditions', clothing: 'Traditional dress', crafts: 'Handicrafts', festivals: 'Feasts & festivals' } },
  map: { title: 'Interactive Map of Egypt', lead: 'Tap any governorate to see its capital and best-known landmarks.', pick: 'Choose a governorate', landmarks: 'Main landmarks', placesHere: 'Places to visit here', hint: 'Hover or tap the map, or choose from the list', regions: { cairo: 'Greater Cairo', mediterranean: 'North Coast', delta: 'The Delta', canal: 'Canal cities', sinai: 'Sinai', redsea: 'Red Sea', middle: 'Middle Egypt', upper: 'Upper Egypt', western: 'Western Desert' } },
  modern: { title: 'Modern Egypt', lead: 'New cities, world-class museums, renewable energy and modern transport: Egypt builds its future on the foundations of its civilization.', cats: { cities: 'New cities', culture: 'Museums & culture', infrastructure: 'Infrastructure & energy', achievements: 'Achievements' }, note: 'Figures are dated and sourced, and may change over time.' },
  relations: { title: 'Egypt & Saudi Arabia', lead: 'Historic ties, cultural bonds and growing cooperation between two nations joined by the Red Sea.', timeline: 'Historic milestones', stats: 'Facts & figures', areas: 'Areas of cooperation & ties', note: 'Figures come from official and reputable sources, as of the dates shown.' },
  travel: {
    title: 'Plan Your Egypt Trip', lead: 'Your complete interactive guide: places, verified ticket prices, a smart trip planner, a cost calculator and practical tips.',
    tools: { places: 'Discover places', tickets: 'Ticket prices', planner: 'Trip planner', budget: 'Cost calculator', guide: 'Traveller’s guide', map: 'Tourist map' },
    toolsDesc: { places: '28 places with photos, hours and tips', tickets: 'Official prices with date and source', planner: 'A day-by-day plan for your time and budget', budget: 'Estimated tickets, stay and transport', guide: 'Transport, money, customs, emergencies', map: 'Every landmark on one map' },
    cats: { ancient: 'Antiquities', museum: 'Museums', islamic: 'Islamic', coptic: 'Coptic', beach: 'Beaches', nature: 'Nature', modern: 'Modern' },
    hours: 'Opening hours', tips: 'Tips', duration: 'Suggested visit', hoursUnit: 'hrs', tickets: 'Tickets', bookOfficial: 'Book on the official website', noPrices: 'We don’t have confirmed prices for this place. Check the official ticket platform.', addToPlan: 'Plan a trip including it', city: 'City',
  },
  tickets: {
    title: 'Entry Ticket Prices', lead: 'Prices for archaeological sites and museums as published by official sources, with the date last checked and the source of every price.',
    audience: { foreign: 'Foreigner', foreign_student: 'Foreign student', egyptian: 'Egyptian', egyptian_student: 'Egyptian student', arab: 'Arab', resident: 'Foreign resident' },
    status: { official: 'Official', reported: 'Press-reported — verify before visiting', estimate: 'Estimate' },
    place: 'Place', price: 'Price', verified: 'Last checked', source: 'Source', filter: 'Search a place', currencyNote: 'All prices are in Egyptian pounds (EGP) unless stated. Prices change from time to time, so always confirm with the official source before visiting.', convert: 'Approximate in', approx: 'approx.',
    disclaimer: 'Prices marked “press-reported” could not be matched to an official page and are not shown as official prices.',
  },
  planner: {
    title: 'Smart Trip Planner', lead: 'Choose your trip length, budget and interests, and we’ll build a balanced day-by-day itinerary.', days: 'Number of days', budget: 'Budget', interests: 'What do you enjoy?', cities: 'Cities you want to visit (optional)', generate: 'Build my plan', regenerate: 'Rebuild',
    tiers: { budget: 'Budget', mid: 'Mid-range', luxury: 'Luxury' },
    interestsList: { history: 'History & antiquities', museums: 'Museums', architecture: 'Architecture', beach: 'Beaches', diving: 'Diving', nature: 'Nature & desert', adventure: 'Adventure', food: 'Food', shopping: 'Shopping', family: 'Family friendly', photography: 'Photography' },
    day: 'Day', arrive: 'Arrive & transfer to', travelTo: 'Travel to', freeTime: 'Free time to explore and relax', result: 'Your suggested itinerary', estCost: 'Estimated cost', perPerson: 'per person', print: 'Print itinerary', askBot: 'Refine it with EgyBot', costDetails: 'Cost details', travelers: 'Travellers', empty: 'Choose at least one interest', note: 'A suggested starting plan; check official opening hours before you travel.', tickets: 'Tickets', hotel: 'Accommodation', food: 'Food', transport: 'Transport', nationality: 'Ticket category',
  },
  budget: { title: 'Trip Cost Calculator', lead: 'Estimate your trip cost: tickets, accommodation, food, transport and activities.', nights: 'Nights', travelers: 'Travellers', tier: 'Comfort level', sites: 'Places you will visit', activities: 'Extra activities', transfers: 'Intercity transfers', total: 'Estimated total', breakdown: 'Breakdown', perPerson: 'per person', currency: 'Currency', note: 'Planning estimates only. Tickets come from the price table; accommodation, food and transport are approximate averages.', ticketCategory: 'Ticket category', rateNote: 'Exchange rate used' },
  guide: { title: 'Traveller’s Guide', lead: 'Everything you need to know before you go and while you travel.' },
  tmap: { title: 'Tourist Map', lead: 'Every landmark on one map to help you plan your days. Tap any point for details.', filter: 'Filter by type', zoomIn: 'Zoom in', zoomOut: 'Zoom out', reset: 'Reset' },
  bot: {
    title: 'EgyBot — Ask Egypt', lead: 'A smart assistant dedicated to Egypt: its history, culture, geography and tourism. Answers in Arabic or English.', placeholder: 'Ask anything about Egypt…', send: 'Send', thinking: 'Thinking…', open: 'Ask EgyBot', clear: 'New chat',
    welcome: 'Welcome! I’m EgyBot, your smart guide to Egypt. Ask me about history, places, ticket prices or planning your trip.',
    suggestions: ['What’s a good 2-day plan for Luxor?', 'How much is the Pyramids ticket for foreigners?', 'Who was Hatshepsut?', 'What are Egypt’s most famous dishes?'],
    disclaimer: 'The assistant can make mistakes. Verify important information with official sources.', error: 'Couldn’t reach the assistant right now. Please try again shortly.', limit: 'You’ve reached the message limit for now. Please try again later.', notConfigured: 'The assistant isn’t enabled on this server yet (AI key not configured).',
  },
  quiz: {
    title: 'Egypt Challenge', lead: 'Test your knowledge of Egypt across three levels, score points and try to beat your record.', level: 'Level', levels: { easy: 'Easy', medium: 'Medium', hard: 'Hard' }, timer: 'Timer per question (20 seconds)', count: 'Questions', start: 'Start', question: 'Question', of: 'of', score: 'Score',
    correct: 'Correct!', wrong: 'Not quite', timeUp: 'Time’s up!', next: 'Next question', finish: 'See results', resultTitle: 'Your result', best: 'Your best', newBest: 'New record!', again: 'Play again', changeLevel: 'Change level', share: 'Copy result', copied: 'Copied', correctAnswer: 'Correct answer', bonus: 'Speed bonus', seconds: 's', review: 'Review your answers',
    grades: ['Start your journey of discovering Egypt!', 'A good start — keep learning!', 'Great! You know Egypt well', 'Amazing! You’re an Egypt expert'],
  },
  gallery: { title: 'Photo Gallery', lead: 'Egypt through photographers’ lenses: civilization, landmarks, nature, culture and modern Egypt.', cats: { ancient: 'Ancient civilization', landmarks: 'Landmarks', nature: 'Nature', culture: 'Culture', modern: 'Modern Egypt' }, of: 'of' },
  sources: { title: 'Sources & Image Credits', lead: 'We rely on trustworthy sources, and every image is freely licensed and credited to its author.', images: 'Image credits', imagesNote: 'Photos from Wikimedia Commons under the license listed for each image.', content: 'Content sources', author: 'Author', license: 'License' },
  footer: { about: 'A bilingual interactive project on Egypt’s civilization, history, culture and tourism, created for the Egyptian Embassy in Jeddah competition.', explore: 'Explore', plan: 'Plan', rights: 'All images are freely licensed — see the Sources page.', made: 'Made with love for Egypt', byLabel: 'Designed & developed by', author: 'Youssef Hasan' },
  splash: { choose: 'Choose your language', ar: 'العربية', en: 'English', remember: 'We’ll remember your choice; you can change it anytime.' },
};

export const dictionaries: Record<Locale, Dict> = { ar, en };
export const getDict = (l: Locale) => dictionaries[l];
export type Dictionary = Dict;
