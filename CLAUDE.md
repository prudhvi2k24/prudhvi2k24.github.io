# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # dev server at localhost:3000
npm run build    # production build (also type-checks)
npm run lint     # ESLint
```

## Architecture

Next.js 14 App Router, TypeScript, Tailwind CSS, Framer Motion.

**Single source of truth for content:** `src/lib/data.ts`  
All resume data (experience, skills, projects, education, certifications) lives here. Update this file to change any portfolio content. `GITHUB_USERNAME` here also drives the dynamic repos section.

**Dynamic GitHub projects:** `src/components/Projects.tsx` client-side fetches `https://api.github.com/users/{GITHUB_USERNAME}/repos` on page load. Repos are filtered (no forks, must have description) and sorted by stars. New repos pushed to GitHub appear automatically — no code change needed.

**Animations:** Framer Motion `useInView` on every section (fade/slide in once). `NeuralCanvas.tsx` runs a canvas-based neural network animation in `position: fixed` at z-index 0, behind all content (z-index 10+). Mouse position is tracked to repel nodes.

**Component map:**
- `NeuralCanvas` — animated background (canvas, fixed)
- `Navigation` — sticky top nav with scroll-aware blur
- `Hero` — typewriter role cycling, CTA buttons
- `About` — summary + animated stat cards
- `Skills` — color-coded tag grid by category
- `Experience` — alternating timeline (desktop), single-column (mobile)
- `Projects` — featured cards + live GitHub repos
- `Education` — degree + certification cards
- `Contact` — contact items + email CTA

## Key files to update

| What | Where |
|------|-------|
| GitHub username | `src/lib/data.ts` → `GITHUB_USERNAME` |
| LinkedIn URL | `src/lib/data.ts` → `personalInfo.linkedin` |
| Resume PDF | `public/resume.pdf` (replace to update download) |
| All content | `src/lib/data.ts` |
