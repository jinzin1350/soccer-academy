// Builds players from the baked mesh. One material program paints skin, face, kit, socks, boots and hair.
import * as T from 'three';
import meta from './player-meta.json';
import {makeBones,boneInverses,applyPose,defaultPose,F,HEAD} from './rig.js';
let geo={};
export function loadPlayer(buf){
 for(const [n,m] of Object.entries(meta.meshes)){
  const g=new T.BufferGeometry,p=new Int16Array(buf,m.pos,m.n*3),f=new Float32Array(m.n*3); for(let i=0;i<f.length;i++)f[i]=p[i]/20000;
  g.setAttribute('position',new T.BufferAttribute(f,3)); g.setAttribute('normal',new T.InterleavedBufferAttribute(new T.InterleavedBuffer(new Int8Array(buf,m.nrm,m.n*4),4),3,0,true));
  g.setAttribute('za',new T.BufferAttribute(new Uint8Array(buf,m.za,m.n*2),2)); g.setAttribute('skinIndex',new T.BufferAttribute(new Uint8Array(buf,m.si,m.n*4),4)); g.setAttribute('skinWeight',new T.BufferAttribute(new Uint8Array(buf,m.sw,m.n*4),4,true));
  g.setIndex(new T.BufferAttribute(new Uint16Array(buf,m.idx,m.t*3),1)); g.boundingSphere=new T.Sphere(new T.Vector3(0,.8,0),2.2); geo[n]=g;
 }
}
export const playerGeometry=n=>geo[n];
const VS=`attribute vec2 za; varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;`;
const FS=`varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;
uniform vec3 cSkin,cA,cB,cShorts,cSock,cBoot,cSole,cHair,cIris,cBand; uniform sampler2D kit; uniform float blink,smile,brow; uniform vec2 look; uniform float girl; uniform vec3 rimC; uniform float rimP; uniform float glow; uniform vec3 cGlove; uniform float gloved,sleeves;
float gRough; float sst(float a,float b,float x){return smoothstep(a,b,x);}
float seg(vec2 p,vec2 a,vec2 b){vec2 d=b-a;float t=clamp(dot(p-a,d)/dot(d,d),0.,1.);return length(p-a-t*d);}
float n3(vec3 p){return sin(p.x+1.7*sin(p.y*.9+p.z))*sin(p.y*1.1+1.3*sin(p.z*1.2))*cos(p.z+.6*sin(p.x));}
vec3 paint(){ float z=floor(vZA.x+.5); vec3 p=vRest; vec3 c; float ax=abs(p.x); float fw=fwidth(p.y)+fwidth(p.x)*.6+1e-5;
 if(z<.5){ gRough=.56; c=cSkin; 
  if(p.y>1.24){ vec2 f=vec2(ax,p.y); float front=sst(.2,.5,vRestN.z)*step(0.,p.z);
   c=mix(c,c*vec3(1.10,.80,.76),front*.55*sst(.034,.008,length((f-vec2(.058,1.381))*vec2(1.,1.15))));            // cheeks
   c=mix(c,c*vec3(1.08,.84,.8),.45*sst(.02,.004,length(p-vec3(0.,1.39,.13))));
   float lim=p.z>0.?mix(1.418,1.497,sst(.03,.095,p.z)):mix(1.350,1.418,sst(-.10,0.,p.z)); float hl=sst(-.006,.010,p.y-lim); c=mix(c,mix(c,cHair,.82),hl);
   float arch=1.4640+.0065*sin(clamp((ax-.018)/.048,0.,1.)*3.1)+brow*(ax-.04)*.35; float bw=.0052*sst(.074,.045,ax)*sst(.013,.022,ax); float bd=abs(p.y-arch)-bw; c=mix(c,cHair*.75,front*sst(fw,-fw,bd)*step(.015,ax)*step(ax,.074));
   vec2 e=(f-vec2(.0432,1.4205))/vec2(.0300,.0272); float el=length(e); float lash=sst(.20,.0,abs(el-1.02))*sst(-.1,.25,e.y+(ax-.04)*6.); c=mix(c,vec3(.07,.045,.04),front*lash*.9);
   if(girl>.5){ float w=seg(f,vec2(.069,1.431),vec2(.0765,1.4385)); c=mix(c,vec3(.07,.045,.04),front*sst(.0032+fw,.0022,w)); }
   float my=1.3475+ax*ax*7.5*(.35+smile); float open=smile*.0155*sst(.040,.006,ax); float half_=.031+.010*smile; float inM=step(ax,half_);
   vec3 lipC=c*vec3(1.02,.66,.66); float lt=sst(.0062,.003,abs(p.y-(my-open*.5))-open*.5)*sst(half_+.004,half_-.004,ax); c=mix(c,lipC,front*lt*.8);
   float m=(abs(p.y-(my-open*.5))-open*.5-.0009); vec3 mc=mix(vec3(.25,.05,.06),vec3(.97,.96,.93),sst(.0,.0015,p.y-(my-open*.72))); if(open<.002)mc=c*.35; c=mix(c,mc,front*inM*sst(fw*.8,-fw*.4,m));
  } else if(ax>.17&&p.y<1.2) { vec3 r=vec3(ax-.4041,p.y-.8034,p.z); float al=dot(r,vec3(.5736,-.8192,0.)); if(sleeves>.5&&al<-.012){c=al>-.035?cB:cA;gRough=.74;} if(gloved>.5&&al>-.030){c=mix(cGlove,cB,smoothstep(.0,.0015,.007-abs(al+.012))); c=mix(c,cA,smoothstep(.001,.0,length(vec2(al-.052,p.z))-.016)); gRough=.62;} } }
 else if(z<1.5){ gRough=.74; vec2 uv=vec2(clamp((p.x*(vRestN.z>0.?1.:-1.)+.30)/.60,0.,1.)*.5+(vRestN.z>0.?0.:.5),(p.y-.76)/.51); c=textureGrad(kit,uv,vec2(dFdx(p.x)*.83,dFdx(p.y)*1.96),vec2(dFdy(p.x)*.83,dFdy(p.y)*1.96)).rgb; c=mix(c,cA,sst(.118,.124,ax)); float t=dot(vec3(ax,p.y,p.z)-vec3(.146,1.172,0.),vec3(.5736,-.8192,0.)); if(ax>.155&&t>-.03&&p.y>1.0){ c=t>.130?cB:cA; }
  if(p.y>1.15&&length(vec2(p.x,p.z+.008-(p.y-1.185)*.177))<.0735+(p.y-1.185)*.06)c=cB; c*=.97+.03*sin(p.x*1500.)*sin(p.y*1500.)*sst(.0012,.0004,fw); }
 else if(z<2.5){ gRough=.76; c=cShorts; float sd=sst(.0,.004,.022-abs(p.z+.004))*step(.11,ax); c=mix(c,cB,sd); if(p.y<.558-.10*(ax-.1)+.0)c=mix(c,cB,.0); }
 else if(z<3.5){ gRough=.85; c=cSock; float b=step(.300,p.y)*step(p.y,.313)+step(.322,p.y)*step(p.y,.335); c=mix(c,cB==cSock?cA:cB,clamp(b,0.,1.)); c*=.93+.07*sin(p.y*1500.)*sst(.0012,.0004,fw);}
 else if(z<4.5){ gRough=.32; c=cBoot; float lx=ax-.088; float sw=p.y-(.030+.028*sin((p.z+.04)*22.)); c=mix(c,cSole,sst(.0,.0015,.0065-abs(sw))*step(.012,abs(lx))*step(-.05,p.z)*step(p.z,.09)); if(p.y>.088)c=mix(c,vec3(.05),.65),gRough=.8; }
 else if(z<5.5){ gRough=.4; c=cSole; }
 else if(z<6.5){ gRough=.7; c=vec3(.95); }
 else if(z<7.5){ gRough=.12; vec2 e=vec2(ax-.0415-look.x*sign(p.x),p.y-1.4205-look.y); float r=length(e); vec3 iris=mix(cIris*1.35,cIris*.45,sst(.004,.0155,r)); iris*=.85+.25*sin(atan(e.y,e.x)*26.);
  c=mix(iris,vec3(.93,.93,.92),sst(.0150,.0162,r)); c=mix(vec3(.02),c,sst(.0070,.0080,r)); c=mix(vec3(1.6),c,sst(.0034,.0044,length(vec2(p.x-(p.x>0.?.0415:-.0415)-look.x+.0055,p.y-1.4272-look.y)))); c*=mix(1.,.62,sst(1.430,1.444,p.y));
  float lid=1.4465-blink*.052; if(p.y>lid){c=cSkin*.92;gRough=.56;} if(abs(p.y-lid)<.0015)c=vec3(.07,.045,.04); }
 else if(z<8.5){ gRough=.5; c=cHair*(.86+.28*n3(p*vec3(260.,120.,200.))); c*=mix(.72,1.12,sst(1.40,1.60,p.y)); }
 else { gRough=.7; c=cBand; }
 return c; }`;
