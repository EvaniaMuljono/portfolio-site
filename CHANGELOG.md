# Changelog

All notable changes to this project are documented here.

## Entry Format

Each entry follows this structure:

- **Description**: What was changed
- **Why**: Reason for the change
- **Date**: When it was changed
- **Files changed**: List of affected files

---

<!-- Add new entries below this line, newest first -->

## 2026-12-26 (Round 4)

- **Description**: The public-repo sync now uses `actions/checkout@v5` instead of `@v4`.
- **Why**: GitHub warned that `@v4` runs on Node.js 20, which is being retired on its runners; `@v5` runs on Node.js 24
- **Date**: 2026-12-26
- **Files changed**: `.github/workflows/sync-public.yml`, `CHANGELOG.md`

## 2026-12-26 (Round 3)

- **Description**: Added a GitHub Action that copies this private repo's `main` branch to the public `portfolio-site` repo after every push, so changes are made and pushed once. Private files (the master resume .docx) and the workflow itself are left out. Documented the two-repo setup in `CLAUDE.md`.
- **Why**: Every change had to be made and pushed twice, and the copies could drift apart
- **Date**: 2026-12-26
- **Files changed**: `.github/workflows/sync-public.yml` (new), `CLAUDE.md`, `CHANGELOG.md`

## 2026-12-26 (Round 2)

- **Description**: Added a pre-push safeguard: pushing is blocked when the commits being pushed change files but none of them update `CHANGELOG.md`. Empty commits (like "Trigger Vercel build") still go through. Installed in `.git/hooks/pre-push`, with a tracked copy in `scripts/pre-push` and install steps in `CLAUDE.md`.
- **Why**: Changes from Dec 19 to 26 were pushed without changelog entries; Eva asked for a check on every push
- **Date**: 2026-12-26
- **Files changed**: `scripts/pre-push` (new), `CLAUDE.md`, `CHANGELOG.md`

## 2026-12-26

- **Description**: Experience adds Research Assistant to Prof. Michael Santoro at the Leavey School of Business (Sep 2025 to Apr 2026, strategy triangle). Path adds a two-sentence vision story ("I started in the lab...") and a clearer vision line: "Turning lab discoveries into products patients can use." Contact line now reads "Summer 2027 internships in biotech product and strategy, with an eye to full-time after I graduate. Bay Area." New photo row under the "Programs I ran" cards, one per event in card order: Personal Branding workshop with Jeanel Carlson (cropped above Eva's script), HPE Campus Tour (zoomed in on the group) and the GWiB x Women of SaaS event. The Women of SaaS card is relabeled "Keynote + panel" with "GWiB x Women of SaaS, Santa Clara University" under the title, since it was a joint event with a keynote and a panel. Path photos are now Fig. 4 Lin-Zhi team, Fig. 5 Pitching Chewsy (Eva's gut-healthy boba alternative) at the SCU Ciocca Center Pitch Lab, 2026, and Fig. 6 the GWiB board; the CampusConnect photo was removed.
- **Why**: The RA role was missing from the new site, recruiters need the "why" behind the move from lab to business, Eva's goal is a summer internship that converts to full-time, and real event photos show leadership better than words
- **Date**: 2026-12-26
- **Files changed**: `src/components/specimen/AboutIntro.tsx`, `src/components/specimen/PathSection.tsx`, `src/components/specimen/ContactSection.tsx`, `src/components/specimen/GwibPrograms.tsx`, `src/styles/specimen.css`, `public/photos/` (new: `personal-branding.jpg`, `hpe-tour.jpg`, `women-of-saas.jpg`, `gwib-board.jpg`, `boba-pitch.jpg`)

## 2026-12-23

