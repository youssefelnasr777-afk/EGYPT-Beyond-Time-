'use server';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath, revalidateTag } from 'next/cache';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { db, schema } from '@/db';
import { TAGS } from '@/lib/data';
import { audit, requireSession } from '@/lib/server/auth';
import { SESSION_COOKIE, SESSION_HOURS, signSession } from '@/lib/server/session';
import { clientKey, rateLimit } from '@/lib/server/rate-limit';
import { ENTITIES, parseForm, type EntityKey } from '@/lib/server/admin-entities';

export type FormState = { error?: string; ok?: string };
const isEntity = (e: string): e is EntityKey => e in ENTITIES;
let dummyHash: string | null = null;

/** Pages read data through tagged caches, so invalidating the tag refreshes every page that uses it. */
function refreshSite(tag: string) {
  revalidateTag(tag);
}

export async function login(_: FormState, fd: FormData): Promise<FormState> {
  const h = await headers();
  if (!(await rateLimit(clientKey(h, 'login'), 8, 900))) return { error: 'محاولات كثيرة. حاول بعد 15 دقيقة. — Too many attempts, try again in 15 minutes.' };
  const email = String(fd.get('email') ?? '').trim().toLowerCase();
  const password = String(fd.get('password') ?? '');
  const [user] = email ? await db.select().from(schema.admins).where(eq(schema.admins.email, email)) : [];
  // Always run bcrypt to keep timing similar whether or not the user exists
  dummyHash ??= await bcrypt.hash('timing-equaliser', 12);
  const ok = await bcrypt.compare(password, user?.passwordHash ?? dummyHash);
  if (!user || !ok) return { error: 'بيانات الدخول غير صحيحة — Invalid email or password.' };
  const token = await signSession({ sub: String(user.id), email: user.email, name: user.name, role: user.role === 'admin' ? 'admin' : 'editor' });
  (await cookies()).set(SESSION_COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', maxAge: SESSION_HOURS * 3600 });
  await db.update(schema.admins).set({ lastLoginAt: new Date() }).where(eq(schema.admins.id, user.id));
  redirect('/admin');
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect('/admin/login');
}

export async function saveEntity(entity: string, id: string, _: FormState, fd: FormData): Promise<FormState> {
  const s = await requireSession();
  if (!isEntity(entity)) return { error: 'Unknown entity' };
  const cfg = ENTITIES[entity];
  let values: Record<string, unknown>;
  try {
    values = parseForm(entity, fd);
  } catch (e) {
    const msg = e instanceof z.ZodError ? e.issues.map((i) => i.message).join('، ') : e instanceof Error ? e.message : 'خطأ';
    return { error: msg };
  }
  const table = cfg.table as typeof schema.places; // all entity tables share an integer "id" column
  try {
    if (id === 'new') {
      const [row] = await db.insert(table).values(values as typeof schema.places.$inferInsert).returning({ id: table.id });
      await audit(s, 'create', entity, row.id, String(values.titleAr ?? values.nameAr ?? values.questionAr ?? values.placeSlug ?? ''));
      refreshSite(cfg.tag);
      redirect(`/admin/${entity}/${row.id}?saved=1`);
    } else {
      const n = Number(id);
      if (!Number.isInteger(n)) return { error: 'Invalid id' };
      if ('updatedAt' in table) (values as Record<string, unknown>).updatedAt = new Date();
      await db.update(table).set(values as Partial<typeof schema.places.$inferInsert>).where(eq(table.id, n));
      await audit(s, 'update', entity, n, String(values.titleAr ?? values.nameAr ?? values.questionAr ?? values.placeSlug ?? ''));
      refreshSite(cfg.tag);
      return { ok: 'تم الحفظ ونُشر التحديث على الموقع — Saved and published.' };
    }
  } catch (e) {
    if (e && typeof e === 'object' && 'digest' in e) throw e; // redirect
    const msg = e instanceof Error && /unique|duplicate/i.test(e.message) ? 'المعرّف مستخدم من قبل — This slug already exists.' : 'تعذر الحفظ — Could not save.';
    console.error('[admin save]', e);
    return { error: msg };
  }
}

export async function deleteEntity(entity: string, id: string) {
  const s = await requireSession();
  if (!isEntity(entity)) return;
  const table = ENTITIES[entity].table as typeof schema.places;
  await db.delete(table).where(eq(table.id, Number(id)));
  await audit(s, 'delete', entity, id);
  refreshSite(ENTITIES[entity].tag);
  redirect(`/admin/${entity}?deleted=1`);
}

const Rates = z.object({ USD: z.coerce.number().positive().max(10000), SAR: z.coerce.number().positive().max(10000), updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), sourceName: z.string().trim().min(1).max(200), sourceUrl: z.string().trim().url() });
const Costs = z.object({
  currency: z.literal('USD'), updatedAt: z.string(), noteAr: z.string(), noteEn: z.string(),
  tiers: z.object({ budget: z.object({ hotel: z.number().min(0), food: z.number().min(0), local: z.number().min(0) }), mid: z.object({ hotel: z.number().min(0), food: z.number().min(0), local: z.number().min(0) }), luxury: z.object({ hotel: z.number().min(0), food: z.number().min(0), local: z.number().min(0) }) }),
  transfer: z.object({ budget: z.number().min(0), mid: z.number().min(0), luxury: z.number().min(0) }),
  activities: z.array(z.object({ key: z.string().regex(/^[a-z0-9-]+$/), ar: z.string(), en: z.string(), price: z.number().min(0) })).max(30),
});

