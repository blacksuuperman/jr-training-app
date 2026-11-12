/* =========================================================
   V33 — PLAY CALLS (pro-read language) for the Running Back and Linebacker tracks.
   Loads AFTER football-data.js / football-data-positions.js / football-formations.js,
   so it can use their helpers (_c, _l, _s, _mc, _f, _p) and add to CONCEPTS /
   LESSONS / SCENARIOS.

   ACCURACY NOTE: numbering systems differ from team to team. This file teaches the most
   common pro-style system: first digit = who carries (1 QB, 2 tailback, 3 fullback),
   second digit = the hole (even = right, odd = left, from the QB looking at the defense).
   Wide runs are called by name (Toss / Sweep) plus a side. A coach’s own playbook always
   wins — the cheat sheet in the app can be edited by a parent (Parent → Play-Call Terms).
   ========================================================= */

/* ---------- Cheat-sheet terms (parents can re-word these; answers in the quiz are fixed) ---------- */
const PC_TERM_GROUPS = {
  anatomy: 'Reading a call', numbers: 'Back & hole numbers', schemes: 'Run scheme words',
  tags: 'Receiver tags', defense: 'Defense words'
};
const PC_TERMS = [
  { id: 'callExample', group: 'anatomy', term: 'A full call', def: '“Trips Right, 26 Stretch, X-Slant, Z-Go.” Formation and strength first (Trips Right = 3 receivers to the right). Then the run: 26 Stretch = the 2 back to the 6 hole on the Stretch scheme. Then receiver tags: X runs a Slant, Z runs a Go. On a run call those routes keep defenders busy (run-pass option / play-action).' },
  { id: 'strength', group: 'anatomy', term: 'Strength (Right / Left)', def: 'The side with the most receivers / the tight end. “Trips Right” means three receivers to the right. A numbered run normally goes the same way as its even/odd number says (26 = right).' },
  { id: 'back1', group: 'numbers', term: '1 back', def: 'The quarterback.' },
  { id: 'back2', group: 'numbers', term: '2 back', def: 'The tailback — the main runner. First digit 2 = the tailback carries (26, 24, 25).' },
  { id: 'back3', group: 'numbers', term: '3 back', def: 'The fullback. First digit 3 = the fullback carries (32 Dive, 31 Dive).' },
  { id: 'evenOdd', group: 'numbers', term: 'Even right, odd left', def: 'Second digit = the hole. Looking from the QB at the defense: EVEN numbers go RIGHT, ODD numbers go LEFT.' },
  { id: 'holeAB', group: 'numbers', term: '1 & 2 holes (A gaps)', def: '1 = left A gap, 2 = right A gap (between the center and the guard).' },
  { id: 'holeB', group: 'numbers', term: '3 & 4 holes (B gaps)', def: '3 = left B gap, 4 = right B gap (between the guard and the tackle).' },
  { id: 'holeC', group: 'numbers', term: '5 & 6 holes (C gaps, off tackle)', def: '5 = left C gap, 6 = right C gap (between the tackle and the tight end — “off tackle”).' },
  { id: 'holeD', group: 'numbers', term: '7 & 8 holes (outside the TE)', def: '7 = outside the left tight end, 8 = outside the right tight end (the edge).' },
  { id: 'hole0', group: 'numbers', term: '0 hole', def: 'Straight over the center (a sneak or a dive up the middle).' },
  { id: 'wideRuns', group: 'numbers', term: 'Toss / Sweep', def: 'Wide runs are usually called by NAME plus a side (“Toss Right”), not a hole number.' },
  { id: 'stretch', group: 'schemes', term: 'Stretch (outside zone)', def: 'Linemen take wide, lateral zone steps. The back takes a wide, flat path, presses the edge, plants and cuts up. Defense: fast flow.' },
  { id: 'zone', group: 'schemes', term: 'Zone (inside zone)', def: 'Linemen block areas and double-team the first down lineman past the center. The back aims at the play-side guard’s hip, presses, then cuts off the blocks. Defense: full flow.' },
  { id: 'power', group: 'schemes', term: 'Power', def: 'Gap blocking with a pulling guard. A kick-out block turns the end man out and another blocker leads through the hole; the back follows the puller. Defense: full flow.' },
  { id: 'counter', group: 'schemes', term: 'Counter', def: 'Flow one way, then the guard (and another blocker) pull the OTHER way. The back takes a counter step first, then follows the pullers. Defense: split flow.' },
  { id: 'iso', group: 'schemes', term: 'Iso / Lead', def: 'The fullback leads straight into the hole and blocks the first linebacker; the tailback follows him. Defense: tight flow.' },
  { id: 'dive', group: 'schemes', term: 'Dive', def: 'A quick handoff straight up the middle, usually to the fullback. Defense: tight flow.' },
  { id: 'toss', group: 'schemes', term: 'Toss / Sweep', def: 'The ball is pitched to the back who runs wide behind pulling linemen. Defense: fast flow.' },
  { id: 'draw', group: 'schemes', term: 'Draw', def: 'Looks like a pass (the line pass-sets), then the QB hands off and the back attacks the gap. Defense: read the guards.' },
  { id: 'bbb', group: 'schemes', term: 'Bang / Bend / Bounce', def: 'The back’s three choices: BANG = go to the called hole, BEND = cut back inside, BOUNCE = go outside.' },
  { id: 'tagX', group: 'tags', term: 'X, Y, Z', def: 'X = split end (usually the lone wide receiver, away from the tight end). Z = flanker (wide, on the strong side). Y = the tight end. H / slot = the receiver in between. Labels can differ by team.' },
  { id: 'tagRoutes', group: 'tags', term: 'Slant, Go, Hitch, Out, Curl', def: 'Slant = quick cut inside. Go = straight upfield. Hitch = run, stop and turn back. Out = break toward the sideline. Curl = run, then turn back toward the QB.' },
  { id: 'fit', group: 'defense', term: 'Fit / Fill', def: 'FIT = take your gap. FILL = take the gap a teammate left or that a blocker opened.' },
  { id: 'force', group: 'defense', term: 'Force / Contain', def: 'The outside defender sets the edge and turns the ball back INSIDE to help. Contain = keep the ball from getting outside him.' },
  { id: 'spill', group: 'defense', term: 'Spill', def: 'Push the ball carrier wide, away from the pile, to a teammate waiting outside.' },
  { id: 'scrape', group: 'defense', term: 'Scrape / Cutback', def: 'SCRAPE = a backside linebacker runs over the top of the line to chase. CUTBACK = the back changes direction against the flow — the lane backside defenders protect.' }
];
function pcTermDef(id) {
  const t = PC_TERMS.find(x => x.id === id);
  if (!t) return '';
  try { const o = (typeof state !== 'undefined' && state.pcTerms) ? state.pcTerms[id] : null; if (o) return o; } catch (e) {}
  return t.def;
}

/* ---------- Concepts ---------- */
function _pcC(id, label, pos, tracks, diff, film, side) {
  const c = _c(id, label, pos, tracks, diff, film);
  c.side = side; c.prerequisites = []; CONCEPTS[id] = c; return c;
}
const _PC2 = ['RB', 'LB'];
_pcC('pcCallAnatomy', 'Play Calls: Reading A Call', 'RB', _PC2, 1, 'how to read football play calls formation run number tags explained', 'both');
_pcC('pcBackNumbers', 'Back Numbers: 1, 2, 3', 'RB', _PC2, 1, 'football backfield numbering 1 back 2 back 3 back play call explained', 'both');
_pcC('pcHoles', 'Hole Numbers: Even Right, Odd Left', 'RB', _PC2, 1, 'football hole numbering system 2 hole 4 hole 6 hole explained', 'both');
_pcC('pcGapMap', 'Hole Number To Gap Letter', 'RB', _PC2, 2, 'football hole numbers and gap letters a gap b gap c gap', 'both');
_pcC('pcSchemeWords', 'Scheme Words: Stretch, Zone, Power…', 'RB', _PC2, 2, 'football run schemes explained stretch zone power counter toss draw', 'both');
_pcC('pcTags', 'Receiver Tags: X, Y, Z & Routes', 'RB', _PC2, 2, 'football x y z receivers explained slant go route tags play call', 'both');
_pcC('pcRBStretch', 'RB: 26 Stretch (Outside Zone Call)', 'RB', ['RB'], 3, 'outside zone stretch running back aiming point path film', 'offense');
_pcC('pcRBZone', 'RB: 24 Zone (Inside Zone Call)', 'RB', ['RB'], 3, 'inside zone running back aiming point read film', 'offense');
_pcC('pcRBPower', 'RB: 26 Power (Follow The Puller)', 'RB', ['RB'], 3, 'power run running back follow pulling guard film', 'offense');
_pcC('pcRBCounter', 'RB: Counter (Look One Way, Go Other)', 'RB', ['RB'], 4, 'counter run running back counter step pulling guard film', 'offense');
_pcC('pcRBToss', 'RB: Toss & Sweep', 'RB', ['RB'], 3, 'toss sweep running back pitch get outside film', 'offense');
_pcC('pcRBDraw', 'RB: Draw (Sell The Pass)', 'RB', ['RB'], 3, 'draw play running back sell pass protection handoff film', 'offense');
_pcC('pcRBPass', 'RB: Your Job On Pass Calls', 'RB', ['RB'], 3, 'running back pass protection release check down flat film', 'offense');
_pcC('pcRBBBB', 'RB: Bang, Bend or Bounce', 'RB', ['RB'], 4, 'running back bang bend bounce cutback vision film', 'offense');
_pcC('pcRBPlan', 'RB: Call → Look → Plan', 'RB', ['RB'], 4, 'running back pre snap process play call front mike plan', 'offense');
_pcC('pcLBGapFit', 'LB: Their Call → Your Gap', 'LB', ['LB'], 3, 'linebacker run fits gap responsibility play side backside film', 'defense');
_pcC('pcLBFlowCalls', 'LB: Call → Flow Read', 'LB', ['LB'], 3, 'linebacker flow reads tight full fast split film', 'defense');
_pcC('pcLBStretch', 'LB: Vs Stretch (Outside Zone)', 'LB', ['LB'], 3, 'linebacker vs outside zone stretch scrape over the top film', 'defense');
_pcC('pcLBZone', 'LB: Vs Inside Zone', 'LB', ['LB'], 3, 'linebacker vs inside zone fit shuffle film', 'defense');
_pcC('pcLBPower', 'LB: Vs Power', 'LB', ['LB'], 3, 'linebacker vs power fit inside kick out block film', 'defense');
_pcC('pcLBCounter', 'LB: Vs Counter', 'LB', ['LB'], 4, 'linebacker vs counter read the pulling guard film', 'defense');
_pcC('pcLBToss', 'LB: Vs Toss & Sweep', 'LB', ['LB'], 3, 'linebacker vs toss sweep leverage pursuit force film', 'defense');
_pcC('pcLBDraw', 'LB: Vs Draw & Screen', 'LB', ['LB'], 3, 'linebacker vs draw screen read guards film', 'defense');
_pcC('pcLBPass', 'LB: Vs Pass Tags (Slant, Go)', 'LB', ['LB'], 3, 'linebacker zone drops vs slant go routes hook curl film', 'defense');
_pcC('pcLBTerms', 'LB: Force, Spill, Fill, Scrape', 'LB', ['LB'], 3, 'linebacker terms force spill fill scrape contain explained', 'defense');
_pcC('pcLBScout', 'LB: Scout Card (Call + Alignment)', 'LB', ['LB'], 4, 'linebacker scouting report film study tendencies', 'defense');

