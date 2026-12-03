import type { Metadata } from 'next';
import Link from 'next/link';
import Visit from '@/components/customer/Visit';
import SiteFooter from '@/components/customer/SiteFooter';
import { AnatomyBand, TiramisuBand } from '@/components/customer/Bands';
import { Chapter, PHOTOS, PhotoHero } from '@/components/customer/PageBands';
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
      <PhotoHero
        eyebrow="Our story"
        title="A family kitchen"
        line="Uncle's is a family-run Italian kitchen in North Shields."
        photo={PHOTOS.slicer}
        caption="Roman at the slicer"
      >
        <div className="hero-cta">
          <Link href="/#menu" className="btn solid">
            See the menu
          </Link>
          <Link href="/team" className="btn">
            Meet the family
          </Link>
        </div>
      </PhotoHero>
      <AnatomyBand />
      <Chapter
        kicker="The panuozzo"
        title="A soft, oven-baked bread from southern Italy, baked fresh through the day and filled to order."
        photo={PHOTOS.counter}
        caption="At the counter"
      >
        <p className="chap-p">
          Prosciutto crudo, stracciatella, mortadella al pistachio, grilled Mediterranean vegetables. Simple Italian
          ingredients, treated with care. Alongside the panuozzi we pour proper Italian coffee and finish with tiramisu
          and cannoli.
        </p>
      </Chapter>
      <TiramisuBand />
      <Visit settings={settings} />
      <SiteFooter settings={settings} sections={sections} />
    </main>
  );
}
