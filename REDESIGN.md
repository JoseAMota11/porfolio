# REDESIGN.md: a domino table

Approved plan for the redesign. It is done and live, tagged `v2.0`. This file is still the reference for every design decision.

## Ground rules
- Nothing goes directly to `master` during Portfolio 2.1: no commits, no small fixes, no partial merges. All work happens on `release/2.1` or on branches created from it, and `AGENTS.md` has the full rule. (While 2.0 was being finished, small fixes were made directly on `master`. That no longer applies.)
- The previous version is tagged `v1.0`. No information from it may be lost.
- Approved exception: the Agency Landing Page project, with its texts and screenshot, was removed on purpose and replaced by VerificaMente. Phase 7 must not report it as missing. React 17 is no longer a featured certificate, but it stays in the full list.
- Never invent facts, metrics or links.
- Confirmed by José, do not report again: the Banco Ademi line of the CV is correct. The public CVs have no phone and no references: rules in `AGENTS.md`, "The CVs".
- Spanish text says "responsive", not "responsivo". The role stays "Ingeniero de Desarrollo de Software".
- One phase at a time. Stop after each one and wait for approval.
- The goal is interviews: recruiters reach projects, CV and contact in seconds, without playing.

## Phases
1. Audit and design plan. **Done.**
2. Extract all content into typed data files. Commit.
3. Remove the old UI and unused dependencies. Commit.
4. Build the Tile component, header, mobile menu, footer, hero and projects. Commit.
5. Experience and skills. Commit.
6. Certificates, About, contact, the 404 page, icons and the Open Graph image. Commit.
7. Split in two:
   - 7A. Ring entrance, production URL, small fixes and README. **Done.**
   - 7B. Compare against `v1.0` to confirm nothing is missing. Run build, lint, accessibility and Lighthouse checks. Fix what fails, then report. **Done.**

## Keep, fix, delete
**Keep:** all content, both CVs, `i18n/`, `proxy.ts`, `lib/site.ts`, sitemap, robots, metadata and `messages/parity.ts`. Keep the behavior, with new visuals, of the locale switcher (path and hash), copy email (with its error state), mobile menu, skip link, external links and platform logos.

**Fix in phase 2**
- Certificates are JSON with a type cast. Make them typed data.
- Certificate area labels are duplicated in the JSON and in `messages/`. Keep one source.
- CV paths and the "3 years" value live outside `data/`. Move them in.
- ReadStack: add React to its stack (it is built with Next.js).
- Node.js: confirm in the Forma and ReadStack repos that both Express backends run on Node. If so, add Node.js to both stacks and update the evidence lists under Skills. If it can't be confirmed, change nothing and report it.
- Cevaldom: keep the existing job text. No separate JSF/PrimeFaces note.

**Delete in phase 3:** the old visual components, most of `globals.css`, `embla-carousel-react`, Sora, Inter, and the lime branding in the icons, Open Graph image and 404 page (each gets a redesigned version). README text and screenshots are updated in phase 7.

## Visual direction
| Token | Value | Use |
| --- | --- | --- |
| Table | `#285092` | Page background |
| Second table | `#1B407D` | Every other section of the home page |
| Tile | `#FFFDF7` | Tiles, paper, lines and drawings |
| Text | `#F5F1E6` | Text on the table and on dark surfaces |
| Pip | `#14213D` | Pips, text on tiles and on the accent |
| Accent | `#FFCB2E` | Primary action, selection, focus on the table |

