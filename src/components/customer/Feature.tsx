import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';

// The type-behind-food device from the Instagram set. A stage is a container
// that sizes everything in cqw, so the word and the cutout scale together.
// Layer order: the word, then the food in front of it, then an outline copy
// of the word masked to the food's alpha, so the stroke only shows on food.
//
// The outline lives inside the food's own box (.cut), so the mask can never
// drift off the food. Its inner layer (.ol-in) undoes the food's motion and
// sits back in stage coordinates, so the outline word stays on the filled word.

export type Place = { x: number; y: number; w: number };

type Img = { name: string; w: number; h: number };

// Without a place, the box comes from CSS (--x, --y, --w), e.g. per breakpoint.
const at = (p: Place | undefined, extra: Record<string, string | number> = {}) =>
  ({ ...(p ? { '--x': p.x, '--y': p.y, '--w': p.w } : {}), ...extra }) as CSSProperties;

export function Stage({ ratio, className = '', children }: { ratio?: string; className?: string; children: ReactNode }) {
  return (
    <div className={`stage ${className}`} style={ratio ? ({ '--ar': ratio } as CSSProperties) : undefined}>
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
  drift = 0,
  outline,
  className = '',
}: {
  img: Img;
  place?: Place;
  alt: string;
  sizes: string;
  priority?: boolean;
  drift?: number; // scroll parallax travel in px, 0 for none
  outline?: ReactNode; // the same word as the filled one, stroked over the food
  className?: string;
}) {
  return (
    <div
      className={`cut ${className}`}
      data-par={drift || undefined}
      style={at(place, {
        '--cr': `${img.w} / ${img.h}`,
        '--r': img.h / img.w,
        '--m': `url(/social/${img.name}-mask.webp)`,
      })}
    >
      <Image src={`/social/${img.name}.webp`} alt={alt} fill sizes={sizes} priority={priority} quality={78} />
      {outline ? (
        <div className="ol" aria-hidden="true">
          <div className="ol-in">{outline}</div>
        </div>
      ) : null}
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
  stack: { name: 'stack', w: 1337, h: 912 },
  tre: { name: 'tre', w: 1200, h: 1335 },
  cannolo: { name: 'cannolo', w: 383, h: 966 },
  buongiorno: { name: 'buongiorno', w: 1103, h: 969 },
  tiramisu: { name: 'tiramisu', w: 1284, h: 1471 },
} as const;
