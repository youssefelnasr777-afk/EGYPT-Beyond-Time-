'use client';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import type { Dictionary, Locale } from '@/lib/i18n';
import type { ClientPlace, ClientPrice, ExchangeRates, TravelCosts } from '@/lib/data';
import { buildPlan, convertUsd, estimateCost, formatMoney, type Audience, type PlanDay, type Tier } from '@/lib/planner';
import { Img } from './ui';
import { Icon } from './Icon';

const INTERESTS = ['history', 'museums', 'architecture', 'beach', 'diving', 'nature', 'adventure', 'food', 'shopping', 'family', 'photography'] as const;
const AUD: Audience[] = ['foreign', 'foreign_student', 'arab', 'egyptian', 'egyptian_student'];
type Cur = 'USD' | 'EGP' | 'SAR';

export function PlannerClient({ places, prices, cities, costs, rates, t, locale }: { places: ClientPlace[]; prices: ClientPrice[]; cities: Record<string, { ar: string; en: string; minDays: number; maxDays: number; order: number }>; costs: TravelCosts; rates: ExchangeRates; t: Dictionary; locale: Locale }) {
  const [days, setDays] = useState(7);
  const [tier, setTier] = useState<Tier>('mid');
  const [travelers, setTravelers] = useState(2);
  const [audience, setAudience] = useState<Audience>('foreign');
  const [interests, setInterests] = useState<string[]>(['history', 'museums', 'photography']);
  const [picked, setPicked] = useState<string[]>([]);
  const [cur, setCur] = useState<Cur>(locale === 'ar' ? 'SAR' : 'USD');
  const [plan, setPlan] = useState<PlanDay[] | null>(null);

  useEffect(() => {
    const c = new URLSearchParams(location.search).get('city');
    if (c && cities[c]) setPicked([c]);
  }, [cities]);

  const bySlug = useMemo(() => Object.fromEntries(places.map((p) => [p.slug, p])), [places]);
  const toggle = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  function generate() {
    if (!interests.length) return;
    const p = buildPlan({ days, tier, interests, cities: picked, audience, travelers }, places, cities);
    setPlan(p);
    setTimeout(() => document.getElementById('plan-result')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  }

  const cost = useMemo(() => {
    if (!plan) return null;
    const sites = plan.flatMap((d) => d.items.flatMap((i) => (i.kind === 'visit' ? [i.slug] : [])));
    const transfers = plan.filter((d) => d.items.some((i) => i.kind === 'travel')).length;
    return estimateCost({ nights: Math.max(0, days - 1), travelers, tier, audience, sites, activities: [], transfers }, prices, costs, rates);
  }, [plan, days, travelers, tier, audience, prices, costs, rates]);

  const money = (usd: number) => formatMoney(convertUsd(usd, cur, rates), cur, locale);
  const pName = (s: string) => (locale === 'ar' ? bySlug[s]?.nameAr : bySlug[s]?.nameEn) ?? s;
  const cName = (c: string) => (locale === 'ar' ? cities[c]?.ar : cities[c]?.en) ?? c;
  const botPrompt = plan ? encodeURIComponent((locale === 'ar' ? 'عندي هذا البرنامج المقترح لرحلتي إلى مصر، ساعدني في تحسينه:\n' : 'Here is my suggested Egypt itinerary, help me refine it:\n') + plan.map((d) => `${t.planner.day} ${d.day} (${cName(d.city)}): ${d.items.map((i) => (i.kind === 'visit' ? pName(i.slug) : i.kind === 'travel' ? `${t.planner.travelTo} ${cName(i.city)}` : t.planner.freeTime)).join('، ')}`).join('\n')) : '';

  return (
    <section className="wrap py-10 md:py-14">
      <form className="card grid gap-8 p-6 md:p-8 lg:grid-cols-2" onSubmit={(e) => { e.preventDefault(); generate(); }}>
        <div className="space-y-6">
          <div>
            <label htmlFor="days" className="flex items-center justify-between font-semibold"><span>{t.planner.days}</span><span className="font-[Cinzel] text-2xl text-gold-light">{days}</span></label>
            <input id="days" type="range" min={2} max={14} value={days} onChange={(e) => setDays(+e.target.value)} className="mt-3 w-full accent-[#c9a54c]" />
          </div>
          <fieldset>
            <legend className="mb-3 font-semibold">{t.planner.budget}</legend>
            <div className="grid grid-cols-3 gap-2">
              {(['budget', 'mid', 'luxury'] as const).map((k) => <button key={k} type="button" aria-pressed={tier === k} onClick={() => setTier(k)} className="chip justify-center">{t.planner.tiers[k]}</button>)}
            </div>
          </fieldset>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="trav" className="mb-2 block font-semibold">{t.planner.travelers}</label>
              <input id="trav" type="number" min={1} max={20} value={travelers} onChange={(e) => setTravelers(Math.max(1, Math.min(20, +e.target.value || 1)))} className="field" />
            </div>
            <div>
              <label htmlFor="aud" className="mb-2 block font-semibold">{t.planner.nationality}</label>
              <select id="aud" className="field" value={audience} onChange={(e) => setAudience(e.target.value as Audience)}>
                {AUD.map((a) => <option key={a} value={a} className="bg-navy-900">{t.tickets.audience[a]}</option>)}
              </select>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <fieldset>
            <legend className="mb-3 font-semibold">{t.planner.interests}</legend>
            <div className="flex flex-wrap gap-2">
              {INTERESTS.map((k) => <button key={k} type="button" aria-pressed={interests.includes(k)} onClick={() => setInterests(toggle(interests, k))} className="chip">{t.planner.interestsList[k]}</button>)}
            </div>
            {!interests.length && <p role="alert" className="mt-2 text-sm text-[#ffb48f]">{t.planner.empty}</p>}
          </fieldset>
          <fieldset>
            <legend className="mb-3 font-semibold">{t.planner.cities}</legend>
            <div className="flex flex-wrap gap-2">
              {Object.keys(cities).map((c) => <button key={c} type="button" aria-pressed={picked.includes(c)} onClick={() => setPicked(toggle(picked, c))} className="chip">{cName(c)}</button>)}
            </div>
          </fieldset>
        </div>
        <div className="lg:col-span-2">
          <button type="submit" className="btn btn-gold w-full text-lg sm:w-auto" disabled={!interests.length}><Icon name="sparkle" size={20} />{plan ? t.planner.regenerate : t.planner.generate}</button>
        </div>
      </form>

      {plan && cost && (
        <div id="plan-result" className="mt-12 scroll-mt-24">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl">{t.planner.result}</h2>
            <div className="no-print flex flex-wrap gap-2">
              <button type="button" className="btn btn-ghost" onClick={() => window.print()}><Icon name="print" size={18} />{t.planner.print}</button>
              <Link href={`/${locale}/egybot?q=${botPrompt}`} className="btn btn-ghost"><Icon name="chat" size={18} />{t.planner.askBot}</Link>
            </div>
          </div>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
            <ol className="space-y-4">
              {plan.map((d) => (
                <li key={d.day} className="card grid gap-4 p-5 sm:grid-cols-[88px_1fr]">
                  <div className="flex items-center gap-3 sm:flex-col sm:items-start">
                    <span className="font-[Cinzel] text-3xl font-bold text-gold-light">{String(d.day).padStart(2, '0')}</span>
                    <span className="text-xs text-papyrus/60">{t.planner.day} · {cName(d.city)}</span>
                  </div>
                  <ul className="space-y-3">
                    {d.items.map((it, i) => (
                      <li key={i} className="flex items-center gap-3">
                        {it.kind === 'visit' ? (
                          <>
                            <Img src={bySlug[it.slug]?.image} alt="" sizes="64px" className="h-14 w-16 shrink-0 rounded-lg" />
                            <div className="min-w-0">
                              <Link href={`/${locale}/travel/places/${it.slug}`} className="font-display hover:text-gold-light">{pName(it.slug)}</Link>
                              <p className="text-xs text-papyrus/60">{it.hours} {t.travel.hoursUnit}</p>
                            </div>
                          </>
                        ) : it.kind === 'travel' ? (
                          <p className="flex items-center gap-2 text-sm text-gold-light"><Icon name="route" size={18} />{t.planner.travelTo} {cName(it.city)}</p>
                        ) : (
                          <p className="flex items-center gap-2 text-sm text-papyrus/70"><Icon name="sun" size={18} />{t.planner.freeTime}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
              <div className="card p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg text-gold-light">{t.planner.estCost}</h3>
                  <div className="flex gap-1">{(['USD', 'EGP', 'SAR'] as const).map((c) => <button key={c} type="button" aria-pressed={cur === c} onClick={() => setCur(c)} className="chip !min-h-[32px] !px-2.5 text-xs">{c}</button>)}</div>
                </div>
                <p className="mt-3 font-[Cinzel] text-3xl font-bold" dir="ltr">{money(cost.total)}</p>
                <p className="text-sm text-papyrus/65">{money(cost.perPerson)} {t.planner.perPerson} · {travelers} × {t.planner.travelers}</p>
                <dl className="mt-5 space-y-2 text-sm">
                  {([['tickets', cost.tickets], ['hotel', cost.hotel], ['food', cost.food], ['transport', cost.transport]] as const).map(([k, v]) => (
                    <div key={k} className="flex justify-between border-t border-gold/10 pt-2"><dt className="text-papyrus/70">{t.planner[k]}</dt><dd dir="ltr">{money(v)}</dd></div>
                  ))}
                </dl>
                <p className="mt-4 text-xs text-papyrus/55">{locale === 'ar' ? costs.noteAr : costs.noteEn}</p>
                <Link href={`/${locale}/travel/budget`} className="mt-3 inline-flex items-center gap-1 text-sm text-gold-light hover:underline">{t.planner.costDetails}<Icon name="arrow" size={14} className="rtl:rotate-180" /></Link>
              </div>
              <p className="text-xs text-papyrus/55">{t.planner.note}</p>
            </aside>
          </div>
        </div>
      )}
    </section>
  );
}