export async function saveSettings(_: FormState, fd: FormData): Promise<FormState> {
  const s = await requireSession();
  try {
    const rates = Rates.parse({ USD: fd.get('USD'), SAR: fd.get('SAR'), updatedAt: fd.get('updatedAt'), sourceName: fd.get('sourceName'), sourceUrl: fd.get('sourceUrl') });
    const costs = Costs.parse(JSON.parse(String(fd.get('costs') ?? '{}')));
    await db.insert(schema.settings).values({ key: 'exchange_rates', value: { ...rates, EGP: 1 } }).onConflictDoUpdate({ target: schema.settings.key, set: { value: { ...rates, EGP: 1 }, updatedAt: new Date() } });
    await db.insert(schema.settings).values({ key: 'travel_costs', value: costs }).onConflictDoUpdate({ target: schema.settings.key, set: { value: costs, updatedAt: new Date() } });
    await audit(s, 'update', 'settings', 'rates+costs');
    refreshSite(TAGS.settings);
    return { ok: 'تم الحفظ — Saved.' };
  } catch (e) {
    return { error: e instanceof z.ZodError ? e.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join(' · ') : 'JSON غير صالح — Invalid JSON' };
  }
}

const NewUser = z.object({ email: z.string().trim().toLowerCase().email(), name: z.string().trim().min(2).max(80), password: z.string().min(10).max(200), role: z.enum(['admin', 'editor']) });
export async function addUser(_: FormState, fd: FormData): Promise<FormState> {
  const s = await requireSession('admin');
  const p = NewUser.safeParse(Object.fromEntries(fd));
  if (!p.success) return { error: 'تحقق من البيانات: بريد صالح وكلمة مرور 10 أحرف على الأقل — Check the fields (password ≥ 10 chars).' };
  try {
    await db.insert(schema.admins).values({ email: p.data.email, name: p.data.name, role: p.data.role, passwordHash: await bcrypt.hash(p.data.password, 12) });
  } catch { return { error: 'البريد مستخدم من قبل — Email already exists.' }; }
  await audit(s, 'create', 'admin', p.data.email);
  revalidatePath('/admin/users');
  return { ok: 'تمت إضافة المستخدم — User added.' };
}

export async function removeUser(id: string) {
  const s = await requireSession('admin');
  if (String(s.sub) === id) return;
  await db.delete(schema.admins).where(eq(schema.admins.id, Number(id)));
  await audit(s, 'delete', 'admin', id);
  revalidatePath('/admin/users');
}

export async function changePassword(_: FormState, fd: FormData): Promise<FormState> {
  const s = await requireSession();
  const current = String(fd.get('current') ?? '');
  const next = String(fd.get('next') ?? '');
  if (next.length < 10) return { error: 'كلمة المرور الجديدة 10 أحرف على الأقل — New password must be ≥ 10 characters.' };
  const [u] = await db.select().from(schema.admins).where(eq(schema.admins.id, Number(s.sub)));
  if (!u || !(await bcrypt.compare(current, u.passwordHash))) return { error: 'كلمة المرور الحالية غير صحيحة — Current password is wrong.' };
  await db.update(schema.admins).set({ passwordHash: await bcrypt.hash(next, 12) }).where(eq(schema.admins.id, u.id));
  await audit(s, 'update', 'admin', u.id, 'password changed');
  return { ok: 'تم تغيير كلمة المرور — Password changed.' };
}
