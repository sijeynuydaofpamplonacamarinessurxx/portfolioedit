"use client";

import LoopClip from "@/components/LoopClip";

interface ClipTileProps {
  src: string;
  poster?: string;
  title: string;
  note?: string;
  vertical?: boolean;
  className?: string;
  /** Opens the full video; the event's target is the picture, so the player can grow out of it */
  onOpen: (e: React.MouseEvent<HTMLElement>) => void;
}

const MAX_TILT = 7; // degrees

/** A looping clip that leans towards the pointer and opens its full video */
export default function ClipTile({ src, poster, title, note, vertical, className = "", onOpen }: ClipTileProps) {
  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.setProperty("--tilt-x", `${(-y * MAX_TILT).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--tilt-y", `${(x * MAX_TILT).toFixed(2)}deg`);
  };
  const settle = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.removeProperty("--tilt-x");
    e.currentTarget.style.removeProperty("--tilt-y");
  };

  return (
    <figure className={`clip ${className}`} data-vertical={vertical || undefined}>
      <button
        type="button"
        className="clip-media"
        aria-label={`Watch ${title}${note ? `: ${note}` : ""}`}
        onClick={onOpen}
        onPointerMove={tilt}
        onPointerLeave={settle}
      >
        <LoopClip src={src} poster={poster} />
        <span className="wc-play" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 4.8v14.4c0 .8.9 1.3 1.6.9l11.2-7.2c.6-.4.6-1.3 0-1.7L8.6 3.9C7.9 3.5 7 4 7 4.8z" />
          </svg>
        </span>
      </button>
      <figcaption className="clip-caption">
        {title}
        {note && <span>{note}</span>}
      </figcaption>
    </figure>
  );
}
