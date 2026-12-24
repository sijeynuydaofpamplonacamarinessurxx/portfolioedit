# Podcast-first portfolio: design

Status: approved and built on 2026-12-24, then changed the same day at Sijey's request. Where this differs from the text below, this wins:
- The landing speaks to every client ("Videos you can step inside."). Its main screen is the ADNU film; the other four promotional videos float around it.
- Maurits Markets appears only in Podcasts, where "Watch the podcast" opens the full episode on YouTube.
- The copy never says "3D". The style section is "Where creativity meets your brand" and shows Matchahan, Backdraft, Backdraft Halloween and Doomsday.

## Why

Clients should see Sijey's strengths without hunting for them: 3D assets, 3D edits, an immersive and
cinematic feel. Podcast clients are the focus. The best proof is the Maurits Markets video and the
promotional videos.

Today the first screen shows an abstract background, a name and a bio, but no work. The Maurits Markets
video sits below the ADNU film and the short-form row, and the tabs sort by format instead of strength.

## Goals

- A podcast client knows within the first screen that this site is for them, and sees real work moving.
- The page itself moves like the edits: depth, floating type, camera pushes.
- Promos follow as proof of range.

## Not in scope

- Real-time 3D models, new libraries, or changes to the admin pages.
- Prices, testimonials or client results (none were supplied, and none will be made up).

## What would make it a failure

- The effects upstage the footage.
- It stutters on a phone, or the headline waits for a video to load.
- A visitor has to finish an animation before reaching the work or the contact details.

## Approaches considered

| Approach | Trade-off |
|---|---|
| **Layered 3D cut (picked by Sijey)** | Real footage in a scroll-driven 3D space. Shows the style; needs a lighter phone version. |
| Full-screen film | Fastest and safest, but the page feels less 3D. |
| Live 3D scene | Most striking, but heaviest, needs Blender exports, and can upstage the editing. |

## The page, top to bottom

### 1. Opening

```text
   [clip: $400]                      [clip: Cisco]
            PODCASTS THAT
          FEEL LIKE CINEMA.
      [ Maurits Markets, tilted in space ]
 [clip: marble heads]            [clip: misallocation]
   Sijey. Video editor and 3D motion designer
   ( Watch the podcast )  ( Start a project )
```

- The main screen plays a silent loop of about 12 seconds, cut from the start of Maurits Markets (0:00 to 0:12).
- Four small silent clips float at different depths, nearer ones larger and softly blurred:
  "$400" (0:02), "misallocation" (0:10), marble heads (0:18), Cisco (1:12).
- Scrolling pushes the camera in: the headline and small clips pass the viewer, the main screen
  straightens and fills the view. The section is about two screens of scrolling, then releases.
- With a mouse, the layers shift slightly with the pointer.
- The loop carries the credit "Maurits Markets, with @VinceMotion".
- "Watch the podcast" opens the full video with sound in the existing player.
- "SIJEY." and the "Available for new projects" chip stay visible, smaller than the headline.

The coins are not separate floating objects: in the finished video the speaker covers part of them, so they
can't be cut out cleanly. They still appear in the main loop. Transparent exports (PNG or WebM with alpha)
from Sijey can replace the small clips later.

### 2. Podcasts

- Heading: "Podcasts". One line: "Cold opens, 3D type and shorts that keep people listening."
- Maurits Markets large, with a play button and credit.
- Beside it (below it on phones): the two podcast shorts, Smash That Barrier and FINAL5.

### 3. Style in motion

- Heading: "3D, type and depth". Three to five short silent loops, each labelled with its technique and
  opening its full video.
- Candidates: coins (Maurits Markets), curved type (Maurits Markets), Backdraft lettering (BDYARNS),
  Matchahan lettering, Doomsday titles.

### 4. Promotional

- ADNU keeps its spotlight stage, relabelled as part of this section.
- The other four promos follow in the existing carousel.

### 5. More work

- The existing carousel and tabs, limited to Short form, Cinematic and Creative, plus All.
- The empty Long form tab is hidden while it has no videos and returns by itself when one is added.
- Videos already shown in Podcasts and Promotional are not repeated here.

### 6. About, tools and contact

- The glass panel (bio, tools, contacts) moves out of the opening to just above Contact, unchanged in behaviour.
- The contact line and email draft mention podcasts first. The draft's format list becomes
  "podcast, promotional, short-form, cinematic, other".

## Rules for building it

- CSS 3D transforms and scroll-driven animation, with the existing small scroll-script fallback pattern
  for browsers that lack it. No new packages.
- Animate only transform and opacity. Blur is fixed, never animated.
- Phones: the main screen and at most two small clips, a shorter scroll, no pointer movement.
- Reduced-motion setting: the opening is a still composition with no camera push. (The site's existing
  pills and glass animate regardless, by Sijey's earlier choice; that stays as it is.)
- The headline is real text and shows before any video loads. Each clip has a poster image.
- New opening media totals under 6 MB on desktop and 3 MB on phones. Clips pause when off screen.
- Every video still opens in the existing player, and shared `?v=` links keep working.
- The page keeps working from the built-in project list when the database is empty, as on the live site.
- Existing colours, fonts and dark look stay.

## How we'll know it works

- Desktop, tablet and phone sizes: no sideways scrolling, no covered text, all buttons reachable.
- Keyboard: every video and button can be reached and has visible focus.
- Reduced motion and no-scroll-animation browsers show a complete, readable opening.
- Every remaining video appears on the page and opens; no missing-file or console errors.
- Type check and lint are clean, and a production build passes. The build command also updates the
  database, so it runs against a copy.

## Calls made for Sijey to check

- Headline: "Podcasts that feel like cinema."
- Section lines and loop labels are drafts.
- The bio moves down so the work comes first.
- The showreel setting in the admin page currently changes the opening background. It will replace the
  main loop when set, so the setting still does something.

## Left to the builder

Exact depths, timing, spacing, clip in and out points, and file layout.
