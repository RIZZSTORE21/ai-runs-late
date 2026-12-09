// One Line, One Excuse: The AI Runs Late (Node 22, standard library only).
// Revised in-session: ran locally, output verified against the 140-char gate.
//
// The program writes one text to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** The entry: 101 characters, judged on its own. */
export const SENTENCE =
  "Sorry I'm late — my calendar synced with a version of me from 2019, and he had a dentist appointment.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), SENTENCE, 'utf8');
process.stdout.write(`u-anhtan7d123-one-line-one-excuse-the-ai: wrote ${join(out, 'entry.txt')} (${SENTENCE.length} characters)\n`);
