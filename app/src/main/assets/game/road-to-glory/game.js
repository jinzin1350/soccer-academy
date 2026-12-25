(()=>{var ox=Object.defineProperty;var ct=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Qp=(n,e)=>{for(var t in e)ox(n,t,{get:e[t],enumerable:!0})};function ax(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function lx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function o0(){let n=Qa("canvas");return n.style.display="block",n}function Wa(...n){let e="THREE."+n.shift();To?To("log",e,...n):console.log(e,...n)}function a0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Fe(...n){n=a0(n);let e="THREE."+n.shift();if(To)To("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Oe(...n){n=a0(n);let e="THREE."+n.shift();if(To)To("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Oa(...n){let e=n.join(" ");e in Wp||(Wp[e]=!0,Fe(...n))}function l0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Ts(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function Lf(n,e){return(n%e+e)%e}function cx(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Ax(n,e,t){return n!==e?(t-n)/(e-n):0}function za(n,e,t){return(1-t)*n+t*e}function hx(n,e,t,i){return za(n,e,1-Math.exp(-t*i))}function ux(n,e=1){return e-Math.abs(Lf(n,e*2)-e)}function fx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function dx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function px(n,e){return n+Math.floor(Math.random()*(e-n+1))}function mx(n,e){return n+Math.random()*(e-n)}function gx(n){return n*(.5-Math.random())}function vx(n){n!==void 0&&(Xp=n);let e=Xp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xx(n){return n*ka}function yx(n){return n*Co}function wx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function _x(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ff(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Mx(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),A=r((e-i)/2),u=o((e-i)/2),f=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*A,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*A,a*c);break;case"ZXZ":n.set(l*A,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*f,a*h,a*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uf(n,e){if(e.constructor===Float32Array)return n;let t=sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Nf(n,e){if(e.constructor===Float32Array)return n;let t=sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function bx(){let n={enabled:!0,workingColorSpace:Ga,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===At&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(s.r=bo(s.r),s.g=bo(s.g),s.b=bo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Es?Va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ga]:{primaries:e,whitePoint:i,transfer:Va,toXYZ:qp,fromXYZ:Jp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:i,transfer:At,toXYZ:qp,fromXYZ:Jp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),n}function vs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function bo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function zu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}function Vu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Zu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Cr.fromArray(n,r);let a=s.x*Math.abs(Cr.x)+s.y*Math.abs(Cr.y)+s.z*Math.abs(Cr.z),l=e.dot(Cr),c=t.dot(Cr),h=i.dot(Cr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function sm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ts()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function Mc(n,e,t,i,s,r){xo.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Da.x=r*xo.x-s*xo.y,Da.y=s*xo.x+r*xo.y):Da.copy(xo),n.copy(e),n.x+=Da.x,n.y+=Da.y,n.applyMatrix4(h0)}function zx(n,e,t,i,s,r,o,a){let l;if(e.side===xn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===sr,a),l===null)return null;Rc.copy(a),Rc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Rc);return c<t.near||c>t.far?null:{distance:c,point:Rc.clone(),object:n}}function Ic(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Tc),n.getVertexPosition(l,Cc),n.getVertexPosition(c,Pc);let h=zx(n,e,t,i,Tc,Cc,Pc,cm);if(h){let A=new F;gs.getBarycoord(cm,Tc,Cc,Pc,A),s&&(h.uv=gs.getInterpolatedAttribute(s,a,l,c,A,new Ee)),r&&(h.uv1=gs.getInterpolatedAttribute(r,a,l,c,A,new Ee)),o&&(h.normal=gs.getInterpolatedAttribute(o,a,l,c,A,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new F,materialIndex:0};gs.getNormal(Tc,Cc,Pc,u.normal),h.face=u,h.barycoord=A}return h}function xm(n,e,t,i,s,r,o){let a=ff.distanceSqToPoint(n);if(a<t){let l=new F;ff.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function kr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(ym(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(ym(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Ln(n){let e={};for(let t=0;t<n.length;t++){let i=kr(n[t]);for(let s in i)e[s]=i[s]}return e}function ym(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Wx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Of(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}function wo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Oc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function u0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function qx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Jx(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=u0(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=qx(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function wm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function _m(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function Kx(){this._document.hidden===!1&&this.reset()}function Hf(n,e,t,i){let s=r1(i);switch(t){case Tf:return n*e;case bA:return n*e/s.components*s.byteLength;case SA:return n*e/s.components*s.byteLength;case rr:return n*e*2/s.components*s.byteLength;case EA:return n*e*2/s.components*s.byteLength;case Cf:return n*e*3/s.components*s.byteLength;case Mi:return n*e*4/s.components*s.byteLength;case TA:return n*e*4/s.components*s.byteLength;case yl:case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _l:case Ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case PA:case RA:return Math.max(n,16)*Math.max(e,8)/4;case CA:case BA:return Math.max(n,8)*Math.max(e,8)/2;case IA:case DA:case FA:case UA:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case LA:case bl:case NA:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case OA:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kA:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case zA:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case HA:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case GA:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case VA:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case QA:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case WA:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case XA:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case YA:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case qA:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case JA:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case KA:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ZA:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case jA:case $A:case eh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case th:case nh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Sl:case ih:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function r1(n){switch(n){case Zn:case Mf:return{byteLength:1,components:1};case Ho:case bf:case cn:return{byteLength:2,components:1};case _A:case MA:return{byteLength:2,components:4};case zi:case wA:case fi:return{byteLength:4,components:1};case Sf:case Ef:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Tm,gf,Cm,Lr,Pm,Oo,sr,xn,en,Ms,ko,bs,vf,xf,Bm,Fr,Rm,Im,Dm,Lm,Fm,Um,Nm,Om,yf,wf,km,zm,Hm,Gm,Vm,Qm,Wm,Xm,Ym,Vc,Qc,Wc,So,Xc,Yc,qc,Jc,ul,qm,Jm,ji,fl,dl,pl,ml,gl,vl,Ur,lf,Km,_f,Nr,zo,vA,xA,js,Ji,Kc,vn,Zm,xl,Vn,yA,ui,Zn,Mf,bf,Ho,wA,zi,fi,cn,_A,MA,Or,Sf,Ef,Tf,Cf,Mi,xs,Ss,bA,SA,rr,EA,TA,yl,wl,_l,Ml,CA,PA,BA,RA,IA,DA,LA,FA,UA,bl,NA,OA,kA,zA,HA,GA,VA,QA,WA,XA,YA,qA,JA,KA,ZA,jA,$A,eh,th,nh,Sl,ih,Ha,Zc,Hc,cf,Af,hf,uf,jm,Go,$m,Es,zt,Ga,Va,At,Gc,e0,t0,n0,i0,Pf,s0,r0,Bf,Rf,If,Df,xi,Eo,Wp,To,c0,Ki,Rn,Xp,ka,Co,rh,Gf,Ee,Dn,Vf,F,Ou,Yp,Qf,ze,ku,qp,Jp,Ze,ro,jc,Sx,Po,Ex,Hu,Mn,Wf,gt,$c,Ht,Xa,eA,gA,ke,oo,Di,Tx,Cx,Ys,dc,oi,Kp,Zp,li,Ya,Px,jp,ao,us,pc,Ca,Bx,Rx,$p,em,tm,nm,Ix,lo,Gu,Yt,Xt,Dx,Bo,A0,qs,mc,ce,In,qa,Ni,Li,fs,Qu,ds,co,Ao,im,Wu,Xu,Yu,qu,Ju,Ku,gs,Oi,ps,Fi,gc,ho,uo,fo,Js,Ks,Tr,Pa,vc,xc,Cr,$t,yc,Lx,je,Ja,Ka,rt,Fx,Ba,ju,qn,Ux,vi,$u,po,ai,Ra,mn,vt,Rr,Gn,$s,ef,Nx,Ox,Ui,kx,yi,Ir,mo,Ia,go,vo,xo,Da,h0,wc,La,_c,rm,tf,om,Ro,ms,nf,bc,Sc,Io,qt,am,Pr,Ec,lm,Tc,Cc,Pc,sf,Bc,cm,Rc,Re,Fa,Am,hm,Hx,um,Dc,rf,fm,of,Za,Do,Lo,dm,Gx,ja,ki,yo,pm,Lc,mm,Vx,Ua,Na,Fo,Br,Qx,Fc,er,gm,tA,nA,vm,ff,Uc,Nc,$a,el,ci,ys,tl,nl,bn,il,sl,Jn,Dr,Jt,rl,wi,Zi,Hi,Xx,Yx,yt,Uo,Ai,ol,Kn,iA,sA,tr,rA,oA,aA,lA,hi,nr,cA,AA,hA,al,ir,uA,fA,f0,dA,ll,ws,af,Mm,bm,pA,kc,zc,qi,cl,Zs,Sm,Em,gn,_s,df,_i,Al,_o,Mo,No,mA,hl,kf,Zx,zf,jx,$x,e1,t1,n1,i1,s1,pf,Pt,mE,Xf,mf,Yf=ct(()=>{Tm=0,gf=1,Cm=2,Lr=1,Pm=2,Oo=3,sr=0,xn=1,en=2,Ms=0,ko=1,bs=2,vf=3,xf=4,Bm=5,Fr=100,Rm=101,Im=102,Dm=103,Lm=104,Fm=200,Um=201,Nm=202,Om=203,yf=204,wf=205,km=206,zm=207,Hm=208,Gm=209,Vm=210,Qm=211,Wm=212,Xm=213,Ym=214,Vc=0,Qc=1,Wc=2,So=3,Xc=4,Yc=5,qc=6,Jc=7,ul=0,qm=1,Jm=2,ji=0,fl=1,dl=2,pl=3,ml=4,gl=5,vl=6,Ur=7,lf="attached",Km="detached",_f=300,Nr=301,zo=302,vA=303,xA=304,js=1e3,Ji=1001,Kc=1002,vn=1003,Zm=1004,xl=1005,Vn=1006,yA=1007,ui=1008,Zn=1009,Mf=1010,bf=1011,Ho=1012,wA=1013,zi=1014,fi=1015,cn=1016,_A=1017,MA=1018,Or=1020,Sf=35902,Ef=35899,Tf=1021,Cf=1022,Mi=1023,xs=1026,Ss=1027,bA=1028,SA=1029,rr=1030,EA=1031,TA=1033,yl=33776,wl=33777,_l=33778,Ml=33779,CA=35840,PA=35841,BA=35842,RA=35843,IA=36196,DA=37492,LA=37496,FA=37488,UA=37489,bl=37490,NA=37491,OA=37808,kA=37809,zA=37810,HA=37811,GA=37812,VA=37813,QA=37814,WA=37815,XA=37816,YA=37817,qA=37818,JA=37819,KA=37820,ZA=37821,jA=36492,$A=36494,eh=36495,th=36283,nh=36284,Sl=36285,ih=36286,Ha=2300,Zc=2301,Hc=2302,cf=2303,Af=2400,hf=2401,uf=2402,jm=3200,Go=0,$m=1,Es="",zt="srgb",Ga="srgb-linear",Va="linear",At="srgb",Gc=7680,e0=519,t0=512,n0=513,i0=514,Pf=515,s0=516,r0=517,Bf=518,Rf=519,If=35044,Df="300 es",xi=2e3,Eo=2001;Wp={},To=null;c0={[Vc]:Vc,[Wc]:qc,[Xc]:Xc,[So]:Yc,[Qc]:Qc,[qc]:Wc,[Jc]:Jc,[Yc]:So},Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xp=1234567,ka=Math.PI/180,Co=180/Math.PI;rh={DEG2RAD:ka,RAD2DEG:Co,generateUUID:Ts,clamp:tt,euclideanModulo:Lf,mapLinear:cx,inverseLerp:Ax,lerp:za,damp:hx,pingpong:ux,smoothstep:fx,smootherstep:dx,randInt:px,randFloat:mx,randFloatSpread:gx,seededRandom:vx,degToRad:xx,radToDeg:yx,isPowerOfTwo:wx,ceilPowerOfTwo:_x,floorPowerOfTwo:Ff,setQuaternionFromProperEuler:Mx,normalize:Nf,denormalize:Uf},Gf=class Gf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gf.prototype.isVector2=!0;Ee=Gf,Dn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],A=i[s+3],u=r[o+0],f=r[o+1],p=r[o+2],g=r[o+3];if(A!==g||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+A*g;m<0&&(u=-u,f=-f,p=-p,g=-g,m=-m);let d=1-a;if(m<.9995){let w=Math.acos(m),E=Math.sin(w);d=Math.sin(d*w)/E,a=Math.sin(a*w)/E,l=l*d+u*a,c=c*d+f*a,h=h*d+p*a,A=A*d+g*a}else{l=l*d+u*a,c=c*d+f*a,h=h*d+p*a,A=A*d+g*a;let w=1/Math.sqrt(l*l+c*c+h*h+A*A);l*=w,c*=w,h*=w,A*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=A}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],A=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*A+l*f-c*u,e[t+1]=l*p+h*u+c*A-a*f,e[t+2]=c*p+h*f+a*u-l*A,e[t+3]=h*p-a*A-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),A=a(r/2),u=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*A+c*f*p,this._y=c*f*A-u*h*p,this._z=c*h*p+u*f*A,this._w=c*h*A-u*f*p;break;case"YXZ":this._x=u*h*A+c*f*p,this._y=c*f*A-u*h*p,this._z=c*h*p-u*f*A,this._w=c*h*A+u*f*p;break;case"ZXY":this._x=u*h*A-c*f*p,this._y=c*f*A+u*h*p,this._z=c*h*p+u*f*A,this._w=c*h*A-u*f*p;break;case"ZYX":this._x=u*h*A-c*f*p,this._y=c*f*A+u*h*p,this._z=c*h*p-u*f*A,this._w=c*h*A+u*f*p;break;case"YZX":this._x=u*h*A+c*f*p,this._y=c*f*A+u*h*p,this._z=c*h*p-u*f*A,this._w=c*h*A-u*f*p;break;case"XZY":this._x=u*h*A-c*f*p,this._y=c*f*A-u*h*p,this._z=c*h*p+u*f*A,this._w=c*h*A+u*f*p;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],A=t[10],u=i+a+A;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>A){let f=2*Math.sqrt(1+i-a-A);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>A){let f=2*Math.sqrt(1+a-i-A);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+A-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vf=class Vf{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),A=2*(r*i-o*t);return this.x=t+l*c+o*A-a*h,this.y=i+l*h+a*c-r*A,this.z=s+l*A+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ou.copy(this).projectOnVector(e),this.sub(Ou)}reflect(e){return this.sub(Ou.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vf.prototype.isVector3=!0;F=Vf,Ou=new F,Yp=new Dn,Qf=class Qf{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],A=i[7],u=i[2],f=i[5],p=i[8],g=s[0],m=s[3],d=s[6],w=s[1],E=s[4],b=s[7],B=s[2],T=s[5],v=s[8];return r[0]=o*g+a*w+l*B,r[3]=o*m+a*E+l*T,r[6]=o*d+a*b+l*v,r[1]=c*g+h*w+A*B,r[4]=c*m+h*E+A*T,r[7]=c*d+h*b+A*v,r[2]=u*g+f*w+p*B,r[5]=u*m+f*E+p*T,r[8]=u*d+f*b+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],A=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=t*A+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=A*g,e[1]=(s*c-h*i)*g,e[2]=(a*i-s*o)*g,e[3]=u*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=f*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Oa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ku.makeScale(e,t)),this}rotate(e){return Oa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ku.makeRotation(-e)),this}translate(e,t){return Oa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ku.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Qf.prototype.isMatrix3=!0;ze=Qf,ku=new ze,qp=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jp=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ze=bx();jc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ro===void 0&&(ro=Qa("canvas")),ro.width=e.width,ro.height=e.height;let s=ro.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ro}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vs(t[i]/255)*255):t[i]=vs(t[i]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sx=0,Po=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zu(s[o].image)):r.push(zu(s[o]))}else r=zu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};Ex=0,Hu=new F,Mn=class n extends Ki{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ji,s=Ji,r=Vn,o=ui,a=Mi,l=Zn,c=n.DEFAULT_ANISOTROPY,h=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=Ts(),this.name="",this.source=new Po(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hu).x}get height(){return this.source.getSize(Hu).y}get depth(){return this.source.getSize(Hu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_f)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case js:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case Kc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case js:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case Kc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=_f;Mn.DEFAULT_ANISOTROPY=1;Wf=class Wf{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],A=l[8],u=l[1],f=l[5],p=l[9],g=l[2],m=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(A-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(A+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,b=(f+1)/2,B=(d+1)/2,T=(h+u)/4,v=(A+g)/4,_=(p+m)/4;return E>b&&E>B?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=T/i,r=v/i):b>B?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=T/s,r=_/s):B<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),i=v/r,s=_/r),this.set(i,s,r,t),this}let w=Math.sqrt((m-p)*(m-p)+(A-g)*(A-g)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-p)/w,this.y=(A-g)/w,this.z=(u-h)/w,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wf.prototype.isVector4=!0;gt=Wf,$c=class extends Ki{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Po(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ht=class extends $c{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xa=class extends Mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},eA=class extends Mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},gA=class gA{constructor(e,t,i,s,r,o,a,l,c,h,A,u,f,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,A,u,f,p,g,m)}set(e,t,i,s,r,o,a,l,c,h,A,u,f,p,g,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=A,d[14]=u,d[3]=f,d[7]=p,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gA().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/oo.setFromMatrixColumn(e,0).length(),r=1/oo.setFromMatrixColumn(e,1).length(),o=1/oo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),A=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*A,p=a*h,g=a*A;t[0]=l*h,t[4]=-l*A,t[8]=c,t[1]=f+p*c,t[5]=u-g*c,t[9]=-a*l,t[2]=g-u*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*A,p=c*h,g=c*A;t[0]=u+g*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*A,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=g+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*A,p=c*h,g=c*A;t[0]=u-g*a,t[4]=-o*A,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=g-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*A,p=a*h,g=a*A;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+g,t[1]=l*A,t[5]=g*c+u,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,p=a*l,g=a*c;t[0]=l*h,t[4]=g-u*A,t[8]=p*A+f,t[1]=A,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*A+p,t[10]=u-g*A}else if(e.order==="XZY"){let u=o*l,f=o*c,p=a*l,g=a*c;t[0]=l*h,t[4]=-A,t[8]=c*h,t[1]=u*A+g,t[5]=o*h,t[9]=f*A-p,t[2]=p*A-f,t[6]=a*h,t[10]=g*A+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tx,e,Cx)}lookAt(e,t,i){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Ys.crossVectors(i,oi),Ys.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Ys.crossVectors(i,oi)),Ys.normalize(),dc.crossVectors(oi,Ys),s[0]=Ys.x,s[4]=dc.x,s[8]=oi.x,s[1]=Ys.y,s[5]=dc.y,s[9]=oi.y,s[2]=Ys.z,s[6]=dc.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],A=i[5],u=i[9],f=i[13],p=i[2],g=i[6],m=i[10],d=i[14],w=i[3],E=i[7],b=i[11],B=i[15],T=s[0],v=s[4],_=s[8],L=s[12],y=s[1],P=s[5],R=s[9],U=s[13],I=s[2],H=s[6],Q=s[10],G=s[14],q=s[3],z=s[7],Y=s[11],K=s[15];return r[0]=o*T+a*y+l*I+c*q,r[4]=o*v+a*P+l*H+c*z,r[8]=o*_+a*R+l*Q+c*Y,r[12]=o*L+a*U+l*G+c*K,r[1]=h*T+A*y+u*I+f*q,r[5]=h*v+A*P+u*H+f*z,r[9]=h*_+A*R+u*Q+f*Y,r[13]=h*L+A*U+u*G+f*K,r[2]=p*T+g*y+m*I+d*q,r[6]=p*v+g*P+m*H+d*z,r[10]=p*_+g*R+m*Q+d*Y,r[14]=p*L+g*U+m*G+d*K,r[3]=w*T+E*y+b*I+B*q,r[7]=w*v+E*P+b*H+B*z,r[11]=w*_+E*R+b*Q+B*Y,r[15]=w*L+E*U+b*G+B*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],A=e[6],u=e[10],f=e[14],p=e[3],g=e[7],m=e[11],d=e[15],w=l*f-c*u,E=a*f-c*A,b=a*u-l*A,B=o*f-c*h,T=o*u-l*h,v=o*A-a*h;return t*(g*w-m*E+d*b)-i*(p*w-m*B+d*T)+s*(p*E-g*B+d*v)-r*(p*b-g*T+m*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],A=e[9],u=e[10],f=e[11],p=e[12],g=e[13],m=e[14],d=e[15],w=t*a-i*o,E=t*l-s*o,b=t*c-r*o,B=i*l-s*a,T=i*c-r*a,v=s*c-r*l,_=h*g-A*p,L=h*m-u*p,y=h*d-f*p,P=A*m-u*g,R=A*d-f*g,U=u*d-f*m,I=w*U-E*R+b*P+B*y-T*L+v*_;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/I;return e[0]=(a*U-l*R+c*P)*H,e[1]=(s*R-i*U-r*P)*H,e[2]=(g*v-m*T+d*B)*H,e[3]=(u*T-A*v-f*B)*H,e[4]=(l*y-o*U-c*L)*H,e[5]=(t*U-s*y+r*L)*H,e[6]=(m*b-p*v-d*E)*H,e[7]=(h*v-u*b+f*E)*H,e[8]=(o*R-a*y+c*_)*H,e[9]=(i*y-t*R-r*_)*H,e[10]=(p*T-g*b+d*w)*H,e[11]=(A*b-h*T-f*w)*H,e[12]=(a*L-o*P-l*_)*H,e[13]=(t*P-i*L+s*_)*H,e[14]=(g*E-p*B-m*w)*H,e[15]=(h*B-A*E+u*w)*H,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,A=a+a,u=r*c,f=r*h,p=r*A,g=o*h,m=o*A,d=a*A,w=l*c,E=l*h,b=l*A,B=i.x,T=i.y,v=i.z;return s[0]=(1-(g+d))*B,s[1]=(f+b)*B,s[2]=(p-E)*B,s[3]=0,s[4]=(f-b)*T,s[5]=(1-(u+d))*T,s[6]=(m+w)*T,s[7]=0,s[8]=(p+E)*v,s[9]=(m-w)*v,s[10]=(1-(u+g))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=oo.set(s[0],s[1],s[2]).length(),a=oo.set(s[4],s[5],s[6]).length(),l=oo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Di.copy(this);let c=1/o,h=1/a,A=1/l;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=A,Di.elements[9]*=A,Di.elements[10]*=A,t.setFromRotationMatrix(Di),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=xi,l=!1){let c=this.elements,h=2*r/(t-e),A=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),p,g;if(l)p=r/(o-r),g=o*r/(o-r);else if(a===xi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Eo)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=A,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=xi,l=!1){let c=this.elements,h=2/(t-e),A=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),p,g;if(l)p=1/(o-r),g=o/(o-r);else if(a===xi)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===Eo)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=A,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};gA.prototype.isMatrix4=!0;ke=gA,oo=new F,Di=new ke,Tx=new F(0,0,0),Cx=new F(1,1,1),Ys=new F,dc=new F,oi=new F,Kp=new ke,Zp=new Dn,li=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],A=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-A,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-A,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-A,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zp.setFromEuler(this),this.setFromQuaternion(Zp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";Ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Px=0,jp=new F,ao=new Dn,us=new ke,pc=new F,Ca=new F,Bx=new F,Rx=new Dn,$p=new F(1,0,0),em=new F(0,1,0),tm=new F(0,0,1),nm={type:"added"},Ix={type:"removed"},lo={type:"childadded",child:null},Gu={type:"childremoved",child:null},Yt=class n extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new li,i=new Dn,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new ze}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ao.setFromAxisAngle(e,t),this.quaternion.multiply(ao),this}rotateOnWorldAxis(e,t){return ao.setFromAxisAngle(e,t),this.quaternion.premultiply(ao),this}rotateX(e){return this.rotateOnAxis($p,e)}rotateY(e){return this.rotateOnAxis(em,e)}rotateZ(e){return this.rotateOnAxis(tm,e)}translateOnAxis(e,t){return jp.copy(e).applyQuaternion(this.quaternion),this.position.add(jp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($p,e)}translateY(e){return this.translateOnAxis(em,e)}translateZ(e){return this.translateOnAxis(tm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?pc.copy(e):pc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(Ca,pc,this.up):us.lookAt(pc,Ca,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),ao.setFromRotationMatrix(us),this.quaternion.premultiply(ao.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nm),lo.child=e,this.dispatchEvent(lo),lo.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ix),Gu.child=e,this.dispatchEvent(Gu),Gu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),us.multiply(e.parent.matrixWorld)),e.applyMatrix4(us),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nm),lo.child=e,this.dispatchEvent(lo),lo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,e,Bx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,Rx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let A=l[c];r(e.shapes,A)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),A=o(e.shapes),u=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),A.length>0&&(i.shapes=A),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yt.DEFAULT_UP=new F(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Xt=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dx={type:"move"},Bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),d=this._getHandJoint(c,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],A=c.joints["thumb-tip"],u=h.position.distanceTo(A.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Xt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},A0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qs={h:0,s:0,l:0},mc={h:0,s:0,l:0};ce=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ze.workingColorSpace){if(e=Lf(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Vu(o,r,e+1/3),this.g=Vu(o,r,e),this.b=Vu(o,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function i(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let i=A0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}copyLinearToSRGB(e){return this.r=bo(e.r),this.g=bo(e.g),this.b=bo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return Ze.workingToColorSpace(In.copy(this),e),Math.round(tt(In.r*255,0,255))*65536+Math.round(tt(In.g*255,0,255))*256+Math.round(tt(In.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(In.copy(this),t);let i=In.r,s=In.g,r=In.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let A=o-a;switch(c=h<=.5?A/(o+a):A/(2-o-a),o){case i:l=(s-r)/A+(s<r?6:0);break;case s:l=(r-i)/A+2;break;case r:l=(i-s)/A+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=zt){Ze.workingToColorSpace(In.copy(this),e);let t=In.r,i=In.g,s=In.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(qs),this.setHSL(qs.h+e,qs.s+t,qs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qs),e.getHSL(mc);let i=za(qs.h,mc.h,t),s=za(qs.s,mc.s,t),r=za(qs.l,mc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new ce;ce.NAMES=A0;qa=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ce(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ni=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Li=new F,fs=new F,Qu=new F,ds=new F,co=new F,Ao=new F,im=new F,Wu=new F,Xu=new F,Yu=new F,qu=new gt,Ju=new gt,Ku=new gt,gs=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Li.subVectors(e,t),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Li.subVectors(s,t),fs.subVectors(i,t),Qu.subVectors(e,t);let o=Li.dot(Li),a=Li.dot(fs),l=Li.dot(Qu),c=fs.dot(fs),h=fs.dot(Qu),A=o*c-a*a;if(A===0)return r.set(0,0,0),null;let u=1/A,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ds.x),l.addScaledVector(o,ds.y),l.addScaledVector(a,ds.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return qu.setScalar(0),Ju.setScalar(0),Ku.setScalar(0),qu.fromBufferAttribute(e,t),Ju.fromBufferAttribute(e,i),Ku.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(qu,r.x),o.addScaledVector(Ju,r.y),o.addScaledVector(Ku,r.z),o}static isFrontFacing(e,t,i,s){return Li.subVectors(i,t),fs.subVectors(e,t),Li.cross(fs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),Li.cross(fs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;co.subVectors(s,i),Ao.subVectors(r,i),Wu.subVectors(e,i);let l=co.dot(Wu),c=Ao.dot(Wu);if(l<=0&&c<=0)return t.copy(i);Xu.subVectors(e,s);let h=co.dot(Xu),A=Ao.dot(Xu);if(h>=0&&A<=h)return t.copy(s);let u=l*A-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(co,o);Yu.subVectors(e,r);let f=co.dot(Yu),p=Ao.dot(Yu);if(p>=0&&f<=p)return t.copy(r);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Ao,a);let m=h*p-f*A;if(m<=0&&A-h>=0&&f-p>=0)return im.subVectors(r,s),a=(A-h)/(A-h+(f-p)),t.copy(s).addScaledVector(im,a);let d=1/(m+g+u);return o=g*d,a=u*d,t.copy(i).addScaledVector(co,o).addScaledVector(Ao,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Oi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fi):Fi.fromBufferAttribute(r,o),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gc.copy(i.boundingBox)),gc.applyMatrix4(e.matrixWorld),this.union(gc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pa),vc.subVectors(this.max,Pa),ho.subVectors(e.a,Pa),uo.subVectors(e.b,Pa),fo.subVectors(e.c,Pa),Js.subVectors(uo,ho),Ks.subVectors(fo,uo),Tr.subVectors(ho,fo);let t=[0,-Js.z,Js.y,0,-Ks.z,Ks.y,0,-Tr.z,Tr.y,Js.z,0,-Js.x,Ks.z,0,-Ks.x,Tr.z,0,-Tr.x,-Js.y,Js.x,0,-Ks.y,Ks.x,0,-Tr.y,Tr.x,0];return!Zu(t,ho,uo,fo,vc)||(t=[1,0,0,0,1,0,0,0,1],!Zu(t,ho,uo,fo,vc))?!1:(xc.crossVectors(Js,Ks),t=[xc.x,xc.y,xc.z],Zu(t,ho,uo,fo,vc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ps),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ps=[new F,new F,new F,new F,new F,new F,new F,new F],Fi=new F,gc=new Oi,ho=new F,uo=new F,fo=new F,Js=new F,Ks=new F,Tr=new F,Pa=new F,vc=new F,xc=new F,Cr=new F;$t=new F,yc=new Ee,Lx=0,je=class extends Ki{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=If,this.updateRanges=[],this.gpuType=fi,this.version=0,this._normalizationScale=e!==void 0?sh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)yc.fromBufferAttribute(this,t),yc.applyMatrix3(e),this.setXY(t,yc.x,yc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nf(e,this.array)}},Ja=class extends je{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ka=class extends je{constructor(e,t,i){super(new Uint32Array(e),t,i)}},rt=class extends je{constructor(e,t,i){super(new Float32Array(e),t,i)}},Fx=new Oi,Ba=new F,ju=new F,qn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Fx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ba.subVectors(e,this.center);let t=Ba.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ba,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ju.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ba.copy(e.center).add(ju)),this.expandByPoint(Ba.copy(e.center).sub(ju))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ux=0,vi=new ke,$u=new Yt,po=new F,ai=new Oi,Ra=new Oi,mn=new F,vt=class n extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ax(e)?Ka:Ja)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,t,i){return vi.makeTranslation(e,t,i),this.applyMatrix4(vi),this}scale(e,t,i){return vi.makeScale(e,t,i),this.applyMatrix4(vi),this}lookAt(e){return $u.lookAt(e),$u.updateMatrix(),this.applyMatrix4($u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ra.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(ai.min,Ra.min),ai.expandByPoint(mn),mn.addVectors(ai.max,Ra.max),ai.expandByPoint(mn)):(ai.expandByPoint(Ra.min),ai.expandByPoint(Ra.max))}ai.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)mn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(mn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)mn.fromBufferAttribute(a,c),l&&(po.fromBufferAttribute(e,c),mn.add(po)),s=Math.max(s,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new je(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new F,l[L]=new F;let h=new F,A=new F,u=new F,f=new Ee,p=new Ee,g=new Ee,m=new F,d=new F;function w(L,y,P){c[L]=c[y]=c[P]=1,h.fromBufferAttribute(i,L),A.fromBufferAttribute(i,y),u.fromBufferAttribute(i,P),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,P),A.sub(h),u.sub(h),p.sub(f),g.sub(f);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(m.copy(A).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),d.copy(u).multiplyScalar(p.x).addScaledVector(A,-g.x).multiplyScalar(R),a[L].add(m),a[y].add(m),a[P].add(m),l[L].add(d),l[y].add(d),l[P].add(d))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,y=E.length;L<y;++L){let P=E[L],R=P.start,U=P.count;for(let I=R,H=R+U;I<H;I+=3)w(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let b=new F,B=new F,T=new F,v=new F;function _(L){T.fromBufferAttribute(s,L),v.copy(T);let y=a[L];b.copy(y),b.sub(T.multiplyScalar(T.dot(y))).normalize(),B.crossVectors(v,y);let R=B.dot(l[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,R)}for(let L=0,y=i.count;L<y;++L)c[L]&&_(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new je(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,A=new F;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),A.subVectors(s,r),h.cross(A),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),A.subVectors(s,r),h.cross(A),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,A=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let d=0;d<h;d++)u[p++]=c[f++]}return new je(u,h,A)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,A=c.length;h<A;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let A=0,u=c.length;A<u;A++){let f=c[A];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],A=r[c];for(let u=0,f=A.length;u<f;u++)h.push(A[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let A=o[c];this.addGroup(A.start,A.count,A.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=If,this.updateRanges=[],this.version=0,this.uuid=Ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};Gn=new F,$s=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?sh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new je(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nf(e,this.data.array)}},ef=new F,Nx=new F,Ox=new ze,Ui=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ef.subVectors(i,t).cross(Nx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(ef),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ox.getNormalMatrix(e),s=this.coplanarPoint(ef).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},kx=0,yi=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=ko,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yf,this.blendDst=wf,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=So,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=e0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gc,this.stencilZFail=Gc,this.stencilZPass=Gc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ui().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ee().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ir=class extends yi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ia=new F,go=new F,vo=new F,xo=new Ee,Da=new Ee,h0=new ke,wc=new F,La=new F,_c=new F,rm=new Ee,tf=new Ee,om=new Ee,Ro=class extends Yt{constructor(e=new Ir){if(super(),this.isSprite=!0,this.type="Sprite",mo===void 0){mo=new vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Rr(t,5);mo.setIndex([0,1,2,0,2,3]),mo.setAttribute("position",new $s(i,3,0,!1)),mo.setAttribute("uv",new $s(i,2,3,!1))}this.geometry=mo,this.material=e,this.center=new Ee(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),go.setFromMatrixScale(this.matrixWorld),h0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&go.multiplyScalar(-vo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Mc(wc.set(-.5,-.5,0),vo,o,go,s,r),Mc(La.set(.5,-.5,0),vo,o,go,s,r),Mc(_c.set(.5,.5,0),vo,o,go,s,r),rm.set(0,0),tf.set(1,0),om.set(1,1);let a=e.ray.intersectTriangle(wc,La,_c,!1,Ia);if(a===null&&(Mc(La.set(-.5,.5,0),vo,o,go,s,r),tf.set(0,1),a=e.ray.intersectTriangle(wc,_c,La,!1,Ia),a===null))return;let l=e.ray.origin.distanceTo(Ia);l<e.near||l>e.far||t.push({distance:l,point:Ia.clone(),uv:gs.getInterpolation(Ia,wc,La,_c,rm,tf,om,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};ms=new F,nf=new F,bc=new F,Sc=new F,Io=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ms.copy(this.origin).addScaledVector(this.direction,t),ms.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){nf.copy(e).add(t).multiplyScalar(.5),bc.copy(t).sub(e).normalize(),Sc.copy(this.origin).sub(nf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(bc),a=Sc.dot(this.direction),l=-Sc.dot(bc),c=Sc.lengthSq(),h=Math.abs(1-o*o),A,u,f,p;if(h>0)if(A=o*l-a,u=o*a-l,p=r*h,A>=0)if(u>=-p)if(u<=p){let g=1/h;A*=g,u*=g,f=A*(A+o*u+2*a)+u*(o*A+u+2*l)+c}else u=r,A=Math.max(0,-(o*u+a)),f=-A*A+u*(u+2*l)+c;else u=-r,A=Math.max(0,-(o*u+a)),f=-A*A+u*(u+2*l)+c;else u<=-p?(A=Math.max(0,-(-o*r+a)),u=A>0?-r:Math.min(Math.max(-r,-l),r),f=-A*A+u*(u+2*l)+c):u<=p?(A=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(A=Math.max(0,-(o*r+a)),u=A>0?r:Math.min(Math.max(-r,-l),r),f=-A*A+u*(u+2*l)+c);else u=o>0?-r:r,A=Math.max(0,-(o*u+a)),f=-A*A+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,A),s&&s.copy(nf).addScaledVector(bc,u),f}intersectSphere(e,t){if(e.radius<0)return null;ms.subVectors(e.center,this.origin);let i=ms.dot(this.direction),s=ms.dot(ms)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,A=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),A>=0?(a=(e.min.z-u.z)*A,l=(e.max.z-u.z)*A):(a=(e.max.z-u.z)*A,l=(e.min.z-u.z)*A),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ms)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,A=e.x-o.x,u=e.y-o.y,f=e.z-o.z,p=t.x-o.x,g=t.y-o.y,m=t.z-o.z,d=i.x-o.x,w=i.y-o.y,E=i.z-o.z,b=Math.abs(l),B=Math.abs(c),T=Math.abs(h),v,_,L,y,P,R,U,I,H,Q,G,q;if(b>=B&&b>=T?(L=l,R=A,H=p,q=d,l>=0?(v=c,_=h,y=u,P=f,U=g,I=m,Q=w,G=E):(v=h,_=c,y=f,P=u,U=m,I=g,Q=E,G=w)):B>=T?(L=c,R=u,H=g,q=w,c>=0?(v=h,_=l,y=f,P=A,U=m,I=p,Q=E,G=d):(v=l,_=h,y=A,P=f,U=p,I=m,Q=d,G=E)):(L=h,R=f,H=m,q=E,h>=0?(v=l,_=c,y=A,P=u,U=p,I=g,Q=d,G=w):(v=c,_=l,y=u,P=A,U=g,I=p,Q=w,G=d)),L===0)return null;let z=v/L,Y=_/L,K=1/L,se=y-z*R,Be=P-Y*R,j=U-z*H,ue=I-Y*H,be=Q-z*q,Le=G-Y*q,ye=be*ue-Le*j,He=se*Le-Be*be,Ot=j*Be-ue*se;if(s){if(ye<0||He<0||Ot<0)return null}else if((ye<0||He<0||Ot<0)&&(ye>0||He>0||Ot>0))return null;let Ue=ye+He+Ot;if(Ue===0)return null;let st=K*(ye*R+He*H+Ot*q);return(Ue>0?st<0:st>0)?null:this.at(st/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},am=new ke,Pr=new Io,Ec=new qn,lm=new F,Tc=new F,Cc=new F,Pc=new F,sf=new F,Bc=new F,cm=new F,Rc=new F,Re=class extends Yt{constructor(e=new vt,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Bc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],A=r[l];h!==0&&(sf.fromBufferAttribute(A,e),o?Bc.addScaledVector(sf,h):Bc.addScaledVector(sf.sub(t),h))}t.add(Bc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ec.copy(i.boundingSphere),Ec.applyMatrix4(r),Pr.copy(e.ray).recast(e.near),!(Ec.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(Ec,lm)===null||Pr.origin.distanceToSquared(lm)>(e.far-e.near)**2))&&(am.copy(r).invert(),Pr.copy(e.ray).applyMatrix4(am),!(i.boundingBox!==null&&Pr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Pr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,A=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){let m=u[p],d=o[m.materialIndex],w=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=w,B=E;b<B;b+=3){let T=a.getX(b),v=a.getX(b+1),_=a.getX(b+2);s=Ic(this,d,e,i,c,h,A,T,v,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=p,d=g;m<d;m+=3){let w=a.getX(m),E=a.getX(m+1),b=a.getX(m+2);s=Ic(this,o,e,i,c,h,A,w,E,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){let m=u[p],d=o[m.materialIndex],w=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=w,B=E;b<B;b+=3){let T=b,v=b+1,_=b+2;s=Ic(this,d,e,i,c,h,A,T,v,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=p,d=g;m<d;m+=3){let w=m,E=m+1,b=m+2;s=Ic(this,o,e,i,c,h,A,w,E,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};Fa=new gt,Am=new gt,hm=new gt,Hx=new gt,um=new ke,Dc=new F,rf=new qn,fm=new ke,of=new Io,Za=class extends Re{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=lf,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Oi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Dc),this.boundingBox.expandByPoint(Dc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Dc),this.boundingSphere.expandByPoint(Dc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rf.copy(this.boundingSphere),rf.applyMatrix4(s),e.ray.intersectsSphere(rf)!==!1&&(fm.copy(s).invert(),of.copy(e.ray).applyMatrix4(fm),!(this.boundingBox!==null&&of.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,of)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===lf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Km?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Am.fromBufferAttribute(s.attributes.skinIndex,e),hm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Fa.copy(t),t.set(0,0,0,0)):(Fa.set(t.x,t.y,t.z,1),t.set(0,0,0)),Fa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=hm.getComponent(r);if(o!==0){let a=Am.getComponent(r);um.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Hx.copy(Fa).applyMatrix4(um),o)}}return t.isVector4&&(t.w=Fa.w),t.applyMatrix4(this.bindMatrixInverse)}},Do=class extends Yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Lo=class extends Mn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=vn,h=vn,A,u){super(null,o,a,l,c,h,s,r,A,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dm=new ke,Gx=new ke,ja=class n{constructor(e=[],t=[]){this.uuid=Ts(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Gx;dm.multiplyMatrices(a,t[r]),dm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Lo(t,e,e,Mi,fi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(Fe("Skeleton: No bone found with UUID:",r),o=new Do),this.bones.push(o),this.boneInverses.push(new ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},ki=class extends je{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yo=new ke,pm=new ke,Lc=[],mm=new Oi,Vx=new ke,Ua=new Re,Na=new qn,Fo=class extends Re{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ki(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Vx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,yo),mm.copy(e.boundingBox).applyMatrix4(yo),this.boundingBox.union(mm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,yo),Na.copy(e.boundingSphere).applyMatrix4(yo),this.boundingSphere.union(Na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ua.geometry=this.geometry,Ua.material=this.material,Ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(i),e.ray.intersectsSphere(Na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yo),pm.multiplyMatrices(i,yo),Ua.matrixWorld=pm,Ua.raycast(e,Lc);for(let o=0,a=Lc.length;o<a;o++){let l=Lc[o];l.instanceId=r,l.object=this,t.push(l)}Lc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lo(new Float32Array(s*this.count),s,this.count,bA,fi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Br=new qn,Qx=new Ee(.5,.5),Fc=new F,er=class{constructor(e=new Ui,t=new Ui,i=new Ui,s=new Ui,r=new Ui,o=new Ui){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],A=r[5],u=r[6],f=r[7],p=r[8],g=r[9],m=r[10],d=r[11],w=r[12],E=r[13],b=r[14],B=r[15];if(s[0].setComponents(c-o,f-h,d-p,B-w).normalize(),s[1].setComponents(c+o,f+h,d+p,B+w).normalize(),s[2].setComponents(c+a,f+A,d+g,B+E).normalize(),s[3].setComponents(c-a,f-A,d-g,B-E).normalize(),i)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,f-u,d-m,B-b).normalize();else if(s[4].setComponents(c-l,f-u,d-m,B-b).normalize(),t===xi)s[5].setComponents(c+l,f+u,d+m,B+b).normalize();else if(t===Eo)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(e){Br.center.set(0,0,0);let t=Qx.distanceTo(e.center);return Br.radius=.7071067811865476+t,Br.applyMatrix4(e.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Fc.x=s.normal.x>0?e.max.x:e.min.x,Fc.y=s.normal.y>0?e.max.y:e.min.y,Fc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gm=new ke,tA=class n{constructor(){this.coordinateSystem=xi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];gm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new er),i[s].setFromProjectionMatrix(gm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new er),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},nA=class extends yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vm=new ke,ff=new Io,Uc=new qn,Nc=new F,$a=class extends Yt{constructor(e=new vt,t=new nA){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Uc.copy(i.boundingSphere),Uc.applyMatrix4(s),Uc.radius+=r,e.ray.intersectsSphere(Uc)===!1)return;vm.copy(s).invert(),ff.copy(e.ray).applyMatrix4(vm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,A=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,g=f;p<g;p++){let m=c.getX(p);Nc.fromBufferAttribute(A,m),xm(Nc,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(A.count,o.start+o.count);for(let p=u,g=f;p<g;p++)Nc.fromBufferAttribute(A,p),xm(Nc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};el=class extends Mn{constructor(e=[],t=Nr,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ci=class extends Mn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ys=class extends Mn{constructor(e,t,i=zi,s,r,o,a=vn,l=vn,c,h=xs,A=1){if(h!==xs&&h!==Ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:A};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Po(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tl=class extends ys{constructor(e,t=zi,i=Nr,s,r,o=vn,a=vn,l,c=xs){let h={width:e,height:e,depth:1},A=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=A,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nl=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bn=class n extends vt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],A=[],u=0,f=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(A,2));function p(g,m,d,w,E,b,B,T,v,_,L){let y=b/v,P=B/_,R=b/2,U=B/2,I=T/2,H=v+1,Q=_+1,G=0,q=0,z=new F;for(let Y=0;Y<Q;Y++){let K=Y*P-U;for(let se=0;se<H;se++){let Be=se*y-R;z[g]=Be*w,z[m]=K*E,z[d]=I,c.push(z.x,z.y,z.z),z[g]=0,z[m]=0,z[d]=T>0?1:-1,h.push(z.x,z.y,z.z),A.push(se/v),A.push(1-Y/_),G+=1}}for(let Y=0;Y<_;Y++)for(let K=0;K<v;K++){let se=u+K+H*Y,Be=u+K+H*(Y+1),j=u+(K+1)+H*(Y+1),ue=u+(K+1)+H*Y;l.push(se,Be,ue),l.push(Be,j,ue),q+=6}a.addGroup(f,q,L),f+=q,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},il=class n extends vt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,A=Math.PI/2*e,u=t,f=2*A+u,p=i*2+r,g=s+1,m=new F,d=new F;for(let w=0;w<=p;w++){let E=0,b=0,B=0,T=0;if(w<=i){let L=w/i,y=L*Math.PI/2;b=-h-e*Math.cos(y),B=e*Math.sin(y),T=-e*Math.cos(y),E=L*A}else if(w<=i+r){let L=(w-i)/r;b=-h+L*t,B=e,T=0,E=A+L*u}else{let L=(w-i-r)/i,y=L*Math.PI/2;b=h+e*Math.sin(y),B=e*Math.cos(y),T=e*Math.sin(y),E=A+u+L*A}let v=Math.max(0,Math.min(1,E/f)),_=0;w===0?_=.5/s:w===p&&(_=-.5/s);for(let L=0;L<=s;L++){let y=L/s,P=y*Math.PI*2,R=Math.sin(P),U=Math.cos(P);d.x=-B*U,d.y=b,d.z=B*R,a.push(d.x,d.y,d.z),m.set(-B*U,T,B*R),m.normalize(),l.push(m.x,m.y,m.z),c.push(y+_,v)}if(w>0){let L=(w-1)*g;for(let y=0;y<s;y++){let P=L+y,R=L+y+1,U=w*g+y,I=w*g+y+1;o.push(P,R,U),o.push(R,I,U)}}}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},sl=class n extends vt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new F,h=new Ee;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let A=0,u=3;A<=t;A++,u+=3){let f=i+A/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let A=1;A<=t;A++)r.push(A,A+1,0);this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jn=class n extends vt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],A=[],u=[],f=[],p=0,g=[],m=i/2,d=0;w(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new rt(A,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(f,2));function w(){let b=new F,B=new F,T=0,v=(t-e)/i;for(let _=0;_<=r;_++){let L=[],y=_/r,P=y*(t-e)+e;for(let R=0;R<=s;R++){let U=R/s,I=U*l+a,H=Math.sin(I),Q=Math.cos(I);B.x=P*H,B.y=-y*i+m,B.z=P*Q,A.push(B.x,B.y,B.z),b.set(H,v,Q).normalize(),u.push(b.x,b.y,b.z),f.push(U,1-y),L.push(p++)}g.push(L)}for(let _=0;_<s;_++)for(let L=0;L<r;L++){let y=g[L][_],P=g[L+1][_],R=g[L+1][_+1],U=g[L][_+1];(e>0||L!==0)&&(h.push(y,P,U),T+=3),(t>0||L!==r-1)&&(h.push(P,R,U),T+=3)}c.addGroup(d,T,0),d+=T}function E(b){let B=p,T=new Ee,v=new F,_=0,L=b===!0?e:t,y=b===!0?1:-1;for(let R=1;R<=s;R++)A.push(0,m*y,0),u.push(0,y,0),f.push(.5,.5),p++;let P=p;for(let R=0;R<=s;R++){let I=R/s*l+a,H=Math.cos(I),Q=Math.sin(I);v.x=L*Q,v.y=m*y,v.z=L*H,A.push(v.x,v.y,v.z),u.push(0,y,0),T.x=H*.5+.5,T.y=Q*.5*y+.5,f.push(T.x,T.y),p++}for(let R=0;R<s;R++){let U=B+R,I=P+R;b===!0?h.push(I,I+1,U):h.push(I+1,I,U),_+=3}c.addGroup(d,_,b===!0?1:2),d+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Dr=class n extends Jn{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jt=class n extends vt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,A=e/a,u=t/l,f=[],p=[],g=[],m=[];for(let d=0;d<h;d++){let w=d*u-o;for(let E=0;E<c;E++){let b=E*A-r;p.push(b,-w,0),g.push(0,0,1),m.push(E/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<a;w++){let E=w+c*d,b=w+c*(d+1),B=w+1+c*(d+1),T=w+1+c*d;f.push(E,b,T),f.push(b,B,T)}this.setIndex(f),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(g,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},rl=class n extends vt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],A=e,u=(t-e)/s,f=new F,p=new Ee;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){let d=r+m/i*o;f.x=A*Math.cos(d),f.y=A*Math.sin(d),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}A+=u}for(let g=0;g<s;g++){let m=g*(i+1);for(let d=0;d<i;d++){let w=d+m,E=w,b=w+i+1,B=w+i+2,T=w+1;a.push(E,b,T),a.push(b,B,T)}}this.setIndex(a),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},wi=class n extends vt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],A=new F,u=new F,f=[],p=[],g=[],m=[];for(let d=0;d<=i;d++){let w=[],E=d/i,b=o+E*a,B=e*Math.cos(b),T=Math.sqrt(e*e-B*B),v=0;d===0&&o===0?v=.5/t:d===i&&l===Math.PI&&(v=-.5/t);for(let _=0;_<=t;_++){let L=_/t,y=s+L*r;A.x=-T*Math.cos(y),A.y=B,A.z=T*Math.sin(y),p.push(A.x,A.y,A.z),u.copy(A).normalize(),g.push(u.x,u.y,u.z),m.push(L+v,1-E),w.push(c++)}h.push(w)}for(let d=0;d<i;d++)for(let w=0;w<t;w++){let E=h[d][w+1],b=h[d][w],B=h[d+1][w],T=h[d+1][w+1];(d!==0||o>0)&&f.push(E,b,T),(d!==i-1||l<Math.PI)&&f.push(b,B,T)}this.setIndex(f),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(g,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Zi=class n extends vt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],A=[],u=new F,f=new F,p=new F;for(let g=0;g<=i;g++){let m=o+g/i*a;for(let d=0;d<=s;d++){let w=d/s*r;f.x=(e+t*Math.cos(m))*Math.cos(w),f.y=(e+t*Math.cos(m))*Math.sin(w),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(w),u.y=e*Math.sin(w),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),A.push(d/s),A.push(g/i)}}for(let g=1;g<=i;g++)for(let m=1;m<=s;m++){let d=(s+1)*g+m-1,w=(s+1)*(g-1)+m-1,E=(s+1)*(g-1)+m,b=(s+1)*g+m;l.push(d,w,b),l.push(w,E,b)}this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};Hi={clone:kr,merge:Ln},Xx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xx,this.fragmentShader=Yx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=kr(e.uniforms),this.uniformsGroups=Wx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ce().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Uo=class extends yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ai=class extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ol=class extends yi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ce(16777215),this.specular=new ce(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Kn=class extends yi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},iA=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sA=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};tr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rA=class extends tr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Af,endingEnd:Af}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hf:r=e,a=2*t-i;break;case uf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hf:o=e,l=2*i-t;break;case uf:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,A=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),g=p*p,m=g*p,d=-u*m+2*u*g-u*p,w=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*p+1,E=(-1-f)*m+(1.5+f)*g+.5*p,b=f*m-f*g;for(let B=0;B!==a;++B)r[B]=d*o[h+B]+w*o[c+B]+E*o[l+B]+b*o[A+B];return r}},oA=class extends tr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),A=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*A+o[l+u]*h;return r}},aA=class extends tr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},lA=class extends tr{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,A=this.outTangents;if(!h||!A){let p=(i-t)/(s-t),g=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*g+o[l+m]*p;return r}let u=a*2,f=e-1;for(let p=0;p!==a;++p){let g=o[c+p],m=o[l+p],d=f*u+p*2,w=A[d],E=A[d+1],b=e*u+p*2,B=h[b],T=h[b+1],v=Jx(i,t,w,B,s);r[p]=u0(v,g,E,T,m)}return r}};hi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wo(t,this.TimeBufferType),this.values=wo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:wo(e.times,Array),values:wo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Oc(e.settings)&&(i.settings={inTangents:wo(e.settings.inTangents,Array),outTangents:wo(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new aA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lA(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ha:t=this.InterpolantFactoryMethodDiscrete;break;case Zc:t=this.InterpolantFactoryMethodLinear;break;case Hc:t=this.InterpolantFactoryMethodSmooth;break;case cf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Fe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ha;case this.InterpolantFactoryMethodLinear:return Zc;case this.InterpolantFactoryMethodSmooth:return Hc;case this.InterpolantFactoryMethodBezier:return cf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Oc(this.settings)&&(wm(this.settings.inTangents,e),wm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Oc(this.settings)&&(_m(this.settings.inTangents,e),_m(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Oe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Oe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&lx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Hc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let A=a*i,u=A-i,f=A+i;for(let p=0;p!==i;++p){let g=t[A+p];if(g!==t[u+p]||g!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let A=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[A+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Oc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Zc;nr=class extends hi{constructor(e,t,i){super(e,t,i)}};nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Ha;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;cA=class extends hi{constructor(e,t,i,s){super(e,t,i,s)}};cA.prototype.ValueTypeName="color";AA=class extends hi{constructor(e,t,i,s){super(e,t,i,s)}};AA.prototype.ValueTypeName="number";hA=class extends tr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Dn.slerpFlat(r,0,o,c-a,o,c,l);return r}},al=class extends hi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new hA(this.times,this.values,this.getValueSize(),e)}};al.prototype.ValueTypeName="quaternion";al.prototype.InterpolantFactoryMethodSmooth=void 0;ir=class extends hi{constructor(e,t,i){super(e,t,i)}};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Ha;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;uA=class extends hi{constructor(e,t,i,s){super(e,t,i,s)}};uA.prototype.ValueTypeName="vector";fA=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,A){return c.push(h,A),this},this.removeHandler=function(h){let A=c.indexOf(h);return A!==-1&&c.splice(A,2),this},this.getHandler=function(h){for(let A=0,u=c.length;A<u;A+=2){let f=c[A],p=c[A+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},f0=new fA,dA=class{constructor(e){this.manager=e!==void 0?e:f0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};dA.DEFAULT_MATERIAL_NAME="__DEFAULT";ll=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ws=class extends ll{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},af=new ke,Mm=new F,bm=new F,pA=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Mm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mm),bm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){af.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(af,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Eo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(af)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},kc=new F,zc=new Dn,qi=new F,cl=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kc,zc,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kc,zc,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(kc,zc,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kc,zc,qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zs=new F,Sm=new Ee,Em=new Ee,gn=class extends cl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Co*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ka*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Co*2*Math.atan(Math.tan(ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z),Zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z)}getViewSize(e,t){return this.getViewBounds(e,Sm,Em),t.subVectors(Em,Sm)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ka*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_s=class extends cl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},df=class extends pA{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_i=class extends ll{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new df}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Al=class extends vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},_o=-90,Mo=1,No=class extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(_o,Mo,e,t);s.layers=this.layers,this.add(s);let r=new gn(_o,Mo,e,t);r.layers=this.layers,this.add(r);let o=new gn(_o,Mo,e,t);o.layers=this.layers,this.add(o);let a=new gn(_o,Mo,e,t);a.layers=this.layers,this.add(a);let l=new gn(_o,Mo,e,t);l.layers=this.layers,this.add(l);let c=new gn(_o,Mo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,A=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(A,u,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},mA=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},hl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Kx.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};kf="\\[\\]\\.:\\/",Zx=new RegExp("["+kf+"]","g"),zf="[^"+kf+"]",jx="[^"+kf.replace("\\.","")+"]",$x=/((?:WC+[\/:])*)/.source.replace("WC",zf),e1=/(WCOD+)?/.source.replace("WCOD",jx),t1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zf),n1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zf),i1=new RegExp("^"+$x+e1+t1+n1+"$"),s1=["material","materials","bones","map"],pf=class{constructor(e,t,i){let s=i||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zx,"")}static parseTrackName(e){let t=i1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);s1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=pf;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];mE=new Float32Array(1),Xf=class Xf{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Xf.prototype.isMatrix2=!0;mf=Xf;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function F0(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function A1(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,A=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:A}}function i(a,l,c){let h=l.array,A=l.updateRanges;if(n.bindBuffer(c,a),A.length===0)n.bufferSubData(c,0,h);else{A.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<A.length;f++){let p=A[u],g=A[f];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++u,A[u]=g)}A.length=u+1;for(let f=0,p=A.length;f<p;f++){let g=A[f];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function Ww(n,e,t,i,s,r){let o=new ce(0),a=s===!0?0:1,l,c,h=null,A=0,u=null;function f(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){let b=w.backgroundBlurriness>0;E=e.get(E,b)}return E}function p(w){let E=!1,b=f(w);b===null?m(o,a):b&&b.isColor&&(m(b,1),E=!0);let B=n.xr.getEnvironmentBlendMode();B==="additive"?t.buffers.color.setClear(0,0,0,1,r):B==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(w,E){let b=f(E);b&&b.isCubeTexture?(c===void 0&&(c=new Re(new bn(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:kr(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(B,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qw.makeRotationFromEuler(E.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(U0),c.material.toneMapped=Ze.getTransfer(b.colorSpace)!==At,(h!==b||A!==b.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,A=b.version,u=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Re(new Jt(2,2),new yt({name:"BackgroundMaterial",uniforms:kr(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(b.colorSpace)!==At,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||A!==b.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,A=b.version,u=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,E){w.getRGB(oh,Of(n)),t.buffers.color.setClear(oh.r,oh.g,oh.b,E,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,E=1){o.set(w),a=E,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,m(o,a)},render:p,addToRenderList:g,dispose:d}}function Xw(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(P,R,U,I,H){let Q=!1,G=A(P,I,U,R);r!==G&&(r=G,c(r.object)),Q=f(P,I,U,H),Q&&p(P,I,U,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,b(P,R,U,I),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function A(P,R,U,I){let H=I.wireframe===!0,Q=i[R.id];Q===void 0&&(Q={},i[R.id]=Q);let G=P.isInstancedMesh===!0?P.id:0,q=Q[G];q===void 0&&(q={},Q[G]=q);let z=q[U.id];z===void 0&&(z={},q[U.id]=z);let Y=z[H];return Y===void 0&&(Y=u(l()),z[H]=Y),Y}function u(P){let R=[],U=[],I=[];for(let H=0;H<t;H++)R[H]=0,U[H]=0,I[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:I,object:P,attributes:{},index:null}}function f(P,R,U,I){let H=r.attributes,Q=R.attributes,G=0,q=U.getAttributes();for(let z in q)if(q[z].location>=0){let K=H[z],se=Q[z];if(se===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(se=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(se=P.instanceColor)),K===void 0||K.attribute!==se||se&&K.data!==se.data)return!0;G++}return r.attributesNum!==G||r.index!==I}function p(P,R,U,I){let H={},Q=R.attributes,G=0,q=U.getAttributes();for(let z in q)if(q[z].location>=0){let K=Q[z];K===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(K=P.instanceColor));let se={};se.attribute=K,K&&K.data&&(se.data=K.data),H[z]=se,G++}r.attributes=H,r.attributesNum=G,r.index=I}function g(){let P=r.newAttributes;for(let R=0,U=P.length;R<U;R++)P[R]=0}function m(P){d(P,0)}function d(P,R){let U=r.newAttributes,I=r.enabledAttributes,H=r.attributeDivisors;U[P]=1,I[P]===0&&(n.enableVertexAttribArray(P),I[P]=1),H[P]!==R&&(n.vertexAttribDivisor(P,R),H[P]=R)}function w(){let P=r.newAttributes,R=r.enabledAttributes;for(let U=0,I=R.length;U<I;U++)R[U]!==P[U]&&(n.disableVertexAttribArray(U),R[U]=0)}function E(P,R,U,I,H,Q,G){G===!0?n.vertexAttribIPointer(P,R,U,H,Q):n.vertexAttribPointer(P,R,U,I,H,Q)}function b(P,R,U,I){g();let H=I.attributes,Q=U.getAttributes(),G=R.defaultAttributeValues;for(let q in Q){let z=Q[q];if(z.location>=0){let Y=H[q];if(Y===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),Y!==void 0){let K=Y.normalized,se=Y.itemSize,Be=e.get(Y);if(Be===void 0)continue;let j=Be.buffer,ue=Be.type,be=Be.bytesPerElement,Le=ue===n.INT||ue===n.UNSIGNED_INT||Y.gpuType===wA;if(Y.isInterleavedBufferAttribute){let ye=Y.data,He=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,Ot=Y.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Ue=0;Ue<z.locationSize;Ue++)d(z.location+Ue,ye.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ue=0;Ue<z.locationSize;Ue++)m(z.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Ue=0;Ue<z.locationSize;Ue++)E(z.location+Ue,se/z.locationSize,ue,K,He*be,(Ot+se/z.locationSize*Ue)*be,Le)}else{if(Y.isInstancedBufferAttribute){for(let ye=0;ye<z.locationSize;ye++)d(z.location+ye,Y.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ye=0;ye<z.locationSize;ye++)m(z.location+ye);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ye=0;ye<z.locationSize;ye++)E(z.location+ye,se/z.locationSize,ue,K,se*be,se/z.locationSize*ye*be,Le)}}else if(G!==void 0){let K=G[q];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(z.location,K);break;case 3:n.vertexAttrib3fv(z.location,K);break;case 4:n.vertexAttrib4fv(z.location,K);break;default:n.vertexAttrib1fv(z.location,K)}}}}w()}function B(){L();for(let P in i){let R=i[P];for(let U in R){let I=R[U];for(let H in I){let Q=I[H];for(let G in Q)h(Q[G].object),delete Q[G];delete I[H]}}delete i[P]}}function T(P){if(i[P.id]===void 0)return;let R=i[P.id];for(let U in R){let I=R[U];for(let H in I){let Q=I[H];for(let G in Q)h(Q[G].object),delete Q[G];delete I[H]}}delete i[P.id]}function v(P){for(let R in i){let U=i[R];for(let I in U){let H=U[I];if(H[P.id]===void 0)continue;let Q=H[P.id];for(let G in Q)h(Q[G].object),delete Q[G];delete H[P.id]}}}function _(P){for(let R in i){let U=i[R],I=P.isInstancedMesh===!0?P.id:0,H=U[I];if(H!==void 0){for(let Q in H){let G=H[Q];for(let q in G)h(G[q].object),delete G[q];delete H[Q]}delete U[I],Object.keys(U).length===0&&delete i[R]}}}function L(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:y,dispose:B,releaseStatesOfGeometry:T,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:m,disableUnusedAttributes:w}}function Yw(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function qw(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Mi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let _=v===cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Zn&&v!==fi&&!_&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Fe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let A=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&A===!1;t.reversedDepthBuffer===!0&&A===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&A===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),B=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:A,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:b,maxSamples:B,samples:T}}function Jw(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ui,a=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(A,u){let f=A.length!==0||u||i!==0||s;return s=u,i=A.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(A,u){t=h(A,u,0)},this.setState=function(A,u,f){let p=A.clippingPlanes,g=A.clipIntersection,m=A.clipShadows,d=n.get(A);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let w=r?0:i,E=w*4,b=d.clippingState||null;l.value=b,b=h(p,u,E,f);for(let B=0;B!==E;++B)b[B]=t[B];d.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(A,u,f,p){let g=A!==null?A.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let d=f+g*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let E=0,b=f;E!==g;++E,b+=4)o.copy(A[E]).applyMatrix4(w,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function p0(n,e,t){return new Cl(n,{minFilter:ui,generateMipmaps:e,type:cn,colorSpace:Ga,depthBuffer:t})}function Pl(n,e,t){return new yt({name:n,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:xn,blending:Ms,depthTest:!1,depthWrite:!1})}function t_(){return Pl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${N0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function n_(){return Pl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:O0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function i_(){return Pl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zw}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function m0(){return Pl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function g0(){return Pl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function s_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===vA||f===xA)if(e.has(u)){let p=e.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let g=new Cl(p.height);return g.fromEquirectangularTexture(n,u),e.set(u,g),u.addEventListener("dispose",c),a(g.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===vA||f===xA,g=f===Nr||f===zo;if(p||g){let m=t.get(u),d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return i===null&&(i=new Qo(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let w=u.image;return p&&w&&w.height>0||g&&w&&l(w)?(i===null&&(i=new Qo(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===vA?u.mapping=Nr:f===xA&&(u.mapping=zo),u}function l(u){let f=0,p=6;for(let g=0;g<p;g++)u[g]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function A(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:A}}function r_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Oa("WebGLRenderer: "+i+" extension not supported."),s}}}function o_(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let g=r.get(p);g&&(e.remove(g),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function h(p){let g=p.attributes;for(let m in g)e.update(g[m],n.ARRAY_BUFFER)}function A(p){let g=p.index,m=p.attributes.position,d=0;if(m===void 0)return;let w=g!==null?g.array.length:m.array.length/3-1,E=m.count>=65535?Ka:Ja,b=new E(Math.ceil(w/3)*6,1),B=b.array;if(g!==null){let v=g.array;d=g.version;for(let _=0,L=0;_<w;_+=3){let y=v[_+0],P=v[_+1],R=v[_+2];B[L++]=y,B[L++]=P,B[L++]=P,B[L++]=R,B[L++]=R,B[L++]=y}}else{d=m.version;for(let v=0,_=0;v<w;v+=3){let L=v+0,y=v+1,P=v+2;B[_++]=L,B[_++]=y,B[_++]=y,B[_++]=P,B[_++]=P,B[_++]=L}}b.version=d;let T=r.get(p);T&&e.remove(T),r.set(p,b)}function u(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&A(p)}else A(p);return r.get(p)}function f(){for(let p in s){let g=s[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function a_(n,e,t){let i;function s(A){i=A}let r,o;function a(A){r=A.type,o=A.bytesPerElement}function l(A,u){n.drawElements(i,u,r,A*o),t.update(u,i,1)}function c(A,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,A*o,f),t.update(u,i,f))}function h(A,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,A,0,f);let g=0;for(let m=0;m<f;m++)g+=u[m];t.update(g,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function l_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Oe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function c_(n,e,t){let i=new WeakMap,s=new gt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,A=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==A){let L=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),g===!0&&(E=3);let b=a.attributes.position.count*E,B=1;b>e.maxTextureSize&&(B=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let T=new Float32Array(b*B*4*A),v=new Xa(T,b,B,A);v.type=fi,v.needsUpdate=!0;let _=E*4;for(let y=0;y<A;y++){let P=m[y],R=d[y],U=w[y],I=b*B*4*y;for(let H=0;H<P.count;H++){let Q=H*_;f===!0&&(s.fromBufferAttribute(P,H),T[I+Q+0]=s.x,T[I+Q+1]=s.y,T[I+Q+2]=s.z,T[I+Q+3]=0),p===!0&&(s.fromBufferAttribute(R,H),T[I+Q+4]=s.x,T[I+Q+5]=s.y,T[I+Q+6]=s.z,T[I+Q+7]=0),g===!0&&(s.fromBufferAttribute(U,H),T[I+Q+8]=s.x,T[I+Q+9]=s.y,T[I+Q+10]=s.z,T[I+Q+11]=U.itemSize===4?s.w:1)}}u={count:A,texture:v,size:new Ee(b,B)},i.set(a,u),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function A_(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,A=c.geometry,u=e.get(c,A);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function u_(n,e,t,i,s,r){let o=new Ht(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new vt;h.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rt([0,2,0,0,2,0],2));let A=new Uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Re(h,A),f=new _s(-1,1,1,-1,0,1),p=null,g=null,m=!1,d,w=null,E=[],b=!1;this.setSize=function(B,T){o.setSize(B,T),a!==null&&a.setSize(B,T),l!==null&&l.setSize(B,T);for(let v=0;v<E.length;v++){let _=E[v];_.setSize&&_.setSize(B,T)}},this.setEffects=function(B){E=B,b=E.length>0&&E[0].isRenderPass===!0;let T=o.width,v=o.height;E.length>0&&a===null&&(a=new Ht(T,v,{type:cn,depthBuffer:!1,stencilBuffer:!1}),l=new Ht(T,v,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&E.some(L=>L.needsDepthTexture===!0);_!==(o.depthTexture!==null)&&(_===!0&&c===null&&(c=new ys(T,v),r===!0&&(c.format=Ss,c.type=Or)),o.dispose(),o.depthTexture=_?c:null,o.resolveDepthBuffer=_,o.storeMultisampledDepthBuffer=_);for(let L=0;L<E.length;L++){let y=E[L];y.setSize&&y.setSize(T,v),_&&y.needsDepthTexture===!0&&y.setDepthTexture&&y.setDepthTexture(c)}},this.begin=function(B,T){if(m||B.toneMapping===ji&&E.length===0)return!1;if(w=T,T!==null){let v=T.width,_=T.height;(o.width!==v||o.height!==_)&&this.setSize(v,_)}return b===!1&&B.setRenderTarget(o),d=B.toneMapping,B.toneMapping=ji,!0},this.hasRenderPass=function(){return b},this.end=function(B,T){B.toneMapping=d,m=!0;let v=o,_=a;for(let L=0;L<E.length;L++){let y=E[L];y.enabled!==!1&&(y.render(B,_,v,T),y.needsSwap!==!1&&(v=_,_=_===a?l:a))}if(p!==B.outputColorSpace||g!==B.toneMapping){p=B.outputColorSpace,g=B.toneMapping,A.defines={},Ze.getTransfer(p)===At&&(A.defines.SRGB_TRANSFER="");let L=h_[g];L&&(A.defines[L]=""),A.needsUpdate=!0}A.uniforms.tDiffuse.value=v.texture,B.setRenderTarget(w),B.render(u,f),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),A.dispose()}}function Wo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=v0[s];if(r===void 0&&(r=new Float32Array(s),v0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function An(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function hn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ch(n,e){let t=x0[e];t===void 0&&(t=new Int32Array(e),x0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function f_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function d_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2fv(this.addr,e),hn(t,e)}}function p_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;n.uniform3fv(this.addr,e),hn(t,e)}}function m_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4fv(this.addr,e),hn(t,e)}}function g_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(An(t,i))return;_0.set(i),n.uniformMatrix2fv(this.addr,!1,_0),hn(t,i)}}function v_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(An(t,i))return;w0.set(i),n.uniformMatrix3fv(this.addr,!1,w0),hn(t,i)}}function x_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(An(t,i))return;y0.set(i),n.uniformMatrix4fv(this.addr,!1,y0),hn(t,i)}}function y_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2iv(this.addr,e),hn(t,e)}}function __(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;n.uniform3iv(this.addr,e),hn(t,e)}}function M_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4iv(this.addr,e),hn(t,e)}}function b_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function S_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2uiv(this.addr,e),hn(t,e)}}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;n.uniform3uiv(this.addr,e),hn(t,e)}}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4uiv(this.addr,e),hn(t,e)}}function Ah(n){return n.version===0&&(n.compareFunction=Rf,n.needsUpdate=!0),n}function C_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ah(z0):r=k0,t.setTexture2D(e||r,s)}function P_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||V0,s)}function B_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ah(H0):r=Q0,t.setTextureCube(e||r,s)}function R_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||G0,s)}function I_(n){switch(n){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return v_;case 35676:return x_;case 5124:case 35670:return y_;case 35667:case 35671:return w_;case 35668:case 35672:return __;case 35669:case 35673:return M_;case 5125:return b_;case 36294:return S_;case 36295:return E_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return P_;case 35680:case 36300:case 36308:case 36293:return B_;case 36289:case 36303:case 36311:case 36292:return R_}}function D_(n,e){n.uniform1fv(this.addr,e)}function L_(n,e){let t=Wo(e,this.size,2);n.uniform2fv(this.addr,t)}function F_(n,e){let t=Wo(e,this.size,3);n.uniform3fv(this.addr,t)}function U_(n,e){let t=Wo(e,this.size,4);n.uniform4fv(this.addr,t)}function N_(n,e){let t=Wo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function O_(n,e){let t=Wo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function k_(n,e){let t=Wo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function z_(n,e){n.uniform1iv(this.addr,e)}function H_(n,e){n.uniform2iv(this.addr,e)}function G_(n,e){n.uniform3iv(this.addr,e)}function V_(n,e){n.uniform4iv(this.addr,e)}function Q_(n,e){n.uniform1uiv(this.addr,e)}function W_(n,e){n.uniform2uiv(this.addr,e)}function X_(n,e){n.uniform3uiv(this.addr,e)}function Y_(n,e){n.uniform4uiv(this.addr,e)}function q_(n,e,t){let i=this.cache,s=e.length,r=ch(t,s);An(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ah(z0):o=k0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function J_(n,e,t){let i=this.cache,s=e.length,r=ch(t,s);An(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||V0,r[o])}function K_(n,e,t){let i=this.cache,s=e.length,r=ch(t,s);An(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ah(H0):o=Q0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Z_(n,e,t){let i=this.cache,s=e.length,r=ch(t,s);An(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||G0,r[o])}function j_(n){switch(n){case 5126:return D_;case 35664:return L_;case 35665:return F_;case 35666:return U_;case 35674:return N_;case 35675:return O_;case 35676:return k_;case 5124:case 35670:return z_;case 35667:case 35671:return H_;case 35668:case 35672:return G_;case 35669:case 35673:return V_;case 5125:return Q_;case 36294:return W_;case 36295:return X_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return Z_}}function M0(n,e){n.seq.push(e),n.map[e.id]=e}function $_(n,e,t){let i=n.name,s=i.length;for(qf.lastIndex=0;;){let r=qf.exec(i),o=qf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){M0(t,c===void 0?new Kf(a,n,e):new Zf(a,n,e));break}else{let A=t.map[a];A===void 0&&(A=new jf(a),M0(t,A)),t=A}}}function b0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function nM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function iM(n){Ze._getMatrix(S0,Ze.workingColorSpace,n);let e=`mat3( ${S0.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case Va:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function E0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+nM(n.getShaderSource(e),a)}else return r}function sM(n,e){let t=iM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function oM(n,e){let t=rM[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function aM(){Ze.getLuminanceCoefficients(ah);let n=ah.x.toFixed(4),e=ah.y.toFixed(4),t=ah.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tl).join(`
`)}function cM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function AM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Tl(n){return n!==""}function T0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function C0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function $f(n){return n.replace(hM,uM)}function uM(n,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $f(t)}function P0(n){return n.replace(fM,dM)}function dM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function B0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function mM(n){return pM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function vM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":gM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function yM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xM[n.combine]||"ENVMAP_BLENDING_NONE"}function wM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=mM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=vM(t),A=yM(t),u=lM(t),f=cM(r),p=s.createProgram(),g,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Tl).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Tl).join(`
`),m.length>0&&(m+=`
`)):(g=[B0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tl).join(`
`),m=[B0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+A:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?Ke.tonemapping_pars_fragment:"",t.toneMapping!==ji?oM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,sM("linearToOutputTexel",t.outputColorSpace),aM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tl).join(`
`)),o=$f(o),o=T0(o,t),o=C0(o,t),a=$f(a),a=T0(a,t),a=C0(a,t),o=P0(o),a=P0(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Df?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=d+g+o,E=d+m+a,b=b0(s,s.VERTEX_SHADER,w),B=b0(s,s.FRAGMENT_SHADER,E);s.attachShader(p,b),s.attachShader(p,B),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(y){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(b)||"",U=s.getShaderInfoLog(B)||"",I=P.trim(),H=R.trim(),Q=U.trim(),G=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,B);else{let z=E0(s,b,"vertex"),Y=E0(s,B,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+I+`
`+z+`
`+Y)}else I!==""?Fe("WebGLProgram: Program Info Log:",I):(H===""||Q==="")&&(q=!1);q&&(y.diagnostics={runnable:G,programLog:I,vertexShader:{log:H,prefix:g},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(b),s.deleteShader(B),v=new Vo(s,p),_=AM(s,p)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,eM)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=B,this}function MM(n){return n===rr||n===bl||n===Sl}function bM(n,e,t,i,s,r){let o=new Ya,a=new ed,l=new Set,c=[],h=new Map,A=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,_,L,y,P,R){let U=y.fog,I=P.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?y.environment:null,Q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=e.get(v.envMap||H,Q),q=u[v.type],z=i.precision;v.precision!==null&&(z=i.getMaxPrecision(v.precision),z!==v.precision&&Fe("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));let Y=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,K=Y!==void 0?Y.length:0,se=0;I.morphAttributes.position!==void 0&&(se=1),I.morphAttributes.normal!==void 0&&(se=2),I.morphAttributes.color!==void 0&&(se=3);let Be,j,ue,be;if(q){let _e=es[q];Be=_e.vertexShader,j=_e.fragmentShader}else{Be=v.vertexShader,j=v.fragmentShader;let _e=a.getVertexShaderStage(v),mt=a.getFragmentShaderStage(v);a.update(v,_e,mt),ue=_e.id,be=mt.id}let Le=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),He=P.isInstancedMesh===!0,Ot=P.isBatchedMesh===!0,Ue=!!v.map,st=!!v.matcap,pt=!!G,qe=pt&&G.isPMREMTexture===!0,on=!!v.aoMap,kt=!!v.lightMap,Tn=!!v.bumpMap&&v.wireframe===!1,Mt=!!v.normalMap,ri=!!v.displacementMap,Wt=!!v.emissiveMap,Cn=!!v.metalnessMap,Yn=!!v.roughnessMap,an=v.anisotropy>0,k=v.clearcoat>0,zn=v.diffuseRoughness>0,xt=v.dispersion>0,dt=v.retroreflectivity>0,pe=v.iridescence>0,ln=v.sheen>0,Ne=v.transmission>0,Ge=an&&!!v.anisotropyMap,D=k&&!!v.clearcoatMap,M=k&&!!v.clearcoatNormalMap,W=k&&!!v.clearcoatRoughnessMap,re=zn&&!!v.diffuseRoughnessMap,ie=pe&&!!v.iridescenceMap,Ae=pe&&!!v.iridescenceThicknessMap,ge=ln&&!!v.sheenColorMap,$=ln&&!!v.sheenRoughnessMap,ee=!!v.specularMap,fe=!!v.specularColorMap,N=!!v.specularIntensityMap,te=Ne&&!!v.transmissionMap,Z=Ne&&!!v.thicknessMap,de=!!v.gradientMap,le=!!v.alphaMap,he=v.alphaTest>0,Ie=!!v.alphaHash,Je=!!v.extensions,ae=ji;v.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(ae=n.toneMapping);let De=qe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Xe={shaderID:q,shaderType:v.type,shaderName:v.name,vertexShader:Be,fragmentShader:j,defines:v.defines,customVertexShaderID:ue,customFragmentShaderID:be,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:Ot,batchingColor:Ot&&P._colorsTexture!==null,instancing:He,instancingColor:He&&P.instanceColor!==null,instancingMorph:He&&P.morphTexture!==null,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ue,matcap:st,envMap:pt,envMapMode:pt&&G.mapping,envMapPMREM:qe,envMapMaxLod:qe?De.length-1:null,envMapSize:qe?De[0].width:null,aoMap:on,lightMap:kt,bumpMap:Tn,normalMap:Mt,displacementMap:ri,emissiveMap:Wt,normalMapObjectSpace:Mt&&v.normalMapType===$m,normalMapTangentSpace:Mt&&v.normalMapType===Go,packedNormalMap:Mt&&v.normalMapType===Go&&MM(v.normalMap.format),metalnessMap:Cn,roughnessMap:Yn,anisotropy:an,anisotropyMap:Ge,clearcoat:k,clearcoatMap:D,clearcoatNormalMap:M,clearcoatRoughnessMap:W,diffuseRoughness:zn,diffuseRoughnessMap:re,dispersion:xt,retroreflection:dt,iridescence:pe,iridescenceMap:ie,iridescenceThicknessMap:Ae,sheen:ln,sheenColorMap:ge,sheenRoughnessMap:$,specularMap:ee,specularColorMap:fe,specularIntensityMap:N,transmission:Ne,transmissionMap:te,thicknessMap:Z,gradientMap:de,opaque:v.transparent===!1&&v.blending===ko&&v.alphaToCoverage===!1,alphaMap:le,alphaTest:he,alphaHash:Ie,combine:v.combine,mapUv:Ue&&f(v.map.channel),aoMapUv:on&&f(v.aoMap.channel),lightMapUv:kt&&f(v.lightMap.channel),bumpMapUv:Tn&&f(v.bumpMap.channel),normalMapUv:Mt&&f(v.normalMap.channel),displacementMapUv:ri&&f(v.displacementMap.channel),emissiveMapUv:Wt&&f(v.emissiveMap.channel),metalnessMapUv:Cn&&f(v.metalnessMap.channel),roughnessMapUv:Yn&&f(v.roughnessMap.channel),anisotropyMapUv:Ge&&f(v.anisotropyMap.channel),clearcoatMapUv:D&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(v.sheenRoughnessMap.channel),specularMapUv:ee&&f(v.specularMap.channel),specularColorMapUv:fe&&f(v.specularColorMap.channel),specularIntensityMapUv:N&&f(v.specularIntensityMap.channel),transmissionMapUv:te&&f(v.transmissionMap.channel),thicknessMapUv:Z&&f(v.thicknessMap.channel),alphaMapUv:le&&f(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Mt||an),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(Ue||le),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&Mt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:A,reversedDepthBuffer:ye,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:se,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:R.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ue&&v.map.isVideoTexture===!0&&Ze.getTransfer(v.map.colorSpace)===At,decodeVideoTextureEmissive:Wt&&v.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(v.emissiveMap.colorSpace)===At,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===en,flipSided:v.side===xn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Je&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&v.extensions.multiDraw===!0||Ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function g(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)_.push(L),_.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(m(_,v),d(_,v),_.push(n.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function m(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function d(v,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function w(v){let _=u[v.type],L;if(_){let y=es[_];L=Hi.clone(y.uniforms)}else L=v.uniforms;return L}function E(v,_){let L=h.get(_);return L!==void 0?++L.usedTimes:(L=new wM(n,_,v,s),c.push(L),h.set(_,L)),L}function b(v){if(--v.usedTimes===0){let _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function B(v){a.remove(v)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:w,acquireProgram:E,releaseProgram:b,releaseShaderCache:B,programs:c,dispose:T}}function SM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function EM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function R0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function I0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,g,m,d){let w=n[e];return w===void 0?(w={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:g,renderOrder:u.renderOrder,z:m,group:d},n[e]=w):(w.id=u.id,w.object=u,w.geometry=f,w.material=p,w.materialVariant=o(u),w.groupOrder=g,w.renderOrder=u.renderOrder,w.z=m,w.group=d),e++,w}function l(u,f,p,g,m,d,w){w.reversedDepth===!0&&(m=-m);let E=a(u,f,p,g,m,d);p.transmission>0?i.push(E):p.transparent===!0?s.push(E):t.push(E)}function c(u,f,p,g,m,d){let w=a(u,f,p,g,m,d);p.transmission>0?i.unshift(w):p.transparent===!0?s.unshift(w):t.unshift(w)}function h(u,f){t.length>1&&t.sort(u||EM),i.length>1&&i.sort(f||R0),s.length>1&&s.sort(f||R0)}function A(){for(let u=e,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:A,sort:h}}function TM(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new I0,n.set(i,[o])):s>=r.length?(o=new I0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function CM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new ce};break;case"SpotLight":t={position:new F,direction:new F,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":t={color:new ce,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function PM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function RM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function IM(n){let e=new CM,t=PM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new ke,o=new ke;function a(c){let h=0,A=0,u=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let f=0,p=0,g=0,m=0,d=0,w=0,E=0,b=0,B=0,T=0,v=0,_=0,L=0,y=0;c.sort(RM);for(let R=0,U=c.length;R<U;R++){let I=c[R],H=I.color,Q=I.intensity,G=I.distance,q=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===rr?q=I.shadow.map.texture:q=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=H.r*Q,A+=H.g*Q,u+=H.b*Q;else if(I.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(I.sh.coefficients[z],Q);y++}else if(I.isSunLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,K=t.get(I);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[p]=K,i.sunShadowMap[p]=q;let se=Y.getViewportCount();for(let Be=0;Be<se;Be++)i.sunShadowMatrix[g+Be]=Y.getMatrix(Be),i.sunShadowCascade[g+Be]=Y._cascadeData[Be];g+=se,p++}i.sun[f]=z,f++}else if(I.isDirectionalLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,K=t.get(I);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=q,i.directionalShadowMatrix[m]=I.shadow.matrix,B++}i.directional[m]=z,m++}else if(I.isSpotLight){let z=e.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(H).multiplyScalar(Q),z.distance=G,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,i.spot[w]=z;let Y=I.shadow;if(I.map&&(i.spotLightMap[_]=I.map,_++,Y.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[w]=Y.matrix,I.castShadow){let K=t.get(I);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,i.spotShadow[w]=K,i.spotShadowMap[w]=q,v++}w++}else if(I.isRectAreaLight){let z=e.get(I);z.color.copy(H).multiplyScalar(Q),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),i.rectArea[E]=z,E++}else if(I.isPointLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let Y=I.shadow,K=t.get(I);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,K.shadowCameraNear=Y.camera.near,K.shadowCameraFar=Y.camera.far,i.pointShadow[d]=K,i.pointShadowMap[d]=q,i.pointShadowMatrix[d]=I.shadow.matrix,T++}i.point[d]=z,d++}else if(I.isHemisphereLight){let z=e.get(I);z.skyColor.copy(I.color).multiplyScalar(Q),z.groundColor.copy(I.groundColor).multiplyScalar(Q),i.hemi[b]=z,b++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=A,i.ambient[2]=u;let P=i.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==d||P.spotLength!==w||P.rectAreaLength!==E||P.hemiLength!==b||P.numSunShadows!==p||P.numDirectionalShadows!==B||P.numPointShadows!==T||P.numSpotShadows!==v||P.numSpotMaps!==_||P.numLightProbes!==y)&&(i.sun.length=f,i.directional.length=m,i.spot.length=w,i.rectArea.length=E,i.point.length=d,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=B,i.directionalShadowMap.length=B,i.directionalShadowMatrix.length=B,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+_-L,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=y,P.sunLength=f,P.directionalLength=m,P.pointLength=d,P.spotLength=w,P.rectAreaLength=E,P.hemiLength=b,P.numSunShadows=p,P.numDirectionalShadows=B,P.numPointShadows=T,P.numSpotShadows=v,P.numSpotMaps=_,P.numLightProbes=y,i.version=BM++)}function l(c,h){let A=0,u=0,f=0,p=0,g=0,m=0,d=h.matrixWorldInverse;for(let w=0,E=c.length;w<E;w++){let b=c[w];if(b.isSunLight){let B=i.sun[A];B.direction.setFromMatrixPosition(b.matrixWorld),B.direction.transformDirection(d),A++}else if(b.isDirectionalLight){let B=i.directional[u];B.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(d),u++}else if(b.isSpotLight){let B=i.spot[p];B.position.setFromMatrixPosition(b.matrixWorld),B.position.applyMatrix4(d),B.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(d),p++}else if(b.isRectAreaLight){let B=i.rectArea[g];B.position.setFromMatrixPosition(b.matrixWorld),B.position.applyMatrix4(d),o.identity(),r.copy(b.matrixWorld),r.premultiply(d),o.extractRotation(r),B.halfWidth.set(b.width*.5,0,0),B.halfHeight.set(0,b.height*.5,0),B.halfWidth.applyMatrix4(o),B.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let B=i.point[f];B.position.setFromMatrixPosition(b.matrixWorld),B.position.applyMatrix4(d),f++}else if(b.isHemisphereLight){let B=i.hemi[m];B.direction.setFromMatrixPosition(b.matrixWorld),B.direction.transformDirection(d),m++}}}return{setup:a,setupView:l,state:i}}function D0(n){let e=new IM(n),t=[],i=[],s=[];function r(A){h.camera=A,t.length=0,i.length=0,s.length=0}function o(A){A.isLightProbeGrid?s.push(A):t.push(A)}function a(A){i.push(A)}function l(){e.setup(t),s.sort((A,u)=>A.priority-u.priority||A.id-u.id)}function c(A){e.setupView(t,A)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function DM(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new D0(n),e.set(s,[a])):r>=o.length?(a=new D0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function OM(n,e,t){let i=new er,s=new Ee,r=new Ee,o=new gt,a=new iA,l=new sA,c={},h=t.maxTextureSize,A={[sr]:xn,[xn]:sr,[en]:en},u=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:LM,fragmentShader:FM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new vt;p.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Re(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let d=this.type;this.render=function(T,v,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Pm&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lr);let L=n.getRenderTarget(),y=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Ms),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let U=d!==this.type;U&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(H=>H.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,H=T.length;I<H;I++){let Q=T[I],G=Q.shadow;if(G===void 0){Fe("WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let q=G.getFrameExtents();s.multiply(q),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,G.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=z,G.map===null||U===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Oo){if(Q.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ht(s.x,s.y,{format:rr,type:cn,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),G.map.texture.name=Q.name+".shadowMap",G.map.depthTexture=new ys(s.x,s.y,fi),G.map.depthTexture.name=Q.name+".shadowMapDepth",G.map.depthTexture.format=xs,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=vn,G.map.depthTexture.magFilter=vn}else Q.isPointLight?(G.map=new Cl(s.x),G.map.depthTexture=new tl(s.x,zi)):(G.map=new Ht(s.x,s.y),G.map.depthTexture=new ys(s.x,s.y,zi)),G.map.depthTexture.name=Q.name+".shadowMap",G.map.depthTexture.format=xs,this.type===Lr?(G.map.depthTexture.compareFunction=z?Bf:Pf,G.map.depthTexture.minFilter=Vn,G.map.depthTexture.magFilter=Vn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=vn,G.map.depthTexture.magFilter=vn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Y=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Q.isPointLight!==!0&&G.updateMatrices(Q,_);let K=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:_.layers;for(let se=0;se<Y;se++){let Be=G.getCamera(se);if(Q.isPointLight){let j=G.camera,ue=G.matrix,be=Q.distance||j.far;be!==j.far&&(j.far=be,j.updateProjectionMatrix()),El.setFromMatrixPosition(Q.matrixWorld),j.position.copy(El),Jf.copy(j.position),Jf.add(UM[se]),j.up.copy(NM[se]),j.lookAt(Jf),j.updateMatrixWorld(),ue.makeTranslation(-El.x,-El.y,-El.z),L0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),G._frustum.setFromProjectionMatrix(L0,j.coordinateSystem,j.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,se),n.clear();else{se===0&&(n.setRenderTarget(G.map),n.clear());let j=G.getViewport(se);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),R.viewport(o)}i=G.getFrustum(se),b(v,_,Be,Q,K,this.type)}G.isPointLightShadow!==!0&&this.type===Oo&&w(G,_),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(L,y,P)};function w(T,v){let _=e.update(g);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ht(s.x,s.y,{format:rr,type:cn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(v,null,_,u,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(v,null,_,f,g,null)}function E(T,v,_,L){let y=null,P=_.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)y=P;else if(y=_.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let R=y.uuid,U=v.uuid,I=c[R];I===void 0&&(I={},c[R]=I);let H=I[U];H===void 0&&(H=y.clone(),I[U]=H,v.addEventListener("dispose",B)),y=H}if(y.visible=v.visible,y.wireframe=v.wireframe,L===Oo?y.side=v.shadowSide!==null?v.shadowSide:v.side:y.side=v.shadowSide!==null?v.shadowSide:A[v.side],y.alphaMap=v.alphaMap,y.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,y.map=v.map,y.clipShadows=v.clipShadows,y.clippingPlanes=v.clippingPlanes,y.clipIntersection=v.clipIntersection,y.displacementMap=v.displacementMap,y.displacementScale=v.displacementScale,y.displacementBias=v.displacementBias,y.wireframeLinewidth=v.wireframeLinewidth,y.linewidth=v.linewidth,_.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let R=n.properties.get(y);R.light=_}return y}function b(T,v,_,L,y,P){if(T.visible===!1)return;if(T.layers.test(y)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===Oo)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);let I=e.update(T),H=T.material;if(Array.isArray(H)){let Q=I.groups;for(let G=0,q=Q.length;G<q;G++){let z=Q[G],Y=H[z.materialIndex];if(Y&&Y.visible){let K=E(T,Y,L,P);T.onBeforeShadow(n,T,v,_,I,K,z),n.renderBufferDirect(_,null,I,K,T,z),T.onAfterShadow(n,T,v,_,I,K,z)}}}else if(H.visible){let Q=E(T,H,L,P);T.onBeforeShadow(n,T,v,_,I,Q,null),n.renderBufferDirect(_,null,I,Q,T,null),T.onAfterShadow(n,T,v,_,I,Q,null)}}let U=T.children;for(let I=0,H=U.length;I<H;I++)b(U[I],v,_,L,y,P)}function B(T){T.target.removeEventListener("dispose",B);for(let _ in c){let L=c[_],y=T.target.uuid;y in L&&(L[y].dispose(),delete L[y])}}}function kM(n,e){function t(){let N=!1,te=new gt,Z=null,de=new gt(0,0,0,0);return{setMask:function(le){Z!==le&&!N&&(n.colorMask(le,le,le,le),Z=le)},setLocked:function(le){N=le},setClear:function(le,he,Ie,Je,ae){ae===!0&&(le*=Je,he*=Je,Ie*=Je),te.set(le,he,Ie,Je),de.equals(te)===!1&&(n.clearColor(le,he,Ie,Je),de.copy(te))},reset:function(){N=!1,Z=null,de.set(-1,0,0,0)}}}function i(){let N=!1,te=!1,Z=null,de=null,le=null;return{setReversed:function(he){if(te!==he){let Ie=e.get("EXT_clip_control");he?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),te=he;let Je=le;le=null,this.setClear(Je)}},getReversed:function(){return te},setTest:function(he){he?ye(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(he){Z!==he&&!N&&(n.depthMask(he),Z=he)},setFunc:function(he){if(te&&(he=c0[he]),de!==he){switch(he){case Vc:n.depthFunc(n.NEVER);break;case Qc:n.depthFunc(n.ALWAYS);break;case Wc:n.depthFunc(n.LESS);break;case So:n.depthFunc(n.LEQUAL);break;case Xc:n.depthFunc(n.EQUAL);break;case Yc:n.depthFunc(n.GEQUAL);break;case qc:n.depthFunc(n.GREATER);break;case Jc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=he}},setLocked:function(he){N=he},setClear:function(he){le!==he&&(le=he,te&&(he=1-he),n.clearDepth(he))},reset:function(){N=!1,Z=null,de=null,le=null,te=!1}}}function s(){let N=!1,te=null,Z=null,de=null,le=null,he=null,Ie=null,Je=null,ae=null;return{setTest:function(De){N||(De?ye(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(De){te!==De&&!N&&(n.stencilMask(De),te=De)},setFunc:function(De,Xe,_e){(Z!==De||de!==Xe||le!==_e)&&(n.stencilFunc(De,Xe,_e),Z=De,de=Xe,le=_e)},setOp:function(De,Xe,_e){(he!==De||Ie!==Xe||Je!==_e)&&(n.stencilOp(De,Xe,_e),he=De,Ie=Xe,Je=_e)},setLocked:function(De){N=De},setClear:function(De){ae!==De&&(n.clearStencil(De),ae=De)},reset:function(){N=!1,te=null,Z=null,de=null,le=null,he=null,Ie=null,Je=null,ae=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},A={},u={},f=new WeakMap,p=[],g=null,m=!1,d=null,w=null,E=null,b=null,B=null,T=null,v=null,_=new ce(0,0,0),L=0,y=!1,P=null,R=null,U=null,I=null,H=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,q=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=q>=1):z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=q>=2);let Y=null,K={},se=n.getParameter(n.SCISSOR_BOX),Be=n.getParameter(n.VIEWPORT),j=new gt().fromArray(se),ue=new gt().fromArray(Be);function be(N,te,Z,de){let le=new Uint8Array(4),he=n.createTexture();n.bindTexture(N,he),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<Z;Ie++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(te+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return he}let Le={};Le[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ye(n.DEPTH_TEST),o.setFunc(So),Tn(!1),Mt(gf),ye(n.CULL_FACE),on(Ms);function ye(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function He(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Ot(N,te){return u[N]!==te?(n.bindFramebuffer(N,te),u[N]=te,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=te),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Ue(N,te){let Z=p,de=!1;if(N){Z=f.get(te),Z===void 0&&(Z=[],f.set(te,Z));let le=N.textures;if(Z.length!==le.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Ie=le.length;he<Ie;he++)Z[he]=n.COLOR_ATTACHMENT0+he;Z.length=le.length,de=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,de=!0);de&&n.drawBuffers(Z)}function st(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let pt={[Fr]:n.FUNC_ADD,[Rm]:n.FUNC_SUBTRACT,[Im]:n.FUNC_REVERSE_SUBTRACT};pt[Dm]=n.MIN,pt[Lm]=n.MAX;let qe={[Fm]:n.ZERO,[Um]:n.ONE,[Nm]:n.SRC_COLOR,[yf]:n.SRC_ALPHA,[Vm]:n.SRC_ALPHA_SATURATE,[Hm]:n.DST_COLOR,[km]:n.DST_ALPHA,[Om]:n.ONE_MINUS_SRC_COLOR,[wf]:n.ONE_MINUS_SRC_ALPHA,[Gm]:n.ONE_MINUS_DST_COLOR,[zm]:n.ONE_MINUS_DST_ALPHA,[Qm]:n.CONSTANT_COLOR,[Wm]:n.ONE_MINUS_CONSTANT_COLOR,[Xm]:n.CONSTANT_ALPHA,[Ym]:n.ONE_MINUS_CONSTANT_ALPHA};function on(N,te,Z,de,le,he,Ie,Je,ae,De){if(N===Ms){m===!0&&(He(n.BLEND),m=!1);return}if(m===!1&&(ye(n.BLEND),m=!0),N!==Bm){if(N!==d||De!==y){if((w!==Fr||B!==Fr)&&(n.blendEquation(n.FUNC_ADD),w=Fr,B=Fr),De)switch(N){case ko:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bs:n.blendFunc(n.ONE,n.ONE);break;case vf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Oe("WebGLState: Invalid blending: ",N);break}else switch(N){case ko:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vf:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xf:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",N);break}E=null,b=null,T=null,v=null,_.set(0,0,0),L=0,d=N,y=De}return}le=le||te,he=he||Z,Ie=Ie||de,(te!==w||le!==B)&&(n.blendEquationSeparate(pt[te],pt[le]),w=te,B=le),(Z!==E||de!==b||he!==T||Ie!==v)&&(n.blendFuncSeparate(qe[Z],qe[de],qe[he],qe[Ie]),E=Z,b=de,T=he,v=Ie),(Je.equals(_)===!1||ae!==L)&&(n.blendColor(Je.r,Je.g,Je.b,ae),_.copy(Je),L=ae),d=N,y=!1}function kt(N,te){N.side===en?He(n.CULL_FACE):ye(n.CULL_FACE);let Z=N.side===xn;te&&(Z=!Z),Tn(Z),N.blending===ko&&N.transparent===!1?on(Ms):on(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let de=N.stencilWrite;a.setTest(de),de&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Wt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tn(N){P!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),P=N)}function Mt(N){N!==Tm?(ye(n.CULL_FACE),N!==R&&(N===gf?n.cullFace(n.BACK):N===Cm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),R=N}function ri(N){N!==U&&(G&&n.lineWidth(N),U=N)}function Wt(N,te,Z){N?(ye(n.POLYGON_OFFSET_FILL),(I!==te||H!==Z)&&(I=te,H=Z,o.getReversed()&&(te=-te,Z=-Z),n.polygonOffset(te,Z))):He(n.POLYGON_OFFSET_FILL)}function Cn(N){N?ye(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function Yn(N){N===void 0&&(N=n.TEXTURE0+Q-1),Y!==N&&(n.activeTexture(N),Y=N)}function an(N,te,Z){Z===void 0&&(Y===null?Z=n.TEXTURE0+Q-1:Z=Y);let de=K[Z];de===void 0&&(de={type:void 0,texture:void 0},K[Z]=de),(de.type!==N||de.texture!==te)&&(Y!==Z&&(n.activeTexture(Z),Y=Z),n.bindTexture(N,te||Le[N]),de.type=N,de.texture=te)}function k(){let N=K[Y];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function zn(){try{n.compressedTexImage2D(...arguments)}catch(N){Oe("WebGLState:",N)}}function xt(){try{n.compressedTexImage3D(...arguments)}catch(N){Oe("WebGLState:",N)}}function dt(){try{n.texSubImage2D(...arguments)}catch(N){Oe("WebGLState:",N)}}function pe(){try{n.texSubImage3D(...arguments)}catch(N){Oe("WebGLState:",N)}}function ln(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Oe("WebGLState:",N)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Oe("WebGLState:",N)}}function Ge(){try{n.texStorage2D(...arguments)}catch(N){Oe("WebGLState:",N)}}function D(){try{n.texStorage3D(...arguments)}catch(N){Oe("WebGLState:",N)}}function M(){try{n.texImage2D(...arguments)}catch(N){Oe("WebGLState:",N)}}function W(){try{n.texImage3D(...arguments)}catch(N){Oe("WebGLState:",N)}}function re(N){return A[N]!==void 0?A[N]:n.getParameter(N)}function ie(N,te){A[N]!==te&&(n.pixelStorei(N,te),A[N]=te)}function Ae(N){j.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function ge(N){ue.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ue.copy(N))}function $(N,te){let Z=c.get(te);Z===void 0&&(Z=new WeakMap,c.set(te,Z));let de=Z.get(N);de===void 0&&(de=n.getUniformBlockIndex(te,N.name),n.uniformBlockBinding(te,de,de),Z.set(N,de))}function ee(N,te,Z){let le=c.get(te).get(N);l[le]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,le,Z),l[le]=Z)}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},A={},Y=null,K={},u={},l={},f=new WeakMap,p=[],g=null,m=!1,d=null,w=null,E=null,b=null,B=null,T=null,v=null,_=new ce(0,0,0),L=0,y=!1,P=null,R=null,U=null,I=null,H=null,j.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ye,disable:He,bindFramebuffer:Ot,drawBuffers:Ue,useProgram:st,setBlending:on,setMaterial:kt,setFlipSided:Tn,setCullFace:Mt,setLineWidth:ri,setPolygonOffset:Wt,setScissorTest:Cn,activeTexture:Yn,bindTexture:an,unbindTexture:k,compressedTexImage2D:zn,compressedTexImage3D:xt,texImage2D:M,texImage3D:W,pixelStorei:ie,getParameter:re,updateUBOMapping:$,uniformBlockBinding:ee,texStorage2D:Ge,texStorage3D:D,texSubImage2D:dt,texSubImage3D:pe,compressedTexSubImage2D:ln,compressedTexSubImage3D:Ne,scissor:Ae,viewport:ge,reset:fe}}function zM(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,A=new Set,u,f=new WeakMap,p=new Set,g=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(D,M){return m?new OffscreenCanvas(D,M):Qa("canvas")}function w(D,M,W){let re=1,ie=Ge(D);if((ie.width>W||ie.height>W)&&(re=W/Math.max(ie.width,ie.height)),re<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Ae=Math.floor(re*ie.width),ge=Math.floor(re*ie.height);u===void 0&&(u=d(Ae,ge));let $=M?d(Ae,ge):u;return $.width=Ae,$.height=ge,$.getContext("2d").drawImage(D,0,0,Ae,ge),Fe("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Ae+"x"+ge+")."),$}else return"data"in D&&Fe("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),D;return D}function E(D){return D.generateMipmaps}function b(D){n.generateMipmap(D)}function B(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(D,M,W,re,ie,Ae=!1){if(D!==null){if(n[D]!==void 0)return n[D];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ge;re&&(ge=e.get("EXT_texture_norm16"),ge||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=M;if(M===n.RED&&(W===n.FLOAT&&($=n.R32F),W===n.HALF_FLOAT&&($=n.R16F),W===n.UNSIGNED_BYTE&&($=n.R8),W===n.UNSIGNED_SHORT&&ge&&($=ge.R16_EXT),W===n.SHORT&&ge&&($=ge.R16_SNORM_EXT)),M===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.R8UI),W===n.UNSIGNED_SHORT&&($=n.R16UI),W===n.UNSIGNED_INT&&($=n.R32UI),W===n.BYTE&&($=n.R8I),W===n.SHORT&&($=n.R16I),W===n.INT&&($=n.R32I)),M===n.RG&&(W===n.FLOAT&&($=n.RG32F),W===n.HALF_FLOAT&&($=n.RG16F),W===n.UNSIGNED_BYTE&&($=n.RG8),W===n.UNSIGNED_SHORT&&ge&&($=ge.RG16_EXT),W===n.SHORT&&ge&&($=ge.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RG8UI),W===n.UNSIGNED_SHORT&&($=n.RG16UI),W===n.UNSIGNED_INT&&($=n.RG32UI),W===n.BYTE&&($=n.RG8I),W===n.SHORT&&($=n.RG16I),W===n.INT&&($=n.RG32I)),M===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGB8UI),W===n.UNSIGNED_SHORT&&($=n.RGB16UI),W===n.UNSIGNED_INT&&($=n.RGB32UI),W===n.BYTE&&($=n.RGB8I),W===n.SHORT&&($=n.RGB16I),W===n.INT&&($=n.RGB32I)),M===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGBA8UI),W===n.UNSIGNED_SHORT&&($=n.RGBA16UI),W===n.UNSIGNED_INT&&($=n.RGBA32UI),W===n.BYTE&&($=n.RGBA8I),W===n.SHORT&&($=n.RGBA16I),W===n.INT&&($=n.RGBA32I)),M===n.RGB&&(W===n.UNSIGNED_SHORT&&ge&&($=ge.RGB16_EXT),W===n.SHORT&&ge&&($=ge.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),M===n.RGBA){let ee=Ae?Va:Ze.getTransfer(ie);W===n.FLOAT&&($=n.RGBA32F),W===n.HALF_FLOAT&&($=n.RGBA16F),W===n.UNSIGNED_BYTE&&($=ee===At?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&ge&&($=ge.RGBA16_EXT),W===n.SHORT&&ge&&($=ge.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(D,M){let W;return D?M===null||M===zi||M===Or?W=n.DEPTH24_STENCIL8:M===fi?W=n.DEPTH32F_STENCIL8:M===Ho&&(W=n.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===zi||M===Or?W=n.DEPTH_COMPONENT24:M===fi?W=n.DEPTH_COMPONENT32F:M===Ho&&(W=n.DEPTH_COMPONENT16),W}function _(D,M){return E(D)===!0||D.isFramebufferTexture&&D.minFilter!==vn&&D.minFilter!==Vn?Math.log2(Math.max(M.width,M.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?M.mipmaps.length:1}function L(D){let M=new WeakRef(D);i.get(D).__ref=M,p.add(M),g.register(D,M,M)}function y(D){let M=i.get(D).__ref;M!==void 0&&(p.delete(M),g.unregister(M))}function P(D){U(D.target)}function R(D){I(D.target)}function U(D){D.removeEventListener("dispose",P),y(D),Q(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&A.delete(D)}function I(D){D.removeEventListener("dispose",R),y(D),q(D)}function H(){for(let D of p){let M=D.deref();M!==void 0&&(M.isRenderTarget===!0?I(M):U(M))}p.clear(),A.clear()}function Q(D){let M=i.get(D);if(M.__webglInit===void 0)return;let W=D.source,re=f.get(W);if(re){let ie=re[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&G(D),Object.keys(re).length===0&&f.delete(W)}i.remove(D)}function G(D){let M=i.get(D);n.deleteTexture(M.__webglTexture);let W=D.source,re=f.get(W);delete re[M.__cacheKey],o.memory.textures--}function q(D){let M=i.get(D);M.__depthDisposeCallback&&M.__depthDisposeCallback();let W=D.depthTexture;if(W&&W.renderTarget===D&&U(W),D.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(M.__webglFramebuffer[ie]))for(let Ae=0;Ae<M.__webglFramebuffer[ie].length;Ae++)n.deleteFramebuffer(M.__webglFramebuffer[ie][Ae]);else n.deleteFramebuffer(M.__webglFramebuffer[ie]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ie])}else{if(Array.isArray(M.__webglFramebuffer))for(let ie=0;ie<M.__webglFramebuffer.length;ie++)n.deleteFramebuffer(M.__webglFramebuffer[ie]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ie=0;ie<M.__webglColorRenderbuffer.length;ie++)M.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ie]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let re=D.textures;for(let ie=0,Ae=re.length;ie<Ae;ie++){let ge=i.get(re[ie]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove(re[ie])}i.remove(D)}let z=0;function Y(){z=0}function K(){return z}function se(D){z=D}function Be(){let D=z;return D>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,D}function j(D){let M=[];return M.push(D.wrapS),M.push(D.wrapT),M.push(D.wrapR||0),M.push(D.magFilter),M.push(D.minFilter),M.push(D.anisotropy),M.push(D.internalFormat),M.push(D.format),M.push(D.type),M.push(D.generateMipmaps),M.push(D.mipmapsAutoUpdate),M.push(D.premultiplyAlpha),M.push(D.flipY),M.push(D.unpackAlignment),M.push(D.colorSpace),M.join()}function ue(D,M){let W=i.get(D);if(D.isVideoTexture&&ln(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){let re=D.image;if(re===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(W,D,M);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+M)}function be(D,M){let W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){kt(W,D,M);return}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+M)}function Le(D,M){let W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){kt(W,D,M);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+M)}function ye(D,M){let W=i.get(D);if(D.version>0&&W.__version!==D.version){Tn(W,D,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+M)}let He={[js]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[Kc]:n.MIRRORED_REPEAT},Ot={[vn]:n.NEAREST,[Zm]:n.NEAREST_MIPMAP_NEAREST,[xl]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[yA]:n.LINEAR_MIPMAP_NEAREST,[ui]:n.LINEAR_MIPMAP_LINEAR},Ue={[t0]:n.NEVER,[Rf]:n.ALWAYS,[n0]:n.LESS,[Pf]:n.LEQUAL,[i0]:n.EQUAL,[Bf]:n.GEQUAL,[s0]:n.GREATER,[r0]:n.NOTEQUAL};function st(D,M){if(M.type===fi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Vn||M.magFilter===yA||M.magFilter===xl||M.magFilter===ui||M.minFilter===Vn||M.minFilter===yA||M.minFilter===xl||M.minFilter===ui)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,He[M.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,He[M.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,He[M.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Ot[M.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Ot[M.minFilter]),M.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Ue[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===vn||M.minFilter!==xl&&M.minFilter!==ui||M.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function pt(D,M){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,M.addEventListener("dispose",P),L(M));let re=M.source,ie=f.get(re);ie===void 0&&(ie={},f.set(re,ie));let Ae=j(M);if(Ae!==D.__cacheKey){ie[Ae]===void 0&&(ie[Ae]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ie[Ae].usedTimes++;let ge=ie[D.__cacheKey];ge!==void 0&&(ie[D.__cacheKey].usedTimes--,ge.usedTimes===0&&G(M)),D.__cacheKey=Ae,D.__webglTexture=ie[Ae].texture}return W}function qe(D,M,W){return Math.floor(Math.floor(D/W)/M)}function on(D,M,W,re){let Ae=D.updateRanges;if(Ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,W,re,M.data);else{Ae.sort((N,te)=>N.start-te.start);let ge=0;for(let N=1;N<Ae.length;N++){let te=Ae[ge],Z=Ae[N],de=te.start+te.count,le=qe(Z.start,M.width,4),he=qe(te.start,M.width,4);Z.start<=de+1&&le===he&&qe(Z.start+Z.count-1,M.width,4)===le?te.count=Math.max(te.count,Z.start+Z.count-te.start):(++ge,Ae[ge]=Z)}Ae.length=ge+1;let $=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let N=0,te=Ae.length;N<te;N++){let Z=Ae[N],de=Math.floor(Z.start/4),le=Math.ceil(Z.count/4),he=de%M.width,Ie=Math.floor(de/M.width),Je=le,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(n.TEXTURE_2D,0,he,Ie,Je,ae,W,re,M.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,$),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function kt(D,M,W){let re=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(re=n.TEXTURE_3D);let ie=pt(D,M),Ae=M.source;t.bindTexture(re,D.__webglTexture,n.TEXTURE0+W);let ge=i.get(Ae);if(Ae.version!==ge.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ae=Ze.getPrimaries(Ze.workingColorSpace),De=M.colorSpace===Es?null:Ze.getPrimaries(M.colorSpace),Xe=M.colorSpace===Es||ae===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let ee=w(M.image,!1,s.maxTextureSize);ee=Ne(M,ee);let fe=r.convert(M.format,M.colorSpace),N=r.convert(M.type),te=T(M.internalFormat,fe,N,M.normalized,M.colorSpace,M.isVideoTexture);st(re,M);let Z,de=M.mipmaps,le=M.isVideoTexture!==!0,he=ge.__version===void 0||ie===!0,Ie=Ae.dataReady,Je=_(M,ee);if(M.isDepthTexture)te=v(M.format===Ss,M.type),he&&(le?t.texStorage2D(n.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,fe,N,null));else if(M.isDataTexture)if(de.length>0){le&&he&&t.texStorage2D(n.TEXTURE_2D,Je,te,de[0].width,de[0].height);for(let ae=0,De=de.length;ae<De;ae++)Z=de[ae],le?Ie&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,fe,N,Z.data):t.texImage2D(n.TEXTURE_2D,ae,te,Z.width,Z.height,0,fe,N,Z.data);M.generateMipmaps=!1}else le?(he&&t.texStorage2D(n.TEXTURE_2D,Je,te,ee.width,ee.height),Ie&&on(M,ee,fe,N)):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,fe,N,ee.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){le&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,te,de[0].width,de[0].height,ee.depth);for(let ae=0,De=de.length;ae<De;ae++)if(Z=de[ae],M.format!==Mi)if(fe!==null)if(le){if(Ie)if(M.layerUpdates.size>0){let Xe=Hf(Z.width,Z.height,M.format,M.type);for(let _e of M.layerUpdates){let mt=Z.data.subarray(_e*Xe/Z.data.BYTES_PER_ELEMENT,(_e+1)*Xe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,_e,Z.width,Z.height,1,fe,mt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,ee.depth,fe,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,te,Z.width,Z.height,ee.depth,0,Z.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,ee.depth,fe,N,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,te,Z.width,Z.height,ee.depth,0,fe,N,Z.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{le&&he&&t.texStorage2D(n.TEXTURE_2D,Je,te,de[0].width,de[0].height);for(let ae=0,De=de.length;ae<De;ae++)Z=de[ae],M.format!==Mi?fe!==null?le?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,fe,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,te,Z.width,Z.height,0,Z.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Ie&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,fe,N,Z.data):t.texImage2D(n.TEXTURE_2D,ae,te,Z.width,Z.height,0,fe,N,Z.data)}else if(M.isDataArrayTexture)if(le){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,te,ee.width,ee.height,ee.depth),Ie)if(M.layerUpdates.size>0){let ae=Hf(ee.width,ee.height,M.format,M.type);for(let De of M.layerUpdates){let Xe=ee.data.subarray(De*ae/ee.data.BYTES_PER_ELEMENT,(De+1)*ae/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,De,ee.width,ee.height,1,fe,N,Xe)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,N,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,fe,N,ee.data);else if(M.isData3DTexture)le?(he&&t.texStorage3D(n.TEXTURE_3D,Je,te,ee.width,ee.height,ee.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,N,ee.data)):t.texImage3D(n.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,fe,N,ee.data);else if(M.isFramebufferTexture){if(he)if(le)t.texStorage2D(n.TEXTURE_2D,Je,te,ee.width,ee.height);else{let ae=ee.width,De=ee.height;for(let Xe=0;Xe<Je;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,te,ae,De,0,fe,N,null),ae>>=1,De>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),ee.parentNode!==ae){ae.appendChild(ee),A.add(M),ae.onpaint=De=>{let Xe=De.changedElements;for(let _e of A)Xe.includes(_e.image)&&(_e.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let Xe=n.RGBA,_e=n.RGBA,mt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Xe,_e,mt,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(le&&he){let ae=Ge(de[0]);t.texStorage2D(n.TEXTURE_2D,Je,te,ae.width,ae.height)}for(let ae=0,De=de.length;ae<De;ae++)Z=de[ae],le?Ie&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,fe,N,Z):t.texImage2D(n.TEXTURE_2D,ae,te,fe,N,Z);M.generateMipmaps=!1}else if(le){if(he){let ae=Ge(ee);t.texStorage2D(n.TEXTURE_2D,Je,te,ae.width,ae.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,N,ee)}else t.texImage2D(n.TEXTURE_2D,0,te,fe,N,ee);E(M)&&M.mipmapsAutoUpdate===!0&&b(re),ge.__version=Ae.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function Tn(D,M,W){if(M.image.length!==6)return;let re=pt(D,M),ie=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+W);let Ae=i.get(ie);if(ie.version!==Ae.__version||re===!0){t.activeTexture(n.TEXTURE0+W);let ge=Ze.getPrimaries(Ze.workingColorSpace),$=M.colorSpace===Es?null:Ze.getPrimaries(M.colorSpace),ee=M.colorSpace===Es||ge===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let fe=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,te=[];for(let _e=0;_e<6;_e++)!fe&&!N?te[_e]=w(M.image[_e],!0,s.maxCubemapSize):te[_e]=N?M.image[_e].image:M.image[_e],te[_e]=Ne(M,te[_e]);let Z=te[0],de=r.convert(M.format,M.colorSpace),le=r.convert(M.type),he=T(M.internalFormat,de,le,M.normalized,M.colorSpace),Ie=M.isVideoTexture!==!0,Je=Ae.__version===void 0||re===!0,ae=ie.dataReady,De=_(M,Z);st(n.TEXTURE_CUBE_MAP,M);let Xe;if(M.isDepthTexture){if(he=v(M.format===Ss,M.type),Je)if(Ie)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,he,Z.width,Z.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,Z.width,Z.height,0,de,le,null)}else if(fe){Ie&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,he,Z.width,Z.height);for(let _e=0;_e<6;_e++){Xe=te[_e].mipmaps;for(let mt=0;mt<Xe.length;mt++){let dn=Xe[mt];M.format!==Mi?de!==null?Ie?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt,0,0,dn.width,dn.height,de,dn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt,he,dn.width,dn.height,0,dn.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt,0,0,dn.width,dn.height,de,le,dn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt,he,dn.width,dn.height,0,de,le,dn.data)}}}else{if(Xe=M.mipmaps,Ie&&Je){Xe.length>0&&De++;let _e=Ge(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,he,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(N){Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,te[_e].width,te[_e].height,de,le,te[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,te[_e].width,te[_e].height,0,de,le,te[_e].data);for(let mt=0;mt<Xe.length;mt++){let Ws=Xe[mt].image[_e].image;Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt+1,0,0,Ws.width,Ws.height,de,le,Ws.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt+1,he,Ws.width,Ws.height,0,de,le,Ws.data)}}else{Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,de,le,te[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,de,le,te[_e]);for(let mt=0;mt<Xe.length;mt++){let dn=Xe[mt];Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt+1,0,0,de,le,dn.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt+1,he,de,le,dn.image[_e])}}}E(M)&&M.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Ae.__version=ie.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function Mt(D,M,W,re,ie,Ae){let ge=r.convert(W.format,W.colorSpace),$=r.convert(W.type),ee=T(W.internalFormat,ge,$,W.normalized,W.colorSpace),fe=i.get(M),N=i.get(W);if(N.__renderTarget=M,!fe.__hasExternalTextures){let te=Math.max(1,M.width>>Ae),Z=Math.max(1,M.height>>Ae);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,Ae,ee,te,Z,M.depth,0,ge,$,null):t.texImage2D(ie,Ae,ee,te,Z,0,ge,$,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),pe(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ie,N.__webglTexture,0,dt(M)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ie,N.__webglTexture,Ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ri(D,M,W){if(n.bindRenderbuffer(n.RENDERBUFFER,D),M.depthBuffer){let re=M.depthTexture,ie=re&&re.isDepthTexture?re.type:null,Ae=v(M.stencilBuffer,ie),ge=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(M),Ae,M.width,M.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(M),Ae,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,D)}else{let re=M.textures;for(let ie=0;ie<re.length;ie++){let Ae=re[ie],ge=r.convert(Ae.format,Ae.colorSpace),$=r.convert(Ae.type),ee=T(Ae.internalFormat,ge,$,Ae.normalized,Ae.colorSpace);pe(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(M),ee,M.width,M.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(M),ee,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ee,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Wt(D,M,W){let re=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(M.depthTexture);ie.__renderTarget=M;let Ae=re?M.depthTexture.image[0]:M.depthTexture.image;(!ie.__webglTexture||Ae.width!==M.width||Ae.height!==M.height)&&(Ae.width=M.width,Ae.height=M.height,M.depthTexture.needsUpdate=!0),re?ye(M.depthTexture,0):ue(M.depthTexture,0);let ge=ie.__webglTexture,$=dt(M),ee=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,fe=M.depthTexture.format===Ss?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===xs)pe(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ee,ge,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,fe,ee,ge,0);else if(M.depthTexture.format===Ss)pe(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ee,ge,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,fe,ee,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Cn(D){let M=i.get(D),W=D.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==D.depthTexture){let re=D.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),re){let ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,re.removeEventListener("dispose",ie)};re.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=re}if(D.depthTexture&&!M.__autoAllocateDepthBuffer)if(W)for(let re=0;re<6;re++)Wt(M.__webglFramebuffer[re],D,re);else D.texture.mipmaps.length>0?Wt(M.__webglFramebuffer[0],D,0):Wt(M.__webglFramebuffer,D,0);else if(W){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]===void 0)M.__webglDepthbuffer[re]=n.createRenderbuffer(),ri(M.__webglDepthbuffer[re],D,!1);else{let ie=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=M.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Ae)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ri(M.__webglDepthbuffer,D,!1);else{let ie=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Yn(D,M,W){let re=i.get(D);M!==void 0&&Mt(re.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Cn(D)}function an(D){let M=D.texture,W=i.get(D),re=i.get(M);D.addEventListener("dispose",R),L(D);let ie=D.textures,Ae=D.isWebGLCubeRenderTarget===!0,ge=ie.length>1;if(ge||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=M.version,o.memory.textures++),Ae){W.__webglFramebuffer=[];for(let $=0;$<6;$++)if(M.mipmaps.length>0){W.__webglFramebuffer[$]=[];for(let ee=0;ee<M.mipmaps.length;ee++)W.__webglFramebuffer[$][ee]=n.createFramebuffer()}else W.__webglFramebuffer[$]=n.createFramebuffer()}else{if(M.mipmaps.length>0){W.__webglFramebuffer=[];for(let $=0;$<M.mipmaps.length;$++)W.__webglFramebuffer[$]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(ge)for(let $=0,ee=ie.length;$<ee;$++){let fe=i.get(ie[$]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&pe(D)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let $=0;$<ie.length;$++){let ee=ie[$];W.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[$]);let fe=r.convert(ee.format,ee.colorSpace),N=r.convert(ee.type),te=T(ee.internalFormat,fe,N,ee.normalized,ee.colorSpace,D.isXRRenderTarget===!0),Z=dt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,te,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,W.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),ri(W.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),st(n.TEXTURE_CUBE_MAP,M);for(let $=0;$<6;$++)if(M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)Mt(W.__webglFramebuffer[$][ee],D,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ee);else Mt(W.__webglFramebuffer[$],D,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);E(M)?b(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let $=0,ee=ie.length;$<ee;$++){let fe=ie[$],N=i.get(fe),te=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(te=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,N.__webglTexture),st(te,fe),Mt(W.__webglFramebuffer,D,fe,n.COLOR_ATTACHMENT0+$,te,0),E(fe)&&b(te)}t.unbindTexture()}else{let $=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&($=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,re.__webglTexture),st($,M),M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)Mt(W.__webglFramebuffer[ee],D,M,n.COLOR_ATTACHMENT0,$,ee);else Mt(W.__webglFramebuffer,D,M,n.COLOR_ATTACHMENT0,$,0);E(M)?b($):M.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Cn(D)}function k(D){let M=D.textures;for(let W=0,re=M.length;W<re;W++){let ie=M[W];if(E(ie)&&ie.mipmapsAutoUpdate===!0){let Ae=B(D),ge=i.get(ie).__webglTexture;t.bindTexture(Ae,ge),b(Ae),t.unbindTexture()}}}let zn=[];function xt(D){if(D.samples>0){if(pe(D)===!1){let M=D.textures,W=D.width,re=D.height,ie=n.COLOR_BUFFER_BIT,Ae=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(D),$=M.length>1;if($)for(let fe=0;fe<M.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let fe=0;fe<M.length;fe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let N=i.get(M[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,W,re,0,0,W,re,ie,n.NEAREST),l===!0&&(zn.length=0,zn.push(n.COLOR_ATTACHMENT0+fe),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&zn.push(Ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let fe=0;fe<M.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let N=i.get(M[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let M=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function dt(D){return Math.min(s.maxSamples,D.samples)}function pe(D){let M=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ln(D){let M=o.render.frame;h.get(D)!==M&&(h.set(D,M),D.update())}function Ne(D,M){let W=D.colorSpace,re=D.format,ie=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==Ga&&W!==Es&&(Ze.getTransfer(W)===At?(re!==Mi||ie!==Zn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",W)),M}function Ge(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=Y,this.getTextureUnits=K,this.setTextureUnits=se,this.setTexture2D=ue,this.setTexture2DArray=be,this.setTexture3D=Le,this.setTextureCube=ye,this.rebindTextures=Yn,this.setupRenderTarget=an,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Cn,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=pe,this.dispose=H}function HM(n,e){function t(i,s=Es){let r,o=Ze.getTransfer(s);if(i===Zn)return n.UNSIGNED_BYTE;if(i===_A)return n.UNSIGNED_SHORT_4_4_4_4;if(i===MA)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Sf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ef)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mf)return n.BYTE;if(i===bf)return n.SHORT;if(i===Ho)return n.UNSIGNED_SHORT;if(i===wA)return n.INT;if(i===zi)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===cn)return n.HALF_FLOAT;if(i===Tf)return n.ALPHA;if(i===Cf)return n.RGB;if(i===Mi)return n.RGBA;if(i===xs)return n.DEPTH_COMPONENT;if(i===Ss)return n.DEPTH_STENCIL;if(i===bA)return n.RED;if(i===SA)return n.RED_INTEGER;if(i===rr)return n.RG;if(i===EA)return n.RG_INTEGER;if(i===TA)return n.RGBA_INTEGER;if(i===yl||i===wl||i===_l||i===Ml)if(o===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===yl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===yl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_l)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ml)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===CA||i===PA||i===BA||i===RA)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===CA)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===PA)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===BA)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===RA)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===IA||i===DA||i===LA||i===FA||i===UA||i===bl||i===NA)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===IA||i===DA)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===LA)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===FA)return r.COMPRESSED_R11_EAC;if(i===UA)return r.COMPRESSED_SIGNED_R11_EAC;if(i===bl)return r.COMPRESSED_RG11_EAC;if(i===NA)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===OA||i===kA||i===zA||i===HA||i===GA||i===VA||i===QA||i===WA||i===XA||i===YA||i===qA||i===JA||i===KA||i===ZA)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===OA)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kA)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zA)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===HA)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===GA)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===VA)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===QA)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===WA)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===XA)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===YA)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qA)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===JA)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===KA)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ZA)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jA||i===$A||i===eh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===jA)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$A)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===th||i===nh||i===Sl||i===ih)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===th)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function WM(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Of(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,E,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),A(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&f(m,d,b)):d.isMeshMatcapMaterial?(r(m,d),p(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),g(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,w,E):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===xn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===xn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let w=e.get(d),E=w.envMap,b=w.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(QM.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(W0),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,w,E){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=E*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function A(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,w){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===xn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){let w=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function XM(n,e,t,i){let s={},r={};function o(w,E){let b=E.program;i.uniformBlockBinding(w,b,s[w.id])}function a(w,E){let b=s[w.id];b===void 0&&(p(w),b=l(w),s[w.id]=b,w.addEventListener("dispose",m));let B=E.program;i.updateUBOMapping(w,B);let T=e.render.frame;r[w.id]!==T&&(c(w),r[w.id]=T)}function l(w){let E=n.createBuffer(),b=w.__size,B=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,b,B),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(w){let E=s[w.id],b=w.uniforms,B=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let T=0,v=b.length;T<v;T++){let _=b[T];if(Array.isArray(_))for(let L=0,y=_.length;L<y;L++)h(_[L],T,L,B);else h(_,T,0,B)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(w,E,b,B){if(u(w,E,b,B)===!0){let T=w.__offset,v=w.value;if(Array.isArray(v)){let _=0;for(let L=0;L<v.length;L++){let y=v[L],P=g(y,!0);A(y,w.__data,_),_+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else A(v,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,w.__data)}}function A(w,E,b){typeof w=="number"||typeof w=="boolean"?E[b]=w:w.isMatrix3?(E[b]=w.elements[0],E[b+1]=w.elements[1],E[b+2]=w.elements[2],E[b+3]=0,E[b+4]=w.elements[3],E[b+5]=w.elements[4],E[b+6]=w.elements[5],E[b+7]=0,E[b+8]=w.elements[6],E[b+9]=w.elements[7],E[b+10]=w.elements[8],E[b+11]=0):ArrayBuffer.isView(w)?E.set(w.subarray(0,E.length-b),b):w.toArray(E,b)}function u(w,E,b,B){let T=w.value,v=E+"_"+b;if(Array.isArray(T)){B[v]===void 0&&(B[v]=[]);let _=B[v],L=!1;for(let y=0;y<T.length;y++)f(T[y],_,y)===!0&&(L=!0);return L}return f(T,B,v)}function f(w,E,b){if(E[b]===void 0)return typeof w=="number"||typeof w=="boolean"?E[b]=w:ArrayBuffer.isView(w)?E[b]=w.slice():E[b]=w.clone(),!0;{let B=E[b];if(typeof w=="number"||typeof w=="boolean"){if(B!==w)return E[b]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(B.equals(w)===!1)return B.copy(w),!0}}return!1}function p(w){let E=w.uniforms,b=0,B=16;for(let v=0,_=E.length;v<_;v++){let L=Array.isArray(E[v])?E[v]:[E[v]];for(let y=0,P=L.length;y<P;y++){let R=L[y],U=Array.isArray(R.value)?R.value:[R.value],I=Array.isArray(E[v])||Array.isArray(R.value),H=b;for(let G=0,q=U.length;G<q;G++){let z=U[G],Y=g(z,I),K=b%B,se=K%Y.boundary,Be=K+se;b+=se,Be!==0&&B-Be<Y.storage&&(b+=B-Be),G===0&&(H=b),b+=Y.storage}let Q=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new Q((b-H)/Float32Array.BYTES_PER_ELEMENT),R.__offset=H}}let T=b%B;return T>0&&(b+=B-T),w.__size=b,w.__cache={},this}function g(w,E){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=16,b.storage=48):w.isMatrix4?(b.boundary=16,b.storage=64):w.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(b.boundary=16,b.storage=w.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",w),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(w){let E=w.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function d(){for(let w in s)n.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:d}}function qM(){return $i===null&&($i=new Lo(YM,16,16,rr,cn),$i.name="DFG_LUT",$i.minFilter=Vn,$i.magFilter=Vn,$i.wrapS=Ji,$i.wrapT=Ji,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var h1,u1,f1,d1,p1,m1,g1,v1,x1,y1,w1,_1,M1,b1,S1,E1,T1,C1,P1,B1,R1,I1,D1,L1,F1,U1,N1,O1,k1,z1,H1,G1,V1,Q1,W1,X1,Y1,q1,J1,K1,Z1,j1,$1,ey,ty,ny,iy,sy,ry,oy,ay,ly,cy,Ay,hy,uy,fy,dy,py,my,gy,vy,xy,yy,wy,_y,My,by,Sy,Ey,Ty,Cy,Py,By,Ry,Iy,Dy,Ly,Fy,Uy,Ny,Oy,ky,zy,Hy,Gy,Vy,Qy,Wy,Xy,Yy,qy,Jy,Ky,Zy,jy,$y,ew,tw,nw,iw,sw,rw,ow,aw,lw,cw,Aw,hw,uw,fw,dw,pw,mw,gw,vw,xw,yw,ww,_w,Mw,bw,Sw,Ew,Tw,Cw,Pw,Bw,Rw,Iw,Dw,Lw,Fw,Uw,Nw,Ow,kw,zw,Hw,Gw,Vw,Ke,we,es,oh,Qw,U0,Cl,d0,Kw,Zw,N0,O0,jw,$w,e_,Qo,h_,k0,z0,H0,G0,V0,Q0,v0,x0,y0,w0,_0,Kf,Zf,jf,qf,Vo,eM,tM,S0,rM,ah,hM,fM,pM,gM,xM,_M,ed,td,BM,LM,FM,UM,NM,L0,El,Jf,GM,VM,nd,id,QM,W0,YM,$i,lh,yn=ct(()=>{Yf();Yf();h1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,f1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,v1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,y1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,b1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,S1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,R1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,I1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,D1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,L1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,F1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,U1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z1="gl_FragColor = linearToOutputTexel( gl_FragColor );",H1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,V1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Q1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,W1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Y1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,j1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ey=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ty=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,ny=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,iy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ry=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ay=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ly=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,cy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ay=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,fy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,my=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,yy=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_y=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,My=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,by=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ey=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Py=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,By=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ly=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ny=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Oy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ky=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,zy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Yy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,qy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Jy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ky=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,jy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$y=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ew=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iw=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,sw=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,rw=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ow=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,aw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,cw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Aw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hw=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fw=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gw=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vw=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,xw=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,yw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ww=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_w=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mw=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Sw=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ew=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tw=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cw=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Pw=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bw=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Rw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Iw=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lw=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Fw=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uw=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ow=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,kw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zw=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hw=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gw=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:h1,alphahash_pars_fragment:u1,alphamap_fragment:f1,alphamap_pars_fragment:d1,alphatest_fragment:p1,alphatest_pars_fragment:m1,aomap_fragment:g1,aomap_pars_fragment:v1,batching_pars_vertex:x1,batching_vertex:y1,begin_vertex:w1,beginnormal_vertex:_1,bsdfs:M1,iridescence_fragment:b1,bumpmap_pars_fragment:S1,clipping_planes_fragment:E1,clipping_planes_pars_fragment:T1,clipping_planes_pars_vertex:C1,clipping_planes_vertex:P1,color_fragment:B1,color_pars_fragment:R1,color_pars_vertex:I1,color_vertex:D1,common:L1,defaultnormal_vertex:F1,displacementmap_pars_vertex:U1,displacementmap_vertex:N1,emissivemap_fragment:O1,emissivemap_pars_fragment:k1,colorspace_fragment:z1,colorspace_pars_fragment:H1,envmap_fragment:G1,envmap_common_pars_fragment:V1,envmap_pars_fragment:Q1,envmap_pars_vertex:W1,envmap_physical_pars_fragment:ny,envmap_vertex:X1,fog_vertex:Y1,fog_pars_vertex:q1,fog_fragment:J1,fog_pars_fragment:K1,gradientmap_pars_fragment:Z1,lightmap_pars_fragment:j1,lights_lambert_fragment:$1,lights_lambert_pars_fragment:ey,lights_pars_begin:ty,lights_toon_fragment:iy,lights_toon_pars_fragment:sy,lights_phong_fragment:ry,lights_phong_pars_fragment:oy,lights_physical_fragment:ay,lights_physical_pars_fragment:ly,lights_fragment_begin:cy,lights_fragment_maps:Ay,lights_fragment_end:hy,lightprobes_pars_fragment:uy,logdepthbuf_fragment:fy,logdepthbuf_pars_fragment:dy,logdepthbuf_pars_vertex:py,logdepthbuf_vertex:my,map_fragment:gy,map_pars_fragment:vy,map_particle_fragment:xy,map_particle_pars_fragment:yy,metalnessmap_fragment:wy,metalnessmap_pars_fragment:_y,morphinstance_vertex:My,morphcolor_vertex:by,morphnormal_vertex:Sy,morphtarget_pars_vertex:Ey,morphtarget_vertex:Ty,normal_fragment_begin:Cy,normal_fragment_maps:Py,normal_pars_fragment:By,normal_pars_vertex:Ry,normal_vertex:Iy,normalmap_pars_fragment:Dy,clearcoat_normal_fragment_begin:Ly,clearcoat_normal_fragment_maps:Fy,clearcoat_pars_fragment:Uy,iridescence_pars_fragment:Ny,opaque_fragment:Oy,packing:ky,premultiplied_alpha_fragment:zy,project_vertex:Hy,dithering_fragment:Gy,dithering_pars_fragment:Vy,roughnessmap_fragment:Qy,roughnessmap_pars_fragment:Wy,shadowmap_pars_fragment:Xy,shadowmap_pars_vertex:Yy,shadowmap_vertex:qy,shadowmask_pars_fragment:Jy,skinbase_vertex:Ky,skinning_pars_vertex:Zy,skinning_vertex:jy,skinnormal_vertex:$y,specularmap_fragment:ew,specularmap_pars_fragment:tw,tonemapping_fragment:nw,tonemapping_pars_fragment:iw,transmission_fragment:sw,transmission_pars_fragment:rw,uv_pars_fragment:ow,uv_pars_vertex:aw,uv_vertex:lw,worldpos_vertex:cw,background_vert:Aw,background_frag:hw,backgroundCube_vert:uw,backgroundCube_frag:fw,cube_vert:dw,cube_frag:pw,depth_vert:mw,depth_frag:gw,distance_vert:vw,distance_frag:xw,equirect_vert:yw,equirect_frag:ww,linedashed_vert:_w,linedashed_frag:Mw,meshbasic_vert:bw,meshbasic_frag:Sw,meshlambert_vert:Ew,meshlambert_frag:Tw,meshmatcap_vert:Cw,meshmatcap_frag:Pw,meshnormal_vert:Bw,meshnormal_frag:Rw,meshphong_vert:Iw,meshphong_frag:Dw,meshphysical_vert:Lw,meshphysical_frag:Fw,meshtoon_vert:Uw,meshtoon_frag:Nw,points_vert:Ow,points_frag:kw,shadow_vert:zw,shadow_frag:Hw,sprite_vert:Gw,sprite_frag:Vw},we={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},es={basic:{uniforms:Ln([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Ln([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ce(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Ln([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Ln([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Ln([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ce(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Ln([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Ln([we.points,we.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Ln([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Ln([we.common,we.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Ln([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Ln([we.sprite,we.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Ln([we.common,we.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Ln([we.lights,we.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};es.physical={uniforms:Ln([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};oh={r:0,b:0,g:0},Qw=new ke,U0=new ze;U0.set(-1,0,0,0,1,0,0,0,1);Cl=class extends Ht{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new el(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new bn(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Ms});r.uniforms.tEquirect.value=t;let o=new Re(s,r),a=t.minFilter;return t.minFilter===ui&&(t.minFilter=Vn),new No(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},d0=256,Kw=3,Zw=20,N0=256,O0=16,jw=3,$w=new F,e_=new ce,Qo=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new No(1,10,null),this._boxMesh=new Re(new bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=$w}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let A=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(e_));let m=new No(i,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=A,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=g0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=m0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(d0,Ff(e))}_fromTexture(e,t){e.mapping===Nr||e.mapping===zo?this._setSize(e.image.length===0?d0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=p0(e,!1,!1),i=Math.log2(e)-Kw;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=p0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Nr||e.mapping===zo?(this._cubemapMaterial===null&&(this._cubemapMaterial=g0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=m0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=t_(),this._integrationMaterial=n_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/O0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-jw)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(N0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=i_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};h_={[fl]:"LINEAR_TONE_MAPPING",[dl]:"REINHARD_TONE_MAPPING",[pl]:"CINEON_TONE_MAPPING",[ml]:"ACES_FILMIC_TONE_MAPPING",[vl]:"AGX_TONE_MAPPING",[Ur]:"NEUTRAL_TONE_MAPPING",[gl]:"CUSTOM_TONE_MAPPING"};k0=new Mn,z0=new ys(1,1),H0=new tl(1),G0=new Xa,V0=new eA,Q0=new el,v0=[],x0=[],y0=new Float32Array(16),w0=new Float32Array(9),_0=new Float32Array(4);Kf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=I_(t.type)}},Zf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j_(t.type)}},jf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},qf=/(\w+)(\])?(\[|\.)?/g;Vo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);$_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};eM=37297,tM=0;S0=new ze;rM={[fl]:"Linear",[dl]:"Reinhard",[pl]:"Cineon",[ml]:"ACESFilmic",[vl]:"AgX",[Ur]:"Neutral",[gl]:"Custom"};ah=new F;hM=/^[ \t]*#include +<([\w\d./]+)>/gm;fM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;pM={[Lr]:"SHADOWMAP_TYPE_PCF",[Oo]:"SHADOWMAP_TYPE_VSM"};gM={[zo]:"ENVMAP_MODE_REFRACTION"};xM={[ul]:"ENVMAP_BLENDING_MULTIPLY",[qm]:"ENVMAP_BLENDING_MIX",[Jm]:"ENVMAP_BLENDING_ADD"};_M=0,ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new td(e),t.set(e,i)),i}},td=class{constructor(e){this.id=_M++,this.code=e,this.usedTimes=0}};BM=0;LM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,FM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,UM=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],NM=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],L0=new ke,El=new F,Jf=new F;GM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new nl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new yt({vertexShader:GM,fragmentShader:VM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Re(new Jt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},id=class extends Ki{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,A=null,u=null,f=null,p=null,g=typeof XRWebGLBinding<"u",m=new nd,d={},w=t.getContextAttributes(),E=null,b=null,B=[],T=[],v=new Ee,_=null,L=null,y=new gn;y.viewport=new gt;let P=new gn;P.viewport=new gt;let R=[y,P],U=new mA,I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ue=B[j];return ue===void 0&&(ue=new Bo,B[j]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(j){let ue=B[j];return ue===void 0&&(ue=new Bo,B[j]=ue),ue.getGripSpace()},this.getHand=function(j){let ue=B[j];return ue===void 0&&(ue=new Bo,B[j]=ue),ue.getHandSpace()};function Q(j){let ue=T.indexOf(j.inputSource);if(ue===-1)return;let be=B[ue];be!==void 0&&(be.update(j.inputSource,j.frame,c||o),be.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",q);for(let j=0;j<B.length;j++){let ue=T[j];ue!==null&&(T[j]=null,B[j].disconnect(ue))}I=null,H=null,m.reset();for(let j in d)delete d[j];if(e.setRenderTarget(E),f=null,u=null,A=null,s=null,b=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(v.width,v.height,!1),L!==null){let j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return A===null&&g&&(A=new XRWebGLBinding(s,t)),A},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",q),w.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Le=null,ye=null;w.depth&&(ye=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=w.stencil?Ss:xs,Le=w.stencil?Or:zi);let He={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};A=this.getBinding(),u=A.createProjectionLayer(He),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Ht(u.textureWidth,u.textureHeight,{format:Mi,type:Zn,depthTexture:new ys(u.textureWidth,u.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let be={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ht(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(j){for(let ue=0;ue<j.removed.length;ue++){let be=j.removed[ue],Le=T.indexOf(be);Le>=0&&(T[Le]=null,B[Le].disconnect(be))}for(let ue=0;ue<j.added.length;ue++){let be=j.added[ue],Le=T.indexOf(be);if(Le===-1){for(let He=0;He<B.length;He++)if(He>=T.length){T.push(be),Le=He;break}else if(T[He]===null){T[He]=be,Le=He;break}if(Le===-1)break}let ye=B[Le];ye&&ye.connect(be)}}function z(j,ue){ue===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ue.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ue=j.near,be=j.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(be=m.depthFar)),U.near=P.near=y.near=ue,U.far=P.far=y.far=be,(I!==U.near||H!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),I=U.near,H=U.far),U.layers.mask=j.layers.mask|6,y.layers.mask=U.layers.mask&-5,P.layers.mask=U.layers.mask&-3;let Le=j.parent,ye=U.cameras;z(U,Le);for(let He=0;He<ye.length;He++)z(ye[He],Le);U.projectionMatrix.copy(y.projectionMatrix),U.projectionMatrixInverse.copy(y.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),Y(j,U,Le)};function Y(j,ue,be){be===null?j.matrix.copy(ue.matrixWorld):(j.matrix.copy(be.matrixWorld),j.matrix.invert(),j.matrix.multiply(ue.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ue.projectionMatrix),j.projectionMatrixInverse.copy(ue.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Co*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(j){return d[j]};let K=null;function se(j,ue){if(h=ue.getViewerPose(c||o),p=ue,h!==null){let be=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Le=!1;be.length!==U.cameras.length&&(U.cameras.length=0,Le=!0);for(let Ue=0;Ue<be.length;Ue++){let st=be[Ue],pt=null;if(f!==null)pt=f.getViewport(st);else{let on=A.getViewSubImage(u,st);pt=on.viewport,Ue===0&&(e.setRenderTargetTextures(b,on.colorTexture,on.depthStencilTexture),e.setRenderTarget(b))}let qe=R[Ue];qe===void 0&&(qe=new gn,qe.layers.enable(Ue),qe.viewport=new gt,R[Ue]=qe),qe.matrix.fromArray(st.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(st.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(pt.x,pt.y,pt.width,pt.height),Ue===0&&(U.matrix.copy(qe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Le===!0&&U.cameras.push(qe)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){A=i.getBinding();let Ue=A.getDepthInformation(be[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,s.renderState)}if(ye&&ye.includes("camera-access")&&g){e.state.unbindTexture(),A=i.getBinding();for(let Ue=0;Ue<be.length;Ue++){let st=be[Ue].camera;if(st){let pt=d[st];pt||(pt=new nl,d[st]=pt);let qe=A.getCameraImage(st);pt.sourceTexture=qe}}}}for(let be=0;be<B.length;be++){let Le=T[be],ye=B[be];Le!==null&&ye!==void 0&&ye.update(Le,ue,c||o)}K&&K(j,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),p=null}let Be=new F0;Be.setAnimationLoop(se),this.setAnimationLoop=function(j){K=j},this.dispose=function(){}}},QM=new ke,W0=new ze;W0.set(-1,0,0,0,1,0,0,0,1);YM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;lh=class{constructor(e={}){let{canvas:t=o0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:A=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Zn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=f,m=new Set([TA,EA,SA]),d=new Set([Zn,zi,Ho,Or,_A,MA]),w=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},B=null,T=null,v=[],_=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,P=!1,R=null,U=null,I=null,H=null;this._outputColorSpace=zt;let Q=0,G=0,q=null,z=-1,Y=null,K=new gt,se=new gt,Be=null,j=new ce(0),ue=0,be=t.width,Le=t.height,ye=1,He=null,Ot=null,Ue=new gt(0,0,be,Le),st=new gt(0,0,be,Le),pt=!1,qe=new er,on=new tA,kt=!1,Tn=!1,Mt=new ke,ri=new F,Wt=new gt,Cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yn=!1;function an(){return q===null?ye:1}let k=i;function zn(S,O){return t.getContext(S,O)}let xt,dt,pe,ln,Ne,Ge,D,M,W,re,ie,Ae,ge,$,ee,fe,N,te,Z,de,le,he,Ie;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:A};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),k===null){let O="webgl2";if(k=zn(O,S),k===null)throw zn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(S){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Oe("WebGLRenderer: "+S.message),S}function Je(){xt=new r_(k),xt.init(),le=new HM(k,xt),dt=new qw(k,xt,e,le),pe=new kM(k,xt),dt.reversedDepthBuffer&&u&&pe.buffers.depth.setReversed(!0),U=k.createFramebuffer(),I=k.createFramebuffer(),H=k.createFramebuffer(),ln=new l_(k),Ne=new SM,Ge=new zM(k,xt,pe,Ne,dt,le,ln),D=new s_(y),M=new A1(k),he=new Xw(k,M),W=new o_(k,M,ln,he),re=new A_(k,W,M,he,ln),te=new c_(k,dt,Ge),ee=new Jw(Ne),ie=new bM(y,D,xt,dt,he,ee),Ae=new WM(y,Ne),ge=new TM,$=new DM(xt),N=new Ww(y,D,pe,re,p,l),fe=new OM(y,re,dt),Ie=new XM(k,ln,dt,pe),Z=new Yw(k,xt,ln),de=new a_(k,xt,ln),ln.programs=ie.programs,y.capabilities=dt,y.extensions=xt,y.properties=Ne,y.renderLists=ge,y.shadowMap=fe,y.state=pe,y.info=ln}g!==Zn&&(L=new u_(g,t.width,t.height,a,s,r));let ae=new id(y,k);this.xr=ae,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let S=xt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=xt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(S){S!==void 0&&(ye=S,this.setSize(be,Le,!1))},this.getSize=function(S){return S.set(be,Le)},this.setSize=function(S,O,J=!0){if(ae.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}be=S,Le=O,t.width=Math.floor(S*ye),t.height=Math.floor(O*ye),J===!0&&(t.style.width=S+"px",t.style.height=O+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(be*ye,Le*ye).floor()},this.setDrawingBufferSize=function(S,O,J){be=S,Le=O,ye=J,t.width=Math.floor(S*J),t.height=Math.floor(O*J),this.setViewport(0,0,S,O)},this.setEffects=function(S){if(g===Zn){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let O=0;O<S.length;O++)if(S[O].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(K)},this.getViewport=function(S){return S.copy(Ue)},this.setViewport=function(S,O,J,V){S.isVector4?Ue.set(S.x,S.y,S.z,S.w):Ue.set(S,O,J,V),pe.viewport(K.copy(Ue).multiplyScalar(an()).round())},this.getScissor=function(S){return S.copy(st)},this.setScissor=function(S,O,J,V){S.isVector4?st.set(S.x,S.y,S.z,S.w):st.set(S,O,J,V),pe.scissor(se.copy(st).multiplyScalar(an()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(S){pe.setScissorTest(pt=S)},this.setOpaqueSort=function(S){He=S},this.setTransparentSort=function(S){Ot=S},this.getClearColor=function(S){return S.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,J=!0){let V=0;if(S){let X=!1;if(q!==null){let ve=q.texture.format;X=m.has(ve)}if(X){let ve=q.texture.type,Se=d.has(ve),me=N.getClearColor(),Me=N.getClearAlpha(),Pe=me.r,Ve=me.g,$e=me.b;Se?(w[0]=Pe,w[1]=Ve,w[2]=$e,w[3]=Me,k.clearBufferuiv(k.COLOR,0,w)):(E[0]=Pe,E[1]=Ve,E[2]=$e,E[3]=Me,k.clearBufferiv(k.COLOR,0,E))}else V|=k.COLOR_BUFFER_BIT}O&&(V|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),R=S},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),N.dispose(),ge.dispose(),$.dispose(),Ge.dispose(),Ne.dispose(),D.dispose(),re.dispose(),W.dispose(),he.dispose(),Ie.dispose(),ie.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Lp),ae.removeEventListener("sessionend",Fp),br.stop()};function De(S){S.preventDefault(),Wa("WebGLRenderer: Context Lost."),P=!0}function Xe(){Wa("WebGLRenderer: Context Restored."),P=!1;let S=ln.autoReset,O=fe.enabled,J=fe.autoUpdate,V=fe.needsUpdate,X=fe.type;Je(),ln.autoReset=S,fe.enabled=O,fe.autoUpdate=J,fe.needsUpdate=V,fe.type=X}function _e(S){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function mt(S){let O=S.target;O.removeEventListener("dispose",mt),dn(O)}function dn(S){Ws(S),Ne.remove(S)}function Ws(S){let O=Ne.get(S).programs;O!==void 0&&(O.forEach(function(J){ie.releaseProgram(J)}),S.isShaderMaterial&&ie.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,J,V,X,ve){O===null&&(O=Cn);let Se=X.isMesh&&X.matrixWorld.determinantAffine()<0,me=ix(S,O,J,V,X);pe.setMaterial(V,Se);let Me=J.index,Pe=1;if(V.wireframe===!0){if(Me=W.getWireframeAttribute(J),Me===void 0)return;Pe=2}let Ve=J.drawRange,$e=J.attributes.position,Te=Ve.start*Pe,et=(Ve.start+Ve.count)*Pe;ve!==null&&(Te=Math.max(Te,ve.start*Pe),et=Math.min(et,(ve.start+ve.count)*Pe)),Me!==null?(Te=Math.max(Te,0),et=Math.min(et,Me.count)):$e!=null&&(Te=Math.max(Te,0),et=Math.min(et,$e.count));let jt=et-Te;if(jt<0||jt===1/0)return;he.setup(X,V,me,J,Me);let bt,wt=Z;if(Me!==null&&(bt=M.get(Me),wt=de,wt.setIndex(bt)),X.isMesh)V.wireframe===!0?(pe.setLineWidth(V.wireframeLinewidth*an()),wt.setMode(k.LINES)):wt.setMode(k.TRIANGLES);else if(X.isLine){let Pn=V.linewidth;Pn===void 0&&(Pn=1),pe.setLineWidth(Pn*an()),X.isLineSegments?wt.setMode(k.LINES):X.isLineLoop?wt.setMode(k.LINE_LOOP):wt.setMode(k.LINE_STRIP)}else X.isPoints?wt.setMode(k.POINTS):X.isSprite&&wt.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))wt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Pn=X._multiDrawStarts,Ce=X._multiDrawCounts,Hn=X._multiDrawCount,ut=Me?M.get(Me).bytesPerElement:1,Sr=Ne.get(V).currentProgram.getUniforms();for(let Bn=0;Bn<Hn;Bn++)Sr.setValue(k,"_gl_DrawID",Bn),wt.render(Pn[Bn]/ut,Ce[Bn])}else if(X.isInstancedMesh)wt.renderInstances(Te,jt,X.count);else if(J.isInstancedBufferGeometry){let Pn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ce=Math.min(J.instanceCount,Pn);wt.renderInstances(Te,jt,Ce)}else wt.render(Te,jt)};function Dp(S,O,J,V){R!==null&&S.isNodeMaterial&&R.setObject(V,S),kt===!0&&ee.setState(S,J,!1),S.transparent===!0&&S.side===en&&S.forceSinglePass===!1?(S.side=xn,S.needsUpdate=!0,Ta(S,O,V),S.side=sr,S.needsUpdate=!0,Ta(S,O,V),S.side=en):Ta(S,O,V)}this.compile=function(S,O,J=null){J===null&&(J=S),R!==null&&R.renderStart(S,O,J),T=$.get(J),T.init(O),_.push(T),J.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),S!==J&&S.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),R!==null&&R.updateLights(T.state.lightsArray),Tn=this.localClippingEnabled,kt=ee.init(this.clippingPlanes,Tn),kt===!0&&ee.setGlobalState(this.clippingPlanes,O),R!==null&&fe.render(T.state.shadowsArray,J,O);let V=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ve=X.material;if(ve)if(Array.isArray(ve))for(let Se=0;Se<ve.length;Se++){let me=ve[Se];Dp(me,J,O,X),V.add(me)}else Dp(ve,J,O,X),V.add(ve)}),T=_.pop(),R!==null&&R.renderEnd(),V},this.compileAsync=function(S,O,J=null){let V=this.compile(S,O,J);return new Promise(X=>{function ve(){if(V.forEach(function(Se){let Me=Ne.get(Se).currentProgram;(Me===void 0||Me.isReady())&&V.delete(Se)}),V.size===0){X(S);return}setTimeout(ve,10)}xt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Uu=null;function tx(S){Uu&&Uu(S)}function Lp(){br.stop()}function Fp(){br.start()}let br=new F0;br.setAnimationLoop(tx),typeof self<"u"&&br.setContext(self),this.setAnimationLoop=function(S){Uu=S,ae.setAnimationLoop(S),S===null?br.stop():br.start()},ae.addEventListener("sessionstart",Lp),ae.addEventListener("sessionend",Fp),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;R!==null&&R.renderStart(S,O);let J=ae.enabled===!0&&ae.isPresenting===!0,V=L!==null&&(q===null||J)&&L.begin(y,q);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,O,q),T=$.get(S,_.length),T.init(O),T.state.textureUnits=Ge.getTextureUnits(),_.push(T),Mt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?on.setFromArrayCamera(O):qe.setFromProjectionMatrix(Mt,xi,O.reversedDepth),Tn=this.localClippingEnabled,kt=ee.init(this.clippingPlanes,Tn),B=ge.get(S,v.length),B.init(),v.push(B),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Se=y.xr.getDepthSensingMesh();Se!==null&&Nu(Se,O,-1/0,y.sortObjects)}Nu(S,O,0,y.sortObjects),B.finish(),R!==null&&R.updateLights(T.state.lightsArray),y.sortObjects===!0&&B.sort(He,Ot),Yn=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Yn&&N.addToRenderList(B,S),this.info.autoReset===!0&&this.info.reset(),kt===!0&&ee.beginShadows();let X=T.state.shadowsArray;if(fe.render(X,S,O),kt===!0&&ee.endShadows(),(V&&L.hasRenderPass())===!1){let Se=B.opaque,me=B.transmissive;if(T.setupLights(),O.isArrayCamera){let Me=O.cameras;if(me.length>0)for(let Pe=0,Ve=Me.length;Pe<Ve;Pe++){let $e=Me[Pe];Np(Se,me,S,$e)}Yn&&N.render(S);for(let Pe=0,Ve=Me.length;Pe<Ve;Pe++){let $e=Me[Pe];Up(B,S,$e,$e.viewport)}}else me.length>0&&Np(Se,me,S,O),Yn&&N.render(S),Up(B,S,O)}q!==null&&G===0&&(Ge.updateMultisampleRenderTarget(q),Ge.updateRenderTargetMipmap(q)),V&&L.end(y),S.isScene===!0&&S.onAfterRender(y,S,O),he.resetDefaultState(),z=-1,Y=null,_.pop(),_.length>0?(T=_[_.length-1],Ge.setTextureUnits(T.state.textureUnits),kt===!0&&ee.setGlobalState(y.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?B=v[v.length-1]:B=null,R!==null&&R.renderEnd()};function Nu(S,O,J,V){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)J=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Se=O.isArrayCamera?on:qe;if(!S.frustumCulled||S.intersectsFrustum(Se)){V&&Wt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Mt);let me=re.update(S),Me=S.material;Me.visible&&B.push(S,me,Me,J,Wt.z,null,O)}}else if(S.isMesh||S.isLine||S.isPoints){let Se=O.isArrayCamera?on:qe;if(!S.frustumCulled||S.intersectsFrustum(Se)){let me=re.update(S),Me=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Wt.copy(S.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Wt.copy(me.boundingSphere.center)),Wt.applyMatrix4(S.matrixWorld).applyMatrix4(Mt)),Array.isArray(Me)){let Pe=me.groups;for(let Ve=0,$e=Pe.length;Ve<$e;Ve++){let Te=Pe[Ve],et=Me[Te.materialIndex];et&&et.visible&&B.push(S,me,et,J,Wt.z,Te,O)}}else Me.visible&&B.push(S,me,Me,J,Wt.z,null,O)}}}let ve=S.children;for(let Se=0,me=ve.length;Se<me;Se++)Nu(ve[Se],O,J,V)}function Up(S,O,J,V){let{opaque:X,transmissive:ve,transparent:Se}=S;T.setupLightsView(J),kt===!0&&ee.setGlobalState(y.clippingPlanes,J),V&&pe.viewport(K.copy(V)),X.length>0&&uc(X,O,J),ve.length>0&&uc(ve,O,J),Se.length>0&&uc(Se,O,J),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Np(S,O,J,V){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let Te=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new Ht(1,1,{generateMipmaps:!0,type:Te?cn:Zn,minFilter:ui,samples:Math.max(4,dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let ve=T.state.transmissionRenderTarget[V.id],Se=V.viewport||K;ve.setSize(Se.z*y.transmissionResolutionScale,Se.w*y.transmissionResolutionScale);let me=y.getRenderTarget(),Me=y.getActiveCubeFace(),Pe=y.getActiveMipmapLevel();y.setRenderTarget(ve),y.getClearColor(j),ue=y.getClearAlpha(),ue<1&&y.setClearColor(16777215,.5),y.clear(),Yn&&N.render(J);let Ve=y.toneMapping;y.toneMapping=ji;let $e=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),kt===!0&&ee.setGlobalState(y.clippingPlanes,V),uc(S,J,V),Ge.updateMultisampleRenderTarget(ve),Ge.updateRenderTargetMipmap(ve),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let et=0,jt=O.length;et<jt;et++){let bt=O[et],{object:wt,geometry:Pn,material:Ce,group:Hn}=bt;if(Ce.side===en&&wt.layers.test(V.layers)){let ut=Ce.side;Ce.side=xn,Ce.needsUpdate=!0,Op(wt,J,V,Pn,Ce,Hn),Ce.side=ut,Ce.needsUpdate=!0,Te=!0}}Te===!0&&(Ge.updateMultisampleRenderTarget(ve),Ge.updateRenderTargetMipmap(ve))}y.setRenderTarget(me,Me,Pe),y.setClearColor(j,ue),$e!==void 0&&(V.viewport=$e),y.toneMapping=Ve}function uc(S,O,J){let V=O.isScene===!0?O.overrideMaterial:null;for(let X=0,ve=S.length;X<ve;X++){let Se=S[X],{object:me,geometry:Me,group:Pe}=Se,Ve=Se.material;Ve.allowOverride===!0&&V!==null&&(Ve=V),me.layers.test(J.layers)&&Op(me,O,J,Me,Ve,Pe)}}function Op(S,O,J,V,X,ve){R!==null&&X.isNodeMaterial&&R.setObject(S,X),S.onBeforeRender(y,O,J,V,X,ve),S.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(y,O,J,V,S,ve),X.transparent===!0&&X.side===en&&X.forceSinglePass===!1?(X.side=xn,X.needsUpdate=!0,y.renderBufferDirect(J,O,V,X,S,ve),X.side=sr,X.needsUpdate=!0,y.renderBufferDirect(J,O,V,X,S,ve),X.side=en):y.renderBufferDirect(J,O,V,X,S,ve),S.onAfterRender(y,O,J,V,X,ve)}function kp(S){let O=0;for(let J of S)J.texture!==null&&O++;return O}function Ta(S,O,J){O.isScene!==!0&&(O=Cn);let V=Ne.get(S),X=T.state.lights,ve=T.state.shadowsArray,Se=X.state.version,me=ie.getParameters(S,X.state,ve,O,J,T.state.lightProbeGridArray),Me=ie.getProgramCacheKey(me),Pe=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;let Ve=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=D.get(S.envMap||V.environment,Ve),V.envMapRotation=V.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Pe===void 0&&(S.addEventListener("dispose",mt),Pe=new Map,V.programs=Pe,V.programVariants=new Map);let $e=Pe.get(Me);if($e!==void 0){if(V.currentProgram===$e&&V.lightsStateVersion===Se)return Hp(S,me),$e}else me.uniforms=ie.getUniforms(S),R!==null&&S.isNodeMaterial&&R.build(S,J,me),S.onBeforeCompile(me,y),$e=ie.acquireProgram(me,Me),Pe.set(Me,$e),V.uniforms=me.uniforms;let Te=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Te.clippingPlanes=ee.uniform),Hp(S,me),V.needsLights=rx(S),V.lightsStateVersion=Se,V.needsLights&&(Te.ambientLightColor.value=X.state.ambient,Te.lightProbe.value=X.state.probe,Te.sunLights.value=X.state.sun,Te.sunLightShadows.value=X.state.sunShadow,Te.directionalLights.value=X.state.directional,Te.directionalLightShadows.value=X.state.directionalShadow,Te.spotLights.value=X.state.spot,Te.spotLightShadows.value=X.state.spotShadow,Te.rectAreaLights.value=X.state.rectArea,Te.ltc_1.value=X.state.rectAreaLTC1,Te.ltc_2.value=X.state.rectAreaLTC2,Te.pointLights.value=X.state.point,Te.pointLightShadows.value=X.state.pointShadow,Te.hemisphereLights.value=X.state.hemi,Te.sunShadowMatrix.value=X.state.sunShadowMatrix,Te.sunShadowCascade.value=X.state.sunShadowCascade,Te.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Te.spotLightMatrix.value=X.state.spotLightMatrix,Te.spotLightMap.value=X.state.spotLightMap,Te.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=kp(T.state.lightProbeGridArray),V.currentProgram=$e,V.uniformsList=null,$e}function nx(S,O,J,V,X){let ve=Ne.get(S),Se=ve.currentProgram.id+","+V+","+X,me=ve.programVariants.get(Se);return me===void 0?(me=Ta(S,O,J),ve.programVariants.set(Se,me)):(ve.currentProgram=me,ve.uniformsList=null,ve.outputColorSpace=V,ve.toneMapping=X),me}function zp(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=Vo.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Hp(S,O){let J=Ne.get(S);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function ix(S,O,J,V,X){O.isScene!==!0&&(O=Cn),Ge.resetTextureUnits();let ve=O.fog,Se=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,me=q===null?y.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ze.workingColorSpace,Me=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Pe=D.get(V.envMap||Se,Me),Ve=V.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,$e=!!J.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Te=!!J.morphAttributes.position,et=!!J.morphAttributes.normal,jt=!!J.morphAttributes.color,bt=ji;V.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(bt=y.toneMapping);let wt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Pn=wt!==void 0?wt.length:0,Ce=Ne.get(V),Hn=T.state.lights;if(kt===!0&&(Tn===!0||S!==Y)){let Ft=S===Y&&V.id===z;ee.setState(V,S,Ft)}let ut=!1,Sr=!1;V.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Hn.state.version||X.isBatchedMesh&&Ce.batching===!1||!X.isBatchedMesh&&Ce.batching===!0||X.isBatchedMesh&&Ce.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ce.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ce.instancing===!1||!X.isInstancedMesh&&Ce.instancing===!0||X.isSkinnedMesh&&Ce.skinning===!1||!X.isSkinnedMesh&&Ce.skinning===!0||X.isInstancedMesh&&Ce.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ce.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ce.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ce.instancingMorph===!1&&X.morphTexture!==null||Ce.envMap!==Pe||V.fog===!0&&Ce.fog!==ve||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ee.numPlanes||Ce.numIntersection!==ee.numIntersection)||Ce.vertexAlphas!==Ve||Ce.vertexTangents!==$e||Ce.morphTargets!==Te||Ce.morphNormals!==et||Ce.morphColors!==jt||Ce.morphTargetsCount!==Pn||Ce.numLightProbeGrids!==kp(T.state.lightProbeGridArray)?ut=!0:(Ce.outputColorSpace!==me||Ce.toneMapping!==bt)&&(Sr=!0):(ut=!0,Ce.__version=V.version);let Bn=Ce.currentProgram;(ut===!0||Sr===!0)&&(Bn=Sr===!0?nx(V,O,X,me,bt):Ta(V,O,X),R&&V.isNodeMaterial&&R.onUpdateProgram(V,Bn,Ce));let fc=!1,Xs=!1,Er=!1,at=Bn.getUniforms(),_n=Ce.uniforms;if(pe.useProgram(Bn.program)&&(fc=!0,Xs=!0,Er=!0),V.id!==z&&(z=V.id,Xs=!0),fc||Y!==S){pe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),at.setValue(k,"projectionMatrix",S.projectionMatrix),at.setValue(k,"viewMatrix",S.matrixWorldInverse);let pn=at.map.cameraPosition;pn!==void 0&&pn.setValue(k,ri.setFromMatrixPosition(S.matrixWorld)),dt.logarithmicDepthBuffer&&at.setValue(k,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&at.setValue(k,"isOrthographic",S.isOrthographicCamera===!0),Y!==S&&(Y=S,Xs=!0,Er=!0)}if(Ce.needsLights&&(Hn.state.sunShadowMap.length>0&&at.setValue(k,"sunShadowMap",Hn.state.sunShadowMap,Ge),Hn.state.directionalShadowMap.length>0&&at.setValue(k,"directionalShadowMap",Hn.state.directionalShadowMap,Ge),Hn.state.spotShadowMap.length>0&&at.setValue(k,"spotShadowMap",Hn.state.spotShadowMap,Ge),Hn.state.pointShadowMap.length>0&&at.setValue(k,"pointShadowMap",Hn.state.pointShadowMap,Ge)),X.isSkinnedMesh){at.setOptional(k,X,"bindMatrix"),at.setOptional(k,X,"bindMatrixInverse");let Ft=X.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),at.setValue(k,"boneTexture",Ft.boneTexture,Ge))}X.isBatchedMesh&&(at.setOptional(k,X,"batchingTexture"),at.setValue(k,"batchingTexture",X._matricesTexture,Ge),at.setOptional(k,X,"batchingIdTexture"),at.setValue(k,"batchingIdTexture",X._indirectTexture,Ge),at.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&at.setValue(k,"batchingColorTexture",X._colorsTexture,Ge));let Ii=J.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&te.update(X,J,Bn),(Xs||Ce.receiveShadow!==X.receiveShadow)&&(Ce.receiveShadow=X.receiveShadow,at.setValue(k,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(_n.envMapIntensity.value=O.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=qM()),Xs){if(at.setValue(k,"toneMappingExposure",y.toneMappingExposure),Ce.needsLights&&sx(_n,Er),ve&&V.fog===!0&&Ae.refreshFogUniforms(_n,ve),Ae.refreshMaterialUniforms(_n,V,ye,Le,T.state.transmissionRenderTarget[S.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let Ft=b,pn=0;for(let hs of T.state.lightProbeGridArray)hs.texture!==null&&(Ft.textures[pn]=hs.texture,Ft.min[pn]=hs.boundingBox.min,Ft.max[pn]=hs.boundingBox.max,Ft.resolution[pn]=hs.resolution,pn++);for(let hs in Ft)Ft[hs].length=pn;_n.probesSH.value=Ft.textures,_n.probesMin.value=Ft.min,_n.probesMax.value=Ft.max,_n.probesResolution.value=Ft.resolution}Vo.upload(k,zp(Ce),_n,Ge)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Vo.upload(k,zp(Ce),_n,Ge),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&at.setValue(k,"center",X.center),at.setValue(k,"modelViewMatrix",X.modelViewMatrix),at.setValue(k,"normalMatrix",X.normalMatrix),at.setValue(k,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let Ft=V.uniformsGroups;for(let pn=0,hs=Ft.length;pn<hs;pn++){let Vp=Ft[pn];Ie.update(Vp,Bn),Ie.bind(Vp,Bn)}}return Bn}function sx(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.sunLights.needsUpdate=O,S.sunLightShadows.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function rx(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(S,O,J){let V=Ne.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ne.get(S.texture).__webglTexture=O,Ne.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:J,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let J=Ne.get(S);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,J=0){q=S,Q=O,G=J;let V=null,X=!1,ve=!1;if(S){let me=Ne.get(S);if(me.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(k.FRAMEBUFFER,me.__webglFramebuffer),K.copy(S.viewport),se.copy(S.scissor),Be=S.scissorTest,pe.viewport(K),pe.scissor(se),pe.setScissorTest(Be),z=-1;return}else if(me.__webglFramebuffer===void 0)Ge.setupRenderTarget(S);else if(me.__hasExternalTextures)Ge.rebindTextures(S,Ne.get(S.texture).__webglTexture,Ne.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ve=S.depthTexture;if(me.__boundDepthTexture!==Ve){if(Ve!==null&&Ne.has(Ve)&&(S.width!==Ve.image.width||S.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(S)}}let Me=S.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ve=!0);let Pe=Ne.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Pe[O])?V=Pe[O][J]:V=Pe[O],X=!0):S.samples>0&&Ge.useMultisampledRTT(S)===!1?V=Ne.get(S).__webglMultisampledFramebuffer:Array.isArray(Pe)?V=Pe[J]:V=Pe,K.copy(S.viewport),se.copy(S.scissor),Be=S.scissorTest}else K.copy(Ue).multiplyScalar(ye).floor(),se.copy(st).multiplyScalar(ye).floor(),Be=pt;if(J!==0&&(V=U),pe.bindFramebuffer(k.FRAMEBUFFER,V)&&pe.drawBuffers(S,V),pe.viewport(K),pe.scissor(se),pe.setScissorTest(Be),X){let me=Ne.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,me.__webglTexture,J)}else if(ve){let me=O;for(let Me=0;Me<S.textures.length;Me++){let Pe=Ne.get(S.textures[Me]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Me,Pe.__webglTexture,J,me)}}else if(S!==null&&J!==0){let me=Ne.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,me.__webglTexture,J)}z=-1};function Gp(S){let O=Ne.get(S);return(O.__readFormat!==S.format||O.__readType!==S.type)&&(O.__readFormat=S.format,O.__readType=S.type,O.__formatReadable=dt.textureFormatReadable(S.format),O.__typeReadable=dt.textureTypeReadable(S.type)),O}this.readRenderTargetPixels=function(S,O,J,V,X,ve,Se,me=0){if(!(S&&S.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ne.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Se!==void 0&&(Me=Me[Se],Array.isArray(Me)&&(Me=Me[0])),Me){pe.bindFramebuffer(k.FRAMEBUFFER,Me);try{let Pe=S.textures[me],Ve=Pe.format,$e=Pe.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+me);let Te=Gp(Pe);if(Te.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-V&&J>=0&&J<=S.height-X&&k.readPixels(O,J,V,X,le.convert(Ve),le.convert($e),ve)}finally{let Pe=q!==null?Ne.get(q).__webglFramebuffer:null;pe.bindFramebuffer(k.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(S,O,J,V,X,ve,Se,me=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ne.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Se!==void 0&&(Me=Me[Se],Array.isArray(Me)&&(Me=Me[0])),Me)if(O>=0&&O<=S.width-V&&J>=0&&J<=S.height-X){pe.bindFramebuffer(k.FRAMEBUFFER,Me);let Pe=S.textures[me],Ve=Pe.format,$e=Pe.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+me);let Te=Gp(Pe);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,et),k.bufferData(k.PIXEL_PACK_BUFFER,ve.byteLength,k.STREAM_READ),k.readPixels(O,J,V,X,le.convert(Ve),le.convert($e),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let jt=q!==null?Ne.get(q).__webglFramebuffer:null;pe.bindFramebuffer(k.FRAMEBUFFER,jt);let bt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await l0(k,bt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,et),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ve),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(et),k.deleteSync(bt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,J=0){let V=Math.pow(2,-J),X=Math.floor(S.image.width*V),ve=Math.floor(S.image.height*V),Se=O!==null?O.x:0,me=O!==null?O.y:0;Ge.setTexture2D(S,0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,Se,me,X,ve),pe.unbindTexture()},this.copyTextureToTexture=function(S,O,J=null,V=null,X=0,ve=0){let Se,me,Me,Pe,Ve,$e,Te,et,jt,bt=S.isCompressedTexture?S.mipmaps[ve]:S.image;if(J!==null)Se=J.max.x-J.min.x,me=J.max.y-J.min.y,Me=J.isBox3?J.max.z-J.min.z:1,Pe=J.min.x,Ve=J.min.y,$e=J.isBox3?J.min.z:0;else{let at=Math.pow(2,-X);Se=Math.floor(bt.width*at),me=Math.floor(bt.height*at),S.isDataArrayTexture?Me=bt.depth:S.isData3DTexture?Me=Math.floor(bt.depth*at):Me=1,Pe=0,Ve=0,$e=0}V!==null?(Te=V.x,et=V.y,jt=V.z):(Te=0,et=0,jt=0);let wt=le.convert(O.format),Pn=le.convert(O.type),Ce;O.isData3DTexture?(Ge.setTexture3D(O,0),Ce=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ge.setTexture2DArray(O,0),Ce=k.TEXTURE_2D_ARRAY):(Ge.setTexture2D(O,0),Ce=k.TEXTURE_2D),pe.activeTexture(k.TEXTURE0),pe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),pe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),pe.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let Hn=pe.getParameter(k.UNPACK_ROW_LENGTH),ut=pe.getParameter(k.UNPACK_IMAGE_HEIGHT),Sr=pe.getParameter(k.UNPACK_SKIP_PIXELS),Bn=pe.getParameter(k.UNPACK_SKIP_ROWS),fc=pe.getParameter(k.UNPACK_SKIP_IMAGES);pe.pixelStorei(k.UNPACK_ROW_LENGTH,bt.width),pe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,bt.height),pe.pixelStorei(k.UNPACK_SKIP_PIXELS,Pe),pe.pixelStorei(k.UNPACK_SKIP_ROWS,Ve),pe.pixelStorei(k.UNPACK_SKIP_IMAGES,$e);let Xs=S.isDataArrayTexture||S.isData3DTexture,Er=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let at=Ne.get(S),_n=Ne.get(O),Ii=Ne.get(at.__renderTarget),Ft=Ne.get(_n.__renderTarget);pe.bindFramebuffer(k.READ_FRAMEBUFFER,Ii.__webglFramebuffer),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let pn=0;pn<Me;pn++)Xs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ne.get(S).__webglTexture,X,$e+pn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ne.get(O).__webglTexture,ve,jt+pn)),k.blitFramebuffer(Pe,Ve,Pe+Se,Ve+me,Te,et,Te+Se,et+me,k.DEPTH_BUFFER_BIT,k.NEAREST);pe.bindFramebuffer(k.READ_FRAMEBUFFER,null),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||Ne.has(S)){let at=Ne.get(S),_n=Ne.get(O);pe.bindFramebuffer(k.READ_FRAMEBUFFER,I),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,H);for(let Ii=0;Ii<Me;Ii++)Xs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,at.__webglTexture,X,$e+Ii):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,at.__webglTexture,X),Er?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_n.__webglTexture,ve,jt+Ii):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_n.__webglTexture,ve),X!==0?k.blitFramebuffer(Pe,Ve,Pe+Se,Ve+me,Te,et,Te+Se,et+me,k.COLOR_BUFFER_BIT,k.NEAREST):Er?k.copyTexSubImage3D(Ce,ve,Te,et,jt+Ii,Pe,Ve,Se,me):k.copyTexSubImage2D(Ce,ve,Te,et,Pe,Ve,Se,me);pe.bindFramebuffer(k.READ_FRAMEBUFFER,null),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Er?S.isDataTexture||S.isData3DTexture?k.texSubImage3D(Ce,ve,Te,et,jt,Se,me,Me,wt,Pn,bt.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(Ce,ve,Te,et,jt,Se,me,Me,wt,bt.data):k.texSubImage3D(Ce,ve,Te,et,jt,Se,me,Me,wt,Pn,bt):S.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ve,Te,et,Se,me,wt,Pn,bt.data):S.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ve,Te,et,bt.width,bt.height,wt,bt.data):k.texSubImage2D(k.TEXTURE_2D,ve,Te,et,Se,me,wt,Pn,bt);pe.pixelStorei(k.UNPACK_ROW_LENGTH,Hn),pe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ut),pe.pixelStorei(k.UNPACK_SKIP_PIXELS,Sr),pe.pixelStorei(k.UNPACK_SKIP_ROWS,Bn),pe.pixelStorei(k.UNPACK_SKIP_IMAGES,fc),ve===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(Ce),pe.unbindTexture()},this.initRenderTarget=function(S){Ne.get(S).__webglFramebuffer===void 0&&Ge.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ge.setTextureCube(S,0):S.isData3DTexture?Ge.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ge.setTexture2DArray(S,0):Ge.setTexture2D(S,0),pe.unbindTexture()},this.resetState=function(){Q=0,G=0,q=null,pe.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}});var di,Bl=ct(()=>{di={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR"],bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085]},meshes:{crowd:{n:322,t:617,pos:0,nrm:1932,za:3220,si:3864,sw:5152,idx:6440},body:{n:16018,t:31918,pos:10144,nrm:106252,za:170324,si:202360,sw:266432,idx:330504},mid:{n:3240,t:6382,pos:522012,nrm:541452,za:554412,si:560892,sw:573852,idx:586812},low:{n:1226,t:2380,pos:625104,nrm:632460,za:637364,si:639816,sw:644720,idx:649624},hair_short:{n:7077,t:8340,pos:663904,nrm:706368,za:734676,one:4,dbl:5100,idx:748832,can:798872},hair_side:{n:7017,t:8276,pos:841336,nrm:883440,za:911508,one:4,dbl:5100,idx:925544,can:975200},hair_mop:{n:7602,t:8900,pos:1017304,nrm:1062916,za:1093324,one:4,dbl:5100,idx:1108528,can:1161928},hair_tail:{n:10290,t:12372,pos:1207540,nrm:1269280,za:1310440,one:4,dbl:5100,idx:1331020,can:1405252},hair_curly:{n:7407,t:8692,pos:1466992,nrm:1511436,za:1541064,one:4,dbl:5100,idx:1555880,can:1608032},hair_flat:{n:6297,t:7508,pos:1652476,nrm:1690260,za:1715448,one:4,dbl:5100,idx:1728044,can:1773092},hair_puffs:{n:11652,t:13220,pos:1810876,nrm:1880788,za:1927396,one:4,dbl:5100,idx:1950700,can:2030020},band:{n:800,t:1600,pos:2099932,nrm:2104732,za:2107932,si:2109532,sw:2112732,idx:2115932}},heads:{n:5490,t:10676,tl:4171,idx:2125532,lo:2189588,can:2214616,za:2247556,sw:2258536,si:2280496,dS:2302456,dB:2335396,nS:2368336,pos:{kian:2390296,zuri:2445196,mika:2500096,ruby:2554996,kofi:2609896,lina:2664796,max:2719696},nrm:{kian:2423236,zuri:2478136,mika:2533036,ruby:2587936,kofi:2642836,lina:2697736,max:2752636},fit:{kian:{s:[.9426,.9383,1.1395],o:[0,.0863,-8e-4]},zuri:{s:[.9319,.9259,1.0783],o:[0,.1037,.0066]},mika:{s:[.8653,.8262,1.0922],o:[0,.2433,-.004]},ruby:{s:[.9139,.9114,1.0762],o:[0,.124,.0086]},kofi:{s:[.9244,.9292,1.152],o:[0,.0992,-.0042]},lina:{s:[.9112,.9041,1.0368],o:[0,.1343,.0073]},max:{s:[.9519,.9306,1.2268],o:[0,.0972,-.0116]}},mask:[2774596,17970]}}});function dh(n,e,t){hh.copy(e).negate(),rd.crossVectors(hh,t).normalize();let i=ZM.crossVectors(rd,hh).normalize();return Y0.makeBasis(rd,hh,i),n.setFromRotationMatrix(Y0)}function vh(){return ld.map((n,e)=>{let t=new Do;return t.name=n,t.position.copy(Bt[e]),t})}function xh(n,e){Ll.setFromEuler(fh.set(e[C.ppitch],e[C.pyaw],e[C.proll],"YXZ")),ar.setFromEuler(fh.set(e[C.cpitch],e[C.cyaw],e[C.croll],"YXZ")),od.slerpQuaternions(Ll,ar,.5);let t=n[0];t.position.copy(Bt[0]).add(Ps.set(e[C.px],e[C.py],e[C.pz])),t.quaternion.copy(Ll);let i=n[1];i.position.copy(Bt[1]).sub(Bt[0]).applyQuaternion(Ll).add(t.position),i.quaternion.copy(od);let s=n[2];s.position.copy(Bt[2]).sub(Bt[1]).applyQuaternion(od).add(i.position),s.quaternion.copy(ar),ad.setFromEuler(fh.set(e[C.hpitch],e[C.hyaw],0,"YXZ"));let r=n[3];r.position.copy(Bt[3]).sub(Bt[2]).applyQuaternion(ar).add(s.position),r.quaternion.slerpQuaternions(ar,ad,.45);let o=n[4];o.position.copy(Bt[4]).sub(Bt[3]).applyQuaternion(r.quaternion).add(r.position),o.quaternion.copy(ad);for(let a=0;a<2;a++){let l=a?-1:1,c=a?C.R:C.L,h=a?"R":"L",A=a?gh.R:gh.L;Xo.copy(Bt[A]).sub(Bt[0]).applyQuaternion(Ll).add(t.position),lr.set(e[c],e[c+1],e[c+2]),bi.subVectors(lr,Xo);let u=bi.length(),f=(Sn.th+Sn.sh)*.9995;u>f&&(bi.multiplyScalar(f/u),lr.copy(Xo).add(bi),u=f),bi.divideScalar(u);let p=l*e[c+6];Rs.set(Math.sin(p),0,Math.cos(p)).applyQuaternion(Bs.setFromAxisAngle(X0,e[C.pyaw]*.6)),Rs.addScaledVector(bi,-Rs.dot(bi)),Rs.lengthSq()<.02&&Rs.set(0,bi.z>0?1:-1,0).addScaledVector(bi,-bi.y*(bi.z>0?1:-1)),Rs.normalize();let g=(Sn.th*Sn.th+u*u-Sn.sh*Sn.sh)/(2*u),m=Math.sqrt(Math.max(0,Sn.th*Sn.th-g*g));ph.copy(Xo).addScaledVector(bi,g).addScaledVector(Rs,m);let d=n[A],w=n[A+1],E=n[A+2],b=n[A+3];d.position.copy(Xo),dh(d.quaternion,Ps.subVectors(ph,Xo).normalize(),Rs),w.position.copy(ph),dh(w.quaternion,Ps.subVectors(lr,ph).normalize(),Rs),mh.setFromEuler(fh.set(e[c+3],l*e[c+4],l*e[c+5],"YXZ")),E.position.copy(lr),E.quaternion.copy(mh),b.position.copy(Bt[A+3]).sub(Bt[A+2]).applyQuaternion(mh).add(lr);let B=lr.y<.24&&e[c+3]>0?Math.min(e[c+3],.75)*rh.smoothstep(.26-lr.y,0,.08):0;b.quaternion.copy(mh).multiply(Bs.setFromAxisAngle(sd,-B));let T=a?C.AR:C.AL,v=a?gh.AR:gh.AL,_=n[v],L=n[v+1],y=n[v+2];_.position.copy(Bt[v]).sub(Bt[2]).applyQuaternion(ar).add(s.position),Dl.setFromAxisAngle(Rl,l*e[T+1]).multiply(Bs.setFromAxisAngle(sd,-e[T])).multiply(Bs.setFromAxisAngle(X0,-l*e[T+2])),uh.copy(ar).multiply(Dl);let P=Bs.setFromAxisAngle(Rl,-l*or);if(_.quaternion.copy(uh).multiply(P),Ps.set(0,-Sn.ua,0).applyQuaternion(uh).add(_.position),L.position.copy(Ps),Dl.copy(uh).multiply(Bs.setFromAxisAngle(sd,-e[T+3])),L.quaternion.copy(Dl).multiply(Bs.setFromAxisAngle(Rl,-l*or)),y.position.set(0,-Sn.fa,0).applyQuaternion(Dl).add(L.position),y.quaternion.copy(L.quaternion),e[C.hold]>.001){let R=e[C.hold];Il.set(e[C.hx]+l*e[C.spread],e[C.hy],e[C.hz]).sub(_.position);let U=Il.length(),I=(Sn.ua+Sn.fa)*.995;U>I&&(Il.multiplyScalar(I/U),U=I);let H=Il.clone().divideScalar(U),Q=new Wn(l*.75,-.55,-.35).applyQuaternion(ar);Q.addScaledVector(H,-Q.dot(H)).normalize();let G=(Sn.ua**2+U*U-Sn.fa**2)/(2*U),q=Math.sqrt(Math.max(0,Sn.ua**2-G*G)),z=_.position.clone().addScaledVector(H,G).addScaledVector(Q,q),Y=_.position.clone().add(Il),K=Q.clone().negate(),se=dh(new ts,z.clone().sub(_.position).normalize(),K).multiply(Bs.setFromAxisAngle(Rl,-l*or)),Be=dh(new ts,Y.clone().sub(z).normalize(),K).multiply(Bs.setFromAxisAngle(Rl,-l*or));_.quaternion.slerp(se,R),Ps.set(l*Math.sin(or),-Math.cos(or),0).applyQuaternion(_.quaternion),L.position.copy(_.position).addScaledVector(Ps,Sn.ua),L.quaternion.slerp(Be,R),Ps.set(l*Math.sin(or),-Math.cos(or),0).applyQuaternion(L.quaternion),y.position.copy(L.position).addScaledVector(Ps,Sn.fa),y.quaternion.copy(L.quaternion)}}}var Wn,ts,KM,C,St,ld,Bt,Qn,sd,X0,Rl,or,Sn,Ps,Il,ZM,hh,rd,Bs,Dl,uh,fh,Y0,tn,q0,Ll,ar,od,ad,Xo,ph,lr,mh,bi,Rs,gh,TC,CC,PC,Is=ct(()=>{yn();Bl();Wn=F,ts=Dn,KM=li,C={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},St=.085,ld=di.names,Bt=ld.map(n=>new Wn(...di.bones[n])),Qn=n=>ld.indexOf(n),sd=new Wn(1,0,0),X0=new Wn(0,1,0),Rl=new Wn(0,0,1),or=35*Math.PI/180,Sn={th:Bt[Qn("thighL")].distanceTo(Bt[Qn("shinL")]),sh:Bt[Qn("shinL")].distanceTo(Bt[Qn("footL")]),ua:Bt[Qn("armL")].distanceTo(Bt[Qn("foreL")]),fa:Bt[Qn("foreL")].distanceTo(Bt[Qn("handL")])},Ps=new Wn,Il=new Wn,ZM=new Wn,hh=new Wn,rd=new Wn,Bs=new ts,Dl=new ts,uh=new ts,fh=new KM,Y0=new ke;tn=()=>{let n=new Float32Array(C.N);return n[C.L]=.095,n[C.R]=-.095,n[C.L+1]=n[C.R+1]=St,n};q0=()=>Bt.map(n=>new ke().makeTranslation(-n.x,-n.y,-n.z)),Ll=new ts,ar=new ts,od=new ts,ad=new ts,Xo=new Wn,ph=new Wn,lr=new Wn,mh=new ts,bi=new Wn,Rs=new Wn;gh={L:Qn("thighL"),R:Qn("thighR"),AL:Qn("armL"),AR:Qn("armR")},TC=Qn("head"),CC=Qn("handL"),PC=Qn("handR")});function J0(n){for(let[o,a]of Object.entries(di.meshes)){let l=new vt,c=new Int16Array(n,a.pos,a.n*3),h=new Float32Array(a.n*3);for(let A=0;A<h.length;A++)h[A]=c[A]/2e4;if(l.setAttribute("position",new je(h,3)),l.setAttribute("normal",new $s(new Rr(new Int8Array(n,a.nrm,a.n*4),4),3,0,!0)),l.setAttribute("za",new je(new Uint8Array(n,a.za,a.n*2),2)),a.one||(l.setAttribute("skinIndex",new je(new Uint8Array(n,a.si,a.n*4),4)),l.setAttribute("skinWeight",new je(new Uint8Array(n,a.sw,a.n*4),4,!0))),a.one){let A=new Uint8Array(a.n*4),u=new Uint8Array(a.n*4);for(let m=0;m<a.n;m++)A[m*4]=a.one,u[m*4]=255;l.setAttribute("skinIndex",new je(A,4)),l.setAttribute("skinWeight",new je(u,4,!0)),l.setAttribute("can",new je(new Int16Array(n,a.can,a.n*3),3));let f=new Uint16Array(n,a.idx,a.t*3),p=f.length-a.dbl,g=new Uint16Array(f.length+p);g.set(f);for(let m=0;m<p;m+=3)g[f.length+m]=f[a.dbl+m],g[f.length+m+1]=f[a.dbl+m+2],g[f.length+m+2]=f[a.dbl+m+1];l.setIndex(new je(g,1))}else l.setIndex(new je(new Uint16Array(n,a.idx,a.t*3),1));l.boundingSphere=new qn(new F(0,.8,0),2.2),Yo[o]=l}let e=nn.n,t=(o,a,l,c)=>new je(new o(n,a,e*l),l,c),i={za:t(Uint8Array,nn.za,2),skinIndex:t(Uint8Array,nn.si,4),skinWeight:t(Uint8Array,nn.sw,4,!0),can:t(Int16Array,nn.can,3),dS:t(Int16Array,nn.dS,3),dB:t(Int16Array,nn.dB,3),nS:t(Int8Array,nn.nS,4,!0)},s=[new je(new Uint16Array(n,nn.idx,nn.t*3),1),new je(new Uint16Array(n,nn.lo,nn.tl*3),1)];for(let o of jM){let a=new Int16Array(n,nn.pos[o],e*3),l=new Float32Array(e*3);for(let A=0;A<l.length;A++)l[A]=a[A]/2e4;let c=new je(l,3),h=t(Int8Array,nn.nrm[o],4,!0);s.forEach((A,u)=>{let f=new vt;f.setAttribute("position",c),f.setAttribute("normal",h);for(let p in i)f.setAttribute(p,i[p]);f.setIndex(A),f.boundingSphere=new qn(new F(0,.8,0),2.2),Yo["head_"+o+(u?"_lo":"")]=f})}Ds=new Mn,Ds.flipY=!1,Ds.generateMipmaps=!0,Ds.minFilter=ui,Ds.anisotropy=4;let r=new Image;r.onload=()=>{Ds.image=r,Ds.needsUpdate=!0},r.src=URL.createObjectURL(new Blob([new Uint8Array(n,nn.mask[0],nn.mask[1])],{type:"image/webp"})),Ds.userData.ready=r.decode().catch(()=>{})}function tb(n){let e={cSkin:{value:new ce(n.skin)},cA:{value:new ce(n.a)},cB:{value:new ce(n.b)},cShorts:{value:new ce(n.shorts)},cSock:{value:new ce(n.socks)},cBoot:{value:new ce(n.boots)},cSole:{value:new ce(n.sole||"#f4f7fb")},cHair:{value:new ce(n.hairColor)},cIris:{value:new ce(n.iris||"#5b3a1e")},mask:{value:Ds},freck:{value:n.freckles?1:0},curl:{value:/curly|flat|puffs/.test(n.hair)?1:0},hairS:{value:new F(...nn.fit[cd(n)].s)},hairO:{value:new F(...nn.fit[cd(n)].o)},cBand:{value:new ce(n.band||"#ffffff")},kit:{value:n.kit},blink:{value:0},smile:{value:.15},brow:{value:0},look:{value:new Ee},girl:{value:n.girl?1:0},cGlove:{value:new ce(n.gloves||"#ffffff")},gloved:{value:n.gloves?1:0},sleeves:{value:n.sleeves?1:0},bootK:{value:n.bootKind??-1},rimC:{value:new ce("#9cc8ff")},rimP:{value:.55},glow:{value:0}},t=new Ai({roughness:.6,metalness:0,envMapIntensity:.9});return t.userData.u=e,t.onBeforeCompile=i=>{Object.assign(i.uniforms,e),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+$M).replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest=position; vRestN=normal; vZA=vec2(za.x,za.y/255.); vCan=can/8000.; if(za.x>9.5&&za.x<12.5||abs(za.x-7.)<.5)transformed+=(smile*dS+blink*dB)/400000.; if(abs(za.x-8.5)<.75&&za.x<9.5||za.x>12.5)transformed=transformed*hairS+hairO;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 if(za.x>9.5&&za.x<12.5)objectNormal=normalize(objectNormal+smile*.55*nS.xyz);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+eb).replace("#include <color_fragment>","if(vZA.x>10.5&&vZA.x<11.5){ float u=vCan.x*mix(17.,24.,girl)+.35*vCan.y*(vCan.x-.35)*8.; if(abs(fract(u)-.5)*2.>1.-clamp(vCan.y,0.,1.)*.98||vCan.y>mix(.34,1.05,girl))discard; } if(vZA.x>12.5){ float kd=floor(vCan.z*.5+.001), q=vCan.z-2.*kd, u=vCan.x*mix(9.,6.,kd)+q*23.; float s=vn(vec2(u,q*7.+vCan.y*.8))*.65+vn(vec2(u*2.7,q*5.))*.35; float e=abs(vCan.x-.5)*2.; if(s<smoothstep(.35,1.02,vCan.y)*.92+smoothstep(.55,1.,e)*.45*vCan.y-.02||vCan.y<.24*(1.-kd)*vn(vec2(u*1.9,q*13.))*(.4+e))discard; } diffuseColor.rgb=paint();").replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 float aoV=vZA.y; reflectedLight.indirectDiffuse*=aoV; reflectedLight.indirectSpecular*=aoV*aoV; reflectedLight.directDiffuse*=mix(1.,aoV,.45); float isSkin=step(vZA.x,.5)+step(9.5,vZA.x)*step(vZA.x,10.5); reflectedLight.directDiffuse+=isSkin*diffuseColor.rgb*vec3(.12,.03,.015)*aoV; float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.2)*saturate(normal.y*.6+.5); reflectedLight.indirectSpecular+=rimC*rim*rimP*aoV*(.35+.65*diffuseColor.rgb+.12);`).replace("#include <opaque_fragment>",`outgoingLight+=glow*diffuseColor.rgb;
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"player5",t}function nb(n){let t=document.createElement("canvas");t.width=512*2,t.height=512;let i=t.getContext("2d");for(let r=0;r<2;r++){if(i.save(),i.beginPath(),i.rect(r*512,0,512,512),i.clip(),i.translate(r*512,0),i.fillStyle=n.a,i.fillRect(0,0,512,512),i.fillStyle=n.b,n.style==="stripes")for(let c=-2;c<=2;c++)i.fillRect(512/2+c*84-20,0,40,512);if(n.style==="hoops")for(let c=0;c<5;c++)i.fillRect(0,70+c*104,512,46);if(n.style==="sash"&&(i.save(),i.translate(512/2,512/2),i.rotate(r?.72:-.72),i.fillRect(-512,-42,512*2,84),i.restore()),n.style==="half"&&i.fillRect(r?0:512/2,0,512/2,512),n.style==="chev"&&(i.lineWidth=40,i.strokeStyle=n.b,i.beginPath(),i.moveTo(60,130),i.lineTo(512/2,250),i.lineTo(452,130),i.stroke()),n.style==="bolt"){i.globalAlpha=.9,i.beginPath();for(let[c,h]of[[330,0],[180,250],[260,250],[190,512],[380,200],[290,200],[400,0]])i.lineTo(r?512-c:c,h);i.fill(),i.globalAlpha=1}if(n.style==="fade"){let c=i.createLinearGradient(0,150,0,512);c.addColorStop(0,n.a),c.addColorStop(1,n.b),i.fillStyle=c,i.fillRect(0,0,512,512)}let o=String(n.number),a=n.ink||"#fff",l=n.outline||"rgba(0,0,0,.55)";i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",r?(i.font="400 232px Lilita, Arial Black, sans-serif",i.lineWidth=20,i.strokeStyle=l,i.strokeText(o,512/2,262),i.fillStyle=a,i.fillText(o,512/2,262),n.name&&(i.font="400 48px Lilita, Arial Black, sans-serif",i.lineWidth=9,i.strokeText(n.name.toUpperCase().slice(0,9),512/2,112),i.fillText(n.name.toUpperCase().slice(0,9),512/2,112))):(i.font="400 84px Lilita, Arial Black, sans-serif",i.lineWidth=12,i.strokeStyle=l,i.strokeText(o,512/2,235),i.fillStyle=a,i.fillText(o,512/2,235),i.save(),i.translate(338,150),i.fillStyle=a,i.beginPath(),i.moveTo(-24,-26),i.lineTo(24,-26),i.lineTo(24,6),i.quadraticCurveTo(20,26,0,34),i.quadraticCurveTo(-20,26,-24,6),i.fill(),i.fillStyle=n.a,i.font="400 38px Lilita, Arial Black",i.fillText("K",0,2),i.restore()),i.restore()}let s=new ci(t);return s.colorSpace=zt,s.anisotropy=4,s}var Yo,Ds,nn,jM,K0,cd,$M,eb,yh,wh=ct(()=>{yn();Bl();Is();Yo={},Ds=null,nn=di.heads,jM=Object.keys(nn.pos);K0=n=>Yo[n],cd=n=>n.head&&nn.pos[n.head]?n.head:(()=>{let e=new ce(n.skin),t=e.r*.3+e.g*.6+e.b*.1;return n.girl?t<.2?"zuri":t<.48?"lina":"ruby":(t<.2?"kofi":t<.4?"lian":"kian").replace("lian","kian")})(),$M="attribute vec3 can,dS,dB; attribute vec4 nS; uniform float blink,smile; uniform vec3 hairS,hairO; varying vec3 vCan; attribute vec2 za; varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;",eb=`uniform float curl; varying vec3 vCan; uniform sampler2D mask; uniform float freck; varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;
uniform vec3 cSkin,cA,cB,cShorts,cSock,cBoot,cSole,cHair,cIris,cBand; uniform sampler2D kit; uniform float blink,smile,brow; uniform vec2 look; uniform float girl; uniform vec3 rimC; uniform float rimP; uniform float glow; uniform vec3 cGlove; uniform float gloved,sleeves,bootK;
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
 else if(z<1.5){ gRough=.74; vec2 uv=vec2(clamp((p.x*(vRestN.z>0.?1.:-1.)+.30)/.60,0.,1.)*.5+(vRestN.z>0.?0.:.5),(p.y-.76)/.51); c=textureGrad(kit,uv,vec2(dFdx(p.x)*.83,dFdx(p.y)*1.96),vec2(dFdy(p.x)*.83,dFdy(p.y)*1.96)).rgb; c=mix(c,cA,sst(.118,.124,ax)); float t=dot(vec3(ax,p.y,p.z)-vec3(.146,1.172,0.),vec3(.5736,-.8192,0.)); if(ax>.155&&t>-.03&&p.y>1.0){ c=t>.130?cB:cA; }
  if(p.y>1.15&&length(vec2(p.x,p.z+.008-(p.y-1.185)*.177))<.0735+(p.y-1.185)*.06)c=cB; c*=.97+.03*sin(p.x*1500.)*sin(p.y*1500.)*sst(.0012,.0004,fw); }
 else if(z<2.5){ gRough=.76; c=cShorts; float sd=sst(.0,.004,.022-abs(p.z+.004))*step(.11,ax); c=mix(c,cB,sd); if(p.y<.558-.10*(ax-.1)+.0)c=mix(c,cB,.0); }
 else if(z<3.5){ gRough=.85; c=cSock; float b=step(.300,p.y)*step(p.y,.313)+step(.322,p.y)*step(p.y,.335); c=mix(c,cB==cSock?cA:cB,clamp(b,0.,1.)); c*=.93+.07*sin(p.y*1500.)*sst(.0012,.0004,fw);}
 else if(z<4.5){ gRough=.32; c=cBoot; float lx=ax-.088; float sw=p.y-(.030+.028*sin((p.z+.04)*22.)); c=mix(c,cSole,sst(.0,.0015,.0065-abs(sw))*step(.012,abs(lx))*step(-.05,p.z)*step(p.z,.09)); if(p.y>.088)c=mix(c,vec3(.05),.65),gRough=.8;
  if(bootK>-.5){ float zz=p.z, y=p.y, side=step(.012,abs(lx)); vec3 b=cBoot, dk=vec3(.03,.035,.07);
   if(bootK<.5){ b=mix(vec3(.93,.95,.98),vec3(.07,.25,.85),sst(.0,.0015,.006-abs(y-.034-.35*(zz-.02)))*side); b=mix(b,vec3(.07,.25,.85),sst(.0,.0015,.006-abs(y-.052-.35*(zz-.02)))*side); b=mix(b,vec3(.07,.25,.85),sst(.125,.128,zz)); }
   else if(bootK<1.5){ float f=vn(vec2(zz*34.-y*10.,y*60.+lx*30.))*.055+vn(vec2(zz*80.,y*90.))*.02; float h=zz+f-.02; b=mix(vec3(.16,.01,.02),vec3(.95,.10,.02),sst(-.05,.01,h)); b=mix(b,vec3(1.,.48,.03),sst(.03,.06,h)); b=mix(b,vec3(1.,.88,.25),sst(.09,.125,h)); }
   else if(bootK<2.5){ vec2 g=vec2(zz*26.+y*12.,y*30.-lx*18.); float e=1.; vec2 id=floor(g); for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){ vec2 o=id+vec2(float(i),float(j)); vec2 q=fract(sin(vec2(dot(o,vec2(12.7,78.2)),dot(o,vec2(39.3,11.1))))*437.5); float d=length(g-o-q); if(d<e){e=d;b=mix(vec3(.55,.90,1.),vec3(.06,.42,.85),q.x);} } b=mix(b,vec3(1.),sst(.10,.0,e)*.9+sst(.10,.16,zz)*.55); gRough=.16; }
   else if(bootK<3.5){ float q=y-.045-.018*(abs(fract(zz*15.)-.5)*4.-1.); b=mix(vec3(.04,.05,.12),vec3(.72,1.,.10),sst(.0,.002,.0085-abs(q))*side); b=mix(b,vec3(.72,1.,.10),sst(.118,.122,zz)); b=mix(b,vec3(.72,1.,.10),sst(-.035,-.039,zz)); }
   else { float w=.5+.5*sin(zz*46.+y*80.); b=mix(vec3(.72,.40,.03),vec3(1.,.80,.22),sst(.1,.9,w)); b=mix(b,vec3(1.,.96,.72),sst(.86,1.,w)*.8); b=mix(b,dk,sst(.0,.0015,.0045-abs(y-.040-.45*(zz-.02)))*side); gRough=.17; }
   if(y<.088){ float t=zz-.015, top=step(abs(lx),.017)*step(.0,t)*step(t,.075)*step(.045,y); b=mix(b,b*.45,top); b=mix(b,vec3(.98),top*sst(.0045,.003,abs(fract(t*62.)-.5)*.0161)); c=b; } else c=mix(b*.5,dk,.5);
   gRough=mix(gRough,.7,step(.088,y)); } }
 else if(z<5.5){ gRough=.4; c=bootK<-.5?cSole:bootK<.5?vec3(.07,.25,.85):bootK<1.5?vec3(1.,.72,.05):bootK<2.5?vec3(.9,.98,1.):bootK<3.5?vec3(.72,1.,.10):vec3(.05,.05,.09); }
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
 return c; }`;yh=class{constructor(e){this.look=e;let t=this.mat=tb({...e,kit:nb(e)});this.bones=vh(),this.group=new Xt,this.tilt=new Xt,this.group.add(this.tilt),this.skel=new ja(this.bones,q0());for(let r of this.bones)this.tilt.add(r);let i=(r,o,a)=>{let l=new Za(Yo[r],o);return l.bind(this.skel,new ke),l.frustumCulled=!1,l.castShadow=a,l.receiveShadow=!a,this.tilt.add(l),l};this.body=i("body",t,!1),this.hn="head_"+cd(e),this.head=i(this.hn,t,!1),e.hair&&e.hair!=="none"&&i("hair_"+e.hair,t,!1),e.band&&i("band",t,!1);let s=new qt({colorWrite:!1,depthWrite:!1});if(this.shadow=i("low",s,!0),i(this.hn+"_lo",s,!0).receiveShadow=!1,this.shadow.receiveShadow=!1,e.hair&&e.hair!=="none"){let r=i("hair_"+e.hair,s,!0);r.receiveShadow=!1}this.pose=tn(),this.group.scale.setScalar(e.scale||1),this.nextBlink=1+Math.random()*3}detail(e){this.body.geometry=Yo[e?"body":"mid"],this.head.geometry=Yo[this.hn+(e?"":"_lo")]}set(e,t,i,s){this.pose=e,this.group.position.set(t,0,i),this.group.rotation.y=s,this.tilt.position.y=e[C.ry],this.tilt.rotation.set(e[C.rpitch],0,e[C.rroll]),xh(this.bones,e)}face(e,t){this.nextBlink-=t;let i=this.mat.userData.u;this.nextBlink<0&&(i.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI),this.nextBlink<-.16&&(this.nextBlink=1.5+Math.random()*4,i.blink.value=0))}}});var Ph={};Qp(Ph,{G:()=>ib,GOAL_H:()=>Th,HALF:()=>Eh,KD:()=>sb,KEEPER_LEN:()=>cb,KEEPER_R:()=>Ab,KM:()=>rb,NET_D:()=>lb,POST_R:()=>ab,R:()=>Sh,SPIN_TAU:()=>ob,WALL_HIGH:()=>fb,WALL_LOW:()=>ub,WALL_R:()=>hb,keeperCapsule:()=>dd,keeperSpot:()=>md,keeperStep:()=>fd,layWall:()=>pd,makeBall:()=>cr,makeKeeper:()=>gd,makeShot:()=>qo,manAt:()=>zr,path:()=>vd,predictCross:()=>ng,rng:()=>pb,solve:()=>xd,step:()=>Ls,stepFlight:()=>Ch});function pb(n){let e=n>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296)}function pd(n,e,t,i){let s=i||(n[0]>=0?1:-1),r=s*(3.66+.35),o=0,a=r-n[0],l=o-n[2],c=Math.hypot(a,l);a/=c,l/=c;let h=-l,A=a;h*-s<0&&(h=-h,A=-A);let u=[];for(let f=0;f<e;f++){let p=.12+f*.5;u.push({x:n[0]+a*t+h*p,z:n[2]+l*t+A*p})}return{players:u,side:s,face:e===0?0:Math.atan2(n[0]-u[0].x,n[2]-u[0].z)}}function md(n,e){let t=-3.66-n[0],i=-n[2],s=3.66-n[0],r=-n[2],o=Math.hypot(t,i),a=Math.hypot(s,r),l=t/o+s/a,c=i/o+r/a,h=.45,A=(h-n[2])/c,u=n[0]+l*A;return u+=-e*.45,{x:Math.max(-1.6,Math.min(1.6,u)),z:h}}function gd(n,e){return{x0:n.x,z:n.z,react:e.react,reach:e.reach,read:e.read,quick:e.quick,track:e.track??.6,early:e.early??.42,plan:null,t:0,side:1,bx:n.x,by:0,th:0,crouch:0,mode:"ready",caught:!1}}function j0(n,e,t,i=1){let s=Math.sign(n)||1,r=Math.abs(n),o=1.15*t.reach*i,a=.78*t.reach*i,l=.5+1.04*i,c=2.12,h=null,A=1e9;for(let p of mb){if(p>l)break;let g=Math.sin(p),m=Math.cos(p);for(let d=0;d<=8;d++)for(let w=0;w<=4;w++){let E=o*d/8,b=a*w/4,B=r-E,T=e-b-.12,v=Math.max(0,Math.min(1,(B*g*c+T*(m*c-.12))/(c*c))),_=Math.hypot(B-g*c*v,T-(m*c-.12)*v),L=Math.max(0,_-.05)*9+Math.max(0,.5-v)*.5+E*.22+b*.4+p*.16;L<A&&(A=L,h={bx:E,by:b,th:p})}}let u=h.th>.55||h.bx>.75,f=u?"dive":h.by>.05?"jump":"stand";return{bx:h.bx*s,by:h.by,th:h.th*s,crouch:f==="stand"&&e<.7?1:0,mode:f}}function fd(n,e,t,i){if(n.t+=e,n.caught)return;n.n=(n.n||0)+1;let s=h=>({cx:Math.max(-3.66-.4,Math.min(3.66+.4,h.x)),cy:Math.max(.15,Math.min(2.6,h.y))});if(n.t>=n.react&&t&&!(n.plan&&n.plan.pose)&&(!n.plan||n.n%4===0)){let h=n.plan?Math.min(1,(n.t-n.react)/Math.max(.2,n.plan.tc-n.react)):0,A=i(n.read+(1-n.read)*n.track*h),u=A?s(A):{cx:n.x0,cy:1};n.plan={...u,tc:A?n.t+A.t:n.t+.8,start:null,pose:null,dur:0}}if(!n.plan)return;let r=n.plan;if(!r.pose){let h=r.cx-n.x0;n.x0+=Math.sign(h)*Math.min(Math.abs(h)*.6,2.1*n.quick*e);let A=Math.abs(r.cx-n.x0),u=(A<.6?.2:.2+.2*(A-.6))/n.quick,f=Math.min(u,n.early);if(n.t>=r.tc-f-.03||n.t>n.react+1.2)r.f=Math.min(1,Math.max(.2,(r.tc-n.t)/u)),r.pose=j0(r.cx-n.x0,r.cy,n,r.f),r.start=n.t,r.dur=Math.max(.16,Math.min(u,r.tc-n.t-.02)),n.mode=r.pose.mode;else{n.bx=n.x0;return}}let o=r.pose,a=Math.min(1,(n.t-r.start)/r.dur);if(t&&a<.8&&n.n%4===0&&t.v[2]<-3){let h=i(1);if(h){let A=s(h),u=1.5*n.quick*e*4,f=A.cx-r.cx,p=A.cy-r.cy,g=Math.hypot(f,p),m=g>u?u/g:1;r.cx+=f*m,r.cy+=p*m,r.tc=n.t+h.t;let d=j0(r.cx-n.x0,r.cy,n,r.f),w=Math.min(1,e*4*16);(Math.sign(d.th)===Math.sign(o.th)||Math.abs(o.th)<.4)&&(o.bx+=(d.bx-o.bx)*w,o.by+=(d.by-o.by)*w,o.th+=(d.th-o.th)*w)}}let l=1-(1-a)*(1-a);if(o.mode==="stand"){n.bx=n.x0+o.bx*l,n.by=0,n.th=o.th*l,n.crouch=o.crouch*l;return}let c=n.t-r.start-r.dur;if(n.bx=n.x0+o.bx*l,n.th=o.th*l,c<=.08)n.by=o.by*Math.sin(Math.min(1,a*1.15)*Math.PI/2);else{let h=Math.min(1,(c-.08)/.4);if(n.by=o.by*(1-h*h),o.mode==="dive"){let A=Math.sign(o.th)*Math.PI/2;n.th=o.th+(A-o.th)*h*h}}}function dd(n){let e=n.crouch?2.12-.55*n.crouch:2.12,t=Fl(n.bx,n.by+.12,n.z),i=Fl(n.bx+Math.sin(n.th)*e,n.by+Math.cos(n.th)*e,n.z);return{a:t,b:i,r:.24}}function cr(n){return{p:[...n],v:Fl(),w:Fl(),knuckle:null,t:0,rolled:0}}function gb(n,e){let t=n.v,i=n.w,s=bh(t);e[0]=-.0135*s*t[0]+.0102*(i[1]*t[2]-i[2]*t[1])+(n.wind&&n.p[1]>.11+.02?n.wind[0]:0),e[1]=-(n.g||9.81)-.0135*s*t[1]+.0102*(i[2]*t[0]-i[0]*t[2]),e[2]=-.0135*s*t[2]+.0102*(i[0]*t[1]-i[1]*t[0]);let r=n.knuckle;if(r&&s>14&&n.p[1]>.11+.02){let o=Math.min(1,(s-14)/10);e[0]+=r.ax*o*Math.sin(n.t*r.fx+r.px),e[1]+=r.ay*o*Math.sin(n.t*r.fy+r.py)}}function Ad(n,e,t,i,s,r){let o=t[0]-e[0],a=t[1]-e[1],l=t[2]-e[2],c=n.p[0]-e[0],h=n.p[1]-e[1],A=n.p[2]-e[2],u=Math.max(0,Math.min(1,(c*o+h*a+A*l)/(o*o+a*a+l*l||1))),f=c-o*u,p=h-a*u,g=A-l*u,m=Math.sqrt(f*f+p*p+g*g),d=.11+i;if(m>=d||m===0)return null;let w=[e[0]+o*u,e[1]+a*u,e[2]+l*u],E=[f/m,p/m,g/m];n.p[0]=w[0]+E[0]*d,n.p[1]=w[1]+E[1]*d,n.p[2]=w[2]+E[2]*d;let b=db(n.v,E);if(b>=0)return null;let B=-b;return n.v[0]-=(1+s)*b*E[0],n.v[1]-=(1+s)*b*E[1],n.v[2]-=(1+s)*b*E[2],r||(n.w[0]*=.3,n.w[1]*=.3,n.w[2]*=.3),n.knuckle=null,{n:E,q:w,t:u,speed:B}}function qo(n,e){return{b:n,world:e,ev:[],result:null,flags:{head:!1,ring:!1,sheet:!1,wall:0,keeper:0,post:0,crossed:!1,goal:!1},time:0,settle:0,cross:null,inGoal:!1}}function Ls(n,e){let t=n.b,i=n.world,s=n.flags;if(n.time+=e,t.t+=e,i.keeper){let l=i.keeper;if(l.caught){let c=dd(l);t.p[0]=c.a[0]+(c.b[0]-c.a[0])*.62,t.p[1]=Math.max(.11,c.a[1]+(c.b[1]-c.a[1])*.62),t.p[2]=l.z+.25,t.v[0]=t.v[1]=t.v[2]=0,fd(l,e,t,()=>null),eg(n);return}fd(l,e,t,c=>ng(t,c,i,n.time,l.z>1?l.z:0))}gb(t,Mh),t.v[0]+=Mh[0]*e,t.v[1]+=Mh[1]*e,t.v[2]+=Mh[2]*e;let r=t.p[2];if(t.p[0]+=t.v[0]*e,t.p[1]+=t.v[1]*e,t.p[2]+=t.v[2]*e,e!==$0&&($0=e,_h=Math.exp(-e/6)),t.w[0]*=_h,t.w[1]*=_h,t.w[2]*=_h,t.p[1]<.11){if(t.p[1]=.11,t.v[1]<0){let l=-t.v[1];t.v[1]=l>.7?l*.5:0,l>1.2&&n.ev.push({type:"bounce",speed:l,p:[...t.p]}),t.v[0]*=.93,t.v[2]*=.93,t.w[0]*=.7,t.w[1]*=.85,t.w[2]*=.7,t.knuckle=null}if(t.v[1]===0){let l=Math.max(0,1-1.1*e);t.v[0]*=l,t.v[2]*=l,t.rolled=1}}if(i.wall)for(let l of i.wall){let c=l.x,h=l.z,A=0;if(l.mv||l.jump){let g=zr(l,(i.at||0)+n.time,n.time);c=g[0],h=g[1],A=g[2]}let u=l.r||.25,f=(l.h||1.6+.25)-u;if(Math.abs(t.p[0]-c)>.7||Math.abs(t.p[2]-h)>.7)continue;if(t.blast){if(!(n.down||(n.down=[])).includes(l)&&Math.hypot(t.p[0]-c,t.p[2]-h)<.11+u&&t.p[1]<f+u+A){if(n.down.push(l),n.down.length===1)for(let g of[0,1,2])t.v[g]*=.94;n.ev.push({type:"blast",p:[...t.p],who:l})}continue}let p=Ad(t,[c,.18+A,h],[c,f+A,h],u,.3,!1);p&&(s.wall++,n.ev.push({type:"wall",speed:p.speed,p:[...t.p],who:l}))}if(i.keeper&&!i.keeper.caught&&t.p[2]<i.keeper.z+2.55&&t.p[2]>i.keeper.z-1.45){let l=i.keeper,c=dd(l),h=Ad(t,c.a,c.b,c.r,.28,!1);if(h){s.keeper++;let A=h.t<.75;h.speed<14.5&&A&&!s.goal?(l.caught=!0,n.ev.push({type:"catch",speed:h.speed,p:[...t.p]})):(t.v[0]+=Math.sign(t.p[0]-l.x0||1)*h.speed*.25,t.v[2]=Math.abs(t.v[2])*.6+1.5,n.ev.push({type:"save",speed:h.speed,p:[...t.p]}))}}if(t.p[2]>-2-.3&&t.p[2]<.5)for(let l=0;l<3;l++){if(l<2?Math.abs(t.p[0]-hd[l][0][0])>.4:Math.abs(t.p[1]-2.44)>.4)continue;let c=Ad(t,hd[l][0],hd[l][1],.06,.62,!0);c&&(s.post++,n.ev.push({type:l===2?"bar":"post",speed:c.speed,p:[...t.p]}))}let o=i.ring;if(o&&!s.ring){let l=(t.p[0]-o.x)*o.nx+(t.p[2]-o.z)*o.nz,c=n.hoop;n.hoop=l,c>0&&l<=0&&(n.past=!0,Math.hypot((t.p[0]-o.x)*o.nz-(t.p[2]-o.z)*o.nx,t.p[1]-o.y)<o.r&&(s.ring=!0,n.ev.push({type:"ring",p:[...t.p]})))}let a=i.mate;if(a&&!s.head&&!s.wall){let l=Math.hypot(t.p[0]-a.x,(t.p[1]-a.y)*.8,t.p[2]-a.z);if(l<a.r&&(n.md===void 0||l<=n.md))n.md=l;else if(n.md!==void 0){let c=1-n.md/a.r,h=i.keeper,A=h&&h.bx>a.x*.3?-1:1,u=13+6*c,f=A*(1.5+1.5*c),p=c>.4?.45:1;s.head=!0,n.headQ=c;let g=f-t.p[0],m=-t.p[2],d=Math.hypot(g,m),w=d/u;t.v=[g/w,(p-t.p[1])/w+.5*(t.g||9.81)*w,m/w],t.w=[0,0,0],t.knuckle=null,t.wind=null,h&&(h.x0=h.bx,h.plan=null,h.t=.06,h.mode="ready"),n.ev.push({type:"head",p:[...t.p],q:c})}}if(i.sheet&&!s.crossed&&t.p[2]<0&&r>=0&&Math.abs(t.p[0])<3.66&&t.p[1]<2.44&&!i.sheet.some(l=>Math.hypot(t.p[0]-l.x,t.p[1]-l.y)<l.r)&&(s.sheet=!0,n.ev.push({type:"sheet",p:[...t.p],v:[...t.v]}),t.p[2]=.02,t.v[2]*=-.22,t.v[0]*=.4,t.v[1]*=.3,t.w=[0,0,0],t.knuckle=null),!s.crossed&&t.p[2]<-.11&&r>=-.11&&(s.crossed=!0,n.cross={x:t.p[0],y:t.p[1],t:n.time,speed:bh(t.v)},Math.abs(t.p[0])<3.66&&t.p[1]<2.44&&(!i.ring||s.ring)&&(s.goal=!0,n.inGoal=!0,n.ev.push({type:"goal",p:[...t.p]}))),n.inGoal){let l=!1;t.p[2]<-2+.11&&(t.p[2]=-2+.11,t.v[2]<0&&(l=bh(t.v)>3,t.v[2]*=-.08,t.v[0]*=.35,t.v[1]*=.35)),Math.abs(t.p[0])>3.66-.11&&(t.p[0]=Math.sign(t.p[0])*(3.66-.11),t.v[0]*t.p[0]>0&&(l=l||Math.abs(t.v[0])>3,t.v[0]*=-.1,t.v[2]*=.5)),t.p[1]>2.44-.11&&(t.p[1]=2.44-.11,t.v[1]>0&&(l=l||t.v[1]>3,t.v[1]*=-.1,t.v[2]*=.6)),l&&n.ev.push({type:"net",p:[...t.p],v:[...t.v]})}else s.crossed&&t.p[2]<-4.6&&t.v[2]<0&&(t.p[2]=-4.6,t.v[2]*=-.3,t.v[0]*=.5,t.p[1]<1.1&&n.ev.push({type:"board",p:[...t.p]}));Math.abs(t.p[0])>33&&t.v[0]*t.p[0]>0&&(t.v[0]*=-.3),eg(n)}function eg(n){if(n.result)return;let e=n.flags,t=n.b;if(e.goal){n.result=tg(n,"goal");return}let s=bh(t.v)<.4&&t.p[1]<=.11+.01,r=n.world.keeper&&n.world.keeper.caught;if(e.crossed||s||r||e.sheet||n.time>(n.world.mate||t.g?7:5)||e.keeper&&n.time>(n.keeperAt||(n.keeperAt=n.time))+1.4){let o="short";e.sheet?o="sheet":e.keeper?o="save":e.wall?o="wall":e.post?o="post":e.crossed&&(o=n.cross.y>=2.44?"over":n.world.ring&&!e.ring&&Math.abs(n.cross.x)<3.66?"noring":"wide"),n.result=tg(n,o)}}function tg(n,e){return{kind:e,at:n.time,cross:n.cross,post:n.flags.post>0,keeper:n.flags.keeper>0,wall:n.flags.wall>0}}function zr(n,e,t=0){let i=n.x,s=n.z,r=0;if(n.mv){let o=Math.sin((e/n.mv[2]+n.mv[3])*Math.PI*2);i+=n.mv[0]*o,s+=n.mv[1]*o}return n.jump&&t>.1&&t<.92&&(r=n.jump*Math.sin((t-.1)/.82*Math.PI)),[i,s,r]}function ng(n,e,t,i=0,s=0){let r={p:[...n.p],v:[...n.v],w:[n.w[0]*e,n.w[1]*e,n.w[2]*e],knuckle:null,blast:n.blast,t:n.t,g:n.g,wind:n.wind&&[n.wind[0]*e,0]},o=qo(r,{...t,sheet:null,ring:null,mate:null,keeper:null,at:(t.at||0)+i});for(let a=0;a<400&&(Ch(o,1/120),!(o.flags.crossed||o.result));a++)if(r.p[2]<s+.6&&r.v[2]<0){let l=Math.max(0,r.p[2]-s)/-r.v[2];return{x:r.p[0]+r.v[0]*l,y:Math.max(.11,r.p[1]+r.v[1]*l-4.9*l*l),t:o.time+l}}return o.cross?{x:o.cross.x,y:o.cross.y,t:o.cross.t}:null}function Ch(n,e){let t=n.world.keeper;n.world.keeper=null,Ls(n,e),n.world.keeper=t}function vd(n,e,t,i,s=2.2,r=1/60,o=null){let a=cr(n);a.g=i.g,a.wind=i.wind,o&&(a.knuckle=o.knuckle,a.blast=o.blast),a.v=[...e],a.w=[...t];let l=qo(a,{...i,keeper:null}),c=[[...a.p]],h=Math.ceil(s/r);for(let A=0;A<h;A++){for(let u=0;u<4;u++)Ch(l,r/4);if(c.push([...a.p]),l.flags.wall||l.flags.post||l.flags.head||l.flags.sheet||a.p[2]<-.3||l.result)break}return{pts:c,hit:l.flags.wall?"wall":l.flags.post?"post":null}}function ud(n,e,t,i,s,r,o){let a=cr(n);a.g=o,a.knuckle=r||null;let l=ig(t,i);a.v=[l[0]*e,l[1]*e,l[2]*e],a.w=[...s];let c=qo(a,{wall:null,keeper:null});for(let h=0;h<480;h++){if(Ch(c,1/120),c.flags.crossed)return{x:c.cross.x,y:c.cross.y};if(c.result||a.v[2]>0)break}return{x:a.p[0],y:-1-Math.max(0,a.p[2])}}function xd(n,e,t,i,s,r){let o=e.x-n[0],a=n[2],l=Math.atan2(o,a),c=Math.hypot(o,a),h=Math.atan2(e.y-n[1],c)+.5*Math.asin(Math.min(1,(r||9.81)*c/(t*t))),A=.003;for(let f=0;f<7;f++){let p=ud(n,t,l,h,i,s,r),g=p.x-e.x,m=p.y-e.y;if(Math.abs(g)<.01&&Math.abs(m)<.01)break;let d=ud(n,t,l+A,h,i,s,r),w=ud(n,t,l,h+A,i,s,r),E=(d.x-p.x)/A,b=(w.x-p.x)/A,B=(d.y-p.y)/A,T=(w.y-p.y)/A,v=E*T-b*B;if(Math.abs(v)<1e-6)break;let _=(T*g-b*m)/v,L=(-B*g+E*m)/v,y=Math.max(Math.abs(_),Math.abs(L));y>.15&&(_*=.15/y,L*=.15/y),l-=_,h-=L,h=Math.max(-.06,Math.min(.78,h))}let u=ig(l,h);return[u[0]*t,u[1]*t,u[2]*t]}var ib,Sh,sb,rb,ob,Eh,Th,ab,lb,cb,Ab,hb,ub,fb,Fl,db,bh,mb,$0,_h,Mh,hd,ig,Bh=ct(()=>{ib=9.81,Sh=.11,sb=.0135,rb=.0102,ob=6,Eh=3.66,Th=2.44,ab=.06,lb=2,cb=2.12,Ab=.24,hb=.25,ub=.18,fb=1.6,Fl=(n=0,e=0,t=0)=>[n,e,t],db=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],bh=n=>Math.sqrt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]);mb=Array.from({length:16},(n,e)=>e*.1+.02);$0=0,_h=1,Mh=Fl(),hd=[[[-3.66,0,0],[-3.66,2.44,0]],[[3.66,0,0],[3.66,2.44,0]],[[-3.66,2.44,0],[3.66,2.44,0]]];ig=(n,e)=>[Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e)]});function hr(n,e,t,i,s=0,r={}){let o=e-n[0],a=-n[2],l=Math.hypot(o,a),c=o/l,h=a/l,A=[];for(let u=0;u<i;u++){let f=(u-(i-1)/2)*(r.sp||.5)+s;A.push({x:n[0]+c*t-h*f,z:n[2]+h*t+c*f,...r.man})}return A}function Vi(n,e="U12",t=!1,i=0,s=0,r=0){if(t)return Gr(n,e,t,i);let o=n+1,a=Math.floor(n/10),l=ag[a][n%10],c=Sb[n],h=vb[o],A=Math.max(0,2-Jo.indexOf(e))+Math.min(2,i),u=xb[a],f=Math.min(1,n/99)*[1,.5,.25,0][r],p=h?bb[a][s]:l==="x"?Mb[a][s]:l,g=(n%2?-1:1)*(s===1?-1:1),m=u==="snow"?{k:"snow",r:.34,h:1.7}:u==="beach"?{k:"beach",r:.4,h:1.5}:{k:"dummy",r:.2,h:1.8},d=_b[p](f,g,s,l==="x"||h?2:c,m),w=Math.max(0,Math.min(1,.08+.62*f+(h&&!r?.12:0)-A*.085)),E={react:.36-.12*w,reach:.45+.31*w,read:.3+.48*w,track:.4+.38*w,quick:.58+.24*w,early:.24+.11*w};if(d.slow&&(E.react+=.1,E.reach-=.1,E.quick*=.82),d.giant&&(E.reach+=.12,E.react+=.1,E.quick*=.8),r){if(E.react+=.06*r,E.reach-=.07*r,E.quick*=1-.12*r,E.read*=1-.12*r,d.wall&&(d.wall=[Math.max(1,d.wall[0]-r),d.wall[1],d.wall[2]]),d.men&&p!=="g"){let B=Math.max(1,d.men.length-r);p==="b"?d.men=d.men.filter((T,v)=>v%2===0||r<2):d.men=d.men.slice(0,B)}d.sheet&&r>1&&d.sheet.length<2&&(d.sheet=[...d.sheet,{...d.sheet[0],x:-d.sheet[0].x}]),d.sheet&&(d.sheet=d.sheet.map(B=>({...B,r:Math.min(1.15,B.r+.17*r)}))),d.ring&&(d.ring.r+=.1*r,d.empty=1),d.mate&&(d.mate.r+=.1*r),d.wind&&(d.wind=[d.wind[0]*(1-.25*r),0]),d.swing&&r>1&&(d.empty=1),d.long&&(E.react+=.05*r,E.reach-=.04*r,r>1&&(d.wall=0))}h&&(a===1&&(E.read=.12,E.track=.1,E.early+=.12),a===2&&(E.react+=.09),a===4&&(E.reach+=.05,E.quick*=.85),a===7&&(E.read=.05,E.track=.12,E.react-=.03));let b=[15677268,9323768,16741414,15083073,41614,3286916];return{index:n,n:o,r:a,kind:p,main:l,kick:s,boss:h,aid:A+r,ease:r,title:h||sg[l][c%sg[l].length],tip:h?yb[a]:yd[l][1],how:yd[p],place:u,ball:d.ball,empty:!!d.empty,wallCount:d.wall?d.wall[0]:0,wallDist:d.wall?d.wall[1]:9.15,wallSide:d.wall?d.wall[2]:Math.sign(d.ball[0])||1,men:d.men||null,wind:d.wind||(u==="storm"?[(n%2?-1:1)*2.2*(1-.3*r),0]:null),grav:u==="moon"?4.2:0,sheet:d.sheet||null,ring:d.ring||null,mate:d.mate||null,out:d.out||(h&&a===5?3.2:0),home:d.home,swing:d.swing||0,long:d.long||0,low:d.low||0,giant:d.giant||0,near:d.near||0,shift:h&&a===6?1.25*g:0,keeper:E,kit:{shirt:b[n%6],socks:b[n%6],shorts:16777215},kicks:3,guide:n<10||A>0||r?"full":n<40?"short":"none"}}function Gr(n,e="U12",t=!1,i=0){let s=n+1,r=Eb.findIndex(p=>s<=p),o=[8,15,25,35,50].includes(s),a=t?0:Math.max(0,2-Jo.indexOf(e))+Math.min(2,i),l=(n-3)/49,c=Math.max(0,Math.min(1,(l>.42?.42+(l-.42)*.3:l)+(o?.12:0)-a*.085)),h=(n<3?[0,-5,7][n]:s===50?0:(n*7%13-6)*(1.4+r*.84))*wd,A=n<3?14+n:17.5+(r-1)*1.55+n*3%5*.66,u=[Math.sin(h)*A,.11,Math.max(n<3?13:17.2,Math.cos(h)*A)],f=[15677268,9323768,16741414,15083073,41614,3286916][n%6];return{index:n,n:s,r,kind:"w",main:"w",aid:a,title:"The wall",tip:yd[r>1?"w":n<3?"o":"s"][1],place:["day","day","night",["day","sunset","night"][n%3],"sunset","night"][r],ball:u,empty:n<3,wallCount:Math.max(0,r-1),wallDist:9.15+(n%3-1)*.46,wallSide:Math.sign(u[0])||1,keeper:{react:.34-.12*c,reach:.45+.33*c,read:.3+.5*c,track:.4+.4*c,quick:.58+.25*c,early:.24+.11*c},kit:{shirt:f,socks:f,shorts:16777215},kicks:3,guide:n<8||a>0?"full":n<25?"short":"none"}}var Ul,ur,Fs,vb,xb,Jo,ag,yd,sg,yb,wd,wn,Ar,wb,rg,_b,Mb,bb,og,Sb,Gi,Hr,Eb,Rh,Vr,Nl,_d=ct(()=>{Bh();Ul=["Backyard","School Team","Snow Day","City League","Storm Coast","Beach Cup","Canadian Cup","Neon Arena","World Championship","Moon Cup"],ur=Ul.map((n,e)=>(e+1)*10),Fs=100,vb={10:"Bear",20:"Fox",30:"Ice Guardian",40:"Thunder Keeper",50:"The Kraken",60:"Captain Crab",70:"The Moose",80:"Robo Gloves",90:"The Legend",100:"The Comet"},xb=["day","day","snow","sunset","storm","beach","night","neon","night","moon"],Jo=["U8","U10","U12","U14"],ag=["otsdrvthcB","swcjtkvmhB","dwfjrcgsxB","wqmkctnavB","iwfcijgrhB","dmtqkwbcxB","wagvnjfcmB","mrbtjqckxB","wnfgacbvmB","hrkcjmtqxB"],yd={o:["Open goal","The goal is empty. Swipe up from the ball!"],t:["Hit the holes","A sheet covers the goal. Shoot through a hole!"],s:["You and the keeper","Only the keeper. Find the bigger gap!"],d:["Around the dummies","Bend the ball around them!"],r:["Through the hoop","Through the hoop first, then into the goal!"],v:["From the side","You are at the side. Bend it into the far corner!"],h:["From halfway","The keeper is gone! Shoot from far, far away!"],c:["Find your friend","Aim at your friend. He heads it in!"],w:["The wall","Over the wall or around it. You choose!"],j:["They jump!","The wall jumps! Roll the ball under them."],k:["Chip the keeper","The keeper came out. Lift it over him!"],m:["The wall walks","The wall is walking. Wait for the gap!"],f:["Long shot","A long way out. Swipe fast!"],g:["The gap","Look, a gap in the wall! Shoot through it."],q:["From the corner flag","Aim in front of the goal, and bend it in!"],n:["So close!","So close! Everybody stands on the line. Go high!"],a:["The giant","The keeper is a giant, but he is slow. Go low and wide!"],i:["Strong wind","The wind pushes the ball. Aim against it!"],b:["Two walls","Two walls! Find your way past both."],x:["Three surprises","Three kicks, three different surprises!"]},sg={o:["Open goal"],t:["Hit the holes","Two holes","School fair","City fair","Holes in the sand","Neon holes","Moon holes"],s:["You and the keeper","Pick your corner","Keeper in the snow"],d:["Around the dummies","Snowman alley","Beach balls"],r:["Through the hoop","Snow hoop","Hoop in the storm","Neon hoop","Moon hoop"],v:["From the side","By the touchline","Side street","Wide in the final","World wide"],h:["From halfway","Half the pitch","Halfway in the storm","To the moon"],c:["Find your friend","Head it in","Snowy header","City header","Header in the rain","Beach header","Cup header","Neon header","World header","Flying header"],w:["The wall","Cold feet","Four in line","Wet wall","Sand wall","Cup wall","World wall"],j:["They jump!","Jump in the snow","Jump in the rain","Jump for the cup","Neon jumpers","Moon jump"],k:["Chip the keeper","City chip","Beach chip","Neon chip","Moon chip"],m:["The wall walks","Walking city","Crab walk","March of the wall","Neon march","World march","Moon walk"],f:["Long shot","Storm cannon","Cup cannon","World cannon"],g:["The gap","Gap in the storm","Mind the gap","World gap"],q:["From the corner flag","Beach corner","Neon corner","Moon corner"],n:["So close!","Too close?","Close in the final"],a:["The giant","The cup giant","The world giant"],i:["Strong wind","Even stronger wind"],b:["Two walls","Double neon","Double trouble"],x:["Three surprises","Beach surprises","Neon surprises","Moon surprises"]},yb=["Bear guards the middle. Go wide!","Fox moves too early. Bend it the other way!","The Ice Guardian is slow to start. Shoot fast!","Thunder Keeper jumps high. Stay low!","The Kraken has long arms. Find the very corner!","Captain Crab only walks sideways. Lift it over him!","The Moose stands on one side. Look at the open one!","Robo Gloves reads straight shots. Bend it!","The Legend can do everything. So can you!","The Comet is the last one. The cup is yours if you score!"],wd=Math.PI/180,wn=(n,e)=>[Math.sin(n*wd)*e,.11,Math.cos(n*wd)*e],Ar=(n,e,t)=>n+(e-n)*t;wb=(n,e,t,i,s=0)=>{let r=Math.hypot(e[0],e[2]),o=e[2]/r,a=-e[0]/r;return n.map(l=>({...l,mv:[o*t,a*t,i,s]}))},rg=[[-2.75,1.75],[2.75,1.75],[-2.75,.62],[2.75,.62],[0,1.8]],_b={o:(n,e,t)=>({ball:wn(e*[0,14,24][t],14+t*1.5),empty:1}),t:(n,e,t,i)=>{let s=Ar(.92,.56,n),r=i===0?[[0,1,2,3],[0,3],[1,2]][t]:[[0,3,4],[1,2],[e>0?0:1]][t];return{ball:wn(e*[4,17,26][t],15+t*1.4+3*n),empty:1,sheet:r.map(o=>({x:rg[o][0],y:rg[o][1],r:s}))}},s:(n,e,t)=>({ball:wn(e*[6,22,34][t],17+t*1.2+2*n)}),d:(n,e,t,i,s)=>{let r=wn(e*[5,18,29][t],17+t*1.3),o=3+(i>0);return{ball:r,empty:i===0,men:hr(r,e*-.3,6.5+t,o,0,{sp:.62,man:s})}},r:(n,e,t)=>{let i=wn(e*[3,20,31][t],16+t*1.3+3*n),s=.5,r=Ar(i[0],e*[0,-2,-1.4][t],s),o=i[2]*(1-s),a=Math.hypot(i[0],i[2]);return{ball:i,empty:n<.9||t!==2,slow:1,ring:{x:r,y:[1.5,1.7,1.9][t],z:o,r:Ar(1,.78,n),nx:i[0]/a,nz:i[2]/a}}},v:(n,e,t)=>{let i=wn(e*[44,52,58][t],20+t*1.4);return{ball:i,men:n<.1?[]:hr(i,e*2.6,9.15,1+Math.round(n*1.6),0)}},h:(n,e,t)=>({ball:wn(e*[2,16,26][t],36+t*3.5),empty:1,long:1}),c:(n,e,t)=>{let i=wn(e*[50,57,62][t],22+t*1.6),s=[6.4,7.4,6][t],r=-e*[.4,1.3,0][t];return{ball:i,mate:{x:r,z:s,r:Ar(1.05,.6,n)},men:n<.12?[]:[{x:r+e*2.4,z:s+1.5},{x:r-e*1.8,z:s-1.7},{x:r+e*3.2,z:s-.8}].slice(0,1+Math.round(n*2))}},w:(n,e,t)=>({ball:wn(e*[9,21,31][t],18.5+t*1.1+2*n),wall:[Math.min(4,2+Math.round(n*2.4)),9.15,e]}),j:(n,e,t)=>{let i=wn(e*[3,15,26][t],18+t+1.5*n),s=4+Math.round(n);return{ball:i,men:hr(i,e*-.2,9.15,s,0,{man:{jump:.62}}),low:1}},k:(n,e,t)=>({ball:wn(e*[2,18,29][t],21+t*1.5),out:Ar(5,6.8,n)}),m:(n,e,t)=>{let i=wn(e*[4,16,28][t],18.5+t*1.2);return{ball:i,men:wb(hr(i,0,9.15,3+Math.round(n)),i,Ar(2.1,1.7,n),Ar(3.6,2.7,n),t*.3)}},f:(n,e,t)=>({ball:wn(e*[6,20,31][t],27+t*2+2*n),wall:[1+Math.round(n*2),9.15,e],long:1,slow:1}),g:(n,e,t)=>{let i=wn(e*[3,14,25][t],18+t*1.2),s=Ar(1.75,1.35,n),r=-e*[1.6,2,2.2][t],o=2+Math.round(n);return{ball:i,men:[...hr(i,r,9.15,o,-(s/2+o*.25)),...hr(i,r,9.15,o,s/2+o*.25)]}},q:(n,e,t)=>({ball:[e*[24,25.5,27][t],.11,[4.5,3.2,2.4][t]],swing:1,slow:1}),n:(n,e,t)=>{let i=wn(e*[8,24,35][t],11.4+t*.9),s=4+Math.round(n);return{ball:i,men:Array.from({length:s},(r,o)=>({x:(o-(s-1)/2)*(4.6/(s-1)),z:.55})),home:-.02,near:1}},a:(n,e,t)=>({ball:wn(e*[5,19,30][t],19+t*1.2+2*n),wall:n>.6?[2,9.15,e]:0,giant:1}),i:(n,e,t,i)=>({ball:wn(e*[4,17,28][t],19+t*1.3),wall:i?[2,9.15,e]:0,wind:[(t===1?-1:1)*(4.5+i*2.5),0]}),b:(n,e,t)=>{let i=wn(e*[4,18,28][t],21+t*1.2),s=2+Math.round(n);return{ball:i,men:[...hr(i,e*1.7,7.5,s,0),...hr(i,-e*1.9,12.5,s,0)]}}},Mb=[[],[],"gjt","",[],"dqr","","mhc","","ktr"],bb=["swv","wks","wgf","wjv","iwf","kdm","wav","mjw","wgn","kjg"],og={},Sb=ag.join("").split("").map(n=>{let e=og[n]||0;return og[n]=e+1,e}),Gi=2,Hr=(n,e)=>{let t=n.tries&&n.tries[e]||0;return t<3?0:Math.min(3,t-2)};Eb=[3,8,15,25,35,50];Rh=n=>n.men||pd(n.ball,n.wallCount,n.wallDist,n.wallSide).players,Vr=()=>Math.floor((Date.now()-3456e5)/6048e5),Nl=(n,e)=>[8,15,25][e]+(n*5+e*3)%[7,10,10][e]});var Ol={};Qp(Ol,{CONTACT:()=>cg,DIVE_AT:()=>Db,KICKLEN:()=>Rb,angle:()=>Tb,cheer:()=>Zo,dive:()=>Lb,holdBall:()=>Fb,idle:()=>Kt,key:()=>ht,lerpPose:()=>Td,mix:()=>oe,poke:()=>Ob,run:()=>Pb,sat:()=>Rt,slide:()=>Nb,ss:()=>ne,stepover:()=>zb,strideRate:()=>Bb,strike:()=>Ib,stumble:()=>kb,throwBall:()=>Ub});function ht(n,e){if(e<=n[0][0])return n[0][1];let t=n.length;if(e>=n[t-1][0])return n[t-1][1];let i=0;for(;e>n[i+1][0];)i++;let[s,r]=n[i],[o,a]=n[i+1],l=o-s,c=(e-s)/l,h=i?(a-n[i-1][1])/(o-n[i-1][0])*l:0,A=i<t-2?(n[i+2][1]-r)/(n[i+2][0]-s)*l:0;return r+c*(h+c*(-3*r+3*a-2*h-A+c*(2*r-2*a+h+A)))}function Kt(n,e,t=0,i=0){let s=jn(e*2.1+t*3);n.set(tn());let r=.03+i*.05;n[C.py]=-.035-i*.13+s*.004,n[C.px]=jn(e*.9+t)*.012,n[C.cpitch]=.05+i*.42+s*.012,n[C.ppitch]=i*.22,n[C.hpitch]=-i*.05,n[C.pz]=-i*.05;for(let[o,a]of[[C.L,1],[C.R,-1]])n[o]=a*(.105+r),n[o+1]=St,n[o+2]=a*.03,n[o+4]=.22,n[o+6]=.2;for(let o of[C.AL,C.AR])n[o]=.12+i*.55+s*.02,n[o+1]=.16+i*.42,n[o+3]=.35+i*.55,n[o+2]=.3;return n}function Cb(n,e,t,i,s){if(n<e){let r=n/e;Qi.d=oe(t,-t,r);let o=ne(.62,1,r);Qi.y=St+o*(.055+.045*s),Qi.t=o*(.75+.25*s)-ne(.22,0,r)*(.28-.1*s)}else{let r=(n-e)/(1-e),o=r*r*(3-2*r)*.75+r*.25;Qi.d=oe(-t,t*(1+.12*s*(1-r)),o);let a=jn(pi*Ed(1,r*1.18))*(1-r*.35);Qi.y=St+.1*(1-ne(0,.25,r))*1+i*a,Qi.t=oe(1,-.28,ne(.1,.75,r))+s*.55*a*(1-r)}}function Pb(n,e,t,i,s,r={}){let o=ne(1.2,5.2,e),a=.42+.17*e,l=oe(.6,.36,ne(.5,5,e)),c=a*l,h=oe(.07,.36,o);n.set(tn());let A=bd(Ko*2*s),u=r.low||0,f=0;for(let[g,m]of[[C.L,1],[C.R,-1]]){let d=(s+f++*.5)%1;Cb(d,l,c,h,o);let w=oe(.095,.052,o)+Sd(t)*.05;n[g]=m*w+t*Qi.d,n[g+2]=i*Qi.d+.02*o,n[g+1]=Qi.y,n[g+3]=Qi.t*i,n[g+4]=.1,n[g+6]=.06,lg[f-1]=Qi.d/c}let p=lg[0];n[C.py]=-.04-.035*o+.024*o*-A*-1+.008*A-u*.08,n[C.pz]=-.02*o,n[C.pyaw]=-p*.17*o*i,n[C.ppitch]=.1*o,n[C.proll]=.05*o*jn(Ko*s+.6),n[C.cpitch]=oe(.05,.27,o)*Ih(.25,i)+u*.25,n[C.cyaw]=p*.24*(.3+.7*o)*i,n[C.croll]=-n[C.proll]*.7,n[C.hpitch]=.02,n[C.hyaw]=0;for(let[g,m]of[[C.AL,-1],[C.AR,1]]){let d=m*p;n[g]=.12*o+d*oe(.28,.92,o),n[g+1]=oe(.14,.2,o)+(d<0?.1*o:0),n[g+3]=oe(.35,1.55,o)+(d>0?.25*o:-.15*o),n[g+2]=.35*o+(d>0?.35*o:0)}return n}function Ib(n,e,t){let i=cg[e.style],s=e.foot,r=s>0?C.L:C.R,o=s>0?C.R:C.L,a=s>0?C.AR:C.AL,l=s>0?C.AL:C.AR,c=t/i,h=e.pow??.8,A=jn(e.dir),u=bd(e.dir),f=u,p=-A,g=(H,Q)=>[e.bx+A*H+f*Q,e.bz+u*H+p*Q],m=e.style,d=m==="curl"?1:m==="pass"?1.25:0,w=g(-.03,-s*.21);n[o]=w[0],n[o+2]=w[1]-(e.slip||0),n[o+1]=St+.05*(1-ne(.1,.5,c))+(c>1.5?.05*ne(1.5,2,c)*h:0),n[o+3]=-.18*(1-ne(.2,.55,c))+.5*ne(1.35,2,c)*h,n[o+4]=-s*-e.dir*1+0,n[o+6]=.1;let E,b,B,T,v,_=0;m==="pass"?(E=ht([[0,-.18],[.55,-.42],[1,-.1],[1.5,.24],[2.2,.34],[2.9,.05]],c),b=ht([[0,s*.06],[1,0],[2.9,s*.1]],c),B=ht([[0,St],[.55,.2],[1,.125],[1.5,.17],[2.2,.24],[2.9,St]],c),T=-.12,v=ne(.2,.8,c)*(1-ne(1.8,2.8,c))*78*Md):m==="curl"?(E=ht([[0,-.2],[.55,-.62],[.82,-.38],[1,-.11],[1.35,.3],[1.9,.5],[2.6,.38],[3.2,.05]],c),b=ht([[0,s*.08],[.55,s*.24],[1,s*.015],[1.35,-s*.16],[1.9,-s*.34],[2.6,-s*.22],[3.2,s*.1]],c),B=ht([[0,St],[.55,.4],[.82,.24],[1,.135],[1.35,.33],[1.9,.62],[2.6,.35],[3.2,St]],c),T=ht([[0,0],[.55,.7],[1,.12],[1.9,-.1],[3.2,0]],c),v=ne(.3,.9,c)*(1-ne(1.3,2.4,c))*52*Md,_=-.18*ne(.6,1,c)*(1-ne(1.3,2,c))):m==="chip"?(E=ht([[0,-.2],[.55,-.5],[1,-.1],[1.35,.1],[1.9,.16],[2.8,.05]],c),b=0,B=ht([[0,St],[.55,.32],[1,.1],[1.35,.26],[1.9,.34],[2.8,St]],c),T=ht([[0,0],[.55,.6],[1,.05],[1.35,-.55],[2.8,0]],c),v=.12):(E=ht([[0,-.2],[.5,-.66],[.8,-.44],[1,-.115],[1.3,.36],[1.75,.62],[2.5,.42],[3.1,.05]],c),b=ht([[0,s*.08],[.5,s*.16],[1,s*.01],[1.75,-s*.14],[3.1,s*.1]],c),B=ht([[0,St],[.5,.5],[.8,.3],[1,.165],[1.3,.4],[1.75,.74+.12*h],[2.5,.38],[3.1,St]],c),T=ht([[0,0],[.5,1.25],[.85,1.05],[1,.88],[1.3,.8],[1.75,.35],[3.1,0]],c),v=ne(.4,.9,c)*(1-ne(1.2,2,c))*.24);let L=g(E,b);n[r]=L[0],n[r+2]=L[1],n[r+1]=Ih(St*.8,B),n[r+3]=T,n[r+4]=v+s*e.dir,n[r+5]=_,n[r+6]=v*.62+.12*ne(.2,.6,c)*(1-ne(.9,1.2,c));let y=m==="pass"?.45:m==="chip"?.6:1,P=ht([[0,0],[.5,-.62],[1,.08],[1.6,.55],[3,0]],c)*y;n[C.pyaw]=e.dir*.8-s*-1*P*-1,n[C.cyaw]=e.dir*.7+s*ht([[0,0],[.5,.42],[1,-.05],[1.6,-.42],[3,0]],c)*y*1;let R=w[0]*.62,U=w[1]*.55;n[C.px]=oe(n[C.px],R,ne(0,.6,c)*(1-ne(2,3,c))),n[C.pz]=oe(n[C.pz],U-.13*ne(.1,.6,c)*y+.12*ne(1,1.7,c)*y,ne(0,.6,c)*(1-ne(2.2,3,c))),n[C.py]=-.075-.03*ne(0,.7,c)*(1-ne(1,1.6,c))+.03*ne(1.1,1.8,c)*(1-ne(2,2.8,c))*h,n[C.ppitch]=ht([[0,.08],[.5,.16],[1,-.1],[1.7,-.26*y],[3,.03]],c),n[C.proll]=s*ht([[0,0],[.6,.16],[1,.22],[1.8,.14],[3,0]],c)*y*(m==="curl"?1.35:1),n[C.cpitch]=ht([[0,.12],[.5,.05],[1,.26],[1.7,.2],[3,.08]],c)*(e.h>.5?.4:1)-(e.h>.5?.1*ne(.6,1.2,c):0),n[C.croll]=s*ht([[0,0],[.6,.14],[1,.24],[1.8,.12],[3,0]],c)*y*(m==="curl"?1.5:1),n[C.hyaw]=e.dir*.5*ne(1.2,1.9,c),n[C.hpitch]=.42*ne(.1,.5,c)*(1-ne(1.25,1.7,c));let I=y;return n[a]=ht([[0,.2],[.5,.35],[1,.25],[1.7,.5],[3,.2]],c),n[a+1]=ht([[0,.3],[.5,1.35],[1,1.05],[1.7,.45],[3,.2]],c)*I+(1-I)*.4,n[a+3]=ht([[0,.6],[.5,.35],[1.7,1],[3,.5]],c),n[a+2]=0,n[l]=ht([[0,.1],[.5,.55],[1,-.5],[1.7,-1],[3,.1]],c)*I,n[l+1]=ht([[0,.2],[1,.6],[1.7,.8],[3,.2]],c)*I,n[l+3]=.55,n[l+2]=0,n}function Lb(n,e,t){let i=e.dir<0?-1:1,s=Sd(e.dir),r=ne(0,.16,t),o=ne(.12,.36,t),a=ne(.42,.66,t),l=ne(1.25,1.8,t),c=s*(72+14*a)*Md*o*(1-l);Kt(n,t,0,.9*(1-l));let h=e.high*.62*jn(pi*Rt((t-.12)/.62))*s+(1-s)*e.high*.35*jn(pi*Rt((t-.1)/.6)),A=s*(1-l);n[C.rroll]=-i*c,n[C.ry]=h+A*oe(0,.115,o)*1;let u=i>0?C.L:C.R,f=i>0?C.R:C.L;return n[C.py]=oe(n[C.py],-.05,o*A)-.08*r*(1-o),n[u+1]=oe(n[u+1],.16,o*A),n[u+2]=oe(n[u+2],-.18,o*A),n[u+3]=oe(0,.7,o*A),n[f+1]=oe(n[f+1],.34,o*A),n[f]=oe(n[f],i*-.12,o*A),n[f+2]=oe(n[f+2],.1,o*A),n[f+3]=oe(0,.5,o*A),n[C.cpitch]=oe(n[C.cpitch],.12,o),n[C.croll]=-i*.22*o*A,n[C.hpitch]=0,n[C.hold]=ne(.06,.28,t)*(1-l),n[C.hx]=oe(0,i*.05,s*o),n[C.hy]=oe(.95+e.high*.75,1.72,s*o),n[C.hz]=oe(.36,.2,o),n[C.spread]=.1,n}function Fb(n,e=1){return n[C.hold]=e,n[C.hx]=0,n[C.hy]=1.02,n[C.hz]=.27,n[C.spread]=.105,n[C.cpitch]=Ih(n[C.cpitch],.1),n}function Ub(n,e){let t=e/.5;return Kt(n,e),n[C.AR]=ht([[0,.6],[.4,-2.2],[.55,-3],[.75,1.4],[1,.6]].map(i=>[i[0],i[1]]),t),n[C.AR]=ht([[0,1.2],[.45,2.75],[.7,1.5],[1,.3]],t),n[C.AR+3]=ht([[0,1],[.45,1.3],[.68,.1],[1,.4]],t),n[C.AR+1]=.25,n[C.AL]=ht([[0,.8],[.4,1.3],[.8,-.3],[1,0]],t),n[C.cyaw]=ht([[0,0],[.45,-.55],[.75,.5],[1,0]],t),n[C.cpitch]=ht([[0,.05],[.45,-.12],[.75,.32],[1,.05]],t),n[C.L+2]=.18,n[C.R+2]=-.16,n}function Nb(n,e,t){let i=ne(0,.16,t),s=ne(.55,.95,t),r=i*(1-s),o=e.foot||1,a=o>0?C.L:C.R,l=o>0?C.R:C.L;return Kt(n,t),n[C.py]=oe(n[C.py],-.6,r),n[C.pz]=-.28*r,n[C.ppitch]=-.85*r,n[C.cpitch]=oe(.05,-.52,r),n[C.hpitch]=.1,n[C.proll]=o*.25*r,n[a]=oe(n[a],o*.04,r),n[a+1]=oe(St,.13,r),n[a+2]=oe(0,.52,r),n[a+3]=oe(0,-.5,r),n[l]=oe(n[l],-o*.12,r),n[l+1]=oe(St,.1,r),n[l+2]=oe(0,.1,r),n[l+3]=oe(0,.5,r),n[l+6]=.9*r,n[C.AL]=oe(.1,-.7,r),n[C.AR]=oe(.1,-.7,r),n[C.AL+1]=n[C.AR+1]=oe(.2,.85,r),n[C.AL+3]=n[C.AR+3]=.35,n}function Ob(n,e,t){let i=ne(0,.1,t)*(1-ne(.22,.42,t)),s=e.foot>0?C.L:C.R;return n[s]=oe(n[s],e.bx,i),n[s+2]=oe(n[s+2],Ed(.55,e.bz),i),n[s+1]=oe(n[s+1],.12,i),n[s+3]=oe(n[s+3],-.1,i),n[C.py]-=.1*i,n[C.pz]+=.1*i,n[C.cpitch]+=.2*i,n[C.AL+1]+=.5*i,n[C.AR+1]+=.5*i,n}function kb(n,e){let t=jn(pi*Rt(e/.75));return n[C.cpitch]+=.7*t,n[C.py]-=.1*t,n[C.AL]+=1.1*t,n[C.AR]+=.9*t,n[C.AL+1]+=.7*t,n[C.AR+1]+=.8*t,n[C.hpitch]+=.2*t,n}function zb(n,e,t){let i=Rt(e/.42),s=jn(pi*i),r=t>0?C.L:C.R,o=-pi*.75+i*Ko*.8;return n[r]=oe(n[r],t*(.02+.22*bd(o+pi*.5)),s),n[r+2]=oe(n[r+2],.36+.17*jn(o+pi*.5),s),n[r+1]=oe(n[r+1],.27,s),n[r+3]=oe(n[r+3],.3,s),n[C.pyaw]+=-t*.35*s,n[C.cyaw]+=t*.45*s,n[C.croll]+=-t*.2*s,n[C.px]+=t*.06*s,n[C.py]-=.04*s,n[C.AL+1]+=.6*s,n[C.AR+1]+=.6*s,n}function Zo(n,e,t,i=0){let s=t+i*.17;if(e==="jump"){let r=s*1.25%1,o=jn(pi*Rt((r-.22)/.6));Kt(n,t);let a=ne(0,.18,r)*(1-ne(.2,.3,r))+ne(.82,.9,r)*(1-ne(.92,1,r));n[C.ry]=.34*o,n[C.py]-=.13*a;for(let c of[C.L,C.R])n[c+3]=.8*o,n[c+1]=St+.05*o,n[c+2]=-.14*o;let l=ne(.12,.3,r)*(1-ne(.85,1,r));n[C.AL]=oe(1.2,2.9,l),n[C.AR]=oe(1.2,2.9,l),n[C.AL+1]=n[C.AR+1]=.32,n[C.AL+3]=n[C.AR+3]=oe(1.3,.35,l),n[C.hpitch]=-.25*o,n[C.cpitch]=-.1*o}else if(e==="slide"){let r=ne(0,.3,t);Kt(n,t),n[C.py]=oe(-.035,-.4,r),n[C.ppitch]=-.22*r,n[C.cpitch]=-.42*r,n[C.hpitch]=-.35*r;for(let[a,l]of[[C.L,1],[C.R,-1]])n[a]=l*oe(.1,.16,r),n[a+2]=oe(0,-.38,r),n[a+1]=oe(St,.07,r),n[a+3]=1.45*r,n[a+6]=.25;let o=jn(t*9)*.08;n[C.AL]=n[C.AR]=oe(.2,.55+o,r),n[C.AL+1]=n[C.AR+1]=oe(.2,1.75+o,r),n[C.AL+3]=n[C.AR+3]=oe(.4,.35,r)}else if(e==="pump"){Kt(n,t);let r=Sd(jn(s*5));n[C.py]-=.03*r,n[C.AR]=oe(1.9,2.6,r),n[C.AR+1]=.2,n[C.AR+3]=oe(1.7,1,r),n[C.AL]=.5,n[C.AL+3]=1.4,n[C.AL+1]=.3,n[C.cyaw]=-.25,n[C.hpitch]=-.15,n[C.croll]=.08*jn(s*5)}else e==="sad"&&(Kt(n,t),n[C.cpitch]=.22,n[C.hpitch]=.55,n[C.AL]=n[C.AR]=.5,n[C.AL+1]=n[C.AR+1]=.62,n[C.AL+3]=n[C.AR+3]=1.75,n[C.AL+2]=n[C.AR+2]=.9);return n}var jn,bd,Sd,Ed,Ih,pi,zC,HC,GC,VC,Ko,Rt,ne,oe,Md,Tb,Td,lg,Qi,Bb,cg,Rb,Db,jo=ct(()=>{Is();({sin:jn,cos:bd,abs:Sd,min:Ed,max:Ih,PI:pi,exp:zC,sign:HC,hypot:GC,atan2:VC}=Math),Ko=pi*2,Rt=n=>Ed(1,Ih(0,n)),ne=(n,e,t)=>(t=Rt((t-n)/(e-n)),t*t*(3-2*t)),oe=(n,e,t)=>n+(e-n)*t,Md=pi/180,Tb=(n,e)=>{let t=(e-n)%Ko;return t>pi&&(t-=Ko),t<-pi&&(t+=Ko),t},Td=(n,e,t,i)=>{for(let s=0;s<C.N;s++)n[s]=e[s]+(t[s]-e[s])*i;return n};lg=[0,0],Qi={y:0,d:0,t:0};Bb=n=>n/(2*(.42+.17*n)),cg={laces:.24,curl:.25,pass:.16,chip:.2,volley:.24},Rb={laces:.78,curl:.8,pass:.46,chip:.6,volley:.8};Db=.34});var hg,Ag=ct(()=>{hg={power:{q0:-1,n:142,d:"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"},wrap:{q0:-1,n:142,d:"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"},low:{q0:-1,n:142,d:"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"},firm:{q0:-1,n:141,d:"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"}}});function Dh(n,e,t,i){let s=Pd(0,Vb(e.n-1.001,(t-e.q0)*60)),r=s|0,o=s-r,a=r*ug,l=a+ug,c=e.d,h=u=>(c[a+u]+(c[l+u]-c[a+u])*o)/4e3,A=i>0;for(let u=0;u<41;u++)n[u]=0;for(let u=0;u<11;u++)n[u]=h(u);for(let u=0;u<7;u++)n[(A?C.L:C.R)+u]=h(11+u),n[(A?C.R:C.L)+u]=h(18+u);for(let u=0;u<4;u++)n[(A?C.AL:C.AR)+u]=h(25+u),n[(A?C.AR:C.AL)+u]=h(29+u);if(!A)for(let u of[C.px,C.pyaw,C.proll,C.cyaw,C.croll,C.hyaw,C.L,C.R])n[u]=-n[u];return[h(41)*i,h(42),h(43)*i]}function fg(n,e){let t=tn(),i=Dh(t,n,0,e),s=e>0?C.R:C.L,r=Gb(i[2]),o=pg(i[2]);return[-(i[0]+r*t[s]+o*t[s+2]),-(i[1]-o*t[s]+r*t[s+2])]}function gg(n,e,t){let i=Dh(t,n.c,e,n.s);if(i[0]+=n.o[0],i[1]+=n.o[1],n.run&&e<-.12){let s=1-ne(-.4,-.12,e),r=Dh(dg,n.run,e,n.s);Td(t,t,dg,s),i[0]=oe(i[0],r[0]+n.ro[0],s),i[1]=oe(i[1],r[1]+n.ro[1],s),i[2]=oe(i[2],r[2],s)}return i}function vg(n,e){let t=Qb[n],i=Bd[t.clip],s={type:n,W:t,c:i,s:e,run:t.run&&Bd[t.run]},r=tn(),o=Dh(r,i,0,e),a=e>0?C.R:C.L;return s.fix={y:t.h-r[a+1],pitch:t.pitch*Cd-r[a+3],yaw:t.yaw*Cd-(r[a+4]+(e>0?-1:1)*o[2]),roll:t.roll*Cd-r[a+5]*.6,knee:t.knee},s.o=fg(i,e),s.run&&(s.ro=fg(s.run,e)),s}function xg(n,e,t){let{W:i,s}=n,r=n.fix,o=s>0?C.R:C.L,a=s>0?C.L:C.R,l=ne(-.13,-.015,t)*(1-ne(.05+(i.hold||0),.34+(i.hold||0),t)),c=ne(-.075,-.005,t)*(1-ne(0,.09,t)),h=ne(-.13,-.015,t)*(1-ne(.1,.46,t)),A=ne(.01,.2,t)*(1-ne(.34,.62,t));e[o+1]+=r.y*c+i.rise*A,e[o+3]+=r.pitch*h,e[o+4]+=r.yaw*l,e[o+5]=oe(e[o+5],i.roll*mg/180,l),e[o+6]+=r.knee*ne(-.16,-.02,t)*(1-ne(.1,.36,t)),e[o]+=s*i.across*A,e[o+1]=Pd(e[o+1],St*.95+Pd(0,pg(e[o+3]))*.105),n.type==="outside"&&(e[C.cyaw]+=s*.16*A,e[C.proll]+=0),n.type==="chip"&&(e[C.cpitch]-=.14*ne(-.1,.02,t)*(1-ne(.2,.5,t)),e[o+3]-=.5*ne(0,.1,t)*(1-ne(.3,.5,t)))}var pg,Gb,Pd,Vb,mg,Cd,Bd,ug,Qb,dg,yg=ct(()=>{Is();jo();Ag();({sin:pg,cos:Gb,max:Pd,min:Vb,PI:mg}=Math),Cd=mg/180,Bd={};for(let[n,e]of Object.entries(hg)){let t=atob(e.d),i=new Uint8Array(t.length);for(let s=0;s<t.length;s++)i[s]=t.charCodeAt(s);Bd[n]={q0:e.q0,n:e.n,d:new Int16Array(i.buffer)}}ug=44,Qb={inside:{clip:"wrap",run:"firm",fwd:-.128,side:.05,h:.15,pitch:12,yaw:56,roll:-12,knee:.3,across:.05,rise:.06},outside:{clip:"power",fwd:-.145,side:-.056,h:.165,pitch:36,yaw:-44,roll:12,knee:-.46,hold:.12,across:.2,rise:-.12},laces:{clip:"power",fwd:-.15,side:.012,h:.18,pitch:44,yaw:10,roll:0,knee:0,across:0,rise:0},dip:{clip:"firm",fwd:-.15,side:.012,h:.18,pitch:40,yaw:12,roll:0,knee:0,across:0,rise:0},knuckle:{clip:"low",fwd:-.145,side:.02,h:.165,pitch:26,yaw:26,roll:0,knee:.05,across:-.04,rise:0},chip:{clip:"low",fwd:-.135,side:.012,h:.112,pitch:10,yaw:18,roll:0,knee:0,across:-.05,rise:.05},push:{clip:"low",fwd:-.12,side:.052,h:.13,pitch:4,yaw:66,roll:-10,knee:.34,across:-.06,rise:-.05}};dg=tn()});function Lh(n,e){let t=n.clone().negate().normalize(),i=new Us().crossVectors(t,e).normalize(),s=new Us().crossVectors(i,t);return Uh.makeBasis(i,t,s),new Gl().setFromRotationMatrix(Uh)}function zl(n,e){let t=n.length;if(e<=n[0][0])return n[0][1];if(e>=n[t-1][0])return n[t-1][1];let i=0;for(;e>n[i+1][0];)i++;let s=p=>(n[p+1][1]-n[p][1])/(n[p+1][0]-n[p][0]),r=p=>{if(p<=0)return 0;if(p>=t-1)return s(t-2);let g=s(p-1),m=s(p);return g*m<=0?0:2*g*m/(g+m)},o=n[i+1][0]-n[i][0],a=(e-n[i][0])/o,l=n[i][1],c=n[i+1][1],h=r(i)*o,A=r(i+1)*o,u=a*a,f=u*a;return l*(2*f-3*u+1)+h*(f-2*u+a)+c*(3*u-2*f)+A*(f-u)}function _g(n,e,t,i,s,r){let o=e.clone().sub(n),a=o.length(),l=(i+s)*.998,c=1;a>l&&(r&&(c=Fn(r,a/l)),a=Fn(a,l*c)),i*=c,s*=c,o.normalize();let h=(a*a+i*i-s*s)/(2*a),A=Math.sqrt(Gt(0,i*i-h*h)),u=t.clone().addScaledVector(o,-t.dot(o));return u.lengthSq()<1e-4&&u.set(0,0,1).addScaledVector(o,-o.z),u.normalize(),{mid:n.clone().addScaledVector(o,h).addScaledVector(u,A),end:n.clone().addScaledVector(o,a),p:u}}function Jb(n,e){let t=n.P,i=t.bones;n.keeperSet||(t.set(tn(),0,0,0),n.keeperSet=1),t.group.position.set(0,0,0),t.group.rotation.set(0,0,0),t.tilt.position.set(0,0,0),t.tilt.rotation.set(0,0,0);let{pq:s,cq:r}=e,o=s.clone().slerp(r,.5),a=(g,m,d,w)=>{i[g].position.copy($n[g]).sub($n[m]).applyQuaternion(d).add(i[m].position),i[g].quaternion.copy(w)};i[0].position.copy(e.hip).divideScalar(Hl),i[0].quaternion.copy(s),a(1,0,s,o),a(2,1,o,r);let l=i[2].position.clone().add(We(0,.36,0).applyQuaternion(r)),c=e.look.clone().divideScalar(Hl).sub(l).normalize(),h=We(0,1,0).applyQuaternion(r).lerp(Mg,.35).normalize(),A=new Us().crossVectors(h,c).normalize(),u=new Us().crossVectors(c,A);Uh.makeBasis(A,u,c);let f=new Gl().setFromRotationMatrix(Uh),p=r.angleTo(f);p>1.05&&(f=r.clone().slerp(f,1.05/p)),e.nod&&f.multiply(En(e.nod)),a(3,2,r,r.clone().slerp(f,.45)),a(4,3,i[3].quaternion,f);for(let g of["L","R"]){let m=g==="L"?1:-1,d=kl["arm"+g],w=e.hands[g],E=$n[d].clone().sub($n[2]).applyQuaternion(r).add(i[2].position),b=w.p.clone().divideScalar(Hl),B=b.clone().sub(E).normalize(),T=ne(.4,.52,b.distanceTo(E));E.addScaledVector(B,.045*T),b.addScaledVector(B,-.055);let v=_g(E,b,w.pole,$n[kl["fore"+g]].distanceTo($n[d]),$n[kl["hand"+g]].distanceTo($n[kl["fore"+g]]),1.07),_=v.p.clone().negate(),L=is(-m*qb);i[d].position.copy(E),i[d].quaternion.copy(Lh(v.mid.clone().sub(E),_)).multiply(L),i[d+1].position.copy(v.mid),i[d+1].quaternion.copy(Lh(v.end.clone().sub(v.mid),_)).multiply(L),i[d+2].position.copy(v.end),i[d+2].quaternion.copy(i[d+1].quaternion),i[d+2].scale.setScalar(1.26);let y=e.feet[g],P=kl["thigh"+g],R=$n[P].clone().sub($n[0]).applyQuaternion(s).add(i[0].position),U=_g(R,y.p.clone().divideScalar(Hl),y.pole,$n[P].distanceTo($n[P+1]),$n[P+1].distanceTo($n[P+2]));U.mid.y<.075&&(U.mid.y=.075),U.end.y<.06&&(U.end.y=.06),i[P].position.copy(R),i[P].quaternion.copy(Lh(U.mid.clone().sub(R),U.p)),i[P+1].position.copy(U.mid);let I=Lh(U.end.clone().sub(U.mid),U.p);i[P+1].quaternion.copy(I);let H=y.q.clone().slerp(I.clone().multiply(En(y.toe??.55)),y.free||0);i[P+2].position.copy(U.end),i[P+2].quaternion.copy(H),a(P+3,P+2,H,H),!y.free&&y.heel>0&&i[P+3].quaternion.multiply(En(-Fn(y.heel,.7)))}}function Oh(n){let{x:e,z:t,time:i,ball:s}=n,r=n.crouch||0,o=n.hop||0,a=un(ns*Rt(o/.8)),l=ne(.72,1,o),c=(1-ne(0,.3,o))*(n.calm??1),h=i*4.4,A=un(h)*c,u={feet:{},hands:{}},f=.24+.07*l+.05*r,p=.8-.075*l-.1*r+.012*$o(h*2)*c;u.hip=We(e+.045*A,p+.075*a,t-.1-.03*l);let g=.42+.1*l+.12*r;u.pq=is(-.035*A).multiply(En(.34+.08*l+.1*r)),u.cq=is(.03*A).multiply(En(g)),u.look=s||We(e,1,t+9);for(let[m,d]of[["L",1],["R",-1]]){let w=Gt(0,-d*A-.25)*.05*c,E=.16+.18*l+w*5;u.feet[m]={p:We(e+d*(f+0),ea+un(E)*.115+w+.06*a,t),q:Qr(d*.26).multiply(En(E)),heel:E,pole:We(d*.32,0,1),free:0},u.hands[m]={p:We(e+.03*A+d*(.33+.05*l),.8+.02*un(h+d)*c-.03*l+.05*a,t+.42),pole:We(d*.75,-.65,-.25)}}return u}function Kb(n){let{x:e,z:t,time:i,t:s,D:r,G:o,ball:a}=n,l=Id(o.x-e)||1,c=s/r,h=Gt(0,s-r),A=Fh(o.x-e),u=Gt(.16,Fn(2.35,o.y)),f=l>0?"L":"R",p=l>0?"R":"L",g={feet:{},hands:{}},m=Oh({...n,hop:1,crouch:.25}),d=Gt(.32,Fn(1.62,Wb(A-.12,u-.52))),w=.99,E=We(o.x-l*w*un(d),Gt(.24,u-w*$o(d)),o.z-.16),b=E.y,B=Fn(.42,.1+.17*A),T=.72,v=Fh(E.x-m.hip.x)*1.45/r,_=c<=0?0:c<T?1.0069*c*c:.522+1.707*(c-T),L=Fn(.6,v*.17),y=oe(m.hip.x,E.x,Fn(1,_))+l*L*(1-Math.exp(-h/.17)),P=m.hip.y,R=.185,U=c<1?zl([[0,P],[.3,Fn(P,.66)-.03*(1-b)],[T,oe(.58,b,.6)],[1,b]],c):0,I=c<1?0:(b-oe(.58,b,.6))/(r*.28)*.16,H=b+I*h-4.9*h*h,Q=(I+Math.sqrt(Gt(0,I*I+19.6*Gt(0,b-R))))/9.8;c>=1&&(U=h<Q?Gt(R,H):R+.035*un(ns*Rt((h-Q)/.22))*Rt(b-.2)),g.hip=We(y,U,oe(m.hip.z,E.z,ne(.05,1,c))+.05*ne(0,.4,h));let G=ne(0,Q+.05,h),q=ne(Q+.05,Q+.55,h),z=1.5,Y=d+(z-d)*G,K=zl([[0,0],[.18,.09],[.42,.36],[T,.73],[1,1]],c),se=zl([[0,0],[.18,.2],[.42,.54],[T,.86],[1,1.03]],c),Be=l*(.42*ne(.05,.5,c)*(1-.45*ne(.6,1,c))+.3*G),j=un(ns*Rt(c))*0;g.pq=is(-l*(c<1?d*K:oe(d,z+.03,G))).multiply(Qr(Be*.8)).multiply(En(oe(.42,.1,ne(.25,.9,c))+.1*G+.1*q)),g.cq=is(-l*(c<1?d*se:oe(d*1.03,z-.1,G)-.16*q)).multiply(Qr(Be)).multiply(En(oe(.52,-.04,ne(.25,.95,c))+.12*G+.16*q));let ue=(an,...k)=>We(...k).applyQuaternion(an).add(g.hip),be=(an,...k)=>We(...k).applyQuaternion(an),Le=e+l*oe(.31,.31+B,ne(0,.24,c)),ye=zl([[0,.34],[.1,.25],[.24,.1],[.45,.16],[.62,.55],[.8,1.15]],c),He=un(ns*Rt(c/.24))*.05,Ot={p:We(Le+l*un(ye)*.03,ea+un(Fn(ye,1.3))*.135+He,t+.04*ne(0,.3,c)+(1-$o(ye))*.1),q:Qr(l*oe(.26,.72,ne(0,.24,c))).multiply(En(ye)),heel:ye,pole:We(l*.75,.1,1),free:0},Ue={p:ue(g.pq,l*.07,-.86+.05*Rt(h/.3)+.1*q,-.13-.1*q),q:g.pq.clone(),pole:be(g.pq,l*.15,0,1),free:1,toe:.85};g.feet[f]=Rd(Ot,Ue,ne(.76,1.02,c));let st=zl([[0,.34],[.2,.42],[.45,.95],[.6,1.25]],c),pt={p:We(e-l*.31+l*.03*ne(.3,.6,c),ea+un(Fn(st,1.3))*.135,t+(1-$o(st))*.1),q:Qr(-l*.2+l*.35*ne(.1,.5,c)).multiply(En(st)),heel:st,pole:We(-l*.1+l*.35*ne(.1,.5,c),.05,1),free:0},qe=ne(.62,1.05,c)*(1-.55*ne(Q*.4,Q+.12,h)),on={p:ue(g.pq,-l*(.13+.1*qe-.1*G),-.8+.4*qe+.12*q,-.1+.24*qe+.16*G),q:g.pq.clone(),pole:be(g.pq,-l*(.55-.35*G),.35,1),free:1,toe:.75};g.feet[p]=Rd(pt,on,ne(.5,.86,c));let kt=ne(.22,.97,c),Tn=ne(.3,1,c),Mt=un(ns*Rt(c/.42))*.1,ri=be(g.pq,1,0,0),Wt=ue(g.cq,0,w,.16),Cn=c<1?o.clone().add(We(g.hip.x-E.x,g.hip.y-E.y,g.hip.z-E.z).multiplyScalar(1-ne(.75,1,c))):Wt.clone(),Yn=ne(0,.12,h);c>=1&&Cn.copy(o).add(We(g.hip.x-E.x,g.hip.y-E.y,0)).lerp(Wt,Yn);for(let[an,k,zn]of[[f,l,kt],[p,-l,Tn]]){let xt=m.hands[an].p.clone().sub(m.hip).applyQuaternion(is(-l*d*se*.7)).add(g.hip);xt.y-=Mt,xt.z-=Mt*.4;let dt=Cn.clone().addScaledVector(ri,k*.095).addScaledVector(be(g.cq,0,1,0),k===l?.02:-.02);if(n.held)dt.copy(Cn).addScaledVector(ri,k*.12).lerp(ue(g.cq,k*.12,.34,.36),ne(.03,.4,h));else{let pe=ue(g.cq,k*.1,k===l?.88:.8,k===l?.2:.3);pe.y=Gt(k===l?.1:.13,pe.y),dt.lerp(pe,q)}dt.y=Gt(.105,dt.y),g.hands[an]={p:xt.lerp(dt,zn).addScaledVector(be(g.cq,-k*.25*(k===l?0:1),.25,1),.24*un(ns*zn)),pole:We(k*.6,-.6,-.35).lerp(be(g.cq,k*.55,-.2,-.75),kt)}}return g.look=c<1?o.clone().lerp(a||o,.6):n.held?o.clone().lerp(We(g.hip.x,1,t+8),ne(.3,.6,h)):(a||o).clone(),g.nod=n.sad?.35*q:0,c>=1&&g.look.distanceTo(g.hip)>12&&g.look.copy(o),g}function Zb(n){let{x:e,z:t,t:i,D:s,G:r,time:o}=n,a=i/s,l=Oh({...n,hop:1,crouch:.1}),c=ne(.15,1,a),h=Gt(.14,Fn(2.6,r.y)),A=Gt(-.9,Fn(.9,r.x-e)),u=Id(A)||1,f=1-ne(.35,.95,h),p=ne(1.45,2,h),g={feet:{},hands:{}},m=Gt(0,r.z-t-.5)*.85*c,d=n.held?0:ne(.35,.9,i-s),w=ne(.05,.8,a)*A*.72,E=p*Gt(0,h-1.86)*un(ns*Rt((i-s*.45)/(s*1.1+.12))),b=un(ns*Rt(a/.55))*.07*p;g.hip=We(l.hip.x+w,oe(oe(l.hip.y,.88,p*c),.47,f*c)-b+E,l.hip.z+.08*f*c+.06*p*c+m);let B=-A*.22*c;g.pq=is(B*.6).multiply(En(oe(oe(.42,.12,p*c),.55,f*c))),g.cq=is(B).multiply(En(oe(oe(.52,-.05,p*c),1.02,f*c)));for(let[T,v]of[["L",1],["R",-1]]){let _=v===u,L=_?ne(.02,.34,a):ne(.34,.72,a),y=un(ns*Rt(_?a/.34:(a-.34)/.38))*.05,P=f*c*(_?0:1),R=oe(.34,.15,c)+.9*P+.8*p*Rt(E*6),U=p*Rt(E*5)*(_?1:0);g.feet[T]={p:We(e+v*oe(.31,.23,c)+w*L,ea+un(Fn(R,1.3))*.13+y+E+.22*U,t-.34*P+.08*U+m),q:Qr(v*.24).multiply(En(R)),heel:R,pole:We(v*oe(.32,.5,f*c),-.6*P,1),free:Rt(E*6)*.8,toe:.6};let I=(...G)=>We(...G).applyQuaternion(g.cq).add(g.hip),H=g.hip.clone().add(We(v*.31,.02,.5)),Q=We(r.x+v*(n.held?.12:.1),h,r.z-.02);Q.y=Gt(.11,Q.y),n.held&&Q.lerp(I(v*.12,.34,.36),ne(.03,.35,i-s)),g.hands[T]={p:l.hands[T].p.clone().add(We(w,0,0)).lerp(Q,c).lerp(H,d),pole:We(v*oe(.7,.45,p),-.65,-.25)}}return g.look=n.held?We(g.hip.x,1,t+8):n.ball?We(n.ball.x,n.ball.y,Gt(n.ball.z,t+1.1)):r.clone(),g}function Nh(n,e,t){if(t<=0)return n;if(t>=1)return e;let i={hip:n.hip.clone().lerp(e.hip,t),pq:n.pq.clone().slerp(e.pq,t),cq:n.cq.clone().slerp(e.cq,t),look:n.look.clone().lerp(e.look,t),nod:oe(n.nod||0,e.nod||0,t),hands:{},feet:{}};for(let s of["L","R"])i.hands[s]={p:n.hands[s].p.clone().lerp(e.hands[s].p,t),pole:n.hands[s].pole.clone().lerp(e.hands[s].pole,t)},i.feet[s]=Rd(n.feet[s],e.feet[s],t);return i}function jb(n,e,t){let i=Id(e.go?.G.x-e.x)||1,s=n.hip,r=oe(s.x,e.upX??s.x,.4),o=s.z+.05,a={hip:We(r-i*.12,.45,o),pq:is(-i*.42).multiply(En(.62)),cq:is(-i*.34).multiply(En(.92)),look:n.look,nod:0,feet:{},hands:{}};for(let[l,c]of[["L",1],["R",-1]]){let h=c===i;a.hands[l]={p:We(r+i*(h?.5:.12),.11,o+(h?.34:.46)),pole:We(c*.6,.2,-.4)},a.feet[l]=h?{p:We(r-i*.1,ea+.1,o-.42),q:En(1.2),heel:1.2,pole:We(i*.4,-.5,1),free:0}:{p:We(r-i*.42,ea,o+.02),q:Qr(-i*.3).multiply(En(.1)),heel:.1,pole:We(-i*.5,.2,1),free:0}}return Nh(Nh(n,a,ne(0,.52,t)),Oh({...e,x:e.upX??s.x,z:e.upZ??e.z,hop:0}),ne(.44,1,t))}function $b(n,e){let t=e.q===void 0?0:e.q<0?Rt((e.q+.3)/.3):1,i={...e,hop:t},s=Oh(i);if(e.go&&e.go.t>0){let a={...e,...e.go},l=Fh(a.G.x-e.x),c=e.go.dive??l>(a.G.y<.6?.55:.72)?Kb(a):Zb(a);s=Nh(s,c,ne(0,.07,a.t)),e.up>0&&(s=jb(s,e,e.up))}let r=n.last,o=r?e.time-r.time:9;if(o>0&&o<.06&&s.hip.distanceTo(r.hip)>.16&&(n.fade={from:n.pose,at:e.time}),n.last={time:e.time,hip:s.hip.clone()},n.fade){let a=ne(0,.13,e.time-n.fade.at);a>=1||e.time<n.fade.at?n.fade=null:s=Nh(n.fade.from,s,a)}if(e.grab&&e.go&&!e.held)for(let[a,l]of[["L",1],["R",-1]])s.hands[a].p.lerp(e.grab.p.clone().addScaledVector(We(1,0,0).applyQuaternion(s.cq),l*.1),e.grab.w);Jb(n,s),n.pose=s,n.ballAt=s.hands.L.p.clone().add(s.hands.R.p).multiplyScalar(.5).add(We(0,0,.05).applyQuaternion(s.cq))}function Wr(n,e,t,i,s,r){let o={x:e.x0??e.bx,z:e.z,time:t,q:i,ball:s&&We(...s.p),sad:r,held:e.caught},a=e.plan;if(a&&a.pose){let c=a.pose,h=e.x0+c.bx+un(c.th)*2,A=c.by+$o(c.th)*2;c.mode!=="dive"&&(h=oe(h,a.cx,.8),A=Gt(.14,Fn(2.55,a.cy)));let u=1-ne(.2,.7,wg(a.cx-h,a.cy-A)),f=We(oe(h,a.cx,u),Gt(.12,oe(A,a.cy,u)),e.z+.3),p=Gt(.26,Fn(.62,a.tc-a.start-.03));if(s&&s.v&&s.v[2]<-3&&!e.caught&&e.t<a.start+p+.1){let g=(s.p[2]-f.z)/-s.v[2];if(g>0){let m=s.p[0]+s.v[0]*g,d=Gt(.12,s.p[1]+s.v[1]*g-4.9*g*g),w=e.x0+c.bx,E=c.by+.12,b=un(c.th)*2,B=$o(c.th)*2,T=Rt(((m-w)*b+(d-E)*B)/(b*b+B*B)),v=(1-ne(0,.25,g))*(1-ne(.34,.5,wg(m-w-b*T,d-E-B*T)));a.hit=[m,d,oe(p,e.t+g-a.start,v),v]}}a.hit&&(p=Gt(.2,a.hit[2]),o.grab={p:We(a.hit[0],a.hit[1],f.z),w:a.hit[3]*(1-ne(.02,.14,e.t-a.start-p))}),a.dive??(a.dive=c.mode==="dive"||Fh(f.x-o.x)>.8),o.go={t:e.t-a.start,D:p,G:f,dive:a.dive}}else a&&(o.crouch=ne(0,.15,e.t-e.react)*.5);$b(n,o)}var un,$o,Fh,Fn,Gt,ns,Wb,wg,Id,Us,Gl,Xb,Mg,Yb,qb,Hl,$n,kl,ea,Uh,En,Qr,is,We,Rd,bg=ct(()=>{yn();Is();jo();Bl();({sin:un,cos:$o,abs:Fh,min:Fn,max:Gt,PI:ns,atan2:Wb,hypot:wg,sign:Id}=Math),Us=F,Gl=Dn,Xb=new Us(1,0,0),Mg=new Us(0,1,0),Yb=new Us(0,0,1),qb=35*ns/180,Hl=1.17,$n=di.names.map(n=>new Us(...di.bones[n])),kl=Object.fromEntries(di.names.map((n,e)=>[n,e])),ea=St*Hl,Uh=new ke,En=n=>new Gl().setFromAxisAngle(Xb,n),Qr=n=>new Gl().setFromAxisAngle(Mg,n),is=n=>new Gl().setFromAxisAngle(Yb,n),We=(n,e,t)=>new Us(n,e,t);Rd=(n,e,t)=>({p:n.p.clone().lerp(e.p,t),q:n.q.clone().slerp(e.q,t),pole:n.pole.clone().lerp(e.pole,t),free:oe(n.free||0,e.free||0,t),heel:oe(n.heel||0,e.heel||0,t),toe:e.toe??n.toe})});function Xr(n,e=0){let t=n.cut||sS[e%6],i=new yh({head:n.head,iris:n.iris,freckles:n.freckles,skin:Ns(n.skin)||nS[(e*5+1)%6],hair:t,hairColor:Ns(n.hair)||iS[(e*7+3)%6],girl:n.girl??t==="tail",a:Ns(n.shirt),b:Ns(n.trim??16777215),shorts:Ns(n.shorts),socks:Ns(n.socks??n.shirt),boots:Ns(n.boots)||["#ff5a1f","#19e0c5","#ffe600","#f4f7fb"][e%4],gloves:Ns(n.gloves),sleeves:n.sleeves,bootKind:n.bootKind,band:Ns(n.band),number:n.number??2+e%9,name:n.name,style:n.style||"plain",ink:n.ink,outline:n.outline}),s={P:i,root:i.group,u:i.mat.userData.u,a:tn(),b:tn(),c:tn(),mood:null,moodT:0,free(){i.group.removeFromParent(),i.mat.userData.u.kit.value?.dispose(),i.mat.dispose(),i.skel.dispose()}};return i.group.scale.setScalar(Ql),s.u.rimP.value=.7,s}function fr(n,e,t,i,s,r){let o=n.root;n.P.set(e,0,0,r),o.position.set(t,i,s),o.rotation.set(0,r,0)}function Yr(n,e){n.P.face(0,e),n.moodT=n.mood?n.moodT+e:0}function oS(n,e){return n.chip?"chip":n.knuckle?"knuckle":n.top&&eS(n.wy)<28?"dip":n.wy*e>12?"inside":n.wy*e<-12?"outside":"laces"}function Gh(n,e,t,i){let s=oS(e,t),r=zh(e.v[0],e.v[2]),o={...vg(s,t),yaw:r,from:i.clone(),ball:[n[0],n[2]]},a=tn();o.app=0;let l=Fd(o,-Un,a);return o.app=Vl(-.6,Ld(.6,tS(zh(l[0]-n[0],l[1]-n[2]),zh(i.x-n[0],i.z-n[2])))),l=Fd(o,-Un,a),o.gap=[i.x-l[0],i.z-l[1]],o}function Fd(n,e,t){let{W:i,s,yaw:r}=n,o=gg(n,e,t),a=o[0]-s*i.side,l=o[1]+i.fwd,c=n.app*(1-Et(-.66,-.15,e)),h=Hh(c),A=Xi(c),u=h*a+A*l,f=-A*a+h*l,p=Hh(r),g=Xi(r);return[n.ball[0]+(p*u+g*f)*Ql,n.ball[1]+(-g*u+p*f)*Ql,r+o[2]+c]}function Vh(n,e,t,i,s){let r=n.a,o=zh(t[0]-e.x,t[2]-e.z);Kt(r,i,s,.1);let a=Vl(0,Xi(i*5.2))*.018;r[C.py]+=a-.01,r[C.L+3]=r[C.R+3]=a*6;let l=Et(.2,.5,Xi(i*.8));r[C.hpitch]=Wi(.26,.02,l),r[C.hyaw]=s*.12*l,r[C.AL]=r[C.AR]=.2,r[C.AL+3]=r[C.AR+3]=.62,r[C.AL+1]=r[C.AR+1]=.3,r[C.L+2]=-s*.05,r[C.R+2]=s*.05,fr(n,r,e.x,0,e.z,o),n.mood=null,ss(n,.12,.05)}function Wl(n,e,t){let i=n.a,s=n.c,r=t-Un,{s:o}=e,[a,l,c]=Fd(e,r,i),h=Et(0,.3,t),A=1-Et(.02,.44,t);a+=e.gap[0]*A,l+=e.gap[1]*A,h<1&&(Kt(s,t,0,.1),Dd(i,s,i,h)),xg(e,i,r);let u=Et(1,1.3,r);u>0&&(Kt(s,t,0,.05),Dd(i,i,s,u));let f=0;if(n.mood&&r>.5){let g=Et(.5,.78,r)*Et(0,.28,n.moodT);aS(s,n.mood,n.moodT),Dd(i,i,s,g),n.mood==="jump"&&(f=-o*2.5*g*Et(.1,.75,n.moodT))}fr(n,i,a,0,l,c+f);let p=Et(-.4,-.1,r)*(1-Et(.05,.2,r));ss(n,n.mood==="sad"?0:n.mood?Wi(.2,1,Et(.5,.8,r)):.15*(1-p),p*.12+(n.mood==="sad"?-.25*Et(.5,.9,r):0)),rS(n,0,-.004*p)}function aS(n,e,t){return Zo(n,e,t)}function Xl(n,e,t,i,s,r){let o=n.a,a=t*1.45,l=Et(0,.12,t);ss(n,1,.1);let c=0,h=r,A=0;if(e===2)Zo(o,"slide",a+.05),A=1.1*Et(0,.55,t);else if(e===3){Kt(o,0);let f=Math.floor(a*4),p=Et(0,.35,a*4%1),g=[[1.5,.2,1.5,.2],[0,1.5,1.5,1.5],[1.5,1.5,0,1.5],[1.5,.1,0,.1],[0,1.5,0,1.5],[1.5,.2,1.5,.2],[0,.1,1.5,.1]],m=g[f%7],d=g[(f+1)%7];o[C.AL]=Wi(m[0],d[0],p),o[C.AR]=Wi(m[2],d[2],p),o[C.AL+1]=.9,o[C.AR+1]=.9,o[C.AL+3]=Wi(m[1],d[1],p),o[C.AR+3]=Wi(m[3],d[3],p),o[C.hyaw]=Wi(f%2?.5:-.5,f%2?-.5:.5,p),o[C.cyaw]=o[C.hyaw]*.35,o[C.py]=-.07+(f%2?.02:0)}else if(e===4){Kt(o,a);let f=Et(.1,.35,t),p=Xi(kh*Sg((t-.12)/.6));o[C.AR]=Wi(.2,2.95,f),o[C.AR+1]=.12,o[C.AR+3]=.1,o[C.AL]=.45*f,o[C.AL+1]=.75*f,o[C.AL+3]=1.9*f,o[C.ry]=.42*p,o[C.L+1]=St+.3*p,o[C.L+2]=.18*p,o[C.R+3]=.7*p,o[C.R+2]=-.12*p,o[C.cpitch]=-.12*f,o[C.hpitch]=-.35*f}else if(e===1){let f=Et(0,.14,t)*(1-Et(.14,.24,t))+Et(.74,.8,t)*(1-Et(.84,.97,t)),p=Et(.17,.78,t),g=Xi(kh*Sg((t-.17)/.61)),m=Et(.2,.36,t)*(1-Et(.56,.72,t));Kt(o,a),o[C.py]-=.22*f,o[C.cpitch]+=.3*f,o[C.AL]=o[C.AR]=Wi(Wi(.2,2.7,Et(.1,.22,t)*(1-Et(.8,.95,t))),1.2,m),o[C.AL+3]=o[C.AR+3]=Wi(.3,1.2,m),o[C.AL+1]=o[C.AR+1]=.25;for(let[E,b]of[[C.L,1],[C.R,-1]])o[E+1]=St+.42*m,o[E+2]=.26*m,o[E+3]=.5*g;o[C.cpitch]+=.7*m,o[C.hpitch]=.5*m;let d=-2*kh*p,w=.8;o[C.rpitch]=d,o[C.ry]=w*(1-Hh(d))+.55*g,o[C.pz]+=0,n.spin=-w*Xi(d)*Ql}else e===5?(Zo(o,"jump",a+.16),o[C.AL]=o[C.AR]=.1,o[C.AL+1]=o[C.AR+1]=1.6*l,o[C.AL+3]=o[C.AR+3]=.05,o[C.croll]=.35*Xi(a*7),o[C.proll]=.12*Xi(a*7),h=r+2*kh*Et(.1,.8,t)):Zo(o,"jump",a+.16);let u=e===1&&n.spin||0;fr(n,o,i+Xi(r)*(A+u),c,s+Hh(r)*(A+u),h)}function Od(n,e,t,i,s,r,o=0){let a=n.a;Kt(a,s*.8,r*1.7,.16+.2*o),a[C.L]=.1,a[C.R]=-.1,a[C.hold]=1,a[C.hx]=r%2?.012:-.012,a[C.hy]=.8+.02*o,a[C.hz]=.165,a[C.spread]=.035,a[C.AL+2]=a[C.AR+2]=.5,a[C.hpitch]=-.02+.22*o,a[C.hyaw]=Xi(s*.6+r*2)*.12*(1-o),a[C.croll]=o*(r%2?.08:-.08),fr(n,a,e,0,t,i),ss(n,.02,o?-.2:-.08),n.u.blink.value=Vl(n.u.blink.value,o>.6?1:0)}var Xi,Hh,eS,Ld,Vl,kh,n3,zh,i3,Et,Sg,Wi,tS,s3,Dd,Ql,nS,iS,sS,Ns,ss,rS,Un,r3,Ud,Nd,Qh=ct(()=>{yn();wh();Is();jo();yg();bg();({sin:Xi,cos:Hh,abs:eS,min:Ld,max:Vl,PI:kh,hypot:n3,atan2:zh,sign:i3}=Math),{ss:Et,sat:Sg,mix:Wi,angle:tS,key:s3,lerpPose:Dd}=Ol,Ql=1.17,nS=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],iS=["#17100c","#3a2215","#7a4522","#c98a3a","#17100c","#b03a24"],sS=["short","side","curly","flat","short","curly"],Ns=n=>typeof n=="number"?"#"+n.toString(16).padStart(6,"0"):n;ss=(n,e,t=0)=>{n.u.smile.value=e,n.u.brow.value=t},rS=(n,e,t=0)=>{n.u.look.value.set(Vl(-.006,Ld(.006,e)),Vl(-.004,Ld(.004,t)))};Un=.8512,r3=.42*Ql;Ud=(n,e,t)=>new F(n[0],0,n[2]).addScaledVector(e,-2.1).addScaledVector(new F(-e.z,0,e.x),-t*.82);Nd=(n,e)=>e});function Eg(n,e){let t=new Xt;if(n==="snow"){t.add(qr(.34,16777215,0,.3,0),qr(.26,16777215,0,.84,0),qr(.19,16777215,0,1.24,0));for(let r of[-1,1])t.add(qr(.026,1382700,r*.07,1.29,.17));let i=new Re(new Dr(.036,.22,10),Jr({color:16742940}));i.rotation.x=Math.PI/2,i.position.set(0,1.23,.27),t.add(i);for(let r of[.76,.9])t.add(qr(.028,1382700,0,r,.25));let s=new Re(new Zi(.185,.05,10,24),Jr({color:[15677268,2063072,16761370,1553002][e%4]}));s.rotation.x=Math.PI/2,s.position.y=1.09,t.add(s,Yl(.13,.14,.22,1778256,0,1.52,0),Yl(.22,.22,.03,1778256,0,1.42,0))}else if(n==="beach"){let i=document.createElement("canvas");i.width=192,i.height=16;let s=i.getContext("2d");["#ef3754","#ffffff","#ffd23f","#ffffff","#1f9ae0","#ffffff"].forEach((a,l)=>{s.fillStyle=a,s.fillRect(l*32,0,32,16)});let r=new ci(i);r.colorSpace=zt;let o=qr(.75,16777215,0,.75,0,{map:r,roughness:.35});o.rotation.set(.35,e,.3),o.scale.set(.62,1,.62),t.add(o)}else{let i=[16765503,16742940][e%2],s=new Re(new il(.19,.62,6,18),Jr({color:i,roughness:.5}));s.position.y=1.02,s.scale.z=.55,s.castShadow=!0,t.add(s,qr(.135,i,0,1.62,0,{roughness:.5}),Yl(.03,.03,.62,10134706,0,.33,0),Yl(.24,.27,.06,1778256,0,.03,0));let r=new Re(new Zi(.19,.018,8,24),Jr({color:1778256}));r.position.y=1.12,r.rotation.x=Math.PI/2,r.scale.set(1.02,.6,1),t.add(r)}return t}function Tg(n){let e=new Xt,t=new qt({color:16756767,toneMapped:!1}),i=new Re(new Zi(n.r+.05,.065,12,48),t);i.position.y=n.y,i.castShadow=!0,e.add(i);for(let s of[-1,1]){let r=n.y,o=Yl(.03,.04,r,16054267,s*(n.r+.1),r/2,0);e.add(o)}return e.position.set(n.x,0,n.z),e.rotation.y=Math.atan2(n.nx,n.nz),e.userData={ring:i,hit:0},e}function Cg(n,e,t){let s=document.createElement("canvas");s.width=e*140|0,s.height=t*140|0;let r=s.getContext("2d"),o=h=>(h+e/2)*140,a=h=>(t-h)*140;r.fillStyle="#1f55c8",r.fillRect(0,0,s.width,s.height),r.save(),r.translate(s.width/2,s.height/2),r.rotate(-.35);for(let h=-20;h<20;h+=2)r.fillStyle="#2a66e0",r.fillRect(h*46,-900,46,1800);r.restore(),r.strokeStyle="#ffffff",r.lineWidth=14,r.strokeRect(7,7,s.width-14,s.height-14);for(let h of n)r.lineWidth=20,r.strokeStyle="#ffd23f",r.beginPath(),r.arc(o(h.x),a(h.y),h.r*140-8,0,7),r.stroke(),r.globalCompositeOperation="destination-out",r.beginPath(),r.arc(o(h.x),a(h.y),h.r*140-14,0,7),r.fill(),r.globalCompositeOperation="source-over";let l=new ci(s);l.colorSpace=zt,l.anisotropy=8;let c=new Re(new Jt(e,t,24,8),Jr({map:l,alphaTest:.5,side:en,roughness:.85}));return c.position.set(0,t/2,-.03),c.castShadow=!0,c.userData={amp:0,p:[0,1],t:0},c}function Pg(n,e){let t=n.userData;t.t+=e,t.amp*=Math.exp(-e*3);let i=n.geometry.attributes.position,s=n.geometry.parameters.height;for(let r=0;r<i.count;r++){let o=Math.hypot(i.getX(r)-t.p[0],i.getY(r)+s/2-t.p[1]);i.setZ(r,-t.amp*Math.exp(-o*o*.7)*Math.cos(t.t*16)+.012*Math.sin(t.t*2.2+i.getX(r)*2))}i.needsUpdate=!0,n.geometry.computeVertexNormals()}function Xh(n,e,t,i,s,r){let o=n.a,a=0,l=e.x,c=e.z,h=Math.atan2(r[0]-l,r[2]-c),A=s===null?-9:i-s;Kt(o,t*1.4,.6,.22);let u=Math.max(0,Math.sin(t*6))*.02;if(o[C.py]+=u,A>-1.1&&A<1.2){let f=ne(-.95,-.36,A),p=Rt((A+.34)/.68),g=Math.sin(Math.PI*p),m=ne(-.6,-.36,A)*(1-ne(-.34,-.24,A));l+=(e.hx-e.x)*f,c+=(e.hz-e.z)*f,a=.42*g*(p>0&&p<1?1:0),o[C.py]-=.17*m+.1*ne(.3,.36,A)*(1-ne(.36,.6,A)),o[C.AL]=o[C.AR]=.3+1.1*g,o[C.AL+1]=o[C.AR+1]=.7*g,o[C.AL+3]=o[C.AR+3]=1,o[C.L+3]=.9*g,o[C.R+3]=.5*g;let d=ne(-.1,.05,A)*(1-ne(.1,.35,A));o[C.cpitch]+=-.3*g*(1-d)+.42*d,o[C.hpitch]=-.25*g*(1-d)+.45*d}fr(n,o,l,a,c,h)}var Jr,qr,Yl,Wh,Bg=ct(()=>{yn();Qh();Is();jo();Jr=n=>new Ai(n),qr=(n,e,t,i,s,r={})=>{let o=new Re(new wi(n,22,16),Jr({color:e,roughness:.8,...r}));return o.position.set(t,i,s),o.castShadow=!0,o},Yl=(n,e,t,i,s,r,o)=>{let a=new Re(new Jn(n,e,t,18),Jr({color:i,roughness:.7}));return a.position.set(s,r,o),a.castShadow=!0,a},Wh=n=>{n.removeFromParent(),n.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.map&&e.material.map.dispose(),e.material.dispose())})}});function Yh(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new vt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let A=n[h],u=0,f=0;if(t!==(A.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in A.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(A.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==A.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in A.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(A.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(A.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=A.index.count;else if(A.attributes.position!==void 0)p=A.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,A=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let p=0;p<f.count;++p)A.push(f.getX(p)+h);h+=n[u].attributes.position.count}l.setIndex(A)}for(let h in r){let A=Rg(r[h]);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,A)}for(let h in o){let A=o[h][0].length;if(A!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<A;++u){let f=[];for(let g=0;g<o[h].length;++g)f.push(o[h][g][u]);let p=Rg(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Rg(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new je(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let A=l/t;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<t;p++){let g=h.getComponent(u,p);a.setComponent(u+A,p,g)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Ig=ct(()=>{yn()});var ta,kd=ct(()=>{ta={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`}});var mi,lS,zd,cS,dr,na=ct(()=>{yn();mi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},lS=new _s(-1,1,1,-1,0,1),zd=class extends vt{constructor(){super(),this.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new rt([0,2,0,0,2,0],2))}},cS=new zd,dr=class{constructor(e){this._mesh=new Re(cS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,lS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var qh,Dg=ct(()=>{yn();na();qh=class extends mi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Hi.clone(e.uniforms),this.material=new yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new dr(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var ql,Jh,Lg=ct(()=>{na();ql=class extends mi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Jh=class extends mi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var Kh,Fg=ct(()=>{yn();kd();Dg();Lg();Kh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ee);this._width=i.width,this._height=i.height,t=new Ht(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:cn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qh(ta),this.copyPass.material.blending=Ms,this.timer=new hl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ql!==void 0&&(o instanceof ql?i=!0:o instanceof Jh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Zh,Ug=ct(()=>{yn();na();Zh=class extends mi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ce}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}});var Ng,Og=ct(()=>{yn();Ng={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ce(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`}});var ia,kg=ct(()=>{yn();na();kd();Og();ia=class n extends mi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new ce(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ht(r,o,{type:cn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let A=new Ht(r,o,{type:cn,depthBuffer:!1});A.texture.name="UnrealBloomPass.h"+h,A.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(A);let u=new Ht(r,o,{type:cn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=Ng;this.highPassUniforms=Hi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new yt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ee(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Hi.clone(ta.uniforms),this.blendMaterial=new yt({uniforms:this.copyUniforms,vertexShader:ta.vertexShader,fragmentShader:ta.fragmentShader,premultipliedAlpha:!0,blending:bs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ce,this._oldClearAlpha=1,this._basic=new qt,this._fsQuad=new dr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ee(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new yt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new yt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};ia.BlurDirectionX=new Ee(1,0);ia.BlurDirectionY=new Ee(0,1)});var Jl,zg=ct(()=>{Jl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`}});var jh,Hg=ct(()=>{yn();na();zg();jh=class extends mi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Hi.clone(Jl.uniforms),this.material=new Uo({name:Jl.name,uniforms:this.uniforms,vertexShader:Jl.vertexShader,fragmentShader:Jl.fragmentShader}),this._fsQuad=new dr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ze.getTransfer(this._outputColorSpace)===At&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===dl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===pl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ml?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ur?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===gl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});function $h(n){let e=n>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296)}function ra(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function Gd(n,e){let t=new ci(n);return t.colorSpace=zt,t.anisotropy=4,e&&(t.wrapS=t.wrapT=js,t.repeat.set(e[0],e[1])),t}function Kl(n,e){let t=n.index?n.toNonIndexed():n,i=new ce(e),s=t.attributes.position.count,r=new Float32Array(s*3);for(let o=0;o<s;o++)r[o*3]=i.r,r[o*3+1]=i.g,r[o*3+2]=i.b;return t.setAttribute("color",new je(r,3)),t}function AS(){let n=new yt({side:xn,depthWrite:!1,fog:!1,uniforms:{top:{value:new ce},mid:{value:new ce},low:{value:new ce},sunDir:{value:new F},sunCol:{value:new ce},stars:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",fragmentShader:`uniform vec3 top, mid, low, sunCol, sunDir; uniform float stars; varying vec3 vDir;
      float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,45.164)))*43758.5453); }
      void main(){ float y = vDir.y;
        vec3 c = mix(low, mid, smoothstep(-0.02, 0.18, y)); c = mix(c, top, smoothstep(0.18, 0.75, y));
        float s = max(dot(vDir, normalize(sunDir)), 0.);
        c += sunCol * (pow(s, 600.) * 2.5 + pow(s, 12.) * 0.25) * (1. - stars);
        if (stars > 0.) { vec3 q = vDir * 130., f = fract(q) - .5; float id = h(floor(q)); float st = step(0.985, id) * smoothstep(.22, .0, length(f)) * smoothstep(0.04, 0.3, y) * (.35 + .65 * fract(id * 517.)); c += vec3(st) * stars * 0.9; }
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),e=new Re(new wi(400,32,16),n);return e.renderOrder=-10,e.frustumCulled=!1,e}function Vg(n){let e=new Ai({color:16777215,roughness:.92,metalness:0,envMapIntensity:.35});return e.onBeforeCompile=t=>{t.uniforms.gA=sa.a,t.uniforms.gB=sa.b,t.uniforms.gW=sa.w,t.vertexShader=`varying vec3 vG;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vG=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=`varying vec3 vG; uniform vec3 gA, gB; uniform float gW; float gh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}
`+t.fragmentShader.replace("#include <color_fragment>",`float gd=length(vViewPosition),near=smoothstep(26.,4.,gd),mid=smoothstep(75.,14.,gd);
       float band=smoothstep(-.06,.06,sin(vG.z*3.14159/5.5)); float cross_=smoothstep(-.06,.06,sin(vG.x*3.14159/5.5));
       vec3 g=mix(gA,gB,band*.75+cross_*.25);
       float n=gn(vG.xz*.35)*.6+gn(vG.xz*1.3)*.4; g*=.84+.32*n; g=mix(g,g*vec3(1.28,1.08,.70),smoothstep(.55,.9,gn(vG.xz*.21+7.))*.35*gW);
       float b1=gn(vG.xz*vec2(62.,20.)),b2=gn(vG.zx*vec2(88.,31.)+3.); g*=mix(1.,.74+.52*b1*b2*1.9,near*.85); g*=mix(1.,.86+.28*gn(vG.xz*9.),mid);
       float wear=smoothstep(1.7,.2,length((vG.xz-vec2(0.,.55))*vec2(.42,1.15)))*.55+smoothstep(.55,.1,length(vG.xz-vec2(0.,11.12)))*.5; g=mix(g,vec3(.23,.19,.085)*(.8+.4*b1),wear*gW*(.45+.55*gn(vG.xz*6.)));
       diffuseColor.rgb=g${n?"*.72":""};`)},e.customProgramCacheKey=()=>"grass"+!!n,e}function hS(){let e=[],t=(a,l,c,h)=>{let A=c-a,u=h-l,f=Math.hypot(A,u),p=new Jt(f,.12);p.rotateX(-Math.PI/2),p.rotateY(-Math.atan2(u,A)),p.translate((a+c)/2,.012,(l+h)/2),e.push(p)},i=(a,l,c,h,A,u=40)=>{for(let f=0;f<u;f++){let p=h+(A-h)*f/u,g=h+(A-h)*(f+1)/u;t(a+Math.cos(p)*c,l+Math.sin(p)*c,a+Math.cos(g)*c,l+Math.sin(g)*c)}},s=(a,l,c,h)=>{t(-a/2,c,-a/2,c+l*h),t(a/2,c,a/2,c+l*h),t(-a/2,c+l*h,a/2,c+l*h)};for(let[a,l]of[[0,1],[gi,-1]]){t(-Xn/2,a,Xn/2,a),s(40.32,16.5,a,l),s(18.32,5.5,a,l);let c=a+11*l,h=Math.acos(5.5/9.15);l>0?i(0,c,9.15,Math.PI/2-(Math.PI/2-h),Math.PI/2+(Math.PI/2-h),24):i(0,c,9.15,-Math.PI/2-(Math.PI/2-h),-Math.PI/2+(Math.PI/2-h),24);let A=new sl(.13,16);A.rotateX(-Math.PI/2),A.translate(0,.012,c),e.push(A);for(let u of[-1,1])i(u*Xn/2,a,1,l>0?u>0?Math.PI/2:0:u>0?Math.PI:-Math.PI/2,l>0?u>0?Math.PI:Math.PI/2:u>0?1.5*Math.PI:0,8)}t(-Xn/2,0,-Xn/2,gi),t(Xn/2,0,Xn/2,gi),t(-Xn/2,gi/2,Xn/2,gi/2),i(0,gi/2,9.15,0,Math.PI*2,64);let r=Yh(e.map(a=>a.index?a.toNonIndexed():a).map(a=>(a.deleteAttribute("uv"),a.deleteAttribute("normal"),a)));r.computeVertexNormals();let o=new Re(r,new Kn({color:16185070,transparent:!0,opacity:.92,depthWrite:!1}));return o.receiveShadow=!0,o.renderOrder=1,o}function uS(){let n=ra(64,64),e=n.getContext("2d");e.clearRect(0,0,64,64),e.strokeStyle="rgba(255,255,255,1)",e.lineWidth=5,e.beginPath(),e.moveTo(0,32),e.lineTo(32,0),e.lineTo(64,32),e.lineTo(32,64),e.closePath(),e.stroke();let t=new ci(n);return t.wrapS=t.wrapT=js,t}function fS(){let n=new Xt,e=new Ai({color:16777215,emissive:3818064,roughness:.28,metalness:.05}),t=new Jn(Kr,Kr,pr+Kr,16);for(let p of[-1,1]){let g=new Re(t,e);g.position.set(p*Ut,(pr+Kr)/2,0),g.castShadow=!0,n.add(g)}let i=new Re(new Jn(Kr,Kr,pr*0+Ut*2+Kr*2,16),e);i.rotation.z=Math.PI/2,i.position.set(0,pr,0),i.castShadow=!0,n.add(i);let s=new Kn({color:14278115}),r=p=>new Jn(p,p,1,8),o=(p,g,m=.025)=>{let d=new Re(r(m),s),w=new F().subVectors(g,p);d.scale.y=w.length(),d.position.copy(p).addScaledVector(w,.5),d.quaternion.setFromUnitVectors(new F(0,1,0),w.normalize()),n.add(d)};for(let p of[-1,1])o(new F(p*Ut,pr,0),new F(p*Ut,2.1,-1.1)),o(new F(p*Ut,2.1,-1.1),new F(p*Ut,0,-Si)),o(new F(p*Ut,.02,0),new F(p*Ut,.02,-Si),.02);o(new F(-Ut,.02,-Si),new F(Ut,.02,-Si),.02);let a={uHit:{value:new F(0,1,-5)},uDir:{value:new F(0,0,-1)},uAmp:{value:0}},l=new Kn({map:uS(),emissive:2897476,transparent:!0,alphaTest:.35,side:en,color:16777215});l.onBeforeCompile=p=>{Object.assign(p.uniforms,a),p.vertexShader=`uniform vec3 uHit, uDir; uniform float uAmp;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       vec4 wpN = modelMatrix * vec4(transformed, 1.);
       float dN = distance(wpN.xyz, uHit);
       float fall = exp(-dN * dN * 1.6);
       float edge = smoothstep(0.0, 0.25, wpN.y) * smoothstep(0.0, 0.4, ${Ut.toFixed(2)} - abs(wpN.x) + 0.3);
       transformed += uDir * uAmp * fall * edge;`)};let c=[],h=(p,g,m,d,w)=>{let E=new Jt(1,1,g,m),b=E.attributes.position,B=E.attributes.uv;for(let T=0;T<b.count;T++){let v=B.getX(T),_=B.getY(T),L=new F().lerpVectors(p[0],p[1],v),y=new F().lerpVectors(p[3],p[2],v),P=new F().lerpVectors(L,y,_);b.setXYZ(T,P.x,P.y,P.z),B.setXY(T,v*d,_*w)}E.computeVertexNormals(),c.push(E)},A=(p,g,m)=>new F(p,g,m),u=2.1;h([A(-Ut,0,-Si),A(Ut,0,-Si),A(Ut,u,-Si),A(-Ut,u,-Si)],30,12,50,15),h([A(-Ut,u,-Si),A(Ut,u,-Si),A(Ut,pr,0),A(-Ut,pr,0)],30,10,50,14);for(let p of[-1,1])h([A(p*Ut,0,0),A(p*Ut,0,-Si),A(p*Ut,u,-Si),A(p*Ut,pr,0)],10,12,14,16);let f=new Re(Yh(c),l);return f.castShadow=!1,n.add(f),n.userData.mesh=f,n.userData.net=a,n}function dS(n){let e=ra(2048,128),t=e.getContext("2d");n.forEach(([s,r,o],a)=>{t.fillStyle=r,t.fillRect(a*512,0,512,128),t.fillStyle=o,t.font="400 66px Lilita, Arial Black, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(s,a*512+256,68,480)});let i=Gd(e);return i.wrapS=js,i}function pS(n){let e=K0("crowd"),t=e.attributes.position.count,i=vh();xh(i,n);for(let p of i)p.updateMatrix();let s=di.names.map(p=>new F(...di.bones[p])),r=new Float32Array(t*3),o=new Float32Array(t*3),a=new Float32Array(t),l=new F,c=new F,h=new F,A=new F,u=new F;for(let p=0;p<t;p++){l.fromBufferAttribute(e.attributes.position,p),u.fromBufferAttribute(e.attributes.normal,p),h.set(0,0,0),A.set(0,0,0);for(let g=0;g<4;g++){let m=e.attributes.skinWeight.getComponent(p,g);if(!m)continue;let d=e.attributes.skinIndex.getComponent(p,g);c.copy(l).sub(s[d]).applyMatrix4(i[d].matrix),h.addScaledVector(c,m),c.copy(u).applyQuaternion(i[d].quaternion),A.addScaledVector(c,m)}h.toArray(r,p*3),A.normalize().toArray(o,p*3),a[p]=e.attributes.za.getX(p)}let f=new vt;return f.setAttribute("position",new je(r,3)),f.setAttribute("normal",new je(o,3)),f.setAttribute("zone",new je(a,1)),f.setIndex(e.index),f}function mS(n,e,t,i){let a=new Ht(1024,192,{generateMipmaps:!0,minFilter:ui,samples:4}),l=new Ni,c=new _s(0,8,1.95,0,.1,10);c.position.z=5;let h=new yt({side:en,vertexShader:"attribute float zone;varying float z;varying vec3 n,p;void main(){z=zone;n=normalize(mat3(modelMatrix)*normal);p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float z;varying vec3 n,p;void main(){float l=.45+.55*max(0.,dot(normalize(n),normalize(vec3(.35,.8,.55))))+.12*n.z;vec3 c=z<.5?(p.y>1.46?vec3(0.,0.,1.):vec3(1.,0.,0.)):z<1.5?vec3(0.,1.,0.):vec3(0.,0.,1.);gl_FragColor=vec4(c*l,1.);}"});for(let L=0;L<8;L++){let y=tn(),P=L>3;if(y[C.py]=-.02,y[C.hyaw]=[.3,-.4,.1,0][L%4],y[C.croll]=[.08,-.06,0,.1][L%4],P){let U=[2.75,2.5,2.9,2.2][L-4];y[C.AL]=U,y[C.AR]=L===6?.5:U-.15,y[C.AL+1]=y[C.AR+1]=[.4,.75,.3,.5][L-4],y[C.AL+3]=y[C.AR+3]=[.4,.2,.6,1.2][L-4]}else y[C.AL]=y[C.AR]=[.3,1,.9,.6][L],y[C.AL+3]=y[C.AR+3]=[.4,1.3,1.9,1.5][L],y[C.AL+2]=y[C.AR+2]=[0,.8,1.1,.9][L];let R=new Re(pS(y),h);R.position.x=L+.5,R.rotation.y=[.15,-.2,0,.1][L%4],l.add(R)}let A=n.getRenderTarget(),u=n.getClearColor(new ce).clone(),f=n.getClearAlpha();n.setRenderTarget(a),n.setClearColor(0,0),n.clear(),n.render(l,c),n.setRenderTarget(A),n.setClearColor(u,f),l.traverse(L=>L.geometry&&L.geometry.dispose()),h.dispose();let p=new Al,g=new Jt(1,1.95);g.translate(0,.975,0),p.index=g.index,p.attributes.position=g.attributes.position,p.attributes.uv=g.attributes.uv;let m=e.length,d=new Float32Array(m*4),w=new Float32Array(m*3),E=new Float32Array(m*3),b=new Float32Array(m*3),B=new ce,T=[1712448,3813205,2109500,2759188,1183248];for(let L=m-1;L>0;L--){let y=t()*(L+1)|0;[e[L],e[y]]=[e[y],e[L]]}e.forEach((L,y)=>{d.set([L[0],L[1]-.62,L[2],L[4]],y*4),B.setHex(Qg[t()*Qg.length|0]).toArray(w,y*3),B.setHex(Wg[t()*Wg.length|0]).toArray(E,y*3),B.setHex(T[t()*T.length|0]).toArray(b,y*3)}),p.setAttribute("iA",new ki(d,4)),p.setAttribute("iS",new ki(w,3)),p.setAttribute("iK",new ki(E,3)),p.setAttribute("iD",new ki(b,3)),p.instanceCount=m;let v=new yt({fog:!0,uniforms:{...Hi.clone(we.fog),map:{value:a.texture},uTime:i.uTime,uCheer:i.uCheer,uDim:i.uDim},vertexShader:`attribute vec4 iA;attribute vec3 iS,iK,iD;uniform float uTime,uCheer;varying vec2 u;varying vec3 a,b,c;
      #include <fog_pars_vertex>
      float h(float n){return fract(sin(n)*43758.5453);}
      void main(){float id=h(iA.x*12.9898+iA.z*78.233+iA.y*3.1);float up=step(id*.9+.05,uCheer+.06+.05*sin(uTime*.6+iA.x*.15));float t=uTime*(5.+id*3.)+id*40.;vec3 p=position*(.90+.16*id);p.y+=max(0.,sin(t))*(.015+.24*uCheer*up);p.x+=sin(t*.5)*.03*p.y;float col=floor(h(id*91.7)*4.)+4.*up;u=vec2((uv.x+col)/8.,uv.y);a=iK;b=iS;c=iD;float co=cos(iA.w),si=sin(iA.w);vec3 w=vec3(p.x*co,p.y,-p.x*si)+iA.xyz;vec4 mvPosition=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
      }`,fragmentShader:`uniform sampler2D map;uniform float uDim;varying vec2 u;varying vec3 a,b,c;
      #include <fog_pars_fragment>
      void main(){vec4 t=texture2D(map,u);if(t.a<.45)discard;t.rgb/=t.a;gl_FragColor=vec4((a*t.r+b*t.g+c*t.b)*uDim,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
      }`}),_=new Re(p,v);return _.frustumCulled=!1,_.userData.total=m,_.userData.share=L=>{p.instanceCount=Math.floor(m*L)},_}function gS(n,e,t,i){let s=new Kn({vertexColors:!0}),r=[],o=[],a=(_,L,y,P,R,U=.85,I=.5,H=1.6,Q=!0)=>{let G=Math.cos(P),q=Math.sin(P),z=(se,Be,j,ue)=>{se.rotateY(P),se.translate(_+Be*G+ue*q,j,L-Be*q+ue*G),r.push(se)};z(Kl(new bn(y,H,.6),2240348),0,H/2,0);for(let se=0;se<R;se++){let Be=H+se*I,j=.3+se*U;z(Kl(new bn(y,I,U+.02),se%2?2572426:2045044),0,Be+I/2-I,j+U/2),o.push({cx:_,cz:L,cos:G,sin:q,along:y,y:Be,z:j+U*.55})}let Y=H+R*I,K=.3+R*U;if(z(Kl(new bn(y,Y+3,.6),1910864),0,(Y+3)/2,K+.3),Q){z(Kl(new bn(y+2,.5,K*.75),3819136),0,Y+6,K-K*.37);for(let se=-y/2;se<=y/2;se+=y/6)z(Kl(new bn(.4,6,.4),5858714),se,Y+3,K)}};a(0,-9.5,96,Math.PI,16,.85,.5,1.6,!1),a(-Xn/2-6,30,88,-Math.PI/2,14),a(Xn/2+6,30,88,Math.PI/2,14),a(0,gi+9.5,96,0,14,.85,.5,1.6,!0),a(-44,-6,22,Math.PI+.75,14,.85,.5,1.6,!1),a(44,-6,22,Math.PI-.75,14,.85,.5,1.6,!1);let l=Yh(r),c=new Re(l,s);c.receiveShadow=!0,n.add(c);let h=$h(99),A=[];for(let _ of o)for(let L=-_.along/2+.4;L<_.along/2-.3;L+=.62){if(h()<.07)continue;let y=L+(h()-.5)*.15,P=_.z+(h()-.5)*.1,R=_.cx+y*_.cos+P*_.sin,U=_.cz-y*_.sin+P*_.cos;A.push([R,_.y,U,h(),Math.atan2(-_.sin,-_.cos)])}let u={uTime:{value:0},uCheer:e,uDim:{value:1}},f=mS(t,A,h,u);n.add(f);let p=[[813496,16777215],[16766474,813496],[15087942,16777215],[3727483,1118481],[16747546,16777215],[8072383,16766474]],g=new Jt(2.4,1.5,12,4);g.translate(1.2,0,0);let m=[],d=_=>{let L=ra(64,32),y=L.getContext("2d");y.fillStyle="#"+_[0].toString(16).padStart(6,"0"),y.fillRect(0,0,64,32),y.fillStyle="#"+_[1].toString(16).padStart(6,"0"),y.fillRect(0,11,64,10);let P=new Kn({map:Gd(L),side:en});return P.onBeforeCompile=R=>{R.uniforms.uTime=u.uTime,R.vertexShader=`uniform float uTime;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
         float k = position.x / 2.4;
         transformed.z += sin(uTime * 4.0 + position.x * 2.5 + modelMatrix[3][0]) * 0.22 * k;
         transformed.y += sin(uTime * 3.0 + position.x * 1.7) * 0.06 * k;`)},P},w=new Jn(.05,.05,4,6),E=new Kn({color:13421772});for(let _=0;_<9;_++){let L=-40+_*10,y=1.6+16*.5-.45,P=new Re(w,E);P.position.set(L,y+2,-23),n.add(P);let R=new Re(g,d(p[_%p.length]));R.position.set(L,y+3.2,-23),n.add(R),m.push(R)}let b=dS(i),B=new qt({map:b}),T=_=>{let L=new bn(_,.95,.12),y=L.attributes.uv;for(let P=0;P<y.count;P++)y.setX(P,y.getX(P)*_/16);return L};for(let _ of[-1,1]){let L=new Re(T(23),B);L.position.set(_*18.5,.48,-4.7),n.add(L)}let v=new Re(new bn(14,1.5,.12),new Kn({color:1451866}));v.position.set(0,.74,-4.7),n.add(v);for(let _ of[-1,1]){let L=new Re(T(56),B);L.position.set(_*(Xn/2+3.2),.48,26),L.rotation.y=Math.PI/2,n.add(L)}return{screen:v,seats:s,crowd:[f],uni:u,ledTex:b,flags:m}}function vS(n){let e=new Xt,t=new Kn({color:10134706}),i=new qt({color:16776168}),s=(()=>{let o=ra(64,64),a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);return l.addColorStop(0,"rgba(255,250,230,1)"),l.addColorStop(.25,"rgba(255,240,200,0.45)"),l.addColorStop(1,"rgba(255,240,200,0)"),a.fillStyle=l,a.fillRect(0,0,64,64),new ci(o)})(),r=[];for(let[o,a]of[[-52,-22],[52,-22],[-52,70],[52,70]]){let l=new Re(new Jn(.5,.8,42,8),t);l.position.set(o,21,a),e.add(l);let c=new Xt;c.position.set(o,43,a),c.lookAt(0,0,20);let h=new Re(new bn(8,5,.6),t);c.add(h);for(let u=0;u<4;u++)for(let f=0;f<3;f++){let p=new Re(new Jt(1.5,1.2),i);p.position.set(-2.8+u*1.85,-1.5+f*1.5,.32),c.add(p)}let A=new Ro(new Ir({map:s,transparent:!0,depthWrite:!1,blending:bs,color:16777215}));A.scale.set(26,26,1),A.position.set(o,43,a),e.add(A),r.push(A),e.add(c)}return n.add(e),{group:e,glows:r,lampMat:i}}function xS(n){let e=ra(128,64),t=e.getContext("2d");for(let o=0;o<14;o++){let a=20+Math.random()*88,l=24+Math.random()*18,c=10+Math.random()*14,h=t.createRadialGradient(a,l,0,a,l,c);h.addColorStop(0,"rgba(255,255,255,0.9)"),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.beginPath(),t.arc(a,l,c,0,Math.PI*2),t.fill()}let i=new ci(e),s=[],r=$h(3);for(let o=0;o<9;o++){let a=new Ro(new Ir({map:i,transparent:!0,depthWrite:!1,fog:!1})),l=-Math.PI*.95+r()*Math.PI*.9;a.position.set(Math.cos(l)*300,60+r()*70,-Math.abs(Math.sin(l))*300-40),a.scale.set(120+r()*80,40+r()*20,1),n.add(a),s.push(a)}return s}function yS(n,e){let t=new Ni,i=o=>new ce(o);t.add(new Re(new wi(10,24,16),new yt({side:xn,uniforms:{t:{value:i(e.top)},m:{value:i(e.mid)},l:{value:i(e.low)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 t,m,l;void main(){float y=normalize(d).y;vec3 c=y>0.?mix(mix(l,m,smoothstep(0.,.25,y)),t,smoothstep(.2,.8,y)):mix(l*.5,vec3(.07,.17,.05),smoothstep(0.,-.2,y));gl_FragColor=vec4(c,1.);}"})));for(let[o,a]of[[7,5],[-7,5],[7,-4],[-7,-4]]){let l=new Re(new Jt(2.6,1.3),new qt({side:en,color:new ce(13,12.5,11.5).multiplyScalar(.35+.65*e.lamps)}));l.position.set(o,5,a),l.lookAt(0,0,0),t.add(l)}let s=new Qo(n),r=s.fromScene(t,.02).texture;return s.dispose(),r}function Xg(n,e,t){let i={},s=.2,r=null,o=null,a=null,l=new Ni,c=AS();l.add(c),l.fog=new qa(13625339,90,330);let h=new ws(16777215,4482594,1);l.add(h);let A=new _i(16777215,2.5);A.castShadow=e.shadows,A.shadow.mapSize.set(e.shadowSize,e.shadowSize),A.shadow.bias=-4e-4,A.shadow.normalBias=.03,A.shadow.radius=3;let u=A.shadow.camera;u.near=1,u.far=160,u.left=-24,u.right=24,u.top=24,u.bottom=-24,l.add(A,A.target);let f=new Re(new Jt(Xn,gi),Vg(!1));f.rotation.x=-Math.PI/2,f.position.set(0,0,gi/2),f.receiveShadow=!0,l.add(f);let p=new Re(new Jt(Xn+30,gi+30),Vg(!0));p.rotation.x=-Math.PI/2,p.position.set(0,-.01,gi/2),p.receiveShadow=!0,l.add(p);let g=new Re(new Jt(Xn+70,gi+70),new Kn({color:1844288}));g.rotation.x=-Math.PI/2,g.position.set(0,-.03,gi/2),l.add(g);let m=hS();l.add(m);let d=fS();l.add(d);let w={value:0},E=gS(l,w,n,t),b=vS(l),B=xS(l),T=null,v=null,_={t:{value:0},k:{value:1},w:{value:0}};function L(q){if(q&&!T){let Y=new vt,K=new Float32Array(1100*3),se=$h(17);for(let Be=0;Be<1100*3;Be++)K[Be]=se();Y.setAttribute("position",new je(K,3)),T=new $a(Y,new yt({transparent:!0,depthWrite:!1,uniforms:_,vertexShader:"uniform float t,k,w;varying float a;void main(){vec3 c=cameraPosition,s=vec3(34.,15.,34.);float v=k>1.5?15.:1.5;vec3 q=position*s;q.y-=t*v*(.8+.4*position.x);q.x+=w*t*(k>1.5?1.4:.8)+(k>1.5?0.:sin(t*.8+position.z*40.)*.6);vec3 o=c+vec3(0.,1.,-12.)-s*.5;q=o+mod(q-o,s);vec4 m=viewMatrix*vec4(q,1.);a=smoothstep(.6,3.,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=clamp((k>1.5?150.:62.)/-m.z,1.5,k>1.5?26.:9.);}",fragmentShader:"uniform float k;varying float a;void main(){vec2 p=gl_PointCoord*2.-1.;float d=k>1.5?(1.-smoothstep(.02,.10,abs(p.x)))*(1.-abs(p.y))*.42:(1.-smoothstep(.35,1.,length(p)))*.9;gl_FragColor=vec4(k>1.5?vec3(.78,.88,1.):vec3(1.),d*a);if(gl_FragColor.a<.01)discard;}"})),T.frustumCulled=!1,l.add(T)}T&&(T.visible=!!q,_.k.value=q||1)}function y(q){if(q&&!v){let z=ra(256,256),Y=z.getContext("2d"),K=$h(5);Y.fillStyle="#1c6fd0",Y.fillRect(0,0,256,256);for(let se=0;se<26;se++)Y.fillStyle=se%3?"#3fa35a":"#b79a5c",Y.beginPath(),Y.ellipse(K()*256,40+K()*176,8+K()*26,6+K()*18,K()*3,0,7),Y.fill();Y.fillStyle="rgba(255,255,255,.72)";for(let se=0;se<34;se++)Y.beginPath(),Y.ellipse(K()*256,K()*256,10+K()*34,2+K()*5,K()*.6-.3,0,7),Y.fill();v=new Re(new wi(20,32,24),new Kn({map:Gd(z),emissive:1454170,fog:!1})),v.position.set(-62,62,-210),l.add(v)}v&&(v.visible=!!q)}function P(q){let z=Gg[q]||Gg.day,Y=c.material.uniforms;Y.top.value.setHex(z.top),Y.mid.value.setHex(z.mid),Y.low.value.setHex(z.low),Y.sunDir.value.set(...z.sun).normalize(),Y.sunCol.value.setHex(z.sunCol),Y.stars.value=q==="night"||z.stars?1:0;let K=z.g||Hd;sa.a.value.set(...K[0]),sa.b.value.set(...K[1]),sa.w.value=z.g?0:1,m.material.color.setHex(z.line||16185070),E.seats.color.setRGB(...z.seat||[1,1,1]),p.visible=!0,L(z.fall),y(z.earth),l.fog.color.setHex(z.fog),h.color.setHex(z.hemi[0]),h.groundColor.setHex(z.hemi[1]),h.intensity=z.hemi[2],A.color.setHex(z.sunCol),A.intensity=z.sunI,A.userData.dir=new F(...z.sun).normalize(),n.toneMappingExposure=z.exposure,b.glows.forEach(se=>{se.visible=z.lamps>0,se.material.opacity=z.lamps}),z.lamps?b.lampMat.color.setRGB(3.6,3.5,3.2):b.lampMat.color.setHex(12568271),E.uni.uDim.value=z.crowd,l.environment=i[q]||(i[q]=yS(n,z)),l.environmentIntensity=z.env,s=z.bloom,r&&(r.strength=z.bloom),B.forEach(se=>{se.visible=q!=="night"&&!z.stars&&q!=="storm",se.material.color.setHex(q==="sunset"?14256800:16777215)})}function R(q,z){let Y=A.userData.dir||new F(.4,.75,-.55);A.target.position.copy(q),A.position.copy(q).addScaledVector(Y,70),u.left=-z,u.right=z,u.top=z,u.bottom=-z,u.updateProjectionMatrix()}let U=0,I=0;function H(q,z){let Y=d.userData.net;Y.uHit.value.set(q[0],q[1],q[2]);let K=new F(z[0],z[1]*.4,z[2]);K.lengthSq()<.01&&K.set(0,0,-1),K.normalize(),Y.uDir.value.copy(K),I=Math.min(9,2+Math.hypot(...z)*.35)}function Q(q,z){_.t.value=q,v&&(v.rotation.y=q*.03),E.uni.uTime.value=q,E.ledTex.offset.x=q*.02%1,I+=(-U*60-I*7)*z,U+=I*z,d.userData.net.uAmp.value=U}function G(q,z){if(e.still)return;if(e.glow===!1)return n.render(q,z);o||(o=new Kh(n,new Ht(4,4,{type:cn,samples:4})),a=new Zh(q,z),r=new ia(new Ee(256,256),s,.55,.95),o.addPass(a),o.addPass(r),o.addPass(new jh));let Y=n.getSize(new Ee),K=n.getPixelRatio(),se=Y.x+"/"+Y.y+"/"+K;se!==o.k&&(o.k=se,o.setPixelRatio(K),o.setSize(Y.x,Y.y)),a.scene=q,a.camera=z,r.strength=q===l?s:.16,o.render()}return{render:G,quality:e,goal:d,screen:E.screen,crowd:E.crowd,scene:l,setSky:P,wind:q=>{_.w.value=q},aimShadow:R,netHit:H,update:Q,cheer:w,sun:A}}var Ut,pr,Kr,Si,Xn,gi,Gg,Hd,sa,Qg,Wg,Yg=ct(()=>{yn();Ig();Fg();Ug();kg();Hg();wh();Is();Bl();Ut=3.66,pr=2.44,Kr=.06,Si=2;Xn=68,gi=105;Gg={day:{top:3112920,mid:8175858,low:13888763,sun:[.55,.8,.45],sunCol:16773586,sunI:3,hemi:[14085375,6261317,.75],fog:12574967,exposure:1,lamps:0,env:.62,crowd:.92,bloom:.12},sunset:{top:2765944,mid:8017310,low:16752746,sun:[-.75,.5,.55],sunCol:16761994,sunI:2.9,hemi:[15184072,5523546,.62],fog:12084348,exposure:1,lamps:.7,env:.6,crowd:.72,bloom:.26},night:{top:461606,mid:1385052,low:3820186,sun:[.35,.85,.45],sunCol:15922687,sunI:2.9,hemi:[10466559,2765656,.62],fog:1780322,exposure:1.05,lamps:1,env:.55,crowd:.5,bloom:.3},snow:{top:7315408,mid:11850476,low:15791868,sun:[.5,.62,.5],sunCol:16774112,sunI:2,hemi:[15135231,10466504,.8],fog:14477813,exposure:.92,lamps:0,env:.6,crowd:.92,bloom:.06,g:[[.6,.7,.8],[.74,.82,.9]],line:2056132,fall:1,seat:[7,5.5,2.6]},storm:{top:1911872,mid:4413548,low:9083812,sun:[-.4,.8,.45],sunCol:13623534,sunI:1.7,hemi:[11979224,3820612,.85],fog:6715786,exposure:1,lamps:.9,env:.7,crowd:.62,bloom:.26,g:[[.05,.165,.07],[.078,.225,.088]],fall:2,seat:[1.5,1.6,.85]},beach:{top:1282264,mid:6080750,low:16771524,sun:[.55,.8,.35],sunCol:16773324,sunI:3,hemi:[14677247,12622424,.72],fog:13627128,exposure:.95,lamps:0,env:.6,crowd:.95,bloom:.1,g:[[.62,.44,.21],[.74,.55,.29]],line:1533640,seat:[9,4.2,.9]},neon:{top:656416,mid:2821463,low:11545228,sun:[.3,.85,.45],sunCol:15133951,sunI:2.6,hemi:[11902207,1064026,.75],fog:4855654,exposure:1.05,lamps:1,env:.55,crowd:.55,bloom:.42,g:[[.012,.105,.165],[.02,.155,.215]],line:3735536,stars:1,seat:[2.6,.35,1.7]},moon:{top:131848,mid:395282,low:1317424,sun:[-.6,.6,.5],sunCol:16777215,sunI:3.3,hemi:[9413848,3816776,.55],fog:658712,exposure:1.05,lamps:.8,env:.45,crowd:.46,bloom:.3,g:[[.23,.24,.28],[.32,.33,.38]],stars:1,earth:1,seat:[1.7,1.15,.62]}},Hd=[[.088,.245,.05],[.135,.335,.07]],sa={a:{value:new F(...Hd[0])},b:{value:new F(...Hd[1])},w:{value:1}};Qg=[813496,813496,813496,16777215,16777215,16766474,15087942,16747546,2792847,8072383,3727483,16196997,1118481],Wg=[15845283,14724230,13011810,10249796,7293490]});function Zg(n){let e=aa(n),t=eu(),i={level:t&&Number.isFinite(t.level)?t.level:1};for(let s in qg.kian){let r=t&&t.heroes[e]&&t.heroes[e].skills?+t.heroes[e].skills[s]:NaN,o=t&&t.coach?+t.coach[s]:0;i[s]=Math.min(10,Math.max(1,Number.isFinite(r)?r:qg[e][s])+(o>0?Math.min(2,o):0))}return i}function Qd(n){let e=Zg(n),t=i=>Math.max(-.15,Math.min(1,(i-3)/7));return{shot:t(e.shot),dribble:t(e.dribble),pass:t(e.pass),speed:t(e.speed),level:e.level}}function _S(n,e){let t=eu(),i=aa(e),s=t&&t.heroes[i];if(!s||!(s.free>0)||!$g.some(r=>r[0]===n)||!(s.skills[n]<(t.max||8)))return!1;s.free--,s.skills[n]++;try{let r=JSON.parse(localStorage.getItem(Jg())||"[]");r.push([i,n]),localStorage.setItem(Jg(),JSON.stringify(r)),localStorage.setItem("kickademy.growth."+Zl(),JSON.stringify(t))}catch{return!1}return!0}function ev(n,e){let t=eu();if(!t)return"";let i=aa(n),s=t.heroes[i];if(!s||!s.skills)return"";let r=t.max||8,o=Zg(n),a=wS(n),l=t.next?Math.max(4,Math.min(100,Math.round((t.xp-t.from)/(t.next-t.from)*100))):100;return`<div class="hg-top"><b>Level ${o.level}</b>${a?`<p class="hg-free"><b>${a}</b> skill point${a>1?"s":""}! Tap +</p>`:`<span>${t.next?`${t.next-t.xp} XP to level ${o.level+1}`:"Top level!"}</span>`}</div><div class="hg-bar"><i style="width:${l}%"></i></div>${$g.map(([c,h])=>{let A=+s.skills[c]||0,u=o[c]-A;return`<div class="hg-row ${e===c?"up":""}"><b>${h}</b><span role="img" aria-label="${h} ${o[c]} of ${r+2}">${Array.from({length:r+2},(f,p)=>`<i class="${p<A?"on":p<A+u?"co":""}"></i>`).join("")}</span>${a?`<button type="button" data-grow="${c}" ${A>=r?"disabled":""} aria-label="Add a point to ${h}">${A>=r?"Max":"+"}</button>`:""}</div>`}).join("")}`}function tv(n,e="../street-3v3/"){if(!document.getElementById("heroCss")){let i=document.createElement("style");i.id="heroCss",i.textContent=MS,document.head.append(i)}let t=aa(n);return`<div class="hpick"><div class="heroes" role="group" aria-label="Choose your player">${oa.map(i=>`<button type="button" data-hero="${i.id}" aria-pressed="${i.id===t}"><img src="${e}hero-${i.id}.webp" alt="" width="160" height="160">${i.name}<small>${i.role}</small></button>`).join("")}</div><div class="hgrow" data-first="${n||""}">${ev(n)}</div></div>`}var oa,Vd,Zl,Kg,qg,eu,aa,jg,mr,$g,Jg,wS,MS,nv=ct(()=>{oa=[{id:"kian",name:"Kian",role:"Finisher",look:{head:"kian",skin:"#e3ae85",hair:"short",hairColor:"#2b1b12",iris:"#5a3518",girl:0}},{id:"zuri",name:"Zuri",role:"Rocket",look:{head:"zuri",skin:"#6a3d25",hair:"puffs",hairColor:"#15100e",iris:"#3f2412",girl:1}},{id:"mika",name:"Mika",role:"Wizard",look:{head:"mika",skin:"#eebf96",hair:"side",hairColor:"#17130f",iris:"#3a2414",girl:0}},{id:"ruby",name:"Ruby",role:"Playmaker",look:{head:"ruby",skin:"#f5cdb0",hair:"tail",hairColor:"#a8481c",iris:"#3f7d4a",girl:1,freckles:1}}],Vd=null,Zl=()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}},Kg=()=>"kickademy.hero."+Zl(),qg={kian:{shot:5,dribble:3,pass:2,speed:3},zuri:{shot:3,dribble:3,pass:2,speed:5},mika:{shot:2,dribble:5,pass:3,speed:3},ruby:{shot:3,dribble:2,pass:5,speed:3}},eu=()=>{try{let n=JSON.parse(localStorage.getItem("kickademy.growth."+Zl())||"null");return n&&typeof n=="object"&&n.heroes?n:null}catch{return null}};aa=(n="kian")=>{let e=Vd;try{e=localStorage.getItem(Kg())||Vd}catch{}return oa.some(t=>t.id===e)?e:n},jg=n=>{if(oa.some(e=>e.id===n)){Vd=n;try{localStorage.setItem(Kg(),n),localStorage.setItem("kickademy.heroNew."+Zl(),"1")}catch{}}},mr=n=>{let e=aa(n);return oa.find(t=>t.id===e)},$g=[["shot","Shot"],["dribble","Dribble"],["pass","Pass"],["speed","Speed"]],Jg=()=>"kickademy.spend."+Zl(),wS=n=>{let e=eu(),t=e&&e.heroes[aa(n)];return t&&t.free>0?+t.free:0};typeof document<"u"&&document.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-grow]");if(!e)return;let t=e.closest(".hgrow");_S(e.dataset.grow,t.dataset.first||void 0)&&(t.innerHTML=ev(t.dataset.first||void 0,e.dataset.grow),dispatchEvent(new Event("kickademy:grow")))});MS='.heroes{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.heroes button{padding:0 0 6px;border:3px solid transparent;border-radius:16px;overflow:hidden;background:#ffffff1c;color:#fff;font:400 15px/1.15 "Lilita One","Lilita",sans-serif;min-height:0;height:auto;width:auto;display:block;text-align:center;touch-action:manipulation;box-shadow:none}.heroes img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;margin-bottom:4px}.heroes small{display:block;font:700 11px/1.1 Nunito,sans-serif;opacity:.85}.heroes button[aria-pressed=true]{border-color:#ffd23f;background:#ffd23f;color:#1b1f3a}@media(max-height:480px){.heroes{gap:6px}.heroes img{aspect-ratio:1.7;object-position:50% 34%;margin-bottom:2px}.heroes button{font-size:13px;padding-bottom:4px}.heroes small{display:none}}.hpick{display:grid;gap:8px;min-width:0}.hgrow{display:grid;gap:5px;padding:10px 12px;border-radius:16px;background:#0b102e66;color:#fff;text-align:left;font:800 13px/1.2 Nunito,sans-serif}.hgrow:empty{display:none}.hgrow p{margin:0}.hg-top{display:flex;justify-content:space-between;align-items:center;gap:8px}.hg-top>b{font:400 18px/1 "Lilita One","Lilita",sans-serif;color:#ffd23f}.hg-bar{height:9px;border-radius:6px;background:#0006;overflow:hidden}.hg-bar i{display:block;height:100%;border-radius:6px;background:#ffd23f}.hgrow .hg-free{background:#ffd23f;color:#1b1f3a;border-radius:10px;padding:4px 10px;font-size:14px;line-height:1.2}.hg-row{display:flex;align-items:center;gap:8px;min-height:22px}.hg-row>b{width:58px;flex:none;font:400 15px/1 "Lilita One","Lilita",sans-serif}.hg-row>span{flex:1;display:flex;gap:3px}.hg-row>span i{flex:1;height:9px;border-radius:5px;background:#ffffff30}.hg-row>span i.on{background:#ffd23f}.hg-row>span i.co{background:#7cf2c0}.hgrow .hg-row button{flex:none;width:46px;min-width:0;height:44px;min-height:0;padding:0;margin:0;border:0;border-radius:13px;background:#ffd23f;color:#1b1f3a;font:400 24px/1 "Lilita One","Lilita",sans-serif;box-shadow:0 3px 0 #b98a10;touch-action:manipulation}.hgrow .hg-row button[disabled]{background:#ffffff30;color:#fff;box-shadow:none;font-size:14px}@media(max-height:480px){.hgrow{grid-template-columns:1fr 1fr;gap:4px 12px;padding:8px 10px}.hg-top,.hg-bar{grid-column:1/-1}.hg-bar{height:7px}.hgrow .hg-row button{height:40px}.hg-row{display:grid;grid-template-columns:1fr auto;gap:3px 8px;align-items:center}.hg-row>b{width:auto;font-size:14px;align-self:end}.hg-row>span{gap:2px;grid-column:1;align-self:start;width:100%}.hg-row>span i{height:7px}.hgrow .hg-row button{grid-column:2;grid-row:1/3}}@media (prefers-reduced-motion:no-preference){.hg-row.up{animation:hgup .6s}@keyframes hgup{35%{transform:scale(1.05);filter:brightness(1.5)}}}'});function tu(){let n=new ol({color:16777215,shininess:70,specular:5592405}),e=(1+Math.sqrt(5))/2,t=[[-1,e,0],[1,e,0],[-1,-e,0],[1,-e,0],[0,-1,e],[0,1,e],[0,-1,-e],[0,1,-e],[e,0,-1],[e,0,1],[-e,0,-1],[-e,0,1]].map(r=>new F(...r).normalize()),i=[];for(let r of[-1,1])for(let o of[-1,1])for(let a of[-1,1])i.push(new F(r,o,a));for(let r of[-1,1])for(let o of[-1,1])i.push(new F(0,r/e,o*e)),i.push(new F(r/e,o*e,0)),i.push(new F(r*e,0,o/e));i.forEach(r=>r.normalize()),n.userData.skin={value:0},n.userData.t={value:0},n.onBeforeCompile=r=>{r.uniforms.uSkin=n.userData.skin,r.uniforms.uT=n.userData.t,r.uniforms.uP={value:t},r.uniforms.uH={value:i},r.vertexShader=`varying vec3 vObj;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vObj = position;`),r.fragmentShader=`uniform vec3 uP[12]; uniform vec3 uH[20]; uniform float uSkin, uT; varying vec3 vObj; vec3 bGlow;
     float h3(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5); }
     float no(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
     vec2 cell(vec3 p){ vec3 i = floor(p); float a = 9., b = 9.; for (int x=-1;x<2;x++) for (int y=-1;y<2;y++) for (int z=-1;z<2;z++) { vec3 o = i + vec3(x,y,z); vec3 q = o + .5 + .4*(vec3(h3(o),h3(o+7.),h3(o+13.))*2.-1.); float d = length(p-q); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return vec2(a, b - a); }
     vec3 hue(float h){ return clamp(abs(fract(h + vec3(0.,.667,.333))*6.-3.)-1., 0., 1.); }
`+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
       vec3 n = normalize(vObj);
       float b1 = -2., b2 = -2.; float isP = 0.;
       for (int i = 0; i < 12; i++) { float d = dot(n, uP[i]); if (d > b1) { b2 = b1; b1 = d; isP = 1.; } else if (d > b2) b2 = d; }
       for (int i = 0; i < 20; i++) { float d = dot(n, uH[i]); if (d > b1) { b2 = b1; b1 = d; isP = 0.; } else if (d > b2) b2 = d; }
       float seam = 1. - smoothstep(0.004, 0.016, b1 - b2);
       vec3 panel = mix(vec3(0.97), vec3(0.03, 0.27, 0.62), isP);
       // a thin gold ring around each blue panel
       float ring = isP * (1. - smoothstep(0.012, 0.03, abs(b1 - 0.945)));
       panel = mix(panel, vec3(1.0, 0.78, 0.1), ring * 0.9);
       bGlow = vec3(0.); float sm = seam;
       if (uSkin > .5 && uSkin < 1.5) { vec2 g = vec2(atan(n.z, n.x) * 6.366, asin(n.y) * 9.); g.x += step(1., mod(g.y, 2.)) * .5; vec2 f = fract(g) - vec2(.5, 1.); float r = length(f * vec2(1.05, .95)); panel = mix(vec3(.02,.30,.10), vec3(.18,.85,.30), smoothstep(.95,.2,r)); panel = mix(panel, vec3(1.,.80,.15), smoothstep(.07,.03,abs(r-.86))*step(r,.95)); sm = 0.; }
       else if (uSkin > 1.5 && uSkin < 2.5) { float a = no(n*3.+uT*.12), b = no(n*7.-uT*.1); panel = mix(vec3(.03,.01,.12), vec3(.45,.08,.75), smoothstep(.35,.8,a)); panel = mix(panel, vec3(.05,.55,.95), smoothstep(.55,.85,b)*.8); panel = mix(panel, vec3(1.,.35,.75), smoothstep(.7,.9,a*b*2.)); vec3 q = floor(n*26.); float st = step(.975, h3(q)); bGlow = vec3(st)*(.6+.4*sin(uT*3.+h3(q+1.)*20.)) + panel*.35; sm *= .35; }
       else if (uSkin > 2.5 && uSkin < 3.5) { vec2 k = cell(n*3.2); float cr = smoothstep(.16,.02,k.y); panel = mix(vec3(.05,.03,.04), vec3(.18,.08,.07), no(n*12.)); bGlow = mix(vec3(1.,.12,.0), vec3(1.,.85,.2), smoothstep(.4,1.,cr)) * cr * (1.15+.35*sin(uT*2.+no(n*3.)*9.)); sm = 0.; }
       else if (uSkin > 3.5 && uSkin < 4.5) { vec2 k = cell(n*2.7); panel = mix(vec3(.45,.85,1.), vec3(.88,.98,1.), smoothstep(0.,.5,k.x)); panel = mix(panel, vec3(1.), smoothstep(.09,.0,k.y)); panel = mix(panel, vec3(.10,.50,.90), smoothstep(.5,.9,no(n*4.))*.55); bGlow = vec3(.05,.16,.22); sm = 0.; }
       else if (uSkin > 4.5 && uSkin < 5.5) { panel = mix(vec3(1.), hue(atan(n.z,n.x)/6.2832 + n.y*.35 + uT*.06), .92); panel = mix(panel, vec3(1.), isP*.85); bGlow = panel*.14; }
       else if (uSkin > 5.5) { panel = mix(vec3(1.,.74,.05), vec3(1.), isP); vec3 q = uP[0]; float best = -2.; for (int i=0;i<12;i++) { float d = dot(n,uP[i]); if (d>best) { best=d; q=uP[i]; } } vec3 u = normalize(cross(q, abs(q.y)<.9?vec3(0,1,0):vec3(1,0,0))), v = cross(q,u); vec2 e = vec2(dot(n,u),dot(n,v))*4.6; float an = atan(e.y,e.x), rr = length(e), sr = mix(.42,1.,pow(abs(fract(an/1.25664)-.5)*2.,1.4)); panel = mix(panel, vec3(.95,.12,.18), smoothstep(.04,-.04,rr-sr*.9)*isP); }
       diffuseColor.rgb *= mix(panel, vec3(0.55), sm * 0.8);`).replace("#include <opaque_fragment>",`outgoingLight += bGlow;
#include <opaque_fragment>`)};let s=new Re(new wi(bS,32,24),n);return s.castShadow=!0,s}function iv(n=90){let e=new Float32Array(n*2*3),t=new Float32Array(n*2),i=new vt;i.setAttribute("position",new je(e,3)),i.setAttribute("alpha",new je(t,1));let s=[];for(let A=0;A<n-1;A++){let u=A*2;s.push(u,u+1,u+2,u+1,u+3,u+2)}i.setIndex(s);let r=new yt({transparent:!0,depthWrite:!1,blending:bs,side:en,uniforms:{color:{value:new ce(16777215)},fade:{value:1}},vertexShader:"attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"uniform vec3 color; uniform float fade; varying float vA; void main(){ gl_FragColor = vec4(color * vA * fade, vA * fade); }"}),o=new Re(i,r);o.frustumCulled=!1;let a=[],l=new F,c=new F,h=new F;return{mesh:o,clear(){a.length=0,i.setDrawRange(0,0),r.uniforms.fade.value=1},push(A){let u=a[a.length-1];u&&u.distanceToSquared(A)<.04||(a.push(A.clone()),a.length>n&&a.shift())},update(A){let u=a.length;if(u<2){i.setDrawRange(0,0);return}for(let f=0;f<u;f++){let p=a[Math.max(0,f-1)],g=a[Math.min(u-1,f+1)];c.subVectors(g,p).normalize(),h.subVectors(A.position,a[f]).normalize(),l.crossVectors(c,h).normalize();let m=f/(u-1),d=.03+.07*m;e.set([a[f].x+l.x*d,a[f].y+l.y*d,a[f].z+l.z*d],f*6),e.set([a[f].x-l.x*d,a[f].y-l.y*d,a[f].z-l.z*d],f*6+3),t[f*2]=t[f*2+1]=Math.pow(m,1.4)*.85}i.attributes.position.needsUpdate=!0,i.attributes.alpha.needsUpdate=!0,i.setDrawRange(0,(u-1)*6)},set fade(A){r.uniforms.fade.value=A}}}function sv(n=46){let e=new qt({color:16777215,transparent:!0,opacity:.85,depthWrite:!1,toneMapped:!1}),t=new Fo(new wi(.055,8,6),e,n);t.count=0,t.frustumCulled=!1,t.renderOrder=5;let i=new ke,s=new ce;return{mesh:t,show(r,o,a){let l=0,c=0,h=Math.floor(r.length*o);for(let A=1;A<h&&c<n;A++){let u=r[A-1],f=r[A];if(l+=Math.hypot(f[0]-u[0],f[1]-u[1],f[2]-u[2]),l<.75)continue;l=0;let p=1-.55*(A/h);i.makeScale(p,p,p).setPosition(f[0],f[1],f[2]),t.setMatrixAt(c,i),t.setColorAt(c,s.setHex(a&&A>h-6?16739179:16777215)),c++}t.count=c,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)},hide(){t.count=0}}}function rv(n=220){let e=new Jt(.09,.14),t=new qt({side:en,toneMapped:!1}),i=new Fo(e,t,n);i.count=0,i.frustumCulled=!1;let s=[],r=[16766474,813496,16777215,3727483,16196997,16747546].map(a=>new ce(a)),o=new Yt;return{mesh:i,fire(a,l=n,c=1){s.length=0;for(let h=0;h<Math.min(n,l);h++)s.push({p:a.clone().add(new F((Math.random()-.5)*6*c,Math.random()*1.5,(Math.random()-.5)*2)),v:new F((Math.random()-.5)*6,5+Math.random()*7,2+Math.random()*5),r:new F(Math.random()*6,Math.random()*6,Math.random()*6),c:r[h%r.length],life:3+Math.random()*1.5}),i.setColorAt(h,s[h].c);i.count=s.length,i.instanceColor&&(i.instanceColor.needsUpdate=!0)},update(a,l){if(!s.length)return;let c=0;s.forEach((h,A)=>{h.life-=a,h.v.y-=4.5*a,h.v.multiplyScalar(1-1.6*a),h.v.x+=Math.sin(l*3+A)*.6*a,h.p.addScaledVector(h.v,a),h.p.y<.02&&(h.p.y=.02,h.v.set(0,0,0)),h.life>0&&c++,o.position.copy(h.p),o.rotation.set(h.r.x*l,h.r.y*l,h.r.z*l);let u=h.life>0?1:0;o.scale.set(u,u,u),o.updateMatrix(),i.setMatrixAt(A,o.matrix)}),i.instanceMatrix.needsUpdate=!0,c||(s.length=0,i.count=0)}}}var bS,Wd=ct(()=>{yn();bS=.11});function lv(n,e){if(fn!==n){fn=n,iu=e,Aa=fn.createGain(),Aa.gain.value=0,Aa.connect(iu),su=fn.createGain(),su.gain.value=1.05,su.connect(iu),BS(),lu(),nc();for(let t of["pointerup","keydown"])addEventListener(t,cu,{passive:!0})}}function BS(){sn=new Audio,sn.preload="auto",sn.src=PS,ov=fn.createMediaElementSource(sn),ov.connect(Aa),sn.addEventListener("ended",()=>{gr&&(clearTimeout(ou),ou=setTimeout(nc,1800))}),sn.play().catch(()=>{})}async function nc(){if(!(!fn||Yd||!hv())){Yd=!0;try{ru||(jl=[cv]),jl.length||(jl=TS.filter(i=>i!==ru).sort(()=>ha()-.5));let n=jl[0],e=await fetch(Jd+n+".mp3?v=1");if(!e.ok)throw 0;let t=await e.blob();jl.shift(),ru=n,gr&&URL.revokeObjectURL(gr),gr=URL.createObjectURL(new Blob([t],{type:"audio/mpeg"})),sn.src=gr,jr(!0),cu()}catch{clearTimeout(ou),ou=setTimeout(nc,2e4)}finally{Yd=!1}}}function jr(n){Aa&&Aa.gain.setTargetAtTime(Kd?jd*tc:0,au(),n?.05:.4)}function ic(n){jd=n,jr()}function uv(n){Kd=n,jr(!0),fn&&(n?gr&&!sn.ended?cu():nc():sn.pause())}function fv(n){Zd=n,jr(!0),n||Au()}function dv(n){let e=rs&&rs[n];if(!e||!fn)return null;let t=la.get(e);return t||(t=fetch(Jd+"v/"+e+".mp3").then(i=>i.ok?i.arrayBuffer():Promise.reject()).then(i=>new Promise((s,r)=>fn.decodeAudioData(i,s,r))),la.set(e,t),t.catch(()=>la.delete(e)),la.size>90&&la.delete(la.keys().next().value)),t}function Au(){if($l++,ec){try{ec.stop()}catch{}ec=null}ca=-1,tc=1,jr()}async function hu(n,e=2,t=1){if(!Zr||!Zd||!fn||document.hidden)return!1;await lu(),n=[].concat(n);for(let s of n)vr(s)||pv.push(s);if(n=n.filter(vr),!n.length||ca>=0&&e<=ca&&e<3)return!1;Au();let i=$l;ca=e;try{for(let s of n){let r=await dv(s);if(i!==$l)return!1;if(r&&(tc=.42,jr(),await new Promise(o=>{let a=fn.createBufferSource(),l=fn.createGain();l.gain.value=t,a.buffer=r,a.connect(l),l.connect(su),a.onended=o,setTimeout(o,r.duration*1e3+400),ec=a,a.start(),window.__snd&&window.__snd.said.push(s)}),i!==$l))return!1}}catch{}return i===$l&&(ec=null,ca=-1,tc=1,jr(),mv=fn?au():0),!0}function av(n){if(!rs)return null;let e=nu[n];if(!e||!e.length){e=[];for(let i=0;vr((n.includes(".")?n:"c."+n)+"."+i);i++)e.push(i);e.sort(()=>ha()-.5),e.length>1&&e[0]===nu[n+"!"]&&e.push(e.shift()),nu[n]=e}if(!e.length)return null;let t=e.shift();return nu[n+"!"]=t,(n.includes(".")?n:"c."+n)+"."+t}function qd(n,e=[]){let t=RS[n]||[2,1,0];if(!Zr||!fn||!rs){fn&&lu();return}if(ha()>t[1]||t[0]<3&&au()-mv<t[2])return;let i=[av(n),...[].concat(e).map(s=>s&&(vr(s)?s:av(s)))].filter(Boolean);return hu(i,t[0])}function uu(n,e,t,i){if(!n)return qd("them",i&&i[0]===i[1]?[]:[]);let[s,r]=i||[1,0],o=[];return e&&vr("n."+e+".0")&&ha()<.75?o.push("n."+e):s===r?o.push("level"):s===r+1?o.push("lead"):s>2&&s-r>1&&ha()<.6&&o.push("again"),ha()<.45&&o.push("emmagoal"),qd({header:"goalhead",volley:"goalvolley",penalty:"goalpen",free:"goalfree"}[t]||"goal",o)}async function fu(n,e=1,t={}){if(!fn||!Zd)return null;await lu();try{let i=await dv("x."+n);if(!i)return null;let s=fn.createBufferSource(),r=fn.createGain();return s.buffer=i,t.loop&&(s.loop=!0,s.loopStart=.2,s.loopEnd=11.2),s.playbackRate.value=t.rate||1,r.gain.value=e,s.connect(r),r.connect(t.out||iu),s.start(au()+(t.at||0)),{n:s,g:r}}catch{return null}}function $d(n){Zr=n,ES("kickademy.voice",n),n||Au()}var Jd,fn,iu,Aa,su,rs,Xd,la,au,ha,SS,ES,Zr,Kd,Zd,lu,TS,cv,jl,sn,ov,gr,Yd,jd,tc,ou,CS,Av,PS,hv,cu,ru,vr,pv,ec,ca,$l,mv,RS,nu,gv,du,IS,ep=ct(()=>{Jd="../sound/",fn=null,iu=null,Aa=null,su=null,rs=null,Xd=null,la=new Map,au=()=>fn.currentTime,ha=Math.random,SS=(n,e)=>{try{let t=localStorage.getItem(n);return t===null?e:t==="1"}catch{return e}},ES=(n,e)=>{try{localStorage.setItem(n,e?"1":"0")}catch{}},Zr=SS("kickademy.voice",!0),Kd=!0,Zd=!0;lu=()=>Xd=Xd||fetch(Jd+"voice.json?v=3").then(n=>n.ok?n.json():Promise.reject()).then(n=>rs=n).catch(()=>{Xd=null,rs=null}),TS=["floodlights","cage","theblock","samba","glory","twelveyards","derbyday","victorylap"],cv="floodlights",jl=[],sn=null,ov=null,gr="",Yd=!1,jd=.3,tc=1,ou=0,CS=!1,Av=n=>{cv=n},PS="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";hv=()=>Kd&&!CS&&!document.hidden,cu=()=>{hv()&&sn&&gr&&sn.paused&&!sn.ended&&sn.play().catch(()=>{})};ru="";document.addEventListener("visibilitychange",()=>{sn&&(document.hidden?(sn.pause(),Au()):gr&&!sn.ended?cu():nc())});vr=n=>!!(rs&&rs[n]),pv=[],ec=null,ca=-1,$l=0,mv=0;RS={kick:[2,1,0],kick3:[2,1,0],shot:[1,.55,.6],goal:[3,1,0],goalhead:[3,1,0],goalvolley:[3,1,0],goalpen:[3,1,0],goalfree:[3,1,0],them:[3,1,0],save:[2,.9,0],post:[2,1,0],miss:[2,.8,0],cross:[1,.6,.5],corner:[1,.8,.3],cornerthem:[1,.8,.3],throw:[0,.35,1],goalkick:[0,.4,1],foul:[2,1,0],penalty:[3,1,0],penaltythem:[3,1,0],free:[1,.9,.3],wall:[2,1,0],steal:[1,.5,1.6],skill:[1,.45,1.6],golden:[3,1,0],win:[3,1,0],lose:[3,1,0],draw:[3,1,0],last:[2,1,0],talk:[0,1,6],emma:[0,1,6],on:[0,.3,4]},nu={};gv=n=>vr("x."+n),du=()=>Zr;document.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-a=vox]");e&&($d(!Zr),e.textContent="Voices "+(Zr?"on":"off"),e.setAttribute("aria-pressed",Zr))});IS=()=>({song:ru,playing:!!sn&&!sn.paused,time:sn?sn.currentTime:0,prio:ca,lvl:jd,duck:tc,map:rs?Object.keys(rs).length:0});location.hash.startsWith("#test")&&(window.__snd={state:IS,say:hu,call:qd,goalCall:uu,said:[],get missing(){return[...new Set(pv)]}})});function np(){if(It)return It;let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;It=new n,Ei=It.createGain(),Ei.gain.value=xv?.9:0,Ei.connect(It.destination),pu=It.createBuffer(1,It.sampleRate*2,It.sampleRate);let e=pu.getChannelData(0),t=0,i=0,s=0;for(let r=0;r<e.length;r++){let o=Math.random()*2-1;t=.99765*t+o*.099,i=.963*i+o*.2965,s=.57*s+o*1.0526,e[r]=(t+i+s+o*.1848)*.2}return It}function mu(){let n=np();n&&n.state==="suspended"&&n.resume(),n&&!Os&&(DS(),lv(n,Ei),fu("crowd",.16,{loop:!0,out:Ei}))}function ip(n){xv=n,fv(n),uv(n),Ei&&Ei.gain.setTargetAtTime(n?.9:0,It.currentTime,.05)}function Yi(n,{type:e="bandpass",f:t=1e3,q:i=1,gain:s=.5,attack:r=.005,release:o,at:a=0,f2:l}={}){if(!np())return;let c=It.currentTime+a,h=It.createBufferSource();h.buffer=pu,h.loop=!0;let A=It.createBiquadFilter();A.type=e,A.frequency.setValueAtTime(t,c),A.Q.value=i,l&&A.frequency.exponentialRampToValueAtTime(l,c+n);let u=It.createGain();return u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(s,c+r),u.gain.exponentialRampToValueAtTime(1e-4,c+(o??n)),h.connect(A),A.connect(u),u.connect(Ei),h.start(c,Math.random()),h.stop(c+(o??n)+.05),u}function ei(n,e,{type:t="sine",gain:i=.3,at:s=0,to:r,attack:o=.004}={}){if(!np())return;let a=It.currentTime+s,l=It.createOscillator();l.type=t,l.frequency.setValueAtTime(n,a),r&&l.frequency.exponentialRampToValueAtTime(r,a+e);let c=It.createGain();c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(i,a+o),c.gain.exponentialRampToValueAtTime(1e-4,a+e),l.connect(c),c.connect(Ei),l.start(a),l.stop(a+e+.05)}function DS(){let n=It.createBufferSource();n.buffer=pu,n.loop=!0;let e=It.createBiquadFilter();e.type="bandpass",e.frequency.value=650,e.Q.value=.6;let t=It.createBiquadFilter();t.type="lowpass",t.frequency.value=2400,Os=It.createGain(),Os.gain.value=.07,n.connect(e),e.connect(t),t.connect(Os),Os.connect(Ei),n.start()}function tp(n,e,t=.07){if(!Os)return;let i=It.currentTime;Os.gain.cancelScheduledValues(i),Os.gain.setTargetAtTime(n,i,.12),Os.gain.setTargetAtTime(t,i+e,.9)}var It,Ei,Os,xv,pu,Dt,yv=ct(()=>{ep();Av("glory");ic(.4);It=null,Ei=null,Os=null,xv=!0,pu=null;Dt={intro(n){[[0,4,7],[4,7,12],[0,7,9,12],[0,3,7,10],[0,5,9,12],[0,7,12,16]][n].forEach((t,i)=>ei(262*Math.pow(2,t/12),.23,{type:"triangle",gain:.11,at:i*.115}))},kick(n=1){ei(120,.16,{type:"sine",gain:.9*n,to:45}),Yi(.06,{type:"highpass",f:1800,gain:.35*n}),Yi(.12,{type:"lowpass",f:600,gain:.5*n})},whistle(){ei(2900,.32,{type:"square",gain:.05}),ei(2950,.32,{type:"sine",gain:.12}),ei(2900,.12,{type:"sine",gain:.12,at:.38})},net(){Yi(.45,{type:"bandpass",f:2600,q:.7,gain:.32,f2:900}),Yi(.25,{type:"lowpass",f:300,gain:.3})},post(){for(let[n,e]of[[640,.25],[1530,.14],[2470,.09],[3920,.05]])ei(n,1.1,{type:"sine",gain:e});Yi(.05,{type:"highpass",f:3e3,gain:.3})},thud(n=1){ei(90,.12,{gain:.6*n,to:50}),Yi(.1,{type:"lowpass",f:500,gain:.4*n})},bounce(n=.5){ei(110,.08,{gain:.35*n,to:60})},glove(){Yi(.09,{type:"bandpass",f:900,q:1.2,gain:.6}),ei(160,.1,{gain:.4,to:80})},board(){Yi(.18,{type:"bandpass",f:400,q:2,gain:.5}),ei(85,.25,{gain:.4})},goal(){fu("roar",.9,{out:Ei}),tp(.4,2.6),Yi(2.8,{type:"bandpass",f:900,q:.5,gain:.35,attack:.15,release:3})},ooh(){fu("ooh",.5,{out:Ei}),!gv("ooh")&&(tp(.3,.9),Yi(1.3,{type:"bandpass",f:420,q:4,gain:.32,attack:.12,f2:300,release:1.4}),Yi(1.3,{type:"bandpass",f:850,q:5,gain:.18,attack:.12,f2:600,release:1.4}))},tension(){tp(.13,1.5)},star(n){ei(660*Math.pow(1.26,n),.35,{type:"triangle",gain:.22,at:0}),ei(1320*Math.pow(1.26,n),.25,{type:"sine",gain:.08})},click(){ei(880,.06,{type:"triangle",gain:.12})},fanfare(){[523,659,784,1046].forEach((n,e)=>ei(n,.3,{type:"triangle",gain:.18,at:e*.11}))}};document.addEventListener("visibilitychange",()=>{It&&(document.hidden?It.suspend():It.resume()).catch(()=>{})})});function _v(n,e){let t=new Ni,i=new gn(24,1,.05,20),s=new Map,r=[],o=null;t.add(new ws(16777215,9675741,1.9));let a=new _i(16774373,2.5);a.position.set(2,3,4),t.add(a);let l=new _i(10479871,2.4);l.position.set(-2.4,1.6,-2.6),t.add(l);let c=tu();c.castShadow=!1;let h=document.createElement("canvas");h.width=h.height=_t;let A=h.getContext("2d");function u(y){let[P,R]=LS[y],U=A.createRadialGradient(_t/2,_t*.46,10,_t/2,_t*.5,_t*.75);U.addColorStop(0,P),U.addColorStop(1,R),A.globalAlpha=1,A.fillStyle=U,A.fillRect(0,0,_t,_t),A.save(),A.translate(_t/2,_t*.5),A.fillStyle="#ffffff",A.globalAlpha=y===3?.13:.06;for(let I=0;I<12;I++)A.rotate(gu/6),A.beginPath(),A.moveTo(0,0),A.lineTo(-_t*.09,-_t),A.lineTo(_t*.09,-_t),A.fill();A.restore()}let f=(y,P,R,U=1)=>{A.globalAlpha=U,A.strokeStyle=R,A.lineCap=A.lineJoin="round",A.lineWidth=P,A.beginPath(),A.moveTo(...y[0]),y.length===3?A.quadraticCurveTo(...y[1],...y[2]):y.length===4?A.bezierCurveTo(...y[1],...y[2],...y[3]):y.slice(1).forEach(I=>A.lineTo(...I)),A.stroke(),A.globalAlpha=1},p=(y,P,R,U,I=.9)=>{let H=A.createRadialGradient(y,P,0,y,P,R);H.addColorStop(0,U),H.addColorStop(1,U+"00"),A.globalAlpha=I,A.fillStyle=H,A.fillRect(y-R,P-R,R*2,R*2),A.globalAlpha=1},g=(y,P,R,U,I=0)=>{A.save(),A.translate(y,P),A.rotate(I),A.fillStyle="#4a2c1c",A.beginPath(),A.arc(0,-R*.86,R*.13,0,7),A.fill(),A.fillStyle=U,A.beginPath(),A.roundRect(-R*.17,-R*.74,R*.34,R*.4,R*.08),A.fill(),A.fillStyle="#fff",A.fillRect(-R*.15,-R*.36,R*.3,R*.12),A.fillStyle=U,A.fillRect(-R*.14,-R*.24,R*.11,R*.24),A.fillRect(R*.03,-R*.24,R*.11,R*.24),A.restore()},m=(y,P,R,U=4)=>{for(let I=0;I<U;I++)g(y+I*R*.36,P,R,"#d9263c")},d=[{at:[132,140,.62],back(){p(132,140,110,"#ffffff",.5)}},{at:[186,86,.4],back(){m(84,190,72,4);for(let[y,P,R]of[[40,"#ffe23d",.25],[24,"#ffe23d",.6],[9,"#fffbd0",1]])f([[70,238],[-30,60],[186,86]],y,P,R)}},{at:[178,92,.46],back(){for(let[y,P,R,U]of[[0,74,"#ff3d00",.45],[0,50,"#ff7a1c",.8],[0,28,"#ffd23d",.95],[0,12,"#ffffff",1]])A.globalAlpha=U,A.fillStyle=R,A.beginPath(),A.moveTo(178-P*.55,92-P*.45),A.quadraticCurveTo(96,150,20,250),A.quadraticCurveTo(120,190,178+P*.45,92+P*.55),A.fill();A.globalAlpha=1,p(178,92,84,"#ffd23d",.8);for(let[y,P,R]of[[60,80,50],[40,130,40],[180,200,46],[130,236,36]])f([[y,P],[y-R*.6,P+R*.75]],6,"#ffffff",.6)}},{at:[190,150,.38],back(){m(66,206,72,4);for(let[y,P,R]of[[38,"#3fe0ff",.25],[22,"#3fe0ff",.65],[8,"#ffffff",1]])f([[22,236],[60,-10],[170,10],[190,150]],y,P,R)},front(){for(let y of[176,204])f([[y,196],[190,212],[190,212]],7,"#ffffff",0);f([[172,206],[190,224],[208,206]],9,"#ffffff")}},{at:[176,92,.44],back(){for(let[y,P,R]of[[40,"#c08bff",.25],[22,"#c08bff",.6],[8,"#fff",.95]]){let U=[];for(let I=0;I<=40;I++){let H=I/40;U.push([26+150*H+24*vu(H*15)*(1-H*.4),240-148*H+14*xu(H*15)])}f(U,y,P,R)}p(176,92,80,"#e6d2ff",.8)},front(){A.fillStyle="#2a1050";for(let y of[162,190])A.beginPath(),A.ellipse(y,86,7,11,0,0,7),A.fill();A.beginPath(),A.ellipse(176,112,8,6,0,0,7),A.fill(),A.fillStyle="#fff";for(let y of[164,192])A.beginPath(),A.arc(y,82,3,0,7),A.fill()}},{at:[132,132,.5],back(){p(132,132,130,"#ff5a3c",.8),g(50,150,96,"#d9263c",-.75),g(214,150,96,"#d9263c",.75),g(84,92,82,"#d9263c",-.35),g(182,92,82,"#d9263c",.35)},front(){for(let y=0;y<11;y++){let P=y*.571+.2,R=92+y*37%30;A.save(),A.translate(132+xu(P)*R,132+vu(P)*R),A.rotate(P*2),A.fillStyle=y%2?"#ffd23d":"#fff",A.beginPath(),A.moveTo(-9,7),A.lineTo(10,3),A.lineTo(-2,-9),A.fill(),A.restore()}}},{at:[132,160,.56],back(){p(132,160,130,"#ffe9a0",.95);for(let y=0;y<14;y++){let P=y*gu/7;f([[132+xu(P)*82,160+vu(P)*82],[132+xu(P)*118,160+vu(P)*118]],8,"#fff3c4",.75)}},front(){A.fillStyle="#ffc21a",A.strokeStyle="#8a4a00",A.lineWidth=5,A.lineJoin="round",A.beginPath(),A.moveTo(76,96),A.lineTo(66,36),A.lineTo(102,64),A.lineTo(132,22),A.lineTo(162,64),A.lineTo(198,36),A.lineTo(188,96),A.quadraticCurveTo(132,112,76,96),A.stroke(),A.fill();for(let[y,P,R]of[[132,82,"#e8344a"],[100,80,"#1f7bff"],[164,80,"#1f7bff"]])A.fillStyle=R,A.beginPath(),A.arc(y,P,8,0,7),A.fill()}}];function w(y,P){A.save(),A.shadowColor="#0008",A.shadowBlur=16,A.shadowOffsetY=8;let R=A.createLinearGradient(0,34,0,236);R.addColorStop(0,"#fff6cf"),R.addColorStop(.5,"#ffc93a"),R.addColorStop(1,"#c67a08"),A.fillStyle=R,A.beginPath(),A.arc(132,134,98,0,7),A.fill(),A.restore(),R=A.createRadialGradient(110,100,10,132,134,86),R.addColorStop(0,P[0]),R.addColorStop(1,P[1]),A.fillStyle=R,A.beginPath(),A.arc(132,134,82,0,7),A.fill(),A.globalAlpha=.18,A.fillStyle="#fff",A.beginPath(),A.ellipse(118,92,58,30,-.4,0,7),A.fill(),A.globalAlpha=1;let U="#ffffff",I="#ffe04a";if(y===0){for(let[H,Q]of[[50,U],[36,"#e8344a"],[22,U],[9,"#e8344a"]])A.fillStyle=Q,A.beginPath(),A.arc(144,122,H,0,7),A.fill();for(let H=0;H<5;H++)A.fillStyle=I,A.beginPath(),A.arc(76+H*13,196-H*15-H*H*.4,6,0,7),A.fill()}if(y===1&&(f([[86,190],[60,90],[172,92]],15,U),f([[146,66],[176,92],[148,120]],15,U),A.fillStyle=I,A.beginPath(),A.arc(86,190,17,0,7),A.fill()),y===2){A.fillStyle=I,A.strokeStyle="#7a3506",A.lineWidth=7,A.lineJoin="round",A.beginPath();for(let H of[[150,66],[88,148],[126,148],[110,206],[178,118],[138,118]])A.lineTo(...H);A.closePath(),A.stroke(),A.fill()}if(y===3&&(A.lineWidth=13,A.strokeStyle=U,A.beginPath(),A.arc(132,142,48,0,7),A.stroke(),A.fillStyle=U,A.fillRect(122,70,20,20),f([[132,142],[132,112]],10,I),f([[132,142],[154,152]],10,I)),y===4&&(A.fillStyle=U,A.beginPath(),A.moveTo(66,134),A.quadraticCurveTo(132,66,198,134),A.quadraticCurveTo(132,202,66,134),A.fill(),A.fillStyle="#1f7bff",A.beginPath(),A.arc(132,134,31,0,7),A.fill(),A.fillStyle="#0a1a44",A.beginPath(),A.arc(132,134,15,0,7),A.fill(),A.fillStyle=U,A.beginPath(),A.arc(122,124,7,0,7),A.fill()),y===5){for(let[H,Q]of[[104,"#ff7a1c"],[162,"#ff3d5c"]])p(H,134,48,"#ffe04a",.9),A.fillStyle=Q,A.beginPath(),A.arc(H,134,26,0,7),A.fill();f([[132,66],[132,92]],0,U,0),A.fillStyle=U,A.font="400 40px Lilita",A.textAlign="center",A.fillText("\xD72",133,206)}}let E=[["#3fa0ff","#0c3a9a"],["#3fd08a","#0a6a4a"],["#ff7a4a","#9a1e0c"],["#8a6aff","#2f1a90"],["#48d0e0","#0c5a80"],["#4a4a78","#14143a"]],b=tn(),B=new F,T=y=>{Kt(y,0,1,.1),y[C.AL]=y[C.AR]=.55,y[C.AL+1]=y[C.AR+1]=.42,y[C.AL+3]=y[C.AR+3]=1.15};function v(y,P,R){let U=1,I=2.4,H=-.45,Q=0;Kt(b,.4,1,.12),y==="Kits"&&(U=1.16,I=1.05,H=-.35),(y==="Hair"||y==="Bands")&&(U=1.7,I=.66,H=-.5),y==="Gloves"&&(T(b),U=1.12,I=.92,H=-.3),y==="Boots"&&(U=.115,I=.46,H=-1.02,Q=.24,b[C.L]=.07,b[C.R]=-.07),y==="Moves"?(Xl(R,P,[.5,.47,.5,.4,.45,.35][P],0,0,-.4),U=1.12,I=2.75):(fr(R,b,0,0,0,H),ss(R,.7,.08)),y==="Moves"&&P===2&&(U=.8,I=2.2),R.root.updateMatrixWorld(!0);let G=5;i.fov=2*Math.atan(I/2/G)*180/gu;let q=y==="Boots"?.02:y==="Moves"?R.root.position.x:0,z=y==="Moves"?R.root.position.z:0;i.position.set(q,U+Q*G*.9,z+G),i.lookAt(q,U,z),i.updateProjectionMatrix()}function _(){let y=n.getPixelRatio(),P=n.domElement;n.setRenderTarget(null),n.setViewport(0,0,_t/y,_t/y),n.setScissor(0,0,_t/y,_t/y),n.setScissorTest(!0);let R=n.getClearAlpha();n.setClearColor(0,0),n.clear(),n.render(t,i);let U=[P,0,P.height-_t,_t,_t,0,0,_t,_t];A.drawImage(...U),n.setScissorTest(!1),n.setViewport(0,0,P.width/y,P.height/y),n.setClearAlpha(R)}function L(y){let{cat:P,i:R,cost:U,kit:I}=y;if(u(ua(U)),c.removeFromParent(),P==="Skills")w(R,E[R]);else if(P==="Shots"||P==="Balls"){let H=P==="Shots"?d[R]:{at:[132,134,.74],back(){p(132,134,130,"#ffffff",.35)}};H.back(),c.userData.set?.(),c.material.userData.skin.value=P==="Balls"?R:0,c.material.color.set(P==="Shots"&&R?I.color:"#ffffff"),P==="Shots"&&R&&c.material.color.lerp(new ce("#ffffff"),.42),t.add(c),c.rotation.set(.35,-.5,.15),c.position.set(0,0,0);let Q=3,G=.22/H.at[2];i.fov=2*Math.atan(G/2/Q)*180/gu;let q=(H.at[0]-_t/2)/_t*G,z=(_t/2-H.at[1])/_t*G;i.position.set(-q,-z,Q),i.lookAt(-q,-z,0),i.updateProjectionMatrix(),A.globalAlpha=.35,A.fillStyle="#000",A.beginPath(),P==="Balls"&&A.ellipse(132,240,74,11,0,0,7),A.fill(),A.globalAlpha=1,_(),H.front?.()}else{let H=Xr(e(I));t.add(H.root),v(P,R,H),A.globalAlpha=.3,A.fillStyle="#000",P==="Moves"&&(A.beginPath(),A.ellipse(132,244,64,9,0,0,7),A.fill()),A.globalAlpha=1,_(),H.free(),H.root.removeFromParent()}return h.toDataURL("image/webp",.86)}return{get(y,P){return s.has(y)?s.get(y):(r.some(R=>R.key===y)||r.push({key:y,...P}),null)},forget(){r.length=0},busy:()=>r.length>0,step(){let y=r.shift();if(!y)return;let P="";try{P=L(y)}catch(R){console.error(R)}s.set(y.key,P),s.size>140&&s.delete(s.keys().next().value);for(let R of document.querySelectorAll('img[data-art="'+y.key+'"]'))R.src=P,R.classList.add("in")}}}var _t,gu,vu,xu,rP,oP,aP,LS,ua,wv,Mv=ct(()=>{yn();Qh();Is();jo();Wd();_t=264,{PI:gu,sin:vu,cos:xu,random:rP,max:oP,min:aP}=Math,LS=[["#2f6fd6","#123066"],["#1fa57a","#0b4a3c"],["#8b46e0","#371466"],["#f0a51c","#7a3506"],["#12b7d8","#0b3f6b"]],ua=n=>n<0?4:n===0?0:n<350?1:n<800?2:3,wv=["Basic","Cool","Rare","Legend","Coach"]});function yr(n,e,t){return Vt[e][t][1]===0||n.owned.includes(e+t)}function sc(n){if(!n.mate&&!n.swing)return{x:0,z:0,cx:1,cz:0,to:(o,a)=>[o,a],back:o=>o};let e=n.mate?n.mate.x:0,t=n.mate?n.mate.z:0,i=Math.hypot(n.ball[0]-e,n.ball[2]-t),s=(n.ball[0]-e)/i,r=(n.ball[2]-t)/i;return{x:e,z:t,cx:r,cz:-s,to:(o,a)=>[(o-e)*r-(a-t)*s,(o-e)*s+(a-t)*r],back:o=>[o[0]*r+o[2]*s,o[1],-o[0]*s+o[2]*r]}}function rc(n,e){let t=gd(md(n.ball,n.wallSide),e?US(n.keeper,e):n.keeper);return n.shift&&(t.x0=t.bx=n.shift),n.out&&(t.z=n.out,t.x0=t.bx=n.ball[0]*n.out/n.ball[2]),n.near&&(t.z=.3),(n.mate||n.swing)&&(t.x0=t.bx=n.mate?Math.sign(n.ball[0])*.7:0),t}function fa(n,e,t){let i=cr(n.ball);return i.g=n.grav,i.wind=n.wind,i.v=[...e.v],i.w=[...e.w],i.knuckle=e.knuckle,i.blast=e.blast,qo(i,{...op(n,e.at),keeper:t||n.empty?null:rc(n,e)})}function wu(n,e){let[t,i,s,r,o,a=0,l=0]=e;if(!e.every(Number.isFinite)||e.length<5||e.length>7||l<0||l>60||a&&(n.mate||n.swing)||!Number.isInteger(a)||a<0||a>6||Math.abs(t)>9||i<.1||i>4.4||s<16||s>rp||Math.abs(r)>yu||o<0||o>1)throw Error("Invalid swipe");let c=28*o,h=null,A=a>4,u=sc(n),[f,p]=u.to(n.ball[0],n.ball[2]),g=t-f,m=-p,d=Math.hypot(g,m),w=()=>{let b=c/d,B=[m*b,r,-g*b];return{v:u.back(xd([f,n.ball[1],p],{x:t,y:i},s,B,h,n.grav)),w:u.back(B)}},E=null;if(a){i=Math.min(i,2.2),t=Math.max(-3.4,Math.min(3.4,t));let b=i,B=()=>{E=w();let y=fa(n,{...E,knuckle:h,blast:A,s:a,at:l},!0);for(let P=0;P<900&&!y.result;P++)Ls(y,1/240);return!!y.result&&y.result.kind==="goal"&&!y.flags.post&&(A||!y.flags.wall)},T=r,v=Math.abs(T)<8?-n.wallSide:Math.sign(T),_=s,L=a===1?[78,92,106,-78,-92,-106,62,-62].map(y=>[Math.max(24,Math.min(29,_)),y*v,0]):a===2?[[43,T*.4,0],[43,45*v,0],[43,-45*v,0],[38,0,40],[34,0,52],[31,0,50]]:a===3?[[31,T*.3,44],[29,T*.3,44],[27,T*.3,44],[29,0,58],[27,0,58],[25,0,40],[24,0,30]]:a===4?[[Math.max(28,_),T*.3,0],[30,40*v,0],[30,-40*v,0],[27,0,40],[25,0,34]]:a===5?[[Math.max(30,_),T,0]]:[[44,T*.4,0]];a===4&&(h={ax:26,ay:9,fx:13,fy:9,px:t>0?0:Math.PI,py:1});e:for(let y of[b,1,1.6])for(let[P,R,U]of L)if(i=y,s=P,r=R,c=U,B())break e}return E=w(),{...E,knuckle:h,blast:A,speed:s,wy:r,top:o,target:{x:t,y:i},a:e,s:a,at:l}}function da(n,e,t){let i=wu(n,e),s=fa(n,i),r=s.b,o=s.world.wall,a=s.world.keeper||rc(n),l=!1,c=!1,h=0;for(let w=0;w<1900;w++){if(Ls(s,1/240),!s.flags.wall)for(let E of o){let[b,B,T]=zr(E,i.at+s.time,s.time);Math.hypot(b-r.p[0],B-r.p[2])<.38&&(r.p[1]>(E.h||1.85)+T?l=!0:T>.1&&(c=!0))}if(t&&w%4===0&&t(r,a),s.result&&(!t||h++>=130))break}if(!s.result)throw Error("Incomplete shot");let A=s.result.cross,u=s.result.kind==="goal",f=s.flags,p=s.result.wall,g=u?20:0,m=u?"Goal":s.result.kind,d=(w,E)=>{w>g&&(g=w,m=E)};return u&&(Math.abs(A.x)>2.52&&(A.y>1.55||A.y<.6)&&d(35,"Corner"),Math.abs(i.wy)>27&&d(40,"Curl"),n.sheet&&d(n.sheet.length<2?50:35,"Through the hole"),n.long&&d(45,"Long shot"),n.out&&a&&!f.keeper&&d(45,"Chip"),f.ring&&d(45,"Through the hoop"),f.head&&d(45,"Header"),n.swing&&d(60,"From the corner flag"),l&&!p&&d(50,"Over the wall"),c&&!p&&d(50,"Under the wall"),i.s&&d(40,Vt.Shots[i.s][0])),{points:g,label:m,goal:u,shot:i,kind:s.result.kind}}function ap(n,e){let{c:t,i}=e;if(e.type==="item"){if(!Object.hasOwn(Vt,t)||!Number.isInteger(i)||!Vt[t][i])throw Error("Unknown item");if(!yr(n,t,i)){let s=Vt[t][i][1];if(s<0||n.coins<s)throw Error("Locked item");n.coins-=s,n.owned.push(t+i)}t==="Skills"?n.kit["skill"+i]=!n.kit["skill"+i]:t!=="Shots"&&(n.kit[t]=i)}else if(e.type==="profile"){if(!Jo.includes(e.age)||![-1,1].includes(e.foot)||!Number.isInteger(e.number)||e.number<1||e.number>99||typeof e.tag!="string"||!/^[A-Z0-9]{1,8}$/.test(e.tag))throw Error("Check player settings");for(let s of["age","foot","number","tag"])n[s]=e[s]}else if(e.type==="round"){let s=e.mode==="cup",r=e.mode==="rush",o=Vr();if(!["cup","career","rush"].includes(e.mode)||!Number.isInteger(i)||i<0||(r?!xr.includes(i)||xr.indexOf(i)>(n.rush||0):i>=Math.min(Fs,n.unlocked))||!Array.isArray(e.shots)||e.shots.length!==3||s&&e.week!==o)throw Error("Round unavailable");let a=0,l=0,c=0,h=0,A=Hr(n,i);if(e.shots.forEach((u,f)=>{if(u[5]&&(s||!yr(n,"Shots",u[5])||++h>sp(n)))throw Error("No charge left");if(s&&u[2]>31.51)throw Error("No boosts in the cup");let p=s||r?Gr(s?Nl(o,f):i,n.age,s,c):Vi(i,n.age,!1,c,f,A),g=da(p,u);g.goal?(l++,a+=g.points,c=0):c++}),s)n.cup.week!==o&&(n.cup={week:o,age:n.age,best:0}),n.cup.best=Math.max(n.cup.best,a);else{if(l===3&&(a+=75),r){let u=xr.indexOf(i);n.walls=n.walls||[],n.walls[u]=Math.max(n.walls[u]||0,l),l&&(n.rush=Math.max(n.rush||0,u+1))}else{let u=n.stars[i]||0,f=n.unlocked>i+1;l>=Gi&&u<Gi&&!f&&ur.includes(i+1)&&(a+=500),n.stars[i]=Math.max(n.stars[i]||0,l),l>=Gi&&(n.unlocked=Math.min(Fs,Math.max(n.unlocked,i+2))),n.tries=n.tries||{},n.stars[i]>=Gi?delete n.tries[i]:n.tries[i]=Math.min(9,(n.tries[i]||0)+1)}n.goals+=l,n.coins+=a,n.xp+=l*30+10}return{score:a,goals:l}}else throw Error("Unsupported action")}var Vt,bv,sp,Sv,rp,yu,xr,Ev,op,FS,US,Tv=ct(()=>{Bh();_d();Vt={Shots:[["Classic",0,"#ffffff","Your own swipe. Always ready."],["Banana",250,"#ffe23d","A huge bend. Goes right around the wall."],["Rocket",900,"#ff7a1c","So fast the keeper is late."],["Dipper",400,"#3fe0ff","Up over the wall, then it drops like a stone."],["Ghost",600,"#c08bff","It wobbles in the air and fools the keeper."],["Wall Breaker",750,"#ff3d5c","Blasts a hole through the wall!"],["Legend",2e3,"#ffc21a","Rocket speed that breaks the wall too."]],Boots:[["Rookie",0,"#ffffff","Your first pair."],["Fire Boots",300,"#ff481b","Power +2. Also a coach reward for Shooting 4."],["Ice Boots",500,"#75f4ff","Curve +2."],["Lightning",800,"#cbff20","Power +2, Curve +2."],["Gold Boots",2e3,"#ffb507","Power +4, Curve +4."]],Balls:[["Classic",0,"#ffffff"],["Dragon",220,"#39fc89"],["Galaxy",400,"#bc79ff"],["Lava",550,"#ff572c"],["Frozen",600,"#6efffe"],["Rainbow",850,"#ff71ca"],["Coach Star",-1,"#ffdc42","Ball Control 5/5"]],Kits:[["Blue Wave",0,"#285eff"],["Maple",150,"#ef243e"],["Midnight",250,"#19213b"],["Sunburst",400,"#ff9312"],["Academy",-1,"#12ce9b","Passing 4/5"]],Moves:[["Victory",0],["Backflip",350],["Knee Slide",240],["Robot",320],["Superhero",450],["Signature",700]],Hair:[["Brown",0,"#4e2b1a"],["Black",0,"#151526"],["Gold",0,"#de9425"],["Pink",70,"#ff428c"],["Blue",70,"#1e78ff"]],Skin:["#ffdab9","#e3a879","#b57648","#955634","#613517","#462510"].map((n,e)=>["Tone "+(e+1),0,n]),Gloves:[["Bare",0],["Arctic",80,"#eaffff"],["Volt",110,"#d2ff11"]],Bands:[["Off",0],["Sky",60,"#54ecff"],["Red",60,"#ff3344"],["Gold",120,"#ffcc23"]],Skills:[["Precision",180,null,"Full flight guide"],["Curve Master",250,null,"Bend with a smaller swipe"],["Power Shot",200,null,"Power +3 on every kick"],["Focus",300,null,"Extra slow motion"],["Goal Vision",200,null,"See an open corner"],["Extra Charge",600,null,"Two super shots every round"]]},bv=[[0,0],[2,0],[0,2],[2,2],[4,4]],sp=n=>n.owned.includes("Skills5")?2:1,Sv=n=>({speed:bv[n.Boots||0][0]*.6+(n.skill2?1.8:0),curve:1+bv[n.Boots||0][1]*.07+(n.skill1?.32:0)}),rp=36,yu=78,xr=[0,8,15,25,35],Ev=()=>({rush:0,walls:[],coins:0,xp:0,goals:0,unlocked:1,stars:[],owned:[],kit:{Skin:1},age:"U10",number:10,tag:"ACE",foot:1,bonus:[],cup:{},rev:0});op=(n,e=0)=>({wall:Rh(n),sheet:n.sheet,ring:n.ring,mate:n.mate&&{...n.mate,y:1.86},at:e,g:n.grav,wind:n.wind});FS={1:{react:.07,read:.45,quick:.85},2:{react:.09,read:1,quick:.8},3:{react:.08,read:.6,quick:.85},4:{react:.13,read:.2,quick:.9},5:{react:.13,read:1,quick:.85},6:{react:.14,read:1,quick:.75}},US=(n,e)=>{let t=FS[e.s];return t?{...n,react:n.react+t.react,read:n.read*t.read,track:n.track*t.read,quick:n.quick*t.quick}:n}});var dE={};function Ac(n){try{return JSON.parse(localStorage.getItem(Fv+n))}catch{return null}}function eo(n,e){try{return localStorage.setItem(Fv+n,JSON.stringify(e)),!0}catch{return!1}}function pp(n){return!!xe.kit["skill"+n]}function Cv(n){return new Promise((e,t)=>{if(!no)return t(Error("Waiting for the academy"));let i=++NS,s=setTimeout(()=>t(Error("Sync timed out")),15e3);dp=r=>{r.id===i&&(clearTimeout(s),dp=null,r.player?e(r):t(Error("Academy unavailable")))},no.postMessage({id:i,cmd:n})})}async function Eu(n){if(ya)return!1;ya=!0,va="";try{if(si){if(n){if(Ti)throw Error("Sync first");Ti={...n,rev:xe.rev,key:crypto.randomUUID()},eo(".pending",Ti)}let e=await Cv(Ti||{type:"read"});if(e.conflict&&Ti&&Ti.type==="round"&&e.player.rev!==Ti.rev&&(Ti={...Ti,rev:e.player.rev,key:crypto.randomUUID()},eo(".pending",Ti),e=await Cv(Ti)),xe=e.player,Uv=e.board||[],bu.push(...e.news||[]),Ma=!0,Ti=null,eo(".pending",null),e.conflict)return va="Profile changed. Retry this action.",!1}else{let e=JSON.parse(JSON.stringify(xe));n&&ap(e,n),xe=e,eo(".player",xe)||(va="Storage unavailable \u2022 session only")}return!0}catch{return va=si?"Academy sync unavailable":"Could not save changes",si&&(Ma=!1),!1}finally{ya=!1}}async function wp(){if(!si||ya||x.state!=="hub")return;let n=!Ma,e=await Eu();n&&e&&(rn=xe.unlocked-1,ii=Vi(rn).r),x.state==="hub"&&(!e||!document.activeElement?.matches("input"))&&cc()}function Iu(){let n=window.innerWidth,e=window.innerHeight;Ri.setSize(n,e,!1),Ct.aspect=n/e;let t=(Ct.aspect<1?37:48)*Math.PI/180,i=2*Math.atan(Math.tan(t/2)/Ct.aspect)*180/Math.PI;ni=Ct.aspect>1.2?1.5:1,Ct.fov=ni>1?29:Math.max(42,Math.min(72,i)),Ct.updateProjectionMatrix(),wa.width=n*Math.min(2,window.devicePixelRatio||1),wa.height=e*Math.min(2,window.devicePixelRatio||1)}function Nv(n){let e=Xr({shirt:n,shorts:1053742,socks:n,gloves:16777215,trim:1053742,boots:16054267,sleeves:1,skin:"#c98d5e",cut:"short",hair:"#17100c",number:1,name:"Keeper",ink:"#10142e",outline:"#ffffff"},4);return e.shirt=n,Zt.add(e.root),e}function ma(n,e,t,i,s,r,o,a=!1){let l=new Re(new bn(i,s,r),a?new qt({color:o,toneMapped:!1}):new Ai({color:o}));return l.position.set(n,e,t),cs.add(l),l}function Mp(n){let e=s=>Vt[s][n[s]||0][2],t=e("Kits"),i=n.Kits||0;return{shirt:t,trim:["#ffffff","#ffffff","#c4fa46","#ff3d6e","#10142e"][i],style:["stripes","sash","chev","fade","bolt"][i],shorts:["#101d52","#ffffff","#19213b","#10142e","#10142e"][i],socks:t,boots:e("Boots"),bootKind:n.Boots||0,...mr().look,hair:n.Hair?e("Hair"):mr().look.hairColor,cut:mr().look.hair,gloves:e("Gloves")||void 0,band:n.Bands?e("Bands"):void 0,number:xe.number,name:xe.tag}}function zS(n,e){let t=Vt[n][e],i=n==="Shots"||n==="Balls"||n==="Skills"?"":mr().id+xe.number+xe.tag+(n==="Kits"?"":n==="Moves"||n==="Gloves"?xe.kit.Kits||0:""),s=(n+e+i).replace(/[^\w]/g,"_"),r=mp.get(s,{cat:n,i:e,cost:t[1],kit:n==="Shots"?{color:t[2]}:{...xe.kit,Bands:n==="Hair"?0:xe.kit.Bands,[n]:e}});return'<img class="art'+(r?" in":"")+'" data-art="'+s+'" alt="" '+(r?'src="'+r+'"':"")+">"}function bp(n=null){so={...xe.kit,...n},ot&&ot.free(),ot=Xr(Mp(so)),Tt==="Shop"&&Qe==="Shots"&&x.state==="hub"?hc(Qt):Wv(),zv.forEach((e,t)=>e.visible=!!xe.stars[ur[t]-1])}function Hv(){nt.material.userData.t.value=ft,so.Balls===5&&nt.material.userData.skin.value===5&&Lt.mesh.material.uniforms.color.value.setHSL(ft*.5%1,1,.6)}function HS(n,e,t,i){let s=window.innerWidth,r=window.innerHeight;n.aspect=s/r,n.fov=2*Math.atan(i/8)*180/Math.PI,n.setViewOffset(s,r,s/2-e,r/2-t,s,r),n.updateProjectionMatrix()}function gp(n){let{x:e,y:t,width:i,height:s}=Sp,r=Tt==="Journey",o=OS,a={Kits:[1.18,1.35],Boots:[.13,.62],Hair:[1.66,.86],Bands:[1.66,.86],Gloves:[1.12,1.25],Balls:[.15,.5],Shots:[.42,1.15],Skills:[.98,2.27],Moves:[1.05,2.75]}[Tt==="Shop"?Qe:""]||[.94,2.27],l=window.innerHeight*a[1]/Math.max(100,s),c=Tt==="Shop"&&(Qe==="Balls"||Qe==="Shots");HS(o,e+i*(r?.765:.5),t+s*.51,l),o.position.set(0,Qe==="Boots"&&Tt==="Shop"?.75:1.16,4),o.lookAt(0,a[0],0),Vh(ot,lp,kS,ft,xe.foot);let h=Tu+(r?-.52:Tt==="Shop"&&Qe==="Boots"?-.95:-.3)+.17*Math.sin(ft*1.3);if(ot.root.rotation.y=h,ss(ot,.55,.05),Yr(ot,n),Tt==="Shop"&&Qe==="Moves"&&Xl(ot,so.Moves||0,ft%2/2,lp.x,lp.z,h),ot.root.visible=!c,zs.visible=Tt==="Shop",Ov.intensity=Tt==="Shop"?2.7:1.7,_p.position.x=Tt==="Shop"?-1.2:2,zs.visible&&(zs.position.y=a[0],zs.scale.setScalar(a[1]*1.75),zs.material.uniforms.t.value=ft,zs.material.uniforms.c.value.set(["#2f6fd6","#1fa57a","#8b46e0","#f0a51c","#12b7d8"][Qe==="Skin"?0:ua(Vt[Qe][Qt][1])])),nt.visible=Tt!=="Shop"||c||Qe==="Skills"||Qe==="Moves",nt.position.set(-.37,.143,.19),nt.scale.setScalar(1.3),nt.rotation.y=ft*.75,Lt.mesh.visible=Tt==="Shop"&&Qe==="Shots",c&&Qe==="Balls"&&(nt.position.set(0,.16,0),nt.rotation.x=.3),c&&Qe==="Shots"){let A=ft%2.1/1.25,u=Math.min(1,A),f=nt.position,p=.42;A<(gp.q||0)&&Lt.clear(),gp.q=A;let g=-p+2*p*u,m=.14;if(f.set(g,m+.5*u,0),Qt===1&&f.set(-p*.6+1*p*u-Math.sin(Math.PI*u)*.34,m+.62*u,0),Qt===2){let d=Math.min(1,A*2.2);f.set(-p+2*p*d,m+.55*d,0)}if(Qt===3&&f.set(g,m+Math.sin(Math.PI*Math.pow(u,.62))*.62,0),Qt===4&&f.set(g+.07*Math.sin(u*22),m+.52*u+.06*Math.cos(u*19),0),Qt>4){let d=Math.min(1,A*1.8);f.set(-p+2*p*d,m+.34*d+.1*Math.sin(d*3),0)}nt.scale.setScalar(1.05),nt.rotation.x=-ft*9;for(let d=0;d<1;d++)Lt.push(f);Lt.fade=1,Lt.update(o)}Hv(),r?(ot.root.position.z=16,nt.position.z+=16,o.position.z+=16,Nt.update(ft,n),Nt.render(Zt,o)):Nt.render(cs,o)}function Cu(n){return new F(-n[0],0,-n[2]).normalize()}function Gv(n){return new F(-n.z,0,n.x)}function Vv(n){x.L=n,Ru.intensity=.5,x.mode!=="cup"&&(pp(0)||n.mate||n.swing||n.ring||n.wind&&n.main==="i")&&(n.guide="full"),Nt.crowd.forEach(o=>{o.visible=!0,o.userData.share([.3,.42,.55,.66,.74,.82,.92,1,1,1][n.r])}),Nn.root.visible=!n.empty,Mr.visible=pp(4)&&x.mode!=="cup"&&!n.sheet&&!n.mate&&!n.swing,Mr.position.set(2.6*n.wallSide,1.61,.1);let e=[10115628,15689780,10479871,16771637,8077296,16734780,9067056,15799431,16757772,15265023][n.boss?n.r:0]&&(n.boss?[10115628,15689780,10479871,16771637,8077296,16734780,9067056,15799431,16757772,15265023][n.r]:2553240);if(Nn.shirt!==e&&(Nn.free(),oc.remove(Nn.root),Nn=Nv(e)),oc.add(Nn.root),Nn.root.visible=!n.empty,Zt.add(ot.root,nt,Lt.mesh),Lt.mesh.visible=nt.visible=ot.root.visible=!0,nt.scale.setScalar(1),Nt.setSky(n.place||"day"),Nt.wind(n.wind?n.wind[0]:0),VS(n),Vs.forEach(o=>o.free()),Vs=[],x.wall=Rh(n),x.clock=0,x.wall.forEach((o,a)=>{let l=[o.x,o.z,Math.atan2(n.ball[0]-o.x,n.ball[2]-o.z)],c;if(o.k){let h=Eg(o.k,a);h.position.set(o.x,0,o.z),h.rotation.y=l[2],c={root:h,thing:1,free(){Wh(h)}}}else c=Xr({...n.kit,trim:16777215,style:["half","hoops","sash","stripes"][n.index%4]},a*3+n.index+7),c.P.detail(!1),Od(c,...l,0,a);c.at=l,Zt.add(c.root),Vs.push(c)}),Ci&&(Wh(Ci),Ci=null),n.ring&&(Ci=Tg(n.ring),Zt.add(Ci)),Pi&&(Wh(Pi),Pi=null),n.sheet&&(Pi=Cg(n.sheet,3.66*2,2.44),Zt.add(Pi)),On&&(On.free(),On=null),n.mate){let o=mr().id,a=GS.filter(l=>l.id!==o)[(n.index+n.kick)%3];On=Xr({...Mp(so),...a.look,hair:a.look.hairColor,cut:a.look.hair,number:[7,9,11][n.kick],name:a.name},3),Zt.add(On.root),Xh(On,Ep(n),0,-9,null,n.ball)}x.K=rc(n);let t=n.giant?1.2:1;oc.scale.setScalar(t),oc.position.set(x.K.x0*(1-t),0,x.K.z*(1-t)),Wr(Nn,x.K,0),x.ball=cr(n.ball),nt.position.set(...n.ball),nt.quaternion.identity();let i=n.mate?new F(n.mate.x-n.ball[0],0,n.mate.z-n.ball[2]).normalize():Cu(n.ball),s=Gv(i),r=new F(...n.ball);x.kickFrom=Ud(n.ball,i,xe.foot),Vh(ot,x.kickFrom,n.ball,0,xe.foot),ot.root.visible=!0,Lt.clear(),Qs.hide(),Nt.aimShadow(new F(n.ball[0]*.5,0,n.ball[2]*.5),Math.max(18,n.ball[2]*.65+6)),Du(!0),x.timeScale=1,x.slow=!1,Nt.cheer.value=0}function VS(n){let e=lt("#wind");if(e.hidden=!n.wind,n.wind){let t=n.wind[0];e.innerHTML='<svg viewBox="0 0 48 24" style="transform:scaleX('+(t>0?1:-1)+')"><path d="M3 8h27a5 5 0 10-5-5M3 14h36m-7-6 7 6-7 6M3 20h16"/></svg><b>'+(Math.abs(t)>3?"Strong wind":"Wind")+"</b>"}}function Du(n){let e=sc(x.L),t=new F(x.L.mate?e.x:0,1.2,x.L.mate?e.z:0),i=p=>new F(t.x-p[0],0,t.z-p[2]).normalize(),s=new F(...x.L.ball),r=i(x.L.ball),o=Gv(r),a=Ct.aspect<1,l=ni>1,c=x.L.swing||x.L.mate,h=(a?6.55:l?7.6:5)+(c?2.2:0),A=(a?2.55:l?2.45:2.1)+(x.L.swing?1.1:x.L.mate?.5:0),u=s.clone().addScaledVector(r,-h);u.y=A,u.x=ti(u.x,-36.4,36.4);let f=s.clone().lerp(t,a?.5:.55);if(f.y=a?.55:.35,l){let p=Math.atan2(A-.11,h)-(c?12.4:9.2)*Math.PI/180;f.copy(u).addScaledVector(r,10),f.y=A-10*Math.tan(p)}n&&(Hs.copy(u),wr.copy(f)),x.aimCam={p:u,look:f}}function Rv(n){return ls.copy(n).project(Ct),{x:(ls.x+1)/2*window.innerWidth,y:(1-ls.y)/2*window.innerHeight}}function QS(n,e){let i=new F(n/window.innerWidth*2-1,-(e/window.innerHeight*2-1),.5).unproject(Ct).sub(Ct.position).normalize(),s=sc(x.L),r=s.to(Ct.position.x,Ct.position.z),o=s.to(s.x+i.x,s.z+i.z),a=-r[1]/o[1];return r[0]+o[0]*a}function Tp(n,e){if(n.length<2)return null;let t=0;for(;t<n.length-1&&Math.hypot(n[t].x-n[0].x,n[t].y-n[0].y)<6;)t++;t=Math.max(0,t-1);let i=n[t],s=n[n.length-1],r=window.innerHeight*(ni>1?2.05:1),o=s.x-i.x,a=s.y-i.y,l=Math.hypot(o,a);if(l<r*.06)return e?{error:"Swipe further, from the ball towards the goal"}:null;if(a>-l*.3)return{error:"Swipe up towards the goal"};let c=Math.max(.06,(s.t-i.t)/1e3),h=l/r/c,A=16+15.5*Math.pow(ti((h-.5)/2.3,0,1),.85),u=Rv(new F(...x.L.ball)),f=sc(x.L),p=Rv(new F(f.x,1.2,f.z)),g=o/l,m=Math.min(a/l,-.3),d=u.x+g*(p.y-u.y)/m,w=ti(QS(d,p.y),-9,9),E=ti(.12+(l/r-.09)/.27*2.35,.12,4.4),b=0;for(let y=t;y<n.length;y++){let P=n[y].x-i.x,R=n[y].y-i.y,U=(o*R-a*P)/l;Math.abs(U)>Math.abs(b)&&(b=U)}let B=b/l,T=Math.sign(B)*Math.pow(ti((Math.abs(B)-.02)/.24,0,1),.85)*62,v=0;if(n.length-t>5&&l>r*.14){let y=0,P=null;for(let R=t+1;R<n.length;R++)y+=Math.hypot(n[R].x-n[R-1].x,n[R].y-n[R-1].y),y>=l*.65&&P===null&&(P=n[R].t);if(P!==null&&s.t>P){let R=.65/Math.max(.02,(P-i.t)/1e3),I=.35/Math.max(.01,(s.t-P)/1e3)/R;I>1.8&&(v=ti((I-1.8)/1.5,.35,1))}}if(x.mode!=="cup"){let y=Math.max(0,Qd().shot);if(up=Sv(xe.kit),T=ti(T*(1+.25*y)*up.curve,-yu,yu),A=Math.min(rp,A+1.6*y+up.speed),x.L.mate)w*=.7,E=ti(E+(1.9-E)*(x.L.aid?.65:.4),.6,3);else if(x.L.swing){let P=-Math.sign(x.L.ball[0]);T*P>-12&&(T=P*Math.max(58,Math.abs(T)));let R=ti(w*P*.6,-2.2,2.4);w=P*R,E=ti(E,.7,2)}else x.L.empty&&!x.L.sheet&&!x.L.ring||x.L.aid>=2?(w=ti(w,-3.21,3.21),E=ti(E,.22,2.09)):x.L.aid&&(x.L.n<16||x.miss>0)&&(E=ti(E,.17,2.23),w=ti(w,-3.48,3.48))}x.L.long&&(A=Math.max(A,27.5)),x.L.swing&&(A=Math.max(27,A)),x.L.mate&&(A=Math.max(23.5,A));let _=Math.round(((x.clock||0)+Un)*1e3)/1e3,L=x.wall.some(y=>y.mv);return wu(x.L,[w,E,A,T,v,x.power&&x.mode!=="cup"?x.power:0,L?_:0])}function io(n=1){let e=wa.width/window.innerWidth;if(ks.clearRect(0,0,wa.width,wa.height),!it||it.pts.length<2)return;let t=it.pts;ks.lineCap="round",ks.lineJoin="round";for(let i=1;i<t.length;i++){let s=i/t.length;ks.strokeStyle=`rgba(255,255,255,${(.25+.65*s)*n})`,ks.lineWidth=(4+10*s)*e,ks.beginPath(),ks.moveTo(t[i-1].x*e,t[i-1].y*e),ks.lineTo(t[i].x*e,t[i].y*e),ks.stroke()}}function WS(n){if(!it||n.pointerId!==it.id)return;it.pts.push({x:n.clientX,y:n.clientY,t:n.timeStamp||performance.now()});let e=Tp(it.pts,!0);if(it.fade=1,it.done=!0,Qs.hide(),!e||e.error){Kv(),e&&e.error&&Bi(e.error,"tip");return}Qv(e)}function XS(){if(!it||!it.dirty||it.done)return;if(x.power){if(performance.now()-(it.at||0)<130)return;it.at=performance.now()}it.dirty=!1;let n=Tp(it.pts,!1);if(!n||n.error){Qs.hide();return}let e=vd(x.L.ball,n.v,n.w,op(x.L,n.at),x.L.long||x.L.grav?3.4:2.4,1/60,n),t=x.L.guide==="full"||n.s?1:x.L.guide==="short"?.45:.22;Qs.show(e.pts,t,x.L.guide==="full"&&!!e.hit)}function Qv(n){if(x.shot=n,x.state="runup",x.kickT=0,x.rec=[],x.plan=Nd(ot,Gh(x.L.ball,n,xe.foot,x.kickFrom),x.L.ball,n),n.s?(x.left--,x.power=0,Bi(Vt.Shots[n.s][0]+"!","super")):Bi($S[x.plan.type],"tag"),Cp(),x.S=fa(x.L,n),x.ball=x.S.b,x.K=x.S.world.keeper||x.K,x.meet=x.headAt=null,x.L.mate){let e=fa(x.L,n);for(let t=0;t<900&&!e.result&&!e.flags.head;t++)Ls(e,1/240);e.flags.head&&(x.meet=e.time,x.headAt=[...e.b.p])}Dt.tension(),kn.hint.hidden=!0}function YS(){let n=x.ball;n.v=[...x.shot.v],n.w=[...x.shot.w],n.knuckle=x.shot.knuckle,n.blast=x.shot.blast,n.t=0,hc(x.shot.s),Dt.kick(x.shot.speed/28),x.state="flight",x.flightT=0,x.timeScale=vp,Lt.clear()}function JS(n){for(Su+=n;Su>=_u;){Su-=_u,Ls(x.S,_u),KS(_u);for(let e of x.S.ev.splice(0))jS(e)}}function KS(n){let e=x.ball;ls.set(e.w[0],e.w[1],e.w[2]),e.p[1]<=.11+.005&&ls.add(new F(e.v[2],0,-e.v[0]).multiplyScalar(1/.11));let t=ls.length();t>.01&&(Bv.setFromAxisAngle(ls.multiplyScalar(1/t),t*n),nt.quaternion.premultiply(Bv))}function hc(n){let e=n?Vt.Shots[n][2]:null;nt.scale.setScalar(n?1.12:1),e?(Lt.mesh.material.uniforms.color.value.set(e).multiplyScalar(1.7),nt.material.userData.skin.value=0,nt.material.color.set(e).lerp(new ce(16777215),.35)):Wv()}function Wv(){let n=so.Balls||0;nt.material.userData.skin.value=n,nt.material.color.setHex(16777215),Lt.mesh.material.uniforms.color.value.set(Vt.Balls[n][2])}function Xv(n,e){let t=Vs[n];if(t&&!t.down){let i=Math.hypot(e[0],e[2]);t.down={t:0,x:e[0]/i,z:e[2]/i,s:(n%2?1:-1)*(.5+n*.2)}}}function Iv(n,e){let t=n.down;t.t+=e;let i=Math.min(1,t.t/.75),s=1-(1-i)*(1-i),r=n.root;r.rotation.order="YXZ",r.position.x+=t.x*2.6*s-t.z*t.s*s,r.position.z+=t.z*2.6*s+t.x*t.s*s,r.position.y+=Math.sin(Math.PI*i)*.85+.12*i,r.rotation.x=-1.52*Math.min(1,i*1.25),r.rotation.y+=t.s*s*.9}function Cp(){let n=lt("#power"),e=Vt.Shots.map((t,i)=>i).filter(t=>t&&(cp()||yr(xe,"Shots",t)));if(n.hidden=x.state!=="aim"||x.mode==="cup"||!!x.L.mate||!!x.L.swing||!!x.L.sheet||!!x.L.ring,!n.hidden){if(!e.length){n.innerHTML=x.wall.length>1?Ye("shots",'<i class="orb" style="--c:#ffe23d">\u2726</i><span>Get super shots</span>',"get"):"";return}n.innerHTML="<small>"+(cp()?"TRY ANY":x.left>0?"SUPER SHOT \xB7 "+x.left+" LEFT":"USED THIS ROUND")+"</small><div>"+e.map(t=>Ye("super"+t,'<i class="orb" style="--c:'+Vt.Shots[t][2]+'">'+ZS[t]+"</i><span>"+Vt.Shots[t][0]+"</span>",x.power===t?"on":"",(!cp()&&x.left<=0?"disabled ":"")+'aria-pressed="'+(x.power===t)+'"')).join("")+"</div>"}}function jS(n){switch(n.type){case"bounce":Dt.bounce(Math.min(1,n.speed/6));break;case"wall":Dt.thud(Math.min(1,n.speed/20)),Dt.ooh();break;case"blast":x.wall.forEach((e,t)=>{Math.hypot(e.x-n.who.x,e.z-n.who.z)<.62&&Xv(t,x.shot.v)}),Dt.thud(1),Gs||ac.fire(new F(n.p[0],.6,n.p[2]),70,.3),Gs=.5;break;case"post":case"bar":Dt.post(),Gs=.35;break;case"save":Dt.glove(),Dt.ooh(),Gs=.15;break;case"catch":Dt.glove(),Dt.ooh();break;case"net":Dt.net(),Nt.netHit(n.p,n.v);break;case"goal":Dt.goal(),Nt.cheer.value=1,ac.fire(new F(0,2.5,-1),220);break;case"board":Dt.board();break;case"ring":Dt.star(1),ac.fire(new F(...n.p),60,.3),Ci&&(Ci.userData.hit=1),Bi("Through the hoop!","super");break;case"sheet":Dt.board(),Pi&&(Pi.userData.amp=.55,Pi.userData.p=[n.p[0],n.p[1]],Pi.userData.t=0);break;case"head":Dt.kick(.7),Lt.clear(),Bi(n.q>.6?"What a header!":"Header!","super");break}}function tE(){x.state="aim",x.power=x.L.mate||x.L.swing||x.L.sheet||x.L.ring?0:x.want||0,x.want=0,hc(0),it=null,ot.mood=null,io(),x.ball=cr(x.L.ball),x.S=null,x.K=rc(x.L),nt.position.set(...x.L.ball),nt.quaternion.identity(),ot.root.position.copy(x.kickFrom),ot.root.visible=!0,Lt.clear(),Qs.hide(),Nt.cheer.value=0,Du(!1),jv(),Cp(),document.body.dataset.state="play",Kv(),x.kick&&x.L.how&&x.L.kind!==x.told&&(x.told=x.L.kind,Ea(x.L.how[1])),x.kick||(Dt.whistle(),Dt.intro(x.L.r%6))}function Pp(n){requestAnimationFrame(Pp);let e=Math.min(.05,(n-xp)/1e3);if(xp=n,x.paused)return;if(Hv(),ft+=e,x.state==="hub"){document.hidden||(mp.busy()&&mp.step(),gp(e));return}if(x.state==="over")return;if(x.state==="dance"){uE(e);return}x.state==="aim"&&Mr.visible&&(Mr.rotation.z=ft),x.state==="aim"&&(Du(!0),x.paused||(x.clock=(x.clock+e)%(x.wall[0]&&x.wall[0].mv?x.wall[0].mv[2]*8:20))),nE(e);let t=!1;if(x.state==="runup"?(x.kickT=Math.min(Un,x.kickT+e*(x.kickT>Un-qS?vp:1)),Wl(ot,x.plan,x.kickT,ft),x.kickT>=Un&&(t=!0,Su=0,YS())):x.state==="aim"||x.state==="idle"?x.L&&Vh(ot,x.kickFrom,x.L.ball,ft,xe.foot):x.plan&&x.state!=="replay"&&(x.kickT+=e*(x.state==="flight"||x.state==="result"?x.timeScale:1),Wl(ot,x.plan,x.kickT,ft)),x.state==="flight"||x.state==="result"){let o=x.ball,a=o.p[2]<4.5&&o.p[2]>-1.2&&o.v[2]<0&&Math.abs(o.p[0])<3.66+1.5&&o.p[1]<2.44+1&&!x.S.flags.wall,l=pp(3)&&x.mode!=="cup"&&!x.S.result?.31:x.flightT<.16&&!x.S.result?vp:a&&!x.S.result?.28:x.S.result&&x.S.result.kind==="goal"&&x.resultT<.6?.45:1;x.timeScale+=(l-x.timeScale)*Math.min(1,e*10);let c=t?0:e*x.timeScale;JS(c),x.flightT+=c;let h=nt.position.clone();nt.position.set(...o.p),Lt.push(nt.position),Wr(Nn,x.K,ft,x.flightT,o,x.S.result&&x.S.result.kind==="goal"),x.K.caught&&nt.position.copy(h).lerp(Nn.ballAt,1-Math.exp(-e*x.timeScale*18)),x.state==="flight"&&x.S.result&&AE(x.S.result),x.state==="result"&&(x.resultT+=e,Lt.fade=Math.max(0,1-x.resultT/2),x.resultT>(x.S.result.kind==="goal"?1.45:1.35)&&(Ip(),hE()))}else x.state==="replay"?fE(e):Wr(Nn,x.K||{bx:0,by:0,th:0,z:.45,mode:"ready",crouch:0},ft,x.state==="runup"?x.kickT-Un:-9,x.ball||x.L&&{p:x.L.ball});let i=x.state==="runup"?Math.min(1,Math.max(0,(x.kickT-Un+.16)/.16)):x.state==="flight"?Math.max(0,1-x.flightT/.9):0,s=x.state==="flight"||x.state==="result"?x.S.time:-1,r=x.state==="aim"||!x.shot?x.clock||0:x.shot.at?x.shot.at+(x.state==="runup"?x.kickT-Un:x.S.time):0;if(Ci){let o=Ci.userData;Ci.visible=x.state==="aim"||x.state==="runup"||Ct.position.distanceTo(Ci.position)>7,o.hit=Math.max(0,o.hit-e*1.2),o.ring.material.color.setHex(o.hit||x.S&&x.S.flags.ring?8257354:16756767),o.ring.scale.setScalar(1+.12*Math.sin(o.hit*18)*o.hit+(x.state==="aim"?.025*Math.sin(ft*4):0))}as.visible=!!(x.L&&x.L.mate&&(x.state==="aim"||x.state==="runup")),as.visible&&(as.position.set(On.root.position.x,2.75+.12*Math.sin(ft*5),On.root.position.z),as.rotation.y=ft*2,as.children[1].position.y=.03-as.position.y),Pi&&Pg(Pi,e*(x.timeScale||1)),On&&x.state!=="replay"&&(Xh(On,Ep(x.L,x.headAt),ft,x.state==="runup"?x.kickT-Un:s<0?-9:s,x.meet??null,x.state==="flight"&&!x.S.flags.head?x.ball.p:x.S&&x.S.flags.head?[0,0,0]:x.L.ball),Yr(On,e),ss(On,x.S&&x.S.result&&x.S.result.kind==="goal"?1:.3,.05)),Vs.forEach((o,a)=>{if(x.state!=="replay"){let l=x.wall[a];if(l&&(l.mv||l.jump)&&!o.down){let c=zr(l,r,s);o.at[0]=c[0],o.at[1]=c[1],o.up=c[2]}}if(o.thing){o.down&&Iv(o,e*(x.timeScale||1));return}Yr(o,e),Od(o,...o.at,ft,a,o.down?1:i),o.up&&(o.root.position.y=o.up),o.down&&Iv(o,e*(x.timeScale||1))}),Yr(ot,e),Yr(Nn,e),Yv(e),XS(),it&&(it.done?(it.fade-=e*3,io(Math.max(0,it.fade)),it.fade<=0&&(it=null,io())):io()),Nt.cheer.value=Math.max(0,Nt.cheer.value-e*.22),Nt.update(ft,e),ac.update(e*(x.timeScale||1),ft),Lt.update(Ct),Nt.render(Zt,Ct)}function Yv(n){let e=1-Math.exp(-n*3);if(x.state==="aim")Hs.lerp(x.aimCam.p,e),wr.lerp(x.aimCam.look,e);else if(x.state==="runup"){let t=Cu(x.L.ball),i=new F(-t.z,0,t.x),s=new F(x.L.ball[0],0,x.L.ball[2]),r=s.clone().addScaledVector(t,-3.75*ni).addScaledVector(i,xe.foot*1.72*ni);r.y=ni>1?1.5:1.28;let o=s.clone().addScaledVector(t,.32).addScaledVector(i,-xe.foot*.2);o.y=.75;let a=1-Math.exp(-n*2.2);Hs.lerp(r,a),wr.lerp(o,a)}else if(x.state==="flight"||x.state==="result"){let t=nt.position,i=x.L.mate&&!x.S.flags.head?new F(x.L.mate.x-x.L.ball[0],0,x.L.mate.z-x.L.ball[2]).normalize():Cu(x.L.ball),s=new F(t.x,0,t.z).addScaledVector(i,-6.5*ni),r=Math.min(1,Math.hypot(t.x-x.L.ball[0],t.z-x.L.ball[2])/12);s.addScaledVector(new F(-i.z,0,i.x),xe.foot*.9*(1-r)),s.y=2.4+t.y*.35,s.z<9*ni&&(s.z=9*ni);let o=x.S.result&&x.S.result.kind==="goal";o&&s.set(t.x*.4+(t.x>0?-2:2),1.9,7.5*ni),Hs.lerp(s,1-Math.exp(-n*(o?1.2:2.2)));let a=t.clone();a.y=Math.max(.8,t.y*.8+.3),o&&a.set(t.x*.6,1.2,-1),wr.lerp(a,1-Math.exp(-n*5))}else if(x.state==="idle"){let t=ft*.08;Hs.set(Math.sin(t)*22,7+Math.sin(ft*.13)*1.5,14+Math.cos(t)*12),wr.set(0,1.5,3)}Ct.position.copy(Hs),Gs>0&&(Ct.position.x+=(Math.random()-.5)*Gs*.3,Ct.position.y+=(Math.random()-.5)*Gs*.3,Gs=Math.max(0,Gs-n*1.5)),Ct.lookAt(wr),x.state==="flight"||x.state==="result"?(ls.copy(ot.root.position),ls.y+=1.1,ot.root.visible=Ct.position.distanceTo(ls)>2.6):x.state!=="idle"&&(ot.root.visible=!0)}function nE(n){Mu||x.state==="idle"||(Ap++,n>1/40&&hp++,Ap>=120&&(hp>50?os.glow?os.glow=!1:os.ratio>1.05?(os.ratio=Math.max(1,os.ratio-.35),Ri.setPixelRatio(os.ratio),Iu()):(Ri.shadowMap.enabled&&(Ri.shadowMap.enabled=!1,Zt.traverse(e=>{e.material&&(e.material.needsUpdate=!0)})),Mu=!0):Mu=!0,Ap=0,hp=0))}function Bi(n,e){kn.toast.textContent=n,kn.toast.className="show "+(e||""),clearTimeout(Dv),Dv=setTimeout(()=>{kn.toast.className=""},1800)}function As(n){return`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${sE[n]}"/></svg>`}function _r(n="Journey",e=!0){ic(.45),x.mode="menu",x.state="hub",x.paused=!1,x.plan=null,it=null,io(),Qs.hide(),Lt.clear(),Mr.visible=!1,Ip(),Zv(),Sa.hidden=Lu.hidden=!0,to.hidden=!1,Tt=n,Tu=0,Bp=!1,e&&(rn=xe.unlocked-1,ii=Vi(rn).r),cc()}function cc(){let n=lt("#body")?.scrollTop||0,e=lt("#cats")?.scrollLeft||0,t=lt(".cards"),i=t&&t.dataset.c===Qe?t.scrollLeft:0,s=Hr(xe,rn),r=Vi(rn,xe.age,!1,0,0,s),o=xe.xp,a=1+Math.floor(o/250),l=xe.stars.reduce((u,f)=>u+(f||0),0),c=Tt==="Journey",h=c?'<div class="brand"><small>\u2605 &nbsp; FREE KICK &nbsp; \u2605</small><h1>ROAD TO<br><em>GLORY</em></h1><div class="subtitle">From rookie to football legend</div></div>':`<div class="side"><small>${Tt==="Shop"?"TRY ON":Tt==="Locker"?"MY PLAYER":"WEEKLY"}</small><h2>${Tt}</h2><b>${Tt==="Shop"?Qe:xe.tag+" #"+xe.number}</b></div>${fp("flip","flip")}`;to.dataset.page=Tt,to.innerHTML=`<div id="head"><div class="top"><b class="badge">${a}</b><div class="xp"><strong>${xe.tag}</strong> <small>${o%250} / 250 XP</small><div><i style="width:${o%250/2.5}%"></i></div></div>${Ye("Shop",lc(xe.coins),"wallet")}${fp("settings","settings")}${si?fp("exit","exit"):""}</div>
 <div id="hero">${h}</div></div>
 <div id="body"><div class="inner">${va?'<div class="notice">'+va+"</div>":""}
 ${Ma?c?rE(r,l):Tt==="Shop"?oE():Tt==="Locker"?aE(l):lE():"<h2>Academy sync</h2><p>Waiting for your player profile.</p>"+Ye("sync","Try again","primary")}</div></div>
 <nav>${qv.map(u=>Ye(u,As(u)+u,u===Tt?"active":"")).join("")}</nav>`,Sp=lt("#hero").getBoundingClientRect(),bp(Tt==="Shop"&&Qe!=="Skills"?{[Qe]:Qt}:null),(c?Zt:cs).add(ot.root,nt),(c?Zt:cs).add(Lt.mesh),Lt.clear(),Nn.root.visible=!1,Vs.forEach(u=>u.root.visible=!1);for(let u of[Ci,Pi,On&&On.root,as])u&&(u.visible=!1);if(c&&(Ru.intensity=.9,Nt.setSky(r.place),Nt.wind(0),lt("#wind").hidden=!0,Nt.crowd.forEach(u=>{u.visible=!0,u.userData.share(1)}),Nt.aimShadow(new F(0,0,16),10)),lt("#cats")){let u=lt("#cats"),f=u.querySelector(".active");u.scrollLeft=e,f&&(f.offsetLeft<u.scrollLeft||f.offsetLeft+f.offsetWidth>u.scrollLeft+u.clientWidth)&&(u.scrollLeft=f.offsetLeft-40)}if(lt(".cards")){let u=lt(".cards"),f=u.querySelector(".on");u.dataset.c=Qe,u.scrollLeft=i,f&&(f.offsetLeft<i||f.offsetLeft+f.offsetWidth>i+u.clientWidth)&&(u.scrollLeft=f.offsetLeft-60)}if(!c&&to.dataset.last===Tt&&(lt("#body").scrollTop=n),to.dataset.last=Tt,lt("#road .selected")){let u=lt("#road .selected");lt("#road").scrollLeft=u.offsetLeft-lt("#road").clientWidth*.5+u.offsetWidth*.5}if(bu.length){let u="Coach reward \u2022 "+bu.join(" + ");bu=[],Bi(u),Ea(u)}}function rE(n,e){let t=ii?ur[ii-1]:0,i=ur[ii],s=n.n>xe.unlocked;return`<div class="between"><small>YOUR JOURNEY</small><b class="sub"><span class="lit">\u2605</span> ${e} / ${Fs*3}</b></div>
 <div class="between regions">${Ye("prev","\u2039","arrow",ii?"":"disabled")}<h2>${Ul[ii]}</h2>${Ye("next","\u203A","arrow",ii<Ul.length-1?"":"disabled")}</div>
 <div id="road">${Array.from({length:i-t},(r,o)=>{let a=o+t+1;return Ye("level"+(a-1),`<b>${a>xe.unlocked?As("lock"):a}</b><div>${Fu(xe.stars[a-1]||0)}</div>`,(a===n.n?"selected ":"")+(a===i?"final":""),'aria-label="Level '+a+'"')}).join("")}</div>
 <div class="mission"><div class="between"><small>LEVEL ${n.n} &nbsp; / &nbsp; ${Fs}</small><b class="sub">${n.ease?"EASIER NOW":n.boss?"BOSS":"3 kicks, 3 spots"}</b></div><h3>${n.title}</h3><p>${n.tip}</p></div>
 ${s?Ye("current","Back to level "+xe.unlocked,"primary"):Ye("play",As("play")+(yp("career",rn)?" Continue: kick "+(yp("career",rn).length+1)+" of 3":" Play level "+n.n),"primary")}
 
 <div class="between foot">${Ye("practice","Practice","text")}<span>3 kicks \xB7 2 goals to pass</span>${Ye("help","How to play","text")}</div>
 ${Ye("rush","<b>\u26A1 Wall Rush</b><span>0 \u2192 4 defenders &nbsp; \u203A</span>","rush")}`}function oE(){if(Qe==="Skin")return`<div id="cats">${["Skin",...Object.keys(Vt).filter(r=>r!=="Skin")].map(r=>Ye("cat"+r,r==="Skin"?"Player":r,r===Qe?"active":"")).join("")}</div><div class="between product"><h3>${mr().name}</h3><small>LEVEL ${Qd().level}</small></div><p>Your player in every Kickademy 3D game.</p>${tv()}`;let n=Vt[Qe][Qt],e=yr(xe,Qe,Qt),t=r=>Qe==="Skills"?!!xe.kit["skill"+r]:(xe.kit[Qe]||0)===r,i=!e&&(n[1]<0||n[1]>xe.coins),s=e&&Qe==="Shots"?"Yours! Pick it before a kick":e?Qe==="Skills"?t(Qt)?"Turn off":"Activate":t(Qt)?"Equipped":"Equip":n[1]<0?"Coach reward":i?"Earn "+(n[1]-xe.coins)+" more coins":(Qe==="Shots"||Qe==="Skills"?"Buy ":"Buy & equip ")+lc(n[1]);return`<div id="cats">${["Skin",...Object.keys(Vt).filter(r=>r!=="Skin")].map(r=>Ye("cat"+r,r==="Skin"?"Player":r,r===Qe?"active":"")).join("")}</div>
 <div class="between product"><h3>${n[0]}</h3><small class="t${ua(n[1])}">${e?"Yours":wv[ua(n[1])]}</small></div>
 <p>${n[3]||(Qe==="Moves"?"Your celebration after a goal.":Qe==="Boots"&&Qt===1?"Also unlock with Shooting 4/5.":"Try it on before you buy.")}</p>
 ${Ye("buy",s,"primary",i||s==="Equipped"||e&&Qe==="Shots"?"disabled":"")}${Qe==="Shots"&&Qt?Ye("try",As("play")+" Try it free","trybtn"):""}
 <div class="cards">${Vt[Qe].map(([r,o],a)=>Ye("pick"+a,`${zS(Qe,a)}<b>${r}</b><span>${t(a)?"\u2713 On":yr(xe,Qe,a)?"Owned":o<0?"From coach":lc(o)}</span>${yr(xe,Qe,a)?"":o>xe.coins?"<u>"+As("lock")+"</u>":""}`,"t"+ua(o)+(a===Qt?" on":""),'aria-pressed="'+(a===Qt)+'"')).join("")}</div>
 <p>Coins come from play. Super shots, boots and skills are off in the Weekly Cup.</p>`}function aE(n){return`<div class="between"><h2>Locker room</h2>${Ye("settings","Edit player","text")}</div>
 <div class="stats"><b>${xe.goals}<small>GOALS</small></b><b>${n}<small>STARS</small></b><b>${xe.owned.length}<small>UNLOCKS</small></b></div>
 <h3>Best goals</h3>${xa.length?xa.map((e,t)=>Ye("replay"+t,As("play")+" Level "+(e.L.index+1)+" \xB7 "+e.label+" \xB7 "+e.points,"row")).join(""):"<p>Score a goal to save your first replay on this device.</p>"}
 <h3>Trophy shelf</h3>${ur.map((e,t)=>`<div class="row ${xe.stars[e-1]?"gold":""}">${As("Cup")} ${Ul[t]} <span>${xe.stars[e-1]?"Won":"Level "+e}</span></div>`).join("")}
 <p>Perfect rounds \xB7 ${xe.stars.filter(e=>e===3).length} gold medals</p>
 <h3>Coach rewards</h3><p>${si?"Academy grades refresh in the lobby.":Bu?"For players in a Kickademy academy: the coach\u2019s grades unlock these.":"Available through a linked academy profile."}</p>
 ${[["Boots1","Shooting 4 \xB7 Fire Boots"],["Balls6","Control 5 \xB7 Coach Star"],["Kits4","Passing 4 \xB7 Academy kit"],["Skills3","Focus 5 \xB7 Focus mode"],["growth","Improve 3 skills \xB7 300 coins"],["academy","Course complete \xB7 Trophy"]].map(([e,t])=>'<div class="row">'+(xe.bonus.includes(e)?"\u2713 ":"\u25CB ")+t+"</div>").join("")}`}function lE(){let n=xe.cup.week===Vr()?xe.cup:{best:0,age:xe.age};return`<small>${n.age} &nbsp; \u2022 &nbsp; NEW ON MONDAYS</small><h2>Weekly Cup</h2><p>Three different kicks. Same conditions for everyone. Your best score counts. No boosts or coins.</p>
 <div class="stats"><b>${n.best}<small>BEST SCORE</small></b>${[0,1,2].map(e=>"<b>"+Gr(Nl(Vr(),e)).wallCount+"<small>WALL "+(e+1)+"</small></b>").join("")}</div>
 ${Ye("cup",As("play")+" Play cup","primary")}
 <h3>${si?"Academy standings":"Personal challenge"}</h3>
 ${Uv.map((e,t)=>'<div class="row">'+(t+1)+" \xB7 "+e.alias+(e.me?" (you)":"")+"<span>"+e.score+"</span></div>").join("")||"<p>"+(si?"No entries in your division yet.":Bu?"Beat your own best score every week.":"Link through the academy to compete using a generated player alias.")+"</p>"}`}function _a(n){Sa.hidden=!1,Sa.innerHTML="<article>"+n+"</article>"}function cE(){_a(`<h2>My player</h2><p>Use a nickname. Keep your real name private.</p>
 <label>Shirt name <input id="tag" maxlength="8" value="${xe.tag}"></label>
 <label>Number <input id="num" type="number" min="1" max="99" value="${xe.number}"></label>
 <label>Age group <select id="age">${Jo.map(n=>"<option "+(xe.age===n?"selected":"")+">"+n+"</option>").join("")}</select></label>
 <label>Kicking foot <select id="foot"><option value="1">Right</option><option value="-1" ${xe.foot===-1?"selected":""}>Left</option></select></label>
 <p>Younger groups get extra aiming help. Your first Cup round sets this week's division.</p>
 ${Ye("sound","Sound \xB7 "+($r?"On":"Off"),"row",'id="sound"')}${Ye("vox","Voices \xB7 "+(du()?"On":"Off"),"row")}${Ye("save","Save player","primary")}${Ye("close","Cancel","text")}`)}function yp(n,e){let t=Ac(".round");return t&&t.v===2&&n!=="practice"&&t.mode===n&&t.week===Vr()&&(n==="cup"||t.i===e)&&t.age===xe.age&&Array.isArray(t.shots)&&t.shots.length>0&&t.shots.length<3?t.shots:null}function ga(n){if(ic(.15),ya||!Ma)return;Bp=!0,x.mode=n,x.levelIndex=rn,x.kick=x.goals=x.score=x.miss=0,x.shots=[],x.week=Vr(),x.left=sp(xe);let e=yp(n,rn);if(e)for(let t of e){let i=da(Jv(n,x.week,rn,x.kick,x.miss),t);x.shots.push(t),x.kick++,t[5]&&x.left--,i.goal?(x.goals++,x.score+=i.points,x.miss=0):x.miss++}x.paused=!1,x.plan=null,to.hidden=Sa.hidden=!0,Lu.hidden=!1,bp(),Rp(),x.kick&&Bi("Kick "+(x.kick+1)+" of 3. Your round was kept!"),Ea(n==="cup"?"Weekly cup. Three kicks.":x.L.tip),x.told=x.L.kind}function Rp(){Ip(),x.shot=null,x.S=null,Vv(Jv(x.mode,x.week,x.levelIndex,x.kick,x.miss)),tE(),Yv(0),Ct.updateMatrixWorld()}function Kv(){kn.hint.hidden=!1,kn.hint.innerHTML="<b>"+(x.L.boss&&!x.kick?x.L.tip:x.L.how?x.L.how[1]:x.kick?x.miss?"Try a different angle":"Keep it going!":x.L.tip)+"</b><div>Swipe up to shoot \xB7 Curve to bend</div>"}function Zv(){kn.hint.hidden=!0}function jv(){kn.level.textContent=x.mode==="rush"?"Rush "+(xr.indexOf(x.levelIndex)+1)+"/5":x.mode==="cup"?"Weekly Cup":x.mode==="practice"?"Practice":x.L.boss?"VS "+x.L.boss:"Level "+x.L.n,kn.balls.innerHTML=Fu(x.goals)+" <small>"+x.kick+" / 3</small>",kn.score.innerHTML=["career","rush"].includes(x.mode)?lc(x.score):x.score+" pts"}function Ip(){kn.big.hidden=!0}function AE(n){x.state="result",x.resultT=0;let e=da(x.L,x.shot.a),t=e.goal;x.shots.push(x.shot.a),x.kick++,x.mode!=="practice"&&eo(".round",x.kick<3?{v:2,mode:x.mode,i:x.levelIndex,week:x.week,age:xe.age,shots:x.shots}:null),x.didScore=t,ot.mood=t?"jump":"sad",ss(Nn,t?0:.9,t?-.25:.1),t?(x.goals++,x.score+=e.points,x.miss=0,xa=[{L:x.L,a:x.shot.a,foot:xe.foot,label:e.label,points:e.points},...xa].sort((r,o)=>o.points-r.points).slice(0,5),eo(".clips",xa)):x.miss++;let i=t?e.label+" +"+e.points:eE[n.kind]||"Try again";kn.big.hidden=!1,kn.big.innerHTML="<h2>"+(t?"GOAL!":i)+"</h2>"+(t?i:"Next kick, new chance"),t?uu(!0,e.label==="Goal"?mr().name:"","",[x.goals,0]):Ea(i),jv()}function hE(){x.didScore?(x.state="dance",x.dt=0,Mr.visible=!1,ot.root.visible=!0,Lt.clear()):$v()}function uE(n){x.dt+=n;let e=Math.min(1,x.dt/1.45),t=new F(...x.L.ball);t.y=0,Yr(ot,n),Xl(ot,so.Moves||0,e,t.x,t.z,0),Ct.position.set(t.x+Math.sin(e*2)*.76,1.14,t.z+Math.max(2.8*ni,2.15/Ct.aspect)),Ct.lookAt(t.x,1.04,t.z),Nt.update(ft,n),Nt.render(Zt,Ct),e>=1&&$v()}async function $v(){if(x.kick<3){Rp();return}x.state="over",Lu.hidden=!0,Bp=!1;let n={type:"round",i:x.mode==="cup"?0:x.levelIndex,mode:x.mode,shots:x.shots,week:x.week},e=0,t="";if(x.mode!=="practice"){let c=JSON.parse(JSON.stringify(xe));try{e=ap(c,n).score}catch(u){console.error(u),_r(),Bi("That round could not be counted. Please play it again.");return}["career","rush"].includes(x.mode)&&(x.goals===3&&(t+="Hat trick +75 \xB7 "),e-x.score>=500&&(t+=(x.L.boss?"Boss +200 \xB7 ":"")+"Trophy +500")),_a("<h2>Saving round\u2026</h2>");let h=(xe.stars[x.levelIndex]||0)>=Gi||xe.unlocked>x.levelIndex+1,A=Hr(xe,x.levelIndex);if(x.easeWas=A,!await Eu(n)){_r();return}Bu&&x.mode==="career"&&!h&&xe.stars[x.levelIndex]>=Gi&&window.parent.postMessage({type:"glory-clear",n:x.levelIndex+1},location.origin)}(x.mode==="career"?x.goals>=Gi:x.goals)&&Dt.fanfare();let i=x.mode==="career"&&x.goals>=Gi,s=x.mode==="career"&&!i,r=xe.unlocked>x.levelIndex+1&&!i&&x.mode==="career",o=3-((xe.tries||{})[x.levelIndex]||0),a=s&&(xe.stars[x.levelIndex]||0)<Gi?Hr(xe,x.levelIndex)>(x.easeWas||0)?"We made this level a little easier. You can do it!":(x.goals?"So close! One more goal opens the next level.":"Two goals open the next level.")+(o>0?"":" Keep going!"):"";a&&Ea(a);let l=x.mode==="rush"?x.goals?x.levelIndex===35?"Wall champion!":"Wall cleared!":"Try again":x.mode==="cup"?"Cup complete":x.mode==="practice"?"Practice complete":i?x.L.n===Fs?"Football legend!":x.L.boss?"Boss beaten!":"Level clear!":x.goals?"So close!":"Try again";_a(`<small>${x.L.title}</small><h2>${l}</h2><div class="won">${Fu(x.goals)}</div>
 <p>${t}</p>${a?'<p class="note"><b>'+a+"</b></p>":""}<h3>${["career","rush"].includes(x.mode)?lc(e)+" earned \xB7 "+(x.goals*30+10)+" XP":x.score+" points"}</h3>
 ${x.mode==="rush"&&x.goals&&x.levelIndex!==35?Ye("moreRush","Next wall","primary"):""}
 ${(s||!x.goals)&&x.wall.length>1&&!Vt.Shots.some((c,h)=>h&&yr(xe,"Shots",h))?Ye("shots","Get a super shot to beat the wall","row"):""}${(i||r)&&x.L.n<Fs?Ye("continue","Next level",i?"primary":"row"):""}${Ye("again","Play again",i&&x.L.n<Fs||x.mode==="rush"&&x.goals?"row":"primary")}
 ${Ye("return","Back to "+(x.mode==="cup"?"Cup":"journey"),"text")} ${Ye("Shop","Shop","text")} ${Ye("Locker","Locker","text")}`)}function Lv(n,e=0){let t=xa[n],i=[],s=t.L;x.mode="replay",bp(),Vv({...s}),Mr.visible=!1;let r=da(s,t.a,(h,A)=>i.push({p:[...h.p],k:{...A},t:h.t})).shot,o=Ud(s.ball,Cu(s.ball),t.foot),a=Nd(ot,Gh(s.ball,r,t.foot,o),s.ball,r),l=null,c=null;if(s.mate){let h=fa(s,r);for(let A=0;A<900&&!h.result&&!h.flags.head;A++)Ls(h,1/240);h.flags.head&&(l=h.time,c=[...h.b.p])}Pu={i:n,frames:i,plan:a,angle:e,meet:l,head:c,at:r.at,t:-Un,blast:r.blast,v:r.v},hc(r.s),x.state="replay",to.hidden=!0,Lu.hidden=!1,lt("#pauseBtn").hidden=!0,kn.level.textContent="Replay",kn.balls.innerHTML=Ye("view",["Behind","Side","Net"][e]+" \u21BB"),kn.score.innerHTML=Ye("Locker","Done"),Ea(t.label+"! What a finish!")}function fE(n){let e=Pu;e.t+=n*.52;let t=Math.min(e.frames.length-1,Math.max(0,Math.floor(e.t*60))),i=e.frames[t];Wl(ot,e.plan,Un+e.t,ft),Wr(Nn,i.k,ft,e.t,{p:i.p},e.t>e.frames.length/60-.2);let s=nt.position;s.set(...i.p),nt.rotation.x=-e.t*20,Lt.push(s),Vs.forEach((r,o)=>{let a=x.wall[o];if(a&&(a.mv||a.jump)&&!r.down){let l=zr(a,(e.at||0)+Math.max(0,e.t),e.t);r.at[0]=l[0],r.at[1]=l[1],r.up=l[2]}}),On&&Xh(On,Ep(x.L,e.head),ft,e.t,e.meet,e.t<(e.meet??0)?i.p:[0,0,0]),e.blast&&Vs.forEach((r,o)=>{!r.down&&Math.hypot(r.at[0]-s.x,r.at[1]-s.z)<.5&&Xv(o,e.v)}),e.angle===0&&Hs.set(s.x+1,2.2,s.z+6*ni),e.angle===1&&Hs.set(s.x+6*ni,1.7,s.z+1),e.angle===2&&Hs.set(-3.2,1.4,-1.75),wr.copy(s),wr.y=Math.max(.62,s.y),e.t>e.frames.length/60+.38&&(e.t=-Un,Lt.clear())}var si,Bu,Fv,xe,xa,$r,no,Ma,ya,Uv,bu,NS,dp,va,Ti,Ea,ba,Pv,os,Ri,Nt,Zt,Ru,Ct,ni,wa,ks,nt,Lt,Qs,ac,Nn,ot,oc,Ci,Pi,On,as,Mr,cs,OS,Ov,zs,_p,kv,zv,lp,kS,so,Tu,mp,Sp,Vs,x,ls,Bv,Hs,wr,_P,GS,Ep,it,ti,_u,qS,vp,Su,cp,pa,ZS,Gs,$S,eE,xp,ft,Ap,hp,Mu,lt,kn,Dv,to,Sa,Lu,iE,sE,Ye,fp,Fu,lc,qv,Tt,Qe,Qt,rn,ii,Bp,Jv,Pu,ex=ct(()=>{yn();Bh();_d();Bg();Yg();nv();Qh();Wd();yv();ep();Mv();Tv();si=window.parent!==window&&window.name?.startsWith("glory/"),Bu=!si&&window.parent!==window&&!!window.name?.startsWith("play/"),Fv="kickademy.roadToGlory.v1."+(si||Bu?window.name:"local");xe=Object.assign(Ev(),si?{}:Ac(".player")||{}),xa=Ac(".clips")||[],$r=Ac(".sound")!==!1,no=null,Ma=!si,ya=!1,Uv=[],bu=[],NS=0,va="",Ti=Ac(".pending");ip($r);Ea=n=>{let e=n.startsWith("Coach reward")?"You have a reward from your coach!":n.replace(/ [+]\d+$/,"").replace(/^GOAL!/,"Goal!");e.endsWith("! What a finish!")?uu(!0,""):vr("g."+e)&&hu("g."+e,2)};window.addEventListener("message",n=>{!si||no||n.source!==window.parent||n.origin!==location.origin||n.data!=="glory-connect-v1"||!n.ports[0]||(no=n.ports[0],no.onmessage=e=>dp?.(e.data),wp())});setInterval(()=>{si&&no&&!document.hidden&&x.state==="hub"&&!document.activeElement?.matches("input")&&wp()},6e4);ba=document.getElementById("game"),Pv=matchMedia("(pointer: coarse)").matches,os={shadows:!0,shadowSize:Pv?1024:2048,ratio:Math.min(window.devicePixelRatio||1,Pv?1.5:2)},Ri=new lh({canvas:ba,antialias:!0,powerPreference:"high-performance"});Ri.setPixelRatio(os.ratio);Ri.outputColorSpace=zt;Ri.toneMapping=Ur;Ri.shadowMap.enabled=!0;Ri.shadowMap.type=Lr;os.glow=(navigator.deviceMemory||8)>3;Nt=Xg(Ri,os,[["KICKADEMY","#1557d6","#ffffff"],["ROAD TO GLORY","#ffd23f","#10142e"],["PLAY FAIR","#ff5d73","#ffffff"],["TORNADO ACADEMY","#10142e","#c4fa46"]]),Zt=Nt.scene,Ru=new _i(16773604,.5);Ru.position.set(-1,2,4);Zt.add(Ru);Ct=new gn(55,1,.1,900),ni=1;wa=document.getElementById("swipe"),ks=wa.getContext("2d");window.addEventListener("resize",()=>{Iu(),x.state==="aim"&&x.L&&Du(!0)});nt=tu();Zt.add(nt);Lt=iv();Zt.add(Lt.mesh);Qs=sv();Zt.add(Qs.mesh);ac=rv();Zt.add(ac.mesh);Nn=Nv(2553240),oc=new Xt;Zt.add(oc);Ci=null,Pi=null,On=null,as=new Xt;{let n=new qt({color:16769597,toneMapped:!1}),e=new Re(new Dr(.26,.5,4),n),t=new Re(new rl(.55,.72,40),n);e.rotation.x=Math.PI,t.rotation.x=-Math.PI/2,as.add(e,t)}as.visible=!1;Zt.add(as);Mr=new Re(new Zi(.57,.055,8,48),new qt({color:16768566,toneMapped:!1}));Zt.add(Mr);cs=new Ni,OS=new gn(35,1,.1,45);cs.background=new ce(1121851);Ov=new ws(15268607,8559317,1.7);cs.add(Ov);zs=new Re(new Jt(1,1),new yt({transparent:!0,depthWrite:!1,uniforms:{c:{value:new ce(3108822)},t:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 c;uniform float t;void main(){float r=length(u),a=atan(u.y,u.x);float ray=.5+.5*sin(a*9.+t*.5);float k=smoothstep(1.,.05,r);gl_FragColor=vec4(c*(1.1+.5*ray*k)+vec3(.35)*smoothstep(.45,.0,r),k*(.62+.22*ray));}"}));zs.position.z=-.8;zs.visible=!1;cs.add(zs);_p=new _i(16774373,2.1);_p.position.set(2,3,4);cs.add(_p);kv=new _i(4063231,2);kv.position.set(-2,1,-3);cs.add(kv);ma(0,-.05,0,18,.1,10,2176352);for(let n=-5;n<=5;n++){ma(n*1.46,1,-1.62,1.44,5,.14,1255763),ma(n*1.46+.72,1,-1.32,.05,5,.57,528164),ma(n*1.46+.72,1,-1.02,.018,5,.02,5758971,!0);for(let e=0;e<4;e++)ma(n*1.46,1.98+e*.052,-1.54,.62,.015,.05,529190);if(n)for(let e of[.25,1.16,2.08])ma(n*1.46,e,-1.22,1.4,.06,.64,3490661)}zv=[];for(let n=0;n<6;n++){let e=new Xt,t=new Ai({color:16758292,roughness:.32,metalness:.24});for(let[i,s,r,o]of[[.17,.08,.24,.29],[.036,.05,.14,.12],[.13,.145,.05,.035],[.18,.17,.03,.42]]){let a=new Re(new Jn(i,s,r,20),t);a.position.y=o,e.add(a)}for(let i of[-.16,.16]){let s=new Re(new Zi(.085,.014,6,18),t);s.position.set(i,.31,0),e.add(s)}e.position.set((n%2?1:-1)*(n<4?1.14:1.77),n<2?.28:1.19,-1.08),cs.add(e),zv.push(e)}lp=new F,kS=[0,0,4],so={},Tu=0;mp=_v(Ri,Mp);Vs=[],x={mode:"menu",state:"idle",L:null,kick:0,goals:0,score:0,streak:0,streakSeed:1,ball:null,shot:null,S:null,K:null,wall:[],pending:null,kickT:-1,resultT:0,timeScale:1,slow:!1,rec:[],lastGoal:null,best:0},ls=new F,Bv=new Dn,Hs=new F,wr=new F,_P=new F(0,1.2,0);GS=oa,Ep=(n,e)=>{let t=Math.sign(n.ball[0])||1;return{x:n.mate.x-t*1.1,z:n.mate.z+.9,hx:e?e[0]:n.mate.x,hz:e?e[2]:n.mate.z}};it=null,ti=(n,e,t)=>Math.max(e,Math.min(t,n));ba.addEventListener("pointerdown",n=>{mu(),!(x.state!=="aim"||x.paused||it&&!it.done)&&(it={id:n.pointerId,pts:[{x:n.clientX,y:n.clientY,t:performance.now()}]},ba.setPointerCapture(n.pointerId),Zv())});ba.addEventListener("pointermove",n=>{if(!it||n.pointerId!==it.id)return;let e=n.getCoalescedEvents?n.getCoalescedEvents():[n];for(let t of e.length?e:[n])it.pts.push({x:t.clientX,y:t.clientY,t:t.timeStamp||performance.now()});it.dirty=!0});ba.addEventListener("pointerup",WS);ba.addEventListener("pointercancel",n=>{it&&n.pointerId===it.id&&(it=null,Qs.hide(),io())});_u=1/240,qS=.17,vp=.3,Su=0;cp=()=>x.mode==="practice";pa=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+n+'"/></svg>',ZS=["",pa("M5 21C3 12 9 4 19 4m-5-2 5 2-3 5"),pa("M13 2L5 14h6l-1 8 9-13h-6z"),pa("M3 19C6 4 14 3 17 15m-4-2 4 4 3-5"),pa("M6 21V10a6 6 0 0112 0v11l-3-2-3 2-3-2zM10 10v1m4-1v1"),pa("M3 5h7v5H3zM14 5h7v5h-7zM3 14h5l2 3-2 3H3zM21 14h-4l-2 3 2 3h4z"),pa("M4 18L3 7l5 4 4-7 4 7 5-4-1 11z")],Gs=0;$S={inside:"Inside of the foot",outside:"Outside of the foot",laces:"Laces",dip:"Dipping shot",knuckle:"Knuckleball"},eE={goal:"GOAL!",save:"Saved!",wall:"Hit the wall",post:"Off the post!",over:"Over the bar",wide:"Wide",short:"Too soft",sheet:"Hit the sheet",noring:"Through the hoop first!"};xp=performance.now(),ft=0,Ap=0,hp=0,Mu=!1;lt=n=>document.querySelector(n),kn={level:lt("#hudLevel"),balls:lt("#hudBalls"),score:lt("#hudScore"),hint:lt("#hint"),big:lt("#big"),toast:lt("#toast")},Dv=0;to=lt("#hub"),Sa=lt("#overlay"),Lu=lt("#hud"),iE='<i class="coin">\u2605</i>',sE={Journey:"M4 20V4l6-2 5 3 6-2v16l-6 2-5-3-6 2M10 2v16m5-13v16",Shop:"M4 7h16l1 14H3L4 7zm4 3V6a4 4 0 018 0v4",Locker:"M8 3L2 6l2 6 3-1v10h10V11l3 1 2-6-6-3a4 4 0 01-8 0z",Cup:"M7 3h10v6c0 8-10 8-10 0zM7 5H3q0 6 5 6m9-6h4q0 6-5 6m-4 4v5m-5 1h10",settings:"M3 7h5m4 0h9M3 17h10m4 0h4M8 5h4v4H8zm5 10h4v4h-4z",flip:"M3 10c2-6 15-6 18 0M3 6v4h4m14 4c-2 6-15 6-18 0m14 0h4v4",exit:"M15 4H4v16h11M9 12h13m-5-5 5 5-5 5",play:"M7 4v16l13-8z",pause:"M8 5v14M16 5v14",lock:"M6 10h12v11H6zM8 10V7a4 4 0 018 0v3"};Ye=(n,e,t="",i="")=>`<button type="button" class="${t}" data-do="${n}" ${i}>${e}</button>`,fp=(n,e)=>Ye(n,As(e),"icon",'aria-label="'+e+'"'),Fu=n=>[1,2,3].map(e=>'<span class="'+(e<=n?"lit":"dim")+'">\u2605</span>').join(""),lc=n=>iE+" "+n,qv=["Journey","Shop","Locker","Cup"],Tt=location.hash==="#shop"?"Shop":"Journey",Qe="Shots",Qt=1,rn=xe.unlocked-1,ii=Vi(rn).r,Bp=!1;window.addEventListener("resize",()=>{x.state==="hub"&&lt("#hero")&&(Sp=lt("#hero").getBoundingClientRect())});document.addEventListener("click",n=>{let e=n.target.closest("[data-hero]");e&&(jg(e.dataset.hero),mu(),Dt.click(),cc())});Jv=(n,e,t,i,s)=>n==="cup"?Gr(Nl(e,i),xe.age,!0,s):n==="rush"?Gr(t,xe.age,!1,s):Vi(t,xe.age,!1,s,i,Hr(xe,t));document.addEventListener("click",async n=>{let e=n.target.closest("button[data-do]");if(!e||e.disabled)return;let t=e.dataset.do;if(mu(),Dt.click(),t==="exit"){no?.postMessage({type:"close"});return}if(ya){Bi("Saving\u2026");return}if(t==="sync"){wp();return}if(Ma){if(qv.includes(t)){lt("#pauseBtn").hidden=!1,_r(t);return}if(t==="settings"){cE();return}if(t==="vox"){$d(!du()),e.innerText="Voices \xB7 "+(du()?"On":"Off");return}if(t==="sound"){$r=!$r,ip($r),eo(".sound",$r),e.innerText="Sound \xB7 "+($r?"On":"Off");return}if(t==="save"){let i=lt("#tag").value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8),s=+lt("#num").value;if(!i||!Number.isInteger(s)||s<1||s>99){Bi("Use A\u2013Z and a number from 1 to 99");return}await Eu({type:"profile",age:lt("#age").value,foot:+lt("#foot").value,tag:i,number:s}),Sa.hidden=!0,cc();return}if(t==="help"){_a('<h2>How to play</h2><p>Swipe up from the ball. A longer swipe goes higher. Swipe faster for power. Draw a curve to bend the ball.</p><p>Finish all three kicks to bank coins. Every kick is from a new place. Two goals open the next level. If it does not work after three tries, the level gets easier. Three goals earn a 75-coin bonus.</p><div class="row">Goal 20 \xB7 Corner 35 \xB7 Curl 40 \xB7 Over the wall 50</div><p>Practice any level for free. Practice scores stay out of your wallet.</p>'+Ye("close","Got it","primary"));return}if(t==="pause"){x.paused=!0,it=null,Qs.hide(),io(),_a("<h2>Time out</h2><p>Your kicks are kept. You can finish this round later.</p>"+Ye("close","Resume","primary")+Ye("return","Leave round","text"));return}if(t==="close"){Sa.hidden=!0,x.paused=!1;return}if(t==="return"){_r(x.mode==="cup"?"Cup":"Journey");return}if(t==="again"){ga(x.mode);return}if(t==="continue"){rn++,ii=Vi(rn).r,ga("career");return}if(t==="rush"){let i=xe.rush||0,s=xe.walls||[],r=["No wall","1 defender","2 defenders","3 defenders","4 defenders"];_a("<small>WALL RUSH</small><h2>"+(i>=5?"All five walls beaten!":"Beat the wall")+"</h2><p>"+(i?"Every wall you reached stays open. Play any of them again for more coins.":"Three kicks at each wall. Score once and the next wall opens, for good.")+'</p><div class="walls">'+xr.map((o,a)=>Ye("wall"+a,"<b>"+(a>i?As("lock"):a+1)+"</b><span>"+r[a]+"</span><em>"+(a>i?"Locked":Fu(s[a]||(a<i?1:0)))+"</em>",a===i?"now":a<i?"cleared":"",a>i?"disabled":"")).join("")+"</div>"+Ye("wall"+Math.min(4,i),i>=5?"Play the hardest wall":i?"Go on: wall "+(i+1):"Start","primary")+Ye("close","Back","text"));return}if(t==="moreRush"||/^wall\d$/.test(t)){rn=xr[t==="moreRush"?xr.indexOf(x.levelIndex)+1:+t.slice(4)],ii=Vi(rn).r,ga("rush");return}if(t.startsWith("super")){let i=+t.slice(5);if(x.state!=="aim")return;x.power=x.power===i?0:i,hc(x.power),Cp(),x.power&&Bi(Vt.Shots[i][3]);return}if(t==="shots"){Qe="Shots",Qt=1,_r("Shop");return}if(t==="try"){x.want=Qt,rn=30,ga("practice");return}if(t==="play"||t==="practice"||t==="cup"){ga(t==="play"?"career":t);return}if(t==="flip"){Tu=Tu?0:Math.PI;return}if(t==="current"){_r();return}if((t==="prev"||t==="next")&&(ii+=t==="prev"?-1:1,rn=ii?ur[ii-1]:0),t.startsWith("level")&&(rn=+t.slice(5)),t.startsWith("cat")&&(Qe=t.slice(3),Qt=Qe==="Skills"?0:1),t.startsWith("pick")&&(Qt=+t.slice(4)),t==="buy"&&await Eu({type:"item",c:Qe,i:Qt})&&(Dt.star(1),Bi(Qe==="Shots"?Vt.Shots[Qt][0]+" is yours!":Qe==="Skills"?"Skill updated":"Equipped!")),t.startsWith("replay")){Lv(+t.slice(6));return}if(t==="view"){Lv(Pu.i,(Pu.angle+1)%3);return}cc()}});Iu();_r(Tt);requestAnimationFrame(Pp);location.hash==="#test"&&(window.__glory={simulate:da,begin:ga,setup:Rp,shotFromSwipe:Tp,resize:Iu,set selected(n){rn=n,ii=Vi(Math.min(99,n)).r},still(n){os.still=n},G:x,W:Nt,ball:nt,camera:Ct,scene:Zt,renderer:Ri,home:_r,frame:n=>{xp=performance.now()-n*1e3,Pp(performance.now())},get kicker(){return ot},get keeper(){return Nn},keeperPose:Wr,time:()=>ft,get wall(){return Vs},P:Ph,intent:wu,startKick:Qv,planKick:Gh,pose:(n,e)=>Wl(ot,n,Un+e),from:()=>x.kickFrom,get plan(){return x.plan}})});wh();function Z0(n){let e=[],t=i=>{i.ports&&i.ports[0]&&e.push(i)};return window.addEventListener("message",t),Promise.all([fetch("../street-3v3/player.bin?v=2").then(i=>{if(!i.ok)throw Error("model");return i.arrayBuffer()}),document.fonts?document.fonts.load('400 40px "Lilita"').catch(()=>0):0]).then(async([i])=>{J0(i),await n(),window.removeEventListener("message",t);for(let s of e)window.dispatchEvent(new MessageEvent("message",{data:s.data,origin:s.origin,source:s.source,ports:[...s.ports]}))})}Z0(()=>Promise.resolve().then(()=>(ex(),dE))).catch(()=>{document.querySelector("#hub").textContent="The game could not load. Check the connection and open it again."});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
