// The basketball players. Bodies, faces and hair: Quaternius "Universal Base Characters" (CC0); the shirts, shorts, socks and boots are made for them here.
import * as T from 'three';
import meta from './player-meta.json';
import {makeBones,boneInverses,applyPose,defaultPose,F,HEAD,rigOf} from './rig.js';
const geo={},lods={},tx={}; let ready=Promise.resolve(); const id=n=>meta.names.indexOf(n);
export function loadPlayer(buf){
 for(const [n,m] of Object.entries(meta.meshes)){ const g=new T.BufferGeometry,p=new Int16Array(buf,m.pos,m.n*3),f=new Float32Array(m.n*3);for(let i=0;i<f.length;i++)f[i]=p[i]/20000;
  g.setAttribute('position',new T.BufferAttribute(f,3));g.setAttribute('normal',new T.InterleavedBufferAttribute(new T.InterleavedBuffer(new Int8Array(buf,m.nrm,m.n*4),4),3,0,true));g.setAttribute('za',new T.BufferAttribute(new Uint8Array(buf,m.za,m.n*2),2));
  g.setAttribute('skinIndex',new T.BufferAttribute(new Uint8Array(buf,m.si,m.n*4),4));g.setAttribute('skinWeight',new T.BufferAttribute(new Uint8Array(buf,m.sw,m.n*4),4,true)); if(m.uv!==undefined)g.setAttribute('uv',new T.BufferAttribute(new Uint16Array(buf,m.uv,m.n*2),2,true));
  g.setIndex(new T.BufferAttribute(new Uint16Array(buf,m.idx,m.t*3),1));g.boundingSphere=new T.Sphere(new T.Vector3(0,.8,0),2.2);geo[n]=g; const L=meta.lod[n]; if(L)for(const t in L)lods[n+t]=new T.BufferAttribute(new Uint16Array(buf,L[t][0],L[t][1]*3),1) }
 ready=Promise.all(Object.entries(meta.tex).map(([n,[o,l]])=>{const t=tx[n]=new T.Texture,im=new Image;t.flipY=false;t.anisotropy=4;t.wrapS=t.wrapT=T.RepeatWrapping;if(!/^(nrm|hn)/.test(n))t.colorSpace=T.SRGBColorSpace;t.minFilter=T.LinearMipmapLinearFilter;return new Promise(ok=>{im.onload=()=>{t.image=im;t.needsUpdate=true;ok()};im.onerror=()=>ok();im.src=URL.createObjectURL(new Blob([new Uint8Array(buf,o,l)],{type:'image/webp'}));})})); return ready;
}
export const loadLod=()=>{};   // the lighter nets come with the people
// the same points with fewer triangles, for players seen from far away
const with_=(g,name,tag)=>{const ix=lods[name+tag];if(!ix)return g;const k='_'+tag;if(g[k])return g[k];const q=new T.BufferGeometry;for(const a in g.attributes)q.setAttribute(a,g.attributes[a]);q.setIndex(ix);q.boundingSphere=g.boundingSphere;return g[k]=q};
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
  s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nattribute vec2 za; ${COMMON} uniform float blink,smile,brow; uniform float eyeY; ${kind==='skin'||kind==='brow'?'attribute vec3 dB,dS;':''}`).replace('#include <begin_vertex>',`#include <begin_vertex>\n vRest=position;vRestN=normal;vZA=vec2(za.x,za.y/255.);if(za.x>3.5&&za.x<4.5)transformed.y=min(transformed.y,.090);if(za.x>2.5&&za.x<3.5)vZA.y=max(vZA.y,.78);if(za.x>1.5&&za.x<2.5)transformed.xz*=1.-.085*smoothstep(.765,.815,position.y);${vs}`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\n${COMMON} uniform float eyeY; uniform vec3 cSkin,cA,cB,cShorts,cSock,cBoot,cSole,cBand,cHair,cIris,cGlove,rimC,arm0,hand0; uniform float rimP,glow,gloved,sleeves,bootK,armX,cuff; uniform vec2 look; uniform sampler2D kit; float gRough;\nfloat vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}`)
   .replace('#include <map_fragment>',params.map?(kind==='eye'?'vec4 tx0=texture2D(map,vMapUv-vec2(look.x,-look.y)*7.);':'vec4 tx0=texture2D(map,vMapUv);'):'').replace('#include <color_fragment>',fs).replace('#include <roughnessmap_fragment>','float roughnessFactor=gRough;').replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n'+SHADE).replace('#include <opaque_fragment>','outgoingLight+=glow*diffuseColor.rgb;\n#include <opaque_fragment>\n gl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(2.5));') }; m.customProgramCacheKey=()=>'hoop2-'+kind+(params.map?1:0); return m }
