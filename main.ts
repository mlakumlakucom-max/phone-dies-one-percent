import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "At 1%, my phone becomes a hostage negotiator: 'Send that text if you want, but one of us isn't making it to the charger.'";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`${line.length} characters: ${line}`);