let program=0;
export function playerMaterial(look){
 const u={cSkin:{value:new T.Color(look.skin)},cA:{value:new T.Color(look.a)},cB:{value:new T.Color(look.b)},cShorts:{value:new T.Color(look.shorts)},cSock:{value:new T.Color(look.socks)},cBoot:{value:new T.Color(look.boots)},cSole:{value:new T.Color(look.sole||'#f4f7fb')},cHair:{value:new T.Color(look.hairColor)},cIris:{value:new T.Color(look.iris||'#5b3a1e')},cBand:{value:new T.Color(look.band||'#ffffff')},
  kit:{value:look.kit},blink:{value:0},smile:{value:.15},brow:{value:0},look:{value:new T.Vector2},girl:{value:look.girl?1:0},cGlove:{value:new T.Color(look.gloves||'#ffffff')},gloved:{value:look.gloves?1:0},sleeves:{value:look.sleeves?1:0},rimC:{value:new T.Color('#9cc8ff')},rimP:{value:.55},glow:{value:0}};
 const m=new T.MeshStandardMaterial({roughness:.6,metalness:0,envMapIntensity:.9}); m.userData.u=u;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VS).replace('#include <begin_vertex>','#include <begin_vertex>\n vRest=position; vRestN=normal; vZA=vec2(za.x,za.y/255.);');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+FS).replace('#include <color_fragment>','diffuseColor.rgb=paint();').replace('#include <roughnessmap_fragment>','float roughnessFactor=gRough;')
   .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n float aoV=vZA.y; reflectedLight.indirectDiffuse*=aoV; reflectedLight.indirectSpecular*=aoV*aoV; reflectedLight.directDiffuse*=mix(1.,aoV,.45); float isSkin=step(vZA.x,.5); reflectedLight.directDiffuse+=isSkin*diffuseColor.rgb*vec3(.12,.03,.015)*aoV; float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.2)*saturate(normal.y*.6+.5); reflectedLight.indirectSpecular+=rimC*rim*rimP*aoV*(.35+.65*diffuseColor.rgb+.12);')
   .replace('#include <opaque_fragment>','outgoingLight+=glow*diffuseColor.rgb;\n#include <opaque_fragment>');
 }; m.customProgramCacheKey=()=>'player2'; return m}
