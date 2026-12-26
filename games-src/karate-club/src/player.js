// The fighters. Bodies, faces and hair: Quaternius "Universal Base Characters" (CC0); the gi, belt and headband are made for them here.
import * as T from 'three';
import meta from './player-meta.json';
import {makeBones,boneInverses,applyPose,defaultPose,F,HEAD,rigOf} from './rig.js';
const geo={},tx={}; let ready=Promise.resolve(); const id=n=>meta.names.indexOf(n);
// a jacket for sport: straight in front
function flat(f,N,n){const K=.024,sx=.055,sy=.058;for(let i=0;i<n;i++){const x=f[i*3],y=f[i*3+1],z=f[i*3+2];if(z<.02||y<.94||y>1.24||Math.abs(x)>.16)continue;const s=x<0?-1:1,ex=(Math.abs(x)-.078)/sx,ey=(y-1.08)/sy,w=Math.min(1,(z-.02)/.07),d=K*w*Math.exp(-ex*ex-ey*ey);f[i*3+2]=z-d;let a=N[i*4],b=N[i*4+1],c=N[i*4+2];if(c>0){a+=c*d*(-2*ex*s/sx);b+=c*d*(-2*ey/sy);const l=127/Math.hypot(a,b,c);N[i*4]=a*l;N[i*4+1]=b*l;N[i*4+2]=c*l}}}
export function loadPlayer(buf){
 for(const [n,m] of Object.entries(meta.meshes)){ const g=new T.BufferGeometry,p=new Int16Array(buf,m.pos,m.n*3),f=new Float32Array(m.n*3);for(let i=0;i<f.length;i++)f[i]=p[i]/20000;
  g.setAttribute('position',new T.BufferAttribute(f,3));g.setAttribute('normal',new T.InterleavedBufferAttribute(new T.InterleavedBuffer(new Int8Array(buf,m.nrm,m.n*4),4),3,0,true));g.setAttribute('za',new T.BufferAttribute(new Uint8Array(buf,m.za,m.n*2),2));
  g.setAttribute('skinIndex',new T.BufferAttribute(new Uint8Array(buf,m.si,m.n*4),4));g.setAttribute('skinWeight',new T.BufferAttribute(new Uint8Array(buf,m.sw,m.n*4),4,true)); if(m.uv!==undefined)g.setAttribute('uv',new T.BufferAttribute(new Uint16Array(buf,m.uv,m.n*2),2,true));
  g.setIndex(new T.BufferAttribute(new Uint16Array(buf,m.idx,m.t*3),1));g.boundingSphere=new T.Sphere(new T.Vector3(0,.8,0),2.2);if(/^(gi|skin|low)F$/.test(n))flat(f,new Int8Array(buf,m.nrm,m.n*4),m.n);geo[n]=g }
 ready=Promise.all(Object.entries(meta.tex).map(([n,[o,l]])=>{const t=tx[n]=new T.Texture,im=new Image;t.flipY=false;t.anisotropy=4;t.wrapS=t.wrapT=T.RepeatWrapping;if(!/^(nrm|hn)/.test(n))t.colorSpace=T.SRGBColorSpace;t.minFilter=T.LinearMipmapLinearFilter;return new Promise(ok=>{im.onload=()=>{t.image=im;t.needsUpdate=true;ok()};im.onerror=()=>ok();im.src=URL.createObjectURL(new Blob([new Uint8Array(buf,o,l)],{type:'image/webp'}));})}));
}
export const facesReady=()=>ready,playerGeometry=n=>geo[n];
// ---- faces: the same two heads, made into many people. eye: size, jaw: width of the jaw, nose, chin, lips, cheek, brow: -1..1
const {exp,abs,atan2,cos,sin,max,min,hypot}=Math,ss=(a,b,x)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)},gs=(d,s)=>exp(-d*d/(s*s)); const faces={};
export const FACE={M:{my:-.0735,mx:.0215,ny:-.040},F:{my:-.0690,mx:.0195,ny:-.037}};
function warp(kind,f,p,o){ const K=meta.kinds[kind],[ex,ey,ez]=K.eye,A=FACE[kind],x=p[o],y=p[o+1],z=p[o+2],ax=abs(x),s=x<0?-1:1,fr=ss(-.03,.03,z-ez+.06); let X=x,Y=y,Z=z; const head=ss(ey-.16,ey-.10,y);
 if(f.jaw){const w=head*ss(ey-.02,ey-.075,y)*ss(ey-.135,ey-.10,y);X+=s*w*f.jaw*.010*ss(0,.03,ax)} if(f.wide){X+=x*head*f.wide*.07}
 if(f.chin){const w=gs(y-(ey-.112),.026)*gs(x,.034)*ss(ez-.06,ez-.01,z);Y-=w*f.chin*.008;Z+=w*f.chin*.004}
 if(f.nose){const w=gs(y-(ey+A.ny),.018)*gs(x,.020)*ss(ez+.004,ez+.018,z);X+=x*w*f.nose*.38;Z+=w*f.nose*.004} if(f.tip){const w=gs(y-(ey+A.ny+.004),.012)*gs(x,.013)*ss(ez+.01,ez+.024,z);Y+=w*f.tip*.005}
 if(f.lips){const d=y-(ey+A.my),w=gs(d,.012)*gs(x,.026)*ss(ez-.01,ez+.005,z);Z+=w*f.lips*.004;Y+=d*w*f.lips*.35} if(f.cheek){const w=gs(y-(ey-.030),.026)*gs(ax-.045,.022)*ss(ez-.05,ez-.01,z);X+=s*w*f.cheek*.005;Z+=w*f.cheek*.004}
 if(f.eye){const dx=ax-ex,dy=y-ey,d=hypot(dx,dy),w=gs(d,.026)*ss(ez-.03,ez,z);X+=s*dx*w*f.eye*.26;Y+=dy*w*f.eye*.30} p[o]=X;p[o+1]=Y;p[o+2]=Z }
