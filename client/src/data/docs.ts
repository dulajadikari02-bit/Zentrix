/**
 * Setup guide content (Docs page). Follows the customer setup guide step by step;
 * every value and note is checked against the EA code (v2.2).
 */
export type InputRow = [name: string, value: string, note: string];

export const beforeYouStart = [
  "Have the {ea}.ex5 file we sent you on Telegram ready.",
  "Log in to the MT5 account you registered with your order, and have the license details (License Key) we sent you.",
  "Use an XAUUSD / GOLD chart. A VPS is recommended so the bot can run 24/5.",
];

export const setup01 = [
  "Open your MetaTrader 5 (MT5) terminal.",
  "Go to the main menu and select “File”.",
  "Select “Open Data Folder”.",
  "Open the “MQL5” folder, followed by “Experts”.",
  "Copy and paste the “{ea}.ex5” file into the Experts folder.",
];

export const setup02 = [
  "Go to the “Navigator” window (Ctrl + N).",
  "Right-click “Expert Advisors” and select “Refresh”.",
  "Drag “{ea}” onto an XAUUSD (GOLD) chart, or double-click it.",
];

export const setup03 = [
  "Go to the “Inputs” tab.",
  "Enter your Real Account Number, License Key and Client Email exactly as we sent them on Telegram. Leave Demo Account on ANY to test on a demo account first.",
  "Choose the Trading Mode: MODE_AUTO lets Zentrix pick the direction; MODE_MANUAL trades only the Manual Direction you set (DIR_BUY or DIR_SELL). Turn Dual Mode ON only if you want to trade both sides at once.",
  "Set the Initial Lot Size (e.g. 0.01), then Open Distance and Take Profit for Unlimited — see “Unlimited settings” below.",
  "Leave the other settings as they are unless our admin tells you otherwise.",
  "Go to the “Common” tab and enable “Allow Algo Trading”.",
  "If a “Dependencies” tab is shown, enable “Allow DLL imports”. Click “OK” to finish the setup.",
  "Make sure the “Algo Trading” button on the MT5 toolbar is turned on (green).",
];

export const riskLevels = [
  { name: "Steady", hint: "Recommended to start", openDistance: 550, takeProfit: 1000, recommended: true },
  { name: "Balanced", hint: "More trades", openDistance: 400, takeProfit: 700, recommended: false },
  { name: "Active", hint: "Most trades, most margin", openDistance: 210, takeProfit: 700, recommended: false },
];

export const eaInputs: InputRow[] = [
  ["Real Account Number", "your MT5 account", "The real account your license is for."],
  ["Demo Account", "ANY", "Lets the EA run on any demo account."],
  ["License Key", "from Telegram", "Enter it exactly as we sent it."],
  ["Client Email", "your order email", "The email you used at checkout."],
  ["Start Engine", "LOW RISK", "The engine used at start: Low Risk or Unlimited. You can switch any time on the dashboard."],
  ["Trading Mode (Auto/Manual)", "MODE_AUTO", "Auto: Zentrix picks the direction. Manual: uses Manual Direction."],
  ["Dual Mode (Both Sides Trade)", "OFF", "ON trades buy and sell at once — higher exposure."],
  ["Manual Direction (None/Buy/Sell)", "DIR_BUY / DIR_SELL", "Only used in Manual mode."],
  ["Initial Lot Size", "e.g. 0.01", "Position size per trade."],
  ["Open Distance", "by level", "How far price must move from the last position before a new one opens — see Unlimited settings."],
  ["Take Profit", "by level", "See Unlimited settings."],
  ["Stop Loss · Trailing Stop", "default", "Protection settings — keep the values we send."],
  ["Max Profit Limit ($) · Daily 30% Profit Stop", "optional", "Daily 30% Profit Stop: no new Unlimited trades for the day once today's profit reaches 30% of the balance. Max Profit Limit is not used in v2.2."],
  ["Max Trade Count · Max Drawdown %", "default", "Limits on the number of trades and the drawdown. Max Drawdown % closes the trades of both engines."],
  ["Use News Filter · Mins Before / After", "leave as is", "Not used by Unlimited in v2.2. Low Risk has its own news filter (on by default)."],
  ["Start / Stop Trading Hour", "0 · 24", "Broker server time; 0–24 trades all day."],
  ["Asian / London / New York Session", "true", "Not used by Unlimited in v2.2. Low Risk has its own session settings (below)."],
];

