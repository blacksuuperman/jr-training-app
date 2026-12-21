# Athlete Hub V43 — Trading Floor goes live

Rico's report: the market view was not accurate to "nowadays", showed only the 9 and 21 EMA, had no timeframes, and did not update in real time, so after buying he could not watch his position grow or shrink.

## What changed
- **Market hours:** the app now follows the schedule described in news reports of the December 2026 change (US exchanges open 23 hours a day on weekdays: Sunday 9 PM ET start, daily break 8 to 9 PM ET, closed from Friday 8 PM ET until Sunday 9 PM ET). It labels Regular hours (9:30 AM to 4 PM ET), Extended hours, Overnight, Break and Weekend. It does not know holidays. The market is not 24/7 (crypto is).
- **Real EMAs:** 9, 21, 50, 100 and 200, each its own color with a plain-English note. Chips turn lines on or off. If a chart does not have enough candles for an EMA, it says so instead of drawing a misleading line.
- **Timeframes:** 1 minute (live), 5, 15, 30 minute, 1 hour and 1 day buttons. Practice mode generates all of them. Live mode asks Twelve Data for matching candles.
- **Real-time feel:** practice prices now move every second (smooth within the minute plus small ticks). Price flashes green or red when it changes.
- **Live position panel ("My money, live"):** after he buys, it shows shares, what he paid, current value, profit or loss in dollars and percent, a stop-loss bar showing how close the stop is, and Sell all / Sell half. Account total, cash, stocks and overall profit all update with every tick. The chart draws his entry price (yellow) and stop (red) as dashed lines. Search typing is not interrupted by updates.
- **Live data (needs a free key in Parent):**
  - Twelve Data: real candles with history; selected stock and holdings refresh about every 30 seconds, candles every 1 to 30 minutes by timeframe. Stops asking at 700 calls a day. Daily candles are saved on the phone so the day is still correct if the service fails.
  - Finnhub (optional second key): real-time trade ticks over a WebSocket for the stock on screen and his holdings; a tick through his stop-loss sells it.
- **Parent panel:** choose the main service, add an optional Finnhub key, Save and test, honest notes.

## Not verified
- Not tested against the real Twelve Data or Finnhub servers from a browser (their pages did not state CORS rules). The tests use mock servers.
- Twelve Data's free plan is rate limited (8 calls a minute, 800 a day), so "real time" there means about every 30 seconds. True per-trade ticks need the Finnhub key.
- Free Finnhub quote calls might be delayed; its WebSocket stream is described as real time. Not confirmed on the service itself.
- Practice prices are pretend. Pretend money only; not financial advice.

## Tests
t34 (40 checks: market clock, timeframes, EMAs, ticking positions, Twelve and Finnhub mocks, stop-loss, phone widths) plus all earlier suites pass (t29 and t33 updated for the new layout).