function faceGeo(name,kind,f){ const key=name+JSON.stringify(f||0); if(faces[key])return faces[key]; const g=geo[name].clone(),P=g.attributes.position=new T.BufferAttribute(new Float32Array(geo[name].attributes.position.array),3),p=P.array,n=P.count; if(f)for(let i=0;i<n;i++)warp(kind,f,p,i*3);
 if(name.startsWith('skin')||name.startsWith('brows')){ // how the skin moves when he blinks and smiles
  const K=meta.kinds[kind],[ex,ey,ez]=K.eye,r=K.r,A=FACE[kind],B=new Float32Array(n*3),S=new Float32Array(n*3),up=.50,lo=-.42; for(let i=0;i<n;i++){const o=i*3,x=p[o],y=p[o+1],z=p[o+2];if(y<ey-.13)continue;if(name[0]==='b'&&y>ey+(kind==='M'?.011:.0175))continue;const s=x<0?-1:1,ax=abs(x),dx=(ax-ex)/r,dy=y-ey,dz=z-ez,d=hypot(dy,dz),R=hypot(ax-ex,dy,dz)/r;
    if(R<1.7&&dz>-.2*r&&abs(dx)<1.25){const el=atan2(dy,dz),side=max(0,1-dx*dx*.62),e0=up*side+.02,w=el>lo*side-.02?1-ss(e0+.05,e0+.62,el):0,q=el>e0-.40?1:0,a=el-w*q*(e0-lo*side)*ss(1.7,1.25,R);if(w*q>0){B[o+1]=d*sin(a)-dy;B[o+2]=d*cos(a)-dz+w*.0012}}
    const m=gs(hypot(ax-A.mx-.003,(y-ey-A.my)*1.1),.017)*ss(ez-.035,ez-.005,z);S[o]=s*m*.0062;S[o+1]=m*.0075;S[o+2]=-m*.0028;const c=gs(hypot(ax-.040,y-ey+.040),.022)*ss(ez-.05,ez-.01,z);S[o+1]+=c*.0030;S[o+2]+=c*.0022}
  g.setAttribute('dB',new T.BufferAttribute(B,3));g.setAttribute('dS',new T.BufferAttribute(S,3)) } return faces[key]=g }
