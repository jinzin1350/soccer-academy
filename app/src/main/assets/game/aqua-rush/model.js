'use strict';
const suits=['#1472ed','#ee3f7a','#7043ed','#01ae90','#ff6536','#183650'];
const skins=['#ffb16c','#e28848','#a45538','#ffdbb7','#794537'];
const hats=['#ffbd12','#ff5c68','#308cff','#06dbae','#ba63ff','#fcf5df'];
const lenses=['#21dfff','#ff71a6','#ffc835','#987bff'];
const trails=['#caffff','#ffda20','#ff70bc','#78ff7f','#c596ff'];
const ink='#08234c',snow='#f5ffff',gold='#ffc02e';
function pal(id,x,y,z,k,a,t){
 enter(x,y,z,k,a);
 let fish=id===0||id===2||id===5,big=id===2||id===5,seal=id===4;
 let col=['#38adfa','#bd6c3c','#376bb8','#85402b','#c6e4f8','#48669c'][id];
 if(id===0&&typeof hasAward==='function'&&hasAward(1))col=gold;
 if(fish){
  box(0,0,.04,1,.83,1.36,col);box(0,-.23,-.17,.96,.46,1.18,snow);
  box(0,.02,.87,.61,.57,.6,col);box(0,.09+sin(t*5)*.17,1.33,.98,.16,.38,col,.09*sin(t*4));
  box(0,.54,.35,.14,.43,.38,col,0,.48);
  if(!big)box(0,-.065,-.87,.46,.22,.57,col);
  if(id===5){
   box(0,-.16,-.802,.81,.23,.09,'#9d2850');
   for(let i=-2;i<=2;i++)box(i*.16,-.12,-.86,.1,.13,.05,snow)
  }else box(0,-.215,-.782,.32,.048,.044,ink)
 }else{
  box(0,.17,0,.88,.83,.77,col);box(0,-.27,.3,.82,.68,.92,col);
  box(0,-.02,-.41,.62,.31,.15,'#ffe3b3');box(0,.08,-.54,.21,.12,.09,ink);
  if(id===3){box(0,-.19,-.52,.19,.19,.05,snow);box(0,-.34,.94,.67,.21,1.1,'#512834',0,-.24)}
 }
 for(let side of [-1,1]){
  if(!fish&&!seal)box(side*.34,.56,0,.24,.24,.25,col);
  box(side*.61,-.06,.14,.49,.19,.43,col,side*(.3+.29*sin(t*5)));
  let xx=side*(fish?.3:.225),yy=fish?.093:.25,zz=fish?-.672:-.413;
  box(xx,yy,zz,.147,.19,.06,ink);box(xx-.022,yy+.047,zz-.043,.055,.065,.029,snow);
  if(id!==5)box(xx*1.13,yy-.15,zz,.138,.059,.04,'#f8848e')
 }exit()
}
function cap(conf,show){
 let h=hats[conf.cap],l=lenses[conf.glass];
 box(0,.42,.01,1.33,.45,1.18,h);
 box(0,.67,.045,1.1,.14,.97,h);box(0,.73,.04,.17,.05,.88,snow);
 box(0,.19,.03,1.37,.104,1.12,snow);
 box(0,.046,0,1.37,.155,1.13,ink);
 if(show){
  for(let s of [-1,1]){
   box(s*.321,.026,-.593,.565,.422,.175,ink);
   box(s*.321,.026,-.694,.45,.31,.06,l);
   box(s*.321,.065,-.736,.408,.136,.025,'#83f6ff');
   box(s*.32,.025,-.751,.146,.226,.032,ink);
   box(s*.32-.03,.08,-.776,.059,.066,.02,snow)
  }
  box(0,-.275,-.55,.28,.07,.036,'#7a2c38');
  box(0,-.31,-.55,.17,.068,.025,'#7a2c38');
  for(let q of [-1,1])box(q*.43,-.245,-.55,.15,.06,.023,'#fc8060')
 }else box(0,.51,0,.9,.37,1.16,h)
}
function stand(t){
 let cfg=preview||player,skin=skins[cfg.skin],shirt=suits[cfg.suit];
 let scale=screenName==='store'&&!wide?1.03:1.1;
 let rise=.055*sin(t*2.2);
 tube(0,-.23,0,2.41,.34,'#073586',2.41,28);tube(0,-.087,0,2.42,.17,'#13f6ff',2.41,28);tube(0,.004,0,2.18,.1,'#148bcb',2.17,28);
 tube(0,.036,0,2,.11,'#17c4d5',2,24);
 enter(-.35,.1,0,scale,-.18+.13*sin(t*1.4));
 for(let s of [-1,1]){
  box(s*.27,.28,-.012,.39,.57,.43,skin);box(s*.27,.105,-.1,.42,.21,.6,ink);
  box(s*.27,.16,-.329,.43,.11,.19,hats[cfg.cap]);box(s*.27,.69+rise*.4,0,.46,.46,.52,ink)
 }
 box(0,1.25+rise,0,1.04,.87,.61,shirt);
 box(0,.89+rise,0,1.06,.16,.625,ink);
 box(0,1.44+rise,-.32,.58,.11,.035,'#f5ffff',.1);
 box(.04,1.26+rise,-.322,.42,.083,.04,hats[cfg.cap],.1);
 for(let s of [-1,1]){
  let wave=s<0?.3*cos(3*t):.04,ang=s<0?-1.1:-.36;
  box(s*.691,1.477+rise,0,.35,.42,.5,shirt,-s*.27);
  if(s<0){
   box(-.92,1.54+rise,-.018,.57,.31,.38,skin,-.31);
   box(-1.27+wave*.19,1.85+rise,-.015,.31,.57,.35,skin,.21-wave);
   box(-1.34+wave*.48,2.15+rise,-.02,.38,.38,.38,skin,.21-wave)
  }else box(.77,1.1+rise,.024,.34,.62,.42,skin,.18)
 }
 enter(0,2.2+rise,-.065,1,.08*sin(t*2));box(0,0,0,1.25,1.02,1.07,skin);cap(cfg,true);exit();exit();
 enter(1.06,.92+sin(t*3)*.12,-.47,.79);buddy(cfg.pet,0,0,0,1,-.46,t);exit()
}
function bar3(a,b,w,col){
 let dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],len=Math.hypot(dx,dy,dz);
 box((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,w,w,len+.09,col,0,-Math.asin(dy/len),Math.atan2(dx,dz))
}
function swim(x,z,t,other=false){
 let q=run,cfg=other?{skin:3,suit:1,cap:1,glass:2}:player;
 let [xx,yy,k]=point(x,0,z);
 ellipse(B,xx,yy+.19*k*view.f,.79*k*view.f,1.72*k*view.f,'#042e6a69');
 let gliding=!other&&q.glide>0,s=other?.76:.84,stroke=other?t*4.62:q.cycle;
 let lift=other?.04:q.jump>0?1.41*sin(pi*q.jump/1.45):gliding?-.26:0;
 let hue=suits[cfg.suit],skin=skins[cfg.skin],rock=gliding?0:.18*sin(stroke);
 if(!other&&q.spin>0){x+=1.24*sin(q.spin*6.28/1.55);lift+=.3}
 enter(x,.41+lift,z,s,other?0:(q.lane*LANE-x)*.07);
 box(0,-.03,.07,1,.55,1.33,hue,rock);
 box(0,.257,.21,.15,.026,.84,snow,.01);
 for(let j of [-1,1]){
  let f=stroke+(j<0?pi:0),kick=gliding?0:sin(f*3)*.18;
  box(.265*j,-.03,-.71,.453,.49,.64,ink,0,kick*.26);
  bar3([.27*j,0,-.91],[j*.29,kick,-1.61],.32,skin);
  box(.29*j,kick,-1.78,.34,.17,.45,hats[cfg.cap],0,kick*.81);
  let shoulder=[.47*j,.04+j*rock,.55];
  let el=gliding?[j*.42,.1,1.34]:[j*(.67+.42*abs(sin(f))),.11+.52*sin(f),.55+.805*cos(f)];
  let hand=gliding?[j*.105,.1,2.18]:[j*(.62+.24*abs(sin(f))),.05+.24*sin(f-.39),.57+1.52*cos(f-.47)];
  let sleeve=shoulder.map((v,i)=>mix(v,el[i],.44));
  bar3(shoulder,sleeve,.35,hue);bar3(sleeve,el,.285,skin);bar3(el,hand,.252,skin);
  box(...hand,.31,.23,.33,skin)
 }
 enter(0,.08,1.12,.71);box(0,.02,0,1.21,.91,1.03,skin,rock);cap(cfg,false);exit();
 exit();
 if(!other){
  buddy(cfg.pet,x+.87,.39+.16*sin(t*5),-.96,.52,pi+.13*cos(5*t),t);
  splash(x,-.95,t,trails[cfg.trail],q.fast>0?2:1);
  for(let side of [-1,1]){
   let f=(t*1.76+(side>0?.5:0))%1;
   let [a,b,k]=point(x+side*(.81+.32*f),.21,1.08-f*2.4);
   F.strokeStyle='rgba(233,255,255,'+(.88-f*.8)+')';F.lineWidth=2;
   F.beginPath();F.ellipse(a,b,k*view.f*(.13+.31*f),k*view.f*(.045+.18*f),0,0,TA);F.stroke()
  }
 }
}
function splash(x,z,t,hue,q=1){
 for(let i=0;i<24*q;i++){
  let u=(random(i+2)+t*(.79+random(i)*.45))%1;
  let [a,b,k]=point(x+(i%2?1:-1)*(.38+random(i*17)*u*1.43),.1+sin(u*pi)*.27,z-u*2.61);
  let r=k*view.f*(.027+.058*(1-u));ellipse(F,a,b,r,r*1.8,i%2?hue:'#f0ffffc9',u)
 }
}
function item(type,x,z,t){
 let bob=.12*sin(t*3+z*.21);
 let [a,b,s]=point(x,0,z);
 if(!view.free)ellipse(B,a,b,.61*s*view.f,.25*s*view.f,'#07467d67');
 enter(x,bob,z);
 if(type==='coin'||type==='gem'){
  let g=type==='gem';enter(0,.71,0,g?1.22:1,t*2);
  for(let i=0;i<2;i++)box(0,0,0,.56,.56,.14,g?'#d82dff':'#ffb709',i*pi/4);
  for(let q of [-1,1]){
   box(0,0,q*.082,.4,.4,.062,g?'#faaaff':'#fff479',pi/4);
   box(0,0,q*.126,.11,.27,.025,g?'#ac3ef0':'#ffb313')
  }exit()
 }else if(type==='rock'){
  box(0,.43,0,1.43,1.08,1.04,'#a42a48',0,0,.21);box(0,1.05,0,1.4,.28,.99,'#fc5642');
  for(let j of [-1,1])box(0,.64,-.711,.84,.19,.12,'#fff2d8',j*.77)
 }else if(type==='bridge'){
  for(let j of [-1,1])box(j*1.021,.64,0,.16,1.72,.35,'#015993');
  box(0,1.49,0,2.21,.72,.75,'#05c5f3');box(0,1.855,0,2.25,.14,.83,'#fff');
  for(let j of [-1,1])box(j*.225,1.48,-.39,.674,.192,.1,'#fff',j*.65)
 }else if(type==='key'){
  arch(0,1.1,0,.407,'#ffba00','#fff384',.176);box(0,.516,0,.18,.7,.16,gold);box(.135,.268,0,.327,.162,.17,gold)
 }else if(type==='seal'){
  pal(4,0,.59,0,.88,0,t);arch(0,.69,.25,.94,'#ff7ab9','#fff',.119)
 }else if(type==='slide'){
  box(0,.26,0,1.89,.19,2.19,'#ffb20c',0,-.34);
  for(let j of [-1,1]){
   box(j*.92,.52,0,.12,.47,2.24,'#ff5373',0,-.34);
   box(j*.235,.489,0,.2,.114,.77,snow,0,-.31,-j*.83)
  }
 }else if(type==='gate'||type==='secret'){
  let secret=type==='secret';
  arch(0,.908,0,1.154,secret?'#be45ff':'#36ffb0',snow,.19);
  if(secret)arch(0,.91,.19,1.361,'#ff4cb1',gold,.149)
 }else if(type==='chest'){
  box(0,.64,0,1.35,1,.96,'#97422b');
  for(let j of [-1,1])box(.48*j,.64,0,.15,1.035,1.014,gold);
  box(0,.74,0,1.376,.11,1.03,gold);box(0,.612,-.56,.25,.32,.12,gold)
 }else if(type==='buoy'){
  tube(0,.45,0,.44,.97,'#ff6d30');tube(0,.54,0,.45,.27,snow)
 }
 exit()
}
function drawScene(t){
 camera();let active=isRacing(),n=active?run.level:choice,travel=active?run.z:t*.8;
 F.clearRect(0,0,W,H);water(n,travel,t);shores(n,travel,t,active&&run.cave>0);
 if(!active)stand(t);
 else{
  let q=run;
  for(let row of q.rows){
   let z=row.z-q.z;
   if(z< -3||z>53||row.used===7)continue;
   for(let i=0;i<3;i++){
    let type=row.cells[i];
    if(type&&!((1<<i)&row.used))eventObject(type,LANE*(i-1)+offsetX(row,q),z,t)
   }
  }
  let end=q.length-q.z;
  if(end<45){
   for(let j of [-1,1])box(j*3.7,2,end,.26,4,.36,gold);
   for(let i=0;i<14;i++)for(let j=0;j<2;j++)box((i-6.5)*.535,3.36+j*.5,end,.54,.512,.2,(i+j)%2?ink:snow)
  }
  if(q.event!==undefined)eventArt(q,t);
  if(n===2&&!q.park&&q.event===undefined){
   let k=clamp(3-q.hp,0,2);
   pal(5,q.x*.7,.18,-2.68+.35*k,.98,pi+.09*sin(t*4),t)
  }
  if(n===4&&!q.park&&q.event===undefined){
   let lead=min(q.length,q.length*q.t/60)-q.z;
   if(lead>-3.4&&lead<40)swim(-3.36,lead,t,true)
  }
  swim(q.x,0,t);
  if(q.glide>0){
   let [x,y]=point(q.x,0,0);ellipse(F,x,y,view.f*.094,view.f*.134,'#67eeff4a')
  }
  for(let e of q.effects){
   let age=q.t-e.at;if(age>1)continue;
   let [x,y,k]=point(e.x,1+age*2,e.z-q.z+age*5);
   F.globalAlpha=clamp(2-2*age);F.font='1000 '+min(26,max(17,k*view.f*.46))+'px Nunito,sans-serif';F.textAlign='center';F.lineWidth=4;F.strokeStyle=ink;F.strokeText(e.label,x,y);F.fillStyle=e.color;F.fillText(e.label,x,y);F.globalAlpha=1
  }
 }
 flush()
}
