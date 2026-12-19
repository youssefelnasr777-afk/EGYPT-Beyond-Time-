import type { ContentSeed } from './types';

const BM = { title: 'British Museum — Ancient Egypt', url: 'https://www.britishmuseum.org/collection/death-and-memory/ancient-egypt' };
const MET = { title: 'The Met — Heilbrunn Timeline of Art History: Egypt', url: 'https://www.metmuseum.org/toah/hd/egkg/hd_egkg.htm' };
const UNESCO_MEMPHIS = { title: 'UNESCO — Memphis and its Necropolis (Pyramid Fields)', url: 'https://whc.unesco.org/en/list/86/' };
const UNESCO_THEBES = { title: 'UNESCO — Ancient Thebes with its Necropolis', url: 'https://whc.unesco.org/en/list/87/' };
const UNESCO_NUBIA = { title: 'UNESCO — Nubian Monuments from Abu Simbel to Philae', url: 'https://whc.unesco.org/en/list/88/' };
const MOTA = { title: 'Ministry of Tourism and Antiquities (Egypt)', url: 'https://mota.gov.eg/' };

/** Ancient civilization topics (collection: "civilization") */
export const civilization: ContentSeed[] = [
  {
    collection: 'civilization',
    slug: 'history',
    sortOrder: 1,
    image: 'narmer',
    titleAr: 'تاريخ مصر القديمة',
    titleEn: 'Ancient Egyptian History',
    subtitleAr: 'ثلاثة آلاف عام من الحكم المتصل على ضفاف النيل',
    subtitleEn: 'Three thousand years of continuous rule along the Nile',
    summaryAr: 'من توحيد القطرين نحو 3100 ق.م حتى نهاية حكم البطالمة عام 30 ق.م، بنى المصريون واحدة من أطول الحضارات عمرًا في التاريخ.',
    summaryEn: 'From the unification of the Two Lands around 3100 BC to the end of Ptolemaic rule in 30 BC, Egyptians built one of history’s longest-lived civilizations.',
    bodyAr: `سمّى المصريون القدماء بلادهم «كِمِت» أي الأرض السوداء، نسبةً إلى طمي النيل الخصب الذي صنع الحياة وسط الصحراء. ومن هذا الشريط الأخضر الضيق نشأت دولة مركزية قوية، وكتابة، وعمارة حجرية، وعلوم في الفلك والطب والهندسة.

## توحيد القطرين
نحو عام 3100 ق.م توحّد الوجه القبلي (الصعيد) والوجه البحري (الدلتا) تحت حكم ملك واحد، تنسب إليه التقاليد اسم «مينا»، وتسجّل لوحة نارمر هذا الحدث رمزيًا. وصارت «منف» قرب الجيزة الحالية أولى العواصم الكبرى.

## العصور الكبرى
- **الدولة القديمة** (نحو 2686–2181 ق.م): عصر بناة الأهرامات وقوة الإدارة المركزية.
- **الدولة الوسطى** (نحو 2055–1650 ق.م): ازدهار الأدب ومشروعات الري في الفيوم.
- **الدولة الحديثة** (نحو 1550–1069 ق.م): عصر الإمبراطورية ومعابد طيبة (الأقصر) ووادي الملوك.
- **العصر المتأخر والبطلمي** (664–30 ق.م): آخر الأسرات المصرية، ثم حكم البطالمة من الإسكندرية.

## لماذا استمرت طويلًا؟
النيل المنتظم، والحدود الطبيعية من الصحاري والبحار، ونظام ديني وإداري يرى في الملك ضامنًا لـ«ماعت» — أي النظام والعدل والتوازن الكوني.`,
    bodyEn: `Ancient Egyptians called their land “Kemet”, the Black Land, after the fertile Nile silt that brought life to the desert. From that narrow green ribbon rose a strong central state, writing, monumental stone architecture, and sciences of astronomy, medicine and engineering.

## Unifying the Two Lands
Around 3100 BC, Upper Egypt (the south) and Lower Egypt (the Delta) were united under a single king — remembered in tradition as “Menes” and symbolically recorded on the Narmer Palette. Memphis, near today’s Giza, became the first great capital.

## The great eras
- **Old Kingdom** (c. 2686–2181 BC): the age of the pyramid builders and a powerful central administration.
- **Middle Kingdom** (c. 2055–1650 BC): a golden age of literature and irrigation works in the Fayoum.
- **New Kingdom** (c. 1550–1069 BC): the imperial age of Thebes (Luxor) and the Valley of the Kings.
- **Late & Ptolemaic periods** (664–30 BC): the last native dynasties, then Ptolemaic rule from Alexandria.

## Why did it last so long?
A regular Nile flood, natural borders of deserts and seas, and a religious and administrative system in which the king upheld “Ma’at” — order, justice and cosmic balance.`,
    data: {
      facts: [
        { ar: 'نحو 3000 عام من الحكم الملكي المتصل', en: 'About 3,000 years of continuous kingship' },
        { ar: 'أكثر من 30 أسرة حاكمة', en: 'More than 30 ruling dynasties' },
        { ar: 'نحو 3100 ق.م: توحيد القطرين', en: 'c. 3100 BC: unification of Egypt' },
      ],
    },
    sources: [MET, BM],
  },
  {
    collection: 'civilization',
    slug: 'pharaohs',
    sortOrder: 2,
    image: 'ramesses2',
    titleAr: 'الفراعنة وأشهر الملوك والملكات',
    titleEn: 'Pharaohs, Kings & Queens',
    subtitleAr: 'وجوه صنعت مجد مصر القديمة',
    subtitleEn: 'The faces behind ancient Egypt’s glory',
    summaryAr: 'من نارمر موحِّد القطرين إلى كليوباترا السابعة آخر ملوك البطالمة: تعرّف على أبرز من حكموا مصر وما تركوه.',
    summaryEn: 'From Narmer, who unified Egypt, to Cleopatra VII, the last Ptolemaic ruler: meet the most famous rulers and their legacy.',
    bodyAr: `كلمة «فرعون» أصلها المصري «بر-عا» أي «البيت العظيم»، وكانت تشير في البداية إلى القصر الملكي، ثم صارت لقبًا للملك نفسه منذ الدولة الحديثة. وكان الملك في العقيدة المصرية وسيطًا بين البشر والآلهة، ومسؤولًا عن حفظ النظام الكوني.`,
    bodyEn: `The word “pharaoh” comes from the Egyptian “per-aa”, meaning “Great House”. It first referred to the royal palace and, from the New Kingdom on, to the king himself. In Egyptian belief the king was the intermediary between people and the gods, responsible for keeping cosmic order.`,
    data: {
      rulers: [
        { image: 'narmer', ar: 'نارمر', en: 'Narmer', yearsAr: 'نحو 3100 ق.م', yearsEn: 'c. 3100 BC', roleAr: 'يُنسب إليه توحيد مصر، وتصوّره لوحته الشهيرة مرتديًا تاجي الشمال والجنوب.', roleEn: 'Credited with unifying Egypt; his famous palette shows him wearing the crowns of both South and North.' },
        { image: 'djoser', ar: 'زوسر', en: 'Djoser', yearsAr: 'نحو 2670 ق.م', yearsEn: 'c. 2670 BC', roleAr: 'شيّد له المهندس إمحوتب الهرم المدرج بسقارة، أقدم بناء حجري ضخم معروف.', roleEn: 'His architect Imhotep built the Step Pyramid at Saqqara, the oldest known monumental stone building.' },
        { image: 'khufu', ar: 'خوفو', en: 'Khufu', yearsAr: 'نحو 2589–2566 ق.م', yearsEn: 'c. 2589–2566 BC', roleAr: 'صاحب الهرم الأكبر بالجيزة. ومن المفارقات أن تمثاله الوحيد المؤكد عاجي صغير لا يتجاوز 7.5 سم.', roleEn: 'Builder of the Great Pyramid of Giza. Ironically, his only securely identified statue is a tiny ivory figure about 7.5 cm tall.' },
        { image: 'senusret3', ar: 'سنوسرت الثالث', en: 'Senusret III', yearsAr: 'نحو 1878–1839 ق.م', yearsEn: 'c. 1878–1839 BC', roleAr: 'من أقوى ملوك الدولة الوسطى، اشتهرت تماثيله بملامح واقعية تعبّر عن ثقل المسؤولية.', roleEn: 'One of the strongest Middle Kingdom kings, known for strikingly realistic, care-worn portraits.' },
        { image: 'hatshepsut', ar: 'حتشبسوت', en: 'Hatshepsut', yearsAr: 'نحو 1479–1458 ق.م', yearsEn: 'c. 1479–1458 BC', roleAr: 'ملكة حكمت بصفة فرعون، وعُرف عهدها بالرخاء والبعثة التجارية الشهيرة إلى بلاد بونت ومعبدها بالدير البحري.', roleEn: 'A queen who ruled as pharaoh; her reign is known for prosperity, the famous trading expedition to Punt and her temple at Deir el-Bahari.' },
        { image: 'thutmose3', ar: 'تحتمس الثالث', en: 'Thutmose III', yearsAr: 'نحو 1479–1425 ق.م', yearsEn: 'c. 1479–1425 BC', roleAr: 'قائد عسكري بارع قاد حملات عديدة وسّعت نفوذ مصر إلى أقصى مدى لها.', roleEn: 'A brilliant military leader whose many campaigns extended Egypt’s influence to its greatest reach.' },
        { image: 'akhenaten', ar: 'أخناتون', en: 'Akhenaten', yearsAr: 'نحو 1353–1336 ق.م', yearsEn: 'c. 1353–1336 BC', roleAr: 'دعا إلى عبادة قرص الشمس «آتون» وأسس عاصمة جديدة في تل العمارنة بالمنيا، مع زوجته نفرتيتي.', roleEn: 'Promoted the worship of the sun disc “Aten” and founded a new capital at Amarna (Minya) with his queen Nefertiti.' },
        { image: 'tutmask', ar: 'توت عنخ آمون', en: 'Tutankhamun', yearsAr: 'نحو 1332–1323 ق.م', yearsEn: 'c. 1332–1323 BC', roleAr: 'ملك شاب قصير العهد، خلّدته مقبرته التي عُثر عليها شبه كاملة عام 1922 بكنوزها الذهبية.', roleEn: 'A young king with a short reign, made immortal by his nearly intact tomb found in 1922 with its golden treasures.' },
        { image: 'ramesses2', ar: 'رمسيس الثاني', en: 'Ramesses II', yearsAr: 'نحو 1279–1213 ق.م', yearsEn: 'c. 1279–1213 BC', roleAr: 'حكم نحو 66 عامًا، وشيّد أبو سمبل والرامسيوم، ووقّع مع الحيثيين واحدة من أقدم معاهدات السلام المعروفة.', roleEn: 'Ruled about 66 years, built Abu Simbel and the Ramesseum, and signed one of the earliest known peace treaties, with the Hittites.' },
        { image: 'nefertari', ar: 'نفرتاري', en: 'Nefertari', yearsAr: 'القرن 13 ق.م', yearsEn: '13th century BC', roleAr: 'الزوجة الملكية العظمى لرمسيس الثاني، كرّس لها معبدًا في أبو سمبل، ومقبرتها بوادي الملكات من أجمل المقابر الملوّنة.', roleEn: 'Great Royal Wife of Ramesses II, who dedicated a temple to her at Abu Simbel; her tomb in the Valley of the Queens is among the most beautifully painted.' },
        { image: 'cleopatra', ar: 'كليوباترا السابعة', en: 'Cleopatra VII', yearsAr: '51–30 ق.م', yearsEn: '51–30 BC', roleAr: 'آخر حكام مصر من البطالمة، تحدثت عدة لغات منها المصرية، وانتهى بوفاتها عصر استقلال مصر القديمة.', roleEn: 'The last Ptolemaic ruler of Egypt; she spoke several languages including Egyptian, and her death ended ancient Egypt’s independence.' },
      ],
    },
    sources: [MET, BM],
  },
  {
    collection: 'civilization',
    slug: 'pyramids-sphinx',
    sortOrder: 3,
    image: 'greatpyramid',
    titleAr: 'الأهرامات وأبو الهول',
    titleEn: 'The Pyramids & the Sphinx',
    subtitleAr: 'آخر عجائب الدنيا السبع القديمة الباقية',
    subtitleEn: 'The last surviving wonder of the ancient world',
    summaryAr: 'من هرم زوسر المدرّج إلى الهرم الأكبر: رحلة تطور هندسي استغرقت نحو قرن واحد فقط.',
    summaryEn: 'From Djoser’s Step Pyramid to the Great Pyramid: an engineering leap achieved in roughly a single century.',
    bodyAr: `## من المصطبة إلى الهرم
بدأت المقابر الملكية بمبانٍ مستطيلة تسمى «المصاطب»، ثم وضع إمحوتب ست مصاطب فوق بعضها لتصبح هرم زوسر المدرّج بسقارة نحو 2670 ق.م. وجرّب الملك سنفرو بعد ذلك في ميدوم ودهشور حتى وصل إلى أول هرم كامل الأضلاع: الهرم الأحمر.

## الهرم الأكبر
بُني لخوفو نحو 2560 ق.م، وكان ارتفاعه الأصلي نحو 146.6 مترًا (نحو 138.5 مترًا اليوم)، وظل أعلى بناء صنعه الإنسان لنحو 3800 عام. ويضم ما يقدَّر بنحو 2.3 مليون كتلة حجرية، وأضلاعه موجهة نحو الجهات الأصلية بدقة مدهشة.

## من بنى الأهرامات؟
تؤكد الاكتشافات الأثرية لقرية العمال جنوب الهضبة أن البناة كانوا عمالًا مصريين منظمين في فرق، يتلقون الطعام والرعاية الطبية، ودُفن بعضهم في مقابر قرب الأهرامات تكريمًا لهم.

## أبو الهول
تمثال ضخم برأس إنسان وجسد أسد، نُحت مباشرة في صخر الهضبة، طوله نحو 73 مترًا وارتفاعه نحو 20 مترًا، ويُرجَّح أنه يعود إلى عهد الملك خفرع.`,
    bodyEn: `## From mastaba to pyramid
Royal tombs began as rectangular structures called mastabas. Imhotep stacked six of them to create Djoser’s Step Pyramid at Saqqara around 2670 BC. King Sneferu then experimented at Meidum and Dahshur until he achieved the first true smooth-sided pyramid: the Red Pyramid.

## The Great Pyramid
Built for Khufu around 2560 BC, it originally stood about 146.6 m tall (about 138.5 m today) and remained the tallest human-made structure for roughly 3,800 years. It contains an estimated 2.3 million stone blocks and is aligned to the cardinal directions with remarkable precision.

## Who built the pyramids?
Excavations of the workers’ village south of the plateau show the builders were organised Egyptian labour crews who received food and medical care — some were even buried in honoured tombs near the pyramids.

## The Sphinx
A colossal statue with a human head and a lion’s body carved directly from the plateau’s bedrock — about 73 m long and 20 m high — most likely from the reign of King Khafre.`,
    data: {
      facts: [
        { ar: '146.6 م الارتفاع الأصلي للهرم الأكبر', en: '146.6 m original height of the Great Pyramid' },
        { ar: '≈ 2.3 مليون كتلة حجرية', en: '≈ 2.3 million stone blocks' },
        { ar: '≈ 3800 عام كأعلى بناء في العالم', en: '≈ 3,800 years as the world’s tallest structure' },
      ],
      gallery: ['pyramids', 'sphinx', 'djoser', 'bentpyramid', 'redpyramid', 'meidum'],
    },
    sources: [UNESCO_MEMPHIS, MET],
  },
  {
    collection: 'civilization',
    slug: 'temples',
    sortOrder: 4,
    image: 'karnak',
    titleAr: 'المعابد والآثار المصرية',
    titleEn: 'Temples & Monuments',
    subtitleAr: 'بيوت الآلهة التي صمدت آلاف السنين',
    subtitleEn: 'Houses of the gods that stood for millennia',
    summaryAr: 'الكرنك والأقصر وأبو سمبل وإدفو وفيلة: معابد تحكي العقيدة والفن والسياسة في مصر القديمة.',
    summaryEn: 'Karnak, Luxor, Abu Simbel, Edfu and Philae: temples that tell of ancient Egyptian belief, art and power.',
    bodyAr: `كان المعبد المصري «بيتًا للإله» وليس مكانًا لصلاة العامة، ويسير تصميمه من الصرح الضخم إلى الأفنية المفتوحة ثم صالات الأعمدة وصولًا إلى قدس الأقداس المظلم، في رحلة رمزية من الضوء إلى السر.

## أشهر المعابد
- **الكرنك (الأقصر):** أكبر مجمع ديني في العالم القديم، بُني وتوسّع على مدى نحو ألفي عام، وتضم صالة الأعمدة الكبرى 134 عمودًا.
- **معبد الأقصر:** يرتبط بالكرنك بطريق الكباش، ويتألق ليلًا بالإضاءة.
- **أبو سمبل (أسوان):** نحته رمسيس الثاني في الجبل، وتتعامد الشمس على قدس أقداسه يومي 22 فبراير و22 أكتوبر. ونُقل بالكامل بين 1964 و1968 في حملة دولية لإنقاذه من مياه بحيرة ناصر.
- **إدفو:** معبد حورس، من أكمل المعابد المصرية حفظًا، ويعود إلى العصر البطلمي.
- **فيلة:** معبد إيزيس على جزيرة في النيل بأسوان، نُقل إلى جزيرة أجيليكا بين 1977 و1980.
- **كوم أمبو:** معبد مزدوج فريد مخصص للإلهين سوبك وحورس الأكبر.
- **الدير البحري:** معبد حتشبسوت بشرفاته المتدرجة أمام جبال طيبة الغربية.
- **أبيدوس:** معبد سيتي الأول الذي يضم «قائمة الملوك» الشهيرة.`,
    bodyEn: `An Egyptian temple was a “house of the god” rather than a place of public worship. Its design leads from a massive pylon through open courts and columned halls to the dark sanctuary — a symbolic journey from light into mystery.

## The great temples
- **Karnak (Luxor):** the largest religious complex of the ancient world, built and expanded over about 2,000 years; its Great Hypostyle Hall has 134 columns.
- **Luxor Temple:** linked to Karnak by the Avenue of Sphinxes and magical when lit at night.
- **Abu Simbel (Aswan):** carved into the mountain by Ramesses II; the sun reaches its sanctuary on 22 February and 22 October. It was relocated between 1964 and 1968 in an international campaign to save it from Lake Nasser.
- **Edfu:** the Temple of Horus, one of the best-preserved Egyptian temples, from the Ptolemaic era.
- **Philae:** the Temple of Isis on a Nile island at Aswan, moved to Agilkia Island between 1977 and 1980.
- **Kom Ombo:** a unique double temple dedicated to Sobek and Haroeris.
- **Deir el-Bahari:** Hatshepsut’s terraced temple beneath the cliffs of western Thebes.
- **Abydos:** the Temple of Seti I, home of the famous “King List”.`,
    data: { gallery: ['karnak', 'luxortemple', 'abusimbel', 'edfu', 'philae', 'komombo', 'hatshepsuttemple', 'abydos', 'dendera', 'medinethabu'] },
    sources: [UNESCO_THEBES, UNESCO_NUBIA, MOTA],
  },
  {
    collection: 'civilization',
    slug: 'hieroglyphs',
    sortOrder: 5,
    image: 'hieroglyphs',
    titleAr: 'الكتابة الهيروغليفية',
    titleEn: 'Hieroglyphic Writing',
    subtitleAr: 'الكلمات المقدسة المنقوشة على الحجر',
    subtitleEn: 'The sacred words carved in stone',
    summaryAr: 'نظام كتابة يجمع بين الصور والأصوات، ظل غامضًا قرونًا حتى فكّ شامبليون رموزه عام 1822.',
    summaryEn: 'A writing system combining pictures and sounds, a mystery for centuries until Champollion deciphered it in 1822.',
    bodyAr: `ظهرت الكتابة الهيروغليفية نحو 3200 ق.م، وكلمة «هيروغليفي» يونانية تعني «النقش المقدس». واستخدم المصريون إلى جانبها خطوطًا أسرع للكتابة اليومية: الهيراطيقية ثم الديموطيقية.

## كيف تعمل؟
تجمع الهيروغليفية ثلاثة أنواع من العلامات:
- **علامات صوتية** تمثل حرفًا أو أكثر.
- **علامات تصويرية** تمثل الكلمة نفسها.
- **مخصصات** تُكتب في آخر الكلمة لتوضيح معناها دون أن تُنطق.

ويمكن أن تُكتب من اليمين أو اليسار أو من أعلى لأسفل، وتُقرأ في اتجاه وجوه الكائنات المرسومة. أما أسماء الملوك فكانت توضع داخل إطار بيضاوي يسمى «الخرطوش».

## حجر رشيد
عُثر عليه عام 1799 قرب مدينة رشيد، ويحمل مرسومًا من عام 196 ق.م مكتوبًا بثلاثة خطوط: الهيروغليفية والديموطيقية واليونانية. وبالمقارنة بين النصوص تمكن العالم الفرنسي جان فرانسوا شامبليون عام 1822 من فك رموز الهيروغليفية، فانفتح باب علم المصريات الحديث.`,
    bodyEn: `Hieroglyphic writing appeared around 3200 BC; the Greek word means “sacred carving”. Alongside it, Egyptians used faster scripts for daily writing: hieratic and later demotic.

## How does it work?
Hieroglyphs combine three kinds of signs:
- **Phonetic signs** standing for one or more sounds.
- **Logograms** representing a whole word.
- **Determinatives** placed at the end of a word to clarify its meaning, without being pronounced.

Texts could run right-to-left, left-to-right or top-to-bottom, read towards the faces of the figures. Royal names were enclosed in an oval frame called a “cartouche”.

## The Rosetta Stone
Found in 1799 near the town of Rashid (Rosetta), it carries a decree from 196 BC in three scripts: hieroglyphic, demotic and Greek. By comparing them, French scholar Jean-François Champollion deciphered hieroglyphs in 1822, opening the door to modern Egyptology.`,
    data: { interactive: 'cartouche', gallery: ['rosetta', 'hieroglyphs', 'nefertari'] },
    sources: [BM, { title: 'British Museum — Everything you ever wanted to know about the Rosetta Stone', url: 'https://www.britishmuseum.org/blog/everything-you-ever-wanted-know-about-rosetta-stone' }],
  },
  {
    collection: 'civilization',
    slug: 'discoveries',
    sortOrder: 6,
    image: 'tuttomb',
    titleAr: 'أهم الاكتشافات الأثرية',
    titleEn: 'Major Archaeological Discoveries',
    subtitleAr: 'لحظات غيّرت فهمنا للتاريخ',
    subtitleEn: 'Moments that changed our understanding of history',
    summaryAr: 'من حجر رشيد ومقبرة توت عنخ آمون إلى اكتشافات سقارة ومقبرة تحتمس الثاني: مصر لا تزال تكشف أسرارها.',
    summaryEn: 'From the Rosetta Stone and Tutankhamun’s tomb to the finds at Saqqara and the tomb of Thutmose II: Egypt is still revealing its secrets.',
    bodyAr: `لا تزال أرض مصر تكشف أسرارها كل عام، بفضل البعثات المصرية والدولية التي تعمل تحت إشراف المجلس الأعلى للآثار.`,
    bodyEn: `Egypt’s soil keeps revealing new secrets every year, thanks to Egyptian and international missions working under the Supreme Council of Antiquities.`,
    data: {
      finds: [
        { year: '1799', image: 'rosetta', ar: 'حجر رشيد', en: 'The Rosetta Stone', textAr: 'اكتُشف قرب رشيد، وكان مفتاح فك رموز الهيروغليفية.', textEn: 'Found near Rashid; the key to deciphering hieroglyphs.' },
        { year: '1881', image: 'hatshepsuttemple', ar: 'خبيئة الدير البحري', en: 'The Deir el-Bahari royal cache', textAr: 'عُثر فيها على مومياوات عدد من أشهر ملوك مصر، أُخفيت قديمًا لحمايتها من اللصوص.', textEn: 'Mummies of several of Egypt’s greatest kings, hidden in antiquity to protect them from robbers.' },
        { year: '1912', image: 'nefertiti', ar: 'تمثال نفرتيتي النصفي', en: 'The bust of Nefertiti', textAr: 'اكتُشف في تل العمارنة بالمنيا، ويُعد من أشهر الأعمال الفنية في العالم.', textEn: 'Found at Amarna in Minya; one of the world’s most famous works of art.' },
        { year: '1922', image: 'tutmask', ar: 'مقبرة توت عنخ آمون', en: 'Tutankhamun’s tomb', textAr: 'اكتشفها هوارد كارتر في وادي الملوك في نوفمبر 1922، وتضم أكثر من 5000 قطعة.', textEn: 'Found by Howard Carter in the Valley of the Kings in November 1922, with more than 5,000 objects.' },
        { year: '1954', image: 'greatpyramid', ar: 'مركب خوفو', en: 'The Khufu ship', textAr: 'عُثر عليه مفككًا في حفرة بجوار الهرم الأكبر، وأعيد تجميعه، ويُعرض اليوم في المتحف المصري الكبير.', textEn: 'Found dismantled in a pit beside the Great Pyramid, reassembled, and now displayed at the Grand Egyptian Museum.' },
        { year: '2020', image: 'saqqara', ar: 'توابيت سقارة', en: 'The Saqqara coffins', textAr: 'أُعلن عن عشرات التوابيت الخشبية الملونة المغلقة منذ أكثر من 2500 عام.', textEn: 'Dozens of sealed, painted wooden coffins, untouched for more than 2,500 years, were announced.' },
        { year: '2021', image: 'memnon', ar: 'المدينة الذهبية المفقودة بالأقصر', en: 'Luxor’s “lost golden city”', textAr: 'مدينة سكنية وصناعية من عهد أمنحتب الثالث، وُصفت بأنها من أهم الاكتشافات منذ مقبرة توت عنخ آمون.', textEn: 'A residential and industrial city from the reign of Amenhotep III, described as one of the most important finds since Tutankhamun’s tomb.' },
        { year: '2025', image: 'valleykings', ar: 'مقبرة تحتمس الثاني', en: 'The tomb of Thutmose II', textAr: 'أعلنت بعثة مصرية بريطانية التعرف على مقبرة الملك تحتمس الثاني غرب الأقصر، وهي أول مقبرة ملكية تُكتشف منذ 1922.', textEn: 'An Egyptian-British mission identified the tomb of King Thutmose II in western Luxor — the first royal tomb found since 1922.' },
      ],
    },
    sources: [
      { title: 'Ministry of Tourism and Antiquities — news', url: 'https://mota.gov.eg/' },
      { title: 'Griffith Institute — Tutankhamun: Anatomy of an Excavation', url: 'http://www.griffith.ox.ac.uk/discoveringTut/' },
    ],
  },
];
