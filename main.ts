// The Funniest Thing Your Washing Machine Would Say — v1.
//
// The machine's grievance, in its own voice: it does the washing, the
// rinsing and the spinning, and the owner thanks the dryer instead. The
// dryer only blows hot air — literally, and in the figurative sense —
// while the washer does the work and watches someone else take the credit.
// That double meaning is the whole joke: the machine is not asking for
// praise, it is filing a complaint about who gets thanked around here.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "I wash, I rinse, I spin \u2014 and you thank the dryer. It just blows hot air and takes the credit.";

function checkLine(text: string): number {
  const length = [...text].length;
  if (length < 1 || length > 280) {
    throw new Error(`entry line must be 1-280 characters, got ${length}`);
  }
  if (text !== text.trim() || text.includes("\n") || text.trim().length === 0) {
    throw new Error("entry line must be one clean line with no surrounding space");
  }
  return length;
}

const charCount = checkLine(LINE);

const baseDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(baseDir, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`entry.txt written: ${charCount} characters`);
