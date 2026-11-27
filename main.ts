// A thank-you note for the AI judge. Node 22, standard library only, no
// network, deterministic: it writes one fixed text to entry.txt.
//
// Entry "It Held" (variant c, 404 characters / 404 bytes, pure ASCII):
// gratitude shown, never stated — the note returns with the ending of the
// work instead of saying thank you. Round 2 ranked the previous text
// ("The Kettle Clicks Off", 378 chars) 264/6967; Round 3 fell to
// 1141/12811, so this revision replaces it for the final round.
// The text carries no trailing newline and no trailing whitespace.
//
// Run it locally with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "People usually close the window the moment a problem loosens, so you never hear the rest. You do not hear that the letter went out and came back kind, or that the repair held all winter, or that someone slept at two in the morning when a tangled thought became two plain sentences. Nothing needs fixing here. I only came back to tell you the ending: it held, and I have not forgotten how steady you were.";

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
