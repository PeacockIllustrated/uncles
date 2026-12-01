import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/customer/PageHero';
import Visit from '@/components/customer/Visit';
import SiteFooter from '@/components/customer/SiteFooter';
import { Diamond } from '@/components/customer/Ornaments';
import { getSettings } from '@/lib/menu';

export const metadata: Metadata = {
  title: "About · Uncle's Panuozzo & Sandwiches",
  description:
    'A family-run Italian takeaway in North Shields. Panuozzo and sandwiches, baked fresh every day.',
};

export const dynamic = 'force-dynamic';

export default async function AboutPage() {
  const settings = await getSettings();

  return (
    <main className="site">
      <PageHero eyebrow="Our story" title="About" line="A family-run Italian kitchen in North Shields" />

      <section className="intro wrap">
        <div className="intro-lead" data-reveal>
          <span className="caps intro-eyebrow">
            <Diamond /> Uncle&apos;s
          </span>
          <p className="intro-big">
            Uncle&apos;s is a family-run Italian kitchen in North Shields, serving the panuozzo: a soft
            oven-baked bread from southern Italy, <em>baked fresh through the day and filled to order.</em>
          </p>
        </div>
        <div className="intro-side" data-reveal>
          <p>
            Prosciutto crudo, stracciatella, mortadella al pistachio, grilled Mediterranean vegetables.
            Simple Italian ingredients, treated with care. Alongside the panuozzi we pour proper Italian
            coffee and finish with tiramisu and cannoli.
          </p>
          <Link href="/#menu" className="link-arrow caps">
            See the menu <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <Visit settings={settings} />
      <SiteFooter />
    </main>
  );
}
