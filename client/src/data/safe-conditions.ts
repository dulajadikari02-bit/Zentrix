/**
 * Low Risk engine (internal name: safe). How it reads the market on every closed M15 candle,
 * as in the EA code v2.2.
 */

/** Five market reads that vote on the direction. A clear majority picks buy or sell. */
export const directionVotes: string[] = [
  "H1 trend: EMA50 above or below EMA200",
  "M15 trend: EMA21 vs EMA50, with price on the same side of EMA21",
  "Daily bias: price above or below the daily open",
  "Trend pressure: +DI vs −DI",
  "RSI(14) above or below 50",
];

/** The 9 checks on the MARKET page. The score must reach Min score (default 7 of 9). */
export const safeConditions: { label: string; explain: string; required?: boolean }[] = [
  { label: "H1 trend", explain: "EMA50 vs EMA200 agrees with the trade, with price beyond EMA50 or EMA50 sloping." },
  { label: "Daily bias", explain: "Price on the same side of the daily open as the trade." },
  { label: "Trend strength", explain: "ADX(14) at least 18, with +DI / −DI agreeing." },
  { label: "Momentum", explain: "RSI(14) 50–72 for buys, 28–50 for sells — with the move, not stretched." },
  { label: "Entry candle", explain: "The last M15 candle closed in the trade direction, beyond EMA21, within 1.5 ATR of it.", required: true },
  { label: "Volatility", explain: "ATR between 0.6× and 2.5× its 50-candle average — not dead, not extreme.", required: true },
  { label: "Spread", explain: "Spread below 12% of ATR.", required: true },
  { label: "Session", explain: "Asian 22–07, London 07–16, New York 12–20 GMT. 20–22 GMT (rollover) is skipped.", required: true },
  { label: "News", explain: "Pauses 45 min before to 30 min after high-impact USD news (live terminal only).", required: true },
];
