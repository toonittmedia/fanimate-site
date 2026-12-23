'use client';

import { filesFor } from '@/lib/releases';
import { useRelease, type PlatformId } from './useRelease';

const mb = (n?: number) => (n ? `${Math.round(n / 1e6)} MB` : '');

/** The main download for one system, with its size. Falls back to the release page while the list loads. */
export function OsGet({ id }: { id: PlatformId }) {
  const { status, release, mine } = useRelease();
  const main =
    status === 'ready' && release ? filesFor(release).find((p) => p.id === id)?.found.find((f) => f?.main) : undefined;
  return (
    <a className={`button os-get${mine === id ? ' primary' : ''}`} href={main?.url ?? 'https://github.com/toonittmedia/fanimate/releases/latest'}>
      {main ? `Download the ${/^[A-Z][a-z]+ ?[a-z]*$/.test(main.label) ? main.label.toLowerCase() : main.label}` : 'Get the latest release'}
      {main?.size ? <span className="mono">{mb(main.size)}</span> : null}
    </a>
  );
}

/** Marks the tile for the visitor's own system. */
export function MineBadge({ id }: { id: PlatformId }) {
  const { mine } = useRelease();
  return mine === id ? <span className="os-mine mono">Your computer</span> : null;
}
