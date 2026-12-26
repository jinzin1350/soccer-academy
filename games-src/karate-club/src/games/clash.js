// Dojo Clash: fifty opponents, one after the other. Combos, blocks, jumps and power moves.
import {Duel,G} from '../fight/duel.js'; import {JOIN,join,TEAM} from '../fight/fighters.js'; import {lively} from '../fight/core.js';
const CH=['The Dojo','Cherry Garden','City Roofs','Snow Temple','Grand Final'];
// title, who, place, how good, two more goals, what the coach says, more rules
const R=[
 ['Hello, fighter','Leo','dojo',0,G.combo(2),G.left(50),'Use the stick to walk. Press Punch and Kick!',{rounds:1,hp:60}],
 ['One, two, three','Maya','dojo',.02,G.combo(3),G.left(60),'Press Punch three times quickly. Three hits in a row!',{rounds:1,hp:70}],
 ['Hold the shield','Aisha','dojo',.05,G.block(3),G.combo(3),'A red light means: here it comes! Hold Block.',{rounds:1,hp:80}],
 ['Full of power','Leo','dojo',.06,G.sup(1),G.left(50),'When the Power button shines, press it!',{rounds:1,focus:70}],
 ['Zoe the kicker','Zoe','dojo',.10,G.combo(3),G.clean,'Zoe loves high kicks. Pull the stick down: they fly over you.'],
 ['Dash!','Jay','dojo',.10,G.use('lunge'),G.combo(3),'Push the stick forward and press Punch. That is a Dash Punch.'],
 ['Up in the air','Maya','dojo',.13,G.launch(1),G.combo(4),'Pull the stick down and press Punch. He flies up. Hit him again!'],
 ['Clean the floor','Max','dojo',.14,G.use('sweep',2),G.left(40),'Stick down and Kick: the Leg Sweep.'],
 ['Flying day','Tia','dojo',.15,G.use('jk'),G.combo(4),'Push the stick up to jump. Then press Kick.'],
 ['Kai, the rock','Kai','dojo',.22,G.sup(1),G.clean,'Kai is slow but strong. Hit and step back.',{he:{max:115}}],
 ['Petals','Mei','garden',.20,G.combo(4),G.left(50),'Mei waits for your mistake. Do not run in.'],
 ['Only legs','Leo','garden',.20,G.use('round',2),G.combo(3),'Kicks only today. For you and for Leo.',{can:['front','round','spin','side','axe','sweep','jk','jk0','dragon','bolt','tornado','storm','quake'],same:1}],
 ['Only hands','Maya','garden',.22,G.combo(4),G.use('hookp',2),'Hands only. Jab, reverse, hook!',{can:['jab','rev','hookp','lunge','backfist','upper','jp','dragon','bolt','tornado','storm','quake'],same:1}],
 ['The perfect moment','Aisha','garden',.24,G.parry(1),G.counter(2),'Press Block just before the hit. That is a perfect block!'],
 ['Jay never stops','Jay','garden',.28,G.block(6),G.clean,'He runs at you. Block first, then punch.'],
 ['Moon garden','Tia','night',.27,G.launch(2),G.combo(5),'On the moon everybody jumps high.',{world:{g:.55}}],
 ['Turbo','Zoe','night',.27,G.sup(2),G.combo(4),'The power is always full. Show off!',{turbo:1}],
 ['Quick match','Noah','night',.30,G.left(60),G.combo(5),'Only 25 seconds a round.',{time:25}],
 ['The shield breaker','Kai','night',.32,G.use('axe',2),G.clean,'He blocks a lot. The Axe Kick breaks his guard: stick back and Kick.',{ai:{block:.52}}],
 ['Mei, the shadow','Mei','night',.38,G.parry(2),G.sup(1),'She answers every mistake. Be patient.'],
 ['On the roof','Max','roof',.36,G.combo(5),G.left(40),'Max goes for your feet. Jump!'],
 ['Neon rain','Leo','roof',.37,G.use('spin'),G.clean,'Kick, kick, kick: the third one spins.'],
 ['Little energy','Aisha','roof',.35,G.perfect,G.combo(4),'You both have half of your energy. Every hit counts.',{half:1}],
 ['The big one','Noah','roof',.38,G.sup(2),G.combo(5),'Noah has a lot more energy than you.',{he:{max:150}}],
 ['Noah, the mountain','Noah','roof',.44,G.launch(3),G.clean,'When he stamps on the floor, jump!'],
 ['Behind you!','Jay','roof',.42,G.counter(3),G.left(40),'Hit him while he is starting. That is a counter.'],
 ['Double dragon','Tia','roof',.43,G.use('dragon'),G.combo(6),'You are a Dragon today.',{sup:'dragon',focus:60}],
 ['Night lights','Zoe','roof',.45,G.block(8),G.sup(1),'High kick coming? Stick down.'],
 ['No blocking','Kai','roof',.42,G.left(30),G.combo(5),'Nobody may block. Move your feet!',{noblock:1}],
 ['Tia, the bird','Tia','roof',.52,G.use('upper',2),G.clean,'She comes from above. Uppercut!'],
 ['Cold hands','Sam','snow',.48,G.combo(6),G.left(40),'Sam knows many tricks.'],
 ['Snowball','Mei','snow',.50,G.sup(2),G.parry(1),'Your power grows twice as fast.',{boost:2}],
 ['Slippery','Leo','snow',.48,G.use('side',2),G.clean,'The Side Kick pushes him far away.'],
 ['Fast forward','Maya','snow',.46,G.combo(6),G.left(40),'Everything is a little faster here.',{fast:1.15}],
 ['Max, the fox','Max','snow',.58,G.launch(3),G.parry(2),'High, low, high. Watch his whole body.'],
 ['Winter storm','Aisha','snow',.56,G.use('storm'),G.combo(7),'Today you have the Thousand Fists.',{sup:'storm',focus:60}],
 ['One round','Jay','snow',.58,G.left(50),G.counter(2),'One round only. Think before you go.',{rounds:1}],
 ['The wall','Kai','snow',.58,G.use('axe',2),G.sup(2),'He is behind his guard. Break it.',{ai:{block:.62}}],
 ['Ice moon','Zoe','snow',.58,G.launch(3),G.combo(7),'Light as a feather again.',{world:{g:.55}}],
 ['Sam, the professor','Sam','snow',.66,G.parry(3),G.clean,'He has seen everything. Surprise him!'],
 ['Under the lights','Noah','final',.62,G.combo(6),G.left(40),'The hall is full. Breathe out, then go.'],
 ['Second match','Mei','final',.65,G.counter(3),G.sup(2),'She is fast now. Block, then answer.'],
 ['No time','Maya','final',.65,G.left(50),G.combo(7),'20 seconds a round!',{time:20}],
 ['The tornado','Leo','final',.68,G.use('tornado'),G.launch(3),'You both have the Tornado Kick.',{sup:'tornado',heSup:'tornado',focus:60}],
 ['Quarter-final','Max','final',.70,G.block(8),G.clean,'Nobody is here by luck.'],
 ['Two hearts','Tia','final',.70,G.perfect,G.combo(7),'Half energy for both.',{half:1}],
 ['Semi-final','Kai','final',.74,G.parry(3),G.sup(2),'Strong, and now also quick.',{he:{max:120}}],
 ['Lightning','Aisha','final',.76,G.use('bolt'),G.combo(8),'Two lightning punches in one hall.',{sup:'bolt',focus:60}],
 ['The last test','Sam','final',.80,G.parry(3),G.clean,'Only one more after this.'],
 ['Sensei','Sensei','final',.86,G.launch(3),G.clean,'Your own teacher. Show respect. Show everything!',{he:{max:120}}]];
