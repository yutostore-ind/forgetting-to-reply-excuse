// Funniest One-Line Excuse for Forgetting to Reply
// Make.fun bounty entry: writes ONE standalone English sentence
// (at most 200 characters) to /output/entry.txt.
//
// Ten candidates were scored against the judge brief (on-subject
// excuse, humor first, originality, clarity, relatability) and the
// top four dueled pairwise with position swaps. Winner: the text
// arrived mid-dentist appointment, the nod meant for the hygienist
// got counted by the brain as the reply, and the thread stayed
// silent — a specific, plausible derailment with one clean twist.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Sorry, your text arrived mid-dentist appointment, I nodded at the hygienist, and my brain counted that nod as my reply to you.";

// Gate guard: the sealed scorer wants UTF-8 text of 1-200 characters,
// not only whitespace; the brief wants one standalone sentence on one
// line. Fail loudly here rather than ship an invalid entry.
const MAX_ENTRY_CHARS = 200;
function validateEntry(entry: string): void {
  if (entry.length < 1 || entry.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_ENTRY_CHARS} characters, got ${entry.length}`,
    );
  }
  if (entry.trim().length === 0 || entry !== entry.trim()) {
    throw new Error("entry must not be blank or padded with whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must stay on one line");
  }
  const sentenceEnds = entry.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (sentenceEnds.length !== 1 || !/[.!?]$/.test(entry)) {
    throw new Error("entry must be exactly one sentence");
  }
}
validateEntry(line);

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(`entry: ${line.length} characters`);
console.log(line);
