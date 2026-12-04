import type { MenuSection, Settings } from '@/lib/types';
import { DAYS } from '@/lib/menu';
import { parseHours } from '@/lib/hours';

// One place for the public address of the site and the shop's local details,
// so Google sees the same name, address and hours everywhere.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://uncles.onesign.io').replace(/\/$/, '');
export const SHOP_NAME = "Uncle's Panuozzo & Sandwiches";
export const TOWN = 'North Shields';

const pounds = (p: number) => (p / 100).toFixed(2);
const DAY_URI: Record<string, string> = {
  mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday',
};

export function openingSpec(settings: Settings) {
  const h = (settings.opening_hours ?? null) as Record<string, string> | null;
  if (!h) return [];
  return DAYS.flatMap((d) => {
    const p = h[d.key] ? parseHours(h[d.key]) : null;
    return p ? [{ '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${DAY_URI[d.key]}`, ...p }] : [];
  });
}

// Restaurant + full menu as structured data. Built only from live data:
// anything Roma has not filled in yet is simply left out.
export function restaurantJsonLd(settings: Settings, sections: MenuSection[]) {
  const street = [settings.address_line1, settings.address_line2].filter(Boolean).join(', ');
  const hours = openingSpec(settings);
  return {
    '@context': 'https://schema.org',
    '@type': ['Restaurant', 'FastFoodRestaurant'],
    '@id': `${SITE_URL}/#restaurant`,
    name: SHOP_NAME,
    alternateName: "Uncle's",
    description: 'Freshly baked panuozzo and Italian sandwiches in North Shields, with Italian coffee and desserts.',
    url: SITE_URL,
    image: `${SITE_URL}/og.jpg`,
    servesCuisine: ['Italian', 'Sandwiches'],
    priceRange: '£',
    acceptsReservations: false,
    address: {
      '@type': 'PostalAddress',
      ...(street ? { streetAddress: street } : {}),
      addressLocality: TOWN,
      addressRegion: 'Tyne and Wear',
      ...(settings.postcode ? { postalCode: settings.postcode } : {}),
      addressCountry: 'GB',
    },
    ...(settings.phone ? { telephone: settings.phone } : {}),
    ...(settings.email ? { email: settings.email } : {}),
    ...(settings.google_maps_url ? { hasMap: settings.google_maps_url } : {}),
    ...(hours.length ? { openingHoursSpecification: hours } : {}),
    hasMenu: {
      '@type': 'Menu',
      name: "Uncle's menu",
      url: `${SITE_URL}/#menu`,
      inLanguage: 'en-GB',
      hasMenuSection: sections.map((s) => ({
        '@type': 'MenuSection',
        name: s.title,
        hasMenuItem: s.items.map((i) => ({
          '@type': 'MenuItem',
          name: i.name,
          ...(i.description ? { description: i.description } : {}),
          offers: i.sizes.map((z) => ({
            '@type': 'Offer',
            ...(z.size_label ? { name: z.size_label } : {}),
            price: pounds(z.price_pence),
            priceCurrency: 'GBP',
          })),
        })),
      })),
    },
  };
}