/* ---------- Lessons ---------- */
_l('l_pcCallAnatomy', 'pcCallAnatomy', 1, 'Reading A Play Call',
  'A play call is a sentence the quarterback says in the huddle. Example: “Trips Right, 26 Stretch, X-Slant, Z-Go.” “Trips Right” is the formation and strength (three receivers to the right). “26 Stretch” is the run: the 2 back (tailback) runs to the 6 hole using the Stretch scheme. “X-Slant, Z-Go” are the receivers’ jobs — X runs a slant and Z runs a go, which keeps defenders busy while you run. You only own the part with your number or position in it. Teams order the words differently, so learn the pieces.',
  ['Formation + strength first (Trips Right).', 'Run call = back number + hole number + scheme (26 Stretch).', 'Receiver tags (X-Slant, Z-Go) are the receivers’ routes.', 'A defense can’t hear the call — it reads clues. In film study the call tells you what you are about to see.'],
  { offense: _TRIPS, defense: '42nickel', showGaps: false, highlight: 'RB' });
_l('l_pcBackNumbers', 'pcBackNumbers', 1, 'Back Numbers: 1, 2, 3',
  'In pro-style numbering the FIRST number of a run call says who gets the ball. 1 is the quarterback, 2 is the tailback (the main running back — that’s the 2 back), and 3 is the fullback. So 26 means the 2 back carries it, and 32 means the fullback carries it. Some playbooks number backs differently, so your coach’s book wins.',
  ['1 = quarterback.', '2 = tailback (the main runner).', '3 = fullback.', 'First digit = who carries.'],
  { offense: 'iFormation', defense: '43over', showGaps: false, highlight: 'TB' });
_l('l_pcHoles', 'pcHoles', 1, 'Hole Numbers: Even Right, Odd Left',
  'The SECOND number of a run call is the hole — where the ball is supposed to hit the line. Stand behind the quarterback and look at the defense: EVEN numbers go to the RIGHT and ODD numbers go to the LEFT. The bigger the number, the farther from the center. 1 and 2 are the A gaps, 3 and 4 are the B gaps, 5 and 6 are the C gaps (off tackle), and 7 and 8 are outside the tight end. 0 is straight over the center. Wide runs like Toss or Sweep are usually called by name and side instead.',
  ['Even = right, odd = left.', 'Bigger number = farther from the center.', '2/1 A gap · 4/3 B gap · 6/5 C gap · 8/7 outside the TE.', 'Toss and Sweep are called by name + side.'],
  { offense: 'pistolRight', defense: '43under', showGaps: true });
_l('l_pcGapMap', 'pcGapMap', 2, 'Hole Number To Gap Letter',
  'The offense says hole numbers; the defense says gap letters. The 2 hole is the right A gap, the 4 hole is the right B gap and the 6 hole is the right C gap — off tackle, between the tackle and the tight end. On the left side it is 1, 3, 5. Now you can tell exactly which gap a call is aiming at, whether you carry the ball or have to stop it.',
  ['2 = right A · 4 = right B · 6 = right C.', '1 = left A · 3 = left B · 5 = left C.', 'C gap = off tackle.', 'The hole is a plan — the blocks decide the final lane.'],
  { offense: 'pistolRight', defense: '43under', showGaps: true });
_l('l_pcSchemeWords', 'pcSchemeWords', 2, 'Scheme Words: Stretch, Zone, Power, Counter',
  'The word after the number tells how the line blocks it. Stretch (outside zone): wide zone steps and the back presses the edge. Zone (inside zone): the line blocks areas, doubles the first down lineman, and the back cuts off the blocks. Power: a guard pulls and kicks out the end man while the back follows. Counter: flow one way, then pullers go the other. Iso: the fullback leads. Dive: fast handoff up the middle. Toss or Sweep: pitched and run wide. Draw: looks like a pass first.',
  ['Stretch = wide zone steps.', 'Zone = double teams + cut off the blocks.', 'Power = a puller kicks out; follow him.', 'Counter = fake one way, pull the other.'],
  { offense: 'pistolRight', defense: '43under', showGaps: false });
_l('l_pcTags', 'pcTags', 2, 'Receiver Tags: X, Y, Z And Routes',
  'Letters name receivers: X is the split end (usually the lone wide receiver, away from the tight end), Z is the flanker (wide on the strong side), and Y is the tight end. A tag like “X-Slant” means X runs a slant — a quick cut to the inside. “Z-Go” means Z runs straight upfield. Other common routes: Hitch (stop and turn back), Out, Curl. Letters can change by team, but the idea is the same.',
  ['X = split end, Z = flanker, Y = tight end.', 'Slant = quick cut inside.', 'Go = straight upfield.', 'Tags tell you where receivers will be, so you know where space opens or closes.'],
  { offense: 'proSet', defense: '43over', showGaps: false, highlight: 'X' });

_l('l_pcRBStretch', 'pcRBStretch', 3, '26 Stretch: Your Path',
  '26 Stretch means you are the 2 back and your hole is the 6 hole — the right C gap, off tackle. Stretch is outside zone, so the line takes wide, flat zone steps to move the defense sideways. Your aiming point is just outside the tackle (or the tight end’s outside hip — it varies by system). Take a wide, flat path first, press that point, then plant and cut up through the first crease. The number gives you the plan; the blocks decide the lane.',
  ['Aim near the tackle / TE’s outside hip.', 'Wide and flat first, one cut, then north-south.', 'Read the blocks, not the number.', 'If the backside is chasing, look for the cutback.'],
  { offense: 'pistolRight', defense: '43under', showGaps: true });
_l('l_pcRBZone', 'pcRBZone', 3, '24 Zone: Inside Zone Calls',
  '24 Zone means the 2 back to the 4 hole — the right B gap — on inside zone. Your aiming point is the play-side guard’s hip, and you press it. The line blocks areas, not people, so you don’t decide the exact lane before the snap. If the double team is moving the defenders, run through the gap. If the play side gets squeezed, cut back.',
  ['Aim for the play-side guard’s hip.', 'Press first, decide second.', 'Don’t pick the lane before the snap.', 'Squeezed play side → cut back.'],
  { offense: 'singlebackAce', defense: '43under', showGaps: true });
_l('l_pcRBPower', 'pcRBPower', 3, '26 Power: Follow The Puller',
  '26 Power means the 2 back to the 6 hole, right off tackle, with Power blocking. A pulling lineman (usually a guard) kicks out the end man or leads through the hole, and the play-side linemen block down. You follow the puller’s hip, aim just inside the kick-out block, and cut off the block he makes. Don’t run past him. Who kicks out and who leads varies by team.',
  ['Follow the puller’s hip.', 'Aim just inside the kick-out.', 'Don’t pass your blocker.', 'Cut off the block he makes.'],
  { offense: 'iFormation', defense: '43over', showGaps: true });
_l('l_pcRBCounter', 'pcRBCounter', 4, 'Counter: Look One Way, Go The Other',
  'Counter starts with flow one direction, then a guard (and sometimes a tackle or tight end) pulls the OTHER way. You take a small counter step away from the hole, then turn back toward the play behind the pullers. 25 Counter attacks the left C gap, so your first step looks right. Be patient: the counter step is a fake, and the pullers need a beat to get there. Then follow them and cut off their blocks.',
  ['Counter step first — it’s a fake.', 'Then follow the pullers.', 'Patience: let the blocks set up.', 'Cut off the pullers’ blocks.'],
  { offense: 'singlebackAce', defense: '43under', showGaps: false });
_l('l_pcRBToss', 'pcRBToss', 3, 'Toss & Sweep: Get Outside',
  'Toss Right and Sweep Left are called by name and side because the ball goes outside the tackles and tight end — the 7/8 area or wider. On a Toss the QB pitches the ball and you run wide behind pulling linemen. Catch it with your eyes and hands first, get your shoulders turned upfield, then press the edge, find the lane the blockers make, and cut up. Don’t outrun your blockers.',
  ['Eyes on the pitch, then upfield.', 'Stay behind your pullers.', 'Press the edge, one cut.', 'Hold the ball high and tight.'],
  { offense: 'proSet', defense: '43over', showGaps: false });
_l('l_pcRBDraw', 'pcRBDraw', 3, 'Draw: Sell The Pass First',
  'A Draw looks like a pass: the line pass-sets and the QB drops. Then the QB hands you the ball and you attack the soft spot — defenders who rushed upfield or dropped deep leave gaps. Selling it matters: show pass protection for a count, then take the handoff low and decisively. The line’s blocking is simple — they let rushers go by.',
  ['Sell pass for a beat.', 'Take the handoff low and secure.', 'Attack the gap the rush opens.', 'Be decisive: one cut, then north-south.'],
  { offense: 'shotgunDoubles', defense: '42nickel', showGaps: true });
