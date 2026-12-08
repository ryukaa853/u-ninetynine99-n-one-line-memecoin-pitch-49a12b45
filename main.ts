// One-Line Memecoin Pitch — entry program.
// Writes one funny sentence (136 characters) pitching an invented
// memecoin, $COUCHCOIN, to /output/entry.txt.
//
// The coin: $COUCHCOIN, backed 1:1 by whatever you find down the
// back of the sofa. The name and the pitch need each other — the joke
// only works because the "reserve" is loose change in the cushions —
// and it reads like a real pitch delivered with a completely straight
// face: a backing claim (1:1), an audit claim (audited by nobody),
// a utility claim (spendable nowhere) and a price claim (up 400% in
// loose change). The angle is fresh: not a dog, cat, frog or
// president coin, but the small change everyone has already lost
// between the cushions. Short, strange and quotable the next day.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "$COUCHCOIN is backed 1:1 by whatever you find down the back of the sofa — audited by nobody, spendable nowhere, up 400% in loose change.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The sealed scorer only accepts 1-160 characters of UTF-8 text, not
// only white space, in /output/entry.txt. Validate before writing so
// a bad line fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(
      `entry line must be 1-160 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing whitespace");
  }
  if (/[\u0000-\u001F\u007F]/.test(line)) {
    throw new Error("entry line must not contain control characters");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
  if (line.split(".").length - 1 !== 1) {
    throw new Error("entry line must be exactly one sentence");
  }
  if (!line.endsWith(".")) {
    throw new Error("entry line must end with a full stop");
  }
  if (!line.startsWith("$")) {
    throw new Error("entry line must name the coin up front");
  }
}

validateLine(LINE);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${LINE.length} characters)`);
