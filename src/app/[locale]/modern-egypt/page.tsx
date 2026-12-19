import type { Metadata } from 'next';
import { getDict, pick } from '@/lib/i18n';
import { getCollection } from '@/lib/data';
import { pageMeta } from '@/lib/seo';
import { resolveLocale, type LP } from '@/lib/page';
import { Img, PageHero, Credit } from '@/components/ui';
import { Reveal } from '@/components/Reveal';
import { Icon } from '@/components/Icon';

export const revalidate = 3600;
export async function generateMetadata({ params }: LP): Promise<Metadata> {
  const l = await resolveLocale(params);
  const t = getDict(l);
  return pageMeta(l, '/modern-egypt', t.modern.title, t.modern.lead, 'iconictower');
}

const ORDER = ['culture', 'cities', 'infrastructure', 'achievements'] as const;

export default async function ModernPage({ params }: LP) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  const items = await getCollection('modern');
  return (
    <>
      <PageHero title={t.modern.title} lead={t.modern.lead} image="iconictower" locale={locale} />
      {ORDER.map((cat, ci) => {
        const group = items.filter((i) => i.category === cat);
        if (!group.length) return null;
        return (
          <section key={cat} className={ci % 2 ? 'light-section py-16 md:py-20' : 'py-16 md:py-20'}>
            <div className="wrap">
              <h2 className={`mb-8 text-[clamp(1.7rem,3vw,2.4rem)] ${ci % 2 ? 'text-navy-900' : ''}`}>{t.modern.cats[cat]}</h2>
              <div className="grid gap-5 md:grid-cols-2">
                {group.map((m, i) => {
                  const stat = (m.data as { stat?: { value: string; ar: string; en: string } }).stat;
                  return (
                    <Reveal key={m.slug} delay={(i % 2) * 0.08}>
                      <article className="card grid h-full overflow-hidden sm:grid-cols-[200px_1fr]">
                        <div className="relative min-h-[180px]"><Img src={m.image} alt={pick(m, 'title', locale)} sizes="(max-width:640px) 100vw, 200px" className="absolute inset-0 h-full w-full" label={pick(m, 'title', locale)} /></div>
                        <div className="flex flex-col p-6">
                          <h3 className="text-xl">{pick(m, 'title', locale)}</h3>
                          {stat && (
                            <p className="mt-3 flex items-baseline gap-2"><span className={`font-[Cinzel] text-2xl font-bold ${ci % 2 ? 'text-gold-dark' : 'text-gold-light'}`} dir="ltr">{stat.value}</span><span className="text-xs opacity-70">{locale === 'ar' ? stat.ar : stat.en}</span></p>
                          )}
                          <p className="mt-3 flex-1 text-[15px] opacity-85">{pick(m, 'summary', locale)}</p>
                          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                            {m.sources.map((s) => <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 hover:underline ${ci % 2 ? 'text-gold-dark' : 'text-gold-light'}`}><Icon name="external" size={12} />{s.title.split(' — ')[0]}</a>)}
                          </div>
                          {m.image && <div className="mt-2"><Credit src={m.image} locale={locale} /></div>}
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}
      <p className="wrap pb-14 pt-4 text-center text-sm text-papyrus/60">{t.modern.note}</p>
    </>
  );
}
