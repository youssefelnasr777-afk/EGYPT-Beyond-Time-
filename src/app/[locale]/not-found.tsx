'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getDict } from '@/lib/i18n';

export default function NotFound() {
  const locale = usePathname()?.startsWith('/en') ? 'en' : 'ar';
  const t = getDict(locale);
  return (
    <section className="wrap flex min-h-[70vh] flex-col items-center justify-center pt-24 text-center">
      <p className="font-[Cinzel] text-8xl font-bold"><span className="gold-text">404</span></p>
      <h1 className="mt-4 text-3xl">{t.common.notFoundTitle}</h1>
      <p className="mt-3 max-w-md text-papyrus/75">{t.common.notFoundText}</p>
      <Link href={`/${locale}`} className="btn btn-gold mt-8">{t.common.backHome}</Link>
    </section>
  );
}
