import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// What the Elevator Would Say — the funniest thing an elevator would say
// if it could talk, spoken in the elevator's own voice.
const LINE =
  "The music isn't for you. It's so I don't have to listen to you breathe.";

// Gate (from the competition rules): /output/entry.txt must be UTF-8 text
// of 1 to 120 characters, not only white space, exactly one line.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry is ${LINE.length} chars, outside the 1-120 gate`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Self-check: read the file back and verify it is byte-identical to the
// entry and still passes the gate.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) throw new Error("round-trip mismatch in /output/entry.txt");
if (back.length < 1 || back.length > 120) {
  throw new Error("written entry fails the 1-120 char gate");
}
console.log(`OK: ${LINE.length} chars -> /output/entry.txt`);
