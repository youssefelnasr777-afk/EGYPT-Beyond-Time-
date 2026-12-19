/** Approximate, educational transliteration of Latin or Arabic names into uniliteral hieroglyphs. */
// Uniliteral (single-sound) hieroglyphs — an approximate, educational transliteration.
const LATIN: [RegExp, string][] = [
  [/^sh/, '𓈙'], [/^kh/, '𓐍'], [/^ch/, '𓍿'], [/^th/, '𓍿'],
  [/^a/, '𓄿'], [/^b/, '𓃀'], [/^c/, '𓎡'], [/^d/, '𓂧'], [/^e/, '𓇋'], [/^f/, '𓆑'], [/^g/, '𓎼'], [/^h/, '𓉔'], [/^i/, '𓇋'],
  [/^j/, '𓆓'], [/^k/, '𓎡'], [/^l/, '𓃭'], [/^m/, '𓅓'], [/^n/, '𓈖'], [/^o/, '𓍯'], [/^p/, '𓊪'], [/^q/, '𓈎'], [/^r/, '𓂋'],
  [/^s/, '𓋴'], [/^t/, '𓏏'], [/^u/, '𓅱'], [/^v/, '𓆑'], [/^w/, '𓅱'], [/^x/, '𓎡𓋴'], [/^y/, '𓇌'], [/^z/, '𓊃'],
];
const ARABIC: Record<string, string> = {
  'ا': '𓄿', 'أ': '𓄿', 'إ': '𓄿', 'آ': '𓄿', 'ء': '𓄿', 'ب': '𓃀', 'ت': '𓏏', 'ة': '𓏏', 'ث': '𓍿', 'ج': '𓎼', 'ح': '𓎛', 'خ': '𓐍', 'د': '𓂧', 'ذ': '𓆓',
  'ر': '𓂋', 'ز': '𓊃', 'س': '𓋴', 'ش': '𓈙', 'ص': '𓋴', 'ض': '𓂧', 'ط': '𓏏', 'ظ': '𓊃', 'ع': '𓂝', 'غ': '𓎼', 'ف': '𓆑', 'ق': '𓈎', 'ك': '𓎡',
  'ل': '𓃭', 'م': '𓅓', 'ن': '𓈖', 'ه': '𓉔', 'و': '𓅱', 'ؤ': '𓅱', 'ي': '𓇌', 'ى': '𓇌', 'ئ': '𓇌',
};

export function toGlyphs(name: string): string[] {
  const out: string[] = [];
  let s = name.toLowerCase().normalize('NFKD').replace(/[\u064B-\u0652\u0640]/g, '');
  while (s.length) {
    const ch = s[0];
    if (ARABIC[ch]) { out.push(ARABIC[ch]); s = s.slice(1); continue; }
    const hit = LATIN.find(([re]) => re.test(s));
    if (hit) { out.push(...Array.from(hit[1])); s = s.slice(hit[0].source.length - 1); continue; }
    s = s.slice(1);
  }
  return out.slice(0, 14);
}

