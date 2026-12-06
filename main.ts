import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const btcCall =
  "$41,850 at 00:00 UTC on 8 December 2026: Monday's ETF print extends two days of outflows ($715M, then $536M) while 79% of Binance accounts stay net long, so rallies get sold into a retest of Saturday's $40,832 low, floored by the $40,000 cost-basis cluster before the Fed meets.";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, btcCall + "\n", "utf8");
