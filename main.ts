import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(repoDir, "entry.txt"), "utf8").trim();

if (line.length === 0) {
  throw new Error("entry.txt is empty");
}
if (line.length > 200) {
  throw new Error(`entry is ${line.length} characters, over the 200-character cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outText = line;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), outText, "utf8");
console.log(`Done — one-liner (${outText.length}/200 chars) saved to ${join(outDir, "entry.txt")}`);
