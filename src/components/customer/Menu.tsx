import Image from 'next/image';
import { formatPrice } from '@/lib/format';
import { ITEM_PHOTOS } from '@/lib/photos';
import type { MenuSection } from '@/lib/types';
import { Diamond } from './Ornaments';
import MenuIndex from './MenuIndex';
import SizeToggle from './SizeToggle';

const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
const sz = (l: string | null) => (l ?? 'one').toLowerCase();

function Head({ section, n, children }: { section: MenuSection; n: number; children?: React.ReactNode }) {
  return (
    <header className="mh" data-reveal>
      <span className="mh-n">{roman[n - 1] ?? n}</span>
      <h2 className="mh-t">{section.title}</h2>
      {section.tagline ? <p className="mh-tag">{section.tagline}</p> : null}
      {children}
    </header>
  );
}

function Panuozzi({ section, n }: { section: MenuSection; n: number }) {
  const rows = section.items.filter((i) => !i.is_feature);
  const dolce = section.items.find((i) => i.is_feature);
  const labels = (rows[0]?.sizes.map((s) => s.size_label).filter(Boolean) as string[]) ?? [];
  return (
    <section className="msec" id={section.slug}>
      <Head section={section} n={n}>
        <SizeToggle labels={labels} />
      </Head>
      <div className="pz">
        {rows.map((item, i) => {
          const photo = ITEM_PHOTOS[item.slug];
          return (
            <article
              className={`pz-row${photo ? ' has-ph' : ''}`}
              key={item.slug}
              data-reveal
              style={{ ['--d' as string]: `${i * 70}ms` }}
            >
              {photo ? (
                <div className="pz-ph">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 761px) 112px, 84px"
                    style={{ objectPosition: photo.pos }}
                  />
                </div>
              ) : null}
              <div className="pz-main">
                <h3 className="pz-name">{item.name}</h3>
                {item.description ? <p className="pz-desc">{item.description}</p> : null}
              </div>
              <div className="pz-prices">
                {item.sizes.map((s) => (
                  <div className="pz-p" data-s={sz(s.size_label)} key={s.size_label ?? 'x'}>
                    <span className="pz-l">{s.size_label}</span>
                    <span className="pz-a">{formatPrice(s.price_pence)}</span>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>
      {dolce ? (
        <div className="dolce" data-reveal>
          <i className="nub l" aria-hidden="true" />
          <i className="nub r" aria-hidden="true" />
          <div>
            {dolce.description ? <span className="caps">{dolce.description}</span> : null}
            <h3 className="dolce-n">{dolce.name}</h3>
          </div>
          <div className="dolce-o">
            {dolce.sizes.map((s) => (
              <div className="dolce-r" key={s.size_label ?? 'x'}>
                <span className="dolce-f">{s.size_label}</span>
                {s.note && s.note !== s.size_label ? <span className="dolce-note">{s.note}</span> : null}
                <span className="dots" />
                <span className="dolce-a">{formatPrice(s.price_pence)}</span>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}

function List({ section, n, d = 0 }: { section: MenuSection; n: number; d?: number }) {
  return (
    <section className="msec col" id={section.slug} data-reveal style={{ ['--d' as string]: `${d * 90}ms` }}>
      <Head section={section} n={n} />
      <ul className="lr">
        {section.items.map((item) => (
          <li key={item.slug} className={item.name.includes('·') ? 'grp' : ''}>
            <span className="lr-n">{item.name}</span>
            <span className="dots" />
            <span className="lr-a">{formatPrice(item.sizes[0].price_pence)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Extras({ section, n }: { section: MenuSection; n: number }) {
  const dual = section.items.filter((i) => i.sizes.length > 1);
  const single = section.items.filter((i) => i.sizes.length <= 1);
  const labels = dual[0]?.sizes.map((s) => s.size_label) ?? [];
  const half = Math.ceil(dual.length / 2);
  return (
    <section className="msec" id={section.slug}>
      <Head section={section} n={n} />
      <div className="ex" data-reveal>
        {[dual.slice(0, half), dual.slice(half)].map((col, c) => (
          <div key={c}>
            <div className="ex-r ex-h">
              <span />
              {labels.map((l) => (
                <span key={l ?? 'x'} data-s={sz(l)}>
                  {l}
                </span>
              ))}
            </div>
            {col.map((item) => (
              <div className="ex-r" key={item.slug}>
                <span className="ex-n">{item.name}</span>
                {item.sizes.map((s) => (
                  <span className="ex-a" data-s={sz(s.size_label)} key={s.size_label ?? 'x'}>
                    {formatPrice(s.price_pence)}
                  </span>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
      {single.map((item) => (
        <p className="ex-f" key={item.slug} data-reveal>
          <Diamond /> {item.name} <span>{formatPrice(item.sizes[0].price_pence)}</span> <Diamond />
        </p>
      ))}
    </section>
  );
}

function Desserts({ section, n }: { section: MenuSection; n: number }) {
  return (
    <section className="msec" id={section.slug}>
      <Head section={section} n={n} />
      <div className="ds">
        {section.items.map((item, i) => {
          const note = item.sizes[0]?.note;
          return (
            <article className="ds-c" key={item.slug} data-reveal style={{ ['--d' as string]: `${i * 70}ms` }}>
              <h3 className="ds-n">{item.name}</h3>
              {item.description ? <p className="ds-d">{item.description}</p> : null}
              <div className="ds-f">
                {note ? <span className="ds-note">{note}</span> : <span />}
                <span className="ds-a">{formatPrice(item.sizes[0].price_pence)}</span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

// The printed menu, set on cream paper. Consecutive list sections (Coffee,
// Bakery, Drinks) sit side by side as columns. `breaks` drops a full-width
// feature band in before or after a section, splitting the paper around it.
export default function Menu({
  sections,
  breaks = {},
}: {
  sections: MenuSection[];
  breaks?: Record<string, React.ReactNode>;
}) {
  const parts: React.ReactNode[] = [];
  let out: React.ReactNode[] = [];
  let cols: React.ReactNode[] = [];
  const flush = () => {
    if (cols.length)
      out.push(
        <div className={`cols n${cols.length}`} key={`c${out.length}`}>
          {cols}
        </div>,
      );
    cols = [];
  };
  const cut = (band: React.ReactNode, key: string) => {
    flush();
    if (out.length)
      parts.push(
        <div className={`paper-in${parts.length ? ' cont' : ''} brk`} key={`p${key}`}>
          {out}
        </div>,
      );
    out = [];
    parts.push(
      <div className="ilude" key={key}>
        {band}
      </div>,
    );
  };
  out.push(
    <div className="paper-head" data-reveal key="head">
      <span className="caps">Menu N° 01</span>
      <h2 className="paper-t">The Menu</h2>
      <p className="paper-s">Everything made to order at the counter.</p>
    </div>,
  );
  sections.forEach((s, idx) => {
    const n = idx + 1;
    if (breaks[`before:${s.slug}`]) cut(breaks[`before:${s.slug}`], `b-${s.slug}`);
    if (s.slug === 'panuozzi') (flush(), out.push(<Panuozzi key={s.slug} section={s} n={n} />));
    else if (s.layout_hint === 'grid') (flush(), out.push(<Extras key={s.slug} section={s} n={n} />));
    else if (s.layout_hint === 'feature') (flush(), out.push(<Desserts key={s.slug} section={s} n={n} />));
    else cols.push(<List key={s.slug} section={s} n={n} d={cols.length} />);
    if (breaks[`after:${s.slug}`]) cut(breaks[`after:${s.slug}`], `a-${s.slug}`);
  });
  flush();
  if (out.length)
    parts.push(
      <div className={`paper-in${parts.length ? ' cont' : ''}`} key="pend">
        {out}
      </div>,
    );

  return (
    <div className="paper" id="menu">
      <MenuIndex items={sections.map((s) => ({ slug: s.slug, title: s.title }))} />
      {parts}
    </div>
  );
}
