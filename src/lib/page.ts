import type { Locale } from './i18n';
import { isLocale } from './i18n';
import { notFound } from 'next/navigation';

export type LP = { params: Promise<{ locale: string }> };
export type LSP = { params: Promise<{ locale: string; slug: string }> };

export async function resolveLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}
