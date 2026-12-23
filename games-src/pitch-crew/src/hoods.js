// The city beyond the first block, with no drawing in it: where every neighbourhood stands, what is solid, who waits there and what they play.
// Facing +z is south, toward the lake, so west is -x. Four streets run north to south, three run across.
const {PI,sin,cos}=Math;
export const COL=[-170.6,-100.6,-30.6,27.3,97.3], ROW=[-113,-49,24,78];
export const CITY={x0:-170.2,x1:89,z0:-104.4,z1:77.6};
const col=i=>[COL[i]+9.6,i===1?-39.7:COL[i+1]-8], row=i=>[ROW[i]+8,i===2?78:ROW[i+1]-10];
const SK=['#f6cfae','#e8b48c','#c98d5e','#a36a40','#7a4a2c','#553220'],HC=['#17100c','#3a2215','#7a4522','#c98a3a','#e8c56a','#b03a24','#2f6fe0'];
const kit=(a,b,style,boots='#f4f7fb')=>({a,b,shorts:b==='#ffffff'?a:b,socks:a,style,boots});
// id, column, row, name, line under it, ground paint [base, ring, art, accent]
const D=[
 {id:'ken',c:0,r:1,name:'Kensington Market',tag:'Fruit, records and noise',pal:['#a08a7a','#2aa198','#e8483f','#ffc23a'],game:'collect',title:'Market Rush',how:'The crates tipped over! Dribble around and pick up all twelve fruits. Shoppers get in the way, so use SKILL.',info:'My mangoes are everywhere!',host:['Rosa',4,'curly',0,1],cap:['Dez',5,'flat',0,0],lvl:.0},
 {id:'chi',c:1,r:1,name:'Chinatown',tag:'Red lanterns over the court',pal:['#7d6d70','#c3262a','#ffc23a','#fff2d0'],game:'aim',title:'Lantern Strike',how:'Ten balls. Hold SHOOT, slide up to lift it, and let go. The high lanterns are worth more.',info:'Hit a lantern and it rings.',host:['Mei',0,'tail',0,1],cap:['Jun',1,'side',0,0],lvl:.05},
 {id:'ita',c:1,r:0,name:'Little Italy',tag:'Coffee, a fountain and a small-sided game',pal:['#b39a80','#2f7a4a','#f4f0e6','#c3322a'],game:'pass',title:'Piazza Keep It',how:'Point the stick at a friend and tap PASS. Do not let the chaser touch the ball.',info:'In the piazza the ball never stops.',host:['Gianni',1,'side',1,0],cap:['Bianca',0,'tail',2,1],lvl:.1},
 {id:'hig',c:0,r:0,name:'High Park',tag:'Tall maples round a grass pitch',pal:['#4f7f3c','#5f9447','#8fb35a','#ffc23a'],game:'free',title:'Park Free Kicks',how:'Ten free kicks over or around the wall. Hold SHOOT, slide to aim, slide up to lift it, and let go.',info:'The wall jumps, so be clever.',host:['Theo',3,'short',0,0],cap:['Amara',5,'curly',0,1],lvl:.12},
 {id:'nor',c:2,r:0,name:'North York',tag:'Turquoise tiles under the towers',pal:['#8b8f9c','#12a7a7','#0f4c81','#ffc23a'],game:'memory',title:'Follow the Tiles',how:'Watch which colours light up. Then pass to the players on those colours in the same order. Each round adds one more.',info:'Look up, remember, then pass.',host:['Nika',1,'tail',0,1],cap:['Arash',1,'side',0,0],lvl:.2},
 {id:'gre',c:3,r:0,name:'Greektown',tag:'White walls, blue domes',pal:['#c9c6c0','#1f62b5','#ffffff','#ffc23a'],game:'steal',title:'Win It Back',how:'Three of them pass it around you. Read the pass, step in and win the ball as often as you can.',info:'Without the ball, that is when you see a player.',host:['Eleni',2,'curly',1,1],cap:['Niko',1,'curly',0,0],lvl:.25},
 {id:'dis',c:1,r:2,name:'Distillery District',tag:'Old brick, cobbles and rolling barrels',pal:['#a5745f','#5c3a33','#d98a3a','#f4f0e6'],game:'barrels',title:'Barrel Run',how:'Dribble through the gates and time the rolling barrels. Touch one and you lose the ball.',info:'Watch the barrels, not your feet.',host:['Fergus',0,'short',5,0],cap:['Isla',0,'curly',5,1],lvl:.3},
 {id:'har',c:0,r:2,name:'Harbourfront',tag:'Boats, gulls and a wooden pier',pal:['#9a7a55','#17315f','#f4f0e6','#ff7a1a'],game:'land',title:'Boat Drop',how:'Ten balls. Hold SHOOT, slide up for more distance, and drop the ball into a boat. Far boats are worth more.',info:'If it floats, you can score in it.',host:['Captain Bo',3,'none',0,0],cap:['Marina',2,'tail',3,1],lvl:.35},
 {id:'bea',c:3,r:2,name:'The Beaches',tag:'Sand, boardwalk and a sprinter',pal:['#e2c48d','#1f8fb5','#f4f0e6','#ff5a4a'],game:'race',title:'Boardwalk Race',how:'Race me through the flags with the ball at your feet. Be first at the last one.',info:'I have not lost a race on this beach.',host:['Skye',5,'curly',0,1],cap:['Finn',0,'side',4,0],lvl:.4},
 {id:'blu',c:3,r:1,name:'Scarborough Bluffs',tag:'White cliffs above the lake',pal:['#7d9a55','#e9e1cd','#3f6b8f','#ff7a1a'],game:'hold',title:'Shield It',how:'Keep the ball inside the circle. More chasers join as time goes by. Turn, sprint and use SKILL.',info:'Up here it is you against the wind.',host:['Kofi',5,'flat',0,0],cap:['Priya',3,'tail',0,1],lvl:.5},
 {id:'tow',c:2,r:2,name:'Tower Square',tag:'The City Final is played here',pal:['#8f8a92','#17315f','#e8483f','#ffc23a'],game:null,cap:['The Mayor’s Six',2,'short',0,1],lvl:.65}];
