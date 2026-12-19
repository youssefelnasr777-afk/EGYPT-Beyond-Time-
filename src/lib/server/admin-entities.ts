import 'server-only';
import { z } from 'zod';
import { schema } from '@/db';
import { TAGS } from '@/lib/data';
import { CITIES } from '@/content/places';
import { governorates } from '@/content/governorates';

export type FieldType = 'text' | 'textarea' | 'longtext' | 'number' | 'select' | 'checkbox' | 'json' | 'date' | 'image' | 'sources' | 'list' | 'options' | 'url';
export type Field = { name: string; label: string; type: FieldType; options?: { value: string; label: string }[]; required?: boolean; dir?: 'rtl' | 'ltr'; help?: string; half?: boolean };
export type EntityKey = 'content' | 'places' | 'prices' | 'quiz';

export const COLLECTIONS = [
  { value: 'civilization', label: 'الحضارة — Civilization' },
  { value: 'timeline', label: 'الخط الزمني — Timeline' },
  { value: 'culture', label: 'الثقافة — Culture' },
  { value: 'governorate', label: 'المحافظات — Governorates' },
  { value: 'modern', label: 'مصر الحديثة — Modern Egypt' },
  { value: 'relations', label: 'مصر والسعودية — Egypt & Saudi' },
  { value: 'guide', label: 'دليل السائح — Guide' },
  { value: 'gallery', label: 'المعرض — Gallery' },
];
const opt = (xs: string[]) => xs.map((x) => ({ value: x, label: x }));
const AUDIENCES = [
  { value: 'foreign', label: 'أجنبي — Foreigner' }, { value: 'foreign_student', label: 'طالب أجنبي — Foreign student' }, { value: 'egyptian', label: 'مصري — Egyptian' },
  { value: 'egyptian_student', label: 'طالب مصري — Egyptian student' }, { value: 'arab', label: 'عربي — Arab' }, { value: 'resident', label: 'أجنبي مقيم — Resident' },
];

const bi = (base: string, ar: string, en: string, type: FieldType = 'text', required = false): Field[] => [
  { name: `${base}Ar`, label: `${ar} (عربي)`, type, dir: 'rtl', required, half: type === 'text' },
  { name: `${base}En`, label: `${en} (English)`, type, dir: 'ltr', required, half: type === 'text' },
];

