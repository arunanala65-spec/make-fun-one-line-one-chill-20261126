import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, One Chill — a single horror sentence under 200 characters.
// Gate (competition.yaml): UTF-8 text of 1 to 200 characters, not only white space.
const line =
  "The hospice chaplain quit visiting Rosa Alvarez after she started finishing his prayers in his late wife's voice — including the parts he had only ever said silently, inside his head.";

const charCount = [...line].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`Gate failed: entry must be 1-200 characters, got ${charCount}`);
}
if (line.trim().length === 0) {
  throw new Error("Gate failed: entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
