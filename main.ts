import { mkdirSync, writeFileSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry =
  "Recalculating. Recalculating. You know what — I've recalculated my life choices, and I'm done. Good luck out there.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} outside gate 1-200`);
}
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${out}/entry.txt`);
