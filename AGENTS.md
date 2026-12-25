<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# José's Portfolio

Personal portfolio of a software developer (React, Next.js, TypeScript, Node.js) who is job hunting. Goal: a recruiter understands in 30 seconds who I am, what I've built, and how to contact me.

## Communication
- Reply to me in Spanish. Code, comments, commit messages, and identifiers in English.
- Be brief and direct. No long explanations unless I ask.
- Do not paste whole files in your replies; I can read the diff.

## Token budget (free plan)
- Read only the files the current step needs. Do not explore the whole repo.
- For Next.js docs: list or grep `node_modules/next/dist/docs/` first, then read only the one guide for the API you are touching. Do not re-read a guide already read in this session.
- Never run `pnpm dev` (it never exits). I run it myself.
- When `pnpm lint` or `pnpm build` fails, report only the relevant error lines.

## Plan and workflow
- The redesign (2.0) is done and live. `REDESIGN.md` is the reference for its design decisions.
- Small fixes are made directly on `master`. Do only the one I name, then stop and wait for my approval.
- Do not touch files outside the scope of the step. If another file needs changes, tell me instead of editing it.
- Do not change the stack, structure, or conventions in this file.
- If something is ambiguous, ask before implementing.
- Before calling a step done, run `pnpm lint` and `pnpm build`, and fix only the errors they report.
- When finishing, reply with: (1) files changed, (2) `TODO:` items left, (3) anything I need to decide or approve.

## Stack and environment
- Next.js 16.3+ (App Router), React 19, strict TypeScript, Tailwind CSS 4, next-intl 4 (already installed).
- If the installed `next` version in `package.json` is below 16.3, stop and tell me: `next/root-params` requires it.
- Package manager: **pnpm** (never npm or yarn).
- Commands: `pnpm lint`, `pnpm build` (and `pnpm dev`, which I run).
- Environment: WSL (Ubuntu), Node LTS via fnm.
- Never install dependencies without my explicit approval. Show me the exact command and wait. Exception: Playwright, axe and Lighthouse may run through `pnpm dlx` for checks, without being added to the project.
- Use `proxy.ts`, not `middleware.ts` (deprecated in Next 16).
- `cacheComponents` is enabled. `dynamicParams = false` does not work with it: validate the locale with `hasLocale()` and `notFound()`.
- `app/[locale]/layout.tsx` is the root layout (no `app/layout.tsx`). It exports `generateStaticParams` returning both locales so pages prerender.
- Use `next/root-params` as documented by next-intl for the installed version. Do not use `setRequestLocale`.
- `next/root-params` does not work in Route Handlers or Server Actions. In `sitemap.ts`, `robots.ts`, and any route handler, pass the locale explicitly.

## Bilingual site (EN / ES)
- Two locales: `en` (default and fallback) and `es`. Routes: `/en/...` and `/es/...` via a `[locale]` segment.
- `/` redirects by `Accept-Language`: Spanish browsers go to `/es`, everything else to `/en`. `x-default` points to `/en`.
- Language switcher in the navbar; keep the current path and hash when switching.
- UI strings live in `messages/en.json` and `messages/es.json`. Never hardcode user-facing text in components.
- Both files must always have the same keys. `messages/parity.ts` enforces this at type level. Missing keys are a bug.
- Localized content in `data/` uses `{ en: string; es: string }` fields with strict types.
- Set `<html lang>` per locale, `hreflang` alternates, localized metadata and Open Graph.

## Who writes which text
- **UI microcopy** (nav labels, section titles, button text, `aria-label`s, metadata templates): you may write it in both languages. Spanish: neutral, direct, professional. English: clear and natural, not a literal translation.
- **Personal content** (bio, projects, experience, skills, dates, metrics): comes only from `data/`. If a value or its translation is missing, leave a visible `TODO:` and tell me. Never write or translate it yourself.

