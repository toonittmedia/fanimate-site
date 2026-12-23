/**
 * Pictures shown on the home page.
 *
 * For now these are panels from Pepper&Carrot, the free webcomic by David Revoy, released under
 * Creative Commons Attribution 4.0 (https://creativecommons.org/licenses/by/4.0/). They stand in
 * until the first films made in Fanimate are ready. The licence asks for credit, so keep the
 * credit on every picture while it is shown, and keep ART_CREDIT in the footer.
 *
 * To use a real film, replace an entry: its still (or a short muted loop), its title, and who made it.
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

const PC = (ep: number, name: string) => `Pepper&Carrot ep. ${ep}, “${name}” · David Revoy`;

export const ART_CREDIT = {
  text: 'Pictures on this page are placeholders from Pepper&Carrot by David Revoy, shared under CC BY 4.0.',
  source: 'https://www.peppercarrot.com',
  licence: 'https://creativecommons.org/licenses/by/4.0/',
};

export const HERO: Still = {
  src: '/films/hero.webp',
  title: 'Night flight',
  by: PC(11, 'Witches of Chaosah'),
  alt: 'A young witch and her cat fly on a broom past two full moons, a bat at their heels.',
  w: 1920,
  h: 1109,
};

/** The three big films at the top of the films section. */
export const FEATURED: Still[] = [
  {
    src: '/films/voting-night.webp',
    title: 'Lantern night',
    by: PC(22, 'The Voting System'),
    alt: 'A crowd gathers in an arena under giant glowing paper balloons.',
    w: 1280,
    h: 641,
  },
  {
    src: '/films/potion-contest.webp',
    title: 'The big bird',
    by: PC(6, 'The Potion Contest'),
    alt: 'A giant yellow bird swoops over the rooftops of a town.',
    w: 1280,
    h: 587,
  },
  {
    src: '/films/witches-moon.webp',
    title: 'Under the moon',
    by: PC(11, 'Witches of Chaosah'),
    alt: 'Three witches meet a young witch and her cat under a huge moon.',
    w: 1280,
    h: 625,
  },
];

/** The strip of films that slides past as the page scrolls. Two rows. */
export const STRIP: Still[][] = [
  [
    { src: '/films/crystal-ball.webp', title: 'Crystal ball', by: PC(15, 'Crystal Ball'), alt: 'A girl and her cat stare into a glowing crystal ball.', w: 1280, h: 607 },
    { src: '/films/cottage-snow.webp', title: 'Winter house', by: PC(14, "The Dragon's Tooth"), alt: 'A crooked cottage stands in deep snow.', w: 1280, h: 560 },
    { src: '/films/the-picnic.webp', title: 'The picnic', by: PC(20, 'The Picnic'), alt: 'A girl offers a sandwich to a startled rhino-like beast.', w: 1280, h: 730 },
    { src: '/films/night-flight.webp', title: 'Cliffside', by: PC(15, 'Crystal Ball'), alt: 'A witch on a broom flies past a cave in a blue night.', w: 1280, h: 680 },
    { src: '/films/take-a-chance.webp', title: 'Fire on the roofs', by: PC(23, 'Take a Chance'), alt: 'A fiery creature rises over rooftops behind a girl and her cat.', w: 1280, h: 722 },
    { src: '/films/dragons-tooth.webp', title: 'Lessons', by: PC(14, "The Dragon's Tooth"), alt: 'An old witch reads aloud while a bored girl and her sleeping cat listen.', w: 1280, h: 490 },
  ],
  [
    { src: '/films/spider-cave.webp', title: 'The cave', by: PC(15, 'Crystal Ball'), alt: 'A girl with a rope faces a giant spider in a glowing cave.', w: 1280, h: 625 },
    { src: '/films/flying-tree.webp', title: 'Sky bed', by: PC(6, 'The Potion Contest'), alt: 'A bed hangs from a broom above a giant tree at sunset.', w: 1280, h: 552 },
    { src: '/films/narwhal.webp', title: 'Odd friends', by: PC(20, 'The Picnic'), alt: 'A girl stands beside a narwhal on dry land under a blue sky.', w: 1280, h: 615 },
    { src: '/films/voting-night.webp', title: 'Lantern night', by: PC(22, 'The Voting System'), alt: 'Glowing paper balloons over a crowded arena.', w: 1280, h: 641 },
    { src: '/films/potion-contest.webp', title: 'The big bird', by: PC(6, 'The Potion Contest'), alt: 'A giant yellow bird over a town.', w: 1280, h: 587 },
    { src: '/films/witches-moon.webp', title: 'Under the moon', by: PC(11, 'Witches of Chaosah'), alt: 'Witches under a huge moon.', w: 1280, h: 625 },
  ],
];

export const ART = {
  rig: { src: '/films/rig.webp', alt: 'A cartoon cat strikes a pose next to a girl and a donkey.', by: PC(20, 'The Picnic'), w: 1280, h: 574 },
  draw: { src: '/films/draw.webp', alt: 'A girl sweeps past three sketched posters on a wall.', by: PC(23, 'Take a Chance'), w: 1280, h: 753 },
  talk: { src: '/films/talk.webp', alt: 'A man sings into a microphone with his arm around a shy girl.', by: PC(22, 'The Voting System'), w: 1280, h: 662 },
  bring: { src: '/films/bring.webp', alt: 'Two old witches read by a fire with a cauldron between them.', by: PC(14, "The Dragon's Tooth"), w: 1280, h: 582 },
  export: { src: '/films/export.webp', alt: 'A witch and her cat race on a broom through a snowy sky.', by: PC(14, "The Dragon's Tooth"), w: 900, h: 506 },
  titles: { src: '/films/titles.webp', alt: 'A presenter holds a microphone under glowing balloons.', by: PC(22, 'The Voting System'), w: 900, h: 379 },
  saves: { src: '/films/saves.webp', alt: 'A girl sleeps in a big bed while someone looks in.', by: PC(11, 'Witches of Chaosah'), w: 900, h: 412 },
  offline: { src: '/films/offline.webp', alt: 'A girl runs along a hilltop at sunset while a donkey grazes below.', by: PC(20, 'The Picnic'), w: 900, h: 426 },
  celebrate: { src: '/films/celebrate.webp', alt: 'A girl holds up a trophy as confetti falls around her.', by: PC(6, 'The Potion Contest'), w: 1600, h: 982 },
} satisfies Record<string, Omit<Still, 'title'>>;
