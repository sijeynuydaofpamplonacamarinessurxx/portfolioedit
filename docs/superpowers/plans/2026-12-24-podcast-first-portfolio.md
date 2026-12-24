# Podcast-first Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Rebuild the home page so podcast clients see Sijey's 3D, cinematic work first.

**Architecture:** `HomeClient` keeps state (player, tabs, pills) and composes new section components. The
opening is a sticky stage whose layers are moved by one CSS scroll timeline. Browsers without scroll
timelines run the same keyframes paused, positioned by a scroll script.

**Tech Stack:** Next.js 16, React 19, plain CSS in `globals.css`. No new packages.

**Spec:** `docs/superpowers/specs/2026-12-24-podcast-first-portfolio-design.md`

## Global Constraints

- Animate transform and opacity only; blur is fixed.
- New opening media: under 6 MB on desktop, under 3 MB on phones.
- Headline is real text: "Podcasts that feel like cinema."
- Credit in the opening: "Maurits Markets, with @VinceMotion".
- Reduced motion: still opening, clips show posters. A "Turn on motion" button, shown only to those
  visitors, opts back in and is remembered. (Added while planning: Sijey's own PC has the setting on.)
- `?v=` links, the built-in fallback list and the admin showreel setting keep working.
- Commit only when Sijey asks.

## Review Focus

1. A project deleted in the admin page: its section or tile disappears, with no broken player.
2. A third podcast video: it appears under More work instead of vanishing.
3. A new Long form video: the tab returns.
4. Keyboard focus in the opening after scrolling: no invisible focused buttons.
5. Wide and short screens (1366x768): headline, buttons and video do not collide.

## Tasks

### Task 1: Clips
**Files:** create `scripts/make-clips.mjs`, output `public/clips/*.mp4` and `*.jpg`.
- [ ] Cut silent clips and posters: `opening`, `opening-sm`, `money`, `misallocation`, `heads`, `cisco`,
  `podcast`, `coins`, `type`, `backdraft`, `matchahan`, `doomsday`.
- [ ] Verify the opening set against the size limits.

### Task 2: Page grouping
**Files:** create `src/lib/sections.ts`, `scripts/check-sections.ts`.
**Produces:** `groupProjects<P>(projects: P[]): { podcasts: P[]; spotlight?: P; promos: P[]; rest: P[] }`
- [ ] Check first: every project lands in exactly one group; podcasts lead with `longforms-podcast-bts`
  and hold at most three; extras go to `rest`; a missing spotlight or podcast does not throw.
- [ ] Run `npx tsx scripts/check-sections.ts`; it prints "ok".

### Task 3: Motion preference and loop clip
**Files:** create `src/lib/motion.ts`, `src/components/LoopClip.tsx`.
**Produces:** `useMotion(): boolean`, `turnOnMotion(): void`; `<LoopClip src poster small? />` plays only
when on screen, displayed and motion is allowed.

### Task 4: Opening
**Files:** create `src/components/Opening.tsx`; modify `HomeClient.tsx`, `globals.css`.
**Produces:** `<Opening showreelUrl onWatch? onStart />`

### Task 5: Podcasts and Style in motion
**Files:** create `src/components/ClipTile.tsx`, `PodcastSection.tsx`, `StyleSection.tsx`.

### Task 6: Promotional, More work, About, contact
**Files:** modify `FeaturedProject.tsx`, `HomeClient.tsx`, `globals.css`.

### Task 7: Verify
- [ ] 1440x900, 1366x768, 768x1024, 375x812: no sideways scroll, no overlaps, every video opens.
- [ ] Motion on, reduced motion, and the scroll-script fallback.
- [ ] Lint adds nothing to the existing 18 problems; types clean; production build passes on a copied database.
