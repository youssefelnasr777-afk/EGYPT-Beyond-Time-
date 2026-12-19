'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Chat } from './Chat';
import { Icon } from './Icon';
import type { Dictionary, Locale } from '@/lib/i18n';

export function EgyBotWidget({ locale, t }: { locale: Locale; t: Dictionary }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('egybot:open', onOpen);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('egybot:open', onOpen); };
  }, []);
  if (pathname?.endsWith('/egybot')) return null;
  return (
    <div data-egybot className="fixed bottom-4 end-4 z-40">
      {open && (
        <div role="dialog" aria-modal="false" aria-label="EgyBot" className="mb-3 flex h-[min(620px,calc(100dvh-120px))] w-[min(400px,calc(100vw-32px))] flex-col overflow-hidden rounded-3xl border border-gold/30 bg-navy-900/95 shadow-2xl shadow-black/50 backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-gold/15 px-4 py-3">
            <div>
              <p className="font-display font-semibold text-gold-light">EgyBot</p>
              <p className="text-xs text-papyrus/60">{locale === 'ar' ? 'مرشدك الذكي إلى مصر' : 'Your smart guide to Egypt'}</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/10" aria-label={t.nav.close}><Icon name="close" /></button>
          </div>
          <Chat locale={locale} t={t} compact />
        </div>
      )}
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? t.nav.close : t.bot.open} className="ms-auto flex h-14 items-center gap-2 rounded-full bg-gradient-to-br from-gold-light to-gold px-5 font-semibold text-navy-950 shadow-lg shadow-black/40 transition-transform hover:scale-[1.03]">
        <Icon name={open ? 'close' : 'chat'} size={22} />
        <span className="hidden sm:inline">{open ? t.nav.close : t.bot.open}</span>
      </button>
    </div>
  );
}
