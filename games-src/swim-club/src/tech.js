// What a coach looks for in each stroke: what goes wrong, the words a coach would use, and why it matters.
// part: where to look. view: the camera that shows it best (index in VIEWS).
export const PART={HEAD:'Head',ARMS:'Arms',BODY:'Body',LEGS:'Legs',FEET:'Feet'};
export const FAULTS={
 free:{headup:{part:'HEAD',view:0,is:'Head up, looking forward',fix:'Look down at the black line',why:'When the head goes up, the legs go down.'},
  knees:{part:'LEGS',view:2,is:'Knees bend like on a bike',fix:'Kick from the hip with long legs',why:'Bike legs push water the wrong way.'},
  cross:{part:'ARMS',view:1,is:'Hands cross in front of the head',fix:'Reach straight, one hand on each rail',why:'Crossing arms make the body wiggle like a snake.'},
  straight:{part:'ARMS',view:2,is:'Straight arm pushes down',fix:'Elbow high, fingers point to the bottom',why:'A bent arm holds more water and pulls you forward.'},
  flat:{part:'BODY',view:1,is:'Body stays flat',fix:'Roll from side to side with your arms',why:'Rolling makes each arm longer and breathing easier.'},
  toes:{part:'FEET',view:2,is:'Feet point down like hooks',fix:'Point your toes, loose ankles',why:'Hooked feet are like brakes in the water.'}},
 back:{headup:{part:'HEAD',view:0,is:'Chin on the chest',fix:'Head back, ears in the water, look at the sky',why:'When the head lifts, the hips sink.'},
  sit:{part:'BODY',view:2,is:'Sitting in the water',fix:'Push your tummy up to the sky',why:'Hips near the top make you flat and fast.'},
  knees:{part:'LEGS',view:0,is:'Knees come out of the water',fix:'Keep your knees under, kick the water up with your toes',why:'Knees in the air stop the kick.'},
  bentarm:{part:'ARMS',view:0,is:'Bent arm over the water',fix:'Straight arm up, brush your ear',why:'A straight arm goes in far behind the head.'},
  flat:{part:'BODY',view:1,is:'Shoulders stay flat',fix:'Roll your shoulders, one up, one down',why:'Rolling lets the arm pull deep and strong.'},
  toes:{part:'FEET',view:2,is:'Feet point up like hooks',fix:'Long feet, toes just make the water boil',why:'Hooked feet push you the wrong way.'}},
 breast:{toes:{part:'FEET',view:6,is:'Pointed toes in the kick',fix:'Turn your feet out like a duck',why:'Flat feet push the water. Pointed feet slip through it.'},
  wide:{part:'LEGS',view:6,is:'Knees too far apart',fix:'Knees behind your hips, feet go out wide',why:'Wide knees make a big wall of water.'},
  scissor:{part:'LEGS',view:6,is:'One leg does something else',fix:'Both legs do the same, at the same time',why:'In breaststroke both legs must move together. That is a rule.'},
  early:{part:'LEGS',view:2,is:'Kick and pull at the same time',fix:'Pull first, then kick',why:'Pull and kick together, and one stops the other.'},
  bigpull:{part:'ARMS',view:5,is:'Hands go back to the hips',fix:'Small circle, hands stay in front of you',why:'Long pulls take too long to bring back.'},
  head:{part:'HEAD',view:0,is:'Head stays up all the time',fix:'Face in the water when you kick and glide',why:'A long flat body glides further.'}},
 fly:{onekick:{part:'LEGS',view:2,is:'Only one kick',fix:'Two kicks: hands in, kick. Hands out, kick',why:'The second kick lifts you up to breathe.'},
  headlate:{part:'HEAD',view:0,is:'Head comes down too late',fix:'Head goes in before your hands',why:'When the head goes down first, the arms fly over easily.'},
  apart:{part:'LEGS',view:2,is:'Legs kick one by one',fix:'Legs together like a dolphin tail',why:'In butterfly both legs must move together. That is a rule.'},
  bentarm:{part:'ARMS',view:1,is:'Arms drag through the water',fix:'Wide arms, low over the water',why:'Air is easier to move through than water.'},
  flat:{part:'BODY',view:2,is:'Body like a board, no wave',fix:'Press your chest down, hips up',why:'The wave starts in the chest and ends at the toes.'},
  toes:{part:'FEET',view:2,is:'Feet like hooks',fix:'Point your toes like a dolphin tail',why:'Long feet are your fins.'}}};
