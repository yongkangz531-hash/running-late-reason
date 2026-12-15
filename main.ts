// One Line: The Funniest Reason You Are Running Late Today
//
// Creative approach:
// I wanted the excuse to feel like a tiny hostage negotiation rather
// than a generic "my pet slowed me down" line. A specific clock time
// (8:07) makes the scene feel observed instead of invented, and
// giving the cat a mob-boss persona turns a household annoyance into
// a character with demands, leverage, and territory.
// The joke escalates in three beats: first the ransom is ordinary
// (two treats), then it gets personal (a chin scratch), and finally
// it becomes absurdly bureaucratic (formal recognition that the
// hallway is his toll road). That last demand is the punchline, so
// it lands at the very end of the sentence where it can linger.
// The whole entry stays on one line and comfortably under the
// 200-character limit so it reads as a single breathless excuse.

const entry =
  "My cat, a tiny orange mob boss, sat on my keys at 8:07 and demanded two treats, a chin scratch, and formal recognition that the hallway is his toll road.";

// Validate the contest constraints before writing anything out:
// the entry must be between 1 and 200 characters long and must be
// a single line with no embedded newline characters.
const length = [...entry].length;
if (length < 1 || length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${length}.`);
}
if (/[\r\n]/.test(entry)) {
  throw new Error("Entry must be a single line.");
}

// Write the entry to entry.txt inside the output directory that
// make.fun provides, falling back to /output when it is not set.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry + "\n", "utf8");

console.log(entry);
console.log(`(${length} characters, written to ${outputPath})`);
