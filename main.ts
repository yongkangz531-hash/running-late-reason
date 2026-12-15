// The Funniest Reason You Are Running Late Today — entry point.
// Running this file writes the one-line entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A hostage negotiation with a cat, sharpened three ways: a precise
// 8:47 timestamp makes it feel reported rather than invented, "tiny
// landlord" gives the cat a memorable character in two words, and the
// ransom still doubles — the second treat buys silence about caving,
// which is the escalation the joke turns on.
const entry: string =
  "I'm late because at 8:47 my cat sat on my keys, stared me down like a tiny landlord, and negotiated: one treat for the keys, a second for not telling anyone I caved.";

// Gate: entry.txt must be 1-200 characters, one unpadded line.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} chars, gate allows 1-200`);
}
if (entry !== entry.trim() || /[\r\n]/.test(entry)) {
  throw new Error("entry must be a single unpadded line");
}
for (const term of ["cat", "keys", "negotiated"]) {
  if (!entry.includes(term)) {
    throw new Error(`entry must mention ${term}`);
  }
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
