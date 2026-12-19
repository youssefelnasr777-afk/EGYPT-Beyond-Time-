import 'server-only';
import { unstable_cache } from 'next/cache';
import { and, asc, eq } from 'drizzle-orm';
import { db, schema } from '@/db';

export type ContentItem = typeof schema.contentItems.$inferSelect;
export type Place = typeof schema.places.$inferSelect;
export type TicketPrice = typeof schema.ticketPrices.$inferSelect;
export type QuizQuestion = typeof schema.quizQuestions.$inferSelect;

export const TAGS = { content: 'content', places: 'places', prices: 'prices', quiz: 'quiz', settings: 'settings' } as const;
const REVALIDATE = 3600;

export const getCollection = unstable_cache(
  async (collection: string): Promise<ContentItem[]> =>
    db.select().from(schema.contentItems)
      .where(and(eq(schema.contentItems.collection, collection), eq(schema.contentItems.published, true)))
      .orderBy(asc(schema.contentItems.sortOrder), asc(schema.contentItems.id)),
  ['collection'],
  { tags: [TAGS.content], revalidate: REVALIDATE },
);

export async function getItem(collection: string, slug: string) {
  return (await getCollection(collection)).find((i) => i.slug === slug) ?? null;
}

export const getPlaces = unstable_cache(
  async (): Promise<Place[]> => db.select().from(schema.places).where(eq(schema.places.published, true)).orderBy(asc(schema.places.sortOrder), asc(schema.places.id)),
  ['places'],
  { tags: [TAGS.places], revalidate: REVALIDATE },
);

export async function getPlace(slug: string) {
  return (await getPlaces()).find((p) => p.slug === slug) ?? null;
}

export const getPrices = unstable_cache(
  async (): Promise<TicketPrice[]> => db.select().from(schema.ticketPrices).orderBy(asc(schema.ticketPrices.placeSlug), asc(schema.ticketPrices.id)),
  ['prices'],
  { tags: [TAGS.prices], revalidate: REVALIDATE },
);

export const getQuiz = unstable_cache(
  async (): Promise<QuizQuestion[]> => db.select().from(schema.quizQuestions).where(eq(schema.quizQuestions.published, true)).orderBy(asc(schema.quizQuestions.id)),
  ['quiz'],
  { tags: [TAGS.quiz], revalidate: REVALIDATE },
);

export const getSetting = unstable_cache(
  async (key: string): Promise<unknown> => {
    const [row] = await db.select().from(schema.settings).where(eq(schema.settings.key, key));
    return row?.value ?? null;
  },
  ['setting'],
  { tags: [TAGS.settings], revalidate: REVALIDATE },
);

export type TravelCosts = {
  currency: string; updatedAt: string; noteAr: string; noteEn: string;
  tiers: Record<'budget' | 'mid' | 'luxury', { hotel: number; food: number; local: number }>;
  transfer: Record<'budget' | 'mid' | 'luxury', number>;
  activities: { key: string; ar: string; en: string; price: number }[];
};
export type ExchangeRates = { updatedAt: string; sourceName: string; sourceUrl: string; EGP: number; USD: number; SAR: number };

/** Serializable subset of a price row for client components. */
export const toClientPrice = (p: TicketPrice) => ({
  placeSlug: p.placeSlug, audience: p.audience, amount: Number(p.amount), currency: p.currency, status: p.status,
  labelAr: p.labelAr, labelEn: p.labelEn, sourceName: p.sourceName, sourceUrl: p.sourceUrl, verifiedAt: p.verifiedAt, notesAr: p.notesAr, notesEn: p.notesEn,
});
export type ClientPrice = ReturnType<typeof toClientPrice>;

export const toClientPlace = (p: Place) => ({
  slug: p.slug, nameAr: p.nameAr, nameEn: p.nameEn, city: p.city, governorate: p.governorate, category: p.category,
  summaryAr: p.summaryAr, summaryEn: p.summaryEn, image: p.image, lat: p.lat, lng: p.lng, visitHours: p.visitHours, interests: p.interests, featured: p.featured,
});
export type ClientPlace = ReturnType<typeof toClientPlace>;
