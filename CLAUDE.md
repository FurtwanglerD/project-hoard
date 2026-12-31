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

Card-catalog direction: warm paper, charcoal ink, one amber accent, typed catalog
numbers, stamped status labels. Tokens live at the top of `src/styles/global.css` and
have light and dark values. Fraunces for headings, Atkinson Hyperlegible for body,
IBM Plex Mono for labels. Keep the intro short so cards are visible without scrolling
on a phone. No fantasy, dragon or treasure imagery.

## Checks before pushing

- `npm run build` passes.
- Looks right at 390px and 1280px, in light and dark.
- Text contrast stays at 4.5:1 or better against its background.
