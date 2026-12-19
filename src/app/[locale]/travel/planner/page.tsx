import type { Metadata } from 'next';
import { getDict } from '@/lib/i18n';
import { getPlaces, getPrices, getSetting, toClientPlace, toClientPrice, type ExchangeRates, type TravelCosts } from '@/lib/data';
import { pageMeta } from '@/lib/seo';
import { resolveLocale, type LP } from '@/lib/page';
import { PageHero, Crumbs } from '@/components/ui';
import { PlannerClient } from '@/components/PlannerClient';
import { CITIES } from '@/content/places';

export const revalidate = 3600;
export async function generateMetadata({ params }: LP): Promise<Metadata> {
  const l = await resolveLocale(params);
  const t = getDict(l);
  return pageMeta(l, '/travel/planner', t.planner.title, t.planner.lead, 'hatshepsuttemple');
}

export default async function PlannerPage({ params }: LP) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  const [places, prices, costs, rates] = await Promise.all([getPlaces(), getPrices(), getSetting('travel_costs'), getSetting('exchange_rates')]);
  return (
    <>
      <PageHero title={t.planner.title} lead={t.planner.lead} image="hatshepsuttemple" locale={locale}>
        <div className="mt-6"><Crumbs items={[{ href: `/${locale}/travel`, label: t.nav.travel }, { label: t.travel.tools.planner }]} /></div>
      </PageHero>
      <PlannerClient places={places.map(toClientPlace)} prices={prices.map(toClientPrice)} cities={CITIES} costs={costs as TravelCosts} rates={rates as ExchangeRates} t={t} locale={locale} />
    </>
  );
}
