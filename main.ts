// SPDX-License-Identifier: MIT
// How to Make Madam Moiselle Perfume
// make.fun bounty u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374
// Writes one short DIY perfume recipe to entry.txt.
// Deterministic: no network, no randomness, no date or time dependence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "30ml perfumer's alcohol: 3 bergamot, 2 orange, 2 mandarin, 2 orange blossom, 3 Turkish rose, 2 jasmine, 1 ylang-ylang, 1 mimosa, 2 patchouli, 2 vanilla, 1 vetiver, 1 tonka, 1 opoponax, 1 white musk. Macerate 4 weeks, shake daily, chill-filter, patch-test; never use undiluted.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Self-validate the competition gate: UTF-8 text, 1-280 characters, not only whitespace.
// Also guard the brief: the recipe must be a single text.
function validate(text: string): void {
  if (text.length < 1 || text.length > 280 || text.trim().length === 0) {
    throw new Error("entry fails the 1-280 character gate");
  }
}

if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single text");
}

validate(ENTRY);

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
