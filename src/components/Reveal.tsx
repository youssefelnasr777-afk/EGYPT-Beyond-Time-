'use client';
import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Progressive reveal-on-scroll: content is fully visible without JavaScript (good for SEO and accessibility);
 * once hydrated, elements below the fold fade/slide in when they enter the viewport.
 */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) return; // already visible: never hide it
    el.classList.add('rv-hidden');
    const show = () => {
      el.style.transitionDelay = `${delay}s`;
      el.classList.remove('rv-hidden');
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
    const io = new IntersectionObserver(([e]) => e.isIntersecting && show(), { rootMargin: '0px 0px -60px 0px' });
    // Safety net for fast jumps (anchors, find-in-page): anything above the fold bottom is revealed
    const onScroll = () => { if (el.getBoundingClientRect().top < window.innerHeight) show(); };
    io.observe(el);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, [delay]);
  return <div ref={ref} className={`rv ${className}`}>{children}</div>;
}
