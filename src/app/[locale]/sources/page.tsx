import type { Metadata } from 'next';
import { getDict } from '@/lib/i18n';
import { getCollection, getPrices } from '@/lib/data';
import { pageMeta } from '@/lib/seo';
import { resolveLocale, type LP } from '@/lib/page';
import { PageHero } from '@/components/ui';
import { IMAGES } from '@/content/images';
import { Icon } from '@/components/Icon';

export const revalidate = 3600;
export async function generateMetadata({ params }: LP): Promise<Metadata> {
  const l = await resolveLocale(params);
  const t = getDict(l);
  return pageMeta(l, '/sources', t.sources.title, t.sources.lead);
}

export default async function SourcesPage({ params }: LP) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  const cols = ['civilization', 'timeline', 'culture', 'modern', 'relations', 'guide'];
  const [lists, prices] = await Promise.all([Promise.all(cols.map((c) => getCollection(c))), getPrices()]);
  const src = new Map<string, string>();
  for (const it of lists.flat()) for (const s of it.sources) src.set(s.url, s.title);
  for (const p of prices) src.set(p.sourceUrl, p.sourceName);
  const imgs = Object.entries(IMAGES).sort((a, b) => a[1].author.localeCompare(b[1].author));
  return (
    <>
      <PageHero title={t.sources.title} lead={t.sources.lead} locale={locale} />
      <section className="wrap py-12">
        <h2 className="mb-5 text-2xl">{t.sources.content}</h2>
        <ul className="grid gap-2 md:grid-cols-2">
          {[...src.entries()].map(([url, title]) => (
            <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="card flex items-start gap-2 p-3 text-sm hover:border-gold/60"><Icon name="external" size={15} className="mt-0.5 shrink-0 text-gold" /><span>{title}</span></a></li>
          ))}
        </ul>
        <h2 className="mb-2 mt-12 text-2xl">{t.sources.images}</h2>
        <p className="mb-5 text-sm text-papyrus/70">{t.sources.imagesNote}</p>
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-gold/20 text-papyrus/70"><th className="p-3 text-start font-medium">{t.common.photo}</th><th className="p-3 text-start font-medium">{t.sources.author}</th><th className="p-3 text-start font-medium">{t.sources.license}</th></tr></thead>
            <tbody>
              {imgs.map(([k, m]) => (
                <tr key={k} className="border-b border-gold/10">
                  <td className="p-3"><a href={m.page} target="_blank" rel="noopener noreferrer" className="text-gold-light hover:underline" dir="ltr">{decodeURIComponent(m.page.split('File:')[1] ?? k).replace(/_/g, ' ')}</a></td>
                  <td className="p-3">{m.author}</td>
                  <td className="p-3 whitespace-nowrap">{m.license}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-xs text-papyrus/55">{locale === 'ar' ? 'الخريطة مبنية على بيانات Natural Earth (ملكية عامة) وفق الحدود الرسمية لجمهورية مصر العربية.' : 'Maps are built from Natural Earth data (public domain) following the Arab Republic of Egypt’s official boundaries.'}</p>
      </section>
    </>
  );
}
