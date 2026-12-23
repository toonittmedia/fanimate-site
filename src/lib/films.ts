/**
 * Pictures shown on the site.
 *
 * For now these are scenes from Undergraduate, Toonitt Media's animated series (coming February 2027),
 * made for the site from the show's own character sheets. Swap any entry for a real film still when one is ready.
 */
export type Still = {
  /** Path under /public. */
  src: string;
  /** Short title shown under the picture. */
  title: string;
  /** Who made it and where it comes from. */
  by: string;
  alt: string;
  /** Width and height of the file, so the page keeps its shape while pictures load. */
  w: number;
  h: number;
};

const UG = 'Undergraduate, by Toonitt Media';

export const ART_CREDIT = {
  text: 'Pictures on this page are scenes from Undergraduate, an animated series by Toonitt Media, coming February 2027.',
};

export const HERO: Still = {
  src: '/films/hero.webp',
  title: 'First day',
  by: 'Undergraduate, by Toonitt Media · Coming February 2027',
  alt: 'Three cartoon friends, Ade, Dayo and Ola, walk through the gate of Lagos State University on a warm morning.',
  w: 1920,
  h: 1080,
};

const S = {
  gate: { src: '/films/gate-small.webp', title: 'First day', alt: 'Ade, Dayo and Ola walk through the gate of Lagos State University.' },
  lecture: { src: '/films/lecture.webp', title: 'Surprise test', alt: 'Mr. Layi announces a surprise test while Ade panics and Okon writes calmly.' },
  hostel: { src: '/films/hostel.webp', title: 'Call from home', alt: 'In a messy hostel room, Ade smiles too hard on a video call with his mother.' },
  studio: { src: '/films/studio.webp', title: 'Hold that pose', alt: 'Zara sketches Ade at an easel while he tries to look cool.' },
  library: { src: '/films/library.webp', title: 'Group work', alt: 'Okon works on a laptop in the library while Ade and Dayo laugh beside him.' },
  corridor: { src: '/films/corridor.webp', title: 'Class rep', alt: 'Ifeoma chases Ade and Dayo down a corridor, holding up her clipboard.' },
  dean: { src: '/films/dean.webp', title: "Dean's office", alt: 'Dean Folake gives Ade a long look over her desk while he smiles nervously.' },
  okafor: { src: '/films/okafor.webp', title: 'Big ideas', alt: 'Prof. Okafor lectures with passion while Ade nods off and Ola takes notes.' },
  danfo: { src: '/films/danfo.webp', title: 'Running late', alt: 'Ade is squeezed between Dayo and Ola on a packed danfo bus, worried about the time.' },
  results: { src: '/films/results.webp', title: 'Results day', alt: 'Ade jumps for joy with his phone while Dayo cheers and Ola claps.' },
};

const still = (k: keyof typeof S): Still => ({ ...S[k], by: UG, w: 1344, h: 756 });

/** The three big films at the top of the films section. */
export const FEATURED: Still[] = [still('lecture'), still('library'), still('results')];

/** The strip of films that slides past as the page scrolls. Two rows. */
export const STRIP: Still[][] = [
  [still('gate'), still('danfo'), still('hostel'), still('corridor'), still('studio'), still('dean'), still('library')],
  [still('dean'), still('results'), still('okafor'), still('corridor'), still('lecture'), still('studio')],
];

const art = (k: keyof typeof S) => ({ src: S[k].src, alt: S[k].alt, by: UG, w: 1344, h: 756 });

export const ART = {
  rig: art('lecture'),
  draw: art('studio'),
  talk: art('hostel'),
  bring: art('library'),
  celebrate: art('results'),
} satisfies Record<string, Omit<Still, 'title'>>;
