'use client';
import '@fontsource/noto-sans-egyptian-hieroglyphs/400.css';
import { useMemo, useRef, useState } from 'react';
import { Icon } from './Icon';
import type { Dictionary, Locale } from '@/lib/i18n';

import { toGlyphs } from '@/lib/hieroglyphs';

export function Cartouche({ locale, t }: { locale: Locale; t: Dictionary }) {
  const [name, setName] = useState(locale === 'ar' ? 'نفرتيتي' : 'Nefertiti');
  const glyphs = useMemo(() => toGlyphs(name), [name]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  async function download() {
    if (!glyphs.length) return;
    await document.fonts.load('64px "Noto Sans Egyptian Hieroglyphs"');
    const c = canvasRef.current!;
    const size = 72, pad = 70, w = Math.max(420, glyphs.length * (size + 6) + pad * 2 + 40), h = 340;
    c.width = w; c.height = h;
    const x = c.getContext('2d')!;
    x.fillStyle = '#f5eedd'; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#9a7a2c'; x.lineWidth = 6;
    const top = 90, bh = 150, r = bh / 2;
    x.beginPath(); x.roundRect(pad, top, w - pad * 2 - 30, bh, r); x.stroke();
    x.beginPath(); x.moveTo(w - pad - 18, top + 10); x.lineTo(w - pad - 18, top + bh - 10); x.stroke();
    x.fillStyle = '#1b1a17'; x.font = `${size}px "Noto Sans Egyptian Hieroglyphs"`; x.textBaseline = 'middle';
    let cx = pad + 45;
    for (const g of glyphs) { x.fillText(g, cx, top + bh / 2); cx += size + 6; }
    x.fillStyle = '#9a7a2c'; x.font = '600 26px Cinzel, serif'; x.textAlign = 'center'; x.fillText(name.trim().slice(0, 30), w / 2, 50);
    x.font = '16px Inter, sans-serif'; x.fillText('EGYPT – Beyond Time', w / 2, h - 30);
    const a = document.createElement('a');
    a.download = `cartouche-${name.trim().replace(/[^\p{L}\p{N}]+/gu, '-') || 'name'}.png`;
    a.href = c.toDataURL('image/png');
    a.click();
  }

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div>
        <h2 className="text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy-900">{t.cartouche.title}</h2>
        <p className="mt-3 max-w-lg text-ink/75">{t.cartouche.lead}</p>
        <label htmlFor="cartouche-name" className="sr-only">{t.cartouche.placeholder}</label>
        <input id="cartouche-name" className="field mt-6 max-w-md border-gold-dark/40 bg-white text-ink" value={name} maxLength={30} onChange={(e) => setName(e.target.value)} placeholder={t.cartouche.placeholder} dir="auto" autoComplete="off" />
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="button" className="btn btn-gold" onClick={download} disabled={!glyphs.length}><Icon name="download" size={18} />{t.cartouche.download}</button>
          <p className="text-xs text-ink/60">{t.cartouche.note}</p>
        </div>
      </div>
      <div className="flex justify-center">
        <div className="relative flex min-h-[150px] min-w-[260px] max-w-full items-center gap-1 overflow-x-auto rounded-full border-[5px] border-gold-dark bg-[#fffaf0] py-6 pe-14 ps-10 shadow-[0_20px_50px_-20px_rgba(154,122,44,.6)]" dir="ltr" aria-live="polite" aria-label={glyphs.length ? `${t.cartouche.title}: ${name}` : t.cartouche.empty}>
          <span className="absolute inset-y-4 end-5 w-[5px] rounded bg-gold-dark" aria-hidden="true" />
          {glyphs.length ? glyphs.map((g, i) => (
            <span key={i} className="font-glyph text-[clamp(2.4rem,6vw,3.6rem)] leading-none text-ink" style={{ animation: `float 4s ease-in-out ${i * 0.15}s infinite` }}>{g}</span>
          )) : <span className="px-4 text-sm text-ink/60">{t.cartouche.empty}</span>}
        </div>
      </div>
      <canvas ref={canvasRef} className="hidden" aria-hidden="true" />
    </div>
  );
}
