'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Awning from './Awning';

const LINKS = [
  { href: '/#menu', label: 'Menu', match: '/' },
  { href: '/about', label: 'Our story', match: '/about' },
  { href: '/team', label: 'Family', match: '/team' },
  { href: '/contact', label: 'Visit', match: '/contact' },
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (pathname.startsWith('/admin')) return null;

  return (
    <>
      <Awning />
      <header className={`nav${open ? ' open' : ''}`}>
        <div className="nav-in">
          <Link href="/" className="nav-brand" onClick={() => setOpen(false)}>
            UNCLE&apos;S
          </Link>
          <nav className="nav-links" aria-label="Main">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={pathname === l.match ? 'on' : ''}>
                {l.label}
              </Link>
            ))}
          </nav>
          <span className="nav-place">North Shields</span>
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
        </div>
      </header>

      <div className={`sheet${open ? ' open' : ''}`} aria-hidden={!open}>
        <nav className="sheet-links" aria-label="Mobile">
          {LINKS.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              tabIndex={open ? 0 : -1}
              className={pathname === l.match ? 'on' : ''}
              style={{ transitionDelay: open ? `${80 + i * 50}ms` : '0ms' }}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="sheet-foot">
          <span className="dia" aria-hidden="true" />
          Panuozzo &amp; Sandwiches · North Shields
        </div>
      </div>
    </>
  );
}
