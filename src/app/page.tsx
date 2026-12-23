import type { Metadata } from 'next';
import Downloads from '@/components/Downloads';
import Community from '@/components/Community';
import HeroCta, { HeroVersion } from '@/components/HeroCta';
import Principles from '@/components/Principles';
import { ART, ART_CREDIT, FEATURED, HERO, STRIP, type Still } from '@/lib/films';

export const metadata: Metadata = {
  title: { absolute: 'Fanimate: free to animate' },
};

const GH = 'https://github.com/toonittmedia/fanimate';

type Pic = Omit<Still, 'title'>;

function Img({ pic, eager = false }: { pic: Pic; eager?: boolean }) {
  return <img src={pic.src} alt={pic.alt} width={pic.w} height={pic.h} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

const FEATURES = [
  { key: 'rig', title: 'Rig it.', text: 'Give a character bones once. Pose it for the whole film.', tag: 'Bones' },
  { key: 'draw', title: 'Draw it.', text: 'Frame by frame, with the frames around it faded in to guide your hand.', tag: 'Frame by frame' },
  { key: 'talk', title: 'Make it talk.', text: 'Drop in a voice. The mouth follows.', tag: 'Lip sync' },
  { key: 'bring', title: 'Bring your work.', text: 'Open the Moho, Animate, Photoshop and SVG files you already have.', tag: 'Opens your files' },
] as const;

const MORE = [
  { key: 'export', title: 'Share it anywhere.', text: 'Send out a video, a GIF or a frame sequence, ready to post.' },
  { key: 'titles', title: 'Words that move.', text: 'Titles and captions that animate, in the script you write in.' },
  { key: 'saves', title: 'It saves itself.', text: 'A crash never takes your work with it.' },
  { key: 'offline', title: 'Yours to keep.', text: 'Works offline, with no account and nothing to pay.' },
] as const;

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-still" aria-hidden="true">
          <img src={HERO.src} alt="" width={HERO.w} height={HERO.h} data-push fetchPriority="high" />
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
            {HERO.by}
          </p>
        </div>
      </section>

      <section id="films" className="section">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <h2>Made with Fanimate</h2>
            <p className="muted">Stories from animators everywhere.</p>
          </div>
          <div className="featured">
            {FEATURED.map((f, i) => (
              <figure className={i === 0 ? 'film big' : 'film'} key={f.src} data-reveal>
                <div className="film-still" data-wipe>
                  <Img pic={f} />
                </div>
                <figcaption>
                  <b>{f.title}</b>
                  <span className="mono">{f.by}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="strip" aria-label="More films">
          {STRIP.map((row, r) => (
            <div className="strip-row" data-strip={r % 2 === 0 ? 'left' : 'right'} key={r}>
              {row.map((f) => (
                <figure className="strip-item" key={f.src + r}>
                  <Img pic={f} />
                  <figcaption>
                    <b>{f.title}</b>
                    <span>{f.by}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="wrap section">
        <div className="section-head" data-reveal>
          <h2>Everything a film needs.</h2>
        </div>
        <div className="tiles">
          {FEATURES.map((f) => {
            const pic = ART[f.key];
            return (
              <article className="tile" key={f.key} data-reveal>
                <div className="tile-pic">
                  <Img pic={pic} />
                </div>
                <div className="tile-body">
                  <p className="tag">{f.tag}</p>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="more">
          {MORE.map((f) => {
            const pic = ART[f.key];
            return (
              <article className="more-item" key={f.key} data-reveal>
                <div className="more-pic">
                  <Img pic={pic} />
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="craft" className="wrap section craft">
        <div className="section-head" data-reveal>
          <h2>Made to move.</h2>
          <p className="muted">
            Animators have leaned on the same twelve principles for a century. Fanimate is built around them. Here are six.
          </p>
        </div>
        <Principles />
      </section>

      <section id="community" className="community">
        <div className="wrap community-grid">
          <div data-reveal>
            <h2>Yours to use, change and share.</h2>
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
          <Community />
        </div>
      </section>

      <section id="download" className="wrap section download">
        <div className="download-pic" data-wipe>
          <Img pic={ART.celebrate} />
        </div>
        <h2 data-reveal>Start animating.</h2>
        <div className="download-list">
          <Downloads />
        </div>
        <p className="art-credit">
          {ART_CREDIT.text}{' '}
          <a href={ART_CREDIT.source}>Pepper&amp;Carrot</a> · <a href={ART_CREDIT.licence}>Licence</a>
        </p>
      </section>
    </>
  );
}
