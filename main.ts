// SOL Tomorrow: The Sharpest One-Line Call — entrypoint.
//
// Running `node main.ts` writes exactly one sentence to /output/entry.txt:
// 156 characters, UTF-8, no trailing newline. The program is fully
// deterministic: it uses only Node.js built-in modules, performs no
// network access, and contains no randomness.
//
// The call itself: SOL to $65.00 tomorrow, driven by Anza's quantum
// upgrade landing ahead of schedule — the shorts who sold the quantum
// scare are forced to cover, while dip-buyers under $60 chase the
// breakout through $63 resistance.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The harness fixes the output location.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The entry sentence, split into its three beats so each clause is
// readable on its own line. Joined with single spaces, they form the
// final one-liner exactly.
const BEATS: string[] = [
  "SOL hits $65.00 tomorrow as Anza's early quantum upgrade forces",
  "shorts who sold the scare to cover, with dip-buyers under $60",
  "chasing the breakout past $63.",
];

// Join the beats into the single entry sentence.
function buildEntry(): string {
  return BEATS.join(" ");
}

// The competition gate is 1-160 characters and exactly one sentence.
// Guard the output so a bad edit fails loudly instead of shipping.
function checkEntry(text: string): void {
  if (text.length !== 156) {
    throw new Error(`entry must be 156 characters, got ${text.length}`);
  }
  if (text.trim() !== text || text.endsWith("\n")) {
    throw new Error("entry must have no leading/trailing whitespace");
  }
  // Two periods in total: the decimal point inside "$65.00" and the
  // single sentence-ending period. No other sentence terminators.
  const periods = (text.match(/\./g) ?? []).length;
  if (periods !== 2 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
}

function main(): void {
  const entry = buildEntry();
  checkEntry(entry);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, entry, "utf8");
}

main();
