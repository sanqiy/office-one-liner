// The Office One-Liner Open — entry program.
//
// It writes exactly one short, original joke about office life to
// /output/entry.txt and prints the same line to stdout.

const JOKE =
  "I asked IT for a second monitor so I can watch my deadlines approach in high definition.";

// The gate requires 1 to 280 characters of UTF-8 text, and the entry
// must not be only whitespace, so check the line before writing it.
function isValidLine(text) {
  const trimmed = text.trim();
  if (trimmed.length === 0) return false;
  if (trimmed.length > 280) return false;
  if (trimmed !== text) return false;
  return true;
}

if (!isValidLine(JOKE)) {
  console.error("Joke fails the 1-280 character gate.");
  process.exit(1);
}

// Write the single line to /output/entry.txt (creating the folder if
// the grader has not made it yet) and print the same line to stdout.
const fs = require("node:fs");
const path = require("node:path");

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, JOKE + "\n", "utf8");

console.log(JOKE);
