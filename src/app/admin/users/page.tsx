import { asc } from 'drizzle-orm';
import { db, schema } from '@/db';
import { requireSession } from '@/lib/server/auth';
import { AdminShell } from '../AdminShell';
import { SimpleForm, ConfirmButton } from '../forms';
import { addUser, changePassword, removeUser } from '../actions';

export const dynamic = 'force-dynamic';

export default async function UsersPage() {
  const s = await requireSession();
  const users = await db.select({ id: schema.admins.id, email: schema.admins.email, name: schema.admins.name, role: schema.admins.role, lastLoginAt: schema.admins.lastLoginAt }).from(schema.admins).orderBy(asc(schema.admins.id));
  return (
    <AdminShell session={s} title="المستخدمون">
      <div className="grid gap-6 xl:grid-cols-2">
        <section className="card p-5">
          <h2 className="mb-4 text-lg text-gold-light">الحسابات</h2>
          <ul className="divide-y divide-gold/10">
            {users.map((u) => (
              <li key={u.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                <span><b>{u.name}</b> <span className="text-papyrus/60" dir="ltr">{u.email}</span> · {u.role === 'admin' ? 'مسؤول' : 'محرر'}</span>
                {s.role === 'admin' && String(u.id) !== s.sub && <form action={removeUser.bind(null, String(u.id))}><ConfirmButton label="حذف" message="حذف هذا الحساب؟" /></form>}
              </li>
            ))}
          </ul>
        </section>
        <section className="card p-5">
          <h2 className="mb-4 text-lg text-gold-light">تغيير كلمة المرور</h2>
          <SimpleForm action={changePassword} submitLabel="تغيير">
            <input name="current" type="password" required placeholder="كلمة المرور الحالية" autoComplete="current-password" className="field" />
            <input name="next" type="password" required minLength={10} placeholder="كلمة المرور الجديدة (10+ أحرف)" autoComplete="new-password" className="field" />
          </SimpleForm>
        </section>
        {s.role === 'admin' && (
          <section className="card p-5 xl:col-span-2">
            <h2 className="mb-4 text-lg text-gold-light">إضافة مستخدم</h2>
            <SimpleForm action={addUser} submitLabel="إضافة">
              <div className="grid gap-3 md:grid-cols-2">
                <input name="name" required placeholder="الاسم" className="field" />
                <input name="email" type="email" required placeholder="البريد الإلكتروني" className="field" dir="ltr" />
                <input name="password" type="password" required minLength={10} placeholder="كلمة مرور مبدئية (10+ أحرف)" autoComplete="new-password" className="field" />
                <select name="role" className="field" defaultValue="editor"><option value="editor" className="bg-navy-900">محرر — Editor</option><option value="admin" className="bg-navy-900">مسؤول — Admin</option></select>
              </div>
            </SimpleForm>
          </section>
        )}
      </div>
    </AdminShell>
  );
}
