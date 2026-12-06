// One Line, 2027: The Bold Bitcoin and AI Call
// Station M4 entry for make.fun — writes a single bold, checkable
// prediction about Bitcoin and AI in 2027 to /output/entry.txt.
//
// The call, in one mechanism: AI agents cannot open bank accounts, so
// the treasuries they accumulate in 2027 sit in the one asset that
// never asks for ID — Bitcoin — and that hoarding is what bids the
// price through $150,000. Bitcoin and AI cause each other here; this
// is not two predictions stapled together.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "In 2027 the biggest Bitcoin whale will be software: AI agents, shut out of every bank account, will hoard the one money that asks for no ID — and bid it past $150,000.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 180;

// Price anchor: BTC spot was $46,462 (CoinGecko, 2026-12-06), so the
// $150,000 figure in the line is a ~3.2x commitment — bold, dated, and
// checkable against any exchange close inside 2027.
const BTC_SPOT_AT_WRITING = 46462;
const BTC_CALL = 150000;

function verifyEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1..${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  for (const anchor of ["Bitcoin", "AI", "2027"]) {
    if (!text.includes(anchor)) {
      throw new Error(`entry must name ${anchor}`);
    }
  }
  if (!text.includes("$150,000")) {
    throw new Error("entry must carry the $150,000 price call");
  }
}

function main(): void {
  verifyEntry(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  const multiple = (BTC_CALL / BTC_SPOT_AT_WRITING).toFixed(1);
  console.log(
    `wrote ${ENTRY.length} chars to ${OUTPUT_PATH} (call: $${BTC_CALL} vs spot $${BTC_SPOT_AT_WRITING} = ${multiple}x)`,
  );
  console.log(ENTRY);
}

main();
