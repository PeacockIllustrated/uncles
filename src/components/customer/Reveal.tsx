'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Fades [data-reveal] blocks up as they enter the viewport, and gives the
// band cutouts ([data-par]) a gentle scroll parallax, transform only.
// Without JS, or with reduced motion, everything is simply visible and still.
export default function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    root.classList.add('rv');
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.in)'));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));

    // Parallax: only cutouts on screen are updated, once per frame.
    const par = Array.from(document.querySelectorAll<HTMLElement>('[data-par]'));
    const live = new Set<HTMLElement>();
    const po = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const el = e.target as HTMLElement;
        if (e.isIntersecting) live.add(el);
        else live.delete(el);
      }
      kick();
    });
    par.forEach((el) => po.observe(el));
    let raf = 0;
    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      live.forEach((el) => {
        const r = (el.parentElement ?? el).getBoundingClientRect();
        const c = (r.top + r.height / 2 - vh / 2) / vh; // stage centre vs screen centre
        el.style.setProperty('--py', `${(-c * Number(el.dataset.par)).toFixed(1)}px`);
      });
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener('scroll', kick, { passive: true });

    return () => {
      io.disconnect();
      po.disconnect();
      window.removeEventListener('scroll', kick);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return null;
}
