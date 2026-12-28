// The road: ten places, ten levels each, twenty kinds of free kick. A level is three kicks, and every kick is taken from
// another spot. Everything the ball can meet (wall, hoop, sheet, wind, friend) is plain data here, so the server can play a round again.
import {layWall} from './physics.js';
export const regions=['Backyard','School Team','Snow Day','City League','Storm Coast','Beach Cup','Canadian Cup','Neon Arena','World Championship','Moon Cup'];
export const finals=regions.map((_,i)=>(i+1)*10);
export const LEVEL_COUNT=100;
export const bosses={10:'Bear',20:'Fox',30:'Ice Guardian',40:'Thunder Keeper',50:'The Kraken',60:'Captain Crab',70:'The Moose',80:'Robo Gloves',90:'The Legend',100:'The Comet'};
export const PLACE=['day','day','snow','sunset','storm','beach','night','neon','night','moon'];
export const groups=['U8','U10','U12','U14'];
//          kinds of kick:                                                              one letter each, B is the boss
const ROAD=['otsdrvthcB','swcjtkvmhB','dwfjrcgsxB','wqmkctnavB','iwfcijgrhB','dmtqkwbcxB','wagvnjfcmB','mrbtjqckxB','wnfgacbvmB','hrkcjmtqxB'];
export const KIND={
 o:['Open goal','The goal is empty. Swipe up from the ball!'],
 t:['Hit the holes','A sheet covers the goal. Shoot through a hole!'],
 s:['You and the keeper','Only the keeper. Find the bigger gap!'],
 d:['Around the dummies','Bend the ball around them!'],
 r:['Through the hoop','Through the hoop first, then into the goal!'],
 v:['From the side','You are at the side. Bend it into the far corner!'],
 h:['From halfway','The keeper is gone! Shoot from far, far away!'],
 c:['Find your friend','Aim at your friend. He heads it in!'],
 w:['The wall','Over the wall or around it. You choose!'],
 j:['They jump!','The wall jumps! Roll the ball under them.'],
 k:['Chip the keeper','The keeper came out. Lift it over him!'],
 m:['The wall walks','The wall is walking. Wait for the gap!'],
 f:['Long shot','A long way out. Swipe fast!'],
 g:['The gap','Look, a gap in the wall! Shoot through it.'],
 q:['From the corner flag','Aim in front of the goal, and bend it in!'],
 n:['So close!','So close! Everybody stands on the line. Go high!'],
 a:['The giant','The keeper is a giant, but he is slow. Go low and wide!'],
 i:['Strong wind','The wind pushes the ball. Aim against it!'],
 b:['Two walls','Two walls! Find your way past both.'],
 x:['Three surprises','Three kicks, three different surprises!']};
const NAMES={o:['Open goal'],t:['Hit the holes','Two holes','School fair','City fair','Holes in the sand','Neon holes','Moon holes'],s:['You and the keeper','Pick your corner','Keeper in the snow'],d:['Around the dummies','Snowman alley','Beach balls'],
 r:['Through the hoop','Snow hoop','Hoop in the storm','Neon hoop','Moon hoop'],v:['From the side','By the touchline','Side street','Wide in the final','World wide'],h:['From halfway','Half the pitch','Halfway in the storm','To the moon'],
 c:['Find your friend','Head it in','Snowy header','City header','Header in the rain','Beach header','Cup header','Neon header','World header','Flying header'],w:['The wall','Cold feet','Four in line','Wet wall','Sand wall','Cup wall','World wall'],
 j:['They jump!','Jump in the snow','Jump in the rain','Jump for the cup','Neon jumpers','Moon jump'],k:['Chip the keeper','City chip','Beach chip','Neon chip','Moon chip'],m:['The wall walks','Walking city','Crab walk','March of the wall','Neon march','World march','Moon walk'],
 f:['Long shot','Storm cannon','Cup cannon','World cannon'],g:['The gap','Gap in the storm','Mind the gap','World gap'],q:['From the corner flag','Beach corner','Neon corner','Moon corner'],n:['So close!','Too close?','Close in the final'],a:['The giant','The cup giant','The world giant'],
 i:['Strong wind','Even stronger wind'],b:['Two walls','Double neon','Double trouble'],x:['Three surprises','Beach surprises','Neon surprises','Moon surprises']};
