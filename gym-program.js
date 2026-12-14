/* Jr's 12-week gym program (Power-4 style, adjusted for a 13-year-old).
   Coach: Dad (in person). Technique before load, no max testing. Edit in Parent > Gym. */
window.GYM_PROGRAM={
 title:"Jr's 12-Week Power Football Plan",
 rules:[
  "Three non-consecutive days a week, about 48 hours between sessions. Session is 60 to 75 minutes.",
  "Effort stays around RPE 6 to 7 (about 3 good reps left in the tank). No max attempts, ever.",
  "Technique before load. A rep with bad form ends the set. The coach decides when weight goes up.",
  "Move up only when every set hits the top of the rep range with clean form for two sessions in a row: about 5 lb upper body, 5 to 10 lb lower body.",
  "Sore joints are not normal. Knee or heel pain means halve the jumping and tell the coach. Sharp pain means stop."
 ],
 warm:[
  {id:'W1',name:'Raise',detail:'3 minutes: jog or jump rope, skips, side shuffles, carioca.'},
  {id:'W2',name:'Activate',detail:'3 minutes: glute bridges, mini-band lateral walks, dead bugs, band pull-aparts.'},
  {id:'W3',name:'Mobilize',detail:"2 minutes: world's greatest stretch, 90/90 hip switches, ankle rocks, thoracic rotations."},
  {id:'W4',name:'Potentiate',detail:'2 minutes: pogo hops, 2 low box jumps, 2 med ball throws at 70 percent.'}
 ],
 cool:'5 minutes: easy walk, hip flexor, hamstring, calf and chest stretches, slow nasal breathing.',
 days:{
  A:{title:'Day A: Lower Power and Strength',items:[
   {id:'A1',name:'Hang Power Clean',sets:4,reps:'3',rest:'2 min',cue:'Bar at mid-thigh, shoulders over the bar, hips back. Jump, shrug, pull under, catch on the shoulders with elbows up. Ride the bar down. A bad rep ends the set.',clean:true},
   {id:'A2',name:'Low Box Jump, Step Down',sets:3,reps:'4',rest:'90 sec',cue:'Jump up, land quiet and soft with knees over toes, then step down. Never jump down.'},
   {id:'B1',name:'Goblet or Front Squat',sets:3,reps:'6-8',rest:'2 min',cue:'Three seconds down, drive up fast. Chest tall, knees track over toes, heels flat.'},
   {id:'B2',name:'Romanian Deadlift',sets:3,reps:'8',rest:'90 sec',cue:'Push the hips back, soft knees, flat back, bar close to the legs. Stop when the hamstrings stretch.'},
   {id:'C1',name:'Split Squat',sets:3,reps:'8 each leg',rest:'60 sec',cue:'Long stance, drop the back knee straight down, front heel stays down.'},
   {id:'C2',name:'Calf Raise',sets:3,reps:'12',rest:'45 sec',cue:'Full stretch at the bottom, pause at the top.'},
   {id:'D1',name:'Side Plank',sets:3,reps:'30 sec each side',rest:'45 sec',cue:'Straight line from head to heels, hips high.'},
   {id:'D2',name:'Pallof Press',sets:3,reps:'10 each side',rest:'45 sec',cue:'Resist the twist. Press out, hold one second, return.'},
   {id:'E',name:'Sled Push or Band-Resisted March',sets:4,reps:'15 yards',rest:'90 sec',cue:'Long body angle, drive the ground away, powerful steps, no rushing.'}
  ]},
  B:{title:'Day B: Upper Body, Core and Lateral',items:[
   {id:'A1',name:'Med Ball Chest Pass',sets:4,reps:'5',rest:'90 sec',cue:'Throw it hard and fast into the wall or to a partner. Full body, not just arms.'},
   {id:'A2',name:'Med Ball Rotational Throw',sets:3,reps:'5 each side',rest:'90 sec',cue:'Turn from the hips, back foot pivots, throw through the wall.'},
   {id:'B1',name:'Dumbbell Bench Press or Push-Up',sets:3,reps:'8',rest:'90 sec',cue:'Shoulder blades pinched, elbows about 45 degrees, controlled down, strong up.'},
   {id:'B2',name:'Chest-Supported or One-Arm Dumbbell Row',sets:3,reps:'10',rest:'60 sec',cue:'Pull the elbow to the hip, squeeze the shoulder blade, no body swing.'},
   {id:'C1',name:'Half-Kneeling Landmine or Dumbbell Shoulder Press',sets:3,reps:'8 each side',rest:'60 sec',cue:'Tall posture, ribs down, press in a smooth arc.'},
   {id:'C2',name:'Lat Pulldown or Assisted Pull-Up',sets:3,reps:'8',rest:'60 sec',cue:'Pull the elbows to the pockets, chest up, slow back up.'},
   {id:'D1',name:'Lateral Lunge',sets:3,reps:'8 each side',rest:'60 sec',cue:'Sit back into the hip, other leg stays straight, push back to the middle.'},
   {id:'D2',name:'Mini-Band Lateral Walk',sets:3,reps:'15 steps each way',rest:'45 sec',cue:'Stay low, knees out, no leaning.'},
   {id:'E1',name:'Dead Bug',sets:3,reps:'8 each side',rest:'30 sec',cue:'Low back stays flat on the floor, slow and controlled.'},
   {id:'E2',name:'Suitcase Carry',sets:3,reps:'20 yards each hand',rest:'45 sec',cue:'Walk tall, do not lean. Squeeze the core.'},
   {id:'F',name:'Neck Isometrics',sets:2,reps:'10 sec each direction',rest:'30 sec',cue:'Push into your hand with about 50 percent effort, no movement, breathe.'}
  ]},
  C:{title:'Day C: Total-Body Power, Single-Leg and Speed',items:[
   {id:'A1',name:'Clean Pull or High Pull From Hang',sets:4,reps:'3',rest:'2 min',cue:'Same start as the clean, finish tall on the toes with a fast shrug and elbows high. No catch yet.',clean:true},
   {id:'A2',name:'Broad Jump, Stick',sets:3,reps:'3',rest:'90 sec',cue:'Swing the arms, jump out, land soft and hold for two seconds.'},
   {id:'B1',name:'Trap Bar Deadlift (light)',sets:3,reps:'5',rest:'2 min',cue:'Hips down, chest up, push the floor away, finish tall. Speed with control.'},
   {id:'B2',name:'Single-Leg Romanian Deadlift',sets:3,reps:'6 each leg',rest:'60 sec',cue:'Hinge slowly, back leg reaches long, hips stay square.'},
   {id:'C1',name:'Lateral Bound, Stick',sets:3,reps:'4 each side',rest:'60 sec',cue:'Push off the outside leg, land on one foot, hold two seconds.'},
   {id:'C2',name:'Assisted Nordic Hamstring Curl',sets:3,reps:'4-6',rest:'60 sec',cue:'Lower as slowly as you can with a hand catch or a band. Hamstrings build here.'},
   {id:'D1',name:'Low Hurdle Hops',sets:3,reps:'5',rest:'60 sec',cue:'Quick contacts, tall posture, quiet landings.'},
   {id:'D2',name:'Bear Crawl or Plank Shoulder Taps',sets:3,reps:'20 sec',rest:'45 sec',cue:'Hips level, do not rock.'},
   {id:'E',name:'Deceleration Drill',sets:6,reps:'1 rep',rest:'60 sec',cue:'Sprint 10 yards, stop in two steps, sprint back. Land low, hips back, knees over toes.'},
   {id:'F',name:'Copenhagen Plank (knee version)',sets:2,reps:'15 sec each side',rest:'45 sec',cue:'Hips up, top knee on the bench, feel the inner thigh.'}
  ]}
 },
 phases:[
  {name:'Foundation',weeks:[1,2,3,4],rpe:'6',clean:'Dowel or empty bar. Hang pull and high pull. Low box.',note:'Learn the movements. Pause reps, slow lowering, perfect landings.'},
  {name:'Build',weeks:[5,6,7,8],rpe:'6 to 7',clean:'Hang power clean from above the knee with moderate loads.',note:'Add load slowly and speed up the jumps.'},
  {name:'Power',weeks:[9,10,11,12],rpe:'7',clean:'Hang power clean from the knee. Fast bar speed, stop if it slows.',note:'Heavier med balls, higher hops, sleds. Speed of the bar matters more than weight.'}
 ],
 lightWeeks:[4,8,12],
 cleanLadder:['Dowel hip hinge and jump','Empty-bar hang pull','Hang high pull','Hang power clean from above the knee','Hang power clean from the knee','Blocks or floor (later, only when the coach says)'],
 tests:[
  {id:'vj',name:'Vertical jump',unit:'in',better:'up'},
  {id:'bj',name:'Broad jump',unit:'in',better:'up'},
  {id:'sp10',name:'10-yard sprint',unit:'s',better:'down'},
  {id:'sh',name:'5-10-5 shuttle',unit:'s',better:'down'},
  {id:'mb',name:'Med ball chest throw',unit:'ft',better:'up'}
 ],
 testWeeks:[1,4,8,12]
};
