# José Mota, Software Developer

My portfolio, laid out as a domino table: each project is a tile, and tiles touch where two projects share a technology.

**Live:** [josemota.vercel.app](https://josemota.vercel.app) (English and Spanish). In a hurry? [The summary for recruiters](https://josemota.vercel.app/en/recruiter) fits on one page.

![Home page: the four projects close a ring of dominoes](docs/screenshots/desktop-hero.png)

| Projects | Skills | The game | Certificates |
| --- | --- | --- | --- |
| ![Projects section](docs/screenshots/desktop-projects.png) | ![Skills section: a chain of tiles that joins what I can do with the jobs and projects that prove it](docs/screenshots/desktop-skills.png) | ![Domino table where the projects and jobs are played](docs/screenshots/desktop-game.png) | ![Certificates section](docs/screenshots/desktop-certifications.png) |

| A case study | For recruiters | Behind the portfolio | Mobile, in Spanish |
| --- | --- | --- | --- |
| ![Opening of the Devengo case study](docs/screenshots/desktop-case.png) | ![Summary for recruiters, on one sheet of paper](docs/screenshots/desktop-recruiter.png) | ![Page about how the site is made](docs/screenshots/desktop-behind.png) | ![Home page on a phone](docs/screenshots/mobile-es.png) |

## Pages

Every page is in both languages, with the same path after `/en` or `/es`.

| Path | What it has |
| --- | --- |
| `/` | Projects, experience, skills, the game, certificates, about me and contact |
| `/projects/<project>` | A case study for each one (`devengo`, `readstack`, `forma` and `verificamente`): decisions and what they cost, limits, my role, and evidence linked at a fixed commit |
| `/recruiter` | The summary for recruiters, which also prints on one page |
| `/certifications` | All the certificates, with filters |
| `/behind` | How the site is built, who decides, and the way into the three below |
| `/behind/numbers` | Every measured figure, with its source, what it leaves out and how to repeat it |
| `/behind/lab/every-game`, `/behind/lab/chain-fall` | Two experiments with real pieces of the site |
| `/behind/notes/<note>` | Four engineering notes: the problem, the decision, the code and the cost |

## Highlights

- **Skills with proof.** Pick a capability, a job, a project or a technology, and the chain shows what backs it and who wrote the code.
- **A playable domino table.** A full set of 28 tiles, each one two technologies used together in a project or job. You play one side and the table answers with the other three.
- **Two languages.** `/` redirects by browser language. The switcher keeps the path and section, and missing translation keys fail the type check.
- **Content apart from UI.** Everything about me lives in typed files under `data/`. A capability without proof, or a tile without a project or job behind it, stops the build.
- **CSS-only motion.** It responds to user actions, except for the ring that closes on the first load and the tiles that are played as you scroll, and it respects `prefers-reduced-motion`.
- **Accessibility.** Keyboard navigation, WCAG AA contrast, and room for text at twice its size. Checked by hand with Windows Narrator, with one known limit: in Edge with Narrator, the details of a certificate do not open. Safari, iOS and VoiceOver have not been tested.

## Who wrote the code

I plan, decide, review, and answer for the result. AI assistants write the code of this site. [Behind the portfolio](https://josemota.vercel.app/en/behind) explains the method.

The code I wrote myself is in my jobs and in the 2024 version of ReadStack. The site says, for each project and job, whether it was implemented by me or with AI.

## Stack

Next.js 16 (App Router, Cache Components), React 19, strict TypeScript, Tailwind CSS 4 and next-intl 4. No UI or animation libraries.

## Run it

Needs Node.js LTS (the CI uses 26) and [pnpm](https://pnpm.io/).

```bash
pnpm install
pnpm dev
```

| Command | Does |
| --- | --- |
| `pnpm lint` | Runs ESLint |
| `pnpm typecheck` | Generates the route types and checks TypeScript |
| `pnpm test` | Runs the tests of the data, the game, the lab and the metadata, with the test runner of Node.js |
| `pnpm build` | Creates the production build |
| `pnpm start` | Serves that build |

GitHub Actions runs lint, types, tests and build on every pull request.

`NEXT_PUBLIC_SITE_URL` is optional. It overrides the base URL of canonical links, Open Graph, sitemap and robots, which is `https://josemota.vercel.app` in production builds.

## Where things are

```text
app/[locale]/   Root layout, pages, footer slot and Open Graph images
components/     One component per file
data/           Everything the site says about me: profile, jobs, projects, case studies, skills, certificates, metrics and notes
i18n/           Locale routing
lib/            Rules of the game, lab, metadata, list of pages and site URL
messages/       Interface text in both languages
public/         CVs, project screenshots and certificate images
tests/          Tests of the data and the logic
proxy.ts        Language redirect
```

The design rules are in [REDESIGN.md](REDESIGN.md). To add a certificate, follow the steps in [AGENTS.md](AGENTS.md#adding-a-certificate). To add a job or a project, follow the ones in [REDESIGN.md](REDESIGN.md#adding-a-job-a-project-or-a-capability).
