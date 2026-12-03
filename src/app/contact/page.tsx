import type { Metadata } from 'next';
import PageHero from '@/components/customer/PageHero';
import Visit from '@/components/customer/Visit';
import SiteFooter from '@/components/customer/SiteFooter';
import { getMenu, getSettings } from '@/lib/menu';

export const metadata: Metadata = {
  title: "Visit · Uncle's Panuozzo & Sandwiches",
  description: "Find Uncle's in North Shields, NE30. Opening hours and how to get in touch.",
};

export const revalidate = 300;

export default async function ContactPage() {
  const [settings, sections] = await Promise.all([getSettings(), getMenu()]);
  return (
    <main className="site">
      <PageHero eyebrow="Come and see us" title="Visit" line="North Shields · NE30" />
      <Visit settings={settings} heading="Where to find us" />
      <SiteFooter settings={settings} sections={sections} />
    </main>
  );
}
