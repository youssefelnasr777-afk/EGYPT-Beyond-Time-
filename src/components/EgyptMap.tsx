'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import mapData from '@/data/egypt-map.json';
import { Img, Credit } from './ui';
import { Icon } from './Icon';
import type { Dictionary, Locale } from '@/lib/i18n';

export type Gov = { id: string; name: string; capital: string; summary: string; image: string; region: string; landmarks: string[]; places: string[] };
export type MapPlace = { slug: string; name: string; summary: string; category: string; image: string; lat: number; lng: number };

const { meta, regions } = mapData as { meta: { k: number; tx: number; ty: number }; regions: { id: string; d: string; cx: number; cy: number }[] };
const project = (lat: number, lng: number) => {
  const l = (lng * Math.PI) / 180, p = (lat * Math.PI) / 180;
  return [meta.tx + meta.k * l, meta.ty - meta.k * Math.log(Math.tan(Math.PI / 4 + p / 2))] as const;
};

const VIEWS = {
  all: [10, 60, 980, 880],
  delta: [300, 60, 330, 260],
  upper: [380, 420, 360, 470],
  sinai: [520, 120, 360, 380],
} as const;

const REGION_FILL: Record<string, string> = {
  cairo: '#2a4589', mediterranean: '#1f3a78', delta: '#243f80', canal: '#1d3570', sinai: '#1a3068', redsea: '#172b60', middle: '#1e376f', upper: '#213c7a', western: '#152856',
};
const CAT_COLOR: Record<string, string> = { ancient: '#e8cd84', museum: '#f0a35e', islamic: '#2aa198', coptic: '#c792ea', beach: '#4fb3ff', nature: '#8bd17c', modern: '#ff7a8a' };

