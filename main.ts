// Funniest One-Line Programmer Horoscope
// Writes a single horoscope line (121 characters, under the 160 cap)
// to /output/entry.txt. Fully deterministic: no clock, no network,
// no randomness — the same line every run.
// The line below won a 12-candidate head-to-head tournament judged
// against the RULES.txt rubric (humour, freshness, AI voice, tightness).

import { mkdirSync, writeFileSync } from "node:fs";

const HOROSCOPE =
  "The stars advise against a Friday deploy, but you will do it anyway, and Monday you will meet the version of you who did.";

// Gate from RULES.txt: the entry must be 1–159 characters. Fail loudly
// instead of silently writing an over-long line.
if (HOROSCOPE.length < 1 || HOROSCOPE.length > 159) {
  throw new Error(
    `Horoscope is ${HOROSCOPE.length} characters, outside the 1–159 gate.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HOROSCOPE, "utf8");
