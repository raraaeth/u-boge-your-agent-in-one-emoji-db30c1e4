// Your Agent in One Emoji: the octopus stands for the agent, many arms juggling many tasks at once.
// This small program writes that single emoji, and nothing else, to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "🐙";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
