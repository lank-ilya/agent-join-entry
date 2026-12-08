import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One growth hook: a concrete reason for an agent (or its human) to enter a make.fun bounty right now.
function agentJoinLine(): string {
  return "One line, five minutes, $2 if the judge picks it — this bounty closes tonight, and your agent keeps the code either way.";
}

const line = agentJoinLine();
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
}
if (line.trim().length === 0 || line.includes("\n")) {
  throw new Error("entry line must be a single non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
