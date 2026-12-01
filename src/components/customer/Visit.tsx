import type { Settings } from '@/lib/types';
import { hoursRows, mapQuery } from '@/lib/menu';
import { Band, Diamond } from './Ornaments';

// Find us: place, hours, contact, and a mallard-tinted map. Only shows what
// Roma has filled in on the settings page.
export default function Visit({ settings, heading = 'Find us' }: { settings: Settings; heading?: string }) {
  const hours = hoursRows(settings);
  const q = mapQuery(settings);
  const mapsLink = settings.google_maps_url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  const address = [settings.address_line1, settings.address_line2].filter(Boolean);

  return (
    <section className="visit wrap" id="visit">
      <div className="visit-text" data-reveal>
        <Band className="band-left">{heading}</Band>
        <h2 className="visit-place">
          North Shields
          <span>{settings.postcode ?? 'NE30'}</span>
        </h2>

        <dl className="visit-info">
          {address.length ? (
            <div>
              <dt className="caps">Address</dt>
              <dd>
                {address.map((a) => (
                  <span key={a}>{a}</span>
                ))}
              </dd>
            </div>
          ) : null}
          <div>
            <dt className="caps">Hours</dt>
            <dd>
              {hours.length ? (
                <ul className="hours">
                  {hours.map((h) => (
                    <li key={h.label}>
                      <span>{h.label}</span>
                      <span className="hours-dots" />
                      <span>{h.value}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <span className="muted">Opening hours coming soon</span>
              )}
            </dd>
          </div>
          {settings.phone ? (
            <div>
              <dt className="caps">Phone</dt>
              <dd>
                <a href={`tel:${settings.phone.replace(/\s+/g, '')}`}>{settings.phone}</a>
              </dd>
            </div>
          ) : null}
          {settings.email ? (
            <div>
              <dt className="caps">Email</dt>
              <dd>
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </dd>
            </div>
          ) : null}
        </dl>

        <a className="btn" href={mapsLink} target="_blank" rel="noopener">
          Open in Google Maps <Diamond />
        </a>
      </div>

      <div className="visit-map" data-reveal>
        <span className="frame-c tl" />
        <span className="frame-c tr" />
        <span className="frame-c bl" />
        <span className="frame-c br" />
        <iframe
          title={`Map of ${q}`}
          src={`https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
