'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Img } from './ui';
import { Icon } from './Icon';
import type { Dictionary, Locale } from '@/lib/i18n';
import type { ClientPlace } from '@/lib/data';

export function PlacesExplorer({ places, cities, t, locale }: { places: ClientPlace[]; cities: Record<string, { ar: string; en: string }>; t: Dictionary; locale: Locale }) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const [city, setCity] = useState('all');
  const cats = Array.from(new Set(places.map((p) => p.category)));
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return places.filter((p) => (cat === 'all' || p.category === cat) && (city === 'all' || p.city === city) && (!s || `${p.nameAr} ${p.nameEn} ${p.summaryAr} ${p.summaryEn}`.toLowerCase().includes(s)));
  }, [places, q, cat, city]);
  const name = (p: ClientPlace) => (locale === 'ar' ? p.nameAr : p.nameEn);
  return (
    <section className="wrap py-10 md:py-14">
      <div className="card grid gap-3 p-4 md:grid-cols-[1fr_auto]">
        <div className="relative">
          <Icon name="search" size={18} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 opacity-60" />
          <label htmlFor="pq" className="sr-only">{t.common.search}</label>
          <input id="pq" className="field ps-10" placeholder={t.common.search} value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <label className="sr-only" htmlFor="pcity">{t.travel.city}</label>
        <select id="pcity" className="field md:w-60" value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="all" className="bg-navy-900">{t.travel.city}: {t.common.all}</option>
          {Object.entries(cities).map(([k, c]) => <option key={k} value={k} className="bg-navy-900">{locale === 'ar' ? c.ar : c.en}</option>)}
        </select>
        <div className="no-scrollbar flex gap-2 overflow-x-auto md:col-span-2" role="group">
          <button type="button" aria-pressed={cat === 'all'} className="chip shrink-0" onClick={() => setCat('all')}>{t.common.all}</button>
          {cats.map((c) => <button key={c} type="button" aria-pressed={cat === c} className="chip shrink-0" onClick={() => setCat(c)}>{t.travel.cats[c as keyof typeof t.travel.cats]}</button>)}
        </div>
      </div>
      <p className="mt-5 text-sm text-papyrus/60" aria-live="polite">{shown.length} / {places.length}</p>
      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <Link key={p.slug} href={`/${locale}/travel/places/${p.slug}`} className="card card-hover group flex flex-col overflow-hidden">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Img src={p.image} alt={name(p)} sizes="(max-width:640px) 100vw, 33vw" className="h-full w-full transition-transform duration-700 group-hover:scale-105" label={name(p)} />
              <span className="absolute start-3 top-3 rounded-full bg-navy-950/85 px-3 py-1 text-xs text-gold-light">{t.travel.cats[p.category as keyof typeof t.travel.cats]}</span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs text-papyrus/55">{locale === 'ar' ? cities[p.city]?.ar : cities[p.city]?.en}</p>
              <h2 className="mt-1 text-xl">{name(p)}</h2>
              <p className="mt-2 flex-1 text-sm text-papyrus/75">{locale === 'ar' ? p.summaryAr : p.summaryEn}</p>
              <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-gold-light"><Icon name="clock" size={14} />{t.travel.duration}: {p.visitHours} {t.travel.hoursUnit}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
