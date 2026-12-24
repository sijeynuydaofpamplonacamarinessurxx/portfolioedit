"use client";

import { useEffect, useRef } from "react";
import LoopClip from "@/components/LoopClip";
import { setMotion, useMotionState } from "@/lib/motion";

// More work, floating at different depths (placed in globals.css)
const FLOATERS = ["float-live", "float-doomsday", "float-maurits", "float-cup"] as const;
const LINKS = [
  { id: "style", label: "Work" },
  { id: "about", label: "About" },
];
const MAX_TURN = 5; // degrees the scene turns towards the pointer

interface OpeningProps {
  /** The admin showreel, when set, replaces the promotional film loop */
  showreelUrl?: string | null;
  /** Opens the promotional film; left out when there is none */
  onWatch?: (e: React.MouseEvent<HTMLElement>) => void;
  /** Scrolls to a section of the page */
  onGo: (id: string) => void;
}

/**
 * The first screen: the promotional film on a tilted screen in a 3D space. Scrolling pushes the camera
 * in: the headline and small clips pass the viewer while the screen straightens and fills the view.
 * The motion is one CSS scroll timeline (see "Opening" in globals.css).
 */
export default function Opening({ showreelUrl, onWatch, onGo }: OpeningProps) {
  const rootRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const motion = useMotionState();

  // Browsers without scroll timelines run the same keyframes, positioned by --op-p from here
  useEffect(() => {
    const root = rootRef.current;
    if (!root || CSS.supports("animation-timeline: view()")) return;
    let frame = 0;
    const apply = () => {
      frame = 0;
      const { top, height } = root.getBoundingClientRect();
      const travel = height - window.innerHeight;
      root.style.setProperty("--op-p", travel > 0 ? Math.min(1, Math.max(0, -top / travel)).toFixed(4) : "0");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const turn = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || motion === "still" || !sceneRef.current) return;
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    sceneRef.current.style.transform = `rotateX(${(-y * MAX_TURN).toFixed(2)}deg) rotateY(${(x * MAX_TURN).toFixed(2)}deg)`;
  };
  const settle = () => {
    if (sceneRef.current) sceneRef.current.style.transform = "";
  };

  const screen = showreelUrl ? (
    <LoopClip src={showreelUrl} />
  ) : (
    <LoopClip src="/clips/opening.mp4" smallSrc="/clips/opening-sm.mp4" poster="/clips/opening.jpg" />
  );

  return (
    <section ref={rootRef} className="op" aria-labelledby="op-title" onPointerMove={turn} onPointerLeave={settle}>
      <div className="op-stage">
        <div className="hero-grain" />
        <header className="op-bar">
          <span className="op-name">
            SIJEY<span className="hero-title-dot">.</span>
          </span>
          <nav aria-label="Main">
            {LINKS.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onGo(id);
                }}
              >
                {label}
              </a>
            ))}
          </nav>
        </header>

        <div ref={sceneRef} className="op-scene">
          {/* Stands behind the film, which covers its lower edge like the lettering in the edits */}
          <h1 id="op-title" className="op-title">
            <span>Videos</span> <span>you can</span> <span>step inside.</span>
          </h1>

          <div className="op-copy">
            <p className="op-sub">
              I&apos;m Sijey, a video editor and motion designer. You bring the brand, I build the way in.
            </p>
            <div className="op-ctas">
              <button type="button" className="hero-btn hero-btn-primary" onClick={() => onGo("contact")}>
                Start a project
              </button>
              <span className="op-open">Open for new work</span>
              {motion !== "auto" && (
                <button type="button" className="op-motion" onClick={() => setMotion(motion === "still")}>
                  {motion === "still" ? "Turn on motion" : "Turn off motion"}
                </button>
              )}
            </div>
          </div>

          {FLOATERS.map((name) => (
            <div key={name} className={`op-float op-${name}`} aria-hidden="true">
              <LoopClip src={`/clips/${name}.mp4`} poster={`/clips/${name}.jpg`} />
            </div>
          ))}

          {onWatch ? (
            <button type="button" className="op-screen" onClick={onWatch} aria-label="Watch the ADNU promotional film with sound">
              {screen}
            </button>
          ) : (
            <div className="op-screen">{screen}</div>
          )}
        </div>

        {!showreelUrl && <p className="op-credit">ADNU promotional film, with FilmCy</p>}
      </div>
    </section>
  );
}
