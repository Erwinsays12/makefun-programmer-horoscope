// Funniest One-Line Programmer Horoscope
// Writes a single horoscope line (121 characters, under the 160 cap)
// to /output/entry.txt. Fully deterministic: no clock, no network,
// no randomness — the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";

const HOROSCOPE =
  "The stars advise against a Friday deploy, but you will do it anyway, and Monday you will meet the version of you who did.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HOROSCOPE, "utf8");
