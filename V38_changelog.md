# Athlete Hub V38: Begin Day, read-aloud, one notice strip, clock never blocks

## Begin my day
- Today shows a "Good morning, Begin my day" card until he starts the day. One tap per day.
- The day then starts from that moment. The Wake Up card moves to his Begin time and everything after it flows from there. Fixed things hold: training time, shakes, bedtime. Bedtime no longer slides later on a late-begin day.
- If he begins more than 15 minutes after the planned wake time the day is reshaped: blocks shrink further than usual (school and chore blocks down to about half), then the lowest-value blocks move later in the day, and whatever never fits is cut. Cut order (first to go): independent reading, reading, house inspection, kitchen, dishes, chores, values, film study, heritage, Black history, history, writing, science, then math and fast math last. Meals, hygiene, travel, training, footwork and mobility are never cut.
- The Today screen shows "Began 8:30 AM · 150 min after the planned 6:00 AM · 7 blocks shortened · cut for time: ...".
- Parent -> Begin day & reading: on/off, late grace minutes (default 20), the last 14 days of Begin times with late minutes and what was cut, and an Undo Today's Begin button. Cuts are logged in the audit list.
- Very late begins (after the first fixed event, for example 10:30 on a training day) cannot fully fit and may overlap. That is flagged, not hidden.

## Read it to me (Film Study, history, heritage)
- A 🔊 Read it to me button on every Film Study lesson, question and explanation, and on the history and heritage lesson text. It uses the phone's own voice, reads sentence by sentence, and tapping again stops it. A speed button cycles Slow, Normal, Fast.
- It stops when he moves on to another card.

## Film Study diagrams
- The flat field was a square with a lot of empty grass above and below and players clipped at the edges. It is now cropped to the action with margins, so players are larger and nothing is cut off.
- The header row on each card (position, stage, progress) no longer breaks into pieces.

## Notifications no longer cover the screen
- The stack of banners on Today (training time question, clock, daily game checks, meal logs you can still collect, game time earned, nudges) is now one slim line: "🔔 4  What time is training today?  ▼". Tap it to open the list. Urgent ones sort first.
- The motivation pop-up goes away by itself if he moves into Film Room or a quiz.

## Phone clock
- A clock warning never blocks a card or submit any more. It still shows as a banner and in Integrity, and it still blocks earning daily game time.
- It takes three separate bad readings in a row and more than 15 minutes of difference to flag at all.
- Parent -> Integrity now shows the last reading (phone time, server time, difference) so a false alarm can be diagnosed.

## Other
- Tutorial: 1 new step (TUT_VER 38). BUILD_VERSION v38-begin-day-read-aloud; service worker cache v38.
- Tests: schedule checks across trainer, school, Saturday and Sunday at 4 begin times; Begin card, strip and parent box; notice strip; read-aloud with a mock voice; clock cases. V35 to V37.1 suites still pass.
