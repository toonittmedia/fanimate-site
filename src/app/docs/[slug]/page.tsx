import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { EDIT_BASE, guide, guides } from '@/lib/docs';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await guides()).map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = (await guides()).find((x) => x.slug === slug);
  return {
    title: g ? `${g.title} · Docs` : 'Docs',
    description: g?.summary,
    alternates: { canonical: `/docs/${slug}` },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const list = await guides();
  const at = list.findIndex((g) => g.slug === slug);
  const page = at >= 0 ? await guide(slug) : null;
  if (!page) notFound();
  const prev = list[at - 1];
  const next = list[at + 1];

  return (
    <div className="wrap docs-layout">
      <nav className="docs-side" aria-label="Guides">
        <Link href="/docs" className="docs-side-home mono">
          All guides
        </Link>
        <ol>
          {list.map((g) => (
            <li key={g.slug}>
              <Link href={`/docs/${g.slug}`} aria-current={g.slug === slug ? 'page' : undefined}>
                {g.title}
              </Link>
            </li>
          ))}
        </ol>
      </nav>

      <article className="docs-article">
        <p className="eyebrow">
          Guide {at + 1} of {list.length}
        </p>
        <h1 data-title>{page.title}</h1>
        <div className="prose" dangerouslySetInnerHTML={{ __html: page.html }} />

        <nav className="docs-next" aria-label="More guides">
          {prev ? (
            <Link href={`/docs/${prev.slug}`} className="docs-step">
              <span className="mono">Back</span>
              {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/docs/${next.slug}`} className="docs-step next">
              <span className="mono">Next</span>
              {next.title}
            </Link>
          ) : null}
        </nav>

        <p className="fine docs-help">
          Something unclear or wrong? <Link href={`/report?about=${slug}`}>Tell us</Link>, or{' '}
          <a href={`${EDIT_BASE}/${slug}.md`}>improve this guide</a> yourself.
        </p>
      </article>
    </div>
  );
}
