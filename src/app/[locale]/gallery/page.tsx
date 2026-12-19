import type { Metadata } from 'next';
import { getDict, pick } from '@/lib/i18n';
import { getCollection } from '@/lib/data';
import { pageMeta } from '@/lib/seo';
import { resolveLocale, type LP } from '@/lib/page';
import { PageHero } from '@/components/ui';
import { GalleryClient } from '@/components/GalleryClient';

export const revalidate = 3600;
export async function generateMetadata({ params }: LP): Promise<Metadata> {
  const l = await resolveLocale(params);
  const t = getDict(l);
  return pageMeta(l, '/gallery', t.gallery.title, t.gallery.lead, 'philae');
}

export default async function GalleryPage({ params }: LP) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  const items = (await getCollection('gallery')).map((g) => ({ slug: g.slug, image: g.image, category: g.category, title: pick(g, 'title', locale) }));
  return (
    <>
      <PageHero title={t.gallery.title} lead={t.gallery.lead} image="philae" locale={locale} />
      <GalleryClient items={items} t={t} locale={locale} />
    </>
  );
}
