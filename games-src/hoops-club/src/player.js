// Builds players from the baked mesh. One material program paints skin, face, kit, socks, boots and hair.
import * as T from 'three';
import meta from './player-meta.json';
import {makeBones,boneInverses,applyPose,defaultPose,F,HEAD} from './rig.js';
let geo={},mask=null; const H=meta.heads; export const HEADS=Object.keys(H.pos);
export function loadPlayer(buf){
 for(const [n,m] of Object.entries(meta.meshes)){
  const g=new T.BufferGeometry,p=new Int16Array(buf,m.pos,m.n*3),f=new Float32Array(m.n*3); for(let i=0;i<f.length;i++)f[i]=p[i]/20000;
  g.setAttribute('position',new T.BufferAttribute(f,3)); g.setAttribute('normal',new T.InterleavedBufferAttribute(new T.InterleavedBuffer(new Int8Array(buf,m.nrm,m.n*4),4),3,0,true));
  g.setAttribute('za',new T.BufferAttribute(new Uint8Array(buf,m.za,m.n*2),2)); if(!m.one){g.setAttribute('skinIndex',new T.BufferAttribute(new Uint8Array(buf,m.si,m.n*4),4)); g.setAttribute('skinWeight',new T.BufferAttribute(new Uint8Array(buf,m.sw,m.n*4),4,true))}
  if(m.one){ const si=new Uint8Array(m.n*4),sw=new Uint8Array(m.n*4);for(let i=0;i<m.n;i++){si[i*4]=m.one;sw[i*4]=255} g.setAttribute('skinIndex',new T.BufferAttribute(si,4));g.setAttribute('skinWeight',new T.BufferAttribute(sw,4,true));g.setAttribute('can',new T.BufferAttribute(new Int16Array(buf,m.can,m.n*3),3));
   const a=new Uint16Array(buf,m.idx,m.t*3),k=a.length-m.dbl,q=new Uint16Array(a.length+k);q.set(a);for(let i=0;i<k;i+=3){q[a.length+i]=a[m.dbl+i];q[a.length+i+1]=a[m.dbl+i+2];q[a.length+i+2]=a[m.dbl+i+1]} g.setIndex(new T.BufferAttribute(q,1)) } // ribbons of hair show from both sides
  else g.setIndex(new T.BufferAttribute(new Uint16Array(buf,m.idx,m.t*3),1)); g.boundingSphere=new T.Sphere(new T.Vector3(0,.8,0),2.2); geo[n]=g;
 }
 // every head is the same net of points in another shape, so all but the shape is shared
 const n=H.n,A=(C,o,k,norm)=>new T.BufferAttribute(new C(buf,o,n*k),k,norm),sh={za:A(Uint8Array,H.za,2),skinIndex:A(Uint8Array,H.si,4),skinWeight:A(Uint8Array,H.sw,4,true),can:A(Int16Array,H.can,3),dS:A(Int16Array,H.dS,3),dB:A(Int16Array,H.dB,3),nS:A(Int8Array,H.nS,4,true)},I=[new T.BufferAttribute(new Uint16Array(buf,H.idx,H.t*3),1),new T.BufferAttribute(new Uint16Array(buf,H.lo,H.tl*3),1)];
 for(const h of HEADS){ const p=new Int16Array(buf,H.pos[h],n*3),f=new Float32Array(n*3);for(let i=0;i<f.length;i++)f[i]=p[i]/20000; const P=new T.BufferAttribute(f,3),N=A(Int8Array,H.nrm[h],4,true);
  I.forEach((ix,k)=>{const g=new T.BufferGeometry;g.setAttribute('position',P);g.setAttribute('normal',N);for(const a in sh)g.setAttribute(a,sh[a]);g.setIndex(ix);g.boundingSphere=new T.Sphere(new T.Vector3(0,.8,0),2.2);geo['head_'+h+(k?'_lo':'')]=g}) }
 mask=new T.Texture();mask.flipY=false;mask.generateMipmaps=true;mask.minFilter=T.LinearMipmapLinearFilter;mask.anisotropy=4;const im=new Image;im.onload=()=>{mask.image=im;mask.needsUpdate=true};im.src=URL.createObjectURL(new Blob([new Uint8Array(buf,H.mask[0],H.mask[1])],{type:'image/webp'})); mask.userData.ready=im.decode().catch(()=>{});
}
// lighter shapes for a full stadium: the same points with fewer triangles between them
let far=null; export function loadLod(buf,map){ far={}; const ix=n=>new T.BufferAttribute(new Uint16Array(buf,map[n][0],map[n][1]),1),as=(g,n)=>{const q=new T.BufferGeometry;for(const a in g.attributes)q.setAttribute(a,g.attributes[a]);q.setIndex(ix(n));q.boundingSphere=g.boundingSphere;return q}; far.body=as(geo.mid,'mid');far.low=as(geo.low,'low');for(const h of HEADS){far['head_'+h]=as(geo['head_'+h],'head');far['head_'+h+'_lo']=as(geo['head_'+h],'headS')} for(const n in map)if(n.startsWith('hair_'))far[n]=as(geo[n],n) }
export const playerGeometry=n=>geo[n]; export const facesReady=()=>mask.userData.ready;
// a new face between two we have: every head is the same net of points, so 'max+kofi*.4' is forty per cent of the way over
const mixed={}; function mixHead(n){ if(geo['head_'+n])return n; const [a,q]=n.split('+'),[b,w0]=q.split('*'),w=+w0||.5; if(!H.pos[a]||!H.pos[b])return a; const lerp=(A,B,k,C)=>{const o=new C(A.length);for(let i=0;i<o.length;i++)o[i]=A[i]+(B[i]-A[i])*k;return o},pa=geo['head_'+a].attributes,pb=geo['head_'+b].attributes,P=new T.BufferAttribute(lerp(pa.position.array,pb.position.array,w,Float32Array),3),M=new T.BufferAttribute(lerp(pa.normal.array,pb.normal.array,w,Int8Array),4,true);
 const put=(store,k,from)=>{if(!store||!store[from])return;const g=new T.BufferGeometry;for(const x in store[from].attributes)g.setAttribute(x,store[from].attributes[x]);g.setAttribute('position',P);g.setAttribute('normal',M);g.setIndex(store[from].index);g.boundingSphere=store[from].boundingSphere;store[k]=g}; for(const e of ['','_lo']){put(geo,'head_'+n+e,'head_'+a+e);put(far,'head_'+n+e,'head_'+a+e)} mixed[n]=1; H.fit[n]={s:lerp(H.fit[a].s,H.fit[b].s,w,Array),o:lerp(H.fit[a].o,H.fit[b].o,w,Array)}; return n }
