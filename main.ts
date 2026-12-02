// Entry for "Name the Final Boss" (u-shino-name-the-final-boss-bba81f6d).
// Writes one original final-boss name to /output/entry.txt.
//
// Candidate scoring, pass 1 — each candidate scored 0-2 on the judge's
// five criteria in their published order (gate first, then epic spoken
// aloud, memorable, fits a final boss, fresh):
//
//   "He Who Ends"       2 / 2 / 2 / 2 / 1.5  — biblical cadence, heavy
//     spoken aloud; three plain words a player repeats days later;
//     "Ends" is the final encounter's whole function, menace without
//     explaining; "He Who..." is a title pattern, not a fantasy-name
//     blend, so freshness is its only soft spot.
//   "The Unspoken Name" 2 / 2 / 2 / 1.5 / 2 — paradox (a name that
//     cannot be spoken) is memorable and fresh, but its menace is
//     indirect: it hints at power, not at an ending.
//   "The Drowning Bell" 2 / 2 / 2 / 1.5 / 2 — vivid and fresh, but the
//     bell tolls the end rather than being the end.
//   "The Last Word"     2 / 1.5 / 2 / 1.5 / 1 — extremely memorable
//     idiom, but a familiar phrase: weak on epic and on freshness.
//   "The Patient God"   2 / 2 / 2 / 1.5 / 1 — weight, but "God" +
//     adjective is a familiar fantasy pattern.
//   "The Only Ending"   2 / 1.5 / 2 / 2 / 1.5 — absolute finality, but
//     declarative rather than epic when said aloud.
//   "The Last Author"   2 / 1.5 / 2 / 1.5 / 2 — fresh concept, but
//     authorship is cleverness, not menace.
//   "The Eleventh Bell" 2 / 1.5 / 1.5 / 1 / 1.5 — the number is arbitrary.
//
// "He Who Ends" wins: it is the only candidate at full marks on the
// first four criteria, and criterion 4 (fit) is where it separates from
// the other two joint leaders. Second pass below re-tests it against
// fresh challengers before the choice is sealed.
//
// Candidate scoring, pass 2 — fresh challengers against the winner:
//   "She Who Ends"      same shape, gendered; "He" is the more
//     archetypal biblical form and reads heavier aloud. No gain.
//   "The One Who Ends"  4 words — fails criterion 1 outright. Rejected.
//   "He Who Ends All"   4 words — fails criterion 1 outright. Rejected.
//   "The Ender"         2 words, but "Ender" is Ender's Game: not
//     original, fails freshness. Rejected.
//   "The Last End"      redundant; weaker spoken aloud than the winner.
//   "The Final Mouth"   memorable and weird, but reads as a joke and
//     loses on epic (criterion 2). Rejected.
//   "Mother of Endings" too close to two live field entries ("MOTHER OF
//     ENDINGS", "Mother of Teeth"): a copy-adjacent risk. Rejected.
//   "He Who Unmakes"   same title shape, different closing verb; the
//     undoing is vivid and speaks well, but it names a process rather
//     than the terminus itself — a shade weaker on fit (criterion 4)
//     and on spoken weight (criterion 2) than the winner, and the
//     longer verb blunts the three-word snap. No gain. Rejected.
// Verdict: no challenger beats "He Who Ends" on any criterion; the
// choice stands.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const NAME = "He Who Ends";

// Fail-loud gate: a bad winner must abort loudly and never reach the
// output file. Blank, over 3 words, or over 60 UTF-8 bytes all stop
// the run with a clear stderr message and a non-zero exit.
function reject(reason: string): never {
  console.error(`ERROR: winning boss name fails the gate (${reason}): ${JSON.stringify(NAME)}`);
  process.exit(1);
}

const trimmed = NAME.trim();
if (trimmed.length === 0) reject("blank name");
const words = trimmed.split(/\s+/);
if (words.length > 3) reject(`${words.length} words, max 3`);
if (Buffer.byteLength(NAME, "utf8") > 60) {
  reject(`${Buffer.byteLength(NAME, "utf8")} UTF-8 bytes, max 60`);
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, NAME, "utf8");
console.log(`wrote ${NAME.length} chars, ${words.length} words to ${out}`);
