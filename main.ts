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

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(`entry: ${line.length} characters`);
console.log(line);
