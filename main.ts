import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Fixed an issue where the Moon arrived 1.3 seconds late every month; apologies to the tides.";

function main() {
  // One line, 1-180 chars, no trailing newline: exactly the patch note.
  if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.trim().length === 0) {
    throw new Error(`entry must be 1-180 chars, got ${ENTRY.length}`);
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
}

main();