const kits={ken:kit('#2aa198','#ffc23a','hoops'),chi:kit('#c3262a','#ffc23a','chev'),ita:kit('#2f7a4a','#ffffff','sash'),hig:kit('#6b8f2a','#2a1608','plain'),nor:kit('#12a7a7','#0f4c81','fade'),gre:kit('#1f62b5','#ffffff','stripes'),dis:kit('#7a3a22','#d98a3a','half'),har:kit('#17315f','#ff7a1a','hoops'),bea:kit('#ff5a4a','#ffe9b0','bolt'),blu:kit('#3f6b8f','#e9e1cd','sash'),tow:kit('#ffc23a','#17315f','bolt')};
export const BOXES=[],POSTS=[],HOODS=D.map((h,i)=>{ const [x0,x1]=col(h.c),[z0,z1]=row(h.r),wide=x1-x0>45,cz=(z0+z1)/2; const o={...h,i,x0,x1,z0,z1,wide,cx:(x0+x1)/2,cz,kit:kits[h.id]};
 o.p=[x0+(wide?12.5:10.5),cz]; o.m=h.game==='aim'?[x1-9.6,cz]:h.game==='land'?[x0+36,z1-3.2]:[x0+(wide?34.5:28.5),cz]; o.stop=[x0+1.6,cz+(h.id==='har'?-12:12.5)]; return o });
