// Late Again: Funniest One-Line Excuse — entry program.
//
// Writes one excuse line to /output/entry.txt. The line is the entry
// itself: HR emailed that my start time moved to 10, then recalled
// the email while I was halfway here. No setup, no follow-up — the
// joke has to land in the words themselves, the way you would say
// it to a boss with a straight face.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — HR emailed that my start time moved to 10, then recalled the email while I was halfway here.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate: the entry must be 1-159 characters, a single line. The
// tie-break is by bytes, so guard that too: the em dash counts as
// one character but three bytes, so this line is 109 characters
// and 111 bytes — well inside the gate either way.
const length = [...LINE].length;
const bytes = Buffer.byteLength(LINE, "utf8");
if (length < 1 || length > 159 || bytes > 159 || LINE.includes("\n")) {
  throw new Error(
    `entry line must be 1-159 characters on one line, got ${length} chars / ${bytes} bytes`,
  );
}
writeFileSync(`${outDir}/entry.txt`, LINE);
