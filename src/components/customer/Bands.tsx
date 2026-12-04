import Image from 'next/image';
import Link from 'next/link';
import { Diamond } from './Ornaments';
import { Cut, FrameLine, IMG, Lockup, Stage, type Place } from './Feature';

// Feature bands, after the Instagram set. Copy only states what we know:
// baked fresh daily, Italian meats, filled to order, eat in or take away,
// 34 Spence Terrace. No items, prices or offers live here; the menu does that.

const TRE: Place = { x: 18, y: 29, w: 64 };

export function TreBand() {
  return (
    <section className="fb fb-green fb-tre" aria-label="Eat in or take away">
      <FrameLine />
      <div className="fb-in">
        <Lockup className="lock-sm fb-lock-top" />
        <div data-reveal className="fb-art">
          <Stage ratio="100 / 102" className="st-tre">
            <div className="wd w-tre" aria-hidden="true">
              TRE
            </div>
            <Cut
              drift={28}
              img={IMG.tre}
              place={TRE}
              outline={<div className="wd w-tre">TRE</div>}
              alt="Three panuozzo halves, wrapped in Uncle's paper"
              sizes="(min-width: 960px) 32vw, 64vw"
            />
          </Stage>
        </div>
        <div className="fb-copy" data-reveal>
          <Lockup className="lock-sm fb-lock-side" />
          <span className="fb-rule" aria-hidden="true" />
          <p className="fb-line">Eat in, or wrapped to take away.</p>
          <p className="fb-body">Every panuozzo is baked fresh daily and filled to order with Italian meats.</p>
          <p className="caps fb-caps">
            Spence Terrace <Diamond /> North Shields
          </p>
        </div>
      </div>
    </section>
  );
}

const CANNOLO: Place = { x: 31, y: 5, w: 42 };

export function DolceBand() {
  return (
    <section className="fb fb-green fb-dolce" aria-label="Dolci">
      <FrameLine />
      <div className="fb-in">
        <div data-reveal className="fb-art">
          <Stage ratio="100 / 112" className="st-dolce">
            <div className="wd w-dolce" aria-hidden="true">
              DO
              <br />
              LC
              <br />E
            </div>
            <Cut
              drift={24}
              img={IMG.cannolo}
              place={CANNOLO}
              outline={
                <div className="wd w-dolce">
                  DO
                  <br />
                  LC
                  <br />E
                </div>
              }
              alt="A cannolo from Uncle's"
              sizes="(min-width: 960px) 18vw, 41vw"
            />
          </Stage>
        </div>
        <div className="fb-copy" data-reveal>
          <span className="caps gold">Dolci</span>
          <span className="fb-rule" aria-hidden="true" />
          <p className="fb-line">Save room for a cannolo.</p>
          <Link href="#desserts" className="link-arrow">
            See the desserts <span aria-hidden="true">↓</span>
          </Link>
          <Lockup className="lock-sm fb-lock-end" />
        </div>
      </div>
    </section>
  );
}

const BUON: Place = { x: 24, y: 11, w: 70 };

export function BuongiornoBand() {
  return (
    <section className="fb fb-cream fb-buon" aria-label="Buongiorno, North Shields">
      <FrameLine />
      <div className="fb-in">
        <p className="caps fb-kicker">
          N° 01 <Diamond /> Da Uncle&apos;s
        </p>
        <div data-reveal className="fb-art">
          <Stage ratio="100 / 74" className="st-buon">
            <h2 className="wd w-buon">
              Buon
              <br />
              <em>giorno,</em>
              <span className="sr-only"> North Shields.</span>
            </h2>
            <Cut
              drift={20}
              img={IMG.buongiorno}
              place={BUON}
              outline={
                <div className="wd w-buon">
                  Buon
                  <br />
                  <em>giorno,</em>
                </div>
              }
              alt="Two panuozzo halves filled with mortadella and rocket"
              sizes="(min-width: 960px) 40vw, 68vw"
            />
          </Stage>
        </div>
        <div className="fb-copy" data-reveal>
          <p className="fb-place" aria-hidden="true">
            North Shields.
          </p>
          <Lockup className="lock-ink lock-sm" />
          <p className="fb-addr">34 Spence Terrace, North Shields NE29 0JE</p>
          <div className="fb-foot caps">
            <span>Freshly baked panuozzo</span>
            <span>
              Eat in <Diamond /> Takeaway
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

const TIRA: Place = { x: 35.2, y: 17, w: 64.8 };

export function TiramisuBand() {
  return (
    <section className="fb fb-paper fb-tira" aria-label="Dolci di Uncle's">
      <div className="fb-in">
        <div className="fb-copy" data-reveal>
          <p className="caps fb-kicker">
            <Diamond /> Dolci di Uncle&apos;s <Diamond />
          </p>
          <p className="fb-line">Something sweet to finish, with a proper Italian coffee.</p>
          <Link href="/#desserts" className="link-arrow">
            See the desserts <span aria-hidden="true">→</span>
          </Link>
          <Lockup className="lock-ink lock-sm" />
        </div>
        <div data-reveal className="fb-art">
          <Stage ratio="100 / 92" className="st-tira">
            <div className="wd w-tira" aria-hidden="true">
              Tiramisu
            </div>
            <Cut
              drift={28}
              img={IMG.tiramisu}
              place={TIRA}
              outline={<div className="wd w-tira">Tiramisu</div>}
              alt="Two tiramisu from Uncle's, dusted with cocoa"
              sizes="(min-width: 960px) 36vw, 65vw"
            />
          </Stage>
        </div>
      </div>
    </section>
  );
}

// Stage coordinates are a 1080 x 1000 artboard; the photo sits at 110,190.
const S = 860 / IMG.stack.w;
const pt = (x: number, y: number) => [110 + x * S, 190 + y * S] as const;
const PARTS = [
  { n: '01', t: 'Baked fresh daily', dot: pt(230, 170), from: [250, 168], pos: 'tl' },
  { n: '02', t: 'Italian meats', dot: pt(1180, 250), from: [880, 168], pos: 'tr' },
  { n: '03', t: 'Fresh greens', dot: pt(544, 404), from: [300, 842], pos: 'bl' },
  { n: '04', t: 'Filled to order', dot: pt(1011, 871), from: [830, 842], pos: 'br' },
] as const;

export function AnatomyBand() {
  return (
    <section className="fb fb-cream fb-anat" aria-labelledby="anat-h">
      <FrameLine />
      <div className="fb-in">
        <header className="anat2-h" data-reveal>
          <span className="caps">Anatomy of a</span>
          <h2 id="anat-h">Panuozzo</h2>
        </header>
        <div className="anat2" data-reveal>
          <div className="anat2-img">
            <Image
              src="/social/stack.webp"
              alt="A panuozzo cut in half and stacked, showing the bread and fillings"
              fill
              sizes="(min-width: 1000px) 720px, 80vw"
            />
          </div>
          <svg className="anat2-svg" viewBox="0 0 1080 1000" aria-hidden="true">
            {PARTS.map((p) => (
              <g key={p.n}>
                <path d={`M${p.from[0]} ${p.from[1]} L${p.dot[0]} ${p.dot[1]}`} />
                <circle cx={p.dot[0]} cy={p.dot[1]} r="12" />
              </g>
            ))}
          </svg>
          <ol className="anat2-list">
            {PARTS.map((p) => (
              <li key={p.n} className={`a-${p.pos}`}>
                <span className="caps">{p.n}</span>
                {p.t}
              </li>
            ))}
          </ol>
        </div>
        <Lockup className="lock-ink lock-sm anat2-lock" />
      </div>
    </section>
  );
}
