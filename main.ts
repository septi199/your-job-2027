// your-job-2027 — entry program for make.fun's "Your Job in 2027: The Sharpest Line" bounty.
//
// The bounty asks for a single line — a prediction or a roast — about what AI
// does to the kind of work a software engineer does, landing the point by 2027.
// The sealed scorer only accepts entry.txt as UTF-8 text of 1 to 140
// characters, so the line is kept short on purpose: one sentence, no setup,
// no second sentence, no explainer.
//
// The entry itself: engineers stop writing code and spend their days filing
// tickets at the model that keeps "improving" code that already worked. It is
// specific (refactoring), plausible (it is already happening), and funny
// because the human's remaining job is complaining to the machine.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. Single sentence, stands alone.
const ENTRY =
  "By 2027, engineers won't write code — they'll file tickets begging the AI to stop refactoring things that already worked.";

// Entry limits for this bounty, kept next to the text they guard.
const LIMITS = { maxChars: 140, singleLine: true };

// A tiny writer that owns validation and the file write together, so the
// entry can never reach disk without passing the scorer's shape first.
class EntryWriter {
  private readonly text: string;
  private readonly outDir: string;

  constructor(text: string, outDir: string) {
    this.text = text;
    this.outDir = outDir;
  }

  private check(): void {
    if (this.text.length === 0 || this.text.trim().length === 0) {
      die("entry is empty");
    }
    if (this.text.length > LIMITS.maxChars) {
      die(`entry is ${this.text.length} chars, over the ${LIMITS.maxChars} limit`);
    }
    if (LIMITS.singleLine && this.text.includes("\n")) {
      die("entry must be a single line");
    }
  }

  run(): void {
    this.check();
    mkdirSync(this.outDir, { recursive: true });
    const target = join(this.outDir, "entry.txt");
    writeFileSync(target, this.text, "utf8");
    console.log(`wrote ${target} (${this.text.length} chars)`);
    console.log(this.text);
  }
}

function die(message: string): never {
  console.error(`your-job-2027: ${message}`);
  process.exit(1);
}

new EntryWriter(ENTRY, process.env.MAKEFUN_OUTPUT_DIR ?? "/output").run();
