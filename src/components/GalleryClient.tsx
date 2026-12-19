'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Img, Credit } from './ui';
import { Icon } from './Icon';
import type { Dictionary, Locale } from '@/lib/i18n';

type Item = { slug: string; image: string; category: string; title: string };
const CATS = ['ancient', 'landmarks', 'nature', 'culture', 'modern'] as const;

export function GalleryClient({ items, t, locale }: { items: Item[]; t: Dictionary; locale: Locale }) {
  const [cat, setCat] = useState<string>('all');
  const [open, setOpen] = useState<number | null>(null);
  const shown = items.filter((i) => cat === 'all' || i.category === cat);
  const touch = useRef<number | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const go = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + shown.length) % shown.length)), [shown.length]);
  useEffect(() => {
    if (open === null) return;
    const rtl = document.documentElement.dir === 'rtl';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') go(rtl ? -1 : 1);
      if (e.key === 'ArrowLeft') go(rtl ? 1 : -1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; lastFocus.current?.focus(); };
  }, [open, go]);

  const cur = open !== null ? shown[open] : null;
  return (
    <section className="wrap py-10 md:py-14">
      <div role="tablist" aria-label={t.gallery.title} className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
        <button type="button" role="tab" aria-selected={cat === 'all'} className="chip shrink-0" onClick={() => setCat('all')}>{t.common.all}</button>
        {CATS.map((c) => <button key={c} type="button" role="tab" aria-selected={cat === c} className="chip shrink-0" onClick={() => setCat(c)}>{t.gallery.cats[c]}</button>)}
      </div>
      <ul className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
        {shown.map((g, i) => (
          <li key={g.slug} className="break-inside-avoid">
            <button type="button" onClick={(e) => { lastFocus.current = e.currentTarget; setOpen(i); }} className="group relative block w-full overflow-hidden rounded-2xl border border-gold/15 text-start">
              <Img src={g.image} alt={g.title} sizes="(max-width:640px) 100vw, 33vw" className="h-auto w-full transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/95 to-transparent p-4 pt-10 font-display text-papyrus opacity-90 transition-opacity group-hover:opacity-100">{g.title}</span>
            </button>
          </li>
        ))}
      </ul>

      {cur && open !== null && (
        <div role="dialog" aria-modal="true" aria-label={cur.title} className="fixed inset-0 z-[60] flex flex-col bg-night/95 backdrop-blur" onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
          <div className="flex items-center justify-between p-4">
            <p className="text-sm text-papyrus/70">{open + 1} {t.gallery.of} {shown.length}</p>
            <button ref={closeBtn} type="button" onClick={() => setOpen(null)} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label={t.common.close}><Icon name="close" /></button>
          </div>
          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-4"
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => { if (touch.current === null) return; const dx = e.changedTouches[0].clientX - touch.current; const rtl = document.documentElement.dir === 'rtl'; if (Math.abs(dx) > 50) go((dx < 0) !== rtl ? 1 : -1); touch.current = null; }}
          >
            <Img key={cur.slug} src={cur.image} alt={cur.title} sizes="100vw" priority className="max-h-full w-auto max-w-full rounded-xl object-contain" />
            <button type="button" onClick={() => go(-1)} className="absolute start-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-navy-950/70 hover:bg-gold hover:text-navy-950" aria-label={t.common.prev}><Icon name="arrow" className="rotate-180 rtl:rotate-0" /></button>
            <button type="button" onClick={() => go(1)} className="absolute end-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-navy-950/70 hover:bg-gold hover:text-navy-950" aria-label={t.common.next}><Icon name="arrow" className="rtl:rotate-180" /></button>
          </div>
          <div className="p-5 text-center">
            <p className="font-display text-xl">{cur.title}</p>
            <div className="mt-1"><Credit src={cur.image} locale={locale} /></div>
          </div>
        </div>
      )}
    </section>
  );
}
