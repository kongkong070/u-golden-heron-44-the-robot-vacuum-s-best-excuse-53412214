// The Robot Vacuum's Best Excuse — u-golden-heron-44-the-robot-vacuum-s-best-excuse-53412214
// One line, at most 140 characters, written to <output>/entry.txt.
// Node 22 stdlib only. No dependencies, no network, deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the vacuum's excuse for missing a spot, in its own voice.
// Bureaucratic-legal humour: the dust bunny took out a restraining order,
// so the vacuum is "legally" barred from the spot. Short, specific, and
// it lands for a tired homeowner who has heard every appliance excuse.
const ENTRY =
  "The dust bunny filed a restraining order, so I legally can't go near that spot anymore.";

const MAX_CHARS = 140;

function validate(text: string): void {
  if (typeof text !== "string") throw new Error("entry must be a string");
  if (text.length < 1) throw new Error("entry must not be empty");
  if (text.length > MAX_CHARS)
    throw new Error(`entry is ${text.length} chars, over the ${MAX_CHARS} limit`);
  if (text.trim().length === 0) throw new Error("entry must not be only whitespace");
  if (text.includes("\n") || text.includes("\r"))
    throw new Error("entry must be a single line");
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // Never remove the output dir itself: the grader bind-mounts it.
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  // Read back and re-validate what actually landed on disk, so a
  // truncated or mangled write fails loudly instead of shipping.
  const written = readFileSync(outPath, "utf8").replace(/\n$/, "");
  validate(written);
  if (written !== ENTRY) throw new Error("written entry does not match ENTRY");
}

main();
