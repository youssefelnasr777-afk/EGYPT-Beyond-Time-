import type { ContentSeed } from './types';

const S = {
  wiki: { title: 'Wikipedia — Egypt–Saudi Arabia relations', url: 'https://en.wikipedia.org/wiki/Egypt%E2%80%93Saudi_Arabia_relations' },
  aawsat: { title: 'Asharq Al-Awsat — Common interests between Riyadh and Cairo reinforce historical ties', url: 'https://english.aawsat.com/home/article/1195981/common-interests-between-riyadh-cairo-reinforce-historical-ties' },
  sabq: { title: 'سبق — السعودية ومصر علاقة متطورة منذ معاهدة الصداقة 1926', url: 'https://sabq.org/saudia/ykp8mc' },
  trade: { title: 'Saudi Gazette — Saudi-Egypt trade exceeds $82 billion over five years (Sep 2026)', url: 'https://saudigazette.com.sa/article/664603' },
  invest: { title: 'Arab News — Almost 9,000 Saudi companies in Egypt with investments worth $25.7bn (Nov 2025)', url: 'https://arabnews.com/node/2623767/business-economy' },
  capmas: { title: 'Amwal Al Ghad — CAPMAS: Egypt–Saudi trade H1 2025 and Egyptians in KSA', url: 'https://en.amwalalghad.com/?p=215311' },
  remit: { title: 'Arab Finance — Egypt–Saudi bilateral trade up in H1 2026 (CAPMAS)', url: 'https://arabfinance.com/en/news/newdetails/egypt-saudi-arabia-bilateral-trade-up-in-h1-2026' },
  power: { title: 'Ahram Online — Egypt, Saudi Arabia to launch 3,000 MW electricity link (Oct 2026)', url: 'https://english.ahram.org.eg/News/578941.aspx' },
  power2: { title: 'CairoScene — Egypt-Saudi power link: Badr, Tabuk and East Madinah stations', url: 'https://cairoscene.com/Buzz/Egypt-Saudi-Power-Link-Set-for-Full-Operation-by-April-2026' },
};

