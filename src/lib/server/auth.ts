import 'server-only';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { eq } from 'drizzle-orm';
import { db, schema } from '@/db';
import { SESSION_COOKIE, verifySession, type Session } from './session';

export async function getSession(): Promise<Session | null> {
  const jar = await cookies();
  const s = await verifySession(jar.get(SESSION_COOKIE)?.value);
  if (!s) return null;
  // Make sure the account still exists (revocation)
  const [row] = await db.select({ id: schema.admins.id, role: schema.admins.role }).from(schema.admins).where(eq(schema.admins.id, Number(s.sub)));
  if (!row) return null;
  return { ...s, role: row.role === 'admin' ? 'admin' : 'editor' };
}

export async function requireSession(role?: 'admin'): Promise<Session> {
  const s = await getSession();
  if (!s) redirect('/admin/login');
  if (role === 'admin' && s.role !== 'admin') redirect('/admin?denied=1');
  return s;
}

export async function audit(s: Session, action: string, entity: string, entityId: string | number, summary = '') {
  await db.insert(schema.auditLog).values({ adminEmail: s.email, action, entity, entityId: String(entityId), summary: summary.slice(0, 300) });
}
