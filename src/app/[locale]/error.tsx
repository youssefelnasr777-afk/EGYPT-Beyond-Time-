'use client';
import { useEffect } from 'react';

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  const ar = typeof document !== 'undefined' && document.documentElement.lang === 'ar';
  return (
    <section className="wrap flex min-h-[60vh] flex-col items-center justify-center pt-24 text-center">
      <h1 className="text-3xl">{ar ? 'حدث خطأ غير متوقع' : 'Something went wrong'}</h1>
      <p className="mt-3 text-papyrus/70">{ar ? 'نعتذر، حاول مرة أخرى.' : 'Sorry — please try again.'}</p>
      <button type="button" onClick={reset} className="btn btn-gold mt-6">{ar ? 'إعادة المحاولة' : 'Try again'}</button>
    </section>
  );
}