const headFor=o=>o.head&&o.head.includes('+')?mixHead(o.head):o.head&&H.pos[o.head]?o.head:(()=>{const c=new T.Color(o.skin),l=c.r*.3+c.g*.6+c.b*.1; return o.girl?(l<.2?'zuri':l<.48?'lina':'ruby'):(l<.2?'kofi':l<.40?'lian':'kian').replace('lian','kian')})();
const VS=`attribute vec3 can,dS,dB; attribute vec4 nS; uniform float blink,smile; uniform vec3 hairS,hairO; varying vec3 vCan; attribute vec2 za; varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;`;
const FS=`uniform float curl; varying vec3 vCan; uniform sampler2D mask; uniform float freck; varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;
uniform vec3 cSkin,cA,cB,cShorts,cSock,cBoot,cSole,cHair,cIris,cBand; uniform sampler2D kit; uniform float blink,smile,brow; uniform vec2 look; uniform float girl; uniform vec3 rimC; uniform float rimP; uniform float glow; uniform vec3 cGlove; uniform float gloved,sleeves;
float gRough; float sst(float a,float b,float x){return smoothstep(a,b,x);}
float seg(vec2 p,vec2 a,vec2 b){vec2 d=b-a;float t=clamp(dot(p-a,d)/dot(d,d),0.,1.);return length(p-a-t*d);}
float n3(vec3 p){return sin(p.x+1.7*sin(p.y*.9+p.z))*sin(p.y*1.1+1.3*sin(p.z*1.2))*cos(p.z+.6*sin(p.x));}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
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
 else if(z<1.5){ gRough=.74; vec2 uv=vec2(clamp((p.x*(vRestN.z>0.?1.:-1.)+.30)/.60,0.,1.)*.5+(vRestN.z>0.?0.:.5),(p.y-.74)/.53); c=textureGrad(kit,uv,vec2(dFdx(p.x)*.83,dFdx(p.y)*1.89),vec2(dFdy(p.x)*.83,dFdy(p.y)*1.89)).rgb; c=mix(c,cA,sst(.118,.124,ax)); float t=dot(vec3(ax,p.y,p.z)-vec3(.146,1.172,0.),vec3(.5736,-.8192,0.)); 
  { vec3 q=vec3(ax,p.y,p.z); vec3 h=q-vec3(.142,1.142,-.006); float ho=length(vec2(h.y*.94+max(0.,h.y)*-.12,h.z))-.080; float nk=length(vec2(p.x,p.z+.004-(p.y-1.172)*.236))-(.070+(p.y-1.172)*.123); if(p.y>1.02&&(ho<.0135&&ax>.085||nk<.0145&&p.y>1.09))c=cB; float sd=abs(p.z+.004); if(ax>.09&&p.y<1.03&&sd<.030)c=sd<.022?cB:cA; }
  c*=.97+.03*sin(p.x*1500.)*sin(p.y*1500.)*sst(.0012,.0004,fw); }
 else if(z<2.5){ gRough=.76; c=cShorts; float sd=sst(.0,.003,.026+.10*(.74-p.y)*step(p.y,.74)-abs(p.z+.002))*step(.10,ax); c=mix(c,cB,sd); if(p.y<.488||p.y>.886)c=cB; }
 else if(z<3.5){ gRough=.85; c=cSock; float b=step(.168,p.y)*step(p.y,.182); c=mix(c,cB==cSock?cA:cB,clamp(b,0.,1.)); c*=.93+.07*sin(p.y*1500.)*sst(.0012,.0004,fw);}
 else if(z<4.5){ gRough=.46; c=cBoot; float lx=ax-.088; float sw=abs(p.y-(.052+.020*sin((p.z+.02)*30.)))-.0075*sst(-.075,.03,p.z); c=mix(c,cSole,sst(.0012,-.0012,sw)*step(.020,abs(lx))*step(-.062,p.z)*step(p.z,.062)); if(p.y>.128)c=mix(c,cSole,.75); if(p.z>.112&&p.y<.052)c=mix(c,cSole,.0); c*=.96+.04*sin(p.z*700.)*sin(p.y*700.)*sst(.0014,.0005,fw); }
 else if(z<5.5){ gRough=.55; c=mix(cSole,vec3(.93),.55); if(p.y<.008)c=cBoot*.7; }
 else if(z<6.5){ gRough=.7; c=vec3(.95); }
 else if(z>9.5&&z<10.5){ gRough=.50; c=cSkin; vec3 q=vCan; float x=abs(q.x), y=q.y; float front=sst(.45,.75,q.z)*step(-1.2,y); float dark=1.-sst(.05,.35,dot(cSkin,vec3(.33)));
  float zone=.5+.5*sin(q.x*9.+1.3*sin(q.y*7.))*sin(q.y*8.+q.z*5.); c*=.97+.05*zone;
  c=mix(c,c*vec3(1.10,.80,.76),.50*front*sst(.27,.03,length(vec2(x-.40,(y+.02)*1.15))));        // cheeks
  c=mix(c,c*vec3(1.08,.82,.78),.45*front*sst(.16,.02,length(vec2(x,y+.05))));                   // nose
  c=mix(c,c*vec3(1.08,.78,.74),.50*sst(.70,.80,x)*sst(.62,.40,abs(y-.10)*1.6));                 // ears
  c=mix(c,c*vec3(.86,.76,.76),.40*front*sst(.17,.04,length(vec2(x-.33,(y-.27)*1.25))));         // round the eyes
  c=mix(c,c*vec3(1.03,1.0,.93),.5*sst(.45,.75,y)*front);
  if(freck>.5){ vec2 g=q.xy*vec2(15.,16.),id=floor(g); vec2 o=fract(sin(vec2(dot(id,vec2(12.7,78.2)),dot(id,vec2(39.3,11.1))))*437.5); float d=length(fract(g)-.5-(o-.5)*.7); c=mix(c,c*vec3(.74,.55,.44),front*.8*step(.38,o.x)*(.4+.6*o.y)*sst(.10+.12*o.y,.04,d)*sst(.20,.06,abs(y-.02+x*.12))*sst(.56,.34,x)); }
  float hl=sst(-.05,.09,y+.05*(vn(q.yz*vec2(16.,40.))-.5)-mix(mix(-.18,.20,sst(-.35,-.05,q.z)),1.00,sst(.42,1.0,q.z)))*sst(.79,.755,x+step(.55,y)*-.5+step(q.z,-.38)*-.5); c=mix(c,mix(c,cHair,.86)*(.82+.36*vn(vec2(q.z*60.,y*9.))),hl);
  vec2 uv=vec2(min(x/.7,.995)*.5+girl*.5+(girl>.5?.0008:0.),(.7-y)/1.4); vec3 m=textureGrad(mask,uv,dFdx(vec2(x*.714,-y*.714)),dFdy(vec2(x*.714,-y*.714))).rgb*step(x,.7)*step(abs(y),.7)*sst(.5,.7,q.z);
  vec3 lip=mix(c*vec3(1.02,.60,.60),c*vec3(1.0,.66,.70),dark); lip=mix(lip,lip*vec3(1.10,.86,.90),girl); c=mix(c,lip,m.r*.88); gRough=mix(gRough,.36,m.r*.8);
  c=mix(c,mix(cHair,c,.16)*.80,m.g*mix(.92,.80,girl)); float cav=sst(.36,.12,vZA.y)*sst(.4,.9,q.z)*step(y,.1); c=mix(c,vec3(.045,.026,.022),m.b*mix(.95,.55,step(y,-.2))*(1.-cav)*(1.-.8*smile*step(y,-.2)));
  c=mix(c,mix(vec3(.20,.045,.045),vec3(.42,.12,.11),step(y,-.2)),cav); }
 else if(z>6.5&&z<7.5){ vec2 e=vCan.xy-vec2(look.x,look.y)*9.; float r=length(e),R=.56; gRough=.22; vec3 ir=mix(cIris*.50,cIris*2.1,sst(-.5,1.,-e.y/R)); float a=atan(e.y,e.x); ir*=.80+.26*sin(a*17.+3.*sin(a*5.))*sst(.16,.34,r)+.16*sin(a*41.); ir=mix(ir,cIris*1.6,.35*sst(.30,.20,r)); ir=mix(ir,cIris*.16,sst(R*.80,R*.99,r));
  vec3 wh=vec3(.90,.885,.865); wh=mix(wh,vec3(.80,.52,.47),.55*sst(.62,.98,abs(vCan.x))); c=mix(ir,wh,sst(R-.012-fwidth(r),R+.022+fwidth(r),r)); c=mix(vec3(.008),c,sst(.235-fwidth(r),.265+fwidth(r),r)); c*=mix(1.,.42,sst(.10,.52,vCan.y)); c=mix(vec3(1.7),c,sst(.075,.11,length(e-vec2(-.17,.20)))); c=mix(c+.22,c,sst(.03,.09,length(e-vec2(.17,-.22)))); }
 else if(z>10.5&&z<11.5){ gRough=.8; c=mix(cHair*.35,vec3(.02,.014,.012),.7); }
 else if(z>12.5){ float kd=floor(vCan.z*.5+.001), q=vCan.z-2.*kd, u=vCan.x*mix(7.,5.,kd)+q*19.; float s1=vn(vec2(u*1.7,q*31.+vCan.y*2.)), s2=vn(vec2(u*5.,q*17.+vCan.y*3.)); float st=s1*.6+s2*.4; st=mix(.5,st,sst(.010,.002,fw)); c=cHair*(.42+.95*st)*(.80+.40*q)*mix(.55,1.18,sst(0.,.75,vCan.y)); c+=(cHair*.8+.030)*st*sst(.13,.0,abs(vCan.y-.46-.12*q))*.55; gRough=.46+.2*st; }
 else if(z>11.5){ gRough=.28; c=vec3(.93,.915,.87); c*=mix(1.,.35,sst(.18,.31,abs(vCan.x))); c*=1.-.35*sst(.012,.0,abs(fract(abs(vCan.x)*13.)-.5)*.077-.0); }
 else if(z<8.5){ gRough=.58; vec3 k=p-vec3(0.,1.45,-.02); float az=atan(k.x,k.z+.03), po=acos(clamp(normalize(k-vec3(0.,0.,-.03)).y,-1.,1.)); float st=mix(vn(vec2(az*34.,po*5.))*.5+vn(vec2(az*78.+3.,po*9.))*.5, vn(p.xy*260.+p.z*190.)*.5+vn(p.zy*420.)*.5, curl); st=mix(.5,st,sst(.006,.0015,fw)); c=cHair*(.50+1.0*st); gRough=.50+.22*st; c+=(cHair*.9+.035)*(.3+1.2*st)*sst(.80,1.,1.-abs(p.y-1.572-.006*st)*16.)*.5; c*=mix(.58,1.10,sst(1.38,1.58,p.y)); }
 else { gRough=.7; c=cBand; }
 return c; }`;
