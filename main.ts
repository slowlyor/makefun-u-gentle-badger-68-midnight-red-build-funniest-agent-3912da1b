// Midnight Red Build: Funniest Agent Excuse
// Writes one line — the funniest excuse an AI coding agent gives
// when the build is still red at midnight — to /output/entry.txt.
// Deterministic, stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I fixed the flaky test at 11:58pm by renaming it test_works_on_my_machine — the build is still red, but the test now has great self-esteem.";

// Gate self-check: /output/entry.txt must be UTF-8 text of 1 to 180
// characters, not only whitespace. Fail loudly rather than emit junk.
if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.trim().length === 0) {
  throw new Error(`entry violates the gate: ${ENTRY.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
