// One Star, Five Stars for the Food — Opus rebuild pick (157 chars, one sentence).
// An alien tourist gives planet Earth a one-star review while slipping in a
// real compliment about the food.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Earth's atmosphere gave my third lung a rash and nobody understood my tentacle gestures, but the rendang was the finest thing I've tasted in twelve galaxies.";

// Gate: one line, 1-200 chars, exactly ONE sentence (a single terminal period,
// no other periods anywhere in the line), and no trailing newline in the output.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 chars, got ${LINE.length}`);
}
if ((LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