_l('l_pcRBPass', 'pcRBPass', 3, 'Your Job On Pass Calls',
  'On a pass call with tags like “X-Slant, Z-Go,” the receivers have their routes — you have a three-step job. First, protect: scan from the inside out, starting with the Mike. If a rusher shows on your side, block him. Second, if nobody rushes you, release to the flat — you are the check-down. Third, know where the receivers will be: a Slant opens the middle, a Go pulls defenders deep, and either one may leave the flat open for you.',
  ['Scan inside-out: Mike first.', 'Rusher shows? Block him.', 'Nobody? Release to the flat.', 'Use the tags to know where space opens.'],
  { offense: _TRIPS, defense: '42nickel', showGaps: false, highlight: 'MIKE' });
_l('l_pcRBBBB', 'pcRBBBB', 4, 'Bang, Bend Or Bounce',
  'The hole number is a plan, not a promise. When the defense takes the hole away, you have three pro-style choices. BANG means stay with the called hole and attack it. BEND means cut back inside toward the area the defense just vacated. BOUNCE means take it outside when the edge is blocked or turned. Press the hole first, see how the defenders react, and then pick one decision — one cut, not three.',
  ['Bang: stay with the called hole.', 'Bend: cut back inside.', 'Bounce: go outside only when the edge is turned.', 'Press first, decide second.'],
  { offense: 'pistolRight', defense: '43under', showGaps: true });
_l('l_pcRBPlan', 'pcRBPlan', 4, 'Call → Look → Plan',
  'Before every snap: (1) hear the call and know your number — “26 Stretch” means you aim at the 6 hole; (2) find the Mike and count the front — where are the extra defenders; (3) pick the plan: bang, bend or bounce; (4) check for a shift or a changed look. If the defense lines up to take your hole away, the quarterback may check the play. If he doesn’t, you adjust with your eyes.',
  ['Hear the call; know your hole.', 'Find the Mike and count the front.', 'Have a plan: bang, bend, bounce.', 'Watch for a shift or a check.'],
  { offense: 'pistolRight', defense: '43under', showGaps: true, highlight: 'MIKE' });

_l('l_pcLBGapFit', 'pcLBGapFit', 3, 'Their Call → Your Gap',
  'In a game the offense’s call is not shouted at you, but on film and on your scout card it is. The hole number tells you the gap under attack: the 4 hole is the right B gap, the 5 hole is the left C gap. The linebacker closest to that gap is the PLAY-SIDE linebacker and fills it. The linebacker on the other side is the BACKSIDE linebacker and scrapes over the top for a cutback. Mike is the middle; Will is the weak-side LB; Sam is the strong-side LB.',
  ['Hole number → gap under attack.', 'Play-side LB fits and fills.', 'Backside LB scrapes over the top.', 'Strong side is where the tight end / extra receivers are.'],
  { offense: 'pistolRight', defense: '43under', showGaps: true, highlight: 'MIKE' });
_l('l_pcLBFlowCalls', 'pcLBFlowCalls', 3, 'Call → Flow Read',
  'Every run call fits one of the four flow reads. Tight flow: Dive and Iso — downhill, attack and fill. Full flow: Inside Zone and Power — stay square, shuffle, and press the next open window. Fast flow: Stretch, Toss and Sweep — open up and run with the back. Split flow: Counter and misdirection — watch the pullers, don’t take the fake. Learning the call names helps you recognize the flow earlier.',
  ['Dive / Iso = tight flow.', 'Zone / Power = full flow.', 'Stretch / Toss / Sweep = fast flow.', 'Counter = split flow.'],
  { offense: 'pistolRight', defense: '43under', showGaps: false, highlight: 'MIKE' });
_l('l_pcLBStretch', 'pcLBStretch', 3, 'Vs 26 Stretch: Over The Top',
  'Stretch is fast flow: the line stretches wide and the back presses the edge. Play-side linebacker: run downhill to the ball, keep your outside arm free, and don’t get hooked by a reach block. Backside linebacker: don’t chase from behind — scrape OVER the top of the line to be there if the back cuts back. Everyone keeps the cutback lane covered.',
  ['Play side: downhill, keep your outside arm free.', 'Backside: scrape over the top, not behind.', 'Protect the cutback lane.', 'Never get hooked by the reach block.'],
  { offense: 'pistolRight', defense: '43under', showGaps: true });
_l('l_pcLBZone', 'pcLBZone', 3, 'Vs 24 Zone: Stay Square, Shuffle',
  'Inside Zone is full flow: the guard steps away from you and the back runs downhill. Stay square to the line, shuffle with the flow, and press the next open window. Do not overrun your gap, because the back can cut back behind you. The backside linebacker scrapes and fills the cutback. Play the double team with your pads low and your eyes on the back’s hips.',
  ['Stay square and shuffle.', 'Don’t overrun your gap.', 'Press the next open window.', 'Backside LB fills the cutback.'],
  { offense: 'singlebackAce', defense: '43under', showGaps: true });
_l('l_pcLBPower', 'pcLBPower', 3, 'Vs 26 Power: Fit Inside The Kick-Out',
  'When a guard pulls toward you, think Power. The play-side linebacker fits INSIDE the kick-out block and fills the hole — he never runs around the kick-out. The outside defender (force player) keeps the edge so the ball can’t get wide. The backside linebacker follows the pull and scrapes over the top. Full flow: stay square, shuffle, fill the next window.',
  ['Key the pulling guard.', 'Fit inside the kick-out; don’t run around it.', 'Force player keeps the edge.', 'Backside LB scrapes over the top.'],
  { offense: 'iFormation', defense: '43over', showGaps: true });
_l('l_pcLBCounter', 'pcLBCounter', 4, 'Vs Counter: Don’t Take The Fake',
  'Counter starts with flow away and then the pullers go the other way. Your first step can lie to you. Read the guard and the tackle: if they pull away from the flow, it’s counter. Stay home for a count, then fit behind the pullers, and keep your gap discipline. Backside players must not overrun, because the back often reverses his path to the hole.',
  ['The first flow can lie.', 'Read the pulling guard.', 'Stay home for a count.', 'Fit behind the pullers.'],
  { offense: 'singlebackAce', defense: '43under', showGaps: false });
_l('l_pcLBToss', 'pcLBToss', 3, 'Vs Toss & Sweep: Outside Leverage',
  'Toss and Sweep are fast-flow runs: the back is pitched the ball and runs wide behind pulling linemen. The force player sets the edge and turns the ball back inside. Linebackers run with the pitch, keep outside leverage on blockers, and take an angle so the back can’t cut back behind them. Don’t overrun — if you run past the ball, you give up the cutback.',
  ['Open up and run with the pitch.', 'Keep outside leverage on blockers.', 'Take an angle; don’t overrun.', 'Force player sets the edge.'],
  { offense: 'proSet', defense: '43over', showGaps: false });
_l('l_pcLBDraw', 'pcLBDraw', 3, 'Vs Draw & Screen: Read The Guards',
  'A draw looks like a pass for a second, so the guards’ first move is the key. If the guards pass-set and then the back gets the handoff, it’s a draw. If you dropped too deep, you can’t fill the gap. Stay shallow with your eyes on the QB and the back. On a screen, the line lets the rushers go, then slips out to block: don’t get tied up with the rush, find the back.',
  ['Guards pass-set then the back gets the ball = draw.', 'Eyes on the QB and the back.', 'Linemen releasing out = screen.', 'Fill the gap fast if it’s a draw.'],
  { offense: 'shotgunDoubles', defense: '42nickel', showGaps: true });
_l('l_pcLBPass', 'pcLBPass', 3, 'Vs Pass Tags: Slant And Go',
  'On a pass call like “X-Slant, Z-Go,” the slant breaks inside within about three steps. Linebackers drop to their landmark with eyes on the QB so the slant crosses their window. The Go is a straight vertical route: don’t chase it — the corner or safety owns depth. Watch the back too: if he releases to the flat, a zone linebacker may squeeze that route.',
  ['Slant = quick inside cut; the hook window.', 'Go = deep; LBs don’t chase it.', 'Eyes on the QB while you drop.', 'Check the back in the flat.'],
  { offense: _TRIPS, defense: '43under', showGaps: false, highlight: 'MIKE' });
_l('l_pcLBTerms', 'pcLBTerms', 3, 'Force, Spill, Fill And Scrape',
  'A few words describe nearly every run assignment. FIT is taking your gap and FILL is taking a gap a teammate left or a blocker opened. FORCE is when the outside player sets the edge and turns the ball back inside. SPILL is pushing the ball wide, away from the pile, to a teammate outside. SCRAPE is when a backside linebacker runs over the top of the line to chase. CUTBACK is the lane the back uses when he changes direction against the flow.',
  ['Fit / fill = gap discipline.', 'Force = set the edge, turn it inside.', 'Spill = push it wide to help outside.', 'Scrape = backside LB runs over the top.'],
  { offense: 'pistolRight', defense: '43under', showGaps: true });
_l('l_pcLBScout', 'pcLBScout', 4, 'Scout Card: Call + Your Alignment',
  'A scout card says what an offense likes to run from a formation, for example “Trips Right: 26 Stretch 40% of the time.” Match three things: (1) the formation and strength, (2) the likely call and its gap, (3) your alignment and job. Are you play-side or backside? Which flow read is it? What do you do first? The call tells you the plan before the snap, and your keys confirm it after.',
  ['Formation and strength first.', 'Call → gap and flow.', 'Play-side or backside?', 'Confirm with your keys.'],
  { offense: 'pistolRight', defense: '43under', showGaps: true, highlight: 'MIKE' });

/* =========================================================
   SCENARIOS
   Every question is short on purpose: prompts ≲ 90 characters, options ≲ 50.
   ========================================================= */
if (typeof FM_SKILL_LABELS !== 'undefined') {
  FM_SKILL_LABELS.call = 'Reading the play call';
  FM_SKILL_LABELS.assign = 'Knowing your assignment on the call';
}
function _pq(id, concept, diff, stage, fs, prompt, correct, wrongs, expl, extra, play) {
  const ids = ['a', 'b', 'c', 'd'];
  const opts = [[ids[0], correct]].concat(wrongs.map((w, i) => [ids[i + 1], w]));
  _s(id, concept, diff, stage, fs, _mc(prompt, opts, 'a', expl), Object.assign({}, extra || {}), play || {});
}
const _RBONLY = { forPositions: ['RB'] }, _LBONLY = { forPositions: ['LB'] };
function _x(skill, more) { return Object.assign({ skill: skill }, more || {}); }

