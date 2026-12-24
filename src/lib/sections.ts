import { inCategory } from "./utils";

interface Groupable {
  slug: string;
  category: string;
  aspectRatio: string;
}

export const LEAD_PODCAST = "longforms-podcast-bts";
export const SPOTLIGHT_SLUG = "promotional-adnu-film";
const MAX_PODCASTS = 3; // the lead plus two shorts fill the row; any more join `rest`

/** Splits projects across the page's sections. Each project lands in exactly one, so none is repeated or lost. */
export function groupProjects<P extends Groupable>(projects: P[]) {
  const allPodcasts = projects.filter((p) => inCategory(p, "podcast"));
  const lead =
    allPodcasts.find((p) => p.slug === LEAD_PODCAST) ?? allPodcasts.find((p) => p.aspectRatio !== "9:16");
  const shorts = allPodcasts.filter((p) => p !== lead && p.aspectRatio === "9:16");
  const podcasts = [...(lead ? [lead] : []), ...shorts].slice(0, MAX_PODCASTS);

  const others = projects.filter((p) => !podcasts.includes(p));
  const spotlight = others.find((p) => p.slug === SPOTLIGHT_SLUG);
  const promos = others.filter((p) => p !== spotlight && p.category === "promotional");
  const rest = others.filter((p) => p !== spotlight && !promos.includes(p));
  return { podcasts, spotlight, promos, rest };
}
