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
function bar3(a,b,w,col){
 let dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],len=Math.hypot(dx,dy,dz);
 box((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,w,w,len+.09,col,0,-Math.asin(dy/len),Math.atan2(dx,dz))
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
