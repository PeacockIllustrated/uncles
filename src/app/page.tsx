import Hero from '@/components/customer/Hero';
import Marquee from '@/components/customer/Marquee';
import NewsBar from '@/components/customer/NewsBar';
import Intro from '@/components/customer/Intro';
import Menu from '@/components/customer/Menu';
import Visit from '@/components/customer/Visit';
import SiteFooter from '@/components/customer/SiteFooter';
import { getMenu, getNews, getSettings, hoursRows } from '@/lib/menu';
import { formatPrice } from '@/lib/format';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [settings, sections, news] = await Promise.all([getSettings(), getMenu(), getNews()]);

  const pan = sections.find((s) => s.slug === 'panuozzi');
  const signature = pan?.items.filter((i) => !i.is_feature) ?? [];
  const prices = signature.flatMap((i) => i.sizes.map((s) => s.price_pence));
  const fromPrice = prices.length ? formatPrice(Math.min(...prices)) : null;
  const sizes = (signature[0]?.sizes.map((s) => s.size_label).filter(Boolean) as string[]) ?? [];
  const names = (pan?.items ?? []).map((i) => i.name.toUpperCase());

  const hours = hoursRows(settings);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: "Uncle's Panuozzo & Sandwiches",
    servesCuisine: 'Italian',
    priceRange: '££',
    address: {
      '@type': 'PostalAddress',
      ...(settings.address_line1 ? { streetAddress: [settings.address_line1, settings.address_line2].filter(Boolean).join(', ') } : {}),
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
      <Hero tagline={settings.tagline} fromPrice={fromPrice} />
      <Marquee words={names} />
      <NewsBar news={news} />
      <Intro count={signature.length} sizes={sizes} />
      <Menu sections={sections} />
      <Visit settings={settings} />
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
