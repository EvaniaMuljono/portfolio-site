# Portfolio Project

## Overview
Personal portfolio website for Evania Muljono, built with React + TypeScript + Vite.

## Tech Stack
- **Framework**: React 18 with TypeScript
- **Build tool**: Vite
- **Styling**: Tailwind CSS + shadcn/ui (Radix UI primitives)
- **Routing**: React Router DOM v6
- **Animations**: Framer Motion
- **State/Data**: TanStack React Query
- **Testing**: Vitest + Testing Library

## Project Structure
```
src/
  pages/          # Route-level pages (Index, NotFound)
  components/     # Portfolio sections + shadcn/ui components
    specimen/     # Current site (Specimen redesign): one file per section
    ui/           # shadcn/ui component library
  styles/
    specimen.css  # All styles for the current design (plain CSS, loaded after index.css)
  hooks/          # Custom React hooks
  lib/            # Utilities (utils.ts with cn())
  assets/         # Images (hero-bg.jpg, portrait.jpg)
public/           # Static assets (PDFs, images)
```

## Portfolio Sections (in order)
Rendered by `src/pages/Index.tsx` from `src/components/specimen/`:
1. `SiteNav` — navigation
2. `SpecimenHero` — headline ("From data into business decisions") + headshot framed by the four key shapes
3. `ShapeKey` — legend for the four shapes
4. `PeerReview` — real quotes from people Eva worked with, as open colored pull quotes (no boxes); shared attribution shown once (add them to `REVIEWS` in `PeerReview.tsx`; never invent quotes)
5. `AboutIntro` — experience and education as two color blocks
6. `FactSheet` — 30-second summary in color blocks
7. `WorkMosaic` — project tiles (art built from the shape key, moves on hover); "Case file" opens the full write-up over the tile; `link` makes a whole tile clickable
7b. `GwibPrograms` — programs Eva ran as GWiB co-president, with Luma links, RSVPs, check-ins and survey results (real numbers only), plus one captioned photo per event under the cards
8. `ResearchSection` — the two undergraduate papers
9. `PathSection` — short vision story and line, career ribbon (words move with scroll), timeline, photo figures (Lin-Zhi team, Chewsy pitch, GWiB board)
10. ~~`ValuesSection`~~ — removed from the page Dec 2026 (file kept)
11. `CurrentlySection` — reading, learning, eating, building
12. `ContactSection` + `SiteFooter` (résumé download: `public/Evania_Muljono_Resume.pdf`); `ContactForm` inside it sends messages to Eva's inbox via Web3Forms (paste the access key into `WEB3FORMS_KEY`; without a key it opens the visitor's email app)

Photos are web-sized copies in `public/photos/` (originals in `src/assets/` and the Professional Pic folder).
`ShapeSprite` holds every shared SVG shape, gradient and grain filter; render it once at the top of the page.
The older components (HeroSection, AboutSection, WorkSection, etc.) are no longer used on the page but are kept for reference.

## Design System (Specimen, Dec 2026)
- **Fonts** (Google Fonts, linked in `index.html`): Archivo condensed 850 for headlines (`.cond`), Plus Jakarta Sans for body, Martian Mono for labels (`.mono`)
- **Palette** (CSS variables in `specimen.css`): Magical Moonlight `--moon #F0EEEB`, Neverything `--ink #131818`, Ateneo Blue `--blue #003A6C`, Polar Drift `--polar #CCD5DA`, Sea Buckthorn `--buck #FFBF65`, Miami Coral `--coral #FD8973`, plus `--flame #F25C2A`, `--sky #7F9BDB`
- **Shape key** (every shape means one thing): diamond = regulatory/validation, triangle = strategy/analysis, square = building/execution, squiggle = people/customers
- **Texture**: grain overlay (`.grainy`), grainy gradients inside shapes are allowed, textured shapes use the `#rough` filter
- **Copy**: concise and customer-centered; no em dashes; CTA is "Reach out." (never "Let's connect")
- Keep sizing compact so each section fits on about one screen (Eva found the first version too big)
- Color over text: short labels and one-liners, no paragraphs (Eva found longer copy too text heavy)
- Buttons and tiles have square corners; no heavy shadows; mobile responsive always; respect `prefers-reduced-motion`
- Write new styles in `specimen.css` as plain CSS, not Tailwind utilities

## Common Commands
```bash
npm run dev       # Start dev server
npm run build     # Production build
npm run test      # Run tests
npm run lint      # ESLint
```

## Notes
- Path alias `@/` maps to `src/`
- shadcn/ui components live in `src/components/ui/` — do not hand-edit these
- PDFs and project covers are in `public/`

## Two Repos
- `EvaniaMuljono/portfolio` (private, this repo): where all work happens; Vercel deploys evaniamuljono.com from `main`
- `EvaniaMuljono/portfolio-site` (public showcase): never edit it directly. `.github/workflows/sync-public.yml` copies `main` there after every push, leaving out private files (the master resume .docx). Needs the `PUBLIC_REPO_TOKEN` secret

## Commit Rule
- Never add a "Co-Authored-By" line in commit messages. Just describe the change.

## Changelog Rule
- After every code change, always add an entry to `CHANGELOG.md` (Eva's standing instruction, Dec 2026: no need to ask)
- Changelog entries must include: **Description** (what changed), **Why** (reason), **Date**, and **Files changed**
- Safeguard: a git pre-push hook blocks any push whose commits change files without touching `CHANGELOG.md` (empty commits pass). Source: `scripts/pre-push`. After a fresh clone, install it with `cp scripts/pre-push .git/hooks/pre-push && chmod +x .git/hooks/pre-push`. Override only in an emergency: `git push --no-verify`