// what the child's own timing means, shown after a test swim
export const REPORT={free:{early:['straight','Your arms were in a hurry. Wait for the front hand, then pull.'],late:['toes','You stopped between strokes. Keep one arm moving all the time.'],air:['headup','You ran out of air and lifted your head. Breathe sooner, to the side.']},
 back:{early:['bentarm','Your arms were in a hurry. Let each arm go all the way over.'],late:['sit','You stopped between strokes, so your hips went down. Keep both arms moving.'],air:['headup','Keep your head back and breathe when you like.']},
 breast:{early:['early','You kicked before the pull was finished. Pull, breathe, then kick.'],late:['wide','Your legs waited too long. Heels up, then kick right away.'],air:['head','Breathe in every pull, then put your face back in.']},
 fly:{early:['onekick','A kick came too soon. Kick when the hands go in, and when they go out.'],late:['flat','The wave stopped. Let each kick start the next arm move.'],air:['headlate','You ran out of air. Look forward and breathe every second stroke.']}};
export const GOOD={free:'Long, smooth and calm. That is freestyle!',back:'Hips high, head still, straight arms. That is backstroke!',breast:'Pull, breathe, kick, glide. That is breaststroke!',fly:'Two kicks and flying arms. That is butterfly!'};
// lines for the finger lesson: the hand or the foot goes round once
export const TRACE={free:{node:'handR',view:[-2.35,.30,.55,.36,40],off:.5,at:.40,parts:[[.40,.48,'CATCH','Elbow high, fingers down'],[.48,.60,'PULL','Under your body'],[.60,.74,'PUSH','All the way to your leg'],[.74,.95,'RECOVER','Elbow up, hand hangs loose'],[.95,1.40,'REACH','Long arm in front']]},
 back:{node:'handR',view:[-2.35,.35,.55,.30,42],off:.5,at:.05,parts:[[.05,.18,'CATCH','Little finger first, then bend the elbow'],[.18,.42,'PULL','Push the water to your feet'],[.42,.60,'FINISH','Arm straight by your leg'],[.60,.94,'RECOVER','Straight arm up, thumb first'],[.94,1.05,'REACH','Far behind your head']]},
 breast:{node:'handR',view:[-1.0,1.35,2.1,.35,42],off:0,at:.03,parts:[[.03,.18,'OUT','Hands open wide'],[.18,.36,'IN','Round and in, under your chin'],[.36,.62,'SHOOT','Hands go forward'],[.62,1.03,'GLIDE','Long and straight']]},
 kick:{style:'breast',node:'footR',view:[-1.5,.95,-2.0,-.35,40],off:0,at:.24,parts:[[.24,.51,'HEELS UP','Heels to your seat'],[.51,.58,'TURN','Feet out like a duck'],[.58,.68,'ROUND','Out and round'],[.68,1.24,'CLOSE','Legs together, long toes']]},
 fly:{node:'handR',view:[-1.3,1.25,2.3,.30,46],off:0,at:.10,parts:[[.10,.28,'CATCH','Press out, elbows high'],[.28,.46,'PULL','Hands come in under you'],[.46,.60,'PUSH','Push back past your hips'],[.60,.92,'RECOVER','Wide and low over the water'],[.92,1.10,'ENTRY','Hands in, in front of your shoulders']]}};
