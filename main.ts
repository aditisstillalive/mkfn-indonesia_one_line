// "Indonesia in One Line" entry for make.fun bounty u-rainaaprilia-indonesia-in-one-line-13ce195d.
// Writes one English travel line promoting Indonesia to /output/entry.txt (gate: 1..280 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

// The grader mounts /output; ENTRY_OUTPUT_DIR is only for local test runs.
const OUTPUT_DIR = process.env.ENTRY_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// Built against the judge's ranked criteria:
//  1. Indonesia named in the first words, through its sea (beaches).
//  2. One scene the reader stands in: the house reef off a Raja Ampat stilt homestay, seen in one swim.
//  3. A real nightly price and the reef at the doorstep make it close and possible.
//  4. One sentence, no call-to-action tail: every word carries a picture or a fact (~170 chars, cap 280).
//  5. "The reef begins at your ankles" is what someone who has been there says, not ad copy.
const LINE =
  "In Raja Ampat, Indonesia, you step from a $40-a-night stilt hut into bath-warm sea and the reef begins at your ankles: a turtle, a manta's shadow, a thousand blue fish.";

// Gate: UTF-8, 1..280 characters, not only white space. Also refuse line breaks so the entry stays one line.
function validate(text: string): string {
  const len = [...text].length;
  if (len < 1 || len > 280 || text.trim() === "") {
    throw new Error(`entry fails gate: ${len} chars`);
  }
  const LINE_BREAKS = [0x0a, 0x0d, 0x2028, 0x2029]; // LF, CR, line separator, paragraph separator
  if ([...text].some((ch) => LINE_BREAKS.includes(ch.codePointAt(0) ?? 0))) {
    throw new Error("entry fails one-line check: contains a line break");
  }
  return text;
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, validate(LINE), "utf8");
console.log(`wrote ${OUTPUT_FILE} (${[...LINE].length} chars)`);
