# REDESIGN.md: a domino table

Approved plan for the redesign on branch `2.0`. It replaces `PLAN.md`.

## Ground rules
- Work only on `2.0`. Never touch `master` and never merge.
- The previous version is tagged `v1.0`. No information from it may be lost.
- Never invent facts, metrics or links.
- One phase at a time. Stop after each one and wait for approval.
- The goal is interviews: recruiters reach projects, CV and contact in seconds, without playing.

## Phases
1. Audit and design plan. **Done.**
2. Extract all content into typed data files. Commit.
3. Remove the old UI and unused dependencies. Commit.
4. Build the Tile component, hero and projects. Commit.
5. Experience and skills. Commit.
6. Certificates and contact. Commit.
7. Compare against `v1.0` to confirm nothing is missing. Run build, lint, accessibility and Lighthouse checks. Fix what fails, then report.

## Keep, fix, delete
**Keep:** all content, both CVs, `i18n/`, `proxy.ts`, `lib/site.ts`, sitemap, robots, metadata and `messages/parity.ts`. Keep the behavior, with new visuals, of the locale switcher (path and hash), copy email (with its error state), mobile menu, skip link, external links and platform logos.

**Fix in phase 2**
- Certificates are JSON with a type cast. Make them typed data.
- Certificate area labels are duplicated in the JSON and in `messages/`. Keep one source.
- CV paths and the "3 years" value live outside `data/`. Move them in.
- ReadStack: add React to its stack (it is built with Next.js).
- Node.js: confirm in the Forma and ReadStack repos that both Express backends run on Node. If so, add Node.js to both stacks and update the evidence lists under Skills. If it can't be confirmed, change nothing and report it.
- Cevaldom: keep the existing job text. No separate JSF/PrimeFaces note.

**Delete in phase 3:** the old visual components, most of `globals.css`, `embla-carousel-react`, Sora, Inter, `PLAN.md`, and the lime branding in the icons, Open Graph image and 404 page (each gets a redesigned version). README text and screenshots are updated in phase 7.

## Visual direction
| Token | Value | Use |
| --- | --- | --- |
| Table | `#1747B5` | Page background |
| Tile | `#FFFDF7` | Tiles, text on the table |
| Pip | `#14213D` | Pips, text on tiles and on the accent |
| Accent | `#FFCB2E` | Primary action, selection, focus on the table |

- Headings: Lilita One. Body: Figtree. Both through `next/font`.
- Contrast: tile on table 7.93, accent on table 5.31, pip on tile 15.70, pip on accent 10.52.
- Never use accent on a tile (1.49) or pip on the table (1.98).
- Focus rings: a ring drawn outside a tile sits on the table, so it is accent, with a small table-colored gap between tile and ring. Pip color is only for rings drawn inside a tile.
- Pips only ever mean technologies (Projects) or years (Experience). No other tile has pips.
- The dominoes are the one bold element. Everything around them stays quiet.
- Tiles feel physical: weight, snap, a short settle. Motion only responds to user actions, uses CSS only, and respects `prefers-reduced-motion`.
- No sound.
- Avoid: gradients, glassmorphism, identical rounded cards, scroll fade-ins, all-caps labels above headings, decorative icons.

## Page order
Hero, Projects, Experience, Skills, Certificates, About, Contact.

## Hero: the ring
Name, role, tagline, and the actions "View projects", CV and contact. Next to them, the four project tiles close a 3x3 square, and each tile links to its project.

```
 3  5 | 5      Forma      3-5  top
------+        ReadStack  5-4  right
 3 |    4      Devengo    4-6  bottom
   +------     Agency     6-3  left
 6 | 6  4
```

## Projects
- Pips are technologies: 6 = TypeScript, 3 = Motion, 5 = Express, 4 = Zod.
- Order: Forma (3-5) > ReadStack (5-4) > Devengo (4-6) > Agency (6-3).
- The technology name is printed on each half of the tile.
- Every project shows its tile, screenshot, description, stack, demo and repo without any interaction.

## Experience
- Pips are years: the last digit of the end year and of the start year. Most recent job first:

| Job | Tile | Years |
| --- | --- | --- |
| Cevaldom | 6-5 | 2026, 2025 |
| Banco Ademi | 5-5 | 2025, 2025 |
| K3D Technology | 4-3 | 2024, 2023 |
| Applaudo Studios | 3-3 | 2023, 2023 |
| CyberWarrior | 3-2 | 2023, 2022 |

- One short line explains that pips mean years in this section.
- The printed years are more prominent than the pips.
- Doubles are laid crosswise, as on a real table.
- Between Banco Ademi (from January 2025) and K3D (until December 2024) the numbers do not match, but the jobs were back to back. The chain turns a corner there: no gap, no break, no label.
- Full dates, role, company, location, mode and highlights are always visible.

## Skills
- Selecting a skill lifts the tiles of its evidence. Those tiles are repeated inside this section so the effect is visible.
- Each piece of evidence says whether it is a project, a job or a certificate, in text and not only by color.
- Projects and jobs carry more visual weight than certificates.
- Evidence must be stated in `data/`. 19 of the 30 skills have it:
  - Projects: React.js, Next.js, TypeScript, Tailwind CSS, Zustand, Ant Design, Express.js, SQL (PostgreSQL, SQLite).
  - Jobs: React.js, Next.js, TypeScript, JavaScript, CSS3, Tailwind CSS, SASS, Java, JSF & PrimeFaces.
  - Certificates: React.js, JavaScript, HTML5, CSS3, PHP, Java, C# & .NET, Python, SQL, Git, GitHub.
- The other 11 are plain text, not buttons: Bootstrap, Angular, Node.js, Oracle APEX, GitLab, Figma, Cursor, Claude Code, GitHub Copilot, OpenCode, Codex.
- If phase 2 confirms Node.js, it moves to the Projects list (Forma, ReadStack), and the counts become 20 with evidence and 10 as plain text.

## Certificates: the boneyard
- Certificate tiles have no pips. Face up they show title, platform and year.
- The 6 featured certificates start face up and the other 32 face down.
- Filters by platform and area, plus "flip all". The empty state is designed.
- Screen readers always get the title, whichever side is up.
- Details show the image and the credential link. Never render `credentialId` or `linkedinCredentialId`.

## About
Summary, languages and education.

## Contact: "Your turn" / "Te toca jugar"
A blank tile, with no pips, copies the email, with copied and error states. The email is also visible as a link, next to LinkedIn, GitHub and the CV.

## Quality bar
- Mobile is designed on its own terms, not a shrunken desktop.
- Every state is designed: hover, focus, active, empty, error, copied.
- Full keyboard and screen reader support, WCAG AA contrast.
- English and Spanish both read naturally and fit the layout.
- Lighthouse 95+ in all categories on a production build.
- Strict TypeScript, small components, content separate from UI.
- Before finishing a UI phase, view it at 375, 768 and 1440 px, critique it and fix the weakest parts.
- Never claim a check passed unless it ran.
- Playwright, axe and Lighthouse run through `pnpm dlx`. They are not project dependencies.
