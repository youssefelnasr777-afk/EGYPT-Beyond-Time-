import Link from 'next/link';
import type { Metadata } from 'next';
import { getDict, isLocale, pick, type Locale } from '@/lib/i18n';
import { getCollection, getPlaces } from '@/lib/data';
import { pageMeta, SITE_URL } from '@/lib/seo';
import { resolveLocale } from '@/lib/page';
import { Img, Credit, JsonLd } from '@/components/ui';
import { Reveal } from '@/components/Reveal';
import { Icon } from '@/components/Icon';
import { OpenBotButton } from '@/components/OpenBotButton';

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale);
  return pageMeta(locale, '/', `${t.brand} | ${t.tagline}`, t.home.intro, 'pyramids');
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const locale: Locale = await resolveLocale(params);
  const t = getDict(locale);
  const b = `/${locale}`;
  const [eras, places] = await Promise.all([getCollection('timeline'), getPlaces()]);
  const featured = places.filter((p) => p.featured);

  const sections = [
    { href: `${b}/civilization`, title: t.nav.civilization, text: t.civ.lead, image: 'karnak', span: 'md:col-span-2 md:row-span-2', icon: 'pyramid' },
    { href: `${b}/timeline`, title: t.nav.timeline, text: t.timeline.lead, image: 'narmer', span: '', icon: 'clock' },
    { href: `${b}/culture`, title: t.nav.culture, text: t.culture.lead, image: 'khankhalili', span: '', icon: 'heart' },
    { href: `${b}/map`, title: t.nav.map, text: t.map.lead, image: 'nile', span: '', icon: 'pin' },
    { href: `${b}/modern-egypt`, title: t.nav.modern, text: t.modern.lead, image: 'iconictower', span: '', icon: 'sparkle' },
    { href: `${b}/egypt-saudi`, title: t.nav.relations, text: t.relations.lead, image: 'albalad', span: 'md:col-span-2', icon: 'globe' },
    { href: `${b}/gallery`, title: t.nav.gallery, text: t.gallery.lead, image: 'philae', span: 'md:col-span-2', icon: 'eye' },
  ];

  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', name: t.brand, url: `${SITE_URL}/${locale}`, inLanguage: locale, description: t.home.intro }} />
      {/* ── HERO */}
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden pb-16 pt-32 md:items-center md:pb-24">
        <div className="absolute inset-0 -z-20">
          <Img src="pyramids" alt={locale === 'ar' ? 'أهرامات الجيزة' : 'The Pyramids of Giza'} priority sizes="100vw" className="h-full w-full object-cover object-[50%_60%]" />
        </div>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(8,17,42,.35)_0%,rgba(8,17,42,.25)_35%,rgba(8,17,42,.85)_78%,#08112a_100%)] md:bg-[linear-gradient(90deg,rgba(8,17,42,.92)_0%,rgba(8,17,42,.65)_45%,rgba(8,17,42,.1)_100%)] md:rtl:bg-[linear-gradient(270deg,rgba(8,17,42,.92)_0%,rgba(8,17,42,.65)_45%,rgba(8,17,42,.1)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-navy-950 to-transparent" />
        {/* sun ray — the start of the thread of time */}
        <div aria-hidden="true" className="pointer-events-none absolute end-[12%] top-[14%] -z-10 hidden h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(255,226,150,.55),rgba(201,165,76,.12)_45%,transparent_70%)] blur-sm md:block" />

        <div className="wrap">
          <Reveal>
            <p className="mb-4 inline-flex items-center gap-3 text-sm font-semibold text-gold-light">
              <span className="h-px w-10 bg-gold" aria-hidden="true" />
              {t.home.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-[Cinzel] text-[clamp(2.8rem,9vw,7rem)] font-bold leading-[0.95]" dir="ltr" style={{ textAlign: locale === 'ar' ? 'right' : 'left' }}>
              <span className="gold-text animate-shimmer">EGYPT</span>
              <span className="block text-[0.38em] font-medium tracking-[0.3em] text-papyrus">BEYOND TIME</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 font-display text-[clamp(1.4rem,3vw,2.1rem)] text-gold-light">{t.tagline}</p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-papyrus/85">{t.home.intro}</p>
          </Reveal>
          <Reveal delay={0.4} className="mt-8 flex flex-wrap gap-3">
            <Link href={`${b}/civilization`} className="btn btn-gold">{t.home.ctaCiv}<Icon name="arrow" size={18} className="rtl:rotate-180" /></Link>
            <Link href={`${b}/culture`} className="btn btn-ghost">{t.home.ctaCulture}</Link>
            <Link href={`${b}/travel`} className="btn btn-ghost">{t.home.ctaTravel}</Link>
          </Reveal>
          <div className="mt-10"><Credit src="pyramids" locale={locale} /></div>
        </div>
      </section>

      {/* ── STATS */}
      <section className="border-y border-gold/15 bg-navy-900/60">
        <div className="wrap grid grid-cols-2 gap-px md:grid-cols-4">
          {t.home.stats.map(([n, label], i) => (
            <Reveal key={label} delay={i * 0.08} className="px-2 py-8 text-center">
              <p className="font-[Cinzel] text-[clamp(2rem,4vw,3rem)] font-bold text-gold-light" dir="ltr">{n}</p>
              <p className="mt-1 text-sm text-papyrus/75">{label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── SECTIONS */}
      <section className="wrap py-20 md:py-28">
        <Reveal><h2 className="mb-10 text-[clamp(1.8rem,3.5vw,2.8rem)]">{t.home.sectionsTitle}</h2></Reveal>
        <div className="grid auto-rows-[260px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[240px] md:grid-cols-4">
          {sections.map((s, i) => (
            <Reveal key={s.href} delay={(i % 4) * 0.06} className={`${s.span} min-w-0`}>
              <Link href={s.href} className="card-hover group relative flex h-full flex-col justify-end overflow-hidden rounded-[22px] border border-gold/20">
                <Img src={s.image} alt="" sizes="(max-width:768px) 100vw, 50vw" className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/55 to-transparent" />
                <div className="relative p-6">
                  <span className="mb-3 grid h-10 w-10 place-items-center rounded-full border border-gold/50 bg-navy-950/50 text-gold-light"><Icon name={s.icon} size={18} /></span>
                  <h3 className="text-2xl text-papyrus">{s.title}</h3>
                  <p className="mt-2 line-clamp-2 max-w-md text-sm text-papyrus/75">{s.text}</p>
                </div>
              </Link>
            </Reveal>
          ))}
          <Reveal delay={0.1} className="min-w-0 sm:col-span-2 md:col-span-4">
            <Link href={`${b}/travel`} className="card-hover group relative flex h-full flex-col justify-between gap-4 overflow-hidden rounded-[22px] border border-gold/40 bg-gradient-to-br from-gold/25 via-navy-800 to-navy-900 p-6 md:flex-row md:items-center md:p-10">
              <div className="pattern absolute inset-0 opacity-70" aria-hidden="true" />
              <span className="relative grid h-10 w-10 place-items-center rounded-full bg-gold text-navy-950"><Icon name="route" size={18} /></span>
              <div className="relative">
                <h3 className="text-2xl text-gold-light">{t.travel.title}</h3>
                <p className="mt-2 max-w-md text-sm text-papyrus/80">{t.travel.lead}</p>
                <span className="mt-4 inline-flex items-center gap-2 font-semibold text-gold-light">{t.common.learnMore}<Icon name="arrow" size={18} className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" /></span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── TIMELINE STRIP */}
      <section className="light-section relative overflow-hidden py-20">
        <div className="wrap">
          <Reveal>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-[clamp(1.8rem,3.5vw,2.6rem)] text-navy-900">{t.timeline.title}</h2>
                <p className="mt-2 max-w-xl text-ink/75">{t.timeline.lead}</p>
              </div>
              <Link href={`${b}/timeline`} className="btn border border-gold-dark/50 text-navy-900 hover:bg-gold/20">{t.common.viewAll}<Icon name="arrow" size={18} className="rtl:rotate-180" /></Link>
            </div>
          </Reveal>
        </div>
        <div className="relative">
          <div className="absolute inset-x-0 top-[38px] h-px bg-gradient-to-r from-transparent via-gold-dark to-transparent" aria-hidden="true" />
          <ol className="no-scrollbar wrap flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
            {eras.map((e) => (
              <li key={e.slug} className="w-[220px] shrink-0 snap-start">
                <Link href={`${b}/timeline#${e.slug}`} className="group block">
                  <span className="mx-auto mb-5 mt-[30px] block h-4 w-4 rotate-45 border-2 border-gold-dark bg-papyrus transition-colors group-hover:bg-gold" aria-hidden="true" />
                  <span className="block text-xs font-semibold text-gold-dark">{pick(e, 'subtitle', locale)}</span>
                  <span className="mt-1 block font-display text-lg leading-snug text-navy-900 group-hover:text-gold-dark">{pick(e, 'title', locale)}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── FEATURED PLACES */}
      <section className="wrap py-20 md:py-28">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[clamp(1.8rem,3.5vw,2.6rem)]">{t.home.featuredTitle}</h2>
            <Link href={`${b}/travel/places`} className="btn btn-ghost">{t.common.viewAll}<Icon name="arrow" size={18} className="rtl:rotate-180" /></Link>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.slice(0, 8).map((p, i) => (
            <Reveal key={p.slug} delay={(i % 4) * 0.06}>
              <Link href={`${b}/travel/places/${p.slug}`} className="card card-hover group block overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden"><Img src={p.image} alt={pick(p, 'name', locale)} sizes="(max-width:640px) 100vw, 25vw" className="h-full w-full transition-transform duration-700 group-hover:scale-105" label={pick(p, 'name', locale)} /></div>
                <div className="p-4">
                  <p className="text-xs text-gold-light">{t.travel.cats[p.category as keyof typeof t.travel.cats]}</p>
                  <h3 className="mt-1 font-display text-lg">{pick(p, 'name', locale)}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-papyrus/70">{pick(p, 'summary', locale)}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── BOT + CHALLENGE */}
      <section className="wrap grid gap-5 pb-24 md:grid-cols-2">
        <Reveal className="card relative overflow-hidden p-8">
          <div className="pattern absolute inset-0 opacity-50" aria-hidden="true" />
          <div className="relative">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-gold-light to-gold-dark text-navy-950"><Icon name="ankh" size={24} /></span>
            <h2 className="mt-5 text-3xl">EgyBot</h2>
            <p className="mt-3 max-w-md text-papyrus/80">{t.bot.lead}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <OpenBotButton label={t.home.askBot} />
              <Link href={`${b}/egybot`} className="btn btn-ghost">{t.common.learnMore}</Link>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="relative overflow-hidden rounded-[18px] border border-gold/30">
          <Img src="tutmask" alt="" className="absolute inset-0 h-full w-full object-[50%_30%] opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/20" />
          <div className="relative flex h-full min-h-[300px] flex-col justify-end p-8">
            <h2 className="text-3xl">{t.home.challengeTitle}</h2>
            <p className="mt-3 max-w-md text-papyrus/80">{t.home.challengeText}</p>
            <Link href={`${b}/challenge`} className="btn btn-gold mt-6 self-start">{t.home.challengeCta}<Icon name="play" size={16} /></Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
