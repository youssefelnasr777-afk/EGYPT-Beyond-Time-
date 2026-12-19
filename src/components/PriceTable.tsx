import type { Dictionary, Locale } from '@/lib/i18n';
import type { ClientPrice } from '@/lib/data';
import { Icon } from './Icon';

export const AUDIENCE_ORDER = ['foreign', 'foreign_student', 'arab', 'resident', 'egyptian', 'egyptian_student'];

export function StatusBadge({ status, t }: { status: string; t: Dictionary }) {
  const cls = status === 'official' ? 'border-faience/50 bg-faience/15 text-[#7ee0d6]' : status === 'reported' ? 'border-ochre/60 bg-ochre/15 text-[#ffb48f]' : 'border-papyrus/30 bg-white/5 text-papyrus/70';
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11.5px] font-semibold ${cls}`}>
      <Icon name={status === 'official' ? 'check' : 'eye'} size={12} />
      {t.tickets.status[status as keyof typeof t.tickets.status] ?? status}
    </span>
  );
}

export function fmtDate(d: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(d + 'T00:00:00Z'));
}
export function fmtNum(n: number, locale: Locale) {
  return new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en-US', { maximumFractionDigits: 2 }).format(n);
}

/** Price rows for a single place. */
export function PlacePrices({ rows, t, locale }: { rows: ClientPrice[]; t: Dictionary; locale: Locale }) {
  const sorted = [...rows].sort((a, b) => AUDIENCE_ORDER.indexOf(a.audience) - AUDIENCE_ORDER.indexOf(b.audience));
  const meta = sorted[0];
  return (
    <div>
      <table className="w-full text-sm">
        <caption className="sr-only">{t.tickets.title}</caption>
        <thead><tr className="text-start text-papyrus/60"><th className="py-2 text-start font-medium">{locale === 'ar' ? 'الفئة' : 'Category'}</th><th className="py-2 text-end font-medium">{t.tickets.price}</th></tr></thead>
        <tbody>
          {sorted.map((r, i) => (
            <tr key={i} className="border-t border-gold/10">
              <td className="py-2.5">{(locale === 'ar' ? r.labelAr : r.labelEn) && r.status === 'reported' ? (locale === 'ar' ? r.labelAr : r.labelEn) : t.tickets.audience[r.audience as keyof typeof t.tickets.audience]}</td>
              <td className="py-2.5 text-end font-semibold text-gold-light" dir="ltr">{fmtNum(r.amount, locale)} {r.currency}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {meta && (
        <div className="mt-4 space-y-2 text-xs text-papyrus/65">
          <div className="flex flex-wrap items-center gap-2"><StatusBadge status={meta.status} t={t} /><span>{t.tickets.verified}: {fmtDate(meta.verifiedAt, locale)}</span></div>
          {(locale === 'ar' ? meta.notesAr : meta.notesEn) && <p>{locale === 'ar' ? meta.notesAr : meta.notesEn}</p>}
          <a href={meta.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-gold-light hover:underline"><Icon name="external" size={12} />{t.tickets.source}: {meta.sourceName}</a>
        </div>
      )}
    </div>
  );
}
