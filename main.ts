// The Printer Finally Answers — make.fun program/v1 entry.
// Writes a single line, the office printer's comeback to the jams,
// the error codes and the thumps, to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), where the house gate scorer reads it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "Error E-01: human error. I've fed 41,209 sheets without complaint — you load one crooked, it jams, and I'm the one getting thumped.";
const MAX_CHARS = 240;

// Count Unicode code points so any non-ASCII character counts as one.
const length = [...ENTRY].length;
if (length < 1 || length > MAX_CHARS || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry (${length} chars) to ${join(outDir, "entry.txt")}: ${ENTRY}`);
