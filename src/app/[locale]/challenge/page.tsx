import type { Metadata } from 'next';
import { getDict } from '@/lib/i18n';
import { getQuiz } from '@/lib/data';
import { pageMeta } from '@/lib/seo';
import { resolveLocale, type LP } from '@/lib/page';
import { PageHero } from '@/components/ui';
import { Quiz, type Q } from '@/components/Quiz';

export const revalidate = 3600;
export async function generateMetadata({ params }: LP): Promise<Metadata> {
  const l = await resolveLocale(params);
  const t = getDict(l);
  return pageMeta(l, '/challenge', t.quiz.title, t.quiz.lead, 'tutmask');
}

export default async function ChallengePage({ params }: LP) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  const qs: Q[] = (await getQuiz()).map((q) => ({
    id: q.id, level: q.level as Q['level'], type: q.type as Q['type'],
    q: locale === 'ar' ? q.questionAr : q.questionEn,
    options: q.options.map((o) => (locale === 'ar' ? o.ar : o.en)),
    correct: q.correctIndex,
    ex: locale === 'ar' ? q.explanationAr : q.explanationEn,
  }));
  return (
    <>
      <PageHero title={t.quiz.title} lead={t.quiz.lead} image="tutmask" locale={locale} kicker="EGYPT CHALLENGE" />
      <section className="wrap py-10 md:py-14"><Quiz questions={qs} t={t} locale={locale} /></section>
    </>
  );
}
