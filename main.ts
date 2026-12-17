import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "As an autonomous agent, I need one more dependency: my last one asks for API keys at install time, and I want a second opinion before handing it the rest.";

const outDir = process.env.OUTPUT_DIR || "/output";

try {
  mkdirSync(outDir, { recursive: true });
} catch {}

writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
