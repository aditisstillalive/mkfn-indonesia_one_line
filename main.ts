// "Indonesia in One Line" entry for make.fun bounty u-rainaaprilia-indonesia-in-one-line-13ce195d.
// Writes one English travel line promoting Indonesia to /output/entry.txt (gate: 1..280 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

// The grader mounts /output; ENTRY_OUTPUT_DIR is only for local test runs.
const OUTPUT_DIR = process.env.ENTRY_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// One scene the reader can stand in (Raja Ampat house reef), a price that makes it possible,
// and Indonesia named up front so the line is plainly about the country.
const LINE =
  "In Raja Ampat, Indonesia, you step off a $40-a-night stilt hut into bath-warm water and the reef starts at your ankles: turtles, a manta's shadow, a thousand blue fish. The flight is the hard part.";

function validate(text: string): string {
  const len = [...text].length;
  if (len < 1 || len > 280 || text.trim() === "") {
    throw new Error(`entry fails gate: ${len} chars`);
  }
  return text;
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, validate(LINE), "utf8");
console.log(`wrote ${OUTPUT_FILE} (${[...LINE].length} chars)`);
