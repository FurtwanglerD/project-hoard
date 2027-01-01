// The icon set. Every icon is drawn on a 120 x 80 grid with one stroke style
// (round caps and joins, no fill); the stylesheet sets the stroke width and
// colour. `accent` is an optional filled shape drawn under the lines.

export interface IconDef {
  /** The stroked lines. */
  d: string;
  /** One filled shape, drawn in the tile's accent colour. */
  accent?: string;
  /** What the picture shows, for screen readers. */
  label: string;
}

export const icons = {
  d20: {
    d: 'M60 10L86 25V55L60 70L34 55V25ZM60 22L78 52H42ZM60 10V22M86 55L78 52M34 55L42 52M86 25L60 22M86 25L78 52M34 25L60 22M34 25L42 52M60 70L78 52M60 70L42 52',
    label: 'A twenty-sided die',
  },
  reticle: {
    d: 'M38 40a22 22 0 1 0 44 0a22 22 0 1 0-44 0M60 12V30M60 50V68M32 40H50M70 40H88M56 40a4 4 0 1 0 8 0a4 4 0 1 0-8 0',
    label: 'A targeting reticle',
  },
  bowl: {
    d: 'M30 42H90C90 58 78 68 60 68S30 58 30 42ZM50 68H70M48 32C44 26 52 22 48 14M60 32C56 26 64 22 60 14M72 32C68 26 76 22 72 14',
    label: 'A steaming bowl',
  },
  books: {
    d: 'M32 20H44V66H32ZM44 26H54V66H44ZM54 16H68V66H54ZM78 66L88 24L98 27L89 66M24 66H100',
    label: 'Books on a shelf',
  },
  pulse: {
    d: 'M16 44H40L48 24L58 60L66 34L72 44H104',
    label: 'A pulse line',
  },
  plots: {
    d: 'M24 20H96V64H24ZM48 20V64M72 20V64M24 42H96',
    accent: 'M48 42H72V64H48Z',
    label: 'A grid of plots with one picked out',
  },
  tiles: {
    d: 'M26 18H54V62H26ZM66 18H94V62H66ZM40 40m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0M80 28V52M74 34H86M74 46H86',
    label: 'Two game tiles',
  },
} as const satisfies Record<string, IconDef>;

export type IconKey = keyof typeof icons;

/** Which colour token a project's tile uses. */
export const tiles = ['copper', 'teal', 'sand', 'mist', 'blush', 'wheat', 'slate'] as const;
export type Tile = (typeof tiles)[number];
