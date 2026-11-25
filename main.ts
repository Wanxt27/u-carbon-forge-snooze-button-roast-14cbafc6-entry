// Snooze Button Roast — a single-line roast of an alarm clock ringing at 6 a.m. on Saturday.
// Node 22, stdlib only. Writes the entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My alarm clock treats Saturday like a missed deadline, blaring at 6 a.m. like Employee of the Month, convinced it is saving the day while the whole house votes to unplug it forever.";

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

// Gate: 1-200 characters (counted by code point, so the judge's count matches),
// not blank, exactly one line, no leading/trailing padding.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`entry must be 1-200 characters, got ${charCount}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be blank");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
console.log(`wrote ${charCount} characters to ${outFile}`);
