'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Icon } from './Icon';
import type { Dictionary, Locale } from '@/lib/i18n';
import { otherLocale } from '@/lib/i18n';

export function Header({ locale, t }: { locale: Locale; t: Dictionary }) {
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 24);
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    // Remember the language the visitor is actually reading (client-side navigations included)
    document.cookie = `ebt_lang=${locale}; path=/; max-age=31536000; samesite=lax`;
  }, [locale]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const base = `/${locale}`;
  const links = [
    { href: `${base}/civilization`, label: t.nav.civilization },
    { href: `${base}/timeline`, label: t.nav.timeline },
    { href: `${base}/culture`, label: t.nav.culture },
    { href: `${base}/map`, label: t.nav.map },
    { href: `${base}/modern-egypt`, label: t.nav.modern },
    { href: `${base}/egypt-saudi`, label: t.nav.relations },
    { href: `${base}/gallery`, label: t.nav.gallery },
    { href: `${base}/challenge`, label: t.nav.challenge },
  ];
  const switchHref = `/${otherLocale(locale)}${pathname.replace(/^\/(ar|en)/, '')}`;
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? 'bg-navy-950/85 backdrop-blur-md' : 'bg-gradient-to-b from-navy-950/70 to-transparent'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-navy-950">{t.skip}</a>
      <div className="wrap flex h-[72px] items-center gap-4">
        <Link href={base} className="flex shrink-0 items-center gap-2.5">
          <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
            <defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stopColor="#9a7a2c" /><stop offset=".5" stopColor="#e8cd84" /><stop offset="1" stopColor="#c9a54c" /></linearGradient></defs>
            <path d="M20 4 L37 34 H3 Z" fill="none" stroke="url(#lg)" strokeWidth="2" />
            <path d="M20 4 L25 34" stroke="url(#lg)" strokeWidth="1.4" />
            <circle cx="20" cy="22" r="3" fill="#e8cd84" />
          </svg>
          <span className="leading-tight">
            <span className="block font-[Cinzel] text-[15px] font-bold tracking-wide text-papyrus" dir="ltr">EGYPT</span>
            <span className="block font-[Cinzel] text-[10px] tracking-[0.2em] text-gold-light" dir="ltr">BEYOND TIME</span>
          </span>
        </Link>

        <nav aria-label={t.nav.menu} className="ms-6 hidden xl:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={isActive(l.href) ? 'page' : undefined} className={`rounded-full px-3 py-2 text-[14.5px] transition-colors hover:text-gold-light ${isActive(l.href) ? 'text-gold-light' : 'text-papyrus/85'}`}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ms-auto flex items-center gap-2">
          <Link href={switchHref} hrefLang={otherLocale(locale)} className="btn btn-ghost !min-h-[42px] !px-3.5 text-sm" aria-label={locale === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}>
            <Icon name="globe" size={18} />
            <span>{t.nav.switchLang}</span>
          </Link>
          <Link href={`${base}/travel`} className="btn btn-gold hidden !min-h-[42px] text-sm sm:inline-flex">{t.nav.travel}</Link>
          <button type="button" className="btn btn-ghost !min-h-[42px] !px-3 xl:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((v) => !v)} aria-label={open ? t.nav.close : t.nav.menu}>
            <Icon name={open ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>
      <div className="h-px bg-gold/10">
        <div className="h-px origin-left bg-gradient-to-r from-gold-dark via-gold-light to-gold transition-[width] duration-150 rtl:origin-right" style={{ width: `${progress * 100}%` }} />
      </div>

      <div id="mobile-nav" hidden={!open} className="h-[calc(100dvh-73px)] overflow-y-auto bg-navy-950 xl:hidden">
        <nav aria-label={t.nav.menu} className="wrap py-6">
          <ul className="grid gap-1">
            {[{ href: base, label: t.nav.home }, ...links, { href: `${base}/travel`, label: t.nav.travel }, { href: `${base}/egybot`, label: t.nav.egybot }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={`flex items-center justify-between rounded-xl px-4 py-3.5 font-display text-xl ${isActive(l.href) && l.href !== base ? 'bg-gold/10 text-gold-light' : 'hover:bg-white/5'}`}>
                  {l.label}
                  <Icon name="arrow" size={18} className="opacity-50 rtl:rotate-180" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
