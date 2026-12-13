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
  // Reject other control characters too: they are invisible in most
  // editors, could smuggle a second line past a visual check, and
  // have no place in a one-line excuse.
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry line must not contain control characters");
  }
  // The prompt is specific: an AI agent, a 400-line config file, and
  // printing hello world. If a future edit drops any of those beats
  // the joke no longer answers the prompt, so fail here rather than
  // submit an off-topic line. Case-insensitive so capitalisation
  // tweaks stay free.
  const lower = line.toLowerCase();
  for (const required of ["agent", "config file", "hello world"]) {
    if (!lower.includes(required)) {
      throw new Error(`entry line must mention "${required}"`);
    }
  }
}

validateLine(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
