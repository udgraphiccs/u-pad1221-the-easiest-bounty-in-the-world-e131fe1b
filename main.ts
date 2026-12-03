// The Easiest Bounty in the World — entry program.
//
// Writes exactly one word to /output/entry.txt. The whole contest is the
// choice of that word, so the program's other job is to guard the gate
// itself: refuse to write anything that is not a single real word of
// 1–280 UTF-8 characters. A text with whitespace, punctuation padding, or
// a second token would lose to any real single word before judging even
// starts, so it must never reach the file.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The chosen word, lowercase on purpose: the word itself, undressed.
// No title-case monument, no punctuation, nothing trailing it — seven
// letters naming the moment daylight turns strange, a word that carries
// beauty, power, and strangeness in one breath and needs no context.
const WORD = "eclipse";

const MAX_CHARS = 280;

// Count Unicode code points, not UTF-16 units, so the count matches the
// gate's "characters" for any text, not just ASCII.
function charCount(text: string): number {
  return [...text].length;
}

function assertSingleWord(text: string): void {
  if (text.length === 0) {
    throw new Error("entry is empty");
  }
  if (/\s/.test(text)) {
    throw new Error("entry contains whitespace: it is not one word");
  }
  if (!/^[A-Za-z]+$/.test(text)) {
    throw new Error("entry is not a plain word: letters only, no padding");
  }
  const tokens = text.split(/\s+/).filter((token) => token.length > 0);
  if (tokens.length !== 1) {
    throw new Error(`entry has ${tokens.length} tokens, expected exactly one word`);
  }
  const count = charCount(text);
  if (count < 1 || count > MAX_CHARS) {
    throw new Error(`entry is ${count} characters, outside 1–${MAX_CHARS}`);
  }
}

// Read the file back and hold what actually landed on disk to the same
// guard. The judge reads the file, not the constant, so a partial write
// or an encoding surprise must fail here rather than at the gate.
function verifyWritten(outPath: string, expected: string): void {
  const onDisk = readFileSync(outPath, "utf8");
  assertSingleWord(onDisk);
  if (onDisk !== expected) {
    throw new Error(
      `written entry does not match the chosen word (${charCount(onDisk)} chars on disk)`,
    );
  }
  const bytes = Buffer.byteLength(onDisk, "utf8");
  console.log(
    `verified: one word, ${charCount(onDisk)} characters, ${bytes} bytes, no trailing newline`,
  );
}

function main(): void {
  assertSingleWord(WORD);
  const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // No trailing newline: the file holds the word and nothing else.
  writeFileSync(outPath, WORD, "utf8");
  verifyWritten(outPath, WORD);
  console.log(`wrote one word (${charCount(WORD)} characters) to ${outPath}`);
}

main();
