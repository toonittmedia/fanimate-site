import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <PageHero
      img="/films/lecture.webp"
      eyebrow="Frame 404"
      title={<>This page skipped a frame.</>}
      sub="It may have moved, or the link may have a typo."
      credit="Undergraduate, by Toonitt Media · Coming February 2027"
      focus="60% 40%"
    >
      <Link href="/" className="button primary">
        Back to the start
      </Link>
      <Link href="/install" className="button">
        Install Fanimate
      </Link>
    </PageHero>
  );
}
