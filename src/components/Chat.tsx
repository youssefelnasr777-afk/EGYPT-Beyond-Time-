'use client';
import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { RichText } from './RichText';
import type { Dictionary, Locale } from '@/lib/i18n';

type Msg = { role: 'user' | 'assistant'; content: string };
const STORE = 'egybot:v1';

export function Chat({ locale, t, compact = false, promptFromUrl = false }: { locale: Locale; t: Dictionary; compact?: boolean; promptFromUrl?: boolean }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const listRef = useRef<HTMLDivElement>(null);
  const sentInitial = useRef(false);

  useEffect(() => {
    try { const raw = sessionStorage.getItem(STORE); if (raw) setMessages(JSON.parse(raw)); } catch {}
  }, []);
  useEffect(() => {
    try { sessionStorage.setItem(STORE, JSON.stringify(messages.slice(-30))); } catch {}
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);
  useEffect(() => {
    if (!promptFromUrl || sentInitial.current) return;
    const q = new URLSearchParams(window.location.search).get('q');
    if (q) {
      sentInitial.current = true;
      history.replaceState(null, '', window.location.pathname);
      void send(q.slice(0, 1500));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [promptFromUrl]);

  async function send(text: string) {
    const q = text.trim().slice(0, 1500);
    if (!q || busy) return;
    setError('');
    const next: Msg[] = [...messages, { role: 'user', content: q }];
    setMessages([...next, { role: 'assistant', content: '' }]);
    setInput('');
    setBusy(true);
    try {
      const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ locale, messages: next.slice(-12) }) });
      if (!res.ok || !res.body) {
        const code = res.status;
        const msg = code === 429 ? t.bot.limit : code === 503 ? t.bot.notConfigured : t.bot.error;
        setMessages(next);
        setError(msg);
        return;
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let acc = '';
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += dec.decode(value, { stream: true });
        setMessages([...next, { role: 'assistant', content: acc }]);
      }
      if (!acc.trim()) { setMessages(next); setError(t.bot.error); }
    } catch {
      setMessages(next);
      setError(t.bot.error);
    } finally {
      setBusy(false);
    }
  }

  const empty = messages.length === 0;
  return (
    <div className={`flex min-h-0 flex-col ${compact ? 'h-full' : 'h-[min(70vh,680px)]'}`}>
      <div ref={listRef} className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4" aria-live="polite" aria-busy={busy}>
        <div className="flex gap-3">
          <BotAvatar />
          <div className="max-w-[85%] rounded-2xl rounded-ss-sm bg-white/[0.06] px-4 py-3 text-[15px] leading-relaxed">{t.bot.welcome}</div>
        </div>
        {messages.map((m, i) =>
          m.role === 'user' ? (
            <div key={i} className="flex justify-end"><div className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-se-sm bg-gold px-4 py-3 text-[15px] text-navy-950" dir="auto">{m.content}</div></div>
          ) : (
            <div key={i} className="flex gap-3">
              <BotAvatar />
              <div className="max-w-[85%] rounded-2xl rounded-ss-sm bg-white/[0.06] px-4 py-3 text-[15px] leading-relaxed" dir="auto">
                {m.content ? <RichText text={m.content} /> : <span className="inline-flex items-center gap-2 text-papyrus/70"><Dots /> {t.bot.thinking}</span>}
              </div>
            </div>
          ),
        )}
        {error && <p role="alert" className="rounded-xl border border-ochre/50 bg-ochre/10 px-4 py-3 text-sm">{error}</p>}
        {empty && (
          <div className="flex flex-wrap gap-2 pt-2">
            {t.bot.suggestions.map((s) => (
              <button key={s} type="button" className="chip text-start text-[13.5px] hover:border-gold-light" onClick={() => send(s)}>{s}</button>
            ))}
          </div>
        )}
      </div>
      <form className="border-t border-gold/15 p-3" onSubmit={(e) => { e.preventDefault(); void send(input); }}>
        <div className="flex items-end gap-2">
          <label htmlFor={compact ? 'bot-input-w' : 'bot-input'} className="sr-only">{t.bot.placeholder}</label>
          <textarea
            id={compact ? 'bot-input-w' : 'bot-input'}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void send(input); } }}
            rows={1}
            maxLength={1500}
            placeholder={t.bot.placeholder}
            className="field max-h-32 resize-none"
            dir="auto"
          />
          <button type="submit" className="btn btn-gold !h-[46px] !w-[46px] !p-0" disabled={busy || !input.trim()} aria-label={t.bot.send}>
            <Icon name="send" size={20} className="rtl:-scale-x-100" />
          </button>
        </div>
        <div className="mt-2 flex items-center justify-between gap-3 text-[11.5px] text-papyrus/50">
          <span>{t.bot.disclaimer}</span>
          {!empty && <button type="button" className="shrink-0 underline-offset-2 hover:text-gold-light hover:underline" onClick={() => { setMessages([]); setError(''); }}>{t.bot.clear}</button>}
        </div>
      </form>
    </div>
  );
}

function BotAvatar() {
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold-light to-gold-dark text-navy-950" aria-hidden="true">
      <Icon name="ankh" size={18} />
    </span>
  );
}
function Dots() {
  return <span className="inline-flex gap-1" aria-hidden="true">{[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" style={{ animationDelay: `${i * 0.2}s` }} />)}</span>;
}
