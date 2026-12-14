# Athlete Hub V35 Changelog: Footwork, Gym, Nutrition, Heritage, Daily Game Time

Built on V34.1. Build id `v35-footwork-gym-heritage`.

## Day types and schedule
- Game Day and Practice Day are locked (greyed/black) while the football season is off. Only Home and Training can be picked. A parent can turn the season back on in Parent > Season.
- Training defaults to noon. The "what time is training? 11 or 12" question stays; no answer by the deadline locks to noon.
- Weak-subject "second rep" (double day) blocks are off. A parent switch exists in the saved settings (`state.doubleDays.on`).
- Small time trims so the day still ends by lights-out with the new cards: Academic Correction 20, House Inspection 15, Fast Math 20, Math 50, Clean Kitchen 20, Independent Reading 20, Character Lesson 10, Tomorrow Prep 10, Responsibility Block max 40.
- On training days Black History moves into the late-morning gap before the trainer. Night Routine moves to right before lights-out (after the bedtime sandwich).

## Footwork (replaces Speed, Agility and Plyos)
- Renamed everywhere. Seven-day rotation: Stop On A Dime, Movement In The Hole, Speed-Skater Lateral Power, Quick Feet Old-School Rhythm, Cuts And Combos, Compete And Test, Recovery Feet.
- Outdoor or Garage toggle on the card (shorter distances, no long sprints, floor-safety note). Drills swap to tape lines / pretend rope / slow side shuffle when mini hurdles, bands or a jump rope are marked "still need to order" (Parent > Nutrition plan > Gear).
- Footwork is about 25% of the grade (default 40 / 15 / 10 / 10 / 25; custom splits are scaled to keep 75% for the rest).

## Gym program (Parent > Gym program)
- Jr's 12-week Power Football Plan from the Claude Doc: Day A (lower power and strength), Day B (upper, core, lateral), Day C (total-body power, single-leg, speed and deceleration), three 4-week phases, lighter weeks 4, 8, 12 (sets cut by about a third), test numbers at weeks 1, 4, 8, 12.
- Default days Mon A, Wed B, Sat C. Each exercise shows sets, reps, rest, form cue, last weight, and a weight/reps log with Done buttons.
- Trainer days: Off, Show the gym card, or Coach Sheet (recommended): a "Coach sheet" button on the Trainer Session card with plain-text exercises and cues, Copy and Share.
- On gym days the afternoon block becomes Football Touches only and the Gym Session counts as the workout.

## Nutrition (Parent > Nutrition plan)
- Six feedings: Oatmeal, Pre-training shake, After-training meal (burgers with egg or Mom's meal), Dinner, Pre-bed shake, Bedtime PB&J. Each meal card has the exact cups, tablespoons and teaspoons and steps.
- Pre-training shake is timed 1h30 to 1h45 before the later of training or noon. Pre-bed shake 2 h before lights out. Bedtime sandwich 45 min before.
- Targets about 3,430 kcal and 220 g protein (half scoops, about 3,310 kcal and 196 g, when under 150 lb). Weekly weigh-in with advice rules (gain 0.25 to 0.5 lb a week).
- Food values are approximate typical values.

## Heritage and Friday review
- New daily Heritage card (25 lessons: Haiti, French Guiana, pride). 4 short paragraphs, 3 questions (miss at most 1), and a written "Think it through" answer.
- Black History is unchanged and stays a separate card.
- Friday Review And Test: review the week, then 10 Black History questions and 10 Heritage questions. First try only. 85% or better (9 of 10) earns 15 bonus points per test, plus 10 for both. All adjustable in Parent > Heritage.

## Daily game time (Parent > Daily game time)
- On regular school days Jr earns game time only when school, training or gym, Footwork, Black History and Heritage are all done and counted, every score is at least 92% (adjustable 70 to 100), and nothing was skipped, reopened, rushed or day-type changed. 45 minutes, plus 15 if every test is 100% and school is 95% or better. A parent can block a day.
- A Today banner shows progress. The block appears in the schedule only once earned. The app cannot unlock the PS5 or iPhone. A parent does that in Family Sharing and the PlayStation Family app.
- Earned weekend game time is protected: shakes and the sandwich move around the game block.

## Other
- Tutorial: 2 new steps (TUT_VER 35). Service worker cache bumped. New files: gym-program.js, heritage-lessons.js.

## Honest notes
- The old regression suite was lost with the workspace reset. This build was tested with new checks: day locks, noon default, Footwork plans, gym days and trainer-day modes, nutrition slots and windows, heritage and Friday flow and points, daily game time rules, weekend game protection, and a smoke test of every screen and parent box on five dates with no script errors.
- Heritage lessons are general history written from well-documented facts; read them with Jr and add family knowledge. Gym and nutrition numbers should get his doctor's or a coach's sign-off.
- Parent code is still readable in the app source.
