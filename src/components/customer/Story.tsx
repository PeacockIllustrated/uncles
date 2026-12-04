import Link from 'next/link';
import Anatomy from './Anatomy';

// What a panuozzo is, then each signature one built up layer by layer.
export default function Story({ items, more = true }: { items: { slug: string; name: string; description: string | null }[]; more?: boolean }) {
  return (
    <section className="story">
      <div className="story-top">
        <div data-reveal>
          <span className="caps gold">The panuozzo</span>
          <p className="story-big">
            A soft, oven-baked bread from southern Italy, baked fresh through the day and filled to order.
          </p>
        </div>
        <div className="story-side" data-reveal>
          <p>
            Prosciutto crudo, stracciatella, mortadella al pistachio, grilled Mediterranean vegetables. Simple
            Italian ingredients, treated with care. Alongside the panuozzi we pour proper Italian coffee and finish
            with tiramisu and cannoli.
          </p>
          {more ? (
            <Link href="/about" className="link-arrow">
              Our story <span aria-hidden="true">→</span>
            </Link>
          ) : null}
        </div>
      </div>
      {items.length ? (
        <div data-reveal>
          <Anatomy items={items} />
        </div>
      ) : null}
    </section>
  );
}
