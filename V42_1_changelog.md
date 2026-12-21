# Athlete Hub V42: independence, lockdown, build projects, calmer screens

## Independence
- **5 PM checkpoint (V42.1: moved from 3 PM so trainer days and surprise days have room):** at 5 PM on school days and trainer days the app checks the morning Footwork and every required card that was planned to be done by then (counted, no skipped or rushed cards). If something was missed, the day is LOCKED: games, TV and phone fun are off for the rest of the day, the earned-game block and Screen Time block leave the schedule, and a 30-minute Build Project card replaces them. A random 4-digit code is created and pushed to the parent phones through the same notification queue the card approvals use (the message reads "Jr is LOCKED OUT. Code 1234. Missed: ..."). Jr can enter the code on his Today screen to lift the lock, or a parent can lift it from Parent -> Lockdown & independence. The checkpoint hour (3, 4 or 5 PM, default 5) and on/off are in the same panel. An older saved 3 PM setting is moved to 5 PM automatically. The app cannot lock the iPhone or PS5; keep Screen Time and the PlayStation Family limits on.
- **Bathroom pause:** a "Pause my clock" button on Today (3 a day, 10 minutes each, parent can change both). It freezes the running card by sliding its time window forward by the break, forgives that many minutes of late start, auto-resumes at the cap, and every break is logged and shown to the parent.
- **Laundry:** two cards on laundry days (default Tuesday and Saturday, parent can change): sort and start the wash after breakfast, then dry, fold and put away before dinner. It counts toward daily points and the earned-game rule on school days.
- **Football Touches are mandatory:** a 15-minute card with the football and the tennis ball every school day and trainer day (gym days use the gym-day touches block already there). Counts toward daily points and game time. The old "Workout and Football Touches" block is now "Workout" and gives up 15 minutes.

## Build projects (open only on locked days, or from the Parent panel)
- Five real coding projects, four stages each: Football Playbook Page, Stock Tracker, Workout Log, Coach Bot chatbot, Dodge The Defenders game. A code editor with a live preview, "Check my work" (looks for the required code and runs it in a sandbox to catch errors), a Read-it-to-me button, and an example for each stage if he is stuck (the parent can see when he used one).
- Passing a stage lets him send it to Dad (a notification goes to the parent phones). A parent approves or sends it back in Parent -> Lockdown & independence.
- The lockdown project card needs 30 minutes of time in the editor before it can be submitted.

## Calmer screens
- **Nutrition is now "Today's Fuel":** a calorie, protein and water summary, then the six feedings in time order. Tap one to see exactly what to eat, how to make it, and to log it. Weigh-in, targets, shopping and notes are folded away. The meal cards in the calendar now lead with "YOU EAT THIS MUCH" and the amounts.
- **Grades are folders:** five tiles (My grade, Points and rewards, School and XP, Training and food, Trends and settings). Tap one to see its sections.
- **Trading Floor:** a search bar (about 170 companies and funds, by name or ticker, with live search if a Finnhub key is added), a clean quote card, and three tabs: Trade, Portfolio, Learn. Anything he searches can be paper traded.
- **Locked In** is off Jr's bottom menu. It is now "Saved videos" in the Parent area.
- **Code Games:** level buttons and rule rows now wrap on narrow phones.

## V42.1
Final check moved from 3 PM to 5 PM (parent can still pick 3, 4 or 5). Cards due by 5 PM must be done and counted; trainer days (home around 5) are not checked early.

## Tests
New: t30 (pause, laundry, touches), t31 (checkpoint, code, lock, unlock), t32 (all 5 projects x 4 stages, error reporting, parent approval), t33 (Today's Fuel, Grades folders, Trading Floor search and tabs, phone-width overflow scans). All 27 test files pass in a simulated phone browser. Not tested on Jr's iPhone or against real Firebase.
