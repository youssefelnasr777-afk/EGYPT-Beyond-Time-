import type { Metadata } from 'next';
import { getDict, pick } from '@/lib/i18n';
import { getCollection } from '@/lib/data';
import { pageMeta } from '@/lib/seo';
import { resolveLocale, type LP } from '@/lib/page';
import { PageHero } from '@/components/ui';
import { CultureClient } from '@/components/CultureClient';

export const revalidate = 3600;
export async function generateMetadata({ params }: LP): Promise<Metadata> {
  const l = await resolveLocale(params);
  const t = getDict(l);
  return pageMeta(l, '/culture', t.culture.title, t.culture.lead, 'khankhalili');
}

export default async function CulturePage({ params }: LP) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  const items = (await getCollection('culture')).map((c) => ({ slug: c.slug, category: c.category, image: c.image, title: pick(c, 'title', locale), summary: pick(c, 'summary', locale), sources: c.sources }));
  return (
    <>
      <PageHero title={t.culture.title} lead={t.culture.lead} image="khankhalili" locale={locale} />
      <CultureClient items={items} t={t} locale={locale} />
    </>
  );
}
