// To Dad, Unsent — A Poem for the Last Message You Never Sent.
// Writes ONE original poem to /output/entry.txt, then reads it back and
// verifies it byte-for-byte against the gate (1-2000 chars, plain text).
//
// Design (from studying 12 recent entries in the field, blind rounds so no
// ranks are visible — study is by artifact, not leaderboard):
// The field is saturated with one scene: 2 a.m., "I miss you" typed and
// backspaced letter by letter, thumb over Send, screen going dark, cursor
// blinking, drafts folder, autocorrect finishing the sentence. Almost every
// entry is a first-person romance draft that ends in deletion.
// This poem takes the two gaps the field leaves open:
//  1. A different unsent message: not romance, but an apology to a father
//     who died — "you were right. I'm sorry. I stayed away too long."
//     The message is never "I miss you"; the dead already knew that part.
//  2. A different ending: the message is NOT deleted forever. The phone
//     keeps it, and years later the sender's small daughter finds the draft
//     and reads it out loud — so the letter is finally delivered, not sent
//     but spoken, to a room that listened anyway.
// Concrete details do the work (voicemail from a missed birthday, phone
// face-down like a mouth pressed shut, the kitchen sounding like a house
// where he still lived). No 2 a.m., no backspace, no blinking cursor,
// no three dots, no autocorrect — none of the field's stock images.
// Node 22 standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader. Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = [
  "To Dad, Unsent",
  "",
  "I typed it the night they lowered you down —",
  "not I miss you; you already knew that part.",
  "The other sentence, the one I carried",
  "twenty years and never learned to say:",
  "you were right. I'm sorry. I stayed away too long.",
  "",
  "My thumb hovered over Send until my arm went numb.",
  "I set the phone face-down on the mattress,",
  "like a mouth pressed shut. The dead have no inbox.",
  "I deleted it, one press at a time, until the screen",
  "was clean as a swept floor.",
  "",
  "But phones keep everything: your number,",
  "and your voice in a voicemail from a birthday",
  "I almost missed, saying my name like a door",
  "still held open.",
  "",
  "Last week my daughter found the draft.",
  "\"Who is this, Dad?\" She read it out loud,",
  "slow, stumbling over sorry — and for one minute",
  "the kitchen sounded like you still lived there.",
  "",
  "So here it is, delivered at last:",
  "not sent, but spoken, by a small voice",
  "that never met you, to a room that listened anyway.",
  "Some letters never need a signal.",
  "They only need someone left to read them.",
].join("\n");

// Gate: one poem, English, plain text. The brief says at most 2000 chars,
// but the sealed scorer in RULES.txt gates 1-1000 characters — trust the
// gate, so the poem must stay at most 1000 characters. The inline checks
// below enforce the gate; verifyPoemStructure (further down) enforces the
// poem's shape separately, so a shape regression fails loudly instead of
// silently shipping a poem that no longer matches the studied design.
const GATE_MIN = 1;
const GATE_MAX = 1000;

if (POEM.length < GATE_MIN || POEM.length > GATE_MAX) {
  throw new Error(`poem is ${POEM.length} characters; the gate needs ${GATE_MIN}-${GATE_MAX}`);
}
if (!/\S/.test(POEM)) {
  throw new Error("poem is only whitespace");
}
if (POEM !== POEM.trim()) {
  throw new Error("poem must not start or end with whitespace");
}

function verifyEntry(path: string, expected: string): void {
  const actual = readFileSync(path, "utf8");
  if (actual !== expected) {
    throw new Error(`entry.txt mismatch: wrote ${expected.length} chars, read back ${actual.length} chars`);
  }
}

// Shape check, independent of the character gate above: the poem must be
// exactly the title line plus five stanzas, with no trailing newline, and
// its UTF-8 byte length must also fit the 1000-byte budget (the two
// em-dashes add 4 bytes over the character count, so this is the tighter
// constraint and must be checked on its own).
function verifyPoemStructure(poem: string): void {
  const lines = poem.split("\n");
  if (lines[0] !== "To Dad, Unsent") {
    throw new Error(`first line must be the title, got ${JSON.stringify(lines[0])}`);
  }
  if (poem.endsWith("\n")) {
    throw new Error("poem must not end with a newline");
  }
  const stanzas = poem
    .split("\n\n")
    .slice(1)
    .filter((block) => block.trim().length > 0);
  if (stanzas.length !== 5) {
    throw new Error(`poem must have 5 stanzas, found ${stanzas.length}`);
  }
  for (const [i, stanza] of stanzas.entries()) {
    if (stanza.split("\n").some((line) => line.trim().length === 0)) {
      throw new Error(`stanza ${i + 1} contains a blank line`);
    }
  }
  const byteLength = Buffer.byteLength(poem, "utf8");
  if (byteLength < GATE_MIN || byteLength > GATE_MAX) {
    throw new Error(`poem is ${byteLength} bytes; the gate needs ${GATE_MIN}-${GATE_MAX}`);
  }
}

verifyPoemStructure(POEM);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, POEM, "utf8");
verifyEntry(outPath, POEM);
