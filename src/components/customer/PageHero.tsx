import { Diamond } from './Ornaments';

// Interior page opener: the gilded sign, smaller.
export default function PageHero({ eyebrow, title, line }: { eyebrow: string; title: string; line?: string }) {
  return (
    <section className="phero">
      <div className="hero-eyebrow caps">
        <Diamond /> {eyebrow} <Diamond />
      </div>
      <h1 className="gild phero-t">{title}</h1>
      {line ? <p className="phero-l">{line}</p> : null}
    </section>
  );
}
