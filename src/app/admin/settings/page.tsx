import { eq } from 'drizzle-orm';
import { db, schema } from '@/db';
import { requireSession } from '@/lib/server/auth';
import { AdminShell } from '../AdminShell';
import { SimpleForm } from '../forms';
import { saveSettings } from '../actions';

export const dynamic = 'force-dynamic';

export default async function SettingsPage() {
  const s = await requireSession();
  const [[r], [c]] = await Promise.all([
    db.select().from(schema.settings).where(eq(schema.settings.key, 'exchange_rates')),
    db.select().from(schema.settings).where(eq(schema.settings.key, 'travel_costs')),
  ]);
  const rates = (r?.value ?? {}) as Record<string, string | number>;
  return (
    <AdminShell session={s} title="أسعار الصرف وتكاليف الرحلات">
      <SimpleForm action={saveSettings} submitLabel="حفظ ونشر — Save">
        <section className="card grid gap-4 p-5 md:grid-cols-2">
          <h2 className="text-lg text-gold-light md:col-span-2">أسعار الصرف (كم جنيهًا مصريًا تساوي الوحدة)</h2>
          <L label="1 دولار أمريكي = ؟ جنيه"><input name="USD" type="number" step="0.01" defaultValue={rates.USD} className="field" required dir="ltr" /></L>
          <L label="1 ريال سعودي = ؟ جنيه"><input name="SAR" type="number" step="0.01" defaultValue={rates.SAR} className="field" required dir="ltr" /></L>
          <L label="تاريخ السعر"><input name="updatedAt" type="date" defaultValue={String(rates.updatedAt ?? '')} className="field" required /></L>
          <L label="اسم المصدر"><input name="sourceName" defaultValue={String(rates.sourceName ?? '')} className="field" required /></L>
          <L label="رابط المصدر" wide><input name="sourceUrl" type="url" defaultValue={String(rates.sourceUrl ?? '')} className="field" required dir="ltr" /></L>
        </section>
        <section className="card p-5">
          <h2 className="text-lg text-gold-light">تكاليف الرحلات التقديرية (بالدولار) — JSON</h2>
          <p className="mb-3 mt-1 text-xs text-papyrus/60">tiers: الإقامة (hotel لكل غرفة/ليلة) والطعام والتنقل المحلي (لكل فرد/يوم) — transfer: تكلفة التنقل بين المدن للفرد — activities: الأنشطة الإضافية.</p>
          <textarea name="costs" rows={22} defaultValue={JSON.stringify(c?.value ?? {}, null, 2)} className="field font-mono text-[13px]" dir="ltr" spellCheck={false} />
        </section>
      </SimpleForm>
    </AdminShell>
  );
}

function L({ label, children, wide }: { label: string; children: React.ReactNode; wide?: boolean }) {
  return <label className={`block text-sm ${wide ? 'md:col-span-2' : ''}`}><span className="mb-1.5 block font-semibold">{label}</span>{children}</label>;
}
