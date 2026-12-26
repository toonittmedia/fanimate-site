/**
 * Release history for the What's new page, in plain words.
 * Source: docs/releases/*.md in toonittmedia/fanimate. Dates are the release tags'.
 * Add the newest release at the top.
 */
export type Note = { v: string; date: string; line: string };

export const LATEST = {
  v: '0.7.2',
  date: 'December 26, 2026',
  line: 'Fixes for video, movements, importing and packaging.',
  highlights: [
    {
      title: 'Video behaves itself.',
      text: 'The canvas keeps up when you step through frames, and a clip is still there if you save before it is ready.',
    },
    {
      title: 'Steadier movements.',
      text: 'Feet no longer slide or sink where one movement runs into the next, and a walk settles with a small dip as it stops.',
    },
    {
      title: 'Imports keep more.',
      text: 'Moho bone movement and video looping now come across, and so do videos inside Animate symbols and groups.',
    },
  ],
};

export const HISTORY: Note[] = [
  { v: '0.7.1', date: 'Dec 26, 2026', line: 'Video layers, ready-made movements, bones that move and stretch, and a way to send your project to another animator.' },
  { v: '0.7.0', date: 'Dec 24, 2026', line: 'The Assistant runs the AI agent you already have, and shapes can be filled with gradients.' },
  { v: '0.6.1', date: 'Dec 16, 2026', line: 'Pick a colour from the canvas, pictures included.' },
  { v: '0.6.0', date: 'Nov 10, 2026', line: 'Keys stop appearing while you scrub, switch layers get easier, and brush styles can be shared as files.' },
  { v: '0.5.1', date: 'Nov 9, 2026', line: 'Run plugins inside the app, paint on raster layers, see every colour in a project, and turn the canvas.' },
  { v: '0.5.0', date: 'Nov 9, 2026', line: 'The Assistant arrives, with plugins, three drawing and rigging helpers, and new ways to export.' },
  { v: '0.4.1', date: 'Oct 31, 2026', line: 'Use the fonts on your computer, tell every kind of key apart, and restyle all captions at once.' },
  { v: '0.4.0', date: 'Oct 31, 2026', line: 'Animated text, captions, and a way for scripts and plugins to drive Fanimate.' },
  { v: '0.3.2', date: 'Oct 30, 2026', line: 'Eight templates, four of them full scenes with dialogue and lip sync.' },
  { v: '0.3.1', date: 'Oct 29, 2026', line: 'Safer deleting, Draw tools that are always there, and easier bone parenting.' },
  { v: '0.3.0', date: 'Oct 22, 2026', line: 'A timeline you can copy, paste, scale and loop, camera tools, and saved styles.' },
  { v: '0.2.3', date: 'Oct 20, 2026', line: 'A camera, colour animation and per-property keys, plus a lot of fixes you asked for.' },
  { v: '0.2.2', date: 'Oct 19, 2026', line: 'Projects in tabs, nine new tools, and rulers, guides, a grid and snapping.' },
  { v: '0.2.1', date: 'Oct 15, 2026', line: 'Damaged projects and unusual brush strokes open safely.' },
  { v: '0.2.0', date: 'Oct 15, 2026', line: 'Eleven export formats, and MP4 made by your computer’s own video encoder.' },
  { v: '0.1.0', date: 'Oct 14, 2026', line: 'The first public release: free 2D character animation with bones, on every desktop and in the browser.' },
];
