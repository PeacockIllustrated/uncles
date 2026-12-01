import Link from 'next/link';
import { Diamond } from './Ornaments';

// What a panuozzo is, in Uncle's own words, with a few facts from the menu.
export default function Intro({ count, sizes }: { count: number; sizes: string[] }) {
  return (
    <section className="intro wrap">
      <div className="intro-lead" data-reveal>
        <span className="caps intro-eyebrow">
          <Diamond /> The panuozzo
        </span>
        <p className="intro-big">
          A soft, oven-baked bread from southern Italy, baked fresh through the day and{' '}
          <em>filled to order.</em>
        </p>
      </div>
      <div className="intro-side" data-reveal>
        <p>
          Prosciutto crudo, stracciatella, mortadella al pistachio, grilled Mediterranean vegetables.
          Simple Italian ingredients, treated with care. Alongside the panuozzi we pour proper Italian
          coffee and finish with tiramisu and cannoli.
        </p>
        <Link href="/about" className="link-arrow caps">
          Our story <span aria-hidden="true">→</span>
        </Link>
      </div>
      <dl className="facts" data-reveal>
        <div>
          <dt className="facts-n">{count}</dt>
          <dd className="caps">Signature panuozzi</dd>
        </div>
        {sizes.length ? (
          <div>
            <dt className="facts-n">{sizes.length}</dt>
            <dd className="caps">Sizes · {sizes.join(' & ')}</dd>
          </div>
        ) : null}
        <div>
          <dt className="facts-n">
            <Diamond />
          </dt>
          <dd className="caps">Freshly baked daily</dd>
        </div>
      </dl>
    </section>
  );
}
