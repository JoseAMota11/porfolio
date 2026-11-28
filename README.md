# José Mota — Developer Portfolio

Personal portfolio built with **Next.js 16 (App Router)**, **React 19**, **strict TypeScript**, **Tailwind CSS 4**, and **next-intl 4**. Designed with a dark tactile Neo-Brutalist aesthetic (`#0a0a0a` background, `#C9F24D` lime accent, Sora + Inter typography) so recruiters can understand in 30 seconds who I am, what I've built, and how to reach me.

## Preview

### Desktop — Hero & Quick Snapshot (`/en`)
![Desktop Hero Preview](docs/screenshots/desktop-hero.png)

### Desktop — Projects Showcase
![Desktop Projects Preview](docs/screenshots/desktop-projects.png)

### Mobile — Spanish Locale (`/es`)
<img src="docs/screenshots/mobile-es.png" alt="Mobile Spanish Preview" width="360" />

## Features

- **Bilingual (`en` / `es`)**: Automatic `Accept-Language` redirection on `/` (`es` for Spanish browsers, `en` default/fallback), `hreflang` alternates (`x-default` → `/en`), and a navbar language switcher that preserves the current path and section hash.
- **Type-Safe Translation Parity**: `messages/parity.ts` enforces identical keys between `messages/en.json` and `messages/es.json` at compile time.
- **Next.js 16 Architecture**: Uses `cacheComponents`, `partialPrefetching`, `proxy.ts`, and `next/root-params` with static prerendering for `/en` and `/es`.
- **Tactile CSS-Only Interactions**: Offset shadows, pressable buttons, subtle scroll-driven reveals inside `@supports (animation-timeline: view())`, and full `prefers-reduced-motion` support with no animation JS libraries.
- **Accessibility First**: Skip link, semantic landmarks, ordered headings, visible keyboard focus, WCAG AA+ contrast, and localized `aria-label`s.
- **SEO & Social Sharing**: Localized metadata, dynamic per-locale Open Graph image (`next/og`), custom SVG monogram icon, `sitemap.ts`, and `robots.ts`.
- **Localized CV Downloads**: Direct PDF download per locale (`CV_JoseMota_Developer.pdf` for English, `CV_JoseMota_Desarrollador.pdf` for Spanish) plus one-click email copy in the Contact section.

## Tech Stack

- **Framework**: Next.js 16.4 (App Router, Turbopack)
- **UI**: React 19, Tailwind CSS 4
- **Language**: TypeScript 5 (strict)
- **Internationalization**: next-intl 4 (`next/root-params`)
- **Fonts**: Sora & Inter via `next/font/google`
- **Package Manager**: pnpm

## Project Structure

```text
.
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx          # Root locale layout, fonts, metadata
│   │   ├── page.tsx            # Single-page portfolio sections
│   │   └── opengraph-image.tsx # Dynamic per-locale OG image
│   ├── globals.css             # Theme tokens, tactile utilities, motion
│   ├── global-not-found.tsx    # 404 page
│   ├── icon.svg / apple-icon.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/                 # Reusable Server Components + 3 small Client Components
├── data/                       # Typed bilingual portfolio content (profile, projects, experience, skills)
├── docs/screenshots/           # Preview screenshots used in this README
├── i18n/                       # next-intl routing, request, and navigation config
├── lib/site.ts                 # Site URL resolver (NEXT_PUBLIC_SITE_URL)
├── messages/                   # en.json, es.json, and compile-time parity.ts
├── public/                     # Localized CVs and project preview screenshots
└── proxy.ts                    # Next.js 16 locale routing proxy
```

## Getting Started

### Prerequisites

- Node.js LTS
- [pnpm](https://pnpm.io/)

### Installation & Local Development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the local development server |
| `pnpm lint` | Run ESLint across the codebase |
| `pnpm build` | Create an optimized production build |
| `pnpm start` | Serve the production build locally |

### Environment Variables

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Optional | `http://localhost:3000` | Production base URL used for canonical links, Open Graph metadata, `sitemap.xml`, and `robots.txt` |

## Deployment

Designed for **Vercel** (uses `proxy.ts` for locale redirection on `/`). Set `NEXT_PUBLIC_SITE_URL` to your production domain in the project environment settings.
