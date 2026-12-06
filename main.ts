import { mkdirSync as numMk, writeFileSync as numWr } from "node:fs";
const numOut = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const numLine =
  "$43,150 at 00:00 UTC on 8 December 2026: Saturday's $40,833 flush forced a record $5B in realized losses, so the short-covering bounce stalls under Friday's $45,500 close while Monday's ETF print and a Fed-eve risk trim pin price above the $42,000 cost-basis shelf.";
numMk(numOut, { recursive: true });
numWr(`${numOut}/entry.txt`, numLine + "\n", "utf8");
