# Athlete Hub V37: Rest clock, 3D Film Room, tap-away reminders

## Rest clock (fixed)
- **Next Drill no longer starts a timer.** It just moves to the next drill. The old behavior (auto rest timer that you had to wait out or skip, then it restarted) is gone.
- **Asked at the start.** Footwork, the Workout screen, Football Touches and the Gym card each ask once per day: "Use the rest clock today?" Yes or No. The answer resets every day.
- **Floating clock.** A small clock floats on the screen with Start/Stop (resume), Reset, a shrink button (turns into a small pill) and presets (30s, 45s, 1m, 1.5m, 2m, 3m).
- **Shows target and actual.** The target is the rest the drill calls for, with time left. At the target it turns green with a beep ("Ready"), and past +30 seconds it turns orange ("Go!").
- **Never starts by itself.** On a new drill it resets to 0:00, stopped, and sets the new drill's rest as the target. Per-drill "Start rest clock" button if he wants it started.
- **Gym card.** Each exercise has "Set clock to 1:30" (its rest time). It sets the target and does not start it.
- **Answering No** hides the clock and the per-drill rest buttons. Work timers ("Go") still work.

## Film Room 3D
- Demos ("Watch it live") and the play replay now play in a game-style 3D view: perspective turf with mowing stripes, hash marks and glowing line of scrimmage, a stadium with crowd and lights behind the field, shadows, helmeted players drawn back to front so near players cover far players, stride bob while moving, glowing movement ribbons, a ball that arcs on passes, a camera that follows the ball and a parallax background.
- Key players get a pulsing gold ring and a bobbing arrow above them.
- "Flat board" chip switches back to the old coach board. Parent -> Reminders & film room sets the default.
- The tap-the-player quiz fields are unchanged (still the flat board, so taps are exact).
- This is a teaching animation drawn in the app, not a real 3D engine or game footage.

## Reminders
- Up to 5 short pop-ups a day (about 6:45, 10:30, 2:30, 5:30 and 7:45): hungry, student, athlete, standards, Black history and Haitian / French Guiana pride, recovery. Friday adds a review-and-test reminder.
- Tap the card and it goes away. If a time window was missed it is skipped, so nothing piles up.
- Never during Film Room, quizzes or tests. 57 original messages, rotated so he does not see the same one twice in a row.
- Parent -> Reminders & film room: on/off switch and a sample pop-up button.

## Other
- Tutorial: 1 new step (TUT_VER 37).
- BUILD_VERSION v37-rest-clock-3d-film; service worker cache v37.
- Tests: 23 rest-clock checks, 10 pop-up and 3D checks, 5 play-out checks, plus V35/V36 suites still pass.
