// The Monday Morning Commit Message — make.fun bounty
// Writes one sentence, in the voice of a git commit message, explaining
// why production broke on Monday morning, to /output/entry.txt.
// Revision (against the judge brief): "survived the weekend" beats "worked
// all weekend" — it gives the deploy a life it then loses, sharpening the
// reversal (it only "worked" because nobody used it) without adding a word,
// and keeps the line a plausible thing an engineer would actually type.
// Gate: 107 chars, inside the 1–200 range; one sentence, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "fix(prod): Friday's deploy survived the weekend because nobody was using prod — Monday morning, someone was";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
