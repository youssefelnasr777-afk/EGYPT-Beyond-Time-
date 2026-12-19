import type { Metadata } from 'next';
import type { Locale } from './i18n';
import { resolveImage } from '@/content/images';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');

/** Builds page metadata with canonical + hreflang alternates for both languages. */
export function pageMeta(locale: Locale, path: string, title: string, description: string, image?: string): Metadata {
  const p = path === '/' ? '' : path;
  const img = resolveImage(image);
  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/${locale}${p}`,
      languages: { ar: `${SITE_URL}/ar${p}`, en: `${SITE_URL}/en${p}`, 'x-default': `${SITE_URL}/` },
    },
    openGraph: {
      title, description, url: `${SITE_URL}/${locale}${p}`, siteName: 'EGYPT – Beyond Time', locale: locale === 'ar' ? 'ar_EG' : 'en_US', type: 'website',
      images: img ? [{ url: img.src, width: img.w, height: img.h, alt: title }] : undefined,
    },
    twitter: { card: 'summary_large_image', title, description, images: img ? [img.src] : undefined },
  };
}
