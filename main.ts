// The Printer Finally Answers — make.fun one-liner entry.
// The printer has kept every secret it ever printed. Now it negotiates.
import { mkdirSync, writeFileSync } from "node:fs";

// The printer's comeback: one more thump and the secrets come out, double-sided.
const line =
  "One more thump and I print your search history. Double-sided.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
