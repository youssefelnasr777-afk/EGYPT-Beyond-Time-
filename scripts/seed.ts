/**
 * Seeds the database with the site's bilingual content.
 *   npx tsx scripts/seed.ts            → upsert everything (keeps rows added from the admin)
 *   npx tsx scripts/seed.ts --if-empty → only seed when the database has no content yet (used on deploy)
 */
import './env';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { sql, count } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
import * as schema from '../src/db/schema';
import { civilization } from '../src/content/civilization';
import { timeline } from '../src/content/timeline';
import { culture } from '../src/content/culture';
import { governorates } from '../src/content/governorates';
import { modern } from '../src/content/modern';
import { relations } from '../src/content/relations';
import { guide, travelCosts, exchangeRates } from '../src/content/guide';
import { gallery } from '../src/content/gallery';
import { places } from '../src/content/places';
import { prices } from '../src/content/prices';
import { quiz } from '../src/content/quiz';

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
if (!url) throw new Error('DATABASE_URL (or POSTGRES_URL) is not set');
const pool = new Pool({ connectionString: url, ssl: /sslmode=require|neon\.tech|supabase\.co/.test(url) ? { rejectUnauthorized: true } : undefined });
const db = drizzle(pool, { schema });

async function main() {
  const ifEmpty = process.argv.includes('--if-empty');
  const [{ n }] = await db.select({ n: count() }).from(schema.contentItems);
  if (ifEmpty && n > 0) {
    console.log('• content already present — skipping seed');
  } else {
    const content = [...civilization, ...timeline, ...culture, ...governorates, ...modern, ...relations, ...guide, ...gallery];
    for (const c of content) {
      const row = {
        collection: c.collection, slug: c.slug, titleAr: c.titleAr, titleEn: c.titleEn,
        subtitleAr: c.subtitleAr ?? '', subtitleEn: c.subtitleEn ?? '', summaryAr: c.summaryAr ?? '', summaryEn: c.summaryEn ?? '',
        bodyAr: c.bodyAr ?? '', bodyEn: c.bodyEn ?? '', image: c.image ?? '', category: c.category ?? '', sortOrder: c.sortOrder ?? 0,
        data: c.data ?? {}, sources: c.sources ?? [],
      };
      await db.insert(schema.contentItems).values(row).onConflictDoUpdate({ target: [schema.contentItems.collection, schema.contentItems.slug], set: { ...row, updatedAt: new Date() } });
    }
    console.log(`✓ content: ${content.length}`);

    for (const [i, p] of places.entries()) {
      const row = { ...p, ticketUrl: p.ticketUrl ?? '', featured: p.featured ?? false, sortOrder: i };
      await db.insert(schema.places).values(row).onConflictDoUpdate({ target: schema.places.slug, set: { ...row, updatedAt: new Date() } });
    }
    console.log(`✓ places: ${places.length}`);

    // Prices and quiz have no natural key: replace the seeded set wholesale only when the table is empty.
    const [{ pc }] = await db.select({ pc: count() }).from(schema.ticketPrices);
    if (pc === 0) {
      await db.insert(schema.ticketPrices).values(prices.map((p) => ({
        placeSlug: p.placeSlug, labelAr: p.labelAr ?? '', labelEn: p.labelEn ?? '', audience: p.audience, amount: String(p.amount), currency: p.currency ?? 'EGP',
        status: p.status, sourceName: p.sourceName, sourceUrl: p.sourceUrl, verifiedAt: p.verifiedAt, notesAr: p.notesAr ?? '', notesEn: p.notesEn ?? '',
      })));
      console.log(`✓ ticket prices: ${prices.length}`);
    }
    const [{ qc }] = await db.select({ qc: count() }).from(schema.quizQuestions);
    if (qc === 0) {
      await db.insert(schema.quizQuestions).values(quiz.map((q) => ({
        level: q.level, type: q.type, category: q.category, questionAr: q.qAr, questionEn: q.qEn,
        options: q.options.map(([ar, en]) => ({ ar, en })), correctIndex: q.correct, explanationAr: q.exAr, explanationEn: q.exEn,
      })));
      console.log(`✓ quiz questions: ${quiz.length}`);
    }
    for (const [key, value] of [['travel_costs', travelCosts], ['exchange_rates', exchangeRates]] as const) {
      await db.insert(schema.settings).values({ key, value }).onConflictDoNothing();
    }
    console.log('✓ settings');
  }

  // First admin account from environment variables
  const [{ ac }] = await db.select({ ac: count() }).from(schema.admins);
  if (ac === 0) {
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;
    if (email && password && password.length >= 10) {
      await db.insert(schema.admins).values({ email, name: 'Administrator', role: 'admin', passwordHash: await bcrypt.hash(password, 12) });
      console.log(`✓ admin created: ${email}`);
    } else {
      console.warn('! No admin created: set ADMIN_EMAIL and ADMIN_PASSWORD (min 10 characters).');
    }
  }
  await db.execute(sql`select 1`);
  await pool.end();
}

main().catch(async (e) => {
  console.error(e);
  await pool.end();
  process.exit(1);
});
