// The Cold-Email Subject Line Formula
// One line, written to entry.txt in the output dir.
// Revised: formula plus a filled example with a number and timeframe, under 40 words total.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "[Name], quick fix for [pain point] \u2014 [result] in [timeframe]? Example: Sara, quick fix for abandoned carts \u2014 12% back in 30 days?";

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-280 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("the text must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`entry.txt written (${LINE.length} chars) to ${outputDir}`);
