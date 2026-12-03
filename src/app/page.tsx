import Hero from '@/components/customer/Hero';
import NewsBar from '@/components/customer/NewsBar';
import Story from '@/components/customer/Story';
import Menu from '@/components/customer/Menu';
import Visit from '@/components/customer/Visit';
import SiteFooter from '@/components/customer/SiteFooter';
import { getMenu, getNews, getSettings, hoursRows } from '@/lib/menu';

// Cached and rebuilt in the background; admin edits refresh it at once.
export const revalidate = 300;

export default async function Home() {
  const [settings, sections, news] = await Promise.all([getSettings(), getMenu(), getNews()]);
  const signature = (sections.find((s) => s.slug === 'panuozzi')?.items ?? [])
    .filter((i) => !i.is_feature)
    .map((i) => ({ slug: i.slug, name: i.name, description: i.description }));

  const hours = hoursRows(settings);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: "Uncle's Panuozzo & Sandwiches",
    servesCuisine: 'Italian',
    priceRange: '££',
    address: {
      '@type': 'PostalAddress',
      ...(settings.address_line1
        ? { streetAddress: [settings.address_line1, settings.address_line2].filter(Boolean).join(', ') }
        : {}),
      addressLocality: 'North Shields',
      postalCode: settings.postcode ?? 'NE30',
      addressCountry: 'GB',
    },
    ...(settings.phone ? { telephone: settings.phone } : {}),
    ...(hours.length ? { openingHours: hours.map((h) => `${h.label.slice(0, 2)} ${h.value}`) } : {}),
    url: 'https://uncles.onesign.io',
  };

  return (
    <main className="site">
      <Hero sections={sections} />
      <NewsBar news={news} />
      <Story items={signature} />
      <Menu sections={sections} />
      <Visit settings={settings} />
      <SiteFooter settings={settings} sections={sections} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
