import { Band, Frame } from './Ornaments';

// Interior page opener: a framed panel with a giant title, same entrance
// choreography as the home hero, at a smaller scale.
export default function PageHero({ eyebrow, title, line }: { eyebrow: string; title: string; line?: string }) {
  return (
    <section className="phero">
      <Frame />
      <div className="phero-inner">
        <Band className="hero-sub">{eyebrow}</Band>
        <h1 className="phero-title">{title}</h1>
        {line ? <p className="phero-line">{line}</p> : null}
      </div>
    </section>
  );
}
