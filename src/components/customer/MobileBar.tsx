'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Thumb-reach actions on phones: the two things people come for. On the home
// page it waits until the hero (which has the same two buttons) is passed.
export default function MobileBar() {
  const pathname = usePathname();
  const home = pathname === '/';
  const [past, setPast] = useState(false);

  useEffect(() => {
    if (!home) return;
    const on = () => setPast(window.scrollY > window.innerHeight * 0.75);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [home]);

  if (pathname.startsWith('/admin')) return null;
  return (
    <div className={`mbar${home && !past ? ' off' : ''}`}>
      <Link href="/#menu">See the menu</Link>
      <Link href="/contact" className="solid">
        Find us
      </Link>
    </div>
  );
}
