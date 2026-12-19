import Link from 'next/link';
import { notFound } from 'next/navigation';
import { eq } from 'drizzle-orm';
import { db, schema } from '@/db';
import { requireSession } from '@/lib/server/auth';
import { ENTITIES, toFormValues, type EntityKey } from '@/lib/server/admin-entities';
import { AdminShell } from '../../AdminShell';
import { EntityForm, ConfirmButton } from '../../forms';
import { saveEntity, deleteEntity } from '../../actions';

export const dynamic = 'force-dynamic';

export default async function EntityEdit({ params, searchParams }: { params: Promise<{ entity: string; id: string }>; searchParams: Promise<{ saved?: string; c?: string }> }) {
  const s = await requireSession();
  const { entity, id } = await params;
  const { saved, c } = await searchParams;
  if (!(entity in ENTITIES)) notFound();
  const cfg = ENTITIES[entity as EntityKey];
  const table = cfg.table as typeof schema.places;
  let row: Record<string, unknown> | null = null;
  if (id !== 'new') {
    if (!/^\d+$/.test(id)) notFound();
    [row] = (await db.select().from(table).where(eq(table.id, Number(id)))) as Record<string, unknown>[];
    if (!row) notFound();
  }
  const values = toFormValues(entity as EntityKey, row);
  if (!row && c) values.collection = c;
  return (
    <AdminShell session={s} title={`${cfg.title} — ${id === 'new' ? 'جديد' : `#${id}`}`} actions={<Link href={`/admin/${entity}`} className="btn btn-ghost">رجوع للقائمة</Link>}>
      {saved && <p className="mb-4 rounded-xl border border-faience/60 bg-faience/15 p-3 text-sm">تم الإنشاء والنشر بنجاح.</p>}
      <EntityForm fields={cfg.fields} values={values} action={saveEntity.bind(null, entity, id)} submitLabel={id === 'new' ? 'إنشاء ونشر — Create' : 'حفظ ونشر — Save'} />
      {id !== 'new' && (
        <form action={deleteEntity.bind(null, entity, id)} className="mt-8 border-t border-gold/10 pt-6">
          <ConfirmButton label="حذف هذا العنصر — Delete" message="هل أنت متأكد من الحذف؟ لا يمكن التراجع." />
        </form>
      )}
    </AdminShell>
  );
}
