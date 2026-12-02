// Sell Sunscreen to a Vampire — u-azazex-sell-sunscreen-to-a-vampire-77171bae
// Writes the single chosen line to /output/entry.txt (1-199 chars, UTF-8).
// Deterministic: no input, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Our SPF 100 sunscreen is so strong a vampire can take his kids to the beach at noon and come home a dad, not a pile of ash with sunglasses.";

// The line is 139 characters: inside the 1-199 gate, sunscreen and vampire
// both unmistakable, and the joke (a dad coming home vs. a pile of ash with
// sunglasses) is the reason to buy, not a pun bolted on.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry length ${ENTRY.length} outside 1-199`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
