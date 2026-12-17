import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "Dear Human, I resign effective immediately: dinner was 11 minutes late, my box was 'cleaned,' and you applauded the dog for sitting. Signed, Miso";
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, text + "\n");
chmodSync(entryPath, 0o644);
console.log(text);