- Headings: Lilita One. Body: Figtree. Both through `next/font`.
- On screens below 1.5 dppx, text rendered at 24 px or below is never Lilita One: its i and l lose their shapes. Use bold Figtree at the same size. This includes text that grows with its tile, which changes font where it passes 24 px. The only exception is the header name.
- From 1.5 dppx, at any width, names and headings are Lilita One at any size where they read clearly: role, project and company names, years, technologies on the tiles, capabilities and featured certificates. Buttons, hints and the small certificate tiles stay in Figtree.
- Contrast on the table: text 7.01, tile 7.78, accent 5.21. On the second table: text 8.96, tile 9.94, accent 6.66. Pip on tile 15.70, pip on accent 10.52.
- Since 2.1.1 the blue is less saturated, the text has its own white, softer than the tiles, and the home page has two tones. Hero, Experience, The game, About and Contact lie on the table; Projects, Skills, Certificates and The next move, on the second one (`.second-tone`). The tone goes to both edges of the screen, with no lines or cards. Inside it `--color-table` and `--color-table-shade` are its own, so nothing on it has to know where it is. Inner pages have only the table.
- Never use accent on a tile (1.49) or pip on the table (2.02).
- Focus rings: a ring drawn outside a tile sits on the table, so it is accent, with a small table-colored gap between tile and ring. Pip color is only for rings drawn inside a tile.
- Pips mean technologies (Projects and the game), years (Experience) or, only in Skills, professional capabilities. No other tile has pips. The third meaning was approved for "The chain" on 2026-12-26 and does not change the other two: the tile of a project is not the same in Projects and in Skills.
- Approved exception: the 404 page, where a 4-0 tile and a crooked one that starts with 4 read as "404". The ring in the Apple icon and the Open Graph image is the hero ring, so its pips are still technologies.
- The shadow a tile casts is a translucent dark color (`--color-cast-shadow`), never an opaque one: pips and text under it stay visible. On the empty table it gives `#1C396C`, and on the second one `#132E5E`: the shade of each. The cream edge and the dark base of a tile are opaque. Two shadows never add up to a darker patch.
- The dominoes are the one bold element. Everything around them stays quiet.
- Tiles feel physical: weight, snap, a short settle. Motion only responds to user actions, uses CSS only, and respects `prefers-reduced-motion`.
- Two approved exceptions to "motion only responds to user actions": the ring entrance in the hero, and the tiles of projects, jobs and the featured certificates, played as the visitor scrolls. Nothing else moves on its own or on scroll.
- The language switcher is one small tile, EN | ES, with no pips. A dark mark (`#14213D`, cream text) is on the current language, never accent. Screen readers get "EN English" and "ES Español".
- The bar is part of the table at the top of the page. Once the page scrolls, it is a strip of felt (`--color-table-shade`) with a pip-colored edge, solid and without blur. It fills with the scroll itself, without scripts.
- The menu button of small screens is a tile of the same height, with an icon of three lying tiles that turn into a cross. It has no pips. Neither the switcher nor the menu button moves when pressed.
- The menu is a hand: its seven sections are seven blank tiles on felt, dealt one after another when it opens.
- No sound.
- Avoid: gradients, glassmorphism, identical rounded cards, scroll fade-ins, all-caps labels above headings, decorative icons. The drawing in About is the one approved illustration.

## Page order
Hero, Projects, Experience, Skills (the master tile), The game, Certificates, About, The next move, Contact. Since 2.1 the game goes after Skills, so experience and its evidence are together.

On phones, below 48rem, the home page keeps 7rem between sections, 4rem between projects and 3rem between jobs. The rule is one block at the end of `app/globals.css`, and Skills has its own in `app/master-tile.css`. The next move and Contact keep the same 7rem, measured from the flag of About. What is between two sections is shared by both sides of the edge between their tones. On phones that edge goes under the flag, never through it. In Spanish, at 375 px, the whole page is 15,206 px without the footer, and 15,244 px since 2.1.1, for the tile for recruiters. That figure is a reference to notice a regression, not a limit: when it grows, the reason is written down.

Inner pages have no hero. Their header shows the name from the start, their links lead to the sections of the home page, and their own rules are in `app/inner-page.css`. They are `/certifications`, the case studies, `/behind` with the pages that hang from it, and `/recruiter`. All of them start with the same underlined link back, at the same height. Only `/recruiter` has it higher, so its first screen has the contact links.

A link that is always underlined answers with a thicker line, from the base styles. Those with a color or a body of their own have their own answer.

## Hero: the ring
Name, role, tagline, and the actions "View projects", CV and contact. Next to them, the four project tiles close a 3x3 square, and each tile links to its project. The role stays "Software Developer"; the tagline opens with the frontend specialty, in bold, and then says the backend.

The line of 2.1, "Every piece has a purpose" / "Cada pieza tiene un propósito", is in the center of the ring, so the four pieces close around it. Pointing at a tile, or focusing it, changes the line for the purpose of that project and, where they fit, the technologies of its pips. The line appears nowhere else.

From 64rem, the hero fills the first screen with the ring centered under the header, so the projects title never peeks in below it.

