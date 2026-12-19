import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDict, pick, type Locale } from '@/lib/i18n';
import { getCollection, getItem } from '@/lib/data';
import { pageMeta, SITE_URL } from '@/lib/seo';
import { resolveLocale, type LSP } from '@/lib/page';
import { Crumbs, Img, Credit, Markdown, PageHero, Sources, JsonLd } from '@/components/ui';
import { Reveal } from '@/components/Reveal';
import { Icon } from '@/components/Icon';
import { Cartouche } from '@/components/Cartouche';

export const revalidate = 3600;
export async function generateStaticParams() {
  const topics = await getCollection('civilization');
  return topics.flatMap((c) => ['ar', 'en'].map((locale) => ({ locale, slug: c.slug })));
}

export async function generateMetadata({ params }: LSP): Promise<Metadata> {
  const l = await resolveLocale(params);
  const { slug } = await params;
  const item = await getItem('civilization', slug);
  if (!item) return {};
  return pageMeta(l, `/civilization/${slug}`, pick(item, 'title', l), pick(item, 'summary', l), item.image);
}

type Ruler = { image: string; ar: string; en: string; yearsAr: string; yearsEn: string; roleAr: string; roleEn: string };
type Find = { year: string; image: string; ar: string; en: string; textAr: string; textEn: string };
type Fact = { ar: string; en: string };

export default async function TopicPage({ params }: LSP) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const t = getDict(locale);
  const [item, all] = await Promise.all([getItem('civilization', slug), getCollection('civilization')]);
  if (!item) notFound();
  const data = item.data as { rulers?: Ruler[]; finds?: Find[]; facts?: Fact[]; gallery?: string[]; interactive?: string };
  const L = (o: { ar: string; en: string }) => (locale === 'ar' ? o.ar : o.en);
  const others = all.filter((c) => c.slug !== slug);

  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Article', headline: pick(item, 'title', locale), description: pick(item, 'summary', locale), inLanguage: locale, url: `${SITE_URL}/${locale}/civilization/${slug}` }} />
      <PageHero title={pick(item, 'title', locale)} lead={pick(item, 'subtitle', locale)} image={item.image} locale={locale}>
        <div className="mt-6"><Crumbs items={[{ href: `/${locale}`, label: t.nav.home }, { href: `/${locale}/civilization`, label: t.nav.civilization }, { label: pick(item, 'title', locale) }]} /></div>
      </PageHero>

      <article className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          <p className="mb-8 border-s-2 border-gold ps-5 text-xl leading-relaxed text-papyrus/90">{pick(item, 'summary', locale)}</p>
          <Markdown text={pick(item, 'body', locale)} />

          {data.rulers && (
            <section className="mt-14">
              <h2 className="mb-6 text-3xl">{t.civ.rulers}</h2>
              <ol className="space-y-5">
                {data.rulers.map((r) => (
                  <Reveal key={r.en}>
                    <li className="card grid gap-5 overflow-hidden sm:grid-cols-[150px_1fr]">
                      <div className="aspect-[4/5] overflow-hidden sm:aspect-auto sm:h-full"><Img src={r.image} alt={L(r)} sizes="150px" className="h-full w-full object-top" /></div>
                      <div className="p-5 sm:ps-0">
                        <p className="text-sm text-gold-light">{locale === 'ar' ? r.yearsAr : r.yearsEn}</p>
                        <h3 className="mt-1 text-2xl">{L(r)}</h3>
                        <p className="mt-2 text-papyrus/80">{locale === 'ar' ? r.roleAr : r.roleEn}</p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </section>
          )}

          {data.finds && (
            <section className="mt-14">
              <h2 className="mb-6 text-3xl">{t.civ.finds}</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                {data.finds.map((f) => (
                  <Reveal key={f.en}>
                    <div className="card h-full overflow-hidden">
                      <div className="relative aspect-[16/10]"><Img src={f.image} alt={L(f)} sizes="(max-width:640px) 100vw, 40vw" className="h-full w-full" />
                        <span className="absolute start-3 top-3 rounded-full bg-navy-950/85 px-3 py-1 font-[Cinzel] text-sm font-bold text-gold-light">{f.year}</span>
                      </div>
                      <div className="p-5"><h3 className="text-xl">{L(f)}</h3><p className="mt-2 text-sm text-papyrus/75">{locale === 'ar' ? f.textAr : f.textEn}</p></div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {data.gallery && (
            <section className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3">
              {data.gallery.map((g) => (
                <figure key={g} className="overflow-hidden rounded-2xl border border-gold/15">
                  <Img src={g} alt="" sizes="(max-width:768px) 50vw, 25vw" className="aspect-square h-full w-full transition-transform duration-700 hover:scale-105" />
                  <figcaption className="px-3 py-2"><Credit src={g} locale={locale} /></figcaption>
                </figure>
              ))}
            </section>
          )}
          <Sources sources={item.sources} locale={locale} />
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          {data.facts && (
            <div className="card p-6">
              <h2 className="mb-4 text-lg text-gold-light">{t.civ.facts}</h2>
              <ul className="space-y-4">{data.facts.map((f) => <li key={f.en} className="flex gap-3 text-sm"><Icon name="sparkle" size={18} className="mt-0.5 shrink-0 text-gold" />{L(f)}</li>)}</ul>
            </div>
          )}
          <div className="card p-6">
            <h2 className="mb-4 text-lg text-gold-light">{t.civ.related}</h2>
            <ul className="space-y-1">
              {others.map((o) => (
                <li key={o.slug}><Link href={`/${locale}/civilization/${o.slug}`} className="flex items-center justify-between rounded-lg px-2 py-2.5 text-sm hover:bg-white/5 hover:text-gold-light">{pick(o, 'title', locale)}<Icon name="arrow" size={15} className="opacity-50 rtl:rotate-180" /></Link></li>
              ))}
            </ul>
          </div>
        </aside>
      </article>

      {data.interactive === 'cartouche' && (
        <section className="light-section py-16"><div className="wrap"><Cartouche locale={locale as Locale} t={t} /></div></section>
      )}
    </>
  );
}
