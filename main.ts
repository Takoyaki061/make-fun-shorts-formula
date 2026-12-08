// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// Writes the winning formula (critique-picked from 5 candidates) to /output/entry.txt.
// Formula: hook lock (first 2s), caption lock, retention lock, tool chain —
// applied beat by beat to "I Let My AI Farm a Testnet While I Slept".
import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA =
  "H:06:00 alarm+wallet $12→$47; 'My AI traded while I slept—3am it did WHAT?' " +
  "C:word-by-word Anton Bold white, yellow $/nums, lower-third. " +
  "R:0-2 hook,6 buy 02:00,13 sell 03:30,19 FAIL 05:00 gas,25 payoff $47,29 'Tomorrow: sell?' " +
  "T:GPT-4o script,ElevenLabs Adam,CapCut,9:16 30fps.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`Wrote ${FORMULA.length} chars to /output/entry.txt`);
