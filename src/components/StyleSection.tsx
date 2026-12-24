"use client";

import ClipTile from "@/components/ClipTile";
import type { CarouselProject } from "@/components/WorkCarousel";

// Loops cut by scripts/make-clips.mjs; each opens the video it came from
const LOOPS = [
  { clip: "matchahan", slug: "promotional-matchahan", title: "Matchahan" },
  { clip: "backdraft", slug: "promotional-bdyarns", title: "Backdraft" },
  { clip: "bdparty", slug: "promotional-bd-party", title: "Backdraft Halloween" },
  { clip: "doomsday", slug: "promotional-doomsday-watchparty", title: "Doomsday watch party" },
];

interface StyleSectionProps<P extends CarouselProject> {
  projects: P[];
  onOpen: (project: P, e: React.MouseEvent<HTMLElement>) => void;
}

export default function StyleSection<P extends CarouselProject>({ projects, onOpen }: StyleSectionProps<P>) {
  // A loop goes away with its video if that is deleted in the admin
  const loops = LOOPS.flatMap((loop) => {
    const project = projects.find((p) => p.slug === loop.slug);
    return project ? [{ ...loop, project }] : [];
  });
  if (loops.length === 0) return null;
  return (
    <section id="style" className="sec" aria-labelledby="style-title">
      <div className="sec-head">
        <h2 id="style-title" className="work-title">Where creativity meets your brand</h2>
        <p className="work-sub">Every edit gets a world of its own, built around the brand behind it. Pick one and step in.</p>
      </div>
      <div className="style-grid">
        {loops.map(({ clip, title, project }) => (
          <ClipTile
            key={clip}
            src={`/clips/${clip}.mp4`}
            poster={`/clips/${clip}.jpg`}
            title={title}
            onOpen={(e) => onOpen(project, e)}
          />
        ))}
      </div>
    </section>
  );
}