export const BOSS_TIP=['Bear guards the middle. Go wide!','Fox moves too early. Bend it the other way!','The Ice Guardian is slow to start. Shoot fast!','Thunder Keeper jumps high. Stay low!','The Kraken has long arms. Find the very corner!','Captain Crab only walks sideways. Lift it over him!','The Moose stands on one side. Look at the open one!','Robo Gloves reads straight shots. Bend it!','The Legend can do everything. So can you!','The Comet is the last one. The cup is yours if you score!'];
const D=Math.PI/180,at=(a,d)=>[Math.sin(a*D)*d,.11,Math.cos(a*D)*d],mix=(a,b,t)=>a+(b-a)*t;
// n players side by side, across the way from the ball to a point on the goal line
function row(ball,tx,dist,n,shift=0,o={}){const dx=tx-ball[0],dz=-ball[2],l=Math.hypot(dx,dz),ux=dx/l,uz=dz/l,out=[];for(let i=0;i<n;i++){const q=(i-(n-1)/2)*(o.sp||.5)+shift;out.push({x:ball[0]+ux*dist-uz*q,z:ball[2]+uz*dist+ux*q,...o.man})}return out}
const walk=(m,ball,amp,T,ph=0)=>{const l=Math.hypot(ball[0],ball[2]),px=ball[2]/l,pz=-ball[0]/l;return m.map(q=>({...q,mv:[px*amp,pz*amp,T,ph]}))};
const HOLES=[[-2.75,1.75],[2.75,1.75],[-2.75,.62],[2.75,.62],[0,1.8]];
// t: how hard (0..1), s: side of this kick, k: which kick, u: how many times this kind came before, body: what the wall is made of
const MAKE={
 o:(t,s,k)=>({ball:at(s*[0,14,24][k],14+k*1.5),empty:1}),
 t:(t,s,k,u)=>{const r=mix(.92,.56,t),pick=u===0?[[0,1,2,3],[0,3],[1,2]][k]:[[0,3,4],[1,2],[s>0?0:1]][k];return {ball:at(s*[4,17,26][k],15+k*1.4+3*t),empty:1,sheet:pick.map(i=>({x:HOLES[i][0],y:HOLES[i][1],r}))}},
 s:(t,s,k)=>({ball:at(s*[6,22,34][k],17+k*1.2+2*t)}),
 d:(t,s,k,u,man)=>{const ball=at(s*[5,18,29][k],17+k*1.3),n=3+(u>0);return {ball,empty:u===0,men:row(ball,s*-.3,6.5+k,n,0,{sp:.62,man})}},
 r:(t,s,k)=>{const ball=at(s*[3,20,31][k],16+k*1.3+3*t),d=.5,hx=mix(ball[0],s*[0,-2,-1.4][k],d),hz=ball[2]*(1-d),l=Math.hypot(ball[0],ball[2]);return {ball,empty:t<.9||k!==2,slow:1,ring:{x:hx,y:[1.5,1.7,1.9][k],z:hz,r:mix(1.0,.78,t),nx:ball[0]/l,nz:ball[2]/l}}},
 v:(t,s,k)=>{const ball=at(s*[44,52,58][k],20+k*1.4);return {ball,men:t<.1?[]:row(ball,s*2.6,9.15,1+Math.round(t*1.6),0)}},
 h:(t,s,k)=>({ball:at(s*[2,16,26][k],36+k*3.5),empty:1,long:1}),
 c:(t,s,k)=>{const ball=at(s*[50,57,62][k],22+k*1.6),z=[6.4,7.4,6][k],x=-s*[.4,1.3,0][k];return {ball,mate:{x,z,r:mix(1.05,.6,t)},men:t<.12?[]:[{x:x+s*2.4,z:z+1.5},{x:x-s*1.8,z:z-1.7},{x:x+s*3.2,z:z-.8}].slice(0,1+Math.round(t*2))}},
 w:(t,s,k)=>{const ball=at(s*[9,21,31][k],18.5+k*1.1+2*t);return {ball,wall:[Math.min(4,2+Math.round(t*2.4)),9.15,s]}},
 j:(t,s,k)=>{const ball=at(s*[3,15,26][k],18+k+1.5*t),n=4+Math.round(t);return {ball,men:row(ball,s*-.2,9.15,n,0,{man:{jump:.62}}),low:1}},
 k:(t,s,k)=>({ball:at(s*[2,18,29][k],21+k*1.5),out:mix(5,6.8,t)}),
 m:(t,s,k)=>{const ball=at(s*[4,16,28][k],18.5+k*1.2);return {ball,men:walk(row(ball,0,9.15,3+Math.round(t)),ball,mix(2.1,1.7,t),mix(3.6,2.7,t),k*.3)}},
 f:(t,s,k)=>{const ball=at(s*[6,20,31][k],27+k*2+2*t);return {ball,wall:[1+Math.round(t*2),9.15,s],long:1,slow:1}},
 g:(t,s,k)=>{const ball=at(s*[3,14,25][k],18+k*1.2),w=mix(1.75,1.35,t),tx=-s*[1.6,2,2.2][k],a=2+Math.round(t);return {ball,men:[...row(ball,tx,9.15,a,-(w/2+a*.25)),...row(ball,tx,9.15,a,w/2+a*.25)]}},
 q:(t,s,k)=>({ball:[s*[24,25.5,27][k],.11,[4.5,3.2,2.4][k]],swing:1,slow:1}),
 n:(t,s,k)=>{const ball=at(s*[8,24,35][k],11.4+k*.9),n=4+Math.round(t);return {ball,men:Array.from({length:n},(_,i)=>({x:(i-(n-1)/2)*(4.6/(n-1)),z:.55})),home:-.02,near:1}},
 a:(t,s,k)=>({ball:at(s*[5,19,30][k],19+k*1.2+2*t),wall:t>.6?[2,9.15,s]:0,giant:1}),
 i:(t,s,k,u)=>({ball:at(s*[4,17,28][k],19+k*1.3),wall:u?[2,9.15,s]:0,wind:[(k===1?-1:1)*(4.5+u*2.5),0]}),
 b:(t,s,k)=>{const ball=at(s*[4,18,28][k],21+k*1.2),n=2+Math.round(t);return {ball,men:[...row(ball,s*1.7,7.5,n,0),...row(ball,-s*1.9,12.5,n,0)]}}};
