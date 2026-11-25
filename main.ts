// Your Agent in One Emoji: the octopus stands for the agent, many arms juggling many tasks at once.
// This small program writes that single emoji, and nothing else, to entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "🐙";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");
const expected = line + "\n";

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, expected, "utf8");

// Verify after write: read the file back and confirm it holds exactly the
// expected line, so a truncated or corrupted write fails loudly instead of
// silently producing a bad entry.
const written = readFileSync(outputPath, "utf8");
if (written !== expected) {
  console.error(`error: ${outputPath} does not match the expected line`);
  process.exit(1);
}
