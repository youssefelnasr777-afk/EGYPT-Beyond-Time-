'use client';
import { startTransition, useActionState, useState, type FormEvent } from 'react';
import { resolveImage } from '@/content/images';
import type { FormState } from './actions';
import type { Field } from '@/lib/server/admin-entities';

/** Submits through the action without React's automatic form reset, so typed values survive validation errors. */
export function keepValues(run: (fd: FormData) => void) {
  return (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(() => run(fd));
  };
}

export function Notice({ state }: { state: FormState }) {
  if (state.error) return <p role="alert" className="rounded-xl border border-ochre/60 bg-ochre/15 p-3 text-sm">{state.error}</p>;
  if (state.ok) return <p role="status" className="rounded-xl border border-faience/60 bg-faience/15 p-3 text-sm">{state.ok}</p>;
  return null;
}

export function EntityForm({ fields, values, action, submitLabel }: { fields: Field[]; values: Record<string, string | boolean>; action: (s: FormState, fd: FormData) => Promise<FormState>; submitLabel: string }) {
  const [state, formAction, pending] = useActionState(action, {});
  return (
    <form onSubmit={keepValues(formAction)} className="space-y-6">
      <Notice state={state} />
      <div className="grid gap-5 md:grid-cols-2">
        {fields.map((f) => <FieldInput key={f.name} f={f} value={values[f.name]} />)}
      </div>
      <div className="sticky bottom-0 -mx-5 border-t border-gold/15 bg-night/95 px-5 py-4 backdrop-blur md:-mx-8 md:px-8">
        <button type="submit" disabled={pending} className="btn btn-gold">{pending ? '...' : submitLabel}</button>
      </div>
    </form>
  );
}

function FieldInput({ f, value }: { f: Field; value: string | boolean | undefined }) {
  const id = `f-${f.name}`;
  const wide = !f.half;
  const [img, setImg] = useState(String(value ?? ''));
  const common = { id, name: f.name, required: f.required, dir: f.dir, className: 'field' };
  let input: React.ReactNode;
  switch (f.type) {
    case 'checkbox':
      return (
        <label htmlFor={id} className={`flex min-h-[46px] cursor-pointer items-center gap-3 self-end rounded-xl border border-gold/25 px-4 ${wide ? 'md:col-span-2' : ''}`}>
          <input id={id} name={f.name} type="checkbox" defaultChecked={Boolean(value)} className="h-5 w-5 accent-[#c9a54c]" />
          <span className="text-sm">{f.label}</span>
        </label>
      );
    case 'select':
      input = <select {...common} defaultValue={String(value ?? '')}>{!f.required && <option value="">—</option>}{f.options?.map((o) => <option key={o.value} value={o.value} className="bg-navy-900">{o.label}</option>)}</select>;
      break;
    case 'textarea': input = <textarea {...common} rows={3} defaultValue={String(value ?? '')} />; break;
    case 'longtext': input = <textarea {...common} rows={12} defaultValue={String(value ?? '')} className="field font-mono text-sm leading-relaxed" />; break;
    case 'json': case 'sources': case 'options':
      input = <textarea {...common} rows={f.type === 'json' ? 10 : 5} defaultValue={String(value ?? '')} className="field font-mono text-[13px]" spellCheck={false} />; break;
    case 'number': input = <input {...common} type="number" step="any" defaultValue={String(value ?? '')} />; break;
    case 'date': input = <input {...common} type="date" defaultValue={String(value ?? '')} />; break;
    case 'url': input = <input {...common} type="url" placeholder="https://" defaultValue={String(value ?? '')} />; break;
    case 'image': {
      const meta = resolveImage(img);
      input = (
        <div className="flex items-center gap-3">
          <input {...common} value={img} onChange={(e) => setImg(e.target.value)} placeholder="pyramids / https://…" />
          {meta && /* eslint-disable-next-line @next/next/no-img-element */ <img src={meta.src} alt="" className="h-12 w-16 shrink-0 rounded-lg object-cover" referrerPolicy="no-referrer" />}
        </div>
      );
      break;
    }
    default: input = <input {...common} type="text" defaultValue={String(value ?? '')} />;
  }
  return (
    <div className={wide ? 'md:col-span-2' : ''}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-papyrus/85">{f.label}{f.required && <span className="text-gold"> *</span>}</label>
      {input}
      {f.help && <p className="mt-1 text-xs text-papyrus/55">{f.help}</p>}
    </div>
  );
}

export function SimpleForm({ action, children, submitLabel }: { action: (s: FormState, fd: FormData) => Promise<FormState>; children: React.ReactNode; submitLabel: string }) {
  const [state, formAction, pending] = useActionState(action, {});
  return (
    <form onSubmit={keepValues(formAction)} className="space-y-4">
      <Notice state={state} />
      {children}
      <button type="submit" disabled={pending} className="btn btn-gold">{pending ? '...' : submitLabel}</button>
    </form>
  );
}

export function ConfirmButton({ label, message }: { label: string; message: string }) {
  return <button type="submit" className="btn border border-ochre/60 text-[#ffb48f] hover:bg-ochre/15" onClick={(e) => { if (!confirm(message)) e.preventDefault(); }}>{label}</button>;
}
