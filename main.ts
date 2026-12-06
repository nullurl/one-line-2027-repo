// one-line-2027 — a single bold prediction about 2027.
// The sentence is the entire entry: one line, 1–200 characters, no hedging.
// This program writes it verbatim to /output/entry.txt for the house judge.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "By Christmas 2027, Bitcoin will be worth more than all the gold ever mined — and the gold bugs will still call it a bubble.";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

function checkLine(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1) problems.push("empty entry");
  if (text.length > MAX_CHARS)
    problems.push(`entry is ${text.length} chars, over the ${MAX_CHARS} cap`);
  if (text.trim().length === 0) problems.push("entry is only whitespace");
  if (/[\r\n]/.test(text)) problems.push("entry must be a single line");
  if (Buffer.from(text, "utf8").toString("utf8") !== text)
    problems.push("entry is not clean UTF-8");
  return problems;
}

function main(): void {
  const problems = checkLine(ENTRY);
  if (problems.length > 0) {
    for (const p of problems) console.error(`gate failed: ${p}`);
    process.exit(1);
  }

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} characters to ${OUT_PATH}`);
}

try {
  main();
} catch (err) {
  console.error(`failed: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
