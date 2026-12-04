// One-Line Office Joke Laugh-Off — entry program.
//
// Writes a single original one-line joke about office life to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The joke was drafted, then revised in a second pass for maximal
// punch: every word works, no setup, no explained punchline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Draft: "I commute 40 minutes to the office so I can sit at a hot desk
// next to a stranger and video-call the teammates I used to sit beside."
// Revised (second pass): tightened to "an hour", dropped "so I can",
// "beside" for "next to", "the team" for "the teammates" — the punch
// lands on the absurd reversal: commuting to video-call people.
const JOKE =
  "I commute an hour to the office to sit at a hot desk beside a stranger and video-call the team I used to sit next to.";

// Guard: the Laugh-Off caps entries at 200 characters. Fail loudly
// rather than silently submitting an over-long line.
if (JOKE.length > 200) {
  throw new Error(`Entry is ${JOKE.length} chars, exceeds the 200-char limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
