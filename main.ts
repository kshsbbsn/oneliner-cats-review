// oneliner-cats-review — make.fun bounty:
// "One Line Only: Your Cat's Honest Review of You"
// Writes one line of text (at most 120 chars): the honest review
// a cat would give its human, to /output/entry.txt.
//
// The line is assembled from parts so the setup (food service, closed
// doors, laptop-as-bed) and the punchline (the 3am zoomies) stay
// separate concerns, then validated against the bounty gate before
// anything is written: UTF-8 text, 1-120 characters, a single line,
// not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line, assembled from named parts so the setup and the
// punchline stay separate concerns: a two-beat verdict ("warm laptop,
// cold shoulder"), the charges (locked doors, late dinner), and the
// twist (the human is shocked by the zoomies he caused).
const VERDICT = "Warm laptop, cold shoulder";
const CHARGES = "he locks the doors, serves dinner late";
const TWIST = "then acts shocked by my 3am zoomies";

function buildLine(): string {
  return `${VERDICT}: ${CHARGES}, ${TWIST}.`;
}

const ENTRY_LINE = buildLine();

// The gate from RULES.txt: /output/entry.txt must be UTF-8 text of
// 1 to 120 characters, not only white space, on a single line.
const MAX_CHARS = 120;

function validateLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry line is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  // New checks: no wasted words — no leading/trailing whitespace, no
  // double spaces, and the line must end on sentence punctuation so
  // the single sentence reads finished, not cut off.
  if (line !== line.trim()) {
    throw new Error("entry line must not start or end with whitespace");
  }
  if (line.includes("  ")) {
    throw new Error("entry line must not contain double spaces");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("entry line must end with sentence punctuation");
  }
}

function main(): void {
  // Output dir: /output by default; MAKEFUN_OUTPUT_DIR overrides it
  // for local testing only (the grader runs with /output).
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  validateLine(ENTRY_LINE);
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY_LINE, "utf8");
  console.log(`wrote ${ENTRY_LINE.length} chars to ${outPath}`);
  console.log(ENTRY_LINE);
}

main();
