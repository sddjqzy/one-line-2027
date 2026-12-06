import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "In 2027 Bitcoin crosses $1 million, gold finally admits it is just shiny Bitcoin for people who fear Wi-Fi, and AI writes the headlines about both.";

// The harness runs the program with MAKEFUN_OUTPUT_DIR set; fall back to
// the documented /output directory when it is not provided.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");

// Read back and verify: the file must be byte-identical to the entry held
// in memory, and within the 1-200 character gate, otherwise fail loudly.
const written = readFileSync(outputPath, "utf8");
if (written !== ENTRY) {
  throw new Error(
    `entry.txt mismatch: wrote ${ENTRY.length} chars, read back ${written.length} chars`,
  );
}
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-200 gate`);
}
