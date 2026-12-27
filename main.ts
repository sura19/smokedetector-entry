// Smoke Detector Restaurant Review entry.
// Writes one line: the kitchen smoke detector's review of a burnt dinner.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after a first run and a fresh sweep of the visible field: the
// crowded "One star: I screamed ... while he waved/fanned ... and called
// it '<euphemism>'" shape is dropped entirely. The detector now resigns
// as kitchen critic in the first words, escalates through the week's burnt
// dinners, and lands on the absurd specific: tomato soup, on fire.
const review =
  "Resigning as kitchen critic: three burnt dinners this week, and tonight he set fire to tomato soup. Tomato soup.";

// Gate: exactly one line, 1-180 characters, not only whitespace.
if (review.includes("\n") || review.includes("\r")) {
  throw new Error("review must be a single line");
}
if (review.trim().length === 0 || review.length > 180) {
  throw new Error(`review length ${review.length} is outside the 1-180 gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", "utf8");
