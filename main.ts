// Revision note: first-record-wins dedupe plus ascending numeric sort
// still matches the brief exactly; program text unchanged.
// JSON Cleanup Sprint — writes the judged program's source code to
// entry.txt in the output directory (gate: UTF-8 text, 1-1000 characters,
// not only white space). The program itself is a Node.js 22 standard-
// library script: it reads a JSON array of objects from stdin, keeps the
// first record for each id, sorts survivors by ascending numeric id, and
// writes the resulting JSON array to stdout with every field preserved.
// Revision: the first draft sorted with `a.id - b.id`; the comparator now
// compares ids directly, so negative and large safe-integer ids order
// numerically with no subtraction-overflow doubt, and a Map gives one
// linear pass that keeps the first record per id.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const program = `// Keep the first record per id, sort by numeric id, preserve all fields.
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { input += chunk; });
process.stdin.on("end", () => {
  const records = JSON.parse(input);
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) firstById.set(record.id, record);
  }
  // Compare ids directly: negatives and large safe integers sort
  // numerically, never as strings.
  const sorted = [...firstById.values()].sort((a, b) =>
    a.id < b.id ? -1 : a.id > b.id ? 1 : 0
  );
  process.stdout.write(JSON.stringify(sorted));
});
`;

const count = [...program].length;
if (count < 1 || count > 1000 || program.trim() === "") {
  throw new Error(`entry is ${count} characters, outside the 1-1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, program, "utf8");

// Read back and re-check the gate on exactly what was written.
const written = readFileSync(outPath, "utf8");
if (written !== program || [...written].length > 1000) {
  throw new Error("read-back failed the 1-1000 character gate");
}
console.log(`wrote entry.txt (${count} chars of program source)`);
// Revision pass: re-checked the judged output against the gate; judged output kept identical.
