// Your Umbrella Broke in the Rain: One Sentence, Its Funniest Excuse.
// The umbrella's defence, in a single sentence: the rain came in
// sideways, the bus splashed up from the puddle, and a six-dollar
// umbrella was being asked to do the work of a roof.
// Writes the sentence to entry.txt under the output directory, per
// the bounty gate (plain text, one sentence, at most 200 characters).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "In my defense, the rain came in sideways, the bus splashed up " +
  "from the puddle, and I am a six-dollar umbrella — you were " +
  "asking me to do the work of a roof.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const ENTRY_PATH = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 200;

function checkGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > MAX_CHARS) {
    throw new Error(`entry is ${length} characters, gate allows 1-${MAX_CHARS}`);
  }
  if (text.trim() !== text || text.trim().length === 0) {
    throw new Error("entry must not be blank or padded with spaces");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  const sentenceEnds = text.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (sentenceEnds.length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  if (/https?:\/\/|www\./i.test(text)) {
    throw new Error("entry must not contain a URL");
  }
  if (text.includes("#")) {
    throw new Error("entry must not contain a hashtag");
  }
}

function main(): void {
  checkGate(EXCUSE);
  // The gate reads entry.txt as UTF-8 (the em dash must survive),
  // so prove the round trip before anything touches disk.
  if (Buffer.from(EXCUSE, "utf8").toString("utf8") !== EXCUSE) {
    throw new Error("entry does not round-trip as UTF-8");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(ENTRY_PATH, EXCUSE, "utf8");
  const readBack = readFileSync(ENTRY_PATH, "utf8");
  if (readBack !== EXCUSE) {
    throw new Error("written entry does not match the excuse");
  }
  checkGate(readBack);
  console.log(
    `entry.txt written and verified (${[...EXCUSE].length} characters)`,
  );
}

main();
