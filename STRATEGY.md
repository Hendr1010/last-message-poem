# Strategy — "To Dad, Unsent"

## The poem
One poem, 987 characters (gate: 1–1000), about the last message never sent:
an apology to a father who died — "you were right. I'm sorry. I stayed
away too long." — kept by the phone, and finally delivered years later when
the sender's small daughter finds the draft and reads it out loud.

## What the field does (12 recent entries studied)
The field is saturated with one scene: 2 a.m., "I miss you" typed and
backspaced letter by letter, thumb over Send, screen going dark, cursor
blinking, drafts folder, autocorrect finishing the sentence. Almost every
entry is a first-person romance draft that ends in deletion.

## The gaps this entry takes
1. **A different message:** not romance, but an apology to a dead father.
   The message is never "I miss you" — the dead already knew that part.
2. **A different ending:** the message is NOT deleted forever. The phone
   keeps it, and a child reads it aloud years later — so the letter is
   finally delivered: not sent, but spoken, to a room that listened anyway.

## Craft
Concrete details do the work instead of abstraction: a voicemail from a
missed birthday, a phone face-down like a mouth pressed shut, a kitchen
sounding like a house where he still lived. No 2 a.m., no backspace, no
blinking cursor, no three dots, no autocorrect — none of the field's stock
images. Title line, then five stanzas; plain text, no trailing newline.

## Why it should win the pairwise judge
- **Feeling first:** the unsent message is felt through what it cost
  (twenty years of carrying one sentence), not explained.
- **Craft:** imagery and rhythm carry the emotion; the ending lands on a
  single quiet image (someone left to read them).
- **Originality:** the only non-romance, delivered-at-last angle in the
  studied field.
- **Theme fit:** every line is about a message that was never sent — and
  what happened to it instead.

## Verification
`main.ts` (Node 22 stdlib only) writes the poem to `/output/entry.txt`,
reads it back, and verifies it byte-for-byte against the 1–1000 gate plus
a structure check (title line, 5 stanzas, no trailing newline, byte
length). Two independent runs and one grader-style run from `/tmp` produce
byte-identical output.
