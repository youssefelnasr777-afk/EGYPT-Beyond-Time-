import type { Metadata } from 'next';
import { getDict, pick } from '@/lib/i18n';
import { getCollection } from '@/lib/data';
import { pageMeta } from '@/lib/seo';
import { resolveLocale, type LP } from '@/lib/page';
import { Img, PageHero, Credit, Sources } from '@/components/ui';
import { Reveal } from '@/components/Reveal';
import { Icon } from '@/components/Icon';

export const revalidate = 3600;
export async function generateMetadata({ params }: LP): Promise<Metadata> {
  const l = await resolveLocale(params);
  const t = getDict(l);
  return pageMeta(l, '/egypt-saudi', t.relations.title, t.relations.lead, 'albalad');
}

export default async function RelationsPage({ params }: LP) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  const items = await getCollection('relations');
  const intro = items.find((i) => i.category === 'intro');
  const timeline = items.filter((i) => i.category === 'timeline');
  const stats = items.filter((i) => i.category === 'stat');
  const areas = items.filter((i) => i.category === 'area');
  const allSources = Array.from(new Map(items.flatMap((i) => i.sources).map((s) => [s.url, s])).values());

  return (
    <>
      <PageHero title={t.relations.title} lead={intro ? pick(intro, 'summary', locale) : t.relations.lead} image="albalad" locale={locale}>
        <div className="mt-8 flex items-center gap-4 font-display text-lg" aria-hidden="true">
          <span className="rounded-full border border-gold/50 bg-navy-950/60 px-5 py-2 text-gold-light">{locale === 'ar' ? 'مصر' : 'Egypt'}</span>
          <span className="thread w-24" />
          <span className="rounded-full border border-gold/50 bg-navy-950/60 px-5 py-2 text-gold-light">{locale === 'ar' ? 'السعودية' : 'Saudi Arabia'}</span>
        </div>
      </PageHero>

      <section className="wrap py-16 md:py-20">
        <h2 className="mb-10 text-[clamp(1.7rem,3vw,2.4rem)]">{t.relations.timeline}</h2>
        <ol className="relative grid gap-6 md:grid-cols-2">
          <span className="absolute inset-y-0 start-[11px] w-px bg-gradient-to-b from-gold/0 via-gold/60 to-gold/0 md:start-1/2" aria-hidden="true" />
          {timeline.map((e, i) => (
            <Reveal key={e.slug} className={`relative ps-10 md:ps-0 ${i % 2 ? 'md:col-start-2 md:ps-12' : 'md:pe-12 md:text-end'}`}>
              <span className={`absolute top-6 h-[22px] w-[22px] rotate-45 border-2 border-gold bg-navy-950 start-0 ${i % 2 ? 'md:-start-[11px]' : 'md:start-auto md:-end-[11px]'}`} aria-hidden="true" />
              <div className="card p-6">
                <p className="font-[Cinzel] text-3xl font-bold text-gold-light">{pick(e, 'subtitle', locale)}</p>
                <h3 className="mt-1 text-xl">{pick(e, 'title', locale)}</h3>
                <p className="mt-2 text-[15px] text-papyrus/80">{pick(e, 'summary', locale)}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="light-section py-16 md:py-20">
        <div className="wrap">
          <h2 className="mb-8 text-[clamp(1.7rem,3vw,2.4rem)] text-navy-900">{t.relations.stats}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.slug} className="card flex flex-col p-6">
                <p className="font-[Cinzel] text-3xl font-bold text-gold-dark" dir="auto">{pick(s, 'subtitle', locale)}</p>
                <h3 className="mt-2 text-lg text-navy-900">{pick(s, 'title', locale)}</h3>
                <p className="mt-2 flex-1 text-sm text-ink/75">{pick(s, 'summary', locale)}</p>
                {s.sources[0] && <a href={s.sources[0].url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-xs text-gold-dark hover:underline"><Icon name="external" size={12} />{t.common.sources}</a>}
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-ink/60">{t.relations.note}</p>
        </div>
      </section>

      <section className="wrap py-16 md:py-20">
        <h2 className="mb-8 text-[clamp(1.7rem,3vw,2.4rem)]">{t.relations.areas}</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 0.07}>
              <article className="card h-full overflow-hidden">
                <div className="aspect-[16/9]"><Img src={a.image} alt={pick(a, 'title', locale)} sizes="(max-width:640px) 100vw, 33vw" className="h-full w-full" /></div>
                <div className="p-6">
                  <h3 className="text-xl">{pick(a, 'title', locale)}</h3>
                  <p className="mt-2 text-[15px] text-papyrus/80">{pick(a, 'summary', locale)}</p>
                  <div className="mt-3"><Credit src={a.image} locale={locale} /></div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Sources sources={allSources} locale={locale} />
      </section>
    </>
  );
}

