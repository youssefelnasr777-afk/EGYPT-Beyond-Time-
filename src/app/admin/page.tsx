import Link from 'next/link';
import { count, desc, sql } from 'drizzle-orm';
import { db, schema } from '@/db';
import { requireSession } from '@/lib/server/auth';
import { AdminShell } from './AdminShell';
import { Icon } from '@/components/Icon';

export const dynamic = 'force-dynamic';

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const s = await requireSession();
  const { denied } = await searchParams;
  const [[c], [p], [pr], [q], recent, stale] = await Promise.all([
    db.select({ n: count() }).from(schema.contentItems),
    db.select({ n: count() }).from(schema.places),
    db.select({ n: count() }).from(schema.ticketPrices),
    db.select({ n: count() }).from(schema.quizQuestions),
    db.select().from(schema.auditLog).orderBy(desc(schema.auditLog.at)).limit(8),
    db.select({ n: count() }).from(schema.ticketPrices).where(sql`${schema.ticketPrices.verifiedAt} < now() - interval '90 days' or ${schema.ticketPrices.status} <> 'official'`),
  ]);
  const cards = [
    ['/admin/content', 'عناصر المحتوى', c.n, 'book'], ['/admin/places', 'الأماكن السياحية', p.n, 'pin'], ['/admin/prices', 'أسعار التذاكر', pr.n, 'ticket'], ['/admin/quiz', 'أسئلة المسابقة', q.n, 'star'],
  ] as const;
  return (
    <AdminShell session={s} title={`مرحبًا ${s.name}`}>
      {denied && <p className="mb-5 rounded-xl border border-ochre/60 bg-ochre/15 p-3 text-sm">هذه الصفحة للمسؤول الرئيسي فقط.</p>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(([href, label, n, icon]) => (
          <Link key={href} href={href} className="card card-hover p-5">
            <Icon name={icon} size={22} className="text-gold" />
            <p className="mt-3 font-[Cinzel] text-3xl font-bold">{n}</p>
            <p className="text-sm text-papyrus/70">{label}</p>
          </Link>
        ))}
      </div>
      {stale[0].n > 0 && (
        <Link href="/admin/prices" className="mt-5 flex items-center gap-3 rounded-xl border border-ochre/50 bg-ochre/10 p-4 text-sm hover:bg-ochre/20">
          <Icon name="clock" size={20} className="shrink-0 text-[#ffb48f]" />
          {stale[0].n} سعر يحتاج مراجعة (غير رسمي أو لم يُراجع منذ أكثر من 90 يومًا).
        </Link>
      )}
      <h2 className="mb-3 mt-10 text-xl">آخر التعديلات</h2>
      <div className="card divide-y divide-gold/10">
        {recent.length === 0 && <p className="p-4 text-sm text-papyrus/60">لا توجد تعديلات بعد.</p>}
        {recent.map((r) => (
          <p key={r.id} className="flex flex-wrap justify-between gap-2 p-4 text-sm">
            <span><b className="text-gold-light">{r.action}</b> · {r.entity} #{r.entityId} {r.summary && `— ${r.summary}`}</span>
            <span className="text-papyrus/55" dir="ltr">{r.adminEmail} · {r.at.toISOString().slice(0, 16).replace('T', ' ')}</span>
          </p>
        ))}
      </div>
    </AdminShell>
  );
}
