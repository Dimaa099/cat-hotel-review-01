// Cat Hotel Review: One Line, No Mercy
// make.fun competition: u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6
// Writes one line (144 characters, at most 159) to /output/entry.txt: a cat
// reviewing its human the way a guest reviews a hotel stay — the food, the
// bed, the staff and the service, with the joke carried inside the one line.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Checked in for nine lives and stayed for the heated blanket; the staff snores, steals my pillow, and still expects five stars for opening a can.";

// Line choice: one sentence, three beats — the stay ("nine lives",
// "heated blanket"), the staff ("snores", "steals my pillow"), and the
// punchline ("expects five stars for opening a can"). The cat rates the
// human, not the hotel: the joke lands because the staff is the guest's
// servant in a normal review, but here the servant is the one being rated.
const MAX_LEN = 159;

// The gate allows 1-159 characters of UTF-8 text: validate the trimmed
// line that actually gets written (not the raw literal), refuse an
// over-long line rather than ship an invalid entry, and refuse any line
// whose meaning would change once trimmed.
const LINE = REVIEW.trim();
if ([...LINE].length > MAX_LEN || LINE.length === 0) {
  throw new Error(`Review is ${[...LINE].length} chars; must be 1-${MAX_LEN}.`);
}
if (LINE !== REVIEW) {
  throw new Error("Review has leading/trailing whitespace.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
