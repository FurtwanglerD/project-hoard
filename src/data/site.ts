// Site-wide settings.

export const site = {
  name: 'Project Hoard',
  tagline: 'Useful tools. Curious projects. One place.',
  description:
    'A catalog of small web apps, game tools and experiments, each one linked from here and running on its own.',
  url: 'https://projecthoard.com',
  // The private side. A plain link: this site has no accounts of its own.
  signIn: 'https://home.projecthoard.com',

  // false adds a noindex tag to every page. Launched 2026-12-31.
  launched: true,
};

export const nav = [
  { label: 'Explore', href: '/' },
  { label: 'Collections', href: '/collections' },
  { label: 'About', href: '/about' },
];
