'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Six of the twelve principles of animation, each shown as a small looping scene.
 * Each loop plays only while its card is on screen, and none plays for people who ask for less motion.
 */

const GROUND = 168;

function Ground() {
  return <line x1="24" x2="296" y1={GROUND} y2={GROUND} className="pr-ground" />;
}

const CARDS = [
  { id: 'squash', title: 'Squash and stretch', text: 'Weight and give. A ball flattens as it lands and stretches as it leaves.' },
  { id: 'anticipation', title: 'Anticipation', text: 'A small move the other way first, so the big move reads.' },
  { id: 'follow', title: 'Follow-through', text: 'The body stops. Everything loose keeps going, then settles.' },
  { id: 'ease', title: 'Slow in, slow out', text: 'Things start and stop gently. The marks show each frame.' },
  { id: 'arcs', title: 'Arcs', text: 'Natural motion travels in curves, not straight lines.' },
  { id: 'timing', title: 'Timing', text: 'Same fall, different frame counts. Fewer frames feel lighter and faster.' },
] as const;

// Spacing marks for "slow in, slow out": where an eased move lands on each of 13 frames.
const EASE_MARKS = Array.from({ length: 13 }, (_, i) => {
  const t = i / 12;
  const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  return 48 + e * 224;
});

// The arc in "arcs": a throw from left to right.
const arcY = (t: number) => GROUND - 14 - 4 * 104 * t * (1 - t);
const ARC_PATH = Array.from({ length: 25 }, (_, i) => {
  const t = i / 24;
  return `${i === 0 ? 'M' : 'L'}${(48 + 224 * t).toFixed(1)} ${arcY(t).toFixed(1)}`;
}).join(' ');

function Scene({ id }: { id: (typeof CARDS)[number]['id'] }) {
  switch (id) {
    case 'squash':
      return (
        <>
          <Ground />
          <g data-p="ball">
            <circle cx="160" cy={GROUND - 22} r="22" className="pr-amber" />
          </g>
        </>
      );
    case 'anticipation':
      return (
        <>
          <Ground />
          <g data-p="sack">
            <rect x="132" y={GROUND - 56} width="56" height="56" rx="14" className="pr-violet" />
            <circle cx="150" cy={GROUND - 36} r="4" className="pr-eye" />
            <circle cx="170" cy={GROUND - 36} r="4" className="pr-eye" />
          </g>
        </>
      );
    case 'follow':
      return (
        <>
          <Ground />
          <path data-p="stalk" d={`M64 ${GROUND - 48} Q 64 ${GROUND - 84} 64 ${GROUND - 104}`} className="pr-stalk" />
          <circle data-p="tip" cx="64" cy={GROUND - 104} r="9" className="pr-amber" />
          <g data-p="body">
            <rect x="40" y={GROUND - 48} width="48" height="48" rx="12" className="pr-teal" />
          </g>
        </>
      );
    case 'ease':
      return (
        <>
          <line x1="48" x2="272" y1="124" y2="124" className="pr-ground" />
          {EASE_MARKS.map((x, i) => (
            <line key={i} x1={x} x2={x} y1="132" y2="146" className="pr-tick" />
          ))}
          <circle data-p="dot" cx="48" cy="100" r="16" className="pr-amber" />
        </>
      );
    case 'arcs':
      return (
        <>
          <Ground />
          <path d={ARC_PATH} className="pr-path" />
          <circle data-p="ball" cx="48" cy={arcY(0)} r="14" className="pr-violet" />
        </>
      );
    case 'timing':
      return (
        <>
          <Ground />
          <circle data-p="fast" cx="110" cy="40" r="16" className="pr-amber" />
          <circle data-p="slow" cx="210" cy="40" r="16" className="pr-teal" />
          <text x="110" y="196" textAnchor="middle" className="pr-label">
            6 frames
          </text>
          <text x="210" y="196" textAnchor="middle" className="pr-label">
            18 frames
          </text>
        </>
      );
  }
}