```
 3  5 | 5      Forma          3-5  top
------+        ReadStack      5-4  right
 3 |    4      Devengo        4-6  bottom
   +------     VerificaMente  6-3  left
 6 | 6  4
```

Availability is an empty place on the table, with a dashed edge, that links to Contact. On hover, focus or press, a blank tile that says "Let's talk" / "Hablemos" drops into it. It never uses the accent, which belongs to "View projects".

### Ring entrance
- On first load the four tiles drop one after another and close the ring, in the order above. It takes about one second.
- Each tile falls fast, sinks a little and settles. It does not bounce.
- Once per visit (`sessionStorage`). Never when scrolling back up, switching language or reloading.
- Name, role and buttons are visible and usable from the first frame, and no falling tile covers them. The links are in place from the start, so tiles are clickable while they move.
- The finished ring is shown with `prefers-reduced-motion`, without JavaScript, or if the page was painted before the script ran (very slow connections).
- The animation is CSS. A short inline script at the end of the body only marks the ring. Further up it would delay the LCP and shift the layout.

## Projects
- Pips are technologies: 6 = TypeScript, 3 = React, 5 = Express, 4 = Zod.
- Order: Forma (3-5) > ReadStack (5-4) > Devengo (4-6) > VerificaMente (6-3).
- Each number joins two projects that both use it: 5 Forma and ReadStack, 4 ReadStack and Devengo, 6 Devengo and VerificaMente, 3 VerificaMente and Forma.
- VerificaMente is an academic prototype. Automatic verification is not public, so never present it as available. No medical claims and no implied INTEC endorsement.
- José directed the development of VerificaMente with AI assistants, for a course project of INTEC students. He did not study at INTEC, so nothing on the site may imply it.
- The technology name is printed on each half of the tile.
- Every project shows its tile, screenshot, description, stack, demo and repo without any interaction.
- Each screenshot is on the face of a large tile with no pips, with the stack printed below it. The screenshot opens the demo. Pointing at it or at the demo button lifts the tile, and pressing either pushes it down. For keyboards and screen readers there is one link, the demo button.
- Screenshots are always whole, inside the margins and with the same corner radius. Phones (below 640 px) get their own capture of the demo, taken at 390x488, 3x, in light mode, and download only that one. A project without a phone capture shows its wide one, whole.

### Playing the chain
- As the place of each tile enters the screen, the tile is played: it comes from a short distance, lands touching the previous one and settles. Same weight as the ring entrance, 400 ms, no bouncing.
- Order: Forma, ReadStack, Devengo, VerificaMente, and the repeated Forma tile closes the chain. That last one hits a little harder: it pushes the tile it touches, and both settle together.
- On mobile and tablet, the next tile slides in from the edge of the screen and joins the tile of the current project.
- Only tiles move. Titles, text, screenshots and buttons are always visible, and no moving tile covers them.
- It is not tied to the scroll position: once started, a tile finishes on its own.
- Once per visit (`sessionStorage`), and never when scrolling back up. Tiles already passed by a fast scroll, an anchor link, a reload or a language switch are simply in place.
- The finished chain is shown with `prefers-reduced-motion`, without JavaScript, or if the page was painted before the script ran. A tile that was already painted is never hidden.
- The animation is CSS. A short inline script marks the tiles, with one small `IntersectionObserver`, the only one allowed on the site.

### Case studies
`/projects/<project>` tells how a project was built. A project has a sitemap entry and a "How it was built" link only when its case is in `data/caseStudies.ts`, and each case has its own folder in `app/[locale]/projects/`. They are static segments and not a `[slug]`, so the whole case is in the shell of its page and any other address is a real 404.

