import type { Metadata } from 'next';
import { getDict } from '@/lib/i18n';
import { getPlaces, toClientPlace } from '@/lib/data';
import { pageMeta } from '@/lib/seo';
import { resolveLocale, type LP } from '@/lib/page';
import { PageHero, Crumbs } from '@/components/ui';
import { PlacesExplorer } from '@/components/PlacesExplorer';
import { CITIES } from '@/content/places';

export const revalidate = 3600;
export async function generateMetadata({ params }: LP): Promise<Metadata> {
  const l = await resolveLocale(params);
  const t = getDict(l);
  return pageMeta(l, '/travel/places', t.travel.tools.places, t.travel.toolsDesc.places, 'luxortemple');
}

export default async function PlacesPage({ params }: LP) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  const places = (await getPlaces()).map(toClientPlace);
  return (
    <>
      <PageHero title={t.travel.tools.places} lead={t.travel.toolsDesc.places} image="luxortemple" locale={locale}>
        <div className="mt-6"><Crumbs items={[{ href: `/${locale}/travel`, label: t.nav.travel }, { label: t.travel.tools.places }]} /></div>
      </PageHero>
      <PlacesExplorer places={places} cities={CITIES} t={t} locale={locale} />
    </>
  );
}
