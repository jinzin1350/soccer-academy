(()=>{var uv=Object.defineProperty;var At=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var np=(n,e)=>{for(var t in e)uv(n,t,{get:e[t],enumerable:!0})};function fv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function dv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ma(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gm(){let n=Ma("canvas");return n.style.display="block",n}function ba(...n){let e="THREE."+n.shift();co?co("log",e,...n):console.log(e,...n)}function vm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Le(...n){n=vm(n);let e="THREE."+n.shift();if(co)co("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ne(...n){n=vm(n);let e="THREE."+n.shift();if(co)co("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ga(...n){let e=n.join(" ");e in ip||(ip[e]=!0,Le(...n))}function xm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function vs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Zu(n,e){return(n%e+e)%e}function pv(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function mv(n,e,t){return n!==e?(t-n)/(e-n):0}function xa(n,e,t){return(1-t)*n+t*e}function gv(n,e,t,i){return xa(n,e,1-Math.exp(-t*i))}function vv(n,e=1){return e-Math.abs(Zu(n,e*2)-e)}function xv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function yv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function _v(n,e){return n+Math.floor(Math.random()*(e-n+1))}function wv(n,e){return n+Math.random()*(e-n)}function Mv(n){return n*(.5-Math.random())}function bv(n){n!==void 0&&(sp=n);let e=sp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sv(n){return n*va}function Ev(n){return n*Ao}function Tv(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Cv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ju(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Pv(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),A=r((e-i)/2),u=o((e-i)/2),f=r((i-e)/2),d=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*A,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*A,a*c);break;case"ZXZ":n.set(l*A,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*d,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*d,a*c);break;case"ZYZ":n.set(l*d,l*f,a*h,a*c);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function RA(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $u(n,e){if(e.constructor===Float32Array)return n;let t=RA(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ef(n,e){if(e.constructor===Float32Array)return n;let t=RA(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function Bv(){let n={enabled:!0,workingColorSpace:_a,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===at&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===at&&(s.r=oo(s.r),s.g=oo(s.g),s.b=oo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_a]:{primaries:e,whitePoint:i,transfer:wa,toXYZ:op,fromXYZ:ap,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:i,transfer:at,toXYZ:op,fromXYZ:ap,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),n}function ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function oo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function ru(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ec.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}function lu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function mu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){mr.fromArray(n,r);let a=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),l=e.dot(mr),c=t.dot(mr),h=i.dot(mr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function gp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=vs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function $l(n,e,t,i,s,r){to.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ua.x=r*to.x-s*to.y,ua.y=s*to.x+r*to.y):ua.copy(to),n.copy(e),n.x+=ua.x,n.y+=ua.y,n.applyMatrix4(wm)}function Xv(n,e,t,i,s,r,o,a){let l;if(e.side===pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Js,a),l===null)return null;ac.copy(a),ac.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ac);return c<t.near||c>t.far?null:{distance:c,point:ac.clone(),object:n}}function lc(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ic),n.getVertexPosition(l,sc),n.getVertexPosition(c,rc);let h=Xv(n,e,t,i,ic,sc,rc,wp);if(h){let A=new U;as.getBarycoord(wp,ic,sc,rc,A),s&&(h.uv=as.getInterpolatedAttribute(s,a,l,c,A,new Ce)),r&&(h.uv1=as.getInterpolatedAttribute(r,a,l,c,A,new Ce)),o&&(h.normal=as.getInterpolatedAttribute(o,a,l,c,A,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new U,materialIndex:0};as.getNormal(ic,sc,rc,u.normal),h.face=u,h.barycoord=A}return h}function Er(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Rp(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Rp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function In(n){let e={};for(let t=0;t<n.length;t++){let i=Er(n[t]);for(let s in i)e[s]=i[s]}return e}function Rp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Zv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}function io(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function uc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Mm(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function ex(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function tx(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Mm(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=ex(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function Ip(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Dp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function nx(){this._document.hidden===!1&&this.reset()}function rf(n,e,t,i){let s=hx(i);switch(t){case Qu:return n*e;case Zc:return n*e/s.components*s.byteLength;case jc:return n*e/s.components*s.byteLength;case Ks:return n*e*2/s.components*s.byteLength;case $c:return n*e*2/s.components*s.byteLength;case Wu:return n*e*3/s.components*s.byteLength;case pi:return n*e*4/s.components*s.byteLength;case eA:return n*e*4/s.components*s.byteLength;case Za:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $a:case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nA:case sA:return Math.max(n,16)*Math.max(e,8)/4;case tA:case iA:return Math.max(n,8)*Math.max(e,8)/2;case rA:case oA:case lA:case cA:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case aA:case tl:case AA:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hA:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uA:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fA:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case dA:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case pA:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case mA:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case gA:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case vA:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case xA:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case yA:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case _A:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wA:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case MA:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bA:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case SA:case EA:case TA:return Math.ceil(n/4)*Math.ceil(e/4)*16;case CA:case PA:return Math.ceil(n/4)*Math.ceil(e/4)*8;case nl:case BA:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hx(n){switch(n){case Qn:case zu:return{byteLength:1,components:1};case bo:case Hu:case nn:return{byteLength:2,components:1};case Jc:case Kc:return{byteLength:2,components:4};case Di:case qc:case ri:return{byteLength:4,components:1};case Gu:case Vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Op,Lu,kp,_r,zp,_o,Js,pn,mn,ds,wo,ps,Fu,Uu,Hp,wr,Gp,Vp,Qp,Wp,Xp,Yp,qp,Jp,Nu,Ou,Kp,Zp,jp,$p,em,tm,nm,im,sm,gc,vc,xc,ao,yc,_c,wc,Mc,Va,rm,om,Vi,Qa,Wa,Xa,Ya,qa,Ja,Mr,Eu,am,ku,br,Mo,Wc,Xc,Vs,zi,bc,fn,lm,Ka,kn,Yc,si,Qn,zu,Hu,bo,qc,Di,ri,nn,Jc,Kc,Sr,Gu,Vu,Qu,Wu,pi,cs,ms,Zc,jc,Ks,$c,eA,Za,ja,$a,el,tA,nA,iA,sA,rA,oA,aA,lA,cA,tl,AA,hA,uA,fA,dA,pA,mA,gA,vA,xA,yA,_A,wA,MA,bA,SA,EA,TA,CA,PA,nl,BA,ya,Sc,pc,Tu,Cu,Pu,Bu,cm,So,Am,gs,en,_a,wa,at,mc,hm,um,fm,dm,Xu,pm,mm,Yu,qu,Ju,Ku,fi,lo,ip,co,ym,Hi,Cn,sp,va,Ao,IA,of,Ce,Rn,af,U,iu,rp,lf,ze,su,op,ap,Ze,Gr,Ec,Rv,ho,Iv,ou,xn,cf,pt,Tc,Ot,Sa,Cc,Qc,ke,Vr,Mi,Dv,Lv,Os,Ql,jn,lp,cp,ei,Ea,Fv,Ap,Qr,ns,Wl,aa,Uv,Nv,hp,fp,dp,pp,Ov,Wr,au,Yt,Bn,kv,uo,_m,ks,Xl,le,Pn,Ta,Ti,bi,is,cu,ss,Xr,Yr,mp,Au,hu,uu,fu,du,pu,as,Ci,rs,Si,Yl,qr,Jr,Kr,zs,Hs,pr,la,ql,Jl,mr,Xt,Kl,zv,tt,Ca,Pa,gt,Hv,ca,gu,ti,Gv,ui,vu,Zr,$n,Aa,hn,Ct,xr,On,Qs,xu,Vv,Qv,Ei,Wv,Pi,yr,jr,ha,$r,eo,to,ua,wm,Zl,fa,jl,vp,yu,xp,fo,os,_u,ec,tc,Ba,dn,yp,gr,nc,_p,ic,sc,rc,wu,oc,wp,ac,Oe,da,Mp,bp,Yv,Sp,cc,Mu,Ep,bu,Ra,po,mo,Tp,qv,Ia,Bi,no,Cp,Ac,Pp,Jv,pa,ma,go,vr,Kv,hc,Ws,Bp,Pc,Da,Gi,As,La,Fa,yn,Ua,Ri,tn,hs,vo,Li,jv,$v,xt,xo,Ii,Na,ni,Bc,Rc,Xs,Ic,Dc,Lc,Fc,ii,Ys,Uc,Nc,Oc,Oa,qs,kc,zc,bm,Hc,ka,us,Su,Lp,Fp,Gc,fc,dc,ki,za,Gs,Up,Np,un,fs,Ru,di,Ha,so,ro,yo,Vc,Ga,nf,ix,sf,sx,rx,ox,ax,lx,cx,Ax,Iu,Tt,dS,Af,Du,hf=At(()=>{Op=0,Lu=1,kp=2,_r=1,zp=2,_o=3,Js=0,pn=1,mn=2,ds=0,wo=1,ps=2,Fu=3,Uu=4,Hp=5,wr=100,Gp=101,Vp=102,Qp=103,Wp=104,Xp=200,Yp=201,qp=202,Jp=203,Nu=204,Ou=205,Kp=206,Zp=207,jp=208,$p=209,em=210,tm=211,nm=212,im=213,sm=214,gc=0,vc=1,xc=2,ao=3,yc=4,_c=5,wc=6,Mc=7,Va=0,rm=1,om=2,Vi=0,Qa=1,Wa=2,Xa=3,Ya=4,qa=5,Ja=6,Mr=7,Eu="attached",am="detached",ku=300,br=301,Mo=302,Wc=303,Xc=304,Vs=1e3,zi=1001,bc=1002,fn=1003,lm=1004,Ka=1005,kn=1006,Yc=1007,si=1008,Qn=1009,zu=1010,Hu=1011,bo=1012,qc=1013,Di=1014,ri=1015,nn=1016,Jc=1017,Kc=1018,Sr=1020,Gu=35902,Vu=35899,Qu=1021,Wu=1022,pi=1023,cs=1026,ms=1027,Zc=1028,jc=1029,Ks=1030,$c=1031,eA=1033,Za=33776,ja=33777,$a=33778,el=33779,tA=35840,nA=35841,iA=35842,sA=35843,rA=36196,oA=37492,aA=37496,lA=37488,cA=37489,tl=37490,AA=37491,hA=37808,uA=37809,fA=37810,dA=37811,pA=37812,mA=37813,gA=37814,vA=37815,xA=37816,yA=37817,_A=37818,wA=37819,MA=37820,bA=37821,SA=36492,EA=36494,TA=36495,CA=36283,PA=36284,nl=36285,BA=36286,ya=2300,Sc=2301,pc=2302,Tu=2303,Cu=2400,Pu=2401,Bu=2402,cm=3200,So=0,Am=1,gs="",en="srgb",_a="srgb-linear",wa="linear",at="srgb",mc=7680,hm=519,um=512,fm=513,dm=514,Xu=515,pm=516,mm=517,Yu=518,qu=519,Ju=35044,Ku="300 es",fi=2e3,lo=2001;ip={},co=null;ym={[gc]:gc,[xc]:wc,[yc]:yc,[ao]:_c,[vc]:vc,[wc]:xc,[Mc]:Mc,[_c]:ao},Hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sp=1234567,va=Math.PI/180,Ao=180/Math.PI;IA={DEG2RAD:va,RAD2DEG:Ao,generateUUID:vs,clamp:et,euclideanModulo:Zu,mapLinear:pv,inverseLerp:mv,lerp:xa,damp:gv,pingpong:vv,smoothstep:xv,smootherstep:yv,randInt:_v,randFloat:wv,randFloatSpread:Mv,seededRandom:bv,degToRad:Sv,radToDeg:Ev,isPowerOfTwo:Tv,ceilPowerOfTwo:Cv,floorPowerOfTwo:ju,setQuaternionFromProperEuler:Pv,normalize:ef,denormalize:$u},of=class of{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};of.prototype.isVector2=!0;Ce=of,Rn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],A=i[s+3],u=r[o+0],f=r[o+1],d=r[o+2],v=r[o+3];if(A!==v||l!==u||c!==f||h!==d){let m=l*u+c*f+h*d+A*v;m<0&&(u=-u,f=-f,d=-d,v=-v,m=-m);let p=1-a;if(m<.9995){let w=Math.acos(m),C=Math.sin(w);p=Math.sin(p*w)/C,a=Math.sin(a*w)/C,l=l*p+u*a,c=c*p+f*a,h=h*p+d*a,A=A*p+v*a}else{l=l*p+u*a,c=c*p+f*a,h=h*p+d*a,A=A*p+v*a;let w=1/Math.sqrt(l*l+c*c+h*h+A*A);l*=w,c*=w,h*=w,A*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=A}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],A=r[o],u=r[o+1],f=r[o+2],d=r[o+3];return e[t]=a*d+h*A+l*f-c*u,e[t+1]=l*d+h*u+c*A-a*f,e[t+2]=c*d+h*f+a*u-l*A,e[t+3]=h*d-a*A-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),A=a(r/2),u=l(i/2),f=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=u*h*A+c*f*d,this._y=c*f*A-u*h*d,this._z=c*h*d+u*f*A,this._w=c*h*A-u*f*d;break;case"YXZ":this._x=u*h*A+c*f*d,this._y=c*f*A-u*h*d,this._z=c*h*d-u*f*A,this._w=c*h*A+u*f*d;break;case"ZXY":this._x=u*h*A-c*f*d,this._y=c*f*A+u*h*d,this._z=c*h*d+u*f*A,this._w=c*h*A-u*f*d;break;case"ZYX":this._x=u*h*A-c*f*d,this._y=c*f*A+u*h*d,this._z=c*h*d-u*f*A,this._w=c*h*A+u*f*d;break;case"YZX":this._x=u*h*A+c*f*d,this._y=c*f*A+u*h*d,this._z=c*h*d-u*f*A,this._w=c*h*A-u*f*d;break;case"XZY":this._x=u*h*A-c*f*d,this._y=c*f*A-u*h*d,this._z=c*h*d+u*f*A,this._w=c*h*A+u*f*d;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],A=t[10],u=i+a+A;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>A){let f=2*Math.sqrt(1+i-a-A);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>A){let f=2*Math.sqrt(1+a-i-A);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+A-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},af=class af{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),A=2*(r*i-o*t);return this.x=t+l*c+o*A-a*h,this.y=i+l*h+a*c-r*A,this.z=s+l*A+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return iu.copy(this).projectOnVector(e),this.sub(iu)}reflect(e){return this.sub(iu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};af.prototype.isVector3=!0;U=af,iu=new U,rp=new Rn,lf=class lf{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],A=i[7],u=i[2],f=i[5],d=i[8],v=s[0],m=s[3],p=s[6],w=s[1],C=s[4],b=s[7],I=s[2],T=s[5],g=s[8];return r[0]=o*v+a*w+l*I,r[3]=o*m+a*C+l*T,r[6]=o*p+a*b+l*g,r[1]=c*v+h*w+A*I,r[4]=c*m+h*C+A*T,r[7]=c*p+h*b+A*g,r[2]=u*v+f*w+d*I,r[5]=u*m+f*C+d*T,r[8]=u*p+f*b+d*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],A=h*o-a*c,u=a*l-h*r,f=c*r-o*l,d=t*A+i*u+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return e[0]=A*v,e[1]=(s*c-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ga("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(su.makeScale(e,t)),this}rotate(e){return ga("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(su.makeRotation(-e)),this}translate(e,t){return ga("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};lf.prototype.isMatrix3=!0;ze=lf,su=new ze,op=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ap=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ze=Bv();Ec=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gr===void 0&&(Gr=Ma("canvas")),Gr.width=e.width,Gr.height=e.height;let s=Gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Gr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ma("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ls(t[i]/255)*255):t[i]=ls(t[i]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rv=0,ho=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=vs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ru(s[o].image)):r.push(ru(s[o]))}else r=ru(s);i.url=r}return t||(e.images[this.uuid]=i),i}};Iv=0,ou=new U,xn=class n extends Hi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=zi,s=zi,r=kn,o=si,a=pi,l=Qn,c=n.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=vs(),this.name="",this.source=new ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ou).x}get height(){return this.source.getSize(ou).y}get depth(){return this.source.getSize(ou).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ku)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vs:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case bc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vs:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case bc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=ku;xn.DEFAULT_ANISOTROPY=1;cf=class cf{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],A=l[8],u=l[1],f=l[5],d=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(A-v)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(A+v)<.1&&Math.abs(d+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,b=(f+1)/2,I=(p+1)/2,T=(h+u)/4,g=(A+v)/4,x=(d+m)/4;return C>b&&C>I?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=T/i,r=g/i):b>I?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=T/s,r=x/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=g/r,s=x/r),this.set(i,s,r,t),this}let w=Math.sqrt((m-d)*(m-d)+(A-v)*(A-v)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-d)/w,this.y=(A-v)/w,this.z=(u-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};cf.prototype.isVector4=!0;pt=cf,Tc=class extends Hi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ho(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ot=class extends Tc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Sa=class extends xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Cc=class extends xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Qc=class Qc{constructor(e,t,i,s,r,o,a,l,c,h,A,u,f,d,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,A,u,f,d,v,m)}set(e,t,i,s,r,o,a,l,c,h,A,u,f,d,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=A,p[14]=u,p[3]=f,p[7]=d,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Vr.setFromMatrixColumn(e,0).length(),r=1/Vr.setFromMatrixColumn(e,1).length(),o=1/Vr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),A=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*A,d=a*h,v=a*A;t[0]=l*h,t[4]=-l*A,t[8]=c,t[1]=f+d*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=d+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*A,d=c*h,v=c*A;t[0]=u+v*a,t[4]=d*a-f,t[8]=o*c,t[1]=o*A,t[5]=o*h,t[9]=-a,t[2]=f*a-d,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*A,d=c*h,v=c*A;t[0]=u-v*a,t[4]=-o*A,t[8]=d+f*a,t[1]=f+d*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*A,d=a*h,v=a*A;t[0]=l*h,t[4]=d*c-f,t[8]=u*c+v,t[1]=l*A,t[5]=v*c+u,t[9]=f*c-d,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,d=a*l,v=a*c;t[0]=l*h,t[4]=v-u*A,t[8]=d*A+f,t[1]=A,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*A+d,t[10]=u-v*A}else if(e.order==="XZY"){let u=o*l,f=o*c,d=a*l,v=a*c;t[0]=l*h,t[4]=-A,t[8]=c*h,t[1]=u*A+v,t[5]=o*h,t[9]=f*A-d,t[2]=d*A-f,t[6]=a*h,t[10]=v*A+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dv,e,Lv)}lookAt(e,t,i){let s=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Os.crossVectors(i,jn),Os.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Os.crossVectors(i,jn)),Os.normalize(),Ql.crossVectors(jn,Os),s[0]=Os.x,s[4]=Ql.x,s[8]=jn.x,s[1]=Os.y,s[5]=Ql.y,s[9]=jn.y,s[2]=Os.z,s[6]=Ql.z,s[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],A=i[5],u=i[9],f=i[13],d=i[2],v=i[6],m=i[10],p=i[14],w=i[3],C=i[7],b=i[11],I=i[15],T=s[0],g=s[4],x=s[8],L=s[12],y=s[1],P=s[5],B=s[9],F=s[13],R=s[2],O=s[6],G=s[10],H=s[14],te=s[3],X=s[7],$=s[11],ie=s[15];return r[0]=o*T+a*y+l*R+c*te,r[4]=o*g+a*P+l*O+c*X,r[8]=o*x+a*B+l*G+c*$,r[12]=o*L+a*F+l*H+c*ie,r[1]=h*T+A*y+u*R+f*te,r[5]=h*g+A*P+u*O+f*X,r[9]=h*x+A*B+u*G+f*$,r[13]=h*L+A*F+u*H+f*ie,r[2]=d*T+v*y+m*R+p*te,r[6]=d*g+v*P+m*O+p*X,r[10]=d*x+v*B+m*G+p*$,r[14]=d*L+v*F+m*H+p*ie,r[3]=w*T+C*y+b*R+I*te,r[7]=w*g+C*P+b*O+I*X,r[11]=w*x+C*B+b*G+I*$,r[15]=w*L+C*F+b*H+I*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],A=e[6],u=e[10],f=e[14],d=e[3],v=e[7],m=e[11],p=e[15],w=l*f-c*u,C=a*f-c*A,b=a*u-l*A,I=o*f-c*h,T=o*u-l*h,g=o*A-a*h;return t*(v*w-m*C+p*b)-i*(d*w-m*I+p*T)+s*(d*C-v*I+p*g)-r*(d*b-v*T+m*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],A=e[9],u=e[10],f=e[11],d=e[12],v=e[13],m=e[14],p=e[15],w=t*a-i*o,C=t*l-s*o,b=t*c-r*o,I=i*l-s*a,T=i*c-r*a,g=s*c-r*l,x=h*v-A*d,L=h*m-u*d,y=h*p-f*d,P=A*m-u*v,B=A*p-f*v,F=u*p-f*m,R=w*F-C*B+b*P+I*y-T*L+g*x;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/R;return e[0]=(a*F-l*B+c*P)*O,e[1]=(s*B-i*F-r*P)*O,e[2]=(v*g-m*T+p*I)*O,e[3]=(u*T-A*g-f*I)*O,e[4]=(l*y-o*F-c*L)*O,e[5]=(t*F-s*y+r*L)*O,e[6]=(m*b-d*g-p*C)*O,e[7]=(h*g-u*b+f*C)*O,e[8]=(o*B-a*y+c*x)*O,e[9]=(i*y-t*B-r*x)*O,e[10]=(d*T-v*b+p*w)*O,e[11]=(A*b-h*T-f*w)*O,e[12]=(a*L-o*P-l*x)*O,e[13]=(t*P-i*L+s*x)*O,e[14]=(v*C-d*I-m*w)*O,e[15]=(h*I-A*C+u*w)*O,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,A=a+a,u=r*c,f=r*h,d=r*A,v=o*h,m=o*A,p=a*A,w=l*c,C=l*h,b=l*A,I=i.x,T=i.y,g=i.z;return s[0]=(1-(v+p))*I,s[1]=(f+b)*I,s[2]=(d-C)*I,s[3]=0,s[4]=(f-b)*T,s[5]=(1-(u+p))*T,s[6]=(m+w)*T,s[7]=0,s[8]=(d+C)*g,s[9]=(m-w)*g,s[10]=(1-(u+v))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Vr.set(s[0],s[1],s[2]).length(),a=Vr.set(s[4],s[5],s[6]).length(),l=Vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Mi.copy(this);let c=1/o,h=1/a,A=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=A,Mi.elements[9]*=A,Mi.elements[10]*=A,t.setFromRotationMatrix(Mi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=fi,l=!1){let c=this.elements,h=2*r/(t-e),A=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),d,v;if(l)d=r/(o-r),v=o*r/(o-r);else if(a===fi)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===lo)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=A,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=fi,l=!1){let c=this.elements,h=2/(t-e),A=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),d,v;if(l)d=1/(o-r),v=o/(o-r);else if(a===fi)d=-2/(o-r),v=-(o+r)/(o-r);else if(a===lo)d=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=A,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Qc.prototype.isMatrix4=!0;ke=Qc,Vr=new U,Mi=new ke,Dv=new U(0,0,0),Lv=new U(1,1,1),Os=new U,Ql=new U,jn=new U,lp=new ke,cp=new Rn,ei=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],A=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-A,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-A,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-A,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cp.setFromEuler(this),this.setFromQuaternion(cp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";Ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fv=0,Ap=new U,Qr=new Rn,ns=new ke,Wl=new U,aa=new U,Uv=new U,Nv=new Rn,hp=new U(1,0,0),fp=new U(0,1,0),dp=new U(0,0,1),pp={type:"added"},Ov={type:"removed"},Wr={type:"childadded",child:null},au={type:"childremoved",child:null},Yt=class n extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new ei,i=new Rn,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new ze}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.premultiply(Qr),this}rotateX(e){return this.rotateOnAxis(hp,e)}rotateY(e){return this.rotateOnAxis(fp,e)}rotateZ(e){return this.rotateOnAxis(dp,e)}translateOnAxis(e,t){return Ap.copy(e).applyQuaternion(this.quaternion),this.position.add(Ap.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hp,e)}translateY(e){return this.translateOnAxis(fp,e)}translateZ(e){return this.translateOnAxis(dp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Wl.copy(e):Wl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(aa,Wl,this.up):ns.lookAt(Wl,aa,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),Qr.setFromRotationMatrix(ns),this.quaternion.premultiply(Qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pp),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ov),au.child=e,this.dispatchEvent(au),au.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ns.multiply(e.parent.matrixWorld)),e.applyMatrix4(ns),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pp),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,e,Uv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,Nv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let A=l[c];r(e.shapes,A)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),A=o(e.shapes),u=o(e.skeletons),f=o(e.animations),d=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),A.length>0&&(i.shapes=A),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),d.length>0&&(i.nodes=d)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yt.DEFAULT_UP=new U(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Bn=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},kv={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],A=c.joints["thumb-tip"],u=h.position.distanceTo(A.position),f=.02,d=.005;c.inputState.pinching&&u>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Bn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},_m={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ks={h:0,s:0,l:0},Xl={h:0,s:0,l:0};le=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ze.workingColorSpace){if(e=Zu(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=lu(o,r,e+1/3),this.g=lu(o,r,e),this.b=lu(o,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function i(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let i=_m[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return Ze.workingToColorSpace(Pn.copy(this),e),Math.round(et(Pn.r*255,0,255))*65536+Math.round(et(Pn.g*255,0,255))*256+Math.round(et(Pn.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Pn.copy(this),t);let i=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let A=o-a;switch(c=h<=.5?A/(o+a):A/(2-o-a),o){case i:l=(s-r)/A+(s<r?6:0);break;case s:l=(r-i)/A+2;break;case r:l=(i-s)/A+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=en){Ze.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,i=Pn.g,s=Pn.b;return e!==en?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ks),this.setHSL(ks.h+e,ks.s+t,ks.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ks),e.getHSL(Xl);let i=xa(ks.h,Xl.h,t),s=xa(ks.s,Xl.s,t),r=xa(ks.l,Xl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new le;le.NAMES=_m;Ta=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new le(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ti=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new U,is=new U,cu=new U,ss=new U,Xr=new U,Yr=new U,mp=new U,Au=new U,hu=new U,uu=new U,fu=new pt,du=new pt,pu=new pt,as=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),bi.subVectors(e,t),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){bi.subVectors(s,t),is.subVectors(i,t),cu.subVectors(e,t);let o=bi.dot(bi),a=bi.dot(is),l=bi.dot(cu),c=is.dot(is),h=is.dot(cu),A=o*c-a*a;if(A===0)return r.set(0,0,0),null;let u=1/A,f=(c*l-a*h)*u,d=(o*h-a*l)*u;return r.set(1-f-d,d,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(o,ss.y),l.addScaledVector(a,ss.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return fu.setScalar(0),du.setScalar(0),pu.setScalar(0),fu.fromBufferAttribute(e,t),du.fromBufferAttribute(e,i),pu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(fu,r.x),o.addScaledVector(du,r.y),o.addScaledVector(pu,r.z),o}static isFrontFacing(e,t,i,s){return bi.subVectors(i,t),is.subVectors(e,t),bi.cross(is).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),is.subVectors(this.a,this.b),bi.cross(is).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Xr.subVectors(s,i),Yr.subVectors(r,i),Au.subVectors(e,i);let l=Xr.dot(Au),c=Yr.dot(Au);if(l<=0&&c<=0)return t.copy(i);hu.subVectors(e,s);let h=Xr.dot(hu),A=Yr.dot(hu);if(h>=0&&A<=h)return t.copy(s);let u=l*A-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(Xr,o);uu.subVectors(e,r);let f=Xr.dot(uu),d=Yr.dot(uu);if(d>=0&&f<=d)return t.copy(r);let v=f*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(i).addScaledVector(Yr,a);let m=h*d-f*A;if(m<=0&&A-h>=0&&f-d>=0)return mp.subVectors(r,s),a=(A-h)/(A-h+(f-d)),t.copy(s).addScaledVector(mp,a);let p=1/(m+v+u);return o=v*p,a=u*p,t.copy(i).addScaledVector(Xr,o).addScaledVector(Yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ci=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yl.copy(i.boundingBox)),Yl.applyMatrix4(e.matrixWorld),this.union(Yl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(la),ql.subVectors(this.max,la),qr.subVectors(e.a,la),Jr.subVectors(e.b,la),Kr.subVectors(e.c,la),zs.subVectors(Jr,qr),Hs.subVectors(Kr,Jr),pr.subVectors(qr,Kr);let t=[0,-zs.z,zs.y,0,-Hs.z,Hs.y,0,-pr.z,pr.y,zs.z,0,-zs.x,Hs.z,0,-Hs.x,pr.z,0,-pr.x,-zs.y,zs.x,0,-Hs.y,Hs.x,0,-pr.y,pr.x,0];return!mu(t,qr,Jr,Kr,ql)||(t=[1,0,0,0,1,0,0,0,1],!mu(t,qr,Jr,Kr,ql))?!1:(Jl.crossVectors(zs,Hs),t=[Jl.x,Jl.y,Jl.z],mu(t,qr,Jr,Kr,ql))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rs=[new U,new U,new U,new U,new U,new U,new U,new U],Si=new U,Yl=new Ci,qr=new U,Jr=new U,Kr=new U,zs=new U,Hs=new U,pr=new U,la=new U,ql=new U,Jl=new U,mr=new U;Xt=new U,Kl=new Ce,zv=0,tt=class extends Hi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ju,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=e!==void 0?RA(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Kl.fromBufferAttribute(this,t),Kl.applyMatrix3(e),this.setXY(t,Kl.x,Kl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$u(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ef(e,this.array)}},Ca=class extends tt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Pa=class extends tt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},gt=class extends tt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Hv=new Ci,ca=new U,gu=new U,ti=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Hv.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ca.subVectors(e,this.center);let t=ca.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ca,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ca.copy(e.center).add(gu)),this.expandByPoint(ca.copy(e.center).sub(gu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gv=0,ui=new ke,vu=new Yt,Zr=new U,$n=new Ci,Aa=new Ci,hn=new U,Ct=class n extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gv++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fv(e)?Pa:Ca)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,i){return ui.makeTranslation(e,t,i),this.applyMatrix4(ui),this}scale(e,t,i){return ui.makeScale(e,t,i),this.applyMatrix4(ui),this}lookAt(e){return vu.lookAt(e),vu.updateMatrix(),this.applyMatrix4(vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Aa.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors($n.min,Aa.min),$n.expandByPoint(hn),hn.addVectors($n.max,Aa.max),$n.expandByPoint(hn)):($n.expandByPoint(Aa.min),$n.expandByPoint(Aa.max))}$n.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(hn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)hn.fromBufferAttribute(a,c),l&&(Zr.fromBufferAttribute(e,c),hn.add(Zr)),s=Math.max(s,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new tt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new U,l[L]=new U;let h=new U,A=new U,u=new U,f=new Ce,d=new Ce,v=new Ce,m=new U,p=new U;function w(L,y,P){c[L]=c[y]=c[P]=1,h.fromBufferAttribute(i,L),A.fromBufferAttribute(i,y),u.fromBufferAttribute(i,P),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,y),v.fromBufferAttribute(r,P),A.sub(h),u.sub(h),d.sub(f),v.sub(f);let B=1/(d.x*v.y-v.x*d.y);isFinite(B)&&(m.copy(A).multiplyScalar(v.y).addScaledVector(u,-d.y).multiplyScalar(B),p.copy(u).multiplyScalar(d.x).addScaledVector(A,-v.x).multiplyScalar(B),a[L].add(m),a[y].add(m),a[P].add(m),l[L].add(p),l[y].add(p),l[P].add(p))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let L=0,y=C.length;L<y;++L){let P=C[L],B=P.start,F=P.count;for(let R=B,O=B+F;R<O;R+=3)w(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let b=new U,I=new U,T=new U,g=new U;function x(L){T.fromBufferAttribute(s,L),g.copy(T);let y=a[L];b.copy(y),b.sub(T.multiplyScalar(T.dot(y))).normalize(),I.crossVectors(g,y);let B=I.dot(l[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,B)}for(let L=0,y=i.count;L<y;++L)c[L]&&x(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,A=new U;if(e)for(let u=0,f=e.count;u<f;u+=3){let d=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),A.subVectors(s,r),h.cross(A),a.fromBufferAttribute(i,d),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),A.subVectors(s,r),h.cross(A),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,A=a.normalized,u=new c.constructor(l.length*h),f=0,d=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)u[d++]=c[f++]}return new tt(u,h,A)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,A=c.length;h<A;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let A=0,u=c.length;A<u;A++){let f=c[A];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],A=r[c];for(let u=0,f=A.length;u<f;u++)h.push(A[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let A=o[c];this.addGroup(A.start,A.count,A.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ju,this.updateRanges=[],this.version=0,this.uuid=vs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};On=new U,Qs=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?RA(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$u(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ef(e,this.data.array)}},xu=new U,Vv=new U,Qv=new ze,Ei=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=xu.subVectors(i,t).cross(Vv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(xu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Qv.getNormalMatrix(e),s=this.coplanarPoint(xu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wv=0,Pi=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=wo,this.side=Js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nu,this.blendDst=Ou,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mc,this.stencilZFail=mc,this.stencilZPass=mc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ei().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},yr=class extends Pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ha=new U,$r=new U,eo=new U,to=new Ce,ua=new Ce,wm=new ke,Zl=new U,fa=new U,jl=new U,vp=new Ce,yu=new Ce,xp=new Ce,fo=class extends Yt{constructor(e=new yr){if(super(),this.isSprite=!0,this.type="Sprite",jr===void 0){jr=new Ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new xr(t,5);jr.setIndex([0,1,2,0,2,3]),jr.setAttribute("position",new Qs(i,3,0,!1)),jr.setAttribute("uv",new Qs(i,2,3,!1))}this.geometry=jr,this.material=e,this.center=new Ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$r.setFromMatrixScale(this.matrixWorld),wm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),eo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$r.multiplyScalar(-eo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;$l(Zl.set(-.5,-.5,0),eo,o,$r,s,r),$l(fa.set(.5,-.5,0),eo,o,$r,s,r),$l(jl.set(.5,.5,0),eo,o,$r,s,r),vp.set(0,0),yu.set(1,0),xp.set(1,1);let a=e.ray.intersectTriangle(Zl,fa,jl,!1,ha);if(a===null&&($l(fa.set(-.5,.5,0),eo,o,$r,s,r),yu.set(0,1),a=e.ray.intersectTriangle(Zl,jl,fa,!1,ha),a===null))return;let l=e.ray.origin.distanceTo(ha);l<e.near||l>e.far||t.push({distance:l,point:ha.clone(),uv:as.getInterpolation(ha,Zl,fa,jl,vp,yu,xp,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};os=new U,_u=new U,ec=new U,tc=new U,Ba=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){_u.copy(e).add(t).multiplyScalar(.5),ec.copy(t).sub(e).normalize(),tc.copy(this.origin).sub(_u);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ec),a=tc.dot(this.direction),l=-tc.dot(ec),c=tc.lengthSq(),h=Math.abs(1-o*o),A,u,f,d;if(h>0)if(A=o*l-a,u=o*a-l,d=r*h,A>=0)if(u>=-d)if(u<=d){let v=1/h;A*=v,u*=v,f=A*(A+o*u+2*a)+u*(o*A+u+2*l)+c}else u=r,A=Math.max(0,-(o*u+a)),f=-A*A+u*(u+2*l)+c;else u=-r,A=Math.max(0,-(o*u+a)),f=-A*A+u*(u+2*l)+c;else u<=-d?(A=Math.max(0,-(-o*r+a)),u=A>0?-r:Math.min(Math.max(-r,-l),r),f=-A*A+u*(u+2*l)+c):u<=d?(A=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(A=Math.max(0,-(o*r+a)),u=A>0?r:Math.min(Math.max(-r,-l),r),f=-A*A+u*(u+2*l)+c);else u=o>0?-r:r,A=Math.max(0,-(o*u+a)),f=-A*A+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,A),s&&s.copy(_u).addScaledVector(ec,u),f}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let i=os.dot(this.direction),s=os.dot(os)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,A=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),A>=0?(a=(e.min.z-u.z)*A,l=(e.max.z-u.z)*A):(a=(e.max.z-u.z)*A,l=(e.min.z-u.z)*A),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,A=e.x-o.x,u=e.y-o.y,f=e.z-o.z,d=t.x-o.x,v=t.y-o.y,m=t.z-o.z,p=i.x-o.x,w=i.y-o.y,C=i.z-o.z,b=Math.abs(l),I=Math.abs(c),T=Math.abs(h),g,x,L,y,P,B,F,R,O,G,H,te;if(b>=I&&b>=T?(L=l,B=A,O=d,te=p,l>=0?(g=c,x=h,y=u,P=f,F=v,R=m,G=w,H=C):(g=h,x=c,y=f,P=u,F=m,R=v,G=C,H=w)):I>=T?(L=c,B=u,O=v,te=w,c>=0?(g=h,x=l,y=f,P=A,F=m,R=d,G=C,H=p):(g=l,x=h,y=A,P=f,F=d,R=m,G=p,H=C)):(L=h,B=f,O=m,te=C,h>=0?(g=l,x=c,y=A,P=u,F=d,R=v,G=p,H=w):(g=c,x=l,y=u,P=A,F=v,R=d,G=w,H=p)),L===0)return null;let X=g/L,$=x/L,ie=1/L,ve=y-X*B,Re=P-$*B,J=F-X*O,he=R-$*O,be=G-X*te,De=H-$*te,xe=be*he-De*J,He=ve*De-Re*be,Ut=J*Re-he*ve;if(s){if(xe<0||He<0||Ut<0)return null}else if((xe<0||He<0||Ut<0)&&(xe>0||He>0||Ut>0))return null;let Fe=xe+He+Ut;if(Fe===0)return null;let st=ie*(xe*B+He*O+Ut*te);return(Fe>0?st<0:st>0)?null:this.at(st/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dn=class extends Pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yp=new ke,gr=new Ba,nc=new ti,_p=new U,ic=new U,sc=new U,rc=new U,wu=new U,oc=new U,wp=new U,ac=new U,Oe=class extends Yt{constructor(e=new Ct,t=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){oc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],A=r[l];h!==0&&(wu.fromBufferAttribute(A,e),o?oc.addScaledVector(wu,h):oc.addScaledVector(wu.sub(t),h))}t.add(oc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nc.copy(i.boundingSphere),nc.applyMatrix4(r),gr.copy(e.ray).recast(e.near),!(nc.containsPoint(gr.origin)===!1&&(gr.intersectSphere(nc,_p)===null||gr.origin.distanceToSquared(_p)>(e.far-e.near)**2))&&(yp.copy(r).invert(),gr.copy(e.ray).applyMatrix4(yp),!(i.boundingBox!==null&&gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,A=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=u.length;d<v;d++){let m=u[d],p=o[m.materialIndex],w=Math.max(m.start,f.start),C=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=w,I=C;b<I;b+=3){let T=a.getX(b),g=a.getX(b+1),x=a.getX(b+2);s=lc(this,p,e,i,c,h,A,T,g,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let d=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=d,p=v;m<p;m+=3){let w=a.getX(m),C=a.getX(m+1),b=a.getX(m+2);s=lc(this,o,e,i,c,h,A,w,C,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=u.length;d<v;d++){let m=u[d],p=o[m.materialIndex],w=Math.max(m.start,f.start),C=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=w,I=C;b<I;b+=3){let T=b,g=b+1,x=b+2;s=lc(this,p,e,i,c,h,A,T,g,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let d=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=d,p=v;m<p;m+=3){let w=m,C=m+1,b=m+2;s=lc(this,o,e,i,c,h,A,w,C,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};da=new pt,Mp=new pt,bp=new pt,Yv=new pt,Sp=new ke,cc=new U,Mu=new ti,Ep=new ke,bu=new Ba,Ra=class extends Oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Eu,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ci),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,cc),this.boundingBox.expandByPoint(cc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,cc),this.boundingSphere.expandByPoint(cc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mu.copy(this.boundingSphere),Mu.applyMatrix4(s),e.ray.intersectsSphere(Mu)!==!1&&(Ep.copy(s).invert(),bu.copy(e.ray).applyMatrix4(Ep),!(this.boundingBox!==null&&bu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Eu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===am?this.bindMatrixInverse.copy(this.bindMatrix).invert():Le("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Mp.fromBufferAttribute(s.attributes.skinIndex,e),bp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(da.copy(t),t.set(0,0,0,0)):(da.set(t.x,t.y,t.z,1),t.set(0,0,0)),da.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=bp.getComponent(r);if(o!==0){let a=Mp.getComponent(r);Sp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Yv.copy(da).applyMatrix4(Sp),o)}}return t.isVector4&&(t.w=da.w),t.applyMatrix4(this.bindMatrixInverse)}},po=class extends Yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},mo=class extends xn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=fn,h=fn,A,u){super(null,o,a,l,c,h,s,r,A,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tp=new ke,qv=new ke,Ia=class n{constructor(e=[],t=[]){this.uuid=vs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Le("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:qv;Tp.multiplyMatrices(a,t[r]),Tp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new mo(t,e,e,pi,ri);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(Le("Skeleton: No bone found with UUID:",r),o=new po),this.bones.push(o),this.boneInverses.push(new ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Bi=class extends tt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},no=new ke,Cp=new ke,Ac=[],Pp=new Ci,Jv=new ke,pa=new Oe,ma=new ti,go=class extends Oe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Jv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,no),Pp.copy(e.boundingBox).applyMatrix4(no),this.boundingBox.union(Pp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,no),ma.copy(e.boundingSphere).applyMatrix4(no),this.boundingSphere.union(ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(i),e.ray.intersectsSphere(ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,no),Cp.multiplyMatrices(i,no),pa.matrixWorld=Cp,pa.raycast(e,Ac);for(let o=0,a=Ac.length;o<a;o++){let l=Ac[o];l.instanceId=r,l.object=this,t.push(l)}Ac.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new mo(new Float32Array(s*this.count),s,this.count,Zc,ri));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vr=new ti,Kv=new Ce(.5,.5),hc=new U,Ws=class{constructor(e=new Ei,t=new Ei,i=new Ei,s=new Ei,r=new Ei,o=new Ei){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=fi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],A=r[5],u=r[6],f=r[7],d=r[8],v=r[9],m=r[10],p=r[11],w=r[12],C=r[13],b=r[14],I=r[15];if(s[0].setComponents(c-o,f-h,p-d,I-w).normalize(),s[1].setComponents(c+o,f+h,p+d,I+w).normalize(),s[2].setComponents(c+a,f+A,p+v,I+C).normalize(),s[3].setComponents(c-a,f-A,p-v,I-C).normalize(),i)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,f-u,p-m,I-b).normalize();else if(s[4].setComponents(c-l,f-u,p-m,I-b).normalize(),t===fi)s[5].setComponents(c+l,f+u,p+m,I+b).normalize();else if(t===lo)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(e){vr.center.set(0,0,0);let t=Kv.distanceTo(e.center);return vr.radius=.7071067811865476+t,vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(hc.x=s.normal.x>0?e.max.x:e.min.x,hc.y=s.normal.y>0?e.max.y:e.min.y,hc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(hc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bp=new ke,Pc=class n{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Bp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ws),i[s].setFromProjectionMatrix(Bp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ws),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},Da=class extends xn{constructor(e=[],t=br,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gi=class extends xn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},As=class extends xn{constructor(e,t,i=Di,s,r,o,a=fn,l=fn,c,h=cs,A=1){if(h!==cs&&h!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:A};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ho(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},La=class extends As{constructor(e,t=Di,i=br,s,r,o=fn,a=fn,l,c=cs){let h={width:e,height:e,depth:1},A=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=A,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fa=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yn=class n extends Ct{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],A=[],u=0,f=0;d("z","y","x",-1,-1,i,t,e,o,r,0),d("z","y","x",1,-1,i,t,-e,o,r,1),d("x","z","y",1,1,e,i,t,s,o,2),d("x","z","y",1,-1,e,i,-t,s,o,3),d("x","y","z",1,-1,e,t,i,s,r,4),d("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(A,2));function d(v,m,p,w,C,b,I,T,g,x,L){let y=b/g,P=I/x,B=b/2,F=I/2,R=T/2,O=g+1,G=x+1,H=0,te=0,X=new U;for(let $=0;$<G;$++){let ie=$*P-F;for(let ve=0;ve<O;ve++){let Re=ve*y-B;X[v]=Re*w,X[m]=ie*C,X[p]=R,c.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[p]=T>0?1:-1,h.push(X.x,X.y,X.z),A.push(ve/g),A.push(1-$/x),H+=1}}for(let $=0;$<x;$++)for(let ie=0;ie<g;ie++){let ve=u+ie+O*$,Re=u+ie+O*($+1),J=u+(ie+1)+O*($+1),he=u+(ie+1)+O*$;l.push(ve,Re,he),l.push(Re,J,he),te+=6}a.addGroup(f,te,L),f+=te,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ua=class n extends Ct{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new U,h=new Ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let A=0,u=3;A<=t;A++,u+=3){let f=i+A/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let A=1;A<=t;A++)r.push(A,A+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ri=class n extends Ct{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],A=[],u=[],f=[],d=0,v=[],m=i/2,p=0;w(),o===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new gt(A,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(f,2));function w(){let b=new U,I=new U,T=0,g=(t-e)/i;for(let x=0;x<=r;x++){let L=[],y=x/r,P=y*(t-e)+e;for(let B=0;B<=s;B++){let F=B/s,R=F*l+a,O=Math.sin(R),G=Math.cos(R);I.x=P*O,I.y=-y*i+m,I.z=P*G,A.push(I.x,I.y,I.z),b.set(O,g,G).normalize(),u.push(b.x,b.y,b.z),f.push(F,1-y),L.push(d++)}v.push(L)}for(let x=0;x<s;x++)for(let L=0;L<r;L++){let y=v[L][x],P=v[L+1][x],B=v[L+1][x+1],F=v[L][x+1];(e>0||L!==0)&&(h.push(y,P,F),T+=3),(t>0||L!==r-1)&&(h.push(P,B,F),T+=3)}c.addGroup(p,T,0),p+=T}function C(b){let I=d,T=new Ce,g=new U,x=0,L=b===!0?e:t,y=b===!0?1:-1;for(let B=1;B<=s;B++)A.push(0,m*y,0),u.push(0,y,0),f.push(.5,.5),d++;let P=d;for(let B=0;B<=s;B++){let R=B/s*l+a,O=Math.cos(R),G=Math.sin(R);g.x=L*G,g.y=m*y,g.z=L*O,A.push(g.x,g.y,g.z),u.push(0,y,0),T.x=O*.5+.5,T.y=G*.5*y+.5,f.push(T.x,T.y),d++}for(let B=0;B<s;B++){let F=I+B,R=P+B;b===!0?h.push(R,R+1,F):h.push(R+1,R,F),x+=3}c.addGroup(p,x,b===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tn=class n extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,A=e/a,u=t/l,f=[],d=[],v=[],m=[];for(let p=0;p<h;p++){let w=p*u-o;for(let C=0;C<c;C++){let b=C*A-r;d.push(b,-w,0),v.push(0,0,1),m.push(C/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let C=w+c*p,b=w+c*(p+1),I=w+1+c*(p+1),T=w+1+c*p;f.push(C,b,T),f.push(b,I,T)}this.setIndex(f),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},hs=class n extends Ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],A=new U,u=new U,f=[],d=[],v=[],m=[];for(let p=0;p<=i;p++){let w=[],C=p/i,b=o+C*a,I=e*Math.cos(b),T=Math.sqrt(e*e-I*I),g=0;p===0&&o===0?g=.5/t:p===i&&l===Math.PI&&(g=-.5/t);for(let x=0;x<=t;x++){let L=x/t,y=s+L*r;A.x=-T*Math.cos(y),A.y=I,A.z=T*Math.sin(y),d.push(A.x,A.y,A.z),u.copy(A).normalize(),v.push(u.x,u.y,u.z),m.push(L+g,1-C),w.push(c++)}h.push(w)}for(let p=0;p<i;p++)for(let w=0;w<t;w++){let C=h[p][w+1],b=h[p][w],I=h[p+1][w],T=h[p+1][w+1];(p!==0||o>0)&&f.push(C,b,T),(p!==i-1||l<Math.PI)&&f.push(b,I,T)}this.setIndex(f),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},vo=class n extends Ct{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],A=[],u=new U,f=new U,d=new U;for(let v=0;v<=i;v++){let m=o+v/i*a;for(let p=0;p<=s;p++){let w=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(w),f.y=(e+t*Math.cos(m))*Math.sin(w),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(w),u.y=e*Math.sin(w),d.subVectors(f,u).normalize(),h.push(d.x,d.y,d.z),A.push(p/s),A.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let p=(s+1)*v+m-1,w=(s+1)*(v-1)+m-1,C=(s+1)*(v-1)+m,b=(s+1)*v+m;l.push(p,w,b),l.push(w,C,b)}this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};Li={clone:Er,merge:In},jv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$v=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends Pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jv,this.fragmentShader=$v,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=Zv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new le().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xo=class extends xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ii=class extends Pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=So,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Na=class extends Pi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new le(16777215),this.specular=new le(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=So,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Va,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ni=class extends Pi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=So,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Va,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bc=class extends Pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rc=class extends Pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Xs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ic=class extends Xs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pu:r=e,a=2*t-i;break;case Bu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pu:o=e,l=2*i-t;break;case Bu:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,A=this._offsetNext,u=this._weightPrev,f=this._weightNext,d=(i-t)/(s-t),v=d*d,m=v*d,p=-u*m+2*u*v-u*d,w=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*d+1,C=(-1-f)*m+(1.5+f)*v+.5*d,b=f*m-f*v;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+w*o[c+I]+C*o[l+I]+b*o[A+I];return r}},Dc=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),A=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*A+o[l+u]*h;return r}},Lc=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fc=class extends Xs{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,A=this.outTangents;if(!h||!A){let d=(i-t)/(s-t),v=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*d;return r}let u=a*2,f=e-1;for(let d=0;d!==a;++d){let v=o[c+d],m=o[l+d],p=f*u+d*2,w=A[p],C=A[p+1],b=e*u+d*2,I=h[b],T=h[b+1],g=tx(i,t,w,I,s);r[d]=Mm(g,v,C,T,m)}return r}};ii=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=io(t,this.TimeBufferType),this.values=io(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:io(e.times,Array),values:io(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),uc(e.settings)&&(i.settings={inTangents:io(e.settings.inTangents,Array),outTangents:io(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case Sc:t=this.InterpolantFactoryMethodLinear;break;case pc:t=this.InterpolantFactoryMethodSmooth;break;case Tu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Le("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return Sc;case this.InterpolantFactoryMethodSmooth:return pc;case this.InterpolantFactoryMethodBezier:return Tu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;uc(this.settings)&&(Ip(this.settings.inTangents,e),Ip(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;uc(this.settings)&&(Dp(this.settings.inTangents,e),Dp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ne("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ne("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&dv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ne("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===pc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let A=a*i,u=A-i,f=A+i;for(let d=0;d!==i;++d){let v=t[A+d];if(v!==t[u+d]||v!==t[f+d]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let A=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[A+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,uc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Sc;Ys=class extends ii{constructor(e,t,i){super(e,t,i)}};Ys.prototype.ValueTypeName="bool";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=ya;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;Uc=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}};Uc.prototype.ValueTypeName="color";Nc=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}};Nc.prototype.ValueTypeName="number";Oc=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Rn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Oa=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Oc(this.times,this.values,this.getValueSize(),e)}};Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;qs=class extends ii{constructor(e,t,i){super(e,t,i)}};qs.prototype.ValueTypeName="string";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=ya;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;kc=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}};kc.prototype.ValueTypeName="vector";zc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,A){return c.push(h,A),this},this.removeHandler=function(h){let A=c.indexOf(h);return A!==-1&&c.splice(A,2),this},this.getHandler=function(h){for(let A=0,u=c.length;A<u;A+=2){let f=c[A],d=c[A+1];if(f.global&&(f.lastIndex=0),f.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bm=new zc,Hc=class{constructor(e){this.manager=e!==void 0?e:bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Hc.DEFAULT_MATERIAL_NAME="__DEFAULT";ka=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},us=class extends ka{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Su=new ke,Lp=new U,Fp=new U,Gc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Lp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lp),Fp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Su.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Su,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===lo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Su)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fc=new U,dc=new Rn,ki=new U,za=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fc,dc,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,dc,ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(fc,dc,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,dc,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gs=new U,Up=new Ce,Np=new Ce,un=class extends za{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gs.x,Gs.y).multiplyScalar(-e/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gs.x,Gs.y).multiplyScalar(-e/Gs.z)}getViewSize(e,t){return this.getViewBounds(e,Up,Np),t.subVectors(Np,Up)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(va*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fs=class extends za{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ru=class extends Gc{constructor(){super(new fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},di=class extends ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new Ru}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ha=class extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},so=-90,ro=1,yo=class extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(so,ro,e,t);s.layers=this.layers,this.add(s);let r=new un(so,ro,e,t);r.layers=this.layers,this.add(r);let o=new un(so,ro,e,t);o.layers=this.layers,this.add(o);let a=new un(so,ro,e,t);a.layers=this.layers,this.add(a);let l=new un(so,ro,e,t);l.layers=this.layers,this.add(l);let c=new un(so,ro,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,A=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(A,u,f),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Vc=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ga=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=nx.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};nf="\\[\\]\\.:\\/",ix=new RegExp("["+nf+"]","g"),sf="[^"+nf+"]",sx="[^"+nf.replace("\\.","")+"]",rx=/((?:WC+[\/:])*)/.source.replace("WC",sf),ox=/(WCOD+)?/.source.replace("WCOD",sx),ax=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sf),lx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sf),cx=new RegExp("^"+rx+ox+ax+lx+"$"),Ax=["material","materials","bones","map"],Iu=class{constructor(e,t,i){let s=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ix,"")}static parseTrackName(e){let t=cx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ax.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Iu;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];dS=new Float32Array(1),Af=class Af{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Af.prototype.isMatrix2=!0;Du=Af;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Xm(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function mx(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,A=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:A}}function i(a,l,c){let h=l.array,A=l.updateRanges;if(n.bindBuffer(c,a),A.length===0)n.bufferSubData(c,0,h);else{A.sort((f,d)=>f.start-d.start);let u=0;for(let f=1;f<A.length;f++){let d=A[u],v=A[f];v.start<=d.start+d.count+1?d.count=Math.max(d.count,v.start+v.count-d.start):(++u,A[u]=v)}A.length=u+1;for(let f=0,d=A.length;f<d;f++){let v=A[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function Z1(n,e,t,i,s,r){let o=new le(0),a=s===!0?0:1,l,c,h=null,A=0,u=null;function f(w){let C=w.isScene===!0?w.background:null;if(C&&C.isTexture){let b=w.backgroundBlurriness>0;C=e.get(C,b)}return C}function d(w){let C=!1,b=f(w);b===null?m(o,a):b&&b.isColor&&(m(b,1),C=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(w,C){let b=f(C);b&&b.isCubeTexture?(c===void 0&&(c=new Oe(new yn(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:Er(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(K1.makeRotationFromEuler(C.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ym),c.material.toneMapped=Ze.getTransfer(b.colorSpace)!==at,(h!==b||A!==b.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,A=b.version,u=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Oe(new tn(2,2),new xt({name:"BackgroundMaterial",uniforms:Er(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(b.colorSpace)!==at,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||A!==b.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,A=b.version,u=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,C){w.getRGB(DA,tf(n)),t.buffers.color.setClear(DA.r,DA.g,DA.b,C,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,C=1){o.set(w),a=C,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,m(o,a)},render:d,addToRenderList:v,dispose:p}}function j1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(P,B,F,R,O){let G=!1,H=A(P,R,F,B);r!==H&&(r=H,c(r.object)),G=f(P,R,F,O),G&&d(P,R,F,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,b(P,B,F,R),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function A(P,B,F,R){let O=R.wireframe===!0,G=i[B.id];G===void 0&&(G={},i[B.id]=G);let H=P.isInstancedMesh===!0?P.id:0,te=G[H];te===void 0&&(te={},G[H]=te);let X=te[F.id];X===void 0&&(X={},te[F.id]=X);let $=X[O];return $===void 0&&($=u(l()),X[O]=$),$}function u(P){let B=[],F=[],R=[];for(let O=0;O<t;O++)B[O]=0,F[O]=0,R[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:F,attributeDivisors:R,object:P,attributes:{},index:null}}function f(P,B,F,R){let O=r.attributes,G=B.attributes,H=0,te=F.getAttributes();for(let X in te)if(te[X].location>=0){let ie=O[X],ve=G[X];if(ve===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ve=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ve=P.instanceColor)),ie===void 0||ie.attribute!==ve||ve&&ie.data!==ve.data)return!0;H++}return r.attributesNum!==H||r.index!==R}function d(P,B,F,R){let O={},G=B.attributes,H=0,te=F.getAttributes();for(let X in te)if(te[X].location>=0){let ie=G[X];ie===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ie=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ie=P.instanceColor));let ve={};ve.attribute=ie,ie&&ie.data&&(ve.data=ie.data),O[X]=ve,H++}r.attributes=O,r.attributesNum=H,r.index=R}function v(){let P=r.newAttributes;for(let B=0,F=P.length;B<F;B++)P[B]=0}function m(P){p(P,0)}function p(P,B){let F=r.newAttributes,R=r.enabledAttributes,O=r.attributeDivisors;F[P]=1,R[P]===0&&(n.enableVertexAttribArray(P),R[P]=1),O[P]!==B&&(n.vertexAttribDivisor(P,B),O[P]=B)}function w(){let P=r.newAttributes,B=r.enabledAttributes;for(let F=0,R=B.length;F<R;F++)B[F]!==P[F]&&(n.disableVertexAttribArray(F),B[F]=0)}function C(P,B,F,R,O,G,H){H===!0?n.vertexAttribIPointer(P,B,F,O,G):n.vertexAttribPointer(P,B,F,R,O,G)}function b(P,B,F,R){v();let O=R.attributes,G=F.getAttributes(),H=B.defaultAttributeValues;for(let te in G){let X=G[te];if(X.location>=0){let $=O[te];if($===void 0&&(te==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),te==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),$!==void 0){let ie=$.normalized,ve=$.itemSize,Re=e.get($);if(Re===void 0)continue;let J=Re.buffer,he=Re.type,be=Re.bytesPerElement,De=he===n.INT||he===n.UNSIGNED_INT||$.gpuType===qc;if($.isInterleavedBufferAttribute){let xe=$.data,He=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Ut=$.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Fe=0;Fe<X.locationSize;Fe++)p(X.location+Fe,xe.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Fe=0;Fe<X.locationSize;Fe++)m(X.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Fe=0;Fe<X.locationSize;Fe++)C(X.location+Fe,ve/X.locationSize,he,ie,He*be,(Ut+ve/X.locationSize*Fe)*be,De)}else{if($.isInstancedBufferAttribute){for(let xe=0;xe<X.locationSize;xe++)p(X.location+xe,$.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let xe=0;xe<X.locationSize;xe++)m(X.location+xe);n.bindBuffer(n.ARRAY_BUFFER,J);for(let xe=0;xe<X.locationSize;xe++)C(X.location+xe,ve/X.locationSize,he,ie,ve*be,ve/X.locationSize*xe*be,De)}}else if(H!==void 0){let ie=H[te];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(X.location,ie);break;case 3:n.vertexAttrib3fv(X.location,ie);break;case 4:n.vertexAttrib4fv(X.location,ie);break;default:n.vertexAttrib1fv(X.location,ie)}}}}w()}function I(){L();for(let P in i){let B=i[P];for(let F in B){let R=B[F];for(let O in R){let G=R[O];for(let H in G)h(G[H].object),delete G[H];delete R[O]}}delete i[P]}}function T(P){if(i[P.id]===void 0)return;let B=i[P.id];for(let F in B){let R=B[F];for(let O in R){let G=R[O];for(let H in G)h(G[H].object),delete G[H];delete R[O]}}delete i[P.id]}function g(P){for(let B in i){let F=i[B];for(let R in F){let O=F[R];if(O[P.id]===void 0)continue;let G=O[P.id];for(let H in G)h(G[H].object),delete G[H];delete O[P.id]}}}function x(P){for(let B in i){let F=i[B],R=P.isInstancedMesh===!0?P.id:0,O=F[R];if(O!==void 0){for(let G in O){let H=O[G];for(let te in H)h(H[te].object),delete H[te];delete O[G]}delete F[R],Object.keys(F).length===0&&delete i[B]}}}function L(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:y,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfObject:x,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function $1(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function e_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==pi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let x=g===nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Qn&&g!==ri&&!x&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let A=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&A===!1;t.reversedDepthBuffer===!0&&A===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&A===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:A,maxTextures:f,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:C,maxFragmentUniforms:b,maxSamples:I,samples:T}}function t_(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ei,a=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(A,u){let f=A.length!==0||u||i!==0||s;return s=u,i=A.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(A,u){t=h(A,u,0)},this.setState=function(A,u,f){let d=A.clippingPlanes,v=A.clipIntersection,m=A.clipShadows,p=n.get(A);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let w=r?0:i,C=w*4,b=p.clippingState||null;l.value=b,b=h(d,u,C,f);for(let I=0;I!==C;++I)b[I]=t[I];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(A,u,f,d){let v=A!==null?A.length:0,m=null;if(v!==0){if(m=l.value,d!==!0||m===null){let p=f+v*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let C=0,b=f;C!==v;++C,b+=4)o.copy(A[C]).applyMatrix4(w,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Em(n,e,t){return new rl(n,{minFilter:si,generateMipmaps:e,type:nn,colorSpace:_a,depthBuffer:t})}function ol(n,e,t){return new xt({name:n,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:pn,blending:ds,depthTest:!1,depthWrite:!1})}function a_(){return ol("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qm}u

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
	`)}function l_(){return ol("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jm}},`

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
	`)}function c_(){return ol("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i_}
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
	`)}function Tm(){return ol("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cm(){return ol("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function A_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Wc||f===Xc)if(e.has(u)){let d=e.get(u).texture;return a(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let v=new rl(d.height);return v.fromEquirectangularTexture(n,u),e.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,d=f===Wc||f===Xc,v=f===br||f===Mo;if(d||v){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new To(n)),m=d?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let w=u.image;return d&&w&&w.height>0||v&&w&&l(w)?(i===null&&(i=new To(n)),m=d?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===Wc?u.mapping=br:f===Xc&&(u.mapping=Mo),u}function l(u){let f=0,d=6;for(let v=0;v<d;v++)u[v]!==void 0&&f++;return f===d}function c(u){let f=u.target;f.removeEventListener("dispose",c);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function A(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:A}}function h_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ga("WebGLRenderer: "+i+" extension not supported."),s}}}function u_(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let v=r.get(d);v&&(e.remove(v),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(d){let v=d.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function A(d){let v=d.index,m=d.attributes.position,p=0;if(m===void 0)return;let w=v!==null?v.array.length:m.array.length/3-1,C=m.count>=65535?Pa:Ca,b=new C(Math.ceil(w/3)*6,1),I=b.array;if(v!==null){let g=v.array;p=v.version;for(let x=0,L=0;x<w;x+=3){let y=g[x+0],P=g[x+1],B=g[x+2];I[L++]=y,I[L++]=P,I[L++]=P,I[L++]=B,I[L++]=B,I[L++]=y}}else{p=m.version;for(let g=0,x=0;g<w;g+=3){let L=g+0,y=g+1,P=g+2;I[x++]=L,I[x++]=y,I[x++]=y,I[x++]=P,I[x++]=P,I[x++]=L}}b.version=p;let T=r.get(d);T&&e.remove(T),r.set(d,b)}function u(d){let v=r.get(d);if(v){let m=d.index;m!==null&&v.version<m.version&&A(d)}else A(d);return r.get(d)}function f(){for(let d in s){let v=s[d].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function f_(n,e,t){let i;function s(A){i=A}let r,o;function a(A){r=A.type,o=A.bytesPerElement}function l(A,u){n.drawElements(i,u,r,A*o),t.update(u,i,1)}function c(A,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,A*o,f),t.update(u,i,f))}function h(A,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,A,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function d_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function p_(n,e,t){let i=new WeakMap,s=new pt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,A=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==A){let L=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],C=0;f===!0&&(C=1),d===!0&&(C=2),v===!0&&(C=3);let b=a.attributes.position.count*C,I=1;b>e.maxTextureSize&&(I=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let T=new Float32Array(b*I*4*A),g=new Sa(T,b,I,A);g.type=ri,g.needsUpdate=!0;let x=C*4;for(let y=0;y<A;y++){let P=m[y],B=p[y],F=w[y],R=b*I*4*y;for(let O=0;O<P.count;O++){let G=O*x;f===!0&&(s.fromBufferAttribute(P,O),T[R+G+0]=s.x,T[R+G+1]=s.y,T[R+G+2]=s.z,T[R+G+3]=0),d===!0&&(s.fromBufferAttribute(B,O),T[R+G+4]=s.x,T[R+G+5]=s.y,T[R+G+6]=s.z,T[R+G+7]=0),v===!0&&(s.fromBufferAttribute(F,O),T[R+G+8]=s.x,T[R+G+9]=s.y,T[R+G+10]=s.z,T[R+G+11]=F.itemSize===4?s.w:1)}}u={count:A,texture:g,size:new Ce(b,I)},i.set(a,u),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let d=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function m_(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,A=c.geometry,u=e.get(c,A);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function v_(n,e,t,i,s,r){let o=new Ot(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ct;h.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gt([0,2,0,0,2,0],2));let A=new xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Oe(h,A),f=new fs(-1,1,1,-1,0,1),d=null,v=null,m=!1,p,w=null,C=[],b=!1;this.setSize=function(I,T){o.setSize(I,T),a!==null&&a.setSize(I,T),l!==null&&l.setSize(I,T);for(let g=0;g<C.length;g++){let x=C[g];x.setSize&&x.setSize(I,T)}},this.setEffects=function(I){C=I,b=C.length>0&&C[0].isRenderPass===!0;let T=o.width,g=o.height;C.length>0&&a===null&&(a=new Ot(T,g,{type:nn,depthBuffer:!1,stencilBuffer:!1}),l=new Ot(T,g,{type:nn,depthBuffer:!1,stencilBuffer:!1}));let x=s===!0&&C.some(L=>L.needsDepthTexture===!0);x!==(o.depthTexture!==null)&&(x===!0&&c===null&&(c=new As(T,g),r===!0&&(c.format=ms,c.type=Sr)),o.dispose(),o.depthTexture=x?c:null,o.resolveDepthBuffer=x,o.storeMultisampledDepthBuffer=x);for(let L=0;L<C.length;L++){let y=C[L];y.setSize&&y.setSize(T,g),x&&y.needsDepthTexture===!0&&y.setDepthTexture&&y.setDepthTexture(c)}},this.begin=function(I,T){if(m||I.toneMapping===Vi&&C.length===0)return!1;if(w=T,T!==null){let g=T.width,x=T.height;(o.width!==g||o.height!==x)&&this.setSize(g,x)}return b===!1&&I.setRenderTarget(o),p=I.toneMapping,I.toneMapping=Vi,!0},this.hasRenderPass=function(){return b},this.end=function(I,T){I.toneMapping=p,m=!0;let g=o,x=a;for(let L=0;L<C.length;L++){let y=C[L];y.enabled!==!1&&(y.render(I,x,g,T),y.needsSwap!==!1&&(g=x,x=x===a?l:a))}if(d!==I.outputColorSpace||v!==I.toneMapping){d=I.outputColorSpace,v=I.toneMapping,A.defines={},Ze.getTransfer(d)===at&&(A.defines.SRGB_TRANSFER="");let L=g_[v];L&&(A.defines[L]=""),A.needsUpdate=!0}A.uniforms.tDiffuse.value=g.texture,I.setRenderTarget(w),I.render(u,f),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),A.dispose()}}function Co(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Pm[s];if(r===void 0&&(r=new Float32Array(s),Pm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function UA(n,e){let t=Bm[e];t===void 0&&(t=new Int32Array(e),Bm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function x_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),rn(t,e)}}function __(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),rn(t,e)}}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),rn(t,e)}}function M_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;Dm.set(i),n.uniformMatrix2fv(this.addr,!1,Dm),rn(t,i)}}function b_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;Im.set(i),n.uniformMatrix3fv(this.addr,!1,Im),rn(t,i)}}function S_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;Rm.set(i),n.uniformMatrix4fv(this.addr,!1,Rm),rn(t,i)}}function E_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),rn(t,e)}}function C_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),rn(t,e)}}function P_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),rn(t,e)}}function B_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),rn(t,e)}}function I_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),rn(t,e)}}function D_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),rn(t,e)}}function NA(n){return n.version===0&&(n.compareFunction=qu,n.needsUpdate=!0),n}function L_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=NA(Zm):r=Km,t.setTexture2D(e||r,s)}function F_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||e0,s)}function U_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=NA(jm):r=t0,t.setTextureCube(e||r,s)}function N_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||$m,s)}function O_(n){switch(n){case 5126:return x_;case 35664:return y_;case 35665:return __;case 35666:return w_;case 35674:return M_;case 35675:return b_;case 35676:return S_;case 5124:case 35670:return E_;case 35667:case 35671:return T_;case 35668:case 35672:return C_;case 35669:case 35673:return P_;case 5125:return B_;case 36294:return R_;case 36295:return I_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return N_}}function k_(n,e){n.uniform1fv(this.addr,e)}function z_(n,e){let t=Co(e,this.size,2);n.uniform2fv(this.addr,t)}function H_(n,e){let t=Co(e,this.size,3);n.uniform3fv(this.addr,t)}function G_(n,e){let t=Co(e,this.size,4);n.uniform4fv(this.addr,t)}function V_(n,e){let t=Co(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Q_(n,e){let t=Co(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function W_(n,e){let t=Co(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function X_(n,e){n.uniform1iv(this.addr,e)}function Y_(n,e){n.uniform2iv(this.addr,e)}function q_(n,e){n.uniform3iv(this.addr,e)}function J_(n,e){n.uniform4iv(this.addr,e)}function K_(n,e){n.uniform1uiv(this.addr,e)}function Z_(n,e){n.uniform2uiv(this.addr,e)}function j_(n,e){n.uniform3uiv(this.addr,e)}function $_(n,e){n.uniform4uiv(this.addr,e)}function ew(n,e,t){let i=this.cache,s=e.length,r=UA(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=NA(Zm):o=Km;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function tw(n,e,t){let i=this.cache,s=e.length,r=UA(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||e0,r[o])}function nw(n,e,t){let i=this.cache,s=e.length,r=UA(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=NA(jm):o=t0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function iw(n,e,t){let i=this.cache,s=e.length,r=UA(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||$m,r[o])}function sw(n){switch(n){case 5126:return k_;case 35664:return z_;case 35665:return H_;case 35666:return G_;case 35674:return V_;case 35675:return Q_;case 35676:return W_;case 5124:case 35670:return X_;case 35667:case 35671:return Y_;case 35668:case 35672:return q_;case 35669:case 35673:return J_;case 5125:return K_;case 36294:return Z_;case 36295:return j_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return ew;case 35679:case 36299:case 36307:return tw;case 35680:case 36300:case 36308:case 36293:return nw;case 36289:case 36303:case 36311:case 36292:return iw}}function Lm(n,e){n.seq.push(e),n.map[e.id]=e}function rw(n,e,t){let i=n.name,s=i.length;for(uf.lastIndex=0;;){let r=uf.exec(i),o=uf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Lm(t,c===void 0?new df(a,n,e):new pf(a,n,e));break}else{let A=t.map[a];A===void 0&&(A=new mf(a),Lm(t,A)),t=A}}}function Fm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function lw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function cw(n){Ze._getMatrix(Um,Ze.workingColorSpace,n);let e=`mat3( ${Um.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case wa:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Nm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+lw(n.getShaderSource(e),a)}else return r}function Aw(n,e){let t=cw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function uw(n,e){let t=hw[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function fw(){Ze.getLuminanceCoefficients(LA);let n=LA.x.toFixed(4),e=LA.y.toFixed(4),t=LA.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sl).join(`
`)}function pw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function mw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function sl(n){return n!==""}function Om(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function km(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function gf(n){return n.replace(gw,vw)}function vw(n,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gf(t)}function zm(n){return n.replace(xw,yw)}function yw(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function ww(n){return _w[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function bw(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Mw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Ew(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Sw[n.combine]||"ENVMAP_BLENDING_NONE"}function Tw(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ww(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=bw(t),A=Ew(t),u=dw(t),f=pw(r),d=s.createProgram(),v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(sl).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(sl).join(`
`),m.length>0&&(m+=`
`)):(v=[Hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sl).join(`
`),m=[Hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+A:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Vi?uw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Aw("linearToOutputTexel",t.outputColorSpace),fw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sl).join(`
`)),o=gf(o),o=Om(o,t),o=km(o,t),a=gf(a),a=Om(a,t),a=km(a,t),o=zm(o),a=zm(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=p+v+o,C=p+m+a,b=Fm(s,s.VERTEX_SHADER,w),I=Fm(s,s.FRAGMENT_SHADER,C);s.attachShader(d,b),s.attachShader(d,I),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function T(y){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(d)||"",B=s.getShaderInfoLog(b)||"",F=s.getShaderInfoLog(I)||"",R=P.trim(),O=B.trim(),G=F.trim(),H=!0,te=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,b,I);else{let X=Nm(s,b,"vertex"),$=Nm(s,I,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+R+`
`+X+`
`+$)}else R!==""?Le("WebGLProgram: Program Info Log:",R):(O===""||G==="")&&(te=!1);te&&(y.diagnostics={runnable:H,programLog:R,vertexShader:{log:O,prefix:v},fragmentShader:{log:G,prefix:m}})}s.deleteShader(b),s.deleteShader(I),g=new Eo(s,d),x=mw(s,d)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(d,ow)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=aw++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=b,this.fragmentShader=I,this}function Pw(n){return n===Ks||n===tl||n===nl}function Bw(n,e,t,i,s,r){let o=new Ea,a=new vf,l=new Set,c=[],h=new Map,A=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function d(g,x,L,y,P,B){let F=y.fog,R=P.geometry,O=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?y.environment:null,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=e.get(g.envMap||O,G),te=u[g.type],X=i.precision;g.precision!==null&&(X=i.getMaxPrecision(g.precision),X!==g.precision&&Le("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let $=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ie=$!==void 0?$.length:0,ve=0;R.morphAttributes.position!==void 0&&(ve=1),R.morphAttributes.normal!==void 0&&(ve=2),R.morphAttributes.color!==void 0&&(ve=3);let Re,J,he,be;if(te){let _e=Wi[te];Re=_e.vertexShader,J=_e.fragmentShader}else{Re=g.vertexShader,J=g.fragmentShader;let _e=a.getVertexShaderStage(g),dt=a.getFragmentShaderStage(g);a.update(g,_e,dt),he=_e.id,be=dt.id}let De=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),He=P.isInstancedMesh===!0,Ut=P.isBatchedMesh===!0,Fe=!!g.map,st=!!g.matcap,ft=!!H,qe=ft&&H.isPMREMTexture===!0,Zt=!!g.aoMap,Nt=!!g.lightMap,bn=!!g.bumpMap&&g.wireframe===!1,_t=!!g.normalMap,Zn=!!g.displacementMap,Gt=!!g.emissiveMap,Sn=!!g.metalnessMap,Vn=!!g.roughnessMap,jt=g.anisotropy>0,z=g.clearcoat>0,Un=g.diffuseRoughness>0,mt=g.dispersion>0,ut=g.retroreflectivity>0,de=g.iridescence>0,$t=g.sheen>0,Ue=g.transmission>0,Ge=jt&&!!g.anisotropyMap,D=z&&!!g.clearcoatMap,_=z&&!!g.clearcoatNormalMap,Q=z&&!!g.clearcoatRoughnessMap,se=Un&&!!g.diffuseRoughnessMap,ee=de&&!!g.iridescenceMap,ce=de&&!!g.iridescenceThicknessMap,me=$t&&!!g.sheenColorMap,K=$t&&!!g.sheenRoughnessMap,Z=!!g.specularMap,ue=!!g.specularColorMap,N=!!g.specularIntensityMap,j=Ue&&!!g.transmissionMap,q=Ue&&!!g.thicknessMap,fe=!!g.gradientMap,ae=!!g.alphaMap,Ae=g.alphaTest>0,Be=!!g.alphaHash,Je=!!g.extensions,oe=Vi;g.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(oe=n.toneMapping);let Ie=qe?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Xe={shaderID:te,shaderType:g.type,shaderName:g.name,vertexShader:Re,fragmentShader:J,defines:g.defines,customVertexShaderID:he,customFragmentShaderID:be,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:Ut,batchingColor:Ut&&P._colorsTexture!==null,instancing:He,instancingColor:He&&P.instanceColor!==null,instancingMorph:He&&P.morphTexture!==null,outputColorSpace:De===null?n.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Fe,matcap:st,envMap:ft,envMapMode:ft&&H.mapping,envMapPMREM:qe,envMapMaxLod:qe?Ie.length-1:null,envMapSize:qe?Ie[0].width:null,aoMap:Zt,lightMap:Nt,bumpMap:bn,normalMap:_t,displacementMap:Zn,emissiveMap:Gt,normalMapObjectSpace:_t&&g.normalMapType===Am,normalMapTangentSpace:_t&&g.normalMapType===So,packedNormalMap:_t&&g.normalMapType===So&&Pw(g.normalMap.format),metalnessMap:Sn,roughnessMap:Vn,anisotropy:jt,anisotropyMap:Ge,clearcoat:z,clearcoatMap:D,clearcoatNormalMap:_,clearcoatRoughnessMap:Q,diffuseRoughness:Un,diffuseRoughnessMap:se,dispersion:mt,retroreflection:ut,iridescence:de,iridescenceMap:ee,iridescenceThicknessMap:ce,sheen:$t,sheenColorMap:me,sheenRoughnessMap:K,specularMap:Z,specularColorMap:ue,specularIntensityMap:N,transmission:Ue,transmissionMap:j,thicknessMap:q,gradientMap:fe,opaque:g.transparent===!1&&g.blending===wo&&g.alphaToCoverage===!1,alphaMap:ae,alphaTest:Ae,alphaHash:Be,combine:g.combine,mapUv:Fe&&f(g.map.channel),aoMapUv:Zt&&f(g.aoMap.channel),lightMapUv:Nt&&f(g.lightMap.channel),bumpMapUv:bn&&f(g.bumpMap.channel),normalMapUv:_t&&f(g.normalMap.channel),displacementMapUv:Zn&&f(g.displacementMap.channel),emissiveMapUv:Gt&&f(g.emissiveMap.channel),metalnessMapUv:Sn&&f(g.metalnessMap.channel),roughnessMapUv:Vn&&f(g.roughnessMap.channel),anisotropyMapUv:Ge&&f(g.anisotropyMap.channel),clearcoatMapUv:D&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(g.sheenRoughnessMap.channel),specularMapUv:Z&&f(g.specularMap.channel),specularColorMapUv:ue&&f(g.specularColorMap.channel),specularIntensityMapUv:N&&f(g.specularIntensityMap.channel),transmissionMapUv:j&&f(g.transmissionMap.channel),thicknessMapUv:q&&f(g.thicknessMap.channel),alphaMapUv:ae&&f(g.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(_t||jt),vertexNormals:!!R.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!R.attributes.uv&&(Fe||ae),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||R.attributes.normal===void 0&&_t===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:A,reversedDepthBuffer:xe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:ve,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:B.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Fe&&g.map.isVideoTexture===!0&&Ze.getTransfer(g.map.colorSpace)===at,decodeVideoTextureEmissive:Gt&&g.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(g.emissiveMap.colorSpace)===at,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===mn,flipSided:g.side===pn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Je&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&g.extensions.multiDraw===!0||Ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function v(g){let x=[];if(g.shaderID?x.push(g.shaderID):(x.push(g.customVertexShaderID),x.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)x.push(L),x.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(m(x,g),p(x,g),x.push(n.outputColorSpace)),x.push(g.customProgramCacheKey),x.join()}function m(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapPMREM),g.push(x.envMapMaxLod),g.push(x.envMapSize),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.diffuseRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.numSunLights),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numSunLightShadows),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbes),g.push(x.numLightProbeGrids),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)}function p(g,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function w(g){let x=u[g.type],L;if(x){let y=Wi[x];L=Li.clone(y.uniforms)}else L=g.uniforms;return L}function C(g,x){let L=h.get(x);return L!==void 0?++L.usedTimes:(L=new Tw(n,x,g,s),c.push(L),h.set(x,L)),L}function b(g){if(--g.usedTimes===0){let x=c.indexOf(g);c[x]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function I(g){a.remove(g)}function T(){a.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:w,acquireProgram:C,releaseProgram:b,releaseShaderCache:I,programs:c,dispose:T}}function Rw(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Iw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Gm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Vm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,d,v,m,p){let w=n[e];return w===void 0?(w={id:u.id,object:u,geometry:f,material:d,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:p},n[e]=w):(w.id=u.id,w.object=u,w.geometry=f,w.material=d,w.materialVariant=o(u),w.groupOrder=v,w.renderOrder=u.renderOrder,w.z=m,w.group=p),e++,w}function l(u,f,d,v,m,p,w){w.reversedDepth===!0&&(m=-m);let C=a(u,f,d,v,m,p);d.transmission>0?i.push(C):d.transparent===!0?s.push(C):t.push(C)}function c(u,f,d,v,m,p){let w=a(u,f,d,v,m,p);d.transmission>0?i.unshift(w):d.transparent===!0?s.unshift(w):t.unshift(w)}function h(u,f){t.length>1&&t.sort(u||Iw),i.length>1&&i.sort(f||Gm),s.length>1&&s.sort(f||Gm)}function A(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:A,sort:h}}function Dw(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Vm,n.set(i,[o])):s>=r.length?(o=new Vm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Lw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new le};break;case"SpotLight":t={position:new U,direction:new U,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new le,groundColor:new le};break;case"RectAreaLight":t={color:new le,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function Fw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function Nw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ow(n){let e=new Lw,t=Fw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new ke,o=new ke;function a(c){let h=0,A=0,u=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let f=0,d=0,v=0,m=0,p=0,w=0,C=0,b=0,I=0,T=0,g=0,x=0,L=0,y=0;c.sort(Nw);for(let B=0,F=c.length;B<F;B++){let R=c[B],O=R.color,G=R.intensity,H=R.distance,te=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ks?te=R.shadow.map.texture:te=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=O.r*G,A+=O.g*G,u+=O.b*G;else if(R.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(R.sh.coefficients[X],G);y++}else if(R.isSunLight){let X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,ie=t.get(R);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[d]=ie,i.sunShadowMap[d]=te;let ve=$.getViewportCount();for(let Re=0;Re<ve;Re++)i.sunShadowMatrix[v+Re]=$.getMatrix(Re),i.sunShadowCascade[v+Re]=$._cascadeData[Re];v+=ve,d++}i.sun[f]=X,f++}else if(R.isDirectionalLight){let X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,ie=t.get(R);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,i.directionalShadow[m]=ie,i.directionalShadowMap[m]=te,i.directionalShadowMatrix[m]=R.shadow.matrix,I++}i.directional[m]=X,m++}else if(R.isSpotLight){let X=e.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(O).multiplyScalar(G),X.distance=H,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,i.spot[w]=X;let $=R.shadow;if(R.map&&(i.spotLightMap[x]=R.map,x++,$.updateMatrices(R),R.castShadow&&L++),i.spotLightMatrix[w]=$.matrix,R.castShadow){let ie=t.get(R);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,i.spotShadow[w]=ie,i.spotShadowMap[w]=te,g++}w++}else if(R.isRectAreaLight){let X=e.get(R);X.color.copy(O).multiplyScalar(G),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),i.rectArea[C]=X,C++}else if(R.isPointLight){let X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){let $=R.shadow,ie=t.get(R);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,ie.shadowCameraNear=$.camera.near,ie.shadowCameraFar=$.camera.far,i.pointShadow[p]=ie,i.pointShadowMap[p]=te,i.pointShadowMatrix[p]=R.shadow.matrix,T++}i.point[p]=X,p++}else if(R.isHemisphereLight){let X=e.get(R);X.skyColor.copy(R.color).multiplyScalar(G),X.groundColor.copy(R.groundColor).multiplyScalar(G),i.hemi[b]=X,b++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=A,i.ambient[2]=u;let P=i.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==w||P.rectAreaLength!==C||P.hemiLength!==b||P.numSunShadows!==d||P.numDirectionalShadows!==I||P.numPointShadows!==T||P.numSpotShadows!==g||P.numSpotMaps!==x||P.numLightProbes!==y)&&(i.sun.length=f,i.directional.length=m,i.spot.length=w,i.rectArea.length=C,i.point.length=p,i.hemi.length=b,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+x-L,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=y,P.sunLength=f,P.directionalLength=m,P.pointLength=p,P.spotLength=w,P.rectAreaLength=C,P.hemiLength=b,P.numSunShadows=d,P.numDirectionalShadows=I,P.numPointShadows=T,P.numSpotShadows=g,P.numSpotMaps=x,P.numLightProbes=y,i.version=Uw++)}function l(c,h){let A=0,u=0,f=0,d=0,v=0,m=0,p=h.matrixWorldInverse;for(let w=0,C=c.length;w<C;w++){let b=c[w];if(b.isSunLight){let I=i.sun[A];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(p),A++}else if(b.isDirectionalLight){let I=i.directional[u];I.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),u++}else if(b.isSpotLight){let I=i.spot[d];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(p),I.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),d++}else if(b.isRectAreaLight){let I=i.rectArea[v];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),I.halfWidth.set(b.width*.5,0,0),I.halfHeight.set(0,b.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let I=i.point[f];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let I=i.hemi[m];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function Qm(n){let e=new Ow(n),t=[],i=[],s=[];function r(A){h.camera=A,t.length=0,i.length=0,s.length=0}function o(A){A.isLightProbeGrid?s.push(A):t.push(A)}function a(A){i.push(A)}function l(){e.setup(t),s.sort((A,u)=>A.priority-u.priority||A.id-u.id)}function c(A){e.setupView(t,A)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function kw(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Qm(n),e.set(s,[a])):r>=o.length?(a=new Qm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function Qw(n,e,t){let i=new Ws,s=new Ce,r=new Ce,o=new pt,a=new Bc,l=new Rc,c={},h=t.maxTextureSize,A={[Js]:pn,[pn]:Js,[mn]:mn},u=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:zw,fragmentShader:Hw}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let d=new Ct;d.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Oe(d,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_r;let p=this.type;this.render=function(T,g,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===zp&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_r);let L=n.getRenderTarget(),y=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),B=n.state;B.setBlending(ds),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let F=p!==this.type;F&&g.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(O=>O.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,O=T.length;R<O;R++){let G=T[R],H=G.shadow;if(H===void 0){Le("WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let te=H.getFrameExtents();s.multiply(te),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,H.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||F===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===_o){if(G.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Ot(s.x,s.y,{format:Ks,type:nn,minFilter:kn,magFilter:kn,generateMipmaps:!1}),H.map.texture.name=G.name+".shadowMap",H.map.depthTexture=new As(s.x,s.y,ri),H.map.depthTexture.name=G.name+".shadowMapDepth",H.map.depthTexture.format=cs,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=fn,H.map.depthTexture.magFilter=fn}else G.isPointLight?(H.map=new rl(s.x),H.map.depthTexture=new La(s.x,Di)):(H.map=new Ot(s.x,s.y),H.map.depthTexture=new As(s.x,s.y,Di)),H.map.depthTexture.name=G.name+".shadowMap",H.map.depthTexture.format=cs,this.type===_r?(H.map.depthTexture.compareFunction=X?Yu:Xu,H.map.depthTexture.minFilter=kn,H.map.depthTexture.magFilter=kn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=fn,H.map.depthTexture.magFilter=fn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let $=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();G.isPointLight!==!0&&H.updateMatrices(G,x);let ie=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:x.layers;for(let ve=0;ve<$;ve++){let Re=H.getCamera(ve);if(G.isPointLight){let J=H.camera,he=H.matrix,be=G.distance||J.far;be!==J.far&&(J.far=be,J.updateProjectionMatrix()),il.setFromMatrixPosition(G.matrixWorld),J.position.copy(il),ff.copy(J.position),ff.add(Gw[ve]),J.up.copy(Vw[ve]),J.lookAt(ff),J.updateMatrixWorld(),he.makeTranslation(-il.x,-il.y,-il.z),Wm.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Wm,J.coordinateSystem,J.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,ve),n.clear();else{ve===0&&(n.setRenderTarget(H.map),n.clear());let J=H.getViewport(ve);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),B.viewport(o)}i=H.getFrustum(ve),b(g,x,Re,G,ie,this.type)}H.isPointLightShadow!==!0&&this.type===_o&&w(H,x),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(L,y,P)};function w(T,g){let x=e.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ot(s.x,s.y,{format:Ks,type:nn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(g,null,x,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(g,null,x,f,v,null)}function C(T,g,x,L){let y=null,P=x.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)y=P;else if(y=x.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=y.uuid,F=g.uuid,R=c[B];R===void 0&&(R={},c[B]=R);let O=R[F];O===void 0&&(O=y.clone(),R[F]=O,g.addEventListener("dispose",I)),y=O}if(y.visible=g.visible,y.wireframe=g.wireframe,L===_o?y.side=g.shadowSide!==null?g.shadowSide:g.side:y.side=g.shadowSide!==null?g.shadowSide:A[g.side],y.alphaMap=g.alphaMap,y.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,y.map=g.map,y.clipShadows=g.clipShadows,y.clippingPlanes=g.clippingPlanes,y.clipIntersection=g.clipIntersection,y.displacementMap=g.displacementMap,y.displacementScale=g.displacementScale,y.displacementBias=g.displacementBias,y.wireframeLinewidth=g.wireframeLinewidth,y.linewidth=g.linewidth,x.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let B=n.properties.get(y);B.light=x}return y}function b(T,g,x,L,y,P){if(T.visible===!1)return;if(T.layers.test(y)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===_o)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,T.matrixWorld);let R=e.update(T),O=T.material;if(Array.isArray(O)){let G=R.groups;for(let H=0,te=G.length;H<te;H++){let X=G[H],$=O[X.materialIndex];if($&&$.visible){let ie=C(T,$,L,P);T.onBeforeShadow(n,T,g,x,R,ie,X),n.renderBufferDirect(x,null,R,ie,T,X),T.onAfterShadow(n,T,g,x,R,ie,X)}}}else if(O.visible){let G=C(T,O,L,P);T.onBeforeShadow(n,T,g,x,R,G,null),n.renderBufferDirect(x,null,R,G,T,null),T.onAfterShadow(n,T,g,x,R,G,null)}}let F=T.children;for(let R=0,O=F.length;R<O;R++)b(F[R],g,x,L,y,P)}function I(T){T.target.removeEventListener("dispose",I);for(let x in c){let L=c[x],y=T.target.uuid;y in L&&(L[y].dispose(),delete L[y])}}}function Ww(n,e){function t(){let N=!1,j=new pt,q=null,fe=new pt(0,0,0,0);return{setMask:function(ae){q!==ae&&!N&&(n.colorMask(ae,ae,ae,ae),q=ae)},setLocked:function(ae){N=ae},setClear:function(ae,Ae,Be,Je,oe){oe===!0&&(ae*=Je,Ae*=Je,Be*=Je),j.set(ae,Ae,Be,Je),fe.equals(j)===!1&&(n.clearColor(ae,Ae,Be,Je),fe.copy(j))},reset:function(){N=!1,q=null,fe.set(-1,0,0,0)}}}function i(){let N=!1,j=!1,q=null,fe=null,ae=null;return{setReversed:function(Ae){if(j!==Ae){let Be=e.get("EXT_clip_control");Ae?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),j=Ae;let Je=ae;ae=null,this.setClear(Je)}},getReversed:function(){return j},setTest:function(Ae){Ae?xe(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(Ae){q!==Ae&&!N&&(n.depthMask(Ae),q=Ae)},setFunc:function(Ae){if(j&&(Ae=ym[Ae]),fe!==Ae){switch(Ae){case gc:n.depthFunc(n.NEVER);break;case vc:n.depthFunc(n.ALWAYS);break;case xc:n.depthFunc(n.LESS);break;case ao:n.depthFunc(n.LEQUAL);break;case yc:n.depthFunc(n.EQUAL);break;case _c:n.depthFunc(n.GEQUAL);break;case wc:n.depthFunc(n.GREATER);break;case Mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=Ae}},setLocked:function(Ae){N=Ae},setClear:function(Ae){ae!==Ae&&(ae=Ae,j&&(Ae=1-Ae),n.clearDepth(Ae))},reset:function(){N=!1,q=null,fe=null,ae=null,j=!1}}}function s(){let N=!1,j=null,q=null,fe=null,ae=null,Ae=null,Be=null,Je=null,oe=null;return{setTest:function(Ie){N||(Ie?xe(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(Ie){j!==Ie&&!N&&(n.stencilMask(Ie),j=Ie)},setFunc:function(Ie,Xe,_e){(q!==Ie||fe!==Xe||ae!==_e)&&(n.stencilFunc(Ie,Xe,_e),q=Ie,fe=Xe,ae=_e)},setOp:function(Ie,Xe,_e){(Ae!==Ie||Be!==Xe||Je!==_e)&&(n.stencilOp(Ie,Xe,_e),Ae=Ie,Be=Xe,Je=_e)},setLocked:function(Ie){N=Ie},setClear:function(Ie){oe!==Ie&&(n.clearStencil(Ie),oe=Ie)},reset:function(){N=!1,j=null,q=null,fe=null,ae=null,Ae=null,Be=null,Je=null,oe=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},A={},u={},f=new WeakMap,d=[],v=null,m=!1,p=null,w=null,C=null,b=null,I=null,T=null,g=null,x=new le(0,0,0),L=0,y=!1,P=null,B=null,F=null,R=null,O=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,te=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=te>=1):X.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=te>=2);let $=null,ie={},ve=n.getParameter(n.SCISSOR_BOX),Re=n.getParameter(n.VIEWPORT),J=new pt().fromArray(ve),he=new pt().fromArray(Re);function be(N,j,q,fe){let ae=new Uint8Array(4),Ae=n.createTexture();n.bindTexture(N,Ae),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<q;Be++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(j+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return Ae}let De={};De[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),De[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),De[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xe(n.DEPTH_TEST),o.setFunc(ao),bn(!1),_t(Lu),xe(n.CULL_FACE),Zt(ds);function xe(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function He(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Ut(N,j){return u[N]!==j?(n.bindFramebuffer(N,j),u[N]=j,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=j),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=j),!0):!1}function Fe(N,j){let q=d,fe=!1;if(N){q=f.get(j),q===void 0&&(q=[],f.set(j,q));let ae=N.textures;if(q.length!==ae.length||q[0]!==n.COLOR_ATTACHMENT0){for(let Ae=0,Be=ae.length;Ae<Be;Ae++)q[Ae]=n.COLOR_ATTACHMENT0+Ae;q.length=ae.length,fe=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,fe=!0);fe&&n.drawBuffers(q)}function st(N){return v!==N?(n.useProgram(N),v=N,!0):!1}let ft={[wr]:n.FUNC_ADD,[Gp]:n.FUNC_SUBTRACT,[Vp]:n.FUNC_REVERSE_SUBTRACT};ft[Qp]=n.MIN,ft[Wp]=n.MAX;let qe={[Xp]:n.ZERO,[Yp]:n.ONE,[qp]:n.SRC_COLOR,[Nu]:n.SRC_ALPHA,[em]:n.SRC_ALPHA_SATURATE,[jp]:n.DST_COLOR,[Kp]:n.DST_ALPHA,[Jp]:n.ONE_MINUS_SRC_COLOR,[Ou]:n.ONE_MINUS_SRC_ALPHA,[$p]:n.ONE_MINUS_DST_COLOR,[Zp]:n.ONE_MINUS_DST_ALPHA,[tm]:n.CONSTANT_COLOR,[nm]:n.ONE_MINUS_CONSTANT_COLOR,[im]:n.CONSTANT_ALPHA,[sm]:n.ONE_MINUS_CONSTANT_ALPHA};function Zt(N,j,q,fe,ae,Ae,Be,Je,oe,Ie){if(N===ds){m===!0&&(He(n.BLEND),m=!1);return}if(m===!1&&(xe(n.BLEND),m=!0),N!==Hp){if(N!==p||Ie!==y){if((w!==wr||I!==wr)&&(n.blendEquation(n.FUNC_ADD),w=wr,I=wr),Ie)switch(N){case wo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ps:n.blendFunc(n.ONE,n.ONE);break;case Fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ne("WebGLState: Invalid blending: ",N);break}else switch(N){case wo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fu:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uu:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",N);break}C=null,b=null,T=null,g=null,x.set(0,0,0),L=0,p=N,y=Ie}return}ae=ae||j,Ae=Ae||q,Be=Be||fe,(j!==w||ae!==I)&&(n.blendEquationSeparate(ft[j],ft[ae]),w=j,I=ae),(q!==C||fe!==b||Ae!==T||Be!==g)&&(n.blendFuncSeparate(qe[q],qe[fe],qe[Ae],qe[Be]),C=q,b=fe,T=Ae,g=Be),(Je.equals(x)===!1||oe!==L)&&(n.blendColor(Je.r,Je.g,Je.b,oe),x.copy(Je),L=oe),p=N,y=!1}function Nt(N,j){N.side===mn?He(n.CULL_FACE):xe(n.CULL_FACE);let q=N.side===pn;j&&(q=!q),bn(q),N.blending===wo&&N.transparent===!1?Zt(ds):Zt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let fe=N.stencilWrite;a.setTest(fe),fe&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Gt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function bn(N){P!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),P=N)}function _t(N){N!==Op?(xe(n.CULL_FACE),N!==B&&(N===Lu?n.cullFace(n.BACK):N===kp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),B=N}function Zn(N){N!==F&&(H&&n.lineWidth(N),F=N)}function Gt(N,j,q){N?(xe(n.POLYGON_OFFSET_FILL),(R!==j||O!==q)&&(R=j,O=q,o.getReversed()&&(j=-j,q=-q),n.polygonOffset(j,q))):He(n.POLYGON_OFFSET_FILL)}function Sn(N){N?xe(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function Vn(N){N===void 0&&(N=n.TEXTURE0+G-1),$!==N&&(n.activeTexture(N),$=N)}function jt(N,j,q){q===void 0&&($===null?q=n.TEXTURE0+G-1:q=$);let fe=ie[q];fe===void 0&&(fe={type:void 0,texture:void 0},ie[q]=fe),(fe.type!==N||fe.texture!==j)&&($!==q&&(n.activeTexture(q),$=q),n.bindTexture(N,j||De[N]),fe.type=N,fe.texture=j)}function z(){let N=ie[$];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Un(){try{n.compressedTexImage2D(...arguments)}catch(N){Ne("WebGLState:",N)}}function mt(){try{n.compressedTexImage3D(...arguments)}catch(N){Ne("WebGLState:",N)}}function ut(){try{n.texSubImage2D(...arguments)}catch(N){Ne("WebGLState:",N)}}function de(){try{n.texSubImage3D(...arguments)}catch(N){Ne("WebGLState:",N)}}function $t(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Ne("WebGLState:",N)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Ne("WebGLState:",N)}}function Ge(){try{n.texStorage2D(...arguments)}catch(N){Ne("WebGLState:",N)}}function D(){try{n.texStorage3D(...arguments)}catch(N){Ne("WebGLState:",N)}}function _(){try{n.texImage2D(...arguments)}catch(N){Ne("WebGLState:",N)}}function Q(){try{n.texImage3D(...arguments)}catch(N){Ne("WebGLState:",N)}}function se(N){return A[N]!==void 0?A[N]:n.getParameter(N)}function ee(N,j){A[N]!==j&&(n.pixelStorei(N,j),A[N]=j)}function ce(N){J.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function me(N){he.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),he.copy(N))}function K(N,j){let q=c.get(j);q===void 0&&(q=new WeakMap,c.set(j,q));let fe=q.get(N);fe===void 0&&(fe=n.getUniformBlockIndex(j,N.name),n.uniformBlockBinding(j,fe,fe),q.set(N,fe))}function Z(N,j,q){let ae=c.get(j).get(N);l[ae]!==q&&(n.bindBufferBase(n.UNIFORM_BUFFER,ae,q),l[ae]=q)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},A={},$=null,ie={},u={},l={},f=new WeakMap,d=[],v=null,m=!1,p=null,w=null,C=null,b=null,I=null,T=null,g=null,x=new le(0,0,0),L=0,y=!1,P=null,B=null,F=null,R=null,O=null,J.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xe,disable:He,bindFramebuffer:Ut,drawBuffers:Fe,useProgram:st,setBlending:Zt,setMaterial:Nt,setFlipSided:bn,setCullFace:_t,setLineWidth:Zn,setPolygonOffset:Gt,setScissorTest:Sn,activeTexture:Vn,bindTexture:jt,unbindTexture:z,compressedTexImage2D:Un,compressedTexImage3D:mt,texImage2D:_,texImage3D:Q,pixelStorei:ee,getParameter:se,updateUBOMapping:K,uniformBlockBinding:Z,texStorage2D:Ge,texStorage3D:D,texSubImage2D:ut,texSubImage3D:de,compressedTexSubImage2D:$t,compressedTexSubImage3D:Ue,scissor:ce,viewport:me,reset:ue}}function Xw(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,h=new WeakMap,A=new Set,u,f=new WeakMap,d=new Set,v=new FinalizationRegistry(D=>d.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,_){return m?new OffscreenCanvas(D,_):Ma("canvas")}function w(D,_,Q){let se=1,ee=Ge(D);if((ee.width>Q||ee.height>Q)&&(se=Q/Math.max(ee.width,ee.height)),se<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ce=Math.floor(se*ee.width),me=Math.floor(se*ee.height);u===void 0&&(u=p(ce,me));let K=_?p(ce,me):u;return K.width=ce,K.height=me,K.getContext("2d").drawImage(D,0,0,ce,me),Le("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ce+"x"+me+")."),K}else return"data"in D&&Le("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),D;return D}function C(D){return D.generateMipmaps}function b(D){n.generateMipmap(D)}function I(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(D,_,Q,se,ee,ce=!1){if(D!==null){if(n[D]!==void 0)return n[D];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let me;se&&(me=e.get("EXT_texture_norm16"),me||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=_;if(_===n.RED&&(Q===n.FLOAT&&(K=n.R32F),Q===n.HALF_FLOAT&&(K=n.R16F),Q===n.UNSIGNED_BYTE&&(K=n.R8),Q===n.UNSIGNED_SHORT&&me&&(K=me.R16_EXT),Q===n.SHORT&&me&&(K=me.R16_SNORM_EXT)),_===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(K=n.R8UI),Q===n.UNSIGNED_SHORT&&(K=n.R16UI),Q===n.UNSIGNED_INT&&(K=n.R32UI),Q===n.BYTE&&(K=n.R8I),Q===n.SHORT&&(K=n.R16I),Q===n.INT&&(K=n.R32I)),_===n.RG&&(Q===n.FLOAT&&(K=n.RG32F),Q===n.HALF_FLOAT&&(K=n.RG16F),Q===n.UNSIGNED_BYTE&&(K=n.RG8),Q===n.UNSIGNED_SHORT&&me&&(K=me.RG16_EXT),Q===n.SHORT&&me&&(K=me.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(K=n.RG8UI),Q===n.UNSIGNED_SHORT&&(K=n.RG16UI),Q===n.UNSIGNED_INT&&(K=n.RG32UI),Q===n.BYTE&&(K=n.RG8I),Q===n.SHORT&&(K=n.RG16I),Q===n.INT&&(K=n.RG32I)),_===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(K=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(K=n.RGB16UI),Q===n.UNSIGNED_INT&&(K=n.RGB32UI),Q===n.BYTE&&(K=n.RGB8I),Q===n.SHORT&&(K=n.RGB16I),Q===n.INT&&(K=n.RGB32I)),_===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),Q===n.UNSIGNED_INT&&(K=n.RGBA32UI),Q===n.BYTE&&(K=n.RGBA8I),Q===n.SHORT&&(K=n.RGBA16I),Q===n.INT&&(K=n.RGBA32I)),_===n.RGB&&(Q===n.UNSIGNED_SHORT&&me&&(K=me.RGB16_EXT),Q===n.SHORT&&me&&(K=me.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),_===n.RGBA){let Z=ce?wa:Ze.getTransfer(ee);Q===n.FLOAT&&(K=n.RGBA32F),Q===n.HALF_FLOAT&&(K=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(K=Z===at?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&me&&(K=me.RGBA16_EXT),Q===n.SHORT&&me&&(K=me.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function g(D,_){let Q;return D?_===null||_===Di||_===Sr?Q=n.DEPTH24_STENCIL8:_===ri?Q=n.DEPTH32F_STENCIL8:_===bo&&(Q=n.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Di||_===Sr?Q=n.DEPTH_COMPONENT24:_===ri?Q=n.DEPTH_COMPONENT32F:_===bo&&(Q=n.DEPTH_COMPONENT16),Q}function x(D,_){return C(D)===!0||D.isFramebufferTexture&&D.minFilter!==fn&&D.minFilter!==kn?Math.log2(Math.max(_.width,_.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?_.mipmaps.length:1}function L(D){let _=new WeakRef(D);i.get(D).__ref=_,d.add(_),v.register(D,_,_)}function y(D){let _=i.get(D).__ref;_!==void 0&&(d.delete(_),v.unregister(_))}function P(D){F(D.target)}function B(D){R(D.target)}function F(D){D.removeEventListener("dispose",P),y(D),G(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&A.delete(D)}function R(D){D.removeEventListener("dispose",B),y(D),te(D)}function O(){for(let D of d){let _=D.deref();_!==void 0&&(_.isRenderTarget===!0?R(_):F(_))}d.clear(),A.clear()}function G(D){let _=i.get(D);if(_.__webglInit===void 0)return;let Q=D.source,se=f.get(Q);if(se){let ee=se[_.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&H(D),Object.keys(se).length===0&&f.delete(Q)}i.remove(D)}function H(D){let _=i.get(D);n.deleteTexture(_.__webglTexture);let Q=D.source,se=f.get(Q);delete se[_.__cacheKey],o.memory.textures--}function te(D){let _=i.get(D);_.__depthDisposeCallback&&_.__depthDisposeCallback();let Q=D.depthTexture;if(Q&&Q.renderTarget===D&&F(Q),D.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(_.__webglFramebuffer[ee]))for(let ce=0;ce<_.__webglFramebuffer[ee].length;ce++)n.deleteFramebuffer(_.__webglFramebuffer[ee][ce]);else n.deleteFramebuffer(_.__webglFramebuffer[ee]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[ee])}else{if(Array.isArray(_.__webglFramebuffer))for(let ee=0;ee<_.__webglFramebuffer.length;ee++)n.deleteFramebuffer(_.__webglFramebuffer[ee]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ee=0;ee<_.__webglColorRenderbuffer.length;ee++)_.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[ee]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let se=D.textures;for(let ee=0,ce=se.length;ee<ce;ee++){let me=i.get(se[ee]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),o.memory.textures--),i.remove(se[ee])}i.remove(D)}let X=0;function $(){X=0}function ie(){return X}function ve(D){X=D}function Re(){let D=X;return D>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,D}function J(D){let _=[];return _.push(D.wrapS),_.push(D.wrapT),_.push(D.wrapR||0),_.push(D.magFilter),_.push(D.minFilter),_.push(D.anisotropy),_.push(D.internalFormat),_.push(D.format),_.push(D.type),_.push(D.generateMipmaps),_.push(D.mipmapsAutoUpdate),_.push(D.premultiplyAlpha),_.push(D.flipY),_.push(D.unpackAlignment),_.push(D.colorSpace),_.join()}function he(D,_){let Q=i.get(D);if(D.isVideoTexture&&$t(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Q.__version!==D.version){let se=D.image;if(se===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{Nt(Q,D,_);return}}else D.isExternalTexture&&(Q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+_)}function be(D,_){let Q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){Nt(Q,D,_);return}else D.isExternalTexture&&(Q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+_)}function De(D,_){let Q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){Nt(Q,D,_);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+_)}function xe(D,_){let Q=i.get(D);if(D.version>0&&Q.__version!==D.version){bn(Q,D,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+_)}let He={[Vs]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[bc]:n.MIRRORED_REPEAT},Ut={[fn]:n.NEAREST,[lm]:n.NEAREST_MIPMAP_NEAREST,[Ka]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[Yc]:n.LINEAR_MIPMAP_NEAREST,[si]:n.LINEAR_MIPMAP_LINEAR},Fe={[um]:n.NEVER,[qu]:n.ALWAYS,[fm]:n.LESS,[Xu]:n.LEQUAL,[dm]:n.EQUAL,[Yu]:n.GEQUAL,[pm]:n.GREATER,[mm]:n.NOTEQUAL};function st(D,_){if(_.type===ri&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===kn||_.magFilter===Yc||_.magFilter===Ka||_.magFilter===si||_.minFilter===kn||_.minFilter===Yc||_.minFilter===Ka||_.minFilter===si)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,He[_.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,He[_.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,He[_.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Ut[_.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Ut[_.minFilter]),_.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Fe[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===fn||_.minFilter!==Ka&&_.minFilter!==si||_.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function ft(D,_){let Q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,_.addEventListener("dispose",P),L(_));let se=_.source,ee=f.get(se);ee===void 0&&(ee={},f.set(se,ee));let ce=J(_);if(ce!==D.__cacheKey){ee[ce]===void 0&&(ee[ce]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ee[ce].usedTimes++;let me=ee[D.__cacheKey];me!==void 0&&(ee[D.__cacheKey].usedTimes--,me.usedTimes===0&&H(_)),D.__cacheKey=ce,D.__webglTexture=ee[ce].texture}return Q}function qe(D,_,Q){return Math.floor(Math.floor(D/Q)/_)}function Zt(D,_,Q,se){let ce=D.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,Q,se,_.data);else{ce.sort((N,j)=>N.start-j.start);let me=0;for(let N=1;N<ce.length;N++){let j=ce[me],q=ce[N],fe=j.start+j.count,ae=qe(q.start,_.width,4),Ae=qe(j.start,_.width,4);q.start<=fe+1&&ae===Ae&&qe(q.start+q.count-1,_.width,4)===ae?j.count=Math.max(j.count,q.start+q.count-j.start):(++me,ce[me]=q)}ce.length=me+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),Z=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let N=0,j=ce.length;N<j;N++){let q=ce[N],fe=Math.floor(q.start/4),ae=Math.ceil(q.count/4),Ae=fe%_.width,Be=Math.floor(fe/_.width),Je=ae,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(n.TEXTURE_2D,0,Ae,Be,Je,oe,Q,se,_.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function Nt(D,_,Q){let se=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(se=n.TEXTURE_3D);let ee=ft(D,_),ce=_.source;t.bindTexture(se,D.__webglTexture,n.TEXTURE0+Q);let me=i.get(ce);if(ce.version!==me.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let oe=Ze.getPrimaries(Ze.workingColorSpace),Ie=_.colorSpace===gs?null:Ze.getPrimaries(_.colorSpace),Xe=_.colorSpace===gs||oe===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let Z=w(_.image,!1,s.maxTextureSize);Z=Ue(_,Z);let ue=r.convert(_.format,_.colorSpace),N=r.convert(_.type),j=T(_.internalFormat,ue,N,_.normalized,_.colorSpace,_.isVideoTexture);st(se,_);let q,fe=_.mipmaps,ae=_.isVideoTexture!==!0,Ae=me.__version===void 0||ee===!0,Be=ce.dataReady,Je=x(_,Z);if(_.isDepthTexture)j=g(_.format===ms,_.type),Ae&&(ae?t.texStorage2D(n.TEXTURE_2D,1,j,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,j,Z.width,Z.height,0,ue,N,null));else if(_.isDataTexture)if(fe.length>0){ae&&Ae&&t.texStorage2D(n.TEXTURE_2D,Je,j,fe[0].width,fe[0].height);for(let oe=0,Ie=fe.length;oe<Ie;oe++)q=fe[oe],ae?Be&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,q.width,q.height,ue,N,q.data):t.texImage2D(n.TEXTURE_2D,oe,j,q.width,q.height,0,ue,N,q.data);_.generateMipmaps=!1}else ae?(Ae&&t.texStorage2D(n.TEXTURE_2D,Je,j,Z.width,Z.height),Be&&Zt(_,Z,ue,N)):t.texImage2D(n.TEXTURE_2D,0,j,Z.width,Z.height,0,ue,N,Z.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ae&&Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,j,fe[0].width,fe[0].height,Z.depth);for(let oe=0,Ie=fe.length;oe<Ie;oe++)if(q=fe[oe],_.format!==pi)if(ue!==null)if(ae){if(Be)if(_.layerUpdates.size>0){let Xe=rf(q.width,q.height,_.format,_.type);for(let _e of _.layerUpdates){let dt=q.data.subarray(_e*Xe/q.data.BYTES_PER_ELEMENT,(_e+1)*Xe/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,_e,q.width,q.height,1,ue,dt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,q.width,q.height,Z.depth,ue,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,j,q.width,q.height,Z.depth,0,q.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,q.width,q.height,Z.depth,ue,N,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,j,q.width,q.height,Z.depth,0,ue,N,q.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ae&&Ae&&t.texStorage2D(n.TEXTURE_2D,Je,j,fe[0].width,fe[0].height);for(let oe=0,Ie=fe.length;oe<Ie;oe++)q=fe[oe],_.format!==pi?ue!==null?ae?Be&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,q.width,q.height,ue,q.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,j,q.width,q.height,0,q.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Be&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,q.width,q.height,ue,N,q.data):t.texImage2D(n.TEXTURE_2D,oe,j,q.width,q.height,0,ue,N,q.data)}else if(_.isDataArrayTexture)if(ae){if(Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,j,Z.width,Z.height,Z.depth),Be)if(_.layerUpdates.size>0){let oe=rf(Z.width,Z.height,_.format,_.type);for(let Ie of _.layerUpdates){let Xe=Z.data.subarray(Ie*oe/Z.data.BYTES_PER_ELEMENT,(Ie+1)*oe/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ie,Z.width,Z.height,1,ue,N,Xe)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ue,N,Z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,j,Z.width,Z.height,Z.depth,0,ue,N,Z.data);else if(_.isData3DTexture)ae?(Ae&&t.texStorage3D(n.TEXTURE_3D,Je,j,Z.width,Z.height,Z.depth),Be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ue,N,Z.data)):t.texImage3D(n.TEXTURE_3D,0,j,Z.width,Z.height,Z.depth,0,ue,N,Z.data);else if(_.isFramebufferTexture){if(Ae)if(ae)t.texStorage2D(n.TEXTURE_2D,Je,j,Z.width,Z.height);else{let oe=Z.width,Ie=Z.height;for(let Xe=0;Xe<Je;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,j,oe,Ie,0,ue,N,null),oe>>=1,Ie>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),Z.parentNode!==oe){oe.appendChild(Z),A.add(_),oe.onpaint=Ie=>{let Xe=Ie.changedElements;for(let _e of A)Xe.includes(_e.image)&&(_e.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Z);else{let Xe=n.RGBA,_e=n.RGBA,dt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Xe,_e,dt,Z)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ae&&Ae){let oe=Ge(fe[0]);t.texStorage2D(n.TEXTURE_2D,Je,j,oe.width,oe.height)}for(let oe=0,Ie=fe.length;oe<Ie;oe++)q=fe[oe],ae?Be&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ue,N,q):t.texImage2D(n.TEXTURE_2D,oe,j,ue,N,q);_.generateMipmaps=!1}else if(ae){if(Ae){let oe=Ge(Z);t.texStorage2D(n.TEXTURE_2D,Je,j,oe.width,oe.height)}Be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,N,Z)}else t.texImage2D(n.TEXTURE_2D,0,j,ue,N,Z);C(_)&&_.mipmapsAutoUpdate===!0&&b(se),me.__version=ce.version,_.onUpdate&&_.onUpdate(_)}D.__version=_.version}function bn(D,_,Q){if(_.image.length!==6)return;let se=ft(D,_),ee=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+Q);let ce=i.get(ee);if(ee.version!==ce.__version||se===!0){t.activeTexture(n.TEXTURE0+Q);let me=Ze.getPrimaries(Ze.workingColorSpace),K=_.colorSpace===gs?null:Ze.getPrimaries(_.colorSpace),Z=_.colorSpace===gs||me===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ue=_.isCompressedTexture||_.image[0].isCompressedTexture,N=_.image[0]&&_.image[0].isDataTexture,j=[];for(let _e=0;_e<6;_e++)!ue&&!N?j[_e]=w(_.image[_e],!0,s.maxCubemapSize):j[_e]=N?_.image[_e].image:_.image[_e],j[_e]=Ue(_,j[_e]);let q=j[0],fe=r.convert(_.format,_.colorSpace),ae=r.convert(_.type),Ae=T(_.internalFormat,fe,ae,_.normalized,_.colorSpace),Be=_.isVideoTexture!==!0,Je=ce.__version===void 0||se===!0,oe=ee.dataReady,Ie=x(_,q);st(n.TEXTURE_CUBE_MAP,_);let Xe;if(_.isDepthTexture){if(Ae=g(_.format===ms,_.type),Je)if(Be)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ae,q.width,q.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Ae,q.width,q.height,0,fe,ae,null)}else if(ue){Be&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,Ae,q.width,q.height);for(let _e=0;_e<6;_e++){Xe=j[_e].mipmaps;for(let dt=0;dt<Xe.length;dt++){let cn=Xe[dt];_.format!==pi?fe!==null?Be?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt,0,0,cn.width,cn.height,fe,cn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt,Ae,cn.width,cn.height,0,cn.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt,0,0,cn.width,cn.height,fe,ae,cn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt,Ae,cn.width,cn.height,0,fe,ae,cn.data)}}}else{if(Xe=_.mipmaps,Be&&Je){Xe.length>0&&Ie++;let _e=Ge(j[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,Ae,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(N){Be?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,j[_e].width,j[_e].height,fe,ae,j[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Ae,j[_e].width,j[_e].height,0,fe,ae,j[_e].data);for(let dt=0;dt<Xe.length;dt++){let Us=Xe[dt].image[_e].image;Be?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt+1,0,0,Us.width,Us.height,fe,ae,Us.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt+1,Ae,Us.width,Us.height,0,fe,ae,Us.data)}}else{Be?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,fe,ae,j[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Ae,fe,ae,j[_e]);for(let dt=0;dt<Xe.length;dt++){let cn=Xe[dt];Be?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt+1,0,0,fe,ae,cn.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt+1,Ae,fe,ae,cn.image[_e])}}}C(_)&&_.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),ce.__version=ee.version,_.onUpdate&&_.onUpdate(_)}D.__version=_.version}function _t(D,_,Q,se,ee,ce){let me=r.convert(Q.format,Q.colorSpace),K=r.convert(Q.type),Z=T(Q.internalFormat,me,K,Q.normalized,Q.colorSpace),ue=i.get(_),N=i.get(Q);if(N.__renderTarget=_,!ue.__hasExternalTextures){let j=Math.max(1,_.width>>ce),q=Math.max(1,_.height>>ce);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,ce,Z,j,q,_.depth,0,me,K,null):t.texImage2D(ee,ce,Z,j,q,0,me,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),de(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ee,N.__webglTexture,0,ut(_)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ee,N.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Zn(D,_,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,D),_.depthBuffer){let se=_.depthTexture,ee=se&&se.isDepthTexture?se.type:null,ce=g(_.stencilBuffer,ee),me=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;de(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut(_),ce,_.width,_.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut(_),ce,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ce,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,D)}else{let se=_.textures;for(let ee=0;ee<se.length;ee++){let ce=se[ee],me=r.convert(ce.format,ce.colorSpace),K=r.convert(ce.type),Z=T(ce.internalFormat,me,K,ce.normalized,ce.colorSpace);de(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut(_),Z,_.width,_.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut(_),Z,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Z,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Gt(D,_,Q){let se=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(_.depthTexture);ee.__renderTarget=_;let ce=se?_.depthTexture.image[0]:_.depthTexture.image;(!ee.__webglTexture||ce.width!==_.width||ce.height!==_.height)&&(ce.width=_.width,ce.height=_.height,_.depthTexture.needsUpdate=!0),se?xe(_.depthTexture,0):he(_.depthTexture,0);let me=ee.__webglTexture,K=ut(_),Z=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,ue=_.depthTexture.format===ms?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===cs)de(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,Z,me,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ue,Z,me,0);else if(_.depthTexture.format===ms)de(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,Z,me,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ue,Z,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Sn(D){let _=i.get(D),Q=D.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==D.depthTexture){let se=D.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),se){let ee=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,se.removeEventListener("dispose",ee)};se.addEventListener("dispose",ee),_.__depthDisposeCallback=ee}_.__boundDepthTexture=se}if(D.depthTexture&&!_.__autoAllocateDepthBuffer)if(Q)for(let se=0;se<6;se++)Gt(_.__webglFramebuffer[se],D,se);else D.texture.mipmaps.length>0?Gt(_.__webglFramebuffer[0],D,0):Gt(_.__webglFramebuffer,D,0);else if(Q){_.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[se]),_.__webglDepthbuffer[se]===void 0)_.__webglDepthbuffer[se]=n.createRenderbuffer(),Zn(_.__webglDepthbuffer[se],D,!1);else{let ee=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=_.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ce)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Zn(_.__webglDepthbuffer,D,!1);else{let ee=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Vn(D,_,Q){let se=i.get(D);_!==void 0&&_t(se.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Sn(D)}function jt(D){let _=D.texture,Q=i.get(D),se=i.get(_);D.addEventListener("dispose",B),L(D);let ee=D.textures,ce=D.isWebGLCubeRenderTarget===!0,me=ee.length>1;if(me||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=_.version,o.memory.textures++),ce){Q.__webglFramebuffer=[];for(let K=0;K<6;K++)if(_.mipmaps.length>0){Q.__webglFramebuffer[K]=[];for(let Z=0;Z<_.mipmaps.length;Z++)Q.__webglFramebuffer[K][Z]=n.createFramebuffer()}else Q.__webglFramebuffer[K]=n.createFramebuffer()}else{if(_.mipmaps.length>0){Q.__webglFramebuffer=[];for(let K=0;K<_.mipmaps.length;K++)Q.__webglFramebuffer[K]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(me)for(let K=0,Z=ee.length;K<Z;K++){let ue=i.get(ee[K]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&de(D)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){let Z=ee[K];Q.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[K]);let ue=r.convert(Z.format,Z.colorSpace),N=r.convert(Z.type),j=T(Z.internalFormat,ue,N,Z.normalized,Z.colorSpace,D.isXRRenderTarget===!0),q=ut(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,j,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,Q.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),Zn(Q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),st(n.TEXTURE_CUBE_MAP,_);for(let K=0;K<6;K++)if(_.mipmaps.length>0)for(let Z=0;Z<_.mipmaps.length;Z++)_t(Q.__webglFramebuffer[K][Z],D,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else _t(Q.__webglFramebuffer[K],D,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);C(_)?b(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(me){for(let K=0,Z=ee.length;K<Z;K++){let ue=ee[K],N=i.get(ue),j=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(j=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,N.__webglTexture),st(j,ue),_t(Q.__webglFramebuffer,D,ue,n.COLOR_ATTACHMENT0+K,j,0),C(ue)&&b(j)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(K=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,se.__webglTexture),st(K,_),_.mipmaps.length>0)for(let Z=0;Z<_.mipmaps.length;Z++)_t(Q.__webglFramebuffer[Z],D,_,n.COLOR_ATTACHMENT0,K,Z);else _t(Q.__webglFramebuffer,D,_,n.COLOR_ATTACHMENT0,K,0);C(_)?b(K):_.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Sn(D)}function z(D){let _=D.textures;for(let Q=0,se=_.length;Q<se;Q++){let ee=_[Q];if(C(ee)&&ee.mipmapsAutoUpdate===!0){let ce=I(D),me=i.get(ee).__webglTexture;t.bindTexture(ce,me),b(ce),t.unbindTexture()}}}let Un=[];function mt(D){if(D.samples>0){if(de(D)===!1){let _=D.textures,Q=D.width,se=D.height,ee=n.COLOR_BUFFER_BIT,ce=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(D),K=_.length>1;if(K)for(let ue=0;ue<_.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ue=0;ue<_.length;ue++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[ue]);let N=i.get(_[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,Q,se,0,0,Q,se,ee,n.NEAREST),l===!0&&(Un.length=0,Un.push(n.COLOR_ATTACHMENT0+ue),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Un.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Un))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let ue=0;ue<_.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,me.__webglColorRenderbuffer[ue]);let N=i.get(_[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let _=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function ut(D){return Math.min(s.maxSamples,D.samples)}function de(D){let _=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function $t(D){let _=o.render.frame;h.get(D)!==_&&(h.set(D,_),D.update())}function Ue(D,_){let Q=D.colorSpace,se=D.format,ee=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Q!==_a&&Q!==gs&&(Ze.getTransfer(Q)===at?(se!==pi||ee!==Qn)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",Q)),_}function Ge(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Re,this.resetTextureUnits=$,this.getTextureUnits=ie,this.setTextureUnits=ve,this.setTexture2D=he,this.setTexture2DArray=be,this.setTexture3D=De,this.setTextureCube=xe,this.rebindTextures=Vn,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Sn,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=de,this.dispose=O}function Yw(n,e){function t(i,s=gs){let r,o=Ze.getTransfer(s);if(i===Qn)return n.UNSIGNED_BYTE;if(i===Jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zu)return n.BYTE;if(i===Hu)return n.SHORT;if(i===bo)return n.UNSIGNED_SHORT;if(i===qc)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===nn)return n.HALF_FLOAT;if(i===Qu)return n.ALPHA;if(i===Wu)return n.RGB;if(i===pi)return n.RGBA;if(i===cs)return n.DEPTH_COMPONENT;if(i===ms)return n.DEPTH_STENCIL;if(i===Zc)return n.RED;if(i===jc)return n.RED_INTEGER;if(i===Ks)return n.RG;if(i===$c)return n.RG_INTEGER;if(i===eA)return n.RGBA_INTEGER;if(i===Za||i===ja||i===$a||i===el)if(o===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===el)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tA||i===nA||i===iA||i===sA)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===tA)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nA)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===iA)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sA)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rA||i===oA||i===aA||i===lA||i===cA||i===tl||i===AA)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rA||i===oA)return o===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===aA)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===lA)return r.COMPRESSED_R11_EAC;if(i===cA)return r.COMPRESSED_SIGNED_R11_EAC;if(i===tl)return r.COMPRESSED_RG11_EAC;if(i===AA)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hA||i===uA||i===fA||i===dA||i===pA||i===mA||i===gA||i===vA||i===xA||i===yA||i===_A||i===wA||i===MA||i===bA)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hA)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uA)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fA)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dA)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pA)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mA)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gA)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vA)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xA)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yA)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_A)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wA)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===MA)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bA)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===SA||i===EA||i===TA)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===SA)return o===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===EA)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===TA)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===CA||i===PA||i===nl||i===BA)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===CA)return r.COMPRESSED_RED_RGTC1_EXT;if(i===PA)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===BA)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function Zw(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,tf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,C,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),A(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),d(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,C):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=e.get(p),C=w.envMap,b=w.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(Kw.makeRotationFromEuler(b)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(n0),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,C){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=C*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function A(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jw(n,e,t,i){let s={},r={};function o(w,C){let b=C.program;i.uniformBlockBinding(w,b,s[w.id])}function a(w,C){let b=s[w.id];b===void 0&&(d(w),b=l(w),s[w.id]=b,w.addEventListener("dispose",m));let I=C.program;i.updateUBOMapping(w,I);let T=e.render.frame;r[w.id]!==T&&(c(w),r[w.id]=T)}function l(w){let C=n.createBuffer(),b=w.__size,I=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,b,I),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(w){let C=s[w.id],b=w.uniforms,I=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let T=0,g=b.length;T<g;T++){let x=b[T];if(Array.isArray(x))for(let L=0,y=x.length;L<y;L++)h(x[L],T,L,I);else h(x,T,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(w,C,b,I){if(u(w,C,b,I)===!0){let T=w.__offset,g=w.value;if(Array.isArray(g)){let x=0;for(let L=0;L<g.length;L++){let y=g[L],P=v(y,!0);A(y,w.__data,x),x+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else A(g,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,w.__data)}}function A(w,C,b){typeof w=="number"||typeof w=="boolean"?C[b]=w:w.isMatrix3?(C[b]=w.elements[0],C[b+1]=w.elements[1],C[b+2]=w.elements[2],C[b+3]=0,C[b+4]=w.elements[3],C[b+5]=w.elements[4],C[b+6]=w.elements[5],C[b+7]=0,C[b+8]=w.elements[6],C[b+9]=w.elements[7],C[b+10]=w.elements[8],C[b+11]=0):ArrayBuffer.isView(w)?C.set(w.subarray(0,C.length-b),b):w.toArray(C,b)}function u(w,C,b,I){let T=w.value,g=C+"_"+b;if(Array.isArray(T)){I[g]===void 0&&(I[g]=[]);let x=I[g],L=!1;for(let y=0;y<T.length;y++)f(T[y],x,y)===!0&&(L=!0);return L}return f(T,I,g)}function f(w,C,b){if(C[b]===void 0)return typeof w=="number"||typeof w=="boolean"?C[b]=w:ArrayBuffer.isView(w)?C[b]=w.slice():C[b]=w.clone(),!0;{let I=C[b];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return C[b]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(I.equals(w)===!1)return I.copy(w),!0}}return!1}function d(w){let C=w.uniforms,b=0,I=16;for(let g=0,x=C.length;g<x;g++){let L=Array.isArray(C[g])?C[g]:[C[g]];for(let y=0,P=L.length;y<P;y++){let B=L[y],F=Array.isArray(B.value)?B.value:[B.value],R=Array.isArray(C[g])||Array.isArray(B.value),O=b;for(let H=0,te=F.length;H<te;H++){let X=F[H],$=v(X,R),ie=b%I,ve=ie%$.boundary,Re=ie+ve;b+=ve,Re!==0&&I-Re<$.storage&&(b+=I-Re),H===0&&(O=b),b+=$.storage}let G=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new G((b-O)/Float32Array.BYTES_PER_ELEMENT),B.__offset=O}}let T=b%I;return T>0&&(b+=I-T),w.__size=b,w.__cache={},this}function v(w,C){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=16,b.storage=48):w.isMatrix4?(b.boundary=16,b.storage=64):w.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(b.boundary=16,b.storage=w.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",w),C===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(w){let C=w.target;C.removeEventListener("dispose",m),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function p(){for(let w in s)n.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:p}}function eM(){return Qi===null&&(Qi=new mo($w,16,16,Ks,nn),Qi.name="DFG_LUT",Qi.minFilter=kn,Qi.magFilter=kn,Qi.wrapS=zi,Qi.wrapT=zi,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var gx,vx,xx,yx,_x,wx,Mx,bx,Sx,Ex,Tx,Cx,Px,Bx,Rx,Ix,Dx,Lx,Fx,Ux,Nx,Ox,kx,zx,Hx,Gx,Vx,Qx,Wx,Xx,Yx,qx,Jx,Kx,Zx,jx,$x,ey,ty,ny,iy,sy,ry,oy,ay,ly,cy,Ay,hy,uy,fy,dy,py,my,gy,vy,xy,yy,_y,wy,My,by,Sy,Ey,Ty,Cy,Py,By,Ry,Iy,Dy,Ly,Fy,Uy,Ny,Oy,ky,zy,Hy,Gy,Vy,Qy,Wy,Xy,Yy,qy,Jy,Ky,Zy,jy,$y,e1,t1,n1,i1,s1,r1,o1,a1,l1,c1,A1,h1,u1,f1,d1,p1,m1,g1,v1,x1,y1,_1,w1,M1,b1,S1,E1,T1,C1,P1,B1,R1,I1,D1,L1,F1,U1,N1,O1,k1,z1,H1,G1,V1,Q1,W1,X1,Y1,q1,J1,Ke,ye,Wi,DA,K1,Ym,rl,Sm,n_,i_,qm,Jm,s_,r_,o_,To,g_,Km,Zm,jm,$m,e0,t0,Pm,Bm,Rm,Im,Dm,df,pf,mf,uf,Eo,ow,aw,Um,hw,LA,gw,xw,_w,Mw,Sw,Cw,vf,xf,Uw,zw,Hw,Gw,Vw,Wm,il,ff,qw,Jw,yf,_f,Kw,n0,$w,Qi,FA,_n=At(()=>{hf();hf();gx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vx=`#ifdef USE_ALPHAHASH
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
#endif`,xx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_x=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mx=`#ifdef USE_AOMAP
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
#endif`,bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sx=`#ifdef USE_BATCHING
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
#endif`,Ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bx=`#ifdef USE_IRIDESCENCE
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
#endif`,Rx=`#ifdef USE_BUMPMAP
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
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zx=`#define PI 3.141592653589793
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
} // validated`,Hx=`vec3 transformedNormal = objectNormal;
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
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,$x=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ey=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ty=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ny=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iy=`#ifdef USE_GRADIENTMAP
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
}`,sy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ry=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ay=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fy=`PhysicalMaterial material;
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
#endif`,dy=`uniform sampler2D dfgLUT;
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
}`,py=`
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
#endif`,my=`#if defined( RE_IndirectDiffuse )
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
#endif`,gy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_y=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,My=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,by=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ey=`#if defined( USE_POINTS_UV )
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
#endif`,Ty=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Py=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,By=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ry=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iy=`#ifdef USE_MORPHTARGETS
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
#endif`,Dy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ly=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ky=`#ifdef USE_NORMALMAP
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
#endif`,zy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ky=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t1=`float getShadowMask() {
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
}`,n1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i1=`#ifdef USE_SKINNING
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
#endif`,s1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r1=`#ifdef USE_SKINNING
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
#endif`,o1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A1=`#ifdef USE_TRANSMISSION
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
#endif`,h1=`#ifdef USE_TRANSMISSION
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g1=`uniform sampler2D t2D;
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`uniform float backgroundBlurriness;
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w1=`#include <common>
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
}`,M1=`#if DEPTH_PACKING == 3200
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
}`,b1=`#define DISTANCE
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
}`,S1=`#define DISTANCE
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C1=`uniform float scale;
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
}`,P1=`uniform vec3 diffuse;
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
}`,B1=`#include <common>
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
}`,R1=`uniform vec3 diffuse;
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
}`,I1=`#define LAMBERT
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
}`,D1=`#define LAMBERT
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
}`,L1=`#define MATCAP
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
}`,F1=`#define MATCAP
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
}`,U1=`#define NORMAL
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
}`,N1=`#define NORMAL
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
}`,O1=`#define PHONG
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
}`,k1=`#define PHONG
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
}`,z1=`#define STANDARD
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
}`,H1=`#define STANDARD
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
}`,G1=`#define TOON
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
}`,V1=`#define TOON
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
}`,Q1=`uniform float size;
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
}`,W1=`uniform vec3 diffuse;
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
}`,X1=`#include <common>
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
}`,Y1=`uniform vec3 color;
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
}`,q1=`uniform float rotation;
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
}`,J1=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:gx,alphahash_pars_fragment:vx,alphamap_fragment:xx,alphamap_pars_fragment:yx,alphatest_fragment:_x,alphatest_pars_fragment:wx,aomap_fragment:Mx,aomap_pars_fragment:bx,batching_pars_vertex:Sx,batching_vertex:Ex,begin_vertex:Tx,beginnormal_vertex:Cx,bsdfs:Px,iridescence_fragment:Bx,bumpmap_pars_fragment:Rx,clipping_planes_fragment:Ix,clipping_planes_pars_fragment:Dx,clipping_planes_pars_vertex:Lx,clipping_planes_vertex:Fx,color_fragment:Ux,color_pars_fragment:Nx,color_pars_vertex:Ox,color_vertex:kx,common:zx,defaultnormal_vertex:Hx,displacementmap_pars_vertex:Gx,displacementmap_vertex:Vx,emissivemap_fragment:Qx,emissivemap_pars_fragment:Wx,colorspace_fragment:Xx,colorspace_pars_fragment:Yx,envmap_fragment:qx,envmap_common_pars_fragment:Jx,envmap_pars_fragment:Kx,envmap_pars_vertex:Zx,envmap_physical_pars_fragment:ly,envmap_vertex:jx,fog_vertex:$x,fog_pars_vertex:ey,fog_fragment:ty,fog_pars_fragment:ny,gradientmap_pars_fragment:iy,lightmap_pars_fragment:sy,lights_lambert_fragment:ry,lights_lambert_pars_fragment:oy,lights_pars_begin:ay,lights_toon_fragment:cy,lights_toon_pars_fragment:Ay,lights_phong_fragment:hy,lights_phong_pars_fragment:uy,lights_physical_fragment:fy,lights_physical_pars_fragment:dy,lights_fragment_begin:py,lights_fragment_maps:my,lights_fragment_end:gy,lightprobes_pars_fragment:vy,logdepthbuf_fragment:xy,logdepthbuf_pars_fragment:yy,logdepthbuf_pars_vertex:_y,logdepthbuf_vertex:wy,map_fragment:My,map_pars_fragment:by,map_particle_fragment:Sy,map_particle_pars_fragment:Ey,metalnessmap_fragment:Ty,metalnessmap_pars_fragment:Cy,morphinstance_vertex:Py,morphcolor_vertex:By,morphnormal_vertex:Ry,morphtarget_pars_vertex:Iy,morphtarget_vertex:Dy,normal_fragment_begin:Ly,normal_fragment_maps:Fy,normal_pars_fragment:Uy,normal_pars_vertex:Ny,normal_vertex:Oy,normalmap_pars_fragment:ky,clearcoat_normal_fragment_begin:zy,clearcoat_normal_fragment_maps:Hy,clearcoat_pars_fragment:Gy,iridescence_pars_fragment:Vy,opaque_fragment:Qy,packing:Wy,premultiplied_alpha_fragment:Xy,project_vertex:Yy,dithering_fragment:qy,dithering_pars_fragment:Jy,roughnessmap_fragment:Ky,roughnessmap_pars_fragment:Zy,shadowmap_pars_fragment:jy,shadowmap_pars_vertex:$y,shadowmap_vertex:e1,shadowmask_pars_fragment:t1,skinbase_vertex:n1,skinning_pars_vertex:i1,skinning_vertex:s1,skinnormal_vertex:r1,specularmap_fragment:o1,specularmap_pars_fragment:a1,tonemapping_fragment:l1,tonemapping_pars_fragment:c1,transmission_fragment:A1,transmission_pars_fragment:h1,uv_pars_fragment:u1,uv_pars_vertex:f1,uv_vertex:d1,worldpos_vertex:p1,background_vert:m1,background_frag:g1,backgroundCube_vert:v1,backgroundCube_frag:x1,cube_vert:y1,cube_frag:_1,depth_vert:w1,depth_frag:M1,distance_vert:b1,distance_frag:S1,equirect_vert:E1,equirect_frag:T1,linedashed_vert:C1,linedashed_frag:P1,meshbasic_vert:B1,meshbasic_frag:R1,meshlambert_vert:I1,meshlambert_frag:D1,meshmatcap_vert:L1,meshmatcap_frag:F1,meshnormal_vert:U1,meshnormal_frag:N1,meshphong_vert:O1,meshphong_frag:k1,meshphysical_vert:z1,meshphysical_frag:H1,meshtoon_vert:G1,meshtoon_frag:V1,points_vert:Q1,points_frag:W1,shadow_vert:X1,shadow_frag:Y1,sprite_vert:q1,sprite_frag:J1},ye={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Wi={basic:{uniforms:In([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:In([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:In([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:In([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:In([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new le(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:In([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:In([ye.points,ye.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:In([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:In([ye.common,ye.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:In([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:In([ye.sprite,ye.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:In([ye.common,ye.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:In([ye.lights,ye.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Wi.physical={uniforms:In([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};DA={r:0,b:0,g:0},K1=new ke,Ym=new ze;Ym.set(-1,0,0,0,1,0,0,0,1);rl=class extends Ot{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Da(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yn(5,5,5),r=new xt({name:"CubemapFromEquirect",uniforms:Er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:ds});r.uniforms.tEquirect.value=t;let o=new Oe(s,r),a=t.minFilter;return t.minFilter===si&&(t.minFilter=kn),new yo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Sm=256,n_=3,i_=20,qm=256,Jm=16,s_=3,r_=new U,o_=new le,To=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new yo(1,10,null),this._boxMesh=new Oe(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=r_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let A=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(o_));let m=new yo(i,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=A,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=d,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sm,ju(e))}_fromTexture(e,t){e.mapping===br||e.mapping===Mo?this._setSize(e.image.length===0?Sm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Em(e,!1,!1),i=Math.log2(e)-n_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Em(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===br||e.mapping===Mo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=a_(),this._integrationMaterial=l_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Jm);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-s_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(qm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=c_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};g_={[Qa]:"LINEAR_TONE_MAPPING",[Wa]:"REINHARD_TONE_MAPPING",[Xa]:"CINEON_TONE_MAPPING",[Ya]:"ACES_FILMIC_TONE_MAPPING",[Ja]:"AGX_TONE_MAPPING",[Mr]:"NEUTRAL_TONE_MAPPING",[qa]:"CUSTOM_TONE_MAPPING"};Km=new xn,Zm=new As(1,1),jm=new La(1),$m=new Sa,e0=new Cc,t0=new Da,Pm=[],Bm=[],Rm=new Float32Array(16),Im=new Float32Array(9),Dm=new Float32Array(4);df=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=O_(t.type)}},pf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sw(t.type)}},mf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},uf=/(\w+)(\])?(\[|\.)?/g;Eo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);rw(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};ow=37297,aw=0;Um=new ze;hw={[Qa]:"Linear",[Wa]:"Reinhard",[Xa]:"Cineon",[Ya]:"ACESFilmic",[Ja]:"AgX",[Mr]:"Neutral",[qa]:"Custom"};LA=new U;gw=/^[ \t]*#include +<([\w\d./]+)>/gm;xw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;_w={[_r]:"SHADOWMAP_TYPE_PCF",[_o]:"SHADOWMAP_TYPE_VSM"};Mw={[Mo]:"ENVMAP_MODE_REFRACTION"};Sw={[Va]:"ENVMAP_BLENDING_MULTIPLY",[rm]:"ENVMAP_BLENDING_MIX",[om]:"ENVMAP_BLENDING_ADD"};Cw=0,vf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xf(e),t.set(e,i)),i}},xf=class{constructor(e){this.id=Cw++,this.code=e,this.usedTimes=0}};Uw=0;zw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hw=`uniform sampler2D shadow_pass;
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
}`,Gw=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Vw=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Wm=new ke,il=new U,ff=new U;qw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jw=`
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

}`,yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Fa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new xt({vertexShader:qw,fragmentShader:Jw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_f=class extends Hi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,A=null,u=null,f=null,d=null,v=typeof XRWebGLBinding<"u",m=new yf,p={},w=t.getContextAttributes(),C=null,b=null,I=[],T=[],g=new Ce,x=null,L=null,y=new un;y.viewport=new pt;let P=new un;P.viewport=new pt;let B=[y,P],F=new Vc,R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let he=I[J];return he===void 0&&(he=new uo,I[J]=he),he.getTargetRaySpace()},this.getControllerGrip=function(J){let he=I[J];return he===void 0&&(he=new uo,I[J]=he),he.getGripSpace()},this.getHand=function(J){let he=I[J];return he===void 0&&(he=new uo,I[J]=he),he.getHandSpace()};function G(J){let he=T.indexOf(J.inputSource);if(he===-1)return;let be=I[he];be!==void 0&&(be.update(J.inputSource,J.frame,c||o),be.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",te);for(let J=0;J<I.length;J++){let he=T[J];he!==null&&(T[J]=null,I[J].disconnect(he))}R=null,O=null,m.reset();for(let J in p)delete p[J];if(e.setRenderTarget(C),f=null,u=null,A=null,s=null,b=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(g.width,g.height,!1),L!==null){let J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return A===null&&v&&(A=new XRWebGLBinding(s,t)),A},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",H),s.addEventListener("inputsourceschange",te),w.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,De=null,xe=null;w.depth&&(xe=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=w.stencil?ms:cs,De=w.stencil?Sr:Di);let He={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};A=this.getBinding(),u=A.createProjectionLayer(He),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Ot(u.textureWidth,u.textureHeight,{format:pi,type:Qn,depthTexture:new As(u.textureWidth,u.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let be={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ot(f.framebufferWidth,f.framebufferHeight,{format:pi,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Re.setContext(s),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(J){for(let he=0;he<J.removed.length;he++){let be=J.removed[he],De=T.indexOf(be);De>=0&&(T[De]=null,I[De].disconnect(be))}for(let he=0;he<J.added.length;he++){let be=J.added[he],De=T.indexOf(be);if(De===-1){for(let He=0;He<I.length;He++)if(He>=T.length){T.push(be),De=He;break}else if(T[He]===null){T[He]=be,De=He;break}if(De===-1)break}let xe=I[De];xe&&xe.connect(be)}}function X(J,he){he===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(he.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let he=J.near,be=J.far;m.texture!==null&&(m.depthNear>0&&(he=m.depthNear),m.depthFar>0&&(be=m.depthFar)),F.near=P.near=y.near=he,F.far=P.far=y.far=be,(R!==F.near||O!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),R=F.near,O=F.far),F.layers.mask=J.layers.mask|6,y.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;let De=J.parent,xe=F.cameras;X(F,De);for(let He=0;He<xe.length;He++)X(xe[He],De);F.projectionMatrix.copy(y.projectionMatrix),F.projectionMatrixInverse.copy(y.projectionMatrixInverse),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),$(J,F,De)};function $(J,he,be){be===null?J.matrix.copy(he.matrixWorld):(J.matrix.copy(be.matrixWorld),J.matrix.invert(),J.matrix.multiply(he.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(he.projectionMatrix),J.projectionMatrixInverse.copy(he.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ao*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(J){return p[J]};let ie=null;function ve(J,he){if(h=he.getViewerPose(c||o),d=he,h!==null){let be=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let De=!1;be.length!==F.cameras.length&&(F.cameras.length=0,De=!0);for(let Fe=0;Fe<be.length;Fe++){let st=be[Fe],ft=null;if(f!==null)ft=f.getViewport(st);else{let Zt=A.getViewSubImage(u,st);ft=Zt.viewport,Fe===0&&(e.setRenderTargetTextures(b,Zt.colorTexture,Zt.depthStencilTexture),e.setRenderTarget(b))}let qe=B[Fe];qe===void 0&&(qe=new un,qe.layers.enable(Fe),qe.viewport=new pt,B[Fe]=qe),qe.matrix.fromArray(st.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(st.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(ft.x,ft.y,ft.width,ft.height),Fe===0&&(F.matrix.copy(qe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),De===!0&&F.cameras.push(qe)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){A=i.getBinding();let Fe=A.getDepthInformation(be[0]);Fe&&Fe.isValid&&Fe.texture&&m.init(Fe,s.renderState)}if(xe&&xe.includes("camera-access")&&v){e.state.unbindTexture(),A=i.getBinding();for(let Fe=0;Fe<be.length;Fe++){let st=be[Fe].camera;if(st){let ft=p[st];ft||(ft=new Fa,p[st]=ft);let qe=A.getCameraImage(st);ft.sourceTexture=qe}}}}for(let be=0;be<I.length;be++){let De=T[be],xe=I[be];De!==null&&xe!==void 0&&xe.update(De,he,c||o)}ie&&ie(J,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),d=null}let Re=new Xm;Re.setAnimationLoop(ve),this.setAnimationLoop=function(J){ie=J},this.dispose=function(){}}},Kw=new ke,n0=new ze;n0.set(-1,0,0,0,1,0,0,0,1);$w=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;FA=class{constructor(e={}){let{canvas:t=gm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:A=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Qn}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let v=f,m=new Set([eA,$c,jc]),p=new Set([Qn,Di,bo,Sr,Jc,Kc]),w=new Uint32Array(4),C=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},I=null,T=null,g=[],x=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,P=!1,B=null,F=null,R=null,O=null;this._outputColorSpace=en;let G=0,H=0,te=null,X=-1,$=null,ie=new pt,ve=new pt,Re=null,J=new le(0),he=0,be=t.width,De=t.height,xe=1,He=null,Ut=null,Fe=new pt(0,0,be,De),st=new pt(0,0,be,De),ft=!1,qe=new Ws,Zt=new Pc,Nt=!1,bn=!1,_t=new ke,Zn=new U,Gt=new pt,Sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vn=!1;function jt(){return te===null?xe:1}let z=i;function Un(M,k){return t.getContext(M,k)}let mt,ut,de,$t,Ue,Ge,D,_,Q,se,ee,ce,me,K,Z,ue,N,j,q,fe,ae,Ae,Be;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:A};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),z===null){let k="webgl2";if(z=Un(k,M),z===null)throw Un(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(M){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ne("WebGLRenderer: "+M.message),M}function Je(){mt=new h_(z),mt.init(),ae=new Yw(z,mt),ut=new e_(z,mt,e,ae),de=new Ww(z,mt),ut.reversedDepthBuffer&&u&&de.buffers.depth.setReversed(!0),F=z.createFramebuffer(),R=z.createFramebuffer(),O=z.createFramebuffer(),$t=new d_(z),Ue=new Rw,Ge=new Xw(z,mt,de,Ue,ut,ae,$t),D=new A_(y),_=new mx(z),Ae=new j1(z,_),Q=new u_(z,_,$t,Ae),se=new m_(z,Q,_,Ae,$t),j=new p_(z,ut,Ge),Z=new t_(Ue),ee=new Bw(y,D,mt,ut,Ae,Z),ce=new Zw(y,Ue),me=new Dw,K=new kw(mt),N=new Z1(y,D,de,se,d,l),ue=new Qw(y,se,ut),Be=new jw(z,$t,ut,de),q=new $1(z,mt,$t),fe=new f_(z,mt,$t),$t.programs=ee.programs,y.capabilities=ut,y.extensions=mt,y.properties=Ue,y.renderLists=me,y.shadowMap=ue,y.state=de,y.info=$t}v!==Qn&&(L=new v_(v,t.width,t.height,a,s,r));let oe=new _f(y,z);this.xr=oe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let M=mt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=mt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(M){M!==void 0&&(xe=M,this.setSize(be,De,!1))},this.getSize=function(M){return M.set(be,De)},this.setSize=function(M,k,Y=!0){if(oe.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}be=M,De=k,t.width=Math.floor(M*xe),t.height=Math.floor(k*xe),Y===!0&&(t.style.width=M+"px",t.style.height=k+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,M,k)},this.getDrawingBufferSize=function(M){return M.set(be*xe,De*xe).floor()},this.setDrawingBufferSize=function(M,k,Y){be=M,De=k,xe=Y,t.width=Math.floor(M*Y),t.height=Math.floor(k*Y),this.setViewport(0,0,M,k)},this.setEffects=function(M){if(v===Qn){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let k=0;k<M.length;k++)if(M[k].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ie)},this.getViewport=function(M){return M.copy(Fe)},this.setViewport=function(M,k,Y,V){M.isVector4?Fe.set(M.x,M.y,M.z,M.w):Fe.set(M,k,Y,V),de.viewport(ie.copy(Fe).multiplyScalar(jt()).round())},this.getScissor=function(M){return M.copy(st)},this.setScissor=function(M,k,Y,V){M.isVector4?st.set(M.x,M.y,M.z,M.w):st.set(M,k,Y,V),de.scissor(ve.copy(st).multiplyScalar(jt()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(M){de.setScissorTest(ft=M)},this.setOpaqueSort=function(M){He=M},this.setTransparentSort=function(M){Ut=M},this.getClearColor=function(M){return M.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(M=!0,k=!0,Y=!0){let V=0;if(M){let W=!1;if(te!==null){let ge=te.texture.format;W=m.has(ge)}if(W){let ge=te.texture.type,Se=p.has(ge),pe=N.getClearColor(),we=N.getClearAlpha(),Pe=pe.r,Ve=pe.g,je=pe.b;Se?(w[0]=Pe,w[1]=Ve,w[2]=je,w[3]=we,z.clearBufferuiv(z.COLOR,0,w)):(C[0]=Pe,C[1]=Ve,C[2]=je,C[3]=we,z.clearBufferiv(z.COLOR,0,C))}else V|=z.COLOR_BUFFER_BIT}k&&(V|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),B=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),N.dispose(),me.dispose(),K.dispose(),Ge.dispose(),Ue.dispose(),D.dispose(),se.dispose(),Q.dispose(),Ae.dispose(),Be.dispose(),ee.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Xd),oe.removeEventListener("sessionend",Yd),ur.stop()};function Ie(M){M.preventDefault(),ba("WebGLRenderer: Context Lost."),P=!0}function Xe(){ba("WebGLRenderer: Context Restored."),P=!1;let M=$t.autoReset,k=ue.enabled,Y=ue.autoUpdate,V=ue.needsUpdate,W=ue.type;Je(),$t.autoReset=M,ue.enabled=k,ue.autoUpdate=Y,ue.needsUpdate=V,ue.type=W}function _e(M){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function dt(M){let k=M.target;k.removeEventListener("dispose",dt),cn(k)}function cn(M){Us(M),Ue.remove(M)}function Us(M){let k=Ue.get(M).programs;k!==void 0&&(k.forEach(function(Y){ee.releaseProgram(Y)}),M.isShaderMaterial&&ee.releaseShaderCache(M))}this.renderBufferDirect=function(M,k,Y,V,W,ge){k===null&&(k=Sn);let Se=W.isMesh&&W.matrixWorld.determinantAffine()<0,pe=cv(M,k,Y,V,W);de.setMaterial(V,Se);let we=Y.index,Pe=1;if(V.wireframe===!0){if(we=Q.getWireframeAttribute(Y),we===void 0)return;Pe=2}let Ve=Y.drawRange,je=Y.attributes.position,Ee=Ve.start*Pe,$e=(Ve.start+Ve.count)*Pe;ge!==null&&(Ee=Math.max(Ee,ge.start*Pe),$e=Math.min($e,(ge.start+ge.count)*Pe)),we!==null?(Ee=Math.max(Ee,0),$e=Math.min($e,we.count)):je!=null&&(Ee=Math.max(Ee,0),$e=Math.min($e,je.count));let Wt=$e-Ee;if(Wt<0||Wt===1/0)return;Ae.setup(W,V,pe,Y,we);let wt,vt=q;if(we!==null&&(wt=_.get(we),vt=fe,vt.setIndex(wt)),W.isMesh)V.wireframe===!0?(de.setLineWidth(V.wireframeLinewidth*jt()),vt.setMode(z.LINES)):vt.setMode(z.TRIANGLES);else if(W.isLine){let En=V.linewidth;En===void 0&&(En=1),de.setLineWidth(En*jt()),W.isLineSegments?vt.setMode(z.LINES):W.isLineLoop?vt.setMode(z.LINE_LOOP):vt.setMode(z.LINE_STRIP)}else W.isPoints?vt.setMode(z.POINTS):W.isSprite&&vt.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))vt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let En=W._multiDrawStarts,Te=W._multiDrawCounts,Nn=W._multiDrawCount,ct=we?_.get(we).bytesPerElement:1,fr=Ue.get(V).currentProgram.getUniforms();for(let Tn=0;Tn<Nn;Tn++)fr.setValue(z,"_gl_DrawID",Tn),vt.render(En[Tn]/ct,Te[Tn])}else if(W.isInstancedMesh)vt.renderInstances(Ee,Wt,W.count);else if(Y.isInstancedBufferGeometry){let En=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Te=Math.min(Y.instanceCount,En);vt.renderInstances(Ee,Wt,Te)}else vt.render(Ee,Wt)};function Wd(M,k,Y,V){B!==null&&M.isNodeMaterial&&B.setObject(V,M),Nt===!0&&Z.setState(M,Y,!1),M.transparent===!0&&M.side===mn&&M.forceSinglePass===!1?(M.side=pn,M.needsUpdate=!0,oa(M,k,V),M.side=Js,M.needsUpdate=!0,oa(M,k,V),M.side=mn):oa(M,k,V)}this.compile=function(M,k,Y=null){Y===null&&(Y=M),B!==null&&B.renderStart(M,k,Y),T=K.get(Y),T.init(k),x.push(T),Y.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),M!==Y&&M.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),B!==null&&B.updateLights(T.state.lightsArray),bn=this.localClippingEnabled,Nt=Z.init(this.clippingPlanes,bn),Nt===!0&&Z.setGlobalState(this.clippingPlanes,k),B!==null&&ue.render(T.state.shadowsArray,Y,k);let V=new Set;return M.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ge=W.material;if(ge)if(Array.isArray(ge))for(let Se=0;Se<ge.length;Se++){let pe=ge[Se];Wd(pe,Y,k,W),V.add(pe)}else Wd(ge,Y,k,W),V.add(ge)}),T=x.pop(),B!==null&&B.renderEnd(),V},this.compileAsync=function(M,k,Y=null){let V=this.compile(M,k,Y);return new Promise(W=>{function ge(){if(V.forEach(function(Se){let we=Ue.get(Se).currentProgram;(we===void 0||we.isReady())&&V.delete(Se)}),V.size===0){W(M);return}setTimeout(ge,10)}mt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let tu=null;function av(M){tu&&tu(M)}function Xd(){ur.stop()}function Yd(){ur.start()}let ur=new Xm;ur.setAnimationLoop(av),typeof self<"u"&&ur.setContext(self),this.setAnimationLoop=function(M){tu=M,oe.setAnimationLoop(M),M===null?ur.stop():ur.start()},oe.addEventListener("sessionstart",Xd),oe.addEventListener("sessionend",Yd),this.render=function(M,k){if(k!==void 0&&k.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;B!==null&&B.renderStart(M,k);let Y=oe.enabled===!0&&oe.isPresenting===!0,V=L!==null&&(te===null||Y)&&L.begin(y,te);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(k),k=oe.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,k,te),T=K.get(M,x.length),T.init(k),T.state.textureUnits=Ge.getTextureUnits(),x.push(T),_t.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Zt.setFromArrayCamera(k):qe.setFromProjectionMatrix(_t,fi,k.reversedDepth),bn=this.localClippingEnabled,Nt=Z.init(this.clippingPlanes,bn),I=me.get(M,g.length),I.init(),g.push(I),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Se=y.xr.getDepthSensingMesh();Se!==null&&nu(Se,k,-1/0,y.sortObjects)}nu(M,k,0,y.sortObjects),I.finish(),B!==null&&B.updateLights(T.state.lightsArray),y.sortObjects===!0&&I.sort(He,Ut),Vn=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Vn&&N.addToRenderList(I,M),this.info.autoReset===!0&&this.info.reset(),Nt===!0&&Z.beginShadows();let W=T.state.shadowsArray;if(ue.render(W,M,k),Nt===!0&&Z.endShadows(),(V&&L.hasRenderPass())===!1){let Se=I.opaque,pe=I.transmissive;if(T.setupLights(),k.isArrayCamera){let we=k.cameras;if(pe.length>0)for(let Pe=0,Ve=we.length;Pe<Ve;Pe++){let je=we[Pe];Jd(Se,pe,M,je)}Vn&&N.render(M);for(let Pe=0,Ve=we.length;Pe<Ve;Pe++){let je=we[Pe];qd(I,M,je,je.viewport)}}else pe.length>0&&Jd(Se,pe,M,k),Vn&&N.render(M),qd(I,M,k)}te!==null&&H===0&&(Ge.updateMultisampleRenderTarget(te),Ge.updateRenderTargetMipmap(te)),V&&L.end(y),M.isScene===!0&&M.onAfterRender(y,M,k),Ae.resetDefaultState(),X=-1,$=null,x.pop(),x.length>0?(T=x[x.length-1],Ge.setTextureUnits(T.state.textureUnits),Nt===!0&&Z.setGlobalState(y.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?I=g[g.length-1]:I=null,B!==null&&B.renderEnd()};function nu(M,k,Y,V){if(M.visible===!1)return;if(M.layers.test(k.layers)){if(M.isGroup)Y=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(k);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let Se=k.isArrayCamera?Zt:qe;if(!M.frustumCulled||M.intersectsFrustum(Se)){V&&Gt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(_t);let pe=se.update(M),we=M.material;we.visible&&I.push(M,pe,we,Y,Gt.z,null,k)}}else if(M.isMesh||M.isLine||M.isPoints){let Se=k.isArrayCamera?Zt:qe;if(!M.frustumCulled||M.intersectsFrustum(Se)){let pe=se.update(M),we=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Gt.copy(M.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Gt.copy(pe.boundingSphere.center)),Gt.applyMatrix4(M.matrixWorld).applyMatrix4(_t)),Array.isArray(we)){let Pe=pe.groups;for(let Ve=0,je=Pe.length;Ve<je;Ve++){let Ee=Pe[Ve],$e=we[Ee.materialIndex];$e&&$e.visible&&I.push(M,pe,$e,Y,Gt.z,Ee,k)}}else we.visible&&I.push(M,pe,we,Y,Gt.z,null,k)}}}let ge=M.children;for(let Se=0,pe=ge.length;Se<pe;Se++)nu(ge[Se],k,Y,V)}function qd(M,k,Y,V){let{opaque:W,transmissive:ge,transparent:Se}=M;T.setupLightsView(Y),Nt===!0&&Z.setGlobalState(y.clippingPlanes,Y),V&&de.viewport(ie.copy(V)),W.length>0&&Gl(W,k,Y),ge.length>0&&Gl(ge,k,Y),Se.length>0&&Gl(Se,k,Y),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Jd(M,k,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let Ee=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new Ot(1,1,{generateMipmaps:!0,type:Ee?nn:Qn,minFilter:si,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let ge=T.state.transmissionRenderTarget[V.id],Se=V.viewport||ie;ge.setSize(Se.z*y.transmissionResolutionScale,Se.w*y.transmissionResolutionScale);let pe=y.getRenderTarget(),we=y.getActiveCubeFace(),Pe=y.getActiveMipmapLevel();y.setRenderTarget(ge),y.getClearColor(J),he=y.getClearAlpha(),he<1&&y.setClearColor(16777215,.5),y.clear(),Vn&&N.render(Y);let Ve=y.toneMapping;y.toneMapping=Vi;let je=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),Nt===!0&&Z.setGlobalState(y.clippingPlanes,V),Gl(M,Y,V),Ge.updateMultisampleRenderTarget(ge),Ge.updateRenderTargetMipmap(ge),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let $e=0,Wt=k.length;$e<Wt;$e++){let wt=k[$e],{object:vt,geometry:En,material:Te,group:Nn}=wt;if(Te.side===mn&&vt.layers.test(V.layers)){let ct=Te.side;Te.side=pn,Te.needsUpdate=!0,Kd(vt,Y,V,En,Te,Nn),Te.side=ct,Te.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ge.updateMultisampleRenderTarget(ge),Ge.updateRenderTargetMipmap(ge))}y.setRenderTarget(pe,we,Pe),y.setClearColor(J,he),je!==void 0&&(V.viewport=je),y.toneMapping=Ve}function Gl(M,k,Y){let V=k.isScene===!0?k.overrideMaterial:null;for(let W=0,ge=M.length;W<ge;W++){let Se=M[W],{object:pe,geometry:we,group:Pe}=Se,Ve=Se.material;Ve.allowOverride===!0&&V!==null&&(Ve=V),pe.layers.test(Y.layers)&&Kd(pe,k,Y,we,Ve,Pe)}}function Kd(M,k,Y,V,W,ge){B!==null&&W.isNodeMaterial&&B.setObject(M,W),M.onBeforeRender(y,k,Y,V,W,ge),M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),W.onBeforeRender(y,k,Y,V,M,ge),W.transparent===!0&&W.side===mn&&W.forceSinglePass===!1?(W.side=pn,W.needsUpdate=!0,y.renderBufferDirect(Y,k,V,W,M,ge),W.side=Js,W.needsUpdate=!0,y.renderBufferDirect(Y,k,V,W,M,ge),W.side=mn):y.renderBufferDirect(Y,k,V,W,M,ge),M.onAfterRender(y,k,Y,V,W,ge)}function Zd(M){let k=0;for(let Y of M)Y.texture!==null&&k++;return k}function oa(M,k,Y){k.isScene!==!0&&(k=Sn);let V=Ue.get(M),W=T.state.lights,ge=T.state.shadowsArray,Se=W.state.version,pe=ee.getParameters(M,W.state,ge,k,Y,T.state.lightProbeGridArray),we=ee.getProgramCacheKey(pe),Pe=V.programs;V.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?k.environment:null,V.fog=k.fog;let Ve=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;V.envMap=D.get(M.envMap||V.environment,Ve),V.envMapRotation=V.environment!==null&&M.envMap===null?k.environmentRotation:M.envMapRotation,Pe===void 0&&(M.addEventListener("dispose",dt),Pe=new Map,V.programs=Pe,V.programVariants=new Map);let je=Pe.get(we);if(je!==void 0){if(V.currentProgram===je&&V.lightsStateVersion===Se)return $d(M,pe),je}else pe.uniforms=ee.getUniforms(M),B!==null&&M.isNodeMaterial&&B.build(M,Y,pe),M.onBeforeCompile(pe,y),je=ee.acquireProgram(pe,we),Pe.set(we,je),V.uniforms=pe.uniforms;let Ee=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ee.clippingPlanes=Z.uniform),$d(M,pe),V.needsLights=hv(M),V.lightsStateVersion=Se,V.needsLights&&(Ee.ambientLightColor.value=W.state.ambient,Ee.lightProbe.value=W.state.probe,Ee.sunLights.value=W.state.sun,Ee.sunLightShadows.value=W.state.sunShadow,Ee.directionalLights.value=W.state.directional,Ee.directionalLightShadows.value=W.state.directionalShadow,Ee.spotLights.value=W.state.spot,Ee.spotLightShadows.value=W.state.spotShadow,Ee.rectAreaLights.value=W.state.rectArea,Ee.ltc_1.value=W.state.rectAreaLTC1,Ee.ltc_2.value=W.state.rectAreaLTC2,Ee.pointLights.value=W.state.point,Ee.pointLightShadows.value=W.state.pointShadow,Ee.hemisphereLights.value=W.state.hemi,Ee.sunShadowMatrix.value=W.state.sunShadowMatrix,Ee.sunShadowCascade.value=W.state.sunShadowCascade,Ee.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ee.spotLightMatrix.value=W.state.spotLightMatrix,Ee.spotLightMap.value=W.state.spotLightMap,Ee.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Zd(T.state.lightProbeGridArray),V.currentProgram=je,V.uniformsList=null,je}function lv(M,k,Y,V,W){let ge=Ue.get(M),Se=ge.currentProgram.id+","+V+","+W,pe=ge.programVariants.get(Se);return pe===void 0?(pe=oa(M,k,Y),ge.programVariants.set(Se,pe)):(ge.currentProgram=pe,ge.uniformsList=null,ge.outputColorSpace=V,ge.toneMapping=W),pe}function jd(M){if(M.uniformsList===null){let k=M.currentProgram.getUniforms();M.uniformsList=Eo.seqWithValue(k.seq,M.uniforms)}return M.uniformsList}function $d(M,k){let Y=Ue.get(M);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function cv(M,k,Y,V,W){k.isScene!==!0&&(k=Sn),Ge.resetTextureUnits();let ge=k.fog,Se=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?k.environment:null,pe=te===null?y.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ze.workingColorSpace,we=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Pe=D.get(V.envMap||Se,we),Ve=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,je=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ee=!!Y.morphAttributes.position,$e=!!Y.morphAttributes.normal,Wt=!!Y.morphAttributes.color,wt=Vi;V.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(wt=y.toneMapping);let vt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,En=vt!==void 0?vt.length:0,Te=Ue.get(V),Nn=T.state.lights;if(Nt===!0&&(bn===!0||M!==$)){let It=M===$&&V.id===X;Z.setState(V,M,It)}let ct=!1,fr=!1;V.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==Nn.state.version||W.isBatchedMesh&&Te.batching===!1||!W.isBatchedMesh&&Te.batching===!0||W.isBatchedMesh&&Te.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Te.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Te.instancing===!1||!W.isInstancedMesh&&Te.instancing===!0||W.isSkinnedMesh&&Te.skinning===!1||!W.isSkinnedMesh&&Te.skinning===!0||W.isInstancedMesh&&Te.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Te.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Te.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Te.instancingMorph===!1&&W.morphTexture!==null||Te.envMap!==Pe||V.fog===!0&&Te.fog!==ge||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==Z.numPlanes||Te.numIntersection!==Z.numIntersection)||Te.vertexAlphas!==Ve||Te.vertexTangents!==je||Te.morphTargets!==Ee||Te.morphNormals!==$e||Te.morphColors!==Wt||Te.morphTargetsCount!==En||Te.numLightProbeGrids!==Zd(T.state.lightProbeGridArray)?ct=!0:(Te.outputColorSpace!==pe||Te.toneMapping!==wt)&&(fr=!0):(ct=!0,Te.__version=V.version);let Tn=Te.currentProgram;(ct===!0||fr===!0)&&(Tn=fr===!0?lv(V,k,W,pe,wt):oa(V,k,W),B&&V.isNodeMaterial&&B.onUpdateProgram(V,Tn,Te));let Vl=!1,Ns=!1,dr=!1,ot=Tn.getUniforms(),vn=Te.uniforms;if(de.useProgram(Tn.program)&&(Vl=!0,Ns=!0,dr=!0),V.id!==X&&(X=V.id,Ns=!0),Vl||$!==M){de.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ot.setValue(z,"projectionMatrix",M.projectionMatrix),ot.setValue(z,"viewMatrix",M.matrixWorldInverse);let An=ot.map.cameraPosition;An!==void 0&&An.setValue(z,Zn.setFromMatrixPosition(M.matrixWorld)),ut.logarithmicDepthBuffer&&ot.setValue(z,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ot.setValue(z,"isOrthographic",M.isOrthographicCamera===!0),$!==M&&($=M,Ns=!0,dr=!0)}if(Te.needsLights&&(Nn.state.sunShadowMap.length>0&&ot.setValue(z,"sunShadowMap",Nn.state.sunShadowMap,Ge),Nn.state.directionalShadowMap.length>0&&ot.setValue(z,"directionalShadowMap",Nn.state.directionalShadowMap,Ge),Nn.state.spotShadowMap.length>0&&ot.setValue(z,"spotShadowMap",Nn.state.spotShadowMap,Ge),Nn.state.pointShadowMap.length>0&&ot.setValue(z,"pointShadowMap",Nn.state.pointShadowMap,Ge)),W.isSkinnedMesh){ot.setOptional(z,W,"bindMatrix"),ot.setOptional(z,W,"bindMatrixInverse");let It=W.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),ot.setValue(z,"boneTexture",It.boneTexture,Ge))}W.isBatchedMesh&&(ot.setOptional(z,W,"batchingTexture"),ot.setValue(z,"batchingTexture",W._matricesTexture,Ge),ot.setOptional(z,W,"batchingIdTexture"),ot.setValue(z,"batchingIdTexture",W._indirectTexture,Ge),ot.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&ot.setValue(z,"batchingColorTexture",W._colorsTexture,Ge));let wi=Y.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&j.update(W,Y,Tn),(Ns||Te.receiveShadow!==W.receiveShadow)&&(Te.receiveShadow=W.receiveShadow,ot.setValue(z,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&k.environment!==null&&(vn.envMapIntensity.value=k.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=eM()),Ns){if(ot.setValue(z,"toneMappingExposure",y.toneMappingExposure),Te.needsLights&&Av(vn,dr),ge&&V.fog===!0&&ce.refreshFogUniforms(vn,ge),ce.refreshMaterialUniforms(vn,V,xe,De,T.state.transmissionRenderTarget[M.id]),Te.needsLights&&Te.numLightProbeGrids>0){let It=b,An=0;for(let ts of T.state.lightProbeGridArray)ts.texture!==null&&(It.textures[An]=ts.texture,It.min[An]=ts.boundingBox.min,It.max[An]=ts.boundingBox.max,It.resolution[An]=ts.resolution,An++);for(let ts in It)It[ts].length=An;vn.probesSH.value=It.textures,vn.probesMin.value=It.min,vn.probesMax.value=It.max,vn.probesResolution.value=It.resolution}Eo.upload(z,jd(Te),vn,Ge)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Eo.upload(z,jd(Te),vn,Ge),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ot.setValue(z,"center",W.center),ot.setValue(z,"modelViewMatrix",W.modelViewMatrix),ot.setValue(z,"normalMatrix",W.normalMatrix),ot.setValue(z,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let It=V.uniformsGroups;for(let An=0,ts=It.length;An<ts;An++){let tp=It[An];Be.update(tp,Tn),Be.bind(tp,Tn)}}return Tn}function Av(M,k){M.ambientLightColor.needsUpdate=k,M.lightProbe.needsUpdate=k,M.sunLights.needsUpdate=k,M.sunLightShadows.needsUpdate=k,M.directionalLights.needsUpdate=k,M.directionalLightShadows.needsUpdate=k,M.pointLights.needsUpdate=k,M.pointLightShadows.needsUpdate=k,M.spotLights.needsUpdate=k,M.spotLightShadows.needsUpdate=k,M.rectAreaLights.needsUpdate=k,M.hemisphereLights.needsUpdate=k}function hv(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(M,k,Y){let V=Ue.get(M);V.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ue.get(M.texture).__webglTexture=k,Ue.get(M.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,k){let Y=Ue.get(M);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(M,k=0,Y=0){te=M,G=k,H=Y;let V=null,W=!1,ge=!1;if(M){let pe=Ue.get(M);if(pe.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(z.FRAMEBUFFER,pe.__webglFramebuffer),ie.copy(M.viewport),ve.copy(M.scissor),Re=M.scissorTest,de.viewport(ie),de.scissor(ve),de.setScissorTest(Re),X=-1;return}else if(pe.__webglFramebuffer===void 0)Ge.setupRenderTarget(M);else if(pe.__hasExternalTextures)Ge.rebindTextures(M,Ue.get(M.texture).__webglTexture,Ue.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ve=M.depthTexture;if(pe.__boundDepthTexture!==Ve){if(Ve!==null&&Ue.has(Ve)&&(M.width!==Ve.image.width||M.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(M)}}let we=M.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ge=!0);let Pe=Ue.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Pe[k])?V=Pe[k][Y]:V=Pe[k],W=!0):M.samples>0&&Ge.useMultisampledRTT(M)===!1?V=Ue.get(M).__webglMultisampledFramebuffer:Array.isArray(Pe)?V=Pe[Y]:V=Pe,ie.copy(M.viewport),ve.copy(M.scissor),Re=M.scissorTest}else ie.copy(Fe).multiplyScalar(xe).floor(),ve.copy(st).multiplyScalar(xe).floor(),Re=ft;if(Y!==0&&(V=F),de.bindFramebuffer(z.FRAMEBUFFER,V)&&de.drawBuffers(M,V),de.viewport(ie),de.scissor(ve),de.setScissorTest(Re),W){let pe=Ue.get(M.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,pe.__webglTexture,Y)}else if(ge){let pe=k;for(let we=0;we<M.textures.length;we++){let Pe=Ue.get(M.textures[we]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+we,Pe.__webglTexture,Y,pe)}}else if(M!==null&&Y!==0){let pe=Ue.get(M.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pe.__webglTexture,Y)}X=-1};function ep(M){let k=Ue.get(M);return(k.__readFormat!==M.format||k.__readType!==M.type)&&(k.__readFormat=M.format,k.__readType=M.type,k.__formatReadable=ut.textureFormatReadable(M.format),k.__typeReadable=ut.textureTypeReadable(M.type)),k}this.readRenderTargetPixels=function(M,k,Y,V,W,ge,Se,pe=0){if(!(M&&M.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Se!==void 0&&(we=we[Se],Array.isArray(we)&&(we=we[0])),we){de.bindFramebuffer(z.FRAMEBUFFER,we);try{let Pe=M.textures[pe],Ve=Pe.format,je=Pe.type;M.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pe);let Ee=ep(Pe);if(Ee.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=M.width-V&&Y>=0&&Y<=M.height-W&&z.readPixels(k,Y,V,W,ae.convert(Ve),ae.convert(je),ge)}finally{let Pe=te!==null?Ue.get(te).__webglFramebuffer:null;de.bindFramebuffer(z.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(M,k,Y,V,W,ge,Se,pe=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Se!==void 0&&(we=we[Se],Array.isArray(we)&&(we=we[0])),we)if(k>=0&&k<=M.width-V&&Y>=0&&Y<=M.height-W){de.bindFramebuffer(z.FRAMEBUFFER,we);let Pe=M.textures[pe],Ve=Pe.format,je=Pe.type;M.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pe);let Ee=ep(Pe);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,$e),z.bufferData(z.PIXEL_PACK_BUFFER,ge.byteLength,z.STREAM_READ),z.readPixels(k,Y,V,W,ae.convert(Ve),ae.convert(je),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Wt=te!==null?Ue.get(te).__webglFramebuffer:null;de.bindFramebuffer(z.FRAMEBUFFER,Wt);let wt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await xm(z,wt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,$e),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ge),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer($e),z.deleteSync(wt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,k=null,Y=0){let V=Math.pow(2,-Y),W=Math.floor(M.image.width*V),ge=Math.floor(M.image.height*V),Se=k!==null?k.x:0,pe=k!==null?k.y:0;Ge.setTexture2D(M,0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,Se,pe,W,ge),de.unbindTexture()},this.copyTextureToTexture=function(M,k,Y=null,V=null,W=0,ge=0){let Se,pe,we,Pe,Ve,je,Ee,$e,Wt,wt=M.isCompressedTexture?M.mipmaps[ge]:M.image;if(Y!==null)Se=Y.max.x-Y.min.x,pe=Y.max.y-Y.min.y,we=Y.isBox3?Y.max.z-Y.min.z:1,Pe=Y.min.x,Ve=Y.min.y,je=Y.isBox3?Y.min.z:0;else{let ot=Math.pow(2,-W);Se=Math.floor(wt.width*ot),pe=Math.floor(wt.height*ot),M.isDataArrayTexture?we=wt.depth:M.isData3DTexture?we=Math.floor(wt.depth*ot):we=1,Pe=0,Ve=0,je=0}V!==null?(Ee=V.x,$e=V.y,Wt=V.z):(Ee=0,$e=0,Wt=0);let vt=ae.convert(k.format),En=ae.convert(k.type),Te;k.isData3DTexture?(Ge.setTexture3D(k,0),Te=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ge.setTexture2DArray(k,0),Te=z.TEXTURE_2D_ARRAY):(Ge.setTexture2D(k,0),Te=z.TEXTURE_2D),de.activeTexture(z.TEXTURE0),de.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),de.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),de.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let Nn=de.getParameter(z.UNPACK_ROW_LENGTH),ct=de.getParameter(z.UNPACK_IMAGE_HEIGHT),fr=de.getParameter(z.UNPACK_SKIP_PIXELS),Tn=de.getParameter(z.UNPACK_SKIP_ROWS),Vl=de.getParameter(z.UNPACK_SKIP_IMAGES);de.pixelStorei(z.UNPACK_ROW_LENGTH,wt.width),de.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wt.height),de.pixelStorei(z.UNPACK_SKIP_PIXELS,Pe),de.pixelStorei(z.UNPACK_SKIP_ROWS,Ve),de.pixelStorei(z.UNPACK_SKIP_IMAGES,je);let Ns=M.isDataArrayTexture||M.isData3DTexture,dr=k.isDataArrayTexture||k.isData3DTexture;if(M.isDepthTexture){let ot=Ue.get(M),vn=Ue.get(k),wi=Ue.get(ot.__renderTarget),It=Ue.get(vn.__renderTarget);de.bindFramebuffer(z.READ_FRAMEBUFFER,wi.__webglFramebuffer),de.bindFramebuffer(z.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let An=0;An<we;An++)Ns&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ue.get(M).__webglTexture,W,je+An),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ue.get(k).__webglTexture,ge,Wt+An)),z.blitFramebuffer(Pe,Ve,Pe+Se,Ve+pe,Ee,$e,Ee+Se,$e+pe,z.DEPTH_BUFFER_BIT,z.NEAREST);de.bindFramebuffer(z.READ_FRAMEBUFFER,null),de.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||M.isRenderTargetTexture||Ue.has(M)){let ot=Ue.get(M),vn=Ue.get(k);de.bindFramebuffer(z.READ_FRAMEBUFFER,R),de.bindFramebuffer(z.DRAW_FRAMEBUFFER,O);for(let wi=0;wi<we;wi++)Ns?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ot.__webglTexture,W,je+wi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ot.__webglTexture,W),dr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,vn.__webglTexture,ge,Wt+wi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,vn.__webglTexture,ge),W!==0?z.blitFramebuffer(Pe,Ve,Pe+Se,Ve+pe,Ee,$e,Ee+Se,$e+pe,z.COLOR_BUFFER_BIT,z.NEAREST):dr?z.copyTexSubImage3D(Te,ge,Ee,$e,Wt+wi,Pe,Ve,Se,pe):z.copyTexSubImage2D(Te,ge,Ee,$e,Pe,Ve,Se,pe);de.bindFramebuffer(z.READ_FRAMEBUFFER,null),de.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else dr?M.isDataTexture||M.isData3DTexture?z.texSubImage3D(Te,ge,Ee,$e,Wt,Se,pe,we,vt,En,wt.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Te,ge,Ee,$e,Wt,Se,pe,we,vt,wt.data):z.texSubImage3D(Te,ge,Ee,$e,Wt,Se,pe,we,vt,En,wt):M.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ge,Ee,$e,Se,pe,vt,En,wt.data):M.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ge,Ee,$e,wt.width,wt.height,vt,wt.data):z.texSubImage2D(z.TEXTURE_2D,ge,Ee,$e,Se,pe,vt,En,wt);de.pixelStorei(z.UNPACK_ROW_LENGTH,Nn),de.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ct),de.pixelStorei(z.UNPACK_SKIP_PIXELS,fr),de.pixelStorei(z.UNPACK_SKIP_ROWS,Tn),de.pixelStorei(z.UNPACK_SKIP_IMAGES,Vl),ge===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Te),de.unbindTexture()},this.initRenderTarget=function(M){Ue.get(M).__webglFramebuffer===void 0&&Ge.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ge.setTextureCube(M,0):M.isData3DTexture?Ge.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ge.setTexture2DArray(M,0):Ge.setTexture2D(M,0),de.unbindTexture()},this.resetState=function(){G=0,H=0,te=null,de.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}});var oi,al=At(()=>{oi={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR"],bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085]},meshes:{crowd:{n:322,t:617,pos:0,nrm:1932,za:3220,si:3864,sw:5152,idx:6440},body:{n:16018,t:31918,pos:10144,nrm:106252,za:170324,si:202360,sw:266432,idx:330504},mid:{n:3240,t:6382,pos:522012,nrm:541452,za:554412,si:560892,sw:573852,idx:586812},low:{n:1226,t:2380,pos:625104,nrm:632460,za:637364,si:639816,sw:644720,idx:649624},hair_short:{n:7077,t:8340,pos:663904,nrm:706368,za:734676,one:4,dbl:5100,idx:748832,can:798872},hair_side:{n:7017,t:8276,pos:841336,nrm:883440,za:911508,one:4,dbl:5100,idx:925544,can:975200},hair_mop:{n:7602,t:8900,pos:1017304,nrm:1062916,za:1093324,one:4,dbl:5100,idx:1108528,can:1161928},hair_tail:{n:10290,t:12372,pos:1207540,nrm:1269280,za:1310440,one:4,dbl:5100,idx:1331020,can:1405252},hair_curly:{n:7407,t:8692,pos:1466992,nrm:1511436,za:1541064,one:4,dbl:5100,idx:1555880,can:1608032},hair_flat:{n:6297,t:7508,pos:1652476,nrm:1690260,za:1715448,one:4,dbl:5100,idx:1728044,can:1773092},hair_puffs:{n:11652,t:13220,pos:1810876,nrm:1880788,za:1927396,one:4,dbl:5100,idx:1950700,can:2030020},band:{n:800,t:1600,pos:2099932,nrm:2104732,za:2107932,si:2109532,sw:2112732,idx:2115932}},heads:{n:5490,t:10676,tl:4171,idx:2125532,lo:2189588,can:2214616,za:2247556,sw:2258536,si:2280496,dS:2302456,dB:2335396,nS:2368336,pos:{kian:2390296,zuri:2445196,mika:2500096,ruby:2554996,kofi:2609896,lina:2664796,max:2719696},nrm:{kian:2423236,zuri:2478136,mika:2533036,ruby:2587936,kofi:2642836,lina:2697736,max:2752636},fit:{kian:{s:[.9426,.9383,1.1395],o:[0,.0863,-8e-4]},zuri:{s:[.9319,.9259,1.0783],o:[0,.1037,.0066]},mika:{s:[.8653,.8262,1.0922],o:[0,.2433,-.004]},ruby:{s:[.9139,.9114,1.0762],o:[0,.124,.0086]},kofi:{s:[.9244,.9292,1.152],o:[0,.0992,-.0042]},lina:{s:[.9112,.9041,1.0368],o:[0,.1343,.0073]},max:{s:[.9519,.9306,1.2268],o:[0,.0972,-.0116]}},mask:[2774596,17970]}}});function HA(n,e,t){OA.copy(e).negate(),Mf.crossVectors(OA,t).normalize();let i=iM.crossVectors(Mf,OA).normalize();return s0.makeBasis(Mf,OA,i),n.setFromRotationMatrix(s0)}function WA(){return Ef.map((n,e)=>{let t=new po;return t.name=n,t.position.copy(Pt[e]),t})}function XA(n,e){hl.setFromEuler(zA.set(e[S.ppitch],e[S.pyaw],e[S.proll],"YXZ")),$s.setFromEuler(zA.set(e[S.cpitch],e[S.cyaw],e[S.croll],"YXZ")),bf.slerpQuaternions(hl,$s,.5);let t=n[0];t.position.copy(Pt[0]).add(xs.set(e[S.px],e[S.py],e[S.pz])),t.quaternion.copy(hl);let i=n[1];i.position.copy(Pt[1]).sub(Pt[0]).applyQuaternion(hl).add(t.position),i.quaternion.copy(bf);let s=n[2];s.position.copy(Pt[2]).sub(Pt[1]).applyQuaternion(bf).add(i.position),s.quaternion.copy($s),Sf.setFromEuler(zA.set(e[S.hpitch],e[S.hyaw],0,"YXZ"));let r=n[3];r.position.copy(Pt[3]).sub(Pt[2]).applyQuaternion($s).add(s.position),r.quaternion.slerpQuaternions($s,Sf,.45);let o=n[4];o.position.copy(Pt[4]).sub(Pt[3]).applyQuaternion(r.quaternion).add(r.position),o.quaternion.copy(Sf);for(let a=0;a<2;a++){let l=a?-1:1,c=a?S.R:S.L,h=a?"R":"L",A=a?QA.R:QA.L;Po.copy(Pt[A]).sub(Pt[0]).applyQuaternion(hl).add(t.position),er.set(e[c],e[c+1],e[c+2]),mi.subVectors(er,Po);let u=mi.length(),f=(wn.th+wn.sh)*.9995;u>f&&(mi.multiplyScalar(f/u),er.copy(Po).add(mi),u=f),mi.divideScalar(u);let d=l*e[c+6];_s.set(Math.sin(d),0,Math.cos(d)).applyQuaternion(ys.setFromAxisAngle(i0,e[S.pyaw]*.6)),_s.addScaledVector(mi,-_s.dot(mi)),_s.lengthSq()<.02&&_s.set(0,mi.z>0?1:-1,0).addScaledVector(mi,-mi.y*(mi.z>0?1:-1)),_s.normalize();let v=(wn.th*wn.th+u*u-wn.sh*wn.sh)/(2*u),m=Math.sqrt(Math.max(0,wn.th*wn.th-v*v));GA.copy(Po).addScaledVector(mi,v).addScaledVector(_s,m);let p=n[A],w=n[A+1],C=n[A+2],b=n[A+3];p.position.copy(Po),HA(p.quaternion,xs.subVectors(GA,Po).normalize(),_s),w.position.copy(GA),HA(w.quaternion,xs.subVectors(er,GA).normalize(),_s),VA.setFromEuler(zA.set(e[c+3],l*e[c+4],l*e[c+5],"YXZ")),C.position.copy(er),C.quaternion.copy(VA),b.position.copy(Pt[A+3]).sub(Pt[A+2]).applyQuaternion(VA).add(er);let I=er.y<.24&&e[c+3]>0?Math.min(e[c+3],.75)*IA.smoothstep(.26-er.y,0,.08):0;b.quaternion.copy(VA).multiply(ys.setFromAxisAngle(wf,-I));let T=a?S.AR:S.AL,g=a?QA.AR:QA.AL,x=n[g],L=n[g+1],y=n[g+2];x.position.copy(Pt[g]).sub(Pt[2]).applyQuaternion($s).add(s.position),Al.setFromAxisAngle(ll,l*e[T+1]).multiply(ys.setFromAxisAngle(wf,-e[T])).multiply(ys.setFromAxisAngle(i0,-l*e[T+2])),kA.copy($s).multiply(Al);let P=ys.setFromAxisAngle(ll,-l*js);if(x.quaternion.copy(kA).multiply(P),xs.set(0,-wn.ua,0).applyQuaternion(kA).add(x.position),L.position.copy(xs),Al.copy(kA).multiply(ys.setFromAxisAngle(wf,-e[T+3])),L.quaternion.copy(Al).multiply(ys.setFromAxisAngle(ll,-l*js)),y.position.set(0,-wn.fa,0).applyQuaternion(Al).add(L.position),y.quaternion.copy(L.quaternion),e[S.hold]>.001){let B=e[S.hold];cl.set(e[S.hx]+l*e[S.spread],e[S.hy],e[S.hz]).sub(x.position);let F=cl.length(),R=(wn.ua+wn.fa)*.995;F>R&&(cl.multiplyScalar(R/F),F=R);let O=cl.clone().divideScalar(F),G=new Hn(l*.75,-.55,-.35).applyQuaternion($s);G.addScaledVector(O,-G.dot(O)).normalize();let H=(wn.ua**2+F*F-wn.fa**2)/(2*F),te=Math.sqrt(Math.max(0,wn.ua**2-H*H)),X=x.position.clone().addScaledVector(O,H).addScaledVector(G,te),$=x.position.clone().add(cl),ie=G.clone().negate(),ve=HA(new Xi,X.clone().sub(x.position).normalize(),ie).multiply(ys.setFromAxisAngle(ll,-l*js)),Re=HA(new Xi,$.clone().sub(X).normalize(),ie).multiply(ys.setFromAxisAngle(ll,-l*js));x.quaternion.slerp(ve,B),xs.set(l*Math.sin(js),-Math.cos(js),0).applyQuaternion(x.quaternion),L.position.copy(x.position).addScaledVector(xs,wn.ua),L.quaternion.slerp(Re,B),xs.set(l*Math.sin(js),-Math.cos(js),0).applyQuaternion(L.quaternion),y.position.copy(L.position).addScaledVector(xs,wn.fa),y.quaternion.copy(L.quaternion)}}}var Hn,Xi,nM,S,Mt,Ef,Pt,zn,wf,i0,ll,js,wn,xs,cl,iM,OA,Mf,ys,Al,kA,zA,s0,qt,r0,hl,$s,bf,Sf,Po,GA,er,VA,mi,_s,QA,BC,RC,IC,tr=At(()=>{_n();al();Hn=U,Xi=Rn,nM=ei,S={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},Mt=.085,Ef=oi.names,Pt=Ef.map(n=>new Hn(...oi.bones[n])),zn=n=>Ef.indexOf(n),wf=new Hn(1,0,0),i0=new Hn(0,1,0),ll=new Hn(0,0,1),js=35*Math.PI/180,wn={th:Pt[zn("thighL")].distanceTo(Pt[zn("shinL")]),sh:Pt[zn("shinL")].distanceTo(Pt[zn("footL")]),ua:Pt[zn("armL")].distanceTo(Pt[zn("foreL")]),fa:Pt[zn("foreL")].distanceTo(Pt[zn("handL")])},xs=new Hn,cl=new Hn,iM=new Hn,OA=new Hn,Mf=new Hn,ys=new Xi,Al=new Xi,kA=new Xi,zA=new nM,s0=new ke;qt=()=>{let n=new Float32Array(S.N);return n[S.L]=.095,n[S.R]=-.095,n[S.L+1]=n[S.R+1]=Mt,n};r0=()=>Pt.map(n=>new ke().makeTranslation(-n.x,-n.y,-n.z)),hl=new Xi,$s=new Xi,bf=new Xi,Sf=new Xi,Po=new Hn,GA=new Hn,er=new Hn,VA=new Xi,mi=new Hn,_s=new Hn;QA={L:zn("thighL"),R:zn("thighR"),AL:zn("armL"),AR:zn("armR")},BC=zn("head"),RC=zn("handL"),IC=zn("handR")});function o0(n){for(let[o,a]of Object.entries(oi.meshes)){let l=new Ct,c=new Int16Array(n,a.pos,a.n*3),h=new Float32Array(a.n*3);for(let A=0;A<h.length;A++)h[A]=c[A]/2e4;if(l.setAttribute("position",new tt(h,3)),l.setAttribute("normal",new Qs(new xr(new Int8Array(n,a.nrm,a.n*4),4),3,0,!0)),l.setAttribute("za",new tt(new Uint8Array(n,a.za,a.n*2),2)),a.one||(l.setAttribute("skinIndex",new tt(new Uint8Array(n,a.si,a.n*4),4)),l.setAttribute("skinWeight",new tt(new Uint8Array(n,a.sw,a.n*4),4,!0))),a.one){let A=new Uint8Array(a.n*4),u=new Uint8Array(a.n*4);for(let m=0;m<a.n;m++)A[m*4]=a.one,u[m*4]=255;l.setAttribute("skinIndex",new tt(A,4)),l.setAttribute("skinWeight",new tt(u,4,!0)),l.setAttribute("can",new tt(new Int16Array(n,a.can,a.n*3),3));let f=new Uint16Array(n,a.idx,a.t*3),d=f.length-a.dbl,v=new Uint16Array(f.length+d);v.set(f);for(let m=0;m<d;m+=3)v[f.length+m]=f[a.dbl+m],v[f.length+m+1]=f[a.dbl+m+2],v[f.length+m+2]=f[a.dbl+m+1];l.setIndex(new tt(v,1))}else l.setIndex(new tt(new Uint16Array(n,a.idx,a.t*3),1));l.boundingSphere=new ti(new U(0,.8,0),2.2),Bo[o]=l}let e=Jt.n,t=(o,a,l,c)=>new tt(new o(n,a,e*l),l,c),i={za:t(Uint8Array,Jt.za,2),skinIndex:t(Uint8Array,Jt.si,4),skinWeight:t(Uint8Array,Jt.sw,4,!0),can:t(Int16Array,Jt.can,3),dS:t(Int16Array,Jt.dS,3),dB:t(Int16Array,Jt.dB,3),nS:t(Int8Array,Jt.nS,4,!0)},s=[new tt(new Uint16Array(n,Jt.idx,Jt.t*3),1),new tt(new Uint16Array(n,Jt.lo,Jt.tl*3),1)];for(let o of sM){let a=new Int16Array(n,Jt.pos[o],e*3),l=new Float32Array(e*3);for(let A=0;A<l.length;A++)l[A]=a[A]/2e4;let c=new tt(l,3),h=t(Int8Array,Jt.nrm[o],4,!0);s.forEach((A,u)=>{let f=new Ct;f.setAttribute("position",c),f.setAttribute("normal",h);for(let d in i)f.setAttribute(d,i[d]);f.setIndex(A),f.boundingSphere=new ti(new U(0,.8,0),2.2),Bo["head_"+o+(u?"_lo":"")]=f})}ws=new xn,ws.flipY=!1,ws.generateMipmaps=!0,ws.minFilter=si,ws.anisotropy=4;let r=new Image;r.onload=()=>{ws.image=r,ws.needsUpdate=!0},r.src=URL.createObjectURL(new Blob([new Uint8Array(n,Jt.mask[0],Jt.mask[1])],{type:"image/webp"})),ws.userData.ready=r.decode().catch(()=>{})}function aM(n){let e={cSkin:{value:new le(n.skin)},cA:{value:new le(n.a)},cB:{value:new le(n.b)},cShorts:{value:new le(n.shorts)},cSock:{value:new le(n.socks)},cBoot:{value:new le(n.boots)},cSole:{value:new le(n.sole||"#f4f7fb")},cHair:{value:new le(n.hairColor)},cIris:{value:new le(n.iris||"#5b3a1e")},mask:{value:ws},freck:{value:n.freckles?1:0},curl:{value:/curly|flat|puffs/.test(n.hair)?1:0},hairS:{value:new U(...Jt.fit[Tf(n)].s)},hairO:{value:new U(...Jt.fit[Tf(n)].o)},cBand:{value:new le(n.band||"#ffffff")},kit:{value:n.kit},blink:{value:0},smile:{value:.15},brow:{value:0},look:{value:new Ce},girl:{value:n.girl?1:0},cGlove:{value:new le(n.gloves||"#ffffff")},gloved:{value:n.gloves?1:0},sleeves:{value:n.sleeves?1:0},bootK:{value:n.bootKind??-1},rimC:{value:new le("#9cc8ff")},rimP:{value:.55},glow:{value:0}},t=new Ii({roughness:.6,metalness:0,envMapIntensity:.9});return t.userData.u=e,t.onBeforeCompile=i=>{Object.assign(i.uniforms,e),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+rM).replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest=position; vRestN=normal; vZA=vec2(za.x,za.y/255.); vCan=can/8000.; if(za.x>9.5&&za.x<12.5||abs(za.x-7.)<.5)transformed+=(smile*dS+blink*dB)/400000.; if(abs(za.x-8.5)<.75&&za.x<9.5||za.x>12.5)transformed=transformed*hairS+hairO;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 if(za.x>9.5&&za.x<12.5)objectNormal=normalize(objectNormal+smile*.55*nS.xyz);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+oM).replace("#include <color_fragment>","if(vZA.x>10.5&&vZA.x<11.5){ float u=vCan.x*mix(17.,24.,girl)+.35*vCan.y*(vCan.x-.35)*8.; if(abs(fract(u)-.5)*2.>1.-clamp(vCan.y,0.,1.)*.98||vCan.y>mix(.34,1.05,girl))discard; } if(vZA.x>12.5){ float kd=floor(vCan.z*.5+.001), q=vCan.z-2.*kd, u=vCan.x*mix(9.,6.,kd)+q*23.; float s=vn(vec2(u,q*7.+vCan.y*.8))*.65+vn(vec2(u*2.7,q*5.))*.35; float e=abs(vCan.x-.5)*2.; if(s<smoothstep(.35,1.02,vCan.y)*.92+smoothstep(.55,1.,e)*.45*vCan.y-.02||vCan.y<.24*(1.-kd)*vn(vec2(u*1.9,q*13.))*(.4+e))discard; } diffuseColor.rgb=paint();").replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 float aoV=vZA.y; reflectedLight.indirectDiffuse*=aoV; reflectedLight.indirectSpecular*=aoV*aoV; reflectedLight.directDiffuse*=mix(1.,aoV,.45); float isSkin=step(vZA.x,.5)+step(9.5,vZA.x)*step(vZA.x,10.5); reflectedLight.directDiffuse+=isSkin*diffuseColor.rgb*vec3(.12,.03,.015)*aoV; float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.2)*saturate(normal.y*.6+.5); reflectedLight.indirectSpecular+=rimC*rim*rimP*aoV*(.35+.65*diffuseColor.rgb+.12);`).replace("#include <opaque_fragment>",`outgoingLight+=glow*diffuseColor.rgb;
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"player5",t}function lM(n){let t=document.createElement("canvas");t.width=512*2,t.height=512;let i=t.getContext("2d");for(let r=0;r<2;r++){if(i.save(),i.beginPath(),i.rect(r*512,0,512,512),i.clip(),i.translate(r*512,0),i.fillStyle=n.a,i.fillRect(0,0,512,512),i.fillStyle=n.b,n.style==="stripes")for(let c=-2;c<=2;c++)i.fillRect(512/2+c*84-20,0,40,512);if(n.style==="hoops")for(let c=0;c<5;c++)i.fillRect(0,70+c*104,512,46);if(n.style==="sash"&&(i.save(),i.translate(512/2,512/2),i.rotate(r?.72:-.72),i.fillRect(-512,-42,512*2,84),i.restore()),n.style==="half"&&i.fillRect(r?0:512/2,0,512/2,512),n.style==="chev"&&(i.lineWidth=40,i.strokeStyle=n.b,i.beginPath(),i.moveTo(60,130),i.lineTo(512/2,250),i.lineTo(452,130),i.stroke()),n.style==="bolt"){i.globalAlpha=.9,i.beginPath();for(let[c,h]of[[330,0],[180,250],[260,250],[190,512],[380,200],[290,200],[400,0]])i.lineTo(r?512-c:c,h);i.fill(),i.globalAlpha=1}if(n.style==="fade"){let c=i.createLinearGradient(0,150,0,512);c.addColorStop(0,n.a),c.addColorStop(1,n.b),i.fillStyle=c,i.fillRect(0,0,512,512)}let o=String(n.number),a=n.ink||"#fff",l=n.outline||"rgba(0,0,0,.55)";i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",r?(i.font="400 232px Lilita, Arial Black, sans-serif",i.lineWidth=20,i.strokeStyle=l,i.strokeText(o,512/2,262),i.fillStyle=a,i.fillText(o,512/2,262),n.name&&(i.font="400 48px Lilita, Arial Black, sans-serif",i.lineWidth=9,i.strokeText(n.name.toUpperCase().slice(0,9),512/2,112),i.fillText(n.name.toUpperCase().slice(0,9),512/2,112))):(i.font="400 84px Lilita, Arial Black, sans-serif",i.lineWidth=12,i.strokeStyle=l,i.strokeText(o,512/2,235),i.fillStyle=a,i.fillText(o,512/2,235),i.save(),i.translate(338,150),i.fillStyle=a,i.beginPath(),i.moveTo(-24,-26),i.lineTo(24,-26),i.lineTo(24,6),i.quadraticCurveTo(20,26,0,34),i.quadraticCurveTo(-20,26,-24,6),i.fill(),i.fillStyle=n.a,i.font="400 38px Lilita, Arial Black",i.fillText("K",0,2),i.restore()),i.restore()}let s=new Gi(t);return s.colorSpace=en,s.anisotropy=4,s}var Bo,ws,Jt,sM,a0,Tf,rM,oM,YA,qA=At(()=>{_n();al();tr();Bo={},ws=null,Jt=oi.heads,sM=Object.keys(Jt.pos);a0=n=>Bo[n],Tf=n=>n.head&&Jt.pos[n.head]?n.head:(()=>{let e=new le(n.skin),t=e.r*.3+e.g*.6+e.b*.1;return n.girl?t<.2?"zuri":t<.48?"lina":"ruby":(t<.2?"kofi":t<.4?"lian":"kian").replace("lian","kian")})(),rM="attribute vec3 can,dS,dB; attribute vec4 nS; uniform float blink,smile; uniform vec3 hairS,hairO; varying vec3 vCan; attribute vec2 za; varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;",oM=`uniform float curl; varying vec3 vCan; uniform sampler2D mask; uniform float freck; varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;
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
 return c; }`;YA=class{constructor(e){this.look=e;let t=this.mat=aM({...e,kit:lM(e)});this.bones=WA(),this.group=new Bn,this.tilt=new Bn,this.group.add(this.tilt),this.skel=new Ia(this.bones,r0());for(let r of this.bones)this.tilt.add(r);let i=(r,o,a)=>{let l=new Ra(Bo[r],o);return l.bind(this.skel,new ke),l.frustumCulled=!1,l.castShadow=a,l.receiveShadow=!a,this.tilt.add(l),l};this.body=i("body",t,!1),this.hn="head_"+Tf(e),this.head=i(this.hn,t,!1),e.hair&&e.hair!=="none"&&i("hair_"+e.hair,t,!1),e.band&&i("band",t,!1);let s=new dn({colorWrite:!1,depthWrite:!1});if(this.shadow=i("low",s,!0),i(this.hn+"_lo",s,!0).receiveShadow=!1,this.shadow.receiveShadow=!1,e.hair&&e.hair!=="none"){let r=i("hair_"+e.hair,s,!0);r.receiveShadow=!1}this.pose=qt(),this.group.scale.setScalar(e.scale||1),this.nextBlink=1+Math.random()*3}detail(e){this.body.geometry=Bo[e?"body":"mid"],this.head.geometry=Bo[this.hn+(e?"":"_lo")]}set(e,t,i,s){this.pose=e,this.group.position.set(t,0,i),this.group.rotation.y=s,this.tilt.position.y=e[S.ry],this.tilt.rotation.set(e[S.rpitch],0,e[S.rroll]),XA(this.bones,e)}face(e,t){this.nextBlink-=t;let i=this.mat.userData.u;this.nextBlink<0&&(i.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI),this.nextBlink<-.16&&(this.nextBlink=1.5+Math.random()*4,i.blink.value=0))}}});var jA={};np(jA,{G:()=>cM,GOAL_H:()=>Lf,HALF:()=>Df,KD:()=>AM,KEEPER_LEN:()=>pM,KEEPER_R:()=>mM,KM:()=>hM,NET_D:()=>dM,POST_R:()=>fM,R:()=>KA,SPIN_TAU:()=>uM,WALL_HIGH:()=>xM,WALL_LOW:()=>vM,WALL_R:()=>gM,keeperCapsule:()=>If,keeperSpot:()=>Tr,keeperStep:()=>Rf,layWall:()=>Ro,makeBall:()=>Ms,makeKeeper:()=>Cr,makeShot:()=>bs,path:()=>Ff,predictCross:()=>u0,rng:()=>yM,solve:()=>Uf,step:()=>Pr,stepFlight:()=>ZA});function yM(n){let e=n>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296)}function Ro(n,e,t,i){let s=i||(n[0]>=0?1:-1),r=s*(3.66+.35),o=0,a=r-n[0],l=o-n[2],c=Math.hypot(a,l);a/=c,l/=c;let h=-l,A=a;h*-s<0&&(h=-h,A=-A);let u=[];for(let f=0;f<e;f++){let d=.12+f*.5;u.push({x:n[0]+a*t+h*d,z:n[2]+l*t+A*d})}return{players:u,side:s,face:e===0?0:Math.atan2(n[0]-u[0].x,n[2]-u[0].z)}}function Tr(n,e){let t=-3.66-n[0],i=-n[2],s=3.66-n[0],r=-n[2],o=Math.hypot(t,i),a=Math.hypot(s,r),l=t/o+s/a,c=i/o+r/a,h=.45,A=(h-n[2])/c,u=n[0]+l*A;return u+=-e*.45,{x:Math.max(-1.6,Math.min(1.6,u)),z:h}}function Cr(n,e){return{x0:n.x,z:n.z,react:e.react,reach:e.reach,read:e.read,quick:e.quick,track:e.track??.6,early:e.early??.42,plan:null,t:0,side:1,bx:n.x,by:0,th:0,crouch:0,mode:"ready",caught:!1}}function c0(n,e,t,i=1){let s=Math.sign(n)||1,r=Math.abs(n),o=1.15*t.reach*i,a=.78*t.reach*i,l=.5+1.04*i,c=2.12,h=null,A=1e9;for(let d of _M){if(d>l)break;let v=Math.sin(d),m=Math.cos(d);for(let p=0;p<=8;p++)for(let w=0;w<=4;w++){let C=o*p/8,b=a*w/4,I=r-C,T=e-b-.12,g=Math.max(0,Math.min(1,(I*v*c+T*(m*c-.12))/(c*c))),x=Math.hypot(I-v*c*g,T-(m*c-.12)*g),L=Math.max(0,x-.05)*9+Math.max(0,.5-g)*.5+C*.22+b*.4+d*.16;L<A&&(A=L,h={bx:C,by:b,th:d})}}let u=h.th>.55||h.bx>.75,f=u?"dive":h.by>.05?"jump":"stand";return{bx:h.bx*s,by:h.by,th:h.th*s,crouch:f==="stand"&&e<.7?1:0,mode:f}}function Rf(n,e,t,i){if(n.t+=e,n.caught)return;n.n=(n.n||0)+1;let s=h=>({cx:Math.max(-3.66-.4,Math.min(3.66+.4,h.x)),cy:Math.max(.15,Math.min(2.6,h.y))});if(n.t>=n.react&&t&&!(n.plan&&n.plan.pose)&&(!n.plan||n.n%4===0)){let h=n.plan?Math.min(1,(n.t-n.react)/Math.max(.2,n.plan.tc-n.react)):0,A=i(n.read+(1-n.read)*n.track*h),u=A?s(A):{cx:n.x0,cy:1};n.plan={...u,tc:A?n.t+A.t:n.t+.8,start:null,pose:null,dur:0}}if(!n.plan)return;let r=n.plan;if(!r.pose){let h=r.cx-n.x0;n.x0+=Math.sign(h)*Math.min(Math.abs(h)*.6,2.1*n.quick*e);let A=Math.abs(r.cx-n.x0),u=(A<.6?.2:.2+.2*(A-.6))/n.quick,f=Math.min(u,n.early);if(n.t>=r.tc-f-.03||n.t>n.react+1.2)r.f=Math.min(1,Math.max(.2,(r.tc-n.t)/u)),r.pose=c0(r.cx-n.x0,r.cy,n,r.f),r.start=n.t,r.dur=Math.max(.16,Math.min(u,r.tc-n.t-.02)),n.mode=r.pose.mode;else{n.bx=n.x0;return}}let o=r.pose,a=Math.min(1,(n.t-r.start)/r.dur);if(t&&a<.8&&n.n%4===0&&t.v[2]<-3){let h=i(1);if(h){let A=s(h),u=1.5*n.quick*e*4,f=A.cx-r.cx,d=A.cy-r.cy,v=Math.hypot(f,d),m=v>u?u/v:1;r.cx+=f*m,r.cy+=d*m,r.tc=n.t+h.t;let p=c0(r.cx-n.x0,r.cy,n,r.f),w=Math.min(1,e*4*16);(Math.sign(p.th)===Math.sign(o.th)||Math.abs(o.th)<.4)&&(o.bx+=(p.bx-o.bx)*w,o.by+=(p.by-o.by)*w,o.th+=(p.th-o.th)*w)}}let l=1-(1-a)*(1-a);if(o.mode==="stand"){n.bx=n.x0+o.bx*l,n.by=0,n.th=o.th*l,n.crouch=o.crouch*l;return}let c=n.t-r.start-r.dur;if(n.bx=n.x0+o.bx*l,n.th=o.th*l,c<=.08)n.by=o.by*Math.sin(Math.min(1,a*1.15)*Math.PI/2);else{let h=Math.min(1,(c-.08)/.4);if(n.by=o.by*(1-h*h),o.mode==="dive"){let A=Math.sign(o.th)*Math.PI/2;n.th=o.th+(A-o.th)*h*h}}}function If(n){let e=n.crouch?2.12-.55*n.crouch:2.12,t=ul(n.bx,n.by+.12,n.z),i=ul(n.bx+Math.sin(n.th)*e,n.by+Math.cos(n.th)*e,n.z);return{a:t,b:i,r:.24}}function Ms(n){return{p:[...n],v:ul(),w:ul(),knuckle:null,t:0,rolled:0}}function wM(n,e){let t=n.v,i=n.w,s=fl(t);e[0]=-.0135*s*t[0]+.0102*(i[1]*t[2]-i[2]*t[1]),e[1]=-9.81-.0135*s*t[1]+.0102*(i[2]*t[0]-i[0]*t[2]),e[2]=-.0135*s*t[2]+.0102*(i[0]*t[1]-i[1]*t[0]);let r=n.knuckle;if(r&&s>14&&n.p[1]>.11+.02){let o=Math.min(1,(s-14)/10);e[0]+=r.ax*o*Math.sin(n.t*r.fx+r.px),e[1]+=r.ay*o*Math.sin(n.t*r.fy+r.py)}}function Pf(n,e,t,i,s,r){let o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],a=[n.p[0]-e[0],n.p[1]-e[1],n.p[2]-e[2]],l=Math.max(0,Math.min(1,Cf(a,o)/(Cf(o,o)||1))),c=[e[0]+o[0]*l,e[1]+o[1]*l,e[2]+o[2]*l],h=[n.p[0]-c[0],n.p[1]-c[1],n.p[2]-c[2]],A=fl(h),u=.11+i;if(A>=u||A===0)return null;let f=[h[0]/A,h[1]/A,h[2]/A];n.p[0]=c[0]+f[0]*u,n.p[1]=c[1]+f[1]*u,n.p[2]=c[2]+f[2]*u;let d=Cf(n.v,f);if(d>=0)return null;let v=-d;return n.v[0]-=(1+s)*d*f[0],n.v[1]-=(1+s)*d*f[1],n.v[2]-=(1+s)*d*f[2],r||(n.w[0]*=.3,n.w[1]*=.3,n.w[2]*=.3),n.knuckle=null,{n:f,q:c,t:l,speed:v}}function bs(n,e){return{b:n,world:e,ev:[],result:null,flags:{wall:0,keeper:0,post:0,crossed:!1,goal:!1},time:0,settle:0,cross:null,inGoal:!1}}function Pr(n,e){let t=n.b,i=n.world,s=n.flags;if(n.time+=e,t.t+=e,i.keeper){let a=i.keeper;if(a.caught){let l=If(a);t.p[0]=l.a[0]+(l.b[0]-l.a[0])*.62,t.p[1]=Math.max(.11,l.a[1]+(l.b[1]-l.a[1])*.62),t.p[2]=a.z+.25,t.v[0]=t.v[1]=t.v[2]=0,Rf(a,e,t,()=>null),A0(n);return}Rf(a,e,t,l=>u0(t,l,i.wall))}wM(t,JA),t.v[0]+=JA[0]*e,t.v[1]+=JA[1]*e,t.v[2]+=JA[2]*e;let r=t.p[2];t.p[0]+=t.v[0]*e,t.p[1]+=t.v[1]*e,t.p[2]+=t.v[2]*e;let o=Math.exp(-e/6);if(t.w[0]*=o,t.w[1]*=o,t.w[2]*=o,t.p[1]<.11){if(t.p[1]=.11,t.v[1]<0){let a=-t.v[1];t.v[1]=a>.7?a*.5:0,a>1.2&&n.ev.push({type:"bounce",speed:a,p:[...t.p]}),t.v[0]*=.93,t.v[2]*=.93,t.w[0]*=.7,t.w[1]*=.85,t.w[2]*=.7,t.knuckle=null}if(t.v[1]===0){let a=Math.max(0,1-1.1*e);t.v[0]*=a,t.v[2]*=a,t.rolled=1}}if(i.wall)for(let a of i.wall){if(Math.abs(t.p[0]-a.x)>.6||Math.abs(t.p[2]-a.z)>.6)continue;if(t.blast){if(!(n.down||(n.down=[])).includes(a)&&Math.hypot(t.p[0]-a.x,t.p[2]-a.z)<.11+.25&&t.p[1]<1.6+.25){if(n.down.push(a),n.down.length===1)for(let c of[0,1,2])t.v[c]*=.94;n.ev.push({type:"blast",p:[...t.p],who:a})}continue}let l=Pf(t,[a.x,.18,a.z],[a.x,1.6,a.z],.25,.3,!1);l&&(s.wall++,n.ev.push({type:"wall",speed:l.speed,p:[...t.p],who:a}))}if(i.keeper&&!i.keeper.caught&&t.p[2]<3&&t.p[2]>-1){let a=i.keeper,l=If(a),c=Pf(t,l.a,l.b,l.r,.28,!1);if(c){s.keeper++;let h=c.t<.75;c.speed<14.5&&h&&!s.goal?(a.caught=!0,n.ev.push({type:"catch",speed:c.speed,p:[...t.p]})):(t.v[0]+=Math.sign(t.p[0]-a.x0||1)*c.speed*.25,t.v[2]=Math.abs(t.v[2])*.6+1.5,n.ev.push({type:"save",speed:c.speed,p:[...t.p]}))}}if(t.p[2]>-2-.3&&t.p[2]<.5){let a=[[[-3.66,0,0],[-3.66,2.44,0]],[[3.66,0,0],[3.66,2.44,0]],[[-3.66,2.44,0],[3.66,2.44,0]]];for(let l=0;l<3;l++){let c=Pf(t,a[l][0],a[l][1],.06,.62,!0);c&&(s.post++,n.ev.push({type:l===2?"bar":"post",speed:c.speed,p:[...t.p]}))}}if(!s.crossed&&t.p[2]<-.11&&r>=-.11&&(s.crossed=!0,n.cross={x:t.p[0],y:t.p[1],t:n.time,speed:fl(t.v)},Math.abs(t.p[0])<3.66&&t.p[1]<2.44&&(s.goal=!0,n.inGoal=!0,n.ev.push({type:"goal",p:[...t.p]}))),n.inGoal){let a=!1;t.p[2]<-2+.11&&(t.p[2]=-2+.11,t.v[2]<0&&(a=fl(t.v)>3,t.v[2]*=-.08,t.v[0]*=.35,t.v[1]*=.35)),Math.abs(t.p[0])>3.66-.11&&(t.p[0]=Math.sign(t.p[0])*(3.66-.11),t.v[0]*t.p[0]>0&&(a=a||Math.abs(t.v[0])>3,t.v[0]*=-.1,t.v[2]*=.5)),t.p[1]>2.44-.11&&(t.p[1]=2.44-.11,t.v[1]>0&&(a=a||t.v[1]>3,t.v[1]*=-.1,t.v[2]*=.6)),a&&n.ev.push({type:"net",p:[...t.p],v:[...t.v]})}else s.crossed&&t.p[2]<-4.6&&t.v[2]<0&&(t.p[2]=-4.6,t.v[2]*=-.3,t.v[0]*=.5,t.p[1]<1.1&&n.ev.push({type:"board",p:[...t.p]}));Math.abs(t.p[0])>33&&t.v[0]*t.p[0]>0&&(t.v[0]*=-.3),A0(n)}function A0(n){if(n.result)return;let e=n.flags,t=n.b;if(e.goal){n.result=h0(n,"goal");return}let s=fl(t.v)<.4&&t.p[1]<=.11+.01,r=n.world.keeper&&n.world.keeper.caught;if(e.crossed||s||r||n.time>5||e.keeper&&n.time>(n.keeperAt||(n.keeperAt=n.time))+1.4){let o="short";e.keeper?o="save":e.wall?o="wall":e.post?o="post":e.crossed&&(o=n.cross.y>=2.44?"over":"wide"),n.result=h0(n,o)}}function h0(n,e){return{kind:e,at:n.time,cross:n.cross,post:n.flags.post>0,keeper:n.flags.keeper>0,wall:n.flags.wall>0}}function u0(n,e,t){let i={p:[...n.p],v:[...n.v],w:[n.w[0]*e,n.w[1]*e,n.w[2]*e],knuckle:null,blast:n.blast,t:n.t},s=bs(i,{wall:t,keeper:null});for(let r=0;r<400&&(ZA(s,1/120),!(s.flags.crossed||s.result));r++)if(i.p[2]<.6&&i.v[2]<0){let o=(i.p[2]+0)/-i.v[2];return{x:i.p[0]+i.v[0]*o,y:Math.max(.11,i.p[1]+i.v[1]*o-4.9*o*o),t:s.time+o}}return s.cross?{x:s.cross.x,y:s.cross.y,t:s.cross.t}:null}function ZA(n,e){let t=n.world.keeper;n.world.keeper=null,Pr(n,e),n.world.keeper=t}function Ff(n,e,t,i,s=2.2,r=1/60,o=null){let a=Ms(n);o&&(a.knuckle=o.knuckle,a.blast=o.blast),a.v=[...e],a.w=[...t];let l=bs(a,{wall:i,keeper:null}),c=[[...a.p]],h=Math.ceil(s/r);for(let A=0;A<h;A++){for(let u=0;u<4;u++)ZA(l,r/4);if(c.push([...a.p]),l.flags.wall||l.flags.post||a.p[2]<-.3||l.result)break}return{pts:c,hit:l.flags.wall?"wall":l.flags.post?"post":null}}function Bf(n,e,t,i,s,r){let o=Ms(n);o.knuckle=r||null;let a=f0(t,i);o.v=[a[0]*e,a[1]*e,a[2]*e],o.w=[...s];let l=bs(o,{wall:null,keeper:null});for(let c=0;c<360;c++){if(ZA(l,1/120),l.flags.crossed)return{x:l.cross.x,y:l.cross.y};if(l.result||o.v[2]>0)break}return{x:o.p[0],y:-1-Math.max(0,o.p[2])}}function Uf(n,e,t,i,s){let r=e.x-n[0],o=n[2],a=Math.atan2(r,o),l=Math.hypot(r,o),c=Math.atan2(e.y-n[1],l)+.5*Math.asin(Math.min(1,9.81*l/(t*t))),h=.003;for(let u=0;u<7;u++){let f=Bf(n,t,a,c,i,s),d=f.x-e.x,v=f.y-e.y;if(Math.abs(d)<.01&&Math.abs(v)<.01)break;let m=Bf(n,t,a+h,c,i,s),p=Bf(n,t,a,c+h,i,s),w=(m.x-f.x)/h,C=(p.x-f.x)/h,b=(m.y-f.y)/h,I=(p.y-f.y)/h,T=w*I-C*b;if(Math.abs(T)<1e-6)break;let g=(I*d-C*v)/T,x=(-b*d+w*v)/T,L=Math.max(Math.abs(g),Math.abs(x));L>.15&&(g*=.15/L,x*=.15/L),a-=g,c-=x,c=Math.max(-.06,Math.min(.78,c))}let A=f0(a,c);return[A[0]*t,A[1]*t,A[2]*t]}var cM,KA,AM,hM,uM,Df,Lf,fM,dM,pM,mM,gM,vM,xM,ul,Cf,fl,_M,JA,f0,Nf=At(()=>{cM=9.81,KA=.11,AM=.0135,hM=.0102,uM=6,Df=3.66,Lf=2.44,fM=.06,dM=2,pM=2.12,mM=.24,gM=.25,vM=.18,xM=1.6,ul=(n=0,e=0,t=0)=>[n,e,t],Cf=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],fl=n=>Math.hypot(n[0],n[1],n[2]);_M=Array.from({length:16},(n,e)=>e*.1+.02);JA=ul();f0=(n,e)=>[Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e)]});function gi(n,e="U12",t=!1,i=0){let s=n+1,r=Ss.findIndex(d=>s<=d),o=MM[s],a=t?0:Math.max(0,2-dl.indexOf(e))+Math.min(2,i),l=(n-3)/49,c=Math.max(0,Math.min(1,(l>.42?.42+(l-.42)*.3:l)+(o?.12:0)-a*.085)),h=(n<3?[0,-5,7][n]:s===50?0:(n*7%13-6)*(1.4+r*.84))*Math.PI/180,A=n<3?14+n:17.5+(r-1)*1.55+n*3%5*.66,u=[Math.sin(h)*A,.11,Math.max(n<3?13:17.2,Math.cos(h)*A)],f=[15677268,9323768,16741414,15083073,41614,3286916][n%6];return{index:n,n:s,r,boss:o,aid:a,title:bM[n],tip:EM[s]||SM[n%6],stage:[0,0,1,n%3,1,2][r],ball:u,empty:n<3,wallCount:Math.max(0,r-1),wallDist:9.15+(n%3-1)*.46,wallSide:Math.sign(u[0])||1,keeper:{react:.34-.12*c,reach:.45+.33*c,read:.3+.5*c,track:.4+.4*c,quick:.58+.25*c,early:.24+.11*c},kit:{shirt:f,socks:f,shorts:16777215},kicks:3,guide:n<8||a>0?"full":n<25?"short":"none"}}var Of,Ss,MM,bM,SM,EM,kf,dl,Br,Io,zf=At(()=>{Of=["Backyard","School Team","Local Club","City League","Canadian Cup","World Championship"],Ss=[3,8,15,25,35,50],MM={8:"Bear",15:"Fox",25:"Ice Guardian",35:"Thunder Keeper",50:"The Legend"},bM="First Goal|Pick a Side|Backyard Hero|Meet the Keeper|The Open Side|Cross the Goal|Hit the Target|Bear at the Gate|One in the Way|Find the Gap|Around the Red|Curl School|Far Post|Break Away|Last Chance|Double Trouble|Through the City|Short Run-Up|Park Derby|Under the Lights|Left Lane|Late Equalizer|Bend It Back|Semifinal Night|The Wall|The Qualifier|Pacific Kick|Rocky Mountain Rise|Prairie Derby|Lakeside Lights|Toronto Roar|Montreal Magic|Atlantic Cross|The Captain|Canada Cup Final|A World Awaits|Four in Line|The Long Way|Touchline Twist|Counterattack|Extra Time|Thunder Alley|The Comeback|High Stakes|Stadium Lights|Quarterfinal|Beyond the Wall|Semifinal|Match Point|Become a Legend".split("|"),SM=["Aim for open grass inside the post.","Draw a gentle curve around the wall.","Try a fast swipe toward the far side.","Watch the keeper. Find the bigger gap.","A longer swipe lifts the ball.","Bend your swipe, then finish straight."],EM={1:"Your first kick! Swipe up from the ball.",2:"Pick a corner. Lean your swipe left or right.",3:"The school scout is watching. Show your aim!",4:"A keeper! Aim away from the gloves.",7:"Hit the gold ring for a bonus.",8:"Bear guards the middle. Go wide!",9:"One defender. Curl around the outside.",15:"Down by one. Beat Fox to save the match!",16:"Two defenders. Pick the open side.",25:"Beat the Ice Guardian to win the city title.",26:"Three in the wall. Look for daylight.",35:"Tied at full time. Win the Canadian Cup!",36:"Four defenders. Bend it around them.",50:"One winning goal to lift the world trophy!"},kf=[{sky:"day"},{sky:"sunset"},{sky:"night"}],dl=["U8","U10","U12","U14"];Br=()=>Math.floor((Date.now()-3456e5)/6048e5),Io=(n,e)=>[8,15,25][e]+(n*5+e*3)%[7,10,10][e]});function $A(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ct;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let A=n[h],u=0,f=0;if(t!==(A.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in A.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(A.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==A.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in A.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(A.morphAttributes[d].length!==n[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(A.morphAttributes[d]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let d;if(t)d=A.index.count;else if(A.attributes.position!==void 0)d=A.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,A=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let d=0;d<f.count;++d)A.push(f.getX(d)+h);h+=n[u].attributes.position.count}l.setIndex(A)}for(let h in r){let A=d0(r[h]);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,A)}for(let h in o){let A=o[h][0].length;if(A!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<A;++u){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][u]);let d=d0(f);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function d0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new tt(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let A=l/t;for(let u=0,f=h.count;u<f;u++)for(let d=0;d<t;d++){let v=h.getComponent(u,d);a.setComponent(u+A,d,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var p0=At(()=>{_n()});var Do,Hf=At(()=>{Do={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var ai,TM,Gf,CM,nr,Lo=At(()=>{_n();ai=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},TM=new fs(-1,1,1,-1,0,1),Gf=class extends Ct{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}},CM=new Gf,nr=class{constructor(e){this._mesh=new Oe(CM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,TM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var eh,m0=At(()=>{_n();Lo();eh=class extends ai{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof xt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Li.clone(e.uniforms),this.material=new xt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new nr(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var pl,th,g0=At(()=>{Lo();pl=class extends ai{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},th=class extends ai{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var nh,v0=At(()=>{_n();Hf();m0();g0();nh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ce);this._width=i.width,this._height=i.height,t=new Ot(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:nn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new eh(Do),this.copyPass.material.blending=ds,this.timer=new Ga}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}pl!==void 0&&(o instanceof pl?i=!0:o instanceof th&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var ih,x0=At(()=>{_n();Lo();ih=class extends ai{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new le}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}});var y0,_0=At(()=>{_n();y0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new le(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var Fo,w0=At(()=>{_n();Lo();Hf();_0();Fo=class n extends ai{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ce(e.x,e.y):new Ce(256,256),this.clearColor=new le(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ot(r,o,{type:nn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let A=new Ot(r,o,{type:nn,depthBuffer:!1});A.texture.name="UnrealBloomPass.h"+h,A.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(A);let u=new Ot(r,o,{type:nn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=y0;this.highPassUniforms=Li.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ce(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Li.clone(Do.uniforms),this.blendMaterial=new xt({uniforms:this.copyUniforms,vertexShader:Do.vertexShader,fragmentShader:Do.fragmentShader,premultipliedAlpha:!0,blending:ps,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new le,this._oldClearAlpha=1,this._basic=new dn,this._fsQuad=new nr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ce(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new xt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ce(.5,.5)},direction:{value:new Ce(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new xt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Fo.BlurDirectionX=new Ce(1,0);Fo.BlurDirectionY=new Ce(0,1)});var ml,M0=At(()=>{ml={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var sh,b0=At(()=>{_n();Lo();M0();sh=class extends ai{constructor(){super(),this.isOutputPass=!0,this.uniforms=Li.clone(ml.uniforms),this.material=new xo({name:ml.name,uniforms:this.uniforms,vertexShader:ml.vertexShader,fragmentShader:ml.fragmentShader}),this._fsQuad=new nr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ze.getTransfer(this._outputColorSpace)===at&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Qa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Xa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ya?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===qa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});function P0(n){let e=n>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296)}function vl(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function B0(n,e){let t=new Gi(n);return t.colorSpace=en,t.anisotropy=4,e&&(t.wrapS=t.wrapT=Vs,t.repeat.set(e[0],e[1])),t}function gl(n,e){let t=n.index?n.toNonIndexed():n,i=new le(e),s=t.attributes.position.count,r=new Float32Array(s*3);for(let o=0;o<s;o++)r[o*3]=i.r,r[o*3+1]=i.g,r[o*3+2]=i.b;return t.setAttribute("color",new tt(r,3)),t}function PM(){let n=new xt({side:pn,depthWrite:!1,fog:!1,uniforms:{top:{value:new le},mid:{value:new le},low:{value:new le},sunDir:{value:new U},sunCol:{value:new le},stars:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",fragmentShader:`uniform vec3 top, mid, low, sunCol, sunDir; uniform float stars; varying vec3 vDir;
      float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,45.164)))*43758.5453); }
      void main(){ float y = vDir.y;
        vec3 c = mix(low, mid, smoothstep(-0.02, 0.18, y)); c = mix(c, top, smoothstep(0.18, 0.75, y));
        float s = max(dot(vDir, normalize(sunDir)), 0.);
        c += sunCol * (pow(s, 600.) * 2.5 + pow(s, 12.) * 0.25) * (1. - stars);
        if (stars > 0.) { vec3 q = vDir * 130., f = fract(q) - .5; float id = h(floor(q)); float st = step(0.985, id) * smoothstep(.22, .0, length(f)) * smoothstep(0.04, 0.3, y) * (.35 + .65 * fract(id * 517.)); c += vec3(st) * stars * 0.9; }
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),e=new Oe(new hs(400,32,16),n);return e.renderOrder=-10,e.frustumCulled=!1,e}function E0(n){let e=new Ii({color:16777215,roughness:.92,metalness:0,envMapIntensity:.35});return e.onBeforeCompile=t=>{t.vertexShader=`varying vec3 vG;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vG=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=`varying vec3 vG; float gh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}
`+t.fragmentShader.replace("#include <color_fragment>",`float gd=length(vViewPosition),near=smoothstep(26.,4.,gd),mid=smoothstep(75.,14.,gd);
       float band=smoothstep(-.06,.06,sin(vG.z*3.14159/5.5)); float cross_=smoothstep(-.06,.06,sin(vG.x*3.14159/5.5));
       vec3 g=mix(vec3(.088,.245,.050),vec3(.135,.335,.070),band*.75+cross_*.25);
       float n=gn(vG.xz*.35)*.6+gn(vG.xz*1.3)*.4; g*=.84+.32*n; g=mix(g,g*vec3(1.28,1.08,.70),smoothstep(.55,.9,gn(vG.xz*.21+7.))*.35);
       float b1=gn(vG.xz*vec2(62.,20.)),b2=gn(vG.zx*vec2(88.,31.)+3.); g*=mix(1.,.74+.52*b1*b2*1.9,near*.85); g*=mix(1.,.86+.28*gn(vG.xz*9.),mid);
       float wear=smoothstep(1.7,.2,length((vG.xz-vec2(0.,.55))*vec2(.42,1.15)))*.55+smoothstep(.55,.1,length(vG.xz-vec2(0.,11.12)))*.5; g=mix(g,vec3(.23,.19,.085)*(.8+.4*b1),wear*(.45+.55*gn(vG.xz*6.)));
       diffuseColor.rgb=g${n?"*.72":""};`)},e.customProgramCacheKey=()=>"grass"+!!n,e}function BM(){let e=[],t=(a,l,c,h)=>{let A=c-a,u=h-l,f=Math.hypot(A,u),d=new tn(f,.12);d.rotateX(-Math.PI/2),d.rotateY(-Math.atan2(u,A)),d.translate((a+c)/2,.012,(l+h)/2),e.push(d)},i=(a,l,c,h,A,u=40)=>{for(let f=0;f<u;f++){let d=h+(A-h)*f/u,v=h+(A-h)*(f+1)/u;t(a+Math.cos(d)*c,l+Math.sin(d)*c,a+Math.cos(v)*c,l+Math.sin(v)*c)}},s=(a,l,c,h)=>{t(-a/2,c,-a/2,c+l*h),t(a/2,c,a/2,c+l*h),t(-a/2,c+l*h,a/2,c+l*h)};for(let[a,l]of[[0,1],[li,-1]]){t(-Gn/2,a,Gn/2,a),s(40.32,16.5,a,l),s(18.32,5.5,a,l);let c=a+11*l,h=Math.acos(5.5/9.15);l>0?i(0,c,9.15,Math.PI/2-(Math.PI/2-h),Math.PI/2+(Math.PI/2-h),24):i(0,c,9.15,-Math.PI/2-(Math.PI/2-h),-Math.PI/2+(Math.PI/2-h),24);let A=new Ua(.13,16);A.rotateX(-Math.PI/2),A.translate(0,.012,c),e.push(A);for(let u of[-1,1])i(u*Gn/2,a,1,l>0?u>0?Math.PI/2:0:u>0?Math.PI:-Math.PI/2,l>0?u>0?Math.PI:Math.PI/2:u>0?1.5*Math.PI:0,8)}t(-Gn/2,0,-Gn/2,li),t(Gn/2,0,Gn/2,li),t(-Gn/2,li/2,Gn/2,li/2),i(0,li/2,9.15,0,Math.PI*2,64);let r=$A(e.map(a=>a.index?a.toNonIndexed():a).map(a=>(a.deleteAttribute("uv"),a.deleteAttribute("normal"),a)));r.computeVertexNormals();let o=new Oe(r,new ni({color:16185070,transparent:!0,opacity:.92,depthWrite:!1}));return o.receiveShadow=!0,o.renderOrder=1,o}function RM(){let n=vl(64,64),e=n.getContext("2d");e.clearRect(0,0,64,64),e.strokeStyle="rgba(255,255,255,1)",e.lineWidth=5,e.beginPath(),e.moveTo(0,32),e.lineTo(32,0),e.lineTo(64,32),e.lineTo(32,64),e.closePath(),e.stroke();let t=new Gi(n);return t.wrapS=t.wrapT=Vs,t}function IM(){let n=new Bn,e=new Ii({color:16777215,emissive:3818064,roughness:.28,metalness:.05}),t=new Ri(Rr,Rr,ir+Rr,16);for(let d of[-1,1]){let v=new Oe(t,e);v.position.set(d*Dt,(ir+Rr)/2,0),v.castShadow=!0,n.add(v)}let i=new Oe(new Ri(Rr,Rr,ir*0+Dt*2+Rr*2,16),e);i.rotation.z=Math.PI/2,i.position.set(0,ir,0),i.castShadow=!0,n.add(i);let s=new ni({color:14278115}),r=d=>new Ri(d,d,1,8),o=(d,v,m=.025)=>{let p=new Oe(r(m),s),w=new U().subVectors(v,d);p.scale.y=w.length(),p.position.copy(d).addScaledVector(w,.5),p.quaternion.setFromUnitVectors(new U(0,1,0),w.normalize()),n.add(p)};for(let d of[-1,1])o(new U(d*Dt,ir,0),new U(d*Dt,2.1,-1.1)),o(new U(d*Dt,2.1,-1.1),new U(d*Dt,0,-vi)),o(new U(d*Dt,.02,0),new U(d*Dt,.02,-vi),.02);o(new U(-Dt,.02,-vi),new U(Dt,.02,-vi),.02);let a={uHit:{value:new U(0,1,-5)},uDir:{value:new U(0,0,-1)},uAmp:{value:0}},l=new ni({map:RM(),emissive:2897476,transparent:!0,alphaTest:.35,side:mn,color:16777215});l.onBeforeCompile=d=>{Object.assign(d.uniforms,a),d.vertexShader=`uniform vec3 uHit, uDir; uniform float uAmp;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       vec4 wpN = modelMatrix * vec4(transformed, 1.);
       float dN = distance(wpN.xyz, uHit);
       float fall = exp(-dN * dN * 1.6);
       float edge = smoothstep(0.0, 0.25, wpN.y) * smoothstep(0.0, 0.4, ${Dt.toFixed(2)} - abs(wpN.x) + 0.3);
       transformed += uDir * uAmp * fall * edge;`)};let c=[],h=(d,v,m,p,w)=>{let C=new tn(1,1,v,m),b=C.attributes.position,I=C.attributes.uv;for(let T=0;T<b.count;T++){let g=I.getX(T),x=I.getY(T),L=new U().lerpVectors(d[0],d[1],g),y=new U().lerpVectors(d[3],d[2],g),P=new U().lerpVectors(L,y,x);b.setXYZ(T,P.x,P.y,P.z),I.setXY(T,g*p,x*w)}C.computeVertexNormals(),c.push(C)},A=(d,v,m)=>new U(d,v,m),u=2.1;h([A(-Dt,0,-vi),A(Dt,0,-vi),A(Dt,u,-vi),A(-Dt,u,-vi)],30,12,50,15),h([A(-Dt,u,-vi),A(Dt,u,-vi),A(Dt,ir,0),A(-Dt,ir,0)],30,10,50,14);for(let d of[-1,1])h([A(d*Dt,0,0),A(d*Dt,0,-vi),A(d*Dt,u,-vi),A(d*Dt,ir,0)],10,12,14,16);let f=new Oe($A(c),l);return f.castShadow=!1,n.add(f),n.userData.mesh=f,n.userData.net=a,n}function DM(n){let e=vl(2048,128),t=e.getContext("2d");n.forEach(([s,r,o],a)=>{t.fillStyle=r,t.fillRect(a*512,0,512,128),t.fillStyle=o,t.font="400 66px Lilita, Arial Black, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(s,a*512+256,68,480)});let i=B0(e);return i.wrapS=Vs,i}function LM(n){let e=a0("crowd"),t=e.attributes.position.count,i=WA();XA(i,n);for(let d of i)d.updateMatrix();let s=oi.names.map(d=>new U(...oi.bones[d])),r=new Float32Array(t*3),o=new Float32Array(t*3),a=new Float32Array(t),l=new U,c=new U,h=new U,A=new U,u=new U;for(let d=0;d<t;d++){l.fromBufferAttribute(e.attributes.position,d),u.fromBufferAttribute(e.attributes.normal,d),h.set(0,0,0),A.set(0,0,0);for(let v=0;v<4;v++){let m=e.attributes.skinWeight.getComponent(d,v);if(!m)continue;let p=e.attributes.skinIndex.getComponent(d,v);c.copy(l).sub(s[p]).applyMatrix4(i[p].matrix),h.addScaledVector(c,m),c.copy(u).applyQuaternion(i[p].quaternion),A.addScaledVector(c,m)}h.toArray(r,d*3),A.normalize().toArray(o,d*3),a[d]=e.attributes.za.getX(d)}let f=new Ct;return f.setAttribute("position",new tt(r,3)),f.setAttribute("normal",new tt(o,3)),f.setAttribute("zone",new tt(a,1)),f.setIndex(e.index),f}function FM(n,e,t,i){let a=new Ot(1024,192,{generateMipmaps:!0,minFilter:si,samples:4}),l=new Ti,c=new fs(0,8,1.95,0,.1,10);c.position.z=5;let h=new xt({side:mn,vertexShader:"attribute float zone;varying float z;varying vec3 n,p;void main(){z=zone;n=normalize(mat3(modelMatrix)*normal);p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float z;varying vec3 n,p;void main(){float l=.45+.55*max(0.,dot(normalize(n),normalize(vec3(.35,.8,.55))))+.12*n.z;vec3 c=z<.5?(p.y>1.46?vec3(0.,0.,1.):vec3(1.,0.,0.)):z<1.5?vec3(0.,1.,0.):vec3(0.,0.,1.);gl_FragColor=vec4(c*l,1.);}"});for(let L=0;L<8;L++){let y=qt(),P=L>3;if(y[S.py]=-.02,y[S.hyaw]=[.3,-.4,.1,0][L%4],y[S.croll]=[.08,-.06,0,.1][L%4],P){let F=[2.75,2.5,2.9,2.2][L-4];y[S.AL]=F,y[S.AR]=L===6?.5:F-.15,y[S.AL+1]=y[S.AR+1]=[.4,.75,.3,.5][L-4],y[S.AL+3]=y[S.AR+3]=[.4,.2,.6,1.2][L-4]}else y[S.AL]=y[S.AR]=[.3,1,.9,.6][L],y[S.AL+3]=y[S.AR+3]=[.4,1.3,1.9,1.5][L],y[S.AL+2]=y[S.AR+2]=[0,.8,1.1,.9][L];let B=new Oe(LM(y),h);B.position.x=L+.5,B.rotation.y=[.15,-.2,0,.1][L%4],l.add(B)}let A=n.getRenderTarget(),u=n.getClearColor(new le).clone(),f=n.getClearAlpha();n.setRenderTarget(a),n.setClearColor(0,0),n.clear(),n.render(l,c),n.setRenderTarget(A),n.setClearColor(u,f),l.traverse(L=>L.geometry&&L.geometry.dispose()),h.dispose();let d=new Ha,v=new tn(1,1.95);v.translate(0,.975,0),d.index=v.index,d.attributes.position=v.attributes.position,d.attributes.uv=v.attributes.uv;let m=e.length,p=new Float32Array(m*4),w=new Float32Array(m*3),C=new Float32Array(m*3),b=new Float32Array(m*3),I=new le,T=[1712448,3813205,2109500,2759188,1183248];for(let L=m-1;L>0;L--){let y=t()*(L+1)|0;[e[L],e[y]]=[e[y],e[L]]}e.forEach((L,y)=>{p.set([L[0],L[1]-.62,L[2],L[4]],y*4),I.setHex(T0[t()*T0.length|0]).toArray(w,y*3),I.setHex(C0[t()*C0.length|0]).toArray(C,y*3),I.setHex(T[t()*T.length|0]).toArray(b,y*3)}),d.setAttribute("iA",new Bi(p,4)),d.setAttribute("iS",new Bi(w,3)),d.setAttribute("iK",new Bi(C,3)),d.setAttribute("iD",new Bi(b,3)),d.instanceCount=m;let g=new xt({fog:!0,uniforms:{...Li.clone(ye.fog),map:{value:a.texture},uTime:i.uTime,uCheer:i.uCheer,uDim:i.uDim},vertexShader:`attribute vec4 iA;attribute vec3 iS,iK,iD;uniform float uTime,uCheer;varying vec2 u;varying vec3 a,b,c;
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
      }`}),x=new Oe(d,g);return x.frustumCulled=!1,x.userData.total=m,x.userData.share=L=>{d.instanceCount=Math.floor(m*L)},x}function UM(n,e,t,i){let s=new ni({vertexColors:!0}),r=[],o=[],a=(x,L,y,P,B,F=.85,R=.5,O=1.6,G=!0)=>{let H=Math.cos(P),te=Math.sin(P),X=(ve,Re,J,he)=>{ve.rotateY(P),ve.translate(x+Re*H+he*te,J,L-Re*te+he*H),r.push(ve)};X(gl(new yn(y,O,.6),2240348),0,O/2,0);for(let ve=0;ve<B;ve++){let Re=O+ve*R,J=.3+ve*F;X(gl(new yn(y,R,F+.02),ve%2?2572426:2045044),0,Re+R/2-R,J+F/2),o.push({cx:x,cz:L,cos:H,sin:te,along:y,y:Re,z:J+F*.55})}let $=O+B*R,ie=.3+B*F;if(X(gl(new yn(y,$+3,.6),1910864),0,($+3)/2,ie+.3),G){X(gl(new yn(y+2,.5,ie*.75),3819136),0,$+6,ie-ie*.37);for(let ve=-y/2;ve<=y/2;ve+=y/6)X(gl(new yn(.4,6,.4),5858714),ve,$+3,ie)}};a(0,-9.5,96,Math.PI,16,.85,.5,1.6,!1),a(-Gn/2-6,30,88,-Math.PI/2,14),a(Gn/2+6,30,88,Math.PI/2,14),a(0,li+9.5,96,0,14,.85,.5,1.6,!0),a(-44,-6,22,Math.PI+.75,14,.85,.5,1.6,!1),a(44,-6,22,Math.PI-.75,14,.85,.5,1.6,!1);let l=$A(r),c=new Oe(l,s);c.receiveShadow=!0,n.add(c);let h=P0(99),A=[];for(let x of o)for(let L=-x.along/2+.4;L<x.along/2-.3;L+=.62){if(h()<.07)continue;let y=L+(h()-.5)*.15,P=x.z+(h()-.5)*.1,B=x.cx+y*x.cos+P*x.sin,F=x.cz-y*x.sin+P*x.cos;A.push([B,x.y,F,h(),Math.atan2(-x.sin,-x.cos)])}let u={uTime:{value:0},uCheer:e,uDim:{value:1}},f=FM(t,A,h,u);n.add(f);let d=[[813496,16777215],[16766474,813496],[15087942,16777215],[3727483,1118481],[16747546,16777215],[8072383,16766474]],v=new tn(2.4,1.5,12,4);v.translate(1.2,0,0);let m=[],p=x=>{let L=vl(64,32),y=L.getContext("2d");y.fillStyle="#"+x[0].toString(16).padStart(6,"0"),y.fillRect(0,0,64,32),y.fillStyle="#"+x[1].toString(16).padStart(6,"0"),y.fillRect(0,11,64,10);let P=new ni({map:B0(L),side:mn});return P.onBeforeCompile=B=>{B.uniforms.uTime=u.uTime,B.vertexShader=`uniform float uTime;
`+B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
         float k = position.x / 2.4;
         transformed.z += sin(uTime * 4.0 + position.x * 2.5 + modelMatrix[3][0]) * 0.22 * k;
         transformed.y += sin(uTime * 3.0 + position.x * 1.7) * 0.06 * k;`)},P},w=new Ri(.05,.05,4,6),C=new ni({color:13421772});for(let x=0;x<9;x++){let L=-40+x*10,y=1.6+16*.5-.45,P=new Oe(w,C);P.position.set(L,y+2,-23),n.add(P);let B=new Oe(v,p(d[x%d.length]));B.position.set(L,y+3.2,-23),n.add(B),m.push(B)}let b=DM(i),I=new dn({map:b}),T=x=>{let L=new yn(x,.95,.12),y=L.attributes.uv;for(let P=0;P<y.count;P++)y.setX(P,y.getX(P)*x/16);return L};for(let x of[-1,1]){let L=new Oe(T(23),I);L.position.set(x*18.5,.48,-4.7),n.add(L)}let g=new Oe(new yn(14,1.5,.12),new ni({color:1451866}));g.position.set(0,.74,-4.7),n.add(g);for(let x of[-1,1]){let L=new Oe(T(56),I);L.position.set(x*(Gn/2+3.2),.48,26),L.rotation.y=Math.PI/2,n.add(L)}return{screen:g,crowd:[f],uni:u,ledTex:b,flags:m}}function NM(n){let e=new Bn,t=new ni({color:10134706}),i=new dn({color:16776168}),s=(()=>{let o=vl(64,64),a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);return l.addColorStop(0,"rgba(255,250,230,1)"),l.addColorStop(.25,"rgba(255,240,200,0.45)"),l.addColorStop(1,"rgba(255,240,200,0)"),a.fillStyle=l,a.fillRect(0,0,64,64),new Gi(o)})(),r=[];for(let[o,a]of[[-52,-22],[52,-22],[-52,70],[52,70]]){let l=new Oe(new Ri(.5,.8,42,8),t);l.position.set(o,21,a),e.add(l);let c=new Bn;c.position.set(o,43,a),c.lookAt(0,0,20);let h=new Oe(new yn(8,5,.6),t);c.add(h);for(let u=0;u<4;u++)for(let f=0;f<3;f++){let d=new Oe(new tn(1.5,1.2),i);d.position.set(-2.8+u*1.85,-1.5+f*1.5,.32),c.add(d)}let A=new fo(new yr({map:s,transparent:!0,depthWrite:!1,blending:ps,color:16777215}));A.scale.set(26,26,1),A.position.set(o,43,a),e.add(A),r.push(A),e.add(c)}return n.add(e),{group:e,glows:r,lampMat:i}}function OM(n){let e=vl(128,64),t=e.getContext("2d");for(let o=0;o<14;o++){let a=20+Math.random()*88,l=24+Math.random()*18,c=10+Math.random()*14,h=t.createRadialGradient(a,l,0,a,l,c);h.addColorStop(0,"rgba(255,255,255,0.9)"),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.beginPath(),t.arc(a,l,c,0,Math.PI*2),t.fill()}let i=new Gi(e),s=[],r=P0(3);for(let o=0;o<9;o++){let a=new fo(new yr({map:i,transparent:!0,depthWrite:!1,fog:!1})),l=-Math.PI*.95+r()*Math.PI*.9;a.position.set(Math.cos(l)*300,60+r()*70,-Math.abs(Math.sin(l))*300-40),a.scale.set(120+r()*80,40+r()*20,1),n.add(a),s.push(a)}return s}function kM(n,e){let t=new Ti,i=o=>new le(o);t.add(new Oe(new hs(10,24,16),new xt({side:pn,uniforms:{t:{value:i(e.top)},m:{value:i(e.mid)},l:{value:i(e.low)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 t,m,l;void main(){float y=normalize(d).y;vec3 c=y>0.?mix(mix(l,m,smoothstep(0.,.25,y)),t,smoothstep(.2,.8,y)):mix(l*.5,vec3(.07,.17,.05),smoothstep(0.,-.2,y));gl_FragColor=vec4(c,1.);}"})));for(let[o,a]of[[7,5],[-7,5],[7,-4],[-7,-4]]){let l=new Oe(new tn(2.6,1.3),new dn({side:mn,color:new le(13,12.5,11.5).multiplyScalar(.35+.65*e.lamps)}));l.position.set(o,5,a),l.lookAt(0,0,0),t.add(l)}let s=new To(n),r=s.fromScene(t,.02).texture;return s.dispose(),r}function R0(n,e,t){let i={},s=.2,r=null,o=null,a=null,l=new Ti,c=PM();l.add(c),l.fog=new Ta(13625339,90,330);let h=new us(16777215,4482594,1);l.add(h);let A=new di(16777215,2.5);A.castShadow=e.shadows,A.shadow.mapSize.set(e.shadowSize,e.shadowSize),A.shadow.bias=-4e-4,A.shadow.normalBias=.03,A.shadow.radius=3;let u=A.shadow.camera;u.near=1,u.far=160,u.left=-24,u.right=24,u.top=24,u.bottom=-24,l.add(A,A.target);let f=new Oe(new tn(Gn,li),E0(!1));f.rotation.x=-Math.PI/2,f.position.set(0,0,li/2),f.receiveShadow=!0,l.add(f);let d=new Oe(new tn(Gn+30,li+30),E0(!0));d.rotation.x=-Math.PI/2,d.position.set(0,-.01,li/2),d.receiveShadow=!0,l.add(d);let v=new Oe(new tn(Gn+70,li+70),new ni({color:1844288}));v.rotation.x=-Math.PI/2,v.position.set(0,-.03,li/2),l.add(v),l.add(BM());let m=IM();l.add(m);let p={value:0},w=UM(l,p,n,t),C=NM(l),b=OM(l);function I(B){let F=S0[B]||S0.day,R=c.material.uniforms;R.top.value.setHex(F.top),R.mid.value.setHex(F.mid),R.low.value.setHex(F.low),R.sunDir.value.set(...F.sun).normalize(),R.sunCol.value.setHex(F.sunCol),R.stars.value=B==="night"?1:0,l.fog.color.setHex(F.fog),h.color.setHex(F.hemi[0]),h.groundColor.setHex(F.hemi[1]),h.intensity=F.hemi[2],A.color.setHex(F.sunCol),A.intensity=F.sunI,A.userData.dir=new U(...F.sun).normalize(),n.toneMappingExposure=F.exposure,C.glows.forEach(O=>{O.visible=F.lamps>0,O.material.opacity=F.lamps}),F.lamps?C.lampMat.color.setRGB(3.6,3.5,3.2):C.lampMat.color.setHex(12568271),w.uni.uDim.value=F.crowd,l.environment=i[B]||(i[B]=kM(n,F)),l.environmentIntensity=F.env,s=F.bloom,r&&(r.strength=F.bloom),b.forEach(O=>{O.visible=B!=="night",O.material.color.setHex(B==="sunset"?14256800:16777215)})}function T(B,F){let R=A.userData.dir||new U(.4,.75,-.55);A.target.position.copy(B),A.position.copy(B).addScaledVector(R,70),u.left=-F,u.right=F,u.top=F,u.bottom=-F,u.updateProjectionMatrix()}let g=0,x=0;function L(B,F){let R=m.userData.net;R.uHit.value.set(B[0],B[1],B[2]);let O=new U(F[0],F[1]*.4,F[2]);O.lengthSq()<.01&&O.set(0,0,-1),O.normalize(),R.uDir.value.copy(O),x=Math.min(9,2+Math.hypot(...F)*.35)}function y(B,F){w.uni.uTime.value=B,w.ledTex.offset.x=B*.02%1,x+=(-g*60-x*7)*F,g+=x*F,m.userData.net.uAmp.value=g}function P(B,F){if(e.still)return;if(e.glow===!1)return n.render(B,F);o||(o=new nh(n,new Ot(4,4,{type:nn,samples:4})),a=new ih(B,F),r=new Fo(new Ce(256,256),s,.55,.95),o.addPass(a),o.addPass(r),o.addPass(new sh));let R=n.getSize(new Ce),O=n.getPixelRatio(),G=R.x+"/"+R.y+"/"+O;G!==o.k&&(o.k=G,o.setPixelRatio(O),o.setSize(R.x,R.y)),a.scene=B,a.camera=F,r.strength=B===l?s:.16,o.render()}return{render:P,quality:e,goal:m,screen:w.screen,crowd:w.crowd,scene:l,setSky:I,aimShadow:T,netHit:L,update:y,cheer:p,sun:A}}var Dt,ir,Rr,vi,Gn,li,S0,T0,C0,I0=At(()=>{_n();p0();v0();x0();w0();b0();qA();tr();al();Dt=3.66,ir=2.44,Rr=.06,vi=2;Gn=68,li=105;S0={day:{top:3112920,mid:8175858,low:13888763,sun:[.55,.8,.45],sunCol:16773586,sunI:3,hemi:[14085375,6261317,.75],fog:12574967,exposure:1,lamps:0,env:.62,crowd:.92,bloom:.12},sunset:{top:2765944,mid:8017310,low:16752746,sun:[-.75,.5,.55],sunCol:16761994,sunI:2.9,hemi:[15184072,5523546,.62],fog:12084348,exposure:1,lamps:.7,env:.6,crowd:.72,bloom:.26},night:{top:461606,mid:1385052,low:3820186,sun:[.35,.85,.45],sunCol:15922687,sunI:2.9,hemi:[10466559,2765656,.62],fog:1780322,exposure:1.05,lamps:1,env:.55,crowd:.5,bloom:.3}};T0=[813496,813496,813496,16777215,16777215,16766474,15087942,16747546,2792847,8072383,3727483,16196997,1118481],C0=[15845283,14724230,13011810,10249796,7293490]});function U0(n){let e=Uo(n),t=oh(),i={level:t&&Number.isFinite(t.level)?t.level:1};for(let s in D0.kian){let r=t&&t.heroes[e]&&t.heroes[e].skills?+t.heroes[e].skills[s]:NaN,o=t&&t.coach?+t.coach[s]:0;i[s]=Math.min(10,Math.max(1,Number.isFinite(r)?r:D0[e][s])+(o>0?Math.min(2,o):0))}return i}function Qf(n){let e=U0(n),t=i=>Math.max(-.15,Math.min(1,(i-3)/7));return{shot:t(e.shot),dribble:t(e.dribble),pass:t(e.pass),speed:t(e.speed),level:e.level}}function HM(n,e){let t=oh(),i=Uo(e),s=t&&t.heroes[i];if(!s||!(s.free>0)||!O0.some(r=>r[0]===n)||!(s.skills[n]<(t.max||8)))return!1;s.free--,s.skills[n]++;try{let r=JSON.parse(localStorage.getItem(L0())||"[]");r.push([i,n]),localStorage.setItem(L0(),JSON.stringify(r)),localStorage.setItem("kickademy.growth."+xl(),JSON.stringify(t))}catch{return!1}return!0}function k0(n,e){let t=oh();if(!t)return"";let i=Uo(n),s=t.heroes[i];if(!s||!s.skills)return"";let r=t.max||8,o=U0(n),a=zM(n),l=t.next?Math.max(4,Math.min(100,Math.round((t.xp-t.from)/(t.next-t.from)*100))):100;return`<div class="hg-top"><b>Level ${o.level}</b>${a?`<p class="hg-free"><b>${a}</b> skill point${a>1?"s":""}! Tap +</p>`:`<span>${t.next?`${t.next-t.xp} XP to level ${o.level+1}`:"Top level!"}</span>`}</div><div class="hg-bar"><i style="width:${l}%"></i></div>${O0.map(([c,h])=>{let A=+s.skills[c]||0,u=o[c]-A;return`<div class="hg-row ${e===c?"up":""}"><b>${h}</b><span role="img" aria-label="${h} ${o[c]} of ${r+2}">${Array.from({length:r+2},(f,d)=>`<i class="${d<A?"on":d<A+u?"co":""}"></i>`).join("")}</span>${a?`<button type="button" data-grow="${c}" ${A>=r?"disabled":""} aria-label="Add a point to ${h}">${A>=r?"Max":"+"}</button>`:""}</div>`}).join("")}`}function z0(n,e="../street-3v3/"){if(!document.getElementById("heroCss")){let i=document.createElement("style");i.id="heroCss",i.textContent=GM,document.head.append(i)}let t=Uo(n);return`<div class="hpick"><div class="heroes" role="group" aria-label="Choose your player">${rh.map(i=>`<button type="button" data-hero="${i.id}" aria-pressed="${i.id===t}"><img src="${e}hero-${i.id}.webp" alt="" width="160" height="160">${i.name}<small>${i.role}</small></button>`).join("")}</div><div class="hgrow" data-first="${n||""}">${k0(n)}</div></div>`}var rh,Vf,xl,F0,D0,oh,Uo,N0,Ir,O0,L0,zM,GM,H0=At(()=>{rh=[{id:"kian",name:"Kian",role:"Finisher",look:{head:"kian",skin:"#e3ae85",hair:"short",hairColor:"#2b1b12",iris:"#5a3518",girl:0}},{id:"zuri",name:"Zuri",role:"Rocket",look:{head:"zuri",skin:"#6a3d25",hair:"puffs",hairColor:"#15100e",iris:"#3f2412",girl:1}},{id:"mika",name:"Mika",role:"Wizard",look:{head:"mika",skin:"#eebf96",hair:"side",hairColor:"#17130f",iris:"#3a2414",girl:0}},{id:"ruby",name:"Ruby",role:"Playmaker",look:{head:"ruby",skin:"#f5cdb0",hair:"tail",hairColor:"#a8481c",iris:"#3f7d4a",girl:1,freckles:1}}],Vf=null,xl=()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}},F0=()=>"kickademy.hero."+xl(),D0={kian:{shot:5,dribble:3,pass:2,speed:3},zuri:{shot:3,dribble:3,pass:2,speed:5},mika:{shot:2,dribble:5,pass:3,speed:3},ruby:{shot:3,dribble:2,pass:5,speed:3}},oh=()=>{try{let n=JSON.parse(localStorage.getItem("kickademy.growth."+xl())||"null");return n&&typeof n=="object"&&n.heroes?n:null}catch{return null}};Uo=(n="kian")=>{let e=Vf;try{e=localStorage.getItem(F0())||Vf}catch{}return rh.some(t=>t.id===e)?e:n},N0=n=>{if(rh.some(e=>e.id===n)){Vf=n;try{localStorage.setItem(F0(),n),localStorage.setItem("kickademy.heroNew."+xl(),"1")}catch{}}},Ir=n=>{let e=Uo(n);return rh.find(t=>t.id===e)},O0=[["shot","Shot"],["dribble","Dribble"],["pass","Pass"],["speed","Speed"]],L0=()=>"kickademy.spend."+xl(),zM=n=>{let e=oh(),t=e&&e.heroes[Uo(n)];return t&&t.free>0?+t.free:0};typeof document<"u"&&document.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-grow]");if(!e)return;let t=e.closest(".hgrow");HM(e.dataset.grow,t.dataset.first||void 0)&&(t.innerHTML=k0(t.dataset.first||void 0,e.dataset.grow),dispatchEvent(new Event("kickademy:grow")))});GM='.heroes{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.heroes button{padding:0 0 6px;border:3px solid transparent;border-radius:16px;overflow:hidden;background:#ffffff1c;color:#fff;font:400 15px/1.15 "Lilita One","Lilita",sans-serif;min-height:0;height:auto;width:auto;display:block;text-align:center;touch-action:manipulation;box-shadow:none}.heroes img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;margin-bottom:4px}.heroes small{display:block;font:700 11px/1.1 Nunito,sans-serif;opacity:.85}.heroes button[aria-pressed=true]{border-color:#ffd23f;background:#ffd23f;color:#1b1f3a}@media(max-height:480px){.heroes{gap:6px}.heroes img{aspect-ratio:1.7;object-position:50% 34%;margin-bottom:2px}.heroes button{font-size:13px;padding-bottom:4px}.heroes small{display:none}}.hpick{display:grid;gap:8px;min-width:0}.hgrow{display:grid;gap:5px;padding:10px 12px;border-radius:16px;background:#0b102e66;color:#fff;text-align:left;font:800 13px/1.2 Nunito,sans-serif}.hgrow:empty{display:none}.hgrow p{margin:0}.hg-top{display:flex;justify-content:space-between;align-items:center;gap:8px}.hg-top>b{font:400 18px/1 "Lilita One","Lilita",sans-serif;color:#ffd23f}.hg-bar{height:9px;border-radius:6px;background:#0006;overflow:hidden}.hg-bar i{display:block;height:100%;border-radius:6px;background:#ffd23f}.hgrow .hg-free{background:#ffd23f;color:#1b1f3a;border-radius:10px;padding:4px 10px;font-size:14px;line-height:1.2}.hg-row{display:flex;align-items:center;gap:8px;min-height:22px}.hg-row>b{width:58px;flex:none;font:400 15px/1 "Lilita One","Lilita",sans-serif}.hg-row>span{flex:1;display:flex;gap:3px}.hg-row>span i{flex:1;height:9px;border-radius:5px;background:#ffffff30}.hg-row>span i.on{background:#ffd23f}.hg-row>span i.co{background:#7cf2c0}.hgrow .hg-row button{flex:none;width:46px;min-width:0;height:44px;min-height:0;padding:0;margin:0;border:0;border-radius:13px;background:#ffd23f;color:#1b1f3a;font:400 24px/1 "Lilita One","Lilita",sans-serif;box-shadow:0 3px 0 #b98a10;touch-action:manipulation}.hgrow .hg-row button[disabled]{background:#ffffff30;color:#fff;box-shadow:none;font-size:14px}@media(max-height:480px){.hgrow{grid-template-columns:1fr 1fr;gap:4px 12px;padding:8px 10px}.hg-top,.hg-bar{grid-column:1/-1}.hg-bar{height:7px}.hgrow .hg-row button{height:40px}.hg-row{display:grid;grid-template-columns:1fr auto;gap:3px 8px;align-items:center}.hg-row>b{width:auto;font-size:14px;align-self:end}.hg-row>span{gap:2px;grid-column:1;align-self:start;width:100%}.hg-row>span i{height:7px}.hgrow .hg-row button{grid-column:2;grid-row:1/3}}@media (prefers-reduced-motion:no-preference){.hg-row.up{animation:hgup .6s}@keyframes hgup{35%{transform:scale(1.05);filter:brightness(1.5)}}}'});var lh={};np(lh,{CONTACT:()=>V0,DIVE_AT:()=>JM,KICKLEN:()=>YM,angle:()=>VM,cheer:()=>Oo,dive:()=>KM,holdBall:()=>ZM,idle:()=>on,key:()=>lt,lerpPose:()=>Jf,mix:()=>re,poke:()=>eb,run:()=>WM,sat:()=>Lt,slide:()=>$M,ss:()=>ne,stepover:()=>nb,strideRate:()=>XM,strike:()=>qM,stumble:()=>tb,throwBall:()=>jM});function lt(n,e){if(e<=n[0][0])return n[0][1];let t=n.length;if(e>=n[t-1][0])return n[t-1][1];let i=0;for(;e>n[i+1][0];)i++;let[s,r]=n[i],[o,a]=n[i+1],l=o-s,c=(e-s)/l,h=i?(a-n[i-1][1])/(o-n[i-1][0])*l:0,A=i<t-2?(n[i+2][1]-r)/(n[i+2][0]-s)*l:0;return r+c*(h+c*(-3*r+3*a-2*h-A+c*(2*r-2*a+h+A)))}function on(n,e,t=0,i=0){let s=Wn(e*2.1+t*3);n.set(qt());let r=.03+i*.05;n[S.py]=-.035-i*.13+s*.004,n[S.px]=Wn(e*.9+t)*.012,n[S.cpitch]=.05+i*.42+s*.012,n[S.ppitch]=i*.22,n[S.hpitch]=-i*.05,n[S.pz]=-i*.05;for(let[o,a]of[[S.L,1],[S.R,-1]])n[o]=a*(.105+r),n[o+1]=Mt,n[o+2]=a*.03,n[o+4]=.22,n[o+6]=.2;for(let o of[S.AL,S.AR])n[o]=.12+i*.55+s*.02,n[o+1]=.16+i*.42,n[o+3]=.35+i*.55,n[o+2]=.3;return n}function QM(n,e,t,i,s){if(n<e){let r=n/e;Fi.d=re(t,-t,r);let o=ne(.62,1,r);Fi.y=Mt+o*(.055+.045*s),Fi.t=o*(.75+.25*s)-ne(.22,0,r)*(.28-.1*s)}else{let r=(n-e)/(1-e),o=r*r*(3-2*r)*.75+r*.25;Fi.d=re(-t,t*(1+.12*s*(1-r)),o);let a=Wn(ci*qf(1,r*1.18))*(1-r*.35);Fi.y=Mt+.1*(1-ne(0,.25,r))*1+i*a,Fi.t=re(1,-.28,ne(.1,.75,r))+s*.55*a*(1-r)}}function WM(n,e,t,i,s,r={}){let o=ne(1.2,5.2,e),a=.42+.17*e,l=re(.6,.36,ne(.5,5,e)),c=a*l,h=re(.07,.36,o);n.set(qt());let A=Xf(No*2*s),u=r.low||0,f=0;for(let[v,m]of[[S.L,1],[S.R,-1]]){let p=(s+f++*.5)%1;QM(p,l,c,h,o);let w=re(.095,.052,o)+Yf(t)*.05;n[v]=m*w+t*Fi.d,n[v+2]=i*Fi.d+.02*o,n[v+1]=Fi.y,n[v+3]=Fi.t*i,n[v+4]=.1,n[v+6]=.06,G0[f-1]=Fi.d/c}let d=G0[0];n[S.py]=-.04-.035*o+.024*o*-A*-1+.008*A-u*.08,n[S.pz]=-.02*o,n[S.pyaw]=-d*.17*o*i,n[S.ppitch]=.1*o,n[S.proll]=.05*o*Wn(No*s+.6),n[S.cpitch]=re(.05,.27,o)*ah(.25,i)+u*.25,n[S.cyaw]=d*.24*(.3+.7*o)*i,n[S.croll]=-n[S.proll]*.7,n[S.hpitch]=.02,n[S.hyaw]=0;for(let[v,m]of[[S.AL,-1],[S.AR,1]]){let p=m*d;n[v]=.12*o+p*re(.28,.92,o),n[v+1]=re(.14,.2,o)+(p<0?.1*o:0),n[v+3]=re(.35,1.55,o)+(p>0?.25*o:-.15*o),n[v+2]=.35*o+(p>0?.35*o:0)}return n}function qM(n,e,t){let i=V0[e.style],s=e.foot,r=s>0?S.L:S.R,o=s>0?S.R:S.L,a=s>0?S.AR:S.AL,l=s>0?S.AL:S.AR,c=t/i,h=e.pow??.8,A=Wn(e.dir),u=Xf(e.dir),f=u,d=-A,v=(O,G)=>[e.bx+A*O+f*G,e.bz+u*O+d*G],m=e.style,p=m==="curl"?1:m==="pass"?1.25:0,w=v(-.03,-s*.21);n[o]=w[0],n[o+2]=w[1]-(e.slip||0),n[o+1]=Mt+.05*(1-ne(.1,.5,c))+(c>1.5?.05*ne(1.5,2,c)*h:0),n[o+3]=-.18*(1-ne(.2,.55,c))+.5*ne(1.35,2,c)*h,n[o+4]=-s*-e.dir*1+0,n[o+6]=.1;let C,b,I,T,g,x=0;m==="pass"?(C=lt([[0,-.18],[.55,-.42],[1,-.1],[1.5,.24],[2.2,.34],[2.9,.05]],c),b=lt([[0,s*.06],[1,0],[2.9,s*.1]],c),I=lt([[0,Mt],[.55,.2],[1,.125],[1.5,.17],[2.2,.24],[2.9,Mt]],c),T=-.12,g=ne(.2,.8,c)*(1-ne(1.8,2.8,c))*78*Wf):m==="curl"?(C=lt([[0,-.2],[.55,-.62],[.82,-.38],[1,-.11],[1.35,.3],[1.9,.5],[2.6,.38],[3.2,.05]],c),b=lt([[0,s*.08],[.55,s*.24],[1,s*.015],[1.35,-s*.16],[1.9,-s*.34],[2.6,-s*.22],[3.2,s*.1]],c),I=lt([[0,Mt],[.55,.4],[.82,.24],[1,.135],[1.35,.33],[1.9,.62],[2.6,.35],[3.2,Mt]],c),T=lt([[0,0],[.55,.7],[1,.12],[1.9,-.1],[3.2,0]],c),g=ne(.3,.9,c)*(1-ne(1.3,2.4,c))*52*Wf,x=-.18*ne(.6,1,c)*(1-ne(1.3,2,c))):m==="chip"?(C=lt([[0,-.2],[.55,-.5],[1,-.1],[1.35,.1],[1.9,.16],[2.8,.05]],c),b=0,I=lt([[0,Mt],[.55,.32],[1,.1],[1.35,.26],[1.9,.34],[2.8,Mt]],c),T=lt([[0,0],[.55,.6],[1,.05],[1.35,-.55],[2.8,0]],c),g=.12):(C=lt([[0,-.2],[.5,-.66],[.8,-.44],[1,-.115],[1.3,.36],[1.75,.62],[2.5,.42],[3.1,.05]],c),b=lt([[0,s*.08],[.5,s*.16],[1,s*.01],[1.75,-s*.14],[3.1,s*.1]],c),I=lt([[0,Mt],[.5,.5],[.8,.3],[1,.165],[1.3,.4],[1.75,.74+.12*h],[2.5,.38],[3.1,Mt]],c),T=lt([[0,0],[.5,1.25],[.85,1.05],[1,.88],[1.3,.8],[1.75,.35],[3.1,0]],c),g=ne(.4,.9,c)*(1-ne(1.2,2,c))*.24);let L=v(C,b);n[r]=L[0],n[r+2]=L[1],n[r+1]=ah(Mt*.8,I),n[r+3]=T,n[r+4]=g+s*e.dir,n[r+5]=x,n[r+6]=g*.62+.12*ne(.2,.6,c)*(1-ne(.9,1.2,c));let y=m==="pass"?.45:m==="chip"?.6:1,P=lt([[0,0],[.5,-.62],[1,.08],[1.6,.55],[3,0]],c)*y;n[S.pyaw]=e.dir*.8-s*-1*P*-1,n[S.cyaw]=e.dir*.7+s*lt([[0,0],[.5,.42],[1,-.05],[1.6,-.42],[3,0]],c)*y*1;let B=w[0]*.62,F=w[1]*.55;n[S.px]=re(n[S.px],B,ne(0,.6,c)*(1-ne(2,3,c))),n[S.pz]=re(n[S.pz],F-.13*ne(.1,.6,c)*y+.12*ne(1,1.7,c)*y,ne(0,.6,c)*(1-ne(2.2,3,c))),n[S.py]=-.075-.03*ne(0,.7,c)*(1-ne(1,1.6,c))+.03*ne(1.1,1.8,c)*(1-ne(2,2.8,c))*h,n[S.ppitch]=lt([[0,.08],[.5,.16],[1,-.1],[1.7,-.26*y],[3,.03]],c),n[S.proll]=s*lt([[0,0],[.6,.16],[1,.22],[1.8,.14],[3,0]],c)*y*(m==="curl"?1.35:1),n[S.cpitch]=lt([[0,.12],[.5,.05],[1,.26],[1.7,.2],[3,.08]],c)*(e.h>.5?.4:1)-(e.h>.5?.1*ne(.6,1.2,c):0),n[S.croll]=s*lt([[0,0],[.6,.14],[1,.24],[1.8,.12],[3,0]],c)*y*(m==="curl"?1.5:1),n[S.hyaw]=e.dir*.5*ne(1.2,1.9,c),n[S.hpitch]=.42*ne(.1,.5,c)*(1-ne(1.25,1.7,c));let R=y;return n[a]=lt([[0,.2],[.5,.35],[1,.25],[1.7,.5],[3,.2]],c),n[a+1]=lt([[0,.3],[.5,1.35],[1,1.05],[1.7,.45],[3,.2]],c)*R+(1-R)*.4,n[a+3]=lt([[0,.6],[.5,.35],[1.7,1],[3,.5]],c),n[a+2]=0,n[l]=lt([[0,.1],[.5,.55],[1,-.5],[1.7,-1],[3,.1]],c)*R,n[l+1]=lt([[0,.2],[1,.6],[1.7,.8],[3,.2]],c)*R,n[l+3]=.55,n[l+2]=0,n}function KM(n,e,t){let i=e.dir<0?-1:1,s=Yf(e.dir),r=ne(0,.16,t),o=ne(.12,.36,t),a=ne(.42,.66,t),l=ne(1.25,1.8,t),c=s*(72+14*a)*Wf*o*(1-l);on(n,t,0,.9*(1-l));let h=e.high*.62*Wn(ci*Lt((t-.12)/.62))*s+(1-s)*e.high*.35*Wn(ci*Lt((t-.1)/.6)),A=s*(1-l);n[S.rroll]=-i*c,n[S.ry]=h+A*re(0,.115,o)*1;let u=i>0?S.L:S.R,f=i>0?S.R:S.L;return n[S.py]=re(n[S.py],-.05,o*A)-.08*r*(1-o),n[u+1]=re(n[u+1],.16,o*A),n[u+2]=re(n[u+2],-.18,o*A),n[u+3]=re(0,.7,o*A),n[f+1]=re(n[f+1],.34,o*A),n[f]=re(n[f],i*-.12,o*A),n[f+2]=re(n[f+2],.1,o*A),n[f+3]=re(0,.5,o*A),n[S.cpitch]=re(n[S.cpitch],.12,o),n[S.croll]=-i*.22*o*A,n[S.hpitch]=0,n[S.hold]=ne(.06,.28,t)*(1-l),n[S.hx]=re(0,i*.05,s*o),n[S.hy]=re(.95+e.high*.75,1.72,s*o),n[S.hz]=re(.36,.2,o),n[S.spread]=.1,n}function ZM(n,e=1){return n[S.hold]=e,n[S.hx]=0,n[S.hy]=1.02,n[S.hz]=.27,n[S.spread]=.105,n[S.cpitch]=ah(n[S.cpitch],.1),n}function jM(n,e){let t=e/.5;return on(n,e),n[S.AR]=lt([[0,.6],[.4,-2.2],[.55,-3],[.75,1.4],[1,.6]].map(i=>[i[0],i[1]]),t),n[S.AR]=lt([[0,1.2],[.45,2.75],[.7,1.5],[1,.3]],t),n[S.AR+3]=lt([[0,1],[.45,1.3],[.68,.1],[1,.4]],t),n[S.AR+1]=.25,n[S.AL]=lt([[0,.8],[.4,1.3],[.8,-.3],[1,0]],t),n[S.cyaw]=lt([[0,0],[.45,-.55],[.75,.5],[1,0]],t),n[S.cpitch]=lt([[0,.05],[.45,-.12],[.75,.32],[1,.05]],t),n[S.L+2]=.18,n[S.R+2]=-.16,n}function $M(n,e,t){let i=ne(0,.16,t),s=ne(.55,.95,t),r=i*(1-s),o=e.foot||1,a=o>0?S.L:S.R,l=o>0?S.R:S.L;return on(n,t),n[S.py]=re(n[S.py],-.6,r),n[S.pz]=-.28*r,n[S.ppitch]=-.85*r,n[S.cpitch]=re(.05,-.52,r),n[S.hpitch]=.1,n[S.proll]=o*.25*r,n[a]=re(n[a],o*.04,r),n[a+1]=re(Mt,.13,r),n[a+2]=re(0,.52,r),n[a+3]=re(0,-.5,r),n[l]=re(n[l],-o*.12,r),n[l+1]=re(Mt,.1,r),n[l+2]=re(0,.1,r),n[l+3]=re(0,.5,r),n[l+6]=.9*r,n[S.AL]=re(.1,-.7,r),n[S.AR]=re(.1,-.7,r),n[S.AL+1]=n[S.AR+1]=re(.2,.85,r),n[S.AL+3]=n[S.AR+3]=.35,n}function eb(n,e,t){let i=ne(0,.1,t)*(1-ne(.22,.42,t)),s=e.foot>0?S.L:S.R;return n[s]=re(n[s],e.bx,i),n[s+2]=re(n[s+2],qf(.55,e.bz),i),n[s+1]=re(n[s+1],.12,i),n[s+3]=re(n[s+3],-.1,i),n[S.py]-=.1*i,n[S.pz]+=.1*i,n[S.cpitch]+=.2*i,n[S.AL+1]+=.5*i,n[S.AR+1]+=.5*i,n}function tb(n,e){let t=Wn(ci*Lt(e/.75));return n[S.cpitch]+=.7*t,n[S.py]-=.1*t,n[S.AL]+=1.1*t,n[S.AR]+=.9*t,n[S.AL+1]+=.7*t,n[S.AR+1]+=.8*t,n[S.hpitch]+=.2*t,n}function nb(n,e,t){let i=Lt(e/.42),s=Wn(ci*i),r=t>0?S.L:S.R,o=-ci*.75+i*No*.8;return n[r]=re(n[r],t*(.02+.22*Xf(o+ci*.5)),s),n[r+2]=re(n[r+2],.36+.17*Wn(o+ci*.5),s),n[r+1]=re(n[r+1],.27,s),n[r+3]=re(n[r+3],.3,s),n[S.pyaw]+=-t*.35*s,n[S.cyaw]+=t*.45*s,n[S.croll]+=-t*.2*s,n[S.px]+=t*.06*s,n[S.py]-=.04*s,n[S.AL+1]+=.6*s,n[S.AR+1]+=.6*s,n}function Oo(n,e,t,i=0){let s=t+i*.17;if(e==="jump"){let r=s*1.25%1,o=Wn(ci*Lt((r-.22)/.6));on(n,t);let a=ne(0,.18,r)*(1-ne(.2,.3,r))+ne(.82,.9,r)*(1-ne(.92,1,r));n[S.ry]=.34*o,n[S.py]-=.13*a;for(let c of[S.L,S.R])n[c+3]=.8*o,n[c+1]=Mt+.05*o,n[c+2]=-.14*o;let l=ne(.12,.3,r)*(1-ne(.85,1,r));n[S.AL]=re(1.2,2.9,l),n[S.AR]=re(1.2,2.9,l),n[S.AL+1]=n[S.AR+1]=.32,n[S.AL+3]=n[S.AR+3]=re(1.3,.35,l),n[S.hpitch]=-.25*o,n[S.cpitch]=-.1*o}else if(e==="slide"){let r=ne(0,.3,t);on(n,t),n[S.py]=re(-.035,-.4,r),n[S.ppitch]=-.22*r,n[S.cpitch]=-.42*r,n[S.hpitch]=-.35*r;for(let[a,l]of[[S.L,1],[S.R,-1]])n[a]=l*re(.1,.16,r),n[a+2]=re(0,-.38,r),n[a+1]=re(Mt,.07,r),n[a+3]=1.45*r,n[a+6]=.25;let o=Wn(t*9)*.08;n[S.AL]=n[S.AR]=re(.2,.55+o,r),n[S.AL+1]=n[S.AR+1]=re(.2,1.75+o,r),n[S.AL+3]=n[S.AR+3]=re(.4,.35,r)}else if(e==="pump"){on(n,t);let r=Yf(Wn(s*5));n[S.py]-=.03*r,n[S.AR]=re(1.9,2.6,r),n[S.AR+1]=.2,n[S.AR+3]=re(1.7,1,r),n[S.AL]=.5,n[S.AL+3]=1.4,n[S.AL+1]=.3,n[S.cyaw]=-.25,n[S.hpitch]=-.15,n[S.croll]=.08*Wn(s*5)}else e==="sad"&&(on(n,t),n[S.cpitch]=.22,n[S.hpitch]=.55,n[S.AL]=n[S.AR]=.5,n[S.AL+1]=n[S.AR+1]=.62,n[S.AL+3]=n[S.AR+3]=1.75,n[S.AL+2]=n[S.AR+2]=.9);return n}var Wn,Xf,Yf,qf,ah,ci,C2,P2,B2,R2,No,Lt,ne,re,Wf,VM,Jf,G0,Fi,XM,V0,YM,JM,yl=At(()=>{tr();({sin:Wn,cos:Xf,abs:Yf,min:qf,max:ah,PI:ci,exp:C2,sign:P2,hypot:B2,atan2:R2}=Math),No=ci*2,Lt=n=>qf(1,ah(0,n)),ne=(n,e,t)=>(t=Lt((t-n)/(e-n)),t*t*(3-2*t)),re=(n,e,t)=>n+(e-n)*t,Wf=ci/180,VM=(n,e)=>{let t=(e-n)%No;return t>ci&&(t-=No),t<-ci&&(t+=No),t},Jf=(n,e,t,i)=>{for(let s=0;s<S.N;s++)n[s]=e[s]+(t[s]-e[s])*i;return n};G0=[0,0],Fi={y:0,d:0,t:0};XM=n=>n/(2*(.42+.17*n)),V0={laces:.24,curl:.25,pass:.16,chip:.2,volley:.24},YM={laces:.78,curl:.8,pass:.46,chip:.6,volley:.8};JM=.34});var W0,Q0=At(()=>{W0={power:{q0:-1,n:142,d:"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"},wrap:{q0:-1,n:142,d:"BQBc/w8A3P9gAiz/L/1sBJf/Pf1zBwUAZAFP/sH+nQUMAVgCKv3EAUYADgF0/ygDnf95BjgBS/pdB6/+8ADb9wMJAAAAAAAAAAAAAAAAAAAAAFMHu/Kk9gUAWv8QAOH/dAJE/xr9fASN/x/9ewcCAGQBQv7b/rcFBwFYAij9yQE5ADYBiP8nA6D/kQY1AUb6YAe7/u8A5PcnCQAAAAAAAAAAAAAAAAAAAABOB8jyrvYFAFj/EADh/4ICPf8t/ZcEf/8O/YkHAABlATP+3v6xBQoBWAIm/c4BKgBfAaP/JgOm/7IGLgE/+mgHz/7ZAPL3SwkAAAAAAAAAAAAAAAAAAAAASQfV8rr2BQBX/xAA6/+GAjX/Ov2fBHb/8fyLBwEAZQEl/tb+nAURAVgCJ/3TAR0AhAGt/ygDsv/DBiwBNPprB83+0QD/924JAAAAAAAAAAAAAAAAAAAAAEIH4vLG9gYAVf8RAN//oAIb/yD9qgRy/9n8lgcDAGYBGP7F/nkFGwFYAir92QEPAKAB0v8tA8T/1wYyASf6YwfQ/ugAB/iNCQAAAAAAAAAAAAAAAAAAAAA5B+7y1PYFAFT/EQDP/6sCKv8t/b8EYf/U/JwHAwBnAQf+wf5eBRsBWAIr/d4B///KAQcANAPY//EGPgEV+loH4/7hAAn4mAkAAAAAAAAAAAAAAAAAAAAAMQf98uL2BgBR/xIA1v/AAhn/F/3MBFz/uPyZBwMAZwH2/dP+ZQUfAVgCLP3jAe7/5wEzAD8D6/8EB0oB//lQB/D+9AAH+KkJAAAAAAAAAAAAAAAAAAAAACgHDfPy9gYATv8SAPH/0QIS/xD9ygRm/6f8pAcCAGcB4v3Z/lgFIAFYAi795wHc//sBWgBJA/r/CQdQAeL5RAfs/hUBA/i+CQAAAAAAAAAAAAAAAAAAAAAfBx7zA/cFAEr/EgD4/98CQf8P/dQEVv+B/K4HAgBnAcz93/5HBSQBWAIv/eoBx/8DApAAYQMGABkHbwHB+T4H8/4UAf730gkAAAAAAAAAAAAAAAAAAAAAFQcx8xX3BQBG/xMA6/8FAyn/I/3iBFf/d/ytBwMAZwG1/eD+LgUiAVcCMv3uAa7/DgK0AF8DFQAuB3ABnfk7B/L+IAH49/UJAAAAAAAAAAAAAAAAAAAAAAkHRvMn9wYAQf8TANL/9wIR/zz9/ARE/2r8sQcIAGcBof3X/g0FNgFUAjn98wGU/yMC0QBZAygATweFAXn5OQf2/hYB8fciCgAAAAAAAAAAAAAAAAAAAAD8BljzO/cGAD3/FADt/xoDGP9X/fwEPv9V/L8HDQBnAY397P4OBUEBTgJB/fcBfP/4AVUBjwM8AFcHoAFX+S4H4P4UAev3UAoAAAAAAAAAAAAAAAAAAAAA7wZp81D3BgA4/xQA9f8rAxH/q/0IBSb/IPy/BxIAZwF1/fD++gRJAUICSP37AWL/KgJLAXkDTgBxB9cBM/kbB9L+6ADq93wKAAAAAAAAAAAAAAAAAAAAAOEGfPNl9wYAM/8VAPb/QAMG/6z9JgUY/xn8ygcYAGcBXP39/uoEUwEwAlD9/wFG/0wCbwF+A1oAlgcXAgj5DAfl/uoA9/enCgAAAAAAAAAAAAAAAAAAAADRBpHzfPcHAC7/FQD1/1ID7/6q/SAFG/8P/NUHHwBoAUL9B//kBHkBHAJY/QMCK/90Am0BbQNgAJQHTQLU+AMHzf4DART42QoAAAAAAAAAAAAAAAAAAAAAvwan85P3BwAn/xYA+v9uA+j+nv0lBRj/7PvSBycAaAEo/Qn/uAR8AQoCX/0GAhD/lAJ/AXMDYgCQB4sClfgAB7z+HgE++BcLAAAAAAAAAAAAAAAAAAAAAK0GvfOs9wcAIf8WAPL/dwPg/mL9FwUf/9n76wcvAGoBC/0j/8YEoQH+AWb9CQLy/rwCnwGAA2AAbgfQAk74+wam/lMBb/hZCwAAAAAAAAAAAAAAAAAAAACaBtbzxfcIABn/FgD2/3sDyf5h/SIFGv+1++wHOgBtAez8R//TBMIB+AFy/Q0C0f7rArkBhgNaAGsHKgP/9/kGrP5hAaH4kgsAAAAAAAAAAAAAAAAAAAAAggbv89/3CAAS/xYA5f+CA6f+WP0jBRf/nPvtB0oAcAHP/FX/ogTVAfUBgf0QArD+DAMXArADTgBNB4ADp/cQB7L+dAHR+L0LAAAAAAAAAAAAAAAAAAAAAGgGB/T69woACf8XALL/nwNw/hz9GwUa/4L79wdZAHQBsvxx/40E/wH1AZD9EwKM/ioDKgKzAzwAEgfbA0j3Nge8/qcB//jmCwAAAAAAAAAAAAAAAAAAAABOBiH0FvgKAAD/FQCJ/1QDV/4n/R0FHv9i+/sHYgB+AY/8kP9VBBsC9QGa/RcCY/5RA28C1wMoAO8GOgTj9lEHyP7GAS75FwwAAAAAAAAAAAAAAAAAAAAANgZC9DP4CwD2/hYAtv91A0r+Gv0iBRT/TvsECG0AiwFt/PH/TQQ8AvgBo/0cAj/+lgPcAh8EFgDMBrUEd/ZhB+T+4gFd+UcMAAAAAAAAAAAAAAAAAAAAAB4GYvRQ+AwA7f4WAKf/cwMY/ij9JQUL/zf7GwiAAJ8BVPyjAFsEcQIAAq/9IwIb/tYD0wIiBAsAqwY6BQP2aQcE//kBj/l0DAAAAAAAAAAAAAAAAAAAAAAEBn70bvgNAOP+FgCt/3wD8/04/S4FAf8T+yMIlgC+AUP8ngFNBI0CEAK5/SwC+v0zBPICQgQFAI0GzgWI9WkHQP8TAsP5jQwAAAAAAAAAAAAAAAAAAAAA6gWZ9Iz4DQDa/hYAzv+HA+X9B/1MBfX+//owCK8A5wE//AMDTwSmAi0Cv/01Atv9lQTpAlAEBQBkBnYGBPVrB6b/TgL3+aUMAAAAAAAAAAAAAAAAAAAAANMFtPSq+A4A0f4XAOH/mgO+/Qr9TwUE/+v6KwjFABoCTfzyBH4EwwJaAsT9PwK9/fgE3AJOBAsAJgYFB3z0agfg/5wCKPrWDAAAAAAAAAAAAAAAAAAAAAC+BdD0yPgQAMb+FgBVAJcDof0f/WoFEv/E+i0I1wBQAmf8HQd7BJgCmgLJ/UkCof1mBfICZAQWAAYGrAfz81cHOwDpAlH6Dg0AAAAAAAAAAAAAAAAAAAAAqQXu9OX4EAC5/hYAZQCgA5b9Xf2KBS//rvohCOMAhgKS/O0IpASAAu8Czf1QAn/9vwXbAlMEKAD9BVoIa/MwB58ARwNv+lINAAAAAAAAAAAAAAAAAAAAAJUFDvUC+REArP4WAHkAkwNf/d39rQUy/6f6DgjpALgCx/x+CeMEagJXA9H9VgJb/QUG9gJoBDwAGQY1Cefy+wb/AI4Dg/qnDQAAAAAAAAAAAAAAAAAAAACBBTP1H/kTAJ/+FgBWAI0DJP0n/sUFTP+O+gMI7wDgAhL90wnmBA4CzQPY/VkCM/1DBkkDjAROAAcG+Qlp8s8GegETBJH6Aw4AAAAAAAAAAAAAAAAAAAAAbQVZ9Tv5FACU/hUAfgCLAwX9fv7OBWn/fPr6B/QA+gJt/cMJEgWvAUgE3f1bAgv9bwZtA60EWgDSBbkK8fHTBv4BogSd+nIOAAAAAAAAAAAAAAAAAAAAAFwFgfVW+RQAjf4WAGoAkQMB/cH+0AVm/3z65gf4AAYD2v1ICTsFTgG+BN/9WwLa/IQGdwO9BGAAcAWfC4Dx/QaQAiIFpfoLDwAAAAAAAAAAAAAAAAAAAABNBa71cfkUAIz+FgBPAKAD6fzy/sQFgv9P+tUHAAEEA1H+dwh5BQsBJQXh/VoCovyNBtQD+ARjAPYEdAwS8QoHJAPIBaf6zQ8AAAAAAAAAAAAAAAAAAAAAPgXi9Yv5FQCT/hYAIwCmA8r8VP/PBYT/LvrTBxAB9wLU/ocHHAVyAHIF3/1aAmD8iwb0AxQFZACqBG4No/ACB78DTQah+qwQAAAAAAAAAAAAAAAAAAAAAC8FHval+RUAov4XAC8AsgOo/Jb/pAWX/wH6zgcnAd8CXP9CBscEAwCgBdn9XQIZ/IwG+AMWBWUAFwQrDi/wGwc0BOAGlPqhEQAAAAAAAAAAAAAAAAAAAAAfBWL2v/kXALf+FwASALEDcvz9/7YFpf/S+coHQAG+Aun/tQRtBMD/rQXQ/WYCzvvRBg0EIgVpALcD3g6z71YHzQRmB4b6mhIAAAAAAAAAAAAAAAAAAAAADwWt9tj5GADQ/hcABQC8Azb8GABrBcb/lPndB1sBmQJ1ACkD4gOD/54FwP11Aob7YQcABBgFcwDzAkYPMu95ByMF9Qd/+pATAAAAAAAAAAAAAAAAAAAAAAEF//bz+RoA7/4XAOX/vQPm+1QABwX6/2P5Dgh2AXUCAgG3AXMDfP94Bar9jQJF+18IHAQaBYgAUAKOD7PuiwdGBY0IgvpwFAAAAAAAAAAAAAAAAAAAAADzBFr3DfobABT/FwC6/6kDpPtBAPYEQwAR+RwIjwFTAosBlADDAoL/QAWI/asCDfvnCVMEMQWsAJIBmw9E7rwH4gVACY36HBUAAAAAAAAAAAAAAAAAAAAA5wTB9yn6HAA6/xYAjf+MA2X7SwB3BI0AyvgpCKYBNQISAsD/TQK2//oEV/3KAuH60wsDBn4G2gCYAI8P8e0FCBsG2Qmd+pgVAAAAAAAAAAAAAAAAAAAAANwEMPhG+h0AXv8WAHD/agNG+4AAHgTIAH34OAi4AR4CkQJn/xQC9/+qBB398QK3+kwN/AjNCAoB4P+oD8LtPAhbBmcKp/rnFQAAAAAAAAAAAAAAAAAAAADUBKX4ZPodAHv/FQB0/zwDOftcAKkDGwE/+EsIxwENAgUDMP8zAkAAWATl/CwDfPooDvcKiwosAeD+oQ+37WAIrQbwCqX6FhYAAAAAAAAAAAAAAAAAAAAAzAQb+YT6HgCQ/xMAUv/wAh77XAA1A1sBF/hUCNIBAwJtA+L+mQJ1ABAEtfx+Ayn65g4gDlMNNAEW/skP0u14CNYGUQuQ+jEWAAAAAAAAAAAAAAAAAAAAAMMEk/ml+h8Amv8RADn/kgLo+sUA6gJoAeL3XQjVAfwBvgNV/gMDkADeA4v84APN+doO9hDiDyAB0/1SEBHufAjHBoALafo4FgAAAAAAAAAAAAAAAAAAAAC4BAv6yPogAJr/DwA2/yoCx/rVAKgCkAHJ92sIywH0AfMDq/0IBHAAzQNi/EsEc/kWDyUUERPzAFj9tRBv7noI2AaqCzf6LBYAAAAAAAAAAAAAAAAAAAAArwSF+uz6IQCN/wwAT/+tAab63gBCArkBufdcCLAB5QEKBFb90QX3/+gDOfy6BCH59Q4wFzQWtQDR/B0R5e6ECLAGvwsC+hEWAAAAAAAAAAAAAAAAAAAAAKgEAfsQ+yIAdv8IAJT/MwGV+u0A2wHWAYr3QQiMAc8BDATp/ZAHYf81BBD8KQXe+KoOBBo0GW4AWfyNEWXvpAhbBsALzvnuFQAAAAAAAAAAAAAAAAAAAACiBH77NfsiAFP/BQDi/8UAhPr/AFAB9gFg9x8IWgGxAfcDj/8ACOv+rATp+5EFr/htDQAcGxskAP37+BHc784IwwWyC5f5yxUAAAAAAAAAAAAAAAAAAAAAngT5+1r7IgAm/wIAPQBZAJX6HAHAABgCTfcSCBMBjwHCA7YAFwdD/jkFw/vvBZn4Sw2KHh4e1//Y+04SOPADCQoFmQtX+aQVAAAAAAAAAAAAAAAAAAAAAJoEcvx/+yMA8/7//34A8/98+iABQwAuAkb3+QfDAG8BcwM+AFwHmP28BZ/7Pwaa+AoMdB8bH4f/xPuEEmnwUwlYBFsLB/l4FQAAAAAAAAAAAAAAAAAAAACXBOb8o/siAMH++//IAH3/h/ozAdb/OQIn9+4HgwBbARsDqf/bB3n9HgZ6+3sGuPiwCv8frh80/+37jxJo8LoJmwPqCqT4RRUAAAAAAAAAAAAAAAAAAAAAlgRU/cX7IQCV/vj//gAC/7v6TAFx/z8CJ/f8B1gAVQHKArX/FQh6/VUGUvucBvj4lAkbIO0f4/5K/FsSO/A0CtQCRQoz+P4UAAAAAAAAAAAAAAAAAAAAAJsEuv3m+x4AbP71/xMBl/4Y+08BWv82Agv3Kgg5AFcBfQLe/9EHiP1mBij7nAZZ+dgIIiAlIKH+xPzWEfDvzAo8AnYJvfehFAAAAAAAAAAAAAAAAAAAAACkBBb+BPwbAEn+8/8KARv+nvtBATX/NwIE91YIGgBZATMC+f+BB5b9YAb5+nkG1fllCGYfrh9+/jH9AhGa74gLggGaCEz3HBQAAAAAAAAAAAAAAAAAAAAAswRs/iH8FwAu/vD/5QCl/U/89gA9/zwC8fZ5CPP/WQHsARkAcweb/VAGyPoxBmf6LQijHUIejf5y/eoPUu9PDPwAswfp9moTAAAAAAAAAAAAAAAAAAAAAMYEvf47/BMAGv7u/5sAS/3w/MkAMP9QAuv2sAjK/1kBrgEMAHwHpv08Bpz6wAUV+7EHERu2G9v+yP2qDijvAA1GAOYGmfanEgAAAAAAAAAAAAAAAAAAAADcBAb/U/wQAAz+7f9iAP78X/2AAEX/awLh9uYIov9ZAXcBDAB8B7f9IwZ5+igF4vtZB10Ywxhp/xv+Xw0l73kNrf8eBlr27hEAAAAAAAAAAAAAAAAAAAAA8QRG/2n8DgAB/uv/RgC4/MP9DgBe/5UCxfYWCX3/WgFDARMAbQfK/QMGYvpuBNf8TQaKFLEUKABi/hYMS++kDRf/aQUt9kQRAAAAAAAAAAAAAAAAAAAAAAcFgf99/AkA9/3p/0IAXPyK/rP/U//FAqr2LAla/1sBDwFAAFMH2f3cBVv6ngP+/YYE2RHzEPwAt/7bCpjvjg1C/ssEEPaqEAAAAAAAAAAAAAAAAAAAAAAeBbr/kPwGAPH95/9FAP/7B/9l/6n/1AKe9jgJPf9dAd4ASwAqB9v9tgVz+tECY/+hAUwPEw3KAWD/wQkH8FANwP0cBAL2FhAAAAAAAAAAAAAAAAAAAAAAMgXv/6P8AwDw/eb/JADZ+3L/1P7c/xgDlvZCCSb/XwGzAFsADAfm/ZgFsvopAgQBg/5mDV8JgwK+/20Il/AVDSP9vAP+9XYPAAAAAAAAAAAAAAAAAAAAAEEFHwC2/AAA+P3l/97/sfsbAF3+GQA/A4v2SQkQ/2ABhwBvAO8G7/2FBRn7zQG7Aqr7/gvIBScDMQAtB0Px8gya/E4D+vXIDgAAAAAAAAAAAAAAAAAAAABQBVAAyvz+/wr+5f+R/6j7fQDi/UQAcAON9lsJ+v5jAVwAcgDDBuz9eAWu+8wBRgQI9QYOtAG9A7AA6wUF8roMDfzyAu/1Hg4AAAAAAAAAAAAAAAAAAAAAXwV9AOD8+v8f/uX/Zv/D+ysBUf10AIIDxvZjCen+ZQEzAHcAowbn/WsFXPwUAoQFvfBEEzP8PQQxAc8E1/J0DI37ggLV9YgNAAAAAAAAAAAAAAAAAAAAAGsFpQD4/Pv/Mv7l/yb/x/v9AK38mgCRA/f2agnc/mcBEgB/AHgG6f1WBQH9iAJ7Bm/2HRIg+pAEswG2A7XzKgwR+x8CqPX1DAAAAAAAAAAAAAAAAAAAAABzBccAFf33/z/+5f8f/877mwER/MYAqANV92kJ0v5pAfL/nABOBvD9NQWT/QADNAde+DYPEfmYBFsCmQKl9NQLufrRAWj1RwwAAAAAAAAAAAAAAAAAAAAAegXjADX99f9L/uT/9f60+xACb/vWANAD1fc9Cc3+bAHV/80A8gX//QgFI/5kA6kHmvftC7D5RwTtAm8BsvWBC1X6pAEZ9ZkLAAAAAAAAAAAAAAAAAAAAAIEF/QBb/fX/V/7l/6X+2PsIArT6+wDsA1b4BAnJ/m8BuP/lAI8FJf7UBL7+vAPtB5b30wex+qUDgwNhAO32PQsG+oYBxPQDCwAAAAAAAAAAAAAAAAAAAACIBRcBh/30/17+4/91/pz7VQLv+RgB6APE+PYIwv5wAZb/7QBFBTv+nQRk/woEEQhK+LsFkPrOAgUEh/9l+BALsPlbAW70hwoAAAAAAAAAAAAAAAAAAAAAjQU1Abn99v9i/uT/mf6i+/IBTvksAdYDRfmHCLv+bwFz//8AQwVV/mgECwBLBBYI5fj7BPT53QF1BNb+IPriClf5KQEZ9CcKAAAAAAAAAAAAAAAAAAAAAI8FUgHy/fb/Zv7j/6T+j/vqAXP4UAHZA8b5xQe1/m4BUf8bAUgFZf41BKMAggQDCKf5RgR9+ecA4AQ4/hn8yAoQ+UUBwPPJCQAAAAAAAAAAAAAAAAAAAACOBW8BMv7z/27+4v8e/2T7OAK4920BzwMR+lQHuP5uASz/AwENBUT+BQQnAbQE6Afg+dYCq/n1/1EFvP1D/r8K8fhJAVvzVAkAAAAAAAAAAAAAAAAAAAAAjQWKAXn+9v97/uP/Cv+D+9wBAPdvAdQDDvodB8L+cAEQ//8AsQRH/tsDmwHiBL8HqfmnAEn6D/+vBUr9jQDQCtX4YgHl8toIAAAAAAAAAAAAAAAAAAAAAIcFpAHH/vj/h/7k/zT/n/tuAUL2agHVAyv63AbO/nIB8P4FAVEERP64AwECCAWXB1f5zv7R+jz+Dgb6/OMC/QrI+IkBX/JdCAAAAAAAAAAAAAAAAAAAAACABb0BHf/6/5D+5v8v/+P7HAF/9WQB1AMO+p8G1f5zAdL+GAH6Az3+nwNVAiIFbwct+V39R/uH/X4Gw/wyBUALxvi1Ac/x7wcAAAAAAAAAAAAAAAAAAAAAfgXXAXn/+f+a/ub/P//e+1MB3PRSAdQD8vk7BtL+dgGz/h8BrQMS/pADkwIyBUsH6fig++b7+fzrBnP8bgeMC7T41QE+8aQHAAAAAAAAAAAAAAAAAAAAAIYF8QHb//b/pf7l//v+4vvmAWn0QwHXA7D5FQbJ/nkBlv4wAXcD5f2IA8MCNwUjB0n5g/of/Jz8ZAf++48J1wuj+NoBt/CEBwAAAAAAAAAAAAAAAAAAAACTBQwCQwD3/7H+5v8N//77qAEY9EcBlwNX+YQFxf56AXn+QQEhA7H9hQPpAjAF+AYO+gn68/tw/PMHpfuTCxMMnfiCAUDwgwcAAAAAAAAAAAAAAAAAAAAAoAUjArEA8f+6/uf/Of8o/JQCvPMuAcQD/vgvBb/+fgFc/lUBuwJZ/YQDAgMbBdYGQPrP+cv7cPxcCLv6gA0uDG/4oAHd74QHAAAAAAAAAAAAAAAAAAAAALMFNgIjAfT/wv7q/33/f/wFAn3zAwH2A5n45QTF/oABR/5sAVgCLv2EAxQD+gSvBrj6WfpD+478pAik+VUPMgw0+LoBju+IBwAAAAAAAAAAAAAAAAAAAAC9BUQCmgH1/8v+7P+p/838xAGT8x0B8QNE+I0E0v6DATT+fwHmAff8hAMgA88EhAY0+xj7xfq+/A0Jg/gOESkMU/h1AVTvkQcAAAAAAAAAAAAAAAAAAAAAwwVTAhMC9f/W/uz/yf/W/LgBoPMbAfYD/fdABNz+iAEe/pMBigHK/IQDGwOZBFQGk/uw+4T68vw+CWr3oRIoDFP4SgE075UHAAAAAAAAAAAAAAAAAAAAAM0FZAKPAvX/4P7t//3/Af25Ab3zHgEBBKL3/gPj/osBBf63AR0BjvyDAwQDWgQiBlP8Nfx2+iT9SwlW9gUUMwxh+CwBL++HBwAAAAAAAAAAAAAAAAAAAADaBXUCDAP3/+j+7/8JAGH9XAGc8y0BHgRc99ED5/6MAe/93QGUAGL8gQPdAhYE6wXj/Bj8zPpO/UMJV/U8FTQMevhZAUPvaQcAAAAAAAAAAAAAAAAAAAAA6QWDAokD8v/v/vD/RAB1/TACrfMaAS8E/PaPA+H+kQHS/f8BSwAi/HwDpgLLA7IFsf10+3P7bf37CH/0UBZDDH74bwFm70IHAAAAAAAAAAAAAAAAAAAAAP8FkwIHBPL/9v7x/3EAmv0XAhT0GQEVBLr2egPc/pQBs/0bAgMAGPxzA2UCfgNoBWX+nPok/Hr9tQjq808Xfgyl+EYBkO8VBwAAAAAAAAAAAAAAAAAAAAAWBqcCgwTv//v+8f+RAI79lQJb9OwAGgSN9lsD2/6ZAYz9LQKp/+v7ZAMkAi4DEgX//nP51Pxz/WMIg/M+GM8MsPhnAbvv2QYAAAAAAAAAAAAAAAAAAAAALAa+AvwE8f/8/vH/6QCH/ToCt/QOAeMDQfY7A+n+mgFr/UECdf/p+04D7QHjAroELwHf+uL8Xv1VCFzzGxkjDTH5XQHp74IGAAAAAAAAAAAAAAAAAAAAADEG0wJzBfP/9v70/xgAJP4PAu70wgDuA+X1CwP1/poBYP1QAjv/5fswA68BmwJcBKEC0/ok/UX9HghS8+AZiA0p+b0BGvBGBgAAAAAAAAAAAAAAAAAAAAA2Bt4C5wXz//L+9f9KACb+DAIq9X0ABgSm9QwD+P6eAUb9ZwLk/sX7CgNoAVMC+wNlBAX8bf01/RwIcPOHGg8OLvkzAk3wKQYAAAAAAAAAAAAAAAAAAAAARgbpAlYG9f/u/vb/EwFO/pkBs/V3AMcDKfX3Av7+oAEl/WMCwP60+90CJgEPApADOQVk++j9Mv1HCNLzBxueDpn5NgJ/8BkGAAAAAAAAAAAAAAAAAAAAAFYG+QLABvX/5/72/0IBWf6EAez1dgCrA7L0BwMD/6MBCv2DAqT+mfuxAu8A0QE0A5gDvvhD/jv9qAhK9FkbDw8B+pECqfAYBgAAAAAAAAAAAAAAAAAAAABjBgkDJgf3/+P+9/9oAYn+WgE59iYAqgPb9MgCCv+oAfT80QJ//oz7iALPAKUBAAPJAYb3fP5O/bQIx/R7G1IPGPoLA8bwIgYAAAAAAAAAAAAAAAAAAAAAbwYYA4YH+f/h/vf/iQGL/gQBgvbA/7kDnfTEAhX/rAHg/PgCeP6P+2UCygCKAegCcgDU95r+bf2vCEv1bhtpDw/6nwPW8E8GAAAAAAAAAAAAAAAAAAAAAHYGKQPgB/r/3P74/34Bl/7IAAX3GACeA1z0ugIk/68B0PwLA2f+mPtCAtIAegHVAm4AMPlu/pz9Rgm39TMbWg/t+vgD3vBgBgAAAAAAAAAAAAAAAAAAAAB6BjkDNAj8/9X++P/+AK3+iQBK92f/kAM09LUCNP+xAcT8QwMZ/pz7GgLbAHABxAIMADr6Fv7a/QEJlPbHGiIP3/p5BOvwYwYAAAAAAAAAAAAAAAAAAAAAewZGA4MI/P/O/vf/pwCk/oQApvc0/5MDD/SpAkT/tAG2/EID7P2z++sB3QBmAboCuv8m+839IP4aCUP3JBrKDuv66wQF8RgHAAAAAAAAAAAAAAAAAAAAAH4GTwPMCPz/xf73/18Am/6cAPX3Nf/PA+nzlQJU/7MBq/xBA6X9w/u3AdcAXQG2Amf/dPu0/WH+UwnG90EZTw46+5MFLfHXBwAAAAAAAAAAAAAAAAAAAACABlUDEAn8/77+9/8tAIr+rQBr+GP/lQPl83MCZf+xAaP8NQNd/cr7hQHOAFgBtAIt/5P7vP2T/pcJqPgSGLYN2PuzBV/xcggAAAAAAAAAAAAAAAAAAAAAggZcA04J+/+6/vb/DwBy/rcAtPh//1kDzvNvAnT/rwGa/CcDHf3L+1gBwwBYAbMCXf/L+8L9tf7DCbP5iRb+DHb82AWc8RIJAAAAAAAAAAAAAAAAAAAAAIQGYQOGCfz/uP71/zwAVv6dAOf4kv85A7LzYAKA/68Bjfw2A/780vsxAbgAWQGxApf/C/zD/cf+yAml+pgUGQwN/SIG6/GtCQAAAAAAAAAAAAAAAAAAAACHBmgDugn9/7f+9f8wADj+YAAg+aD/HgOM81ACkv+uAYj8JwPT/NH7DwG1AFsBrgKI/w38vP3Q/q4JdvszEgoLlf12BlHyQwoAAAAAAAAAAAAAAAAAAAAAggZwA+gJ/f+4/vT/UgAn/mMAY/mD/+oCl/NNAqj/rQGH/CkDnfy/+/AAuABfAbACqP8b/Mz90/5mCUX8Wg/eCeD9swbO8t4KAAAAAAAAAAAAAAAAAAAAAHcGeAMSCv3/uf70/3IAHv5qAH35xf/IAn/zTAK5/6wBivw0A2v8t/vVALcAYAG2Aq3/Gvza/dT+gQkC/RcMsgh8/gEHXPOPCwAAAAAAAAAAAAAAAAAAAABtBnsDNwr9/7v+9P+EACj+ZwCn+a3/mAJj81ICx/+rAZD8PgNJ/ML7vAC1AGEBvQKs/w786f3V/kEJt/2LCMsHq/5DB/LzSgwAAAAAAAAAAAAAAAAAAAAAYwZ7A1cK/f++/vT/mwAm/nkA8vmu/18CWPNFAtT/qQGU/P0CS/zL+6MAtQBhAcUCrf8P/Pb92P4kCXL+4gRSB9P+egeI9AkNAAAAAAAAAAAAAAAAAAAAAFgGfANzCvz/w/71/7sAO/5+AD76tP9NAkTzPgLj/6YBmfy8Avf7rPuJALoAYAHMArP/J/z9/eD+FQkp/08BLgfq/twHGPXYDQAAAAAAAAAAAAAAAAAAAABLBn4Digr9/8j+9f+9AEj+YgCc+p//KAI58yMC8/+iAZ78qQLm+737cADCAGAB0gLr/3X88v3v/uoICQD+/UEHx/4qCJ31uA4AAAAAAAAAAAAAAAAAAAAAPQaAA50K/P/O/vX/1gBS/okAB/ui/wcCRfMTAgAAngGj/JYC2vvX+1gAyABgAdwC1v98/O39CP/cCPkACvtvB6T+eAgR9o8PAAAAAAAAAAAAAAAAAAAAAC4GgAOrCvz/0v72/9sAcP6TAGv7yP/fAUbz8AEOAJkBqfxpAuz7C/xAAM0AYQHpAsX/Tfzf/Sr/5AgUAoP4qQeq/rgIcvZSEAAAAAAAAAAAAAAAAAAAAAAdBn0DtQr7/9b+9//UAI/+qgDH+6f/uQFD8+ABGwCTAa/8QgLf+zD8KQDQAGIB9wLB/0T80P1U/3UIPgNt9gIIgv74CMD29RAAAAAAAAAAAAAAAAAAAAAACwZ6A7sK+//b/vj/ygCt/rEAFfzU/6QBUPPJAScAjQG3/CsCzvtV/BYA0ABlAQcDMQDF/ML9gf8nCHYEw/RVCLX+Pgn79nkRAAAAAAAAAAAAAAAAAAAAAPkFdwO+Cvr/4P75/74Ayv7aAHb8//9+AWjzvAEyAIcBwPznARP8n/wJAM8AaQEXA+b/GPy3/a7/xge3BXjzfgjw/msJK/fTEQAAAAAAAAAAAAAAAAAAAADmBXQDvAr6/+T++v+WAPz+5AC7/PH/XwGH858BPwB/Acr8kwFp/Pv8AADMAG4BJwPX/xr8uf3X//8G5wZ+8pQI+v6dCVL3JxIAAAAAAAAAAAAAAAAAAAAA0AVyA7gK+//n/vr/aQAc/9UA+Pw5AE4BjPOHAU4AdgHT/FYBV/wV/ff/xQByATUDnP8i/LH9/P9bBgUIxvGjCEn/0Al193ISAAAAAAAAAAAAAAAAAAAAALoFcQOxCvr/6f77/0MAO//yACz9MwAqAZfzcgFbAG4B2vwFAXH8Qv3q/7kAcwFAA0n/Zfy8/RwATQUGCULxtwhj/+kJlfegEgAAAAAAAAAAAAAAAAAAAAClBXEDqAr6/+n+/P8cAFj/5ABX/WcAEgGw818BaQBkAeD8rQCU/HX92P+oAHMBRwOw/rT8yf03AFEE5Ank8MwItv8HCrH3thIAAAAAAAAAAAAAAAAAAAAAkQVxA5wK+v/p/v3/9P97/+wAjf2mAP4AxvM+AXUAXAHm/HEAs/ys/cP/kgBzAUcDIP4N/dT9SQBdA5sKn/DYCAoAGwrI97kSAAAAAAAAAAAAAAAAAAAAAH0FcQOQCvr/6v79/+f/mP/+AMX9vwDiAM/zQwF/AFYB6vwzANv83/2v/3cAdAE/A9f9Sv3t/U8ARQIuC2fw7gg7AB8K2/epEgAAAAAAAAAAAAAAAAAAAABrBXIDgwr6/+z+/v/I/7D/+wD6/fAA3QD58ycBiQBRAe/8BQDw/A7+nP9VAHUBLwNy/Wz9Hf5KADwBhAs18BAJewAvCuz3kBIAAAAAAAAAAAAAAAAAAAAAWgVzA3UK+v/u/v//sf/L/+EAOv4eAdkA8/MgAZQATgH2/Of/M/1L/on/MAB2ARsDW/3N/VL+OwBJALcLAfAgCaIALQr893kSAAAAAAAAAAAAAAAAAAAAAEYFdQNoCv3/8P4BAFX/MABxAHT+OgHYABX0+wCkAE0B//zn/y/9jP51/wkAdwEAAyL9L/6S/igAV//HC8rvJgmyABwKC/haEgAAAAAAAAAAAAAAAAAAAAAxBXgDWwr7//T+AACL/wkAtAC9/mYB3wAC9OAArwBPAfr86P82/ZP+YP/X/3gB4QI+/YX+3/4YAIn+sQuM7y0JwAAAChf4NhIAAAAAAAAAAAAAAAAAAAAAJQV9A04K/P/6/gAAkv8NALIADf9dAd0AD/S+ALcAUgH3/O3/QP2o/k7/nv96AbwCcf3c/jD/DgCk/ZELRO8xCZQAyQkf+AwSAAAAAAAAAAAAAAAAAAAAAB0FgwNDCvz///4BAJn/IQCOAFL/kAHzAAf0sgDBAFMB9/zx/zT9uf5C/2L/fgGYApz9IP+S/w4A9/w3C+/uKQmkAKEJI/jLEQAAAAAAAAAAAAAAAAAAAAASBYkDOAr9/wT/AQCN/yoAZwCs/7EBBgFG9JEAzABUAfn8//9S/eb+PP8n/4EBcgLm/W7/BAAZAG78ywqO7hQJlQBoCSH4ghEAAAAAAAAAAAAAAAAAAAAABwWRAy8K/v8F/wEAmv85AE4ACwDLARkBcPR+ANUAVAH9/AkAZf36/jn/7P6CAUcCLf7+/2UALAD3+00KKe71CHkAJwkb+DMRAAAAAAAAAAAAAAAAAAAAAPwElwMnCv7/Bv8CALf/TQBAAFwAIgI1AZT0ZADaAFUB/fwTAGr9A/84/63+gwEcAov+ogDWAEgApPulCcbt4AidAOsIE/jSEAAAAAAAAAAAAAAAAAAAAAD1BJ0DHwr//wr/AgDY/1cAMgDFAB4CRQGe9E8A4gBWAfv8FwBo/QH/OP9o/ocB9wGr/goBWgFpACb7Dglo7c4IbACeCAf4XxAAAAAAAAAAAAAAAAAAAAAA7QSkAxcKAAAO/wMA5f9yAAcALAEpAlgBwPRXAOwAVgH5/BYAcP0W/zj/JP6MAdYBrv6UAd0BkQDJ+mEID+2mCEsATQj5998PAAAAAAAAAAAAAAAAAAAAAOQEqwMQCgAAFP8DABEAfgASAHgBRQJ3AeH0OwDzAFcB9fwRAHz9Gf84/+D9kgG5AcT+IwJ0AsEAbPqJB7jsfghTAA4I5vdFDwAAAAAAAAAAAAAAAAAAAADeBLIDCAoAABn/BAAnAJkA9//kAUYChgHn9CcA+gBWAfT8DACC/Sj/Of+e/ZYBngHK/tsC7QL7ABb6yAZe7FgIOgDAB8z3mw4AAAAAAAAAAAAAAAAAAAAA1wS6AwAKAAAa/wUASQC6AA4AHgKmArIBKPUQAAABVAHz/AAAmP0w/zz/Xv2YAYUBtf6JA2oDPQEg+rsFA+weCI0AkQeq9+4NAAAAAAAAAAAAAAAAAAAAANAEwAP2CQAAG/8FAG0A0QAIAIwCfAKqAVH1AwAFAVMB7/z0/6L9O/9C/x/9mAFuAZz+MwTUA4QB1fkVBanr1QdLAB8Hffc+DQAAAAAAAAAAAAAAAAAAAADLBMcD6wkAABv/BgCAAN8A///eAqECxAFk9fb/CQFTAej88v+v/UX/Tv/k/JYBWAF8/ucEOATMAdX5LARV640HYQDMBkb3kQwAAAAAAAAAAAAAAAAAAAAAxwTPA90JAAAc/wYAmwDtABYAOQOmAsUBjfXz/w4BUwHi/On/0P1W/2D/rPyUAUMBRv6FBZEEEQLD+WMDCetPB2EAXwYE990LAAAAAAAAAAAAAAAAAAAAAMIE2APNCQAAHf8GALwA+wAcAIkDqQLNAaz16P8XAVIB2vzs/+79Yv90/3z8kAExAQv+FgbWBFICsPmSAsTqEAdnAPoFt/YnCwAAAAAAAAAAAAAAAAAAAAC7BOQDugkBAB3/BwC6ABsB7f/qA5oC2AHQ9e7/IwFRAdX86v8C/n//hv9V/IwBIQE//Y0GDQWLAqH50wGC6skGWQCTBWH2dgoAAAAAAAAAAAAAAAAAAAAAsQTyA6QJAAAd/wgAzAAuAf7/OASoAuQB5/X5/zABUgHN/Ov/Gf6W/5L/OPyGAQ8BxPwYBzcFuQK++QwBQOqCBmsALAUH9tUJAAAAAAAAAAAAAAAAAAAAAKcEAwSLCQEAHP8IAMwASQHm/3kEoALsARf25f9AAVMBxPz3/x/+sv+Y/yT8fwH9AEX8mQdQBdcC2/lRAP/pNgZkAMEEsfU7CQAAAAAAAAAAAAAAAAAAAACcBBYEbwkCAB3/CQCsAGABwP+7BKMC/QFH9tz/UAFWAbr8FAAx/t3/m/8V/HkB6wCt++sHZwXmAhP6of/K6eQFZABeBGv1rwgAAAAAAAAAAAAAAAAAAAAAjwQqBE8JAwAe/woAcwCDAaP/EQWkAggCdvbf/2ABWgGs/DEARv4RAJz/DfxzAdUAVPtDCHEF6wJE+hL/rOmcBVsA8AND9UEIAAAAAAAAAAAAAAAAAAAAAIIEQAQtCQ=="},low:{q0:-1,n:142,d:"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"},firm:{q0:-1,n:141,d:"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"}}});function ch(n,e,t,i){let s=Zf(0,rb(e.n-1.001,(t-e.q0)*60)),r=s|0,o=s-r,a=r*X0,l=a+X0,c=e.d,h=u=>(c[a+u]+(c[l+u]-c[a+u])*o)/4e3,A=i>0;for(let u=0;u<41;u++)n[u]=0;for(let u=0;u<11;u++)n[u]=h(u);for(let u=0;u<7;u++)n[(A?S.L:S.R)+u]=h(11+u),n[(A?S.R:S.L)+u]=h(18+u);for(let u=0;u<4;u++)n[(A?S.AL:S.AR)+u]=h(25+u),n[(A?S.AR:S.AL)+u]=h(29+u);if(!A)for(let u of[S.px,S.pyaw,S.proll,S.cyaw,S.croll,S.hyaw,S.L,S.R])n[u]=-n[u];return[h(41)*i,h(42),h(43)*i]}function Y0(n,e){let t=qt(),i=ch(t,n,0,e),s=e>0?S.R:S.L,r=sb(i[2]),o=J0(i[2]);return[-(i[0]+r*t[s]+o*t[s+2]),-(i[1]-o*t[s]+r*t[s+2])]}function Z0(n,e,t){let i=ch(t,n.c,e,n.s);if(i[0]+=n.o[0],i[1]+=n.o[1],n.run&&e<-.12){let s=1-ne(-.4,-.12,e),r=ch(q0,n.run,e,n.s);Jf(t,t,q0,s),i[0]=re(i[0],r[0]+n.ro[0],s),i[1]=re(i[1],r[1]+n.ro[1],s),i[2]=re(i[2],r[2],s)}return i}function j0(n,e){let t=ob[n],i=jf[t.clip],s={type:n,W:t,c:i,s:e,run:t.run&&jf[t.run]},r=qt(),o=ch(r,i,0,e),a=e>0?S.R:S.L;return s.fix={y:t.h-r[a+1],pitch:t.pitch*Kf-r[a+3],yaw:t.yaw*Kf-(r[a+4]+(e>0?-1:1)*o[2]),roll:t.roll*Kf-r[a+5]*.6,knee:t.knee},s.o=Y0(i,e),s.run&&(s.ro=Y0(s.run,e)),s}function $0(n,e,t){let{W:i,s}=n,r=n.fix,o=s>0?S.R:S.L,a=s>0?S.L:S.R,l=ne(-.13,-.015,t)*(1-ne(.05+(i.hold||0),.34+(i.hold||0),t)),c=ne(-.075,-.005,t)*(1-ne(0,.09,t)),h=ne(-.13,-.015,t)*(1-ne(.1,.46,t)),A=ne(.01,.2,t)*(1-ne(.34,.62,t));e[o+1]+=r.y*c+i.rise*A,e[o+3]+=r.pitch*h,e[o+4]+=r.yaw*l,e[o+5]=re(e[o+5],i.roll*K0/180,l),e[o+6]+=r.knee*ne(-.16,-.02,t)*(1-ne(.1,.36,t)),e[o]+=s*i.across*A,e[o+1]=Zf(e[o+1],Mt*.95+Zf(0,J0(e[o+3]))*.105),n.type==="outside"&&(e[S.cyaw]+=s*.16*A,e[S.proll]+=0),n.type==="chip"&&(e[S.cpitch]-=.14*ne(-.1,.02,t)*(1-ne(.2,.5,t)),e[o+3]-=.5*ne(0,.1,t)*(1-ne(.3,.5,t)))}var J0,sb,Zf,rb,K0,Kf,jf,X0,ob,q0,eg=At(()=>{tr();yl();Q0();({sin:J0,cos:sb,max:Zf,min:rb,PI:K0}=Math),Kf=K0/180,jf={};for(let[n,e]of Object.entries(W0)){let t=atob(e.d),i=new Uint8Array(t.length);for(let s=0;s<t.length;s++)i[s]=t.charCodeAt(s);jf[n]={q0:e.q0,n:e.n,d:new Int16Array(i.buffer)}}X0=44,ob={inside:{clip:"wrap",run:"firm",fwd:-.128,side:.05,h:.15,pitch:12,yaw:56,roll:-12,knee:.3,across:.05,rise:.06},outside:{clip:"power",fwd:-.145,side:-.056,h:.165,pitch:36,yaw:-44,roll:12,knee:-.46,hold:.12,across:.2,rise:-.12},laces:{clip:"power",fwd:-.15,side:.012,h:.18,pitch:44,yaw:10,roll:0,knee:0,across:0,rise:0},dip:{clip:"firm",fwd:-.15,side:.012,h:.18,pitch:40,yaw:12,roll:0,knee:0,across:0,rise:0},knuckle:{clip:"low",fwd:-.145,side:.02,h:.165,pitch:26,yaw:26,roll:0,knee:.05,across:-.04,rise:0},chip:{clip:"low",fwd:-.135,side:.012,h:.112,pitch:10,yaw:18,roll:0,knee:0,across:-.05,rise:.05},push:{clip:"low",fwd:-.12,side:.052,h:.13,pitch:4,yaw:66,roll:-10,knee:.34,across:-.06,rise:-.05}};q0=qt()});function Ah(n,e){let t=n.clone().negate().normalize(),i=new Es().crossVectors(t,e).normalize(),s=new Es().crossVectors(i,t);return uh.makeBasis(i,t,s),new bl().setFromRotationMatrix(uh)}function wl(n,e){let t=n.length;if(e<=n[0][0])return n[0][1];if(e>=n[t-1][0])return n[t-1][1];let i=0;for(;e>n[i+1][0];)i++;let s=d=>(n[d+1][1]-n[d][1])/(n[d+1][0]-n[d][0]),r=d=>{if(d<=0)return 0;if(d>=t-1)return s(t-2);let v=s(d-1),m=s(d);return v*m<=0?0:2*v*m/(v+m)},o=n[i+1][0]-n[i][0],a=(e-n[i][0])/o,l=n[i][1],c=n[i+1][1],h=r(i)*o,A=r(i+1)*o,u=a*a,f=u*a;return l*(2*f-3*u+1)+h*(f-2*u+a)+c*(3*u-2*f)+A*(f-u)}function ng(n,e,t,i,s,r){let o=e.clone().sub(n),a=o.length(),l=(i+s)*.998,c=1;a>l&&(r&&(c=Dn(r,a/l)),a=Dn(a,l*c)),i*=c,s*=c,o.normalize();let h=(a*a+i*i-s*s)/(2*a),A=Math.sqrt(kt(0,i*i-h*h)),u=t.clone().addScaledVector(o,-t.dot(o));return u.lengthSq()<1e-4&&u.set(0,0,1).addScaledVector(o,-o.z),u.normalize(),{mid:n.clone().addScaledVector(o,h).addScaledVector(u,A),end:n.clone().addScaledVector(o,a),p:u}}function hb(n,e){let t=n.P,i=t.bones;n.keeperSet||(t.set(qt(),0,0,0),n.keeperSet=1),t.group.position.set(0,0,0),t.group.rotation.set(0,0,0),t.tilt.position.set(0,0,0),t.tilt.rotation.set(0,0,0);let{pq:s,cq:r}=e,o=s.clone().slerp(r,.5),a=(v,m,p,w)=>{i[v].position.copy(Xn[v]).sub(Xn[m]).applyQuaternion(p).add(i[m].position),i[v].quaternion.copy(w)};i[0].position.copy(e.hip).divideScalar(Ml),i[0].quaternion.copy(s),a(1,0,s,o),a(2,1,o,r);let l=i[2].position.clone().add(We(0,.36,0).applyQuaternion(r)),c=e.look.clone().divideScalar(Ml).sub(l).normalize(),h=We(0,1,0).applyQuaternion(r).lerp(ig,.35).normalize(),A=new Es().crossVectors(h,c).normalize(),u=new Es().crossVectors(c,A);uh.makeBasis(A,u,c);let f=new bl().setFromRotationMatrix(uh),d=r.angleTo(f);d>1.05&&(f=r.clone().slerp(f,1.05/d)),e.nod&&f.multiply(Mn(e.nod)),a(3,2,r,r.clone().slerp(f,.45)),a(4,3,i[3].quaternion,f);for(let v of["L","R"]){let m=v==="L"?1:-1,p=_l["arm"+v],w=e.hands[v],C=Xn[p].clone().sub(Xn[2]).applyQuaternion(r).add(i[2].position),b=w.p.clone().divideScalar(Ml),I=b.clone().sub(C).normalize(),T=ne(.4,.52,b.distanceTo(C));C.addScaledVector(I,.045*T),b.addScaledVector(I,-.055);let g=ng(C,b,w.pole,Xn[_l["fore"+v]].distanceTo(Xn[p]),Xn[_l["hand"+v]].distanceTo(Xn[_l["fore"+v]]),1.07),x=g.p.clone().negate(),L=qi(-m*Ab);i[p].position.copy(C),i[p].quaternion.copy(Ah(g.mid.clone().sub(C),x)).multiply(L),i[p+1].position.copy(g.mid),i[p+1].quaternion.copy(Ah(g.end.clone().sub(g.mid),x)).multiply(L),i[p+2].position.copy(g.end),i[p+2].quaternion.copy(i[p+1].quaternion),i[p+2].scale.setScalar(1.26);let y=e.feet[v],P=_l["thigh"+v],B=Xn[P].clone().sub(Xn[0]).applyQuaternion(s).add(i[0].position),F=ng(B,y.p.clone().divideScalar(Ml),y.pole,Xn[P].distanceTo(Xn[P+1]),Xn[P+1].distanceTo(Xn[P+2]));F.mid.y<.075&&(F.mid.y=.075),F.end.y<.06&&(F.end.y=.06),i[P].position.copy(B),i[P].quaternion.copy(Ah(F.mid.clone().sub(B),F.p)),i[P+1].position.copy(F.mid);let R=Ah(F.end.clone().sub(F.mid),F.p);i[P+1].quaternion.copy(R);let O=y.q.clone().slerp(R.clone().multiply(Mn(y.toe??.55)),y.free||0);i[P+2].position.copy(F.end),i[P+2].quaternion.copy(O),a(P+3,P+2,O,O),!y.free&&y.heel>0&&i[P+3].quaternion.multiply(Mn(-Dn(y.heel,.7)))}}function dh(n){let{x:e,z:t,time:i,ball:s}=n,r=n.crouch||0,o=n.hop||0,a=an(Yi*Lt(o/.8)),l=ne(.72,1,o),c=(1-ne(0,.3,o))*(n.calm??1),h=i*4.4,A=an(h)*c,u={feet:{},hands:{}},f=.24+.07*l+.05*r,d=.8-.075*l-.1*r+.012*ko(h*2)*c;u.hip=We(e+.045*A,d+.075*a,t-.1-.03*l);let v=.42+.1*l+.12*r;u.pq=qi(-.035*A).multiply(Mn(.34+.08*l+.1*r)),u.cq=qi(.03*A).multiply(Mn(v)),u.look=s||We(e,1,t+9);for(let[m,p]of[["L",1],["R",-1]]){let w=kt(0,-p*A-.25)*.05*c,C=.16+.18*l+w*5;u.feet[m]={p:We(e+p*(f+0),zo+an(C)*.115+w+.06*a,t),q:Dr(p*.26).multiply(Mn(C)),heel:C,pole:We(p*.32,0,1),free:0},u.hands[m]={p:We(e+.03*A+p*(.33+.05*l),.8+.02*an(h+p)*c-.03*l+.05*a,t+.42),pole:We(p*.75,-.65,-.25)}}return u}function ub(n){let{x:e,z:t,time:i,t:s,D:r,G:o,ball:a}=n,l=ed(o.x-e)||1,c=s/r,h=kt(0,s-r),A=hh(o.x-e),u=kt(.16,Dn(2.35,o.y)),f=l>0?"L":"R",d=l>0?"R":"L",v={feet:{},hands:{}},m=dh({...n,hop:1,crouch:.25}),p=kt(.32,Dn(1.62,ab(A-.12,u-.52))),w=.99,C=We(o.x-l*w*an(p),kt(.24,u-w*ko(p)),o.z-.16),b=C.y,I=Dn(.42,.1+.17*A),T=.72,g=hh(C.x-m.hip.x)*1.45/r,x=c<=0?0:c<T?1.0069*c*c:.522+1.707*(c-T),L=Dn(.6,g*.17),y=re(m.hip.x,C.x,Dn(1,x))+l*L*(1-Math.exp(-h/.17)),P=m.hip.y,B=.185,F=c<1?wl([[0,P],[.3,Dn(P,.66)-.03*(1-b)],[T,re(.58,b,.6)],[1,b]],c):0,R=c<1?0:(b-re(.58,b,.6))/(r*.28)*.16,O=b+R*h-4.9*h*h,G=(R+Math.sqrt(kt(0,R*R+19.6*kt(0,b-B))))/9.8;c>=1&&(F=h<G?kt(B,O):B+.035*an(Yi*Lt((h-G)/.22))*Lt(b-.2)),v.hip=We(y,F,re(m.hip.z,C.z,ne(.05,1,c))+.05*ne(0,.4,h));let H=ne(0,G+.05,h),te=ne(G+.05,G+.55,h),X=1.5,$=p+(X-p)*H,ie=wl([[0,0],[.18,.09],[.42,.36],[T,.73],[1,1]],c),ve=wl([[0,0],[.18,.2],[.42,.54],[T,.86],[1,1.03]],c),Re=l*(.42*ne(.05,.5,c)*(1-.45*ne(.6,1,c))+.3*H),J=an(Yi*Lt(c))*0;v.pq=qi(-l*(c<1?p*ie:re(p,X+.03,H))).multiply(Dr(Re*.8)).multiply(Mn(re(.42,.1,ne(.25,.9,c))+.1*H+.1*te)),v.cq=qi(-l*(c<1?p*ve:re(p*1.03,X-.1,H)-.16*te)).multiply(Dr(Re)).multiply(Mn(re(.52,-.04,ne(.25,.95,c))+.12*H+.16*te));let he=(jt,...z)=>We(...z).applyQuaternion(jt).add(v.hip),be=(jt,...z)=>We(...z).applyQuaternion(jt),De=e+l*re(.31,.31+I,ne(0,.24,c)),xe=wl([[0,.34],[.1,.25],[.24,.1],[.45,.16],[.62,.55],[.8,1.15]],c),He=an(Yi*Lt(c/.24))*.05,Ut={p:We(De+l*an(xe)*.03,zo+an(Dn(xe,1.3))*.135+He,t+.04*ne(0,.3,c)+(1-ko(xe))*.1),q:Dr(l*re(.26,.72,ne(0,.24,c))).multiply(Mn(xe)),heel:xe,pole:We(l*.75,.1,1),free:0},Fe={p:he(v.pq,l*.07,-.86+.05*Lt(h/.3)+.1*te,-.13-.1*te),q:v.pq.clone(),pole:be(v.pq,l*.15,0,1),free:1,toe:.85};v.feet[f]=$f(Ut,Fe,ne(.76,1.02,c));let st=wl([[0,.34],[.2,.42],[.45,.95],[.6,1.25]],c),ft={p:We(e-l*.31+l*.03*ne(.3,.6,c),zo+an(Dn(st,1.3))*.135,t+(1-ko(st))*.1),q:Dr(-l*.2+l*.35*ne(.1,.5,c)).multiply(Mn(st)),heel:st,pole:We(-l*.1+l*.35*ne(.1,.5,c),.05,1),free:0},qe=ne(.62,1.05,c)*(1-.55*ne(G*.4,G+.12,h)),Zt={p:he(v.pq,-l*(.13+.1*qe-.1*H),-.8+.4*qe+.12*te,-.1+.24*qe+.16*H),q:v.pq.clone(),pole:be(v.pq,-l*(.55-.35*H),.35,1),free:1,toe:.75};v.feet[d]=$f(ft,Zt,ne(.5,.86,c));let Nt=ne(.22,.97,c),bn=ne(.3,1,c),_t=an(Yi*Lt(c/.42))*.1,Zn=be(v.pq,1,0,0),Gt=he(v.cq,0,w,.16),Sn=c<1?o.clone().add(We(v.hip.x-C.x,v.hip.y-C.y,v.hip.z-C.z).multiplyScalar(1-ne(.75,1,c))):Gt.clone(),Vn=ne(0,.12,h);c>=1&&Sn.copy(o).add(We(v.hip.x-C.x,v.hip.y-C.y,0)).lerp(Gt,Vn);for(let[jt,z,Un]of[[f,l,Nt],[d,-l,bn]]){let mt=m.hands[jt].p.clone().sub(m.hip).applyQuaternion(qi(-l*p*ve*.7)).add(v.hip);mt.y-=_t,mt.z-=_t*.4;let ut=Sn.clone().addScaledVector(Zn,z*.095).addScaledVector(be(v.cq,0,1,0),z===l?.02:-.02);if(n.held)ut.copy(Sn).addScaledVector(Zn,z*.12).lerp(he(v.cq,z*.12,.34,.36),ne(.03,.4,h));else{let de=he(v.cq,z*.1,z===l?.88:.8,z===l?.2:.3);de.y=kt(z===l?.1:.13,de.y),ut.lerp(de,te)}ut.y=kt(.105,ut.y),v.hands[jt]={p:mt.lerp(ut,Un).addScaledVector(be(v.cq,-z*.25*(z===l?0:1),.25,1),.24*an(Yi*Un)),pole:We(z*.6,-.6,-.35).lerp(be(v.cq,z*.55,-.2,-.75),Nt)}}return v.look=c<1?o.clone().lerp(a||o,.6):n.held?o.clone().lerp(We(v.hip.x,1,t+8),ne(.3,.6,h)):(a||o).clone(),v.nod=n.sad?.35*te:0,c>=1&&v.look.distanceTo(v.hip)>12&&v.look.copy(o),v}function fb(n){let{x:e,z:t,t:i,D:s,G:r,time:o}=n,a=i/s,l=dh({...n,hop:1,crouch:.1}),c=ne(.15,1,a),h=kt(.14,Dn(2.6,r.y)),A=kt(-.9,Dn(.9,r.x-e)),u=ed(A)||1,f=1-ne(.35,.95,h),d=ne(1.45,2,h),v={feet:{},hands:{}},m=kt(0,r.z-t-.5)*.85*c,p=n.held?0:ne(.35,.9,i-s),w=ne(.05,.8,a)*A*.72,C=d*kt(0,h-1.86)*an(Yi*Lt((i-s*.45)/(s*1.1+.12))),b=an(Yi*Lt(a/.55))*.07*d;v.hip=We(l.hip.x+w,re(re(l.hip.y,.88,d*c),.47,f*c)-b+C,l.hip.z+.08*f*c+.06*d*c+m);let I=-A*.22*c;v.pq=qi(I*.6).multiply(Mn(re(re(.42,.12,d*c),.55,f*c))),v.cq=qi(I).multiply(Mn(re(re(.52,-.05,d*c),1.02,f*c)));for(let[T,g]of[["L",1],["R",-1]]){let x=g===u,L=x?ne(.02,.34,a):ne(.34,.72,a),y=an(Yi*Lt(x?a/.34:(a-.34)/.38))*.05,P=f*c*(x?0:1),B=re(.34,.15,c)+.9*P+.8*d*Lt(C*6),F=d*Lt(C*5)*(x?1:0);v.feet[T]={p:We(e+g*re(.31,.23,c)+w*L,zo+an(Dn(B,1.3))*.13+y+C+.22*F,t-.34*P+.08*F+m),q:Dr(g*.24).multiply(Mn(B)),heel:B,pole:We(g*re(.32,.5,f*c),-.6*P,1),free:Lt(C*6)*.8,toe:.6};let R=(...H)=>We(...H).applyQuaternion(v.cq).add(v.hip),O=v.hip.clone().add(We(g*.31,.02,.5)),G=We(r.x+g*(n.held?.12:.1),h,r.z-.02);G.y=kt(.11,G.y),n.held&&G.lerp(R(g*.12,.34,.36),ne(.03,.35,i-s)),v.hands[T]={p:l.hands[T].p.clone().add(We(w,0,0)).lerp(G,c).lerp(O,p),pole:We(g*re(.7,.45,d),-.65,-.25)}}return v.look=n.held?We(v.hip.x,1,t+8):n.ball?We(n.ball.x,n.ball.y,kt(n.ball.z,t+1.1)):r.clone(),v}function fh(n,e,t){if(t<=0)return n;if(t>=1)return e;let i={hip:n.hip.clone().lerp(e.hip,t),pq:n.pq.clone().slerp(e.pq,t),cq:n.cq.clone().slerp(e.cq,t),look:n.look.clone().lerp(e.look,t),nod:re(n.nod||0,e.nod||0,t),hands:{},feet:{}};for(let s of["L","R"])i.hands[s]={p:n.hands[s].p.clone().lerp(e.hands[s].p,t),pole:n.hands[s].pole.clone().lerp(e.hands[s].pole,t)},i.feet[s]=$f(n.feet[s],e.feet[s],t);return i}function db(n,e,t){let i=ed(e.go?.G.x-e.x)||1,s=n.hip,r=re(s.x,e.upX??s.x,.4),o=s.z+.05,a={hip:We(r-i*.12,.45,o),pq:qi(-i*.42).multiply(Mn(.62)),cq:qi(-i*.34).multiply(Mn(.92)),look:n.look,nod:0,feet:{},hands:{}};for(let[l,c]of[["L",1],["R",-1]]){let h=c===i;a.hands[l]={p:We(r+i*(h?.5:.12),.11,o+(h?.34:.46)),pole:We(c*.6,.2,-.4)},a.feet[l]=h?{p:We(r-i*.1,zo+.1,o-.42),q:Mn(1.2),heel:1.2,pole:We(i*.4,-.5,1),free:0}:{p:We(r-i*.42,zo,o+.02),q:Dr(-i*.3).multiply(Mn(.1)),heel:.1,pole:We(-i*.5,.2,1),free:0}}return fh(fh(n,a,ne(0,.52,t)),dh({...e,x:e.upX??s.x,z:e.upZ??e.z,hop:0}),ne(.44,1,t))}function pb(n,e){let t=e.q===void 0?0:e.q<0?Lt((e.q+.3)/.3):1,i={...e,hop:t},s=dh(i);if(e.go&&e.go.t>0){let a={...e,...e.go},l=hh(a.G.x-e.x),c=e.go.dive??l>(a.G.y<.6?.55:.72)?ub(a):fb(a);s=fh(s,c,ne(0,.07,a.t)),e.up>0&&(s=db(s,e,e.up))}let r=n.last,o=r?e.time-r.time:9;if(o>0&&o<.06&&s.hip.distanceTo(r.hip)>.16&&(n.fade={from:n.pose,at:e.time}),n.last={time:e.time,hip:s.hip.clone()},n.fade){let a=ne(0,.13,e.time-n.fade.at);a>=1||e.time<n.fade.at?n.fade=null:s=fh(n.fade.from,s,a)}if(e.grab&&e.go&&!e.held)for(let[a,l]of[["L",1],["R",-1]])s.hands[a].p.lerp(e.grab.p.clone().addScaledVector(We(1,0,0).applyQuaternion(s.cq),l*.1),e.grab.w);hb(n,s),n.pose=s,n.ballAt=s.hands.L.p.clone().add(s.hands.R.p).multiplyScalar(.5).add(We(0,0,.05).applyQuaternion(s.cq))}function Lr(n,e,t,i,s,r){let o={x:e.x0??e.bx,z:e.z,time:t,q:i,ball:s&&We(...s.p),sad:r,held:e.caught},a=e.plan;if(a&&a.pose){let c=a.pose,h=e.x0+c.bx+an(c.th)*2,A=c.by+ko(c.th)*2;c.mode!=="dive"&&(h=re(h,a.cx,.8),A=kt(.14,Dn(2.55,a.cy)));let u=1-ne(.2,.7,tg(a.cx-h,a.cy-A)),f=We(re(h,a.cx,u),kt(.12,re(A,a.cy,u)),e.z+.3),d=kt(.26,Dn(.62,a.tc-a.start-.03));if(s&&s.v&&s.v[2]<-3&&!e.caught&&e.t<a.start+d+.1){let v=(s.p[2]-f.z)/-s.v[2];if(v>0){let m=s.p[0]+s.v[0]*v,p=kt(.12,s.p[1]+s.v[1]*v-4.9*v*v),w=e.x0+c.bx,C=c.by+.12,b=an(c.th)*2,I=ko(c.th)*2,T=Lt(((m-w)*b+(p-C)*I)/(b*b+I*I)),g=(1-ne(0,.25,v))*(1-ne(.34,.5,tg(m-w-b*T,p-C-I*T)));a.hit=[m,p,re(d,e.t+v-a.start,g),g]}}a.hit&&(d=kt(.2,a.hit[2]),o.grab={p:We(a.hit[0],a.hit[1],f.z),w:a.hit[3]*(1-ne(.02,.14,e.t-a.start-d))}),a.dive??(a.dive=c.mode==="dive"||hh(f.x-o.x)>.8),o.go={t:e.t-a.start,D:d,G:f,dive:a.dive}}else a&&(o.crouch=ne(0,.15,e.t-e.react)*.5);pb(n,o)}var an,ko,hh,Dn,kt,Yi,ab,tg,ed,Es,bl,lb,ig,cb,Ab,Ml,Xn,_l,zo,uh,Mn,Dr,qi,We,$f,sg=At(()=>{_n();tr();yl();al();({sin:an,cos:ko,abs:hh,min:Dn,max:kt,PI:Yi,atan2:ab,hypot:tg,sign:ed}=Math),Es=U,bl=Rn,lb=new Es(1,0,0),ig=new Es(0,1,0),cb=new Es(0,0,1),Ab=35*Yi/180,Ml=1.17,Xn=oi.names.map(n=>new Es(...oi.bones[n])),_l=Object.fromEntries(oi.names.map((n,e)=>[n,e])),zo=Mt*Ml,uh=new ke,Mn=n=>new bl().setFromAxisAngle(lb,n),Dr=n=>new bl().setFromAxisAngle(ig,n),qi=n=>new bl().setFromAxisAngle(cb,n),We=(n,e,t)=>new Es(n,e,t);$f=(n,e,t)=>({p:n.p.clone().lerp(e.p,t),q:n.q.clone().slerp(e.q,t),pole:n.pole.clone().lerp(e.pole,t),free:re(n.free||0,e.free||0,t),heel:re(n.heel||0,e.heel||0,t),toe:e.toe??n.toe})});function Ho(n,e=0){let t=n.cut||yb[e%6],i=new YA({head:n.head,iris:n.iris,freckles:n.freckles,skin:Ts(n.skin)||vb[(e*5+1)%6],hair:t,hairColor:Ts(n.hair)||xb[(e*7+3)%6],girl:n.girl??t==="tail",a:Ts(n.shirt),b:Ts(n.trim??16777215),shorts:Ts(n.shorts),socks:Ts(n.socks??n.shirt),boots:Ts(n.boots)||["#ff5a1f","#19e0c5","#ffe600","#f4f7fb"][e%4],gloves:Ts(n.gloves),sleeves:n.sleeves,bootKind:n.bootKind,band:Ts(n.band),number:n.number??2+e%9,name:n.name,style:n.style||"plain",ink:n.ink,outline:n.outline}),s={P:i,root:i.group,u:i.mat.userData.u,a:qt(),b:qt(),c:qt(),mood:null,moodT:0,free(){i.group.removeFromParent(),i.mat.userData.u.kit.value?.dispose(),i.mat.dispose(),i.skel.dispose()}};return i.group.scale.setScalar(El),s.u.rimP.value=.7,s}function Go(n,e,t,i,s,r){let o=n.root;n.P.set(e,0,0,r),o.position.set(t,i,s),o.rotation.set(0,r,0)}function Vo(n,e){n.P.face(0,e),n.moodT=n.mood?n.moodT+e:0}function wb(n,e){return n.chip?"chip":n.knuckle?"knuckle":n.top&&mb(n.wy)<28?"dip":n.wy*e>12?"inside":n.wy*e<-12?"outside":"laces"}function vh(n,e,t,i){let s=wb(e,t),r=mh(e.v[0],e.v[2]),o={...j0(s,t),yaw:r,from:i.clone(),ball:[n[0],n[2]]},a=qt();o.app=0;let l=id(o,-Ai,a);return o.app=Sl(-.6,nd(.6,gb(mh(l[0]-n[0],l[1]-n[2]),mh(i.x-n[0],i.z-n[2])))),l=id(o,-Ai,a),o.gap=[i.x-l[0],i.z-l[1]],o}function id(n,e,t){let{W:i,s,yaw:r}=n,o=Z0(n,e,t),a=o[0]-s*i.side,l=o[1]+i.fwd,c=n.app*(1-bt(-.66,-.15,e)),h=gh(c),A=Ni(c),u=h*a+A*l,f=-A*a+h*l,d=gh(r),v=Ni(r);return[n.ball[0]+(d*u+v*f)*El,n.ball[1]+(-v*u+d*f)*El,r+o[2]+c]}function xh(n,e,t,i,s){let r=n.a,o=mh(t[0]-e.x,t[2]-e.z);on(r,i,s,.1);let a=Sl(0,Ni(i*5.2))*.018;r[S.py]+=a-.01,r[S.L+3]=r[S.R+3]=a*6;let l=bt(.2,.5,Ni(i*.8));r[S.hpitch]=Ui(.26,.02,l),r[S.hyaw]=s*.12*l,r[S.AL]=r[S.AR]=.2,r[S.AL+3]=r[S.AR+3]=.62,r[S.AL+1]=r[S.AR+1]=.3,r[S.L+2]=-s*.05,r[S.R+2]=s*.05,Go(n,r,e.x,0,e.z,o),n.mood=null,Cs(n,.12,.05)}function Tl(n,e,t){let i=n.a,s=n.c,r=t-Ai,{s:o}=e,[a,l,c]=id(e,r,i),h=bt(0,.3,t),A=1-bt(.02,.44,t);a+=e.gap[0]*A,l+=e.gap[1]*A,h<1&&(on(s,t,0,.1),td(i,s,i,h)),$0(e,i,r);let u=bt(1,1.3,r);u>0&&(on(s,t,0,.05),td(i,i,s,u));let f=0;if(n.mood&&r>.5){let v=bt(.5,.78,r)*bt(0,.28,n.moodT);Mb(s,n.mood,n.moodT),td(i,i,s,v),n.mood==="jump"&&(f=-o*2.5*v*bt(.1,.75,n.moodT))}Go(n,i,a,0,l,c+f);let d=bt(-.4,-.1,r)*(1-bt(.05,.2,r));Cs(n,n.mood==="sad"?0:n.mood?Ui(.2,1,bt(.5,.8,r)):.15*(1-d),d*.12+(n.mood==="sad"?-.25*bt(.5,.9,r):0)),_b(n,0,-.004*d)}function Mb(n,e,t){return Oo(n,e,t)}function Cl(n,e,t,i,s,r){let o=n.a,a=t*1.45,l=bt(0,.12,t);Cs(n,1,.1);let c=0,h=r,A=0;if(e===2)Oo(o,"slide",a+.05),A=1.1*bt(0,.55,t);else if(e===3){on(o,0);let f=Math.floor(a*4),d=bt(0,.35,a*4%1),v=[[1.5,.2,1.5,.2],[0,1.5,1.5,1.5],[1.5,1.5,0,1.5],[1.5,.1,0,.1],[0,1.5,0,1.5],[1.5,.2,1.5,.2],[0,.1,1.5,.1]],m=v[f%7],p=v[(f+1)%7];o[S.AL]=Ui(m[0],p[0],d),o[S.AR]=Ui(m[2],p[2],d),o[S.AL+1]=.9,o[S.AR+1]=.9,o[S.AL+3]=Ui(m[1],p[1],d),o[S.AR+3]=Ui(m[3],p[3],d),o[S.hyaw]=Ui(f%2?.5:-.5,f%2?-.5:.5,d),o[S.cyaw]=o[S.hyaw]*.35,o[S.py]=-.07+(f%2?.02:0)}else if(e===4){on(o,a);let f=bt(.1,.35,t),d=Ni(ph*rg((t-.12)/.6));o[S.AR]=Ui(.2,2.95,f),o[S.AR+1]=.12,o[S.AR+3]=.1,o[S.AL]=.45*f,o[S.AL+1]=.75*f,o[S.AL+3]=1.9*f,o[S.ry]=.42*d,o[S.L+1]=Mt+.3*d,o[S.L+2]=.18*d,o[S.R+3]=.7*d,o[S.R+2]=-.12*d,o[S.cpitch]=-.12*f,o[S.hpitch]=-.35*f}else if(e===1){let f=bt(0,.14,t)*(1-bt(.14,.24,t))+bt(.74,.8,t)*(1-bt(.84,.97,t)),d=bt(.17,.78,t),v=Ni(ph*rg((t-.17)/.61)),m=bt(.2,.36,t)*(1-bt(.56,.72,t));on(o,a),o[S.py]-=.22*f,o[S.cpitch]+=.3*f,o[S.AL]=o[S.AR]=Ui(Ui(.2,2.7,bt(.1,.22,t)*(1-bt(.8,.95,t))),1.2,m),o[S.AL+3]=o[S.AR+3]=Ui(.3,1.2,m),o[S.AL+1]=o[S.AR+1]=.25;for(let[C,b]of[[S.L,1],[S.R,-1]])o[C+1]=Mt+.42*m,o[C+2]=.26*m,o[C+3]=.5*v;o[S.cpitch]+=.7*m,o[S.hpitch]=.5*m;let p=-2*ph*d,w=.8;o[S.rpitch]=p,o[S.ry]=w*(1-gh(p))+.55*v,o[S.pz]+=0,n.spin=-w*Ni(p)*El}else e===5?(Oo(o,"jump",a+.16),o[S.AL]=o[S.AR]=.1,o[S.AL+1]=o[S.AR+1]=1.6*l,o[S.AL+3]=o[S.AR+3]=.05,o[S.croll]=.35*Ni(a*7),o[S.proll]=.12*Ni(a*7),h=r+2*ph*bt(.1,.8,t)):Oo(o,"jump",a+.16);let u=e===1&&n.spin||0;Go(n,o,i+Ni(r)*(A+u),c,s+gh(r)*(A+u),h)}function od(n,e,t,i,s,r,o=0){let a=n.a;on(a,s*.8,r*1.7,.16+.2*o),a[S.L]=.1,a[S.R]=-.1,a[S.hold]=1,a[S.hx]=r%2?.012:-.012,a[S.hy]=.8+.02*o,a[S.hz]=.165,a[S.spread]=.035,a[S.AL+2]=a[S.AR+2]=.5,a[S.hpitch]=-.02+.22*o,a[S.hyaw]=Ni(s*.6+r*2)*.12*(1-o),a[S.croll]=o*(r%2?.08:-.08),Go(n,a,e,0,t,i),Cs(n,.02,o?-.2:-.08),n.u.blink.value=Sl(n.u.blink.value,o>.6?1:0)}var Ni,gh,mb,nd,Sl,ph,Q2,mh,W2,bt,rg,Ui,gb,X2,td,El,vb,xb,yb,Ts,Cs,_b,Ai,Y2,sd,rd,ad=At(()=>{_n();qA();tr();yl();eg();sg();({sin:Ni,cos:gh,abs:mb,min:nd,max:Sl,PI:ph,hypot:Q2,atan2:mh,sign:W2}=Math),{ss:bt,sat:rg,mix:Ui,angle:gb,key:X2,lerpPose:td}=lh,El=1.17,vb=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],xb=["#17100c","#3a2215","#7a4522","#c98a3a","#17100c","#b03a24"],yb=["short","side","curly","flat","short","curly"],Ts=n=>typeof n=="number"?"#"+n.toString(16).padStart(6,"0"):n;Cs=(n,e,t=0)=>{n.u.smile.value=e,n.u.brow.value=t},_b=(n,e,t=0)=>{n.u.look.value.set(Sl(-.006,nd(.006,e)),Sl(-.004,nd(.004,t)))};Ai=.8512,Y2=.42*El;sd=(n,e,t)=>new U(n[0],0,n[2]).addScaledVector(e,-2.1).addScaledVector(new U(-e.z,0,e.x),-t*.82);rd=(n,e)=>e});function yh(){let n=new Na({color:16777215,shininess:70,specular:5592405}),e=(1+Math.sqrt(5))/2,t=[[-1,e,0],[1,e,0],[-1,-e,0],[1,-e,0],[0,-1,e],[0,1,e],[0,-1,-e],[0,1,-e],[e,0,-1],[e,0,1],[-e,0,-1],[-e,0,1]].map(r=>new U(...r).normalize()),i=[];for(let r of[-1,1])for(let o of[-1,1])for(let a of[-1,1])i.push(new U(r,o,a));for(let r of[-1,1])for(let o of[-1,1])i.push(new U(0,r/e,o*e)),i.push(new U(r/e,o*e,0)),i.push(new U(r*e,0,o/e));i.forEach(r=>r.normalize()),n.userData.skin={value:0},n.userData.t={value:0},n.onBeforeCompile=r=>{r.uniforms.uSkin=n.userData.skin,r.uniforms.uT=n.userData.t,r.uniforms.uP={value:t},r.uniforms.uH={value:i},r.vertexShader=`varying vec3 vObj;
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
#include <opaque_fragment>`)};let s=new Oe(new hs(bb,32,24),n);return s.castShadow=!0,s}function og(n=90){let e=new Float32Array(n*2*3),t=new Float32Array(n*2),i=new Ct;i.setAttribute("position",new tt(e,3)),i.setAttribute("alpha",new tt(t,1));let s=[];for(let A=0;A<n-1;A++){let u=A*2;s.push(u,u+1,u+2,u+1,u+3,u+2)}i.setIndex(s);let r=new xt({transparent:!0,depthWrite:!1,blending:ps,side:mn,uniforms:{color:{value:new le(16777215)},fade:{value:1}},vertexShader:"attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"uniform vec3 color; uniform float fade; varying float vA; void main(){ gl_FragColor = vec4(color * vA * fade, vA * fade); }"}),o=new Oe(i,r);o.frustumCulled=!1;let a=[],l=new U,c=new U,h=new U;return{mesh:o,clear(){a.length=0,i.setDrawRange(0,0),r.uniforms.fade.value=1},push(A){let u=a[a.length-1];u&&u.distanceToSquared(A)<.04||(a.push(A.clone()),a.length>n&&a.shift())},update(A){let u=a.length;if(u<2){i.setDrawRange(0,0);return}for(let f=0;f<u;f++){let d=a[Math.max(0,f-1)],v=a[Math.min(u-1,f+1)];c.subVectors(v,d).normalize(),h.subVectors(A.position,a[f]).normalize(),l.crossVectors(c,h).normalize();let m=f/(u-1),p=.03+.07*m;e.set([a[f].x+l.x*p,a[f].y+l.y*p,a[f].z+l.z*p],f*6),e.set([a[f].x-l.x*p,a[f].y-l.y*p,a[f].z-l.z*p],f*6+3),t[f*2]=t[f*2+1]=Math.pow(m,1.4)*.85}i.attributes.position.needsUpdate=!0,i.attributes.alpha.needsUpdate=!0,i.setDrawRange(0,(u-1)*6)},set fade(A){r.uniforms.fade.value=A}}}function ag(n=46){let e=new dn({color:16777215,transparent:!0,opacity:.85,depthWrite:!1,toneMapped:!1}),t=new go(new hs(.055,8,6),e,n);t.count=0,t.frustumCulled=!1,t.renderOrder=5;let i=new ke,s=new le;return{mesh:t,show(r,o,a){let l=0,c=0,h=Math.floor(r.length*o);for(let A=1;A<h&&c<n;A++){let u=r[A-1],f=r[A];if(l+=Math.hypot(f[0]-u[0],f[1]-u[1],f[2]-u[2]),l<.75)continue;l=0;let d=1-.55*(A/h);i.makeScale(d,d,d).setPosition(f[0],f[1],f[2]),t.setMatrixAt(c,i),t.setColorAt(c,s.setHex(a&&A>h-6?16739179:16777215)),c++}t.count=c,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)},hide(){t.count=0}}}function lg(n=220){let e=new tn(.09,.14),t=new dn({side:mn,toneMapped:!1}),i=new go(e,t,n);i.count=0,i.frustumCulled=!1;let s=[],r=[16766474,813496,16777215,3727483,16196997,16747546].map(a=>new le(a)),o=new Yt;return{mesh:i,fire(a,l=n,c=1){s.length=0;for(let h=0;h<Math.min(n,l);h++)s.push({p:a.clone().add(new U((Math.random()-.5)*6*c,Math.random()*1.5,(Math.random()-.5)*2)),v:new U((Math.random()-.5)*6,5+Math.random()*7,2+Math.random()*5),r:new U(Math.random()*6,Math.random()*6,Math.random()*6),c:r[h%r.length],life:3+Math.random()*1.5}),i.setColorAt(h,s[h].c);i.count=s.length,i.instanceColor&&(i.instanceColor.needsUpdate=!0)},update(a,l){if(!s.length)return;let c=0;s.forEach((h,A)=>{h.life-=a,h.v.y-=4.5*a,h.v.multiplyScalar(1-1.6*a),h.v.x+=Math.sin(l*3+A)*.6*a,h.p.addScaledVector(h.v,a),h.p.y<.02&&(h.p.y=.02,h.v.set(0,0,0)),h.life>0&&c++,o.position.copy(h.p),o.rotation.set(h.r.x*l,h.r.y*l,h.r.z*l);let u=h.life>0?1:0;o.scale.set(u,u,u),o.updateMatrix(),i.setMatrixAt(A,o.matrix)}),i.instanceMatrix.needsUpdate=!0,c||(s.length=0,i.count=0)}}}var bb,ld=At(()=>{_n();bb=.11});function hg(n,e){if(ln!==n){ln=n,wh=e,Xo=ln.createGain(),Xo.gain.value=0,Xo.connect(wh),Mh=ln.createGain(),Mh.gain.value=1.05,Mh.connect(wh),Bb(),Th(),Dl();for(let t of["pointerup","keydown"])addEventListener(t,Ch,{passive:!0})}}function Bb(){Kt=new Audio,Kt.preload="auto",Kt.src=Pb,cg=ln.createMediaElementSource(Kt),cg.connect(Xo),Kt.addEventListener("ended",()=>{sr&&(clearTimeout(Sh),Sh=setTimeout(Dl,1800))}),Kt.play().catch(()=>{})}async function Dl(){if(!(!ln||Ad||!dg())){Ad=!0;try{bh||(Pl=[ug]),Pl.length||(Pl=Tb.filter(i=>i!==bh).sort(()=>Yo()-.5));let n=Pl[0],e=await fetch(ud+n+".mp3?v=1");if(!e.ok)throw 0;let t=await e.blob();Pl.shift(),bh=n,sr&&URL.revokeObjectURL(sr),sr=URL.createObjectURL(new Blob([t],{type:"audio/mpeg"})),Kt.src=sr,Ur(!0),Ch()}catch{clearTimeout(Sh),Sh=setTimeout(Dl,2e4)}finally{Ad=!1}}}function Ur(n){Xo&&Xo.gain.setTargetAtTime(fd?pd*Il:0,Eh(),n?.05:.4)}function Ll(n){pd=n,Ur()}function pg(n){fd=n,Ur(!0),ln&&(n?sr&&!Kt.ended?Ch():Dl():Kt.pause())}function mg(n){dd=n,Ur(!0),n||Ph()}function gg(n){let e=Ji&&Ji[n];if(!e||!ln)return null;let t=Qo.get(e);return t||(t=fetch(ud+"v/"+e+".mp3").then(i=>i.ok?i.arrayBuffer():Promise.reject()).then(i=>new Promise((s,r)=>ln.decodeAudioData(i,s,r))),Qo.set(e,t),t.catch(()=>Qo.delete(e)),Qo.size>90&&Qo.delete(Qo.keys().next().value)),t}function Ph(){if(Bl++,Rl){try{Rl.stop()}catch{}Rl=null}Wo=-1,Il=1,Ur()}async function Bh(n,e=2,t=1){if(!Fr||!dd||!ln||document.hidden)return!1;await Th(),n=[].concat(n);for(let s of n)rr(s)||vg.push(s);if(n=n.filter(rr),!n.length||Wo>=0&&e<=Wo&&e<3)return!1;Ph();let i=Bl;Wo=e;try{for(let s of n){let r=await gg(s);if(i!==Bl)return!1;if(r&&(Il=.42,Ur(),await new Promise(o=>{let a=ln.createBufferSource(),l=ln.createGain();l.gain.value=t,a.buffer=r,a.connect(l),l.connect(Mh),a.onended=o,setTimeout(o,r.duration*1e3+400),Rl=a,a.start(),window.__snd&&window.__snd.said.push(s)}),i!==Bl))return!1}}catch{}return i===Bl&&(Rl=null,Wo=-1,Il=1,Ur(),xg=ln?Eh():0),!0}function Ag(n){if(!Ji)return null;let e=_h[n];if(!e||!e.length){e=[];for(let i=0;rr((n.includes(".")?n:"c."+n)+"."+i);i++)e.push(i);e.sort(()=>Yo()-.5),e.length>1&&e[0]===_h[n+"!"]&&e.push(e.shift()),_h[n]=e}if(!e.length)return null;let t=e.shift();return _h[n+"!"]=t,(n.includes(".")?n:"c."+n)+"."+t}function hd(n,e=[]){let t=Rb[n]||[2,1,0];if(!Fr||!ln||!Ji){ln&&Th();return}if(Yo()>t[1]||t[0]<3&&Eh()-xg<t[2])return;let i=[Ag(n),...[].concat(e).map(s=>s&&(rr(s)?s:Ag(s)))].filter(Boolean);return Bh(i,t[0])}function Rh(n,e,t,i){if(!n)return hd("them",i&&i[0]===i[1]?[]:[]);let[s,r]=i||[1,0],o=[];return e&&rr("n."+e+".0")&&Yo()<.75?o.push("n."+e):s===r?o.push("level"):s===r+1?o.push("lead"):s>2&&s-r>1&&Yo()<.6&&o.push("again"),Yo()<.45&&o.push("emmagoal"),hd({header:"goalhead",volley:"goalvolley",penalty:"goalpen",free:"goalfree"}[t]||"goal",o)}async function Ih(n,e=1,t={}){if(!ln||!dd)return null;await Th();try{let i=await gg("x."+n);if(!i)return null;let s=ln.createBufferSource(),r=ln.createGain();return s.buffer=i,t.loop&&(s.loop=!0,s.loopStart=.2,s.loopEnd=11.2),s.playbackRate.value=t.rate||1,r.gain.value=e,s.connect(r),r.connect(t.out||wh),s.start(Eh()+(t.at||0)),{n:s,g:r}}catch{return null}}function md(n){Fr=n,Eb("kickademy.voice",n),n||Ph()}var ud,ln,wh,Xo,Mh,Ji,cd,Qo,Eh,Yo,Sb,Eb,Fr,fd,dd,Th,Tb,ug,Pl,Kt,cg,sr,Ad,pd,Il,Sh,Cb,fg,Pb,dg,Ch,bh,rr,vg,Rl,Wo,Bl,xg,Rb,_h,yg,Dh,Ib,gd=At(()=>{ud="../sound/",ln=null,wh=null,Xo=null,Mh=null,Ji=null,cd=null,Qo=new Map,Eh=()=>ln.currentTime,Yo=Math.random,Sb=(n,e)=>{try{let t=localStorage.getItem(n);return t===null?e:t==="1"}catch{return e}},Eb=(n,e)=>{try{localStorage.setItem(n,e?"1":"0")}catch{}},Fr=Sb("kickademy.voice",!0),fd=!0,dd=!0;Th=()=>cd=cd||fetch(ud+"voice.json?v=1").then(n=>n.ok?n.json():Promise.reject()).then(n=>Ji=n).catch(()=>{cd=null,Ji=null}),Tb=["floodlights","cage","theblock","samba","glory","twelveyards","derbyday","victorylap"],ug="floodlights",Pl=[],Kt=null,cg=null,sr="",Ad=!1,pd=.3,Il=1,Sh=0,Cb=!1,fg=n=>{ug=n},Pb="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";dg=()=>fd&&!Cb&&!document.hidden,Ch=()=>{dg()&&Kt&&sr&&Kt.paused&&!Kt.ended&&Kt.play().catch(()=>{})};bh="";document.addEventListener("visibilitychange",()=>{Kt&&(document.hidden?(Kt.pause(),Ph()):sr&&!Kt.ended?Ch():Dl())});rr=n=>!!(Ji&&Ji[n]),vg=[],Rl=null,Wo=-1,Bl=0,xg=0;Rb={kick:[2,1,0],kick3:[2,1,0],shot:[1,.55,.6],goal:[3,1,0],goalhead:[3,1,0],goalvolley:[3,1,0],goalpen:[3,1,0],goalfree:[3,1,0],them:[3,1,0],save:[2,.9,0],post:[2,1,0],miss:[2,.8,0],cross:[1,.6,.5],corner:[1,.8,.3],cornerthem:[1,.8,.3],throw:[0,.35,1],goalkick:[0,.4,1],foul:[2,1,0],penalty:[3,1,0],penaltythem:[3,1,0],free:[1,.9,.3],wall:[2,1,0],steal:[1,.5,1.6],skill:[1,.45,1.6],golden:[3,1,0],win:[3,1,0],lose:[3,1,0],draw:[3,1,0],last:[2,1,0],talk:[0,1,6],emma:[0,1,6],on:[0,.3,4]},_h={};yg=n=>rr("x."+n),Dh=()=>Fr;document.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-a=vox]");e&&(md(!Fr),e.textContent="Voices "+(Fr?"on":"off"),e.setAttribute("aria-pressed",Fr))});Ib=()=>({song:bh,playing:!!Kt&&!Kt.paused,time:Kt?Kt.currentTime:0,prio:Wo,lvl:pd,duck:Il,map:Ji?Object.keys(Ji).length:0});location.hash.startsWith("#test")&&(window.__snd={state:Ib,say:Bh,call:hd,goalCall:Rh,said:[],get missing(){return[...new Set(vg)]}})});function xd(){if(Bt)return Bt;let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;Bt=new n,xi=Bt.createGain(),xi.gain.value=wg?.9:0,xi.connect(Bt.destination),Lh=Bt.createBuffer(1,Bt.sampleRate*2,Bt.sampleRate);let e=Lh.getChannelData(0),t=0,i=0,s=0;for(let r=0;r<e.length;r++){let o=Math.random()*2-1;t=.99765*t+o*.099,i=.963*i+o*.2965,s=.57*s+o*1.0526,e[r]=(t+i+s+o*.1848)*.2}return Bt}function Fh(){let n=xd();n&&n.state==="suspended"&&n.resume(),n&&!Ps&&(Db(),hg(n,xi),Ih("crowd",.16,{loop:!0,out:xi}))}function yd(n){wg=n,mg(n),pg(n),xi&&xi.gain.setTargetAtTime(n?.9:0,Bt.currentTime,.05)}function Oi(n,{type:e="bandpass",f:t=1e3,q:i=1,gain:s=.5,attack:r=.005,release:o,at:a=0,f2:l}={}){if(!xd())return;let c=Bt.currentTime+a,h=Bt.createBufferSource();h.buffer=Lh,h.loop=!0;let A=Bt.createBiquadFilter();A.type=e,A.frequency.setValueAtTime(t,c),A.Q.value=i,l&&A.frequency.exponentialRampToValueAtTime(l,c+n);let u=Bt.createGain();return u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(s,c+r),u.gain.exponentialRampToValueAtTime(1e-4,c+(o??n)),h.connect(A),A.connect(u),u.connect(xi),h.start(c,Math.random()),h.stop(c+(o??n)+.05),u}function Yn(n,e,{type:t="sine",gain:i=.3,at:s=0,to:r,attack:o=.004}={}){if(!xd())return;let a=Bt.currentTime+s,l=Bt.createOscillator();l.type=t,l.frequency.setValueAtTime(n,a),r&&l.frequency.exponentialRampToValueAtTime(r,a+e);let c=Bt.createGain();c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(i,a+o),c.gain.exponentialRampToValueAtTime(1e-4,a+e),l.connect(c),c.connect(xi),l.start(a),l.stop(a+e+.05)}function Db(){let n=Bt.createBufferSource();n.buffer=Lh,n.loop=!0;let e=Bt.createBiquadFilter();e.type="bandpass",e.frequency.value=650,e.Q.value=.6;let t=Bt.createBiquadFilter();t.type="lowpass",t.frequency.value=2400,Ps=Bt.createGain(),Ps.gain.value=.07,n.connect(e),e.connect(t),t.connect(Ps),Ps.connect(xi),n.start()}function vd(n,e,t=.07){if(!Ps)return;let i=Bt.currentTime;Ps.gain.cancelScheduledValues(i),Ps.gain.setTargetAtTime(n,i,.12),Ps.gain.setTargetAtTime(t,i+e,.9)}var Bt,xi,Ps,wg,Lh,Vt,Mg=At(()=>{gd();fg("glory");Ll(.4);Bt=null,xi=null,Ps=null,wg=!0,Lh=null;Vt={intro(n){[[0,4,7],[4,7,12],[0,7,9,12],[0,3,7,10],[0,5,9,12],[0,7,12,16]][n].forEach((t,i)=>Yn(262*Math.pow(2,t/12),.23,{type:"triangle",gain:.11,at:i*.115}))},kick(n=1){Yn(120,.16,{type:"sine",gain:.9*n,to:45}),Oi(.06,{type:"highpass",f:1800,gain:.35*n}),Oi(.12,{type:"lowpass",f:600,gain:.5*n})},whistle(){Yn(2900,.32,{type:"square",gain:.05}),Yn(2950,.32,{type:"sine",gain:.12}),Yn(2900,.12,{type:"sine",gain:.12,at:.38})},net(){Oi(.45,{type:"bandpass",f:2600,q:.7,gain:.32,f2:900}),Oi(.25,{type:"lowpass",f:300,gain:.3})},post(){for(let[n,e]of[[640,.25],[1530,.14],[2470,.09],[3920,.05]])Yn(n,1.1,{type:"sine",gain:e});Oi(.05,{type:"highpass",f:3e3,gain:.3})},thud(n=1){Yn(90,.12,{gain:.6*n,to:50}),Oi(.1,{type:"lowpass",f:500,gain:.4*n})},bounce(n=.5){Yn(110,.08,{gain:.35*n,to:60})},glove(){Oi(.09,{type:"bandpass",f:900,q:1.2,gain:.6}),Yn(160,.1,{gain:.4,to:80})},board(){Oi(.18,{type:"bandpass",f:400,q:2,gain:.5}),Yn(85,.25,{gain:.4})},goal(){Ih("roar",.9,{out:xi}),vd(.4,2.6),Oi(2.8,{type:"bandpass",f:900,q:.5,gain:.35,attack:.15,release:3})},ooh(){Ih("ooh",.5,{out:xi}),!yg("ooh")&&(vd(.3,.9),Oi(1.3,{type:"bandpass",f:420,q:4,gain:.32,attack:.12,f2:300,release:1.4}),Oi(1.3,{type:"bandpass",f:850,q:5,gain:.18,attack:.12,f2:600,release:1.4}))},tension(){vd(.13,1.5)},star(n){Yn(660*Math.pow(1.26,n),.35,{type:"triangle",gain:.22,at:0}),Yn(1320*Math.pow(1.26,n),.25,{type:"sine",gain:.08})},click(){Yn(880,.06,{type:"triangle",gain:.12})},fanfare(){[523,659,784,1046].forEach((n,e)=>Yn(n,.3,{type:"triangle",gain:.18,at:e*.11}))}};document.addEventListener("visibilitychange",()=>{Bt&&(document.hidden?Bt.suspend():Bt.resume()).catch(()=>{})})});function Sg(n,e){let t=new Ti,i=new un(24,1,.05,20),s=new Map,r=[],o=null;t.add(new us(16777215,9675741,1.9));let a=new di(16774373,2.5);a.position.set(2,3,4),t.add(a);let l=new di(10479871,2.4);l.position.set(-2.4,1.6,-2.6),t.add(l);let c=yh();c.castShadow=!1;let h=document.createElement("canvas");h.width=h.height=yt;let A=h.getContext("2d");function u(y){let[P,B]=Lb[y],F=A.createRadialGradient(yt/2,yt*.46,10,yt/2,yt*.5,yt*.75);F.addColorStop(0,P),F.addColorStop(1,B),A.globalAlpha=1,A.fillStyle=F,A.fillRect(0,0,yt,yt),A.save(),A.translate(yt/2,yt*.5),A.fillStyle="#ffffff",A.globalAlpha=y===3?.13:.06;for(let R=0;R<12;R++)A.rotate(Uh/6),A.beginPath(),A.moveTo(0,0),A.lineTo(-yt*.09,-yt),A.lineTo(yt*.09,-yt),A.fill();A.restore()}let f=(y,P,B,F=1)=>{A.globalAlpha=F,A.strokeStyle=B,A.lineCap=A.lineJoin="round",A.lineWidth=P,A.beginPath(),A.moveTo(...y[0]),y.length===3?A.quadraticCurveTo(...y[1],...y[2]):y.length===4?A.bezierCurveTo(...y[1],...y[2],...y[3]):y.slice(1).forEach(R=>A.lineTo(...R)),A.stroke(),A.globalAlpha=1},d=(y,P,B,F,R=.9)=>{let O=A.createRadialGradient(y,P,0,y,P,B);O.addColorStop(0,F),O.addColorStop(1,F+"00"),A.globalAlpha=R,A.fillStyle=O,A.fillRect(y-B,P-B,B*2,B*2),A.globalAlpha=1},v=(y,P,B,F,R=0)=>{A.save(),A.translate(y,P),A.rotate(R),A.fillStyle="#4a2c1c",A.beginPath(),A.arc(0,-B*.86,B*.13,0,7),A.fill(),A.fillStyle=F,A.beginPath(),A.roundRect(-B*.17,-B*.74,B*.34,B*.4,B*.08),A.fill(),A.fillStyle="#fff",A.fillRect(-B*.15,-B*.36,B*.3,B*.12),A.fillStyle=F,A.fillRect(-B*.14,-B*.24,B*.11,B*.24),A.fillRect(B*.03,-B*.24,B*.11,B*.24),A.restore()},m=(y,P,B,F=4)=>{for(let R=0;R<F;R++)v(y+R*B*.36,P,B,"#d9263c")},p=[{at:[132,140,.62],back(){d(132,140,110,"#ffffff",.5)}},{at:[186,86,.4],back(){m(84,190,72,4);for(let[y,P,B]of[[40,"#ffe23d",.25],[24,"#ffe23d",.6],[9,"#fffbd0",1]])f([[70,238],[-30,60],[186,86]],y,P,B)}},{at:[178,92,.46],back(){for(let[y,P,B,F]of[[0,74,"#ff3d00",.45],[0,50,"#ff7a1c",.8],[0,28,"#ffd23d",.95],[0,12,"#ffffff",1]])A.globalAlpha=F,A.fillStyle=B,A.beginPath(),A.moveTo(178-P*.55,92-P*.45),A.quadraticCurveTo(96,150,20,250),A.quadraticCurveTo(120,190,178+P*.45,92+P*.55),A.fill();A.globalAlpha=1,d(178,92,84,"#ffd23d",.8);for(let[y,P,B]of[[60,80,50],[40,130,40],[180,200,46],[130,236,36]])f([[y,P],[y-B*.6,P+B*.75]],6,"#ffffff",.6)}},{at:[190,150,.38],back(){m(66,206,72,4);for(let[y,P,B]of[[38,"#3fe0ff",.25],[22,"#3fe0ff",.65],[8,"#ffffff",1]])f([[22,236],[60,-10],[170,10],[190,150]],y,P,B)},front(){for(let y of[176,204])f([[y,196],[190,212],[190,212]],7,"#ffffff",0);f([[172,206],[190,224],[208,206]],9,"#ffffff")}},{at:[176,92,.44],back(){for(let[y,P,B]of[[40,"#c08bff",.25],[22,"#c08bff",.6],[8,"#fff",.95]]){let F=[];for(let R=0;R<=40;R++){let O=R/40;F.push([26+150*O+24*Nh(O*15)*(1-O*.4),240-148*O+14*Oh(O*15)])}f(F,y,P,B)}d(176,92,80,"#e6d2ff",.8)},front(){A.fillStyle="#2a1050";for(let y of[162,190])A.beginPath(),A.ellipse(y,86,7,11,0,0,7),A.fill();A.beginPath(),A.ellipse(176,112,8,6,0,0,7),A.fill(),A.fillStyle="#fff";for(let y of[164,192])A.beginPath(),A.arc(y,82,3,0,7),A.fill()}},{at:[132,132,.5],back(){d(132,132,130,"#ff5a3c",.8),v(50,150,96,"#d9263c",-.75),v(214,150,96,"#d9263c",.75),v(84,92,82,"#d9263c",-.35),v(182,92,82,"#d9263c",.35)},front(){for(let y=0;y<11;y++){let P=y*.571+.2,B=92+y*37%30;A.save(),A.translate(132+Oh(P)*B,132+Nh(P)*B),A.rotate(P*2),A.fillStyle=y%2?"#ffd23d":"#fff",A.beginPath(),A.moveTo(-9,7),A.lineTo(10,3),A.lineTo(-2,-9),A.fill(),A.restore()}}},{at:[132,160,.56],back(){d(132,160,130,"#ffe9a0",.95);for(let y=0;y<14;y++){let P=y*Uh/7;f([[132+Oh(P)*82,160+Nh(P)*82],[132+Oh(P)*118,160+Nh(P)*118]],8,"#fff3c4",.75)}},front(){A.fillStyle="#ffc21a",A.strokeStyle="#8a4a00",A.lineWidth=5,A.lineJoin="round",A.beginPath(),A.moveTo(76,96),A.lineTo(66,36),A.lineTo(102,64),A.lineTo(132,22),A.lineTo(162,64),A.lineTo(198,36),A.lineTo(188,96),A.quadraticCurveTo(132,112,76,96),A.stroke(),A.fill();for(let[y,P,B]of[[132,82,"#e8344a"],[100,80,"#1f7bff"],[164,80,"#1f7bff"]])A.fillStyle=B,A.beginPath(),A.arc(y,P,8,0,7),A.fill()}}];function w(y,P){A.save(),A.shadowColor="#0008",A.shadowBlur=16,A.shadowOffsetY=8;let B=A.createLinearGradient(0,34,0,236);B.addColorStop(0,"#fff6cf"),B.addColorStop(.5,"#ffc93a"),B.addColorStop(1,"#c67a08"),A.fillStyle=B,A.beginPath(),A.arc(132,134,98,0,7),A.fill(),A.restore(),B=A.createRadialGradient(110,100,10,132,134,86),B.addColorStop(0,P[0]),B.addColorStop(1,P[1]),A.fillStyle=B,A.beginPath(),A.arc(132,134,82,0,7),A.fill(),A.globalAlpha=.18,A.fillStyle="#fff",A.beginPath(),A.ellipse(118,92,58,30,-.4,0,7),A.fill(),A.globalAlpha=1;let F="#ffffff",R="#ffe04a";if(y===0){for(let[O,G]of[[50,F],[36,"#e8344a"],[22,F],[9,"#e8344a"]])A.fillStyle=G,A.beginPath(),A.arc(144,122,O,0,7),A.fill();for(let O=0;O<5;O++)A.fillStyle=R,A.beginPath(),A.arc(76+O*13,196-O*15-O*O*.4,6,0,7),A.fill()}if(y===1&&(f([[86,190],[60,90],[172,92]],15,F),f([[146,66],[176,92],[148,120]],15,F),A.fillStyle=R,A.beginPath(),A.arc(86,190,17,0,7),A.fill()),y===2){A.fillStyle=R,A.strokeStyle="#7a3506",A.lineWidth=7,A.lineJoin="round",A.beginPath();for(let O of[[150,66],[88,148],[126,148],[110,206],[178,118],[138,118]])A.lineTo(...O);A.closePath(),A.stroke(),A.fill()}if(y===3&&(A.lineWidth=13,A.strokeStyle=F,A.beginPath(),A.arc(132,142,48,0,7),A.stroke(),A.fillStyle=F,A.fillRect(122,70,20,20),f([[132,142],[132,112]],10,R),f([[132,142],[154,152]],10,R)),y===4&&(A.fillStyle=F,A.beginPath(),A.moveTo(66,134),A.quadraticCurveTo(132,66,198,134),A.quadraticCurveTo(132,202,66,134),A.fill(),A.fillStyle="#1f7bff",A.beginPath(),A.arc(132,134,31,0,7),A.fill(),A.fillStyle="#0a1a44",A.beginPath(),A.arc(132,134,15,0,7),A.fill(),A.fillStyle=F,A.beginPath(),A.arc(122,124,7,0,7),A.fill()),y===5){for(let[O,G]of[[104,"#ff7a1c"],[162,"#ff3d5c"]])d(O,134,48,"#ffe04a",.9),A.fillStyle=G,A.beginPath(),A.arc(O,134,26,0,7),A.fill();f([[132,66],[132,92]],0,F,0),A.fillStyle=F,A.font="400 40px Lilita",A.textAlign="center",A.fillText("\xD72",133,206)}}let C=[["#3fa0ff","#0c3a9a"],["#3fd08a","#0a6a4a"],["#ff7a4a","#9a1e0c"],["#8a6aff","#2f1a90"],["#48d0e0","#0c5a80"],["#4a4a78","#14143a"]],b=qt(),I=new U,T=y=>{on(y,0,1,.1),y[S.AL]=y[S.AR]=.55,y[S.AL+1]=y[S.AR+1]=.42,y[S.AL+3]=y[S.AR+3]=1.15};function g(y,P,B){let F=1,R=2.4,O=-.45,G=0;on(b,.4,1,.12),y==="Kits"&&(F=1.16,R=1.05,O=-.35),(y==="Hair"||y==="Bands")&&(F=1.7,R=.66,O=-.5),y==="Gloves"&&(T(b),F=1.12,R=.92,O=-.3),y==="Boots"&&(F=.115,R=.46,O=-1.02,G=.24,b[S.L]=.07,b[S.R]=-.07),y==="Moves"?(Cl(B,P,[.5,.47,.5,.4,.45,.35][P],0,0,-.4),F=1.12,R=2.75):(Go(B,b,0,0,0,O),Cs(B,.7,.08)),y==="Moves"&&P===2&&(F=.8,R=2.2),B.root.updateMatrixWorld(!0);let H=5;i.fov=2*Math.atan(R/2/H)*180/Uh;let te=y==="Boots"?.02:y==="Moves"?B.root.position.x:0,X=y==="Moves"?B.root.position.z:0;i.position.set(te,F+G*H*.9,X+H),i.lookAt(te,F,X),i.updateProjectionMatrix()}function x(){let y=n.getPixelRatio(),P=n.domElement;n.setRenderTarget(null),n.setViewport(0,0,yt/y,yt/y),n.setScissor(0,0,yt/y,yt/y),n.setScissorTest(!0);let B=n.getClearAlpha();n.setClearColor(0,0),n.clear(),n.render(t,i);let F=[P,0,P.height-yt,yt,yt,0,0,yt,yt];A.drawImage(...F),n.setScissorTest(!1),n.setViewport(0,0,P.width/y,P.height/y),n.setClearAlpha(B)}function L(y){let{cat:P,i:B,cost:F,kit:R}=y;if(u(qo(F)),c.removeFromParent(),P==="Skills")w(B,C[B]);else if(P==="Shots"||P==="Balls"){let O=P==="Shots"?p[B]:{at:[132,134,.74],back(){d(132,134,130,"#ffffff",.35)}};O.back(),c.userData.set?.(),c.material.userData.skin.value=P==="Balls"?B:0,c.material.color.set(P==="Shots"&&B?R.color:"#ffffff"),P==="Shots"&&B&&c.material.color.lerp(new le("#ffffff"),.42),t.add(c),c.rotation.set(.35,-.5,.15),c.position.set(0,0,0);let G=3,H=.22/O.at[2];i.fov=2*Math.atan(H/2/G)*180/Uh;let te=(O.at[0]-yt/2)/yt*H,X=(yt/2-O.at[1])/yt*H;i.position.set(-te,-X,G),i.lookAt(-te,-X,0),i.updateProjectionMatrix(),A.globalAlpha=.35,A.fillStyle="#000",A.beginPath(),P==="Balls"&&A.ellipse(132,240,74,11,0,0,7),A.fill(),A.globalAlpha=1,x(),O.front?.()}else{let O=Ho(e(R));t.add(O.root),g(P,B,O),A.globalAlpha=.3,A.fillStyle="#000",P==="Moves"&&(A.beginPath(),A.ellipse(132,244,64,9,0,0,7),A.fill()),A.globalAlpha=1,x(),O.free(),O.root.removeFromParent()}return h.toDataURL("image/webp",.86)}return{get(y,P){return s.has(y)?s.get(y):(r.some(B=>B.key===y)||r.push({key:y,...P}),null)},forget(){r.length=0},busy:()=>r.length>0,step(){let y=r.shift();if(!y)return;let P="";try{P=L(y)}catch(B){console.error(B)}s.set(y.key,P),s.size>140&&s.delete(s.keys().next().value);for(let B of document.querySelectorAll('img[data-art="'+y.key+'"]'))B.src=P,B.classList.add("in")}}}var yt,Uh,Nh,Oh,i3,s3,r3,Lb,qo,bg,Eg=At(()=>{_n();ad();tr();yl();ld();yt=264,{PI:Uh,sin:Nh,cos:Oh,random:i3,max:s3,min:r3}=Math,Lb=[["#2f6fd6","#123066"],["#1fa57a","#0b4a3c"],["#8b46e0","#371466"],["#f0a51c","#7a3506"],["#12b7d8","#0b3f6b"]],qo=n=>n<0?4:n===0?0:n<350?1:n<800?2:3,bg=["Basic","Cool","Rare","Legend","Coach"]});function ar(n,e,t){return zt[e][t][1]===0||n.owned.includes(e+t)}function zh(n,e){let[t,i,s,r,o,a=0]=e;if(!e.every(Number.isFinite)||e.length<5||e.length>6||!Number.isInteger(a)||a<0||a>6||Math.abs(t)>9||i<.1||i>4.4||s<16||s>wd||Math.abs(r)>kh||o<0||o>1)throw Error("Invalid swipe");let l=28*o,c=null,h=a>4,A=t-n.ball[0],u=-n.ball[2],f=Math.hypot(A,u),d=()=>{let m=l/f,p=[u*m,r,-A*m];return{v:Uf(n.ball,{x:t,y:i},s,p,c),w:p}},v=null;if(a){i=Math.min(i,2.2),t=Math.max(-3.4,Math.min(3.4,t));let m=Ro(n.ball,n.wallCount,n.wallDist,n.wallSide).players,p=i,w=()=>{v=d();let g=Ms(n.ball);g.v=[...v.v],g.w=[...v.w],g.knuckle=c,g.blast=h;let x=bs(g,{wall:m,keeper:null});for(let L=0;L<900&&!x.result;L++)Pr(x,1/240);return!!x.result&&x.result.kind==="goal"&&!x.flags.post&&(h||!x.flags.wall)},C=r,b=Math.abs(C)<8?-n.wallSide:Math.sign(C),I=s,T=a===1?[78,92,106,-78,-92,-106,62,-62].map(g=>[Math.max(24,Math.min(29,I)),g*b,0]):a===2?[[43,C*.4,0],[43,45*b,0],[43,-45*b,0],[38,0,40],[34,0,52],[31,0,50]]:a===3?[[31,C*.3,44],[29,C*.3,44],[27,C*.3,44],[29,0,58],[27,0,58],[25,0,40],[24,0,30]]:a===4?[[Math.max(28,I),C*.3,0],[30,40*b,0],[30,-40*b,0],[27,0,40],[25,0,34]]:a===5?[[Math.max(30,I),C,0]]:[[44,C*.4,0]];a===4&&(c={ax:26,ay:9,fx:13,fy:9,px:t>0?0:Math.PI,py:1});e:for(let g of[p,1,1.6])for(let[x,L,y]of T)if(i=g,s=x,r=L,l=y,w())break e}return v=d(),{...v,knuckle:c,blast:h,speed:s,wy:r,top:o,target:{x:t,y:i},a:e,s:a}}function Fl(n,e,t){let i=zh(n,e),s=Ms(n.ball),r=Ro(n.ball,n.wallCount,n.wallDist,n.wallSide).players,o=Cr(Tr(n.ball,n.wallSide),Md(n.keeper,i)),a=bs(s,{wall:r,keeper:n.empty?null:o});s.v=[...i.v],s.w=[...i.w],s.knuckle=i.knuckle,s.blast=i.blast;let l=!1,c=0;for(let d=0;d<1500&&(Pr(a,1/240),!a.flags.wall&&s.p[1]>1.88&&r.some(v=>Math.hypot(v.x-s.p[0],v.z-s.p[2])<.38)&&(l=!0),t&&d%4===0&&t(s,o),!(a.result&&(!t||c++>=130)));d++);if(!a.result)throw Error("Incomplete shot");let h=a.result.cross,A=a.result.kind==="goal",u=A?20:0,f=A?"Goal":a.result.kind;return A&&(Math.abs(h.x)>2.52&&(h.y>1.55||h.y<.6)&&(u=35,f="Corner"),Math.abs(i.wy)>27&&(u=40,f="Curl"),l&&!a.result.wall&&(u=50,f="Over the wall"),i.s&&(u=Math.max(u,40),f=zt.Shots[i.s][0]),n.n===7&&Math.hypot(h.x+2.5,h.y-1.61)<.66&&(u+=25,f="Bullseye")),{points:u,label:f,goal:A,shot:i}}function bd(n,e){let{c:t,i}=e;if(e.type==="item"){if(!Object.hasOwn(zt,t)||!Number.isInteger(i)||!zt[t][i])throw Error("Unknown item");if(!ar(n,t,i)){let s=zt[t][i][1];if(s<0||n.coins<s)throw Error("Locked item");n.coins-=s,n.owned.push(t+i)}t==="Skills"?n.kit["skill"+i]=!n.kit["skill"+i]:t!=="Shots"&&(n.kit[t]=i)}else if(e.type==="profile"){if(!dl.includes(e.age)||![-1,1].includes(e.foot)||!Number.isInteger(e.number)||e.number<1||e.number>99||typeof e.tag!="string"||!/^[A-Z0-9]{1,8}$/.test(e.tag))throw Error("Check player settings");for(let s of["age","foot","number","tag"])n[s]=e[s]}else if(e.type==="round"){let s=e.mode==="cup",r=e.mode==="rush",o=Br();if(!["cup","career","rush"].includes(e.mode)||!Number.isInteger(i)||i<0||(r?!or.includes(i)||or.indexOf(i)>(n.rush||0):i>=n.unlocked)||!Array.isArray(e.shots)||e.shots.length!==3||s&&e.week!==o)throw Error("Round unavailable");let a=0,l=0,c=0,h=0;if(e.shots.forEach((A,u)=>{if(A[5]&&(s||!ar(n,"Shots",A[5])||++h>_d(n)))throw Error("No charge left");if(s&&A[2]>31.51)throw Error("No boosts in the cup");let f=gi(s?Io(o,u):i,n.age,s,c),d=Fl(f,A);d.goal?(l++,a+=d.points,c=0):c++}),s)n.cup.week!==o&&(n.cup={week:o,age:n.age,best:0}),n.cup.best=Math.max(n.cup.best,a);else{if(l===3&&(a+=75),r){let A=or.indexOf(i);n.walls=n.walls||[],n.walls[A]=Math.max(n.walls[A]||0,l),l&&(n.rush=Math.max(n.rush||0,A+1))}else l&&!n.stars[i]&&Ss.includes(i+1)&&(a+=i===2?500:700),n.stars[i]=Math.max(n.stars[i]||0,l),l&&(n.unlocked=Math.min(50,Math.max(n.unlocked,i+2)));n.goals+=l,n.coins+=a,n.xp+=l*30+10}return{score:a,goals:l}}else throw Error("Unsupported action")}var zt,Tg,_d,Cg,wd,kh,or,Pg,Fb,Md,Bg=At(()=>{Nf();zf();zt={Shots:[["Classic",0,"#ffffff","Your own swipe. Always ready."],["Banana",250,"#ffe23d","A huge bend. Goes right around the wall."],["Rocket",900,"#ff7a1c","So fast the keeper is late."],["Dipper",400,"#3fe0ff","Up over the wall, then it drops like a stone."],["Ghost",600,"#c08bff","It wobbles in the air and fools the keeper."],["Wall Breaker",750,"#ff3d5c","Blasts a hole through the wall!"],["Legend",2e3,"#ffc21a","Rocket speed that breaks the wall too."]],Boots:[["Rookie",0,"#ffffff","Your first pair."],["Fire Boots",300,"#ff481b","Power +2. Also a coach reward for Shooting 4."],["Ice Boots",500,"#75f4ff","Curve +2."],["Lightning",800,"#cbff20","Power +2, Curve +2."],["Gold Boots",2e3,"#ffb507","Power +4, Curve +4."]],Balls:[["Classic",0,"#ffffff"],["Dragon",220,"#39fc89"],["Galaxy",400,"#bc79ff"],["Lava",550,"#ff572c"],["Frozen",600,"#6efffe"],["Rainbow",850,"#ff71ca"],["Coach Star",-1,"#ffdc42","Ball Control 5/5"]],Kits:[["Blue Wave",0,"#285eff"],["Maple",150,"#ef243e"],["Midnight",250,"#19213b"],["Sunburst",400,"#ff9312"],["Academy",-1,"#12ce9b","Passing 4/5"]],Moves:[["Victory",0],["Backflip",350],["Knee Slide",240],["Robot",320],["Superhero",450],["Signature",700]],Hair:[["Brown",0,"#4e2b1a"],["Black",0,"#151526"],["Gold",0,"#de9425"],["Pink",70,"#ff428c"],["Blue",70,"#1e78ff"]],Skin:["#ffdab9","#e3a879","#b57648","#955634","#613517","#462510"].map((n,e)=>["Tone "+(e+1),0,n]),Gloves:[["Bare",0],["Arctic",80,"#eaffff"],["Volt",110,"#d2ff11"]],Bands:[["Off",0],["Sky",60,"#54ecff"],["Red",60,"#ff3344"],["Gold",120,"#ffcc23"]],Skills:[["Precision",180,null,"Full flight guide"],["Curve Master",250,null,"Bend with a smaller swipe"],["Power Shot",200,null,"Power +3 on every kick"],["Focus",300,null,"Extra slow motion"],["Goal Vision",200,null,"See an open corner"],["Extra Charge",600,null,"Two super shots every round"]]},Tg=[[0,0],[2,0],[0,2],[2,2],[4,4]],_d=n=>n.owned.includes("Skills5")?2:1,Cg=n=>({speed:Tg[n.Boots||0][0]*.6+(n.skill2?1.8:0),curve:1+Tg[n.Boots||0][1]*.07+(n.skill1?.32:0)}),wd=36,kh=78,or=[0,8,15,25,35],Pg=()=>({rush:0,walls:[],coins:0,xp:0,goals:0,unlocked:1,stars:[],owned:[],kit:{Skin:1},age:"U10",number:10,tag:"ACE",foot:1,bonus:[],cup:{},rev:0});Fb={1:{react:.07,read:.45,quick:.85},2:{react:.09,read:1,quick:.8},3:{react:.08,read:.6,quick:.85},4:{react:.13,read:.2,quick:.9},5:{react:.13,read:1,quick:.85},6:{react:.14,read:1,quick:.75}},Md=(n,e)=>{let t=Fb[e.s];return t?{...n,react:n.react+t.react,read:n.read*t.read,track:n.track*t.read,quick:n.quick*t.quick}:n}});var uS={};function zl(n){try{return JSON.parse(localStorage.getItem(Ng+n))}catch{return null}}function Or(n,e){try{return localStorage.setItem(Ng+n,JSON.stringify(e)),!0}catch{return!1}}function Rd(n){return!!Me.kit["skill"+n]}function Rg(n){return new Promise((e,t)=>{if(!zr)return t(Error("Waiting for the academy"));let i=++Ub,s=setTimeout(()=>t(Error("Sync timed out")),15e3);Bd=r=>{r.id===i&&(clearTimeout(s),Bd=null,r.player?e(r):t(Error("Academy unavailable")))},zr.postMessage({id:i,cmd:n})})}async function Wh(n){if($o)return!1;$o=!0,Zo="";try{if(Kn){if(n){if(yi)throw Error("Sync first");yi={...n,rev:Me.rev,key:crypto.randomUUID()},Or(".pending",yi)}let e=await Rg(yi||{type:"read"});if(e.conflict&&yi&&yi.type==="round"&&e.player.rev!==yi.rev&&(yi={...yi,rev:e.player.rev,key:crypto.randomUUID()},Or(".pending",yi),e=await Rg(yi)),Me=e.player,Og=e.board||[],Vh.push(...e.news||[]),na=!0,yi=null,Or(".pending",null),e.conflict)return Zo="Profile changed. Retry this action.",!1}else{let e=JSON.parse(JSON.stringify(Me));n&&bd(e,n),Me=e,Or(".player",Me)||(Zo="Storage unavailable \u2022 session only")}return!0}catch{return Zo=Kn?"Academy sync unavailable":"Could not save changes",Kn&&(na=!1),!1}finally{$o=!1}}async function Nd(){if(!Kn||$o||E.state!=="hub")return;let n=!na,e=await Wh();n&&e&&(gn=Me.unlocked-1,hi=gi(gn).r),E.state==="hub"&&(!e||!document.activeElement?.matches("input"))&&kl()}function Od(){let n=window.innerWidth,e=window.innerHeight;_i.setSize(n,e,!1),Rt.aspect=n/e;let t=(Rt.aspect<1?37:48)*Math.PI/180,i=2*Math.atan(Math.tan(t/2)/Rt.aspect)*180/Math.PI;qn=Rt.aspect>1.2?1.5:1,Rt.fov=qn>1?29:Math.max(42,Math.min(72,i)),Rt.updateProjectionMatrix(),ea.width=n*Math.min(2,window.devicePixelRatio||1),ea.height=e*Math.min(2,window.devicePixelRatio||1)}function kg(n){let e=Ho({shirt:n,shorts:1053742,socks:n,gloves:16777215,trim:1053742,boots:16054267,sleeves:1,skin:"#c98d5e",cut:"short",hair:"#17100c",number:1,name:"Keeper",ink:"#10142e",outline:"#ffffff"},4);return e.shirt=n,Fn.add(e.root),e}function Ko(n,e,t,i,s,r,o,a=!1){let l=new Oe(new yn(i,s,r),a?new dn({color:o,toneMapped:!1}):new Ii({color:o}));return l.position.set(n,e,t),$i.add(l),l}function Vg(n){let e=s=>zt[s][n[s]||0][2],t=e("Kits"),i=n.Kits||0;return{shirt:t,trim:["#ffffff","#ffffff","#c4fa46","#ff3d6e","#10142e"][i],style:["stripes","sash","chev","fade","bolt"][i],shorts:["#101d52","#ffffff","#19213b","#10142e","#10142e"][i],socks:t,boots:e("Boots"),bootKind:n.Boots||0,...Ir().look,hair:n.Hair?e("Hair"):Ir().look.hairColor,cut:Ir().look.hair,gloves:e("Gloves")||void 0,band:n.Bands?e("Bands"):void 0,number:Me.number,name:Me.tag}}function kb(n,e){let t=zt[n][e],i=n==="Shots"||n==="Balls"||n==="Skills"?"":Ir().id+Me.number+Me.tag+(n==="Kits"?"":n==="Moves"||n==="Gloves"?Me.kit.Kits||0:""),s=(n+e+i).replace(/[^\w]/g,"_"),r=Id.get(s,{cat:n,i:e,cost:t[1],kit:n==="Shots"?{color:t[2]}:{...Me.kit,Bands:n==="Hair"?0:Me.kit.Bands,[n]:e}});return'<img class="art'+(r?" in":"")+'" data-art="'+s+'" alt="" '+(r?'src="'+r+'"':"")+">"}function zd(n=null){sa={...Me.kit,...n},rt&&rt.free(),rt=Ho(Vg(sa)),St==="Shop"&&Qe==="Shots"&&E.state==="hub"?Hl(Ht):Kg(),Gg.forEach((e,t)=>e.visible=!!Me.stars[Ss[t]-1])}function Qg(){nt.material.userData.t.value=Et,sa.Balls===5&&nt.material.userData.skin.value===5&&Ft.mesh.material.uniforms.color.value.setHSL(Et*.5%1,1,.6)}function zb(n,e,t,i){let s=window.innerWidth,r=window.innerHeight;n.aspect=s/r,n.fov=2*Math.atan(i/8)*180/Math.PI,n.setViewOffset(s,r,s/2-e,r/2-t,s,r),n.updateProjectionMatrix()}function Dd(n){let{x:e,y:t,width:i,height:s}=Hd,r=St==="Journey",o=Nb,a={Kits:[1.18,1.35],Boots:[.13,.62],Hair:[1.66,.86],Bands:[1.66,.86],Gloves:[1.12,1.25],Balls:[.15,.5],Shots:[.42,1.15],Skills:[.98,2.27],Moves:[1.05,2.75]}[St==="Shop"?Qe:""]||[.94,2.27],l=window.innerHeight*a[1]/Math.max(100,s),c=St==="Shop"&&(Qe==="Balls"||Qe==="Shots");zb(o,e+i*(r?.765:.5),t+s*.51,l),o.position.set(0,Qe==="Boots"&&St==="Shop"?.75:1.16,4),o.lookAt(0,a[0],0),xh(rt,Sd,Ob,Et,Me.foot);let h=Yh+(r?-.52:St==="Shop"&&Qe==="Boots"?-.95:-.3)+.17*Math.sin(Et*1.3);if(rt.root.rotation.y=h,Cs(rt,.55,.05),Vo(rt,n),St==="Shop"&&Qe==="Moves"&&Cl(rt,sa.Moves||0,Et%2/2,Sd.x,Sd.z,h),rt.root.visible=!c,Is.visible=St==="Shop",zg.intensity=St==="Shop"?2.7:1.7,kd.position.x=St==="Shop"?-1.2:2,Is.visible&&(Is.position.y=a[0],Is.scale.setScalar(a[1]*1.75),Is.material.uniforms.t.value=Et,Is.material.uniforms.c.value.set(["#2f6fd6","#1fa57a","#8b46e0","#f0a51c","#12b7d8"][Qe==="Skin"?0:qo(zt[Qe][Ht][1])])),nt.visible=St!=="Shop"||c||Qe==="Skills"||Qe==="Moves",nt.position.set(-.37,.143,.19),nt.scale.setScalar(1.3),nt.rotation.y=Et*.75,Ft.mesh.visible=St==="Shop"&&Qe==="Shots",c&&Qe==="Balls"&&(nt.position.set(0,.16,0),nt.rotation.x=.3),c&&Qe==="Shots"){let A=Et%2.1/1.25,u=Math.min(1,A),f=nt.position,d=.42;A<(Dd.q||0)&&Ft.clear(),Dd.q=A;let v=-d+2*d*u,m=.14;if(f.set(v,m+.5*u,0),Ht===1&&f.set(-d*.6+1*d*u-Math.sin(Math.PI*u)*.34,m+.62*u,0),Ht===2){let p=Math.min(1,A*2.2);f.set(-d+2*d*p,m+.55*p,0)}if(Ht===3&&f.set(v,m+Math.sin(Math.PI*Math.pow(u,.62))*.62,0),Ht===4&&f.set(v+.07*Math.sin(u*22),m+.52*u+.06*Math.cos(u*19),0),Ht>4){let p=Math.min(1,A*1.8);f.set(-d+2*d*p,m+.34*p+.1*Math.sin(p*3),0)}nt.scale.setScalar(1.05),nt.rotation.x=-Et*9;for(let p=0;p<1;p++)Ft.push(f);Ft.fade=1,Ft.update(o)}Qg(),r?(rt.root.position.z=16,nt.position.z+=16,o.position.z+=16,Qt.update(Et,n),Qt.render(Fn,o)):Qt.render($i,o)}function Nl(n){return new U(-n[0],0,-n[2]).normalize()}function Xg(n){return new U(-n.z,0,n.x)}function Yg(n){E.L=n,Zh.intensity=.5,E.mode!=="cup"&&Rd(0)&&(n.guide="full"),Qt.crowd.forEach(a=>{a.visible=!0,a.userData.share([.14,.34,.55,.74,.92,1][n.r])}),Jn.root.visible=!n.empty,hr.visible=n.n===7||Rd(4)&&E.mode!=="cup",hr.position.set(n.n===7?-2.5:2.6*n.wallSide,1.61,.1);let e=[2553240,15689780,15799431,4254207,16771637,16757772][n.boss?n.r:0];Jn.shirt!==e&&(Jn.free(),Jn=kg(e)),Jn.root.visible=!n.empty,Fn.add(rt.root,nt,Ft.mesh),Ft.mesh.visible=nt.visible=rt.root.visible=!0,nt.scale.setScalar(1),Qt.setSky(kf[n.stage].sky),Ar.forEach(a=>a.free()),Ar=[];let t=Ro(n.ball,n.wallCount,n.wallDist,n.wallSide);E.wall=t.players,t.players.forEach((a,l)=>{let c=Ho({...n.kit,trim:16777215,style:["half","hoops","sash","stripes"][n.index%4]},l*3+n.index+7);c.P.detail(!1),c.at=[a.x,a.z,Math.atan2(n.ball[0]-a.x,n.ball[2]-a.z)],od(c,...c.at,0,l),Fn.add(c.root),Ar.push(c)});let i=Tr(n.ball,t.side);E.K=Cr(i,n.keeper),Lr(Jn,E.K,0),E.ball=Ms(n.ball),nt.position.set(...n.ball),nt.quaternion.identity();let s=Nl(n.ball),r=Xg(s),o=new U(...n.ball);E.kickFrom=sd(n.ball,s,Me.foot),xh(rt,E.kickFrom,n.ball,0,Me.foot),rt.root.visible=!0,Ft.clear(),Fs.hide(),Qt.aimShadow(new U(n.ball[0]*.5,0,n.ball[2]*.5),Math.max(18,n.ball[2]*.65+6)),jh(!0),E.timeScale=1,E.slow=!1,Qt.cheer.value=0}function jh(n){let e=new U(...E.L.ball),t=Nl(E.L.ball),i=Xg(t),s=Rt.aspect<1,r=qn>1,o=s?6.55:r?7.6:5,a=s?2.55:r?2.45:2.1,l=e.clone().addScaledVector(t,-o);l.y=a;let c=e.clone().lerp(Wg,s?.5:.55);if(c.y=s?.55:.35,r){let h=Math.atan2(a-.11,o)-9.2*Math.PI/180;c.copy(l).addScaledVector(t,10),c.y=a-10*Math.tan(h)}n&&(Ds.copy(l),lr.copy(c)),E.aimCam={p:l,look:c}}function Lg(n){return Zi.copy(n).project(Rt),{x:(Zi.x+1)/2*window.innerWidth,y:(1-Zi.y)/2*window.innerHeight}}function Hb(n,e){let i=new U(n/window.innerWidth*2-1,-(e/window.innerHeight*2-1),.5).unproject(Rt).sub(Rt.position).normalize(),s=-Rt.position.z/i.z;return Rt.position.x+i.x*s}function qg(n,e){if(n.length<2)return null;let t=0;for(;t<n.length-1&&Math.hypot(n[t].x-n[0].x,n[t].y-n[0].y)<6;)t++;t=Math.max(0,t-1);let i=n[t],s=n[n.length-1],r=window.innerHeight*(qn>1?2.05:1),o=s.x-i.x,a=s.y-i.y,l=Math.hypot(o,a);if(l<r*.06)return e?{error:"Swipe further, from the ball towards the goal"}:null;if(a>-l*.3)return{error:"Swipe up towards the goal"};let c=Math.max(.06,(s.t-i.t)/1e3),h=l/r/c,A=16+15.5*Math.pow(Ki((h-.5)/2.3,0,1),.85),u=Lg(new U(...E.L.ball)),f=Lg(Wg),d=o/l,v=Math.min(a/l,-.3),m=u.x+d*(f.y-u.y)/v,p=Ki(Hb(m,f.y),-9,9),w=Ki(.12+(l/r-.09)/.27*2.35,.12,4.4),C=0;for(let g=t;g<n.length;g++){let x=n[g].x-i.x,L=n[g].y-i.y,y=(o*L-a*x)/l;Math.abs(y)>Math.abs(C)&&(C=y)}let b=C/l,I=Math.sign(b)*Math.pow(Ki((Math.abs(b)-.02)/.24,0,1),.85)*62,T=0;if(n.length-t>5&&l>r*.14){let g=0,x=null;for(let L=t+1;L<n.length;L++)g+=Math.hypot(n[L].x-n[L-1].x,n[L].y-n[L-1].y),g>=l*.65&&x===null&&(x=n[L].t);if(x!==null&&s.t>x){let L=.65/Math.max(.02,(x-i.t)/1e3),P=.35/Math.max(.01,(s.t-x)/1e3)/L;P>1.8&&(T=Ki((P-1.8)/1.5,.35,1))}}if(E.mode!=="cup"){let g=Math.max(0,Qf().shot);up=Cg(Me.kit),I=Ki(I*(1+.25*g)*up.curve,-kh,kh),A=Math.min(wd,A+1.6*g+up.speed),E.L.empty||E.L.aid>=2?(p=Ki(p,-3.21,3.21),w=Ki(w,.22,2.09)):E.L.aid&&(E.L.n<16||E.miss>0)&&(w=Ki(w,.17,2.23),p=Ki(p,-3.48,3.48))}return zh(E.L,E.power&&E.mode!=="cup"?[p,w,A,I,T,E.power]:[p,w,A,I,T])}function Hr(n=1){let e=ea.width/window.innerWidth;if(Bs.clearRect(0,0,ea.width,ea.height),!it||it.pts.length<2)return;let t=it.pts;Bs.lineCap="round",Bs.lineJoin="round";for(let i=1;i<t.length;i++){let s=i/t.length;Bs.strokeStyle=`rgba(255,255,255,${(.25+.65*s)*n})`,Bs.lineWidth=(4+10*s)*e,Bs.beginPath(),Bs.moveTo(t[i-1].x*e,t[i-1].y*e),Bs.lineTo(t[i].x*e,t[i].y*e),Bs.stroke()}}function Gb(n){if(!it||n.pointerId!==it.id)return;it.pts.push({x:n.clientX,y:n.clientY,t:n.timeStamp||performance.now()});let e=qg(it.pts,!0);if(it.fade=1,it.done=!0,Fs.hide(),!e||e.error){tv(),e&&e.error&&ji(e.error,"tip");return}Jg(e)}function Vb(){if(!it||!it.dirty||it.done)return;if(E.power){if(performance.now()-(it.at||0)<130)return;it.at=performance.now()}it.dirty=!1;let n=qg(it.pts,!1);if(!n||n.error){Fs.hide();return}let e=Ff(E.L.ball,n.v,n.w,E.wall,2.4,1/60,n),t=E.L.guide==="full"||n.s?1:E.L.guide==="short"?.45:.22;Fs.show(e.pts,t,E.L.guide==="full"&&!!e.hit)}function Jg(n){E.shot=n,E.state="runup",E.kickT=0,E.rec=[],E.plan=rd(rt,vh(E.L.ball,n,Me.foot,E.kickFrom),E.L.ball,n),n.s?(E.left--,E.power=0,ji(zt.Shots[n.s][0]+"!","super")):ji(Zb[E.plan.type],"tag"),Gd(),E.K=Cr(Tr(E.L.ball,E.L.wallSide),Md(E.L.keeper,n)),E.S=bs(E.ball,{wall:E.wall,keeper:E.L.empty?null:E.K}),Vt.tension(),Ln.hint.hidden=!0}function Qb(){let n=E.ball;n.v=[...E.shot.v],n.w=[...E.shot.w],n.knuckle=E.shot.knuckle,n.blast=E.shot.blast,n.t=0,Hl(E.shot.s),Vt.kick(E.shot.speed/28),E.state="flight",E.flightT=0,E.timeScale=Ld,Ft.clear()}function Xb(n){for(Qh+=n;Qh>=Hh;){Qh-=Hh,Pr(E.S,Hh),Yb(Hh);for(let e of E.S.ev.splice(0))Kb(e)}}function Yb(n){let e=E.ball;Zi.set(e.w[0],e.w[1],e.w[2]),e.p[1]<=.11+.005&&Zi.add(new U(e.v[2],0,-e.v[0]).multiplyScalar(1/.11));let t=Zi.length();t>.01&&(Dg.setFromAxisAngle(Zi.multiplyScalar(1/t),t*n),nt.quaternion.premultiply(Dg))}function Hl(n){let e=n?zt.Shots[n][2]:null;nt.scale.setScalar(n?1.12:1),e?(Ft.mesh.material.uniforms.color.value.set(e).multiplyScalar(1.7),nt.material.userData.skin.value=0,nt.material.color.set(e).lerp(new le(16777215),.35)):Kg()}function Kg(){let n=sa.Balls||0;nt.material.userData.skin.value=n,nt.material.color.setHex(16777215),Ft.mesh.material.uniforms.color.value.set(zt.Balls[n][2])}function Zg(n,e){let t=Ar[n];if(t&&!t.down){let i=Math.hypot(e[0],e[2]);t.down={t:0,x:e[0]/i,z:e[2]/i,s:(n%2?1:-1)*(.5+n*.2)}}}function qb(n,e){let t=n.down;t.t+=e;let i=Math.min(1,t.t/.75),s=1-(1-i)*(1-i),r=n.root;r.rotation.order="YXZ",r.position.x+=t.x*2.6*s-t.z*t.s*s,r.position.z+=t.z*2.6*s+t.x*t.s*s,r.position.y+=Math.sin(Math.PI*i)*.85+.12*i,r.rotation.x=-1.52*Math.min(1,i*1.25),r.rotation.y+=t.s*s*.9}function Gd(){let n=ht("#power"),e=zt.Shots.map((t,i)=>i).filter(t=>t&&(Ed()||ar(Me,"Shots",t)));if(n.hidden=E.state!=="aim"||E.mode==="cup",!n.hidden){if(!e.length){n.innerHTML=E.L.wallCount?Ye("shots",'<i class="orb" style="--c:#ffe23d">\u2726</i><span>Get super shots</span>',"get"):"";return}n.innerHTML="<small>"+(Ed()?"TRY ANY":E.left>0?"SUPER SHOT \xB7 "+E.left+" LEFT":"USED THIS ROUND")+"</small><div>"+e.map(t=>Ye("super"+t,'<i class="orb" style="--c:'+zt.Shots[t][2]+'">'+Jb[t]+"</i><span>"+zt.Shots[t][0]+"</span>",E.power===t?"on":"",(!Ed()&&E.left<=0?"disabled ":"")+'aria-pressed="'+(E.power===t)+'"')).join("")+"</div>"}}function Kb(n){switch(n.type){case"bounce":Vt.bounce(Math.min(1,n.speed/6));break;case"wall":Vt.thud(Math.min(1,n.speed/20)),Vt.ooh();break;case"blast":E.wall.forEach((e,t)=>{Math.hypot(e.x-n.who.x,e.z-n.who.z)<.62&&Zg(t,E.shot.v)}),Vt.thud(1),Ls||Xh.fire(new U(n.p[0],.6,n.p[2]),70,.3),Ls=.5;break;case"post":case"bar":Vt.post(),Ls=.35;break;case"save":Vt.glove(),Vt.ooh(),Ls=.15;break;case"catch":Vt.glove(),Vt.ooh();break;case"net":Vt.net(),Qt.netHit(n.p,n.v);break;case"goal":Vt.goal(),Qt.cheer.value=1,Xh.fire(new U(0,2.5,-1),220);break;case"board":Vt.board();break}}function $b(){E.state="aim",E.power=E.want||0,E.want=0,Hl(0),it=null,rt.mood=null,Hr(),E.ball=Ms(E.L.ball),E.S=null,E.K=Cr(Tr(E.L.ball,E.L.wallSide),E.L.keeper),nt.position.set(...E.L.ball),nt.quaternion.identity(),rt.root.position.copy(E.kickFrom),rt.root.visible=!0,Ft.clear(),Fs.hide(),Qt.cheer.value=0,jh(!1),iv(),Gd(),document.body.dataset.state="play",tv(),E.kick||(Vt.whistle(),Vt.intro(E.L.r))}function Vd(n){requestAnimationFrame(Vd);let e=Math.min(.05,(n-Fd)/1e3);if(Fd=n,E.paused)return;if(Qg(),Et+=e,E.state==="hub"){document.hidden||(Id.busy()&&Id.step(),Dd(e));return}if(E.state==="over")return;if(E.state==="dance"){AS(e);return}E.state==="aim"&&hr.visible&&(hr.rotation.z=Et),E.state==="aim"&&jh(!0),eS(e);let t=!1;if(E.state==="runup"?(E.kickT=Math.min(Ai,E.kickT+e*(E.kickT>Ai-Wb?Ld:1)),Tl(rt,E.plan,E.kickT,Et),E.kickT>=Ai&&(t=!0,Qh=0,Qb())):E.state==="aim"||E.state==="idle"?E.L&&xh(rt,E.kickFrom,E.L.ball,Et,Me.foot):E.plan&&E.state!=="replay"&&(E.kickT+=e*(E.state==="flight"||E.state==="result"?E.timeScale:1),Tl(rt,E.plan,E.kickT,Et)),E.state==="flight"||E.state==="result"){let s=E.ball,r=s.p[2]<4.5&&s.p[2]>-1.2&&s.v[2]<0&&Math.abs(s.p[0])<3.66+1.5&&s.p[1]<2.44+1&&!E.S.flags.wall,o=Rd(3)&&E.mode!=="cup"&&!E.S.result?.31:E.flightT<.16&&!E.S.result?Ld:r&&!E.S.result?.28:E.S.result&&E.S.result.kind==="goal"&&E.resultT<.6?.45:1;E.timeScale+=(o-E.timeScale)*Math.min(1,e*10);let a=t?0:e*E.timeScale;Xb(a),E.flightT+=a;let l=nt.position.clone();nt.position.set(...s.p),Ft.push(nt.position),Lr(Jn,E.K,Et,E.flightT,s,E.S.result&&E.S.result.kind==="goal"),E.K.caught&&nt.position.copy(l).lerp(Jn.ballAt,1-Math.exp(-e*E.timeScale*18)),E.state==="flight"&&E.S.result&&lS(E.S.result),E.state==="result"&&(E.resultT+=e,Ft.fade=Math.max(0,1-E.resultT/2),E.resultT>(E.S.result.kind==="goal"?1.45:1.35)&&(sv(),cS()))}else E.state==="replay"?hS(e):Lr(Jn,E.K||{bx:0,by:0,th:0,z:.45,mode:"ready",crouch:0},Et,E.state==="runup"?E.kickT-Ai:-9,E.ball||E.L&&{p:E.L.ball});let i=E.state==="runup"?Math.min(1,Math.max(0,(E.kickT-Ai+.16)/.16)):E.state==="flight"?Math.max(0,1-E.flightT/.9):0;Ar.forEach((s,r)=>{Vo(s,e),od(s,...s.at,Et,r,s.down?1:i),s.down&&qb(s,e*(E.timeScale||1))}),Vo(rt,e),Vo(Jn,e),jg(e),Vb(),it&&(it.done?(it.fade-=e*3,Hr(Math.max(0,it.fade)),it.fade<=0&&(it=null,Hr())):Hr()),Qt.cheer.value=Math.max(0,Qt.cheer.value-e*.22),Qt.update(Et,e),Xh.update(e*(E.timeScale||1),Et),Ft.update(Rt),Qt.render(Fn,Rt)}function jg(n){let e=1-Math.exp(-n*3);if(E.state==="aim")Ds.lerp(E.aimCam.p,e),lr.lerp(E.aimCam.look,e);else if(E.state==="runup"){let t=Nl(E.L.ball),i=new U(-t.z,0,t.x),s=new U(E.L.ball[0],0,E.L.ball[2]),r=s.clone().addScaledVector(t,-3.75*qn).addScaledVector(i,Me.foot*1.72*qn);r.y=qn>1?1.5:1.28;let o=s.clone().addScaledVector(t,.32).addScaledVector(i,-Me.foot*.2);o.y=.75;let a=1-Math.exp(-n*2.2);Ds.lerp(r,a),lr.lerp(o,a)}else if(E.state==="flight"||E.state==="result"){let t=nt.position,i=Nl(E.L.ball),s=new U(t.x,0,t.z).addScaledVector(i,-6.5*qn),r=Math.min(1,Math.hypot(t.x-E.L.ball[0],t.z-E.L.ball[2])/12);s.addScaledVector(new U(-i.z,0,i.x),Me.foot*.9*(1-r)),s.y=2.4+t.y*.35,s.z<9*qn&&(s.z=9*qn);let o=E.S.result&&E.S.result.kind==="goal";o&&s.set(t.x*.4+(t.x>0?-2:2),1.9,7.5*qn),Ds.lerp(s,1-Math.exp(-n*(o?1.2:2.2)));let a=t.clone();a.y=Math.max(.8,t.y*.8+.3),o&&a.set(t.x*.6,1.2,-1),lr.lerp(a,1-Math.exp(-n*5))}else if(E.state==="idle"){let t=Et*.08;Ds.set(Math.sin(t)*22,7+Math.sin(Et*.13)*1.5,14+Math.cos(t)*12),lr.set(0,1.5,3)}Rt.position.copy(Ds),Ls>0&&(Rt.position.x+=(Math.random()-.5)*Ls*.3,Rt.position.y+=(Math.random()-.5)*Ls*.3,Ls=Math.max(0,Ls-n*1.5)),Rt.lookAt(lr),E.state==="flight"||E.state==="result"?(Zi.copy(rt.root.position),Zi.y+=1.1,rt.root.visible=Rt.position.distanceTo(Zi)>2.6):E.state!=="idle"&&(rt.root.visible=!0)}function eS(n){Gh||E.state==="idle"||(Td++,n>1/40&&Cd++,Td>=120&&(Cd>50?Rs.glow?Rs.glow=!1:Rs.ratio>1.05?(Rs.ratio=Math.max(1,Rs.ratio-.35),_i.setPixelRatio(Rs.ratio),Od()):(_i.shadowMap.enabled&&(_i.shadowMap.enabled=!1,Fn.traverse(e=>{e.material&&(e.material.needsUpdate=!0)})),Gh=!0):Gh=!0,Td=0,Cd=0))}function ji(n,e){Ln.toast.textContent=n,Ln.toast.className="show "+(e||""),clearTimeout(Fg),Fg=setTimeout(()=>{Ln.toast.className=""},1800)}function es(n){return`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${nS[n]}"/></svg>`}function cr(n="Journey",e=!0){Ll(.45),E.mode="menu",E.state="hub",E.paused=!1,E.plan=null,it=null,Hr(),Fs.hide(),Ft.clear(),hr.visible=!1,sv(),nv(),ra.hidden=$h.hidden=!0,kr.hidden=!1,St=n,Yh=0,Qd=!1,e&&(gn=Me.unlocked-1,hi=gi(gn).r),kl()}function kl(){let n=ht("#body")?.scrollTop||0,e=ht("#cats")?.scrollLeft||0,t=ht(".cards"),i=t&&t.dataset.c===Qe?t.scrollLeft:0,s=gi(gn),r=Me.xp,o=1+Math.floor(r/250),a=Me.stars.reduce((A,u)=>A+(u||0),0),l=St==="Journey",c=l?'<div class="brand"><small>\u2605 &nbsp; FREE KICK &nbsp; \u2605</small><h1>ROAD TO<br><em>GLORY</em></h1><div class="subtitle">From rookie to football legend</div></div>':`<div class="side"><small>${St==="Shop"?"TRY ON":St==="Locker"?"MY PLAYER":"WEEKLY"}</small><h2>${St}</h2><b>${St==="Shop"?Qe:Me.tag+" #"+Me.number}</b></div>${Pd("flip","flip")}`;if(kr.dataset.page=St,kr.innerHTML=`<div id="head"><div class="top"><b class="badge">${o}</b><div class="xp"><strong>${Me.tag}</strong> <small>${r%250} / 250 XP</small><div><i style="width:${r%250/2.5}%"></i></div></div>${Ye("Shop",Ol(Me.coins),"wallet")}${Pd("settings","settings")}${Kn?Pd("exit","exit"):""}</div>
 <div id="hero">${c}</div></div>
 <div id="body"><div class="inner">${Zo?'<div class="notice">'+Zo+"</div>":""}
 ${na?l?iS(s,a):St==="Shop"?sS():St==="Locker"?rS(a):oS():"<h2>Academy sync</h2><p>Waiting for your player profile.</p>"+Ye("sync","Try again","primary")}</div></div>
 <nav>${$g.map(A=>Ye(A,es(A)+A,A===St?"active":"")).join("")}</nav>`,Hd=ht("#hero").getBoundingClientRect(),zd(St==="Shop"&&Qe!=="Skills"?{[Qe]:Ht}:null),(l?Fn:$i).add(rt.root,nt),(l?Fn:$i).add(Ft.mesh),Ft.clear(),Jn.root.visible=!1,Ar.forEach(A=>A.root.visible=!1),l&&(Zh.intensity=.9,Qt.setSky(kf[s.stage].sky),Qt.crowd.forEach(A=>{A.visible=!0,A.userData.share(1)}),Qt.aimShadow(new U(0,0,16),10)),ht("#cats")){let A=ht("#cats"),u=A.querySelector(".active");A.scrollLeft=e,u&&(u.offsetLeft<A.scrollLeft||u.offsetLeft+u.offsetWidth>A.scrollLeft+A.clientWidth)&&(A.scrollLeft=u.offsetLeft-40)}if(ht(".cards")){let A=ht(".cards"),u=A.querySelector(".on");A.dataset.c=Qe,A.scrollLeft=i,u&&(u.offsetLeft<i||u.offsetLeft+u.offsetWidth>i+A.clientWidth)&&(A.scrollLeft=u.offsetLeft-60)}if(!l&&kr.dataset.last===St&&(ht("#body").scrollTop=n),kr.dataset.last=St,ht("#road .selected")){let A=ht("#road .selected");ht("#road").scrollLeft=A.offsetLeft-ht("#road").clientWidth*.5+A.offsetWidth*.5}if(Vh.length){let A="Coach reward \u2022 "+Vh.join(" + ");Vh=[],ji(A),Kh(A)}}function iS(n,e){let t=hi?Ss[hi-1]:0,i=Ss[hi],s=n.n>Me.unlocked;return`<div class="between"><small>YOUR JOURNEY</small><b class="sub"><span class="lit">\u2605</span> ${e} / 150</b></div>
 <div class="between regions">${Ye("prev","\u2039","arrow",hi?"":"disabled")}<h2>${Of[hi]}</h2>${Ye("next","\u203A","arrow",hi<5?"":"disabled")}</div>
 <div id="road">${Array.from({length:i-t},(r,o)=>{let a=o+t+1;return Ye("level"+(a-1),`<b>${a>Me.unlocked?es("lock"):a}</b><div>${eu(Me.stars[a-1]||0)}</div>`,(a===n.n?"selected ":"")+(a===i?"final":""),'aria-label="Level '+a+'"')}).join("")}</div>
 <div class="mission"><div class="between"><small>LEVEL ${n.n} &nbsp; / &nbsp; 50</small><b class="sub">${n.boss?"VS "+n.boss:n.empty?"Open goal":n.wallCount?n.wallCount+" in the wall":"Keeper only"}</b></div><h3>${n.title}</h3><p>${n.tip}</p></div>
 ${s?Ye("current","Back to level "+Me.unlocked,"primary"):Ye("play",es("play")+(Ud("career",gn)?" Continue: kick "+(Ud("career",gn).length+1)+" of 3":" Play level "+n.n),"primary")}
 
 <div class="between foot">${Ye("practice","Practice","text")}<span>3 kicks \xB7 1 goal to pass</span>${Ye("help","How to play","text")}</div>
 ${Ye("rush","<b>\u26A1 Wall Rush</b><span>0 \u2192 4 defenders &nbsp; \u203A</span>","rush")}`}function sS(){if(Qe==="Skin")return`<div id="cats">${["Skin",...Object.keys(zt).filter(r=>r!=="Skin")].map(r=>Ye("cat"+r,r==="Skin"?"Player":r,r===Qe?"active":"")).join("")}</div><div class="between product"><h3>${Ir().name}</h3><small>LEVEL ${Qf().level}</small></div><p>Your player in every Kickademy 3D game.</p>${z0()}`;let n=zt[Qe][Ht],e=ar(Me,Qe,Ht),t=r=>Qe==="Skills"?!!Me.kit["skill"+r]:(Me.kit[Qe]||0)===r,i=!e&&(n[1]<0||n[1]>Me.coins),s=e&&Qe==="Shots"?"Yours! Pick it before a kick":e?Qe==="Skills"?t(Ht)?"Turn off":"Activate":t(Ht)?"Equipped":"Equip":n[1]<0?"Coach reward":i?"Earn "+(n[1]-Me.coins)+" more coins":(Qe==="Shots"||Qe==="Skills"?"Buy ":"Buy & equip ")+Ol(n[1]);return`<div id="cats">${["Skin",...Object.keys(zt).filter(r=>r!=="Skin")].map(r=>Ye("cat"+r,r==="Skin"?"Player":r,r===Qe?"active":"")).join("")}</div>
 <div class="between product"><h3>${n[0]}</h3><small class="t${qo(n[1])}">${e?"Yours":bg[qo(n[1])]}</small></div>
 <p>${n[3]||(Qe==="Moves"?"Your celebration after a goal.":Qe==="Boots"&&Ht===1?"Also unlock with Shooting 4/5.":"Try it on before you buy.")}</p>
 ${Ye("buy",s,"primary",i||s==="Equipped"||e&&Qe==="Shots"?"disabled":"")}${Qe==="Shots"&&Ht?Ye("try",es("play")+" Try it free","trybtn"):""}
 <div class="cards">${zt[Qe].map(([r,o],a)=>Ye("pick"+a,`${kb(Qe,a)}<b>${r}</b><span>${t(a)?"\u2713 On":ar(Me,Qe,a)?"Owned":o<0?"From coach":Ol(o)}</span>${ar(Me,Qe,a)?"":o>Me.coins?"<u>"+es("lock")+"</u>":""}`,"t"+qo(o)+(a===Ht?" on":""),'aria-pressed="'+(a===Ht)+'"')).join("")}</div>
 <p>Coins come from play. Super shots, boots and skills are off in the Weekly Cup.</p>`}function rS(n){return`<div class="between"><h2>Locker room</h2>${Ye("settings","Edit player","text")}</div>
 <div class="stats"><b>${Me.goals}<small>GOALS</small></b><b>${n}<small>STARS</small></b><b>${Me.owned.length}<small>UNLOCKS</small></b></div>
 <h3>Best goals</h3>${jo.length?jo.map((e,t)=>Ye("replay"+t,es("play")+" Level "+(e.L.index+1)+" \xB7 "+e.label+" \xB7 "+e.points,"row")).join(""):"<p>Score a goal to save your first replay on this device.</p>"}
 <h3>Trophy shelf</h3>${Ss.map((e,t)=>`<div class="row ${Me.stars[e-1]?"gold":""}">${es("Cup")} ${Of[t]} <span>${Me.stars[e-1]?"Won":"Level "+e}</span></div>`).join("")}
 <p>Perfect rounds \xB7 ${Me.stars.filter(e=>e===3).length} gold medals</p>
 <h3>Coach rewards</h3><p>${Kn?"Academy grades refresh in the lobby.":Jh?"For players in a Kickademy academy: the coach\u2019s grades unlock these.":"Available through a linked academy profile."}</p>
 ${[["Boots1","Shooting 4 \xB7 Fire Boots"],["Balls6","Control 5 \xB7 Coach Star"],["Kits4","Passing 4 \xB7 Academy kit"],["Skills3","Focus 5 \xB7 Focus mode"],["growth","Improve 3 skills \xB7 300 coins"],["academy","Course complete \xB7 Trophy"]].map(([e,t])=>'<div class="row">'+(Me.bonus.includes(e)?"\u2713 ":"\u25CB ")+t+"</div>").join("")}`}function oS(){let n=Me.cup.week===Br()?Me.cup:{best:0,age:Me.age};return`<small>${n.age} &nbsp; \u2022 &nbsp; NEW ON MONDAYS</small><h2>Weekly Cup</h2><p>Three different kicks. Same conditions for everyone. Your best score counts. No boosts or coins.</p>
 <div class="stats"><b>${n.best}<small>BEST SCORE</small></b>${[0,1,2].map(e=>"<b>"+gi(Io(Br(),e)).wallCount+"<small>WALL "+(e+1)+"</small></b>").join("")}</div>
 ${Ye("cup",es("play")+" Play cup","primary")}
 <h3>${Kn?"Academy standings":"Personal challenge"}</h3>
 ${Og.map((e,t)=>'<div class="row">'+(t+1)+" \xB7 "+e.alias+(e.me?" (you)":"")+"<span>"+e.score+"</span></div>").join("")||"<p>"+(Kn?"No entries in your division yet.":Jh?"Beat your own best score every week.":"Link through the academy to compete using a generated player alias.")+"</p>"}`}function ta(n){ra.hidden=!1,ra.innerHTML="<article>"+n+"</article>"}function aS(){ta(`<h2>My player</h2><p>Use a nickname. Keep your real name private.</p>
 <label>Shirt name <input id="tag" maxlength="8" value="${Me.tag}"></label>
 <label>Number <input id="num" type="number" min="1" max="99" value="${Me.number}"></label>
 <label>Age group <select id="age">${dl.map(n=>"<option "+(Me.age===n?"selected":"")+">"+n+"</option>").join("")}</select></label>
 <label>Kicking foot <select id="foot"><option value="1">Right</option><option value="-1" ${Me.foot===-1?"selected":""}>Left</option></select></label>
 <p>Younger groups get extra aiming help. Your first Cup round sets this week's division.</p>
 ${Ye("sound","Sound \xB7 "+(Nr?"On":"Off"),"row",'id="sound"')}${Ye("vox","Voices \xB7 "+(Dh()?"On":"Off"),"row")}${Ye("save","Save player","primary")}${Ye("close","Cancel","text")}`)}function Ud(n,e){let t=zl(".round");return t&&n!=="practice"&&t.mode===n&&t.week===Br()&&(n==="cup"||t.i===e)&&t.age===Me.age&&Array.isArray(t.shots)&&t.shots.length>0&&t.shots.length<3?t.shots:null}function Ul(n){if(Ll(.15),$o||!na)return;Qd=!0,E.mode=n,E.levelIndex=gn,E.kick=E.goals=E.score=E.miss=0,E.shots=[],E.week=Br(),E.left=_d(Me);let e=Ud(n,gn);if(e)for(let t of e){let i=Fl(gi(n==="cup"?Io(E.week,E.kick):gn,Me.age,n==="cup",E.miss),t);E.shots.push(t),E.kick++,t[5]&&E.left--,i.goal?(E.goals++,E.score+=i.points,E.miss=0):E.miss++}E.paused=!1,E.plan=null,kr.hidden=ra.hidden=!0,$h.hidden=!1,zd(),ev(),E.kick&&ji("Kick "+(E.kick+1)+" of 3. Your round was kept!"),Kh(n==="cup"?"Weekly cup. Three kicks.":E.L.tip)}function ev(){let n=E.mode==="cup";Yg(gi(n?Io(E.week,E.kick):E.levelIndex,Me.age,n,E.miss)),$b(),jg(0),Rt.updateMatrixWorld()}function tv(){Ln.hint.hidden=!1,Ln.hint.innerHTML="<b>"+(E.kick?E.miss?"Try a different angle":"Keep it going!":E.L.tip)+"</b><div>Swipe up to shoot \xB7 Curve to bend</div>"}function nv(){Ln.hint.hidden=!0}function iv(){Ln.level.textContent=E.mode==="rush"?"Rush "+(or.indexOf(E.levelIndex)+1)+"/5":E.mode==="cup"?"Weekly Cup":E.mode==="practice"?"Practice":E.L.boss?"VS "+E.L.boss:"Level "+E.L.n,Ln.balls.innerHTML=eu(E.goals)+" <small>"+E.kick+" / 3</small>",Ln.score.innerHTML=["career","rush"].includes(E.mode)?Ol(E.score):E.score+" pts"}function sv(){Ln.big.hidden=!0}function lS(n){E.state="result",E.resultT=0;let e=Fl(E.L,E.shot.a),t=e.goal;E.shots.push(E.shot.a),E.kick++,E.mode!=="practice"&&Or(".round",E.kick<3?{mode:E.mode,i:E.levelIndex,week:E.week,age:Me.age,shots:E.shots}:null),E.didScore=t,rt.mood=t?"jump":"sad",Cs(Jn,t?0:.9,t?-.25:.1),t?(E.goals++,E.score+=e.points,E.miss=0,jo=[{L:E.L,a:E.shot.a,foot:Me.foot,label:e.label,points:e.points},...jo].sort((r,o)=>o.points-r.points).slice(0,5),Or(".clips",jo)):E.miss++;let i=t?e.label+" +"+e.points:jb[n.kind]||"Try again";Ln.big.hidden=!1,Ln.big.innerHTML="<h2>"+(t?"GOAL!":i)+"</h2>"+(t?i:"Next kick, new chance"),t?Rh(!0,e.label==="Goal"?Ir().name:"","",[E.goals,0]):Kh(i),iv()}function cS(){E.didScore?(E.state="dance",E.dt=0,hr.visible=!1,rt.root.visible=!0,Ft.clear()):rv()}function AS(n){E.dt+=n;let e=Math.min(1,E.dt/1.45),t=new U(...E.L.ball);t.y=0,Vo(rt,n),Cl(rt,sa.Moves||0,e,t.x,t.z,0),Rt.position.set(t.x+Math.sin(e*2)*.76,1.14,t.z+Math.max(2.8*qn,2.15/Rt.aspect)),Rt.lookAt(t.x,1.04,t.z),Qt.update(Et,n),Qt.render(Fn,Rt),e>=1&&rv()}async function rv(){if(E.kick<3){ev();return}E.state="over",$h.hidden=!0,Qd=!1;let n={type:"round",i:E.mode==="cup"?0:E.levelIndex,mode:E.mode,shots:E.shots,week:E.week},e=0,t="";if(E.mode!=="practice"){let r=JSON.parse(JSON.stringify(Me));try{e=bd(r,n).score}catch(a){console.error(a),cr(),ji("That round could not be counted. Please play it again.");return}["career","rush"].includes(E.mode)&&(E.goals===3&&(t+="Hat trick +75 \xB7 "),e-E.score>=500&&(t+=(E.L.boss?"Boss +200 \xB7 ":"")+"Trophy +500")),ta("<h2>Saving round\u2026</h2>");let o=Me.stars[E.levelIndex]||0;if(!await Wh(n)){cr();return}Jh&&E.mode==="career"&&!o&&Me.stars[E.levelIndex]>0&&window.parent.postMessage({type:"glory-clear",n:E.levelIndex+1},location.origin)}E.goals&&Vt.fanfare();let i=E.mode==="career"&&E.goals>0,s=E.mode==="rush"?E.goals?E.levelIndex===35?"Wall champion!":"Wall cleared!":"Try again":E.mode==="cup"?"Cup complete":E.mode==="practice"?"Practice complete":i?E.L.n===50?"Football legend!":E.L.boss?"Boss beaten!":"Level clear!":"Try again";ta(`<small>${E.L.title}</small><h2>${s}</h2><div class="won">${eu(E.goals)}</div>
 <p>${t}</p><h3>${["career","rush"].includes(E.mode)?Ol(e)+" earned \xB7 "+(E.goals*30+10)+" XP":E.score+" points"}</h3>
 ${E.mode==="rush"&&E.goals&&E.levelIndex!==35?Ye("moreRush","Next wall","primary"):""}
 ${!E.goals&&E.L.wallCount&&!zt.Shots.some((r,o)=>o&&ar(Me,"Shots",o))?Ye("shots","Get a super shot to beat the wall","row"):""}${i&&E.L.n<50?Ye("continue","Next level","primary"):""}${Ye("again","Play again",i&&E.L.n<50||E.mode==="rush"&&E.goals?"row":"primary")}
 ${Ye("return","Back to "+(E.mode==="cup"?"Cup":"journey"),"text")} ${Ye("Shop","Shop","text")} ${Ye("Locker","Locker","text")}`)}function Ug(n,e=0){let t=jo[n],i=[],s=t.L;E.mode="replay",zd(),Yg({...s}),hr.visible=!1;let r=Fl(s,t.a,(l,c)=>i.push({p:[...l.p],k:{...c},t:l.t})).shot,o=sd(s.ball,Nl(s.ball),t.foot),a=rd(rt,vh(s.ball,r,t.foot,o),s.ball,r);qh={i:n,frames:i,plan:a,angle:e,t:-Ai,blast:r.blast,v:r.v},Hl(r.s),E.state="replay",kr.hidden=!0,$h.hidden=!1,ht("#pauseBtn").hidden=!0,Ln.level.textContent="Replay",Ln.balls.innerHTML=Ye("view",["Behind","Side","Net"][e]+" \u21BB"),Ln.score.innerHTML=Ye("Locker","Done"),Kh(t.label+"! What a finish!")}function hS(n){let e=qh;e.t+=n*.52;let t=Math.min(e.frames.length-1,Math.max(0,Math.floor(e.t*60))),i=e.frames[t];Tl(rt,e.plan,Ai+e.t,Et),Lr(Jn,i.k,Et,e.t,{p:i.p},e.t>e.frames.length/60-.2);let s=nt.position;s.set(...i.p),nt.rotation.x=-e.t*20,Ft.push(s),e.blast&&Ar.forEach((r,o)=>{!r.down&&Math.hypot(r.at[0]-s.x,r.at[1]-s.z)<.5&&Zg(o,e.v)}),e.angle===0&&Ds.set(s.x+1,2.2,s.z+6*qn),e.angle===1&&Ds.set(s.x+6*qn,1.7,s.z+1),e.angle===2&&Ds.set(-3.2,1.4,-1.75),lr.copy(s),lr.y=Math.max(.62,s.y),e.t>e.frames.length/60+.38&&(e.t=-Ai,Ft.clear())}var Kn,Jh,Ng,Me,jo,Nr,zr,na,$o,Og,Vh,Ub,Bd,Zo,yi,Kh,ia,Ig,Rs,_i,Qt,Fn,Zh,Rt,qn,ea,Bs,nt,Ft,Fs,Xh,Jn,rt,hr,$i,Nb,zg,Is,kd,Hg,Gg,Sd,Ob,sa,Yh,Id,Hd,Ar,E,Zi,Dg,Ds,lr,Wg,it,Ki,Hh,Wb,Ld,Qh,Ed,Jo,Jb,Ls,Zb,jb,Fd,Et,Td,Cd,Gh,ht,Ln,Fg,kr,ra,$h,tS,nS,Ye,Pd,eu,Ol,$g,St,Qe,Ht,gn,hi,Qd,qh,ov=At(()=>{_n();Nf();zf();I0();H0();ad();ld();Mg();gd();Eg();Bg();Kn=window.parent!==window&&window.name?.startsWith("glory/"),Jh=!Kn&&window.parent!==window&&!!window.name?.startsWith("play/"),Ng="kickademy.roadToGlory.v1."+(Kn||Jh?window.name:"local");Me=Object.assign(Pg(),Kn?{}:zl(".player")||{}),jo=zl(".clips")||[],Nr=zl(".sound")!==!1,zr=null,na=!Kn,$o=!1,Og=[],Vh=[],Ub=0,Zo="",yi=zl(".pending");yd(Nr);Kh=n=>{let e=n.startsWith("Coach reward")?"You have a reward from your coach!":n.replace(/ [+]\d+$/,"").replace(/^GOAL!/,"Goal!");e.endsWith("! What a finish!")?Rh(!0,""):rr("g."+e)&&Bh("g."+e,2)};window.addEventListener("message",n=>{!Kn||zr||n.source!==window.parent||n.origin!==location.origin||n.data!=="glory-connect-v1"||!n.ports[0]||(zr=n.ports[0],zr.onmessage=e=>Bd?.(e.data),Nd())});setInterval(()=>{Kn&&zr&&!document.hidden&&E.state==="hub"&&!document.activeElement?.matches("input")&&Nd()},6e4);ia=document.getElementById("game"),Ig=matchMedia("(pointer: coarse)").matches,Rs={shadows:!0,shadowSize:Ig?1024:2048,ratio:Math.min(window.devicePixelRatio||1,Ig?1.5:2)},_i=new FA({canvas:ia,antialias:!0,powerPreference:"high-performance"});_i.setPixelRatio(Rs.ratio);_i.outputColorSpace=en;_i.toneMapping=Mr;_i.shadowMap.enabled=!0;_i.shadowMap.type=_r;Rs.glow=(navigator.deviceMemory||8)>3;Qt=R0(_i,Rs,[["KICKADEMY","#1557d6","#ffffff"],["ROAD TO GLORY","#ffd23f","#10142e"],["PLAY FAIR","#ff5d73","#ffffff"],["TORNADO ACADEMY","#10142e","#c4fa46"]]),Fn=Qt.scene,Zh=new di(16773604,.5);Zh.position.set(-1,2,4);Fn.add(Zh);Rt=new un(55,1,.1,900),qn=1;ea=document.getElementById("swipe"),Bs=ea.getContext("2d");window.addEventListener("resize",()=>{Od(),E.state==="aim"&&E.L&&jh(!0)});nt=yh();Fn.add(nt);Ft=og();Fn.add(Ft.mesh);Fs=ag();Fn.add(Fs.mesh);Xh=lg();Fn.add(Xh.mesh);Jn=kg(2553240),hr=new Oe(new vo(.57,.055,8,48),new dn({color:16768566,toneMapped:!1}));Fn.add(hr);$i=new Ti,Nb=new un(35,1,.1,45);$i.background=new le(1121851);zg=new us(15268607,8559317,1.7);$i.add(zg);Is=new Oe(new tn(1,1),new xt({transparent:!0,depthWrite:!1,uniforms:{c:{value:new le(3108822)},t:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 c;uniform float t;void main(){float r=length(u),a=atan(u.y,u.x);float ray=.5+.5*sin(a*9.+t*.5);float k=smoothstep(1.,.05,r);gl_FragColor=vec4(c*(1.1+.5*ray*k)+vec3(.35)*smoothstep(.45,.0,r),k*(.62+.22*ray));}"}));Is.position.z=-.8;Is.visible=!1;$i.add(Is);kd=new di(16774373,2.1);kd.position.set(2,3,4);$i.add(kd);Hg=new di(4063231,2);Hg.position.set(-2,1,-3);$i.add(Hg);Ko(0,-.05,0,18,.1,10,2176352);for(let n=-5;n<=5;n++){Ko(n*1.46,1,-1.62,1.44,5,.14,1255763),Ko(n*1.46+.72,1,-1.32,.05,5,.57,528164),Ko(n*1.46+.72,1,-1.02,.018,5,.02,5758971,!0);for(let e=0;e<4;e++)Ko(n*1.46,1.98+e*.052,-1.54,.62,.015,.05,529190);if(n)for(let e of[.25,1.16,2.08])Ko(n*1.46,e,-1.22,1.4,.06,.64,3490661)}Gg=[];for(let n=0;n<6;n++){let e=new Bn,t=new Ii({color:16758292,roughness:.32,metalness:.24});for(let[i,s,r,o]of[[.17,.08,.24,.29],[.036,.05,.14,.12],[.13,.145,.05,.035],[.18,.17,.03,.42]]){let a=new Oe(new Ri(i,s,r,20),t);a.position.y=o,e.add(a)}for(let i of[-.16,.16]){let s=new Oe(new vo(.085,.014,6,18),t);s.position.set(i,.31,0),e.add(s)}e.position.set((n%2?1:-1)*(n<4?1.14:1.77),n<2?.28:1.19,-1.08),$i.add(e),Gg.push(e)}Sd=new U,Ob=[0,0,4],sa={},Yh=0;Id=Sg(_i,Vg);Ar=[],E={mode:"menu",state:"idle",L:null,kick:0,goals:0,score:0,streak:0,streakSeed:1,ball:null,shot:null,S:null,K:null,wall:[],pending:null,kickT:-1,resultT:0,timeScale:1,slow:!1,rec:[],lastGoal:null,best:0},Zi=new U,Dg=new Rn,Ds=new U,lr=new U,Wg=new U(0,1.2,0);it=null,Ki=(n,e,t)=>Math.max(e,Math.min(t,n));ia.addEventListener("pointerdown",n=>{Fh(),!(E.state!=="aim"||E.paused||it&&!it.done)&&(it={id:n.pointerId,pts:[{x:n.clientX,y:n.clientY,t:performance.now()}]},ia.setPointerCapture(n.pointerId),nv())});ia.addEventListener("pointermove",n=>{if(!it||n.pointerId!==it.id)return;let e=n.getCoalescedEvents?n.getCoalescedEvents():[n];for(let t of e.length?e:[n])it.pts.push({x:t.clientX,y:t.clientY,t:t.timeStamp||performance.now()});it.dirty=!0});ia.addEventListener("pointerup",Gb);ia.addEventListener("pointercancel",n=>{it&&n.pointerId===it.id&&(it=null,Fs.hide(),Hr())});Hh=1/240,Wb=.17,Ld=.3,Qh=0;Ed=()=>E.mode==="practice";Jo=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+n+'"/></svg>',Jb=["",Jo("M5 21C3 12 9 4 19 4m-5-2 5 2-3 5"),Jo("M13 2L5 14h6l-1 8 9-13h-6z"),Jo("M3 19C6 4 14 3 17 15m-4-2 4 4 3-5"),Jo("M6 21V10a6 6 0 0112 0v11l-3-2-3 2-3-2zM10 10v1m4-1v1"),Jo("M3 5h7v5H3zM14 5h7v5h-7zM3 14h5l2 3-2 3H3zM21 14h-4l-2 3 2 3h4z"),Jo("M4 18L3 7l5 4 4-7 4 7 5-4-1 11z")],Ls=0;Zb={inside:"Inside of the foot",outside:"Outside of the foot",laces:"Laces",dip:"Dipping shot",knuckle:"Knuckleball"},jb={goal:"GOAL!",save:"Saved!",wall:"Hit the wall",post:"Off the post!",over:"Over the bar",wide:"Wide",short:"Too soft"};Fd=performance.now(),Et=0,Td=0,Cd=0,Gh=!1;ht=n=>document.querySelector(n),Ln={level:ht("#hudLevel"),balls:ht("#hudBalls"),score:ht("#hudScore"),hint:ht("#hint"),big:ht("#big"),toast:ht("#toast")},Fg=0;kr=ht("#hub"),ra=ht("#overlay"),$h=ht("#hud"),tS='<i class="coin">\u2605</i>',nS={Journey:"M4 20V4l6-2 5 3 6-2v16l-6 2-5-3-6 2M10 2v16m5-13v16",Shop:"M4 7h16l1 14H3L4 7zm4 3V6a4 4 0 018 0v4",Locker:"M8 3L2 6l2 6 3-1v10h10V11l3 1 2-6-6-3a4 4 0 01-8 0z",Cup:"M7 3h10v6c0 8-10 8-10 0zM7 5H3q0 6 5 6m9-6h4q0 6-5 6m-4 4v5m-5 1h10",settings:"M3 7h5m4 0h9M3 17h10m4 0h4M8 5h4v4H8zm5 10h4v4h-4z",flip:"M3 10c2-6 15-6 18 0M3 6v4h4m14 4c-2 6-15 6-18 0m14 0h4v4",exit:"M15 4H4v16h11M9 12h13m-5-5 5 5-5 5",play:"M7 4v16l13-8z",pause:"M8 5v14M16 5v14",lock:"M6 10h12v11H6zM8 10V7a4 4 0 018 0v3"};Ye=(n,e,t="",i="")=>`<button type="button" class="${t}" data-do="${n}" ${i}>${e}</button>`,Pd=(n,e)=>Ye(n,es(e),"icon",'aria-label="'+e+'"'),eu=n=>[1,2,3].map(e=>'<span class="'+(e<=n?"lit":"dim")+'">\u2605</span>').join(""),Ol=n=>tS+" "+n,$g=["Journey","Shop","Locker","Cup"],St=location.hash==="#shop"?"Shop":"Journey",Qe="Shots",Ht=1,gn=Me.unlocked-1,hi=gi(gn).r,Qd=!1;window.addEventListener("resize",()=>{E.state==="hub"&&ht("#hero")&&(Hd=ht("#hero").getBoundingClientRect())});document.addEventListener("click",n=>{let e=n.target.closest("[data-hero]");e&&(N0(e.dataset.hero),Fh(),Vt.click(),kl())});document.addEventListener("click",async n=>{let e=n.target.closest("button[data-do]");if(!e||e.disabled)return;let t=e.dataset.do;if(Fh(),Vt.click(),t==="exit"){zr?.postMessage({type:"close"});return}if($o){ji("Saving\u2026");return}if(t==="sync"){Nd();return}if(na){if($g.includes(t)){ht("#pauseBtn").hidden=!1,cr(t);return}if(t==="settings"){aS();return}if(t==="vox"){md(!Dh()),e.innerText="Voices \xB7 "+(Dh()?"On":"Off");return}if(t==="sound"){Nr=!Nr,yd(Nr),Or(".sound",Nr),e.innerText="Sound \xB7 "+(Nr?"On":"Off");return}if(t==="save"){let i=ht("#tag").value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8),s=+ht("#num").value;if(!i||!Number.isInteger(s)||s<1||s>99){ji("Use A\u2013Z and a number from 1 to 99");return}await Wh({type:"profile",age:ht("#age").value,foot:+ht("#foot").value,tag:i,number:s}),ra.hidden=!0,kl();return}if(t==="help"){ta('<h2>How to play</h2><p>Swipe up from the ball. A longer swipe goes higher. Swipe faster for power. Draw a curve to bend the ball.</p><p>Finish all three kicks to bank coins. One goal opens the next level. Three goals earn a 75-coin bonus.</p><div class="row">Goal 20 \xB7 Corner 35 \xB7 Curl 40 \xB7 Over the wall 50</div><p>Practice any level for free. Practice scores stay out of your wallet.</p>'+Ye("close","Got it","primary"));return}if(t==="pause"){E.paused=!0,it=null,Fs.hide(),Hr(),ta("<h2>Time out</h2><p>Your kicks are kept. You can finish this round later.</p>"+Ye("close","Resume","primary")+Ye("return","Leave round","text"));return}if(t==="close"){ra.hidden=!0,E.paused=!1;return}if(t==="return"){cr(E.mode==="cup"?"Cup":"Journey");return}if(t==="again"){Ul(E.mode);return}if(t==="continue"){gn++,hi=gi(gn).r,Ul("career");return}if(t==="rush"){let i=Me.rush||0,s=Me.walls||[],r=["No wall","1 defender","2 defenders","3 defenders","4 defenders"];ta("<small>WALL RUSH</small><h2>"+(i>=5?"All five walls beaten!":"Beat the wall")+"</h2><p>"+(i?"Every wall you reached stays open. Play any of them again for more coins.":"Three kicks at each wall. Score once and the next wall opens, for good.")+'</p><div class="walls">'+or.map((o,a)=>Ye("wall"+a,"<b>"+(a>i?es("lock"):a+1)+"</b><span>"+r[a]+"</span><em>"+(a>i?"Locked":eu(s[a]||(a<i?1:0)))+"</em>",a===i?"now":a<i?"cleared":"",a>i?"disabled":"")).join("")+"</div>"+Ye("wall"+Math.min(4,i),i>=5?"Play the hardest wall":i?"Go on: wall "+(i+1):"Start","primary")+Ye("close","Back","text"));return}if(t==="moreRush"||/^wall\d$/.test(t)){gn=or[t==="moreRush"?or.indexOf(E.levelIndex)+1:+t.slice(4)],hi=gi(gn).r,Ul("rush");return}if(t.startsWith("super")){let i=+t.slice(5);if(E.state!=="aim")return;E.power=E.power===i?0:i,Hl(E.power),Gd(),E.power&&ji(zt.Shots[i][3]);return}if(t==="shots"){Qe="Shots",Ht=1,cr("Shop");return}if(t==="try"){E.want=Ht,gn=Math.max(25,Math.min(49,Me.unlocked-1)),Ul("practice");return}if(t==="play"||t==="practice"||t==="cup"){Ul(t==="play"?"career":t);return}if(t==="flip"){Yh=Yh?0:Math.PI;return}if(t==="current"){cr();return}if((t==="prev"||t==="next")&&(hi+=t==="prev"?-1:1,gn=hi?Ss[hi-1]:0),t.startsWith("level")&&(gn=+t.slice(5)),t.startsWith("cat")&&(Qe=t.slice(3),Ht=Qe==="Skills"?0:1),t.startsWith("pick")&&(Ht=+t.slice(4)),t==="buy"&&await Wh({type:"item",c:Qe,i:Ht})&&(Vt.star(1),ji(Qe==="Shots"?zt.Shots[Ht][0]+" is yours!":Qe==="Skills"?"Skill updated":"Equipped!")),t.startsWith("replay")){Ug(+t.slice(6));return}if(t==="view"){Ug(qh.i,(qh.angle+1)%3);return}kl()}});Od();cr(St);requestAnimationFrame(Vd);location.hash==="#test"&&(window.__glory={G:E,W:Qt,ball:nt,camera:Rt,scene:Fn,renderer:_i,home:cr,frame:n=>{Fd=performance.now()-n*1e3,Vd(performance.now())},get kicker(){return rt},get keeper(){return Jn},keeperPose:Lr,time:()=>Et,get wall(){return Ar},P:jA,intent:zh,startKick:Jg,planKick:vh,pose:(n,e)=>Tl(rt,n,Ai+e),from:()=>E.kickFrom,get plan(){return E.plan}})});qA();function l0(n){let e=[],t=i=>{i.ports&&i.ports[0]&&e.push(i)};return window.addEventListener("message",t),Promise.all([fetch("../street-3v3/player.bin?v=2").then(i=>{if(!i.ok)throw Error("model");return i.arrayBuffer()}),document.fonts?document.fonts.load('400 40px "Lilita"').catch(()=>0):0]).then(async([i])=>{o0(i),await n(),window.removeEventListener("message",t);for(let s of e)window.dispatchEvent(new MessageEvent("message",{data:s.data,origin:s.origin,source:s.source,ports:[...s.ports]}))})}l0(()=>Promise.resolve().then(()=>(ov(),uS))).catch(()=>{document.querySelector("#hub").textContent="The game could not load. Check the connection and open it again."});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