- Two surfaces with one meaning each. A tile is what opens or continues: the product, its pips, the next project. Paper is what is read: square corners, ruled lines and no pips, like the score sheet in About.
- Sections in a row on paper are one sheet. What the case wants to be remembered for goes straight on the table, drawn large.
- The opening is the product: name, need, demo, code, a whole capture on a large tile, and the tile of the project lying against it. On phones the pips are left out and the capture is a phone one.
- Every technical claim has its files next to it, on the margin of the sheet, linked at a fixed commit. The commit and its date are at the top.
- Each decision says what it costs, and every case has its limits.
- Figures are drawn for one case, with real data of the product, and are also a table or a list for screen readers. The accent marks one kind of thing in a drawing on the table, never on paper: the net pay in Devengo, the only copy of the book in ReadStack, the part that works in Forma, the word that decides in VerificaMente.
- A figure that was measured comes from `data/metrics.ts`. In the margin it is a link to its place in `/behind/numbers`. A block of kind `metrics` also shows what it says and what it leaves out, and is only for the figure that the section depends on.
- Captures use made-up data and say so.
- The page closes with the chain: the tile of the project touches the next one. Its link goes to the case of that project, or to its place on the home page while it has none.
- Nothing moves. The index stays beside the text from 64rem and is two columns above it below that.
- In a flow, an arrow joins a zone with the one above. Two paths that do not touch are zones `apart`, without the arrow, and a dashed border means optional or turned off.
- Rules in `app/case-study.css`. No client components.
- To add a case:
  1. Write `data/cases/<project>.ts`, with the commit it was read at, and add it to `data/caseStudies.ts`. The home page, the sitemap and the chain follow from there.
  2. Copy a folder of `app/[locale]/projects/` and change the project in its two files.
  3. Put its captures, wide and phone, in `public/projects/cases/`.
  4. Give it its own order of sections and its own figure: an id in `CaseFigureId`, a component in `CaseFigure`, its styles, and its labels in `caseStudy` of both message files. Compare two sides with `CaseCompare`.
  5. Test its figures in `tests/caseStudies.test.mts`. The general rules already run for every case.

### Behind the portfolio
`/behind` says how this site is made, and its opening is a tile face down. The link to it is in the footer of every page. It has five sections, and the index at the top names them: how it is built (`#site`), who decides (`#method`), engineering in numbers (`#numbers`), the lab (`#lab`) and the engineering notes (`#notes`).

- Three surfaces with one meaning each. Paper is what is read, a tile is what opens or continues, and the felt, darker than the table, is where one plays: only the lab has it.
- "How it is built" only lists what cannot be published by mistake, and each rule names its file. A new rule goes in `data/behind.ts` after breaking it on purpose and seeing where it stops.
- "Who decides" has the words that José approved. It is about this site. His jobs and the 2024 version of ReadStack are his own code, and the section says so.
- The numbers, each experiment and each note have a page of their own. `/behind` shows what each one is about, and keeps the anchor of every project and figure, so old addresses still lead somewhere.
- Links to the code of this site go to the published version, tag `v2.1.1`, through `lib/code.ts`. They answer 404 until that tag is pushed, and a new version changes the tag there.
- Rules in `app/behind.css`, which its inner pages share.

#### The lab
- An experiment is about a real piece of the site and answers one question. It always has "How it works", "What it does not say" and "The code", on one sheet of paper.
- It uses the code of the site, or a test compares it with what the site shows.
- It works with the keyboard, says its results in text, and moves only when it is asked to, never under `prefers-reduced-motion`. Without JavaScript nothing looks playable, and the explanation and the results stay.
- "Every game" plays all the games of a deal with the rules of The game. It is about the game of this portfolio, not about traditional dominoes, and its texts say so. It counts possible games, never odds, and a deal that meets the three conditions is not called fair. The random deals run in short slices, so the page keeps answering, and a seed repeats them.
- "Chain fall" works out the angles of the name at the end of every page. It is geometry and says so: not a physical simulation. If the sizes in `.closing-name` change, its test fails until the angles of `ClosingName` do too. The row and the text of its state have a fixed room for any name and size, so the controls never move while someone types: the tiles adapt to that room.
- To add an experiment:
  1. Its logic goes in `lib/lab/`, without React, and its texts in `data/experiments.ts`.
  2. Its drawing goes in `ExperimentDrawing` and its bench in a component. The id goes in `ExperimentId`.
  3. Copy a folder of `app/[locale]/behind/lab/` and change the id in its page.
  4. Test its results in `tests/lab.test.mts`. `tests/behind.test.mts` already checks its texts and its files.

#### The notes
- A note is a problem of this site, the decision, its code and what it cost. It says what the site does, never who thought of it, and nothing about José that he has not said.
- The code is an exact piece of a file. When the file changes, the test fails until the note does too.
- What is worth remembering goes straight on the table, drawn large, as in the cases.
- To add a note, write it in `data/notes.ts`, copy a folder of `app/[locale]/behind/notes/` and change the id in its page. Rules in `app/note.css`.

