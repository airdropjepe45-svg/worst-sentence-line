// One-line make.fun entry: emit a single sentence, byte-identical on every run.
// No trailing newline: the file holds exactly the sentence, nothing else.
import * as fs from "node:fs";

const fragments = [
  "Could you add a test for this?",
  "Not to catch bugs — just so the next person who reads it",
  "thinks somebody cared.",
];
const sentence = fragments.join(" ");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(`${outputDir}/entry.txt`, sentence, "utf8");
