import Link from 'next/link';
import { Diamond } from './Ornaments';

export default function SiteFooter() {
  return (
    <footer className="foot">
      <div className="foot-top wrap">
        <div>
          <div className="foot-brand">UNCLE&apos;S</div>
          <div className="caps">Panuozzo &amp; Sandwiches</div>
        </div>
        <nav className="foot-nav" aria-label="Footer">
          <Link href="/">Menu</Link>
          <Link href="/about">About</Link>
          <Link href="/team">Team</Link>
          <Link href="/contact">Visit</Link>
        </nav>
        <div className="foot-trio caps">
          Freshly baked daily <Diamond /> Premium ingredients
          <br />
          North Shields · NE30
        </div>
      </div>
      <div className="foot-giant" aria-hidden="true">
        UNCLE&apos;S
      </div>
      <div className="foot-base wrap caps">
        <span>© {new Date().getFullYear()} Uncle&apos;s</span>
        <a href="https://tompeacock.co.uk" target="_blank" rel="noopener">
          Site by Tom Peacock Studios
        </a>
      </div>
    </footer>
  );
}
