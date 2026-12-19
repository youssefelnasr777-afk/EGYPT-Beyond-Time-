import type { Metadata } from 'next';
import { getDict } from '@/lib/i18n';
import { getPlaces, getPrices, getSetting, toClientPlace, toClientPrice, type ExchangeRates, type TravelCosts } from '@/lib/data';
import { pageMeta } from '@/lib/seo';
import { resolveLocale, type LP } from '@/lib/page';
import { PageHero, Crumbs } from '@/components/ui';
import { BudgetClient } from '@/components/BudgetClient';

export const revalidate = 3600;
export async function generateMetadata({ params }: LP): Promise<Metadata> {
  const l = await resolveLocale(params);
  const t = getDict(l);
  return pageMeta(l, '/travel/budget', t.budget.title, t.budget.lead, 'aswan');
}

export default async function BudgetPage({ params }: LP) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  const [places, prices, costs, rates] = await Promise.all([getPlaces(), getPrices(), getSetting('travel_costs'), getSetting('exchange_rates')]);
  const priced = new Set(prices.map((p) => p.placeSlug));
  return (
    <>
      <PageHero title={t.budget.title} lead={t.budget.lead} image="aswan" locale={locale}>
        <div className="mt-6"><Crumbs items={[{ href: `/${locale}/travel`, label: t.nav.travel }, { label: t.travel.tools.budget }]} /></div>
      </PageHero>
      <BudgetClient places={places.filter((p) => priced.has(p.slug)).map(toClientPlace)} prices={prices.map(toClientPrice)} costs={costs as TravelCosts} rates={rates as ExchangeRates} t={t} locale={locale} />
    </>
  );
}
