'use client';

import { useEffect, useRef } from 'react';

/**
 * Small looping diagrams for the four smaller features. Flat shapes act out each feature.
 * Loops pause while off screen, and stand still for people who ask for less motion.
 */

export type FeatureKey = 'export' | 'titles' | 'saves' | 'offline';

const GREETINGS: { t: string; whole?: boolean; rtl?: boolean }[] = [
  { t: 'Hello' },
  { t: 'Ẹ káàbọ̀' },
  { t: 'Sannu' },
  { t: 'Nnọọ' },
  { t: 'مرحبا', whole: true, rtl: true },
  { t: 'こんにちは', whole: true },
];

function Words({ live }: { live: React.RefObject<boolean> }) {
  const word = useRef<HTMLDivElement>(null);
  const under = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = word.current;
    const un = under.current;
    if (!el || !un) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seg = typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;
    let i = 0;
    let out: number | undefined;

    const show = () => {
      const w = GREETINGS[i++ % GREETINGS.length];
      el.className = 'fa-word' + (w.whole ? ' whole' : '');
      el.dir = w.rtl ? 'rtl' : 'ltr';
      el.textContent = '';
      const parts = w.whole || !seg ? (w.whole ? [w.t] : [...w.t]) : [...seg.segment(w.t)].map((x) => x.segment);
      const spans = parts.map((p) => {
        const s = document.createElement('span');
        s.textContent = p === ' ' ? '\u00a0' : p;
        el.appendChild(s);
        return s;
      });
      if (reduce) {
        un.style.transform = 'scaleX(1)';
        return;
      }
      spans.forEach((s, k) =>
        s.animate(
          [
            { transform: 'translateY(-60px) scaleY(1.3)', opacity: 0 },
            { transform: 'translateY(0) scale(1.25,.72)', opacity: 1, offset: 0.6 },
            { transform: 'translateY(-8px) scale(.95,1.08)', offset: 0.8 },
            { transform: 'none', opacity: 1 },
          ],
          { duration: 560, delay: k * 60, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'both' },
        ),
      );
      un.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], {
        duration: 500,
        delay: parts.length * 60 + 300,
        easing: 'ease-out',
        fill: 'both',
      });
      out = window.setTimeout(() => {
        spans.forEach((s, k) =>
          s.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(30px)', opacity: 0 }], {
            duration: 260,
            delay: k * 30,
            fill: 'both',
          }),
        );
        un.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: 300, fill: 'both' });
      }, 2000);
    };

    show();
    if (reduce) return;
    const timer = window.setInterval(() => {
      if (live.current) show();
    }, 2600);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(out);
    };
  }, [live]);

  return (
    <>
      <div className="fa-words">
        <div className="fa-word" ref={word} aria-hidden="true" />
      </div>
      <div className="fa-underline" ref={under} />
    </>
  );
}

