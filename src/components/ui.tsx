import Link from 'next/link';
import type { ReactNode } from 'react';
import { resolveImage, srcSet } from '@/content/images';
import { Icon } from './Icon';
import type { Locale } from '@/lib/i18n';

/** Licensed photo with responsive srcset; falls back to a designed pattern tile when no image exists. */
export function Img({ src, alt, className = '', sizes = '(max-width: 768px) 100vw, 50vw', priority = false, label }: { src?: string | null; alt: string; className?: string; sizes?: string; priority?: boolean; label?: string }) {
  const meta = resolveImage(src);
  if (!meta) {
    return (
      <div className={`pattern relative flex items-center justify-center bg-gradient-to-br from-navy-700 via-navy-800 to-navy-950 ${className}`} role="img" aria-label={alt}>
        <span className="flex flex-col items-center gap-2 px-4 text-center text-gold-light/80">
          <Icon name="ankh" size={40} />
          {label && <span className="font-display text-sm text-papyrus/80">{label}</span>}
        </span>
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={meta.src}
      srcSet={srcSet(meta)}
      sizes={sizes}
      width={meta.w}
      height={meta.h}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      referrerPolicy="no-referrer"
      className={`bg-navy-800 object-cover ${className}`}
      title={meta.author ? `${meta.author} — ${meta.license}` : undefined}
    />
  );
}

export function Credit({ src, locale }: { src?: string | null; locale: Locale }) {
  const meta = resolveImage(src);
  if (!meta?.author) return null;
  return (
    <a href={meta.page} target="_blank" rel="noopener noreferrer" className="text-[12px] text-papyrus/55 hover:text-gold-light">
      {locale === 'ar' ? 'تصوير' : 'Photo'}: {meta.author} · {meta.license}
    </a>
  );
}

export function PageHero({ title, lead, image, locale, kicker, children }: { title: string; lead?: string; image?: string; locale: Locale; kicker?: string; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-gold/15">
      {image && (
        <div className="absolute inset-0 -z-10">
          <Img src={image} alt="" priority sizes="100vw" className="h-full w-full opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950/60 via-navy-950/80 to-navy-950" />
        </div>
      )}
      {!image && <div className="pattern absolute inset-0 -z-10 opacity-60" />}
      <div className="wrap pb-12 pt-32 md:pb-16 md:pt-40">
        {kicker && <p className="mb-3 text-sm font-semibold text-gold-light">{kicker}</p>}
        <h1 className="max-w-4xl text-[clamp(2rem,5vw,3.4rem)] leading-[1.1] text-papyrus">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg text-papyrus/80">{lead}</p>}
        {children}
        {image && <div className="mt-6"><Credit src={image} locale={locale} /></div>}
      </div>
      <div className="thread absolute inset-x-0 bottom-0" />
    </section>
  );
}

export function SectionTitle({ title, lead, className = '' }: { title: string; lead?: string; className?: string }) {
  return (
    <div className={`mb-8 ${className}`}>
      <h2 className="text-[clamp(1.6rem,3.2vw,2.4rem)] leading-tight">{title}</h2>
      {lead && <p className="mt-3 max-w-2xl opacity-80">{lead}</p>}
    </div>
  );
}

export function Sources({ sources, locale }: { sources: { title: string; url: string }[]; locale: Locale }) {
  if (!sources?.length) return null;
  return (
    <aside className="mt-10 rounded-2xl border border-gold/20 p-5 text-sm">
      <h2 className="mb-3 !text-base font-semibold text-gold-light">{locale === 'ar' ? 'المصادر' : 'Sources'}</h2>
      <ul className="space-y-2">
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-2 opacity-80 hover:text-gold-light hover:opacity-100">
              <Icon name="external" size={15} className="mt-1 shrink-0" />
              <span>{s.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/** Light markdown: paragraphs, "## " headings, "- " bullets and **bold**. Content is trusted (admin/seed) but rendered as text — no HTML injection. */
export function Markdown({ text }: { text: string }) {
  const blocks = text.trim().split(/\n{2,}/);
  const inline = (s: string) => s.split(/(\*\*[^*]+\*\*)/g).map((part, i) => (part.startsWith('**') && part.endsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : <span key={i}>{part}</span>));
  return (
    <div className="prose-eg">
      {blocks.map((b, i) => {
        const lines = b.split('\n');
        if (lines[0].startsWith('## ')) {
          const rest = lines.slice(1);
          return (
            <div key={i}>
              <h2>{lines[0].slice(3)}</h2>
              {rest.length > 0 && <Markdown text={rest.join('\n')} />}
            </div>
          );
        }
        if (lines.every((l) => l.startsWith('- '))) return <ul key={i}>{lines.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}</ul>;
        return <p key={i}>{inline(b)}</p>;
      })}
    </div>
  );
}

export function Crumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-sm text-papyrus/60">
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-2">
          {it.href ? <Link href={it.href} className="hover:text-gold-light">{it.label}</Link> : <span aria-current="page" className="text-papyrus/85">{it.label}</span>}
          {i < items.length - 1 && <span aria-hidden="true">/</span>}
        </span>
      ))}
    </nav>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  // Escape "<" so content can never close the script tag
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
