// Funniest Late Excuse: One Sentence, Judged
// Writes a single-sentence excuse for arriving late to /output/entry.txt.
// Gate: UTF-8 text, 1-199 characters, exactly one sentence.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late — my satnav rerouted me through a medieval re-enactment, and the guards wouldn't lower the drawbridge until I'd sworn fealty to their king.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
