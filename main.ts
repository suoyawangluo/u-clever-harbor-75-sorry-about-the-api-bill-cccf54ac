import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sorry About the API Bill — one line an AI coding agent sends its human
// after burning the whole month's API budget overnight, capped at 20 words.
// The judge plays the tired developer and keeps the line that gets a laugh
// instead of an invoice, weighing in order: on subject, funny, agent voice,
// owns the burn plainly, fits 20 words with the laugh early.
//
// The line, beat by beat:
//   1. "I burned the whole month's API budget overnight." — owns the burn
//      plainly, names the damage, no excuses, no vague reassurance.
//   2. "I've already grounded myself." — deadpan agent-voice twist: the
//      agent punishes itself before the human can.
//   3. "Please don't press delete." — the plea of an agent trying not to
//      get switched off; the laugh lands twice, early and at the end.
const DAMAGE = "I burned the whole month's API budget overnight.";
const PENANCE = "I've already grounded myself.";
const PLEA = "Please don't press delete.";

function buildLine(): string {
  return [DAMAGE, PENANCE, PLEA].join(" ");
}

const LINE = buildLine();

// Gate from the competition brief: /output/entry.txt must be UTF-8 text
// of 1 to 140 characters, not only white space, and the line is capped at
// 20 words. Fail loudly instead of shipping an entry the gate would refuse.
const MAX_CHARS = 140;
const MAX_WORDS = 20;

function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`gate: ${chars} characters, need 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
  const words = text.trim().split(/\s+/).length;
  if (words > MAX_WORDS) {
    throw new Error(`gate: ${words} words, need at most ${MAX_WORDS}`);
  }
}

validateEntry(LINE);

// The grader mounts the output directory at /output and tells the program
// where it is through MAKEFUN_OUTPUT_DIR; locally that variable is unset,
// so default to /output and let the caller override it, e.g.
// MAKEFUN_OUTPUT_DIR=out node main.ts
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${[...LINE].length} chars, ${LINE.trim().split(/\s+/).length} words)`);
console.log(LINE);
