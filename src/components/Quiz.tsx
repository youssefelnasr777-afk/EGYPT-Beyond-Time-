'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from './Icon';
import type { Dictionary, Locale } from '@/lib/i18n';

export type Q = { id: number; level: 'easy' | 'medium' | 'hard'; type: 'mcq' | 'tf'; q: string; options: string[]; correct: number; ex: string };
type Level = Q['level'];
type Answer = { q: Q; order: number[]; picked: number | null; ok: boolean; pts: number };
const BASE: Record<Level, number> = { easy: 100, medium: 150, hard: 200 };
const TIME = 20;
const BEST = 'egypt-challenge-best:v1';

function shuffle<T>(a: T[]): T[] {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
  return x;
}

export function Quiz({ questions, t, locale }: { questions: Q[]; t: Dictionary; locale: Locale }) {
  const [level, setLevel] = useState<Level>('easy');
  const [count, setCount] = useState(10);
  const [timer, setTimer] = useState(true);
  const [phase, setPhase] = useState<'setup' | 'play' | 'done'>('setup');
  const [deck, setDeck] = useState<{ q: Q; order: number[] }[]>([]);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [left, setLeft] = useState(TIME);
  const [best, setBest] = useState<Record<string, number>>({});
  const [record, setRecord] = useState(false);
  const [copied, setCopied] = useState(false);
  const headRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => { try { setBest(JSON.parse(localStorage.getItem(BEST) || '{}')); } catch {} }, []);
  const pool = useMemo(() => questions.filter((q) => q.level === level), [questions, level]);
  const current = deck[i];
  const answered = answers.length > i;
  const score = answers.reduce((a, x) => a + x.pts, 0);

  useEffect(() => {
    if (phase !== 'play' || !timer || answered) return;
    if (left <= 0) { answer(null); return; }
    const id = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left, phase, timer, answered]);
  useEffect(() => { headRef.current?.focus(); }, [i, phase]);

  function start() {
    const d = shuffle(pool).slice(0, Math.min(count, pool.length)).map((q) => ({ q, order: q.type === 'tf' ? q.options.map((_, k) => k) : shuffle(q.options.map((_, k) => k)) }));
    setDeck(d); setI(0); setAnswers([]); setLeft(TIME); setRecord(false); setCopied(false); setPhase('play');
  }
  function answer(opt: number | null) {
    if (!current || answered) return;
    const ok = opt === current.q.correct;
    const pts = ok ? BASE[level] + (timer ? Math.round(left * 2.5) : 0) : 0;
    setAnswers((a) => [...a, { ...current, picked: opt, ok, pts }]);
  }
  function next() {
    if (i + 1 < deck.length) { setI(i + 1); setLeft(TIME); return; }
    const total = answers.reduce((a, x) => a + x.pts, 0);
    const prev = best[level] ?? 0;
    if (total > prev) {
      const nb = { ...best, [level]: total };
      setBest(nb); setRecord(true);
      try { localStorage.setItem(BEST, JSON.stringify(nb)); } catch {}
    }
    setPhase('done');
  }

  if (phase === 'setup') {
    return (
      <div className="mx-auto max-w-3xl card p-6 md:p-10">
        <h2 ref={headRef} tabIndex={-1} className="text-3xl outline-none">{t.quiz.title}</h2>
        <fieldset className="mt-8">
          <legend className="mb-3 font-semibold">{t.quiz.level}</legend>
          <div className="grid gap-3 sm:grid-cols-3">
            {(['easy', 'medium', 'hard'] as const).map((l) => (
              <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)} className={`rounded-2xl border p-5 text-start transition-colors ${level === l ? 'border-gold bg-gold/15' : 'border-gold/25 hover:border-gold/60'}`}>
                <span className="flex gap-1 text-gold" aria-hidden="true">{Array.from({ length: l === 'easy' ? 1 : l === 'medium' ? 2 : 3 }).map((_, k) => <Icon key={k} name="pyramid" size={18} />)}</span>
                <span className="mt-2 block font-display text-xl">{t.quiz.levels[l]}</span>
                <span className="mt-1 block text-xs text-papyrus/60">{t.quiz.best}: {best[l] ?? 0}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <fieldset>
            <legend className="mb-3 font-semibold">{t.quiz.count}</legend>
            <div className="flex gap-2">{[5, 10, 15].map((n) => <button key={n} type="button" aria-pressed={count === n} onClick={() => setCount(n)} className="chip">{n}</button>)}</div>
          </fieldset>
          <label className="flex cursor-pointer items-center gap-3 self-end rounded-xl border border-gold/25 p-3">
            <input type="checkbox" checked={timer} onChange={(e) => setTimer(e.target.checked)} className="h-5 w-5 accent-[#c9a54c]" />
            <span className="text-sm">{t.quiz.timer}</span>
          </label>
        </div>
        <button type="button" onClick={start} className="btn btn-gold mt-8 w-full text-lg sm:w-auto"><Icon name="play" size={18} />{t.quiz.start}</button>
      </div>
    );
  }

  if (phase === 'done') {
    const correct = answers.filter((a) => a.ok).length;
    const ratio = correct / answers.length;
    const grade = t.quiz.grades[ratio >= 0.9 ? 3 : ratio >= 0.6 ? 2 : ratio >= 0.3 ? 1 : 0];
    const text = `${t.quiz.title} — ${t.quiz.levels[level]}: ${correct}/${answers.length} · ${score} ${t.quiz.score} 🏺 EGYPT – Beyond Time`;
    return (
      <div className="mx-auto max-w-3xl">
        <div className="card relative overflow-hidden p-8 text-center md:p-12">
          <div className="pattern absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="relative">
            <h2 ref={headRef} tabIndex={-1} className="text-2xl text-gold-light outline-none">{t.quiz.resultTitle}</h2>
            <p className="mt-4 font-[Cinzel] text-6xl font-bold" dir="ltr">{score}</p>
            <p className="mt-2 text-papyrus/75">{correct} / {answers.length} · {t.quiz.levels[level]}</p>
            {record && <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1.5 font-semibold text-navy-950"><Icon name="crown" size={18} />{t.quiz.newBest}</p>}
            <p className="mt-4 font-display text-xl">{grade}</p>
            <p className="mt-1 text-sm text-papyrus/60">{t.quiz.best}: {best[level] ?? score}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={start} className="btn btn-gold"><Icon name="refresh" size={18} />{t.quiz.again}</button>
              <button type="button" onClick={() => setPhase('setup')} className="btn btn-ghost">{t.quiz.changeLevel}</button>
              <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(text); setCopied(true); } catch {} }} className="btn btn-ghost"><Icon name={copied ? 'check' : 'copy'} size={18} />{copied ? t.quiz.copied : t.quiz.share}</button>
            </div>
          </div>
        </div>
        <h3 className="mb-4 mt-10 text-2xl">{t.quiz.review}</h3>
        <ol className="space-y-3">
          {answers.map((a, k) => (
            <li key={k} className={`card border-s-4 p-5 ${a.ok ? 'border-s-faience' : 'border-s-ochre'}`}>
              <p className="font-semibold">{k + 1}. {a.q.q}</p>
              <p className="mt-2 text-sm"><span className="text-papyrus/60">{t.quiz.correctAnswer}:</span> <span className="text-gold-light">{a.q.options[a.q.correct]}</span></p>
              <p className="mt-1 text-sm text-papyrus/70">{a.q.ex}</p>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  const a = answers[i];
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4 flex items-center justify-between text-sm">
        <span>{t.quiz.question} {i + 1} {t.quiz.of} {deck.length}</span>
        <span className="font-semibold text-gold-light">{t.quiz.score}: {score}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuemin={0} aria-valuemax={deck.length} aria-valuenow={i + (answered ? 1 : 0)}>
        <div className="h-full bg-gradient-to-r from-gold-dark to-gold-light transition-all" style={{ width: `${((i + (answered ? 1 : 0)) / deck.length) * 100}%` }} />
      </div>
      <div className="card mt-6 p-6 md:p-10" key={current.q.id} style={{ animation: 'fadeUp .4s ease' }}>
        {timer && (
          <div className="mb-5 flex items-center gap-3">
            <Icon name="clock" size={18} className={left <= 5 && !answered ? 'text-ochre' : 'text-gold-light'} />
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10"><div className={`h-full transition-all duration-1000 ease-linear ${left <= 5 ? 'bg-ochre' : 'bg-gold'}`} style={{ width: `${(left / TIME) * 100}%` }} /></div>
            <span className="w-10 text-end text-sm tabular-nums" aria-live="off">{left}{t.quiz.seconds}</span>
          </div>
        )}
        <h2 ref={headRef} tabIndex={-1} className="text-2xl font-semibold leading-snug outline-none md:text-3xl" style={{ fontFamily: "var(--font-sans)" }}>{current.q.q}</h2>
        <div className={`mt-8 grid gap-3 ${current.q.type === 'tf' ? 'sm:grid-cols-2' : ''}`}>
          {current.order.map((k) => {
            const isCorrect = k === current.q.correct, isPicked = a?.picked === k;
            const state = !answered ? 'border-gold/25 hover:border-gold hover:bg-gold/10' : isCorrect ? 'border-faience bg-faience/20' : isPicked ? 'border-ochre bg-ochre/20' : 'border-gold/10 opacity-60';
            return (
              <button key={k} type="button" disabled={answered} onClick={() => answer(k)} className={`flex min-h-[56px] items-center justify-between gap-3 rounded-2xl border px-5 py-3 text-start text-lg transition-colors ${state}`}>
                <span>{current.q.options[k]}</span>
                {answered && isCorrect && <Icon name="check" size={22} className="text-[#7ee0d6]" />}
                {answered && isPicked && !isCorrect && <Icon name="x" size={22} className="text-[#ffb48f]" />}
              </button>
            );
          })}
        </div>
        {answered && (
          <div className="mt-6 rounded-2xl bg-white/[0.05] p-5" role="status">
            <p className={`font-semibold ${a.ok ? 'text-[#7ee0d6]' : 'text-[#ffb48f]'}`}>
              {a.ok ? t.quiz.correct : a.picked === null ? t.quiz.timeUp : t.quiz.wrong}
              {a.ok && timer && a.pts > BASE[level] && <span className="ms-2 text-sm text-gold-light">+{a.pts - BASE[level]} {t.quiz.bonus}</span>}
            </p>
            <p className="mt-2 text-papyrus/85">{current.q.ex}</p>
            <button type="button" onClick={next} className="btn btn-gold mt-5">{i + 1 < deck.length ? t.quiz.next : t.quiz.finish}<Icon name="arrow" size={18} className="rtl:rotate-180" /></button>
          </div>
        )}
      </div>
    </div>
  );
}
