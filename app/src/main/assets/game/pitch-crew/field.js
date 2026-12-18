'use strict';
const patches=(()=>{
 let g=1.61803398875,V=[],polys=[];
 for(let i of [-1,1])for(let j of [-1,1])V.push([0,i,g*j],[g*j,0,i],[i,g*j,0]);
 const near=(a,b)=>a!==b&&Math.hypot(...a.map((v,i)=>v-b[i]))<2.1;
 const edge=(a,b)=>{let q=a.map((v,i)=>2*v+b[i]),d=Math.hypot(...q);return q.map(v=>v/d)};
 for(let a of V){
  let r=V.filter(b=>near(a,b)),ring=[r.shift()];
  while(r.length)ring.push(...r.splice(r.findIndex(v=>near(v,ring.at(-1))),1));
  polys.push([ring.map(b=>edge(a,b)),ink]);
  for(let i=0;i<5;i++){
   let b=ring[i],c=ring[(i+1)%5];if(V.indexOf(a)>min(V.indexOf(b),V.indexOf(c)))continue;
   polys.push([[edge(a,b),edge(b,a),edge(b,c),edge(c,b),edge(c,a),edge(a,c)],snow])
  }
 }
 return polys
})();
function soccerBall(x,y,z,r,t){
 enter(x,y,z,r,t*.32);let u=cos(t),v=sin(t);
 for(let [poly,col] of patches){
  let k=0,l=0;
  let q=poly.map(([a,b,c])=>{let h=b*u+c*v;k+=h;l+=a;return vtx(a,h,c*u-b*v)});
  face(q,col,.93+.24*k/q.length-.1*l/q.length)
 }
 exit()
}
// Local coordinates in avatar units. Timing in seconds, rotation in radians.
// time, ankle XYZ, toe-down pitch, pelvis XYZ, hip turn, chest turn, lean, side tilt, arm spread
const strikeKeys=[
 [0,    .26,.155,  0,   0,    0,1.098, 0,     0,    0,   0,  0,   0],
 [.070, .34,.61, -.55, 1.52,-.04,1.05,-.115, .31, -.22,.08,.05,.48],
 [PLANT,.42,1.01,-.98, 2.60,-.09,1.04,-.12,  .52, -.46,.14,.09,.92],
 [.157, .49,1.14,-.92, 2.71,-.11,1.03,-.08,  .45, -.43,.18,.12,1],
 [.187, .54,.76, -.65, 2.22,-.10,1.04,-.05,  .32, -.32,.23,.15,1],
 [.216, .53,.404,-.11, 1.31,-.06,1.09,-.01,  .18, -.14,.28,.16,.96],
 [IMPACT,...strikeAnkle,strikePitch,-.025,1.116,0,.10,.02,.29,.15,.88],
 [.264, .43,.61,  .87, .49,  .01,1.108,.055,-.155,.20,.30,.16,.79],
 [.31,  .25,1.07,1.15, .09,  .04,1.11,.129,-.39, .38,.27,.15,.69],
 [.359, .075,1.26,1.19,-.18,  .05,1.12,.16, -.51, .42,.23,.12,.62],
 [.415, .107,1.04,1.10,-.16,  .04,1.11,.16, -.43, .36,.18,.09,.51],
 [.5,   .25,.37, .72,-.08,  .02,1.058,.11,-.21,.17,.09,.04,.3],
 [FINISH,.26,.155,0,0,0,1.098,0,0,0,0,0,0]
];
// Hermite interpolation preserves the speed through contact, with flat extrema.
function sampleStrike(t){
 let i=0;while(i<strikeKeys.length-2&&strikeKeys[i+1][0]<t)i++;
 const a=strikeKeys[i],b=strikeKeys[i+1],dt=b[0]-a[0],u=clamp((t-a[0])/dt);
 function tangent(i,j){
  if(i===0||i===strikeKeys.length-1)return 0;
  let l=strikeKeys[i-1],c=strikeKeys[i],r=strikeKeys[i+1];
  let x=(c[j]-l[j])/(c[0]-l[0]),y=(r[j]-c[j])/(r[0]-c[0]);
  return x*y<=0?0:2*x*y/(x+y)
 }
 return a.map((v,j)=>mix(v,b[j],u*u*(3-2*u))+dt*u*(1-u)*((1-u)*tangent(i,j)-u*tangent(i+1,j)))
}
// Two rigid links, forward knee pole, small outward bend. Keep the planted ankle fixed.
function legChain(hip,ankle,pole){
 let d=ankle.map((v,i)=>v-hip[i]),len=Math.hypot(...d),axis=d.map(v=>v/len);
 let proj=axis.reduce((s,v,i)=>s+v*pole[i],0),bend=pole.map((v,i)=>v-proj*axis[i]);
 let h=Math.sqrt(max(0,.51**2-(len/2)**2))/Math.hypot(...bend);
 return hip.map((v,i)=>v+d[i]/2+bend[i]*h)
}
function playerRig(p){
 const k=p.strike,t=k?.time||0,side=k?.side||1;
 const [,sx,sy,sz,angle,hx,hy,hz,pelvis,chest,lean,tilt,spread]=sampleStrike(t);
 const w=sin(p.stride)*p.motion*(1-smoothStep(t/.085));
 const stance=smoothStep(t/PLANT)*(1-smoothStep((t-.397)/.203));
 const center=[side*hx,hy,hz],legs=[];
 for(let j of [-1,1]){
  const swing=j===side;
  let hip=[center[0]+j*.235*cos(pelvis),hy+(swing?.042:-.042)*spread,hz-side*j*.235*sin(pelvis)];
  let f=w*j*.397+(j===1?.43*sin((p.kick||0)/.31*pi):0);
  let ankle=swing?[side*sx,sy+abs(f)*.47,sz+f]:
    [j*mix(.26,.298,stance),.155+abs(f)*.47+.159*sin(pi*smoothStep(t/PLANT)),.345*stance+f];
  let knee=legChain(hip,ankle,[j*(swing?.14:.065),-.05,1]);
  legs.push({hip,knee,ankle,pitch:swing?angle:0,side:j})
 }
 return {center,legs,turn:side*pelvis,yaw:side*chest,lean,roll:side*tilt,spread,side,w}
}
function boot(leg,col,trim){
 const [x,y,z]=leg.ankle,a=leg.pitch,c=cos(a),s=sin(a);
 enter(x,y,z);
 // Taper the toe so the ball meets the laces, and rotate the sole about the ankle.
 let rings=[[-.148,.145,.097],[.052,.176,.124],[.185,.171,.096],[bootTop[1],.145,bootTop[0]],[.354,.096,-.012]];
 const at=(x,y,z)=>vtx(x,y*c-z*s,y*s+z*c);
 for(let layer=0;layer<2;layer++){
  let prev;
  rings.forEach(([z,w,h],i)=>{
   let low=-.155+(i===4?.066:i===3?.021:0),mid=low+.049;
   let lo=layer?low:mid,hi=layer?mid:h;
   let v=[at(-w,lo,z),at(w,lo,z),at(w,hi,z),at(-w,hi,z)],color=layer?trim:col;
   if(i===0||i===rings.length-1)face(v,color,.92);
   if(prev)for(let j=0;j<4;j++){
    let n=(j+1)%4;
    face([prev[j],prev[n],v[n],v[j]],color,[.7,.87,1.16,.98][j])
   }
   prev=v
  })
 }
 for(let i=0;i<3;i++){
  let z=.079+.048*i,h=.13-.21*(z-.052);
  box(0,h*c-z*s,h*s+z*c,.18,.014,.022,snow,0,a+.2)
 }
 exit()
}
// Keep the cross-section facing forward even when the shin passes through vertical.
function legMesh(a,b,rings){
 const [dx,dy,dz]=b.map((v,i)=>v-a[i]),L=Math.hypot(dx,dy,dz),m=Math.hypot(dy,dz);
 const right=[m/L,-dx*dy/(L*m),-dx*dz/(L*m)],front=[0,dz/m,-dy/m];
 let prev;
 for(const [u,w,depth,color] of rings){
  const center=a.map((v,i)=>mix(v,b[i],u));
  const ring=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,z])=>
   vtx(...center.map((v,i)=>v+x*w*right[i]+z*depth*front[i])));
  if(prev)for(let j=0;j<4;j++){
   const n=(j+1)%4;
   face([prev[j],prev[n],ring[n],ring[j]],color,[1,.76,.87,.94][j])
  }
  if(!prev||u===rings[rings.length-1][0])face(ring,color,.92);
  prev=ring
 }
}
function drawStriker(p,t,kit,short,skin,jump,home){
 const r=playerRig(p),[cx,cy,cz]=r.center;
 enter(p.x,(p.y||0)+(jump?.14*abs(sin(t*10)):0),p.z,BODY_SCALE,p.yaw);
 for(let leg of r.legs){
  const {hip,knee,ankle}=leg;
  legMesh(hip,knee,[[-.055,.193,.18,short],[.62,.179,.172,short],
    [.635,.151,.14,short],[1.09,.132,.124,skin]]);
  box(...knee,.269,.21,.251,skin);
  legMesh(knee,ankle,[[.06,.137,.127,snow],[.16,.139,.129,snow],
    [.26,.139,.129,kit],[.53,.13,.122,snow],[.98,.103,.091,snow]]);
  boot(leg,home&&hasAward(2)?gold:ink,home?'#48f8f4':'#ffde39')
 }
 box(cx,cy-.01,cz,.917,.217,.554,short,0,0,r.turn);
 enter(cx,cy,cz,1,r.yaw);
 const pos=(x,y,z)=>{
  y-=.94;
  let h=y*cos(r.roll)+x*sin(r.roll);
  return [x*cos(r.roll)-y*sin(r.roll),h*cos(r.lean)-z*sin(r.lean),h*sin(r.lean)+z*cos(r.lean)]
 };
 for(let j of [-1,1]){
  let f=r.w*j*.46,opposite=j===-r.side,e=r.spread;
  let shoulder=pos(.46*j,1.58,0);
  let elbow=pos(j*(.739+e*(opposite?.286:.19)),jump?1.82:1.23+e*(opposite?.346:.145),-f*.53+e*(opposite?.24:-.23));
  let hand=pos(j*(jump?1.14:p.keeper?1.07:.8+e*(opposite?.645:.44)),jump?2.34:p.keeper?1.57:.98+abs(f)*.44+e*(opposite?.55:.2),.12-f+e*(opposite?.36:-.59));
  bar3(shoulder,elbow,.337,kit);bar3(elbow,hand,.268,skin);
  box(...hand,.294,.292,.294,p.keeper?snow:skin)
 }
 const shirt=(x,y,z,w,h,d,col)=>box(...pos(x,y,z),w,h,d,col,r.roll,r.lean);
 shirt(0,1.302,0,.962,.811,.614,kit);shirt(0,1.665,0,1,.107,.647,home?'#39e8ff':snow);
 shirt(-.26,1.47,.318,.175,.2,.027,gold);
 const num=['111001001001001','111101111001111','111100111101111'][p.idx];
 for(let i=0;i<15;i++)if(num[i]==='1')shirt((i%3-1)*.121,1.508-floor(i/3)*.11,-.317,.123,.115,.029,snow);
 enter(...pos(0,2.17+.022*cos(t*3),0),1,-r.yaw*.76+.043*sin(t*2));
}

