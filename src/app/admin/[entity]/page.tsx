import Link from 'next/link';
import { notFound } from 'next/navigation';
import { asc, eq, type SQL } from 'drizzle-orm';
import { db, schema } from '@/db';
import { requireSession } from '@/lib/server/auth';
import { ENTITIES, COLLECTIONS, type EntityKey } from '@/lib/server/admin-entities';
import { AdminShell } from '../AdminShell';
import { Icon } from '@/components/Icon';

export const dynamic = 'force-dynamic';

export default async function EntityList({ params, searchParams }: { params: Promise<{ entity: string }>; searchParams: Promise<{ c?: string; q?: string; deleted?: string }> }) {
  const s = await requireSession();
  const { entity } = await params;
  const { c, q, deleted } = await searchParams;
  if (!(entity in ENTITIES)) notFound();
  const cfg = ENTITIES[entity as EntityKey];
  const table = cfg.table as typeof schema.contentItems;
  let where: SQL | undefined;
  if (entity === 'content' && c) where = eq(schema.contentItems.collection, c);
  const order = entity === 'content' ? [asc(schema.contentItems.collection), asc(schema.contentItems.sortOrder)] : entity === 'prices' ? [asc(schema.ticketPrices.placeSlug)] : [asc(table.id)];
  let rows = (await db.select().from(table).where(where).orderBy(...order)) as Record<string, unknown>[];
  if (q) rows = rows.filter((r) => JSON.stringify(r).toLowerCase().includes(q.toLowerCase()));

  return (
    <AdminShell session={s} title={cfg.title} actions={<Link href={`/admin/${entity}/new${c ? `?c=${c}` : ''}`} className="btn btn-gold"><Icon name="plus" size={18} />إضافة جديد</Link>}>
      {deleted && <p className="mb-4 rounded-xl border border-faience/60 bg-faience/15 p-3 text-sm">تم الحذف.</p>}
      <form className="mb-4 flex flex-wrap gap-2">
        {entity === 'content' && (
          <select name="c" defaultValue={c ?? ''} className="field !w-auto">
            <option value="">كل الأقسام</option>
            {COLLECTIONS.map((o) => <option key={o.value} value={o.value} className="bg-navy-900">{o.label}</option>)}
          </select>
        )}
        <input name="q" defaultValue={q ?? ''} placeholder="بحث…" className="field !w-auto flex-1" />
        <button className="btn btn-ghost">تصفية</button>
      </form>
      <p className="mb-2 text-sm text-papyrus/60">{rows.length} عنصر</p>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-gold/20 text-papyrus/70">{cfg.listCols.map((col) => <th key={col} className="p-3 text-start font-medium">{col}</th>)}<th className="p-3" /></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={String(r.id)} className="border-b border-gold/10 hover:bg-white/[0.03]">
                {cfg.listCols.map((col) => (
                  <td key={col} className="max-w-[320px] truncate p-3">{typeof r[col] === 'boolean' ? (r[col] ? '✓' : '—') : String(r[col] ?? '')}</td>
                ))}
                <td className="p-3 text-end"><Link href={`/admin/${entity}/${r.id}`} className="inline-flex items-center gap-1 text-gold-light hover:underline"><Icon name="edit" size={15} />تعديل</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