- **Description**: Removed the Values section from the page (`ValuesSection.tsx` kept but not rendered). GPA updated to 3.87. Removed the "Ciocca Center grad advisor" line under the fact sheet. Fact sheet: 510(k) now reads "Dual-assay FDA 510(k) prep, pre-submission", and the "10/10 respect score" tile is replaced by "31 new members since I became co-president" (GWiB). GWiB rows (Experience and all three program cards) show the Execution square next to the People squiggle. "Your team" now shows all four skill shapes, both in the contact row (2x2 cluster with a gold outline) and in the career timeline's Next step. Path ribbon: the scroll text now ends where the ribbon is still on screen, so "Next: your team" is readable, and it finishes its travel by the time the ribbon nears the top of the screen (scroll direction unchanged after a brief test of the reverse).
- **Why**: Values were generic and the page was long; keep facts current and accurate (the 510(k) was not submitted before Eva left); GWiB work is execution as much as people work; the end of the ribbon text was cut off and moved too slowly
- **Date**: 2026-12-23
- **Files changed**: `src/pages/Index.tsx`, `src/components/specimen/FactSheet.tsx`, `src/components/specimen/AboutIntro.tsx`, `src/components/specimen/GwibPrograms.tsx`, `src/components/specimen/ContactSection.tsx`, `src/components/specimen/PathSection.tsx`, `src/styles/specimen.css`

## 2026-12-19 (Round 5)

- **Description**: People squiggle (`public/shapes/squiggle.png`) is back to the original tube squiggle path, redrawn with flat two-face shading and grain to match the pyramids. Work tile pyramids now split light and shadow along a slanted ridge (apex to about 61% of the base) instead of a 50/50 vertical split. OmicXHealth tile: each shape now has its own hover movement.
- **Why**: Eva preferred the original squiggle in the site's grainy, faceted style; the 50/50 split didn't read as a shadow; the OmicXHealth shapes all moved the same way
- **Date**: 2026-12-19
- **Files changed**: `public/shapes/squiggle.png`, `src/styles/specimen.css`

## 2026-12-19 (Round 4)

- **Description**: All shapes now use the 3D look of the shape key. Small icons in Experience, the fact sheet, the career timeline and the GWiB cards switched from flat to the textured, shaded versions. The art shapes in the Selected work and Research tiles got light and dark facets (triangles split into two faces, diamonds into four, squares beveled). The people squiggle is now Eva's wavy periwinkle watercolor brushstroke, used for the icon and in the work tile art.
- **Why**: Flat shapes below the shape key didn't match its 3D look; Eva preferred the new brushstroke squiggle
- **Date**: 2026-12-19
- **Files changed**: `public/shapes/squiggle.png`, `src/components/specimen/ShapeSprite.tsx`, `src/components/specimen/WorkMosaic.tsx`, `src/styles/specimen.css`

## 2026-12-19 (Round 3)

- **Description**: Swapped the people squiggle image for Eva's new blue watercolor brushstroke squiggle (`public/shapes/squiggle.png`) and adjusted its proportions in the icon set and the hero.
- **Why**: Eva preferred the watercolor brushstroke version
- **Date**: 2026-12-19
- **Files changed**: `public/shapes/squiggle.png`, `src/components/specimen/ShapeSprite.tsx`, `src/styles/specimen.css`

## 2026-12-19 (Round 2)

