# Athlete Hub V37.1: phone-clock false alarm fix

Problem: Jr saw "phone clock is off" and could not submit cards or move on, even though his clock was right.

Cause: the clock check compared the phone's time to a server time header and always added the header's "Age" value. Some servers already send the current time in that header, so the check could report a clock that was off by up to hours when it was not. One bad reading was enough to block him.

Fix:
- The check now tries both readings of the header and uses whichever matches the phone better.
- The allowed difference is 8 minutes (was 6).
- A single bad reading no longer flags the phone. It takes two separate bad readings in a row (the second is checked after 15 seconds), and one good reading clears it at once.
- The orange banner now has a Check Again button. The error message gives the exact iPhone steps (Settings, General, Date and Time, Set Automatically).
- Parent, Integrity still has "ignore this check for 24 hours".

Build: v37-1-clock-fix, service worker cache v37-1. Tests: 10 new clock checks (fresh header, current Date plus big Age, old Date plus matching Age, one bad reading, two bad readings, Check Again, message text, parent mute) and all V35 to V37 suites pass.
