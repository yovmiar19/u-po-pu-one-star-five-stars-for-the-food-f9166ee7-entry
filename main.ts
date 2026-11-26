// One Star, Five Stars for the Food
// make.fun entry: an alien tourist gives planet Earth a one-star review
// while slipping in a real compliment about the food.
// Writes the single-sentence review to /output/entry.txt.

import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "I’m an alien giving Earth one star because your oceans tried to eat me and your sun tried to fry me, but your butter chicken was so perfect I considered starting a diplomatic relationship.";

// Gate: one line, 1-200 chars, exactly ONE sentence.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 chars, got ${LINE.length}`);
}
if (LINE.trim().split(/\s+/).length < 2 || (LINE.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
