"use client";

import ClipTile from "@/components/ClipTile";
import type { CarouselProject } from "@/components/WorkCarousel";
import { LEAD_PODCAST } from "@/lib/sections";
import { creatorHandle } from "@/lib/utils";

const FULL_EPISODE = "https://youtu.be/cYZSuqGl6VA"; // on the client's channel

interface PodcastSectionProps<P extends CarouselProject> {
  projects: P[];
  onOpen: (project: P, e: React.MouseEvent<HTMLElement>) => void;
}

export default function PodcastSection<P extends CarouselProject>({ projects, onOpen }: PodcastSectionProps<P>) {
  if (projects.length === 0) return null;
  return (
    <section className="sec" aria-labelledby="podcasts-title">
      <div className="sec-head pod-head">
        <div>
          <h2 id="podcasts-title" className="work-title">Podcasts</h2>
          <p className="work-sub">Cold openings tailored to your niche, and short-form clips that turn scrollers into listeners.</p>
        </div>
        {projects.some((p) => p.slug === LEAD_PODCAST) && (
          <a className="hero-btn hero-btn-primary" href={FULL_EPISODE} target="_blank" rel="noopener noreferrer">
            Watch the podcast
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M7 4.8v14.4c0 .8.9 1.3 1.6.9l11.2-7.2c.6-.4.6-1.3 0-1.7L8.6 3.9C7.9 3.5 7 4 7 4.8z" />
            </svg>
            <span className="sr-only">on YouTube, opens in a new tab</span>
          </a>
        )}
      </div>
      <div className="pod-row">
        {projects.map((project) => {
          const vertical = project.aspectRatio === "9:16";
          const props =
            project.slug === LEAD_PODCAST
              ? { src: "/clips/podcast.mp4", poster: "/clips/podcast.jpg", title: "Maurits Markets", note: "Collab with @VinceMotion" }
              : {
                  src: `${project.previewUrl ?? project.videoUrl}#t=1.5`,
                  title: vertical ? "Podcast short" : "Podcast",
                  note: creatorHandle(project) ?? undefined,
                };
          return <ClipTile key={project.id} {...props} vertical={vertical} onOpen={(e) => onOpen(project, e)} />;
        })}
      </div>
    </section>
  );
}
