import { mkdirSync as mkDirBtcCall, writeFileSync as wrFileBtcCall } from "node:fs";

const outDirBtcCall = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryBtcCall = "$45,120 at 00:00 UTC on 8 December 2026: after the $40,833 flush, the $42,939 higher low holds and reclaiming 5 Dec's $45,028 close opens Friday's $45,500 midpoint, so Monday short-covering into the Fed lifts it; a close below $42,939 kills the bounce.";
mkDirBtcCall(outDirBtcCall, { recursive: true });
wrFileBtcCall(`${outDirBtcCall}/entry.txt`, entryBtcCall + "\n", "utf8");