const SKIN=`gRough=.52; vec3 k0=tx0.rgb/.337; diffuseColor.rgb=cSkin*mix(vec3(dot(k0,vec3(.3,.5,.2))),k0,.75); float ax=abs(vRest.x);
 if(sleeves>1.5&&ax>armX-.05){ float t=dot(vec3(ax,vRest.y,vRest.z)-arm0,vec3(.5736,-.8192,0.)); if(t<.128&&vRest.y<1.32){diffuseColor.rgb=cB*(.90+.16*vn(vRest.xy*vec2(46.,30.)+vRest.z*20.))*(1.-.35*smoothstep(.0,.002,.0035-abs(t-.119)));gRough=.78;} }
 if(ax>armX-.02&&vRest.y<1.2){ float al=dot(vec3(ax,vRest.y,vRest.z)-hand0,vec3(.5736,-.8192,0.)); if(sleeves>.5&&sleeves<1.5&&al<-.012){diffuseColor.rgb=al>-.035?cB:cA;gRough=.74;}
  if(gloved>.5&&al>-.030){ vec3 c=mix(cGlove,cB,smoothstep(.0,.0015,.007-abs(al+.012))); c=mix(c,cA,smoothstep(.001,.0,length(vec2(al-.052,vRest.z-hand0.z))-.016)); diffuseColor.rgb=c; gRough=.62; } }`;
