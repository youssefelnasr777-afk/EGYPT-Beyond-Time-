import Link from 'next/link';
import type { Dictionary, Locale } from '@/lib/i18n';

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const b = `/${locale}`;
  const col1 = [
    [`${b}/civilization`, t.nav.civilization], [`${b}/timeline`, t.nav.timeline], [`${b}/culture`, t.nav.culture], [`${b}/map`, t.nav.map],
    [`${b}/modern-egypt`, t.nav.modern], [`${b}/egypt-saudi`, t.nav.relations], [`${b}/gallery`, t.nav.gallery],
  ];
  const col2 = [
    [`${b}/travel/places`, t.travel.tools.places], [`${b}/travel/tickets`, t.travel.tools.tickets], [`${b}/travel/planner`, t.travel.tools.planner],
    [`${b}/travel/budget`, t.travel.tools.budget], [`${b}/travel/guide`, t.travel.tools.guide], [`${b}/travel/map`, t.travel.tools.map],
    [`${b}/egybot`, t.nav.egybot], [`${b}/challenge`, t.nav.challenge],
  ];
  return (
    <footer className="relative mt-0 border-t border-gold/15 bg-night">
      <div className="pattern absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="wrap relative grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-[Cinzel] text-2xl font-bold" dir="ltr"><span className="gold-text">EGYPT</span> <span className="text-papyrus">– Beyond Time</span></p>
          <p className="mt-2 font-display text-lg text-gold-light">{t.tagline}</p>
          <p className="mt-4 max-w-md text-sm text-papyrus/70">{t.footer.about}</p>
        </div>
        <nav aria-label={t.footer.explore}>
          <h2 className="mb-3 text-sm font-semibold text-gold-light">{t.footer.explore}</h2>
          <ul className="grid gap-2 text-sm">{col1.map(([h, l]) => <li key={h}><Link className="text-papyrus/75 hover:text-gold-light" href={h}>{l}</Link></li>)}</ul>
        </nav>
        <nav aria-label={t.footer.plan}>
          <h2 className="mb-3 text-sm font-semibold text-gold-light">{t.footer.plan}</h2>
          <ul className="grid gap-2 text-sm">{col2.map(([h, l]) => <li key={h}><Link className="text-papyrus/75 hover:text-gold-light" href={h}>{l}</Link></li>)}</ul>
        </nav>
      </div>
      <div className="wrap relative flex flex-col gap-2 border-t border-gold/10 py-5 text-xs text-papyrus/55 sm:flex-row sm:items-center sm:justify-between">
        <div className="grid gap-1">
          <p>© {new Date().getFullYear()} EGYPT – Beyond Time · {t.footer.made}</p>
          <p className="text-sm text-papyrus/80">{t.footer.byLabel}: <span className="font-semibold text-gold-light">{t.footer.author}</span></p>
        </div>
        <p><Link href={`${b}/sources`} className="hover:text-gold-light">{t.footer.rights}</Link></p>
      </div>
    </footer>
  );
}
