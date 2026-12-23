import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import HeroCta from '@/components/HeroCta';
import { HISTORY, LATEST } from '@/lib/releaseNotes';

export const metadata: Metadata = {
  title: "What's new",
  description: `What changed in Fanimate ${LATEST.v}: ${LATEST.line} Plus every earlier release in a line.`,
  alternates: { canonical: '/whats-new' },
};

const RELEASES = 'https://github.com/toonittmedia/fanimate/releases';

export default function WhatsNewPage() {
  return (
    <>
      <PageHero
        img="/films/results.webp"
        eyebrow={`Fanimate ${LATEST.v} · ${LATEST.date}`}
        title={<>What&apos;s new.</>}
        sub={LATEST.line}
        credit="Undergraduate, by Toonitt Media · Coming February 2027"
      >
        <HeroCta />
        <a className="button" href={`${RELEASES}/tag/v${LATEST.v}`}>
          Full notes
        </a>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <h2>In {LATEST.v}</h2>
          </div>
          <div className="highlights">
            {LATEST.highlights.map((h, i) => (
              <article className="highlight" key={h.title} data-reveal>
                <span className="highlight-num mono">{String(i + 1).padStart(2, '0')}</span>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <h2>Every release</h2>
            <a className="text-link" href={RELEASES}>
              All releases on GitHub
            </a>
          </div>
          <ol className="timeline">
            {HISTORY.map((n) => (
              <li key={n.v} data-reveal>
                <a href={`${RELEASES}/tag/v${n.v}`}>
                  <span className="timeline-v">{n.v}</span>
                  <span className="timeline-date mono">{n.date}</span>
                  <span className="timeline-line">{n.line}</span>
                </a>
              </li>
            ))}
          </ol>
          <p className="fine timeline-note" data-reveal>
            Fanimate is still a closed alpha. Keep backups, and{' '}
            <a href="https://github.com/toonittmedia/fanimate/issues">tell us what goes wrong</a>.
          </p>
        </div>
      </section>
    </>
  );
}
