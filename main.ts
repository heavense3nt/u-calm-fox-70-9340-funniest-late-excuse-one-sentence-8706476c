// Entry #422 — "Funniest Late Excuse: One Sentence, Judged"
// Writes a single-sentence late excuse to /output/entry.txt.
// Gate: UTF-8 text, 1 to 199 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late \u2014 the lift broke down with a mime inside, and I couldn't leave until he'd finished explaining the problem in an invisible box.";

// Gate constants from the bounty rules: entry.txt must be UTF-8 text of
// 1 to 199 characters, not only whitespace, and a single sentence.
const MIN_CHARS = 1;
const MAX_CHARS = 199;
const SENTENCE_ENDERS = [".", "!", "?"];

// One sentence means exactly one sentence-ending mark, and it closes the
// text: no second sentence hiding after it, no trailing newline.
function validateExcuse(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `excuse is ${text.length} characters, must be ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  const enders = [...text].filter((ch) => SENTENCE_ENDERS.includes(ch));
  if (enders.length !== 1 || !SENTENCE_ENDERS.includes(text.at(-1) ?? "")) {
    throw new Error("excuse must be exactly one sentence");
  }
  if (text.endsWith("\n")) {
    throw new Error("excuse must not end with a newline");
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destination = join(outputDir, "entry.txt");

validateExcuse(EXCUSE);

mkdirSync(outputDir, { recursive: true });
writeFileSync(destination, EXCUSE, "utf8");