let program=0;
export function playerMaterial(look){
 const u={cSkin:{value:new T.Color(look.skin)},cA:{value:new T.Color(look.a)},cB:{value:new T.Color(look.b)},cShorts:{value:new T.Color(look.shorts)},cSock:{value:new T.Color(look.socks)},cBoot:{value:new T.Color(look.boots)},cSole:{value:new T.Color(look.sole||'#f4f7fb')},cHair:{value:new T.Color(look.hairColor)},cIris:{value:new T.Color(look.iris||'#5b3a1e')},mask:{value:mask},freck:{value:look.freckles?1:0},curl:{value:/curly|flat|puffs/.test(look.hair)?1:0},hairS:{value:new T.Vector3(...H.fit[headFor(look)].s)},hairO:{value:new T.Vector3(...H.fit[headFor(look)].o)},cBand:{value:new T.Color(look.band||'#ffffff')},
  kit:{value:look.kit},blink:{value:0},smile:{value:.15},brow:{value:0},look:{value:new T.Vector2},girl:{value:look.girl?1:0},cGlove:{value:new T.Color(look.gloves||'#ffffff')},gloved:{value:look.gloves?1:0},sleeves:{value:look.sleeves?1:0},rimC:{value:new T.Color('#9cc8ff')},rimP:{value:.55},glow:{value:0}};
 const m=new T.MeshStandardMaterial({roughness:.6,metalness:0,envMapIntensity:.9}); m.userData.u=u;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VS).replace('#include <begin_vertex>','#include <begin_vertex>\n vRest=position; vRestN=normal; vZA=vec2(za.x,za.y/255.); vCan=can/8000.; if(za.x>9.5&&za.x<12.5||abs(za.x-7.)<.5)transformed+=(smile*dS+blink*dB)/400000.; if(abs(za.x-8.5)<.75&&za.x<9.5||za.x>12.5)transformed=transformed*hairS+hairO;').replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n if(za.x>9.5&&za.x<12.5)objectNormal=normalize(objectNormal+smile*.55*nS.xyz);');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+FS).replace('#include <color_fragment>','if(vZA.x>10.5&&vZA.x<11.5){ float u=vCan.x*mix(17.,24.,girl)+.35*vCan.y*(vCan.x-.35)*8.; if(abs(fract(u)-.5)*2.>1.-clamp(vCan.y,0.,1.)*.98||vCan.y>mix(.34,1.05,girl))discard; } if(vZA.x>12.5){ float kd=floor(vCan.z*.5+.001), q=vCan.z-2.*kd, u=vCan.x*mix(9.,6.,kd)+q*23.; float s=vn(vec2(u,q*7.+vCan.y*.8))*.65+vn(vec2(u*2.7,q*5.))*.35; float e=abs(vCan.x-.5)*2.; if(s<smoothstep(.35,1.02,vCan.y)*.92+smoothstep(.55,1.,e)*.45*vCan.y-.02||vCan.y<.24*(1.-kd)*vn(vec2(u*1.9,q*13.))*(.4+e))discard; } diffuseColor.rgb=paint();').replace('#include <roughnessmap_fragment>','float roughnessFactor=gRough;')
   .replace('#include <opaque_fragment>','#include <opaque_fragment>\n gl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(2.5));').replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n float aoV=vZA.y; reflectedLight.indirectDiffuse*=aoV; reflectedLight.indirectSpecular*=aoV*aoV; reflectedLight.directDiffuse*=mix(1.,aoV,.45); float isSkin=step(vZA.x,.5)+step(9.5,vZA.x)*step(vZA.x,10.5); reflectedLight.directDiffuse+=isSkin*diffuseColor.rgb*vec3(.12,.03,.015)*aoV; float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.2)*saturate(normal.y*.6+.5); reflectedLight.indirectSpecular+=rimC*rim*rimP*aoV*(.35+.65*diffuseColor.rgb+.12);')
   .replace('#include <opaque_fragment>','outgoingLight+=glow*diffuseColor.rgb;\n#include <opaque_fragment>');
 }; m.customProgramCacheKey=()=>'hoop1'; return m}
