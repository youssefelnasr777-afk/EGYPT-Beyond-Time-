import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';
import { getCollection, getPlaces } from '@/lib/data';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [civ, places] = await Promise.all([getCollection('civilization'), getPlaces()]);
  const paths = [
    '', '/civilization', '/timeline', '/culture', '/map', '/modern-egypt', '/egypt-saudi', '/gallery', '/challenge', '/egybot', '/sources',
    '/travel', '/travel/places', '/travel/tickets', '/travel/planner', '/travel/budget', '/travel/guide', '/travel/map',
    ...civ.map((c) => `/civilization/${c.slug}`),
    ...places.map((p) => `/travel/places/${p.slug}`),
  ];
  const now = new Date();
  return paths.flatMap((p) =>
    (['ar', 'en'] as const).map((l) => ({
      url: `${SITE_URL}/${l}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: p === '' ? 1 : p.split('/').length > 2 ? 0.6 : 0.8,
      alternates: { languages: { ar: `${SITE_URL}/ar${p}`, en: `${SITE_URL}/en${p}` } },
    })),
  );
}