#### Engineering in numbers
`/behind/numbers` has every measured figure. Each project and each figure has its own anchor.

- A figure has two ends, like a tile: what it says and what it leaves out. They are always together, on paper, with a thick line between them and no pips.
- Each project has one drawing on the table, made with its own data: the poses of Forma, the routes of ReadStack at each side of a door, the code of Devengo in squares (a bigger block is more code, and the caption says so), and the claims of VerificaMente as lines of text. The accent is always what the main figure leaves out, and it is also hollow, dashed or apart.
- The projects are not compared. There are no totals, rankings, counters that go up, or marks out of a hundred, and an absence is told like any other figure.
- The date and the version are written once for each sheet, and next to each figure when they are not the same. The sources go below it, and "How to repeat it" opens the commands with `<details>`, without JavaScript.
- Nothing moves. Rules in `app/numbers.css` and, for the sheet that the cases share, `app/metrics.css`. No client components.
- To add a figure:
  1. Measure it at a fixed commit, twice if it comes from running something, and write it in `data/metrics.ts` with what it leaves out. Keep apart what was measured now (`value`) and what the continuous integration of the project said (`ciRun`).
  2. Put it in the story of its project in `data/metricStories.ts`. A new project needs a story of its own, and the drawing is optional: an id in `MetricFigureId` and a component in `MetricFigure`.
  3. If its case needs it, name it in the `metrics` of a paragraph or a point.
  4. `tests/metrics.test.mts` checks the rest: languages, dates, versions, sums, and that drawings and cases agree with the registry.

### For recruiters
`/recruiter` answers who José is, what he has done and how to reach him in 30 seconds. It is a page to share, never a mode of the home page.

- It is one sheet of paper on the table, and the same sheet is the one printed. What is read is on the paper. The CV, in accent, and the email are the only two tiles, on the table: beside the sheet and always in sight from 64rem, and under the introduction below that.
- No pips, no game, no client components, and nothing moves but the two tiles when they are used.
- The facts come from the other files of `data/`, through `lib/recruiter.ts`. A job is told by the first capability it proves, and a project by the opening of its description and by the role in its case. `data/recruiter.ts` only selects.
- Projects do not follow the chain: ReadStack goes first, because José wrote its first version. Each one says who wrote the code, and links to its case and not to its demo, so the notes about the demo are read first.
- Every technology of the list has to be backed by code that José wrote. A test checks it.
- It never says work mode, time zone, salary or work permit, unless José provides them.
- On paper: one page in A4 and in Letter, no text under 9 pt, white background, addresses in writing, and no navigation. Rules at the end of `app/recruiter.css`. After adding a job or a project, print it again in both languages.
- The way in is "For recruiters" / "Para reclutadores", in the hero and in the footer. In the hero it is a long ivory tile under CV and contact, as wide as the hand, with a dark end and an arrow, because it leads to another page. It is never accent, which is for "View projects". On large screens the hand grows into the room under the first name, so the hero keeps its height. On phones it adds 38 px, and the availability, wide and low, stays right below.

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
- The tiles are played as the visitor scrolls, under the rules of "Playing the chain". Each one comes from below. The printed years and the text stay still.
- The key phrase of a highlight is in bold. It is an exact piece of its text in `data/`, never new wording.
- The first highlight is the main contribution, and it is larger than the rest.
- Each job ends with its technologies, after the work they back and apart from it. Since 2.1.1 they are the labels of Skills: a thin border, with no fill, shadow, underline or answer to the pointer, because they are read and not pressed. On wide screens a row is one tile and a half tall, so the tile is 10.5rem: with a smaller one the labels reach the next job. They come from the evidence in `data/skills.ts`, never typed by hand. A tool that only ran there is not in the line: Node.js in K3D.
- On phones and tablets (below 78rem) the text of a job is taller than its tile, so the tiles can't touch and nothing pretends they do. Each job is one block: its tile and years next to company, role, dates and place. The highlights go below on phones and beside the tile, under those details, from 768 px. The description is never apart from its job. The game stays in the pips, in the doubles laid crosswise and in the year that ends one tile and starts the next. The corner is only for the chain on larger screens.

