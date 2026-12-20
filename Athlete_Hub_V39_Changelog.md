# Athlete Hub V39: Future Skills Lab

Built from V38.1. New: a daily 20-minute Future Skills card and a Lab with stocks, AI, coding and games. Everything is pretend money and learning only.

## The daily card
- New card on school and trainer days (not weekends), placed after Heritage. 20 minutes by default (Parent can set 10 to 30).
- Rotation: Mon stocks lesson, Tue AI lesson, Wed coding puzzle, Thu paper-trading round (after 3 stock lessons), Fri bot builder or AI game. The day's mission is frozen once it is picked.
- Finish the mission, then Submit appears. Submitting earns Extra Mile points (default 8, daily cap 20). Skipping it never lowers his grade: it is not a tracked on-time card, and skip or fast flags on it are ignored by the daily game-time integrity check.
- It is a low-priority block (cut first when a day is tight). On a tight day other blocks shrink a little more to make room.

## Lab
- Levels: Rookie, Rising Star, Builder, Architect, Founder (XP). 9 badges. Weekday streak.
- Stocks 101: 10 lessons (what a stock is, candlesticks, trends, EMAs, crossovers and fake-outs, support and resistance, volatility and ATR, risk and position size, psychology, compound growth with a calculator). Practice charts are generated, with EMA 9/21/50 toggles, and the "Try it" questions are computed from the chart on screen.
- Paper Trading: pretend $10,000, replay a 140-candle chart one candle at a time, pick a reason, a stop and a risk size. Scored 0 to 100 on discipline (stop on every trade, risk of 2% or less, a reason that matches the chart, no revenge trades, no overtrading), not on profit.
- AI Brain: 8 lessons (what AI is, how chatbots work, strengths and limits, hallucinations, prompting with RCTF, using AI to learn, data and bias, be the builder).
- Bot Builder: no-code chatbot with keyword rules, a fallback, a Teach-it loop and 4 missions. Shows why each answer fired.
- Code Lab: 6 block puzzles (with Repeat), a read-the-code quiz, then 7 typed JavaScript challenges that run in a sandboxed Web Worker with a time limit.
- AI Games: Teach the Robot (reinforcement learning, including a reward-hacking demo), Train a Spotter (k-nearest neighbors and data bias), Beat the Bot (pattern prediction).

## Other
- Parent box "Future Skills Lab": on/off, points, daily cap, minutes, progress, last rounds, reset.
- Tutorial step added (25 steps). Motivation pop-ups are held back inside Lab activities.
- Files: future-skills.js (new), index.html, sw.js (cache v39-future-skills).

## Limits
- No live market data and no real accounts. Charts are generated.
- The bots are rule-based, not a real AI model; no API keys are used.
- Not tested on Jr's own iPhone.
