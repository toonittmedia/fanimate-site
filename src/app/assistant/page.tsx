import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';

export const metadata: Metadata = {
  title: 'Assistant',
  description:
    'Ask Fanimate for a change in plain words. Every change shows up as a card you can undo, nothing leaves your computer until you press Send, and you choose the helper.',
  alternates: { canonical: '/assistant' },
};

const GUIDE = 'https://github.com/toonittmedia/fanimate/blob/main/docs/assistant.md';

const promises = [
  { n: '01', title: 'Every change is a card.', text: 'What it did is listed in plain words, with Show to find the layers it touched.' },
  { n: '02', title: 'One step back.', text: 'Each request is a single undo, however many edits it made. Ctrl+Z and it is gone.' },
  { n: '03', title: 'Nothing leaves early.', text: 'Your message goes out only when you press Send, and only to the place you allowed.' },
];

const faq = [
  {
    q: 'Does it need the internet?',
    a: 'Only if the helper you choose is online. Point it at one running on your own computer and nothing leaves the machine. The rest of Fanimate never needs a network.',
  },
  {
    q: 'What does it send?',
    a: 'Your message, the conversation so far, and a short line about your project: its size, where the playhead is and which layers are selected. You can read that line under the message box before you send.',
  },
  {
    q: 'Can I trust what it makes?',
    a: 'Treat it like a quick helper, not an expert. What it makes is ordinary layers and keys you can edit, marked in the file as made by a tool. Look before you keep it.',
  },
  {
    q: 'Can I switch it off?',
    a: 'It is off until you set it up. Turn off all AI features hides it completely, and a school lab or studio can switch it off for every computer at once.',
  },
  {
    q: 'Does Fanimate train on my work?',
    a: 'Never. What a helper does with the messages you send follows that helper’s own terms, so pick one on your own computer when nothing may leave.',
  },
];

export default function AssistantPage() {
  return (
    <>
      <PageHero
        img="/films/library.webp"
        eyebrow="The Assistant · in Fanimate since 0.5"
        title={<>Ask in plain words.</>}
        sub="Describe a change, and the Assistant makes it in your open project while you watch. Press Ctrl+K to start."
        credit="Undergraduate, by Toonitt Media · Coming February 2027"
        focus="62% 40%"
      >
        <a className="button primary" href="/#download">
          Get Fanimate
        </a>
        <a className="button" href={GUIDE}>
          Read the guide
        </a>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <div className="highlights">
            {promises.map((p) => (
              <article className="highlight" key={p.n} data-reveal>
                <span className="highlight-num mono">{p.n}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split-feature" data-reveal>
          <figure className="film">
            <div className="film-still" data-wipe>
              <img src="/films/studio.webp" alt="Zara sketches Ade at an easel in a sunny art studio." width={1344} height={756} loading="lazy" />
            </div>
            <figcaption>
              <span className="mono">Undergraduate, by Toonitt Media</span>
            </figcaption>
          </figure>
          <div>
            <h2>Bring your own helper.</h2>
            <p className="lead">
              Fanimate sells no credits and runs no servers. Use the helper you already have, and change it any time.
            </p>
            <ul className="plain-list">
              <li><b>Anthropic</b>, with your own key.</li>
              <li><b>OpenRouter</b>, for any model it offers.</li>
              <li><b>One on your own computer</b>, such as Ollama or LM Studio. No key, nothing sent out.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="band-violet" data-reveal>
            <h2>Off until you say so.</h2>
            <ul className="band-list">
              <li>It does nothing until you set it up.</li>
              <li>It asks before it sends to a new place for the first time.</li>
              <li>Turn off all AI features hides it, along with Ctrl+K.</li>
              <li>Schools and studios can switch it off for every computer.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow" data-reveal>
          <h2>Other helpers can join in.</h2>
          <p className="lead">
            Agents such as Claude Code and Codex can work on the project you have open while you watch, with the same
            limits as a script. Their changes show up as cards too, and Ctrl+Z still works.{' '}
            <a className="text-link" href={GUIDE}>
              How to set it up
            </a>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <h2 data-reveal>Questions</h2>
          <div className="faq">
            {faq.map((f) => (
              <details key={f.q} data-reveal>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
