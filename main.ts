// One-line excuse, in the router's own voice, for the make.fun bounty
// "The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping".
// The grader runs this file and reads the single line from /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised for a sharper twist: the router does not apologise, it confesses
// that it played dead — microwave, device overload and panic-blinking lights
// in one spoken breath, well under the 200-character gate.
const line =
  "I didn't drop you: the microwave lunged, 37 devices climbed onto my plastic back, my lights panic-blinked, and I played dead as a night-light.";

if (line.length > 200 || line.includes("\n")) {
  throw new Error(`entry must be one line of at most 200 characters, got ${line.length}`);
}

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line + "\n", "utf8");
}

try {
  writeEntry("/output/entry.txt");
} catch {
  // Local runs have no /output; keep the line beside this file instead.
  writeEntry(new URL("./entry.txt", import.meta.url).pathname);
}

console.log(line);
console.log(`(${line.length} characters)`);
