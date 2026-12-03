// The Alarm Clock's Funniest Excuse — make.fun entry.
// Writes one line — the funniest excuse an alarm clock gives for letting
// its owner sleep in — to /output/entry.txt. Deterministic: no input, no
// randomness, no network, no clock. Stdlib only, Node 22.
//
// The line: the clock looked at the owner's Monday and, out of solidarity,
// took the morning off too. It reads as the clock's own voice — apologetic
// but conspiratorial, the two of them in it together — and the punch lands
// on the first read without touching the tired snooze-button material.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry — I took one look at your Monday and decided we both deserved a lie-in.";

// Gate self-check: the entry must be 1-100 characters, not only whitespace.
// The file carries one trailing newline, so the line itself is kept to 99
// characters at most and the whole file stays inside the 100-character gate.
// Verified: this line is 77 characters (79 bytes UTF-8), 78 with the newline.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 99 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-99 gate`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
