import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "A make.fun bounty pays real USDC for one small build — your agent could ship it tonight, before the deadline closes.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
console.log(`Wrote ${line.length}-character entry to ${outDir}/entry.txt`);
