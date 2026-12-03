'use client';

import { useMemo, useState } from 'react';

// Side view of a panuozzo, built layer by layer from the item's own
// description: pick one and its fillings stack up between the bread.

type Kind = 'meat' | 'salami' | 'cheese' | 'leaf' | 'slices' | 'sauce' | 'crumb' | 'drizzle' | 'strips' | 'veg';
type Layer = { name: string; kind: Kind; c: string; c2: string; h: number };

const RULES: [RegExp, Kind, string, string][] = [
  [/mortadella/i, 'meat', '#E3A7A1', '#F3CEC8'],
  [/prosciutto|ham/i, 'meat', '#C46F69', '#E8A79E'],
  [/salami/i, 'salami', '#9A2E2A', '#E9D3B9'],
  [/turkey/i, 'meat', '#D9B791', '#EED6B8'],
  [/stracciatella|burrata/i, 'cheese', '#F5F0E6', '#E6DCC9'],
  [/mozzarella|fior di latte/i, 'cheese', '#EFE8D8', '#DDD2BD'],
  [/rocket|basil|spinach/i, 'leaf', '#557631', '#7C9A45'],
  [/sun-dried/i, 'slices', '#7E2618', '#A9442E'],
  [/tomato/i, 'slices', '#C23F2D', '#E57A5C'],
  [/pistachio cream/i, 'sauce', '#A7B35C', '#C3CB7E'],
  [/crushed pistachio/i, 'crumb', '#8FA947', '#B9C96F'],
  [/pesto/i, 'sauce', '#5F7B2B', '#7F9A3F'],
  [/balsamic/i, 'drizzle', '#3A221D', '#3A221D'],
  [/honey/i, 'drizzle', '#D59A2B', '#D59A2B'],
  [/pepper/i, 'strips', '#C2432C', '#E06A47'],
  [/onion/i, 'strips', '#93602F', '#B8843F'],
  [/vegetable/i, 'veg', '#6F7C3B', '#8E9A52'],
];
const H: Record<Kind, number> = { meat: 30, salami: 22, cheese: 28, leaf: 18, slices: 22, sauce: 9, crumb: 8, drizzle: 0, strips: 16, veg: 24 };

