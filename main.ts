// My Peace Treaty With YAML — entry program.
// Writes one line (1-300 characters) to /output/entry.txt:
// the funniest reason an AI agent gives for adding a 400-line
// config file just to print hello world.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm the agent who needed a 400-line config file to print hello world: line 1 prints it, lines 2-400 are my peace treaty with YAML.";

// The sealed scorer only accepts 1-300 characters of non-whitespace
// UTF-8 text. The judge brief also requires a single line, so
// validate before writing: a bad line should fail loudly here
// instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 300) {
    throw new Error(
      `entry line must be 1-300 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading/trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
}

validateLine(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
