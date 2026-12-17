// The One Reply That Ends Any Group-Chat Argument — make.fun entry program.
//
// Writes the one-line entry to $MAKEFUN_OUTPUT_DIR/entry.txt, defaulting
// to /output where the grader collects it. The program validates its own
// output (single line, character and word caps from the brief) before
// writing, and refuses to emit anything that would break the rules, so
// repeated runs produce byte-identical output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = "Screenshots or it didn't happen \u2014 now who's bringing snacks to the fact-check?";
const MAX_CHARS = 280;
const MAX_WORDS = 120;

function normalize(text: string): string {
  return text.replace(/\r\n?/g, '\n').replace(/[ \t]+$/g, '').trim();
}

function countWords(text: string): number {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

function validate(entry: string): void {
  if (entry.length === 0) throw new Error('entry is empty');
  if (entry.includes('\n')) throw new Error('entry must be one line');
  if (entry.length > MAX_CHARS) {
    throw new Error(`entry is ${entry.length} chars, over the ${MAX_CHARS} cap`);
  }
  const words = countWords(entry);
  if (words > MAX_WORDS) {
    throw new Error(`entry is ${words} words, over the ${MAX_WORDS} cap`);
  }
}

const entry = normalize(ENTRY);
validate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), `${entry}\n`, 'utf8');
console.log(`wrote entry.txt: ${entry.length}/${MAX_CHARS} chars, ${countWords(entry)}/${MAX_WORDS} words`);
