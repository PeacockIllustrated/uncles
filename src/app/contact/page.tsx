import type { Metadata } from 'next';
import Visit from '@/components/customer/Visit';
import SiteFooter from '@/components/customer/SiteFooter';
import OpenNow from '@/components/customer/OpenNow';
import { Diamond } from '@/components/customer/Ornaments';
import { PHOTOS, PhotoHero, VisitFacts } from '@/components/customer/PageBands';
import { getMenu, getSettings, mapQuery } from '@/lib/menu';

export const metadata: Metadata = {
  title: 'Find us, opening hours and contact',
  description:
    "Find Uncle's in North Shields: address, opening hours, phone and directions to our panuozzo and sandwich shop.",
  alternates: { canonical: '/contact' },
};

export const revalidate = 300;

export default async function ContactPage() {
  const [settings, sections] = await Promise.all([getSettings(), getMenu()]);
  const q = mapQuery(settings);
  const tel = settings.phone ? `tel:${settings.phone.replace(/\s+/g, '')}` : null;
  const address = [
    settings.address_line1,
    settings.address_line2,
    ['North Shields', settings.postcode].filter(Boolean).join(' '),
  ].filter(Boolean);
  return (
    <main className="site">
      <PhotoHero
        eyebrow="Come and see us"
        title="Visit"
        line={
          <>
            {address.map((a) => (
              <span key={a} className="ph2-addr">
                {a}
              </span>
            ))}
          </>
        }
        photo={PHOTOS.pov}
        caption="Your order, from behind the counter"
      >
        <OpenNow hours={(settings.opening_hours ?? null) as Record<string, string> | null} />
        <div className="hero-cta">
          <a
            className="btn solid"
            href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`}
            target="_blank"
            rel="noopener"
          >
            Get directions
          </a>
          {tel ? (
            <a className="btn" href={tel}>
              Call us
            </a>
          ) : null}
          <a
            className="btn"
            href={
              settings.google_maps_url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
            }
            target="_blank"
            rel="noopener"
          >
            Google Maps <Diamond />
          </a>
        </div>
      </PhotoHero>
      <VisitFacts />
      <Visit settings={settings} heading="Before you come" compact />
      <SiteFooter settings={settings} sections={sections} />
    </main>
  );
}
