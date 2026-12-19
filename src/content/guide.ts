import type { ContentSeed } from './types';

const gs = (sortOrder: number, slug: string, icon: string, titleAr: string, titleEn: string, bodyAr: string, bodyEn: string, sources: { title: string; url: string }[] = []): ContentSeed => ({
  collection: 'guide', sortOrder, slug, titleAr, titleEn, bodyAr, bodyEn, category: icon, sources,
});

/** Tourist guide sections (collection: "guide") */
export const guide: ContentSeed[] = [
  gs(1, 'getting-around', 'route', 'التنقل داخل مصر', 'Getting around',
    `- **الطيران الداخلي:** رحلات منتظمة بين القاهرة والأقصر وأسوان والغردقة وشرم الشيخ توفر الوقت في الرحلات القصيرة.
- **القطارات:** خط القاهرة – الإسكندرية (نحو ساعتين ونصف)، وخط القاهرة – الأقصر – أسوان ومنه قطار النوم الليلي.
- **رحلات النيل:** بين الأقصر وأسوان في 3–4 ليالٍ، مع التوقف في إدفو وكوم أمبو.
- **داخل المدن:** تطبيقات طلب السيارات متاحة في المدن الكبرى، ومترو القاهرة رخيص وسريع، والمونوريل الجديد يربط القاهرة بالعاصمة الإدارية.`,
    `- **Domestic flights:** regular flights between Cairo, Luxor, Aswan, Hurghada and Sharm El Sheikh save time on short trips.
- **Trains:** Cairo – Alexandria (about 2.5 hours) and Cairo – Luxor – Aswan, including the overnight sleeper train.
- **Nile cruises:** Luxor to Aswan in 3–4 nights, stopping at Edfu and Kom Ombo.
- **In cities:** ride-hailing apps work in major cities; the Cairo Metro is cheap and fast, and the new monorail links Cairo with the New Capital.`,
    [{ title: 'Egyptian National Railways', url: 'https://enr.gov.eg/' }]),
  gs(2, 'money', 'wallet', 'العملة والدفع', 'Currency & payments',
    `- العملة هي **الجنيه المصري (EGP)**.
- تقبل معظم المواقع الأثرية والمتاحف الدفع **بالبطاقات البنكية**، وبعضها لا يقبل النقد، فاحمل بطاقة صالحة للدفع.
- احتفظ بعملات وأوراق صغيرة للبقشيش والمشتريات البسيطة.
- يمكنك شراء تذاكر كثير من المواقع مسبقًا عبر منصة **egymonuments.com** الرسمية.`,
    `- The currency is the **Egyptian pound (EGP)**.
- Most archaeological sites and museums accept **bank cards**, and some no longer accept cash — carry a card that works for payments.
- Keep small notes for tips and small purchases.
- You can buy tickets for many sites in advance on the official **egymonuments.com** platform.`,
    [{ title: 'EgyMonuments — official ticket platform', url: 'https://egymonuments.com/' }]),
  gs(3, 'best-time', 'sun', 'أفضل أوقات الزيارة', 'Best time to visit',
    `- **من أكتوبر إلى أبريل:** الطقس معتدل ومثالي لزيارة القاهرة والأقصر وأسوان.
- **الصيف (يونيو – أغسطس):** شديد الحرارة في الصعيد، لكنه موسم ممتاز للشواطئ في الساحل الشمالي والبحر الأحمر.
- **البحر الأحمر وسيناء:** مناسبان للغوص طوال العام.
- **22 فبراير و22 أكتوبر:** تعامد الشمس في أبو سمبل.`,
    `- **October to April:** mild weather, ideal for Cairo, Luxor and Aswan.
- **Summer (June–August):** very hot in Upper Egypt, but great beach season on the North Coast and Red Sea.
- **Red Sea & Sinai:** good for diving all year.
- **22 February & 22 October:** the sun alignment at Abu Simbel.`),
  gs(4, 'etiquette', 'heart', 'العادات وآداب الزيارة', 'Customs & etiquette',
    `- ارتدِ ملابس محتشمة عند زيارة المساجد والكنائس والمناطق الشعبية، وتغطي النساء الشعر داخل المساجد.
- اخلع الحذاء قبل دخول المسجد.
- استأذن قبل تصوير الأشخاص.
- في رمضان، تجنب الأكل والشرب علنًا خلال النهار احترامًا للصائمين.
- البقشيش عادة شائعة مقابل الخدمات.`,
    `- Dress modestly when visiting mosques, churches and traditional neighbourhoods; women cover their hair inside mosques.
- Remove your shoes before entering a mosque.
- Ask before photographing people.
- During Ramadan, avoid eating and drinking in public during daylight out of respect.
- Tipping (“baksheesh”) for services is customary.`),
  gs(5, 'entry', 'passport', 'التأشيرة والدخول', 'Visas & entry',
    `تختلف شروط الدخول حسب الجنسية. يتيح الموقع الرسمي للتأشيرة الإلكترونية التقديم مسبقًا لكثير من الجنسيات. **راجع دائمًا الموقع الرسمي أو أقرب سفارة مصرية** قبل السفر، لأن القواعد قد تتغير.`,
    `Entry requirements depend on nationality. The official e-Visa portal lets many nationalities apply in advance. **Always check the official portal or your nearest Egyptian embassy** before travelling, as rules can change.`,
    [{ title: 'Egypt e-Visa portal (official)', url: 'https://visa2egypt.gov.eg/' }]),
  gs(6, 'health-safety', 'shield', 'الصحة والسلامة', 'Health & safety',
    `- اشرب المياه المعبأة، واحمل الماء دائمًا في المواقع المفتوحة.
- استخدم واقي الشمس وقبعة ونظارة شمسية.
- تعامل مع شركات السياحة والسفاري المرخصة فقط.
- **أرقام الطوارئ:** الشرطة 122 — الإسعاف 123 — شرطة السياحة 126 — المطافئ 180.`,
    `- Drink bottled water and always carry water at open-air sites.
- Use sunscreen, a hat and sunglasses.
- Book only with licensed tour and safari operators.
- **Emergency numbers:** Police 122 — Ambulance 123 — Tourist Police 126 — Fire 180.`),
  gs(7, 'phrases', 'chat', 'كلمات مصرية مفيدة', 'Useful Egyptian phrases',
    `- **أهلًا وسهلًا** — مرحبًا بك
- **شكرًا** — شكرًا لك
- **بكام؟** — كم السعر؟
- **لو سمحت** — من فضلك
- **فين...؟** — أين...؟
- **مع السلامة** — إلى اللقاء`,
    `- **Ahlan wa sahlan** — Welcome
- **Shukran** — Thank you
- **Bikam?** — How much?
- **Law samaht** — Excuse me / please
- **Fein...?** — Where is...?
- **Ma’a as-salama** — Goodbye`),
];