// front (left half) and back (right half) of the shirt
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
  if(k){g.font='400 232px Lilita One, Arial Black, sans-serif';g.lineWidth=20;g.strokeStyle=out;g.strokeText(num,S/2,250);g.fillStyle=ink;g.fillText(num,S/2,250); if(o.name){g.font='400 48px Lilita One, Arial Black, sans-serif';g.lineWidth=9;g.strokeText(o.name.toUpperCase().slice(0,9),S/2,112);g.fillText(o.name.toUpperCase().slice(0,9),S/2,112)}}
  else {g.font='400 128px Lilita One, Arial Black, sans-serif';g.lineWidth=12;g.strokeStyle=out;g.strokeText(num,S/2,255);g.fillStyle=ink;g.fillText(num,S/2,255);g.save();g.translate(S/2,-999);g.fillStyle=ink;g.beginPath();g.moveTo(-24,-26);g.lineTo(24,-26);g.lineTo(24,6);g.quadraticCurveTo(20,26,0,34);g.quadraticCurveTo(-20,26,-24,6);g.fill();g.fillStyle=o.a;g.font='400 38px Lilita One, Arial Black';g.fillText('K',0,2);g.restore()}
  g.restore()}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.addEventListener('dispose',()=>{c.width=c.height=1});return t}
