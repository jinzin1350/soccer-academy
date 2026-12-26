(()=>{var Zg=Object.defineProperty;var ct=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var jg=(n,e)=>{for(var t in e)Zg(n,t,{get:e[t],enumerable:!0})};function $g(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ev(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qp(){let n=ea("canvas");return n.style.display="block",n}function ta(...n){let e="THREE."+n.shift();Vr?Vr("log",e,...n):console.log(e,...n)}function Wp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ne(...n){n=Wp(n);let e="THREE."+n.shift();if(Vr)Vr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ze(...n){n=Wp(n);let e="THREE."+n.shift();if(Vr)Vr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function qo(...n){let e=n.join(" ");e in Pd||(Pd[e]=!0,Ne(...n))}function Xp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function ls(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function Mu(n,e){return(n%e+e)%e}function tv(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function nv(n,e,t){return n!==e?(t-n)/(e-n):0}function Ko(n,e,t){return(1-t)*n+t*e}function iv(n,e,t,i){return Ko(n,e,1-Math.exp(-t*i))}function sv(n,e=1){return e-Math.abs(Mu(n,e*2)-e)}function rv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ov(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function av(n,e){return n+Math.floor(Math.random()*(e-n+1))}function lv(n,e){return n+Math.random()*(e-n)}function cv(n){return n*(.5-Math.random())}function Av(n){n!==void 0&&(Bd=n);let e=Bd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hv(n){return n*Jo}function uv(n){return n*Qr}function fv(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function dv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function bu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function pv(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),A=o((e+i)/2),u=r((e-i)/2),h=o((e-i)/2),f=r((i-e)/2),d=o((i-e)/2);switch(s){case"XYX":n.set(a*A,l*u,l*h,a*c);break;case"YZY":n.set(l*h,a*A,l*u,a*c);break;case"ZXZ":n.set(l*u,l*h,a*A,a*c);break;case"XZX":n.set(a*A,l*d,l*f,a*c);break;case"YXY":n.set(l*f,a*A,l*d,a*c);break;case"ZYZ":n.set(l*d,l*f,a*A,a*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function AA(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Su(n,e){if(e.constructor===Float32Array)return n;let t=AA(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Eu(n,e){if(e.constructor===Float32Array)return n;let t=AA(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function mv(){let n={enabled:!0,workingColorSpace:jo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ft&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===as?$o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[jo]:{primaries:e,whitePoint:i,transfer:$o,toXYZ:Id,fromXYZ:Dd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:Id,fromXYZ:Dd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),n}function ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Bh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}function Dh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Hh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){qs.fromArray(n,r);let a=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),l=e.dot(qs),c=t.dot(qs),A=i.dot(qs);if(Math.max(-Math.max(l,c,A),Math.min(l,c,A))>a)return!1}return!0}function Gd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ls()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function Pl(n,e,t,i,s,r){Fr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Vo.x=r*Fr.x-s*Fr.y,Vo.y=s*Fr.x+r*Fr.y):Vo.copy(Fr),n.copy(e),n.x+=Vo.x,n.y+=Vo.y,n.applyMatrix4(Jp)}function Iv(n,e,t,i,s,r,o,a){let l;if(e.side===nn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Fi,a),l===null)return null;Nl.copy(a),Nl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Nl);return c<t.near||c>t.far?null:{distance:c,point:Nl.clone(),object:n}}function Ol(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Dl),n.getVertexPosition(l,Ll),n.getVertexPosition(c,Fl);let A=Iv(n,e,t,i,Dl,Ll,Fl,Yd);if(A){let u=new F;Zi.getBarycoord(Yd,Dl,Ll,Fl,u),s&&(A.uv=Zi.getInterpolatedAttribute(s,a,l,c,u,new Pe)),r&&(A.uv1=Zi.getInterpolatedAttribute(r,a,l,c,u,new Pe)),o&&(A.normal=Zi.getInterpolatedAttribute(o,a,l,c,u,new F),A.normal.dot(i.direction)>0&&A.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new F,materialIndex:0};Zi.getNormal(Dl,Ll,Fl,h.normal),A.face=h,A.barycoord=u}return A}function ip(n,e,t,i,s,r,o){let a=nu.distanceSqToPoint(n);if(a<t){let l=new F;nu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function rr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(sp(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(sp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function _n(n){let e={};for(let t=0;t<n.length;t++){let i=rr(n[t]);for(let s in i)e[s]=i[s]}return e}function sp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Nv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Tu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}function Nr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ql(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Kp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function zv(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Hv(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Kp(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=zv(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function rp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function op(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function Gv(){this._document.hidden===!1&&this.reset()}function Bu(n,e,t,i){let s=Zv(i);switch(t){case mu:return n*e;case Bc:return n*e/s.components*s.byteLength;case Rc:return n*e/s.components*s.byteLength;case Ds:return n*e*2/s.components*s.byteLength;case Ic:return n*e*2/s.components*s.byteLength;case gu:return n*e*3/s.components*s.byteLength;case li:return n*e*4/s.components*s.byteLength;case Dc:return n*e*4/s.components*s.byteLength;case Ba:case Ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ia:case Da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fc:case Nc:return Math.max(n,16)*Math.max(e,8)/4;case Lc:case Uc:return Math.max(n,8)*Math.max(e,8)/2;case Oc:case kc:case Hc:case Gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zc:case La:case Vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case qc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case jc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case $c:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case eA:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case tA:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case nA:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case iA:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case sA:case rA:case oA:return Math.ceil(n/4)*Math.ceil(e/4)*16;case aA:case lA:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Fa:case cA:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zv(n){switch(n){case On:case uu:return{byteLength:1,components:1};case no:case fu:case Yt:return{byteLength:2,components:1};case Cc:case Pc:return{byteLength:2,components:4};case wi:case Tc:case Jn:return{byteLength:4,components:1};case du:case pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var hp,ou,up,er,fp,$r,Fi,nn,Qt,ss,eo,rs,au,lu,dp,tr,pp,mp,gp,vp,xp,yp,_p,wp,cu,Au,Mp,bp,Sp,Ep,Tp,Cp,Pp,Bp,Rp,Jl,Kl,Zl,Hr,jl,$l,ec,tc,wa,Ip,Dp,Ui,Ma,ba,Sa,Ea,Ta,Ca,nr,Zh,Lp,hu,ir,to,bc,Sc,Ii,Ri,nc,tn,Fp,Pa,Cn,Ec,qn,On,uu,fu,no,Tc,wi,Jn,Yt,Cc,Pc,sr,du,pu,mu,gu,li,$i,os,Bc,Rc,Ds,Ic,Dc,Ba,Ra,Ia,Da,Lc,Fc,Uc,Nc,Oc,kc,zc,Hc,Gc,La,Vc,Qc,Wc,Xc,Yc,qc,Jc,Kc,Zc,jc,$c,eA,tA,nA,iA,sA,rA,oA,aA,lA,Fa,cA,Zo,ic,Yl,jh,$h,eu,tu,Up,io,Np,as,Vt,jo,$o,ft,ql,Op,kp,zp,Hp,vu,Gp,Vp,xu,yu,_u,wu,oi,Gr,Pd,Vr,Yp,Di,xn,Bd,Jo,Qr,hA,Ru,Pe,Pn,Iu,F,Ch,Rd,Du,Ve,Ph,Id,Dd,Ze,wr,sc,gv,Wr,vv,Rh,ln,Lu,xt,rc,Ft,na,oc,Mc,Ge,Mr,mi,xv,yv,_s,yl,Vn,Ld,Fd,Wn,ia,_v,Ud,br,Xi,_l,Oo,wv,Mv,Nd,Od,kd,zd,bv,Sr,Ih,kt,Fn,Sv,Xr,qp,ws,wl,Te,yn,sa,Zs,gi,Yi,Lh,qi,Er,Tr,Hd,Fh,Uh,Nh,Oh,kh,zh,Zi,yi,Ji,vi,Ml,Cr,Pr,Br,Ms,bs,Ys,ko,bl,Sl,qs,Gt,El,Ev,at,ra,oa,Bt,Tv,zo,Gh,Xn,Cv,ri,Vh,Rr,Qn,Ho,en,Tt,js,En,Es,Qh,Pv,Bv,xi,Rv,ai,$s,Ir,Go,Dr,Lr,Fr,Vo,Jp,Tl,Qo,Cl,Vd,Wh,Qd,Yr,Ki,Xh,Bl,Rl,qr,Un,Wd,Js,Il,Xd,Dl,Ll,Fl,Yh,Ul,Yd,Nl,We,Wo,qd,Jd,Dv,Kd,kl,qh,Zd,Jh,aa,Jr,Kr,jd,Lv,la,_i,Ur,$d,zl,ep,Fv,Xo,Yo,ca,Ks,Uv,Hl,Ts,tp,ac,lc,np,nu,Gl,Vl,Aa,ha,Li,es,ua,fa,Bn,da,ts,cn,ns,Mi,Ov,kv,Ct,Zr,Cs,pa,Nn,cc,Ac,Ps,hc,uc,fc,dc,Yn,Bs,pc,mc,gc,ma,Rs,vc,xc,Zp,yc,ga,va,Kh,ap,lp,_c,Wl,Xl,Bi,xa,Ss,cp,Ap,Tn,is,iu,Is,ya,Or,kr,jr,wc,_a,Cu,Vv,Pu,Qv,Wv,Xv,Yv,qv,Jv,Kv,su,Pt,kb,Fu,ru,Uu=ct(()=>{hp=0,ou=1,up=2,er=1,fp=2,$r=3,Fi=0,nn=1,Qt=2,ss=0,eo=1,rs=2,au=3,lu=4,dp=5,tr=100,pp=101,mp=102,gp=103,vp=104,xp=200,yp=201,_p=202,wp=203,cu=204,Au=205,Mp=206,bp=207,Sp=208,Ep=209,Tp=210,Cp=211,Pp=212,Bp=213,Rp=214,Jl=0,Kl=1,Zl=2,Hr=3,jl=4,$l=5,ec=6,tc=7,wa=0,Ip=1,Dp=2,Ui=0,Ma=1,ba=2,Sa=3,Ea=4,Ta=5,Ca=6,nr=7,Zh="attached",Lp="detached",hu=300,ir=301,to=302,bc=303,Sc=304,Ii=1e3,Ri=1001,nc=1002,tn=1003,Fp=1004,Pa=1005,Cn=1006,Ec=1007,qn=1008,On=1009,uu=1010,fu=1011,no=1012,Tc=1013,wi=1014,Jn=1015,Yt=1016,Cc=1017,Pc=1018,sr=1020,du=35902,pu=35899,mu=1021,gu=1022,li=1023,$i=1026,os=1027,Bc=1028,Rc=1029,Ds=1030,Ic=1031,Dc=1033,Ba=33776,Ra=33777,Ia=33778,Da=33779,Lc=35840,Fc=35841,Uc=35842,Nc=35843,Oc=36196,kc=37492,zc=37496,Hc=37488,Gc=37489,La=37490,Vc=37491,Qc=37808,Wc=37809,Xc=37810,Yc=37811,qc=37812,Jc=37813,Kc=37814,Zc=37815,jc=37816,$c=37817,eA=37818,tA=37819,nA=37820,iA=37821,sA=36492,rA=36494,oA=36495,aA=36283,lA=36284,Fa=36285,cA=36286,Zo=2300,ic=2301,Yl=2302,jh=2303,$h=2400,eu=2401,tu=2402,Up=3200,io=0,Np=1,as="",Vt="srgb",jo="srgb-linear",$o="linear",ft="srgb",ql=7680,Op=519,kp=512,zp=513,Hp=514,vu=515,Gp=516,Vp=517,xu=518,yu=519,_u=35044,wu="300 es",oi=2e3,Gr=2001;Pd={},Vr=null;Yp={[Jl]:Jl,[Zl]:ec,[jl]:jl,[Hr]:$l,[Kl]:Kl,[ec]:Zl,[tc]:tc,[$l]:Hr},Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bd=1234567,Jo=Math.PI/180,Qr=180/Math.PI;hA={DEG2RAD:Jo,RAD2DEG:Qr,generateUUID:ls,clamp:nt,euclideanModulo:Mu,mapLinear:tv,inverseLerp:nv,lerp:Ko,damp:iv,pingpong:sv,smoothstep:rv,smootherstep:ov,randInt:av,randFloat:lv,randFloatSpread:cv,seededRandom:Av,degToRad:hv,radToDeg:uv,isPowerOfTwo:fv,ceilPowerOfTwo:dv,floorPowerOfTwo:bu,setQuaternionFromProperEuler:pv,normalize:Eu,denormalize:Su},Ru=class Ru{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ru.prototype.isVector2=!0;Pe=Ru,Pn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],A=i[s+2],u=i[s+3],h=r[o+0],f=r[o+1],d=r[o+2],v=r[o+3];if(u!==v||l!==h||c!==f||A!==d){let g=l*h+c*f+A*d+u*v;g<0&&(h=-h,f=-f,d=-d,v=-v,g=-g);let p=1-a;if(g<.9995){let x=Math.acos(g),b=Math.sin(x);p=Math.sin(p*x)/b,a=Math.sin(a*x)/b,l=l*p+h*a,c=c*p+f*a,A=A*p+d*a,u=u*p+v*a}else{l=l*p+h*a,c=c*p+f*a,A=A*p+d*a,u=u*p+v*a;let x=1/Math.sqrt(l*l+c*c+A*A+u*u);l*=x,c*=x,A*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=A,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],A=i[s+3],u=r[o],h=r[o+1],f=r[o+2],d=r[o+3];return e[t]=a*d+A*u+l*f-c*h,e[t+1]=l*d+A*h+c*u-a*f,e[t+2]=c*d+A*f+a*h-l*u,e[t+3]=A*d-a*u-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),A=a(s/2),u=a(r/2),h=l(i/2),f=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=h*A*u+c*f*d,this._y=c*f*u-h*A*d,this._z=c*A*d+h*f*u,this._w=c*A*u-h*f*d;break;case"YXZ":this._x=h*A*u+c*f*d,this._y=c*f*u-h*A*d,this._z=c*A*d-h*f*u,this._w=c*A*u+h*f*d;break;case"ZXY":this._x=h*A*u-c*f*d,this._y=c*f*u+h*A*d,this._z=c*A*d+h*f*u,this._w=c*A*u-h*f*d;break;case"ZYX":this._x=h*A*u-c*f*d,this._y=c*f*u+h*A*d,this._z=c*A*d-h*f*u,this._w=c*A*u+h*f*d;break;case"YZX":this._x=h*A*u+c*f*d,this._y=c*f*u+h*A*d,this._z=c*A*d-h*f*u,this._w=c*A*u-h*f*d;break;case"XZY":this._x=h*A*u-c*f*d,this._y=c*f*u-h*A*d,this._z=c*A*d+h*f*u,this._w=c*A*u+h*f*d;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],A=t[6],u=t[10],h=i+a+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(A-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(A-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+A)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+A)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,A=t._w;return this._x=i*A+o*a+s*c-r*l,this._y=s*A+o*l+r*a-i*c,this._z=r*A+o*c+i*l-s*a,this._w=o*A-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),A=Math.sin(c);l=Math.sin(l*c)/A,t=Math.sin(t*c)/A,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Iu=class Iu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),A=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*A,this.y=i+l*A+a*c-r*u,this.z=s+l*u+r*A-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ch.copy(this).projectOnVector(e),this.sub(Ch)}reflect(e){return this.sub(Ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Iu.prototype.isVector3=!0;F=Iu,Ch=new F,Rd=new Pn,Du=class Du{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let A=this.elements;return A[0]=e,A[1]=s,A[2]=a,A[3]=t,A[4]=r,A[5]=l,A[6]=i,A[7]=o,A[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],A=i[4],u=i[7],h=i[2],f=i[5],d=i[8],v=s[0],g=s[3],p=s[6],x=s[1],b=s[4],w=s[7],E=s[2],S=s[5],m=s[8];return r[0]=o*v+a*x+l*E,r[3]=o*g+a*b+l*S,r[6]=o*p+a*w+l*m,r[1]=c*v+A*x+u*E,r[4]=c*g+A*b+u*S,r[7]=c*p+A*w+u*m,r[2]=h*v+f*x+d*E,r[5]=h*g+f*b+d*S,r[8]=h*p+f*w+d*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],A=e[8];return t*o*A-t*a*c-i*r*A+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],A=e[8],u=A*o-a*c,h=a*l-A*r,f=c*r-o*l,d=t*u+i*h+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return e[0]=u*v,e[1]=(s*c-A*i)*v,e[2]=(a*i-s*o)*v,e[3]=h*v,e[4]=(A*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return qo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ph.makeScale(e,t)),this}rotate(e){return qo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ph.makeRotation(-e)),this}translate(e,t){return qo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ph.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Du.prototype.isMatrix3=!0;Ve=Du,Ph=new Ve,Id=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dd=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ze=mv();sc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{wr===void 0&&(wr=ea("canvas")),wr.width=e.width,wr.height=e.height;let s=wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=wr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ea("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ji(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ji(t[i]/255)*255):t[i]=ji(t[i]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gv=0,Wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=ls(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bh(s[o].image)):r.push(Bh(s[o]))}else r=Bh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};vv=0,Rh=new F,ln=class n extends Di{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ri,s=Ri,r=Cn,o=qn,a=li,l=On,c=n.DEFAULT_ANISOTROPY,A=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=ls(),this.name="",this.source=new Wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rh).x}get height(){return this.source.getSize(Rh).y}get depth(){return this.source.getSize(Rh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ii:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case nc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ii:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case nc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=hu;ln.DEFAULT_ANISOTROPY=1;Lu=class Lu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],A=l[4],u=l[8],h=l[1],f=l[5],d=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(A-h)<.01&&Math.abs(u-v)<.01&&Math.abs(d-g)<.01){if(Math.abs(A+h)<.1&&Math.abs(u+v)<.1&&Math.abs(d+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,w=(f+1)/2,E=(p+1)/2,S=(A+h)/4,m=(u+v)/4,y=(d+g)/4;return b>w&&b>E?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=m/i):w>E?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=S/s,r=y/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=m/r,s=y/r),this.set(i,s,r,t),this}let x=Math.sqrt((g-d)*(g-d)+(u-v)*(u-v)+(h-A)*(h-A));return Math.abs(x)<.001&&(x=1),this.x=(g-d)/x,this.y=(u-v)/x,this.z=(h-A)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lu.prototype.isVector4=!0;xt=Lu,rc=class extends Di{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Wr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ft=class extends rc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},na=class extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},oc=class extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Mc=class Mc{constructor(e,t,i,s,r,o,a,l,c,A,u,h,f,d,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,A,u,h,f,d,v,g)}set(e,t,i,s,r,o,a,l,c,A,u,h,f,d,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=A,p[10]=u,p[14]=h,p[3]=f,p[7]=d,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Mr.setFromMatrixColumn(e,0).length(),r=1/Mr.setFromMatrixColumn(e,1).length(),o=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),A=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=o*A,f=o*u,d=a*A,v=a*u;t[0]=l*A,t[4]=-l*u,t[8]=c,t[1]=f+d*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=d+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*A,f=l*u,d=c*A,v=c*u;t[0]=h+v*a,t[4]=d*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*A,t[9]=-a,t[2]=f*a-d,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*A,f=l*u,d=c*A,v=c*u;t[0]=h-v*a,t[4]=-o*u,t[8]=d+f*a,t[1]=f+d*a,t[5]=o*A,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*A,f=o*u,d=a*A,v=a*u;t[0]=l*A,t[4]=d*c-f,t[8]=h*c+v,t[1]=l*u,t[5]=v*c+h,t[9]=f*c-d,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,d=a*l,v=a*c;t[0]=l*A,t[4]=v-h*u,t[8]=d*u+f,t[1]=u,t[5]=o*A,t[9]=-a*A,t[2]=-c*A,t[6]=f*u+d,t[10]=h-v*u}else if(e.order==="XZY"){let h=o*l,f=o*c,d=a*l,v=a*c;t[0]=l*A,t[4]=-u,t[8]=c*A,t[1]=h*u+v,t[5]=o*A,t[9]=f*u-d,t[2]=d*u-f,t[6]=a*A,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xv,e,yv)}lookAt(e,t,i){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),_s.crossVectors(i,Vn),_s.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),_s.crossVectors(i,Vn)),_s.normalize(),yl.crossVectors(Vn,_s),s[0]=_s.x,s[4]=yl.x,s[8]=Vn.x,s[1]=_s.y,s[5]=yl.y,s[9]=Vn.y,s[2]=_s.z,s[6]=yl.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],A=i[1],u=i[5],h=i[9],f=i[13],d=i[2],v=i[6],g=i[10],p=i[14],x=i[3],b=i[7],w=i[11],E=i[15],S=s[0],m=s[4],y=s[8],P=s[12],T=s[1],B=s[5],L=s[9],k=s[13],I=s[2],G=s[6],Q=s[10],H=s[14],q=s[3],U=s[7],z=s[11],V=s[15];return r[0]=o*S+a*T+l*I+c*q,r[4]=o*m+a*B+l*G+c*U,r[8]=o*y+a*L+l*Q+c*z,r[12]=o*P+a*k+l*H+c*V,r[1]=A*S+u*T+h*I+f*q,r[5]=A*m+u*B+h*G+f*U,r[9]=A*y+u*L+h*Q+f*z,r[13]=A*P+u*k+h*H+f*V,r[2]=d*S+v*T+g*I+p*q,r[6]=d*m+v*B+g*G+p*U,r[10]=d*y+v*L+g*Q+p*z,r[14]=d*P+v*k+g*H+p*V,r[3]=x*S+b*T+w*I+E*q,r[7]=x*m+b*B+w*G+E*U,r[11]=x*y+b*L+w*Q+E*z,r[15]=x*P+b*k+w*H+E*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],A=e[2],u=e[6],h=e[10],f=e[14],d=e[3],v=e[7],g=e[11],p=e[15],x=l*f-c*h,b=a*f-c*u,w=a*h-l*u,E=o*f-c*A,S=o*h-l*A,m=o*u-a*A;return t*(v*x-g*b+p*w)-i*(d*x-g*E+p*S)+s*(d*b-v*E+p*m)-r*(d*w-v*S+g*m)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],A=e[10];return t*(o*A-a*c)-i*(r*A-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],A=e[8],u=e[9],h=e[10],f=e[11],d=e[12],v=e[13],g=e[14],p=e[15],x=t*a-i*o,b=t*l-s*o,w=t*c-r*o,E=i*l-s*a,S=i*c-r*a,m=s*c-r*l,y=A*v-u*d,P=A*g-h*d,T=A*p-f*d,B=u*g-h*v,L=u*p-f*v,k=h*p-f*g,I=x*k-b*L+w*B+E*T-S*P+m*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/I;return e[0]=(a*k-l*L+c*B)*G,e[1]=(s*L-i*k-r*B)*G,e[2]=(v*m-g*S+p*E)*G,e[3]=(h*S-u*m-f*E)*G,e[4]=(l*T-o*k-c*P)*G,e[5]=(t*k-s*T+r*P)*G,e[6]=(g*w-d*m-p*b)*G,e[7]=(A*m-h*w+f*b)*G,e[8]=(o*L-a*T+c*y)*G,e[9]=(i*T-t*L-r*y)*G,e[10]=(d*S-v*w+p*x)*G,e[11]=(u*w-A*S-f*x)*G,e[12]=(a*P-o*B-l*y)*G,e[13]=(t*B-i*P+s*y)*G,e[14]=(v*b-d*E-g*x)*G,e[15]=(A*E-u*b+h*x)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,A=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,A*a+i,A*l-s*o,0,c*l-s*a,A*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,A=o+o,u=a+a,h=r*c,f=r*A,d=r*u,v=o*A,g=o*u,p=a*u,x=l*c,b=l*A,w=l*u,E=i.x,S=i.y,m=i.z;return s[0]=(1-(v+p))*E,s[1]=(f+w)*E,s[2]=(d-b)*E,s[3]=0,s[4]=(f-w)*S,s[5]=(1-(h+p))*S,s[6]=(g+x)*S,s[7]=0,s[8]=(d+b)*m,s[9]=(g-x)*m,s[10]=(1-(h+v))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Mr.set(s[0],s[1],s[2]).length(),a=Mr.set(s[4],s[5],s[6]).length(),l=Mr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mi.copy(this);let c=1/o,A=1/a,u=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=A,mi.elements[5]*=A,mi.elements[6]*=A,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,t.setFromRotationMatrix(mi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=oi,l=!1){let c=this.elements,A=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),d,v;if(l)d=r/(o-r),v=o*r/(o-r);else if(a===oi)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Gr)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=A,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=oi,l=!1){let c=this.elements,A=2/(t-e),u=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),d,v;if(l)d=1/(o-r),v=o/(o-r);else if(a===oi)d=-2/(o-r),v=-(o+r)/(o-r);else if(a===Gr)d=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=A,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Mc.prototype.isMatrix4=!0;Ge=Mc,Mr=new F,mi=new Ge,xv=new F(0,0,0),yv=new F(1,1,1),_s=new F,yl=new F,Vn=new F,Ld=new Ge,Fd=new Pn,Wn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],A=s[9],u=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-A,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-A,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-A,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ld.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ld,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fd.setFromEuler(this),this.setFromQuaternion(Fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_v=0,Ud=new F,br=new Pn,Xi=new Ge,_l=new F,Oo=new F,wv=new F,Mv=new Pn,Nd=new F(1,0,0),Od=new F(0,1,0),kd=new F(0,0,1),zd={type:"added"},bv={type:"removed"},Sr={type:"childadded",child:null},Ih={type:"childremoved",child:null},kt=class n extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new Wn,i=new Pn,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Ve}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(Nd,e)}rotateY(e){return this.rotateOnAxis(Od,e)}rotateZ(e){return this.rotateOnAxis(kd,e)}translateOnAxis(e,t){return Ud.copy(e).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nd,e)}translateY(e){return this.translateOnAxis(Od,e)}translateZ(e){return this.translateOnAxis(kd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?_l.copy(e):_l.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Oo,_l,this.up):Xi.lookAt(_l,Oo,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),br.setFromRotationMatrix(Xi),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zd),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bv),Ih.child=e,this.dispatchEvent(Ih),Ih.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zd),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,e,wv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,Mv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,A=l.length;c<A;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),A=o(e.images),u=o(e.shapes),h=o(e.skeletons),f=o(e.animations),d=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),A.length>0&&(i.images=A),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),d.length>0&&(i.nodes=d)}return i.object=s,i;function o(a){let l=[];for(let c in a){let A=a[c];delete A.metadata,l.push(A)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};kt.DEFAULT_UP=new F(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Fn=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sv={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let A=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=A.position.distanceTo(u.position),f=.02,d=.005;c.inputState.pinching&&h>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Fn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},wl={h:0,s:0,l:0};Te=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ze.workingColorSpace){if(e=Mu(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Dh(o,r,e+1/3),this.g=Dh(o,r,e),this.b=Dh(o,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function i(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let i=qp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Ze.workingToColorSpace(yn.copy(this),e),Math.round(nt(yn.r*255,0,255))*65536+Math.round(nt(yn.g*255,0,255))*256+Math.round(nt(yn.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(yn.copy(this),t);let i=yn.r,s=yn.g,r=yn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,A=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=A<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=A,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Vt){Ze.workingToColorSpace(yn.copy(this),e);let t=yn.r,i=yn.g,s=yn.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ws),this.setHSL(ws.h+e,ws.s+t,ws.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ws),e.getHSL(wl);let i=Ko(ws.h,wl.h,t),s=Ko(ws.s,wl.s,t),r=Ko(ws.l,wl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Te;Te.NAMES=qp;sa=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zs=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new F,Yi=new F,Lh=new F,qi=new F,Er=new F,Tr=new F,Hd=new F,Fh=new F,Uh=new F,Nh=new F,Oh=new xt,kh=new xt,zh=new xt,Zi=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gi.subVectors(s,t),Yi.subVectors(i,t),Lh.subVectors(e,t);let o=gi.dot(gi),a=gi.dot(Yi),l=gi.dot(Lh),c=Yi.dot(Yi),A=Yi.dot(Lh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let h=1/u,f=(c*l-a*A)*h,d=(o*A-a*l)*h;return r.set(1-f-d,d,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Oh.setScalar(0),kh.setScalar(0),zh.setScalar(0),Oh.fromBufferAttribute(e,t),kh.fromBufferAttribute(e,i),zh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Oh,r.x),o.addScaledVector(kh,r.y),o.addScaledVector(zh,r.z),o}static isFrontFacing(e,t,i,s){return gi.subVectors(i,t),Yi.subVectors(e,t),gi.cross(Yi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),gi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,i),Tr.subVectors(r,i),Fh.subVectors(e,i);let l=Er.dot(Fh),c=Tr.dot(Fh);if(l<=0&&c<=0)return t.copy(i);Uh.subVectors(e,s);let A=Er.dot(Uh),u=Tr.dot(Uh);if(A>=0&&u<=A)return t.copy(s);let h=l*u-A*c;if(h<=0&&l>=0&&A<=0&&l-A>0)return o=l/(l-A),t.copy(i).addScaledVector(Er,o);Nh.subVectors(e,r);let f=Er.dot(Nh),d=Tr.dot(Nh);if(d>=0&&f<=d)return t.copy(r);let v=f*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(i).addScaledVector(Tr,a);let g=A*d-f*u;if(g<=0&&u-A>=0&&f-d>=0)return Hd.subVectors(r,s),a=(u-A)/(u-A+(f-d)),t.copy(s).addScaledVector(Hd,a);let p=1/(g+v+h);return o=v*p,a=h*p,t.copy(i).addScaledVector(Er,o).addScaledVector(Tr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ml.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ml.copy(i.boundingBox)),Ml.applyMatrix4(e.matrixWorld),this.union(Ml)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ko),bl.subVectors(this.max,ko),Cr.subVectors(e.a,ko),Pr.subVectors(e.b,ko),Br.subVectors(e.c,ko),Ms.subVectors(Pr,Cr),bs.subVectors(Br,Pr),Ys.subVectors(Cr,Br);let t=[0,-Ms.z,Ms.y,0,-bs.z,bs.y,0,-Ys.z,Ys.y,Ms.z,0,-Ms.x,bs.z,0,-bs.x,Ys.z,0,-Ys.x,-Ms.y,Ms.x,0,-bs.y,bs.x,0,-Ys.y,Ys.x,0];return!Hh(t,Cr,Pr,Br,bl)||(t=[1,0,0,0,1,0,0,0,1],!Hh(t,Cr,Pr,Br,bl))?!1:(Sl.crossVectors(Ms,bs),t=[Sl.x,Sl.y,Sl.z],Hh(t,Cr,Pr,Br,bl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new F,new F,new F,new F,new F,new F,new F,new F],vi=new F,Ml=new yi,Cr=new F,Pr=new F,Br=new F,Ms=new F,bs=new F,Ys=new F,ko=new F,bl=new F,Sl=new F,qs=new F;Gt=new F,El=new Pe,Ev=0,at=class extends Di{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ev++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_u,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=e!==void 0?AA(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)El.fromBufferAttribute(this,t),El.applyMatrix3(e),this.setXY(t,El.x,El.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Su(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Eu(e,this.array)}},ra=class extends at{constructor(e,t,i){super(new Uint16Array(e),t,i)}},oa=class extends at{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Bt=class extends at{constructor(e,t,i){super(new Float32Array(e),t,i)}},Tv=new yi,zo=new F,Gh=new F,Xn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Tv.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zo.subVectors(e,this.center);let t=zo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(zo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zo.copy(e.center).add(Gh)),this.expandByPoint(zo.copy(e.center).sub(Gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cv=0,ri=new Ge,Vh=new kt,Rr=new F,Qn=new yi,Ho=new yi,en=new F,Tt=class n extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($g(e)?oa:ra)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ve().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,i){return ri.makeTranslation(e,t,i),this.applyMatrix4(ri),this}scale(e,t,i){return ri.makeScale(e,t,i),this.applyMatrix4(ri),this}lookAt(e){return Vh.lookAt(e),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ho.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Qn.min,Ho.min),Qn.expandByPoint(en),en.addVectors(Qn.max,Ho.max),Qn.expandByPoint(en)):(Qn.expandByPoint(Ho.min),Qn.expandByPoint(Ho.max))}Qn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,A=a.count;c<A;c++)en.fromBufferAttribute(a,c),l&&(Rr.fromBufferAttribute(e,c),en.add(Rr)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new at(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new F,l[P]=new F;let A=new F,u=new F,h=new F,f=new Pe,d=new Pe,v=new Pe,g=new F,p=new F;function x(P,T,B){c[P]=c[T]=c[B]=1,A.fromBufferAttribute(i,P),u.fromBufferAttribute(i,T),h.fromBufferAttribute(i,B),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,T),v.fromBufferAttribute(r,B),u.sub(A),h.sub(A),d.sub(f),v.sub(f);let L=1/(d.x*v.y-v.x*d.y);isFinite(L)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(h,-d.y).multiplyScalar(L),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(L),a[P].add(g),a[T].add(g),a[B].add(g),l[P].add(p),l[T].add(p),l[B].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,T=b.length;P<T;++P){let B=b[P],L=B.start,k=B.count;for(let I=L,G=L+k;I<G;I+=3)x(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let w=new F,E=new F,S=new F,m=new F;function y(P){S.fromBufferAttribute(s,P),m.copy(S);let T=a[P];w.copy(T),w.sub(S.multiplyScalar(S.dot(T))).normalize(),E.crossVectors(m,T);let L=E.dot(l[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,L)}for(let P=0,T=i.count;P<T;++P)c[P]&&y(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new at(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,A=new F,u=new F;if(e)for(let h=0,f=e.count;h<f;h+=3){let d=e.getX(h+0),v=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),A.subVectors(o,r),u.subVectors(s,r),A.cross(u),a.fromBufferAttribute(i,d),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(A),l.add(A),c.add(A),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),A.subVectors(o,r),u.subVectors(s,r),A.cross(u),i.setXYZ(h+0,A.x,A.y,A.z),i.setXYZ(h+1,A.x,A.y,A.z),i.setXYZ(h+2,A.x,A.y,A.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){let c=a.array,A=a.itemSize,u=a.normalized,h=new c.constructor(l.length*A),f=0,d=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*A;for(let p=0;p<A;p++)h[d++]=c[f++]}return new at(h,A,u)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let A=0,u=c.length;A<u;A++){let h=c[A],f=e(h,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],A=[];for(let u=0,h=c.length;u<h;u++){let f=c[u];A.push(f.toJSON(e.data))}A.length>0&&(s[l]=A,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let A=s[c];this.setAttribute(c,A.clone(t))}let r=e.morphAttributes;for(let c in r){let A=[],u=r[c];for(let h=0,f=u.length;h<f;h++)A.push(u[h].clone(t));this.morphAttributes[c]=A}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,A=o.length;c<A;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_u,this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};En=new F,Es=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?AA(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new at(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Su(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Eu(e,this.data.array)}},Qh=new F,Pv=new F,Bv=new Ve,xi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Qh.subVectors(i,t).cross(Pv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Qh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Bv.getNormalMatrix(e),s=this.coplanarPoint(Qh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rv=0,ai=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=eo,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cu,this.blendDst=Au,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ql,this.stencilZFail=ql,this.stencilZPass=ql,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new xi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$s=class extends ai{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Go=new F,Dr=new F,Lr=new F,Fr=new Pe,Vo=new Pe,Jp=new Ge,Tl=new F,Qo=new F,Cl=new F,Vd=new Pe,Wh=new Pe,Qd=new Pe,Yr=class extends kt{constructor(e=new $s){if(super(),this.isSprite=!0,this.type="Sprite",Ir===void 0){Ir=new Tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new js(t,5);Ir.setIndex([0,1,2,0,2,3]),Ir.setAttribute("position",new Es(i,3,0,!1)),Ir.setAttribute("uv",new Es(i,2,3,!1))}this.geometry=Ir,this.material=e,this.center=new Pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Dr.setFromMatrixScale(this.matrixWorld),Jp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Lr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dr.multiplyScalar(-Lr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Pl(Tl.set(-.5,-.5,0),Lr,o,Dr,s,r),Pl(Qo.set(.5,-.5,0),Lr,o,Dr,s,r),Pl(Cl.set(.5,.5,0),Lr,o,Dr,s,r),Vd.set(0,0),Wh.set(1,0),Qd.set(1,1);let a=e.ray.intersectTriangle(Tl,Qo,Cl,!1,Go);if(a===null&&(Pl(Qo.set(-.5,.5,0),Lr,o,Dr,s,r),Wh.set(0,1),a=e.ray.intersectTriangle(Tl,Cl,Qo,!1,Go),a===null))return;let l=e.ray.origin.distanceTo(Go);l<e.near||l>e.far||t.push({distance:l,point:Go.clone(),uv:Zi.getInterpolation(Go,Tl,Qo,Cl,Vd,Wh,Qd,new Pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};Ki=new F,Xh=new F,Bl=new F,Rl=new F,qr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Xh.copy(e).add(t).multiplyScalar(.5),Bl.copy(t).sub(e).normalize(),Rl.copy(this.origin).sub(Xh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Bl),a=Rl.dot(this.direction),l=-Rl.dot(Bl),c=Rl.lengthSq(),A=Math.abs(1-o*o),u,h,f,d;if(A>0)if(u=o*l-a,h=o*a-l,d=r*A,u>=0)if(h>=-d)if(h<=d){let v=1/A;u*=v,h*=v,f=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h<=-d?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c):h<=d?(u=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xh).addScaledVector(Bl,h),f}intersectSphere(e,t){if(e.radius<0)return null;Ki.subVectors(e.center,this.origin);let i=Ki.dot(this.direction),s=Ki.dot(Ki)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,A=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),A>=0?(r=(e.min.y-h.y)*A,o=(e.max.y-h.y)*A):(r=(e.max.y-h.y)*A,o=(e.min.y-h.y)*A),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,A=a.z,u=e.x-o.x,h=e.y-o.y,f=e.z-o.z,d=t.x-o.x,v=t.y-o.y,g=t.z-o.z,p=i.x-o.x,x=i.y-o.y,b=i.z-o.z,w=Math.abs(l),E=Math.abs(c),S=Math.abs(A),m,y,P,T,B,L,k,I,G,Q,H,q;if(w>=E&&w>=S?(P=l,L=u,G=d,q=p,l>=0?(m=c,y=A,T=h,B=f,k=v,I=g,Q=x,H=b):(m=A,y=c,T=f,B=h,k=g,I=v,Q=b,H=x)):E>=S?(P=c,L=h,G=v,q=x,c>=0?(m=A,y=l,T=f,B=u,k=g,I=d,Q=b,H=p):(m=l,y=A,T=u,B=f,k=d,I=g,Q=p,H=b)):(P=A,L=f,G=g,q=b,A>=0?(m=l,y=c,T=u,B=h,k=d,I=v,Q=p,H=x):(m=c,y=l,T=h,B=u,k=v,I=d,Q=x,H=p)),P===0)return null;let U=m/P,z=y/P,V=1/P,re=T-U*L,Ee=B-z*L,K=k-U*G,le=I-z*G,ye=Q-U*q,Ie=H-z*q,ce=ye*le-Ie*K,Oe=re*Ie-Ee*ye,Mt=K*Ee-le*re;if(s){if(ce<0||Oe<0||Mt<0)return null}else if((ce<0||Oe<0||Mt<0)&&(ce>0||Oe>0||Mt>0))return null;let ie=ce+Oe+Mt;if(ie===0)return null;let ne=V*(ce*L+Oe*G+Mt*q);return(ie>0?ne<0:ne>0)?null:this.at(ne/ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Un=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wd=new Ge,Js=new qr,Il=new Xn,Xd=new F,Dl=new F,Ll=new F,Fl=new F,Yh=new F,Ul=new F,Yd=new F,Nl=new F,We=class extends kt{constructor(e=new Tt,t=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ul.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let A=a[l],u=r[l];A!==0&&(Yh.fromBufferAttribute(u,e),o?Ul.addScaledVector(Yh,A):Ul.addScaledVector(Yh.sub(t),A))}t.add(Ul)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Il.copy(i.boundingSphere),Il.applyMatrix4(r),Js.copy(e.ray).recast(e.near),!(Il.containsPoint(Js.origin)===!1&&(Js.intersectSphere(Il,Xd)===null||Js.origin.distanceToSquared(Xd)>(e.far-e.near)**2))&&(Wd.copy(r).invert(),Js.copy(e.ray).applyMatrix4(Wd),!(i.boundingBox!==null&&Js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Js)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,A=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=h.length;d<v;d++){let g=h[d],p=o[g.materialIndex],x=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let w=x,E=b;w<E;w+=3){let S=a.getX(w),m=a.getX(w+1),y=a.getX(w+2);s=Ol(this,p,e,i,c,A,u,S,m,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let d=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=d,p=v;g<p;g+=3){let x=a.getX(g),b=a.getX(g+1),w=a.getX(g+2);s=Ol(this,o,e,i,c,A,u,x,b,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=h.length;d<v;d++){let g=h[d],p=o[g.materialIndex],x=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let w=x,E=b;w<E;w+=3){let S=w,m=w+1,y=w+2;s=Ol(this,p,e,i,c,A,u,S,m,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let d=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=d,p=v;g<p;g+=3){let x=g,b=g+1,w=g+2;s=Ol(this,o,e,i,c,A,u,x,b,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};Wo=new xt,qd=new xt,Jd=new xt,Dv=new xt,Kd=new Ge,kl=new F,qh=new Xn,Zd=new Ge,Jh=new qr,aa=class extends We{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zh,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new yi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,kl),this.boundingBox.expandByPoint(kl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,kl),this.boundingSphere.expandByPoint(kl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qh.copy(this.boundingSphere),qh.applyMatrix4(s),e.ray.intersectsSphere(qh)!==!1&&(Zd.copy(s).invert(),Jh.copy(e.ray).applyMatrix4(Zd),!(this.boundingBox!==null&&Jh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Jh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;qd.fromBufferAttribute(s.attributes.skinIndex,e),Jd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Wo.copy(t),t.set(0,0,0,0)):(Wo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Wo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Jd.getComponent(r);if(o!==0){let a=qd.getComponent(r);Kd.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Dv.copy(Wo).applyMatrix4(Kd),o)}}return t.isVector4&&(t.w=Wo.w),t.applyMatrix4(this.bindMatrixInverse)}},Jr=class extends kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Kr=class extends ln{constructor(e=null,t=1,i=1,s,r,o,a,l,c=tn,A=tn,u,h){super(null,o,a,l,c,A,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jd=new Ge,Lv=new Ge,la=class n{constructor(e=[],t=[]){this.uuid=ls(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ge;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Lv;jd.multiplyMatrices(a,t[r]),jd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Kr(t,e,e,li,Jn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(Ne("Skeleton: No bone found with UUID:",r),o=new Jr),this.bones.push(o),this.boneInverses.push(new Ge().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},_i=class extends at{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ur=new Ge,$d=new Ge,zl=[],ep=new yi,Fv=new Ge,Xo=new We,Yo=new Xn,ca=class extends We{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _i(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Fv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ur),ep.copy(e.boundingBox).applyMatrix4(Ur),this.boundingBox.union(ep)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ur),Yo.copy(e.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(Yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Xo.geometry=this.geometry,Xo.material=this.material,Xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(i),e.ray.intersectsSphere(Yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ur),$d.multiplyMatrices(i,Ur),Xo.matrixWorld=$d,Xo.raycast(e,zl);for(let o=0,a=zl.length;o<a;o++){let l=zl[o];l.instanceId=r,l.object=this,t.push(l)}zl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kr(new Float32Array(s*this.count),s,this.count,Bc,Jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ks=new Xn,Uv=new Pe(.5,.5),Hl=new F,Ts=class{constructor(e=new xi,t=new xi,i=new xi,s=new xi,r=new xi,o=new xi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=oi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],A=r[4],u=r[5],h=r[6],f=r[7],d=r[8],v=r[9],g=r[10],p=r[11],x=r[12],b=r[13],w=r[14],E=r[15];if(s[0].setComponents(c-o,f-A,p-d,E-x).normalize(),s[1].setComponents(c+o,f+A,p+d,E+x).normalize(),s[2].setComponents(c+a,f+u,p+v,E+b).normalize(),s[3].setComponents(c-a,f-u,p-v,E-b).normalize(),i)s[4].setComponents(l,h,g,w).normalize(),s[5].setComponents(c-l,f-h,p-g,E-w).normalize();else if(s[4].setComponents(c-l,f-h,p-g,E-w).normalize(),t===oi)s[5].setComponents(c+l,f+h,p+g,E+w).normalize();else if(t===Gr)s[5].setComponents(l,h,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(e){Ks.center.set(0,0,0);let t=Uv.distanceTo(e.center);return Ks.radius=.7071067811865476+t,Ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Hl.x=s.normal.x>0?e.max.x:e.min.x,Hl.y=s.normal.y>0?e.max.y:e.min.y,Hl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tp=new Ge,ac=class n{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];tp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ts),i[s].setFromProjectionMatrix(tp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ts),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},lc=class extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},np=new Ge,nu=new qr,Gl=new Xn,Vl=new F,Aa=class extends kt{constructor(e=new Tt,t=new lc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(s),Gl.radius+=r,e.ray.intersectsSphere(Gl)===!1)return;np.copy(s).invert(),nu.copy(e.ray).applyMatrix4(np);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let d=h,v=f;d<v;d++){let g=c.getX(d);Vl.fromBufferAttribute(u,g),ip(Vl,g,l,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let d=h,v=f;d<v;d++)Vl.fromBufferAttribute(u,d),ip(Vl,d,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};ha=class extends ln{constructor(e=[],t=ir,i,s,r,o,a,l,c,A){super(e,t,i,s,r,o,a,l,c,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Li=class extends ln{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},es=class extends ln{constructor(e,t,i=wi,s,r,o,a=tn,l=tn,c,A=$i,u=1){if(A!==$i&&A!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,s,r,o,a,l,A,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ua=class extends es{constructor(e,t=wi,i=ir,s,r,o=tn,a=tn,l,c=$i){let A={width:e,height:e,depth:1},u=[A,A,A,A,A,A];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fa=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bn=class n extends Tt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],A=[],u=[],h=0,f=0;d("z","y","x",-1,-1,i,t,e,o,r,0),d("z","y","x",1,-1,i,t,-e,o,r,1),d("x","z","y",1,1,e,i,t,s,o,2),d("x","z","y",1,-1,e,i,-t,s,o,3),d("x","y","z",1,-1,e,t,i,s,r,4),d("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(A,3)),this.setAttribute("uv",new Bt(u,2));function d(v,g,p,x,b,w,E,S,m,y,P){let T=w/m,B=E/y,L=w/2,k=E/2,I=S/2,G=m+1,Q=y+1,H=0,q=0,U=new F;for(let z=0;z<Q;z++){let V=z*B-k;for(let re=0;re<G;re++){let Ee=re*T-L;U[v]=Ee*x,U[g]=V*b,U[p]=I,c.push(U.x,U.y,U.z),U[v]=0,U[g]=0,U[p]=S>0?1:-1,A.push(U.x,U.y,U.z),u.push(re/m),u.push(1-z/y),H+=1}}for(let z=0;z<y;z++)for(let V=0;V<m;V++){let re=h+V+G*z,Ee=h+V+G*(z+1),K=h+(V+1)+G*(z+1),le=h+(V+1)+G*z;l.push(re,Ee,le),l.push(Ee,K,le),q+=6}a.addGroup(f,q,P),f+=q,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},da=class n extends Tt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new F,A=new Pe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),A.x=(o[h]/e+1)/2,A.y=(o[h+1]/e+1)/2,l.push(A.x,A.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ts=class n extends Tt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let A=[],u=[],h=[],f=[],d=0,v=[],g=i/2,p=0;x(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(A),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(f,2));function x(){let w=new F,E=new F,S=0,m=(t-e)/i;for(let y=0;y<=r;y++){let P=[],T=y/r,B=T*(t-e)+e;for(let L=0;L<=s;L++){let k=L/s,I=k*l+a,G=Math.sin(I),Q=Math.cos(I);E.x=B*G,E.y=-T*i+g,E.z=B*Q,u.push(E.x,E.y,E.z),w.set(G,m,Q).normalize(),h.push(w.x,w.y,w.z),f.push(k,1-T),P.push(d++)}v.push(P)}for(let y=0;y<s;y++)for(let P=0;P<r;P++){let T=v[P][y],B=v[P+1][y],L=v[P+1][y+1],k=v[P][y+1];(e>0||P!==0)&&(A.push(T,B,k),S+=3),(t>0||P!==r-1)&&(A.push(B,L,k),S+=3)}c.addGroup(p,S,0),p+=S}function b(w){let E=d,S=new Pe,m=new F,y=0,P=w===!0?e:t,T=w===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*T,0),h.push(0,T,0),f.push(.5,.5),d++;let B=d;for(let L=0;L<=s;L++){let I=L/s*l+a,G=Math.cos(I),Q=Math.sin(I);m.x=P*Q,m.y=g*T,m.z=P*G,u.push(m.x,m.y,m.z),h.push(0,T,0),S.x=G*.5+.5,S.y=Q*.5*T+.5,f.push(S.x,S.y),d++}for(let L=0;L<s;L++){let k=E+L,I=B+L;w===!0?A.push(I,I+1,k):A.push(I+1,I,k),y+=3}c.addGroup(p,y,w===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cn=class n extends Tt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,A=l+1,u=e/a,h=t/l,f=[],d=[],v=[],g=[];for(let p=0;p<A;p++){let x=p*h-o;for(let b=0;b<c;b++){let w=b*u-r;d.push(w,-x,0),v.push(0,0,1),g.push(b/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let b=x+c*p,w=x+c*(p+1),E=x+1+c*(p+1),S=x+1+c*p;f.push(b,w,S),f.push(w,E,S)}this.setIndex(f),this.setAttribute("position",new Bt(d,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ns=class n extends Tt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,A=[],u=new F,h=new F,f=[],d=[],v=[],g=[];for(let p=0;p<=i;p++){let x=[],b=p/i,w=o+b*a,E=e*Math.cos(w),S=Math.sqrt(e*e-E*E),m=0;p===0&&o===0?m=.5/t:p===i&&l===Math.PI&&(m=-.5/t);for(let y=0;y<=t;y++){let P=y/t,T=s+P*r;u.x=-S*Math.cos(T),u.y=E,u.z=S*Math.sin(T),d.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),g.push(P+m,1-b),x.push(c++)}A.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){let b=A[p][x+1],w=A[p][x],E=A[p+1][x],S=A[p+1][x+1];(p!==0||o>0)&&f.push(b,w,S),(p!==i-1||l<Math.PI)&&f.push(w,E,S)}this.setIndex(f),this.setAttribute("position",new Bt(d,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};Mi={clone:rr,merge:_n},Ov=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ov,this.fragmentShader=kv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=Nv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Te().setHex(s.value);break;case"v2":this.uniforms[i].value=new Pe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new xt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ge().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Zr=class extends Ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Cs=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pa=class extends ai{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Te(16777215),this.specular=new Te(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nn=class extends ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cc=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ac=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ps=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hc=class extends Ps{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case eu:r=e,a=2*t-i;break;case tu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case eu:o=e,l=2*i-t;break;case tu:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,A=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*A,this._offsetNext=o*A}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,A=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,d=(i-t)/(s-t),v=d*d,g=v*d,p=-h*g+2*h*v-h*d,x=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*d+1,b=(-1-f)*g+(1.5+f)*v+.5*d,w=f*g-f*v;for(let E=0;E!==a;++E)r[E]=p*o[A+E]+x*o[c+E]+b*o[l+E]+w*o[u+E];return r}},uc=class extends Ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,A=(i-t)/(s-t),u=1-A;for(let h=0;h!==a;++h)r[h]=o[c+h]*u+o[l+h]*A;return r}},fc=class extends Ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},dc=class extends Ps{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,A=this.inTangents,u=this.outTangents;if(!A||!u){let d=(i-t)/(s-t),v=1-d;for(let g=0;g!==a;++g)r[g]=o[c+g]*v+o[l+g]*d;return r}let h=a*2,f=e-1;for(let d=0;d!==a;++d){let v=o[c+d],g=o[l+d],p=f*h+d*2,x=u[p],b=u[p+1],w=e*h+d*2,E=A[w],S=A[w+1],m=Hv(i,t,x,E,s);r[d]=Kp(m,v,b,S,g)}return r}};Yn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nr(t,this.TimeBufferType),this.values=Nr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Nr(e.times,Array),values:Nr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ql(e.settings)&&(i.settings={inTangents:Nr(e.settings.inTangents,Array),outTangents:Nr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zo:t=this.InterpolantFactoryMethodDiscrete;break;case ic:t=this.InterpolantFactoryMethodLinear;break;case Yl:t=this.InterpolantFactoryMethodSmooth;break;case jh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ne("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zo;case this.InterpolantFactoryMethodLinear:return ic;case this.InterpolantFactoryMethodSmooth:return Yl;case this.InterpolantFactoryMethodBezier:return jh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ql(this.settings)&&(rp(this.settings.inTangents,e),rp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ql(this.settings)&&(op(this.settings.inTangents,e),op(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ze("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&ev(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Yl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],A=e[a+1];if(c!==A&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,h=u-i,f=u+i;for(let d=0;d!==i;++d){let v=t[u+d];if(v!==t[h+d]||v!==t[f+d]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ql(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=ic;Bs=class extends Yn{constructor(e,t,i){super(e,t,i)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Zo;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;pc=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}};pc.prototype.ValueTypeName="color";mc=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}};mc.prototype.ValueTypeName="number";gc=class extends Ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let A=c+a;c!==A;c+=4)Pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ma=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;Rs=class extends Yn{constructor(e,t,i){super(e,t,i)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Zo;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;vc=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}};vc.prototype.ValueTypeName="vector";xc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(A){a++,r===!1&&s.onStart!==void 0&&s.onStart(A,o,a),r=!0},this.itemEnd=function(A){o++,s.onProgress!==void 0&&s.onProgress(A,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(A){s.onError!==void 0&&s.onError(A)},this.resolveURL=function(A){return A=A.normalize("NFC"),l?l(A):A},this.setURLModifier=function(A){return l=A,this},this.addHandler=function(A,u){return c.push(A,u),this},this.removeHandler=function(A){let u=c.indexOf(A);return u!==-1&&c.splice(u,2),this},this.getHandler=function(A){for(let u=0,h=c.length;u<h;u+=2){let f=c[u],d=c[u+1];if(f.global&&(f.lastIndex=0),f.test(A))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zp=new xc,yc=class{constructor(e){this.manager=e!==void 0?e:Zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yc.DEFAULT_MATERIAL_NAME="__DEFAULT";ga=class extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},va=class extends ga{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Kh=new Ge,ap=new F,lp=new F,_c=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ap.setFromMatrixPosition(e.matrixWorld),t.position.copy(ap),lp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Kh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Kh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Gr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wl=new F,Xl=new Pn,Bi=new F,xa=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wl,Xl,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Wl,Xl,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,Bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ss=new F,cp=new Pe,Ap=new Pe,Tn=class extends xa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,cp,Ap),t.subVectors(Ap,cp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},is=class extends xa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=A*this.view.offsetY,l=a-A*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},iu=class extends _c{constructor(){super(new is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Is=class extends ga{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new iu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ya=class extends Tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Or=-90,kr=1,jr=class extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(Or,kr,e,t);s.layers=this.layers,this.add(s);let r=new Tn(Or,kr,e,t);r.layers=this.layers,this.add(r);let o=new Tn(Or,kr,e,t);o.layers=this.layers,this.add(o);let a=new Tn(Or,kr,e,t);a.layers=this.layers,this.add(a);let l=new Tn(Or,kr,e,t);l.layers=this.layers,this.add(l);let c=new Tn(Or,kr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,A]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,A),e.setRenderTarget(u,h,f),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},wc=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},_a=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Gv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Cu="\\[\\]\\.:\\/",Vv=new RegExp("["+Cu+"]","g"),Pu="[^"+Cu+"]",Qv="[^"+Cu.replace("\\.","")+"]",Wv=/((?:WC+[\/:])*)/.source.replace("WC",Pu),Xv=/(WCOD+)?/.source.replace("WCOD",Qv),Yv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),qv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),Jv=new RegExp("^"+Wv+Xv+Yv+qv+"$"),Kv=["material","materials","bones","map"],su=class{constructor(e,t,i){let s=i||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vv,"")}static parseTrackName(e){let t=Jv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Kv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let A=0;A<e.length;A++)if(e[A].name===c){c=A;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=su;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];kb=new Float32Array(1),Fu=class Fu{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Fu.prototype.isMatrix2=!0;ru=Fu;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function xm(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function nx(n){let e=new WeakMap;function t(a,l){let c=a.array,A=a.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,A),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let A=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,A);else{u.sort((f,d)=>f.start-d.start);let h=0;for(let f=1;f<u.length;f++){let d=u[h],v=u[f];v.start<=d.start+d.count+1?d.count=Math.max(d.count,v.start+v.count-d.start):(++h,u[h]=v)}u.length=h+1;for(let f=0,d=u.length;f<d;f++){let v=u[f];n.bufferSubData(c,v.start*A.BYTES_PER_ELEMENT,A,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let A=e.get(a);(!A||A.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function Ny(n,e,t,i,s,r){let o=new Te(0),a=s===!0?0:1,l,c,A=null,u=0,h=null;function f(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){let w=x.backgroundBlurriness>0;b=e.get(b,w)}return b}function d(x){let b=!1,w=f(x);w===null?g(o,a):w&&w.isColor&&(g(w,1),b=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,b){let w=f(b);w&&w.isCubeTexture?(c===void 0&&(c=new We(new Bn(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:rr(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(b.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ym),c.material.toneMapped=Ze.getTransfer(w.colorSpace)!==ft,(A!==w||u!==w.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,A=w,u=w.version,h=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new We(new cn(2,2),new Ct({name:"BackgroundMaterial",uniforms:rr(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(w.colorSpace)!==ft,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(A!==w||u!==w.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,A=w,u=w.version,h=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,b){x.getRGB(uA,Tu(n)),t.buffers.color.setClear(uA.r,uA.g,uA.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,b=1){o.set(x),a=b,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:d,addToRenderList:v,dispose:p}}function Oy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(B,L,k,I,G){let Q=!1,H=u(B,I,k,L);r!==H&&(r=H,c(r.object)),Q=f(B,I,k,G),Q&&d(B,I,k,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,w(B,L,k,I),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function A(B){return n.deleteVertexArray(B)}function u(B,L,k,I){let G=I.wireframe===!0,Q=i[L.id];Q===void 0&&(Q={},i[L.id]=Q);let H=B.isInstancedMesh===!0?B.id:0,q=Q[H];q===void 0&&(q={},Q[H]=q);let U=q[k.id];U===void 0&&(U={},q[k.id]=U);let z=U[G];return z===void 0&&(z=h(l()),U[G]=z),z}function h(B){let L=[],k=[],I=[];for(let G=0;G<t;G++)L[G]=0,k[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:I,object:B,attributes:{},index:null}}function f(B,L,k,I){let G=r.attributes,Q=L.attributes,H=0,q=k.getAttributes();for(let U in q)if(q[U].location>=0){let V=G[U],re=Q[U];if(re===void 0&&(U==="instanceMatrix"&&B.instanceMatrix&&(re=B.instanceMatrix),U==="instanceColor"&&B.instanceColor&&(re=B.instanceColor)),V===void 0||V.attribute!==re||re&&V.data!==re.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function d(B,L,k,I){let G={},Q=L.attributes,H=0,q=k.getAttributes();for(let U in q)if(q[U].location>=0){let V=Q[U];V===void 0&&(U==="instanceMatrix"&&B.instanceMatrix&&(V=B.instanceMatrix),U==="instanceColor"&&B.instanceColor&&(V=B.instanceColor));let re={};re.attribute=V,V&&V.data&&(re.data=V.data),G[U]=re,H++}r.attributes=G,r.attributesNum=H,r.index=I}function v(){let B=r.newAttributes;for(let L=0,k=B.length;L<k;L++)B[L]=0}function g(B){p(B,0)}function p(B,L){let k=r.newAttributes,I=r.enabledAttributes,G=r.attributeDivisors;k[B]=1,I[B]===0&&(n.enableVertexAttribArray(B),I[B]=1),G[B]!==L&&(n.vertexAttribDivisor(B,L),G[B]=L)}function x(){let B=r.newAttributes,L=r.enabledAttributes;for(let k=0,I=L.length;k<I;k++)L[k]!==B[k]&&(n.disableVertexAttribArray(k),L[k]=0)}function b(B,L,k,I,G,Q,H){H===!0?n.vertexAttribIPointer(B,L,k,G,Q):n.vertexAttribPointer(B,L,k,I,G,Q)}function w(B,L,k,I){v();let G=I.attributes,Q=k.getAttributes(),H=L.defaultAttributeValues;for(let q in Q){let U=Q[q];if(U.location>=0){let z=G[q];if(z===void 0&&(q==="instanceMatrix"&&B.instanceMatrix&&(z=B.instanceMatrix),q==="instanceColor"&&B.instanceColor&&(z=B.instanceColor)),z!==void 0){let V=z.normalized,re=z.itemSize,Ee=e.get(z);if(Ee===void 0)continue;let K=Ee.buffer,le=Ee.type,ye=Ee.bytesPerElement,Ie=le===n.INT||le===n.UNSIGNED_INT||z.gpuType===Tc;if(z.isInterleavedBufferAttribute){let ce=z.data,Oe=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,Mt=z.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let ie=0;ie<U.locationSize;ie++)p(U.location+ie,ce.meshPerAttribute);B.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ie=0;ie<U.locationSize;ie++)g(U.location+ie);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ie=0;ie<U.locationSize;ie++)b(U.location+ie,re/U.locationSize,le,V,Oe*ye,(Mt+re/U.locationSize*ie)*ye,Ie)}else{if(z.isInstancedBufferAttribute){for(let ce=0;ce<U.locationSize;ce++)p(U.location+ce,z.meshPerAttribute);B.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ce=0;ce<U.locationSize;ce++)g(U.location+ce);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ce=0;ce<U.locationSize;ce++)b(U.location+ce,re/U.locationSize,le,V,re*ye,re/U.locationSize*ce*ye,Ie)}}else if(H!==void 0){let V=H[q];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(U.location,V);break;case 3:n.vertexAttrib3fv(U.location,V);break;case 4:n.vertexAttrib4fv(U.location,V);break;default:n.vertexAttrib1fv(U.location,V)}}}}x()}function E(){P();for(let B in i){let L=i[B];for(let k in L){let I=L[k];for(let G in I){let Q=I[G];for(let H in Q)A(Q[H].object),delete Q[H];delete I[G]}}delete i[B]}}function S(B){if(i[B.id]===void 0)return;let L=i[B.id];for(let k in L){let I=L[k];for(let G in I){let Q=I[G];for(let H in Q)A(Q[H].object),delete Q[H];delete I[G]}}delete i[B.id]}function m(B){for(let L in i){let k=i[L];for(let I in k){let G=k[I];if(G[B.id]===void 0)continue;let Q=G[B.id];for(let H in Q)A(Q[H].object),delete Q[H];delete G[B.id]}}}function y(B){for(let L in i){let k=i[L],I=B.isInstancedMesh===!0?B.id:0,G=k[I];if(G!==void 0){for(let Q in G){let H=G[Q];for(let q in H)A(H[q].object),delete H[q];delete G[Q]}delete k[I],Object.keys(k).length===0&&delete i[L]}}}function P(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function ky(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,A){A!==0&&(n.drawArraysInstanced(i,l,c,A),t.update(c,i,A))}function a(l,c,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,A);let h=0;for(let f=0;f<A;f++)h+=c[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function zy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==li&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let y=m===Yt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==On&&m!==Jn&&!y&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",A=l(c);A!==c&&(Ne("WebGLRenderer:",c,"not supported, using",A,"instead."),c=A);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:w,maxSamples:E,samples:S}}function Hy(n){let e=this,t=null,i=0,s=!1,r=!1,o=new xi,a=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||i!==0||s;return s=h,i=u.length,f},this.beginShadows=function(){r=!0,A(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=A(u,h,0)},this.setState=function(u,h,f){let d=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||d===null||d.length===0||r&&!g)r?A(null):c();else{let x=r?0:i,b=x*4,w=p.clippingState||null;l.value=w,w=A(d,h,b,f);for(let E=0;E!==b;++E)w[E]=t[E];p.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function A(u,h,f,d){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,d!==!0||g===null){let p=f+v*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,w=f;b!==v;++b,w+=4)o.copy(u[b]).applyMatrix4(x,a),o.normal.toArray(g,w),g[w+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function $p(n,e,t){return new Oa(n,{minFilter:qn,generateMipmaps:e,type:Yt,colorSpace:jo,depthBuffer:t})}function ka(n,e,t){return new Ct({name:n,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:nn,blending:ss,depthTest:!1,depthWrite:!1})}function Yy(){return ka("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_m}u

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
	`)}function qy(){return ka("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wm}},`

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
	`)}function Jy(){return ka("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vy}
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
	`)}function em(){return ka("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tm(){return ka("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ky(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===bc||f===Sc)if(e.has(h)){let d=e.get(h).texture;return a(d,h.mapping)}else{let d=h.image;if(d&&d.height>0){let v=new Oa(d.height);return v.fromEquirectangularTexture(n,h),e.set(h,v),h.addEventListener("dispose",c),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,d=f===bc||f===Sc,v=f===ir||f===to;if(d||v){let g=t.get(h),p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new ro(n)),g=d?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let x=h.image;return d&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new ro(n)),g=d?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",A),g.texture):null}}}return h}function a(h,f){return f===bc?h.mapping=ir:f===Sc&&(h.mapping=to),h}function l(h){let f=0,d=6;for(let v=0;v<d;v++)h[v]!==void 0&&f++;return f===d}function c(h){let f=h.target;f.removeEventListener("dispose",c);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function A(h){let f=h.target;f.removeEventListener("dispose",A);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Zy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&qo("WebGLRenderer: "+i+" extension not supported."),s}}}function jy(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let v=r.get(d);v&&(e.remove(v),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function A(d){let v=d.attributes;for(let g in v)e.update(v[g],n.ARRAY_BUFFER)}function u(d){let v=d.index,g=d.attributes.position,p=0;if(g===void 0)return;let x=v!==null?v.array.length:g.array.length/3-1,b=g.count>=65535?oa:ra,w=new b(Math.ceil(x/3)*6,1),E=w.array;if(v!==null){let m=v.array;p=v.version;for(let y=0,P=0;y<x;y+=3){let T=m[y+0],B=m[y+1],L=m[y+2];E[P++]=T,E[P++]=B,E[P++]=B,E[P++]=L,E[P++]=L,E[P++]=T}}else{p=g.version;for(let m=0,y=0;m<x;m+=3){let P=m+0,T=m+1,B=m+2;E[y++]=P,E[y++]=T,E[y++]=T,E[y++]=B,E[y++]=B,E[y++]=P}}w.version=p;let S=r.get(d);S&&e.remove(S),r.set(d,w)}function h(d){let v=r.get(d);if(v){let g=d.index;g!==null&&v.version<g.version&&u(d)}else u(d);return r.get(d)}function f(){for(let d in s){let v=s[d].deref();v!==void 0&&l(v)}}return{get:c,update:A,getWireframeAttribute:h,dispose:f}}function $y(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,h){n.drawElements(i,h,r,u*o),t.update(h,i,1)}function c(u,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,u*o,f),t.update(h,i,f))}function A(u,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,f);let v=0;for(let g=0;g<f;g++)v+=h[g];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=A}function e_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:ze("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function t_(n,e,t){let i=new WeakMap,s=new xt;function r(o,a,l){let c=o.morphTargetInfluences,A=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=A!==void 0?A.length:0,h=i.get(a);if(h===void 0||h.count!==u){let P=function(){m.dispose(),i.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],b=0;f===!0&&(b=1),d===!0&&(b=2),v===!0&&(b=3);let w=a.attributes.position.count*b,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let S=new Float32Array(w*E*4*u),m=new na(S,w,E,u);m.type=Jn,m.needsUpdate=!0;let y=b*4;for(let T=0;T<u;T++){let B=g[T],L=p[T],k=x[T],I=w*E*4*T;for(let G=0;G<B.count;G++){let Q=G*y;f===!0&&(s.fromBufferAttribute(B,G),S[I+Q+0]=s.x,S[I+Q+1]=s.y,S[I+Q+2]=s.z,S[I+Q+3]=0),d===!0&&(s.fromBufferAttribute(L,G),S[I+Q+4]=s.x,S[I+Q+5]=s.y,S[I+Q+6]=s.z,S[I+Q+7]=0),v===!0&&(s.fromBufferAttribute(k,G),S[I+Q+8]=s.x,S[I+Q+9]=s.y,S[I+Q+10]=s.z,S[I+Q+11]=k.itemSize===4?s.w:1)}}h={count:u,texture:m,size:new Pe(w,E)},i.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let d=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function n_(n,e,t,i,s){let r=new WeakMap;function o(c){let A=s.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==A&&(e.update(h),r.set(h,A)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==A&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,A))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==A&&(f.update(),r.set(f,A))}return h}function a(){r=new WeakMap}function l(c){let A=c.target;A.removeEventListener("dispose",l),i.releaseStatesOfObject(A),t.remove(A.instanceMatrix),A.instanceColor!==null&&t.remove(A.instanceColor)}return{update:o,dispose:a}}function s_(n,e,t,i,s,r){let o=new Ft(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,A=new Tt;A.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let u=new Zr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new We(A,u),f=new is(-1,1,1,-1,0,1),d=null,v=null,g=!1,p,x=null,b=[],w=!1;this.setSize=function(E,S){o.setSize(E,S),a!==null&&a.setSize(E,S),l!==null&&l.setSize(E,S);for(let m=0;m<b.length;m++){let y=b[m];y.setSize&&y.setSize(E,S)}},this.setEffects=function(E){b=E,w=b.length>0&&b[0].isRenderPass===!0;let S=o.width,m=o.height;b.length>0&&a===null&&(a=new Ft(S,m,{type:Yt,depthBuffer:!1,stencilBuffer:!1}),l=new Ft(S,m,{type:Yt,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&b.some(P=>P.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new es(S,m),r===!0&&(c.format=os,c.type=sr)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let P=0;P<b.length;P++){let T=b[P];T.setSize&&T.setSize(S,m),y&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(E,S){if(g||E.toneMapping===Ui&&b.length===0)return!1;if(x=S,S!==null){let m=S.width,y=S.height;(o.width!==m||o.height!==y)&&this.setSize(m,y)}return w===!1&&E.setRenderTarget(o),p=E.toneMapping,E.toneMapping=Ui,!0},this.hasRenderPass=function(){return w},this.end=function(E,S){E.toneMapping=p,g=!0;let m=o,y=a;for(let P=0;P<b.length;P++){let T=b[P];T.enabled!==!1&&(T.render(E,y,m,S),T.needsSwap!==!1&&(m=y,y=y===a?l:a))}if(d!==E.outputColorSpace||v!==E.toneMapping){d=E.outputColorSpace,v=E.toneMapping,u.defines={},Ze.getTransfer(d)===ft&&(u.defines.SRGB_TRANSFER="");let P=i_[v];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=m.texture,E.setRenderTarget(x),E.render(h,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),A.dispose(),u.dispose()}}function oo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=nm[s];if(r===void 0&&(r=new Float32Array(s),nm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pA(n,e){let t=im[e];t===void 0&&(t=new Int32Array(e),im[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function r_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function o_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function a_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function l_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function c_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(qt(t,i))return;om.set(i),n.uniformMatrix2fv(this.addr,!1,om),Jt(t,i)}}function A_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(qt(t,i))return;rm.set(i),n.uniformMatrix3fv(this.addr,!1,rm),Jt(t,i)}}function h_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(qt(t,i))return;sm.set(i),n.uniformMatrix4fv(this.addr,!1,sm),Jt(t,i)}}function u_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function f_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function d_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function p_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function m_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function g_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function v_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function x_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function mA(n){return n.version===0&&(n.compareFunction=yu,n.needsUpdate=!0),n}function y_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=mA(bm):r=Mm,t.setTexture2D(e||r,s)}function __(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Tm,s)}function w_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=mA(Sm):r=Cm,t.setTextureCube(e||r,s)}function M_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Em,s)}function b_(n){switch(n){case 5126:return r_;case 35664:return o_;case 35665:return a_;case 35666:return l_;case 35674:return c_;case 35675:return A_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return v_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return M_}}function S_(n,e){n.uniform1fv(this.addr,e)}function E_(n,e){let t=oo(e,this.size,2);n.uniform2fv(this.addr,t)}function T_(n,e){let t=oo(e,this.size,3);n.uniform3fv(this.addr,t)}function C_(n,e){let t=oo(e,this.size,4);n.uniform4fv(this.addr,t)}function P_(n,e){let t=oo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function B_(n,e){let t=oo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function R_(n,e){let t=oo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function I_(n,e){n.uniform1iv(this.addr,e)}function D_(n,e){n.uniform2iv(this.addr,e)}function L_(n,e){n.uniform3iv(this.addr,e)}function F_(n,e){n.uniform4iv(this.addr,e)}function U_(n,e){n.uniform1uiv(this.addr,e)}function N_(n,e){n.uniform2uiv(this.addr,e)}function O_(n,e){n.uniform3uiv(this.addr,e)}function k_(n,e){n.uniform4uiv(this.addr,e)}function z_(n,e,t){let i=this.cache,s=e.length,r=pA(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=mA(bm):o=Mm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function H_(n,e,t){let i=this.cache,s=e.length,r=pA(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Tm,r[o])}function G_(n,e,t){let i=this.cache,s=e.length,r=pA(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=mA(Sm):o=Cm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function V_(n,e,t){let i=this.cache,s=e.length,r=pA(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Em,r[o])}function Q_(n){switch(n){case 5126:return S_;case 35664:return E_;case 35665:return T_;case 35666:return C_;case 35674:return P_;case 35675:return B_;case 35676:return R_;case 5124:case 35670:return I_;case 35667:case 35671:return D_;case 35668:case 35672:return L_;case 35669:case 35673:return F_;case 5125:return U_;case 36294:return N_;case 36295:return O_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return V_}}function am(n,e){n.seq.push(e),n.map[e.id]=e}function W_(n,e,t){let i=n.name,s=i.length;for(Nu.lastIndex=0;;){let r=Nu.exec(i),o=Nu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){am(t,c===void 0?new ku(a,n,e):new zu(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Hu(a),am(t,u)),t=u}}}function lm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function q_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function J_(n){Ze._getMatrix(cm,Ze.workingColorSpace,n);let e=`mat3( ${cm.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case $o:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Am(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+q_(n.getShaderSource(e),a)}else return r}function K_(n,e){let t=J_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function j_(n,e){let t=Z_[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function $_(){Ze.getLuminanceCoefficients(fA);let n=fA.x.toFixed(4),e=fA.y.toFixed(4),t=fA.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ew(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function tw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function nw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Na(n){return n!==""}function hm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function um(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Gu(n){return n.replace(iw,sw)}function sw(n,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gu(t)}function fm(n){return n.replace(rw,ow)}function ow(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function lw(n){return aw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Aw(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":cw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function uw(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":hw[n.combine]||"ENVMAP_BLENDING_NONE"}function fw(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=lw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=Aw(t),u=uw(t),h=ew(t),f=tw(r),d=s.createProgram(),v,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Na).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Na).join(`
`),g.length>0&&(g+=`
`)):(v=[dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+A:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),g=[dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+A:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?Je.tonemapping_pars_fragment:"",t.toneMapping!==Ui?j_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,K_("linearToOutputTexel",t.outputColorSpace),$_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Na).join(`
`)),o=Gu(o),o=hm(o,t),o=um(o,t),a=Gu(a),a=hm(a,t),a=um(a,t),o=fm(o),a=fm(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=p+v+o,b=p+g+a,w=lm(s,s.VERTEX_SHADER,x),E=lm(s,s.FRAGMENT_SHADER,b);s.attachShader(d,w),s.attachShader(d,E),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function S(T){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(d)||"",L=s.getShaderInfoLog(w)||"",k=s.getShaderInfoLog(E)||"",I=B.trim(),G=L.trim(),Q=k.trim(),H=!0,q=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,w,E);else{let U=Am(s,w,"vertex"),z=Am(s,E,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+U+`
`+z)}else I!==""?Ne("WebGLProgram: Program Info Log:",I):(G===""||Q==="")&&(q=!1);q&&(T.diagnostics={runnable:H,programLog:I,vertexShader:{log:G,prefix:v},fragmentShader:{log:Q,prefix:g}})}s.deleteShader(w),s.deleteShader(E),m=new so(s,d),y=nw(s,d)}let m;this.getUniforms=function(){return m===void 0&&S(this),m};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(d,X_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y_++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=w,this.fragmentShader=E,this}function pw(n){return n===Ds||n===La||n===Fa}function mw(n,e,t,i,s,r){let o=new ia,a=new Vu,l=new Set,c=[],A=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function d(m,y,P,T,B,L){let k=T.fog,I=B.geometry,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?T.environment:null,Q=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,H=e.get(m.envMap||G,Q),q=h[m.type],U=i.precision;m.precision!==null&&(U=i.getMaxPrecision(m.precision),U!==m.precision&&Ne("WebGLProgram.getParameters:",m.precision,"not supported, using",U,"instead."));let z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,V=z!==void 0?z.length:0,re=0;I.morphAttributes.position!==void 0&&(re=1),I.morphAttributes.normal!==void 0&&(re=2),I.morphAttributes.color!==void 0&&(re=3);let Ee,K,le,ye;if(q){let we=Oi[q];Ee=we.vertexShader,K=we.fragmentShader}else{Ee=m.vertexShader,K=m.fragmentShader;let we=a.getVertexShaderStage(m),vt=a.getFragmentShaderStage(m);a.update(m,we,vt),le=we.id,ye=vt.id}let Ie=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),Oe=B.isInstancedMesh===!0,Mt=B.isBatchedMesh===!0,ie=!!m.map,ne=!!m.matcap,Se=!!H,Me=Se&&H.isPMREMTexture===!0,ht=!!m.aoMap,rt=!!m.lightMap,St=!!m.bumpMap&&m.wireframe===!1,$e=!!m.normalMap,ke=!!m.displacementMap,pt=!!m.emissiveMap,_t=!!m.metalnessMap,Zt=!!m.roughnessMap,ot=m.anisotropy>0,O=m.clearcoat>0,on=m.diffuseRoughness>0,gt=m.dispersion>0,ut=m.retroreflectivity>0,ue=m.iridescence>0,Ot=m.sheen>0,Ue=m.transmission>0,He=ot&&!!m.anisotropyMap,C=O&&!!m.clearcoatMap,_=O&&!!m.clearcoatNormalMap,X=O&&!!m.clearcoatRoughnessMap,oe=on&&!!m.diffuseRoughnessMap,te=ue&&!!m.iridescenceMap,fe=ue&&!!m.iridescenceThicknessMap,ve=Ot&&!!m.sheenColorMap,j=Ot&&!!m.sheenRoughnessMap,$=!!m.specularMap,pe=!!m.specularColorMap,D=!!m.specularIntensityMap,ee=Ue&&!!m.transmissionMap,Z=Ue&&!!m.thicknessMap,me=!!m.gradientMap,he=!!m.alphaMap,de=m.alphaTest>0,Le=!!m.alphaHash,qe=!!m.extensions,ae=Ui;m.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(ae=n.toneMapping);let Fe=Me?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Xe={shaderID:q,shaderType:m.type,shaderName:m.name,vertexShader:Ee,fragmentShader:K,defines:m.defines,customVertexShaderID:le,customFragmentShaderID:ye,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:U,batching:Mt,batchingColor:Mt&&B._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&B.instanceColor!==null,instancingMorph:Oe&&B.morphTexture!==null,outputColorSpace:Ie===null?n.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ie,matcap:ne,envMap:Se,envMapMode:Se&&H.mapping,envMapPMREM:Me,envMapMaxLod:Me?Fe.length-1:null,envMapSize:Me?Fe[0].width:null,aoMap:ht,lightMap:rt,bumpMap:St,normalMap:$e,displacementMap:ke,emissiveMap:pt,normalMapObjectSpace:$e&&m.normalMapType===Np,normalMapTangentSpace:$e&&m.normalMapType===io,packedNormalMap:$e&&m.normalMapType===io&&pw(m.normalMap.format),metalnessMap:_t,roughnessMap:Zt,anisotropy:ot,anisotropyMap:He,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:_,clearcoatRoughnessMap:X,diffuseRoughness:on,diffuseRoughnessMap:oe,dispersion:gt,retroreflection:ut,iridescence:ue,iridescenceMap:te,iridescenceThicknessMap:fe,sheen:Ot,sheenColorMap:ve,sheenRoughnessMap:j,specularMap:$,specularColorMap:pe,specularIntensityMap:D,transmission:Ue,transmissionMap:ee,thicknessMap:Z,gradientMap:me,opaque:m.transparent===!1&&m.blending===eo&&m.alphaToCoverage===!1,alphaMap:he,alphaTest:de,alphaHash:Le,combine:m.combine,mapUv:ie&&f(m.map.channel),aoMapUv:ht&&f(m.aoMap.channel),lightMapUv:rt&&f(m.lightMap.channel),bumpMapUv:St&&f(m.bumpMap.channel),normalMapUv:$e&&f(m.normalMap.channel),displacementMapUv:ke&&f(m.displacementMap.channel),emissiveMapUv:pt&&f(m.emissiveMap.channel),metalnessMapUv:_t&&f(m.metalnessMap.channel),roughnessMapUv:Zt&&f(m.roughnessMap.channel),anisotropyMapUv:He&&f(m.anisotropyMap.channel),clearcoatMapUv:C&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(m.sheenRoughnessMap.channel),specularMapUv:$&&f(m.specularMap.channel),specularColorMapUv:pe&&f(m.specularColorMap.channel),specularIntensityMapUv:D&&f(m.specularIntensityMap.channel),transmissionMapUv:ee&&f(m.transmissionMap.channel),thicknessMapUv:Z&&f(m.thicknessMap.channel),alphaMapUv:he&&f(m.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&($e||ot),vertexNormals:!!I.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!I.attributes.uv&&(ie||he),fog:!!k,useFog:m.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||I.attributes.normal===void 0&&$e===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:re,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:L.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:ie&&m.map.isVideoTexture===!0&&Ze.getTransfer(m.map.colorSpace)===ft,decodeVideoTextureEmissive:pt&&m.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(m.emissiveMap.colorSpace)===ft,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Qt,flipSided:m.side===nn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:qe&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&m.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function v(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let P in m.defines)y.push(P),y.push(m.defines[P]);return m.isRawShaderMaterial===!1&&(g(y,m),p(y,m),y.push(n.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()}function g(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbes),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function p(m,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function x(m){let y=h[m.type],P;if(y){let T=Oi[y];P=Mi.clone(T.uniforms)}else P=m.uniforms;return P}function b(m,y){let P=A.get(y);return P!==void 0?++P.usedTimes:(P=new fw(n,y,m,s),c.push(P),A.set(y,P)),P}function w(m){if(--m.usedTimes===0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),A.delete(m.cacheKey),m.destroy()}}function E(m){a.remove(m)}function S(){a.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:x,acquireProgram:b,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:S}}function gw(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function vw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function pm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,d,v,g,p){let x=n[e];return x===void 0?(x={id:h.id,object:h,geometry:f,material:d,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:g,group:p},n[e]=x):(x.id=h.id,x.object=h,x.geometry=f,x.material=d,x.materialVariant=o(h),x.groupOrder=v,x.renderOrder=h.renderOrder,x.z=g,x.group=p),e++,x}function l(h,f,d,v,g,p,x){x.reversedDepth===!0&&(g=-g);let b=a(h,f,d,v,g,p);d.transmission>0?i.push(b):d.transparent===!0?s.push(b):t.push(b)}function c(h,f,d,v,g,p){let x=a(h,f,d,v,g,p);d.transmission>0?i.unshift(x):d.transparent===!0?s.unshift(x):t.unshift(x)}function A(h,f){t.length>1&&t.sort(h||vw),i.length>1&&i.sort(f||pm),s.length>1&&s.sort(f||pm)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:A}}function xw(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new mm,n.set(i,[o])):s>=r.length?(o=new mm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function yw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Te};break;case"SpotLight":t={position:new F,direction:new F,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function _w(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function Mw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function bw(n){let e=new yw,t=_w(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new Ge,o=new Ge;function a(c){let A=0,u=0,h=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let f=0,d=0,v=0,g=0,p=0,x=0,b=0,w=0,E=0,S=0,m=0,y=0,P=0,T=0;c.sort(Mw);for(let L=0,k=c.length;L<k;L++){let I=c[L],G=I.color,Q=I.intensity,H=I.distance,q=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ds?q=I.shadow.map.texture:q=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)A+=G.r*Q,u+=G.g*Q,h+=G.b*Q;else if(I.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(I.sh.coefficients[U],Q);T++}else if(I.isSunLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,V=t.get(I);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[d]=V,i.sunShadowMap[d]=q;let re=z.getViewportCount();for(let Ee=0;Ee<re;Ee++)i.sunShadowMatrix[v+Ee]=z.getMatrix(Ee),i.sunShadowCascade[v+Ee]=z._cascadeData[Ee];v+=re,d++}i.sun[f]=U,f++}else if(I.isDirectionalLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,V=t.get(I);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,i.directionalShadow[g]=V,i.directionalShadowMap[g]=q,i.directionalShadowMatrix[g]=I.shadow.matrix,E++}i.directional[g]=U,g++}else if(I.isSpotLight){let U=e.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(G).multiplyScalar(Q),U.distance=H,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,i.spot[x]=U;let z=I.shadow;if(I.map&&(i.spotLightMap[y]=I.map,y++,z.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[x]=z.matrix,I.castShadow){let V=t.get(I);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=q,m++}x++}else if(I.isRectAreaLight){let U=e.get(I);U.color.copy(G).multiplyScalar(Q),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),i.rectArea[b]=U,b++}else if(I.isPointLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){let z=I.shadow,V=t.get(I);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,V.shadowCameraNear=z.camera.near,V.shadowCameraFar=z.camera.far,i.pointShadow[p]=V,i.pointShadowMap[p]=q,i.pointShadowMatrix[p]=I.shadow.matrix,S++}i.point[p]=U,p++}else if(I.isHemisphereLight){let U=e.get(I);U.skyColor.copy(I.color).multiplyScalar(Q),U.groundColor.copy(I.groundColor).multiplyScalar(Q),i.hemi[w]=U,w++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=A,i.ambient[1]=u,i.ambient[2]=h;let B=i.hash;(B.sunLength!==f||B.directionalLength!==g||B.pointLength!==p||B.spotLength!==x||B.rectAreaLength!==b||B.hemiLength!==w||B.numSunShadows!==d||B.numDirectionalShadows!==E||B.numPointShadows!==S||B.numSpotShadows!==m||B.numSpotMaps!==y||B.numLightProbes!==T)&&(i.sun.length=f,i.directional.length=g,i.spot.length=x,i.rectArea.length=b,i.point.length=p,i.hemi.length=w,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+y-P,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=T,B.sunLength=f,B.directionalLength=g,B.pointLength=p,B.spotLength=x,B.rectAreaLength=b,B.hemiLength=w,B.numSunShadows=d,B.numDirectionalShadows=E,B.numPointShadows=S,B.numSpotShadows=m,B.numSpotMaps=y,B.numLightProbes=T,i.version=ww++)}function l(c,A){let u=0,h=0,f=0,d=0,v=0,g=0,p=A.matrixWorldInverse;for(let x=0,b=c.length;x<b;x++){let w=c[x];if(w.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(p),u++}else if(w.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),h++}else if(w.isSpotLight){let E=i.spot[d];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),d++}else if(w.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(p),o.identity(),r.copy(w.matrixWorld),r.premultiply(p),o.extractRotation(r),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:i}}function gm(n){let e=new bw(n),t=[],i=[],s=[];function r(u){A.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}let A={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:A,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Sw(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new gm(n),e.set(s,[a])):r>=o.length?(a=new gm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function Bw(n,e,t){let i=new Ts,s=new Pe,r=new Pe,o=new xt,a=new cc,l=new Ac,c={},A=t.maxTextureSize,u={[Fi]:nn,[nn]:Fi,[Qt]:Qt},h=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:Ew,fragmentShader:Tw}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let d=new Tt;d.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new We(d,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let p=this.type;this.render=function(S,m,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===fp&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);let P=n.getRenderTarget(),T=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ss),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=p!==this.type;k&&m.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(G=>G.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,G=S.length;I<G;I++){let Q=S[I],H=Q.shadow;if(H===void 0){Ne("WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let q=H.getFrameExtents();s.multiply(q),r.copy(H.mapSize),(s.x>A||s.y>A)&&(s.x>A&&(r.x=Math.floor(A/q.x),s.x=r.x*q.x,H.mapSize.x=r.x),s.y>A&&(r.y=Math.floor(A/q.y),s.y=r.y*q.y,H.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=U,H.map===null||k===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===$r){if(Q.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Ft(s.x,s.y,{format:Ds,type:Yt,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),H.map.texture.name=Q.name+".shadowMap",H.map.depthTexture=new es(s.x,s.y,Jn),H.map.depthTexture.name=Q.name+".shadowMapDepth",H.map.depthTexture.format=$i,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=tn,H.map.depthTexture.magFilter=tn}else Q.isPointLight?(H.map=new Oa(s.x),H.map.depthTexture=new ua(s.x,wi)):(H.map=new Ft(s.x,s.y),H.map.depthTexture=new es(s.x,s.y,wi)),H.map.depthTexture.name=Q.name+".shadowMap",H.map.depthTexture.format=$i,this.type===er?(H.map.depthTexture.compareFunction=U?xu:vu,H.map.depthTexture.minFilter=Cn,H.map.depthTexture.magFilter=Cn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=tn,H.map.depthTexture.magFilter=tn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let z=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Q.isPointLight!==!0&&H.updateMatrices(Q,y);let V=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:y.layers;for(let re=0;re<z;re++){let Ee=H.getCamera(re);if(Q.isPointLight){let K=H.camera,le=H.matrix,ye=Q.distance||K.far;ye!==K.far&&(K.far=ye,K.updateProjectionMatrix()),Ua.setFromMatrixPosition(Q.matrixWorld),K.position.copy(Ua),Ou.copy(K.position),Ou.add(Cw[re]),K.up.copy(Pw[re]),K.lookAt(Ou),K.updateMatrixWorld(),le.makeTranslation(-Ua.x,-Ua.y,-Ua.z),vm.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix(vm,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,re),n.clear();else{re===0&&(n.setRenderTarget(H.map),n.clear());let K=H.getViewport(re);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),L.viewport(o)}i=H.getFrustum(re),w(m,y,Ee,Q,V,this.type)}H.isPointLightShadow!==!0&&this.type===$r&&x(H,y),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(P,T,B)};function x(S,m){let y=e.update(v);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ft(s.x,s.y,{format:Ds,type:Yt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(m,null,y,h,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(m,null,y,f,v,null)}function b(S,m,y,P){let T=null,B=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(B!==void 0)T=B;else if(T=y.isPointLight===!0?l:a,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let L=T.uuid,k=m.uuid,I=c[L];I===void 0&&(I={},c[L]=I);let G=I[k];G===void 0&&(G=T.clone(),I[k]=G,m.addEventListener("dispose",E)),T=G}if(T.visible=m.visible,T.wireframe=m.wireframe,P===$r?T.side=m.shadowSide!==null?m.shadowSide:m.side:T.side=m.shadowSide!==null?m.shadowSide:u[m.side],T.alphaMap=m.alphaMap,T.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,T.map=m.map,T.clipShadows=m.clipShadows,T.clippingPlanes=m.clippingPlanes,T.clipIntersection=m.clipIntersection,T.displacementMap=m.displacementMap,T.displacementScale=m.displacementScale,T.displacementBias=m.displacementBias,T.wireframeLinewidth=m.wireframeLinewidth,T.linewidth=m.linewidth,y.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=n.properties.get(T);L.light=y}return T}function w(S,m,y,P,T,B){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&B===$r)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let I=e.update(S),G=S.material;if(Array.isArray(G)){let Q=I.groups;for(let H=0,q=Q.length;H<q;H++){let U=Q[H],z=G[U.materialIndex];if(z&&z.visible){let V=b(S,z,P,B);S.onBeforeShadow(n,S,m,y,I,V,U),n.renderBufferDirect(y,null,I,V,S,U),S.onAfterShadow(n,S,m,y,I,V,U)}}}else if(G.visible){let Q=b(S,G,P,B);S.onBeforeShadow(n,S,m,y,I,Q,null),n.renderBufferDirect(y,null,I,Q,S,null),S.onAfterShadow(n,S,m,y,I,Q,null)}}let k=S.children;for(let I=0,G=k.length;I<G;I++)w(k[I],m,y,P,T,B)}function E(S){S.target.removeEventListener("dispose",E);for(let y in c){let P=c[y],T=S.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function Rw(n,e){function t(){let D=!1,ee=new xt,Z=null,me=new xt(0,0,0,0);return{setMask:function(he){Z!==he&&!D&&(n.colorMask(he,he,he,he),Z=he)},setLocked:function(he){D=he},setClear:function(he,de,Le,qe,ae){ae===!0&&(he*=qe,de*=qe,Le*=qe),ee.set(he,de,Le,qe),me.equals(ee)===!1&&(n.clearColor(he,de,Le,qe),me.copy(ee))},reset:function(){D=!1,Z=null,me.set(-1,0,0,0)}}}function i(){let D=!1,ee=!1,Z=null,me=null,he=null;return{setReversed:function(de){if(ee!==de){let Le=e.get("EXT_clip_control");de?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ee=de;let qe=he;he=null,this.setClear(qe)}},getReversed:function(){return ee},setTest:function(de){de?ce(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(de){Z!==de&&!D&&(n.depthMask(de),Z=de)},setFunc:function(de){if(ee&&(de=Yp[de]),me!==de){switch(de){case Jl:n.depthFunc(n.NEVER);break;case Kl:n.depthFunc(n.ALWAYS);break;case Zl:n.depthFunc(n.LESS);break;case Hr:n.depthFunc(n.LEQUAL);break;case jl:n.depthFunc(n.EQUAL);break;case $l:n.depthFunc(n.GEQUAL);break;case ec:n.depthFunc(n.GREATER);break;case tc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=de}},setLocked:function(de){D=de},setClear:function(de){he!==de&&(he=de,ee&&(de=1-de),n.clearDepth(de))},reset:function(){D=!1,Z=null,me=null,he=null,ee=!1}}}function s(){let D=!1,ee=null,Z=null,me=null,he=null,de=null,Le=null,qe=null,ae=null;return{setTest:function(Fe){D||(Fe?ce(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(Fe){ee!==Fe&&!D&&(n.stencilMask(Fe),ee=Fe)},setFunc:function(Fe,Xe,we){(Z!==Fe||me!==Xe||he!==we)&&(n.stencilFunc(Fe,Xe,we),Z=Fe,me=Xe,he=we)},setOp:function(Fe,Xe,we){(de!==Fe||Le!==Xe||qe!==we)&&(n.stencilOp(Fe,Xe,we),de=Fe,Le=Xe,qe=we)},setLocked:function(Fe){D=Fe},setClear:function(Fe){ae!==Fe&&(n.clearStencil(Fe),ae=Fe)},reset:function(){D=!1,ee=null,Z=null,me=null,he=null,de=null,Le=null,qe=null,ae=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,A={},u={},h={},f=new WeakMap,d=[],v=null,g=!1,p=null,x=null,b=null,w=null,E=null,S=null,m=null,y=new Te(0,0,0),P=0,T=!1,B=null,L=null,k=null,I=null,G=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,q=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(U)[1]),H=q>=1):U.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),H=q>=2);let z=null,V={},re=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),K=new xt().fromArray(re),le=new xt().fromArray(Ee);function ye(D,ee,Z,me){let he=new Uint8Array(4),de=n.createTexture();n.bindTexture(D,de),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<Z;Le++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(ee+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return de}let Ie={};Ie[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Ie[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ie[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(n.DEPTH_TEST),o.setFunc(Hr),St(!1),$e(ou),ce(n.CULL_FACE),ht(ss);function ce(D){A[D]!==!0&&(n.enable(D),A[D]=!0)}function Oe(D){A[D]!==!1&&(n.disable(D),A[D]=!1)}function Mt(D,ee){return h[D]!==ee?(n.bindFramebuffer(D,ee),h[D]=ee,D===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ee),D===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ee),!0):!1}function ie(D,ee){let Z=d,me=!1;if(D){Z=f.get(ee),Z===void 0&&(Z=[],f.set(ee,Z));let he=D.textures;if(Z.length!==he.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let de=0,Le=he.length;de<Le;de++)Z[de]=n.COLOR_ATTACHMENT0+de;Z.length=he.length,me=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,me=!0);me&&n.drawBuffers(Z)}function ne(D){return v!==D?(n.useProgram(D),v=D,!0):!1}let Se={[tr]:n.FUNC_ADD,[pp]:n.FUNC_SUBTRACT,[mp]:n.FUNC_REVERSE_SUBTRACT};Se[gp]=n.MIN,Se[vp]=n.MAX;let Me={[xp]:n.ZERO,[yp]:n.ONE,[_p]:n.SRC_COLOR,[cu]:n.SRC_ALPHA,[Tp]:n.SRC_ALPHA_SATURATE,[Sp]:n.DST_COLOR,[Mp]:n.DST_ALPHA,[wp]:n.ONE_MINUS_SRC_COLOR,[Au]:n.ONE_MINUS_SRC_ALPHA,[Ep]:n.ONE_MINUS_DST_COLOR,[bp]:n.ONE_MINUS_DST_ALPHA,[Cp]:n.CONSTANT_COLOR,[Pp]:n.ONE_MINUS_CONSTANT_COLOR,[Bp]:n.CONSTANT_ALPHA,[Rp]:n.ONE_MINUS_CONSTANT_ALPHA};function ht(D,ee,Z,me,he,de,Le,qe,ae,Fe){if(D===ss){g===!0&&(Oe(n.BLEND),g=!1);return}if(g===!1&&(ce(n.BLEND),g=!0),D!==dp){if(D!==p||Fe!==T){if((x!==tr||E!==tr)&&(n.blendEquation(n.FUNC_ADD),x=tr,E=tr),Fe)switch(D){case eo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rs:n.blendFunc(n.ONE,n.ONE);break;case au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ze("WebGLState: Invalid blending: ",D);break}else switch(D){case eo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case au:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lu:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",D);break}b=null,w=null,S=null,m=null,y.set(0,0,0),P=0,p=D,T=Fe}return}he=he||ee,de=de||Z,Le=Le||me,(ee!==x||he!==E)&&(n.blendEquationSeparate(Se[ee],Se[he]),x=ee,E=he),(Z!==b||me!==w||de!==S||Le!==m)&&(n.blendFuncSeparate(Me[Z],Me[me],Me[de],Me[Le]),b=Z,w=me,S=de,m=Le),(qe.equals(y)===!1||ae!==P)&&(n.blendColor(qe.r,qe.g,qe.b,ae),y.copy(qe),P=ae),p=D,T=!1}function rt(D,ee){D.side===Qt?Oe(n.CULL_FACE):ce(n.CULL_FACE);let Z=D.side===nn;ee&&(Z=!Z),St(Z),D.blending===eo&&D.transparent===!1?ht(ss):ht(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let me=D.stencilWrite;a.setTest(me),me&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),pt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function St(D){B!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),B=D)}function $e(D){D!==hp?(ce(n.CULL_FACE),D!==L&&(D===ou?n.cullFace(n.BACK):D===up?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),L=D}function ke(D){D!==k&&(H&&n.lineWidth(D),k=D)}function pt(D,ee,Z){D?(ce(n.POLYGON_OFFSET_FILL),(I!==ee||G!==Z)&&(I=ee,G=Z,o.getReversed()&&(ee=-ee,Z=-Z),n.polygonOffset(ee,Z))):Oe(n.POLYGON_OFFSET_FILL)}function _t(D){D?ce(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function Zt(D){D===void 0&&(D=n.TEXTURE0+Q-1),z!==D&&(n.activeTexture(D),z=D)}function ot(D,ee,Z){Z===void 0&&(z===null?Z=n.TEXTURE0+Q-1:Z=z);let me=V[Z];me===void 0&&(me={type:void 0,texture:void 0},V[Z]=me),(me.type!==D||me.texture!==ee)&&(z!==Z&&(n.activeTexture(Z),z=Z),n.bindTexture(D,ee||Ie[D]),me.type=D,me.texture=ee)}function O(){let D=V[z];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function on(){try{n.compressedTexImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function gt(){try{n.compressedTexImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function ut(){try{n.texSubImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function ue(){try{n.texSubImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function Ot(){try{n.compressedTexSubImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function He(){try{n.texStorage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function C(){try{n.texStorage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function _(){try{n.texImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function X(){try{n.texImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function oe(D){return u[D]!==void 0?u[D]:n.getParameter(D)}function te(D,ee){u[D]!==ee&&(n.pixelStorei(D,ee),u[D]=ee)}function fe(D){K.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function ve(D){le.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),le.copy(D))}function j(D,ee){let Z=c.get(ee);Z===void 0&&(Z=new WeakMap,c.set(ee,Z));let me=Z.get(D);me===void 0&&(me=n.getUniformBlockIndex(ee,D.name),n.uniformBlockBinding(ee,me,me),Z.set(D,me))}function $(D,ee,Z){let he=c.get(ee).get(D);l[he]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,he,Z),l[he]=Z)}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),A={},u={},z=null,V={},h={},l={},f=new WeakMap,d=[],v=null,g=!1,p=null,x=null,b=null,w=null,E=null,S=null,m=null,y=new Te(0,0,0),P=0,T=!1,B=null,L=null,k=null,I=null,G=null,K.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Oe,bindFramebuffer:Mt,drawBuffers:ie,useProgram:ne,setBlending:ht,setMaterial:rt,setFlipSided:St,setCullFace:$e,setLineWidth:ke,setPolygonOffset:pt,setScissorTest:_t,activeTexture:Zt,bindTexture:ot,unbindTexture:O,compressedTexImage2D:on,compressedTexImage3D:gt,texImage2D:_,texImage3D:X,pixelStorei:te,getParameter:oe,updateUBOMapping:j,uniformBlockBinding:$,texStorage2D:He,texStorage3D:C,texSubImage2D:ut,texSubImage3D:ue,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Ue,scissor:fe,viewport:ve,reset:pe}}function Iw(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,A=new WeakMap,u=new Set,h,f=new WeakMap,d=new Set,v=new FinalizationRegistry(C=>d.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,_){return g?new OffscreenCanvas(C,_):ea("canvas")}function x(C,_,X){let oe=1,te=He(C);if((te.width>X||te.height>X)&&(oe=X/Math.max(te.width,te.height)),oe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let fe=Math.floor(oe*te.width),ve=Math.floor(oe*te.height);h===void 0&&(h=p(fe,ve));let j=_?p(fe,ve):h;return j.width=fe,j.height=ve,j.getContext("2d").drawImage(C,0,0,fe,ve),Ne("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+fe+"x"+ve+")."),j}else return"data"in C&&Ne("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),C;return C}function b(C){return C.generateMipmaps}function w(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(C,_,X,oe,te,fe=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ve;oe&&(ve=e.get("EXT_texture_norm16"),ve||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=_;if(_===n.RED&&(X===n.FLOAT&&(j=n.R32F),X===n.HALF_FLOAT&&(j=n.R16F),X===n.UNSIGNED_BYTE&&(j=n.R8),X===n.UNSIGNED_SHORT&&ve&&(j=ve.R16_EXT),X===n.SHORT&&ve&&(j=ve.R16_SNORM_EXT)),_===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.R8UI),X===n.UNSIGNED_SHORT&&(j=n.R16UI),X===n.UNSIGNED_INT&&(j=n.R32UI),X===n.BYTE&&(j=n.R8I),X===n.SHORT&&(j=n.R16I),X===n.INT&&(j=n.R32I)),_===n.RG&&(X===n.FLOAT&&(j=n.RG32F),X===n.HALF_FLOAT&&(j=n.RG16F),X===n.UNSIGNED_BYTE&&(j=n.RG8),X===n.UNSIGNED_SHORT&&ve&&(j=ve.RG16_EXT),X===n.SHORT&&ve&&(j=ve.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RG8UI),X===n.UNSIGNED_SHORT&&(j=n.RG16UI),X===n.UNSIGNED_INT&&(j=n.RG32UI),X===n.BYTE&&(j=n.RG8I),X===n.SHORT&&(j=n.RG16I),X===n.INT&&(j=n.RG32I)),_===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RGB8UI),X===n.UNSIGNED_SHORT&&(j=n.RGB16UI),X===n.UNSIGNED_INT&&(j=n.RGB32UI),X===n.BYTE&&(j=n.RGB8I),X===n.SHORT&&(j=n.RGB16I),X===n.INT&&(j=n.RGB32I)),_===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),X===n.UNSIGNED_INT&&(j=n.RGBA32UI),X===n.BYTE&&(j=n.RGBA8I),X===n.SHORT&&(j=n.RGBA16I),X===n.INT&&(j=n.RGBA32I)),_===n.RGB&&(X===n.UNSIGNED_SHORT&&ve&&(j=ve.RGB16_EXT),X===n.SHORT&&ve&&(j=ve.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),_===n.RGBA){let $=fe?$o:Ze.getTransfer(te);X===n.FLOAT&&(j=n.RGBA32F),X===n.HALF_FLOAT&&(j=n.RGBA16F),X===n.UNSIGNED_BYTE&&(j=$===ft?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&ve&&(j=ve.RGBA16_EXT),X===n.SHORT&&ve&&(j=ve.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function m(C,_){let X;return C?_===null||_===wi||_===sr?X=n.DEPTH24_STENCIL8:_===Jn?X=n.DEPTH32F_STENCIL8:_===no&&(X=n.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===wi||_===sr?X=n.DEPTH_COMPONENT24:_===Jn?X=n.DEPTH_COMPONENT32F:_===no&&(X=n.DEPTH_COMPONENT16),X}function y(C,_){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==tn&&C.minFilter!==Cn?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function P(C){let _=new WeakRef(C);i.get(C).__ref=_,d.add(_),v.register(C,_,_)}function T(C){let _=i.get(C).__ref;_!==void 0&&(d.delete(_),v.unregister(_))}function B(C){k(C.target)}function L(C){I(C.target)}function k(C){C.removeEventListener("dispose",B),T(C),Q(C),C.isVideoTexture&&A.delete(C),C.isHTMLTexture&&u.delete(C)}function I(C){C.removeEventListener("dispose",L),T(C),q(C)}function G(){for(let C of d){let _=C.deref();_!==void 0&&(_.isRenderTarget===!0?I(_):k(_))}d.clear(),u.clear()}function Q(C){let _=i.get(C);if(_.__webglInit===void 0)return;let X=C.source,oe=f.get(X);if(oe){let te=oe[_.__cacheKey];te.usedTimes--,te.usedTimes===0&&H(C),Object.keys(oe).length===0&&f.delete(X)}i.remove(C)}function H(C){let _=i.get(C);n.deleteTexture(_.__webglTexture);let X=C.source,oe=f.get(X);delete oe[_.__cacheKey],o.memory.textures--}function q(C){let _=i.get(C);_.__depthDisposeCallback&&_.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&k(X),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(_.__webglFramebuffer[te]))for(let fe=0;fe<_.__webglFramebuffer[te].length;fe++)n.deleteFramebuffer(_.__webglFramebuffer[te][fe]);else n.deleteFramebuffer(_.__webglFramebuffer[te]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[te])}else{if(Array.isArray(_.__webglFramebuffer))for(let te=0;te<_.__webglFramebuffer.length;te++)n.deleteFramebuffer(_.__webglFramebuffer[te]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let te=0;te<_.__webglColorRenderbuffer.length;te++)_.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[te]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let oe=C.textures;for(let te=0,fe=oe.length;te<fe;te++){let ve=i.get(oe[te]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),o.memory.textures--),i.remove(oe[te])}i.remove(C)}let U=0;function z(){U=0}function V(){return U}function re(C){U=C}function Ee(){let C=U;return C>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,C}function K(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.mipmapsAutoUpdate),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function le(C,_){let X=i.get(C);if(C.isVideoTexture&&Ot(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let oe=C.image;if(oe===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(X,C,_);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+_)}function ye(C,_){let X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){rt(X,C,_);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+_)}function Ie(C,_){let X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){rt(X,C,_);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+_)}function ce(C,_){let X=i.get(C);if(C.version>0&&X.__version!==C.version){St(X,C,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+_)}let Oe={[Ii]:n.REPEAT,[Ri]:n.CLAMP_TO_EDGE,[nc]:n.MIRRORED_REPEAT},Mt={[tn]:n.NEAREST,[Fp]:n.NEAREST_MIPMAP_NEAREST,[Pa]:n.NEAREST_MIPMAP_LINEAR,[Cn]:n.LINEAR,[Ec]:n.LINEAR_MIPMAP_NEAREST,[qn]:n.LINEAR_MIPMAP_LINEAR},ie={[kp]:n.NEVER,[yu]:n.ALWAYS,[zp]:n.LESS,[vu]:n.LEQUAL,[Hp]:n.EQUAL,[xu]:n.GEQUAL,[Gp]:n.GREATER,[Vp]:n.NOTEQUAL};function ne(C,_){if(_.type===Jn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Cn||_.magFilter===Ec||_.magFilter===Pa||_.magFilter===qn||_.minFilter===Cn||_.minFilter===Ec||_.minFilter===Pa||_.minFilter===qn)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Oe[_.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Oe[_.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Oe[_.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Mt[_.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Mt[_.minFilter]),_.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ie[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===tn||_.minFilter!==Pa&&_.minFilter!==qn||_.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Se(C,_){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",B),P(_));let oe=_.source,te=f.get(oe);te===void 0&&(te={},f.set(oe,te));let fe=K(_);if(fe!==C.__cacheKey){te[fe]===void 0&&(te[fe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),te[fe].usedTimes++;let ve=te[C.__cacheKey];ve!==void 0&&(te[C.__cacheKey].usedTimes--,ve.usedTimes===0&&H(_)),C.__cacheKey=fe,C.__webglTexture=te[fe].texture}return X}function Me(C,_,X){return Math.floor(Math.floor(C/X)/_)}function ht(C,_,X,oe){let fe=C.updateRanges;if(fe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,X,oe,_.data);else{fe.sort((D,ee)=>D.start-ee.start);let ve=0;for(let D=1;D<fe.length;D++){let ee=fe[ve],Z=fe[D],me=ee.start+ee.count,he=Me(Z.start,_.width,4),de=Me(ee.start,_.width,4);Z.start<=me+1&&he===de&&Me(Z.start+Z.count-1,_.width,4)===he?ee.count=Math.max(ee.count,Z.start+Z.count-ee.start):(++ve,fe[ve]=Z)}fe.length=ve+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),$=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let D=0,ee=fe.length;D<ee;D++){let Z=fe[D],me=Math.floor(Z.start/4),he=Math.ceil(Z.count/4),de=me%_.width,Le=Math.floor(me/_.width),qe=he,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(n.TEXTURE_2D,0,de,Le,qe,ae,X,oe,_.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,$),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function rt(C,_,X){let oe=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(oe=n.TEXTURE_3D);let te=Se(C,_),fe=_.source;t.bindTexture(oe,C.__webglTexture,n.TEXTURE0+X);let ve=i.get(fe);if(fe.version!==ve.__version||te===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ae=Ze.getPrimaries(Ze.workingColorSpace),Fe=_.colorSpace===as?null:Ze.getPrimaries(_.colorSpace),Xe=_.colorSpace===as||ae===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let $=x(_.image,!1,s.maxTextureSize);$=Ue(_,$);let pe=r.convert(_.format,_.colorSpace),D=r.convert(_.type),ee=S(_.internalFormat,pe,D,_.normalized,_.colorSpace,_.isVideoTexture);ne(oe,_);let Z,me=_.mipmaps,he=_.isVideoTexture!==!0,de=ve.__version===void 0||te===!0,Le=fe.dataReady,qe=y(_,$);if(_.isDepthTexture)ee=m(_.format===os,_.type),de&&(he?t.texStorage2D(n.TEXTURE_2D,1,ee,$.width,$.height):t.texImage2D(n.TEXTURE_2D,0,ee,$.width,$.height,0,pe,D,null));else if(_.isDataTexture)if(me.length>0){he&&de&&t.texStorage2D(n.TEXTURE_2D,qe,ee,me[0].width,me[0].height);for(let ae=0,Fe=me.length;ae<Fe;ae++)Z=me[ae],he?Le&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,pe,D,Z.data):t.texImage2D(n.TEXTURE_2D,ae,ee,Z.width,Z.height,0,pe,D,Z.data);_.generateMipmaps=!1}else he?(de&&t.texStorage2D(n.TEXTURE_2D,qe,ee,$.width,$.height),Le&&ht(_,$,pe,D)):t.texImage2D(n.TEXTURE_2D,0,ee,$.width,$.height,0,pe,D,$.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){he&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,ee,me[0].width,me[0].height,$.depth);for(let ae=0,Fe=me.length;ae<Fe;ae++)if(Z=me[ae],_.format!==li)if(pe!==null)if(he){if(Le)if(_.layerUpdates.size>0){let Xe=Bu(Z.width,Z.height,_.format,_.type);for(let we of _.layerUpdates){let vt=Z.data.subarray(we*Xe/Z.data.BYTES_PER_ELEMENT,(we+1)*Xe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,we,Z.width,Z.height,1,pe,vt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,$.depth,pe,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,ee,Z.width,Z.height,$.depth,0,Z.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,$.depth,pe,D,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,ee,Z.width,Z.height,$.depth,0,pe,D,Z.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{he&&de&&t.texStorage2D(n.TEXTURE_2D,qe,ee,me[0].width,me[0].height);for(let ae=0,Fe=me.length;ae<Fe;ae++)Z=me[ae],_.format!==li?pe!==null?he?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,pe,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,ee,Z.width,Z.height,0,Z.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Le&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,pe,D,Z.data):t.texImage2D(n.TEXTURE_2D,ae,ee,Z.width,Z.height,0,pe,D,Z.data)}else if(_.isDataArrayTexture)if(he){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,ee,$.width,$.height,$.depth),Le)if(_.layerUpdates.size>0){let ae=Bu($.width,$.height,_.format,_.type);for(let Fe of _.layerUpdates){let Xe=$.data.subarray(Fe*ae/$.data.BYTES_PER_ELEMENT,(Fe+1)*ae/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Fe,$.width,$.height,1,pe,D,Xe)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,pe,D,$.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,$.width,$.height,$.depth,0,pe,D,$.data);else if(_.isData3DTexture)he?(de&&t.texStorage3D(n.TEXTURE_3D,qe,ee,$.width,$.height,$.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,pe,D,$.data)):t.texImage3D(n.TEXTURE_3D,0,ee,$.width,$.height,$.depth,0,pe,D,$.data);else if(_.isFramebufferTexture){if(de)if(he)t.texStorage2D(n.TEXTURE_2D,qe,ee,$.width,$.height);else{let ae=$.width,Fe=$.height;for(let Xe=0;Xe<qe;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,ee,ae,Fe,0,pe,D,null),ae>>=1,Fe>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),$.parentNode!==ae){ae.appendChild($),u.add(_),ae.onpaint=Fe=>{let Xe=Fe.changedElements;for(let we of u)Xe.includes(we.image)&&(we.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,$);else{let Xe=n.RGBA,we=n.RGBA,vt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Xe,we,vt,$)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(he&&de){let ae=He(me[0]);t.texStorage2D(n.TEXTURE_2D,qe,ee,ae.width,ae.height)}for(let ae=0,Fe=me.length;ae<Fe;ae++)Z=me[ae],he?Le&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,pe,D,Z):t.texImage2D(n.TEXTURE_2D,ae,ee,pe,D,Z);_.generateMipmaps=!1}else if(he){if(de){let ae=He($);t.texStorage2D(n.TEXTURE_2D,qe,ee,ae.width,ae.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,D,$)}else t.texImage2D(n.TEXTURE_2D,0,ee,pe,D,$);b(_)&&_.mipmapsAutoUpdate===!0&&w(oe),ve.__version=fe.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function St(C,_,X){if(_.image.length!==6)return;let oe=Se(C,_),te=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+X);let fe=i.get(te);if(te.version!==fe.__version||oe===!0){t.activeTexture(n.TEXTURE0+X);let ve=Ze.getPrimaries(Ze.workingColorSpace),j=_.colorSpace===as?null:Ze.getPrimaries(_.colorSpace),$=_.colorSpace===as||ve===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let pe=_.isCompressedTexture||_.image[0].isCompressedTexture,D=_.image[0]&&_.image[0].isDataTexture,ee=[];for(let we=0;we<6;we++)!pe&&!D?ee[we]=x(_.image[we],!0,s.maxCubemapSize):ee[we]=D?_.image[we].image:_.image[we],ee[we]=Ue(_,ee[we]);let Z=ee[0],me=r.convert(_.format,_.colorSpace),he=r.convert(_.type),de=S(_.internalFormat,me,he,_.normalized,_.colorSpace),Le=_.isVideoTexture!==!0,qe=fe.__version===void 0||oe===!0,ae=te.dataReady,Fe=y(_,Z);ne(n.TEXTURE_CUBE_MAP,_);let Xe;if(_.isDepthTexture){if(de=m(_.format===os,_.type),qe)if(Le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,Z.width,Z.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,de,Z.width,Z.height,0,me,he,null)}else if(pe){Le&&qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,de,Z.width,Z.height);for(let we=0;we<6;we++){Xe=ee[we].mipmaps;for(let vt=0;vt<Xe.length;vt++){let jt=Xe[vt];_.format!==li?me!==null?Le?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt,0,0,jt.width,jt.height,me,jt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt,de,jt.width,jt.height,0,jt.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt,0,0,jt.width,jt.height,me,he,jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt,de,jt.width,jt.height,0,me,he,jt.data)}}}else{if(Xe=_.mipmaps,Le&&qe){Xe.length>0&&Fe++;let we=He(ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,de,we.width,we.height)}for(let we=0;we<6;we++)if(D){Le?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ee[we].width,ee[we].height,me,he,ee[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,de,ee[we].width,ee[we].height,0,me,he,ee[we].data);for(let vt=0;vt<Xe.length;vt++){let xs=Xe[vt].image[we].image;Le?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt+1,0,0,xs.width,xs.height,me,he,xs.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt+1,de,xs.width,xs.height,0,me,he,xs.data)}}else{Le?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,me,he,ee[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,de,me,he,ee[we]);for(let vt=0;vt<Xe.length;vt++){let jt=Xe[vt];Le?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt+1,0,0,me,he,jt.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt+1,de,me,he,jt.image[we])}}}b(_)&&_.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),fe.__version=te.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function $e(C,_,X,oe,te,fe){let ve=r.convert(X.format,X.colorSpace),j=r.convert(X.type),$=S(X.internalFormat,ve,j,X.normalized,X.colorSpace),pe=i.get(_),D=i.get(X);if(D.__renderTarget=_,!pe.__hasExternalTextures){let ee=Math.max(1,_.width>>fe),Z=Math.max(1,_.height>>fe);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,fe,$,ee,Z,_.depth,0,ve,j,null):t.texImage2D(te,fe,$,ee,Z,0,ve,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ue(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,te,D.__webglTexture,0,ut(_)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,te,D.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(C,_,X){if(n.bindRenderbuffer(n.RENDERBUFFER,C),_.depthBuffer){let oe=_.depthTexture,te=oe&&oe.isDepthTexture?oe.type:null,fe=m(_.stencilBuffer,te),ve=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ue(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut(_),fe,_.width,_.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut(_),fe,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,fe,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,C)}else{let oe=_.textures;for(let te=0;te<oe.length;te++){let fe=oe[te],ve=r.convert(fe.format,fe.colorSpace),j=r.convert(fe.type),$=S(fe.internalFormat,ve,j,fe.normalized,fe.colorSpace);ue(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut(_),$,_.width,_.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut(_),$,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,$,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pt(C,_,X){let oe=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(_.depthTexture);te.__renderTarget=_;let fe=oe?_.depthTexture.image[0]:_.depthTexture.image;(!te.__webglTexture||fe.width!==_.width||fe.height!==_.height)&&(fe.width=_.width,fe.height=_.height,_.depthTexture.needsUpdate=!0),oe?ce(_.depthTexture,0):le(_.depthTexture,0);let ve=te.__webglTexture,j=ut(_),$=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,pe=_.depthTexture.format===os?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===$i)ue(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,$,ve,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,pe,$,ve,0);else if(_.depthTexture.format===os)ue(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,$,ve,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,pe,$,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _t(C){let _=i.get(C),X=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let oe=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),oe){let te=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,oe.removeEventListener("dispose",te)};oe.addEventListener("dispose",te),_.__depthDisposeCallback=te}_.__boundDepthTexture=oe}if(C.depthTexture&&!_.__autoAllocateDepthBuffer)if(X)for(let oe=0;oe<6;oe++)pt(_.__webglFramebuffer[oe],C,oe);else C.texture.mipmaps.length>0?pt(_.__webglFramebuffer[0],C,0):pt(_.__webglFramebuffer,C,0);else if(X){_.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[oe]),_.__webglDepthbuffer[oe]===void 0)_.__webglDepthbuffer[oe]=n.createRenderbuffer(),ke(_.__webglDepthbuffer[oe],C,!1);else{let te=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=_.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,fe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),ke(_.__webglDepthbuffer,C,!1);else{let te=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,fe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Zt(C,_,X){let oe=i.get(C);_!==void 0&&$e(oe.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&_t(C)}function ot(C){let _=C.texture,X=i.get(C),oe=i.get(_);C.addEventListener("dispose",L),P(C);let te=C.textures,fe=C.isWebGLCubeRenderTarget===!0,ve=te.length>1;if(ve||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=_.version,o.memory.textures++),fe){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(_.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let $=0;$<_.mipmaps.length;$++)X.__webglFramebuffer[j][$]=n.createFramebuffer()}else X.__webglFramebuffer[j]=n.createFramebuffer()}else{if(_.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<_.mipmaps.length;j++)X.__webglFramebuffer[j]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(ve)for(let j=0,$=te.length;j<$;j++){let pe=i.get(te[j]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&ue(C)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<te.length;j++){let $=te[j];X.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let pe=r.convert($.format,$.colorSpace),D=r.convert($.type),ee=S($.internalFormat,pe,D,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),Z=ut(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,ee,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,X.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),ne(n.TEXTURE_CUBE_MAP,_);for(let j=0;j<6;j++)if(_.mipmaps.length>0)for(let $=0;$<_.mipmaps.length;$++)$e(X.__webglFramebuffer[j][$],C,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,$);else $e(X.__webglFramebuffer[j],C,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(_)?w(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let j=0,$=te.length;j<$;j++){let pe=te[j],D=i.get(pe),ee=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,D.__webglTexture),ne(ee,pe),$e(X.__webglFramebuffer,C,pe,n.COLOR_ATTACHMENT0+j,ee,0),b(pe)&&w(ee)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,oe.__webglTexture),ne(j,_),_.mipmaps.length>0)for(let $=0;$<_.mipmaps.length;$++)$e(X.__webglFramebuffer[$],C,_,n.COLOR_ATTACHMENT0,j,$);else $e(X.__webglFramebuffer,C,_,n.COLOR_ATTACHMENT0,j,0);b(_)?w(j):_.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&_t(C)}function O(C){let _=C.textures;for(let X=0,oe=_.length;X<oe;X++){let te=_[X];if(b(te)&&te.mipmapsAutoUpdate===!0){let fe=E(C),ve=i.get(te).__webglTexture;t.bindTexture(fe,ve),w(fe),t.unbindTexture()}}}let on=[];function gt(C){if(C.samples>0){if(ue(C)===!1){let _=C.textures,X=C.width,oe=C.height,te=n.COLOR_BUFFER_BIT,fe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(C),j=_.length>1;if(j)for(let pe=0;pe<_.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let pe=0;pe<_.length;pe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[pe]);let D=i.get(_[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,X,oe,0,0,X,oe,te,n.NEAREST),l===!0&&(on.length=0,on.push(n.COLOR_ATTACHMENT0+pe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&on.push(fe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,on))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let pe=0;pe<_.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,ve.__webglColorRenderbuffer[pe]);let D=i.get(_[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let _=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function ut(C){return Math.min(s.maxSamples,C.samples)}function ue(C){let _=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ot(C){let _=o.render.frame;A.get(C)!==_&&(A.set(C,_),C.update())}function Ue(C,_){let X=C.colorSpace,oe=C.format,te=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==jo&&X!==as&&(Ze.getTransfer(X)===ft?(oe!==li||te!==On)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",X)),_}function He(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ee,this.resetTextureUnits=z,this.getTextureUnits=V,this.setTextureUnits=re,this.setTexture2D=le,this.setTexture2DArray=ye,this.setTexture3D=Ie,this.setTextureCube=ce,this.rebindTextures=Zt,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=$e,this.useMultisampledRTT=ue,this.dispose=G}function Dw(n,e){function t(i,s=as){let r,o=Ze.getTransfer(s);if(i===On)return n.UNSIGNED_BYTE;if(i===Cc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===du)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===uu)return n.BYTE;if(i===fu)return n.SHORT;if(i===no)return n.UNSIGNED_SHORT;if(i===Tc)return n.INT;if(i===wi)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===Yt)return n.HALF_FLOAT;if(i===mu)return n.ALPHA;if(i===gu)return n.RGB;if(i===li)return n.RGBA;if(i===$i)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===Bc)return n.RED;if(i===Rc)return n.RED_INTEGER;if(i===Ds)return n.RG;if(i===Ic)return n.RG_INTEGER;if(i===Dc)return n.RGBA_INTEGER;if(i===Ba||i===Ra||i===Ia||i===Da)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lc||i===Fc||i===Uc||i===Nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oc||i===kc||i===zc||i===Hc||i===Gc||i===La||i===Vc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oc||i===kc)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hc)return r.COMPRESSED_R11_EAC;if(i===Gc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===La)return r.COMPRESSED_RG11_EAC;if(i===Vc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qc||i===Wc||i===Xc||i===Yc||i===qc||i===Jc||i===Kc||i===Zc||i===jc||i===$c||i===eA||i===tA||i===nA||i===iA)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Qc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$c)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===eA)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tA)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nA)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===iA)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sA||i===rA||i===oA)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===sA)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rA)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oA)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===aA||i===lA||i===Fa||i===cA)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===aA)return r.COMPRESSED_RED_RGTC1_EXT;if(i===lA)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cA)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function Nw(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Tu(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,b,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),A(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,w)):p.isMeshMatcapMaterial?(r(g,p),d(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,x,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===nn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===nn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),b=x.envMap,w=x.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(Uw.makeRotationFromEuler(w)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Pm),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function A(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ow(n,e,t,i){let s={},r={};function o(x,b){let w=b.program;i.uniformBlockBinding(x,w,s[x.id])}function a(x,b){let w=s[x.id];w===void 0&&(d(x),w=l(x),s[x.id]=w,x.addEventListener("dispose",g));let E=b.program;i.updateUBOMapping(x,E);let S=e.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){let b=n.createBuffer(),w=x.__size,E=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,w,E),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(x){let b=s[x.id],w=x.uniforms,E=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,m=w.length;S<m;S++){let y=w[S];if(Array.isArray(y))for(let P=0,T=y.length;P<T;P++)A(y[P],S,P,E);else A(y,S,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function A(x,b,w,E){if(h(x,b,w,E)===!0){let S=x.__offset,m=x.value;if(Array.isArray(m)){let y=0;for(let P=0;P<m.length;P++){let T=m[P],B=v(T,!0);u(T,x.__data,y),y+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,x.__data)}}function u(x,b,w){typeof x=="number"||typeof x=="boolean"?b[w]=x:x.isMatrix3?(b[w]=x.elements[0],b[w+1]=x.elements[1],b[w+2]=x.elements[2],b[w+3]=0,b[w+4]=x.elements[3],b[w+5]=x.elements[4],b[w+6]=x.elements[5],b[w+7]=0,b[w+8]=x.elements[6],b[w+9]=x.elements[7],b[w+10]=x.elements[8],b[w+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-w),w):x.toArray(b,w)}function h(x,b,w,E){let S=x.value,m=b+"_"+w;if(Array.isArray(S)){E[m]===void 0&&(E[m]=[]);let y=E[m],P=!1;for(let T=0;T<S.length;T++)f(S[T],y,T)===!0&&(P=!0);return P}return f(S,E,m)}function f(x,b,w){if(b[w]===void 0)return typeof x=="number"||typeof x=="boolean"?b[w]=x:ArrayBuffer.isView(x)?b[w]=x.slice():b[w]=x.clone(),!0;{let E=b[w];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return b[w]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function d(x){let b=x.uniforms,w=0,E=16;for(let m=0,y=b.length;m<y;m++){let P=Array.isArray(b[m])?b[m]:[b[m]];for(let T=0,B=P.length;T<B;T++){let L=P[T],k=Array.isArray(L.value)?L.value:[L.value],I=Array.isArray(b[m])||Array.isArray(L.value),G=w;for(let H=0,q=k.length;H<q;H++){let U=k[H],z=v(U,I),V=w%E,re=V%z.boundary,Ee=V+re;w+=re,Ee!==0&&E-Ee<z.storage&&(w+=E-Ee),H===0&&(G=w),w+=z.storage}let Q=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new Q((w-G)/Float32Array.BYTES_PER_ELEMENT),L.__offset=G}}let S=w%E;return S>0&&(w+=E-S),x.__size=w,x.__cache={},this}function v(x,b){let w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=16,w.storage=48):x.isMatrix4?(w.boundary=16,w.storage=64):x.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(w.boundary=16,w.storage=x.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(x){let b=x.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:p}}function zw(){return Ni===null&&(Ni=new Kr(kw,16,16,Ds,Yt),Ni.name="DFG_LUT",Ni.minFilter=Cn,Ni.magFilter=Cn,Ni.wrapS=Ri,Ni.wrapT=Ri,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var ix,sx,rx,ox,ax,lx,cx,Ax,hx,ux,fx,dx,px,mx,gx,vx,xx,yx,_x,wx,Mx,bx,Sx,Ex,Tx,Cx,Px,Bx,Rx,Ix,Dx,Lx,Fx,Ux,Nx,Ox,kx,zx,Hx,Gx,Vx,Qx,Wx,Xx,Yx,qx,Jx,Kx,Zx,jx,$x,e1,t1,n1,i1,s1,r1,o1,a1,l1,c1,A1,h1,u1,f1,d1,p1,m1,g1,v1,x1,y1,_1,w1,M1,b1,S1,E1,T1,C1,P1,B1,R1,I1,D1,L1,F1,U1,N1,O1,k1,z1,H1,G1,V1,Q1,W1,X1,Y1,q1,J1,K1,Z1,j1,$1,ey,ty,ny,iy,sy,ry,oy,ay,ly,cy,Ay,hy,uy,fy,dy,py,my,gy,vy,xy,yy,_y,wy,My,by,Sy,Ey,Ty,Cy,Py,By,Ry,Iy,Dy,Ly,Fy,Je,_e,Oi,uA,Uy,ym,Oa,jp,Gy,Vy,_m,wm,Qy,Wy,Xy,ro,i_,Mm,bm,Sm,Em,Tm,Cm,nm,im,sm,rm,om,ku,zu,Hu,Nu,so,X_,Y_,cm,Z_,fA,iw,rw,aw,cw,hw,dw,Vu,Qu,ww,Ew,Tw,Cw,Pw,vm,Ua,Ou,Lw,Fw,Wu,Xu,Uw,Pm,kw,Ni,dA,wn=ct(()=>{Uu();Uu();ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sx=`#ifdef USE_ALPHAHASH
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
#endif`,rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ax=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cx=`#ifdef USE_AOMAP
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
#endif`,Ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hx=`#ifdef USE_BATCHING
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
#endif`,ux=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mx=`#ifdef USE_IRIDESCENCE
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
#endif`,gx=`#ifdef USE_BUMPMAP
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ex=`#define PI 3.141592653589793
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
} // validated`,Tx=`vec3 transformedNormal = objectNormal;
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
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vx=`#ifdef USE_GRADIENTMAP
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
}`,Qx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$x=`PhysicalMaterial material;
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
#endif`,e1=`uniform sampler2D dfgLUT;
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
}`,t1=`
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
#endif`,n1=`#if defined( RE_IndirectDiffuse )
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
#endif`,i1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,r1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u1=`#if defined( USE_POINTS_UV )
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
#endif`,f1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m1=`#if defined( USE_MORPHCOLORS )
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
#endif`,g1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v1=`#ifdef USE_MORPHTARGETS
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
#endif`,x1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,S1=`#ifdef USE_NORMALMAP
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
#endif`,E1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H1=`float getShadowMask() {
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
}`,G1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V1=`#ifdef USE_SKINNING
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
#endif`,Q1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W1=`#ifdef USE_SKINNING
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
#endif`,X1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K1=`#ifdef USE_TRANSMISSION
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
#endif`,Z1=`#ifdef USE_TRANSMISSION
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
#endif`,j1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ty=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iy=`uniform sampler2D t2D;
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ry=`uniform float backgroundBlurriness;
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ly=`#include <common>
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
}`,cy=`#if DEPTH_PACKING == 3200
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
}`,Ay=`#define DISTANCE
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
}`,hy=`#define DISTANCE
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`uniform float scale;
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#include <common>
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
}`,gy=`uniform vec3 diffuse;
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
}`,vy=`#define LAMBERT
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
}`,xy=`#define LAMBERT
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
}`,yy=`#define MATCAP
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
}`,_y=`#define MATCAP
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
}`,wy=`#define NORMAL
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
}`,My=`#define NORMAL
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
}`,by=`#define PHONG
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
}`,Sy=`#define PHONG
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
}`,Ey=`#define STANDARD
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
}`,Ty=`#define STANDARD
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
}`,Cy=`#define TOON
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
}`,Py=`#define TOON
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
}`,By=`uniform float size;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Iy=`#include <common>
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
}`,Dy=`uniform vec3 color;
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
}`,Ly=`uniform float rotation;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:ix,alphahash_pars_fragment:sx,alphamap_fragment:rx,alphamap_pars_fragment:ox,alphatest_fragment:ax,alphatest_pars_fragment:lx,aomap_fragment:cx,aomap_pars_fragment:Ax,batching_pars_vertex:hx,batching_vertex:ux,begin_vertex:fx,beginnormal_vertex:dx,bsdfs:px,iridescence_fragment:mx,bumpmap_pars_fragment:gx,clipping_planes_fragment:vx,clipping_planes_pars_fragment:xx,clipping_planes_pars_vertex:yx,clipping_planes_vertex:_x,color_fragment:wx,color_pars_fragment:Mx,color_pars_vertex:bx,color_vertex:Sx,common:Ex,defaultnormal_vertex:Tx,displacementmap_pars_vertex:Cx,displacementmap_vertex:Px,emissivemap_fragment:Bx,emissivemap_pars_fragment:Rx,colorspace_fragment:Ix,colorspace_pars_fragment:Dx,envmap_fragment:Lx,envmap_common_pars_fragment:Fx,envmap_pars_fragment:Ux,envmap_pars_vertex:Nx,envmap_physical_pars_fragment:qx,envmap_vertex:Ox,fog_vertex:kx,fog_pars_vertex:zx,fog_fragment:Hx,fog_pars_fragment:Gx,gradientmap_pars_fragment:Vx,lightmap_pars_fragment:Qx,lights_lambert_fragment:Wx,lights_lambert_pars_fragment:Xx,lights_pars_begin:Yx,lights_toon_fragment:Jx,lights_toon_pars_fragment:Kx,lights_phong_fragment:Zx,lights_phong_pars_fragment:jx,lights_physical_fragment:$x,lights_physical_pars_fragment:e1,lights_fragment_begin:t1,lights_fragment_maps:n1,lights_fragment_end:i1,lightprobes_pars_fragment:s1,logdepthbuf_fragment:r1,logdepthbuf_pars_fragment:o1,logdepthbuf_pars_vertex:a1,logdepthbuf_vertex:l1,map_fragment:c1,map_pars_fragment:A1,map_particle_fragment:h1,map_particle_pars_fragment:u1,metalnessmap_fragment:f1,metalnessmap_pars_fragment:d1,morphinstance_vertex:p1,morphcolor_vertex:m1,morphnormal_vertex:g1,morphtarget_pars_vertex:v1,morphtarget_vertex:x1,normal_fragment_begin:y1,normal_fragment_maps:_1,normal_pars_fragment:w1,normal_pars_vertex:M1,normal_vertex:b1,normalmap_pars_fragment:S1,clearcoat_normal_fragment_begin:E1,clearcoat_normal_fragment_maps:T1,clearcoat_pars_fragment:C1,iridescence_pars_fragment:P1,opaque_fragment:B1,packing:R1,premultiplied_alpha_fragment:I1,project_vertex:D1,dithering_fragment:L1,dithering_pars_fragment:F1,roughnessmap_fragment:U1,roughnessmap_pars_fragment:N1,shadowmap_pars_fragment:O1,shadowmap_pars_vertex:k1,shadowmap_vertex:z1,shadowmask_pars_fragment:H1,skinbase_vertex:G1,skinning_pars_vertex:V1,skinning_vertex:Q1,skinnormal_vertex:W1,specularmap_fragment:X1,specularmap_pars_fragment:Y1,tonemapping_fragment:q1,tonemapping_pars_fragment:J1,transmission_fragment:K1,transmission_pars_fragment:Z1,uv_pars_fragment:j1,uv_pars_vertex:$1,uv_vertex:ey,worldpos_vertex:ty,background_vert:ny,background_frag:iy,backgroundCube_vert:sy,backgroundCube_frag:ry,cube_vert:oy,cube_frag:ay,depth_vert:ly,depth_frag:cy,distance_vert:Ay,distance_frag:hy,equirect_vert:uy,equirect_frag:fy,linedashed_vert:dy,linedashed_frag:py,meshbasic_vert:my,meshbasic_frag:gy,meshlambert_vert:vy,meshlambert_frag:xy,meshmatcap_vert:yy,meshmatcap_frag:_y,meshnormal_vert:wy,meshnormal_frag:My,meshphong_vert:by,meshphong_frag:Sy,meshphysical_vert:Ey,meshphysical_frag:Ty,meshtoon_vert:Cy,meshtoon_frag:Py,points_vert:By,points_frag:Ry,shadow_vert:Iy,shadow_frag:Dy,sprite_vert:Ly,sprite_frag:Fy},_e={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Oi={basic:{uniforms:_n([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:_n([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:_n([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:_n([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:_n([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Te(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:_n([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:_n([_e.points,_e.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:_n([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:_n([_e.common,_e.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:_n([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:_n([_e.sprite,_e.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:_n([_e.common,_e.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:_n([_e.lights,_e.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Oi.physical={uniforms:_n([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};uA={r:0,b:0,g:0},Uy=new Ge,ym=new Ve;ym.set(-1,0,0,0,1,0,0,0,1);Oa=class extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ha(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bn(5,5,5),r=new Ct({name:"CubemapFromEquirect",uniforms:rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:ss});r.uniforms.tEquirect.value=t;let o=new We(s,r),a=t.minFilter;return t.minFilter===qn&&(t.minFilter=Cn),new jr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},jp=256,Gy=3,Vy=20,_m=256,wm=16,Qy=3,Wy=new F,Xy=new Te,ro=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new jr(1,10,null),this._boxMesh=new We(new Bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Wy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),A=this._getSourceTarget(!0);t>0&&(A.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Xy));let g=new jr(i,s,A);return g.position.copy(a),g.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=d,e.background=v,t>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jp,bu(e))}_fromTexture(e,t){e.mapping===ir||e.mapping===to?this._setSize(e.image.length===0?jp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=$p(e,!1,!1),i=Math.log2(e)-Gy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$p(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ir||e.mapping===to?(this._cubemapMaterial===null&&(this._cubemapMaterial=tm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=em()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Yy(),this._integrationMaterial=qy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/wm);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Qy)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(_m*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Jy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};i_={[Ma]:"LINEAR_TONE_MAPPING",[ba]:"REINHARD_TONE_MAPPING",[Sa]:"CINEON_TONE_MAPPING",[Ea]:"ACES_FILMIC_TONE_MAPPING",[Ca]:"AGX_TONE_MAPPING",[nr]:"NEUTRAL_TONE_MAPPING",[Ta]:"CUSTOM_TONE_MAPPING"};Mm=new ln,bm=new es(1,1),Sm=new ua(1),Em=new na,Tm=new oc,Cm=new ha,nm=[],im=[],sm=new Float32Array(16),rm=new Float32Array(9),om=new Float32Array(4);ku=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=b_(t.type)}},zu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Q_(t.type)}},Hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Nu=/(\w+)(\])?(\[|\.)?/g;so=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);W_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};X_=37297,Y_=0;cm=new Ve;Z_={[Ma]:"Linear",[ba]:"Reinhard",[Sa]:"Cineon",[Ea]:"ACESFilmic",[Ca]:"AgX",[nr]:"Neutral",[Ta]:"Custom"};fA=new F;iw=/^[ \t]*#include +<([\w\d./]+)>/gm;rw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;aw={[er]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};cw={[to]:"ENVMAP_MODE_REFRACTION"};hw={[wa]:"ENVMAP_BLENDING_MULTIPLY",[Ip]:"ENVMAP_BLENDING_MIX",[Dp]:"ENVMAP_BLENDING_ADD"};dw=0,Vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Qu(e),t.set(e,i)),i}},Qu=class{constructor(e){this.id=dw++,this.code=e,this.usedTimes=0}};ww=0;Ew=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tw=`uniform sampler2D shadow_pass;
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
}`,Cw=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Pw=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],vm=new Ge,Ua=new F,Ou=new F;Lw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fw=`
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

}`,Wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new fa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ct({vertexShader:Lw,fragmentShader:Fw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xu=class extends Di{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,A=null,u=null,h=null,f=null,d=null,v=typeof XRWebGLBinding<"u",g=new Wu,p={},x=t.getContextAttributes(),b=null,w=null,E=[],S=[],m=new Pe,y=null,P=null,T=new Tn;T.viewport=new xt;let B=new Tn;B.viewport=new xt;let L=[T,B],k=new wc,I=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let le=E[K];return le===void 0&&(le=new Xr,E[K]=le),le.getTargetRaySpace()},this.getControllerGrip=function(K){let le=E[K];return le===void 0&&(le=new Xr,E[K]=le),le.getGripSpace()},this.getHand=function(K){let le=E[K];return le===void 0&&(le=new Xr,E[K]=le),le.getHandSpace()};function Q(K){let le=S.indexOf(K.inputSource);if(le===-1)return;let ye=E[le];ye!==void 0&&(ye.update(K.inputSource,K.frame,c||o),ye.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",q);for(let K=0;K<E.length;K++){let le=S[K];le!==null&&(S[K]=null,E[K].disconnect(le))}I=null,G=null,g.reset();for(let K in p)delete p[K];if(e.setRenderTarget(b),f=null,h=null,u=null,s=null,w=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(m.width,m.height,!1),P!==null){let K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",H),s.addEventListener("inputsourceschange",q),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(m),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ie=null,ce=null;x.depth&&(ce=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=x.stencil?os:$i,Ie=x.stencil?sr:wi);let Oe={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Oe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new Ft(h.textureWidth,h.textureHeight,{format:li,type:On,depthTexture:new es(h.textureWidth,h.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ye={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Ft(f.framebufferWidth,f.framebufferHeight,{format:li,type:On,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ee.setContext(s),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(K){for(let le=0;le<K.removed.length;le++){let ye=K.removed[le],Ie=S.indexOf(ye);Ie>=0&&(S[Ie]=null,E[Ie].disconnect(ye))}for(let le=0;le<K.added.length;le++){let ye=K.added[le],Ie=S.indexOf(ye);if(Ie===-1){for(let Oe=0;Oe<E.length;Oe++)if(Oe>=S.length){S.push(ye),Ie=Oe;break}else if(S[Oe]===null){S[Oe]=ye,Ie=Oe;break}if(Ie===-1)break}let ce=E[Ie];ce&&ce.connect(ye)}}function U(K,le){le===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(le.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let le=K.near,ye=K.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(ye=g.depthFar)),k.near=B.near=T.near=le,k.far=B.far=T.far=ye,(I!==k.near||G!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),I=k.near,G=k.far),k.layers.mask=K.layers.mask|6,T.layers.mask=k.layers.mask&-5,B.layers.mask=k.layers.mask&-3;let Ie=K.parent,ce=k.cameras;U(k,Ie);for(let Oe=0;Oe<ce.length;Oe++)U(ce[Oe],Ie);k.projectionMatrix.copy(T.projectionMatrix),k.projectionMatrixInverse.copy(T.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),z(K,k,Ie)};function z(K,le,ye){ye===null?K.matrix.copy(le.matrixWorld):(K.matrix.copy(ye.matrixWorld),K.matrix.invert(),K.matrix.multiply(le.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(le.projectionMatrix),K.projectionMatrixInverse.copy(le.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Qr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(K){return p[K]};let V=null;function re(K,le){if(A=le.getViewerPose(c||o),d=le,A!==null){let ye=A.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let Ie=!1;ye.length!==k.cameras.length&&(k.cameras.length=0,Ie=!0);for(let ie=0;ie<ye.length;ie++){let ne=ye[ie],Se=null;if(f!==null)Se=f.getViewport(ne);else{let ht=u.getViewSubImage(h,ne);Se=ht.viewport,ie===0&&(e.setRenderTargetTextures(w,ht.colorTexture,ht.depthStencilTexture),e.setRenderTarget(w))}let Me=L[ie];Me===void 0&&(Me=new Tn,Me.layers.enable(ie),Me.viewport=new xt,L[ie]=Me),Me.matrix.fromArray(ne.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(ne.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(Se.x,Se.y,Se.width,Se.height),ie===0&&(k.matrix.copy(Me.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ie===!0&&k.cameras.push(Me)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let ie=u.getDepthInformation(ye[0]);ie&&ie.isValid&&ie.texture&&g.init(ie,s.renderState)}if(ce&&ce.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let ie=0;ie<ye.length;ie++){let ne=ye[ie].camera;if(ne){let Se=p[ne];Se||(Se=new fa,p[ne]=Se);let Me=u.getCameraImage(ne);Se.sourceTexture=Me}}}}for(let ye=0;ye<E.length;ye++){let Ie=S[ye],ce=E[ye];Ie!==null&&ce!==void 0&&ce.update(Ie,le,c||o)}V&&V(K,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),d=null}let Ee=new xm;Ee.setAnimationLoop(re),this.setAnimationLoop=function(K){V=K},this.dispose=function(){}}},Uw=new Ge,Pm=new Ve;Pm.set(-1,0,0,0,1,0,0,0,1);kw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;dA=class{constructor(e={}){let{canvas:t=Qp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=On}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let v=f,g=new Set([Dc,Ic,Rc]),p=new Set([On,wi,no,sr,Cc,Pc]),x=new Uint32Array(4),b=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},E=null,S=null,m=[],y=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,B=!1,L=null,k=null,I=null,G=null;this._outputColorSpace=Vt;let Q=0,H=0,q=null,U=-1,z=null,V=new xt,re=new xt,Ee=null,K=new Te(0),le=0,ye=t.width,Ie=t.height,ce=1,Oe=null,Mt=null,ie=new xt(0,0,ye,Ie),ne=new xt(0,0,ye,Ie),Se=!1,Me=new Ts,ht=new ac,rt=!1,St=!1,$e=new Ge,ke=new F,pt=new xt,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function ot(){return q===null?ce:1}let O=i;function on(M,N){return t.getContext(M,N)}let gt,ut,ue,Ot,Ue,He,C,_,X,oe,te,fe,ve,j,$,pe,D,ee,Z,me,he,de,Le;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:A,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",we,!1),O===null){let N="webgl2";if(O=on(N,M),O===null)throw on(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(M){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),ze("WebGLRenderer: "+M.message),M}function qe(){gt=new Zy(O),gt.init(),he=new Dw(O,gt),ut=new zy(O,gt,e,he),ue=new Rw(O,gt),ut.reversedDepthBuffer&&h&&ue.buffers.depth.setReversed(!0),k=O.createFramebuffer(),I=O.createFramebuffer(),G=O.createFramebuffer(),Ot=new e_(O),Ue=new gw,He=new Iw(O,gt,ue,Ue,ut,he,Ot),C=new Ky(T),_=new nx(O),de=new Oy(O,_),X=new jy(O,_,Ot,de),oe=new n_(O,X,_,de,Ot),ee=new t_(O,ut,He),$=new Hy(Ue),te=new mw(T,C,gt,ut,de,$),fe=new Nw(T,Ue),ve=new xw,j=new Sw(gt),D=new Ny(T,C,ue,oe,d,l),pe=new Bw(T,oe,ut),Le=new Ow(O,Ot,ut,ue),Z=new ky(O,gt,Ot),me=new $y(O,gt,Ot),Ot.programs=te.programs,T.capabilities=ut,T.extensions=gt,T.properties=Ue,T.renderLists=ve,T.shadowMap=pe,T.state=ue,T.info=Ot}v!==On&&(P=new s_(v,t.width,t.height,a,s,r));let ae=new Xu(T,O);this.xr=ae,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let M=gt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=gt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(M){M!==void 0&&(ce=M,this.setSize(ye,Ie,!1))},this.getSize=function(M){return M.set(ye,Ie)},this.setSize=function(M,N,J=!0){if(ae.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=M,Ie=N,t.width=Math.floor(M*ce),t.height=Math.floor(N*ce),J===!0&&(t.style.width=M+"px",t.style.height=N+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(ye*ce,Ie*ce).floor()},this.setDrawingBufferSize=function(M,N,J){ye=M,Ie=N,ce=J,t.width=Math.floor(M*J),t.height=Math.floor(N*J),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(v===On){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(V)},this.getViewport=function(M){return M.copy(ie)},this.setViewport=function(M,N,J,W){M.isVector4?ie.set(M.x,M.y,M.z,M.w):ie.set(M,N,J,W),ue.viewport(V.copy(ie).multiplyScalar(ot()).round())},this.getScissor=function(M){return M.copy(ne)},this.setScissor=function(M,N,J,W){M.isVector4?ne.set(M.x,M.y,M.z,M.w):ne.set(M,N,J,W),ue.scissor(re.copy(ne).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(M){ue.setScissorTest(Se=M)},this.setOpaqueSort=function(M){Oe=M},this.setTransparentSort=function(M){Mt=M},this.getClearColor=function(M){return M.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,J=!0){let W=0;if(M){let Y=!1;if(q!==null){let xe=q.texture.format;Y=g.has(xe)}if(Y){let xe=q.texture.type,Ce=p.has(xe),ge=D.getClearColor(),be=D.getClearAlpha(),De=ge.r,Qe=ge.g,et=ge.b;Ce?(x[0]=De,x[1]=Qe,x[2]=et,x[3]=be,O.clearBufferuiv(O.COLOR,0,x)):(b[0]=De,b[1]=Qe,b[2]=et,b[3]=be,O.clearBufferiv(O.COLOR,0,b))}else W|=O.COLOR_BUFFER_BIT}N&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),L=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),D.dispose(),ve.dispose(),j.dispose(),He.dispose(),Ue.dispose(),C.dispose(),oe.dispose(),X.dispose(),de.dispose(),Le.dispose(),te.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",xd),ae.removeEventListener("sessionend",yd),Qs.stop()};function Fe(M){M.preventDefault(),ta("WebGLRenderer: Context Lost."),B=!0}function Xe(){ta("WebGLRenderer: Context Restored."),B=!1;let M=Ot.autoReset,N=pe.enabled,J=pe.autoUpdate,W=pe.needsUpdate,Y=pe.type;qe(),Ot.autoReset=M,pe.enabled=N,pe.autoUpdate=J,pe.needsUpdate=W,pe.type=Y}function we(M){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function vt(M){let N=M.target;N.removeEventListener("dispose",vt),jt(N)}function jt(M){xs(M),Ue.remove(M)}function xs(M){let N=Ue.get(M).programs;N!==void 0&&(N.forEach(function(J){te.releaseProgram(J)}),M.isShaderMaterial&&te.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,J,W,Y,xe){N===null&&(N=_t);let Ce=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ge=qg(M,N,J,W,Y);ue.setMaterial(W,Ce);let be=J.index,De=1;if(W.wireframe===!0){if(be=X.getWireframeAttribute(J),be===void 0)return;De=2}let Qe=J.drawRange,et=J.attributes.position,Be=Qe.start*De,tt=(Qe.start+Qe.count)*De;xe!==null&&(Be=Math.max(Be,xe.start*De),tt=Math.min(tt,(xe.start+xe.count)*De)),be!==null?(Be=Math.max(Be,0),tt=Math.min(tt,be.count)):et!=null&&(Be=Math.max(Be,0),tt=Math.min(tt,et.count));let Ht=tt-Be;if(Ht<0||Ht===1/0)return;de.setup(Y,W,ge,J,be);let Et,bt=Z;if(be!==null&&(Et=_.get(be),bt=me,bt.setIndex(Et)),Y.isMesh)W.wireframe===!0?(ue.setLineWidth(W.wireframeLinewidth*ot()),bt.setMode(O.LINES)):bt.setMode(O.TRIANGLES);else if(Y.isLine){let gn=W.linewidth;gn===void 0&&(gn=1),ue.setLineWidth(gn*ot()),Y.isLineSegments?bt.setMode(O.LINES):Y.isLineLoop?bt.setMode(O.LINE_LOOP):bt.setMode(O.LINE_STRIP)}else Y.isPoints?bt.setMode(O.POINTS):Y.isSprite&&bt.setMode(O.TRIANGLES);if(Y.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))bt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let gn=Y._multiDrawStarts,Re=Y._multiDrawCounts,Sn=Y._multiDrawCount,mt=be?_.get(be).bytesPerElement:1,Ws=Ue.get(W).currentProgram.getUniforms();for(let vn=0;vn<Sn;vn++)Ws.setValue(O,"_gl_DrawID",vn),bt.render(gn[vn]/mt,Re[vn])}else if(Y.isInstancedMesh)bt.renderInstances(Be,Ht,Y.count);else if(J.isInstancedBufferGeometry){let gn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Re=Math.min(J.instanceCount,gn);bt.renderInstances(Be,Ht,Re)}else bt.render(Be,Ht)};function vd(M,N,J,W){L!==null&&M.isNodeMaterial&&L.setObject(W,M),rt===!0&&$.setState(M,J,!1),M.transparent===!0&&M.side===Qt&&M.forceSinglePass===!1?(M.side=nn,M.needsUpdate=!0,No(M,N,W),M.side=Fi,M.needsUpdate=!0,No(M,N,W),M.side=Qt):No(M,N,W)}this.compile=function(M,N,J=null){J===null&&(J=M),L!==null&&L.renderStart(M,N,J),S=j.get(J),S.init(N),y.push(S),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),M!==J&&M.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),St=this.localClippingEnabled,rt=$.init(this.clippingPlanes,St),rt===!0&&$.setGlobalState(this.clippingPlanes,N),L!==null&&pe.render(S.state.shadowsArray,J,N);let W=new Set;return M.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let xe=Y.material;if(xe)if(Array.isArray(xe))for(let Ce=0;Ce<xe.length;Ce++){let ge=xe[Ce];vd(ge,J,N,Y),W.add(ge)}else vd(xe,J,N,Y),W.add(xe)}),S=y.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(M,N,J=null){let W=this.compile(M,N,J);return new Promise(Y=>{function xe(){if(W.forEach(function(Ce){let be=Ue.get(Ce).currentProgram;(be===void 0||be.isReady())&&W.delete(Ce)}),W.size===0){Y(M);return}setTimeout(xe,10)}gt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Eh=null;function Xg(M){Eh&&Eh(M)}function xd(){Qs.stop()}function yd(){Qs.start()}let Qs=new xm;Qs.setAnimationLoop(Xg),typeof self<"u"&&Qs.setContext(self),this.setAnimationLoop=function(M){Eh=M,ae.setAnimationLoop(M),M===null?Qs.stop():Qs.start()},ae.addEventListener("sessionstart",xd),ae.addEventListener("sessionend",yd),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;L!==null&&L.renderStart(M,N);let J=ae.enabled===!0&&ae.isPresenting===!0,W=P!==null&&(q===null||J)&&P.begin(T,q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(N),N=ae.getCamera()),M.isScene===!0&&M.onBeforeRender(T,M,N,q),S=j.get(M,y.length),S.init(N),S.state.textureUnits=He.getTextureUnits(),y.push(S),$e.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ht.setFromArrayCamera(N):Me.setFromProjectionMatrix($e,oi,N.reversedDepth),St=this.localClippingEnabled,rt=$.init(this.clippingPlanes,St),E=ve.get(M,m.length),E.init(),m.push(E),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ce=T.xr.getDepthSensingMesh();Ce!==null&&Th(Ce,N,-1/0,T.sortObjects)}Th(M,N,0,T.sortObjects),E.finish(),L!==null&&L.updateLights(S.state.lightsArray),T.sortObjects===!0&&E.sort(Oe,Mt),Zt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Zt&&D.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),rt===!0&&$.beginShadows();let Y=S.state.shadowsArray;if(pe.render(Y,M,N),rt===!0&&$.endShadows(),(W&&P.hasRenderPass())===!1){let Ce=E.opaque,ge=E.transmissive;if(S.setupLights(),N.isArrayCamera){let be=N.cameras;if(ge.length>0)for(let De=0,Qe=be.length;De<Qe;De++){let et=be[De];wd(Ce,ge,M,et)}Zt&&D.render(M);for(let De=0,Qe=be.length;De<Qe;De++){let et=be[De];_d(E,M,et,et.viewport)}}else ge.length>0&&wd(Ce,ge,M,N),Zt&&D.render(M),_d(E,M,N)}q!==null&&H===0&&(He.updateMultisampleRenderTarget(q),He.updateRenderTargetMipmap(q)),W&&P.end(T),M.isScene===!0&&M.onAfterRender(T,M,N),de.resetDefaultState(),U=-1,z=null,y.pop(),y.length>0?(S=y[y.length-1],He.setTextureUnits(S.state.textureUnits),rt===!0&&$.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,L!==null&&L.renderEnd()};function Th(M,N,J,W){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)J=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let Ce=N.isArrayCamera?ht:Me;if(!M.frustumCulled||M.intersectsFrustum(Ce)){W&&pt.setFromMatrixPosition(M.matrixWorld).applyMatrix4($e);let ge=oe.update(M),be=M.material;be.visible&&E.push(M,ge,be,J,pt.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){let Ce=N.isArrayCamera?ht:Me;if(!M.frustumCulled||M.intersectsFrustum(Ce)){let ge=oe.update(M),be=M.material;if(W&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),pt.copy(M.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),pt.copy(ge.boundingSphere.center)),pt.applyMatrix4(M.matrixWorld).applyMatrix4($e)),Array.isArray(be)){let De=ge.groups;for(let Qe=0,et=De.length;Qe<et;Qe++){let Be=De[Qe],tt=be[Be.materialIndex];tt&&tt.visible&&E.push(M,ge,tt,J,pt.z,Be,N)}}else be.visible&&E.push(M,ge,be,J,pt.z,null,N)}}}let xe=M.children;for(let Ce=0,ge=xe.length;Ce<ge;Ce++)Th(xe[Ce],N,J,W)}function _d(M,N,J,W){let{opaque:Y,transmissive:xe,transparent:Ce}=M;S.setupLightsView(J),rt===!0&&$.setGlobalState(T.clippingPlanes,J),W&&ue.viewport(V.copy(W)),Y.length>0&&vl(Y,N,J),xe.length>0&&vl(xe,N,J),Ce.length>0&&vl(Ce,N,J),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function wd(M,N,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Be=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new Ft(1,1,{generateMipmaps:!0,type:Be?Yt:On,minFilter:qn,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let xe=S.state.transmissionRenderTarget[W.id],Ce=W.viewport||V;xe.setSize(Ce.z*T.transmissionResolutionScale,Ce.w*T.transmissionResolutionScale);let ge=T.getRenderTarget(),be=T.getActiveCubeFace(),De=T.getActiveMipmapLevel();T.setRenderTarget(xe),T.getClearColor(K),le=T.getClearAlpha(),le<1&&T.setClearColor(16777215,.5),T.clear(),Zt&&D.render(J);let Qe=T.toneMapping;T.toneMapping=Ui;let et=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),rt===!0&&$.setGlobalState(T.clippingPlanes,W),vl(M,J,W),He.updateMultisampleRenderTarget(xe),He.updateRenderTargetMipmap(xe),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let tt=0,Ht=N.length;tt<Ht;tt++){let Et=N[tt],{object:bt,geometry:gn,material:Re,group:Sn}=Et;if(Re.side===Qt&&bt.layers.test(W.layers)){let mt=Re.side;Re.side=nn,Re.needsUpdate=!0,Md(bt,J,W,gn,Re,Sn),Re.side=mt,Re.needsUpdate=!0,Be=!0}}Be===!0&&(He.updateMultisampleRenderTarget(xe),He.updateRenderTargetMipmap(xe))}T.setRenderTarget(ge,be,De),T.setClearColor(K,le),et!==void 0&&(W.viewport=et),T.toneMapping=Qe}function vl(M,N,J){let W=N.isScene===!0?N.overrideMaterial:null;for(let Y=0,xe=M.length;Y<xe;Y++){let Ce=M[Y],{object:ge,geometry:be,group:De}=Ce,Qe=Ce.material;Qe.allowOverride===!0&&W!==null&&(Qe=W),ge.layers.test(J.layers)&&Md(ge,N,J,be,Qe,De)}}function Md(M,N,J,W,Y,xe){L!==null&&Y.isNodeMaterial&&L.setObject(M,Y),M.onBeforeRender(T,N,J,W,Y,xe),M.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Y.onBeforeRender(T,N,J,W,M,xe),Y.transparent===!0&&Y.side===Qt&&Y.forceSinglePass===!1?(Y.side=nn,Y.needsUpdate=!0,T.renderBufferDirect(J,N,W,Y,M,xe),Y.side=Fi,Y.needsUpdate=!0,T.renderBufferDirect(J,N,W,Y,M,xe),Y.side=Qt):T.renderBufferDirect(J,N,W,Y,M,xe),M.onAfterRender(T,N,J,W,Y,xe)}function bd(M){let N=0;for(let J of M)J.texture!==null&&N++;return N}function No(M,N,J){N.isScene!==!0&&(N=_t);let W=Ue.get(M),Y=S.state.lights,xe=S.state.shadowsArray,Ce=Y.state.version,ge=te.getParameters(M,Y.state,xe,N,J,S.state.lightProbeGridArray),be=te.getProgramCacheKey(ge),De=W.programs;W.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,W.fog=N.fog;let Qe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;W.envMap=C.get(M.envMap||W.environment,Qe),W.envMapRotation=W.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,De===void 0&&(M.addEventListener("dispose",vt),De=new Map,W.programs=De,W.programVariants=new Map);let et=De.get(be);if(et!==void 0){if(W.currentProgram===et&&W.lightsStateVersion===Ce)return Ed(M,ge),et}else ge.uniforms=te.getUniforms(M),L!==null&&M.isNodeMaterial&&L.build(M,J,ge),M.onBeforeCompile(ge,T),et=te.acquireProgram(ge,be),De.set(be,et),W.uniforms=ge.uniforms;let Be=W.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Be.clippingPlanes=$.uniform),Ed(M,ge),W.needsLights=Kg(M),W.lightsStateVersion=Ce,W.needsLights&&(Be.ambientLightColor.value=Y.state.ambient,Be.lightProbe.value=Y.state.probe,Be.sunLights.value=Y.state.sun,Be.sunLightShadows.value=Y.state.sunShadow,Be.directionalLights.value=Y.state.directional,Be.directionalLightShadows.value=Y.state.directionalShadow,Be.spotLights.value=Y.state.spot,Be.spotLightShadows.value=Y.state.spotShadow,Be.rectAreaLights.value=Y.state.rectArea,Be.ltc_1.value=Y.state.rectAreaLTC1,Be.ltc_2.value=Y.state.rectAreaLTC2,Be.pointLights.value=Y.state.point,Be.pointLightShadows.value=Y.state.pointShadow,Be.hemisphereLights.value=Y.state.hemi,Be.sunShadowMatrix.value=Y.state.sunShadowMatrix,Be.sunShadowCascade.value=Y.state.sunShadowCascade,Be.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Be.spotLightMatrix.value=Y.state.spotLightMatrix,Be.spotLightMap.value=Y.state.spotLightMap,Be.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=bd(S.state.lightProbeGridArray),W.currentProgram=et,W.uniformsList=null,et}function Yg(M,N,J,W,Y){let xe=Ue.get(M),Ce=xe.currentProgram.id+","+W+","+Y,ge=xe.programVariants.get(Ce);return ge===void 0?(ge=No(M,N,J),xe.programVariants.set(Ce,ge)):(xe.currentProgram=ge,xe.uniformsList=null,xe.outputColorSpace=W,xe.toneMapping=Y),ge}function Sd(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=so.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function Ed(M,N){let J=Ue.get(M);J.outputColorSpace=N.outputColorSpace,J.batching=N.batching,J.batchingColor=N.batchingColor,J.instancing=N.instancing,J.instancingColor=N.instancingColor,J.instancingMorph=N.instancingMorph,J.skinning=N.skinning,J.morphTargets=N.morphTargets,J.morphNormals=N.morphNormals,J.morphColors=N.morphColors,J.morphTargetsCount=N.morphTargetsCount,J.numClippingPlanes=N.numClippingPlanes,J.numIntersection=N.numClipIntersection,J.vertexAlphas=N.vertexAlphas,J.vertexTangents=N.vertexTangents,J.toneMapping=N.toneMapping}function qg(M,N,J,W,Y){N.isScene!==!0&&(N=_t),He.resetTextureUnits();let xe=N.fog,Ce=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?N.environment:null,ge=q===null?T.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ze.workingColorSpace,be=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,De=C.get(W.envMap||Ce,be),Qe=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,et=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Be=!!J.morphAttributes.position,tt=!!J.morphAttributes.normal,Ht=!!J.morphAttributes.color,Et=Ui;W.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Et=T.toneMapping);let bt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,gn=bt!==void 0?bt.length:0,Re=Ue.get(W),Sn=S.state.lights;if(rt===!0&&(St===!0||M!==z)){let Dt=M===z&&W.id===U;$.setState(W,M,Dt)}let mt=!1,Ws=!1;W.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==Sn.state.version||Y.isBatchedMesh&&Re.batching===!1||!Y.isBatchedMesh&&Re.batching===!0||Y.isBatchedMesh&&Re.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Re.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Re.instancing===!1||!Y.isInstancedMesh&&Re.instancing===!0||Y.isSkinnedMesh&&Re.skinning===!1||!Y.isSkinnedMesh&&Re.skinning===!0||Y.isInstancedMesh&&Re.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Re.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Re.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Re.instancingMorph===!1&&Y.morphTexture!==null||Re.envMap!==De||W.fog===!0&&Re.fog!==xe||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==$.numPlanes||Re.numIntersection!==$.numIntersection)||Re.vertexAlphas!==Qe||Re.vertexTangents!==et||Re.morphTargets!==Be||Re.morphNormals!==tt||Re.morphColors!==Ht||Re.morphTargetsCount!==gn||Re.numLightProbeGrids!==bd(S.state.lightProbeGridArray)?mt=!0:(Re.outputColorSpace!==ge||Re.toneMapping!==Et)&&(Ws=!0):(mt=!0,Re.__version=W.version);let vn=Re.currentProgram;(mt===!0||Ws===!0)&&(vn=Ws===!0?Yg(W,N,Y,ge,Et):No(W,N,Y),L&&W.isNodeMaterial&&L.onUpdateProgram(W,vn,Re));let xl=!1,ys=!1,Xs=!1,lt=vn.getUniforms(),an=Re.uniforms;if(ue.useProgram(vn.program)&&(xl=!0,ys=!0,Xs=!0),W.id!==U&&(U=W.id,ys=!0),xl||z!==M){ue.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),lt.setValue(O,"projectionMatrix",M.projectionMatrix),lt.setValue(O,"viewMatrix",M.matrixWorldInverse);let $t=lt.map.cameraPosition;$t!==void 0&&$t.setValue(O,ke.setFromMatrixPosition(M.matrixWorld)),ut.logarithmicDepthBuffer&&lt.setValue(O,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&lt.setValue(O,"isOrthographic",M.isOrthographicCamera===!0),z!==M&&(z=M,ys=!0,Xs=!0)}if(Re.needsLights&&(Sn.state.sunShadowMap.length>0&&lt.setValue(O,"sunShadowMap",Sn.state.sunShadowMap,He),Sn.state.directionalShadowMap.length>0&&lt.setValue(O,"directionalShadowMap",Sn.state.directionalShadowMap,He),Sn.state.spotShadowMap.length>0&&lt.setValue(O,"spotShadowMap",Sn.state.spotShadowMap,He),Sn.state.pointShadowMap.length>0&&lt.setValue(O,"pointShadowMap",Sn.state.pointShadowMap,He)),Y.isSkinnedMesh){lt.setOptional(O,Y,"bindMatrix"),lt.setOptional(O,Y,"bindMatrixInverse");let Dt=Y.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),lt.setValue(O,"boneTexture",Dt.boneTexture,He))}Y.isBatchedMesh&&(lt.setOptional(O,Y,"batchingTexture"),lt.setValue(O,"batchingTexture",Y._matricesTexture,He),lt.setOptional(O,Y,"batchingIdTexture"),lt.setValue(O,"batchingIdTexture",Y._indirectTexture,He),lt.setOptional(O,Y,"batchingColorTexture"),Y._colorsTexture!==null&&lt.setValue(O,"batchingColorTexture",Y._colorsTexture,He));let pi=J.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&ee.update(Y,J,vn),(ys||Re.receiveShadow!==Y.receiveShadow)&&(Re.receiveShadow=Y.receiveShadow,lt.setValue(O,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&N.environment!==null&&(an.envMapIntensity.value=N.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=zw()),ys){if(lt.setValue(O,"toneMappingExposure",T.toneMappingExposure),Re.needsLights&&Jg(an,Xs),xe&&W.fog===!0&&fe.refreshFogUniforms(an,xe),fe.refreshMaterialUniforms(an,W,ce,Ie,S.state.transmissionRenderTarget[M.id]),Re.needsLights&&Re.numLightProbeGrids>0){let Dt=w,$t=0;for(let Wi of S.state.lightProbeGridArray)Wi.texture!==null&&(Dt.textures[$t]=Wi.texture,Dt.min[$t]=Wi.boundingBox.min,Dt.max[$t]=Wi.boundingBox.max,Dt.resolution[$t]=Wi.resolution,$t++);for(let Wi in Dt)Dt[Wi].length=$t;an.probesSH.value=Dt.textures,an.probesMin.value=Dt.min,an.probesMax.value=Dt.max,an.probesResolution.value=Dt.resolution}so.upload(O,Sd(Re),an,He)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(so.upload(O,Sd(Re),an,He),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&lt.setValue(O,"center",Y.center),lt.setValue(O,"modelViewMatrix",Y.modelViewMatrix),lt.setValue(O,"normalMatrix",Y.normalMatrix),lt.setValue(O,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let Dt=W.uniformsGroups;for(let $t=0,Wi=Dt.length;$t<Wi;$t++){let Cd=Dt[$t];Le.update(Cd,vn),Le.bind(Cd,vn)}}return vn}function Jg(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function Kg(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(M,N,J){let W=Ue.get(M);W.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ue.get(M.texture).__webglTexture=N,Ue.get(M.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let J=Ue.get(M);J.__webglFramebuffer=N,J.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,J=0){q=M,Q=N,H=J;let W=null,Y=!1,xe=!1;if(M){let ge=Ue.get(M);if(ge.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(O.FRAMEBUFFER,ge.__webglFramebuffer),V.copy(M.viewport),re.copy(M.scissor),Ee=M.scissorTest,ue.viewport(V),ue.scissor(re),ue.setScissorTest(Ee),U=-1;return}else if(ge.__webglFramebuffer===void 0)He.setupRenderTarget(M);else if(ge.__hasExternalTextures)He.rebindTextures(M,Ue.get(M.texture).__webglTexture,Ue.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Qe=M.depthTexture;if(ge.__boundDepthTexture!==Qe){if(Qe!==null&&Ue.has(Qe)&&(M.width!==Qe.image.width||M.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(M)}}let be=M.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(xe=!0);let De=Ue.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(De[N])?W=De[N][J]:W=De[N],Y=!0):M.samples>0&&He.useMultisampledRTT(M)===!1?W=Ue.get(M).__webglMultisampledFramebuffer:Array.isArray(De)?W=De[J]:W=De,V.copy(M.viewport),re.copy(M.scissor),Ee=M.scissorTest}else V.copy(ie).multiplyScalar(ce).floor(),re.copy(ne).multiplyScalar(ce).floor(),Ee=Se;if(J!==0&&(W=k),ue.bindFramebuffer(O.FRAMEBUFFER,W)&&ue.drawBuffers(M,W),ue.viewport(V),ue.scissor(re),ue.setScissorTest(Ee),Y){let ge=Ue.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,ge.__webglTexture,J)}else if(xe){let ge=N;for(let be=0;be<M.textures.length;be++){let De=Ue.get(M.textures[be]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+be,De.__webglTexture,J,ge)}}else if(M!==null&&J!==0){let ge=Ue.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ge.__webglTexture,J)}U=-1};function Td(M){let N=Ue.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=ut.textureFormatReadable(M.format),N.__typeReadable=ut.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,J,W,Y,xe,Ce,ge=0){if(!(M&&M.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ce!==void 0&&(be=be[Ce],Array.isArray(be)&&(be=be[0])),be){ue.bindFramebuffer(O.FRAMEBUFFER,be);try{let De=M.textures[ge],Qe=De.format,et=De.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ge);let Be=Td(De);if(Be.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-W&&J>=0&&J<=M.height-Y&&O.readPixels(N,J,W,Y,he.convert(Qe),he.convert(et),xe)}finally{let De=q!==null?Ue.get(q).__webglFramebuffer:null;ue.bindFramebuffer(O.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(M,N,J,W,Y,xe,Ce,ge=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ce!==void 0&&(be=be[Ce],Array.isArray(be)&&(be=be[0])),be)if(N>=0&&N<=M.width-W&&J>=0&&J<=M.height-Y){ue.bindFramebuffer(O.FRAMEBUFFER,be);let De=M.textures[ge],Qe=De.format,et=De.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ge);let Be=Td(De);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,tt),O.bufferData(O.PIXEL_PACK_BUFFER,xe.byteLength,O.STREAM_READ),O.readPixels(N,J,W,Y,he.convert(Qe),he.convert(et),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Ht=q!==null?Ue.get(q).__webglFramebuffer:null;ue.bindFramebuffer(O.FRAMEBUFFER,Ht);let Et=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Xp(O,Et,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,tt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,xe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(tt),O.deleteSync(Et),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,J=0){let W=Math.pow(2,-J),Y=Math.floor(M.image.width*W),xe=Math.floor(M.image.height*W),Ce=N!==null?N.x:0,ge=N!==null?N.y:0;He.setTexture2D(M,0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,Ce,ge,Y,xe),ue.unbindTexture()},this.copyTextureToTexture=function(M,N,J=null,W=null,Y=0,xe=0){let Ce,ge,be,De,Qe,et,Be,tt,Ht,Et=M.isCompressedTexture?M.mipmaps[xe]:M.image;if(J!==null)Ce=J.max.x-J.min.x,ge=J.max.y-J.min.y,be=J.isBox3?J.max.z-J.min.z:1,De=J.min.x,Qe=J.min.y,et=J.isBox3?J.min.z:0;else{let lt=Math.pow(2,-Y);Ce=Math.floor(Et.width*lt),ge=Math.floor(Et.height*lt),M.isDataArrayTexture?be=Et.depth:M.isData3DTexture?be=Math.floor(Et.depth*lt):be=1,De=0,Qe=0,et=0}W!==null?(Be=W.x,tt=W.y,Ht=W.z):(Be=0,tt=0,Ht=0);let bt=he.convert(N.format),gn=he.convert(N.type),Re;N.isData3DTexture?(He.setTexture3D(N,0),Re=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(He.setTexture2DArray(N,0),Re=O.TEXTURE_2D_ARRAY):(He.setTexture2D(N,0),Re=O.TEXTURE_2D),ue.activeTexture(O.TEXTURE0),ue.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),ue.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ue.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let Sn=ue.getParameter(O.UNPACK_ROW_LENGTH),mt=ue.getParameter(O.UNPACK_IMAGE_HEIGHT),Ws=ue.getParameter(O.UNPACK_SKIP_PIXELS),vn=ue.getParameter(O.UNPACK_SKIP_ROWS),xl=ue.getParameter(O.UNPACK_SKIP_IMAGES);ue.pixelStorei(O.UNPACK_ROW_LENGTH,Et.width),ue.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Et.height),ue.pixelStorei(O.UNPACK_SKIP_PIXELS,De),ue.pixelStorei(O.UNPACK_SKIP_ROWS,Qe),ue.pixelStorei(O.UNPACK_SKIP_IMAGES,et);let ys=M.isDataArrayTexture||M.isData3DTexture,Xs=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let lt=Ue.get(M),an=Ue.get(N),pi=Ue.get(lt.__renderTarget),Dt=Ue.get(an.__renderTarget);ue.bindFramebuffer(O.READ_FRAMEBUFFER,pi.__webglFramebuffer),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let $t=0;$t<be;$t++)ys&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(M).__webglTexture,Y,et+$t),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(N).__webglTexture,xe,Ht+$t)),O.blitFramebuffer(De,Qe,De+Ce,Qe+ge,Be,tt,Be+Ce,tt+ge,O.DEPTH_BUFFER_BIT,O.NEAREST);ue.bindFramebuffer(O.READ_FRAMEBUFFER,null),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Y!==0||M.isRenderTargetTexture||Ue.has(M)){let lt=Ue.get(M),an=Ue.get(N);ue.bindFramebuffer(O.READ_FRAMEBUFFER,I),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,G);for(let pi=0;pi<be;pi++)ys?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,lt.__webglTexture,Y,et+pi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,lt.__webglTexture,Y),Xs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,an.__webglTexture,xe,Ht+pi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,an.__webglTexture,xe),Y!==0?O.blitFramebuffer(De,Qe,De+Ce,Qe+ge,Be,tt,Be+Ce,tt+ge,O.COLOR_BUFFER_BIT,O.NEAREST):Xs?O.copyTexSubImage3D(Re,xe,Be,tt,Ht+pi,De,Qe,Ce,ge):O.copyTexSubImage2D(Re,xe,Be,tt,De,Qe,Ce,ge);ue.bindFramebuffer(O.READ_FRAMEBUFFER,null),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Xs?M.isDataTexture||M.isData3DTexture?O.texSubImage3D(Re,xe,Be,tt,Ht,Ce,ge,be,bt,gn,Et.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Re,xe,Be,tt,Ht,Ce,ge,be,bt,Et.data):O.texSubImage3D(Re,xe,Be,tt,Ht,Ce,ge,be,bt,gn,Et):M.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,xe,Be,tt,Ce,ge,bt,gn,Et.data):M.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,xe,Be,tt,Et.width,Et.height,bt,Et.data):O.texSubImage2D(O.TEXTURE_2D,xe,Be,tt,Ce,ge,bt,gn,Et);ue.pixelStorei(O.UNPACK_ROW_LENGTH,Sn),ue.pixelStorei(O.UNPACK_IMAGE_HEIGHT,mt),ue.pixelStorei(O.UNPACK_SKIP_PIXELS,Ws),ue.pixelStorei(O.UNPACK_SKIP_ROWS,vn),ue.pixelStorei(O.UNPACK_SKIP_IMAGES,xl),xe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Re),ue.unbindTexture()},this.initRenderTarget=function(M){Ue.get(M).__webglFramebuffer===void 0&&He.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?He.setTextureCube(M,0):M.isData3DTexture?He.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?He.setTexture2DArray(M,0):He.setTexture2D(M,0),ue.unbindTexture()},this.resetState=function(){Q=0,H=0,q=null,ue.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}});var An,za=ct(()=>{An={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR","clavL","fore2L","index1L","index2L","index3L","middle1L","middle2L","middle3L","ring1L","ring2L","ring3L","pinky1L","pinky2L","pinky3L","thumb1L","thumb2L","thumb3L","clavR","fore2R","index1R","index2R","index3R","middle1R","middle2R","middle3R","ring1R","ring2R","ring3R","pinky1R","pinky2R","pinky3R","thumb1R","thumb2R","thumb3R","beltL1","beltL2","beltL3","beltR1","beltR2","beltR3","bandL1","bandL2","bandL3","bandR1","bandR2","bandR3"],kinds:{M:{eye:[.0308,1.3825,.0897],r:.0137,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}},F:{eye:[.0319,1.3782,.097],r:.0153,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[-0,1.22,.00485],head:[-0,1.2798,.0323],armL:[.126,1.16,-.01],foreL:[.25563,.97487,-.01],handL:[.37608,.80285,-.01],armR:[-.126,1.16,-.01],foreR:[-.25563,.97487,-.01],handR:[-.37608,.80285,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.31826,.88542,-.01],index1L:[.41947,.73775,.02381],index2L:[.43568,.71459,.02522],index3L:[.44955,.69479,.02643],middle1L:[.42035,.73997,98e-5],middle2L:[.43901,.71334,.00131],middle3L:[.45401,.6919,.00157],ring1L:[.41724,.74372,-.02098],ring2L:[.43515,.71813,-.02192],ring3L:[.44928,.69796,-.02266],pinky1L:[.41072,.75011,-.03916],pinky2L:[.42645,.72766,-.04163],pinky3L:[.44003,.70826,-.04376],thumb1L:[.36709,.80004,.0167],thumb2L:[.36952,.77074,.02928],thumb3L:[.37197,.74156,.04169],clavR:[-.024,1.16,0],fore2R:[-.31826,.88542,-.01],index1R:[-.41947,.73775,.02381],index2R:[-.43568,.71459,.02522],index3R:[-.44955,.69479,.02643],middle1R:[-.42035,.73997,98e-5],middle2R:[-.43901,.71334,.00131],middle3R:[-.45401,.6919,.00157],ring1R:[-.41724,.74372,-.02098],ring2R:[-.43515,.71813,-.02192],ring3R:[-.44928,.69796,-.02266],pinky1R:[-.41072,.75011,-.03916],pinky2R:[-.42645,.72766,-.04163],pinky3R:[-.44003,.70826,-.04376],thumb1R:[-.36709,.80004,.0167],thumb2R:[-.36952,.77074,.02928],thumb3R:[-.37197,.74156,.04169],beltL1:[-0,1.2798,.0323],beltL2:[-0,1.2798,.0323],beltL3:[-0,1.2798,.0323],beltR1:[-0,1.2798,.0323],beltR2:[-0,1.2798,.0323],beltR3:[-0,1.2798,.0323],bandL1:[-0,1.2798,.0323],bandL2:[-0,1.2798,.0323],bandL3:[-0,1.2798,.0323],bandR1:[-0,1.2798,.0323],bandR2:[-0,1.2798,.0323],bandR3:[-0,1.2798,.0323]}},C:{bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.40411,.80338,-.006],fore2L:[.40411,.80338,-.006],index1L:[.40411,.80338,-.006],index2L:[.40411,.80338,-.006],index3L:[.40411,.80338,-.006],middle1L:[.40411,.80338,-.006],middle2L:[.40411,.80338,-.006],middle3L:[.40411,.80338,-.006],ring1L:[.40411,.80338,-.006],ring2L:[.40411,.80338,-.006],ring3L:[.40411,.80338,-.006],pinky1L:[.40411,.80338,-.006],pinky2L:[.40411,.80338,-.006],pinky3L:[.40411,.80338,-.006],thumb1L:[.40411,.80338,-.006],thumb2L:[.40411,.80338,-.006],thumb3L:[.40411,.80338,-.006],clavR:[-.40411,.80338,-.006],fore2R:[-.40411,.80338,-.006],index1R:[-.40411,.80338,-.006],index2R:[-.40411,.80338,-.006],index3R:[-.40411,.80338,-.006],middle1R:[-.40411,.80338,-.006],middle2R:[-.40411,.80338,-.006],middle3R:[-.40411,.80338,-.006],ring1R:[-.40411,.80338,-.006],ring2R:[-.40411,.80338,-.006],ring3R:[-.40411,.80338,-.006],pinky1R:[-.40411,.80338,-.006],pinky2R:[-.40411,.80338,-.006],pinky3R:[-.40411,.80338,-.006],thumb1R:[-.40411,.80338,-.006],thumb2R:[-.40411,.80338,-.006],thumb3R:[-.40411,.80338,-.006],beltL1:[0,1.3,0],beltL2:[0,1.3,0],beltL3:[0,1.3,0],beltR1:[0,1.3,0],beltR2:[0,1.3,0],beltR3:[0,1.3,0],bandL1:[0,1.3,0],bandL2:[0,1.3,0],bandL3:[0,1.3,0],bandR1:[0,1.3,0],bandR2:[0,1.3,0],bandR3:[0,1.3,0]}}},meshes:{kitM:{n:13574,t:27072,pos:0,nrm:81444,za:135740,si:162888,sw:217184,idx:271480},skinM:{n:5085,t:8423,pos:480096,nrm:510608,za:530948,si:541120,sw:561460,idx:581800,uv:632340},eyesM:{n:556,t:768,pos:691532,nrm:694868,za:697092,si:698204,sw:700428,idx:702652,uv:707260},browsM:{n:646,t:984,pos:711620,nrm:715496,za:718080,si:719372,sw:721956,idx:724540,uv:730444},hairM_parted:{n:757,t:1301,pos:736052,nrm:740596,za:743624,si:745140,sw:748168,idx:751196,uv:759004},bandM_parted:{n:280,t:480,pos:772308,nrm:773988,za:775108,si:775668,sw:776788,idx:777908},hairM_buzz:{n:466,t:830,pos:780788,nrm:783584,za:785448,si:786380,sw:788244,idx:790108,uv:795088},bandM_buzz:{n:280,t:480,pos:804448,nrm:806128,za:807248,si:807808,sw:808928,idx:810048},hairM_long:{n:3080,t:2906,pos:812928,nrm:831408,za:843728,si:849888,sw:862208,idx:874528,uv:891964},bandM_long:{n:280,t:480,pos:915676,nrm:917356,za:918476,si:919036,sw:920156,idx:921276},hairM_knot:{n:3153,t:2952,pos:924156,nrm:943076,za:955688,si:961996,sw:974608,idx:987220,uv:1004932},bandM_knot:{n:280,t:480,pos:1028796,nrm:1030476,za:1031596,si:1032156,sw:1033276,idx:1034396},hairM_spikes:{n:1218,t:2330,pos:1037276,nrm:1044584,za:1049456,si:1051892,sw:1056764,idx:1061636,uv:1075616},bandM_spikes:{n:280,t:480,pos:1091948,nrm:1093628,za:1094748,si:1095308,sw:1096428,idx:1097548},hairM_curls:{n:2200,t:4430,pos:1100428,nrm:1113628,za:1122428,si:1126828,sw:1135628,idx:1144428,uv:1171008},bandM_curls:{n:280,t:480,pos:1191324,nrm:1193004,za:1194124,si:1194684,sw:1195804,idx:1196924},beardM:{n:596,t:1034,pos:1199804,nrm:1203380,za:1205764,si:1206956,sw:1209340,idx:1211724,uv:1217928},lowM:{n:1528,t:2599,pos:1224252,nrm:1233420,za:1239532,si:1242588,sw:1248700,idx:1254812},tinyM:{n:584,t:900,pos:1270408,nrm:1273912,za:1276248,si:1277416,sw:1279752,idx:1282088},kitF:{n:13574,t:27072,pos:1287488,nrm:1368932,za:1423228,si:1450376,sw:1504672,idx:1558968},skinF:{n:5073,t:8447,pos:1767720,nrm:1798160,za:1818452,si:1828600,sw:1848892,idx:1869184,uv:1919868},eyesF:{n:556,t:768,pos:1978884,nrm:1982220,za:1984444,si:1985556,sw:1987780,idx:1990004,uv:1994612},browsF:{n:912,t:1480,pos:1998944,nrm:2004416,za:2008064,si:2009888,sw:2013536,idx:2017184,uv:2026064},hairF_buns:{n:3502,t:3284,pos:2032684,nrm:2053696,za:2067704,si:2074708,sw:2088716,idx:2102724,uv:2122428},bandF_buns:{n:280,t:480,pos:2147708,nrm:2149388,za:2150508,si:2151068,sw:2152188,idx:2153308},hairF_long:{n:3080,t:2906,pos:2156188,nrm:2174668,za:2186988,si:2193148,sw:2205468,idx:2217788,uv:2235224},bandF_long:{n:280,t:480,pos:2258940,nrm:2260620,za:2261740,si:2262300,sw:2263420,idx:2264540},hairF_buzz:{n:466,t:830,pos:2267420,nrm:2270216,za:2272080,si:2273012,sw:2274876,idx:2276740,uv:2281720},bandF_buzz:{n:280,t:480,pos:2291080,nrm:2292760,za:2293880,si:2294440,sw:2295560,idx:2296680},hairF_parted:{n:757,t:1301,pos:2299560,nrm:2304104,za:2307132,si:2308648,sw:2311676,idx:2314704,uv:2322512},bandF_parted:{n:280,t:480,pos:2335844,nrm:2337524,za:2338644,si:2339204,sw:2340324,idx:2341444},hairF_knot:{n:3153,t:2952,pos:2344324,nrm:2363244,za:2375856,si:2382164,sw:2394776,idx:2407388,uv:2425100},bandF_knot:{n:280,t:480,pos:2448964,nrm:2450644,za:2451764,si:2452324,sw:2453444,idx:2454564},hairF_spikes:{n:1218,t:2330,pos:2457444,nrm:2464752,za:2469624,si:2472060,sw:2476932,idx:2481804,uv:2495784},bandF_spikes:{n:280,t:480,pos:2512120,nrm:2513800,za:2514920,si:2515480,sw:2516600,idx:2517720},hairF_curls:{n:2221,t:4430,pos:2520600,nrm:2533928,za:2542812,si:2547256,sw:2556140,idx:2565024,uv:2591604},bandF_curls:{n:280,t:480,pos:2611988,nrm:2613668,za:2614788,si:2615348,sw:2616468,idx:2617588},lowF:{n:1524,t:2599,pos:2620468,nrm:2629612,za:2635708,si:2638756,sw:2644852,idx:2650948},tinyF:{n:578,t:900,pos:2666544,nrm:2670012,za:2672324,si:2673480,sw:2675792,idx:2678104},crowd:{n:322,t:617,pos:2915640,nrm:2917572,za:2918860,si:2919504,sw:2920792,idx:2922080}},tex:{skinM:[2683504,26438],skinF:[2709944,25190],nrmM:[2735136,50494],nrmF:[2785632,37482],eye:[2823116,2374],hair1:[2825492,10012],hn1:[2835504,29722],hair2:[2865228,12256],hn2:[2877484,38154]},lod:{kitM:{mid:[433912,6110],far:[470572,1587]},skinM:{mid:[652680,5183],far:[683780,1292]},eyesM:{mid:[709484,296],far:[711260,60]},browsM:{mid:[733028,414],far:[735512,90]},hairM_parted:{mid:[762032,1301],far:[769840,411]},hairM_buzz:{mid:[796952,830],far:[801932,419]},hairM_long:{mid:[904284,1493],far:[913244,405]},hairM_knot:{mid:[1017544,1465],far:[1026336,410]},hairM_spikes:{mid:[1080488,1490],far:[1089428,420]},hairM_curls:{mid:[1179808,1500],far:[1188808,419]},beardM:{mid:[1220312,499],far:[1223308,157]},kitF:{mid:[1721400,6122],far:[1758132,1598]},skinF:{mid:[1940160,5176],far:[1971216,1278]},eyesF:{mid:[1996836,292],far:[1998588,59]},browsF:{mid:[2029712,407],far:[2032156,88]},hairF_buns:{mid:[2136436,1463],far:[2145216,415]},hairF_long:{mid:[2247544,1493],far:[2256504,406]},hairF_buzz:{mid:[2283584,830],far:[2288564,419]},hairF_parted:{mid:[2325540,1301],far:[2333348,416]},hairF_knot:{mid:[2437712,1463],far:[2446492,412]},hairF_spikes:{mid:[2500656,1493],far:[2509616,417]},hairF_curls:{mid:[2600488,1497],far:[2609472,419]}},bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}}});function xA(n,e,t){gA.copy(e).negate(),Yu.crossVectors(gA,t).normalize();let i=Qw.crossVectors(Yu,gA).normalize();return Rm.makeBasis(Yu,gA,i),n.setFromRotationMatrix(Rm)}function MA(n="M"){return ju.map((e,t)=>{let i=new Jr;return i.name=e,i.position.copy(ho[n].rest[t]),i})}function bA(n,e,t="M"){let{rest:i,LEN:s}=ho[t];Ga.setFromEuler(vA.set(e[R.ppitch],e[R.pyaw],e[R.proll],"YXZ")),As.setFromEuler(vA.set(e[R.cpitch],e[R.cyaw],e[R.croll],"YXZ")),qu.slerpQuaternions(Ga,As,.5);let r=n[0];r.position.copy(i[0]).add(cs.set(e[R.px],e[R.py],e[R.pz])),r.quaternion.copy(Ga);let o=n[1];o.position.copy(i[1]).sub(i[0]).applyQuaternion(Ga).add(r.position),o.quaternion.copy(qu);let a=n[2];a.position.copy(i[2]).sub(i[1]).applyQuaternion(qu).add(o.position),a.quaternion.copy(As),Ju.setFromEuler(vA.set(e[R.hpitch],e[R.hyaw],0,"YXZ"));let l=n[3];l.position.copy(i[3]).sub(i[2]).applyQuaternion(As).add(a.position),l.quaternion.slerpQuaternions(As,Ju,.45);let c=n[4];c.position.copy(i[4]).sub(i[3]).applyQuaternion(l.quaternion).add(l.position),c.quaternion.copy(Ju);for(let A=0;A<2;A++){let u=A?-1:1,h=A?R.R:R.L,f=A?"R":"L",d=A?Ao.R:Ao.L;ao.copy(i[d]).sub(i[0]).applyQuaternion(Ga).add(r.position),Ls.set(e[h],e[h+1],e[h+2]),ci.subVectors(Ls,ao);let v=ci.length(),g=(s.th+s.sh)*.9995;v>g&&(ci.multiplyScalar(g/v),Ls.copy(ao).add(ci),v=g),ci.divideScalar(v);let p=u*e[h+6];hs.set(Math.sin(p),0,Math.cos(p)).applyQuaternion(zt.setFromAxisAngle(Bm,e[R.pyaw]*.6)),hs.addScaledVector(ci,-hs.dot(ci)),hs.lengthSq()<.02&&hs.set(0,ci.z>0?1:-1,0).addScaledVector(ci,-ci.y*(ci.z>0?1:-1)),hs.normalize();let x=(s.th*s.th+v*v-s.sh*s.sh)/(2*v),b=Math.sqrt(Math.max(0,s.th*s.th-x*x));yA.copy(ao).addScaledVector(ci,x).addScaledVector(hs,b);let w=n[d],E=n[d+1],S=n[d+2],m=n[d+3];w.position.copy(ao),xA(w.quaternion,cs.subVectors(yA,ao).normalize(),hs),E.position.copy(yA),xA(E.quaternion,cs.subVectors(Ls,yA).normalize(),hs),_A.setFromEuler(vA.set(e[h+3],u*e[h+4],u*e[h+5],"YXZ")),S.position.copy(Ls),S.quaternion.copy(_A),m.position.copy(i[d+3]).sub(i[d+2]).applyQuaternion(_A).add(Ls);let y=Ls.y<.24&&e[h+3]>0?Math.min(e[h+3],.75)*hA.smoothstep(.26-Ls.y,0,.08):0;m.quaternion.copy(_A).multiply(zt.setFromAxisAngle(wA,-y));let P=A?R.AR:R.AL,T=A?Ao.AR:Ao.AL,B=n[T],L=n[T+1],k=n[T+2],I=ef[f],G=n[I.clav],Q=Lm[f],H=Math.max(0,Math.max(e[P+1],Math.abs(e[P]))-1.1);if(G.position.copy(i[I.clav]).sub(i[2]).applyQuaternion(As).add(a.position),G.quaternion.copy(As).multiply(zt.setFromAxisAngle(us,u*Math.min(.32,H*.24))),B.position.copy(i[T]).sub(i[I.clav]).applyQuaternion(G.quaternion).add(G.position),Mn.setFromAxisAngle(us,u*e[P+1]).multiply(zt.setFromAxisAngle(wA,-e[P])).multiply(zt.setFromAxisAngle(Bm,-u*e[P+2])),co.copy(As).multiply(Mn),B.quaternion.copy(co).multiply(Q),cs.set(0,-s.ua,0).applyQuaternion(co).add(B.position),L.position.copy(cs),Mn.copy(co).multiply(zt.setFromAxisAngle(wA,-e[P+3])),L.quaternion.copy(Mn).multiply(Q),k.position.set(0,-s.fa,0).applyQuaternion(Mn).add(L.position),k.quaternion.copy(L.quaternion),e[R.hold]>.001){let q=e[R.hold];Ha.set(e[R.hx]+u*e[R.spread],e[R.hy],e[R.hz]).sub(B.position);let U=Ha.length(),z=(s.ua+s.fa)*.995;U>z&&(Ha.multiplyScalar(z/U),U=z);let V=Ha.clone().divideScalar(U),re=new Rt(u*.75,-.55,-.35).applyQuaternion(As);re.addScaledVector(V,-re.dot(V)).normalize();let Ee=(s.ua**2+U*U-s.fa**2)/(2*U),K=Math.sqrt(Math.max(0,s.ua**2-Ee*Ee)),le=B.position.clone().addScaledVector(V,Ee).addScaledVector(re,K),ye=B.position.clone().add(Ha),Ie=re.clone().negate(),ce=xA(new Kn,le.clone().sub(B.position).normalize(),Ie).multiply(zt.setFromAxisAngle(us,-u*bi)),Oe=xA(new Kn,ye.clone().sub(le).normalize(),Ie).multiply(zt.setFromAxisAngle(us,-u*bi));B.quaternion.slerp(ce,q),cs.set(u*Math.sin(bi),-Math.cos(bi),0).applyQuaternion(B.quaternion),L.position.copy(B.position).addScaledVector(cs,s.ua),L.quaternion.slerp(Oe,q),cs.set(u*Math.sin(bi),-Math.cos(bi),0).applyQuaternion(L.quaternion),k.position.copy(L.position).addScaledVector(cs,s.fa),k.quaternion.copy(L.quaternion)}}$u(n,t,e[R.hold])}function $u(n,e="M",t=0){let{rest:i}=ho[e];for(let s=0;s<2;s++){let r=s?-1:1,o=s?"R":"L",a=s?Ao.AR:Ao.AL,l=n[a+1],c=n[a+2],A=ef[o];zt.copy(l.quaternion).invert().multiply(c.quaternion);let u=Ku[o],h=zt.x*u.x+zt.y*u.y+zt.z*u.z;Mn.set(u.x*h,u.y*h,u.z*h,zt.w),Mn.lengthSq()<1e-6?Mn.identity():Mn.normalize(),Mn.w<0&&Mn.set(-Mn.x,-Mn.y,-Mn.z,-Mn.w),co.identity().slerp(Mn,.62),n[A.fore2].position.copy(i[A.fore2]).sub(i[a+1]).applyQuaternion(l.quaternion).add(l.position),n[A.fore2].quaternion.copy(l.quaternion).multiply(co);let f=c.scale.x,d=Im.a*(1-t)+.12*t,v=Im.b*(1-t)+.16*t,g=.3,p=Math.min(1,Math.max(0,(d+v-.5)/2.4)),x=(b,w,E,S)=>{b.position.copy(i[w]).sub(i[S]).applyQuaternion(E.quaternion).multiplyScalar(f).add(E.position),b.scale.setScalar(f)};for(let b=0;b<4;b++){let w=A.f[b],E=n[w],S=n[w+1],m=n[w+2];x(E,w,c,a+2),E.quaternion.copy(c.quaternion).multiply(zt.setFromAxisAngle(us,-r*(d*(1+.05*b)))).multiply(zt.setFromAxisAngle(wA,(b-1.5)*.03*p)),x(S,w+1,E,w),S.quaternion.copy(E.quaternion).multiply(zt.setFromAxisAngle(us,-r*v*1.08)),x(m,w+2,S,w+1),m.quaternion.copy(S.quaternion).multiply(zt.setFromAxisAngle(us,-r*v*.78))}{let b=A.thumb,w=n[b],E=n[b+1],S=n[b+2],m=Math.max(0,g-.25);x(w,b,c,a+2),w.quaternion.copy(c.quaternion).multiply(zt.setFromAxisAngle(Ku[o],r*lo.a*m)).multiply(zt.setFromAxisAngle(us,r*(lo.b+(lo.f-lo.b)*p))),x(E,b+1,w,b),E.quaternion.copy(w.quaternion).multiply(zt.setFromAxisAngle(Zu[o],r*(lo.c*m+.62*p))),x(S,b+2,E,b+1),S.quaternion.copy(E.quaternion).multiply(zt.setFromAxisAngle(Zu[o],r*(lo.e*m*.5+.55*p)))}}}var Rt,Kn,Gw,R,It,ju,Vw,Kt,wA,Bm,us,bi,ho,Va,cs,Ha,Qw,gA,Yu,zt,Mn,co,vA,Rm,sn,Dm,Ga,As,qu,Ju,ao,yA,Ls,_A,ci,hs,eT,tT,nT,iT,sT,rT,oT,aT,lT,cT,ef,Lm,Ku,Zu,Im,lo,Ao,Fm,AT,hT,tf=ct(()=>{wn();za();Rt=F,Kn=Pn,Gw=Wn,R={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},It=.085,ju=An.names,Vw=["index","middle","ring","pinky"],Kt=n=>ju.indexOf(n),wA=new Rt(1,0,0),Bm=new Rt(0,1,0),us=new Rt(0,0,1),bi=35*Math.PI/180,ho={};for(let n in An.kinds){let e=ju.map(t=>new Rt(...An.kinds[n].bones[t]));ho[n]={rest:e,LEN:{th:e[Kt("thighL")].distanceTo(e[Kt("shinL")]),sh:e[Kt("shinL")].distanceTo(e[Kt("footL")]),ua:e[Kt("armL")].distanceTo(e[Kt("foreL")]),fa:e[Kt("foreL")].distanceTo(e[Kt("handL")])}}}Va=n=>ho[n],cs=new Rt,Ha=new Rt,Qw=new Rt,gA=new Rt,Yu=new Rt,zt=new Kn,Mn=new Kn,co=new Kn,vA=new Gw,Rm=new Ge;sn=()=>{let n=new Float32Array(R.N);return n[R.L]=.095,n[R.R]=-.095,n[R.L+1]=n[R.R+1]=It,n};Dm=(n="M")=>ho[n].rest.map(e=>new Ge().makeTranslation(-e.x,-e.y,-e.z)),Ga=new Kn,As=new Kn,qu=new Kn,Ju=new Kn,ao=new Rt,yA=new Rt,Ls=new Rt,_A=new Kn,ci=new Rt,hs=new Rt;eT=new Rt,tT=new Rt,nT=new Rt,iT=new Rt,sT=new Rt,rT=new Rt,oT=new Rt,aT=new Rt,lT=new Kn,cT=new Kn,ef={},Lm={},Ku={},Zu={};for(let n of"LR"){let e=n==="L"?1:-1;ef[n]={clav:Kt("clav"+n),fore2:Kt("fore2"+n),f:Vw.map(t=>Kt(t+"1"+n)),thumb:Kt("thumb1"+n)},Lm[n]=new Kn().setFromAxisAngle(us,-e*bi),Zu[n]=new Rt(e*Math.cos(bi),Math.sin(bi),0),Ku[n]=new Rt(e*Math.sin(bi),-Math.cos(bi),0)}Im={a:.62,b:.72},lo={a:.8,b:.55,f:.34,c:.55,d:.2,e:.9},Ao={L:Kt("thighL"),R:Kt("thighR"),AL:Kt("armL"),AR:Kt("armR")},Fm=Kt("head"),AT=Kt("handL"),hT=Kt("handR")});function zm(n){for(let[e,t]of Object.entries(An.meshes)){let i=new Tt,s=new Int16Array(n,t.pos,t.n*3),r=new Float32Array(t.n*3);for(let a=0;a<r.length;a++)r[a]=s[a]/2e4;i.setAttribute("position",new at(r,3)),i.setAttribute("normal",new Es(new js(new Int8Array(n,t.nrm,t.n*4),4),3,0,!0)),i.setAttribute("za",new at(new Uint8Array(n,t.za,t.n*2),2)),i.setAttribute("skinIndex",new at(new Uint8Array(n,t.si,t.n*4),4)),i.setAttribute("skinWeight",new at(new Uint8Array(n,t.sw,t.n*4),4,!0)),t.uv!==void 0&&i.setAttribute("uv",new at(new Uint16Array(n,t.uv,t.n*2),2,!0)),i.setIndex(new at(new Uint16Array(n,t.idx,t.t*3),1)),i.boundingSphere=new Xn(new F(0,.8,0),2.2),ki[e]=i;let o=An.lod[e];if(o)for(let a in o)km[e+a]=new at(new Uint16Array(n,o[a][0],o[a][1]*3),1)}return Um=Promise.all(Object.entries(An.tex).map(([e,[t,i]])=>{let s=ar[e]=new ln,r=new Image;return s.flipY=!1,s.anisotropy=4,s.wrapS=s.wrapT=Ii,/^(nrm|hn)/.test(e)||(s.colorSpace=Vt),s.minFilter=qn,new Promise(o=>{r.onload=()=>{s.image=r,s.needsUpdate=!0,o()},r.onerror=()=>o(),r.src=URL.createObjectURL(new Blob([new Uint8Array(n,t,i)],{type:"image/webp"}))})})),Um}function Zw(n,e,t,i){let s=An.kinds[n],[r,o,a]=s.eye,l=Vm[n],c=t[i],A=t[i+1],u=t[i+2],h=rf(c),f=c<0?-1:1,d=Rn(-.03,.03,u-a+.06),v=c,g=A,p=u,x=Rn(o-.16,o-.1,A);if(e.jaw){let b=x*Rn(o-.02,o-.075,A)*Rn(o-.135,o-.1,A);v+=f*b*e.jaw*.01*Rn(0,.03,h)}if(e.wide&&(v+=c*x*e.wide*.07),e.chin){let b=Zn(A-(o-.112),.026)*Zn(c,.034)*Rn(a-.06,a-.01,u);g-=b*e.chin*.008,p+=b*e.chin*.004}if(e.nose){let b=Zn(A-(o+l.ny),.018)*Zn(c,.02)*Rn(a+.004,a+.018,u);v+=c*b*e.nose*.38,p+=b*e.nose*.004}if(e.tip){let b=Zn(A-(o+l.ny+.004),.012)*Zn(c,.013)*Rn(a+.01,a+.024,u);g+=b*e.tip*.005}if(e.lips){let b=A-(o+l.my),w=Zn(b,.012)*Zn(c,.026)*Rn(a-.01,a+.005,u);p+=w*e.lips*.004,g+=b*w*e.lips*.35}if(e.cheek){let b=Zn(A-(o-.03),.026)*Zn(h-.045,.022)*Rn(a-.05,a-.01,u);v+=f*b*e.cheek*.005,p+=b*e.cheek*.004}if(e.eye){let b=h-r,w=A-o,E=Wa(b,w),S=Zn(E,.026)*Rn(a-.03,a,u);v+=f*b*S*e.eye*.26,g+=w*S*e.eye*.3}t[i]=v,t[i+1]=g,t[i+2]=p}function SA(n,e,t){let i=n+JSON.stringify(t||0);if(sf[i])return sf[i];let s=ki[n].clone(),r=s.attributes.position=new at(new Float32Array(ki[n].attributes.position.array),3),o=r.array,a=r.count;if(t)for(let l=0;l<a;l++)Zw(e,t,o,l*3);if(n.startsWith("skin")||n.startsWith("brows")){let l=An.kinds[e],[c,A,u]=l.eye,h=l.r,f=Vm[e],d=new Float32Array(a*3),v=new Float32Array(a*3),g=.5,p=-.42;for(let x=0;x<a;x++){let b=x*3,w=o[b],E=o[b+1],S=o[b+2];if(E<A-.13||n[0]==="b"&&E>A+(e==="M"?.011:.0175))continue;let m=w<0?-1:1,y=rf(w),P=(y-c)/h,T=E-A,B=S-u,L=Wa(T,B),k=Wa(y-c,T,B)/h;if(k<1.7&&B>-.2*h&&rf(P)<1.25){let Q=Yw(T,B),H=Gm(0,1-P*P*.62),q=g*H+.02,U=Q>p*H-.02?1-Rn(q+.05,q+.62,Q):0,z=Q>q-.4?1:0,V=Q-U*z*(q-p*H)*Rn(1.7,1.25,k);U*z>0&&(d[b+1]=L*Jw(V)-T,d[b+2]=L*qw(V)-B+U*.0012)}let I=Zn(Wa(y-f.mx-.003,(E-A-f.my)*1.1),.017)*Rn(u-.035,u-.005,S);v[b]=m*I*.0062,v[b+1]=I*.0075,v[b+2]=-I*.0028;let G=Zn(Wa(y-.04,E-A+.04),.022)*Rn(u-.05,u-.01,S);v[b+1]+=G*.003,v[b+2]+=G*.0022}s.setAttribute("dB",new at(d,3)),s.setAttribute("dS",new at(v,3))}return sf[i]=s}function Qa(n,e,t,i,s,r){let o=new Cs({roughness:.6,metalness:0,envMapIntensity:.85,...t});return o.userData.u=n,o.onBeforeCompile=a=>{Object.assign(a.uniforms,n),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 za; ${Nm} uniform float blink,smile,brow; uniform float eyeY; ${e==="skin"||e==="brow"?"attribute vec3 dB,dS;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest=position;vRestN=normal;vZA=vec2(za.x,za.y/255.);if(za.x>3.5&&za.x<4.5)transformed.y=min(transformed.y,.090);${i}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
${Nm} uniform float eyeY; uniform vec3 cSkin,cA,cB,cShorts,cSock,cBoot,cSole,cBand,cHair,cIris,cGlove,rimC,arm0,hand0; uniform float rimP,glow,gloved,sleeves,bootK,armX,cuff; uniform vec2 look; uniform sampler2D kit; float gRough;
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}`).replace("#include <map_fragment>",t.map?e==="eye"?"vec4 tx0=texture2D(map,vMapUv-vec2(look.x,-look.y)*7.);":"vec4 tx0=texture2D(map,vMapUv);":"").replace("#include <color_fragment>",s).replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+jw).replace("#include <opaque_fragment>",`outgoingLight+=glow*diffuseColor.rgb;
#include <opaque_fragment>
 gl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(2.5));`)},o.customProgramCacheKey=()=>"hero-"+e+(t.map?1:0),o}function sM(n){let t=n.tex||1,i=document.createElement("canvas");i.width=512*2*t,i.height=512*t;let s=i.getContext("2d");s.scale(t,t);for(let o=0;o<2;o++){if(s.save(),s.beginPath(),s.rect(o*512,0,512,512),s.clip(),s.translate(o*512,0),s.fillStyle=n.a,s.fillRect(0,0,512,512),s.fillStyle=n.b,n.style==="stripes")for(let A=-2;A<=2;A++)s.fillRect(512/2+A*84-20,0,40,512);if(n.style==="hoops")for(let A=0;A<5;A++)s.fillRect(0,70+A*104,512,46);if(n.style==="sash"&&(s.save(),s.translate(512/2,512/2),s.rotate(o?.72:-.72),s.fillRect(-512,-42,512*2,84),s.restore()),n.style==="half"&&s.fillRect(o?0:512/2,0,512/2,512),n.style==="chev"&&(s.lineWidth=40,s.strokeStyle=n.b,s.beginPath(),s.moveTo(60,130),s.lineTo(512/2,250),s.lineTo(452,130),s.stroke()),n.style==="bolt"){s.globalAlpha=.9,s.beginPath();for(let[A,u]of[[330,0],[180,250],[260,250],[190,512],[380,200],[290,200],[400,0]])s.lineTo(o?512-A:A,u);s.fill(),s.globalAlpha=1}if(n.style==="fade"){let A=s.createLinearGradient(0,150,0,512);A.addColorStop(0,n.a),A.addColorStop(1,n.b),s.fillStyle=A,s.fillRect(0,0,512,512)}let a=String(n.number),l=n.ink||"#fff",c=n.outline||"rgba(0,0,0,.55)";s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",o?(s.font="400 232px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=20,s.strokeStyle=c,s.strokeText(a,512/2,262),s.fillStyle=l,s.fillText(a,512/2,262),n.name&&(s.font="400 48px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=9,s.strokeText(n.name.toUpperCase().slice(0,9),512/2,112),s.fillText(n.name.toUpperCase().slice(0,9),512/2,112))):(s.font="400 84px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=12,s.strokeStyle=c,s.strokeText(a,512/2,235),s.fillStyle=l,s.fillText(a,512/2,235),s.save(),s.translate(338,150),s.fillStyle=l,s.beginPath(),s.moveTo(-24,-26),s.lineTo(24,-26),s.lineTo(24,6),s.quadraticCurveTo(20,26,0,34),s.quadraticCurveTo(-20,26,-24,6),s.fill(),s.fillStyle=n.a,s.font="400 38px Lilita One, Lilita, Arial Black",s.fillText("K",0,2),s.restore()),s.restore()}let r=new Li(i);return r.colorSpace=Vt,r.anisotropy=4,r.addEventListener("dispose",()=>{i.width=i.height=1}),r}function oM(n){if(n.kind)return n;let e=n.girl?"F":"M",t=rM((n.name||"")+(n.head||"")+n.skin+n.hairColor+(n.name?"":n.number||"")),i={},[s,r]=(n.head||(e==="F"?["zuri","ruby","lina"]:["kian","mika","kofi","max"])[t%(e==="F"?3:4)]).split("+"),o=Om[s]||{};if(r){let[A,u]=r.split("*"),h=Om[A]||{},f=+u||.5;for(let d of new Set([...Object.keys(o),...Object.keys(h)]))i[d]=(o[d]||0)*(1-f)+(h[d]||0)*f}else i={...o};let a=n.hair==="none"?"none":e==="F"?{short:"parted",side:"long",mop:"long",tail:"knot",puffs:"buns",curly:"curls",flat:"buzz"}[n.hair]||"long":{short:n.head==="kian"&&/e3ae85/i.test(n.skin)?"spikes":["parted","buzz","parted","curls","spikes","long"][t%6],side:"parted",mop:["long","curls"][t%2],tail:"knot",puffs:"curls",curly:"curls",flat:"buzz"}[n.hair]||"parted",l=new Te(n.skin||"#d69c7c"),c=Math.max(l.r,l.g,l.b);return c>.56&&l.multiplyScalar(.56/c+(1-.56/c)*.25),{...n,skin:l,kind:e,hair:a,face:Object.keys(i).length?i:null,beard:n.beard??(e==="M"&&!!n.name&&!n.hero&&t%7===3),headS:1.08}}var ki,km,ar,Um,nf,Ww,Hm,Xw,rf,Yw,qw,Jw,Gm,Kw,Wa,Rn,Zn,sf,Vm,Nm,jw,$w,eM,tM,nM,iM,Om,rM,aM,EA,Qm=ct(()=>{wn();za();tf();ki={},km={},ar={},Um=Promise.resolve(),nf=n=>An.names.indexOf(n);Ww=(n,e,t)=>{let i=km[e+t];if(!i)return n;let s="_"+t;if(n[s])return n[s];let r=new Tt;for(let o in n.attributes)r.setAttribute(o,n.attributes[o]);return r.setIndex(i),r.boundingSphere=n.boundingSphere,n[s]=r},Hm=n=>ki[n],{exp:Xw,abs:rf,atan2:Yw,cos:qw,sin:Jw,max:Gm,min:Kw,hypot:Wa}=Math,Rn=(n,e,t)=>(t=Kw(1,Gm(0,(t-n)/(e-n))),t*t*(3-2*t)),Zn=(n,e)=>Xw(-n*n/(e*e)),sf={},Vm={M:{my:-.0735,mx:.0215,ny:-.04},F:{my:-.069,mx:.0195,ny:-.037}};Nm="varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;",jw="float aoV=vZA.y; reflectedLight.indirectDiffuse*=aoV; reflectedLight.indirectSpecular*=aoV*aoV; reflectedLight.directDiffuse*=mix(1.,aoV,.55); float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.)*saturate(normal.y*.5+.6); reflectedLight.indirectSpecular+=rimC*rim*rimP*aoV*(.30+.70*diffuseColor.rgb);";$w=`gRough=.52; vec3 k0=tx0.rgb/.337; diffuseColor.rgb=cSkin*mix(vec3(dot(k0,vec3(.3,.5,.2))),k0,.75); float ax=abs(vRest.x);
 if(ax>armX-.02&&vRest.y<1.2){ float al=dot(vec3(ax,vRest.y,vRest.z)-hand0,vec3(.5736,-.8192,0.)); if(sleeves>.5&&al<-.012){diffuseColor.rgb=al>-.035?cB:cA;gRough=.74;}
  if(gloved>.5&&al>-.030){ vec3 c=mix(cGlove,cB,smoothstep(.0,.0015,.007-abs(al+.012))); c=mix(c,cA,smoothstep(.001,.0,length(vec2(al-.052,vRest.z-hand0.z))-.016)); diffuseColor.rgb=c; gRough=.62; } }`,eM=`#define sst smoothstep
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
 if(!gl_FrontFacing) c*=.6; diffuseColor.rgb=c;`,tM="gRough=.46; vec3 g=tx0.rgb/.216; diffuseColor.rgb=cHair*mix(vec3(1.),g,.9)+cHair*.12;",nM="gRough=.6; vec3 g=tx0.rgb/.216; float up=smoothstep(eyeY+.0165,eyeY+.0185,vRest.y); diffuseColor.rgb=mix(vec3(.018,.012,.011),cHair*mix(vec3(1.),g,.9)*.8+cHair*.05,up);",iM="gRough=.12; vec3 e=tx0.rgb; float s0=max(e.r,max(e.g,e.b))-min(e.r,min(e.g,e.b)); float l0=dot(e,vec3(.3,.5,.2)); float ir=(1.-smoothstep(.12,.24,l0)); vec3 col=cIris*(l0*13.+.10); vec3 pu=vec3(.012); diffuseColor.rgb=mix(e*vec3(1.75,2.05,2.1),mix(pu,col,smoothstep(.010,.035,s0)),ir);";Om={kian:{jaw:-.3,eye:.3,chin:-.2},mika:{wide:.3,eye:.1,nose:-.2,chin:-.4},kofi:{nose:.7,lips:.7,jaw:.3,eye:.2},max:{jaw:.9,wide:.4,chin:.5,nose:.4},zuri:{eye:.6,lips:.7,nose:.5,cheek:.3},ruby:{eye:.5,nose:-.4,tip:.7,cheek:.5},lina:{eye:.4,wide:.2,nose:-.2,lips:.2}},rM=n=>{let e=7;for(let t of String(n))e=(e*31+t.charCodeAt(0))%9973;return e};aM={parted:1,buzz:1,spikes:1,curls:1,long:2,buns:2,knot:2},EA=class{constructor(e){this.look=e;let t=oM(e),i=this.kind=t.kind,s=Va(i),r=(p,x)=>({value:new Te(p||x)}),o=t.hair,a=t.face,l=this.u={cSkin:r(t.skin,"#d69c7c"),cA:r(t.a,"#ffffff"),cB:r(t.b,"#dddddd"),cShorts:r(t.shorts,"#ffffff"),cSock:r(t.socks,"#ffffff"),cBoot:r(t.boots,"#f4f7fb"),cSole:r(t.sole,"#f4f7fb"),cBand:r(t.band,"#ffffff"),cHair:r(t.hairColor,"#2a1a12"),cIris:r(t.iris,"#5b3a1e"),cGlove:r(t.gloves,"#ffffff"),gloved:{value:t.gloves?1:0},sleeves:{value:t.sleeves?1:0},bootK:{value:t.bootKind??-1},armX:{value:s.rest[nf("armL")].x},cuff:{value:i==="M"?.118:.103},arm0:{value:s.rest[nf("armL")]},hand0:{value:s.rest[nf("handL")]},eyeY:{value:An.kinds[i].eye[1]-(i==="M"?.0065:0)},rimC:r("#9cc8ff"),rimP:{value:.55},glow:{value:0},kit:{value:sM(t)},blink:{value:0},smile:{value:.15},brow:{value:0},look:{value:new Pe}};this.bones=MA(i),this.group=new Fn,this.tilt=new Fn,this.group.add(this.tilt),this.skel=new la(this.bones,Dm(i));for(let p of this.bones)this.tilt.add(p);let c=Qa(l,"skin",{map:ar["skin"+i],normalMap:ar["nrm"+i],normalScale:new Pe(.9,.9)},"transformed+=dB*blink+dS*smile;",$w),A=Qa(l,"cloth",{},"",eM),u=p=>Qa(l,"hair",{map:ar["hair"+p],normalMap:ar["hn"+p],side:p===2?Qt:Fi},"",tM),h=Qa(l,"brow",{map:ar.hair1},"transformed+=dB*blink;transformed.y+=brow*.006*(1.-smoothstep(.0,.05,abs(position.x)))-brow*.002+smile*.0012*step(eyeY+.017,position.y);",nM),f=Qa(l,"eye",{map:ar.eye},"",iM);this.mats=[c,A,h,f],this.parts=[];let d=(p,x,b,w)=>{let E=new aa(x,b);return E.bind(this.skel,new Ge),E.frustumCulled=!1,E.castShadow=!!w,E.receiveShadow=!w,this.tilt.add(E),w||this.parts.push([E,x,p]),E};if(this.body=d("skin"+i,SA("skin"+i,i,a),c),this.eyes=d("eyes"+i,SA("eyes"+i,i,a),f),this.brows=d("brows"+i,SA("brows"+i,i,a),h),d("kit"+i,ki["kit"+i],A),o!=="none"){let p=u(aM[o]),x=`hair${i}_${o}`;this.mats.push(p),this.hair=d(x,ki[x],p)}if(t.beard){let p=u(1);this.mats.push(p),d("beardM",SA("beardM",i,a),p)}t.band&&d("",ki[`band${i}_${o}`]||ki[`band${i}_buzz`],A);let v=new Un({colorWrite:!1,depthWrite:!1});this.shadow=d("",ki["low"+i],v,!0),this.mats.push(v),this.mat=c;let g=c.dispose.bind(c);c.dispose=()=>{g();for(let p of this.mats)p!==c&&p.dispose()},this.headS=t.headS||1,this.pose=sn(),this.group.scale.setScalar(t.scale||1),this.nextBlink=1+Math.random()*3,this.lv=2}detail(e){let t=e===0?0:e?2:1;if(t===this.lv)return;this.lv=t;let i=["far","mid",""][t];for(let[s,r,o]of this.parts)s.geometry=i&&o?Ww(r,o,i):r;this.brows.visible=t>0,this.shadow.geometry=ki[(t?"low":"tiny")+this.kind]}set(e,t,i,s){this.pose=e,this.group.position.set(t,0,i),this.group.rotation.y=s,this.tilt.position.y=e[R.ry],this.tilt.rotation.set(e[R.rpitch],0,e[R.rroll]),this.bones[7].scale.setScalar(1),this.bones[10].scale.setScalar(1),bA(this.bones,e,this.kind),this.bones[Fm].scale.setScalar(this.headS)}face(e,t){this.nextBlink-=t;let i=this.u;this.nextBlink<0&&(i.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI),this.nextBlink<-.16&&(this.nextBlink=1.5+Math.random()*4,i.blink.value=0))}}});var TA=ct(()=>{Qm()});function CA(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Tt;l.morphTargetsRelative=a;let c=0;for(let A=0;A<n.length;++A){let u=n[A],h=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==n[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of morph attributes."),null;if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,A),c+=d}}if(t){let A=0,u=[];for(let h=0;h<n.length;++h){let f=n[h].index;for(let d=0;d<f.count;++d)u.push(f.getX(d)+A);A+=n[h].attributes.position.count}l.setIndex(u)}for(let A in r){let u=Xm(r[A]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" attribute."),null;l.setAttribute(A,u)}for(let A in o){let u=o[A][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[A]=[];for(let h=0;h<u;++h){let f=[];for(let v=0;v<o[A].length;++v)f.push(o[A][v][h]);let d=Xm(f);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" morphAttribute."),null;l.morphAttributes[A].push(d)}}}return l}function Xm(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let A=n[c];if(e===void 0&&(e=A.array.constructor),e!==A.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=A.itemSize),t!==A.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=A.normalized),i!==A.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=A.gpuType),s!==A.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=A.count*t}let o=new e(r),a=new at(o,t,i),l=0;for(let c=0;c<n.length;++c){let A=n[c];if(A.isInterleavedBufferAttribute){let u=l/t;for(let h=0,f=A.count;h<f;h++)for(let d=0;d<t;d++){let v=A.getComponent(h,d);a.setComponent(h+u,d,v)}}else o.set(A.array,l);l+=A.count*t}return s!==void 0&&(a.gpuType=s),a}var Ym=ct(()=>{wn()});var uo,of=ct(()=>{uo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var jn,lM,af,cM,Fs,fo=ct(()=>{wn();jn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},lM=new is(-1,1,1,-1,0,1),af=class extends Tt{constructor(){super(),this.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Bt([0,2,0,0,2,0],2))}},cM=new af,Fs=class{constructor(e){this._mesh=new We(cM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,lM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var PA,qm=ct(()=>{wn();fo();PA=class extends jn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ct?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Mi.clone(e.uniforms),this.material=new Ct({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Fs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var Xa,BA,Jm=ct(()=>{fo();Xa=class extends jn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},BA=class extends jn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var RA,Km=ct(()=>{wn();of();qm();Jm();RA=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Pe);this._width=i.width,this._height=i.height,t=new Ft(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Yt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new PA(uo),this.copyPass.material.blending=ss,this.timer=new _a}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Xa!==void 0&&(o instanceof Xa?i=!0:o instanceof BA&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var IA,Zm=ct(()=>{wn();fo();IA=class extends jn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Te}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}});var jm,$m=ct(()=>{wn();jm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Te(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var po,e0=ct(()=>{wn();fo();of();$m();po=class n extends jn{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Pe(e.x,e.y):new Pe(256,256),this.clearColor=new Te(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ft(r,o,{type:Yt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let A=0;A<this.nMips;A++){let u=new Ft(r,o,{type:Yt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+A,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let h=new Ft(r,o,{type:Yt,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+A,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),o=Math.round(o/2)}let a=jm;this.highPassUniforms=Mi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ct({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let A=0;A<this.nMips;A++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[A])),this.separableBlurMaterials[A].uniforms.invSize.value=new Pe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Mi.clone(uo.uniforms),this.blendMaterial=new Ct({uniforms:this.copyUniforms,vertexShader:uo.vertexShader,fragmentShader:uo.fragmentShader,premultipliedAlpha:!0,blending:rs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Te,this._oldClearAlpha=1,this._basic=new Un,this._fsQuad=new Fs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Pe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Ct({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Pe(.5,.5)},direction:{value:new Pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Ct({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};po.BlurDirectionX=new Pe(1,0);po.BlurDirectionY=new Pe(0,1)});var Ya,t0=ct(()=>{Ya={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var DA,n0=ct(()=>{wn();fo();t0();DA=class extends jn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Mi.clone(Ya.uniforms),this.material=new Zr({name:Ya.name,uniforms:this.uniforms,vertexShader:Ya.vertexShader,fragmentShader:Ya.fragmentShader}),this._fsQuad=new Fs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ze.getTransfer(this._outputColorSpace)===ft&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ma?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ba?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Sa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ea?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ca?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===nr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ta&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var mo=ct(()=>{tf()});function LA(n){let e=n>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296)}function vo(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function cf(n,e){let t=new Li(n);return t.colorSpace=Vt,t.anisotropy=4,e&&(t.wrapS=t.wrapT=Ii,t.repeat.set(e[0],e[1])),t}function qa(n,e){let t=n.index?n.toNonIndexed():n,i=new Te(e),s=t.attributes.position.count,r=new Float32Array(s*3);for(let o=0;o<s;o++)r[o*3]=i.r,r[o*3+1]=i.g,r[o*3+2]=i.b;return t.setAttribute("color",new at(r,3)),t}function AM(){let n=new Ct({side:nn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Te},mid:{value:new Te},low:{value:new Te},sunDir:{value:new F},sunCol:{value:new Te},stars:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",fragmentShader:`uniform vec3 top, mid, low, sunCol, sunDir; uniform float stars; varying vec3 vDir;
      float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,45.164)))*43758.5453); }
      void main(){ float y = vDir.y;
        vec3 c = mix(low, mid, smoothstep(-0.02, 0.18, y)); c = mix(c, top, smoothstep(0.18, 0.75, y));
        float s = max(dot(vDir, normalize(sunDir)), 0.);
        c += sunCol * (pow(s, 600.) * 2.5 + pow(s, 12.) * 0.25) * (1. - stars);
        if (stars > 0.) { vec3 q = vDir * 130., f = fract(q) - .5; float id = h(floor(q)); float st = step(0.985, id) * smoothstep(.22, .0, length(f)) * smoothstep(0.04, 0.3, y) * (.35 + .65 * fract(id * 517.)); c += vec3(st) * stars * 0.9; }
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),e=new We(new ns(400,32,16),n);return e.renderOrder=-10,e.frustumCulled=!1,e}function s0(n){let e=new Cs({color:16777215,roughness:.92,metalness:0,envMapIntensity:.35});return e.onBeforeCompile=t=>{t.uniforms.gA=go.a,t.uniforms.gB=go.b,t.uniforms.gW=go.w,t.vertexShader=`varying vec3 vG;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vG=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=`varying vec3 vG; uniform vec3 gA, gB; uniform float gW; float gh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}
`+t.fragmentShader.replace("#include <color_fragment>",`float gd=length(vViewPosition),near=smoothstep(26.,4.,gd),mid=smoothstep(75.,14.,gd);
       float band=smoothstep(-.06,.06,sin(vG.z*3.14159/5.5)); float cross_=smoothstep(-.06,.06,sin(vG.x*3.14159/5.5));
       vec3 g=mix(gA,gB,band*.75+cross_*.25);
       float n=gn(vG.xz*.35)*.6+gn(vG.xz*1.3)*.4; g*=.84+.32*n; g=mix(g,g*vec3(1.28,1.08,.70),smoothstep(.55,.9,gn(vG.xz*.21+7.))*.35*gW);
       float b1=gn(vG.xz*vec2(62.,20.)),b2=gn(vG.zx*vec2(88.,31.)+3.); g*=mix(1.,.74+.52*b1*b2*1.9,near*.85); g*=mix(1.,.86+.28*gn(vG.xz*9.),mid);
       float wear=smoothstep(1.7,.2,length((vG.xz-vec2(0.,.55))*vec2(.42,1.15)))*.55+smoothstep(.55,.1,length(vG.xz-vec2(0.,11.12)))*.5; g=mix(g,vec3(.23,.19,.085)*(.8+.4*b1),wear*gW*(.45+.55*gn(vG.xz*6.)));
       diffuseColor.rgb=g${n?"*.72":""};`)},e.customProgramCacheKey=()=>"grass"+!!n,e}function hM(){let e=[],t=(a,l,c,A)=>{let u=c-a,h=A-l,f=Math.hypot(u,h),d=new cn(f,.12);d.rotateX(-Math.PI/2),d.rotateY(-Math.atan2(h,u)),d.translate((a+c)/2,.012,(l+A)/2),e.push(d)},i=(a,l,c,A,u,h=40)=>{for(let f=0;f<h;f++){let d=A+(u-A)*f/h,v=A+(u-A)*(f+1)/h;t(a+Math.cos(d)*c,l+Math.sin(d)*c,a+Math.cos(v)*c,l+Math.sin(v)*c)}},s=(a,l,c,A)=>{t(-a/2,c,-a/2,c+l*A),t(a/2,c,a/2,c+l*A),t(-a/2,c+l*A,a/2,c+l*A)};for(let[a,l]of[[0,1],[$n,-1]]){t(-In/2,a,In/2,a),s(40.32,16.5,a,l),s(18.32,5.5,a,l);let c=a+11*l,A=Math.acos(5.5/9.15);l>0?i(0,c,9.15,Math.PI/2-(Math.PI/2-A),Math.PI/2+(Math.PI/2-A),24):i(0,c,9.15,-Math.PI/2-(Math.PI/2-A),-Math.PI/2+(Math.PI/2-A),24);let u=new da(.13,16);u.rotateX(-Math.PI/2),u.translate(0,.012,c),e.push(u);for(let h of[-1,1])i(h*In/2,a,1,l>0?h>0?Math.PI/2:0:h>0?Math.PI:-Math.PI/2,l>0?h>0?Math.PI:Math.PI/2:h>0?1.5*Math.PI:0,8)}t(-In/2,0,-In/2,$n),t(In/2,0,In/2,$n),t(-In/2,$n/2,In/2,$n/2),i(0,$n/2,9.15,0,Math.PI*2,64);let r=CA(e.map(a=>a.index?a.toNonIndexed():a).map(a=>(a.deleteAttribute("uv"),a.deleteAttribute("normal"),a)));r.computeVertexNormals();let o=new We(r,new Nn({color:16185070,transparent:!0,opacity:.92,depthWrite:!1}));return o.receiveShadow=!0,o.renderOrder=1,o}function uM(){let n=vo(64,64),e=n.getContext("2d");e.clearRect(0,0,64,64),e.strokeStyle="rgba(255,255,255,1)",e.lineWidth=5,e.beginPath(),e.moveTo(0,32),e.lineTo(32,0),e.lineTo(64,32),e.lineTo(32,64),e.closePath(),e.stroke();let t=new Li(n);return t.wrapS=t.wrapT=Ii,t}function fM(){let n=new Fn,e=new Cs({color:16777215,emissive:3818064,roughness:.28,metalness:.05}),t=new ts(lr,lr,Us+lr,16);for(let d of[-1,1]){let v=new We(t,e);v.position.set(d*Lt,(Us+lr)/2,0),v.castShadow=!0,n.add(v)}let i=new We(new ts(lr,lr,Us*0+Lt*2+lr*2,16),e);i.rotation.z=Math.PI/2,i.position.set(0,Us,0),i.castShadow=!0,n.add(i);let s=new Nn({color:14278115}),r=d=>new ts(d,d,1,8),o=(d,v,g=.025)=>{let p=new We(r(g),s),x=new F().subVectors(v,d);p.scale.y=x.length(),p.position.copy(d).addScaledVector(x,.5),p.quaternion.setFromUnitVectors(new F(0,1,0),x.normalize()),n.add(p)};for(let d of[-1,1])o(new F(d*Lt,Us,0),new F(d*Lt,2.1,-1.1)),o(new F(d*Lt,2.1,-1.1),new F(d*Lt,0,-Ai)),o(new F(d*Lt,.02,0),new F(d*Lt,.02,-Ai),.02);o(new F(-Lt,.02,-Ai),new F(Lt,.02,-Ai),.02);let a={uHit:{value:new F(0,1,-5)},uDir:{value:new F(0,0,-1)},uAmp:{value:0}},l=new Nn({map:uM(),emissive:2897476,transparent:!0,alphaTest:.35,side:Qt,color:16777215});l.onBeforeCompile=d=>{Object.assign(d.uniforms,a),d.vertexShader=`uniform vec3 uHit, uDir; uniform float uAmp;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       vec4 wpN = modelMatrix * vec4(transformed, 1.);
       float dN = distance(wpN.xyz, uHit);
       float fall = exp(-dN * dN * 1.6);
       float edge = smoothstep(0.0, 0.25, wpN.y) * smoothstep(0.0, 0.4, ${Lt.toFixed(2)} - abs(wpN.x) + 0.3);
       transformed += uDir * uAmp * fall * edge;`)};let c=[],A=(d,v,g,p,x)=>{let b=new cn(1,1,v,g),w=b.attributes.position,E=b.attributes.uv;for(let S=0;S<w.count;S++){let m=E.getX(S),y=E.getY(S),P=new F().lerpVectors(d[0],d[1],m),T=new F().lerpVectors(d[3],d[2],m),B=new F().lerpVectors(P,T,y);w.setXYZ(S,B.x,B.y,B.z),E.setXY(S,m*p,y*x)}b.computeVertexNormals(),c.push(b)},u=(d,v,g)=>new F(d,v,g),h=2.1;A([u(-Lt,0,-Ai),u(Lt,0,-Ai),u(Lt,h,-Ai),u(-Lt,h,-Ai)],30,12,50,15),A([u(-Lt,h,-Ai),u(Lt,h,-Ai),u(Lt,Us,0),u(-Lt,Us,0)],30,10,50,14);for(let d of[-1,1])A([u(d*Lt,0,0),u(d*Lt,0,-Ai),u(d*Lt,h,-Ai),u(d*Lt,Us,0)],10,12,14,16);let f=new We(CA(c),l);return f.castShadow=!1,n.add(f),n.userData.mesh=f,n.userData.net=a,n}function dM(n){let e=vo(2048,128),t=e.getContext("2d");n.forEach(([s,r,o],a)=>{t.fillStyle=r,t.fillRect(a*512,0,512,128),t.fillStyle=o,t.font="400 66px Lilita, Arial Black, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(s,a*512+256,68,480)});let i=cf(e);return i.wrapS=Ii,i}function pM(n){let e=Hm("crowd"),t=e.attributes.position.count,i=MA("C");bA(i,n,"C");for(let d of i)d.updateMatrix();let s=An.names.map(d=>new F(...An.kinds.C.bones[d])),r=new Float32Array(t*3),o=new Float32Array(t*3),a=new Float32Array(t),l=new F,c=new F,A=new F,u=new F,h=new F;for(let d=0;d<t;d++){l.fromBufferAttribute(e.attributes.position,d),h.fromBufferAttribute(e.attributes.normal,d),A.set(0,0,0),u.set(0,0,0);for(let v=0;v<4;v++){let g=e.attributes.skinWeight.getComponent(d,v);if(!g)continue;let p=e.attributes.skinIndex.getComponent(d,v);c.copy(l).sub(s[p]).applyMatrix4(i[p].matrix),A.addScaledVector(c,g),c.copy(h).applyQuaternion(i[p].quaternion),u.addScaledVector(c,g)}A.toArray(r,d*3),u.normalize().toArray(o,d*3),a[d]=e.attributes.za.getX(d)}let f=new Tt;return f.setAttribute("position",new at(r,3)),f.setAttribute("normal",new at(o,3)),f.setAttribute("zone",new at(a,1)),f.setIndex(e.index),f}function mM(n,e,t,i){let a=new Ft(1024,192,{generateMipmaps:!0,minFilter:qn,samples:4}),l=new Zs,c=new is(0,8,1.95,0,.1,10);c.position.z=5;let A=new Ct({side:Qt,vertexShader:"attribute float zone;varying float z;varying vec3 n,p;void main(){z=zone;n=normalize(mat3(modelMatrix)*normal);p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float z;varying vec3 n,p;void main(){float l=.45+.55*max(0.,dot(normalize(n),normalize(vec3(.35,.8,.55))))+.12*n.z;vec3 c=z<.5?(p.y>1.46?vec3(0.,0.,1.):vec3(1.,0.,0.)):z<1.5?vec3(0.,1.,0.):vec3(0.,0.,1.);gl_FragColor=vec4(c*l,1.);}"});for(let P=0;P<8;P++){let T=sn(),B=P>3;if(T[R.py]=-.02,T[R.hyaw]=[.3,-.4,.1,0][P%4],T[R.croll]=[.08,-.06,0,.1][P%4],B){let k=[2.75,2.5,2.9,2.2][P-4];T[R.AL]=k,T[R.AR]=P===6?.5:k-.15,T[R.AL+1]=T[R.AR+1]=[.4,.75,.3,.5][P-4],T[R.AL+3]=T[R.AR+3]=[.4,.2,.6,1.2][P-4]}else T[R.AL]=T[R.AR]=[.3,1,.9,.6][P],T[R.AL+3]=T[R.AR+3]=[.4,1.3,1.9,1.5][P],T[R.AL+2]=T[R.AR+2]=[0,.8,1.1,.9][P];let L=new We(pM(T),A);L.position.x=P+.5,L.rotation.y=[.15,-.2,0,.1][P%4],l.add(L)}let u=n.getRenderTarget(),h=n.getClearColor(new Te).clone(),f=n.getClearAlpha();n.setRenderTarget(a),n.setClearColor(0,0),n.clear(),n.render(l,c),n.setRenderTarget(u),n.setClearColor(h,f),l.traverse(P=>P.geometry&&P.geometry.dispose()),A.dispose();let d=new ya,v=new cn(1,1.95);v.translate(0,.975,0),d.index=v.index,d.attributes.position=v.attributes.position,d.attributes.uv=v.attributes.uv;let g=e.length,p=new Float32Array(g*4),x=new Float32Array(g*3),b=new Float32Array(g*3),w=new Float32Array(g*3),E=new Te,S=[1712448,3813205,2109500,2759188,1183248];for(let P=g-1;P>0;P--){let T=t()*(P+1)|0;[e[P],e[T]]=[e[T],e[P]]}e.forEach((P,T)=>{p.set([P[0],P[1]-.62,P[2],P[4]],T*4),E.setHex(r0[t()*r0.length|0]).toArray(x,T*3),E.setHex(o0[t()*o0.length|0]).toArray(b,T*3),E.setHex(S[t()*S.length|0]).toArray(w,T*3)}),d.setAttribute("iA",new _i(p,4)),d.setAttribute("iS",new _i(x,3)),d.setAttribute("iK",new _i(b,3)),d.setAttribute("iD",new _i(w,3)),d.instanceCount=g;let m=new Ct({fog:!0,uniforms:{...Mi.clone(_e.fog),map:{value:a.texture},uTime:i.uTime,uCheer:i.uCheer,uDim:i.uDim},vertexShader:`attribute vec4 iA;attribute vec3 iS,iK,iD;uniform float uTime,uCheer;varying vec2 u;varying vec3 a,b,c;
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
      }`}),y=new We(d,m);return y.frustumCulled=!1,y.userData.total=g,y.userData.share=P=>{d.instanceCount=Math.floor(g*P)},y}function gM(n,e,t,i){let s=new Nn({vertexColors:!0}),r=[],o=[],a=(y,P,T,B,L,k=.85,I=.5,G=1.6,Q=!0)=>{let H=Math.cos(B),q=Math.sin(B),U=(re,Ee,K,le)=>{re.rotateY(B),re.translate(y+Ee*H+le*q,K,P-Ee*q+le*H),r.push(re)};U(qa(new Bn(T,G,.6),2240348),0,G/2,0);for(let re=0;re<L;re++){let Ee=G+re*I,K=.3+re*k;U(qa(new Bn(T,I,k+.02),re%2?2572426:2045044),0,Ee+I/2-I,K+k/2),o.push({cx:y,cz:P,cos:H,sin:q,along:T,y:Ee,z:K+k*.55})}let z=G+L*I,V=.3+L*k;if(U(qa(new Bn(T,z+3,.6),1910864),0,(z+3)/2,V+.3),Q){U(qa(new Bn(T+2,.5,V*.75),3819136),0,z+6,V-V*.37);for(let re=-T/2;re<=T/2;re+=T/6)U(qa(new Bn(.4,6,.4),5858714),re,z+3,V)}};a(0,-9.5,96,Math.PI,16,.85,.5,1.6,!1),a(-In/2-6,30,88,-Math.PI/2,14),a(In/2+6,30,88,Math.PI/2,14),a(0,$n+9.5,96,0,14,.85,.5,1.6,!0),a(-44,-6,22,Math.PI+.75,14,.85,.5,1.6,!1),a(44,-6,22,Math.PI-.75,14,.85,.5,1.6,!1);let l=CA(r),c=new We(l,s);c.receiveShadow=!0,n.add(c);let A=LA(99),u=[];for(let y of o)for(let P=-y.along/2+.4;P<y.along/2-.3;P+=.62){if(A()<.07)continue;let T=P+(A()-.5)*.15,B=y.z+(A()-.5)*.1,L=y.cx+T*y.cos+B*y.sin,k=y.cz-T*y.sin+B*y.cos;u.push([L,y.y,k,A(),Math.atan2(-y.sin,-y.cos)])}let h={uTime:{value:0},uCheer:e,uDim:{value:1}},f=mM(t,u,A,h);n.add(f);let d=[[813496,16777215],[16766474,813496],[15087942,16777215],[3727483,1118481],[16747546,16777215],[8072383,16766474]],v=new cn(2.4,1.5,12,4);v.translate(1.2,0,0);let g=[],p=y=>{let P=vo(64,32),T=P.getContext("2d");T.fillStyle="#"+y[0].toString(16).padStart(6,"0"),T.fillRect(0,0,64,32),T.fillStyle="#"+y[1].toString(16).padStart(6,"0"),T.fillRect(0,11,64,10);let B=new Nn({map:cf(P),side:Qt});return B.onBeforeCompile=L=>{L.uniforms.uTime=h.uTime,L.vertexShader=`uniform float uTime;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
         float k = position.x / 2.4;
         transformed.z += sin(uTime * 4.0 + position.x * 2.5 + modelMatrix[3][0]) * 0.22 * k;
         transformed.y += sin(uTime * 3.0 + position.x * 1.7) * 0.06 * k;`)},B},x=new ts(.05,.05,4,6),b=new Nn({color:13421772});for(let y=0;y<9;y++){let P=-40+y*10,T=1.6+16*.5-.45,B=new We(x,b);B.position.set(P,T+2,-23),n.add(B);let L=new We(v,p(d[y%d.length]));L.position.set(P,T+3.2,-23),n.add(L),g.push(L)}let w=dM(i),E=new Un({map:w}),S=y=>{let P=new Bn(y,.95,.12),T=P.attributes.uv;for(let B=0;B<T.count;B++)T.setX(B,T.getX(B)*y/16);return P};for(let y of[-1,1]){let P=new We(S(23),E);P.position.set(y*18.5,.48,-4.7),n.add(P)}let m=new We(new Bn(14,1.5,.12),new Nn({color:1451866}));m.position.set(0,.74,-4.7),n.add(m);for(let y of[-1,1]){let P=new We(S(56),E);P.position.set(y*(In/2+3.2),.48,26),P.rotation.y=Math.PI/2,n.add(P)}return{screen:m,seats:s,crowd:[f],uni:h,ledTex:w,flags:g}}function vM(n){let e=new Fn,t=new Nn({color:10134706}),i=new Un({color:16776168}),s=(()=>{let o=vo(64,64),a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);return l.addColorStop(0,"rgba(255,250,230,1)"),l.addColorStop(.25,"rgba(255,240,200,0.45)"),l.addColorStop(1,"rgba(255,240,200,0)"),a.fillStyle=l,a.fillRect(0,0,64,64),new Li(o)})(),r=[];for(let[o,a]of[[-52,-22],[52,-22],[-52,70],[52,70]]){let l=new We(new ts(.5,.8,42,8),t);l.position.set(o,21,a),e.add(l);let c=new Fn;c.position.set(o,43,a),c.lookAt(0,0,20);let A=new We(new Bn(8,5,.6),t);c.add(A);for(let h=0;h<4;h++)for(let f=0;f<3;f++){let d=new We(new cn(1.5,1.2),i);d.position.set(-2.8+h*1.85,-1.5+f*1.5,.32),c.add(d)}let u=new Yr(new $s({map:s,transparent:!0,depthWrite:!1,blending:rs,color:16777215}));u.scale.set(26,26,1),u.position.set(o,43,a),e.add(u),r.push(u),e.add(c)}return n.add(e),{group:e,glows:r,lampMat:i}}function xM(n){let e=vo(128,64),t=e.getContext("2d");for(let o=0;o<14;o++){let a=20+Math.random()*88,l=24+Math.random()*18,c=10+Math.random()*14,A=t.createRadialGradient(a,l,0,a,l,c);A.addColorStop(0,"rgba(255,255,255,0.9)"),A.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=A,t.beginPath(),t.arc(a,l,c,0,Math.PI*2),t.fill()}let i=new Li(e),s=[],r=LA(3);for(let o=0;o<9;o++){let a=new Yr(new $s({map:i,transparent:!0,depthWrite:!1,fog:!1})),l=-Math.PI*.95+r()*Math.PI*.9;a.position.set(Math.cos(l)*300,60+r()*70,-Math.abs(Math.sin(l))*300-40),a.scale.set(120+r()*80,40+r()*20,1),n.add(a),s.push(a)}return s}function yM(n,e){let t=new Zs,i=o=>new Te(o);t.add(new We(new ns(10,24,16),new Ct({side:nn,uniforms:{t:{value:i(e.top)},m:{value:i(e.mid)},l:{value:i(e.low)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 t,m,l;void main(){float y=normalize(d).y;vec3 c=y>0.?mix(mix(l,m,smoothstep(0.,.25,y)),t,smoothstep(.2,.8,y)):mix(l*.5,vec3(.07,.17,.05),smoothstep(0.,-.2,y));gl_FragColor=vec4(c,1.);}"})));for(let[o,a]of[[7,5],[-7,5],[7,-4],[-7,-4]]){let l=new We(new cn(2.6,1.3),new Un({side:Qt,color:new Te(13,12.5,11.5).multiplyScalar(.35+.65*e.lamps)}));l.position.set(o,5,a),l.lookAt(0,0,0),t.add(l)}let s=new ro(n),r=s.fromScene(t,.02).texture;return s.dispose(),r}function a0(n,e,t){let i={},s=.2,r=null,o=null,a=null,l=new Zs,c=AM();l.add(c),l.fog=new sa(13625339,90,330);let A=new va(16777215,4482594,1);l.add(A);let u=new Is(16777215,2.5);u.castShadow=e.shadows,u.shadow.mapSize.set(e.shadowSize,e.shadowSize),u.shadow.bias=-4e-4,u.shadow.normalBias=.03,u.shadow.radius=3;let h=u.shadow.camera;h.near=1,h.far=160,h.left=-24,h.right=24,h.top=24,h.bottom=-24,l.add(u,u.target);let f=new We(new cn(In,$n),s0(!1));f.rotation.x=-Math.PI/2,f.position.set(0,0,$n/2),f.receiveShadow=!0,l.add(f);let d=new We(new cn(In+30,$n+30),s0(!0));d.rotation.x=-Math.PI/2,d.position.set(0,-.01,$n/2),d.receiveShadow=!0,l.add(d);let v=new We(new cn(In+70,$n+70),new Nn({color:1844288}));v.rotation.x=-Math.PI/2,v.position.set(0,-.03,$n/2),l.add(v);let g=hM();l.add(g);let p=fM();l.add(p);let x={value:0},b=gM(l,x,n,t),w=vM(l),E=xM(l),S=null,m=null,y={t:{value:0},k:{value:1},w:{value:0}};function P(q){if(q&&!S){let z=new Tt,V=new Float32Array(1100*3),re=LA(17);for(let Ee=0;Ee<1100*3;Ee++)V[Ee]=re();z.setAttribute("position",new at(V,3)),S=new Aa(z,new Ct({transparent:!0,depthWrite:!1,uniforms:y,vertexShader:"uniform float t,k,w;varying float a;void main(){vec3 c=cameraPosition,s=vec3(34.,15.,34.);float v=k>1.5?15.:1.5;vec3 q=position*s;q.y-=t*v*(.8+.4*position.x);q.x+=w*t*(k>1.5?1.4:.8)+(k>1.5?0.:sin(t*.8+position.z*40.)*.6);vec3 o=c+vec3(0.,1.,-12.)-s*.5;q=o+mod(q-o,s);vec4 m=viewMatrix*vec4(q,1.);a=smoothstep(.6,3.,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=clamp((k>1.5?150.:62.)/-m.z,1.5,k>1.5?26.:9.);}",fragmentShader:"uniform float k;varying float a;void main(){vec2 p=gl_PointCoord*2.-1.;float d=k>1.5?(1.-smoothstep(.02,.10,abs(p.x)))*(1.-abs(p.y))*.42:(1.-smoothstep(.35,1.,length(p)))*.9;gl_FragColor=vec4(k>1.5?vec3(.78,.88,1.):vec3(1.),d*a);if(gl_FragColor.a<.01)discard;}"})),S.frustumCulled=!1,l.add(S)}S&&(S.visible=!!q,y.k.value=q||1)}function T(q){if(q&&!m){let U=vo(256,256),z=U.getContext("2d"),V=LA(5);z.fillStyle="#1c6fd0",z.fillRect(0,0,256,256);for(let re=0;re<26;re++)z.fillStyle=re%3?"#3fa35a":"#b79a5c",z.beginPath(),z.ellipse(V()*256,40+V()*176,8+V()*26,6+V()*18,V()*3,0,7),z.fill();z.fillStyle="rgba(255,255,255,.72)";for(let re=0;re<34;re++)z.beginPath(),z.ellipse(V()*256,V()*256,10+V()*34,2+V()*5,V()*.6-.3,0,7),z.fill();m=new We(new ns(20,32,24),new Nn({map:cf(U),emissive:1454170,fog:!1})),m.position.set(-62,62,-210),l.add(m)}m&&(m.visible=!!q)}function B(q){let U=i0[q]||i0.day,z=c.material.uniforms;z.top.value.setHex(U.top),z.mid.value.setHex(U.mid),z.low.value.setHex(U.low),z.sunDir.value.set(...U.sun).normalize(),z.sunCol.value.setHex(U.sunCol),z.stars.value=q==="night"||U.stars?1:0;let V=U.g||lf;go.a.value.set(...V[0]),go.b.value.set(...V[1]),go.w.value=U.g?0:1,g.material.color.setHex(U.line||16185070),b.seats.color.setRGB(...U.seat||[1,1,1]),d.visible=!0,P(U.fall),T(U.earth),l.fog.color.setHex(U.fog),A.color.setHex(U.hemi[0]),A.groundColor.setHex(U.hemi[1]),A.intensity=U.hemi[2],u.color.setHex(U.sunCol),u.intensity=U.sunI,u.userData.dir=new F(...U.sun).normalize(),n.toneMappingExposure=U.exposure,w.glows.forEach(re=>{re.visible=U.lamps>0,re.material.opacity=U.lamps}),U.lamps?w.lampMat.color.setRGB(3.6,3.5,3.2):w.lampMat.color.setHex(12568271),b.uni.uDim.value=U.crowd,l.environment=i[q]||(i[q]=yM(n,U)),l.environmentIntensity=U.env,s=U.bloom,r&&(r.strength=U.bloom),E.forEach(re=>{re.visible=q!=="night"&&!U.stars&&q!=="storm",re.material.color.setHex(q==="sunset"?14256800:16777215)})}function L(q,U){let z=u.userData.dir||new F(.4,.75,-.55);u.target.position.copy(q),u.position.copy(q).addScaledVector(z,70),h.left=-U,h.right=U,h.top=U,h.bottom=-U,h.updateProjectionMatrix()}let k=0,I=0;function G(q,U){let z=p.userData.net;z.uHit.value.set(q[0],q[1],q[2]);let V=new F(U[0],U[1]*.4,U[2]);V.lengthSq()<.01&&V.set(0,0,-1),V.normalize(),z.uDir.value.copy(V),I=Math.min(9,2+Math.hypot(...U)*.35)}function Q(q,U){y.t.value=q,m&&(m.rotation.y=q*.03),b.uni.uTime.value=q,b.ledTex.offset.x=q*.02%1,I+=(-k*60-I*7)*U,k+=I*U,p.userData.net.uAmp.value=k}function H(q,U){if(e.still)return;if(e.glow===!1)return n.render(q,U);o||(o=new RA(n,new Ft(4,4,{type:Yt,samples:4})),a=new IA(q,U),r=new po(new Pe(256,256),s,.55,.95),o.addPass(a),o.addPass(r),o.addPass(new DA));let z=n.getSize(new Pe),V=n.getPixelRatio(),re=z.x+"/"+z.y+"/"+V;re!==o.k&&(o.k=re,o.setPixelRatio(V),o.setSize(z.x,z.y)),a.scene=q,a.camera=U,r.strength=q===l?s:.16,o.render()}return{render:H,quality:e,goal:p,screen:b.screen,crowd:b.crowd,scene:l,setSky:B,wind:q=>{y.w.value=q},aimShadow:L,netHit:G,update:Q,cheer:x,sun:u}}var Lt,Us,lr,Ai,In,$n,i0,lf,go,r0,o0,l0=ct(()=>{wn();Ym();Km();Zm();e0();n0();TA();mo();za();Lt=3.66,Us=2.44,lr=.06,Ai=2;In=68,$n=105;i0={day:{top:3112920,mid:8175858,low:13888763,sun:[.55,.8,.45],sunCol:16773586,sunI:3,hemi:[14085375,6261317,.75],fog:12574967,exposure:1,lamps:0,env:.62,crowd:.92,bloom:.12},sunset:{top:2765944,mid:8017310,low:16752746,sun:[-.75,.5,.55],sunCol:16761994,sunI:2.9,hemi:[15184072,5523546,.62],fog:12084348,exposure:1,lamps:.7,env:.6,crowd:.72,bloom:.26},night:{top:461606,mid:1385052,low:3820186,sun:[.35,.85,.45],sunCol:15922687,sunI:2.9,hemi:[10466559,2765656,.62],fog:1780322,exposure:1.05,lamps:1,env:.55,crowd:.5,bloom:.3},snow:{top:7315408,mid:11850476,low:15791868,sun:[.5,.62,.5],sunCol:16774112,sunI:2,hemi:[15135231,10466504,.8],fog:14477813,exposure:.92,lamps:0,env:.6,crowd:.92,bloom:.06,g:[[.6,.7,.8],[.74,.82,.9]],line:2056132,fall:1,seat:[7,5.5,2.6]},storm:{top:1911872,mid:4413548,low:9083812,sun:[-.4,.8,.45],sunCol:13623534,sunI:1.7,hemi:[11979224,3820612,.85],fog:6715786,exposure:1,lamps:.9,env:.7,crowd:.62,bloom:.26,g:[[.05,.165,.07],[.078,.225,.088]],fall:2,seat:[1.5,1.6,.85]},beach:{top:1282264,mid:6080750,low:16771524,sun:[.55,.8,.35],sunCol:16773324,sunI:3,hemi:[14677247,12622424,.72],fog:13627128,exposure:.95,lamps:0,env:.6,crowd:.95,bloom:.1,g:[[.62,.44,.21],[.74,.55,.29]],line:1533640,seat:[9,4.2,.9]},neon:{top:656416,mid:2821463,low:11545228,sun:[.3,.85,.45],sunCol:15133951,sunI:2.6,hemi:[11902207,1064026,.75],fog:4855654,exposure:1.05,lamps:1,env:.55,crowd:.55,bloom:.42,g:[[.012,.105,.165],[.02,.155,.215]],line:3735536,stars:1,seat:[2.6,.35,1.7]},moon:{top:131848,mid:395282,low:1317424,sun:[-.6,.6,.5],sunCol:16777215,sunI:3.3,hemi:[9413848,3816776,.55],fog:658712,exposure:1.05,lamps:.8,env:.45,crowd:.46,bloom:.3,g:[[.23,.24,.28],[.32,.33,.38]],stars:1,earth:1,seat:[1.7,1.15,.62]}},lf=[[.088,.245,.05],[.135,.335,.07]],go={a:{value:new F(...lf[0])},b:{value:new F(...lf[1])},w:{value:1}};r0=[813496,813496,813496,16777215,16777215,16766474,15087942,16747546,2792847,8072383,3727483,16196997,1118481],o0=[15845283,14724230,13011810,10249796,7293490]});function u0(n){let e=xo(n),t=FA(),i={level:t&&Number.isFinite(t.level)?t.level:1};for(let s in c0.kian){let r=t&&t.heroes[e]&&t.heroes[e].skills?+t.heroes[e].skills[s]:NaN,o=t&&t.coach?+t.coach[s]:0;i[s]=Math.min(10,Math.max(1,Number.isFinite(r)?r:c0[e][s])+(o>0?Math.min(2,o):0))}return i}function UA(n){let e=u0(n),t=i=>Math.max(-.15,Math.min(1,(i-3)/7));return{shot:t(e.shot),dribble:t(e.dribble),pass:t(e.pass),speed:t(e.speed),level:e.level}}function wM(n,e){let t=FA(),i=xo(e),s=t&&t.heroes[i];if(!s||!(s.free>0)||!d0.some(r=>r[0]===n)||!(s.skills[n]<(t.max||8)))return!1;s.free--,s.skills[n]++;try{let r=JSON.parse(localStorage.getItem(A0())||"[]");r.push([i,n]),localStorage.setItem(A0(),JSON.stringify(r)),localStorage.setItem("kickademy.growth."+Ja(),JSON.stringify(t))}catch{return!1}return!0}function p0(n,e){let t=FA();if(!t)return"";let i=xo(n),s=t.heroes[i];if(!s||!s.skills)return"";let r=t.max||8,o=u0(n),a=_M(n),l=t.next?Math.max(4,Math.min(100,Math.round((t.xp-t.from)/(t.next-t.from)*100))):100;return`<div class="hg-top"><b>Level ${o.level}</b>${a?`<p class="hg-free"><b>${a}</b> skill point${a>1?"s":""}! Tap +</p>`:`<span>${t.next?`${t.next-t.xp} XP to level ${o.level+1}`:"Top level!"}</span>`}</div><div class="hg-bar"><i style="width:${l}%"></i></div>${d0.map(([c,A])=>{let u=+s.skills[c]||0,h=o[c]-u;return`<div class="hg-row ${e===c?"up":""}"><b>${A}</b><span role="img" aria-label="${A} ${o[c]} of ${r+2}">${Array.from({length:r+2},(f,d)=>`<i class="${d<u?"on":d<u+h?"co":""}"></i>`).join("")}</span>${a?`<button type="button" data-grow="${c}" ${u>=r?"disabled":""} aria-label="Add a point to ${A}">${u>=r?"Max":"+"}</button>`:""}</div>`}).join("")}`}function m0(n,e="../street-3v3/"){if(!document.getElementById("heroCss")){let i=document.createElement("style");i.id="heroCss",i.textContent=MM,document.head.append(i)}let t=xo(n);return`<div class="hpick"><div class="heroes" role="group" aria-label="Choose your player">${cr.map(i=>`<button type="button" data-hero="${i.id}" aria-pressed="${i.id===t}"><img src="${e}hero-${i.id}.webp" alt="" width="160" height="160">${i.name}<small>${i.role}</small></button>`).join("")}</div><div class="hgrow" data-first="${n||""}">${p0(n)}</div></div>`}var cr,Af,Ja,h0,c0,FA,xo,f0,Ns,d0,A0,_M,MM,hf=ct(()=>{cr=[{id:"kian",name:"Kian",role:"Finisher",look:{head:"kian",skin:"#e3ae85",hair:"short",hairColor:"#2b1b12",iris:"#5a3518",girl:0}},{id:"zuri",name:"Zuri",role:"Rocket",look:{head:"zuri",skin:"#6a3d25",hair:"puffs",hairColor:"#15100e",iris:"#3f2412",girl:1}},{id:"mika",name:"Mika",role:"Wizard",look:{head:"mika",skin:"#eebf96",hair:"side",hairColor:"#17130f",iris:"#3a2414",girl:0}},{id:"ruby",name:"Ruby",role:"Playmaker",look:{head:"ruby",skin:"#f5cdb0",hair:"tail",hairColor:"#a8481c",iris:"#3f7d4a",girl:1,freckles:1}}],Af=null,Ja=()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}},h0=()=>"kickademy.hero."+Ja(),c0={kian:{shot:5,dribble:3,pass:2,speed:3},zuri:{shot:3,dribble:3,pass:2,speed:5},mika:{shot:2,dribble:5,pass:3,speed:3},ruby:{shot:3,dribble:2,pass:5,speed:3}},FA=()=>{try{let n=JSON.parse(localStorage.getItem("kickademy.growth."+Ja())||"null");return n&&typeof n=="object"&&n.heroes?n:null}catch{return null}};xo=(n="kian")=>{let e=Af;try{e=localStorage.getItem(h0())||Af}catch{}return cr.some(t=>t.id===e)?e:n},f0=n=>{if(cr.some(e=>e.id===n)){Af=n;try{localStorage.setItem(h0(),n),localStorage.setItem("kickademy.heroNew."+Ja(),"1")}catch{}}},Ns=n=>{let e=xo(n);return cr.find(t=>t.id===e)},d0=[["shot","Shot"],["dribble","Dribble"],["pass","Pass"],["speed","Speed"]],A0=()=>"kickademy.spend."+Ja(),_M=n=>{let e=FA(),t=e&&e.heroes[xo(n)];return t&&t.free>0?+t.free:0};typeof document<"u"&&document.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-grow]");if(!e)return;let t=e.closest(".hgrow");wM(e.dataset.grow,t.dataset.first||void 0)&&(t.innerHTML=p0(t.dataset.first||void 0,e.dataset.grow),dispatchEvent(new Event("kickademy:grow")))});MM='.heroes{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.heroes button{padding:0 0 6px;border:3px solid transparent;border-radius:16px;overflow:hidden;background:#ffffff1c;color:#fff;font:400 15px/1.15 "Lilita One","Lilita",sans-serif;min-height:0;height:auto;width:auto;display:block;text-align:center;touch-action:manipulation;box-shadow:none}.heroes img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;margin-bottom:4px}.heroes small{display:block;font:700 11px/1.1 Nunito,sans-serif;opacity:.85}.heroes button[aria-pressed=true]{border-color:#ffd23f;background:#ffd23f;color:#1b1f3a}@media(max-height:480px){.heroes{gap:6px}.heroes img{aspect-ratio:1.7;object-position:50% 34%;margin-bottom:2px}.heroes button{font-size:13px;padding-bottom:4px}.heroes small{display:none}}.hpick{display:grid;gap:8px;min-width:0}.hgrow{display:grid;gap:5px;padding:10px 12px;border-radius:16px;background:#0b102e66;color:#fff;text-align:left;font:800 13px/1.2 Nunito,sans-serif}.hgrow:empty{display:none}.hgrow p{margin:0}.hg-top{display:flex;justify-content:space-between;align-items:center;gap:8px}.hg-top>b{font:400 18px/1 "Lilita One","Lilita",sans-serif;color:#ffd23f}.hg-bar{height:9px;border-radius:6px;background:#0006;overflow:hidden}.hg-bar i{display:block;height:100%;border-radius:6px;background:#ffd23f}.hgrow .hg-free{background:#ffd23f;color:#1b1f3a;border-radius:10px;padding:4px 10px;font-size:14px;line-height:1.2}.hg-row{display:flex;align-items:center;gap:8px;min-height:22px}.hg-row>b{width:58px;flex:none;font:400 15px/1 "Lilita One","Lilita",sans-serif}.hg-row>span{flex:1;display:flex;gap:3px}.hg-row>span i{flex:1;height:9px;border-radius:5px;background:#ffffff30}.hg-row>span i.on{background:#ffd23f}.hg-row>span i.co{background:#7cf2c0}.hgrow .hg-row button{flex:none;width:46px;min-width:0;height:44px;min-height:0;padding:0;margin:0;border:0;border-radius:13px;background:#ffd23f;color:#1b1f3a;font:400 24px/1 "Lilita One","Lilita",sans-serif;box-shadow:0 3px 0 #b98a10;touch-action:manipulation}.hgrow .hg-row button[disabled]{background:#ffffff30;color:#fff;box-shadow:none;font-size:14px}@media(max-height:480px){.hgrow{grid-template-columns:1fr 1fr;gap:4px 12px;padding:8px 10px}.hg-top,.hg-bar{grid-column:1/-1}.hg-bar{height:7px}.hgrow .hg-row button{height:40px}.hg-row{display:grid;grid-template-columns:1fr auto;gap:3px 8px;align-items:center}.hg-row>b{width:auto;font-size:14px;align-self:end}.hg-row>span{gap:2px;grid-column:1;align-self:start;width:100%}.hg-row>span i{height:7px}.hgrow .hg-row button{grid-column:2;grid-row:1/3}}@media (prefers-reduced-motion:no-preference){.hg-row.up{animation:hgup .6s}@keyframes hgup{35%{transform:scale(1.05);filter:brightness(1.5)}}}'});var vf={};jg(vf,{CONTACT:()=>v0,DIVE_AT:()=>BM,KICKLEN:()=>CM,angle:()=>bM,cheer:()=>gf,dive:()=>RM,holdBall:()=>IM,idle:()=>hi,key:()=>dt,lerpPose:()=>mf,mix:()=>Ae,poke:()=>FM,run:()=>EM,sat:()=>Ut,slide:()=>LM,ss:()=>se,stepover:()=>NM,strideRate:()=>TM,strike:()=>PM,stumble:()=>UM,throwBall:()=>DM});function dt(n,e){if(e<=n[0][0])return n[0][1];let t=n.length;if(e>=n[t-1][0])return n[t-1][1];let i=0;for(;e>n[i+1][0];)i++;let[s,r]=n[i],[o,a]=n[i+1],l=o-s,c=(e-s)/l,A=i?(a-n[i-1][1])/(o-n[i-1][0])*l:0,u=i<t-2?(n[i+2][1]-r)/(n[i+2][0]-s)*l:0;return r+c*(A+c*(-3*r+3*a-2*A-u+c*(2*r-2*a+A+u)))}function hi(n,e,t=0,i=0){let s=kn(e*2.1+t*3);n.set(sn());let r=.03+i*.05;n[R.py]=-.035-i*.13+s*.004,n[R.px]=kn(e*.9+t)*.012,n[R.cpitch]=.05+i*.42+s*.012,n[R.ppitch]=i*.22,n[R.hpitch]=-i*.05,n[R.pz]=-i*.05;for(let[o,a]of[[R.L,1],[R.R,-1]])n[o]=a*(.105+r),n[o+1]=It,n[o+2]=a*.03,n[o+4]=.22,n[o+6]=.2;for(let o of[R.AL,R.AR])n[o]=.12+i*.55+s*.02,n[o+1]=.16+i*.42,n[o+3]=.35+i*.55,n[o+2]=.3;return n}function SM(n,e,t,i,s){if(n<e){let r=n/e;Si.d=Ae(t,-t,r);let o=se(.62,1,r);Si.y=It+o*(.055+.045*s),Si.t=o*(.75+.25*s)-se(.22,0,r)*(.28-.1*s)}else{let r=(n-e)/(1-e),o=r*r*(3-2*r)*.75+r*.25;Si.d=Ae(-t,t*(1+.12*s*(1-r)),o);let a=kn(ei*pf(1,r*1.18))*(1-r*.35);Si.y=It+.1*(1-se(0,.25,r))*1+i*a,Si.t=Ae(1,-.28,se(.1,.75,r))+s*.55*a*(1-r)}}function EM(n,e,t,i,s,r={}){let o=se(1.2,5.2,e),a=.42+.17*e,l=Ae(.6,.36,se(.5,5,e)),c=a*l,A=Ae(.07,.36,o);n.set(sn());let u=ff(yo*2*s),h=r.low||0,f=0;for(let[v,g]of[[R.L,1],[R.R,-1]]){let p=(s+f++*.5)%1;SM(p,l,c,A,o);let x=Ae(.095,.052,o)+df(t)*.05;n[v]=g*x+t*Si.d,n[v+2]=i*Si.d+.02*o,n[v+1]=Si.y,n[v+3]=Si.t*i,n[v+4]=.1,n[v+6]=.06,g0[f-1]=Si.d/c}let d=g0[0];n[R.py]=-.04-.035*o+.024*o*-u*-1+.008*u-h*.08,n[R.pz]=-.02*o,n[R.pyaw]=-d*.17*o*i,n[R.ppitch]=.1*o,n[R.proll]=.05*o*kn(yo*s+.6),n[R.cpitch]=Ae(.05,.27,o)*NA(.25,i)+h*.25,n[R.cyaw]=d*.24*(.3+.7*o)*i,n[R.croll]=-n[R.proll]*.7,n[R.hpitch]=.02,n[R.hyaw]=0;for(let[v,g]of[[R.AL,-1],[R.AR,1]]){let p=g*d;n[v]=.12*o+p*Ae(.28,.92,o),n[v+1]=Ae(.14,.2,o)+(p<0?.1*o:0),n[v+3]=Ae(.35,1.55,o)+(p>0?.25*o:-.15*o),n[v+2]=.35*o+(p>0?.35*o:0)}return n}function PM(n,e,t){let i=v0[e.style],s=e.foot,r=s>0?R.L:R.R,o=s>0?R.R:R.L,a=s>0?R.AR:R.AL,l=s>0?R.AL:R.AR,c=t/i,A=e.pow??.8,u=kn(e.dir),h=ff(e.dir),f=h,d=-u,v=(G,Q)=>[e.bx+u*G+f*Q,e.bz+h*G+d*Q],g=e.style,p=g==="curl"?1:g==="pass"?1.25:0,x=v(-.03,-s*.21);n[o]=x[0],n[o+2]=x[1]-(e.slip||0),n[o+1]=It+.05*(1-se(.1,.5,c))+(c>1.5?.05*se(1.5,2,c)*A:0),n[o+3]=-.18*(1-se(.2,.55,c))+.5*se(1.35,2,c)*A,n[o+4]=-s*-e.dir*1+0,n[o+6]=.1;let b,w,E,S,m,y=0;g==="pass"?(b=dt([[0,-.18],[.55,-.42],[1,-.1],[1.5,.24],[2.2,.34],[2.9,.05]],c),w=dt([[0,s*.06],[1,0],[2.9,s*.1]],c),E=dt([[0,It],[.55,.2],[1,.125],[1.5,.17],[2.2,.24],[2.9,It]],c),S=-.12,m=se(.2,.8,c)*(1-se(1.8,2.8,c))*78*uf):g==="curl"?(b=dt([[0,-.2],[.55,-.62],[.82,-.38],[1,-.11],[1.35,.3],[1.9,.5],[2.6,.38],[3.2,.05]],c),w=dt([[0,s*.08],[.55,s*.24],[1,s*.015],[1.35,-s*.16],[1.9,-s*.34],[2.6,-s*.22],[3.2,s*.1]],c),E=dt([[0,It],[.55,.4],[.82,.24],[1,.135],[1.35,.33],[1.9,.62],[2.6,.35],[3.2,It]],c),S=dt([[0,0],[.55,.7],[1,.12],[1.9,-.1],[3.2,0]],c),m=se(.3,.9,c)*(1-se(1.3,2.4,c))*52*uf,y=-.18*se(.6,1,c)*(1-se(1.3,2,c))):g==="chip"?(b=dt([[0,-.2],[.55,-.5],[1,-.1],[1.35,.1],[1.9,.16],[2.8,.05]],c),w=0,E=dt([[0,It],[.55,.32],[1,.1],[1.35,.26],[1.9,.34],[2.8,It]],c),S=dt([[0,0],[.55,.6],[1,.05],[1.35,-.55],[2.8,0]],c),m=.12):(b=dt([[0,-.2],[.5,-.66],[.8,-.44],[1,-.115],[1.3,.36],[1.75,.62],[2.5,.42],[3.1,.05]],c),w=dt([[0,s*.08],[.5,s*.16],[1,s*.01],[1.75,-s*.14],[3.1,s*.1]],c),E=dt([[0,It],[.5,.5],[.8,.3],[1,.165],[1.3,.4],[1.75,.74+.12*A],[2.5,.38],[3.1,It]],c),S=dt([[0,0],[.5,1.25],[.85,1.05],[1,.88],[1.3,.8],[1.75,.35],[3.1,0]],c),m=se(.4,.9,c)*(1-se(1.2,2,c))*.24);let P=v(b,w);n[r]=P[0],n[r+2]=P[1],n[r+1]=NA(It*.8,E),n[r+3]=S,n[r+4]=m+s*e.dir,n[r+5]=y,n[r+6]=m*.62+.12*se(.2,.6,c)*(1-se(.9,1.2,c));let T=g==="pass"?.45:g==="chip"?.6:1,B=dt([[0,0],[.5,-.62],[1,.08],[1.6,.55],[3,0]],c)*T;n[R.pyaw]=e.dir*.8-s*-1*B*-1,n[R.cyaw]=e.dir*.7+s*dt([[0,0],[.5,.42],[1,-.05],[1.6,-.42],[3,0]],c)*T*1;let L=x[0]*.62,k=x[1]*.55;n[R.px]=Ae(n[R.px],L,se(0,.6,c)*(1-se(2,3,c))),n[R.pz]=Ae(n[R.pz],k-.13*se(.1,.6,c)*T+.12*se(1,1.7,c)*T,se(0,.6,c)*(1-se(2.2,3,c))),n[R.py]=-.075-.03*se(0,.7,c)*(1-se(1,1.6,c))+.03*se(1.1,1.8,c)*(1-se(2,2.8,c))*A,n[R.ppitch]=dt([[0,.08],[.5,.16],[1,-.1],[1.7,-.26*T],[3,.03]],c),n[R.proll]=s*dt([[0,0],[.6,.16],[1,.22],[1.8,.14],[3,0]],c)*T*(g==="curl"?1.35:1),n[R.cpitch]=dt([[0,.12],[.5,.05],[1,.26],[1.7,.2],[3,.08]],c)*(e.h>.5?.4:1)-(e.h>.5?.1*se(.6,1.2,c):0),n[R.croll]=s*dt([[0,0],[.6,.14],[1,.24],[1.8,.12],[3,0]],c)*T*(g==="curl"?1.5:1),n[R.hyaw]=e.dir*.5*se(1.2,1.9,c),n[R.hpitch]=.42*se(.1,.5,c)*(1-se(1.25,1.7,c));let I=T;return n[a]=dt([[0,.2],[.5,.35],[1,.25],[1.7,.5],[3,.2]],c),n[a+1]=dt([[0,.3],[.5,1.35],[1,1.05],[1.7,.45],[3,.2]],c)*I+(1-I)*.4,n[a+3]=dt([[0,.6],[.5,.35],[1.7,1],[3,.5]],c),n[a+2]=0,n[l]=dt([[0,.1],[.5,.55],[1,-.5],[1.7,-1],[3,.1]],c)*I,n[l+1]=dt([[0,.2],[1,.6],[1.7,.8],[3,.2]],c)*I,n[l+3]=.55,n[l+2]=0,n}function RM(n,e,t){let i=e.dir<0?-1:1,s=df(e.dir),r=se(0,.16,t),o=se(.12,.36,t),a=se(.42,.66,t),l=se(1.25,1.8,t),c=s*(72+14*a)*uf*o*(1-l);hi(n,t,0,.9*(1-l));let A=e.high*.62*kn(ei*Ut((t-.12)/.62))*s+(1-s)*e.high*.35*kn(ei*Ut((t-.1)/.6)),u=s*(1-l);n[R.rroll]=-i*c,n[R.ry]=A+u*Ae(0,.115,o)*1;let h=i>0?R.L:R.R,f=i>0?R.R:R.L;return n[R.py]=Ae(n[R.py],-.05,o*u)-.08*r*(1-o),n[h+1]=Ae(n[h+1],.16,o*u),n[h+2]=Ae(n[h+2],-.18,o*u),n[h+3]=Ae(0,.7,o*u),n[f+1]=Ae(n[f+1],.34,o*u),n[f]=Ae(n[f],i*-.12,o*u),n[f+2]=Ae(n[f+2],.1,o*u),n[f+3]=Ae(0,.5,o*u),n[R.cpitch]=Ae(n[R.cpitch],.12,o),n[R.croll]=-i*.22*o*u,n[R.hpitch]=0,n[R.hold]=se(.06,.28,t)*(1-l),n[R.hx]=Ae(0,i*.05,s*o),n[R.hy]=Ae(.95+e.high*.75,1.72,s*o),n[R.hz]=Ae(.36,.2,o),n[R.spread]=.1,n}function IM(n,e=1){return n[R.hold]=e,n[R.hx]=0,n[R.hy]=1.02,n[R.hz]=.27,n[R.spread]=.105,n[R.cpitch]=NA(n[R.cpitch],.1),n}function DM(n,e){let t=e/.5;return hi(n,e),n[R.AR]=dt([[0,.6],[.4,-2.2],[.55,-3],[.75,1.4],[1,.6]].map(i=>[i[0],i[1]]),t),n[R.AR]=dt([[0,1.2],[.45,2.75],[.7,1.5],[1,.3]],t),n[R.AR+3]=dt([[0,1],[.45,1.3],[.68,.1],[1,.4]],t),n[R.AR+1]=.25,n[R.AL]=dt([[0,.8],[.4,1.3],[.8,-.3],[1,0]],t),n[R.cyaw]=dt([[0,0],[.45,-.55],[.75,.5],[1,0]],t),n[R.cpitch]=dt([[0,.05],[.45,-.12],[.75,.32],[1,.05]],t),n[R.L+2]=.18,n[R.R+2]=-.16,n}function LM(n,e,t){let i=se(0,.16,t),s=se(.55,.95,t),r=i*(1-s),o=e.foot||1,a=o>0?R.L:R.R,l=o>0?R.R:R.L;return hi(n,t),n[R.py]=Ae(n[R.py],-.6,r),n[R.pz]=-.28*r,n[R.ppitch]=-.85*r,n[R.cpitch]=Ae(.05,-.52,r),n[R.hpitch]=.1,n[R.proll]=o*.25*r,n[a]=Ae(n[a],o*.04,r),n[a+1]=Ae(It,.13,r),n[a+2]=Ae(0,.52,r),n[a+3]=Ae(0,-.5,r),n[l]=Ae(n[l],-o*.12,r),n[l+1]=Ae(It,.1,r),n[l+2]=Ae(0,.1,r),n[l+3]=Ae(0,.5,r),n[l+6]=.9*r,n[R.AL]=Ae(.1,-.7,r),n[R.AR]=Ae(.1,-.7,r),n[R.AL+1]=n[R.AR+1]=Ae(.2,.85,r),n[R.AL+3]=n[R.AR+3]=.35,n}function FM(n,e,t){let i=se(0,.1,t)*(1-se(.22,.42,t)),s=e.foot>0?R.L:R.R;return n[s]=Ae(n[s],e.bx,i),n[s+2]=Ae(n[s+2],pf(.55,e.bz),i),n[s+1]=Ae(n[s+1],.12,i),n[s+3]=Ae(n[s+3],-.1,i),n[R.py]-=.1*i,n[R.pz]+=.1*i,n[R.cpitch]+=.2*i,n[R.AL+1]+=.5*i,n[R.AR+1]+=.5*i,n}function UM(n,e){let t=kn(ei*Ut(e/.75));return n[R.cpitch]+=.7*t,n[R.py]-=.1*t,n[R.AL]+=1.1*t,n[R.AR]+=.9*t,n[R.AL+1]+=.7*t,n[R.AR+1]+=.8*t,n[R.hpitch]+=.2*t,n}function NM(n,e,t){let i=Ut(e/.42),s=kn(ei*i),r=t>0?R.L:R.R,o=-ei*.75+i*yo*.8;return n[r]=Ae(n[r],t*(.02+.22*ff(o+ei*.5)),s),n[r+2]=Ae(n[r+2],.36+.17*kn(o+ei*.5),s),n[r+1]=Ae(n[r+1],.27,s),n[r+3]=Ae(n[r+3],.3,s),n[R.pyaw]+=-t*.35*s,n[R.cyaw]+=t*.45*s,n[R.croll]+=-t*.2*s,n[R.px]+=t*.06*s,n[R.py]-=.04*s,n[R.AL+1]+=.6*s,n[R.AR+1]+=.6*s,n}function gf(n,e,t,i=0){let s=t+i*.17;if(e==="jump"){let r=s*1.25%1,o=kn(ei*Ut((r-.22)/.6));hi(n,t);let a=se(0,.18,r)*(1-se(.2,.3,r))+se(.82,.9,r)*(1-se(.92,1,r));n[R.ry]=.34*o,n[R.py]-=.13*a;for(let c of[R.L,R.R])n[c+3]=.8*o,n[c+1]=It+.05*o,n[c+2]=-.14*o;let l=se(.12,.3,r)*(1-se(.85,1,r));n[R.AL]=Ae(1.2,2.9,l),n[R.AR]=Ae(1.2,2.9,l),n[R.AL+1]=n[R.AR+1]=.32,n[R.AL+3]=n[R.AR+3]=Ae(1.3,.35,l),n[R.hpitch]=-.25*o,n[R.cpitch]=-.1*o}else if(e==="slide"){let r=se(0,.3,t);hi(n,t),n[R.py]=Ae(-.035,-.4,r),n[R.ppitch]=-.22*r,n[R.cpitch]=-.42*r,n[R.hpitch]=-.35*r;for(let[a,l]of[[R.L,1],[R.R,-1]])n[a]=l*Ae(.1,.16,r),n[a+2]=Ae(0,-.38,r),n[a+1]=Ae(It,.07,r),n[a+3]=1.45*r,n[a+6]=.25;let o=kn(t*9)*.08;n[R.AL]=n[R.AR]=Ae(.2,.55+o,r),n[R.AL+1]=n[R.AR+1]=Ae(.2,1.75+o,r),n[R.AL+3]=n[R.AR+3]=Ae(.4,.35,r)}else if(e==="pump"){hi(n,t);let r=df(kn(s*5));n[R.py]-=.03*r,n[R.AR]=Ae(1.9,2.6,r),n[R.AR+1]=.2,n[R.AR+3]=Ae(1.7,1,r),n[R.AL]=.5,n[R.AL+3]=1.4,n[R.AL+1]=.3,n[R.cyaw]=-.25,n[R.hpitch]=-.15,n[R.croll]=.08*kn(s*5)}else e==="sad"&&(hi(n,t),n[R.cpitch]=.22,n[R.hpitch]=.55,n[R.AL]=n[R.AR]=.5,n[R.AL+1]=n[R.AR+1]=.62,n[R.AL+3]=n[R.AR+3]=1.75,n[R.AL+2]=n[R.AR+2]=.9);return n}var kn,ff,df,pf,NA,ei,cC,AC,hC,uC,yo,Ut,se,Ae,uf,bM,mf,g0,Si,TM,v0,CM,BM,OA=ct(()=>{mo();({sin:kn,cos:ff,abs:df,min:pf,max:NA,PI:ei,exp:cC,sign:AC,hypot:hC,atan2:uC}=Math),yo=ei*2,Ut=n=>pf(1,NA(0,n)),se=(n,e,t)=>(t=Ut((t-n)/(e-n)),t*t*(3-2*t)),Ae=(n,e,t)=>n+(e-n)*t,uf=ei/180,bM=(n,e)=>{let t=(e-n)%yo;return t>ei&&(t-=yo),t<-ei&&(t+=yo),t},mf=(n,e,t,i)=>{for(let s=0;s<R.N;s++)n[s]=e[s]+(t[s]-e[s])*i;return n};g0=[0,0],Si={y:0,d:0,t:0};TM=n=>n/(2*(.42+.17*n)),v0={laces:.24,curl:.25,pass:.16,chip:.2,volley:.24},CM={laces:.78,curl:.8,pass:.46,chip:.6,volley:.8};BM=.34});var y0,x0=ct(()=>{y0={power:{q0:-1,n:142,d:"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"},wrap:{q0:-1,n:142,d:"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"},low:{q0:-1,n:142,d:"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"},firm:{q0:-1,n:141,d:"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"}}});function kA(n,e,t,i){let s=yf(0,zM(e.n-1.001,(t-e.q0)*60)),r=s|0,o=s-r,a=r*_0,l=a+_0,c=e.d,A=h=>(c[a+h]+(c[l+h]-c[a+h])*o)/4e3,u=i>0;for(let h=0;h<41;h++)n[h]=0;for(let h=0;h<11;h++)n[h]=A(h);for(let h=0;h<7;h++)n[(u?R.L:R.R)+h]=A(11+h),n[(u?R.R:R.L)+h]=A(18+h);for(let h=0;h<4;h++)n[(u?R.AL:R.AR)+h]=A(25+h),n[(u?R.AR:R.AL)+h]=A(29+h);if(!u)for(let h of[R.px,R.pyaw,R.proll,R.cyaw,R.croll,R.hyaw,R.L,R.R])n[h]=-n[h];return[A(41)*i,A(42),A(43)*i]}function w0(n,e){let t=sn(),i=kA(t,n,0,e),s=e>0?R.R:R.L,r=kM(i[2]),o=b0(i[2]);return[-(i[0]+r*t[s]+o*t[s+2]),-(i[1]-o*t[s]+r*t[s+2])]}function E0(n,e,t){let i=kA(t,n.c,e,n.s);if(i[0]+=n.o[0],i[1]+=n.o[1],n.run&&e<-.12){let s=1-se(-.4,-.12,e),r=kA(M0,n.run,e,n.s);mf(t,t,M0,s),i[0]=Ae(i[0],r[0]+n.ro[0],s),i[1]=Ae(i[1],r[1]+n.ro[1],s),i[2]=Ae(i[2],r[2],s)}return i}function T0(n,e){let t=HM[n],i=_f[t.clip],s={type:n,W:t,c:i,s:e,run:t.run&&_f[t.run]},r=sn(),o=kA(r,i,0,e),a=e>0?R.R:R.L;return s.fix={y:t.h-r[a+1],pitch:t.pitch*xf-r[a+3],yaw:t.yaw*xf-(r[a+4]+(e>0?-1:1)*o[2]),roll:t.roll*xf-r[a+5]*.6,knee:t.knee},s.o=w0(i,e),s.run&&(s.ro=w0(s.run,e)),s}function C0(n,e,t){let{W:i,s}=n,r=n.fix,o=s>0?R.R:R.L,a=s>0?R.L:R.R,l=se(-.13,-.015,t)*(1-se(.05+(i.hold||0),.34+(i.hold||0),t)),c=se(-.075,-.005,t)*(1-se(0,.09,t)),A=se(-.13,-.015,t)*(1-se(.1,.46,t)),u=se(.01,.2,t)*(1-se(.34,.62,t));e[o+1]+=r.y*c+i.rise*u,e[o+3]+=r.pitch*A,e[o+4]+=r.yaw*l,e[o+5]=Ae(e[o+5],i.roll*S0/180,l),e[o+6]+=r.knee*se(-.16,-.02,t)*(1-se(.1,.36,t)),e[o]+=s*i.across*u,e[o+1]=yf(e[o+1],It*.95+yf(0,b0(e[o+3]))*.105),n.type==="outside"&&(e[R.cyaw]+=s*.16*u,e[R.proll]+=0),n.type==="chip"&&(e[R.cpitch]-=.14*se(-.1,.02,t)*(1-se(.2,.5,t)),e[o+3]-=.5*se(0,.1,t)*(1-se(.3,.5,t)))}var b0,kM,yf,zM,S0,xf,_f,_0,HM,M0,P0=ct(()=>{mo();OA();x0();({sin:b0,cos:kM,max:yf,min:zM,PI:S0}=Math),xf=S0/180,_f={};for(let[n,e]of Object.entries(y0)){let t=atob(e.d),i=new Uint8Array(t.length);for(let s=0;s<t.length;s++)i[s]=t.charCodeAt(s);_f[n]={q0:e.q0,n:e.n,d:new Int16Array(i.buffer)}}_0=44,HM={inside:{clip:"wrap",run:"firm",fwd:-.128,side:.05,h:.15,pitch:12,yaw:56,roll:-12,knee:.3,across:.05,rise:.06},outside:{clip:"power",fwd:-.145,side:-.056,h:.165,pitch:36,yaw:-44,roll:12,knee:-.46,hold:.12,across:.2,rise:-.12},laces:{clip:"power",fwd:-.15,side:.012,h:.18,pitch:44,yaw:10,roll:0,knee:0,across:0,rise:0},dip:{clip:"firm",fwd:-.15,side:.012,h:.18,pitch:40,yaw:12,roll:0,knee:0,across:0,rise:0},knuckle:{clip:"low",fwd:-.145,side:.02,h:.165,pitch:26,yaw:26,roll:0,knee:.05,across:-.04,rise:0},chip:{clip:"low",fwd:-.135,side:.012,h:.112,pitch:10,yaw:18,roll:0,knee:0,across:-.05,rise:.05},push:{clip:"low",fwd:-.12,side:.052,h:.13,pitch:4,yaw:66,roll:-10,knee:.34,across:-.06,rise:-.05}};M0=sn()});function zA(n,e){let t=n.clone().negate().normalize(),i=new Os().crossVectors(t,e).normalize(),s=new Os().crossVectors(i,t);return GA.makeBasis(i,t,s),new ja().setFromRotationMatrix(GA)}function Ka(n,e){let t=n.length;if(e<=n[0][0])return n[0][1];if(e>=n[t-1][0])return n[t-1][1];let i=0;for(;e>n[i+1][0];)i++;let s=d=>(n[d+1][1]-n[d][1])/(n[d+1][0]-n[d][0]),r=d=>{if(d<=0)return 0;if(d>=t-1)return s(t-2);let v=s(d-1),g=s(d);return v*g<=0?0:2*v*g/(v+g)},o=n[i+1][0]-n[i][0],a=(e-n[i][0])/o,l=n[i][1],c=n[i+1][1],A=r(i)*o,u=r(i+1)*o,h=a*a,f=h*a;return l*(2*f-3*h+1)+A*(f-2*h+a)+c*(3*h-2*f)+u*(f-h)}function R0(n,e,t,i,s,r){let o=e.clone().sub(n),a=o.length(),l=(i+s)*.998,c=1;a>l&&(r&&(c=zn(r,a/l)),a=zn(a,l*c)),i*=c,s*=c,o.normalize();let A=(a*a+i*i-s*s)/(2*a),u=Math.sqrt(rn(0,i*i-A*A)),h=t.clone().addScaledVector(o,-t.dot(o));return h.lengthSq()<1e-4&&h.set(0,0,1).addScaledVector(o,-o.z),h.normalize(),{mid:n.clone().addScaledVector(o,A).addScaledVector(h,u),end:n.clone().addScaledVector(o,a),p:h}}function WM(n,e){let t=n.P,i=t.bones;hn=Va(t.kind||"M").rest,n.keeperSet||(t.set(sn(),0,0,0),n.keeperSet=1),t.group.position.set(0,0,0),t.group.rotation.set(0,0,0),t.tilt.position.set(0,0,0),t.tilt.rotation.set(0,0,0);let{pq:s,cq:r}=e,o=s.clone().slerp(r,.5),a=(v,g,p,x)=>{i[v].position.copy(hn[v]).sub(hn[g]).applyQuaternion(p).add(i[g].position),i[v].quaternion.copy(x)};i[0].position.copy(e.hip).divideScalar(Za),i[0].quaternion.copy(s),a(1,0,s,o),a(2,1,o,r);let l=i[2].position.clone().add(Ye(0,.36,0).applyQuaternion(r)),c=e.look.clone().divideScalar(Za).sub(l).normalize(),A=Ye(0,1,0).applyQuaternion(r).lerp(I0,.35).normalize(),u=new Os().crossVectors(A,c).normalize(),h=new Os().crossVectors(c,u);GA.makeBasis(u,h,c);let f=new ja().setFromRotationMatrix(GA),d=r.angleTo(f);d>1.05&&(f=r.clone().slerp(f,1.05/d)),e.nod&&f.multiply(fn(e.nod)),a(3,2,r,r.clone().slerp(f,.45)),a(4,3,i[3].quaternion,f);for(let v of["L","R"]){let g=v==="L"?1:-1,p=_o["arm"+v],x=e.hands[v],b=hn[p].clone().sub(hn[2]).applyQuaternion(r).add(i[2].position),w=x.p.clone().divideScalar(Za),E=w.clone().sub(b).normalize(),S=se(.4,.52,w.distanceTo(b));b.addScaledVector(E,.045*S),w.addScaledVector(E,-.055);let m=R0(b,w,x.pole,hn[_o["fore"+v]].distanceTo(hn[p]),hn[_o["hand"+v]].distanceTo(hn[_o["fore"+v]]),1.07),y=m.p.clone().negate(),P=Ei(-g*B0);i[p].position.copy(b),i[p].quaternion.copy(zA(m.mid.clone().sub(b),y)).multiply(P),i[p+1].position.copy(m.mid),i[p+1].quaternion.copy(zA(m.end.clone().sub(m.mid),y)).multiply(P),i[p+2].position.copy(m.end),i[p+2].quaternion.copy(i[p+1].quaternion),i[p+2].scale.setScalar(1.26);let T=e.feet[v],B=_o["thigh"+v],L=hn[B].clone().sub(hn[0]).applyQuaternion(s).add(i[0].position),k=R0(L,T.p.clone().divideScalar(Za),T.pole,hn[B].distanceTo(hn[B+1]),hn[B+1].distanceTo(hn[B+2]));k.mid.y<.075&&(k.mid.y=.075),k.end.y<.06&&(k.end.y=.06),i[B].position.copy(L),i[B].quaternion.copy(zA(k.mid.clone().sub(L),k.p)),i[B+1].position.copy(k.mid);let I=zA(k.end.clone().sub(k.mid),k.p);i[B+1].quaternion.copy(I);let G=T.q.clone().slerp(I.clone().multiply(fn(T.toe??.55)),T.free||0);i[B+2].position.copy(k.end),i[B+2].quaternion.copy(G),a(B+3,B+2,G,G),!T.free&&T.heel>0&&i[B+3].quaternion.multiply(fn(-zn(T.heel,.7)));let Q=_o["clav"+v];i[Q].position.copy(hn[Q]).sub(hn[2]).applyQuaternion(r).add(i[2].position),i[Q].quaternion.copy(r).slerp(i[p].quaternion.clone().multiply(Ei(g*B0)),.12*S)}$u(i,t.kind||"M",1)}function QA(n){let{x:e,z:t,time:i,ball:s}=n,r=n.crouch||0,o=n.hop||0,a=un(zi*Ut(o/.8)),l=se(.72,1,o),c=(1-se(0,.3,o))*(n.calm??1),A=i*4.4,u=un(A)*c,h={feet:{},hands:{}},f=.24+.07*l+.05*r,d=.8-.075*l-.1*r+.012*HA(A*2)*c;h.hip=Ye(e+.045*u,d+.075*a,t-.1-.03*l);let v=.42+.1*l+.12*r;h.pq=Ei(-.035*u).multiply(fn(.34+.08*l+.1*r)),h.cq=Ei(.03*u).multiply(fn(v)),h.look=s||Ye(e,1,t+9);for(let[g,p]of[["L",1],["R",-1]]){let x=rn(0,-p*u-.25)*.05*c,b=.16+.18*l+x*5;h.feet[g]={p:Ye(e+p*(f+0),wo+un(b)*.115+x+.06*a,t),q:Ar(p*.26).multiply(fn(b)),heel:b,pole:Ye(p*.32,0,1),free:0},h.hands[g]={p:Ye(e+.03*u+p*(.33+.05*l),.8+.02*un(A+p)*c-.03*l+.05*a,t+.42),pole:Ye(p*.75,-.65,-.25)}}return h}function XM(n){let{x:e,z:t,time:i,t:s,D:r,G:o,ball:a}=n,l=bf(o.x-e)||1,c=s/r,A=rn(0,s-r),u=wf(o.x-e),h=rn(.16,zn(2.35,o.y)),f=l>0?"L":"R",d=l>0?"R":"L",v={feet:{},hands:{}},g=QA({...n,hop:1,crouch:.25}),p=rn(.32,zn(1.62,GM(u-.12,h-.52))),x=.99,b=Ye(o.x-l*x*un(p),rn(.24,h-x*HA(p)),o.z-.16),w=b.y,E=zn(.42,.1+.17*u),S=.72,m=wf(b.x-g.hip.x)*1.45/r,y=c<=0?0:c<S?1.0069*c*c:.522+1.707*(c-S),P=zn(.6,m*.17),T=Ae(g.hip.x,b.x,zn(1,y))+l*P*(1-Math.exp(-A/.17)),B=g.hip.y,L=.185,k=c<1?Ka([[0,B],[.3,zn(B,.66)-.03*(1-w)],[S,Ae(.58,w,.6)],[1,w]],c):0,I=c<1?0:(w-Ae(.58,w,.6))/(r*.28)*.16,G=w+I*A-4.9*A*A,Q=(I+Math.sqrt(rn(0,I*I+19.6*rn(0,w-L))))/9.8;c>=1&&(k=A<Q?rn(L,G):L+.035*un(zi*Ut((A-Q)/.22))*Ut(w-.2)),v.hip=Ye(T,k,Ae(g.hip.z,b.z,se(.05,1,c))+.05*se(0,.4,A));let H=se(0,Q+.05,A),q=se(Q+.05,Q+.55,A),U=1.5,z=p+(U-p)*H,V=Ka([[0,0],[.18,.09],[.42,.36],[S,.73],[1,1]],c),re=Ka([[0,0],[.18,.2],[.42,.54],[S,.86],[1,1.03]],c),Ee=l*(.42*se(.05,.5,c)*(1-.45*se(.6,1,c))+.3*H),K=un(zi*Ut(c))*0;v.pq=Ei(-l*(c<1?p*V:Ae(p,U+.03,H))).multiply(Ar(Ee*.8)).multiply(fn(Ae(.42,.1,se(.25,.9,c))+.1*H+.1*q)),v.cq=Ei(-l*(c<1?p*re:Ae(p*1.03,U-.1,H)-.16*q)).multiply(Ar(Ee)).multiply(fn(Ae(.52,-.04,se(.25,.95,c))+.12*H+.16*q));let le=(ot,...O)=>Ye(...O).applyQuaternion(ot).add(v.hip),ye=(ot,...O)=>Ye(...O).applyQuaternion(ot),Ie=e+l*Ae(.31,.31+E,se(0,.24,c)),ce=Ka([[0,.34],[.1,.25],[.24,.1],[.45,.16],[.62,.55],[.8,1.15]],c),Oe=un(zi*Ut(c/.24))*.05,Mt={p:Ye(Ie+l*un(ce)*.03,wo+un(zn(ce,1.3))*.135+Oe,t+.04*se(0,.3,c)+(1-HA(ce))*.1),q:Ar(l*Ae(.26,.72,se(0,.24,c))).multiply(fn(ce)),heel:ce,pole:Ye(l*.75,.1,1),free:0},ie={p:le(v.pq,l*.07,-.86+.05*Ut(A/.3)+.1*q,-.13-.1*q),q:v.pq.clone(),pole:ye(v.pq,l*.15,0,1),free:1,toe:.85};v.feet[f]=Mf(Mt,ie,se(.76,1.02,c));let ne=Ka([[0,.34],[.2,.42],[.45,.95],[.6,1.25]],c),Se={p:Ye(e-l*.31+l*.03*se(.3,.6,c),wo+un(zn(ne,1.3))*.135,t+(1-HA(ne))*.1),q:Ar(-l*.2+l*.35*se(.1,.5,c)).multiply(fn(ne)),heel:ne,pole:Ye(-l*.1+l*.35*se(.1,.5,c),.05,1),free:0},Me=se(.62,1.05,c)*(1-.55*se(Q*.4,Q+.12,A)),ht={p:le(v.pq,-l*(.13+.1*Me-.1*H),-.8+.4*Me+.12*q,-.1+.24*Me+.16*H),q:v.pq.clone(),pole:ye(v.pq,-l*(.55-.35*H),.35,1),free:1,toe:.75};v.feet[d]=Mf(Se,ht,se(.5,.86,c));let rt=se(.22,.97,c),St=se(.3,1,c),$e=un(zi*Ut(c/.42))*.1,ke=ye(v.pq,1,0,0),pt=le(v.cq,0,x,.16),_t=c<1?o.clone().add(Ye(v.hip.x-b.x,v.hip.y-b.y,v.hip.z-b.z).multiplyScalar(1-se(.75,1,c))):pt.clone(),Zt=se(0,.12,A);c>=1&&_t.copy(o).add(Ye(v.hip.x-b.x,v.hip.y-b.y,0)).lerp(pt,Zt);for(let[ot,O,on]of[[f,l,rt],[d,-l,St]]){let gt=g.hands[ot].p.clone().sub(g.hip).applyQuaternion(Ei(-l*p*re*.7)).add(v.hip);gt.y-=$e,gt.z-=$e*.4;let ut=_t.clone().addScaledVector(ke,O*.095).addScaledVector(ye(v.cq,0,1,0),O===l?.02:-.02);if(n.held)ut.copy(_t).addScaledVector(ke,O*.12).lerp(le(v.cq,O*.12,.34,.36),se(.03,.4,A));else{let ue=le(v.cq,O*.1,O===l?.88:.8,O===l?.2:.3);ue.y=rn(O===l?.1:.13,ue.y),ut.lerp(ue,q)}ut.y=rn(.105,ut.y),v.hands[ot]={p:gt.lerp(ut,on).addScaledVector(ye(v.cq,-O*.25*(O===l?0:1),.25,1),.24*un(zi*on)),pole:Ye(O*.6,-.6,-.35).lerp(ye(v.cq,O*.55,-.2,-.75),rt)}}return v.look=c<1?o.clone().lerp(a||o,.6):n.held?o.clone().lerp(Ye(v.hip.x,1,t+8),se(.3,.6,A)):(a||o).clone(),v.nod=n.sad?.35*q:0,c>=1&&v.look.distanceTo(v.hip)>12&&v.look.copy(o),v}function YM(n){let{x:e,z:t,t:i,D:s,G:r,time:o}=n,a=i/s,l=QA({...n,hop:1,crouch:.1}),c=se(.15,1,a),A=rn(.14,zn(2.6,r.y)),u=rn(-.9,zn(.9,r.x-e)),h=bf(u)||1,f=1-se(.35,.95,A),d=se(1.45,2,A),v={feet:{},hands:{}},g=rn(0,r.z-t-.5)*.85*c,p=n.held?0:se(.35,.9,i-s),x=se(.05,.8,a)*u*.72,b=d*rn(0,A-1.86)*un(zi*Ut((i-s*.45)/(s*1.1+.12))),w=un(zi*Ut(a/.55))*.07*d;v.hip=Ye(l.hip.x+x,Ae(Ae(l.hip.y,.88,d*c),.47,f*c)-w+b,l.hip.z+.08*f*c+.06*d*c+g);let E=-u*.22*c;v.pq=Ei(E*.6).multiply(fn(Ae(Ae(.42,.12,d*c),.55,f*c))),v.cq=Ei(E).multiply(fn(Ae(Ae(.52,-.05,d*c),1.02,f*c)));for(let[S,m]of[["L",1],["R",-1]]){let y=m===h,P=y?se(.02,.34,a):se(.34,.72,a),T=un(zi*Ut(y?a/.34:(a-.34)/.38))*.05,B=f*c*(y?0:1),L=Ae(.34,.15,c)+.9*B+.8*d*Ut(b*6),k=d*Ut(b*5)*(y?1:0);v.feet[S]={p:Ye(e+m*Ae(.31,.23,c)+x*P,wo+un(zn(L,1.3))*.13+T+b+.22*k,t-.34*B+.08*k+g),q:Ar(m*.24).multiply(fn(L)),heel:L,pole:Ye(m*Ae(.32,.5,f*c),-.6*B,1),free:Ut(b*6)*.8,toe:.6};let I=(...H)=>Ye(...H).applyQuaternion(v.cq).add(v.hip),G=v.hip.clone().add(Ye(m*.31,.02,.5)),Q=Ye(r.x+m*(n.held?.12:.1),A,r.z-.02);Q.y=rn(.11,Q.y),n.held&&Q.lerp(I(m*.12,.34,.36),se(.03,.35,i-s)),v.hands[S]={p:l.hands[S].p.clone().add(Ye(x,0,0)).lerp(Q,c).lerp(G,p),pole:Ye(m*Ae(.7,.45,d),-.65,-.25)}}return v.look=n.held?Ye(v.hip.x,1,t+8):n.ball?Ye(n.ball.x,n.ball.y,rn(n.ball.z,t+1.1)):r.clone(),v}function VA(n,e,t){if(t<=0)return n;if(t>=1)return e;let i={hip:n.hip.clone().lerp(e.hip,t),pq:n.pq.clone().slerp(e.pq,t),cq:n.cq.clone().slerp(e.cq,t),look:n.look.clone().lerp(e.look,t),nod:Ae(n.nod||0,e.nod||0,t),hands:{},feet:{}};for(let s of["L","R"])i.hands[s]={p:n.hands[s].p.clone().lerp(e.hands[s].p,t),pole:n.hands[s].pole.clone().lerp(e.hands[s].pole,t)},i.feet[s]=Mf(n.feet[s],e.feet[s],t);return i}function qM(n,e,t){let i=bf(e.go?.G.x-e.x)||1,s=n.hip,r=Ae(s.x,e.upX??s.x,.4),o=s.z+.05,a={hip:Ye(r-i*.12,.45,o),pq:Ei(-i*.42).multiply(fn(.62)),cq:Ei(-i*.34).multiply(fn(.92)),look:n.look,nod:0,feet:{},hands:{}};for(let[l,c]of[["L",1],["R",-1]]){let A=c===i;a.hands[l]={p:Ye(r+i*(A?.5:.12),.11,o+(A?.34:.46)),pole:Ye(c*.6,.2,-.4)},a.feet[l]=A?{p:Ye(r-i*.1,wo+.1,o-.42),q:fn(1.2),heel:1.2,pole:Ye(i*.4,-.5,1),free:0}:{p:Ye(r-i*.42,wo,o+.02),q:Ar(-i*.3).multiply(fn(.1)),heel:.1,pole:Ye(-i*.5,.2,1),free:0}}return VA(VA(n,a,se(0,.52,t)),QA({...e,x:e.upX??s.x,z:e.upZ??e.z,hop:0}),se(.44,1,t))}function JM(n,e){let t=e.q===void 0?0:e.q<0?Ut((e.q+.3)/.3):1,i={...e,hop:t},s=QA(i);if(e.go&&e.go.t>0){let a={...e,...e.go},l=wf(a.G.x-e.x),c=e.go.dive??l>(a.G.y<.6?.55:.72)?XM(a):YM(a);s=VA(s,c,se(0,.07,a.t)),e.up>0&&(s=qM(s,e,e.up))}let r=n.last,o=r?e.time-r.time:9;if(o>0&&o<.06&&s.hip.distanceTo(r.hip)>.16&&(n.fade={from:n.pose,at:e.time}),n.last={time:e.time,hip:s.hip.clone()},n.fade){let a=se(0,.13,e.time-n.fade.at);a>=1||e.time<n.fade.at?n.fade=null:s=VA(n.fade.from,s,a)}if(e.grab&&e.go&&!e.held)for(let[a,l]of[["L",1],["R",-1]])s.hands[a].p.lerp(e.grab.p.clone().addScaledVector(Ye(1,0,0).applyQuaternion(s.cq),l*.1),e.grab.w);WM(n,s),n.pose=s,n.ballAt=s.hands.L.p.clone().add(s.hands.R.p).multiplyScalar(.5).add(Ye(0,0,.05).applyQuaternion(s.cq))}function $a(n,{t:e,time:t,late:i=0,at:s,hands:r,grab:o,ball:a,sad:l}){let c=i>0?i-.09:-.12;JM(n,{x:0,z:.03,time:t,q:e,ball:a,sad:l,go:e>c?{t:e-c,D:rn(.3,s-c),G:Ye(...r)}:null,grab:o&&{p:Ye(...o),w:se(s-.2,s,e)*(1-se(s+.02,s+.14,e))}})}var un,HA,wf,zn,rn,zi,GM,_C,bf,Os,ja,VM,I0,QM,B0,hn,Za,_o,wo,GA,fn,Ar,Ei,Ye,Mf,D0=ct(()=>{wn();mo();OA();za();({sin:un,cos:HA,abs:wf,min:zn,max:rn,PI:zi,atan2:GM,hypot:_C,sign:bf}=Math),Os=F,ja=Pn,VM=new Os(1,0,0),I0=new Os(0,1,0),QM=new Os(0,0,1),B0=35*zi/180,hn=Va("M").rest,Za=1.17,_o=Object.fromEntries(An.names.map((n,e)=>[n,e])),wo=It*Za,GA=new Ge,fn=n=>new ja().setFromAxisAngle(VM,n),Ar=n=>new ja().setFromAxisAngle(I0,n),Ei=n=>new ja().setFromAxisAngle(QM,n),Ye=(n,e,t)=>new Os(n,e,t);Mf=(n,e,t)=>({p:n.p.clone().lerp(e.p,t),q:n.q.clone().slerp(e.q,t),pole:n.pole.clone().lerp(e.pole,t),free:Ae(n.free||0,e.free||0,t),heel:Ae(n.heel||0,e.heel||0,t),toe:e.toe??n.toe})});function U0(n,e=0){let t=n.cut||eb[e%6],i=new EA({head:n.head,iris:n.iris,freckles:n.freckles,skin:fs(n.skin)||jM[(e*5+1)%6],hair:t,hairColor:fs(n.hair)||$M[(e*7+3)%6],girl:n.girl??t==="tail",a:fs(n.shirt),b:fs(n.trim??16777215),shorts:fs(n.shorts),socks:fs(n.socks??n.shirt),boots:fs(n.boots)||["#ff5a1f","#19e0c5","#ffe600","#f4f7fb"][e%4],gloves:fs(n.gloves),sleeves:n.sleeves,bootKind:n.bootKind,band:fs(n.band),number:n.number??2+e%9,name:n.name,style:n.style||"plain",ink:n.ink,outline:n.outline}),s={P:i,root:i.group,u:i.mat.userData.u,a:sn(),b:sn(),c:sn(),mood:null,moodT:0,free(){i.group.removeFromParent(),i.mat.userData.u.kit.value?.dispose(),i.mat.dispose(),i.skel.dispose()}};return i.group.scale.setScalar(qA),s.u.rimP.value=.7,s}function N0(n,e,t,i,s,r){let o=n.root;n.P.set(e,0,0,r),o.position.set(t,i,s),o.rotation.set(0,r,0)}function O0(n,e){n.P.face(0,e),n.moodT=n.mood?n.moodT+e:0}function nb(n,e){return n.chip?"chip":n.knuckle?"knuckle":n.top&&KM(n.wy)<28?"dip":n.wy*e>12?"inside":n.wy*e<-12?"outside":"laces"}function Cf(n,e,t,i){let s=nb(e,t),r=WA(e.v[0],e.v[2]),o={...T0(s,t),yaw:r,from:i.clone(),ball:[n[0],n[2]]},a=sn();o.app=0;let l=Tf(o,-fi,a);return o.app=YA(-.6,Ef(.6,ZM(WA(l[0]-n[0],l[1]-n[2]),WA(i.x-n[0],i.z-n[2])))),l=Tf(o,-fi,a),o.gap=[i.x-l[0],i.z-l[1]],o}function Tf(n,e,t){let{W:i,s,yaw:r}=n,o=E0(n,e,t),a=o[0]-s*i.side,l=o[1]+i.fwd,c=n.app*(1-ui(-.66,-.15,e)),A=L0(c),u=XA(c),h=A*a+u*l,f=-u*a+A*l,d=L0(r),v=XA(r);return[n.ball[0]+(d*h+v*f)*qA,n.ball[1]+(-v*h+d*f)*qA,r+o[2]+c]}function KA(n,e,t,i,s){let r=n.a,o=WA(t[0]-e.x,t[2]-e.z);hi(r,i,s,.1);let a=YA(0,XA(i*5.2))*.018;r[R.py]+=a-.01,r[R.L+3]=r[R.R+3]=a*6;let l=ui(.2,.5,XA(i*.8));r[R.hpitch]=F0(.26,.02,l),r[R.hyaw]=s*.12*l,r[R.AL]=r[R.AR]=.2,r[R.AL+3]=r[R.AR+3]=.62,r[R.AL+1]=r[R.AR+1]=.3,r[R.L+2]=-s*.05,r[R.R+2]=s*.05,N0(n,r,e.x,0,e.z,o),n.mood=null,el(n,.12,.05)}function Bf(n,e,t){let i=n.a,s=n.c,r=t-fi,{s:o}=e,[a,l,c]=Tf(e,r,i),A=ui(0,.3,t),u=1-ui(.02,.44,t);a+=e.gap[0]*u,l+=e.gap[1]*u,A<1&&(hi(s,t,0,.1),Sf(i,s,i,A)),C0(e,i,r);let h=ui(1,1.3,r);h>0&&(hi(s,t,0,.05),Sf(i,i,s,h));let f=0;if(n.mood&&r>.5){let v=ui(.5,.78,r)*ui(0,.28,n.moodT);ib(s,n.mood,n.moodT),Sf(i,i,s,v),n.mood==="jump"&&(f=-o*2.5*v*ui(.1,.75,n.moodT))}N0(n,i,a,0,l,c+f);let d=ui(-.4,-.1,r)*(1-ui(.05,.2,r));el(n,n.mood==="sad"?0:n.mood?F0(.2,1,ui(.5,.8,r)):.15*(1-d),d*.12+(n.mood==="sad"?-.25*ui(.5,.9,r):0)),tb(n,0,-.004*d)}function ib(n,e,t){return gf(n,e,t)}var XA,L0,KM,Ef,YA,EC,TC,WA,CC,ui,PC,F0,ZM,BC,Sf,qA,jM,$M,eb,fs,el,tb,fi,RC,JA,Pf,k0=ct(()=>{wn();TA();mo();OA();P0();D0();({sin:XA,cos:L0,abs:KM,min:Ef,max:YA,PI:EC,hypot:TC,atan2:WA,sign:CC}=Math),{ss:ui,sat:PC,mix:F0,angle:ZM,key:BC,lerpPose:Sf}=vf,qA=1.17,jM=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],$M=["#17100c","#3a2215","#7a4522","#c98a3a","#17100c","#b03a24"],eb=["short","side","curly","flat","short","curly"],fs=n=>typeof n=="number"?"#"+n.toString(16).padStart(6,"0"):n;el=(n,e,t=0)=>{n.u.smile.value=e,n.u.brow.value=t},tb=(n,e,t=0)=>{n.u.look.value.set(YA(-.006,Ef(.006,e)),YA(-.004,Ef(.004,t)))};fi=.8512,RC=.42*qA;JA=(n,e,t)=>new F(n[0],0,n[2]).addScaledVector(e,-2.1).addScaledVector(new F(-e.z,0,e.x),-t*.82);Pf=(n,e)=>e});function z0(){let n=new pa({color:16777215,shininess:70,specular:5592405}),e=(1+Math.sqrt(5))/2,t=[[-1,e,0],[1,e,0],[-1,-e,0],[1,-e,0],[0,-1,e],[0,1,e],[0,-1,-e],[0,1,-e],[e,0,-1],[e,0,1],[-e,0,-1],[-e,0,1]].map(r=>new F(...r).normalize()),i=[];for(let r of[-1,1])for(let o of[-1,1])for(let a of[-1,1])i.push(new F(r,o,a));for(let r of[-1,1])for(let o of[-1,1])i.push(new F(0,r/e,o*e)),i.push(new F(r/e,o*e,0)),i.push(new F(r*e,0,o/e));i.forEach(r=>r.normalize()),n.userData.skin={value:0},n.userData.t={value:0},n.onBeforeCompile=r=>{r.uniforms.uSkin=n.userData.skin,r.uniforms.uT=n.userData.t,r.uniforms.uP={value:t},r.uniforms.uH={value:i},r.vertexShader=`varying vec3 vObj;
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
#include <opaque_fragment>`)};let s=new We(new ns(sb,32,24),n);return s.castShadow=!0,s}function H0(n=90){let e=new Float32Array(n*2*3),t=new Float32Array(n*2),i=new Tt;i.setAttribute("position",new at(e,3)),i.setAttribute("alpha",new at(t,1));let s=[];for(let u=0;u<n-1;u++){let h=u*2;s.push(h,h+1,h+2,h+1,h+3,h+2)}i.setIndex(s);let r=new Ct({transparent:!0,depthWrite:!1,blending:rs,side:Qt,uniforms:{color:{value:new Te(16777215)},fade:{value:1}},vertexShader:"attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"uniform vec3 color; uniform float fade; varying float vA; void main(){ gl_FragColor = vec4(color * vA * fade, vA * fade); }"}),o=new We(i,r);o.frustumCulled=!1;let a=[],l=new F,c=new F,A=new F;return{mesh:o,clear(){a.length=0,i.setDrawRange(0,0),r.uniforms.fade.value=1},push(u){let h=a[a.length-1];h&&h.distanceToSquared(u)<.04||(a.push(u.clone()),a.length>n&&a.shift())},update(u){let h=a.length;if(h<2){i.setDrawRange(0,0);return}for(let f=0;f<h;f++){let d=a[Math.max(0,f-1)],v=a[Math.min(h-1,f+1)];c.subVectors(v,d).normalize(),A.subVectors(u.position,a[f]).normalize(),l.crossVectors(c,A).normalize();let g=f/(h-1),p=.03+.07*g;e.set([a[f].x+l.x*p,a[f].y+l.y*p,a[f].z+l.z*p],f*6),e.set([a[f].x-l.x*p,a[f].y-l.y*p,a[f].z-l.z*p],f*6+3),t[f*2]=t[f*2+1]=Math.pow(g,1.4)*.85}i.attributes.position.needsUpdate=!0,i.attributes.alpha.needsUpdate=!0,i.setDrawRange(0,(h-1)*6)},set fade(u){r.uniforms.fade.value=u}}}function G0(n=220){let e=new cn(.09,.14),t=new Un({side:Qt,toneMapped:!1}),i=new ca(e,t,n);i.count=0,i.frustumCulled=!1;let s=[],r=[16766474,813496,16777215,3727483,16196997,16747546].map(a=>new Te(a)),o=new kt;return{mesh:i,fire(a,l=n,c=1){s.length=0;for(let A=0;A<Math.min(n,l);A++)s.push({p:a.clone().add(new F((Math.random()-.5)*6*c,Math.random()*1.5,(Math.random()-.5)*2)),v:new F((Math.random()-.5)*6,5+Math.random()*7,2+Math.random()*5),r:new F(Math.random()*6,Math.random()*6,Math.random()*6),c:r[A%r.length],life:3+Math.random()*1.5}),i.setColorAt(A,s[A].c);i.count=s.length,i.instanceColor&&(i.instanceColor.needsUpdate=!0)},update(a,l){if(!s.length)return;let c=0;s.forEach((A,u)=>{A.life-=a,A.v.y-=4.5*a,A.v.multiplyScalar(1-1.6*a),A.v.x+=Math.sin(l*3+u)*.6*a,A.p.addScaledVector(A.v,a),A.p.y<.02&&(A.p.y=.02,A.v.set(0,0,0)),A.life>0&&c++,o.position.copy(A.p),o.rotation.set(A.r.x*l,A.r.y*l,A.r.z*l);let h=A.life>0?1:0;o.scale.set(h,h,h),o.updateMatrix(),i.setMatrixAt(u,o.matrix)}),i.instanceMatrix.needsUpdate=!0,c||(s.length=0,i.count=0)}}}var sb,V0=ct(()=>{wn();sb=.11});function X0(n,e){if(Wt!==n){Wt=n,jA=e,So=Wt.createGain(),So.gain.value=0,So.connect(jA),$A=Wt.createGain(),$A.gain.value=1.05,$A.connect(jA),cb(),ih(),To();for(let t of["pointerup","keydown"])addEventListener(t,ol,{passive:!0})}}function cb(){Nt=new Audio,Nt.preload="auto",Nt.src=lb,Q0=Wt.createMediaElementSource(Nt),Q0.connect(So),Nt.addEventListener("ended",()=>{ds&&(clearTimeout(th),th=setTimeout(To,1800))}),Nt.play().catch(()=>{})}async function To(){if(!(!Wt||If||!K0())){If=!0;try{eh||(tl=[Y0]),tl.length||(tl=ab.filter(i=>i!==eh).sort(()=>Eo()-.5));let n=tl[0],e=await fetch(Df+n+".mp3?v=1");if(!e.ok)throw 0;let t=await e.blob();tl.shift(),eh=n,ds&&URL.revokeObjectURL(ds),ds=URL.createObjectURL(new Blob([t],{type:"audio/mpeg"})),Nt.src=ds,ur(!0),ol()}catch{clearTimeout(th),th=setTimeout(To,2e4)}finally{If=!1}}}function ur(n){So&&So.gain.setTargetAtTime(Lf?Uf*sl:0,nh(),n?.05:.4)}function Z0(n){Uf=n,ur()}function Nf(n){Lf=n,ur(!0),Wt&&(n?ds&&!Nt.ended?ol():To():Nt.pause())}function j0(n){Ff=n,ur(!0),n||sh()}function Of(n){q0=n,Wt&&(n?Nt.pause():ds&&!Nt.ended?ol():To())}function $0(n){let e=Hi&&Hi[n];if(!e||!Wt)return null;let t=Mo.get(e);return t||(t=fetch(Df+"v/"+e+".mp3").then(i=>i.ok?i.arrayBuffer():Promise.reject()).then(i=>new Promise((s,r)=>Wt.decodeAudioData(i,s,r))),Mo.set(e,t),t.catch(()=>Mo.delete(e)),Mo.size>90&&Mo.delete(Mo.keys().next().value)),t}function sh(){if(nl++,il){try{il.stop()}catch{}il=null}bo=-1,sl=1,ur()}async function ng(n,e=2,t=1){if(!hr||!Ff||!Wt||document.hidden)return!1;await ih(),n=[].concat(n);for(let s of n)rl(s)||eg.push(s);if(n=n.filter(rl),!n.length||bo>=0&&e<=bo&&e<3)return!1;sh();let i=nl;bo=e;try{for(let s of n){let r=await $0(s);if(i!==nl)return!1;if(r&&(sl=.42,ur(),await new Promise(o=>{let a=Wt.createBufferSource(),l=Wt.createGain();l.gain.value=t,a.buffer=r,a.connect(l),l.connect($A),a.onended=o,setTimeout(o,r.duration*1e3+400),il=a,a.start(),window.__snd&&window.__snd.said.push(s)}),i!==nl))return!1}}catch{}return i===nl&&(il=null,bo=-1,sl=1,ur(),tg=Wt?nh():0),!0}function W0(n){if(!Hi)return null;let e=ZA[n];if(!e||!e.length){e=[];for(let i=0;rl((n.includes(".")?n:"c."+n)+"."+i);i++)e.push(i);e.sort(()=>Eo()-.5),e.length>1&&e[0]===ZA[n+"!"]&&e.push(e.shift()),ZA[n]=e}if(!e.length)return null;let t=e.shift();return ZA[n+"!"]=t,(n.includes(".")?n:"c."+n)+"."+t}function Gi(n,e=[]){let t=Ab[n]||[2,1,0];if(!hr||!Wt||!Hi){Wt&&ih();return}if(Eo()>t[1]||t[0]<3&&nh()-tg<t[2])return;let i=[W0(n),...[].concat(e).map(s=>s&&(rl(s)?s:W0(s)))].filter(Boolean);return ng(i,t[0])}function kf(n,e,t,i){if(!n)return Gi("them",i&&i[0]===i[1]?[]:[]);let[s,r]=i||[1,0],o=[];return e&&rl("n."+e+".0")&&Eo()<.75?o.push("n."+e):s===r?o.push("level"):s===r+1?o.push("lead"):s>2&&s-r>1&&Eo()<.6&&o.push("again"),Eo()<.45&&o.push("emmagoal"),Gi({header:"goalhead",volley:"goalvolley",penalty:"goalpen",free:"goalfree"}[t]||"goal",o)}async function rh(n,e=1,t={}){if(!Wt||!Ff)return null;await ih();try{let i=await $0("x."+n);if(!i)return null;let s=Wt.createBufferSource(),r=Wt.createGain();return s.buffer=i,t.loop&&(s.loop=!0,s.loopStart=.2,s.loopEnd=11.2),s.playbackRate.value=t.rate||1,r.gain.value=e,s.connect(r),r.connect(t.out||jA),s.start(nh()+(t.at||0)),{n:s,g:r}}catch{return null}}function zf(n){hr=n,ob("kickademy.voice",n),n||sh()}var Df,Wt,jA,So,$A,Hi,Rf,Mo,nh,Eo,rb,ob,hr,Lf,Ff,ih,ab,Y0,tl,Nt,Q0,ds,If,Uf,sl,th,q0,J0,lb,K0,ol,eh,rl,eg,il,bo,nl,tg,Ab,ZA,al,hb,Hf=ct(()=>{Df="../sound/",Wt=null,jA=null,So=null,$A=null,Hi=null,Rf=null,Mo=new Map,nh=()=>Wt.currentTime,Eo=Math.random,rb=(n,e)=>{try{let t=localStorage.getItem(n);return t===null?e:t==="1"}catch{return e}},ob=(n,e)=>{try{localStorage.setItem(n,e?"1":"0")}catch{}},hr=rb("kickademy.voice",!0),Lf=!0,Ff=!0;ih=()=>Rf=Rf||fetch(Df+"voice.json?v=3").then(n=>n.ok?n.json():Promise.reject()).then(n=>Hi=n).catch(()=>{Rf=null,Hi=null}),ab=["floodlights","cage","theblock","samba","glory","twelveyards","derbyday","victorylap"],Y0="floodlights",tl=[],Nt=null,Q0=null,ds="",If=!1,Uf=.3,sl=1,th=0,q0=!1,J0=n=>{Y0=n},lb="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";K0=()=>Lf&&!q0&&!document.hidden,ol=()=>{K0()&&Nt&&ds&&Nt.paused&&!Nt.ended&&Nt.play().catch(()=>{})};eh="";document.addEventListener("visibilitychange",()=>{Nt&&(document.hidden?(Nt.pause(),sh()):ds&&!Nt.ended?ol():To())});rl=n=>!!(Hi&&Hi[n]),eg=[],il=null,bo=-1,nl=0,tg=0;Ab={kick:[2,1,0],kick3:[2,1,0],shot:[1,.55,.6],goal:[3,1,0],goalhead:[3,1,0],goalvolley:[3,1,0],goalpen:[3,1,0],goalfree:[3,1,0],them:[3,1,0],save:[2,.9,0],post:[2,1,0],miss:[2,.8,0],cross:[1,.6,.5],corner:[1,.8,.3],cornerthem:[1,.8,.3],throw:[0,.35,1],goalkick:[0,.4,1],foul:[2,1,0],penalty:[3,1,0],penaltythem:[3,1,0],free:[1,.9,.3],wall:[2,1,0],steal:[1,.5,1.6],skill:[1,.45,1.6],golden:[3,1,0],win:[3,1,0],lose:[3,1,0],draw:[3,1,0],last:[2,1,0],talk:[0,1,6],emma:[0,1,6],on:[0,.3,4]},ZA={};al=()=>hr;document.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-a=vox]");e&&(zf(!hr),e.textContent="Voices "+(hr?"on":"off"),e.setAttribute("aria-pressed",hr))});hb=()=>({song:eh,playing:!!Nt&&!Nt.paused,time:Nt?Nt.currentTime:0,prio:bo,lvl:Uf,duck:sl,map:Hi?Object.keys(Hi).length:0});location.hash.startsWith("#test")&&(window.__snd={state:hb,say:ng,call:Gi,goalCall:kf,said:[],get missing(){return[...new Set(eg)]}})});function fr(n){sg={menu:.5,match:.3,shot:.13,result:.42}[n],rg()}function Vf(n){ah=Math.max(0,Math.min(1,n/100)),rg(),Nf(ah>0)}function Qf(){if(!oh||document.hidden)return null;if(Xt)return Xt;let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;Xt=new n,Ti=Xt.createGain(),Ti.gain.value=.86,Ti.connect(Xt.destination),Gf=Xt.createBuffer(1,Xt.sampleRate*2,Xt.sampleRate);let e=Gf.getChannelData(0),t=0,i=0,s=0;for(let r=0;r<e.length;r++){let o=Math.random()*2-1;t=.99765*t+o*.099,i=.963*i+o*.2965,s=.57*s+o*1.0526,e[r]=(t+i+s+o*.1848)*.2}return X0(Xt,Ti),rh("crowd",.16,{loop:!0,out:Ti}),Xt}function Po(){let n=Qf();n&&n.state!=="running"&&n.resume().catch(()=>{})}function Wf(n){oh=n,j0(n),Nf(n&&ah>0),Ti&&Ti.gain.setTargetAtTime(oh?.86:0,Xt.currentTime,.02)}function og(){Xt&&(document.hidden?(Of(!0),Xt.suspend().catch(()=>{})):(Of(!1),oh&&Po()))}function ps(n,{type:e="bandpass",f:t=1e3,q:i=1,gain:s=.5,attack:r=.005,release:o,at:a=0,f2:l}={}){if(!Qf())return;let c=Xt.currentTime+a,A=Xt.createBufferSource();A.buffer=Gf,A.loop=!0;let u=Xt.createBiquadFilter();u.type=e,u.frequency.setValueAtTime(t,c),u.Q.value=i,l&&u.frequency.exponentialRampToValueAtTime(l,c+n);let h=Xt.createGain();return h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(s,c+r),h.gain.exponentialRampToValueAtTime(1e-4,c+(o??n)),A.connect(u),u.connect(h),h.connect(Ti),A.start(c,Math.random()),A.stop(c+(o??n)+.05),h}function Co(n,e,{type:t="sine",gain:i=.3,at:s=0,to:r,attack:o=.004}={}){if(!Qf())return;let a=Xt.currentTime+s,l=Xt.createOscillator();l.type=t,l.frequency.setValueAtTime(n,a),r&&l.frequency.exponentialRampToValueAtTime(r,a+e);let c=Xt.createGain();c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(i,a+o),c.gain.exponentialRampToValueAtTime(1e-4,a+e),l.connect(c),c.connect(Ti),l.start(a),l.stop(a+e+.05)}var Xt,Ti,Gf,oh,ah,sg,rg,Dn,Xf=ct(()=>{Hf();J0("twelveyards");oh=!0,ah=.55,sg=.5,rg=()=>Z0(sg*ah/.55);Dn={kick(n=1){Co(144,.21,{gain:.57*n,to:48}),ps(.085,{f:1250,q:.68,gain:.33*n}),ps(.15,{type:"lowpass",f:750,gain:.42*n})},net(){ps(.36,{f:1650,q:.68,gain:.22,f2:590}),ps(.21,{type:"lowpass",f:420,gain:.27})},post(){for(let[n,e]of[[518,.14],[1048,.045],[1720,.018]])Co(n,.52,{gain:e});ps(.08,{f:1430,gain:.14})},bounce(n=.5){Co(125,.14,{gain:.28*n,to:65})},glove(){ps(.14,{f:870,q:.85,gain:.58}),Co(180,.155,{gain:.39,to:78}),ps(.105,{f:1420,gain:.21,at:.022})},goal(){rh("roar",.8,{out:Ti}),ps(.48,{type:"lowpass",f:570,gain:.16,attack:.052})},ooh(){rh("ooh",.5,{out:Ti}),ps(.28,{f:480,q:1,gain:.13,attack:.033,f2:295})},tension(){fr("shot")},click(){Co(320,.085,{gain:.064,to:190})},fanfare(){[233.08,293.66,349.23,466.16].forEach((n,e)=>Co(n,.62,{gain:.113,at:e*.133,attack:.018}))}}});function lg(n,e,t,i,s){let r=ks(e,n,-1),o=Yf(r),a=it(Math.hypot(...r),Math.abs(i-s)+.01,i+s-2e-4),l=(a*a+i*i-s*s)/(2*a),c=Math.sqrt(Math.max(0,i*i-l*l)),A=Yf(qf(o,qf(t,o)));return[ks(ks(n,o,l),A,c),ks(n,o,a)]}function hh(n,e=[0,1],t=null){let i=e[2]||0;n<i-.07?(e=[0,1.08],n=Math.min(n,-.07)):i>0&&(n=(n-i+.07)*(1+Math.min(.09,i*.62))-.07);let s=t?.[2];n>0&&(n*=s===2?.66:s===0?.86:1.02);let r=Math.abs(e[0])<.45?0:Math.sign(e[0]),o=r||1,a=!!r,l=(z,V)=>ag((n-z)/(V-z)),c=e[1],A=it((c-.26)/1.84),u=it((Math.abs(e[0])-.8)/2.15,.14,1.03),h=l(-.37,-.07)*(1-l(-.07,.14)),f=l(-.07,.39),d=l(.015,.37),v=l(-.1,.08),g=.62+A*.24,p=l(.48,g),x=l(g,g+.42),b=Bo(ub*x),w=Bo(11*n)*.045*(1-l(-.48,-.12)),E=.017*Bo(7*n)*(1-v),S=0,m,y,P,T,B;if(a){let z=it((n+.07)/.65);m=w+o*(u*(1.98*ag(z)+.43*f)+.085*p+.047*x);let V=it((n-.085)/(g-.085));y=.847+E-.142*h+.032*v+(.06+.69*A)*4*V*(1-V)-.66*V*V,y=Math.max(.219,y-.035*b)-.005*x,P=.03+.28*f+.16*p+.05*x,T=o*(.14*v+(1.56-.59*A-.14)*f+(.59*A-.253)*p-.12*x),B=.23+.21*h-.18*f+.44*x}else m=w+e[0]*.56*f,y=.84+E-.13*h+(A-.5)*.53*f*(1-l(.55,.87)),P=.03+.23*f,T=0,B=.26+.23*h+(.46-A*.49)*f*(1-l(.56,1.04));let L=[m,y,P],k=[Bo(T)*lh(B),lh(T)*lh(B),Bo(B)],I=[lh(T),-Bo(T),0],G=Yf(qf(I,k)),Q=(z,V,re)=>ks(ks(ks(L,k,V),I,z),G,re),H=Q(0,.74,.03),q=Q(0,.56,0),U={base:L,up:k,right:I,front:G,head:H,neck:q,arms:[],legs:[]};for(let z of[-1,1]){let V=z===o,re=Q(z*.1,-.07,0),Ee=[z*(.275+.045*h)+w*.48,.071,V?.018:-.018];if(a){let ne=V?l(-.075,.32):l(.08,.36),Me=[m-o*((V?.48:.75)+.16*p),Math.max(.081,y+(V?-.28:.018)+.13*f-.17*A+.11*p),P-(V?.46:.19)+.09*x];V||(Me[1]+=.125*p+.088*b),Me[1]=Ah(Me[1],V?.104:.17,x),Me[2]=Ah(Me[2],P+(V?-.16:.06),x),Ee=ch(Ee,Me,ne)}else Ee[0]+=z*.13*f*(1-l(.56,1)),Ee[1]+=Math.max(0,y-.93);let[K,le]=lg(re,Ee,[z*.21,a?f*(.36-.19*x):0,1],.42,.4),ye=Q(.25*z,.49,0),Ie=Q(z*(.47+h*.11),.02-h*.09,.23+h*.07),ce;if(a){let ne=it(c+S-.065+(V?-.11:.14),.145,2.25),Se=y+(V?-.12:.12),Me=Ah(ne,Se+.09,p);ce=[m+o*(1.16-(V?.06:.01)-.11*A),Math.max(.135,Me),P+.36+(V?.02:.1)],ce=ch(ce,[m+o*(V?.83:.49),V?.115:.168,P+(V?.46:.76)],x)}else{let ne=it(c+S,.24,2.14);ce=ch([z*.112,ne,P+.55],Ie,l(.6,1.14))}let Oe=ch(Ie,ce,d),[Mt,ie]=lg(ye,Oe,[z*.58,-.87+1.75*p,-.43+.45*x],.3,.334);U.arms.push({s:z,shoulder:ye,elbow:Mt,palm:ie}),U.legs.push({s:z,hip:re,knee:K,foot:le,tilt:a?d*(V?.49:.83):0})}return U}function cg(n){let e=[[n.base,n.neck,.189,"body"],[n.head,n.head,.132,"head"]];for(let{shoulder:t,elbow:i,palm:s}of n.arms)e.push([s,s,.137,"glove"],[i,s,.078,"arm"],[t,i,.078,"arm"]);for(let{hip:t,knee:i,foot:s}of n.legs)e.push([t,i,.091,"leg"],[i,s,.076,"leg"],[s,ks(s,[0,0,.145]),.069,"boot"]);return e}var Bo,lh,ub,it,Ah,ks,ch,Yf,qf,ag,uh=ct(()=>{Bo=Math.sin,lh=Math.cos,ub=Math.PI,it=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Ah=(n,e,t)=>n+(e-n)*t,ks=(n,e,t=1)=>n.map((i,s)=>i+t*e[s]),ch=(n,e,t)=>n.map((i,s)=>Ah(i,e[s],t)),Yf=n=>n.map(e=>e/(Math.hypot(...n)||1)),qf=([n,e,t],[i,s,r])=>[e*r-t*s,t*i-n*r,n*s-e*i],ag=n=>(n=it(n),n*n*(3-2*n))});function Zf(n){let e=n>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296)}function fb(n,e,t){let s=1.15*t.reach,r=.78*t.reach,o=Math.abs(n),a=Math.sign(n)||1;if(o<.6&&e<1.95)return{bx:n*.45,by:0,th:Math.asin(Math.max(-.5,Math.min(.5,n/1.6))),crouch:e<.7?1:0,mode:"stand"};if(o<.75)return{bx:n*.5,by:Math.max(0,Math.min(r,e-2.12+.2)),th:n*.3,crouch:0,mode:"jump"};let l=null;for(let c=0;c<=88;c+=2){let A=c*Math.PI/180,u=o-2.12*Math.sin(A),h=e-2.12*Math.cos(A);u<-.3||u>s||h<-.05||h>r||(!l||h<l.by)&&(l={bx:u,by:Math.max(0,h),th:A})}if(!l){let c=(e<.6?86:Math.min(82,30+o*14))*Math.PI/180;l={bx:s,by:Math.max(0,Math.min(r,e-2.12*Math.cos(c))),th:c}}return{bx:l.bx*a,by:l.by,th:l.th*a,crouch:0,mode:"dive"}}function Ag(n,e,t,i){if(n.t+=e,n.caught)return;if(n.t>=n.react&&t&&!(n.plan&&n.plan.pose)){let c=n.plan?Math.min(1,(n.t-n.react)/Math.max(.2,n.plan.tc-n.react)):0,A=i(n.read+(1-n.read)*n.track*c),u=A?n.t+A.t:n.t+.8,h=A?Math.max(-3.66-.4,Math.min(3.66+.4,A.x)):n.x0,f=A?Math.max(.15,Math.min(2.6,A.y)):1;n.plan={cx:h,cy:f,tc:u,start:null,pose:null,dur:0}}if(!n.plan)return;let s=n.plan;if(!s.pose){let c=s.cx-n.x0;n.x0+=Math.sign(c)*Math.min(Math.abs(c)*.6,1.8*n.quick*e);let A=fb(s.cx-n.x0,s.cy,n),u=(A.mode==="stand"?.2:A.mode==="jump"?.32:.3+.08*Math.abs(s.cx-n.x0))/n.quick;if(n.t>=s.tc-u-.04||n.t>n.react+1.2)s.pose=A,s.start=n.t,s.dur=u,n.mode=A.mode;else{n.bx=n.x0;return}}let r=s.pose,o=Math.min(1,(n.t-s.start)/s.dur),a=1-(1-o)*(1-o);if(r.mode==="stand"){n.bx=n.x0+r.bx*a,n.by=0,n.th=r.th*a,n.crouch=r.crouch*a;return}let l=n.t-s.start-s.dur;if(n.bx=n.x0+r.bx*a,n.th=r.th*a,l<=.08)n.by=r.by*Math.sin(Math.min(1,o*1.15)*Math.PI/2);else{let c=Math.min(1,(l-.08)/.4);if(n.by=r.by*(1-c*c),r.mode==="dive"){let A=Math.sign(r.th)*Math.PI/2;n.th=r.th+(A-r.th)*c*c}}}function hg(n){let e=n.crouch?2.12-.55*n.crouch:2.12,t=cl(n.bx,n.by+.12,n.z),i=cl(n.bx+Math.sin(n.th)*e,n.by+Math.cos(n.th)*e,n.z);return{a:t,b:i,r:.24}}function jf(n){return{p:[...n],v:cl(),w:cl(),knuckle:null,t:0,rolled:0}}function db(n,e){let t=n.v,i=n.w,s=Al(t);e[0]=-.0135*s*t[0]+.0102*(i[1]*t[2]-i[2]*t[1]),e[1]=-9.81-.0135*s*t[1]+.0102*(i[2]*t[0]-i[0]*t[2]),e[2]=-.0135*s*t[2]+.0102*(i[0]*t[1]-i[1]*t[0]);let r=n.knuckle;if(r&&s>14&&n.p[1]>.11+.02){let o=Math.min(1,(s-14)/10);e[0]+=r.ax*o*Math.sin(n.t*r.fx+r.px),e[1]+=r.ay*o*Math.sin(n.t*r.fy+r.py)}}function ll(n,e,t,i,s,r){let o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],a=[n.p[0]-e[0],n.p[1]-e[1],n.p[2]-e[2]],l=Math.max(0,Math.min(1,Jf(a,o)/(Jf(o,o)||1))),c=[e[0]+o[0]*l,e[1]+o[1]*l,e[2]+o[2]*l],A=[n.p[0]-c[0],n.p[1]-c[1],n.p[2]-c[2]],u=Al(A),h=.11+i;if(u>=h||u===0)return null;let f=[A[0]/u,A[1]/u,A[2]/u];n.p[0]=c[0]+f[0]*h,n.p[1]=c[1]+f[1]*h,n.p[2]=c[2]+f[2]*h;let d=Jf(n.v,f);if(d>=0)return null;let v=-d;return n.v[0]-=(1+s)*d*f[0],n.v[1]-=(1+s)*d*f[1],n.v[2]-=(1+s)*d*f[2],r||(n.w[0]*=.3,n.w[1]*=.3,n.w[2]*=.3),n.knuckle=null,{n:f,q:c,t:l,speed:v}}function dh(n,e){return{b:n,world:e,ev:[],result:null,flags:{wall:0,keeper:0,post:0,crossed:!1,goal:!1},time:0,settle:0,cross:null,inGoal:!1}}function $f(n,e){let t=n.b,i=n.world,s=n.flags;if(n.time+=e,t.t+=e,i.keeper){let a=i.keeper;if(a.caught){let l=hg(a);t.p[0]=l.a[0]+(l.b[0]-l.a[0])*.62,t.p[1]=Math.max(.11,l.a[1]+(l.b[1]-l.a[1])*.62),t.p[2]=a.z+.25,t.v[0]=t.v[1]=t.v[2]=0,Ag(a,e,t,()=>null),ug(n);return}Ag(a,e,t,l=>pb(t,l,i.wall))}db(t,fh),t.v[0]+=fh[0]*e,t.v[1]+=fh[1]*e,t.v[2]+=fh[2]*e;let r=t.p[2];t.p[0]+=t.v[0]*e,t.p[1]+=t.v[1]*e,t.p[2]+=t.v[2]*e;let o=Math.exp(-e/6);if(t.w[0]*=o,t.w[1]*=o,t.w[2]*=o,t.p[1]<.11){if(t.p[1]=.11,t.v[1]<0){let a=-t.v[1];t.v[1]=a>.7?a*.5:0,a>1.2&&n.ev.push({type:"bounce",speed:a,p:[...t.p]}),t.v[0]*=.93,t.v[2]*=.93,t.w[0]*=.7,t.w[1]*=.85,t.w[2]*=.7,t.knuckle=null}if(t.v[1]===0){let a=Math.max(0,1-1.1*e);t.v[0]*=a,t.v[2]*=a,t.rolled=1}}if(i.wall)for(let a of i.wall){if(Math.abs(t.p[0]-a.x)>.6||Math.abs(t.p[2]-a.z)>.6)continue;let l=ll(t,[a.x,.18,a.z],[a.x,1.6,a.z],.25,.3,!1);l&&(s.wall++,n.ev.push({type:"wall",speed:l.speed,p:[...t.p],who:a}))}if(i.keeper&&!i.keeper.caught&&t.p[2]<3&&t.p[2]>-1){let a=i.keeper,l=hg(a),c=ll(t,l.a,l.b,l.r,.28,!1);if(c){s.keeper++;let A=c.t<.75;c.speed<14.5&&A&&!s.goal?(a.caught=!0,n.ev.push({type:"catch",speed:c.speed,p:[...t.p]})):(t.v[0]+=Math.sign(t.p[0]-a.x0||1)*c.speed*.25,t.v[2]=Math.abs(t.v[2])*.6+1.5,n.ev.push({type:"save",speed:c.speed,p:[...t.p]}))}}if(t.p[2]>-2-.3&&t.p[2]<.5){let a=[[[-3.66,0,0],[-3.66,2.44,0]],[[3.66,0,0],[3.66,2.44,0]],[[-3.66,2.44,0],[3.66,2.44,0]]];for(let l=0;l<3;l++){let c=ll(t,a[l][0],a[l][1],.06,.62,!0);c&&(s.post++,n.ev.push({type:l===2?"bar":"post",speed:c.speed,p:[...t.p]}))}}if(!s.crossed&&t.p[2]<-.11&&r>=-.11&&(s.crossed=!0,n.cross={x:t.p[0],y:t.p[1],t:n.time,speed:Al(t.v)},Math.abs(t.p[0])<3.66&&t.p[1]<2.44&&(s.goal=!0,n.inGoal=!0,n.ev.push({type:"goal",p:[...t.p]}))),n.inGoal){let a=!1;t.p[2]<-2+.11&&(t.p[2]=-2+.11,t.v[2]<0&&(a=Al(t.v)>3,t.v[2]*=-.08,t.v[0]*=.35,t.v[1]*=.35)),Math.abs(t.p[0])>3.66-.11&&(t.p[0]=Math.sign(t.p[0])*(3.66-.11),t.v[0]*t.p[0]>0&&(a=a||Math.abs(t.v[0])>3,t.v[0]*=-.1,t.v[2]*=.5)),t.p[1]>2.44-.11&&(t.p[1]=2.44-.11,t.v[1]>0&&(a=a||t.v[1]>3,t.v[1]*=-.1,t.v[2]*=.6)),a&&n.ev.push({type:"net",p:[...t.p],v:[...t.v]})}else s.crossed&&t.p[2]<-4.6&&t.v[2]<0&&(t.p[2]=-4.6,t.v[2]*=-.3,t.v[0]*=.5,t.p[1]<1.1&&n.ev.push({type:"board",p:[...t.p]}));Math.abs(t.p[0])>33&&t.v[0]*t.p[0]>0&&(t.v[0]*=-.3),ug(n)}function ug(n){if(n.result)return;let e=n.flags,t=n.b;if(e.goal){n.result=fg(n,"goal");return}let s=Al(t.v)<.4&&t.p[1]<=.11+.01,r=n.world.keeper&&n.world.keeper.caught;if(e.crossed||s||r||n.time>5||e.keeper&&n.time>(n.keeperAt||(n.keeperAt=n.time))+1.4){let o="short";e.keeper?o="save":e.wall?o="wall":e.post?o="post":e.crossed&&(o=n.cross.y>=2.44?"over":"wide"),n.result=fg(n,o)}}function fg(n,e){return{kind:e,at:n.time,cross:n.cross,post:n.flags.post>0,keeper:n.flags.keeper>0,wall:n.flags.wall>0}}function pb(n,e,t){let i={p:[...n.p],v:[...n.v],w:[n.w[0]*e,n.w[1]*e,n.w[2]*e],knuckle:null,t:n.t},s=dh(i,{wall:t,keeper:null});for(let r=0;r<400&&(dg(s,1/120),!(s.flags.crossed||s.result));r++)if(i.p[2]<.6&&i.v[2]<0){let o=(i.p[2]+0)/-i.v[2];return{x:i.p[0]+i.v[0]*o,y:Math.max(.11,i.p[1]+i.v[1]*o-4.9*o*o),t:s.time+o}}return s.cross?{x:s.cross.x,y:s.cross.y,t:s.cross.t}:null}function dg(n,e){let t=n.world.keeper;n.world.keeper=null,$f(n,e),n.world.keeper=t}function Kf(n,e,t,i,s){let r=jf(n),o=pg(t,i);r.v=[o[0]*e,o[1]*e,o[2]*e],r.w=[...s];let a=dh(r,{wall:null,keeper:null});for(let l=0;l<360;l++){if(dg(a,1/120),a.flags.crossed)return{x:a.cross.x,y:a.cross.y};if(a.result||r.v[2]>0)break}return{x:r.p[0],y:-1-Math.max(0,r.p[2])}}function mg(n,e,t,i){let s=e.x-n[0],r=n[2],o=Math.atan2(s,r),a=Math.hypot(s,r),l=Math.atan2(e.y-n[1],a)+.5*Math.asin(Math.min(1,9.81*a/(t*t))),c=.003;for(let u=0;u<7;u++){let h=Kf(n,t,o,l,i),f=h.x-e.x,d=h.y-e.y;if(Math.abs(f)<.01&&Math.abs(d)<.01)break;let v=Kf(n,t,o+c,l,i),g=Kf(n,t,o,l+c,i),p=(v.x-h.x)/c,x=(g.x-h.x)/c,b=(v.y-h.y)/c,w=(g.y-h.y)/c,E=p*w-x*b;if(Math.abs(E)<1e-6)break;let S=(w*f-x*d)/E,m=(-b*f+p*d)/E,y=Math.max(Math.abs(S),Math.abs(m));y>.15&&(S*=.15/y,m*=.15/y),o-=S,l-=m,l=Math.max(-.06,Math.min(.78,l))}let A=pg(o,l);return[A[0]*t,A[1]*t,A[2]*t]}var cl,Jf,Al,fh,pg,gg=ct(()=>{cl=(n=0,e=0,t=0)=>[n,e,t],Jf=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Al=n=>Math.hypot(n[0],n[1],n[2]);fh=cl();pg=(n,e)=>[Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e)]});function vg(n,e){return!Array.isArray(n)||!n.every(Number.isFinite)?!1:e?n.length===4&&Math.abs(n[0])<=4.2&&n[1]>=.12&&n[1]<=2.98&&[0,1,2].includes(n[2])&&[1,-1].includes(n[3]):(n.length===2||n.length===3&&n[2]>=0&&n[2]<=.26)&&Math.abs(n[0])<=3.6&&n[1]>=.12&&n[1]<=2.35}function ed(n,e){let[t,i,s,r]=n,o=Zf(e),a=()=>(o()+o()+o()-1.5)*[.105,.32,.16][s],l={x:t+a(),y:Math.max(.12,i+a()*.84)},c=[22,29.5,16.2][s],A=[27*r,0,-18*r][s],u=[s===2?14:0,A,0],h=mg(Hn,l,c,u);return{speed:c,v:h,w:u,wy:A,top:0,knuckle:null}}function hl(n,e,t,i=!1){if(!vg(n,!0)||!vg(e,!1))throw Error("Invalid play");let s=ed(n,t),{v:r,w:o}=s,a=jf(Hn);a.v=r.slice(),a.w=o.slice();let l=dh(a,{keeper:null,wall:[]}),c=[],A=[],u="",h=0;for(let d=0;d<=445;d++){if(i&&c.push(a.p.slice()),$f(l,1/240),!l.flags.crossed&&!u&&a.p[2]<1.4&&a.v[2]<0){let v=hh(l.time,e,n);for(let[g,p,x,b]of cg(v))if(ll(a,g,p,x,.34,!1)){u=b,l.flags.keeper++,a.v[2]=Math.max(3,Math.abs(a.v[2])*.55),a.v[0]+=Math.sign(a.p[0]||1)*2.6,a.v[1]=Math.max(1.7,a.v[1]*.72),l.ev.push({type:"save",p:[...a.p]});break}}for(let v of l.ev.splice(0))A.push({...v,t:l.time});!h&&(u||l.flags.crossed||l.flags.post&&a.v[2]>0)&&(h=l.time)}let f=u?"Save":l.flags.goal?"Goal":l.flags.post?"Woodwork":l.cross?.y>2.44?"Over":"Wide";return{shot:s,frames:c,events:A,result:f,saved:u,decide:h||.86}}function ul(n){let e=[0,0],t=[0,0];n.forEach((s,r)=>{t[r%2]++,s.result==="Goal"&&e[r%2]++});let i=-1;if(n.length<=10)for(let s of[0,1])e[s]>e[1-s]+5-t[1-s]&&(i=s);else n.length%2===0&&e[0]!==e[1]&&(i=e[0]>e[1]?0:1);return{goals:e,taken:t,winner:i}}function td(n,e){let t=Math.random,i=[.28,1.08,2.08][Math.floor(t()*3)];if(n)return[(t()<.5?-1:1)*(t()<.22?t()*.7:1.52+2.11*t()),it(i+(t()-.5)*.59,.14,2.59),Math.floor(t()*3),t()<.76?1:-1];let s=e.filter((o,a)=>a%2===0).slice(-2),r=s.length&&t()<.38?s[s.length-1].kick:null;return[r?Math.abs(r[0])<1?0:Math.sign(r[0])*2.88:t()<.21?0:t()<.5?-2.88:2.88,r?r[1]<.68?.28:r[1]>1.55?2.08:1.08:i]}var Hn,xg,nd=ct(()=>{uh();gg();Hn=[0,.11,11];xg=(n,e,t)=>{let i=t(),s=9;for(let r=0;r<e;r++){let o=r?t():i,a=Zf(o),l=()=>a()+a()+a()-1.5,c=Math.hypot(l(),l());c<s&&(s=c,i=o)}return i}});function _g(n,e,t,i){let s=e.join()+"/"+t.join()+!!i;if(n.meet?.key===s)return n.meet;let r=.5;if(i){let A=0;for(;A<i.length-1&&i[A][2]>.62;)A++;r=A/240,n.decide&&(r=Math.min(r,n.decide))}let o=gb(hh(r,e,t).arms),a=i&&i[Math.round(r*240)],l=a?Math.hypot(a[0]-o[0],a[1]-o[1]):9,c=a&&l<(n.result==="Save"?1.3:n.result?0:.34)?[a[0],Math.max(.12,a[1]),a[2]-.06]:null;if(c){let A=it(1.7-l,.45,1);o[0]+=(c[0]-o[0])*A,o[1]+=(c[1]-o[1])*A}return o[2]=a?Math.min(1,Math.max(.35,a[2]-.06)):.52,n.meet={key:s,at:r,hands:o,grab:c}}function bg(n,e,t,i){let s=new dA({canvas:n,antialias:!0,powerPreference:"high-performance"});s.outputColorSpace=Vt,s.toneMapping=nr,s.shadowMap.enabled=!0,s.shadowMap.type=er;let r={shadows:!0,shadowSize:2048,glow:(navigator.deviceMemory||8)>3},o=a0(s,r,[["KICKADEMY","#1557d6","#ffffff"],["PENALTY DUEL","#ffd23f","#10142e"],["PLAY FAIR","#ff5d73","#ffffff"],["MATCH NIGHT","#10142e","#64ffe0"]]),a=o.scene;o.setSky("night"),o.aimShadow(new dr(0,0,6),11);let l=new Is(16774111,.55);l.position.set(-3,4,6),a.add(l);let c=new Is(10471679,1.5);c.position.set(3,3,-5),a.add(c);let A=new Tn(48,1,.05,600),u=[fl(0,!1),fl(1,!1)],h=[fl(0,!0),fl(1,!0)],f=z0(),d=H0(),v=G0();for(let ie of u.concat(h))a.add(ie.root);let g=(ie=null)=>{id=ie;for(let ne of[0,1]){let Se=u[ne],Me=fl(ne,!1);Me.root.visible=Se.root.visible,a.add(Me.root),u[ne]=Me,x===Se&&(x=Me),Se.free()}};a.add(f,d.mesh,v.mesh);let p=new dr(0,0,-1),x,b,w=1,E="menu",S=0,m=0,y,P=0,T=!1,B=!1,L=!1;location.hash==="#test"&&(window.__pitch={get s(){return{t:m,state:E,sequence:y,ball:f,striker:x,keeper:b,cam:A,W:o,scene:a,renderer:s}},step(ie){S+=ie,Oe(ie),o.update(S,ie),d.update(A),v.update(ie,S),o.render(a,A)},look(...ie){H(...ie),o.render(a,A)},prepare:ye,set(ie){m=ie,E="still"}});let k=Math.min(devicePixelRatio,1.65),I=performance.now(),G=0;function Q(ie){x=u[ie],b=h[1-ie];for(let ne of[...u,...h])ne.root.visible=ne===x||ne===b}function H(ie,ne,Se,Me,ht,rt,St,$e){A.near=.05;let ke=Math.hypot(ie-Me,ne-ht,Se-rt);A.position.set(ie,ne,Se),A.lookAt(Me,ht,rt),A.fov=2*Math.atan(Math.max($e,St/A.aspect)*.5/ke)/mb,A.updateProjectionMatrix(),A.updateMatrixWorld()}function q(){let ie=A.aspect<.94;if(o.screen.visible=o.goal.userData.mesh.visible=!L,L){H(0,5.35,-8.75,0,1.5,0,8.94,6.05);return}let ne=L?10.15:ie?18.65:20.2,Se=L?1.35:ie?2.45:2.27,Me=L?8.5:ie?9.22:11.4,ht=L?5.1:ie?7:8.9,rt=L?1.13:ie?-.53:-.25;H(L?0:-.79*w,Se,ne,0,rt,0,Me,ht)}function U(){let ie=new dr(-3.66,2.44,0).project(A),ne=new dr(3.66,0,0).project(A),Se=new dr(0,1.08,0).project(A);return{x:(Math.min(ie.x,ne.x)+1)*innerWidth/2,y:(1-ie.y)*innerHeight/2,w:Math.abs(ne.x-ie.x)*innerWidth/2,h:(ie.y-ne.y)*innerHeight/2,cx:(1+Se.x)*innerWidth/2,cy:(1-Se.y)*innerHeight/2}}function z(){A.aspect=innerWidth/innerHeight,s.setPixelRatio(k),s.setSize(innerWidth,innerHeight,!1),(E==="aim"||E==="live")&&q()}function V(){for(let ie of[...u,...h])ie.mood=null,el(ie,.05,0);f.position.set(...Hn),f.rotation.set(0,0,0),d.clear(),o.cheer.value=0,B=!1}function re(ie,ne,Se){Q(ie),L=ne,w=Se,E="aim",V(),q(),x.root.visible=!0}function Ee(ie,ne,Se){re(ie,ne,Se),E="live",T=!1,P=-1,m=-fi,y=null}function K(ie,ne,Se,Me,ht){if(E!=="live")return;m=ie,w=ne[3];let rt=ne.join("/")+"/"+Me;if(y?.id!==rt){let $e={...ed(ne,Me),chip:ne[2]===2},ke=JA(Hn,p,w),pt=Pf(x,Cf(Hn,$e,w,ke),Hn);y={id:rt,plan:pt,event:0,shot:$e}}let St=y;if(m<-fi?KA(x,St.plan.from,Hn,S,w):Bf(x,St.plan,m+fi),$a(b,{t:m,time:S,late:Se[2],..._g(St,Se,ne,ht?.frames),ball:f.position}),m>=0&&ht){let $e=m*240,ke=Math.floor($e);f.position.fromArray(ht.frames[ke]).lerp(yg(ht.frames[ke+1]),$e-ke),f.rotation.set(-m*14,m*St.shot.wy,0),d.push(f.position),d.fade=.42}}function le(ie,ne,Se){let Me=f.quaternion.clone();ye(ie,ne),m=Se,E="play",P=-1,T=!1,f.quaternion.copy(Me),f.position.fromArray(y.frames[Math.floor(Se*240)])}function ye(ie,ne){Q(ne),V(),w=ie.kick[3];let Se=hl(ie.kick,ie.block,ie.seed,!0),Me=JA(Hn,p,w);y={...Se,...ie,plan:Pf(x,Cf(Hn,{...Se.shot,chip:ie.kick[2]===2},w,Me),Hn),event:0}}function Ie(){ye({kick:[2.95,2.02,0,1],block:[2.88,2.08],seed:314159},0),E="menu",m=.355}function ce(ie,ne,Se=-1){P=Se,T=Se!==-1,ye(ie,ne),E="play",m=-fi-.23,T||Dn.tension()}function Oe(ie){let ne=y,Se=E==="menu",Me=m;if(Se)m+=ie*.076,m>.662&&(m=.331,V());else if(E==="play"){let ke=m>=-.102&&m<.092||m>=ne.decide-.125&&m<ne.decide+.13;m=Math.min(1.8,m+ie*(T?ke?.16:.54:ke?.39:1)),Me<0&&m>=0&&(m=0,Dn.kick(ne.shot.speed/28))}m<-fi?KA(x,ne.plan.from,Hn,S,w):Bf(x,ne.plan,m+fi),$a(b,{t:m,time:S,late:ne.block[2],..._g(ne,ne.block,ne.kick,ne.frames),ball:f.position,sad:ne.result==="Goal"&&m>ne.decide});let ht=Math.max(0,m)*240,rt=Math.floor(ht),St=ne.frames;f.position.fromArray(St[rt]).lerp(yg(St[rt+1]),ht-rt),f.rotation.set(-Math.max(0,m)*14,Math.max(0,m)*ne.shot.wy,0),m>0&&m<1.2&&E!=="still"&&d.push(f.position),d.fade=it(1-(m-ne.decide)*2)*.59;let $e=ne.kick[0]<0?-1:1;if((Se||T)&&(o.screen.visible=o.goal.userData.mesh.visible=!0),Se){x.root.visible=!1;let ke=1.93+Math.sin(S*.85)*.15;H(4.7,1.53,5.2,ke,1.26,0,5.2,4.52)}else if(!T&&P===-1)q();else if(P===1){let ke=it(m/ne.decide),pt=it(-m/.85),_t=Math.max(.06,f.position.z+1.15*pt);H(-w*(4.5+ke*1.6),1.13,_t+2+1.4*ke,f.position.x*.52-w*.46*pt,Math.max(.9,f.position.y*.65),_t,4.38+ke*.56,4.18)}else if(P===2)H($e*3.3,1.25,-1.74,f.position.x*.54,Math.max(.91,f.position.y),Math.max(.6,f.position.z*.68),5.9,4.8);else{let ke=A.aspect<.94,pt=it((m+fi)/fi),_t=pt*pt*(3-2*pt),Zt=it((m-.008)/Math.max(.38,ne.decide+.015)),ot=Zt*Zt*(3-2*Zt);if(P===0||!L||m<.075){let on=((ke?18.65:20.2)-(ke?2.8:3.55)*_t)*(1-ot)+ot*7.4,gt=w*(-.79+1.86*_t)*(1-ot)+ne.kick[0]*.35*ot,ut=(ke?6.8:8.1)*_t*(1-ot),ue=ke?-.53:-.25,Ot=ue+(1.01-ue)*_t,Ue=ke?9.22:11.4,He=ke?7:8.9;H(gt,(ke?2.45:2.27)*(1-_t)+_t*(1.65-.2*ot),on,.48*ne.kick[0]*ot,Ot,ut,(Ue-2.84*_t)*(1-ot)+ot*6.85,He-(ke?1.8:2.08)*_t-1.36*ot)}else x.root.visible=!1,H(-.95*$e*(1-ot),1.4,10.9-4.9*ot,ne.kick[0]*ot*.49,1.04,0,8.66-2.28*ot,4.35)}if(!Se&&E==="play"){for(;ne.event<ne.events.length&&ne.events[ne.event].t<=m;){let ke=ne.events[ne.event++];ke.type==="goal"?(Dn.goal(),o.cheer.value=1,v.fire(new dr(f.position.x,2.38,-1),82)):ke.type==="net"?(Dn.net(),o.netHit(ke.p,ke.v)):ke.type==="save"?(Dn.glove(),Dn.ooh()):ke.type==="post"||ke.type==="bar"?Dn.post():ke.type==="bounce"&&Dn.bounce(.5)}!B&&m>ne.decide+.1&&(B=!0,x.mood=ne.result==="Goal"?"jump":"sad",el(b,ne.result==="Goal"?0:.9,ne.result==="Goal"?-.25:.1),e(ne,T)),m>Math.max(1.45,ne.decide+.76)&&(E="still",t(T))}}function Mt(ie){requestAnimationFrame(Mt);let ne=(ie-I)/1e3;if(document.hidden||E==="menu"&&ne<.032)return;I=ie;let Se=it(ne,0,.074);S+=Se;for(let Me of[x,b])O0(Me,Se);ne>.05&&++G>45&&(r.glow?r.glow=!1:k>1?(k=Math.max(1,k-.3),z()):s.shadowMap.enabled&&(s.shadowMap.enabled=!1,a.traverse(Me=>{Me.material&&(Me.material.needsUpdate=!0)})),G=0),E==="live"?i(ie):E==="aim"?(KA(x,JA(Hn,p,w),Hn,S,w),$a(b,{t:-4,time:S,at:0,hands:[0,1,1],ball:f.position})):Oe(Se),o.update(S,Se),d.update(A),v.update(Se,S),o.render(a,A)}return z(),Ie(),requestAnimationFrame(Mt),{dress:g,aim:re,play:ce,menu:Ie,resize:z,rect:U,tracking:Ee,sample:K,carry:le}}var dr,yg,mb,gb,Mg,vb,id,wg,xb,fl,Sg=ct(()=>{wn();l0();hf();k0();V0();Xf();nd();uh();dr=F,yg=n=>new dr(...n),mb=Math.PI/180,gb=n=>n[0].palm.map((e,t)=>(e+n[1].palm[t])/2);Mg=[{shirt:"#1557d6",trim:"#ffd23f",shorts:"#0e2f7a",socks:"#1557d6",style:"stripes",boots:"#ff5a1f",skin:"#c98d5e",hair:"#17100c",cut:"curly",number:10,name:"Blaze"},{shirt:"#e2263c",trim:"#ffffff",shorts:"#ffffff",socks:"#e2263c",style:"bolt",boots:"#b6ff2e",skin:"#7a4a2c",hair:"#17100c",cut:"flat",number:7,name:"Storm"}],vb=[{shirt:"#19d3a2",trim:"#10142e",shorts:"#10142e",socks:"#19d3a2",boots:"#f4f7fb",gloves:"#ffffff",sleeves:1,skin:"#e8b48c",hair:"#3a2215",cut:"side",number:1,name:"Keeper",ink:"#10142e",outline:"#ffffff"},{shirt:"#ffab19",trim:"#10142e",shorts:"#10142e",socks:"#ffab19",boots:"#f4f7fb",gloves:"#ffffff",sleeves:1,skin:"#a36a40",hair:"#17100c",cut:"short",number:1,name:"Keeper",ink:"#10142e",outline:"#ffffff"}],id=null,wg=(n,e)=>({...Mg[n],...e,hair:e.hairColor,cut:e.hair,band:e.hair==="tail"?n?"#ffffff":"#ffd23f":void 0}),xb=n=>(cr.find(e=>e.id===n)||cr[0]).look,fl=(n,e)=>U0(e?vb[n]:id?wg(n,xb(id[n])):n?Mg[1]:wg(0,Ns().look))});var Nb={};function ud(n,e){try{return JSON.parse((n===".session"?sessionStorage:localStorage).getItem(Rg+n))??e}catch{return e}}function od(n,e){try{(n===".session"?sessionStorage:localStorage).setItem(Rg+n,JSON.stringify(e))}catch{}}function Ig(n){if(fd="",Gs)try{Gs.postMessage({type:"award",goals:n.slice()})}catch{}}function gr(n){clearTimeout(Eg),pl.textContent=n,pl.hidden=!1,Eg=setTimeout(()=>pl.hidden=!0,2400)}function vs(n){xr.hidden=!1,xr.innerHTML=`<article>${n}</article>`}function di(){xr.hidden=!0,xr.innerHTML=""}function Fo(n,e){ph.className=n,ph.innerHTML=e}function sd(){vs(`<h2>Sound</h2>
 <label class="mixrow" for="musicVolume">Music <output id="volLabel">${pr}%</output></label>
 <input id="musicVolume" type="range" min="0" max="100" step="5" value="${pr}">
 ${wt("voice","Commentary <b>"+(al()?"On":"Off")+"</b>","mixrow",'aria-pressed="'+al()+'"')}
 ${wt("sound","All sound <b>"+(Vi?"On":"Off")+"</b>","mixrow",'aria-pressed="'+Vi+'"')}
 ${wt("close","Done","primary")}`),je("#musicVolume").addEventListener("input",n=>{pr=Number(n.target.value),od(".music",pr),Vf(pr),je("#volLabel").textContent=pr+"%"})}function vr(){fr("menu"),di(),si=null,st=null,At="menu",yt="solo",ni=[],pn=0,Vs=0,mn.menu(),Og(),Fo("home",`<header>${_b()}<div>${mh("help","tip","How to play")}${mh("music","music","Music and commentary")}${Dg()}</div></header>
 <div class="title"><div class="eyebrow"><i></i>THE SHOOTOUT<i></i></div>
 <h1>PENALTY<br><em>DUEL</em></h1></div>
 <div class="actions">
 ${wt("solo",dn("ball")+"<span>Play vs CPU<small>5 kicks each</small></span>"+dn("arrow"),"main primary")}
 ${wt("online",dn("web")+"<span>Play online<small>Live, against your academy</small></span>"+dn("arrow"),"main netplay")}
 <div class="extras">${wt("training",dn("train")+" Training")}${wt("hero",""+Ns().name+" \xB7 Lv "+UA().level)}${wt("foot",zs===1?"Right foot":"Left foot")}</div></div>`),pd()}function wb(){vs(`<div class="kicker">PENALTY DUEL</div><h2>How to play</h2><div class="rule">${dn("ball")}<p><b>Shoot</b>Choose a shot style. Swipe to start your run and keep steering until contact. Power trades accuracy for speed.</p></div>
 <div class="rule">${dn("glove")}<p><b>Save</b>Watch from behind the keeper. Swipe at the kick. Aim high or low and swipe farther for a longer dive.</p></div>
 <div class="rule">${dn("cup")}<p><b>Win</b>Take five kicks each. A team wins early if the other cannot catch up. Tied? Play one kick each until someone leads.</p></div>
 ${wt("close","Got it","primary")}`)}function Ng(){if(!Gs||xh)return vs(`<h2>Play online</h2><p>${xh?"Online matches are for approved players, from their family\u2019s app.":"Open Penalty Duel from your family\u2019s Kickademy app to play live against others from your academy."}</p>${wt("close","Back","primary")}`);At="lobby",bn=null,_r(),ii||Mh()}function pd(){let n=je("[data-id=online] small"),e=Mb();n&&(n.textContent=e?`${e} ${e===1?"player is":"players are"} online now`:"Live, against your academy")}function _r(){if(At!=="lobby"||bn)return;let n=Ug()?Io:null,e=je(".people")?.scrollTop||0;vs(`<h2>Who\u2019s online</h2>${n?n.length?`<div class="people">${n.map(t=>`<button data-id="ask" data-ref="${Do(t.ref)}" ${t.free?"":"disabled"}>${ml(t.hero)}<b>${Do(t.name)}<small>${t.free?"Lv "+Number(t.level):"Playing now"}</small></b><i>${t.free?"Play":""}</i></button>`).join("")}</div>`:"<p>No one from your academy is here right now. Names show up here as soon as they open Penalty Duel.</p>":'<div class="progress"></div><p id="netline">Connecting\u2026</p>'}
 ${n&&!n.some(t=>t.free)?wt("solo","Play the computer","secondary"):""}${wt("offline","Back","link")}`),je(".people")&&(je(".people").scrollTop=e)}function Tg(n){vs(bn==="in"?`<div class="invite">${ml(n.hero)}<h2>${Do(n.name)} wants to play!</h2></div><div class="split">${wt("no","Not now","secondary")}${wt("yes","Play","primary")}</div>`:`<div class="invite">${ml(n.hero)}<h2>Waiting for ${Do(n.name)}</h2></div><div class="progress"></div>${wt("unask","Cancel","link")}`)}function Mh(){if(!(Qi||xh||!Gs)){Qi=!0,gs=!0;try{Gs.postMessage({type:"online"})}catch{}clearTimeout(ad),ad=setTimeout(()=>{Qi&&(Qi=!1,cd())},12e3)}}function bb(n){if(clearTimeout(ad),!gs){Qi=!1;return}if(n.off){Qi=!1,gs=!1,xh=!0,At==="lobby"&&(vr(),Ng());return}if(!n.path)return Qi=!1,cd();let e=new WebSocket(Eb(n.path));ii=e;let t=setTimeout(()=>{e.readyState===0&&e.close()},9e3);e.onopen=()=>{clearTimeout(t),Qi=!1,dl=0,Lg=!1,Og()},e.onmessage=i=>{if(ii===e){let s;try{s=JSON.parse(i.data)}catch{return}Tb(s)}},e.onclose=i=>{if(clearTimeout(t),ii===e){if(ii=null,Qi=!1,Io=null,pd(),bn&&(bn=null,di()),i.code===4001){gs=!1,(yt==="online"||At==="lobby")&&bh("Penalty Duel was opened somewhere else.");return}cd()}}}function Og(){Pi({op:["menu","lobby"].includes(At)?"here":"away",hero:Ns().id})}function Sb(){let n=ii;if(ii=null,Io=null,Qi=!1,bn&&(bn=null,di()),n)try{n.close()}catch{}}function cd(){if(gs){if(++dl>6){gs=!1,dl=0,(yt==="online"||At==="lobby")&&bh("Can\u2019t reach the online game. Check the connection.");return}if(Lg=!0,yt==="online"){let n=je("#netline");n&&(n.textContent="Reconnecting\u2026")}else _r();setTimeout(()=>{gs&&!ii&&Mh()},Math.min(6e3,500*dl*dl))}}function Pi(n){return ii&&ii.readyState===1?(ii.send(JSON.stringify(n)),!0):!1}function Tb(n){if(n.type==="lobby"){Io=Array.isArray(n.players)?n.players:[],yt!=="online"&&(pd(),_r());return}if(n.type==="asking"){bn="out",Tg(n);return}if(n.type==="asked"){if(!["menu","lobby"].includes(At))return Pi({op:"no",to:n.ref});bn="in",ld=n.ref,Tg(n),Dn.tension();return}if(n.type==="unasked"){bn&&(bn=null,di(),_r()),n.why&&gr(n.why);return}if(n.type==="closed"){yt==="online"?bh(n.why):n.why&&gr(n.why);return}if(n.type!=="match")return;ti=n.rival||ti,yt!=="online"&&(yt="online",ms=!1,vh="",Ci=null,bn=null,di());let e=[0,1].map(i=>i===n.seat?Ns().id:ti?ti.hero:"kian"),t=e.join()+(ti?"":"?");ti&&t!==Ad&&(Ad=t,mn.dress(e)),Ub(n)}function bh(n){Ci=null,vh="",ti=null,Ad="",si=null,st=null,bn=null,mn.dress(),vr(),n&&gr(n)}function Cb(){yt==="online"&&Pi({op:"leave"}),bh("")}function Pb(){vs(`<div class="kicker">NO SCOREBOARD</div><h2>Training</h2><p>Repeat one role and watch every move in slow motion.</p>${wt("shots",dn("ball")+" Take penalties","primary")}${wt("saves",dn("glove")+" Practise saves","secondary")}${wt("close","Back","link")}`)}function kg(n){di(),yt=n,ms=["shots","saves"].includes(yt),ni=[],yr=-1,Vs=0,dd=0,pn=yt==="saves"?1:0,Pi({op:"away"}),_h()}function Uo(n=ni){let e=ul(n).goals,t=s=>{let r=n.filter((a,l)=>l%2===s),o=n.length>10?Math.max(0,Math.ceil(n.length/2)-5):0;return`<div class="club team${s}"><b>${Vs===s?"You":yt==="solo"?"CPU":ti?Do(ti.name):"Rival"}</b><div>${Array.from({length:5},(a,l)=>'<i class="'+(r[l+o]?r[l+o].result==="Goal"?"in":"out":"")+'"></i>').join("")}</div></div>`},i=ms?"Training "+(dd+1):pn>=10?"Sudden death":"Round "+(1+Math.floor(pn/2))+" / 5";return`<header>${mh("exit","exit","Leave match")}<div class="score">${ms?"":t(0)}<div class="points">${ms?dn("train"):e.join(" \u2013 ")}<small>${i}</small></div>${ms?"":t(1)}</div>${Dg()}</header>`}function Sh(){let n=mn.rect(),e=je("#aim");if(!e)return;Object.assign(e.style,{left:n.x+"px",top:n.y+"px",width:n.w+"px",height:n.h+"px"});let t=je("#dot");t&&(t.style.left=(Gn[0]+3.66)/7.32*100+"%",t.style.top=(1-Gn[1]/2.44)*100+"%");let i=je("#vector");if(i){let s=-Gn[0]*n.w/7.32,r=(1.08-Gn[1])*n.h/2.44;Object.assign(i.style,{left:n.cx+"px",top:n.cy+"px",width:Math.hypot(s,r)+"px",transform:"rotate("+Math.atan2(r,s)+"rad)"}),i.hidden=!st?.moved||Math.hypot(s,r)<7}}function Hs(n,e){let t=je("#label"),i=je("#hint");t&&t.textContent!==n&&(t.textContent=n),i&&i.textContent!==e&&(i.textContent=e)}function _h(){di(),At="aim",Ke=pn%2===Vs,Ln=null,si=null,Gn=Ke?[0,1.18]:Lo.slice(),mn.aim(pn%2,!Ke,zs),Fo("game live",Uo()+`<div class="role"><strong id="label">${Ke?"Your kick":"Your save"}</strong>
 <span id="hint">${Ke?"Swipe to shoot. Steer until contact.":"Watch the run-up. Swipe to dive."}</span><div id="meter" hidden><i></i></div></div>
 <div id="aim">${Ke?'<div id="dot"></div>':""}</div><div id="vector" hidden></div>
 <div class="controls"><div id="netline"></div>
 <div id="pad" class="${Ke?"boot":"glove"}"><div class="stick">${dn(Ke?"ball":"glove")}</div><b>${Ke?"Drag to kick":"Swipe in any direction"}</b></div>
 ${Ke?'<div class="options">'+Bg.map((n,e)=>wt("shot"+e,n,e===Ro?"picked":"")).join("")+"</div>":""}
 </div>`),st={moved:!1,block:Lo.slice(),delay:0,flight:null},Sh(),fr("match"),(pn<2||Math.random()<.4)&&Gi(Ke?"pready":"pkeep"),!Ke&&yt!=="online"&&md(performance.now()+yh+990,td(!0,ni))}function zg(){return 1+Math.floor(Math.random()*4294967294)}function md(n,e,t=zg()){At="run",Object.assign(st,{contact:n,kick:e,seed:t,moved:!1,submitted:!1,shotSent:!1,confirmed:!1,block:Lo.slice(),impact:null}),mn.tracking(pn%2,!Ke,e[3]);let i=je(".options");i&&(i.hidden=!0),Ke||(Gn=Lo.slice()),je("#meter").hidden=!1,pl.hidden=!0,Hs(Ke?"Keep aiming":"Get ready",Ke?"Drag left, right, high or low":"Watch the ball. Swipe as they kick."),Dn.tension()}function gd(n){let e=mn.rect(),t=si;if(!t)return;let i=n.clientX-t.x,s=n.clientY-t.y,r=it(i/Math.min(100,innerWidth*.25),-1,1),o=it(-s/Math.min(86,innerHeight*.1),-1,1);if(Ke)t.direct||n.clientY<=e.y+e.h+10&&n.clientY>e.y-80&&!t.pad?Gn=[it(((n.clientX-e.x)/e.w-.5)*7.32,-3.63,3.63),it((1-(n.clientY-e.y)/e.h)*2.44,.12,2.5)]:Gn=[it(t.base[0]+r*3.32,-3.58,3.58),it(t.base[1]+o*1.02,.15,2.42)];else{if(!st||st.submitted)return;let l=t.direct&&Math.hypot(i,s)<10;if(!l&&Math.hypot(i,s)<7)return;if(l)Gn=[it(-(n.clientX-e.cx)*7.32/e.w,-3.44,3.44),it(1.08+(e.cy-n.clientY)*2.44/e.h,.12,2.35)];else{let c=Math.max(1,Math.hypot(i,s)),A=i/c,u=-s/c,h=it(c/Math.min(76,innerWidth*.185),.35,1);Gn=[-it(A*1.46,-1,1)*3.23*h,it(1.08+1.46*u,.14,2.27)]}st.moved||(st.delay=st.impact===null?0:it((performance.now()-st.impact)*25e-5,0,.26)),st.moved=!0,st.block=[...Gn,st.delay]}Sh();let a=je(".stick");a&&(a.style.transform="translate("+r*37+"px,"+-o*15+"px)")}function wh(){return xr.hidden?Ke?At==="aim"||At==="launch"||At==="run"&&!st.shotSent&&performance.now()<st.contact:(At==="run"||At==="react")&&!st.submitted&&performance.now()>=st.contact-880:!1}function Bb(n){if(!si||si.id!==n.pointerId)return;wh()&&n.type==="pointerup"&&gd(n),si=null;let e=je(".stick");e&&(e.style.transform="")}function Hg(n){let e=st;At="react",e.impact=n,e.flight=hl(e.kick,Lo,e.seed,!0),Dn.kick(e.flight.shot.speed/28),Ke?(e.block=yt==="online"?Lo:td(!1,ni),e.submitted=!0,yt!=="online"&&Gg()):Hs("Dive now!","Swipe to reach the ball")}function Gg(){let n=st,{result:e}=hl(n.kick,n.block,n.seed);n.final={kick:n.kick,block:n.block,seed:n.seed,result:e}}function Rb(n,e){At="play",si=null,Ln=n,yt!=="online"&&(ni.push(Ln),ms||(yr=ul(ni).winner,yt==="solo"&&yr===Vs&&Ig(ul(ni).goals))),Fo("game",Uo(ni.slice(0,-1))+'<div id="result"></div>'),mn.carry(Ln,pn%2,e)}function Ib(){if(!st||!["run","react"].includes(At))return;let n=performance.now(),e=st,t=e.contact-n,i=je("#meter i");if(At==="run"){if(Ke&&!e.shotSent&&(e.kick=[...Gn,e.kick[2],e.kick[3]]),i&&(i.style.width=100*it(1-t/yh)+"%"),!Ke&&t<=880&&t>0&&(je("#meter")?.classList.add("go"),Hs("Dive now!",e.moved?"Follow the shot":"Swipe in any direction")),mn.sample(it(-t*.8512/yh,-1.12,0),e.kick,e.block,e.seed,null),t>0)return;if(Ke&&!e.shotSent&&(e.shotSent=!0,si=null,yt==="online"&&gl("play",{play:e.kick})),yt==="online"&&!Ke&&!e.confirmed){Hs("Watch the ball","Waiting for contact\u2026");return}Hg(n)}let s=n-e.impact;!Ke&&!e.submitted&&(i&&(i.style.width=100*it(1-s/Cg)+"%"),(s>=Cg||e.moved&&s>=Math.max(120,e.delay*4e3+115))&&(e.submitted=!0,si=null,yt==="online"?gl("play",{play:e.block}):Gg()));let r=it(s*25e-5,0,.26);if(mn.sample(r,e.kick,e.block,e.seed,e.flight),e.final&&r>=.22){Rb(e.final,r);return}e.submitted&&je("#pad")&&(je("#pad").hidden=!0,je("#meter").hidden=!0,je("#aim").hidden=!0,je("#vector").hidden=!0,Hs("",s>1200?"Waiting for the other player\u2026":""))}function hd(n=!1){fr("shot"),di(),At=n?"replay":"play",pl.hidden=!0,Fo("game",Uo(n?ni:ni.slice(0,-1))+'<div id="result"></div>'+(n?`<div class="controls"><div class="options">${["Pitch","Side","Net"].map((e,t)=>wt("view"+t,e,t===gh?"picked":"")).join("")}</div>${wt("skip","End replay","secondary")}</div>`:"")),mn.play(Ln,pn%2,n?gh:-1)}function Db(n,e){fr("result");let t=Ke===(Ln.result==="Goal"),i=Ln.result==="Goal"?"Goal!":Ln.result==="Save"?"Saved!":Ln.result+"!",s=n.saved?{glove:"Glove save",arm:"Arm save",body:"Body block",head:"Head block",leg:"Leg save",boot:"Boot save"}[n.saved]:Bg[n.kick[2]]+" \xB7 "+Math.round(n.shot.speed*3.6)+" km/h";if(je("#result")&&(je("#result").innerHTML=`<div class="verdict ${t?"yes":""}">${i}<small>${s}</small></div>`),!e){je("#screen header").outerHTML=Uo();let r=Ln.result;r==="Goal"?Ke?kf(!0,Ns().name):Gi("pbeaten"):r==="Save"?Gi(Ke?"pdenied":"psaved"):Gi(Ke?"pwide":"pmissed")}}function Vg(n){if(queueMicrotask(()=>{let o=je("#boardNote");o&&(o.textContent=fd||"Saving board points\u2026")}),!["play","replay"].includes(At))return;At="summary",fr("result");let e=yr!==-1,t=Vs===yr,i=Ke===(Ln.result==="Goal"),s=e?t?"You win!":"Rival wins":Ln.result==="Goal"?Ke?"You scored!":"Rival scored":Ln.result==="Save"?Ke?"Saved!":"Great save!":Ln.result+"!";e&&!n&&(t&&Dn.fanfare(),setTimeout(()=>Gi(t?"pwin":"plose"),500),t&&yt==="online"&&Pg!==Ci.room+Ci.series&&(Pg=Ci.room+Ci.series,Ig(ul(ni).goals)));let r=e?"Rematch":ms?"Try again":Ke?"Next \xB7 Save":"Next \xB7 Shoot";Fo("game",Uo()+`<div class="controls resultbar"><strong class="${(e?t:i)?"yes":""}">${s}</strong>
 ${e&&t&&["solo","online"].includes(yt)&&Gs?'<small id="boardNote" class="board-note" role="status"></small>':""}
 <div class="split">${wt("replay",dn("replay")+" Replay","secondary")}${wt("next",r+dn("arrow"),"primary")}</div>
 ${e?wt("leave","Back to menu","link"):""}</div>`)}function Lb(){if(At==="summary"){if(yt==="online"){At="sending",Qg("Waiting for your rival\u2026"),gl("ready");return}if(yr!==-1){kg("solo");return}ms?dd++:pn++,_h()}}function Qg(n){Fo("game",Uo()+`<div class="controls resultbar"><div class="progress"></div><b>${n}</b><small id="netline"></small></div>`)}function Fb(){let n=Ns();vs(`<h2>Rival found!</h2><div class="meet"><div>${ml(n.id)}<b>You</b><small>${n.name} \xB7 Lv ${UA().level}</small></div><i>VS</i><div>${ml(ti.hero)}<b>${Do(ti.name)}</b><small>Lv ${ti.level}</small></div></div><p>${Ke?"You shoot first.":"You save first."}</p>`),setTimeout(()=>{!xr.hidden&&je(".meet")&&(di(),Sh())},2600)}function Ub(n){let e=Ci;Ci=n;let t=[n.series,n.turn,n.stage,n.ready,n.run?.contact].join("/");if(t!==vh)if(vh=t,Vs=n.seat,ni=n.history,yr=n.winner,n.stage==="choose")pn=n.turn,_h(),Ke||Hs("Your save","Waiting for the run-up\u2026"),!n.turn&&n.series===1&&ti&&!e?.turn&&!(e&&e.stage==="run")&&Fb();else if(n.stage==="run"){pn=n.turn,!["launch","aim"].includes(At)||!st?_h():di();let i=n.run;md(performance.now()+i.contact-n.now,[0,1.18,i.style,i.foot],i.seed),i.kick&&Ke&&(st.kick=i.kick,st.shotSent=!0)}else n.ready&&e?.stage===n.stage?(At="locked",Qg(n.stage==="final"?"Rematch requested\u2026":"Waiting for your rival\u2026")):(pn=n.turn-1,Ke=Vs===pn%2,e?.stage==="run"&&st&&["run","react"].includes(At)?(st.final=n.last,st.block=n.last.block,st.kick=n.last.kick,st.submitted=!0,st.confirmed=!0,At==="run"&&Hg(performance.now()),st.block=n.last.block):(Ln=n.last,mn.aim(pn%2,!Ke,zs),hd()));if(n.stage==="run"&&n.run.kick&&st&&(st.kick=n.run.kick,st.confirmed=!0),mr&&mr.turn===n.turn&&mr.series===n.series){let i=mr;mr=null,Pi(i)}else mr=null;je("#netline")&&(je("#netline").textContent=n.connected?"":"Your rival lost connection. Waiting\u2026")}function gl(n,e={}){if(!Ci)return;let t={op:n,turn:Ci.turn,series:Ci.series,...e};!Pi(t)&&n!=="sync"&&(mr=t)}var je,ph,xr,pl,Bg,yb,dn,wt,mh,Rg,Vi,zs,pr,Eg,Gs,fd,Dg,_b,mn,yt,At,ni,Vs,pn,yr,Ln,Gn,Ro,gh,dd,Ke,ms,Ci,Lg,vh,mr,Fg,ii,ti,gs,dl,Qi,ad,Io,bn,xh,ml,Do,Ug,Mb,ld,rd,Eb,Ad,si,st,Lo,yh,Cg,Pg,Wg=ct(()=>{Sg();hf();nd();uh();Xf();Hf();je=n=>document.querySelector(n),ph=je("#screen"),xr=je("#layer"),pl=je("#toast"),Bg=["Place","Power","Chip"],yb={ball:"M12 2a10 10 0 1 0 .01 0M12 7l5 4-2 5H9l-2-5 5-4zm0 0V2m5 9 4-2m-6 7 3 4m-9-4-3 4m1-9L3 9",web:"M12 2a10 10 0 1 0 .01 0M2 12h20M12 2q-8 10 0 20 8-10 0-20",music:"M9 17V5l12-2v12M9 9l12-2M9 17a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0M21 15a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0",audio:"M2 9h4l6-5v16l-6-5H2zM16 8q4 4 0 8M19 5q7 7 0 14",mute:"M2 9h4l6-5v16l-6-5H2zM16 9l6 6m0-6-6 6",exit:"M6 6l12 12M18 6 6 18",tip:"M12 2a10 10 0 1 0 .01 0M9 9a3.2 3.2 0 1 1 5 2.7Q12 13 12 14m0 3v.2",arrow:"M4 12h16m-7-7 7 7-7 7",back:"M20 12H4m7-7-7 7 7 7",replay:"M3 12a9 9 0 1 1 2 6M3 5v7h7M11 8l5 4-5 4z",play:"M6 4l14 8-14 8z",cup:"M7 3h10v7a5 5 0 1 1-10 0zM7 5H3q0 7 5 7m9-7h4q0 7-5 7m-4 3v5m-5 1h10",check:"M4 12l5 5L20 6",copy:"M9 9h12v12H9zM5 15H3V3h12v2",glove:"M5 11V5a1.5 1.5 0 1 1 3 0v5-7a1.5 1.5 0 1 1 3 0v7-7a1.5 1.5 0 1 1 3 0v7-5a1.5 1.5 0 1 1 3 0v8l2-3q3-2 3 1l-5 9H7L3 12q0-2 2-1z",train:"M12 5a7 7 0 1 0 .01 0M12 1v7m0 8v7M1 12h7m8 0h7"},dn=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${yb[n]}"/></svg>`,wt=(n,e,t="",i="")=>`<button data-id="${n}" class="${t}" ${i}>${e}</button>`,mh=(n,e,t)=>wt(n,dn(e),"tool",'aria-label="'+t+'"'),Rg="kd.penaltyDuel.v1";Vi=ud(".sound",!0),zs=ud(".foot",1)===-1?-1:1,pr=ud(".music",55);Wf(Vi);Vf(pr);Gs=null,fd="";window.addEventListener("message",n=>{n.source!==window.parent||n.data!=="kickademy-connect-v1"||!n.ports||!n.ports[0]||location.protocol!=="file:"&&n.origin!==location.origin||(Gs=n.ports[0],setTimeout(Mh,600),Gs.onmessage=e=>{let t=e.data;if(t&&t.type==="online"){bb(t);return}if(!t||t.type!=="points"||typeof t.text!="string")return;fd=t.text,gr(t.text);let i=je("#boardNote");i&&(i.textContent=t.text)})});Dg=()=>mh("sound",Vi?"audio":"mute","Sound"),_b=()=>`<div class="logo"><i>${dn("ball")}</i> KICKADEMY</div>`;try{mn=bg(je("#field"),Db,Vg,Ib)}catch(n){throw ph.innerHTML='<div class="wait">3D graphics unavailable. Open the game in a browser with WebGL 2 enabled.</div>',n}yt="solo",At="menu",ni=[],Vs=0,pn=0,yr=-1,Ln=null,Gn=null,Ro=0,gh=0,dd=0,Ke=!0,ms=!1,Ci=null,Lg=!1,vh="",mr=null;Fg=()=>vs(`<h2>Your player</h2><p>The same player in every Kickademy 3D game.</p>${m0()}${wt("close","Done","primary")}`);document.addEventListener("click",n=>{let e=n.target.closest("[data-hero]");e&&(f0(e.dataset.hero),mn.dress(),vr(),Fg())});ii=null,ti=null,gs=!1,dl=0,Qi=!1,ad=0,Io=null,bn=null,xh=!1,ml=n=>`<img class="face" src="../street-3v3/hero-${n}.webp" alt="" width="76" height="76">`,Do=n=>String(n).replace(/[&<>"]/g,e=>"&#"+e.charCodeAt(0)+";"),Ug=()=>ii&&ii.readyState===1;Mb=()=>Ug()&&Io?Io.filter(n=>n.free).length:0;ld="";setInterval(()=>Pi({op:"ping"}),2e4);document.addEventListener("visibilitychange",()=>{yt!=="online"&&(document.hidden?gs&&(Sb(),gs=!1,rd=!0):rd&&(rd=!1,Mh(),_r()))});rd=!1;Eb=n=>{let e=new URL(n,location.href);return e.protocol=e.protocol==="http:"?"ws:":"wss:",e.href};Ad="";si=null,st=null,Lo=[0,1.08,0],yh=1670,Cg=1040;document.addEventListener("pointerdown",n=>{if(n.target.closest("button,header,article")||si!==null||!xr.hidden||!wh()&&(Ke||At!=="run"))return;Po();let e=mn.rect();si={id:n.pointerId,x:n.clientX,y:n.clientY,base:Gn.slice(),pad:!!n.target.closest("#pad"),direct:n.clientY>e.y-18&&n.clientY<e.y+e.h+18};try{ph.setPointerCapture(n.pointerId)}catch{}if(wh()?gd(n):Hs("Get ready","Swipe when the bar turns green"),Ke&&At==="aim")if(yt==="online")At="launch",Hs("Get set","Keep steering"),je(".options").hidden=!0,gl("start",{style:Ro,foot:zs});else{let t=[...Gn,Ro,zs];md(performance.now()+yh,t,xg(t,1+Math.round(4*Math.max(0,UA().shot)),zg))}});document.addEventListener("pointermove",n=>{si?.id===n.pointerId&&wh()&&gd(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(n,Bb);window.addEventListener("resize",()=>{mn.resize(),Sh()});Pg="";document.addEventListener("pointerup",n=>{At==="menu"&&!n.target.closest("button")&&Po()});document.addEventListener("click",n=>{let e=n.target.closest("button")?.dataset.id;if(e){if(e==="sound"){Vi=!Vi,od(".sound",Vi),Wf(Vi),Vi&&Po();let t=je("#screen [data-id=sound]");t&&(t.innerHTML=dn(Vi?"audio":"mute")),je("#musicVolume")&&sd();return}if(Po(),e==="music")return sd();if(e==="voice"){zf(!al()),sd(),al()&&Gi("pready");return}if(Dn.click(),e==="help")return wb();if(e==="hero"){Fg();return}if(e==="foot"){zs*=-1,od(".foot",zs),vr();return}if(e==="training")return Pb();if(e==="solo"||e==="shots"||e==="saves")return bn=null,kg(e);if(e==="online")return Ng();if(e==="ask"){Pi({op:"ask",to:n.target.closest("button").dataset.ref})||gr("Connecting\u2026");return}if(e==="unask"){Pi({op:"unask"}),bn=null,_r();return}if(e==="yes"){Pi({op:"yes",to:ld});return}if(e==="no"){Pi({op:"no",to:ld}),bn=null,di(),_r();return}if(e==="offline"){vr();return}if(e==="close")return di();if(e==="exit"&&["run","react","launch"].includes(At)){gr("Finish this kick first");return}if(e==="exit")return vs(`<h2>Leave match?</h2><p>${yt==="online"?"The match ends for both of you.":"This shootout will end."}</p>${wt("close","Keep playing","primary")}${wt("leave","Leave match","link")}`);if(e==="leave"){yt==="online"?Cb():vr();return}if(e.startsWith("shot")){Ro=+e.slice(4),[...document.querySelectorAll(".options button")].forEach((t,i)=>t.classList.toggle("picked",i===Ro)),gr(["Accurate \xB7 79 km/h","Fast \xB7 106 km/h","Soft lift \xB7 58 km/h"][Ro]);return}if(e==="next")return Lb();if(e==="replay")return gh=1,hd(!0);if(e.startsWith("view"))return gh=+e.slice(4),hd(!0);if(e==="skip")return mn.aim(pn%2,!Ke,zs),Vg(!0)}});document.addEventListener("visibilitychange",()=>{og(),!document.hidden&&yt==="online"&&gl("sync")});vr()});TA();function Wm(n){let e=[],t=i=>{i.ports&&i.ports[0]&&e.push(i)};return window.addEventListener("message",t),Promise.all([fetch("../street-3v3/people.bin?v=1").then(i=>{if(!i.ok)throw Error("model");return i.arrayBuffer()}),document.fonts?document.fonts.load('400 40px "Lilita"').catch(()=>0):0]).then(async([i])=>{await zm(i),await n(),window.removeEventListener("message",t);for(let s of e)window.dispatchEvent(new MessageEvent("message",{data:s.data,origin:s.origin,source:s.source,ports:[...s.ports]}))})}Wm(()=>Promise.resolve().then(()=>(Wg(),Nb))).catch(()=>{document.querySelector("#screen").innerHTML='<div class="wait">The game could not load. Check the connection and open it again.</div>'});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
