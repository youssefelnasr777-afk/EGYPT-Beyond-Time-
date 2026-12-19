import type { Metadata } from 'next';
import { getDict, pick } from '@/lib/i18n';
import { getPlaces } from '@/lib/data';
import { pageMeta } from '@/lib/seo';
import { resolveLocale, type LP } from '@/lib/page';
import { PageHero, Crumbs } from '@/components/ui';
import { TouristMap } from '@/components/EgyptMap';

export const revalidate = 3600;
export async function generateMetadata({ params }: LP): Promise<Metadata> {
  const l = await resolveLocale(params);
  const t = getDict(l);
  return pageMeta(l, '/travel/map', t.tmap.title, t.tmap.lead);
}

export default async function TouristMapPage({ params }: LP) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  const places = (await getPlaces()).map((p) => ({ slug: p.slug, name: pick(p, 'name', locale), summary: pick(p, 'summary', locale), category: p.category, image: p.image, lat: p.lat, lng: p.lng }));
  return (
    <>
      <PageHero title={t.tmap.title} lead={t.tmap.lead} locale={locale}>
        <div className="mt-6"><Crumbs items={[{ href: `/${locale}/travel`, label: t.nav.travel }, { label: t.travel.tools.map }]} /></div>
      </PageHero>
      <section className="wrap py-10 md:py-14"><TouristMap places={places} t={t} locale={locale} /></section>
    </>
  );
}
