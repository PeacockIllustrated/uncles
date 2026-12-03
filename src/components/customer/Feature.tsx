import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';

// The type-behind-food device from the Instagram set. A stage is a container
// that sizes everything in cqw, so the word, the cutout and the outline mask
// all scale together and never drift apart.
//
// Layer order: filled word, cutout photo, then an outline copy of the word
// masked to the cutout's alpha. The outline only shows where it crosses food.

export type Place = { x: number; y: number; w: number };

type Img = { name: string; w: number; h: number };

const at = (p: Place, extra: Record<string, string | number> = {}) =>
  ({ '--x': p.x, '--y': p.y, '--w': p.w, ...extra }) as CSSProperties;

export function Stage({ ratio, className = '', children }: { ratio: string; className?: string; children: ReactNode }) {
  return (
    <div className={`stage ${className}`} style={{ '--ar': ratio } as CSSProperties}>
      {children}
    </div>
  );
}

export function Cut({
  img,
  place,
  alt,
  sizes,
  priority = false,
}: {
  img: Img;
  place: Place;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className="cut" style={at(place, { '--cr': `${img.w} / ${img.h}` })}>
      <Image src={`/social/${img.name}.webp`} alt={alt} fill sizes={sizes} priority={priority} quality={78} />
    </div>
  );
}

// Same box as the Cut, so the mask lands exactly on the food.
export function Outline({ img, place, children }: { img: Img; place: Place; children: ReactNode }) {
  return (
    <div className="ol" aria-hidden="true" style={at(place, { '--m': `url(/social/${img.name}-mask.webp)` })}>
      {children}
    </div>
  );
}

// The wordmark lockup. Never outlined, never on a photo.
export function Lockup({ className = '', as: Tag = 'div' }: { className?: string; as?: 'div' | 'h1' | 'p' }) {
  return (
    <Tag className={`lock ${className}`}>
      <b>UNCLE&apos;S</b>
      <span className="lock-sub">
        <span className="dia" aria-hidden="true" />
        Panuozzo &amp; Sandwiches
        <span className="dia" aria-hidden="true" />
      </span>
    </Tag>
  );
}

export function FrameLine() {
  return <span className="fr" aria-hidden="true" />;
}

export const IMG = {
  heroBg: { name: 'hero-bg', w: 1440, h: 1300 },
  heroCut: { name: 'hero-cut', w: 1440, h: 1300 },
  tre: { name: 'tre', w: 1200, h: 1335 },
  cannolo: { name: 'cannolo', w: 383, h: 966 },
  buongiorno: { name: 'buongiorno', w: 1103, h: 969 },
  tiramisu: { name: 'tiramisu', w: 1284, h: 1471 },
  anatomy: { name: 'anatomy', w: 1337, h: 912 },
} as const;
