'use client';

import { useState } from 'react';

// Classico / Grande switch. Sets data-size on the menu so the chosen column
// of prices leads and the other steps back. Prices are never hidden.
export default function SizeToggle({ labels }: { labels: string[] }) {
  const [size, setSize] = useState<string | null>(null);
  const pick = (l: string) => {
    const next = size === l ? null : l;
    setSize(next);
    const m = document.getElementById('menu');
    if (m) next ? m.setAttribute('data-size', next.toLowerCase()) : m.removeAttribute('data-size');
  };
  if (labels.length < 2) return null;
  return (
    <div className="sizes" role="group" aria-label="Highlight a size">
      <span className="sizes-l">Highlight</span>
      {labels.map((l) => (
        <button key={l} type="button" aria-pressed={size === l} className={size === l ? 'on' : ''} onClick={() => pick(l)}>
          {l}
        </button>
      ))}
    </div>
  );
}
