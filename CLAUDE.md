# CLAUDE.md — gba.dreamspace.academy

A DreamSpace Academy website, served at https://gba.dreamspace.academy.

## Stack

React 19 + TypeScript + Vite, linted with oxlint. A static single-page app:
no backend. Hosted on GitHub Pages from this public repository
(`dreamspace-academy/gba.dreamspace.academy`), Cloudflare in front.

## Commands

```bash
npm install          # once
npm run dev          # http://localhost:5173
npm run lint         # oxlint
npm run build        # tsc, vite build, SSR build, then scripts/prerender.mjs -> dist/
npm run preview      # serve dist/ to check the production build
```

Run `npm run lint` and `npm run build` before every commit; CI runs the same.

## SEO

`npm run build` prerenders the page into `dist/index.html` (`src/entry-server.tsx` +
`scripts/prerender.mjs`), so crawlers and WhatsApp/Facebook previews see real
content. Keep the `<!--app-html-->` placeholder in `index.html`. Anything that
depends on the current time renders on the client only (`import.meta.env.SSR`).
Meta tags, Open Graph and JSON-LD live in `index.html`; `public/robots.txt` and
`public/sitemap.xml` (bump `lastmod` when content changes). Icons are the
DreamSpace Academy mark.

## Deploy

A push to `main` runs `.github/workflows/deploy.yml`: build, copy
`index.html` to `404.html` (SPA fallback for deep links on Pages), publish.
`public/CNAME` pins the custom domain in every build; never delete it.
DNS and Cloudflare notes are in the header of `deploy.yml`.

## Design

Palette (`docs/palette.png`): paper-cut art is greens only (Forest #0B362A,
Poster Green #064A06, Leaf #3D7A3A, Olive #94AC64, Mint #B7CB8A, Pale #D3E2B4);
Butter #F1E4B3 is the accent for "2027" and the Apply button only. Type is Poppins. Keep
every colour, font and spacing value as a CSS custom property in
`src/index.css` (`:root`), and reference the variables, never raw literals in
components, so a palette change is a one-file edit.

## Content conventions (DSA house style, from makerspace-by-dsa)

- No em dashes, en dashes or middle dots as separators in published text. Use
  a comma, a colon or a plain hyphen.
- Every image has meaningful `alt` text; decorative images use `alt=""`.
- Never commit personal data (names, contacts, ID documents) not meant to be public.

## Git workflow

`docs/git-workflow.md` is the rule. The parts that matter most:

- Never commit to `main` or `develop`; branch from `develop` (`feature/*`,
  `bugfix/*`, `chore/*`, `docs/*`). Hotfixes branch from `main`.
- Conventional Commits, `<type>(<scope>): <subject>`, scope = page or area.
- One `Closes #n` per issue, each on its own line, in the commit message or
  the pull request description. The title is not read.
- Merge with a merge commit (`gh pr merge <n> --merge`), never squash or rebase.
- Never force-push a shared branch. Never skip hooks. Do not tag unless asked.
- **Never push or open a pull request without explicit approval.**
