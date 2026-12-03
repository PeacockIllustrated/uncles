import Image from 'next/image';
import Link from 'next/link';
import { Diamond } from './Ornaments';
import OpenNow from './OpenNow';
import { Cut, IMG, Lockup, Outline, Stage } from './Feature';

const FULL = { x: 0, y: 0, w: 100 };

// Opening shot, after the first Instagram post: PANUOZZO set behind the
// stack, the outline crossing only the food. The wordmark sits on mallard
// beside it, never on the photo.
export default function Hero({ hours }: { hours: Record<string, string> | null }) {
  return (
    <section className="hero2">
      <div className="hero2-stage">
        <Stage ratio="1440 / 1300" className="st-hero">
          <Image
            className="st-bg"
            src="/social/hero-bg.webp"
            alt=""
            fill
            priority
            quality={70}
            sizes="(min-width: 960px) 60vw, 100vw"
          />
          <p className="st-eyebrow caps">
            <Diamond /> Baked fresh daily <Diamond />
          </p>
          <div className="wd w-pan" aria-hidden="true">
            PANUOZZO
          </div>
          <Cut img={IMG.heroCut} place={FULL} priority alt="A panuozzo from Uncle's, cut and stacked" sizes="(min-width: 960px) 60vw, 100vw" />
          <Outline img={IMG.heroCut} place={FULL}>
            <div className="wd w-pan">PANUOZZO</div>
          </Outline>
        </Stage>
      </div>

      <div className="hero2-copy">
        <Lockup as="h1" className="lock-hero" />
        <p className="hero2-lede">
          Soft panuozzo, baked fresh daily and filled to order with Italian meats. Eat in or take away, on Spence
          Terrace in North Shields.
        </p>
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
    </section>
  );
}
