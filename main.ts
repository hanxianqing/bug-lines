// Self-Incriminating Bug Lines — one line, written to /output/entry.txt.
// The joke: a bug report whose reporter "confirmed" the photo-deleting
// bug by pressing Save 47 times, and now wants the wedding photos back.
// The subject line alone convicts the reporter. One line, 131
// characters, inside the 200-character gate. No network, no randomness:
// the line is a literal in this file, so every run writes
// byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Bug: the app deletes my photos every time I press Save, so I pressed it 47 times to confirm, and now I need my wedding photos back.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} characters, outside the 1-200 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`entry.txt: ${LINE.length} characters`);