- **Description**: Replaced the people squiggle everywhere it appears as an icon (shape key, experience rows, tags, peer review, contact team shapes and the hero's floating squiggle) with Eva's textured periwinkle squiggle, cut out of its background and saved as `public/shapes/squiggle.png`.
- **Why**: Eva preferred this hand-textured squiggle over the drawn one
- **Date**: 2026-12-19
- **Files changed**: `public/shapes/squiggle.png` (new), `src/components/specimen/ShapeSprite.tsx`, `src/components/specimen/SpecimenHero.tsx`, `src/styles/specimen.css`

## 2026-12-19

- **Description**: "Programs I ran" cards now show the same two numbers for every event: RSVPs and check-in rate (Personal Branding 51 RSVPs, 55% checked in; HPE 35, 100%; Women of SaaS 135, 36%), with the check-in count in the short line below. Removed the workshop rating.
- **Why**: The stats were inconsistent across cards; one comparable metric per event is easier to read
- **Date**: 2026-12-19
- **Files changed**: `src/components/specimen/GwibPrograms.tsx`

## 2026-12-17

- **Description**: Added a downloadable resume (Résumé button in Reach out and in the top menu) and removed the "Email me" button, since the contact form now sends messages straight to Eva's inbox (her email address stays visible as text). Contact form connected to Web3Forms. Trifetch work tile now links to Eva's LinkedIn post about the internship. 510(k) fact now reads "Dual-assay FDA submission work". Removed the small triangle after the hero headline. Peer review moved above the Experience block and restyled as open, colored pull quotes with the shared 360° review credit shown once. "Programs I ran" cards rebuilt with one matching layout (two headline numbers, one short note, Luma link) and the survey quote moved below the cards.
- **Why**: Make it easy for recruiters to get the resume and reach Eva from any device, give proof behind the Trifetch work, keep claims accurate, and make the reviews and program stats easier to read
- **Date**: 2026-12-17
- **Files changed**: `src/components/specimen/` (`SpecimenHero.tsx`, `FactSheet.tsx`, `WorkMosaic.tsx`, `ContactSection.tsx`, `ContactForm.tsx`, `SiteNav.tsx`, `PeerReview.tsx`, `GwibPrograms.tsx`), `src/pages/Index.tsx`, `src/styles/specimen.css`, `public/Evania_Muljono_Resume.pdf` (new), `CLAUDE.md`

## 2026-12-04

- **Description**: Content accuracy and credibility pass, plus new ways to reach Eva. Hero caption now uses her full name and a headshot with more natural color. Experience block (renamed from Work) now shows Trifetch AI growth internship, Lin-Zhi International and GWiB co-presidency instead of the research assistant role. Trifetch voice agent described as an integration for website conversion (not "built" or "shipped"), with the result "21 inbound leads while live". 360 review stat and quotes keep the "360° review" label for credibility and explain it in plain language. Shape key square relabeled "Execution: Launches, operations". New contact form (Web3Forms) and GitHub button. New "Programs I ran" section with Luma links, RSVPs, check-ins and survey results for three GWiB programs, and 31 new members since Eva became co-president. README rewritten as a product case study. Fact-check against source documents: corrected the Forge Tool price multiple (2.1x to 2.8x unit cost instead of "2.4x margin"), Eva's roles (product lead, GTM lead, production to R&D), and dates for OmicXHealth (Nov 2025), ProSmile (2020) and the C. elegans paper (2021).
- **Why**: Every claim on the site should be accurate and backed by a source, recruiters need clear proof of leadership and impact, and visitors need an easy way to reach Eva
- **Date**: 2026-12-04
- **Files changed**: `src/components/specimen/` (`SpecimenHero.tsx`, `AboutIntro.tsx`, `FactSheet.tsx`, `WorkMosaic.tsx`, `PeerReview.tsx`, `ShapeKey.tsx`, `ResearchSection.tsx`, `ContactSection.tsx`, new: `ContactForm.tsx`, `GwibPrograms.tsx`), `src/pages/Index.tsx`, `src/styles/specimen.css`, `public/photos/eva-headshot.jpg`, `README.md`, `CLAUDE.md`

## 2026-12-03

- **Description**: Brought back all content from the previous site in the Specimen style (work roles and education, research papers, values, currently, vision) and added real photos (headshot, Lin-Zhi team, Idea Lab, presenting, volunteering, church). Made every section more compact and trimmed copy to short labels. New headline "From data into business decisions" with Eva's headshot in place of the rotating specimen. New Peer review section with three quotes from Eva's 360 leadership review, and a "10/10 respect, from all 5 reviewers" stat in the fact sheet (replacing "3 yrs in diagnostics", which is still in the hero).
- **Why**: Keep everything from the old site while making the new design feel less text heavy, more personal and easier to scan, and add outside validation from people Eva has worked with
- **Date**: 2026-12-03
- **Files changed**: `src/pages/Index.tsx`, `src/components/specimen/` (`SpecimenHero.tsx`, `FactSheet.tsx`, `WorkMosaic.tsx`, `PathSection.tsx`, `ContactSection.tsx`, `SiteNav.tsx`, new: `AboutIntro.tsx`, `PeerReview.tsx`, `ResearchSection.tsx`, `ValuesSection.tsx`, `CurrentlySection.tsx`), `src/styles/specimen.css`, `public/photos/` (new), `CLAUDE.md`

## 2026-12-01

- **Description**: Specimen redesign of the home page. New sections: hero with the "Fig. 1" specimen (blurred "as collected" vs sharp "as decided" behind glass), shape key, 30-second fact sheet, selected work tiles with hover-animated shapes and links to the case study PDFs, scroll-driven career ribbon with timeline, and a new contact block. New palette (Magical Moonlight, Neverything, Ateneo Blue, Polar Drift, Sea Buckthorn, Miami Coral), fonts (Archivo, Plus Jakarta Sans, Martian Mono) and grainy geometric shapes. Updated page title and description. Old section components are kept but no longer rendered.
- **Why**: Make the site bolder and more memorable while staying concise and recruiter-focused for biotech product management roles, using the new moodboard
- **Date**: 2026-12-01
- **Files changed**: `src/pages/Index.tsx`, `src/components/specimen/` (new: `ShapeSprite.tsx`, `SiteNav.tsx`, `SpecimenHero.tsx`, `ShapeKey.tsx`, `FactSheet.tsx`, `WorkMosaic.tsx`, `PathSection.tsx`, `ContactSection.tsx`), `src/styles/specimen.css` (new), `src/main.tsx`, `index.html`, `CLAUDE.md`

## 2026-04-02

- **Description**: Converted the three Values cards (People-Driven, Community, Stewardship) into 3D flip cards. Clicking a card flips it 180° on the Y-axis to reveal a full-bleed photo on the back; clicking again flips it back. Added keyboard accessibility and fixed card heights to prevent layout shift. Also added `assetsInclude` for uppercase `.JPG` files in Vite config.
- **Why**: Make the Values section more interactive and visually engaging by connecting each value to a real photo
- **Date**: 2026-04-02
- **Files changed**: `src/components/LeadershipSection.tsx`, `vite.config.ts`

## 2026-04-01

- **Description**: Redesigned Projects and Academic Research card layout — introduced a shared `ProjectCard` component with three zones: header (title, date, pill tags), deck preview band (clickable thumbnail, preview info, "Open" CTA), and 2×2 detail grid with rounded inner elements. Converted ResearchSection to a data-driven pattern. Removed old CardOverlay, icon headers, and inline card markup.
- **Why**: Match a new card design mockup with better visual hierarchy, clearer PDF preview interaction, and consistent structure across both sections
- **Date**: 2026-04-01
- **Files changed**: `src/components/ProjectCard.tsx` (new), `src/components/ExperienceSection.tsx`, `src/components/ResearchSection.tsx`

## 2026-03-29 (Round 3)

- **Description**: DNA helix visual improvements — added floating drop-shadow, SVG fade mask on ends, moved helix to its own sticky layer so it extends past the hero section without being clipped, repositioned further right and upward. Reduced section spacing (`py-16` → `py-10`). Increased chat UI height (`max-h-[70vh]` → `max-h-[85vh]`, `py-8` → `py-3`). Increased section title font size (`0.65rem` → `text-sm`).
- **Why**: DNA helix was visibly cut off at the hero boundary, sections had too much vertical spacing, chat UI had excess whitespace, and section labels were too small
- **Date**: 2026-03-29
- **Files changed**: `src/components/HeroSection.tsx`, `src/pages/Index.tsx`, `src/components/AboutSection.tsx`, `src/index.css`

## 2026-03-29 (Round 2)

- **Description**: Fixed scroll-driven split animation — AboutSection content no longer squishes during the transition (uses curtain reveal with fixed 50vw inner div). Removed spring smoothing so animation is perfectly locked to scroll position. Added scroll pause at 50:50 view — the viewer must scroll again to continue to the rest of the page (300vh container, animation completes at midpoint).
- **Why**: Chat bubbles looked compressed during the width transition, scroll bled past before the split completed, and there was no visual pause at the final 50:50 layout
- **Date**: 2026-03-29
- **Files changed**: `src/hooks/useHeroSplitScroll.ts`, `src/pages/Index.tsx`

## 2026-03-29

- **Description**: Added scroll-driven hero split animation on desktop. Page loads with HeroSection at full viewport width, then as the user scrolls, the AboutSection slides in from the left while HeroSection shrinks to 50% width. Created two new hooks (`useHeroSplitScroll`, `useIsDesktop`), restructured Index.tsx with a sticky scroll container, and updated AboutSection/HeroSection to accept animation-related props. Mobile layout remains unchanged (stacked).
- **Why**: To create an engaging reveal effect where the About section appears via scroll-driven animation instead of traditional page scrolling
- **Date**: 2026-03-29
- **Files changed**: `src/hooks/useHeroSplitScroll.ts` (new), `src/hooks/useIsDesktop.ts` (new), `src/pages/Index.tsx`, `src/components/AboutSection.tsx`, `src/components/HeroSection.tsx`

## 2026-03-25 (Round 2)

- **Description**: Visual and structural fixes after initial aesthetic overhaul. Fixed grid background not showing (z-index fix). Reduced section spacing from py-28 to py-16. Restructured Work section so cards only wrap descriptions (titles stay outside). Moved OmicXHealth, Diskify, and ProSmile project cards from Research into the Projects section. Trimmed Research section to only contain the two academic papers. Changed Vision section background to dark green (#2B4D3F) with cream text. Made Currently section cards equal height. Replaced subtle footer text links with prominent green square buttons for Email and LinkedIn.
- **Why**: To fix visual issues and correct content placement across sections after the initial redesign
- **Date**: 2026-03-25
- **Files changed**: `src/index.css`, `src/components/WorkSection.tsx`, `src/components/ExperienceSection.tsx`, `src/components/ResearchSection.tsx`, `src/components/VisionSection.tsx`, `src/components/CurrentlySection.tsx`, `src/components/FooterSection.tsx`

## 2026-03-25

- **Description**: Full aesthetic overhaul — transformed the portfolio from a warm brown/gold decorative style to a minimal, editorial, print-inspired design. Changed fonts to EB Garamond + DM Mono + Instrument Sans, color palette to cream (#F9F7F2) + deep green (#2B4D3F), added subtle grid background, sharp corners, and narrower content width. Restyled all components: Navbar (mono links, no CTA), HeroSection (kept DNA helix + color-cycling in green, removed FloatingOrb/parallax, added eyebrow label + scroll hint), AboutSection (recolored chat UI to green palette), CurrentlySection (removed curtain effect, cream cards with shadow), LeadershipSection (renamed "Values", shadow cards, removed Card3D), ExperienceSection (renamed "Projects", card layout with shadows), ResearchSection (recolored green, kept shadows), VisionSection (removed dark gradient), FooterSection (centered layout, mono links). Created new WorkSection with Santa Clara University and Lin-Zhi International entries. Reordered page layout: Hero → About → Work → Projects → Research → Values → Vision → Currently → Footer.
- **Why**: To adopt a cleaner, editorial aesthetic that better reflects a professional biotech + business identity
- **Date**: 2026-03-25
- **Files changed**: `src/index.css`, `tailwind.config.ts`, `src/pages/Index.tsx`, `src/components/Navbar.tsx`, `src/components/HeroSection.tsx`, `src/components/AboutSection.tsx`, `src/components/WorkSection.tsx` (new), `src/components/ExperienceSection.tsx`, `src/components/ResearchSection.tsx`, `src/components/LeadershipSection.tsx`, `src/components/VisionSection.tsx`, `src/components/CurrentlySection.tsx`, `src/components/FooterSection.tsx`, `src/components/AnimatedSection.tsx`

## 2026-03-23

- **Description**: Full rewrite of the About section chat conversation — now a multi-round interactive flow with 3 phases (intro, background story, current pursuits), two visitor interaction points, typing indicators, avatar bob animation, and 4 navigation buttons at the end that scroll to Projects, Research, Currently, and Contact sections. Also added `id="currently"` to CurrentlySection for scroll targeting.
- **Why**: To create a more engaging, guided conversation experience that walks visitors through Evania's story and naturally directs them to explore the rest of the portfolio
- **Date**: 2026-03-23
- **Files changed**: `src/components/AboutSection.tsx`, `src/components/CurrentlySection.tsx`

## 2026-03-19

- **Description**: Integrated About Me section into the Hero area using a stacked half-and-half layout so both are visible on page load without scrolling. Also swapped hero icon order (About first, Research second) and removed "Biotech & MBA Fusion" subtitle.
- **Why**: To give visitors immediate visibility into who Evania is as soon as the website loads, without needing to scroll
- **Date**: 2026-03-19
- **Files changed**: `src/pages/Index.tsx`, `src/components/HeroSection.tsx`, `src/components/AboutSection.tsx`

## 2026-03-17

- **Description**: Changed browser tab title from "Biotech + Business | Ethical Innovation in Silicon Valley" to "Evania Muljono's Portfolio"
- **Why**: Tab title didn't reflect the portfolio owner's name
- **Date**: 2026-03-17
- **Files changed**: `index.html`

## 2026-03-16

- **Description**: Added changelog rule to CLAUDE.md and created CHANGELOG.md template
- **Why**: To ensure all future changes are documented with description, reason, date, and affected files
- **Date**: 2026-03-16
- **Files changed**: `CLAUDE.md`, `CHANGELOG.md`
