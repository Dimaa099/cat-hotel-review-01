// Cat Hotel Review: One Line, No Mercy
// make.fun competition: u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6
// Writes one line (144 characters, at most 159) to /output/entry.txt: a cat
// reviewing its human the way a guest reviews a hotel stay — the food, the
// bed, the staff and the service, with the joke carried inside the one line.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Checked in for nine lives and stayed for the heated blanket; the staff snores, steals my pillow, and still expects five stars for opening a can.";

// The gate allows 1-159 characters of UTF-8 text: refuse to write an
// over-long line rather than ship an invalid entry.
if ([...REVIEW].length > 159 || REVIEW.trim().length === 0) {
  throw new Error(`Review is ${[...REVIEW].length} chars; must be 1-159.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW + "\n", "utf8");
console.log(`Wrote ${REVIEW.length} chars to /output/entry.txt`);
