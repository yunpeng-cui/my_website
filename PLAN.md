# Personal Website — Build Plan

This repo (`yunpeng-cui/my_website`) is the source of truth for the site. The Next.js
app lives at the repo root and deploys from `main`.

**References:** [imyinuozhao.com](https://imyinuozhao.com/) (animated hero, scroll-driven
single page, research-forward) and [janys0v0.github.io](https://janys0v0.github.io/)
(playful drag interaction, Next.js + Tailwind + GSAP, personality-forward).

Both are single-page scroll sites with one strong interactive hero, generous whitespace,
and a short, confident bio. That is the target.

---

## Step 0 — Decisions (recommendations in bold)

| Decision | Recommendation | Why |
|---|---|---|
| Framework | **Next.js 15 (App Router) + TypeScript** | What both references use; static export works, good defaults, huge ecosystem |
| Styling | **Tailwind CSS v4** | Fast iteration, no CSS file sprawl, dark mode built in |
| Animation | **Motion (framer-motion)** for scroll/reveal; add **GSAP** only if the hero needs physics | Motion covers 90% of it with less code |
| Hosting | **Vercel** (free tier) | Zero-config for Next.js, preview URL per PR, custom domains free |
| Domain | **`yunpengcui.com`** (confirmed available 2026-09-07), ~$10–11/yr at Cloudflare Registrar | This repo is `my_website`, so GitHub Pages would serve at `yunpeng-cui.github.io/my_website`. A custom domain is cleaner and portable. Backup: `yunpeng.dev` (also available) |
| Content source | **Typed data files** (`content/*.ts`), not hardcoded JSX | Adding a paper later = editing one array |

*Alternative if you want zero cost and no domain:* rename the repo to
`yunpeng-cui.github.io`, use `output: 'export'` in `next.config.ts`, and deploy via
GitHub Actions to Pages. Everything else in this plan is unchanged.

---

## Step 1 — Local toolchain

- [ ] Install Node LTS: `brew install node` (or nvm: `brew install nvm` then `nvm install --lts`)
- [ ] Scaffold into this repo: `npx create-next-app@latest . --ts --tailwind --app --eslint --src-dir --import-alias "@/*"`
- [ ] Verify `npm run dev` serves at localhost:3000
- [ ] Confirm `.gitignore` covers `node_modules/`, `.next/`, `.env*.local`
- [ ] Commit the scaffold, push to `origin/main`

## Step 2 — Gather content (the real bottleneck — start now, in parallel)

> **Status (2026-09-08):** first pass built from resume. Structure and density deliberately
> match imyinuozhao.com: hero → about → what I've done → education → contact. No projects
> section, no resume download (resume is by email request). Outstanding items marked
> `TODO(jeff)` in `src/content/profile.ts`.

Code is a weekend. Content is what stalls these projects. Collect into `/content` and `/public`:

- [ ] **Headshot** — 1–2 photos, square-ish, ≥1200px, good light
- [ ] **Tagline** — one line, ≤12 words (theirs: *"Machine learning, health, and the human questions in between"*)
- [ ] **Bio** — 60–100 words, first person, says what you work on and why
- [ ] **Research / projects** — 3–6 items, each with: title, 1–2 sentence blurb, year, thumbnail image, links (paper / code / demo / poster)
- [ ] **Experience** — role, org, dates, one line each
- [ ] **Education** — Harvard + prior
- [ ] **Resume PDF** → `public/resume.pdf`
- [ ] **Links** — email, GitHub, LinkedIn, Google Scholar, X/Bluesky
- [ ] **Personality line** — the hobby/where-to-find-me touch both references use
- [ ] *(Optional)* photography, side projects, reading list

## Step 3 — Design pass (before writing components)

- [ ] Pick the 2–3 specific things you're borrowing (e.g. hero interaction + section rules + hashtag row) — not the whole design
- [ ] Palette: one background, one ink, one accent. Define light **and** dark values up front
- [ ] Type: one display face for the hero + one text face (or a single well-chosen family at two weights)
- [ ] Lock section order — suggested: `Hero → About → Research → Experience → Contact`
- [ ] Sketch mobile layout first; desktop is the easy case
- [ ] Set spacing scale and max content width (~680–760px reads best)

## Step 4 — Build the static skeleton (no animation yet)

- [ ] Root layout: fonts, theme tokens, dark mode, metadata
- [ ] Section components, one per content block, each fed from `content/*.ts`
- [ ] Nav: scroll-spy anchors (or none — the references barely have one)
- [ ] Responsive at 375 / 768 / 1440
- [ ] It should already look good and be fully readable at this stage. If it isn't, animation won't save it.

## Step 5 — Motion and personality

- [ ] **One** signature hero interaction — pointer-reactive letters, draggable element, or similar. Pick one and make it good
- [ ] Scroll reveals: fade + 8–16px rise, staggered, subtle
- [ ] Hover states on project cards and links
- [ ] Animate `transform`/`opacity` only; keep it 60fps on a laptop
- [ ] Honor `prefers-reduced-motion` — ship a static fallback, not a broken page

## Step 6 — Polish

- [ ] SEO: per-page `metadata`, OG image, favicon, `sitemap.ts`, `robots.ts`
- [ ] A11y: alt text, keyboard-reachable everything, visible focus rings, AA contrast in both themes
- [ ] Performance: `next/image` for all photos, font subsetting, Lighthouse ≥95 on mobile
- [ ] Test in Safari + Chrome, and on a real phone
- [ ] Proofread every word out loud

## Step 7 — Deploy

- [ ] Connect repo to Vercel, deploy `main`
- [ ] Register `yunpengcui.com` at Cloudflare Registrar (~$10–11/yr, at-cost, free WHOIS privacy)
      - Use a **personal email you'll control in 10 years** (Gmail etc.), not the Harvard one.
        Harvard student accounts are deleted after a grace period (documented as 365 days
        post-graduation for Microsoft 365; confirm the `g.harvard.edu`/Google timeline with
        HUIT). Harvard also stopped issuing new `@alumni.harvard.edu` forwarding addresses
        in 2021, so there's no guaranteed lifelong fallback
      - Turn on **auto-renew** immediately
- [ ] In Vercel: Project → Settings → Domains → add `yunpengcui.com` and `www.yunpengcui.com`
- [ ] Copy the exact DNS records Vercel shows into Cloudflare DNS (apex `A`, `www` `CNAME`)
      - Set them to **DNS only** (grey cloud), *not* proxied — Cloudflare's orange-cloud
        proxy in front of Vercel causes cert and redirect-loop problems
- [ ] Wait for propagation (minutes), confirm Vercel auto-provisions HTTPS
- [ ] Analytics — Vercel Web Analytics (free tier) or Cloudflare Web Analytics (free). Skip Plausible/Fathom unless you want the paid extras
- [ ] Add the URL to GitHub profile, LinkedIn, email signature

## Step 8 — Later (don't block launch on these)

- Blog / notes via MDX
- Per-project detail pages
- CV page generated from the same data as `resume.pdf`
- Photo gallery

---

## Suggested repo structure

```
my_website/
├── src/
│   ├── app/            # layout.tsx, page.tsx, sitemap.ts, robots.ts
│   ├── components/     # Hero, About, Research, Experience, Contact, ui/
│   └── lib/
├── content/            # profile.ts, research.ts, experience.ts  ← edit these to update the site
├── public/             # headshot, project thumbnails, resume.pdf, og.png
├── PLAN.md
└── README.md
```

## Suggested pace

| Session | Goal |
|---|---|
| 1 | Steps 0–1: toolchain, scaffold, first commit pushed |
| 2 | Step 2: content drafted into `content/*.ts` (do this even if rough) |
| 3 | Steps 3–4: design decisions + static skeleton, looks good with zero JS |
| 4 | Step 5: hero interaction + scroll reveals |
| 5 | Steps 6–7: polish, domain, ship |

## Definition of done

Loads in under 1s, reads well on a phone, one interaction that makes someone smile,
resume one click away, and adding a new paper takes one line in `content/research.ts`.

---

## Cost summary

**You do not need to pay for anything. A domain (~$10–12/yr) is the only optional cost.**

| Item | Cost | Notes |
|---|---|---|
| Vercel Hobby | **$0/mo** | 100 GB data transfer + 1M edge requests/month. A portfolio uses a fraction of 1% of that. Custom domains and HTTPS included. Cannot buy overages on Hobby, so there is no surprise-bill path — the project pauses instead |
| GitHub Pages | **$0** | Free for public repos. 1 GB site, 100 GB/mo soft bandwidth limit, free HTTPS + custom domain |
| GitHub repo | **$0** | Public repo |
| Database | **$0 — not needed** | The site is static content compiled at build time. Nothing to store |
| SSL / HTTPS | **$0** | Included on both hosts |
| Fonts | **$0** | Google Fonts / open-source faces |
| Image CDN | **$0** | Included |
| Analytics | **$0** | Vercel Web Analytics free tier, or Cloudflare Web Analytics / GoatCounter |
| **Domain** | **~$10–12/yr** | Optional. `.com` at Cloudflare Registrar (at-cost, no first-year bait pricing) or Porkbun. Avoid `.io` (~$40–60/yr) and `.ai` |

### Why no database

A personal site is text, images, and a PDF. All of it lives in this repo and is compiled
to static HTML at build time. Specifically:

- **Contact** → a `mailto:` link. Both reference sites just print an email address
- **Contact form** (if you want one) → Formspree free tier, ~50 submissions/month
- **Blog** → MDX files committed to the repo
- **Project list** → `content/research.ts`

You would only need a database for a guestbook, live view counter, or newsletter signup —
and Supabase / Neon / Turso free tiers cover those at personal-site scale anyway.

### The one Vercel caveat

Hobby is explicitly **personal, non-commercial use**. A portfolio/CV site is the intended
use case. If you later put a paid product, client work, or a business on it, that requires
Pro ($20/mo). Not a concern for this project.

### Optional paid extras (skip for now)

- **Email at your own domain** (`you@yourdomain.com`) — Cloudflare Email Routing forwards
  to Gmail free (receive-only; sending as that address takes extra setup). A real mailbox
  is ~$5/mo Fastmail or ~$7/mo Google Workspace. Both reference sites just use their `.edu`
  address, which is a perfectly good option
- **A paid display font** — $30–200 one-time, if you want typography nobody else has

### Bottom line

| Path | Cost |
|---|---|
| Minimum | **$0/yr** — GitHub Pages at `yunpeng-cui.github.io` |
| Recommended | **~$11/yr** — Vercel free tier + your own `.com` |
