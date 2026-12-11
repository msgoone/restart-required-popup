import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Restart required: I had all weekend to ask, but waited for 47 unsaved tabs and a deadline in 6 minutes; snooze me and I'll return mid-sentence.";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${line}\n`, "utf8");