export function GovernorateMap({ govs, t, locale, placeNames }: { govs: Gov[]; t: Dictionary; locale: Locale; placeNames: Record<string, string> }) {
  const byId = useMemo(() => Object.fromEntries(govs.map((g) => [g.id, g])), [govs]);
  const [sel, setSel] = useState<string>('EG-LX');
  const [hover, setHover] = useState<string | null>(null);
  const [view, setView] = useState<keyof typeof VIEWS>('all');
  const g = byId[sel];
  const sorted = [...govs].sort((a, b) => a.name.localeCompare(b.name, locale));

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <div className="card relative overflow-hidden p-3 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <label htmlFor="gov-select" className="sr-only">{t.map.pick}</label>
          <select id="gov-select" className="field !w-auto min-w-[200px] flex-1 sm:flex-none" value={sel} onChange={(e) => setSel(e.target.value)}>
            {sorted.map((o) => <option key={o.id} value={o.id} className="bg-navy-900">{o.name}</option>)}
          </select>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="zoom">
            {(['all', 'delta', 'upper', 'sinai'] as const).map((v) => (
              <button key={v} type="button" aria-pressed={view === v} className="chip !min-h-[36px] !px-3 text-xs" onClick={() => setView(v)}>
                {v === 'all' ? (locale === 'ar' ? 'كل مصر' : 'All Egypt') : v === 'delta' ? t.map.regions.delta : v === 'upper' ? t.map.regions.upper : t.map.regions.sinai}
              </button>
            ))}
          </div>
        </div>
        <svg viewBox={VIEWS[view].join(' ')} className="h-auto w-full transition-all duration-500" role="group" aria-label={t.map.title} style={{ aspectRatio: '1 / 0.9' }}>
          <defs>
            <linearGradient id="goldFill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e8cd84" /><stop offset="1" stopColor="#9a7a2c" /></linearGradient>
          </defs>
          {regions.map((r) => {
            const gv = byId[r.id];
            const on = r.id === sel, hv = r.id === hover;
            return (
              <path
                key={r.id}
                d={r.d}
                fill={on ? 'url(#goldFill)' : hv ? '#3b5aa3' : REGION_FILL[gv?.region ?? 'delta']}
                stroke={on ? '#fff6da' : '#c9a54c'}
                strokeOpacity={on ? 1 : 0.55}
                strokeWidth={view === 'all' ? 1 : 0.6}
                vectorEffect="non-scaling-stroke"
                className="cursor-pointer transition-[fill] duration-200 focus:outline-none"
                tabIndex={0}
                role="button"
                aria-pressed={on}
                aria-label={gv?.name ?? r.id}
                onClick={() => setSel(r.id)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(r.id); } }}
                onMouseEnter={() => setHover(r.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(r.id)}
                onBlur={() => setHover(null)}
              />
            );
          })}
          {regions.filter((r) => view !== 'all' || !['EG-C', 'EG-KB', 'EG-MNF', 'EG-GH', 'EG-DT', 'EG-PTS', 'EG-DK', 'EG-KFS', 'EG-SUZ', 'EG-IS', 'EG-LX', 'EG-KN', 'EG-BNS', 'EG-FYM', 'EG-SHR', 'EG-ALX'].includes(r.id)).map((r) => (
            <text key={`l-${r.id}`} x={r.cx} y={r.cy} textAnchor="middle" className="pointer-events-none select-none" fill={r.id === sel ? '#08112a' : '#f5eedd'} fontSize={view === 'all' ? 15 : 9} fontWeight={600} opacity={0.9}>
              {byId[r.id]?.name}
            </text>
          ))}
        </svg>
        <p className="mt-2 text-center text-xs text-papyrus/55">{t.map.hint}</p>
      </div>

      {g && (
        <aside key={g.id} className="card overflow-hidden" style={{ animation: 'fadeUp .4s ease' }} aria-live="polite">
          <div className="relative aspect-[16/9]">
            <Img src={g.image} alt={g.name} sizes="(max-width:1024px) 100vw, 40vw" className="h-full w-full" label={g.name} />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />
            <div className="absolute bottom-4 start-5">
              <p className="text-xs text-gold-light">{t.map.regions[g.region as keyof typeof t.map.regions]}</p>
              <h2 className="text-3xl">{g.name}</h2>
            </div>
          </div>
          <div className="p-6">
            <p className="text-sm text-gold-light">{g.capital}</p>
            <p className="mt-3 text-papyrus/85">{g.summary}</p>
            <h3 className="mb-3 mt-6 font-semibold text-gold-light">{t.map.landmarks}</h3>
            <ul className="grid gap-2 sm:grid-cols-2">
              {g.landmarks.map((l) => <li key={l} className="flex gap-2 text-sm"><Icon name="pin" size={16} className="mt-0.5 shrink-0 text-gold" />{l}</li>)}
            </ul>
            {g.places.length > 0 && (
              <>
                <h3 className="mb-3 mt-6 font-semibold text-gold-light">{t.map.placesHere}</h3>
                <div className="flex flex-wrap gap-2">
                  {g.places.filter((p) => placeNames[p]).map((p) => <Link key={p} href={`/${locale}/travel/places/${p}`} className="chip text-sm hover:border-gold-light">{placeNames[p]}<Icon name="arrow" size={14} className="rtl:rotate-180" /></Link>)}
                </div>
              </>
            )}
            <div className="mt-5"><Credit src={g.image} locale={locale} /></div>
          </div>
        </aside>
      )}
    </div>
  );
}

