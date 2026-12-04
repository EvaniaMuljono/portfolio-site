# evaniamuljono.com

My personal site, rebuilt as a product. I'm a STEM MBA candidate at Santa Clara University (2027) with three years in diagnostics, from production to R&D (FDA 510(k), CLIA validation), moving into biotech product management.

**Live site:** [evaniamuljono.com](https://www.evaniamuljono.com)

I'm not a software engineer. I ran this the way I'd run any product: I defined the user and the problem, set the direction, reviewed every version and made the calls. AI tools (Claude, Claude Code and Cowork) wrote and shipped the code.

## The problem

My first site looked good but didn't do its job. A recruiter landing on it couldn't tell in 30 seconds who I am, what I've done or why it matters for a product role. It read like a document, the work was described as duties instead of results, and there was no clear next step.

## Users and success criteria

- **Primary user:** recruiters and hiring managers for biotech and health tech product roles, scanning on a laptop or phone in under a minute
- **Success looks like:** they understand my positioning ("From data into business decisions"), see proof behind it and reach out

## How I built it

1. **Moodboard first.** Bold colors, geometric shapes inspired by biology (diamonds, triangles, squares, squiggles) and condensed poster type, so the site feels memorable without losing professionalism.
2. **Concepts, then pick one.** Compared several design directions as clickable prototypes before writing any production code.
3. **A shape key that carries meaning.** Every shape stands for a skill: diamond = regulatory and validation, triangle = strategy and analysis, square = execution, squiggle = people. Work tiles and the career timeline are tagged with the shapes they used, so the visuals double as a skills map.
4. **Ship small, review, repeat.** Each change goes to a preview link on Vercel, I review it on desktop and phone, then decide what to keep.

## What changed because of feedback

| What I noticed | Decision |
|---|---|
| Shapes looked too perfect and AI-generated | Hand-cut edges, grain and soft shading |
| The page felt too big, too much scrolling | Compact sizing so each section fits about one screen |
| Too text heavy for a design meant to be visual | Cut copy to short labels and one-liners, moved detail into color blocks |
| A decorative rotating shape added no value | Replaced it with my headshot |
| "Shipped an AI voice agent" overstated my role (I integrated it) | Rewrote it as an integration aimed at website conversion |
| "360 review" might confuse recruiters, but removing it hurt credibility | Kept the label and added plain language: rated by my manager and 4 coworkers |
| Claims needed proof | Added real quotes from my 360 leadership review and Luma attendance stats for programs I ran |

## What's on the site

Hero and positioning, shape key, experience and education, a 30-second fact sheet, selected work with case files, peer review, programs I ran as GWiB co-president, research, a scroll-driven career path, values, and a contact form that sends straight to my inbox.

## Tech

- React 18 + TypeScript, built with Vite
- Plain CSS for the current design (`src/styles/specimen.css`)
- Hosted on Vercel, with a preview link for every change before it goes live
- Contact form via Web3Forms
- Built with Claude, Claude Code (in VS Code) and Cowork; version control on GitHub

## Run it locally

```bash
npm install
npm run dev      # dev server at http://localhost:8080
npm run build    # production build
```

## Structure

```
src/
  pages/Index.tsx         # page order
  components/specimen/    # one file per section of the current design
  styles/specimen.css     # all styles for the current design
public/                   # photos and case study PDFs
CHANGELOG.md              # what changed, why, and when
```
