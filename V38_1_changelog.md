# Athlete Hub V38.1: Film Room 3D view, every player visible

Problem: in the 3D Film Room view some players (for example the Y) were hidden behind other players, so you could not see where they were.

Changes:
- Every player now has a name tag (Mike, Will, DT, Y, TE, and so on) that sits above the helmet in a top layer, so a player can never be fully hidden. Tags move with the players and nudge up if two would overlap. The key player's tag is outlined in gold.
- Players are a little smaller, and the field is taller (more of a tilted top-down angle), so the front and back rows spread apart.
- The field height is capped at about two thirds of the screen height, so on small or short phones the whole field fits without scrolling.
- Checked against all 57 demo scenes at 11 points each: no player goes off the edge of the field.
- The flat coach board is unchanged and is still one tap away.

Build: v38-1-film-fit, service worker cache v38-1.
