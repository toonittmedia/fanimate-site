'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const API = 'https://api.github.com/repos/toonittmedia/fanimate';
const GH = 'https://github.com/toonittmedia/fanimate';

type Person = { login: string; avatar: string; url: string };
type Change = { url: string; date: string };
type State = { status: 'loading' | 'ready' | 'error'; people: Person[]; latest: Change | null };

/** Empty seats shown after the faces: the place for the next person. */
const SEATS = 3;
const SHOWN = 24;

function get(path: string, signal: AbortSignal) {
  return fetch(API + path, { signal, headers: { Accept: 'application/vnd.github+json' } }).then((r) =>
    r.ok ? r.json() : Promise.reject(new Error(String(r.status))),
  );
}

/** Bots and AI coding agents are left out: the count is for people. */
const AGENTS = /^(claude|claude-code|copilot|copilot-swe-agent|github-actions|dependabot|renovate|devin-ai-integration|codex|openai-codex|cursoragent|cursor-agent|google-labs-jules|jules|sweep-ai|coderabbitai|sourcery-ai)$/i;
const isBot = (c: { type?: string; login?: string }) =>
  c.type === 'Bot' || /\[bot\]$/i.test(c.login ?? '') || AGENTS.test(c.login ?? '');

/**
 * How many people have shaped Fanimate, their faces, and the latest change that went in.
 * Read live from GitHub when the page loads, so it never goes stale.
 */
export default function Community() {
  const [state, setState] = useState<State>({ status: 'loading', people: [], latest: null });
  const countRef = useRef<HTMLSpanElement>(null);
  const facesRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const abort = new AbortController();
    const timer = window.setTimeout(() => abort.abort(), 8000);
    Promise.all([
      get('/contributors?per_page=100', abort.signal),
      get('/pulls?state=closed&sort=updated&direction=desc&per_page=20', abort.signal).catch(() => []),
    ])
      .then(([contributors, pulls]) => {
        const people: Person[] = (Array.isArray(contributors) ? contributors : [])
          .filter((c) => c && !isBot(c))
          .map((c) => ({ login: c.login, avatar: `${c.avatar_url}&s=96`, url: c.html_url }));
        const merged = (Array.isArray(pulls) ? pulls : [])
          .filter((p) => p && p.merged_at)
          .sort((a, b) => Date.parse(b.merged_at) - Date.parse(a.merged_at))[0];
        const latest = merged ? { url: String(merged.html_url), date: String(merged.merged_at) } : null;
        setState({ status: people.length ? 'ready' : 'error', people, latest });
      })
      .catch(() => setState({ status: 'error', people: [], latest: null }))
      .finally(() => window.clearTimeout(timer));
    return () => abort.abort();
  }, []);

  // When the numbers arrive: count up to the total, and let the faces drop in one after another.
  useEffect(() => {
    if (state.status !== 'ready') return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const n = state.people.length;
    const el = countRef.current;
    const faces = facesRef.current?.querySelectorAll('li');
    if (reduce || !el || !faces) return;
    const counter = { v: 0 };
    const tl = gsap.timeline({ paused: true });
    tl.to(counter, { v: n, duration: Math.min(1.6, 0.4 + n * 0.05), ease: 'power2.out', onUpdate: () => (el.textContent = String(Math.round(counter.v))) });
    tl.from(faces, { y: -28, opacity: 0, scaleY: 1.25, duration: 0.5, ease: 'back.out(2.2)', stagger: 0.05 }, 0.1);
    const st = ScrollTrigger.create({ trigger: facesRef.current, start: 'top 90%', once: true, onEnter: () => tl.play() });
    // Already scrolled past it: show the finished state rather than leave the faces hidden.
    if (window.scrollY > st.start) tl.progress(1);
    return () => {
      st.kill();
      tl.kill();
    };
  }, [state]);

  if (state.status !== 'ready') {
    return (
      <div className="people">
        <p className="people-line">Everyone who joins in shapes what Fanimate becomes.</p>
      </div>
    );
  }

  const n = state.people.length;
  const shown = state.people.slice(0, SHOWN);
  const more = n - shown.length;

  return (
    <div className="people">
      <p className="people-count">
        <span ref={countRef}>{n}</span>
      </p>
      <p className="people-line">
        {n === 1 ? 'person has' : 'people have'} shaped Fanimate so far. The next seat is yours.
      </p>
      <ul className="faces" ref={facesRef}>
        {shown.map((p) => (
          <li key={p.login}>
            <a href={p.url} title={p.login}>
              <img src={p.avatar} alt={p.login} width={48} height={48} loading="lazy" />
            </a>
          </li>
        ))}
        {more > 0 && (
          <li className="face-more">
            <a href={`${GH}/graphs/contributors`}>+{more}</a>
          </li>
        )}
        {Array.from({ length: SEATS }, (_, i) => (
          <li className="face-seat" key={`seat-${i}`} aria-hidden="true">
            <a href={`${GH}/blob/main/CONTRIBUTING.md`} tabIndex={-1}>
              +
            </a>
          </li>
        ))}
      </ul>
      {state.latest && (
        <p className="people-latest">
          <span className="mono">Latest change</span>{' '}
          <a href={state.latest.url}>
            went in on{' '}
            {new Date(state.latest.date).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })}
          </a>
        </p>
      )}
    </div>
  );
}
