import type { Metadata } from 'next';
import PageHero from '@/components/customer/PageHero';
import { Diamond } from '@/components/customer/Ornaments';
import SiteFooter from '@/components/customer/SiteFooter';

export const metadata: Metadata = {
  title: "Team · Uncle's Panuozzo & Sandwiches",
  description: 'The family behind Uncle\'s in North Shields.',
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

export default function TeamPage() {
  return (
    <main className="site">
      <PageHero eyebrow="The family" title="Team" line="The same hands, morning to close" />

      <section className="intro wrap">
        <div className="intro-lead" data-reveal>
          <p className="intro-big">
            Uncle&apos;s is family-run. The same hands bake the bread each morning, pull the coffee,
            and <em>look after the counter through the day.</em>
          </p>
        </div>
      </section>

      <section className="team wrap">
        {TEAM.map((member, i) => (
          <article
            className={`team-card${member.placeholder ? ' ph' : ''}`}
            key={member.name}
            data-reveal
            style={{ ['--d' as string]: `${i * 90}ms` }}
          >
            <span className="dolce-dia l" aria-hidden="true" />
            <span className="dolce-dia r" aria-hidden="true" />
            <div className="team-mono">{member.initial === '◆' ? <Diamond /> : member.initial}</div>
            <span className="caps">{member.role}</span>
            <h2 className="team-name">{member.name}</h2>
            <p className="team-line">{member.line}</p>
          </article>
        ))}
      </section>

      <SiteFooter />
    </main>
  );
}
