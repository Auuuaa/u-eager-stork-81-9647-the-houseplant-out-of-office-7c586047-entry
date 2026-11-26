// The Houseplant Out-of-Office: one out-of-office auto-reply, written by a fern.
// The line goes to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FIRST_HALF = "Out of office: ignored since March, thriving on spite";
const SECOND_HALF = "and one ray of sunlight. Please water the fern. I am the fern.";

// The fern speaks for itself: ignored since March, still answering email.
// Join the halves with one space so the reply stays a single line.
function assemble(): string {
  const parts = [FIRST_HALF, SECOND_HALF];
  return parts.join(" ");
}

// Guard the gate: the scorer only accepts 1 to 120 characters.
function checkLength(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > 120) {
    throw new Error(`entry is ${n} chars; the houseplant gate is 1-120`);
  }
}

function main(): void {
  const line = assemble();
  checkLength(line);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, line, "utf8");
  console.log(`wrote ${[...line].length} chars to ${target}`);
}

main();
