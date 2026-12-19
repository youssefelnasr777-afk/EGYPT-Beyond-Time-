import type { Metadata, Viewport } from 'next';
import '@fontsource/reem-kufi/600.css';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/cinzel/500.css';
import '@fontsource/cinzel/700.css';
import '@fontsource/inter/400.css';
import '../globals.css';
import { SITE_URL } from '@/lib/seo';
import { Analytics } from '@vercel/analytics/next';

export const viewport: Viewport = { themeColor: '#08112a', width: 'device-width', initialScale: 1 };
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'EGYPT – Beyond Time | مصر.. حضارة تتجاوز الزمن',
  description: 'An interactive bilingual journey through Egypt’s civilization, history, culture and tourism. رحلة تفاعلية عبر حضارة مصر وتاريخها وثقافتها وسياحتها.',
  alternates: { canonical: `${SITE_URL}/`, languages: { ar: `${SITE_URL}/ar`, en: `${SITE_URL}/en`, 'x-default': `${SITE_URL}/` } },
  icons: { icon: '/icon.svg' },
};

export default function SplashLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
