import type { Metadata } from 'next';
import CodeBlock from '@/components/CodeBlock';
import PageHero from '@/components/PageHero';
import HeroCta from '@/components/HeroCta';
import { MineBadge, OsGet } from '@/components/OsGet';

export const metadata: Metadata = {
  title: 'Install Fanimate',
  description:
    'Install Fanimate on Windows, macOS or Linux in three steps. Free, with no account and no internet needed.',
  alternates: { canonical: '/install' },
};

const RELEASES = 'https://github.com/toonittmedia/fanimate/releases';

const systems = [
  {
    id: 'windows' as const,
    name: 'Windows',
    needs: 'Windows 10 or 11',
    steps: [
      'Download the installer.',
      <>Open it. If Windows says it protected your PC, choose <b>More info</b>, then <b>Run anyway</b>.</>,
      'Start Fanimate from the Start menu.',
    ],
  },
  {
    id: 'macos' as const,
    name: 'macOS',
    needs: 'macOS 13 or later, Apple silicon',
    steps: [
      'Download the disk image and open it.',
      'Drag Fanimate into Applications.',
      <>The first time, right-click Fanimate, choose <b>Open</b>, then <b>Open</b> again.</>,
    ],
  },
  {
    id: 'linux' as const,
    name: 'Linux',
    needs: 'Any distribution, x86-64',
    steps: [
      'Download the AppImage.',
      'Make it runnable, then run it:',
    ],
    code: 'chmod +x Fanimate-*.AppImage\n./Fanimate-*.AppImage',
    extra: (
      <>
        Prefer a package? There is a <b>.deb</b> for Debian and Ubuntu and a <b>Flatpak</b> on the{' '}
        <a href={`${RELEASES}/latest`}>release page</a>.
      </>
    ),
  },
];

export default function InstallPage() {
  return (
    <>
      <PageHero
        img="/films/hostel.webp"
        eyebrow="Install"
        title={<>Up and running in a minute.</>}
        sub="Free, with no account and no internet needed. Pick your system and follow three steps."
        credit="Undergraduate, by Toonitt Media · Coming February 2027"
        focus="42% 40%"
      >
        <HeroCta />
        <a className="button" href={`${RELEASES}/latest`}>
          All files
        </a>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <div className="os-tiles">
            {systems.map((s) => (
              <article className="os-tile" id={s.id} key={s.id} data-reveal>
                <header>
                  <div className="os-title">
                    <h2>{s.name}</h2>
                    <MineBadge id={s.id} />
                  </div>
                  <p className="mono fine">{s.needs}</p>
                </header>
                <ol className="big-steps">
                  {s.steps.map((step, i) => (
                    <li key={i}>
                      <span className="step-n" aria-hidden="true">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                {s.code ? <CodeBlock label="Terminal" code={s.code} /> : null}
                {s.extra ? <p className="fine">{s.extra}</p> : null}
                <OsGet id={s.id} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="band-violet" id="unsigned" data-reveal>
            <h2>Your computer may warn you once.</h2>
            <p className="lead">
              Fanimate isn&apos;t signed by Apple or Microsoft yet, so the first launch shows a warning. The steps above
              get you past it, and it won&apos;t come back. Signing is planned before 1.0.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <h2 data-reveal>Good to know</h2>
          <div className="faq">
            <details id="ffmpeg" data-reveal>
              <summary>More video formats</summary>
              <p>
                Fanimate exports MP4, GIF, animated PNG and picture sequences on its own. Install the free{' '}
                <a href="https://ffmpeg.org">FFmpeg</a> and it also exports WebM, MKV, ProRes, DNxHR and more. Fanimate
                finds it by itself.
              </p>
              <CodeBlock label="Windows" code="winget install Gyan.FFmpeg" />
              <CodeBlock label="macOS (Homebrew)" code="brew install ffmpeg" />
              <CodeBlock label="Ubuntu and Debian" code="sudo apt install ffmpeg" />
            </details>
            <details id="updates" data-reveal>
              <summary>Updates</summary>
              <p>
                Fanimate can check for a new version when it starts. Nothing downloads until you choose Download, and
                nothing installs until you choose Restart and Update. Every update is checked against its signature
                before it runs.
              </p>
            </details>
            <details id="offline" data-reveal>
              <summary>Schools, labs and studios</summary>
              <p>
                Fanimate works fully offline. To keep every computer offline and switch off AI features, put a file
                named <code>fanimate-policy.json</code> beside the program:
              </p>
              <CodeBlock label="fanimate-policy.json" code={'{ "offline": true, "ai": false }'} />
            </details>
            <details id="checksums" data-reveal>
              <summary>Check a download</summary>
              <p>
                Each release lists a fingerprint for every file in <code>SHA256SUMS.txt</code>. Compare yours with it:
              </p>
              <CodeBlock label="Windows (PowerShell)" code={'Get-FileHash -Algorithm SHA256 .\\Fanimate-*-setup.exe'} />
              <CodeBlock label="macOS" code="shasum -a 256 Fanimate-*.dmg" />
              <CodeBlock label="Linux" code="sha256sum --ignore-missing -c SHA256SUMS.txt" />
            </details>
            <details id="uninstall" data-reveal>
              <summary>Uninstalling</summary>
              <p>
                On Windows, use Settings, Apps. On macOS, move Fanimate to the Bin. On Linux, delete the AppImage. Your
                settings stay in your user folder until you delete them too.
              </p>
            </details>
          </div>
          <p className="fine help-line" data-reveal>
            Stuck? <a href="https://github.com/toonittmedia/fanimate/issues">Tell us what you saw</a> and which system
            you&apos;re on.
          </p>
        </div>
      </section>
    </>
  );
}
