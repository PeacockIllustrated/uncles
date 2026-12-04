import Link from 'next/link';
import type { MenuSection, Settings } from '@/lib/types';
import { hoursRows } from '@/lib/menu';
import { Diamond } from './Ornaments';

export default function SiteFooter({ settings, sections }: { settings: Settings; sections: MenuSection[] }) {
  const hours = hoursRows(settings);
  const address = [settings.address_line1, settings.address_line2].filter(Boolean) as string[];
  return (
    <footer className="foot">
      <div className="foot-in">
        <div className="foot-brand">
          <div className="gild foot-word">UNCLE&apos;S</div>
          <p className="foot-kind">Panuozzo &amp; Sandwiches</p>
          <p className="foot-line">
            Freshly baked daily <Diamond /> Premium ingredients
          </p>
        </div>

        <div className="foot-col">
          <h4 className="caps">Visit</h4>
          {address.map((a) => (
            <p key={a}>{a}</p>
          ))}
          <p>North Shields {settings.postcode ?? 'NE30'}</p>
          {settings.phone ? (
            <p>
              <a href={`tel:${settings.phone.replace(/\s+/g, '')}`}>{settings.phone}</a>
            </p>
          ) : null}
          {settings.email ? (
            <p>
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </p>
          ) : null}
          <p>
            <Link href="/contact">Directions</Link>
          </p>
        </div>

        <div className="foot-col">
          <h4 className="caps">Hours</h4>
          {hours.length ? (
            hours.map((h) => (
              <p key={h.label} className="foot-h">
                <span>{h.label}</span>
                <span>{h.value}</span>
              </p>
            ))
          ) : (
            <p className="muted">Opening hours coming soon</p>
          )}
        </div>

        <div className="foot-col">
          <h4 className="caps">Menu</h4>
          {sections.map((s) => (
            <p key={s.slug}>
              <Link href={`/#${s.slug}`}>{s.title}</Link>
            </p>
          ))}
        </div>
      </div>
      <div className="foot-base">
        <span>© {new Date().getFullYear()} Uncle&apos;s Panuozzo &amp; Sandwiches</span>
        <nav aria-label="Footer">
          <Link href="/about">Our story</Link>
          <Link href="/team">Family</Link>
          <Link href="/contact">Visit</Link>
        </nav>
      </div>
    </footer>
  );
}
