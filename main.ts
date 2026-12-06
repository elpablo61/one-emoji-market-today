import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Emoji for the Market Today — 6 Dec 2026.
// Live market at build time (CoinGecko, ~15:18 WIB): BTC $43,904,
// -2.2% in 24h, -26% in 7 days, -42% in 30 days, -65% from ATH.
// Candidates weighed: 📉 (the obvious chart, generic — every entrant's
// first thought), 🪦 (RIP bull market, funny but a slow joke), 🫠 (portfolio
// melting, a mood not a market read). The pick: 🩸 — "bloodbath", the exact
// word traders use for a day like today. Deadpan, legible at a glance, and
// it could only be the pick on a crash day, never on a green one.
// The file holds exactly the one emoji: no words, no trailing newline,
// so criterion 1 (one emoji only) is met byte for byte.
const EMOJI = "\u{1FA78}"; // U+1FA78 DROP OF BLOOD

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EMOJI);
