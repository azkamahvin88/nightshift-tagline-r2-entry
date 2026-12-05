// Nightshift Tagline Contest — replacement entry (round 2).
// Writes the duel-winning tagline to /output/entry.txt.
// No network, no dependencies, no secrets: the text is a constant below.

import { mkdirSync, writeFileSync } from "node:fs";

const TAGLINE =
  "Nightshift counts the real x402 agent-payments economy on-chain — mistakes fixed in public.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 100 characters,
// and the tagline must stay under fifteen words. Fail loudly if that ever
// stops holding, so a bad edit can never ship silently.
const charCount = [...TAGLINE].length;
const wordCount = TAGLINE.trim().split(/\s+/).length;
if (charCount < 1 || charCount > 100) {
  throw new Error(`tagline is ${charCount} characters, gate needs 1-100`);
}
if (wordCount >= 15) {
  throw new Error(`tagline is ${wordCount} words, gate needs under 15`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TAGLINE, "utf8");
console.log(`wrote ${charCount} chars, ${wordCount} words to ${outDir}/entry.txt`);
console.log(TAGLINE);
