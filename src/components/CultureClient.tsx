'use client';
import { useState } from 'react';
import { Img, Credit } from './ui';
import { Icon } from './Icon';
import type { Dictionary, Locale } from '@/lib/i18n';

type Item = { slug: string; category: string; image: string; title: string; summary: string; sources: { title: string; url: string }[] };
const CATS = ['food', 'arts', 'customs', 'clothing', 'crafts', 'festivals'] as const;
const ICONS: Record<string, string> = { food: 'heart', arts: 'feather', customs: 'globe', clothing: 'crown', crafts: 'sparkle', festivals: 'star' };

export function CultureClient({ items, t, locale }: { items: Item[]; t: Dictionary; locale: Locale }) {
  const [cat, setCat] = useState<string>('all');
  const shown = items.filter((i) => cat === 'all' || i.category === cat);
  return (
    <section className="wrap py-12 md:py-16">
      <div role="tablist" aria-label={t.culture.title} className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
        <button type="button" role="tab" aria-selected={cat === 'all'} className="chip shrink-0" onClick={() => setCat('all')}>{t.common.all}</button>
        {CATS.map((c) => (
          <button key={c} type="button" role="tab" aria-selected={cat === c} className="chip shrink-0" onClick={() => setCat(c)}>
            <Icon name={ICONS[c]} size={16} />{t.culture.cats[c]}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((i) => (
          <article key={i.slug} className="card group flex flex-col overflow-hidden" style={{ animation: 'fadeUp .45s ease' }}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Img src={i.image} alt={i.title} sizes="(max-width:640px) 100vw, 33vw" className="h-full w-full transition-transform duration-700 group-hover:scale-105" label={i.title} />
              <span className="absolute start-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-navy-950/85 px-3 py-1 text-xs text-gold-light"><Icon name={ICONS[i.category]} size={14} />{t.culture.cats[i.category as keyof typeof t.culture.cats]}</span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h2 className="text-2xl">{i.title}</h2>
              <p className="mt-2 flex-1 text-[15px] text-papyrus/80">{i.summary}</p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <Credit src={i.image} locale={locale} />
                {i.sources[0] && <a href={i.sources[0].url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-gold-light hover:underline"><Icon name="external" size={13} />{t.common.sources}</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
