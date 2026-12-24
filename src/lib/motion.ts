import { useSyncExternalStore } from "react";

// Motion plays by default, even when the device asks for reduced motion (owner choice). Those visitors
// get a button to turn it off; globals.css reads the same choice from <html data-motion="off">.
const KEY = "motion";
const QUERY = "(prefers-reduced-motion: reduce)";
const CHANGED = "motionchange";

function optedOut() {
  try {
    return localStorage.getItem(KEY) === "off";
  } catch {
    return false; // storage blocked
  }
}

/** "auto": no preference set. "on": the device asks for reduced motion. "still": and it was turned off here. */
type MotionState = "auto" | "still" | "on";

const read = (): MotionState => {
  if (!window.matchMedia(QUERY).matches) return "auto";
  return document.documentElement.dataset.motion === "off" ? "still" : "on";
};

function subscribe(notify: () => void) {
  if (optedOut()) document.documentElement.dataset.motion = "off";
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
  if (on) delete document.documentElement.dataset.motion;
  else document.documentElement.dataset.motion = "off";
  try {
    if (on) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, "off");
  } catch {
    // Storage blocked: the choice lasts until the page is reloaded
  }
  window.dispatchEvent(new Event(CHANGED));
}