const CLOTH=`#define sst smoothstep
 float z=floor(vZA.x+.5); vec3 p=vRest; vec3 c; float fw=fwidth(p.y)+fwidth(p.x)*.6+1e-5; float ax=abs(p.x); gRough=.74;
 if(z<1.5){ vec2 uv=vec2(clamp((p.x*(vRestN.z>0.?1.:-1.)+.30)/.60,0.,1.)*.5+(vRestN.z>0.?0.:.5),(p.y-.76)/.51); c=textureGrad(kit,uv,vec2(dFdx(p.x)*.83,dFdx(p.y)*1.96),vec2(dFdy(p.x)*.83,dFdy(p.y)*1.96)).rgb; c=mix(c,cA,sst(armX-.026,armX-.018,ax)); float t=dot(vec3(ax,p.y,p.z)-arm0,vec3(.5736,-.8192,0.));  c=mix(c,cB,sst(.052,.048,abs(p.z+.006))*step(.085,ax)*step(p.y,arm0.y-.02)); {vec2 q=fract(vec2(p.x+p.z,p.y)*150.)-.5;c*=1.-.20*sst(.40,.20,length(q))*sst(.0034,.0012,fw);} c*=.90+.18*vn(vec2(ax*9.+p.z*7.,p.y*22.+ax*14.)); }
 else if(z<2.5){ gRough=.76; c=cShorts; c=mix(c,cB,sst(.0,.004,.040-abs(p.z+.004))*step(.12,ax)); {vec2 q=fract(vec2(p.x+p.z,p.y)*150.)-.5;c*=1.-.20*sst(.40,.20,length(q))*sst(.0034,.0012,fw);} c*=.90+.18*vn(vec2(p.x*16.+p.z*10.,p.y*9.)); }
 else if(z<3.5){ gRough=.85; c=cSock; float b=step(.200,p.y)*step(p.y,.210)+step(.217,p.y)*step(p.y,.227); c=mix(c,cB==cSock?cA:cB,clamp(b,0.,1.)); c*=.93+.07*sin(p.y*1500.)*sst(.0012,.0004,fw); }
 else if(z<4.5){ gRough=.32; c=cBoot; float lx=ax-.088; float sw=p.y-(.030+.028*sin((p.z+.04)*22.)); c=mix(c,cSole,sst(.0,.0015,.0065-abs(sw))*step(.012,abs(lx))*step(-.05,p.z)*step(p.z,.09)); 
  if(bootK>-.5){ float zz=p.z, y=p.y, side=step(.012,abs(lx)); vec3 b=cBoot, dk=vec3(.03,.035,.07);
   if(bootK<.5){ b=mix(vec3(.93,.95,.98),vec3(.07,.25,.85),sst(.0,.0015,.006-abs(y-.034-.35*(zz-.02)))*side); b=mix(b,vec3(.07,.25,.85),sst(.0,.0015,.006-abs(y-.052-.35*(zz-.02)))*side); b=mix(b,vec3(.07,.25,.85),sst(.125,.128,zz)); }
   else if(bootK<1.5){ float f=vn(vec2(zz*34.-y*10.,y*60.+lx*30.))*.055+vn(vec2(zz*80.,y*90.))*.02; float h=zz+f-.02; b=mix(vec3(.16,.01,.02),vec3(.95,.10,.02),sst(-.05,.01,h)); b=mix(b,vec3(1.,.48,.03),sst(.03,.06,h)); b=mix(b,vec3(1.,.88,.25),sst(.09,.125,h)); }
   else if(bootK<2.5){ vec2 g=vec2(zz*26.+y*12.,y*30.-lx*18.); float e=1.; vec2 id=floor(g); for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){ vec2 o=id+vec2(float(i),float(j)); vec2 q=fract(sin(vec2(dot(o,vec2(12.7,78.2)),dot(o,vec2(39.3,11.1))))*437.5); float d=length(g-o-q); if(d<e){e=d;b=mix(vec3(.55,.90,1.),vec3(.06,.42,.85),q.x);} } b=mix(b,vec3(1.),sst(.10,.0,e)*.9+sst(.10,.16,zz)*.55); gRough=.16; }
   else if(bootK<3.5){ float q=y-.045-.018*(abs(fract(zz*15.)-.5)*4.-1.); b=mix(vec3(.04,.05,.12),vec3(.72,1.,.10),sst(.0,.002,.0085-abs(q))*side); b=mix(b,vec3(.72,1.,.10),sst(.118,.122,zz)); b=mix(b,vec3(.72,1.,.10),sst(-.035,-.039,zz)); }
   else { float w=.5+.5*sin(zz*46.+y*80.); b=mix(vec3(.72,.40,.03),vec3(1.,.80,.22),sst(.1,.9,w)); b=mix(b,vec3(1.,.96,.72),sst(.86,1.,w)*.8); b=mix(b,dk,sst(.0,.0015,.0045-abs(y-.040-.45*(zz-.02)))*side); gRough=.17; }
   if(y<.088){ float t=zz-.015, top=step(abs(lx),.017)*step(.0,t)*step(t,.075)*step(.045,y); b=mix(b,b*.45,top); b=mix(b,vec3(.98),top*sst(.0045,.003,abs(fract(t*62.)-.5)*.0161)); c=b; } 
  } if(p.y>.086)c=cSock*.97,gRough=.85; }
 else if(z<5.5){ gRough=.4; c=bootK<-.5?cSole:bootK<.5?vec3(.07,.25,.85):bootK<1.5?vec3(1.,.72,.05):bootK<2.5?vec3(.9,.98,1.):bootK<3.5?vec3(.72,1.,.10):vec3(.05,.05,.09); }
 else if(z<6.5){ gRough=.7; c=vec3(.95); }
 else { c=cB; gRough=.75; if(p.y>1.30)c=cBand; }
 if(!gl_FrontFacing) c*=.6; diffuseColor.rgb=c;`;
