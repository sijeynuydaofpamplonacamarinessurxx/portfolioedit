// Cuts the short silent loops used by the opening, Podcasts and Style sections, with a poster each.
// Usage: node scripts/make-clips.mjs   (needs ffmpeg; writes to public/clips)
import { execFile } from "node:child_process";
import { mkdirSync, statSync } from "node:fs";
import { promisify } from "node:util";

const run = promisify(execFile);
const OUT = "public/clips";
const MAURITS = "public/videos/longforms/PODCAST-BTS.mp4";
const ADNU = "public/videos/featured/adnu-promo.mp4";
const PROMO = "public/videos/promotional";

// name, source, start, seconds, width, quality (crf)
const CLIPS = [
  ["opening", ADNU, 0, 10.35, 1600, 27],
  ["opening-sm", ADNU, 0, 10.35, 854, 30],
  ["float-live", `${PROMO}/BDYARNS.mp4`, 2.95, 2.8, 560, 28],
  ["float-doomsday", `${PROMO}/DOOMSDAY-WATCHPARTY.mp4`, 4.2, 2.9, 560, 28],
  ["float-cup", `${PROMO}/MATCHAHAN.mp4`, 5.1, 3.4, 560, 28],
  ["float-maurits", MAURITS, 0.7, 2.95, 560, 28],
  ["podcast", MAURITS, 31.25, 3.1, 1280, 25],
  ["matchahan", `${PROMO}/MATCHAHAN.mp4`, 23, 6.3, 960, 25],
  ["backdraft", `${PROMO}/BDYARNS.mp4`, 0, 8.9, 960, 27],
  ["bdparty", `${PROMO}/BD-PARTY.mp4`, 5, 4.9, 960, 28],
  ["doomsday", `${PROMO}/DOOMSDAY-WATCHPARTY.mp4`, 15.9, 4, 960, 27],
];
// Poster moment, in seconds into the clip, where the first frame doesn't show the effect
const POSTER_AT = { opening: 4, "opening-sm": 4, "float-live": 1, "float-doomsday": 2.5, "float-cup": 1.2, "float-maurits": 2.5, podcast: 1, matchahan: 5, backdraft: 2, bdparty: 0.4, doomsday: 1.5 };

mkdirSync(OUT, { recursive: true });
await Promise.all(
  CLIPS.map(async ([name, src, start, seconds, width, crf]) => {
    const vf = `scale=${width}:-2:flags=lanczos`;
    const file = `${OUT}/${name}.mp4`;
    await run("ffmpeg", ["-y", "-v", "error", "-ss", `${start}`, "-t", `${seconds}`, "-i", src, "-vf", vf, "-an",
      "-c:v", "libx264", "-preset", "slow", "-crf", `${crf}`, "-threads", "2", "-pix_fmt", "yuv420p", "-movflags", "+faststart", file]);
    await run("ffmpeg", ["-y", "-v", "error", "-ss", `${POSTER_AT[name]}`, "-i", file, "-frames:v", "1", "-q:v", "4", `${OUT}/${name}.jpg`]);
    console.log(`${name}: ${Math.round(statSync(file).size / 1024)} KB`);
  })
);
