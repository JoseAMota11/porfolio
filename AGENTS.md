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
- Portfolio 2.1 is in development. Before any 2.1 work, read `docs/2.1/PROJECT_STATUS_2_1.md`: it has the current stage, the decisions and the next step. The folder is internal, has its own local Git repository and is ignored here, so searches may skip it: open it by path. Never add it to this repository. If it is missing, tell me.
- All 2.1 work happens on `release/2.1` or on branches created from it.
- **`master` stays untouched during all of 2.1**: no commits, no small fixes and no partial merges. Approving a stage does not authorize merging it into `master` or deploying it. The only merge is the complete 2.1, after P07, the final independent review and my explicit authorization.
- Never commit, push, publish tags, merge or deploy without my authorization.
- New commits never carry automatic attributions of AI assistants as co-authors. Do not rewrite the existing history.
- Do only the step or fix I name, then stop and wait for my approval.
- Do not touch files outside the scope of the step. If another file needs changes, tell me instead of editing it.
- Do not change the stack, structure, or conventions in this file.
- If something is ambiguous, ask before implementing.
- Before calling a step done, run `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build`, and fix only the errors they report.
- When finishing, reply with: (1) files changed, (2) `TODO:` items left, (3) anything I need to decide or approve.

## Stack and environment
- Next.js 16.3+ (App Router), React 19, strict TypeScript, Tailwind CSS 4, next-intl 4 (already installed).
- If the installed `next` version in `package.json` is below 16.3, stop and tell me: `next/root-params` requires it.
- Package manager: **pnpm** (never npm or yarn).
- Commands: `pnpm lint`, `pnpm typecheck` (generates the route types first), `pnpm test` (Node's own test runner, files in `tests/`), `pnpm build` (and `pnpm dev`, which I run).
- CI (`.github/workflows/ci.yml`) runs those four on every pull request, with Node.js 26, the version Vercel uses, and the pnpm of `packageManager`.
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
- **Drafts for 2.1** (the exception to the rule above): in P01, P02, P04 and P06 you may draft content in both languages. Nothing personal is published until I approve it.
  - Verifiable technical descriptions: every claim needs a source in the code, the CI, the live demo or my own answer.
  - Translations: same facts, limits and figures in both languages.
  - Professional narrative, personal reflections, lessons, motivations, interests and future goals: only from what I tell you, and always with my editorial approval. Ask me instead of guessing.
  - Metrics and professional results: only with a source and a date, or confirmed by me.
  - Case studies: you may read the public repositories of Devengo, ReadStack, Forma and VerificaMente, without changing them. I approve each case study on its own, and Devengo goes first.
  - Never invent anything to fill a section. Leave a `TODO:` and tell me.

## Structure
- `app/[locale]/`: root layout, the home page and, from 2.1, the inner pages listed below. `@footer/` is the slot of the footer: it has a file for each page that the footer links to.
- `components/`: small reusable components, one per file.
- `data/` (root level, outside `app/`): `types.ts`, `profile.ts`, `projects.ts`, `experience.ts`, `skills.ts` (the technologies and their evidence), `capabilities.ts` (what José can do, and the facts that prove it), `capabilityChain.ts` (how it is drawn), `certifications.ts`, `table.ts` (tiles and deal of the game), `caseStudies.ts` and `cases/` (the case studies), `recruiter.ts` (what `/recruiter` selects from the others), `metrics.ts` (every measured figure), `metricStories.ts`, `metricFigures.ts` and `metricPoses.ts` (what `/behind/numbers` tells with them, and the data of its drawings), `behind.ts`, `experiments.ts` and `notes.ts` (the other sections of `/behind`), `nextMove.ts` (what José wants next, in his words).
- `i18n/`: `routing.ts`, `request.ts`, `navigation.ts`.
- `messages/`: translation JSON files and `parity.ts`.
- `lib/domino.ts` and `lib/tableLayout.ts`: rules of the game and places of its tiles.
- `lib/places.ts`, `lib/capabilities.ts` and `lib/capabilityChain.ts`: the jobs and versions of projects as places, the relations read backwards, and the position of each tile of Skills.
- `lib/recruiter.ts`: puts together the page for recruiters from the approved facts of the other files.
- `lib/metrics.ts`: reads the metrics, and writes their figures, days and source links in each language.
- `lib/lab/`: the logic of the experiments, without React. `lib/code.ts`: links to the files of this site in its published version, tag `v2.1.1`.
- `lib/pages.ts` and `lib/metadata.ts`: list of pages, and the metadata every page shares. A new page goes in both locales through them.
- `lib/site.ts`: resolves the site URL. It is `https://josemota.vercel.app` in production builds and `http://localhost:3000` in development. `NEXT_PUBLIC_SITE_URL` is optional and overrides both.
- `public/`: images and CVs (CV_JoseMota_Developer.pdf for en, CV_JoseMota_Desarrollador.pdf for es). Rules in "The CVs".
- Home page: one page per locale with sections in this order: Hero, Projects, Experience, Skills (the master tile), The game, Certifications, About, The next move, Contact. Navbar links scroll to the section anchors.
- Approved for 2.1, each part only in its own stage. Where it differs from the line above or from `REDESIGN.md`, this wins:
  - Inner pages, in both locales and with the same path: `/projects/[slug]` (the four case studies), `/recruiter`, `/certifications` (all the certificates) and `/behind` (how the site is made, engineering in numbers, lab, engineering notes and how AI assistants were used). The figures are in `/behind/numbers`, each experiment in `/behind/lab/<id>` and each note in `/behind/notes/<id>`. Any other route needs my approval.
  - Home page order: Hero, Projects, Experience, The master tile, The game, Certifications (six featured), About, The next move, Contact. The master tile replaces Skills and keeps its evidence. They never coexist.
  - `/recruiter` is a page of its own, never a mode that changes the home page.
- Projects: domino tiles, each with its screenshot, description, stack, and links (demo, repo) visible without interaction. Their only detail pages are the 2.1 case studies.
- The game: an optional domino table with the projects and jobs as tiles. Rules and limits in `REDESIGN.md`; read them before changing a tile or the deal.
- Contact: a tile that copies the email, links (email, LinkedIn, GitHub) and a CV download button per locale. No form, no backend.

## Content (critical rule)
- **Do not invent** projects, metrics, technologies, companies, or dates.
- Total experience: 3 years as a software developer, mostly frontend with some backend, including the most recent ~9 months at Cevaldom on a JSF/PrimeFaces stack. Never present it as years of Java expertise.
- The title stays "Software Developer" / "Desarrollador de software". The text after it highlights frontend without hiding full-stack work.
- VerificaMente: present its capabilities, challenges, conceptual architecture, engineering decisions and quality criteria. Leave out model instructions, specific configuration and internal details that give the visitor nothing.
- Who wrote the code is said in `experience.ts` (`kind`) and `projects.ts` (`versions`), and shown as "Implementación propia" / "Implemented by me" or "Implementación con IA" / "Implemented with AI". Never present a project of the second kind as code or tests that I wrote. Rules, and the steps to add a job or project, in `REDESIGN.md`, "Skills".
- AI assistants: say openly that they were used. The focus is my direction, planning, judgment, review, validation and responsibility for the result.
- No filler phrases. Short, concrete text.

## Measured figures
- `data/metrics.ts` is the only place where a measured figure of a project is written. Pages, cases and descriptions read it from there.
- Every metric has its commit, dates, sources, the steps to repeat it, and what it leaves out. Measure it at a fixed commit, the same one as its case, and never from a changed copy.
- `value` is what was measured now, and `ciRun` is what the continuous integration of the project said, with its own date and commit. Never mix them.
- Say apart what passed, failed and was skipped. Do not compare projects, and do not present a metric as my individual contribution or as a guarantee.
- In its sources, a folder ends in `/` and a file does not.
- A new or changed metric needs my approval. Steps in `REDESIGN.md`, "Behind the portfolio". `tests/metrics.test.mts` checks the registry.

## The CVs
- `public/` has two PDFs, one per language, and nothing else of the CV. They never have my phone, or the name, phone or email of a reference or of anyone else, in the text, the links or the properties of the file.
- The versions for applications, with my phone, and every Word file stay in the private documentation (`docs/2.1/cv/`), under other names. Never add them to this repository.
- Both languages say the same facts, and they are the facts of `data/`. If a fact of `data/` that is in the CV changes, tell me: the CV is not generated from there.
- To replace them: change both languages in the private documentation, check them with its scripts, get my approval, and copy the two PDFs with the same names. Compare their SHA-256 with the approved files before the commit.

## Adding a certificate
1. Add an entry to `data/certifications.ts` → `certifications[]`:
   - Required: `id` (`cert-NN`, next free number), `title`, `issuer`, `date` (`YYYY-MM`), `area` (a key of `areas`), `credentialId`, `image` (`/certificates/<id>.webp`), `featured` (boolean).
   - With a public link: `credentialUrl` and `urlStatus` (`"verified"` once the URL is checked).
   - Optional: `linkedinCredentialId`, `note`.
2. Add the image as WebP, ~1000 px wide, at `public/certificates/<id>.webp`.
3. `leadCertificationId` in the same file is the largest tile of the home page. It must be one of the six `featured`. Changing it or the six needs my approval.
4. Update the number of certificates in `tests/data.test.mts`.

## Design
- Concept: a domino table. Details in `REDESIGN.md`.
- One theme only. No theme toggle, no `prefers-color-scheme` logic.
- Table `#285092`, second table `#1B407D` (every other section of the home page), tiles `#FFFDF7`, text `#F5F1E6`, pips `#14213D`, one accent `#FFCB2E`. Lilita One for headings and Figtree for body, loaded with `next/font`.
- Modern and simple, with personality. Show only relevant information. No decorative filler.
- Mobile-first and responsive. Layout must tolerate longer Spanish text without breaking.
- Animations: CSS only, and only in response to user actions. There are two approved exceptions (see `REDESIGN.md`): the ring entrance in the hero, and the tiles of projects, jobs and the featured certificates, played as the visitor scrolls. No other section animates on scroll. Content must be fully visible without them. Disable them under `prefers-reduced-motion`. No JS observers, except the small one in `ChainEntrance`.

## Quality
- No `any` in TypeScript.
- Server Components by default; `"use client"` only for `MobileNav`, `LocaleSwitcher`, `ClosingName`, `DominoTable` (the game), `EveryGame`, `RandomDeals` and `ChainFall` (the lab), and the interactive parts of skills, certificates and the copy-email tile, unless I approve more.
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
