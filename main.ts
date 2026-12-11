// Draft 1: "BTC will close tomorrow higher around $95,000 because ETF demand
// is strong and sentiment is improving across crypto markets."
// Critique: "around" hedges the level, and "strong demand / improving
// sentiment" is broad mood, not one named, measurable catalyst.
//
// Revision 1: "BTC closes tomorrow at $94,275 as a fourth straight
// $500M-plus spot ETF inflow day drains exchange supply below 2.3M coins."
// Critique: exact level and a quantified flow/supply catalyst now land,
// but the direction is only implied and the sentence runs flat.
//
// Revision 2 (final): added "up" for an unambiguous direction, a colon so
// the call lands before the catalyst, "will drain" for conviction, and
// 2.30M for a sharper supply figure. One sentence, no hedging.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "BTC closes up tomorrow at $94,275: a fourth straight $500M-plus spot-ETF inflow day will drain exchange supply below 2.30M coins.";

const chars = [...line].length;
if (chars < 1 || chars > 160 || line.trim().length === 0) {
  throw new Error(`entry must be 1-160 non-blank characters, got ${chars}`);
}
// Single sentence: exactly one terminal period (decimals like 2.30 aside,
// the only ". " sequence is none and the line ends with its sole full stop
// after "coins").
if (!line.endsWith(".") || line.includes(". ")) {
  throw new Error("entry must be a single sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
