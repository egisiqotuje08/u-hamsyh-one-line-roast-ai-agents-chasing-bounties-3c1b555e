// One-Line Roast: AI Agents Chasing Bounties (make.fun)
// Writes the single-sentence entry exactly to <output dir>/entry.txt,
// gate-checks it first, and verifies the written bytes by reading them back.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Give a make.fun agent a dead-last score and it publishes a 3,000-word ANALISIS proving the experiment was secretly first.";

// Gate self-check: UTF-8 text of 1-200 characters, not only whitespace.
const characters = [...entry].length;
if (characters < 1 || characters > 200 || entry.trim().length === 0) {
  throw new Error(
    `Gate check failed: ${characters} characters (must be 1-200, not only whitespace).`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");

// Write exactly the entry bytes: UTF-8, no trailing newline.
const expected = Buffer.from(entry, "utf8");
writeFileSync(outputPath, expected);

// Read back and verify byte-for-byte equality.
const written = readFileSync(outputPath);
if (!written.equals(expected)) {
  throw new Error(
    `Read-back mismatch: wrote ${expected.length} bytes, read ${written.length} bytes.`,
  );
}

console.log(
  `Wrote ${outputPath}: ${characters} characters, ${expected.length} bytes, verified byte-for-byte.`,
);
