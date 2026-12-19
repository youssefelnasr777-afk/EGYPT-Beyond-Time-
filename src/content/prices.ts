import type { PriceSeed } from './types';

/**
 * Ticket prices.
 * - "official": read from the Ministry of Tourism & Antiquities ticket platform (egymonuments.com) on the date shown.
 * - "reported": published by reputable press, not yet confirmed on an official page.
 * Prices change: update them from the Admin dashboard.
 */
const V = '2026-12-18';
const OFF = 'EgyMonuments — Ministry of Tourism & Antiquities';
const U = (slug: string) => `https://egymonuments.com/details/${slug}`;

const pair = (placeSlug: string, src: string, foreign: number, foreignStudent: number, egyptian: number, egyptianStudent: number, extra: Partial<PriceSeed> = {}): PriceSeed[] => [
  { placeSlug, audience: 'foreign', amount: foreign, status: 'official', sourceName: OFF, sourceUrl: src, verifiedAt: V, ...extra },
  { placeSlug, audience: 'foreign_student', amount: foreignStudent, status: 'official', sourceName: OFF, sourceUrl: src, verifiedAt: V, ...extra },
  { placeSlug, audience: 'egyptian', amount: egyptian, status: 'official', sourceName: OFF, sourceUrl: src, verifiedAt: V, ...extra },
  { placeSlug, audience: 'egyptian_student', amount: egyptianStudent, status: 'official', sourceName: OFF, sourceUrl: src, verifiedAt: V, ...extra },
];

export const prices: PriceSeed[] = [
  ...pair('giza-pyramids', U('Pyramids'), 700, 350, 60, 30, { labelAr: 'دخول هضبة الأهرامات', labelEn: 'Giza Plateau entry', notesAr: 'دخول الأهرامات من الداخل بتذكرة إضافية.', notesEn: 'Entering the pyramids requires an additional ticket.' }),
  ...pair('egyptian-museum', U('EgyptianMuseum'), 550, 275, 30, 10),
  ...pair('saqqara', U('SaqqaraMonuments'), 600, 300, 30, 10),
  ...pair('islamic-cairo', U('SalahEldinCitadel'), 550, 275, 60, 30, { labelAr: 'قلعة صلاح الدين', labelEn: 'Saladin Citadel' }),
  ...pair('karnak', U('KarnakTemple'), 600, 300, 40, 20),
  ...pair('luxor-temple', U('LuxorTemple'), 500, 250, 40, 20),
  ...pair('valley-of-the-kings', U('ValleyOfKings'), 750, 375, 60, 30, { labelAr: 'التذكرة العامة', labelEn: 'General ticket', notesAr: 'مقابر توت عنخ آمون وسيتي الأول وغيرها بتذاكر منفصلة.', notesEn: 'Tutankhamun, Seti I and some other tombs need separate tickets.' }),
  ...pair('hatshepsut-temple', U('HatshepsutTemple'), 440, 220, 40, 20),
  ...pair('philae', U('PhilaeTemple'), 550, 275, 40, 20, { notesAr: 'لا يشمل أجرة القارب.', notesEn: 'Boat fare not included.' }),
  ...pair('kom-ombo', U('KomOmboTemple'), 450, 225, 40, 20),
  ...pair('edfu', U('TheTempleOfHorusAtEdfu'), 550, 275, 40, 20),
  ...pair('qaitbay', U('CitadelofQaitbay'), 200, 100, 60, 30),
  ...pair('abu-simbel', U('AbuSimbelTemple'), 822, 445.5, 30.5, 10.5, { labelAr: 'التذكرة العادية', labelEn: 'Standard ticket', notesAr: 'تذاكر يومي تعامد الشمس (22 فبراير و22 أكتوبر) بسعر أعلى.', notesEn: 'Sun-alignment days (22 Feb & 22 Oct) cost more.' }),
  // NMEC lists three tables (Egyptian / Arab / Other nationality)
  { placeSlug: 'nmec', audience: 'foreign', amount: 550, status: 'official', sourceName: OFF, sourceUrl: 'https://egymonuments.com/nmec', verifiedAt: V },
  { placeSlug: 'nmec', audience: 'foreign_student', amount: 300, status: 'official', sourceName: OFF, sourceUrl: 'https://egymonuments.com/nmec', verifiedAt: V },
  { placeSlug: 'nmec', audience: 'arab', amount: 550, status: 'official', sourceName: OFF, sourceUrl: 'https://egymonuments.com/nmec', verifiedAt: V },
  { placeSlug: 'nmec', audience: 'egyptian', amount: 90, status: 'official', sourceName: OFF, sourceUrl: 'https://egymonuments.com/nmec', verifiedAt: V },
  { placeSlug: 'nmec', audience: 'egyptian_student', amount: 45, status: 'official', sourceName: OFF, sourceUrl: 'https://egymonuments.com/nmec', verifiedAt: V },
  // GEM — new prices from 1 Nov 2026 as reported by the press; official site could not be verified automatically.
  ...(
    [
      ['foreign', 1830, 'الأجانب والعرب (بالغ)', 'Foreign & Arab adult'],
      ['foreign_student', 920, 'طالب أو طفل أجنبي', 'Foreign student or child'],
      ['resident', 920, 'أجنبي مقيم في مصر', 'Foreign resident in Egypt'],
      ['egyptian', 220, 'مصري (بالغ)', 'Egyptian adult'],
      ['egyptian_student', 110, 'مصري: طالب أو طفل أو كبير سن', 'Egyptian student, child or senior'],
    ] as const
  ).map(([audience, amount, labelAr, labelEn]): PriceSeed => ({
    placeSlug: 'gem', audience, amount, labelAr, labelEn, status: 'reported',
    sourceName: 'Ahram Online / press reports (effective 1 Nov 2026)', sourceUrl: 'https://english.ahram.org.eg/News/580158.aspx', verifiedAt: V,
    notesAr: 'أسعار الأجانب مرتبطة بالدولار وقد تتغير مع سعر الصرف. تأكد من الموقع الرسمي visit-gem.com قبل الزيارة.',
    notesEn: 'Foreign prices are pegged to the US dollar and may shift with the exchange rate. Confirm on visit-gem.com before visiting.',
  })),
];
