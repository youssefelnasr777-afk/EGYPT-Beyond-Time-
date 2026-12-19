import { desc } from 'drizzle-orm';
import { db, schema } from '@/db';
import { requireSession } from '@/lib/server/auth';
import { AdminShell } from '../AdminShell';

export const dynamic = 'force-dynamic';

export default async function AuditPage() {
  const s = await requireSession();
  const rows = await db.select().from(schema.auditLog).orderBy(desc(schema.auditLog.at)).limit(300);
  return (
    <AdminShell session={s} title="سجل التعديلات">
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-gold/20 text-papyrus/70"><th className="p-3 text-start">الوقت (UTC)</th><th className="p-3 text-start">المستخدم</th><th className="p-3 text-start">الإجراء</th><th className="p-3 text-start">العنصر</th><th className="p-3 text-start">ملخص</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-gold/10">
                <td className="whitespace-nowrap p-3" dir="ltr">{r.at.toISOString().slice(0, 16).replace('T', ' ')}</td>
                <td className="p-3" dir="ltr">{r.adminEmail}</td>
                <td className="p-3">{r.action}</td>
                <td className="p-3">{r.entity} #{r.entityId}</td>
                <td className="max-w-xs truncate p-3">{r.summary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
