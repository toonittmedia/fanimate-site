'use client';

import { useEffect, useState } from 'react';
import { detectPlatform } from '@/lib/releases';
import { useRelease } from './useRelease';

const NEW_ISSUE = 'https://github.com/toonittmedia/fanimate/issues/new';
const KINDS = [
  { id: 'problem', label: 'Something went wrong', hint: 'A crash, a wrong result, something that stopped working.' },
  { id: 'idea', label: 'An idea', hint: 'Something Fanimate could do, or do better.' },
  { id: 'question', label: 'A question', hint: 'Something in Fanimate or the guides is unclear.' },
] as const;
type Kind = (typeof KINDS)[number]['id'];

const SYSTEMS = ['Windows', 'macOS', 'Linux', 'In the browser'];
const AREAS = [
  'Rigging and bones',
  'Drawing and frame-by-frame',
  'Timeline and animation',
  'Import and export',
  'Interface',
  'Performance',
  'File format',
  'Other',
];

// GitHub reads a link of a few thousand characters at most, so long answers are trimmed.
const cap = (s: string, n = 2500) => (s.length > n ? `${s.slice(0, n)}…` : s);

export default function ReportForm() {
  const { status, release } = useRelease();
  const [kind, setKind] = useState<Kind>('problem');
  const [title, setTitle] = useState('');
  const [what, setWhat] = useState('');
  const [steps, setSteps] = useState('');
  const [system, setSystem] = useState('');
  const [area, setArea] = useState('Other');
  const [lost, setLost] = useState(false);
  const [about, setAbout] = useState('');

  useEffect(() => {
    const p = detectPlatform();
    setSystem(p === 'windows' ? 'Windows' : p === 'macos' ? 'macOS' : p === 'linux' ? 'Linux' : '');
    const guide = new URLSearchParams(window.location.search).get('about');
    if (guide && /^[a-z0-9-]{1,60}$/.test(guide)) {
      setAbout(guide);
      setKind('question');
    }
  }, []);

  const version = status === 'ready' && release ? release.tag_name : 'the latest release';

  function link() {
    const q = new URLSearchParams();
    const env = `${system || 'Not said'}, Fanimate ${version}`;
    if (kind === 'problem') {
      q.set('template', 'bug_report.yml');
      q.set('title', cap(title, 120));
      q.set('what', cap(what));
      q.set('steps', cap(steps || 'Not given'));
      q.set('environment', env);
    } else if (kind === 'idea') {
      q.set('template', 'feature_request.yml');
      q.set('title', cap(title, 120));
      q.set('problem', cap(what));
      q.set('area', area);
    } else {
      q.set('title', cap(`Question: ${title}`, 120));
      const guide = about ? `\n\nAbout the guide: https://fanimate.org/docs/${about}` : '';
      q.set('body', cap(`${what}${guide}\n\n${env}\n\nSent from fanimate.org`, 3000));
    }
    return `${NEW_ISSUE}?${q.toString()}`;
  }

  const ready = title.trim().length > 2 && what.trim().length > 4;

  return (
    <form
      className="report"
      onSubmit={(e) => {
        e.preventDefault();
        if (ready) window.open(link(), '_blank', 'noopener');
      }}
    >
      <fieldset className="report-kinds">
        <legend>What would you like to tell us?</legend>
        {KINDS.map((k) => (
          <label key={k.id} className={kind === k.id ? 'kind on' : 'kind'}>
            <input type="radio" name="kind" value={k.id} checked={kind === k.id} onChange={() => setKind(k.id)} />
            <span className="kind-label">{k.label}</span>
            <span className="kind-hint">{k.hint}</span>
          </label>
        ))}
      </fieldset>

      <label className="field">
        <span>In a few words</span>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={120}
          placeholder={
            kind === 'problem'
              ? 'The timeline freezes when I drag keys'
              : kind === 'idea'
                ? 'Let me copy a pose from one character to another'
                : 'How do I make a mouth for lip sync?'
          }
          required
        />
      </label>

      <label className="field">
        <span>
          {kind === 'problem'
            ? 'What happened, and what did you expect?'
            : kind === 'idea'
              ? 'What are you trying to do, and what gets in the way?'
              : 'Your question'}
        </span>
        <textarea value={what} onChange={(e) => setWhat(e.target.value)} rows={5} required />
      </label>

      {kind === 'problem' ? (
        <label className="field">
          <span>How can we make it happen? (optional)</span>
          <textarea
            value={steps}
            onChange={(e) => setSteps(e.target.value)}
            rows={4}
            placeholder={'1. Open a project with a bone layer\n2. Drag a key past frame 100\n3. …'}
          />
        </label>
      ) : null}

      {kind === 'idea' ? (
        <label className="field">
          <span>Which part of Fanimate?</span>
          <select value={area} onChange={(e) => setArea(e.target.value)}>
            {AREAS.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </label>
      ) : (
        <label className="field">
          <span>Your computer</span>
          <select value={system} onChange={(e) => setSystem(e.target.value)}>
            <option value="">Choose one</option>
            {SYSTEMS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      )}

      {kind === 'problem' ? (
        <label className="check">
          <input type="checkbox" checked={lost} onChange={(e) => setLost(e.target.checked)} />
          <span>I lost work because of this. We look at these first.</span>
        </label>
      ) : null}

      <div className="report-send">
        <button className="button primary" type="submit" disabled={!ready}>
          Continue on GitHub
        </button>
        <p className="fine">
          GitHub opens with your words filled in. Sign in there and press <b>Create</b> to post it. Reports are
          public, so leave out anything private.
        </p>
      </div>
      {lost ? (
        <p className="fine report-lost">
          On GitHub, also tick <b>This bug lost or damaged work</b> before you post.
        </p>
      ) : null}
    </form>
  );
}
