// Self-check for the home page grouping. Usage: npx tsx scripts/check-sections.ts
import assert from "node:assert/strict";
import { groupProjects } from "../src/lib/sections";

const p = (slug: string, category: string, aspectRatio = "16:9") => ({ slug, category, aspectRatio });
const all = [
  p("promotional-adnu-film", "promotional"),
  p("promotional-bdyarns", "promotional"),
  p("shortforms-final5", "shortforms", "9:16"),
  p("shortforms-fomo2", "shortforms", "9:16"),
  p("shortforms-smash-that-barrier", "shortforms", "9:16"),
  p("longforms-podcast-bts", "podcast"),
  p("cinematic-final-shi-2", "cinematic"),
];
const slugs = (list: { slug: string }[]) => list.map((x) => x.slug);
const flat = (g: ReturnType<typeof groupProjects<(typeof all)[number]>>) =>
  slugs([...g.podcasts, ...(g.spotlight ? [g.spotlight] : []), ...g.promos, ...g.rest]);

const g = groupProjects(all);
assert.deepEqual(slugs(g.podcasts), ["longforms-podcast-bts", "shortforms-final5", "shortforms-smash-that-barrier"]);
assert.equal(g.spotlight?.slug, "promotional-adnu-film");
assert.deepEqual(slugs(g.promos), ["promotional-bdyarns"]);
assert.deepEqual(slugs(g.rest), ["shortforms-fomo2", "cinematic-final-shi-2"]);

// Extra podcast videos, wide or tall, stay on the page
const extra = groupProjects([...all, p("pod-new-wide", "podcast"), p("pod-new-tall", "podcast", "9:16")]);
assert.equal(extra.podcasts.length, 3);
assert.deepEqual(flat(extra).sort(), slugs([...all, p("pod-new-wide", ""), p("pod-new-tall", "")]).sort());

// Deleted videos don't break the page
const none = groupProjects([p("cinematic-final-shi-2", "cinematic")]);
assert.deepEqual([none.podcasts.length, none.spotlight, none.promos.length, none.rest.length], [0, undefined, 0, 1]);
assert.deepEqual(flat(groupProjects([])), []);
console.log("ok");