// ---- materials. one set of uniforms for a person
const COMMON=`varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;`;
const SHADE=`float aoV=vZA.y; reflectedLight.indirectDiffuse*=aoV; reflectedLight.indirectSpecular*=aoV*aoV; reflectedLight.directDiffuse*=mix(1.,aoV,.55); float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.)*saturate(normal.y*.5+.6); reflectedLight.indirectSpecular+=rimC*rim*rimP*aoV*(.30+.70*diffuseColor.rgb);`;
function mat(u,kind,params,vs,fs,rough){ const m=new T.MeshStandardMaterial({roughness:.6,metalness:0,envMapIntensity:.85,...params}); m.userData.u=u; m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
  s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nattribute vec2 za; ${COMMON} uniform float blink,smile,brow; uniform float eyeY; ${kind==='skin'||kind==='brow'?'attribute vec3 dB,dS;':''}`).replace('#include <begin_vertex>',`#include <begin_vertex>\n vRest=position;vRestN=normal;vZA=vec2(za.x,za.y/255.);${vs}`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\n${COMMON} uniform float eyeY; uniform vec3 cSkin,cA,cB,cShorts,cSock,cBoot,cBand,cHair,cIris,cWrap,rimC; uniform float rimP,glow,tip,wrap,hem; uniform sampler2D kit; float gRough;\nfloat vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}`)
   .replace('#include <map_fragment>',params.map?'vec4 tx0=texture2D(map,vMapUv);':'').replace('#include <color_fragment>',fs).replace('#include <roughnessmap_fragment>','float roughnessFactor=gRough;').replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n'+SHADE).replace('#include <opaque_fragment>','outgoingLight+=glow*diffuseColor.rgb;\n#include <opaque_fragment>\n gl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(2.5));') }; m.customProgramCacheKey=()=>'hero-'+kind+(params.map?1:0); return m }
const SKIN=`gRough=.52; vec3 k0=tx0.rgb/.337; diffuseColor.rgb=cSkin*mix(vec3(dot(k0,vec3(.3,.5,.2))),k0,.75); float ax=abs(vRest.x);
 if(wrap>.5){ float al=dot(vec3(ax,vRest.y,vRest.z)-hand0,vec3(.5736,-.8192,0.)),w=step(-.105,al)*step(al,.080)*step(.19,ax); if(w>.5){float q=al*46.+vRest.z*9.+atan(vRest.z,ax-hand0.x)*.35;float l=abs(fract(q)-.5);diffuseColor.rgb=cWrap*(.80+.20*smoothstep(.0,.16,.5-l));gRough=.85;} }`;
const CLOTH=`float z=floor(vZA.x+.5); vec3 p=vRest; vec3 c; float fw=fwidth(p.y)+fwidth(p.x)*.6+1e-5; float ax=abs(p.x); gRough=.88;
 if(z<1.5){ vec2 uv=vec2(clamp((p.x*(vRestN.z>0.?1.:-1.)+.30)/.60,0.,1.)*.5+(vRestN.z>0.?0.:.5),(p.y-.74)/.53); vec4 k4=textureGrad(kit,uv,vec2(dFdx(p.x)*.83,dFdx(p.y)*1.89),vec2(dFdy(p.x)*.83,dFdy(p.y)*1.89)); c=mix(cA,k4.rgb,k4.a*step(ax,.17)*step(p.y,1.20)*smoothstep(.42,.50,abs(vRestN.z))); }
 else if(z<2.5) c=cShorts; else if(z<3.5){ c=cSock; gRough=.70; c*=1.-.16*smoothstep(.16,.05,abs(fract((p.y-.893)*170.)-.5))*smoothstep(.0024,.0008,fw); if(tip>.5&&p.y<.725&&p.y>.712)c=vec3(.80,.58,.12); }
 else if(z<4.5){ c=cBoot; gRough=.40; } else if(z<5.5){ c=cB; float s=smoothstep(.0016+fw*.4,.0004,abs(fract(p.y*0.+(p.x*.52+p.y*.85)*60.)-.5)*.0); c*=.97; } else { c=cBand; gRough=.75; }
 if(z<2.5||z>4.5&&z<5.5) c*=.955+.045*sin(p.x*1300.+p.z*900.)*sin(p.y*1500.)*smoothstep(.0012,.0004,fw);
 if(!gl_FrontFacing) c*=.6; diffuseColor.rgb=c;`;
const HAIR=`gRough=.46; vec3 g=tx0.rgb/.216; diffuseColor.rgb=cHair*mix(vec3(1.),g,.9)+cHair*.12;`;
const BROW=`gRough=.6; vec3 g=tx0.rgb/.216; float up=smoothstep(eyeY+.0165,eyeY+.0185,vRest.y); diffuseColor.rgb=mix(vec3(.018,.012,.011),cHair*mix(vec3(1.),g,.9)*.8+cHair*.05,up);`;
const EYE=`gRough=.12; vec3 e=tx0.rgb; float s0=max(e.r,max(e.g,e.b))-min(e.r,min(e.g,e.b)); float l0=dot(e,vec3(.3,.5,.2)); float ir=(1.-smoothstep(.12,.24,l0)); vec3 col=cIris*(l0*13.+.10); vec3 pu=vec3(.012); diffuseColor.rgb=mix(e*vec3(1.75,2.05,2.1),mix(pu,col,smoothstep(.010,.035,s0)),ir);`;
export function kitTexture(o){
 const S=512,c=document.createElement('canvas');c.width=S*2;c.height=S;const g=c.getContext('2d'); g.textAlign='center';g.textBaseline='middle'; const ink=o.ink||'#16181d';
 g.save();g.translate(S,0);g.fillStyle=ink;g.font='400 66px Lilita One, Arial Black, sans-serif';g.fillText((o.print||'KICKADEMY').toUpperCase().slice(0,10),S/2,172,o.kind==='F'?164:196);if(o.name){g.font='400 44px Lilita One, Arial Black, sans-serif';g.fillText(o.name.toUpperCase().slice(0,9),S/2,232)}g.restore();
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.addEventListener('dispose',()=>{c.width=c.height=1});return t}
const V=T.Vector3,Q=T.Quaternion,a1=new V,a2=new V,a3=new V,q1=new Q,q2=new Q,M1=new T.Matrix4,M2=new T.Matrix4;
class Tail{ // a loose end of cloth: three links that hang, swing and never go through the legs
 constructor(name,rest,par,legs){this.i=[1,2,3].map(k=>id(name+k));this.par=par;this.legs=legs;this.off=new V().subVectors(rest[this.i[0]],rest[par]);this.d=[];this.l=[];for(let k=0;k<3;k++){const v=k<2?new V().subVectors(rest[this.i[k+1]],rest[this.i[k]]):this.d[1].clone().multiplyScalar(this.l[1]);this.l.push(v.length());this.d.push(v.clone().normalize())}this.p=null}
 rigid(b){const P=b[this.par];a1.copy(this.off).applyQuaternion(P.quaternion).add(P.position);for(let k=0;k<3;k++){const B=b[this.i[k]];B.position.copy(a1);B.quaternion.copy(P.quaternion);a1.addScaledVector(a2.copy(this.d[k]).applyQuaternion(P.quaternion),this.l[k])}}
 sim(b,W,Wi,sc,dt,time){const P=b[this.par];a1.copy(this.off).applyQuaternion(P.quaternion).add(P.position).applyMatrix4(W); if(!this.p||this.p[0].distanceTo(a1)>1){this.p=[];this.o=[];a3.copy(a1);for(let k=0;k<3;k++){a3.addScaledVector(a2.copy(this.d[k]).applyQuaternion(P.quaternion).transformDirection(W),this.l[k]*sc);this.p.push(a3.clone());this.o.push(a3.clone())}}
  const n=dt>.02?2:1,h=min(dt,.05)/n; for(let j=0;j<n;j++)for(let k=0;k<3;k++){const p=this.p[k],o=this.o[k];a2.subVectors(p,o).multiplyScalar(.93);o.copy(p);p.add(a2);p.y-=9*h*h;p.x+=sin(time*2.1+k)*.05*h*h;
    // the first link still remembers how it was sewn
    const f=k?this.p[k-1]:a1;if(!k){a3.copy(this.d[0]).applyQuaternion(P.quaternion).transformDirection(W).multiplyScalar(this.l[0]*sc).add(a1);p.lerp(a3,.16)}
    if(this.legs)for(const [A,B,r] of this.legs){const pa=a2.copy(b[A].position).applyMatrix4(W),pb=a3.copy(b[B].position).applyMatrix4(W);pb.sub(pa);const t=min(1,max(0,(p.x-pa.x)*pb.x+(p.y-pa.y)*pb.y+(p.z-pa.z)*pb.z)/pb.lengthSq());pa.addScaledVector(pb,min(1,t));pb.subVectors(p,pa);const d=pb.length(),R=r*sc;if(d<R&&d>1e-4)p.addScaledVector(pb,(R-d)/d)}
    a2.subVectors(p,f);p.copy(f).addScaledVector(a2,this.l[k]*sc/max(1e-5,a2.length()));if(p.y<.02)p.y=.02}
  a3.copy(a1);for(let k=0;k<3;k++){const B=b[this.i[k]];B.position.copy(a3).applyMatrix4(Wi);a2.subVectors(this.p[k],a3).transformDirection(Wi);q1.copy(P.quaternion).invert();a2.applyQuaternion(q1);B.quaternion.copy(P.quaternion).multiply(q2.setFromUnitVectors(this.d[k],a2));a3.copy(this.p[k])} }
}
const HT={parted:1,buzz:1,spikes:1,long:2,buns:2,knot:2};
export class Player{
 constructor(look){ this.look=look; const k=this.kind=look.kind||'M',R=rigOf(k),col=(c,d)=>({value:new T.Color(c||d)}); const hn=look.hair||'parted';
  const u={cSkin:col(look.skin),cA:col(look.a,'#f7f7f4'),cB:col(look.b||look.a,'#f1f1ee'),cShorts:col(look.shorts,'#f4f4f1'),cSock:col(look.socks,'#17181b'),cBoot:col(look.boots,'#d3202c'),cBand:col(look.band,'#17181b'),cHair:col(look.hairColor,'#2a1a12'),cIris:col(look.iris,'#5b3a1e'),cWrap:col(look.wrap===1||look.wrap===true?'#efece2':look.wrap,'#efece2'),rimC:col('#a9d0ff'),rimP:{value:.6},glow:{value:0},tip:{value:look.tip?1:0},wrap:{value:look.wrap&&!look.mitts?1:0},hem:{value:0},eyeY:{value:meta.kinds[k].eye[1]-(k==='M'?.0065:0)},kit:{value:kitTexture(look)},hand0:{value:R.rest[id('handL')]},blink:{value:0},smile:{value:.15},brow:{value:0}}; this.u=u;
  this.bones=makeBones(k); this.group=new T.Group; this.tilt=new T.Group; this.group.add(this.tilt); this.skel=new T.Skeleton(this.bones,boneInverses(k)); for(const b of this.bones)this.tilt.add(b);
  const skin=mat(u,'skin',{map:tx['skin'+k],normalMap:tx['nrm'+k],normalScale:new T.Vector2(.9,.9)},'transformed+=dB*blink+dS*smile;',SKIN.replace('gRough','gRough')),cloth=mat(u,'cloth',{side:T.FrontSide},'',CLOTH),hair=n=>mat(u,'hair',{map:tx['hair'+n],normalMap:tx['hn'+n],side:n===2?T.DoubleSide:T.FrontSide},'',HAIR),brow=mat(u,'brow',{map:tx.hair1},'transformed+=dB*blink;transformed.y+=brow*.006*(1.-smoothstep(.0,.05,abs(position.x)))-brow*.002+smile*.0012*step(eyeY+.017,position.y);',BROW),eye=mat(u,'eye',{map:tx.eye},'',EYE);
  const c0=skin.onBeforeCompile; skin.onBeforeCompile=s=>{c0(s);s.fragmentShader=s.fragmentShader.replace('uniform vec3 cSkin','uniform vec3 hand0; uniform vec3 cSkin')};
  this.mats=[skin,cloth,brow,eye]; const add=(g,m,cast)=>{const q=new T.SkinnedMesh(g,m);q.bind(this.skel,new T.Matrix4);q.frustumCulled=false;q.castShadow=!!cast;q.receiveShadow=!cast;this.tilt.add(q);return q}; const f=look.face||null;
  this.body=add(faceGeo('skin'+k,k,f),skin); add(faceGeo('eyes'+k,k,f),eye); add(faceGeo('brows'+k,k,f),brow); add(geo['gi'+k],cloth); if(hn!=='none'){const h=hair(HT[hn]);this.mats.push(h);this.hair=add(geo[`hair${k}_${hn}`],h)} if(look.beard&&k==='M'){const h=hair(1);this.mats.push(h);add(faceGeo('beardM',k,f),h)} if(look.band)add(geo[`band${k}_${hn}`]||geo[`band${k}_buzz`],cloth); for(const g of ['mitts','guards'])if(look[g])add(geo[g+k],cloth);
  const sm=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}); this.shadow=add(geo['low'+k],sm,true); this.mats.push(sm);
  this.mat=skin; // the uniforms are shared, so this one stands for all
  const dis=skin.dispose.bind(skin); skin.dispose=()=>{dis();for(const m of this.mats)if(m!==skin)m.dispose()};
  const legs=[[id('thighL'),id('shinL'),.098],[id('thighR'),id('shinR'),.098]]; this.tails=[new Tail('beltL',R.rest,0,legs),new Tail('beltR',R.rest,0,legs)]; if(look.band)this.tails.push(new Tail('bandL',R.rest,HEAD),new Tail('bandR',R.rest,HEAD)); else this.rest=[new Tail('bandL',R.rest,HEAD),new Tail('bandR',R.rest,HEAD)];
  this.pose=defaultPose(); this.group.scale.setScalar(look.scale||1); this.nextBlink=1+Math.random()*3; this.time=0 }
 detail(){}
 set(pose,x,z,yaw){ this.pose=pose; this.group.position.set(x,0,z); this.group.rotation.y=yaw; this.tilt.position.y=pose[F.ry]; this.tilt.rotation.set(pose[F.rpitch],0,pose[F.rroll]); applyPose(this.bones,pose,this.kind); const hs=this.look.headS||1; if(hs!==1)this.bones[HEAD].scale.setScalar(hs); for(const t of this.tails)t.rigid(this.bones); if(this.rest)for(const t of this.rest)t.rigid(this.bones) }
 // cloth, eyes
 face(t,dt){ this.time+=dt; this.group.updateMatrix();this.tilt.updateMatrix();M1.multiplyMatrices(this.group.matrix,this.tilt.matrix);if(this.group.parent){this.group.parent.updateWorldMatrix(true,false);M1.premultiply(this.group.parent.matrixWorld)}M2.copy(M1).invert();const sc=this.group.scale.x; if(dt>0)for(const c of this.tails)c.sim(this.bones,M1,M2,sc,dt,this.time);
  this.nextBlink-=dt; const u=this.u; if(this.nextBlink<0){u.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI);if(this.nextBlink<-.16){this.nextBlink=1.5+Math.random()*4;u.blink.value=0}} }
}