function footballer(p,t){
 let home=p.side===1,me=home&&!p.keeper&&!p.idx;
 let kit=p.keeper?(home?'#7727bd':'#ffc322'):home?suits[player.suit]:'#f0394a',short=p.keeper?ink:home?'#102e6e':'#7b1c43';
 let skin=skins[me?player.skin:(p.idx+(home?3:1))%5],hair=['#3c2530','#271a31','#8c4620','#ec9f2d'][me?0:p.idx+(home?1:0)];
 let jump=p.jump||match?.end&&match.win&&home&&!p.strike;
 if(p.onPitch){
  drawStriker(p,t,kit,short,skin,jump,home)
 }else{
  let w=sin(p.stride)*p.motion;
 let lift=jump?.14*abs(sin(t*10)):abs(w)*.095;
 enter(p.x,(p.y||0)+lift,p.z,.9,p.yaw);
 for(let j of [-1,1]){
  let f=w*j*.54,dy=abs(f)*.37;
  let knee=[.247*j,.57+dy*.54,.13+f*.52],footPos=[j*.26,.17+dy,f];
  bar3([j*.24,.94,0],knee,.416,short);bar3(knee,footPos,.32,snow);
  box(j*.26,.16+dy,f+.085,.41,.245,.594,home&&hasAward(2)?gold:ink);
  box(j*.26,.076+dy,f+.085,.421,.075,.603,home?'#48f8f4':'#ffde39');
  let elbow=[j*.76,jump?1.82:1.23,-f*.53],hand=[j*(p.keeper?1.07:.8),jump?2.34:p.keeper?1.57:.98+abs(f)*.45,.12-f];
  bar3([j*.48,1.58,0],elbow,.376,kit);bar3(elbow,hand,.293,skin);
  box(...hand,.32,.34,.32,p.keeper?snow:skin)
 }
 box(0,1.28,0,1,.924,.647,kit);box(0,1.69,0,1.04,.1,.69,home?'#39e8ff':snow);
 box(0,.87,0,1.01,.116,.66,short);
 box(-.26,1.47,.336,.175,.2,.03,gold);
 let nums=['111001001001001','111101111001111','111100111101111'];
 let num=nums[p.idx];for(let i=0;i<15;i++)if(num[i]==='1')box((i%3-1)*.121,1.508-floor(i/3)*.11,-.339,.124,.115,.034,snow);
 enter(0,2.17+.027*cos(t*3),0,1,.043*sin(t*2));
 }
 box(0,0,0,1.16,1,1.03,skin);
 box(0,.44,0,1.24,.34,1.115,hair);box(0,.182,-.428,1.205,.57,.345,hair);
 for(let j of [-1,1]){
  box(j*.556,.193,0,.124,.43,.84,hair);box(j*.247,-.027,.524,.11,.165,.043,ink);
  box(j*.228,.146,.525,.184,.051,.035,hair,.08*j)
 }
 box(0,-.221,.527,.236,.046,.025,'#863d35');box(-.245,.36,.415,.765,.291,.362,hair,.16);
 if(me||p.idx===1)box(-.181,.643,.062,.847,.24,.764,hair,.083);
 if(me&&(player.relics.length>=6||club.chapter>=10||hasAward(4))){
  tube(0,.774,0,.634,.2,gold,.67,8);
  for(let i=0;i<8;i++)box(.56*cos(i*pi/4),.95,.56*sin(i*pi/4),.156,.283,.15,gold)
 }
 exit();exit();if(p.onPitch)exit()
}
function pitchPoint(x,y,z){
 let {cx,hy,f,d,camX,camZ,s,c}=view,dz=z-camZ,t=d+c*dz-s*y;
 return [cx+(x-camX+view.pan*dz)*f/t,hy-(y*c+dz*s)*f/t,1/t]
}
function groundPoint(x,y){
 let v=view,h=(v.hy-y)/v.f,dz=h*v.d/max(.06,v.s-v.c*h);
 return {x:clamp(v.camX+(x-v.cx)*(v.d+dz*v.c)/v.f-v.pan*dz,-13.6,13.6),z:clamp(v.camZ+dz,-20,20)}
}
function pitchCamera(m,dt){
 let h=m.hero,b=m.ball,far=m.high,attack=m.owner?.side!==-1;
 let flightWeight=m.flight?.kind==='shot'?smoothStep((m.flight.time-.055)/.3):0;
 let tx=h.x+(b.x-h.x)*mix(.32,.66,flightWeight),tz=h.z+(b.z-h.z)*mix(.33,.71,flightWeight);
 m.cameraX=mix(m.cameraX,tx,min(1,dt*8));m.cameraZ=mix(m.cameraZ,tz,min(1,dt*8));
 let f=min(1.23*W,H*1.04),angle=far?.94:W>H?.49:.557;
 // Slide the camera to the striking side, keeping the shooter framed.
 const k=h.strike,focus=k&&!far?smoothStep(k.time/.217)*(1-smoothStep((k.time-.27)/.32)):0;
 const pan=focus*(k?.side||1)*.315;
 view={cx:W*.5,hy:H*(far?.54:attack?.614:.50),f,pan,d:(far?20:10.95-1.05*focus)*max(1,f/(H*.85)),s:sin(angle),c:cos(angle),camX:m.cameraX,camZ:m.cameraZ,field:true}
}
function groundLine(x,z,u,w,color='#e5ffea',width=.106){
 let a=point(x,0,z),b=point(u,0,w);
 if(a[2]<=0||b[2]<=0)return;
 line(B,...a.slice(0,2),...b.slice(0,2),max(1,view.f*(a[2]+b[2])*width/2),color)
}
function loop(x,z,r,col,width,ratio=1){
 for(let i=0;i<42;i++){
  let a=TA*i/42,b=TA*(i+1)/42;
  groundLine(x+r*cos(a),z+r*sin(a)*ratio,x+r*cos(b),z+r*sin(b)*ratio,col,width)
 }
}
function stadium(m,t){
 let y=point(0,0,24)[1],f=view.f;
 let skyColors=[['#177cff','#7be2ff','#fff9b7'],['#3059d9','#eca9a0','#fff59d'],['#0172ee','#67f8f5','#fffcd8'],['#3474bb','#a6deff','#ffffff'],['#11184b','#246c98','#48ebbc'],['#8635bb','#f97e8e','#ffeaac'],['#1360df','#9febff','#fff4b3'],['#181845','#453589','#f47bad']][m.n]||['#177cff','#7be2ff','#fff9b7'];
 rect(B,0,0,W,H,grad(B,0,max(1,y),...skyColors));
 if(m.n===4||m.n===7){for(let i=0;i<90;i++)ellipse(B,random(i)*W,random(i+110)*y,1.2,1.2,snow)}else for(let i=0;i<14;i++){
  let x=(random(i+28)*W+t*3)%(W+160)-80,z=y-111-random(i)*150;
  ellipse(B,x,z,56,10,'#ffffffa6');ellipse(B,x+7,z-5,28,15,'#ffffffa6')
 }
 for(let i=0;i<W/32+1;i++){
  let x=i*32,h=70+random(i)*99;
  rect(B,x,y-h,31,h,m.n===4||m.n===7?'#28477d':'#6dbde2');rect(B,x,y-h,6,h,'#90dafa');
  for(let j=0;j<6;j++)rect(B,x+10,y-h+8+j*11,16,3,'#9ae3ff')
 }
 let row=clamp(1.16*f*point(0,0,24)[2],11,29);
 rect(B,0,y-row*4.5,W,row*4.6,'#12385f');
 for(let i=0;i<4;i++){
  let a=y-row*(i+1.32);
  rect(B,0,a,W,row*.2,'#23548b');
  for(let j=0;j<W/(row*.62)+1;j++){
   let x=j*row*.62+(i%2)*row*.29,r=random(i*30+j),h=a+sin(t*3+46*r)*row*.08;
   rect(B,x,h-row*.42,row*.44,row*.43,['#ff455c','#fff5cf','#13bffa','#ffce25','#588ad1'][floor(5*r)]);
   rect(B,x+.022*row,h-row*.74,row*.36,row*.32,r>.4?'#ffd097':'#c4713f')
  }
 }
 for(let j of [-1,1]){
  let x=W*(.5+.384*j);rect(B,x,y-8.1*row,4,3.6*row,'#366296');
  rect(B,x-1.45*row,y-9*row,3*row,1.43*row,'#1f4970');
  for(let i=0;i<10;i++)rect(B,x+(-1.3+i%5*.55)*row,y+(-8.76+.53*floor(i/5))*row,.42*row,.42*row,'#fffee3')
 }
 for(let i=0;i<W/118+1;i++){
  rect(B,i*118,y-row,118,row,i%2?'#2162dc':'#082658');
  B.fillStyle=i%2?'#ffffff':'#baff50';B.font='1000 '+row*.68+'px Nunito, sans-serif';B.textAlign='center';B.fillText(i%2?'PITCH CREW':'KICKADEMY',i*118+59,y-row*.76+.52*row)
 }
 rect(B,0,y,W,H,'#008662');
 let near=max(-24,view.camZ-(view.d-1)/view.c);
 for(let i=0;i<16;i++){
  let z=24-i*3,end=max(near,z-3);if(z<=near)break;
  let q=[[-14,z],[14,z],[14,end],[-14,end]].flatMap(([x,v])=>point(x,0,v).slice(0,2));
  poly(B,q,i%2?'#23b663':'#30c66a')
 }
 for(let j of [-1,1]){
  groundLine(-LIMIT,j*21,LIMIT,j*21);groundLine(LIMIT*j,near,LIMIT*j,21);
  for(let [r,h] of [[8,14],[5.6,18]]){
   groundLine(-r,j*h,r,j*h);
   for(let k of [-r,r])groundLine(k,j*h,k,j*21)
  }
  groundLine(-.08,16*j,.08,16*j,snow,.24)
 }
 groundLine(-14,0,14,0);loop(0,0,4.55,'#e9fff0',.12);groundLine(-.12,0,.12,0,snow,.22);
 for(let j of [1,-1]){
  if(j===-1)continue;
  for(let i=-8;i<=8;i++)box(i*.455,1.42,j*22.33,.034,2.84,.034,'#b7e0f2');
  for(let i=0;i<7;i++)box(0,i*.445,j*22.33,7.35,.038,.039,'#c3eaf4');
  for(let k of [-POST,POST]){
   box(k,1.44,j*21,.178,2.94,.18,snow);box(k,2.86,j*21.68,.1,.1,1.5,snow);
   for(let i=0;i<7;i++)box(k,i*.44,j*21.7,.05,.042,1.39,snow)
  }
  box(0,2.9,j*21,7.49,.18,.17,snow)
 }
}
function badge(x,y,msg,color='#ffffff',bg='#0b235edb'){
 F.font='1000 13px Nunito, sans-serif';let w=F.measureText(msg).width+18;
 x=clamp(x,w/2+4,W-w/2-4);F.fillStyle=bg;F.beginPath();F.roundRect(x-w/2,y-13,w,25,9);F.fill();
 F.fillStyle=color;F.textAlign='center';F.fillText(msg,x,y+4)
}
function marker(obj,msg){
 let [x,y,k]=point(obj.x,1,obj.z);
 if(k>=0&&x>24&&x<W-24&&y>95&&y<H*.77)return;
 if(k<0){x=W/2;y=H}
 badge(clamp(x,51,W-51),clamp(y,115,H*.70),(x<24?'◀ ':y>H*.77?'▼ ':x>W-24?'▶ ':'▲ ')+msg, '#ffed67')
}
function drawPitch(m,t,dt){
 pitchCamera(m,dt);F.clearRect(0,0,W,H);stadium(m,t);
 let h=m.hero,b=m.ball;
 if(m.n===1)for(let i=m.progress;i<5;i++){
  let g=gates[i],on=i===m.progress,color=on?'#ffce12':'#f3ffff';
  for(let j of [-1,1]){
   let x=g.x+j*2.1;tube(x,.45,g.z,.33,.9,'#fc6c28',.06,7);
   box(x,1.16,g.z,.085,2.32,.085,color);box(x+j*.34,2.08,g.z,.69,.44,.09,color)
  }
  groundLine(g.x-2.1,g.z,g.x+2.1,g.z,color,on?.25:.12);
  if(on){let [x,y,d]=point(g.x,2.02,g.z);if(d>0&&y>97&&x>0&&x<W)badge(x,y,'Gate '+(i+1),ink,'#ffdc26');marker(g,'Gate')}
 }
 if(m.n===3&&m.progress<2){
  let x=m.progress?2.55:-2.55;
  for(let j=0;j<2;j++)for(let i=0;i<20;i++){
   let a=TA*i/20,r=j?.55:.86;
   box(x+r*sin(a),1.46+r*cos(a),20.9,.29,.18,.12,j?'#ff8f00':'#ffdf1e',-a)
  }
  let q=point(x,3.85,21);badge(q[0],q[1],'Tap here',ink,'#ffdf1e')
 }
 for(let p of [...m.players,b]){
  let [x,y,r]=point(p.x,0,p.z);if(r<=0)continue;
  if(p.strike){
   for(let {ankle:[a,height,c]} of playerRig(p).legs){
    const [u,v,q]=point(p.x+BODY_SCALE*(a*cos(p.yaw)+c*sin(p.yaw)),0,p.z+BODY_SCALE*(c*cos(p.yaw)-a*sin(p.yaw)));
    if(q>0&&height<.6)ellipse(B,u,v,view.f*q*.24,view.f*q*.12,'rgba(2,40,39,'+(.65-height)+')')
   }
  }
  ellipse(B,x+.06*r*view.f,y,view.f*r*(p===b?.38:.77),view.f*r*.246,'#01483472')
 }
 if(actions.to)loop(actions.to.x,actions.to.z,.38,gold,.1);
 loop(h.x,h.z,.999,'#033b6a',.223);loop(h.x,h.z,.996,m.dash?'#ffed51':'#9bfffa',.121);
 for(let p of m.players){
  footballer(p,t);let [x,y,k]=point(p.x,3.12,p.z);if(k<0||x<0||x>W||y<88)continue;
  if(p===h){poly(F,[x-9,y-8,x+9,y-8,x,y+4],'#ffef32');if(m.waiting&&m.n!==1)badge(x,y-25,'YOU','#ffef50')}
  else if(!h.strike&&p.side===1&&!p.keeper&&!m.flight&&m.owner===h)badge(x,y,'PASS','#fff','#0745b7e0')
 }
 soccerBall(b.x,b.y,b.z,BALL_R,b.roll);flush();
 if(m.owner&&!m.owner.strike&&abs(b.x-m.owner.x)<.79&&b.z>m.owner.z){let [u,v,k]=point(b.x,b.y,b.z);if(k>0){F.beginPath();F.arc(u,v,k*view.f*.367,0,TA);F.strokeStyle='#faff94';F.lineWidth=2;F.stroke()}}
 if(m.owner!==h||m.flight)marker(b,'Ball');
 if(![1,2,4].includes(m.n))marker({x:0,z:21},'Goal');
 if(m.notice&&m.time<m.until)badge(W*.5,max(116,H*.25),m.notice,'#ffef51');
 if(m.freeze&&m.notice==='GOAL!'||m.end&&m.win)for(let i=0;i<62;i++){
  let y=((t*.45+random(i))%1)*H;
  rect(F,random(i+41)*W+sin(t*3+i)*14,y,6,9,['#ffdf30','#ff5c5f','#57edfb','#fff'][i%4])
 }
 let map=$('tactic'),c=map.getContext('2d');c.clearRect(0,0,120,172);c.strokeStyle='#ffffff88';c.lineWidth=2;
 c.strokeRect(4,2,112,168);line(c,4,86,116,86,2,'#ffffff88');
 for(let p of [...m.players,b]){let x=60+p.x*4,y=86-p.z*4;ellipse(c,x,y,p===h?10:7,p===h?10:7,p===h?'#ffe73e':p===b?snow:p.side>0?'#4ddfff':'#ff5d68')}
}