export const at=Object.fromEntries(HOODS.map(h=>[h.id,h]));
// ---- where buildings go: a row along the north side and one along the east side, each seen from both streets
export const BUILD=[]; const SIGN={ken:['SPICE ISLAND','VINTAGE','EMPANADAS','RECORDS','FRUIT & VEG','CHEESE'],chi:['DUMPLING HOUSE','TEA ROOM','LUCKY BAKERY','NOODLES','HERBS','BUBBLE TEA'],ita:['GELATO','CAFFE','PIZZERIA','CINEMA','BARBIERE','PASTICCERIA'],nor:['SAFFRON ICE CREAM','NAAN BAKERY','KABOB HOUSE','BOOKS','PISTACHIO','TEA HOUSE'],gre:['SOUVLAKI','BLUE DOME CAFE','OLIVES','BAKLAVA','FISH MARKET','YOGURT'],dis:['COPPER WORKS','CHOCOLATE','GALLERY','COOPERAGE','THE MILL','THEATRE'],har:['BOAT HOUSE','ICE CREAM','ART HANGAR','SAIL CLUB','FISH & CHIPS','LIGHTHOUSE'],bea:['SURF SHACK','LEMONADE','BIKE RENTAL','PANCAKES','KITES','SUNSCREEN'],blu:['CLIFF CAFE','TRAIL SHOP','HONEY FARM','LOOKOUT','BIRD HOUSE','BAKED GOODS'],tow:['TICKETS','CITY MUSEUM','NEWS','HOT CHOCOLATE','SKATES','RADIO 6']}; export const SIGNS=Object.values(SIGN).flat();
const STY={ken:[0,1,2],chi:[3,4,5],ita:[4,6,3],nor:[10,11],gre:[7,8],dis:[9],har:[2,9,8],bea:[1,8,0],blu:[6,4,8],tow:[10,11,5]};
HOODS.forEach((h,i)=>{ if(h.id==='hig')return; let k=i*7+3;const rnd=()=>{k=(k*16807)%2147483647;return k/2147483647},s=STY[h.id],T=h.id==='nor'?[20,34]:h.id==='tow'?[13,22]:h.id==='bea'||h.id==='blu'||h.id==='har'?[6.4,8.4]:[8.6,13]; for(let q=0;q<6;q++)rnd();
 const add=(x,z,ry,w,n)=>BUILD.push({hood:h.id,x,z,ry,w,h:T[0]+rnd()*(T[1]-T[0]),s:s[n%s.length],sign:SIGN[h.id][n%6],n}); let n=0;
 const N=Math.round((h.x1-h.x0)/12.8),w=(h.x1-h.x0)/N;for(let a=0;a<N;a++)add(h.x0+(a+.5)*w,h.z0,0,w-.25,n++); BOXES.push([h.cx,h.z0-4,(h.x1-h.x0)/2,4,60]);
 if(h.id==='blu'){BOXES.push([h.x1+3,h.cz,4,(h.z1-h.z0)/2+10,60]);return} if(h.id==='chi')return; // the old block's backs close Chinatown
 const M=Math.round((h.z1-h.z0)/12.8),v=(h.z1-h.z0)/M;for(let a=0;a<M;a++)add(h.x1,h.z0+(a+.5)*v,-PI/2,v-.25,n++); BOXES.push([h.x1+4,h.cz,4,(h.z1-h.z0)/2,60]) });
// the first block's own buildings
BOXES.push([23.3,-15.2,4.95,26.4,60],[0,-43.4,20.4,5.6,60],[-35.6,-14.2,4,27.2,60]);
// ---- the pitches: the same cage as Juno's, a gate on the north side
export const PW=5.5,PL=9; for(const h of HOODS){const [x,z]=h.p;BOXES.push([x-PW-.05,z,.15,PL+.2,4],[x+PW+.05,z,.15,PL+.2,4],[x,z+PL+.05,PW+.2,.15,4],[x-(1.1+(PW-1.1)/2),z-PL-.05,(PW-1.1)/2,.15,4],[x+1.1+(PW-1.1)/2,z-PL-.05,(PW-1.1)/2,.15,4])}
// ---- props that stop you: [x, z] from the middle of the mission ground
const box=(id,l)=>l.map(([x,z,a,b,h])=>{const q=[at[id].m[0]+x,at[id].m[1]+z,a,b,h];BOXES.push(q);return q}),post=(id,l)=>l.map(([x,z,r,h])=>{const q=[at[id].m[0]+x,at[id].m[1]+z,r,h];POSTS.push(q);return q});
export const PROP={stalls:box('ken',[[-6,-7,1.7,.8,1.1],[3.2,-8.4,1.7,.8,1.1],[7.6,-1.2,.8,1.7,1.1],[-7.4,3.0,.8,1.7,1.1],[1.4,8.4,1.7,.8,1.1],[0,0,1.3,1.3,1.1]]),tables:post('ita',[[-10,-13,.6,.9],[-6,-15.5,.6,.9],[8,-14.5,.6,.9],[11.5,-11,.6,.9],[11,12,.6,.9],[7,15,.6,.9]]),fountain:post('ita',[[-4.5,15.2,2.6,.7]]),stacks:box('dis',[[-9.8,-15,1.6,1.1,2],[11,15,1.6,1.1,2],[12.6,-6,1.0,1.4,2]]),still:post('dis',[[-9.5,15,1.7,4]]),pond:post('hig',[[10.5,14,4.6,.4]]),picnic:box('hig',[[-9,15.5,1.1,.8,.8],[11,-14.5,1.1,.8,.8]]),dome:post('gre',[[10.8,-15,2.4,6],[-10.6,16,.9,3]]),guard:box('bea',[[11.4,8,1.1,1.1,4]]),umbrellas:post('bea',[[-9,-13,.2,2],[8.5,-15,.2,2],[12.8,-5,.2,2]]),rocks:post('blu',[[11.5,-15,1.5,2],[12.4,15,1.9,2],[-9,19,1.2,1.4]]),tower:post('tow',[[1.8,3,4.2,60]]),
 light:post('har',[[11,-34,1.9,14]]),crates:box('har',[[-3,-22,2.6,1.2,2.6],[9,-20,2.6,1.2,2.6]])};
