import Link from 'next/link';
import { logout } from './actions';
import { Icon } from '@/components/Icon';
import type { Session } from '@/lib/server/session';

const NAV = [
  ['/admin', 'الرئيسية', 'layers'], ['/admin/content', 'المحتوى', 'book'], ['/admin/places', 'الأماكن', 'pin'], ['/admin/prices', 'أسعار التذاكر', 'ticket'],
  ['/admin/quiz', 'المسابقة', 'star'], ['/admin/settings', 'الصرف والتكاليف', 'wallet'], ['/admin/users', 'المستخدمون', 'lock'], ['/admin/audit', 'سجل التعديلات', 'clock'],
] as const;

export function AdminShell({ session, title, children, actions }: { session: Session; title: string; children: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <aside className="border-b border-gold/15 bg-navy-950 lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-e">
        <div className="flex items-center justify-between p-5">
          <Link href="/admin" className="font-display text-lg text-gold-light">لوحة التحكم</Link>
          <Link href="/ar" className="text-xs text-papyrus/60 hover:text-gold-light" target="_blank">عرض الموقع ↗</Link>
        </div>
        <nav className="no-scrollbar flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible">
          {NAV.map(([href, label, icon]) => (
            <Link key={href} href={href} className="flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-papyrus/80 hover:bg-white/5 hover:text-gold-light"><Icon name={icon} size={18} />{label}</Link>
          ))}
        </nav>
        <div className="hidden border-t border-gold/10 p-5 text-xs text-papyrus/60 lg:block">
          <p className="truncate">{session.name}</p>
          <p className="truncate" dir="ltr">{session.email} · {session.role}</p>
          <form action={logout} className="mt-3"><button className="inline-flex items-center gap-1.5 text-gold-light hover:underline"><Icon name="logout" size={15} />تسجيل الخروج</button></form>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-5 md:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl md:text-3xl">{title}</h1>
          <div className="flex flex-wrap gap-2">{actions}</div>
        </div>
        {children}
        <form action={logout} className="mt-10 lg:hidden"><button className="text-sm text-gold-light hover:underline">تسجيل الخروج — Log out</button></form>
      </main>
    </div>
  );
}
