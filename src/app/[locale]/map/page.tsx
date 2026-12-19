import type { Metadata } from 'next';
import { getDict, pick } from '@/lib/i18n';
import { getCollection, getPlaces } from '@/lib/data';
import { pageMeta } from '@/lib/seo';
import { resolveLocale, type LP } from '@/lib/page';
import { PageHero } from '@/components/ui';
import { GovernorateMap, type Gov } from '@/components/EgyptMap';

export const revalidate = 3600;
export async function generateMetadata({ params }: LP): Promise<Metadata> {
  const l = await resolveLocale(params);
  const t = getDict(l);
  return pageMeta(l, '/map', t.map.title, t.map.lead, 'nile');
}

export default async function MapPage({ params }: LP) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  const [items, places] = await Promise.all([getCollection('governorate'), getPlaces()]);
  const govs: Gov[] = items.map((g) => {
    const d = g.data as { landmarks?: { ar: string; en: string }[]; places?: string[] };
    return {
      id: g.slug, name: pick(g, 'title', locale), capital: pick(g, 'subtitle', locale), summary: pick(g, 'summary', locale), image: g.image, region: g.category,
      landmarks: (d.landmarks ?? []).map((l) => (locale === 'ar' ? l.ar : l.en)), places: d.places ?? [],
    };
  });
  const placeNames = Object.fromEntries(places.map((p) => [p.slug, pick(p, 'name', locale)]));
  return (
    <>
      <PageHero title={t.map.title} lead={t.map.lead} locale={locale} />
      <section className="wrap py-10 md:py-14"><GovernorateMap govs={govs} t={t} locale={locale} placeNames={placeNames} /></section>
    </>
  );
}
