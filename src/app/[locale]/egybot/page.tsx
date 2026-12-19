import type { Metadata } from 'next';
import { getDict } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';
import { resolveLocale } from '@/lib/page';
import { PageHero } from '@/components/ui';
import { Chat } from '@/components/Chat';
import { Icon } from '@/components/Icon';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const l = await resolveLocale(params);
  const t = getDict(l);
  return pageMeta(l, '/egybot', t.bot.title, t.bot.lead, 'hieroglyphs');
}

export default async function EgyBotPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  const caps = locale === 'ar'
    ? ['التاريخ والحضارة', 'الأماكن والتذاكر بأسعار موثقة', 'تخطيط الرحلات حسب الوقت والميزانية', 'الثقافة والعادات والأكلات', 'يجيب بالعربية والإنجليزية', 'يعترف عندما لا يعرف']
    : ['History & civilization', 'Places and verified ticket prices', 'Trip planning for your time and budget', 'Culture, customs and food', 'Answers in Arabic and English', 'Says so when it isn’t sure'];
  return (
    <>
      <PageHero title={t.bot.title} lead={t.bot.lead} image="hieroglyphs" locale={locale} kicker="ASK EGYPT AI" />
      <section className="wrap grid gap-8 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="card overflow-hidden">
          <Chat locale={locale} t={t} promptFromUrl />
        </div>
        <aside className="space-y-4">
          <div className="card p-6">
            <h2 className="mb-4 text-lg text-gold-light">EgyBot</h2>
            <ul className="space-y-3 text-sm">{caps.map((c) => <li key={c} className="flex gap-2"><Icon name="check" size={18} className="shrink-0 text-gold" />{c}</li>)}</ul>
          </div>
          <p className="flex gap-2 text-xs text-papyrus/60"><Icon name="lock" size={16} className="shrink-0" />{locale === 'ar' ? 'تتم المحادثة عبر خادم آمن، ولا نحفظ محادثاتك.' : 'Chats go through a secure server; we don’t store your conversations.'}</p>
        </aside>
      </section>
    </>
  );
}
