import type { Metadata } from 'next';
import { getDict, pick } from '@/lib/i18n';
import { getCollection } from '@/lib/data';
import { pageMeta } from '@/lib/seo';
import { resolveLocale, type LP } from '@/lib/page';
import { PageHero } from '@/components/ui';
import { TimelineClient, type Era } from '@/components/TimelineClient';

export const revalidate = 3600;
export async function generateMetadata({ params }: LP): Promise<Metadata> {
  const l = await resolveLocale(params);
  const t = getDict(l);
  return pageMeta(l, '/timeline', t.timeline.title, t.timeline.lead, 'abusimbel');
}

export default async function TimelinePage({ params }: LP) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  const items = await getCollection('timeline');
  const eras: Era[] = items.map((e) => ({
    slug: e.slug, category: e.category, image: e.image, title: pick(e, 'title', locale), range: pick(e, 'subtitle', locale), summary: pick(e, 'summary', locale),
    events: ((e.data as { events?: { year: string; ar: string; en: string }[] }).events ?? []).map((ev) => {
      const [yAr, yEn] = ev.year.split('|').map((s) => s.trim());
      return { year: locale === 'ar' ? yAr : yEn ?? yAr, text: locale === 'ar' ? ev.ar : ev.en };
    }),
  }));
  return (
    <>
      <PageHero title={t.timeline.title} lead={t.timeline.lead} image="abusimbel" locale={locale} />
      <TimelineClient eras={eras} t={t} locale={locale} />
    </>
  );
}
