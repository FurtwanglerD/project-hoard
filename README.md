# Project Hoard

The public catalog at projecthoard.com: a static site of cards that link out to
projects living at their own addresses. Built with [Astro](https://astro.build); no
database, no sign-in, no cookies, no trackers.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

Vercel builds and deploys every push to `main`.

## Add or change a project

Everything on the site comes from one file: `src/data/projects.ts`.

1. Add an entry with the next unused `no`. Numbers are never reused or renumbered.
2. Use `status: 'soon'` (no `url`) until the project is ready for strangers, then
   switch to `status: 'live'` and add the `url`.
3. Set `access: 'account'` if visitors must sign up at the project to use it.
4. Put it in a `collection`. Add a new collection in the same file if none fits.
5. Give it an `icon` (a key in `src/data/icons.ts`; draw a new one there if none fits) and
   a `tile` colour. Coming-soon entries can have a `short` line for their workbench pill.

**Only public projects go in that file.** It is shipped to every visitor. Private,
family, invite-only and unfinished projects are never listed here, not even hidden
behind a flag. They belong to the private home, a separate site at home.projecthoard.com.
The catalog's Sign in links go there; the catalog itself has no accounts.

## Launch checklist

- [x] Approve the preview.
- [x] Attach `projecthoard.com` to the Vercel project, with `www` redirecting to it.
- [x] Set `launched: true` in `src/data/site.ts` so search engines may index it.

## What is where

| Path | What |
| --- | --- |
| `src/data/projects.ts` | The registry: projects, collections, helpers |
| `src/data/site.ts` | Name, tagline, nav, the `launched` switch |
| `src/pages/` | Explore (`index`), Collections, About, 404 |
| `src/data/icons.ts` | The drawn icons and the tile colours |
| `src/components/` | Entry card, workbench pill, ledge, private band, header, footer |
| `src/styles/global.css` | Design tokens (slate, copper, sand) and all styles |
| `src/scripts/` | Search and filter, theme toggle |
| `vercel.json` | Security headers, including a strict Content-Security-Policy |

## Roadmap

1. **Now**: public catalog and private home in the B3 design, the owner's apps pre-loaded on
   the private home, and its two shelves.
2. **Moving apps under projecthoard.com**: one app at a time, non-gaming apps first. Each move
   means adding the new subdomain in Vercel, updating that app's sign-in redirect addresses,
   redirecting the old address, then updating the catalog entry and the home link. Every move
   needs the owner's go-ahead.
3. **Gaming last**: thegmvault.com and the gaming tools stay where they are until everything
   else has moved.
4. **Invited people**: named people who can see chosen links on the private home, with
   per-link permissions.
5. **Products**: any app that takes customers keeps its own accounts, data and payments inside
   that app.
