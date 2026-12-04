import Image from 'next/image';
import type { ReactNode } from 'react';
import { Diamond } from './Ornaments';
import { FrameLine, Lockup } from './Feature';

// Editorial blocks for the interior pages: a photo opener, a photo chapter,
// the "coming soon" family wall and the visit facts. Photos are Uncle's own.

type Photo = { src: string; alt: string; w: number; h: number };

export const PHOTOS = {
  slicer: { src: '/photos/roman-slicer.webp', alt: 'Roman slicing prosciutto at the slicer', w: 1000, h: 1250 },
  bread: { src: '/photos/roman-bread.webp', alt: 'Roman holding a freshly baked panuozzo bread', w: 1000, h: 1250 },
  shop: { src: '/photos/roman-shop.webp', alt: "Roman smiling behind the counter at Uncle's", w: 720, h: 900 },
  counter: {
    src: '/photos/counter.webp',
    alt: 'Spicy salami and peppers on panuozzo bread at the counter',
    w: 1000,
    h: 1042,
  },
  pov: {
    src: '/photos/counter-pov.webp',
    alt: 'A panuozzo held up over the counter, with the fillings below',
    w: 720,
    h: 624,
  },
} satisfies Record<string, Photo>;

function Framed({
  photo,
  caption,
  priority,
  sizes,
}: {
  photo: Photo;
  caption?: string;
  priority?: boolean;
  sizes: string;
}) {
  return (
    <figure className="pf">
      <div className="pf-box">
        <span className="pf-back" aria-hidden="true" />
        <div className="pf-img" style={{ aspectRatio: `${photo.w} / ${photo.h}` }}>
          <Image src={photo.src} alt={photo.alt} fill priority={priority} sizes={sizes} quality={76} />
        </div>
      </div>
      {caption ? (
        <figcaption className="caps">
          <Diamond /> {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function PhotoHero({
  eyebrow,
  title,
  line,
  photo,
  caption,
  children,
}: {
  eyebrow: string;
  title: string;
  line?: ReactNode;
  photo: Photo;
  caption?: string;
  children?: ReactNode;
}) {
  return (
    <section className="ph2">
      <div className="ph2-in">
        <div className="ph2-copy">
          <p className="hero-eyebrow caps">
            <Diamond /> {eyebrow} <Diamond />
          </p>
          <h1 className="gild ph2-t">{title}</h1>
          <span className="ph2-rule" aria-hidden="true" />
          {line ? <p className="ph2-l">{line}</p> : null}
          {children}
        </div>
        <div className="ph2-fig">
          <Framed photo={photo} caption={caption} priority sizes="(min-width: 960px) 40vw, 86vw" />
        </div>
      </div>
    </section>
  );
}

export function Chapter({
  kicker,
  title,
  children,
  photo,
  caption,
  tone = 'green',
  flip = false,
}: {
  kicker: string;
  title: ReactNode;
  children?: ReactNode;
  photo: Photo;
  caption?: string;
  tone?: 'green' | 'cream';
  flip?: boolean;
}) {
  return (
    <section className={`fb fb-${tone} chap${flip ? ' flip' : ''}`}>
      <FrameLine />
      <div className="fb-in">
        <div className="chap-fig" data-reveal>
          <Framed photo={photo} caption={caption} sizes="(min-width: 960px) 38vw, 86vw" />
        </div>
        <div className="chap-copy" data-reveal>
          <span className="caps gold">{kicker}</span>
          <h2 className="chap-t">{title}</h2>
          <span className="fb-rule" aria-hidden="true" />
          {children}
          <Lockup className={`lock-sm${tone === 'cream' ? ' lock-ink' : ''}`} />
        </div>
      </div>
    </section>
  );
}

// Empty portrait frames, waiting for the rest of the family.
export function ComingSoon() {
  return (
    <section className="fb fb-green soon">
      <FrameLine />
      <div className="fb-in">
        <header className="soon-h" data-reveal>
          <span className="caps gold">The rest of the family</span>
          <h2 className="soon-t">
            More faces, <em>coming soon.</em>
          </h2>
          <p className="soon-l">We will introduce everyone behind the counter here soon.</p>
        </header>
        <ul className="soon-wall">
          {[0, 1, 2].map((i) => (
            <li key={i} className="soon-f" data-reveal style={{ ['--d' as string]: `${i * 120}ms` }}>
              <span className="soon-in">
                <Diamond />
                <span className="caps">Coming soon</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const FACTS = [
  { t: 'Eat in', l: 'Pull up a seat and stay a while.' },
  { t: 'Takeaway', l: 'Wrapped in our paper, ready to go.' },
  { t: 'Dog friendly', l: 'Bring the dog, they are welcome.' },
  { t: 'Baked fresh daily', l: 'Panuozzo bread, baked through the day.' },
];

export function VisitFacts() {
  return (
    <section className="fb fb-cream facts" aria-label="Good to know">
      <FrameLine />
      <div className="fb-in">
        <ul className="facts-l">
          {FACTS.map((f, i) => (
            <li key={f.t} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>
              <Diamond />
              <h2>{f.t}</h2>
              <p>{f.l}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
