import { mkdirSync, writeFileSync } from "node:fs";

// Bitcoin Price Tomorrow: One Number, One Reason —
// one exact BTC price for the Binance BTC/USDT daily close at 00:00 UTC
// on 2026-12-07, plus one sentence of reasoning. Call made 2026-12-06
// ~06:30 UTC with BTC ~$43,900: after the $52,886 -> $43,042 two-day
// washout, buyers defended $43,000 and the bounce stalls under the
// $45,365 prior close, so the close lands near $44,100.
const line =
  "$44,100. After the $52,886 to $43,042 two-day washout, buyers defended $43,000 and the bounce stalls under the $45,365 prior close.";

// The gate is 1-280 characters: refuse to write anything outside it,
// so a bad edit can never ship an invalid entry.
if (line.length < 1 || line.length > 280 || line.trim().length === 0) {
  throw new Error(`entry is ${line.length} chars, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