export const safeInputs: InputRow[] = [
  ["Signal timeframe", "M15", "Entry signals on closed candles only."],
  ["Trend timeframe", "H1", "Trend filter (EMA50 vs EMA200)."],
  ["Risk per trade %", "1.0", "Lot size from the % of balance risked at the stop loss. 0 = use the fixed lot."],
  ["Fixed lot", "0.01", "Used when Risk per trade % is 0."],
  ["Reward : Risk", "1.8", "Take profit = stop distance × 1.8."],
  ["Stop Loss = ATR ×", "1.6", "Stop loss distance."],
  ["Break-even at R", "1.0", "Moves the stop to break-even (+0.1R locked)."],
  ["Close 50% at break-even", "true", "Partial close when break-even is set."],
  ["Start ATR trailing at R", "1.3", "Profit at which trailing begins."],
  ["Trailing distance = ATR ×", "1.2", "Distance of the trailing stop."],
  ["Min score of 9 checks", "7", "How many of the 9 MARKET checks must pass (5–9). Higher = fewer, stricter trades."],
  ["Max open positions", "2", "Low Risk positions open at once, always in the same direction."],
  ["Max trades per day", "8", "New Low Risk trades per day."],
  ["Stop after N losses in a row", "3", "Stops for the day after this many losses."],
  ["Daily loss limit %", "3.0", "Stops for the day at this loss (closed + floating)."],
  ["Min minutes between trades", "15", "Gap between new trades."],
  ["Min ADX", "18", "Minimum trend strength."],
  ["Max spread (fraction of ATR)", "0.12", "Skips entries when the spread is above 12% of ATR."],
  ["Daily-open bias", "true", "The Daily bias check passes only when price is on the trade’s side of the daily open. Off = it always passes."],
  ["Smart exit", "true", "Closes an unprotected trade early if the market direction flips against it."],
  ["News filter · before / after", "true · 45 · 30", "Pauses around high-impact USD news. Live terminal only."],
  ["Asian / London / New York", "true / true / true", "Sessions for new Low Risk trades: 22–07, 07–16, 12–20 GMT."],
  ["Friday guard", "true", "No new trades on Friday after 18:00 GMT."],
  ["Low Risk magic number", "889901", "Keeps Low Risk trades apart from Unlimited trades."],
  ["Dashboard size", "1.0", "Scales the on-chart dashboard (0.8 – 1.6)."],
  ["Apply Zentrix chart colours", "true", "Matching chart colour theme."],
  ["Animated pulse line", "true", "Pulse animation on the dashboard."],
];

export const troubleshooting: [problem: string, fix: string][] = [
  [
    "The EA does not appear in the Navigator",
    "Make sure the .ex5 file is inside MQL5 → Experts (not MQL4), then right-click “Expert Advisors” in the Navigator and choose “Refresh”, or restart MT5.",
  ],
  [
    "EA attached but no trades",
    "Make sure the “Algo Trading” toolbar button is green, “Allow Algo Trading” is ticked in the EA’s Common tab, the chart is XAUUSD/GOLD, and the market is open. In Low Risk, open the MARKET page: the EA waits for a clear buy or sell direction and a score of 7/9. If you updated from an older version, remove the EA from the chart and attach it again so the new default inputs load.",
  ],
  [
    "A sad face or red icon on the chart",
    "Algo trading is disabled. Turn on the “Algo Trading” button in the toolbar and check Tools → Options → Expert Advisors → “Allow algorithmic trading”.",
  ],
  [
    "The bot stops when I turn off my PC",
    "MT5 must stay open for the EA to trade. Use a Windows VPS close to your broker’s server to run Zentrix 24/5.",
  ],
  [
    "“Unauthorized Real Account!” or “Invalid License Key!”",
    "The Real Account Number or License Key does not match. Enter them exactly as we sent them, and log in to the real account you registered with your order.",
  ],
  [
    "“MIN LOT > RISK” on the dashboard",
    "Your broker’s minimum lot would risk more than 3% of the balance at the stop loss. Set Risk per trade % to 0 and use a fixed lot, or use a larger account.",
  ],
];