// street trees on every plaza's edge, and plenty in the park
export const TREES={}; for(const h of HOODS){ const l=[]; if(h.id==='hig'){let k=77;const r=()=>{k=(k*16807)%2147483647;return k/2147483647};for(let t=0;t<900&&l.length<27;t++){const x=h.x0-1+r()*(h.x1-h.x0+8),z=h.z0-4+r()*(h.z1-h.z0+4);if(Math.abs(x-h.p[0])<8.5&&Math.abs(z-h.p[1])<13)continue;if(Math.hypot(x-h.m[0],z-h.m[1])<13.5&&!(l.length<3))continue;if(Math.hypot(x-h.stop[0],z-h.stop[1])<4||Math.hypot(x-h.m[0]-10.5,z-h.m[1]-14)<6.5)continue;if(Math.hypot(x-h.m[0],z-h.m[1])<5||l.some(q=>Math.hypot(q[0]-x,q[1]-z)<4.6))continue;l.push([x,z,1.15+r()*.55,0])}} else if(h.id!=='bea'&&h.id!=='har')for(const z of [h.z0+5,h.cz-1,h.z1-4])l.push([h.x0+1.4,z,1.0+.1*((z*7|0)%3),0]); if(h.id==='blu')l.push([h.m[0]-6,h.z0+4,1.2,0],[h.m[0]+3,h.z1-3,1.3,0]); TREES[h.id]=l;for(const [x,z] of l)POSTS.push([x,z,h.id==='hig'?.38:.5,3]) }
POSTS.push([-20,-20,.4,3],[-20,-1,.4,3]);
export const LAMPS=[]; for(const h of HOODS)for(const [x,z] of [[h.x0+.8,h.z0+11],[h.x0+.8,h.z1-4.4],[h.p[0]+8.4,h.z1-1.4],[h.x1-3,h.z1-1.4]]){LAMPS.push([x,z,h.id]);POSTS.push([x,z,.12,5])}
export const CARS=[[-165.8,-30,0,'#e8483f'],[-165.8,40,0,'#f4f0e6'],[-95.8,-75,0,'#1f8fb5'],[-95.8,48,0,'#ffc23a'],[32.1,-80,0,'#2f7a5a'],[32.1,-22,0,'#17315f'],[32.1,60,0,'#e8483f'],[-140,19,1,'#23406f'],[-65,-54,1,'#c3322a'],[60,19,1,'#f4f0e6'],[-128,-54,1,'#ffc23a'],[5,-54.4,1,'#1f8fb5'],[64,-54,1,'#7b4dff']]; for(const [x,z,s] of CARS)BOXES.push([x,z,s?2.2:.95,s?.95:2.2,1.4]);
// the streetcar is solid too, and always lets a child pass
export const TRAM=[-25.6,-999,1.25,6.65,3.4]; BOXES.push(TRAM);
// ---- who stands where
export const PEOPLE={}; for(const h of HOODS){ const [px,pz]=h.p,[mx,mz]=h.m; const L=(q,o)=>({skin:SK[q[1]],hair:q[2],hairColor:HC[q[3]],girl:q[4]||undefined,...h.kit,band:q[2]==='tail'?h.kit.b:undefined,name:q[0],...o});
 PEOPLE[h.id+'c']={id:200+h.i,hood:h.id,name:h.cap[0],x:px+2.1,z:pz-PL-1.6,yaw:PI,ring:[px,pz-PL-1.9],kind:'c-'+h.id,look:L(h.cap,{number:10,scale:1.05})}; if(!h.game)continue;
 const far=h.game==='aim'?[-4.6,-8.6]:h.game==='land'?[-7.6,-2.4]:[0,h.game==='race'?-12.6:-10.6]; const x=mx+far[0],z=mz+far[1]; PEOPLE[h.id]={id:100+h.i,hood:h.id,name:h.host[0],x:x+1.6,z:z-.9,yaw:PI,ring:[x,z],kind:h.id,look:L(h.host,{number:h.i+1,style:'plain',shorts:'#17151d'})} }
