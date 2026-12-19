import { Fragment } from 'react';

/** Renders assistant text safely: **bold**, bullet lines and bare https links. No HTML is ever injected. */
export function RichText({ text }: { text: string }) {
  const lines = text.split('\n');
  const inline = (s: string, k: string) =>
    s.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+)/g).map((p, i) => {
      if (p.startsWith('**') && p.endsWith('**') && p.length > 4) return <strong key={`${k}-${i}`} className="text-gold-light">{p.slice(2, -2)}</strong>;
      if (/^https?:\/\//.test(p)) return <a key={`${k}-${i}`} href={p} target="_blank" rel="noopener noreferrer nofollow" className="break-all underline decoration-gold/50 underline-offset-2 hover:text-gold-light">{p}</a>;
      return <Fragment key={`${k}-${i}`}>{p}</Fragment>;
    });
  return (
    <div className="space-y-1.5">
      {lines.map((l, i) => {
        const t = l.trim();
        if (!t) return <div key={i} className="h-1" />;
        if (/^#{1,3}\s/.test(t)) return <p key={i} className="font-semibold text-gold-light">{inline(t.replace(/^#{1,3}\s/, ''), `h${i}`)}</p>;
        if (/^[-*•]\s/.test(t)) return <p key={i} className="flex gap-2"><span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />{inline(t.slice(2), `b${i}`)}</p>;
        return <p key={i}>{inline(t, `p${i}`)}</p>;
      })}
    </div>
  );
}
