import 'server-only';
import { createHash } from 'node:crypto';
import { sql } from 'drizzle-orm';
import { db } from '@/db';

export function clientKey(headers: Headers, scope: string) {
  const ip = (headers.get('x-forwarded-for')?.split(',')[0] || headers.get('x-real-ip') || 'local').trim();
  return `${scope}:${createHash('sha256').update(`${ip}|${process.env.AUTH_SECRET || process.env.DATABASE_URL || process.env.POSTGRES_URL || ''}`).digest('hex').slice(0, 32)}`;
}

/** Fixed-window limiter stored in Postgres (works on serverless). Returns true when the request is allowed. */
export async function rateLimit(key: string, limit: number, windowSec: number): Promise<boolean> {
  const res = await db.execute(sql`
    insert into rate_limits (key, window_start, count) values (${key}, now(), 1)
    on conflict (key) do update set
      count = case when rate_limits.window_start < now() - (${windowSec} || ' seconds')::interval then 1 else rate_limits.count + 1 end,
      window_start = case when rate_limits.window_start < now() - (${windowSec} || ' seconds')::interval then now() else rate_limits.window_start end
    returning count`);
  const count = Number((res.rows[0] as { count: number }).count);
  return count <= limit;
}
