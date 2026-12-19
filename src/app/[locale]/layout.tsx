import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import '@fontsource/reem-kufi/400.css';
import '@fontsource/reem-kufi/600.css';
import '@fontsource/reem-kufi/700.css';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/cinzel/500.css';
import '@fontsource/cinzel/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '../globals.css';
import { LOCALES, dirOf, getDict, isLocale } from '@/lib/i18n';
import { SITE_URL } from '@/lib/seo';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { EgyBotWidget } from '@/components/EgyBotWidget';
import { Analytics } from '@vercel/analytics/next';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: '#08112a', width: 'device-width', initialScale: 1 };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${t.brand} | ${t.tagline}`, template: `%s | ${t.brand}` },
    description: t.home.intro,
    authors: [{ name: t.footer.author }],
    creator: t.footer.author,
    icons: { icon: '/icon.svg' },
    manifest: '/manifest.webmanifest',
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  return (
    <html lang={locale} dir={dirOf(locale)}>
      <body>
        <Header locale={locale} t={t} />
        <main id="main">{children}</main>
        <Footer locale={locale} t={t} />
        <EgyBotWidget locale={locale} t={t} />
        <Analytics />
      </body>
    </html>
  );
}
