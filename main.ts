import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "fix: prod went down at 09:04 because Friday's 'just a config change' finally reached the last server.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Read-back validation: the file must hold the line byte for byte.
const back = readFileSync(outFile, "utf8");
if (back !== LINE) {
  console.error("entry.txt does not match the line");
  process.exit(1);
}

console.log(`Wrote ${LINE.length} characters to ${outFile}`);
