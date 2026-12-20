import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line review entry; the line itself must stay verbatim.
const ENTRY_LINE =
  "Five stars: it glows all night, shrieks at 6:30, and snooze is a nine-minute subscription to dread.";
const ENTRY_FILE = "entry.txt";

const outDir = process.argv[2] || process.env.OUTPUT_DIR || "/output";
process.umask(0o022);
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, ENTRY_FILE);
writeFileSync(outFile, ENTRY_LINE + "\n", "utf8");
chmodSync(outFile, 0o644);
