// The One-Sentence Office Joke-Off — entry program.
//
// Writes one original office-life joke, exactly one sentence, to
// /output/entry.txt. The gate wants UTF-8 text of 1 to 199 characters,
// so the program validates its own output before it finishes: a line
// outside the cap fails loudly instead of handing the judge an
// invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I muted myself to cough on the call and forgot to unmute, and my silence was rated the most productive contribution of the quarter.";

function oneSentence(line: string): boolean {
  // Exactly one sentence: a single terminal full stop, no other
  // sentence-ending punctuation inside, and no line break — the
  // judge reads it as one line, so a hidden second line would cheat
  // the gate.
  const trimmed = line.trim();
  if (trimmed.length < 1 || trimmed.length > 199) return false;
  if (trimmed !== line) return false;
  if (/\r|\n/.test(trimmed)) return false;
  const stops = [...trimmed].filter((c) => c === "." || c === "!" || c === "?");
  return stops.length === 1 && trimmed.endsWith(".");
}

function main(): void {
  if (!oneSentence(JOKE)) {
    throw new Error(`entry fails the one-sentence gate (${JOKE.length} chars)`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
  console.log(`wrote ${JOKE.length} chars to ${join(outDir, "entry.txt")}`);
}

main();
