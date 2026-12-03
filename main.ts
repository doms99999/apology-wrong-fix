import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The winning line: certainty, wrong fix, and the bug briefly promoted.
const line =
  "My apologies: I was sure it was a permissions problem, so I made everyone an admin — including, for one glorious minute, the bug.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