const LEARN=['A combo works because each hit starts before the last one ends.','Block with the arms, breathe with the belly.','A good fighter looks at the whole body, not at one hand.','Bow before the match. Bow after the match.','Good distance is the best defence.','In the real dojo we stop just before we touch.','Who stays calm sees more.','Train both sides, left and right.','After a mistake: guard up, smile, go on.','Strong is good. Quick is better. Fair is best.'];
export const levels=R.map((r,i)=>({t:r[0],who:r[1],place:r[2],q:r[3]*.80,boss:i%10===9||i%5===4,coach:r[6],learn:LEARN[i%10],goals:[G.win,r[4],r[5]],n:i,...(r[7]||{})}));
class Clash extends Duel{ constructor(X,L){ const l={...L};if(L.half){l.me={...l.me,max:50};l.he={...l.he,max:50}}if(L.hp)l.he={...l.he,max:L.hp};if(L.sup)l.me={...l.me,sup:L.sup};if(L.heSup)l.he={...l.he,sup:L.heSup};for(const k of['me','he'])if(l[k]?.max)l[k].hp=l[k].max;if(L.same)l.heCan=L.can;l.ai={...lively(L.q),...(L.ai||{})};l.he={...l.he,power:(l.he?.power||TEAM[L.who].power)*(.60+.42*L.q)};if(L.noblock){l.pad={block:false};l.ai={...l.ai,block:0,parry:-1}}super(X,l) }
 each(){super.each();const m=this.me,L=this.L;if(L.turbo&&this.w.on){m.focus=Math.min(100,m.focus+.9)}}
 on_hit(e){if(this.L.boost&&e.a===this.me&&!e.p.sup)this.me.focus=Math.min(100,this.me.focus+e.d*1.4)}
 before(dt,raw){super.before(dt,raw);if(this.L.fast&&this.st==='fight')this.acc+=dt*(this.L.fast-1)}
 result(){const r=super.result(),n=JOIN[this.L.n+1];if(r.won&&n&&join(n)){r.line=`${n} joins your team! You can choose ${n} on the first page.`;r.title='New fighter!'}return r} }
export const duo=place=>({t:'Two players',two:1,who:'Leo',place,rounds:2,coach:'',learn:'Bow, smile and play again.',goals:[['Fight!',()=>true]]});
export default {id:'karate-clash',title:'Dojo Clash',sub:'One against one, in 3D',song:(L,i)=>['k-castle','k-jungle','k-cave','k-ice','k-lava'][i/10|0]||'k-castle',fight:1,duo,chapters:CH,levels,make:(X,L)=>L.two?new Duel(X,{...L,he:{}}):new Clash(X,L)};
export const JOINS=Object.values(JOIN).map(n=>`${n} joins your team! You can choose ${n} on the first page.`);