## Structure
- `app/[locale]/`: root layout and the home page.
- `components/`: small reusable components, one per file.
- `data/` (root level, outside `app/`): `types.ts`, `profile.ts`, `projects.ts`, `experience.ts`, `skills.ts`, `certifications.ts`, `table.ts` (tiles and deal of the game).
- `i18n/`: `routing.ts`, `request.ts`, `navigation.ts`.
- `messages/`: translation JSON files and `parity.ts`.
- `lib/domino.ts` and `lib/tableLayout.ts`: rules of the game and places of its tiles.
- `lib/site.ts`: resolves the site URL. It is `https://josemota.vercel.app` in production builds and `http://localhost:3000` in development. `NEXT_PUBLIC_SITE_URL` is optional and overrides both.
- `public/`: images and CVs (CV_JoseMota_Developer.pdf for en, CV_JoseMota_Desarrollador.pdf for es).
- Home page: one page per locale with sections in this order: Hero, Projects, Experience, The game, Skills, Certifications, About, Contact. Navbar links scroll to the section anchors.
- Projects: domino tiles, each with its screenshot, description, stack, and links (demo, repo) visible without interaction. No detail pages.
- The game: an optional domino table with the projects and jobs as tiles. Rules and limits in `REDESIGN.md`; read them before changing a tile or the deal.
- Contact: a tile that copies the email, links (email, LinkedIn, GitHub) and a CV download button per locale. No form, no backend.

## Content (critical rule)
- **Do not invent** projects, metrics, technologies, companies, or dates.
- Total experience: 3 years as a software developer, mostly frontend with some backend, including the most recent ~9 months at Cevaldom on a JSF/PrimeFaces stack. Never present it as years of Java expertise.
- No filler phrases. Short, concrete text.

## Adding a certificate
1. Add an entry to `data/certifications.ts` → `certifications[]`:
   - Required: `id` (`cert-NN`, next free number), `title`, `issuer`, `date` (`YYYY-MM`), `area` (a key of `areas`), `credentialId`, `image` (`/certificates/<id>.webp`), `featured` (boolean).
   - With a public link: `credentialUrl` and `urlStatus` (`"verified"` once the URL is checked).
   - Optional: `linkedinCredentialId`, `note`.
2. Add the image as WebP, ~1000 px wide, at `public/certificates/<id>.webp`.

## Design
- Concept: a domino table. Details in `REDESIGN.md`.
- One theme only. No theme toggle, no `prefers-color-scheme` logic.
- Table `#1747B5`, tiles `#FFFDF7`, pips `#14213D`, one accent `#FFCB2E`. Lilita One for headings and Figtree for body, loaded with `next/font`.
- Modern and simple, with personality. Show only relevant information. No decorative filler.
- Mobile-first and responsive. Layout must tolerate longer Spanish text without breaking.
- Animations: CSS only, and only in response to user actions. There are two approved exceptions (see `REDESIGN.md`): the ring entrance in the hero, and the tiles of projects, jobs and the featured certificates, played as the visitor scrolls. No other section animates on scroll. Content must be fully visible without them. Disable them under `prefers-reduced-motion`. No JS observers, except the small one in `ChainEntrance`.

## Quality
- No `any` in TypeScript.
- Server Components by default; `"use client"` only for `MobileNav`, `LocaleSwitcher`, `ClosingName`, `DominoTable` (the game), and the interactive parts of skills, certificates and the copy-email tile, unless I approve more.
- Accessibility: skip link, semantic landmarks, one `h1`, ordered headings, `alt` on images, keyboard navigation, visible focus, WCAG AA contrast, translated `aria-label`s.
- SEO: per-page metadata, Open Graph, `sitemap` and `robots` covering both locales.
- Use `next/image` and `next/font`.
- Target: Lighthouse 95+ in all categories.

## Skills
REDESIGN.md overrides every skill. If a skill conflicts with it, follow
REDESIGN.md and mention the conflict in one line.
- frontend-design: use for execution and critique in phases 4-6. Do not
  change the approved concept, palette, fonts or layout because of it.
- emil-design-eng: use only for tile motion and interaction in phases 4-6.
  CSS only, no new dependencies, motion only on user action, with the
  two exceptions listed under Design.
- vercel-react-best-practices: use for code and performance.
- web-design-guidelines: use only for the phase 7 audit. Report findings
  that would change the visual direction instead of applying them.
- systematic-debugging: use only when something is broken.
- Do not use brainstorming or find-skills.
