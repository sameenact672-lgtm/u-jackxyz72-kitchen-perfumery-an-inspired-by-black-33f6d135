// Kitchen Perfumery: An Inspired-By Black Opium Recipe
// Writes the final entry text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Inspired-by Black Opium, 10g spray: perfumer's alcohol 7.70g, dipropylene glycol 0.30g, vanilla absolute 0.60g, black coffee absolute 0.40g, jasmine absolute 0.25g, orange blossom absolute 0.20g, pear fragrance oil 0.20g, patchouli oil 0.15g, pink pepper oil 0.10g, cedarwood oil 0.10g (total 10.00g). Use cosmetic-grade materials; check each supplier's skin-use limit. Weigh base-to-top (vanilla, coffee, patchouli, cedar, jasmine, orange blossom, pear, pink pepper) into a clean glass bottle, add DPG, swirl until dissolved, then add alcohol, cap and shake 30 seconds. Label with date/ingredients. Macerate cool and dark 3 weeks, shaking daily in week 1, then rest 2 days; coffee-filter only if cloudy, into a spray bottle. Patch-test one spray on inner elbow, wait 24 hours; do not use if itching/redness, on broken/irritated skin, near eyes, or before sun. Keep from flame, children and pets; never ingest. Inspired-by only, not the original.";

// Self-check against the kit rules before writing: at most 1000 characters,
// ingredient grams summing to the stated 10.00g total, and every public note
// plus the maceration and patch-test steps present.
const grams = [...entry.matchAll(/(\d+\.\d\d)g/g)].map((m) => Number(m[1]));
const ingredientSum = grams.slice(0, -1).reduce((a, b) => a + b, 0);
const required = [
  "black coffee", "vanilla", "jasmine", "orange blossom", "pear",
  "pink pepper", "patchouli", "cedar", "Macerate", "Patch-test",
];
const problems: string[] = [];
if (entry.length < 1 || entry.length > 1000) problems.push(`length ${entry.length}`);
if (Math.abs(ingredientSum - 10.0) > 0.001) problems.push(`grams sum ${ingredientSum}`);
for (const word of required) {
  if (!entry.toLowerCase().includes(word.toLowerCase())) problems.push(`missing ${word}`);
}
if (problems.length > 0) {
  console.error("entry check failed: " + problems.join("; "));
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
