# José Mota, Software Developer

My portfolio, laid out as a domino table: each project is a tile, and tiles touch where two projects share a technology.

**Live:** [josemota.vercel.app](https://josemota.vercel.app) (English and Spanish)

![Home page: the four projects close a ring of dominoes](docs/screenshots/desktop-hero.png)

| Projects | The game | Certificates | Mobile, in Spanish |
| --- | --- | --- | --- |
| ![Projects section](docs/screenshots/desktop-projects.png) | ![Domino table where the projects and jobs are played](docs/screenshots/desktop-game.png) | ![Certificates section](docs/screenshots/desktop-certifications.png) | ![Home page on a phone](docs/screenshots/mobile-es.png) |

## Stack

Next.js 16 (App Router, Cache Components), React 19, strict TypeScript, Tailwind CSS 4 and next-intl 4. No UI or animation libraries.

## Highlights

- **A playable domino table.** A full set of 28 tiles, each one two technologies I used together in a project or job. You play one side and the table answers with the other three.
- **Two languages.** `/` redirects by browser language. The switcher keeps the path and section, and missing translation keys fail the type check.
- **Content apart from UI.** Everything about me lives in typed files under `data/`.
- **CSS-only motion.** It responds to user actions, except for the ring that closes on the first load and the tiles that are played as you scroll, and it respects `prefers-reduced-motion`.
- **Accessible.** Keyboard and screen reader support, WCAG AA contrast.

## Run it

Needs Node.js LTS and [pnpm](https://pnpm.io/).

```bash
pnpm install
pnpm dev
```

| Command | Does |
| --- | --- |
| `pnpm lint` | Runs ESLint |
| `pnpm build` | Creates the production build |
| `pnpm start` | Serves that build |

`NEXT_PUBLIC_SITE_URL` is optional. It overrides the base URL of canonical links, Open Graph, sitemap and robots, which is `https://josemota.vercel.app` in production builds.

## Where things are

```text
app/[locale]/   Root layout, home page and Open Graph image
components/     One component per file
data/           Profile, projects, experience, skills, capabilities, certificates and game tiles
i18n/           Locale routing
lib/            Site URL and rules of the game
messages/       Interface text in both languages
public/         CVs, project screenshots and certificate images
proxy.ts        Language redirect
```

The design rules are in [REDESIGN.md](REDESIGN.md). To add a certificate, follow the steps in [AGENTS.md](AGENTS.md#adding-a-certificate).
