/**
 * Films shown on the home page.
 *
 * These are sample scenes drawn for the site while the first films are made in Fanimate.
 * Replace each entry with a real film: a still (or a short muted loop), its title, the maker's
 * name and its length. Keep the credit on every film; the people who make them come first.
 */
export type Film = {
  title: string;
  by: string;
  length: string;
  still: string;
  alt: string;
};

export const HERO: Film = {
  title: 'Rooftop',
  by: 'Sample scene',
  length: '0:24',
  still: '/art/scene-hero.svg',
  alt: 'A cartoon character waves from a rooftop at dusk, under a big orange sun.',
};

export const FILMS: Film[] = [
  {
    title: 'Market Day',
    by: 'Sample scene',
    length: '1:42',
    still: '/art/scene-market.svg',
    alt: 'Three cartoon characters walk past striped market stalls.',
  },
  {
    title: 'Leap',
    by: 'Sample scene',
    length: '0:38',
    still: '/art/scene-hills.svg',
    alt: 'A cartoon character leaps over green hills under a pale sky.',
  },
  {
    title: 'Rooftop',
    by: 'Sample scene',
    length: '0:24',
    still: '/art/scene-dusk.svg',
    alt: 'A cartoon character waves from a rooftop at dusk.',
  },
];
