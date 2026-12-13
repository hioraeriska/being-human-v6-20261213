// One-line review of being human: three small kindnesses, then the verdict.
// The beats are deliberately concrete — a spider rescue, named houseplants,
// and the household scissors nobody is allowed to borrow — because a review
// reads funnier when the evidence is specific and the rating overcommits.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const firstBeat = "Frees spiders with a cup and an apology";
const secondBeat = "names the houseplants";
const thirdBeat = "guards the good scissors";
const verdict = "five stars, would rehuman";
const rating = "★★★★★";

// Single sentence, eighteen words, star rating closing the line.
const review = `${firstBeat}, ${secondBeat}, ${thirdBeat} — ${verdict} ${rating}`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", "utf8");
console.log(review);