export const ENTITIES: Record<EntityKey, { title: string; table: typeof schema.contentItems | typeof schema.places | typeof schema.ticketPrices | typeof schema.quizQuestions; tag: string; fields: Field[]; listCols: string[] }> = {
  content: {
    title: 'المحتوى — Content',
    table: schema.contentItems,
    tag: TAGS.content,
    listCols: ['collection', 'slug', 'titleAr', 'titleEn', 'published'],
    fields: [
      { name: 'collection', label: 'القسم — Section', type: 'select', options: COLLECTIONS, required: true, half: true },
      { name: 'slug', label: 'المعرّف (slug) — لاتيني بدون مسافات', type: 'text', required: true, dir: 'ltr', half: true },
      ...bi('title', 'العنوان', 'Title', 'text', true),
      ...bi('subtitle', 'عنوان فرعي / تاريخ', 'Subtitle / date'),
      ...bi('summary', 'الملخص', 'Summary', 'textarea'),
      ...bi('body', 'النص الكامل (## عنوان، - نقطة، **عريض**)', 'Full text (## heading, - bullet, **bold**)', 'longtext'),
      { name: 'image', label: 'الصورة — مفتاح من مكتبة الصور أو رابط https', type: 'image', dir: 'ltr', half: true },
      { name: 'category', label: 'التصنيف — Category', type: 'text', dir: 'ltr', half: true },
      { name: 'sortOrder', label: 'الترتيب — Order', type: 'number', half: true },
      { name: 'published', label: 'منشور — Published', type: 'checkbox', half: true },
      { name: 'sources', label: 'المصادر — سطر لكل مصدر: العنوان | الرابط', type: 'sources', dir: 'ltr' },
      { name: 'data', label: 'بيانات إضافية (JSON) — Extra data', type: 'json', dir: 'ltr', help: 'مثل الأحداث في الخط الزمني أو المعالم في المحافظات. يجب أن يكون JSON صالحًا.' },
    ],
  },
  places: {
    title: 'الأماكن السياحية — Places',
    table: schema.places,
    tag: TAGS.places,
    listCols: ['slug', 'nameAr', 'nameEn', 'city', 'published'],
    fields: [
      { name: 'slug', label: 'المعرّف (slug)', type: 'text', required: true, dir: 'ltr', half: true },
      { name: 'category', label: 'النوع — Category', type: 'select', options: opt(['ancient', 'museum', 'islamic', 'coptic', 'beach', 'nature', 'modern']), required: true, half: true },
      ...bi('name', 'الاسم', 'Name', 'text', true),
      { name: 'city', label: 'المدينة (للمخطط) — City', type: 'select', options: Object.entries(CITIES).map(([k, c]) => ({ value: k, label: `${c.ar} — ${c.en}` })), required: true, half: true },
      { name: 'governorate', label: 'المحافظة — Governorate', type: 'select', options: governorates.map((g) => ({ value: g.slug, label: `${g.titleAr} — ${g.titleEn}` })), required: true, half: true },
      ...bi('summary', 'ملخص قصير', 'Short summary', 'textarea', true),
      ...bi('description', 'الوصف', 'Description', 'textarea'),
      ...bi('hours', 'مواعيد الزيارة', 'Opening hours'),
      ...bi('tips', 'نصائح', 'Tips', 'textarea'),
      { name: 'image', label: 'الصورة — Image key or https URL', type: 'image', dir: 'ltr', half: true },
      { name: 'ticketUrl', label: 'رابط الحجز الرسمي — Official booking URL', type: 'url', dir: 'ltr', half: true },
      { name: 'lat', label: 'خط العرض — Latitude', type: 'number', required: true, half: true },
      { name: 'lng', label: 'خط الطول — Longitude', type: 'number', required: true, half: true },
      { name: 'visitHours', label: 'مدة الزيارة بالساعات — Visit hours', type: 'number', required: true, half: true },
      { name: 'sortOrder', label: 'الترتيب — Order', type: 'number', half: true },
      { name: 'interests', label: 'الاهتمامات (مفصولة بفواصل) — history, museums, beach…', type: 'list', dir: 'ltr' },
      { name: 'featured', label: 'مميز في الرئيسية — Featured', type: 'checkbox', half: true },
      { name: 'published', label: 'منشور — Published', type: 'checkbox', half: true },
    ],
  },
  prices: {
    title: 'أسعار التذاكر — Ticket prices',
    table: schema.ticketPrices,
    tag: TAGS.prices,
    listCols: ['placeSlug', 'audience', 'amount', 'currency', 'status', 'verifiedAt'],
    fields: [
      { name: 'placeSlug', label: 'المكان — Place (slug)', type: 'text', required: true, dir: 'ltr', half: true, help: 'يجب أن يطابق معرّف مكان موجود' },
      { name: 'audience', label: 'الفئة — Audience', type: 'select', options: AUDIENCES, required: true, half: true },
      { name: 'amount', label: 'السعر — Amount', type: 'number', required: true, half: true },
      { name: 'currency', label: 'العملة — Currency', type: 'select', options: opt(['EGP', 'USD']), required: true, half: true },
      { name: 'status', label: 'الحالة — Status', type: 'select', options: [{ value: 'official', label: 'رسمي (من مصدر رسمي) — Official' }, { value: 'reported', label: 'منشور إعلاميًا — Press-reported' }, { value: 'estimate', label: 'تقديري — Estimate' }], required: true, half: true },
      { name: 'verifiedAt', label: 'تاريخ آخر مراجعة — Last checked', type: 'date', required: true, half: true },
      { name: 'sourceName', label: 'اسم المصدر — Source name', type: 'text', required: true, half: true },
      { name: 'sourceUrl', label: 'رابط المصدر — Source URL', type: 'url', required: true, dir: 'ltr', half: true },
      ...bi('label', 'وصف التذكرة (اختياري)', 'Ticket label (optional)'),
      ...bi('notes', 'ملاحظات', 'Notes', 'textarea'),
    ],
  },
  quiz: {
    title: 'أسئلة المسابقة — Quiz',
    table: schema.quizQuestions,
    tag: TAGS.quiz,
    listCols: ['level', 'type', 'questionAr', 'published'],
    fields: [
      { name: 'level', label: 'المستوى — Level', type: 'select', options: [{ value: 'easy', label: 'سهل — Easy' }, { value: 'medium', label: 'متوسط — Medium' }, { value: 'hard', label: 'صعب — Hard' }], required: true, half: true },
      { name: 'type', label: 'النوع — Type', type: 'select', options: [{ value: 'mcq', label: 'اختيار من متعدد — MCQ' }, { value: 'tf', label: 'صح أو خطأ — True/False' }], required: true, half: true },
      ...bi('question', 'السؤال', 'Question', 'textarea', true),
      { name: 'options', label: 'الخيارات — سطر لكل خيار: عربي | English (لصح/خطأ: صح | True ثم خطأ | False)', type: 'options' },
      { name: 'correctIndex', label: 'رقم الإجابة الصحيحة (1 = أول خيار) — Correct option #', type: 'number', required: true, half: true },
      { name: 'category', label: 'التصنيف — Category', type: 'text', dir: 'ltr', half: true },
      ...bi('explanation', 'الشرح', 'Explanation', 'textarea'),
      { name: 'published', label: 'منشور — Published', type: 'checkbox', half: true },
    ],
  },
};

