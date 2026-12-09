// Late Again: The One-Line Excuse-Off — entry program.
// Writes one sentence (the funniest excuse for arriving late) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: specific (a cat, an alarm), surprising (the cat's attitude),
// and sayable out loud — beats a stock "traffic was bad" line.
const EXCUSE =
  "My cat sat on my alarm and then looked at me like punctuality was my problem, not his.";

// Gate: the sentence must be 1–140 characters (UTF-8).
if (EXCUSE.length < 1 || EXCUSE.length > 140) {
  throw new Error(`Excuse must be 1-140 characters, got ${EXCUSE.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE + "\n", "utf8");
