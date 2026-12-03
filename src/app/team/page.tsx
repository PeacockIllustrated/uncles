import type { Metadata } from 'next';
import PageHero from '@/components/customer/PageHero';
import { Diamond } from '@/components/customer/Ornaments';
import SiteFooter from '@/components/customer/SiteFooter';
import { getMenu, getSettings } from '@/lib/menu';

export const metadata: Metadata = {
  title: 'The family',
  description: "Meet the family behind Uncle's, the Italian panuozzo and sandwich shop in North Shields.",
  alternates: { canonical: '/team' },
};

// Placeholder team content. Replace names, roles, lines (and later photos) with
// the real team once Roma provides them. `initial` drives the monogram avatar.
type Member = {
  name: string;
  role: string;
  line: string;
  initial: string;
  placeholder?: boolean;
};

const TEAM: Member[] = [
  {
    name: 'Roma',
    role: 'Owner',
    line: 'Looking after Uncle\'s, from the morning bake to the counter.',
    initial: 'R',
  },
  {
    name: 'More to come',
    role: 'The family',
    line: 'The rest of the Uncle\'s team, coming soon.',
    initial: '◆',
    placeholder: true,
  },
];

export const revalidate = 300;

export default async function TeamPage() {
  const [settings, sections] = await Promise.all([getSettings(), getMenu()]);
  return (
    <main className="site">
      <PageHero eyebrow="The family" title="Family" line="The same hands, morning to close." />

      <section className="story"><div className="story-top">
        <div className="intro-lead" data-reveal>
          <p className="story-big">
            Uncle&apos;s is family-run. The same hands bake the bread each morning, pull the coffee,
            and <em>look after the counter through the day.</em>
          </p>
        </div>
        </div>
      </section>

      <section className="team">
        {TEAM.filter((m) => !m.placeholder).map((member, i) => (
          <article
            className={`team-card${member.placeholder ? ' ph' : ''}`}
            key={member.name}
            data-reveal
            style={{ ['--d' as string]: `${i * 90}ms` }}
          >
            <div className="team-mono">{member.initial === '◆' ? <Diamond /> : member.initial}</div>
            <span className="caps">{member.role}</span>
            <h2 className="team-name">{member.name}</h2>
            <p className="team-line">{member.line}</p>
          </article>
        ))}
      </section>

      <SiteFooter settings={settings} sections={sections} />
    </main>
  );
}
