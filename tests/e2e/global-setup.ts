import fs from 'node:fs';
import { Pool } from 'pg';

/** Clears rate-limit counters so repeated local test runs start fresh. */
export default async function globalSetup() {
  for (const f of ['.env.local', '.env']) if (fs.existsSync(f)) process.loadEnvFile(f);
  if (!process.env.DATABASE_URL || process.env.E2E_SKIP_DB_RESET) return;
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  await pool.query('delete from rate_limits');
  await pool.end();
}
