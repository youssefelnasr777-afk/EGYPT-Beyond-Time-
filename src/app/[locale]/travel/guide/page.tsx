import type { Metadata } from 'next';
import { getDict, pick } from '@/lib/i18n';
import { getCollection } from '@/lib/data';
import { pageMeta } from '@/lib/seo';
import { resolveLocale, type LP } from '@/lib/page';
import { PageHero, Crumbs, Markdown } from '@/components/ui';
import { Icon } from '@/components/Icon';

export const revalidate = 3600;
export async function generateMetadata({ params }: LP): Promise<Metadata> {
  const l = await resolveLocale(params);
  const t = getDict(l);
  return pageMeta(l, '/travel/guide', t.guide.title, t.guide.lead, 'nile');
}
const ICON: Record<string, string> = { route: 'route', wallet: 'wallet', sun: 'sun', heart: 'heart', passport: 'passport', shield: 'shield', chat: 'chat' };

export default async function GuidePage({ params }: LP) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  const items = await getCollection('guide');
  return (
    <>
      <PageHero title={t.guide.title} lead={t.guide.lead} image="nile" locale={locale}>
        <div className="mt-6"><Crumbs items={[{ href: `/${locale}/travel`, label: t.nav.travel }, { label: t.travel.tools.guide }]} /></div>
      </PageHero>
      <div className="wrap grid grid-cols-1 gap-10 py-12 md:py-16 lg:grid-cols-[240px_minmax(0,1fr)]">
        <nav aria-label={t.guide.title} className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <ul className="no-scrollbar flex gap-2 overflow-x-auto lg:flex-col">
            {items.map((g) => <li key={g.slug} className="shrink-0"><a href={`#${g.slug}`} className="chip w-full lg:justify-start"><Icon name={ICON[g.category] ?? 'sparkle'} size={16} />{pick(g, 'title', locale)}</a></li>)}
          </ul>
        </nav>
        <div className="min-w-0 space-y-6">
          {items.map((g) => (
            <section key={g.slug} id={g.slug} className="card scroll-mt-24 p-6 md:p-8">
              <h2 className="mb-4 flex items-center gap-3 text-2xl"><span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/15 text-gold-light"><Icon name={ICON[g.category] ?? 'sparkle'} size={22} /></span>{pick(g, 'title', locale)}</h2>
              <Markdown text={pick(g, 'body', locale)} />
              {g.sources.length > 0 && <div className="mt-2 flex flex-wrap gap-3 text-sm">{g.sources.map((s) => <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-gold-light hover:underline"><Icon name="external" size={14} />{s.title}</a>)}</div>}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
