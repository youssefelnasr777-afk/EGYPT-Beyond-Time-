'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Img, Credit } from './ui';
import { Icon } from './Icon';
import type { Dictionary, Locale } from '@/lib/i18n';

export type Era = { slug: string; category: string; image: string; title: string; range: string; summary: string; events: { year: string; text: string }[] };
const CATS = ['all', 'ancient', 'classical', 'islamic', 'modern'] as const;

export function TimelineClient({ eras, t, locale }: { eras: Era[]; t: Dictionary; locale: Locale }) {
  const [cat, setCat] = useState<(typeof CATS)[number]>('all');
  const [active, setActive] = useState(eras[0]?.slug);
  const railRef = useRef<HTMLOListElement>(null);
  const shown = useMemo(() => eras.filter((e) => cat === 'all' || e.category === cat), [eras, cat]);
  const current = eras.find((e) => e.slug === active) ?? shown[0];
  const idx = shown.findIndex((e) => e.slug === current?.slug);

  useEffect(() => {
    const fromHash = () => { const h = decodeURIComponent(location.hash.slice(1)); if (eras.some((e) => e.slug === h)) { setCat('all'); setActive(h); } };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [eras]);
  useEffect(() => {
    if (shown.length && !shown.some((e) => e.slug === active)) setActive(shown[0].slug);
  }, [shown, active]);
  useEffect(() => {
    railRef.current?.querySelector(`[data-slug="${current?.slug}"]`)?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [current?.slug]);

  const go = (d: number) => { const n = shown[idx + d]; if (n) { setActive(n.slug); history.replaceState(null, '', `#${n.slug}`); } };
  const select = (slug: string) => { setActive(slug); history.replaceState(null, '', `#${slug}`); };

  return (
    <section className="py-12 md:py-16">
      <div className="wrap">
        <div role="tablist" aria-label={t.timeline.era} className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
          {CATS.map((c) => (
            <button key={c} type="button" role="tab" aria-selected={cat === c} className="chip shrink-0" onClick={() => setCat(c)}>{t.timeline.filters[c]}</button>
          ))}
        </div>
      </div>

      <div className="relative mt-8">
        <div className="thread absolute inset-x-0 top-[22px]" aria-hidden="true" />
        <ol ref={railRef} className="no-scrollbar wrap flex snap-x snap-mandatory gap-2 overflow-x-auto pb-4" aria-label={t.timeline.title}>
          {shown.map((e) => {
            const on = e.slug === current?.slug;
            return (
              <li key={e.slug} data-slug={e.slug} className="snap-center">
                <button type="button" onClick={() => select(e.slug)} aria-current={on ? 'step' : undefined} className="group flex w-[170px] flex-col items-center px-2 text-center">
                  <span className={`mb-4 mt-[14px] block h-4 w-4 rotate-45 border-2 transition-all ${on ? 'scale-125 border-gold-light bg-gold shadow-[0_0_18px_rgba(232,205,132,.8)]' : 'border-gold/60 bg-navy-950 group-hover:bg-gold/50'}`} aria-hidden="true" />
                  <span className={`text-[11.5px] ${on ? 'text-gold-light' : 'text-papyrus/55'}`}>{e.range}</span>
                  <span className={`mt-1 font-display text-[15px] leading-snug ${on ? 'text-papyrus' : 'text-papyrus/70 group-hover:text-papyrus'}`}>{e.title}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {current && (
        <div className="wrap mt-8" id={current.slug}>
          <article key={current.slug} className="card grid overflow-hidden lg:grid-cols-[1.05fr_1fr]" style={{ animation: 'fadeUp .5s ease' }}>
            <div className="relative min-h-[260px]">
              <Img src={current.image} alt={current.title} sizes="(max-width:1024px) 100vw, 50vw" className="absolute inset-0 h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-transparent" />
              <div className="absolute bottom-3 start-4"><Credit src={current.image} locale={locale} /></div>
            </div>
            <div className="p-6 md:p-10">
              <p className="font-semibold text-gold-light">{current.range}</p>
              <h2 className="mt-2 text-3xl md:text-4xl">{current.title}</h2>
              <p className="mt-4 text-papyrus/85">{current.summary}</p>
              <h3 className="mb-4 mt-8 text-lg text-gold-light">{t.timeline.events}</h3>
              <ol className="space-y-4 border-s border-gold/30 ps-5">
                {current.events.map((ev, i) => (
                  <li key={i} className="relative">
                    <span className="absolute -start-[25px] top-2 h-2 w-2 rotate-45 bg-gold" aria-hidden="true" />
                    <p className="text-sm font-semibold text-gold-light">{ev.year}</p>
                    <p className="text-papyrus/85">{ev.text}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex gap-3">
                <button type="button" className="btn btn-ghost" onClick={() => go(-1)} disabled={idx <= 0}><Icon name="arrow" size={18} className="rotate-180 rtl:rotate-0" />{t.common.prev}</button>
                <button type="button" className="btn btn-gold" onClick={() => go(1)} disabled={idx >= shown.length - 1}>{t.common.next}<Icon name="arrow" size={18} className="rtl:rotate-180" /></button>
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