export class Player{
 constructor(look){ this.look=look; const mat=this.mat=playerMaterial({...look,kit:kitTexture(look)}); this.bones=makeBones(); this.group=new T.Group; this.tilt=new T.Group; this.group.add(this.tilt);
  this.skel=new T.Skeleton(this.bones,boneInverses()); for(const b of this.bones)this.tilt.add(b);
  const add=(g,m,cast)=>{const k=new T.SkinnedMesh(geo[g],m);k.bind(this.skel,new T.Matrix4);k.frustumCulled=false;k.castShadow=cast;k.receiveShadow=!cast;this.tilt.add(k);return k};
  this.body=add('body',mat,false); this.hn='head_'+headFor(look); this.head=add(this.hn,mat,false); if(look.hair&&look.hair!=='none')this.hair=add('hair_'+look.hair,mat,false); if(look.band)add('band',mat,false);
  const sm=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}); this.shadow=add('low',sm,true); this.headS=add(this.hn+'_lo',sm,true);this.headS.receiveShadow=false; this.shadow.receiveShadow=false; if(look.hair&&look.hair!=='none'){const s=this.hairS=add('hair_'+look.hair,sm,true);s.receiveShadow=false}
  this.pose=defaultPose(); this.group.scale.setScalar(look.scale||1); this.nextBlink=1+Math.random()*3 }
 detail(hi){ if(far&&hi===0){this.body.geometry=far.body;this.head.geometry=far[this.hn];this.shadow.geometry=far.low;this.headS.geometry=far[this.hn+'_lo'];if(this.hair){this.hair.geometry=far['hair_'+this.look.hair];this.hairS.visible=false}return} if(far){this.shadow.geometry=geo.low;this.headS.geometry=geo[this.hn+'_lo'];if(this.hair){this.hair.geometry=geo['hair_'+this.look.hair];this.hairS.visible=true}} this.body.geometry=geo[hi?'body':'mid'];this.head.geometry=geo[this.hn+(hi?'':'_lo')]}
 set(pose,x,z,yaw){ this.pose=pose; this.group.position.set(x,0,z); this.group.rotation.y=yaw; this.tilt.position.y=pose[F.ry]; this.tilt.rotation.set(pose[F.rpitch],0,pose[F.rroll]); applyPose(this.bones,pose) }
 face(t,dt){ this.nextBlink-=dt; const u=this.mat.userData.u; if(this.nextBlink<0){u.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI);if(this.nextBlink<-.16){this.nextBlink=1.5+Math.random()*4;u.blink.value=0}} }
}
