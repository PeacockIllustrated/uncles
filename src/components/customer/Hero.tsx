import Link from 'next/link';
import { Diamond } from './Ornaments';
import OpenNow from './OpenNow';
import { Cut, IMG, Lockup, Stage } from './Feature';

// Opening shot, after the first Instagram post: PANUOZZO set behind the
// stack, the outline crossing only the food. The food is a cutout on the
// dark, so it can rise and drift on its own. The wordmark sits in the dark
// beside or below it, never on the photo.
export default function Hero({ hours }: { hours: Record<string, string> | null }) {
  return (
    <section className="h3">
      <div className="h3-in">
        <Stage className="h3-stage">
          <span className="h3-glow" aria-hidden="true" />
          <span className="h3-bench" aria-hidden="true" />
          <span className="h3-shadow" aria-hidden="true" />
          <p className="h3-kick caps">
            <i aria-hidden="true" />
            <Diamond /> Baked fresh daily <Diamond />
            <i aria-hidden="true" />
          </p>
          <div className="wd w-pan" aria-hidden="true">
            PANUOZZO
          </div>
          <Cut
            className="h3-food"
            img={IMG.stack}
            priority
            drift={30}
            alt="A panuozzo from Uncle's, cut and stacked, with stracciatella"
            sizes="(min-width: 960px) 54vw, 115vw"
            outline={<div className="wd w-pan">PANUOZZO</div>}
          />
        </Stage>

        <div className="h3-copy">
          <Lockup as="h1" className="lock-hero" />
          <p className="h3-line">Panuozzo baked fresh daily, filled to order with Italian meats.</p>
          <div className="hero-cta">
            <Link href="#menu" className="btn solid">
              See the menu
            </Link>
            <Link href="#visit" className="btn">
              Find us
            </Link>
          </div>
          <OpenNow hours={hours} />
        </div>
      </div>
    </section>
  );
}
