import type { Metadata } from 'next';
import Link from 'next/link';
import SiteFooter from '@/components/customer/SiteFooter';
import { Chapter, ComingSoon, PHOTOS, PhotoHero } from '@/components/customer/PageBands';
import { getMenu, getSettings } from '@/lib/menu';

export const metadata: Metadata = {
  title: 'The family',
  description: "Meet the family behind Uncle's, the Italian panuozzo and sandwich shop in North Shields.",
  alternates: { canonical: '/team' },
};

export const revalidate = 300;

export default async function TeamPage() {
  const [settings, sections] = await Promise.all([getSettings(), getMenu()]);
  return (
    <main className="site">
      <PhotoHero
        eyebrow="The family"
        title="Family"
        line="The same hands, morning to close."
        photo={PHOTOS.bread}
        caption="Roman, in the kitchen"
      />
      <Chapter
        tone="cream"
        flip
        kicker="Family-run"
        title={
          <>
            The same hands bake the bread each morning, pull the coffee <em>and look after the counter.</em>
          </>
        }
        photo={PHOTOS.shop}
        caption="Roman, the owner, in the shop"
      >
        <p className="chap-p">Uncle&apos;s is family-run, here in North Shields. Come in and say hello.</p>
        <Link href="/contact" className="link-arrow">
          Visit us <span aria-hidden="true">→</span>
        </Link>
      </Chapter>
      <ComingSoon />
      <SiteFooter settings={settings} sections={sections} />
    </main>
  );
}
