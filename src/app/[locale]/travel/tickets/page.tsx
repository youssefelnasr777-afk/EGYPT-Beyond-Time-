import type { Metadata } from 'next';
import { getDict } from '@/lib/i18n';
import { getPlaces, getPrices, getSetting, toClientPrice, type ExchangeRates } from '@/lib/data';
import { pageMeta } from '@/lib/seo';
import { resolveLocale, type LP } from '@/lib/page';
import { PageHero, Crumbs } from '@/components/ui';
import { TicketsClient } from '@/components/TicketsClient';

export const revalidate = 3600;
export async function generateMetadata({ params }: LP): Promise<Metadata> {
  const l = await resolveLocale(params);
  const t = getDict(l);
  return pageMeta(l, '/travel/tickets', t.tickets.title, t.tickets.lead, 'karnak');
}

export default async function TicketsPage({ params }: LP) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  const [places, prices, rates] = await Promise.all([getPlaces(), getPrices(), getSetting('exchange_rates')]);
  const names = Object.fromEntries(places.map((p) => [p.slug, { ar: p.nameAr, en: p.nameEn }]));
  return (
    <>
      <PageHero title={t.tickets.title} lead={t.tickets.lead} image="karnak" locale={locale}>
        <div className="mt-6"><Crumbs items={[{ href: `/${locale}/travel`, label: t.nav.travel }, { label: t.travel.tools.tickets }]} /></div>
      </PageHero>
      <TicketsClient prices={prices.map(toClientPrice)} names={names} rates={rates as ExchangeRates} t={t} locale={locale} />
    </>
  );
}