const PC_HOLE_GAP = { 0: 'Over the center', 1: 'Left A gap', 2: 'Right A gap', 3: 'Left B gap', 4: 'Right B gap', 5: 'Left C gap', 6: 'Right C gap', 7: 'Outside the left TE', 8: 'Outside the right TE' };
const PC_SCH = {
  stretch: { name: 'Stretch', block: 'Wide, flat zone steps toward the edge', flow: 'Fast flow', rb: 'Wide, flat path; press the edge, then cut', lbPlay: 'Run downhill, keep your outside arm free', lbBack: 'Scrape over the top for the cutback', rbC: 'pcRBStretch', lbC: 'pcLBStretch' },
  zone: { name: 'Zone', block: 'Double teams and area blocks', flow: 'Full flow', rb: 'Aim at the guard’s hip, press, cut off blocks', lbPlay: 'Stay square, shuffle, fill the next window', lbBack: 'Scrape over the top and fill the cutback', rbC: 'pcRBZone', lbC: 'pcLBZone' },
  power: { name: 'Power', block: 'A guard pulls and kicks out the end man', flow: 'Full flow', rb: 'Follow the puller; aim inside the kick-out', lbPlay: 'Fit inside the kick-out; don’t go around', lbBack: 'Follow the pull and scrape over the top', rbC: 'pcRBPower', lbC: 'pcLBPower' },
  counter: { name: 'Counter', block: 'Flow one way, pullers go the other', flow: 'Split flow', rb: 'Counter step away, then follow the pullers', lbPlay: 'Stay home a count, then fit behind pullers', lbBack: 'Read the pull; don’t overrun the play', rbC: 'pcRBCounter', lbC: 'pcLBCounter' },
  dive: { name: 'Dive', block: 'Blockers drive straight ahead, quick handoff', flow: 'Tight flow', rb: 'Take the quick handoff; hit the gap', lbPlay: 'Attack downhill and fill the gap', lbBack: 'Stay home and fill the backside gap', rbC: 'pcRBZone', lbC: 'pcLBZone' },
  iso: { name: 'Iso', block: 'The fullback leads through the hole', flow: 'Tight flow', rb: 'Follow the fullback; cut off his block', lbPlay: 'Fill the hole; take on the fullback', lbBack: 'Fill the backside gap; watch the cutback', rbC: 'pcRBPower', lbC: 'pcLBZone' },
  toss: { name: 'Toss', block: 'Pullers lead wide on a pitch', flow: 'Fast flow', rb: 'Catch it, turn upfield, follow the pullers', lbPlay: 'Run with the pitch; keep outside leverage', lbBack: 'Pursue at an angle; guard the cutback', rbC: 'pcRBToss', lbC: 'pcLBToss' },
  draw: { name: 'Draw', block: 'Pass set first, then let rushers go by', flow: null, rb: 'Show pass for a beat, then take the handoff', lbPlay: 'Read the guards; stay shallow, then fill', lbBack: 'Read the guards; stay shallow, then fill', rbC: 'pcRBDraw', lbC: 'pcLBDraw' }
};
const PC_CALLS = [
  { c: '26 Stretch', b: 2, h: 6, d: 'R', s: 'stretch', off: 'pistolRight', def: '43under' },
  { c: '25 Stretch', b: 2, h: 5, d: 'L', s: 'stretch', off: 'singlebackAce', def: '43over' },
  { c: '24 Zone', b: 2, h: 4, d: 'R', s: 'zone', off: 'pistolRight', def: '42nickel' },
  { c: '23 Zone', b: 2, h: 3, d: 'L', s: 'zone', off: 'tripsLeft', def: '43under' },
  { c: '22 Zone', b: 2, h: 2, d: 'R', s: 'zone', off: 'singlebackAce', def: '43under' },
  { c: '26 Power', b: 2, h: 6, d: 'R', s: 'power', off: 'iFormation', def: '43over' },
  { c: '25 Power', b: 2, h: 5, d: 'L', s: 'power', off: 'proSet', def: '43under' },
  { c: '24 Power', b: 2, h: 4, d: 'R', s: 'power', off: 'singlebackAce', def: '43over' },
  { c: '26 Counter', b: 2, h: 6, d: 'R', s: 'counter', off: 'singlebackAce', def: '43under' },
  { c: '25 Counter', b: 2, h: 5, d: 'L', s: 'counter', off: 'pistolRight', def: '43over' },
  { c: '32 Dive', b: 3, h: 2, d: 'R', s: 'dive', off: 'iFormation', def: '43over' },
  { c: '31 Dive', b: 3, h: 1, d: 'L', s: 'dive', off: 'iFormation', def: '43under' },
  { c: '24 Iso', b: 2, h: 4, d: 'R', s: 'iso', off: 'iFormation', def: '43over' },
  { c: '23 Iso', b: 2, h: 3, d: 'L', s: 'iso', off: 'proSet', def: '43under' },
  { c: 'Toss Right', b: 2, h: null, d: 'R', s: 'toss', off: 'proSet', def: '43over' },
  { c: 'Toss Left', b: 2, h: null, d: 'L', s: 'toss', off: 'tripsLeft', def: '43under' },
  { c: 'Draw', b: 2, h: null, d: null, s: 'draw', off: 'shotgunDoubles', def: '42nickel' }
];
function _pcId(call) { return call.c.toLowerCase().replace(/[^a-z0-9]+/g, ''); }
// Schemes that overlap in the real world are never used as each other’s wrong answers.
const PC_CLASH = { power: ['counter', 'iso'], counter: ['power', 'iso'], iso: ['power', 'dive', 'counter'], dive: ['iso', 'zone'], stretch: ['zone', 'toss'], zone: ['stretch', 'dive'], toss: ['stretch'], draw: [] };
function _pcOthers(key, exceptScheme, n, seed) {
  const clash = PC_CLASH[exceptScheme] || [];
  const names = Object.keys(PC_SCH).filter(k => k !== exceptScheme && clash.indexOf(k) === -1 && PC_SCH[k][key] && (key !== 'flow' || PC_SCH[k].flow));
  const vals = []; names.forEach(k => { const v = PC_SCH[k][key]; if (vals.indexOf(v) === -1) vals.push(v); });
  const mine = PC_SCH[exceptScheme][key];
  const pool = vals.filter(v => v !== mine);
  const out = []; for (let i = 0; i < n && pool.length; i++) out.push(pool.splice((seed * 7 + i * 3) % pool.length, 1)[0]);
  return out;
}
function _pcStrength(offId) { const f = FORMATIONS[offId]; return (f && f.meta && f.meta.strong) || 'right'; }

