import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one invented word and its one-line definition (114 characters).
const WORD = "tabalanche";
const DEFINITION =
  "the avalanche of browser tabs you wake up to, 47 open and not one of them the page you actually need.";

// A dictionary line: the coined word, an em dash, then its definition.
function entryLine(word: string, definition: string): string {
  return `${word} — ${definition}`;
}

const LINE = entryLine(WORD, DEFINITION);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
