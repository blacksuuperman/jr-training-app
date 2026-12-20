# Athlete Hub V41 — Trading Floor, beginning XP, Code of Honor, typed coding

## Beginning XP and averages
- Before Start on any XP subject, Jr types his BEGINNING XP and taps Save. Start stays blocked until he does. At the end he types his ENDING XP (must be at least the beginning). Earned = ending - beginning.
- Grades -> "My XP" shows average XP per day, per subject average, XP per minute, how often he hit his target, and the last 7 days. Parent -> "XP & averages" shows the same and has an on/off switch.

## Code of Honor
- A full-screen page Jr must read and sign by typing his name. Rules: nobody chases you, the schedule is your contract, if you don't follow it you don't get rewarded, be honest, the 90/100 standard, earn it, pride in who you are. Re-readable from Rewards.
- Each integrity flag now costs 15 points (cap 45 a day).

## Non-training day timing
- Checked: on a non-training day the school subjects are planned to finish about 1:34 PM, earlier than 3-4 PM. No change made. On trainer days school finishes about 4:40 PM.

## Typed coding
- Each Code Game has a Tap / Code switch. In Code mode he types lines like `if (cone && leftclear) left();` or `run(2); jump(); build();`. Friendly line-numbered error messages. A Code-mode mission only completes if he wins in Code mode.
- Wednesday alternates weekly: Code Lab (block puzzles / typed JavaScript) one week, a Code Game in Code mode the next.

## Trading Floor (replaces "Paper Trading")
- Pretend $10,000. 23 stocks and funds (S&P 500, Nasdaq-100 and Dow funds, Apple, Microsoft, Sony, Nike, EA, Disney and more) in a scrolling ticker; he can add more.
- Trade steps: pick a reason, a stop-loss, shares. Gut-feeling buys do not count for the mission. Risk above 2% of the account gets a warning. Stop-losses sell automatically. A discipline score (0-100) grades stops, risk size and reasons, not profit.
- Practice prices are the default, clearly labeled pretend. Real prices need a free key from Finnhub or Twelve Data, pasted by a parent in Parent -> Live market data ("Save and test"). The key is stored only on Jr's phone. If the service fails, the app falls back to practice prices and says why. Live and practice trades are kept in separate books.
- S&P 500, Nasdaq-100 and Dow are shown through funds (SPY, QQQ, DIA) because free plans don't include the indexes.
- NOT tested against the real services. Free plans may be delayed, limited per minute or day, and browser access (CORS) is unverified.
- Pretend money only. Not financial advice.

## Money words
- About 38 terms (EMA, stop-loss, volatility, candle, support, resistance...). In stocks lessons, the first use of each word is tappable and opens a plain-English meaning with an example and a 🔊 button. Full list under "Money words".

## Tests
- New: t27 (XP + honor), t28 (typed code), t29 (Trading Floor, mocked live data). All 23 test files pass.