/* ---------- Hand-written questions ---------- */
// [id, concept, diff, stage, off, def, prompt, correct, wrongs, explanation, skill, who]
const _PC_HAND = [
  // --- Reading a call ---
  ['anatomy1', 'pcCallAnatomy', 1, 'recognize', _TRIPS, '42nickel', 'In “Trips Right, 26 Stretch”, what is “Trips Right”?', 'The formation and its strength', ['The hole number', 'The run scheme', 'The snap count'], 'Formation and strength come first: three receivers to the right.', 'call'],
  ['anatomy2', 'pcCallAnatomy', 1, 'recognize', 'pistolRight', '43under', 'In “26 Stretch”, what does “Stretch” tell you?', 'How the line blocks the run', ['Who carries', 'Which side', 'The receivers’ routes'], 'The scheme word says how the play is blocked.', 'call'],
  ['anatomy3', 'pcCallAnatomy', 1, 'recognize', 'proSet', '43over', 'In “X-Slant, Z-Go”, what are X and Z?', 'Receivers with assigned routes', ['Hole numbers', 'Linebackers', 'Run schemes'], 'X and Z name receivers; Slant and Go are their routes.', 'call'],
  ['anatomy4', 'pcCallAnatomy', 1, 'recognize', _TRIPS, '42nickel', 'Which part of “Trips Right, 26 Stretch, X-Slant” is the run?', '26 Stretch', ['Trips Right', 'X-Slant', 'The snap count'], 'Back number + hole + scheme is the run. Trips Right is the formation; X-Slant is a route.', 'call'],
  ['anatomy5', 'pcCallAnatomy', 2, 'apply', _TRIPS, '42nickel', 'Can the defense hear the offense’s call?', 'No — it reads alignment and blocking', ['Yes, every word', 'Only the numbers', 'Only the formation'], 'Defenders read clues. On film, the call tells you what the clues mean.', 'call'],
  ['anatomy6', 'pcCallAnatomy', 3, 'apply', _TRIPS, '42nickel', 'Why list “X-Slant, Z-Go” on a run call?', 'Receivers run them to hold defenders', ['The back runs them', 'They replace the run', 'They are penalties'], 'Routes on a run call keep defenders busy (run-pass option or play-action).', 'call'],
  ['anatomy7', 'pcCallAnatomy', 1, 'recognize', 'pistolRight', '43under', 'What usually comes FIRST in a play call?', 'Formation and strength', ['Hole number', 'Receiver routes', 'Snap count'], 'The formation tells everyone where to line up.', 'call'],
  ['anatomy8', 'pcCallAnatomy', 2, 'recognize', 'shotgunDoubles', '42nickel', 'In “Doubles, 24 Zone”, which word names the scheme?', 'Zone', ['Doubles', '24', 'Shotgun'], 'Doubles is the formation, 24 is who and where, Zone is the scheme.', 'call'],
  // --- Back numbers ---
  ['back1', 'pcBackNumbers', 1, 'recognize', 'iFormation', '43over', 'The first digit of a run call tells you…', 'Who carries the ball', ['Which side', 'The scheme', 'The route'], 'In 26 or 32, the first digit names the ball carrier.', 'call'],
  ['back2', 'pcBackNumbers', 1, 'recognize', 'iFormation', '43over', 'Who is the “2 back”?', 'The tailback', ['The fullback', 'The quarterback', 'The tight end'], 'The 2 back is the main runner — the tailback.', 'call'],
  ['back3', 'pcBackNumbers', 1, 'recognize', 'iFormation', '43over', 'Who is the “3 back”?', 'The fullback', ['The tailback', 'The quarterback', 'The slot'], 'The 3 back is the fullback.', 'call'],
  ['back4', 'pcBackNumbers', 1, 'recognize', 'iFormation', '43over', 'Who is the “1 back”?', 'The quarterback', ['The tailback', 'The fullback', 'The center'], 'In pro numbering the QB is number 1.', 'call'],
  // --- Holes ---
  ['hole1', 'pcHoles', 1, 'recognize', 'pistolRight', '43under', 'Which way do EVEN hole numbers go?', 'Right', ['Left', 'Up the middle', 'Backward'], 'Even = right, odd = left (from the QB’s view).', 'call'],
  ['hole2', 'pcHoles', 1, 'recognize', 'pistolRight', '43under', 'Which way do ODD hole numbers go?', 'Left', ['Right', 'Up the middle', 'Backward'], 'Even = right, odd = left.', 'call'],
  ['hole3', 'pcHoles', 1, 'recognize', 'pistolRight', '43under', 'Which hole is farther from the center: 3 or 5?', '5', ['3', 'They are equal', 'Neither'], 'Bigger numbers are farther from the center.', 'call'],
  ['hole4', 'pcHoles', 1, 'recognize', 'pistolRight', '43under', 'The “0 hole” is…', 'Straight over the center', ['Outside the TE', 'Off tackle', 'A pitch'], 'Zero is right over the ball.', 'call'],
  ['hole5', 'pcHoles', 2, 'recognize', 'proSet', '43over', 'How are Toss and Sweep usually called?', 'By name plus a side', ['By a hole number', 'By the center', 'By the kicker'], 'Wide runs use a name (“Toss Right”) instead of a hole.', 'call'],
  ['hole6', 'pcHoles', 2, 'apply', 'pistolRight', '43under', 'Which are the “off tackle” holes?', '5 and 6', ['1 and 2', '3 and 4', '7 and 8'], 'The C gaps (between tackle and tight end) are the 5 and 6 holes.', 'call'],
  // --- Gap map extras ---
  ['gapmap1', 'pcGapMap', 2, 'recognize', 'pistolRight', '43under', 'Which holes are the A gaps?', '1 and 2', ['3 and 4', '5 and 6', '7 and 8'], 'A gaps are on either side of the center: 1 left, 2 right.', 'call'],
  ['gapmap2', 'pcGapMap', 2, 'recognize', 'pistolRight', '43under', 'Which holes are the B gaps?', '3 and 4', ['1 and 2', '5 and 6', '7 and 8'], 'B gaps are between guard and tackle: 3 left, 4 right.', 'call'],
  ['gapmap3', 'pcGapMap', 2, 'recognize', 'pistolRight', '43under', 'Which gap is “off tackle”?', 'C gap', ['A gap', 'B gap', 'D gap'], 'Off tackle is the C gap: the 5 and 6 holes.', 'call'],
  // --- Scheme words from descriptions ---
  ['sw1', 'pcSchemeWords', 2, 'apply', 'iFormation', '43over', 'A guard pulls and kicks out the end man. Which scheme?', 'Power', ['Stretch', 'Draw', 'Dive'], 'A pulling guard plus a kick-out block is Power.', 'call'],
  ['sw2', 'pcSchemeWords', 2, 'apply', 'shotgunDoubles', '42nickel', 'The line pass-sets, then the back gets the ball. Which scheme?', 'Draw', ['Toss', 'Iso', 'Power'], 'A draw looks like a pass first.', 'call'],
  ['sw3', 'pcSchemeWords', 2, 'apply', 'iFormation', '43over', 'The fullback leads through the hole. Which scheme?', 'Iso', ['Toss', 'Counter', 'Draw'], 'Iso (lead) uses the fullback as the lead blocker.', 'call'],
  ['sw4', 'pcSchemeWords', 2, 'apply', 'pistolRight', '43under', 'Wide zone steps; the back presses the edge. Which scheme?', 'Stretch', ['Power', 'Dive', 'Counter'], 'Stretch = outside zone.', 'call'],
  ['sw5', 'pcSchemeWords', 3, 'apply', 'singlebackAce', '43under', 'Flow one way, then pullers go the other. Which scheme?', 'Counter', ['Stretch', 'Iso', 'Dive'], 'Counter: the fake goes one way, the pullers the other.', 'call'],
  ['sw6', 'pcSchemeWords', 2, 'apply', 'proSet', '43over', 'The ball is pitched and run wide. Which scheme?', 'Toss', ['Dive', 'Zone', 'Draw'], 'Toss and Sweep are wide runs.', 'call'],
  ['sw7', 'pcSchemeWords', 2, 'apply', 'iFormation', '43over', 'A quick handoff straight up the middle. Which scheme?', 'Dive', ['Toss', 'Stretch', 'Counter'], 'A Dive is a fast, straight-ahead handoff.', 'call'],
  // --- Tags ---
  ['tag1', 'pcTags', 2, 'recognize', 'proSet', '43over', 'Which receiver is the “X”?', 'The split end, usually the lone wide receiver', ['The tight end', 'The fullback', 'The center'], 'X is the split end — wide, away from the tight end.', 'call'],
  ['tag2', 'pcTags', 2, 'recognize', 'proSet', '43over', '“Z-Go” means Z…', 'Runs straight upfield', ['Cuts inside', 'Stops and turns', 'Blocks'], 'A Go route is vertical.', 'call'],
  ['tag3', 'pcTags', 2, 'recognize', 'proSet', '43over', '“X-Slant” means X…', 'Cuts quickly inside', ['Runs deep', 'Blocks the corner', 'Stays home'], 'A Slant is a quick cut inside.', 'call'],
  ['tag4', 'pcTags', 2, 'recognize', 'proSet', '43over', 'Which route is run, stop, turn back to the QB?', 'Hitch', ['Slant', 'Go', 'Post'], 'A Hitch stops and turns back.', 'call'],
  ['tag5', 'pcTags', 2, 'recognize', 'proSet', '43over', '“Y” is usually the…', 'Tight end', ['Split end', 'Tailback', 'Guard'], 'X = split end, Z = flanker, Y = tight end.', 'call']
];
_PC_HAND.forEach(a => _pq('s_pc_' + a[0], a[1], a[2], a[3], _f(a[4], a[5]), a[6], a[7], a[8], a[9], _x(a[10])));
_s('s_pc_tagTapX', 'pcTags', 2, 'recognize', _f('proSet', '43over', { note: 'Tap the X — the split end.' }),
  _tap('tapPlayer', 'Tap the split end (X).', [['X', 'X'], ['TE', 'Tight end'], ['Z', 'Z']], 'X', 'X is the split end — the wide receiver away from the tight end.'), _x('call'));
_s('s_pc_tagTapY', 'pcTags', 2, 'recognize', _f('proSet', '43over', { note: 'Tap the tight end (Y).' }),
  _tap('tapPlayer', 'Tap the tight end (Y).', [['X', 'X'], ['TE', 'Tight end'], ['Z', 'Z']], 'TE', 'Y is the tight end — the receiver attached to the line.'), _x('call'));