/**
 * Travel cost assumptions (USD) used by the planner and cost calculator.
 * These are estimates for planning only — editable from the Admin dashboard.
 */
export const travelCosts = {
  currency: 'USD',
  updatedAt: '2026-12-18',
  noteAr: 'تقديرات تقريبية للتخطيط فقط، وتختلف الأسعار الفعلية حسب الموسم ومستوى الخدمة.',
  noteEn: 'Rough planning estimates only; actual prices vary with season and service level.',
  tiers: {
    budget: { hotel: 35, food: 15, local: 8 },
    mid: { hotel: 90, food: 35, local: 20 },
    luxury: { hotel: 260, food: 90, local: 55 },
  },
  // Average one-way intercity transfer cost per person (USD) by tier
  transfer: { budget: 20, mid: 70, luxury: 140 },
  activities: [
    { key: 'felucca', ar: 'رحلة فلوكة في النيل', en: 'Nile felucca ride', price: 15 },
    { key: 'balloon', ar: 'رحلة بالون فوق الأقصر', en: 'Luxor hot-air balloon', price: 110 },
    { key: 'snorkel', ar: 'رحلة سنوركل بحرية', en: 'Snorkelling boat trip', price: 40 },
    { key: 'dive', ar: 'غوصتان مع مرشد', en: 'Two guided dives', price: 90 },
    { key: 'desert', ar: 'سفاري صحراوية', en: 'Desert safari', price: 70 },
    { key: 'sound-light', ar: 'عرض الصوت والضوء', en: 'Sound & light show', price: 25 },
    { key: 'guide', ar: 'مرشد سياحي ليوم كامل', en: 'Full-day private guide', price: 60 },
  ],
};

export const exchangeRates = {
  updatedAt: '2026-12-10',
  sourceName: 'Central Bank of Egypt (as reported)',
  sourceUrl: 'https://www.cbe.org.eg/en/economic-research/statistics/cbe-exchange-rates',
  // How many EGP per 1 unit
  EGP: 1,
  USD: 54.3,
  SAR: 14.48,
};
