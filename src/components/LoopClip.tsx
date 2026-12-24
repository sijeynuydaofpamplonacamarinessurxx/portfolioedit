"use client";

import { useEffect, useRef } from "react";
import { useMotionState } from "@/lib/motion";

interface LoopClipProps {
  src: string;
  poster?: string;
  /** Lighter file for phones */
  smallSrc?: string;
  className?: string;
}

/** A silent decorative loop. It loads and plays only while it is on screen and motion is allowed. */
export default function LoopClip({ src, poster, smallSrc, className }: LoopClipProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const motion = useMotionState() !== "still";

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (!motion) {
      video.pause();
      return;
    }
    // Clips hidden by CSS (display: none) never intersect, so phones don't download them
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [motion, src]);

  return (
    <video
      ref={ref}
      key={src}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      preload={poster ? "none" : "metadata"} // no poster: fetch just enough to show a frame
      aria-hidden="true"
      tabIndex={-1}
      controlsList="nodownload"
      onContextMenu={(e) => e.preventDefault()}
    >
      {smallSrc && <source src={smallSrc} media="(max-width: 767px)" type="video/mp4" />}
      <source src={src} type="video/mp4" />
    </video>
  );
}