/* ---------- RB hand-written (assignment questions) ---------- */
const _PC_RB = [
  ['st1', 'pcRBStretch', 3, 'apply', 'pistolRight', '43under', 'On 26 Stretch, what do you do FIRST?', 'Take a wide, flat path to the edge', ['Hit the A gap', 'Cut back at once', 'Wait for a pitch'], 'Stretch means a wide, flat path first, then plant and cut.'],
  ['st2', 'pcRBStretch', 3, 'apply', 'pistolRight', '43under', 'Your aiming point on 26 Stretch?', 'Near the tackle / TE’s outside hip', ['The center’s hip', 'The A gap', 'The sideline'], 'Aim off tackle; the exact point varies by system.'],
  ['st3', 'pcRBStretch', 3, 'apply', 'pistolRight', '43under', 'After you press the edge on 26 Stretch?', 'Plant and cut up the first crease', ['Run out of bounds', 'Stop and wait', 'Go back to the QB'], 'One decisive cut, then north-south.'],
  ['st4', 'pcRBStretch', 4, 'apply', 'pistolRight', '43under', 'On 26 Stretch the backside is chasing hard. You…', 'Look for the cutback', ['Bounce outside', 'Stop running', 'Fall down'], 'Chasing backside defenders leave the cutback lane open.'],
  ['st5', 'pcRBStretch', 2, 'recognize', 'pistolRight', '43under', '26 Stretch aims at which gap?', 'Right C gap (off tackle)', ['Left C gap', 'Right A gap', 'Left B gap'], '6 = right, C gap. Stretch gets there with wide zone steps.'],
  ['st6', 'pcRBStretch', 3, 'apply', 'pistolRight', '43under', 'The edge defender is turned out on Stretch. You…', 'Can bounce it outside', ['Must cut back', 'Must stop', 'Must run into him'], 'Bounce only when the edge is blocked or turned.'],
  ['zo1', 'pcRBZone', 3, 'apply', 'singlebackAce', '43under', 'Your aiming point on 24 Zone?', 'The play-side guard’s hip', ['The sideline', 'The tight end', 'The QB'], 'You press the guard’s hip, then read the blocks.'],
  ['zo2', 'pcRBZone', 3, 'apply', 'singlebackAce', '43under', 'On 24 Zone the play side is squeezed. You…', 'Cut back', ['Bounce wide', 'Stop', 'Lower your head'], 'A squeezed play side means bend it back.'],
  ['zo3', 'pcRBZone', 3, 'apply', 'singlebackAce', '43under', 'Pick your exact lane before the snap on zone?', 'No — press, then read the blocks', ['Yes, always', 'Ask the QB', 'Ask the ref'], 'Zone lanes show live, not before the snap.'],
  ['zo4', 'pcRBZone', 2, 'recognize', 'singlebackAce', '43under', '24 Zone starts toward which gap?', 'Right B gap', ['Left B gap', 'Right A gap', 'Right C gap'], '4 = right, B gap.'],
  ['po1', 'pcRBPower', 3, 'apply', 'iFormation', '43over', 'On 26 Power, who do you follow?', 'The pulling lineman', ['The punter', 'The QB', 'The free safety'], 'Follow the puller’s hip and cut off his block.'],
  ['po2', 'pcRBPower', 3, 'apply', 'iFormation', '43over', 'On Power, where do you aim?', 'Just inside the kick-out block', ['Outside the kick-out', 'At the QB', 'At the sideline'], 'The kick-out turns the end man out; run just inside it.'],
  ['po3', 'pcRBPower', 3, 'apply', 'iFormation', '43over', 'Why not run past your puller?', 'He is making the block you cut off', ['He is slow', 'It’s a penalty', 'You’d be offside'], 'Stay on his hip; the block creates the lane.'],
  ['po4', 'pcRBPower', 2, 'recognize', 'iFormation', '43over', 'What is a “kick-out” block?', 'It turns the end man outward', ['A field goal', 'A cut block on the QB', 'A pitch'], 'The kick-out block turns the defender out so the hole opens inside.'],
  ['co1', 'pcRBCounter', 4, 'apply', 'singlebackAce', '43under', 'On Counter, your first step goes…', 'Away from the hole (counter step)', ['Toward the hole', 'Straight back', 'Up the middle'], 'The counter step sells the fake.'],
  ['co2', 'pcRBCounter', 4, 'apply', 'singlebackAce', '43under', 'Why take the counter step?', 'To sell the fake and give pullers time', ['To get tired', 'To block the QB', 'To catch a pass'], 'The pullers need a beat to get across.'],
  ['co3', 'pcRBCounter', 4, 'apply', 'singlebackAce', '43under', 'After the counter step you…', 'Follow the pullers to the hole', ['Run the other way', 'Stop', 'Hand it off'], 'Then cut off the pullers’ blocks.'],
  ['co4', 'pcRBCounter', 3, 'recognize', 'singlebackAce', '43under', '25 Counter: your first step looks…', 'Right (away from the hole)', ['Left, toward the hole', 'Backward', 'Up'], 'The 5 hole is left, so the fake looks right.'],
  ['to1', 'pcRBToss', 3, 'apply', 'proSet', '43over', 'On Toss Right, you run…', 'Wide, behind pulling linemen', ['Up the A gap', 'Left', 'Backward'], 'A Toss is a pitch and a wide run behind pullers.'],
  ['to2', 'pcRBToss', 3, 'apply', 'proSet', '43over', 'First job on a Toss?', 'Catch it, turn upfield', ['Look for the QB', 'Block the end', 'Fall down'], 'Eyes and hands on the ball, then upfield.'],
  ['to3', 'pcRBToss', 2, 'recognize', 'proSet', '43over', 'Toss Right goes which way?', 'Right', ['Left', 'Up the middle', 'Backward'], 'The side is in the name.'],
  ['to4', 'pcRBToss', 3, 'apply', 'proSet', '43over', 'On a Toss, don’t outrun your…', 'Blockers', ['Water', 'Shadow', 'QB'], 'Stay behind your pullers.'],
  ['dr1', 'pcRBDraw', 3, 'apply', 'shotgunDoubles', '42nickel', 'What makes a Draw work?', 'It looks like a pass first', ['It’s faster', 'It’s a pitch', 'It’s a trick play'], 'Defenders rush or drop before you get the ball.'],
  ['dr2', 'pcRBDraw', 3, 'apply', 'shotgunDoubles', '42nickel', 'Your first move on a Draw?', 'Show pass protection, then take the ball', ['Run immediately', 'Run a route', 'Block the QB'], 'Sell the pass for a beat.'],
  ['dr3', 'pcRBDraw', 3, 'apply', 'shotgunDoubles', '42nickel', 'Take a Draw handoff…', 'Low and secure', ['One-handed', 'From behind', 'High and loose'], 'Secure the ball, then attack the gap.'],
  ['pa1', 'pcRBPass', 3, 'apply', _TRIPS, '42nickel', 'Pass call: your first job?', 'Protect — scan inside out, Mike first', ['Run a route at once', 'Block the corner', 'Wait for a pitch'], 'Scan from the Mike outward.'],
  ['pa2', 'pcRBPass', 3, 'apply', _TRIPS, '42nickel', 'No rusher shows on your side. You…', 'Release to the flat', ['Block air', 'Stay forever', 'Run a post'], 'You are the check-down.'],
  ['pa3', 'pcRBPass', 3, 'apply', _TRIPS, '42nickel', 'Z-Go pulls defenders deep. What opens for you?', 'The flat / check-down', ['Nothing', 'A post', 'The sideline'], 'Deep routes pull coverage away from the flat.'],
  ['pa4', 'pcRBPass', 3, 'apply', _TRIPS, '42nickel', 'Who do you scan FIRST for rushers?', 'The Mike', ['The kicker', 'The corner', 'The safety'], 'Pass protection starts from the Mike.'],
  ['bb1', 'pcRBBBB', 3, 'recognize', 'pistolRight', '43under', '“Bang” means…', 'Stay with the called hole', ['Cut back', 'Go outside', 'Stop'], 'Bang = attack the called hole.'],
  ['bb2', 'pcRBBBB', 3, 'recognize', 'pistolRight', '43under', '“Bend” means…', 'Cut back inside', ['Go outside', 'Stay with the hole', 'Stop'], 'Bend = cut back against the flow.'],
  ['bb3', 'pcRBBBB', 3, 'recognize', 'pistolRight', '43under', '“Bounce” means…', 'Go outside', ['Cut back', 'Stay with the hole', 'Fumble'], 'Bounce = take it outside.'],
  ['bb4', 'pcRBBBB', 4, 'apply', 'pistolRight', '43under', 'The hole is open. Your choice?', 'Bang', ['Bend', 'Bounce', 'Stop'], 'Open hole: attack it.'],
  ['bb5', 'pcRBBBB', 4, 'apply', 'pistolRight', '43under', 'The hole is closed; the backside is open. Choice?', 'Bend', ['Bang', 'Bounce', 'Wait'], 'Cut back to the vacated area.'],
  ['bb6', 'pcRBBBB', 4, 'apply', 'pistolRight', '43under', 'The edge is blocked and turned. Choice?', 'Bounce', ['Bang', 'Bend', 'Stop'], 'Go outside when the edge is turned.'],
  ['pl1', 'pcRBPlan', 3, 'apply', 'pistolRight', '43under', 'Step one before the snap?', 'Hear the call; know your hole', ['Look at the stands', 'Find the sideline', 'Check the clock only'], 'Know your number first.'],
  ['pl2', 'pcRBPlan', 3, 'apply', 'pistolRight', '43under', 'Step two before the snap?', 'Find the Mike; count the front', ['Count the fans', 'Find the ref', 'Tie your shoes'], 'The front tells you where help is.'],
  ['pl3', 'pcRBPlan', 4, 'apply', 'pistolRight', '43under', 'The defense stacks your 6 hole. Who may change the play?', 'The QB, with a check', ['The ref', 'The kicker', 'The scoreboard'], 'The QB can check to a better play.']
];
_PC_RB.forEach(a => _pq('s_pc_rb_' + a[0], a[1], a[2], a[3], _f(a[4], a[5]), a[6], a[7], a[8], a[9], _x(a[1] === 'pcRBBBB' || a[1] === 'pcRBPlan' || a[1] === 'pcRBPass' ? 'assign' : 'assign', _RBONLY),
  a[0] === 'st1' ? _p('The line takes wide zone steps and the back presses the edge, then plants and cuts upfield through the crease.',
    [['RB', [[50, 66], [60, 60], [70, 55], [75, 48], [77, 38]], 'run'], ['LT', [[33, 51]], 'block'], ['LG', [[43, 51]], 'block'], ['C', [[53, 51]], 'block'], ['RG', [[63, 51]], 'block'], ['RT', [[73, 51]], 'block'], ['TE', [[80, 50]], 'block'], ['SDE', [[76, 47]], 'rush'], ['MIKE', [[62, 40]], 'cover'], ['WILL', [[46, 40]], 'cover']],
    [[50, 58], [52, 62], [58, 64], [68, 58], [74, 52], [76, 44], [77, 34]]) : null));
_s('s_pc_rb_tapMike', 'pcRBPlan', 2, 'recognize', _f('pistolRight', '43under', { note: 'Call: 26 Stretch. Find the Mike.' }),
  _tap('tapDefender', 'Before the snap: tap the Mike.', [['MIKE', 'Mike'], ['WILL', 'Will'], ['SAM', 'Sam']], 'MIKE', 'The Mike is the middle linebacker. Find him first, every play.'), _x('assign', _RBONLY));

