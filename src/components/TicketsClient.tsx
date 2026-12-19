'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { Dictionary, Locale } from '@/lib/i18n';
import type { ClientPrice, ExchangeRates } from '@/lib/data';
import { Icon } from './Icon';
import { StatusBadge, fmtDate, fmtNum } from './PriceTable';

const COLS = ['foreign', 'foreign_student', 'egyptian', 'egyptian_student'] as const;
type Cur = 'EGP' | 'USD' | 'SAR';

export function TicketsClient({ prices, names, rates, t, locale }: { prices: ClientPrice[]; names: Record<string, { ar: string; en: string }>; rates: ExchangeRates; t: Dictionary; locale: Locale }) {
  const [q, setQ] = useState('');
  const [cur, setCur] = useState<Cur>('EGP');
  const groups = useMemo(() => {
    const m = new Map<string, ClientPrice[]>();
    for (const p of prices) m.set(p.placeSlug, [...(m.get(p.placeSlug) ?? []), p]);
    const s = q.trim().toLowerCase();
    return [...m.entries()]
      .filter(([slug]) => !s || `${names[slug]?.ar ?? ''} ${names[slug]?.en ?? slug}`.toLowerCase().includes(s))
      .sort((a, b) => (names[a[0]]?.[locale] ?? a[0]).localeCompare(names[b[0]]?.[locale] ?? b[0], locale));
  }, [prices, q, names, locale]);

  const conv = (egp: number) => (cur === 'EGP' ? egp : cur === 'USD' ? egp / rates.USD : egp / rates.SAR);
  const show = (egp?: number) => (egp === undefined ? '—' : `${fmtNum(cur === 'EGP' ? egp : Math.round(conv(egp) * 10) / 10, locale)} ${cur}`);

  return (
    <section className="wrap py-10 md:py-14">
      <div className="card flex flex-col gap-3 p-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Icon name="search" size={18} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 opacity-60" />
          <label htmlFor="tq" className="sr-only">{t.tickets.filter}</label>
          <input id="tq" className="field ps-10" placeholder={t.tickets.filter} value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className="flex items-center gap-2" role="group" aria-label={t.tickets.convert}>
          <span className="text-sm text-papyrus/70">{t.tickets.convert}</span>
          {(['EGP', 'USD', 'SAR'] as const).map((c) => <button key={c} type="button" aria-pressed={cur === c} onClick={() => setCur(c)} className="chip !min-h-[40px]">{c}</button>)}
        </div>
      </div>
      <p className="mt-4 text-sm text-papyrus/65">{t.tickets.currencyNote}</p>
      {cur !== 'EGP' && <p className="mt-1 text-xs text-gold-light/80">{t.budget.rateNote}: 1 USD = {rates.USD} EGP · 1 SAR = {rates.SAR} EGP ({fmtDate(rates.updatedAt, locale)}) — {t.tickets.approx}</p>}

      {/* Desktop table */}
      <div className="card mt-6 hidden overflow-x-auto lg:block">
        <table className="w-full text-sm">
          <caption className="sr-only">{t.tickets.title}</caption>
          <thead>
            <tr className="border-b border-gold/20 text-papyrus/70">
              <th scope="col" className="p-4 text-start font-medium">{t.tickets.place}</th>
              {COLS.map((c) => <th key={c} scope="col" className="p-4 text-end font-medium">{t.tickets.audience[c]}</th>)}
              <th scope="col" className="p-4 text-start font-medium">{t.tickets.verified} / {t.tickets.source}</th>
            </tr>
          </thead>
          <tbody>
            {groups.map(([slug, rows]) => {
              const by = (a: string) => rows.find((r) => r.audience === a)?.amount;
              const m = rows[0];
              return (
                <tr key={slug} className="border-b border-gold/10 align-top hover:bg-white/[0.03]">
                  <th scope="row" className="p-4 text-start font-normal">
                    <Link href={`/${locale}/travel/places/${slug}`} className="font-display text-base hover:text-gold-light">{names[slug]?.[locale] ?? slug}</Link>
                    {(locale === 'ar' ? m.labelAr : m.labelEn) && m.status !== 'reported' && <span className="block text-xs text-papyrus/55">{locale === 'ar' ? m.labelAr : m.labelEn}</span>}
                    {rows.filter((r) => r.audience === 'arab' || r.audience === 'resident').map((r) => <span key={r.audience} className="block text-xs text-papyrus/60">{t.tickets.audience[r.audience as keyof typeof t.tickets.audience]}: {show(r.amount)}</span>)}
                  </th>
                  {COLS.map((c) => <td key={c} className="whitespace-nowrap p-4 text-end font-semibold text-gold-light" dir="ltr">{show(by(c))}</td>)}
                  <td className="p-4 text-xs text-papyrus/70">
                    <StatusBadge status={m.status} t={t} />
                    <p className="mt-1.5">{fmtDate(m.verifiedAt, locale)}</p>
                    <a href={m.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-gold-light hover:underline"><Icon name="external" size={11} />{m.sourceName.split(' — ')[0]}</a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:hidden">
        {groups.map(([slug, rows]) => {
          const m = rows[0];
          return (
            <article key={slug} className="card p-5">
              <Link href={`/${locale}/travel/places/${slug}`} className="font-display text-lg hover:text-gold-light">{names[slug]?.[locale] ?? slug}</Link>
              <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                {rows.map((r) => (
                  <div key={r.audience} className="contents">
                    <dt className="text-papyrus/65">{t.tickets.audience[r.audience as keyof typeof t.tickets.audience]}</dt>
                    <dd className="text-end font-semibold text-gold-light" dir="ltr">{show(r.amount)}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-papyrus/65">
                <StatusBadge status={m.status} t={t} /><span>{fmtDate(m.verifiedAt, locale)}</span>
              </div>
              <a href={m.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs text-gold-light hover:underline"><Icon name="external" size={11} />{m.sourceName.split(' — ')[0]}</a>
            </article>
          );
        })}
      </div>
      <p className="mt-6 rounded-xl border border-ochre/40 bg-ochre/10 p-4 text-sm text-papyrus/85">{t.tickets.disclaimer}</p>
    </section>
  );
}
