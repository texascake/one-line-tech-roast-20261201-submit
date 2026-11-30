// The One-Line Tech Roast — entry program (Node 22, stdlib only).
// Writes one line roasting tech to /output/entry.txt.
// The line: 80 characters, plain words, roasts the software update itself.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The update is 2GB. The changelog says 'bug fixes'. The bug was me, believing it.";

// The gate allows 1–160 characters: fail loudly rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-160 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
