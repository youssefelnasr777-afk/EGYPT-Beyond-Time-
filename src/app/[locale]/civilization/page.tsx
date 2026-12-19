import Link from 'next/link';
import type { Metadata } from 'next';
import { getDict, pick } from '@/lib/i18n';
import { getCollection } from '@/lib/data';
import { pageMeta } from '@/lib/seo';
import { resolveLocale, type LP } from '@/lib/page';
import { Img, PageHero } from '@/components/ui';
import { Reveal } from '@/components/Reveal';
import { Icon } from '@/components/Icon';
import { Cartouche } from '@/components/Cartouche';

export const revalidate = 3600;
export async function generateMetadata({ params }: LP): Promise<Metadata> {
  const l = await resolveLocale(params);
  const t = getDict(l);
  return pageMeta(l, '/civilization', t.civ.title, t.civ.lead, 'karnak');
}

export default async function CivilizationPage({ params }: LP) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  const topics = await getCollection('civilization');
  const [first, ...rest] = topics;
  return (
    <>
      <PageHero title={t.civ.title} lead={t.civ.lead} image="karnak" locale={locale} />
      <section className="wrap py-16 md:py-24">
        {first && (
          <Reveal>
            <Link href={`/${locale}/civilization/${first.slug}`} className="card card-hover group grid overflow-hidden md:grid-cols-[1.2fr_1fr]">
              <div className="aspect-[16/10] overflow-hidden md:aspect-auto"><Img src={first.image} alt={pick(first, 'title', locale)} className="h-full w-full transition-transform duration-700 group-hover:scale-105" /></div>
              <div className="flex flex-col justify-center p-8 md:p-10">
                <p className="text-sm font-semibold text-gold-light">01</p>
                <h2 className="mt-2 text-3xl md:text-4xl">{pick(first, 'title', locale)}</h2>
                <p className="mt-2 text-gold-light/90">{pick(first, 'subtitle', locale)}</p>
                <p className="mt-4 text-papyrus/80">{pick(first, 'summary', locale)}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-gold-light">{t.common.readMore}<Icon name="arrow" size={18} className="rtl:rotate-180" /></span>
              </div>
            </Link>
          </Reveal>
        )}
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 0.07}>
              <Link href={`/${locale}/civilization/${c.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
                <div className="aspect-[16/10] overflow-hidden"><Img src={c.image} alt={pick(c, 'title', locale)} sizes="(max-width:640px) 100vw, 33vw" className="h-full w-full transition-transform duration-700 group-hover:scale-105" /></div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm font-semibold text-gold-light">{String(i + 2).padStart(2, '0')}</p>
                  <h2 className="mt-1 text-2xl">{pick(c, 'title', locale)}</h2>
                  <p className="mt-3 flex-1 text-sm text-papyrus/75">{pick(c, 'summary', locale)}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold-light">{t.common.readMore}<Icon name="arrow" size={16} className="rtl:rotate-180" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="light-section py-16 md:py-24" id="cartouche">
        <div className="wrap"><Cartouche locale={locale} t={t} /></div>
      </section>
    </>
  );
}
