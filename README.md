# yunpengcui.com

Personal website — source and build. Deploys from `main`.

See [PLAN.md](PLAN.md) for the build plan, cost breakdown, and remaining steps.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- Node **24 LTS** — pinned in `package.json#engines` (what Vercel reads) and
  `.node-version`, matching Vercel's supported versions (24.x / 22.x / 20.x — *not* 26)

## Setup

```bash
brew install node@24 && brew link --overwrite --force node@24   # one time
npm install
```

Node 24 is installed system-wide rather than through a version manager. Turbopack
spawns worker processes that need `node` on `PATH`, which a shell-hook-based manager
(fnm/nvm) doesn't provide to anything launched outside an interactive shell.

There is no virtualenv — `npm install` writes to a project-local `node_modules/`,
so dependencies are already isolated per project. `package.json` +
`package-lock.json` are the manifest and lockfile.

## Commands

```bash
npm run dev      # ← dev server at http://localhost:3000 (this is how you view the site)
npm run build    # compile + typecheck only, no server (the "will this deploy?" check)
npm run start    # serve the production build
npm run lint     # eslint
npm run skills   # print the Skills block in resume format, to paste into the CV
```

## Layout

```
src/app/        routes, layout, global styles
src/components/ UI components
content/        site content as typed data — edit these to update the site
public/         images, resume.pdf, og image
```
