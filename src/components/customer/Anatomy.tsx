'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { ITEM_PHOTOS } from '@/lib/photos';

// The signature panuozzi: pick one to see its photo and what goes in it,
// read from the item's own description.

// A colour swatch per filling, matched from the description.
const RULES: [RegExp, string][] = [
  [/mortadella/i, '#E3A7A1'],
  [/prosciutto|ham/i, '#C46F69'],
  [/salami/i, '#9A2E2A'],
  [/turkey/i, '#D9B791'],
  [/stracciatella|burrata/i, '#F5F0E6'],
  [/mozzarella|fior di latte/i, '#EFE8D8'],
  [/rocket|basil|spinach/i, '#557631'],
  [/sun-dried/i, '#7E2618'],
  [/tomato/i, '#C23F2D'],
  [/pistachio cream/i, '#A7B35C'],
  [/crushed pistachio/i, '#8FA947'],
  [/pesto/i, '#5F7B2B'],
  [/balsamic/i, '#3A221D'],
  [/honey/i, '#D59A2B'],
  [/pepper/i, '#C2432C'],
  [/onion/i, '#93602F'],
  [/vegetable/i, '#6F7C3B'],
];

function layersFor(description: string | null): { name: string; c: string }[] {
  return (description ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((name) => ({ name, c: RULES.find(([re]) => re.test(name))?.[1] ?? '#C7A06A' }));
}

export default function Anatomy({ items }: { items: { slug: string; name: string; description: string | null }[] }) {
  const [sel, setSel] = useState(items[0]?.slug);
  const item = items.find((i) => i.slug === sel) ?? items[0];
  const layers = useMemo(() => layersFor(item?.description ?? null), [item]);

  if (!item) return null;
  const photo = ITEM_PHOTOS[item.slug];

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
        <div className="anat-photo">
          {photo ? (
            <Image
              key={item.slug}
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 900px) 600px, 92vw"
              style={{ objectPosition: photo.pos }}
            />
          ) : null}
        </div>

        <div className="anat-key">
          <h3 className="anat-name">{item.name}</h3>
          <ol className="anat-list">
            {layers.map((l, i) => (
              <li key={item.slug + l.name + i} style={{ ['--i' as string]: i }}>
                <span className="anat-sw" style={{ background: l.c }} />
                {l.name.charAt(0).toUpperCase() + l.name.slice(1)}
              </li>
            ))}
          </ol>
          <p className="anat-note">In soft panuozzo bread, baked fresh daily.</p>
        </div>
      </div>
    </div>
  );
}