/* ---------- LB hand-written (assignment questions) ---------- */
const _PC_LB = [
  ['gf1', 'pcLBGapFit', 3, 'apply', 'pistolRight', '43under', 'Who fills the attacked gap?', 'The play-side linebacker', ['The backside linebacker', 'The punter', 'The QB'], 'The closest LB fits and fills the gap under attack.'],
  ['gf2', 'pcLBGapFit', 3, 'apply', 'pistolRight', '43under', 'Who scrapes over the top for a cutback?', 'The backside linebacker', ['The play-side linebacker', 'The center', 'The tight end'], 'The backside LB runs over the top.'],
  ['gf3', 'pcLBGapFit', 2, 'recognize', 'pistolRight', '43under', 'The 4 hole is attacked. Which gap?', 'Right B gap', ['Left B gap', 'Right A gap', 'Right C gap'], '4 = right, B gap.'],
  ['gf4', 'pcLBGapFit', 3, 'recognize', 'pistolRight', '43under', 'Which LB is on the strong side?', 'The Sam', ['The Will', 'The Mike', 'The Nickel'], 'Sam = strong side, Will = weak side, Mike = middle.'],
  ['fc1', 'pcLBFlowCalls', 3, 'recognize', 'iFormation', '43over', 'Dive is which flow?', 'Tight flow', ['Full flow', 'Fast flow', 'Split flow'], 'Dive and Iso are tight flow.'],
  ['fc2', 'pcLBFlowCalls', 3, 'recognize', 'pistolRight', '43under', 'Inside Zone is which flow?', 'Full flow', ['Tight flow', 'Fast flow', 'Split flow'], 'Zone and Power are full flow.'],
  ['fc3', 'pcLBFlowCalls', 3, 'recognize', 'pistolRight', '43under', 'Stretch is which flow?', 'Fast flow', ['Tight flow', 'Full flow', 'Split flow'], 'Stretch, Toss and Sweep are fast flow.'],
  ['fc4', 'pcLBFlowCalls', 3, 'recognize', 'singlebackAce', '43under', 'Counter is which flow?', 'Split flow', ['Tight flow', 'Full flow', 'Fast flow'], 'Counter and misdirection are split flow.'],
  ['fc5', 'pcLBFlowCalls', 3, 'recognize', 'iFormation', '43over', 'Iso is which flow?', 'Tight flow', ['Fast flow', 'Split flow', 'Full flow'], 'Iso is downhill, tight flow.'],
  ['fc6', 'pcLBFlowCalls', 3, 'recognize', 'iFormation', '43over', 'Power is which flow?', 'Full flow', ['Tight flow', 'Fast flow', 'Split flow'], 'Power is full flow.'],
  ['ls1', 'pcLBStretch', 3, 'apply', 'pistolRight', '43under', 'Vs Stretch, the backside LB should…', 'Scrape over the top', ['Chase from behind', 'Stand still', 'Cover the QB'], 'Over the top keeps you ahead of the cutback.'],
  ['ls2', 'pcLBStretch', 3, 'apply', 'pistolRight', '43under', 'Vs Stretch, the play-side LB keeps his…', 'Outside arm free', ['Eyes closed', 'Back turned', 'Feet together'], 'A free outside arm avoids the reach block.'],
  ['ls3', 'pcLBStretch', 3, 'apply', 'pistolRight', '43under', 'What is the play-side LB’s enemy on Stretch?', 'A reach block that hooks him', ['The sun', 'The refs', 'The punter'], 'Don’t get hooked.'],
  ['ls4', 'pcLBStretch', 3, 'apply', 'pistolRight', '43under', 'Why not chase Stretch from behind?', 'The back cuts back and you’re late', ['It’s slower', 'It’s illegal', 'It’s boring'], 'Play over the top.'],
  ['lz1', 'pcLBZone', 3, 'apply', 'singlebackAce', '43under', 'Vs Inside Zone, play…', 'Square and shuffle', ['Fast around the edge', 'On your heels', 'Backward'], 'Full flow: stay square, shuffle.'],
  ['lz2', 'pcLBZone', 3, 'apply', 'singlebackAce', '43under', 'On zone, don’t overrun your…', 'Gap', ['Name', 'Locker', 'Playbook'], 'The back can cut back behind you.'],
  ['lz3', 'pcLBZone', 3, 'apply', 'singlebackAce', '43under', 'Zone squeezes; the back cuts back. Who fills?', 'The backside LB', ['The safety only', 'The QB', 'Nobody'], 'The backside LB scrapes to the cutback.'],
  ['lp1', 'pcLBPower', 3, 'apply', 'iFormation', '43over', 'A guard pulls toward you. Likely play?', 'Power', ['Draw', 'Screen', 'Quarterback sneak'], 'A pulling guard is the Power key.'],
  ['lp2', 'pcLBPower', 3, 'apply', 'iFormation', '43over', 'Where does the play-side LB fit on Power?', 'Inside the kick-out block', ['Around the kick-out', 'Far away', 'On the sideline'], 'Fill inside; never go around.'],
  ['lp3', 'pcLBPower', 3, 'apply', 'iFormation', '43over', 'Who keeps the edge on Power?', 'The force player', ['The center', 'The QB', 'The punter'], 'The force player keeps the ball from bouncing.'],
  ['lp4', 'pcLBPower', 3, 'apply', 'iFormation', '43over', 'Running around the kick-out…', 'Opens the hole you needed to fill', ['Is perfect', 'Is a penalty', 'Wins the game'], 'You vacate the gap.'],
  ['lc1', 'pcLBCounter', 4, 'apply', 'singlebackAce', '43under', 'Flow goes right; the guard pulls left. Likely?', 'Counter', ['Draw', 'Dive', 'Screen'], 'Pullers going against the flow = Counter.'],
  ['lc2', 'pcLBCounter', 4, 'apply', 'singlebackAce', '43under', 'On Counter, stay home for…', 'A count', ['A quarter', 'A week', 'Never'], 'Don’t take the fake; fit behind the pullers.'],
  ['lc3', 'pcLBCounter', 4, 'apply', 'singlebackAce', '43under', 'Why not take the first step on Counter?', 'It’s a fake', ['It’s too hot', 'It’s illegal', 'It’s slow'], 'The first flow lies.'],
  ['lt1', 'pcLBToss', 3, 'apply', 'proSet', '43over', 'On a Toss, who sets the edge?', 'The force player', ['The center', 'The QB', 'The punter'], 'He turns the ball back inside.'],
  ['lt2', 'pcLBToss', 3, 'apply', 'proSet', '43over', 'Run with the pitch but keep…', 'Outside leverage', ['Your eyes closed', 'Your back turned', 'Your hands down'], 'Leverage keeps the ball inside.'],
  ['lt3', 'pcLBToss', 3, 'apply', 'proSet', '43over', 'Overrunning the ball gives up…', 'The cutback', ['A field goal', 'A penalty', 'Nothing'], 'Take an angle, not a straight line.'],
  ['ld1', 'pcLBDraw', 3, 'apply', 'shotgunDoubles', '42nickel', 'Guards pass-set, then the back gets it. Play?', 'Draw', ['Toss', 'Dive', 'Counter'], 'Pass look, then run.'],
  ['ld2', 'pcLBDraw', 3, 'apply', 'shotgunDoubles', '42nickel', 'Vs a possible Draw, keep your drop…', 'Shallow, eyes on QB and back', ['As deep as possible', 'Backward', 'Closed'], 'Stay in position to fill.'],
  ['ld3', 'pcLBDraw', 3, 'apply', 'shotgunDoubles', '42nickel', 'Linemen release out to block downfield. Play?', 'A screen', ['A Dive', 'A Counter', 'A Power'], 'A screen lets rushers go, then slips out to block.'],
  ['lq1', 'pcLBPass', 3, 'apply', _TRIPS, '43under', 'An X-Slant breaks…', 'Quickly inside', ['Deep', 'Backward', 'Toward the sideline'], 'Slants cut inside within a few steps.'],
  ['lq2', 'pcLBPass', 3, 'apply', _TRIPS, '43under', 'A Z-Go: should LBs chase it?', 'No — corner/safety own depth', ['Yes, always', 'Only the Will', 'Only the Mike'], 'Don’t leave your zone.'],
  ['lq3', 'pcLBPass', 3, 'apply', _TRIPS, '43under', 'While you drop, your eyes stay on…', 'The QB', ['The sideline', 'The ref', 'The scoreboard'], 'Let the QB’s eyes show you the throw.'],
  ['lq4', 'pcLBPass', 4, 'apply', _TRIPS, '43under', 'The back releases to the flat. A zone LB…', 'Squeezes the flat route', ['Ignores him', 'Runs deep', 'Blocks him'], 'Cover the check-down when you can.'],
  ['lw1', 'pcLBTerms', 3, 'recognize', 'pistolRight', '43under', '“Spill” means…', 'Push the ball wide to help outside', ['Go deep', 'Blitz', 'Fall down'], 'Spill the ball carrier wide to a waiting teammate.'],
  ['lw2', 'pcLBTerms', 3, 'recognize', 'pistolRight', '43under', '“Force” means…', 'Set the edge, turn the ball inside', ['Rush the QB', 'Cover deep', 'Hit the QB'], 'The force player keeps the ball inside him.'],
  ['lw3', 'pcLBTerms', 3, 'recognize', 'pistolRight', '43under', '“Scrape” means…', 'Backside LB runs over the top', ['A cut block', 'A penalty', 'A pitch'], 'Scrape to the cutback.'],
  ['lw4', 'pcLBTerms', 3, 'recognize', 'pistolRight', '43under', '“Fill” means…', 'Take a gap a teammate left or a blocker opened', ['Drink water', 'Rush the QB', 'Cover a receiver'], 'Fill the open gap.'],
  ['lw5', 'pcLBTerms', 3, 'recognize', 'pistolRight', '43under', '“Cutback” is the lane…', 'The back uses against the flow', ['The QB uses', 'The ref uses', 'The kicker uses'], 'Backside defenders protect it.'],
  ['sc1', 'pcLBScout', 4, 'apply', 'pistolRight', '43under', 'Scout card: Trips Right, 26 Stretch. You’re the Will. Job?', 'Scrape over the top (backside)', ['Fill the C gap', 'Cover deep', 'Blitz'], 'Strong side is right, the play goes right, so the Will is backside.'],
  ['sc2', 'pcLBScout', 4, 'apply', 'pistolRight', '43under', 'Scout card: 25 Power left, strength right. You’re the Sam. Job?', 'Backside: follow the pull, scrape over', ['Fit inside the kick-out', 'Cover deep', 'Blitz'], 'The Sam is on the strong right side, the play goes left, so he is backside.']
];
_PC_LB.forEach(a => _pq('s_pc_lb_' + a[0], a[1], a[2], a[3], _f(a[4], a[5]), a[6], a[7], a[8], a[9], _x('assign', _LBONLY)));

/* ---------- Template questions: every call × a different question type ----------
   Same idea, many faces — different numbers, sides, formations, fronts and roles. */
