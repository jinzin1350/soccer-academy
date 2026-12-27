(()=>{var Ax=Object.defineProperty;var et=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var gm=(n,e)=>{for(var t in e)Ax(n,t,{get:e[t],enumerable:!0})};function hx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function L0(){let n=Ia("canvas");return n.style.display="block",n}function el(...n){let e="THREE."+n.shift();La?La("log",e,...n):console.log(e,...n)}function F0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ke(...n){n=F0(n);let e="THREE."+n.shift();if(La)La("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ze(...n){n=F0(n);let e="THREE."+n.shift();if(La)La("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Yo(...n){let e=n.join(" ");e in vm||(vm[e]=!0,ke(...n))}function k0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Bs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function Qu(n,e){return(n%e+e)%e}function ux(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function dx(n,e,t){return n!==e?(t-n)/(e-n):0}function Jo(n,e,t){return(1-t)*n+t*e}function px(n,e,t,i){return Jo(n,e,1-Math.exp(-t*i))}function mx(n,e=1){return e-Math.abs(Qu(n,e*2)-e)}function gx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function vx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function bx(n,e){return n+Math.floor(Math.random()*(e-n+1))}function xx(n,e){return n+Math.random()*(e-n)}function wx(n){return n*(.5-Math.random())}function yx(n){n!==void 0&&(bm=n);let e=bm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _x(n){return n*jo}function Mx(n){return n*Fa}function Sx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ex(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Wu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Tx(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),A=r((e-i)/2),f=a((e-i)/2),d=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*h,c*A,c*f,o*l);break;case"YZY":n.set(c*f,o*h,c*A,o*l);break;case"ZXZ":n.set(c*A,c*f,o*h,o*l);break;case"XZX":n.set(o*h,c*p,c*d,o*l);break;case"YXY":n.set(c*d,o*h,c*p,o*l);break;case"ZYZ":n.set(c*p,c*d,o*h,o*l);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qu(n,e){if(e.constructor===Float32Array)return n;let t=dh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Xu(n,e){if(e.constructor===Float32Array)return n;let t=dh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function Cx(){let n={enabled:!0,workingColorSpace:Zo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=Ra(s.r),s.g=Ra(s.g),s.b=Ra(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?$o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zo]:{primaries:e,whitePoint:i,transfer:$o,toXYZ:wm,fromXYZ:ym,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:wm,fromXYZ:ym,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),n}function ys(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ra(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Kf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?lA.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}function eu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function lu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Dr.fromArray(n,r);let o=s.x*Math.abs(Dr.x)+s.y*Math.abs(Dr.y)+s.z*Math.abs(Dr.z),c=e.dot(Dr),l=t.dot(Dr),h=i.dot(Dr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}function Bm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Bs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function Dc(n,e,t,i,s,r){Ma.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Vo.x=r*Ma.x-s*Ma.y,Vo.y=s*Ma.x+r*Ma.y):Vo.copy(Ma),n.copy(e),n.x+=Vo.x,n.y+=Vo.y,n.applyMatrix4(O0)}function Qx(n,e,t,i,s,r,a,o){let c;if(e.side===fn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===is,o),c===null)return null;zc.copy(o),zc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(zc);return l<t.near||l>t.far?null:{distance:l,point:zc.clone(),object:n}}function Gc(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,kc),n.getVertexPosition(c,Uc),n.getVertexPosition(l,Nc);let h=Qx(n,e,t,i,kc,Uc,Nc,km);if(h){let A=new L;ws.getBarycoord(km,kc,Uc,Nc,A),s&&(h.uv=ws.getInterpolatedAttribute(s,o,c,l,A,new Ee)),r&&(h.uv1=ws.getInterpolatedAttribute(r,o,c,l,A,new Ee)),a&&(h.normal=ws.getInterpolatedAttribute(a,o,c,l,A,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new L,materialIndex:0};ws.getNormal(kc,Uc,Nc,f.normal),h.face=f,h.barycoord=A}return h}function qm(n,e,t,i,s,r,a){let o=_u.distanceSqToPoint(n);if(o<t){let c=new L;_u.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function Vr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Xm(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Xm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Nn(n){let e={};for(let t=0;t<n.length;t++){let i=Vr(n[t]);for(let s in i)e[s]=i[s]}return e}function Xm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function jx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Yu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}function Ea(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Xc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function z0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Zx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function $x(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=z0(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Zx(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}function Ym(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function jm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function Jm(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function e1(){this._document.hidden===!1&&this.reset()}function Ku(n,e,t,i){let s=c1(i);switch(t){case Uu:return n*e;case LA:return n*e/s.components*s.byteLength;case FA:return n*e/s.components*s.byteLength;case or:return n*e*2/s.components*s.byteLength;case kA:return n*e*2/s.components*s.byteLength;case Nu:return n*e*3/s.components*s.byteLength;case ni:return n*e*4/s.components*s.byteLength;case UA:return n*e*4/s.components*s.byteLength;case Cl:case Pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Rl:case Bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case OA:case GA:return Math.max(n,16)*Math.max(e,8)/4;case NA:case zA:return Math.max(n,8)*Math.max(e,8)/2;case HA:case VA:case WA:case qA:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case QA:case Dl:case XA:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case YA:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jA:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case JA:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case KA:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ZA:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $A:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case eh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case th:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case nh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ih:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case sh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case rh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ah:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case oh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case lh:case ch:case Ah:return Math.ceil(n/4)*Math.ceil(e/4)*16;case hh:case fh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Il:case uh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function c1(n){switch(n){case Un:case Iu:return{byteLength:1,components:1};case Ya:case Lu:case un:return{byteLength:2,components:1};case DA:case IA:return{byteLength:2,components:4};case Qi:case BA:case mi:return{byteLength:4,components:1};case Fu:case ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var t0,Tu,n0,Nr,i0,Wa,is,fn,Mt,Cs,qa,Vi,Cu,Pu,s0,Or,r0,a0,o0,l0,c0,A0,h0,f0,Ru,Bu,u0,d0,p0,m0,g0,v0,b0,x0,w0,$c,eA,tA,Ba,nA,iA,sA,rA,xl,y0,_0,ss,wl,yl,_l,Ml,Sl,El,zr,vu,M0,Du,Gr,Xa,CA,PA,Yn,_i,aA,_n,S0,Tl,Cn,RA,Jn,Un,Iu,Lu,Ya,BA,Qi,mi,un,DA,IA,Hr,Fu,ku,Uu,Nu,ni,_s,Ps,LA,FA,or,kA,UA,Cl,Pl,Rl,Bl,NA,OA,zA,GA,HA,VA,QA,WA,qA,Dl,XA,YA,jA,JA,KA,ZA,$A,eh,th,nh,ih,sh,rh,ah,oh,lh,ch,Ah,hh,fh,Il,uh,Ko,oA,Jc,bu,xu,wu,yu,E0,ja,T0,Rs,bt,Zo,$o,dt,Kc,C0,P0,R0,B0,Ou,D0,I0,zu,Gu,Hu,Vu,Mi,Da,vm,La,U0,es,Ln,bm,jo,Fa,ph,Zu,Ee,kn,$u,L,jf,xm,ed,He,Jf,wm,ym,nt,ha,lA,Px,ka,Rx,Zf,on,td,at,cA,$t,Fr,AA,TA,Ge,fa,Ui,Bx,Dx,Js,_c,Ai,_m,Mm,fi,tl,Ix,Sm,ua,ms,Mc,No,Lx,Fx,Em,Tm,Cm,Pm,kx,da,$f,en,Lt,Ux,Ua,N0,Ks,Sc,_e,Fn,nl,Si,Ni,gs,tu,vs,pa,ma,Rm,nu,iu,su,ru,au,ou,ws,Gi,bs,Oi,Ec,ga,va,ba,Zs,$s,Br,Oo,Tc,Cc,Dr,an,Pc,Nx,$e,il,sl,tt,Ox,zo,cu,jn,zx,yi,Au,xa,hi,Go,wn,ot,ui,Xn,$n,hu,Gx,Hx,zi,Vx,Ei,Na,wa,Ho,ya,_a,Ma,Vo,O0,Rc,Qo,Bc,Dm,fu,Im,rl,xs,uu,Ic,Lc,Oa,xt,Lm,Ir,Fc,Fm,kc,Uc,Nc,du,Oc,km,zc,De,Wo,Um,Nm,Wx,Om,Hc,pu,zm,mu,al,za,tr,Gm,qx,ol,Ms,Sa,Hm,Vc,Vm,Xx,qo,Xo,Ga,Lr,Yx,Qc,nr,Qm,hA,fA,Wm,_u,Wc,qc,ll,cl,ei,Ss,Al,hl,Es,fl,kr,ti,ir,Ft,ul,di,Hi,Ds,Jx,Kx,_t,Ha,qt,dl,ts,uA,dA,sr,pA,mA,gA,vA,pi,rr,bA,xA,wA,pl,ar,yA,Zc,_A,G0,Va,Ta,MA,ns,ml,Ts,gu,Km,Zm,SA,Yc,jc,$i,gl,er,$m,e0,yn,Ur,Mu,Ti,vl,Ca,Pa,Qa,EA,bl,ju,t1,Ju,n1,i1,s1,r1,a1,o1,l1,Su,It,GE,nd,Eu,id=et(()=>{t0=0,Tu=1,n0=2,Nr=1,i0=2,Wa=3,is=0,fn=1,Mt=2,Cs=0,qa=1,Vi=2,Cu=3,Pu=4,s0=5,Or=100,r0=101,a0=102,o0=103,l0=104,c0=200,A0=201,h0=202,f0=203,Ru=204,Bu=205,u0=206,d0=207,p0=208,m0=209,g0=210,v0=211,b0=212,x0=213,w0=214,$c=0,eA=1,tA=2,Ba=3,nA=4,iA=5,sA=6,rA=7,xl=0,y0=1,_0=2,ss=0,wl=1,yl=2,_l=3,Ml=4,Sl=5,El=6,zr=7,vu="attached",M0="detached",Du=300,Gr=301,Xa=302,CA=303,PA=304,Yn=1e3,_i=1001,aA=1002,_n=1003,S0=1004,Tl=1005,Cn=1006,RA=1007,Jn=1008,Un=1009,Iu=1010,Lu=1011,Ya=1012,BA=1013,Qi=1014,mi=1015,un=1016,DA=1017,IA=1018,Hr=1020,Fu=35902,ku=35899,Uu=1021,Nu=1022,ni=1023,_s=1026,Ps=1027,LA=1028,FA=1029,or=1030,kA=1031,UA=1033,Cl=33776,Pl=33777,Rl=33778,Bl=33779,NA=35840,OA=35841,zA=35842,GA=35843,HA=36196,VA=37492,QA=37496,WA=37488,qA=37489,Dl=37490,XA=37491,YA=37808,jA=37809,JA=37810,KA=37811,ZA=37812,$A=37813,eh=37814,th=37815,nh=37816,ih=37817,sh=37818,rh=37819,ah=37820,oh=37821,lh=36492,ch=36494,Ah=36495,hh=36283,fh=36284,Il=36285,uh=36286,Ko=2300,oA=2301,Jc=2302,bu=2303,xu=2400,wu=2401,yu=2402,E0=3200,ja=0,T0=1,Rs="",bt="srgb",Zo="srgb-linear",$o="linear",dt="srgb",Kc=7680,C0=519,P0=512,R0=513,B0=514,Ou=515,D0=516,I0=517,zu=518,Gu=519,Hu=35044,Vu="300 es",Mi=2e3,Da=2001;vm={},La=null;U0={[$c]:$c,[tA]:sA,[nA]:nA,[Ba]:iA,[eA]:eA,[sA]:tA,[rA]:rA,[iA]:Ba},es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bm=1234567,jo=Math.PI/180,Fa=180/Math.PI;ph={DEG2RAD:jo,RAD2DEG:Fa,generateUUID:Bs,clamp:rt,euclideanModulo:Qu,mapLinear:ux,inverseLerp:dx,lerp:Jo,damp:px,pingpong:mx,smoothstep:gx,smootherstep:vx,randInt:bx,randFloat:xx,randFloatSpread:wx,seededRandom:yx,degToRad:_x,radToDeg:Mx,isPowerOfTwo:Sx,ceilPowerOfTwo:Ex,floorPowerOfTwo:Wu,setQuaternionFromProperEuler:Tx,normalize:Xu,denormalize:qu},Zu=class Zu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zu.prototype.isVector2=!0;Ee=Zu,kn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],A=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],g=r[a+3];if(A!==g||c!==f||l!==d||h!==p){let m=c*f+l*d+h*p+A*g;m<0&&(f=-f,d=-d,p=-p,g=-g,m=-m);let u=1-o;if(m<.9995){let v=Math.acos(m),x=Math.sin(v);u=Math.sin(u*v)/x,o=Math.sin(o*v)/x,c=c*u+f*o,l=l*u+d*o,h=h*u+p*o,A=A*u+g*o}else{c=c*u+f*o,l=l*u+d*o,h=h*u+p*o,A=A*u+g*o;let v=1/Math.sqrt(c*c+l*l+h*h+A*A);c*=v,l*=v,h*=v,A*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=A}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],A=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*A+c*d-l*f,e[t+1]=c*p+h*f+l*A-o*d,e[t+2]=l*p+h*d+o*f-c*A,e[t+3]=h*p-o*A-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),A=o(r/2),f=c(i/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*A+l*d*p,this._y=l*d*A-f*h*p,this._z=l*h*p+f*d*A,this._w=l*h*A-f*d*p;break;case"YXZ":this._x=f*h*A+l*d*p,this._y=l*d*A-f*h*p,this._z=l*h*p-f*d*A,this._w=l*h*A+f*d*p;break;case"ZXY":this._x=f*h*A-l*d*p,this._y=l*d*A+f*h*p,this._z=l*h*p+f*d*A,this._w=l*h*A-f*d*p;break;case"ZYX":this._x=f*h*A-l*d*p,this._y=l*d*A+f*h*p,this._z=l*h*p-f*d*A,this._w=l*h*A+f*d*p;break;case"YZX":this._x=f*h*A+l*d*p,this._y=l*d*A+f*h*p,this._z=l*h*p-f*d*A,this._w=l*h*A-f*d*p;break;case"XZY":this._x=f*h*A-l*d*p,this._y=l*d*A-f*h*p,this._z=l*h*p+f*d*A,this._w=l*h*A+f*d*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],A=t[10],f=i+o+A;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>A){let d=2*Math.sqrt(1+i-o-A);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>A){let d=2*Math.sqrt(1+o-i-A);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+A-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$u=class $u{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),A=2*(r*i-a*t);return this.x=t+c*l+a*A-o*h,this.y=i+c*h+o*l-r*A,this.z=s+c*A+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return jf.copy(this).projectOnVector(e),this.sub(jf)}reflect(e){return this.sub(jf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$u.prototype.isVector3=!0;L=$u,jf=new L,xm=new kn,ed=class ed{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],A=i[7],f=i[2],d=i[5],p=i[8],g=s[0],m=s[3],u=s[6],v=s[1],x=s[4],y=s[7],T=s[2],S=s[5],b=s[8];return r[0]=a*g+o*v+c*T,r[3]=a*m+o*x+c*S,r[6]=a*u+o*y+c*b,r[1]=l*g+h*v+A*T,r[4]=l*m+h*x+A*S,r[7]=l*u+h*y+A*b,r[2]=f*g+d*v+p*T,r[5]=f*m+d*x+p*S,r[8]=f*u+d*y+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],A=h*a-o*l,f=o*c-h*r,d=l*r-a*c,p=t*A+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=A*g,e[1]=(s*l-h*i)*g,e[2]=(o*i-s*a)*g,e[3]=f*g,e[4]=(h*t-s*c)*g,e[5]=(s*r-o*t)*g,e[6]=d*g,e[7]=(i*c-l*t)*g,e[8]=(a*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Yo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jf.makeScale(e,t)),this}rotate(e){return Yo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jf.makeRotation(-e)),this}translate(e,t){return Yo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ed.prototype.isMatrix3=!0;He=ed,Jf=new He,wm=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ym=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt=Cx();lA=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ha===void 0&&(ha=Ia("canvas")),ha.width=e.width,ha.height=e.height;let s=ha.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ha}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ia("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ys(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ys(t[i]/255)*255):t[i]=ys(t[i]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Px=0,ka=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=Bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Kf(s[a].image)):r.push(Kf(s[a]))}else r=Kf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};Rx=0,Zf=new L,on=class n extends es{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=_i,s=_i,r=Cn,a=Jn,o=ni,c=Un,l=n.DEFAULT_ANISOTROPY,h=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=Bs(),this.name="",this.source=new ka(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zf).x}get height(){return this.source.getSize(Zf).y}get depth(){return this.source.getSize(Zf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yn:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case aA:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yn:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case aA:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Du;on.DEFAULT_ANISOTROPY=1;td=class td{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],A=c[8],f=c[1],d=c[5],p=c[9],g=c[2],m=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(A-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(A+g)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,y=(d+1)/2,T=(u+1)/2,S=(h+f)/4,b=(A+g)/4,C=(p+m)/4;return x>y&&x>T?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=S/i,r=b/i):y>T?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=C/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=b/r,s=C/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(A-g)*(A-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(A-g)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};td.prototype.isVector4=!0;at=td,cA=class extends es{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ka(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends cA{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fr=class extends on{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},AA=class extends on{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},TA=class TA{constructor(e,t,i,s,r,a,o,c,l,h,A,f,d,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,A,f,d,p,g,m)}set(e,t,i,s,r,a,o,c,l,h,A,f,d,p,g,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=A,u[14]=f,u[3]=d,u[7]=p,u[11]=g,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new TA().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/fa.setFromMatrixColumn(e,0).length(),r=1/fa.setFromMatrixColumn(e,1).length(),a=1/fa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),A=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*A,p=o*h,g=o*A;t[0]=c*h,t[4]=-c*A,t[8]=l,t[1]=d+p*l,t[5]=f-g*l,t[9]=-o*c,t[2]=g-f*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*A,p=l*h,g=l*A;t[0]=f+g*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*A,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=g+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*A,p=l*h,g=l*A;t[0]=f-g*o,t[4]=-a*A,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=g-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*A,p=o*h,g=o*A;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+g,t[1]=c*A,t[5]=g*l+f,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,p=o*c,g=o*l;t[0]=c*h,t[4]=g-f*A,t[8]=p*A+d,t[1]=A,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*A+p,t[10]=f-g*A}else if(e.order==="XZY"){let f=a*c,d=a*l,p=o*c,g=o*l;t[0]=c*h,t[4]=-A,t[8]=l*h,t[1]=f*A+g,t[5]=a*h,t[9]=d*A-p,t[2]=p*A-d,t[6]=o*h,t[10]=g*A+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bx,e,Dx)}lookAt(e,t,i){let s=this.elements;return Ai.subVectors(e,t),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),Js.crossVectors(i,Ai),Js.lengthSq()===0&&(Math.abs(i.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),Js.crossVectors(i,Ai)),Js.normalize(),_c.crossVectors(Ai,Js),s[0]=Js.x,s[4]=_c.x,s[8]=Ai.x,s[1]=Js.y,s[5]=_c.y,s[9]=Ai.y,s[2]=Js.z,s[6]=_c.z,s[10]=Ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],A=i[5],f=i[9],d=i[13],p=i[2],g=i[6],m=i[10],u=i[14],v=i[3],x=i[7],y=i[11],T=i[15],S=s[0],b=s[4],C=s[8],F=s[12],_=s[1],P=s[5],B=s[9],k=s[13],D=s[2],G=s[6],V=s[10],N=s[14],Q=s[3],H=s[7],j=s[11],$=s[15];return r[0]=a*S+o*_+c*D+l*Q,r[4]=a*b+o*P+c*G+l*H,r[8]=a*C+o*B+c*V+l*j,r[12]=a*F+o*k+c*N+l*$,r[1]=h*S+A*_+f*D+d*Q,r[5]=h*b+A*P+f*G+d*H,r[9]=h*C+A*B+f*V+d*j,r[13]=h*F+A*k+f*N+d*$,r[2]=p*S+g*_+m*D+u*Q,r[6]=p*b+g*P+m*G+u*H,r[10]=p*C+g*B+m*V+u*j,r[14]=p*F+g*k+m*N+u*$,r[3]=v*S+x*_+y*D+T*Q,r[7]=v*b+x*P+y*G+T*H,r[11]=v*C+x*B+y*V+T*j,r[15]=v*F+x*k+y*N+T*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],A=e[6],f=e[10],d=e[14],p=e[3],g=e[7],m=e[11],u=e[15],v=c*d-l*f,x=o*d-l*A,y=o*f-c*A,T=a*d-l*h,S=a*f-c*h,b=a*A-o*h;return t*(g*v-m*x+u*y)-i*(p*v-m*T+u*S)+s*(p*x-g*T+u*b)-r*(p*y-g*S+m*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],A=e[9],f=e[10],d=e[11],p=e[12],g=e[13],m=e[14],u=e[15],v=t*o-i*a,x=t*c-s*a,y=t*l-r*a,T=i*c-s*o,S=i*l-r*o,b=s*l-r*c,C=h*g-A*p,F=h*m-f*p,_=h*u-d*p,P=A*m-f*g,B=A*u-d*g,k=f*u-d*m,D=v*k-x*B+y*P+T*_-S*F+b*C;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/D;return e[0]=(o*k-c*B+l*P)*G,e[1]=(s*B-i*k-r*P)*G,e[2]=(g*b-m*S+u*T)*G,e[3]=(f*S-A*b-d*T)*G,e[4]=(c*_-a*k-l*F)*G,e[5]=(t*k-s*_+r*F)*G,e[6]=(m*y-p*b-u*x)*G,e[7]=(h*b-f*y+d*x)*G,e[8]=(a*B-o*_+l*C)*G,e[9]=(i*_-t*B-r*C)*G,e[10]=(p*S-g*y+u*v)*G,e[11]=(A*y-h*S-d*v)*G,e[12]=(o*F-a*P-c*C)*G,e[13]=(t*P-i*F+s*C)*G,e[14]=(g*x-p*T-m*v)*G,e[15]=(h*T-A*x+f*v)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,A=o+o,f=r*l,d=r*h,p=r*A,g=a*h,m=a*A,u=o*A,v=c*l,x=c*h,y=c*A,T=i.x,S=i.y,b=i.z;return s[0]=(1-(g+u))*T,s[1]=(d+y)*T,s[2]=(p-x)*T,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+u))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(p+x)*b,s[9]=(m-v)*b,s[10]=(1-(f+g))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=fa.set(s[0],s[1],s[2]).length(),o=fa.set(s[4],s[5],s[6]).length(),c=fa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ui.copy(this);let l=1/a,h=1/o,A=1/c;return Ui.elements[0]*=l,Ui.elements[1]*=l,Ui.elements[2]*=l,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=A,Ui.elements[9]*=A,Ui.elements[10]*=A,t.setFromRotationMatrix(Ui),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Mi,c=!1){let l=this.elements,h=2*r/(t-e),A=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,g;if(c)p=r/(a-r),g=a*r/(a-r);else if(o===Mi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Da)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=A,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Mi,c=!1){let l=this.elements,h=2/(t-e),A=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),p,g;if(c)p=1/(a-r),g=a/(a-r);else if(o===Mi)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===Da)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=A,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};TA.prototype.isMatrix4=!0;Ge=TA,fa=new L,Ui=new Ge,Bx=new L(0,0,0),Dx=new L(1,1,1),Js=new L,_c=new L,Ai=new L,_m=new Ge,Mm=new kn,fi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],A=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-A,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-A,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rt(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-A,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _m.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_m,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mm.setFromEuler(this),this.setFromQuaternion(Mm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";tl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ix=0,Sm=new L,ua=new kn,ms=new Ge,Mc=new L,No=new L,Lx=new L,Fx=new kn,Em=new L(1,0,0),Tm=new L(0,1,0),Cm=new L(0,0,1),Pm={type:"added"},kx={type:"removed"},da={type:"childadded",child:null},$f={type:"childremoved",child:null},en=class n extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new fi,i=new kn,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new He}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.multiply(ua),this}rotateOnWorldAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.premultiply(ua),this}rotateX(e){return this.rotateOnAxis(Em,e)}rotateY(e){return this.rotateOnAxis(Tm,e)}rotateZ(e){return this.rotateOnAxis(Cm,e)}translateOnAxis(e,t){return Sm.copy(e).applyQuaternion(this.quaternion),this.position.add(Sm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Em,e)}translateY(e){return this.translateOnAxis(Tm,e)}translateZ(e){return this.translateOnAxis(Cm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Mc.copy(e):Mc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(No,Mc,this.up):ms.lookAt(Mc,No,this.up),this.quaternion.setFromRotationMatrix(ms),s&&(ms.extractRotation(s.matrixWorld),ua.setFromRotationMatrix(ms),this.quaternion.premultiply(ua.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pm),da.child=e,this.dispatchEvent(da),da.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kx),$f.child=e,this.dispatchEvent($f),$f.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ms.multiply(e.parent.matrixWorld)),e.applyMatrix4(ms),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pm),da.child=e,this.dispatchEvent(da),da.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,e,Lx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,Fx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let A=c[l];r(e.shapes,A)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),A=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),A.length>0&&(i.shapes=A),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new L(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Lt=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ux={type:"move"},Ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),u=this._getHandJoint(l,g);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=l.joints["index-finger-tip"],A=l.joints["thumb-tip"],f=h.position.distanceTo(A.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ux)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},N0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ks={h:0,s:0,l:0},Sc={h:0,s:0,l:0};_e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=Qu(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=eu(a,r,e+1/3),this.g=eu(a,r,e),this.b=eu(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=bt){function i(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let i=N0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}copyLinearToSRGB(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return nt.workingToColorSpace(Fn.copy(this),e),Math.round(rt(Fn.r*255,0,255))*65536+Math.round(rt(Fn.g*255,0,255))*256+Math.round(rt(Fn.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Fn.copy(this),t);let i=Fn.r,s=Fn.g,r=Fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let A=a-o;switch(l=h<=.5?A/(a+o):A/(2-a-o),a){case i:c=(s-r)/A+(s<r?6:0);break;case s:c=(r-i)/A+2;break;case r:c=(i-s)/A+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=bt){nt.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,i=Fn.g,s=Fn.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ks),this.setHSL(Ks.h+e,Ks.s+t,Ks.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ks),e.getHSL(Sc);let i=Jo(Ks.h,Sc.h,t),s=Jo(Ks.s,Sc.s,t),r=Jo(Ks.l,Sc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new _e;_e.NAMES=N0;nl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new _e(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Si=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=new L,gs=new L,tu=new L,vs=new L,pa=new L,ma=new L,Rm=new L,nu=new L,iu=new L,su=new L,ru=new at,au=new at,ou=new at,ws=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ni.subVectors(e,t),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ni.subVectors(s,t),gs.subVectors(i,t),tu.subVectors(e,t);let a=Ni.dot(Ni),o=Ni.dot(gs),c=Ni.dot(tu),l=gs.dot(gs),h=gs.dot(tu),A=a*l-o*o;if(A===0)return r.set(0,0,0),null;let f=1/A,d=(l*c-o*h)*f,p=(a*h-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,vs)===null?!1:vs.x>=0&&vs.y>=0&&vs.x+vs.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,vs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vs.x),c.addScaledVector(a,vs.y),c.addScaledVector(o,vs.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return ru.setScalar(0),au.setScalar(0),ou.setScalar(0),ru.fromBufferAttribute(e,t),au.fromBufferAttribute(e,i),ou.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ru,r.x),a.addScaledVector(au,r.y),a.addScaledVector(ou,r.z),a}static isFrontFacing(e,t,i,s){return Ni.subVectors(i,t),gs.subVectors(e,t),Ni.cross(gs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),Ni.cross(gs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;pa.subVectors(s,i),ma.subVectors(r,i),nu.subVectors(e,i);let c=pa.dot(nu),l=ma.dot(nu);if(c<=0&&l<=0)return t.copy(i);iu.subVectors(e,s);let h=pa.dot(iu),A=ma.dot(iu);if(h>=0&&A<=h)return t.copy(s);let f=c*A-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(i).addScaledVector(pa,a);su.subVectors(e,r);let d=pa.dot(su),p=ma.dot(su);if(p>=0&&d<=p)return t.copy(r);let g=d*l-c*p;if(g<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(ma,o);let m=h*p-d*A;if(m<=0&&A-h>=0&&d-p>=0)return Rm.subVectors(r,s),o=(A-h)/(A-h+(d-p)),t.copy(s).addScaledVector(Rm,o);let u=1/(m+g+f);return a=g*u,o=f*u,t.copy(i).addScaledVector(pa,a).addScaledVector(ma,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gi=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Oi):Oi.fromBufferAttribute(r,a),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ec.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ec.copy(i.boundingBox)),Ec.applyMatrix4(e.matrixWorld),this.union(Ec)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oo),Tc.subVectors(this.max,Oo),ga.subVectors(e.a,Oo),va.subVectors(e.b,Oo),ba.subVectors(e.c,Oo),Zs.subVectors(va,ga),$s.subVectors(ba,va),Br.subVectors(ga,ba);let t=[0,-Zs.z,Zs.y,0,-$s.z,$s.y,0,-Br.z,Br.y,Zs.z,0,-Zs.x,$s.z,0,-$s.x,Br.z,0,-Br.x,-Zs.y,Zs.x,0,-$s.y,$s.x,0,-Br.y,Br.x,0];return!lu(t,ga,va,ba,Tc)||(t=[1,0,0,0,1,0,0,0,1],!lu(t,ga,va,ba,Tc))?!1:(Cc.crossVectors(Zs,$s),t=[Cc.x,Cc.y,Cc.z],lu(t,ga,va,ba,Tc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bs=[new L,new L,new L,new L,new L,new L,new L,new L],Oi=new L,Ec=new Gi,ga=new L,va=new L,ba=new L,Zs=new L,$s=new L,Br=new L,Oo=new L,Tc=new L,Cc=new L,Dr=new L;an=new L,Pc=new Ee,Nx=0,$e=class extends es{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Hu,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=e!==void 0?dh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Pc.fromBufferAttribute(this,t),Pc.applyMatrix3(e),this.setXY(t,Pc.x,Pc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xu(e,this.array)}},il=class extends $e{constructor(e,t,i){super(new Uint16Array(e),t,i)}},sl=class extends $e{constructor(e,t,i){super(new Uint32Array(e),t,i)}},tt=class extends $e{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ox=new Gi,zo=new L,cu=new L,jn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ox.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zo.subVectors(e,this.center);let t=zo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(zo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zo.copy(e.center).add(cu)),this.expandByPoint(zo.copy(e.center).sub(cu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zx=0,yi=new Ge,Au=new en,xa=new L,hi=new Gi,Go=new Gi,wn=new L,ot=class n extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hx(e)?sl:il)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,i){return yi.makeTranslation(e,t,i),this.applyMatrix4(yi),this}scale(e,t,i){return yi.makeScale(e,t,i),this.applyMatrix4(yi),this}lookAt(e){return Au.lookAt(e),Au.updateMatrix(),this.applyMatrix4(Au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xa).negate(),this.translate(xa.x,xa.y,xa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Go.setFromBufferAttribute(o),this.morphTargetsRelative?(wn.addVectors(hi.min,Go.min),hi.expandByPoint(wn),wn.addVectors(hi.max,Go.max),hi.expandByPoint(wn)):(hi.expandByPoint(Go.min),hi.expandByPoint(Go.max))}hi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)wn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(wn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)wn.fromBufferAttribute(o,l),c&&(xa.fromBufferAttribute(e,l),wn.add(xa)),s=Math.max(s,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new $e(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new L,c[F]=new L;let h=new L,A=new L,f=new L,d=new Ee,p=new Ee,g=new Ee,m=new L,u=new L;function v(F,_,P){l[F]=l[_]=l[P]=1,h.fromBufferAttribute(i,F),A.fromBufferAttribute(i,_),f.fromBufferAttribute(i,P),d.fromBufferAttribute(r,F),p.fromBufferAttribute(r,_),g.fromBufferAttribute(r,P),A.sub(h),f.sub(h),p.sub(d),g.sub(d);let B=1/(p.x*g.y-g.x*p.y);isFinite(B)&&(m.copy(A).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(B),u.copy(f).multiplyScalar(p.x).addScaledVector(A,-g.x).multiplyScalar(B),o[F].add(m),o[_].add(m),o[P].add(m),c[F].add(u),c[_].add(u),c[P].add(u))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let F=0,_=x.length;F<_;++F){let P=x[F],B=P.start,k=P.count;for(let D=B,G=B+k;D<G;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new L,T=new L,S=new L,b=new L;function C(F){S.fromBufferAttribute(s,F),b.copy(S);let _=o[F];y.copy(_),y.sub(S.multiplyScalar(S.dot(_))).normalize(),T.crossVectors(b,_);let B=T.dot(c[F])<0?-1:1;a.setXYZW(F,y.x,y.y,y.z,B)}for(let F=0,_=i.count;F<_;++F)l[F]&&C(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new $e(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,h=new L,A=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,r),A.subVectors(s,r),h.cross(A),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),A.subVectors(s,r),h.cross(A),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,A=o.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?d=c[g]*o.data.stride+o.offset:d=c[g]*h;for(let u=0;u<h;u++)f[p++]=l[d++]}return new $e(f,h,A)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,A=l.length;h<A;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let A=0,f=l.length;A<f;A++){let d=l[A];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],A=r[l];for(let f=0,d=A.length;f<d;f++)h.push(A[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let A=a[l];this.addGroup(A.start,A.count,A.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hu,this.updateRanges=[],this.version=0,this.uuid=Bs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};Xn=new L,$n=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?dh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Xn.fromBufferAttribute(this,t),Xn.applyMatrix4(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xn.fromBufferAttribute(this,t),Xn.applyNormalMatrix(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xn.fromBufferAttribute(this,t),Xn.transformDirection(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){el("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new $e(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){el("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xu(e,this.data.array)}},hu=new L,Gx=new L,Hx=new He,zi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=hu.subVectors(i,t).cross(Gx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(hu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Hx.getNormalMatrix(e),s=this.coplanarPoint(hu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vx=0,Ei=class extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=qa,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ru,this.blendDst=Bu,this.blendEquation=Or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=C0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kc,this.stencilZFail=Kc,this.stencilZPass=Kc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new zi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ee().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Na=class extends Ei{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ho=new L,ya=new L,_a=new L,Ma=new Ee,Vo=new Ee,O0=new Ge,Rc=new L,Qo=new L,Bc=new L,Dm=new Ee,fu=new Ee,Im=new Ee,rl=class extends en{constructor(e=new Na){if(super(),this.isSprite=!0,this.type="Sprite",wa===void 0){wa=new ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ui(t,5);wa.setIndex([0,1,2,0,2,3]),wa.setAttribute("position",new $n(i,3,0,!1)),wa.setAttribute("uv",new $n(i,2,3,!1))}this.geometry=wa,this.material=e,this.center=new Ee(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ya.setFromMatrixScale(this.matrixWorld),O0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_a.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ya.multiplyScalar(-_a.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Dc(Rc.set(-.5,-.5,0),_a,a,ya,s,r),Dc(Qo.set(.5,-.5,0),_a,a,ya,s,r),Dc(Bc.set(.5,.5,0),_a,a,ya,s,r),Dm.set(0,0),fu.set(1,0),Im.set(1,1);let o=e.ray.intersectTriangle(Rc,Qo,Bc,!1,Ho);if(o===null&&(Dc(Qo.set(-.5,.5,0),_a,a,ya,s,r),fu.set(0,1),o=e.ray.intersectTriangle(Rc,Bc,Qo,!1,Ho),o===null))return;let c=e.ray.origin.distanceTo(Ho);c<e.near||c>e.far||t.push({distance:c,point:Ho.clone(),uv:ws.getInterpolation(Ho,Rc,Qo,Bc,Dm,fu,Im,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};xs=new L,uu=new L,Ic=new L,Lc=new L,Oa=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xs.copy(this.origin).addScaledVector(this.direction,t),xs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){uu.copy(e).add(t).multiplyScalar(.5),Ic.copy(t).sub(e).normalize(),Lc.copy(this.origin).sub(uu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ic),o=Lc.dot(this.direction),c=-Lc.dot(Ic),l=Lc.lengthSq(),h=Math.abs(1-a*a),A,f,d,p;if(h>0)if(A=a*c-o,f=a*o-c,p=r*h,A>=0)if(f>=-p)if(f<=p){let g=1/h;A*=g,f*=g,d=A*(A+a*f+2*o)+f*(a*A+f+2*c)+l}else f=r,A=Math.max(0,-(a*f+o)),d=-A*A+f*(f+2*c)+l;else f=-r,A=Math.max(0,-(a*f+o)),d=-A*A+f*(f+2*c)+l;else f<=-p?(A=Math.max(0,-(-a*r+o)),f=A>0?-r:Math.min(Math.max(-r,-c),r),d=-A*A+f*(f+2*c)+l):f<=p?(A=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(A=Math.max(0,-(a*r+o)),f=A>0?r:Math.min(Math.max(-r,-c),r),d=-A*A+f*(f+2*c)+l);else f=a>0?-r:r,A=Math.max(0,-(a*f+o)),d=-A*A+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,A),s&&s.copy(uu).addScaledVector(Ic,f),d}intersectSphere(e,t){if(e.radius<0)return null;xs.subVectors(e.center,this.origin);let i=xs.dot(this.direction),s=xs.dot(xs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,A=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),A>=0?(o=(e.min.z-f.z)*A,c=(e.max.z-f.z)*A):(o=(e.max.z-f.z)*A,c=(e.min.z-f.z)*A),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,xs)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,A=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,g=t.y-a.y,m=t.z-a.z,u=i.x-a.x,v=i.y-a.y,x=i.z-a.z,y=Math.abs(c),T=Math.abs(l),S=Math.abs(h),b,C,F,_,P,B,k,D,G,V,N,Q;if(y>=T&&y>=S?(F=c,B=A,G=p,Q=u,c>=0?(b=l,C=h,_=f,P=d,k=g,D=m,V=v,N=x):(b=h,C=l,_=d,P=f,k=m,D=g,V=x,N=v)):T>=S?(F=l,B=f,G=g,Q=v,l>=0?(b=h,C=c,_=d,P=A,k=m,D=p,V=x,N=u):(b=c,C=h,_=A,P=d,k=p,D=m,V=u,N=x)):(F=h,B=d,G=m,Q=x,h>=0?(b=c,C=l,_=A,P=f,k=p,D=g,V=u,N=v):(b=l,C=c,_=f,P=A,k=g,D=p,V=v,N=u)),F===0)return null;let H=b/F,j=C/F,$=1/F,ae=_-H*B,Ie=P-j*B,K=k-H*G,le=D-j*G,xe=V-H*Q,Ce=N-j*Q,ce=xe*le-Ce*K,Oe=ae*Ce-Ie*xe,Ot=K*Ie-le*ae;if(s){if(ce<0||Oe<0||Ot<0)return null}else if((ce<0||Oe<0||Ot<0)&&(ce>0||Oe>0||Ot>0))return null;let we=ce+Oe+Ot;if(we===0)return null;let Ue=$*(ce*B+Oe*G+Ot*Q);return(we>0?Ue<0:Ue>0)?null:this.at(Ue/we,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xt=class extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lm=new Ge,Ir=new Oa,Fc=new jn,Fm=new L,kc=new L,Uc=new L,Nc=new L,du=new L,Oc=new L,km=new L,zc=new L,De=class extends en{constructor(e=new ot,t=new xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Oc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],A=r[c];h!==0&&(du.fromBufferAttribute(A,e),a?Oc.addScaledVector(du,h):Oc.addScaledVector(du.sub(t),h))}t.add(Oc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fc.copy(i.boundingSphere),Fc.applyMatrix4(r),Ir.copy(e.ray).recast(e.near),!(Fc.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(Fc,Fm)===null||Ir.origin.distanceToSquared(Fm)>(e.far-e.near)**2))&&(Lm.copy(r).invert(),Ir.copy(e.ray).applyMatrix4(Lm),!(i.boundingBox!==null&&Ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ir)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,A=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){let m=f[p],u=a[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,T=x;y<T;y+=3){let S=o.getX(y),b=o.getX(y+1),C=o.getX(y+2);s=Gc(this,u,e,i,l,h,A,S,b,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let m=p,u=g;m<u;m+=3){let v=o.getX(m),x=o.getX(m+1),y=o.getX(m+2);s=Gc(this,a,e,i,l,h,A,v,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){let m=f[p],u=a[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,T=x;y<T;y+=3){let S=y,b=y+1,C=y+2;s=Gc(this,u,e,i,l,h,A,S,b,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=p,u=g;m<u;m+=3){let v=m,x=m+1,y=m+2;s=Gc(this,a,e,i,l,h,A,v,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};Wo=new at,Um=new at,Nm=new at,Wx=new at,Om=new Ge,Hc=new L,pu=new jn,zm=new Ge,mu=new Oa,al=class extends De{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vu,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Hc),this.boundingBox.expandByPoint(Hc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Hc),this.boundingSphere.expandByPoint(Hc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pu.copy(this.boundingSphere),pu.applyMatrix4(s),e.ray.intersectsSphere(pu)!==!1&&(zm.copy(s).invert(),mu.copy(e.ray).applyMatrix4(zm),!(this.boundingBox!==null&&mu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,mu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===M0?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Um.fromBufferAttribute(s.attributes.skinIndex,e),Nm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Wo.copy(t),t.set(0,0,0,0)):(Wo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Wo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Nm.getComponent(r);if(a!==0){let o=Um.getComponent(r);Om.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Wx.copy(Wo).applyMatrix4(Om),a)}}return t.isVector4&&(t.w=Wo.w),t.applyMatrix4(this.bindMatrixInverse)}},za=class extends en{constructor(){super(),this.isBone=!0,this.type="Bone"}},tr=class extends on{constructor(e=null,t=1,i=1,s,r,a,o,c,l=_n,h=_n,A,f){super(null,a,o,c,l,h,s,r,A,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gm=new Ge,qx=new Ge,ol=class n{constructor(e=[],t=[]){this.uuid=Bs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ge;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:qx;Gm.multiplyMatrices(o,t[r]),Gm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new tr(t,e,e,ni,mi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(ke("Skeleton: No bone found with UUID:",r),a=new za),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Ms=class extends $e{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Sa=new Ge,Hm=new Ge,Vc=[],Vm=new Gi,Xx=new Ge,qo=new De,Xo=new jn,Ga=class extends De{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ms(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Xx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Sa),Vm.copy(e.boundingBox).applyMatrix4(Sa),this.boundingBox.union(Vm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Sa),Xo.copy(e.boundingSphere).applyMatrix4(Sa),this.boundingSphere.union(Xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(qo.geometry=this.geometry,qo.material=this.material,qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(i),e.ray.intersectsSphere(Xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sa),Hm.multiplyMatrices(i,Sa),qo.matrixWorld=Hm,qo.raycast(e,Vc);for(let a=0,o=Vc.length;a<o;a++){let c=Vc[a];c.instanceId=r,c.object=this,t.push(c)}Vc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new tr(new Float32Array(s*this.count),s,this.count,LA,mi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Lr=new jn,Yx=new Ee(.5,.5),Qc=new L,nr=class{constructor(e=new zi,t=new zi,i=new zi,s=new zi,r=new zi,a=new zi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],A=r[5],f=r[6],d=r[7],p=r[8],g=r[9],m=r[10],u=r[11],v=r[12],x=r[13],y=r[14],T=r[15];if(s[0].setComponents(l-a,d-h,u-p,T-v).normalize(),s[1].setComponents(l+a,d+h,u+p,T+v).normalize(),s[2].setComponents(l+o,d+A,u+g,T+x).normalize(),s[3].setComponents(l-o,d-A,u-g,T-x).normalize(),i)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,d-f,u-m,T-y).normalize();else if(s[4].setComponents(l-c,d-f,u-m,T-y).normalize(),t===Mi)s[5].setComponents(l+c,d+f,u+m,T+y).normalize();else if(t===Da)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(e){Lr.center.set(0,0,0);let t=Yx.distanceTo(e.center);return Lr.radius=.7071067811865476+t,Lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Qc.x=s.normal.x>0?e.max.x:e.min.x,Qc.y=s.normal.y>0?e.max.y:e.min.y,Qc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qm=new Ge,hA=class n{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Qm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new nr),i[s].setFromProjectionMatrix(Qm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new nr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},fA=class extends Ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wm=new Ge,_u=new Oa,Wc=new jn,qc=new L,ll=class extends en{constructor(e=new ot,t=new fA){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wc.copy(i.boundingSphere),Wc.applyMatrix4(s),Wc.radius+=r,e.ray.intersectsSphere(Wc)===!1)return;Wm.copy(s).invert(),_u.copy(e.ray).applyMatrix4(Wm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,A=i.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=f,g=d;p<g;p++){let m=l.getX(p);qc.fromBufferAttribute(A,m),qm(qc,m,c,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(A.count,a.start+a.count);for(let p=f,g=d;p<g;p++)qc.fromBufferAttribute(A,p),qm(qc,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};cl=class extends on{constructor(e=[],t=Gr,i,s,r,a,o,c,l,h){super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ei=class extends on{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ss=class extends on{constructor(e,t,i=Qi,s,r,a,o=_n,c=_n,l,h=_s,A=1){if(h!==_s&&h!==Ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:A};super(f,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ka(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Al=class extends Ss{constructor(e,t=Qi,i=Gr,s,r,a=_n,o=_n,c,l=_s){let h={width:e,height:e,depth:1},A=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,c,l),this.image=A,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},hl=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Es=class n extends ot{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],A=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(A,2));function p(g,m,u,v,x,y,T,S,b,C,F){let _=y/b,P=T/C,B=y/2,k=T/2,D=S/2,G=b+1,V=C+1,N=0,Q=0,H=new L;for(let j=0;j<V;j++){let $=j*P-k;for(let ae=0;ae<G;ae++){let Ie=ae*_-B;H[g]=Ie*v,H[m]=$*x,H[u]=D,l.push(H.x,H.y,H.z),H[g]=0,H[m]=0,H[u]=S>0?1:-1,h.push(H.x,H.y,H.z),A.push(ae/b),A.push(1-j/C),N+=1}}for(let j=0;j<C;j++)for(let $=0;$<b;$++){let ae=f+$+G*j,Ie=f+$+G*(j+1),K=f+($+1)+G*(j+1),le=f+($+1)+G*j;c.push(ae,Ie,le),c.push(Ie,K,le),Q+=6}o.addGroup(d,Q,F),d+=Q,f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},fl=class n extends ot{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,A=Math.PI/2*e,f=t,d=2*A+f,p=i*2+r,g=s+1,m=new L,u=new L;for(let v=0;v<=p;v++){let x=0,y=0,T=0,S=0;if(v<=i){let F=v/i,_=F*Math.PI/2;y=-h-e*Math.cos(_),T=e*Math.sin(_),S=-e*Math.cos(_),x=F*A}else if(v<=i+r){let F=(v-i)/r;y=-h+F*t,T=e,S=0,x=A+F*f}else{let F=(v-i-r)/i,_=F*Math.PI/2;y=h+e*Math.sin(_),T=e*Math.cos(_),S=e*Math.sin(_),x=A+f+F*A}let b=Math.max(0,Math.min(1,x/d)),C=0;v===0?C=.5/s:v===p&&(C=-.5/s);for(let F=0;F<=s;F++){let _=F/s,P=_*Math.PI*2,B=Math.sin(P),k=Math.cos(P);u.x=-T*k,u.y=y,u.z=T*B,o.push(u.x,u.y,u.z),m.set(-T*k,S,T*B),m.normalize(),c.push(m.x,m.y,m.z),l.push(_+C,b)}if(v>0){let F=(v-1)*g;for(let _=0;_<s;_++){let P=F+_,B=F+_+1,k=v*g+_,D=v*g+_+1;a.push(P,B,k),a.push(B,D,k)}}}this.setIndex(a),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},kr=class n extends ot{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new L,h=new Ee;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let A=0,f=3;A<=t;A++,f+=3){let d=i+A/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let A=1;A<=t;A++)r.push(A,A+1,0);this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ti=class n extends ot{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],A=[],f=[],d=[],p=0,g=[],m=i/2,u=0;v(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new tt(A,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(d,2));function v(){let y=new L,T=new L,S=0,b=(t-e)/i;for(let C=0;C<=r;C++){let F=[],_=C/r,P=_*(t-e)+e;for(let B=0;B<=s;B++){let k=B/s,D=k*c+o,G=Math.sin(D),V=Math.cos(D);T.x=P*G,T.y=-_*i+m,T.z=P*V,A.push(T.x,T.y,T.z),y.set(G,b,V).normalize(),f.push(y.x,y.y,y.z),d.push(k,1-_),F.push(p++)}g.push(F)}for(let C=0;C<s;C++)for(let F=0;F<r;F++){let _=g[F][C],P=g[F+1][C],B=g[F+1][C+1],k=g[F][C+1];(e>0||F!==0)&&(h.push(_,P,k),S+=3),(t>0||F!==r-1)&&(h.push(P,B,k),S+=3)}l.addGroup(u,S,0),u+=S}function x(y){let T=p,S=new Ee,b=new L,C=0,F=y===!0?e:t,_=y===!0?1:-1;for(let B=1;B<=s;B++)A.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),p++;let P=p;for(let B=0;B<=s;B++){let D=B/s*c+o,G=Math.cos(D),V=Math.sin(D);b.x=F*V,b.y=m*_,b.z=F*G,A.push(b.x,b.y,b.z),f.push(0,_,0),S.x=G*.5+.5,S.y=V*.5*_+.5,d.push(S.x,S.y),p++}for(let B=0;B<s;B++){let k=T+B,D=P+B;y===!0?h.push(D,D+1,k):h.push(D+1,D,k),C+=3}l.addGroup(u,C,y===!0?1:2),u+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ir=class n extends ti{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ft=class n extends ot{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,A=e/o,f=t/c,d=[],p=[],g=[],m=[];for(let u=0;u<h;u++){let v=u*f-a;for(let x=0;x<l;x++){let y=x*A-r;p.push(y,-v,0),g.push(0,0,1),m.push(x/o),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let v=0;v<o;v++){let x=v+l*u,y=v+l*(u+1),T=v+1+l*(u+1),S=v+1+l*u;d.push(x,y,S),d.push(y,T,S)}this.setIndex(d),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(g,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ul=class n extends ot{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],A=e,f=(t-e)/s,d=new L,p=new Ee;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){let u=r+m/i*a;d.x=A*Math.cos(u),d.y=A*Math.sin(u),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}A+=f}for(let g=0;g<s;g++){let m=g*(i+1);for(let u=0;u<i;u++){let v=u+m,x=v,y=v+i+1,T=v+i+2,S=v+1;o.push(x,y,S),o.push(y,T,S)}}this.setIndex(o),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},di=class n extends ot{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],A=new L,f=new L,d=[],p=[],g=[],m=[];for(let u=0;u<=i;u++){let v=[],x=u/i,y=a+x*o,T=e*Math.cos(y),S=Math.sqrt(e*e-T*T),b=0;u===0&&a===0?b=.5/t:u===i&&c===Math.PI&&(b=-.5/t);for(let C=0;C<=t;C++){let F=C/t,_=s+F*r;A.x=-S*Math.cos(_),A.y=T,A.z=S*Math.sin(_),p.push(A.x,A.y,A.z),f.copy(A).normalize(),g.push(f.x,f.y,f.z),m.push(F+b,1-x),v.push(l++)}h.push(v)}for(let u=0;u<i;u++)for(let v=0;v<t;v++){let x=h[u][v+1],y=h[u][v],T=h[u+1][v],S=h[u+1][v+1];(u!==0||a>0)&&d.push(x,y,S),(u!==i-1||c<Math.PI)&&d.push(y,T,S)}this.setIndex(d),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(g,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Hi=class n extends ot{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],A=[],f=new L,d=new L,p=new L;for(let g=0;g<=i;g++){let m=a+g/i*o;for(let u=0;u<=s;u++){let v=u/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),A.push(u/s),A.push(g/i)}}for(let g=1;g<=i;g++)for(let m=1;m<=s;m++){let u=(s+1)*g+m-1,v=(s+1)*(g-1)+m-1,x=(s+1)*(g-1)+m,y=(s+1)*g+m;c.push(u,v,y),c.push(v,x,y)}this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};Ds={clone:Vr,merge:Nn},Jx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jx,this.fragmentShader=Kx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vr(e.uniforms),this.uniformsGroups=jx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new _e().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new at().fromArray(s.value);break;case"m3":this.uniforms[i].value=new He().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ge().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ha=class extends _t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qt=class extends Ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dl=class extends Ei{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new _e(16777215),this.specular=new _e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=xl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ts=class extends Ei{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=xl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uA=class extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=E0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dA=class extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};sr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pA=class extends sr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wu:r=e,o=2*t-i;break;case yu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case wu:a=e,c=2*i-t;break;case yu:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,A=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),g=p*p,m=g*p,u=-f*m+2*f*g-f*p,v=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*p+1,x=(-1-d)*m+(1.5+d)*g+.5*p,y=d*m-d*g;for(let T=0;T!==o;++T)r[T]=u*a[h+T]+v*a[l+T]+x*a[c+T]+y*a[A+T];return r}},mA=class extends sr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),A=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*A+a[c+f]*h;return r}},gA=class extends sr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vA=class extends sr{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,A=this.outTangents;if(!h||!A){let p=(i-t)/(s-t),g=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*g+a[c+m]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let g=a[l+p],m=a[c+p],u=d*f+p*2,v=A[u],x=A[u+1],y=e*f+p*2,T=h[y],S=h[y+1],b=$x(i,t,v,T,s);r[p]=z0(b,g,x,S,m)}return r}};pi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ea(t,this.TimeBufferType),this.values=Ea(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ea(e.times,Array),values:Ea(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Xc(e.settings)&&(i.settings={inTangents:Ea(e.settings.inTangents,Array),outTangents:Ea(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new gA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vA(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ko:t=this.InterpolantFactoryMethodDiscrete;break;case oA:t=this.InterpolantFactoryMethodLinear;break;case Jc:t=this.InterpolantFactoryMethodSmooth;break;case bu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ke("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return oA;case this.InterpolantFactoryMethodSmooth:return Jc;case this.InterpolantFactoryMethodBezier:return bu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Xc(this.settings)&&(Ym(this.settings.inTangents,e),Ym(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Xc(this.settings)&&(jm(this.settings.inTangents,e),jm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){ze("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ze("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&fx(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ze("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Jc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let A=o*i,f=A-i,d=A+i;for(let p=0;p!==i;++p){let g=t[A+p];if(g!==t[f+p]||g!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let A=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[A+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=oA;rr=class extends pi{constructor(e,t,i){super(e,t,i)}};rr.prototype.ValueTypeName="bool";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=Ko;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;bA=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}};bA.prototype.ValueTypeName="color";xA=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}};xA.prototype.ValueTypeName="number";wA=class extends sr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)kn.slerpFlat(r,0,a,l-o,a,l,c);return r}},pl=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new wA(this.times,this.values,this.getValueSize(),e)}};pl.prototype.ValueTypeName="quaternion";pl.prototype.InterpolantFactoryMethodSmooth=void 0;ar=class extends pi{constructor(e,t,i){super(e,t,i)}};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Ko;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;yA=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}};yA.prototype.ValueTypeName="vector";Zc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Jm(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Jm(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};_A=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,A){return l.push(h,A),this},this.removeHandler=function(h){let A=l.indexOf(h);return A!==-1&&l.splice(A,2),this},this.getHandler=function(h){for(let A=0,f=l.length;A<f;A+=2){let d=l[A],p=l[A+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},G0=new _A,Va=class{constructor(e){this.manager=e!==void 0?e:G0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Va.DEFAULT_MATERIAL_NAME="__DEFAULT";Ta=new WeakMap,MA=class extends Va{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Zc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let A=Ta.get(a);A===void 0&&(A=[],Ta.set(a,A)),A.push({onLoad:t,onError:s})}return a}let o=Ia("img");function c(){h(),t&&t(this);let A=Ta.get(this)||[];for(let f=0;f<A.length;f++){let d=A[f];d.onLoad&&d.onLoad(this)}Ta.delete(this),r.manager.itemEnd(e)}function l(A){h(),s&&s(A),Zc.remove(`image:${e}`);let f=Ta.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(A)}Ta.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Zc.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},ns=class extends Va{constructor(e){super(e)}load(e,t,i,s){let r=new on,a=new MA(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},ml=class extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ts=class extends ml{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gu=new Ge,Km=new L,Zm=new L,SA=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Km.setFromMatrixPosition(e.matrixWorld),t.position.copy(Km),Zm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){gu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(gu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Da||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yc=new L,jc=new kn,$i=new L,gl=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yc,jc,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yc,jc,$i.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Yc,jc,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yc,jc,$i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},er=new L,$m=new Ee,e0=new Ee,yn=class extends gl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(er.x,er.y).multiplyScalar(-e/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(er.x,er.y).multiplyScalar(-e/er.z)}getViewSize(e,t){return this.getViewBounds(e,$m,e0),t.subVectors(e0,$m)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ur=class extends gl{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mu=class extends SA{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ti=class extends ml{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Mu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vl=class extends ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ca=-90,Pa=1,Qa=class extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Ca,Pa,e,t);s.layers=this.layers,this.add(s);let r=new yn(Ca,Pa,e,t);r.layers=this.layers,this.add(r);let a=new yn(Ca,Pa,e,t);a.layers=this.layers,this.add(a);let o=new yn(Ca,Pa,e,t);o.layers=this.layers,this.add(o);let c=new yn(Ca,Pa,e,t);c.layers=this.layers,this.add(c);let l=new yn(Ca,Pa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Da)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,A=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(A,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},EA=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},bl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=e1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};ju="\\[\\]\\.:\\/",t1=new RegExp("["+ju+"]","g"),Ju="[^"+ju+"]",n1="[^"+ju.replace("\\.","")+"]",i1=/((?:WC+[\/:])*)/.source.replace("WC",Ju),s1=/(WCOD+)?/.source.replace("WCOD",n1),r1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ju),a1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ju),o1=new RegExp("^"+i1+s1+r1+a1+"$"),l1=["material","materials","bones","map"],Su=class{constructor(e,t,i){let s=i||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},It=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(t1,"")}static parseTrackName(e){let t=o1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);l1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Su;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];GE=new Float32Array(1),nd=class nd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};nd.prototype.isMatrix2=!0;Eu=nd;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function cg(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function p1(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,A=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:A}}function i(o,c,l){let h=c.array,A=c.updateRanges;if(n.bindBuffer(l,o),A.length===0)n.bufferSubData(l,0,h);else{A.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<A.length;d++){let p=A[f],g=A[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,A[f]=g)}A.length=f+1;for(let d=0,p=A.length;d<p;d++){let g=A[d];n.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}function Jy(n,e,t,i,s,r){let a=new _e(0),o=s===!0?0:1,c,l,h=null,A=0,f=null;function d(v){let x=v.isScene===!0?v.background:null;if(x&&x.isTexture){let y=v.backgroundBlurriness>0;x=e.get(x,y)}return x}function p(v){let x=!1,y=d(v);y===null?m(a,o):y&&y.isColor&&(m(y,1),x=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,x){let y=d(x);y&&y.isCubeTexture?(l===void 0&&(l=new De(new Es(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:Vr(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(jy.makeRotationFromEuler(x.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ag),l.material.toneMapped=nt.getTransfer(y.colorSpace)!==dt,(h!==y||A!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,A=y.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new De(new Ft(2,2),new _t({name:"BackgroundMaterial",uniforms:Vr(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=nt.getTransfer(y.colorSpace)!==dt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||A!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,A=y.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,x){v.getRGB(mh,Yu(n)),t.buffers.color.setClear(mh.r,mh.g,mh.b,x,r)}function u(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),o=x,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:g,dispose:u}}function Ky(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(P,B,k,D,G){let V=!1,N=A(P,D,k,B);r!==N&&(r=N,l(r.object)),V=d(P,D,k,G),V&&p(P,D,k,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(P,B,k,D),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function A(P,B,k,D){let G=D.wireframe===!0,V=i[B.id];V===void 0&&(V={},i[B.id]=V);let N=P.isInstancedMesh===!0?P.id:0,Q=V[N];Q===void 0&&(Q={},V[N]=Q);let H=Q[k.id];H===void 0&&(H={},Q[k.id]=H);let j=H[G];return j===void 0&&(j=f(c()),H[G]=j),j}function f(P){let B=[],k=[],D=[];for(let G=0;G<t;G++)B[G]=0,k[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:k,attributeDivisors:D,object:P,attributes:{},index:null}}function d(P,B,k,D){let G=r.attributes,V=B.attributes,N=0,Q=k.getAttributes();for(let H in Q)if(Q[H].location>=0){let $=G[H],ae=V[H];if(ae===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(ae=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(ae=P.instanceColor)),$===void 0||$.attribute!==ae||ae&&$.data!==ae.data)return!0;N++}return r.attributesNum!==N||r.index!==D}function p(P,B,k,D){let G={},V=B.attributes,N=0,Q=k.getAttributes();for(let H in Q)if(Q[H].location>=0){let $=V[H];$===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&($=P.instanceColor));let ae={};ae.attribute=$,$&&$.data&&(ae.data=$.data),G[H]=ae,N++}r.attributes=G,r.attributesNum=N,r.index=D}function g(){let P=r.newAttributes;for(let B=0,k=P.length;B<k;B++)P[B]=0}function m(P){u(P,0)}function u(P,B){let k=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;k[P]=1,D[P]===0&&(n.enableVertexAttribArray(P),D[P]=1),G[P]!==B&&(n.vertexAttribDivisor(P,B),G[P]=B)}function v(){let P=r.newAttributes,B=r.enabledAttributes;for(let k=0,D=B.length;k<D;k++)B[k]!==P[k]&&(n.disableVertexAttribArray(k),B[k]=0)}function x(P,B,k,D,G,V,N){N===!0?n.vertexAttribIPointer(P,B,k,G,V):n.vertexAttribPointer(P,B,k,D,G,V)}function y(P,B,k,D){g();let G=D.attributes,V=k.getAttributes(),N=B.defaultAttributeValues;for(let Q in V){let H=V[Q];if(H.location>=0){let j=G[Q];if(j===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){let $=j.normalized,ae=j.itemSize,Ie=e.get(j);if(Ie===void 0)continue;let K=Ie.buffer,le=Ie.type,xe=Ie.bytesPerElement,Ce=le===n.INT||le===n.UNSIGNED_INT||j.gpuType===BA;if(j.isInterleavedBufferAttribute){let ce=j.data,Oe=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,Ot=j.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let we=0;we<H.locationSize;we++)u(H.location+we,ce.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let we=0;we<H.locationSize;we++)m(H.location+we);n.bindBuffer(n.ARRAY_BUFFER,K);for(let we=0;we<H.locationSize;we++)x(H.location+we,ae/H.locationSize,le,$,Oe*xe,(Ot+ae/H.locationSize*we)*xe,Ce)}else{if(j.isInstancedBufferAttribute){for(let ce=0;ce<H.locationSize;ce++)u(H.location+ce,j.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ce=0;ce<H.locationSize;ce++)m(H.location+ce);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ce=0;ce<H.locationSize;ce++)x(H.location+ce,ae/H.locationSize,le,$,ae*xe,ae/H.locationSize*ce*xe,Ce)}}else if(N!==void 0){let $=N[Q];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(H.location,$);break;case 3:n.vertexAttrib3fv(H.location,$);break;case 4:n.vertexAttrib4fv(H.location,$);break;default:n.vertexAttrib1fv(H.location,$)}}}}v()}function T(){F();for(let P in i){let B=i[P];for(let k in B){let D=B[k];for(let G in D){let V=D[G];for(let N in V)h(V[N].object),delete V[N];delete D[G]}}delete i[P]}}function S(P){if(i[P.id]===void 0)return;let B=i[P.id];for(let k in B){let D=B[k];for(let G in D){let V=D[G];for(let N in V)h(V[N].object),delete V[N];delete D[G]}}delete i[P.id]}function b(P){for(let B in i){let k=i[B];for(let D in k){let G=k[D];if(G[P.id]===void 0)continue;let V=G[P.id];for(let N in V)h(V[N].object),delete V[N];delete G[P.id]}}}function C(P){for(let B in i){let k=i[B],D=P.isInstancedMesh===!0?P.id:0,G=k[D];if(G!==void 0){for(let V in G){let N=G[V];for(let Q in N)h(N[Q].object),delete N[Q];delete G[V]}delete k[D],Object.keys(k).length===0&&delete i[B]}}}function F(){_(),a=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:C,releaseStatesOfProgram:b,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function Zy(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $y(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==ni&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let C=b===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Un&&b!==mi&&!C&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let A=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&A===!1;t.reversedDepthBuffer===!0&&A===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&A===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:A,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:y,maxSamples:T,samples:S}}function e_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new zi,o=new He,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(A,f){let d=A.length!==0||f||i!==0||s;return s=f,i=A.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(A,f){t=h(A,f,0)},this.setState=function(A,f,d){let p=A.clippingPlanes,g=A.clipIntersection,m=A.clipShadows,u=n.get(A);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let v=r?0:i,x=v*4,y=u.clippingState||null;c.value=y,y=h(p,f,x,d);for(let T=0;T!==x;++T)y[T]=t[T];u.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(A,f,d,p){let g=A!==null?A.length:0,m=null;if(g!==0){if(m=c.value,p!==!0||m===null){let u=d+g*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<u)&&(m=new Float32Array(u));for(let x=0,y=d;x!==g;++x,y+=4)a.copy(A[x]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function V0(n,e,t){return new kl(n,{minFilter:Jn,generateMipmaps:e,type:un,colorSpace:Zo,depthBuffer:t})}function Ul(n,e,t){return new _t({name:n,uniforms:e,vertexShader:We.cube_vert,fragmentShader:t,side:fn,blending:Cs,depthTest:!1,depthWrite:!1})}function a_(){return Ul("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hg}u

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
	`)}function o_(){return Ul("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fg}},`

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
	`)}function l_(){return Ul("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${n_}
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
	`)}function Q0(){return Ul("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function W0(){return Ul("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function c_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===CA||d===PA)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let g=new kl(p.height);return g.fromEquirectangularTexture(n,f),e.set(f,g),f.addEventListener("dispose",l),o(g.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===CA||d===PA,g=d===Gr||d===Xa;if(p||g){let m=t.get(f),u=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==u)return i===null&&(i=new lr(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||g&&v&&c(v)?(i===null&&(i=new lr(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===CA?f.mapping=Gr:d===PA&&(f.mapping=Xa),f}function c(f){let d=0,p=6;for(let g=0;g<p;g++)f[g]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function A(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:A}}function A_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Yo("WebGLRenderer: "+i+" extension not supported."),s}}}function h_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let g=r.get(p);g&&(e.remove(g),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function h(p){let g=p.attributes;for(let m in g)e.update(g[m],n.ARRAY_BUFFER)}function A(p){let g=p.index,m=p.attributes.position,u=0;if(m===void 0)return;let v=g!==null?g.array.length:m.array.length/3-1,x=m.count>=65535?sl:il,y=new x(Math.ceil(v/3)*6,1),T=y.array;if(g!==null){let b=g.array;u=g.version;for(let C=0,F=0;C<v;C+=3){let _=b[C+0],P=b[C+1],B=b[C+2];T[F++]=_,T[F++]=P,T[F++]=P,T[F++]=B,T[F++]=B,T[F++]=_}}else{u=m.version;for(let b=0,C=0;b<v;b+=3){let F=b+0,_=b+1,P=b+2;T[C++]=F,T[C++]=_,T[C++]=_,T[C++]=P,T[C++]=P,T[C++]=F}}y.version=u;let S=r.get(p);S&&e.remove(S),r.set(p,y)}function f(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&A(p)}else A(p);return r.get(p)}function d(){for(let p in s){let g=s[p].deref();g!==void 0&&c(g)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function f_(n,e,t){let i;function s(A){i=A}let r,a;function o(A){r=A.type,a=A.bytesPerElement}function c(A,f){n.drawElements(i,f,r,A*a),t.update(f,i,1)}function l(A,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,A*a,d),t.update(f,i,d))}function h(A,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,A,0,d);let g=0;for(let m=0;m<d;m++)g+=f[m];t.update(g,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function u_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function d_(n,e,t){let i=new WeakMap,s=new at;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,A=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==A){let F=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),g===!0&&(x=3);let y=o.attributes.position.count*x,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*T*4*A),b=new Fr(S,y,T,A);b.type=mi,b.needsUpdate=!0;let C=x*4;for(let _=0;_<A;_++){let P=m[_],B=u[_],k=v[_],D=y*T*4*_;for(let G=0;G<P.count;G++){let V=G*C;d===!0&&(s.fromBufferAttribute(P,G),S[D+V+0]=s.x,S[D+V+1]=s.y,S[D+V+2]=s.z,S[D+V+3]=0),p===!0&&(s.fromBufferAttribute(B,G),S[D+V+4]=s.x,S[D+V+5]=s.y,S[D+V+6]=s.z,S[D+V+7]=0),g===!0&&(s.fromBufferAttribute(k,G),S[D+V+8]=s.x,S[D+V+9]=s.y,S[D+V+10]=s.z,S[D+V+11]=k.itemSize===4?s.w:1)}}f={count:A,texture:b,size:new Ee(y,T)},i.set(o,f),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function p_(n,e,t,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,A=l.geometry,f=e.get(l,A);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}function g_(n,e,t,i,s,r){let a=new $t(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new ot;h.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new tt([0,2,0,0,2,0],2));let A=new Ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new De(h,A),d=new Ur(-1,1,1,-1,0,1),p=null,g=null,m=!1,u,v=null,x=[],y=!1;this.setSize=function(T,S){a.setSize(T,S),o!==null&&o.setSize(T,S),c!==null&&c.setSize(T,S);for(let b=0;b<x.length;b++){let C=x[b];C.setSize&&C.setSize(T,S)}},this.setEffects=function(T){x=T,y=x.length>0&&x[0].isRenderPass===!0;let S=a.width,b=a.height;x.length>0&&o===null&&(o=new $t(S,b,{type:un,depthBuffer:!1,stencilBuffer:!1}),c=new $t(S,b,{type:un,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&x.some(F=>F.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new Ss(S,b),r===!0&&(l.format=Ps,l.type=Hr)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let F=0;F<x.length;F++){let _=x[F];_.setSize&&_.setSize(S,b),C&&_.needsDepthTexture===!0&&_.setDepthTexture&&_.setDepthTexture(l)}},this.begin=function(T,S){if(m||T.toneMapping===ss&&x.length===0)return!1;if(v=S,S!==null){let b=S.width,C=S.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return y===!1&&T.setRenderTarget(a),u=T.toneMapping,T.toneMapping=ss,!0},this.hasRenderPass=function(){return y},this.end=function(T,S){T.toneMapping=u,m=!0;let b=a,C=o;for(let F=0;F<x.length;F++){let _=x[F];_.enabled!==!1&&(_.render(T,C,b,S),_.needsSwap!==!1&&(b=C,C=C===o?c:o))}if(p!==T.outputColorSpace||g!==T.toneMapping){p=T.outputColorSpace,g=T.toneMapping,A.defines={},nt.getTransfer(p)===dt&&(A.defines.SRGB_TRANSFER="");let F=m_[g];F&&(A.defines[F]=""),A.needsUpdate=!0}A.uniforms.tDiffuse.value=b.texture,T.setRenderTarget(v),T.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),A.dispose()}}function Ka(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=q0[s];if(r===void 0&&(r=new Float32Array(s),q0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function pn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bh(n,e){let t=X0[e];t===void 0&&(t=new Int32Array(e),X0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function v_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function b_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2fv(this.addr,e),pn(t,e)}}function x_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;n.uniform3fv(this.addr,e),pn(t,e)}}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4fv(this.addr,e),pn(t,e)}}function y_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;J0.set(i),n.uniformMatrix2fv(this.addr,!1,J0),pn(t,i)}}function __(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;j0.set(i),n.uniformMatrix3fv(this.addr,!1,j0),pn(t,i)}}function M_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;Y0.set(i),n.uniformMatrix4fv(this.addr,!1,Y0),pn(t,i)}}function S_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2iv(this.addr,e),pn(t,e)}}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3iv(this.addr,e),pn(t,e)}}function C_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4iv(this.addr,e),pn(t,e)}}function P_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2uiv(this.addr,e),pn(t,e)}}function B_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3uiv(this.addr,e),pn(t,e)}}function D_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4uiv(this.addr,e),pn(t,e)}}function xh(n){return n.version===0&&(n.compareFunction=Gu,n.needsUpdate=!0),n}function I_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=xh(dg):r=ug,t.setTexture2D(e||r,s)}function L_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||gg,s)}function F_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=xh(pg):r=vg,t.setTextureCube(e||r,s)}function k_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||mg,s)}function U_(n){switch(n){case 5126:return v_;case 35664:return b_;case 35665:return x_;case 35666:return w_;case 35674:return y_;case 35675:return __;case 35676:return M_;case 5124:case 35670:return S_;case 35667:case 35671:return E_;case 35668:case 35672:return T_;case 35669:case 35673:return C_;case 5125:return P_;case 36294:return R_;case 36295:return B_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return k_}}function N_(n,e){n.uniform1fv(this.addr,e)}function O_(n,e){let t=Ka(e,this.size,2);n.uniform2fv(this.addr,t)}function z_(n,e){let t=Ka(e,this.size,3);n.uniform3fv(this.addr,t)}function G_(n,e){let t=Ka(e,this.size,4);n.uniform4fv(this.addr,t)}function H_(n,e){let t=Ka(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function V_(n,e){let t=Ka(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Q_(n,e){let t=Ka(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function W_(n,e){n.uniform1iv(this.addr,e)}function q_(n,e){n.uniform2iv(this.addr,e)}function X_(n,e){n.uniform3iv(this.addr,e)}function Y_(n,e){n.uniform4iv(this.addr,e)}function j_(n,e){n.uniform1uiv(this.addr,e)}function J_(n,e){n.uniform2uiv(this.addr,e)}function K_(n,e){n.uniform3uiv(this.addr,e)}function Z_(n,e){n.uniform4uiv(this.addr,e)}function $_(n,e,t){let i=this.cache,s=e.length,r=bh(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=xh(dg):a=ug;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function eM(n,e,t){let i=this.cache,s=e.length,r=bh(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gg,r[a])}function tM(n,e,t){let i=this.cache,s=e.length,r=bh(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=xh(pg):a=vg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function nM(n,e,t){let i=this.cache,s=e.length,r=bh(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||mg,r[a])}function iM(n){switch(n){case 5126:return N_;case 35664:return O_;case 35665:return z_;case 35666:return G_;case 35674:return H_;case 35675:return V_;case 35676:return Q_;case 5124:case 35670:return W_;case 35667:case 35671:return q_;case 35668:case 35672:return X_;case 35669:case 35673:return Y_;case 5125:return j_;case 36294:return J_;case 36295:return K_;case 36296:return Z_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return eM;case 35680:case 36300:case 36308:case 36293:return tM;case 36289:case 36303:case 36311:case 36292:return nM}}function K0(n,e){n.seq.push(e),n.map[e.id]=e}function sM(n,e,t){let i=n.name,s=i.length;for(sd.lastIndex=0;;){let r=sd.exec(i),a=sd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){K0(t,l===void 0?new ad(o,n,e):new od(o,n,e));break}else{let A=t.map[o];A===void 0&&(A=new ld(o),K0(t,A)),t=A}}}function Z0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function oM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function lM(n){nt._getMatrix($0,nt.workingColorSpace,n);let e=`mat3( ${$0.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case $o:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function eg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+oM(n.getShaderSource(e),o)}else return r}function cM(n,e){let t=lM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function hM(n,e){let t=AM[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function fM(){nt.getLuminanceCoefficients(gh);let n=gh.x.toFixed(4),e=gh.y.toFixed(4),t=gh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fl).join(`
`)}function dM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function pM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Fl(n){return n!==""}function tg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ng(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function cd(n){return n.replace(mM,gM)}function gM(n,e){let t=We[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cd(t)}function ig(n){return n.replace(vM,bM)}function bM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function wM(n){return xM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function _M(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":yM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function SM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":MM[n.combine]||"ENVMAP_BLENDING_NONE"}function EM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=wM(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_M(t),A=SM(t),f=uM(t),d=dM(r),p=s.createProgram(),g,m,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Fl).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Fl).join(`
`),m.length>0&&(m+=`
`)):(g=[sg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fl).join(`
`),m=[sg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+A:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ss?"#define TONE_MAPPING":"",t.toneMapping!==ss?We.tonemapping_pars_fragment:"",t.toneMapping!==ss?hM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,cM("linearToOutputTexel",t.outputColorSpace),fM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fl).join(`
`)),a=cd(a),a=tg(a,t),a=ng(a,t),o=cd(o),o=tg(o,t),o=ng(o,t),a=ig(a),o=ig(o),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=u+g+a,x=u+m+o,y=Z0(s,s.VERTEX_SHADER,v),T=Z0(s,s.FRAGMENT_SHADER,x);s.attachShader(p,y),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(_){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(T)||"",D=P.trim(),G=B.trim(),V=k.trim(),N=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,T);else{let H=eg(s,y,"vertex"),j=eg(s,T,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+D+`
`+H+`
`+j)}else D!==""?ke("WebGLProgram: Program Info Log:",D):(G===""||V==="")&&(Q=!1);Q&&(_.diagnostics={runnable:N,programLog:D,vertexShader:{log:G,prefix:g},fragmentShader:{log:V,prefix:m}})}s.deleteShader(y),s.deleteShader(T),b=new Ja(s,p),C=pM(s,p)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let C;this.getAttributes=function(){return C===void 0&&S(this),C};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(p,rM)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=aM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}function CM(n){return n===or||n===Dl||n===Il}function PM(n,e,t,i,s,r){let a=new tl,o=new Ad,c=new Set,l=[],h=new Map,A=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,C,F,_,P,B){let k=_.fog,D=P.geometry,G=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?_.environment:null,V=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,N=e.get(b.envMap||G,V),Q=f[b.type],H=i.precision;b.precision!==null&&(H=i.getMaxPrecision(b.precision),H!==b.precision&&ke("WebGLProgram.getParameters:",b.precision,"not supported, using",H,"instead."));let j=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,$=j!==void 0?j.length:0,ae=0;D.morphAttributes.position!==void 0&&(ae=1),D.morphAttributes.normal!==void 0&&(ae=2),D.morphAttributes.color!==void 0&&(ae=3);let Ie,K,le,xe;if(Q){let ye=as[Q];Ie=ye.vertexShader,K=ye.fragmentShader}else{Ie=b.vertexShader,K=b.fragmentShader;let ye=o.getVertexShaderStage(b),wt=o.getFragmentShaderStage(b);o.update(b,ye,wt),le=ye.id,xe=wt.id}let Ce=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),Oe=P.isInstancedMesh===!0,Ot=P.isBatchedMesh===!0,we=!!b.map,Ue=!!b.matcap,je=!!N,Xe=je&&N.isPMREMTexture===!0,ht=!!b.aoMap,zt=!!b.lightMap,Kt=!!b.bumpMap&&b.wireframe===!1,St=!!b.normalMap,En=!!b.displacementMap,Zt=!!b.emissiveMap,Bn=!!b.metalnessMap,Zn=!!b.roughnessMap,An=b.anisotropy>0,z=b.clearcoat>0,Wn=b.diffuseRoughness>0,yt=b.dispersion>0,vt=b.retroreflectivity>0,pe=b.iridescence>0,hn=b.sheen>0,Ne=b.transmission>0,Ve=An&&!!b.anisotropyMap,I=z&&!!b.clearcoatMap,M=z&&!!b.clearcoatNormalMap,q=z&&!!b.clearcoatRoughnessMap,se=Wn&&!!b.diffuseRoughnessMap,ie=pe&&!!b.iridescenceMap,he=pe&&!!b.iridescenceThicknessMap,ge=hn&&!!b.sheenColorMap,Z=hn&&!!b.sheenRoughnessMap,ee=!!b.specularMap,ue=!!b.specularColorMap,U=!!b.specularIntensityMap,te=Ne&&!!b.transmissionMap,J=Ne&&!!b.thicknessMap,de=!!b.gradientMap,Ae=!!b.alphaMap,fe=b.alphaTest>0,Le=!!b.alphaHash,Ze=!!b.extensions,oe=ss;b.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(oe=n.toneMapping);let Fe=Xe?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Je={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:Ie,fragmentShader:K,defines:b.defines,customVertexShaderID:le,customFragmentShaderID:xe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:H,batching:Ot,batchingColor:Ot&&P._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&P.instanceColor!==null,instancingMorph:Oe&&P.morphTexture!==null,outputColorSpace:Ce===null?n.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:we,matcap:Ue,envMap:je,envMapMode:je&&N.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Fe.length-1:null,envMapSize:Xe?Fe[0].width:null,aoMap:ht,lightMap:zt,bumpMap:Kt,normalMap:St,displacementMap:En,emissiveMap:Zt,normalMapObjectSpace:St&&b.normalMapType===T0,normalMapTangentSpace:St&&b.normalMapType===ja,packedNormalMap:St&&b.normalMapType===ja&&CM(b.normalMap.format),metalnessMap:Bn,roughnessMap:Zn,anisotropy:An,anisotropyMap:Ve,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:M,clearcoatRoughnessMap:q,diffuseRoughness:Wn,diffuseRoughnessMap:se,dispersion:yt,retroreflection:vt,iridescence:pe,iridescenceMap:ie,iridescenceThicknessMap:he,sheen:hn,sheenColorMap:ge,sheenRoughnessMap:Z,specularMap:ee,specularColorMap:ue,specularIntensityMap:U,transmission:Ne,transmissionMap:te,thicknessMap:J,gradientMap:de,opaque:b.transparent===!1&&b.blending===qa&&b.alphaToCoverage===!1,alphaMap:Ae,alphaTest:fe,alphaHash:Le,combine:b.combine,mapUv:we&&d(b.map.channel),aoMapUv:ht&&d(b.aoMap.channel),lightMapUv:zt&&d(b.lightMap.channel),bumpMapUv:Kt&&d(b.bumpMap.channel),normalMapUv:St&&d(b.normalMap.channel),displacementMapUv:En&&d(b.displacementMap.channel),emissiveMapUv:Zt&&d(b.emissiveMap.channel),metalnessMapUv:Bn&&d(b.metalnessMap.channel),roughnessMapUv:Zn&&d(b.roughnessMap.channel),anisotropyMapUv:Ve&&d(b.anisotropyMap.channel),clearcoatMapUv:I&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:he&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(b.sheenRoughnessMap.channel),specularMapUv:ee&&d(b.specularMap.channel),specularColorMapUv:ue&&d(b.specularColorMap.channel),specularIntensityMapUv:U&&d(b.specularIntensityMap.channel),transmissionMapUv:te&&d(b.transmissionMap.channel),thicknessMapUv:J&&d(b.thicknessMap.channel),alphaMapUv:Ae&&d(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(St||An),vertexNormals:!!D.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(we||Ae),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||D.attributes.normal===void 0&&St===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:A,reversedDepthBuffer:ce,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ae,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:B.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:we&&b.map.isVideoTexture===!0&&nt.getTransfer(b.map.colorSpace)===dt,decodeVideoTextureEmissive:Zt&&b.emissiveMap.isVideoTexture===!0&&nt.getTransfer(b.emissiveMap.colorSpace)===dt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Mt,flipSided:b.side===fn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ze&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&b.extensions.multiDraw===!0||Ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function g(b){let C=[];if(b.shaderID?C.push(b.shaderID):(C.push(b.customVertexShaderID),C.push(b.customFragmentShaderID)),b.defines!==void 0)for(let F in b.defines)C.push(F),C.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(m(C,b),u(C,b),C.push(n.outputColorSpace)),C.push(b.customProgramCacheKey),C.join()}function m(b,C){b.push(C.precision),b.push(C.outputColorSpace),b.push(C.envMapMode),b.push(C.envMapPMREM),b.push(C.envMapMaxLod),b.push(C.envMapSize),b.push(C.mapUv),b.push(C.alphaMapUv),b.push(C.lightMapUv),b.push(C.aoMapUv),b.push(C.bumpMapUv),b.push(C.normalMapUv),b.push(C.displacementMapUv),b.push(C.emissiveMapUv),b.push(C.metalnessMapUv),b.push(C.roughnessMapUv),b.push(C.anisotropyMapUv),b.push(C.clearcoatMapUv),b.push(C.clearcoatNormalMapUv),b.push(C.clearcoatRoughnessMapUv),b.push(C.diffuseRoughnessMapUv),b.push(C.iridescenceMapUv),b.push(C.iridescenceThicknessMapUv),b.push(C.sheenColorMapUv),b.push(C.sheenRoughnessMapUv),b.push(C.specularMapUv),b.push(C.specularColorMapUv),b.push(C.specularIntensityMapUv),b.push(C.transmissionMapUv),b.push(C.thicknessMapUv),b.push(C.combine),b.push(C.fogExp2),b.push(C.sizeAttenuation),b.push(C.morphTargetsCount),b.push(C.numSunLights),b.push(C.numDirLights),b.push(C.numPointLights),b.push(C.numSpotLights),b.push(C.numSpotLightMaps),b.push(C.numHemiLights),b.push(C.numRectAreaLights),b.push(C.numSunLightShadows),b.push(C.numDirLightShadows),b.push(C.numPointLightShadows),b.push(C.numSpotLightShadows),b.push(C.numSpotLightShadowsWithMaps),b.push(C.numLightProbes),b.push(C.numLightProbeGrids),b.push(C.shadowMapType),b.push(C.toneMapping),b.push(C.numClippingPlanes),b.push(C.numClipIntersection),b.push(C.depthPacking)}function u(b,C){a.disableAll(),C.instancing&&a.enable(0),C.instancingColor&&a.enable(1),C.instancingMorph&&a.enable(2),C.matcap&&a.enable(3),C.envMap&&a.enable(4),C.normalMapObjectSpace&&a.enable(5),C.normalMapTangentSpace&&a.enable(6),C.clearcoat&&a.enable(7),C.iridescence&&a.enable(8),C.alphaTest&&a.enable(9),C.vertexColors&&a.enable(10),C.vertexAlphas&&a.enable(11),C.vertexUv1s&&a.enable(12),C.vertexUv2s&&a.enable(13),C.vertexUv3s&&a.enable(14),C.vertexTangents&&a.enable(15),C.anisotropy&&a.enable(16),C.alphaHash&&a.enable(17),C.batching&&a.enable(18),C.dispersion&&a.enable(19),C.retroreflection&&a.enable(24),C.diffuseRoughness&&a.enable(25),C.batchingColor&&a.enable(20),C.gradientMap&&a.enable(21),C.packedNormalMap&&a.enable(22),C.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reversedDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),C.numLightProbeGrids>0&&a.enable(22),C.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let C=f[b.type],F;if(C){let _=as[C];F=Ds.clone(_.uniforms)}else F=b.uniforms;return F}function x(b,C){let F=h.get(C);return F!==void 0?++F.usedTimes:(F=new EM(n,C,b,s),l.push(F),h.set(C,F)),F}function y(b){if(--b.usedTimes===0){let C=l.indexOf(b);l[C]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function T(b){o.remove(b)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:x,releaseProgram:y,releaseShaderCache:T,programs:l,dispose:S}}function RM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function BM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function rg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ag(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,g,m,u){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:g,renderOrder:f.renderOrder,z:m,group:u},n[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=g,v.renderOrder=f.renderOrder,v.z=m,v.group=u),e++,v}function c(f,d,p,g,m,u,v){v.reversedDepth===!0&&(m=-m);let x=o(f,d,p,g,m,u);p.transmission>0?i.push(x):p.transparent===!0?s.push(x):t.push(x)}function l(f,d,p,g,m,u){let v=o(f,d,p,g,m,u);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||BM),i.length>1&&i.sort(d||rg),s.length>1&&s.sort(d||rg)}function A(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:A,sort:h}}function DM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new ag,n.set(i,[a])):s>=r.length?(a=new ag,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function IM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new _e};break;case"SpotLight":t={position:new L,direction:new L,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function LM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function kM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function UM(n){let e=new IM,t=LM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new Ge,a=new Ge;function o(l){let h=0,A=0,f=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let d=0,p=0,g=0,m=0,u=0,v=0,x=0,y=0,T=0,S=0,b=0,C=0,F=0,_=0;l.sort(kM);for(let B=0,k=l.length;B<k;B++){let D=l[B],G=D.color,V=D.intensity,N=D.distance,Q=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===or?Q=D.shadow.map.texture:Q=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*V,A+=G.g*V,f+=G.b*V;else if(D.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(D.sh.coefficients[H],V);_++}else if(D.isSunLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,$=t.get(D);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[p]=$,i.sunShadowMap[p]=Q;let ae=j.getViewportCount();for(let Ie=0;Ie<ae;Ie++)i.sunShadowMatrix[g+Ie]=j.getMatrix(Ie),i.sunShadowCascade[g+Ie]=j._cascadeData[Ie];g+=ae,p++}i.sun[d]=H,d++}else if(D.isDirectionalLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,$=t.get(D);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize=j.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=Q,i.directionalShadowMatrix[m]=D.shadow.matrix,T++}i.directional[m]=H,m++}else if(D.isSpotLight){let H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(G).multiplyScalar(V),H.distance=N,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,i.spot[v]=H;let j=D.shadow;if(D.map&&(i.spotLightMap[C]=D.map,C++,j.updateMatrices(D),D.castShadow&&F++),i.spotLightMatrix[v]=j.matrix,D.castShadow){let $=t.get(D);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize=j.mapSize,i.spotShadow[v]=$,i.spotShadowMap[v]=Q,b++}v++}else if(D.isRectAreaLight){let H=e.get(D);H.color.copy(G).multiplyScalar(V),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),i.rectArea[x]=H,x++}else if(D.isPointLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){let j=D.shadow,$=t.get(D);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize=j.mapSize,$.shadowCameraNear=j.camera.near,$.shadowCameraFar=j.camera.far,i.pointShadow[u]=$,i.pointShadowMap[u]=Q,i.pointShadowMatrix[u]=D.shadow.matrix,S++}i.point[u]=H,u++}else if(D.isHemisphereLight){let H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(V),H.groundColor.copy(D.groundColor).multiplyScalar(V),i.hemi[y]=H,y++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=A,i.ambient[2]=f;let P=i.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==u||P.spotLength!==v||P.rectAreaLength!==x||P.hemiLength!==y||P.numSunShadows!==p||P.numDirectionalShadows!==T||P.numPointShadows!==S||P.numSpotShadows!==b||P.numSpotMaps!==C||P.numLightProbes!==_)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=x,i.point.length=u,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+C-F,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=_,P.sunLength=d,P.directionalLength=m,P.pointLength=u,P.spotLength=v,P.rectAreaLength=x,P.hemiLength=y,P.numSunShadows=p,P.numDirectionalShadows=T,P.numPointShadows=S,P.numSpotShadows=b,P.numSpotMaps=C,P.numLightProbes=_,i.version=FM++)}function c(l,h){let A=0,f=0,d=0,p=0,g=0,m=0,u=h.matrixWorldInverse;for(let v=0,x=l.length;v<x;v++){let y=l[v];if(y.isSunLight){let T=i.sun[A];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(u),A++}else if(y.isDirectionalLight){let T=i.directional[f];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),f++}else if(y.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(u),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),p++}else if(y.isRectAreaLight){let T=i.rectArea[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(u),a.identity(),r.copy(y.matrixWorld),r.premultiply(u),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(u),d++}else if(y.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(u),m++}}}return{setup:o,setupView:c,state:i}}function og(n){let e=new UM(n),t=[],i=[],s=[];function r(A){h.camera=A,t.length=0,i.length=0,s.length=0}function a(A){A.isLightProbeGrid?s.push(A):t.push(A)}function o(A){i.push(A)}function c(){e.setup(t),s.sort((A,f)=>A.priority-f.priority||A.id-f.id)}function l(A){e.setupView(t,A)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function NM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new og(n),e.set(s,[o])):r>=a.length?(o=new og(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function VM(n,e,t){let i=new nr,s=new Ee,r=new Ee,a=new at,o=new uA,c=new dA,l={},h=t.maxTextureSize,A={[is]:fn,[fn]:is,[Mt]:Mt},f=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:OM,fragmentShader:zM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ot;p.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new De(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nr;let u=this.type;this.render=function(S,b,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===i0&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nr);let F=n.getRenderTarget(),_=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Cs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let k=u!==this.type;k&&b.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=S.length;D<G;D++){let V=S[D],N=V.shadow;if(N===void 0){ke("WebGLShadowMap:",V,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let Q=N.getFrameExtents();s.multiply(Q),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,N.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=H,N.map===null||k===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Wa){if(V.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new $t(s.x,s.y,{format:or,type:un,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),N.map.texture.name=V.name+".shadowMap",N.map.depthTexture=new Ss(s.x,s.y,mi),N.map.depthTexture.name=V.name+".shadowMapDepth",N.map.depthTexture.format=_s,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=_n,N.map.depthTexture.magFilter=_n}else V.isPointLight?(N.map=new kl(s.x),N.map.depthTexture=new Al(s.x,Qi)):(N.map=new $t(s.x,s.y),N.map.depthTexture=new Ss(s.x,s.y,Qi)),N.map.depthTexture.name=V.name+".shadowMap",N.map.depthTexture.format=_s,this.type===Nr?(N.map.depthTexture.compareFunction=H?zu:Ou,N.map.depthTexture.minFilter=Cn,N.map.depthTexture.magFilter=Cn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=_n,N.map.depthTexture.magFilter=_n);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let j=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();V.isPointLight!==!0&&N.updateMatrices(V,C);let $=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:C.layers;for(let ae=0;ae<j;ae++){let Ie=N.getCamera(ae);if(V.isPointLight){let K=N.camera,le=N.matrix,xe=V.distance||K.far;xe!==K.far&&(K.far=xe,K.updateProjectionMatrix()),Ll.setFromMatrixPosition(V.matrixWorld),K.position.copy(Ll),rd.copy(K.position),rd.add(GM[ae]),K.up.copy(HM[ae]),K.lookAt(rd),K.updateMatrixWorld(),le.makeTranslation(-Ll.x,-Ll.y,-Ll.z),lg.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),N._frustum.setFromProjectionMatrix(lg,K.coordinateSystem,K.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(N.map),n.clear());let K=N.getViewport(ae);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),B.viewport(a)}i=N.getFrustum(ae),y(b,C,Ie,V,$,this.type)}N.isPointLightShadow!==!0&&this.type===Wa&&v(N,C),N.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(F,_,P)};function v(S,b){let C=e.update(g);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new $t(s.x,s.y,{format:or,type:un}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(b,null,C,f,g,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(b,null,C,d,g,null)}function x(S,b,C,F){let _=null,P=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)_=P;else if(_=C.isPointLight===!0?c:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let B=_.uuid,k=b.uuid,D=l[B];D===void 0&&(D={},l[B]=D);let G=D[k];G===void 0&&(G=_.clone(),D[k]=G,b.addEventListener("dispose",T)),_=G}if(_.visible=b.visible,_.wireframe=b.wireframe,F===Wa?_.side=b.shadowSide!==null?b.shadowSide:b.side:_.side=b.shadowSide!==null?b.shadowSide:A[b.side],_.alphaMap=b.alphaMap,_.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,_.map=b.map,_.clipShadows=b.clipShadows,_.clippingPlanes=b.clippingPlanes,_.clipIntersection=b.clipIntersection,_.displacementMap=b.displacementMap,_.displacementScale=b.displacementScale,_.displacementBias=b.displacementBias,_.wireframeLinewidth=b.wireframeLinewidth,_.linewidth=b.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let B=n.properties.get(_);B.light=C}return _}function y(S,b,C,F,_,P){if(S.visible===!1)return;if(S.layers.test(_)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Wa)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let D=e.update(S),G=S.material;if(Array.isArray(G)){let V=D.groups;for(let N=0,Q=V.length;N<Q;N++){let H=V[N],j=G[H.materialIndex];if(j&&j.visible){let $=x(S,j,F,P);S.onBeforeShadow(n,S,b,C,D,$,H),n.renderBufferDirect(C,null,D,$,S,H),S.onAfterShadow(n,S,b,C,D,$,H)}}}else if(G.visible){let V=x(S,G,F,P);S.onBeforeShadow(n,S,b,C,D,V,null),n.renderBufferDirect(C,null,D,V,S,null),S.onAfterShadow(n,S,b,C,D,V,null)}}let k=S.children;for(let D=0,G=k.length;D<G;D++)y(k[D],b,C,F,_,P)}function T(S){S.target.removeEventListener("dispose",T);for(let C in l){let F=l[C],_=S.target.uuid;_ in F&&(F[_].dispose(),delete F[_])}}}function QM(n,e){function t(){let U=!1,te=new at,J=null,de=new at(0,0,0,0);return{setMask:function(Ae){J!==Ae&&!U&&(n.colorMask(Ae,Ae,Ae,Ae),J=Ae)},setLocked:function(Ae){U=Ae},setClear:function(Ae,fe,Le,Ze,oe){oe===!0&&(Ae*=Ze,fe*=Ze,Le*=Ze),te.set(Ae,fe,Le,Ze),de.equals(te)===!1&&(n.clearColor(Ae,fe,Le,Ze),de.copy(te))},reset:function(){U=!1,J=null,de.set(-1,0,0,0)}}}function i(){let U=!1,te=!1,J=null,de=null,Ae=null;return{setReversed:function(fe){if(te!==fe){let Le=e.get("EXT_clip_control");fe?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),te=fe;let Ze=Ae;Ae=null,this.setClear(Ze)}},getReversed:function(){return te},setTest:function(fe){fe?ce(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(fe){J!==fe&&!U&&(n.depthMask(fe),J=fe)},setFunc:function(fe){if(te&&(fe=U0[fe]),de!==fe){switch(fe){case $c:n.depthFunc(n.NEVER);break;case eA:n.depthFunc(n.ALWAYS);break;case tA:n.depthFunc(n.LESS);break;case Ba:n.depthFunc(n.LEQUAL);break;case nA:n.depthFunc(n.EQUAL);break;case iA:n.depthFunc(n.GEQUAL);break;case sA:n.depthFunc(n.GREATER);break;case rA:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=fe}},setLocked:function(fe){U=fe},setClear:function(fe){Ae!==fe&&(Ae=fe,te&&(fe=1-fe),n.clearDepth(fe))},reset:function(){U=!1,J=null,de=null,Ae=null,te=!1}}}function s(){let U=!1,te=null,J=null,de=null,Ae=null,fe=null,Le=null,Ze=null,oe=null;return{setTest:function(Fe){U||(Fe?ce(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(Fe){te!==Fe&&!U&&(n.stencilMask(Fe),te=Fe)},setFunc:function(Fe,Je,ye){(J!==Fe||de!==Je||Ae!==ye)&&(n.stencilFunc(Fe,Je,ye),J=Fe,de=Je,Ae=ye)},setOp:function(Fe,Je,ye){(fe!==Fe||Le!==Je||Ze!==ye)&&(n.stencilOp(Fe,Je,ye),fe=Fe,Le=Je,Ze=ye)},setLocked:function(Fe){U=Fe},setClear:function(Fe){oe!==Fe&&(n.clearStencil(Fe),oe=Fe)},reset:function(){U=!1,te=null,J=null,de=null,Ae=null,fe=null,Le=null,Ze=null,oe=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,h={},A={},f={},d=new WeakMap,p=[],g=null,m=!1,u=null,v=null,x=null,y=null,T=null,S=null,b=null,C=new _e(0,0,0),F=0,_=!1,P=null,B=null,k=null,D=null,G=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Q=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=Q>=2);let j=null,$={},ae=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),K=new at().fromArray(ae),le=new at().fromArray(Ie);function xe(U,te,J,de){let Ae=new Uint8Array(4),fe=n.createTexture();n.bindTexture(U,fe),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<J;Le++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(te+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return fe}let Ce={};Ce[n.TEXTURE_2D]=xe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[n.TEXTURE_2D_ARRAY]=xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(n.DEPTH_TEST),a.setFunc(Ba),Kt(!1),St(Tu),ce(n.CULL_FACE),ht(Cs);function ce(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Oe(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Ot(U,te){return f[U]!==te?(n.bindFramebuffer(U,te),f[U]=te,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=te),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=te),!0):!1}function we(U,te){let J=p,de=!1;if(U){J=d.get(te),J===void 0&&(J=[],d.set(te,J));let Ae=U.textures;if(J.length!==Ae.length||J[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Le=Ae.length;fe<Le;fe++)J[fe]=n.COLOR_ATTACHMENT0+fe;J.length=Ae.length,de=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,de=!0);de&&n.drawBuffers(J)}function Ue(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let je={[Or]:n.FUNC_ADD,[r0]:n.FUNC_SUBTRACT,[a0]:n.FUNC_REVERSE_SUBTRACT};je[o0]=n.MIN,je[l0]=n.MAX;let Xe={[c0]:n.ZERO,[A0]:n.ONE,[h0]:n.SRC_COLOR,[Ru]:n.SRC_ALPHA,[g0]:n.SRC_ALPHA_SATURATE,[p0]:n.DST_COLOR,[u0]:n.DST_ALPHA,[f0]:n.ONE_MINUS_SRC_COLOR,[Bu]:n.ONE_MINUS_SRC_ALPHA,[m0]:n.ONE_MINUS_DST_COLOR,[d0]:n.ONE_MINUS_DST_ALPHA,[v0]:n.CONSTANT_COLOR,[b0]:n.ONE_MINUS_CONSTANT_COLOR,[x0]:n.CONSTANT_ALPHA,[w0]:n.ONE_MINUS_CONSTANT_ALPHA};function ht(U,te,J,de,Ae,fe,Le,Ze,oe,Fe){if(U===Cs){m===!0&&(Oe(n.BLEND),m=!1);return}if(m===!1&&(ce(n.BLEND),m=!0),U!==s0){if(U!==u||Fe!==_){if((v!==Or||T!==Or)&&(n.blendEquation(n.FUNC_ADD),v=Or,T=Or),Fe)switch(U){case qa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vi:n.blendFunc(n.ONE,n.ONE);break;case Cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ze("WebGLState: Invalid blending: ",U);break}else switch(U){case qa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Cu:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",U);break}x=null,y=null,S=null,b=null,C.set(0,0,0),F=0,u=U,_=Fe}return}Ae=Ae||te,fe=fe||J,Le=Le||de,(te!==v||Ae!==T)&&(n.blendEquationSeparate(je[te],je[Ae]),v=te,T=Ae),(J!==x||de!==y||fe!==S||Le!==b)&&(n.blendFuncSeparate(Xe[J],Xe[de],Xe[fe],Xe[Le]),x=J,y=de,S=fe,b=Le),(Ze.equals(C)===!1||oe!==F)&&(n.blendColor(Ze.r,Ze.g,Ze.b,oe),C.copy(Ze),F=oe),u=U,_=!1}function zt(U,te){U.side===Mt?Oe(n.CULL_FACE):ce(n.CULL_FACE);let J=U.side===fn;te&&(J=!J),Kt(J),U.blending===qa&&U.transparent===!1?ht(Cs):ht(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let de=U.stencilWrite;o.setTest(de),de&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Zt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(U){P!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),P=U)}function St(U){U!==t0?(ce(n.CULL_FACE),U!==B&&(U===Tu?n.cullFace(n.BACK):U===n0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),B=U}function En(U){U!==k&&(N&&n.lineWidth(U),k=U)}function Zt(U,te,J){U?(ce(n.POLYGON_OFFSET_FILL),(D!==te||G!==J)&&(D=te,G=J,a.getReversed()&&(te=-te,J=-J),n.polygonOffset(te,J))):Oe(n.POLYGON_OFFSET_FILL)}function Bn(U){U?ce(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function Zn(U){U===void 0&&(U=n.TEXTURE0+V-1),j!==U&&(n.activeTexture(U),j=U)}function An(U,te,J){J===void 0&&(j===null?J=n.TEXTURE0+V-1:J=j);let de=$[J];de===void 0&&(de={type:void 0,texture:void 0},$[J]=de),(de.type!==U||de.texture!==te)&&(j!==J&&(n.activeTexture(J),j=J),n.bindTexture(U,te||Ce[U]),de.type=U,de.texture=te)}function z(){let U=$[j];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Wn(){try{n.compressedTexImage2D(...arguments)}catch(U){ze("WebGLState:",U)}}function yt(){try{n.compressedTexImage3D(...arguments)}catch(U){ze("WebGLState:",U)}}function vt(){try{n.texSubImage2D(...arguments)}catch(U){ze("WebGLState:",U)}}function pe(){try{n.texSubImage3D(...arguments)}catch(U){ze("WebGLState:",U)}}function hn(){try{n.compressedTexSubImage2D(...arguments)}catch(U){ze("WebGLState:",U)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(U){ze("WebGLState:",U)}}function Ve(){try{n.texStorage2D(...arguments)}catch(U){ze("WebGLState:",U)}}function I(){try{n.texStorage3D(...arguments)}catch(U){ze("WebGLState:",U)}}function M(){try{n.texImage2D(...arguments)}catch(U){ze("WebGLState:",U)}}function q(){try{n.texImage3D(...arguments)}catch(U){ze("WebGLState:",U)}}function se(U){return A[U]!==void 0?A[U]:n.getParameter(U)}function ie(U,te){A[U]!==te&&(n.pixelStorei(U,te),A[U]=te)}function he(U){K.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),K.copy(U))}function ge(U){le.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),le.copy(U))}function Z(U,te){let J=l.get(te);J===void 0&&(J=new WeakMap,l.set(te,J));let de=J.get(U);de===void 0&&(de=n.getUniformBlockIndex(te,U.name),n.uniformBlockBinding(te,de,de),J.set(U,de))}function ee(U,te,J){let Ae=l.get(te).get(U);c[Ae]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ae,J),c[Ae]=J)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},A={},j=null,$={},f={},c={},d=new WeakMap,p=[],g=null,m=!1,u=null,v=null,x=null,y=null,T=null,S=null,b=null,C=new _e(0,0,0),F=0,_=!1,P=null,B=null,k=null,D=null,G=null,K.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Oe,bindFramebuffer:Ot,drawBuffers:we,useProgram:Ue,setBlending:ht,setMaterial:zt,setFlipSided:Kt,setCullFace:St,setLineWidth:En,setPolygonOffset:Zt,setScissorTest:Bn,activeTexture:Zn,bindTexture:An,unbindTexture:z,compressedTexImage2D:Wn,compressedTexImage3D:yt,texImage2D:M,texImage3D:q,pixelStorei:ie,getParameter:se,updateUBOMapping:Z,uniformBlockBinding:ee,texStorage2D:Ve,texStorage3D:I,texSubImage2D:vt,texSubImage3D:pe,compressedTexSubImage2D:hn,compressedTexSubImage3D:Ne,scissor:he,viewport:ge,reset:ue}}function WM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ee,h=new WeakMap,A=new Set,f,d=new WeakMap,p=new Set,g=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(I,M){return m?new OffscreenCanvas(I,M):Ia("canvas")}function v(I,M,q){let se=1,ie=Ve(I);if((ie.width>q||ie.height>q)&&(se=q/Math.max(ie.width,ie.height)),se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let he=Math.floor(se*ie.width),ge=Math.floor(se*ie.height);f===void 0&&(f=u(he,ge));let Z=M?u(he,ge):f;return Z.width=he,Z.height=ge,Z.getContext("2d").drawImage(I,0,0,he,ge),ke("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+he+"x"+ge+")."),Z}else return"data"in I&&ke("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function x(I){return I.generateMipmaps}function y(I){n.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(I,M,q,se,ie,he=!1){if(I!==null){if(n[I]!==void 0)return n[I];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ge;se&&(ge=e.get("EXT_texture_norm16"),ge||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===n.RED&&(q===n.FLOAT&&(Z=n.R32F),q===n.HALF_FLOAT&&(Z=n.R16F),q===n.UNSIGNED_BYTE&&(Z=n.R8),q===n.UNSIGNED_SHORT&&ge&&(Z=ge.R16_EXT),q===n.SHORT&&ge&&(Z=ge.R16_SNORM_EXT)),M===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(Z=n.R8UI),q===n.UNSIGNED_SHORT&&(Z=n.R16UI),q===n.UNSIGNED_INT&&(Z=n.R32UI),q===n.BYTE&&(Z=n.R8I),q===n.SHORT&&(Z=n.R16I),q===n.INT&&(Z=n.R32I)),M===n.RG&&(q===n.FLOAT&&(Z=n.RG32F),q===n.HALF_FLOAT&&(Z=n.RG16F),q===n.UNSIGNED_BYTE&&(Z=n.RG8),q===n.UNSIGNED_SHORT&&ge&&(Z=ge.RG16_EXT),q===n.SHORT&&ge&&(Z=ge.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(Z=n.RG8UI),q===n.UNSIGNED_SHORT&&(Z=n.RG16UI),q===n.UNSIGNED_INT&&(Z=n.RG32UI),q===n.BYTE&&(Z=n.RG8I),q===n.SHORT&&(Z=n.RG16I),q===n.INT&&(Z=n.RG32I)),M===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),q===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),q===n.UNSIGNED_INT&&(Z=n.RGB32UI),q===n.BYTE&&(Z=n.RGB8I),q===n.SHORT&&(Z=n.RGB16I),q===n.INT&&(Z=n.RGB32I)),M===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),q===n.UNSIGNED_INT&&(Z=n.RGBA32UI),q===n.BYTE&&(Z=n.RGBA8I),q===n.SHORT&&(Z=n.RGBA16I),q===n.INT&&(Z=n.RGBA32I)),M===n.RGB&&(q===n.UNSIGNED_SHORT&&ge&&(Z=ge.RGB16_EXT),q===n.SHORT&&ge&&(Z=ge.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),M===n.RGBA){let ee=he?$o:nt.getTransfer(ie);q===n.FLOAT&&(Z=n.RGBA32F),q===n.HALF_FLOAT&&(Z=n.RGBA16F),q===n.UNSIGNED_BYTE&&(Z=ee===dt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&ge&&(Z=ge.RGBA16_EXT),q===n.SHORT&&ge&&(Z=ge.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function b(I,M){let q;return I?M===null||M===Qi||M===Hr?q=n.DEPTH24_STENCIL8:M===mi?q=n.DEPTH32F_STENCIL8:M===Ya&&(q=n.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Qi||M===Hr?q=n.DEPTH_COMPONENT24:M===mi?q=n.DEPTH_COMPONENT32F:M===Ya&&(q=n.DEPTH_COMPONENT16),q}function C(I,M){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==_n&&I.minFilter!==Cn?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function F(I){let M=new WeakRef(I);i.get(I).__ref=M,p.add(M),g.register(I,M,M)}function _(I){let M=i.get(I).__ref;M!==void 0&&(p.delete(M),g.unregister(M))}function P(I){k(I.target)}function B(I){D(I.target)}function k(I){I.removeEventListener("dispose",P),_(I),V(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&A.delete(I)}function D(I){I.removeEventListener("dispose",B),_(I),Q(I)}function G(){for(let I of p){let M=I.deref();M!==void 0&&(M.isRenderTarget===!0?D(M):k(M))}p.clear(),A.clear()}function V(I){let M=i.get(I);if(M.__webglInit===void 0)return;let q=I.source,se=d.get(q);if(se){let ie=se[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&N(I),Object.keys(se).length===0&&d.delete(q)}i.remove(I)}function N(I){let M=i.get(I);n.deleteTexture(M.__webglTexture);let q=I.source,se=d.get(q);delete se[M.__cacheKey],a.memory.textures--}function Q(I){let M=i.get(I);M.__depthDisposeCallback&&M.__depthDisposeCallback();let q=I.depthTexture;if(q&&q.renderTarget===I&&k(q),I.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(M.__webglFramebuffer[ie]))for(let he=0;he<M.__webglFramebuffer[ie].length;he++)n.deleteFramebuffer(M.__webglFramebuffer[ie][he]);else n.deleteFramebuffer(M.__webglFramebuffer[ie]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ie])}else{if(Array.isArray(M.__webglFramebuffer))for(let ie=0;ie<M.__webglFramebuffer.length;ie++)n.deleteFramebuffer(M.__webglFramebuffer[ie]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ie=0;ie<M.__webglColorRenderbuffer.length;ie++)M.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ie]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let se=I.textures;for(let ie=0,he=se.length;ie<he;ie++){let ge=i.get(se[ie]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),a.memory.textures--),i.remove(se[ie])}i.remove(I)}let H=0;function j(){H=0}function $(){return H}function ae(I){H=I}function Ie(){let I=H;return I>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,I}function K(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.mipmapsAutoUpdate),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function le(I,M){let q=i.get(I);if(I.isVideoTexture&&hn(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){let se=I.image;if(se===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(q,I,M);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+M)}function xe(I,M){let q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){zt(q,I,M);return}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+M)}function Ce(I,M){let q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){zt(q,I,M);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+M)}function ce(I,M){let q=i.get(I);if(I.version>0&&q.__version!==I.version){Kt(q,I,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+M)}let Oe={[Yn]:n.REPEAT,[_i]:n.CLAMP_TO_EDGE,[aA]:n.MIRRORED_REPEAT},Ot={[_n]:n.NEAREST,[S0]:n.NEAREST_MIPMAP_NEAREST,[Tl]:n.NEAREST_MIPMAP_LINEAR,[Cn]:n.LINEAR,[RA]:n.LINEAR_MIPMAP_NEAREST,[Jn]:n.LINEAR_MIPMAP_LINEAR},we={[P0]:n.NEVER,[Gu]:n.ALWAYS,[R0]:n.LESS,[Ou]:n.LEQUAL,[B0]:n.EQUAL,[zu]:n.GEQUAL,[D0]:n.GREATER,[I0]:n.NOTEQUAL};function Ue(I,M){if(M.type===mi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Cn||M.magFilter===RA||M.magFilter===Tl||M.magFilter===Jn||M.minFilter===Cn||M.minFilter===RA||M.minFilter===Tl||M.minFilter===Jn)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Oe[M.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Oe[M.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Oe[M.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Ot[M.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Ot[M.minFilter]),M.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,we[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===_n||M.minFilter!==Tl&&M.minFilter!==Jn||M.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function je(I,M){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",P),F(M));let se=M.source,ie=d.get(se);ie===void 0&&(ie={},d.set(se,ie));let he=K(M);if(he!==I.__cacheKey){ie[he]===void 0&&(ie[he]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ie[he].usedTimes++;let ge=ie[I.__cacheKey];ge!==void 0&&(ie[I.__cacheKey].usedTimes--,ge.usedTimes===0&&N(M)),I.__cacheKey=he,I.__webglTexture=ie[he].texture}return q}function Xe(I,M,q){return Math.floor(Math.floor(I/q)/M)}function ht(I,M,q,se){let he=I.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,q,se,M.data);else{he.sort((U,te)=>U.start-te.start);let ge=0;for(let U=1;U<he.length;U++){let te=he[ge],J=he[U],de=te.start+te.count,Ae=Xe(J.start,M.width,4),fe=Xe(te.start,M.width,4);J.start<=de+1&&Ae===fe&&Xe(J.start+J.count-1,M.width,4)===Ae?te.count=Math.max(te.count,J.start+J.count-te.start):(++ge,he[ge]=J)}he.length=ge+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let U=0,te=he.length;U<te;U++){let J=he[U],de=Math.floor(J.start/4),Ae=Math.ceil(J.count/4),fe=de%M.width,Le=Math.floor(de/M.width),Ze=Ae,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(n.TEXTURE_2D,0,fe,Le,Ze,oe,q,se,M.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function zt(I,M,q){let se=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(se=n.TEXTURE_3D);let ie=je(I,M),he=M.source;t.bindTexture(se,I.__webglTexture,n.TEXTURE0+q);let ge=i.get(he);if(he.version!==ge.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let oe=nt.getPrimaries(nt.workingColorSpace),Fe=M.colorSpace===Rs?null:nt.getPrimaries(M.colorSpace),Je=M.colorSpace===Rs||oe===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let ee=v(M.image,!1,s.maxTextureSize);ee=Ne(M,ee);let ue=r.convert(M.format,M.colorSpace),U=r.convert(M.type),te=S(M.internalFormat,ue,U,M.normalized,M.colorSpace,M.isVideoTexture);Ue(se,M);let J,de=M.mipmaps,Ae=M.isVideoTexture!==!0,fe=ge.__version===void 0||ie===!0,Le=he.dataReady,Ze=C(M,ee);if(M.isDepthTexture)te=b(M.format===Ps,M.type),fe&&(Ae?t.texStorage2D(n.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,ue,U,null));else if(M.isDataTexture)if(de.length>0){Ae&&fe&&t.texStorage2D(n.TEXTURE_2D,Ze,te,de[0].width,de[0].height);for(let oe=0,Fe=de.length;oe<Fe;oe++)J=de[oe],Ae?Le&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,J.width,J.height,ue,U,J.data):t.texImage2D(n.TEXTURE_2D,oe,te,J.width,J.height,0,ue,U,J.data);M.generateMipmaps=!1}else Ae?(fe&&t.texStorage2D(n.TEXTURE_2D,Ze,te,ee.width,ee.height),Le&&ht(M,ee,ue,U)):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,ue,U,ee.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ae&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,te,de[0].width,de[0].height,ee.depth);for(let oe=0,Fe=de.length;oe<Fe;oe++)if(J=de[oe],M.format!==ni)if(ue!==null)if(Ae){if(Le)if(M.layerUpdates.size>0){let Je=Ku(J.width,J.height,M.format,M.type);for(let ye of M.layerUpdates){let wt=J.data.subarray(ye*Je/J.data.BYTES_PER_ELEMENT,(ye+1)*Je/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,ye,J.width,J.height,1,ue,wt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,ee.depth,ue,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,te,J.width,J.height,ee.depth,0,J.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,ee.depth,ue,U,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,te,J.width,J.height,ee.depth,0,ue,U,J.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Ae&&fe&&t.texStorage2D(n.TEXTURE_2D,Ze,te,de[0].width,de[0].height);for(let oe=0,Fe=de.length;oe<Fe;oe++)J=de[oe],M.format!==ni?ue!==null?Ae?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,J.width,J.height,ue,J.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,te,J.width,J.height,0,J.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?Le&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,J.width,J.height,ue,U,J.data):t.texImage2D(n.TEXTURE_2D,oe,te,J.width,J.height,0,ue,U,J.data)}else if(M.isDataArrayTexture)if(Ae){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,te,ee.width,ee.height,ee.depth),Le)if(M.layerUpdates.size>0){let oe=Ku(ee.width,ee.height,M.format,M.type);for(let Fe of M.layerUpdates){let Je=ee.data.subarray(Fe*oe/ee.data.BYTES_PER_ELEMENT,(Fe+1)*oe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Fe,ee.width,ee.height,1,ue,U,Je)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,U,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,ue,U,ee.data);else if(M.isData3DTexture)Ae?(fe&&t.texStorage3D(n.TEXTURE_3D,Ze,te,ee.width,ee.height,ee.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,U,ee.data)):t.texImage3D(n.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,ue,U,ee.data);else if(M.isFramebufferTexture){if(fe)if(Ae)t.texStorage2D(n.TEXTURE_2D,Ze,te,ee.width,ee.height);else{let oe=ee.width,Fe=ee.height;for(let Je=0;Je<Ze;Je++)t.texImage2D(n.TEXTURE_2D,Je,te,oe,Fe,0,ue,U,null),oe>>=1,Fe>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),ee.parentNode!==oe){oe.appendChild(ee),A.add(M),oe.onpaint=Fe=>{let Je=Fe.changedElements;for(let ye of A)Je.includes(ye.image)&&(ye.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let Je=n.RGBA,ye=n.RGBA,wt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Je,ye,wt,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(Ae&&fe){let oe=Ve(de[0]);t.texStorage2D(n.TEXTURE_2D,Ze,te,oe.width,oe.height)}for(let oe=0,Fe=de.length;oe<Fe;oe++)J=de[oe],Ae?Le&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ue,U,J):t.texImage2D(n.TEXTURE_2D,oe,te,ue,U,J);M.generateMipmaps=!1}else if(Ae){if(fe){let oe=Ve(ee);t.texStorage2D(n.TEXTURE_2D,Ze,te,oe.width,oe.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,U,ee)}else t.texImage2D(n.TEXTURE_2D,0,te,ue,U,ee);x(M)&&M.mipmapsAutoUpdate===!0&&y(se),ge.__version=he.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Kt(I,M,q){if(M.image.length!==6)return;let se=je(I,M),ie=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+q);let he=i.get(ie);if(ie.version!==he.__version||se===!0){t.activeTexture(n.TEXTURE0+q);let ge=nt.getPrimaries(nt.workingColorSpace),Z=M.colorSpace===Rs?null:nt.getPrimaries(M.colorSpace),ee=M.colorSpace===Rs||ge===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ue=M.isCompressedTexture||M.image[0].isCompressedTexture,U=M.image[0]&&M.image[0].isDataTexture,te=[];for(let ye=0;ye<6;ye++)!ue&&!U?te[ye]=v(M.image[ye],!0,s.maxCubemapSize):te[ye]=U?M.image[ye].image:M.image[ye],te[ye]=Ne(M,te[ye]);let J=te[0],de=r.convert(M.format,M.colorSpace),Ae=r.convert(M.type),fe=S(M.internalFormat,de,Ae,M.normalized,M.colorSpace),Le=M.isVideoTexture!==!0,Ze=he.__version===void 0||se===!0,oe=ie.dataReady,Fe=C(M,J);Ue(n.TEXTURE_CUBE_MAP,M);let Je;if(M.isDepthTexture){if(fe=b(M.format===Ps,M.type),Ze)if(Le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fe,J.width,J.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,fe,J.width,J.height,0,de,Ae,null)}else if(ue){Le&&Ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,fe,J.width,J.height);for(let ye=0;ye<6;ye++){Je=te[ye].mipmaps;for(let wt=0;wt<Je.length;wt++){let bn=Je[wt];M.format!==ni?de!==null?Le?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,wt,0,0,bn.width,bn.height,de,bn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,wt,fe,bn.width,bn.height,0,bn.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,wt,0,0,bn.width,bn.height,de,Ae,bn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,wt,fe,bn.width,bn.height,0,de,Ae,bn.data)}}}else{if(Je=M.mipmaps,Le&&Ze){Je.length>0&&Fe++;let ye=Ve(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,fe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(U){Le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,te[ye].width,te[ye].height,de,Ae,te[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,fe,te[ye].width,te[ye].height,0,de,Ae,te[ye].data);for(let wt=0;wt<Je.length;wt++){let Ys=Je[wt].image[ye].image;Le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,wt+1,0,0,Ys.width,Ys.height,de,Ae,Ys.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,wt+1,fe,Ys.width,Ys.height,0,de,Ae,Ys.data)}}else{Le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,de,Ae,te[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,fe,de,Ae,te[ye]);for(let wt=0;wt<Je.length;wt++){let bn=Je[wt];Le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,wt+1,0,0,de,Ae,bn.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,wt+1,fe,de,Ae,bn.image[ye])}}}x(M)&&M.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),he.__version=ie.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function St(I,M,q,se,ie,he){let ge=r.convert(q.format,q.colorSpace),Z=r.convert(q.type),ee=S(q.internalFormat,ge,Z,q.normalized,q.colorSpace),ue=i.get(M),U=i.get(q);if(U.__renderTarget=M,!ue.__hasExternalTextures){let te=Math.max(1,M.width>>he),J=Math.max(1,M.height>>he);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,he,ee,te,J,M.depth,0,ge,Z,null):t.texImage2D(ie,he,ee,te,J,0,ge,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),pe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ie,U.__webglTexture,0,vt(M)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ie,U.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function En(I,M,q){if(n.bindRenderbuffer(n.RENDERBUFFER,I),M.depthBuffer){let se=M.depthTexture,ie=se&&se.isDepthTexture?se.type:null,he=b(M.stencilBuffer,ie),ge=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(M),he,M.width,M.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(M),he,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,he,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,I)}else{let se=M.textures;for(let ie=0;ie<se.length;ie++){let he=se[ie],ge=r.convert(he.format,he.colorSpace),Z=r.convert(he.type),ee=S(he.internalFormat,ge,Z,he.normalized,he.colorSpace);pe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(M),ee,M.width,M.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(M),ee,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ee,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Zt(I,M,q){let se=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(M.depthTexture);ie.__renderTarget=M;let he=se?M.depthTexture.image[0]:M.depthTexture.image;(!ie.__webglTexture||he.width!==M.width||he.height!==M.height)&&(he.width=M.width,he.height=M.height,M.depthTexture.needsUpdate=!0),se?ce(M.depthTexture,0):le(M.depthTexture,0);let ge=ie.__webglTexture,Z=vt(M),ee=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,ue=M.depthTexture.format===Ps?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===_s)pe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ee,ge,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ue,ee,ge,0);else if(M.depthTexture.format===Ps)pe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ee,ge,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ue,ee,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bn(I){let M=i.get(I),q=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let se=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),se){let ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,se.removeEventListener("dispose",ie)};se.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=se}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(q)for(let se=0;se<6;se++)Zt(M.__webglFramebuffer[se],I,se);else I.texture.mipmaps.length>0?Zt(M.__webglFramebuffer[0],I,0):Zt(M.__webglFramebuffer,I,0);else if(q){M.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[se]),M.__webglDepthbuffer[se]===void 0)M.__webglDepthbuffer[se]=n.createRenderbuffer(),En(M.__webglDepthbuffer[se],I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,he)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),En(M.__webglDepthbuffer,I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Zn(I,M,q){let se=i.get(I);M!==void 0&&St(se.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Bn(I)}function An(I){let M=I.texture,q=i.get(I),se=i.get(M);I.addEventListener("dispose",B),F(I);let ie=I.textures,he=I.isWebGLCubeRenderTarget===!0,ge=ie.length>1;if(ge||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=M.version,a.memory.textures++),he){q.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0){q.__webglFramebuffer[Z]=[];for(let ee=0;ee<M.mipmaps.length;ee++)q.__webglFramebuffer[Z][ee]=n.createFramebuffer()}else q.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(M.mipmaps.length>0){q.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)q.__webglFramebuffer[Z]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(ge)for(let Z=0,ee=ie.length;Z<ee;Z++){let ue=i.get(ie[Z]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&pe(I)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Z=0;Z<ie.length;Z++){let ee=ie[Z];q.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Z]);let ue=r.convert(ee.format,ee.colorSpace),U=r.convert(ee.type),te=S(ee.internalFormat,ue,U,ee.normalized,ee.colorSpace,I.isXRRenderTarget===!0),J=vt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,te,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,q.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),En(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),Ue(n.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)St(q.__webglFramebuffer[Z][ee],I,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ee);else St(q.__webglFramebuffer[Z],I,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);x(M)?y(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let Z=0,ee=ie.length;Z<ee;Z++){let ue=ie[Z],U=i.get(ue),te=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(te=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,U.__webglTexture),Ue(te,ue),St(q.__webglFramebuffer,I,ue,n.COLOR_ATTACHMENT0+Z,te,0),x(ue)&&y(te)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Z=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,se.__webglTexture),Ue(Z,M),M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)St(q.__webglFramebuffer[ee],I,M,n.COLOR_ATTACHMENT0,Z,ee);else St(q.__webglFramebuffer,I,M,n.COLOR_ATTACHMENT0,Z,0);x(M)?y(Z):M.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Bn(I)}function z(I){let M=I.textures;for(let q=0,se=M.length;q<se;q++){let ie=M[q];if(x(ie)&&ie.mipmapsAutoUpdate===!0){let he=T(I),ge=i.get(ie).__webglTexture;t.bindTexture(he,ge),y(he),t.unbindTexture()}}}let Wn=[];function yt(I){if(I.samples>0){if(pe(I)===!1){let M=I.textures,q=I.width,se=I.height,ie=n.COLOR_BUFFER_BIT,he=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(I),Z=M.length>1;if(Z)for(let ue=0;ue<M.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let ue=0;ue<M.length;ue++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[ue]);let U=i.get(M[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,q,se,0,0,q,se,ie,n.NEAREST),c===!0&&(Wn.length=0,Wn.push(n.COLOR_ATTACHMENT0+ue),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Wn.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Wn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let ue=0;ue<M.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,ge.__webglColorRenderbuffer[ue]);let U=i.get(M[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,U,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let M=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function vt(I){return Math.min(s.maxSamples,I.samples)}function pe(I){let M=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function hn(I){let M=a.render.frame;h.get(I)!==M&&(h.set(I,M),I.update())}function Ne(I,M){let q=I.colorSpace,se=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==Zo&&q!==Rs&&(nt.getTransfer(q)===dt?(se!==ni||ie!==Un)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",q)),M}function Ve(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=Ie,this.resetTextureUnits=j,this.getTextureUnits=$,this.setTextureUnits=ae,this.setTexture2D=le,this.setTexture2DArray=xe,this.setTexture3D=Ce,this.setTextureCube=ce,this.rebindTextures=Zn,this.setupRenderTarget=An,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Bn,this.setupFrameBufferTexture=St,this.useMultisampledRTT=pe,this.dispose=G}function qM(n,e){function t(i,s=Rs){let r,a=nt.getTransfer(s);if(i===Un)return n.UNSIGNED_BYTE;if(i===DA)return n.UNSIGNED_SHORT_4_4_4_4;if(i===IA)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ku)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Iu)return n.BYTE;if(i===Lu)return n.SHORT;if(i===Ya)return n.UNSIGNED_SHORT;if(i===BA)return n.INT;if(i===Qi)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===un)return n.HALF_FLOAT;if(i===Uu)return n.ALPHA;if(i===Nu)return n.RGB;if(i===ni)return n.RGBA;if(i===_s)return n.DEPTH_COMPONENT;if(i===Ps)return n.DEPTH_STENCIL;if(i===LA)return n.RED;if(i===FA)return n.RED_INTEGER;if(i===or)return n.RG;if(i===kA)return n.RG_INTEGER;if(i===UA)return n.RGBA_INTEGER;if(i===Cl||i===Pl||i===Rl||i===Bl)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Cl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Cl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Rl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===NA||i===OA||i===zA||i===GA)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===NA)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===OA)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zA)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===GA)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===HA||i===VA||i===QA||i===WA||i===qA||i===Dl||i===XA)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===HA||i===VA)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===QA)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===WA)return r.COMPRESSED_R11_EAC;if(i===qA)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Dl)return r.COMPRESSED_RG11_EAC;if(i===XA)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===YA||i===jA||i===JA||i===KA||i===ZA||i===$A||i===eh||i===th||i===nh||i===ih||i===sh||i===rh||i===ah||i===oh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===YA)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jA)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===JA)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===KA)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ZA)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$A)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===eh)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===th)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nh)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ih)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sh)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rh)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ah)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oh)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lh||i===ch||i===Ah)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===lh)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hh||i===fh||i===Il||i===uh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===hh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function JM(n,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,Yu(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,v,x,y){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(m,u):u.isMeshLambertMaterial?(r(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(m,u),A(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&d(m,u,y)):u.isMeshMatcapMaterial?(r(m,u),p(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),g(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?c(m,u,v,x):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===fn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===fn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let v=e.get(u),x=v.envMap,y=v.envMapRotation;x&&(m.envMap.value=x,m.envMapRotation.value.setFromMatrix4(jM.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(bg),m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,v,x){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*v,m.scale.value=x*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function A(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function d(m,u,v){m.ior.value=u.ior,u.diffuseRoughness>0&&(m.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===fn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.retroreflectivity>0&&(m.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,u){u.matcap&&(m.matcap.value=u.matcap)}function g(m,u){let v=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function KM(n,e,t,i){let s={},r={};function a(v,x){let y=x.program;i.uniformBlockBinding(v,y,s[v.id])}function o(v,x){let y=s[v.id];y===void 0&&(p(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",m));let T=x.program;i.updateUBOMapping(v,T);let S=e.render.frame;r[v.id]!==S&&(l(v),r[v.id]=S)}function c(v){let x=n.createBuffer(),y=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,y,T),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function l(v){let x=s[v.id],y=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let S=0,b=y.length;S<b;S++){let C=y[S];if(Array.isArray(C))for(let F=0,_=C.length;F<_;F++)h(C[F],S,F,T);else h(C,S,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,x,y,T){if(f(v,x,y,T)===!0){let S=v.__offset,b=v.value;if(Array.isArray(b)){let C=0;for(let F=0;F<b.length;F++){let _=b[F],P=g(_,!0);A(_,v.__data,C),C+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else A(b,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,v.__data)}}function A(v,x,y){typeof v=="number"||typeof v=="boolean"?x[y]=v:v.isMatrix3?(x[y]=v.elements[0],x[y+1]=v.elements[1],x[y+2]=v.elements[2],x[y+3]=0,x[y+4]=v.elements[3],x[y+5]=v.elements[4],x[y+6]=v.elements[5],x[y+7]=0,x[y+8]=v.elements[6],x[y+9]=v.elements[7],x[y+10]=v.elements[8],x[y+11]=0):ArrayBuffer.isView(v)?x.set(v.subarray(0,x.length-y),y):v.toArray(x,y)}function f(v,x,y,T){let S=v.value,b=x+"_"+y;if(Array.isArray(S)){T[b]===void 0&&(T[b]=[]);let C=T[b],F=!1;for(let _=0;_<S.length;_++)d(S[_],C,_)===!0&&(F=!0);return F}return d(S,T,b)}function d(v,x,y){if(x[y]===void 0)return typeof v=="number"||typeof v=="boolean"?x[y]=v:ArrayBuffer.isView(v)?x[y]=v.slice():x[y]=v.clone(),!0;{let T=x[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return x[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let x=v.uniforms,y=0,T=16;for(let b=0,C=x.length;b<C;b++){let F=Array.isArray(x[b])?x[b]:[x[b]];for(let _=0,P=F.length;_<P;_++){let B=F[_],k=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(x[b])||Array.isArray(B.value),G=y;for(let N=0,Q=k.length;N<Q;N++){let H=k[N],j=g(H,D),$=y%T,ae=$%j.boundary,Ie=$+ae;y+=ae,Ie!==0&&T-Ie<j.storage&&(y+=T-Ie),N===0&&(G=y),y+=j.storage}let V=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new V((y-G)/Float32Array.BYTES_PER_ELEMENT),B.__offset=G}}let S=y%T;return S>0&&(y+=T-S),v.__size=y,v.__cache={},this}function g(v,x){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",v),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let x=v.target;x.removeEventListener("dispose",m),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function u(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:u}}function $M(){return rs===null&&(rs=new tr(ZM,16,16,or,un),rs.name="DFG_LUT",rs.minFilter=Cn,rs.magFilter=Cn,rs.wrapS=_i,rs.wrapT=_i,rs.generateMipmaps=!1,rs.needsUpdate=!0),rs}var m1,g1,v1,b1,x1,w1,y1,_1,M1,S1,E1,T1,C1,P1,R1,B1,D1,I1,L1,F1,k1,U1,N1,O1,z1,G1,H1,V1,Q1,W1,q1,X1,Y1,j1,J1,K1,Z1,$1,ew,tw,nw,iw,sw,rw,aw,ow,lw,cw,Aw,hw,fw,uw,dw,pw,mw,gw,vw,bw,xw,ww,yw,_w,Mw,Sw,Ew,Tw,Cw,Pw,Rw,Bw,Dw,Iw,Lw,Fw,kw,Uw,Nw,Ow,zw,Gw,Hw,Vw,Qw,Ww,qw,Xw,Yw,jw,Jw,Kw,Zw,$w,ey,ty,ny,iy,sy,ry,ay,oy,ly,cy,Ay,hy,fy,uy,dy,py,my,gy,vy,by,xy,wy,yy,_y,My,Sy,Ey,Ty,Cy,Py,Ry,By,Dy,Iy,Ly,Fy,ky,Uy,Ny,Oy,zy,Gy,Hy,Vy,Qy,Wy,qy,Xy,Yy,We,Me,as,mh,jy,Ag,kl,H0,t_,n_,hg,fg,i_,s_,r_,lr,m_,ug,dg,pg,mg,gg,vg,q0,X0,Y0,j0,J0,ad,od,ld,sd,Ja,rM,aM,$0,AM,gh,mM,vM,xM,yM,MM,TM,Ad,hd,FM,OM,zM,GM,HM,lg,Ll,rd,XM,YM,fd,ud,jM,bg,ZM,rs,vh,Xt=et(()=>{id();id();m1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g1=`#ifdef USE_ALPHAHASH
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
#endif`,v1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y1=`#ifdef USE_AOMAP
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
#endif`,_1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M1=`#ifdef USE_BATCHING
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
#endif`,S1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P1=`#ifdef USE_IRIDESCENCE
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
#endif`,R1=`#ifdef USE_BUMPMAP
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
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,k1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,N1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O1=`#define PI 3.141592653589793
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
} // validated`,z1=`vec3 transformedNormal = objectNormal;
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
#endif`,G1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W1="gl_FragColor = linearToOutputTexel( gl_FragColor );",q1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,j1=`#ifdef USE_ENVMAP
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
#endif`,J1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K1=`#ifdef USE_ENVMAP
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
#endif`,Z1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ew=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nw=`#ifdef USE_GRADIENTMAP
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
}`,iw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ow=`#ifdef USE_ENVMAP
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
#endif`,lw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Aw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fw=`PhysicalMaterial material;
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
#endif`,uw=`uniform sampler2D dfgLUT;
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
}`,dw=`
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
#endif`,pw=`#if defined( RE_IndirectDiffuse )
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
#endif`,mw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ww=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_w=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sw=`#if defined( USE_POINTS_UV )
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
#endif`,Ew=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pw=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bw=`#ifdef USE_MORPHTARGETS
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
#endif`,Dw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nw=`#ifdef USE_NORMALMAP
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
#endif`,Ow=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ww=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$w=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ey=`float getShadowMask() {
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
}`,ty=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ny=`#ifdef USE_SKINNING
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
#endif`,iy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sy=`#ifdef USE_SKINNING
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
#endif`,ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ay=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ly=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cy=`#ifdef USE_TRANSMISSION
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
#endif`,Ay=`#ifdef USE_TRANSMISSION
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,my=`uniform sampler2D t2D;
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vy=`uniform float backgroundBlurriness;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`#include <common>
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
}`,yy=`#if DEPTH_PACKING == 3200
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
}`,_y=`#define DISTANCE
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
}`,My=`#define DISTANCE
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
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ey=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ty=`uniform float scale;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,Py=`#include <common>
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
}`,Ry=`uniform vec3 diffuse;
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
}`,By=`#define LAMBERT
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
}`,Dy=`#define LAMBERT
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
}`,Iy=`#define MATCAP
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
}`,Ly=`#define MATCAP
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
}`,Fy=`#define NORMAL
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
}`,ky=`#define NORMAL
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
}`,Uy=`#define PHONG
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
}`,Ny=`#define PHONG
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
}`,Oy=`#define STANDARD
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
}`,zy=`#define STANDARD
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
}`,Gy=`#define TOON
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
}`,Hy=`#define TOON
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
}`,Vy=`uniform float size;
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
}`,Qy=`uniform vec3 diffuse;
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
}`,Wy=`#include <common>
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
}`,qy=`uniform vec3 color;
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
}`,Xy=`uniform float rotation;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:m1,alphahash_pars_fragment:g1,alphamap_fragment:v1,alphamap_pars_fragment:b1,alphatest_fragment:x1,alphatest_pars_fragment:w1,aomap_fragment:y1,aomap_pars_fragment:_1,batching_pars_vertex:M1,batching_vertex:S1,begin_vertex:E1,beginnormal_vertex:T1,bsdfs:C1,iridescence_fragment:P1,bumpmap_pars_fragment:R1,clipping_planes_fragment:B1,clipping_planes_pars_fragment:D1,clipping_planes_pars_vertex:I1,clipping_planes_vertex:L1,color_fragment:F1,color_pars_fragment:k1,color_pars_vertex:U1,color_vertex:N1,common:O1,defaultnormal_vertex:z1,displacementmap_pars_vertex:G1,displacementmap_vertex:H1,emissivemap_fragment:V1,emissivemap_pars_fragment:Q1,colorspace_fragment:W1,colorspace_pars_fragment:q1,envmap_fragment:X1,envmap_common_pars_fragment:Y1,envmap_pars_fragment:j1,envmap_pars_vertex:J1,envmap_physical_pars_fragment:ow,envmap_vertex:K1,fog_vertex:Z1,fog_pars_vertex:$1,fog_fragment:ew,fog_pars_fragment:tw,gradientmap_pars_fragment:nw,lightmap_pars_fragment:iw,lights_lambert_fragment:sw,lights_lambert_pars_fragment:rw,lights_pars_begin:aw,lights_toon_fragment:lw,lights_toon_pars_fragment:cw,lights_phong_fragment:Aw,lights_phong_pars_fragment:hw,lights_physical_fragment:fw,lights_physical_pars_fragment:uw,lights_fragment_begin:dw,lights_fragment_maps:pw,lights_fragment_end:mw,lightprobes_pars_fragment:gw,logdepthbuf_fragment:vw,logdepthbuf_pars_fragment:bw,logdepthbuf_pars_vertex:xw,logdepthbuf_vertex:ww,map_fragment:yw,map_pars_fragment:_w,map_particle_fragment:Mw,map_particle_pars_fragment:Sw,metalnessmap_fragment:Ew,metalnessmap_pars_fragment:Tw,morphinstance_vertex:Cw,morphcolor_vertex:Pw,morphnormal_vertex:Rw,morphtarget_pars_vertex:Bw,morphtarget_vertex:Dw,normal_fragment_begin:Iw,normal_fragment_maps:Lw,normal_pars_fragment:Fw,normal_pars_vertex:kw,normal_vertex:Uw,normalmap_pars_fragment:Nw,clearcoat_normal_fragment_begin:Ow,clearcoat_normal_fragment_maps:zw,clearcoat_pars_fragment:Gw,iridescence_pars_fragment:Hw,opaque_fragment:Vw,packing:Qw,premultiplied_alpha_fragment:Ww,project_vertex:qw,dithering_fragment:Xw,dithering_pars_fragment:Yw,roughnessmap_fragment:jw,roughnessmap_pars_fragment:Jw,shadowmap_pars_fragment:Kw,shadowmap_pars_vertex:Zw,shadowmap_vertex:$w,shadowmask_pars_fragment:ey,skinbase_vertex:ty,skinning_pars_vertex:ny,skinning_vertex:iy,skinnormal_vertex:sy,specularmap_fragment:ry,specularmap_pars_fragment:ay,tonemapping_fragment:oy,tonemapping_pars_fragment:ly,transmission_fragment:cy,transmission_pars_fragment:Ay,uv_pars_fragment:hy,uv_pars_vertex:fy,uv_vertex:uy,worldpos_vertex:dy,background_vert:py,background_frag:my,backgroundCube_vert:gy,backgroundCube_frag:vy,cube_vert:by,cube_frag:xy,depth_vert:wy,depth_frag:yy,distance_vert:_y,distance_frag:My,equirect_vert:Sy,equirect_frag:Ey,linedashed_vert:Ty,linedashed_frag:Cy,meshbasic_vert:Py,meshbasic_frag:Ry,meshlambert_vert:By,meshlambert_frag:Dy,meshmatcap_vert:Iy,meshmatcap_frag:Ly,meshnormal_vert:Fy,meshnormal_frag:ky,meshphong_vert:Uy,meshphong_frag:Ny,meshphysical_vert:Oy,meshphysical_frag:zy,meshtoon_vert:Gy,meshtoon_frag:Hy,points_vert:Vy,points_frag:Qy,shadow_vert:Wy,shadow_frag:qy,sprite_vert:Xy,sprite_frag:Yy},Me={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},as={basic:{uniforms:Nn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Nn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Nn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Nn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Nn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new _e(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Nn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Nn([Me.points,Me.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Nn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Nn([Me.common,Me.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Nn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Nn([Me.sprite,Me.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:Nn([Me.common,Me.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:Nn([Me.lights,Me.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};as.physical={uniforms:Nn([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};mh={r:0,b:0,g:0},jy=new Ge,Ag=new He;Ag.set(-1,0,0,0,1,0,0,0,1);kl=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new cl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Es(5,5,5),r=new _t({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:Cs});r.uniforms.tEquirect.value=t;let a=new De(s,r),o=t.minFilter;return t.minFilter===Jn&&(t.minFilter=Cn),new Qa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},H0=256,t_=3,n_=20,hg=256,fg=16,i_=3,s_=new L,r_=new _e,lr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Qa(1,10,null),this._boxMesh=new De(new Es(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=s_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let A=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,g=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,g===null&&(e.background=c.getClearColor(r_));let m=new Qa(i,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=A,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=W0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Q0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(H0,Wu(e))}_fromTexture(e,t){e.mapping===Gr||e.mapping===Xa?this._setSize(e.image.length===0?H0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=V0(e,!1,!1),i=Math.log2(e)-t_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=V0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Gr||e.mapping===Xa?(this._cubemapMaterial===null&&(this._cubemapMaterial=W0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Q0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=a_(),this._integrationMaterial=o_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/fg);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-i_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(hg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=l_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};m_={[wl]:"LINEAR_TONE_MAPPING",[yl]:"REINHARD_TONE_MAPPING",[_l]:"CINEON_TONE_MAPPING",[Ml]:"ACES_FILMIC_TONE_MAPPING",[El]:"AGX_TONE_MAPPING",[zr]:"NEUTRAL_TONE_MAPPING",[Sl]:"CUSTOM_TONE_MAPPING"};ug=new on,dg=new Ss(1,1),pg=new Al(1),mg=new Fr,gg=new AA,vg=new cl,q0=[],X0=[],Y0=new Float32Array(16),j0=new Float32Array(9),J0=new Float32Array(4);ad=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=U_(t.type)}},od=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iM(t.type)}},ld=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},sd=/(\w+)(\])?(\[|\.)?/g;Ja=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);sM(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};rM=37297,aM=0;$0=new He;AM={[wl]:"Linear",[yl]:"Reinhard",[_l]:"Cineon",[Ml]:"ACESFilmic",[El]:"AgX",[zr]:"Neutral",[Sl]:"Custom"};gh=new L;mM=/^[ \t]*#include +<([\w\d./]+)>/gm;vM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;xM={[Nr]:"SHADOWMAP_TYPE_PCF",[Wa]:"SHADOWMAP_TYPE_VSM"};yM={[Xa]:"ENVMAP_MODE_REFRACTION"};MM={[xl]:"ENVMAP_BLENDING_MULTIPLY",[y0]:"ENVMAP_BLENDING_MIX",[_0]:"ENVMAP_BLENDING_ADD"};TM=0,Ad=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new hd(e),t.set(e,i)),i}},hd=class{constructor(e){this.id=TM++,this.code=e,this.usedTimes=0}};FM=0;OM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zM=`uniform sampler2D shadow_pass;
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
}`,GM=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],HM=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],lg=new Ge,Ll=new L,rd=new L;XM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YM=`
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

}`,fd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new hl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new _t({vertexShader:XM,fragmentShader:YM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new De(new Ft(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends es{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,A=null,f=null,d=null,p=null,g=typeof XRWebGLBinding<"u",m=new fd,u={},v=t.getContextAttributes(),x=null,y=null,T=[],S=[],b=new Ee,C=null,F=null,_=new yn;_.viewport=new at;let P=new yn;P.viewport=new at;let B=[_,P],k=new EA,D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let le=T[K];return le===void 0&&(le=new Ua,T[K]=le),le.getTargetRaySpace()},this.getControllerGrip=function(K){let le=T[K];return le===void 0&&(le=new Ua,T[K]=le),le.getGripSpace()},this.getHand=function(K){let le=T[K];return le===void 0&&(le=new Ua,T[K]=le),le.getHandSpace()};function V(K){let le=S.indexOf(K.inputSource);if(le===-1)return;let xe=T[le];xe!==void 0&&(xe.update(K.inputSource,K.frame,l||a),xe.dispatchEvent({type:K.type,data:K.inputSource}))}function N(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",Q);for(let K=0;K<T.length;K++){let le=S[K];le!==null&&(S[K]=null,T[K].disconnect(le))}D=null,G=null,m.reset();for(let K in u)delete u[K];if(e.setRenderTarget(x),d=null,f=null,A=null,s=null,y=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(b.width,b.height,!1),F!==null){let K=F.camera;K.fov=F.fov,K.zoom=F.zoom,K.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return A===null&&g&&(A=new XRWebGLBinding(s,t)),A},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",N),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(b),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ce=null,ce=null;v.depth&&(ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=v.stencil?Ps:_s,Ce=v.stencil?Hr:Qi);let Oe={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};A=this.getBinding(),f=A.createProjectionLayer(Oe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new $t(f.textureWidth,f.textureHeight,{format:ni,type:Un,depthTexture:new Ss(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let xe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new $t(d.framebufferWidth,d.framebufferHeight,{format:ni,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(K){for(let le=0;le<K.removed.length;le++){let xe=K.removed[le],Ce=S.indexOf(xe);Ce>=0&&(S[Ce]=null,T[Ce].disconnect(xe))}for(let le=0;le<K.added.length;le++){let xe=K.added[le],Ce=S.indexOf(xe);if(Ce===-1){for(let Oe=0;Oe<T.length;Oe++)if(Oe>=S.length){S.push(xe),Ce=Oe;break}else if(S[Oe]===null){S[Oe]=xe,Ce=Oe;break}if(Ce===-1)break}let ce=T[Ce];ce&&ce.connect(xe)}}function H(K,le){le===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(le.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let le=K.near,xe=K.far;m.texture!==null&&(m.depthNear>0&&(le=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),k.near=P.near=_.near=le,k.far=P.far=_.far=xe,(D!==k.near||G!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),D=k.near,G=k.far),k.layers.mask=K.layers.mask|6,_.layers.mask=k.layers.mask&-5,P.layers.mask=k.layers.mask&-3;let Ce=K.parent,ce=k.cameras;H(k,Ce);for(let Oe=0;Oe<ce.length;Oe++)H(ce[Oe],Ce);k.projectionMatrix.copy(_.projectionMatrix),k.projectionMatrixInverse.copy(_.projectionMatrixInverse),F===null&&K.isPerspectiveCamera&&(F={camera:K,fov:K.fov,zoom:K.zoom}),j(K,k,Ce)};function j(K,le,xe){xe===null?K.matrix.copy(le.matrixWorld):(K.matrix.copy(xe.matrixWorld),K.matrix.invert(),K.matrix.multiply(le.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(le.projectionMatrix),K.projectionMatrixInverse.copy(le.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Fa*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(K){return u[K]};let $=null;function ae(K,le){if(h=le.getViewerPose(l||a),p=le,h!==null){let xe=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ce=!1;xe.length!==k.cameras.length&&(k.cameras.length=0,Ce=!0);for(let we=0;we<xe.length;we++){let Ue=xe[we],je=null;if(d!==null)je=d.getViewport(Ue);else{let ht=A.getViewSubImage(f,Ue);je=ht.viewport,we===0&&(e.setRenderTargetTextures(y,ht.colorTexture,ht.depthStencilTexture),e.setRenderTarget(y))}let Xe=B[we];Xe===void 0&&(Xe=new yn,Xe.layers.enable(we),Xe.viewport=new at,B[we]=Xe),Xe.matrix.fromArray(Ue.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Ue.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(je.x,je.y,je.width,je.height),we===0&&(k.matrix.copy(Xe.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ce===!0&&k.cameras.push(Xe)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){A=i.getBinding();let we=A.getDepthInformation(xe[0]);we&&we.isValid&&we.texture&&m.init(we,s.renderState)}if(ce&&ce.includes("camera-access")&&g){e.state.unbindTexture(),A=i.getBinding();for(let we=0;we<xe.length;we++){let Ue=xe[we].camera;if(Ue){let je=u[Ue];je||(je=new hl,u[Ue]=je);let Xe=A.getCameraImage(Ue);je.sourceTexture=Xe}}}}for(let xe=0;xe<T.length;xe++){let Ce=S[xe],ce=T[xe];Ce!==null&&ce!==void 0&&ce.update(Ce,le,l||a)}$&&$(K,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),p=null}let Ie=new cg;Ie.setAnimationLoop(ae),this.setAnimationLoop=function(K){$=K},this.dispose=function(){}}},jM=new Ge,bg=new He;bg.set(-1,0,0,0,1,0,0,0,1);ZM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rs=null;vh=class{constructor(e={}){let{canvas:t=L0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:A=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Un}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=d,m=new Set([UA,kA,FA]),u=new Set([Un,Qi,Ya,Hr,DA,IA]),v=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,S=null,b=[],C=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,P=!1,B=null,k=null,D=null,G=null;this._outputColorSpace=bt;let V=0,N=0,Q=null,H=-1,j=null,$=new at,ae=new at,Ie=null,K=new _e(0),le=0,xe=t.width,Ce=t.height,ce=1,Oe=null,Ot=null,we=new at(0,0,xe,Ce),Ue=new at(0,0,xe,Ce),je=!1,Xe=new nr,ht=new hA,zt=!1,Kt=!1,St=new Ge,En=new L,Zt=new at,Bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zn=!1;function An(){return Q===null?ce:1}let z=i;function Wn(E,O){return t.getContext(E,O)}let yt,vt,pe,hn,Ne,Ve,I,M,q,se,ie,he,ge,Z,ee,ue,U,te,J,de,Ae,fe,Le;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:A};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",ye,!1),z===null){let O="webgl2";if(z=Wn(O,E),z===null)throw Wn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(E){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ze("WebGLRenderer: "+E.message),E}function Ze(){yt=new A_(z),yt.init(),Ae=new qM(z,yt),vt=new $y(z,yt,e,Ae),pe=new QM(z,yt),vt.reversedDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),k=z.createFramebuffer(),D=z.createFramebuffer(),G=z.createFramebuffer(),hn=new u_(z),Ne=new RM,Ve=new WM(z,yt,pe,Ne,vt,Ae,hn),I=new c_(_),M=new p1(z),fe=new Ky(z,M),q=new h_(z,M,hn,fe),se=new p_(z,q,M,fe,hn),te=new d_(z,vt,Ve),ee=new e_(Ne),ie=new PM(_,I,yt,vt,fe,ee),he=new JM(_,Ne),ge=new DM,Z=new NM(yt),U=new Jy(_,I,pe,se,p,c),ue=new VM(_,se,vt),Le=new KM(z,hn,vt,pe),J=new Zy(z,yt,hn),de=new f_(z,yt,hn),hn.programs=ie.programs,_.capabilities=vt,_.extensions=yt,_.properties=Ne,_.renderLists=ge,_.shadowMap=ue,_.state=pe,_.info=hn}g!==Un&&(F=new g_(g,t.width,t.height,o,s,r));let oe=new ud(_,z);this.xr=oe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=yt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=yt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(E){E!==void 0&&(ce=E,this.setSize(xe,Ce,!1))},this.getSize=function(E){return E.set(xe,Ce)},this.setSize=function(E,O,Y=!0){if(oe.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=E,Ce=O,t.width=Math.floor(E*ce),t.height=Math.floor(O*ce),Y===!0&&(t.style.width=E+"px",t.style.height=O+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(xe*ce,Ce*ce).floor()},this.setDrawingBufferSize=function(E,O,Y){xe=E,Ce=O,ce=Y,t.width=Math.floor(E*Y),t.height=Math.floor(O*Y),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(g===Un){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy($)},this.getViewport=function(E){return E.copy(we)},this.setViewport=function(E,O,Y,W){E.isVector4?we.set(E.x,E.y,E.z,E.w):we.set(E,O,Y,W),pe.viewport($.copy(we).multiplyScalar(An()).round())},this.getScissor=function(E){return E.copy(Ue)},this.setScissor=function(E,O,Y,W){E.isVector4?Ue.set(E.x,E.y,E.z,E.w):Ue.set(E,O,Y,W),pe.scissor(ae.copy(Ue).multiplyScalar(An()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(E){pe.setScissorTest(je=E)},this.setOpaqueSort=function(E){Oe=E},this.setTransparentSort=function(E){Ot=E},this.getClearColor=function(E){return E.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,Y=!0){let W=0;if(E){let X=!1;if(Q!==null){let ve=Q.texture.format;X=m.has(ve)}if(X){let ve=Q.texture.type,Te=u.has(ve),me=U.getClearColor(),Se=U.getClearAlpha(),Be=me.r,Qe=me.g,it=me.b;Te?(v[0]=Be,v[1]=Qe,v[2]=it,v[3]=Se,z.clearBufferuiv(z.COLOR,0,v)):(x[0]=Be,x[1]=Qe,x[2]=it,x[3]=Se,z.clearBufferiv(z.COLOR,0,x))}else W|=z.COLOR_BUFFER_BIT}O&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),U.dispose(),ge.dispose(),Z.dispose(),Ve.dispose(),Ne.dispose(),I.dispose(),se.dispose(),q.dispose(),fe.dispose(),Le.dispose(),ie.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",om),oe.removeEventListener("sessionend",lm),Cr.stop()};function Fe(E){E.preventDefault(),el("WebGLRenderer: Context Lost."),P=!0}function Je(){el("WebGLRenderer: Context Restored."),P=!1;let E=hn.autoReset,O=ue.enabled,Y=ue.autoUpdate,W=ue.needsUpdate,X=ue.type;Ze(),hn.autoReset=E,ue.enabled=O,ue.autoUpdate=Y,ue.needsUpdate=W,ue.type=X}function ye(E){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function wt(E){let O=E.target;O.removeEventListener("dispose",wt),bn(O)}function bn(E){Ys(E),Ne.remove(E)}function Ys(E){let O=Ne.get(E).programs;O!==void 0&&(O.forEach(function(Y){ie.releaseProgram(Y)}),E.isShaderMaterial&&ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,Y,W,X,ve){O===null&&(O=Bn);let Te=X.isMesh&&X.matrixWorld.determinantAffine()<0,me=ox(E,O,Y,W,X);pe.setMaterial(W,Te);let Se=Y.index,Be=1;if(W.wireframe===!0){if(Se=q.getWireframeAttribute(Y),Se===void 0)return;Be=2}let Qe=Y.drawRange,it=Y.attributes.position,Pe=Qe.start*Be,st=(Qe.start+Qe.count)*Be;ve!==null&&(Pe=Math.max(Pe,ve.start*Be),st=Math.min(st,(ve.start+ve.count)*Be)),Se!==null?(Pe=Math.max(Pe,0),st=Math.min(st,Se.count)):it!=null&&(Pe=Math.max(Pe,0),st=Math.min(st,it.count));let rn=st-Pe;if(rn<0||rn===1/0)return;fe.setup(X,W,me,Y,Se);let Ct,Et=J;if(Se!==null&&(Ct=M.get(Se),Et=de,Et.setIndex(Ct)),X.isMesh)W.wireframe===!0?(pe.setLineWidth(W.wireframeLinewidth*An()),Et.setMode(z.LINES)):Et.setMode(z.TRIANGLES);else if(X.isLine){let Dn=W.linewidth;Dn===void 0&&(Dn=1),pe.setLineWidth(Dn*An()),X.isLineSegments?Et.setMode(z.LINES):X.isLineLoop?Et.setMode(z.LINE_LOOP):Et.setMode(z.LINE_STRIP)}else X.isPoints?Et.setMode(z.POINTS):X.isSprite&&Et.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))Et.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Dn=X._multiDrawStarts,Re=X._multiDrawCounts,qn=X._multiDrawCount,mt=Se?M.get(Se).bytesPerElement:1,Pr=Ne.get(W).currentProgram.getUniforms();for(let In=0;In<qn;In++)Pr.setValue(z,"_gl_DrawID",In),Et.render(Dn[In]/mt,Re[In])}else if(X.isInstancedMesh)Et.renderInstances(Pe,rn,X.count);else if(Y.isInstancedBufferGeometry){let Dn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Re=Math.min(Y.instanceCount,Dn);Et.renderInstances(Pe,rn,Re)}else Et.render(Pe,rn)};function am(E,O,Y,W){B!==null&&E.isNodeMaterial&&B.setObject(W,E),zt===!0&&ee.setState(E,Y,!1),E.transparent===!0&&E.side===Mt&&E.forceSinglePass===!1?(E.side=fn,E.needsUpdate=!0,Uo(E,O,W),E.side=is,E.needsUpdate=!0,Uo(E,O,W),E.side=Mt):Uo(E,O,W)}this.compile=function(E,O,Y=null){Y===null&&(Y=E),B!==null&&B.renderStart(E,O,Y),S=Z.get(Y),S.init(O),C.push(S),Y.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),E!==Y&&E.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),Kt=this.localClippingEnabled,zt=ee.init(this.clippingPlanes,Kt),zt===!0&&ee.setGlobalState(this.clippingPlanes,O),B!==null&&ue.render(S.state.shadowsArray,Y,O);let W=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ve=X.material;if(ve)if(Array.isArray(ve))for(let Te=0;Te<ve.length;Te++){let me=ve[Te];am(me,Y,O,X),W.add(me)}else am(ve,Y,O,X),W.add(ve)}),S=C.pop(),B!==null&&B.renderEnd(),W},this.compileAsync=function(E,O,Y=null){let W=this.compile(E,O,Y);return new Promise(X=>{function ve(){if(W.forEach(function(Te){let Se=Ne.get(Te).currentProgram;(Se===void 0||Se.isReady())&&W.delete(Te)}),W.size===0){X(E);return}setTimeout(ve,10)}yt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Xf=null;function rx(E){Xf&&Xf(E)}function om(){Cr.stop()}function lm(){Cr.start()}let Cr=new cg;Cr.setAnimationLoop(rx),typeof self<"u"&&Cr.setContext(self),this.setAnimationLoop=function(E){Xf=E,oe.setAnimationLoop(E),E===null?Cr.stop():Cr.start()},oe.addEventListener("sessionstart",om),oe.addEventListener("sessionend",lm),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;B!==null&&B.renderStart(E,O);let Y=oe.enabled===!0&&oe.isPresenting===!0,W=F!==null&&(Q===null||Y)&&F.begin(_,Q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(O),O=oe.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,O,Q),S=Z.get(E,C.length),S.init(O),S.state.textureUnits=Ve.getTextureUnits(),C.push(S),St.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ht.setFromArrayCamera(O):Xe.setFromProjectionMatrix(St,Mi,O.reversedDepth),Kt=this.localClippingEnabled,zt=ee.init(this.clippingPlanes,Kt),T=ge.get(E,b.length),T.init(),b.push(T),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Te=_.xr.getDepthSensingMesh();Te!==null&&Yf(Te,O,-1/0,_.sortObjects)}Yf(E,O,0,_.sortObjects),T.finish(),B!==null&&B.updateLights(S.state.lightsArray),_.sortObjects===!0&&T.sort(Oe,Ot),Zn=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Zn&&U.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),zt===!0&&ee.beginShadows();let X=S.state.shadowsArray;if(ue.render(X,E,O),zt===!0&&ee.endShadows(),(W&&F.hasRenderPass())===!1){let Te=T.opaque,me=T.transmissive;if(S.setupLights(),O.isArrayCamera){let Se=O.cameras;if(me.length>0)for(let Be=0,Qe=Se.length;Be<Qe;Be++){let it=Se[Be];Am(Te,me,E,it)}Zn&&U.render(E);for(let Be=0,Qe=Se.length;Be<Qe;Be++){let it=Se[Be];cm(T,E,it,it.viewport)}}else me.length>0&&Am(Te,me,E,O),Zn&&U.render(E),cm(T,E,O)}Q!==null&&N===0&&(Ve.updateMultisampleRenderTarget(Q),Ve.updateRenderTargetMipmap(Q)),W&&F.end(_),E.isScene===!0&&E.onAfterRender(_,E,O),fe.resetDefaultState(),H=-1,j=null,C.pop(),C.length>0?(S=C[C.length-1],Ve.setTextureUnits(S.state.textureUnits),zt===!0&&ee.setGlobalState(_.clippingPlanes,S.state.camera)):S=null,b.pop(),b.length>0?T=b[b.length-1]:T=null,B!==null&&B.renderEnd()};function Yf(E,O,Y,W){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Te=O.isArrayCamera?ht:Xe;if(!E.frustumCulled||E.intersectsFrustum(Te)){W&&Zt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(St);let me=se.update(E),Se=E.material;Se.visible&&T.push(E,me,Se,Y,Zt.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Te=O.isArrayCamera?ht:Xe;if(!E.frustumCulled||E.intersectsFrustum(Te)){let me=se.update(E),Se=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Zt.copy(E.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Zt.copy(me.boundingSphere.center)),Zt.applyMatrix4(E.matrixWorld).applyMatrix4(St)),Array.isArray(Se)){let Be=me.groups;for(let Qe=0,it=Be.length;Qe<it;Qe++){let Pe=Be[Qe],st=Se[Pe.materialIndex];st&&st.visible&&T.push(E,me,st,Y,Zt.z,Pe,O)}}else Se.visible&&T.push(E,me,Se,Y,Zt.z,null,O)}}}let ve=E.children;for(let Te=0,me=ve.length;Te<me;Te++)Yf(ve[Te],O,Y,W)}function cm(E,O,Y,W){let{opaque:X,transmissive:ve,transparent:Te}=E;S.setupLightsView(Y),zt===!0&&ee.setGlobalState(_.clippingPlanes,Y),W&&pe.viewport($.copy(W)),X.length>0&&wc(X,O,Y),ve.length>0&&wc(ve,O,Y),Te.length>0&&wc(Te,O,Y),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Am(E,O,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Pe=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new $t(1,1,{generateMipmaps:!0,type:Pe?un:Un,minFilter:Jn,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let ve=S.state.transmissionRenderTarget[W.id],Te=W.viewport||$;ve.setSize(Te.z*_.transmissionResolutionScale,Te.w*_.transmissionResolutionScale);let me=_.getRenderTarget(),Se=_.getActiveCubeFace(),Be=_.getActiveMipmapLevel();_.setRenderTarget(ve),_.getClearColor(K),le=_.getClearAlpha(),le<1&&_.setClearColor(16777215,.5),_.clear(),Zn&&U.render(Y);let Qe=_.toneMapping;_.toneMapping=ss;let it=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),zt===!0&&ee.setGlobalState(_.clippingPlanes,W),wc(E,Y,W),Ve.updateMultisampleRenderTarget(ve),Ve.updateRenderTargetMipmap(ve),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let st=0,rn=O.length;st<rn;st++){let Ct=O[st],{object:Et,geometry:Dn,material:Re,group:qn}=Ct;if(Re.side===Mt&&Et.layers.test(W.layers)){let mt=Re.side;Re.side=fn,Re.needsUpdate=!0,hm(Et,Y,W,Dn,Re,qn),Re.side=mt,Re.needsUpdate=!0,Pe=!0}}Pe===!0&&(Ve.updateMultisampleRenderTarget(ve),Ve.updateRenderTargetMipmap(ve))}_.setRenderTarget(me,Se,Be),_.setClearColor(K,le),it!==void 0&&(W.viewport=it),_.toneMapping=Qe}function wc(E,O,Y){let W=O.isScene===!0?O.overrideMaterial:null;for(let X=0,ve=E.length;X<ve;X++){let Te=E[X],{object:me,geometry:Se,group:Be}=Te,Qe=Te.material;Qe.allowOverride===!0&&W!==null&&(Qe=W),me.layers.test(Y.layers)&&hm(me,O,Y,Se,Qe,Be)}}function hm(E,O,Y,W,X,ve){B!==null&&X.isNodeMaterial&&B.setObject(E,X),E.onBeforeRender(_,O,Y,W,X,ve),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(_,O,Y,W,E,ve),X.transparent===!0&&X.side===Mt&&X.forceSinglePass===!1?(X.side=fn,X.needsUpdate=!0,_.renderBufferDirect(Y,O,W,X,E,ve),X.side=is,X.needsUpdate=!0,_.renderBufferDirect(Y,O,W,X,E,ve),X.side=Mt):_.renderBufferDirect(Y,O,W,X,E,ve),E.onAfterRender(_,O,Y,W,X,ve)}function fm(E){let O=0;for(let Y of E)Y.texture!==null&&O++;return O}function Uo(E,O,Y){O.isScene!==!0&&(O=Bn);let W=Ne.get(E),X=S.state.lights,ve=S.state.shadowsArray,Te=X.state.version,me=ie.getParameters(E,X.state,ve,O,Y,S.state.lightProbeGridArray),Se=ie.getProgramCacheKey(me),Be=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let Qe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=I.get(E.envMap||W.environment,Qe),W.envMapRotation=W.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Be===void 0&&(E.addEventListener("dispose",wt),Be=new Map,W.programs=Be,W.programVariants=new Map);let it=Be.get(Se);if(it!==void 0){if(W.currentProgram===it&&W.lightsStateVersion===Te)return dm(E,me),it}else me.uniforms=ie.getUniforms(E),B!==null&&E.isNodeMaterial&&B.build(E,Y,me),E.onBeforeCompile(me,_),it=ie.acquireProgram(me,Se),Be.set(Se,it),W.uniforms=me.uniforms;let Pe=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pe.clippingPlanes=ee.uniform),dm(E,me),W.needsLights=cx(E),W.lightsStateVersion=Te,W.needsLights&&(Pe.ambientLightColor.value=X.state.ambient,Pe.lightProbe.value=X.state.probe,Pe.sunLights.value=X.state.sun,Pe.sunLightShadows.value=X.state.sunShadow,Pe.directionalLights.value=X.state.directional,Pe.directionalLightShadows.value=X.state.directionalShadow,Pe.spotLights.value=X.state.spot,Pe.spotLightShadows.value=X.state.spotShadow,Pe.rectAreaLights.value=X.state.rectArea,Pe.ltc_1.value=X.state.rectAreaLTC1,Pe.ltc_2.value=X.state.rectAreaLTC2,Pe.pointLights.value=X.state.point,Pe.pointLightShadows.value=X.state.pointShadow,Pe.hemisphereLights.value=X.state.hemi,Pe.sunShadowMatrix.value=X.state.sunShadowMatrix,Pe.sunShadowCascade.value=X.state.sunShadowCascade,Pe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Pe.spotLightMatrix.value=X.state.spotLightMatrix,Pe.spotLightMap.value=X.state.spotLightMap,Pe.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=fm(S.state.lightProbeGridArray),W.currentProgram=it,W.uniformsList=null,it}function ax(E,O,Y,W,X){let ve=Ne.get(E),Te=ve.currentProgram.id+","+W+","+X,me=ve.programVariants.get(Te);return me===void 0?(me=Uo(E,O,Y),ve.programVariants.set(Te,me)):(ve.currentProgram=me,ve.uniformsList=null,ve.outputColorSpace=W,ve.toneMapping=X),me}function um(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Ja.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function dm(E,O){let Y=Ne.get(E);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function ox(E,O,Y,W,X){O.isScene!==!0&&(O=Bn),Ve.resetTextureUnits();let ve=O.fog,Te=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,me=Q===null?_.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:nt.workingColorSpace,Se=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Be=I.get(W.envMap||Te,Se),Qe=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,it=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Pe=!!Y.morphAttributes.position,st=!!Y.morphAttributes.normal,rn=!!Y.morphAttributes.color,Ct=ss;W.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ct=_.toneMapping);let Et=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Dn=Et!==void 0?Et.length:0,Re=Ne.get(W),qn=S.state.lights;if(zt===!0&&(Kt===!0||E!==j)){let Vt=E===j&&W.id===H;ee.setState(W,E,Vt)}let mt=!1,Pr=!1;W.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==qn.state.version||X.isBatchedMesh&&Re.batching===!1||!X.isBatchedMesh&&Re.batching===!0||X.isBatchedMesh&&Re.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Re.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Re.instancing===!1||!X.isInstancedMesh&&Re.instancing===!0||X.isSkinnedMesh&&Re.skinning===!1||!X.isSkinnedMesh&&Re.skinning===!0||X.isInstancedMesh&&Re.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Re.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Re.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Re.instancingMorph===!1&&X.morphTexture!==null||Re.envMap!==Be||W.fog===!0&&Re.fog!==ve||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ee.numPlanes||Re.numIntersection!==ee.numIntersection)||Re.vertexAlphas!==Qe||Re.vertexTangents!==it||Re.morphTargets!==Pe||Re.morphNormals!==st||Re.morphColors!==rn||Re.morphTargetsCount!==Dn||Re.numLightProbeGrids!==fm(S.state.lightProbeGridArray)?mt=!0:(Re.outputColorSpace!==me||Re.toneMapping!==Ct)&&(Pr=!0):(mt=!0,Re.__version=W.version);let In=Re.currentProgram;(mt===!0||Pr===!0)&&(In=Pr===!0?ax(W,O,X,me,Ct):Uo(W,O,X),B&&W.isNodeMaterial&&B.onUpdateProgram(W,In,Re));let yc=!1,js=!1,Rr=!1,ft=In.getUniforms(),Tn=Re.uniforms;if(pe.useProgram(In.program)&&(yc=!0,js=!0,Rr=!0),W.id!==H&&(H=W.id,js=!0),yc||j!==E){pe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ft.setValue(z,"projectionMatrix",E.projectionMatrix),ft.setValue(z,"viewMatrix",E.matrixWorldInverse);let xn=ft.map.cameraPosition;xn!==void 0&&xn.setValue(z,En.setFromMatrixPosition(E.matrixWorld)),vt.logarithmicDepthBuffer&&ft.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ft.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),j!==E&&(j=E,js=!0,Rr=!0)}if(Re.needsLights&&(qn.state.sunShadowMap.length>0&&ft.setValue(z,"sunShadowMap",qn.state.sunShadowMap,Ve),qn.state.directionalShadowMap.length>0&&ft.setValue(z,"directionalShadowMap",qn.state.directionalShadowMap,Ve),qn.state.spotShadowMap.length>0&&ft.setValue(z,"spotShadowMap",qn.state.spotShadowMap,Ve),qn.state.pointShadowMap.length>0&&ft.setValue(z,"pointShadowMap",qn.state.pointShadowMap,Ve)),X.isSkinnedMesh){ft.setOptional(z,X,"bindMatrix"),ft.setOptional(z,X,"bindMatrixInverse");let Vt=X.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),ft.setValue(z,"boneTexture",Vt.boneTexture,Ve))}X.isBatchedMesh&&(ft.setOptional(z,X,"batchingTexture"),ft.setValue(z,"batchingTexture",X._matricesTexture,Ve),ft.setOptional(z,X,"batchingIdTexture"),ft.setValue(z,"batchingIdTexture",X._indirectTexture,Ve),ft.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&ft.setValue(z,"batchingColorTexture",X._colorsTexture,Ve));let ki=Y.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&te.update(X,Y,In),(js||Re.receiveShadow!==X.receiveShadow)&&(Re.receiveShadow=X.receiveShadow,ft.setValue(z,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(Tn.envMapIntensity.value=O.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=$M()),js){if(ft.setValue(z,"toneMappingExposure",_.toneMappingExposure),Re.needsLights&&lx(Tn,Rr),ve&&W.fog===!0&&he.refreshFogUniforms(Tn,ve),he.refreshMaterialUniforms(Tn,W,ce,Ce,S.state.transmissionRenderTarget[E.id]),Re.needsLights&&Re.numLightProbeGrids>0){let Vt=y,xn=0;for(let ps of S.state.lightProbeGridArray)ps.texture!==null&&(Vt.textures[xn]=ps.texture,Vt.min[xn]=ps.boundingBox.min,Vt.max[xn]=ps.boundingBox.max,Vt.resolution[xn]=ps.resolution,xn++);for(let ps in Vt)Vt[ps].length=xn;Tn.probesSH.value=Vt.textures,Tn.probesMin.value=Vt.min,Tn.probesMax.value=Vt.max,Tn.probesResolution.value=Vt.resolution}Ja.upload(z,um(Re),Tn,Ve)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ja.upload(z,um(Re),Tn,Ve),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ft.setValue(z,"center",X.center),ft.setValue(z,"modelViewMatrix",X.modelViewMatrix),ft.setValue(z,"normalMatrix",X.normalMatrix),ft.setValue(z,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Vt=W.uniformsGroups;for(let xn=0,ps=Vt.length;xn<ps;xn++){let mm=Vt[xn];Le.update(mm,In),Le.bind(mm,In)}}return In}function lx(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function cx(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(E,O,Y){let W=Ne.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ne.get(E.texture).__webglTexture=O,Ne.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let Y=Ne.get(E);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,Y=0){Q=E,V=O,N=Y;let W=null,X=!1,ve=!1;if(E){let me=Ne.get(E);if(me.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(z.FRAMEBUFFER,me.__webglFramebuffer),$.copy(E.viewport),ae.copy(E.scissor),Ie=E.scissorTest,pe.viewport($),pe.scissor(ae),pe.setScissorTest(Ie),H=-1;return}else if(me.__webglFramebuffer===void 0)Ve.setupRenderTarget(E);else if(me.__hasExternalTextures)Ve.rebindTextures(E,Ne.get(E.texture).__webglTexture,Ne.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Qe=E.depthTexture;if(me.__boundDepthTexture!==Qe){if(Qe!==null&&Ne.has(Qe)&&(E.width!==Qe.image.width||E.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(E)}}let Se=E.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ve=!0);let Be=Ne.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Be[O])?W=Be[O][Y]:W=Be[O],X=!0):E.samples>0&&Ve.useMultisampledRTT(E)===!1?W=Ne.get(E).__webglMultisampledFramebuffer:Array.isArray(Be)?W=Be[Y]:W=Be,$.copy(E.viewport),ae.copy(E.scissor),Ie=E.scissorTest}else $.copy(we).multiplyScalar(ce).floor(),ae.copy(Ue).multiplyScalar(ce).floor(),Ie=je;if(Y!==0&&(W=k),pe.bindFramebuffer(z.FRAMEBUFFER,W)&&pe.drawBuffers(E,W),pe.viewport($),pe.scissor(ae),pe.setScissorTest(Ie),X){let me=Ne.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,me.__webglTexture,Y)}else if(ve){let me=O;for(let Se=0;Se<E.textures.length;Se++){let Be=Ne.get(E.textures[Se]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Se,Be.__webglTexture,Y,me)}}else if(E!==null&&Y!==0){let me=Ne.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,me.__webglTexture,Y)}H=-1};function pm(E){let O=Ne.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=vt.textureFormatReadable(E.format),O.__typeReadable=vt.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,Y,W,X,ve,Te,me=0){if(!(E&&E.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te],Array.isArray(Se)&&(Se=Se[0])),Se){pe.bindFramebuffer(z.FRAMEBUFFER,Se);try{let Be=E.textures[me],Qe=Be.format,it=Be.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+me);let Pe=pm(Be);if(Pe.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-W&&Y>=0&&Y<=E.height-X&&z.readPixels(O,Y,W,X,Ae.convert(Qe),Ae.convert(it),ve)}finally{let Be=Q!==null?Ne.get(Q).__webglFramebuffer:null;pe.bindFramebuffer(z.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(E,O,Y,W,X,ve,Te,me=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te],Array.isArray(Se)&&(Se=Se[0])),Se)if(O>=0&&O<=E.width-W&&Y>=0&&Y<=E.height-X){pe.bindFramebuffer(z.FRAMEBUFFER,Se);let Be=E.textures[me],Qe=Be.format,it=Be.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+me);let Pe=pm(Be);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,st),z.bufferData(z.PIXEL_PACK_BUFFER,ve.byteLength,z.STREAM_READ),z.readPixels(O,Y,W,X,Ae.convert(Qe),Ae.convert(it),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let rn=Q!==null?Ne.get(Q).__webglFramebuffer:null;pe.bindFramebuffer(z.FRAMEBUFFER,rn);let Ct=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await k0(z,Ct,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,st),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ve),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(st),z.deleteSync(Ct),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(E.image.width*W),ve=Math.floor(E.image.height*W),Te=O!==null?O.x:0,me=O!==null?O.y:0;Ve.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,Te,me,X,ve),pe.unbindTexture()},this.copyTextureToTexture=function(E,O,Y=null,W=null,X=0,ve=0){let Te,me,Se,Be,Qe,it,Pe,st,rn,Ct=E.isCompressedTexture?E.mipmaps[ve]:E.image;if(Y!==null)Te=Y.max.x-Y.min.x,me=Y.max.y-Y.min.y,Se=Y.isBox3?Y.max.z-Y.min.z:1,Be=Y.min.x,Qe=Y.min.y,it=Y.isBox3?Y.min.z:0;else{let ft=Math.pow(2,-X);Te=Math.floor(Ct.width*ft),me=Math.floor(Ct.height*ft),E.isDataArrayTexture?Se=Ct.depth:E.isData3DTexture?Se=Math.floor(Ct.depth*ft):Se=1,Be=0,Qe=0,it=0}W!==null?(Pe=W.x,st=W.y,rn=W.z):(Pe=0,st=0,rn=0);let Et=Ae.convert(O.format),Dn=Ae.convert(O.type),Re;O.isData3DTexture?(Ve.setTexture3D(O,0),Re=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ve.setTexture2DArray(O,0),Re=z.TEXTURE_2D_ARRAY):(Ve.setTexture2D(O,0),Re=z.TEXTURE_2D),pe.activeTexture(z.TEXTURE0),pe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),pe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),pe.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let qn=pe.getParameter(z.UNPACK_ROW_LENGTH),mt=pe.getParameter(z.UNPACK_IMAGE_HEIGHT),Pr=pe.getParameter(z.UNPACK_SKIP_PIXELS),In=pe.getParameter(z.UNPACK_SKIP_ROWS),yc=pe.getParameter(z.UNPACK_SKIP_IMAGES);pe.pixelStorei(z.UNPACK_ROW_LENGTH,Ct.width),pe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ct.height),pe.pixelStorei(z.UNPACK_SKIP_PIXELS,Be),pe.pixelStorei(z.UNPACK_SKIP_ROWS,Qe),pe.pixelStorei(z.UNPACK_SKIP_IMAGES,it);let js=E.isDataArrayTexture||E.isData3DTexture,Rr=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let ft=Ne.get(E),Tn=Ne.get(O),ki=Ne.get(ft.__renderTarget),Vt=Ne.get(Tn.__renderTarget);pe.bindFramebuffer(z.READ_FRAMEBUFFER,ki.__webglFramebuffer),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let xn=0;xn<Se;xn++)js&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ne.get(E).__webglTexture,X,it+xn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ne.get(O).__webglTexture,ve,rn+xn)),z.blitFramebuffer(Be,Qe,Be+Te,Qe+me,Pe,st,Pe+Te,st+me,z.DEPTH_BUFFER_BIT,z.NEAREST);pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Ne.has(E)){let ft=Ne.get(E),Tn=Ne.get(O);pe.bindFramebuffer(z.READ_FRAMEBUFFER,D),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,G);for(let ki=0;ki<Se;ki++)js?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ft.__webglTexture,X,it+ki):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ft.__webglTexture,X),Rr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Tn.__webglTexture,ve,rn+ki):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Tn.__webglTexture,ve),X!==0?z.blitFramebuffer(Be,Qe,Be+Te,Qe+me,Pe,st,Pe+Te,st+me,z.COLOR_BUFFER_BIT,z.NEAREST):Rr?z.copyTexSubImage3D(Re,ve,Pe,st,rn+ki,Be,Qe,Te,me):z.copyTexSubImage2D(Re,ve,Pe,st,Be,Qe,Te,me);pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Rr?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Re,ve,Pe,st,rn,Te,me,Se,Et,Dn,Ct.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Re,ve,Pe,st,rn,Te,me,Se,Et,Ct.data):z.texSubImage3D(Re,ve,Pe,st,rn,Te,me,Se,Et,Dn,Ct):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ve,Pe,st,Te,me,Et,Dn,Ct.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ve,Pe,st,Ct.width,Ct.height,Et,Ct.data):z.texSubImage2D(z.TEXTURE_2D,ve,Pe,st,Te,me,Et,Dn,Ct);pe.pixelStorei(z.UNPACK_ROW_LENGTH,qn),pe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,mt),pe.pixelStorei(z.UNPACK_SKIP_PIXELS,Pr),pe.pixelStorei(z.UNPACK_SKIP_ROWS,In),pe.pixelStorei(z.UNPACK_SKIP_IMAGES,yc),ve===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Re),pe.unbindTexture()},this.initRenderTarget=function(E){Ne.get(E).__webglFramebuffer===void 0&&Ve.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ve.setTextureCube(E,0):E.isData3DTexture?Ve.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ve.setTexture2DArray(E,0):Ve.setTexture2D(E,0),pe.unbindTexture()},this.resetState=function(){V=0,N=0,Q=null,pe.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}});var ii,wh=et(()=>{ii={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR","clavL","fore2L","index1L","index2L","index3L","middle1L","middle2L","middle3L","ring1L","ring2L","ring3L","pinky1L","pinky2L","pinky3L","thumb1L","thumb2L","thumb3L","clavR","fore2R","index1R","index2R","index3R","middle1R","middle2R","middle3R","ring1R","ring2R","ring3R","pinky1R","pinky2R","pinky3R","thumb1R","thumb2R","thumb3R","beltL1","beltL2","beltL3","beltR1","beltR2","beltR3","bandL1","bandL2","bandL3","bandR1","bandR2","bandR3"],kinds:{M:{eye:[.0308,1.3825,.0897],r:.0137,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}},F:{eye:[.0319,1.3782,.097],r:.0153,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[-0,1.22,.00485],head:[-0,1.2798,.0323],armL:[.126,1.16,-.01],foreL:[.25563,.97487,-.01],handL:[.37608,.80285,-.01],armR:[-.126,1.16,-.01],foreR:[-.25563,.97487,-.01],handR:[-.37608,.80285,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.31826,.88542,-.01],index1L:[.41947,.73775,.02381],index2L:[.43568,.71459,.02522],index3L:[.44955,.69479,.02643],middle1L:[.42035,.73997,98e-5],middle2L:[.43901,.71334,.00131],middle3L:[.45401,.6919,.00157],ring1L:[.41724,.74372,-.02098],ring2L:[.43515,.71813,-.02192],ring3L:[.44928,.69796,-.02266],pinky1L:[.41072,.75011,-.03916],pinky2L:[.42645,.72766,-.04163],pinky3L:[.44003,.70826,-.04376],thumb1L:[.36709,.80004,.0167],thumb2L:[.36952,.77074,.02928],thumb3L:[.37197,.74156,.04169],clavR:[-.024,1.16,0],fore2R:[-.31826,.88542,-.01],index1R:[-.41947,.73775,.02381],index2R:[-.43568,.71459,.02522],index3R:[-.44955,.69479,.02643],middle1R:[-.42035,.73997,98e-5],middle2R:[-.43901,.71334,.00131],middle3R:[-.45401,.6919,.00157],ring1R:[-.41724,.74372,-.02098],ring2R:[-.43515,.71813,-.02192],ring3R:[-.44928,.69796,-.02266],pinky1R:[-.41072,.75011,-.03916],pinky2R:[-.42645,.72766,-.04163],pinky3R:[-.44003,.70826,-.04376],thumb1R:[-.36709,.80004,.0167],thumb2R:[-.36952,.77074,.02928],thumb3R:[-.37197,.74156,.04169],beltL1:[-0,1.2798,.0323],beltL2:[-0,1.2798,.0323],beltL3:[-0,1.2798,.0323],beltR1:[-0,1.2798,.0323],beltR2:[-0,1.2798,.0323],beltR3:[-0,1.2798,.0323],bandL1:[-0,1.2798,.0323],bandL2:[-0,1.2798,.0323],bandL3:[-0,1.2798,.0323],bandR1:[-0,1.2798,.0323],bandR2:[-0,1.2798,.0323],bandR3:[-0,1.2798,.0323]}},C:{bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.40411,.80338,-.006],fore2L:[.40411,.80338,-.006],index1L:[.40411,.80338,-.006],index2L:[.40411,.80338,-.006],index3L:[.40411,.80338,-.006],middle1L:[.40411,.80338,-.006],middle2L:[.40411,.80338,-.006],middle3L:[.40411,.80338,-.006],ring1L:[.40411,.80338,-.006],ring2L:[.40411,.80338,-.006],ring3L:[.40411,.80338,-.006],pinky1L:[.40411,.80338,-.006],pinky2L:[.40411,.80338,-.006],pinky3L:[.40411,.80338,-.006],thumb1L:[.40411,.80338,-.006],thumb2L:[.40411,.80338,-.006],thumb3L:[.40411,.80338,-.006],clavR:[-.40411,.80338,-.006],fore2R:[-.40411,.80338,-.006],index1R:[-.40411,.80338,-.006],index2R:[-.40411,.80338,-.006],index3R:[-.40411,.80338,-.006],middle1R:[-.40411,.80338,-.006],middle2R:[-.40411,.80338,-.006],middle3R:[-.40411,.80338,-.006],ring1R:[-.40411,.80338,-.006],ring2R:[-.40411,.80338,-.006],ring3R:[-.40411,.80338,-.006],pinky1R:[-.40411,.80338,-.006],pinky2R:[-.40411,.80338,-.006],pinky3R:[-.40411,.80338,-.006],thumb1R:[-.40411,.80338,-.006],thumb2R:[-.40411,.80338,-.006],thumb3R:[-.40411,.80338,-.006],beltL1:[0,1.3,0],beltL2:[0,1.3,0],beltL3:[0,1.3,0],beltR1:[0,1.3,0],beltR2:[0,1.3,0],beltR3:[0,1.3,0],bandL1:[0,1.3,0],bandL2:[0,1.3,0],bandL3:[0,1.3,0],bandR1:[0,1.3,0],bandR2:[0,1.3,0],bandR3:[0,1.3,0]}}},meshes:{kitM:{n:13574,t:27072,pos:0,nrm:81444,za:135740,si:162888,sw:217184,idx:271480},skinM:{n:5085,t:8423,pos:480096,nrm:510608,za:530948,si:541120,sw:561460,idx:581800,uv:632340},eyesM:{n:556,t:768,pos:691532,nrm:694868,za:697092,si:698204,sw:700428,idx:702652,uv:707260},browsM:{n:646,t:984,pos:711620,nrm:715496,za:718080,si:719372,sw:721956,idx:724540,uv:730444},hairM_parted:{n:757,t:1301,pos:736052,nrm:740596,za:743624,si:745140,sw:748168,idx:751196,uv:759004},bandM_parted:{n:280,t:480,pos:772308,nrm:773988,za:775108,si:775668,sw:776788,idx:777908},hairM_buzz:{n:466,t:830,pos:780788,nrm:783584,za:785448,si:786380,sw:788244,idx:790108,uv:795088},bandM_buzz:{n:280,t:480,pos:804448,nrm:806128,za:807248,si:807808,sw:808928,idx:810048},hairM_long:{n:3080,t:2906,pos:812928,nrm:831408,za:843728,si:849888,sw:862208,idx:874528,uv:891964},bandM_long:{n:280,t:480,pos:915676,nrm:917356,za:918476,si:919036,sw:920156,idx:921276},hairM_knot:{n:3153,t:2952,pos:924156,nrm:943076,za:955688,si:961996,sw:974608,idx:987220,uv:1004932},bandM_knot:{n:280,t:480,pos:1028796,nrm:1030476,za:1031596,si:1032156,sw:1033276,idx:1034396},hairM_spikes:{n:1218,t:2330,pos:1037276,nrm:1044584,za:1049456,si:1051892,sw:1056764,idx:1061636,uv:1075616},bandM_spikes:{n:280,t:480,pos:1091948,nrm:1093628,za:1094748,si:1095308,sw:1096428,idx:1097548},hairM_curls:{n:2200,t:4430,pos:1100428,nrm:1113628,za:1122428,si:1126828,sw:1135628,idx:1144428,uv:1171008},bandM_curls:{n:280,t:480,pos:1191324,nrm:1193004,za:1194124,si:1194684,sw:1195804,idx:1196924},beardM:{n:596,t:1034,pos:1199804,nrm:1203380,za:1205764,si:1206956,sw:1209340,idx:1211724,uv:1217928},lowM:{n:1528,t:2599,pos:1224252,nrm:1233420,za:1239532,si:1242588,sw:1248700,idx:1254812},tinyM:{n:584,t:900,pos:1270408,nrm:1273912,za:1276248,si:1277416,sw:1279752,idx:1282088},kitF:{n:13574,t:27072,pos:1287488,nrm:1368932,za:1423228,si:1450376,sw:1504672,idx:1558968},skinF:{n:5073,t:8447,pos:1767720,nrm:1798160,za:1818452,si:1828600,sw:1848892,idx:1869184,uv:1919868},eyesF:{n:556,t:768,pos:1978884,nrm:1982220,za:1984444,si:1985556,sw:1987780,idx:1990004,uv:1994612},browsF:{n:912,t:1480,pos:1998944,nrm:2004416,za:2008064,si:2009888,sw:2013536,idx:2017184,uv:2026064},hairF_buns:{n:3502,t:3284,pos:2032684,nrm:2053696,za:2067704,si:2074708,sw:2088716,idx:2102724,uv:2122428},bandF_buns:{n:280,t:480,pos:2147708,nrm:2149388,za:2150508,si:2151068,sw:2152188,idx:2153308},hairF_long:{n:3080,t:2906,pos:2156188,nrm:2174668,za:2186988,si:2193148,sw:2205468,idx:2217788,uv:2235224},bandF_long:{n:280,t:480,pos:2258940,nrm:2260620,za:2261740,si:2262300,sw:2263420,idx:2264540},hairF_buzz:{n:466,t:830,pos:2267420,nrm:2270216,za:2272080,si:2273012,sw:2274876,idx:2276740,uv:2281720},bandF_buzz:{n:280,t:480,pos:2291080,nrm:2292760,za:2293880,si:2294440,sw:2295560,idx:2296680},hairF_parted:{n:757,t:1301,pos:2299560,nrm:2304104,za:2307132,si:2308648,sw:2311676,idx:2314704,uv:2322512},bandF_parted:{n:280,t:480,pos:2335844,nrm:2337524,za:2338644,si:2339204,sw:2340324,idx:2341444},hairF_knot:{n:3153,t:2952,pos:2344324,nrm:2363244,za:2375856,si:2382164,sw:2394776,idx:2407388,uv:2425100},bandF_knot:{n:280,t:480,pos:2448964,nrm:2450644,za:2451764,si:2452324,sw:2453444,idx:2454564},hairF_spikes:{n:1218,t:2330,pos:2457444,nrm:2464752,za:2469624,si:2472060,sw:2476932,idx:2481804,uv:2495784},bandF_spikes:{n:280,t:480,pos:2512120,nrm:2513800,za:2514920,si:2515480,sw:2516600,idx:2517720},hairF_curls:{n:2221,t:4430,pos:2520600,nrm:2533928,za:2542812,si:2547256,sw:2556140,idx:2565024,uv:2591604},bandF_curls:{n:280,t:480,pos:2611988,nrm:2613668,za:2614788,si:2615348,sw:2616468,idx:2617588},lowF:{n:1524,t:2599,pos:2620468,nrm:2629612,za:2635708,si:2638756,sw:2644852,idx:2650948},tinyF:{n:578,t:900,pos:2666544,nrm:2670012,za:2672324,si:2673480,sw:2675792,idx:2678104},crowd:{n:322,t:617,pos:2915640,nrm:2917572,za:2918860,si:2919504,sw:2920792,idx:2922080}},tex:{skinM:[2683504,26438],skinF:[2709944,25190],nrmM:[2735136,50494],nrmF:[2785632,37482],eye:[2823116,2374],hair1:[2825492,10012],hn1:[2835504,29722],hair2:[2865228,12256],hn2:[2877484,38154]},lod:{kitM:{mid:[433912,6110],far:[470572,1587]},skinM:{mid:[652680,5183],far:[683780,1292]},eyesM:{mid:[709484,296],far:[711260,60]},browsM:{mid:[733028,414],far:[735512,90]},hairM_parted:{mid:[762032,1301],far:[769840,411]},hairM_buzz:{mid:[796952,830],far:[801932,419]},hairM_long:{mid:[904284,1493],far:[913244,405]},hairM_knot:{mid:[1017544,1465],far:[1026336,410]},hairM_spikes:{mid:[1080488,1490],far:[1089428,420]},hairM_curls:{mid:[1179808,1500],far:[1188808,419]},beardM:{mid:[1220312,499],far:[1223308,157]},kitF:{mid:[1721400,6122],far:[1758132,1598]},skinF:{mid:[1940160,5176],far:[1971216,1278]},eyesF:{mid:[1996836,292],far:[1998588,59]},browsF:{mid:[2029712,407],far:[2032156,88]},hairF_buns:{mid:[2136436,1463],far:[2145216,415]},hairF_long:{mid:[2247544,1493],far:[2256504,406]},hairF_buzz:{mid:[2283584,830],far:[2288564,419]},hairF_parted:{mid:[2325540,1301],far:[2333348,416]},hairF_knot:{mid:[2437712,1463],far:[2446492,412]},hairF_spikes:{mid:[2500656,1493],far:[2509616,417]},hairF_curls:{mid:[2600488,1497],far:[2609472,419]}},bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}}});function Mh(n,e,t){yh.copy(e).negate(),dd.crossVectors(yh,t).normalize();let i=i2.crossVectors(dd,yh).normalize();return wg.makeBasis(dd,yh,i),n.setFromRotationMatrix(wg)}function _g(n="M"){return bd.map((e,t)=>{let i=new za;return i.name=e,i.position.copy(no[n].rest[t]),i})}function Sg(n,e,t="M"){let{rest:i,LEN:s}=no[t];Ol.setFromEuler(_h.set(e[R.ppitch],e[R.pyaw],e[R.proll],"YXZ")),Ls.setFromEuler(_h.set(e[R.cpitch],e[R.cyaw],e[R.croll],"YXZ")),pd.slerpQuaternions(Ol,Ls,.5);let r=n[0];r.position.copy(i[0]).add(Is.set(e[R.px],e[R.py],e[R.pz])),r.quaternion.copy(Ol);let a=n[1];a.position.copy(i[1]).sub(i[0]).applyQuaternion(Ol).add(r.position),a.quaternion.copy(pd);let o=n[2];o.position.copy(i[2]).sub(i[1]).applyQuaternion(pd).add(a.position),o.quaternion.copy(Ls),md.setFromEuler(_h.set(e[R.hpitch],e[R.hyaw],0,"YXZ"));let c=n[3];c.position.copy(i[3]).sub(i[2]).applyQuaternion(Ls).add(o.position),c.quaternion.slerpQuaternions(Ls,md,.45);let l=n[4];l.position.copy(i[4]).sub(i[3]).applyQuaternion(c.quaternion).add(c.position),l.quaternion.copy(md);for(let h=0;h<2;h++){let A=h?-1:1,f=h?R.R:R.L,d=h?"R":"L",p=h?to.R:to.L;Za.copy(i[p]).sub(i[0]).applyQuaternion(Ol).add(r.position),cr.set(e[f],e[f+1],e[f+2]),Ci.subVectors(cr,Za);let g=Ci.length(),m=(s.th+s.sh)*.9995;g>m&&(Ci.multiplyScalar(m/g),cr.copy(Za).add(Ci),g=m),Ci.divideScalar(g);let u=A*e[f+6];Fs.set(Math.sin(u),0,Math.cos(u)).applyQuaternion(tn.setFromAxisAngle(xg,e[R.pyaw]*.6)),Fs.addScaledVector(Ci,-Fs.dot(Ci)),Fs.lengthSq()<.02&&Fs.set(0,Ci.z>0?1:-1,0).addScaledVector(Ci,-Ci.y*(Ci.z>0?1:-1)),Fs.normalize();let v=(s.th*s.th+g*g-s.sh*s.sh)/(2*g),x=Math.sqrt(Math.max(0,s.th*s.th-v*v));Sh.copy(Za).addScaledVector(Ci,v).addScaledVector(Fs,x);let y=n[p],T=n[p+1],S=n[p+2],b=n[p+3];y.position.copy(Za),Mh(y.quaternion,Is.subVectors(Sh,Za).normalize(),Fs),T.position.copy(Sh),Mh(T.quaternion,Is.subVectors(cr,Sh).normalize(),Fs),Eh.setFromEuler(_h.set(e[f+3],A*e[f+4],A*e[f+5],"YXZ")),S.position.copy(cr),S.quaternion.copy(Eh),b.position.copy(i[p+3]).sub(i[p+2]).applyQuaternion(Eh).add(cr);let C=cr.y<.24&&e[f+3]>0?Math.min(e[f+3],.75)*ph.smoothstep(.26-cr.y,0,.08):0;b.quaternion.copy(Eh).multiply(tn.setFromAxisAngle(Th,-C));let F=h?R.AR:R.AL,_=h?to.AR:to.AL,P=n[_],B=n[_+1],k=n[_+2],D=wd[d],G=n[D.clav],V=Eg[d],N=Math.max(0,Math.max(e[F+1],Math.abs(e[F]))-1.1);if(G.position.copy(i[D.clav]).sub(i[2]).applyQuaternion(Ls).add(o.position),G.quaternion.copy(Ls).multiply(tn.setFromAxisAngle(ks,A*Math.min(.32,N*.24))),P.position.copy(i[_]).sub(i[D.clav]).applyQuaternion(G.quaternion).add(G.position),On.setFromAxisAngle(ks,A*e[F+1]).multiply(tn.setFromAxisAngle(Th,-e[F])).multiply(tn.setFromAxisAngle(xg,-A*e[F+2])),eo.copy(Ls).multiply(On),P.quaternion.copy(eo).multiply(V),Is.set(0,-s.ua,0).applyQuaternion(eo).add(P.position),B.position.copy(Is),On.copy(eo).multiply(tn.setFromAxisAngle(Th,-e[F+3])),B.quaternion.copy(On).multiply(V),k.position.set(0,-s.fa,0).applyQuaternion(On).add(B.position),k.quaternion.copy(B.quaternion),e[R.hold]>.001){let Q=e[R.hold];Nl.set(e[R.hx]+A*e[R.spread],e[R.hy],e[R.hz]).sub(P.position);let H=Nl.length(),j=(s.ua+s.fa)*.995;H>j&&(Nl.multiplyScalar(j/H),H=j);let $=Nl.clone().divideScalar(H),ae=new kt(A*.75,-.55,-.35).applyQuaternion(Ls);ae.addScaledVector($,-ae.dot($)).normalize();let Ie=(s.ua**2+H*H-s.fa**2)/(2*H),K=Math.sqrt(Math.max(0,s.ua**2-Ie*Ie)),le=P.position.clone().addScaledVector($,Ie).addScaledVector(ae,K),xe=P.position.clone().add(Nl),Ce=ae.clone().negate(),ce=Mh(new vi,le.clone().sub(P.position).normalize(),Ce).multiply(tn.setFromAxisAngle(ks,-A*Wi)),Oe=Mh(new vi,xe.clone().sub(le).normalize(),Ce).multiply(tn.setFromAxisAngle(ks,-A*Wi));P.quaternion.slerp(ce,Q),Is.set(A*Math.sin(Wi),-Math.cos(Wi),0).applyQuaternion(P.quaternion),B.position.copy(P.position).addScaledVector(Is,s.ua),B.quaternion.slerp(Oe,Q),Is.set(A*Math.sin(Wi),-Math.cos(Wi),0).applyQuaternion(B.quaternion),k.position.copy(B.position).addScaledVector(Is,s.fa),k.quaternion.copy(B.quaternion)}}xd(n,t,e[R.hold])}function xd(n,e="M",t=0){let{rest:i}=no[e];for(let s=0;s<2;s++){let r=s?-1:1,a=s?"R":"L",o=s?to.AR:to.AL,c=n[o+1],l=n[o+2],h=wd[a];tn.copy(c.quaternion).invert().multiply(l.quaternion);let A=gd[a],f=tn.x*A.x+tn.y*A.y+tn.z*A.z;On.set(A.x*f,A.y*f,A.z*f,tn.w),On.lengthSq()<1e-6?On.identity():On.normalize(),On.w<0&&On.set(-On.x,-On.y,-On.z,-On.w),eo.identity().slerp(On,.62),n[h.fore2].position.copy(i[h.fore2]).sub(i[o+1]).applyQuaternion(c.quaternion).add(c.position),n[h.fore2].quaternion.copy(c.quaternion).multiply(eo);let d=l.scale.x,p=yg.a*(1-t)+.12*t,g=yg.b*(1-t)+.16*t,m=.3,u=Math.min(1,Math.max(0,(p+g-.5)/2.4)),v=(x,y,T,S)=>{x.position.copy(i[y]).sub(i[S]).applyQuaternion(T.quaternion).multiplyScalar(d).add(T.position),x.scale.setScalar(d)};for(let x=0;x<4;x++){let y=h.f[x],T=n[y],S=n[y+1],b=n[y+2];v(T,y,l,o+2),T.quaternion.copy(l.quaternion).multiply(tn.setFromAxisAngle(ks,-r*(p*(1+.05*x)))).multiply(tn.setFromAxisAngle(Th,(x-1.5)*.03*u)),v(S,y+1,T,y),S.quaternion.copy(T.quaternion).multiply(tn.setFromAxisAngle(ks,-r*g*1.08)),v(b,y+2,S,y+1),b.quaternion.copy(S.quaternion).multiply(tn.setFromAxisAngle(ks,-r*g*.78))}{let x=h.thumb,y=n[x],T=n[x+1],S=n[x+2],b=Math.max(0,m-.25);v(y,x,l,o+2),y.quaternion.copy(l.quaternion).multiply(tn.setFromAxisAngle(gd[a],r*$a.a*b)).multiply(tn.setFromAxisAngle(ks,r*($a.b+($a.f-$a.b)*u))),v(T,x+1,y,x),T.quaternion.copy(y.quaternion).multiply(tn.setFromAxisAngle(vd[a],r*($a.c*b+.62*u))),v(S,x+2,T,x+1),S.quaternion.copy(T.quaternion).multiply(tn.setFromAxisAngle(vd[a],r*($a.e*b*.5+.55*u)))}}}var kt,vi,t2,R,Pt,bd,n2,mn,Th,xg,ks,Wi,no,zl,Is,Nl,i2,yh,dd,tn,On,eo,_h,wg,Mn,Mg,Ol,Ls,pd,md,Za,Sh,cr,Eh,Ci,Fs,YC,jC,JC,KC,ZC,$C,eP,tP,nP,iP,wd,Eg,gd,vd,yg,$a,to,Tg,sP,rP,yd=et(()=>{Xt();wh();kt=L,vi=kn,t2=fi,R={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},Pt=.085,bd=ii.names,n2=["index","middle","ring","pinky"],mn=n=>bd.indexOf(n),Th=new kt(1,0,0),xg=new kt(0,1,0),ks=new kt(0,0,1),Wi=35*Math.PI/180,no={};for(let n in ii.kinds){let e=bd.map(t=>new kt(...ii.kinds[n].bones[t]));no[n]={rest:e,LEN:{th:e[mn("thighL")].distanceTo(e[mn("shinL")]),sh:e[mn("shinL")].distanceTo(e[mn("footL")]),ua:e[mn("armL")].distanceTo(e[mn("foreL")]),fa:e[mn("foreL")].distanceTo(e[mn("handL")])}}}zl=n=>no[n],Is=new kt,Nl=new kt,i2=new kt,yh=new kt,dd=new kt,tn=new vi,On=new vi,eo=new vi,_h=new t2,wg=new Ge;Mn=()=>{let n=new Float32Array(R.N);return n[R.L]=.095,n[R.R]=-.095,n[R.L+1]=n[R.R+1]=Pt,n};Mg=(n="M")=>no[n].rest.map(e=>new Ge().makeTranslation(-e.x,-e.y,-e.z)),Ol=new vi,Ls=new vi,pd=new vi,md=new vi,Za=new kt,Sh=new kt,cr=new kt,Eh=new vi,Ci=new kt,Fs=new kt;YC=new kt,jC=new kt,JC=new kt,KC=new kt,ZC=new kt,$C=new kt,eP=new kt,tP=new kt,nP=new vi,iP=new vi,wd={},Eg={},gd={},vd={};for(let n of"LR"){let e=n==="L"?1:-1;wd[n]={clav:mn("clav"+n),fore2:mn("fore2"+n),f:n2.map(t=>mn(t+"1"+n)),thumb:mn("thumb1"+n)},Eg[n]=new vi().setFromAxisAngle(ks,-e*Wi),vd[n]=new kt(e*Math.cos(Wi),Math.sin(Wi),0),gd[n]=new kt(e*Math.sin(Wi),-Math.cos(Wi),0)}yg={a:.62,b:.72},$a={a:.8,b:.55,f:.34,c:.55,d:.2,e:.9},to={L:mn("thighL"),R:mn("thighR"),AL:mn("armL"),AR:mn("armR")},Tg=mn("head"),sP=mn("handL"),rP=mn("handR")});function Dg(n){for(let[e,t]of Object.entries(ii.meshes)){let i=new ot,s=new Int16Array(n,t.pos,t.n*3),r=new Float32Array(t.n*3);for(let o=0;o<r.length;o++)r[o]=s[o]/2e4;i.setAttribute("position",new $e(r,3)),i.setAttribute("normal",new $n(new ui(new Int8Array(n,t.nrm,t.n*4),4),3,0,!0)),i.setAttribute("za",new $e(new Uint8Array(n,t.za,t.n*2),2)),i.setAttribute("skinIndex",new $e(new Uint8Array(n,t.si,t.n*4),4)),i.setAttribute("skinWeight",new $e(new Uint8Array(n,t.sw,t.n*4),4,!0)),t.uv!==void 0&&i.setAttribute("uv",new $e(new Uint16Array(n,t.uv,t.n*2),2,!0)),i.setIndex(new $e(new Uint16Array(n,t.idx,t.t*3),1)),i.boundingSphere=new jn(new L(0,.8,0),2.2),Us[e]=i;let a=ii.lod[e];if(a)for(let o in a)Bg[e+o]=new $e(new Uint16Array(n,a[o][0],a[o][1]*3),1)}return Cg=Promise.all(Object.entries(ii.tex).map(([e,[t,i]])=>{let s=Qr[e]=new on,r=new Image;return s.flipY=!1,s.anisotropy=4,s.wrapS=s.wrapT=Yn,/^(nrm|hn)/.test(e)||(s.colorSpace=bt),s.minFilter=Jn,new Promise(a=>{r.onload=()=>{s.image=r,s.needsUpdate=!0,a()},r.onerror=()=>a(),r.src=URL.createObjectURL(new Blob([new Uint8Array(n,t,i)],{type:"image/webp"}))})})),Cg}function A2(n,e,t,i){let s=ii.kinds[n],[r,a,o]=s.eye,c=Lg[n],l=t[i],h=t[i+1],A=t[i+2],f=Sd(l),d=l<0?-1:1,p=Kn(-.03,.03,A-o+.06),g=l,m=h,u=A,v=Kn(a-.16,a-.1,h);if(e.jaw){let x=v*Kn(a-.02,a-.075,h)*Kn(a-.135,a-.1,h);g+=d*x*e.jaw*.01*Kn(0,.03,f)}if(e.wide&&(g+=l*v*e.wide*.07),e.chin){let x=bi(h-(a-.112),.026)*bi(l,.034)*Kn(o-.06,o-.01,A);m-=x*e.chin*.008,u+=x*e.chin*.004}if(e.nose){let x=bi(h-(a+c.ny),.018)*bi(l,.02)*Kn(o+.004,o+.018,A);g+=l*x*e.nose*.38,u+=x*e.nose*.004}if(e.tip){let x=bi(h-(a+c.ny+.004),.012)*bi(l,.013)*Kn(o+.01,o+.024,A);m+=x*e.tip*.005}if(e.lips){let x=h-(a+c.my),y=bi(x,.012)*bi(l,.026)*Kn(o-.01,o+.005,A);u+=y*e.lips*.004,m+=x*y*e.lips*.35}if(e.cheek){let x=bi(h-(a-.03),.026)*bi(f-.045,.022)*Kn(o-.05,o-.01,A);g+=d*x*e.cheek*.005,u+=x*e.cheek*.004}if(e.eye){let x=f-r,y=h-a,T=Hl(x,y),S=bi(T,.026)*Kn(o-.03,o,A);g+=d*x*S*e.eye*.26,m+=y*S*e.eye*.3}t[i]=g,t[i+1]=m,t[i+2]=u}function Ch(n,e,t){let i=n+JSON.stringify(t||0);if(Md[i])return Md[i];let s=Us[n].clone(),r=s.attributes.position=new $e(new Float32Array(Us[n].attributes.position.array),3),a=r.array,o=r.count;if(t)for(let c=0;c<o;c++)A2(e,t,a,c*3);if(n.startsWith("skin")||n.startsWith("brows")){let c=ii.kinds[e],[l,h,A]=c.eye,f=c.r,d=Lg[e],p=new Float32Array(o*3),g=new Float32Array(o*3),m=.5,u=-.42;for(let v=0;v<o;v++){let x=v*3,y=a[x],T=a[x+1],S=a[x+2];if(T<h-.13||n[0]==="b"&&T>h+(e==="M"?.011:.0175))continue;let b=y<0?-1:1,C=Sd(y),F=(C-l)/f,_=T-h,P=S-A,B=Hl(_,P),k=Hl(C-l,_,P)/f;if(k<1.7&&P>-.2*f&&Sd(F)<1.25){let V=a2(_,P),N=Ig(0,1-F*F*.62),Q=m*N+.02,H=V>u*N-.02?1-Kn(Q+.05,Q+.62,V):0,j=V>Q-.4?1:0,$=V-H*j*(Q-u*N)*Kn(1.7,1.25,k);H*j>0&&(p[x+1]=B*l2($)-_,p[x+2]=B*o2($)-P+H*.0012)}let D=bi(Hl(C-d.mx-.003,(T-h-d.my)*1.1),.017)*Kn(A-.035,A-.005,S);g[x]=b*D*.0062,g[x+1]=D*.0075,g[x+2]=-D*.0028;let G=bi(Hl(C-.04,T-h+.04),.022)*Kn(A-.05,A-.01,S);g[x+1]+=G*.003,g[x+2]+=G*.0022}s.setAttribute("dB",new $e(p,3)),s.setAttribute("dS",new $e(g,3))}return Md[i]=s}function Gl(n,e,t,i,s,r){let a=new qt({roughness:.6,metalness:0,envMapIntensity:.85,...t});return a.userData.u=n,a.onBeforeCompile=o=>{Object.assign(o.uniforms,n),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 za; ${Pg} uniform float blink,smile,brow; uniform float eyeY; ${e==="skin"||e==="brow"?"attribute vec3 dB,dS;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest=position;vRestN=normal;vZA=vec2(za.x,za.y/255.);if(za.x>3.5&&za.x<4.5)transformed.y=min(transformed.y,.090);${i}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
${Pg} uniform float eyeY; uniform vec3 cSkin,cA,cB,cShorts,cSock,cBoot,cSole,cBand,cHair,cIris,cGlove,rimC,arm0,hand0; uniform float rimP,glow,gloved,sleeves,bootK,armX,cuff; uniform vec2 look; uniform sampler2D kit; float gRough;
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}`).replace("#include <map_fragment>",t.map?e==="eye"?"vec4 tx0=texture2D(map,vMapUv-vec2(look.x,-look.y)*7.);":"vec4 tx0=texture2D(map,vMapUv);":"").replace("#include <color_fragment>",s).replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+h2).replace("#include <opaque_fragment>",`outgoingLight+=glow*diffuseColor.rgb;
#include <opaque_fragment>
 gl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(2.5));`)},a.customProgramCacheKey=()=>"hero-"+e+(t.map?1:0),a}function g2(n){let t=n.tex||1,i=document.createElement("canvas");i.width=512*2*t,i.height=512*t;let s=i.getContext("2d");s.scale(t,t);for(let a=0;a<2;a++){if(s.save(),s.beginPath(),s.rect(a*512,0,512,512),s.clip(),s.translate(a*512,0),s.fillStyle=n.a,s.fillRect(0,0,512,512),s.fillStyle=n.b,n.style==="stripes")for(let h=-2;h<=2;h++)s.fillRect(512/2+h*84-20,0,40,512);if(n.style==="hoops")for(let h=0;h<5;h++)s.fillRect(0,70+h*104,512,46);if(n.style==="sash"&&(s.save(),s.translate(512/2,512/2),s.rotate(a?.72:-.72),s.fillRect(-512,-42,512*2,84),s.restore()),n.style==="half"&&s.fillRect(a?0:512/2,0,512/2,512),n.style==="chev"&&(s.lineWidth=40,s.strokeStyle=n.b,s.beginPath(),s.moveTo(60,130),s.lineTo(512/2,250),s.lineTo(452,130),s.stroke()),n.style==="bolt"){s.globalAlpha=.9,s.beginPath();for(let[h,A]of[[330,0],[180,250],[260,250],[190,512],[380,200],[290,200],[400,0]])s.lineTo(a?512-h:h,A);s.fill(),s.globalAlpha=1}if(n.style==="fade"){let h=s.createLinearGradient(0,150,0,512);h.addColorStop(0,n.a),h.addColorStop(1,n.b),s.fillStyle=h,s.fillRect(0,0,512,512)}let o=String(n.number),c=n.ink||"#fff",l=n.outline||"rgba(0,0,0,.55)";s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",a?(s.font="400 232px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=20,s.strokeStyle=l,s.strokeText(o,512/2,262),s.fillStyle=c,s.fillText(o,512/2,262),n.name&&(s.font="400 48px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=9,s.strokeText(n.name.toUpperCase().slice(0,9),512/2,112),s.fillText(n.name.toUpperCase().slice(0,9),512/2,112))):(s.font="400 84px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=12,s.strokeStyle=l,s.strokeText(o,512/2,235),s.fillStyle=c,s.fillText(o,512/2,235),s.save(),s.translate(338,150),s.fillStyle=c,s.beginPath(),s.moveTo(-24,-26),s.lineTo(24,-26),s.lineTo(24,6),s.quadraticCurveTo(20,26,0,34),s.quadraticCurveTo(-20,26,-24,6),s.fill(),s.fillStyle=n.a,s.font="400 38px Lilita One, Lilita, Arial Black",s.fillText("K",0,2),s.restore()),s.restore()}let r=new ei(i);return r.colorSpace=bt,r.anisotropy=4,r.addEventListener("dispose",()=>{i.width=i.height=1}),r}function b2(n){if(n.kind)return n;let e=n.girl?"F":"M",t=v2((n.name||"")+(n.head||"")+n.skin+n.hairColor+(n.name?"":n.number||"")),i={},[s,r]=(n.head||(e==="F"?["zuri","ruby","lina"]:["kian","mika","kofi","max"])[t%(e==="F"?3:4)]).split("+"),a=Rg[s]||{};if(r){let[h,A]=r.split("*"),f=Rg[h]||{},d=+A||.5;for(let p of new Set([...Object.keys(a),...Object.keys(f)]))i[p]=(a[p]||0)*(1-d)+(f[p]||0)*d}else i={...a};let o=n.hair==="none"?"none":e==="F"?{short:"parted",side:"long",mop:"long",tail:"knot",puffs:"buns",curly:"curls",flat:"buzz"}[n.hair]||"long":{short:n.head==="kian"&&/e3ae85/i.test(n.skin)?"spikes":["parted","buzz","parted","curls","spikes","long"][t%6],side:"parted",mop:["long","curls"][t%2],tail:"knot",puffs:"curls",curly:"curls",flat:"buzz"}[n.hair]||"parted",c=new _e(n.skin||"#d69c7c"),l=Math.max(c.r,c.g,c.b);return l>.56&&c.multiplyScalar(.56/l+(1-.56/l)*.25),{...n,skin:c,kind:e,hair:o,face:Object.keys(i).length?i:null,beard:n.beard??(e==="M"&&!!n.name&&!n.hero&&t%7===3),headS:1.08}}var Us,Bg,Qr,Cg,_d,s2,r2,Sd,a2,o2,l2,Ig,c2,Hl,Kn,bi,Md,Lg,Pg,h2,f2,u2,d2,p2,m2,Rg,v2,x2,Ph,Fg=et(()=>{Xt();wh();yd();Us={},Bg={},Qr={},Cg=Promise.resolve(),_d=n=>ii.names.indexOf(n);s2=(n,e,t)=>{let i=Bg[e+t];if(!i)return n;let s="_"+t;if(n[s])return n[s];let r=new ot;for(let a in n.attributes)r.setAttribute(a,n.attributes[a]);return r.setIndex(i),r.boundingSphere=n.boundingSphere,n[s]=r},{exp:r2,abs:Sd,atan2:a2,cos:o2,sin:l2,max:Ig,min:c2,hypot:Hl}=Math,Kn=(n,e,t)=>(t=c2(1,Ig(0,(t-n)/(e-n))),t*t*(3-2*t)),bi=(n,e)=>r2(-n*n/(e*e)),Md={},Lg={M:{my:-.0735,mx:.0215,ny:-.04},F:{my:-.069,mx:.0195,ny:-.037}};Pg="varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;",h2="float aoV=vZA.y; reflectedLight.indirectDiffuse*=aoV; reflectedLight.indirectSpecular*=aoV*aoV; reflectedLight.directDiffuse*=mix(1.,aoV,.55); float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.)*saturate(normal.y*.5+.6); reflectedLight.indirectSpecular+=rimC*rim*rimP*aoV*(.30+.70*diffuseColor.rgb);";f2=`gRough=.52; vec3 k0=tx0.rgb/.337; diffuseColor.rgb=cSkin*mix(vec3(dot(k0,vec3(.3,.5,.2))),k0,.75); float ax=abs(vRest.x);
 if(ax>armX-.02&&vRest.y<1.2){ float al=dot(vec3(ax,vRest.y,vRest.z)-hand0,vec3(.5736,-.8192,0.)); if(sleeves>.5&&al<-.012){diffuseColor.rgb=al>-.035?cB:cA;gRough=.74;}
  if(gloved>.5&&al>-.030){ vec3 c=mix(cGlove,cB,smoothstep(.0,.0015,.007-abs(al+.012))); c=mix(c,cA,smoothstep(.001,.0,length(vec2(al-.052,vRest.z-hand0.z))-.016)); diffuseColor.rgb=c; gRough=.62; } }`,u2=`#define sst smoothstep
 float z=floor(vZA.x+.5); vec3 p=vRest; vec3 c; float fw=fwidth(p.y)+fwidth(p.x)*.6+1e-5; float ax=abs(p.x); gRough=.74;
 if(z<1.5){ vec2 uv=vec2(clamp((p.x*(vRestN.z>0.?1.:-1.)+.30)/.60,0.,1.)*.5+(vRestN.z>0.?0.:.5),(p.y-.76)/.51); c=textureGrad(kit,uv,vec2(dFdx(p.x)*.83,dFdx(p.y)*1.96),vec2(dFdy(p.x)*.83,dFdy(p.y)*1.96)).rgb; c=mix(c,cA,sst(armX-.026,armX-.018,ax)); float t=dot(vec3(ax,p.y,p.z)-arm0,vec3(.5736,-.8192,0.)); if(ax>armX-.012&&t>-.02&&p.y>1.0&&dot(vec2(ax-arm0.x,p.y-arm0.y),vec2(.8192,.5736))>-.068)c=t>cuff?cB:cA; c*=.97+.03*sin(p.x*900.+p.y*900.)*sst(.0014,.0004,fw); }
 else if(z<2.5){ gRough=.76; c=cShorts; c=mix(c,cB,sst(.0,.004,.017-abs(p.z+.004))*step(.12,ax)); }
 else if(z<3.5){ gRough=.85; c=cSock; float b=step(.292,p.y)*step(p.y,.304)+step(.312,p.y)*step(p.y,.324); c=mix(c,cB==cSock?cA:cB,clamp(b,0.,1.)); c*=.93+.07*sin(p.y*1500.)*sst(.0012,.0004,fw); }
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
 if(!gl_FrontFacing) c*=.6; diffuseColor.rgb=c;`,d2="gRough=.46; vec3 g=tx0.rgb/.216; diffuseColor.rgb=cHair*mix(vec3(1.),g,.9)+cHair*.12;",p2="gRough=.6; vec3 g=tx0.rgb/.216; float up=smoothstep(eyeY+.0165,eyeY+.0185,vRest.y); diffuseColor.rgb=mix(vec3(.018,.012,.011),cHair*mix(vec3(1.),g,.9)*.8+cHair*.05,up);",m2="gRough=.12; vec3 e=tx0.rgb; float s0=max(e.r,max(e.g,e.b))-min(e.r,min(e.g,e.b)); float l0=dot(e,vec3(.3,.5,.2)); float ir=(1.-smoothstep(.12,.24,l0)); vec3 col=cIris*(l0*13.+.10); vec3 pu=vec3(.012); diffuseColor.rgb=mix(e*vec3(1.75,2.05,2.1),mix(pu,col,smoothstep(.010,.035,s0)),ir);";Rg={kian:{jaw:-.3,eye:.3,chin:-.2},mika:{wide:.3,eye:.1,nose:-.2,chin:-.4},kofi:{nose:.7,lips:.7,jaw:.3,eye:.2},max:{jaw:.9,wide:.4,chin:.5,nose:.4},zuri:{eye:.6,lips:.7,nose:.5,cheek:.3},ruby:{eye:.5,nose:-.4,tip:.7,cheek:.5},lina:{eye:.4,wide:.2,nose:-.2,lips:.2}},v2=n=>{let e=7;for(let t of String(n))e=(e*31+t.charCodeAt(0))%9973;return e};x2={parted:1,buzz:1,spikes:1,curls:1,long:2,buns:2,knot:2},Ph=class{constructor(e){this.look=e;let t=b2(e),i=this.kind=t.kind,s=zl(i),r=(u,v)=>({value:new _e(u||v)}),a=t.hair,o=t.face,c=this.u={cSkin:r(t.skin,"#d69c7c"),cA:r(t.a,"#ffffff"),cB:r(t.b,"#dddddd"),cShorts:r(t.shorts,"#ffffff"),cSock:r(t.socks,"#ffffff"),cBoot:r(t.boots,"#f4f7fb"),cSole:r(t.sole,"#f4f7fb"),cBand:r(t.band,"#ffffff"),cHair:r(t.hairColor,"#2a1a12"),cIris:r(t.iris,"#5b3a1e"),cGlove:r(t.gloves,"#ffffff"),gloved:{value:t.gloves?1:0},sleeves:{value:t.sleeves?1:0},bootK:{value:t.bootKind??-1},armX:{value:s.rest[_d("armL")].x},cuff:{value:i==="M"?.118:.103},arm0:{value:s.rest[_d("armL")]},hand0:{value:s.rest[_d("handL")]},eyeY:{value:ii.kinds[i].eye[1]-(i==="M"?.0065:0)},rimC:r("#9cc8ff"),rimP:{value:.55},glow:{value:0},kit:{value:g2(t)},blink:{value:0},smile:{value:.15},brow:{value:0},look:{value:new Ee}};this.bones=_g(i),this.group=new Lt,this.tilt=new Lt,this.group.add(this.tilt),this.skel=new ol(this.bones,Mg(i));for(let u of this.bones)this.tilt.add(u);let l=Gl(c,"skin",{map:Qr["skin"+i],normalMap:Qr["nrm"+i],normalScale:new Ee(.9,.9)},"transformed+=dB*blink+dS*smile;",f2),h=Gl(c,"cloth",{},"",u2),A=u=>Gl(c,"hair",{map:Qr["hair"+u],normalMap:Qr["hn"+u],side:u===2?Mt:is},"",d2),f=Gl(c,"brow",{map:Qr.hair1},"transformed+=dB*blink;transformed.y+=brow*.006*(1.-smoothstep(.0,.05,abs(position.x)))-brow*.002+smile*.0012*step(eyeY+.017,position.y);",p2),d=Gl(c,"eye",{map:Qr.eye},"",m2);this.mats=[l,h,f,d],this.parts=[];let p=(u,v,x,y)=>{let T=new al(v,x);return T.bind(this.skel,new Ge),T.frustumCulled=!1,T.castShadow=!!y,T.receiveShadow=!y,this.tilt.add(T),y||this.parts.push([T,v,u]),T};if(this.body=p("skin"+i,Ch("skin"+i,i,o),l),this.eyes=p("eyes"+i,Ch("eyes"+i,i,o),d),this.brows=p("brows"+i,Ch("brows"+i,i,o),f),p("kit"+i,Us["kit"+i],h),a!=="none"){let u=A(x2[a]),v=`hair${i}_${a}`;this.mats.push(u),this.hair=p(v,Us[v],u)}if(t.beard){let u=A(1);this.mats.push(u),p("beardM",Ch("beardM",i,o),u)}t.band&&p("",Us[`band${i}_${a}`]||Us[`band${i}_buzz`],h);let g=new xt({colorWrite:!1,depthWrite:!1});this.shadow=p("",Us["low"+i],g,!0),this.mats.push(g),this.mat=l;let m=l.dispose.bind(l);l.dispose=()=>{m();for(let u of this.mats)u!==l&&u.dispose()},this.headS=t.headS||1,this.pose=Mn(),this.group.scale.setScalar(t.scale||1),this.nextBlink=1+Math.random()*3,this.lv=2}detail(e){let t=e===0?0:e?2:1;if(t===this.lv)return;this.lv=t;let i=["far","mid",""][t];for(let[s,r,a]of this.parts)s.geometry=i&&a?s2(r,a,i):r;this.brows.visible=t>0,this.shadow.geometry=Us[(t?"low":"tiny")+this.kind]}set(e,t,i,s){this.pose=e,this.group.position.set(t,0,i),this.group.rotation.y=s,this.tilt.position.y=e[R.ry],this.tilt.rotation.set(e[R.rpitch],0,e[R.rroll]),this.bones[7].scale.setScalar(1),this.bones[10].scale.setScalar(1),Sg(this.bones,e,this.kind),this.bones[Tg].scale.setScalar(this.headS)}face(e,t){this.nextBlink-=t;let i=this.u;this.nextBlink<0&&(i.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI),this.nextBlink<-.16&&(this.nextBlink=1.5+Math.random()*4,i.blink.value=0))}}});var Ed=et(()=>{Fg()});var Uh={};gm(Uh,{G:()=>w2,GOAL_H:()=>Fh,HALF:()=>Lh,KD:()=>y2,KEEPER_LEN:()=>T2,KEEPER_R:()=>C2,KM:()=>_2,NET_D:()=>E2,POST_R:()=>S2,R:()=>Ih,SPIN_TAU:()=>M2,WALL_HIGH:()=>B2,WALL_LOW:()=>R2,WALL_R:()=>P2,keeperCapsule:()=>Bd,keeperSpot:()=>Id,keeperStep:()=>Rd,layWall:()=>Dd,makeBall:()=>Ar,makeKeeper:()=>Ld,makeShot:()=>io,manAt:()=>Wr,path:()=>Fd,predictCross:()=>Gg,rng:()=>I2,solve:()=>kd,step:()=>Ns,stepFlight:()=>kh});function I2(n){let e=n>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296)}function Dd(n,e,t,i){let s=i||(n[0]>=0?1:-1),r=s*(3.66+.35),a=0,o=r-n[0],c=a-n[2],l=Math.hypot(o,c);o/=l,c/=l;let h=-c,A=o;h*-s<0&&(h=-h,A=-A);let f=[];for(let d=0;d<e;d++){let p=.12+d*.5;f.push({x:n[0]+o*t+h*p,z:n[2]+c*t+A*p})}return{players:f,side:s,face:e===0?0:Math.atan2(n[0]-f[0].x,n[2]-f[0].z)}}function Id(n,e){let t=-3.66-n[0],i=-n[2],s=3.66-n[0],r=-n[2],a=Math.hypot(t,i),o=Math.hypot(s,r),c=t/a+s/o,l=i/a+r/o,h=.45,A=(h-n[2])/l,f=n[0]+c*A;return f+=-e*.45,{x:Math.max(-1.6,Math.min(1.6,f)),z:h}}function Ld(n,e){return{x0:n.x,z:n.z,react:e.react,reach:e.reach,read:e.read,quick:e.quick,track:e.track??.6,early:e.early??.42,plan:null,t:0,side:1,bx:n.x,by:0,th:0,crouch:0,mode:"ready",caught:!1}}function Ug(n,e,t,i=1){let s=Math.sign(n)||1,r=Math.abs(n),a=1.15*t.reach*i,o=.78*t.reach*i,c=.5+1.04*i,l=2.12,h=null,A=1e9;for(let p of L2){if(p>c)break;let g=Math.sin(p),m=Math.cos(p);for(let u=0;u<=8;u++)for(let v=0;v<=4;v++){let x=a*u/8,y=o*v/4,T=r-x,S=e-y-.12,b=Math.max(0,Math.min(1,(T*g*l+S*(m*l-.12))/(l*l))),C=Math.hypot(T-g*l*b,S-(m*l-.12)*b),F=Math.max(0,C-.05)*9+Math.max(0,.5-b)*.5+x*.22+y*.4+p*.16;F<A&&(A=F,h={bx:x,by:y,th:p})}}let f=h.th>.55||h.bx>.75,d=f?"dive":h.by>.05?"jump":"stand";return{bx:h.bx*s,by:h.by,th:h.th*s,crouch:d==="stand"&&e<.7?1:0,mode:d}}function Rd(n,e,t,i){if(n.t+=e,n.caught)return;n.n=(n.n||0)+1;let s=h=>({cx:Math.max(-3.66-.4,Math.min(3.66+.4,h.x)),cy:Math.max(.15,Math.min(2.6,h.y))});if(n.t>=n.react&&t&&!(n.plan&&n.plan.pose)&&(!n.plan||n.n%4===0)){let h=n.plan?Math.min(1,(n.t-n.react)/Math.max(.2,n.plan.tc-n.react)):0,A=i(n.read+(1-n.read)*n.track*h),f=A?s(A):{cx:n.x0,cy:1};n.plan={...f,tc:A?n.t+A.t:n.t+.8,start:null,pose:null,dur:0}}if(!n.plan)return;let r=n.plan;if(!r.pose){let h=r.cx-n.x0;n.x0+=Math.sign(h)*Math.min(Math.abs(h)*.6,2.1*n.quick*e);let A=Math.abs(r.cx-n.x0),f=(A<.6?.2:.2+.2*(A-.6))/n.quick,d=Math.min(f,n.early);if(n.t>=r.tc-d-.03||n.t>n.react+1.2)r.f=Math.min(1,Math.max(.2,(r.tc-n.t)/f)),r.pose=Ug(r.cx-n.x0,r.cy,n,r.f),r.start=n.t,r.dur=Math.max(.16,Math.min(f,r.tc-n.t-.02)),n.mode=r.pose.mode;else{n.bx=n.x0;return}}let a=r.pose,o=Math.min(1,(n.t-r.start)/r.dur);if(t&&o<.8&&n.n%4===0&&t.v[2]<-3){let h=i(1);if(h){let A=s(h),f=1.5*n.quick*e*4,d=A.cx-r.cx,p=A.cy-r.cy,g=Math.hypot(d,p),m=g>f?f/g:1;r.cx+=d*m,r.cy+=p*m,r.tc=n.t+h.t;let u=Ug(r.cx-n.x0,r.cy,n,r.f),v=Math.min(1,e*4*16);(Math.sign(u.th)===Math.sign(a.th)||Math.abs(a.th)<.4)&&(a.bx+=(u.bx-a.bx)*v,a.by+=(u.by-a.by)*v,a.th+=(u.th-a.th)*v)}}let c=1-(1-o)*(1-o);if(a.mode==="stand"){n.bx=n.x0+a.bx*c,n.by=0,n.th=a.th*c,n.crouch=a.crouch*c;return}let l=n.t-r.start-r.dur;if(n.bx=n.x0+a.bx*c,n.th=a.th*c,l<=.08)n.by=a.by*Math.sin(Math.min(1,o*1.15)*Math.PI/2);else{let h=Math.min(1,(l-.08)/.4);if(n.by=a.by*(1-h*h),a.mode==="dive"){let A=Math.sign(a.th)*Math.PI/2;n.th=a.th+(A-a.th)*h*h}}}function Bd(n){let e=n.crouch?2.12-.55*n.crouch:2.12,t=Vl(n.bx,n.by+.12,n.z),i=Vl(n.bx+Math.sin(n.th)*e,n.by+Math.cos(n.th)*e,n.z);return{a:t,b:i,r:.24}}function Ar(n){return{p:[...n],v:Vl(),w:Vl(),knuckle:null,t:0,rolled:0}}function F2(n,e){let t=n.v,i=n.w,s=Dh(t);e[0]=-.0135*s*t[0]+.0102*(i[1]*t[2]-i[2]*t[1])+(n.wind&&n.p[1]>.11+.02?n.wind[0]:0),e[1]=-(n.g||9.81)-.0135*s*t[1]+.0102*(i[2]*t[0]-i[0]*t[2]),e[2]=-.0135*s*t[2]+.0102*(i[0]*t[1]-i[1]*t[0]);let r=n.knuckle;if(r&&s>14&&n.p[1]>.11+.02){let a=Math.min(1,(s-14)/10);e[0]+=r.ax*a*Math.sin(n.t*r.fx+r.px),e[1]+=r.ay*a*Math.sin(n.t*r.fy+r.py)}}function Td(n,e,t,i,s,r){let a=t[0]-e[0],o=t[1]-e[1],c=t[2]-e[2],l=n.p[0]-e[0],h=n.p[1]-e[1],A=n.p[2]-e[2],f=Math.max(0,Math.min(1,(l*a+h*o+A*c)/(a*a+o*o+c*c||1))),d=l-a*f,p=h-o*f,g=A-c*f,m=Math.sqrt(d*d+p*p+g*g),u=.11+i;if(m>=u||m===0)return null;let v=[e[0]+a*f,e[1]+o*f,e[2]+c*f],x=[d/m,p/m,g/m];n.p[0]=v[0]+x[0]*u,n.p[1]=v[1]+x[1]*u,n.p[2]=v[2]+x[2]*u;let y=D2(n.v,x);if(y>=0)return null;let T=-y;return n.v[0]-=(1+s)*y*x[0],n.v[1]-=(1+s)*y*x[1],n.v[2]-=(1+s)*y*x[2],r||(n.w[0]*=.3,n.w[1]*=.3,n.w[2]*=.3),n.knuckle=null,{n:x,q:v,t:f,speed:T}}function io(n,e){return{b:n,world:e,ev:[],result:null,flags:{head:!1,ring:!1,sheet:!1,wall:0,keeper:0,post:0,crossed:!1,goal:!1},time:0,settle:0,cross:null,inGoal:!1}}function Ns(n,e){let t=n.b,i=n.world,s=n.flags;if(n.time+=e,t.t+=e,i.keeper){let c=i.keeper;if(c.caught){let l=Bd(c);t.p[0]=l.a[0]+(l.b[0]-l.a[0])*.62,t.p[1]=Math.max(.11,l.a[1]+(l.b[1]-l.a[1])*.62),t.p[2]=c.z+.25,t.v[0]=t.v[1]=t.v[2]=0,Rd(c,e,t,()=>null),Og(n);return}Rd(c,e,t,l=>Gg(t,l,i,n.time,c.z>1?c.z:0))}F2(t,Bh),t.v[0]+=Bh[0]*e,t.v[1]+=Bh[1]*e,t.v[2]+=Bh[2]*e;let r=t.p[2];if(t.p[0]+=t.v[0]*e,t.p[1]+=t.v[1]*e,t.p[2]+=t.v[2]*e,e!==Ng&&(Ng=e,Rh=Math.exp(-e/6)),t.w[0]*=Rh,t.w[1]*=Rh,t.w[2]*=Rh,t.p[1]<.11){if(t.p[1]=.11,t.v[1]<0){let c=-t.v[1];t.v[1]=c>.7?c*.5:0,c>1.2&&n.ev.push({type:"bounce",speed:c,p:[...t.p]}),t.v[0]*=.93,t.v[2]*=.93,t.w[0]*=.7,t.w[1]*=.85,t.w[2]*=.7,t.knuckle=null}if(t.v[1]===0){let c=Math.max(0,1-1.1*e);t.v[0]*=c,t.v[2]*=c,t.rolled=1}}if(i.wall)for(let c of i.wall){let l=c.x,h=c.z,A=0;if(c.mv||c.jump){let g=Wr(c,(i.at||0)+n.time,n.time);l=g[0],h=g[1],A=g[2]}let f=c.r||.25,d=(c.h||1.6+.25)-f;if(Math.abs(t.p[0]-l)>.7||Math.abs(t.p[2]-h)>.7)continue;if(t.blast){if(!(n.down||(n.down=[])).includes(c)&&Math.hypot(t.p[0]-l,t.p[2]-h)<.11+f&&t.p[1]<d+f+A){if(n.down.push(c),n.down.length===1)for(let g of[0,1,2])t.v[g]*=.94;n.ev.push({type:"blast",p:[...t.p],who:c})}continue}let p=Td(t,[l,.18+A,h],[l,d+A,h],f,.3,!1);p&&(s.wall++,n.ev.push({type:"wall",speed:p.speed,p:[...t.p],who:c}))}if(i.keeper&&!i.keeper.caught&&t.p[2]<i.keeper.z+2.55&&t.p[2]>i.keeper.z-1.45){let c=i.keeper,l=Bd(c),h=Td(t,l.a,l.b,l.r,.28,!1);if(h){s.keeper++;let A=h.t<.75;h.speed<14.5&&A&&!s.goal?(c.caught=!0,n.ev.push({type:"catch",speed:h.speed,p:[...t.p]})):(t.v[0]+=Math.sign(t.p[0]-c.x0||1)*h.speed*.25,t.v[2]=Math.abs(t.v[2])*.6+1.5,n.ev.push({type:"save",speed:h.speed,p:[...t.p]}))}}if(t.p[2]>-2-.3&&t.p[2]<.5)for(let c=0;c<3;c++){if(c<2?Math.abs(t.p[0]-Cd[c][0][0])>.4:Math.abs(t.p[1]-2.44)>.4)continue;let l=Td(t,Cd[c][0],Cd[c][1],.06,.62,!0);l&&(s.post++,n.ev.push({type:c===2?"bar":"post",speed:l.speed,p:[...t.p]}))}let a=i.ring;if(a&&!s.ring){let c=(t.p[0]-a.x)*a.nx+(t.p[2]-a.z)*a.nz,l=n.hoop;n.hoop=c,l>0&&c<=0&&(n.past=!0,Math.hypot((t.p[0]-a.x)*a.nz-(t.p[2]-a.z)*a.nx,t.p[1]-a.y)<a.r&&(s.ring=!0,n.ev.push({type:"ring",p:[...t.p]})))}let o=i.mate;if(o&&!s.head&&!s.wall){let c=Math.hypot(t.p[0]-o.x,(t.p[1]-o.y)*.8,t.p[2]-o.z);if(c<o.r&&(n.md===void 0||c<=n.md))n.md=c;else if(n.md!==void 0){let l=1-n.md/o.r,h=i.keeper,A=h&&h.bx>o.x*.3?-1:1,f=13+6*l,d=A*(1.5+1.5*l),p=l>.4?.45:1;s.head=!0,n.headQ=l;let g=d-t.p[0],m=-t.p[2],u=Math.hypot(g,m),v=u/f;t.v=[g/v,(p-t.p[1])/v+.5*(t.g||9.81)*v,m/v],t.w=[0,0,0],t.knuckle=null,t.wind=null,h&&(h.x0=h.bx,h.plan=null,h.t=.06,h.mode="ready"),n.ev.push({type:"head",p:[...t.p],q:l})}}if(i.sheet&&!s.crossed&&t.p[2]<0&&r>=0&&Math.abs(t.p[0])<3.66&&t.p[1]<2.44&&!i.sheet.some(c=>Math.hypot(t.p[0]-c.x,t.p[1]-c.y)<c.r)&&(s.sheet=!0,n.ev.push({type:"sheet",p:[...t.p],v:[...t.v]}),t.p[2]=.02,t.v[2]*=-.22,t.v[0]*=.4,t.v[1]*=.3,t.w=[0,0,0],t.knuckle=null),!s.crossed&&t.p[2]<-.11&&r>=-.11&&(s.crossed=!0,n.cross={x:t.p[0],y:t.p[1],t:n.time,speed:Dh(t.v)},Math.abs(t.p[0])<3.66&&t.p[1]<2.44&&(!i.ring||s.ring)&&(s.goal=!0,n.inGoal=!0,n.ev.push({type:"goal",p:[...t.p]}))),n.inGoal){let c=!1;t.p[2]<-2+.11&&(t.p[2]=-2+.11,t.v[2]<0&&(c=Dh(t.v)>3,t.v[2]*=-.08,t.v[0]*=.35,t.v[1]*=.35)),Math.abs(t.p[0])>3.66-.11&&(t.p[0]=Math.sign(t.p[0])*(3.66-.11),t.v[0]*t.p[0]>0&&(c=c||Math.abs(t.v[0])>3,t.v[0]*=-.1,t.v[2]*=.5)),t.p[1]>2.44-.11&&(t.p[1]=2.44-.11,t.v[1]>0&&(c=c||t.v[1]>3,t.v[1]*=-.1,t.v[2]*=.6)),c&&n.ev.push({type:"net",p:[...t.p],v:[...t.v]})}else s.crossed&&t.p[2]<-4.6&&t.v[2]<0&&(t.p[2]=-4.6,t.v[2]*=-.3,t.v[0]*=.5,t.p[1]<1.1&&n.ev.push({type:"board",p:[...t.p]}));Math.abs(t.p[0])>33&&t.v[0]*t.p[0]>0&&(t.v[0]*=-.3),Og(n)}function Og(n){if(n.result)return;let e=n.flags,t=n.b;if(e.goal){n.result=zg(n,"goal");return}let s=Dh(t.v)<.4&&t.p[1]<=.11+.01,r=n.world.keeper&&n.world.keeper.caught;if(e.crossed||s||r||e.sheet||n.time>(n.world.mate||t.g?7:5)||e.keeper&&n.time>(n.keeperAt||(n.keeperAt=n.time))+1.4){let a="short";e.sheet?a="sheet":e.keeper?a="save":e.wall?a="wall":e.post?a="post":e.crossed&&(a=n.cross.y>=2.44?"over":n.world.ring&&!e.ring&&Math.abs(n.cross.x)<3.66?"noring":"wide"),n.result=zg(n,a)}}function zg(n,e){return{kind:e,at:n.time,cross:n.cross,post:n.flags.post>0,keeper:n.flags.keeper>0,wall:n.flags.wall>0}}function Wr(n,e,t=0){let i=n.x,s=n.z,r=0;if(n.mv){let a=Math.sin((e/n.mv[2]+n.mv[3])*Math.PI*2);i+=n.mv[0]*a,s+=n.mv[1]*a}return n.jump&&t>.1&&t<.92&&(r=n.jump*Math.sin((t-.1)/.82*Math.PI)),[i,s,r]}function Gg(n,e,t,i=0,s=0){let r={p:[...n.p],v:[...n.v],w:[n.w[0]*e,n.w[1]*e,n.w[2]*e],knuckle:null,blast:n.blast,t:n.t,g:n.g,wind:n.wind&&[n.wind[0]*e,0]},a=io(r,{...t,sheet:null,ring:null,mate:null,keeper:null,at:(t.at||0)+i});for(let o=0;o<400&&(kh(a,1/120),!(a.flags.crossed||a.result));o++)if(r.p[2]<s+.6&&r.v[2]<0){let c=Math.max(0,r.p[2]-s)/-r.v[2];return{x:r.p[0]+r.v[0]*c,y:Math.max(.11,r.p[1]+r.v[1]*c-4.9*c*c),t:a.time+c}}return a.cross?{x:a.cross.x,y:a.cross.y,t:a.cross.t}:null}function kh(n,e){let t=n.world.keeper;n.world.keeper=null,Ns(n,e),n.world.keeper=t}function Fd(n,e,t,i,s=2.2,r=1/60,a=null){let o=Ar(n);o.g=i.g,o.wind=i.wind,a&&(o.knuckle=a.knuckle,o.blast=a.blast),o.v=[...e],o.w=[...t];let c=io(o,{...i,keeper:null}),l=[[...o.p]],h=Math.ceil(s/r);for(let A=0;A<h;A++){for(let f=0;f<4;f++)kh(c,r/4);if(l.push([...o.p]),c.flags.wall||c.flags.post||c.flags.head||c.flags.sheet||o.p[2]<-.3||c.result)break}return{pts:l,hit:c.flags.wall?"wall":c.flags.post?"post":null}}function Pd(n,e,t,i,s,r,a){let o=Ar(n);o.g=a,o.knuckle=r||null;let c=Hg(t,i);o.v=[c[0]*e,c[1]*e,c[2]*e],o.w=[...s];let l=io(o,{wall:null,keeper:null});for(let h=0;h<480;h++){if(kh(l,1/120),l.flags.crossed)return{x:l.cross.x,y:l.cross.y};if(l.result||o.v[2]>0)break}return{x:o.p[0],y:-1-Math.max(0,o.p[2])}}function kd(n,e,t,i,s,r){let a=e.x-n[0],o=n[2],c=Math.atan2(a,o),l=Math.hypot(a,o),h=Math.atan2(e.y-n[1],l)+.5*Math.asin(Math.min(1,(r||9.81)*l/(t*t))),A=.003;for(let d=0;d<7;d++){let p=Pd(n,t,c,h,i,s,r),g=p.x-e.x,m=p.y-e.y;if(Math.abs(g)<.01&&Math.abs(m)<.01)break;let u=Pd(n,t,c+A,h,i,s,r),v=Pd(n,t,c,h+A,i,s,r),x=(u.x-p.x)/A,y=(v.x-p.x)/A,T=(u.y-p.y)/A,S=(v.y-p.y)/A,b=x*S-y*T;if(Math.abs(b)<1e-6)break;let C=(S*g-y*m)/b,F=(-T*g+x*m)/b,_=Math.max(Math.abs(C),Math.abs(F));_>.15&&(C*=.15/_,F*=.15/_),c-=C,h-=F,h=Math.max(-.06,Math.min(.78,h))}let f=Hg(c,h);return[f[0]*t,f[1]*t,f[2]*t]}var w2,Ih,y2,_2,M2,Lh,Fh,S2,E2,T2,C2,P2,R2,B2,Vl,D2,Dh,L2,Ng,Rh,Bh,Cd,Hg,Nh=et(()=>{w2=9.81,Ih=.11,y2=.0135,_2=.0102,M2=6,Lh=3.66,Fh=2.44,S2=.06,E2=2,T2=2.12,C2=.24,P2=.25,R2=.18,B2=1.6,Vl=(n=0,e=0,t=0)=>[n,e,t],D2=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Dh=n=>Math.sqrt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]);L2=Array.from({length:16},(n,e)=>e*.1+.02);Ng=0,Rh=1,Bh=Vl(),Cd=[[[-3.66,0,0],[-3.66,2.44,0]],[[3.66,0,0],[3.66,2.44,0]],[[-3.66,2.44,0],[3.66,2.44,0]]];Hg=(n,e)=>[Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e)]});function fr(n,e,t,i,s=0,r={}){let a=e-n[0],o=-n[2],c=Math.hypot(a,o),l=a/c,h=o/c,A=[];for(let f=0;f<i;f++){let d=(f-(i-1)/2)*(r.sp||.5)+s;A.push({x:n[0]+l*t-h*d,z:n[2]+h*t+l*d,...r.man})}return A}function Xi(n,e="U12",t=!1,i=0,s=0,r=0){if(t)return Xr(n,e,t,i);let a=n+1,o=Math.floor(n/10),c=qg[o][n%10],l=V2[n],h=k2[a],A=Math.max(0,2-so.indexOf(e))+Math.min(2,i),f=U2[o],d=Math.min(1,n/99)*[1,.5,.25,0][r],p=h?H2[o][s]:c==="x"?G2[o][s]:c,g=(n%2?-1:1)*(s===1?-1:1),m=f==="snow"?{k:"snow",r:.34,h:1.7}:f==="beach"?{k:"beach",r:.4,h:1.5}:{k:"dummy",r:.2,h:1.8},u=z2[p](d,g,s,c==="x"||h?2:l,m),v=Math.max(0,Math.min(1,.08+.62*d+(h&&!r?.12:0)-A*.085)),x={react:.36-.12*v,reach:.45+.31*v,read:.3+.48*v,track:.4+.38*v,quick:.58+.24*v,early:.24+.11*v};if(u.slow&&(x.react+=.1,x.reach-=.1,x.quick*=.82),u.giant&&(x.reach+=.12,x.react+=.1,x.quick*=.8),r){if(x.react+=.06*r,x.reach-=.07*r,x.quick*=1-.12*r,x.read*=1-.12*r,u.wall&&(u.wall=[Math.max(1,u.wall[0]-r),u.wall[1],u.wall[2]]),u.men&&p!=="g"){let T=Math.max(1,u.men.length-r);p==="b"?u.men=u.men.filter((S,b)=>b%2===0||r<2):u.men=u.men.slice(0,T)}u.sheet&&r>1&&u.sheet.length<2&&(u.sheet=[...u.sheet,{...u.sheet[0],x:-u.sheet[0].x}]),u.sheet&&(u.sheet=u.sheet.map(T=>({...T,r:Math.min(1.15,T.r+.17*r)}))),u.ring&&(u.ring.r+=.1*r,u.empty=1),u.mate&&(u.mate.r+=.1*r),u.wind&&(u.wind=[u.wind[0]*(1-.25*r),0]),u.swing&&r>1&&(u.empty=1),u.long&&(x.react+=.05*r,x.reach-=.04*r,r>1&&(u.wall=0))}h&&(o===1&&(x.read=.12,x.track=.1,x.early+=.12),o===2&&(x.react+=.09),o===4&&(x.reach+=.05,x.quick*=.85),o===7&&(x.read=.05,x.track=.12,x.react-=.03));let y=[15677268,9323768,16741414,15083073,41614,3286916];return{index:n,n:a,r:o,kind:p,main:c,kick:s,boss:h,aid:A+r,ease:r,title:h||Vg[c][l%Vg[c].length],tip:h?N2[o]:Ud[c][1],how:Ud[p],place:f,ball:u.ball,empty:!!u.empty,wallCount:u.wall?u.wall[0]:0,wallDist:u.wall?u.wall[1]:9.15,wallSide:u.wall?u.wall[2]:Math.sign(u.ball[0])||1,men:u.men||null,wind:u.wind||(f==="storm"?[(n%2?-1:1)*2.2*(1-.3*r),0]:null),grav:f==="moon"?4.2:0,sheet:u.sheet||null,ring:u.ring||null,mate:u.mate||null,out:u.out||(h&&o===5?3.2:0),home:u.home,swing:u.swing||0,long:u.long||0,low:u.low||0,giant:u.giant||0,near:u.near||0,shift:h&&o===6?1.25*g:0,keeper:x,kit:{shirt:y[n%6],socks:y[n%6],shorts:16777215},kicks:3,guide:n<10||A>0||r?"full":n<40?"short":"none"}}function Xr(n,e="U12",t=!1,i=0){let s=n+1,r=Q2.findIndex(p=>s<=p),a=[8,15,25,35,50].includes(s),o=t?0:Math.max(0,2-so.indexOf(e))+Math.min(2,i),c=(n-3)/49,l=Math.max(0,Math.min(1,(c>.42?.42+(c-.42)*.3:c)+(a?.12:0)-o*.085)),h=(n<3?[0,-5,7][n]:s===50?0:(n*7%13-6)*(1.4+r*.84))*Nd,A=n<3?14+n:17.5+(r-1)*1.55+n*3%5*.66,f=[Math.sin(h)*A,.11,Math.max(n<3?13:17.2,Math.cos(h)*A)],d=[15677268,9323768,16741414,15083073,41614,3286916][n%6];return{index:n,n:s,r,kind:"w",main:"w",aid:o,title:"The wall",tip:Ud[r>1?"w":n<3?"o":"s"][1],place:["day","day","night",["day","sunset","night"][n%3],"sunset","night"][r],ball:f,empty:n<3,wallCount:Math.max(0,r-1),wallDist:9.15+(n%3-1)*.46,wallSide:Math.sign(f[0])||1,keeper:{react:.34-.12*l,reach:.45+.33*l,read:.3+.5*l,track:.4+.4*l,quick:.58+.25*l,early:.24+.11*l},kit:{shirt:d,socks:d,shorts:16777215},kicks:3,guide:n<8||o>0?"full":n<25?"short":"none"}}var Ql,ur,Os,k2,U2,so,qg,Ud,Vg,N2,Nd,Sn,hr,O2,Qg,z2,G2,H2,Wg,V2,qi,qr,Q2,Oh,Yr,Wl,Od=et(()=>{Nh();Ql=["Backyard","School Team","Snow Day","City League","Storm Coast","Beach Cup","Canadian Cup","Neon Arena","World Championship","Moon Cup"],ur=Ql.map((n,e)=>(e+1)*10),Os=100,k2={10:"Bear",20:"Fox",30:"Ice Guardian",40:"Thunder Keeper",50:"The Kraken",60:"Captain Crab",70:"The Moose",80:"Robo Gloves",90:"The Legend",100:"The Comet"},U2=["day","day","snow","sunset","storm","beach","night","neon","night","moon"],so=["U8","U10","U12","U14"],qg=["otsdrvthcB","swcjtkvmhB","dwfjrcgsxB","wqmkctnavB","iwfcijgrhB","dmtqkwbcxB","wagvnjfcmB","mrbtjqckxB","wnfgacbvmB","hrkcjmtqxB"],Ud={o:["Open goal","The goal is empty. Swipe up from the ball!"],t:["Hit the holes","A sheet covers the goal. Shoot through a hole!"],s:["You and the keeper","Only the keeper. Find the bigger gap!"],d:["Around the dummies","Bend the ball around them!"],r:["Through the hoop","Through the hoop first, then into the goal!"],v:["From the side","You are at the side. Bend it into the far corner!"],h:["From halfway","The keeper is gone! Shoot from far, far away!"],c:["Find your friend","Aim at your friend. He heads it in!"],w:["The wall","Over the wall or around it. You choose!"],j:["They jump!","The wall jumps! Roll the ball under them."],k:["Chip the keeper","The keeper came out. Lift it over him!"],m:["The wall walks","The wall is walking. Wait for the gap!"],f:["Long shot","A long way out. Swipe fast!"],g:["The gap","Look, a gap in the wall! Shoot through it."],q:["From the corner flag","Aim in front of the goal, and bend it in!"],n:["So close!","So close! Everybody stands on the line. Go high!"],a:["The giant","The keeper is a giant, but he is slow. Go low and wide!"],i:["Strong wind","The wind pushes the ball. Aim against it!"],b:["Two walls","Two walls! Find your way past both."],x:["Three surprises","Three kicks, three different surprises!"]},Vg={o:["Open goal"],t:["Hit the holes","Two holes","School fair","City fair","Holes in the sand","Neon holes","Moon holes"],s:["You and the keeper","Pick your corner","Keeper in the snow"],d:["Around the dummies","Snowman alley","Beach balls"],r:["Through the hoop","Snow hoop","Hoop in the storm","Neon hoop","Moon hoop"],v:["From the side","By the touchline","Side street","Wide in the final","World wide"],h:["From halfway","Half the pitch","Halfway in the storm","To the moon"],c:["Find your friend","Head it in","Snowy header","City header","Header in the rain","Beach header","Cup header","Neon header","World header","Flying header"],w:["The wall","Cold feet","Four in line","Wet wall","Sand wall","Cup wall","World wall"],j:["They jump!","Jump in the snow","Jump in the rain","Jump for the cup","Neon jumpers","Moon jump"],k:["Chip the keeper","City chip","Beach chip","Neon chip","Moon chip"],m:["The wall walks","Walking city","Crab walk","March of the wall","Neon march","World march","Moon walk"],f:["Long shot","Storm cannon","Cup cannon","World cannon"],g:["The gap","Gap in the storm","Mind the gap","World gap"],q:["From the corner flag","Beach corner","Neon corner","Moon corner"],n:["So close!","Too close?","Close in the final"],a:["The giant","The cup giant","The world giant"],i:["Strong wind","Even stronger wind"],b:["Two walls","Double neon","Double trouble"],x:["Three surprises","Beach surprises","Neon surprises","Moon surprises"]},N2=["Bear guards the middle. Go wide!","Fox moves too early. Bend it the other way!","The Ice Guardian is slow to start. Shoot fast!","Thunder Keeper jumps high. Stay low!","The Kraken has long arms. Find the very corner!","Captain Crab only walks sideways. Lift it over him!","The Moose stands on one side. Look at the open one!","Robo Gloves reads straight shots. Bend it!","The Legend can do everything. So can you!","The Comet is the last one. The cup is yours if you score!"],Nd=Math.PI/180,Sn=(n,e)=>[Math.sin(n*Nd)*e,.11,Math.cos(n*Nd)*e],hr=(n,e,t)=>n+(e-n)*t;O2=(n,e,t,i,s=0)=>{let r=Math.hypot(e[0],e[2]),a=e[2]/r,o=-e[0]/r;return n.map(c=>({...c,mv:[a*t,o*t,i,s]}))},Qg=[[-2.75,1.75],[2.75,1.75],[-2.75,.62],[2.75,.62],[0,1.8]],z2={o:(n,e,t)=>({ball:Sn(e*[0,14,24][t],14+t*1.5),empty:1}),t:(n,e,t,i)=>{let s=hr(.92,.56,n),r=i===0?[[0,1,2,3],[0,3],[1,2]][t]:[[0,3,4],[1,2],[e>0?0:1]][t];return{ball:Sn(e*[4,17,26][t],15+t*1.4+3*n),empty:1,sheet:r.map(a=>({x:Qg[a][0],y:Qg[a][1],r:s}))}},s:(n,e,t)=>({ball:Sn(e*[6,22,34][t],17+t*1.2+2*n)}),d:(n,e,t,i,s)=>{let r=Sn(e*[5,18,29][t],17+t*1.3),a=3+(i>0);return{ball:r,empty:i===0,men:fr(r,e*-.3,6.5+t,a,0,{sp:.62,man:s})}},r:(n,e,t)=>{let i=Sn(e*[3,20,31][t],16+t*1.3+3*n),s=.5,r=hr(i[0],e*[0,-2,-1.4][t],s),a=i[2]*(1-s),o=Math.hypot(i[0],i[2]);return{ball:i,empty:n<.9||t!==2,slow:1,ring:{x:r,y:[1.5,1.7,1.9][t],z:a,r:hr(1,.78,n),nx:i[0]/o,nz:i[2]/o}}},v:(n,e,t)=>{let i=Sn(e*[44,52,58][t],20+t*1.4);return{ball:i,men:n<.1?[]:fr(i,e*2.6,9.15,1+Math.round(n*1.6),0)}},h:(n,e,t)=>({ball:Sn(e*[2,16,26][t],36+t*3.5),empty:1,long:1}),c:(n,e,t)=>{let i=Sn(e*[50,57,62][t],22+t*1.6),s=[6.4,7.4,6][t],r=-e*[.4,1.3,0][t];return{ball:i,mate:{x:r,z:s,r:hr(1.05,.6,n)},men:n<.12?[]:[{x:r+e*2.4,z:s+1.5},{x:r-e*1.8,z:s-1.7},{x:r+e*3.2,z:s-.8}].slice(0,1+Math.round(n*2))}},w:(n,e,t)=>({ball:Sn(e*[9,21,31][t],18.5+t*1.1+2*n),wall:[Math.min(4,2+Math.round(n*2.4)),9.15,e]}),j:(n,e,t)=>{let i=Sn(e*[3,15,26][t],18+t+1.5*n),s=4+Math.round(n);return{ball:i,men:fr(i,e*-.2,9.15,s,0,{man:{jump:.62}}),low:1}},k:(n,e,t)=>({ball:Sn(e*[2,18,29][t],21+t*1.5),out:hr(5,6.8,n)}),m:(n,e,t)=>{let i=Sn(e*[4,16,28][t],18.5+t*1.2);return{ball:i,men:O2(fr(i,0,9.15,3+Math.round(n)),i,hr(2.1,1.7,n),hr(3.6,2.7,n),t*.3)}},f:(n,e,t)=>({ball:Sn(e*[6,20,31][t],27+t*2+2*n),wall:[1+Math.round(n*2),9.15,e],long:1,slow:1}),g:(n,e,t)=>{let i=Sn(e*[3,14,25][t],18+t*1.2),s=hr(1.75,1.35,n),r=-e*[1.6,2,2.2][t],a=2+Math.round(n);return{ball:i,men:[...fr(i,r,9.15,a,-(s/2+a*.25)),...fr(i,r,9.15,a,s/2+a*.25)]}},q:(n,e,t)=>({ball:[e*[24,25.5,27][t],.11,[4.5,3.2,2.4][t]],swing:1,slow:1}),n:(n,e,t)=>{let i=Sn(e*[8,24,35][t],11.4+t*.9),s=4+Math.round(n);return{ball:i,men:Array.from({length:s},(r,a)=>({x:(a-(s-1)/2)*(4.6/(s-1)),z:.55})),home:-.02,near:1}},a:(n,e,t)=>({ball:Sn(e*[5,19,30][t],19+t*1.2+2*n),wall:n>.6?[2,9.15,e]:0,giant:1}),i:(n,e,t,i)=>({ball:Sn(e*[4,17,28][t],19+t*1.3),wall:i?[2,9.15,e]:0,wind:[(t===1?-1:1)*(4.5+i*2.5),0]}),b:(n,e,t)=>{let i=Sn(e*[4,18,28][t],21+t*1.2),s=2+Math.round(n);return{ball:i,men:[...fr(i,e*1.7,7.5,s,0),...fr(i,-e*1.9,12.5,s,0)]}}},G2=[[],[],"gjt","",[],"dqr","","mhc","","ktr"],H2=["swv","wks","wgf","wjv","iwf","kdm","wav","mjw","wgn","kjg"],Wg={},V2=qg.join("").split("").map(n=>{let e=Wg[n]||0;return Wg[n]=e+1,e}),qi=2,qr=(n,e)=>{let t=n.tries&&n.tries[e]||0;return t<3?0:Math.min(3,t-2)};Q2=[3,8,15,25,35,50];Oh=n=>n.men||Dd(n.ball,n.wallCount,n.wallDist,n.wallSide).players,Yr=()=>Math.floor((Date.now()-3456e5)/6048e5),Wl=(n,e)=>[8,15,25][e]+(n*5+e*3)%[7,10,10][e]});var jr=et(()=>{yd()});var ql={};gm(ql,{CONTACT:()=>Yg,DIVE_AT:()=>K2,KICKLEN:()=>j2,angle:()=>W2,cheer:()=>ao,dive:()=>Z2,holdBall:()=>$2,idle:()=>nn,key:()=>pt,lerpPose:()=>Qd,mix:()=>re,poke:()=>nS,run:()=>X2,sat:()=>Ut,slide:()=>tS,ss:()=>ne,stepover:()=>sS,strideRate:()=>Y2,strike:()=>J2,stumble:()=>iS,throwBall:()=>eS});function pt(n,e){if(e<=n[0][0])return n[0][1];let t=n.length;if(e>=n[t-1][0])return n[t-1][1];let i=0;for(;e>n[i+1][0];)i++;let[s,r]=n[i],[a,o]=n[i+1],c=a-s,l=(e-s)/c,h=i?(o-n[i-1][1])/(a-n[i-1][0])*c:0,A=i<t-2?(n[i+2][1]-r)/(n[i+2][0]-s)*c:0;return r+l*(h+l*(-3*r+3*o-2*h-A+l*(2*r-2*o+h+A)))}function nn(n,e,t=0,i=0){let s=si(e*2.1+t*3);n.set(Mn());let r=.03+i*.05;n[R.py]=-.035-i*.13+s*.004,n[R.px]=si(e*.9+t)*.012,n[R.cpitch]=.05+i*.42+s*.012,n[R.ppitch]=i*.22,n[R.hpitch]=-i*.05,n[R.pz]=-i*.05;for(let[a,o]of[[R.L,1],[R.R,-1]])n[a]=o*(.105+r),n[a+1]=Pt,n[a+2]=o*.03,n[a+4]=.22,n[a+6]=.2;for(let a of[R.AL,R.AR])n[a]=.12+i*.55+s*.02,n[a+1]=.16+i*.42,n[a+3]=.35+i*.55,n[a+2]=.3;return n}function q2(n,e,t,i,s){if(n<e){let r=n/e;Yi.d=re(t,-t,r);let a=ne(.62,1,r);Yi.y=Pt+a*(.055+.045*s),Yi.t=a*(.75+.25*s)-ne(.22,0,r)*(.28-.1*s)}else{let r=(n-e)/(1-e),a=r*r*(3-2*r)*.75+r*.25;Yi.d=re(-t,t*(1+.12*s*(1-r)),a);let o=si(xi*Vd(1,r*1.18))*(1-r*.35);Yi.y=Pt+.1*(1-ne(0,.25,r))*1+i*o,Yi.t=re(1,-.28,ne(.1,.75,r))+s*.55*o*(1-r)}}function X2(n,e,t,i,s,r={}){let a=ne(1.2,5.2,e),o=.42+.17*e,c=re(.6,.36,ne(.5,5,e)),l=o*c,h=re(.07,.36,a);n.set(Mn());let A=Gd(ro*2*s),f=r.low||0,d=0;for(let[g,m]of[[R.L,1],[R.R,-1]]){let u=(s+d++*.5)%1;q2(u,c,l,h,a);let v=re(.095,.052,a)+Hd(t)*.05;n[g]=m*v+t*Yi.d,n[g+2]=i*Yi.d+.02*a,n[g+1]=Yi.y,n[g+3]=Yi.t*i,n[g+4]=.1,n[g+6]=.06,Xg[d-1]=Yi.d/l}let p=Xg[0];n[R.py]=-.04-.035*a+.024*a*-A*-1+.008*A-f*.08,n[R.pz]=-.02*a,n[R.pyaw]=-p*.17*a*i,n[R.ppitch]=.1*a,n[R.proll]=.05*a*si(ro*s+.6),n[R.cpitch]=re(.05,.27,a)*zh(.25,i)+f*.25,n[R.cyaw]=p*.24*(.3+.7*a)*i,n[R.croll]=-n[R.proll]*.7,n[R.hpitch]=.02,n[R.hyaw]=0;for(let[g,m]of[[R.AL,-1],[R.AR,1]]){let u=m*p;n[g]=.12*a+u*re(.28,.92,a),n[g+1]=re(.14,.2,a)+(u<0?.1*a:0),n[g+3]=re(.35,1.55,a)+(u>0?.25*a:-.15*a),n[g+2]=.35*a+(u>0?.35*a:0)}return n}function J2(n,e,t){let i=Yg[e.style],s=e.foot,r=s>0?R.L:R.R,a=s>0?R.R:R.L,o=s>0?R.AR:R.AL,c=s>0?R.AL:R.AR,l=t/i,h=e.pow??.8,A=si(e.dir),f=Gd(e.dir),d=f,p=-A,g=(G,V)=>[e.bx+A*G+d*V,e.bz+f*G+p*V],m=e.style,u=m==="curl"?1:m==="pass"?1.25:0,v=g(-.03,-s*.21);n[a]=v[0],n[a+2]=v[1]-(e.slip||0),n[a+1]=Pt+.05*(1-ne(.1,.5,l))+(l>1.5?.05*ne(1.5,2,l)*h:0),n[a+3]=-.18*(1-ne(.2,.55,l))+.5*ne(1.35,2,l)*h,n[a+4]=-s*-e.dir*1+0,n[a+6]=.1;let x,y,T,S,b,C=0;m==="pass"?(x=pt([[0,-.18],[.55,-.42],[1,-.1],[1.5,.24],[2.2,.34],[2.9,.05]],l),y=pt([[0,s*.06],[1,0],[2.9,s*.1]],l),T=pt([[0,Pt],[.55,.2],[1,.125],[1.5,.17],[2.2,.24],[2.9,Pt]],l),S=-.12,b=ne(.2,.8,l)*(1-ne(1.8,2.8,l))*78*zd):m==="curl"?(x=pt([[0,-.2],[.55,-.62],[.82,-.38],[1,-.11],[1.35,.3],[1.9,.5],[2.6,.38],[3.2,.05]],l),y=pt([[0,s*.08],[.55,s*.24],[1,s*.015],[1.35,-s*.16],[1.9,-s*.34],[2.6,-s*.22],[3.2,s*.1]],l),T=pt([[0,Pt],[.55,.4],[.82,.24],[1,.135],[1.35,.33],[1.9,.62],[2.6,.35],[3.2,Pt]],l),S=pt([[0,0],[.55,.7],[1,.12],[1.9,-.1],[3.2,0]],l),b=ne(.3,.9,l)*(1-ne(1.3,2.4,l))*52*zd,C=-.18*ne(.6,1,l)*(1-ne(1.3,2,l))):m==="chip"?(x=pt([[0,-.2],[.55,-.5],[1,-.1],[1.35,.1],[1.9,.16],[2.8,.05]],l),y=0,T=pt([[0,Pt],[.55,.32],[1,.1],[1.35,.26],[1.9,.34],[2.8,Pt]],l),S=pt([[0,0],[.55,.6],[1,.05],[1.35,-.55],[2.8,0]],l),b=.12):(x=pt([[0,-.2],[.5,-.66],[.8,-.44],[1,-.115],[1.3,.36],[1.75,.62],[2.5,.42],[3.1,.05]],l),y=pt([[0,s*.08],[.5,s*.16],[1,s*.01],[1.75,-s*.14],[3.1,s*.1]],l),T=pt([[0,Pt],[.5,.5],[.8,.3],[1,.165],[1.3,.4],[1.75,.74+.12*h],[2.5,.38],[3.1,Pt]],l),S=pt([[0,0],[.5,1.25],[.85,1.05],[1,.88],[1.3,.8],[1.75,.35],[3.1,0]],l),b=ne(.4,.9,l)*(1-ne(1.2,2,l))*.24);let F=g(x,y);n[r]=F[0],n[r+2]=F[1],n[r+1]=zh(Pt*.8,T),n[r+3]=S,n[r+4]=b+s*e.dir,n[r+5]=C,n[r+6]=b*.62+.12*ne(.2,.6,l)*(1-ne(.9,1.2,l));let _=m==="pass"?.45:m==="chip"?.6:1,P=pt([[0,0],[.5,-.62],[1,.08],[1.6,.55],[3,0]],l)*_;n[R.pyaw]=e.dir*.8-s*-1*P*-1,n[R.cyaw]=e.dir*.7+s*pt([[0,0],[.5,.42],[1,-.05],[1.6,-.42],[3,0]],l)*_*1;let B=v[0]*.62,k=v[1]*.55;n[R.px]=re(n[R.px],B,ne(0,.6,l)*(1-ne(2,3,l))),n[R.pz]=re(n[R.pz],k-.13*ne(.1,.6,l)*_+.12*ne(1,1.7,l)*_,ne(0,.6,l)*(1-ne(2.2,3,l))),n[R.py]=-.075-.03*ne(0,.7,l)*(1-ne(1,1.6,l))+.03*ne(1.1,1.8,l)*(1-ne(2,2.8,l))*h,n[R.ppitch]=pt([[0,.08],[.5,.16],[1,-.1],[1.7,-.26*_],[3,.03]],l),n[R.proll]=s*pt([[0,0],[.6,.16],[1,.22],[1.8,.14],[3,0]],l)*_*(m==="curl"?1.35:1),n[R.cpitch]=pt([[0,.12],[.5,.05],[1,.26],[1.7,.2],[3,.08]],l)*(e.h>.5?.4:1)-(e.h>.5?.1*ne(.6,1.2,l):0),n[R.croll]=s*pt([[0,0],[.6,.14],[1,.24],[1.8,.12],[3,0]],l)*_*(m==="curl"?1.5:1),n[R.hyaw]=e.dir*.5*ne(1.2,1.9,l),n[R.hpitch]=.42*ne(.1,.5,l)*(1-ne(1.25,1.7,l));let D=_;return n[o]=pt([[0,.2],[.5,.35],[1,.25],[1.7,.5],[3,.2]],l),n[o+1]=pt([[0,.3],[.5,1.35],[1,1.05],[1.7,.45],[3,.2]],l)*D+(1-D)*.4,n[o+3]=pt([[0,.6],[.5,.35],[1.7,1],[3,.5]],l),n[o+2]=0,n[c]=pt([[0,.1],[.5,.55],[1,-.5],[1.7,-1],[3,.1]],l)*D,n[c+1]=pt([[0,.2],[1,.6],[1.7,.8],[3,.2]],l)*D,n[c+3]=.55,n[c+2]=0,n}function Z2(n,e,t){let i=e.dir<0?-1:1,s=Hd(e.dir),r=ne(0,.16,t),a=ne(.12,.36,t),o=ne(.42,.66,t),c=ne(1.25,1.8,t),l=s*(72+14*o)*zd*a*(1-c);nn(n,t,0,.9*(1-c));let h=e.high*.62*si(xi*Ut((t-.12)/.62))*s+(1-s)*e.high*.35*si(xi*Ut((t-.1)/.6)),A=s*(1-c);n[R.rroll]=-i*l,n[R.ry]=h+A*re(0,.115,a)*1;let f=i>0?R.L:R.R,d=i>0?R.R:R.L;return n[R.py]=re(n[R.py],-.05,a*A)-.08*r*(1-a),n[f+1]=re(n[f+1],.16,a*A),n[f+2]=re(n[f+2],-.18,a*A),n[f+3]=re(0,.7,a*A),n[d+1]=re(n[d+1],.34,a*A),n[d]=re(n[d],i*-.12,a*A),n[d+2]=re(n[d+2],.1,a*A),n[d+3]=re(0,.5,a*A),n[R.cpitch]=re(n[R.cpitch],.12,a),n[R.croll]=-i*.22*a*A,n[R.hpitch]=0,n[R.hold]=ne(.06,.28,t)*(1-c),n[R.hx]=re(0,i*.05,s*a),n[R.hy]=re(.95+e.high*.75,1.72,s*a),n[R.hz]=re(.36,.2,a),n[R.spread]=.1,n}function $2(n,e=1){return n[R.hold]=e,n[R.hx]=0,n[R.hy]=1.02,n[R.hz]=.27,n[R.spread]=.105,n[R.cpitch]=zh(n[R.cpitch],.1),n}function eS(n,e){let t=e/.5;return nn(n,e),n[R.AR]=pt([[0,.6],[.4,-2.2],[.55,-3],[.75,1.4],[1,.6]].map(i=>[i[0],i[1]]),t),n[R.AR]=pt([[0,1.2],[.45,2.75],[.7,1.5],[1,.3]],t),n[R.AR+3]=pt([[0,1],[.45,1.3],[.68,.1],[1,.4]],t),n[R.AR+1]=.25,n[R.AL]=pt([[0,.8],[.4,1.3],[.8,-.3],[1,0]],t),n[R.cyaw]=pt([[0,0],[.45,-.55],[.75,.5],[1,0]],t),n[R.cpitch]=pt([[0,.05],[.45,-.12],[.75,.32],[1,.05]],t),n[R.L+2]=.18,n[R.R+2]=-.16,n}function tS(n,e,t){let i=ne(0,.16,t),s=ne(.55,.95,t),r=i*(1-s),a=e.foot||1,o=a>0?R.L:R.R,c=a>0?R.R:R.L;return nn(n,t),n[R.py]=re(n[R.py],-.6,r),n[R.pz]=-.28*r,n[R.ppitch]=-.85*r,n[R.cpitch]=re(.05,-.52,r),n[R.hpitch]=.1,n[R.proll]=a*.25*r,n[o]=re(n[o],a*.04,r),n[o+1]=re(Pt,.13,r),n[o+2]=re(0,.52,r),n[o+3]=re(0,-.5,r),n[c]=re(n[c],-a*.12,r),n[c+1]=re(Pt,.1,r),n[c+2]=re(0,.1,r),n[c+3]=re(0,.5,r),n[c+6]=.9*r,n[R.AL]=re(.1,-.7,r),n[R.AR]=re(.1,-.7,r),n[R.AL+1]=n[R.AR+1]=re(.2,.85,r),n[R.AL+3]=n[R.AR+3]=.35,n}function nS(n,e,t){let i=ne(0,.1,t)*(1-ne(.22,.42,t)),s=e.foot>0?R.L:R.R;return n[s]=re(n[s],e.bx,i),n[s+2]=re(n[s+2],Vd(.55,e.bz),i),n[s+1]=re(n[s+1],.12,i),n[s+3]=re(n[s+3],-.1,i),n[R.py]-=.1*i,n[R.pz]+=.1*i,n[R.cpitch]+=.2*i,n[R.AL+1]+=.5*i,n[R.AR+1]+=.5*i,n}function iS(n,e){let t=si(xi*Ut(e/.75));return n[R.cpitch]+=.7*t,n[R.py]-=.1*t,n[R.AL]+=1.1*t,n[R.AR]+=.9*t,n[R.AL+1]+=.7*t,n[R.AR+1]+=.8*t,n[R.hpitch]+=.2*t,n}function sS(n,e,t){let i=Ut(e/.42),s=si(xi*i),r=t>0?R.L:R.R,a=-xi*.75+i*ro*.8;return n[r]=re(n[r],t*(.02+.22*Gd(a+xi*.5)),s),n[r+2]=re(n[r+2],.36+.17*si(a+xi*.5),s),n[r+1]=re(n[r+1],.27,s),n[r+3]=re(n[r+3],.3,s),n[R.pyaw]+=-t*.35*s,n[R.cyaw]+=t*.45*s,n[R.croll]+=-t*.2*s,n[R.px]+=t*.06*s,n[R.py]-=.04*s,n[R.AL+1]+=.6*s,n[R.AR+1]+=.6*s,n}function ao(n,e,t,i=0){let s=t+i*.17;if(e==="jump"){let r=s*1.25%1,a=si(xi*Ut((r-.22)/.6));nn(n,t);let o=ne(0,.18,r)*(1-ne(.2,.3,r))+ne(.82,.9,r)*(1-ne(.92,1,r));n[R.ry]=.34*a,n[R.py]-=.13*o;for(let l of[R.L,R.R])n[l+3]=.8*a,n[l+1]=Pt+.05*a,n[l+2]=-.14*a;let c=ne(.12,.3,r)*(1-ne(.85,1,r));n[R.AL]=re(1.2,2.9,c),n[R.AR]=re(1.2,2.9,c),n[R.AL+1]=n[R.AR+1]=.32,n[R.AL+3]=n[R.AR+3]=re(1.3,.35,c),n[R.hpitch]=-.25*a,n[R.cpitch]=-.1*a}else if(e==="slide"){let r=ne(0,.3,t);nn(n,t),n[R.py]=re(-.035,-.4,r),n[R.ppitch]=-.22*r,n[R.cpitch]=-.42*r,n[R.hpitch]=-.35*r;for(let[o,c]of[[R.L,1],[R.R,-1]])n[o]=c*re(.1,.16,r),n[o+2]=re(0,-.38,r),n[o+1]=re(Pt,.07,r),n[o+3]=1.45*r,n[o+6]=.25;let a=si(t*9)*.08;n[R.AL]=n[R.AR]=re(.2,.55+a,r),n[R.AL+1]=n[R.AR+1]=re(.2,1.75+a,r),n[R.AL+3]=n[R.AR+3]=re(.4,.35,r)}else if(e==="pump"){nn(n,t);let r=Hd(si(s*5));n[R.py]-=.03*r,n[R.AR]=re(1.9,2.6,r),n[R.AR+1]=.2,n[R.AR+3]=re(1.7,1,r),n[R.AL]=.5,n[R.AL+3]=1.4,n[R.AL+1]=.3,n[R.cyaw]=-.25,n[R.hpitch]=-.15,n[R.croll]=.08*si(s*5)}else e==="sad"&&(nn(n,t),n[R.cpitch]=.22,n[R.hpitch]=.55,n[R.AL]=n[R.AR]=.5,n[R.AL+1]=n[R.AR+1]=.62,n[R.AL+3]=n[R.AR+3]=1.75,n[R.AL+2]=n[R.AR+2]=.9);return n}var si,Gd,Hd,Vd,zh,xi,bP,xP,wP,yP,ro,Ut,ne,re,zd,W2,Qd,Xg,Yi,Y2,Yg,j2,K2,oo=et(()=>{jr();({sin:si,cos:Gd,abs:Hd,min:Vd,max:zh,PI:xi,exp:bP,sign:xP,hypot:wP,atan2:yP}=Math),ro=xi*2,Ut=n=>Vd(1,zh(0,n)),ne=(n,e,t)=>(t=Ut((t-n)/(e-n)),t*t*(3-2*t)),re=(n,e,t)=>n+(e-n)*t,zd=xi/180,W2=(n,e)=>{let t=(e-n)%ro;return t>xi&&(t-=ro),t<-xi&&(t+=ro),t},Qd=(n,e,t,i)=>{for(let s=0;s<R.N;s++)n[s]=e[s]+(t[s]-e[s])*i;return n};Xg=[0,0],Yi={y:0,d:0,t:0};Y2=n=>n/(2*(.42+.17*n)),Yg={laces:.24,curl:.25,pass:.16,chip:.2,volley:.24},j2={laces:.78,curl:.8,pass:.46,chip:.6,volley:.8};K2=.34});var Jg,jg=et(()=>{Jg={power:{q0:-1,n:142,d:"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"},wrap:{q0:-1,n:142,d:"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"},low:{q0:-1,n:142,d:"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"},firm:{q0:-1,n:141,d:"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"}}});function Gh(n,e,t,i){let s=qd(0,oS(e.n-1.001,(t-e.q0)*60)),r=s|0,a=s-r,o=r*Kg,c=o+Kg,l=e.d,h=f=>(l[o+f]+(l[c+f]-l[o+f])*a)/4e3,A=i>0;for(let f=0;f<41;f++)n[f]=0;for(let f=0;f<11;f++)n[f]=h(f);for(let f=0;f<7;f++)n[(A?R.L:R.R)+f]=h(11+f),n[(A?R.R:R.L)+f]=h(18+f);for(let f=0;f<4;f++)n[(A?R.AL:R.AR)+f]=h(25+f),n[(A?R.AR:R.AL)+f]=h(29+f);if(!A)for(let f of[R.px,R.pyaw,R.proll,R.cyaw,R.croll,R.hyaw,R.L,R.R])n[f]=-n[f];return[h(41)*i,h(42),h(43)*i]}function Zg(n,e){let t=Mn(),i=Gh(t,n,0,e),s=e>0?R.R:R.L,r=aS(i[2]),a=ev(i[2]);return[-(i[0]+r*t[s]+a*t[s+2]),-(i[1]-a*t[s]+r*t[s+2])]}function nv(n,e,t){let i=Gh(t,n.c,e,n.s);if(i[0]+=n.o[0],i[1]+=n.o[1],n.run&&e<-.12){let s=1-ne(-.4,-.12,e),r=Gh($g,n.run,e,n.s);Qd(t,t,$g,s),i[0]=re(i[0],r[0]+n.ro[0],s),i[1]=re(i[1],r[1]+n.ro[1],s),i[2]=re(i[2],r[2],s)}return i}function iv(n,e){let t=lS[n],i=Xd[t.clip],s={type:n,W:t,c:i,s:e,run:t.run&&Xd[t.run]},r=Mn(),a=Gh(r,i,0,e),o=e>0?R.R:R.L;return s.fix={y:t.h-r[o+1],pitch:t.pitch*Wd-r[o+3],yaw:t.yaw*Wd-(r[o+4]+(e>0?-1:1)*a[2]),roll:t.roll*Wd-r[o+5]*.6,knee:t.knee},s.o=Zg(i,e),s.run&&(s.ro=Zg(s.run,e)),s}function sv(n,e,t){let{W:i,s}=n,r=n.fix,a=s>0?R.R:R.L,o=s>0?R.L:R.R,c=ne(-.13,-.015,t)*(1-ne(.05+(i.hold||0),.34+(i.hold||0),t)),l=ne(-.075,-.005,t)*(1-ne(0,.09,t)),h=ne(-.13,-.015,t)*(1-ne(.1,.46,t)),A=ne(.01,.2,t)*(1-ne(.34,.62,t));e[a+1]+=r.y*l+i.rise*A,e[a+3]+=r.pitch*h,e[a+4]+=r.yaw*c,e[a+5]=re(e[a+5],i.roll*tv/180,c),e[a+6]+=r.knee*ne(-.16,-.02,t)*(1-ne(.1,.36,t)),e[a]+=s*i.across*A,e[a+1]=qd(e[a+1],Pt*.95+qd(0,ev(e[a+3]))*.105),n.type==="outside"&&(e[R.cyaw]+=s*.16*A,e[R.proll]+=0),n.type==="chip"&&(e[R.cpitch]-=.14*ne(-.1,.02,t)*(1-ne(.2,.5,t)),e[a+3]-=.5*ne(0,.1,t)*(1-ne(.3,.5,t)))}var ev,aS,qd,oS,tv,Wd,Xd,Kg,lS,$g,rv=et(()=>{jr();oo();jg();({sin:ev,cos:aS,max:qd,min:oS,PI:tv}=Math),Wd=tv/180,Xd={};for(let[n,e]of Object.entries(Jg)){let t=atob(e.d),i=new Uint8Array(t.length);for(let s=0;s<t.length;s++)i[s]=t.charCodeAt(s);Xd[n]={q0:e.q0,n:e.n,d:new Int16Array(i.buffer)}}Kg=44,lS={inside:{clip:"wrap",run:"firm",fwd:-.128,side:.05,h:.15,pitch:12,yaw:56,roll:-12,knee:.3,across:.05,rise:.06},outside:{clip:"power",fwd:-.145,side:-.056,h:.165,pitch:36,yaw:-44,roll:12,knee:-.46,hold:.12,across:.2,rise:-.12},laces:{clip:"power",fwd:-.15,side:.012,h:.18,pitch:44,yaw:10,roll:0,knee:0,across:0,rise:0},dip:{clip:"firm",fwd:-.15,side:.012,h:.18,pitch:40,yaw:12,roll:0,knee:0,across:0,rise:0},knuckle:{clip:"low",fwd:-.145,side:.02,h:.165,pitch:26,yaw:26,roll:0,knee:.05,across:-.04,rise:0},chip:{clip:"low",fwd:-.135,side:.012,h:.112,pitch:10,yaw:18,roll:0,knee:0,across:-.05,rise:.05},push:{clip:"low",fwd:-.12,side:.052,h:.13,pitch:4,yaw:66,roll:-10,knee:.34,across:-.06,rise:-.05}};$g=Mn()});function Hh(n,e){let t=n.clone().negate().normalize(),i=new dr().crossVectors(t,e).normalize(),s=new dr().crossVectors(i,t);return Qh.makeBasis(i,t,s),new jl().setFromRotationMatrix(Qh)}function Xl(n,e){let t=n.length;if(e<=n[0][0])return n[0][1];if(e>=n[t-1][0])return n[t-1][1];let i=0;for(;e>n[i+1][0];)i++;let s=p=>(n[p+1][1]-n[p][1])/(n[p+1][0]-n[p][0]),r=p=>{if(p<=0)return 0;if(p>=t-1)return s(t-2);let g=s(p-1),m=s(p);return g*m<=0?0:2*g*m/(g+m)},a=n[i+1][0]-n[i][0],o=(e-n[i][0])/a,c=n[i][1],l=n[i+1][1],h=r(i)*a,A=r(i+1)*a,f=o*o,d=f*o;return c*(2*d-3*f+1)+h*(d-2*f+o)+l*(3*f-2*d)+A*(d-f)}function lv(n,e,t,i,s,r){let a=e.clone().sub(n),o=a.length(),c=(i+s)*.998,l=1;o>c&&(r&&(l=zn(r,o/c)),o=zn(o,c*l)),i*=l,s*=l,a.normalize();let h=(o*o+i*i-s*s)/(2*o),A=Math.sqrt(Yt(0,i*i-h*h)),f=t.clone().addScaledVector(a,-t.dot(a));return f.lengthSq()<1e-4&&f.set(0,0,1).addScaledVector(a,-a.z),f.normalize(),{mid:n.clone().addScaledVector(a,h).addScaledVector(f,A),end:n.clone().addScaledVector(a,o),p:f}}function fS(n,e){let t=n.P,i=t.bones;Pn=zl(t.kind||"M").rest,n.keeperSet||(t.set(Mn(),0,0,0),n.keeperSet=1),t.group.position.set(0,0,0),t.group.rotation.set(0,0,0),t.tilt.position.set(0,0,0),t.tilt.rotation.set(0,0,0);let{pq:s,cq:r}=e,a=s.clone().slerp(r,.5),o=(g,m,u,v)=>{i[g].position.copy(Pn[g]).sub(Pn[m]).applyQuaternion(u).add(i[m].position),i[g].quaternion.copy(v)};i[0].position.copy(e.hip).divideScalar(Yl),i[0].quaternion.copy(s),o(1,0,s,a),o(2,1,a,r);let c=i[2].position.clone().add(Ye(0,.36,0).applyQuaternion(r)),l=e.look.clone().divideScalar(Yl).sub(c).normalize(),h=Ye(0,1,0).applyQuaternion(r).lerp(cv,.35).normalize(),A=new dr().crossVectors(h,l).normalize(),f=new dr().crossVectors(l,A);Qh.makeBasis(A,f,l);let d=new jl().setFromRotationMatrix(Qh),p=r.angleTo(d);p>1.05&&(d=r.clone().slerp(d,1.05/p)),e.nod&&d.multiply(Rn(e.nod)),o(3,2,r,r.clone().slerp(d,.45)),o(4,3,i[3].quaternion,d);for(let g of["L","R"]){let m=g==="L"?1:-1,u=lo["arm"+g],v=e.hands[g],x=Pn[u].clone().sub(Pn[2]).applyQuaternion(r).add(i[2].position),y=v.p.clone().divideScalar(Yl),T=y.clone().sub(x).normalize(),S=ne(.4,.52,y.distanceTo(x));x.addScaledVector(T,.045*S),y.addScaledVector(T,-.055);let b=lv(x,y,v.pole,Pn[lo["fore"+g]].distanceTo(Pn[u]),Pn[lo["hand"+g]].distanceTo(Pn[lo["fore"+g]]),1.07),C=b.p.clone().negate(),F=ji(-m*ov);i[u].position.copy(x),i[u].quaternion.copy(Hh(b.mid.clone().sub(x),C)).multiply(F),i[u+1].position.copy(b.mid),i[u+1].quaternion.copy(Hh(b.end.clone().sub(b.mid),C)).multiply(F),i[u+2].position.copy(b.end),i[u+2].quaternion.copy(i[u+1].quaternion),i[u+2].scale.setScalar(1.26);let _=e.feet[g],P=lo["thigh"+g],B=Pn[P].clone().sub(Pn[0]).applyQuaternion(s).add(i[0].position),k=lv(B,_.p.clone().divideScalar(Yl),_.pole,Pn[P].distanceTo(Pn[P+1]),Pn[P+1].distanceTo(Pn[P+2]));k.mid.y<.075&&(k.mid.y=.075),k.end.y<.06&&(k.end.y=.06),i[P].position.copy(B),i[P].quaternion.copy(Hh(k.mid.clone().sub(B),k.p)),i[P+1].position.copy(k.mid);let D=Hh(k.end.clone().sub(k.mid),k.p);i[P+1].quaternion.copy(D);let G=_.q.clone().slerp(D.clone().multiply(Rn(_.toe??.55)),_.free||0);i[P+2].position.copy(k.end),i[P+2].quaternion.copy(G),o(P+3,P+2,G,G),!_.free&&_.heel>0&&i[P+3].quaternion.multiply(Rn(-zn(_.heel,.7)));let V=lo["clav"+g];i[V].position.copy(Pn[V]).sub(Pn[2]).applyQuaternion(r).add(i[2].position),i[V].quaternion.copy(r).slerp(i[u].quaternion.clone().multiply(ji(m*ov)),.12*S)}xd(i,t.kind||"M",1)}function qh(n){let{x:e,z:t,time:i,ball:s}=n,r=n.crouch||0,a=n.hop||0,o=gn(os*Ut(a/.8)),c=ne(.72,1,a),l=(1-ne(0,.3,a))*(n.calm??1),h=i*4.4,A=gn(h)*l,f={feet:{},hands:{}},d=.24+.07*c+.05*r,p=.8-.075*c-.1*r+.012*co(h*2)*l;f.hip=Ye(e+.045*A,p+.075*o,t-.1-.03*c);let g=.42+.1*c+.12*r;f.pq=ji(-.035*A).multiply(Rn(.34+.08*c+.1*r)),f.cq=ji(.03*A).multiply(Rn(g)),f.look=s||Ye(e,1,t+9);for(let[m,u]of[["L",1],["R",-1]]){let v=Yt(0,-u*A-.25)*.05*l,x=.16+.18*c+v*5;f.feet[m]={p:Ye(e+u*(d+0),Ao+gn(x)*.115+v+.06*o,t),q:Jr(u*.26).multiply(Rn(x)),heel:x,pole:Ye(u*.32,0,1),free:0},f.hands[m]={p:Ye(e+.03*A+u*(.33+.05*c),.8+.02*gn(h+u)*l-.03*c+.05*o,t+.42),pole:Ye(u*.75,-.65,-.25)}}return f}function uS(n){let{x:e,z:t,time:i,t:s,D:r,G:a,ball:o}=n,c=jd(a.x-e)||1,l=s/r,h=Yt(0,s-r),A=Vh(a.x-e),f=Yt(.16,zn(2.35,a.y)),d=c>0?"L":"R",p=c>0?"R":"L",g={feet:{},hands:{}},m=qh({...n,hop:1,crouch:.25}),u=Yt(.32,zn(1.62,cS(A-.12,f-.52))),v=.99,x=Ye(a.x-c*v*gn(u),Yt(.24,f-v*co(u)),a.z-.16),y=x.y,T=zn(.42,.1+.17*A),S=.72,b=Vh(x.x-m.hip.x)*1.45/r,C=l<=0?0:l<S?1.0069*l*l:.522+1.707*(l-S),F=zn(.6,b*.17),_=re(m.hip.x,x.x,zn(1,C))+c*F*(1-Math.exp(-h/.17)),P=m.hip.y,B=.185,k=l<1?Xl([[0,P],[.3,zn(P,.66)-.03*(1-y)],[S,re(.58,y,.6)],[1,y]],l):0,D=l<1?0:(y-re(.58,y,.6))/(r*.28)*.16,G=y+D*h-4.9*h*h,V=(D+Math.sqrt(Yt(0,D*D+19.6*Yt(0,y-B))))/9.8;l>=1&&(k=h<V?Yt(B,G):B+.035*gn(os*Ut((h-V)/.22))*Ut(y-.2)),g.hip=Ye(_,k,re(m.hip.z,x.z,ne(.05,1,l))+.05*ne(0,.4,h));let N=ne(0,V+.05,h),Q=ne(V+.05,V+.55,h),H=1.5,j=u+(H-u)*N,$=Xl([[0,0],[.18,.09],[.42,.36],[S,.73],[1,1]],l),ae=Xl([[0,0],[.18,.2],[.42,.54],[S,.86],[1,1.03]],l),Ie=c*(.42*ne(.05,.5,l)*(1-.45*ne(.6,1,l))+.3*N),K=gn(os*Ut(l))*0;g.pq=ji(-c*(l<1?u*$:re(u,H+.03,N))).multiply(Jr(Ie*.8)).multiply(Rn(re(.42,.1,ne(.25,.9,l))+.1*N+.1*Q)),g.cq=ji(-c*(l<1?u*ae:re(u*1.03,H-.1,N)-.16*Q)).multiply(Jr(Ie)).multiply(Rn(re(.52,-.04,ne(.25,.95,l))+.12*N+.16*Q));let le=(An,...z)=>Ye(...z).applyQuaternion(An).add(g.hip),xe=(An,...z)=>Ye(...z).applyQuaternion(An),Ce=e+c*re(.31,.31+T,ne(0,.24,l)),ce=Xl([[0,.34],[.1,.25],[.24,.1],[.45,.16],[.62,.55],[.8,1.15]],l),Oe=gn(os*Ut(l/.24))*.05,Ot={p:Ye(Ce+c*gn(ce)*.03,Ao+gn(zn(ce,1.3))*.135+Oe,t+.04*ne(0,.3,l)+(1-co(ce))*.1),q:Jr(c*re(.26,.72,ne(0,.24,l))).multiply(Rn(ce)),heel:ce,pole:Ye(c*.75,.1,1),free:0},we={p:le(g.pq,c*.07,-.86+.05*Ut(h/.3)+.1*Q,-.13-.1*Q),q:g.pq.clone(),pole:xe(g.pq,c*.15,0,1),free:1,toe:.85};g.feet[d]=Yd(Ot,we,ne(.76,1.02,l));let Ue=Xl([[0,.34],[.2,.42],[.45,.95],[.6,1.25]],l),je={p:Ye(e-c*.31+c*.03*ne(.3,.6,l),Ao+gn(zn(Ue,1.3))*.135,t+(1-co(Ue))*.1),q:Jr(-c*.2+c*.35*ne(.1,.5,l)).multiply(Rn(Ue)),heel:Ue,pole:Ye(-c*.1+c*.35*ne(.1,.5,l),.05,1),free:0},Xe=ne(.62,1.05,l)*(1-.55*ne(V*.4,V+.12,h)),ht={p:le(g.pq,-c*(.13+.1*Xe-.1*N),-.8+.4*Xe+.12*Q,-.1+.24*Xe+.16*N),q:g.pq.clone(),pole:xe(g.pq,-c*(.55-.35*N),.35,1),free:1,toe:.75};g.feet[p]=Yd(je,ht,ne(.5,.86,l));let zt=ne(.22,.97,l),Kt=ne(.3,1,l),St=gn(os*Ut(l/.42))*.1,En=xe(g.pq,1,0,0),Zt=le(g.cq,0,v,.16),Bn=l<1?a.clone().add(Ye(g.hip.x-x.x,g.hip.y-x.y,g.hip.z-x.z).multiplyScalar(1-ne(.75,1,l))):Zt.clone(),Zn=ne(0,.12,h);l>=1&&Bn.copy(a).add(Ye(g.hip.x-x.x,g.hip.y-x.y,0)).lerp(Zt,Zn);for(let[An,z,Wn]of[[d,c,zt],[p,-c,Kt]]){let yt=m.hands[An].p.clone().sub(m.hip).applyQuaternion(ji(-c*u*ae*.7)).add(g.hip);yt.y-=St,yt.z-=St*.4;let vt=Bn.clone().addScaledVector(En,z*.095).addScaledVector(xe(g.cq,0,1,0),z===c?.02:-.02);if(n.held)vt.copy(Bn).addScaledVector(En,z*.12).lerp(le(g.cq,z*.12,.34,.36),ne(.03,.4,h));else{let pe=le(g.cq,z*.1,z===c?.88:.8,z===c?.2:.3);pe.y=Yt(z===c?.1:.13,pe.y),vt.lerp(pe,Q)}vt.y=Yt(.105,vt.y),g.hands[An]={p:yt.lerp(vt,Wn).addScaledVector(xe(g.cq,-z*.25*(z===c?0:1),.25,1),.24*gn(os*Wn)),pole:Ye(z*.6,-.6,-.35).lerp(xe(g.cq,z*.55,-.2,-.75),zt)}}return g.look=l<1?a.clone().lerp(o||a,.6):n.held?a.clone().lerp(Ye(g.hip.x,1,t+8),ne(.3,.6,h)):(o||a).clone(),g.nod=n.sad?.35*Q:0,l>=1&&g.look.distanceTo(g.hip)>12&&g.look.copy(a),g}function dS(n){let{x:e,z:t,t:i,D:s,G:r,time:a}=n,o=i/s,c=qh({...n,hop:1,crouch:.1}),l=ne(.15,1,o),h=Yt(.14,zn(2.6,r.y)),A=Yt(-.9,zn(.9,r.x-e)),f=jd(A)||1,d=1-ne(.35,.95,h),p=ne(1.45,2,h),g={feet:{},hands:{}},m=Yt(0,r.z-t-.5)*.85*l,u=n.held?0:ne(.35,.9,i-s),v=ne(.05,.8,o)*A*.72,x=p*Yt(0,h-1.86)*gn(os*Ut((i-s*.45)/(s*1.1+.12))),y=gn(os*Ut(o/.55))*.07*p;g.hip=Ye(c.hip.x+v,re(re(c.hip.y,.88,p*l),.47,d*l)-y+x,c.hip.z+.08*d*l+.06*p*l+m);let T=-A*.22*l;g.pq=ji(T*.6).multiply(Rn(re(re(.42,.12,p*l),.55,d*l))),g.cq=ji(T).multiply(Rn(re(re(.52,-.05,p*l),1.02,d*l)));for(let[S,b]of[["L",1],["R",-1]]){let C=b===f,F=C?ne(.02,.34,o):ne(.34,.72,o),_=gn(os*Ut(C?o/.34:(o-.34)/.38))*.05,P=d*l*(C?0:1),B=re(.34,.15,l)+.9*P+.8*p*Ut(x*6),k=p*Ut(x*5)*(C?1:0);g.feet[S]={p:Ye(e+b*re(.31,.23,l)+v*F,Ao+gn(zn(B,1.3))*.13+_+x+.22*k,t-.34*P+.08*k+m),q:Jr(b*.24).multiply(Rn(B)),heel:B,pole:Ye(b*re(.32,.5,d*l),-.6*P,1),free:Ut(x*6)*.8,toe:.6};let D=(...N)=>Ye(...N).applyQuaternion(g.cq).add(g.hip),G=g.hip.clone().add(Ye(b*.31,.02,.5)),V=Ye(r.x+b*(n.held?.12:.1),h,r.z-.02);V.y=Yt(.11,V.y),n.held&&V.lerp(D(b*.12,.34,.36),ne(.03,.35,i-s)),g.hands[S]={p:c.hands[S].p.clone().add(Ye(v,0,0)).lerp(V,l).lerp(G,u),pole:Ye(b*re(.7,.45,p),-.65,-.25)}}return g.look=n.held?Ye(g.hip.x,1,t+8):n.ball?Ye(n.ball.x,n.ball.y,Yt(n.ball.z,t+1.1)):r.clone(),g}function Wh(n,e,t){if(t<=0)return n;if(t>=1)return e;let i={hip:n.hip.clone().lerp(e.hip,t),pq:n.pq.clone().slerp(e.pq,t),cq:n.cq.clone().slerp(e.cq,t),look:n.look.clone().lerp(e.look,t),nod:re(n.nod||0,e.nod||0,t),hands:{},feet:{}};for(let s of["L","R"])i.hands[s]={p:n.hands[s].p.clone().lerp(e.hands[s].p,t),pole:n.hands[s].pole.clone().lerp(e.hands[s].pole,t)},i.feet[s]=Yd(n.feet[s],e.feet[s],t);return i}function pS(n,e,t){let i=jd(e.go?.G.x-e.x)||1,s=n.hip,r=re(s.x,e.upX??s.x,.4),a=s.z+.05,o={hip:Ye(r-i*.12,.45,a),pq:ji(-i*.42).multiply(Rn(.62)),cq:ji(-i*.34).multiply(Rn(.92)),look:n.look,nod:0,feet:{},hands:{}};for(let[c,l]of[["L",1],["R",-1]]){let h=l===i;o.hands[c]={p:Ye(r+i*(h?.5:.12),.11,a+(h?.34:.46)),pole:Ye(l*.6,.2,-.4)},o.feet[c]=h?{p:Ye(r-i*.1,Ao+.1,a-.42),q:Rn(1.2),heel:1.2,pole:Ye(i*.4,-.5,1),free:0}:{p:Ye(r-i*.42,Ao,a+.02),q:Jr(-i*.3).multiply(Rn(.1)),heel:.1,pole:Ye(-i*.5,.2,1),free:0}}return Wh(Wh(n,o,ne(0,.52,t)),qh({...e,x:e.upX??s.x,z:e.upZ??e.z,hop:0}),ne(.44,1,t))}function mS(n,e){let t=e.q===void 0?0:e.q<0?Ut((e.q+.3)/.3):1,i={...e,hop:t},s=qh(i);if(e.go&&e.go.t>0){let o={...e,...e.go},c=Vh(o.G.x-e.x),l=e.go.dive??c>(o.G.y<.6?.55:.72)?uS(o):dS(o);s=Wh(s,l,ne(0,.07,o.t)),e.up>0&&(s=pS(s,e,e.up))}let r=n.last,a=r?e.time-r.time:9;if(a>0&&a<.06&&s.hip.distanceTo(r.hip)>.16&&(n.fade={from:n.pose,at:e.time}),n.last={time:e.time,hip:s.hip.clone()},n.fade){let o=ne(0,.13,e.time-n.fade.at);o>=1||e.time<n.fade.at?n.fade=null:s=Wh(n.fade.from,s,o)}if(e.grab&&e.go&&!e.held)for(let[o,c]of[["L",1],["R",-1]])s.hands[o].p.lerp(e.grab.p.clone().addScaledVector(Ye(1,0,0).applyQuaternion(s.cq),c*.1),e.grab.w);fS(n,s),n.pose=s,n.ballAt=s.hands.L.p.clone().add(s.hands.R.p).multiplyScalar(.5).add(Ye(0,0,.05).applyQuaternion(s.cq))}function Kr(n,e,t,i,s,r){let a={x:e.x0??e.bx,z:e.z,time:t,q:i,ball:s&&Ye(...s.p),sad:r,held:e.caught},o=e.plan;if(o&&o.pose){let l=o.pose,h=e.x0+l.bx+gn(l.th)*2,A=l.by+co(l.th)*2;l.mode!=="dive"&&(h=re(h,o.cx,.8),A=Yt(.14,zn(2.55,o.cy)));let f=1-ne(.2,.7,av(o.cx-h,o.cy-A)),d=Ye(re(h,o.cx,f),Yt(.12,re(A,o.cy,f)),e.z+.3),p=Yt(.26,zn(.62,o.tc-o.start-.03));if(s&&s.v&&s.v[2]<-3&&!e.caught&&e.t<o.start+p+.1){let g=(s.p[2]-d.z)/-s.v[2];if(g>0){let m=s.p[0]+s.v[0]*g,u=Yt(.12,s.p[1]+s.v[1]*g-4.9*g*g),v=e.x0+l.bx,x=l.by+.12,y=gn(l.th)*2,T=co(l.th)*2,S=Ut(((m-v)*y+(u-x)*T)/(y*y+T*T)),b=(1-ne(0,.25,g))*(1-ne(.34,.5,av(m-v-y*S,u-x-T*S)));o.hit=[m,u,re(p,e.t+g-o.start,b),b]}}o.hit&&(p=Yt(.2,o.hit[2]),a.grab={p:Ye(o.hit[0],o.hit[1],d.z),w:o.hit[3]*(1-ne(.02,.14,e.t-o.start-p))}),o.dive??(o.dive=l.mode==="dive"||Vh(d.x-a.x)>.8),a.go={t:e.t-o.start,D:p,G:d,dive:o.dive}}else o&&(a.crouch=ne(0,.15,e.t-e.react)*.5);mS(n,a)}var gn,co,Vh,zn,Yt,os,cS,av,jd,dr,jl,AS,cv,hS,ov,Pn,Yl,lo,Ao,Qh,Rn,Jr,ji,Ye,Yd,Av=et(()=>{Xt();jr();oo();wh();({sin:gn,cos:co,abs:Vh,min:zn,max:Yt,PI:os,atan2:cS,hypot:av,sign:jd}=Math),dr=L,jl=kn,AS=new dr(1,0,0),cv=new dr(0,1,0),hS=new dr(0,0,1),ov=35*os/180,Pn=zl("M").rest,Yl=1.17,lo=Object.fromEntries(ii.names.map((n,e)=>[n,e])),Ao=Pt*Yl,Qh=new Ge,Rn=n=>new jl().setFromAxisAngle(AS,n),Jr=n=>new jl().setFromAxisAngle(cv,n),ji=n=>new jl().setFromAxisAngle(hS,n),Ye=(n,e,t)=>new dr(n,e,t);Yd=(n,e,t)=>({p:n.p.clone().lerp(e.p,t),q:n.q.clone().slerp(e.q,t),pole:n.pole.clone().lerp(e.pole,t),free:re(n.free||0,e.free||0,t),heel:re(n.heel||0,e.heel||0,t),toe:e.toe??n.toe})});function Zr(n,e=0){let t=n.cut||wS[e%6],i=new Ph({head:n.head,iris:n.iris,freckles:n.freckles,skin:zs(n.skin)||bS[(e*5+1)%6],hair:t,hairColor:zs(n.hair)||xS[(e*7+3)%6],girl:n.girl??t==="tail",a:zs(n.shirt),b:zs(n.trim??16777215),shorts:zs(n.shorts),socks:zs(n.socks??n.shirt),boots:zs(n.boots)||["#ff5a1f","#19e0c5","#ffe600","#f4f7fb"][e%4],gloves:zs(n.gloves),sleeves:n.sleeves,bootKind:n.bootKind,band:zs(n.band),number:n.number??2+e%9,name:n.name,style:n.style||"plain",ink:n.ink,outline:n.outline}),s={P:i,root:i.group,u:i.mat.userData.u,a:Mn(),b:Mn(),c:Mn(),mood:null,moodT:0,free(){i.group.removeFromParent(),i.mat.userData.u.kit.value?.dispose(),i.mat.dispose(),i.skel.dispose()}};return i.group.scale.setScalar(Kl),s.u.rimP.value=.7,s}function pr(n,e,t,i,s,r){let a=n.root;n.P.set(e,0,0,r),a.position.set(t,i,s),a.rotation.set(0,r,0)}function $r(n,e){n.P.face(0,e),n.moodT=n.mood?n.moodT+e:0}function _S(n,e){return n.chip?"chip":n.knuckle?"knuckle":n.top&&gS(n.wy)<28?"dip":n.wy*e>12?"inside":n.wy*e<-12?"outside":"laces"}function Jh(n,e,t,i){let s=_S(e,t),r=Yh(e.v[0],e.v[2]),a={...iv(s,t),yaw:r,from:i.clone(),ball:[n[0],n[2]]},o=Mn();a.app=0;let c=Zd(a,-Gn,o);return a.app=Jl(-.6,Kd(.6,vS(Yh(c[0]-n[0],c[1]-n[2]),Yh(i.x-n[0],i.z-n[2])))),c=Zd(a,-Gn,o),a.gap=[i.x-c[0],i.z-c[1]],a}function Zd(n,e,t){let{W:i,s,yaw:r}=n,a=nv(n,e,t),o=a[0]-s*i.side,c=a[1]+i.fwd,l=n.app*(1-Rt(-.66,-.15,e)),h=jh(l),A=Ki(l),f=h*o+A*c,d=-A*o+h*c,p=jh(r),g=Ki(r);return[n.ball[0]+(p*f+g*d)*Kl,n.ball[1]+(-g*f+p*d)*Kl,r+a[2]+l]}function Kh(n,e,t,i,s){let r=n.a,a=Yh(t[0]-e.x,t[2]-e.z);nn(r,i,s,.1);let o=Jl(0,Ki(i*5.2))*.018;r[R.py]+=o-.01,r[R.L+3]=r[R.R+3]=o*6;let c=Rt(.2,.5,Ki(i*.8));r[R.hpitch]=Ji(.26,.02,c),r[R.hyaw]=s*.12*c,r[R.AL]=r[R.AR]=.2,r[R.AL+3]=r[R.AR+3]=.62,r[R.AL+1]=r[R.AR+1]=.3,r[R.L+2]=-s*.05,r[R.R+2]=s*.05,pr(n,r,e.x,0,e.z,a),n.mood=null,ls(n,.12,.05)}function Zl(n,e,t){let i=n.a,s=n.c,r=t-Gn,{s:a}=e,[o,c,l]=Zd(e,r,i),h=Rt(0,.3,t),A=1-Rt(.02,.44,t);o+=e.gap[0]*A,c+=e.gap[1]*A,h<1&&(nn(s,t,0,.1),Jd(i,s,i,h)),sv(e,i,r);let f=Rt(1,1.3,r);f>0&&(nn(s,t,0,.05),Jd(i,i,s,f));let d=0;if(n.mood&&r>.5){let g=Rt(.5,.78,r)*Rt(0,.28,n.moodT);MS(s,n.mood,n.moodT),Jd(i,i,s,g),n.mood==="jump"&&(d=-a*2.5*g*Rt(.1,.75,n.moodT))}pr(n,i,o,0,c,l+d);let p=Rt(-.4,-.1,r)*(1-Rt(.05,.2,r));ls(n,n.mood==="sad"?0:n.mood?Ji(.2,1,Rt(.5,.8,r)):.15*(1-p),p*.12+(n.mood==="sad"?-.25*Rt(.5,.9,r):0)),yS(n,0,-.004*p)}function MS(n,e,t){return ao(n,e,t)}function $l(n,e,t,i,s,r){let a=n.a,o=t*1.45,c=Rt(0,.12,t);ls(n,1,.1);let l=0,h=r,A=0;if(e===2)ao(a,"slide",o+.05),A=1.1*Rt(0,.55,t);else if(e===3){nn(a,0);let d=Math.floor(o*4),p=Rt(0,.35,o*4%1),g=[[1.5,.2,1.5,.2],[0,1.5,1.5,1.5],[1.5,1.5,0,1.5],[1.5,.1,0,.1],[0,1.5,0,1.5],[1.5,.2,1.5,.2],[0,.1,1.5,.1]],m=g[d%7],u=g[(d+1)%7];a[R.AL]=Ji(m[0],u[0],p),a[R.AR]=Ji(m[2],u[2],p),a[R.AL+1]=.9,a[R.AR+1]=.9,a[R.AL+3]=Ji(m[1],u[1],p),a[R.AR+3]=Ji(m[3],u[3],p),a[R.hyaw]=Ji(d%2?.5:-.5,d%2?-.5:.5,p),a[R.cyaw]=a[R.hyaw]*.35,a[R.py]=-.07+(d%2?.02:0)}else if(e===4){nn(a,o);let d=Rt(.1,.35,t),p=Ki(Xh*hv((t-.12)/.6));a[R.AR]=Ji(.2,2.95,d),a[R.AR+1]=.12,a[R.AR+3]=.1,a[R.AL]=.45*d,a[R.AL+1]=.75*d,a[R.AL+3]=1.9*d,a[R.ry]=.42*p,a[R.L+1]=Pt+.3*p,a[R.L+2]=.18*p,a[R.R+3]=.7*p,a[R.R+2]=-.12*p,a[R.cpitch]=-.12*d,a[R.hpitch]=-.35*d}else if(e===1){let d=Rt(0,.14,t)*(1-Rt(.14,.24,t))+Rt(.74,.8,t)*(1-Rt(.84,.97,t)),p=Rt(.17,.78,t),g=Ki(Xh*hv((t-.17)/.61)),m=Rt(.2,.36,t)*(1-Rt(.56,.72,t));nn(a,o),a[R.py]-=.22*d,a[R.cpitch]+=.3*d,a[R.AL]=a[R.AR]=Ji(Ji(.2,2.7,Rt(.1,.22,t)*(1-Rt(.8,.95,t))),1.2,m),a[R.AL+3]=a[R.AR+3]=Ji(.3,1.2,m),a[R.AL+1]=a[R.AR+1]=.25;for(let[x,y]of[[R.L,1],[R.R,-1]])a[x+1]=Pt+.42*m,a[x+2]=.26*m,a[x+3]=.5*g;a[R.cpitch]+=.7*m,a[R.hpitch]=.5*m;let u=-2*Xh*p,v=.8;a[R.rpitch]=u,a[R.ry]=v*(1-jh(u))+.55*g,a[R.pz]+=0,n.spin=-v*Ki(u)*Kl}else e===5?(ao(a,"jump",o+.16),a[R.AL]=a[R.AR]=.1,a[R.AL+1]=a[R.AR+1]=1.6*c,a[R.AL+3]=a[R.AR+3]=.05,a[R.croll]=.35*Ki(o*7),a[R.proll]=.12*Ki(o*7),h=r+2*Xh*Rt(.1,.8,t)):ao(a,"jump",o+.16);let f=e===1&&n.spin||0;pr(n,a,i+Ki(r)*(A+f),l,s+jh(r)*(A+f),h)}function tp(n,e,t,i,s,r,a=0){let o=n.a;nn(o,s*.8,r*1.7,.16+.2*a),o[R.L]=.1,o[R.R]=-.1,o[R.hold]=1,o[R.hx]=r%2?.012:-.012,o[R.hy]=.8+.02*a,o[R.hz]=.165,o[R.spread]=.035,o[R.AL+2]=o[R.AR+2]=.5,o[R.hpitch]=-.02+.22*a,o[R.hyaw]=Ki(s*.6+r*2)*.12*(1-a),o[R.croll]=a*(r%2?.08:-.08),pr(n,o,e,0,t,i),ls(n,.02,a?-.2:-.08),n.u.blink.value=Jl(n.u.blink.value,a>.6?1:0)}var Ki,jh,gS,Kd,Jl,Xh,FP,Yh,kP,Rt,hv,Ji,vS,UP,Jd,Kl,bS,xS,wS,zs,ls,yS,Gn,NP,$d,ep,Zh=et(()=>{Xt();Ed();jr();oo();rv();Av();({sin:Ki,cos:jh,abs:gS,min:Kd,max:Jl,PI:Xh,hypot:FP,atan2:Yh,sign:kP}=Math),{ss:Rt,sat:hv,mix:Ji,angle:vS,key:UP,lerpPose:Jd}=ql,Kl=1.17,bS=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],xS=["#17100c","#3a2215","#7a4522","#c98a3a","#17100c","#b03a24"],wS=["short","side","curly","flat","short","curly"],zs=n=>typeof n=="number"?"#"+n.toString(16).padStart(6,"0"):n;ls=(n,e,t=0)=>{n.u.smile.value=e,n.u.brow.value=t},yS=(n,e,t=0)=>{n.u.look.value.set(Jl(-.006,Kd(.006,e)),Jl(-.004,Kd(.004,t)))};Gn=.8512,NP=.42*Kl;$d=(n,e,t)=>new L(n[0],0,n[2]).addScaledVector(e,-2.1).addScaledVector(new L(-e.z,0,e.x),-t*.82);ep=(n,e)=>e});function fv(n,e){let t=new Lt;if(n==="snow"){t.add(ea(.34,16777215,0,.3,0),ea(.26,16777215,0,.84,0),ea(.19,16777215,0,1.24,0));for(let r of[-1,1])t.add(ea(.026,1382700,r*.07,1.29,.17));let i=new De(new ir(.036,.22,10),ta({color:16742940}));i.rotation.x=Math.PI/2,i.position.set(0,1.23,.27),t.add(i);for(let r of[.76,.9])t.add(ea(.028,1382700,0,r,.25));let s=new De(new Hi(.185,.05,10,24),ta({color:[15677268,2063072,16761370,1553002][e%4]}));s.rotation.x=Math.PI/2,s.position.y=1.09,t.add(s,ec(.13,.14,.22,1778256,0,1.52,0),ec(.22,.22,.03,1778256,0,1.42,0))}else if(n==="beach"){let i=document.createElement("canvas");i.width=192,i.height=16;let s=i.getContext("2d");["#ef3754","#ffffff","#ffd23f","#ffffff","#1f9ae0","#ffffff"].forEach((o,c)=>{s.fillStyle=o,s.fillRect(c*32,0,32,16)});let r=new ei(i);r.colorSpace=bt;let a=ea(.75,16777215,0,.75,0,{map:r,roughness:.35});a.rotation.set(.35,e,.3),a.scale.set(.62,1,.62),t.add(a)}else{let i=[16765503,16742940][e%2],s=new De(new fl(.19,.62,6,18),ta({color:i,roughness:.5}));s.position.y=1.02,s.scale.z=.55,s.castShadow=!0,t.add(s,ea(.135,i,0,1.62,0,{roughness:.5}),ec(.03,.03,.62,10134706,0,.33,0),ec(.24,.27,.06,1778256,0,.03,0));let r=new De(new Hi(.19,.018,8,24),ta({color:1778256}));r.position.y=1.12,r.rotation.x=Math.PI/2,r.scale.set(1.02,.6,1),t.add(r)}return t}function uv(n){let e=new Lt,t=new xt({color:16756767,toneMapped:!1}),i=new De(new Hi(n.r+.05,.065,12,48),t);i.position.y=n.y,i.castShadow=!0,e.add(i);for(let s of[-1,1]){let r=n.y,a=ec(.03,.04,r,16054267,s*(n.r+.1),r/2,0);e.add(a)}return e.position.set(n.x,0,n.z),e.rotation.y=Math.atan2(n.nx,n.nz),e.userData={ring:i,hit:0},e}function dv(n,e,t){let s=document.createElement("canvas");s.width=e*140|0,s.height=t*140|0;let r=s.getContext("2d"),a=h=>(h+e/2)*140,o=h=>(t-h)*140;r.fillStyle="#1f55c8",r.fillRect(0,0,s.width,s.height),r.save(),r.translate(s.width/2,s.height/2),r.rotate(-.35);for(let h=-20;h<20;h+=2)r.fillStyle="#2a66e0",r.fillRect(h*46,-900,46,1800);r.restore(),r.strokeStyle="#ffffff",r.lineWidth=14,r.strokeRect(7,7,s.width-14,s.height-14);for(let h of n)r.lineWidth=20,r.strokeStyle="#ffd23f",r.beginPath(),r.arc(a(h.x),o(h.y),h.r*140-8,0,7),r.stroke(),r.globalCompositeOperation="destination-out",r.beginPath(),r.arc(a(h.x),o(h.y),h.r*140-14,0,7),r.fill(),r.globalCompositeOperation="source-over";let c=new ei(s);c.colorSpace=bt,c.anisotropy=8;let l=new De(new Ft(e,t,24,8),ta({map:c,alphaTest:.5,side:Mt,roughness:.85}));return l.position.set(0,t/2,-.03),l.castShadow=!0,l.userData={amp:0,p:[0,1],t:0},l}function pv(n,e){let t=n.userData;t.t+=e,t.amp*=Math.exp(-e*3);let i=n.geometry.attributes.position,s=n.geometry.parameters.height;for(let r=0;r<i.count;r++){let a=Math.hypot(i.getX(r)-t.p[0],i.getY(r)+s/2-t.p[1]);i.setZ(r,-t.amp*Math.exp(-a*a*.7)*Math.cos(t.t*16)+.012*Math.sin(t.t*2.2+i.getX(r)*2))}i.needsUpdate=!0,n.geometry.computeVertexNormals()}function ef(n,e,t,i,s,r){let a=n.a,o=0,c=e.x,l=e.z,h=Math.atan2(r[0]-c,r[2]-l),A=s===null?-9:i-s;nn(a,t*1.4,.6,.22);let f=Math.max(0,Math.sin(t*6))*.02;if(a[R.py]+=f,A>-1.1&&A<1.2){let d=ne(-.95,-.36,A),p=Ut((A+.34)/.68),g=Math.sin(Math.PI*p),m=ne(-.6,-.36,A)*(1-ne(-.34,-.24,A));c+=(e.hx-e.x)*d,l+=(e.hz-e.z)*d,o=.42*g*(p>0&&p<1?1:0),a[R.py]-=.17*m+.1*ne(.3,.36,A)*(1-ne(.36,.6,A)),a[R.AL]=a[R.AR]=.3+1.1*g,a[R.AL+1]=a[R.AR+1]=.7*g,a[R.AL+3]=a[R.AR+3]=1,a[R.L+3]=.9*g,a[R.R+3]=.5*g;let u=ne(-.1,.05,A)*(1-ne(.1,.35,A));a[R.cpitch]+=-.3*g*(1-u)+.42*u,a[R.hpitch]=-.25*g*(1-u)+.45*u}pr(n,a,c,o,l,h)}var ta,ea,ec,$h,mv=et(()=>{Xt();Zh();jr();oo();ta=n=>new qt(n),ea=(n,e,t,i,s,r={})=>{let a=new De(new di(n,22,16),ta({color:e,roughness:.8,...r}));return a.position.set(t,i,s),a.castShadow=!0,a},ec=(n,e,t,i,s,r,a)=>{let o=new De(new ti(n,e,t,18),ta({color:i,roughness:.7}));return o.position.set(s,r,a),o.castShadow=!0,o},$h=n=>{n.removeFromParent(),n.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.map&&e.material.map.dispose(),e.material.dispose())})}});function np(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new ot;c.morphTargetsRelative=o;let l=0;for(let h=0;h<n.length;++h){let A=n[h],f=0,d=0;if(t!==(A.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in A.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(A.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==A.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in A.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(A.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(A.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=A.index.count;else if(A.attributes.position!==void 0)p=A.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,A=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)A.push(d.getX(p)+h);h+=n[f].attributes.position.count}c.setIndex(A)}for(let h in r){let A=gv(r[h]);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,A)}for(let h in a){let A=a[h][0].length;if(A!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<A;++f){let d=[];for(let g=0;g<a[h].length;++g)d.push(a[h][g][f]);let p=gv(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function gv(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new $e(a,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let A=c/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let g=h.getComponent(f,p);o.setComponent(f+A,p,g)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var vv=et(()=>{Xt()});var ho,ip=et(()=>{ho={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var wi,SS,sp,ES,mr,fo=et(()=>{Xt();wi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},SS=new Ur(-1,1,1,-1,0,1),sp=class extends ot{constructor(){super(),this.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new tt([0,2,0,0,2,0],2))}},ES=new sp,mr=class{constructor(e){this._mesh=new De(ES,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,SS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var tf,bv=et(()=>{Xt();fo();tf=class extends wi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof _t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ds.clone(e.uniforms),this.material=new _t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new mr(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var tc,nf,xv=et(()=>{fo();tc=class extends wi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},nf=class extends wi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var sf,wv=et(()=>{Xt();ip();bv();xv();sf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ee);this._width=i.width,this._height=i.height,t=new $t(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:un}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new tf(ho),this.copyPass.material.blending=Cs,this.timer=new bl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}tc!==void 0&&(a instanceof tc?i=!0:a instanceof nf&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var rf,yv=et(()=>{Xt();fo();rf=class extends wi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new _e}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}});var _v,Mv=et(()=>{Xt();_v={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _e(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var uo,Sv=et(()=>{Xt();fo();ip();Mv();uo=class n extends wi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new _e(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new $t(r,a,{type:un,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let A=new $t(r,a,{type:un,depthBuffer:!1});A.texture.name="UnrealBloomPass.h"+h,A.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(A);let f=new $t(r,a,{type:un,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=_v;this.highPassUniforms=Ds.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _t({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ee(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ds.clone(ho.uniforms),this.blendMaterial=new _t({uniforms:this.copyUniforms,vertexShader:ho.vertexShader,fragmentShader:ho.fragmentShader,premultipliedAlpha:!0,blending:Vi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new _e,this._oldClearAlpha=1,this._basic=new xt,this._fsQuad=new mr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ee(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new _t({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new _t({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};uo.BlurDirectionX=new Ee(1,0);uo.BlurDirectionY=new Ee(0,1)});var nc,Ev=et(()=>{nc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var af,Tv=et(()=>{Xt();fo();Ev();af=class extends wi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ds.clone(nc.uniforms),this.material=new Ha({name:nc.name,uniforms:this.uniforms,vertexShader:nc.vertexShader,fragmentShader:nc.fragmentShader}),this._fsQuad=new mr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},nt.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===wl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===yl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_l?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ml?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===El?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===zr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Sl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var of,Cv=et(()=>{of=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(u){r=u.instance,r.exports.__wasm_call_ctors()});function o(u){for(var v=new Uint8Array(u.length),x=0;x<u.length;++x){var y=u.charCodeAt(x);v[x]=y>96?y-97:y>64?y-39:y+4}for(var T=0,x=0;x<u.length;++x)v[T++]=v[x]<60?i[v[x]]:(v[x]-60)*64+v[++x];return v.buffer.slice(0,T)}function c(u,v,x,y,T,S,b){var C=u.exports.sbrk,F=y+3&-4,_=C(F*T),P=C(S.length),B=new Uint8Array(u.exports.memory.buffer);B.set(S,P);var k=v(_,y,T,P,S.length);if(k==0&&b&&b(_,F,T),x.set(B.subarray(_,_+y*T)),C(_-C(0)),k!=0)throw new Error("Malformed buffer data: "+k)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},A=[],f=0;function d(u){var v={object:new Worker(u),pending:0,requests:{}};return v.object.onmessage=function(x){var y=x.data;v.pending-=y.count,v.requests[y.id][y.action](y.value),delete v.requests[y.id]},v}function p(u){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),x=new Blob([v],{type:"text/javascript"}),y=URL.createObjectURL(x),T=A.length;T<u;++T)A[T]=d(y);for(var T=u;T<A.length;++T)A[T].object.postMessage({});A.length=u,URL.revokeObjectURL(y)}function g(u,v,x,y,T){for(var S=A[0],b=1;b<A.length;++b)A[b].pending<S.pending&&(S=A[b]);return new Promise(function(C,F){var _=new Uint8Array(x),P=++f;S.pending+=u,S.requests[P]={resolve:C,reject:F},S.object.postMessage({id:P,count:u,size:v,source:_,mode:y,filter:T},[_.buffer])})}function m(u){var v=u.data;self.ready.then(function(x){if(!v.id)return self.close();try{var y=new Uint8Array(v.count*v.size);c(x,x.exports[v.mode],y,v.count,v.size,v.source,x.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:y},[y.buffer])}catch(T){self.postMessage({id:v.id,count:v.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(u){p(u)},decodeVertexBuffer:function(u,v,x,y,T){c(r,r.exports.meshopt_decodeVertexBuffer,u,v,x,y,r.exports[l[T]])},decodeIndexBuffer:function(u,v,x,y){c(r,r.exports.meshopt_decodeIndexBuffer,u,v,x,y)},decodeIndexSequence:function(u,v,x,y){c(r,r.exports.meshopt_decodeIndexSequence,u,v,x,y)},decodeGltfBuffer:function(u,v,x,y,T,S){c(r,r.exports[h[T]],u,v,x,y,r.exports[l[S]])},decodeGltfBufferAsync:function(u,v,x,y,T){return A.length>0?g(u,v,x,h[y],l[T]):a.then(function(){var S=new Uint8Array(u*v);return c(r,r.exports[h[y]],S,u,v,x,r.exports[l[T]]),S})}}})()});async function Pv(n,e){let t=await fetch(n),i=+t.headers.get("content-length")||0,s;if(t.body&&e){let c=t.body.getReader(),l=[],h=0;for(;;){let{done:f,value:d}=await c.read();if(f)break;l.push(d),h+=d.length,e(h,i)}s=new Uint8Array(h);let A=0;for(let f of l)s.set(f,A),A+=f.length}else s=new Uint8Array(await t.arrayBuffer());await of.ready;let r=new DataView(s.buffer,s.byteOffset).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(s.subarray(4,4+r))),o=4+r;return a.data=s,a.base=o,a}function Rv(n,e){let i=new Uint8Array(e.n*24),s=new Uint32Array(e.i3);of.decodeVertexBuffer(i,e.n,24,n.data.subarray(n.base+e.o,n.base+e.o+e.vl)),of.decodeIndexBuffer(new Uint8Array(s.buffer),e.i3,4,n.data.subarray(n.base+e.o+e.vl,n.base+e.o+e.vl+e.il));let r=new ot,a=new Float32Array(e.n*2),o=new DataView(i.buffer),c=new Int16Array(i.buffer);for(let u=0;u<e.n;u++)a[u*2]=o.getUint16(u*24+12,!0)*e.us,a[u*2+1]=o.getUint16(u*24+14,!0)*e.us;let l=new ui(c,24/2),h=new ui(new Int8Array(i.buffer),24),A=new ui(i,24);r.setAttribute("position",new $n(l,3,0)),r.setAttribute("layer",new $n(l,1,3));let f=new Int8Array(e.n*4),d=new Uint8Array(e.n*4),p=new Uint8Array(e.n*4),g=new Int16Array(e.n*4);for(let u=0;u<e.n;u++)for(let v=0;v<4;v++)g[u*4+v]=c[u*12+v],f[u*4+v]=o.getInt8(u*24+8+v),d[u*4+v]=i[u*24+16+v],p[u*4+v]=i[u*24+20+v];let m=new ui(g,4);return r.setAttribute("position",new $n(m,3,0)),r.setAttribute("layer",new $n(m,1,3)),r.setAttribute("normal",new $n(new ui(f,4),3,0,!0)),r.setAttribute("uv",new $e(a,2)),r.setAttribute("tint",new $e(d,4,!0)),r.setAttribute("amb",new $e(p,4,!0)),r.setIndex(new $e(e.n<65535?new Uint16Array(s):s,1)),r.boundingSphere=new jn(new L,e.r/e.sc),r}var Bv,Dv=et(()=>{Xt();Cv();Bv=n=>{n.data=null}});async function hp(n,e,t,i,s){let r=n.length,a=new Uint8Array(e*e*4*r).fill(255),o=new Uint8Array(t*t*4*r),c=document.createElement("canvas"),l=c.getContext("2d",{willReadFrequently:!0});for(let f=0;f<o.length;f+=4)o[f]=128,o[f+1]=128,o[f+2]=255,o[f+3]=255;let h=(f,d,p,g)=>{c.width=c.height=p,l.setTransform(1,0,0,-1,0,p),l.imageSmoothingQuality="high",l.drawImage(f,0,0,p,p),d.set(l.getImageData(0,0,p,p).data,p*p*4*g)};await Promise.all(n.map(async(f,d)=>{if(!(f in Ap))return;let p=TS[f]||f,[g,m]=await Promise.all([Iv(p),Ap[f]?Iv(p+"_n"):null]);g&&h(g,a,e,d),m&&h(m,o,t,d),s?.()}));let A=(f,d,p)=>{let g=new Fr(f,d,d,r);return g.format=ni,g.type=Un,p&&(g.colorSpace=bt),g.wrapS=g.wrapT=Yn,g.minFilter=Jn,g.magFilter=Cn,g.generateMipmaps=!0,g.anisotropy=i,g.needsUpdate=!0,g};return c.width=1,{A:A(a,e,!0),N:A(o,t,!1)}}function kv(n){let e=[],t=[];for(let i=0;i<ic;i++)e.push(new at(0,0,0,1)),t.push(new at(0,0,0,9));return{y:n,wR:{value:e},wC:{value:t}}}function Uv(n,e,t,i,s){for(let r of n){let a=t.y-r.y;if(a<=0)continue;r.k=((r.k||0)+1)%8;let o=e.map(c=>{let l=c[0]-t.x,h=c[2]-t.z,A=Math.hypot(l,h)+.01,f=RS(.05,c[1]-r.y),d=a/(a+f),p=(l*s.x+h*s.z)/A;return{q:c,dx:l,dz:h,d:A,t:d,s:(c[3]+c[4]+c[5])/(6+A)*(p>.1?1:.05)}}).sort((c,l)=>l.s-c.s);for(let c=0;c<ic;c++){let l=o[c];if(!l){r.wC.value[c].set(0,0,0,9);continue}let h=Math.hypot(l.d,a+l.q[1]-r.y),A=t.x+l.dx*l.t,f=t.z+l.dz*l.t,d=Math.min(1,h/3),p=l.q.v??1;if(i&&r.k===c%8){let m=1;for(let u=1;u<9;u++){let v=u/9;if(i.solid(A+(l.q[0]-A)*v,r.y+(l.q[1]-r.y)*v,f+(l.q[2]-f)*v)){m=0;break}}l.q.v=p=p+(m-p)*.5}r.wR.value[c].set(A,f,l.dx/l.d,l.dz/l.d);let g=p*d*Math.max(0,1-l.d/95);r.wC.value[c].set(l.q[3]*g,l.q[4]*g,l.q[5]*g,h)}}}function Nv(n,e,t,i,s){let r=n.length,a=(g,m)=>n.map(u=>(g[u]??m).toFixed(3)).join(","),o=g=>{let m=new qt({roughness:1,metalness:0});return m.onBeforeCompile=u=>{Object.assign(u.uniforms,{tA:{value:e.A},tN:{value:e.N},tS:{value:t},rect:{value:new at(i[0],i[1],1/i[2],1/i[3])}}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
`+rp).replace("#include <begin_vertex>",`#include <begin_vertex>
`+ap),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;uniform sampler2DArray tA,tN;uniform sampler2D tS;uniform vec4 rect;
${op}
const int FOR=${n.indexOf("forest")};const int CLI=${n.indexOf("cliff")};const float RO[${r}]=float[${r}](${a(CS,.88)});const float ME[${r}]=float[${r}](${a(PS,0)});const float GL[${r}]=float[${r}](${a(Lv,0)});const float NO[${r}]=float[${r}](${n.map(v=>Ap[v]?"1.":"0.").join(",")});
#define SUNK (sunk*${(s.mk||1).toFixed(2)})`).replace("#include <map_fragment>",`int li=int(vL+.5);vec4 tq=texture(tA,vec3(vU,float(li)));{vec2 q=vec2(vW.x+vW.y*.31,vW.z+vW.y*.7);float k=n2(q*.21)*.6+n2(q*.9)*.4;diffuseColor.rgb=vT*tq.rgb*(NO[li]>.5?.80+.40*k:1.);if(li==FOR){float f=n2(vW.xz*.035)*.55+n2(vW.xz*.13)*.45;diffuseColor.rgb*=mix(vec3(.50,.62,.55),vec3(1.45,1.35,.95),smoothstep(.25,.75,f));}if(li==CLI){float up=inverseTransformDirection(normalize(vNormal),viewMatrix).y,s=smoothstep(.50,.66,up+(n2(vW.xz*.55+vW.y*.4)-.5)*.34+(n2(vW.xz*2.3)-.5)*.16);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.93),s);}}
sunk=${g?"texture2D(tS,vec2((vW.x-rect.x)*rect.z,1.-(vW.z-rect.y)*rect.w)).r":"vBk.a"};`).replace("#include <roughnessmap_fragment>","float roughnessFactor=RO[li];").replace("#include <metalnessmap_fragment>","float metalnessFactor=ME[li];").replace("#include <normal_fragment_maps>",s.nrm?"if(NO[li]>.5){vec3 mn=texture(tN,vec3(vU,float(li))).xyz*2.-1.;vec3 p1=dFdx(vViewPosition),p2=dFdy(vViewPosition);vec2 u1=dFdx(vU),u2=dFdy(vU);vec3 q1=cross(p2,normal),q0=cross(normal,p1);vec3 TT=q1*u1.x+q0*u2.x,BB=q1*u1.y+q0*u2.y;float d=max(dot(TT,TT),dot(BB,BB));if(d>0.){float k=inversesqrt(d);normal=normalize(-TT*(k*mn.x)-BB*(k*mn.y)+normal*mn.z);}}":"").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=GL[li]*diffuseColor.rgb*(diffuseColor.r>8.*diffuseColor.g?.42:1.);"),g&&s.wet&&(Object.assign(u.uniforms,{wR:s.wet.wR,wC:s.wet.wC}),u.fragmentShader=u.fragmentShader.replace("void main() {",Fv+`
void main() {`).replace("#include <emissivemap_fragment>","").replace("totalEmissiveRadiance+=GL[li]","float pu=smoothstep(.50,.62,n2(vW.xz*.23)*.62+n2(vW.xz*.9)*.38);vec2 jt=(texture(tN,vec3(vU,float(li))).xy*2.-1.)*(1.-pu)*.55+(vec2(n2(vW.xz*3.1),n2(vW.xz*3.1+9.))-.5)*.10;totalEmissiveRadiance+=wetL(vW.xz+jt,mix(1.25,.62,pu))*mix(.16,.42,pu)*(.55+.45*dot(tq.rgb,vec3(.6)));roughnessFactor=mix(.42,.04,pu);totalEmissiveRadiance+=GL[li]")),lp(u)},m.customProgramCacheKey=()=>"city"+g+s.nrm+(s.wet?"w":"")+(s.mk||""),m},c,l=new Promise(g=>c=g),h=new ns().load(sc()+"t/"+(s.leaf||"leaf")+".webp?v="+(window.VER||1),()=>c(),void 0,()=>c());h.colorSpace=bt,h.anisotropy=4;let A=new qt({map:h,alphaTest:.45,side:Mt,roughness:.75});A.onBeforeCompile=g=>{g.uniforms.tm=gr,g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
uniform float tm;`+rp).replace("#include <begin_vertex>",`#include <begin_vertex>
${ap}`).replace("#include <project_vertex>","vec4 mvPosition=vec4(vW,1.);{float w=sin(tm*1.3+vW.x*.35+vW.z*.27)*.5+sin(tm*2.9+vW.x*1.7+vW.y*1.3)*.5;mvPosition.xz+=w*.035*vec2(1.,.6);}mvPosition=viewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;"),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
`+op+`
#define SUNK (sunk*`+(s.mk||1).toFixed(2)+")").replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=vT;sunk=.35+.65*vBk.a;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*${s.leaf?"vec3(.10,.11,.13)":"vec3(.95,1.,.45)*.30"}*vBk.a;
#include <opaque_fragment>`),lp(g)},A.customProgramCacheKey=()=>"leaf"+(s.leaf||"")+(s.mk||"");let f=new qt({color:"#a9d6ea",roughness:.03,metalness:.25,transparent:!0,opacity:.3,envMapIntensity:1.9,depthWrite:!1,side:Mt}),d=new ns().load(sc()+"t/mesh.webp?v="+(window.VER||1));d.wrapS=d.wrapT=Yn,d.colorSpace=bt,d.anisotropy=8;let p=new qt({map:d,transparent:!0,depthWrite:!1,roughness:.6});return p.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
`+rp).replace("#include <begin_vertex>",`#include <begin_vertex>
`+ap),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
`+op+`
#define SUNK (sunk*`+(s.mk||1).toFixed(2)+")").replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=vT;sunk=vBk.a;`),lp(g)},p.customProgramCacheKey=()=>"mesh"+(s.mk||""),{solid:o(0),ground:o(1),leaf:A,glass:f,mesh:p,all:[h,d],ready:l}}function Ov(n,e,t){let i=n.length,s={sD:{value:new L(...t.sun).normalize()},sC:{value:new _e(t.sunC||"#ffe8c4").multiplyScalar((t.sunI||3.3)/Math.PI*(t.mk||1))}},r="vec3 bN=normalize(normal);vT=tint.rgb*tint.rgb*(amb.rgb*amb.rgb*1.66+tint.a*max(0.,dot(bN,sD))*sC",a=new xt;a.onBeforeCompile=d=>{Object.assign(d.uniforms,{tA:{value:e.A}},s),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute float layer;attribute vec4 tint;attribute vec4 amb;varying vec3 vT;varying vec2 vU;flat varying float vL;uniform vec3 sD,sC;const float GL[${i}]=float[${i}](${n.map(p=>(Lv[p]??0).toFixed(3)).join(", ")});`).replace("#include <begin_vertex>",`#include <begin_vertex>
${r}+GL[int(layer+.5)]);vU=uv;vL=layer;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
precision mediump sampler2DArray;uniform sampler2DArray tA;varying vec3 vT;varying vec2 vU;flat varying float vL;`).replace("#include <map_fragment>","diffuseColor.rgb=vT*texture(tA,vec3(vU,vL)).rgb;")},a.customProgramCacheKey=()=>"lite"+n.join();let o,c=new Promise(d=>o=d),l=new ns().load(sc()+"t/"+(t.leaf||"leaf")+".webp?v="+(window.VER||1),()=>o(),void 0,()=>o());l.colorSpace=bt;let h=new xt({map:l,alphaTest:.45,side:Mt});h.onBeforeCompile=d=>{Object.assign(d.uniforms,s,{tm:gr}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 tint;attribute vec4 amb;varying vec3 vT;uniform vec3 sD,sC;uniform float tm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
${r.replace("tint.a*max(0.,dot(bN,sD))","(.35+.65*tint.a)*abs(dot(bN,sD))")}+.12*tint.a);`).replace("#include <project_vertex>","vec4 mvPosition=modelMatrix*vec4(transformed,1.);mvPosition.xz+=(sin(tm*1.3+mvPosition.x*.35+mvPosition.z*.27))*.03*vec2(1.,.6);mvPosition=viewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;"),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT;`).replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=vT;`)},h.customProgramCacheKey=()=>"liteleaf";let A=new xt({color:"#a9d6ea",transparent:!0,opacity:.22,depthWrite:!1}),f=new ns().load(sc()+"t/mesh.webp?v="+(window.VER||1));return f.wrapS=f.wrapT=Yn,f.colorSpace=bt,{solid:a,ground:a,leaf:h,glass:A,mesh:new xt({map:f,color:"#8a9098",transparent:!0,depthWrite:!1}),all:[l,f],ready:c}}function fp(){if(cp)return cp;let n=256,e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d"),i=t.createImageData(n,n),s=new Float32Array(n*n),r=3,a=()=>(r=r*16807%2147483647)/2147483647,o=Array.from({length:26},()=>{let l=2+Math.floor(a()*13),h=a()*6.283;return[Math.round(Math.cos(h)*l),Math.round(Math.sin(h)*l),a()*6.283,1/(l+1)]});for(let l=0;l<n;l++)for(let h=0;h<n;h++){let A=0;for(let[f,d,p,g]of o)A+=g*Math.sin((f*h+d*l)/n*6.2832+p);s[l*n+h]=A}for(let l=0;l<n;l++)for(let h=0;h<n;h++){let A=(m,u)=>s[(u+n)%n*n+(m+n)%n],f=(A(h-1,l)-A(h+1,l))*2.2,d=(A(h,l-1)-A(h,l+1))*2.2,p=Math.hypot(f,d,1),g=(l*n+h)*4;i.data[g]=f/p*127+128,i.data[g+1]=d/p*127+128,i.data[g+2]=127/p+128,i.data[g+3]=255}t.putImageData(i,0,0);let c=new ei(e);return c.wrapS=c.wrapT=Yn,c.anisotropy=8,cp=c,c.keep=1,c}function zv(n,e,t){let i=fp(),s=new qt({color:t?"#06202e":"#0b4c62",roughness:.1,metalness:0,envMapIntensity:1.5});s.customProgramCacheKey=()=>"water"+(t?1:0)+(e?1:0),s.onBeforeCompile=a=>{t&&(Object.assign(a.uniforms,{wR:t.wR,wC:t.wC}),a.fragmentShader=a.fragmentShader.replace("void main() {",Fv+`
void main() {`).replace("#include <emissivemap_fragment>","{vec3 nn=texture2D(nm,vW.xz*.11+vec2(-.02,.045)*tm).xyz*2.-1.,n3=texture2D(nm,vW.xz*.31+vec2(.03,-.02)*tm).xyz*2.-1.;totalEmissiveRadiance+=wetL(vW.xz+nn.xy*1.5+n3.xy*.5,1.15)*(.30+.55*smoothstep(-.15,.35,nn.x+n3.y));}")),Object.assign(a.uniforms,{tm:gr,nm:{value:i}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float tm;uniform sampler2D nm;`).replace("#include <normal_fragment_maps>","{vec2 p=vW.xz;vec3 a=texture2D(nm,p*.055+vec2(.0,.022)*tm).xyz*2.-1.,b=texture2D(nm,p*.019+vec2(.004,.010)*tm).xyz*2.-1.,c=texture2D(nm,p*.17+vec2(-.02,.045)*tm).xyz*2.-1.;float ds=length(vViewPosition),k=.30/(1.+ds*.012);vec3 q=normalize(vec3((a.xy+b.xy*1.2+c.xy*.6*exp(-ds*.03))*k,1.));normal=normalize((viewMatrix*vec4(q.x,q.z,q.y,0.)).xyz);}").replace("#include <map_fragment>",`{float e=${e?"smoothstep(4.5,.0,min(abs(vW.x+27.2),abs(vW.x+59.8)))*step(vW.z,70.)":"0."};diffuseColor.rgb=mix(diffuseColor.rgb,${t?"vec3(.012,.09,.11)":"vec3(.05,.36,.38)"},.35+.45*e);}`)};let r=new De(new Ft(2400,2400).rotateX(-Math.PI/2),s);return r.position.set(0,n,-100),r}var gr,sc,Ap,TS,CS,PS,Lv,Iv,rp,ap,op,lp,ic,Fv,RS,cp,dp=et(()=>{Xt();gr={value:0},sc=()=>window.BASE||"";{let n=We;n.lights_pars_begin=`uniform float shadeU;
#ifndef SUNK
#define SUNK 1.
#endif
`+n.lights_pars_begin;let e="getDirectionalLightInfo( directionalLight, directLight );";n.lights_fragment_begin.includes(e)||console.error("light chunk"),n.lights_fragment_begin=n.lights_fragment_begin.replace(e,e+`
 directLight.color*=SUNK*(1.-shadeU);`)}Ap={stone:1,rough:1,brick:1,plaster:1,cobble:1,pave:1,slabs:1,roof:1,window:0,shutter:0,door:0,shopA:0,inside:0,clay:1,wood:1,copper:1,forest:1,grass:1,clock:0,wing:0,winB:0,sand:1,mural:0,clad:1,seat:0,trainA:0,trainB:0,stadA:0,sedum:1,gtile:1,shoji:0,pdoor:0,moss:1,lwin:0,steel:1,conc:1,hwood:1,seam:1,seatb:0,hmural:0,hfloor:0,snow:1,cliff:1,ice:0,fstone:1,psnow:1,ptile:1,bmetal:1,slate:1,lead:0,cdoor:0,cwing:0,rooms:0,rooms2:0,bdoor:0,rwin:0,cwin:0,view:0,lap:1,bark:1,cstone:1,wdoor:0,cwins:0,ddoor:0,cend:0,corr:1,rroof:1,nwing:0,seatw:0},TS={pave:"cobble"},CS={plain:.55,window:.25,winB:.25,shopA:.4,inside:.5,door:.45,shutter:.6,metal:.35,screen:.12,copper:.5,clock:.4,lamp:.4,trainA:.2,trainB:.2,stadA:.12,clad:.45,seat:.5,gtile:.5,shoji:.6,pdoor:.5,lwin:.2,steel:.5,hwood:.28,seam:.4,seatb:.45,hfloor:.6,snow:.72,ice:.1,psnow:.8,ptile:.25,bmetal:.4,slate:.55,lead:.2,cdoor:.5,rooms:.2,rooms2:.2,bdoor:.6,rwin:.4,cwin:.35,view:.3,lap:.6,wdoor:.5,cwins:.2,ddoor:.3,cend:.5,corr:.5,rroof:.5,seatw:.45},PS={metal:.7,copper:.25,steel:.25,seam:.35,bmetal:.2},Lv={lamp:2.2,inside:.5,shopA:.34,screen:.02,window:.06,trainA:.45,trainB:.3,stadA:.35,shoji:.85,lwin:.55,lead:.75,rooms:.6,rooms2:.6,rwin:.45,cwin:.5,view:.75,wdoor:1.1,cwins:.9,ddoor:.5,nwing:1.3},Iv=n=>new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=sc()+"t/"+n+".webp?v="+(window.VER||1)});rp="attribute float layer;attribute vec4 tint;attribute vec4 amb;varying vec3 vT;varying vec4 vBk;varying vec2 vU;varying vec3 vW;flat varying float vL;",ap="vT=tint.rgb*tint.rgb;vBk=vec4(amb.rgb*amb.rgb*1.6,tint.a);vU=uv;vL=layer;vW=(modelMatrix*vec4(position,1.)).xyz;",op=`varying vec3 vT;varying vec4 vBk;varying vec2 vU;varying vec3 vW;flat varying float vL;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float sunk;`,lp=n=>{n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_begin>",We.lights_fragment_begin.replace("vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );","vec3 irradiance = vBk.rgb*3.14159;").replace("#if ( NUM_HEMI_LIGHTS > 0 )","#if 0")).replace("#include <lights_fragment_maps>",We.lights_fragment_maps.replace("iblIrradiance += getIBLIrradiance( geometryNormal );","").replace(/radiance \+= getIBLRadiance\(([^;]*)\);/g,"radiance += getIBLRadiance($1)*min(1.,dot(vBk.rgb,vec3(.42)));"))},ic=16,Fv=`uniform vec4 wR[${ic}],wC[${ic}];vec3 wetL(vec2 P,float rough){vec3 w=vec3(0.);for(int i=0;i<${ic};i++){vec4 r=wR[i],c=wC[i];vec2 d=P-r.xy;float a=dot(d,r.zw),b=dot(d,vec2(-r.w,r.z)),wb=(.09+.016*c.w)*rough,la=(.7+.20*c.w)*rough;w+=c.rgb*(exp(-b*b/(wb*wb))*exp(-abs(a)/la)+.10*exp(-b*b/(wb*wb*14.))*exp(-abs(a)/(la*1.6)));}return w;}`;RS=Math.max;cp=null});function IS(n){let e=new qt({color:"#ffffff",roughness:.07,metalness:0,envMapIntensity:n?.75:1,transparent:!0,depthWrite:!1});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,{tm:gr,nm:{value:fp()}}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float dep;varying float vD;varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;vD=dep;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying float vD;uniform float tm;uniform sampler2D nm;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float cau(vec2 p){float a=abs(nn(p*1.3+vec2(tm*.35,tm*.22))-.5),b=abs(nn(p*1.7+vec2(-tm*.28,tm*.31)+7.)-.5);return pow(1.-min(1.,(a+b)*2.6),3.);}`).replace("#include <normal_fragment_maps>",`{vec2 p=vW.xz;vec3 a=texture2D(nm,p*.07+vec2(-.012,.020)*tm).xyz*2.-1.,b=texture2D(nm,p*.023+vec2(-.006,.008)*tm).xyz*2.-1.,c=texture2D(nm,p*.21+vec2(-.03,.04)*tm).xyz*2.-1.;float ds=length(vViewPosition),k=${n?".16":".30"}/(1.+ds*.012);k=min(k,abs(normalize(cameraPosition-vW).y)*.62+.012);vec3 q=normalize(vec3((a.xy+b.xy*1.2+c.xy*.6*exp(-ds*.03))*k,1.));normal=normalize((viewMatrix*vec4(q.x,q.z,q.y,0.)).xyz);}`).replace("#include <map_fragment>",n?"{vec3 c=vec3(.03,.50,.66);c+=cau(vW.xz*.9)*vec3(.35,.45,.42);diffuseColor=vec4(c,.46);}":`{float d=vD;if(d<-.06)discard;vec2 p=vW.xz;float n=nn(p*.35),sh=exp(-max(d,0.)*.75);vec3 c=mix(vec3(.004,.085,.20),vec3(.012,.30,.42),exp(-max(d-1.,0.)*.42));c=mix(c,vec3(.07,.56,.55),exp(-max(d-.3,0.)*1.05));c*=.86+.28*nn(p*.045+tm*.01);c+=cau(p*.55)*vec3(.40,.44,.34)*sh*smoothstep(.05,.5,d);
   float ph=d*1.15+tm*.16+n*.42,w=fract(ph),li=smoothstep(.0,.05,w)*smoothstep(.30,.05,w),lace=smoothstep(.40,.62,nn(p*2.6+vec2(tm*.2,-tm*.15))*.6+nn(p*6.1)*.4+li*.25);float fo=li*lace*smoothstep(1.9,.5,d)+smoothstep(.20,.02,d+.10*sin(tm*.9+n*5.))*(.45+.55*lace);fo=clamp(fo,0.,1.);float al=mix(.985,.30,exp(-max(d,0.)*.85));al=mix(al*smoothstep(-.06,.10,d),.95,fo);c=mix(c,vec3(.93,.96,.96),fo);diffuseColor=vec4(c,al);}`)},e.customProgramCacheKey=()=>"aqua"+(n?1:0),e}function Vv(n){let e=new Lt,t=IS(0),i=n.w*n.h,s=new Float32Array(i*3),r=new Float32Array(i),a=new Float32Array(i*3),o=[];for(let d=0;d<n.h;d++)for(let p=0;p<n.w;p++){let g=d*n.w+p;s[g*3]=n.x0+p*n.s,s[g*3+1]=n.y,s[g*3+2]=n.z0+d*n.s,a[g*3+1]=1;let m=Gv(p,d,n.w-1-p,n.h-1-d)*n.s;if(r[g]=n.d[g]/20,r[g]>4&&(r[g]=r[g]+(9-r[g])*DS(14,0,m)),p&&d){let u=g-n.w-1,v=g-n.w,x=g-1;Hv(n.d[u],n.d[v],n.d[x],n.d[g])>-8&&o.push(u,x,v,v,x,g)}}let c=new ot;c.setAttribute("position",new $e(s,3)),c.setAttribute("normal",new $e(a,3)),c.setAttribute("dep",new $e(r,1)),c.setIndex(o);let l=new De(c,t);l.renderOrder=3,e.add(l);let h=n.x0+(n.w-1)*n.s,A=n.z0+(n.h-1)*n.s,f=2600;for(let[d,p,g,m]of[[h,-f,f,f],[n.x0,-f,h,n.z0],[n.x0,A,h,f],[-f,-f,n.x0,f]]){let u=new Ft(g-d,m-p).rotateX(-BS/2).translate((d+g)/2,n.y,(p+m)/2);u.setAttribute("dep",new $e(new Float32Array(4).fill(9),1));let v=new De(u,t);v.renderOrder=3,e.add(v)}return e}var TR,CR,PR,Gv,Hv,RR,BR,BS,DR,IR,DS,Qv=et(()=>{Xt();dp();({sin:TR,cos:CR,abs:PR,min:Gv,max:Hv,hypot:RR,atan2:BR,PI:BS,random:DR,floor:IR}=Math),DS=(n,e,t)=>(t=Gv(1,Hv(0,(t-n)/(e-n))),t*t*(3-2*t))});function rc(n,e){let t=new L(...n.sun).normalize(),i={m:{value:null},on:{value:0},s:{value:t},off:{value:n.off},hz:{value:new _e().setRGB(...n.hz)},mo:{value:new _e().setRGB(...n.mo||[1,.9,.7])},k:{value:n.k||1}},s=new _t({side:fn,depthWrite:!1,fog:!1,uniforms:i,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=(projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.)).xyww;}",fragmentShader:`varying vec3 p;uniform sampler2D m;uniform vec3 s,hz,mo;uniform float off,on,k;void main(){vec3 d=normalize(p);float e=asin(clamp(d.y,-1.,1.))*57.29578;vec2 u=vec2(fract(atan(d.x,-d.z)*.1591549+off),clamp((e+2.7)/64.7,.004,.996));vec3 c=on>.5?textureGrad(m,u,vec2(.0005,0.),vec2(0.,.002)).rgb:hz;c=mix(hz,c,smoothstep(-1.,9.,e));${n.stars?"{vec3 g=d*220.,i=floor(g),f=fract(g)-.5;float h=fract(sin(dot(i,vec3(127.1,311.7,74.7)))*43758.5453);c+=step(.9945,h)*smoothstep(.42,.0,length(f))*vec3(.9,.95,1.)*(.4+1.8*fract(h*917.))*smoothstep(-.02,.05,d.y);vec3 b=normalize(vec3(.3,.8,.5));float mw=exp(-pow(dot(d,b)*3.2,2.));c+=mw*vec3(.020,.022,.040);}":""}float q=max(dot(d,s),0.);c+=mo*(pow(q,900.)*6.+pow(q,24.)*.18);gl_FragColor=vec4(c*k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,toneMapped:!1}),r=new De(new di(1,40,24),s);return r.frustumCulled=!1,r.renderOrder=-9,r.onBeforeRender=(a,o,c)=>{},e?(i.m.value=e,i.on.value=1,r):n.sky==="none"?(setTimeout(()=>r.userData.done?.(),0),r):(po(n.sky||"sky").then(a=>{a&&(rc.last=a,i.m.value=a,i.on.value=1,r.userData.done?.())}),r)}function Wv(n,e){let t=new Si,i=rc(e,rc.last);i.scale.setScalar(50),t.add(i);let s=new De(new kr(60,24).rotateX(-LS/2),new xt({color:e.gnd||"#6f7a3c"}));s.position.y=-3,t.add(s);let r=new lr(n),a=r.fromScene(t,.015,.1,120);return r.dispose(),i.geometry.dispose(),i.material.dispose(),a}function kS(n,e,t="#ffffff"){let i=n.length,s=new vl,r=new Ft(.867,1.04).translate(0,.52,0);s.index=r.index;for(let d of["position","uv","normal"])s.setAttribute(d,r.attributes[d]);let a=new Float32Array(i*3),o=new Float32Array(i*4),c=17,l=()=>(c=c*16807%2147483647)/2147483647,h=n.slice();for(let d=i-1;d>0;d--){let p=l()*(d+1)|0;[h[d],h[p]]=[h[p],h[d]]}h.forEach((d,p)=>{a.set([d[0],d[1],d[2]],p*3),o.set([l()*24|0,l(),.94+l()*.16,d[3]],p*4)}),s.setAttribute("iP",new Ms(a,3)),s.setAttribute("iS",new Ms(o,4)),s.instanceCount=i;let A=new xt({color:t,alphaTest:.42,side:Mt});A.onBeforeCompile=d=>{Object.assign(d.uniforms,{uT:e.time,uH:e.hype}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 iP;attribute vec4 iS;uniform float uT,uH;`).replace("#include <uv_vertex>",`#include <uv_vertex>
float up=step(.30+.85*iS.y,uH*1.15+.20*sin(uT*(.5+iS.y*.5)+iS.y*50.));{float c=mod(iS.x,12.),w=floor(iS.x/12.);vMapUv=vec2((c+uv.x)/12.,1.-(w*2.+up+1.-uv.y)/4.);}`).replace("#include <begin_vertex>","vec2 dv=normalize(cameraPosition.xz-iP.xz);vec3 transformed=vec3(position.x*dv.y*iS.z,position.y*iS.z,-position.x*dv.x*iS.z);transformed+=iP;transformed.y+=up*(.20+.13*abs(sin(uT*(5.+iS.y*2.)+iS.y*40.)))+(1.-up)*.012*sin(uT*2.+iS.y*60.);")};let f=new De(s,A);return f.frustumCulled=!1,po("fans").then(d=>{d&&(d.wrapS=d.wrapT=_i,d.anisotropy=4,A.map=d,A.needsUpdate=!0,f.visible=!0)}),f.visible=!1,f.userData.n=i,f}async function qv(n,e,t,i=0){let s=n,[r,a]=await Promise.all([Pv(pp(n+".bin")),new Promise((m,u)=>{let v=new Image;v.onload=()=>m(v),v.onerror=u,v.src=pp("t/sun-"+n+".webp")})]),o=!lf&&i<2,c=await(lf?hp(r.lay,384,4,4):hp(r.lay,o?768:512,o?512:256,o?8:4)),l=new on(a);l.generateMipmaps=!0,l.minFilter=Jn,l.needsUpdate=!0;let h=r.marks.lights?[kv(r.marks.wety??0)]:null,A=Nv(r.lay,c,l,r.sun,{nrm:!lf&&i<4,leaf:e.leaf,mk:e.mk,wet:h&&h[0]}),f=lf?{...Ov(r.lay,c,{leaf:e.leaf,mk:e.mk,sun:e.sun||[0,1,0],sunC:e.col,sunI:e.int}),ground:A.ground}:A,d=new Lt,p=[];await f.ready;for(let m of r.m){let u=f[{detail:"solid",far:"solid"}[m.b]||m.b],v=new De(Rv(r,m),u);v.position.set(...m.ce),v.scale.setScalar(m.sc),v.updateMatrix(),v.matrixAutoUpdate=!1,v.receiveShadow=m.b==="ground",(m.b==="glass"||m.b==="mesh")&&(v.renderOrder=m.b==="mesh"?4:5),m.b==="detail"&&p.push(v),d.add(v)}if(Bv(r),r.marks.sea)d.add(Vv(r.marks.sea));else if(r.marks.water!==void 0){let m=zv(r.marks.water,0);e.wcol&&m.material.color.set(e.wcol),e.wenv&&(m.material.envMapIntensity=e.wenv),d.add(m)}if(r.marks.beam?.length){let m=[],u=[];for(let[y,T,S,b,C,F,_,P,B]of r.marks.beam){let k=[b-y,C-T,F-S],D=Math.hypot(k[0],k[2])||1,G=-k[2]/D,V=k[0]/D;for(let[N,Q,H]of[[G,0,V],[k[0]/D*.8,0,k[2]/D*.8]]){let j=[y-N*_,T,S-H*_],$=[y+N*_,T,S+H*_],ae=[b+N*P,C,F+H*P],Ie=[b-N*P,C,F-H*P],K=[y,T,S],le=[b,C,F];for(let[xe,Ce]of[[[j,K,le,Ie],[0,B,0,0]],[[K,$,ae,le],[B,0,0,0]]])for(let ce of[0,1,2,0,2,3])m.push(...xe[ce]),u.push(Ce[ce],Ce[ce],Ce[ce])}}let v=new ot;v.setAttribute("position",new tt(m,3)),v.setAttribute("color",new tt(u,3));let x=new De(v,new xt({vertexColors:!0,color:e.beam||"#dfeaff",blending:Vi,transparent:!0,depthWrite:!1,side:Mt,fog:!1}));x.renderOrder=7,d.add(x)}let g=null;return r.marks.seats?.length&&t&&(g=kS(r.marks.seats,t,e.fan),d.add(g)),{G:d,J:r,sm:l,det:p,fan:g,wet:h&&((m,u)=>Uv(h,r.marks.lights,m,null,u)),own:[c.A,c.N,l,...f.all]}}function Xv(n,e,t,i,s,r={}){let a={gA:{value:null},gN:{value:null},ln:{value:s},sm:{value:null},rc:{value:new at(0,0,1,1)},on:{value:0},a:{value:new _e(n.grass[0])},b:{value:new _e(n.grass[1])},sz:{value:new at(t,i,r.n||9,r.along?1:0)},wet:{value:n.wet||0},fr:{value:n.frost||0},lg:{value:n.lglow||0},sc:{value:n.tex?.34:.52},mv:{value:new Ee(...r.at||[0,0])}},o=new qt({roughness:.94,envMapIntensity:.35});return o.onBeforeCompile=c=>{Object.assign(c.uniforms,a),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform sampler2D gA,gN,ln,sm;uniform vec4 rc,sz;uniform vec3 a,b;uniform float on,wet,fr,lg,sc;uniform vec2 mv;vec3 lnG=vec3(0.);float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float sunk=1.;
#define SUNK (sunk*${(e.tmk||1).toFixed(2)})`).replace("#include <map_fragment>",`{float dz=-vViewPosition.z;dz=length(vViewPosition);float q=(sz.w>.5?(vW.x-mv.x)/sz.x:(vW.z-mv.y)/sz.y)*sz.z,e=fwidth(q)*.7+.012,st=smoothstep(-e,e,sin(q*3.14159)*.3183);vec3 g=mix(a,b,st);vec3 t1=texture2D(gA,vW.xz*sc).rgb,t2=texture2D(gA,vW.zx*.17+.3).rgb;float lu=dot(t1,vec3(.35,.55,.1))*1.9+dot(t2,vec3(.35,.55,.1))*1.9;lu=mix(lu,1.,.0);float bl=nn(vW.xz*vec2(70.,24.))*.6+nn(vW.xz*vec2(150.,60.))*.4,fd=smoothstep(26.,3.,dz);g*=mix(1.,.42+lu*${n.tex?".353":"2.1"},on*${n.tex?".95":".55"});g*=1.+(bl-.5)*.75*fd+(nn(vW.xz*.55)-.5)*.16+(nn(vW.xz*3.1)-.5)*.10;float ed=fr*smoothstep(sz.x-3.4,sz.x+1.,abs(vW.x-mv.x)+nn(vW.xz*.9)*2.6)+fr*smoothstep(sz.y-3.4,sz.y+1.,abs(vW.z-mv.y)+nn(vW.xz*.8)*2.6);g=mix(g,vec3(.78,.84,.90),clamp(ed,0.,1.)*.75*(.45+.55*nn(vW.xz*7.)));vec4 L4=texture2D(ln,vec2((vW.x-mv.x)/(2.*(sz.x+3.))+.5,.5-(vW.z-mv.y)/(2.*(sz.y+3.))));g=mix(g,L4.rgb,L4.a*(.90-.22*bl*fd));lnG=L4.rgb*L4.a*lg;diffuseColor.rgb=g;sunk=on>.5&&${e.open?"false":"true"}?texture2D(sm,vec2((vW.x-rc.x)*rc.z,1.-(vW.z-rc.y)*rc.w)).r:1.;}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness;if(wet>0.){float w=smoothstep(.45,.75,nn(vW.xz*.6)*.7+nn(vW.xz*2.2)*.3)*wet;roughnessFactor=mix(roughnessFactor,.16,w);diffuseColor.rgb*=1.-.35*w;}").replace("#include <normal_fragment_maps>",`if(on>.5){float fd=smoothstep(30.,4.,length(vViewPosition));vec2 n2=(texture2D(gN,vW.xz*sc).xy-.5)*.9*fd;${n.bump?"{vec2 q=vW.xz*1.15;float e=.22,h0=nn(q)*.7+nn(q*2.1)*.3;n2+=vec2(h0-(nn(q+vec2(e,0.))*.7+nn((q+vec2(e,0.))*2.1)*.3),-(h0-(nn(q+vec2(0.,e))*.7+nn((q+vec2(0.,e))*2.1)*.3)))*"+n.bump.toFixed(2)+"*smoothstep(60.,8.,length(vViewPosition));}":""}normal=normalize((viewMatrix*vec4(n2.x,1.,-n2.y,0.)).xyz);}`)},US(o),o.customProgramCacheKey=()=>"turf"+(e.open||0)+(n.bump||0),Promise.all([po(n.tex||"grass"),po((n.tex||"grass")+"_n",0)]).then(([c,l])=>{a.gA.value=c,a.gN.value=l,o.userData.g=1,a.sm.value&&(a.on.value=1)}),o.userData.sun=(c,l)=>{a.sm.value=c,a.rc.value.set(l[0],l[1],1/l[2],1/l[3]),o.userData.g&&(a.on.value=1)},o}var LS,NR,OR,zR,GR,HR,pp,lf,FS,po,US,Yv=et(()=>{Xt();Dv();dp();Qv();window.BASE??(window.BASE="../city/");window.VER??(window.VER=11);({PI:LS,sin:NR,cos:OR,min:zR,max:GR,abs:HR}=Math),pp=n=>window.BASE+n+"?v="+window.VER,lf=matchMedia("(pointer:coarse)").matches||/[#&]phone/.test(location.hash),FS=new ns,po=(n,e=1)=>new Promise(t=>FS.load(pp("t/"+n+".webp"),i=>{e&&(i.colorSpace=bt),i.wrapS=i.wrapT=Yn,i.anisotropy=8,t(i)},void 0,()=>t(null)));US=n=>{let e=n.onBeforeCompile;n.onBeforeCompile=t=>{e(t),t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=lnG;")}}});function NS(n){let e=n>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296)}function jv(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function zS(){let e=[],t=(o,c,l,h)=>{let A=l-o,f=h-c,d=Math.hypot(A,f),p=new Ft(d,.12);p.rotateX(-Math.PI/2),p.rotateY(-Math.atan2(f,A)),p.translate((o+l)/2,.012,(c+h)/2),e.push(p)},i=(o,c,l,h,A,f=40)=>{for(let d=0;d<f;d++){let p=h+(A-h)*d/f,g=h+(A-h)*(d+1)/f;t(o+Math.cos(p)*l,c+Math.sin(p)*l,o+Math.cos(g)*l,c+Math.sin(g)*l)}},s=(o,c,l,h)=>{t(-o/2,l,-o/2,l+c*h),t(o/2,l,o/2,l+c*h),t(-o/2,l+c*h,o/2,l+c*h)};for(let[o,c]of[[0,1]]){t(-29,o,29,o),s(40.32,16.5,o,c),s(18.32,5.5,o,c);let l=o+11*c,h=Math.acos(5.5/9.15);c>0?i(0,l,9.15,Math.PI/2-(Math.PI/2-h),Math.PI/2+(Math.PI/2-h),24):i(0,l,9.15,-Math.PI/2-(Math.PI/2-h),-Math.PI/2+(Math.PI/2-h),24);let A=new kr(.13,16);A.rotateX(-Math.PI/2),A.translate(0,.012,l),e.push(A)}t(-30,mp/2,30,mp/2),i(0,mp/2,9.15,0,Math.PI*2,64);let r=np(e.map(o=>o.index?o.toNonIndexed():o).map(o=>(o.deleteAttribute("uv"),o.deleteAttribute("normal"),o)));r.computeVertexNormals();let a=new De(r,new ts({color:16185070,transparent:!0,opacity:.92,depthWrite:!1}));return a.receiveShadow=!0,a.renderOrder=1,a}function GS(){let n=jv(64,64),e=n.getContext("2d");e.clearRect(0,0,64,64),e.strokeStyle="rgba(255,255,255,1)",e.lineWidth=5,e.beginPath(),e.moveTo(0,32),e.lineTo(32,0),e.lineTo(64,32),e.lineTo(32,64),e.closePath(),e.stroke();let t=new ei(n);return t.wrapS=t.wrapT=Yn,t}function HS(){let n=new Lt,e=new qt({color:16777215,emissive:3818064,roughness:.28,metalness:.05}),t=new ti(na,na,vr+na,16);for(let p of[-1,1]){let g=new De(t,e);g.position.set(p*Qt,(vr+na)/2,0),g.castShadow=!0,n.add(g)}let i=new De(new ti(na,na,vr*0+Qt*2+na*2,16),e);i.rotation.z=Math.PI/2,i.position.set(0,vr,0),i.castShadow=!0,n.add(i);let s=new ts({color:14278115}),r=p=>new ti(p,p,1,8),a=(p,g,m=.025)=>{let u=new De(r(m),s),v=new L().subVectors(g,p);u.scale.y=v.length(),u.position.copy(p).addScaledVector(v,.5),u.quaternion.setFromUnitVectors(new L(0,1,0),v.normalize()),n.add(u)};for(let p of[-1,1])a(new L(p*Qt,vr,0),new L(p*Qt,2.1,-1.1)),a(new L(p*Qt,2.1,-1.1),new L(p*Qt,0,-Pi)),a(new L(p*Qt,.02,0),new L(p*Qt,.02,-Pi),.02);a(new L(-Qt,.02,-Pi),new L(Qt,.02,-Pi),.02);let o={uHit:{value:new L(0,1,-5)},uDir:{value:new L(0,0,-1)},uAmp:{value:0}},c=new ts({map:GS(),emissive:2897476,transparent:!0,alphaTest:.35,side:Mt,color:16777215});c.onBeforeCompile=p=>{Object.assign(p.uniforms,o),p.vertexShader=`uniform vec3 uHit, uDir; uniform float uAmp;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       vec4 wpN = modelMatrix * vec4(transformed, 1.);
       float dN = distance(wpN.xyz, uHit);
       float fall = exp(-dN * dN * 1.6);
       float edge = smoothstep(0.0, 0.25, wpN.y) * smoothstep(0.0, 0.4, ${Qt.toFixed(2)} - abs(wpN.x) + 0.3);
       transformed += uDir * uAmp * fall * edge;`)};let l=[],h=(p,g,m,u,v)=>{let x=new Ft(1,1,g,m),y=x.attributes.position,T=x.attributes.uv;for(let S=0;S<y.count;S++){let b=T.getX(S),C=T.getY(S),F=new L().lerpVectors(p[0],p[1],b),_=new L().lerpVectors(p[3],p[2],b),P=new L().lerpVectors(F,_,C);y.setXYZ(S,P.x,P.y,P.z),T.setXY(S,b*u,C*v)}x.computeVertexNormals(),l.push(x)},A=(p,g,m)=>new L(p,g,m),f=2.1;h([A(-Qt,0,-Pi),A(Qt,0,-Pi),A(Qt,f,-Pi),A(-Qt,f,-Pi)],30,12,50,15),h([A(-Qt,f,-Pi),A(Qt,f,-Pi),A(Qt,vr,0),A(-Qt,vr,0)],30,10,50,14);for(let p of[-1,1])h([A(p*Qt,0,0),A(p*Qt,0,-Pi),A(p*Qt,f,-Pi),A(p*Qt,vr,0)],10,12,14,16);let d=new De(np(l),c);return d.castShadow=!1,n.add(d),n.userData.mesh=d,n.userData.net=o,n.userData.look=p=>{e.color.set(p.goal||"#ffffff"),e.emissive.set(p.shine?"#ffffff":p.goal?"#000000":"#3a4250"),e.emissiveIntensity=p.shine||1,e.metalness=p.steel?.85:.05,e.roughness=p.steel?.22:p.goal&&!p.shine?.8:.28},n}function VS(n,e){let t=new Si,i=a=>new _e(a);t.add(new De(new di(10,24,16),new _t({side:fn,uniforms:{t:{value:i(e.top)},m:{value:i(e.mid)},l:{value:i(e.low)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 t,m,l;void main(){float y=normalize(d).y;vec3 c=y>0.?mix(mix(l,m,smoothstep(0.,.25,y)),t,smoothstep(.2,.8,y)):mix(l*.5,vec3(.07,.17,.05),smoothstep(0.,-.2,y));gl_FragColor=vec4(c,1.);}"})));for(let[a,o]of[[7,5],[-7,5],[7,-4],[-7,-4]]){let c=new De(new Ft(2.6,1.3),new xt({side:Mt,color:new _e(13,12.5,11.5).multiplyScalar(.35+.65*e.lamps)}));c.position.set(a,5,o),c.lookAt(0,0,0),t.add(c)}let s=new lr(n),r=s.fromScene(t,.02).texture;return s.dispose(),r}function WS(n){let e=new Lt,t=["#f0b01c","#e2503c","#1fa088"],i=new Ft(3.4,1.9,14,4).translate(1.7,0,0),s=new ti(.06,.06,5,6),r=new ts({color:"#cfd6e0",fog:!1}),a=t.map(o=>{let c=new ts({color:o,side:Mt,emissive:o,emissiveIntensity:.28});return c.onBeforeCompile=l=>{l.uniforms.uTime=n,l.vertexShader=`uniform float uTime;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float k=position.x/3.4;transformed.z+=sin(uTime*7.+position.x*2.2+modelMatrix[3][0])*.30*k;transformed.y+=sin(uTime*5.+position.x*1.6)*.10*k-.25*k*k;`)},c});for(let o=0;o<9;o++){let c=-28+o*7,l=new De(s,r),h=new De(i,a[o%3]);l.position.set(c,11.6,-14.6),h.position.set(c,13.1,-14.6),e.add(l,h)}return e}function Jv(n,e){let t=.2,i=null,s=null,r=null,a=new Si,o=VS(n,{top:2765944,mid:8030398,low:16765088,lamps:1});a.environment=o;let c=new Ts(16777215,4482594,1);a.add(c);let l=new Ti(16777215,2.5);l.castShadow=e.shadows,l.shadow.mapSize.set(e.shadowSize,e.shadowSize),l.shadow.bias=-4e-4,l.shadow.normalBias=.03,l.shadow.radius=3;let h=l.shadow.camera;h.near=1,h.far=160,h.left=-24,h.right=24,h.top=24,h.bottom=-24,a.add(l,l.target);let A=zS();a.add(A);let f=HS();a.add(f);let d={value:0},p={time:{value:0},hype:{value:.1}},g=new L,m=null,u="",v=1,x=null,y=null,T=[{visible:!0,userData:{share(N){v=N;let Q=m&&m.G;Q&&Q.fan&&(Q.fan.geometry.instanceCount=Math.floor(Q.fan.userData.n*N))}}}],S=null,b={t:{value:0},k:{value:1},w:{value:0}};function C(N){if(N&&!S){let H=new ot,j=new Float32Array(1100*3),$=NS(17);for(let ae=0;ae<1100*3;ae++)j[ae]=$();H.setAttribute("position",new $e(j,3)),S=new ll(H,new _t({transparent:!0,depthWrite:!1,uniforms:b,vertexShader:"uniform float t,k,w;varying float a;void main(){vec3 c=cameraPosition,s=vec3(34.,15.,34.);float v=k>1.5?15.:1.5;vec3 q=position*s;q.y-=t*v*(.8+.4*position.x);q.x+=w*t*(k>1.5?1.4:.8)+(k>1.5?0.:sin(t*.8+position.z*40.)*.6);vec3 o=c+vec3(0.,1.,-12.)-s*.5;q=o+mod(q-o,s);vec4 m=viewMatrix*vec4(q,1.);a=smoothstep(.6,3.,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=clamp((k>1.5?150.:62.)/-m.z,1.5,k>1.5?26.:9.);}",fragmentShader:"uniform float k;varying float a;void main(){vec2 p=gl_PointCoord*2.-1.;float d=k>1.5?(1.-smoothstep(.02,.10,abs(p.x)))*(1.-abs(p.y))*.42:(1.-smoothstep(.35,1.,length(p)))*.9;gl_FragColor=vec4(k>1.5?vec3(.78,.88,1.):vec3(1.),d*a);if(gl_FragColor.a<.01)discard;}"})),S.frustumCulled=!1,a.add(S)}S&&(S.visible=!!N,b.k.value=N||1)}function F(N){let Q=N.l,H=[],j=[],$=we=>(a.add(we),H.push(we),we),ae={gone:!1,G:null,p:N,sky:null,env:null,flash:0},Ie=new tr(new Uint8Array(4),1,1);Ie.needsUpdate=!0,j.push(Ie);let K=30.9,le=-4,xe=74,Ce=Xv(N,Q,K-1.5,(xe-le)/2-1.5,Ie,{n:K/5.5,along:1,at:[0,(le+xe)/2]}),ce=new De(new Ft(K*2,xe-le).rotateX(-Math.PI/2).translate(0,0,(le+xe)/2),Ce);ce.receiveShadow=!0,$(ce);let Oe=$(new De(new Ft(400,400).rotateX(-Math.PI/2).translate(0,-.3,0),new ts({color:N.grass[0]})));if(ae.sky=$(rc(Q)),ae.sky.userData.done=()=>{ae.gone||(ae.env=Wv(n,Q),a.environment=ae.env.texture)},Q.earth){let[we,Ue,je,Xe]=Q.earth,ht=$(new De(new Ft(1,1),new xt({transparent:!0,fog:!1,depthWrite:!1}))),zt=new L(we,Ue,je).normalize().multiplyScalar(560);ht.visible=!1,ht.renderOrder=-8,ht.frustumCulled=!1,ht.scale.setScalar(560*Xe*2),po("earth").then(Kt=>{Kt&&!ae.gone&&(ht.material.map=Kt,ht.material.needsUpdate=!0,ht.visible=!0,j.push(Kt))}),ht.onBeforeRender=(Kt,St,En)=>{ht.position.copy(En.position).add(zt),ht.quaternion.copy(En.quaternion),ht.updateMatrixWorld(),ht.modelViewMatrix.multiplyMatrices(En.matrixWorldInverse,ht.matrixWorld)}}N.flags&&$(WS(p.time));let Ot=qv(N.pack,Q,p,(navigator.deviceMemory||8)<=3?3:0).then(we=>{if(ae.gone){we.G.traverse(Ue=>Ue.geometry&&Ue.geometry.dispose());for(let Ue of we.own)Ue.dispose();return}ae.G=we,$(we.G),Oe.visible=!1,Ce.userData.sun(we.sm,we.J.sun),T[0].userData.share(v);for(let Ue of we.J.marks.glow||[]){let je=new rl(new Na({map:y||(y=QS()),color:Ue[4]||"#ffffff",blending:Vi,depthWrite:!1,fog:!1,opacity:Ue[5]||1}));je.position.set(Ue[0],Ue[1],Ue[2]),je.scale.setScalar(Ue[3]),$(je)}}).catch(we=>console.warn("ground",we));return ae.ready=Promise.race([Ot,new Promise(we=>setTimeout(we,2e4))]),ae.dispose=()=>{ae.gone=!0;for(let we of H)a.remove(we),we.traverse(Ue=>{Ue.geometry&&Ue.geometry.dispose();let je=Ue.material;je&&(je.map&&je.map!==y&&je.map.dispose(),je.dispose())});for(let we of j)we.dispose();if(ae.G)for(let we of ae.G.own)we.dispose();ae.env&&(a.environment===ae.env.texture&&(a.environment=o),ae.env.dispose())},ae}function _(N){if(Af[N]||(N="day"),N===u)return;u=N;let Q=Af[N],H=Q.l;m&&m.dispose(),m=F(Q);{let j=n.domElement,$=m;j.style.transition="none",j.style.opacity=0,$.ready.then(()=>{$.gone||(j.style.transition="opacity .45s",j.style.opacity=1)})}a.fog=new nl(H.fog,H.near,H.far),c.color.set(Q.hemi[0]),c.groundColor.set(Q.hemi[1]),c.intensity=Q.hemi[2],l.color.set(H.col),l.intensity=H.int,l.userData.dir=new L(...H.sun).normalize(),A.material.color.set(Q.line||"#f6f6ee"),A.material.emissive.set(Q.glow?Q.line:"#000000"),A.material.emissiveIntensity=1.1,f.userData.look(Q),n.toneMappingExposure=Q.ex,a.environmentIntensity=Q.env,t=Q.bloom,i&&(i.strength=Q.bloom),C(Q.fall)}function P(N,Q){let H=l.userData.dir||new L(.4,.75,-.55);l.target.position.copy(N),l.position.copy(N).addScaledVector(H,70),h.left=-Q,h.right=Q,h.top=Q,h.bottom=-Q,h.updateProjectionMatrix()}let B=0,k=0;function D(N,Q){let H=f.userData.net;H.uHit.value.set(N[0],N[1],N[2]);let j=new L(Q[0],Q[1]*.4,Q[2]);j.lengthSq()<.01&&j.set(0,0,-1),j.normalize(),H.uDir.value.copy(j),k=Math.min(9,2+Math.hypot(...Q)*.35)}function G(N,Q){if(b.t.value=N,p.time.value=N,gr.value=N,p.hype.value+=(Math.max(.1,d.value)-p.hype.value)*Math.min(1,Q*5),m&&m.G&&m.G.wet&&x&&(x.getWorldDirection(g),m.G.wet(x.position,g)),m&&m.p.flash){let H=N*.11%1,j=H<.012||H>.02&&H<.034?1:0;m.flash+=(j-m.flash)*Math.min(1,Q*(j?40:9)),m.sky.material.uniforms.k.value=m.p.l.k*(1+m.flash*1.5),c.intensity=m.p.hemi[2]*(1+m.flash*.8)}k+=(-B*60-k*7)*Q,B+=k*Q,f.userData.net.uAmp.value=B}function V(N,Q){if(N===a&&(x=Q),e.still)return;if(e.glow===!1)return n.render(N,Q);s||(s=new sf(n,new $t(4,4,{type:un,samples:4})),r=new rf(N,Q),i=new uo(new Ee(256,256),t,.55,.95),s.addPass(r),s.addPass(i),s.addPass(new af));let H=n.getSize(new Ee),j=n.getPixelRatio(),$=H.x+"/"+H.y+"/"+j;$!==s.k&&(s.k=$,s.setPixelRatio(j),s.setSize(H.x,H.y)),r.scene=N,r.camera=Q,i.strength=N===a?t:.16,s.render()}return{render:V,quality:e,goal:f,screen:{visible:!0},crowd:T,scene:a,setSky:_,get ready(){return m?m.ready:Promise.resolve()},info:()=>({place:m,name:u}),wind:N=>{b.w.value=N},aimShadow:P,netHit:D,update:G,cheer:d,sun:l}}var Qt,vr,na,Pi,mp,OS,br,cf,Af,QS,Kv=et(()=>{Xt();vv();wv();yv();Sv();Tv();Yv();Qt=3.66,vr=2.44,na=.06,Pi=2;mp=105;OS=n=>.262-Math.atan2(n[0],-n[2])/(Math.PI*2),br=(n,e,t)=>({pack:n,bloom:.12,ex:1,env:.7,share:1,...e,l:{leaf:"leaf",near:120,far:1200,mo:[0,0,0],...t,off:t.off??OS(t.sun)}}),cf={mk:.01,open:1},Af={day:br("gl_academy",{ex:1.02,bloom:.08,grass:["#3a7420","#54922e"],hemi:["#e4f0ff","#54703a",.75]},{sky:"sky",sun:[-.66,.62,.4],col:"#fff0cc",int:3.4,hz:[.62,.78,.92],fog:"#cfe2ee",gnd:"#5a7a34"}),snow:br("gl_north",{ex:.94,bloom:.05,env:.8,grass:["#437f2c","#5a9a38"],frost:1,hemi:["#dfeaff","#8a9a86",1],fall:1,line:"#ffffff"},{sky:"sky",sun:[-.82,.44,-.36],col:"#fff0d8",int:3.6,hz:[.7,.83,.96],fog:"#d4e4f4",leaf:"leaf-frost",gnd:"#8a9a90"}),sunset:br("gl_dusk",{ex:1.05,bloom:.2,env:1.3,grass:["#3f7a1e","#5b9a2a"],hemi:["#ffdcc8","#4a6030",.85],lamp:1},{sky:"sky3",off:.283,sun:[.45,.8,.45],col:"#fff0dc",int:3.3,...cf,k:.62,hz:[.42,.24,.22],fog:"#4a3444",gnd:"#4a6a2c",fan:"#f0e4dc"}),storm:br("gl_storm",{ex:1.05,bloom:.2,env:1.5,grass:["#1f5a20","#2c7030"],wet:1,hemi:["#c0d0e4","#30503a",.9],fall:2,lamp:1,flags:1,flash:1},{sky:"sky5",sun:[-.4,.8,.45],col:"#e4eefc",int:2.7,...cf,k:1.05,hz:[.1,.12,.17],fog:"#2a3444",gnd:"#24503a",fan:"#ccd6e2"}),beach:br("gl_beach",{ex:.98,bloom:.04,env:.55,grass:["#cfa766","#d3ac6c"],tex:"sand",bump:1.6,line:"#1f56d8",goal:"#b98a4e",hemi:["#eaf6ff","#c8a870",.62]},{sky:"sky",sun:[-.46,.78,.42],col:"#fff2d8",int:3,hz:[.62,.82,.95],fog:"#cfe6ee",leaf:"leaf-bay",gnd:"#d8b884"}),night:br("gl_city",{ex:1.06,bloom:.16,env:2,grass:["#377a22","#4d962c"],hemi:["#c8d8ff","#4a7038",.95],lamp:1},{sky:"sky4",sun:[.35,.85,.45],col:"#f4f7ff",int:3.3,...cf,k:1.2,hz:[.03,.055,.13],fog:"#20335a",far:700,gnd:"#3a6a2c",fan:"#e4eaf8"}),neon:br("gl_neon",{ex:1.08,bloom:.26,env:1.7,grass:["#0d4a1e","#115624"],wet:.8,line:"#46f4ff",glow:1,goal:"#ffffff",shine:1.3,hemi:["#a8b4ff","#2a4a4a",.8],lamp:1},{sky:"sky4",sun:[.25,.85,.45],col:"#e8e6ff",int:3,...cf,k:1.25,hz:[.06,.035,.15],fog:"#2a1c5a",far:620,gnd:"#1a4a3a",fan:"#d8d4f4"}),moon:br("gl_moon",{ex:1.05,bloom:.08,env:.6,grass:["#70727b","#74767f"],tex:"sand",bump:1.3,goal:"#cfd6e0",steel:1,hemi:["#8a94b4","#6a6a70",.6]},{sky:"none",stars:1,sun:[-.62,.52,.5],col:"#ffffff",int:3.5,mo:[1,1,1],hz:[.004,.005,.012],fog:"#05060c",near:300,far:2e3,gnd:"#70727c",earth:[-.16,.235,-.96,.085]})};Af.duel={...Af.sunset,pack:"gl_duel"};QS=()=>{let n=jv(64,64),e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(235,242,255,.9)"),t.addColorStop(.25,"rgba(200,215,255,.22)"),t.addColorStop(1,"rgba(200,215,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new ei(n)}});function tb(n){let e=go(n),t=hf(),i={level:t&&Number.isFinite(t.level)?t.level:1};for(let s in Zv.kian){let r=t&&t.heroes[e]&&t.heroes[e].skills?+t.heroes[e].skills[s]:NaN,a=t&&t.coach?+t.coach[s]:0;i[s]=Math.min(10,Math.max(1,Number.isFinite(r)?r:Zv[e][s])+(a>0?Math.min(2,a):0))}return i}function vp(n){let e=tb(n),t=i=>Math.max(-.15,Math.min(1,(i-3)/7));return{shot:t(e.shot),dribble:t(e.dribble),pass:t(e.pass),speed:t(e.speed),level:e.level}}function XS(n,e){let t=hf(),i=go(e),s=t&&t.heroes[i];if(!s||!(s.free>0)||!ib.some(r=>r[0]===n)||!(s.skills[n]<(t.max||8)))return!1;s.free--,s.skills[n]++;try{let r=JSON.parse(localStorage.getItem($v())||"[]");r.push([i,n]),localStorage.setItem($v(),JSON.stringify(r)),localStorage.setItem("kickademy.growth."+ac(),JSON.stringify(t))}catch{return!1}return!0}function sb(n,e){let t=hf();if(!t)return"";let i=go(n),s=t.heroes[i];if(!s||!s.skills)return"";let r=t.max||8,a=tb(n),o=qS(n),c=t.next?Math.max(4,Math.min(100,Math.round((t.xp-t.from)/(t.next-t.from)*100))):100;return`<div class="hg-top"><b>Level ${a.level}</b>${o?`<p class="hg-free"><b>${o}</b> skill point${o>1?"s":""}! Tap +</p>`:`<span>${t.next?`${t.next-t.xp} XP to level ${a.level+1}`:"Top level!"}</span>`}</div><div class="hg-bar"><i style="width:${c}%"></i></div>${ib.map(([l,h])=>{let A=+s.skills[l]||0,f=a[l]-A;return`<div class="hg-row ${e===l?"up":""}"><b>${h}</b><span role="img" aria-label="${h} ${a[l]} of ${r+2}">${Array.from({length:r+2},(d,p)=>`<i class="${p<A?"on":p<A+f?"co":""}"></i>`).join("")}</span>${o?`<button type="button" data-grow="${l}" ${A>=r?"disabled":""} aria-label="Add a point to ${h}">${A>=r?"Max":"+"}</button>`:""}</div>`}).join("")}`}function rb(n,e="../street-3v3/"){if(!document.getElementById("heroCss")){let i=document.createElement("style");i.id="heroCss",i.textContent=YS,document.head.append(i)}let t=go(n);return`<div class="hpick"><div class="heroes" role="group" aria-label="Choose your player">${mo.map(i=>`<button type="button" data-hero="${i.id}" aria-pressed="${i.id===t}"><img src="${e}hero-${i.id}.webp" alt="" width="160" height="160">${i.name}<small>${i.role}</small></button>`).join("")}</div><div class="hgrow" data-first="${n||""}">${sb(n)}</div></div>`}var mo,gp,ac,eb,Zv,hf,go,nb,xr,ib,$v,qS,YS,ab=et(()=>{mo=[{id:"kian",name:"Kian",role:"Finisher",look:{head:"kian",skin:"#e3ae85",hair:"short",hairColor:"#2b1b12",iris:"#5a3518",girl:0}},{id:"zuri",name:"Zuri",role:"Rocket",look:{head:"zuri",skin:"#6a3d25",hair:"puffs",hairColor:"#15100e",iris:"#3f2412",girl:1}},{id:"mika",name:"Mika",role:"Wizard",look:{head:"mika",skin:"#eebf96",hair:"side",hairColor:"#17130f",iris:"#3a2414",girl:0}},{id:"ruby",name:"Ruby",role:"Playmaker",look:{head:"ruby",skin:"#f5cdb0",hair:"tail",hairColor:"#a8481c",iris:"#3f7d4a",girl:1,freckles:1}}],gp=null,ac=()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}},eb=()=>"kickademy.hero."+ac(),Zv={kian:{shot:5,dribble:3,pass:2,speed:3},zuri:{shot:3,dribble:3,pass:2,speed:5},mika:{shot:2,dribble:5,pass:3,speed:3},ruby:{shot:3,dribble:2,pass:5,speed:3}},hf=()=>{try{let n=JSON.parse(localStorage.getItem("kickademy.growth."+ac())||"null");return n&&typeof n=="object"&&n.heroes?n:null}catch{return null}};go=(n="kian")=>{let e=gp;try{e=localStorage.getItem(eb())||gp}catch{}return mo.some(t=>t.id===e)?e:n},nb=n=>{if(mo.some(e=>e.id===n)){gp=n;try{localStorage.setItem(eb(),n),localStorage.setItem("kickademy.heroNew."+ac(),"1")}catch{}}},xr=n=>{let e=go(n);return mo.find(t=>t.id===e)},ib=[["shot","Shot"],["dribble","Dribble"],["pass","Pass"],["speed","Speed"]],$v=()=>"kickademy.spend."+ac(),qS=n=>{let e=hf(),t=e&&e.heroes[go(n)];return t&&t.free>0?+t.free:0};typeof document<"u"&&document.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-grow]");if(!e)return;let t=e.closest(".hgrow");XS(e.dataset.grow,t.dataset.first||void 0)&&(t.innerHTML=sb(t.dataset.first||void 0,e.dataset.grow),dispatchEvent(new Event("kickademy:grow")))});YS='.heroes{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.heroes button{padding:0 0 6px;border:3px solid transparent;border-radius:16px;overflow:hidden;background:#ffffff1c;color:#fff;font:400 15px/1.15 "Lilita One","Lilita",sans-serif;min-height:0;height:auto;width:auto;display:block;text-align:center;touch-action:manipulation;box-shadow:none}.heroes img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;margin-bottom:4px}.heroes small{display:block;font:700 11px/1.1 Nunito,sans-serif;opacity:.85}.heroes button[aria-pressed=true]{border-color:#ffd23f;background:#ffd23f;color:#1b1f3a}@media(max-height:480px){.heroes{gap:6px}.heroes img{aspect-ratio:1.7;object-position:50% 34%;margin-bottom:2px}.heroes button{font-size:13px;padding-bottom:4px}.heroes small{display:none}}.hpick{display:grid;gap:8px;min-width:0}.hgrow{display:grid;gap:5px;padding:10px 12px;border-radius:16px;background:#0b102e66;color:#fff;text-align:left;font:800 13px/1.2 Nunito,sans-serif}.hgrow:empty{display:none}.hgrow p{margin:0}.hg-top{display:flex;justify-content:space-between;align-items:center;gap:8px}.hg-top>b{font:400 18px/1 "Lilita One","Lilita",sans-serif;color:#ffd23f}.hg-bar{height:9px;border-radius:6px;background:#0006;overflow:hidden}.hg-bar i{display:block;height:100%;border-radius:6px;background:#ffd23f}.hgrow .hg-free{background:#ffd23f;color:#1b1f3a;border-radius:10px;padding:4px 10px;font-size:14px;line-height:1.2}.hg-row{display:flex;align-items:center;gap:8px;min-height:22px}.hg-row>b{width:58px;flex:none;font:400 15px/1 "Lilita One","Lilita",sans-serif}.hg-row>span{flex:1;display:flex;gap:3px}.hg-row>span i{flex:1;height:9px;border-radius:5px;background:#ffffff30}.hg-row>span i.on{background:#ffd23f}.hg-row>span i.co{background:#7cf2c0}.hgrow .hg-row button{flex:none;width:46px;min-width:0;height:44px;min-height:0;padding:0;margin:0;border:0;border-radius:13px;background:#ffd23f;color:#1b1f3a;font:400 24px/1 "Lilita One","Lilita",sans-serif;box-shadow:0 3px 0 #b98a10;touch-action:manipulation}.hgrow .hg-row button[disabled]{background:#ffffff30;color:#fff;box-shadow:none;font-size:14px}@media(max-height:480px){.hgrow{grid-template-columns:1fr 1fr;gap:4px 12px;padding:8px 10px}.hg-top,.hg-bar{grid-column:1/-1}.hg-bar{height:7px}.hgrow .hg-row button{height:40px}.hg-row{display:grid;grid-template-columns:1fr auto;gap:3px 8px;align-items:center}.hg-row>b{width:auto;font-size:14px;align-self:end}.hg-row>span{gap:2px;grid-column:1;align-self:start;width:100%}.hg-row>span i{height:7px}.hgrow .hg-row button{grid-column:2;grid-row:1/3}}@media (prefers-reduced-motion:no-preference){.hg-row.up{animation:hgup .6s}@keyframes hgup{35%{transform:scale(1.05);filter:brightness(1.5)}}}'});function ff(){let n=new dl({color:16777215,shininess:70,specular:5592405}),e=(1+Math.sqrt(5))/2,t=[[-1,e,0],[1,e,0],[-1,-e,0],[1,-e,0],[0,-1,e],[0,1,e],[0,-1,-e],[0,1,-e],[e,0,-1],[e,0,1],[-e,0,-1],[-e,0,1]].map(r=>new L(...r).normalize()),i=[];for(let r of[-1,1])for(let a of[-1,1])for(let o of[-1,1])i.push(new L(r,a,o));for(let r of[-1,1])for(let a of[-1,1])i.push(new L(0,r/e,a*e)),i.push(new L(r/e,a*e,0)),i.push(new L(r*e,0,a/e));i.forEach(r=>r.normalize()),n.userData.skin={value:0},n.userData.t={value:0},n.onBeforeCompile=r=>{r.uniforms.uSkin=n.userData.skin,r.uniforms.uT=n.userData.t,r.uniforms.uP={value:t},r.uniforms.uH={value:i},r.vertexShader=`varying vec3 vObj;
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
#include <opaque_fragment>`)};let s=new De(new di(jS,32,24),n);return s.castShadow=!0,s}function ob(n=90){let e=new Float32Array(n*2*3),t=new Float32Array(n*2),i=new ot;i.setAttribute("position",new $e(e,3)),i.setAttribute("alpha",new $e(t,1));let s=[];for(let A=0;A<n-1;A++){let f=A*2;s.push(f,f+1,f+2,f+1,f+3,f+2)}i.setIndex(s);let r=new _t({transparent:!0,depthWrite:!1,blending:Vi,side:Mt,uniforms:{color:{value:new _e(16777215)},fade:{value:1}},vertexShader:"attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"uniform vec3 color; uniform float fade; varying float vA; void main(){ gl_FragColor = vec4(color * vA * fade, vA * fade); }"}),a=new De(i,r);a.frustumCulled=!1;let o=[],c=new L,l=new L,h=new L;return{mesh:a,clear(){o.length=0,i.setDrawRange(0,0),r.uniforms.fade.value=1},push(A){let f=o[o.length-1];f&&f.distanceToSquared(A)<.04||(o.push(A.clone()),o.length>n&&o.shift())},update(A){let f=o.length;if(f<2){i.setDrawRange(0,0);return}for(let d=0;d<f;d++){let p=o[Math.max(0,d-1)],g=o[Math.min(f-1,d+1)];l.subVectors(g,p).normalize(),h.subVectors(A.position,o[d]).normalize(),c.crossVectors(l,h).normalize();let m=d/(f-1),u=.03+.07*m;e.set([o[d].x+c.x*u,o[d].y+c.y*u,o[d].z+c.z*u],d*6),e.set([o[d].x-c.x*u,o[d].y-c.y*u,o[d].z-c.z*u],d*6+3),t[d*2]=t[d*2+1]=Math.pow(m,1.4)*.85}i.attributes.position.needsUpdate=!0,i.attributes.alpha.needsUpdate=!0,i.setDrawRange(0,(f-1)*6)},set fade(A){r.uniforms.fade.value=A}}}function lb(n=46){let e=new xt({color:16777215,transparent:!0,opacity:.85,depthWrite:!1,toneMapped:!1}),t=new Ga(new di(.055,8,6),e,n);t.count=0,t.frustumCulled=!1,t.renderOrder=5;let i=new Ge,s=new _e;return{mesh:t,show(r,a,o){let c=0,l=0,h=Math.floor(r.length*a);for(let A=1;A<h&&l<n;A++){let f=r[A-1],d=r[A];if(c+=Math.hypot(d[0]-f[0],d[1]-f[1],d[2]-f[2]),c<.75)continue;c=0;let p=1-.55*(A/h);i.makeScale(p,p,p).setPosition(d[0],d[1],d[2]),t.setMatrixAt(l,i),t.setColorAt(l,s.setHex(o&&A>h-6?16739179:16777215)),l++}t.count=l,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)},hide(){t.count=0}}}function cb(n=220){let e=new Ft(.09,.14),t=new xt({side:Mt,toneMapped:!1}),i=new Ga(e,t,n);i.count=0,i.frustumCulled=!1;let s=[],r=[16766474,813496,16777215,3727483,16196997,16747546].map(o=>new _e(o)),a=new en;return{mesh:i,fire(o,c=n,l=1){s.length=0;for(let h=0;h<Math.min(n,c);h++)s.push({p:o.clone().add(new L((Math.random()-.5)*6*l,Math.random()*1.5,(Math.random()-.5)*2)),v:new L((Math.random()-.5)*6,5+Math.random()*7,2+Math.random()*5),r:new L(Math.random()*6,Math.random()*6,Math.random()*6),c:r[h%r.length],life:3+Math.random()*1.5}),i.setColorAt(h,s[h].c);i.count=s.length,i.instanceColor&&(i.instanceColor.needsUpdate=!0)},update(o,c){if(!s.length)return;let l=0;s.forEach((h,A)=>{h.life-=o,h.v.y-=4.5*o,h.v.multiplyScalar(1-1.6*o),h.v.x+=Math.sin(c*3+A)*.6*o,h.p.addScaledVector(h.v,o),h.p.y<.02&&(h.p.y=.02,h.v.set(0,0,0)),h.life>0&&l++,a.position.copy(h.p),a.rotation.set(h.r.x*c,h.r.y*c,h.r.z*c);let f=h.life>0?1:0;a.scale.set(f,f,f),a.updateMatrix(),i.setMatrixAt(A,a.matrix)}),i.instanceMatrix.needsUpdate=!0,l||(s.length=0,i.count=0)}}}var jS,bp=et(()=>{Xt();jS=.11});function fb(n,e){if(vn!==n){vn=n,df=e,xo=vn.createGain(),xo.gain.value=0,xo.connect(df),pf=vn.createGain(),pf.gain.value=1.05,pf.connect(df),tE(),bf(),hc();for(let t of["pointerup","keydown"])addEventListener(t,xf,{passive:!0})}}function tE(){ln=new Audio,ln.preload="auto",ln.src=eE,Ab=vn.createMediaElementSource(ln),Ab.connect(xo),ln.addEventListener("ended",()=>{wr&&(clearTimeout(gf),gf=setTimeout(hc,1800))}),ln.play().catch(()=>{})}async function hc(){if(!(!vn||wp||!pb())){wp=!0;try{mf||(oc=[ub]),oc.length||(oc=ZS.filter(i=>i!==mf).sort(()=>wo()-.5));let n=oc[0],e=await fetch(_p+n+".mp3?v=1");if(!e.ok)throw 0;let t=await e.blob();oc.shift(),mf=n,wr&&URL.revokeObjectURL(wr),wr=URL.createObjectURL(new Blob([t],{type:"audio/mpeg"})),ln.src=wr,sa(!0),xf()}catch{clearTimeout(gf),gf=setTimeout(hc,2e4)}finally{wp=!1}}}function sa(n){xo&&xo.gain.setTargetAtTime(Mp?Ep*Ac:0,vf(),n?.05:.4)}function fc(n){Ep=n,sa()}function mb(n){Mp=n,sa(!0),vn&&(n?wr&&!ln.ended?xf():hc():ln.pause())}function gb(n){Sp=n,sa(!0),n||wf()}function vb(n){let e=cs&&cs[n];if(!e||!vn)return null;let t=vo.get(e);return t||(t=fetch(_p+"v/"+e+".mp3").then(i=>i.ok?i.arrayBuffer():Promise.reject()).then(i=>new Promise((s,r)=>vn.decodeAudioData(i,s,r))),vo.set(e,t),t.catch(()=>vo.delete(e)),vo.size>90&&vo.delete(vo.keys().next().value)),t}function wf(){if(lc++,cc){try{cc.stop()}catch{}cc=null}bo=-1,Ac=1,sa()}async function yf(n,e=2,t=1){if(!ia||!Sp||!vn||document.hidden)return!1;await bf(),n=[].concat(n);for(let s of n)yr(s)||bb.push(s);if(n=n.filter(yr),!n.length||bo>=0&&e<=bo&&e<3)return!1;wf();let i=lc;bo=e;try{for(let s of n){let r=await vb(s);if(i!==lc)return!1;if(r&&(Ac=.42,sa(),await new Promise(a=>{let o=vn.createBufferSource(),c=vn.createGain();c.gain.value=t,o.buffer=r,o.connect(c),c.connect(pf),o.onended=a,setTimeout(a,r.duration*1e3+400),cc=o,o.start(),window.__snd&&window.__snd.said.push(s)}),i!==lc))return!1}}catch{}return i===lc&&(cc=null,bo=-1,Ac=1,sa(),xb=vn?vf():0),!0}function hb(n){if(!cs)return null;let e=uf[n];if(!e||!e.length){e=[];for(let i=0;yr((n.includes(".")?n:"c."+n)+"."+i);i++)e.push(i);e.sort(()=>wo()-.5),e.length>1&&e[0]===uf[n+"!"]&&e.push(e.shift()),uf[n]=e}if(!e.length)return null;let t=e.shift();return uf[n+"!"]=t,(n.includes(".")?n:"c."+n)+"."+t}function yp(n,e=[]){let t=nE[n]||[2,1,0];if(!ia||!vn||!cs){vn&&bf();return}if(wo()>t[1]||t[0]<3&&vf()-xb<t[2])return;let i=[hb(n),...[].concat(e).map(s=>s&&(yr(s)?s:hb(s)))].filter(Boolean);return yf(i,t[0])}function _f(n,e,t,i){if(!n)return yp("them",i&&i[0]===i[1]?[]:[]);let[s,r]=i||[1,0],a=[];return e&&yr("n."+e+".0")&&wo()<.75?a.push("n."+e):s===r?a.push("level"):s===r+1?a.push("lead"):s>2&&s-r>1&&wo()<.6&&a.push("again"),wo()<.45&&a.push("emmagoal"),yp({header:"goalhead",volley:"goalvolley",penalty:"goalpen",free:"goalfree"}[t]||"goal",a)}async function Mf(n,e=1,t={}){if(!vn||!Sp)return null;await bf();try{let i=await vb("x."+n);if(!i)return null;let s=vn.createBufferSource(),r=vn.createGain();return s.buffer=i,t.loop&&(s.loop=!0,s.loopStart=.2,s.loopEnd=11.2),s.playbackRate.value=t.rate||1,r.gain.value=e,s.connect(r),r.connect(t.out||df),s.start(vf()+(t.at||0)),{n:s,g:r}}catch{return null}}function Tp(n){ia=n,KS("kickademy.voice",n),n||wf()}var _p,vn,df,xo,pf,cs,xp,vo,vf,wo,JS,KS,ia,Mp,Sp,bf,ZS,ub,oc,ln,Ab,wr,wp,Ep,Ac,gf,$S,db,eE,pb,xf,mf,yr,bb,cc,bo,lc,xb,nE,uf,wb,Sf,iE,Cp=et(()=>{_p="../sound/",vn=null,df=null,xo=null,pf=null,cs=null,xp=null,vo=new Map,vf=()=>vn.currentTime,wo=Math.random,JS=(n,e)=>{try{let t=localStorage.getItem(n);return t===null?e:t==="1"}catch{return e}},KS=(n,e)=>{try{localStorage.setItem(n,e?"1":"0")}catch{}},ia=JS("kickademy.voice",!0),Mp=!0,Sp=!0;bf=()=>xp=xp||fetch(_p+"voice.json?v=3").then(n=>n.ok?n.json():Promise.reject()).then(n=>cs=n).catch(()=>{xp=null,cs=null}),ZS=["floodlights","cage","theblock","samba","glory","twelveyards","derbyday","victorylap"],ub="floodlights",oc=[],ln=null,Ab=null,wr="",wp=!1,Ep=.3,Ac=1,gf=0,$S=!1,db=n=>{ub=n},eE="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";pb=()=>Mp&&!$S&&!document.hidden,xf=()=>{pb()&&ln&&wr&&ln.paused&&!ln.ended&&ln.play().catch(()=>{})};mf="";document.addEventListener("visibilitychange",()=>{ln&&(document.hidden?(ln.pause(),wf()):wr&&!ln.ended?xf():hc())});yr=n=>!!(cs&&cs[n]),bb=[],cc=null,bo=-1,lc=0,xb=0;nE={kick:[2,1,0],kick3:[2,1,0],shot:[1,.55,.6],goal:[3,1,0],goalhead:[3,1,0],goalvolley:[3,1,0],goalpen:[3,1,0],goalfree:[3,1,0],them:[3,1,0],save:[2,.9,0],post:[2,1,0],miss:[2,.8,0],cross:[1,.6,.5],corner:[1,.8,.3],cornerthem:[1,.8,.3],throw:[0,.35,1],goalkick:[0,.4,1],foul:[2,1,0],penalty:[3,1,0],penaltythem:[3,1,0],free:[1,.9,.3],wall:[2,1,0],steal:[1,.5,1.6],skill:[1,.45,1.6],golden:[3,1,0],win:[3,1,0],lose:[3,1,0],draw:[3,1,0],last:[2,1,0],talk:[0,1,6],emma:[0,1,6],on:[0,.3,4]},uf={};wb=n=>yr("x."+n),Sf=()=>ia;document.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-a=vox]");e&&(Tp(!ia),e.textContent="Voices "+(ia?"on":"off"),e.setAttribute("aria-pressed",ia))});iE=()=>({song:mf,playing:!!ln&&!ln.paused,time:ln?ln.currentTime:0,prio:bo,lvl:Ep,duck:Ac,map:cs?Object.keys(cs).length:0});location.hash.startsWith("#test")&&(window.__snd={state:iE,say:yf,call:yp,goalCall:_f,said:[],get missing(){return[...new Set(bb)]}})});function Rp(){if(Nt)return Nt;let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;Nt=new n,Ri=Nt.createGain(),Ri.gain.value=_b?.9:0,Ri.connect(Nt.destination),Ef=Nt.createBuffer(1,Nt.sampleRate*2,Nt.sampleRate);let e=Ef.getChannelData(0),t=0,i=0,s=0;for(let r=0;r<e.length;r++){let a=Math.random()*2-1;t=.99765*t+a*.099,i=.963*i+a*.2965,s=.57*s+a*1.0526,e[r]=(t+i+s+a*.1848)*.2}return Nt}function Tf(){let n=Rp();n&&n.state==="suspended"&&n.resume(),n&&!Gs&&(sE(),fb(n,Ri),Mf("crowd",.16,{loop:!0,out:Ri}))}function Bp(n){_b=n,gb(n),mb(n),Ri&&Ri.gain.setTargetAtTime(n?.9:0,Nt.currentTime,.05)}function Zi(n,{type:e="bandpass",f:t=1e3,q:i=1,gain:s=.5,attack:r=.005,release:a,at:o=0,f2:c}={}){if(!Rp())return;let l=Nt.currentTime+o,h=Nt.createBufferSource();h.buffer=Ef,h.loop=!0;let A=Nt.createBiquadFilter();A.type=e,A.frequency.setValueAtTime(t,l),A.Q.value=i,c&&A.frequency.exponentialRampToValueAtTime(c,l+n);let f=Nt.createGain();return f.gain.setValueAtTime(1e-4,l),f.gain.exponentialRampToValueAtTime(s,l+r),f.gain.exponentialRampToValueAtTime(1e-4,l+(a??n)),h.connect(A),A.connect(f),f.connect(Ri),h.start(l,Math.random()),h.stop(l+(a??n)+.05),f}function ri(n,e,{type:t="sine",gain:i=.3,at:s=0,to:r,attack:a=.004}={}){if(!Rp())return;let o=Nt.currentTime+s,c=Nt.createOscillator();c.type=t,c.frequency.setValueAtTime(n,o),r&&c.frequency.exponentialRampToValueAtTime(r,o+e);let l=Nt.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(i,o+a),l.gain.exponentialRampToValueAtTime(1e-4,o+e),c.connect(l),l.connect(Ri),c.start(o),c.stop(o+e+.05)}function sE(){let n=Nt.createBufferSource();n.buffer=Ef,n.loop=!0;let e=Nt.createBiquadFilter();e.type="bandpass",e.frequency.value=650,e.Q.value=.6;let t=Nt.createBiquadFilter();t.type="lowpass",t.frequency.value=2400,Gs=Nt.createGain(),Gs.gain.value=.07,n.connect(e),e.connect(t),t.connect(Gs),Gs.connect(Ri),n.start()}function Pp(n,e,t=.07){if(!Gs)return;let i=Nt.currentTime;Gs.gain.cancelScheduledValues(i),Gs.gain.setTargetAtTime(n,i,.12),Gs.gain.setTargetAtTime(t,i+e,.9)}var Nt,Ri,Gs,_b,Ef,Gt,Mb=et(()=>{Cp();db("glory");fc(.4);Nt=null,Ri=null,Gs=null,_b=!0,Ef=null;Gt={intro(n){[[0,4,7],[4,7,12],[0,7,9,12],[0,3,7,10],[0,5,9,12],[0,7,12,16]][n].forEach((t,i)=>ri(262*Math.pow(2,t/12),.23,{type:"triangle",gain:.11,at:i*.115}))},kick(n=1){ri(120,.16,{type:"sine",gain:.9*n,to:45}),Zi(.06,{type:"highpass",f:1800,gain:.35*n}),Zi(.12,{type:"lowpass",f:600,gain:.5*n})},whistle(){ri(2900,.32,{type:"square",gain:.05}),ri(2950,.32,{type:"sine",gain:.12}),ri(2900,.12,{type:"sine",gain:.12,at:.38})},net(){Zi(.45,{type:"bandpass",f:2600,q:.7,gain:.32,f2:900}),Zi(.25,{type:"lowpass",f:300,gain:.3})},post(){for(let[n,e]of[[640,.25],[1530,.14],[2470,.09],[3920,.05]])ri(n,1.1,{type:"sine",gain:e});Zi(.05,{type:"highpass",f:3e3,gain:.3})},thud(n=1){ri(90,.12,{gain:.6*n,to:50}),Zi(.1,{type:"lowpass",f:500,gain:.4*n})},bounce(n=.5){ri(110,.08,{gain:.35*n,to:60})},glove(){Zi(.09,{type:"bandpass",f:900,q:1.2,gain:.6}),ri(160,.1,{gain:.4,to:80})},board(){Zi(.18,{type:"bandpass",f:400,q:2,gain:.5}),ri(85,.25,{gain:.4})},goal(){Mf("roar",.9,{out:Ri}),Pp(.4,2.6),Zi(2.8,{type:"bandpass",f:900,q:.5,gain:.35,attack:.15,release:3})},ooh(){Mf("ooh",.5,{out:Ri}),!wb("ooh")&&(Pp(.3,.9),Zi(1.3,{type:"bandpass",f:420,q:4,gain:.32,attack:.12,f2:300,release:1.4}),Zi(1.3,{type:"bandpass",f:850,q:5,gain:.18,attack:.12,f2:600,release:1.4}))},tension(){Pp(.13,1.5)},star(n){ri(660*Math.pow(1.26,n),.35,{type:"triangle",gain:.22,at:0}),ri(1320*Math.pow(1.26,n),.25,{type:"sine",gain:.08})},click(){ri(880,.06,{type:"triangle",gain:.12})},fanfare(){[523,659,784,1046].forEach((n,e)=>ri(n,.3,{type:"triangle",gain:.18,at:e*.11}))}};document.addEventListener("visibilitychange",()=>{Nt&&(document.hidden?Nt.suspend():Nt.resume()).catch(()=>{})})});function Eb(n,e){let t=new Si,i=new yn(24,1,.05,20),s=new Map,r=[],a=null;t.add(new Ts(16777215,9675741,1.9));let o=new Ti(16774373,2.5);o.position.set(2,3,4),t.add(o);let c=new Ti(10479871,2.4);c.position.set(-2.4,1.6,-2.6),t.add(c);let l=ff();l.castShadow=!1;let h=document.createElement("canvas");h.width=h.height=Tt;let A=h.getContext("2d");function f(_){let[P,B]=rE[_],k=A.createRadialGradient(Tt/2,Tt*.46,10,Tt/2,Tt*.5,Tt*.75);k.addColorStop(0,P),k.addColorStop(1,B),A.globalAlpha=1,A.fillStyle=k,A.fillRect(0,0,Tt,Tt),A.save(),A.translate(Tt/2,Tt*.5),A.fillStyle="#ffffff",A.globalAlpha=_===3?.13:.06;for(let D=0;D<12;D++)A.rotate(Cf/6),A.beginPath(),A.moveTo(0,0),A.lineTo(-Tt*.09,-Tt),A.lineTo(Tt*.09,-Tt),A.fill();A.restore()}let d=(_,P,B,k=1)=>{A.globalAlpha=k,A.strokeStyle=B,A.lineCap=A.lineJoin="round",A.lineWidth=P,A.beginPath(),A.moveTo(..._[0]),_.length===3?A.quadraticCurveTo(..._[1],..._[2]):_.length===4?A.bezierCurveTo(..._[1],..._[2],..._[3]):_.slice(1).forEach(D=>A.lineTo(...D)),A.stroke(),A.globalAlpha=1},p=(_,P,B,k,D=.9)=>{let G=A.createRadialGradient(_,P,0,_,P,B);G.addColorStop(0,k),G.addColorStop(1,k+"00"),A.globalAlpha=D,A.fillStyle=G,A.fillRect(_-B,P-B,B*2,B*2),A.globalAlpha=1},g=(_,P,B,k,D=0)=>{A.save(),A.translate(_,P),A.rotate(D),A.fillStyle="#4a2c1c",A.beginPath(),A.arc(0,-B*.86,B*.13,0,7),A.fill(),A.fillStyle=k,A.beginPath(),A.roundRect(-B*.17,-B*.74,B*.34,B*.4,B*.08),A.fill(),A.fillStyle="#fff",A.fillRect(-B*.15,-B*.36,B*.3,B*.12),A.fillStyle=k,A.fillRect(-B*.14,-B*.24,B*.11,B*.24),A.fillRect(B*.03,-B*.24,B*.11,B*.24),A.restore()},m=(_,P,B,k=4)=>{for(let D=0;D<k;D++)g(_+D*B*.36,P,B,"#d9263c")},u=[{at:[132,140,.62],back(){p(132,140,110,"#ffffff",.5)}},{at:[186,86,.4],back(){m(84,190,72,4);for(let[_,P,B]of[[40,"#ffe23d",.25],[24,"#ffe23d",.6],[9,"#fffbd0",1]])d([[70,238],[-30,60],[186,86]],_,P,B)}},{at:[178,92,.46],back(){for(let[_,P,B,k]of[[0,74,"#ff3d00",.45],[0,50,"#ff7a1c",.8],[0,28,"#ffd23d",.95],[0,12,"#ffffff",1]])A.globalAlpha=k,A.fillStyle=B,A.beginPath(),A.moveTo(178-P*.55,92-P*.45),A.quadraticCurveTo(96,150,20,250),A.quadraticCurveTo(120,190,178+P*.45,92+P*.55),A.fill();A.globalAlpha=1,p(178,92,84,"#ffd23d",.8);for(let[_,P,B]of[[60,80,50],[40,130,40],[180,200,46],[130,236,36]])d([[_,P],[_-B*.6,P+B*.75]],6,"#ffffff",.6)}},{at:[190,150,.38],back(){m(66,206,72,4);for(let[_,P,B]of[[38,"#3fe0ff",.25],[22,"#3fe0ff",.65],[8,"#ffffff",1]])d([[22,236],[60,-10],[170,10],[190,150]],_,P,B)},front(){for(let _ of[176,204])d([[_,196],[190,212],[190,212]],7,"#ffffff",0);d([[172,206],[190,224],[208,206]],9,"#ffffff")}},{at:[176,92,.44],back(){for(let[_,P,B]of[[40,"#c08bff",.25],[22,"#c08bff",.6],[8,"#fff",.95]]){let k=[];for(let D=0;D<=40;D++){let G=D/40;k.push([26+150*G+24*Pf(G*15)*(1-G*.4),240-148*G+14*Rf(G*15)])}d(k,_,P,B)}p(176,92,80,"#e6d2ff",.8)},front(){A.fillStyle="#2a1050";for(let _ of[162,190])A.beginPath(),A.ellipse(_,86,7,11,0,0,7),A.fill();A.beginPath(),A.ellipse(176,112,8,6,0,0,7),A.fill(),A.fillStyle="#fff";for(let _ of[164,192])A.beginPath(),A.arc(_,82,3,0,7),A.fill()}},{at:[132,132,.5],back(){p(132,132,130,"#ff5a3c",.8),g(50,150,96,"#d9263c",-.75),g(214,150,96,"#d9263c",.75),g(84,92,82,"#d9263c",-.35),g(182,92,82,"#d9263c",.35)},front(){for(let _=0;_<11;_++){let P=_*.571+.2,B=92+_*37%30;A.save(),A.translate(132+Rf(P)*B,132+Pf(P)*B),A.rotate(P*2),A.fillStyle=_%2?"#ffd23d":"#fff",A.beginPath(),A.moveTo(-9,7),A.lineTo(10,3),A.lineTo(-2,-9),A.fill(),A.restore()}}},{at:[132,160,.56],back(){p(132,160,130,"#ffe9a0",.95);for(let _=0;_<14;_++){let P=_*Cf/7;d([[132+Rf(P)*82,160+Pf(P)*82],[132+Rf(P)*118,160+Pf(P)*118]],8,"#fff3c4",.75)}},front(){A.fillStyle="#ffc21a",A.strokeStyle="#8a4a00",A.lineWidth=5,A.lineJoin="round",A.beginPath(),A.moveTo(76,96),A.lineTo(66,36),A.lineTo(102,64),A.lineTo(132,22),A.lineTo(162,64),A.lineTo(198,36),A.lineTo(188,96),A.quadraticCurveTo(132,112,76,96),A.stroke(),A.fill();for(let[_,P,B]of[[132,82,"#e8344a"],[100,80,"#1f7bff"],[164,80,"#1f7bff"]])A.fillStyle=B,A.beginPath(),A.arc(_,P,8,0,7),A.fill()}}];function v(_,P){A.save(),A.shadowColor="#0008",A.shadowBlur=16,A.shadowOffsetY=8;let B=A.createLinearGradient(0,34,0,236);B.addColorStop(0,"#fff6cf"),B.addColorStop(.5,"#ffc93a"),B.addColorStop(1,"#c67a08"),A.fillStyle=B,A.beginPath(),A.arc(132,134,98,0,7),A.fill(),A.restore(),B=A.createRadialGradient(110,100,10,132,134,86),B.addColorStop(0,P[0]),B.addColorStop(1,P[1]),A.fillStyle=B,A.beginPath(),A.arc(132,134,82,0,7),A.fill(),A.globalAlpha=.18,A.fillStyle="#fff",A.beginPath(),A.ellipse(118,92,58,30,-.4,0,7),A.fill(),A.globalAlpha=1;let k="#ffffff",D="#ffe04a";if(_===0){for(let[G,V]of[[50,k],[36,"#e8344a"],[22,k],[9,"#e8344a"]])A.fillStyle=V,A.beginPath(),A.arc(144,122,G,0,7),A.fill();for(let G=0;G<5;G++)A.fillStyle=D,A.beginPath(),A.arc(76+G*13,196-G*15-G*G*.4,6,0,7),A.fill()}if(_===1&&(d([[86,190],[60,90],[172,92]],15,k),d([[146,66],[176,92],[148,120]],15,k),A.fillStyle=D,A.beginPath(),A.arc(86,190,17,0,7),A.fill()),_===2){A.fillStyle=D,A.strokeStyle="#7a3506",A.lineWidth=7,A.lineJoin="round",A.beginPath();for(let G of[[150,66],[88,148],[126,148],[110,206],[178,118],[138,118]])A.lineTo(...G);A.closePath(),A.stroke(),A.fill()}if(_===3&&(A.lineWidth=13,A.strokeStyle=k,A.beginPath(),A.arc(132,142,48,0,7),A.stroke(),A.fillStyle=k,A.fillRect(122,70,20,20),d([[132,142],[132,112]],10,D),d([[132,142],[154,152]],10,D)),_===4&&(A.fillStyle=k,A.beginPath(),A.moveTo(66,134),A.quadraticCurveTo(132,66,198,134),A.quadraticCurveTo(132,202,66,134),A.fill(),A.fillStyle="#1f7bff",A.beginPath(),A.arc(132,134,31,0,7),A.fill(),A.fillStyle="#0a1a44",A.beginPath(),A.arc(132,134,15,0,7),A.fill(),A.fillStyle=k,A.beginPath(),A.arc(122,124,7,0,7),A.fill()),_===5){for(let[G,V]of[[104,"#ff7a1c"],[162,"#ff3d5c"]])p(G,134,48,"#ffe04a",.9),A.fillStyle=V,A.beginPath(),A.arc(G,134,26,0,7),A.fill();d([[132,66],[132,92]],0,k,0),A.fillStyle=k,A.font="400 40px Lilita",A.textAlign="center",A.fillText("\xD72",133,206)}}let x=[["#3fa0ff","#0c3a9a"],["#3fd08a","#0a6a4a"],["#ff7a4a","#9a1e0c"],["#8a6aff","#2f1a90"],["#48d0e0","#0c5a80"],["#4a4a78","#14143a"]],y=Mn(),T=new L,S=_=>{nn(_,0,1,.1),_[R.AL]=_[R.AR]=.55,_[R.AL+1]=_[R.AR+1]=.42,_[R.AL+3]=_[R.AR+3]=1.15};function b(_,P,B){let k=1,D=2.4,G=-.45,V=0;nn(y,.4,1,.12),_==="Kits"&&(k=1.16,D=1.05,G=-.35),(_==="Hair"||_==="Bands")&&(k=1.7,D=.66,G=-.5),_==="Gloves"&&(S(y),k=1.12,D=.92,G=-.3),_==="Boots"&&(k=.115,D=.46,G=-1.02,V=.24,y[R.L]=.07,y[R.R]=-.07),_==="Moves"?($l(B,P,[.5,.47,.5,.4,.45,.35][P],0,0,-.4),k=1.12,D=2.75):(pr(B,y,0,0,0,G),ls(B,.7,.08)),_==="Moves"&&P===2&&(k=.8,D=2.2),B.root.updateMatrixWorld(!0);let N=5;i.fov=2*Math.atan(D/2/N)*180/Cf;let Q=_==="Boots"?.02:_==="Moves"?B.root.position.x:0,H=_==="Moves"?B.root.position.z:0;i.position.set(Q,k+V*N*.9,H+N),i.lookAt(Q,k,H),i.updateProjectionMatrix()}function C(){let _=n.getPixelRatio(),P=n.domElement;n.setRenderTarget(null),n.setViewport(0,0,Tt/_,Tt/_),n.setScissor(0,0,Tt/_,Tt/_),n.setScissorTest(!0);let B=n.getClearAlpha();n.setClearColor(0,0),n.clear(),n.render(t,i);let k=[P,0,P.height-Tt,Tt,Tt,0,0,Tt,Tt];A.drawImage(...k),n.setScissorTest(!1),n.setViewport(0,0,P.width/_,P.height/_),n.setClearAlpha(B)}function F(_){let{cat:P,i:B,cost:k,kit:D}=_;if(f(yo(k)),l.removeFromParent(),P==="Skills")v(B,x[B]);else if(P==="Shots"||P==="Balls"){let G=P==="Shots"?u[B]:{at:[132,134,.74],back(){p(132,134,130,"#ffffff",.35)}};G.back(),l.userData.set?.(),l.material.userData.skin.value=P==="Balls"?B:0,l.material.color.set(P==="Shots"&&B?D.color:"#ffffff"),P==="Shots"&&B&&l.material.color.lerp(new _e("#ffffff"),.42),t.add(l),l.rotation.set(.35,-.5,.15),l.position.set(0,0,0);let V=3,N=.22/G.at[2];i.fov=2*Math.atan(N/2/V)*180/Cf;let Q=(G.at[0]-Tt/2)/Tt*N,H=(Tt/2-G.at[1])/Tt*N;i.position.set(-Q,-H,V),i.lookAt(-Q,-H,0),i.updateProjectionMatrix(),A.globalAlpha=.35,A.fillStyle="#000",A.beginPath(),P==="Balls"&&A.ellipse(132,240,74,11,0,0,7),A.fill(),A.globalAlpha=1,C(),G.front?.()}else{let G=Zr(e(D));t.add(G.root),b(P,B,G),A.globalAlpha=.3,A.fillStyle="#000",P==="Moves"&&(A.beginPath(),A.ellipse(132,244,64,9,0,0,7),A.fill()),A.globalAlpha=1,C(),G.free(),G.root.removeFromParent()}return h.toDataURL("image/webp",.86)}return{get(_,P){return s.has(_)?s.get(_):(r.some(B=>B.key===_)||r.push({key:_,...P}),null)},forget(){r.length=0},busy:()=>r.length>0,step(){let _=r.shift();if(!_)return;let P="";try{P=F(_)}catch(B){console.error(B)}s.set(_.key,P),s.size>140&&s.delete(s.keys().next().value);for(let B of document.querySelectorAll('img[data-art="'+_.key+'"]'))B.src=P,B.classList.add("in")}}}var Tt,Cf,Pf,Rf,sB,rB,aB,rE,yo,Sb,Tb=et(()=>{Xt();Zh();jr();oo();bp();Tt=264,{PI:Cf,sin:Pf,cos:Rf,random:sB,max:rB,min:aB}=Math,rE=[["#2f6fd6","#123066"],["#1fa57a","#0b4a3c"],["#8b46e0","#371466"],["#f0a51c","#7a3506"],["#12b7d8","#0b3f6b"]],yo=n=>n<0?4:n===0?0:n<350?1:n<800?2:3,Sb=["Basic","Cool","Rare","Legend","Coach"]});function Mr(n,e,t){return jt[e][t][1]===0||n.owned.includes(e+t)}function uc(n){if(!n.mate&&!n.swing)return{x:0,z:0,cx:1,cz:0,to:(a,o)=>[a,o],back:a=>a};let e=n.mate?n.mate.x:0,t=n.mate?n.mate.z:0,i=Math.hypot(n.ball[0]-e,n.ball[2]-t),s=(n.ball[0]-e)/i,r=(n.ball[2]-t)/i;return{x:e,z:t,cx:r,cz:-s,to:(a,o)=>[(a-e)*r-(o-t)*s,(a-e)*s+(o-t)*r],back:a=>[a[0]*r+a[2]*s,a[1],-a[0]*s+a[2]*r]}}function dc(n,e){let t=Ld(Id(n.ball,n.wallSide),e?oE(n.keeper,e):n.keeper);return n.shift&&(t.x0=t.bx=n.shift),n.out&&(t.z=n.out,t.x0=t.bx=n.ball[0]*n.out/n.ball[2]),n.near&&(t.z=.3),(n.mate||n.swing)&&(t.x0=t.bx=n.mate?Math.sign(n.ball[0])*.7:0),t}function _o(n,e,t){let i=Ar(n.ball);return i.g=n.grav,i.wind=n.wind,i.v=[...e.v],i.w=[...e.w],i.knuckle=e.knuckle,i.blast=e.blast,io(i,{...Lp(n,e.at),keeper:t||n.empty?null:dc(n,e)})}function Df(n,e){let[t,i,s,r,a,o=0,c=0]=e;if(!e.every(Number.isFinite)||e.length<5||e.length>7||c<0||c>60||o&&(n.mate||n.swing)||!Number.isInteger(o)||o<0||o>6||Math.abs(t)>9||i<.1||i>4.4||s<16||s>Ip||Math.abs(r)>Bf||a<0||a>1)throw Error("Invalid swipe");let l=28*a,h=null,A=o>4,f=uc(n),[d,p]=f.to(n.ball[0],n.ball[2]),g=t-d,m=-p,u=Math.hypot(g,m),v=()=>{let y=l/u,T=[m*y,r,-g*y];return{v:f.back(kd([d,n.ball[1],p],{x:t,y:i},s,T,h,n.grav)),w:f.back(T)}},x=null;if(o){i=Math.min(i,2.2),t=Math.max(-3.4,Math.min(3.4,t));let y=i,T=()=>{x=v();let _=_o(n,{...x,knuckle:h,blast:A,s:o,at:c},!0);for(let P=0;P<900&&!_.result;P++)Ns(_,1/240);return!!_.result&&_.result.kind==="goal"&&!_.flags.post&&(A||!_.flags.wall)},S=r,b=Math.abs(S)<8?-n.wallSide:Math.sign(S),C=s,F=o===1?[78,92,106,-78,-92,-106,62,-62].map(_=>[Math.max(24,Math.min(29,C)),_*b,0]):o===2?[[43,S*.4,0],[43,45*b,0],[43,-45*b,0],[38,0,40],[34,0,52],[31,0,50]]:o===3?[[31,S*.3,44],[29,S*.3,44],[27,S*.3,44],[29,0,58],[27,0,58],[25,0,40],[24,0,30]]:o===4?[[Math.max(28,C),S*.3,0],[30,40*b,0],[30,-40*b,0],[27,0,40],[25,0,34]]:o===5?[[Math.max(30,C),S,0]]:[[44,S*.4,0]];o===4&&(h={ax:26,ay:9,fx:13,fy:9,px:t>0?0:Math.PI,py:1});e:for(let _ of[y,1,1.6])for(let[P,B,k]of F)if(i=_,s=P,r=B,l=k,T())break e}return x=v(),{...x,knuckle:h,blast:A,speed:s,wy:r,top:a,target:{x:t,y:i},a:e,s:o,at:c}}function Mo(n,e,t){let i=Df(n,e),s=_o(n,i),r=s.b,a=s.world.wall,o=s.world.keeper||dc(n),c=!1,l=!1,h=0;for(let v=0;v<1900;v++){if(Ns(s,1/240),!s.flags.wall)for(let x of a){let[y,T,S]=Wr(x,i.at+s.time,s.time);Math.hypot(y-r.p[0],T-r.p[2])<.38&&(r.p[1]>(x.h||1.85)+S?c=!0:S>.1&&(l=!0))}if(t&&v%4===0&&t(r,o),s.result&&(!t||h++>=130))break}if(!s.result)throw Error("Incomplete shot");let A=s.result.cross,f=s.result.kind==="goal",d=s.flags,p=s.result.wall,g=f?20:0,m=f?"Goal":s.result.kind,u=(v,x)=>{v>g&&(g=v,m=x)};return f&&(Math.abs(A.x)>2.52&&(A.y>1.55||A.y<.6)&&u(35,"Corner"),Math.abs(i.wy)>27&&u(40,"Curl"),n.sheet&&u(n.sheet.length<2?50:35,"Through the hole"),n.long&&u(45,"Long shot"),n.out&&o&&!d.keeper&&u(45,"Chip"),d.ring&&u(45,"Through the hoop"),d.head&&u(45,"Header"),n.swing&&u(60,"From the corner flag"),c&&!p&&u(50,"Over the wall"),l&&!p&&u(50,"Under the wall"),i.s&&u(40,jt.Shots[i.s][0])),{points:g,label:m,goal:f,shot:i,kind:s.result.kind}}function Fp(n,e){let{c:t,i}=e;if(e.type==="item"){if(!Object.hasOwn(jt,t)||!Number.isInteger(i)||!jt[t][i])throw Error("Unknown item");if(!Mr(n,t,i)){let s=jt[t][i][1];if(s<0||n.coins<s)throw Error("Locked item");n.coins-=s,n.owned.push(t+i)}t==="Skills"?n.kit["skill"+i]=!n.kit["skill"+i]:t!=="Shots"&&(n.kit[t]=i)}else if(e.type==="profile"){if(!so.includes(e.age)||![-1,1].includes(e.foot)||!Number.isInteger(e.number)||e.number<1||e.number>99||typeof e.tag!="string"||!/^[A-Z0-9]{1,8}$/.test(e.tag))throw Error("Check player settings");for(let s of["age","foot","number","tag"])n[s]=e[s]}else if(e.type==="round"){let s=e.mode==="cup",r=e.mode==="rush",a=Yr();if(!["cup","career","rush"].includes(e.mode)||!Number.isInteger(i)||i<0||(r?!_r.includes(i)||_r.indexOf(i)>(n.rush||0):i>=Math.min(Os,n.unlocked))||!Array.isArray(e.shots)||e.shots.length!==3||s&&e.week!==a)throw Error("Round unavailable");let o=0,c=0,l=0,h=0,A=qr(n,i);if(e.shots.forEach((f,d)=>{if(f[5]&&(s||!Mr(n,"Shots",f[5])||++h>Dp(n)))throw Error("No charge left");if(s&&f[2]>31.51)throw Error("No boosts in the cup");let p=s||r?Xr(s?Wl(a,d):i,n.age,s,l):Xi(i,n.age,!1,l,d,A),g=Mo(p,f);g.goal?(c++,o+=g.points,l=0):l++}),s)n.cup.week!==a&&(n.cup={week:a,age:n.age,best:0}),n.cup.best=Math.max(n.cup.best,o);else{if(c===3&&(o+=75),r){let f=_r.indexOf(i);n.walls=n.walls||[],n.walls[f]=Math.max(n.walls[f]||0,c),c&&(n.rush=Math.max(n.rush||0,f+1))}else{let f=n.stars[i]||0,d=n.unlocked>i+1;c>=qi&&f<qi&&!d&&ur.includes(i+1)&&(o+=500),n.stars[i]=Math.max(n.stars[i]||0,c),c>=qi&&(n.unlocked=Math.min(Os,Math.max(n.unlocked,i+2))),n.tries=n.tries||{},n.stars[i]>=qi?delete n.tries[i]:n.tries[i]=Math.min(9,(n.tries[i]||0)+1)}n.goals+=c,n.coins+=o,n.xp+=c*30+10}return{score:o,goals:c}}else throw Error("Unsupported action")}var jt,Cb,Dp,Pb,Ip,Bf,_r,Rb,Lp,aE,oE,Bb=et(()=>{Nh();Od();jt={Shots:[["Classic",0,"#ffffff","Your own swipe. Always ready."],["Banana",250,"#ffe23d","A huge bend. Goes right around the wall."],["Rocket",900,"#ff7a1c","So fast the keeper is late."],["Dipper",400,"#3fe0ff","Up over the wall, then it drops like a stone."],["Ghost",600,"#c08bff","It wobbles in the air and fools the keeper."],["Wall Breaker",750,"#ff3d5c","Blasts a hole through the wall!"],["Legend",2e3,"#ffc21a","Rocket speed that breaks the wall too."]],Boots:[["Rookie",0,"#ffffff","Your first pair."],["Fire Boots",300,"#ff481b","Power +2. Also a coach reward for Shooting 4."],["Ice Boots",500,"#75f4ff","Curve +2."],["Lightning",800,"#cbff20","Power +2, Curve +2."],["Gold Boots",2e3,"#ffb507","Power +4, Curve +4."]],Balls:[["Classic",0,"#ffffff"],["Dragon",220,"#39fc89"],["Galaxy",400,"#bc79ff"],["Lava",550,"#ff572c"],["Frozen",600,"#6efffe"],["Rainbow",850,"#ff71ca"],["Coach Star",-1,"#ffdc42","Ball Control 5/5"]],Kits:[["Blue Wave",0,"#285eff"],["Maple",150,"#ef243e"],["Midnight",250,"#19213b"],["Sunburst",400,"#ff9312"],["Academy",-1,"#12ce9b","Passing 4/5"]],Moves:[["Victory",0],["Backflip",350],["Knee Slide",240],["Robot",320],["Superhero",450],["Signature",700]],Hair:[["Brown",0,"#4e2b1a"],["Black",0,"#151526"],["Gold",0,"#de9425"],["Pink",70,"#ff428c"],["Blue",70,"#1e78ff"]],Skin:["#ffdab9","#e3a879","#b57648","#955634","#613517","#462510"].map((n,e)=>["Tone "+(e+1),0,n]),Gloves:[["Bare",0],["Arctic",80,"#eaffff"],["Volt",110,"#d2ff11"]],Bands:[["Off",0],["Sky",60,"#54ecff"],["Red",60,"#ff3344"],["Gold",120,"#ffcc23"]],Skills:[["Precision",180,null,"Full flight guide"],["Curve Master",250,null,"Bend with a smaller swipe"],["Power Shot",200,null,"Power +3 on every kick"],["Focus",300,null,"Extra slow motion"],["Goal Vision",200,null,"See an open corner"],["Extra Charge",600,null,"Two super shots every round"]]},Cb=[[0,0],[2,0],[0,2],[2,2],[4,4]],Dp=n=>n.owned.includes("Skills5")?2:1,Pb=n=>({speed:Cb[n.Boots||0][0]*.6+(n.skill2?1.8:0),curve:1+Cb[n.Boots||0][1]*.07+(n.skill1?.32:0)}),Ip=36,Bf=78,_r=[0,8,15,25,35],Rb=()=>({rush:0,walls:[],coins:0,xp:0,goals:0,unlocked:1,stars:[],owned:[],kit:{Skin:1},age:"U10",number:10,tag:"ACE",foot:1,bonus:[],cup:{},rev:0});Lp=(n,e=0)=>({wall:Oh(n),sheet:n.sheet,ring:n.ring,mate:n.mate&&{...n.mate,y:1.86},at:e,g:n.grav,wind:n.wind});aE={1:{react:.07,read:.45,quick:.85},2:{react:.09,read:1,quick:.8},3:{react:.08,read:.6,quick:.85},4:{react:.13,read:.2,quick:.9},5:{react:.13,read:1,quick:.85},6:{react:.14,read:1,quick:.75}},oE=(n,e)=>{let t=aE[e.s];return t?{...n,react:n.react+t.react,read:n.read*t.read,track:n.track*t.read,quick:n.quick*t.quick}:n}});var OE={};function bc(n){try{return JSON.parse(localStorage.getItem(Ob+n))}catch{return null}}function aa(n,e){try{return localStorage.setItem(Ob+n,JSON.stringify(e)),!0}catch{return!1}}function Hp(n){return!!be.kit["skill"+n]}function Db(n){return new Promise((e,t)=>{if(!la)return t(Error("Waiting for the academy"));let i=++lE,s=setTimeout(()=>t(Error("Sync timed out")),15e3);Gp=r=>{r.id===i&&(clearTimeout(s),Gp=null,r.player?e(r):t(Error("Academy unavailable")))},la.postMessage({id:i,cmd:n})})}async function Uf(n){if(Ro)return!1;Ro=!0,Co="";try{if(ci){if(n){if(Bi)throw Error("Sync first");Bi={...n,rev:be.rev,key:crypto.randomUUID()},aa(".pending",Bi)}let e=await Db(Bi||{type:"read"});if(e.conflict&&Bi&&Bi.type==="round"&&e.player.rev!==Bi.rev&&(Bi={...Bi,rev:e.player.rev,key:crypto.randomUUID()},aa(".pending",Bi),e=await Db(Bi)),be=e.player,zb=e.board||[],Ff.push(...e.news||[]),Io=!0,Bi=null,aa(".pending",null),e.conflict)return Co="Profile changed. Retry this action.",!1}else{let e=JSON.parse(JSON.stringify(be));n&&Fp(e,n),be=e,aa(".player",be)||(Co="Storage unavailable \u2022 session only")}return!0}catch{return Co=ci?"Academy sync unavailable":"Could not save changes",ci&&(Io=!1),!1}finally{Ro=!1}}async function Yp(){if(!ci||Ro||w.state!=="hub")return;let n=!Io,e=await Uf();n&&e&&(cn=be.unlocked-1,li=Xi(cn).r),w.state==="hub"&&(!e||!document.activeElement?.matches("input"))&&vc()}function Vf(){let n=window.innerWidth,e=window.innerHeight;Fi.setSize(n,e,!1),Dt.aspect=n/e;let t=(Dt.aspect<1?37:48)*Math.PI/180,i=2*Math.atan(Math.tan(t/2)/Dt.aspect)*180/Math.PI;oi=Dt.aspect>1.2?1.5:1,Dt.fov=oi>1?29:Math.max(42,Math.min(72,i)),Dt.updateProjectionMatrix(),Bo.width=n*Math.min(2,window.devicePixelRatio||1),Bo.height=e*Math.min(2,window.devicePixelRatio||1)}function Gb(n){let e=Zr({shirt:n,shorts:1053742,socks:n,gloves:16777215,trim:1053742,boots:16054267,sleeves:1,skin:"#c98d5e",cut:"short",hair:"#17100c",number:1,name:"Keeper",ink:"#10142e",outline:"#ffffff"},4);return e.shirt=n,sn.add(e.root),e}function Eo(n,e,t,i,s,r,a,o=!1){let c=new De(new Es(i,s,r),o?new xt({color:a,toneMapped:!1}):new qt({color:a}));return c.position.set(n,e,t),us.add(c),c}function Jp(n){let e=s=>jt[s][n[s]||0][2],t=e("Kits"),i=n.Kits||0;return{shirt:t,trim:["#ffffff","#ffffff","#c4fa46","#ff3d6e","#10142e"][i],style:["stripes","sash","chev","fade","bolt"][i],shorts:["#101d52","#ffffff","#19213b","#10142e","#10142e"][i],socks:t,boots:e("Boots"),bootKind:n.Boots||0,...xr().look,hair:n.Hair?e("Hair"):xr().look.hairColor,cut:xr().look.hair,gloves:e("Gloves")||void 0,band:n.Bands?e("Bands"):void 0,number:be.number,name:be.tag}}function hE(n,e){let t=jt[n][e],i=n==="Shots"||n==="Balls"||n==="Skills"?"":xr().id+be.number+be.tag+(n==="Kits"?"":n==="Moves"||n==="Gloves"?be.kit.Kits||0:""),s=(n+e+i).replace(/[^\w]/g,"_"),r=Vp.get(s,{cat:n,i:e,cost:t[1],kit:n==="Shots"?{color:t[2]}:{...be.kit,Bands:n==="Hair"?0:be.kit.Bands,[n]:e}});return'<img class="art'+(r?" in":"")+'" data-art="'+s+'" alt="" '+(r?'src="'+r+'"':"")+">"}function Kp(n=null){Aa={...be.kit,...n},At&&At.free(),At=Zr(Jp(Aa)),Bt==="Shop"&&qe==="Shots"&&w.state==="hub"?xc(Jt):jb(),Qb.forEach((e,t)=>e.visible=!!be.stars[ur[t]-1])}function Wb(){lt.material.userData.t.value=gt,Aa.Balls===5&&lt.material.userData.skin.value===5&&Ht.mesh.material.uniforms.color.value.setHSL(gt*.5%1,1,.6)}function fE(n,e,t,i){let s=window.innerWidth,r=window.innerHeight;n.aspect=s/r,n.fov=2*Math.atan(i/8)*180/Math.PI,n.setViewOffset(s,r,s/2-e,r/2-t,s,r),n.updateProjectionMatrix()}function Qp(n){let{x:e,y:t,width:i,height:s}=Zp,r=Bt==="Journey",a=cE,o={Kits:[1.18,1.35],Boots:[.13,.62],Hair:[1.66,.86],Bands:[1.66,.86],Gloves:[1.12,1.25],Balls:[.15,.5],Shots:[.42,1.15],Skills:[.98,2.27],Moves:[1.05,2.75]}[Bt==="Shop"?qe:""]||[.94,2.27],c=window.innerHeight*o[1]/Math.max(100,s),l=Bt==="Shop"&&(qe==="Balls"||qe==="Shots");fE(a,e+i*(r?.765:.5),t+s*.51,c),a.position.set(0,qe==="Boots"&&Bt==="Shop"?.75:1.16,4),a.lookAt(0,o[0],0),Kh(At,kp,AE,gt,be.foot);let h=Nf+(r?-.52:Bt==="Shop"&&qe==="Boots"?-.95:-.3)+.17*Math.sin(gt*1.3);if(At.root.rotation.y=h,ls(At,.55,.05),$r(At,n),Bt==="Shop"&&qe==="Moves"&&$l(At,Aa.Moves||0,gt%2/2,kp.x,kp.z,h),At.root.visible=!l,Vs.visible=Bt==="Shop",Hb.intensity=Bt==="Shop"?2.7:1.7,jp.position.x=Bt==="Shop"?-1.2:2,Vs.visible&&(Vs.position.y=o[0],Vs.scale.setScalar(o[1]*1.75),Vs.material.uniforms.t.value=gt,Vs.material.uniforms.c.value.set(["#2f6fd6","#1fa57a","#8b46e0","#f0a51c","#12b7d8"][qe==="Skin"?0:yo(jt[qe][Jt][1])])),lt.visible=Bt!=="Shop"||l||qe==="Skills"||qe==="Moves",lt.position.set(-.37,.143,.19),lt.scale.setScalar(1.3),lt.rotation.y=gt*.75,Ht.mesh.visible=Bt==="Shop"&&qe==="Shots",l&&qe==="Balls"&&(lt.position.set(0,.16,0),lt.rotation.x=.3),l&&qe==="Shots"){let A=gt%2.1/1.25,f=Math.min(1,A),d=lt.position,p=.42;A<(Qp.q||0)&&Ht.clear(),Qp.q=A;let g=-p+2*p*f,m=.14;if(d.set(g,m+.5*f,0),Jt===1&&d.set(-p*.6+1*p*f-Math.sin(Math.PI*f)*.34,m+.62*f,0),Jt===2){let u=Math.min(1,A*2.2);d.set(-p+2*p*u,m+.55*u,0)}if(Jt===3&&d.set(g,m+Math.sin(Math.PI*Math.pow(f,.62))*.62,0),Jt===4&&d.set(g+.07*Math.sin(f*22),m+.52*f+.06*Math.cos(f*19),0),Jt>4){let u=Math.min(1,A*1.8);d.set(-p+2*p*u,m+.34*u+.1*Math.sin(u*3),0)}lt.scale.setScalar(1.05),lt.rotation.x=-gt*9;for(let u=0;u<1;u++)Ht.push(d);Ht.fade=1,Ht.update(a)}Wb(),r?(At.root.position.z=16,lt.position.z+=16,a.position.z+=16,Wt.update(gt,n),Wt.render(sn,a)):Wt.render(us,a)}function Of(n){return new L(-n[0],0,-n[2]).normalize()}function qb(n){return new L(-n.z,0,n.x)}function Xb(n){w.L=n,Hf.intensity=.5,w.mode!=="cup"&&(Hp(0)||n.mate||n.swing||n.ring||n.wind&&n.main==="i")&&(n.guide="full"),Wt.crowd.forEach(a=>{a.visible=!0,a.userData.share([.3,.42,.55,.66,.74,.82,.92,1,1,1][n.r])}),Hn.root.visible=!n.empty,Tr.visible=Hp(4)&&w.mode!=="cup"&&!n.sheet&&!n.mate&&!n.swing,Tr.position.set(2.6*n.wallSide,1.61,.1);let e=[10115628,15689780,10479871,16771637,8077296,16734780,9067056,15799431,16757772,15265023][n.boss?n.r:0]&&(n.boss?[10115628,15689780,10479871,16771637,8077296,16734780,9067056,15799431,16757772,15265023][n.r]:2553240);if(Hn.shirt!==e&&(Hn.free(),pc.remove(Hn.root),Hn=Gb(e)),pc.add(Hn.root),Hn.root.visible=!n.empty,sn.add(At.root,lt,Ht.mesh),Ht.mesh.visible=lt.visible=At.root.visible=!0,lt.scale.setScalar(1),Wt.setSky(n.place||"day"),Wt.wind(n.wind?n.wind[0]:0),dE(n),qs.forEach(a=>a.free()),qs=[],w.wall=Oh(n),w.clock=0,w.wall.forEach((a,o)=>{let c=[a.x,a.z,Math.atan2(n.ball[0]-a.x,n.ball[2]-a.z)],l;if(a.k){let h=fv(a.k,o);h.position.set(a.x,0,a.z),h.rotation.y=c[2],l={root:h,thing:1,free(){$h(h)}}}else l=Zr({...n.kit,trim:16777215,style:["half","hoops","sash","stripes"][n.index%4]},o*3+n.index+7),l.P.detail(!1),tp(l,...c,0,o);l.at=c,sn.add(l.root),qs.push(l)}),Di&&($h(Di),Di=null),n.ring&&(Di=uv(n.ring),sn.add(Di)),Ii&&($h(Ii),Ii=null),n.sheet&&(Ii=dv(n.sheet,3.66*2,2.44),sn.add(Ii)),Vn&&(Vn.free(),Vn=null),n.mate){let a=xr().id,o=uE.filter(c=>c.id!==a)[(n.index+n.kick)%3];Vn=Zr({...Jp(Aa),...o.look,hair:o.look.hairColor,cut:o.look.hair,number:[7,9,11][n.kick],name:o.name},3),sn.add(Vn.root),ef(Vn,$p(n),0,-9,null,n.ball)}w.K=dc(n);let t=n.giant?1.2:1;pc.scale.setScalar(t),pc.position.set(w.K.x0*(1-t),0,w.K.z*(1-t)),Kr(Hn,w.K,0),w.ball=Ar(n.ball),lt.position.set(...n.ball),lt.quaternion.identity();let i=n.mate?new L(n.mate.x-n.ball[0],0,n.mate.z-n.ball[2]).normalize():Of(n.ball),s=qb(i),r=new L(...n.ball);w.kickFrom=$d(n.ball,i,be.foot),Kh(At,w.kickFrom,n.ball,0,be.foot),At.root.visible=!0,Ht.clear(),Xs.hide(),Wt.aimShadow(new L(n.ball[0]*.5,0,n.ball[2]*.5),Math.max(18,n.ball[2]*.65+6)),Qf(!0),w.timeScale=1,w.slow=!1,Wt.cheer.value=0}function dE(n){let e=ut("#wind");if(e.hidden=!n.wind,n.wind){let t=n.wind[0];e.innerHTML='<svg viewBox="0 0 48 24" style="transform:scaleX('+(t>0?1:-1)+')"><path d="M3 8h27a5 5 0 10-5-5M3 14h36m-7-6 7 6-7 6M3 20h16"/></svg><b>'+(Math.abs(t)>3?"Strong wind":"Wind")+"</b>"}}function Qf(n){let e=uc(w.L),t=new L(w.L.mate?e.x:0,1.2,w.L.mate?e.z:0),i=p=>new L(t.x-p[0],0,t.z-p[2]).normalize(),s=new L(...w.L.ball),r=i(w.L.ball),a=qb(r),o=Dt.aspect<1,c=oi>1,l=w.L.swing||w.L.mate,h=(o?6.55:c?7.6:5)+(l?2.2:0),A=(o?2.55:c?2.45:2.1)+(w.L.swing?1.1:w.L.mate?.5:0),f=s.clone().addScaledVector(r,-h);f.y=A,f.x=ai(f.x,-36.4,36.4);let d=s.clone().lerp(t,o?.5:.55);if(d.y=o?.55:.35,c){let p=Math.atan2(A-.11,h)-(l?12.4:9.2)*Math.PI/180;d.copy(f).addScaledVector(r,10),d.y=A-10*Math.tan(p)}n&&(Qs.copy(f),Sr.copy(d)),w.aimCam={p:f,look:d}}function Fb(n){return fs.copy(n).project(Dt),{x:(fs.x+1)/2*window.innerWidth,y:(1-fs.y)/2*window.innerHeight}}function pE(n,e){let i=new L(n/window.innerWidth*2-1,-(e/window.innerHeight*2-1),.5).unproject(Dt).sub(Dt.position).normalize(),s=uc(w.L),r=s.to(Dt.position.x,Dt.position.z),a=s.to(s.x+i.x,s.z+i.z),o=-r[1]/a[1];return r[0]+a[0]*o}function em(n,e){if(n.length<2)return null;let t=0;for(;t<n.length-1&&Math.hypot(n[t].x-n[0].x,n[t].y-n[0].y)<6;)t++;t=Math.max(0,t-1);let i=n[t],s=n[n.length-1],r=window.innerHeight*(oi>1?2.05:1),a=s.x-i.x,o=s.y-i.y,c=Math.hypot(a,o);if(c<r*.06)return e?{error:"Swipe further, from the ball towards the goal"}:null;if(o>-c*.3)return{error:"Swipe up towards the goal"};let l=Math.max(.06,(s.t-i.t)/1e3),h=c/r/l,A=16+15.5*Math.pow(ai((h-.5)/2.3,0,1),.85),f=Fb(new L(...w.L.ball)),d=uc(w.L),p=Fb(new L(d.x,1.2,d.z)),g=a/c,m=Math.min(o/c,-.3),u=f.x+g*(p.y-f.y)/m,v=ai(pE(u,p.y),-9,9),x=ai(.12+(c/r-.09)/.27*2.35,.12,4.4),y=0;for(let _=t;_<n.length;_++){let P=n[_].x-i.x,B=n[_].y-i.y,k=(a*B-o*P)/c;Math.abs(k)>Math.abs(y)&&(y=k)}let T=y/c,S=Math.sign(T)*Math.pow(ai((Math.abs(T)-.02)/.24,0,1),.85)*62,b=0;if(n.length-t>5&&c>r*.14){let _=0,P=null;for(let B=t+1;B<n.length;B++)_+=Math.hypot(n[B].x-n[B-1].x,n[B].y-n[B-1].y),_>=c*.65&&P===null&&(P=n[B].t);if(P!==null&&s.t>P){let B=.65/Math.max(.02,(P-i.t)/1e3),D=.35/Math.max(.01,(s.t-P)/1e3)/B;D>1.8&&(b=ai((D-1.8)/1.5,.35,1))}}if(w.mode!=="cup"){let _=Math.max(0,vp().shot);if(up=Pb(be.kit),S=ai(S*(1+.25*_)*up.curve,-Bf,Bf),A=Math.min(Ip,A+1.6*_+up.speed),w.L.mate)v*=.7,x=ai(x+(1.9-x)*(w.L.aid?.65:.4),.6,3);else if(w.L.swing){let P=-Math.sign(w.L.ball[0]);S*P>-12&&(S=P*Math.max(58,Math.abs(S)));let B=ai(v*P*.6,-2.2,2.4);v=P*B,x=ai(x,.7,2)}else w.L.empty&&!w.L.sheet&&!w.L.ring||w.L.aid>=2?(v=ai(v,-3.21,3.21),x=ai(x,.22,2.09)):w.L.aid&&(w.L.n<16||w.miss>0)&&(x=ai(x,.17,2.23),v=ai(v,-3.48,3.48))}w.L.long&&(A=Math.max(A,27.5)),w.L.swing&&(A=Math.max(27,A)),w.L.mate&&(A=Math.max(23.5,A));let C=Math.round(((w.clock||0)+Gn)*1e3)/1e3,F=w.wall.some(_=>_.mv);return Df(w.L,[v,x,A,S,b,w.power&&w.mode!=="cup"?w.power:0,F?C:0])}function ca(n=1){let e=Bo.width/window.innerWidth;if(Hs.clearRect(0,0,Bo.width,Bo.height),!ct||ct.pts.length<2)return;let t=ct.pts;Hs.lineCap="round",Hs.lineJoin="round";for(let i=1;i<t.length;i++){let s=i/t.length;Hs.strokeStyle=`rgba(255,255,255,${(.25+.65*s)*n})`,Hs.lineWidth=(4+10*s)*e,Hs.beginPath(),Hs.moveTo(t[i-1].x*e,t[i-1].y*e),Hs.lineTo(t[i].x*e,t[i].y*e),Hs.stroke()}}function mE(n){if(!ct||n.pointerId!==ct.id)return;ct.pts.push({x:n.clientX,y:n.clientY,t:n.timeStamp||performance.now()});let e=em(ct.pts,!0);if(ct.fade=1,ct.done=!0,Xs.hide(),!e||e.error){ex(),e&&e.error&&Li(e.error,"tip");return}Yb(e)}function gE(){if(!ct||!ct.dirty||ct.done)return;if(w.power){if(performance.now()-(ct.at||0)<130)return;ct.at=performance.now()}ct.dirty=!1;let n=em(ct.pts,!1);if(!n||n.error){Xs.hide();return}let e=Fd(w.L.ball,n.v,n.w,Lp(w.L,n.at),w.L.long||w.L.grav?3.4:2.4,1/60,n),t=w.L.guide==="full"||n.s?1:w.L.guide==="short"?.45:.22;Xs.show(e.pts,t,w.L.guide==="full"&&!!e.hit)}function Yb(n){if(w.shot=n,w.state="runup",w.kickT=0,w.rec=[],w.plan=ep(At,Jh(w.L.ball,n,be.foot,w.kickFrom),w.L.ball,n),n.s?(w.left--,w.power=0,Li(jt.Shots[n.s][0]+"!","super")):Li(ME[w.plan.type],"tag"),tm(),w.S=_o(w.L,n),w.ball=w.S.b,w.K=w.S.world.keeper||w.K,w.meet=w.headAt=null,w.L.mate){let e=_o(w.L,n);for(let t=0;t<900&&!e.result&&!e.flags.head;t++)Ns(e,1/240);e.flags.head&&(w.meet=e.time,w.headAt=[...e.b.p])}Gt.tension(),Qn.hint.hidden=!0}function vE(){let n=w.ball;n.v=[...w.shot.v],n.w=[...w.shot.w],n.knuckle=w.shot.knuckle,n.blast=w.shot.blast,n.t=0,xc(w.shot.s),Gt.kick(w.shot.speed/28),w.state="flight",w.flightT=0,w.timeScale=Wp,Ht.clear()}function xE(n){for(kf+=n;kf>=If;){kf-=If,Ns(w.S,If),wE(If);for(let e of w.S.ev.splice(0))_E(e)}}function wE(n){let e=w.ball;fs.set(e.w[0],e.w[1],e.w[2]),e.p[1]<=.11+.005&&fs.add(new L(e.v[2],0,-e.v[0]).multiplyScalar(1/.11));let t=fs.length();t>.01&&(Lb.setFromAxisAngle(fs.multiplyScalar(1/t),t*n),lt.quaternion.premultiply(Lb))}function xc(n){let e=n?jt.Shots[n][2]:null;lt.scale.setScalar(n?1.12:1),e?(Ht.mesh.material.uniforms.color.value.set(e).multiplyScalar(1.7),lt.material.userData.skin.value=0,lt.material.color.set(e).lerp(new _e(16777215),.35)):jb()}function jb(){let n=Aa.Balls||0;lt.material.userData.skin.value=n,lt.material.color.setHex(16777215),Ht.mesh.material.uniforms.color.value.set(jt.Balls[n][2])}function Jb(n,e){let t=qs[n];if(t&&!t.down){let i=Math.hypot(e[0],e[2]);t.down={t:0,x:e[0]/i,z:e[2]/i,s:(n%2?1:-1)*(.5+n*.2)}}}function kb(n,e){let t=n.down;t.t+=e;let i=Math.min(1,t.t/.75),s=1-(1-i)*(1-i),r=n.root;r.rotation.order="YXZ",r.position.x+=t.x*2.6*s-t.z*t.s*s,r.position.z+=t.z*2.6*s+t.x*t.s*s,r.position.y+=Math.sin(Math.PI*i)*.85+.12*i,r.rotation.x=-1.52*Math.min(1,i*1.25),r.rotation.y+=t.s*s*.9}function tm(){let n=ut("#power"),e=jt.Shots.map((t,i)=>i).filter(t=>t&&(Up()||Mr(be,"Shots",t)));if(n.hidden=w.state!=="aim"||w.mode==="cup"||!!w.L.mate||!!w.L.swing||!!w.L.sheet||!!w.L.ring,!n.hidden){if(!e.length){n.innerHTML=w.wall.length>1?Ke("shots",'<i class="orb" style="--c:#ffe23d">\u2726</i><span>Get super shots</span>',"get"):"";return}n.innerHTML="<small>"+(Up()?"TRY ANY":w.left>0?"SUPER SHOT \xB7 "+w.left+" LEFT":"USED THIS ROUND")+"</small><div>"+e.map(t=>Ke("super"+t,'<i class="orb" style="--c:'+jt.Shots[t][2]+'">'+yE[t]+"</i><span>"+jt.Shots[t][0]+"</span>",w.power===t?"on":"",(!Up()&&w.left<=0?"disabled ":"")+'aria-pressed="'+(w.power===t)+'"')).join("")+"</div>"}}function _E(n){switch(n.type){case"bounce":Gt.bounce(Math.min(1,n.speed/6));break;case"wall":Gt.thud(Math.min(1,n.speed/20)),Gt.ooh();break;case"blast":w.wall.forEach((e,t)=>{Math.hypot(e.x-n.who.x,e.z-n.who.z)<.62&&Jb(t,w.shot.v)}),Gt.thud(1),Ws||mc.fire(new L(n.p[0],.6,n.p[2]),70,.3),Ws=.5;break;case"post":case"bar":Gt.post(),Ws=.35;break;case"save":Gt.glove(),Gt.ooh(),Ws=.15;break;case"catch":Gt.glove(),Gt.ooh();break;case"net":Gt.net(),Wt.netHit(n.p,n.v);break;case"goal":Gt.goal(),Wt.cheer.value=1,mc.fire(new L(0,2.5,-1),220);break;case"board":Gt.board();break;case"ring":Gt.star(1),mc.fire(new L(...n.p),60,.3),Di&&(Di.userData.hit=1),Li("Through the hoop!","super");break;case"sheet":Gt.board(),Ii&&(Ii.userData.amp=.55,Ii.userData.p=[n.p[0],n.p[1]],Ii.userData.t=0);break;case"head":Gt.kick(.7),Ht.clear(),Li(n.q>.6?"What a header!":"Header!","super");break}}function EE(){w.state="aim",w.power=w.L.mate||w.L.swing||w.L.sheet||w.L.ring?0:w.want||0,w.want=0,xc(0),ct=null,At.mood=null,ca(),w.ball=Ar(w.L.ball),w.S=null,w.K=dc(w.L),lt.position.set(...w.L.ball),lt.quaternion.identity(),At.root.position.copy(w.kickFrom),At.root.visible=!0,Ht.clear(),Xs.hide(),Wt.cheer.value=0,Qf(!1),nx(),tm(),document.body.dataset.state="play",ex(),w.kick&&w.L.how&&w.L.kind!==w.told&&(w.told=w.L.kind,ko(w.L.how[1])),w.kick||(Gt.whistle(),Gt.intro(w.L.r%6))}function nm(n){requestAnimationFrame(nm);let e=Math.min(.05,(n-qp)/1e3);if(qp=n,w.paused)return;if(Wb(),gt+=e,w.state==="hub"){document.hidden||(Vp.busy()&&Vp.step(),Qp(e));return}if(w.state==="over")return;if(w.state==="dance"){UE(e);return}w.state==="aim"&&Tr.visible&&(Tr.rotation.z=gt),w.state==="aim"&&(Qf(!0),w.paused||(w.clock=(w.clock+e)%(w.wall[0]&&w.wall[0].mv?w.wall[0].mv[2]*8:20))),TE(e);let t=!1;if(w.state==="runup"?(w.kickT=Math.min(Gn,w.kickT+e*(w.kickT>Gn-bE?Wp:1)),Zl(At,w.plan,w.kickT,gt),w.kickT>=Gn&&(t=!0,kf=0,vE())):w.state==="aim"||w.state==="idle"?w.L&&Kh(At,w.kickFrom,w.L.ball,gt,be.foot):w.plan&&w.state!=="replay"&&(w.kickT+=e*(w.state==="flight"||w.state==="result"?w.timeScale:1),Zl(At,w.plan,w.kickT,gt)),w.state==="flight"||w.state==="result"){let a=w.ball,o=a.p[2]<4.5&&a.p[2]>-1.2&&a.v[2]<0&&Math.abs(a.p[0])<3.66+1.5&&a.p[1]<2.44+1&&!w.S.flags.wall,c=Hp(3)&&w.mode!=="cup"&&!w.S.result?.31:w.flightT<.16&&!w.S.result?Wp:o&&!w.S.result?.28:w.S.result&&w.S.result.kind==="goal"&&w.resultT<.6?.45:1;w.timeScale+=(c-w.timeScale)*Math.min(1,e*10);let l=t?0:e*w.timeScale;xE(l),w.flightT+=l;let h=lt.position.clone();lt.position.set(...a.p),Ht.push(lt.position),Kr(Hn,w.K,gt,w.flightT,a,w.S.result&&w.S.result.kind==="goal"),w.K.caught&&lt.position.copy(h).lerp(Hn.ballAt,1-Math.exp(-e*w.timeScale*18)),w.state==="flight"&&w.S.result&&FE(w.S.result),w.state==="result"&&(w.resultT+=e,Ht.fade=Math.max(0,1-w.resultT/2),w.resultT>(w.S.result.kind==="goal"?1.45:1.35)&&(rm(),kE()))}else w.state==="replay"?NE(e):Kr(Hn,w.K||{bx:0,by:0,th:0,z:.45,mode:"ready",crouch:0},gt,w.state==="runup"?w.kickT-Gn:-9,w.ball||w.L&&{p:w.L.ball});let i=w.state==="runup"?Math.min(1,Math.max(0,(w.kickT-Gn+.16)/.16)):w.state==="flight"?Math.max(0,1-w.flightT/.9):0,s=w.state==="flight"||w.state==="result"?w.S.time:-1,r=w.state==="aim"||!w.shot?w.clock||0:w.shot.at?w.shot.at+(w.state==="runup"?w.kickT-Gn:w.S.time):0;if(Di){let a=Di.userData;Di.visible=w.state==="aim"||w.state==="runup"||Dt.position.distanceTo(Di.position)>7,a.hit=Math.max(0,a.hit-e*1.2),a.ring.material.color.setHex(a.hit||w.S&&w.S.flags.ring?8257354:16756767),a.ring.scale.setScalar(1+.12*Math.sin(a.hit*18)*a.hit+(w.state==="aim"?.025*Math.sin(gt*4):0))}hs.visible=!!(w.L&&w.L.mate&&(w.state==="aim"||w.state==="runup")),hs.visible&&(hs.position.set(Vn.root.position.x,2.75+.12*Math.sin(gt*5),Vn.root.position.z),hs.rotation.y=gt*2,hs.children[1].position.y=.03-hs.position.y),Ii&&pv(Ii,e*(w.timeScale||1)),Vn&&w.state!=="replay"&&(ef(Vn,$p(w.L,w.headAt),gt,w.state==="runup"?w.kickT-Gn:s<0?-9:s,w.meet??null,w.state==="flight"&&!w.S.flags.head?w.ball.p:w.S&&w.S.flags.head?[0,0,0]:w.L.ball),$r(Vn,e),ls(Vn,w.S&&w.S.result&&w.S.result.kind==="goal"?1:.3,.05)),qs.forEach((a,o)=>{if(w.state!=="replay"){let c=w.wall[o];if(c&&(c.mv||c.jump)&&!a.down){let l=Wr(c,r,s);a.at[0]=l[0],a.at[1]=l[1],a.up=l[2]}}if(a.thing){a.down&&kb(a,e*(w.timeScale||1));return}$r(a,e),tp(a,...a.at,gt,o,a.down?1:i),a.up&&(a.root.position.y=a.up),a.down&&kb(a,e*(w.timeScale||1))}),$r(At,e),$r(Hn,e),Kb(e),gE(),ct&&(ct.done?(ct.fade-=e*3,ca(Math.max(0,ct.fade)),ct.fade<=0&&(ct=null,ca())):ca()),Wt.cheer.value=Math.max(0,Wt.cheer.value-e*.22),Wt.update(gt,e),mc.update(e*(w.timeScale||1),gt),Ht.update(Dt),Wt.render(sn,Dt)}function Kb(n){let e=1-Math.exp(-n*3);if(w.state==="aim")Qs.lerp(w.aimCam.p,e),Sr.lerp(w.aimCam.look,e);else if(w.state==="runup"){let t=Of(w.L.ball),i=new L(-t.z,0,t.x),s=new L(w.L.ball[0],0,w.L.ball[2]),r=s.clone().addScaledVector(t,-3.75*oi).addScaledVector(i,be.foot*1.72*oi);r.y=oi>1?1.5:1.28;let a=s.clone().addScaledVector(t,.32).addScaledVector(i,-be.foot*.2);a.y=.75;let o=1-Math.exp(-n*2.2);Qs.lerp(r,o),Sr.lerp(a,o)}else if(w.state==="flight"||w.state==="result"){let t=lt.position,i=w.L.mate&&!w.S.flags.head?new L(w.L.mate.x-w.L.ball[0],0,w.L.mate.z-w.L.ball[2]).normalize():Of(w.L.ball),s=new L(t.x,0,t.z).addScaledVector(i,-6.5*oi),r=Math.min(1,Math.hypot(t.x-w.L.ball[0],t.z-w.L.ball[2])/12);s.addScaledVector(new L(-i.z,0,i.x),be.foot*.9*(1-r)),s.y=2.4+t.y*.35,s.z<9*oi&&(s.z=9*oi);let a=w.S.result&&w.S.result.kind==="goal";a&&s.set(t.x*.4+(t.x>0?-2:2),1.9,7.5*oi),Qs.lerp(s,1-Math.exp(-n*(a?1.2:2.2)));let o=t.clone();o.y=Math.max(.8,t.y*.8+.3),a&&o.set(t.x*.6,1.2,-1),Sr.lerp(o,1-Math.exp(-n*5))}else if(w.state==="idle"){let t=gt*.08;Qs.set(Math.sin(t)*22,7+Math.sin(gt*.13)*1.5,14+Math.cos(t)*12),Sr.set(0,1.5,3)}Dt.position.copy(Qs),Ws>0&&(Dt.position.x+=(Math.random()-.5)*Ws*.3,Dt.position.y+=(Math.random()-.5)*Ws*.3,Ws=Math.max(0,Ws-n*1.5)),Dt.lookAt(Sr),w.state==="flight"||w.state==="result"?(fs.copy(At.root.position),fs.y+=1.1,At.root.visible=Dt.position.distanceTo(fs)>2.6):w.state!=="idle"&&(At.root.visible=!0)}function TE(n){Lf||w.state==="idle"||(Np++,n>1/40&&Op++,Np>=120&&(Op>50?As.glow?As.glow=!1:As.ratio>1.05?(As.ratio=Math.max(1,As.ratio-.35),Fi.setPixelRatio(As.ratio),Vf()):(Fi.shadowMap.enabled&&(Fi.shadowMap.enabled=!1,sn.traverse(e=>{e.material&&(e.material.needsUpdate=!0)})),Lf=!0):Lf=!0,Np=0,Op=0))}function Li(n,e){Qn.toast.textContent=n,Qn.toast.className="show "+(e||""),clearTimeout(Ub),Ub=setTimeout(()=>{Qn.toast.className=""},1800)}function ds(n){return`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${PE[n]}"/></svg>`}function Er(n="Journey",e=!0){fc(.45),w.mode="menu",w.state="hub",w.paused=!1,w.plan=null,ct=null,ca(),Xs.hide(),Ht.clear(),Tr.visible=!1,rm(),tx(),Fo.hidden=Wf.hidden=!0,oa.hidden=!1,Bt=n,Nf=0,im=!1,e&&(cn=be.unlocked-1,li=Xi(cn).r),vc()}function vc(){let n=ut("#body")?.scrollTop||0,e=ut("#cats")?.scrollLeft||0,t=ut(".cards"),i=t&&t.dataset.c===qe?t.scrollLeft:0,s=qr(be,cn),r=Xi(cn,be.age,!1,0,0,s),a=be.xp,o=1+Math.floor(a/250),c=be.stars.reduce((f,d)=>f+(d||0),0),l=Bt==="Journey",h=l?'<div class="brand"><small>\u2605 &nbsp; FREE KICK &nbsp; \u2605</small><h1>ROAD TO<br><em>GLORY</em></h1><div class="subtitle">From rookie to football legend</div></div>':`<div class="side"><small>${Bt==="Shop"?"TRY ON":Bt==="Locker"?"MY PLAYER":"WEEKLY"}</small><h2>${Bt}</h2><b>${Bt==="Shop"?qe:be.tag+" #"+be.number}</b></div>${zp("flip","flip")}`;oa.dataset.page=Bt,oa.innerHTML=`<div id="head"><div class="top"><b class="badge">${o}</b><div class="xp"><strong>${be.tag}</strong> <small>${a%250} / 250 XP</small><div><i style="width:${a%250/2.5}%"></i></div></div>${Ke("Shop",gc(be.coins),"wallet")}${zp("settings","settings")}${ci?zp("exit","exit"):""}</div>
 <div id="hero">${h}</div></div>
 <div id="body"><div class="inner">${Co?'<div class="notice">'+Co+"</div>":""}
 ${Io?l?RE(r,c):Bt==="Shop"?BE():Bt==="Locker"?DE(c):IE():"<h2>Academy sync</h2><p>Waiting for your player profile.</p>"+Ke("sync","Try again","primary")}</div></div>
 <nav>${Zb.map(f=>Ke(f,ds(f)+f,f===Bt?"active":"")).join("")}</nav>`,Zp=ut("#hero").getBoundingClientRect(),Kp(Bt==="Shop"&&qe!=="Skills"?{[qe]:Jt}:null),(l?sn:us).add(At.root,lt),(l?sn:us).add(Ht.mesh),Ht.clear(),Hn.root.visible=!1,qs.forEach(f=>f.root.visible=!1);for(let f of[Di,Ii,Vn&&Vn.root,hs])f&&(f.visible=!1);if(l&&(Hf.intensity=.9,Wt.setSky(r.place),Wt.wind(0),ut("#wind").hidden=!0,Wt.crowd.forEach(f=>{f.visible=!0,f.userData.share(1)}),Wt.aimShadow(new L(0,0,16),10)),ut("#cats")){let f=ut("#cats"),d=f.querySelector(".active");f.scrollLeft=e,d&&(d.offsetLeft<f.scrollLeft||d.offsetLeft+d.offsetWidth>f.scrollLeft+f.clientWidth)&&(f.scrollLeft=d.offsetLeft-40)}if(ut(".cards")){let f=ut(".cards"),d=f.querySelector(".on");f.dataset.c=qe,f.scrollLeft=i,d&&(d.offsetLeft<i||d.offsetLeft+d.offsetWidth>i+f.clientWidth)&&(f.scrollLeft=d.offsetLeft-60)}if(!l&&oa.dataset.last===Bt&&(ut("#body").scrollTop=n),oa.dataset.last=Bt,ut("#road .selected")){let f=ut("#road .selected");ut("#road").scrollLeft=f.offsetLeft-ut("#road").clientWidth*.5+f.offsetWidth*.5}if(Ff.length){let f="Coach reward \u2022 "+Ff.join(" + ");Ff=[],Li(f),ko(f)}}function RE(n,e){let t=li?ur[li-1]:0,i=ur[li],s=n.n>be.unlocked;return`<div class="between"><small>YOUR JOURNEY</small><b class="sub"><span class="lit">\u2605</span> ${e} / ${Os*3}</b></div>
 <div class="between regions">${Ke("prev","\u2039","arrow",li?"":"disabled")}<h2>${Ql[li]}</h2>${Ke("next","\u203A","arrow",li<Ql.length-1?"":"disabled")}</div>
 <div id="road">${Array.from({length:i-t},(r,a)=>{let o=a+t+1;return Ke("level"+(o-1),`<b>${o>be.unlocked?ds("lock"):o}</b><div>${qf(be.stars[o-1]||0)}</div>`,(o===n.n?"selected ":"")+(o===i?"final":""),'aria-label="Level '+o+'"')}).join("")}</div>
 <div class="mission"><div class="between"><small>LEVEL ${n.n} &nbsp; / &nbsp; ${Os}</small><b class="sub">${n.ease?"EASIER NOW":n.boss?"BOSS":"3 kicks, 3 spots"}</b></div><h3>${n.title}</h3><p>${n.tip}</p></div>
 ${s?Ke("current","Back to level "+be.unlocked,"primary"):Ke("play",ds("play")+(Xp("career",cn)?" Continue: kick "+(Xp("career",cn).length+1)+" of 3":" Play level "+n.n),"primary")}
 
 <div class="between foot">${Ke("practice","Practice","text")}<span>3 kicks \xB7 2 goals to pass</span>${Ke("help","How to play","text")}</div>
 ${Ke("rush","<b>\u26A1 Wall Rush</b><span>0 \u2192 4 defenders &nbsp; \u203A</span>","rush")}`}function BE(){if(qe==="Skin")return`<div id="cats">${["Skin",...Object.keys(jt).filter(r=>r!=="Skin")].map(r=>Ke("cat"+r,r==="Skin"?"Player":r,r===qe?"active":"")).join("")}</div><div class="between product"><h3>${xr().name}</h3><small>LEVEL ${vp().level}</small></div><p>Your player in every Kickademy 3D game.</p>${rb()}`;let n=jt[qe][Jt],e=Mr(be,qe,Jt),t=r=>qe==="Skills"?!!be.kit["skill"+r]:(be.kit[qe]||0)===r,i=!e&&(n[1]<0||n[1]>be.coins),s=e&&qe==="Shots"?"Yours! Pick it before a kick":e?qe==="Skills"?t(Jt)?"Turn off":"Activate":t(Jt)?"Equipped":"Equip":n[1]<0?"Coach reward":i?"Earn "+(n[1]-be.coins)+" more coins":(qe==="Shots"||qe==="Skills"?"Buy ":"Buy & equip ")+gc(n[1]);return`<div id="cats">${["Skin",...Object.keys(jt).filter(r=>r!=="Skin")].map(r=>Ke("cat"+r,r==="Skin"?"Player":r,r===qe?"active":"")).join("")}</div>
 <div class="between product"><h3>${n[0]}</h3><small class="t${yo(n[1])}">${e?"Yours":Sb[yo(n[1])]}</small></div>
 <p>${n[3]||(qe==="Moves"?"Your celebration after a goal.":qe==="Boots"&&Jt===1?"Also unlock with Shooting 4/5.":"Try it on before you buy.")}</p>
 ${Ke("buy",s,"primary",i||s==="Equipped"||e&&qe==="Shots"?"disabled":"")}${qe==="Shots"&&Jt?Ke("try",ds("play")+" Try it free","trybtn"):""}
 <div class="cards">${jt[qe].map(([r,a],o)=>Ke("pick"+o,`${hE(qe,o)}<b>${r}</b><span>${t(o)?"\u2713 On":Mr(be,qe,o)?"Owned":a<0?"From coach":gc(a)}</span>${Mr(be,qe,o)?"":a>be.coins?"<u>"+ds("lock")+"</u>":""}`,"t"+yo(a)+(o===Jt?" on":""),'aria-pressed="'+(o===Jt)+'"')).join("")}</div>
 <p>Coins come from play. Super shots, boots and skills are off in the Weekly Cup.</p>`}function DE(n){return`<div class="between"><h2>Locker room</h2>${Ke("settings","Edit player","text")}</div>
 <div class="stats"><b>${be.goals}<small>GOALS</small></b><b>${n}<small>STARS</small></b><b>${be.owned.length}<small>UNLOCKS</small></b></div>
 <h3>Best goals</h3>${Po.length?Po.map((e,t)=>Ke("replay"+t,ds("play")+" Level "+(e.L.index+1)+" \xB7 "+e.label+" \xB7 "+e.points,"row")).join(""):"<p>Score a goal to save your first replay on this device.</p>"}
 <h3>Trophy shelf</h3>${ur.map((e,t)=>`<div class="row ${be.stars[e-1]?"gold":""}">${ds("Cup")} ${Ql[t]} <span>${be.stars[e-1]?"Won":"Level "+e}</span></div>`).join("")}
 <p>Perfect rounds \xB7 ${be.stars.filter(e=>e===3).length} gold medals</p>
 <h3>Coach rewards</h3><p>${ci?"Academy grades refresh in the lobby.":Gf?"For players in a Kickademy academy: the coach\u2019s grades unlock these.":"Available through a linked academy profile."}</p>
 ${[["Boots1","Shooting 4 \xB7 Fire Boots"],["Balls6","Control 5 \xB7 Coach Star"],["Kits4","Passing 4 \xB7 Academy kit"],["Skills3","Focus 5 \xB7 Focus mode"],["growth","Improve 3 skills \xB7 300 coins"],["academy","Course complete \xB7 Trophy"]].map(([e,t])=>'<div class="row">'+(be.bonus.includes(e)?"\u2713 ":"\u25CB ")+t+"</div>").join("")}`}function IE(){let n=be.cup.week===Yr()?be.cup:{best:0,age:be.age};return`<small>${n.age} &nbsp; \u2022 &nbsp; NEW ON MONDAYS</small><h2>Weekly Cup</h2><p>Three different kicks. Same conditions for everyone. Your best score counts. No boosts or coins.</p>
 <div class="stats"><b>${n.best}<small>BEST SCORE</small></b>${[0,1,2].map(e=>"<b>"+Xr(Wl(Yr(),e)).wallCount+"<small>WALL "+(e+1)+"</small></b>").join("")}</div>
 ${Ke("cup",ds("play")+" Play cup","primary")}
 <h3>${ci?"Academy standings":"Personal challenge"}</h3>
 ${zb.map((e,t)=>'<div class="row">'+(t+1)+" \xB7 "+e.alias+(e.me?" (you)":"")+"<span>"+e.score+"</span></div>").join("")||"<p>"+(ci?"No entries in your division yet.":Gf?"Beat your own best score every week.":"Link through the academy to compete using a generated player alias.")+"</p>"}`}function Do(n){Fo.hidden=!1,Fo.innerHTML="<article>"+n+"</article>"}function LE(){Do(`<h2>My player</h2><p>Use a nickname. Keep your real name private.</p>
 <label>Shirt name <input id="tag" maxlength="8" value="${be.tag}"></label>
 <label>Number <input id="num" type="number" min="1" max="99" value="${be.number}"></label>
 <label>Age group <select id="age">${so.map(n=>"<option "+(be.age===n?"selected":"")+">"+n+"</option>").join("")}</select></label>
 <label>Kicking foot <select id="foot"><option value="1">Right</option><option value="-1" ${be.foot===-1?"selected":""}>Left</option></select></label>
 <p>Younger groups get extra aiming help. Your first Cup round sets this week's division.</p>
 ${Ke("sound","Sound \xB7 "+(ra?"On":"Off"),"row",'id="sound"')}${Ke("vox","Voices \xB7 "+(Sf()?"On":"Off"),"row")}${Ke("save","Save player","primary")}${Ke("close","Cancel","text")}`)}function Xp(n,e){let t=bc(".round");return t&&t.v===2&&n!=="practice"&&t.mode===n&&t.week===Yr()&&(n==="cup"||t.i===e)&&t.age===be.age&&Array.isArray(t.shots)&&t.shots.length>0&&t.shots.length<3?t.shots:null}function To(n){if(fc(.15),Ro||!Io)return;im=!0,w.mode=n,w.levelIndex=cn,w.kick=w.goals=w.score=w.miss=0,w.shots=[],w.week=Yr(),w.left=Dp(be);let e=Xp(n,cn);if(e)for(let t of e){let i=Mo($b(n,w.week,cn,w.kick,w.miss),t);w.shots.push(t),w.kick++,t[5]&&w.left--,i.goal?(w.goals++,w.score+=i.points,w.miss=0):w.miss++}w.paused=!1,w.plan=null,oa.hidden=Fo.hidden=!0,Wf.hidden=!1,Kp(),sm(),w.kick&&Li("Kick "+(w.kick+1)+" of 3. Your round was kept!"),ko(n==="cup"?"Weekly cup. Three kicks.":w.L.tip),w.told=w.L.kind}function sm(){rm(),w.shot=null,w.S=null,Xb($b(w.mode,w.week,w.levelIndex,w.kick,w.miss)),EE(),Kb(0),Dt.updateMatrixWorld()}function ex(){Qn.hint.hidden=!1,Qn.hint.innerHTML="<b>"+(w.L.boss&&!w.kick?w.L.tip:w.L.how?w.L.how[1]:w.kick?w.miss?"Try a different angle":"Keep it going!":w.L.tip)+"</b><div>Swipe up to shoot \xB7 Curve to bend</div>"}function tx(){Qn.hint.hidden=!0}function nx(){Qn.level.textContent=w.mode==="rush"?"Rush "+(_r.indexOf(w.levelIndex)+1)+"/5":w.mode==="cup"?"Weekly Cup":w.mode==="practice"?"Practice":w.L.boss?"VS "+w.L.boss:"Level "+w.L.n,Qn.balls.innerHTML=qf(w.goals)+" <small>"+w.kick+" / 3</small>",Qn.score.innerHTML=["career","rush"].includes(w.mode)?gc(w.score):w.score+" pts"}function rm(){Qn.big.hidden=!0}function FE(n){w.state="result",w.resultT=0;let e=Mo(w.L,w.shot.a),t=e.goal;w.shots.push(w.shot.a),w.kick++,w.mode!=="practice"&&aa(".round",w.kick<3?{v:2,mode:w.mode,i:w.levelIndex,week:w.week,age:be.age,shots:w.shots}:null),w.didScore=t,At.mood=t?"jump":"sad",ls(Hn,t?0:.9,t?-.25:.1),t?(w.goals++,w.score+=e.points,w.miss=0,Po=[{L:w.L,a:w.shot.a,foot:be.foot,label:e.label,points:e.points},...Po].sort((r,a)=>a.points-r.points).slice(0,5),aa(".clips",Po)):w.miss++;let i=t?e.label+" +"+e.points:SE[n.kind]||"Try again";Qn.big.hidden=!1,Qn.big.innerHTML="<h2>"+(t?"GOAL!":i)+"</h2>"+(t?i:"Next kick, new chance"),t?_f(!0,e.label==="Goal"?xr().name:"","",[w.goals,0]):ko(i),nx()}function kE(){w.didScore?(w.state="dance",w.dt=0,Tr.visible=!1,At.root.visible=!0,Ht.clear()):ix()}function UE(n){w.dt+=n;let e=Math.min(1,w.dt/1.45),t=new L(...w.L.ball);t.y=0,$r(At,n),$l(At,Aa.Moves||0,e,t.x,t.z,0),Dt.position.set(t.x+Math.sin(e*2)*.76,1.14,t.z+Math.max(2.8*oi,2.15/Dt.aspect)),Dt.lookAt(t.x,1.04,t.z),Wt.update(gt,n),Wt.render(sn,Dt),e>=1&&ix()}async function ix(){if(w.kick<3){sm();return}w.state="over",Wf.hidden=!0,im=!1;let n={type:"round",i:w.mode==="cup"?0:w.levelIndex,mode:w.mode,shots:w.shots,week:w.week},e=0,t="";if(w.mode!=="practice"){let l=JSON.parse(JSON.stringify(be));try{e=Fp(l,n).score}catch(f){console.error(f),Er(),Li("That round could not be counted. Please play it again.");return}["career","rush"].includes(w.mode)&&(w.goals===3&&(t+="Hat trick +75 \xB7 "),e-w.score>=500&&(t+=(w.L.boss?"Boss +200 \xB7 ":"")+"Trophy +500")),Do("<h2>Saving round\u2026</h2>");let h=(be.stars[w.levelIndex]||0)>=qi||be.unlocked>w.levelIndex+1,A=qr(be,w.levelIndex);if(w.easeWas=A,!await Uf(n)){Er();return}Gf&&w.mode==="career"&&!h&&be.stars[w.levelIndex]>=qi&&window.parent.postMessage({type:"glory-clear",n:w.levelIndex+1},location.origin)}(w.mode==="career"?w.goals>=qi:w.goals)&&Gt.fanfare();let i=w.mode==="career"&&w.goals>=qi,s=w.mode==="career"&&!i,r=be.unlocked>w.levelIndex+1&&!i&&w.mode==="career",a=3-((be.tries||{})[w.levelIndex]||0),o=s&&(be.stars[w.levelIndex]||0)<qi?qr(be,w.levelIndex)>(w.easeWas||0)?"We made this level a little easier. You can do it!":(w.goals?"So close! One more goal opens the next level.":"Two goals open the next level.")+(a>0?"":" Keep going!"):"";o&&ko(o);let c=w.mode==="rush"?w.goals?w.levelIndex===35?"Wall champion!":"Wall cleared!":"Try again":w.mode==="cup"?"Cup complete":w.mode==="practice"?"Practice complete":i?w.L.n===Os?"Football legend!":w.L.boss?"Boss beaten!":"Level clear!":w.goals?"So close!":"Try again";Do(`<small>${w.L.title}</small><h2>${c}</h2><div class="won">${qf(w.goals)}</div>
 <p>${t}</p>${o?'<p class="note"><b>'+o+"</b></p>":""}<h3>${["career","rush"].includes(w.mode)?gc(e)+" earned \xB7 "+(w.goals*30+10)+" XP":w.score+" points"}</h3>
 ${w.mode==="rush"&&w.goals&&w.levelIndex!==35?Ke("moreRush","Next wall","primary"):""}
 ${(s||!w.goals)&&w.wall.length>1&&!jt.Shots.some((l,h)=>h&&Mr(be,"Shots",h))?Ke("shots","Get a super shot to beat the wall","row"):""}${(i||r)&&w.L.n<Os?Ke("continue","Next level",i?"primary":"row"):""}${Ke("again","Play again",i&&w.L.n<Os||w.mode==="rush"&&w.goals?"row":"primary")}
 ${Ke("return","Back to "+(w.mode==="cup"?"Cup":"journey"),"text")} ${Ke("Shop","Shop","text")} ${Ke("Locker","Locker","text")}`)}function Nb(n,e=0){let t=Po[n],i=[],s=t.L;w.mode="replay",Kp(),Xb({...s}),Tr.visible=!1;let r=Mo(s,t.a,(h,A)=>i.push({p:[...h.p],k:{...A},t:h.t})).shot,a=$d(s.ball,Of(s.ball),t.foot),o=ep(At,Jh(s.ball,r,t.foot,a),s.ball,r),c=null,l=null;if(s.mate){let h=_o(s,r);for(let A=0;A<900&&!h.result&&!h.flags.head;A++)Ns(h,1/240);h.flags.head&&(c=h.time,l=[...h.b.p])}zf={i:n,frames:i,plan:o,angle:e,meet:c,head:l,at:r.at,t:-Gn,blast:r.blast,v:r.v},xc(r.s),w.state="replay",oa.hidden=!0,Wf.hidden=!1,ut("#pauseBtn").hidden=!0,Qn.level.textContent="Replay",Qn.balls.innerHTML=Ke("view",["Behind","Side","Net"][e]+" \u21BB"),Qn.score.innerHTML=Ke("Locker","Done"),ko(t.label+"! What a finish!")}function NE(n){let e=zf;e.t+=n*.52;let t=Math.min(e.frames.length-1,Math.max(0,Math.floor(e.t*60))),i=e.frames[t];Zl(At,e.plan,Gn+e.t,gt),Kr(Hn,i.k,gt,e.t,{p:i.p},e.t>e.frames.length/60-.2);let s=lt.position;s.set(...i.p),lt.rotation.x=-e.t*20,Ht.push(s),qs.forEach((r,a)=>{let o=w.wall[a];if(o&&(o.mv||o.jump)&&!r.down){let c=Wr(o,(e.at||0)+Math.max(0,e.t),e.t);r.at[0]=c[0],r.at[1]=c[1],r.up=c[2]}}),Vn&&ef(Vn,$p(w.L,e.head),gt,e.t,e.meet,e.t<(e.meet??0)?i.p:[0,0,0]),e.blast&&qs.forEach((r,a)=>{!r.down&&Math.hypot(r.at[0]-s.x,r.at[1]-s.z)<.5&&Jb(a,e.v)}),e.angle===0&&Qs.set(s.x+1,2.2,s.z+6*oi),e.angle===1&&Qs.set(s.x+6*oi,1.7,s.z+1),e.angle===2&&Qs.set(-3.2,1.4,-1.75),Sr.copy(s),Sr.y=Math.max(.62,s.y),e.t>e.frames.length/60+.38&&(e.t=-Gn,Ht.clear())}var ci,Gf,Ob,be,Po,ra,la,Io,Ro,zb,Ff,lE,Gp,Co,Bi,ko,Lo,Ib,As,Fi,Wt,sn,Hf,Dt,oi,Bo,Hs,lt,Ht,Xs,mc,Hn,At,pc,Di,Ii,Vn,hs,Tr,us,cE,Hb,Vs,jp,Vb,Qb,kp,AE,Aa,Nf,Vp,Zp,qs,w,fs,Lb,Qs,Sr,wB,uE,$p,ct,ai,If,bE,Wp,kf,Up,So,yE,Ws,ME,SE,qp,gt,Np,Op,Lf,ut,Qn,Ub,oa,Fo,Wf,CE,PE,Ke,zp,qf,gc,Zb,Bt,qe,Jt,cn,li,im,$b,zf,sx=et(()=>{Xt();Nh();Od();mv();Kv();ab();Zh();bp();Mb();Cp();Tb();Bb();ci=window.parent!==window&&window.name?.startsWith("glory/"),Gf=!ci&&window.parent!==window&&!!window.name?.startsWith("play/"),Ob="kickademy.roadToGlory.v1."+(ci||Gf?window.name:"local");be=Object.assign(Rb(),ci?{}:bc(".player")||{}),Po=bc(".clips")||[],ra=bc(".sound")!==!1,la=null,Io=!ci,Ro=!1,zb=[],Ff=[],lE=0,Co="",Bi=bc(".pending");Bp(ra);ko=n=>{let e=n.startsWith("Coach reward")?"You have a reward from your coach!":n.replace(/ [+]\d+$/,"").replace(/^GOAL!/,"Goal!");e.endsWith("! What a finish!")?_f(!0,""):yr("g."+e)&&yf("g."+e,2)};window.addEventListener("message",n=>{!ci||la||n.source!==window.parent||n.origin!==location.origin||n.data!=="glory-connect-v1"||!n.ports[0]||(la=n.ports[0],la.onmessage=e=>Gp?.(e.data),Yp())});setInterval(()=>{ci&&la&&!document.hidden&&w.state==="hub"&&!document.activeElement?.matches("input")&&Yp()},6e4);Lo=document.getElementById("game"),Ib=matchMedia("(pointer: coarse)").matches,As={shadows:!0,shadowSize:Ib?1024:2048,ratio:Math.min(window.devicePixelRatio||1,Ib?1.5:2)},Fi=new vh({canvas:Lo,antialias:!0,powerPreference:"high-performance"});Fi.setPixelRatio(As.ratio);Fi.outputColorSpace=bt;Fi.toneMapping=zr;Fi.shadowMap.enabled=!0;Fi.shadowMap.type=Nr;As.glow=(navigator.deviceMemory||8)>3;Wt=Jv(Fi,As,[["KICKADEMY","#1557d6","#ffffff"],["ROAD TO GLORY","#ffd23f","#10142e"],["PLAY FAIR","#ff5d73","#ffffff"],["TORNADO ACADEMY","#10142e","#c4fa46"]]),sn=Wt.scene,Hf=new Ti(16773604,.5);Hf.position.set(-1,2,4);sn.add(Hf);Dt=new yn(55,1,.1,900),oi=1;Bo=document.getElementById("swipe"),Hs=Bo.getContext("2d");window.addEventListener("resize",()=>{Vf(),w.state==="aim"&&w.L&&Qf(!0)});lt=ff();sn.add(lt);Ht=ob();sn.add(Ht.mesh);Xs=lb();sn.add(Xs.mesh);mc=cb();sn.add(mc.mesh);Hn=Gb(2553240),pc=new Lt;sn.add(pc);Di=null,Ii=null,Vn=null,hs=new Lt;{let n=new xt({color:16769597,toneMapped:!1}),e=new De(new ir(.26,.5,4),n),t=new De(new ul(.55,.72,40),n);e.rotation.x=Math.PI,t.rotation.x=-Math.PI/2,hs.add(e,t)}hs.visible=!1;sn.add(hs);Tr=new De(new Hi(.57,.055,8,48),new xt({color:16768566,toneMapped:!1}));sn.add(Tr);us=new Si,cE=new yn(35,1,.1,45);us.background=new _e(1121851);Hb=new Ts(15268607,8559317,1.7);us.add(Hb);Vs=new De(new Ft(1,1),new _t({transparent:!0,depthWrite:!1,uniforms:{c:{value:new _e(3108822)},t:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 c;uniform float t;void main(){float r=length(u),a=atan(u.y,u.x);float ray=.5+.5*sin(a*9.+t*.5);float k=smoothstep(1.,.05,r);gl_FragColor=vec4(c*(1.1+.5*ray*k)+vec3(.35)*smoothstep(.45,.0,r),k*(.62+.22*ray));}"}));Vs.position.z=-.8;Vs.visible=!1;us.add(Vs);jp=new Ti(16774373,2.1);jp.position.set(2,3,4);us.add(jp);Vb=new Ti(4063231,2);Vb.position.set(-2,1,-3);us.add(Vb);Eo(0,-.05,0,18,.1,10,2176352);for(let n=-5;n<=5;n++){Eo(n*1.46,1,-1.62,1.44,5,.14,1255763),Eo(n*1.46+.72,1,-1.32,.05,5,.57,528164),Eo(n*1.46+.72,1,-1.02,.018,5,.02,5758971,!0);for(let e=0;e<4;e++)Eo(n*1.46,1.98+e*.052,-1.54,.62,.015,.05,529190);if(n)for(let e of[.25,1.16,2.08])Eo(n*1.46,e,-1.22,1.4,.06,.64,3490661)}Qb=[];for(let n=0;n<6;n++){let e=new Lt,t=new qt({color:16758292,roughness:.32,metalness:.24});for(let[i,s,r,a]of[[.17,.08,.24,.29],[.036,.05,.14,.12],[.13,.145,.05,.035],[.18,.17,.03,.42]]){let o=new De(new ti(i,s,r,20),t);o.position.y=a,e.add(o)}for(let i of[-.16,.16]){let s=new De(new Hi(.085,.014,6,18),t);s.position.set(i,.31,0),e.add(s)}e.position.set((n%2?1:-1)*(n<4?1.14:1.77),n<2?.28:1.19,-1.08),us.add(e),Qb.push(e)}kp=new L,AE=[0,0,4],Aa={},Nf=0;Vp=Eb(Fi,Jp);qs=[],w={mode:"menu",state:"idle",L:null,kick:0,goals:0,score:0,streak:0,streakSeed:1,ball:null,shot:null,S:null,K:null,wall:[],pending:null,kickT:-1,resultT:0,timeScale:1,slow:!1,rec:[],lastGoal:null,best:0},fs=new L,Lb=new kn,Qs=new L,Sr=new L,wB=new L(0,1.2,0);uE=mo,$p=(n,e)=>{let t=Math.sign(n.ball[0])||1;return{x:n.mate.x-t*1.1,z:n.mate.z+.9,hx:e?e[0]:n.mate.x,hz:e?e[2]:n.mate.z}};ct=null,ai=(n,e,t)=>Math.max(e,Math.min(t,n));Lo.addEventListener("pointerdown",n=>{Tf(),!(w.state!=="aim"||w.paused||ct&&!ct.done)&&(ct={id:n.pointerId,pts:[{x:n.clientX,y:n.clientY,t:performance.now()}]},Lo.setPointerCapture(n.pointerId),tx())});Lo.addEventListener("pointermove",n=>{if(!ct||n.pointerId!==ct.id)return;let e=n.getCoalescedEvents?n.getCoalescedEvents():[n];for(let t of e.length?e:[n])ct.pts.push({x:t.clientX,y:t.clientY,t:t.timeStamp||performance.now()});ct.dirty=!0});Lo.addEventListener("pointerup",mE);Lo.addEventListener("pointercancel",n=>{ct&&n.pointerId===ct.id&&(ct=null,Xs.hide(),ca())});If=1/240,bE=.17,Wp=.3,kf=0;Up=()=>w.mode==="practice";So=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+n+'"/></svg>',yE=["",So("M5 21C3 12 9 4 19 4m-5-2 5 2-3 5"),So("M13 2L5 14h6l-1 8 9-13h-6z"),So("M3 19C6 4 14 3 17 15m-4-2 4 4 3-5"),So("M6 21V10a6 6 0 0112 0v11l-3-2-3 2-3-2zM10 10v1m4-1v1"),So("M3 5h7v5H3zM14 5h7v5h-7zM3 14h5l2 3-2 3H3zM21 14h-4l-2 3 2 3h4z"),So("M4 18L3 7l5 4 4-7 4 7 5-4-1 11z")],Ws=0;ME={inside:"Inside of the foot",outside:"Outside of the foot",laces:"Laces",dip:"Dipping shot",knuckle:"Knuckleball"},SE={goal:"GOAL!",save:"Saved!",wall:"Hit the wall",post:"Off the post!",over:"Over the bar",wide:"Wide",short:"Too soft",sheet:"Hit the sheet",noring:"Through the hoop first!"};qp=performance.now(),gt=0,Np=0,Op=0,Lf=!1;ut=n=>document.querySelector(n),Qn={level:ut("#hudLevel"),balls:ut("#hudBalls"),score:ut("#hudScore"),hint:ut("#hint"),big:ut("#big"),toast:ut("#toast")},Ub=0;oa=ut("#hub"),Fo=ut("#overlay"),Wf=ut("#hud"),CE='<i class="coin">\u2605</i>',PE={Journey:"M4 20V4l6-2 5 3 6-2v16l-6 2-5-3-6 2M10 2v16m5-13v16",Shop:"M4 7h16l1 14H3L4 7zm4 3V6a4 4 0 018 0v4",Locker:"M8 3L2 6l2 6 3-1v10h10V11l3 1 2-6-6-3a4 4 0 01-8 0z",Cup:"M7 3h10v6c0 8-10 8-10 0zM7 5H3q0 6 5 6m9-6h4q0 6-5 6m-4 4v5m-5 1h10",settings:"M3 7h5m4 0h9M3 17h10m4 0h4M8 5h4v4H8zm5 10h4v4h-4z",flip:"M3 10c2-6 15-6 18 0M3 6v4h4m14 4c-2 6-15 6-18 0m14 0h4v4",exit:"M15 4H4v16h11M9 12h13m-5-5 5 5-5 5",play:"M7 4v16l13-8z",pause:"M8 5v14M16 5v14",lock:"M6 10h12v11H6zM8 10V7a4 4 0 018 0v3"};Ke=(n,e,t="",i="")=>`<button type="button" class="${t}" data-do="${n}" ${i}>${e}</button>`,zp=(n,e)=>Ke(n,ds(e),"icon",'aria-label="'+e+'"'),qf=n=>[1,2,3].map(e=>'<span class="'+(e<=n?"lit":"dim")+'">\u2605</span>').join(""),gc=n=>CE+" "+n,Zb=["Journey","Shop","Locker","Cup"],Bt=location.hash==="#shop"?"Shop":"Journey",qe="Shots",Jt=1,cn=be.unlocked-1,li=Xi(cn).r,im=!1;window.addEventListener("resize",()=>{w.state==="hub"&&ut("#hero")&&(Zp=ut("#hero").getBoundingClientRect())});document.addEventListener("click",n=>{let e=n.target.closest("[data-hero]");e&&(nb(e.dataset.hero),Tf(),Gt.click(),vc())});$b=(n,e,t,i,s)=>n==="cup"?Xr(Wl(e,i),be.age,!0,s):n==="rush"?Xr(t,be.age,!1,s):Xi(t,be.age,!1,s,i,qr(be,t));document.addEventListener("click",async n=>{let e=n.target.closest("button[data-do]");if(!e||e.disabled)return;let t=e.dataset.do;if(Tf(),Gt.click(),t==="exit"){la?.postMessage({type:"close"});return}if(Ro){Li("Saving\u2026");return}if(t==="sync"){Yp();return}if(Io){if(Zb.includes(t)){ut("#pauseBtn").hidden=!1,Er(t);return}if(t==="settings"){LE();return}if(t==="vox"){Tp(!Sf()),e.innerText="Voices \xB7 "+(Sf()?"On":"Off");return}if(t==="sound"){ra=!ra,Bp(ra),aa(".sound",ra),e.innerText="Sound \xB7 "+(ra?"On":"Off");return}if(t==="save"){let i=ut("#tag").value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8),s=+ut("#num").value;if(!i||!Number.isInteger(s)||s<1||s>99){Li("Use A\u2013Z and a number from 1 to 99");return}await Uf({type:"profile",age:ut("#age").value,foot:+ut("#foot").value,tag:i,number:s}),Fo.hidden=!0,vc();return}if(t==="help"){Do('<h2>How to play</h2><p>Swipe up from the ball. A longer swipe goes higher. Swipe faster for power. Draw a curve to bend the ball.</p><p>Finish all three kicks to bank coins. Every kick is from a new place. Two goals open the next level. If it does not work after three tries, the level gets easier. Three goals earn a 75-coin bonus.</p><div class="row">Goal 20 \xB7 Corner 35 \xB7 Curl 40 \xB7 Over the wall 50</div><p>Practice any level for free. Practice scores stay out of your wallet.</p>'+Ke("close","Got it","primary"));return}if(t==="pause"){w.paused=!0,ct=null,Xs.hide(),ca(),Do("<h2>Time out</h2><p>Your kicks are kept. You can finish this round later.</p>"+Ke("close","Resume","primary")+Ke("return","Leave round","text"));return}if(t==="close"){Fo.hidden=!0,w.paused=!1;return}if(t==="return"){Er(w.mode==="cup"?"Cup":"Journey");return}if(t==="again"){To(w.mode);return}if(t==="continue"){cn++,li=Xi(cn).r,To("career");return}if(t==="rush"){let i=be.rush||0,s=be.walls||[],r=["No wall","1 defender","2 defenders","3 defenders","4 defenders"];Do("<small>WALL RUSH</small><h2>"+(i>=5?"All five walls beaten!":"Beat the wall")+"</h2><p>"+(i?"Every wall you reached stays open. Play any of them again for more coins.":"Three kicks at each wall. Score once and the next wall opens, for good.")+'</p><div class="walls">'+_r.map((a,o)=>Ke("wall"+o,"<b>"+(o>i?ds("lock"):o+1)+"</b><span>"+r[o]+"</span><em>"+(o>i?"Locked":qf(s[o]||(o<i?1:0)))+"</em>",o===i?"now":o<i?"cleared":"",o>i?"disabled":"")).join("")+"</div>"+Ke("wall"+Math.min(4,i),i>=5?"Play the hardest wall":i?"Go on: wall "+(i+1):"Start","primary")+Ke("close","Back","text"));return}if(t==="moreRush"||/^wall\d$/.test(t)){cn=_r[t==="moreRush"?_r.indexOf(w.levelIndex)+1:+t.slice(4)],li=Xi(cn).r,To("rush");return}if(t.startsWith("super")){let i=+t.slice(5);if(w.state!=="aim")return;w.power=w.power===i?0:i,xc(w.power),tm(),w.power&&Li(jt.Shots[i][3]);return}if(t==="shots"){qe="Shots",Jt=1,Er("Shop");return}if(t==="try"){w.want=Jt,cn=30,To("practice");return}if(t==="play"||t==="practice"||t==="cup"){To(t==="play"?"career":t);return}if(t==="flip"){Nf=Nf?0:Math.PI;return}if(t==="current"){Er();return}if((t==="prev"||t==="next")&&(li+=t==="prev"?-1:1,cn=li?ur[li-1]:0),t.startsWith("level")&&(cn=+t.slice(5)),t.startsWith("cat")&&(qe=t.slice(3),Jt=qe==="Skills"?0:1),t.startsWith("pick")&&(Jt=+t.slice(4)),t==="buy"&&await Uf({type:"item",c:qe,i:Jt})&&(Gt.star(1),Li(qe==="Shots"?jt.Shots[Jt][0]+" is yours!":qe==="Skills"?"Skill updated":"Equipped!")),t.startsWith("replay")){Nb(+t.slice(6));return}if(t==="view"){Nb(zf.i,(zf.angle+1)%3);return}vc()}});Vf();Er(Bt);requestAnimationFrame(nm);location.hash==="#test"&&(window.__glory={simulate:Mo,begin:To,setup:sm,shotFromSwipe:em,resize:Vf,set selected(n){cn=n,li=Xi(Math.min(99,n)).r},still(n){As.still=n},G:w,W:Wt,ball:lt,camera:Dt,scene:sn,renderer:Fi,home:Er,frame:n=>{qp=performance.now()-n*1e3,nm(performance.now())},get kicker(){return At},get keeper(){return Hn},keeperPose:Kr,time:()=>gt,get wall(){return qs},P:Uh,intent:Df,startKick:Yb,planKick:Jh,pose:(n,e)=>Zl(At,n,Gn+e),from:()=>w.kickFrom,get plan(){return w.plan}})});Ed();function kg(n){let e=[],t=i=>{i.ports&&i.ports[0]&&e.push(i)};return window.addEventListener("message",t),Promise.all([fetch("../street-3v3/people.bin?v=1").then(i=>{if(!i.ok)throw Error("model");return i.arrayBuffer()}),document.fonts?document.fonts.load('400 40px "Lilita"').catch(()=>0):0]).then(async([i])=>{await Dg(i),await n(),window.removeEventListener("message",t);for(let s of e)window.dispatchEvent(new MessageEvent("message",{data:s.data,origin:s.origin,source:s.source,ports:[...s.ports]}))})}kg(()=>Promise.resolve().then(()=>(sx(),OE))).catch(()=>{document.querySelector("#hub").textContent="The game could not load. Check the connection and open it again."});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
