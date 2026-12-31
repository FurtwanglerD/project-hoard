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
//   3. `status: 'soon'` cards are not links. Leave `url` off until it is live.

export type Category = 'Games' | 'Home & Life' | 'Classroom' | 'Utilities';

export type CollectionId = 'games' | 'everyday' | 'after-the-bell' | 'workshop';

export interface Project {
  no: number;
  slug: string;
  title: string;
  /** Two letters shown in the card's tile. */
  mark: string;
  description: string;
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
    mark: 'GM',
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
    mark: 'Mc',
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
    mark: 'Hu',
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
    mark: 'Sm',
    description:
      'Keep track of what you read and own, get recommendations that explain themselves, and buy from local shops.',
    category: 'Home & Life',
    collection: 'everyday',
    status: 'soon',
    access: 'account',
  },
  {
    no: 5,
    slug: 'redline',
    title: 'Redline',
    mark: 'Rl',
    description:
      'A workout planner with a body map that lights up to show what each session works hard, lightly or not at all.',
    category: 'Home & Life',
    collection: 'everyday',
    status: 'soon',
    access: 'open',
  },
  {
    no: 6,
    slug: 'plotfinder',
    title: 'Plotfinder',
    mark: 'Pf',
    description: 'A search tool for finding and comparing plots of land.',
    category: 'Utilities',
    collection: 'workshop',
    status: 'soon',
    access: 'account',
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

export function catalogNumber(no: number): string {
  return String(no).padStart(3, '0');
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
