import 'server-only';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

const globalForDb = globalThis as unknown as { pool?: Pool };

function makePool() {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) throw new Error('DATABASE_URL (or POSTGRES_URL) is not set');
  const needsSsl = /sslmode=require/.test(url) || /neon\.tech|supabase\.co/.test(url);
  return new Pool({ connectionString: url, max: 5, ssl: needsSsl ? { rejectUnauthorized: true } : undefined });
}

export const pool = globalForDb.pool ?? makePool();
if (process.env.NODE_ENV !== 'production') globalForDb.pool = pool;

export const db = drizzle(pool, { schema });
export { schema };