const HAIR=`gRough=.46; vec3 g=tx0.rgb/.216; diffuseColor.rgb=cHair*mix(vec3(1.),g,.9)+cHair*.12;`;
const BROW=`gRough=.6; vec3 g=tx0.rgb/.216; float up=smoothstep(eyeY+.0165,eyeY+.0185,vRest.y); diffuseColor.rgb=mix(vec3(.018,.012,.011),cHair*mix(vec3(1.),g,.9)*.8+cHair*.05,up);`;
const EYE=`gRough=.12; vec3 e=tx0.rgb; float s0=max(e.r,max(e.g,e.b))-min(e.r,min(e.g,e.b)); float l0=dot(e,vec3(.3,.5,.2)); float ir=(1.-smoothstep(.12,.24,l0)); vec3 col=cIris*(l0*13.+.10); vec3 pu=vec3(.012); diffuseColor.rgb=mix(e*vec3(1.75,2.05,2.1),mix(pu,col,smoothstep(.010,.035,s0)),ir);`;
export function kitTexture(o){
 const S=512,q=o.tex||1,c=document.createElement('canvas');c.width=S*2*q;c.height=S*q;const g=c.getContext('2d');g.scale(q,q);
 for(let k=0;k<2;k++){g.save();g.beginPath();g.rect(k*S,0,S,S);g.clip();g.translate(k*S,0);g.fillStyle=o.a;g.fillRect(0,0,S,S);g.fillStyle=o.b;
  if(o.style==='stripes')for(let i=-2;i<=2;i++)g.fillRect(S/2+i*84-20,0,40,S);
  if(o.style==='hoops')for(let i=0;i<5;i++)g.fillRect(0,70+i*104,S,46);
  if(o.style==='sash'){g.save();g.translate(S/2,S/2);g.rotate(k?.72:-.72);g.fillRect(-S,-42,S*2,84);g.restore()}
  if(o.style==='half')g.fillRect(k?0:S/2,0,S/2,S);
  if(o.style==='chev'){g.lineWidth=40;g.strokeStyle=o.b;g.beginPath();g.moveTo(60,130);g.lineTo(S/2,250);g.lineTo(S-60,130);g.stroke()}
  if(o.style==='bolt'){g.globalAlpha=.9;g.beginPath();for(const [x,y] of [[330,0],[180,250],[260,250],[190,512],[380,200],[290,200],[400,0]])g.lineTo(k?S-x:x,y);g.fill();g.globalAlpha=1}
  if(o.style==='fade'){const h=g.createLinearGradient(0,150,0,S);h.addColorStop(0,o.a);h.addColorStop(1,o.b);g.fillStyle=h;g.fillRect(0,0,S,S)}
  const num=String(o.number),ink=o.ink||'#fff',out=o.outline||'rgba(0,0,0,.55)'; g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
  if(k){g.font='400 176px Lilita One, Lilita, Arial Black, sans-serif';g.lineWidth=20;g.strokeStyle=out;g.strokeText(num,S/2,252);g.fillStyle=ink;g.fillText(num,S/2,252); if(o.name){g.font='400 34px Lilita One, Lilita, Arial Black, sans-serif';g.lineWidth=9;g.strokeText(o.name.toUpperCase().slice(0,9),S/2,128);g.fillText(o.name.toUpperCase().slice(0,9),S/2,128)}}
  else {g.font='400 84px Lilita One, Lilita, Arial Black, sans-serif';g.lineWidth=12;g.strokeStyle=out;g.strokeText(num,S/2,235);g.fillStyle=ink;g.fillText(num,S/2,235);g.save();g.translate(338,150);g.fillStyle=ink;g.beginPath();g.moveTo(-24,-26);g.lineTo(24,-26);g.lineTo(24,6);g.quadraticCurveTo(20,26,0,34);g.quadraticCurveTo(-20,26,-24,6);g.fill();g.fillStyle=o.a;g.font='400 38px Lilita One, Lilita, Arial Black';g.fillText('K',0,2);g.restore()}
  g.restore()}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.addEventListener('dispose',()=>{c.width=c.height=1});return t}
