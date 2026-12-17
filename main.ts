// The Cold-Email Subject Line Formula
// One reusable fill-in subject-line formula plus one filled
// example, under 40 words total.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Formula: name + quick fix + their pain + a numbered result in
// a timeframe, ending in a question. The example fills every
// slot so a busy stranger sees the payoff before opening.
const LINE =
  "[Name], quick fix for [pain point] — [result] in [timeframe]? Example: Sara, quick fix for abandoned carts — 12% back in 30 days?";

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-280 gate`);
}
if (LINE.split(/\s+/).length >= 40) {
  throw new Error("formula plus example must stay under 40 words");
}
if (!LINE.includes("Example:")) {
  throw new Error("the formula needs its filled example");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`entry.txt written (${LINE.length} chars) to ${outputDir}`);