// front (left half) and back (right half) of the shirt
export function kitTexture(o){
 const S=512,c=document.createElement('canvas');c.width=S*2;c.height=S;const g=c.getContext('2d');
 for(let k=0;k<2;k++){g.save();g.beginPath();g.rect(k*S,0,S,S);g.clip();g.translate(k*S,0);g.fillStyle=o.a;g.fillRect(0,0,S,S);g.fillStyle=o.b;
  if(o.style==='stripes')for(let i=-2;i<=2;i++)g.fillRect(S/2+i*84-20,0,40,S);
  if(o.style==='hoops')for(let i=0;i<5;i++)g.fillRect(0,70+i*104,S,46);
  if(o.style==='sash'){g.save();g.translate(S/2,S/2);g.rotate(k?.72:-.72);g.fillRect(-S,-42,S*2,84);g.restore()}
  if(o.style==='half')g.fillRect(k?0:S/2,0,S/2,S);
  if(o.style==='chev'){g.lineWidth=40;g.strokeStyle=o.b;g.beginPath();g.moveTo(60,130);g.lineTo(S/2,250);g.lineTo(S-60,130);g.stroke()}
  if(o.style==='bolt'){g.globalAlpha=.9;g.beginPath();for(const [x,y] of [[330,0],[180,250],[260,250],[190,512],[380,200],[290,200],[400,0]])g.lineTo(k?S-x:x,y);g.fill();g.globalAlpha=1}
  if(o.style==='fade'){const h=g.createLinearGradient(0,150,0,S);h.addColorStop(0,o.a);h.addColorStop(1,o.b);g.fillStyle=h;g.fillRect(0,0,S,S)}
  const num=String(o.number),ink=o.ink||'#fff',out=o.outline||'rgba(0,0,0,.55)'; g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
  if(k){g.font='400 232px Lilita One, Arial Black, sans-serif';g.lineWidth=20;g.strokeStyle=out;g.strokeText(num,S/2,262);g.fillStyle=ink;g.fillText(num,S/2,262); if(o.name){g.font='400 48px Lilita One, Arial Black, sans-serif';g.lineWidth=9;g.strokeText(o.name.toUpperCase().slice(0,9),S/2,112);g.fillText(o.name.toUpperCase().slice(0,9),S/2,112)}}
  else {g.font='400 84px Lilita One, Arial Black, sans-serif';g.lineWidth=12;g.strokeStyle=out;g.strokeText(num,S/2,235);g.fillStyle=ink;g.fillText(num,S/2,235);g.save();g.translate(338,150);g.fillStyle=ink;g.beginPath();g.moveTo(-24,-26);g.lineTo(24,-26);g.lineTo(24,6);g.quadraticCurveTo(20,26,0,34);g.quadraticCurveTo(-20,26,-24,6);g.fill();g.fillStyle=o.a;g.font='400 38px Lilita One, Arial Black';g.fillText('K',0,2);g.restore()}
  g.restore()}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
export class Player{
 constructor(look){ this.look=look; const mat=this.mat=playerMaterial({...look,kit:kitTexture(look)}); this.bones=makeBones(); this.group=new T.Group; this.tilt=new T.Group; this.group.add(this.tilt);
  this.skel=new T.Skeleton(this.bones,boneInverses()); for(const b of this.bones)this.tilt.add(b);
  const add=(g,m,cast)=>{const k=new T.SkinnedMesh(geo[g],m);k.bind(this.skel,new T.Matrix4);k.frustumCulled=false;k.castShadow=cast;k.receiveShadow=!cast;this.tilt.add(k);return k};
  this.body=add('body',mat,false); if(look.hair&&look.hair!=='none')add('hair_'+look.hair,mat,false); if(look.band)add('band',mat,false);
  const sm=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}); this.shadow=add('low',sm,true); this.shadow.receiveShadow=false; if(look.hair&&look.hair!=='none'){const s=add('hair_'+look.hair,sm,true);s.receiveShadow=false}
  this.pose=defaultPose(); this.group.scale.setScalar(look.scale||1); this.nextBlink=1+Math.random()*3 }
 detail(hi){this.body.geometry=geo[hi?'body':'mid']}
 set(pose,x,z,yaw){ this.pose=pose; this.group.position.set(x,0,z); this.group.rotation.y=yaw; this.tilt.position.y=pose[F.ry]; this.tilt.rotation.set(pose[F.rpitch],0,pose[F.rroll]); applyPose(this.bones,pose) }
 face(t,dt){ this.nextBlink-=dt; const u=this.mat.userData.u; if(this.nextBlink<0){u.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI);if(this.nextBlink<-.16){this.nextBlink=1.5+Math.random()*4;u.blink.value=0}} }
}
