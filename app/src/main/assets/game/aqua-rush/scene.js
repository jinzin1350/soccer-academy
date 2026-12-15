'use strict';
const $=s=>document.getElementById(s),pi=Math.PI,TA=2*pi,{sin,cos,sqrt,abs,min,max,floor,round}=Math,clamp=(x,a=0,b=1)=>max(a,min(b,x)),mix=(x,y,r)=>x+(y-x)*r;
const random=n=>{let u=sin(n*85.247+3)*46185.94;return u-floor(u)};
const base=$('water'),surface=$('world'),fx=$('spray'),B=base.getContext('2d',{alpha:false}),F=fx.getContext('2d');
let W,H,P,wide,frameTime=0;
let gl=surface.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false,preserveDrawingBuffer:false}),fallback,shader,buf;
function setupGL(){
 let source=(type,code)=>{let s=gl.createShader(type);gl.shaderSource(s,code);gl.compileShader(s);return s};
 shader=gl.createProgram();
 gl.attachShader(shader,source(gl.VERTEX_SHADER,'attribute vec3 p;attribute vec3 col;varying lowp vec3 color;void main(){color=col;gl_Position=vec4(p,1.0);}'));
 gl.attachShader(shader,source(gl.FRAGMENT_SHADER,'precision mediump float;varying lowp vec3 color;void main(){gl_FragColor=vec4(color,1.0);}'));
 gl.linkProgram(shader);gl.useProgram(shader);buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 for(let k=0;k<2;k++){let a=gl.getAttribLocation(shader,['p','col'][k]);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,24,k*12)}
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL)
}
if(gl){setupGL();surface.addEventListener('webglcontextlost',e=>{e.preventDefault();pauseRun()});surface.addEventListener('webglcontextrestored',()=>{setupGL();resize()})}
else fallback=surface.getContext('2d');
let sky=document.createElement('canvas'),lastSky='',view={},queue=[],verts=new Float32Array(540000),index=0;
function resize(){
 W=base.clientWidth;H=base.clientHeight;wide=W>H*1.16&&H<=590;P=min(devicePixelRatio||1,2,sqrt(1750000/(W*H)));
 for(let cv of [sky,base,surface,fx]){cv.width=round(W*P);cv.height=round(H*P)}
 if(gl)gl.viewport(0,0,surface.width,surface.height);if(fallback)fallback.setTransform(P,0,0,P,0,0);
 B.setTransform(P,0,0,P,0,0);F.setTransform(P,0,0,P,0,0);lastSky=''
}
resize();window.addEventListener('resize',resize);
function grad(c,y,b,...colors){let g=c.createLinearGradient(0,y,0,b);colors.forEach((t,i)=>g.addColorStop(i/(colors.length-1),t));return g}
function ellipse(c,x,y,w,h,fill,rot=0){c.fillStyle=fill;c.beginPath();c.ellipse(x,y,abs(w),abs(h),rot,0,TA);c.fill()}
function line(c,x,y,a,b,w,color){c.beginPath();c.strokeStyle=color;c.lineCap='round';c.lineWidth=w;c.moveTo(x,y);c.lineTo(a,b);c.stroke()}
function poly(c,arr,color){c.beginPath();c.fillStyle=color;for(let i=0;i<arr.length;i+=2)c.lineTo(arr[i],arr[i+1]);c.closePath();c.fill()}
function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
const palettes=[
 ['#1187fc','#6ae9ff','#e3fcff','#00b6d1','#0484de','#094ab1','#4998de','#53cc73'],
 ['#337cf0','#ffbe82','#fff4be','#27baac','#047f9c','#064176','#647894','#6ba742'],
 ['#1d65df','#4ee1ff','#efffff','#24caff','#006ec8','#092768','#2a93b1','#65bd60'],
 ['#507cec','#a2eeff','#ffffff','#3ad8eb','#218bd7','#114d9a','#8caedf','#ecffff'],
 ['#141346','#173875','#7c56b5','#118dbc','#1351a1','#131650','#25295a','#93dded'],
 ['#127ace','#52ddf6','#f8ffff','#35ddd7','#0a89b5','#13358b','#3d999a','#42bb5d']
];
const LANE=2.36;
function camera(){
 let r=isRacing(),shop=screenName==='store';
 let f=min(W*.97,H*(r?.86:.53)),d=r?8.5:6.5;
 let cx=wide&&!r?W*.275:W/2,hy=r?H*(wide?.19:.178):H*(shop?.215:wide?.435:.375);
 let feet=r?(wide?.655:.708):shop?(wide?.73:.394):wide?.85:.596;
 if(!r)f=min(f,H*(shop&&!wide?.325:wide?.78:.49));
 view={cx,hy,f,d,eye:(feet*H-hy)*d/f,camX:r?run.x*.19:0,r};
}
function point(x,y,z){
 if(view.free){
  x-=isle.x;z-=isle.z;
  let a=x*view.cos-z*view.sin;
  z=x*view.sin+z*view.cos;x=a
 }
 let {cx,hy,f,d,eye,camX}=view,t=d+z,s=f/t;
 return [cx+(x-camX)*s,hy+(eye-y)*s,1/t]
}
const shades=new Map();
function shade(hex,n=1){
 let key=hex+n;if(shades.has(key))return shades.get(key);
 let k=parseInt(hex.slice(1),16);
 let a=[k>>16,(k>>8)&255,k&255].map(u=>min(255,round(u*n)));
 let res=[a[0]/255,a[1]/255,a[2]/255,'rgb('+a.join(',')+')'];shades.set(key,res);return res
}
function face(points,col,light=1){
 let s=shade(col,light),depth=0;
 for(let v of points){if(v[2]<=0||v[2]>.96)return;depth+=v[2]}
 if(gl){
  let size=(points.length-2)*18;if(index+size>verts.length){let a=new Float32Array(verts.length*2);a.set(verts);verts=a}
  for(let j=2;j<points.length;j++)for(let id of [0,j-1,j]){
   let v=points[id];verts[index++]=2*v[0]/W-1;verts[index++]=1-2*v[1]/H;verts[index++]=1-2*v[2];
   verts[index++]=s[0];verts[index++]=s[1];verts[index++]=s[2]
  }
 }else queue.push([depth/points.length,points,s[3]])
}
function flush(){
 if(gl){
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.bufferData(gl.ARRAY_BUFFER,verts.subarray(0,index),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,index/6);index=0
 }else{
  let c=fallback;c.clearRect(0,0,W,H);queue.sort((a,b)=>a[0]-b[0]);
  for(let [,q,f] of queue){c.beginPath();for(let p of q)c.lineTo(p[0],p[1]);c.closePath();c.fillStyle=f;c.fill();c.lineWidth=.42;c.strokeStyle=f;c.stroke()}
  queue.length=0
 }
}
let matrix=[0,0,0,1,0,1],stack=[];
function enter(x,y,z,s=1,yaw=0){
 stack.push(matrix);let [a,b,d,k,l,h]=matrix;
 matrix=[a+k*x+l*z,b+h*y,d-l*x+k*z,s*(k*cos(yaw)-l*sin(yaw)),s*(k*sin(yaw)+l*cos(yaw)),s*h]
}
function exit(){matrix=stack.pop()}
function vtx(x,y,z){let [a,b,d,k,l,h]=matrix;return point(a+k*x+l*z,b+h*y,d-l*x+k*z)}
const corners=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
function box(x,y,z,w,h,d,col,roll=0,pitch=0,yaw=0){
 let cr=cos(roll),sr=sin(roll),cp=cos(pitch),sp=sin(pitch),cy=cos(yaw),sy=sin(yaw);
 let q=corners.map(([a,b,e])=>{
  let u=a*w*.5,t=b*h*.5,v=e*d*.5,A=u*cr-t*sr,D=u*sr+t*cr,M=D*sp+v*cp;
  return vtx(x+A*cy+M*sy,y+D*cp-v*sp,z-A*sy+M*cy)
 });
 for(let [i,j,k,l,n] of [[0,1,2,3,1],[5,4,7,6,.8],[4,0,3,7,.88],[1,5,6,2,.7],[3,2,6,7,1.14],[4,5,1,0,.59]]){
  let a=q[i],b=q[j],e=q[k];
  if((b[0]-a[0])*(e[1]-a[1])<(b[1]-a[1])*(e[0]-a[0]))face([a,b,e,q[l]],col,n)
 }
}
function tube(x,y,z,r,h,color,top=r,N=12){
 let a=[],b=[];for(let j=0;j<=N;j++){
  let f=j*TA/N,u=cos(f),w=sin(f);
  a.push(vtx(x+r*u,y-h/2,z+r*w));b.push(vtx(x+top*u,y+h/2,z+top*w));
  if(j)face([a[j-1],a[j],b[j],b[j-1]],color,.94+.13*cos(f+2.6))
 }
 if(top)face(b.slice(1),color,1.1)
}
function arch(x,y,z,r,c1,c2,thick=.14){
 for(let i=0;i<16;i++){
  let f=i*TA/16,g=f+TA/16;
  let p=(a,r)=>vtx(x+cos(a)*r,y+sin(a)*r,z);
  face([p(f,r),p(g,r),p(g,r-thick),p(f,r-thick)],i%4===0?c2:c1)
 }
}
function background(n){
 let p=palettes[n],y=view.hy,c=sky.getContext('2d'),u=min(W/420,H/630);
 c.setTransform(P,0,0,P,0,0);
 rect(c,0,0,W,y+1,grad(c,0,y,p[0],p[1],p[2]));
 if(n===4){
  for(let j=0;j<140;j++){let r=random(j)*1.5;ellipse(c,W*random(j+93),y*random(j+31),r,r,'#ecffff')}
  for(let x=0;x<W;x+=3){
   let h=y*(.42+.19*sin(6*x/W)+.09*sin(18*x/W));
   rect(c,x,0,3,h,grad(c,0,h,'#39eafb00','#2af7bb86','#74ffefff'))
  }
 }else{
  ellipse(c,W*.794,y*.54,u*30,u*30,'#fff490');
  for(let j=0;j<8;j++){
   let x=random(j)*W,t=y*(.22+random(j+3)*.52);
   for(let k=0;k<5;k++)ellipse(c,x+k*15*u,t,20*u,(4+random(j*k)*13)*u,'#fffaff')
  }
 }
 for(let j=0;j<2;j++){
  let pts=[0,y+1];
  for(let i=0;i<=24;i++){let x=W*i/24,q=y*(.70+.2*random(i+j*21)+.115*j);pts.push(x,q)}
  pts.push(W,y+1);poly(c,pts,j?p[6]:p[6]+'9c')
 }
 if(n===0&&!view.free){
  for(let i=0;i<W/15;i++){
   let x=i*15,h=y*(.06+.15*random(i)),w=12+11*random(i*4);
   rect(c,x,y-h,w,h,i%2?'#5482c7':'#4771b8');
   for(let j=5;j<h;j+=7)rect(c,x+3,y-j,w*.47,2,'#b6e1ff')
  }
  let x=W*.16;
  poly(c,[x-7*u,y,x-2*u,y*.49,x+2*u,y*.49,x+7*u,y],'#edf6ff');line(c,x,y*.34,x,y*.55,2.7*u,'#e84258');ellipse(c,x,y*.55,11*u,5*u,'#e6ffff');rect(c,x-8*u,y*.55,16*u,3*u,'#ef3d57')
 }
 if(n===5)for(let j=0;j<70;j++){let x=j*W/70,h=y*(.25+.06*sin(j));rect(c,x,y-h,W/70+1,h,j%3?'#92f6ff':'#4ed1eb');rect(c,x,y-h,W/70,4,'#fff')}
 rect(c,0,y,W,H,grad(c,y,H,p[3],p[4],p[5]));
}
function water(n,travel,time){
 let {hy,f,d,cx,camX}=view,key=[n,hy].join();
 if(lastSky!==key){background(n);lastSky=key}
 B.drawImage(sky,0,0,W,H);
 for(let i=0;i<208;i++){
  let v=(random(i*2)+travel*.012)%1,k=v*v;
  let x=W*random(i+72)+15*sin(i+time*1.7),y=hy+(H-hy)*k;
  line(B,x,y,x+W*(.013+random(i+45)*.08)*v,y-(.7+2*v)*sin(time+i),.7+2*k,i%3?'#afffff4d':'#ffffffaa')
 }
 if(view.free)return;
 for(let i=-2;i<=2;i++){
  let x=i*LANE*.5;
  poly(B,[cx,hy,cx+(x-camX)*(H-hy)/view.eye,H,cx+(x-camX+.41)*(H-hy)/view.eye,H],'#5df3ff26')
 }
 for(let j of [-1,1]){
  let a=point(j*3.62,0,64),b=point(j*3.62,0,-6);
  line(B,a[0],a[1],b[0],b[1],2,'#d8ffff98');
  for(let k=0;k<34;k++){
   let z=k*1.8-(travel%3.6)-3,s=point(j*3.62,0,z);
   let r=s[2]*f*.09;
   ellipse(B,s[0],s[1],r,r*.74,k%2?'#fff':'#ff5261')
  }
 }
}
function pine(x,z,s,n){
 enter(x,0,z,s);box(0,.68,0,.32,1.4,.32,'#743552');
 for(let j=0;j<3;j++)tube(0,1.35+j*.68,0,1.04-j*.2,1.69,j===2&&n>=3&&n<=4?'#efffff':n===4?'#115482':['#066f64','#159269','#35c971'][j],0,7);exit()
}
function slides(x,z,s,j){
 enter(x,0,z,s);let col=j?'#ff436e':'#ffb123';
 for(let i=0;i<=17;i++){
  let t=i/17,a=t*TA*1.14;
  let X=1.3*cos(a),Z=1.3*sin(a),Y=3.8-3.04*t;
  box(X,Y,Z,1,.32,.74,col,0,.31,a*-1);
  if(i%6===0)box(X,Y/2,Z,.15,Y,.15,'#ebfaff');
  for(let k of [-1,1])box(X+.45*k*cos(a),Y+.17,Z+.45*k*sin(a),.12,.32,.75,'#fff3bb',0,.31,-a)
 }exit()
}
function shores(n,travel,t,secret){
 let p=palettes[n];
 for(let side of [-1,1]){
  for(let i=0;i<11;i++){
   let z=i*5.2-(travel%5.2)-1.1,id=i+floor(travel/5.2)+(side>0?5:0);
   let size=.75+random(id)*.7;
   if(z<-4)continue;
   let x=side*(5.46+.62*random(id));
   if(n!==2||id%3===0)box(side*6.88,.02,z,5,.66,5.24,p[7]);
   if(n===0||n===1||n===4){
    if(n===0&&id%4===1&&z<33)slides(x,z,.88,side>0);
    else if(n===1&&id%4===0){
     box(x,1.12,z,2,1.9,2.6,'#ce6640');tube(x,2.62,z,2,1.4,'#a42e46',0,4);box(x-side*1.03,1.2,z,.08,.7,.8,'#fff17a')
    }else pine(x,z,size,n)
   }else if(n===3){
    tube(x,1,z,1.44,2.6*size,'#73cbff',.93,6);tube(x,2.32*size,z,1.1,.42,'#f4ffff',.8,6)
   }else if(n===2){
    if(id%3===0){tube(x,1,z,.9,2.4,'#746479',.5,6);pine(x,z,size,n)}
    else if(id%3===1){
     tube(x,.28,z,1.2,.45,'#f55541',1,6);box(x,1.8,z,.08,2.8,.08,'#632b54');
     face([vtx(x+.05,3.3,z),vtx(x+1.24,1,z),vtx(x+.05,1,z)],'#fff9db')
    }
   }else{
    let h=2.6+size;
    box(side*6.6,h*.5,z,4,h,5.21,'#486677');box(side*6.6,h,z,4,.34,5.21,'#52c379');
    if(id%2===0){
     for(let j=0;j<6;j++)box(side*4.45,h*.52,z-2+j*.73,.58,h+.22*sin(t*7+j),.7,j%2?'#5be7fa':'#98fbff');
     box(side*4.1,.38,z,.87,.67,4.8,'#edffff')
    }
   }
   if(secret&&z>0&&z<35){box(side*4.13,2.5,z,.6,5,.64,'#b049e8');box(side*3.14,5,z,2.7,.36,.6,'#ffae31');if(z>15)box(0,5,z,4,.36,.6,'#ffae31')}
  }
 }
}
