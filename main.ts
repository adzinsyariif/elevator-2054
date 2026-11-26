// What the Elevator Would Say — entry writer
// Final: third beat repeats "12" (not "it") so all three presses hit the
// same button — parallel structure, faster laugh, every word working.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You pressed 12, pressed 12 again, then pressed 12 harder. Sir, I'm an elevator, not a vending machine for speed.";

if (line.length < 1 || line.length > 120 || line.includes("\n")) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
