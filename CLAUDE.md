# Project Hoard: notes for coding agents

Public catalog for projecthoard.com. Static Astro site, deployed by Vercel from `main`.

## Hard rules

- `src/data/projects.ts` is shipped to every visitor. Never add a private, family,
  invite-only or unfinished project to it, and never add a "hidden" flag. If the owner
  has not said a project may be public, it does not go in.
- Catalog numbers (`no`) are permanent. New entries take the next number.
- No cookies, analytics, trackers, third-party scripts or remote fonts. The About page
  promises this. Fonts are self-hosted through `@fontsource`.
- The Content-Security-Policy in `vercel.json` allows only same-origin scripts and
  styles. That means: no inline `<script>` bodies, no `<style>` tags in built output,
  and no `style="..."` attributes. Put behaviour in `src/scripts/` and styling in
  `src/styles/global.css`. After a change, check with:
  `npm run build && grep -R "style=\"" dist/*.html dist/*/index.html`
- Do not attach a domain, change `launched`, or deploy anything but a preview without
  the owner's say-so.
- The owner's name and employer stay off the site.

## Design

Direction B3, "Framed tiles, slate and copper". A slate top section, six framed tiles standing
on a ledge that overlaps it, cards with a 2px slate border, one copper accent, sand for the
sign-in button.

- Tokens live at the top of `src/styles/global.css`: a fixed palette, then role tokens that
  change with the theme. The light theme is the approved one. The dark values are a draft
  that nothing switches on (no toggle, system setting ignored); show the owner a preview
  before dark goes to production.
- Young Serif (400) for headings, Karla (400, 500, 700) for body, self-hosted through
  `@fontsource`. No monospace. Nothing smaller than 14px.
- Icons are drawn SVG paths with one stroke style, kept in `src/data/icons.ts`. No emoji or
  Unicode symbols as icons. Each registry entry names its `icon` and its `tile` colour.
- The meta line ("Games · No. 1") goes under the description. No small label above a heading;
  counts go under the text or in the footer. No card inside a card.
- No hard offset shadows, gradient text, glass effects or glow.
- One animation only: a frame lifts 10px on hover, off under `prefers-reduced-motion`.
- Controls name their action ("Open", "Sign in"). Every link and button has a hover and a
  visible focus state; selection, caret and placeholder colours come from the palette.
- No fantasy, dragon or treasure imagery.
- The private home (`project-hoard-home`) copies this stylesheet. If tokens or shared blocks
  change here, copy them there.

## Checks before pushing

- `npm run build` passes.
- Looks right at 390px and 1280px, with no sideways scrolling.
- Text contrast stays at 4.5:1 or better against its background.