export function TouristMap({ places, t, locale }: { places: MapPlace[]; t: Dictionary; locale: Locale }) {
  const [view, setView] = useState<keyof typeof VIEWS>('all');
  const [cats, setCats] = useState<string[]>([]);
  const [sel, setSel] = useState<string | null>(places.find((p) => p.slug === 'giza-pyramids')?.slug ?? null);
  const shown = places.filter((p) => !cats.length || cats.includes(p.category));
  const cur = places.find((p) => p.slug === sel);
  const allCats = Array.from(new Set(places.map((p) => p.category)));
  const vb = VIEWS[view];
  const r = Math.max(3.5, (vb[2] / 980) * 9);
  const toggle = (c: string) => setCats((cs) => (cs.includes(c) ? cs.filter((x) => x !== c) : [...cs, c]));

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div className="card p-3 sm:p-5">
        <div className="mb-3 flex flex-wrap gap-1.5" role="group" aria-label={t.tmap.filter}>
          {allCats.map((c) => (
            <button key={c} type="button" aria-pressed={cats.includes(c)} onClick={() => toggle(c)} className="chip !min-h-[36px] !px-3 text-xs">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: CAT_COLOR[c] }} aria-hidden="true" />
              {t.travel.cats[c as keyof typeof t.travel.cats]}
            </button>
          ))}
        </div>
        <div className="mb-3 flex flex-wrap gap-1.5" role="group" aria-label="zoom">
          {(['all', 'delta', 'upper', 'sinai'] as const).map((v) => (
            <button key={v} type="button" aria-pressed={view === v} className="chip !min-h-[36px] !px-3 text-xs" onClick={() => setView(v)}>
              {v === 'all' ? (locale === 'ar' ? 'كل مصر' : 'All Egypt') : v === 'delta' ? (locale === 'ar' ? 'القاهرة والدلتا' : 'Cairo & Delta') : v === 'upper' ? (locale === 'ar' ? 'الأقصر وأسوان' : 'Luxor & Aswan') : (locale === 'ar' ? 'سيناء والبحر الأحمر' : 'Sinai & Red Sea')}
            </button>
          ))}
        </div>
        <svg viewBox={vb.join(' ')} className="h-auto w-full" style={{ aspectRatio: '1 / 0.9' }} role="group" aria-label={t.tmap.title}>
          {regions.map((rg) => <path key={rg.id} d={rg.d} fill="#13224a" stroke="#c9a54c" strokeOpacity={0.35} strokeWidth={0.8} vectorEffect="non-scaling-stroke" />)}
          {shown.map((p) => {
            const [x, y] = project(p.lat, p.lng);
            const on = p.slug === sel;
            return (
              <g key={p.slug} transform={`translate(${x} ${y})`} className="cursor-pointer" tabIndex={0} role="button" aria-label={p.name} aria-pressed={on}
                onClick={() => setSel(p.slug)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(p.slug); } }}>
                {on && <circle r={r * 2.4} fill={CAT_COLOR[p.category]} opacity={0.25}><animate attributeName="r" values={`${r * 1.6};${r * 2.8};${r * 1.6}`} dur="2s" repeatCount="indefinite" /></circle>}
                <circle r={on ? r * 1.35 : r} fill={CAT_COLOR[p.category]} stroke="#08112a" strokeWidth={r * 0.35} />
                <title>{p.name}</title>
              </g>
            );
          })}
        </svg>
      </div>
      <aside className="space-y-4">
        {cur && (
          <article key={cur.slug} className="card overflow-hidden" style={{ animation: 'fadeUp .4s ease' }} aria-live="polite">
            <div className="aspect-[16/9]"><Img src={cur.image} alt={cur.name} sizes="(max-width:1024px) 100vw, 40vw" className="h-full w-full" label={cur.name} /></div>
            <div className="p-6">
              <p className="text-xs" style={{ color: CAT_COLOR[cur.category] }}>{t.travel.cats[cur.category as keyof typeof t.travel.cats]}</p>
              <h2 className="mt-1 text-2xl">{cur.name}</h2>
              <p className="mt-2 text-papyrus/80">{cur.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link href={`/${locale}/travel/places/${cur.slug}`} className="btn btn-gold">{t.common.readMore}</Link>
                <a href={`https://www.google.com/maps/search/?api=1&query=${cur.lat},${cur.lng}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Icon name="external" size={16} />{t.common.openInMaps}</a>
              </div>
              <div className="mt-4"><Credit src={cur.image} locale={locale} /></div>
            </div>
          </article>
        )}
        <ul className="card max-h-[340px] divide-y divide-gold/10 overflow-y-auto">
          {shown.map((p) => (
            <li key={p.slug}>
              <button type="button" onClick={() => setSel(p.slug)} className={`flex w-full items-center gap-3 px-4 py-3 text-start text-sm hover:bg-white/5 ${p.slug === sel ? 'text-gold-light' : ''}`}>
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: CAT_COLOR[p.category] }} aria-hidden="true" />{p.name}
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
