import Link from 'next/link';
import { Band, Diamond, Frame } from './Ornaments';

const WORD = "UNCLE'S".split('');

// The home opener doubles as the entrance moment: the rule draws, the diamond
// pops, the letters of UNCLE'S rise one by one, the sub-line draws. CSS only.
export default function Hero({ tagline, fromPrice }: { tagline: string | null; fromPrice: string | null }) {
  return (
    <section className="hero">
      <Frame />
      <div className="hero-markers caps">
        <span>North Shields</span>
        <span>Menu N° 01</span>
      </div>

      <div className="hero-inner">
        <div className="hero-rule" aria-hidden="true">
          <span className="hero-rule-line" />
          <Diamond className="hero-rule-dia" />
          <span className="hero-rule-line r" />
        </div>
        <h1 className="hero-brand" aria-label="Uncle's">
          {WORD.map((ch, i) => (
            <span key={i} style={{ ['--i' as string]: i }} aria-hidden="true">
              {ch}
            </span>
          ))}
        </h1>
        <Band className="hero-sub">Panuozzo &amp; Sandwiches</Band>
        {tagline ? <p className="hero-tag">{tagline}</p> : null}
        <div className="hero-cta">
          <Link href="#menu" className="btn solid">
            See the menu
          </Link>
          <Link href="/contact" className="btn">
            Find us
          </Link>
        </div>
      </div>

      <div className="hero-foot">
        {fromPrice ? (
          <div className="hero-from">
            <span className="caps">Signature panuozzi from</span>
            <span className="hero-from-price">{fromPrice}</span>
          </div>
        ) : (
          <span />
        )}
        <a href="#menu" className="hero-scroll caps" aria-label="Scroll to the menu">
          Scroll
          <span className="hero-scroll-line" />
        </a>
        <div className="seal" aria-hidden="true">
          <svg viewBox="0 0 200 200">
            <defs>
              <path id="seal-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
            </defs>
            <text>
              <textPath href="#seal-path" textLength="488">
                FRESHLY BAKED DAILY ◆ PREMIUM INGREDIENTS ◆ NORTH SHIELDS ◆
              </textPath>
            </text>
          </svg>
          <span className="seal-mark">U</span>
        </div>
      </div>
    </section>
  );
}