const X=[[],[],'gjt','',[],'dqr','','mhc','','ktr'],BOSS=['swv','wks','wgf','wjv','iwf','kdm','wav','mjw','wgn','kjg'];
const seen={},USE=ROAD.join('').split('').map(c=>{const u=seen[c]||0;seen[c]=u+1;return u});
export const kindOf=i=>ROAD[Math.floor(i/10)][i%10];
// two goals open the next level. After three rounds without them the level gets easier, and easier again after each more
export const PASS=2,easeOf=(p,i)=>{const n=p.tries&&p.tries[i]||0;return n<3?0:Math.min(3,n-2)};
export function level(i,age='U12',ranked=false,miss=0,kick=0,ease=0){
 if(ranked)return classic(i,age,ranked,miss);
 const n=i+1,r=Math.floor(i/10),c=ROAD[r][i%10],u=USE[i],boss=bosses[n],aid=Math.max(0,2-groups.indexOf(age))+Math.min(2,miss),place=PLACE[r];
 const t=Math.min(1,i/99)*[1,.5,.25,0][ease],kind=boss?BOSS[r][kick]:c==='x'?X[r][kick]:c,s=(i%2?-1:1)*(kick===1?-1:1);
 const man=place==='snow'?{k:'snow',r:.34,h:1.7}:place==='beach'?{k:'beach',r:.4,h:1.5}:{k:'dummy',r:.2,h:1.8};
 const m=MAKE[kind](t,s,kick,c==='x'||boss?2:u,man),e=Math.max(0,Math.min(1,.02+.48*t+(boss&&!ease?.12:0)-aid*.085));
 const keeper={react:.36-.12*e,reach:.45+.31*e,read:.30+.48*e,track:.4+.38*e,quick:.58+.24*e,early:.24+.11*e};
 if(m.slow){keeper.react+=.10;keeper.reach-=.10;keeper.quick*=.82}
 if(m.giant){keeper.reach+=.12;keeper.react+=.10;keeper.quick*=.80;}
 if(ease){ // he reacts later, reaches less far and moves more slowly; the wall loses players, and hoops, holes and friends are easier to hit
  keeper.react+=.06*ease;keeper.reach-=.07*ease;keeper.quick*=1-.12*ease;keeper.read*=1-.12*ease;
  if(m.wall)m.wall=[Math.max(1,m.wall[0]-ease),m.wall[1],m.wall[2]];
  if(m.men&&kind!=='g'){const n=Math.max(1,m.men.length-ease);if(kind==='b')m.men=m.men.filter((_,q)=>q%2===0||ease<2);else m.men=m.men.slice(0,n)}
  if(m.sheet&&ease>1&&m.sheet.length<2)m.sheet=[...m.sheet,{...m.sheet[0],x:-m.sheet[0].x}];
  if(m.sheet)m.sheet=m.sheet.map(h=>({...h,r:Math.min(1.15,h.r+.17*ease)})); if(m.ring){m.ring.r+=.1*ease;m.empty=1} if(m.mate)m.mate.r+=.1*ease;
  if(m.wind)m.wind=[m.wind[0]*(1-.25*ease),0]; if(m.swing&&ease>1)m.empty=1; if(m.long){keeper.react+=.05*ease;keeper.reach-=.04*ease;if(ease>1)m.wall=0} }
 if(boss){ // each one has a weak spot
  if(r===1){keeper.read=.12;keeper.track=.1;keeper.early+=.12} if(r===2)keeper.react+=.09; if(r===4){keeper.reach+=.05;keeper.quick*=.85}
  if(r===7){keeper.read=.05;keeper.track=.12;keeper.react-=.03} }
 const colors=[0xef3754,0x8e44f8,0xff7426,0xe62641,0x00a28e,0x322784];
 return {index:i,n,r,kind,main:c,kick,boss,aid:aid+ease,ease,title:boss||NAMES[c][u%NAMES[c].length],tip:boss?BOSS_TIP[r]:KIND[c][1],how:KIND[kind],place,ball:m.ball,empty:!!m.empty,
  wallCount:m.wall?m.wall[0]:0,wallDist:m.wall?m.wall[1]:9.15,wallSide:m.wall?m.wall[2]:Math.sign(m.ball[0])||1,men:m.men||null,
  wind:m.wind||(place==='storm'?[(i%2?-1:1)*2.2*(1-.3*ease),0]:null),grav:place==='moon'?4.2:0,sheet:m.sheet||null,ring:m.ring||null,mate:m.mate||null,out:m.out||(boss&&r===5?3.2:0),home:m.home,swing:m.swing||0,long:m.long||0,low:m.low||0,giant:m.giant||0,near:m.near||0,
  shift:boss&&r===6?1.25*s:0,keeper,kit:{shirt:colors[i%6],socks:colors[i%6],shorts:0xffffff},kicks:3,guide:i<10||aid>0||ease?'full':i<40?'short':'none'};
}
// ---- Wall Rush and the Weekly Cup keep their own fifty walls
const F=[3,8,15,25,35,50];
export function classic(i,age='U12',ranked=false,miss=0){
 const n=i+1,r=F.findIndex(x=>n<=x),boss=[8,15,25,35,50].includes(n),aid=ranked?1:Math.max(0,2-groups.indexOf(age))+Math.min(2,miss);
 const raw=(i-3)/49,t=Math.max(0,Math.min(1,(raw>.42?.42+(raw-.42)*.3:raw)+(boss?.12:0)-aid*.085))*.6;
 const angle=(i<3?[0,-5,7][i]:n===50?0:((i*7)%13-6)*(1.4+r*.84))*D,dist=i<3?14+i:17.5+(r-1)*1.55+((i*3)%5)*.66;
 const ball=[Math.sin(angle)*dist,.11,Math.max(i<3?13:17.2,Math.cos(angle)*dist)],color=[0xef3754,0x8e44f8,0xff7426,0xe62641,0x00a28e,0x322784][i%6];
 return {index:i,n,r,kind:'w',main:'w',aid,title:'The wall',tip:KIND[r>1?'w':i<3?'o':'s'][1],place:['day','day','night',['day','sunset','night'][i%3],'sunset','night'][r],ball,empty:i<3,wallCount:Math.max(0,r-1),wallDist:9.15+(i%3-1)*.46,wallSide:Math.sign(ball[0])||1,
 keeper:{react:.34-.12*t,reach:.45+.33*t,read:.30+.5*t,track:.4+.4*t,quick:.58+.25*t,early:.24+.11*t},kit:{shirt:color,socks:color,shorts:0xffffff},kicks:3,guide:ranked?'short':i<8||aid>0?'full':'short'};
}
export const men=L=>L.men||layWall(L.ball,L.wallCount,L.wallDist,L.wallSide).players;
export const week=()=>Math.floor((Date.now()-345600000)/604800000);
export const weekly=(w,k)=>[8,15,25][k]+((w*5+k*3)%[7,10,10][k]);
