import { formatPrice } from '@/lib/format';
import type { MenuSection } from '@/lib/types';
import { Band, Diamond } from './Ornaments';
import MenuIndex from './MenuIndex';

const num = (n: number) => String(n).padStart(2, '0');

function Head({ section, n, compact = false }: { section: MenuSection; n: number; compact?: boolean }) {
  return (
    <header className={`shead${compact ? ' compact' : ''}`} data-reveal>
      <span className="shead-num" aria-hidden="true">
        {num(n)}
      </span>
      <div>
        <h2 className="shead-title">{section.title}</h2>
        {section.tagline ? <p className="shead-tag">{section.tagline}</p> : null}
      </div>
    </header>
  );
}

// Signature Panuozzi: big editorial rows with Classico / Grande columns, then
// the Dolce feature band from the section's is_feature item.
function Panuozzi({ section, n }: { section: MenuSection; n: number }) {
  const rows = section.items.filter((i) => !i.is_feature);
  const dolce = section.items.find((i) => i.is_feature);
  const labels = rows[0]?.sizes.map((s) => s.size_label) ?? [];

  return (
    <section className="msec wrap" id={section.slug}>
      <Head section={section} n={n} />
      <div className="pan">
        <div className="pan-cols caps" aria-hidden="true">
          <span />
          {labels.map((l) => (
            <span key={l ?? 'x'}>{l}</span>
          ))}
        </div>
        {rows.map((item, i) => (
          <article className="pan-row" key={item.slug} data-reveal>
            <span className="pan-i">{num(i + 1)}</span>
            <div className="pan-main">
              <h3 className="pan-name">
                <Diamond className="pan-dia" />
                {item.name}
              </h3>
              {item.description ? <p className="pan-desc">{item.description}</p> : null}
            </div>
            <div className="pan-prices">
              {item.sizes.map((s) => (
                <div className="pan-price" key={s.size_label ?? 'x'}>
                  <span className="caps">{s.size_label}</span>
                  <span className="pan-amt">{formatPrice(s.price_pence)}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>

      {dolce ? (
        <div className="dolce" data-reveal>
          <span className="dolce-dia l" aria-hidden="true" />
          <span className="dolce-dia r" aria-hidden="true" />
          <div className="dolce-head">
            {dolce.description ? <span className="caps">{dolce.description}</span> : null}
            <h3 className="dolce-name">{dolce.name}</h3>
          </div>
          <div className="dolce-opts">
            {dolce.sizes.map((s) => (
              <div className="dolce-opt" key={s.size_label ?? 'x'}>
                <span className="dolce-flav">{s.size_label}</span>
                {s.note && s.note !== s.size_label ? <span className="dolce-note">{s.note}</span> : null}
                <span className="dots" />
                <span className="dolce-amt">{formatPrice(s.price_pence)}</span>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}

// Coffee, Bakery, Drinks: framed panels side by side on wide screens.
function ListPanel({ section, n }: { section: MenuSection; n: number }) {
  return (
    <section className="panel" id={section.slug} data-reveal>
      <Head section={section} n={n} compact />
      <ul className="lrows">
        {section.items.map((item) => (
          <li className={`lrow${item.name.includes('·') ? ' grp' : ''}`} key={item.slug}>
            <span className="lrow-name">{item.name}</span>
            <span className="dots" />
            <span className="lrow-amt">{formatPrice(item.sizes[0].price_pence)}</span>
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
  return (
    <section className="msec wrap" id={section.slug}>
      <Head section={section} n={n} />
      <div className="ext" data-reveal>
        {[0, 1].map((col) => (
          <div className="ext-col" key={col}>
            <div className="ext-row ext-hdr caps" aria-hidden="true">
              <span />
              {labels.map((l) => (
                <span key={l ?? 'x'}>{l}</span>
              ))}
            </div>
            {dual
              .filter((_, i) => (i < Math.ceil(dual.length / 2) ? col === 0 : col === 1))
              .map((item) => (
                <div className="ext-row" key={item.slug}>
                  <span className="ext-name">{item.name}</span>
                  {item.sizes.map((s) => (
                    <span className="ext-amt" key={s.size_label ?? 'x'}>
                      <span className="ext-sz">{s.size_label?.charAt(0)}</span>
                      {formatPrice(s.price_pence)}
                    </span>
                  ))}
                </div>
              ))}
          </div>
        ))}
      </div>
      {single.map((item) => (
        <div className="ext-foot" key={item.slug} data-reveal>
          <Diamond />
          <span className="ext-foot-name">{item.name}</span>
          <span className="ext-foot-amt">{formatPrice(item.sizes[0].price_pence)}</span>
          <Diamond />
        </div>
      ))}
    </section>
  );
}

function Desserts({ section, n }: { section: MenuSection; n: number }) {
  return (
    <section className="msec wrap" id={section.slug}>
      <Head section={section} n={n} />
      <div className="des">
        {section.items.map((item, i) => {
          const note = item.sizes[0]?.note;
          return (
            <article className="des-card" key={item.slug} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>
              <span className="dolce-dia l" aria-hidden="true" />
              <span className="dolce-dia r" aria-hidden="true" />
              <span className="des-i caps">N° {num(i + 1)}</span>
              <h3 className="des-name">{item.name}</h3>
              {item.description ? <p className="des-desc">{item.description}</p> : null}
              <div className="des-foot">
                {note ? <span className="des-note caps">{note}</span> : <span />}
                <span className="des-amt">{formatPrice(item.sizes[0].price_pence)}</span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

// Renders every visible section in its own layout. Consecutive "list" sections
// (Coffee, Bakery, Drinks) share one row of panels.
export default function Menu({ sections }: { sections: MenuSection[] }) {
  const out: React.ReactNode[] = [];
  let trio: React.ReactNode[] = [];
  const flush = () => {
    if (trio.length) {
      out.push(
        <div className={`trio wrap n${trio.length}`} key={`trio-${out.length}`}>
          {trio}
        </div>,
      );
      trio = [];
    }
  };

  sections.forEach((s, idx) => {
    const n = idx + 1;
    if (s.slug === 'panuozzi') {
      flush();
      out.push(<Panuozzi key={s.slug} section={s} n={n} />);
    } else if (s.layout_hint === 'grid') {
      flush();
      out.push(<Extras key={s.slug} section={s} n={n} />);
    } else if (s.layout_hint === 'feature') {
      flush();
      out.push(<Desserts key={s.slug} section={s} n={n} />);
    } else {
      trio.push(<ListPanel key={s.slug} section={s} n={n} />);
    }
  });
  flush();

  return (
    <div className="menu" id="menu">
      <div className="menu-intro wrap" data-reveal>
        <Band>The Menu</Band>
      </div>
      <MenuIndex items={sections.map((s) => ({ slug: s.slug, title: s.title }))} />
      {out}
    </div>
  );
}
