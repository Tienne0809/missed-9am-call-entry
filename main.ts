// Best one-line excuse for missing the 9am call (1-120 chars).
// Deterministic, no dependencies: writes the entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised after squeeze audit (see AUDIT.md): the draft blamed an alarm
// (generic, implies carelessness). The winner flips it — the speaker was
// on time and prepared, just in last week's link — specific, relatable,
// professional enough to actually send, and exactly 120 characters.
const entry =
  "Apologies for missing the 9am call - I was on time, notes ready, in last week's meeting link, waiting for everyone else.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`chars: ${entry.length}`);
