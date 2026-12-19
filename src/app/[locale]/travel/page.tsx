import Link from 'next/link';
import type { Metadata } from 'next';
import { getDict } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';
import { resolveLocale, type LP } from '@/lib/page';
import { PageHero } from '@/components/ui';
import { Reveal } from '@/components/Reveal';
import { Icon } from '@/components/Icon';

export async function generateMetadata({ params }: LP): Promise<Metadata> {
  const l = await resolveLocale(params);
  const t = getDict(l);
  return pageMeta(l, '/travel', t.travel.title, t.travel.lead, 'felucca');
}

const TOOLS = [
  ['places', 'pin'], ['tickets', 'ticket'], ['planner', 'calendar'], ['budget', 'wallet'], ['guide', 'book'], ['map', 'route'],
] as const;

export default async function TravelHub({ params }: LP) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  return (
    <>
      <PageHero title={t.travel.title} lead={t.travel.lead} image="felucca" locale={locale} kicker="PLAN YOUR EGYPT TRIP" />
      <section className="wrap py-14 md:py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map(([k, icon], i) => (
            <Reveal key={k} delay={(i % 3) * 0.07}>
              <Link href={`/${locale}/travel/${k}`} className="card card-hover group flex h-full flex-col p-7">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-gold-light to-gold-dark text-navy-950"><Icon name={icon} size={26} /></span>
                <p className="mt-5 text-xs font-semibold text-gold-light">{String(i + 1).padStart(2, '0')}</p>
                <h2 className="mt-1 text-2xl">{t.travel.tools[k]}</h2>
                <p className="mt-2 flex-1 text-papyrus/75">{t.travel.toolsDesc[k]}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-gold-light">{t.common.learnMore}<Icon name="arrow" size={18} className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