/** Egypt–Saudi relations (collection: "relations"). Neutral, sourced, dated. */
export const relations: ContentSeed[] = [
  {
    collection: 'relations',
    slug: 'overview',
    sortOrder: 0,
    category: 'intro',
    image: 'albalad',
    titleAr: 'مصر والسعودية: جسور على ضفتي البحر الأحمر',
    titleEn: 'Egypt & Saudi Arabia: bridges across the Red Sea',
    summaryAr: 'يجمع البلدين البحر الأحمر والتاريخ والدين واللغة، وتمتد الروابط بينهما من قوافل الحج القديمة إلى مشروعات الطاقة والاستثمار اليوم.',
    summaryEn: 'The Red Sea, history, faith and language bind the two countries — ties that run from the ancient pilgrimage caravans to today’s energy and investment projects.',
    sources: [S.wiki, S.aawsat],
  },
  // ── Timeline
  ...(
    [
      ['1926', 'معاهدة الصداقة', 'Treaty of Friendship', 'تشير المصادر السعودية إلى معاهدة صداقة عام 1926 بوصفها بداية العلاقات الرسمية في عهد الملك عبدالعزيز.', 'Saudi sources date the beginning of official ties to a Treaty of Friendship in 1926, in the reign of King Abdulaziz.', [S.sabq, S.aawsat]],
      ['1936', 'معاهدة القاهرة', 'The Cairo Treaty', 'في 7 مايو 1936 وُقّعت في القاهرة معاهدة اعترفت فيها مصر بالمملكة دولةً مستقلة ذات سيادة، وأرست العلاقات الدبلوماسية الكاملة.', 'On 7 May 1936 a treaty signed in Cairo recognised Saudi Arabia as an independent sovereign state and established full diplomatic relations.', [S.wiki]],
      ['1939', 'اتفاقية التعمير', 'The construction agreement', 'وُقّعت في الرياض اتفاقية نفّذت مصر بموجبها مشروعات عمرانية في المملكة.', 'An agreement signed in Riyadh under which Egypt carried out construction projects in the Kingdom.', [S.sabq]],
      ['1955', 'معاهدة الدفاع المشترك', 'Joint defence treaty', 'وقّع البلدان معاهدة للدفاع المشترك.', 'The two countries signed a joint defence treaty.', [S.aawsat]],
      ['1973', 'التضامن في حرب أكتوبر', 'Solidarity in the October War', 'وقفت المملكة إلى جانب مصر خلال حرب أكتوبر 1973 سياسيًا واقتصاديًا.', 'The Kingdom stood by Egypt politically and economically during the October 1973 War.', [S.aawsat]],
      ['2016', 'مجلس التنسيق', 'The Coordination Council', 'توسع التعاون الاستراتيجي عبر مجلس تنسيق مشترك وحزمة كبيرة من الاتفاقيات الاقتصادية.', 'Strategic cooperation expanded through a joint coordination council and a broad package of economic agreements.', [S.wiki]],
      ['2026', 'الربط الكهربائي', 'The power interconnection', 'دخل مشروع الربط الكهربائي بقدرة 3000 ميجاوات مراحل التشغيل التجريبي النهائية، ليربط أكبر شبكتين كهربائيتين في المنطقة العربية.', 'The 3,000 MW power interconnection entered its final trial-operation stages, linking the two largest power grids in the Arab region.', [S.power]],
    ] as const
  ).map(([year, tar, ten, sar, sen, src], i): ContentSeed => ({
    collection: 'relations',
    slug: `t-${year}`,
    sortOrder: 10 + i,
    category: 'timeline',
    titleAr: tar,
    titleEn: ten,
    subtitleAr: year,
    subtitleEn: year,
    summaryAr: sar,
    summaryEn: sen,
    sources: [...src],
  })),
  // ── Key figures (dated)
  {
    collection: 'relations', slug: 'stat-trade', sortOrder: 30, category: 'stat',
    titleAr: 'حجم التجارة الثنائية في 2025', titleEn: 'Bilateral trade in 2025',
    subtitleAr: '≈ 18.1 مليار دولار', subtitleEn: '≈ $18.1 billion',
    summaryAr: 'وفق الهيئة العامة للإحصاء السعودية، بزيادة 11% عن 2024. وتُعد المملكة من أكبر الشركاء التجاريين لمصر.',
    summaryEn: 'According to Saudi Arabia’s General Authority for Statistics, up 11% from 2024. The Kingdom is among Egypt’s largest trading partners.',
    sources: [S.trade],
  },
  {
    collection: 'relations', slug: 'stat-invest', sortOrder: 31, category: 'stat',
    titleAr: 'الاستثمارات السعودية في مصر', titleEn: 'Saudi investment in Egypt',
    subtitleAr: '≈ 25.7 مليار دولار', subtitleEn: '≈ $25.7 billion',
    summaryAr: 'موزعة على نحو 8900 شركة في الصناعة والتشييد والسياحة والخدمات والزراعة والاتصالات (نوفمبر 2025).',
    summaryEn: 'Spread over some 8,900 companies in industry, construction, tourism, services, agriculture and telecoms (November 2025).',
    sources: [S.invest],
  },
  {
    collection: 'relations', slug: 'stat-community', sortOrder: 32, category: 'stat',
    titleAr: 'المصريون في المملكة', titleEn: 'Egyptians in the Kingdom',
    subtitleAr: '≈ 1.1 مليون', subtitleEn: '≈ 1.1 million',
    summaryAr: 'وفق الجهاز المركزي للتعبئة العامة والإحصاء (نهاية 2023)، ويسهمون في قطاعات التعليم والصحة والهندسة وغيرها.',
    summaryEn: 'According to Egypt’s CAPMAS (end of 2023), contributing to education, health, engineering and more.',
    sources: [S.capmas],
  },
  {
    collection: 'relations', slug: 'stat-power', sortOrder: 33, category: 'stat',
    titleAr: 'الربط الكهربائي', titleEn: 'Power interconnection',
    subtitleAr: '3000 ميجاوات', subtitleEn: '3,000 MW',
    summaryAr: 'خط تيار مستمر عالي الجهد بمحطات تحويل في بدر (شرق القاهرة) وتبوك وشرق المدينة المنورة، بطول نحو 1350 كم من الخطوط الهوائية والكابلات البحرية.',
    summaryEn: 'An HVDC link with converter stations at Badr (east Cairo), Tabuk and East Madinah, over about 1,350 km of overhead lines and submarine cables.',
    sources: [S.power, S.power2],
  },
  // ── Areas of cooperation & cultural ties
  ...(
    [
      ['faith', 'azhar', 'الدين والحج', 'Faith & pilgrimage', 'ارتبطت مصر بالحرمين الشريفين عبر قرون من قوافل الحج، وكانت مصر تصنع كسوة الكعبة المشرفة وترسلها في المحمل المصري لقرون طويلة.', 'Egypt was linked to the Two Holy Mosques through centuries of pilgrimage caravans, and for centuries Egypt made the Kiswa of the Kaaba and sent it with the Egyptian Mahmal.'],
      ['architecture', 'jeddahroshan', 'عمارة مشتركة', 'Shared architecture', 'تتشابه الرواشين الخشبية في جدة التاريخية مع المشربيات في القاهرة الإسلامية، في شاهد حي على تبادل الحرف والأساليب عبر البحر الأحمر.', 'The wooden “roshan” windows of Historic Jeddah echo the mashrabiya of Islamic Cairo — living evidence of crafts and styles exchanged across the Red Sea.'],
      ['education', 'egyptianmuseum', 'التعليم والثقافة', 'Education & culture', 'أسهم معلمون وأساتذة وأطباء مصريون في مسيرة التنمية بالمملكة، ويدرس طلاب سعوديون في الجامعات المصرية، وتحضر الفنون المصرية بقوة في المشهد الثقافي العربي.', 'Egyptian teachers, professors and doctors contributed to the Kingdom’s development; Saudi students study at Egyptian universities, and Egyptian arts are a strong presence on the Arab cultural scene.'],
      ['economy', 'jeddah', 'الاقتصاد والاستثمار', 'Economy & investment', 'تجارة متنامية واستثمارات سعودية واسعة في مصر، وتحويلات المصريين العاملين في المملكة التي بلغت نحو 12 مليار دولار في العام المالي 2024/2025.', 'Growing trade, wide Saudi investment in Egypt, and remittances from Egyptians working in the Kingdom, which reached about $12 billion in fiscal year 2024/2025.'],
      ['energy', 'benban', 'الطاقة والربط الكهربائي', 'Energy & grid link', 'يتيح الربط الكهربائي تبادل الطاقة والاستفادة من اختلاف أوقات ذروة الاستهلاك بين البلدين، ويُعد خطوة نحو سوق عربية مشتركة للكهرباء.', 'The interconnection lets the two grids exchange power and benefit from different peak-demand times — a step towards a common Arab electricity market.'],
      ['tourism', 'sharm', 'السياحة', 'Tourism', 'يقضي الزوار السعوديون عطلاتهم في القاهرة والساحل الشمالي وشرم الشيخ، ويزور المصريون المملكة للحج والعمرة والعمل والسياحة.', 'Saudi visitors holiday in Cairo, the North Coast and Sharm El Sheikh, while Egyptians visit the Kingdom for Hajj, Umrah, work and tourism.'],
    ] as const
  ).map(([slug, image, tar, ten, sar, sen], i): ContentSeed => ({
    collection: 'relations',
    slug: `area-${slug}`,
    sortOrder: 40 + i,
    category: 'area',
    image,
    titleAr: tar,
    titleEn: ten,
    summaryAr: sar,
    summaryEn: sen,
    sources: slug === 'economy' ? [S.remit, S.invest] : slug === 'energy' ? [S.power] : [S.wiki],
  })),
];
