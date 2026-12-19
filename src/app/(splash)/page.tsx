import Link from 'next/link';
import { Img } from '@/components/ui';

export default function LanguageSplash() {
  return (
    <main className="relative isolate flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-5 py-16 text-center">
      <div className="absolute inset-0 -z-20">
        <Img src="pyramids" alt="" priority sizes="100vw" className="h-full w-full scale-110 animate-[float_14s_ease-in-out_infinite] object-cover opacity-55" />
      </div>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_35%,rgba(232,205,132,.18),transparent_55%),linear-gradient(180deg,rgba(8,17,42,.55),rgba(8,17,42,.92)_70%,#08112a)]" />
      <div className="pattern absolute inset-0 -z-10 opacity-40" />

      <svg width="64" height="64" viewBox="0 0 40 40" aria-hidden="true" className="mb-6">
        <defs><linearGradient id="sg" x1="0" x2="1"><stop offset="0" stopColor="#9a7a2c" /><stop offset=".5" stopColor="#e8cd84" /><stop offset="1" stopColor="#c9a54c" /></linearGradient></defs>
        <path d="M20 4 L37 34 H3 Z" fill="none" stroke="url(#sg)" strokeWidth="1.6" />
        <path d="M20 4 L25 34" stroke="url(#sg)" strokeWidth="1.2" />
        <circle cx="20" cy="22" r="3" fill="#e8cd84" />
      </svg>

      <h1 className="font-[Cinzel] text-[clamp(2.4rem,8vw,5.6rem)] font-bold leading-none" dir="ltr">
        <span className="gold-text animate-shimmer">EGYPT</span>
        <span className="mt-2 block text-[0.42em] tracking-[0.32em] text-papyrus">BEYOND TIME</span>
      </h1>
      <p className="mt-6 font-['Reem_Kufi'] text-2xl text-gold-light md:text-3xl">مصر.. حضارة تتجاوز الزمن</p>
      <p className="mt-2 font-[Cinzel] text-sm tracking-wide text-papyrus/70" dir="ltr">A civilization beyond time</p>

      <div className="thread my-10 w-full max-w-md" />

      <p className="mb-5 text-papyrus/85">
        <span className="font-['IBM_Plex_Sans_Arabic']">اختر لغتك</span>
        <span className="mx-3 text-gold/60" aria-hidden="true">•</span>
        <span className="font-[Inter]" lang="en">Choose your language</span>
      </p>
      <div className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
        <Link href="/ar" hrefLang="ar" lang="ar" className="btn btn-gold h-16 flex-1 font-['Reem_Kufi'] text-2xl">العربية</Link>
        <Link href="/en" hrefLang="en" lang="en" className="btn btn-ghost h-16 flex-1 font-[Cinzel] text-xl">English</Link>
      </div>
      <p className="mt-6 max-w-md text-xs text-papyrus/55">
        سنتذكر اختيارك ويمكنك تغييره في أي وقت · <span lang="en">We’ll remember your choice; change it anytime.</span>
      </p>
    </main>
  );
}
