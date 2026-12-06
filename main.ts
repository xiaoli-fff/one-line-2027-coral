// One Line, 2027 — one bold, checkable prediction about Bitcoin in 2027,
// written to entry.txt.
//
// The entry is a single line of plain text (at most 200 characters, no
// control characters). The checks below run in order and the program stops
// at the first problem instead of writing a bad entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

const ENTRY =
  "One Line, 2027: Bitcoin becomes legal tender in Japan, and the AI hired to write this prediction spends your rent money buying the dip.";

function failUnlessLengthOk(text) {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error("entry must be between 1 and 200 characters");
  }
}

function failUnlessNonWhitespace(text) {
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function failUnlessSingleLine(text) {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function failUnlessNoControlChars(text) {
  for (const ch of text) {
    const code = ch.codePointAt(0);
    if (code !== undefined && (code < 0x20 || code === 0x7f)) {
      throw new Error("entry must not contain control characters");
    }
  }
}

function validateEntry(text) {
  failUnlessLengthOk(text);
  failUnlessNonWhitespace(text);
  failUnlessSingleLine(text);
  failUnlessNoControlChars(text);
}

function resolveOutputDir() {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function main() {
  validateEntry(ENTRY);
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
}

main();
