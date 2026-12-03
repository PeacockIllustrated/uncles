'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Thumb-reach actions on phones: the two things people come for.
export default function MobileBar() {
  const pathname = usePathname();
  if (pathname.startsWith('/admin')) return null;
  return (
    <div className="mbar">
      <Link href="/#menu">See the menu</Link>
      <Link href="/contact" className="solid">
        Find us
      </Link>
    </div>
  );
}