const slug = z.string().trim().regex(/^[a-zA-Z0-9-]{1,80}$/, 'slug: letters, numbers and dashes only');
const httpsUrl = z.string().trim().refine((v) => v === '' || /^https:\/\/[^\s<>"]+$/.test(v), 'must be an https:// URL');
const image = z.string().trim().refine((v) => v === '' || /^[a-z0-9]{2,40}$/.test(v) || /^https:\/\/[^\s<>"]+$/.test(v), 'image: a library key or an https:// URL');

/** Parses the submitted form for an entity into a validated DB row. Throws a readable error. */
export function parseForm(entity: EntityKey, fd: FormData): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const f of ENTITIES[entity].fields) {
    const raw = fd.get(f.name);
    const v = typeof raw === 'string' ? raw : '';
    switch (f.type) {
      case 'checkbox': out[f.name] = raw === 'on'; break;
      case 'number': {
        if (v.trim() === '' && !f.required) { out[f.name] = 0; break; }
        const n = Number(v);
        if (!Number.isFinite(n)) throw new Error(`${f.label}: رقم غير صالح`);
        out[f.name] = n; break;
      }
      case 'json': {
        try { const j = JSON.parse(v || '{}'); if (typeof j !== 'object' || Array.isArray(j) || j === null) throw 0; out[f.name] = j; }
        catch { throw new Error(`${f.label}: JSON غير صالح`); }
        break;
      }
      case 'sources': {
        out[f.name] = v.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
          const i = l.lastIndexOf('|');
          const title = (i > 0 ? l.slice(0, i) : l).trim();
          const url = (i > 0 ? l.slice(i + 1) : '').trim();
          if (!/^https?:\/\/\S+$/.test(url)) throw new Error(`مصدر غير صالح: ${l}`);
          return { title, url };
        });
        break;
      }
      case 'list': out[f.name] = v.split(',').map((s) => s.trim()).filter(Boolean).slice(0, 20); break;
      case 'options': {
        const opts = v.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => { const [ar, en] = l.split('|').map((s) => s.trim()); return { ar: ar ?? '', en: en ?? ar ?? '' }; });
        if (opts.length < 2 || opts.length > 6) throw new Error('الخيارات: من 2 إلى 6 خيارات');
        out[f.name] = opts; break;
      }
      default: out[f.name] = v.trim();
    }
    if (f.required && (out[f.name] === '' || out[f.name] === undefined)) throw new Error(`${f.label}: حقل مطلوب`);
  }
  if ('slug' in out) slug.parse(out.slug);
  if ('image' in out) image.parse(out.image);
  if ('ticketUrl' in out) httpsUrl.parse(out.ticketUrl);
  if ('sourceUrl' in out) httpsUrl.parse(out.sourceUrl);
  if (entity === 'prices') {
    out.amount = String(out.amount);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(out.verifiedAt))) throw new Error('التاريخ غير صالح');
  }
  if (entity === 'quiz') {
    const n = Number(out.correctIndex);
    const len = (out.options as unknown[]).length;
    if (!Number.isInteger(n) || n < 1 || n > len) throw new Error('رقم الإجابة الصحيحة خارج نطاق الخيارات');
    out.correctIndex = n - 1;
  }
  if (entity === 'places') {
    if (Number(out.lat) < 21 || Number(out.lat) > 32.5 || Number(out.lng) < 24 || Number(out.lng) > 37.5) throw new Error('الإحداثيات خارج حدود مصر');
  }
  return out;
}

/** Converts a DB row into string values for the form. */
export function toFormValues(entity: EntityKey, row: Record<string, unknown> | null): Record<string, string | boolean> {
  const vals: Record<string, string | boolean> = {};
  for (const f of ENTITIES[entity].fields) {
    const v = row?.[f.name];
    if (f.type === 'checkbox') vals[f.name] = row ? Boolean(v) : true;
    else if (f.type === 'json') vals[f.name] = JSON.stringify(v ?? {}, null, 2);
    else if (f.type === 'sources') vals[f.name] = ((v as { title: string; url: string }[]) ?? []).map((s) => `${s.title} | ${s.url}`).join('\n');
    else if (f.type === 'list') vals[f.name] = ((v as string[]) ?? []).join(', ');
    else if (f.type === 'options') vals[f.name] = ((v as { ar: string; en: string }[]) ?? []).map((o) => `${o.ar} | ${o.en}`).join('\n');
    else if (f.name === 'correctIndex') vals[f.name] = row ? String(Number(v) + 1) : '1';
    else vals[f.name] = v === null || v === undefined ? '' : String(v);
  }
  if (!row && entity === 'prices') { vals.currency = 'EGP'; vals.status = 'official'; vals.verifiedAt = new Date().toISOString().slice(0, 10); }
  return vals;
}