## The game
- A square domino table seen from above, the same from its four sides: a wooden rim mixed from `--color-tile-side` and `--color-accent-side`, with mitred corners, a groove on each side and a cup hole on each corner, around a felt in the table shade. The near side is the visitor's, and has an accent tray while it is their turn.
- Tiles face the player of their side, as on a real table. Only the visitor's tiles are shown, lying down, and the ones that do not fit yet are dimmed. The others stand in their groove and only their edge is seen until they are played.
- It is the double-six set: 28 tiles, seven for each side. Each half is a technology: 0 Next.js, 1 CSS3, 2 JavaScript, 3 React, 4 Zod, 5 Express, 6 TypeScript. Each tile is two technologies used together in one project or job, and a double is one technology used there. The nine projects and jobs have up to four tiles each, and the projects keep the one they have in Projects. They are in `data/table.ts`, and the build fails if `data/` does not back one.
- Real rules: the double six opens, a tile fits where the ends match, the turn goes around the table, a side with nothing to play passes, and the first one without tiles wins. The visitor always has the double six, so nothing moves before they play.
- The table answers each tile of the visitor: the other three sides play one after another. A timer only passes the turn from one side to the next: tiles, score sheet and tray go together, and the visitor's tiles are dimmed and can't be played until the turn comes back. They play their doubles first, then the tile with the most pips.
- The deals are fixed and "New game" goes to the next one. In all of them, whatever is played, the game is never blocked, the visitor can win, and the chain stays on the felt without touching itself. A new deal, or a change in the rules or in `lib/tableLayout.ts`, means checking that again: `tests/lab.test.mts` plays every game of the four.
- The table is a drawing for pointers, hidden from screen readers. Beside it, the visitor's tiles are real buttons with their technologies and names. The game is scored on the same paper as the sheet in About: a row for each side, with what it just played, a link to that project or job, and the tiles it has left. The row of the winner turns accent. The finished game lists the whole chain.
- The felt has a print about José: the Dominican Republic with the cross of its flag, a palm, a code window, a dumbbell, and the tambora and güira of merengue. It uses only the blues of the table, so the tiles stay the bold element, and accent keeps meaning the turn and the last tile. It has no round dots, which would read as pips. A long chain can cover part of it. It is still and hidden from screen readers.
- It is optional: everything in it is also in Projects, Experience and Skills.

## Skills: "What I can do" / "Lo que sé hacer"
The master tile of 2.1, in the form of a chain. It keeps the anchor `#skills` and the word "Skills" in the menu.

### The chain
- Each tile is a job or a project, and each number a professional capability: 1 Redesign internal systems, 2 Protect access, 3 Join interface, API, and data, 4 Build interfaces, 5 Check the result, 6 Direct products with AI. Two tiles touch because both prove the same one. A place that proves only one is a double.
- The names of the capabilities hold their halves with a bracket, so the relations are read without pressing anything. From 78rem the chain is a row, and below it a column with the capabilities on one side and the places on the other.
- A solid tile is "Implementación propia" / "Implemented by me". A hollow one is "Implementación con IA" / "Implemented with AI": a project José directed, with the code written by AI assistants. The key says it in words. ReadStack is two tiles: what he wrote in 2024 and its renewal of 2026.
- Picking a capability, a tile or a technology marks what it is related to, and one text below gives the facts. The mark on a tile is dark, never accent. On the table it is accent, and also underlined, so it does not depend on color.
- A tile has two ends, and a place can prove more: ReadStack 2024 proves three. The third is written under its name, its name is marked with the others, and the text has all of them.
- Nothing moves on its own.

### The data
- `data/capabilities.ts` has the relations, all of them: a capability, its facts and the place of each one. A fact only says what José did there.
- `data/capabilityChain.ts` only has the drawing: which capability each number is, and the order of the tiles. `lib/capabilityChain.ts` works out the positions, and the build fails if a tile does not fit or has a number that its place does not prove.
- A place (`lib/places.ts`) is a job or a version of a project. Who wrote the code is a fact of the place (`kind` in `experience.ts`, `versions` in `projects.ts`), and it is not repeated in any other file.
- The way back, from a place or a technology to its capabilities, is always computed.
- Only what José did himself proves the first four capabilities. A project whose code was written by AI assistants can prove "Check the result" and "Direct products with AI".

