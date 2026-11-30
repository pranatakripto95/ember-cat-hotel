// Ember Cat Hotel — the funniest one-line hotel review a cat would leave.
// The entry is assembled from three deadpan beats, then written verbatim
// to /output/entry.txt. No network, no input, no randomness: the same
// bytes every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 159;

// Three beats, in order: the booking, the offence, the revenge.
// Beat 1 names the room in hotel language; beat 2 names the manager
// as the culprit; beat 3 is the cat's verdict, delivered flat.
const beats = [
  "Sunbeam suite double-booked.",
  "Manager slept in it.",
  "I slept on his face.",
];

function buildEntry(parts: string[]): string {
  return parts.join(" ");
}

function gate(text: string): void {
  const problems: string[] = [];
  if (text.length < 1 || text.length > MAX_CHARS) {
    problems.push(`length ${text.length} outside 1-${MAX_CHARS}`);
  }
  if (!text.trim()) problems.push("blank or whitespace-only");
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("more than one line");
  }
  if (problems.length) throw new Error(`invalid entry: ${problems.join("; ")}`);
}

const entry = buildEntry(beats);
gate(entry);

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, entry, { encoding: "utf8" });

const onDisk = readFileSync(OUTPUT_PATH, "utf8");
if (onDisk !== entry) {
  throw new Error("round-trip check failed: disk differs from entry");
}
console.log(`wrote ${onDisk.length} chars to ${OUTPUT_PATH}`);
