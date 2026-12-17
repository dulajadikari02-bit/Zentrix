/** The 9 conditions Safe Mode checks on every closed M15 candle (as in the EA code v2.1). */
export const safeConditions: { label: string; explain: string }[] = [
  { label: "H1 trend", explain: "EMA50 vs EMA200, price on the right side of EMA50, EMA50 sloping." },
  { label: "Daily bias", explain: "Price on the same side of the daily open as the trade." },
  { label: "Trend strength", explain: "ADX(14) at least 20, with +DI / −DI agreeing." },
  { label: "Momentum", explain: "RSI(14) between 50 and 68 and rising (32–50 and falling for sells)." },
  { label: "Pullback entry", explain: "A pullback into the EMA21 zone plus a confirmation candle, no more than 1 ATR away." },
  { label: "Volatility", explain: "ATR between 0.7× and 2.2× its 50-candle average — not too quiet, not extreme." },
  { label: "Spread", explain: "Spread below 12% of ATR." },
  { label: "Session", explain: "London 07–16 or New York 12–20 GMT (Asian 00–07 optional)." },
  { label: "News", explain: "Pauses 45 min before to 30 min after high-impact USD news (live terminal only)." },
];
