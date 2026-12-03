import type { Metadata } from 'next';
import PageHero from '@/components/customer/PageHero';
import Story from '@/components/customer/Story';
import Visit from '@/components/customer/Visit';
import SiteFooter from '@/components/customer/SiteFooter';
import { AnatomyBand, TiramisuBand } from '@/components/customer/Bands';
import { getMenu, getSettings } from '@/lib/menu';

export const metadata: Metadata = {
  title: 'Our story',
  description: "The story of Uncle's, a family-run Italian kitchen in North Shields baking panuozzo fresh through the day.",
  alternates: { canonical: '/about' },
};

export const revalidate = 300;

export default async function AboutPage() {
  const [settings, sections] = await Promise.all([getSettings(), getMenu()]);
  return (
    <main className="site">
      <PageHero eyebrow="Our story" title="A family kitchen" line="Uncle's is a family-run Italian kitchen in North Shields." />
      <AnatomyBand />
      <Story items={[]} more={false} />
      <TiramisuBand />
      <Visit settings={settings} />
      <SiteFooter settings={settings} sections={sections} />
    </main>
  );
}
