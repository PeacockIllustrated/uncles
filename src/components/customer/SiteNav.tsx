'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/', label: 'Menu' },
  { href: '/about', label: 'About' },
  { href: '/team', label: 'Team' },
  { href: '/contact', label: 'Visit' },
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (pathname.startsWith('/admin')) return null;

  return (
    <>
      <header className={`nav${solid ? ' solid' : ''}${open ? ' open' : ''}`}>
        <Link href="/" className="nav-brand" onClick={() => setOpen(false)}>
          UNCLE&apos;S
        </Link>
        <nav className="nav-links" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={pathname === l.href ? 'on' : ''}>
              {l.label}
            </Link>
          ))}
        </nav>
        <span className="nav-place">North Shields · NE30</span>
        <button
          type="button"
          className="nav-burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </header>

      <div className={`sheetnav${open ? ' open' : ''}`} aria-hidden={!open}>
        <div className="sheetnav-inner">
          {LINKS.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              tabIndex={open ? 0 : -1}
              className={pathname === l.href ? 'on' : ''}
              style={{ transitionDelay: open ? `${120 + i * 70}ms` : '0ms' }}
              onClick={() => setOpen(false)}
            >
              <span className="sheetnav-num">0{i + 1}</span>
              {l.label}
            </Link>
          ))}
        </div>
        <div className="sheetnav-foot">
          <span>Panuozzo &amp; Sandwiches</span>
          <span className="dia" aria-hidden="true" />
          <span>North Shields</span>
        </div>
      </div>
    </>
  );
}
