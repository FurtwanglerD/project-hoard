# Project Hoard

The public catalog at projecthoard.com: one static page of cards that link out to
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

**Only public projects go in that file.** It is shipped to every visitor. Private,
family, invite-only and unfinished projects are never listed here, not even hidden
behind a flag. They belong to the signed-in launchpad (planned, separate deployment
at home.projecthoard.com).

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
| `src/components/ProjectCard.astro` | One catalog card |
| `src/styles/global.css` | Design tokens (paper, ink, amber) and all styles |
| `src/scripts/` | Search and filter, theme toggle |
| `vercel.json` | Security headers, including a strict Content-Security-Policy |

## Roadmap

1. **Public catalog** (this repo).
2. Owner sign-in and a private launchpad on its own host name.
3. Invited accounts with per-app permissions.
4. Customer accounts and payments inside individual products, when one needs them.
