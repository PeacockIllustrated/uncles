import Hero from '@/components/customer/Hero';
import NewsBar from '@/components/customer/NewsBar';
import Story from '@/components/customer/Story';
import Menu from '@/components/customer/Menu';
import Visit from '@/components/customer/Visit';
import SiteFooter from '@/components/customer/SiteFooter';
import { BuongiornoBand, DolceBand, TreBand } from '@/components/customer/Bands';
import { getMenu, getNews, getSettings } from '@/lib/menu';
import { restaurantJsonLd } from '@/lib/seo';

// Cached and rebuilt in the background; admin edits refresh it at once.
export const revalidate = 300;

export const metadata = { alternates: { canonical: '/' } };

export default async function Home() {
  const [settings, sections, news] = await Promise.all([getSettings(), getMenu(), getNews()]);
  const signature = (sections.find((s) => s.slug === 'panuozzi')?.items ?? [])
    .filter((i) => !i.is_feature)
    .map((i) => ({ slug: i.slug, name: i.name, description: i.description }));

  const jsonLd = restaurantJsonLd(settings, sections);

  return (
    <main className="site">
      <Hero hours={(settings.opening_hours ?? null) as Record<string, string> | null} />
      <NewsBar news={news} />
      <Story items={signature} />
      <Menu sections={sections} breaks={{ 'after:panuozzi': <TreBand />, 'before:desserts': <DolceBand /> }} />
      <Visit settings={settings} />
      <BuongiornoBand />
      <SiteFooter settings={settings} sections={sections} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
