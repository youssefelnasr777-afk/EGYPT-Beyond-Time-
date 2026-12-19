import './env';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
if (!url) throw new Error('DATABASE_URL (or POSTGRES_URL) is not set');
const pool = new Pool({ connectionString: url, ssl: /sslmode=require|neon\.tech|supabase\.co/.test(url) ? { rejectUnauthorized: true } : undefined });
(async () => {
  await migrate(drizzle(pool), { migrationsFolder: 'drizzle' });
  console.log('✓ migrations applied');
  await pool.end();
})();
