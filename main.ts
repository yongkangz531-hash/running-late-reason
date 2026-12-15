// The Funniest Reason You Are Running Late Today — entry point.
// Running this file writes the one-line entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A hostage negotiation with a cat: keys, eye contact, and a ransom that
// doubles because the second treat buys silence about the first — the
// escalation is the joke, and it fits in one breath.
const entry: string =
  "I'm late because my cat sat on my keys, looked me in the eye, and negotiated: one treat for the keys, a second for not telling anyone I paid.";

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