function build(id: string, root: HTMLElement): gsap.core.Timeline {
  const q = gsap.utils.selector(root);
  const tl = gsap.timeline({ repeat: -1, paused: true });
  switch (id) {
    case 'squash': {
      const b = q('[data-p="ball"]');
      gsap.set(b, { transformOrigin: '50% 100%', y: -110, scaleX: 1, scaleY: 1 });
      tl.to(b, { y: 0, duration: 0.42, ease: 'power2.in' })
        .to(b, { scaleX: 0.84, scaleY: 1.2, duration: 0.42, ease: 'power3.in' }, '<')
        .to(b, { scaleX: 1.45, scaleY: 0.58, duration: 0.07, ease: 'power1.out' })
        .to(b, { scaleX: 0.86, scaleY: 1.16, duration: 0.08, ease: 'power1.in' })
        .to(b, { y: -110, duration: 0.42, ease: 'power2.out' }, '<')
        .to(b, { scaleX: 1, scaleY: 1, duration: 0.3, ease: 'power2.out' }, '<0.08')
        .to({}, { duration: 0.06 });
      break;
    }
    case 'anticipation': {
      const s = q('[data-p="sack"]');
      gsap.set(s, { transformOrigin: '50% 100%' });
      tl.to(s, { scaleX: 1.25, scaleY: 0.7, duration: 0.45, ease: 'power2.out', delay: 0.4 })
        .to(s, { scaleX: 0.85, scaleY: 1.2, y: -96, duration: 0.32, ease: 'power3.out' })
        .to(s, { scaleX: 1, scaleY: 1, duration: 0.2 }, '-=0.1')
        .to(s, { y: 0, duration: 0.3, ease: 'power2.in' })
        .to(s, { scaleX: 1.2, scaleY: 0.8, duration: 0.07 })
        .to(s, { scaleX: 1, scaleY: 1, duration: 0.45, ease: 'elastic.out(1, 0.4)' });
      break;
    }
    case 'follow': {
      // Only the body is animated. The antenna is a damped spring that is
      // pushed around by the body's acceleration, so it can only ever lag
      // behind, swing past when the body stops, then settle.
      const body = q('[data-p="body"]')[0];
      const stalk = q('[data-p="stalk"]')[0];
      const tip = q('[data-p="tip"]')[0];
      const x0 = 64;
      const L = 56;
      const base = GROUND - 48;
      const DIST = 192;
      const MOVE = 0.8;
      const HOLD = 1.4;
      const inOut = gsap.parseEase('power3.inOut');
      const total = 0.3 + MOVE + HOLD + MOVE + HOLD;
      const bodyAt = (t: number) => {
        let u = t - 0.3;
        if (u <= 0) return 0;
        if (u < MOVE) return DIST * inOut(u / MOVE);
        u -= MOVE;
        if (u < HOLD) return DIST;
        u -= HOLD;
        if (u < MOVE) return DIST * (1 - inOut(u / MOVE));
        return 0;
      };
      // Simulate the spring once at a fixed step; looping replays the same frames.
      const STEP = 1 / 240;
      const n = Math.ceil(total / STEP) + 1;
      const bx = new Float32Array(n);
      const off = new Float32Array(n);
      const K = 130;
      const C = 4.5;
      let d = 0;
      let v = 0;
      for (let i = 0; i < n; i++) {
        const t = i * STEP;
        bx[i] = bodyAt(t);
        const acc = (bodyAt(t + STEP) - 2 * bodyAt(t) + bodyAt(t - STEP)) / (STEP * STEP);
        v += (-K * d - C * v - acc) * STEP;
        d += v * STEP;
        off[i] = Math.max(-L * 0.8, Math.min(L * 0.8, d));
      }
      const p = { t: 0 };
      const draw = () => {
        const i = Math.min(n - 1, Math.round(p.t / STEP));
        const b = x0 + bx[i];
        const o = off[i];
        const tx = b + o;
        const ty = base - Math.sqrt(L * L - o * o);
        body.setAttribute('transform', `translate(${bx[i].toFixed(2)} 0)`);
        stalk.setAttribute('d', `M${b.toFixed(2)} ${base} Q ${b.toFixed(2)} ${(base - L * 0.55).toFixed(2)} ${tx.toFixed(2)} ${ty.toFixed(2)}`);
        tip.setAttribute('cx', tx.toFixed(2));
        tip.setAttribute('cy', ty.toFixed(2));
      };
      draw();
      tl.to(p, { t: total, duration: total, ease: 'none', onUpdate: draw });
      break;
    }
    case 'ease': {
      tl.to(q('[data-p="dot"]'), { x: 224, duration: 1.2, ease: 'power2.inOut', delay: 0.3 })
        .to(q('[data-p="dot"]'), { x: 0, duration: 1.2, ease: 'power2.inOut', delay: 0.4 })
        .to({}, { duration: 0.1 });
      break;
    }
    case 'arcs': {
      const ball = q('[data-p="ball"]')[0];
      const p = { t: 0 };
      const place = () => gsap.set(ball, { attr: { cx: 48 + 224 * p.t, cy: arcY(p.t) } });
      tl.to(p, { t: 1, duration: 1.1, ease: 'none', onUpdate: place, delay: 0.3 })
        .to(p, { t: 0, duration: 1.1, ease: 'none', onUpdate: place, delay: 0.4 });
      break;
    }
    case 'timing': {
      const drop = { y: GROUND - 16 - 40 };
      tl.to(q('[data-p="fast"]'), { y: drop.y, duration: 0.25, ease: 'power2.in', delay: 0.4 }, 0)
        .to(q('[data-p="slow"]'), { y: drop.y, duration: 0.75, ease: 'power2.in', delay: 0.4 }, 0)
        .to(q('[data-p="fast"],[data-p="slow"]'), { opacity: 0, duration: 0.2, delay: 0.6 })
        .set(q('[data-p="fast"],[data-p="slow"]'), { y: 0 })
        .to(q('[data-p="fast"],[data-p="slow"]'), { opacity: 1, duration: 0.2 });
      break;
    }
  }
  return tl;
}

export default function Principles() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        root.current?.querySelectorAll<HTMLElement>('[data-principle]').forEach((card) => {
          const tl = build(card.dataset.principle ?? '', card);
          ScrollTrigger.create({
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div className="principles" ref={root}>
      {CARDS.map((c) => (
        <article className="principle" key={c.id} data-principle={c.id} data-reveal>
          <svg viewBox="0 0 320 208" role="img" aria-label={c.title}>
            <Scene id={c.id} />
          </svg>
          <h3>{c.title}</h3>
          <p>{c.text}</p>
        </article>
      ))}
    </div>
  );
}
