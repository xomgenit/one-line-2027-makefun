import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "In 2027, the top gold fund will hold more Bitcoin than gold — and still call itself conservative.";

const count = [...ENTRY].length;
if (count < 1 || count > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${count} outside gate 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
