import Link from 'next/link';
import type { MenuSection } from '@/lib/types';
import { formatPrice } from '@/lib/format';
import { Diamond } from './Ornaments';
import OpenNow from './OpenNow';

// The shop sign, gilded, beside the printed menu card lying on the counter.
// The card's prices are the lowest live price in each section.
export default function Hero({ sections, hours }: { sections: MenuSection[]; hours: Record<string, string> | null }) {
  const rows = sections
    .map((s) => {
      // The sweet Dolce is not a signature panuozzo, so it doesn't set "from".
      const items = s.slug === 'panuozzi' ? s.items.filter((i) => !i.is_feature) : s.items;
      const p = items.flatMap((i) => i.sizes.map((z) => z.price_pence));
      return p.length ? { slug: s.slug, title: s.title, from: Math.min(...p) } : null;
    })
    .filter(Boolean) as { slug: string; title: string; from: number }[];

  return (
    <section className="hero">
      <div className="hero-sign">
        <div className="hero-eyebrow caps">
          <Diamond /> North Shields · NE30 <Diamond />
        </div>
        <h1 className="gild hero-word">
          UNCLE&apos;S<span className="sr-only"> Panuozzo &amp; Sandwiches, North Shields</span>
        </h1>
        <p className="hero-kind">Panuozzo &amp; Sandwiches</p>
        <p className="hero-lede">
          Soft, oven-baked panuozzo from southern Italy, baked through the day and filled to order.
        </p>
        <div className="hero-cta">
          <Link href="#menu" className="btn solid">
            See the menu
          </Link>
          <Link href="/contact" className="btn">
            Find us
          </Link>
        </div>
        <OpenNow hours={hours} />
      </div>

      <Link href="#menu" className="card-stack" aria-label="Jump to the full menu">
        <span className="card-back" aria-hidden="true" />
        <div className="card">
          <div className="card-head">
            <span className="caps">Menu N° 01</span>
            <span className="card-brand">UNCLE&apos;S</span>
            <span className="card-rule">
              <i />
              <Diamond />
              <i />
            </span>
          </div>
          <ul className="card-rows">
            {rows.map((r) => (
              <li key={r.slug}>
                <span>{r.title}</span>
                <span className="dots" />
                <span className="card-from">
                  <small>from</small> {formatPrice(r.from)}
                </span>
              </li>
            ))}
          </ul>
          <div className="card-foot caps">Freshly baked daily · Premium ingredients</div>
        </div>
      </Link>
    </section>
  );
}
