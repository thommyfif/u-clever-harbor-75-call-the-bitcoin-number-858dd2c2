// Call the Bitcoin number — entry program (Node 22 stdlib only).
// Writes one Bitcoin price call for 00:00 UTC on 8 December 2026 plus one
// sentence of reasoning to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "$47,318 at 00:00 UTC on 8 December 2026: Saturday's $40,833 low flushed $3.9B of longs, so forced selling is spent, but with a 25bp hike 95% priced for the Dec 9 FOMC, desks hedge into the meeting instead of chasing, capping the bounce under $50,000.";

// Gate first: the sealed scorer wants UTF-8 text of 1 to 280 characters,
// not only white space. Refuse to write anything that fails it, so a bad
// constant can never reach the grader.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// File only, never the directory: the grader reads /output as another user.
chmodSync(outPath, 0o644);
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