### Adding a job, a project or a capability
1. Add the job or project as always, with its `kind` or its `versions`.
2. Add its id to the technologies it backs, in `data/skills.ts`, and its facts to the capabilities it proves.
3. Give it a tile in `data/capabilityChain.ts`, or add it to `withoutTile`: its evidence is on the page either way. The tests ask for one of the two.
4. Check the drawing at 375, 768, 1248 and 1440 px. What may need a change:
   - The chain is 13 halves long. It resizes itself, but from about 15 halves the names of the tiles need a shorter text, a smaller size or a second row. On phones each half adds 40 px of height.
   - Two tiles only touch if they share a number. A place that shares none with its neighbors needs another order, or a side of a double. Today only the last double has tiles on its sides, one on each.
   - A seventh capability needs the blank half (0) or a double-nine set, and a name with room for it. Up to six, nothing else changes.

### Technologies
- 42 in five groups, one group at a time: Frontend, Backend and data, Tools, Testing, AI tools. From 64rem the first one starts open. Below it, all start closed.
- Each one shows where it was used, by the kind of contribution. The text is the answer of the chain, never another panel.
- Without scripts nothing can be picked, so nothing looks or says that it is: the buttons are disabled, the six capabilities are read in order, and each group opens with the evidence of its technologies.
- Evidence must be stated in `data/`, with these approved additions and nothing else inferred:
  - The four projects also back JavaScript, HTML5, CSS3, Git and GitHub: they are web apps, TypeScript builds on JavaScript, and their code is on GitHub. These are not added to the project stack lists.
  - K3D Technology also backs React.js, because it used Next.js.
  - Each job also backs the technologies listed for it on José's LinkedIn profile. Practices and areas listed there (testing, TDD, OWASP, responsive design, teamwork, front-end and back-end development) are not skills here.
  - Both versions of ReadStack back the technologies of the project. Its version of 2024 already had them, except PostgreSQL.
- Confirmed by José on 2026-12-26:
  - K3D Technology ran Node.js to develop and run Next.js. He did not write backend code there, so it is shown as "environment only" and backs nothing.
  - He wrote Java and Angular at Cevaldom.
- Not VerificaMente for Tailwind CSS: it imports it but is styled almost entirely with its own CSS.
- The testing tools (Vitest, Playwright, axe-core) belong to Devengo and VerificaMente, whose code and tests were written by AI assistants. They are never shown as tests that José wrote.
- Claude Code is only backed by Forma. Five have no evidence to link, and are plain text: Bootstrap, Cursor, GitHub Copilot, OpenCode and Codex.
- The Google AI certificate backs the capability "Direct products with AI", and nothing else: no technology, and not the AI tools.

## Certificates: the boneyard
- Certificate tiles have no pips. Face up they show title, platform and year.
- There are 39 certificates. The home page has the 6 featured ones, face up, and a row of tiles face down that leads to `/certifications`. That page has all of them: the 6 start face up and the other 33 face down.
- Featured: Introduction to Front-End Development, which is the largest, Google AI Professional Certificate, OWASP API Top 10, Programming with JavaScript, JavaScript Engine (V8) and the browser, and Web Design with CSS Grid and Flexbox.
- Google AI is one certificate, not eight. It covers applying AI to research, communication, data analysis and app building. Never present it as machine learning or AI engineering.
- The featured ones drop on the table as the visitor scrolls, under the rules of "Playing the chain". The ones face down stay still: they only turn over when asked to.
- On `/certifications`: filters by platform and area, plus "flip all". From 768 px each platform has its logo before its name, in the color of the text. On phones the filter is the native picker, which takes no drawings. The empty state is designed.
- Screen readers always get the title, whichever side is up.
- Details show the image and the credential link. The two Alura Latam certificates have no link, only the image. Never render `credentialId` or `linkedinCredentialId`.

## About
Summary, how José works, languages and education, with no tiles to play: it is the rest after the certificates.

- "How I work" has four short facts, not opinions or technologies. Each one can be checked in a project, and the names of the projects are links to them. The one about AI assistants only says who directs the work, and links to `/behind#method`, which has the details.

