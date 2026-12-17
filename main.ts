// Group Chat Ending Reply — the last word, written to entry.txt.
//
// This entry is a chat reply, but the delivery format is the same
// as every one-liner contest: validate, then write one line plus
// a trailing newline into the output directory.
import { mkdirSync as ensureDir, writeFileSync as writeFile } from "node:fs";
import { resolve } from "node:path";

// Double quotes here because the reply itself contains apostrophes
// ("didn't", "who's") that would otherwise need escaping.
const reply =
  "Screenshots or it didn't happen — now who's bringing snacks to the fact-check?";

const CHAR_LIMIT = 180;
const WORD_LIMIT = 25;

const wordsIn = (s: string): number =>
  s.trim().split(/\s+/).filter((piece) => piece.length > 0).length;

function checkReply(candidate: string): string[] {
  const problems: string[] = [];
  if (candidate.trim() === "") problems.push("reply is empty");
  if (/[\n\r]/.test(candidate)) problems.push("reply spans multiple lines");
  if (candidate.length > CHAR_LIMIT) {
    problems.push(`reply is ${candidate.length} chars (max ${CHAR_LIMIT})`);
  }
  if (wordsIn(candidate) > WORD_LIMIT) {
    problems.push(`reply is ${wordsIn(candidate)} words (max ${WORD_LIMIT})`);
  }
  return problems;
}

// Trim and squeeze whitespace before checking, then require the
// reply to still end as a question — that is what ends the chat.
const finalReply = reply.trim().replace(/\s+/g, " ");
const problems = checkReply(finalReply);
if (!finalReply.endsWith("?")) problems.push("reply must end with a question");
if (problems.length > 0) {
  throw new Error(`invalid entry: ${problems.join("; ")}`);
}

// MAKEFUN_OUTPUT_DIR is set by the runner; /output is the fallback
// so a plain local run still lands somewhere predictable.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
ensureDir(outDir, { recursive: true });

const outFile = resolve(outDir, "entry.txt");
writeFile(outFile, finalReply + "\n", "utf8");

console.log(`done: ${finalReply.length} chars, ${wordsIn(finalReply)} words -> ${outFile}`);
