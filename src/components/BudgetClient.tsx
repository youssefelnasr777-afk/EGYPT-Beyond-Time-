'use client';
import { useEffect, useMemo, useState } from 'react';
import type { Dictionary, Locale } from '@/lib/i18n';
import type { ClientPlace, ClientPrice, ExchangeRates, TravelCosts } from '@/lib/data';
import { convertUsd, estimateCost, formatMoney, ticketPrice, type Audience, type Tier } from '@/lib/planner';
import { Icon } from './Icon';
import { fmtDate } from './PriceTable';

type Cur = 'USD' | 'EGP' | 'SAR';
const AUD: Audience[] = ['foreign', 'foreign_student', 'arab', 'egyptian', 'egyptian_student'];
const STORE = 'egypt-budget:v1';

export function BudgetClient({ places, prices, costs, rates, t, locale }: { places: ClientPlace[]; prices: ClientPrice[]; costs: TravelCosts; rates: ExchangeRates; t: Dictionary; locale: Locale }) {
  const [s, setS] = useState({ nights: 6, travelers: 2, tier: 'mid' as Tier, audience: 'foreign' as Audience, sites: ['giza-pyramids', 'gem', 'karnak', 'valley-of-the-kings'], activities: ['felucca'], transfers: 2, cur: (locale === 'ar' ? 'SAR' : 'USD') as Cur });
  useEffect(() => { try { const saved = JSON.parse(localStorage.getItem(STORE) || 'null'); if (saved && typeof saved === 'object') setS((p) => ({ ...p, ...saved })); } catch {} }, []);
  const set = (patch: Partial<typeof s>) => setS((prev: typeof s) => { const n = { ...prev, ...patch }; try { localStorage.setItem(STORE, JSON.stringify(n)); } catch {} return n; });
  const toggle = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const cost = useMemo(() => estimateCost(s, prices, costs, rates), [s, prices, costs, rates]);
  const money = (usd: number) => formatMoney(convertUsd(usd, s.cur, rates), s.cur, locale);
  const rows = [['tickets', cost.tickets], ['hotel', cost.hotel], ['food', cost.food], ['transport', cost.transport], ['activities', cost.activities]] as const;
  const label: Record<string, string> = { tickets: t.planner.tickets, hotel: t.planner.hotel, food: t.planner.food, transport: t.planner.transport, activities: t.budget.activities };
  const max = Math.max(...rows.map((r) => r[1]), 1);

  return (
    <section className="wrap grid gap-8 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_380px]">
      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        <div className="card grid gap-5 p-6 sm:grid-cols-2">
          <Num id="nights" label={t.budget.nights} value={s.nights} min={1} max={30} onChange={(v) => set({ nights: v })} />
          <Num id="travelers" label={t.budget.travelers} value={s.travelers} min={1} max={20} onChange={(v) => set({ travelers: v })} />
          <Num id="transfers" label={t.budget.transfers} value={s.transfers} min={0} max={10} onChange={(v) => set({ transfers: v })} />
          <div>
            <label htmlFor="b-aud" className="mb-2 block text-sm font-semibold">{t.budget.ticketCategory}</label>
            <select id="b-aud" className="field" value={s.audience} onChange={(e) => set({ audience: e.target.value as Audience })}>
              {AUD.map((a) => <option key={a} value={a} className="bg-navy-900">{t.tickets.audience[a]}</option>)}
            </select>
          </div>
          <fieldset className="sm:col-span-2">
            <legend className="mb-2 text-sm font-semibold">{t.budget.tier}</legend>
            <div className="grid grid-cols-3 gap-2">{(['budget', 'mid', 'luxury'] as const).map((k) => <button key={k} type="button" aria-pressed={s.tier === k} onClick={() => set({ tier: k })} className="chip justify-center">{t.planner.tiers[k]}</button>)}</div>
          </fieldset>
        </div>
        <fieldset className="card p-6">
          <legend className="sr-only">{t.budget.sites}</legend>
          <p className="mb-4 font-semibold">{t.budget.sites}</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {places.map((p) => {
              const on = s.sites.includes(p.slug);
              const price = ticketPrice(prices, p.slug, s.audience);
              return (
                <label key={p.slug} className={`flex min-h-[48px] cursor-pointer items-center justify-between gap-3 rounded-xl border px-3 py-2 text-sm transition-colors ${on ? 'border-gold bg-gold/10' : 'border-gold/20 hover:border-gold/50'}`}>
                  <span className="flex items-center gap-2"><input type="checkbox" checked={on} onChange={() => set({ sites: toggle(s.sites, p.slug) })} className="h-4 w-4 accent-[#c9a54c]" />{locale === 'ar' ? p.nameAr : p.nameEn}</span>
                  <span className="shrink-0 text-xs text-gold-light" dir="ltr">{price} EGP</span>
                </label>
              );
            })}
          </div>
        </fieldset>
        <fieldset className="card p-6">
          <legend className="sr-only">{t.budget.activities}</legend>
          <p className="mb-4 font-semibold">{t.budget.activities}</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {costs.activities.map((a) => {
              const on = s.activities.includes(a.key);
              return (
                <label key={a.key} className={`flex min-h-[48px] cursor-pointer items-center justify-between gap-3 rounded-xl border px-3 py-2 text-sm ${on ? 'border-gold bg-gold/10' : 'border-gold/20 hover:border-gold/50'}`}>
                  <span className="flex items-center gap-2"><input type="checkbox" checked={on} onChange={() => set({ activities: toggle(s.activities, a.key) })} className="h-4 w-4 accent-[#c9a54c]" />{locale === 'ar' ? a.ar : a.en}</span>
                  <span className="shrink-0 text-xs text-gold-light" dir="ltr">≈ ${a.price}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </form>

      <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start" aria-live="polite">
        <div className="card overflow-hidden">
          <div className="bg-gradient-to-br from-gold/25 to-transparent p-6">
            <div className="flex items-center justify-between gap-2">
              <p className="font-semibold text-gold-light">{t.budget.total}</p>
              <div className="flex gap-1" role="group" aria-label={t.budget.currency}>{(['USD', 'EGP', 'SAR'] as const).map((c) => <button key={c} type="button" aria-pressed={s.cur === c} onClick={() => set({ cur: c })} className="chip !min-h-[32px] !px-2.5 text-xs">{c}</button>)}</div>
            </div>
            <p className="mt-3 font-[Cinzel] text-4xl font-bold" dir="ltr">{money(cost.total)}</p>
            <p className="mt-1 text-sm text-papyrus/70">{money(cost.perPerson)} {t.budget.perPerson}</p>
          </div>
          <div className="space-y-3 p-6">
            <p className="text-sm font-semibold">{t.budget.breakdown}</p>
            {rows.map(([k, v]) => (
              <div key={k}>
                <div className="flex justify-between text-sm"><span className="text-papyrus/75">{label[k]}</span><span dir="ltr">{money(v)}</span></div>
                <div className="mt-1 h-1.5 rounded-full bg-white/5"><div className="h-1.5 rounded-full bg-gradient-to-r from-gold-dark to-gold-light" style={{ width: `${(v / max) * 100}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
        <p className="flex gap-2 text-xs text-papyrus/60"><Icon name="shield" size={16} className="shrink-0" />{t.budget.note}</p>
        <p className="text-xs text-papyrus/50">{t.budget.rateNote}: 1 USD ≈ {rates.USD} EGP · 1 SAR ≈ {rates.SAR} EGP ({fmtDate(rates.updatedAt, locale)})</p>
      </aside>
    </section>
  );
}

function Num({ id, label, value, min, max, onChange }: { id: string; label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">{label}</label>
      <div className="flex items-center gap-2">
        <button type="button" className="btn btn-ghost !h-[46px] !w-[46px] !p-0" onClick={() => onChange(Math.max(min, value - 1))} aria-label="−"><Icon name="minus" size={18} /></button>
        <input id={id} type="number" inputMode="numeric" className="field text-center" min={min} max={max} value={value} onChange={(e) => onChange(Math.max(min, Math.min(max, Math.round(+e.target.value || min))))} />
        <button type="button" className="btn btn-ghost !h-[46px] !w-[46px] !p-0" onClick={() => onChange(Math.min(max, value + 1))} aria-label="+"><Icon name="plus" size={18} /></button>
      </div>
    </div>
  );
}
