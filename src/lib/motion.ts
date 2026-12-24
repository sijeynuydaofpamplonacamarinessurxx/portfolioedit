import { useSyncExternalStore } from "react";

// Visitors whose device asks for reduced motion get a still page with posters. A button lets them
// turn motion on for this site; globals.css reads the same choice from <html data-motion="on">.
const KEY = "motion";
const QUERY = "(prefers-reduced-motion: reduce)";
const CHANGED = "motionchange";

function optedIn() {
  try {
    return localStorage.getItem(KEY) === "on";
  } catch {
    return false; // storage blocked
  }
}

/** "auto": no preference set. "still": reduced motion. "on": reduced motion, but turned on here. */
type MotionState = "auto" | "still" | "on";

const read = (): MotionState => {
  if (!window.matchMedia(QUERY).matches) return "auto";
  return document.documentElement.dataset.motion === "on" ? "on" : "still";
};

function subscribe(notify: () => void) {
  if (optedIn()) document.documentElement.dataset.motion = "on";
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", notify);
  window.addEventListener(CHANGED, notify);
  return () => {
    query.removeEventListener("change", notify);
    window.removeEventListener(CHANGED, notify);
  };
}

export function useMotionState(): MotionState {
  return useSyncExternalStore(subscribe, read, () => "auto");
}

export function setMotion(on: boolean) {
  if (on) document.documentElement.dataset.motion = "on";
  else delete document.documentElement.dataset.motion;
  try {
    if (on) localStorage.setItem(KEY, "on");
    else localStorage.removeItem(KEY);
  } catch {
    // Storage blocked: the choice lasts until the page is reloaded
  }
  window.dispatchEvent(new Event(CHANGED));
}
