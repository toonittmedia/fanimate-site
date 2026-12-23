import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ReportForm from '@/components/ReportForm';

export const metadata: Metadata = {
  title: 'Report a problem',
  description: 'Tell the Fanimate team about a problem, an idea or a question.',
  alternates: { canonical: '/report' },
};

export default function ReportPage() {
  return (
    <>
      <PageHero
        img="/films/corridor.webp"
        eyebrow="Report"
        title={<>Tell us.</>}
        sub="A problem, an idea or a question. Every report is read, and many become fixes."
        credit="Undergraduate, by Toonitt Media · Coming February 2027"
        focus="50% 40%"
      />
      <section className="section">
        <div className="wrap narrow">
          <ReportForm />
          <p className="fine timeline-note">
            Found a security problem? Please{' '}
            <a href="https://github.com/toonittmedia/fanimate/security/advisories/new">report it privately</a>{' '}
            instead.
          </p>
        </div>
      </section>
    </>
  );
}
