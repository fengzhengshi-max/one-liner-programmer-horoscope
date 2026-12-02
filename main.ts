// Funniest One-Line Programmer Horoscope — entry checker and writer.
//
// The entry below is the submission: one line, 144 characters, inside
// the 1-159 character limit. This script verifies those rules and then
// saves the line to /output/entry.txt. Re-running it always writes
// exactly the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Jupiter smiles on your career house this week: expect recognition, a rise in responsibility, and — the stars insist — absolutely no rise in pay.";

const MIN_CHARS = 1;
const MAX_CHARS = 159;
const OUTPUT_PATH = "/output/entry.txt";

function checkEntry(line: string): void {
  if (line.length === 0) {
    throw new Error("entry is empty");
  }
  if (line.trim() !== line) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (/\r|\n/.test(line)) {
    throw new Error("entry must be one line, no line breaks");
  }
  if (line.includes("  ")) {
    throw new Error("entry contains a double space");
  }
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} characters, allowed range is ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
}

try {
  checkEntry(ENTRY);
} catch (error) {
  console.error(`error: ${(error as Error).message}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-character entry to ${OUTPUT_PATH}`);
