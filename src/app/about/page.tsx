import type { Metadata } from 'next';
import PageHero from '@/components/customer/PageHero';
import Story from '@/components/customer/Story';
import Visit from '@/components/customer/Visit';
import SiteFooter from '@/components/customer/SiteFooter';
import { getMenu, getSettings } from '@/lib/menu';

export const metadata: Metadata = {
  title: 'Our story',
  description: "The story of Uncle's, a family-run Italian kitchen in North Shields baking panuozzo fresh through the day.",
  alternates: { canonical: '/about' },
};

export const revalidate = 300;

export default async function AboutPage() {
  const [settings, sections] = await Promise.all([getSettings(), getMenu()]);
  const signature = (sections.find((s) => s.slug === 'panuozzi')?.items ?? [])
    .filter((i) => !i.is_feature)
    .map((i) => ({ slug: i.slug, name: i.name, description: i.description }));
  return (
    <main className="site">
      <PageHero eyebrow="Our story" title="A family kitchen" line="Uncle's is a family-run Italian kitchen in North Shields." />
      <Story items={signature} more={false} />
      <Visit settings={settings} />
      <SiteFooter settings={settings} sections={sections} />
    </main>
  );
}
