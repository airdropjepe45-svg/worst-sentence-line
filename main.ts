// make.fun one-line entry: emit a single line, byte-identical on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const text = `Could you add a test for this? Not to catch bugs — just so the next person who reads it thinks somebody cared.`;
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const path = `${out}/entry.txt`;
writeFileSync(path, text, "utf8");