function Art({ k, live }: { k: FeatureKey; live: React.RefObject<boolean> }) {
  switch (k) {
    case 'export':
      return (
        <svg viewBox="0 0 400 250" role="img" aria-label="One film frame turns into a video, a GIF and a set of frames">
          <rect x="40" y="80" width="140" height="90" rx="8" fill="#2a2240" />
          <circle cx="140" cy="108" r="12" className="pr-amber" />
          <path d="M40 160 Q 90 120 130 150 T 180 140 V 170 H 40 Z" className="pr-violet" />
          <rect x="40" y="80" width="140" height="90" rx="8" fill="none" stroke="var(--text)" strokeWidth="2" />
          <g className="fa-out">
            <rect x="236" y="34" width="124" height="52" rx="8" fill="var(--panel)" stroke="var(--border)" />
            <path d="M254 48 L272 60 L254 72 Z" className="pr-teal" />
            <text x="284" y="66" className="fa-label">MP4</text>
          </g>
          <g className="fa-out b">
            <rect x="236" y="100" width="124" height="52" rx="8" fill="var(--panel)" stroke="var(--border)" />
            <rect x="250" y="120" width="60" height="12" rx="6" fill="var(--border)" />
            <circle className="fa-gifdot pr-amber" cx="256" cy="126" r="6" />
            <text x="320" y="132" className="fa-label">GIF</text>
          </g>
          <g className="fa-out c">
            <rect x="252" y="164" width="56" height="40" rx="5" fill="#2a2240" stroke="var(--muted)" />
            <rect x="248" y="168" width="56" height="40" rx="5" fill="#2a2240" stroke="var(--muted)" />
            <rect x="244" y="172" width="56" height="40" rx="5" fill="#2a2240" stroke="var(--text)" />
            <circle cx="282" cy="184" r="5" className="pr-amber" />
            <text x="312" y="198" className="fa-label small">PNG</text>
          </g>
        </svg>
      );
    case 'titles':
      return <Words live={live} />;
    case 'saves':
      return (
        <svg viewBox="0 0 400 250" role="img" aria-label="A drawing saves itself, the app crashes, and the drawing comes back">
          <rect x="28" y="28" width="276" height="194" rx="8" fill="var(--text)" />
          <path className="fa-stroke1" pathLength={1} d="M60 170 C 90 90, 140 90, 160 140 S 230 190, 270 100" fill="none" stroke="var(--violet)" strokeWidth="6" strokeLinecap="round" />
          <path className="fa-stroke2" pathLength={1} d="M70 80 Q 150 60 260 190" fill="none" stroke="var(--amber)" strokeWidth="6" strokeLinecap="round" />
          <g transform="rotate(-90 338 46)">
            <circle cx="338" cy="46" r="14" fill="none" stroke="var(--border)" strokeWidth="4" />
            <circle className="fa-ring" cx="338" cy="46" r="14" fill="none" stroke="var(--teal)" strokeWidth="4" strokeLinecap="round" />
          </g>
          <text className="fa-saved fa-label small" x="338" y="84" textAnchor="middle" style={{ fill: 'var(--teal)' }}>
            Saved
          </text>
          <g className="fa-crash">
            <rect x="28" y="28" width="276" height="194" rx="8" fill="var(--ink)" opacity=".92" />
            <path d="M40 120 L90 110 L120 132 L170 104 L210 128 L250 112 L292 124" fill="none" stroke="#ff6fa5" strokeWidth="3" />
            <text x="166" y="160" textAnchor="middle" className="fa-label" style={{ fill: '#ff6fa5' }}>
              Crash
            </text>
          </g>
          <g className="fa-restored">
            <rect x="96" y="186" width="140" height="28" rx="14" fill="var(--ink)" />
            <path d="M110 200 l6 6 l12 -12" fill="none" stroke="var(--teal)" strokeWidth="3" strokeLinecap="round" />
            <text x="136" y="205" className="fa-label small">
              Restored
            </text>
          </g>
        </svg>
      );
    case 'offline':
      return (
        <svg viewBox="0 0 400 250" role="img" aria-label="The wifi signal drops out while a pencil keeps drawing">
          <g transform="translate(320 58)" fill="none" stroke="var(--text)" strokeWidth="5" strokeLinecap="round">
            <path className="fa-arc a3" d="M-30 -6 A 42 42 0 0 1 30 -6" />
            <path className="fa-arc a2" d="M-20 6 A 28 28 0 0 1 20 6" />
            <path className="fa-arc" d="M-10 18 A 14 14 0 0 1 10 18" />
            <circle cx="0" cy="28" r="3" fill="var(--text)" stroke="none" />
            <path className="fa-slash" pathLength={1} d="M-34 -24 L 34 40" stroke="#ff6fa5" />
          </g>
          <path className="fa-line" pathLength={1} d="M30 170 C 80 120, 120 210, 170 160 S 250 110, 300 165" fill="none" stroke="var(--amber)" strokeWidth="5" strokeLinecap="round" />
          <g className="fa-pencil">
            <g transform="rotate(-40) translate(-4 -44)">
              <rect x="0" y="0" width="9" height="34" rx="2" className="pr-violet" />
              <path d="M0 34 L4.5 44 L9 34 Z" fill="var(--text)" />
            </g>
          </g>
        </svg>
      );
  }
}

export default function FeatureArt({ k }: { k: FeatureKey }) {
  const box = useRef<HTMLDivElement>(null);
  const live = useRef(true);

  // Pause the loop while the card is off screen.
  useEffect(() => {
    const el = box.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => {
      live.current = e.isIntersecting;
      el.classList.toggle('fa-paused', !e.isIntersecting);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="more-pic fa" ref={box}>
      <Art k={k} live={live} />
    </div>
  );
}