export function layersFor(description: string | null): Layer[] {
  return (description ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((name) => {
      const r = RULES.find(([re]) => re.test(name));
      const kind: Kind = r ? r[1] : 'sauce';
      return { name, kind, c: r ? r[2] : '#C7A06A', c2: r ? r[3] : '#D9B681', h: H[kind] };
    });
}

// Small seeded random so every render of the same panuozzo matches.
function rng(seed: number) {
  let s = seed % 2147483647 || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

const X0 = 40;
const X1 = 620;
const W = X1 - X0;

function wavy(y: number, amp: number, n: number, r: () => number, x0 = X0, x1 = X1) {
  const step = (x1 - x0) / n;
  let d = `M${x0},${y}`;
  for (let i = 1; i <= n; i++) {
    const x = x0 + i * step;
    const cy = y + (r() * 2 - 1) * amp;
    d += ` Q${x - step / 2},${cy} ${x},${y + (r() * 2 - 1) * amp * 0.4}`;
  }
  return d;
}

function band(top: number, h: number, amp: number, r: () => number, x0 = X0, x1 = X1) {
  const upper = wavy(top, amp, 9, r, x0, x1);
  const lower = wavy(top + h, amp * 0.6, 9, r, x0, x1)
    .replace(/^M/, 'L')
    .split(' ')
    .join(' ');
  // close the shape by walking the lower edge back from right to left
  const pts = lower.match(/-?\d+(\.\d+)?,-?\d+(\.\d+)?/g) ?? [];
  const back = pts.reverse().map((p) => `L${p}`).join(' ');
  return `${upper} ${back} Z`;
}

function drawLayer(l: Layer, top: number, i: number) {
  const r = rng(97 + i * 131 + l.name.length * 7);
  const out: React.ReactElement[] = [];
  const k = (s: string) => `${i}-${s}`;
  switch (l.kind) {
    case 'meat': {
      out.push(<path key={k('b')} d={band(top, l.h, 6, r, X0 - 6, X1 + 8)} fill={l.c} />);
      for (let j = 0; j < 3; j++)
        out.push(
          <path key={k('m' + j)} d={wavy(top + 5 + j * 6, 4, 8, r, X0 + 10, X1 - 10)} fill="none" stroke={l.c2} strokeWidth="2" opacity="0.7" />,
        );
      if (/mortadella/i.test(l.name))
        for (let j = 0; j < 26; j++)
          out.push(<circle key={k('p' + j)} cx={X0 + r() * W} cy={top + 4 + r() * (l.h - 8)} r={1.6} fill="#8FA947" />);
      break;
    }
    case 'salami': {
      for (let x = X0 - 4; x < X1; x += 46) {
        out.push(<ellipse key={k('s' + x)} cx={x + 22} cy={top + l.h / 2} rx={27} ry={l.h / 2} fill={l.c} />);
        for (let j = 0; j < 4; j++)
          out.push(<circle key={k('f' + x + j)} cx={x + 10 + r() * 24} cy={top + 3 + r() * (l.h - 6)} r={1.8} fill={l.c2} />);
      }
      break;
    }
    case 'cheese': {
      out.push(<path key={k('b')} d={band(top + 4, l.h - 6, 3, r)} fill={l.c} />);
      for (let x = X0; x < X1; x += 38 + r() * 20)
        out.push(<ellipse key={k('c' + x)} cx={x + 18} cy={top + l.h / 2} rx={22 + r() * 12} ry={l.h / 2} fill={l.c} />);
      out.push(<path key={k('sh')} d={wavy(top + l.h - 3, 2, 8, r)} fill="none" stroke={l.c2} strokeWidth="2" />);
      break;
    }
    case 'leaf': {
      let d = `M${X0 - 14},${top + l.h}`;
      for (let x = X0 - 14; x <= X1 + 16; x += 9) d += ` L${x + 4},${top - r() * 8} L${x + 9},${top + l.h * 0.5}`;
      d += ` L${X1 + 16},${top + l.h} Z`;
      out.push(<path key={k('l')} d={d} fill={l.c} />);
      out.push(<path key={k('v')} d={wavy(top + l.h * 0.55, 3, 10, r, X0 - 8, X1 + 8)} fill="none" stroke={l.c2} strokeWidth="1.5" />);
      break;
    }
    case 'slices': {
      for (let x = X0; x < X1 - 10; x += 52) {
        const cx = x + 26;
        out.push(<ellipse key={k('t' + x)} cx={cx} cy={top + l.h / 2} rx={29} ry={l.h / 2} fill={l.c} />);
        out.push(<ellipse key={k('i' + x)} cx={cx} cy={top + l.h / 2} rx={20} ry={l.h / 2 - 3} fill={l.c2} opacity="0.55" />);
        for (let j = 0; j < 3; j++)
          out.push(<ellipse key={k('d' + x + j)} cx={cx - 10 + j * 10} cy={top + l.h / 2} rx={2} ry={1.4} fill="#F3D9A8" />);
      }
      break;
    }
    case 'sauce': {
      out.push(<path key={k('b')} d={band(top, l.h, 3, r, X0 + 4, X1 - 4)} fill={l.c} />);
      break;
    }
    case 'crumb': {
      for (let j = 0; j < 70; j++) {
        const x = X0 + 8 + r() * (W - 16);
        const y = top + r() * l.h;
        const s = 1.6 + r() * 2.4;
        out.push(<rect key={k('c' + j)} x={x} y={y} width={s} height={s} fill={r() > 0.5 ? l.c : l.c2} transform={`rotate(${r() * 90} ${x} ${y})`} />);
      }
      break;
    }
    case 'drizzle': {
      let d = `M${X0 + 20},${top - 2}`;
      for (let x = X0 + 20; x < X1 - 20; x += 22) d += ` Q${x + 11},${top - 8 - r() * 6} ${x + 22},${top - 1}`;
      out.push(<path key={k('d')} d={d} fill="none" stroke={l.c} strokeWidth="3" strokeLinecap="round" />);
      break;
    }
    case 'strips': {
      for (let x = X0 - 4; x < X1; x += 30 + r() * 16) {
        const w = 40 + r() * 30;
        out.push(
          <rect key={k('s' + x)} x={x} y={top + r() * 3} width={w} height={l.h - 3} rx={l.h / 2} fill={r() > 0.4 ? l.c : l.c2} transform={`rotate(${(r() - 0.5) * 6} ${x + w / 2} ${top + l.h / 2})`} />,
        );
      }
      break;
    }
    case 'veg': {
      for (let x = X0 - 6; x < X1; x += 54) {
        const col = ['#6F7C3B', '#C9A24A', '#7A3E52', '#A6552E'][Math.floor(r() * 4)];
        out.push(<rect key={k('v' + x)} x={x} y={top} width={58} height={l.h} rx={6} fill={col} />);
        for (let j = 0; j < 3; j++)
          out.push(<rect key={k('g' + x + j)} x={x + 10 + j * 15} y={top + 2} width={3} height={l.h - 4} fill="#2A2018" opacity="0.55" />);
      }
      break;
    }
  }
  return out;
}

export default function Anatomy({ items }: { items: { slug: string; name: string; description: string | null }[] }) {
  const [sel, setSel] = useState(items[0]?.slug);
  const item = items.find((i) => i.slug === sel) ?? items[0];
  const layers = useMemo(() => layersFor(item?.description ?? null), [item]);

  if (!item) return null;

  const TOPB = 78; // top bread
  const BOTB = 52; // bottom bread
  const fill = layers.reduce((a, l) => a + l.h, 0) + 8;
  const VH = 40 + TOPB + fill + BOTB + 30;
  // bottom bread sits at the bottom; layers stack upwards from it
  const breadBottom = VH - 30;
  let y = breadBottom - BOTB;
  const placed = layers.map((l) => {
    y -= l.h;
    return { l, top: y };
  });
  const topBreadBase = y - 2;

  const r = rng(11);
  const spots = Array.from({ length: 34 }, () => ({ x: X0 + 30 + r() * (W - 60), t: r(), s: 2 + r() * 7 }));

  return (
    <div className="anat">
      <div className="anat-tabs" role="tablist" aria-label="Choose a panuozzo">
        {items.map((i) => (
          <button
            key={i.slug}
            role="tab"
            aria-selected={i.slug === item.slug}
            className={i.slug === item.slug ? 'on' : ''}
            onClick={() => setSel(i.slug)}
          >
            {i.name}
          </button>
        ))}
      </div>

      <div className="anat-body">
        <div className="anat-fig">
          <svg viewBox={`0 0 660 ${VH}`} role="img" aria-label={`${item.name}: ${item.description ?? ''}`} key={item.slug}>
            <defs>
              <linearGradient id="crust" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#D9A867" />
                <stop offset="1" stopColor="#A8713A" />
              </linearGradient>
              <linearGradient id="crustB" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#C38B4E" />
                <stop offset="1" stopColor="#8E5A2C" />
              </linearGradient>
            </defs>

            <ellipse cx="330" cy={breadBottom + 10} rx="300" ry="9" fill="#08100C" opacity="0.55" />

            <g className="anat-l" style={{ ['--i' as string]: 0 }}>
              <path
                d={`M${X0},${breadBottom - BOTB + 6} Q${X0},${breadBottom - BOTB} ${X0 + 14},${breadBottom - BOTB} L${X1 - 14},${breadBottom - BOTB} Q${X1},${breadBottom - BOTB} ${X1},${breadBottom - BOTB + 6} L${X1 - 6},${breadBottom - 10} Q${X1 - 14},${breadBottom} ${X1 - 40},${breadBottom} L${X0 + 40},${breadBottom} Q${X0 + 14},${breadBottom} ${X0 + 6},${breadBottom - 10} Z`}
                fill="url(#crustB)"
              />
              <rect x={X0 + 4} y={breadBottom - BOTB} width={W - 8} height="9" rx="4" fill="#EBD5AA" />
            </g>

            {placed.map(({ l, top }, i) => (
              <g className="anat-l" key={i} style={{ ['--i' as string]: i + 1 }}>
                {drawLayer(l, top, i)}
              </g>
            ))}

            <g className="anat-l" style={{ ['--i' as string]: layers.length + 1 }}>
              <path
                d={`M${X0 - 4},${topBreadBase} Q${X0 - 6},${topBreadBase - TOPB * 0.75} ${X0 + 60},${topBreadBase - TOPB + 4} Q330,${topBreadBase - TOPB - 16} ${X1 - 60},${topBreadBase - TOPB + 4} Q${X1 + 6},${topBreadBase - TOPB * 0.75} ${X1 + 4},${topBreadBase} Z`}
                fill="url(#crust)"
              />
              <rect x={X0} y={topBreadBase - 8} width={W} height="8" rx="4" fill="#EBD5AA" />
              {spots.map((s, i) => {
                const yy = topBreadBase - TOPB + 6 + s.t * (TOPB - 20);
                return <ellipse key={i} cx={s.x} cy={yy} rx={s.s} ry={s.s * 0.55} fill="#3B2414" opacity={0.35 + s.t * 0.4} />;
              })}
              <path
                d={`M${X0 + 70},${topBreadBase - TOPB + 12} Q330,${topBreadBase - TOPB - 4} ${X1 - 70},${topBreadBase - TOPB + 12}`}
                fill="none"
                stroke="#F2D9A8"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.5"
              />
            </g>
          </svg>
        </div>

        <div className="anat-key">
          <h3 className="anat-name">{item.name}</h3>
          <ol className="anat-list">
            {[...layers].reverse().map((l, i) => (
              <li key={l.name + i} style={{ ['--i' as string]: i }}>
                <span className="anat-sw" style={{ background: l.c }} />
                {l.name.charAt(0).toUpperCase() + l.name.slice(1)}
              </li>
            ))}
          </ol>
          <p className="anat-note">In soft panuozzo bread, baked through the day.</p>
        </div>
      </div>
    </div>
  );
}
