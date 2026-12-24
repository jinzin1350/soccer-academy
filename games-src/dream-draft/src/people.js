// Sixty invented players. sh df ps sp: shooting, defending, passing, speed (1 to 10; for a keeper sh is saving).
// Every player is good at something and bad at something. w: what the child reads. f: a best friend.
const SK=['#f6cfae','#e8b48c','#c98d5e','#a36a40','#7a4a2c','#553220'];
const p=(id,name,nick,role,tier,power,st,w,f,look)=>({id,name,nick,role,tier,power,st:{sh:st[0],df:st[1],ps:st[2],sp:st[3]},w,f,look:look&&{head:look[0],skin:SK[look[1]],hair:look[2],hairColor:look[3],girl:look[4],iris:look[5]||'#4a2c17',boots:look[6]||'#ffffff',freckles:look[7]}});
export const PEOPLE=[
// keepers
p('omar','Omar','Cat Hands','K','r','cat',[8,5,5,4],'Flies to every shot. Kicks the ball away in panic.','tara'),
p('freya','Freya','Snow Leopard','K','s','cat',[9,6,5,5],'Cold as ice in goal. Doesn’t say much to her defenders.','rex'),
p('blaze','Blaze','The Octopus','K','l','cat',[10,6,7,6],'Eight arms, or it feels like it. Wants to be the only legend.',''),
p('gigi','Gigi','Long Throw','K','r','throw',[6,5,9,4],'Throws the ball to the halfway line. Shots can surprise her.','pax',['lina+max*.3',2,'tail','#17100c',1]),
p('bruno','Bruno','Big Gloves','K','r','sky',[7,7,4,3],'Catches every high ball. Slow to get down.','gus',['max+kofi*.3',3,'short','#120c09',0]),
p('wren','Wren','Quick Feet','K','r','sweep',[6,8,7,8],'Runs out and helps the defence. Leaves the goal empty.','bea2',['ruby+mika*.5',0,'side','#c98a3a',1,'#3a6ea5']),
p('tomo','Tomo','The Student','K','r','cat',[7,5,7,5],'Knows where you’ll shoot. A little small for corners.','hana',['mika',1,'mop','#17130f',0]),
p('sol','Sol','Sunny','K','s','throw',[8,5,8,5],'Starts attacks with one kick. Laughs, even after a mistake.','lola',['zuri+kian*.4',4,'curly','#5a2a12',0]),
// defenders
p('tara','Tara','The Lock','D','r','lock',[3,9,5,6],'Wins the ball back. Then doesn’t know what to do with it.','omar'),
p('jabari','Jabari','Skyscraper','D','r','sky',[5,8,5,4],'Wins every header. Fast wingers run past him.','dami'),
p('rex','Rex','Iron','D','s','lock',[4,9,6,7],'Nobody gets past. He doesn’t go forward either.','freya'),
p('atlas','Atlas','The Wall','D','l','lock',[5,10,7,8],'The best defender anywhere. Wants to be the only legend.',''),
p('gus','Gus','The Fridge','D','r','sky',[3,10,3,3],'Nobody can move him. He can’t move much either.','bruno',['max',0,'flat','#c98a3a',0,'#3f7d4a']),
p('bea2','Birdie','Overlap','D','r','cross',[5,5,7,9],'Attacks like a winger. Forgets to run back.','wren',['ruby+lina*.3',0,'tail','#b0461c',1,'#3f7d4a','#19e0c5',1]),
p('ike','Ike','Sprinter','D','r','turbo',[3,7,4,10],'Catches every fast winger. His passes go to the parents.','nico',['kofi',5,'short','#0d0a08',0]),
p('mila','Mila','Calm','D','r','radar',[3,6,9,5],'Passes like a midfielder. Gets pushed around by big strikers.','emi',['lina+kian*.4',1,'side','#3a2215',1]),
p('dov','Dov','Long Legs','D','r','lock',[4,8,6,5],'Always gets a foot in. Gives away corners.','otis',['kian+max*.6',1,'curly','#17100c',0]),
p('safi','Safi','The Shadow','D','s','turbo',[4,8,5,9],'Follows one player all day. Hates high balls.','aria',['zuri+lina*.3',5,'puffs','#0d0a08',1]),
p('kojo','Kojo','Captain','D','s','boss',[5,8,8,5],'Tells everybody where to stand. Two captains will argue.','kenji',['kofi+max*.2',4,'flat','#120c09',0]),
p('petra','Petra','The Tower','D','r','sky',[6,8,5,4],'Scores from corners. Turns like a bus.','zola',['ruby+max*.35',0,'tail','#f0dca0',1,'#3a86c8']),
p('ravi','Ravi','Slide','D','r','lock',[3,8,4,7],'Loves a sliding tackle. Sometimes too much.','sana',['kian+lina*.3',3,'short','#0f0a08',0]),
p('juno2','Juno','Wing Back','D','s','cross',[5,7,7,8],'Up and down the line all day. Not tall, not strong.','maya',['lina+zuri*.5',3,'curly','#2b150c',1]),
p('olek','Olek','Ice','D','r','radar',[2,8,8,4],'Never in a hurry. Which is bad against fast teams.','mateo',['max+mika*.3',0,'short','#e8c56a',0,'#5aa7d6']),
p('tess','Tess','Bulldozer','D','r','lock',[6,9,3,5],'Tackles, runs, shoots. Never looks up to pass.','ivy',['ruby+zuri*.4',2,'side','#7a4522',1]),
// midfielders
p('emi','Emi','Radar','M','r','radar',[4,4,9,6],'Finds everybody. Can’t win the ball back.','mila'),
p('luca','Luca','Banana','M','r','banana',[8,3,7,4],'Bends the ball around walls. Walks when you lose it.','ivy'),
p('kenji','Kenji','Wizard','M','s','glue',[6,4,8,7],'Three defenders? No problem. Defending? No thanks.','kojo'),
p('mateo','Mateo','Maestro','M','s','radar',[7,5,9,5],'The game goes at his speed. His speed is slow.','olek'),
p('nova','Nova','The Brain','M','l','radar',[9,6,10,7],'Sees the pass before you do. Wants to be the only legend.',''),
p('bo','Bo','Engine','M','r','lock',[4,9,5,7],'Runs for three people. Scores once a year.','dash',['kofi+kian*.5',3,'curly','#17100c',0]),
p('cleo','Cleo','Captain','M','s','boss',[6,7,8,5],'Everybody plays better with Cleo. Two captains will argue.','zola',['zuri+ruby*.5',3,'tail','#120c09',1]),
p('hana','Hana','Tick Tock','M','r','radar',[3,6,9,5],'Pass, move, pass, move. Never shoots.','tomo',['mika+ruby*.3',1,'side','#121015',1]),
p('otis','Otis','Thunder','M','r','rocket',[9,5,4,5],'Shoots from anywhere. Really, anywhere.','dov',['kofi+max*.5',5,'flat','#0d0a08',0,'#4a2c17','#ff5a1f']),
p('lola','Lola','Dancer','M','r','glue',[6,3,7,8],'Dances through the middle. Tackles are not for her.','sol',['lina',2,'puffs','#2a1a10',1,'#4a2c17','#ff2e88']),
// wingers
p('nico','Nico','Lightning','W','r','turbo',[6,3,5,10],'Too fast for everybody. Sometimes too fast for the ball.','ike'),
p('sana','Sana','Glue','W','r','glue',[6,4,6,7],'The ball sticks to her feet. She keeps it a bit too long.','ravi'),
p('maya','Maya','Hurricane','W','s','turbo',[8,3,6,9],'Goals from the wing. Never comes back to defend.','juno2'),
p('aria','Aria','Comet','W','l','turbo',[9,4,8,10],'The fastest player there is. Wants to be the only legend.',''),
p('dash','Dash','Two Lungs','W','r','lock',[4,8,5,8],'Defends like a defender. Shoots like one too.','bo',['kian+mika*.3',1,'mop','#7a4522',0]),
p('pax','Pax','Post Box','W','r','cross',[4,4,8,7],'Delivers perfect crosses. Needs somebody tall to find.','gigi',['kofi+mika*.4',4,'puffs','#0d0a08',0]),
p('inez','Inez','Cut Inside','W','r','banana',[8,3,5,7],'Bends it into the far corner. Forgets she has friends.','suri',['lina+ruby*.2',2,'tail','#3a2215',1]),
p('suri','Suri','Tricks','W','s','glue',[7,3,7,8],'Four step-overs, then a goal. Or five, and no goal.','inez',['zuri+mika*.4',3,'tail','#17100c',1,'#6b4423','#7b4dff']),
p('zed','Zed','Zig Zag','W','r','turbo',[5,5,4,9],'Nobody knows where he’s going. Zed doesn’t either.','kip',['max+kofi*.3',4,'short','#ff4a1f',0]),
p('noor','Noor','Delivery','W','s','cross',[5,6,9,6],'Corners, crosses, free kicks. Not the fastest.','dami',['lina+kian*.2',2,'curly','#120c09',1]),
p('ziggy','Ziggy','Helper','W','r','lock',[5,7,7,6],'Helps everywhere. The star of nothing.','cleo',['mika+max*.4',0,'curly','#e8c56a',0,'#3a86c8']),
p('kaya','Kaya','Rocket Skates','W','r','turbo',[7,2,5,9],'One idea: run and shoot. It’s a good idea.','nova',['ruby+mika*.4',2,'puffs','#0d0a08',1]),
p('teo','Teo','Left Foot','W','r','cross',[6,4,8,6],'A magic left foot. The right one is for standing.','petra',['kian+max*.2',1,'side','#2a1a10',0]),
p('fia','Fia','Firefly','W','s','glue',[7,6,6,8],'Small, quick, brave. Loses every header.','luca',['ruby',0,'curly','#b0461c',1,'#3f7d4a','#b6ff2e',1]),
p('amir2','Arlo','Slalom','W','r','glue',[6,5,5,8],'Runs around players like cones. Runs around friends too.','lola',['kian+kofi*.3',2,'short','#17100c',0]),
// strikers
p('ivy','Ivy','Rocket','S','r','rocket',[9,3,4,6],'One touch, one rocket. No second idea.','tess'),
p('zola','Zola','Cannon','S','s','rocket',[10,3,5,6],'Breaks nets. Doesn’t break into a run very often.','cleo'),
p('dami','Dami','Skyhook','S','s','sky',[8,4,5,7],'Jumps higher than the bar. Needs good crosses.','noor'),
p('leon','Leon','The King','S','l','rocket',[10,4,7,9],'A king in front of goal. Wants to be the only legend.',''),
p('kip','Kip','Fox','S','r','turbo',[8,2,4,9],'Waits, waits, runs, scores. Doesn’t help.','zed',['mika+kian*.6',1,'mop','#b0461c',0,'#3f7d4a','#ffe600',1]),
p('mags','Mags','Target','S','r','sky',[8,5,6,3],'Strong, tall, hard to move. Hard to move forward too.','teo',['ruby+max*.5',1,'side','#3a2215',1]),
p('ezra','Ezra','Press','S','r','lock',[6,8,5,8],'Defends from the front. Would rather tackle than score.','fia',['kofi+lina*.2',3,'curly','#17100c',0]),
p('pilar','Pilar','Second Pass','S','r','radar',[7,4,9,5],'Makes goals for others. Too kind in front of goal.','kaya',['lina+max*.2',2,'tail','#2a1a10',1]),
p('rocco','Rocco','Overhead','S','s','sky',[9,3,4,6],'Only likes beautiful goals. Misses the easy ones.','pax',['max+kian*.3',2,'short','#1b120c',0,'#3f7d4a']),
p('nia','Nia','Magnet','S','r','glue',[7,4,7,7],'Two defenders follow her everywhere. A friend is free!','suri',['zuri',4,'puffs','#120c09',1]),
p('thor','Torben','Hammer','S','r','rocket',[9,4,3,5],'Hits it hard. Very hard. Where? Good question.','otis',['max+mika*.2',0,'flat','#f0dca0',0,'#5aa7d6'])];
export const by=id=>PEOPLE.find(q=>q.id===id); export const PIC={mateo:'theo2',leon:'leo9'}; // the twenty stars keep the pictures they have in Stadium League
export const OLD=new Set(['omar','freya','blaze','tara','jabari','rex','atlas','emi','luca','kenji','mateo','nova','nico','sana','maya','aria','ivy','zola','dami','leon']);
export const ROLE={K:'Keeper',D:'Defender',M:'Midfielder',W:'Winger',S:'Striker'};
export const POWER={cat:'Cat hands',throw:'Long throw',sweep:'Sweeper',sky:'Headers',lock:'Tackles',turbo:'Turbo',cross:'Crosses',radar:'Radar pass',boss:'Captain',banana:'Banana kick',glue:'Glue feet',rocket:'Rocket shot'};
