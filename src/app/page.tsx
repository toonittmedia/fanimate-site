import type { Metadata } from 'next';
import Downloads from '@/components/Downloads';
import HeroCta, { HeroVersion } from '@/components/HeroCta';
import { FILMS, HERO } from '@/lib/films';

export const metadata: Metadata = {
  title: { absolute: 'Fanimate: free to animate' },
};

const GH = 'https://github.com/toonittmedia/fanimate';

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-still" aria-hidden="true">
          <img src={HERO.still} alt="" data-push />
        </div>
        <div className="hero-scrim" aria-hidden="true" />
        <div className="wrap hero-body">
          <div className="hero-copy">
            <p className="eyebrow">
              Fanimate <HeroVersion />
            </p>
            <h1 id="hero-title" data-title>
              Free to animate.
            </h1>
            <div className="cta">
              <HeroCta />
              <span className="fine">Windows, macOS and Linux. No account, no cost.</span>
            </div>
          </div>
          <p className="credit" data-credit>
            &ldquo;{HERO.title}&rdquo; · {HERO.by}
          </p>
        </div>
      </section>

      <section id="films" className="wrap section">
        <div className="section-head" data-reveal>
          <h2>Made with Fanimate</h2>
        </div>
        <div className="films">
          {FILMS.map((f) => (
            <figure className="film" key={f.title + f.still} data-reveal>
              <div className="film-still" data-wipe>
                <img src={f.still} alt={f.alt} loading="lazy" width={1600} height={900} />
              </div>
              <figcaption>
                <b>{f.title}</b>
                <span className="mono">
                  {f.by} · {f.length}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="features" className="wrap section">
        <div className="tiles">
          <article className="tile tile-night tall" data-reveal>
            <img src="/art/char-wave-bones.svg" alt="A character with its bones showing" className="tile-art" loading="lazy" />
            <div>
              <h2>Rig it.</h2>
              <p>Give a character bones once. Pose it for the whole film.</p>
            </div>
          </article>
          <article className="tile tile-paper tall" data-reveal>
            <img src="/art/onion-walk.svg" alt="A jump drawn frame by frame, with earlier and later frames faded around it" className="tile-art wide" loading="lazy" />
            <div>
              <h2>Draw it.</h2>
              <p>Frame by frame, whenever a shot needs your hand.</p>
            </div>
          </article>
          <article className="tile tile-amber" data-reveal>
            <p className="tag">Lip sync</p>
            <img src="/art/mouths.svg" alt="Mouth shapes over a voice waveform" className="tile-art wide short" loading="lazy" />
            <div>
              <h2>Make it talk.</h2>
              <p>Drop in a voice. The mouth follows.</p>
            </div>
          </article>
          <article className="tile tile-ink" data-reveal>
            <p className="tag teal">Moho · Animate · Photoshop · SVG</p>
            <img src="/art/files.svg" alt="Moho, Animate, Photoshop and SVG files" className="tile-art wide short" loading="lazy" />
            <div>
              <h2>Bring your work.</h2>
              <p>Open the files you already have.</p>
            </div>
          </article>
        </div>
        <ul className="promises" data-reveal>
          <li>
            <b>It saves itself.</b> A crash never takes your work with it.
          </li>
          <li>
            <b>Every language.</b> Titles and captions in the script you write in.
          </li>
          <li>
            <b>Yours to keep.</b> Works offline, with no account.
          </li>
        </ul>
      </section>

      <section id="community" className="community">
        <div className="wrap community-grid">
          <h2 data-reveal>Yours to use, change and share.</h2>
          <div data-reveal>
            <p>
              Fanimate is free and open source. It was started by the animators at Toonitt Media, and it is shaped in the
              open by everyone who uses it. Fork it, fix it, and send it back.
            </p>
            <div className="cta">
              <a className="button light" href={`${GH}/blob/main/CONTRIBUTING.md`}>
                Get involved
              </a>
              <a className="text-link" href={GH}>
                Read the source
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="download" className="wrap section download">
        <img src="/art/char-leap-light.svg" alt="" aria-hidden="true" className="download-art" data-reveal />
        <h2 data-reveal>Start animating.</h2>
        <div className="download-list">
          <Downloads />
        </div>
      </section>
    </>
  );
}
