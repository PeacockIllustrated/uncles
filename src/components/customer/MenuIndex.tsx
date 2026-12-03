'use client';

import { useEffect, useRef, useState } from 'react';

// Sticky section index. Highlights the section in view and keeps the active
// chip scrolled into sight on phones.
export default function MenuIndex({ items }: { items: { slug: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.slug);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.slug)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting);
        if (vis.length) setActive(vis[0].target.id);
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  useEffect(() => {
    const chip = bar.current?.querySelector<HTMLElement>(`[data-slug="${active}"]`);
    const b = bar.current;
    if (chip && b) b.scrollTo({ left: chip.offsetLeft - b.clientWidth / 2 + chip.clientWidth / 2, behavior: 'smooth' });
  }, [active]);

  return (
    <div className="mindex">
      <div className="mindex-bar" ref={bar}>
        {items.map((i, n) => (
          <a key={i.slug} href={`#${i.slug}`} data-slug={i.slug} className={active === i.slug ? 'on' : ''}>
            <span className="mindex-n">{["I","II","III","IV","V","VI","VII","VIII"][n] ?? n + 1}</span>
            {i.title}
          </a>
        ))}
      </div>
    </div>
  );
}
