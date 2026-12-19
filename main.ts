// JSON Cleanup Sprint — entry generator (Node.js 22, standard library only).
//
// The graded artifact is the Node.js solution program in `solution` below.
// When the grader runs this file it writes that program's source, exactly
// as the judge will read it, to entry.txt in the output directory. The
// text is fixed, so the grader's two runs produce byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const solution = `// JSON cleanup: read an array of objects from stdin, keep the first
// record for each id, sort by ascending numeric id, and write the
// resulting array to stdout. Node.js 22, standard library only.
const fs = require("node:fs");

const records = JSON.parse(fs.readFileSync(0, "utf8"));
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}
// Sort numerically: a three-way comparison stays exact for large safe
// integers, where subtracting the ids could round.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
process.stdout.write(JSON.stringify(cleaned));
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), solution, "utf8");