// ---- who is who. The looks in the games name an older set of heads and hair; here they become the new people
const HEADSET={kian:{jaw:-.3,eye:.3,chin:-.2},mika:{wide:.3,eye:.1,nose:-.2,chin:-.4},kofi:{nose:.7,lips:.7,jaw:.3,eye:.2},max:{jaw:.9,wide:.4,chin:.5,nose:.4},zuri:{eye:.6,lips:.7,nose:.5,cheek:.3},ruby:{eye:.5,nose:-.4,tip:.7,cheek:.5},lina:{eye:.4,wide:.2,nose:-.2,lips:.2}};
const hash=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))%9973;return h};
function person(o){ if(o.kind)return o; const k=o.girl?'F':'M',q=hash((o.name||'')+(o.head||'')+o.skin+o.hairColor+(o.name?'':o.number||'')); let face={};
 const [a,rest]=(o.head||(k==='F'?['zuri','ruby','lina']:['kian','mika','kofi','max'])[q%(k==='F'?3:4)]).split('+'),A=HEADSET[a]||{}; if(rest){const [b,w0]=rest.split('*'),B=HEADSET[b]||{},w=+w0||.5;for(const x of new Set([...Object.keys(A),...Object.keys(B)]))face[x]=(A[x]||0)*(1-w)+(B[x]||0)*w}else face={...A};
 const h=o.hair==='none'?'none':k==='F'?({short:'parted',side:'long',mop:'long',tail:'knot',puffs:'buns',curly:'curls',flat:'buzz'}[o.hair]||'long'):({short:o.head==='kian'&&/e3ae85/i.test(o.skin)?'spikes':['parted','buzz','parted','curls','spikes','long'][q%6],side:'parted',mop:['long','curls'][q%2],tail:'knot',puffs:'curls',curly:'curls',flat:'buzz'}[o.hair]||'parted');
 const sk=new T.Color(o.skin||'#d69c7c'),m=Math.max(sk.r,sk.g,sk.b);if(m>.56)sk.multiplyScalar(.56/m+(1-.56/m)*.25); return {...o,skin:sk,kind:k,hair:h,face:Object.keys(face).length?face:null,beard:o.beard??(k==='M'&&!!o.name&&!o.hero&&q%7===3),headS:1.08} }
