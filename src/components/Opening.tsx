"use client";

import { useEffect, useRef } from "react";
import LoopClip from "@/components/LoopClip";
import { setMotion, useMotionState } from "@/lib/motion";

// The other promotional videos, floating at different depths (placed in globals.css)
const FLOATERS = ["float-live", "float-doomsday", "bdparty", "float-cup"] as const;
const MAX_TURN = 5; // degrees the scene turns towards the pointer

interface OpeningProps {
  /** The admin showreel, when set, replaces the promotional film loop */
  showreelUrl?: string | null;
  /** Opens the promotional film; left out when there is none */
  onWatch?: (e: React.MouseEvent<HTMLElement>) => void;
  onSeeWork: () => void;
  onStart: () => void;
}

/**
 * The first screen: the promotional film on a tilted screen in a 3D space. Scrolling pushes the camera
 * in: the headline and small clips pass the viewer while the screen straightens and fills the view.
 * The motion is one CSS scroll timeline (see "Opening" in globals.css).
 */
export default function Opening({ showreelUrl, onWatch, onSeeWork, onStart }: OpeningProps) {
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
        <div ref={sceneRef} className="op-scene">
          <div className="op-copy">
            <div className="op-id">
              <span className="op-name">
                SIJEY<span className="hero-title-dot">.</span>
              </span>
              <span className="hero-chip">
                <span className="hero-chip-dot" />
                Available for new projects
              </span>
            </div>
            <h1 id="op-title" className="op-title">
              Videos you can <span>step inside.</span>
            </h1>
            <p className="op-sub">Video editor and motion designer for brands, events, creators and podcasts.</p>
            <div className="hero-ctas op-ctas">
              <button type="button" className="hero-btn hero-btn-primary" onClick={onSeeWork}>
                See the work
              </button>
              <button type="button" className="hero-btn hero-btn-ghost" onClick={onStart}>
                Start a project
              </button>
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

        <div className="op-foot">
          {!showreelUrl && <p className="op-credit">ADNU promotional film, with FilmCy</p>}
          {motion !== "auto" && (
            <button type="button" className="op-motion" onClick={() => setMotion(motion === "still")}>
              {motion === "still" ? "Turn on motion" : "Turn off motion"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
