'use client';
import type { ReactNode } from 'react';

import { RELEASES_PAGE, filesFor, checksums, webBuild, formatSize, versionLabel } from '@/lib/releases';
import { useRelease } from './useRelease';

type Found = { label: string; main: boolean; url: string; size: number; name: string };

export default function Downloads() {
  const { status, release, mine } = useRelease();

  let body: ReactNode;
  if (status === 'loading') {
    body = <p className="sub">Looking up the latest release…</p>;
  } else if (status === 'empty') {
    body = (
      <p className="sub">
        No release is published yet. Follow the <a href={RELEASES_PAGE}>GitHub releases page</a> for the first one.
      </p>
    );
  } else if (status !== 'ready' || !release) {
    body = (
      <p className="sub">
        The release list could not be loaded just now. Every installer is on the{' '}
        <a href={RELEASES_PAGE}>GitHub releases page</a>.
      </p>
    );
  } else {
    const platforms = filesFor(release).filter((p) => p.found.length > 0);
    platforms.sort((a, b) => Number(b.id === mine) - Number(a.id === mine));
    const sums = checksums(release);
    const web = webBuild(release);
    body = (
      <>
        <p className="sub">
          Version {versionLabel(release.tag_name)}, an alpha. Free, for Windows, macOS and Linux.
        </p>
        {platforms.length === 0 ? (
          <p className="sub">
            This release has no installers yet. Older ones are on the{' '}
            <a href={RELEASES_PAGE}>GitHub releases page</a>.
          </p>
        ) : (
          (() => {
            const me = platforms.find((p) => p.id === mine && (p.found as Found[]).some((f) => f.main));
            const others = platforms.filter((p) => p !== me);
            const meFiles = me ? (me.found as Found[]) : [];
            const main = meFiles.find((f) => f.main);
            const rest = meFiles.filter((f) => !f.main);
            return (
              <div className={me ? 'dl-a' : 'dl-a solo'}>
                {me && main && (
                  <div className="dl-main">
                    <a className="button primary dl-big" href={main.url}>
                      <svg className="dl-arrow" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 4v13M6 11l6 6 6-6M5 21h14" />
                      </svg>
                      Download for {me.name}
                      {formatSize(main.size) && <span className="dl-size mono">{formatSize(main.size)}</span>}
                    </a>
                    <p className="fine dl-meta">{me.note}</p>
                    {rest.length > 0 && (
                      <div className="chips dl-rest">
                        {rest.map((f) => (
                          <a key={f.name} className="chip" href={f.url}>
                            {f.label}
                            {formatSize(f.size) && <span className="mono">{formatSize(f.size)}</span>}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                <div className="dl-others">
                  {!me && <p className="fine dl-pick">Pick your system.</p>}
                  {others.map((p) => (
                    <div key={p.id} className="dl-other">
                      <h3>{p.name}</h3>
                      <div className="chips">
                        {(p.found as Found[]).map((f) => (
                          <a key={f.name} className={f.main ? 'chip main' : 'chip'} href={f.url}>
                            {f.label}
                            {formatSize(f.size) && <span className="mono">{formatSize(f.size)}</span>}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()
        )}
        <p className="fine dl-foot">
          {sums && (
            <>
              <a href={sums}>SHA-256 checksums</a>
              {' · '}
            </>
          )}
          {web && (
            <>
              <a href={web}>Browser build</a> (a player that opens and plays projects)
              {' · '}
            </>
          )}
          <a href={RELEASES_PAGE}>All releases</a>
        </p>
      </>
    );
  }

  return (
    <>
      <div aria-live="polite">{body}</div>
      <div className="callout" data-reveal>
        <strong>Not signed yet.</strong> The installers are not code-signed during the alpha, so Windows
        SmartScreen and macOS Gatekeeper warn the first time you open Fanimate. The app updates itself with
        downloads that are checked against our own signature. <a href="/install#unsigned">How to open it anyway</a>.
      </div>
    </>
  );
}