(function () {
  const dirWord = d => d === 'R' ? 'Right' : 'Left';
  PC_CALLS.forEach((call, ci) => {
    const key = _pcId(call), sch = PC_SCH[call.s], fs = _f(call.off, call.def, { note: 'Call: ' + call.c + '.' });
    const numbered = call.h != null;
    // 1) Which way?
    if (numbered) {
      _pq('s_pcT_dir_' + key, 'pcHoles', 1, 'recognize', fs, call.c + ': which way does it go?', dirWord(call.d), [call.d === 'R' ? 'Left' : 'Right', 'Up the middle'], 'Even holes go right and odd holes go left. The ' + call.h + ' hole is ' + dirWord(call.d).toLowerCase() + '.', _x('call'));
      // 2) Which gap?
      const gapOthers = Object.keys(PC_HOLE_GAP).filter(k => +k !== call.h && +k > 0 && +k < 7).map(k => PC_HOLE_GAP[k]);
      _pq('s_pcT_gap_' + key, 'pcGapMap', 2, 'recognize', fs, call.c + ': which gap is it aiming at?', PC_HOLE_GAP[call.h], [gapOthers[(ci + 1) % gapOthers.length], gapOthers[(ci + 3) % gapOthers.length], gapOthers[(ci + 5) % gapOthers.length]].filter((v, i, a) => a.indexOf(v) === i && v !== PC_HOLE_GAP[call.h]), 'The ' + call.h + ' hole is the ' + PC_HOLE_GAP[call.h].toLowerCase() + '.', _x('call'));
      // 3) Who carries?
      const who = call.b === 2 ? 'The tailback (2 back)' : 'The fullback (3 back)';
      _pq('s_pcT_who_' + key, 'pcBackNumbers', 1, 'recognize', fs, call.c + ': who carries the ball?', who, call.b === 2 ? ['The fullback (3 back)', 'The quarterback (1)'] : ['The tailback (2 back)', 'The quarterback (1)'], 'The first digit is ' + call.b + ', so the ' + (call.b === 2 ? 'tailback' : 'fullback') + ' carries.', _x('call'));
    }
    // 4) How does the line block it?
    _pq('s_pcT_blk_' + key, 'pcSchemeWords', 2, 'apply', fs, call.c + ': how is it blocked?', sch.block, _pcOthers('block', call.s, 3, ci), sch.name + ' is blocked this way: ' + sch.block.toLowerCase() + '.', _x('call'));
    // 5) RB job (tailback calls)
    if (call.b === 2) {
      _pq('s_pcT_rb_' + key, sch.rbC, call.s === 'counter' ? 4 : 3, 'apply', fs, call.c + ': what is your job as the 2 back?', sch.rb, _pcOthers('rb', call.s, 2, ci + 1).concat(['Run a route to the flat']), 'On ' + call.c + ': ' + sch.rb.toLowerCase() + '.', _x('assign', _RBONLY));
    }
    // 6) Flow read (LB)
    if (sch.flow) {
      _pq('s_pcT_flow_' + key, 'pcLBFlowCalls', 3, 'apply', fs, 'Scout card: ' + call.c + '. Which flow read?', sch.flow, ['Tight flow', 'Full flow', 'Fast flow', 'Split flow'].filter(x => x !== sch.flow).slice(0, 3), call.c + ' is ' + sch.flow.toLowerCase() + '.', _x('call', _LBONLY));
    }
    // 7-9) Roles for LB: play-side or backside, and the job that follows
    if (call.d) {
      const strong = _pcStrength(call.off);
      (call.def === '42nickel' ? ['WILL'] : ['SAM', 'WILL']).forEach((role, ri) => {
        const roleSide = (role === 'SAM') ? strong : (strong === 'right' ? 'left' : 'right');
        const playSide = (dirWord(call.d).toLowerCase() === roleSide);
        const nm = role === 'SAM' ? 'Sam' : 'Will';
        const sideTxt = 'Strength is ' + strong + '. ';
        _pq('s_pcT_side_' + key + '_' + role.toLowerCase(), 'pcLBGapFit', 3, 'apply', fs,
          sideTxt + call.c + '. You’re the ' + nm + '. Where are you?', playSide ? 'Play side' : 'Backside', [playSide ? 'Backside' : 'Play side', 'Over the center'],
          'The ' + nm + ' lines up on the ' + roleSide + ' side and the play goes ' + dirWord(call.d).toLowerCase() + ', so he is ' + (playSide ? 'on the play side' : 'backside') + '.', _x('assign', _LBONLY));
        const job = playSide ? sch.lbPlay : sch.lbBack;
        const wrongJobs = [playSide ? sch.lbBack : sch.lbPlay, 'Drop into a deep zone', 'Blitz the opposite gap'];
        _pq('s_pcT_job_' + key + '_' + role.toLowerCase(), sch.lbC, call.s === 'counter' ? 4 : 3, 'apply', fs,
          sideTxt + call.c + '. You’re the ' + nm + '. Job?', job, wrongJobs, 'As the ' + nm + ' you are ' + (playSide ? 'play side' : 'backside') + ' on ' + call.c + ': ' + job.toLowerCase() + '.', _x('assign', _LBONLY));
      });
      // 10) Tap the backside LB on the field
      const defAl = (DEFENSIVE_FRONTS[call.def] && FORMATIONS[call.off]) ? DEFENSIVE_FRONTS[call.def].align(FORMATIONS[call.off]) : [];
      const ids = defAl.map(x => x.id);
      if (ids.indexOf('SAM') !== -1 && ids.indexOf('WILL') !== -1 && ids.indexOf('MIKE') !== -1) {
        const sam = defAl.find(x => x.id === 'SAM'), will = defAl.find(x => x.id === 'WILL');
        const back = (call.d === 'R') ? (sam.x < will.x ? 'SAM' : 'WILL') : (sam.x > will.x ? 'SAM' : 'WILL');
        _s('s_pcT_tap_' + key, 'pcLBGapFit', 3, 'apply', _f(call.off, call.def, { note: 'The offense runs ' + call.c + '.' }),
          _tap('tapDefender', call.c + ' goes ' + dirWord(call.d).toLowerCase() + '. Tap the backside LB (not the Mike).', [['SAM', 'Sam'], ['WILL', 'Will'], ['MIKE', 'Mike']], back,
            'The backside linebacker is on the side away from the play and scrapes over the top.'), _x('assign', _LBONLY));
      }
    }
  });
  // Hole → gap and gap → hole (pure number practice, many faces)
  const holeOffs = ['pistolRight', 'singlebackAce', 'iFormation', 'proSet', 'tripsLeft', 'shotgunDoubles'];
  for (let n = 0; n <= 8; n++) {
    const fsn = _f(holeOffs[n % holeOffs.length], '43under', { showGaps: true });
    const others = Object.keys(PC_HOLE_GAP).filter(k => +k !== n).map(k => PC_HOLE_GAP[k]);
    _pq('s_pcT_holegap' + n, n <= 2 ? 'pcHoles' : 'pcGapMap', n <= 2 ? 1 : 2, 'recognize', fsn, 'Which gap is the ' + n + ' hole?', PC_HOLE_GAP[n], [others[(n + 1) % others.length], others[(n + 4) % others.length], others[(n + 6) % others.length]].filter((v, i, a) => a.indexOf(v) === i), 'The ' + n + ' hole is the ' + PC_HOLE_GAP[n].toLowerCase() + '.', _x('call'));
    if (n >= 1) {
      const nOthers = Object.keys(PC_HOLE_GAP).filter(k => +k !== n && +k > 0).map(k => k + ' hole');
      _pq('s_pcT_gaphole' + n, 'pcGapMap', 2, 'recognize', fsn, 'Which hole is the ' + PC_HOLE_GAP[n].toLowerCase() + '?', n + ' hole', [nOthers[(n + 1) % nOthers.length], nOthers[(n + 3) % nOthers.length], nOthers[(n + 5) % nOthers.length]].filter((v, i, a) => a.indexOf(v) === i), PC_HOLE_GAP[n] + ' = the ' + n + ' hole.', _x('call'));
    }
  }
})();

/* ---------- Where these lessons sit in each curriculum ---------- */
const _PC_SHARED = ['l_pcCallAnatomy', 'l_pcBackNumbers', 'l_pcHoles', 'l_pcGapMap', 'l_pcSchemeWords', 'l_pcTags'];
const _PC_RB_L = ['l_pcRBStretch', 'l_pcRBZone', 'l_pcRBPower', 'l_pcRBToss', 'l_pcRBPass', 'l_pcRBDraw', 'l_pcRBBBB', 'l_pcRBCounter', 'l_pcRBPlan'];
const _PC_LB_L = ['l_pcLBGapFit', 'l_pcLBFlowCalls', 'l_pcLBTerms', 'l_pcLBStretch', 'l_pcLBZone', 'l_pcLBPower', 'l_pcLBToss', 'l_pcLBPass', 'l_pcLBDraw', 'l_pcLBCounter', 'l_pcLBScout'];
function _pcInsert(track, list, afterId) {
  const cur = LESSON_ORDER_BY_TRACK[track].filter(id => list.indexOf(id) === -1);
  const at = Math.max(0, cur.indexOf(afterId) + 1);
  LESSON_ORDER_BY_TRACK[track] = cur.slice(0, at).concat(list, cur.slice(at));
}
_pcInsert('RB', _PC_SHARED.concat(_PC_RB_L), 'l_gaps');
_pcInsert('LB', _PC_SHARED.concat(_PC_LB_L), 'l_gaps');
LESSON_ORDER_BY_TRACK.ALL = LESSON_ORDER_BY_TRACK.ALL.concat(_PC_SHARED, _PC_RB_L, _PC_LB_L).filter((id, i, a) => a.indexOf(id) === i && LESSONS[id]);

/* ---------- Football IQ breakdown rows ---------- */
const PC_SUBSCORE_GROUPS = {
  playCallsRead: ['pcCallAnatomy', 'pcBackNumbers', 'pcHoles', 'pcGapMap', 'pcSchemeWords', 'pcTags'],
  playCallsRB: ['pcRBStretch', 'pcRBZone', 'pcRBPower', 'pcRBCounter', 'pcRBToss', 'pcRBDraw', 'pcRBPass', 'pcRBBBB', 'pcRBPlan'],
  playCallsLB: ['pcLBGapFit', 'pcLBFlowCalls', 'pcLBStretch', 'pcLBZone', 'pcLBPower', 'pcLBCounter', 'pcLBToss', 'pcLBDraw', 'pcLBPass', 'pcLBTerms', 'pcLBScout']
};
const PC_SUBSCORE_LABELS = { playCallsRead: 'Reading Play Calls', playCallsRB: 'RB: Play-Call Assignments', playCallsLB: 'LB: Play-Call Assignments' };

/* ---------- Rebuild the stage index so the new scenarios are included ---------- */
SCENARIOS_BY_STAGE.recognize.length = 0; SCENARIOS_BY_STAGE.apply.length = 0; SCENARIOS_BY_STAGE.test.length = 0;
Object.keys(SCENARIOS).forEach(id => {
  const st = SCENARIOS[id].stage;
  if (SCENARIOS_BY_STAGE[st]) SCENARIOS_BY_STAGE[st].push(id);
  SCENARIOS_BY_STAGE.test.push(id);
});