const HT={parted:1,buzz:1,spikes:1,curls:1,long:2,buns:2,knot:2};
export class Player{
 constructor(look){ this.look=look; const lk=person(look),k=this.kind=lk.kind,R=rigOf(k),col=(c,d)=>({value:new T.Color(c||d)}),hn=lk.hair,f=lk.face;
  const u=this.u={cSkin:col(lk.skin,'#d69c7c'),cA:col(lk.a,'#ffffff'),cB:col(lk.b,'#dddddd'),cShorts:col(lk.shorts,'#ffffff'),cSock:col(lk.socks,'#ffffff'),cBoot:col(lk.boots,'#f4f7fb'),cSole:col(lk.sole,'#f4f7fb'),cBand:col(lk.band,'#ffffff'),cHair:col(lk.hairColor,'#2a1a12'),cIris:col(lk.iris,'#5b3a1e'),cGlove:col(lk.gloves,'#ffffff'),gloved:{value:lk.gloves?1:0},sleeves:{value:lk.sleeves?1:lk.tee?2:0},bootK:{value:lk.bootKind??-1},armX:{value:R.rest[id('armL')].x},cuff:{value:k==='M'?.118:.103},arm0:{value:R.rest[id('armL')]},hand0:{value:R.rest[id('handL')]},eyeY:{value:meta.kinds[k].eye[1]-(k==='M'?.0065:0)},rimC:col('#9cc8ff'),rimP:{value:.55},glow:{value:0},kit:{value:kitTexture(lk)},blink:{value:0},smile:{value:.15},brow:{value:0},look:{value:new T.Vector2}};
  this.bones=makeBones(k); this.group=new T.Group; this.tilt=new T.Group; this.group.add(this.tilt); this.skel=new T.Skeleton(this.bones,boneInverses(k)); for(const b of this.bones)this.tilt.add(b);
  const skin=mat(u,'skin',{map:tx['skin'+k],normalMap:tx['nrm'+k],normalScale:new T.Vector2(.9,.9)},'transformed+=dB*blink+dS*smile;{float ax=abs(position.x),hid=smoothstep(.49,.53,position.y)*(1.-smoothstep(1.10,1.14,position.y))*(1.-smoothstep(.115,.14,ax)*step(.84,position.y));transformed-=normal*.013*hid;}',SKIN),cloth=mat(u,'cloth',{},'',CLOTH),hm=n=>mat(u,'hair',{map:tx['hair'+n],normalMap:tx['hn'+n],side:n===2?T.DoubleSide:T.FrontSide},'',HAIR),brow=mat(u,'brow',{map:tx.hair1},'transformed+=dB*blink;transformed.y+=brow*.006*(1.-smoothstep(.0,.05,abs(position.x)))-brow*.002+smile*.0012*step(eyeY+.017,position.y);',BROW),eye=mat(u,'eye',{map:tx.eye},'',EYE);
  this.mats=[skin,cloth,brow,eye]; this.parts=[]; const add=(name,g,m,cast)=>{const q=new T.SkinnedMesh(g,m);q.bind(this.skel,new T.Matrix4);q.frustumCulled=false;q.castShadow=!!cast;q.receiveShadow=!cast;this.tilt.add(q);if(!cast)this.parts.push([q,g,name]);return q};
  this.body=add('skin'+k,faceGeo('skin'+k,k,f),skin); this.eyes=add('eyes'+k,faceGeo('eyes'+k,k,f),eye); this.brows=add('brows'+k,faceGeo('brows'+k,k,f),brow); add('kit'+k,geo['kit'+k],cloth); if(hn!=='none'){const h=hm(HT[hn]),n=`hair${k}_${hn}`;this.mats.push(h);this.hair=add(n,geo[n],h)} if(lk.beard){const h=hm(1);this.mats.push(h);add('beardM',faceGeo('beardM',k,f),h)} if(lk.band)add('',geo[`band${k}_${hn}`]||geo[`band${k}_buzz`],cloth);
  const sm=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}); this.shadow=add('',geo['low'+k],sm,true); this.mats.push(sm); this.mat=skin; const dis=skin.dispose.bind(skin); skin.dispose=()=>{dis();for(const m of this.mats)if(m!==skin)m.dispose()};
  this.headS=lk.headS||1; this.pose=defaultPose(); this.group.scale.setScalar(lk.scale||1); this.nextBlink=1+Math.random()*3; this.lv=2 }
 // hi: true a close look, false an ordinary one, 0 far away
 detail(hi){ const v=hi===0?0:hi?2:1; if(v===this.lv)return; this.lv=v; const t=['far','mid',''][v]; for(const [m,g,n] of this.parts)m.geometry=t&&n?with_(g,n,t):g; this.brows.visible=v>0; this.shadow.geometry=geo[(v?'low':'tiny')+this.kind] }
 set(pose,x,z,yaw){ this.pose=pose; this.group.position.set(x,0,z); this.group.rotation.y=yaw; this.tilt.position.y=pose[F.ry]; this.tilt.rotation.set(pose[F.rpitch],0,pose[F.rroll]); this.bones[7].scale.setScalar(1);this.bones[10].scale.setScalar(1); applyPose(this.bones,pose,this.kind); this.bones[HEAD].scale.setScalar(this.headS) }
 face(t,dt){ this.nextBlink-=dt; const u=this.u; if(this.nextBlink<0){u.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI);if(this.nextBlink<-.16){this.nextBlink=1.5+Math.random()*4;u.blink.value=0}} }
}
