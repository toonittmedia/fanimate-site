import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { guides } from '@/lib/docs';

export const metadata: Metadata = {
  title: 'Docs',
  description: 'Plain-words guides to Fanimate: drawing, rigging, frame by frame, lip sync, importing and sharing.',
  alternates: { canonical: '/docs' },
};

export default async function DocsPage() {
  const list = await guides();
  return (
    <>
      <PageHero
        img="/films/okafor.webp"
        eyebrow="Docs"
        title={<>Learn Fanimate.</>}
        sub="Short guides in plain words, from your first bouncing ball to a talking, rigged character."
        credit="Undergraduate, by Toonitt Media · Coming February 2027"
        focus="40% 40%"
      >
        <Link className="button primary" href={`/docs/${list[0]?.slug ?? ''}`}>
          Start with the basics
        </Link>
        <Link className="button" href="/report">
          Report a problem
        </Link>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <ol className="guide-grid">
            {list.map((g, i) => (
              <li key={g.slug} data-reveal>
                <Link href={`/docs/${g.slug}`} className="guide-card">
                  <span className="guide-num mono">{String(i + 1).padStart(2, '0')}</span>
                  <h2>{g.title}</h2>
                  <p>{g.summary}</p>
                </Link>
              </li>
            ))}
          </ol>
          <p className="fine timeline-note">
            Looking for the full reference? It lives with the code on{' '}
            <a href="https://github.com/toonittmedia/fanimate/tree/main/docs">GitHub</a>.
          </p>
        </div>
      </section>
    </>
  );
}
