import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDict, pick } from '@/lib/i18n';
import { getPlace, getPlaces, getPrices, toClientPrice } from '@/lib/data';
import { pageMeta, SITE_URL } from '@/lib/seo';
import { resolveLocale, type LSP } from '@/lib/page';
import { Crumbs, Img, Credit, PageHero, JsonLd } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { PlacePrices } from '@/components/PriceTable';
import { CITIES } from '@/content/places';
import { resolveImage } from '@/content/images';

export const revalidate = 3600;
export async function generateStaticParams() {
  return (await getPlaces()).flatMap((p) => ['ar', 'en'].map((locale) => ({ locale, slug: p.slug })));
}
export async function generateMetadata({ params }: LSP): Promise<Metadata> {
  const l = await resolveLocale(params);
  const { slug } = await params;
  const p = await getPlace(slug);
  if (!p) return {};
  return pageMeta(l, `/travel/places/${slug}`, pick(p, 'name', l), pick(p, 'summary', l), p.image);
}

export default async function PlacePage({ params }: LSP) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const t = getDict(locale);
  const [p, all, prices] = await Promise.all([getPlace(slug), getPlaces(), getPrices()]);
  if (!p) notFound();
  const rows = prices.filter((r) => r.placeSlug === slug).map(toClientPrice);
  const nearby = all.filter((x) => x.city === p.city && x.slug !== slug).slice(0, 3);
  const name = pick(p, 'name', locale);
  const img = resolveImage(p.image);

  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'TouristAttraction', name, description: pick(p, 'summary', locale), url: `${SITE_URL}/${locale}/travel/places/${slug}`, geo: { '@type': 'GeoCoordinates', latitude: p.lat, longitude: p.lng }, image: img?.src, address: { '@type': 'PostalAddress', addressCountry: 'EG' } }} />
      <PageHero title={name} lead={pick(p, 'summary', locale)} image={p.image} locale={locale} kicker={`${t.travel.cats[p.category as keyof typeof t.travel.cats]} · ${locale === 'ar' ? CITIES[p.city]?.ar : CITIES[p.city]?.en}`}>
        <div className="mt-6"><Crumbs items={[{ href: `/${locale}/travel`, label: t.nav.travel }, { href: `/${locale}/travel/places`, label: t.travel.tools.places }, { label: name }]} /></div>
      </PageHero>
      <section className="wrap grid gap-8 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0 space-y-8">
          <p className="text-lg leading-relaxed text-papyrus/90">{pick(p, 'description', locale)}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="card p-5"><p className="flex items-center gap-2 text-sm font-semibold text-gold-light"><Icon name="clock" size={18} />{t.travel.hours}</p><p className="mt-2 text-papyrus/85">{pick(p, 'hours', locale)}</p></div>
            <div className="card p-5"><p className="flex items-center gap-2 text-sm font-semibold text-gold-light"><Icon name="calendar" size={18} />{t.travel.duration}</p><p className="mt-2 text-papyrus/85">{p.visitHours} {t.travel.hoursUnit}</p></div>
            <div className="card p-5 sm:col-span-2"><p className="flex items-center gap-2 text-sm font-semibold text-gold-light"><Icon name="sparkle" size={18} />{t.travel.tips}</p><p className="mt-2 text-papyrus/85">{pick(p, 'tips', locale)}</p></div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Icon name="pin" size={18} />{t.common.openInMaps}</a>
            <Link href={`/${locale}/travel/planner?city=${p.city}`} className="btn btn-ghost"><Icon name="calendar" size={18} />{t.travel.addToPlan}</Link>
          </div>
          {nearby.length > 0 && (
            <div>
              <h2 className="mb-4 text-2xl">{locale === 'ar' ? 'قريب من هنا' : 'Nearby'}</h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {nearby.map((n) => (
                  <Link key={n.slug} href={`/${locale}/travel/places/${n.slug}`} className="card card-hover group overflow-hidden">
                    <div className="aspect-[4/3] overflow-hidden"><Img src={n.image} alt={pick(n, 'name', locale)} sizes="(max-width:640px) 100vw, 25vw" className="h-full w-full transition-transform duration-700 group-hover:scale-105" label={pick(n, 'name', locale)} /></div>
                    <p className="p-3 font-display">{pick(n, 'name', locale)}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            <h2 className="mb-3 flex items-center gap-2 text-lg text-gold-light"><Icon name="ticket" size={20} />{t.travel.tickets}</h2>
            {rows.length ? <PlacePrices rows={rows} t={t} locale={locale} /> : <p className="text-sm text-papyrus/70">{t.travel.noPrices}</p>}
            {p.ticketUrl && <a href={p.ticketUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-5 w-full">{t.travel.bookOfficial}<Icon name="external" size={16} /></a>}
          </div>
          {img && <div className="px-1"><Credit src={p.image} locale={locale} /></div>}
        </aside>
      </section>
    </>
  );
}