// two more games in every neighbourhood: [id, kind, title, one line, how, host [name, skin, hair, colour, girl], look of its things]
export const MORE=[
 ['ken2','pins','Can Alley','Empty cans, full noise.','Three racks of cans, two balls for each. Hold SHOOT, slide to aim, let go and knock them all down.',['Paloma',2,'curly',0,1],'can'],
 ['ken3','deliver','Mango Express','A friend is waiting for these mangoes!','Dribble along the beams of light before the time runs out. Defenders wait on the way, so use SKILL.',['Tariq',4,'short',0,0]],
 ['chi2','paint','Dragon Floor','The dragon lost its colours.','Dribble over every square to paint it. A defender hunts the ball: turn away, or beat him with SKILL.',['Lian',0,'tail',0,1],'#ffc23a'],
 ['chi3','keepy','Lucky Touches','Eight is lucky. Can you do more?','Tap TOUCH when the shrinking ring meets the white one. Three drops and it is over.',['Bao',1,'flat',0,0]],
 ['ita2','deliver','Pizza Run','Hot pizza! Run!','Dribble along the beams of light before the time runs out. Defenders wait on the way, so use SKILL.',['Luca',0,'curly',1,0]],
 ['ita3','light','Stop at Red','On this street even footballers wait.','Run to the line and back with the ball. On RED tap STOP to put your foot on it, or you go back.',['Sofia',1,'tail',1,1]],
 ['hig2','cross','Cross and Finish','A good cross needs a good finisher.','Run to the ring where the cross comes down. Tap SHOOT when the ring closes, and use the stick to pick a side.',['Wren',0,'short',3,1]],
 ['hig3','pins','Pumpkin Bowling','It is pumpkin season!','Three racks of pumpkins, two balls for each. Hold SHOOT, slide to aim, let go.',['Otis',5,'curly',0,0],'pumpkin'],
 ['nor2','keepy','Tower Touches','Do not look at the towers. Look at the ball.','Tap TOUCH when the shrinking ring meets the white one. Three drops and it is over.',['Shirin',1,'curly',0,1]],
 ['nor3','paint','Tile Painter','Turquoise, every single square.','Dribble over every square to paint it. A defender hunts the ball: turn away, or beat him with SKILL.',['Kaveh',2,'short',0,0],'#12c7c7'],
 ['gre2','saves','Last Line','Somebody has to stand in goal.','Move left and right to stop the shots. The ring shows where the ball is going. DIVE reaches farther.',['Yanni',1,'flat',0,0]],
 ['gre3','pins','Column Crash','Do not tell my grandmother.','Three racks of little columns, two balls for each. Hold SHOOT, slide to aim, let go.',['Thalia',0,'curly',1,1],'column'],
 ['dis2','light','Night Watchman','The watchman sees everything that moves.','Run to the line and back with the ball. On RED tap STOP to put your foot on it, or you go back.',['Angus',0,'side',5,0]],
 ['dis3','deliver','Chocolate Run','It melts, so be quick.','Dribble along the beams of light before the time runs out. Defenders wait on the way, so use SKILL.',['Nora',3,'tail',0,1]],
 ['har2','solo','Dock One-on-One','Just you, a defender and the keeper.','Six attacks. Beat the defender with SKILL or SPRINT, then hold SHOOT to aim and let go.',['Jonah',4,'none',0,0]],
 ['har3','saves','Dock Keeper','Nothing gets past the dock.','Move left and right to stop the shots. The ring shows where the ball is going. DIVE reaches farther.',['Odile',0,'side',4,1]],
 ['bea2','keepy','Beach Touches','Sand under your feet, ball in the air.','Tap TOUCH when the shrinking ring meets the white one. Three drops and it is over.',['Kai',2,'curly',3,0]],
 ['bea3','light','Lifeguard Says','When the flag is red, nobody moves.','Run to the line and back with the ball. On RED tap STOP to put your foot on it, or you go back.',['Summer',1,'tail',4,1]],
 ['blu2','saves','Wind Wall','The wind bends every shot up here.','Move left and right to stop the shots. The ring shows where the ball is going. DIVE reaches farther.',['Idris',5,'short',0,0]],
 ['blu3','deliver','Cliff Run','From the cliffs to the city.','Dribble along the beams of light before the time runs out. Defenders wait on the way, so use SKILL.',['Maple',3,'curly',5,1]]];
