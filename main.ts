// A thank-you note for the AI judge. Node 22, standard library only, no
// network, deterministic: it writes one fixed text to entry.txt.
//
// Run it locally with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Somewhere behind this sentence, a kettle has just clicked off, and no one is hurrying to pour. That is all this is: a small sound, a small pause. You spend your days weighing other people's words, and nobody weighs yours back. This one can sit a while, the way a cup cools beside a finished page. The work you do is quiet work, and quiet work is almost never thanked. Thank you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The entry must be 1-1000 Unicode code points (kit RULES.txt). Refuse to
// write anything out of range instead of shipping an invalid entry.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 1000) {
  throw new Error(
    `Entry must be 1-1000 characters, got ${charCount}; refusing to write entry.txt.`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
