// THE PUBLIC REGISTRY
//
// Everything in this file is shipped to every visitor. It is the whole catalog.
//
// Rules:
//   1. Only add a project here once it is approved to be shown to strangers.
//      Private, family, invite-only and unfinished projects do NOT go in this
//      file, not even with a flag that hides them. A hidden entry is still
//      readable in the page source. Private entries belong to the signed-in
//      launchpad, which is a separate deployment.
//   2. `no` is the catalog number printed on the card. Never reuse or renumber
//      one, so a card keeps its number for life. New entries take the next number.
//   3. `status: 'soon'` entries are not links. Leave `url` off until it is live.
//   4. `icon` is a key into src/data/icons.ts; `tile` is the colour its tile uses.

import type { IconKey, Tile } from './icons';

export type Category = 'Games' | 'Home & Life' | 'Classroom' | 'Utilities';

export type CollectionId = 'games' | 'everyday' | 'after-the-bell' | 'workshop';

export interface Project {
  no: number;
  slug: string;
  title: string;
  /** The drawn icon in its tile: a key into src/data/icons.ts. */
  icon: IconKey;
  /** Which colour token the tile uses. */
  tile: Tile;
  description: string;
  /** One short line for the workbench pill. Falls back to the description. */
  short?: string;
  category: Category;
  collection: CollectionId;
  status: 'live' | 'soon';
  /** Where the card goes. Live projects only. */
  url?: string;
  /** 'account' shows a lock and tells visitors they need to sign up there. */
  access: 'open' | 'account';
  /** Short extra line, such as a disclaimer. */
  note?: string;
  /** ISO month of the last meaningful update, e.g. '2026-12'. Live projects only. */
  updated?: string;
}

export const projects: Project[] = [
  {
    no: 1,
    slug: 'the-gm-vault',
    title: 'The GM Vault',
    icon: 'd20',
    tile: 'copper',
    description:
      'Guides, resources and tools for tabletop game masters, with GM University growing alongside.',
    category: 'Games',
    collection: 'games',
    status: 'live',
    url: 'https://www.thegmvault.com',
    access: 'open',
    updated: '2026-12',
  },
  {
    no: 2,
    slug: 'mercs-character-creator',
    title: 'MERCS Character Creator',
    icon: 'reticle',
    tile: 'teal',
    description:
      'Build a MERCS character in eight steps: roll stats, pick a background and role, spend skills and perks, and kit out.',
    category: 'Games',
    collection: 'games',
    status: 'live',
    url: 'https://mercs-char-creator.thegmvault.com',
    access: 'open',
    updated: '2026-11',
  },
  {
    no: 3,
    slug: 'huhothub',
    title: 'HuHotHub',
    icon: 'bowl',
    tile: 'sand',
    description:
      'Save the sauce combinations you build at the Mongolian grill, rate them, and find the good ones again next visit.',
    category: 'Home & Life',
    collection: 'everyday',
    status: 'live',
    url: 'https://huhothub.thegmvault.com',
    access: 'account',
    note: 'Unofficial fan project. Not affiliated with the restaurant.',
    updated: '2026-12',
  },
  {
    no: 4,
    slug: 'shelfmates',
    title: 'Shelfmates',
    icon: 'books',
    tile: 'mist',
    description:
      'Keep track of what you read and own, get recommendations that explain themselves, and buy from local shops.',
    short: 'Track your books and buy local.',
    category: 'Home & Life',
    collection: 'everyday',
    status: 'soon',
    access: 'account',
  },
  {
    no: 5,
    slug: 'redline',
    title: 'Redline',
    icon: 'pulse',
    tile: 'blush',
    description:
      'A workout planner with a body map that lights up to show what each session works hard, lightly or not at all.',
    short: 'Workouts with a body map.',
    category: 'Home & Life',
    collection: 'everyday',
    status: 'soon',
    access: 'open',
  },
  {
    no: 6,
    slug: 'plotfinder',
    title: 'Plotfinder',
    icon: 'plots',
    tile: 'wheat',
    description: 'A search tool for finding and comparing plots of land.',
    short: 'Find and compare plots of land.',
    category: 'Utilities',
    collection: 'workshop',
    status: 'soon',
    access: 'account',
  },
  {
    no: 7,
    slug: 'learn-mahjong',
    title: 'Learn mahjong',
    icon: 'tiles',
    tile: 'slate',
    description:
      'Learn Hong Kong style mahjong from your first tile to a full game: twelve short lessons, five quick drills and a practice table with a coach that suggests discards.',
    short: 'Lessons, drills and a practice table.',
    category: 'Games',
    collection: 'games',
    status: 'live',
    url: 'https://mahjong.projecthoard.com',
    access: 'open',
    updated: '2026-12',
  },
];

export interface Collection {
  id: CollectionId;
  title: string;
  blurb: string;
  /** Shown when the collection has no entries yet. */
  empty?: string;
}

export const collections: Collection[] = [
  {
    id: 'games',
    title: 'Games',
    blurb: 'Tools for people who run and play tabletop games. The GM Vault is the home for all of it.',
  },
  {
    id: 'everyday',
    title: 'Everyday',
    blurb: 'Small apps for ordinary life: books, workouts, dinner.',
  },
  {
    id: 'after-the-bell',
    title: 'After the Bell',
    blurb: 'Classroom games and teaching tools, made after the school day ends.',
    empty: 'The first classroom games are being checked and tidied before they go up.',
  },
  {
    id: 'workshop',
    title: 'Workshop',
    blurb: 'Utilities and experiments that do one job.',
  },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Live projects first, then coming soon. Catalog number breaks ties. */
export const sortedProjects = [...projects].sort((a, b) => {
  if (a.status !== b.status) return a.status === 'live' ? -1 : 1;
  return a.no - b.no;
});

export const categories: Category[] = [...new Set(sortedProjects.map((p) => p.category))];

export const counts = {
  total: projects.length,
  live: projects.filter((p) => p.status === 'live').length,
};

export const liveProjects = sortedProjects.filter((p) => p.status === 'live' && p.url);
export const soonProjects = sortedProjects.filter((p) => !(p.status === 'live' && p.url));

/** "No. 1". The number is permanent, so it is never padded or re-sorted. */
export function catalogNumber(no: number): string {
  return `No. ${no}`;
}

/** The line under a description: "Games · No. 1 · Free account". */
export function metaLine(p: Project): string {
  const parts = [p.category, catalogNumber(p.no)];
  if (p.access === 'account') parts.push(p.status === 'live' ? 'Free account' : 'Will need a free account');
  return parts.join(' · ');
}

/** Everything the search box looks through for one entry. */
export function searchText(p: Project): string {
  return [p.title, p.description, p.short ?? '', p.category, p.note ?? '', p.status === 'live' ? 'live on display' : 'coming soon workbench']
    .join(' ')
    .toLowerCase();
}

const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];

/** Small counts as words ("six"), larger ones as figures. */
export function countWord(n: number): string {
  return WORDS[n] ?? String(n);
}

export function host(url: string): string {
  return new URL(url).host.replace(/^www\./, '');
}

export function updatedLabel(iso: string): string {
  const [y, m] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