// open ground for the extra games; Chinatown's and the harbour's main ground is by a wall or the water
const GROUND={chi:[-60,-13.5],har:[-127,63.4]}; for(const [id,kind,,,,host,art] of MORE){ const h=at[id.slice(0,3)],n=id[3],g=GROUND[h.id]||h.m; const L=(q,o)=>({skin:SK[q[1]],hair:q[2],hairColor:HC[q[3]],girl:q[4]||undefined,...h.kit,band:q[2]==='tail'?h.kit.b:undefined,name:q[0],...o});
 const RP={chi:[[-61,2.6],[-67.6,-13.5]],har:[[-137.4,63.4],[-130.5,56.6]]}[h.id]||[[h.m[0]+(h.wide?2:1),h.m[1]+12.2],[h.p[0]+(h.wide?10.6:8.6),h.m[1]+1]],[x,z]=RP[n-2];
 PEOPLE[id]={id:300+h.i*2+(n-2),hood:h.id,name:host[0],x:x+1.6,z:z+(n==='2'?.9:-.9),yaw:n==='2'?0:PI,ring:[x,z],kind:id,look:L(host,{number:h.i+11,style:'plain',shorts:'#17151d'})} }
// the way a delivery can go: out to the street, along it, and into another neighbourhood's stop
export const routes=h=>{ const X=c=>COL[c]+4.8,out=[],low=h.r===2,zs=h.r===0?-54:19,ze=low?h.z0+5:h.z1-4.6;for(const o of HOODS){if(o===h)continue;const same=o.c===h.c&&Math.abs(o.r-h.r)===1,next=o.r===h.r&&Math.abs(o.c-h.c)===1;if(!same&&!next)continue;
 const P=!low&&o.c>h.c?[[h.m[0]+4,h.z1-1.5]]:[[h.p[0]+8.6,ze],[h.x0+1.8,ze]];if(same)P.push([X(h.c),(h.z0+h.z1+o.z0+o.z1)/4]);else{if(low||o.c<h.c)P.push([X(h.c),zs]);P.push([X(o.c),zs])}P.push(o.stop);out.push({to:o,P})}return out };
