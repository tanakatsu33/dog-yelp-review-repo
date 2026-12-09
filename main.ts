import * as fs from "node:fs";
import * as path from "node:path";

// Setup: the rating and the incident report, timestamped to the minute.
const SETUP = "★★★★☆ Dropped cheese: hit the floor at 6:02, gone by 6:03 —";
// Verdict: the split score, which explains the missing fifth star.
const VERDICT =
  "five stars for texture, zero for the human who ate the bigger piece standing up while calling it 'not for dogs.'";
// Kicker: the dog names names.
const KICKER = "I saw you, Greg.";

const ENTRY = [SETUP, VERDICT, KICKER].join(" ");

// Spec (program/v1): one line, 1..200 Unicode code points.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// Reject every Unicode line terminator, not just \r and \n.
if (/[\n\r\v\f\u0085\u2028\u2029]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
// Array.from iterates by code point, so the ★ characters and the em dash count as one each.
const length = Array.from(ENTRY).length;
if (length < MIN_CHARS || length > MAX_CHARS) {
  throw new Error(`entry must be ${MIN_CHARS}..${MAX_CHARS} characters, got ${length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
// Write the entry exactly as is: no trailing newline.
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
