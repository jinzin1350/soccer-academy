(()=>{var Wv=Object.defineProperty;var Ke=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Xv=(n,e)=>{for(var t in e)Wv(n,t,{get:e[t],enumerable:!0})};function qv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Yv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Yr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function c0(){let n=Yr("canvas");return n.style.display="block",n}function no(...n){let e="THREE."+n.shift();jr?jr("log",e,...n):console.log(e,...n)}function A0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ne(...n){n=A0(n);let e="THREE."+n.shift();if(jr)jr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ze(...n){n=A0(n);let e="THREE."+n.shift();if(jr)jr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ja(...n){let e=n.join(" ");e in qd||(qd[e]=!0,Ne(...n))}function h0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function ls(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function Tu(n,e){return(n%e+e)%e}function jv(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Jv(n,e,t){return n!==e?(t-n)/(e-n):0}function Za(n,e,t){return(1-t)*n+t*e}function Kv(n,e,t,i){return Za(n,e,1-Math.exp(-t*i))}function Zv(n,e=1){return e-Math.abs(Tu(n,e*2)-e)}function $v(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function eb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function tb(n,e){return n+Math.floor(Math.random()*(e-n+1))}function nb(n,e){return n+Math.random()*(e-n)}function ib(n){return n*(.5-Math.random())}function sb(n){n!==void 0&&(Yd=n);let e=Yd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rb(n){return n*Ka}function ab(n){return n*Jr}function ob(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function lb(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Cu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function cb(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),A=a((e+i)/2),u=r((e-i)/2),h=a((e-i)/2),f=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*A,c*u,c*h,o*l);break;case"YZY":n.set(c*h,o*A,c*u,o*l);break;case"ZXZ":n.set(c*u,c*h,o*A,o*l);break;case"XZX":n.set(o*A,c*p,c*f,o*l);break;case"YXY":n.set(c*f,o*A,c*p,o*l);break;case"ZYZ":n.set(c*p,c*f,o*A,o*l);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dA(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ru(n,e){if(e.constructor===Float32Array)return n;let t=dA(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Pu(n,e){if(e.constructor===Float32Array)return n;let t=dA(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function Ab(){let n={enabled:!0,workingColorSpace:eo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=Wr(s.r),s.g=Wr(s.g),s.b=Wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?to:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[eo]:{primaries:e,whitePoint:i,transfer:to,toXYZ:Jd,fromXYZ:Kd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:Jd,fromXYZ:Kd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),n}function es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Ih(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?lc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}function kh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Wh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){er.fromArray(n,r);let o=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),c=e.dot(er),l=t.dot(er),A=i.dot(er);if(Math.max(-Math.max(c,l,A),Math.min(c,l,A))>o)return!1}return!0}function ap(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ls()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function Dl(n,e,t,i,s,r){Or.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Wa.x=r*Or.x-s*Or.y,Wa.y=s*Or.x+r*Or.y):Wa.copy(Or),n.copy(e),n.x+=Wa.x,n.y+=Wa.y,n.applyMatrix4(d0)}function Eb(n,e,t,i,s,r,a,o){let c;if(e.side===$t?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Ni,o),c===null)return null;zl.copy(o),zl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(zl);return l<t.near||l>t.far?null:{distance:l,point:zl.clone(),object:n}}function Gl(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Ul),n.getVertexPosition(c,kl),n.getVertexPosition(l,Nl);let A=Eb(n,e,t,i,Ul,kl,Nl,hp);if(A){let u=new I;$i.getBarycoord(hp,Ul,kl,Nl,u),s&&(A.uv=$i.getInterpolatedAttribute(s,o,c,l,u,new Ce)),r&&(A.uv1=$i.getInterpolatedAttribute(r,o,c,l,u,new Ce)),a&&(A.normal=$i.getInterpolatedAttribute(a,o,c,l,u,new I),A.normal.dot(i.direction)>0&&A.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new I,materialIndex:0};$i.getNormal(Ul,kl,Nl,h.normal),A.face=h,A.barycoord=u}return A}function yp(n,e,t,i,s,r,a){let o=au.distanceSqToPoint(n);if(o<t){let c=new I;au.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function hr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(wp(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(wp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Sn(n){let e={};for(let t=0;t<n.length;t++){let i=hr(n[t]);for(let s in i)e[s]=i[s]}return e}function wp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Bb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Bu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}function Gr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ql(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function p0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Ib(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Fb(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=p0(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Ib(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}function _p(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Mp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function Sp(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Ub(){this._document.hidden===!1&&this.reset()}function Iu(n,e,t,i){let s=Wb(i);switch(t){case xu:return n*e;case Ic:return n*e/s.components*s.byteLength;case Fc:return n*e/s.components*s.byteLength;case Fs:return n*e*2/s.components*s.byteLength;case Uc:return n*e*2/s.components*s.byteLength;case yu:return n*e*3/s.components*s.byteLength;case zn:return n*e*4/s.components*s.byteLength;case kc:return n*e*4/s.components*s.byteLength;case Bo:case Do:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lo:case Io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Oc:case Gc:return Math.max(n,16)*Math.max(e,8)/4;case Nc:case zc:return Math.max(n,8)*Math.max(e,8)/2;case Hc:case Vc:case Wc:case Xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qc:case Fo:case qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $c:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case eA:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case tA:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case nA:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case iA:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case sA:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case rA:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case aA:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case oA:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case lA:case cA:case AA:return Math.ceil(n/4)*Math.ceil(e/4)*16;case hA:case uA:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Uo:case fA:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wb(n){switch(n){case Mn:case mu:return{byteLength:1,components:1};case la:case gu:case en:return{byteLength:2,components:1};case Dc:case Lc:return{byteLength:2,components:4};case Ei:case Bc:case Kn:return{byteLength:4,components:1};case vu:case bu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Pp,Au,Bp,ar,Dp,ra,Ni,$t,Bt,rs,aa,Si,hu,uu,Lp,or,Ip,Fp,Up,kp,Np,Op,zp,Gp,fu,du,Hp,Vp,Qp,Wp,Xp,qp,Yp,jp,Jp,$l,ec,tc,Xr,nc,ic,sc,rc,_o,Kp,Zp,Oi,Mo,So,Eo,To,Co,Ro,lr,tu,$p,pu,cr,oa,Cc,Rc,Dn,oi,ac,cn,e0,Po,fn,Pc,Fn,Mn,mu,gu,la,Bc,Ei,Kn,en,Dc,Lc,Ar,vu,bu,xu,yu,zn,ts,as,Ic,Fc,Fs,Uc,kc,Bo,Do,Lo,Io,Nc,Oc,zc,Gc,Hc,Vc,Qc,Wc,Xc,Fo,qc,Yc,jc,Jc,Kc,Zc,$c,eA,tA,nA,iA,sA,rA,aA,oA,lA,cA,AA,hA,uA,Uo,fA,$a,oc,Jl,nu,iu,su,ru,t0,ca,n0,os,Mt,eo,to,dt,Kl,i0,s0,r0,a0,wu,o0,l0,_u,Mu,Su,Eu,li,qr,qd,jr,u0,Ii,wn,Yd,Ka,Jr,pA,Fu,Ce,Ln,Uu,I,Dh,jd,ku,Qe,Lh,Jd,Kd,nt,Er,lc,hb,Kr,ub,Fh,jt,Nu,ot,cc,Vt,ir,Ac,Tc,Ve,Tr,bi,fb,db,_s,_l,Wn,Zd,$d,qn,io,pb,ep,Cr,Yi,Ml,za,mb,gb,tp,np,ip,sp,vb,Rr,Uh,Qt,Ht,bb,Zr,f0,Ms,Sl,Te,_n,so,Cs,xi,ji,Nh,Ji,Pr,Br,rp,Oh,zh,Gh,Hh,Vh,Qh,$i,_i,Ki,yi,El,Dr,Lr,Ir,Ss,Es,$s,Ga,Tl,Cl,er,Yt,Rl,xb,Ze,ro,ao,yt,yb,Ha,Xh,In,wb,ai,qh,Fr,Xn,Va,ln,pt,Yn,Pn,On,Yh,_b,Mb,wi,Sb,ci,$r,Ur,Qa,kr,Nr,Or,Wa,d0,Pl,Xa,Bl,op,jh,lp,oo,Zi,Jh,Ll,Il,ea,Ut,cp,tr,Fl,Ap,Ul,kl,Nl,Kh,Ol,hp,zl,We,qa,up,fp,Tb,dp,Hl,Zh,pp,$h,lo,ta,Rs,mp,Cb,co,ns,zr,gp,Vl,vp,Rb,Ya,ja,Ao,nr,Pb,Ql,Ps,bp,hc,uc,xp,au,Wl,Xl,ho,uo,jn,is,fo,po,ss,sr,Mi,kt,Fi,cs,Db,Lb,Pt,na,Jt,mo,Ui,fc,dc,Bs,pc,mc,gc,vc,Jn,Ds,bc,xc,yc,go,Ls,wc,Zl,_c,m0,ia,Hr,Mc,ki,vo,bo,eu,Ep,Tp,Sc,Yl,jl,Li,xo,Ts,Cp,Rp,Bn,rr,ou,Is,yo,Vr,Qr,sa,Ec,wo,Du,kb,Lu,Nb,Ob,zb,Gb,Hb,Vb,Qb,lu,Dt,qM,Ou,cu,zu=Ke(()=>{Pp=0,Au=1,Bp=2,ar=1,Dp=2,ra=3,Ni=0,$t=1,Bt=2,rs=0,aa=1,Si=2,hu=3,uu=4,Lp=5,or=100,Ip=101,Fp=102,Up=103,kp=104,Np=200,Op=201,zp=202,Gp=203,fu=204,du=205,Hp=206,Vp=207,Qp=208,Wp=209,Xp=210,qp=211,Yp=212,jp=213,Jp=214,$l=0,ec=1,tc=2,Xr=3,nc=4,ic=5,sc=6,rc=7,_o=0,Kp=1,Zp=2,Oi=0,Mo=1,So=2,Eo=3,To=4,Co=5,Ro=6,lr=7,tu="attached",$p="detached",pu=300,cr=301,oa=302,Cc=303,Rc=304,Dn=1e3,oi=1001,ac=1002,cn=1003,e0=1004,Po=1005,fn=1006,Pc=1007,Fn=1008,Mn=1009,mu=1010,gu=1011,la=1012,Bc=1013,Ei=1014,Kn=1015,en=1016,Dc=1017,Lc=1018,Ar=1020,vu=35902,bu=35899,xu=1021,yu=1022,zn=1023,ts=1026,as=1027,Ic=1028,Fc=1029,Fs=1030,Uc=1031,kc=1033,Bo=33776,Do=33777,Lo=33778,Io=33779,Nc=35840,Oc=35841,zc=35842,Gc=35843,Hc=36196,Vc=37492,Qc=37496,Wc=37488,Xc=37489,Fo=37490,qc=37491,Yc=37808,jc=37809,Jc=37810,Kc=37811,Zc=37812,$c=37813,eA=37814,tA=37815,nA=37816,iA=37817,sA=37818,rA=37819,aA=37820,oA=37821,lA=36492,cA=36494,AA=36495,hA=36283,uA=36284,Uo=36285,fA=36286,$a=2300,oc=2301,Jl=2302,nu=2303,iu=2400,su=2401,ru=2402,t0=3200,ca=0,n0=1,os="",Mt="srgb",eo="srgb-linear",to="linear",dt="srgb",Kl=7680,i0=519,s0=512,r0=513,a0=514,wu=515,o0=516,l0=517,_u=518,Mu=519,Su=35044,Eu="300 es",li=2e3,qr=2001;qd={},jr=null;u0={[$l]:$l,[tc]:sc,[nc]:nc,[Xr]:ic,[ec]:ec,[sc]:tc,[rc]:rc,[ic]:Xr},Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yd=1234567,Ka=Math.PI/180,Jr=180/Math.PI;pA={DEG2RAD:Ka,RAD2DEG:Jr,generateUUID:ls,clamp:at,euclideanModulo:Tu,mapLinear:jv,inverseLerp:Jv,lerp:Za,damp:Kv,pingpong:Zv,smoothstep:$v,smootherstep:eb,randInt:tb,randFloat:nb,randFloatSpread:ib,seededRandom:sb,degToRad:rb,radToDeg:ab,isPowerOfTwo:ob,ceilPowerOfTwo:lb,floorPowerOfTwo:Cu,setQuaternionFromProperEuler:cb,normalize:Pu,denormalize:Ru},Fu=class Fu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fu.prototype.isVector2=!0;Ce=Fu,Ln=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],A=i[s+2],u=i[s+3],h=r[a+0],f=r[a+1],p=r[a+2],g=r[a+3];if(u!==g||c!==h||l!==f||A!==p){let m=c*h+l*f+A*p+u*g;m<0&&(h=-h,f=-f,p=-p,g=-g,m=-m);let d=1-o;if(m<.9995){let b=Math.acos(m),y=Math.sin(b);d=Math.sin(d*b)/y,o=Math.sin(o*b)/y,c=c*d+h*o,l=l*d+f*o,A=A*d+p*o,u=u*d+g*o}else{c=c*d+h*o,l=l*d+f*o,A=A*d+p*o,u=u*d+g*o;let b=1/Math.sqrt(c*c+l*l+A*A+u*u);c*=b,l*=b,A*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=A,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],A=i[s+3],u=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+A*u+c*f-l*h,e[t+1]=c*p+A*h+l*u-o*f,e[t+2]=l*p+A*f+o*h-c*u,e[t+3]=A*p-o*u-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),A=o(s/2),u=o(r/2),h=c(i/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=h*A*u+l*f*p,this._y=l*f*u-h*A*p,this._z=l*A*p+h*f*u,this._w=l*A*u-h*f*p;break;case"YXZ":this._x=h*A*u+l*f*p,this._y=l*f*u-h*A*p,this._z=l*A*p-h*f*u,this._w=l*A*u+h*f*p;break;case"ZXY":this._x=h*A*u-l*f*p,this._y=l*f*u+h*A*p,this._z=l*A*p+h*f*u,this._w=l*A*u-h*f*p;break;case"ZYX":this._x=h*A*u-l*f*p,this._y=l*f*u+h*A*p,this._z=l*A*p-h*f*u,this._w=l*A*u+h*f*p;break;case"YZX":this._x=h*A*u+l*f*p,this._y=l*f*u+h*A*p,this._z=l*A*p-h*f*u,this._w=l*A*u-h*f*p;break;case"XZY":this._x=h*A*u-l*f*p,this._y=l*f*u-h*A*p,this._z=l*A*p+h*f*u,this._w=l*A*u+h*f*p;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],A=t[6],u=t[10],h=i+o+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(A-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(A-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+A)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+A)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,A=t._w;return this._x=i*A+a*o+s*l-r*c,this._y=s*A+a*c+r*o-i*l,this._z=r*A+a*l+i*c-s*o,this._w=a*A-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),A=Math.sin(l);c=Math.sin(c*l)/A,t=Math.sin(t*l)/A,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uu=class Uu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),A=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*A,this.y=i+c*A+o*l-r*u,this.z=s+c*u+r*A-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Dh.copy(this).projectOnVector(e),this.sub(Dh)}reflect(e){return this.sub(Dh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uu.prototype.isVector3=!0;I=Uu,Dh=new I,jd=new Ln,ku=class ku{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let A=this.elements;return A[0]=e,A[1]=s,A[2]=o,A[3]=t,A[4]=r,A[5]=c,A[6]=i,A[7]=a,A[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],A=i[4],u=i[7],h=i[2],f=i[5],p=i[8],g=s[0],m=s[3],d=s[6],b=s[1],y=s[4],x=s[7],S=s[2],E=s[5],v=s[8];return r[0]=a*g+o*b+c*S,r[3]=a*m+o*y+c*E,r[6]=a*d+o*x+c*v,r[1]=l*g+A*b+u*S,r[4]=l*m+A*y+u*E,r[7]=l*d+A*x+u*v,r[2]=h*g+f*b+p*S,r[5]=h*m+f*y+p*E,r[8]=h*d+f*x+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],A=e[8];return t*a*A-t*o*l-i*r*A+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],A=e[8],u=A*a-o*l,h=o*c-A*r,f=l*r-a*c,p=t*u+i*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=u*g,e[1]=(s*l-A*i)*g,e[2]=(o*i-s*a)*g,e[3]=h*g,e[4]=(A*t-s*c)*g,e[5]=(s*r-o*t)*g,e[6]=f*g,e[7]=(i*c-l*t)*g,e[8]=(a*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ja("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lh.makeScale(e,t)),this}rotate(e){return Ja("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lh.makeRotation(-e)),this}translate(e,t){return Ja("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ku.prototype.isMatrix3=!0;Qe=ku,Lh=new Qe,Jd=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kd=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt=Ab();lc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Er===void 0&&(Er=Yr("canvas")),Er.width=e.width,Er.height=e.height;let s=Er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Er}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=es(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(es(t[i]/255)*255):t[i]=es(t[i]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hb=0,Kr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hb++}),this.uuid=ls(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ih(s[a].image)):r.push(Ih(s[a]))}else r=Ih(s);i.url=r}return t||(e.images[this.uuid]=i),i}};ub=0,Fh=new I,jt=class n extends Ii{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=oi,s=oi,r=fn,a=Fn,o=zn,c=Mn,l=n.DEFAULT_ANISOTROPY,A=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ub++}),this.uuid=ls(),this.name="",this.source=new Kr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fh).x}get height(){return this.source.getSize(Fh).y}get depth(){return this.source.getSize(Fh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dn:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dn:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=pu;jt.DEFAULT_ANISOTROPY=1;Nu=class Nu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],A=c[4],u=c[8],h=c[1],f=c[5],p=c[9],g=c[2],m=c[6],d=c[10];if(Math.abs(A-h)<.01&&Math.abs(u-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(A+h)<.1&&Math.abs(u+g)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(f+1)/2,S=(d+1)/2,E=(A+h)/4,v=(u+g)/4,M=(p+m)/4;return y>x&&y>S?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=v/i):x>S?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=E/s,r=M/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=v/r,s=M/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-p)*(m-p)+(u-g)*(u-g)+(h-A)*(h-A));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(u-g)/b,this.z=(h-A)/b,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nu.prototype.isVector4=!0;ot=Nu,cc=class extends Ii{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new jt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Kr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends cc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ir=class extends jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ac=class extends jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Tc=class Tc{constructor(e,t,i,s,r,a,o,c,l,A,u,h,f,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,A,u,h,f,p,g,m)}set(e,t,i,s,r,a,o,c,l,A,u,h,f,p,g,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=A,d[10]=u,d[14]=h,d[3]=f,d[7]=p,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Tr.setFromMatrixColumn(e,0).length(),r=1/Tr.setFromMatrixColumn(e,1).length(),a=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),A=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=a*A,f=a*u,p=o*A,g=o*u;t[0]=c*A,t[4]=-c*u,t[8]=l,t[1]=f+p*l,t[5]=h-g*l,t[9]=-o*c,t[2]=g-h*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*A,f=c*u,p=l*A,g=l*u;t[0]=h+g*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*A,t[9]=-o,t[2]=f*o-p,t[6]=g+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*A,f=c*u,p=l*A,g=l*u;t[0]=h-g*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*A,t[9]=g-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*A,f=a*u,p=o*A,g=o*u;t[0]=c*A,t[4]=p*l-f,t[8]=h*l+g,t[1]=c*u,t[5]=g*l+h,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,f=a*l,p=o*c,g=o*l;t[0]=c*A,t[4]=g-h*u,t[8]=p*u+f,t[1]=u,t[5]=a*A,t[9]=-o*A,t[2]=-l*A,t[6]=f*u+p,t[10]=h-g*u}else if(e.order==="XZY"){let h=a*c,f=a*l,p=o*c,g=o*l;t[0]=c*A,t[4]=-u,t[8]=l*A,t[1]=h*u+g,t[5]=a*A,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*A,t[10]=g*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fb,e,db)}lookAt(e,t,i){let s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),_s.crossVectors(i,Wn),_s.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),_s.crossVectors(i,Wn)),_s.normalize(),_l.crossVectors(Wn,_s),s[0]=_s.x,s[4]=_l.x,s[8]=Wn.x,s[1]=_s.y,s[5]=_l.y,s[9]=Wn.y,s[2]=_s.z,s[6]=_l.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],A=i[1],u=i[5],h=i[9],f=i[13],p=i[2],g=i[6],m=i[10],d=i[14],b=i[3],y=i[7],x=i[11],S=i[15],E=s[0],v=s[4],M=s[8],L=s[12],C=s[1],P=s[5],U=s[9],O=s[13],R=s[2],H=s[6],G=s[10],F=s[14],Q=s[3],z=s[7],V=s[11],Y=s[15];return r[0]=a*E+o*C+c*R+l*Q,r[4]=a*v+o*P+c*H+l*z,r[8]=a*M+o*U+c*G+l*V,r[12]=a*L+o*O+c*F+l*Y,r[1]=A*E+u*C+h*R+f*Q,r[5]=A*v+u*P+h*H+f*z,r[9]=A*M+u*U+h*G+f*V,r[13]=A*L+u*O+h*F+f*Y,r[2]=p*E+g*C+m*R+d*Q,r[6]=p*v+g*P+m*H+d*z,r[10]=p*M+g*U+m*G+d*V,r[14]=p*L+g*O+m*F+d*Y,r[3]=b*E+y*C+x*R+S*Q,r[7]=b*v+y*P+x*H+S*z,r[11]=b*M+y*U+x*G+S*V,r[15]=b*L+y*O+x*F+S*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],A=e[2],u=e[6],h=e[10],f=e[14],p=e[3],g=e[7],m=e[11],d=e[15],b=c*f-l*h,y=o*f-l*u,x=o*h-c*u,S=a*f-l*A,E=a*h-c*A,v=a*u-o*A;return t*(g*b-m*y+d*x)-i*(p*b-m*S+d*E)+s*(p*y-g*S+d*v)-r*(p*x-g*E+m*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],A=e[10];return t*(a*A-o*l)-i*(r*A-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],A=e[8],u=e[9],h=e[10],f=e[11],p=e[12],g=e[13],m=e[14],d=e[15],b=t*o-i*a,y=t*c-s*a,x=t*l-r*a,S=i*c-s*o,E=i*l-r*o,v=s*l-r*c,M=A*g-u*p,L=A*m-h*p,C=A*d-f*p,P=u*m-h*g,U=u*d-f*g,O=h*d-f*m,R=b*O-y*U+x*P+S*C-E*L+v*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/R;return e[0]=(o*O-c*U+l*P)*H,e[1]=(s*U-i*O-r*P)*H,e[2]=(g*v-m*E+d*S)*H,e[3]=(h*E-u*v-f*S)*H,e[4]=(c*C-a*O-l*L)*H,e[5]=(t*O-s*C+r*L)*H,e[6]=(m*x-p*v-d*y)*H,e[7]=(A*v-h*x+f*y)*H,e[8]=(a*U-o*C+l*M)*H,e[9]=(i*C-t*U-r*M)*H,e[10]=(p*E-g*x+d*b)*H,e[11]=(u*x-A*E-f*b)*H,e[12]=(o*L-a*P-c*M)*H,e[13]=(t*P-i*L+s*M)*H,e[14]=(g*y-p*S-m*b)*H,e[15]=(A*S-u*y+h*b)*H,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,A=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,A*o+i,A*c-s*a,0,l*c-s*o,A*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,A=a+a,u=o+o,h=r*l,f=r*A,p=r*u,g=a*A,m=a*u,d=o*u,b=c*l,y=c*A,x=c*u,S=i.x,E=i.y,v=i.z;return s[0]=(1-(g+d))*S,s[1]=(f+x)*S,s[2]=(p-y)*S,s[3]=0,s[4]=(f-x)*E,s[5]=(1-(h+d))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(p+y)*v,s[9]=(m-b)*v,s[10]=(1-(h+g))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Tr.set(s[0],s[1],s[2]).length(),o=Tr.set(s[4],s[5],s[6]).length(),c=Tr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bi.copy(this);let l=1/a,A=1/o,u=1/c;return bi.elements[0]*=l,bi.elements[1]*=l,bi.elements[2]*=l,bi.elements[4]*=A,bi.elements[5]*=A,bi.elements[6]*=A,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,t.setFromRotationMatrix(bi),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=li,c=!1){let l=this.elements,A=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),p,g;if(c)p=r/(a-r),g=a*r/(a-r);else if(o===li)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===qr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=A,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=li,c=!1){let l=this.elements,A=2/(t-e),u=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),p,g;if(c)p=1/(a-r),g=a/(a-r);else if(o===li)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===qr)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=A,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Tc.prototype.isMatrix4=!0;Ve=Tc,Tr=new I,bi=new Ve,fb=new I(0,0,0),db=new I(1,1,1),_s=new I,_l=new I,Wn=new I,Zd=new Ve,$d=new Ln,qn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],A=s[9],u=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-A,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-A,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-A,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Zd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $d.setFromEuler(this),this.setFromQuaternion($d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pb=0,ep=new I,Cr=new Ln,Yi=new Ve,Ml=new I,za=new I,mb=new I,gb=new Ln,tp=new I(1,0,0),np=new I(0,1,0),ip=new I(0,0,1),sp={type:"added"},vb={type:"removed"},Rr={type:"childadded",child:null},Uh={type:"childremoved",child:null},Qt=class n extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pb++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new qn,i=new Ln,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Qe}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(tp,e)}rotateY(e){return this.rotateOnAxis(np,e)}rotateZ(e){return this.rotateOnAxis(ip,e)}translateOnAxis(e,t){return ep.copy(e).applyQuaternion(this.quaternion),this.position.add(ep.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tp,e)}translateY(e){return this.translateOnAxis(np,e)}translateZ(e){return this.translateOnAxis(ip,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ml.copy(e):Ml.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(za,Ml,this.up):Yi.lookAt(Ml,za,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),Cr.setFromRotationMatrix(Yi),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sp),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vb),Uh.child=e,this.dispatchEvent(Uh),Uh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sp),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,e,mb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,gb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,A=c.length;l<A;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),A=a(e.images),u=a(e.shapes),h=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),A.length>0&&(i.images=A),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let A=o[l];delete A.metadata,c.push(A)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qt.DEFAULT_UP=new I(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ht=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},bb={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),d=this._getHandJoint(l,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let A=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=A.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&h>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bb)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},f0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},Sl={h:0,s:0,l:0};Te=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=Tu(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=kh(a,r,e+1/3),this.g=kh(a,r,e),this.b=kh(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Mt){function i(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let i=f0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return nt.workingToColorSpace(_n.copy(this),e),Math.round(at(_n.r*255,0,255))*65536+Math.round(at(_n.g*255,0,255))*256+Math.round(at(_n.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(_n.copy(this),t);let i=_n.r,s=_n.g,r=_n.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,A=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=A<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=A,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Mt){nt.workingToColorSpace(_n.copy(this),e);let t=_n.r,i=_n.g,s=_n.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ms),this.setHSL(Ms.h+e,Ms.s+t,Ms.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ms),e.getHSL(Sl);let i=Za(Ms.h,Sl.h,t),s=Za(Ms.s,Sl.s,t),r=Za(Ms.l,Sl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Te;Te.NAMES=f0;so=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Cs=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new I,ji=new I,Nh=new I,Ji=new I,Pr=new I,Br=new I,rp=new I,Oh=new I,zh=new I,Gh=new I,Hh=new ot,Vh=new ot,Qh=new ot,$i=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),xi.subVectors(e,t),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){xi.subVectors(s,t),ji.subVectors(i,t),Nh.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(ji),c=xi.dot(Nh),l=ji.dot(ji),A=ji.dot(Nh),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,f=(l*c-o*A)*h,p=(a*A-o*c)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ji.x),c.addScaledVector(a,Ji.y),c.addScaledVector(o,Ji.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Hh.setScalar(0),Vh.setScalar(0),Qh.setScalar(0),Hh.fromBufferAttribute(e,t),Vh.fromBufferAttribute(e,i),Qh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Hh,r.x),a.addScaledVector(Vh,r.y),a.addScaledVector(Qh,r.z),a}static isFrontFacing(e,t,i,s){return xi.subVectors(i,t),ji.subVectors(e,t),xi.cross(ji).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),xi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Pr.subVectors(s,i),Br.subVectors(r,i),Oh.subVectors(e,i);let c=Pr.dot(Oh),l=Br.dot(Oh);if(c<=0&&l<=0)return t.copy(i);zh.subVectors(e,s);let A=Pr.dot(zh),u=Br.dot(zh);if(A>=0&&u<=A)return t.copy(s);let h=c*u-A*l;if(h<=0&&c>=0&&A<=0&&c-A>0)return a=c/(c-A),t.copy(i).addScaledVector(Pr,a);Gh.subVectors(e,r);let f=Pr.dot(Gh),p=Br.dot(Gh);if(p>=0&&f<=p)return t.copy(r);let g=f*l-c*p;if(g<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(Br,o);let m=A*p-f*u;if(m<=0&&u-A>=0&&f-p>=0)return rp.subVectors(r,s),o=(u-A)/(u-A+(f-p)),t.copy(s).addScaledVector(rp,o);let d=1/(m+g+h);return a=g*d,o=h*d,t.copy(i).addScaledVector(Pr,a).addScaledVector(Br,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_i=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yi):yi.fromBufferAttribute(r,a),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),El.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),El.copy(i.boundingBox)),El.applyMatrix4(e.matrixWorld),this.union(El)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ga),Tl.subVectors(this.max,Ga),Dr.subVectors(e.a,Ga),Lr.subVectors(e.b,Ga),Ir.subVectors(e.c,Ga),Ss.subVectors(Lr,Dr),Es.subVectors(Ir,Lr),$s.subVectors(Dr,Ir);let t=[0,-Ss.z,Ss.y,0,-Es.z,Es.y,0,-$s.z,$s.y,Ss.z,0,-Ss.x,Es.z,0,-Es.x,$s.z,0,-$s.x,-Ss.y,Ss.x,0,-Es.y,Es.x,0,-$s.y,$s.x,0];return!Wh(t,Dr,Lr,Ir,Tl)||(t=[1,0,0,0,1,0,0,0,1],!Wh(t,Dr,Lr,Ir,Tl))?!1:(Cl.crossVectors(Ss,Es),t=[Cl.x,Cl.y,Cl.z],Wh(t,Dr,Lr,Ir,Tl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ki=[new I,new I,new I,new I,new I,new I,new I,new I],yi=new I,El=new _i,Dr=new I,Lr=new I,Ir=new I,Ss=new I,Es=new I,$s=new I,Ga=new I,Tl=new I,Cl=new I,er=new I;Yt=new I,Rl=new Ce,xb=0,Ze=class extends Ii{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Su,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?dA(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Rl.fromBufferAttribute(this,t),Rl.applyMatrix3(e),this.setXY(t,Rl.x,Rl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ru(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pu(e,this.array)}},ro=class extends Ze{constructor(e,t,i){super(new Uint16Array(e),t,i)}},ao=class extends Ze{constructor(e,t,i){super(new Uint32Array(e),t,i)}},yt=class extends Ze{constructor(e,t,i){super(new Float32Array(e),t,i)}},yb=new _i,Ha=new I,Xh=new I,In=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):yb.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ha.subVectors(e,this.center);let t=Ha.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ha,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ha.copy(e.center).add(Xh)),this.expandByPoint(Ha.copy(e.center).sub(Xh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wb=0,ai=new Ve,qh=new Qt,Fr=new I,Xn=new _i,Va=new _i,ln=new I,pt=class n extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wb++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qv(e)?ao:ro)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,i){return ai.makeTranslation(e,t,i),this.applyMatrix4(ai),this}scale(e,t,i){return ai.makeScale(e,t,i),this.applyMatrix4(ai),this}lookAt(e){return qh.lookAt(e),qh.updateMatrix(),this.applyMatrix4(qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Va.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(Xn.min,Va.min),Xn.expandByPoint(ln),ln.addVectors(Xn.max,Va.max),Xn.expandByPoint(ln)):(Xn.expandByPoint(Va.min),Xn.expandByPoint(Va.max))}Xn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)ln.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ln));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,A=o.count;l<A;l++)ln.fromBufferAttribute(o,l),c&&(Fr.fromBufferAttribute(e,l),ln.add(Fr)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ze(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new I,c[L]=new I;let A=new I,u=new I,h=new I,f=new Ce,p=new Ce,g=new Ce,m=new I,d=new I;function b(L,C,P){l[L]=l[C]=l[P]=1,A.fromBufferAttribute(i,L),u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,P),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,C),g.fromBufferAttribute(r,P),u.sub(A),h.sub(A),p.sub(f),g.sub(f);let U=1/(p.x*g.y-g.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(U),d.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(U),o[L].add(m),o[C].add(m),o[P].add(m),c[L].add(d),c[C].add(d),c[P].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,C=y.length;L<C;++L){let P=y[L],U=P.start,O=P.count;for(let R=U,H=U+O;R<H;R+=3)b(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let x=new I,S=new I,E=new I,v=new I;function M(L){E.fromBufferAttribute(s,L),v.copy(E);let C=o[L];x.copy(C),x.sub(E.multiplyScalar(E.dot(C))).normalize(),S.crossVectors(v,C);let U=S.dot(c[L])<0?-1:1;a.setXYZW(L,x.x,x.y,x.z,U)}for(let L=0,C=i.count;L<C;++L)l[L]&&M(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ze(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,A=new I,u=new I;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),g=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),A.subVectors(a,r),u.subVectors(s,r),A.cross(u),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),o.add(A),c.add(A),l.add(A),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),A.subVectors(a,r),u.subVectors(s,r),A.cross(u),i.setXYZ(h+0,A.x,A.y,A.z),i.setXYZ(h+1,A.x,A.y,A.z),i.setXYZ(h+2,A.x,A.y,A.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(o,c){let l=o.array,A=o.itemSize,u=o.normalized,h=new l.constructor(c.length*A),f=0,p=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?f=c[g]*o.data.stride+o.offset:f=c[g]*A;for(let d=0;d<A;d++)h[p++]=l[f++]}return new Ze(h,A,u)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let A=0,u=l.length;A<u;A++){let h=l[A],f=e(h,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],A=[];for(let u=0,h=l.length;u<h;u++){let f=l[u];A.push(f.toJSON(e.data))}A.length>0&&(s[c]=A,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let A=s[l];this.setAttribute(l,A.clone(t))}let r=e.morphAttributes;for(let l in r){let A=[],u=r[l];for(let h=0,f=u.length;h<f;h++)A.push(u[h].clone(t));this.morphAttributes[l]=A}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,A=a.length;l<A;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Su,this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ap(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ap(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};Pn=new I,On=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?dA(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){no("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ze(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){no("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ru(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pu(e,this.data.array)}},Yh=new I,_b=new I,Mb=new Qe,wi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Yh.subVectors(i,t).cross(_b.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Yh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Mb.getNormalMatrix(e),s=this.coplanarPoint(Yh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sb=0,ci=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sb++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=aa,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=du,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=i0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kl,this.stencilZFail=Kl,this.stencilZPass=Kl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new wi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$r=class extends ci{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qa=new I,kr=new I,Nr=new I,Or=new Ce,Wa=new Ce,d0=new Ve,Pl=new I,Xa=new I,Bl=new I,op=new Ce,jh=new Ce,lp=new Ce,oo=class extends Qt{constructor(e=new $r){if(super(),this.isSprite=!0,this.type="Sprite",Ur===void 0){Ur=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Yn(t,5);Ur.setIndex([0,1,2,0,2,3]),Ur.setAttribute("position",new On(i,3,0,!1)),Ur.setAttribute("uv",new On(i,2,3,!1))}this.geometry=Ur,this.material=e,this.center=new Ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),kr.setFromMatrixScale(this.matrixWorld),d0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kr.multiplyScalar(-Nr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Dl(Pl.set(-.5,-.5,0),Nr,a,kr,s,r),Dl(Xa.set(.5,-.5,0),Nr,a,kr,s,r),Dl(Bl.set(.5,.5,0),Nr,a,kr,s,r),op.set(0,0),jh.set(1,0),lp.set(1,1);let o=e.ray.intersectTriangle(Pl,Xa,Bl,!1,Qa);if(o===null&&(Dl(Xa.set(-.5,.5,0),Nr,a,kr,s,r),jh.set(0,1),o=e.ray.intersectTriangle(Pl,Bl,Xa,!1,Qa),o===null))return;let c=e.ray.origin.distanceTo(Qa);c<e.near||c>e.far||t.push({distance:c,point:Qa.clone(),uv:$i.getInterpolation(Qa,Pl,Xa,Bl,op,jh,lp,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};Zi=new I,Jh=new I,Ll=new I,Il=new I,ea=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Jh.copy(e).add(t).multiplyScalar(.5),Ll.copy(t).sub(e).normalize(),Il.copy(this.origin).sub(Jh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ll),o=Il.dot(this.direction),c=-Il.dot(Ll),l=Il.lengthSq(),A=Math.abs(1-a*a),u,h,f,p;if(A>0)if(u=a*c-o,h=a*o-c,p=r*A,u>=0)if(h>=-p)if(h<=p){let g=1/A;u*=g,h*=g,f=u*(u+a*h+2*o)+h*(a*u+h+2*c)+l}else h=r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*c)+l;else h<=-p?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+h*(h+2*c)+l):h<=p?(u=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+h*(h+2*c)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jh).addScaledVector(Ll,h),f}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let i=Zi.dot(this.direction),s=Zi.dot(Zi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,A=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),A>=0?(r=(e.min.y-h.y)*A,a=(e.max.y-h.y)*A):(r=(e.max.y-h.y)*A,a=(e.min.y-h.y)*A),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,A=o.z,u=e.x-a.x,h=e.y-a.y,f=e.z-a.z,p=t.x-a.x,g=t.y-a.y,m=t.z-a.z,d=i.x-a.x,b=i.y-a.y,y=i.z-a.z,x=Math.abs(c),S=Math.abs(l),E=Math.abs(A),v,M,L,C,P,U,O,R,H,G,F,Q;if(x>=S&&x>=E?(L=c,U=u,H=p,Q=d,c>=0?(v=l,M=A,C=h,P=f,O=g,R=m,G=b,F=y):(v=A,M=l,C=f,P=h,O=m,R=g,G=y,F=b)):S>=E?(L=l,U=h,H=g,Q=b,l>=0?(v=A,M=c,C=f,P=u,O=m,R=p,G=y,F=d):(v=c,M=A,C=u,P=f,O=p,R=m,G=d,F=y)):(L=A,U=f,H=m,Q=y,A>=0?(v=c,M=l,C=u,P=h,O=p,R=g,G=d,F=b):(v=l,M=c,C=h,P=u,O=g,R=p,G=b,F=d)),L===0)return null;let z=v/L,V=M/L,Y=1/L,re=C-z*U,Re=P-V*U,J=O-z*H,oe=R-V*H,ue=G-z*Q,Ee=F-V*Q,ae=ue*oe-Ee*J,Fe=re*Ee-Re*ue,wt=J*Re-oe*re;if(s){if(ae<0||Fe<0||wt<0)return null}else if((ae<0||Fe<0||wt<0)&&(ae>0||Fe>0||wt>0))return null;let K=ae+Fe+wt;if(K===0)return null;let $=Y*(ae*U+Fe*H+wt*Q);return(K>0?$<0:$>0)?null:this.at($/K,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=_o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cp=new Ve,tr=new ea,Fl=new In,Ap=new I,Ul=new I,kl=new I,Nl=new I,Kh=new I,Ol=new I,hp=new I,zl=new I,We=class extends Qt{constructor(e=new pt,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ol.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let A=o[c],u=r[c];A!==0&&(Kh.fromBufferAttribute(u,e),a?Ol.addScaledVector(Kh,A):Ol.addScaledVector(Kh.sub(t),A))}t.add(Ol)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fl.copy(i.boundingSphere),Fl.applyMatrix4(r),tr.copy(e.ray).recast(e.near),!(Fl.containsPoint(tr.origin)===!1&&(tr.intersectSphere(Fl,Ap)===null||tr.origin.distanceToSquared(Ap)>(e.far-e.near)**2))&&(cp.copy(r).invert(),tr.copy(e.ray).applyMatrix4(cp),!(i.boundingBox!==null&&tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,A=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=h.length;p<g;p++){let m=h[p],d=a[m.materialIndex],b=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,S=y;x<S;x+=3){let E=o.getX(x),v=o.getX(x+1),M=o.getX(x+2);s=Gl(this,d,e,i,l,A,u,E,v,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=p,d=g;m<d;m+=3){let b=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);s=Gl(this,a,e,i,l,A,u,b,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,g=h.length;p<g;p++){let m=h[p],d=a[m.materialIndex],b=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,S=y;x<S;x+=3){let E=x,v=x+1,M=x+2;s=Gl(this,d,e,i,l,A,u,E,v,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let m=p,d=g;m<d;m+=3){let b=m,y=m+1,x=m+2;s=Gl(this,a,e,i,l,A,u,b,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};qa=new ot,up=new ot,fp=new ot,Tb=new ot,dp=new Ve,Hl=new I,Zh=new In,pp=new Ve,$h=new ea,lo=class extends We{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=tu,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _i),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Hl),this.boundingBox.expandByPoint(Hl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Hl),this.boundingSphere.expandByPoint(Hl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zh.copy(this.boundingSphere),Zh.applyMatrix4(s),e.ray.intersectsSphere(Zh)!==!1&&(pp.copy(s).invert(),$h.copy(e.ray).applyMatrix4(pp),!(this.boundingBox!==null&&$h.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,$h)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===tu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$p?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;up.fromBufferAttribute(s.attributes.skinIndex,e),fp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(qa.copy(t),t.set(0,0,0,0)):(qa.set(t.x,t.y,t.z,1),t.set(0,0,0)),qa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=fp.getComponent(r);if(a!==0){let o=up.getComponent(r);dp.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Tb.copy(qa).applyMatrix4(dp),a)}}return t.isVector4&&(t.w=qa.w),t.applyMatrix4(this.bindMatrixInverse)}},ta=class extends Qt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Rs=class extends jt{constructor(e=null,t=1,i=1,s,r,a,o,c,l=cn,A=cn,u,h){super(null,a,o,c,l,A,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mp=new Ve,Cb=new Ve,co=class n{constructor(e=[],t=[]){this.uuid=ls(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ve;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Cb;mp.multiplyMatrices(o,t[r]),mp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Rs(t,e,e,zn,Kn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Ne("Skeleton: No bone found with UUID:",r),a=new ta),this.bones.push(a),this.boneInverses.push(new Ve().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},ns=class extends Ze{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zr=new Ve,gp=new Ve,Vl=[],vp=new _i,Rb=new Ve,Ya=new We,ja=new In,Ao=class extends We{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Rb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zr),vp.copy(e.boundingBox).applyMatrix4(zr),this.boundingBox.union(vp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zr),ja.copy(e.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(ja)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ja.copy(this.boundingSphere),ja.applyMatrix4(i),e.ray.intersectsSphere(ja)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),gp.multiplyMatrices(i,zr),Ya.matrixWorld=gp,Ya.raycast(e,Vl);for(let a=0,o=Vl.length;a<o;a++){let c=Vl[a];c.instanceId=r,c.object=this,t.push(c)}Vl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rs(new Float32Array(s*this.count),s,this.count,Ic,Kn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nr=new In,Pb=new Ce(.5,.5),Ql=new I,Ps=class{constructor(e=new wi,t=new wi,i=new wi,s=new wi,r=new wi,a=new wi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=li,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],A=r[4],u=r[5],h=r[6],f=r[7],p=r[8],g=r[9],m=r[10],d=r[11],b=r[12],y=r[13],x=r[14],S=r[15];if(s[0].setComponents(l-a,f-A,d-p,S-b).normalize(),s[1].setComponents(l+a,f+A,d+p,S+b).normalize(),s[2].setComponents(l+o,f+u,d+g,S+y).normalize(),s[3].setComponents(l-o,f-u,d-g,S-y).normalize(),i)s[4].setComponents(c,h,m,x).normalize(),s[5].setComponents(l-c,f-h,d-m,S-x).normalize();else if(s[4].setComponents(l-c,f-h,d-m,S-x).normalize(),t===li)s[5].setComponents(l+c,f+h,d+m,S+x).normalize();else if(t===qr)s[5].setComponents(c,h,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){nr.center.set(0,0,0);let t=Pb.distanceTo(e.center);return nr.radius=.7071067811865476+t,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ql.x=s.normal.x>0?e.max.x:e.min.x,Ql.y=s.normal.y>0?e.max.y:e.min.y,Ql.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ql)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bp=new Ve,hc=class n{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];bp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ps),i[s].setFromProjectionMatrix(bp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ps),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},uc=class extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xp=new Ve,au=new ea,Wl=new In,Xl=new I,ho=class extends Qt{constructor(e=new pt,t=new uc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(s),Wl.radius+=r,e.ray.intersectsSphere(Wl)===!1)return;xp.copy(s).invert(),au.copy(e.ray).applyMatrix4(xp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=h,g=f;p<g;p++){let m=l.getX(p);Xl.fromBufferAttribute(u,m),yp(Xl,m,c,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=h,g=f;p<g;p++)Xl.fromBufferAttribute(u,p),yp(Xl,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};uo=class extends jt{constructor(e=[],t=cr,i,s,r,a,o,c,l,A){super(e,t,i,s,r,a,o,c,l,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jn=class extends jt{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},is=class extends jt{constructor(e,t,i=Ei,s,r,a,o=cn,c=cn,l,A=ts,u=1){if(A!==ts&&A!==as)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,s,r,a,o,c,A,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fo=class extends is{constructor(e,t=Ei,i=cr,s,r,a=cn,o=cn,c,l=ts){let A={width:e,height:e,depth:1},u=[A,A,A,A,A,A];super(e,e,t,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},po=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ss=class n extends pt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],A=[],u=[],h=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(A,3)),this.setAttribute("uv",new yt(u,2));function p(g,m,d,b,y,x,S,E,v,M,L){let C=x/v,P=S/M,U=x/2,O=S/2,R=E/2,H=v+1,G=M+1,F=0,Q=0,z=new I;for(let V=0;V<G;V++){let Y=V*P-O;for(let re=0;re<H;re++){let Re=re*C-U;z[g]=Re*b,z[m]=Y*y,z[d]=R,l.push(z.x,z.y,z.z),z[g]=0,z[m]=0,z[d]=E>0?1:-1,A.push(z.x,z.y,z.z),u.push(re/v),u.push(1-V/M),F+=1}}for(let V=0;V<M;V++)for(let Y=0;Y<v;Y++){let re=h+Y+H*V,Re=h+Y+H*(V+1),J=h+(Y+1)+H*(V+1),oe=h+(Y+1)+H*V;c.push(re,Re,oe),c.push(Re,J,oe),Q+=6}o.addGroup(f,Q,L),f+=Q,h+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},sr=class n extends pt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new I,A=new Ce;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let f=i+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),A.x=(a[h]/e+1)/2,A.y=(a[h+1]/e+1)/2,c.push(A.x,A.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(o,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Mi=class n extends pt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let A=[],u=[],h=[],f=[],p=0,g=[],m=i/2,d=0;b(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(A),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(f,2));function b(){let x=new I,S=new I,E=0,v=(t-e)/i;for(let M=0;M<=r;M++){let L=[],C=M/r,P=C*(t-e)+e;for(let U=0;U<=s;U++){let O=U/s,R=O*c+o,H=Math.sin(R),G=Math.cos(R);S.x=P*H,S.y=-C*i+m,S.z=P*G,u.push(S.x,S.y,S.z),x.set(H,v,G).normalize(),h.push(x.x,x.y,x.z),f.push(O,1-C),L.push(p++)}g.push(L)}for(let M=0;M<s;M++)for(let L=0;L<r;L++){let C=g[L][M],P=g[L+1][M],U=g[L+1][M+1],O=g[L][M+1];(e>0||L!==0)&&(A.push(C,P,O),E+=3),(t>0||L!==r-1)&&(A.push(P,U,O),E+=3)}l.addGroup(d,E,0),d+=E}function y(x){let S=p,E=new Ce,v=new I,M=0,L=x===!0?e:t,C=x===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*C,0),h.push(0,C,0),f.push(.5,.5),p++;let P=p;for(let U=0;U<=s;U++){let R=U/s*c+o,H=Math.cos(R),G=Math.sin(R);v.x=L*G,v.y=m*C,v.z=L*H,u.push(v.x,v.y,v.z),h.push(0,C,0),E.x=H*.5+.5,E.y=G*.5*C+.5,f.push(E.x,E.y),p++}for(let U=0;U<s;U++){let O=S+U,R=P+U;x===!0?A.push(R,R+1,O):A.push(R+1,R,O),M+=3}l.addGroup(d,M,x===!0?1:2),d+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},kt=class n extends pt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,A=c+1,u=e/o,h=t/c,f=[],p=[],g=[],m=[];for(let d=0;d<A;d++){let b=d*h-a;for(let y=0;y<l;y++){let x=y*u-r;p.push(x,-b,0),g.push(0,0,1),m.push(y/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let b=0;b<o;b++){let y=b+l*d,x=b+l*(d+1),S=b+1+l*(d+1),E=b+1+l*d;f.push(y,x,E),f.push(x,S,E)}this.setIndex(f),this.setAttribute("position",new yt(p,3)),this.setAttribute("normal",new yt(g,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Fi=class n extends pt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,A=[],u=new I,h=new I,f=[],p=[],g=[],m=[];for(let d=0;d<=i;d++){let b=[],y=d/i,x=a+y*o,S=e*Math.cos(x),E=Math.sqrt(e*e-S*S),v=0;d===0&&a===0?v=.5/t:d===i&&c===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let L=M/t,C=s+L*r;u.x=-E*Math.cos(C),u.y=S,u.z=E*Math.sin(C),p.push(u.x,u.y,u.z),h.copy(u).normalize(),g.push(h.x,h.y,h.z),m.push(L+v,1-y),b.push(l++)}A.push(b)}for(let d=0;d<i;d++)for(let b=0;b<t;b++){let y=A[d][b+1],x=A[d][b],S=A[d+1][b],E=A[d+1][b+1];(d!==0||a>0)&&f.push(y,x,E),(d!==i-1||c<Math.PI)&&f.push(x,S,E)}this.setIndex(f),this.setAttribute("position",new yt(p,3)),this.setAttribute("normal",new yt(g,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};cs={clone:hr,merge:Sn},Db=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Db,this.fragmentShader=Lb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=Bb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Te().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ot().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ve().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},na=class extends Pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jt=class extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mo=class extends ci{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Te(16777215),this.specular=new Te(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=_o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ui=class extends ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=_o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fc=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=t0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dc=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Bs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pc=class extends Bs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:iu,endingEnd:iu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case su:r=e,o=2*t-i;break;case ru:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case su:a=e,c=2*i-t;break;case ru:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,A=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*A,this._offsetNext=a*A}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,A=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),g=p*p,m=g*p,d=-h*m+2*h*g-h*p,b=(1+h)*m+(-1.5-2*h)*g+(-.5+h)*p+1,y=(-1-f)*m+(1.5+f)*g+.5*p,x=f*m-f*g;for(let S=0;S!==o;++S)r[S]=d*a[A+S]+b*a[l+S]+y*a[c+S]+x*a[u+S];return r}},mc=class extends Bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,A=(i-t)/(s-t),u=1-A;for(let h=0;h!==o;++h)r[h]=a[l+h]*u+a[c+h]*A;return r}},gc=class extends Bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vc=class extends Bs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,A=this.inTangents,u=this.outTangents;if(!A||!u){let p=(i-t)/(s-t),g=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*g+a[c+m]*p;return r}let h=o*2,f=e-1;for(let p=0;p!==o;++p){let g=a[l+p],m=a[c+p],d=f*h+p*2,b=u[d],y=u[d+1],x=e*h+p*2,S=A[x],E=A[x+1],v=Fb(i,t,b,S,s);r[p]=p0(v,g,y,E,m)}return r}};Jn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gr(t,this.TimeBufferType),this.values=Gr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Gr(e.times,Array),values:Gr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ql(e.settings)&&(i.settings={inTangents:Gr(e.settings.inTangents,Array),outTangents:Gr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $a:t=this.InterpolantFactoryMethodDiscrete;break;case oc:t=this.InterpolantFactoryMethodLinear;break;case Jl:t=this.InterpolantFactoryMethodSmooth;break;case nu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ne("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $a;case this.InterpolantFactoryMethodLinear:return oc;case this.InterpolantFactoryMethodSmooth:return Jl;case this.InterpolantFactoryMethodBezier:return nu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ql(this.settings)&&(_p(this.settings.inTangents,e),_p(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ql(this.settings)&&(Mp(this.settings.inTangents,e),Mp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){ze("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ze("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Yv(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ze("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Jl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],A=e[o+1];if(l!==A&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*i,h=u-i,f=u+i;for(let p=0;p!==i;++p){let g=t[u+p];if(g!==t[h+p]||g!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,h=a*i;for(let f=0;f!==i;++f)t[h+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ql(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=oc;Ds=class extends Jn{constructor(e,t,i){super(e,t,i)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=$a;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;bc=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}};bc.prototype.ValueTypeName="color";xc=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}};xc.prototype.ValueTypeName="number";yc=class extends Bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let A=l+o;l!==A;l+=4)Ln.slerpFlat(r,0,a,l-o,a,l,c);return r}},go=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;Ls=class extends Jn{constructor(e,t,i){super(e,t,i)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=$a;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;wc=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}};wc.prototype.ValueTypeName="vector";Zl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Sp(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Sp(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};_c=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(A){o++,r===!1&&s.onStart!==void 0&&s.onStart(A,a,o),r=!0},this.itemEnd=function(A){a++,s.onProgress!==void 0&&s.onProgress(A,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(A){s.onError!==void 0&&s.onError(A)},this.resolveURL=function(A){return A=A.normalize("NFC"),c?c(A):A},this.setURLModifier=function(A){return c=A,this},this.addHandler=function(A,u){return l.push(A,u),this},this.removeHandler=function(A){let u=l.indexOf(A);return u!==-1&&l.splice(u,2),this},this.getHandler=function(A){for(let u=0,h=l.length;u<h;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(A))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},m0=new _c,ia=class{constructor(e){this.manager=e!==void 0?e:m0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ia.DEFAULT_MATERIAL_NAME="__DEFAULT";Hr=new WeakMap,Mc=class extends ia{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Zl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Hr.get(a);u===void 0&&(u=[],Hr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Yr("img");function c(){A(),t&&t(this);let u=Hr.get(this)||[];for(let h=0;h<u.length;h++){let f=u[h];f.onLoad&&f.onLoad(this)}Hr.delete(this),r.manager.itemEnd(e)}function l(u){A(),s&&s(u),Zl.remove(`image:${e}`);let h=Hr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(u)}Hr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function A(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Zl.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},ki=class extends ia{constructor(e){super(e)}load(e,t,i,s){let r=new jt,a=new Mc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},vo=class extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bo=class extends vo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},eu=new Ve,Ep=new I,Tp=new I,Sc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ep.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ep),Tp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){eu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(eu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===qr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yl=new I,jl=new Ln,Li=new I,xo=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yl,jl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yl,jl,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Yl,jl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yl,jl,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ts=new I,Cp=new Ce,Rp=new Ce,Bn=class extends xo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ka*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(Ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,t){return this.getViewBounds(e,Cp,Rp),t.subVectors(Rp,Cp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ka*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rr=class extends xo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=A*this.view.offsetY,c=o-A*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ou=class extends Sc{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Is=class extends vo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new ou}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},yo=class extends pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Vr=-90,Qr=1,sa=class extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bn(Vr,Qr,e,t);s.layers=this.layers,this.add(s);let r=new Bn(Vr,Qr,e,t);r.layers=this.layers,this.add(r);let a=new Bn(Vr,Qr,e,t);a.layers=this.layers,this.add(a);let o=new Bn(Vr,Qr,e,t);o.layers=this.layers,this.add(o);let c=new Bn(Vr,Qr,e,t);c.layers=this.layers,this.add(c);let l=new Bn(Vr,Qr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,A]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,A),e.setRenderTarget(u,h,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ec=class extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},wo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ub.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Du="\\[\\]\\.:\\/",kb=new RegExp("["+Du+"]","g"),Lu="[^"+Du+"]",Nb="[^"+Du.replace("\\.","")+"]",Ob=/((?:WC+[\/:])*)/.source.replace("WC",Lu),zb=/(WCOD+)?/.source.replace("WCOD",Nb),Gb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lu),Hb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lu),Vb=new RegExp("^"+Ob+zb+Gb+Hb+"$"),Qb=["material","materials","bones","map"],lu=class{constructor(e,t,i){let s=i||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kb,"")}static parseTrackName(e){let t=Vb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Qb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let A=0;A<e.length;A++)if(e[A].name===l){l=A;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=lu;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];qM=new Float32Array(1),Ou=class Ou{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Ou.prototype.isMatrix2=!0;cu=Ou;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function N0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function $b(n){let e=new WeakMap;function t(o,c){let l=o.array,A=o.usage,u=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,A),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let A=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,A);else{u.sort((f,p)=>f.start-p.start);let h=0;for(let f=1;f<u.length;f++){let p=u[h],g=u[f];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++h,u[h]=g)}u.length=h+1;for(let f=0,p=u.length;f<p;f++){let g=u[f];n.bufferSubData(l,g.start*A.BYTES_PER_ELEMENT,A,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let A=e.get(o);(!A||A.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}function Iy(n,e,t,i,s,r){let a=new Te(0),o=s===!0?0:1,c,l,A=null,u=0,h=null;function f(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let x=b.backgroundBlurriness>0;y=e.get(y,x)}return y}function p(b){let y=!1,x=f(b);x===null?m(a,o):x&&x.isColor&&(m(x,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,y){let x=f(y);x&&x.isCubeTexture?(l===void 0&&(l=new We(new ss(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:hr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(O0),l.material.toneMapped=nt.getTransfer(x.colorSpace)!==dt,(A!==x||u!==x.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,A=x,u=x.version,h=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new We(new kt(2,2),new Pt({name:"BackgroundMaterial",uniforms:hr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=nt.getTransfer(x.colorSpace)!==dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(A!==x||u!==x.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,A=x,u=x.version,h=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,y){b.getRGB(mA,Bu(n)),t.buffers.color.setClear(mA.r,mA.g,mA.b,y,r)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:p,addToRenderList:g,dispose:d}}function Fy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(P,U,O,R,H){let G=!1,F=u(P,R,O,U);r!==F&&(r=F,l(r.object)),G=f(P,R,O,H),G&&p(P,R,O,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,x(P,U,O,R),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function A(P){return n.deleteVertexArray(P)}function u(P,U,O,R){let H=R.wireframe===!0,G=i[U.id];G===void 0&&(G={},i[U.id]=G);let F=P.isInstancedMesh===!0?P.id:0,Q=G[F];Q===void 0&&(Q={},G[F]=Q);let z=Q[O.id];z===void 0&&(z={},Q[O.id]=z);let V=z[H];return V===void 0&&(V=h(c()),z[H]=V),V}function h(P){let U=[],O=[],R=[];for(let H=0;H<t;H++)U[H]=0,O[H]=0,R[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:R,object:P,attributes:{},index:null}}function f(P,U,O,R){let H=r.attributes,G=U.attributes,F=0,Q=O.getAttributes();for(let z in Q)if(Q[z].location>=0){let Y=H[z],re=G[z];if(re===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(re=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(re=P.instanceColor)),Y===void 0||Y.attribute!==re||re&&Y.data!==re.data)return!0;F++}return r.attributesNum!==F||r.index!==R}function p(P,U,O,R){let H={},G=U.attributes,F=0,Q=O.getAttributes();for(let z in Q)if(Q[z].location>=0){let Y=G[z];Y===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor));let re={};re.attribute=Y,Y&&Y.data&&(re.data=Y.data),H[z]=re,F++}r.attributes=H,r.attributesNum=F,r.index=R}function g(){let P=r.newAttributes;for(let U=0,O=P.length;U<O;U++)P[U]=0}function m(P){d(P,0)}function d(P,U){let O=r.newAttributes,R=r.enabledAttributes,H=r.attributeDivisors;O[P]=1,R[P]===0&&(n.enableVertexAttribArray(P),R[P]=1),H[P]!==U&&(n.vertexAttribDivisor(P,U),H[P]=U)}function b(){let P=r.newAttributes,U=r.enabledAttributes;for(let O=0,R=U.length;O<R;O++)U[O]!==P[O]&&(n.disableVertexAttribArray(O),U[O]=0)}function y(P,U,O,R,H,G,F){F===!0?n.vertexAttribIPointer(P,U,O,H,G):n.vertexAttribPointer(P,U,O,R,H,G)}function x(P,U,O,R){g();let H=R.attributes,G=O.getAttributes(),F=U.defaultAttributeValues;for(let Q in G){let z=G[Q];if(z.location>=0){let V=H[Q];if(V===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(V=P.instanceColor)),V!==void 0){let Y=V.normalized,re=V.itemSize,Re=e.get(V);if(Re===void 0)continue;let J=Re.buffer,oe=Re.type,ue=Re.bytesPerElement,Ee=oe===n.INT||oe===n.UNSIGNED_INT||V.gpuType===Bc;if(V.isInterleavedBufferAttribute){let ae=V.data,Fe=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,wt=V.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let K=0;K<z.locationSize;K++)d(z.location+K,ae.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let K=0;K<z.locationSize;K++)m(z.location+K);n.bindBuffer(n.ARRAY_BUFFER,J);for(let K=0;K<z.locationSize;K++)y(z.location+K,re/z.locationSize,oe,Y,Fe*ue,(wt+re/z.locationSize*K)*ue,Ee)}else{if(V.isInstancedBufferAttribute){for(let ae=0;ae<z.locationSize;ae++)d(z.location+ae,V.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ae=0;ae<z.locationSize;ae++)m(z.location+ae);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ae=0;ae<z.locationSize;ae++)y(z.location+ae,re/z.locationSize,oe,Y,re*ue,re/z.locationSize*ae*ue,Ee)}}else if(F!==void 0){let Y=F[Q];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(z.location,Y);break;case 3:n.vertexAttrib3fv(z.location,Y);break;case 4:n.vertexAttrib4fv(z.location,Y);break;default:n.vertexAttrib1fv(z.location,Y)}}}}b()}function S(){L();for(let P in i){let U=i[P];for(let O in U){let R=U[O];for(let H in R){let G=R[H];for(let F in G)A(G[F].object),delete G[F];delete R[H]}}delete i[P]}}function E(P){if(i[P.id]===void 0)return;let U=i[P.id];for(let O in U){let R=U[O];for(let H in R){let G=R[H];for(let F in G)A(G[F].object),delete G[F];delete R[H]}}delete i[P.id]}function v(P){for(let U in i){let O=i[U];for(let R in O){let H=O[R];if(H[P.id]===void 0)continue;let G=H[P.id];for(let F in G)A(G[F].object),delete G[F];delete H[P.id]}}}function M(P){for(let U in i){let O=i[U],R=P.isInstancedMesh===!0?P.id:0,H=O[R];if(H!==void 0){for(let G in H){let F=H[G];for(let Q in F)A(F[Q].object),delete F[Q];delete H[G]}delete O[R],Object.keys(O).length===0&&delete i[U]}}}function L(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:m,disableUnusedAttributes:b}}function Uy(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,A){A!==0&&(n.drawArraysInstanced(i,c,l,A),t.update(l,i,A))}function o(c,l,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,A);let h=0;for(let f=0;f<A;f++)h+=l[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ky(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==zn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let M=v===en&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Mn&&v!==Kn&&!M&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",A=c(l);A!==l&&(Ne("WebGLRenderer:",l,"not supported, using",A,"instead."),l=A);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:x,maxSamples:S,samples:E}}function Ny(n){let e=this,t=null,i=0,s=!1,r=!1,a=new wi,o=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||i!==0||s;return s=h,i=u.length,f},this.beginShadows=function(){r=!0,A(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=A(u,h,0)},this.setState=function(u,h,f){let p=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?A(null):l();else{let b=r?0:i,y=b*4,x=d.clippingState||null;c.value=x,x=A(p,h,y,f);for(let S=0;S!==y;++S)x[S]=t[S];d.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function A(u,h,f,p){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,p!==!0||m===null){let d=f+g*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,x=f;y!==g;++y,x+=4)a.copy(u[y]).applyMatrix4(b,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function v0(n,e,t){return new Oo(n,{minFilter:Fn,generateMipmaps:e,type:en,colorSpace:eo,depthBuffer:t})}function zo(n,e,t){return new Pt({name:n,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:$t,blending:rs,depthTest:!1,depthWrite:!1})}function Qy(){return zo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${z0}u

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
	`)}function Wy(){return zo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:G0}},`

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
	`)}function Xy(){return zo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zy}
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
	`)}function b0(){return zo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function x0(){return zo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Cc||f===Rc)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let g=new Oo(p.height);return g.fromEquirectangularTexture(n,h),e.set(h,g),h.addEventListener("dispose",l),o(g.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Cc||f===Rc,g=f===cr||f===oa;if(p||g){let m=t.get(h),d=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new Us(n)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let b=h.image;return p&&b&&b.height>0||g&&b&&c(b)?(i===null&&(i=new Us(n)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",A),m.texture):null}}}return h}function o(h,f){return f===Cc?h.mapping=cr:f===Rc&&(h.mapping=oa),h}function c(h){let f=0,p=6;for(let g=0;g<p;g++)h[g]!==void 0&&f++;return f===p}function l(h){let f=h.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function A(h){let f=h.target;f.removeEventListener("dispose",A);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Yy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ja("WebGLRenderer: "+i+" extension not supported."),s}}}function jy(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let g=r.get(p);g&&(e.remove(g),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function A(p){let g=p.attributes;for(let m in g)e.update(g[m],n.ARRAY_BUFFER)}function u(p){let g=p.index,m=p.attributes.position,d=0;if(m===void 0)return;let b=g!==null?g.array.length:m.array.length/3-1,y=m.count>=65535?ao:ro,x=new y(Math.ceil(b/3)*6,1),S=x.array;if(g!==null){let v=g.array;d=g.version;for(let M=0,L=0;M<b;M+=3){let C=v[M+0],P=v[M+1],U=v[M+2];S[L++]=C,S[L++]=P,S[L++]=P,S[L++]=U,S[L++]=U,S[L++]=C}}else{d=m.version;for(let v=0,M=0;v<b;v+=3){let L=v+0,C=v+1,P=v+2;S[M++]=L,S[M++]=C,S[M++]=C,S[M++]=P,S[M++]=P,S[M++]=L}}x.version=d;let E=r.get(p);E&&e.remove(E),r.set(p,x)}function h(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let g=s[p].deref();g!==void 0&&c(g)}}return{get:l,update:A,getWireframeAttribute:h,dispose:f}}function Jy(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,h){n.drawElements(i,h,r,u*a),t.update(h,i,1)}function l(u,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,u*a,f),t.update(h,i,f))}function A(u,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,f);let g=0;for(let m=0;m<f;m++)g+=h[m];t.update(g,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=A}function Ky(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Zy(n,e,t){let i=new WeakMap,s=new ot;function r(a,o,c){let l=a.morphTargetInfluences,A=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=A!==void 0?A.length:0,h=i.get(o);if(h===void 0||h.count!==u){let L=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let x=o.attributes.position.count*y,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*S*4*u),v=new ir(E,x,S,u);v.type=Kn,v.needsUpdate=!0;let M=y*4;for(let C=0;C<u;C++){let P=m[C],U=d[C],O=b[C],R=x*S*4*C;for(let H=0;H<P.count;H++){let G=H*M;f===!0&&(s.fromBufferAttribute(P,H),E[R+G+0]=s.x,E[R+G+1]=s.y,E[R+G+2]=s.z,E[R+G+3]=0),p===!0&&(s.fromBufferAttribute(U,H),E[R+G+4]=s.x,E[R+G+5]=s.y,E[R+G+6]=s.z,E[R+G+7]=0),g===!0&&(s.fromBufferAttribute(O,H),E[R+G+8]=s.x,E[R+G+9]=s.y,E[R+G+10]=s.z,E[R+G+11]=O.itemSize===4?s.w:1)}}h={count:u,texture:v,size:new Ce(x,S)},i.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function $y(n,e,t,i,s){let r=new WeakMap;function a(l){let A=s.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==A&&(e.update(h),r.set(h,A)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==A&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,A))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==A&&(f.update(),r.set(f,A))}return h}function o(){r=new WeakMap}function c(l){let A=l.target;A.removeEventListener("dispose",c),i.releaseStatesOfObject(A),t.remove(A.instanceMatrix),A.instanceColor!==null&&t.remove(A.instanceColor)}return{update:a,dispose:o}}function tw(n,e,t,i,s,r){let a=new Vt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,A=new pt;A.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new yt([0,2,0,0,2,0],2));let u=new na({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new We(A,u),f=new rr(-1,1,1,-1,0,1),p=null,g=null,m=!1,d,b=null,y=[],x=!1;this.setSize=function(S,E){a.setSize(S,E),o!==null&&o.setSize(S,E),c!==null&&c.setSize(S,E);for(let v=0;v<y.length;v++){let M=y[v];M.setSize&&M.setSize(S,E)}},this.setEffects=function(S){y=S,x=y.length>0&&y[0].isRenderPass===!0;let E=a.width,v=a.height;y.length>0&&o===null&&(o=new Vt(E,v,{type:en,depthBuffer:!1,stencilBuffer:!1}),c=new Vt(E,v,{type:en,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&y.some(L=>L.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new is(E,v),r===!0&&(l.format=as,l.type=Ar)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let L=0;L<y.length;L++){let C=y[L];C.setSize&&C.setSize(E,v),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(S,E){if(m||S.toneMapping===Oi&&y.length===0)return!1;if(b=E,E!==null){let v=E.width,M=E.height;(a.width!==v||a.height!==M)&&this.setSize(v,M)}return x===!1&&S.setRenderTarget(a),d=S.toneMapping,S.toneMapping=Oi,!0},this.hasRenderPass=function(){return x},this.end=function(S,E){S.toneMapping=d,m=!0;let v=a,M=o;for(let L=0;L<y.length;L++){let C=y[L];C.enabled!==!1&&(C.render(S,M,v,E),C.needsSwap!==!1&&(v=M,M=M===o?c:o))}if(p!==S.outputColorSpace||g!==S.toneMapping){p=S.outputColorSpace,g=S.toneMapping,u.defines={},nt.getTransfer(p)===dt&&(u.defines.SRGB_TRANSFER="");let L=ew[g];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(b),S.render(h,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),A.dispose(),u.dispose()}}function ha(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=y0[s];if(r===void 0&&(r=new Float32Array(s),y0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bA(n,e){let t=w0[e];t===void 0&&(t=new Int32Array(e),w0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function nw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function iw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2fv(this.addr,e),nn(t,e)}}function sw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;n.uniform3fv(this.addr,e),nn(t,e)}}function rw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4fv(this.addr,e),nn(t,e)}}function aw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;S0.set(i),n.uniformMatrix2fv(this.addr,!1,S0),nn(t,i)}}function ow(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;M0.set(i),n.uniformMatrix3fv(this.addr,!1,M0),nn(t,i)}}function lw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;_0.set(i),n.uniformMatrix4fv(this.addr,!1,_0),nn(t,i)}}function cw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Aw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2iv(this.addr,e),nn(t,e)}}function hw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3iv(this.addr,e),nn(t,e)}}function uw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4iv(this.addr,e),nn(t,e)}}function fw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function dw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2uiv(this.addr,e),nn(t,e)}}function pw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3uiv(this.addr,e),nn(t,e)}}function mw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4uiv(this.addr,e),nn(t,e)}}function xA(n){return n.version===0&&(n.compareFunction=Mu,n.needsUpdate=!0),n}function gw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=xA(V0):r=H0,t.setTexture2D(e||r,s)}function vw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||X0,s)}function bw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=xA(Q0):r=q0,t.setTextureCube(e||r,s)}function xw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||W0,s)}function yw(n){switch(n){case 5126:return nw;case 35664:return iw;case 35665:return sw;case 35666:return rw;case 35674:return aw;case 35675:return ow;case 35676:return lw;case 5124:case 35670:return cw;case 35667:case 35671:return Aw;case 35668:case 35672:return hw;case 35669:case 35673:return uw;case 5125:return fw;case 36294:return dw;case 36295:return pw;case 36296:return mw;case 35678:case 36198:case 36298:case 36306:case 35682:return gw;case 35679:case 36299:case 36307:return vw;case 35680:case 36300:case 36308:case 36293:return bw;case 36289:case 36303:case 36311:case 36292:return xw}}function ww(n,e){n.uniform1fv(this.addr,e)}function _w(n,e){let t=ha(e,this.size,2);n.uniform2fv(this.addr,t)}function Mw(n,e){let t=ha(e,this.size,3);n.uniform3fv(this.addr,t)}function Sw(n,e){let t=ha(e,this.size,4);n.uniform4fv(this.addr,t)}function Ew(n,e){let t=ha(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Tw(n,e){let t=ha(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Cw(n,e){let t=ha(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Rw(n,e){n.uniform1iv(this.addr,e)}function Pw(n,e){n.uniform2iv(this.addr,e)}function Bw(n,e){n.uniform3iv(this.addr,e)}function Dw(n,e){n.uniform4iv(this.addr,e)}function Lw(n,e){n.uniform1uiv(this.addr,e)}function Iw(n,e){n.uniform2uiv(this.addr,e)}function Fw(n,e){n.uniform3uiv(this.addr,e)}function Uw(n,e){n.uniform4uiv(this.addr,e)}function kw(n,e,t){let i=this.cache,s=e.length,r=bA(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=xA(V0):a=H0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Nw(n,e,t){let i=this.cache,s=e.length,r=bA(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||X0,r[a])}function Ow(n,e,t){let i=this.cache,s=e.length,r=bA(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=xA(Q0):a=q0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function zw(n,e,t){let i=this.cache,s=e.length,r=bA(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||W0,r[a])}function Gw(n){switch(n){case 5126:return ww;case 35664:return _w;case 35665:return Mw;case 35666:return Sw;case 35674:return Ew;case 35675:return Tw;case 35676:return Cw;case 5124:case 35670:return Rw;case 35667:case 35671:return Pw;case 35668:case 35672:return Bw;case 35669:case 35673:return Dw;case 5125:return Lw;case 36294:return Iw;case 36295:return Fw;case 36296:return Uw;case 35678:case 36198:case 36298:case 36306:case 35682:return kw;case 35679:case 36299:case 36307:return Nw;case 35680:case 36300:case 36308:case 36293:return Ow;case 36289:case 36303:case 36311:case 36292:return zw}}function E0(n,e){n.seq.push(e),n.map[e.id]=e}function Hw(n,e,t){let i=n.name,s=i.length;for(Gu.lastIndex=0;;){let r=Gu.exec(i),a=Gu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){E0(t,l===void 0?new Vu(o,n,e):new Qu(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Wu(o),E0(t,u)),t=u}}}function T0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function Ww(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function Xw(n){nt._getMatrix(C0,nt.workingColorSpace,n);let e=`mat3( ${C0.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case to:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function R0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ww(n.getShaderSource(e),o)}else return r}function qw(n,e){let t=Xw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function jw(n,e){let t=Yw[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Jw(){nt.getLuminanceCoefficients(gA);let n=gA.x.toFixed(4),e=gA.y.toFixed(4),t=gA.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function Zw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $w(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function No(n){return n!==""}function P0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function B0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Xu(n){return n.replace(e_,t_)}function t_(n,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xu(t)}function D0(n){return n.replace(n_,i_)}function i_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function L0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function r_(n){return s_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function o_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":a_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function c_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":l_[n.combine]||"ENVMAP_BLENDING_NONE"}function A_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=r_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=o_(t),u=c_(t),h=Kw(t),f=Zw(r),p=s.createProgram(),g,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(No).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(No).join(`
`),m.length>0&&(m+=`
`)):(g=[L0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+A:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),m=[L0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+A:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?qe.tonemapping_pars_fragment:"",t.toneMapping!==Oi?jw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,qw("linearToOutputTexel",t.outputColorSpace),Jw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(No).join(`
`)),a=Xu(a),a=P0(a,t),a=B0(a,t),o=Xu(o),o=P0(o,t),o=B0(o,t),a=D0(a),o=D0(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=d+g+a,y=d+m+o,x=T0(s,s.VERTEX_SHADER,b),S=T0(s,s.FRAGMENT_SHADER,y);s.attachShader(p,x),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(C){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(x)||"",O=s.getShaderInfoLog(S)||"",R=P.trim(),H=U.trim(),G=O.trim(),F=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,x,S);else{let z=R0(s,x,"vertex"),V=R0(s,S,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+z+`
`+V)}else R!==""?Ne("WebGLProgram: Program Info Log:",R):(H===""||G==="")&&(Q=!1);Q&&(C.diagnostics={runnable:F,programLog:R,vertexShader:{log:H,prefix:g},fragmentShader:{log:G,prefix:m}})}s.deleteShader(x),s.deleteShader(S),v=new Aa(s,p),M=$w(s,p)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,Vw)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qw++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=S,this}function u_(n){return n===Fs||n===Fo||n===Uo}function f_(n,e,t,i,s,r){let a=new io,o=new qu,c=new Set,l=[],A=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,M,L,C,P,U){let O=C.fog,R=P.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=e.get(v.envMap||H,G),Q=h[v.type],z=i.precision;v.precision!==null&&(z=i.getMaxPrecision(v.precision),z!==v.precision&&Ne("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));let V=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Y=V!==void 0?V.length:0,re=0;R.morphAttributes.position!==void 0&&(re=1),R.morphAttributes.normal!==void 0&&(re=2),R.morphAttributes.color!==void 0&&(re=3);let Re,J,oe,ue;if(Q){let _e=Gi[Q];Re=_e.vertexShader,J=_e.fragmentShader}else{Re=v.vertexShader,J=v.fragmentShader;let _e=o.getVertexShaderStage(v),_t=o.getFragmentShaderStage(v);o.update(v,_e,_t),oe=_e.id,ue=_t.id}let Ee=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),Fe=P.isInstancedMesh===!0,wt=P.isBatchedMesh===!0,K=!!v.map,$=!!v.matcap,me=!!F,we=me&&F.isPMREMTexture===!0,He=!!v.aoMap,it=!!v.lightMap,gt=!!v.bumpMap&&v.wireframe===!1,tt=!!v.normalMap,Oe=!!v.displacementMap,vt=!!v.emissiveMap,Et=!!v.metalnessMap,rn=!!v.roughnessMap,At=v.anisotropy>0,N=v.clearcoat>0,hn=v.diffuseRoughness>0,xt=v.dispersion>0,ft=v.retroreflectivity>0,fe=v.iridescence>0,Gt=v.sheen>0,ke=v.transmission>0,Ge=At&&!!v.anisotropyMap,T=N&&!!v.clearcoatMap,w=N&&!!v.clearcoatNormalMap,X=N&&!!v.clearcoatRoughnessMap,le=hn&&!!v.diffuseRoughnessMap,ie=fe&&!!v.iridescenceMap,de=fe&&!!v.iridescenceThicknessMap,xe=Gt&&!!v.sheenColorMap,ee=Gt&&!!v.sheenRoughnessMap,te=!!v.specularMap,ge=!!v.specularColorMap,D=!!v.specularIntensityMap,ne=ke&&!!v.transmissionMap,Z=ke&&!!v.thicknessMap,ve=!!v.gradientMap,he=!!v.alphaMap,pe=v.alphaTest>0,Ie=!!v.alphaHash,Je=!!v.extensions,ce=Oi;v.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(ce=n.toneMapping);let Ue=we?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ye={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:Re,fragmentShader:J,defines:v.defines,customVertexShaderID:oe,customFragmentShaderID:ue,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:wt,batchingColor:wt&&P._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&P.instanceColor!==null,instancingMorph:Fe&&P.morphTexture!==null,outputColorSpace:Ee===null?n.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:K,matcap:$,envMap:me,envMapMode:me&&F.mapping,envMapPMREM:we,envMapMaxLod:we?Ue.length-1:null,envMapSize:we?Ue[0].width:null,aoMap:He,lightMap:it,bumpMap:gt,normalMap:tt,displacementMap:Oe,emissiveMap:vt,normalMapObjectSpace:tt&&v.normalMapType===n0,normalMapTangentSpace:tt&&v.normalMapType===ca,packedNormalMap:tt&&v.normalMapType===ca&&u_(v.normalMap.format),metalnessMap:Et,roughnessMap:rn,anisotropy:At,anisotropyMap:Ge,clearcoat:N,clearcoatMap:T,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:hn,diffuseRoughnessMap:le,dispersion:xt,retroreflection:ft,iridescence:fe,iridescenceMap:ie,iridescenceThicknessMap:de,sheen:Gt,sheenColorMap:xe,sheenRoughnessMap:ee,specularMap:te,specularColorMap:ge,specularIntensityMap:D,transmission:ke,transmissionMap:ne,thicknessMap:Z,gradientMap:ve,opaque:v.transparent===!1&&v.blending===aa&&v.alphaToCoverage===!1,alphaMap:he,alphaTest:pe,alphaHash:Ie,combine:v.combine,mapUv:K&&f(v.map.channel),aoMapUv:He&&f(v.aoMap.channel),lightMapUv:it&&f(v.lightMap.channel),bumpMapUv:gt&&f(v.bumpMap.channel),normalMapUv:tt&&f(v.normalMap.channel),displacementMapUv:Oe&&f(v.displacementMap.channel),emissiveMapUv:vt&&f(v.emissiveMap.channel),metalnessMapUv:Et&&f(v.metalnessMap.channel),roughnessMapUv:rn&&f(v.roughnessMap.channel),anisotropyMapUv:Ge&&f(v.anisotropyMap.channel),clearcoatMapUv:T&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(v.sheenRoughnessMap.channel),specularMapUv:te&&f(v.specularMap.channel),specularColorMapUv:ge&&f(v.specularColorMap.channel),specularIntensityMapUv:D&&f(v.specularIntensityMap.channel),transmissionMapUv:ne&&f(v.transmissionMap.channel),thicknessMapUv:Z&&f(v.thicknessMap.channel),alphaMapUv:he&&f(v.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(tt||At),vertexNormals:!!R.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!R.attributes.uv&&(K||he),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||R.attributes.normal===void 0&&tt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:re,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:K&&v.map.isVideoTexture===!0&&nt.getTransfer(v.map.colorSpace)===dt,decodeVideoTextureEmissive:vt&&v.emissiveMap.isVideoTexture===!0&&nt.getTransfer(v.emissiveMap.colorSpace)===dt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Bt,flipSided:v.side===$t,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Je&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&v.extensions.multiDraw===!0||wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function g(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)M.push(L),M.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(m(M,v),d(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function m(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function d(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let M=h[v.type],L;if(M){let C=Gi[M];L=cs.clone(C.uniforms)}else L=v.uniforms;return L}function y(v,M){let L=A.get(M);return L!==void 0?++L.usedTimes:(L=new A_(n,M,v,s),l.push(L),A.set(M,L)),L}function x(v){if(--v.usedTimes===0){let M=l.indexOf(v);l[M]=l[l.length-1],l.pop(),A.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:b,acquireProgram:y,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:E}}function d_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function p_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function I0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function F0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,p,g,m,d){let b=n[e];return b===void 0?(b={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:g,renderOrder:h.renderOrder,z:m,group:d},n[e]=b):(b.id=h.id,b.object=h,b.geometry=f,b.material=p,b.materialVariant=a(h),b.groupOrder=g,b.renderOrder=h.renderOrder,b.z=m,b.group=d),e++,b}function c(h,f,p,g,m,d,b){b.reversedDepth===!0&&(m=-m);let y=o(h,f,p,g,m,d);p.transmission>0?i.push(y):p.transparent===!0?s.push(y):t.push(y)}function l(h,f,p,g,m,d){let b=o(h,f,p,g,m,d);p.transmission>0?i.unshift(b):p.transparent===!0?s.unshift(b):t.unshift(b)}function A(h,f){t.length>1&&t.sort(h||p_),i.length>1&&i.sort(f||I0),s.length>1&&s.sort(f||I0)}function u(){for(let h=e,f=n.length;h<f;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:A}}function m_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new F0,n.set(i,[a])):s>=r.length?(a=new F0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function g_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Te};break;case"SpotLight":t={position:new I,direction:new I,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function v_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function x_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function y_(n){let e=new g_,t=v_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);let s=new I,r=new Ve,a=new Ve;function o(l){let A=0,u=0,h=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,p=0,g=0,m=0,d=0,b=0,y=0,x=0,S=0,E=0,v=0,M=0,L=0,C=0;l.sort(x_);for(let U=0,O=l.length;U<O;U++){let R=l[U],H=R.color,G=R.intensity,F=R.distance,Q=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Fs?Q=R.shadow.map.texture:Q=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)A+=H.r*G,u+=H.g*G,h+=H.b*G;else if(R.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(R.sh.coefficients[z],G);C++}else if(R.isSunLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let V=R.shadow,Y=t.get(R);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[p]=Y,i.sunShadowMap[p]=Q;let re=V.getViewportCount();for(let Re=0;Re<re;Re++)i.sunShadowMatrix[g+Re]=V.getMatrix(Re),i.sunShadowCascade[g+Re]=V._cascadeData[Re];g+=re,p++}i.sun[f]=z,f++}else if(R.isDirectionalLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let V=R.shadow,Y=t.get(R);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,i.directionalShadow[m]=Y,i.directionalShadowMap[m]=Q,i.directionalShadowMatrix[m]=R.shadow.matrix,S++}i.directional[m]=z,m++}else if(R.isSpotLight){let z=e.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(H).multiplyScalar(G),z.distance=F,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,i.spot[b]=z;let V=R.shadow;if(R.map&&(i.spotLightMap[M]=R.map,M++,V.updateMatrices(R),R.castShadow&&L++),i.spotLightMatrix[b]=V.matrix,R.castShadow){let Y=t.get(R);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,i.spotShadow[b]=Y,i.spotShadowMap[b]=Q,v++}b++}else if(R.isRectAreaLight){let z=e.get(R);z.color.copy(H).multiplyScalar(G),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),i.rectArea[y]=z,y++}else if(R.isPointLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let V=R.shadow,Y=t.get(R);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,Y.shadowCameraNear=V.camera.near,Y.shadowCameraFar=V.camera.far,i.pointShadow[d]=Y,i.pointShadowMap[d]=Q,i.pointShadowMatrix[d]=R.shadow.matrix,E++}i.point[d]=z,d++}else if(R.isHemisphereLight){let z=e.get(R);z.skyColor.copy(R.color).multiplyScalar(G),z.groundColor.copy(R.groundColor).multiplyScalar(G),i.hemi[x]=z,x++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=A,i.ambient[1]=u,i.ambient[2]=h;let P=i.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==d||P.spotLength!==b||P.rectAreaLength!==y||P.hemiLength!==x||P.numSunShadows!==p||P.numDirectionalShadows!==S||P.numPointShadows!==E||P.numSpotShadows!==v||P.numSpotMaps!==M||P.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=m,i.spot.length=b,i.rectArea.length=y,i.point.length=d,i.hemi.length=x,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-L,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=C,P.sunLength=f,P.directionalLength=m,P.pointLength=d,P.spotLength=b,P.rectAreaLength=y,P.hemiLength=x,P.numSunShadows=p,P.numDirectionalShadows=S,P.numPointShadows=E,P.numSpotShadows=v,P.numSpotMaps=M,P.numLightProbes=C,i.version=b_++)}function c(l,A){let u=0,h=0,f=0,p=0,g=0,m=0,d=A.matrixWorldInverse;for(let b=0,y=l.length;b<y;b++){let x=l[b];if(x.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(d),u++}else if(x.isDirectionalLight){let S=i.directional[h];S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),h++}else if(x.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),p++}else if(x.isRectAreaLight){let S=i.rectArea[g];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(d),a.identity(),r.copy(x.matrixWorld),r.premultiply(d),a.extractRotation(r),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(d),f++}else if(x.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(d),m++}}}return{setup:o,setupView:c,state:i}}function U0(n){let e=new y_(n),t=[],i=[],s=[];function r(u){A.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function c(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){e.setupView(t,u)}let A={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:A,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function w_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new U0(n),e.set(s,[o])):r>=a.length?(o=new U0(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function T_(n,e,t){let i=new Ps,s=new Ce,r=new Ce,a=new ot,o=new fc,c=new dc,l={},A=t.maxTextureSize,u={[Ni]:$t,[$t]:Ni,[Bt]:Bt},h=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:__,fragmentShader:M_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new pt;p.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new We(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let d=this.type;this.render=function(E,v,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Dp&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);let L=n.getRenderTarget(),C=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),U=n.state;U.setBlending(rs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=d!==this.type;O&&v.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(H=>H.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,H=E.length;R<H;R++){let G=E[R],F=G.shadow;if(F===void 0){Ne("WebGLShadowMap:",G,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let Q=F.getFrameExtents();s.multiply(Q),r.copy(F.mapSize),(s.x>A||s.y>A)&&(s.x>A&&(r.x=Math.floor(A/Q.x),s.x=r.x*Q.x,F.mapSize.x=r.x),s.y>A&&(r.y=Math.floor(A/Q.y),s.y=r.y*Q.y,F.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=z,F.map===null||O===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===ra){if(G.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Vt(s.x,s.y,{format:Fs,type:en,minFilter:fn,magFilter:fn,generateMipmaps:!1}),F.map.texture.name=G.name+".shadowMap",F.map.depthTexture=new is(s.x,s.y,Kn),F.map.depthTexture.name=G.name+".shadowMapDepth",F.map.depthTexture.format=ts,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=cn,F.map.depthTexture.magFilter=cn}else G.isPointLight?(F.map=new Oo(s.x),F.map.depthTexture=new fo(s.x,Ei)):(F.map=new Vt(s.x,s.y),F.map.depthTexture=new is(s.x,s.y,Ei)),F.map.depthTexture.name=G.name+".shadowMap",F.map.depthTexture.format=ts,this.type===ar?(F.map.depthTexture.compareFunction=z?_u:wu,F.map.depthTexture.minFilter=fn,F.map.depthTexture.magFilter=fn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=cn,F.map.depthTexture.magFilter=cn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let V=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();G.isPointLight!==!0&&F.updateMatrices(G,M);let Y=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:M.layers;for(let re=0;re<V;re++){let Re=F.getCamera(re);if(G.isPointLight){let J=F.camera,oe=F.matrix,ue=G.distance||J.far;ue!==J.far&&(J.far=ue,J.updateProjectionMatrix()),ko.setFromMatrixPosition(G.matrixWorld),J.position.copy(ko),Hu.copy(J.position),Hu.add(S_[re]),J.up.copy(E_[re]),J.lookAt(Hu),J.updateMatrixWorld(),oe.makeTranslation(-ko.x,-ko.y,-ko.z),k0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),F._frustum.setFromProjectionMatrix(k0,J.coordinateSystem,J.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,re),n.clear();else{re===0&&(n.setRenderTarget(F.map),n.clear());let J=F.getViewport(re);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),U.viewport(a)}i=F.getFrustum(re),x(v,M,Re,G,Y,this.type)}F.isPointLightShadow!==!0&&this.type===ra&&b(F,M),F.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(L,C,P)};function b(E,v){let M=e.update(g);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Vt(s.x,s.y,{format:Fs,type:en}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(v,null,M,h,g,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(v,null,M,f,g,null)}function y(E,v,M,L){let C=null,P=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)C=P;else if(C=M.isPointLight===!0?c:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let U=C.uuid,O=v.uuid,R=l[U];R===void 0&&(R={},l[U]=R);let H=R[O];H===void 0&&(H=C.clone(),R[O]=H,v.addEventListener("dispose",S)),C=H}if(C.visible=v.visible,C.wireframe=v.wireframe,L===ra?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:u[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=n.properties.get(C);U.light=M}return C}function x(E,v,M,L,C,P){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===ra)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let R=e.update(E),H=E.material;if(Array.isArray(H)){let G=R.groups;for(let F=0,Q=G.length;F<Q;F++){let z=G[F],V=H[z.materialIndex];if(V&&V.visible){let Y=y(E,V,L,P);E.onBeforeShadow(n,E,v,M,R,Y,z),n.renderBufferDirect(M,null,R,Y,E,z),E.onAfterShadow(n,E,v,M,R,Y,z)}}}else if(H.visible){let G=y(E,H,L,P);E.onBeforeShadow(n,E,v,M,R,G,null),n.renderBufferDirect(M,null,R,G,E,null),E.onAfterShadow(n,E,v,M,R,G,null)}}let O=E.children;for(let R=0,H=O.length;R<H;R++)x(O[R],v,M,L,C,P)}function S(E){E.target.removeEventListener("dispose",S);for(let M in l){let L=l[M],C=E.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function C_(n,e){function t(){let D=!1,ne=new ot,Z=null,ve=new ot(0,0,0,0);return{setMask:function(he){Z!==he&&!D&&(n.colorMask(he,he,he,he),Z=he)},setLocked:function(he){D=he},setClear:function(he,pe,Ie,Je,ce){ce===!0&&(he*=Je,pe*=Je,Ie*=Je),ne.set(he,pe,Ie,Je),ve.equals(ne)===!1&&(n.clearColor(he,pe,Ie,Je),ve.copy(ne))},reset:function(){D=!1,Z=null,ve.set(-1,0,0,0)}}}function i(){let D=!1,ne=!1,Z=null,ve=null,he=null;return{setReversed:function(pe){if(ne!==pe){let Ie=e.get("EXT_clip_control");pe?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ne=pe;let Je=he;he=null,this.setClear(Je)}},getReversed:function(){return ne},setTest:function(pe){pe?ae(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(pe){Z!==pe&&!D&&(n.depthMask(pe),Z=pe)},setFunc:function(pe){if(ne&&(pe=u0[pe]),ve!==pe){switch(pe){case $l:n.depthFunc(n.NEVER);break;case ec:n.depthFunc(n.ALWAYS);break;case tc:n.depthFunc(n.LESS);break;case Xr:n.depthFunc(n.LEQUAL);break;case nc:n.depthFunc(n.EQUAL);break;case ic:n.depthFunc(n.GEQUAL);break;case sc:n.depthFunc(n.GREATER);break;case rc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=pe}},setLocked:function(pe){D=pe},setClear:function(pe){he!==pe&&(he=pe,ne&&(pe=1-pe),n.clearDepth(pe))},reset:function(){D=!1,Z=null,ve=null,he=null,ne=!1}}}function s(){let D=!1,ne=null,Z=null,ve=null,he=null,pe=null,Ie=null,Je=null,ce=null;return{setTest:function(Ue){D||(Ue?ae(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(Ue){ne!==Ue&&!D&&(n.stencilMask(Ue),ne=Ue)},setFunc:function(Ue,Ye,_e){(Z!==Ue||ve!==Ye||he!==_e)&&(n.stencilFunc(Ue,Ye,_e),Z=Ue,ve=Ye,he=_e)},setOp:function(Ue,Ye,_e){(pe!==Ue||Ie!==Ye||Je!==_e)&&(n.stencilOp(Ue,Ye,_e),pe=Ue,Ie=Ye,Je=_e)},setLocked:function(Ue){D=Ue},setClear:function(Ue){ce!==Ue&&(n.clearStencil(Ue),ce=Ue)},reset:function(){D=!1,ne=null,Z=null,ve=null,he=null,pe=null,Ie=null,Je=null,ce=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,A={},u={},h={},f=new WeakMap,p=[],g=null,m=!1,d=null,b=null,y=null,x=null,S=null,E=null,v=null,M=new Te(0,0,0),L=0,C=!1,P=null,U=null,O=null,R=null,H=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Q=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=Q>=1):z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=Q>=2);let V=null,Y={},re=n.getParameter(n.SCISSOR_BOX),Re=n.getParameter(n.VIEWPORT),J=new ot().fromArray(re),oe=new ot().fromArray(Re);function ue(D,ne,Z,ve){let he=new Uint8Array(4),pe=n.createTexture();n.bindTexture(D,pe),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<Z;Ie++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(ne+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return pe}let Ee={};Ee[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(n.DEPTH_TEST),a.setFunc(Xr),gt(!1),tt(Au),ae(n.CULL_FACE),He(rs);function ae(D){A[D]!==!0&&(n.enable(D),A[D]=!0)}function Fe(D){A[D]!==!1&&(n.disable(D),A[D]=!1)}function wt(D,ne){return h[D]!==ne?(n.bindFramebuffer(D,ne),h[D]=ne,D===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ne),D===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function K(D,ne){let Z=p,ve=!1;if(D){Z=f.get(ne),Z===void 0&&(Z=[],f.set(ne,Z));let he=D.textures;if(Z.length!==he.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,Ie=he.length;pe<Ie;pe++)Z[pe]=n.COLOR_ATTACHMENT0+pe;Z.length=he.length,ve=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,ve=!0);ve&&n.drawBuffers(Z)}function $(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let me={[or]:n.FUNC_ADD,[Ip]:n.FUNC_SUBTRACT,[Fp]:n.FUNC_REVERSE_SUBTRACT};me[Up]=n.MIN,me[kp]=n.MAX;let we={[Np]:n.ZERO,[Op]:n.ONE,[zp]:n.SRC_COLOR,[fu]:n.SRC_ALPHA,[Xp]:n.SRC_ALPHA_SATURATE,[Qp]:n.DST_COLOR,[Hp]:n.DST_ALPHA,[Gp]:n.ONE_MINUS_SRC_COLOR,[du]:n.ONE_MINUS_SRC_ALPHA,[Wp]:n.ONE_MINUS_DST_COLOR,[Vp]:n.ONE_MINUS_DST_ALPHA,[qp]:n.CONSTANT_COLOR,[Yp]:n.ONE_MINUS_CONSTANT_COLOR,[jp]:n.CONSTANT_ALPHA,[Jp]:n.ONE_MINUS_CONSTANT_ALPHA};function He(D,ne,Z,ve,he,pe,Ie,Je,ce,Ue){if(D===rs){m===!0&&(Fe(n.BLEND),m=!1);return}if(m===!1&&(ae(n.BLEND),m=!0),D!==Lp){if(D!==d||Ue!==C){if((b!==or||S!==or)&&(n.blendEquation(n.FUNC_ADD),b=or,S=or),Ue)switch(D){case aa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Si:n.blendFunc(n.ONE,n.ONE);break;case hu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ze("WebGLState: Invalid blending: ",D);break}else switch(D){case aa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Si:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hu:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uu:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",D);break}y=null,x=null,E=null,v=null,M.set(0,0,0),L=0,d=D,C=Ue}return}he=he||ne,pe=pe||Z,Ie=Ie||ve,(ne!==b||he!==S)&&(n.blendEquationSeparate(me[ne],me[he]),b=ne,S=he),(Z!==y||ve!==x||pe!==E||Ie!==v)&&(n.blendFuncSeparate(we[Z],we[ve],we[pe],we[Ie]),y=Z,x=ve,E=pe,v=Ie),(Je.equals(M)===!1||ce!==L)&&(n.blendColor(Je.r,Je.g,Je.b,ce),M.copy(Je),L=ce),d=D,C=!1}function it(D,ne){D.side===Bt?Fe(n.CULL_FACE):ae(n.CULL_FACE);let Z=D.side===$t;ne&&(Z=!Z),gt(Z),D.blending===aa&&D.transparent===!1?He(rs):He(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ve=D.stencilWrite;o.setTest(ve),ve&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),vt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function gt(D){P!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),P=D)}function tt(D){D!==Pp?(ae(n.CULL_FACE),D!==U&&(D===Au?n.cullFace(n.BACK):D===Bp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),U=D}function Oe(D){D!==O&&(F&&n.lineWidth(D),O=D)}function vt(D,ne,Z){D?(ae(n.POLYGON_OFFSET_FILL),(R!==ne||H!==Z)&&(R=ne,H=Z,a.getReversed()&&(ne=-ne,Z=-Z),n.polygonOffset(ne,Z))):Fe(n.POLYGON_OFFSET_FILL)}function Et(D){D?ae(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function rn(D){D===void 0&&(D=n.TEXTURE0+G-1),V!==D&&(n.activeTexture(D),V=D)}function At(D,ne,Z){Z===void 0&&(V===null?Z=n.TEXTURE0+G-1:Z=V);let ve=Y[Z];ve===void 0&&(ve={type:void 0,texture:void 0},Y[Z]=ve),(ve.type!==D||ve.texture!==ne)&&(V!==Z&&(n.activeTexture(Z),V=Z),n.bindTexture(D,ne||Ee[D]),ve.type=D,ve.texture=ne)}function N(){let D=Y[V];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function hn(){try{n.compressedTexImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function xt(){try{n.compressedTexImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function ft(){try{n.texSubImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function fe(){try{n.texSubImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function Gt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function Ge(){try{n.texStorage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function T(){try{n.texStorage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function w(){try{n.texImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function X(){try{n.texImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function le(D){return u[D]!==void 0?u[D]:n.getParameter(D)}function ie(D,ne){u[D]!==ne&&(n.pixelStorei(D,ne),u[D]=ne)}function de(D){J.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function xe(D){oe.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),oe.copy(D))}function ee(D,ne){let Z=l.get(ne);Z===void 0&&(Z=new WeakMap,l.set(ne,Z));let ve=Z.get(D);ve===void 0&&(ve=n.getUniformBlockIndex(ne,D.name),n.uniformBlockBinding(ne,ve,ve),Z.set(D,ve))}function te(D,ne,Z){let he=l.get(ne).get(D);c[he]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,he,Z),c[he]=Z)}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),A={},u={},V=null,Y={},h={},c={},f=new WeakMap,p=[],g=null,m=!1,d=null,b=null,y=null,x=null,S=null,E=null,v=null,M=new Te(0,0,0),L=0,C=!1,P=null,U=null,O=null,R=null,H=null,J.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:Fe,bindFramebuffer:wt,drawBuffers:K,useProgram:$,setBlending:He,setMaterial:it,setFlipSided:gt,setCullFace:tt,setLineWidth:Oe,setPolygonOffset:vt,setScissorTest:Et,activeTexture:rn,bindTexture:At,unbindTexture:N,compressedTexImage2D:hn,compressedTexImage3D:xt,texImage2D:w,texImage3D:X,pixelStorei:ie,getParameter:le,updateUBOMapping:ee,uniformBlockBinding:te,texStorage2D:Ge,texStorage3D:T,texSubImage2D:ft,texSubImage3D:fe,compressedTexSubImage2D:Gt,compressedTexSubImage3D:ke,scissor:de,viewport:xe,reset:ge}}function R_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ce,A=new WeakMap,u=new Set,h,f=new WeakMap,p=new Set,g=new FinalizationRegistry(T=>p.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(T,w){return m?new OffscreenCanvas(T,w):Yr("canvas")}function b(T,w,X){let le=1,ie=Ge(T);if((ie.width>X||ie.height>X)&&(le=X/Math.max(ie.width,ie.height)),le<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let de=Math.floor(le*ie.width),xe=Math.floor(le*ie.height);h===void 0&&(h=d(de,xe));let ee=w?d(de,xe):h;return ee.width=de,ee.height=xe,ee.getContext("2d").drawImage(T,0,0,de,xe),Ne("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+de+"x"+xe+")."),ee}else return"data"in T&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),T;return T}function y(T){return T.generateMipmaps}function x(T){n.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(T,w,X,le,ie,de=!1){if(T!==null){if(n[T]!==void 0)return n[T];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let xe;le&&(xe=e.get("EXT_texture_norm16"),xe||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=w;if(w===n.RED&&(X===n.FLOAT&&(ee=n.R32F),X===n.HALF_FLOAT&&(ee=n.R16F),X===n.UNSIGNED_BYTE&&(ee=n.R8),X===n.UNSIGNED_SHORT&&xe&&(ee=xe.R16_EXT),X===n.SHORT&&xe&&(ee=xe.R16_SNORM_EXT)),w===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.R8UI),X===n.UNSIGNED_SHORT&&(ee=n.R16UI),X===n.UNSIGNED_INT&&(ee=n.R32UI),X===n.BYTE&&(ee=n.R8I),X===n.SHORT&&(ee=n.R16I),X===n.INT&&(ee=n.R32I)),w===n.RG&&(X===n.FLOAT&&(ee=n.RG32F),X===n.HALF_FLOAT&&(ee=n.RG16F),X===n.UNSIGNED_BYTE&&(ee=n.RG8),X===n.UNSIGNED_SHORT&&xe&&(ee=xe.RG16_EXT),X===n.SHORT&&xe&&(ee=xe.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RG8UI),X===n.UNSIGNED_SHORT&&(ee=n.RG16UI),X===n.UNSIGNED_INT&&(ee=n.RG32UI),X===n.BYTE&&(ee=n.RG8I),X===n.SHORT&&(ee=n.RG16I),X===n.INT&&(ee=n.RG32I)),w===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),X===n.UNSIGNED_INT&&(ee=n.RGB32UI),X===n.BYTE&&(ee=n.RGB8I),X===n.SHORT&&(ee=n.RGB16I),X===n.INT&&(ee=n.RGB32I)),w===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),X===n.UNSIGNED_INT&&(ee=n.RGBA32UI),X===n.BYTE&&(ee=n.RGBA8I),X===n.SHORT&&(ee=n.RGBA16I),X===n.INT&&(ee=n.RGBA32I)),w===n.RGB&&(X===n.UNSIGNED_SHORT&&xe&&(ee=xe.RGB16_EXT),X===n.SHORT&&xe&&(ee=xe.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),w===n.RGBA){let te=de?to:nt.getTransfer(ie);X===n.FLOAT&&(ee=n.RGBA32F),X===n.HALF_FLOAT&&(ee=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ee=te===dt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&xe&&(ee=xe.RGBA16_EXT),X===n.SHORT&&xe&&(ee=xe.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(T,w){let X;return T?w===null||w===Ei||w===Ar?X=n.DEPTH24_STENCIL8:w===Kn?X=n.DEPTH32F_STENCIL8:w===la&&(X=n.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ei||w===Ar?X=n.DEPTH_COMPONENT24:w===Kn?X=n.DEPTH_COMPONENT32F:w===la&&(X=n.DEPTH_COMPONENT16),X}function M(T,w){return y(T)===!0||T.isFramebufferTexture&&T.minFilter!==cn&&T.minFilter!==fn?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function L(T){let w=new WeakRef(T);i.get(T).__ref=w,p.add(w),g.register(T,w,w)}function C(T){let w=i.get(T).__ref;w!==void 0&&(p.delete(w),g.unregister(w))}function P(T){O(T.target)}function U(T){R(T.target)}function O(T){T.removeEventListener("dispose",P),C(T),G(T),T.isVideoTexture&&A.delete(T),T.isHTMLTexture&&u.delete(T)}function R(T){T.removeEventListener("dispose",U),C(T),Q(T)}function H(){for(let T of p){let w=T.deref();w!==void 0&&(w.isRenderTarget===!0?R(w):O(w))}p.clear(),u.clear()}function G(T){let w=i.get(T);if(w.__webglInit===void 0)return;let X=T.source,le=f.get(X);if(le){let ie=le[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&F(T),Object.keys(le).length===0&&f.delete(X)}i.remove(T)}function F(T){let w=i.get(T);n.deleteTexture(w.__webglTexture);let X=T.source,le=f.get(X);delete le[w.__cacheKey],a.memory.textures--}function Q(T){let w=i.get(T);w.__depthDisposeCallback&&w.__depthDisposeCallback();let X=T.depthTexture;if(X&&X.renderTarget===T&&O(X),T.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(w.__webglFramebuffer[ie]))for(let de=0;de<w.__webglFramebuffer[ie].length;de++)n.deleteFramebuffer(w.__webglFramebuffer[ie][de]);else n.deleteFramebuffer(w.__webglFramebuffer[ie]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ie])}else{if(Array.isArray(w.__webglFramebuffer))for(let ie=0;ie<w.__webglFramebuffer.length;ie++)n.deleteFramebuffer(w.__webglFramebuffer[ie]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ie=0;ie<w.__webglColorRenderbuffer.length;ie++)w.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ie]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let le=T.textures;for(let ie=0,de=le.length;ie<de;ie++){let xe=i.get(le[ie]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),a.memory.textures--),i.remove(le[ie])}i.remove(T)}let z=0;function V(){z=0}function Y(){return z}function re(T){z=T}function Re(){let T=z;return T>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,T}function J(T){let w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.mipmapsAutoUpdate),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function oe(T,w){let X=i.get(T);if(T.isVideoTexture&&Gt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&X.__version!==T.version){let le=T.image;if(le===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{it(X,T,w);return}}else T.isExternalTexture&&(X.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+w)}function ue(T,w){let X=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&X.__version!==T.version){it(X,T,w);return}else T.isExternalTexture&&(X.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+w)}function Ee(T,w){let X=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&X.__version!==T.version){it(X,T,w);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+w)}function ae(T,w){let X=i.get(T);if(T.version>0&&X.__version!==T.version){gt(X,T,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+w)}let Fe={[Dn]:n.REPEAT,[oi]:n.CLAMP_TO_EDGE,[ac]:n.MIRRORED_REPEAT},wt={[cn]:n.NEAREST,[e0]:n.NEAREST_MIPMAP_NEAREST,[Po]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[Pc]:n.LINEAR_MIPMAP_NEAREST,[Fn]:n.LINEAR_MIPMAP_LINEAR},K={[s0]:n.NEVER,[Mu]:n.ALWAYS,[r0]:n.LESS,[wu]:n.LEQUAL,[a0]:n.EQUAL,[_u]:n.GEQUAL,[o0]:n.GREATER,[l0]:n.NOTEQUAL};function $(T,w){if(w.type===Kn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===fn||w.magFilter===Pc||w.magFilter===Po||w.magFilter===Fn||w.minFilter===fn||w.minFilter===Pc||w.minFilter===Po||w.minFilter===Fn)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,Fe[w.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Fe[w.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Fe[w.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,wt[w.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,wt[w.minFilter]),w.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,K[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===cn||w.minFilter!==Po&&w.minFilter!==Fn||w.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function me(T,w){let X=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",P),L(w));let le=w.source,ie=f.get(le);ie===void 0&&(ie={},f.set(le,ie));let de=J(w);if(de!==T.__cacheKey){ie[de]===void 0&&(ie[de]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ie[de].usedTimes++;let xe=ie[T.__cacheKey];xe!==void 0&&(ie[T.__cacheKey].usedTimes--,xe.usedTimes===0&&F(w)),T.__cacheKey=de,T.__webglTexture=ie[de].texture}return X}function we(T,w,X){return Math.floor(Math.floor(T/X)/w)}function He(T,w,X,le){let de=T.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,X,le,w.data);else{de.sort((D,ne)=>D.start-ne.start);let xe=0;for(let D=1;D<de.length;D++){let ne=de[xe],Z=de[D],ve=ne.start+ne.count,he=we(Z.start,w.width,4),pe=we(ne.start,w.width,4);Z.start<=ve+1&&he===pe&&we(Z.start+Z.count-1,w.width,4)===he?ne.count=Math.max(ne.count,Z.start+Z.count-ne.start):(++xe,de[xe]=Z)}de.length=xe+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let D=0,ne=de.length;D<ne;D++){let Z=de[D],ve=Math.floor(Z.start/4),he=Math.ceil(Z.count/4),pe=ve%w.width,Ie=Math.floor(ve/w.width),Je=he,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(n.TEXTURE_2D,0,pe,Ie,Je,ce,X,le,w.data)}T.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function it(T,w,X){let le=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(le=n.TEXTURE_3D);let ie=me(T,w),de=w.source;t.bindTexture(le,T.__webglTexture,n.TEXTURE0+X);let xe=i.get(de);if(de.version!==xe.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ce=nt.getPrimaries(nt.workingColorSpace),Ue=w.colorSpace===os?null:nt.getPrimaries(w.colorSpace),Ye=w.colorSpace===os||ce===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let te=b(w.image,!1,s.maxTextureSize);te=ke(w,te);let ge=r.convert(w.format,w.colorSpace),D=r.convert(w.type),ne=E(w.internalFormat,ge,D,w.normalized,w.colorSpace,w.isVideoTexture);$(le,w);let Z,ve=w.mipmaps,he=w.isVideoTexture!==!0,pe=xe.__version===void 0||ie===!0,Ie=de.dataReady,Je=M(w,te);if(w.isDepthTexture)ne=v(w.format===as,w.type),pe&&(he?t.texStorage2D(n.TEXTURE_2D,1,ne,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,ge,D,null));else if(w.isDataTexture)if(ve.length>0){he&&pe&&t.texStorage2D(n.TEXTURE_2D,Je,ne,ve[0].width,ve[0].height);for(let ce=0,Ue=ve.length;ce<Ue;ce++)Z=ve[ce],he?Ie&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Z.width,Z.height,ge,D,Z.data):t.texImage2D(n.TEXTURE_2D,ce,ne,Z.width,Z.height,0,ge,D,Z.data);w.generateMipmaps=!1}else he?(pe&&t.texStorage2D(n.TEXTURE_2D,Je,ne,te.width,te.height),Ie&&He(w,te,ge,D)):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,ge,D,te.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){he&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,ne,ve[0].width,ve[0].height,te.depth);for(let ce=0,Ue=ve.length;ce<Ue;ce++)if(Z=ve[ce],w.format!==zn)if(ge!==null)if(he){if(Ie)if(w.layerUpdates.size>0){let Ye=Iu(Z.width,Z.height,w.format,w.type);for(let _e of w.layerUpdates){let _t=Z.data.subarray(_e*Ye/Z.data.BYTES_PER_ELEMENT,(_e+1)*Ye/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,_e,Z.width,Z.height,1,ge,_t)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Z.width,Z.height,te.depth,ge,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,ne,Z.width,Z.height,te.depth,0,Z.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Z.width,Z.height,te.depth,ge,D,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,ne,Z.width,Z.height,te.depth,0,ge,D,Z.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{he&&pe&&t.texStorage2D(n.TEXTURE_2D,Je,ne,ve[0].width,ve[0].height);for(let ce=0,Ue=ve.length;ce<Ue;ce++)Z=ve[ce],w.format!==zn?ge!==null?he?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Z.width,Z.height,ge,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,ne,Z.width,Z.height,0,Z.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Ie&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Z.width,Z.height,ge,D,Z.data):t.texImage2D(n.TEXTURE_2D,ce,ne,Z.width,Z.height,0,ge,D,Z.data)}else if(w.isDataArrayTexture)if(he){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,ne,te.width,te.height,te.depth),Ie)if(w.layerUpdates.size>0){let ce=Iu(te.width,te.height,w.format,w.type);for(let Ue of w.layerUpdates){let Ye=te.data.subarray(Ue*ce/te.data.BYTES_PER_ELEMENT,(Ue+1)*ce/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ue,te.width,te.height,1,ge,D,Ye)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,D,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,te.width,te.height,te.depth,0,ge,D,te.data);else if(w.isData3DTexture)he?(pe&&t.texStorage3D(n.TEXTURE_3D,Je,ne,te.width,te.height,te.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,D,te.data)):t.texImage3D(n.TEXTURE_3D,0,ne,te.width,te.height,te.depth,0,ge,D,te.data);else if(w.isFramebufferTexture){if(pe)if(he)t.texStorage2D(n.TEXTURE_2D,Je,ne,te.width,te.height);else{let ce=te.width,Ue=te.height;for(let Ye=0;Ye<Je;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,ne,ce,Ue,0,ge,D,null),ce>>=1,Ue>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let ce=n.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),te.parentNode!==ce){ce.appendChild(te),u.add(w),ce.onpaint=Ue=>{let Ye=Ue.changedElements;for(let _e of u)Ye.includes(_e.image)&&(_e.needsUpdate=!0)},ce.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,te);else{let Ye=n.RGBA,_e=n.RGBA,_t=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ye,_e,_t,te)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ve.length>0){if(he&&pe){let ce=Ge(ve[0]);t.texStorage2D(n.TEXTURE_2D,Je,ne,ce.width,ce.height)}for(let ce=0,Ue=ve.length;ce<Ue;ce++)Z=ve[ce],he?Ie&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ge,D,Z):t.texImage2D(n.TEXTURE_2D,ce,ne,ge,D,Z);w.generateMipmaps=!1}else if(he){if(pe){let ce=Ge(te);t.texStorage2D(n.TEXTURE_2D,Je,ne,ce.width,ce.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,D,te)}else t.texImage2D(n.TEXTURE_2D,0,ne,ge,D,te);y(w)&&w.mipmapsAutoUpdate===!0&&x(le),xe.__version=de.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function gt(T,w,X){if(w.image.length!==6)return;let le=me(T,w),ie=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+X);let de=i.get(ie);if(ie.version!==de.__version||le===!0){t.activeTexture(n.TEXTURE0+X);let xe=nt.getPrimaries(nt.workingColorSpace),ee=w.colorSpace===os?null:nt.getPrimaries(w.colorSpace),te=w.colorSpace===os||xe===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ge=w.isCompressedTexture||w.image[0].isCompressedTexture,D=w.image[0]&&w.image[0].isDataTexture,ne=[];for(let _e=0;_e<6;_e++)!ge&&!D?ne[_e]=b(w.image[_e],!0,s.maxCubemapSize):ne[_e]=D?w.image[_e].image:w.image[_e],ne[_e]=ke(w,ne[_e]);let Z=ne[0],ve=r.convert(w.format,w.colorSpace),he=r.convert(w.type),pe=E(w.internalFormat,ve,he,w.normalized,w.colorSpace),Ie=w.isVideoTexture!==!0,Je=de.__version===void 0||le===!0,ce=ie.dataReady,Ue=M(w,Z);$(n.TEXTURE_CUBE_MAP,w);let Ye;if(w.isDepthTexture){if(pe=v(w.format===as,w.type),Je)if(Ie)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,pe,Z.width,Z.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,pe,Z.width,Z.height,0,ve,he,null)}else if(ge){Ie&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,pe,Z.width,Z.height);for(let _e=0;_e<6;_e++){Ye=ne[_e].mipmaps;for(let _t=0;_t<Ye.length;_t++){let an=Ye[_t];w.format!==zn?ve!==null?Ie?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,_t,0,0,an.width,an.height,ve,an.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,_t,pe,an.width,an.height,0,an.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,_t,0,0,an.width,an.height,ve,he,an.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,_t,pe,an.width,an.height,0,ve,he,an.data)}}}else{if(Ye=w.mipmaps,Ie&&Je){Ye.length>0&&Ue++;let _e=Ge(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,pe,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(D){Ie?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ne[_e].width,ne[_e].height,ve,he,ne[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,pe,ne[_e].width,ne[_e].height,0,ve,he,ne[_e].data);for(let _t=0;_t<Ye.length;_t++){let ys=Ye[_t].image[_e].image;Ie?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,_t+1,0,0,ys.width,ys.height,ve,he,ys.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,_t+1,pe,ys.width,ys.height,0,ve,he,ys.data)}}else{Ie?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ve,he,ne[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,pe,ve,he,ne[_e]);for(let _t=0;_t<Ye.length;_t++){let an=Ye[_t];Ie?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,_t+1,0,0,ve,he,an.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,_t+1,pe,ve,he,an.image[_e])}}}y(w)&&w.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),de.__version=ie.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function tt(T,w,X,le,ie,de){let xe=r.convert(X.format,X.colorSpace),ee=r.convert(X.type),te=E(X.internalFormat,xe,ee,X.normalized,X.colorSpace),ge=i.get(w),D=i.get(X);if(D.__renderTarget=w,!ge.__hasExternalTextures){let ne=Math.max(1,w.width>>de),Z=Math.max(1,w.height>>de);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,de,te,ne,Z,w.depth,0,xe,ee,null):t.texImage2D(ie,de,te,ne,Z,0,xe,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),fe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ie,D.__webglTexture,0,ft(w)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ie,D.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(T,w,X){if(n.bindRenderbuffer(n.RENDERBUFFER,T),w.depthBuffer){let le=w.depthTexture,ie=le&&le.isDepthTexture?le.type:null,de=v(w.stencilBuffer,ie),xe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;fe(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(w),de,w.width,w.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(w),de,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,de,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,T)}else{let le=w.textures;for(let ie=0;ie<le.length;ie++){let de=le[ie],xe=r.convert(de.format,de.colorSpace),ee=r.convert(de.type),te=E(de.internalFormat,xe,ee,de.normalized,de.colorSpace);fe(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(w),te,w.width,w.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(w),te,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,te,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function vt(T,w,X){let le=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(w.depthTexture);ie.__renderTarget=w;let de=le?w.depthTexture.image[0]:w.depthTexture.image;(!ie.__webglTexture||de.width!==w.width||de.height!==w.height)&&(de.width=w.width,de.height=w.height,w.depthTexture.needsUpdate=!0),le?ae(w.depthTexture,0):oe(w.depthTexture,0);let xe=ie.__webglTexture,ee=ft(w),te=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,ge=w.depthTexture.format===as?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===ts)fe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,te,xe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ge,te,xe,0);else if(w.depthTexture.format===as)fe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,te,xe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ge,te,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Et(T){let w=i.get(T),X=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let le=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),le){let ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,le.removeEventListener("dispose",ie)};le.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=le}if(T.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let le=0;le<6;le++)vt(w.__webglFramebuffer[le],T,le);else T.texture.mipmaps.length>0?vt(w.__webglFramebuffer[0],T,0):vt(w.__webglFramebuffer,T,0);else if(X){w.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[le]),w.__webglDepthbuffer[le]===void 0)w.__webglDepthbuffer[le]=n.createRenderbuffer(),Oe(w.__webglDepthbuffer[le],T,!1);else{let ie=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,de)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Oe(w.__webglDepthbuffer,T,!1);else{let ie=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function rn(T,w,X){let le=i.get(T);w!==void 0&&tt(le.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Et(T)}function At(T){let w=T.texture,X=i.get(T),le=i.get(w);T.addEventListener("dispose",U),L(T);let ie=T.textures,de=T.isWebGLCubeRenderTarget===!0,xe=ie.length>1;if(xe||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=w.version,a.memory.textures++),de){X.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0){X.__webglFramebuffer[ee]=[];for(let te=0;te<w.mipmaps.length;te++)X.__webglFramebuffer[ee][te]=n.createFramebuffer()}else X.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let ee=0;ee<w.mipmaps.length;ee++)X.__webglFramebuffer[ee]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(xe)for(let ee=0,te=ie.length;ee<te;ee++){let ge=i.get(ie[ee]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&fe(T)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){let te=ie[ee];X.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ee]);let ge=r.convert(te.format,te.colorSpace),D=r.convert(te.type),ne=E(te.internalFormat,ge,D,te.normalized,te.colorSpace,T.isXRRenderTarget===!0),Z=ft(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,ne,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,X.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Oe(X.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),$(n.TEXTURE_CUBE_MAP,w);for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)tt(X.__webglFramebuffer[ee][te],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else tt(X.__webglFramebuffer[ee],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);y(w)?x(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let ee=0,te=ie.length;ee<te;ee++){let ge=ie[ee],D=i.get(ge),ne=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ne=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,D.__webglTexture),$(ne,ge),tt(X.__webglFramebuffer,T,ge,n.COLOR_ATTACHMENT0+ee,ne,0),y(ge)&&x(ne)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ee=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,le.__webglTexture),$(ee,w),w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)tt(X.__webglFramebuffer[te],T,w,n.COLOR_ATTACHMENT0,ee,te);else tt(X.__webglFramebuffer,T,w,n.COLOR_ATTACHMENT0,ee,0);y(w)?x(ee):w.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Et(T)}function N(T){let w=T.textures;for(let X=0,le=w.length;X<le;X++){let ie=w[X];if(y(ie)&&ie.mipmapsAutoUpdate===!0){let de=S(T),xe=i.get(ie).__webglTexture;t.bindTexture(de,xe),x(de),t.unbindTexture()}}}let hn=[];function xt(T){if(T.samples>0){if(fe(T)===!1){let w=T.textures,X=T.width,le=T.height,ie=n.COLOR_BUFFER_BIT,de=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(T),ee=w.length>1;if(ee)for(let ge=0;ge<w.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ge=0;ge<w.length;ge++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[ge]);let D=i.get(w[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,X,le,0,0,X,le,ie,n.NEAREST),c===!0&&(hn.length=0,hn.push(n.COLOR_ATTACHMENT0+ge),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&hn.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,hn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let ge=0;ge<w.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,xe.__webglColorRenderbuffer[ge]);let D=i.get(w[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let w=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ft(T){return Math.min(s.maxSamples,T.samples)}function fe(T){let w=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Gt(T){let w=a.render.frame;A.get(T)!==w&&(A.set(T,w),T.update())}function ke(T,w){let X=T.colorSpace,le=T.format,ie=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||X!==eo&&X!==os&&(nt.getTransfer(X)===dt?(le!==zn||ie!==Mn)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",X)),w}function Ge(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=Re,this.resetTextureUnits=V,this.getTextureUnits=Y,this.setTextureUnits=re,this.setTexture2D=oe,this.setTexture2DArray=ue,this.setTexture3D=Ee,this.setTextureCube=ae,this.rebindTextures=rn,this.setupRenderTarget=At,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=fe,this.dispose=H}function P_(n,e){function t(i,s=os){let r,a=nt.getTransfer(s);if(i===Mn)return n.UNSIGNED_BYTE;if(i===Dc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Lc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mu)return n.BYTE;if(i===gu)return n.SHORT;if(i===la)return n.UNSIGNED_SHORT;if(i===Bc)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===Kn)return n.FLOAT;if(i===en)return n.HALF_FLOAT;if(i===xu)return n.ALPHA;if(i===yu)return n.RGB;if(i===zn)return n.RGBA;if(i===ts)return n.DEPTH_COMPONENT;if(i===as)return n.DEPTH_STENCIL;if(i===Ic)return n.RED;if(i===Fc)return n.RED_INTEGER;if(i===Fs)return n.RG;if(i===Uc)return n.RG_INTEGER;if(i===kc)return n.RGBA_INTEGER;if(i===Bo||i===Do||i===Lo||i===Io)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nc||i===Oc||i===zc||i===Gc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hc||i===Vc||i===Qc||i===Wc||i===Xc||i===Fo||i===qc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hc||i===Vc)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wc)return r.COMPRESSED_R11_EAC;if(i===Xc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Fo)return r.COMPRESSED_RG11_EAC;if(i===qc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yc||i===jc||i===Jc||i===Kc||i===Zc||i===$c||i===eA||i===tA||i===nA||i===iA||i===sA||i===rA||i===aA||i===oA)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Yc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$c)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===eA)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tA)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nA)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===iA)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sA)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rA)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===aA)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oA)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lA||i===cA||i===AA)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===lA)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cA)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===AA)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hA||i===uA||i===Uo||i===fA)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===hA)return r.COMPRESSED_RED_RGTC1_EXT;if(i===uA)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fA)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ar?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function I_(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Bu(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,b,y,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),A(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&f(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),p(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),g(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,b,y):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===$t&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===$t&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let b=e.get(d),y=b.envMap,x=b.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(L_.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Y0),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,b,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function A(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,b){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===$t&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){let b=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function F_(n,e,t,i){let s={},r={};function a(b,y){let x=y.program;i.uniformBlockBinding(b,x,s[b.id])}function o(b,y){let x=s[b.id];x===void 0&&(p(b),x=c(b),s[b.id]=x,b.addEventListener("dispose",m));let S=y.program;i.updateUBOMapping(b,S);let E=e.render.frame;r[b.id]!==E&&(l(b),r[b.id]=E)}function c(b){let y=n.createBuffer(),x=b.__size,S=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,S),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function l(b){let y=s[b.id],x=b.uniforms,S=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,v=x.length;E<v;E++){let M=x[E];if(Array.isArray(M))for(let L=0,C=M.length;L<C;L++)A(M[L],E,L,S);else A(M,E,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function A(b,y,x,S){if(h(b,y,x,S)===!0){let E=b.__offset,v=b.value;if(Array.isArray(v)){let M=0;for(let L=0;L<v.length;L++){let C=v[L],P=g(C,!0);u(C,b.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,b.__data)}}function u(b,y,x){typeof b=="number"||typeof b=="boolean"?y[x]=b:b.isMatrix3?(y[x]=b.elements[0],y[x+1]=b.elements[1],y[x+2]=b.elements[2],y[x+3]=0,y[x+4]=b.elements[3],y[x+5]=b.elements[4],y[x+6]=b.elements[5],y[x+7]=0,y[x+8]=b.elements[6],y[x+9]=b.elements[7],y[x+10]=b.elements[8],y[x+11]=0):ArrayBuffer.isView(b)?y.set(b.subarray(0,y.length-x),x):b.toArray(y,x)}function h(b,y,x,S){let E=b.value,v=y+"_"+x;if(Array.isArray(E)){S[v]===void 0&&(S[v]=[]);let M=S[v],L=!1;for(let C=0;C<E.length;C++)f(E[C],M,C)===!0&&(L=!0);return L}return f(E,S,v)}function f(b,y,x){if(y[x]===void 0)return typeof b=="number"||typeof b=="boolean"?y[x]=b:ArrayBuffer.isView(b)?y[x]=b.slice():y[x]=b.clone(),!0;{let S=y[x];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return y[x]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function p(b){let y=b.uniforms,x=0,S=16;for(let v=0,M=y.length;v<M;v++){let L=Array.isArray(y[v])?y[v]:[y[v]];for(let C=0,P=L.length;C<P;C++){let U=L[C],O=Array.isArray(U.value)?U.value:[U.value],R=Array.isArray(y[v])||Array.isArray(U.value),H=x;for(let F=0,Q=O.length;F<Q;F++){let z=O[F],V=g(z,R),Y=x%S,re=Y%V.boundary,Re=Y+re;x+=re,Re!==0&&S-Re<V.storage&&(x+=S-Re),F===0&&(H=x),x+=V.storage}let G=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new G((x-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}let E=x%S;return E>0&&(x+=S-E),b.__size=x,b.__cache={},this}function g(b,y){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=16,x.storage=48):b.isMatrix4?(x.boundary=16,x.storage=64):b.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(x.boundary=16,x.storage=b.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",b),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(b){let y=b.target;y.removeEventListener("dispose",m),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:d}}function k_(){return zi===null&&(zi=new Rs(U_,16,16,Fs,en),zi.name="DFG_LUT",zi.minFilter=fn,zi.magFilter=fn,zi.wrapS=oi,zi.wrapT=oi,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var e1,t1,n1,i1,s1,r1,a1,o1,l1,c1,A1,h1,u1,f1,d1,p1,m1,g1,v1,b1,x1,y1,w1,_1,M1,S1,E1,T1,C1,R1,P1,B1,D1,L1,I1,F1,U1,k1,N1,O1,z1,G1,H1,V1,Q1,W1,X1,q1,Y1,j1,J1,K1,Z1,$1,ex,tx,nx,ix,sx,rx,ax,ox,lx,cx,Ax,hx,ux,fx,dx,px,mx,gx,vx,bx,xx,yx,wx,_x,Mx,Sx,Ex,Tx,Cx,Rx,Px,Bx,Dx,Lx,Ix,Fx,Ux,kx,Nx,Ox,zx,Gx,Hx,Vx,Qx,Wx,Xx,qx,Yx,jx,Jx,Kx,Zx,$x,ey,ty,ny,iy,sy,ry,ay,oy,ly,cy,Ay,hy,uy,fy,dy,py,my,gy,vy,by,xy,yy,wy,_y,My,Sy,Ey,Ty,Cy,Ry,Py,By,Dy,qe,Me,Gi,mA,Ly,O0,Oo,g0,Oy,zy,z0,G0,Gy,Hy,Vy,Us,ew,H0,V0,Q0,W0,X0,q0,y0,w0,_0,M0,S0,Vu,Qu,Wu,Gu,Aa,Vw,Qw,C0,Yw,gA,e_,n_,s_,a_,l_,h_,qu,Yu,b_,__,M_,S_,E_,k0,ko,Hu,B_,D_,ju,Ju,L_,Y0,U_,zi,vA,Wt=Ke(()=>{zu();zu();e1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t1=`#ifdef USE_ALPHAHASH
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
#endif`,n1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a1=`#ifdef USE_AOMAP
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
#endif`,o1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l1=`#ifdef USE_BATCHING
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
#endif`,c1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f1=`#ifdef USE_IRIDESCENCE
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
#endif`,d1=`#ifdef USE_BUMPMAP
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
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,x1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,w1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_1=`#define PI 3.141592653589793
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
} // validated`,M1=`vec3 transformedNormal = objectNormal;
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
#endif`,S1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R1="gl_FragColor = linearToOutputTexel( gl_FragColor );",P1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L1=`#ifdef USE_ENVMAP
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
#endif`,I1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F1=`#ifdef USE_ENVMAP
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
#endif`,U1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z1=`#ifdef USE_GRADIENTMAP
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
}`,G1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,W1=`#ifdef USE_ENVMAP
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
#endif`,X1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J1=`PhysicalMaterial material;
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
#endif`,K1=`uniform sampler2D dfgLUT;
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
}`,Z1=`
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
#endif`,$1=`#if defined( RE_IndirectDiffuse )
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
#endif`,ex=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cx=`#if defined( USE_POINTS_UV )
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
#endif`,Ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fx=`#if defined( USE_MORPHCOLORS )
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
#endif`,dx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`#ifdef USE_MORPHTARGETS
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
#endif`,mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wx=`#ifdef USE_NORMALMAP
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
#endif`,_x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nx=`float getShadowMask() {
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
}`,Ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ey=`uniform sampler2D t2D;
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
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ny=`uniform float backgroundBlurriness;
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`#include <common>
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
}`,ay=`#if DEPTH_PACKING == 3200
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
}`,oy=`#define DISTANCE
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
}`,ly=`#define DISTANCE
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
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ay=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`uniform float scale;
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
}`,uy=`uniform vec3 diffuse;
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
}`,fy=`#include <common>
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
}`,dy=`uniform vec3 diffuse;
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
}`,py=`#define LAMBERT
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
}`,my=`#define LAMBERT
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
}`,gy=`#define MATCAP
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
}`,vy=`#define MATCAP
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
}`,by=`#define NORMAL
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
}`,xy=`#define NORMAL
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
}`,yy=`#define PHONG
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
}`,wy=`#define PHONG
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
}`,_y=`#define STANDARD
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
}`,My=`#define STANDARD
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
}`,Sy=`#define TOON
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
}`,Ey=`#define TOON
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
}`,Ty=`uniform float size;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,Ry=`#include <common>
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
}`,Py=`uniform vec3 color;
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
}`,By=`uniform float rotation;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:e1,alphahash_pars_fragment:t1,alphamap_fragment:n1,alphamap_pars_fragment:i1,alphatest_fragment:s1,alphatest_pars_fragment:r1,aomap_fragment:a1,aomap_pars_fragment:o1,batching_pars_vertex:l1,batching_vertex:c1,begin_vertex:A1,beginnormal_vertex:h1,bsdfs:u1,iridescence_fragment:f1,bumpmap_pars_fragment:d1,clipping_planes_fragment:p1,clipping_planes_pars_fragment:m1,clipping_planes_pars_vertex:g1,clipping_planes_vertex:v1,color_fragment:b1,color_pars_fragment:x1,color_pars_vertex:y1,color_vertex:w1,common:_1,defaultnormal_vertex:M1,displacementmap_pars_vertex:S1,displacementmap_vertex:E1,emissivemap_fragment:T1,emissivemap_pars_fragment:C1,colorspace_fragment:R1,colorspace_pars_fragment:P1,envmap_fragment:B1,envmap_common_pars_fragment:D1,envmap_pars_fragment:L1,envmap_pars_vertex:I1,envmap_physical_pars_fragment:W1,envmap_vertex:F1,fog_vertex:U1,fog_pars_vertex:k1,fog_fragment:N1,fog_pars_fragment:O1,gradientmap_pars_fragment:z1,lightmap_pars_fragment:G1,lights_lambert_fragment:H1,lights_lambert_pars_fragment:V1,lights_pars_begin:Q1,lights_toon_fragment:X1,lights_toon_pars_fragment:q1,lights_phong_fragment:Y1,lights_phong_pars_fragment:j1,lights_physical_fragment:J1,lights_physical_pars_fragment:K1,lights_fragment_begin:Z1,lights_fragment_maps:$1,lights_fragment_end:ex,lightprobes_pars_fragment:tx,logdepthbuf_fragment:nx,logdepthbuf_pars_fragment:ix,logdepthbuf_pars_vertex:sx,logdepthbuf_vertex:rx,map_fragment:ax,map_pars_fragment:ox,map_particle_fragment:lx,map_particle_pars_fragment:cx,metalnessmap_fragment:Ax,metalnessmap_pars_fragment:hx,morphinstance_vertex:ux,morphcolor_vertex:fx,morphnormal_vertex:dx,morphtarget_pars_vertex:px,morphtarget_vertex:mx,normal_fragment_begin:gx,normal_fragment_maps:vx,normal_pars_fragment:bx,normal_pars_vertex:xx,normal_vertex:yx,normalmap_pars_fragment:wx,clearcoat_normal_fragment_begin:_x,clearcoat_normal_fragment_maps:Mx,clearcoat_pars_fragment:Sx,iridescence_pars_fragment:Ex,opaque_fragment:Tx,packing:Cx,premultiplied_alpha_fragment:Rx,project_vertex:Px,dithering_fragment:Bx,dithering_pars_fragment:Dx,roughnessmap_fragment:Lx,roughnessmap_pars_fragment:Ix,shadowmap_pars_fragment:Fx,shadowmap_pars_vertex:Ux,shadowmap_vertex:kx,shadowmask_pars_fragment:Nx,skinbase_vertex:Ox,skinning_pars_vertex:zx,skinning_vertex:Gx,skinnormal_vertex:Hx,specularmap_fragment:Vx,specularmap_pars_fragment:Qx,tonemapping_fragment:Wx,tonemapping_pars_fragment:Xx,transmission_fragment:qx,transmission_pars_fragment:Yx,uv_pars_fragment:jx,uv_pars_vertex:Jx,uv_vertex:Kx,worldpos_vertex:Zx,background_vert:$x,background_frag:ey,backgroundCube_vert:ty,backgroundCube_frag:ny,cube_vert:iy,cube_frag:sy,depth_vert:ry,depth_frag:ay,distance_vert:oy,distance_frag:ly,equirect_vert:cy,equirect_frag:Ay,linedashed_vert:hy,linedashed_frag:uy,meshbasic_vert:fy,meshbasic_frag:dy,meshlambert_vert:py,meshlambert_frag:my,meshmatcap_vert:gy,meshmatcap_frag:vy,meshnormal_vert:by,meshnormal_frag:xy,meshphong_vert:yy,meshphong_frag:wy,meshphysical_vert:_y,meshphysical_frag:My,meshtoon_vert:Sy,meshtoon_frag:Ey,points_vert:Ty,points_frag:Cy,shadow_vert:Ry,shadow_frag:Py,sprite_vert:By,sprite_frag:Dy},Me={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Gi={basic:{uniforms:Sn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Sn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Sn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Sn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Sn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Te(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Sn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Sn([Me.points,Me.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Sn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Sn([Me.common,Me.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Sn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Sn([Me.sprite,Me.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:Sn([Me.common,Me.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:Sn([Me.lights,Me.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Gi.physical={uniforms:Sn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};mA={r:0,b:0,g:0},Ly=new Ve,O0=new Qe;O0.set(-1,0,0,0,1,0,0,0,1);Oo=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new uo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ss(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$t,blending:rs});r.uniforms.tEquirect.value=t;let a=new We(s,r),o=t.minFilter;return t.minFilter===Fn&&(t.minFilter=fn),new sa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},g0=256,Oy=3,zy=20,z0=256,G0=16,Gy=3,Hy=new I,Vy=new Te,Us=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sa(1,10,null),this._boxMesh=new We(new ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Hy}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),A=this._getSourceTarget(!0);t>0&&(A.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,g=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,g===null&&(e.background=c.getClearColor(Vy));let m=new sa(i,s,A);return m.position.copy(o),m.update(c,e),c.autoClear=u,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=p,e.background=g,t>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=x0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=b0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(g0,Cu(e))}_fromTexture(e,t){e.mapping===cr||e.mapping===oa?this._setSize(e.image.length===0?g0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=v0(e,!1,!1),i=Math.log2(e)-Oy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=v0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===cr||e.mapping===oa?(this._cubemapMaterial===null&&(this._cubemapMaterial=x0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=b0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Qy(),this._integrationMaterial=Wy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/G0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Gy)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(z0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Xy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};ew={[Mo]:"LINEAR_TONE_MAPPING",[So]:"REINHARD_TONE_MAPPING",[Eo]:"CINEON_TONE_MAPPING",[To]:"ACES_FILMIC_TONE_MAPPING",[Ro]:"AGX_TONE_MAPPING",[lr]:"NEUTRAL_TONE_MAPPING",[Co]:"CUSTOM_TONE_MAPPING"};H0=new jt,V0=new is(1,1),Q0=new fo(1),W0=new ir,X0=new Ac,q0=new uo,y0=[],w0=[],_0=new Float32Array(16),M0=new Float32Array(9),S0=new Float32Array(4);Vu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=yw(t.type)}},Qu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gw(t.type)}},Wu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Gu=/(\w+)(\])?(\[|\.)?/g;Aa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Hw(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};Vw=37297,Qw=0;C0=new Qe;Yw={[Mo]:"Linear",[So]:"Reinhard",[Eo]:"Cineon",[To]:"ACESFilmic",[Ro]:"AgX",[lr]:"Neutral",[Co]:"Custom"};gA=new I;e_=/^[ \t]*#include +<([\w\d./]+)>/gm;n_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;s_={[ar]:"SHADOWMAP_TYPE_PCF",[ra]:"SHADOWMAP_TYPE_VSM"};a_={[oa]:"ENVMAP_MODE_REFRACTION"};l_={[_o]:"ENVMAP_BLENDING_MULTIPLY",[Kp]:"ENVMAP_BLENDING_MIX",[Zp]:"ENVMAP_BLENDING_ADD"};h_=0,qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Yu(e),t.set(e,i)),i}},Yu=class{constructor(e){this.id=h_++,this.code=e,this.usedTimes=0}};b_=0;__=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M_=`uniform sampler2D shadow_pass;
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
}`,S_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],E_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],k0=new Ve,ko=new I,Hu=new I;B_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D_=`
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

}`,ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Pt({vertexShader:B_,fragmentShader:D_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new kt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends Ii{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,A=null,u=null,h=null,f=null,p=null,g=typeof XRWebGLBinding<"u",m=new ju,d={},b=t.getContextAttributes(),y=null,x=null,S=[],E=[],v=new Ce,M=null,L=null,C=new Bn;C.viewport=new ot;let P=new Bn;P.viewport=new ot;let U=[C,P],O=new Ec,R=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let oe=S[J];return oe===void 0&&(oe=new Zr,S[J]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(J){let oe=S[J];return oe===void 0&&(oe=new Zr,S[J]=oe),oe.getGripSpace()},this.getHand=function(J){let oe=S[J];return oe===void 0&&(oe=new Zr,S[J]=oe),oe.getHandSpace()};function G(J){let oe=E.indexOf(J.inputSource);if(oe===-1)return;let ue=S[oe];ue!==void 0&&(ue.update(J.inputSource,J.frame,l||a),ue.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Q);for(let J=0;J<S.length;J++){let oe=E[J];oe!==null&&(E[J]=null,S[J].disconnect(oe))}R=null,H=null,m.reset();for(let J in d)delete d[J];if(e.setRenderTarget(y),f=null,h=null,u=null,s=null,x=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),L!==null){let J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Q),b.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Ee=null,ae=null;b.depth&&(ae=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=b.stencil?as:ts,Ee=b.stencil?Ar:Ei);let Fe={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Fe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new Vt(h.textureWidth,h.textureHeight,{format:zn,type:Mn,depthTexture:new is(h.textureWidth,h.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ue={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Vt(f.framebufferWidth,f.framebufferHeight,{format:zn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Re.setContext(s),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(J){for(let oe=0;oe<J.removed.length;oe++){let ue=J.removed[oe],Ee=E.indexOf(ue);Ee>=0&&(E[Ee]=null,S[Ee].disconnect(ue))}for(let oe=0;oe<J.added.length;oe++){let ue=J.added[oe],Ee=E.indexOf(ue);if(Ee===-1){for(let Fe=0;Fe<S.length;Fe++)if(Fe>=E.length){E.push(ue),Ee=Fe;break}else if(E[Fe]===null){E[Fe]=ue,Ee=Fe;break}if(Ee===-1)break}let ae=S[Ee];ae&&ae.connect(ue)}}function z(J,oe){oe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(oe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let oe=J.near,ue=J.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),O.near=P.near=C.near=oe,O.far=P.far=C.far=ue,(R!==O.near||H!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),R=O.near,H=O.far),O.layers.mask=J.layers.mask|6,C.layers.mask=O.layers.mask&-5,P.layers.mask=O.layers.mask&-3;let Ee=J.parent,ae=O.cameras;z(O,Ee);for(let Fe=0;Fe<ae.length;Fe++)z(ae[Fe],Ee);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),V(J,O,Ee)};function V(J,oe,ue){ue===null?J.matrix.copy(oe.matrixWorld):(J.matrix.copy(ue.matrixWorld),J.matrix.invert(),J.matrix.multiply(oe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(oe.projectionMatrix),J.projectionMatrixInverse.copy(oe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Jr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(J){c=J,h!==null&&(h.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(J){return d[J]};let Y=null;function re(J,oe){if(A=oe.getViewerPose(l||a),p=oe,A!==null){let ue=A.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Ee=!1;ue.length!==O.cameras.length&&(O.cameras.length=0,Ee=!0);for(let K=0;K<ue.length;K++){let $=ue[K],me=null;if(f!==null)me=f.getViewport($);else{let He=u.getViewSubImage(h,$);me=He.viewport,K===0&&(e.setRenderTargetTextures(x,He.colorTexture,He.depthStencilTexture),e.setRenderTarget(x))}let we=U[K];we===void 0&&(we=new Bn,we.layers.enable(K),we.viewport=new ot,U[K]=we),we.matrix.fromArray($.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray($.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(me.x,me.y,me.width,me.height),K===0&&(O.matrix.copy(we.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ee===!0&&O.cameras.push(we)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let K=u.getDepthInformation(ue[0]);K&&K.isValid&&K.texture&&m.init(K,s.renderState)}if(ae&&ae.includes("camera-access")&&g){e.state.unbindTexture(),u=i.getBinding();for(let K=0;K<ue.length;K++){let $=ue[K].camera;if($){let me=d[$];me||(me=new po,d[$]=me);let we=u.getCameraImage($);me.sourceTexture=we}}}}for(let ue=0;ue<S.length;ue++){let Ee=E[ue],ae=S[ue];Ee!==null&&ae!==void 0&&ae.update(Ee,oe,l||a)}Y&&Y(J,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),p=null}let Re=new N0;Re.setAnimationLoop(re),this.setAnimationLoop=function(J){Y=J},this.dispose=function(){}}},L_=new Ve,Y0=new Qe;Y0.set(-1,0,0,0,1,0,0,0,1);U_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;vA=class{constructor(e={}){let{canvas:t=c0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Mn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=f,m=new Set([kc,Uc,Fc]),d=new Set([Mn,Ei,la,Ar,Dc,Lc]),b=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,E=null,v=[],M=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,U=null,O=null,R=null,H=null;this._outputColorSpace=Mt;let G=0,F=0,Q=null,z=-1,V=null,Y=new ot,re=new ot,Re=null,J=new Te(0),oe=0,ue=t.width,Ee=t.height,ae=1,Fe=null,wt=null,K=new ot(0,0,ue,Ee),$=new ot(0,0,ue,Ee),me=!1,we=new Ps,He=new hc,it=!1,gt=!1,tt=new Ve,Oe=new I,vt=new ot,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function At(){return Q===null?ae:1}let N=i;function hn(_,k){return t.getContext(_,k)}let xt,ft,fe,Gt,ke,Ge,T,w,X,le,ie,de,xe,ee,te,ge,D,ne,Z,ve,he,pe,Ie;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:A,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",_e,!1),N===null){let k="webgl2";if(N=hn(k,_),N===null)throw hn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(_){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ze("WebGLRenderer: "+_.message),_}function Je(){xt=new Yy(N),xt.init(),he=new P_(N,xt),ft=new ky(N,xt,e,he),fe=new C_(N,xt),ft.reversedDepthBuffer&&h&&fe.buffers.depth.setReversed(!0),O=N.createFramebuffer(),R=N.createFramebuffer(),H=N.createFramebuffer(),Gt=new Ky(N),ke=new d_,Ge=new R_(N,xt,fe,ke,ft,he,Gt),T=new qy(C),w=new $b(N),pe=new Fy(N,w),X=new jy(N,w,Gt,pe),le=new $y(N,X,w,pe,Gt),ne=new Zy(N,ft,Ge),te=new Ny(ke),ie=new f_(C,T,xt,ft,pe,te),de=new I_(C,ke),xe=new m_,ee=new w_(xt),D=new Iy(C,T,fe,le,p,c),ge=new T_(C,le,ft),Ie=new F_(N,Gt,ft,fe),Z=new Uy(N,xt,Gt),ve=new Jy(N,xt,Gt),Gt.programs=ie.programs,C.capabilities=ft,C.extensions=xt,C.properties=ke,C.renderLists=xe,C.shadowMap=ge,C.state=fe,C.info=Gt}g!==Mn&&(L=new tw(g,t.width,t.height,o,s,r));let ce=new Ju(C,N);this.xr=ce,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let _=xt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=xt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(_){_!==void 0&&(ae=_,this.setSize(ue,Ee,!1))},this.getSize=function(_){return _.set(ue,Ee)},this.setSize=function(_,k,j=!0){if(ce.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=_,Ee=k,t.width=Math.floor(_*ae),t.height=Math.floor(k*ae),j===!0&&(t.style.width=_+"px",t.style.height=k+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,_,k)},this.getDrawingBufferSize=function(_){return _.set(ue*ae,Ee*ae).floor()},this.setDrawingBufferSize=function(_,k,j){ue=_,Ee=k,ae=j,t.width=Math.floor(_*j),t.height=Math.floor(k*j),this.setViewport(0,0,_,k)},this.setEffects=function(_){if(g===Mn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let k=0;k<_.length;k++)if(_[k].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(Y)},this.getViewport=function(_){return _.copy(K)},this.setViewport=function(_,k,j,W){_.isVector4?K.set(_.x,_.y,_.z,_.w):K.set(_,k,j,W),fe.viewport(Y.copy(K).multiplyScalar(At()).round())},this.getScissor=function(_){return _.copy($)},this.setScissor=function(_,k,j,W){_.isVector4?$.set(_.x,_.y,_.z,_.w):$.set(_,k,j,W),fe.scissor(re.copy($).multiplyScalar(At()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(_){fe.setScissorTest(me=_)},this.setOpaqueSort=function(_){Fe=_},this.setTransparentSort=function(_){wt=_},this.getClearColor=function(_){return _.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(_=!0,k=!0,j=!0){let W=0;if(_){let q=!1;if(Q!==null){let ye=Q.texture.format;q=m.has(ye)}if(q){let ye=Q.texture.type,Pe=d.has(ye),be=D.getClearColor(),Se=D.getClearAlpha(),Le=be.r,Xe=be.g,st=be.b;Pe?(b[0]=Le,b[1]=Xe,b[2]=st,b[3]=Se,N.clearBufferuiv(N.COLOR,0,b)):(y[0]=Le,y[1]=Xe,y[2]=st,y[3]=Se,N.clearBufferiv(N.COLOR,0,y))}else W|=N.COLOR_BUFFER_BIT}k&&(W|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),U=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),D.dispose(),xe.dispose(),ee.dispose(),Ge.dispose(),ke.dispose(),T.dispose(),le.dispose(),X.dispose(),pe.dispose(),Ie.dispose(),ie.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",kd),ce.removeEventListener("sessionend",Nd),Js.stop()};function Ue(_){_.preventDefault(),no("WebGLRenderer: Context Lost."),P=!0}function Ye(){no("WebGLRenderer: Context Restored."),P=!1;let _=Gt.autoReset,k=ge.enabled,j=ge.autoUpdate,W=ge.needsUpdate,q=ge.type;Je(),Gt.autoReset=_,ge.enabled=k,ge.autoUpdate=j,ge.needsUpdate=W,ge.type=q}function _e(_){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function _t(_){let k=_.target;k.removeEventListener("dispose",_t),an(k)}function an(_){ys(_),ke.remove(_)}function ys(_){let k=ke.get(_).programs;k!==void 0&&(k.forEach(function(j){ie.releaseProgram(j)}),_.isShaderMaterial&&ie.releaseShaderCache(_))}this.renderBufferDirect=function(_,k,j,W,q,ye){k===null&&(k=Et);let Pe=q.isMesh&&q.matrixWorld.determinantAffine()<0,be=Hv(_,k,j,W,q);fe.setMaterial(W,Pe);let Se=j.index,Le=1;if(W.wireframe===!0){if(Se=X.getWireframeAttribute(j),Se===void 0)return;Le=2}let Xe=j.drawRange,st=j.attributes.position,Be=Xe.start*Le,rt=(Xe.start+Xe.count)*Le;ye!==null&&(Be=Math.max(Be,ye.start*Le),rt=Math.min(rt,(ye.start+ye.count)*Le)),Se!==null?(Be=Math.max(Be,0),rt=Math.min(rt,Se.count)):st!=null&&(Be=Math.max(Be,0),rt=Math.min(rt,st.count));let qt=rt-Be;if(qt<0||qt===1/0)return;pe.setup(q,W,be,j,Se);let Rt,Ct=Z;if(Se!==null&&(Rt=w.get(Se),Ct=ve,Ct.setIndex(Rt)),q.isMesh)W.wireframe===!0?(fe.setLineWidth(W.wireframeLinewidth*At()),Ct.setMode(N.LINES)):Ct.setMode(N.TRIANGLES);else if(q.isLine){let xn=W.linewidth;xn===void 0&&(xn=1),fe.setLineWidth(xn*At()),q.isLineSegments?Ct.setMode(N.LINES):q.isLineLoop?Ct.setMode(N.LINE_LOOP):Ct.setMode(N.LINE_STRIP)}else q.isPoints?Ct.setMode(N.POINTS):q.isSprite&&Ct.setMode(N.TRIANGLES);if(q.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let xn=q._multiDrawStarts,De=q._multiDrawCounts,Rn=q._multiDrawCount,bt=Se?w.get(Se).bytesPerElement:1,Ks=ke.get(W).currentProgram.getUniforms();for(let yn=0;yn<Rn;yn++)Ks.setValue(N,"_gl_DrawID",yn),Ct.render(xn[yn]/bt,De[yn])}else if(q.isInstancedMesh)Ct.renderInstances(Be,qt,q.count);else if(j.isInstancedBufferGeometry){let xn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,De=Math.min(j.instanceCount,xn);Ct.renderInstances(Be,qt,De)}else Ct.render(Be,qt)};function Ud(_,k,j,W){U!==null&&_.isNodeMaterial&&U.setObject(W,_),it===!0&&te.setState(_,j,!1),_.transparent===!0&&_.side===Bt&&_.forceSinglePass===!1?(_.side=$t,_.needsUpdate=!0,Oa(_,k,W),_.side=Ni,_.needsUpdate=!0,Oa(_,k,W),_.side=Bt):Oa(_,k,W)}this.compile=function(_,k,j=null){j===null&&(j=_),U!==null&&U.renderStart(_,k,j),E=ee.get(j),E.init(k),M.push(E),j.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),_!==j&&_.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),gt=this.localClippingEnabled,it=te.init(this.clippingPlanes,gt),it===!0&&te.setGlobalState(this.clippingPlanes,k),U!==null&&ge.render(E.state.shadowsArray,j,k);let W=new Set;return _.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ye=q.material;if(ye)if(Array.isArray(ye))for(let Pe=0;Pe<ye.length;Pe++){let be=ye[Pe];Ud(be,j,k,q),W.add(be)}else Ud(ye,j,k,q),W.add(ye)}),E=M.pop(),U!==null&&U.renderEnd(),W},this.compileAsync=function(_,k,j=null){let W=this.compile(_,k,j);return new Promise(q=>{function ye(){if(W.forEach(function(Pe){let Se=ke.get(Pe).currentProgram;(Se===void 0||Se.isReady())&&W.delete(Pe)}),W.size===0){q(_);return}setTimeout(ye,10)}xt.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Ph=null;function zv(_){Ph&&Ph(_)}function kd(){Js.stop()}function Nd(){Js.start()}let Js=new N0;Js.setAnimationLoop(zv),typeof self<"u"&&Js.setContext(self),this.setAnimationLoop=function(_){Ph=_,ce.setAnimationLoop(_),_===null?Js.stop():Js.start()},ce.addEventListener("sessionstart",kd),ce.addEventListener("sessionend",Nd),this.render=function(_,k){if(k!==void 0&&k.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(_,k);let j=ce.enabled===!0&&ce.isPresenting===!0,W=L!==null&&(Q===null||j)&&L.begin(C,Q);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(k),k=ce.getCamera()),_.isScene===!0&&_.onBeforeRender(C,_,k,Q),E=ee.get(_,M.length),E.init(k),E.state.textureUnits=Ge.getTextureUnits(),M.push(E),tt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?He.setFromArrayCamera(k):we.setFromProjectionMatrix(tt,li,k.reversedDepth),gt=this.localClippingEnabled,it=te.init(this.clippingPlanes,gt),S=xe.get(_,v.length),S.init(),v.push(S),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Pe=C.xr.getDepthSensingMesh();Pe!==null&&Bh(Pe,k,-1/0,C.sortObjects)}Bh(_,k,0,C.sortObjects),S.finish(),U!==null&&U.updateLights(E.state.lightsArray),C.sortObjects===!0&&S.sort(Fe,wt),rn=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,rn&&D.addToRenderList(S,_),this.info.autoReset===!0&&this.info.reset(),it===!0&&te.beginShadows();let q=E.state.shadowsArray;if(ge.render(q,_,k),it===!0&&te.endShadows(),(W&&L.hasRenderPass())===!1){let Pe=S.opaque,be=S.transmissive;if(E.setupLights(),k.isArrayCamera){let Se=k.cameras;if(be.length>0)for(let Le=0,Xe=Se.length;Le<Xe;Le++){let st=Se[Le];zd(Pe,be,_,st)}rn&&D.render(_);for(let Le=0,Xe=Se.length;Le<Xe;Le++){let st=Se[Le];Od(S,_,st,st.viewport)}}else be.length>0&&zd(Pe,be,_,k),rn&&D.render(_),Od(S,_,k)}Q!==null&&F===0&&(Ge.updateMultisampleRenderTarget(Q),Ge.updateRenderTargetMipmap(Q)),W&&L.end(C),_.isScene===!0&&_.onAfterRender(C,_,k),pe.resetDefaultState(),z=-1,V=null,M.pop(),M.length>0?(E=M[M.length-1],Ge.setTextureUnits(E.state.textureUnits),it===!0&&te.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,U!==null&&U.renderEnd()};function Bh(_,k,j,W){if(_.visible===!1)return;if(_.layers.test(k.layers)){if(_.isGroup)j=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(k);else if(_.isLight)E.pushLight(_),_.castShadow&&E.pushShadow(_);else if(_.isSprite){let Pe=k.isArrayCamera?He:we;if(!_.frustumCulled||_.intersectsFrustum(Pe)){W&&vt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(tt);let be=le.update(_),Se=_.material;Se.visible&&S.push(_,be,Se,j,vt.z,null,k)}}else if(_.isMesh||_.isLine||_.isPoints){let Pe=k.isArrayCamera?He:we;if(!_.frustumCulled||_.intersectsFrustum(Pe)){let be=le.update(_),Se=_.material;if(W&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),vt.copy(_.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),vt.copy(be.boundingSphere.center)),vt.applyMatrix4(_.matrixWorld).applyMatrix4(tt)),Array.isArray(Se)){let Le=be.groups;for(let Xe=0,st=Le.length;Xe<st;Xe++){let Be=Le[Xe],rt=Se[Be.materialIndex];rt&&rt.visible&&S.push(_,be,rt,j,vt.z,Be,k)}}else Se.visible&&S.push(_,be,Se,j,vt.z,null,k)}}}let ye=_.children;for(let Pe=0,be=ye.length;Pe<be;Pe++)Bh(ye[Pe],k,j,W)}function Od(_,k,j,W){let{opaque:q,transmissive:ye,transparent:Pe}=_;E.setupLightsView(j),it===!0&&te.setGlobalState(C.clippingPlanes,j),W&&fe.viewport(Y.copy(W)),q.length>0&&yl(q,k,j),ye.length>0&&yl(ye,k,j),Pe.length>0&&yl(Pe,k,j),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function zd(_,k,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let Be=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new Vt(1,1,{generateMipmaps:!0,type:Be?en:Mn,minFilter:Fn,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let ye=E.state.transmissionRenderTarget[W.id],Pe=W.viewport||Y;ye.setSize(Pe.z*C.transmissionResolutionScale,Pe.w*C.transmissionResolutionScale);let be=C.getRenderTarget(),Se=C.getActiveCubeFace(),Le=C.getActiveMipmapLevel();C.setRenderTarget(ye),C.getClearColor(J),oe=C.getClearAlpha(),oe<1&&C.setClearColor(16777215,.5),C.clear(),rn&&D.render(j);let Xe=C.toneMapping;C.toneMapping=Oi;let st=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),it===!0&&te.setGlobalState(C.clippingPlanes,W),yl(_,j,W),Ge.updateMultisampleRenderTarget(ye),Ge.updateRenderTargetMipmap(ye),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let rt=0,qt=k.length;rt<qt;rt++){let Rt=k[rt],{object:Ct,geometry:xn,material:De,group:Rn}=Rt;if(De.side===Bt&&Ct.layers.test(W.layers)){let bt=De.side;De.side=$t,De.needsUpdate=!0,Gd(Ct,j,W,xn,De,Rn),De.side=bt,De.needsUpdate=!0,Be=!0}}Be===!0&&(Ge.updateMultisampleRenderTarget(ye),Ge.updateRenderTargetMipmap(ye))}C.setRenderTarget(be,Se,Le),C.setClearColor(J,oe),st!==void 0&&(W.viewport=st),C.toneMapping=Xe}function yl(_,k,j){let W=k.isScene===!0?k.overrideMaterial:null;for(let q=0,ye=_.length;q<ye;q++){let Pe=_[q],{object:be,geometry:Se,group:Le}=Pe,Xe=Pe.material;Xe.allowOverride===!0&&W!==null&&(Xe=W),be.layers.test(j.layers)&&Gd(be,k,j,Se,Xe,Le)}}function Gd(_,k,j,W,q,ye){U!==null&&q.isNodeMaterial&&U.setObject(_,q),_.onBeforeRender(C,k,j,W,q,ye),_.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),q.onBeforeRender(C,k,j,W,_,ye),q.transparent===!0&&q.side===Bt&&q.forceSinglePass===!1?(q.side=$t,q.needsUpdate=!0,C.renderBufferDirect(j,k,W,q,_,ye),q.side=Ni,q.needsUpdate=!0,C.renderBufferDirect(j,k,W,q,_,ye),q.side=Bt):C.renderBufferDirect(j,k,W,q,_,ye),_.onAfterRender(C,k,j,W,q,ye)}function Hd(_){let k=0;for(let j of _)j.texture!==null&&k++;return k}function Oa(_,k,j){k.isScene!==!0&&(k=Et);let W=ke.get(_),q=E.state.lights,ye=E.state.shadowsArray,Pe=q.state.version,be=ie.getParameters(_,q.state,ye,k,j,E.state.lightProbeGridArray),Se=ie.getProgramCacheKey(be),Le=W.programs;W.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;let Xe=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;W.envMap=T.get(_.envMap||W.environment,Xe),W.envMapRotation=W.environment!==null&&_.envMap===null?k.environmentRotation:_.envMapRotation,Le===void 0&&(_.addEventListener("dispose",_t),Le=new Map,W.programs=Le,W.programVariants=new Map);let st=Le.get(Se);if(st!==void 0){if(W.currentProgram===st&&W.lightsStateVersion===Pe)return Qd(_,be),st}else be.uniforms=ie.getUniforms(_),U!==null&&_.isNodeMaterial&&U.build(_,j,be),_.onBeforeCompile(be,C),st=ie.acquireProgram(be,Se),Le.set(Se,st),W.uniforms=be.uniforms;let Be=W.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Be.clippingPlanes=te.uniform),Qd(_,be),W.needsLights=Qv(_),W.lightsStateVersion=Pe,W.needsLights&&(Be.ambientLightColor.value=q.state.ambient,Be.lightProbe.value=q.state.probe,Be.sunLights.value=q.state.sun,Be.sunLightShadows.value=q.state.sunShadow,Be.directionalLights.value=q.state.directional,Be.directionalLightShadows.value=q.state.directionalShadow,Be.spotLights.value=q.state.spot,Be.spotLightShadows.value=q.state.spotShadow,Be.rectAreaLights.value=q.state.rectArea,Be.ltc_1.value=q.state.rectAreaLTC1,Be.ltc_2.value=q.state.rectAreaLTC2,Be.pointLights.value=q.state.point,Be.pointLightShadows.value=q.state.pointShadow,Be.hemisphereLights.value=q.state.hemi,Be.sunShadowMatrix.value=q.state.sunShadowMatrix,Be.sunShadowCascade.value=q.state.sunShadowCascade,Be.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Be.spotLightMatrix.value=q.state.spotLightMatrix,Be.spotLightMap.value=q.state.spotLightMap,Be.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Hd(E.state.lightProbeGridArray),W.currentProgram=st,W.uniformsList=null,st}function Gv(_,k,j,W,q){let ye=ke.get(_),Pe=ye.currentProgram.id+","+W+","+q,be=ye.programVariants.get(Pe);return be===void 0?(be=Oa(_,k,j),ye.programVariants.set(Pe,be)):(ye.currentProgram=be,ye.uniformsList=null,ye.outputColorSpace=W,ye.toneMapping=q),be}function Vd(_){if(_.uniformsList===null){let k=_.currentProgram.getUniforms();_.uniformsList=Aa.seqWithValue(k.seq,_.uniforms)}return _.uniformsList}function Qd(_,k){let j=ke.get(_);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function Hv(_,k,j,W,q){k.isScene!==!0&&(k=Et),Ge.resetTextureUnits();let ye=k.fog,Pe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,be=Q===null?C.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:nt.workingColorSpace,Se=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Le=T.get(W.envMap||Pe,Se),Xe=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,st=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Be=!!j.morphAttributes.position,rt=!!j.morphAttributes.normal,qt=!!j.morphAttributes.color,Rt=Oi;W.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Rt=C.toneMapping);let Ct=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,xn=Ct!==void 0?Ct.length:0,De=ke.get(W),Rn=E.state.lights;if(it===!0&&(gt===!0||_!==V)){let Ft=_===V&&W.id===z;te.setState(W,_,Ft)}let bt=!1,Ks=!1;W.version===De.__version?De.needsLights&&De.lightsStateVersion!==Rn.state.version||q.isBatchedMesh&&De.batching===!1||!q.isBatchedMesh&&De.batching===!0||q.isBatchedMesh&&De.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&De.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&De.instancing===!1||!q.isInstancedMesh&&De.instancing===!0||q.isSkinnedMesh&&De.skinning===!1||!q.isSkinnedMesh&&De.skinning===!0||q.isInstancedMesh&&De.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&De.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&De.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&De.instancingMorph===!1&&q.morphTexture!==null||De.envMap!==Le||W.fog===!0&&De.fog!==ye||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==te.numPlanes||De.numIntersection!==te.numIntersection)||De.vertexAlphas!==Xe||De.vertexTangents!==st||De.morphTargets!==Be||De.morphNormals!==rt||De.morphColors!==qt||De.morphTargetsCount!==xn||De.numLightProbeGrids!==Hd(E.state.lightProbeGridArray)?bt=!0:(De.outputColorSpace!==be||De.toneMapping!==Rt)&&(Ks=!0):(bt=!0,De.__version=W.version);let yn=De.currentProgram;(bt===!0||Ks===!0)&&(yn=Ks===!0?Gv(W,k,q,be,Rt):Oa(W,k,q),U&&W.isNodeMaterial&&U.onUpdateProgram(W,yn,De));let wl=!1,ws=!1,Zs=!1,ut=yn.getUniforms(),un=De.uniforms;if(fe.useProgram(yn.program)&&(wl=!0,ws=!0,Zs=!0),W.id!==z&&(z=W.id,ws=!0),wl||V!==_){fe.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),ut.setValue(N,"projectionMatrix",_.projectionMatrix),ut.setValue(N,"viewMatrix",_.matrixWorldInverse);let on=ut.map.cameraPosition;on!==void 0&&on.setValue(N,Oe.setFromMatrixPosition(_.matrixWorld)),ft.logarithmicDepthBuffer&&ut.setValue(N,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ut.setValue(N,"isOrthographic",_.isOrthographicCamera===!0),V!==_&&(V=_,ws=!0,Zs=!0)}if(De.needsLights&&(Rn.state.sunShadowMap.length>0&&ut.setValue(N,"sunShadowMap",Rn.state.sunShadowMap,Ge),Rn.state.directionalShadowMap.length>0&&ut.setValue(N,"directionalShadowMap",Rn.state.directionalShadowMap,Ge),Rn.state.spotShadowMap.length>0&&ut.setValue(N,"spotShadowMap",Rn.state.spotShadowMap,Ge),Rn.state.pointShadowMap.length>0&&ut.setValue(N,"pointShadowMap",Rn.state.pointShadowMap,Ge)),q.isSkinnedMesh){ut.setOptional(N,q,"bindMatrix"),ut.setOptional(N,q,"bindMatrixInverse");let Ft=q.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),ut.setValue(N,"boneTexture",Ft.boneTexture,Ge))}q.isBatchedMesh&&(ut.setOptional(N,q,"batchingTexture"),ut.setValue(N,"batchingTexture",q._matricesTexture,Ge),ut.setOptional(N,q,"batchingIdTexture"),ut.setValue(N,"batchingIdTexture",q._indirectTexture,Ge),ut.setOptional(N,q,"batchingColorTexture"),q._colorsTexture!==null&&ut.setValue(N,"batchingColorTexture",q._colorsTexture,Ge));let vi=j.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&ne.update(q,j,yn),(ws||De.receiveShadow!==q.receiveShadow)&&(De.receiveShadow=q.receiveShadow,ut.setValue(N,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(un.envMapIntensity.value=k.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=k_()),ws){if(ut.setValue(N,"toneMappingExposure",C.toneMappingExposure),De.needsLights&&Vv(un,Zs),ye&&W.fog===!0&&de.refreshFogUniforms(un,ye),de.refreshMaterialUniforms(un,W,ae,Ee,E.state.transmissionRenderTarget[_.id]),De.needsLights&&De.numLightProbeGrids>0){let Ft=x,on=0;for(let qi of E.state.lightProbeGridArray)qi.texture!==null&&(Ft.textures[on]=qi.texture,Ft.min[on]=qi.boundingBox.min,Ft.max[on]=qi.boundingBox.max,Ft.resolution[on]=qi.resolution,on++);for(let qi in Ft)Ft[qi].length=on;un.probesSH.value=Ft.textures,un.probesMin.value=Ft.min,un.probesMax.value=Ft.max,un.probesResolution.value=Ft.resolution}Aa.upload(N,Vd(De),un,Ge)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Aa.upload(N,Vd(De),un,Ge),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ut.setValue(N,"center",q.center),ut.setValue(N,"modelViewMatrix",q.modelViewMatrix),ut.setValue(N,"normalMatrix",q.normalMatrix),ut.setValue(N,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Ft=W.uniformsGroups;for(let on=0,qi=Ft.length;on<qi;on++){let Xd=Ft[on];Ie.update(Xd,yn),Ie.bind(Xd,yn)}}return yn}function Vv(_,k){_.ambientLightColor.needsUpdate=k,_.lightProbe.needsUpdate=k,_.sunLights.needsUpdate=k,_.sunLightShadows.needsUpdate=k,_.directionalLights.needsUpdate=k,_.directionalLightShadows.needsUpdate=k,_.pointLights.needsUpdate=k,_.pointLightShadows.needsUpdate=k,_.spotLights.needsUpdate=k,_.spotLightShadows.needsUpdate=k,_.rectAreaLights.needsUpdate=k,_.hemisphereLights.needsUpdate=k}function Qv(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(_,k,j){let W=ke.get(_);W.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ke.get(_.texture).__webglTexture=k,ke.get(_.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:j,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,k){let j=ke.get(_);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(_,k=0,j=0){Q=_,G=k,F=j;let W=null,q=!1,ye=!1;if(_){let be=ke.get(_);if(be.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(N.FRAMEBUFFER,be.__webglFramebuffer),Y.copy(_.viewport),re.copy(_.scissor),Re=_.scissorTest,fe.viewport(Y),fe.scissor(re),fe.setScissorTest(Re),z=-1;return}else if(be.__webglFramebuffer===void 0)Ge.setupRenderTarget(_);else if(be.__hasExternalTextures)Ge.rebindTextures(_,ke.get(_.texture).__webglTexture,ke.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Xe=_.depthTexture;if(be.__boundDepthTexture!==Xe){if(Xe!==null&&ke.has(Xe)&&(_.width!==Xe.image.width||_.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(_)}}let Se=_.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ye=!0);let Le=ke.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Le[k])?W=Le[k][j]:W=Le[k],q=!0):_.samples>0&&Ge.useMultisampledRTT(_)===!1?W=ke.get(_).__webglMultisampledFramebuffer:Array.isArray(Le)?W=Le[j]:W=Le,Y.copy(_.viewport),re.copy(_.scissor),Re=_.scissorTest}else Y.copy(K).multiplyScalar(ae).floor(),re.copy($).multiplyScalar(ae).floor(),Re=me;if(j!==0&&(W=O),fe.bindFramebuffer(N.FRAMEBUFFER,W)&&fe.drawBuffers(_,W),fe.viewport(Y),fe.scissor(re),fe.setScissorTest(Re),q){let be=ke.get(_.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,be.__webglTexture,j)}else if(ye){let be=k;for(let Se=0;Se<_.textures.length;Se++){let Le=ke.get(_.textures[Se]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Se,Le.__webglTexture,j,be)}}else if(_!==null&&j!==0){let be=ke.get(_.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,be.__webglTexture,j)}z=-1};function Wd(_){let k=ke.get(_);return(k.__readFormat!==_.format||k.__readType!==_.type)&&(k.__readFormat=_.format,k.__readType=_.type,k.__formatReadable=ft.textureFormatReadable(_.format),k.__typeReadable=ft.textureTypeReadable(_.type)),k}this.readRenderTargetPixels=function(_,k,j,W,q,ye,Pe,be=0){if(!(_&&_.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ke.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Pe!==void 0&&(Se=Se[Pe],Array.isArray(Se)&&(Se=Se[0])),Se){fe.bindFramebuffer(N.FRAMEBUFFER,Se);try{let Le=_.textures[be],Xe=Le.format,st=Le.type;_.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+be);let Be=Wd(Le);if(Be.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=_.width-W&&j>=0&&j<=_.height-q&&N.readPixels(k,j,W,q,he.convert(Xe),he.convert(st),ye)}finally{let Le=Q!==null?ke.get(Q).__webglFramebuffer:null;fe.bindFramebuffer(N.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(_,k,j,W,q,ye,Pe,be=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ke.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Pe!==void 0&&(Se=Se[Pe],Array.isArray(Se)&&(Se=Se[0])),Se)if(k>=0&&k<=_.width-W&&j>=0&&j<=_.height-q){fe.bindFramebuffer(N.FRAMEBUFFER,Se);let Le=_.textures[be],Xe=Le.format,st=Le.type;_.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+be);let Be=Wd(Le);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,rt),N.bufferData(N.PIXEL_PACK_BUFFER,ye.byteLength,N.STREAM_READ),N.readPixels(k,j,W,q,he.convert(Xe),he.convert(st),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let qt=Q!==null?ke.get(Q).__webglFramebuffer:null;fe.bindFramebuffer(N.FRAMEBUFFER,qt);let Rt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await h0(N,Rt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,rt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ye),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(rt),N.deleteSync(Rt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,k=null,j=0){let W=Math.pow(2,-j),q=Math.floor(_.image.width*W),ye=Math.floor(_.image.height*W),Pe=k!==null?k.x:0,be=k!==null?k.y:0;Ge.setTexture2D(_,0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,Pe,be,q,ye),fe.unbindTexture()},this.copyTextureToTexture=function(_,k,j=null,W=null,q=0,ye=0){let Pe,be,Se,Le,Xe,st,Be,rt,qt,Rt=_.isCompressedTexture?_.mipmaps[ye]:_.image;if(j!==null)Pe=j.max.x-j.min.x,be=j.max.y-j.min.y,Se=j.isBox3?j.max.z-j.min.z:1,Le=j.min.x,Xe=j.min.y,st=j.isBox3?j.min.z:0;else{let ut=Math.pow(2,-q);Pe=Math.floor(Rt.width*ut),be=Math.floor(Rt.height*ut),_.isDataArrayTexture?Se=Rt.depth:_.isData3DTexture?Se=Math.floor(Rt.depth*ut):Se=1,Le=0,Xe=0,st=0}W!==null?(Be=W.x,rt=W.y,qt=W.z):(Be=0,rt=0,qt=0);let Ct=he.convert(k.format),xn=he.convert(k.type),De;k.isData3DTexture?(Ge.setTexture3D(k,0),De=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ge.setTexture2DArray(k,0),De=N.TEXTURE_2D_ARRAY):(Ge.setTexture2D(k,0),De=N.TEXTURE_2D),fe.activeTexture(N.TEXTURE0),fe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),fe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),fe.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);let Rn=fe.getParameter(N.UNPACK_ROW_LENGTH),bt=fe.getParameter(N.UNPACK_IMAGE_HEIGHT),Ks=fe.getParameter(N.UNPACK_SKIP_PIXELS),yn=fe.getParameter(N.UNPACK_SKIP_ROWS),wl=fe.getParameter(N.UNPACK_SKIP_IMAGES);fe.pixelStorei(N.UNPACK_ROW_LENGTH,Rt.width),fe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Rt.height),fe.pixelStorei(N.UNPACK_SKIP_PIXELS,Le),fe.pixelStorei(N.UNPACK_SKIP_ROWS,Xe),fe.pixelStorei(N.UNPACK_SKIP_IMAGES,st);let ws=_.isDataArrayTexture||_.isData3DTexture,Zs=k.isDataArrayTexture||k.isData3DTexture;if(_.isDepthTexture){let ut=ke.get(_),un=ke.get(k),vi=ke.get(ut.__renderTarget),Ft=ke.get(un.__renderTarget);fe.bindFramebuffer(N.READ_FRAMEBUFFER,vi.__webglFramebuffer),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let on=0;on<Se;on++)ws&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.get(_).__webglTexture,q,st+on),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.get(k).__webglTexture,ye,qt+on)),N.blitFramebuffer(Le,Xe,Le+Pe,Xe+be,Be,rt,Be+Pe,rt+be,N.DEPTH_BUFFER_BIT,N.NEAREST);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(q!==0||_.isRenderTargetTexture||ke.has(_)){let ut=ke.get(_),un=ke.get(k);fe.bindFramebuffer(N.READ_FRAMEBUFFER,R),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,H);for(let vi=0;vi<Se;vi++)ws?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ut.__webglTexture,q,st+vi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ut.__webglTexture,q),Zs?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,un.__webglTexture,ye,qt+vi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,un.__webglTexture,ye),q!==0?N.blitFramebuffer(Le,Xe,Le+Pe,Xe+be,Be,rt,Be+Pe,rt+be,N.COLOR_BUFFER_BIT,N.NEAREST):Zs?N.copyTexSubImage3D(De,ye,Be,rt,qt+vi,Le,Xe,Pe,be):N.copyTexSubImage2D(De,ye,Be,rt,Le,Xe,Pe,be);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Zs?_.isDataTexture||_.isData3DTexture?N.texSubImage3D(De,ye,Be,rt,qt,Pe,be,Se,Ct,xn,Rt.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(De,ye,Be,rt,qt,Pe,be,Se,Ct,Rt.data):N.texSubImage3D(De,ye,Be,rt,qt,Pe,be,Se,Ct,xn,Rt):_.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ye,Be,rt,Pe,be,Ct,xn,Rt.data):_.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ye,Be,rt,Rt.width,Rt.height,Ct,Rt.data):N.texSubImage2D(N.TEXTURE_2D,ye,Be,rt,Pe,be,Ct,xn,Rt);fe.pixelStorei(N.UNPACK_ROW_LENGTH,Rn),fe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,bt),fe.pixelStorei(N.UNPACK_SKIP_PIXELS,Ks),fe.pixelStorei(N.UNPACK_SKIP_ROWS,yn),fe.pixelStorei(N.UNPACK_SKIP_IMAGES,wl),ye===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&N.generateMipmap(De),fe.unbindTexture()},this.initRenderTarget=function(_){ke.get(_).__webglFramebuffer===void 0&&Ge.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ge.setTextureCube(_,0):_.isData3DTexture?Ge.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ge.setTexture2DArray(_,0):Ge.setTexture2D(_,0),fe.unbindTexture()},this.resetState=function(){G=0,F=0,Q=null,fe.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}});var hi,Ku=Ke(()=>{hi={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR","clavL","fore2L","index1L","index2L","index3L","middle1L","middle2L","middle3L","ring1L","ring2L","ring3L","pinky1L","pinky2L","pinky3L","thumb1L","thumb2L","thumb3L","clavR","fore2R","index1R","index2R","index3R","middle1R","middle2R","middle3R","ring1R","ring2R","ring3R","pinky1R","pinky2R","pinky3R","thumb1R","thumb2R","thumb3R","beltL1","beltL2","beltL3","beltR1","beltR2","beltR3","bandL1","bandL2","bandL3","bandR1","bandR2","bandR3"],kinds:{M:{eye:[.0308,1.3825,.0897],r:.0137,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}},F:{eye:[.0319,1.3782,.097],r:.0153,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[-0,1.22,.00485],head:[-0,1.2798,.0323],armL:[.126,1.16,-.01],foreL:[.25563,.97487,-.01],handL:[.37608,.80285,-.01],armR:[-.126,1.16,-.01],foreR:[-.25563,.97487,-.01],handR:[-.37608,.80285,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.31826,.88542,-.01],index1L:[.41947,.73775,.02381],index2L:[.43568,.71459,.02522],index3L:[.44955,.69479,.02643],middle1L:[.42035,.73997,98e-5],middle2L:[.43901,.71334,.00131],middle3L:[.45401,.6919,.00157],ring1L:[.41724,.74372,-.02098],ring2L:[.43515,.71813,-.02192],ring3L:[.44928,.69796,-.02266],pinky1L:[.41072,.75011,-.03916],pinky2L:[.42645,.72766,-.04163],pinky3L:[.44003,.70826,-.04376],thumb1L:[.36709,.80004,.0167],thumb2L:[.36952,.77074,.02928],thumb3L:[.37197,.74156,.04169],clavR:[-.024,1.16,0],fore2R:[-.31826,.88542,-.01],index1R:[-.41947,.73775,.02381],index2R:[-.43568,.71459,.02522],index3R:[-.44955,.69479,.02643],middle1R:[-.42035,.73997,98e-5],middle2R:[-.43901,.71334,.00131],middle3R:[-.45401,.6919,.00157],ring1R:[-.41724,.74372,-.02098],ring2R:[-.43515,.71813,-.02192],ring3R:[-.44928,.69796,-.02266],pinky1R:[-.41072,.75011,-.03916],pinky2R:[-.42645,.72766,-.04163],pinky3R:[-.44003,.70826,-.04376],thumb1R:[-.36709,.80004,.0167],thumb2R:[-.36952,.77074,.02928],thumb3R:[-.37197,.74156,.04169],beltL1:[-0,1.2798,.0323],beltL2:[-0,1.2798,.0323],beltL3:[-0,1.2798,.0323],beltR1:[-0,1.2798,.0323],beltR2:[-0,1.2798,.0323],beltR3:[-0,1.2798,.0323],bandL1:[-0,1.2798,.0323],bandL2:[-0,1.2798,.0323],bandL3:[-0,1.2798,.0323],bandR1:[-0,1.2798,.0323],bandR2:[-0,1.2798,.0323],bandR3:[-0,1.2798,.0323]}},C:{bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.40411,.80338,-.006],fore2L:[.40411,.80338,-.006],index1L:[.40411,.80338,-.006],index2L:[.40411,.80338,-.006],index3L:[.40411,.80338,-.006],middle1L:[.40411,.80338,-.006],middle2L:[.40411,.80338,-.006],middle3L:[.40411,.80338,-.006],ring1L:[.40411,.80338,-.006],ring2L:[.40411,.80338,-.006],ring3L:[.40411,.80338,-.006],pinky1L:[.40411,.80338,-.006],pinky2L:[.40411,.80338,-.006],pinky3L:[.40411,.80338,-.006],thumb1L:[.40411,.80338,-.006],thumb2L:[.40411,.80338,-.006],thumb3L:[.40411,.80338,-.006],clavR:[-.40411,.80338,-.006],fore2R:[-.40411,.80338,-.006],index1R:[-.40411,.80338,-.006],index2R:[-.40411,.80338,-.006],index3R:[-.40411,.80338,-.006],middle1R:[-.40411,.80338,-.006],middle2R:[-.40411,.80338,-.006],middle3R:[-.40411,.80338,-.006],ring1R:[-.40411,.80338,-.006],ring2R:[-.40411,.80338,-.006],ring3R:[-.40411,.80338,-.006],pinky1R:[-.40411,.80338,-.006],pinky2R:[-.40411,.80338,-.006],pinky3R:[-.40411,.80338,-.006],thumb1R:[-.40411,.80338,-.006],thumb2R:[-.40411,.80338,-.006],thumb3R:[-.40411,.80338,-.006],beltL1:[0,1.3,0],beltL2:[0,1.3,0],beltL3:[0,1.3,0],beltR1:[0,1.3,0],beltR2:[0,1.3,0],beltR3:[0,1.3,0],bandL1:[0,1.3,0],bandL2:[0,1.3,0],bandL3:[0,1.3,0],bandR1:[0,1.3,0],bandR2:[0,1.3,0],bandR3:[0,1.3,0]}}},meshes:{kitM:{n:13574,t:27072,pos:0,nrm:81444,za:135740,si:162888,sw:217184,idx:271480},skinM:{n:5085,t:8423,pos:480096,nrm:510608,za:530948,si:541120,sw:561460,idx:581800,uv:632340},eyesM:{n:556,t:768,pos:691532,nrm:694868,za:697092,si:698204,sw:700428,idx:702652,uv:707260},browsM:{n:646,t:984,pos:711620,nrm:715496,za:718080,si:719372,sw:721956,idx:724540,uv:730444},hairM_parted:{n:757,t:1301,pos:736052,nrm:740596,za:743624,si:745140,sw:748168,idx:751196,uv:759004},bandM_parted:{n:280,t:480,pos:772308,nrm:773988,za:775108,si:775668,sw:776788,idx:777908},hairM_buzz:{n:466,t:830,pos:780788,nrm:783584,za:785448,si:786380,sw:788244,idx:790108,uv:795088},bandM_buzz:{n:280,t:480,pos:804448,nrm:806128,za:807248,si:807808,sw:808928,idx:810048},hairM_long:{n:3080,t:2906,pos:812928,nrm:831408,za:843728,si:849888,sw:862208,idx:874528,uv:891964},bandM_long:{n:280,t:480,pos:915676,nrm:917356,za:918476,si:919036,sw:920156,idx:921276},hairM_knot:{n:3153,t:2952,pos:924156,nrm:943076,za:955688,si:961996,sw:974608,idx:987220,uv:1004932},bandM_knot:{n:280,t:480,pos:1028796,nrm:1030476,za:1031596,si:1032156,sw:1033276,idx:1034396},hairM_spikes:{n:1218,t:2330,pos:1037276,nrm:1044584,za:1049456,si:1051892,sw:1056764,idx:1061636,uv:1075616},bandM_spikes:{n:280,t:480,pos:1091948,nrm:1093628,za:1094748,si:1095308,sw:1096428,idx:1097548},hairM_curls:{n:2200,t:4430,pos:1100428,nrm:1113628,za:1122428,si:1126828,sw:1135628,idx:1144428,uv:1171008},bandM_curls:{n:280,t:480,pos:1191324,nrm:1193004,za:1194124,si:1194684,sw:1195804,idx:1196924},beardM:{n:596,t:1034,pos:1199804,nrm:1203380,za:1205764,si:1206956,sw:1209340,idx:1211724,uv:1217928},lowM:{n:1528,t:2599,pos:1224252,nrm:1233420,za:1239532,si:1242588,sw:1248700,idx:1254812},tinyM:{n:584,t:900,pos:1270408,nrm:1273912,za:1276248,si:1277416,sw:1279752,idx:1282088},kitF:{n:13574,t:27072,pos:1287488,nrm:1368932,za:1423228,si:1450376,sw:1504672,idx:1558968},skinF:{n:5073,t:8447,pos:1767720,nrm:1798160,za:1818452,si:1828600,sw:1848892,idx:1869184,uv:1919868},eyesF:{n:556,t:768,pos:1978884,nrm:1982220,za:1984444,si:1985556,sw:1987780,idx:1990004,uv:1994612},browsF:{n:912,t:1480,pos:1998944,nrm:2004416,za:2008064,si:2009888,sw:2013536,idx:2017184,uv:2026064},hairF_buns:{n:3502,t:3284,pos:2032684,nrm:2053696,za:2067704,si:2074708,sw:2088716,idx:2102724,uv:2122428},bandF_buns:{n:280,t:480,pos:2147708,nrm:2149388,za:2150508,si:2151068,sw:2152188,idx:2153308},hairF_long:{n:3080,t:2906,pos:2156188,nrm:2174668,za:2186988,si:2193148,sw:2205468,idx:2217788,uv:2235224},bandF_long:{n:280,t:480,pos:2258940,nrm:2260620,za:2261740,si:2262300,sw:2263420,idx:2264540},hairF_buzz:{n:466,t:830,pos:2267420,nrm:2270216,za:2272080,si:2273012,sw:2274876,idx:2276740,uv:2281720},bandF_buzz:{n:280,t:480,pos:2291080,nrm:2292760,za:2293880,si:2294440,sw:2295560,idx:2296680},hairF_parted:{n:757,t:1301,pos:2299560,nrm:2304104,za:2307132,si:2308648,sw:2311676,idx:2314704,uv:2322512},bandF_parted:{n:280,t:480,pos:2335844,nrm:2337524,za:2338644,si:2339204,sw:2340324,idx:2341444},hairF_knot:{n:3153,t:2952,pos:2344324,nrm:2363244,za:2375856,si:2382164,sw:2394776,idx:2407388,uv:2425100},bandF_knot:{n:280,t:480,pos:2448964,nrm:2450644,za:2451764,si:2452324,sw:2453444,idx:2454564},hairF_spikes:{n:1218,t:2330,pos:2457444,nrm:2464752,za:2469624,si:2472060,sw:2476932,idx:2481804,uv:2495784},bandF_spikes:{n:280,t:480,pos:2512120,nrm:2513800,za:2514920,si:2515480,sw:2516600,idx:2517720},hairF_curls:{n:2221,t:4430,pos:2520600,nrm:2533928,za:2542812,si:2547256,sw:2556140,idx:2565024,uv:2591604},bandF_curls:{n:280,t:480,pos:2611988,nrm:2613668,za:2614788,si:2615348,sw:2616468,idx:2617588},lowF:{n:1524,t:2599,pos:2620468,nrm:2629612,za:2635708,si:2638756,sw:2644852,idx:2650948},tinyF:{n:578,t:900,pos:2666544,nrm:2670012,za:2672324,si:2673480,sw:2675792,idx:2678104},crowd:{n:322,t:617,pos:2915640,nrm:2917572,za:2918860,si:2919504,sw:2920792,idx:2922080}},tex:{skinM:[2683504,26438],skinF:[2709944,25190],nrmM:[2735136,50494],nrmF:[2785632,37482],eye:[2823116,2374],hair1:[2825492,10012],hn1:[2835504,29722],hair2:[2865228,12256],hn2:[2877484,38154]},lod:{kitM:{mid:[433912,6110],far:[470572,1587]},skinM:{mid:[652680,5183],far:[683780,1292]},eyesM:{mid:[709484,296],far:[711260,60]},browsM:{mid:[733028,414],far:[735512,90]},hairM_parted:{mid:[762032,1301],far:[769840,411]},hairM_buzz:{mid:[796952,830],far:[801932,419]},hairM_long:{mid:[904284,1493],far:[913244,405]},hairM_knot:{mid:[1017544,1465],far:[1026336,410]},hairM_spikes:{mid:[1080488,1490],far:[1089428,420]},hairM_curls:{mid:[1179808,1500],far:[1188808,419]},beardM:{mid:[1220312,499],far:[1223308,157]},kitF:{mid:[1721400,6122],far:[1758132,1598]},skinF:{mid:[1940160,5176],far:[1971216,1278]},eyesF:{mid:[1996836,292],far:[1998588,59]},browsF:{mid:[2029712,407],far:[2032156,88]},hairF_buns:{mid:[2136436,1463],far:[2145216,415]},hairF_long:{mid:[2247544,1493],far:[2256504,406]},hairF_buzz:{mid:[2283584,830],far:[2288564,419]},hairF_parted:{mid:[2325540,1301],far:[2333348,416]},hairF_knot:{mid:[2437712,1463],far:[2446492,412]},hairF_spikes:{mid:[2500656,1493],far:[2509616,417]},hairF_curls:{mid:[2600488,1497],far:[2609472,419]}},bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}}});function _A(n,e,t){yA.copy(e).negate(),Zu.crossVectors(yA,t).normalize();let i=G_.crossVectors(Zu,yA).normalize();return J0.makeBasis(Zu,yA,i),n.setFromRotationMatrix(J0)}function Z0(n="M"){return sf.map((e,t)=>{let i=new ta;return i.name=e,i.position.copy(ma[n].rest[t]),i})}function em(n,e,t="M"){let{rest:i,LEN:s}=ma[t];Ho.setFromEuler(wA.set(e[B.ppitch],e[B.pyaw],e[B.proll],"YXZ")),hs.setFromEuler(wA.set(e[B.cpitch],e[B.cyaw],e[B.croll],"YXZ")),$u.slerpQuaternions(Ho,hs,.5);let r=n[0];r.position.copy(i[0]).add(As.set(e[B.px],e[B.py],e[B.pz])),r.quaternion.copy(Ho);let a=n[1];a.position.copy(i[1]).sub(i[0]).applyQuaternion(Ho).add(r.position),a.quaternion.copy($u);let o=n[2];o.position.copy(i[2]).sub(i[1]).applyQuaternion($u).add(a.position),o.quaternion.copy(hs),ef.setFromEuler(wA.set(e[B.hpitch],e[B.hyaw],0,"YXZ"));let c=n[3];c.position.copy(i[3]).sub(i[2]).applyQuaternion(hs).add(o.position),c.quaternion.slerpQuaternions(hs,ef,.45);let l=n[4];l.position.copy(i[4]).sub(i[3]).applyQuaternion(c.quaternion).add(c.position),l.quaternion.copy(ef);for(let A=0;A<2;A++){let u=A?-1:1,h=A?B.R:B.L,f=A?"R":"L",p=A?pa.R:pa.L;ua.copy(i[p]).sub(i[0]).applyQuaternion(Ho).add(r.position),ks.set(e[h],e[h+1],e[h+2]),ui.subVectors(ks,ua);let g=ui.length(),m=(s.th+s.sh)*.9995;g>m&&(ui.multiplyScalar(m/g),ks.copy(ua).add(ui),g=m),ui.divideScalar(g);let d=u*e[h+6];us.set(Math.sin(d),0,Math.cos(d)).applyQuaternion(Xt.setFromAxisAngle(j0,e[B.pyaw]*.6)),us.addScaledVector(ui,-us.dot(ui)),us.lengthSq()<.02&&us.set(0,ui.z>0?1:-1,0).addScaledVector(ui,-ui.y*(ui.z>0?1:-1)),us.normalize();let b=(s.th*s.th+g*g-s.sh*s.sh)/(2*g),y=Math.sqrt(Math.max(0,s.th*s.th-b*b));MA.copy(ua).addScaledVector(ui,b).addScaledVector(us,y);let x=n[p],S=n[p+1],E=n[p+2],v=n[p+3];x.position.copy(ua),_A(x.quaternion,As.subVectors(MA,ua).normalize(),us),S.position.copy(MA),_A(S.quaternion,As.subVectors(ks,MA).normalize(),us),SA.setFromEuler(wA.set(e[h+3],u*e[h+4],u*e[h+5],"YXZ")),E.position.copy(ks),E.quaternion.copy(SA),v.position.copy(i[p+3]).sub(i[p+2]).applyQuaternion(SA).add(ks);let M=ks.y<.24&&e[h+3]>0?Math.min(e[h+3],.75)*pA.smoothstep(.26-ks.y,0,.08):0;v.quaternion.copy(SA).multiply(Xt.setFromAxisAngle(EA,-M));let L=A?B.AR:B.AL,C=A?pa.AR:pa.AL,P=n[C],U=n[C+1],O=n[C+2],R=af[f],H=n[R.clav],G=tm[f],F=Math.max(0,Math.max(e[L+1],Math.abs(e[L]))-1.1);if(H.position.copy(i[R.clav]).sub(i[2]).applyQuaternion(hs).add(o.position),H.quaternion.copy(hs).multiply(Xt.setFromAxisAngle(fs,u*Math.min(.32,F*.24))),P.position.copy(i[C]).sub(i[R.clav]).applyQuaternion(H.quaternion).add(H.position),En.setFromAxisAngle(fs,u*e[L+1]).multiply(Xt.setFromAxisAngle(EA,-e[L])).multiply(Xt.setFromAxisAngle(j0,-u*e[L+2])),da.copy(hs).multiply(En),P.quaternion.copy(da).multiply(G),As.set(0,-s.ua,0).applyQuaternion(da).add(P.position),U.position.copy(As),En.copy(da).multiply(Xt.setFromAxisAngle(EA,-e[L+3])),U.quaternion.copy(En).multiply(G),O.position.set(0,-s.fa,0).applyQuaternion(En).add(U.position),O.quaternion.copy(U.quaternion),e[B.hold]>.001){let Q=e[B.hold];Go.set(e[B.hx]+u*e[B.spread],e[B.hy],e[B.hz]).sub(P.position);let z=Go.length(),V=(s.ua+s.fa)*.995;z>V&&(Go.multiplyScalar(V/z),z=V);let Y=Go.clone().divideScalar(z),re=new Lt(u*.75,-.55,-.35).applyQuaternion(hs);re.addScaledVector(Y,-re.dot(Y)).normalize();let Re=(s.ua**2+z*z-s.fa**2)/(2*z),J=Math.sqrt(Math.max(0,s.ua**2-Re*Re)),oe=P.position.clone().addScaledVector(Y,Re).addScaledVector(re,J),ue=P.position.clone().add(Go),Ee=re.clone().negate(),ae=_A(new Zn,oe.clone().sub(P.position).normalize(),Ee).multiply(Xt.setFromAxisAngle(fs,-u*Ti)),Fe=_A(new Zn,ue.clone().sub(oe).normalize(),Ee).multiply(Xt.setFromAxisAngle(fs,-u*Ti));P.quaternion.slerp(ae,Q),As.set(u*Math.sin(Ti),-Math.cos(Ti),0).applyQuaternion(P.quaternion),U.position.copy(P.position).addScaledVector(As,s.ua),U.quaternion.slerp(Fe,Q),As.set(u*Math.sin(Ti),-Math.cos(Ti),0).applyQuaternion(U.quaternion),O.position.copy(U.position).addScaledVector(As,s.fa),O.quaternion.copy(U.quaternion)}}rf(n,t,e[B.hold])}function rf(n,e="M",t=0){let{rest:i}=ma[e];for(let s=0;s<2;s++){let r=s?-1:1,a=s?"R":"L",o=s?pa.AR:pa.AL,c=n[o+1],l=n[o+2],A=af[a];Xt.copy(c.quaternion).invert().multiply(l.quaternion);let u=tf[a],h=Xt.x*u.x+Xt.y*u.y+Xt.z*u.z;En.set(u.x*h,u.y*h,u.z*h,Xt.w),En.lengthSq()<1e-6?En.identity():En.normalize(),En.w<0&&En.set(-En.x,-En.y,-En.z,-En.w),da.identity().slerp(En,.62),n[A.fore2].position.copy(i[A.fore2]).sub(i[o+1]).applyQuaternion(c.quaternion).add(c.position),n[A.fore2].quaternion.copy(c.quaternion).multiply(da);let f=l.scale.x,p=K0.a*(1-t)+.12*t,g=K0.b*(1-t)+.16*t,m=.3,d=Math.min(1,Math.max(0,(p+g-.5)/2.4)),b=(y,x,S,E)=>{y.position.copy(i[x]).sub(i[E]).applyQuaternion(S.quaternion).multiplyScalar(f).add(S.position),y.scale.setScalar(f)};for(let y=0;y<4;y++){let x=A.f[y],S=n[x],E=n[x+1],v=n[x+2];b(S,x,l,o+2),S.quaternion.copy(l.quaternion).multiply(Xt.setFromAxisAngle(fs,-r*(p*(1+.05*y)))).multiply(Xt.setFromAxisAngle(EA,(y-1.5)*.03*d)),b(E,x+1,S,x),E.quaternion.copy(S.quaternion).multiply(Xt.setFromAxisAngle(fs,-r*g*1.08)),b(v,x+2,E,x+1),v.quaternion.copy(E.quaternion).multiply(Xt.setFromAxisAngle(fs,-r*g*.78))}{let y=A.thumb,x=n[y],S=n[y+1],E=n[y+2],v=Math.max(0,m-.25);b(x,y,l,o+2),x.quaternion.copy(l.quaternion).multiply(Xt.setFromAxisAngle(tf[a],r*fa.a*v)).multiply(Xt.setFromAxisAngle(fs,r*(fa.b+(fa.f-fa.b)*d))),b(S,y+1,x,y),S.quaternion.copy(x.quaternion).multiply(Xt.setFromAxisAngle(nf[a],r*(fa.c*v+.62*d))),b(E,y+2,S,y+1),E.quaternion.copy(S.quaternion).multiply(Xt.setFromAxisAngle(nf[a],r*(fa.e*v*.5+.55*d)))}}}var Lt,Zn,O_,B,It,sf,z_,sn,EA,j0,fs,Ti,ma,Vo,As,Go,G_,yA,Zu,Xt,En,da,wA,J0,Tn,$0,Ho,hs,$u,ef,ua,MA,ks,SA,ui,us,nT,iT,sT,rT,aT,oT,lT,cT,AT,hT,af,tm,tf,nf,K0,fa,pa,nm,uT,fT,of=Ke(()=>{Wt();Ku();Lt=I,Zn=Ln,O_=qn,B={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},It=.085,sf=hi.names,z_=["index","middle","ring","pinky"],sn=n=>sf.indexOf(n),EA=new Lt(1,0,0),j0=new Lt(0,1,0),fs=new Lt(0,0,1),Ti=35*Math.PI/180,ma={};for(let n in hi.kinds){let e=sf.map(t=>new Lt(...hi.kinds[n].bones[t]));ma[n]={rest:e,LEN:{th:e[sn("thighL")].distanceTo(e[sn("shinL")]),sh:e[sn("shinL")].distanceTo(e[sn("footL")]),ua:e[sn("armL")].distanceTo(e[sn("foreL")]),fa:e[sn("foreL")].distanceTo(e[sn("handL")])}}}Vo=n=>ma[n],As=new Lt,Go=new Lt,G_=new Lt,yA=new Lt,Zu=new Lt,Xt=new Zn,En=new Zn,da=new Zn,wA=new O_,J0=new Ve;Tn=()=>{let n=new Float32Array(B.N);return n[B.L]=.095,n[B.R]=-.095,n[B.L+1]=n[B.R+1]=It,n};$0=(n="M")=>ma[n].rest.map(e=>new Ve().makeTranslation(-e.x,-e.y,-e.z)),Ho=new Zn,hs=new Zn,$u=new Zn,ef=new Zn,ua=new Lt,MA=new Lt,ks=new Lt,SA=new Zn,ui=new Lt,us=new Lt;nT=new Lt,iT=new Lt,sT=new Lt,rT=new Lt,aT=new Lt,oT=new Lt,lT=new Lt,cT=new Lt,AT=new Zn,hT=new Zn,af={},tm={},tf={},nf={};for(let n of"LR"){let e=n==="L"?1:-1;af[n]={clav:sn("clav"+n),fore2:sn("fore2"+n),f:z_.map(t=>sn(t+"1"+n)),thumb:sn("thumb1"+n)},tm[n]=new Zn().setFromAxisAngle(fs,-e*Ti),nf[n]=new Lt(e*Math.cos(Ti),Math.sin(Ti),0),tf[n]=new Lt(e*Math.sin(Ti),-Math.cos(Ti),0)}K0={a:.62,b:.72},fa={a:.8,b:.55,f:.34,c:.55,d:.2,e:.9},pa={L:sn("thighL"),R:sn("thighR"),AL:sn("armL"),AR:sn("armR")},nm=sn("head"),uT=sn("handL"),fT=sn("handR")});function om(n){for(let[e,t]of Object.entries(hi.meshes)){let i=new pt,s=new Int16Array(n,t.pos,t.n*3),r=new Float32Array(t.n*3);for(let o=0;o<r.length;o++)r[o]=s[o]/2e4;i.setAttribute("position",new Ze(r,3)),i.setAttribute("normal",new On(new Yn(new Int8Array(n,t.nrm,t.n*4),4),3,0,!0)),i.setAttribute("za",new Ze(new Uint8Array(n,t.za,t.n*2),2)),i.setAttribute("skinIndex",new Ze(new Uint8Array(n,t.si,t.n*4),4)),i.setAttribute("skinWeight",new Ze(new Uint8Array(n,t.sw,t.n*4),4,!0)),t.uv!==void 0&&i.setAttribute("uv",new Ze(new Uint16Array(n,t.uv,t.n*2),2,!0)),i.setIndex(new Ze(new Uint16Array(n,t.idx,t.t*3),1)),i.boundingSphere=new In(new I(0,.8,0),2.2),ds[e]=i;let a=hi.lod[e];if(a)for(let o in a)am[e+o]=new Ze(new Uint16Array(n,a[o][0],a[o][1]*3),1)}return im=Promise.all(Object.entries(hi.tex).map(([e,[t,i]])=>{let s=ur[e]=new jt,r=new Image;return s.flipY=!1,s.anisotropy=4,s.wrapS=s.wrapT=Dn,/^(nrm|hn)/.test(e)||(s.colorSpace=Mt),s.minFilter=Fn,new Promise(a=>{r.onload=()=>{s.image=r,s.needsUpdate=!0,a()},r.onerror=()=>a(),r.src=URL.createObjectURL(new Blob([new Uint8Array(n,t,i)],{type:"image/webp"}))})})),im}function Y_(n,e,t,i){let s=hi.kinds[n],[r,a,o]=s.eye,c=cm[n],l=t[i],A=t[i+1],u=t[i+2],h=Af(l),f=l<0?-1:1,p=Un(-.03,.03,u-o+.06),g=l,m=A,d=u,b=Un(a-.16,a-.1,A);if(e.jaw){let y=b*Un(a-.02,a-.075,A)*Un(a-.135,a-.1,A);g+=f*y*e.jaw*.01*Un(0,.03,h)}if(e.wide&&(g+=l*b*e.wide*.07),e.chin){let y=$n(A-(a-.112),.026)*$n(l,.034)*Un(o-.06,o-.01,u);m-=y*e.chin*.008,d+=y*e.chin*.004}if(e.nose){let y=$n(A-(a+c.ny),.018)*$n(l,.02)*Un(o+.004,o+.018,u);g+=l*y*e.nose*.38,d+=y*e.nose*.004}if(e.tip){let y=$n(A-(a+c.ny+.004),.012)*$n(l,.013)*Un(o+.01,o+.024,u);m+=y*e.tip*.005}if(e.lips){let y=A-(a+c.my),x=$n(y,.012)*$n(l,.026)*Un(o-.01,o+.005,u);d+=x*e.lips*.004,m+=y*x*e.lips*.35}if(e.cheek){let y=$n(A-(a-.03),.026)*$n(h-.045,.022)*Un(o-.05,o-.01,u);g+=f*y*e.cheek*.005,d+=y*e.cheek*.004}if(e.eye){let y=h-r,x=A-a,S=Wo(y,x),E=$n(S,.026)*Un(o-.03,o,u);g+=f*y*E*e.eye*.26,m+=x*E*e.eye*.3}t[i]=g,t[i+1]=m,t[i+2]=d}function TA(n,e,t){let i=n+JSON.stringify(t||0);if(cf[i])return cf[i];let s=ds[n].clone(),r=s.attributes.position=new Ze(new Float32Array(ds[n].attributes.position.array),3),a=r.array,o=r.count;if(t)for(let c=0;c<o;c++)Y_(e,t,a,c*3);if(n.startsWith("skin")||n.startsWith("brows")){let c=hi.kinds[e],[l,A,u]=c.eye,h=c.r,f=cm[e],p=new Float32Array(o*3),g=new Float32Array(o*3),m=.5,d=-.42;for(let b=0;b<o;b++){let y=b*3,x=a[y],S=a[y+1],E=a[y+2];if(S<A-.13||n[0]==="b"&&S>A+(e==="M"?.011:.0175))continue;let v=x<0?-1:1,M=Af(x),L=(M-l)/h,C=S-A,P=E-u,U=Wo(C,P),O=Wo(M-l,C,P)/h;if(O<1.7&&P>-.2*h&&Af(L)<1.25){let G=Q_(C,P),F=lm(0,1-L*L*.62),Q=m*F+.02,z=G>d*F-.02?1-Un(Q+.05,Q+.62,G):0,V=G>Q-.4?1:0,Y=G-z*V*(Q-d*F)*Un(1.7,1.25,O);z*V>0&&(p[y+1]=U*X_(Y)-C,p[y+2]=U*W_(Y)-P+z*.0012)}let R=$n(Wo(M-f.mx-.003,(S-A-f.my)*1.1),.017)*Un(u-.035,u-.005,E);g[y]=v*R*.0062,g[y+1]=R*.0075,g[y+2]=-R*.0028;let H=$n(Wo(M-.04,S-A+.04),.022)*Un(u-.05,u-.01,E);g[y+1]+=H*.003,g[y+2]+=H*.0022}s.setAttribute("dB",new Ze(p,3)),s.setAttribute("dS",new Ze(g,3))}return cf[i]=s}function Qo(n,e,t,i,s,r){let a=new Jt({roughness:.6,metalness:0,envMapIntensity:.85,...t});return a.userData.u=n,a.onBeforeCompile=o=>{Object.assign(o.uniforms,n),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 za; ${sm} uniform float blink,smile,brow; uniform float eyeY; ${e==="skin"||e==="brow"?"attribute vec3 dB,dS;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest=position;vRestN=normal;vZA=vec2(za.x,za.y/255.);if(za.x>3.5&&za.x<4.5)transformed.y=min(transformed.y,.090);${i}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
${sm} uniform float eyeY; uniform vec3 cSkin,cA,cB,cShorts,cSock,cBoot,cSole,cBand,cHair,cIris,cGlove,rimC,arm0,hand0; uniform float rimP,glow,gloved,sleeves,bootK,armX,cuff; uniform vec2 look; uniform sampler2D kit; float gRough;
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}`).replace("#include <map_fragment>",t.map?e==="eye"?"vec4 tx0=texture2D(map,vMapUv-vec2(look.x,-look.y)*7.);":"vec4 tx0=texture2D(map,vMapUv);":"").replace("#include <color_fragment>",s).replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+j_).replace("#include <opaque_fragment>",`outgoingLight+=glow*diffuseColor.rgb;
#include <opaque_fragment>
 gl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(2.5));`)},a.customProgramCacheKey=()=>"hero-"+e+(t.map?1:0),a}function t2(n){let t=n.tex||1,i=document.createElement("canvas");i.width=512*2*t,i.height=512*t;let s=i.getContext("2d");s.scale(t,t);for(let a=0;a<2;a++){if(s.save(),s.beginPath(),s.rect(a*512,0,512,512),s.clip(),s.translate(a*512,0),s.fillStyle=n.a,s.fillRect(0,0,512,512),s.fillStyle=n.b,n.style==="stripes")for(let A=-2;A<=2;A++)s.fillRect(512/2+A*84-20,0,40,512);if(n.style==="hoops")for(let A=0;A<5;A++)s.fillRect(0,70+A*104,512,46);if(n.style==="sash"&&(s.save(),s.translate(512/2,512/2),s.rotate(a?.72:-.72),s.fillRect(-512,-42,512*2,84),s.restore()),n.style==="half"&&s.fillRect(a?0:512/2,0,512/2,512),n.style==="chev"&&(s.lineWidth=40,s.strokeStyle=n.b,s.beginPath(),s.moveTo(60,130),s.lineTo(512/2,250),s.lineTo(452,130),s.stroke()),n.style==="bolt"){s.globalAlpha=.9,s.beginPath();for(let[A,u]of[[330,0],[180,250],[260,250],[190,512],[380,200],[290,200],[400,0]])s.lineTo(a?512-A:A,u);s.fill(),s.globalAlpha=1}if(n.style==="fade"){let A=s.createLinearGradient(0,150,0,512);A.addColorStop(0,n.a),A.addColorStop(1,n.b),s.fillStyle=A,s.fillRect(0,0,512,512)}let o=String(n.number),c=n.ink||"#fff",l=n.outline||"rgba(0,0,0,.55)";s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",a?(s.font="400 232px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=20,s.strokeStyle=l,s.strokeText(o,512/2,262),s.fillStyle=c,s.fillText(o,512/2,262),n.name&&(s.font="400 48px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=9,s.strokeText(n.name.toUpperCase().slice(0,9),512/2,112),s.fillText(n.name.toUpperCase().slice(0,9),512/2,112))):(s.font="400 84px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=12,s.strokeStyle=l,s.strokeText(o,512/2,235),s.fillStyle=c,s.fillText(o,512/2,235),s.save(),s.translate(338,150),s.fillStyle=c,s.beginPath(),s.moveTo(-24,-26),s.lineTo(24,-26),s.lineTo(24,6),s.quadraticCurveTo(20,26,0,34),s.quadraticCurveTo(-20,26,-24,6),s.fill(),s.fillStyle=n.a,s.font="400 38px Lilita One, Lilita, Arial Black",s.fillText("K",0,2),s.restore()),s.restore()}let r=new jn(i);return r.colorSpace=Mt,r.anisotropy=4,r.addEventListener("dispose",()=>{i.width=i.height=1}),r}function i2(n){if(n.kind)return n;let e=n.girl?"F":"M",t=n2((n.name||"")+(n.head||"")+n.skin+n.hairColor+(n.name?"":n.number||"")),i={},[s,r]=(n.head||(e==="F"?["zuri","ruby","lina"]:["kian","mika","kofi","max"])[t%(e==="F"?3:4)]).split("+"),a=rm[s]||{};if(r){let[A,u]=r.split("*"),h=rm[A]||{},f=+u||.5;for(let p of new Set([...Object.keys(a),...Object.keys(h)]))i[p]=(a[p]||0)*(1-f)+(h[p]||0)*f}else i={...a};let o=n.hairX||n.hair==="none"?n.hairX||"none":e==="F"?{short:"parted",side:"long",mop:"long",tail:"knot",puffs:"buns",curly:"curls",flat:"buzz"}[n.hair]||"long":{short:n.head==="kian"&&/e3ae85/i.test(n.skin)?"spikes":["parted","buzz","parted","curls","spikes","long"][t%6],side:"parted",mop:["long","curls"][t%2],tail:"knot",puffs:"curls",curly:"curls",flat:"buzz"}[n.hair]||"parted",c=new Te(n.skin||"#d69c7c"),l=Math.max(c.r,c.g,c.b);return l>.56&&c.multiplyScalar(.56/l+(1-.56/l)*.25),{...n,skin:c,kind:e,hair:o,face:Object.keys(i).length?i:null,beard:n.beard??(e==="M"&&!!n.name&&!n.hero&&t%7===3),headS:1.08}}var ds,am,ur,im,lf,H_,V_,Af,Q_,W_,X_,lm,q_,Wo,Un,$n,cf,cm,sm,j_,J_,K_,Z_,$_,e2,rm,n2,s2,CA,Am=Ke(()=>{Wt();Ku();of();ds={},am={},ur={},im=Promise.resolve(),lf=n=>hi.names.indexOf(n);H_=(n,e,t)=>{let i=am[e+t];if(!i)return n;let s="_"+t;if(n[s])return n[s];let r=new pt;for(let a in n.attributes)r.setAttribute(a,n.attributes[a]);return r.setIndex(i),r.boundingSphere=n.boundingSphere,n[s]=r},{exp:V_,abs:Af,atan2:Q_,cos:W_,sin:X_,max:lm,min:q_,hypot:Wo}=Math,Un=(n,e,t)=>(t=q_(1,lm(0,(t-n)/(e-n))),t*t*(3-2*t)),$n=(n,e)=>V_(-n*n/(e*e)),cf={},cm={M:{my:-.0735,mx:.0215,ny:-.04},F:{my:-.069,mx:.0195,ny:-.037}};sm="varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;",j_="float aoV=vZA.y; reflectedLight.indirectDiffuse*=aoV; reflectedLight.indirectSpecular*=aoV*aoV; reflectedLight.directDiffuse*=mix(1.,aoV,.55); float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.)*saturate(normal.y*.5+.6); reflectedLight.indirectSpecular+=rimC*rim*rimP*aoV*(.30+.70*diffuseColor.rgb);";J_=`gRough=.52; vec3 k0=tx0.rgb/.337; diffuseColor.rgb=cSkin*mix(vec3(dot(k0,vec3(.3,.5,.2))),k0,.75); float ax=abs(vRest.x);
 if(ax>armX-.02&&vRest.y<1.2){ float al=dot(vec3(ax,vRest.y,vRest.z)-hand0,vec3(.5736,-.8192,0.)); if(sleeves>.5&&al<-.012){diffuseColor.rgb=al>-.035?cB:cA;gRough=.74;}
  if(gloved>.5&&al>-.030){ vec3 c=mix(cGlove,cB,smoothstep(.0,.0015,.007-abs(al+.012))); c=mix(c,cA,smoothstep(.001,.0,length(vec2(al-.052,vRest.z-hand0.z))-.016)); diffuseColor.rgb=c; gRough=.62; } }`,K_=`#define sst smoothstep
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
 if(!gl_FrontFacing) c*=.6; diffuseColor.rgb=c;`,Z_="gRough=.46; vec3 g=tx0.rgb/.216; diffuseColor.rgb=cHair*mix(vec3(1.),g,.9)+cHair*.12;",$_="gRough=.6; vec3 g=tx0.rgb/.216; float up=smoothstep(eyeY+.0165,eyeY+.0185,vRest.y); diffuseColor.rgb=mix(vec3(.018,.012,.011),cHair*mix(vec3(1.),g,.9)*.8+cHair*.05,up);",e2="gRough=.12; vec3 e=tx0.rgb; float s0=max(e.r,max(e.g,e.b))-min(e.r,min(e.g,e.b)); float l0=dot(e,vec3(.3,.5,.2)); float ir=(1.-smoothstep(.12,.24,l0)); vec3 col=cIris*(l0*13.+.10); vec3 pu=vec3(.012); diffuseColor.rgb=mix(e*vec3(1.75,2.05,2.1),mix(pu,col,smoothstep(.010,.035,s0)),ir);";rm={kian:{jaw:-.3,eye:.3,chin:-.2},mika:{wide:.3,eye:.1,nose:-.2,chin:-.4},kofi:{nose:.7,lips:.7,jaw:.3,eye:.2},max:{jaw:.9,wide:.4,chin:.5,nose:.4},zuri:{eye:.6,lips:.7,nose:.5,cheek:.3},ruby:{eye:.5,nose:-.4,tip:.7,cheek:.5},lina:{eye:.4,wide:.2,nose:-.2,lips:.2}},n2=n=>{let e=7;for(let t of String(n))e=(e*31+t.charCodeAt(0))%9973;return e};s2={parted:1,buzz:1,spikes:1,curls:1,long:2,buns:2,knot:2},CA=class{constructor(e){this.look=e;let t=i2(e),i=this.kind=t.kind,s=Vo(i),r=(d,b)=>({value:new Te(d||b)}),a=t.hair,o=t.face,c=this.u={cSkin:r(t.skin,"#d69c7c"),cA:r(t.a,"#ffffff"),cB:r(t.b,"#dddddd"),cShorts:r(t.shorts,"#ffffff"),cSock:r(t.socks,"#ffffff"),cBoot:r(t.boots,"#f4f7fb"),cSole:r(t.sole,"#f4f7fb"),cBand:r(t.band,"#ffffff"),cHair:r(t.hairColor,"#2a1a12"),cIris:r(t.iris,"#5b3a1e"),cGlove:r(t.gloves,"#ffffff"),gloved:{value:t.gloves?1:0},sleeves:{value:t.sleeves?1:0},bootK:{value:t.bootKind??-1},armX:{value:s.rest[lf("armL")].x},cuff:{value:i==="M"?.118:.103},arm0:{value:s.rest[lf("armL")]},hand0:{value:s.rest[lf("handL")]},eyeY:{value:hi.kinds[i].eye[1]-(i==="M"?.0065:0)},rimC:r("#9cc8ff"),rimP:{value:.55},glow:{value:0},kit:{value:t2(t)},blink:{value:0},smile:{value:.15},brow:{value:0},look:{value:new Ce}};this.bones=Z0(i),this.group=new Ht,this.tilt=new Ht,this.group.add(this.tilt),this.skel=new co(this.bones,$0(i));for(let d of this.bones)this.tilt.add(d);let l=Qo(c,"skin",{map:ur["skin"+i],normalMap:ur["nrm"+i],normalScale:new Ce(.9,.9)},"transformed+=dB*blink+dS*smile;",J_),A=Qo(c,"cloth",{},"",K_),u=d=>Qo(c,"hair",{map:ur["hair"+d],normalMap:ur["hn"+d],side:d===2?Bt:Ni},"",Z_),h=Qo(c,"brow",{map:ur.hair1},"transformed+=dB*blink;transformed.y+=brow*.006*(1.-smoothstep(.0,.05,abs(position.x)))-brow*.002+smile*.0012*step(eyeY+.017,position.y);",$_),f=Qo(c,"eye",{map:ur.eye},"",e2);this.mats=[l,A,h,f],this.parts=[];let p=(d,b,y,x)=>{let S=new lo(b,y);return S.bind(this.skel,new Ve),S.frustumCulled=!1,S.castShadow=!!x,S.receiveShadow=!x,this.tilt.add(S),x||this.parts.push([S,b,d]),S};if(this.body=p("skin"+i,TA("skin"+i,i,o),l),this.eyes=p("eyes"+i,TA("eyes"+i,i,o),f),this.brows=p("brows"+i,TA("brows"+i,i,o),h),p("kit"+i,ds["kit"+i],A),a!=="none"){let d=u(s2[a]),b=`hair${i}_${a}`;this.mats.push(d),this.hair=p(b,ds[b],d)}if(t.beard){let d=u(1);this.mats.push(d),p("beardM",TA("beardM",i,o),d)}t.band&&p("",ds[`band${i}_${a}`]||ds[`band${i}_buzz`],A);let g=new Ut({colorWrite:!1,depthWrite:!1});this.shadow=p("",ds["low"+i],g,!0),this.mats.push(g),this.mat=l;let m=l.dispose.bind(l);l.dispose=()=>{m();for(let d of this.mats)d!==l&&d.dispose()},this.headS=t.headS||1,this.pose=Tn(),this.group.scale.setScalar(t.scale||1),this.nextBlink=1+Math.random()*3,this.lv=2}detail(e){let t=e===0?0:e?2:1;if(t===this.lv)return;this.lv=t;let i=["far","mid",""][t];for(let[s,r,a]of this.parts)s.geometry=i&&a&&!/^hair/.test(a)?H_(r,a,i):r;this.brows.visible=t>0,this.shadow.geometry=ds[(t?"low":"tiny")+this.kind]}set(e,t,i,s){this.pose=e,this.group.position.set(t,0,i),this.group.rotation.y=s,this.tilt.position.y=e[B.ry],this.tilt.rotation.set(e[B.rpitch],0,e[B.rroll]),this.bones[7].scale.setScalar(1),this.bones[10].scale.setScalar(1),em(this.bones,e,this.kind),this.bones[nm].scale.setScalar(this.headS)}face(e,t){this.nextBlink-=t;let i=this.u;this.nextBlink<0&&(i.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI),this.nextBlink<-.16&&(this.nextBlink=1.5+Math.random()*4,i.blink.value=0))}}});var hf=Ke(()=>{Am()});function o2(n,e,t){let i=e+t;if(uf[i])return uf[i];let s=e==="w"?1024:512,r=e==="w"?448:704,a=document.createElement("canvas");a.width=s,a.height=r;let o=a.getContext("2d"),c=o.createLinearGradient(0,0,s*.6,r);c.addColorStop(0,"#0a1746"),c.addColorStop(1,"#1f5ad8"),o.fillStyle=c,o.fillRect(0,0,s,r);for(let[g,m,d]of[[-.05,.16,"#3f9bff"],[.17,.07,"#ffffff"],[.28,.1,"#e0283c"]]){o.fillStyle=d,o.globalAlpha=.9,o.beginPath();let b=(e==="w"?.02:.25)*s+g*r;o.moveTo(b,r),o.lineTo(b+m*r,r),o.lineTo(b+m*r+r*.55,0),o.lineTo(b+r*.55,0),o.fill()}o.globalAlpha=1;let{i:l}=n,A=e==="w"?r*.97:r*.7,u=A*l.width/l.height;o.save(),o.shadowColor="#000a",o.shadowBlur=18,o.drawImage(l,e==="w"?-u*.06:(s-u)/2,e==="w"?r-A:r*.845-A,u,A),o.restore();let h=(g,m,d,b,y,x,S="center")=>{o.font=`400 ${b}px "Lilita One",Nunito,"Arial Black",sans-serif`,o.textAlign=S,o.textBaseline="middle",o.lineJoin="round",o.lineWidth=b*.18,o.strokeStyle="#081238",o.strokeText(g,m,d,y),o.fillStyle=x,o.fillText(g,m,d,y)},f=dm[t%dm.length];if(e==="w"){let g=u*.9,m=s-g-26,d=f.split(" "),b=[d.slice(0,Math.ceil(d.length/2)).join(" "),d.slice(Math.ceil(d.length/2)).join(" ")];h(n.name,g+m/2,r*.17,62,m,"#ffd23f"),h(b[0],g+m/2,r*.46,118,m,"#ffffff"),h(b[1],g+m/2,r*.76,118,m,"#ffffff")}else o.fillStyle="#ffffff",o.fillRect(0,r*.845,s,r*.155),o.fillStyle="#e0283c",o.fillRect(0,r*.845,s,8),o.font='400 58px "Lilita One",Nunito,"Arial Black",sans-serif',o.textAlign="center",o.textBaseline="middle",o.fillStyle="#0a1746",o.fillText(f,s/2,r*.93,s*.92),h(n.name,s/2,r*.075,64,s*.9,"#ffd23f");o.strokeStyle="#ffffff",o.lineWidth=10,o.strokeRect(5,5,s-10,r-10);let p=new jn(a);return p.colorSpace=Mt,p.anisotropy=8,uf[i]=p}function pm(n,e=.55){let t=new Ht;return t.name="coach",RA&&a2().then(i=>{if(!i)return;let s=new Jt({color:"#1a2340",roughness:.5,metalness:.4});n.forEach(([r,a,o,c,l=.35,A],u)=>{let h=A||(c==="w"?4.2:1.55),f=h*(c==="w"?448/1024:704/512),p=o2(i,c,u),g=new Ht,m=new We(new kt(h,f),new Jt({map:p,emissive:"#ffffff",emissiveMap:p,emissiveIntensity:e,color:"#9a9a9a",roughness:.6,envMapIntensity:.2}));m.position.set(0,l+f/2,.05);let d=new We(new ss(h+.08,f+.08,.08),s);if(d.position.set(0,l+f/2,0),d.castShadow=!0,g.add(m,d),l>.02)for(let b of[-1,1]){let y=new We(new Mi(.045,.045,l,8),s);y.position.set(b*h*.36,l/2,0),y.castShadow=!0,g.add(y)}g.position.set(r,0,a),g.rotation.y=o,t.add(g)}),t.userData.done&&t.userData.done()}),t}var um,RA,r2,fm,a2,dm,uf,mm=Ke(()=>{Wt();um="kc.coach",RA=(()=>{let n=new URLSearchParams(location.search).get("c");try{n!==null?sessionStorage.setItem(um,n):n=sessionStorage.getItem(um)}catch{}return/^[a-z0-9][a-z0-9-]{1,80}$/.test(n||"")?n:""})(),r2=n=>new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=n}),fm=null,a2=()=>fm||(fm=(async()=>{if(!RA)return null;let n=location.protocol==="file:"?"../coach/":"/game/coach/",[e,t]=await Promise.all([r2(n+RA+".webp"),fetch("/a/"+RA+"/manifest.webmanifest").then(i=>i.ok?i.json():null).catch(()=>null)]);try{await document.fonts.load('400 40px "Lilita One"')}catch{}return e&&{i:e,name:String(t&&t.short_name||"Academy").slice(0,18).toUpperCase()}})()),dm=["LOOK UP FIRST!","PLAY AS A TEAM!","KEEP GOING!"],uf={}});function ff(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new pt;c.morphTargetsRelative=o;let l=0;for(let A=0;A<n.length;++A){let u=n[A],h=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,A),l+=p}}if(t){let A=0,u=[];for(let h=0;h<n.length;++h){let f=n[h].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+A);A+=n[h].attributes.position.count}c.setIndex(u)}for(let A in r){let u=gm(r[A]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" attribute."),null;c.setAttribute(A,u)}for(let A in a){let u=a[A][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[A]=[];for(let h=0;h<u;++h){let f=[];for(let g=0;g<a[A].length;++g)f.push(a[A][g][h]);let p=gm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" morphAttribute."),null;c.morphAttributes[A].push(p)}}}return c}function gm(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let A=n[l];if(e===void 0&&(e=A.array.constructor),e!==A.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=A.itemSize),t!==A.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=A.normalized),i!==A.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=A.gpuType),s!==A.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=A.count*t}let a=new e(r),o=new Ze(a,t,i),c=0;for(let l=0;l<n.length;++l){let A=n[l];if(A.isInterleavedBufferAttribute){let u=c/t;for(let h=0,f=A.count;h<f;h++)for(let p=0;p<t;p++){let g=A.getComponent(h,p);o.setComponent(h+u,p,g)}}else a.set(A.array,c);c+=A.count*t}return s!==void 0&&(o.gpuType=s),o}var vm=Ke(()=>{Wt()});var ga,df=Ke(()=>{ga={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var ei,l2,pf,c2,Ns,va=Ke(()=>{Wt();ei=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},l2=new rr(-1,1,1,-1,0,1),pf=class extends pt{constructor(){super(),this.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new yt([0,2,0,0,2,0],2))}},c2=new pf,Ns=class{constructor(e){this._mesh=new We(c2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,l2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var PA,bm=Ke(()=>{Wt();va();PA=class extends ei{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Pt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=cs.clone(e.uniforms),this.material=new Pt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ns(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var Xo,BA,xm=Ke(()=>{va();Xo=class extends ei{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},BA=class extends ei{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var DA,ym=Ke(()=>{Wt();df();bm();xm();DA=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ce);this._width=i.width,this._height=i.height,t=new Vt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:en}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new PA(ga),this.copyPass.material.blending=rs,this.timer=new wo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Xo!==void 0&&(a instanceof Xo?i=!0:a instanceof BA&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var LA,wm=Ke(()=>{Wt();va();LA=class extends ei{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Te}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}});var _m,Mm=Ke(()=>{Wt();_m={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Te(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var ba,Sm=Ke(()=>{Wt();va();df();Mm();ba=class n extends ei{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ce(e.x,e.y):new Ce(256,256),this.clearColor=new Te(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Vt(r,a,{type:en,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let A=0;A<this.nMips;A++){let u=new Vt(r,a,{type:en,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+A,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let h=new Vt(r,a,{type:en,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+A,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}let o=_m;this.highPassUniforms=cs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let A=0;A<this.nMips;A++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[A])),this.separableBlurMaterials[A].uniforms.invSize.value=new Ce(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=cs.clone(ga.uniforms),this.blendMaterial=new Pt({uniforms:this.copyUniforms,vertexShader:ga.vertexShader,fragmentShader:ga.fragmentShader,premultipliedAlpha:!0,blending:Si,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Te,this._oldClearAlpha=1,this._basic=new Ut,this._fsQuad=new Ns(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ce(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new Pt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ce(.5,.5)},direction:{value:new Ce(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Pt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ba.BlurDirectionX=new Ce(1,0);ba.BlurDirectionY=new Ce(0,1)});var qo,Em=Ke(()=>{qo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var IA,Tm=Ke(()=>{Wt();va();Em();IA=class extends ei{constructor(){super(),this.isOutputPass=!0,this.uniforms=cs.clone(qo.uniforms),this.material=new na({name:qo.name,uniforms:this.uniforms,vertexShader:qo.vertexShader,fragmentShader:qo.fragmentShader}),this._fsQuad=new Ns(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},nt.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Mo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===So?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Eo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===To?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ro?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===lr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Co&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var FA,Cm=Ke(()=>{FA=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(d){r=d.instance,r.exports.__wasm_call_ctors()});function o(d){for(var b=new Uint8Array(d.length),y=0;y<d.length;++y){var x=d.charCodeAt(y);b[y]=x>96?x-97:x>64?x-39:x+4}for(var S=0,y=0;y<d.length;++y)b[S++]=b[y]<60?i[b[y]]:(b[y]-60)*64+b[++y];return b.buffer.slice(0,S)}function c(d,b,y,x,S,E,v){var M=d.exports.sbrk,L=x+3&-4,C=M(L*S),P=M(E.length),U=new Uint8Array(d.exports.memory.buffer);U.set(E,P);var O=b(C,x,S,P,E.length);if(O==0&&v&&v(C,L,S),y.set(U.subarray(C,C+x*S)),M(C-M(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},A={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],h=0;function f(d){var b={object:new Worker(d),pending:0,requests:{}};return b.object.onmessage=function(y){var x=y.data;b.pending-=x.count,b.requests[x.id][x.action](x.value),delete b.requests[x.id]},b}function p(d){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),y=new Blob([b],{type:"text/javascript"}),x=URL.createObjectURL(y),S=u.length;S<d;++S)u[S]=f(x);for(var S=d;S<u.length;++S)u[S].object.postMessage({});u.length=d,URL.revokeObjectURL(x)}function g(d,b,y,x,S){for(var E=u[0],v=1;v<u.length;++v)u[v].pending<E.pending&&(E=u[v]);return new Promise(function(M,L){var C=new Uint8Array(y),P=++h;E.pending+=d,E.requests[P]={resolve:M,reject:L},E.object.postMessage({id:P,count:d,size:b,source:C,mode:x,filter:S},[C.buffer])})}function m(d){var b=d.data;self.ready.then(function(y){if(!b.id)return self.close();try{var x=new Uint8Array(b.count*b.size);c(y,y.exports[b.mode],x,b.count,b.size,b.source,y.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:x},[x.buffer])}catch(S){self.postMessage({id:b.id,count:b.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(d){p(d)},decodeVertexBuffer:function(d,b,y,x,S){c(r,r.exports.meshopt_decodeVertexBuffer,d,b,y,x,r.exports[l[S]])},decodeIndexBuffer:function(d,b,y,x){c(r,r.exports.meshopt_decodeIndexBuffer,d,b,y,x)},decodeIndexSequence:function(d,b,y,x){c(r,r.exports.meshopt_decodeIndexSequence,d,b,y,x)},decodeGltfBuffer:function(d,b,y,x,S,E){c(r,r.exports[A[S]],d,b,y,x,r.exports[l[E]])},decodeGltfBufferAsync:function(d,b,y,x,S){return u.length>0?g(d,b,y,A[x],l[S]):a.then(function(){var E=new Uint8Array(d*b);return c(r,r.exports[A[x]],E,d,b,y,r.exports[l[S]]),E})}}})()});async function Rm(n,e){let t=await fetch(n),i=+t.headers.get("content-length")||0,s;if(t.body&&e){let c=t.body.getReader(),l=[],A=0;for(;;){let{done:h,value:f}=await c.read();if(h)break;l.push(f),A+=f.length,e(A,i)}s=new Uint8Array(A);let u=0;for(let h of l)s.set(h,u),u+=h.length}else s=new Uint8Array(await t.arrayBuffer());await FA.ready;let r=new DataView(s.buffer,s.byteOffset).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(s.subarray(4,4+r))),o=4+r;return a.data=s,a.base=o,a}function Pm(n,e){let i=new Uint8Array(e.n*24),s=new Uint32Array(e.i3);FA.decodeVertexBuffer(i,e.n,24,n.data.subarray(n.base+e.o,n.base+e.o+e.vl)),FA.decodeIndexBuffer(new Uint8Array(s.buffer),e.i3,4,n.data.subarray(n.base+e.o+e.vl,n.base+e.o+e.vl+e.il));let r=new pt,a=new Float32Array(e.n*2),o=new DataView(i.buffer),c=new Int16Array(i.buffer);for(let d=0;d<e.n;d++)a[d*2]=o.getUint16(d*24+12,!0)*e.us,a[d*2+1]=o.getUint16(d*24+14,!0)*e.us;let l=new Yn(c,24/2),A=new Yn(new Int8Array(i.buffer),24),u=new Yn(i,24);r.setAttribute("position",new On(l,3,0)),r.setAttribute("layer",new On(l,1,3));let h=new Int8Array(e.n*4),f=new Uint8Array(e.n*4),p=new Uint8Array(e.n*4),g=new Int16Array(e.n*4);for(let d=0;d<e.n;d++)for(let b=0;b<4;b++)g[d*4+b]=c[d*12+b],h[d*4+b]=o.getInt8(d*24+8+b),f[d*4+b]=i[d*24+16+b],p[d*4+b]=i[d*24+20+b];let m=new Yn(g,4);return r.setAttribute("position",new On(m,3,0)),r.setAttribute("layer",new On(m,1,3)),r.setAttribute("normal",new On(new Yn(h,4),3,0,!0)),r.setAttribute("uv",new Ze(a,2)),r.setAttribute("tint",new Ze(f,4,!0)),r.setAttribute("amb",new Ze(p,4,!0)),r.setIndex(new Ze(e.n<65535?new Uint16Array(s):s,1)),r.boundingSphere=new In(new I,e.r/e.sc),r}var Bm,Dm=Ke(()=>{Wt();Cm();Bm=n=>{n.data=null}});async function wf(n,e,t,i,s){let r=n.length,a=new Uint8Array(e*e*4*r).fill(255),o=new Uint8Array(t*t*4*r),c=document.createElement("canvas"),l=c.getContext("2d",{willReadFrequently:!0});for(let h=0;h<o.length;h+=4)o[h]=128,o[h+1]=128,o[h+2]=255,o[h+3]=255;let A=(h,f,p,g)=>{c.width=c.height=p,l.setTransform(1,0,0,-1,0,p),l.imageSmoothingQuality="high",l.drawImage(h,0,0,p,p),f.set(l.getImageData(0,0,p,p).data,p*p*4*g)};await Promise.all(n.map(async(h,f)=>{if(!(h in yf))return;let p=A2[h]||h,[g,m]=await Promise.all([Lm(p),yf[h]?Lm(p+"_n"):null]);g&&A(g,a,e,f),m&&A(m,o,t,f),s?.()}));let u=(h,f,p)=>{let g=new ir(h,f,f,r);return g.format=zn,g.type=Mn,p&&(g.colorSpace=Mt),g.wrapS=g.wrapT=Dn,g.minFilter=Fn,g.magFilter=fn,g.generateMipmaps=!0,g.anisotropy=i,g.needsUpdate=!0,g};return c.width=1,{A:u(a,e,!0),N:u(o,t,!1)}}function Um(n){let e=[],t=[];for(let i=0;i<Yo;i++)e.push(new ot(0,0,0,1)),t.push(new ot(0,0,0,9));return{y:n,wR:{value:e},wC:{value:t}}}function km(n,e,t,i,s){for(let r of n){let a=t.y-r.y;if(a<=0)continue;r.k=((r.k||0)+1)%8;let o=e.map(c=>{let l=c[0]-t.x,A=c[2]-t.z,u=Math.hypot(l,A)+.01,h=f2(.05,c[1]-r.y),f=a/(a+h),p=(l*s.x+A*s.z)/u;return{q:c,dx:l,dz:A,d:u,t:f,s:(c[3]+c[4]+c[5])/(6+u)*(p>.1?1:.05)}}).sort((c,l)=>l.s-c.s);for(let c=0;c<Yo;c++){let l=o[c];if(!l){r.wC.value[c].set(0,0,0,9);continue}let A=Math.hypot(l.d,a+l.q[1]-r.y),u=t.x+l.dx*l.t,h=t.z+l.dz*l.t,f=Math.min(1,A/3),p=l.q.v??1;if(i&&r.k===c%8){let m=1;for(let d=1;d<9;d++){let b=d/9;if(i.solid(u+(l.q[0]-u)*b,r.y+(l.q[1]-r.y)*b,h+(l.q[2]-h)*b)){m=0;break}}l.q.v=p=p+(m-p)*.5}r.wR.value[c].set(u,h,l.dx/l.d,l.dz/l.d);let g=p*f*Math.max(0,1-l.d/95);r.wC.value[c].set(l.q[3]*g,l.q[4]*g,l.q[5]*g,A)}}}function Nm(n,e,t,i,s){let r=n.length,a=(g,m)=>n.map(d=>(g[d]??m).toFixed(3)).join(","),o=g=>{let m=new Jt({roughness:1,metalness:0});return m.onBeforeCompile=d=>{Object.assign(d.uniforms,{tA:{value:e.A},tN:{value:e.N},tS:{value:t},rect:{value:new ot(i[0],i[1],1/i[2],1/i[3])}}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
`+mf).replace("#include <begin_vertex>",`#include <begin_vertex>
`+gf),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;uniform sampler2DArray tA,tN;uniform sampler2D tS;uniform vec4 rect;
${vf}
const int FOR=${n.indexOf("forest")};const int CLI=${n.indexOf("cliff")};const float RO[${r}]=float[${r}](${a(h2,.88)});const float ME[${r}]=float[${r}](${a(u2,0)});const float GL[${r}]=float[${r}](${a(Im,0)});const float NO[${r}]=float[${r}](${n.map(b=>yf[b]?"1.":"0.").join(",")});
#define SUNK (sunk*${(s.mk||1).toFixed(2)})`).replace("#include <map_fragment>",`int li=int(vL+.5);vec4 tq=texture(tA,vec3(vU,float(li)));{vec2 q=vec2(vW.x+vW.y*.31,vW.z+vW.y*.7);float k=n2(q*.21)*.6+n2(q*.9)*.4;diffuseColor.rgb=vT*tq.rgb*(NO[li]>.5?.80+.40*k:1.);if(li==FOR){float f=n2(vW.xz*.035)*.55+n2(vW.xz*.13)*.45;diffuseColor.rgb*=mix(vec3(.50,.62,.55),vec3(1.45,1.35,.95),smoothstep(.25,.75,f));}if(li==CLI){float up=inverseTransformDirection(normalize(vNormal),viewMatrix).y,s=smoothstep(.50,.66,up+(n2(vW.xz*.55+vW.y*.4)-.5)*.34+(n2(vW.xz*2.3)-.5)*.16);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.93),s);}}
sunk=${g?"texture2D(tS,vec2((vW.x-rect.x)*rect.z,1.-(vW.z-rect.y)*rect.w)).r":"vBk.a"};`).replace("#include <roughnessmap_fragment>","float roughnessFactor=RO[li];").replace("#include <metalnessmap_fragment>","float metalnessFactor=ME[li];").replace("#include <normal_fragment_maps>",s.nrm?"if(NO[li]>.5){vec3 mn=texture(tN,vec3(vU,float(li))).xyz*2.-1.;vec3 p1=dFdx(vViewPosition),p2=dFdy(vViewPosition);vec2 u1=dFdx(vU),u2=dFdy(vU);vec3 q1=cross(p2,normal),q0=cross(normal,p1);vec3 TT=q1*u1.x+q0*u2.x,BB=q1*u1.y+q0*u2.y;float d=max(dot(TT,TT),dot(BB,BB));if(d>0.){float k=inversesqrt(d);normal=normalize(-TT*(k*mn.x)-BB*(k*mn.y)+normal*mn.z);}}":"").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=GL[li]*diffuseColor.rgb*(diffuseColor.r>8.*diffuseColor.g?.42:1.);"),g&&s.wet&&(Object.assign(d.uniforms,{wR:s.wet.wR,wC:s.wet.wC}),d.fragmentShader=d.fragmentShader.replace("void main() {",Fm+`
void main() {`).replace("#include <emissivemap_fragment>","").replace("totalEmissiveRadiance+=GL[li]","float pu=smoothstep(.50,.62,n2(vW.xz*.23)*.62+n2(vW.xz*.9)*.38);vec2 jt=(texture(tN,vec3(vU,float(li))).xy*2.-1.)*(1.-pu)*.55+(vec2(n2(vW.xz*3.1),n2(vW.xz*3.1+9.))-.5)*.10;totalEmissiveRadiance+=wetL(vW.xz+jt,mix(1.25,.62,pu))*mix(.16,.42,pu)*(.55+.45*dot(tq.rgb,vec3(.6)));roughnessFactor=mix(.42,.04,pu);totalEmissiveRadiance+=GL[li]")),bf(d)},m.customProgramCacheKey=()=>"city"+g+s.nrm+(s.wet?"w":"")+(s.mk||""),m},c,l=new Promise(g=>c=g),A=new ki().load(jo()+"t/"+(s.leaf||"leaf")+".webp?v="+(window.VER||1),()=>c(),void 0,()=>c());A.colorSpace=Mt,A.anisotropy=4;let u=new Jt({map:A,alphaTest:.45,side:Bt,roughness:.75});u.onBeforeCompile=g=>{g.uniforms.tm=Os,g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
uniform float tm;`+mf).replace("#include <begin_vertex>",`#include <begin_vertex>
${gf}`).replace("#include <project_vertex>","vec4 mvPosition=vec4(vW,1.);{float w=sin(tm*1.3+vW.x*.35+vW.z*.27)*.5+sin(tm*2.9+vW.x*1.7+vW.y*1.3)*.5;mvPosition.xz+=w*.035*vec2(1.,.6);}mvPosition=viewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;"),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
`+vf+`
#define SUNK (sunk*`+(s.mk||1).toFixed(2)+")").replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=vT;sunk=.35+.65*vBk.a;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*${s.leaf?"vec3(.10,.11,.13)":"vec3(.95,1.,.45)*.30"}*vBk.a;
#include <opaque_fragment>`),bf(g)},u.customProgramCacheKey=()=>"leaf"+(s.leaf||"")+(s.mk||"");let h=new Jt({color:"#a9d6ea",roughness:.03,metalness:.25,transparent:!0,opacity:.3,envMapIntensity:1.9,depthWrite:!1,side:Bt}),f=new ki().load(jo()+"t/mesh.webp?v="+(window.VER||1));f.wrapS=f.wrapT=Dn,f.colorSpace=Mt,f.anisotropy=8;let p=new Jt({map:f,transparent:!0,depthWrite:!1,roughness:.6});return p.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
`+mf).replace("#include <begin_vertex>",`#include <begin_vertex>
`+gf),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
`+vf+`
#define SUNK (sunk*`+(s.mk||1).toFixed(2)+")").replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=vT;sunk=vBk.a;`),bf(g)},p.customProgramCacheKey=()=>"mesh"+(s.mk||""),{solid:o(0),ground:o(1),leaf:u,glass:h,mesh:p,all:[A,f],ready:l}}function Om(n,e,t){let i=n.length,s={sD:{value:new I(...t.sun).normalize()},sC:{value:new Te(t.sunC||"#ffe8c4").multiplyScalar((t.sunI||3.3)/Math.PI*(t.mk||1))}},r="vec3 bN=normalize(normal);vT=tint.rgb*tint.rgb*(amb.rgb*amb.rgb*1.66+tint.a*max(0.,dot(bN,sD))*sC",a=new Ut;a.onBeforeCompile=f=>{Object.assign(f.uniforms,{tA:{value:e.A}},s),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute float layer;attribute vec4 tint;attribute vec4 amb;varying vec3 vT;varying vec2 vU;flat varying float vL;uniform vec3 sD,sC;const float GL[${i}]=float[${i}](${n.map(p=>(Im[p]??0).toFixed(3)).join(", ")});`).replace("#include <begin_vertex>",`#include <begin_vertex>
${r}+GL[int(layer+.5)]);vU=uv;vL=layer;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
precision mediump sampler2DArray;uniform sampler2DArray tA;varying vec3 vT;varying vec2 vU;flat varying float vL;`).replace("#include <map_fragment>","diffuseColor.rgb=vT*texture(tA,vec3(vU,vL)).rgb;")},a.customProgramCacheKey=()=>"lite"+n.join();let o,c=new Promise(f=>o=f),l=new ki().load(jo()+"t/"+(t.leaf||"leaf")+".webp?v="+(window.VER||1),()=>o(),void 0,()=>o());l.colorSpace=Mt;let A=new Ut({map:l,alphaTest:.45,side:Bt});A.onBeforeCompile=f=>{Object.assign(f.uniforms,s,{tm:Os}),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 tint;attribute vec4 amb;varying vec3 vT;uniform vec3 sD,sC;uniform float tm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
${r.replace("tint.a*max(0.,dot(bN,sD))","(.35+.65*tint.a)*abs(dot(bN,sD))")}+.12*tint.a);`).replace("#include <project_vertex>","vec4 mvPosition=modelMatrix*vec4(transformed,1.);mvPosition.xz+=(sin(tm*1.3+mvPosition.x*.35+mvPosition.z*.27))*.03*vec2(1.,.6);mvPosition=viewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;"),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT;`).replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=vT;`)},A.customProgramCacheKey=()=>"liteleaf";let u=new Ut({color:"#a9d6ea",transparent:!0,opacity:.22,depthWrite:!1}),h=new ki().load(jo()+"t/mesh.webp?v="+(window.VER||1));return h.wrapS=h.wrapT=Dn,h.colorSpace=Mt,{solid:a,ground:a,leaf:A,glass:u,mesh:new Ut({map:h,color:"#8a9098",transparent:!0,depthWrite:!1}),all:[l,h],ready:c}}function _f(){if(xf)return xf;let n=256,e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d"),i=t.createImageData(n,n),s=new Float32Array(n*n),r=3,a=()=>(r=r*16807%2147483647)/2147483647,o=Array.from({length:26},()=>{let l=2+Math.floor(a()*13),A=a()*6.283;return[Math.round(Math.cos(A)*l),Math.round(Math.sin(A)*l),a()*6.283,1/(l+1)]});for(let l=0;l<n;l++)for(let A=0;A<n;A++){let u=0;for(let[h,f,p,g]of o)u+=g*Math.sin((h*A+f*l)/n*6.2832+p);s[l*n+A]=u}for(let l=0;l<n;l++)for(let A=0;A<n;A++){let u=(m,d)=>s[(d+n)%n*n+(m+n)%n],h=(u(A-1,l)-u(A+1,l))*2.2,f=(u(A,l-1)-u(A,l+1))*2.2,p=Math.hypot(h,f,1),g=(l*n+A)*4;i.data[g]=h/p*127+128,i.data[g+1]=f/p*127+128,i.data[g+2]=127/p+128,i.data[g+3]=255}t.putImageData(i,0,0);let c=new jn(e);return c.wrapS=c.wrapT=Dn,c.anisotropy=8,xf=c,c.keep=1,c}function zm(n,e,t){let i=_f(),s=new Jt({color:t?"#06202e":"#0b4c62",roughness:.1,metalness:0,envMapIntensity:1.5});s.customProgramCacheKey=()=>"water"+(t?1:0)+(e?1:0),s.onBeforeCompile=a=>{t&&(Object.assign(a.uniforms,{wR:t.wR,wC:t.wC}),a.fragmentShader=a.fragmentShader.replace("void main() {",Fm+`
void main() {`).replace("#include <emissivemap_fragment>","{vec3 nn=texture2D(nm,vW.xz*.11+vec2(-.02,.045)*tm).xyz*2.-1.,n3=texture2D(nm,vW.xz*.31+vec2(.03,-.02)*tm).xyz*2.-1.;totalEmissiveRadiance+=wetL(vW.xz+nn.xy*1.5+n3.xy*.5,1.15)*(.30+.55*smoothstep(-.15,.35,nn.x+n3.y));}")),Object.assign(a.uniforms,{tm:Os,nm:{value:i}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float tm;uniform sampler2D nm;`).replace("#include <normal_fragment_maps>","{vec2 p=vW.xz;vec3 a=texture2D(nm,p*.055+vec2(.0,.022)*tm).xyz*2.-1.,b=texture2D(nm,p*.019+vec2(.004,.010)*tm).xyz*2.-1.,c=texture2D(nm,p*.17+vec2(-.02,.045)*tm).xyz*2.-1.;float ds=length(vViewPosition),k=.30/(1.+ds*.012);vec3 q=normalize(vec3((a.xy+b.xy*1.2+c.xy*.6*exp(-ds*.03))*k,1.));normal=normalize((viewMatrix*vec4(q.x,q.z,q.y,0.)).xyz);}").replace("#include <map_fragment>",`{float e=${e?"smoothstep(4.5,.0,min(abs(vW.x+27.2),abs(vW.x+59.8)))*step(vW.z,70.)":"0."};diffuseColor.rgb=mix(diffuseColor.rgb,${t?"vec3(.012,.09,.11)":"vec3(.05,.36,.38)"},.35+.45*e);}`)};let r=new We(new kt(2400,2400).rotateX(-Math.PI/2),s);return r.position.set(0,n,-100),r}var Os,jo,yf,A2,h2,u2,Im,Lm,mf,gf,vf,bf,Yo,Fm,f2,xf,Mf=Ke(()=>{Wt();Os={value:0},jo=()=>window.BASE||"";{let n=qe;n.lights_pars_begin=`uniform float shadeU;
#ifndef SUNK
#define SUNK 1.
#endif
`+n.lights_pars_begin;let e="getDirectionalLightInfo( directionalLight, directLight );";n.lights_fragment_begin.includes(e)||console.error("light chunk"),n.lights_fragment_begin=n.lights_fragment_begin.replace(e,e+`
 directLight.color*=SUNK*(1.-shadeU);`)}yf={stone:1,rough:1,brick:1,plaster:1,cobble:1,pave:1,slabs:1,roof:1,window:0,shutter:0,door:0,shopA:0,inside:0,clay:1,wood:1,copper:1,forest:1,grass:1,clock:0,wing:0,winB:0,sand:1,mural:0,clad:1,seat:0,trainA:0,trainB:0,stadA:0,sedum:1,gtile:1,shoji:0,pdoor:0,moss:1,lwin:0,steel:1,conc:1,hwood:1,seam:1,seatb:0,hmural:0,hfloor:0,snow:1,cliff:1,ice:0,fstone:1,psnow:1,ptile:1,bmetal:1,slate:1,lead:0,cdoor:0,cwing:0,rooms:0,rooms2:0,bdoor:0,rwin:0,cwin:0,view:0,lap:1,bark:1,cstone:1,wdoor:0,cwins:0,ddoor:0,cend:0,corr:1,rroof:1,nwing:0,seatw:0,st1:0,st2:0,st3:0,st4:0,st5:0,st6:0,sfloor:0},A2={pave:"cobble"},h2={plain:.55,window:.25,winB:.25,shopA:.4,inside:.5,door:.45,shutter:.6,metal:.35,screen:.12,copper:.5,clock:.4,lamp:.4,trainA:.2,trainB:.2,stadA:.12,clad:.45,seat:.5,gtile:.5,shoji:.6,pdoor:.5,lwin:.2,steel:.5,hwood:.28,seam:.4,seatb:.45,hfloor:.6,snow:.72,ice:.1,psnow:.8,ptile:.25,bmetal:.4,slate:.55,lead:.2,cdoor:.5,rooms:.2,rooms2:.2,bdoor:.6,rwin:.4,cwin:.35,view:.3,lap:.6,wdoor:.5,cwins:.2,ddoor:.3,cend:.5,corr:.5,rroof:.5,seatw:.45,st1:.5,st2:.5,st3:.5,st4:.5,st5:.3,st6:.3,sfloor:.16},u2={metal:.7,copper:.25,steel:.25,seam:.35,bmetal:.2},Im={lamp:2.2,inside:.5,shopA:.34,screen:.02,window:.06,trainA:.45,trainB:.3,stadA:.35,shoji:.85,lwin:.55,lead:.75,rooms:.6,rooms2:.6,rwin:.45,cwin:.5,view:.75,wdoor:1.1,cwins:.9,ddoor:.5,nwing:1.3,st1:.22,st2:.22,st3:.22,st4:.22,st5:.36,st6:.4},Lm=n=>new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=jo()+"t/"+n+".webp?v="+(window.VER||1)});mf="attribute float layer;attribute vec4 tint;attribute vec4 amb;varying vec3 vT;varying vec4 vBk;varying vec2 vU;varying vec3 vW;flat varying float vL;",gf="vT=tint.rgb*tint.rgb;vBk=vec4(amb.rgb*amb.rgb*1.6,tint.a);vU=uv;vL=layer;vW=(modelMatrix*vec4(position,1.)).xyz;",vf=`varying vec3 vT;varying vec4 vBk;varying vec2 vU;varying vec3 vW;flat varying float vL;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float sunk;`,bf=n=>{n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_begin>",qe.lights_fragment_begin.replace("vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );","vec3 irradiance = vBk.rgb*3.14159;").replace("#if ( NUM_HEMI_LIGHTS > 0 )","#if 0")).replace("#include <lights_fragment_maps>",qe.lights_fragment_maps.replace("iblIrradiance += getIBLIrradiance( geometryNormal );","").replace(/radiance \+= getIBLRadiance\(([^;]*)\);/g,"radiance += getIBLRadiance($1)*min(1.,dot(vBk.rgb,vec3(.42)));"))},Yo=16,Fm=`uniform vec4 wR[${Yo}],wC[${Yo}];vec3 wetL(vec2 P,float rough){vec3 w=vec3(0.);for(int i=0;i<${Yo};i++){vec4 r=wR[i],c=wC[i];vec2 d=P-r.xy;float a=dot(d,r.zw),b=dot(d,vec2(-r.w,r.z)),wb=(.09+.016*c.w)*rough,la=(.7+.20*c.w)*rough;w+=c.rgb*(exp(-b*b/(wb*wb))*exp(-abs(a)/la)+.10*exp(-b*b/(wb*wb*14.))*exp(-abs(a)/(la*1.6)));}return w;}`;f2=Math.max;xf=null});function m2(n){let e=new Jt({color:"#ffffff",roughness:.07,metalness:0,envMapIntensity:n?.75:1,transparent:!0,depthWrite:!1});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,{tm:Os,nm:{value:_f()}}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float dep;varying float vD;varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;vD=dep;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying float vD;uniform float tm;uniform sampler2D nm;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float cau(vec2 p){float a=abs(nn(p*1.3+vec2(tm*.35,tm*.22))-.5),b=abs(nn(p*1.7+vec2(-tm*.28,tm*.31)+7.)-.5);return pow(1.-min(1.,(a+b)*2.6),3.);}`).replace("#include <normal_fragment_maps>",`{vec2 p=vW.xz;vec3 a=texture2D(nm,p*.07+vec2(-.012,.020)*tm).xyz*2.-1.,b=texture2D(nm,p*.023+vec2(-.006,.008)*tm).xyz*2.-1.,c=texture2D(nm,p*.21+vec2(-.03,.04)*tm).xyz*2.-1.;float ds=length(vViewPosition),k=${n?".16":".30"}/(1.+ds*.012);k=min(k,abs(normalize(cameraPosition-vW).y)*.62+.012);vec3 q=normalize(vec3((a.xy+b.xy*1.2+c.xy*.6*exp(-ds*.03))*k,1.));normal=normalize((viewMatrix*vec4(q.x,q.z,q.y,0.)).xyz);}`).replace("#include <map_fragment>",n?"{vec3 c=vec3(.03,.50,.66);c+=cau(vW.xz*.9)*vec3(.35,.45,.42);diffuseColor=vec4(c,.46);}":`{float d=vD;if(d<-.06)discard;vec2 p=vW.xz;float n=nn(p*.35),sh=exp(-max(d,0.)*.75);vec3 c=mix(vec3(.004,.085,.20),vec3(.012,.30,.42),exp(-max(d-1.,0.)*.42));c=mix(c,vec3(.07,.56,.55),exp(-max(d-.3,0.)*1.05));c*=.86+.28*nn(p*.045+tm*.01);c+=cau(p*.55)*vec3(.40,.44,.34)*sh*smoothstep(.05,.5,d);
   float ph=d*1.15+tm*.16+n*.42,w=fract(ph),li=smoothstep(.0,.05,w)*smoothstep(.30,.05,w),lace=smoothstep(.40,.62,nn(p*2.6+vec2(tm*.2,-tm*.15))*.6+nn(p*6.1)*.4+li*.25);float fo=li*lace*smoothstep(1.9,.5,d)+smoothstep(.20,.02,d+.10*sin(tm*.9+n*5.))*(.45+.55*lace);fo=clamp(fo,0.,1.);float al=mix(.985,.30,exp(-max(d,0.)*.85));al=mix(al*smoothstep(-.06,.10,d),.95,fo);c=mix(c,vec3(.93,.96,.96),fo);diffuseColor=vec4(c,al);}`)},e.customProgramCacheKey=()=>"aqua"+(n?1:0),e}function Vm(n){let e=new Ht,t=m2(0),i=n.w*n.h,s=new Float32Array(i*3),r=new Float32Array(i),a=new Float32Array(i*3),o=[];for(let f=0;f<n.h;f++)for(let p=0;p<n.w;p++){let g=f*n.w+p;s[g*3]=n.x0+p*n.s,s[g*3+1]=n.y,s[g*3+2]=n.z0+f*n.s,a[g*3+1]=1;let m=Gm(p,f,n.w-1-p,n.h-1-f)*n.s;if(r[g]=n.d[g]/20,r[g]>4&&(r[g]=r[g]+(9-r[g])*p2(14,0,m)),p&&f){let d=g-n.w-1,b=g-n.w,y=g-1;Hm(n.d[d],n.d[b],n.d[y],n.d[g])>-8&&o.push(d,y,b,b,y,g)}}let c=new pt;c.setAttribute("position",new Ze(s,3)),c.setAttribute("normal",new Ze(a,3)),c.setAttribute("dep",new Ze(r,1)),c.setIndex(o);let l=new We(c,t);l.renderOrder=3,e.add(l);let A=n.x0+(n.w-1)*n.s,u=n.z0+(n.h-1)*n.s,h=2600;for(let[f,p,g,m]of[[A,-h,h,h],[n.x0,-h,A,n.z0],[n.x0,u,A,h],[-h,-h,n.x0,h]]){let d=new kt(g-f,m-p).rotateX(-d2/2).translate((f+g)/2,n.y,(p+m)/2);d.setAttribute("dep",new Ze(new Float32Array(4).fill(9),1));let b=new We(d,t);b.renderOrder=3,e.add(b)}return e}var sC,rC,aC,Gm,Hm,oC,lC,d2,cC,AC,p2,Qm=Ke(()=>{Wt();Mf();({sin:sC,cos:rC,abs:aC,min:Gm,max:Hm,hypot:oC,atan2:lC,PI:d2,random:cC,floor:AC}=Math),p2=(n,e,t)=>(t=Gm(1,Hm(0,(t-n)/(e-n))),t*t*(3-2*t))});function Jo(n,e){let t=new I(...n.sun).normalize(),i={m:{value:null},on:{value:0},s:{value:t},off:{value:n.off},hz:{value:new Te().setRGB(...n.hz)},mo:{value:new Te().setRGB(...n.mo||[1,.9,.7])},k:{value:n.k||1}},s=new Pt({side:$t,depthWrite:!1,fog:!1,uniforms:i,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=(projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.)).xyww;}",fragmentShader:`varying vec3 p;uniform sampler2D m;uniform vec3 s,hz,mo;uniform float off,on,k;void main(){vec3 d=normalize(p);float e=asin(clamp(d.y,-1.,1.))*57.29578;vec2 u=vec2(fract(atan(d.x,-d.z)*.1591549+off),clamp((e+2.7)/64.7,.004,.996));vec3 c=on>.5?textureGrad(m,u,vec2(.0005,0.),vec2(0.,.002)).rgb:hz;c=mix(hz,c,smoothstep(-1.,9.,e));${n.stars?"{vec3 g=d*220.,i=floor(g),f=fract(g)-.5;float h=fract(sin(dot(i,vec3(127.1,311.7,74.7)))*43758.5453);c+=step(.9945,h)*smoothstep(.42,.0,length(f))*vec3(.9,.95,1.)*(.4+1.8*fract(h*917.))*smoothstep(-.02,.05,d.y);vec3 b=normalize(vec3(.3,.8,.5));float mw=exp(-pow(dot(d,b)*3.2,2.));c+=mw*vec3(.020,.022,.040);}":""}float q=max(dot(d,s),0.);c+=mo*(pow(q,900.)*6.+pow(q,24.)*.18);gl_FragColor=vec4(c*k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,toneMapped:!1}),r=new We(new Fi(1,40,24),s);return r.frustumCulled=!1,r.renderOrder=-9,r.onBeforeRender=(a,o,c)=>{},e?(i.m.value=e,i.on.value=1,r):n.sky==="none"?(setTimeout(()=>r.userData.done?.(),0),r):(xa(n.sky||"sky").then(a=>{a&&(Jo.last=a,i.m.value=a,i.on.value=1,r.userData.done?.())}),r)}function Wm(n,e){let t=new Cs,i=Jo(e,Jo.last);i.scale.setScalar(50),t.add(i);let s=new We(new sr(60,24).rotateX(-g2/2),new Ut({color:e.gnd||"#6f7a3c"}));s.position.y=-3,t.add(s);let r=new Us(n),a=r.fromScene(t,.015,.1,120);return r.dispose(),i.geometry.dispose(),i.material.dispose(),a}function b2(n,e,t="#ffffff"){let i=n.length,s=new yo,r=new kt(.867,1.04).translate(0,.52,0);s.index=r.index;for(let f of["position","uv","normal"])s.setAttribute(f,r.attributes[f]);let a=new Float32Array(i*3),o=new Float32Array(i*4),c=17,l=()=>(c=c*16807%2147483647)/2147483647,A=n.slice();for(let f=i-1;f>0;f--){let p=l()*(f+1)|0;[A[f],A[p]]=[A[p],A[f]]}A.forEach((f,p)=>{a.set([f[0],f[1],f[2]],p*3),o.set([l()*24|0,l(),.94+l()*.16,f[3]],p*4)}),s.setAttribute("iP",new ns(a,3)),s.setAttribute("iS",new ns(o,4)),s.instanceCount=i;let u=new Ut({color:t,alphaTest:.42,side:Bt});u.onBeforeCompile=f=>{Object.assign(f.uniforms,{uT:e.time,uH:e.hype}),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 iP;attribute vec4 iS;uniform float uT,uH;`).replace("#include <uv_vertex>",`#include <uv_vertex>
float up=step(.30+.85*iS.y,uH*1.15+.20*sin(uT*(.5+iS.y*.5)+iS.y*50.));{float c=mod(iS.x,12.),w=floor(iS.x/12.);vMapUv=vec2((c+uv.x)/12.,1.-(w*2.+up+1.-uv.y)/4.);}`).replace("#include <begin_vertex>","vec2 dv=normalize(cameraPosition.xz-iP.xz);vec3 transformed=vec3(position.x*dv.y*iS.z,position.y*iS.z,-position.x*dv.x*iS.z);transformed+=iP;transformed.y+=up*(.20+.13*abs(sin(uT*(5.+iS.y*2.)+iS.y*40.)))+(1.-up)*.012*sin(uT*2.+iS.y*60.);")};let h=new We(s,u);return h.frustumCulled=!1,xa("fans").then(f=>{f&&(f.wrapS=f.wrapT=oi,f.anisotropy=4,u.map=f,u.needsUpdate=!0,h.visible=!0)}),h.visible=!1,h.userData.n=i,h}async function Xm(n,e,t,i=0){let s=n,[r,a]=await Promise.all([Rm(Sf(n+".bin")),new Promise((m,d)=>{let b=new Image;b.onload=()=>m(b),b.onerror=d,b.src=Sf("t/sun-"+n+".webp")})]),o=!UA&&i<2,c=await(UA?wf(r.lay,384,4,4):wf(r.lay,o?768:512,o?512:256,o?8:4)),l=new jt(a);l.generateMipmaps=!0,l.minFilter=Fn,l.needsUpdate=!0;let A=r.marks.lights?[Um(r.marks.wety??0)]:null,u=Nm(r.lay,c,l,r.sun,{nrm:!UA&&i<4,leaf:e.leaf,mk:e.mk,wet:A&&A[0]}),h=UA?{...Om(r.lay,c,{leaf:e.leaf,mk:e.mk,sun:e.sun||[0,1,0],sunC:e.col,sunI:e.int}),ground:u.ground}:u,f=new Ht,p=[];await h.ready;for(let m of r.m){let d=h[{detail:"solid",far:"solid"}[m.b]||m.b],b=new We(Pm(r,m),d);b.position.set(...m.ce),b.scale.setScalar(m.sc),b.updateMatrix(),b.matrixAutoUpdate=!1,b.receiveShadow=m.b==="ground",(m.b==="glass"||m.b==="mesh")&&(b.renderOrder=m.b==="mesh"?4:5),m.b==="detail"&&p.push(b),f.add(b)}if(Bm(r),r.marks.sea)f.add(Vm(r.marks.sea));else if(r.marks.water!==void 0){let m=zm(r.marks.water,0);e.wcol&&m.material.color.set(e.wcol),e.wenv&&(m.material.envMapIntensity=e.wenv),f.add(m)}if(r.marks.beam?.length){let m=[],d=[];for(let[x,S,E,v,M,L,C,P,U]of r.marks.beam){let O=[v-x,M-S,L-E],R=Math.hypot(O[0],O[2])||1,H=-O[2]/R,G=O[0]/R;for(let[F,Q,z]of[[H,0,G],[O[0]/R*.8,0,O[2]/R*.8]]){let V=[x-F*C,S,E-z*C],Y=[x+F*C,S,E+z*C],re=[v+F*P,M,L+z*P],Re=[v-F*P,M,L-z*P],J=[x,S,E],oe=[v,M,L];for(let[ue,Ee]of[[[V,J,oe,Re],[0,U,0,0]],[[J,Y,re,oe],[U,0,0,0]]])for(let ae of[0,1,2,0,2,3])m.push(...ue[ae]),d.push(Ee[ae],Ee[ae],Ee[ae])}}let b=new pt;b.setAttribute("position",new yt(m,3)),b.setAttribute("color",new yt(d,3));let y=new We(b,new Ut({vertexColors:!0,color:e.beam||"#dfeaff",blending:Si,transparent:!0,depthWrite:!1,side:Bt,fog:!1}));y.renderOrder=7,f.add(y)}let g=null;return r.marks.seats?.length&&t&&(g=b2(r.marks.seats,t,e.fan),f.add(g)),{G:f,J:r,sm:l,det:p,fan:g,wet:A&&((m,d)=>km(A,r.marks.lights,m,null,d)),own:[c.A,c.N,l,...h.all]}}function qm(n,e,t,i,s,r={}){let a={gA:{value:null},gN:{value:null},ln:{value:s},sm:{value:null},rc:{value:new ot(0,0,1,1)},on:{value:0},a:{value:new Te(n.grass[0])},b:{value:new Te(n.grass[1])},sz:{value:new ot(t,i,r.n||9,r.along?1:0)},wet:{value:n.wet||0},fr:{value:n.frost||0},lg:{value:n.lglow||0},sc:{value:n.tex?.34:.52},mv:{value:new Ce(...r.at||[0,0])}},o=new Jt({roughness:.94,envMapIntensity:.35});return o.onBeforeCompile=c=>{Object.assign(c.uniforms,a),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform sampler2D gA,gN,ln,sm;uniform vec4 rc,sz;uniform vec3 a,b;uniform float on,wet,fr,lg,sc;uniform vec2 mv;vec3 lnG=vec3(0.);float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float sunk=1.;
#define SUNK (sunk*${(e.tmk||1).toFixed(2)})`).replace("#include <map_fragment>",`{float dz=-vViewPosition.z;dz=length(vViewPosition);float q=(sz.w>.5?(vW.x-mv.x)/sz.x:(vW.z-mv.y)/sz.y)*sz.z,e=fwidth(q)*.7+.012,st=smoothstep(-e,e,sin(q*3.14159)*.3183);vec3 g=mix(a,b,st);vec3 t1=texture2D(gA,vW.xz*sc).rgb,t2=texture2D(gA,vW.zx*.17+.3).rgb;float lu=dot(t1,vec3(.35,.55,.1))*1.9+dot(t2,vec3(.35,.55,.1))*1.9;lu=mix(lu,1.,.0);float bl=nn(vW.xz*vec2(70.,24.))*.6+nn(vW.xz*vec2(150.,60.))*.4,fd=smoothstep(26.,3.,dz);g*=mix(1.,.42+lu*${n.tex?".353":"2.1"},on*${n.tex?".95":".55"});g*=1.+(bl-.5)*.75*fd+(nn(vW.xz*.55)-.5)*.16+(nn(vW.xz*3.1)-.5)*.10;float ed=fr*smoothstep(sz.x-3.4,sz.x+1.,abs(vW.x-mv.x)+nn(vW.xz*.9)*2.6)+fr*smoothstep(sz.y-3.4,sz.y+1.,abs(vW.z-mv.y)+nn(vW.xz*.8)*2.6);g=mix(g,vec3(.78,.84,.90),clamp(ed,0.,1.)*.75*(.45+.55*nn(vW.xz*7.)));vec4 L4=texture2D(ln,vec2((vW.x-mv.x)/(2.*(sz.x+3.))+.5,.5-(vW.z-mv.y)/(2.*(sz.y+3.))));g=mix(g,L4.rgb,L4.a*(.90-.22*bl*fd));lnG=L4.rgb*L4.a*lg;diffuseColor.rgb=g;sunk=on>.5&&${e.open?"false":"true"}?texture2D(sm,vec2((vW.x-rc.x)*rc.z,1.-(vW.z-rc.y)*rc.w)).r:1.;}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness;if(wet>0.){float w=smoothstep(.45,.75,nn(vW.xz*.6)*.7+nn(vW.xz*2.2)*.3)*wet;roughnessFactor=mix(roughnessFactor,.16,w);diffuseColor.rgb*=1.-.35*w;}").replace("#include <normal_fragment_maps>",`if(on>.5){float fd=smoothstep(30.,4.,length(vViewPosition));vec2 n2=(texture2D(gN,vW.xz*sc).xy-.5)*.9*fd;${n.bump?"{vec2 q=vW.xz*1.15;float e=.22,h0=nn(q)*.7+nn(q*2.1)*.3;n2+=vec2(h0-(nn(q+vec2(e,0.))*.7+nn((q+vec2(e,0.))*2.1)*.3),-(h0-(nn(q+vec2(0.,e))*.7+nn((q+vec2(0.,e))*2.1)*.3)))*"+n.bump.toFixed(2)+"*smoothstep(60.,8.,length(vViewPosition));}":""}normal=normalize((viewMatrix*vec4(n2.x,1.,-n2.y,0.)).xyz);}`)},x2(o),o.customProgramCacheKey=()=>"turf"+(e.open||0)+(n.bump||0),Promise.all([xa(n.tex||"grass"),xa((n.tex||"grass")+"_n",0)]).then(([c,l])=>{a.gA.value=c,a.gN.value=l,o.userData.g=1,a.sm.value&&(a.on.value=1)}),o.userData.sun=(c,l)=>{a.sm.value=c,a.rc.value.set(l[0],l[1],1/l[2],1/l[3]),o.userData.g&&(a.on.value=1)},o}var g2,pC,mC,gC,vC,bC,Sf,UA,v2,xa,x2,Ym=Ke(()=>{Wt();Dm();Mf();Qm();window.BASE??(window.BASE="../city/");window.VER??(window.VER=11);({PI:g2,sin:pC,cos:mC,min:gC,max:vC,abs:bC}=Math),Sf=n=>window.BASE+n+"?v="+window.VER,UA=matchMedia("(pointer:coarse)").matches||/[#&]phone/.test(location.hash),v2=new ki,xa=(n,e=1)=>new Promise(t=>v2.load(Sf("t/"+n+".webp"),i=>{e&&(i.colorSpace=Mt),i.wrapS=i.wrapT=Dn,i.anisotropy=8,t(i)},void 0,()=>t(null)));x2=n=>{let e=n.onBeforeCompile;n.onBeforeCompile=t=>{e(t),t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=lnG;")}}});function y2(n){let e=n>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296)}function jm(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function _2(){let e=[],t=(o,c,l,A)=>{let u=l-o,h=A-c,f=Math.hypot(u,h),p=new kt(f,.12);p.rotateX(-Math.PI/2),p.rotateY(-Math.atan2(h,u)),p.translate((o+l)/2,.012,(c+A)/2),e.push(p)},i=(o,c,l,A,u,h=40)=>{for(let f=0;f<h;f++){let p=A+(u-A)*f/h,g=A+(u-A)*(f+1)/h;t(o+Math.cos(p)*l,c+Math.sin(p)*l,o+Math.cos(g)*l,c+Math.sin(g)*l)}},s=(o,c,l,A)=>{t(-o/2,l,-o/2,l+c*A),t(o/2,l,o/2,l+c*A),t(-o/2,l+c*A,o/2,l+c*A)};for(let[o,c]of[[0,1]]){t(-29,o,29,o),s(40.32,16.5,o,c),s(18.32,5.5,o,c);let l=o+11*c,A=Math.acos(5.5/9.15);c>0?i(0,l,9.15,Math.PI/2-(Math.PI/2-A),Math.PI/2+(Math.PI/2-A),24):i(0,l,9.15,-Math.PI/2-(Math.PI/2-A),-Math.PI/2+(Math.PI/2-A),24);let u=new sr(.13,16);u.rotateX(-Math.PI/2),u.translate(0,.012,l),e.push(u)}t(-30,Ef/2,30,Ef/2),i(0,Ef/2,9.15,0,Math.PI*2,64);let r=ff(e.map(o=>o.index?o.toNonIndexed():o).map(o=>(o.deleteAttribute("uv"),o.deleteAttribute("normal"),o)));r.computeVertexNormals();let a=new We(r,new Ui({color:16185070,transparent:!0,opacity:.92,depthWrite:!1}));return a.receiveShadow=!0,a.renderOrder=1,a}function M2(){let n=jm(64,64),e=n.getContext("2d");e.clearRect(0,0,64,64),e.strokeStyle="rgba(255,255,255,1)",e.lineWidth=5,e.beginPath(),e.moveTo(0,32),e.lineTo(32,0),e.lineTo(64,32),e.lineTo(32,64),e.closePath(),e.stroke();let t=new jn(n);return t.wrapS=t.wrapT=Dn,t}function S2(){let n=new Ht,e=new Jt({color:16777215,emissive:3818064,roughness:.28,metalness:.05}),t=new Mi(fr,fr,zs+fr,16);for(let p of[-1,1]){let g=new We(t,e);g.position.set(p*Nt,(zs+fr)/2,0),g.castShadow=!0,n.add(g)}let i=new We(new Mi(fr,fr,zs*0+Nt*2+fr*2,16),e);i.rotation.z=Math.PI/2,i.position.set(0,zs,0),i.castShadow=!0,n.add(i);let s=new Ui({color:14278115}),r=p=>new Mi(p,p,1,8),a=(p,g,m=.025)=>{let d=new We(r(m),s),b=new I().subVectors(g,p);d.scale.y=b.length(),d.position.copy(p).addScaledVector(b,.5),d.quaternion.setFromUnitVectors(new I(0,1,0),b.normalize()),n.add(d)};for(let p of[-1,1])a(new I(p*Nt,zs,0),new I(p*Nt,2.1,-1.1)),a(new I(p*Nt,2.1,-1.1),new I(p*Nt,0,-fi)),a(new I(p*Nt,.02,0),new I(p*Nt,.02,-fi),.02);a(new I(-Nt,.02,-fi),new I(Nt,.02,-fi),.02);let o={uHit:{value:new I(0,1,-5)},uDir:{value:new I(0,0,-1)},uAmp:{value:0}},c=new Ui({map:M2(),emissive:2897476,transparent:!0,alphaTest:.35,side:Bt,color:16777215});c.onBeforeCompile=p=>{Object.assign(p.uniforms,o),p.vertexShader=`uniform vec3 uHit, uDir; uniform float uAmp;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       vec4 wpN = modelMatrix * vec4(transformed, 1.);
       float dN = distance(wpN.xyz, uHit);
       float fall = exp(-dN * dN * 1.6);
       float edge = smoothstep(0.0, 0.25, wpN.y) * smoothstep(0.0, 0.4, ${Nt.toFixed(2)} - abs(wpN.x) + 0.3);
       transformed += uDir * uAmp * fall * edge;`)};let l=[],A=(p,g,m,d,b)=>{let y=new kt(1,1,g,m),x=y.attributes.position,S=y.attributes.uv;for(let E=0;E<x.count;E++){let v=S.getX(E),M=S.getY(E),L=new I().lerpVectors(p[0],p[1],v),C=new I().lerpVectors(p[3],p[2],v),P=new I().lerpVectors(L,C,M);x.setXYZ(E,P.x,P.y,P.z),S.setXY(E,v*d,M*b)}y.computeVertexNormals(),l.push(y)},u=(p,g,m)=>new I(p,g,m),h=2.1;A([u(-Nt,0,-fi),u(Nt,0,-fi),u(Nt,h,-fi),u(-Nt,h,-fi)],30,12,50,15),A([u(-Nt,h,-fi),u(Nt,h,-fi),u(Nt,zs,0),u(-Nt,zs,0)],30,10,50,14);for(let p of[-1,1])A([u(p*Nt,0,0),u(p*Nt,0,-fi),u(p*Nt,h,-fi),u(p*Nt,zs,0)],10,12,14,16);let f=new We(ff(l),c);return f.castShadow=!1,n.add(f),n.userData.mesh=f,n.userData.net=o,n.userData.look=p=>{e.color.set(p.goal||"#ffffff"),e.emissive.set(p.shine?"#ffffff":p.goal?"#000000":"#3a4250"),e.emissiveIntensity=p.shine||1,e.metalness=p.steel?.85:.05,e.roughness=p.steel?.22:p.goal&&!p.shine?.8:.28},n}function E2(n,e){let t=new Cs,i=a=>new Te(a);t.add(new We(new Fi(10,24,16),new Pt({side:$t,uniforms:{t:{value:i(e.top)},m:{value:i(e.mid)},l:{value:i(e.low)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 t,m,l;void main(){float y=normalize(d).y;vec3 c=y>0.?mix(mix(l,m,smoothstep(0.,.25,y)),t,smoothstep(.2,.8,y)):mix(l*.5,vec3(.07,.17,.05),smoothstep(0.,-.2,y));gl_FragColor=vec4(c,1.);}"})));for(let[a,o]of[[7,5],[-7,5],[7,-4],[-7,-4]]){let c=new We(new kt(2.6,1.3),new Ut({side:Bt,color:new Te(13,12.5,11.5).multiplyScalar(.35+.65*e.lamps)}));c.position.set(a,5,o),c.lookAt(0,0,0),t.add(c)}let s=new Us(n),r=s.fromScene(t,.02).texture;return s.dispose(),r}function C2(n){let e=new Ht,t=["#f0b01c","#e2503c","#1fa088"],i=new kt(3.4,1.9,14,4).translate(1.7,0,0),s=new Mi(.06,.06,5,6),r=new Ui({color:"#cfd6e0",fog:!1}),a=t.map(o=>{let c=new Ui({color:o,side:Bt,emissive:o,emissiveIntensity:.28});return c.onBeforeCompile=l=>{l.uniforms.uTime=n,l.vertexShader=`uniform float uTime;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float k=position.x/3.4;transformed.z+=sin(uTime*7.+position.x*2.2+modelMatrix[3][0])*.30*k;transformed.y+=sin(uTime*5.+position.x*1.6)*.10*k-.25*k*k;`)},c});for(let o=0;o<9;o++){let c=-28+o*7,l=new We(s,r),A=new We(i,a[o%3]);l.position.set(c,11.6,-14.6),A.position.set(c,13.1,-14.6),e.add(l,A)}return e}function Jm(n,e){let t=.2,i=null,s=null,r=null,a=new Cs,o=E2(n,{top:2765944,mid:8030398,low:16765088,lamps:1});a.environment=o;let c=new bo(16777215,4482594,1);a.add(c);let l=new Is(16777215,2.5);l.castShadow=e.shadows,l.shadow.mapSize.set(e.shadowSize,e.shadowSize),l.shadow.bias=-4e-4,l.shadow.normalBias=.03,l.shadow.radius=3;let A=l.shadow.camera;A.near=1,A.far=160,A.left=-24,A.right=24,A.top=24,A.bottom=-24,a.add(l,l.target);let u=_2();a.add(u);let h=S2();a.add(h),a.add(pm([[-7.4,-3.2,.34,"w",.3,4.6],[7.4,-3.2,-.34,"w",.3,4.6],[-13,7,1.1,"s",.3,2.2],[13,7,-1.1,"s",.3,2.2]]));let f={value:0},p={time:{value:0},hype:{value:.1}},g=new I,m=null,d="",b=1,y=null,x=null,S=[{visible:!0,userData:{share(F){b=F;let Q=m&&m.G;Q&&Q.fan&&(Q.fan.geometry.instanceCount=Math.floor(Q.fan.userData.n*F))}}}],E=null,v={t:{value:0},k:{value:1},w:{value:0}};function M(F){if(F&&!E){let z=new pt,V=new Float32Array(1100*3),Y=y2(17);for(let re=0;re<1100*3;re++)V[re]=Y();z.setAttribute("position",new Ze(V,3)),E=new ho(z,new Pt({transparent:!0,depthWrite:!1,uniforms:v,vertexShader:"uniform float t,k,w;varying float a;void main(){vec3 c=cameraPosition,s=vec3(34.,15.,34.);float v=k>1.5?15.:1.5;vec3 q=position*s;q.y-=t*v*(.8+.4*position.x);q.x+=w*t*(k>1.5?1.4:.8)+(k>1.5?0.:sin(t*.8+position.z*40.)*.6);vec3 o=c+vec3(0.,1.,-12.)-s*.5;q=o+mod(q-o,s);vec4 m=viewMatrix*vec4(q,1.);a=smoothstep(.6,3.,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=clamp((k>1.5?150.:62.)/-m.z,1.5,k>1.5?26.:9.);}",fragmentShader:"uniform float k;varying float a;void main(){vec2 p=gl_PointCoord*2.-1.;float d=k>1.5?(1.-smoothstep(.02,.10,abs(p.x)))*(1.-abs(p.y))*.42:(1.-smoothstep(.35,1.,length(p)))*.9;gl_FragColor=vec4(k>1.5?vec3(.78,.88,1.):vec3(1.),d*a);if(gl_FragColor.a<.01)discard;}"})),E.frustumCulled=!1,a.add(E)}E&&(E.visible=!!F,v.k.value=F||1)}function L(F){let Q=F.l,z=[],V=[],Y=K=>(a.add(K),z.push(K),K),re={gone:!1,G:null,p:F,sky:null,env:null,flash:0},Re=new Rs(new Uint8Array(4),1,1);Re.needsUpdate=!0,V.push(Re);let J=30.9,oe=-4,ue=74,Ee=qm(F,Q,J-1.5,(ue-oe)/2-1.5,Re,{n:J/5.5,along:1,at:[0,(oe+ue)/2]}),ae=new We(new kt(J*2,ue-oe).rotateX(-Math.PI/2).translate(0,0,(oe+ue)/2),Ee);ae.receiveShadow=!0,Y(ae);let Fe=Y(new We(new kt(400,400).rotateX(-Math.PI/2).translate(0,-.3,0),new Ui({color:F.grass[0]})));if(re.sky=Y(Jo(Q)),re.sky.userData.done=()=>{re.gone||(re.env=Wm(n,Q),a.environment=re.env.texture)},Q.earth){let[K,$,me,we]=Q.earth,He=Y(new We(new kt(1,1),new Ut({transparent:!0,fog:!1,depthWrite:!1}))),it=new I(K,$,me).normalize().multiplyScalar(560);He.visible=!1,He.renderOrder=-8,He.frustumCulled=!1,He.scale.setScalar(560*we*2),xa("earth").then(gt=>{gt&&!re.gone&&(He.material.map=gt,He.material.needsUpdate=!0,He.visible=!0,V.push(gt))}),He.onBeforeRender=(gt,tt,Oe)=>{He.position.copy(Oe.position).add(it),He.quaternion.copy(Oe.quaternion),He.updateMatrixWorld(),He.modelViewMatrix.multiplyMatrices(Oe.matrixWorldInverse,He.matrixWorld)}}F.flags&&Y(C2(p.time));let wt=Xm(F.pack,Q,p,(navigator.deviceMemory||8)<=3?3:0).then(K=>{if(re.gone){K.G.traverse($=>$.geometry&&$.geometry.dispose());for(let $ of K.own)$.dispose();return}re.G=K,Y(K.G),Fe.visible=!1,Ee.userData.sun(K.sm,K.J.sun),S[0].userData.share(b);for(let $ of K.J.marks.glow||[]){let me=new oo(new $r({map:x||(x=T2()),color:$[4]||"#ffffff",blending:Si,depthWrite:!1,fog:!1,opacity:$[5]||1}));me.position.set($[0],$[1],$[2]),me.scale.setScalar($[3]),Y(me)}}).catch(K=>console.warn("ground",K));return re.ready=Promise.race([wt,new Promise(K=>setTimeout(K,2e4))]),re.dispose=()=>{re.gone=!0;for(let K of z)a.remove(K),K.traverse($=>{$.geometry&&$.geometry.dispose();let me=$.material;me&&(me.map&&me.map!==x&&me.map.dispose(),me.dispose())});for(let K of V)K.dispose();if(re.G)for(let K of re.G.own)K.dispose();re.env&&(a.environment===re.env.texture&&(a.environment=o),re.env.dispose())},re}function C(F){if(NA[F]||(F="day"),F===d)return;d=F;let Q=NA[F],z=Q.l;m&&m.dispose(),m=L(Q);{let V=n.domElement,Y=m;V.style.transition="none",V.style.opacity=0,Y.ready.then(()=>{Y.gone||(V.style.transition="opacity .45s",V.style.opacity=1)})}a.fog=new so(z.fog,z.near,z.far),c.color.set(Q.hemi[0]),c.groundColor.set(Q.hemi[1]),c.intensity=Q.hemi[2],l.color.set(z.col),l.intensity=z.int,l.userData.dir=new I(...z.sun).normalize(),u.material.color.set(Q.line||"#f6f6ee"),u.material.emissive.set(Q.glow?Q.line:"#000000"),u.material.emissiveIntensity=1.1,h.userData.look(Q),n.toneMappingExposure=Q.ex,a.environmentIntensity=Q.env,t=Q.bloom,i&&(i.strength=Q.bloom),M(Q.fall)}function P(F,Q){let z=l.userData.dir||new I(.4,.75,-.55);l.target.position.copy(F),l.position.copy(F).addScaledVector(z,70),A.left=-Q,A.right=Q,A.top=Q,A.bottom=-Q,A.updateProjectionMatrix()}let U=0,O=0;function R(F,Q){let z=h.userData.net;z.uHit.value.set(F[0],F[1],F[2]);let V=new I(Q[0],Q[1]*.4,Q[2]);V.lengthSq()<.01&&V.set(0,0,-1),V.normalize(),z.uDir.value.copy(V),O=Math.min(9,2+Math.hypot(...Q)*.35)}function H(F,Q){if(v.t.value=F,p.time.value=F,Os.value=F,p.hype.value+=(Math.max(.1,f.value)-p.hype.value)*Math.min(1,Q*5),m&&m.G&&m.G.wet&&y&&(y.getWorldDirection(g),m.G.wet(y.position,g)),m&&m.p.flash){let z=F*.11%1,V=z<.012||z>.02&&z<.034?1:0;m.flash+=(V-m.flash)*Math.min(1,Q*(V?40:9)),m.sky.material.uniforms.k.value=m.p.l.k*(1+m.flash*1.5),c.intensity=m.p.hemi[2]*(1+m.flash*.8)}O+=(-U*60-O*7)*Q,U+=O*Q,h.userData.net.uAmp.value=U}function G(F,Q){if(F===a&&(y=Q),e.still)return;if(e.glow===!1)return n.render(F,Q);s||(s=new DA(n,new Vt(4,4,{type:en,samples:4})),r=new LA(F,Q),i=new ba(new Ce(256,256),t,.55,.95),s.addPass(r),s.addPass(i),s.addPass(new IA));let z=n.getSize(new Ce),V=n.getPixelRatio(),Y=z.x+"/"+z.y+"/"+V;Y!==s.k&&(s.k=Y,s.setPixelRatio(V),s.setSize(z.x,z.y)),r.scene=F,r.camera=Q,i.strength=F===a?t:.16,s.render()}return{render:G,quality:e,goal:h,screen:{visible:!0},crowd:S,scene:a,setSky:C,get ready(){return m?m.ready:Promise.resolve()},info:()=>({place:m,name:d}),wind:F=>{v.w.value=F},aimShadow:P,netHit:R,update:H,cheer:f,sun:l}}var Nt,zs,fr,fi,Ef,w2,Gs,kA,NA,T2,Km=Ke(()=>{mm();Wt();vm();ym();wm();Sm();Tm();Ym();Nt=3.66,zs=2.44,fr=.06,fi=2;Ef=105;w2=n=>.262-Math.atan2(n[0],-n[2])/(Math.PI*2),Gs=(n,e,t)=>({pack:n,bloom:.12,ex:1,env:.7,share:1,...e,l:{leaf:"leaf",near:120,far:1200,mo:[0,0,0],...t,off:t.off??w2(t.sun)}}),kA={mk:.01,open:1},NA={day:Gs("gl_academy",{ex:1.02,bloom:.08,grass:["#3a7420","#54922e"],hemi:["#e4f0ff","#54703a",.75]},{sky:"sky",sun:[-.66,.62,.4],col:"#fff0cc",int:3.4,hz:[.62,.78,.92],fog:"#cfe2ee",gnd:"#5a7a34"}),snow:Gs("gl_north",{ex:.94,bloom:.05,env:.8,grass:["#437f2c","#5a9a38"],frost:1,hemi:["#dfeaff","#8a9a86",1],fall:1,line:"#ffffff"},{sky:"sky",sun:[-.82,.44,-.36],col:"#fff0d8",int:3.6,hz:[.7,.83,.96],fog:"#d4e4f4",leaf:"leaf-frost",gnd:"#8a9a90"}),sunset:Gs("gl_dusk",{ex:1.05,bloom:.2,env:1.3,grass:["#3f7a1e","#5b9a2a"],hemi:["#ffdcc8","#4a6030",.85],lamp:1},{sky:"sky3",off:.283,sun:[.45,.8,.45],col:"#fff0dc",int:3.3,...kA,k:.62,hz:[.42,.24,.22],fog:"#4a3444",gnd:"#4a6a2c",fan:"#f0e4dc"}),storm:Gs("gl_storm",{ex:1.05,bloom:.2,env:1.5,grass:["#1f5a20","#2c7030"],wet:1,hemi:["#c0d0e4","#30503a",.9],fall:2,lamp:1,flags:1,flash:1},{sky:"sky5",sun:[-.4,.8,.45],col:"#e4eefc",int:2.7,...kA,k:1.05,hz:[.1,.12,.17],fog:"#2a3444",gnd:"#24503a",fan:"#ccd6e2"}),beach:Gs("gl_beach",{ex:.98,bloom:.04,env:.55,grass:["#cfa766","#d3ac6c"],tex:"sand",bump:1.6,line:"#1f56d8",goal:"#b98a4e",hemi:["#eaf6ff","#c8a870",.62]},{sky:"sky",sun:[-.46,.78,.42],col:"#fff2d8",int:3,hz:[.62,.82,.95],fog:"#cfe6ee",leaf:"leaf-bay",gnd:"#d8b884"}),night:Gs("gl_city",{ex:1.06,bloom:.16,env:2,grass:["#377a22","#4d962c"],hemi:["#c8d8ff","#4a7038",.95],lamp:1},{sky:"sky4",sun:[.35,.85,.45],col:"#f4f7ff",int:3.3,...kA,k:1.2,hz:[.03,.055,.13],fog:"#20335a",far:700,gnd:"#3a6a2c",fan:"#e4eaf8"}),neon:Gs("gl_neon",{ex:1.08,bloom:.26,env:1.7,grass:["#0d4a1e","#115624"],wet:.8,line:"#46f4ff",glow:1,goal:"#ffffff",shine:1.3,hemi:["#a8b4ff","#2a4a4a",.8],lamp:1},{sky:"sky4",sun:[.25,.85,.45],col:"#e8e6ff",int:3,...kA,k:1.25,hz:[.06,.035,.15],fog:"#2a1c5a",far:620,gnd:"#1a4a3a",fan:"#d8d4f4"}),moon:Gs("gl_moon",{ex:1.05,bloom:.08,env:.6,grass:["#70727b","#74767f"],tex:"sand",bump:1.3,goal:"#cfd6e0",steel:1,hemi:["#8a94b4","#6a6a70",.6]},{sky:"none",stars:1,sun:[-.62,.52,.5],col:"#ffffff",int:3.5,mo:[1,1,1],hz:[.004,.005,.012],fog:"#05060c",near:300,far:2e3,gnd:"#70727c",earth:[-.16,.235,-.96,.085]})};NA.duel={...NA.sunset,pack:"gl_duel"};T2=()=>{let n=jm(64,64),e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(235,242,255,.9)"),t.addColorStop(.25,"rgba(200,215,255,.22)"),t.addColorStop(1,"rgba(200,215,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new jn(n)}});function tg(n){let e=ya(n),t=OA(),i={level:t&&Number.isFinite(t.level)?t.level:1};for(let s in Zm.kian){let r=t&&t.heroes[e]&&t.heroes[e].skills?+t.heroes[e].skills[s]:NaN,a=t&&t.coach?+t.coach[s]:0;i[s]=Math.min(10,Math.max(1,Number.isFinite(r)?r:Zm[e][s])+(a>0?Math.min(2,a):0))}return i}function zA(n){let e=tg(n),t=i=>Math.max(-.15,Math.min(1,(i-3)/7));return{shot:t(e.shot),dribble:t(e.dribble),pass:t(e.pass),speed:t(e.speed),level:e.level}}function P2(n,e){let t=OA(),i=ya(e),s=t&&t.heroes[i];if(!s||!(s.free>0)||!ig.some(r=>r[0]===n)||!(s.skills[n]<(t.max||8)))return!1;s.free--,s.skills[n]++;try{let r=JSON.parse(localStorage.getItem($m())||"[]");r.push([i,n]),localStorage.setItem($m(),JSON.stringify(r)),localStorage.setItem("kickademy.growth."+Ko(),JSON.stringify(t))}catch{return!1}return!0}function sg(n,e){let t=OA();if(!t)return"";let i=ya(n),s=t.heroes[i];if(!s||!s.skills)return"";let r=t.max||8,a=tg(n),o=R2(n),c=t.next?Math.max(4,Math.min(100,Math.round((t.xp-t.from)/(t.next-t.from)*100))):100;return`<div class="hg-top"><b>Level ${a.level}</b>${o?`<p class="hg-free"><b>${o}</b> skill point${o>1?"s":""}! Tap +</p>`:`<span>${t.next?`${t.next-t.xp} XP to level ${a.level+1}`:"Top level!"}</span>`}</div><div class="hg-bar"><i style="width:${c}%"></i></div>${ig.map(([l,A])=>{let u=+s.skills[l]||0,h=a[l]-u;return`<div class="hg-row ${e===l?"up":""}"><b>${A}</b><span role="img" aria-label="${A} ${a[l]} of ${r+2}">${Array.from({length:r+2},(f,p)=>`<i class="${p<u?"on":p<u+h?"co":""}"></i>`).join("")}</span>${o?`<button type="button" data-grow="${l}" ${u>=r?"disabled":""} aria-label="Add a point to ${A}">${u>=r?"Max":"+"}</button>`:""}</div>`}).join("")}`}function rg(n,e="../street-3v3/"){if(!document.getElementById("heroCss")){let i=document.createElement("style");i.id="heroCss",i.textContent=B2,document.head.append(i)}let t=ya(n);return`<div class="hpick"><div class="heroes" role="group" aria-label="Choose your player">${dr.map(i=>`<button type="button" data-hero="${i.id}" aria-pressed="${i.id===t}"><img src="${e}hero-${i.id}.webp" alt="" width="160" height="160">${i.name}<small>${i.role}</small></button>`).join("")}</div><div class="hgrow" data-first="${n||""}">${sg(n)}</div></div>`}var dr,Tf,Ko,eg,Zm,OA,ya,ng,Hs,ig,$m,R2,B2,Cf=Ke(()=>{dr=[{id:"kian",name:"Kian",role:"Finisher",look:{head:"kian",skin:"#e3ae85",hair:"short",hairColor:"#2b1b12",iris:"#5a3518",girl:0}},{id:"zuri",name:"Zuri",role:"Rocket",look:{head:"zuri",skin:"#6a3d25",hair:"puffs",hairColor:"#15100e",iris:"#3f2412",girl:1}},{id:"mika",name:"Mika",role:"Wizard",look:{head:"mika",skin:"#eebf96",hair:"side",hairColor:"#17130f",iris:"#3a2414",girl:0}},{id:"ruby",name:"Ruby",role:"Playmaker",look:{head:"ruby",skin:"#f5cdb0",hair:"tail",hairColor:"#a8481c",iris:"#3f7d4a",girl:1,freckles:1}}],Tf=null,Ko=()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}},eg=()=>"kickademy.hero."+Ko(),Zm={kian:{shot:5,dribble:3,pass:2,speed:3},zuri:{shot:3,dribble:3,pass:2,speed:5},mika:{shot:2,dribble:5,pass:3,speed:3},ruby:{shot:3,dribble:2,pass:5,speed:3}},OA=()=>{try{let n=JSON.parse(localStorage.getItem("kickademy.growth."+Ko())||"null");return n&&typeof n=="object"&&n.heroes?n:null}catch{return null}};ya=(n="kian")=>{let e=Tf;try{e=localStorage.getItem(eg())||Tf}catch{}return dr.some(t=>t.id===e)?e:n},ng=n=>{if(dr.some(e=>e.id===n)){Tf=n;try{localStorage.setItem(eg(),n),localStorage.setItem("kickademy.heroNew."+Ko(),"1")}catch{}}},Hs=n=>{let e=ya(n);return dr.find(t=>t.id===e)},ig=[["shot","Shot"],["dribble","Dribble"],["pass","Pass"],["speed","Speed"]],$m=()=>"kickademy.spend."+Ko(),R2=n=>{let e=OA(),t=e&&e.heroes[ya(n)];return t&&t.free>0?+t.free:0};typeof document<"u"&&document.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-grow]");if(!e)return;let t=e.closest(".hgrow");P2(e.dataset.grow,t.dataset.first||void 0)&&(t.innerHTML=sg(t.dataset.first||void 0,e.dataset.grow),dispatchEvent(new Event("kickademy:grow")))});B2='.heroes{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.heroes button{padding:0 0 6px;border:3px solid transparent;border-radius:16px;overflow:hidden;background:#ffffff1c;color:#fff;font:400 15px/1.15 "Lilita One","Lilita",sans-serif;min-height:0;height:auto;width:auto;display:block;text-align:center;touch-action:manipulation;box-shadow:none}.heroes img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;margin-bottom:4px}.heroes small{display:block;font:700 11px/1.1 Nunito,sans-serif;opacity:.85}.heroes button[aria-pressed=true]{border-color:#ffd23f;background:#ffd23f;color:#1b1f3a}@media(max-height:480px){.heroes{gap:6px}.heroes img{aspect-ratio:1.7;object-position:50% 34%;margin-bottom:2px}.heroes button{font-size:13px;padding-bottom:4px}.heroes small{display:none}}.hpick{display:grid;gap:8px;min-width:0}.hgrow{display:grid;gap:5px;padding:10px 12px;border-radius:16px;background:#0b102e66;color:#fff;text-align:left;font:800 13px/1.2 Nunito,sans-serif}.hgrow:empty{display:none}.hgrow p{margin:0}.hg-top{display:flex;justify-content:space-between;align-items:center;gap:8px}.hg-top>b{font:400 18px/1 "Lilita One","Lilita",sans-serif;color:#ffd23f}.hg-bar{height:9px;border-radius:6px;background:#0006;overflow:hidden}.hg-bar i{display:block;height:100%;border-radius:6px;background:#ffd23f}.hgrow .hg-free{background:#ffd23f;color:#1b1f3a;border-radius:10px;padding:4px 10px;font-size:14px;line-height:1.2}.hg-row{display:flex;align-items:center;gap:8px;min-height:22px}.hg-row>b{width:58px;flex:none;font:400 15px/1 "Lilita One","Lilita",sans-serif}.hg-row>span{flex:1;display:flex;gap:3px}.hg-row>span i{flex:1;height:9px;border-radius:5px;background:#ffffff30}.hg-row>span i.on{background:#ffd23f}.hg-row>span i.co{background:#7cf2c0}.hgrow .hg-row button{flex:none;width:46px;min-width:0;height:44px;min-height:0;padding:0;margin:0;border:0;border-radius:13px;background:#ffd23f;color:#1b1f3a;font:400 24px/1 "Lilita One","Lilita",sans-serif;box-shadow:0 3px 0 #b98a10;touch-action:manipulation}.hgrow .hg-row button[disabled]{background:#ffffff30;color:#fff;box-shadow:none;font-size:14px}@media(max-height:480px){.hgrow{grid-template-columns:1fr 1fr;gap:4px 12px;padding:8px 10px}.hg-top,.hg-bar{grid-column:1/-1}.hg-bar{height:7px}.hgrow .hg-row button{height:40px}.hg-row{display:grid;grid-template-columns:1fr auto;gap:3px 8px;align-items:center}.hg-row>b{width:auto;font-size:14px;align-self:end}.hg-row>span{gap:2px;grid-column:1;align-self:start;width:100%}.hg-row>span i{height:7px}.hgrow .hg-row button{grid-column:2;grid-row:1/3}}@media (prefers-reduced-motion:no-preference){.hg-row.up{animation:hgup .6s}@keyframes hgup{35%{transform:scale(1.05);filter:brightness(1.5)}}}'});var Zo=Ke(()=>{of()});var Ff={};Xv(Ff,{CONTACT:()=>og,DIVE_AT:()=>N2,KICKLEN:()=>U2,angle:()=>D2,cheer:()=>If,dive:()=>O2,holdBall:()=>z2,idle:()=>di,key:()=>mt,lerpPose:()=>Lf,mix:()=>Ae,poke:()=>V2,run:()=>I2,sat:()=>Ot,slide:()=>H2,ss:()=>se,stepover:()=>W2,strideRate:()=>F2,strike:()=>k2,stumble:()=>Q2,throwBall:()=>G2});function mt(n,e){if(e<=n[0][0])return n[0][1];let t=n.length;if(e>=n[t-1][0])return n[t-1][1];let i=0;for(;e>n[i+1][0];)i++;let[s,r]=n[i],[a,o]=n[i+1],c=a-s,l=(e-s)/c,A=i?(o-n[i-1][1])/(a-n[i-1][0])*c:0,u=i<t-2?(n[i+2][1]-r)/(n[i+2][0]-s)*c:0;return r+l*(A+l*(-3*r+3*o-2*A-u+l*(2*r-2*o+A+u)))}function di(n,e,t=0,i=0){let s=Gn(e*2.1+t*3);n.set(Tn());let r=.03+i*.05;n[B.py]=-.035-i*.13+s*.004,n[B.px]=Gn(e*.9+t)*.012,n[B.cpitch]=.05+i*.42+s*.012,n[B.ppitch]=i*.22,n[B.hpitch]=-i*.05,n[B.pz]=-i*.05;for(let[a,o]of[[B.L,1],[B.R,-1]])n[a]=o*(.105+r),n[a+1]=It,n[a+2]=o*.03,n[a+4]=.22,n[a+6]=.2;for(let a of[B.AL,B.AR])n[a]=.12+i*.55+s*.02,n[a+1]=.16+i*.42,n[a+3]=.35+i*.55,n[a+2]=.3;return n}function L2(n,e,t,i,s){if(n<e){let r=n/e;Ci.d=Ae(t,-t,r);let a=se(.62,1,r);Ci.y=It+a*(.055+.045*s),Ci.t=a*(.75+.25*s)-se(.22,0,r)*(.28-.1*s)}else{let r=(n-e)/(1-e),a=r*r*(3-2*r)*.75+r*.25;Ci.d=Ae(-t,t*(1+.12*s*(1-r)),a);let o=Gn(ti*Df(1,r*1.18))*(1-r*.35);Ci.y=It+.1*(1-se(0,.25,r))*1+i*o,Ci.t=Ae(1,-.28,se(.1,.75,r))+s*.55*o*(1-r)}}function I2(n,e,t,i,s,r={}){let a=se(1.2,5.2,e),o=.42+.17*e,c=Ae(.6,.36,se(.5,5,e)),l=o*c,A=Ae(.07,.36,a);n.set(Tn());let u=Pf(wa*2*s),h=r.low||0,f=0;for(let[g,m]of[[B.L,1],[B.R,-1]]){let d=(s+f++*.5)%1;L2(d,c,l,A,a);let b=Ae(.095,.052,a)+Bf(t)*.05;n[g]=m*b+t*Ci.d,n[g+2]=i*Ci.d+.02*a,n[g+1]=Ci.y,n[g+3]=Ci.t*i,n[g+4]=.1,n[g+6]=.06,ag[f-1]=Ci.d/l}let p=ag[0];n[B.py]=-.04-.035*a+.024*a*-u*-1+.008*u-h*.08,n[B.pz]=-.02*a,n[B.pyaw]=-p*.17*a*i,n[B.ppitch]=.1*a,n[B.proll]=.05*a*Gn(wa*s+.6),n[B.cpitch]=Ae(.05,.27,a)*GA(.25,i)+h*.25,n[B.cyaw]=p*.24*(.3+.7*a)*i,n[B.croll]=-n[B.proll]*.7,n[B.hpitch]=.02,n[B.hyaw]=0;for(let[g,m]of[[B.AL,-1],[B.AR,1]]){let d=m*p;n[g]=.12*a+d*Ae(.28,.92,a),n[g+1]=Ae(.14,.2,a)+(d<0?.1*a:0),n[g+3]=Ae(.35,1.55,a)+(d>0?.25*a:-.15*a),n[g+2]=.35*a+(d>0?.35*a:0)}return n}function k2(n,e,t){let i=og[e.style],s=e.foot,r=s>0?B.L:B.R,a=s>0?B.R:B.L,o=s>0?B.AR:B.AL,c=s>0?B.AL:B.AR,l=t/i,A=e.pow??.8,u=Gn(e.dir),h=Pf(e.dir),f=h,p=-u,g=(H,G)=>[e.bx+u*H+f*G,e.bz+h*H+p*G],m=e.style,d=m==="curl"?1:m==="pass"?1.25:0,b=g(-.03,-s*.21);n[a]=b[0],n[a+2]=b[1]-(e.slip||0),n[a+1]=It+.05*(1-se(.1,.5,l))+(l>1.5?.05*se(1.5,2,l)*A:0),n[a+3]=-.18*(1-se(.2,.55,l))+.5*se(1.35,2,l)*A,n[a+4]=-s*-e.dir*1+0,n[a+6]=.1;let y,x,S,E,v,M=0;m==="pass"?(y=mt([[0,-.18],[.55,-.42],[1,-.1],[1.5,.24],[2.2,.34],[2.9,.05]],l),x=mt([[0,s*.06],[1,0],[2.9,s*.1]],l),S=mt([[0,It],[.55,.2],[1,.125],[1.5,.17],[2.2,.24],[2.9,It]],l),E=-.12,v=se(.2,.8,l)*(1-se(1.8,2.8,l))*78*Rf):m==="curl"?(y=mt([[0,-.2],[.55,-.62],[.82,-.38],[1,-.11],[1.35,.3],[1.9,.5],[2.6,.38],[3.2,.05]],l),x=mt([[0,s*.08],[.55,s*.24],[1,s*.015],[1.35,-s*.16],[1.9,-s*.34],[2.6,-s*.22],[3.2,s*.1]],l),S=mt([[0,It],[.55,.4],[.82,.24],[1,.135],[1.35,.33],[1.9,.62],[2.6,.35],[3.2,It]],l),E=mt([[0,0],[.55,.7],[1,.12],[1.9,-.1],[3.2,0]],l),v=se(.3,.9,l)*(1-se(1.3,2.4,l))*52*Rf,M=-.18*se(.6,1,l)*(1-se(1.3,2,l))):m==="chip"?(y=mt([[0,-.2],[.55,-.5],[1,-.1],[1.35,.1],[1.9,.16],[2.8,.05]],l),x=0,S=mt([[0,It],[.55,.32],[1,.1],[1.35,.26],[1.9,.34],[2.8,It]],l),E=mt([[0,0],[.55,.6],[1,.05],[1.35,-.55],[2.8,0]],l),v=.12):(y=mt([[0,-.2],[.5,-.66],[.8,-.44],[1,-.115],[1.3,.36],[1.75,.62],[2.5,.42],[3.1,.05]],l),x=mt([[0,s*.08],[.5,s*.16],[1,s*.01],[1.75,-s*.14],[3.1,s*.1]],l),S=mt([[0,It],[.5,.5],[.8,.3],[1,.165],[1.3,.4],[1.75,.74+.12*A],[2.5,.38],[3.1,It]],l),E=mt([[0,0],[.5,1.25],[.85,1.05],[1,.88],[1.3,.8],[1.75,.35],[3.1,0]],l),v=se(.4,.9,l)*(1-se(1.2,2,l))*.24);let L=g(y,x);n[r]=L[0],n[r+2]=L[1],n[r+1]=GA(It*.8,S),n[r+3]=E,n[r+4]=v+s*e.dir,n[r+5]=M,n[r+6]=v*.62+.12*se(.2,.6,l)*(1-se(.9,1.2,l));let C=m==="pass"?.45:m==="chip"?.6:1,P=mt([[0,0],[.5,-.62],[1,.08],[1.6,.55],[3,0]],l)*C;n[B.pyaw]=e.dir*.8-s*-1*P*-1,n[B.cyaw]=e.dir*.7+s*mt([[0,0],[.5,.42],[1,-.05],[1.6,-.42],[3,0]],l)*C*1;let U=b[0]*.62,O=b[1]*.55;n[B.px]=Ae(n[B.px],U,se(0,.6,l)*(1-se(2,3,l))),n[B.pz]=Ae(n[B.pz],O-.13*se(.1,.6,l)*C+.12*se(1,1.7,l)*C,se(0,.6,l)*(1-se(2.2,3,l))),n[B.py]=-.075-.03*se(0,.7,l)*(1-se(1,1.6,l))+.03*se(1.1,1.8,l)*(1-se(2,2.8,l))*A,n[B.ppitch]=mt([[0,.08],[.5,.16],[1,-.1],[1.7,-.26*C],[3,.03]],l),n[B.proll]=s*mt([[0,0],[.6,.16],[1,.22],[1.8,.14],[3,0]],l)*C*(m==="curl"?1.35:1),n[B.cpitch]=mt([[0,.12],[.5,.05],[1,.26],[1.7,.2],[3,.08]],l)*(e.h>.5?.4:1)-(e.h>.5?.1*se(.6,1.2,l):0),n[B.croll]=s*mt([[0,0],[.6,.14],[1,.24],[1.8,.12],[3,0]],l)*C*(m==="curl"?1.5:1),n[B.hyaw]=e.dir*.5*se(1.2,1.9,l),n[B.hpitch]=.42*se(.1,.5,l)*(1-se(1.25,1.7,l));let R=C;return n[o]=mt([[0,.2],[.5,.35],[1,.25],[1.7,.5],[3,.2]],l),n[o+1]=mt([[0,.3],[.5,1.35],[1,1.05],[1.7,.45],[3,.2]],l)*R+(1-R)*.4,n[o+3]=mt([[0,.6],[.5,.35],[1.7,1],[3,.5]],l),n[o+2]=0,n[c]=mt([[0,.1],[.5,.55],[1,-.5],[1.7,-1],[3,.1]],l)*R,n[c+1]=mt([[0,.2],[1,.6],[1.7,.8],[3,.2]],l)*R,n[c+3]=.55,n[c+2]=0,n}function O2(n,e,t){let i=e.dir<0?-1:1,s=Bf(e.dir),r=se(0,.16,t),a=se(.12,.36,t),o=se(.42,.66,t),c=se(1.25,1.8,t),l=s*(72+14*o)*Rf*a*(1-c);di(n,t,0,.9*(1-c));let A=e.high*.62*Gn(ti*Ot((t-.12)/.62))*s+(1-s)*e.high*.35*Gn(ti*Ot((t-.1)/.6)),u=s*(1-c);n[B.rroll]=-i*l,n[B.ry]=A+u*Ae(0,.115,a)*1;let h=i>0?B.L:B.R,f=i>0?B.R:B.L;return n[B.py]=Ae(n[B.py],-.05,a*u)-.08*r*(1-a),n[h+1]=Ae(n[h+1],.16,a*u),n[h+2]=Ae(n[h+2],-.18,a*u),n[h+3]=Ae(0,.7,a*u),n[f+1]=Ae(n[f+1],.34,a*u),n[f]=Ae(n[f],i*-.12,a*u),n[f+2]=Ae(n[f+2],.1,a*u),n[f+3]=Ae(0,.5,a*u),n[B.cpitch]=Ae(n[B.cpitch],.12,a),n[B.croll]=-i*.22*a*u,n[B.hpitch]=0,n[B.hold]=se(.06,.28,t)*(1-c),n[B.hx]=Ae(0,i*.05,s*a),n[B.hy]=Ae(.95+e.high*.75,1.72,s*a),n[B.hz]=Ae(.36,.2,a),n[B.spread]=.1,n}function z2(n,e=1){return n[B.hold]=e,n[B.hx]=0,n[B.hy]=1.02,n[B.hz]=.27,n[B.spread]=.105,n[B.cpitch]=GA(n[B.cpitch],.1),n}function G2(n,e){let t=e/.5;return di(n,e),n[B.AR]=mt([[0,.6],[.4,-2.2],[.55,-3],[.75,1.4],[1,.6]].map(i=>[i[0],i[1]]),t),n[B.AR]=mt([[0,1.2],[.45,2.75],[.7,1.5],[1,.3]],t),n[B.AR+3]=mt([[0,1],[.45,1.3],[.68,.1],[1,.4]],t),n[B.AR+1]=.25,n[B.AL]=mt([[0,.8],[.4,1.3],[.8,-.3],[1,0]],t),n[B.cyaw]=mt([[0,0],[.45,-.55],[.75,.5],[1,0]],t),n[B.cpitch]=mt([[0,.05],[.45,-.12],[.75,.32],[1,.05]],t),n[B.L+2]=.18,n[B.R+2]=-.16,n}function H2(n,e,t){let i=se(0,.16,t),s=se(.55,.95,t),r=i*(1-s),a=e.foot||1,o=a>0?B.L:B.R,c=a>0?B.R:B.L;return di(n,t),n[B.py]=Ae(n[B.py],-.6,r),n[B.pz]=-.28*r,n[B.ppitch]=-.85*r,n[B.cpitch]=Ae(.05,-.52,r),n[B.hpitch]=.1,n[B.proll]=a*.25*r,n[o]=Ae(n[o],a*.04,r),n[o+1]=Ae(It,.13,r),n[o+2]=Ae(0,.52,r),n[o+3]=Ae(0,-.5,r),n[c]=Ae(n[c],-a*.12,r),n[c+1]=Ae(It,.1,r),n[c+2]=Ae(0,.1,r),n[c+3]=Ae(0,.5,r),n[c+6]=.9*r,n[B.AL]=Ae(.1,-.7,r),n[B.AR]=Ae(.1,-.7,r),n[B.AL+1]=n[B.AR+1]=Ae(.2,.85,r),n[B.AL+3]=n[B.AR+3]=.35,n}function V2(n,e,t){let i=se(0,.1,t)*(1-se(.22,.42,t)),s=e.foot>0?B.L:B.R;return n[s]=Ae(n[s],e.bx,i),n[s+2]=Ae(n[s+2],Df(.55,e.bz),i),n[s+1]=Ae(n[s+1],.12,i),n[s+3]=Ae(n[s+3],-.1,i),n[B.py]-=.1*i,n[B.pz]+=.1*i,n[B.cpitch]+=.2*i,n[B.AL+1]+=.5*i,n[B.AR+1]+=.5*i,n}function Q2(n,e){let t=Gn(ti*Ot(e/.75));return n[B.cpitch]+=.7*t,n[B.py]-=.1*t,n[B.AL]+=1.1*t,n[B.AR]+=.9*t,n[B.AL+1]+=.7*t,n[B.AR+1]+=.8*t,n[B.hpitch]+=.2*t,n}function W2(n,e,t){let i=Ot(e/.42),s=Gn(ti*i),r=t>0?B.L:B.R,a=-ti*.75+i*wa*.8;return n[r]=Ae(n[r],t*(.02+.22*Pf(a+ti*.5)),s),n[r+2]=Ae(n[r+2],.36+.17*Gn(a+ti*.5),s),n[r+1]=Ae(n[r+1],.27,s),n[r+3]=Ae(n[r+3],.3,s),n[B.pyaw]+=-t*.35*s,n[B.cyaw]+=t*.45*s,n[B.croll]+=-t*.2*s,n[B.px]+=t*.06*s,n[B.py]-=.04*s,n[B.AL+1]+=.6*s,n[B.AR+1]+=.6*s,n}function If(n,e,t,i=0){let s=t+i*.17;if(e==="jump"){let r=s*1.25%1,a=Gn(ti*Ot((r-.22)/.6));di(n,t);let o=se(0,.18,r)*(1-se(.2,.3,r))+se(.82,.9,r)*(1-se(.92,1,r));n[B.ry]=.34*a,n[B.py]-=.13*o;for(let l of[B.L,B.R])n[l+3]=.8*a,n[l+1]=It+.05*a,n[l+2]=-.14*a;let c=se(.12,.3,r)*(1-se(.85,1,r));n[B.AL]=Ae(1.2,2.9,c),n[B.AR]=Ae(1.2,2.9,c),n[B.AL+1]=n[B.AR+1]=.32,n[B.AL+3]=n[B.AR+3]=Ae(1.3,.35,c),n[B.hpitch]=-.25*a,n[B.cpitch]=-.1*a}else if(e==="slide"){let r=se(0,.3,t);di(n,t),n[B.py]=Ae(-.035,-.4,r),n[B.ppitch]=-.22*r,n[B.cpitch]=-.42*r,n[B.hpitch]=-.35*r;for(let[o,c]of[[B.L,1],[B.R,-1]])n[o]=c*Ae(.1,.16,r),n[o+2]=Ae(0,-.38,r),n[o+1]=Ae(It,.07,r),n[o+3]=1.45*r,n[o+6]=.25;let a=Gn(t*9)*.08;n[B.AL]=n[B.AR]=Ae(.2,.55+a,r),n[B.AL+1]=n[B.AR+1]=Ae(.2,1.75+a,r),n[B.AL+3]=n[B.AR+3]=Ae(.4,.35,r)}else if(e==="pump"){di(n,t);let r=Bf(Gn(s*5));n[B.py]-=.03*r,n[B.AR]=Ae(1.9,2.6,r),n[B.AR+1]=.2,n[B.AR+3]=Ae(1.7,1,r),n[B.AL]=.5,n[B.AL+3]=1.4,n[B.AL+1]=.3,n[B.cyaw]=-.25,n[B.hpitch]=-.15,n[B.croll]=.08*Gn(s*5)}else e==="sad"&&(di(n,t),n[B.cpitch]=.22,n[B.hpitch]=.55,n[B.AL]=n[B.AR]=.5,n[B.AL+1]=n[B.AR+1]=.62,n[B.AL+3]=n[B.AR+3]=1.75,n[B.AL+2]=n[B.AR+2]=.9);return n}var Gn,Pf,Bf,Df,GA,ti,LC,IC,FC,UC,wa,Ot,se,Ae,Rf,D2,Lf,ag,Ci,F2,og,U2,N2,HA=Ke(()=>{Zo();({sin:Gn,cos:Pf,abs:Bf,min:Df,max:GA,PI:ti,exp:LC,sign:IC,hypot:FC,atan2:UC}=Math),wa=ti*2,Ot=n=>Df(1,GA(0,n)),se=(n,e,t)=>(t=Ot((t-n)/(e-n)),t*t*(3-2*t)),Ae=(n,e,t)=>n+(e-n)*t,Rf=ti/180,D2=(n,e)=>{let t=(e-n)%wa;return t>ti&&(t-=wa),t<-ti&&(t+=wa),t},Lf=(n,e,t,i)=>{for(let s=0;s<B.N;s++)n[s]=e[s]+(t[s]-e[s])*i;return n};ag=[0,0],Ci={y:0,d:0,t:0};F2=n=>n/(2*(.42+.17*n)),og={laces:.24,curl:.25,pass:.16,chip:.2,volley:.24},U2={laces:.78,curl:.8,pass:.46,chip:.6,volley:.8};N2=.34});var cg,lg=Ke(()=>{cg={power:{q0:-1,n:142,d:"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"},wrap:{q0:-1,n:142,d:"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"},low:{q0:-1,n:142,d:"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"},firm:{q0:-1,n:141,d:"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"}}});function VA(n,e,t,i){let s=kf(0,Y2(e.n-1.001,(t-e.q0)*60)),r=s|0,a=s-r,o=r*Ag,c=o+Ag,l=e.d,A=h=>(l[o+h]+(l[c+h]-l[o+h])*a)/4e3,u=i>0;for(let h=0;h<41;h++)n[h]=0;for(let h=0;h<11;h++)n[h]=A(h);for(let h=0;h<7;h++)n[(u?B.L:B.R)+h]=A(11+h),n[(u?B.R:B.L)+h]=A(18+h);for(let h=0;h<4;h++)n[(u?B.AL:B.AR)+h]=A(25+h),n[(u?B.AR:B.AL)+h]=A(29+h);if(!u)for(let h of[B.px,B.pyaw,B.proll,B.cyaw,B.croll,B.hyaw,B.L,B.R])n[h]=-n[h];return[A(41)*i,A(42),A(43)*i]}function hg(n,e){let t=Tn(),i=VA(t,n,0,e),s=e>0?B.R:B.L,r=q2(i[2]),a=fg(i[2]);return[-(i[0]+r*t[s]+a*t[s+2]),-(i[1]-a*t[s]+r*t[s+2])]}function pg(n,e,t){let i=VA(t,n.c,e,n.s);if(i[0]+=n.o[0],i[1]+=n.o[1],n.run&&e<-.12){let s=1-se(-.4,-.12,e),r=VA(ug,n.run,e,n.s);Lf(t,t,ug,s),i[0]=Ae(i[0],r[0]+n.ro[0],s),i[1]=Ae(i[1],r[1]+n.ro[1],s),i[2]=Ae(i[2],r[2],s)}return i}function mg(n,e){let t=j2[n],i=Nf[t.clip],s={type:n,W:t,c:i,s:e,run:t.run&&Nf[t.run]},r=Tn(),a=VA(r,i,0,e),o=e>0?B.R:B.L;return s.fix={y:t.h-r[o+1],pitch:t.pitch*Uf-r[o+3],yaw:t.yaw*Uf-(r[o+4]+(e>0?-1:1)*a[2]),roll:t.roll*Uf-r[o+5]*.6,knee:t.knee},s.o=hg(i,e),s.run&&(s.ro=hg(s.run,e)),s}function gg(n,e,t){let{W:i,s}=n,r=n.fix,a=s>0?B.R:B.L,o=s>0?B.L:B.R,c=se(-.13,-.015,t)*(1-se(.05+(i.hold||0),.34+(i.hold||0),t)),l=se(-.075,-.005,t)*(1-se(0,.09,t)),A=se(-.13,-.015,t)*(1-se(.1,.46,t)),u=se(.01,.2,t)*(1-se(.34,.62,t));e[a+1]+=r.y*l+i.rise*u,e[a+3]+=r.pitch*A,e[a+4]+=r.yaw*c,e[a+5]=Ae(e[a+5],i.roll*dg/180,c),e[a+6]+=r.knee*se(-.16,-.02,t)*(1-se(.1,.36,t)),e[a]+=s*i.across*u,e[a+1]=kf(e[a+1],It*.95+kf(0,fg(e[a+3]))*.105),n.type==="outside"&&(e[B.cyaw]+=s*.16*u,e[B.proll]+=0),n.type==="chip"&&(e[B.cpitch]-=.14*se(-.1,.02,t)*(1-se(.2,.5,t)),e[a+3]-=.5*se(0,.1,t)*(1-se(.3,.5,t)))}var fg,q2,kf,Y2,dg,Uf,Nf,Ag,j2,ug,vg=Ke(()=>{Zo();HA();lg();({sin:fg,cos:q2,max:kf,min:Y2,PI:dg}=Math),Uf=dg/180,Nf={};for(let[n,e]of Object.entries(cg)){let t=atob(e.d),i=new Uint8Array(t.length);for(let s=0;s<t.length;s++)i[s]=t.charCodeAt(s);Nf[n]={q0:e.q0,n:e.n,d:new Int16Array(i.buffer)}}Ag=44,j2={inside:{clip:"wrap",run:"firm",fwd:-.128,side:.05,h:.15,pitch:12,yaw:56,roll:-12,knee:.3,across:.05,rise:.06},outside:{clip:"power",fwd:-.145,side:-.056,h:.165,pitch:36,yaw:-44,roll:12,knee:-.46,hold:.12,across:.2,rise:-.12},laces:{clip:"power",fwd:-.15,side:.012,h:.18,pitch:44,yaw:10,roll:0,knee:0,across:0,rise:0},dip:{clip:"firm",fwd:-.15,side:.012,h:.18,pitch:40,yaw:12,roll:0,knee:0,across:0,rise:0},knuckle:{clip:"low",fwd:-.145,side:.02,h:.165,pitch:26,yaw:26,roll:0,knee:.05,across:-.04,rise:0},chip:{clip:"low",fwd:-.135,side:.012,h:.112,pitch:10,yaw:18,roll:0,knee:0,across:-.05,rise:.05},push:{clip:"low",fwd:-.12,side:.052,h:.13,pitch:4,yaw:66,roll:-10,knee:.34,across:-.06,rise:-.05}};ug=Tn()});var xg,bg=Ke(()=>{xg={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR","clavL","fore2L","index1L","index2L","index3L","middle1L","middle2L","middle3L","ring1L","ring2L","ring3L","pinky1L","pinky2L","pinky3L","thumb1L","thumb2L","thumb3L","clavR","fore2R","index1R","index2R","index3R","middle1R","middle2R","middle3R","ring1R","ring2R","ring3R","pinky1R","pinky2R","pinky3R","thumb1R","thumb2R","thumb3R","beltL1","beltL2","beltL3","beltR1","beltR2","beltR3","bandL1","bandL2","bandL3","bandR1","bandR2","bandR3"],kinds:{M:{eye:[.0308,1.3825,.0897],r:.0137,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}},F:{eye:[.0319,1.3782,.097],r:.0153,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[-0,1.22,.00485],head:[-0,1.2798,.0323],armL:[.126,1.16,-.01],foreL:[.25563,.97487,-.01],handL:[.37608,.80285,-.01],armR:[-.126,1.16,-.01],foreR:[-.25563,.97487,-.01],handR:[-.37608,.80285,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.31826,.88542,-.01],index1L:[.41947,.73775,.02381],index2L:[.43568,.71459,.02522],index3L:[.44955,.69479,.02643],middle1L:[.42035,.73997,98e-5],middle2L:[.43901,.71334,.00131],middle3L:[.45401,.6919,.00157],ring1L:[.41724,.74372,-.02098],ring2L:[.43515,.71813,-.02192],ring3L:[.44928,.69796,-.02266],pinky1L:[.41072,.75011,-.03916],pinky2L:[.42645,.72766,-.04163],pinky3L:[.44003,.70826,-.04376],thumb1L:[.36709,.80004,.0167],thumb2L:[.36952,.77074,.02928],thumb3L:[.37197,.74156,.04169],clavR:[-.024,1.16,0],fore2R:[-.31826,.88542,-.01],index1R:[-.41947,.73775,.02381],index2R:[-.43568,.71459,.02522],index3R:[-.44955,.69479,.02643],middle1R:[-.42035,.73997,98e-5],middle2R:[-.43901,.71334,.00131],middle3R:[-.45401,.6919,.00157],ring1R:[-.41724,.74372,-.02098],ring2R:[-.43515,.71813,-.02192],ring3R:[-.44928,.69796,-.02266],pinky1R:[-.41072,.75011,-.03916],pinky2R:[-.42645,.72766,-.04163],pinky3R:[-.44003,.70826,-.04376],thumb1R:[-.36709,.80004,.0167],thumb2R:[-.36952,.77074,.02928],thumb3R:[-.37197,.74156,.04169],beltL1:[-0,1.2798,.0323],beltL2:[-0,1.2798,.0323],beltL3:[-0,1.2798,.0323],beltR1:[-0,1.2798,.0323],beltR2:[-0,1.2798,.0323],beltR3:[-0,1.2798,.0323],bandL1:[-0,1.2798,.0323],bandL2:[-0,1.2798,.0323],bandL3:[-0,1.2798,.0323],bandR1:[-0,1.2798,.0323],bandR2:[-0,1.2798,.0323],bandR3:[-0,1.2798,.0323]}},C:{bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.40411,.80338,-.006],fore2L:[.40411,.80338,-.006],index1L:[.40411,.80338,-.006],index2L:[.40411,.80338,-.006],index3L:[.40411,.80338,-.006],middle1L:[.40411,.80338,-.006],middle2L:[.40411,.80338,-.006],middle3L:[.40411,.80338,-.006],ring1L:[.40411,.80338,-.006],ring2L:[.40411,.80338,-.006],ring3L:[.40411,.80338,-.006],pinky1L:[.40411,.80338,-.006],pinky2L:[.40411,.80338,-.006],pinky3L:[.40411,.80338,-.006],thumb1L:[.40411,.80338,-.006],thumb2L:[.40411,.80338,-.006],thumb3L:[.40411,.80338,-.006],clavR:[-.40411,.80338,-.006],fore2R:[-.40411,.80338,-.006],index1R:[-.40411,.80338,-.006],index2R:[-.40411,.80338,-.006],index3R:[-.40411,.80338,-.006],middle1R:[-.40411,.80338,-.006],middle2R:[-.40411,.80338,-.006],middle3R:[-.40411,.80338,-.006],ring1R:[-.40411,.80338,-.006],ring2R:[-.40411,.80338,-.006],ring3R:[-.40411,.80338,-.006],pinky1R:[-.40411,.80338,-.006],pinky2R:[-.40411,.80338,-.006],pinky3R:[-.40411,.80338,-.006],thumb1R:[-.40411,.80338,-.006],thumb2R:[-.40411,.80338,-.006],thumb3R:[-.40411,.80338,-.006],beltL1:[0,1.3,0],beltL2:[0,1.3,0],beltL3:[0,1.3,0],beltR1:[0,1.3,0],beltR2:[0,1.3,0],beltR3:[0,1.3,0],bandL1:[0,1.3,0],bandL2:[0,1.3,0],bandL3:[0,1.3,0],bandR1:[0,1.3,0],bandR2:[0,1.3,0],bandR3:[0,1.3,0]}}},meshes:{kitM:{n:13574,t:27072,pos:0,nrm:81444,za:135740,si:162888,sw:217184,idx:271480},skinM:{n:5085,t:8423,pos:480096,nrm:510608,za:530948,si:541120,sw:561460,idx:581800,uv:632340},eyesM:{n:556,t:768,pos:691532,nrm:694868,za:697092,si:698204,sw:700428,idx:702652,uv:707260},browsM:{n:646,t:984,pos:711620,nrm:715496,za:718080,si:719372,sw:721956,idx:724540,uv:730444},hairM_parted:{n:757,t:1301,pos:736052,nrm:740596,za:743624,si:745140,sw:748168,idx:751196,uv:759004},bandM_parted:{n:280,t:480,pos:772308,nrm:773988,za:775108,si:775668,sw:776788,idx:777908},hairM_buzz:{n:466,t:830,pos:780788,nrm:783584,za:785448,si:786380,sw:788244,idx:790108,uv:795088},bandM_buzz:{n:280,t:480,pos:804448,nrm:806128,za:807248,si:807808,sw:808928,idx:810048},hairM_long:{n:3080,t:2906,pos:812928,nrm:831408,za:843728,si:849888,sw:862208,idx:874528,uv:891964},bandM_long:{n:280,t:480,pos:915676,nrm:917356,za:918476,si:919036,sw:920156,idx:921276},hairM_knot:{n:3153,t:2952,pos:924156,nrm:943076,za:955688,si:961996,sw:974608,idx:987220,uv:1004932},bandM_knot:{n:280,t:480,pos:1028796,nrm:1030476,za:1031596,si:1032156,sw:1033276,idx:1034396},hairM_spikes:{n:1218,t:2330,pos:1037276,nrm:1044584,za:1049456,si:1051892,sw:1056764,idx:1061636,uv:1075616},bandM_spikes:{n:280,t:480,pos:1091948,nrm:1093628,za:1094748,si:1095308,sw:1096428,idx:1097548},hairM_curls:{n:2200,t:4430,pos:1100428,nrm:1113628,za:1122428,si:1126828,sw:1135628,idx:1144428,uv:1171008},bandM_curls:{n:280,t:480,pos:1191324,nrm:1193004,za:1194124,si:1194684,sw:1195804,idx:1196924},beardM:{n:596,t:1034,pos:1199804,nrm:1203380,za:1205764,si:1206956,sw:1209340,idx:1211724,uv:1217928},lowM:{n:1528,t:2599,pos:1224252,nrm:1233420,za:1239532,si:1242588,sw:1248700,idx:1254812},tinyM:{n:584,t:900,pos:1270408,nrm:1273912,za:1276248,si:1277416,sw:1279752,idx:1282088},kitF:{n:13574,t:27072,pos:1287488,nrm:1368932,za:1423228,si:1450376,sw:1504672,idx:1558968},skinF:{n:5073,t:8447,pos:1767720,nrm:1798160,za:1818452,si:1828600,sw:1848892,idx:1869184,uv:1919868},eyesF:{n:556,t:768,pos:1978884,nrm:1982220,za:1984444,si:1985556,sw:1987780,idx:1990004,uv:1994612},browsF:{n:912,t:1480,pos:1998944,nrm:2004416,za:2008064,si:2009888,sw:2013536,idx:2017184,uv:2026064},hairF_buns:{n:3502,t:3284,pos:2032684,nrm:2053696,za:2067704,si:2074708,sw:2088716,idx:2102724,uv:2122428},bandF_buns:{n:280,t:480,pos:2147708,nrm:2149388,za:2150508,si:2151068,sw:2152188,idx:2153308},hairF_long:{n:3080,t:2906,pos:2156188,nrm:2174668,za:2186988,si:2193148,sw:2205468,idx:2217788,uv:2235224},bandF_long:{n:280,t:480,pos:2258940,nrm:2260620,za:2261740,si:2262300,sw:2263420,idx:2264540},hairF_buzz:{n:466,t:830,pos:2267420,nrm:2270216,za:2272080,si:2273012,sw:2274876,idx:2276740,uv:2281720},bandF_buzz:{n:280,t:480,pos:2291080,nrm:2292760,za:2293880,si:2294440,sw:2295560,idx:2296680},hairF_parted:{n:757,t:1301,pos:2299560,nrm:2304104,za:2307132,si:2308648,sw:2311676,idx:2314704,uv:2322512},bandF_parted:{n:280,t:480,pos:2335844,nrm:2337524,za:2338644,si:2339204,sw:2340324,idx:2341444},hairF_knot:{n:3153,t:2952,pos:2344324,nrm:2363244,za:2375856,si:2382164,sw:2394776,idx:2407388,uv:2425100},bandF_knot:{n:280,t:480,pos:2448964,nrm:2450644,za:2451764,si:2452324,sw:2453444,idx:2454564},hairF_spikes:{n:1218,t:2330,pos:2457444,nrm:2464752,za:2469624,si:2472060,sw:2476932,idx:2481804,uv:2495784},bandF_spikes:{n:280,t:480,pos:2512120,nrm:2513800,za:2514920,si:2515480,sw:2516600,idx:2517720},hairF_curls:{n:2221,t:4430,pos:2520600,nrm:2533928,za:2542812,si:2547256,sw:2556140,idx:2565024,uv:2591604},bandF_curls:{n:280,t:480,pos:2611988,nrm:2613668,za:2614788,si:2615348,sw:2616468,idx:2617588},lowF:{n:1524,t:2599,pos:2620468,nrm:2629612,za:2635708,si:2638756,sw:2644852,idx:2650948},tinyF:{n:578,t:900,pos:2666544,nrm:2670012,za:2672324,si:2673480,sw:2675792,idx:2678104},crowd:{n:322,t:617,pos:2915640,nrm:2917572,za:2918860,si:2919504,sw:2920792,idx:2922080}},tex:{skinM:[2683504,26438],skinF:[2709944,25190],nrmM:[2735136,50494],nrmF:[2785632,37482],eye:[2823116,2374],hair1:[2825492,10012],hn1:[2835504,29722],hair2:[2865228,12256],hn2:[2877484,38154]},lod:{kitM:{mid:[433912,6110],far:[470572,1587]},skinM:{mid:[652680,5183],far:[683780,1292]},eyesM:{mid:[709484,296],far:[711260,60]},browsM:{mid:[733028,414],far:[735512,90]},hairM_parted:{mid:[762032,1301],far:[769840,411]},hairM_buzz:{mid:[796952,830],far:[801932,419]},hairM_long:{mid:[904284,1493],far:[913244,405]},hairM_knot:{mid:[1017544,1465],far:[1026336,410]},hairM_spikes:{mid:[1080488,1490],far:[1089428,420]},hairM_curls:{mid:[1179808,1500],far:[1188808,419]},beardM:{mid:[1220312,499],far:[1223308,157]},kitF:{mid:[1721400,6122],far:[1758132,1598]},skinF:{mid:[1940160,5176],far:[1971216,1278]},eyesF:{mid:[1996836,292],far:[1998588,59]},browsF:{mid:[2029712,407],far:[2032156,88]},hairF_buns:{mid:[2136436,1463],far:[2145216,415]},hairF_long:{mid:[2247544,1493],far:[2256504,406]},hairF_buzz:{mid:[2283584,830],far:[2288564,419]},hairF_parted:{mid:[2325540,1301],far:[2333348,416]},hairF_knot:{mid:[2437712,1463],far:[2446492,412]},hairF_spikes:{mid:[2500656,1493],far:[2509616,417]},hairF_curls:{mid:[2600488,1497],far:[2609472,419]}},bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}}});function QA(n,e){let t=n.clone().negate().normalize(),i=new Vs().crossVectors(t,e).normalize(),s=new Vs().crossVectors(i,t);return XA.makeBasis(i,t,s),new tl().setFromRotationMatrix(XA)}function $o(n,e){let t=n.length;if(e<=n[0][0])return n[0][1];if(e>=n[t-1][0])return n[t-1][1];let i=0;for(;e>n[i+1][0];)i++;let s=p=>(n[p+1][1]-n[p][1])/(n[p+1][0]-n[p][0]),r=p=>{if(p<=0)return 0;if(p>=t-1)return s(t-2);let g=s(p-1),m=s(p);return g*m<=0?0:2*g*m/(g+m)},a=n[i+1][0]-n[i][0],o=(e-n[i][0])/a,c=n[i][1],l=n[i+1][1],A=r(i)*a,u=r(i+1)*a,h=o*o,f=h*o;return c*(2*f-3*h+1)+A*(f-2*h+o)+l*(3*h-2*f)+u*(f-h)}function wg(n,e,t,i,s,r){let a=e.clone().sub(n),o=a.length(),c=(i+s)*.998,l=1;o>c&&(r&&(l=Hn(r,o/c)),o=Hn(o,c*l)),i*=l,s*=l,a.normalize();let A=(o*o+i*i-s*s)/(2*o),u=Math.sqrt(An(0,i*i-A*A)),h=t.clone().addScaledVector(a,-t.dot(a));return h.lengthSq()<1e-4&&h.set(0,0,1).addScaledVector(a,-a.z),h.normalize(),{mid:n.clone().addScaledVector(a,A).addScaledVector(h,u),end:n.clone().addScaledVector(a,o),p:h}}function eM(n,e){let t=n.P,i=t.bones;dn=Vo(t.kind||"M").rest,n.keeperSet||(t.set(Tn(),0,0,0),n.keeperSet=1),t.group.position.set(0,0,0),t.group.rotation.set(0,0,0),t.tilt.position.set(0,0,0),t.tilt.rotation.set(0,0,0);let{pq:s,cq:r}=e,a=s.clone().slerp(r,.5),o=(g,m,d,b)=>{i[g].position.copy(dn[g]).sub(dn[m]).applyQuaternion(d).add(i[m].position),i[g].quaternion.copy(b)};i[0].position.copy(e.hip).divideScalar(el),i[0].quaternion.copy(s),o(1,0,s,a),o(2,1,a,r);let c=i[2].position.clone().add(je(0,.36,0).applyQuaternion(r)),l=e.look.clone().divideScalar(el).sub(c).normalize(),A=je(0,1,0).applyQuaternion(r).lerp(_g,.35).normalize(),u=new Vs().crossVectors(A,l).normalize(),h=new Vs().crossVectors(l,u);XA.makeBasis(u,h,l);let f=new tl().setFromRotationMatrix(XA),p=r.angleTo(f);p>1.05&&(f=r.clone().slerp(f,1.05/p)),e.nod&&f.multiply(mn(e.nod)),o(3,2,r,r.clone().slerp(f,.45)),o(4,3,i[3].quaternion,f);for(let g of["L","R"]){let m=g==="L"?1:-1,d=_a["arm"+g],b=e.hands[g],y=dn[d].clone().sub(dn[2]).applyQuaternion(r).add(i[2].position),x=b.p.clone().divideScalar(el),S=x.clone().sub(y).normalize(),E=se(.4,.52,x.distanceTo(y));y.addScaledVector(S,.045*E),x.addScaledVector(S,-.055);let v=wg(y,x,b.pole,dn[_a["fore"+g]].distanceTo(dn[d]),dn[_a["hand"+g]].distanceTo(dn[_a["fore"+g]]),1.07),M=v.p.clone().negate(),L=Ri(-m*yg);i[d].position.copy(y),i[d].quaternion.copy(QA(v.mid.clone().sub(y),M)).multiply(L),i[d+1].position.copy(v.mid),i[d+1].quaternion.copy(QA(v.end.clone().sub(v.mid),M)).multiply(L),i[d+2].position.copy(v.end),i[d+2].quaternion.copy(i[d+1].quaternion),i[d+2].scale.setScalar(1.26);let C=e.feet[g],P=_a["thigh"+g],U=dn[P].clone().sub(dn[0]).applyQuaternion(s).add(i[0].position),O=wg(U,C.p.clone().divideScalar(el),C.pole,dn[P].distanceTo(dn[P+1]),dn[P+1].distanceTo(dn[P+2]));O.mid.y<.075&&(O.mid.y=.075),O.end.y<.06&&(O.end.y=.06),i[P].position.copy(U),i[P].quaternion.copy(QA(O.mid.clone().sub(U),O.p)),i[P+1].position.copy(O.mid);let R=QA(O.end.clone().sub(O.mid),O.p);i[P+1].quaternion.copy(R);let H=C.q.clone().slerp(R.clone().multiply(mn(C.toe??.55)),C.free||0);i[P+2].position.copy(O.end),i[P+2].quaternion.copy(H),o(P+3,P+2,H,H),!C.free&&C.heel>0&&i[P+3].quaternion.multiply(mn(-Hn(C.heel,.7)));let G=_a["clav"+g];i[G].position.copy(dn[G]).sub(dn[2]).applyQuaternion(r).add(i[2].position),i[G].quaternion.copy(r).slerp(i[d].quaternion.clone().multiply(Ri(m*yg)),.12*E)}rf(i,t.kind||"M",1)}function YA(n){let{x:e,z:t,time:i,ball:s}=n,r=n.crouch||0,a=n.hop||0,o=pn(Hi*Ot(a/.8)),c=se(.72,1,a),l=(1-se(0,.3,a))*(n.calm??1),A=i*4.4,u=pn(A)*l,h={feet:{},hands:{}},f=.24+.07*c+.05*r,p=.8-.075*c-.1*r+.012*WA(A*2)*l;h.hip=je(e+.045*u,p+.075*o,t-.1-.03*c);let g=.42+.1*c+.12*r;h.pq=Ri(-.035*u).multiply(mn(.34+.08*c+.1*r)),h.cq=Ri(.03*u).multiply(mn(g)),h.look=s||je(e,1,t+9);for(let[m,d]of[["L",1],["R",-1]]){let b=An(0,-d*u-.25)*.05*l,y=.16+.18*c+b*5;h.feet[m]={p:je(e+d*(f+0),Ma+pn(y)*.115+b+.06*o,t),q:pr(d*.26).multiply(mn(y)),heel:y,pole:je(d*.32,0,1),free:0},h.hands[m]={p:je(e+.03*u+d*(.33+.05*c),.8+.02*pn(A+d)*l-.03*c+.05*o,t+.42),pole:je(d*.75,-.65,-.25)}}return h}function tM(n){let{x:e,z:t,time:i,t:s,D:r,G:a,ball:o}=n,c=Gf(a.x-e)||1,l=s/r,A=An(0,s-r),u=Of(a.x-e),h=An(.16,Hn(2.35,a.y)),f=c>0?"L":"R",p=c>0?"R":"L",g={feet:{},hands:{}},m=YA({...n,hop:1,crouch:.25}),d=An(.32,Hn(1.62,K2(u-.12,h-.52))),b=.99,y=je(a.x-c*b*pn(d),An(.24,h-b*WA(d)),a.z-.16),x=y.y,S=Hn(.42,.1+.17*u),E=.72,v=Of(y.x-m.hip.x)*1.45/r,M=l<=0?0:l<E?1.0069*l*l:.522+1.707*(l-E),L=Hn(.6,v*.17),C=Ae(m.hip.x,y.x,Hn(1,M))+c*L*(1-Math.exp(-A/.17)),P=m.hip.y,U=.185,O=l<1?$o([[0,P],[.3,Hn(P,.66)-.03*(1-x)],[E,Ae(.58,x,.6)],[1,x]],l):0,R=l<1?0:(x-Ae(.58,x,.6))/(r*.28)*.16,H=x+R*A-4.9*A*A,G=(R+Math.sqrt(An(0,R*R+19.6*An(0,x-U))))/9.8;l>=1&&(O=A<G?An(U,H):U+.035*pn(Hi*Ot((A-G)/.22))*Ot(x-.2)),g.hip=je(C,O,Ae(m.hip.z,y.z,se(.05,1,l))+.05*se(0,.4,A));let F=se(0,G+.05,A),Q=se(G+.05,G+.55,A),z=1.5,V=d+(z-d)*F,Y=$o([[0,0],[.18,.09],[.42,.36],[E,.73],[1,1]],l),re=$o([[0,0],[.18,.2],[.42,.54],[E,.86],[1,1.03]],l),Re=c*(.42*se(.05,.5,l)*(1-.45*se(.6,1,l))+.3*F),J=pn(Hi*Ot(l))*0;g.pq=Ri(-c*(l<1?d*Y:Ae(d,z+.03,F))).multiply(pr(Re*.8)).multiply(mn(Ae(.42,.1,se(.25,.9,l))+.1*F+.1*Q)),g.cq=Ri(-c*(l<1?d*re:Ae(d*1.03,z-.1,F)-.16*Q)).multiply(pr(Re)).multiply(mn(Ae(.52,-.04,se(.25,.95,l))+.12*F+.16*Q));let oe=(At,...N)=>je(...N).applyQuaternion(At).add(g.hip),ue=(At,...N)=>je(...N).applyQuaternion(At),Ee=e+c*Ae(.31,.31+S,se(0,.24,l)),ae=$o([[0,.34],[.1,.25],[.24,.1],[.45,.16],[.62,.55],[.8,1.15]],l),Fe=pn(Hi*Ot(l/.24))*.05,wt={p:je(Ee+c*pn(ae)*.03,Ma+pn(Hn(ae,1.3))*.135+Fe,t+.04*se(0,.3,l)+(1-WA(ae))*.1),q:pr(c*Ae(.26,.72,se(0,.24,l))).multiply(mn(ae)),heel:ae,pole:je(c*.75,.1,1),free:0},K={p:oe(g.pq,c*.07,-.86+.05*Ot(A/.3)+.1*Q,-.13-.1*Q),q:g.pq.clone(),pole:ue(g.pq,c*.15,0,1),free:1,toe:.85};g.feet[f]=zf(wt,K,se(.76,1.02,l));let $=$o([[0,.34],[.2,.42],[.45,.95],[.6,1.25]],l),me={p:je(e-c*.31+c*.03*se(.3,.6,l),Ma+pn(Hn($,1.3))*.135,t+(1-WA($))*.1),q:pr(-c*.2+c*.35*se(.1,.5,l)).multiply(mn($)),heel:$,pole:je(-c*.1+c*.35*se(.1,.5,l),.05,1),free:0},we=se(.62,1.05,l)*(1-.55*se(G*.4,G+.12,A)),He={p:oe(g.pq,-c*(.13+.1*we-.1*F),-.8+.4*we+.12*Q,-.1+.24*we+.16*F),q:g.pq.clone(),pole:ue(g.pq,-c*(.55-.35*F),.35,1),free:1,toe:.75};g.feet[p]=zf(me,He,se(.5,.86,l));let it=se(.22,.97,l),gt=se(.3,1,l),tt=pn(Hi*Ot(l/.42))*.1,Oe=ue(g.pq,1,0,0),vt=oe(g.cq,0,b,.16),Et=l<1?a.clone().add(je(g.hip.x-y.x,g.hip.y-y.y,g.hip.z-y.z).multiplyScalar(1-se(.75,1,l))):vt.clone(),rn=se(0,.12,A);l>=1&&Et.copy(a).add(je(g.hip.x-y.x,g.hip.y-y.y,0)).lerp(vt,rn);for(let[At,N,hn]of[[f,c,it],[p,-c,gt]]){let xt=m.hands[At].p.clone().sub(m.hip).applyQuaternion(Ri(-c*d*re*.7)).add(g.hip);xt.y-=tt,xt.z-=tt*.4;let ft=Et.clone().addScaledVector(Oe,N*.095).addScaledVector(ue(g.cq,0,1,0),N===c?.02:-.02);if(n.held)ft.copy(Et).addScaledVector(Oe,N*.12).lerp(oe(g.cq,N*.12,.34,.36),se(.03,.4,A));else{let fe=oe(g.cq,N*.1,N===c?.88:.8,N===c?.2:.3);fe.y=An(N===c?.1:.13,fe.y),ft.lerp(fe,Q)}ft.y=An(.105,ft.y),g.hands[At]={p:xt.lerp(ft,hn).addScaledVector(ue(g.cq,-N*.25*(N===c?0:1),.25,1),.24*pn(Hi*hn)),pole:je(N*.6,-.6,-.35).lerp(ue(g.cq,N*.55,-.2,-.75),it)}}return g.look=l<1?a.clone().lerp(o||a,.6):n.held?a.clone().lerp(je(g.hip.x,1,t+8),se(.3,.6,A)):(o||a).clone(),g.nod=n.sad?.35*Q:0,l>=1&&g.look.distanceTo(g.hip)>12&&g.look.copy(a),g}function nM(n){let{x:e,z:t,t:i,D:s,G:r,time:a}=n,o=i/s,c=YA({...n,hop:1,crouch:.1}),l=se(.15,1,o),A=An(.14,Hn(2.6,r.y)),u=An(-.9,Hn(.9,r.x-e)),h=Gf(u)||1,f=1-se(.35,.95,A),p=se(1.45,2,A),g={feet:{},hands:{}},m=An(0,r.z-t-.5)*.85*l,d=n.held?0:se(.35,.9,i-s),b=se(.05,.8,o)*u*.72,y=p*An(0,A-1.86)*pn(Hi*Ot((i-s*.45)/(s*1.1+.12))),x=pn(Hi*Ot(o/.55))*.07*p;g.hip=je(c.hip.x+b,Ae(Ae(c.hip.y,.88,p*l),.47,f*l)-x+y,c.hip.z+.08*f*l+.06*p*l+m);let S=-u*.22*l;g.pq=Ri(S*.6).multiply(mn(Ae(Ae(.42,.12,p*l),.55,f*l))),g.cq=Ri(S).multiply(mn(Ae(Ae(.52,-.05,p*l),1.02,f*l)));for(let[E,v]of[["L",1],["R",-1]]){let M=v===h,L=M?se(.02,.34,o):se(.34,.72,o),C=pn(Hi*Ot(M?o/.34:(o-.34)/.38))*.05,P=f*l*(M?0:1),U=Ae(.34,.15,l)+.9*P+.8*p*Ot(y*6),O=p*Ot(y*5)*(M?1:0);g.feet[E]={p:je(e+v*Ae(.31,.23,l)+b*L,Ma+pn(Hn(U,1.3))*.13+C+y+.22*O,t-.34*P+.08*O+m),q:pr(v*.24).multiply(mn(U)),heel:U,pole:je(v*Ae(.32,.5,f*l),-.6*P,1),free:Ot(y*6)*.8,toe:.6};let R=(...F)=>je(...F).applyQuaternion(g.cq).add(g.hip),H=g.hip.clone().add(je(v*.31,.02,.5)),G=je(r.x+v*(n.held?.12:.1),A,r.z-.02);G.y=An(.11,G.y),n.held&&G.lerp(R(v*.12,.34,.36),se(.03,.35,i-s)),g.hands[E]={p:c.hands[E].p.clone().add(je(b,0,0)).lerp(G,l).lerp(H,d),pole:je(v*Ae(.7,.45,p),-.65,-.25)}}return g.look=n.held?je(g.hip.x,1,t+8):n.ball?je(n.ball.x,n.ball.y,An(n.ball.z,t+1.1)):r.clone(),g}function qA(n,e,t){if(t<=0)return n;if(t>=1)return e;let i={hip:n.hip.clone().lerp(e.hip,t),pq:n.pq.clone().slerp(e.pq,t),cq:n.cq.clone().slerp(e.cq,t),look:n.look.clone().lerp(e.look,t),nod:Ae(n.nod||0,e.nod||0,t),hands:{},feet:{}};for(let s of["L","R"])i.hands[s]={p:n.hands[s].p.clone().lerp(e.hands[s].p,t),pole:n.hands[s].pole.clone().lerp(e.hands[s].pole,t)},i.feet[s]=zf(n.feet[s],e.feet[s],t);return i}function iM(n,e,t){let i=Gf(e.go?.G.x-e.x)||1,s=n.hip,r=Ae(s.x,e.upX??s.x,.4),a=s.z+.05,o={hip:je(r-i*.12,.45,a),pq:Ri(-i*.42).multiply(mn(.62)),cq:Ri(-i*.34).multiply(mn(.92)),look:n.look,nod:0,feet:{},hands:{}};for(let[c,l]of[["L",1],["R",-1]]){let A=l===i;o.hands[c]={p:je(r+i*(A?.5:.12),.11,a+(A?.34:.46)),pole:je(l*.6,.2,-.4)},o.feet[c]=A?{p:je(r-i*.1,Ma+.1,a-.42),q:mn(1.2),heel:1.2,pole:je(i*.4,-.5,1),free:0}:{p:je(r-i*.42,Ma,a+.02),q:pr(-i*.3).multiply(mn(.1)),heel:.1,pole:je(-i*.5,.2,1),free:0}}return qA(qA(n,o,se(0,.52,t)),YA({...e,x:e.upX??s.x,z:e.upZ??e.z,hop:0}),se(.44,1,t))}function sM(n,e){let t=e.q===void 0?0:e.q<0?Ot((e.q+.3)/.3):1,i={...e,hop:t},s=YA(i);if(e.go&&e.go.t>0){let o={...e,...e.go},c=Of(o.G.x-e.x),l=e.go.dive??c>(o.G.y<.6?.55:.72)?tM(o):nM(o);s=qA(s,l,se(0,.07,o.t)),e.up>0&&(s=iM(s,e,e.up))}let r=n.last,a=r?e.time-r.time:9;if(a>0&&a<.06&&s.hip.distanceTo(r.hip)>.16&&(n.fade={from:n.pose,at:e.time}),n.last={time:e.time,hip:s.hip.clone()},n.fade){let o=se(0,.13,e.time-n.fade.at);o>=1||e.time<n.fade.at?n.fade=null:s=qA(n.fade.from,s,o)}if(e.grab&&e.go&&!e.held)for(let[o,c]of[["L",1],["R",-1]])s.hands[o].p.lerp(e.grab.p.clone().addScaledVector(je(1,0,0).applyQuaternion(s.cq),c*.1),e.grab.w);eM(n,s),n.pose=s,n.ballAt=s.hands.L.p.clone().add(s.hands.R.p).multiplyScalar(.5).add(je(0,0,.05).applyQuaternion(s.cq))}function nl(n,{t:e,time:t,late:i=0,at:s,hands:r,grab:a,ball:o,sad:c}){let l=i>0?i-.09:-.12;sM(n,{x:0,z:.03,time:t,q:e,ball:o,sad:c,go:e>l?{t:e-l,D:An(.3,s-l),G:je(...r)}:null,grab:a&&{p:je(...a),w:se(s-.2,s,e)*(1-se(s+.02,s+.14,e))}})}var pn,WA,Of,Hn,An,Hi,K2,XC,Gf,Vs,tl,Z2,_g,$2,yg,dn,el,_a,Ma,XA,mn,pr,Ri,je,zf,Mg=Ke(()=>{Wt();Zo();HA();bg();({sin:pn,cos:WA,abs:Of,min:Hn,max:An,PI:Hi,atan2:K2,hypot:XC,sign:Gf}=Math),Vs=I,tl=Ln,Z2=new Vs(1,0,0),_g=new Vs(0,1,0),$2=new Vs(0,0,1),yg=35*Hi/180,dn=Vo("M").rest,el=1.17,_a=Object.fromEntries(xg.names.map((n,e)=>[n,e])),Ma=It*el,XA=new Ve,mn=n=>new tl().setFromAxisAngle(Z2,n),pr=n=>new tl().setFromAxisAngle(_g,n),Ri=n=>new tl().setFromAxisAngle($2,n),je=(n,e,t)=>new Vs(n,e,t);zf=(n,e,t)=>({p:n.p.clone().lerp(e.p,t),q:n.q.clone().slerp(e.q,t),pole:n.pole.clone().lerp(e.pole,t),free:Ae(n.free||0,e.free||0,t),heel:Ae(n.heel||0,e.heel||0,t),toe:e.toe??n.toe})});function Tg(n,e=0){let t=n.cut||cM[e%6],i=new CA({head:n.head,iris:n.iris,freckles:n.freckles,skin:ps(n.skin)||oM[(e*5+1)%6],hair:t,hairColor:ps(n.hair)||lM[(e*7+3)%6],girl:n.girl??t==="tail",a:ps(n.shirt),b:ps(n.trim??16777215),shorts:ps(n.shorts),socks:ps(n.socks??n.shirt),boots:ps(n.boots)||["#ff5a1f","#19e0c5","#ffe600","#f4f7fb"][e%4],gloves:ps(n.gloves),sleeves:n.sleeves,bootKind:n.bootKind,band:ps(n.band),number:n.number??2+e%9,name:n.name,style:n.style||"plain",ink:n.ink,outline:n.outline}),s={P:i,root:i.group,u:i.mat.userData.u,a:Tn(),b:Tn(),c:Tn(),mood:null,moodT:0,free(){i.group.removeFromParent(),i.mat.userData.u.kit.value?.dispose(),i.mat.dispose(),i.skel.dispose()}};return i.group.scale.setScalar(ZA),s.u.rimP.value=.7,s}function Cg(n,e,t,i,s,r){let a=n.root;n.P.set(e,0,0,r),a.position.set(t,i,s),a.rotation.set(0,r,0)}function Rg(n,e){n.P.face(0,e),n.moodT=n.mood?n.moodT+e:0}function hM(n,e){return n.chip?"chip":n.knuckle?"knuckle":n.top&&rM(n.wy)<28?"dip":n.wy*e>12?"inside":n.wy*e<-12?"outside":"laces"}function Wf(n,e,t,i){let s=hM(e,t),r=jA(e.v[0],e.v[2]),a={...mg(s,t),yaw:r,from:i.clone(),ball:[n[0],n[2]]},o=Tn();a.app=0;let c=Qf(a,-mi,o);return a.app=KA(-.6,Vf(.6,aM(jA(c[0]-n[0],c[1]-n[2]),jA(i.x-n[0],i.z-n[2])))),c=Qf(a,-mi,o),a.gap=[i.x-c[0],i.z-c[1]],a}function Qf(n,e,t){let{W:i,s,yaw:r}=n,a=pg(n,e,t),o=a[0]-s*i.side,c=a[1]+i.fwd,l=n.app*(1-pi(-.66,-.15,e)),A=Sg(l),u=JA(l),h=A*o+u*c,f=-u*o+A*c,p=Sg(r),g=JA(r);return[n.ball[0]+(p*h+g*f)*ZA,n.ball[1]+(-g*h+p*f)*ZA,r+a[2]+l]}function eh(n,e,t,i,s){let r=n.a,a=jA(t[0]-e.x,t[2]-e.z);di(r,i,s,.1);let o=KA(0,JA(i*5.2))*.018;r[B.py]+=o-.01,r[B.L+3]=r[B.R+3]=o*6;let c=pi(.2,.5,JA(i*.8));r[B.hpitch]=Eg(.26,.02,c),r[B.hyaw]=s*.12*c,r[B.AL]=r[B.AR]=.2,r[B.AL+3]=r[B.AR+3]=.62,r[B.AL+1]=r[B.AR+1]=.3,r[B.L+2]=-s*.05,r[B.R+2]=s*.05,Cg(n,r,e.x,0,e.z,a),n.mood=null,il(n,.12,.05)}function qf(n,e,t){let i=n.a,s=n.c,r=t-mi,{s:a}=e,[o,c,l]=Qf(e,r,i),A=pi(0,.3,t),u=1-pi(.02,.44,t);o+=e.gap[0]*u,c+=e.gap[1]*u,A<1&&(di(s,t,0,.1),Hf(i,s,i,A)),gg(e,i,r);let h=pi(1,1.3,r);h>0&&(di(s,t,0,.05),Hf(i,i,s,h));let f=0;if(n.mood&&r>.5){let g=pi(.5,.78,r)*pi(0,.28,n.moodT);uM(s,n.mood,n.moodT),Hf(i,i,s,g),n.mood==="jump"&&(f=-a*2.5*g*pi(.1,.75,n.moodT))}Cg(n,i,o,0,c,l+f);let p=pi(-.4,-.1,r)*(1-pi(.05,.2,r));il(n,n.mood==="sad"?0:n.mood?Eg(.2,1,pi(.5,.8,r)):.15*(1-p),p*.12+(n.mood==="sad"?-.25*pi(.5,.9,r):0)),AM(n,0,-.004*p)}function uM(n,e,t){return If(n,e,t)}var JA,Sg,rM,Vf,KA,KC,ZC,jA,$C,pi,eR,Eg,aM,tR,Hf,ZA,oM,lM,cM,ps,il,AM,mi,nR,$A,Xf,Pg=Ke(()=>{Wt();hf();Zo();HA();vg();Mg();({sin:JA,cos:Sg,abs:rM,min:Vf,max:KA,PI:KC,hypot:ZC,atan2:jA,sign:$C}=Math),{ss:pi,sat:eR,mix:Eg,angle:aM,key:tR,lerpPose:Hf}=Ff,ZA=1.17,oM=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],lM=["#17100c","#3a2215","#7a4522","#c98a3a","#17100c","#b03a24"],cM=["short","side","curly","flat","short","curly"],ps=n=>typeof n=="number"?"#"+n.toString(16).padStart(6,"0"):n;il=(n,e,t=0)=>{n.u.smile.value=e,n.u.brow.value=t},AM=(n,e,t=0)=>{n.u.look.value.set(KA(-.006,Vf(.006,e)),KA(-.004,Vf(.004,t)))};mi=.8512,nR=.42*ZA;$A=(n,e,t)=>new I(n[0],0,n[2]).addScaledVector(e,-2.1).addScaledVector(new I(-e.z,0,e.x),-t*.82);Xf=(n,e)=>e});function Bg(){let n=new mo({color:16777215,shininess:70,specular:5592405}),e=(1+Math.sqrt(5))/2,t=[[-1,e,0],[1,e,0],[-1,-e,0],[1,-e,0],[0,-1,e],[0,1,e],[0,-1,-e],[0,1,-e],[e,0,-1],[e,0,1],[-e,0,-1],[-e,0,1]].map(r=>new I(...r).normalize()),i=[];for(let r of[-1,1])for(let a of[-1,1])for(let o of[-1,1])i.push(new I(r,a,o));for(let r of[-1,1])for(let a of[-1,1])i.push(new I(0,r/e,a*e)),i.push(new I(r/e,a*e,0)),i.push(new I(r*e,0,a/e));i.forEach(r=>r.normalize()),n.userData.skin={value:0},n.userData.t={value:0},n.onBeforeCompile=r=>{r.uniforms.uSkin=n.userData.skin,r.uniforms.uT=n.userData.t,r.uniforms.uP={value:t},r.uniforms.uH={value:i},r.vertexShader=`varying vec3 vObj;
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
#include <opaque_fragment>`)};let s=new We(new Fi(fM,32,24),n);return s.castShadow=!0,s}function Dg(n=90){let e=new Float32Array(n*2*3),t=new Float32Array(n*2),i=new pt;i.setAttribute("position",new Ze(e,3)),i.setAttribute("alpha",new Ze(t,1));let s=[];for(let u=0;u<n-1;u++){let h=u*2;s.push(h,h+1,h+2,h+1,h+3,h+2)}i.setIndex(s);let r=new Pt({transparent:!0,depthWrite:!1,blending:Si,side:Bt,uniforms:{color:{value:new Te(16777215)},fade:{value:1}},vertexShader:"attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"uniform vec3 color; uniform float fade; varying float vA; void main(){ gl_FragColor = vec4(color * vA * fade, vA * fade); }"}),a=new We(i,r);a.frustumCulled=!1;let o=[],c=new I,l=new I,A=new I;return{mesh:a,clear(){o.length=0,i.setDrawRange(0,0),r.uniforms.fade.value=1},push(u){let h=o[o.length-1];h&&h.distanceToSquared(u)<.04||(o.push(u.clone()),o.length>n&&o.shift())},update(u){let h=o.length;if(h<2){i.setDrawRange(0,0);return}for(let f=0;f<h;f++){let p=o[Math.max(0,f-1)],g=o[Math.min(h-1,f+1)];l.subVectors(g,p).normalize(),A.subVectors(u.position,o[f]).normalize(),c.crossVectors(l,A).normalize();let m=f/(h-1),d=.03+.07*m;e.set([o[f].x+c.x*d,o[f].y+c.y*d,o[f].z+c.z*d],f*6),e.set([o[f].x-c.x*d,o[f].y-c.y*d,o[f].z-c.z*d],f*6+3),t[f*2]=t[f*2+1]=Math.pow(m,1.4)*.85}i.attributes.position.needsUpdate=!0,i.attributes.alpha.needsUpdate=!0,i.setDrawRange(0,(h-1)*6)},set fade(u){r.uniforms.fade.value=u}}}function Lg(n=220){let e=new kt(.09,.14),t=new Ut({side:Bt,toneMapped:!1}),i=new Ao(e,t,n);i.count=0,i.frustumCulled=!1;let s=[],r=[16766474,813496,16777215,3727483,16196997,16747546].map(o=>new Te(o)),a=new Qt;return{mesh:i,fire(o,c=n,l=1){s.length=0;for(let A=0;A<Math.min(n,c);A++)s.push({p:o.clone().add(new I((Math.random()-.5)*6*l,Math.random()*1.5,(Math.random()-.5)*2)),v:new I((Math.random()-.5)*6,5+Math.random()*7,2+Math.random()*5),r:new I(Math.random()*6,Math.random()*6,Math.random()*6),c:r[A%r.length],life:3+Math.random()*1.5}),i.setColorAt(A,s[A].c);i.count=s.length,i.instanceColor&&(i.instanceColor.needsUpdate=!0)},update(o,c){if(!s.length)return;let l=0;s.forEach((A,u)=>{A.life-=o,A.v.y-=4.5*o,A.v.multiplyScalar(1-1.6*o),A.v.x+=Math.sin(c*3+u)*.6*o,A.p.addScaledVector(A.v,o),A.p.y<.02&&(A.p.y=.02,A.v.set(0,0,0)),A.life>0&&l++,a.position.copy(A.p),a.rotation.set(A.r.x*c,A.r.y*c,A.r.z*c);let h=A.life>0?1:0;a.scale.set(h,h,h),a.updateMatrix(),i.setMatrixAt(u,a.matrix)}),i.instanceMatrix.needsUpdate=!0,l||(s.length=0,i.count=0)}}}var fM,Ig=Ke(()=>{Wt();fM=.11});function kg(n,e){if(Kt!==n){Kt=n,nh=e,Ta=Kt.createGain(),Ta.gain.value=0,Ta.connect(nh),ih=Kt.createGain(),ih.gain.value=1.05,ih.connect(nh),vM(),oh(),Ra();for(let t of["pointerup","keydown"])addEventListener(t,cl,{passive:!0})}}function vM(){zt=new Audio,zt.preload="auto",zt.src=gM,Fg=Kt.createMediaElementSource(zt),Fg.connect(Ta),zt.addEventListener("ended",()=>{ms&&(clearTimeout(rh),rh=setTimeout(Ra,1800))}),zt.play().catch(()=>{})}async function Ra(){if(!(!Kt||jf||!Gg())){jf=!0;try{sh||(sl=[Ng]),sl.length||(sl=mM.filter(i=>i!==sh).sort(()=>Ca()-.5));let n=sl[0],e=await fetch(Jf+n+".mp3?v=1");if(!e.ok)throw 0;let t=await e.blob();sl.shift(),sh=n,ms&&URL.revokeObjectURL(ms),ms=URL.createObjectURL(new Blob([t],{type:"audio/mpeg"})),zt.src=ms,gr(!0),cl()}catch{clearTimeout(rh),rh=setTimeout(Ra,2e4)}finally{jf=!1}}}function gr(n){Ta&&Ta.gain.setTargetAtTime(Kf?$f*ol:0,ah(),n?.05:.4)}function Hg(n){$f=n,gr()}function ed(n){Kf=n,gr(!0),Kt&&(n?ms&&!zt.ended?cl():Ra():zt.pause())}function Vg(n){Zf=n,gr(!0),n||lh()}function td(n){Og=n,Kt&&(n?zt.pause():ms&&!zt.ended?cl():Ra())}function Qg(n){let e=Vi&&Vi[n];if(!e||!Kt)return null;let t=Sa.get(e);return t||(t=fetch(Jf+"v/"+e+".mp3").then(i=>i.ok?i.arrayBuffer():Promise.reject()).then(i=>new Promise((s,r)=>Kt.decodeAudioData(i,s,r))),Sa.set(e,t),t.catch(()=>Sa.delete(e)),Sa.size>90&&Sa.delete(Sa.keys().next().value)),t}function lh(){if(rl++,al){try{al.stop()}catch{}al=null}Ea=-1,ol=1,gr()}async function qg(n,e=2,t=1){if(!mr||!Zf||!Kt||document.hidden)return!1;await oh(),n=[].concat(n);for(let s of n)ll(s)||Wg.push(s);if(n=n.filter(ll),!n.length||Ea>=0&&e<=Ea&&e<3)return!1;lh();let i=rl;Ea=e;try{for(let s of n){let r=await Qg(s);if(i!==rl)return!1;if(r&&(ol=.42,gr(),await new Promise(a=>{let o=Kt.createBufferSource(),c=Kt.createGain();c.gain.value=t,o.buffer=r,o.connect(c),c.connect(ih),o.onended=a,setTimeout(a,r.duration*1e3+400),al=o,o.start(),window.__snd&&window.__snd.said.push(s)}),i!==rl))return!1}}catch{}return i===rl&&(al=null,Ea=-1,ol=1,gr(),Xg=Kt?ah():0),!0}function Ug(n){if(!Vi)return null;let e=th[n];if(!e||!e.length){e=[];for(let i=0;ll((n.includes(".")?n:"c."+n)+"."+i);i++)e.push(i);e.sort(()=>Ca()-.5),e.length>1&&e[0]===th[n+"!"]&&e.push(e.shift()),th[n]=e}if(!e.length)return null;let t=e.shift();return th[n+"!"]=t,(n.includes(".")?n:"c."+n)+"."+t}function Qi(n,e=[]){let t=bM[n]||[2,1,0];if(!mr||!Kt||!Vi){Kt&&oh();return}if(Ca()>t[1]||t[0]<3&&ah()-Xg<t[2])return;let i=[Ug(n),...[].concat(e).map(s=>s&&(ll(s)?s:Ug(s)))].filter(Boolean);return qg(i,t[0])}function nd(n,e,t,i){if(!n)return Qi("them",i&&i[0]===i[1]?[]:[]);let[s,r]=i||[1,0],a=[];return e&&ll("n."+e+".0")&&Ca()<.75?a.push("n."+e):s===r?a.push("level"):s===r+1?a.push("lead"):s>2&&s-r>1&&Ca()<.6&&a.push("again"),Ca()<.45&&a.push("emmagoal"),Qi({header:"goalhead",volley:"goalvolley",penalty:"goalpen",free:"goalfree"}[t]||"goal",a)}async function ch(n,e=1,t={}){if(!Kt||!Zf)return null;await oh();try{let i=await Qg("x."+n);if(!i)return null;let s=Kt.createBufferSource(),r=Kt.createGain();return s.buffer=i,t.loop&&(s.loop=!0,s.loopStart=.2,s.loopEnd=11.2),s.playbackRate.value=t.rate||1,r.gain.value=e,s.connect(r),r.connect(t.out||nh),s.start(ah()+(t.at||0)),{n:s,g:r}}catch{return null}}function id(n){mr=n,pM("kickademy.voice",n),n||lh()}var Jf,Kt,nh,Ta,ih,Vi,Yf,Sa,ah,Ca,dM,pM,mr,Kf,Zf,oh,mM,Ng,sl,zt,Fg,ms,jf,$f,ol,rh,Og,zg,gM,Gg,cl,sh,ll,Wg,al,Ea,rl,Xg,bM,th,Al,xM,sd=Ke(()=>{Jf="../sound/",Kt=null,nh=null,Ta=null,ih=null,Vi=null,Yf=null,Sa=new Map,ah=()=>Kt.currentTime,Ca=Math.random,dM=(n,e)=>{try{let t=localStorage.getItem(n);return t===null?e:t==="1"}catch{return e}},pM=(n,e)=>{try{localStorage.setItem(n,e?"1":"0")}catch{}},mr=dM("kickademy.voice",!0),Kf=!0,Zf=!0;oh=()=>Yf=Yf||fetch(Jf+"voice.json?v=3").then(n=>n.ok?n.json():Promise.reject()).then(n=>Vi=n).catch(()=>{Yf=null,Vi=null}),mM=["floodlights","cage","theblock","samba","glory","twelveyards","derbyday","victorylap"],Ng="floodlights",sl=[],zt=null,Fg=null,ms="",jf=!1,$f=.3,ol=1,rh=0,Og=!1,zg=n=>{Ng=n},gM="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";Gg=()=>Kf&&!Og&&!document.hidden,cl=()=>{Gg()&&zt&&ms&&zt.paused&&!zt.ended&&zt.play().catch(()=>{})};sh="";document.addEventListener("visibilitychange",()=>{zt&&(document.hidden?(zt.pause(),lh()):ms&&!zt.ended?cl():Ra())});ll=n=>!!(Vi&&Vi[n]),Wg=[],al=null,Ea=-1,rl=0,Xg=0;bM={kick:[2,1,0],kick3:[2,1,0],shot:[1,.55,.6],goal:[3,1,0],goalhead:[3,1,0],goalvolley:[3,1,0],goalpen:[3,1,0],goalfree:[3,1,0],them:[3,1,0],save:[2,.9,0],post:[2,1,0],miss:[2,.8,0],cross:[1,.6,.5],corner:[1,.8,.3],cornerthem:[1,.8,.3],throw:[0,.35,1],goalkick:[0,.4,1],foul:[2,1,0],penalty:[3,1,0],penaltythem:[3,1,0],free:[1,.9,.3],wall:[2,1,0],steal:[1,.5,1.6],skill:[1,.45,1.6],golden:[3,1,0],win:[3,1,0],lose:[3,1,0],draw:[3,1,0],last:[2,1,0],talk:[0,1,6],emma:[0,1,6],on:[0,.3,4]},th={};Al=()=>mr;document.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-a=vox]");e&&(id(!mr),e.textContent="Voices "+(mr?"on":"off"),e.setAttribute("aria-pressed",mr))});xM=()=>({song:sh,playing:!!zt&&!zt.paused,time:zt?zt.currentTime:0,prio:Ea,lvl:$f,duck:ol,map:Vi?Object.keys(Vi).length:0});location.hash.startsWith("#test")&&(window.__snd={state:xM,say:qg,call:Qi,goalCall:nd,said:[],get missing(){return[...new Set(Wg)]}})});function vr(n){jg={menu:.5,match:.3,shot:.13,result:.42}[n],Jg()}function ad(n){hh=Math.max(0,Math.min(1,n/100)),Jg(),ed(hh>0)}function od(){if(!Ah||document.hidden)return null;if(Zt)return Zt;let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;Zt=new n,Pi=Zt.createGain(),Pi.gain.value=.86,Pi.connect(Zt.destination),rd=Zt.createBuffer(1,Zt.sampleRate*2,Zt.sampleRate);let e=rd.getChannelData(0),t=0,i=0,s=0;for(let r=0;r<e.length;r++){let a=Math.random()*2-1;t=.99765*t+a*.099,i=.963*i+a*.2965,s=.57*s+a*1.0526,e[r]=(t+i+s+a*.1848)*.2}return kg(Zt,Pi),ch("crowd",.16,{loop:!0,out:Pi}),Zt}function Ba(){let n=od();n&&n.state!=="running"&&n.resume().catch(()=>{})}function ld(n){Ah=n,Vg(n),ed(n&&hh>0),Pi&&Pi.gain.setTargetAtTime(Ah?.86:0,Zt.currentTime,.02)}function Kg(){Zt&&(document.hidden?(td(!0),Zt.suspend().catch(()=>{})):(td(!1),Ah&&Ba()))}function gs(n,{type:e="bandpass",f:t=1e3,q:i=1,gain:s=.5,attack:r=.005,release:a,at:o=0,f2:c}={}){if(!od())return;let l=Zt.currentTime+o,A=Zt.createBufferSource();A.buffer=rd,A.loop=!0;let u=Zt.createBiquadFilter();u.type=e,u.frequency.setValueAtTime(t,l),u.Q.value=i,c&&u.frequency.exponentialRampToValueAtTime(c,l+n);let h=Zt.createGain();return h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(s,l+r),h.gain.exponentialRampToValueAtTime(1e-4,l+(a??n)),A.connect(u),u.connect(h),h.connect(Pi),A.start(l,Math.random()),A.stop(l+(a??n)+.05),h}function Pa(n,e,{type:t="sine",gain:i=.3,at:s=0,to:r,attack:a=.004}={}){if(!od())return;let o=Zt.currentTime+s,c=Zt.createOscillator();c.type=t,c.frequency.setValueAtTime(n,o),r&&c.frequency.exponentialRampToValueAtTime(r,o+e);let l=Zt.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(i,o+a),l.gain.exponentialRampToValueAtTime(1e-4,o+e),c.connect(l),l.connect(Pi),c.start(o),c.stop(o+e+.05)}var Zt,Pi,rd,Ah,hh,jg,Jg,kn,cd=Ke(()=>{sd();zg("twelveyards");Ah=!0,hh=.55,jg=.5,Jg=()=>Hg(jg*hh/.55);kn={kick(n=1){Pa(144,.21,{gain:.57*n,to:48}),gs(.085,{f:1250,q:.68,gain:.33*n}),gs(.15,{type:"lowpass",f:750,gain:.42*n})},net(){gs(.36,{f:1650,q:.68,gain:.22,f2:590}),gs(.21,{type:"lowpass",f:420,gain:.27})},post(){for(let[n,e]of[[518,.14],[1048,.045],[1720,.018]])Pa(n,.52,{gain:e});gs(.08,{f:1430,gain:.14})},bounce(n=.5){Pa(125,.14,{gain:.28*n,to:65})},glove(){gs(.14,{f:870,q:.85,gain:.58}),Pa(180,.155,{gain:.39,to:78}),gs(.105,{f:1420,gain:.21,at:.022})},goal(){ch("roar",.8,{out:Pi}),gs(.48,{type:"lowpass",f:570,gain:.16,attack:.052})},ooh(){ch("ooh",.5,{out:Pi}),gs(.28,{f:480,q:1,gain:.13,attack:.033,f2:295})},tension(){vr("shot")},click(){Pa(320,.085,{gain:.064,to:190})},fanfare(){[233.08,293.66,349.23,466.16].forEach((n,e)=>Pa(n,.62,{gain:.113,at:e*.133,attack:.018}))}}});function $g(n,e,t,i,s){let r=Qs(e,n,-1),a=Ad(r),o=lt(Math.hypot(...r),Math.abs(i-s)+.01,i+s-2e-4),c=(o*o+i*i-s*s)/(2*o),l=Math.sqrt(Math.max(0,i*i-c*c)),A=Ad(hd(a,hd(t,a)));return[Qs(Qs(n,a,c),A,l),Qs(n,a,o)]}function ph(n,e=[0,1],t=null){let i=e[2]||0;n<i-.07?(e=[0,1.08],n=Math.min(n,-.07)):i>0&&(n=(n-i+.07)*(1+Math.min(.09,i*.62))-.07);let s=t?.[2];n>0&&(n*=s===2?.66:s===0?.86:1.02);let r=Math.abs(e[0])<.45?0:Math.sign(e[0]),a=r||1,o=!!r,c=(V,Y)=>Zg((n-V)/(Y-V)),l=e[1],A=lt((l-.26)/1.84),u=lt((Math.abs(e[0])-.8)/2.15,.14,1.03),h=c(-.37,-.07)*(1-c(-.07,.14)),f=c(-.07,.39),p=c(.015,.37),g=c(-.1,.08),m=.62+A*.24,d=c(.48,m),b=c(m,m+.42),y=Da(yM*b),x=Da(11*n)*.045*(1-c(-.48,-.12)),S=.017*Da(7*n)*(1-g),E=0,v,M,L,C,P;if(o){let V=lt((n+.07)/.65);v=x+a*(u*(1.98*Zg(V)+.43*f)+.085*d+.047*b);let Y=lt((n-.085)/(m-.085));M=.847+S-.142*h+.032*g+(.06+.69*A)*4*Y*(1-Y)-.66*Y*Y,M=Math.max(.219,M-.035*y)-.005*b,L=.03+.28*f+.16*d+.05*b,C=a*(.14*g+(1.56-.59*A-.14)*f+(.59*A-.253)*d-.12*b),P=.23+.21*h-.18*f+.44*b}else v=x+e[0]*.56*f,M=.84+S-.13*h+(A-.5)*.53*f*(1-c(.55,.87)),L=.03+.23*f,C=0,P=.26+.23*h+(.46-A*.49)*f*(1-c(.56,1.04));let U=[v,M,L],O=[Da(C)*uh(P),uh(C)*uh(P),Da(P)],R=[uh(C),-Da(C),0],H=Ad(hd(R,O)),G=(V,Y,re)=>Qs(Qs(Qs(U,O,Y),R,V),H,re),F=G(0,.74,.03),Q=G(0,.56,0),z={base:U,up:O,right:R,front:H,head:F,neck:Q,arms:[],legs:[]};for(let V of[-1,1]){let Y=V===a,re=G(V*.1,-.07,0),Re=[V*(.275+.045*h)+x*.48,.071,Y?.018:-.018];if(o){let $=Y?c(-.075,.32):c(.08,.36),we=[v-a*((Y?.48:.75)+.16*d),Math.max(.081,M+(Y?-.28:.018)+.13*f-.17*A+.11*d),L-(Y?.46:.19)+.09*b];Y||(we[1]+=.125*d+.088*y),we[1]=dh(we[1],Y?.104:.17,b),we[2]=dh(we[2],L+(Y?-.16:.06),b),Re=fh(Re,we,$)}else Re[0]+=V*.13*f*(1-c(.56,1)),Re[1]+=Math.max(0,M-.93);let[J,oe]=$g(re,Re,[V*.21,o?f*(.36-.19*b):0,1],.42,.4),ue=G(.25*V,.49,0),Ee=G(V*(.47+h*.11),.02-h*.09,.23+h*.07),ae;if(o){let $=lt(l+E-.065+(Y?-.11:.14),.145,2.25),me=M+(Y?-.12:.12),we=dh($,me+.09,d);ae=[v+a*(1.16-(Y?.06:.01)-.11*A),Math.max(.135,we),L+.36+(Y?.02:.1)],ae=fh(ae,[v+a*(Y?.83:.49),Y?.115:.168,L+(Y?.46:.76)],b)}else{let $=lt(l+E,.24,2.14);ae=fh([V*.112,$,L+.55],Ee,c(.6,1.14))}let Fe=fh(Ee,ae,p),[wt,K]=$g(ue,Fe,[V*.58,-.87+1.75*d,-.43+.45*b],.3,.334);z.arms.push({s:V,shoulder:ue,elbow:wt,palm:K}),z.legs.push({s:V,hip:re,knee:J,foot:oe,tilt:o?p*(Y?.49:.83):0})}return z}function ev(n){let e=[[n.base,n.neck,.189,"body"],[n.head,n.head,.132,"head"]];for(let{shoulder:t,elbow:i,palm:s}of n.arms)e.push([s,s,.137,"glove"],[i,s,.078,"arm"],[t,i,.078,"arm"]);for(let{hip:t,knee:i,foot:s}of n.legs)e.push([t,i,.091,"leg"],[i,s,.076,"leg"],[s,Qs(s,[0,0,.145]),.069,"boot"]);return e}var Da,uh,yM,lt,dh,Qs,fh,Ad,hd,Zg,mh=Ke(()=>{Da=Math.sin,uh=Math.cos,yM=Math.PI,lt=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),dh=(n,e,t)=>n+(e-n)*t,Qs=(n,e,t=1)=>n.map((i,s)=>i+t*e[s]),fh=(n,e,t)=>n.map((i,s)=>dh(i,e[s],t)),Ad=n=>n.map(e=>e/(Math.hypot(...n)||1)),hd=([n,e,t],[i,s,r])=>[e*r-t*s,t*i-n*r,n*s-e*i],Zg=n=>(n=lt(n),n*n*(3-2*n))});function dd(n){let e=n>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296)}function wM(n,e,t){let s=1.15*t.reach,r=.78*t.reach,a=Math.abs(n),o=Math.sign(n)||1;if(a<.6&&e<1.95)return{bx:n*.45,by:0,th:Math.asin(Math.max(-.5,Math.min(.5,n/1.6))),crouch:e<.7?1:0,mode:"stand"};if(a<.75)return{bx:n*.5,by:Math.max(0,Math.min(r,e-2.12+.2)),th:n*.3,crouch:0,mode:"jump"};let c=null;for(let l=0;l<=88;l+=2){let A=l*Math.PI/180,u=a-2.12*Math.sin(A),h=e-2.12*Math.cos(A);u<-.3||u>s||h<-.05||h>r||(!c||h<c.by)&&(c={bx:u,by:Math.max(0,h),th:A})}if(!c){let l=(e<.6?86:Math.min(82,30+a*14))*Math.PI/180;c={bx:s,by:Math.max(0,Math.min(r,e-2.12*Math.cos(l))),th:l}}return{bx:c.bx*o,by:c.by,th:c.th*o,crouch:0,mode:"dive"}}function tv(n,e,t,i){if(n.t+=e,n.caught)return;if(n.t>=n.react&&t&&!(n.plan&&n.plan.pose)){let l=n.plan?Math.min(1,(n.t-n.react)/Math.max(.2,n.plan.tc-n.react)):0,A=i(n.read+(1-n.read)*n.track*l),u=A?n.t+A.t:n.t+.8,h=A?Math.max(-3.66-.4,Math.min(3.66+.4,A.x)):n.x0,f=A?Math.max(.15,Math.min(2.6,A.y)):1;n.plan={cx:h,cy:f,tc:u,start:null,pose:null,dur:0}}if(!n.plan)return;let s=n.plan;if(!s.pose){let l=s.cx-n.x0;n.x0+=Math.sign(l)*Math.min(Math.abs(l)*.6,1.8*n.quick*e);let A=wM(s.cx-n.x0,s.cy,n),u=(A.mode==="stand"?.2:A.mode==="jump"?.32:.3+.08*Math.abs(s.cx-n.x0))/n.quick;if(n.t>=s.tc-u-.04||n.t>n.react+1.2)s.pose=A,s.start=n.t,s.dur=u,n.mode=A.mode;else{n.bx=n.x0;return}}let r=s.pose,a=Math.min(1,(n.t-s.start)/s.dur),o=1-(1-a)*(1-a);if(r.mode==="stand"){n.bx=n.x0+r.bx*o,n.by=0,n.th=r.th*o,n.crouch=r.crouch*o;return}let c=n.t-s.start-s.dur;if(n.bx=n.x0+r.bx*o,n.th=r.th*o,c<=.08)n.by=r.by*Math.sin(Math.min(1,a*1.15)*Math.PI/2);else{let l=Math.min(1,(c-.08)/.4);if(n.by=r.by*(1-l*l),r.mode==="dive"){let A=Math.sign(r.th)*Math.PI/2;n.th=r.th+(A-r.th)*l*l}}}function nv(n){let e=n.crouch?2.12-.55*n.crouch:2.12,t=ul(n.bx,n.by+.12,n.z),i=ul(n.bx+Math.sin(n.th)*e,n.by+Math.cos(n.th)*e,n.z);return{a:t,b:i,r:.24}}function pd(n){return{p:[...n],v:ul(),w:ul(),knuckle:null,t:0,rolled:0}}function _M(n,e){let t=n.v,i=n.w,s=fl(t);e[0]=-.0135*s*t[0]+.0102*(i[1]*t[2]-i[2]*t[1]),e[1]=-9.81-.0135*s*t[1]+.0102*(i[2]*t[0]-i[0]*t[2]),e[2]=-.0135*s*t[2]+.0102*(i[0]*t[1]-i[1]*t[0]);let r=n.knuckle;if(r&&s>14&&n.p[1]>.11+.02){let a=Math.min(1,(s-14)/10);e[0]+=r.ax*a*Math.sin(n.t*r.fx+r.px),e[1]+=r.ay*a*Math.sin(n.t*r.fy+r.py)}}function hl(n,e,t,i,s,r){let a=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],o=[n.p[0]-e[0],n.p[1]-e[1],n.p[2]-e[2]],c=Math.max(0,Math.min(1,ud(o,a)/(ud(a,a)||1))),l=[e[0]+a[0]*c,e[1]+a[1]*c,e[2]+a[2]*c],A=[n.p[0]-l[0],n.p[1]-l[1],n.p[2]-l[2]],u=fl(A),h=.11+i;if(u>=h||u===0)return null;let f=[A[0]/u,A[1]/u,A[2]/u];n.p[0]=l[0]+f[0]*h,n.p[1]=l[1]+f[1]*h,n.p[2]=l[2]+f[2]*h;let p=ud(n.v,f);if(p>=0)return null;let g=-p;return n.v[0]-=(1+s)*p*f[0],n.v[1]-=(1+s)*p*f[1],n.v[2]-=(1+s)*p*f[2],r||(n.w[0]*=.3,n.w[1]*=.3,n.w[2]*=.3),n.knuckle=null,{n:f,q:l,t:c,speed:g}}function vh(n,e){return{b:n,world:e,ev:[],result:null,flags:{wall:0,keeper:0,post:0,crossed:!1,goal:!1},time:0,settle:0,cross:null,inGoal:!1}}function md(n,e){let t=n.b,i=n.world,s=n.flags;if(n.time+=e,t.t+=e,i.keeper){let o=i.keeper;if(o.caught){let c=nv(o);t.p[0]=c.a[0]+(c.b[0]-c.a[0])*.62,t.p[1]=Math.max(.11,c.a[1]+(c.b[1]-c.a[1])*.62),t.p[2]=o.z+.25,t.v[0]=t.v[1]=t.v[2]=0,tv(o,e,t,()=>null),iv(n);return}tv(o,e,t,c=>MM(t,c,i.wall))}_M(t,gh),t.v[0]+=gh[0]*e,t.v[1]+=gh[1]*e,t.v[2]+=gh[2]*e;let r=t.p[2];t.p[0]+=t.v[0]*e,t.p[1]+=t.v[1]*e,t.p[2]+=t.v[2]*e;let a=Math.exp(-e/6);if(t.w[0]*=a,t.w[1]*=a,t.w[2]*=a,t.p[1]<.11){if(t.p[1]=.11,t.v[1]<0){let o=-t.v[1];t.v[1]=o>.7?o*.5:0,o>1.2&&n.ev.push({type:"bounce",speed:o,p:[...t.p]}),t.v[0]*=.93,t.v[2]*=.93,t.w[0]*=.7,t.w[1]*=.85,t.w[2]*=.7,t.knuckle=null}if(t.v[1]===0){let o=Math.max(0,1-1.1*e);t.v[0]*=o,t.v[2]*=o,t.rolled=1}}if(i.wall)for(let o of i.wall){if(Math.abs(t.p[0]-o.x)>.6||Math.abs(t.p[2]-o.z)>.6)continue;let c=hl(t,[o.x,.18,o.z],[o.x,1.6,o.z],.25,.3,!1);c&&(s.wall++,n.ev.push({type:"wall",speed:c.speed,p:[...t.p],who:o}))}if(i.keeper&&!i.keeper.caught&&t.p[2]<3&&t.p[2]>-1){let o=i.keeper,c=nv(o),l=hl(t,c.a,c.b,c.r,.28,!1);if(l){s.keeper++;let A=l.t<.75;l.speed<14.5&&A&&!s.goal?(o.caught=!0,n.ev.push({type:"catch",speed:l.speed,p:[...t.p]})):(t.v[0]+=Math.sign(t.p[0]-o.x0||1)*l.speed*.25,t.v[2]=Math.abs(t.v[2])*.6+1.5,n.ev.push({type:"save",speed:l.speed,p:[...t.p]}))}}if(t.p[2]>-2-.3&&t.p[2]<.5){let o=[[[-3.66,0,0],[-3.66,2.44,0]],[[3.66,0,0],[3.66,2.44,0]],[[-3.66,2.44,0],[3.66,2.44,0]]];for(let c=0;c<3;c++){let l=hl(t,o[c][0],o[c][1],.06,.62,!0);l&&(s.post++,n.ev.push({type:c===2?"bar":"post",speed:l.speed,p:[...t.p]}))}}if(!s.crossed&&t.p[2]<-.11&&r>=-.11&&(s.crossed=!0,n.cross={x:t.p[0],y:t.p[1],t:n.time,speed:fl(t.v)},Math.abs(t.p[0])<3.66&&t.p[1]<2.44&&(s.goal=!0,n.inGoal=!0,n.ev.push({type:"goal",p:[...t.p]}))),n.inGoal){let o=!1;t.p[2]<-2+.11&&(t.p[2]=-2+.11,t.v[2]<0&&(o=fl(t.v)>3,t.v[2]*=-.08,t.v[0]*=.35,t.v[1]*=.35)),Math.abs(t.p[0])>3.66-.11&&(t.p[0]=Math.sign(t.p[0])*(3.66-.11),t.v[0]*t.p[0]>0&&(o=o||Math.abs(t.v[0])>3,t.v[0]*=-.1,t.v[2]*=.5)),t.p[1]>2.44-.11&&(t.p[1]=2.44-.11,t.v[1]>0&&(o=o||t.v[1]>3,t.v[1]*=-.1,t.v[2]*=.6)),o&&n.ev.push({type:"net",p:[...t.p],v:[...t.v]})}else s.crossed&&t.p[2]<-4.6&&t.v[2]<0&&(t.p[2]=-4.6,t.v[2]*=-.3,t.v[0]*=.5,t.p[1]<1.1&&n.ev.push({type:"board",p:[...t.p]}));Math.abs(t.p[0])>33&&t.v[0]*t.p[0]>0&&(t.v[0]*=-.3),iv(n)}function iv(n){if(n.result)return;let e=n.flags,t=n.b;if(e.goal){n.result=sv(n,"goal");return}let s=fl(t.v)<.4&&t.p[1]<=.11+.01,r=n.world.keeper&&n.world.keeper.caught;if(e.crossed||s||r||n.time>5||e.keeper&&n.time>(n.keeperAt||(n.keeperAt=n.time))+1.4){let a="short";e.keeper?a="save":e.wall?a="wall":e.post?a="post":e.crossed&&(a=n.cross.y>=2.44?"over":"wide"),n.result=sv(n,a)}}function sv(n,e){return{kind:e,at:n.time,cross:n.cross,post:n.flags.post>0,keeper:n.flags.keeper>0,wall:n.flags.wall>0}}function MM(n,e,t){let i={p:[...n.p],v:[...n.v],w:[n.w[0]*e,n.w[1]*e,n.w[2]*e],knuckle:null,t:n.t},s=vh(i,{wall:t,keeper:null});for(let r=0;r<400&&(rv(s,1/120),!(s.flags.crossed||s.result));r++)if(i.p[2]<.6&&i.v[2]<0){let a=(i.p[2]+0)/-i.v[2];return{x:i.p[0]+i.v[0]*a,y:Math.max(.11,i.p[1]+i.v[1]*a-4.9*a*a),t:s.time+a}}return s.cross?{x:s.cross.x,y:s.cross.y,t:s.cross.t}:null}function rv(n,e){let t=n.world.keeper;n.world.keeper=null,md(n,e),n.world.keeper=t}function fd(n,e,t,i,s){let r=pd(n),a=av(t,i);r.v=[a[0]*e,a[1]*e,a[2]*e],r.w=[...s];let o=vh(r,{wall:null,keeper:null});for(let c=0;c<360;c++){if(rv(o,1/120),o.flags.crossed)return{x:o.cross.x,y:o.cross.y};if(o.result||r.v[2]>0)break}return{x:r.p[0],y:-1-Math.max(0,r.p[2])}}function ov(n,e,t,i){let s=e.x-n[0],r=n[2],a=Math.atan2(s,r),o=Math.hypot(s,r),c=Math.atan2(e.y-n[1],o)+.5*Math.asin(Math.min(1,9.81*o/(t*t))),l=.003;for(let u=0;u<7;u++){let h=fd(n,t,a,c,i),f=h.x-e.x,p=h.y-e.y;if(Math.abs(f)<.01&&Math.abs(p)<.01)break;let g=fd(n,t,a+l,c,i),m=fd(n,t,a,c+l,i),d=(g.x-h.x)/l,b=(m.x-h.x)/l,y=(g.y-h.y)/l,x=(m.y-h.y)/l,S=d*x-b*y;if(Math.abs(S)<1e-6)break;let E=(x*f-b*p)/S,v=(-y*f+d*p)/S,M=Math.max(Math.abs(E),Math.abs(v));M>.15&&(E*=.15/M,v*=.15/M),a-=E,c-=v,c=Math.max(-.06,Math.min(.78,c))}let A=av(a,c);return[A[0]*t,A[1]*t,A[2]*t]}var ul,ud,fl,gh,av,lv=Ke(()=>{ul=(n=0,e=0,t=0)=>[n,e,t],ud=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],fl=n=>Math.hypot(n[0],n[1],n[2]);gh=ul();av=(n,e)=>[Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e)]});function cv(n,e){return!Array.isArray(n)||!n.every(Number.isFinite)?!1:e?n.length===4&&Math.abs(n[0])<=4.2&&n[1]>=.12&&n[1]<=2.98&&[0,1,2].includes(n[2])&&[1,-1].includes(n[3]):(n.length===2||n.length===3&&n[2]>=0&&n[2]<=.26)&&Math.abs(n[0])<=3.6&&n[1]>=.12&&n[1]<=2.35}function gd(n,e){let[t,i,s,r]=n,a=dd(e),o=()=>(a()+a()+a()-1.5)*[.105,.32,.16][s],c={x:t+o(),y:Math.max(.12,i+o()*.84)},l=[22,29.5,16.2][s],A=[27*r,0,-18*r][s],u=[s===2?14:0,A,0],h=ov(Vn,c,l,u);return{speed:l,v:h,w:u,wy:A,top:0,knuckle:null}}function dl(n,e,t,i=!1){if(!cv(n,!0)||!cv(e,!1))throw Error("Invalid play");let s=gd(n,t),{v:r,w:a}=s,o=pd(Vn);o.v=r.slice(),o.w=a.slice();let c=vh(o,{keeper:null,wall:[]}),l=[],A=[],u="",h=0;for(let p=0;p<=445;p++){if(i&&l.push(o.p.slice()),md(c,1/240),!c.flags.crossed&&!u&&o.p[2]<1.4&&o.v[2]<0){let g=ph(c.time,e,n);for(let[m,d,b,y]of ev(g))if(hl(o,m,d,b,.34,!1)){u=y,c.flags.keeper++,o.v[2]=Math.max(3,Math.abs(o.v[2])*.55),o.v[0]+=Math.sign(o.p[0]||1)*2.6,o.v[1]=Math.max(1.7,o.v[1]*.72),c.ev.push({type:"save",p:[...o.p]});break}}for(let g of c.ev.splice(0))A.push({...g,t:c.time});!h&&(u||c.flags.crossed||c.flags.post&&o.v[2]>0)&&(h=c.time)}let f=u?"Save":c.flags.goal?"Goal":c.flags.post?"Woodwork":c.cross?.y>2.44?"Over":"Wide";return{shot:s,frames:l,events:A,result:f,saved:u,decide:h||.86}}function pl(n){let e=[0,0],t=[0,0];n.forEach((s,r)=>{t[r%2]++,s.result==="Goal"&&e[r%2]++});let i=-1;if(n.length<=10)for(let s of[0,1])e[s]>e[1-s]+5-t[1-s]&&(i=s);else n.length%2===0&&e[0]!==e[1]&&(i=e[0]>e[1]?0:1);return{goals:e,taken:t,winner:i}}function vd(n,e){let t=Math.random,i=[.28,1.08,2.08][Math.floor(t()*3)];if(n)return[(t()<.5?-1:1)*(t()<.22?t()*.7:1.52+2.11*t()),lt(i+(t()-.5)*.59,.14,2.59),Math.floor(t()*3),t()<.76?1:-1];let s=e.filter((a,o)=>o%2===0).slice(-2),r=s.length&&t()<.38?s[s.length-1].kick:null;return[r?Math.abs(r[0])<1?0:Math.sign(r[0])*2.88:t()<.21?0:t()<.5?-2.88:2.88,r?r[1]<.68?.28:r[1]>1.55?2.08:1.08:i]}var Vn,Av,bd=Ke(()=>{mh();lv();Vn=[0,.11,11];Av=(n,e,t)=>{let i=t(),s=9;for(let r=0;r<e;r++){let a=r?t():i,o=dd(a),c=()=>o()+o()+o()-1.5,l=Math.hypot(c(),c());l<s&&(s=l,i=a)}return i}});function uv(n,e,t,i){let s=e.join()+"/"+t.join()+!!i;if(n.meet?.key===s)return n.meet;let r=.5;if(i){let A=0;for(;A<i.length-1&&i[A][2]>.62;)A++;r=A/240,n.decide&&(r=Math.min(r,n.decide))}let a=EM(ph(r,e,t).arms),o=i&&i[Math.round(r*240)],c=o?Math.hypot(o[0]-a[0],o[1]-a[1]):9,l=o&&c<(n.result==="Save"?1.3:n.result?0:.34)?[o[0],Math.max(.12,o[1]),o[2]-.06]:null;if(l){let A=lt(1.7-c,.45,1);a[0]+=(l[0]-a[0])*A,a[1]+=(l[1]-a[1])*A}return a[2]=o?Math.min(1,Math.max(.35,o[2]-.06)):.52,n.meet={key:s,at:r,hands:a,grab:l}}function pv(n,e,t,i){let s=new vA({canvas:n,antialias:!0,powerPreference:"high-performance"});s.outputColorSpace=Mt,s.toneMapping=lr,s.shadowMap.enabled=!0,s.shadowMap.type=ar;let r={shadows:!0,shadowSize:2048,glow:(navigator.deviceMemory||8)>3},a=Jm(s,r,[["KICKADEMY","#1557d6","#ffffff"],["PENALTY DUEL","#ffd23f","#10142e"],["PLAY FAIR","#ff5d73","#ffffff"],["MATCH NIGHT","#10142e","#64ffe0"]]),o=a.scene;a.setSky("duel"),a.aimShadow(new br(0,0,6),11);let c=new Is(16774111,.55);c.position.set(-3,4,6),o.add(c);let l=new Is(10471679,1.5);l.position.set(3,3,-5),o.add(l);let A=new Bn(48,1,.05,600),u=[ml(0,!1),ml(1,!1)],h=[ml(0,!0),ml(1,!0)],f=Bg(),p=Dg(),g=Lg();for(let K of u.concat(h))o.add(K.root);let m=(K=null)=>{xd=K;for(let $ of[0,1]){let me=u[$],we=ml($,!1);we.root.visible=me.root.visible,o.add(we.root),u[$]=we,b===me&&(b=we),me.free()}};o.add(f,p.mesh,g.mesh);let d=new br(0,0,-1),b,y,x=1,S="menu",E=0,v=0,M,L=0,C=!1,P=!1,U=!1;location.hash==="#test"&&(window.__pitch={get s(){return{t:v,state:S,sequence:M,ball:f,striker:b,keeper:y,cam:A,W:a,scene:o,renderer:s}},step(K){E+=K,Fe(K),a.update(E,K),p.update(A),g.update(K,E),a.render(o,A)},look(...K){F(...K),a.render(o,A)},prepare:ue,set(K){v=K,S="still"}});let O=Math.min(devicePixelRatio,1.65),R=performance.now(),H=0;function G(K){b=u[K],y=h[1-K];for(let $ of[...u,...h])$.root.visible=$===b||$===y}function F(K,$,me,we,He,it,gt,tt){A.near=.05;let Oe=Math.hypot(K-we,$-He,me-it);A.position.set(K,$,me),A.lookAt(we,He,it),A.fov=2*Math.atan(Math.max(tt,gt/A.aspect)*.5/Oe)/SM,A.updateProjectionMatrix(),A.updateMatrixWorld()}function Q(){let K=A.aspect<.94;if(a.screen.visible=a.goal.userData.mesh.visible=!U,U){F(0,5.35,-8.75,0,1.5,0,8.94,6.05);return}let $=U?10.15:K?18.65:20.2,me=U?1.35:K?2.45:2.27,we=U?8.5:K?9.22:11.4,He=U?5.1:K?7:8.9,it=U?1.13:K?-.53:-.25;F(U?0:-.79*x,me,$,0,it,0,we,He)}function z(){let K=new br(-3.66,2.44,0).project(A),$=new br(3.66,0,0).project(A),me=new br(0,1.08,0).project(A);return{x:(Math.min(K.x,$.x)+1)*innerWidth/2,y:(1-K.y)*innerHeight/2,w:Math.abs($.x-K.x)*innerWidth/2,h:(K.y-$.y)*innerHeight/2,cx:(1+me.x)*innerWidth/2,cy:(1-me.y)*innerHeight/2}}function V(){A.aspect=innerWidth/innerHeight,s.setPixelRatio(O),s.setSize(innerWidth,innerHeight,!1),(S==="aim"||S==="live")&&Q()}function Y(){for(let K of[...u,...h])K.mood=null,il(K,.05,0);f.position.set(...Vn),f.rotation.set(0,0,0),p.clear(),a.cheer.value=0,P=!1}function re(K,$,me){G(K),U=$,x=me,S="aim",Y(),Q(),b.root.visible=!0}function Re(K,$,me){re(K,$,me),S="live",C=!1,L=-1,v=-mi,M=null}function J(K,$,me,we,He){if(S!=="live")return;v=K,x=$[3];let it=$.join("/")+"/"+we;if(M?.id!==it){let tt={...gd($,we),chip:$[2]===2},Oe=$A(Vn,d,x),vt=Xf(b,Wf(Vn,tt,x,Oe),Vn);M={id:it,plan:vt,event:0,shot:tt}}let gt=M;if(v<-mi?eh(b,gt.plan.from,Vn,E,x):qf(b,gt.plan,v+mi),nl(y,{t:v,time:E,late:me[2],...uv(gt,me,$,He?.frames),ball:f.position}),v>=0&&He){let tt=v*240,Oe=Math.floor(tt);f.position.fromArray(He.frames[Oe]).lerp(hv(He.frames[Oe+1]),tt-Oe),f.rotation.set(-v*14,v*gt.shot.wy,0),p.push(f.position),p.fade=.42}}function oe(K,$,me){let we=f.quaternion.clone();ue(K,$),v=me,S="play",L=-1,C=!1,f.quaternion.copy(we),f.position.fromArray(M.frames[Math.floor(me*240)])}function ue(K,$){G($),Y(),x=K.kick[3];let me=dl(K.kick,K.block,K.seed,!0),we=$A(Vn,d,x);M={...me,...K,plan:Xf(b,Wf(Vn,{...me.shot,chip:K.kick[2]===2},x,we),Vn),event:0}}function Ee(){ue({kick:[2.95,2.02,0,1],block:[2.88,2.08],seed:314159},0),S="menu",v=.355}function ae(K,$,me=-1){L=me,C=me!==-1,ue(K,$),S="play",v=-mi-.23,C||kn.tension()}function Fe(K){let $=M,me=S==="menu",we=v;if(me)v+=K*.076,v>.662&&(v=.331,Y());else if(S==="play"){let Oe=v>=-.102&&v<.092||v>=$.decide-.125&&v<$.decide+.13;v=Math.min(1.8,v+K*(C?Oe?.16:.54:Oe?.39:1)),we<0&&v>=0&&(v=0,kn.kick($.shot.speed/28))}v<-mi?eh(b,$.plan.from,Vn,E,x):qf(b,$.plan,v+mi),nl(y,{t:v,time:E,late:$.block[2],...uv($,$.block,$.kick,$.frames),ball:f.position,sad:$.result==="Goal"&&v>$.decide});let He=Math.max(0,v)*240,it=Math.floor(He),gt=$.frames;f.position.fromArray(gt[it]).lerp(hv(gt[it+1]),He-it),f.rotation.set(-Math.max(0,v)*14,Math.max(0,v)*$.shot.wy,0),v>0&&v<1.2&&S!=="still"&&p.push(f.position),p.fade=lt(1-(v-$.decide)*2)*.59;let tt=$.kick[0]<0?-1:1;if((me||C)&&(a.screen.visible=a.goal.userData.mesh.visible=!0),me){b.root.visible=!1;let Oe=1.93+Math.sin(E*.85)*.15;F(4.7,1.53,5.2,Oe,1.26,0,5.2,4.52)}else if(!C&&L===-1)Q();else if(L===1){let Oe=lt(v/$.decide),vt=lt(-v/.85),Et=Math.max(.06,f.position.z+1.15*vt);F(-x*(4.5+Oe*1.6),1.13,Et+2+1.4*Oe,f.position.x*.52-x*.46*vt,Math.max(.9,f.position.y*.65),Et,4.38+Oe*.56,4.18)}else if(L===2)F(tt*3.3,1.25,-1.74,f.position.x*.54,Math.max(.91,f.position.y),Math.max(.6,f.position.z*.68),5.9,4.8);else{let Oe=A.aspect<.94,vt=lt((v+mi)/mi),Et=vt*vt*(3-2*vt),rn=lt((v-.008)/Math.max(.38,$.decide+.015)),At=rn*rn*(3-2*rn);if(L===0||!U||v<.075){let hn=((Oe?18.65:20.2)-(Oe?2.8:3.55)*Et)*(1-At)+At*7.4,xt=x*(-.79+1.86*Et)*(1-At)+$.kick[0]*.35*At,ft=(Oe?6.8:8.1)*Et*(1-At),fe=Oe?-.53:-.25,Gt=fe+(1.01-fe)*Et,ke=Oe?9.22:11.4,Ge=Oe?7:8.9;F(xt,(Oe?2.45:2.27)*(1-Et)+Et*(1.65-.2*At),hn,.48*$.kick[0]*At,Gt,ft,(ke-2.84*Et)*(1-At)+At*6.85,Ge-(Oe?1.8:2.08)*Et-1.36*At)}else b.root.visible=!1,F(-.95*tt*(1-At),1.4,10.9-4.9*At,$.kick[0]*At*.49,1.04,0,8.66-2.28*At,4.35)}if(!me&&S==="play"){for(;$.event<$.events.length&&$.events[$.event].t<=v;){let Oe=$.events[$.event++];Oe.type==="goal"?(kn.goal(),a.cheer.value=1,g.fire(new br(f.position.x,2.38,-1),82)):Oe.type==="net"?(kn.net(),a.netHit(Oe.p,Oe.v)):Oe.type==="save"?(kn.glove(),kn.ooh()):Oe.type==="post"||Oe.type==="bar"?kn.post():Oe.type==="bounce"&&kn.bounce(.5)}!P&&v>$.decide+.1&&(P=!0,b.mood=$.result==="Goal"?"jump":"sad",il(y,$.result==="Goal"?0:.9,$.result==="Goal"?-.25:.1),e($,C)),v>Math.max(1.45,$.decide+.76)&&(S="still",t(C))}}function wt(K){requestAnimationFrame(wt);let $=(K-R)/1e3;if(document.hidden||S==="menu"&&$<.032)return;R=K;let me=lt($,0,.074);E+=me;for(let we of[b,y])Rg(we,me);$>.05&&++H>45&&(r.glow?r.glow=!1:O>1?(O=Math.max(1,O-.3),V()):s.shadowMap.enabled&&(s.shadowMap.enabled=!1,o.traverse(we=>{we.material&&(we.material.needsUpdate=!0)})),H=0),S==="live"?i(K):S==="aim"?(eh(b,$A(Vn,d,x),Vn,E,x),nl(y,{t:-4,time:E,at:0,hands:[0,1,1],ball:f.position})):Fe(me),a.update(E,me),p.update(A),g.update(me,E),a.render(o,A)}return V(),Ee(),requestAnimationFrame(wt),{dress:m,aim:re,play:ae,menu:Ee,resize:V,rect:z,tracking:Re,sample:J,carry:oe}}var br,hv,SM,EM,dv,TM,xd,fv,CM,ml,mv=Ke(()=>{Wt();Km();Cf();Pg();Ig();cd();bd();mh();br=I,hv=n=>new br(...n),SM=Math.PI/180,EM=n=>n[0].palm.map((e,t)=>(e+n[1].palm[t])/2);dv=[{shirt:"#1557d6",trim:"#ffd23f",shorts:"#0e2f7a",socks:"#1557d6",style:"stripes",boots:"#ff5a1f",skin:"#c98d5e",hair:"#17100c",cut:"curly",number:10,name:"Blaze"},{shirt:"#e2263c",trim:"#ffffff",shorts:"#ffffff",socks:"#e2263c",style:"bolt",boots:"#b6ff2e",skin:"#7a4a2c",hair:"#17100c",cut:"flat",number:7,name:"Storm"}],TM=[{shirt:"#19d3a2",trim:"#10142e",shorts:"#10142e",socks:"#19d3a2",boots:"#f4f7fb",gloves:"#ffffff",sleeves:1,skin:"#e8b48c",hair:"#3a2215",cut:"side",number:1,name:"Keeper",ink:"#10142e",outline:"#ffffff"},{shirt:"#ffab19",trim:"#10142e",shorts:"#10142e",socks:"#ffab19",boots:"#f4f7fb",gloves:"#ffffff",sleeves:1,skin:"#a36a40",hair:"#17100c",cut:"short",number:1,name:"Keeper",ink:"#10142e",outline:"#ffffff"}],xd=null,fv=(n,e)=>({...dv[n],...e,hair:e.hairColor,cut:e.hair,band:e.hair==="tail"?n?"#ffffff":"#ffd23f":void 0}),CM=n=>(dr.find(e=>e.id===n)||dr[0]).look,ml=(n,e)=>Tg(e?TM[n]:xd?fv(n,CM(xd[n])):n?dv[1]:fv(0,Hs().look))});var WM={};function Pd(n,e){try{return JSON.parse((n===".session"?sessionStorage:localStorage).getItem(wv+n))??e}catch{return e}}function _d(n,e){try{(n===".session"?sessionStorage:localStorage).setItem(wv+n,JSON.stringify(e))}catch{}}function _v(n){if(Bd="",Ys)try{Ys.postMessage({type:"award",goals:n.slice()})}catch{}}function wr(n){clearTimeout(gv),vl.textContent=n,vl.hidden=!1,gv=setTimeout(()=>vl.hidden=!0,2400)}function xs(n){qs.hidden=!1,qs.innerHTML=`<article>${n}</article>`}function gi(){qs.hidden=!0,qs.innerHTML=""}function ka(n,e){bh.className=n,bh.innerHTML=e}function yd(){xs(`<h2>Sound</h2>
 <label class="mixrow" for="musicVolume">Music <output id="volLabel">${xr}%</output></label>
 <input id="musicVolume" type="range" min="0" max="100" step="5" value="${xr}">
 ${Tt("voice","Commentary <b>"+(Al()?"On":"Off")+"</b>","mixrow",'aria-pressed="'+Al()+'"')}
 ${Tt("sound","All sound <b>"+(Wi?"On":"Off")+"</b>","mixrow",'aria-pressed="'+Wi+'"')}
 ${Tt("close","Done","primary")}`),et("#musicVolume").addEventListener("input",n=>{xr=Number(n.target.value),_d(".music",xr),ad(xr),et("#volLabel").textContent=xr+"%"})}function _r(){vr("menu"),gi(),ri=null,ct=null,ht="menu",St="solo",ii=[],vn=0,js=0,bn.menu(),Rv(),ka("home",`<header>${PM()}<div>${xh("help","tip","How to play")}${xh("music","music","Music and commentary")}${Mv()}</div></header>
 <div class="title"><div class="eyebrow"><i></i>THE SHOOTOUT<i></i></div>
 <h1>PENALTY<br><em>DUEL</em></h1></div>
 <div class="actions">
 ${Tt("solo",gn("ball")+"<span>Play vs CPU<small>5 kicks each</small></span>"+gn("arrow"),"main primary")}
 ${Tt("online",gn("web")+"<span>Play online<small>Live, against your academy</small></span>"+gn("arrow"),"main netplay")}
 <div class="extras">${Tt("training",gn("train")+" Training")}${Tt("hero",""+Hs().name+" \xB7 Lv "+zA().level)}${Tt("foot",Ws===1?"Right foot":"Left foot")}</div></div>`),Ld()}function BM(){xs(`<div class="kicker">PENALTY DUEL</div><h2>How to play</h2><div class="rule">${gn("ball")}<p><b>Shoot</b>Choose a shot style. Swipe to start your run and keep steering until contact. Power trades accuracy for speed.</p></div>
 <div class="rule">${gn("glove")}<p><b>Save</b>Watch from behind the keeper. Swipe at the kick. Aim high or low and swipe farther for a longer dive.</p></div>
 <div class="rule">${gn("cup")}<p><b>Win</b>Take five kicks each. A team wins early if the other cannot catch up. Tied? Play one kick each until someone leads.</p></div>
 ${Tt("close","Got it","primary")}`)}function Cv(){if(!Ys||_h)return xs(`<h2>Play online</h2><p>${_h?"Online matches are for approved players, from their family\u2019s app.":"Open Penalty Duel from your family\u2019s Kickademy app to play live against others from your academy."}</p>${Tt("close","Back","primary")}`);ht="lobby",Cn=null,Sr(),si||Th()}function Ld(){let n=et("[data-id=online] small"),e=DM();n&&(n.textContent=e?`${e} ${e===1?"player is":"players are"} online now`:"Live, against your academy")}function Sr(){if(ht!=="lobby"||Cn)return;let n=Tv()?Ia:null,e=et(".people")?.scrollTop||0;xs(`<h2>Who\u2019s online</h2>${n?n.length?`<div class="people">${n.map(t=>`<button data-id="ask" data-ref="${Fa(t.ref)}" ${t.free?"":"disabled"}>${bl(t.hero)}<b>${Fa(t.name)}<small>${t.free?"Lv "+Number(t.level):"Playing now"}</small></b><i>${t.free?"Play":""}</i></button>`).join("")}</div>`:"<p>No one from your academy is here right now. Names show up here as soon as they open Penalty Duel.</p>":'<div class="progress"></div><p id="netline">Connecting\u2026</p>'}
 ${n&&!n.some(t=>t.free)?Tt("solo","Play the computer","secondary"):""}${Tt("offline","Back","link")}`),et(".people")&&(et(".people").scrollTop=e)}function vv(n){xs(Cn==="in"?`<div class="invite">${bl(n.hero)}<h2>${Fa(n.name)} wants to play!</h2></div><div class="split">${Tt("no","Not now","secondary")}${Tt("yes","Play","primary")}</div>`:`<div class="invite">${bl(n.hero)}<h2>Waiting for ${Fa(n.name)}</h2></div><div class="progress"></div>${Tt("unask","Cancel","link")}`)}function Th(){if(!(Xi||_h||!Ys)){Xi=!0,bs=!0;try{Ys.postMessage({type:"online"})}catch{}clearTimeout(Md),Md=setTimeout(()=>{Xi&&(Xi=!1,Ed())},12e3)}}function LM(n){if(clearTimeout(Md),!bs){Xi=!1;return}if(n.off){Xi=!1,bs=!1,_h=!0,ht==="lobby"&&(_r(),Cv());return}if(!n.path)return Xi=!1,Ed();let e=new WebSocket(FM(n.path));si=e;let t=setTimeout(()=>{e.readyState===0&&e.close()},9e3);e.onopen=()=>{clearTimeout(t),Xi=!1,gl=0,Sv=!1,Rv()},e.onmessage=i=>{if(si===e){let s;try{s=JSON.parse(i.data)}catch{return}UM(s)}},e.onclose=i=>{if(clearTimeout(t),si===e){if(si=null,Xi=!1,Ia=null,Ld(),Cn&&(Cn=null,gi()),i.code===4001){bs=!1,(St==="online"||ht==="lobby")&&Ch("Penalty Duel was opened somewhere else.");return}Ed()}}}function Rv(){Di({op:["menu","lobby"].includes(ht)?"here":"away",hero:Hs().id})}function IM(){let n=si;if(si=null,Ia=null,Xi=!1,Cn&&(Cn=null,gi()),n)try{n.close()}catch{}}function Ed(){if(bs){if(++gl>6){bs=!1,gl=0,(St==="online"||ht==="lobby")&&Ch("Can\u2019t reach the online game. Check the connection.");return}if(Sv=!0,St==="online"){let n=et("#netline");n&&(n.textContent="Reconnecting\u2026")}else Sr();setTimeout(()=>{bs&&!si&&Th()},Math.min(6e3,500*gl*gl))}}function Di(n){return si&&si.readyState===1?(si.send(JSON.stringify(n)),!0):!1}function UM(n){if(n.type==="lobby"){Ia=Array.isArray(n.players)?n.players:[],St!=="online"&&(Ld(),Sr());return}if(n.type==="asking"){Cn="out",vv(n);return}if(n.type==="asked"){if(!["menu","lobby"].includes(ht))return Di({op:"no",to:n.ref});Cn="in",Sd=n.ref,vv(n),kn.tension();return}if(n.type==="unasked"){Cn&&(Cn=null,gi(),Sr()),n.why&&wr(n.why);return}if(n.type==="closed"){St==="online"?Ch(n.why):n.why&&wr(n.why);return}if(n.type!=="match")return;ni=n.rival||ni,St!=="online"&&(St="online",vs=!1,wh="",Bi=null,Cn=null,gi());let e=[0,1].map(i=>i===n.seat?Hs().id:ni?ni.hero:"kian"),t=e.join()+(ni?"":"?");ni&&t!==Td&&(Td=t,bn.dress(e)),QM(n)}function Ch(n){Bi=null,wh="",ni=null,Td="",ri=null,ct=null,Cn=null,bn.dress(),_r(),n&&wr(n)}function kM(){St==="online"&&Di({op:"leave"}),Ch("")}function NM(){xs(`<div class="kicker">NO SCOREBOARD</div><h2>Training</h2><p>Repeat one role and watch every move in slow motion.</p>${Tt("shots",gn("ball")+" Take penalties","primary")}${Tt("saves",gn("glove")+" Practise saves","secondary")}${Tt("close","Back","link")}`)}function Pv(n){gi(),St=n,vs=["shots","saves"].includes(St),ii=[],Mr=-1,js=0,Dd=0,vn=St==="saves"?1:0,Di({op:"away"}),Sh()}function Na(n=ii){let e=pl(n).goals,t=s=>{let r=n.filter((o,c)=>c%2===s),a=n.length>10?Math.max(0,Math.ceil(n.length/2)-5):0;return`<div class="club team${s}"><b>${js===s?"You":St==="solo"?"CPU":ni?Fa(ni.name):"Rival"}</b><div>${Array.from({length:5},(o,c)=>'<i class="'+(r[c+a]?r[c+a].result==="Goal"?"in":"out":"")+'"></i>').join("")}</div></div>`},i=vs?"Training "+(Dd+1):vn>=10?"Sudden death":"Round "+(1+Math.floor(vn/2))+" / 5";return`<header>${xh("exit","exit","Leave match")}<div class="score">${vs?"":t(0)}<div class="points">${vs?gn("train"):e.join(" \u2013 ")}<small>${i}</small></div>${vs?"":t(1)}</div>${Mv()}</header>`}function Rh(){let n=bn.rect(),e=et("#aim");if(!e)return;Object.assign(e.style,{left:n.x+"px",top:n.y+"px",width:n.w+"px",height:n.h+"px"});let t=et("#dot");t&&(t.style.left=(Qn[0]+3.66)/7.32*100+"%",t.style.top=(1-Qn[1]/2.44)*100+"%");let i=et("#vector");if(i){let s=-Qn[0]*n.w/7.32,r=(1.08-Qn[1])*n.h/2.44;Object.assign(i.style,{left:n.cx+"px",top:n.cy+"px",width:Math.hypot(s,r)+"px",transform:"rotate("+Math.atan2(r,s)+"rad)"}),i.hidden=!ct?.moved||Math.hypot(s,r)<7}}function Xs(n,e){let t=et("#label"),i=et("#hint");t&&t.textContent!==n&&(t.textContent=n),i&&i.textContent!==e&&(i.textContent=e)}function Sh(){gi(),ht="aim",$e=vn%2===js,Nn=null,ri=null,Qn=$e?[0,1.18]:Ua.slice(),bn.aim(vn%2,!$e,Ws),ka("game live",Na()+`<div class="role"><strong id="label">${$e?"Your kick":"Your save"}</strong>
 <span id="hint">${$e?"Swipe to shoot. Steer until contact.":"Watch the run-up. Swipe to dive."}</span><div id="meter" hidden><i></i></div></div>
 <div id="aim">${$e?'<div id="dot"></div>':""}</div><div id="vector" hidden></div>
 <div class="controls"><div id="netline"></div>
 <div id="pad" class="${$e?"boot":"glove"}"><div class="stick">${gn($e?"ball":"glove")}</div><b>${$e?"Drag to kick":"Swipe in any direction"}</b></div>
 ${$e?'<div class="options">'+yv.map((n,e)=>Tt("shot"+e,n,e===La?"picked":"")).join("")+"</div>":""}
 </div>`),ct={moved:!1,block:Ua.slice(),delay:0,flight:null},Rh(),vr("match"),(vn<2||Math.random()<.4)&&Qi($e?"pready":"pkeep"),!$e&&St!=="online"&&Id(performance.now()+Mh+990,vd(!0,ii))}function Bv(){return 1+Math.floor(Math.random()*4294967294)}function Id(n,e,t=Bv()){ht="run",Object.assign(ct,{contact:n,kick:e,seed:t,moved:!1,submitted:!1,shotSent:!1,confirmed:!1,block:Ua.slice(),impact:null}),bn.tracking(vn%2,!$e,e[3]);let i=et(".options");i&&(i.hidden=!0),$e||(Qn=Ua.slice()),et("#meter").hidden=!1,vl.hidden=!0,Xs($e?"Keep aiming":"Get ready",$e?"Drag left, right, high or low":"Watch the ball. Swipe as they kick."),kn.tension()}function Fd(n){let e=bn.rect(),t=ri;if(!t)return;let i=n.clientX-t.x,s=n.clientY-t.y,r=lt(i/Math.min(100,innerWidth*.25),-1,1),a=lt(-s/Math.min(86,innerHeight*.1),-1,1);if($e)t.direct||n.clientY<=e.y+e.h+10&&n.clientY>e.y-80&&!t.pad?Qn=[lt(((n.clientX-e.x)/e.w-.5)*7.32,-3.63,3.63),lt((1-(n.clientY-e.y)/e.h)*2.44,.12,2.5)]:Qn=[lt(t.base[0]+r*3.32,-3.58,3.58),lt(t.base[1]+a*1.02,.15,2.42)];else{if(!ct||ct.submitted)return;let c=t.direct&&Math.hypot(i,s)<10;if(!c&&Math.hypot(i,s)<7)return;if(c)Qn=[lt(-(n.clientX-e.cx)*7.32/e.w,-3.44,3.44),lt(1.08+(e.cy-n.clientY)*2.44/e.h,.12,2.35)];else{let l=Math.max(1,Math.hypot(i,s)),A=i/l,u=-s/l,h=lt(l/Math.min(76,innerWidth*.185),.35,1);Qn=[-lt(A*1.46,-1,1)*3.23*h,lt(1.08+1.46*u,.14,2.27)]}ct.moved||(ct.delay=ct.impact===null?0:lt((performance.now()-ct.impact)*25e-5,0,.26)),ct.moved=!0,ct.block=[...Qn,ct.delay]}Rh();let o=et(".stick");o&&(o.style.transform="translate("+r*37+"px,"+-a*15+"px)")}function Eh(){return qs.hidden?$e?ht==="aim"||ht==="launch"||ht==="run"&&!ct.shotSent&&performance.now()<ct.contact:(ht==="run"||ht==="react")&&!ct.submitted&&performance.now()>=ct.contact-880:!1}function OM(n){if(!ri||ri.id!==n.pointerId)return;Eh()&&n.type==="pointerup"&&Fd(n),ri=null;let e=et(".stick");e&&(e.style.transform="")}function Dv(n){let e=ct;ht="react",e.impact=n,e.flight=dl(e.kick,Ua,e.seed,!0),kn.kick(e.flight.shot.speed/28),$e?(e.block=St==="online"?Ua:vd(!1,ii),e.submitted=!0,St!=="online"&&Lv()):Xs("Dive now!","Swipe to reach the ball")}function Lv(){let n=ct,{result:e}=dl(n.kick,n.block,n.seed);n.final={kick:n.kick,block:n.block,seed:n.seed,result:e}}function zM(n,e){ht="play",ri=null,Nn=n,St!=="online"&&(ii.push(Nn),vs||(Mr=pl(ii).winner,St==="solo"&&Mr===js&&_v(pl(ii).goals))),ka("game",Na(ii.slice(0,-1))+'<div id="result"></div>'),bn.carry(Nn,vn%2,e)}function GM(){if(!ct||!["run","react"].includes(ht))return;let n=performance.now(),e=ct,t=e.contact-n,i=et("#meter i");if(ht==="run"){if($e&&!e.shotSent&&(e.kick=[...Qn,e.kick[2],e.kick[3]]),i&&(i.style.width=100*lt(1-t/Mh)+"%"),!$e&&t<=880&&t>0&&(et("#meter")?.classList.add("go"),Xs("Dive now!",e.moved?"Follow the shot":"Swipe in any direction")),bn.sample(lt(-t*.8512/Mh,-1.12,0),e.kick,e.block,e.seed,null),t>0)return;if($e&&!e.shotSent&&(e.shotSent=!0,ri=null,St==="online"&&xl("play",{play:e.kick})),St==="online"&&!$e&&!e.confirmed){Xs("Watch the ball","Waiting for contact\u2026");return}Dv(n)}let s=n-e.impact;!$e&&!e.submitted&&(i&&(i.style.width=100*lt(1-s/bv)+"%"),(s>=bv||e.moved&&s>=Math.max(120,e.delay*4e3+115))&&(e.submitted=!0,ri=null,St==="online"?xl("play",{play:e.block}):Lv()));let r=lt(s*25e-5,0,.26);if(bn.sample(r,e.kick,e.block,e.seed,e.flight),e.final&&r>=.22){zM(e.final,r);return}e.submitted&&et("#pad")&&(et("#pad").hidden=!0,et("#meter").hidden=!0,et("#aim").hidden=!0,et("#vector").hidden=!0,Xs("",s>1200?"Waiting for the other player\u2026":""))}function Cd(n=!1){vr("shot"),gi(),ht=n?"replay":"play",vl.hidden=!0,ka("game",Na(n?ii:ii.slice(0,-1))+'<div id="result"></div>'+(n?`<div class="controls"><div class="options">${["Pitch","Side","Net"].map((e,t)=>Tt("view"+t,e,t===yh?"picked":"")).join("")}</div>${Tt("skip","End replay","secondary")}</div>`:"")),bn.play(Nn,vn%2,n?yh:-1)}function HM(n,e){Iv=performance.now(),vr("result");let t=$e===(Nn.result==="Goal"),i=Nn.result==="Goal"?"Goal!":Nn.result==="Save"?"Saved!":Nn.result+"!",s=n.saved?{glove:"Glove save",arm:"Arm save",body:"Body block",head:"Head block",leg:"Leg save",boot:"Boot save"}[n.saved]:yv[n.kick[2]]+" \xB7 "+Math.round(n.shot.speed*3.6)+" km/h";if(et("#result")&&(et("#result").innerHTML=`<div class="verdict ${t?"yes":""}">${i}<small>${s}</small></div>`),!e){et("#screen header").outerHTML=Na();let r=Nn.result;r==="Goal"?$e?nd(!0,Hs().name):Qi("pbeaten"):r==="Save"?Qi($e?"pdenied":"psaved"):Qi($e?"pwide":"pmissed")}}function Fv(n){clearTimeout(Rd),Rd=setTimeout(()=>{if(ht==="summary"){if(document.hidden||!qs.hidden)return Fv(700);kv()}},n)}function Uv(n){if(queueMicrotask(()=>{let a=et("#boardNote");a&&(a.textContent=Bd||"Saving board points\u2026")}),!["play","replay"].includes(ht))return;ht="summary",vr("result");let e=Mr!==-1,t=js===Mr,i=$e===(Nn.result==="Goal"),s=e?t?"You win!":"Rival wins":Nn.result==="Goal"?$e?"You scored!":"Rival scored":Nn.result==="Save"?$e?"Saved!":"Great save!":Nn.result+"!";e&&!n&&(t&&kn.fanfare(),setTimeout(()=>Qi(t?"pwin":"plose"),500),t&&St==="online"&&xv!==Bi.room+Bi.series&&(xv=Bi.room+Bi.series,_v(pl(ii).goals)));let r=e?"Rematch":vs?"Try again":$e?"Next \xB7 Save":"Next \xB7 Shoot";if(ka("game",Na()+`<div class="controls resultbar"><strong class="${(e?t:i)?"yes":""}">${s}</strong>
 ${e&&t&&["solo","online"].includes(St)&&Ys?'<small id="boardNote" class="board-note" role="status"></small>':""}
 <div class="split">${Tt("replay",gn("replay")+" Replay","secondary")}${Tt("next",r+gn("arrow"),"primary")}</div>
 ${e?Tt("leave","Back to menu","link"):""}</div>`),!e){let a=Math.max(900,2e3-(performance.now()-Iv)),o=et(".resultbar .primary");o.classList.add("auto"),o.style.setProperty("--ms",a+"ms"),Fv(a)}}function kv(){if(clearTimeout(Rd),ht==="summary"){if(St==="online"){ht="sending",Nv("Waiting for your rival\u2026"),xl("ready");return}if(Mr!==-1){Pv("solo");return}vs?Dd++:vn++,Sh()}}function Nv(n){ka("game",Na()+`<div class="controls resultbar"><div class="progress"></div><b>${n}</b><small id="netline"></small></div>`)}function VM(){let n=Hs();xs(`<h2>Rival found!</h2><div class="meet"><div>${bl(n.id)}<b>You</b><small>${n.name} \xB7 Lv ${zA().level}</small></div><i>VS</i><div>${bl(ni.hero)}<b>${Fa(ni.name)}</b><small>Lv ${ni.level}</small></div></div><p>${$e?"You shoot first.":"You save first."}</p>`),setTimeout(()=>{!qs.hidden&&et(".meet")&&(gi(),Rh())},2600)}function QM(n){let e=Bi;Bi=n;let t=[n.series,n.turn,n.stage,n.ready,n.run?.contact].join("/");if(t!==wh)if(wh=t,js=n.seat,ii=n.history,Mr=n.winner,n.stage==="choose")vn=n.turn,Sh(),$e||Xs("Your save","Waiting for the run-up\u2026"),!n.turn&&n.series===1&&ni&&!e?.turn&&!(e&&e.stage==="run")&&VM();else if(n.stage==="run"){vn=n.turn,!["launch","aim"].includes(ht)||!ct?Sh():gi();let i=n.run;Id(performance.now()+i.contact-n.now,[0,1.18,i.style,i.foot],i.seed),i.kick&&$e&&(ct.kick=i.kick,ct.shotSent=!0)}else n.ready&&e?.stage===n.stage?(ht="locked",Nv(n.stage==="final"?"Rematch requested\u2026":"Waiting for your rival\u2026")):(vn=n.turn-1,$e=js===vn%2,e?.stage==="run"&&ct&&["run","react"].includes(ht)?(ct.final=n.last,ct.block=n.last.block,ct.kick=n.last.kick,ct.submitted=!0,ct.confirmed=!0,ht==="run"&&Dv(performance.now()),ct.block=n.last.block):(Nn=n.last,bn.aim(vn%2,!$e,Ws),Cd()));if(n.stage==="run"&&n.run.kick&&ct&&(ct.kick=n.run.kick,ct.confirmed=!0),yr&&yr.turn===n.turn&&yr.series===n.series){let i=yr;yr=null,Di(i)}else yr=null;et("#netline")&&(et("#netline").textContent=n.connected?"":"Your rival lost connection. Waiting\u2026")}function xl(n,e={}){if(!Bi)return;let t={op:n,turn:Bi.turn,series:Bi.series,...e};!Di(t)&&n!=="sync"&&(yr=t)}var et,bh,qs,vl,yv,RM,gn,Tt,xh,wv,Wi,Ws,xr,gv,Ys,Bd,Mv,PM,bn,St,ht,ii,js,vn,Mr,Nn,Qn,La,yh,Dd,$e,vs,Bi,Sv,wh,yr,Ev,si,ni,bs,gl,Xi,Md,Ia,Cn,_h,bl,Fa,Tv,DM,Sd,wd,FM,Td,ri,ct,Ua,Mh,bv,xv,Rd,Iv,Ov=Ke(()=>{mv();Cf();bd();mh();cd();sd();et=n=>document.querySelector(n),bh=et("#screen"),qs=et("#layer"),vl=et("#toast"),yv=["Place","Power","Chip"],RM={ball:"M12 2a10 10 0 1 0 .01 0M12 7l5 4-2 5H9l-2-5 5-4zm0 0V2m5 9 4-2m-6 7 3 4m-9-4-3 4m1-9L3 9",web:"M12 2a10 10 0 1 0 .01 0M2 12h20M12 2q-8 10 0 20 8-10 0-20",music:"M9 17V5l12-2v12M9 9l12-2M9 17a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0M21 15a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0",audio:"M2 9h4l6-5v16l-6-5H2zM16 8q4 4 0 8M19 5q7 7 0 14",mute:"M2 9h4l6-5v16l-6-5H2zM16 9l6 6m0-6-6 6",exit:"M6 6l12 12M18 6 6 18",tip:"M12 2a10 10 0 1 0 .01 0M9 9a3.2 3.2 0 1 1 5 2.7Q12 13 12 14m0 3v.2",arrow:"M4 12h16m-7-7 7 7-7 7",back:"M20 12H4m7-7-7 7 7 7",replay:"M3 12a9 9 0 1 1 2 6M3 5v7h7M11 8l5 4-5 4z",play:"M6 4l14 8-14 8z",cup:"M7 3h10v7a5 5 0 1 1-10 0zM7 5H3q0 7 5 7m9-7h4q0 7-5 7m-4 3v5m-5 1h10",check:"M4 12l5 5L20 6",copy:"M9 9h12v12H9zM5 15H3V3h12v2",glove:"M5 11V5a1.5 1.5 0 1 1 3 0v5-7a1.5 1.5 0 1 1 3 0v7-7a1.5 1.5 0 1 1 3 0v7-5a1.5 1.5 0 1 1 3 0v8l2-3q3-2 3 1l-5 9H7L3 12q0-2 2-1z",train:"M12 5a7 7 0 1 0 .01 0M12 1v7m0 8v7M1 12h7m8 0h7"},gn=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${RM[n]}"/></svg>`,Tt=(n,e,t="",i="")=>`<button data-id="${n}" class="${t}" ${i}>${e}</button>`,xh=(n,e,t)=>Tt(n,gn(e),"tool",'aria-label="'+t+'"'),wv="kd.penaltyDuel.v1";Wi=Pd(".sound",!0),Ws=Pd(".foot",1)===-1?-1:1,xr=Pd(".music",55);ld(Wi);ad(xr);Ys=null,Bd="";window.addEventListener("message",n=>{n.source!==window.parent||n.data!=="kickademy-connect-v1"||!n.ports||!n.ports[0]||location.protocol!=="file:"&&n.origin!==location.origin||(Ys=n.ports[0],setTimeout(Th,600),Ys.onmessage=e=>{let t=e.data;if(t&&t.type==="online"){LM(t);return}if(!t||t.type!=="points"||typeof t.text!="string")return;Bd=t.text,wr(t.text);let i=et("#boardNote");i&&(i.textContent=t.text)})});Mv=()=>xh("sound",Wi?"audio":"mute","Sound"),PM=()=>`<div class="logo"><i>${gn("ball")}</i> KICKADEMY</div>`;try{bn=pv(et("#field"),HM,Uv,GM)}catch(n){throw bh.innerHTML='<div class="wait">3D graphics unavailable. Open the game in a browser with WebGL 2 enabled.</div>',n}St="solo",ht="menu",ii=[],js=0,vn=0,Mr=-1,Nn=null,Qn=null,La=0,yh=0,Dd=0,$e=!0,vs=!1,Bi=null,Sv=!1,wh="",yr=null;Ev=()=>xs(`<h2>Your player</h2><p>The same player in every Kickademy 3D game.</p>${rg()}${Tt("close","Done","primary")}`);document.addEventListener("click",n=>{let e=n.target.closest("[data-hero]");e&&(ng(e.dataset.hero),bn.dress(),_r(),Ev())});si=null,ni=null,bs=!1,gl=0,Xi=!1,Md=0,Ia=null,Cn=null,_h=!1,bl=n=>`<img class="face" src="../street-3v3/hero-${n}.webp" alt="" width="76" height="76">`,Fa=n=>String(n).replace(/[&<>"]/g,e=>"&#"+e.charCodeAt(0)+";"),Tv=()=>si&&si.readyState===1;DM=()=>Tv()&&Ia?Ia.filter(n=>n.free).length:0;Sd="";setInterval(()=>Di({op:"ping"}),2e4);document.addEventListener("visibilitychange",()=>{St!=="online"&&(document.hidden?bs&&(IM(),bs=!1,wd=!0):wd&&(wd=!1,Th(),Sr()))});wd=!1;FM=n=>{let e=new URL(n,location.href);return e.protocol=e.protocol==="http:"?"ws:":"wss:",e.href};Td="";ri=null,ct=null,Ua=[0,1.08,0],Mh=1670,bv=1040;document.addEventListener("pointerdown",n=>{if(n.target.closest("button,header,article")||ri!==null||!qs.hidden||!Eh()&&($e||ht!=="run"))return;Ba();let e=bn.rect();ri={id:n.pointerId,x:n.clientX,y:n.clientY,base:Qn.slice(),pad:!!n.target.closest("#pad"),direct:n.clientY>e.y-18&&n.clientY<e.y+e.h+18};try{bh.setPointerCapture(n.pointerId)}catch{}if(Eh()?Fd(n):Xs("Get ready","Swipe when the bar turns green"),$e&&ht==="aim")if(St==="online")ht="launch",Xs("Get set","Keep steering"),et(".options").hidden=!0,xl("start",{style:La,foot:Ws});else{let t=[...Qn,La,Ws];Id(performance.now()+Mh,t,Av(t,1+Math.round(4*Math.max(0,zA().shot)),Bv))}});document.addEventListener("pointermove",n=>{ri?.id===n.pointerId&&Eh()&&Fd(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(n,OM);window.addEventListener("resize",()=>{bn.resize(),Rh()});xv="",Iv=0;document.addEventListener("pointerup",n=>{ht==="menu"&&!n.target.closest("button")&&Ba()});document.addEventListener("click",n=>{let e=n.target.closest("button")?.dataset.id;if(e){if(e==="sound"){Wi=!Wi,_d(".sound",Wi),ld(Wi),Wi&&Ba();let t=et("#screen [data-id=sound]");t&&(t.innerHTML=gn(Wi?"audio":"mute")),et("#musicVolume")&&yd();return}if(Ba(),e==="music")return yd();if(e==="voice"){id(!Al()),yd(),Al()&&Qi("pready");return}if(kn.click(),e==="help")return BM();if(e==="hero"){Ev();return}if(e==="foot"){Ws*=-1,_d(".foot",Ws),_r();return}if(e==="training")return NM();if(e==="solo"||e==="shots"||e==="saves")return Cn=null,Pv(e);if(e==="online")return Cv();if(e==="ask"){Di({op:"ask",to:n.target.closest("button").dataset.ref})||wr("Connecting\u2026");return}if(e==="unask"){Di({op:"unask"}),Cn=null,Sr();return}if(e==="yes"){Di({op:"yes",to:Sd});return}if(e==="no"){Di({op:"no",to:Sd}),Cn=null,gi(),Sr();return}if(e==="offline"){_r();return}if(e==="close")return gi();if(e==="exit"&&["run","react","launch"].includes(ht)){wr("Finish this kick first");return}if(e==="exit")return xs(`<h2>Leave match?</h2><p>${St==="online"?"The match ends for both of you.":"This shootout will end."}</p>${Tt("close","Keep playing","primary")}${Tt("leave","Leave match","link")}`);if(e==="leave"){St==="online"?kM():_r();return}if(e.startsWith("shot")){La=+e.slice(4),[...document.querySelectorAll(".options button")].forEach((t,i)=>t.classList.toggle("picked",i===La)),wr(["Accurate \xB7 79 km/h","Fast \xB7 106 km/h","Soft lift \xB7 58 km/h"][La]);return}if(e==="next")return kv();if(e==="replay")return yh=1,Cd(!0);if(e.startsWith("view"))return yh=+e.slice(4),Cd(!0);if(e==="skip")return bn.aim(vn%2,!$e,Ws),Uv(!0)}});document.addEventListener("visibilitychange",()=>{Kg(),!document.hidden&&St==="online"&&xl("sync")});_r()});hf();function hm(n){let e=[],t=i=>{i.ports&&i.ports[0]&&e.push(i)};return window.addEventListener("message",t),Promise.all([fetch("../street-3v3/people.bin?v=1").then(i=>{if(!i.ok)throw Error("model");return i.arrayBuffer()}),document.fonts?document.fonts.load('400 40px "Lilita"').catch(()=>0):0]).then(async([i])=>{await om(i),await n(),window.removeEventListener("message",t);for(let s of e)window.dispatchEvent(new MessageEvent("message",{data:s.data,origin:s.origin,source:s.source,ports:[...s.ports]}))})}hm(()=>Promise.resolve().then(()=>(Ov(),WM))).catch(()=>{document.querySelector("#screen").innerHTML='<div class="wait">The game could not load. Check the connection and open it again.</div>'});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