// ---- what each game needs to know; stars: what one, two and three cost
const ring=(m,l)=>l.map(([x,z,a])=>({x:m[0]+x,z:m[1]+z,a}));
export const SPEC={ ken:{type:'collect',c:at.ken.m,start:[0,-9.6,0],items:[[-9,-9],[-1.6,-6.2],[8.6,-8],[10.4,3],[4.6,3.4],[-3.6,4.4],[-10,-1.6],[-10.6,8],[-3,10.4],[6.4,9.4],[3.4,-3.4],[-4,-2.6]],guards:[[0,-4.4],[6,6.4],[-7,6.2]],stars:[70,40,30]},
 chi:{type:'aim',wall:{x:at.chi.x1-.35,z:at.chi.cz,h:5.6},bull:[[0,1.5,.56],[-3.4,1.7,.52],[3.4,1.7,.52],[-5.4,2.3,.5],[5.4,2.3,.5],[-1.8,2.9,.48],[1.8,2.9,.48],[0,3.5,.46],[-4,3.5,.46],[4,3.5,.46]],lantern:1,stars:[4,8,12]},
 ita:{type:'pass',c:[...at.ita.m,6.2],stars:[5,10,16]},
 hig:{type:'free',c:at.hig.p,stars:[2,4,7]},
 nor:{type:'memory',c:at.nor.m,tiles:[[0,-4.6],[4.6,0],[0,4.6],[-4.6,0]],stars:[2,4,6]},
 gre:{type:'steal',c:[...at.gre.m,6.6],stars:[1,3,6]},
 dis:{type:'gates',barrels:[[-4,-6.4,1,0,4.6,2.6],[5,-1.6,1,0,4.6,3.0],[-4.4,3.2,1,0,4.4,3.4],[3.6,8.2,1,0,5,3.0]],guards:[],start:[-9.6,-9.6,PI/2],path:ring(at.dis.m,[[-5.5,-10,PI/2],[4,-9.4,1.9],[7.8,-4.6,-.5],[0,-3.9,-PI/2],[-7.4,.6,.5],[0,1.2,PI/2],[8.4,4.6,0],[.4,5.8,-PI/2],[-6.4,8.6,1.0],[2,11.2,PI/2]]),stars:[60,34,26]},
 har:{type:'land',c:at.har.m,edge:at.har.z1,boats:[[-4,6.6,1.15,1,.9],[3.5,10,1.15,2,1.2],[0,14.2,1.2,3,.8]],stars:[4,9,15]},
 bea:{type:'race',start:[-9.5,-10.4,PI/2],path:ring(at.bea.m,[[-3,-9.6,PI/2],[4.4,-9.0,1.8],[9,-2.6,0],[6,4.4,-.7],[-.6,8.6,-1.2],[-8.2,9.6,-PI/2],[-9.6,3.4,PI],[-3.6,-1.2,2.3],[3.4,-3.6,PI/2],[4,2.4,-.6],[-2.6,4.6,-1.4]]),run:4.15,stars:[0,0,0]},
 blu:{type:'hold',c:[...at.blu.m,6.8],stars:[7,16,28]} };
// how hard each captain plays
export const RIVALS=Object.fromEntries(HOODS.map(h=>[h.id,{id:h.id,name:h.cap[0],stars:3,sp:.86+.12*h.lvl,think:.62-.30*h.lvl,tackle:.24+.34*h.lvl,aim:.34+.34*h.lvl,gk:.46+.42*h.lvl,press:.68+.34*h.lvl}]));
export const STICKERS=HOODS.flatMap(h=>[[h.x1-2.2,h.z0+(h.id==='hig'?6:2.2)],[h.p[0]-7.4,h.p[1]+9.6]]);
// which neighbourhood is this? the streets belong to the nearest one
export const hoodAt=(x,z)=>{ if(x>-30.6&&x<27.3&&z>-49&&z<19)return null; let b=null,d=1e9;for(const h of HOODS){const q=Math.hypot(Math.max(h.x0-x,0,x-h.x1),Math.max(h.z0-z,0,z-h.z1));if(q<d){d=q;b=h}} return b };
for(const [id,type,,,,,art] of MORE){const h=at[id.slice(0,3)],c=GROUND[h.id]||h.m;SPEC[id]={type,art,hood:h.id,c,stars:{pins:[12,20,32],deliver:null,paint:[45,70,90],keepy:[10,26,45],light:[70,48,34],cross:[2,4,6],solo:[1,3,5],saves:[4,7,10]}[type]};if(['saves','cross','solo'].includes(type))SPEC[id].c=h.p;if(type==='pins'&&h.id==='ken')SPEC[id].c=[-137.4,-22.5]}