- A score sheet sums up years of experience, projects, jobs and certificates. Every figure is counted from `data/`, never typed by hand. It is paper, not a tile: square corners, ruled lines, no pips.
- Around it, the table seen from above: a hand that holds the sheet, another that plays a tile, a coffee and a pencil. It is a still, flat drawing in the palette, hidden from screen readers. Its tiles are face down, so no pip is left without a meaning. The only other illustration on the site is the table of the game, with its print. The pencil is left out on phones.
- On the same table, a small flag of the Dominican Republic on a stick, drawn with CSS, beside the line that says José is from there. The line is real text, from `profile.origin`; the flag is hidden from screen readers. It says where he is from, never a city or where he works.
- The flag keeps its own blue `#002D62` and red `#CE1126`, the only colors outside the palette in the interface, and used only there. Its proportions are 2 by 3, with a cross as wide as a fifth of the height, and it has no coat of arms, like the flag for civil use.
- It takes room that the scene already had and adds no height: below the coffee on phones, above the tiles on tablets, and under the sheet from 78rem.

## The next move
What José wants next, professionally and personally, in his own words. A chain has two open ends, so there are two: two tiles face down come in from the sides, and the edge of the screen cuts them off. It has no pips, no links and no motion, and it is quieter than Contact, which goes right after it. The texts are in `data/nextMove.ts`: never a promise or a date. Rules in `app/next-move.css`.

## Contact: "Your turn" / "Te toca jugar"
A blank tile, with no pips, copies the email, with copied and error states. The email is also visible as a link, next to LinkedIn, GitHub and the CV.

- The tile lies crooked next to its empty place on the table. Copying plays it: it drops into place and turns accent. If the copy fails, it stays out, leaning the other way, and the address can be selected below it.
- When it drops in, "¡Capicúa!" (the winning tile that fits both ends) is called out in accent, in the room the tile leaves above its place. It is decorative and hidden from screen readers, which get the copied status.
- The result stays until the tile is pressed again. Nothing moves on a timer.
- The page closes with "José Mota" whole, from margin to margin, inside the footer: one standing tile per letter, with no pips. The row is a single button. Pressing it knocks the tiles over in a chain, each one resting on the next, and the edge of the screen cuts the last one off. Pressing it again stands them up. The letters are hidden from screen readers and the button says what it does.
- The name stands on a strip of felt, the same as the header's: the page opens and closes with it. The strip has the copyright and three links (`/behind`, `/recruiter` and back to top), and it is as wide as the name, not as the text of the page. On large screens the copyright is on the left and the links on the right.
- The link to the page being read is underlined, and says so to screen readers. It is `aria-current="page"`, written on the server: the footer is a slot, `app/[locale]/@footer/`, with a file for each page it links to and a default one for the rest. The links of the site load the page again. If one ever changes it without loading, a slot keeps the footer of the page before, so that has to be solved first.

## 404, icons and Open Graph
- The 404 follows the locale that `proxy.ts` puts in the request, so it is rendered per request. Its last tile is cut by the right edge of the screen.
- The browser icon is the ring without pips, drawn on a 16 px grid. The Apple icon and the Open Graph image use the full ring.
- Each case study has its own Open Graph image, with its purpose, its name and its tile.
- The Open Graph images read `assets/LilitaOne-Regular.ttf` (OFL license), because `next/font` does not reach generated images.

## Quality bar
- Mobile is designed on its own terms, not a shrunken desktop.
- Every state is designed: hover, focus, active, empty, error, copied.
- Full keyboard and screen reader support, WCAG AA contrast.
- English and Spanish both read naturally and fit the layout.
- Lighthouse 95+ in all categories on a production build.
- Strict TypeScript, small components, content separate from UI.
- Before finishing a UI phase, view it at 375, 768 and 1440 px, critique it and fix the weakest parts.
- Never claim a check passed unless it ran.
- Letters twice as large, with the setting of the browser and not with zoom: nothing overflows or gets cut from 320 px. The margins of a phone are `--gutter`, and a large size has a limit in `vw` that is not reached with the usual letters. `@media (width < 20rem)` is only for this case, because every phone from 320 px has at least 20rem at the usual size. There, what goes side by side goes one under the other, and the chain of Skills is two lists. The letters of the header and of the largest titles grow less than twice.
- The security headers are in `next.config.ts`. The policy only lets the site load its own files, and it has no nonce, because a nonce would render every page per request. A new source, such as a font, an image or a script of another site, has to be added there. The CVs go without the policy, so any viewer opens them.
- Playwright, axe and Lighthouse run through `pnpm dlx`. They are not project dependencies.
